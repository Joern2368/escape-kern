document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-jzblume\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"-12\" r=\"5\"/><circle cx=\"11\" cy=\"-4\" r=\"5\"/><circle cx=\"7\" cy=\"8\" r=\"5\"/><circle cx=\"-7\" cy=\"8\" r=\"5\"/><circle cx=\"-11\" cy=\"-4\" r=\"5\"/><circle cx=\"0\" cy=\"0\" r=\"3\"/><path d=\"M0 14V19\"/></g></symbol>\n<symbol id=\"sym-jzsonne\" viewBox=\"-20 -20 40 40\"><circle r=\"8\" fill=\"currentColor\"/><path d=\"M0 -18V-13M0 13V18M-18 0H-13M13 0H18M-13 -13L-10 -10M13 -13L10 -10M-13 13L-10 10M13 13L10 10\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-jzblatt\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-14 13Q-17 -9 4 -15Q15 -17 17 -15Q15 7 -7 14Q-12 15 -14 13Z\"/><path d=\"M-14 14L6 -6M-4 4L-4 -4M4 -3L-3 -3\"/></g></symbol>\n<symbol id=\"sym-jzflocke\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17V17M-15 -8.5L15 8.5M-15 8.5L15 -8.5\"/><path d=\"M-4 -13L0 -9L4 -13M-4 13L0 9L4 13\"/></g></symbol>\n<symbol id=\"sym-jzuhr\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"2\" r=\"14\"/><path d=\"M0 -6V2L6 6M-8 -14L-12 -17M8 -14L12 -17\"/></g></symbol>\n</defs>\n</svg>");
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
const pf=(a,b)=>R(-6,a,12,b-a,'#8a6238','#4a2a10',2);
const stern=(x,y,r,f)=>P(`M${x} ${y-r}L${x+r*.28} ${y-r*.3}L${x+r} ${y-r*.3}L${x+r*.45} ${y+r*.15}L${x+r*.62} ${y+r}L${x} ${y+r*.5}L${x-r*.62} ${y+r}L${x-r*.45} ${y+r*.15}L${x-r} ${y-r*.3}L${x-r*.28} ${y-r*.3}Z`,f);
const krone=(x,y,r,f)=>C(x,y,r,f)+C(x-r*.7,y+r*.4,r*.7,f)+C(x+r*.7,y+r*.3,r*.75,f);
const defs=(b1,b2,l,h1,h2)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h1}"/><stop offset="1" stop-color="${h2}"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==1){for(let x=20;x<1600;x+=90)for(const y of[510,580,660,740])d+=`M${x+(y%7)*9} ${y}l6 -16l4 14l6 -12l2 14`;return g+L(d,'rgba(40,100,40,.5)',3)+[...Array(36)].map((_,k)=>C((k*131+40)%1600,500+(k*53)%270,4+k%3,['#f8a8c8','#fff','#f6d84a','#b8a0f0'][k%4])).join('');}
if(m==2){for(let x=30;x<1600;x+=110)for(const y of[500,560,630,700,760])d+=`M${x+(y%5)*13} ${y}h8`;return g+L(d,'rgba(150,110,40,.35)',5);}
if(m==3){for(const y of[500,540,590,650,720])d+=`M0 ${y}Q400 ${y-14} 800 ${y}T1600 ${y}`;return g+L(d,'rgba(60,30,10,.3)',6)+[...Array(30)].map((_,k)=>E((k*173+50)%1600,490+(k*67)%280,12,6,['#d8602a','#e8a020','#b8402a'][k%3])).join('');}
if(m==4){for(let x=-1600;x<=3200;x+=120)d+=`M${800+(x-800)*.35} 470L${x} 780`;for(const y of[490,520,560,610,670,740])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.2)',2);}
for(const r of[90,170,260,360])d+=E(800,640,r*2.2,r*.42,'none','rgba(184,160,255,.35)',3);return g+d+[...Array(28)].map((_,k)=>C((k*227)%1600,490+(k*59)%270,3,'rgba(255,246,200,.6)')).join('');}
const wetterfrosch=()=>`${pf(40,240)}${R(-62,-46,124,90,'#fff6e8','#8a6238',4)}${E(-22,10,22,14,'#5cc04a','#2a7a2a',2)}${C(-32,-6,8,'#5cc04a','#2a7a2a',2)}${C(-12,-6,8,'#5cc04a','#2a7a2a',2)}${C(-32,-6,3,'#222')}${C(-12,-6,3,'#222')}${L('M-34 8Q-22 18 -10 8','#2a7a2a',2)}${C(30,-20,12,'#f6d84a','#c89a20',2)}${L('M30 -38V-34M46 -20H50M14 -20H10','#f6d84a',3)}${E(36,16,18,8,'#c8d8e8')}${L('M26 28v8M36 28v8M46 28v8','#4a90c8',3)}`;
const krokus=()=>`${sch(70)}${E(0,-2,70,8,'#7a5a3a')}${[[-46,'#9a6ae0'],[-16,'#f6d84a'],[14,'#fff'],[44,'#b890f0']].map(([x,c])=>L(`M${x} 0L${x-16} -34M${x} 0L${x+16} -30`,'#4f9a4a',3)+P(`M${x-10} -14Q${x-13} -44 ${x} -54Q${x+13} -44 ${x+10} -14Z`,c,'#5a3a7a',1.5)+L(`M${x} -14V-40`,'rgba(90,50,120,.35)',2)).join('')}`;
const bienenkorb=()=>`${sch(52)}${R(-34,-14,68,14,'#c8a060','#6a4a20',3)}${P('M-44 -14Q-48 -84 0 -98Q48 -84 44 -14Z','#f2c14e','#a07a20',3)}${L('M-46 -34Q0 -24 46 -34M-42 -58Q0 -48 42 -58M-30 -80Q0 -72 30 -80','#a07a20',3)}${E(0,-26,11,9,'#3a2410')}${[[38,-92],[58,-70],[-50,-84]].map(([x,y])=>E(x-6,y-7,7,4,'rgba(200,232,248,.9)')+E(x+2,y-7,7,4,'rgba(200,232,248,.9)')+E(x,y,9,6,'#f6d84a','#3a2410',1.5)+L(`M${x-2} ${y-5}v10M${x+3} ${y-5}v10`,'#3a2410',2)).join('')}`;
const schirmst=()=>`${sch(40)}${P('M-24 -38H24L20 0H-20Z','#4a90c8','#1a4a8a',3)}${L('M0 -38V-130','#5a3a1c',5)}${P('M-62 -128Q-40 -176 0 -178Q40 -176 62 -128Q41 -138 20 -128Q0 -138 -20 -128Q-41 -138 -62 -128Z','#e8507a','#a02a50',3)}${C(-40,-110,3,'#7ab8f0')}${C(44,-100,3,'#7ab8f0')}${C(-6,-96,3,'#7ab8f0')}`;
const nestbusch=()=>`${sch(76)}${E(0,-40,74,42,'#3f8a44','#1f5a24',3)}${E(-36,-62,30,22,'#4f9a4a')}${E(38,-58,30,22,'#4f9a4a')}${E(0,-70,30,12,'#a07a40','#5a3a1c',2)}${C(-9,-76,6,'#a8d8f0','#4a7a9a',1)}${C(8,-77,6,'#a8d8f0','#4a7a9a',1)}${C(0,-82,6,'#a8d8f0','#4a7a9a',1)}${[[-44,-48],[40,-44],[-14,-30]].map(([x,y])=>C(x,y,6,'#f8c0d8')).join('')}${E(58,-98,12,9,'#e8a030','#7a4a10',1.5)}${C(66,-104,5,'#e8a030')}${P('M71 -105l8 2l-8 3Z','#e84a2a')}`;
const aprilkal=()=>`${pf(50,240)}${R(-50,-60,100,110,'#fff','#c0303a',4)}${R(-50,-60,100,26,'#7ac060')}${[0,1,2].map(i=>C(-30+i*30,-47,6,'#fff6c8')).join('')}${[...Array(15)].map((_,k)=>C(-34+k%5*17,-18+Math.floor(k/5)*20,k==8?7:4,k==8?'#e8507a':'#9ab0c0')).join('')}`;
const kanne=()=>`${sch(50)}${P('M-34 -56H22L28 0H-38Z','#4a90c8','#1a4a8a',3)}${L('M22 -44L54 -78','#4a90c8',8)}${P('M46 -88L66 -72L58 -66L44 -80Z','#1a4a8a')}${L('M-34 -50Q-62 -62 -34 -86H4','#1a4a8a',6)}${E(-6,-58,28,6,'#2a6aa8')}${[[58,-52],[66,-40],[54,-32]].map(([x,y])=>P(`M${x} ${y}q4 8 0 12q-4 -4 0 -12Z`,'#7ab8f0')).join('')}`;
const saat=()=>`${sch(50)}${R(-4,-136,8,136,'#8a6238')}${R(-56,-140,112,8,'#8a6238','#4a2a10',2)}${[[-50,'#e8507a'],[-14,'#f6d84a'],[22,'#7ab8f0']].map(([x,c])=>R(x,-128,34,50,'#fff6e8','#8a6238',2)+R(x,-128,34,14,c)+C(x+17,-92,8,c,'#fff',1.5)+L(`M${x+17} -84V-74`,'#4f9a4a',3)).join('')}${[[-38,'#e8507a'],[0,'#f6d84a'],[30,'#9a6ae0']].map(([x,c])=>C(x,-10,6,c)).join('')}`;
const schirmS=()=>`${sch(60)}${L('M0 0V-160','#7a5230',7)}${P('M-80 -150Q-60 -214 0 -218Q60 -214 80 -150Q54 -164 27 -150Q0 -164 -27 -150Q-54 -164 -80 -150Z','#e8507a','#a02a50',3)}${L('M0 -216L-27 -154M0 -216L27 -154M-48 -188L-58 -156M48 -188L58 -156','#fff',8)}${R(-56,-6,112,10,'#4ab0f0','#1a6aa8',2)}${L('M-56 -1H56','#fff',2)}`;
const eimer=()=>`${sch(50)}${L('M-26 -50Q0 -96 26 -50','#a02a50',3)}${P('M-30 -50H30L24 0H-24Z','#e8507a','#a02a50',3)}${R(-32,-54,64,8,'#f08aa8','#a02a50',2)}${[[-16,'#fff0e0'],[2,'#f8c8b8'],[18,'#f6e0a0']].map(([x,c],k)=>P(`M${x} -52L${x-13} ${-74-k*4}Q${x} -88 ${x+13} ${-74-k*4}Z`,c,'#c89a60',1.5)+L(`M${x} -54V-80`,'#c89a60',1)).join('')}${L('M44 0L68 -52','#a0703e',5)}${P('M58 -52L80 -52L76 -78L62 -78Z','#f6d84a','#a08020',2)}`;
const ring=()=>`${pf(50,240)}<circle r="40" fill="none" stroke="#fff" stroke-width="22"/><circle r="40" fill="none" stroke="#e74c3c" stroke-width="22" stroke-dasharray="31.4 31.4"/><circle r="51" fill="none" stroke="#9a2a2a" stroke-width="2"/><circle r="29" fill="none" stroke="#9a2a2a" stroke-width="2"/>${L('M0 -40V-52','#a08040',4)}`;
const eisstand=()=>`${sch(70)}${R(-60,-58,120,58,'#fff6e0','#5a3a1c',3)}${R(-60,-58,120,12,'#4ab0f0')}${P('M-70 -112H70L60 -126H-60Z','#fff','#e8507a',3)}${[-60,-36,-12,12,36].map(x=>P(`M${x} -112h24l-4 -14h-16Z`,'#e8507a')).join('')}${L('M-56 -112V-58M56 -112V-58','#5a3a1c',4)}${C(-30,-30,12,'#f8a8c8','#c86a8a',2)}${C(0,-30,12,'#f6e0a0','#c8a050',2)}${C(30,-30,12,'#8a5a3a','#4a2a14',2)}${P('M-10 -140L0 -126L10 -140Z','#e8c070')}${C(0,-146,9,'#f8a8c8')}${C(-44,2,10,'#3a3a44','#16161c',3)}${C(44,2,10,'#3a3a44','#16161c',3)}`;
const korb=()=>`${sch(70)}${P('M-62 -16V-96Q-62 -150 0 -154Q62 -150 62 -96V-16Z','#e8c070','#a08040',3)}${L('M-40 -20V-130M-20 -20V-146M0 -20V-152M20 -20V-146M40 -20V-130','#fff6d8',4)}${R(-62,-34,124,28,'#4a90c8','#1a4a8a',3)}${L('M-62 -20H62','#fff',3)}${R(-70,-60,12,50,'#c89a40','#a08040',2)}${R(58,-60,12,50,'#c89a40','#a08040',2)}${R(-56,-6,14,10,'#7a5230')}${R(42,-6,14,10,'#7a5230')}`;
const thermo=()=>`${pf(80,240)}${R(-26,-84,52,160,'#fff6e8','#8a6238',4)}${R(-6,-68,12,106,'#e8f0f4','#9ab0c0',2)}${R(-3,-20,6,60,'#e74c3c')}${C(0,48,13,'#e74c3c','#a02a20',2)}${[...Array(6)].map((_,k)=>L(`M12 ${-60+k*17}h10`,'#6a7a8a',2)).join('')}${[...Array(3)].map((_,k)=>L(`M-12 ${-52+k*34}h-10`,'#6a7a8a',2)).join('')}`;
const fernrohr=()=>`${sch(50)}${L('M0 -80L-34 0M0 -80L34 0M0 -80V0','#5a3a1c',5)}<g transform="translate(0 -84) rotate(-28)">${R(-54,-9,108,18,'#d8a830','#7a5a10',3)}${R(-62,-12,14,24,'#a07a20','#7a5a10',2)}${R(38,-13,20,26,'#7a5a10')}${R(-20,-9,6,18,'#7a5a10')}</g>${C(0,-84,8,'#5a3a1c')}`;
const sonnenschutz=()=>`${sch(50)}${L('M-26 -50V0M26 -50V0','#8a6238',5)}${R(-52,-124,104,76,'#fff6e8','#8a6238',4)}${C(-22,-92,15,'#f6d84a','#c89a20',2)}${L('M-22 -114V-118M-44 -92H-48M-22 -70V-66M0 -92H4M-38 -108L-42 -112M-6 -108L-2 -112','#f6d84a',3)}${R(10,-112,22,40,'#4ab0f0','#1a6aa8',2)}${R(15,-120,12,8,'#e8507a')}`;
const kb=(x,y,r,c)=>E(x,y,r*1.25,r,c,'#8a3a10',3)+L(`M${x-r*.5} ${y-r*.9}Q${x-r*.7} ${y} ${x-r*.5} ${y+r*.9}M${x+r*.5} ${y-r*.9}Q${x+r*.7} ${y} ${x+r*.5} ${y+r*.9}`,'rgba(110,40,10,.45)',2)+R(x-3,y-r-9,6,11,'#5a7a20')+P(`M${x+3} ${y-r-6}q14 -4 16 6q-10 0 -16 -2Z`,'#5aa040');
const kuerbisse=()=>`${sch(90)}${kb(-50,-30,30,'#f08a2a')}${kb(34,-26,26,'#e87a1a')}${kb(-4,-70,24,'#f6a030')}${kb(70,-14,14,'#8ab050')}`;
const scheuche=()=>`${sch(50)}${R(-5,-160,10,160,'#8a6238','#4a2a10',2)}${L('M-70 -112H70','#8a6238',9)}${P('M-26 -124H26L34 -50H-34Z','#4a6aa8','#2a3a6a',3)}${P('M-34 -112L-72 -100L-66 -92L-30 -100Z','#4a6aa8','#2a3a6a',2)}${P('M34 -112L72 -100L66 -92L30 -100Z','#4a6aa8','#2a3a6a',2)}${L('M-70 -104l-8 8M-70 -104l-8 -6M70 -104l8 8M70 -104l8 -6M-20 -50l-8 10M20 -50l8 10M0 -50v12','#e8c050',3)}${C(0,-146,17,'#f6d8a0','#8a6a40',2)}${R(-30,-154,60,7,'#c89a40','#7a5a20',2)}${P('M-16 -154Q0 -186 16 -154Z','#c89a40','#7a5a20',2)}${C(-6,-144,2,'#222')}${C(6,-144,2,'#222')}${L('M-8 -136Q0 -128 8 -136','#7a3a20',2)}${R(-8,-98,16,16,'#e8507a','#a02a50',1.5)}`;
const drache=()=>`${R(-90,100,180,10,'#a0703e','#4a2a10',2)}${R(-90,150,180,10,'#a0703e','#4a2a10',2)}${R(-80,90,12,150,'#8a6238','#4a2a10',2)}${R(68,90,12,150,'#8a6238','#4a2a10',2)}${P('M0 -90L44 -26L0 56L-44 -26Z','#e8507a','#a02a50',3)}${P('M0 -90L44 -26H0Z','#f6d84a')}${P('M0 56L-44 -26H0Z','#4ab0f0')}${L('M0 -90V56M-44 -26H44','#a02a50',2)}${L('M0 56Q-30 76 0 92T12 126','#8a6238',3)}${[[-14,78,'#f6d84a'],[10,108,'#4ab0f0']].map(([x,y,c])=>P(`M${x} ${y}l-9 -7v14ZM${x} ${y}l9 -7v14Z`,c)).join('')}`;
const laubh=()=>`${sch(90)}${P('M-92 0Q-84 -62 -10 -76Q70 -80 94 0Z','#d8702a','#7a3a14',3)}${[...Array(14)].map((_,k)=>E(-70+k*11,-14-(k*23)%46,10,5,['#e8a020','#c0402a','#d8702a','#b8802a'][k%4],'#7a3a14',1)).join('')}${L('M70 0L96 -112','#8a6238',5)}${L('M84 -86H108M84 -92H108M84 -98H108','#8a6238',3)}`;
const apfelkorb=()=>`${sch(60)}${P('M-46 -44H46L38 0H-38Z','#c89a60','#6a4a20',3)}${L('M-42 -30H42M-40 -16H40M-20 -44V0M0 -44V0M20 -44V0','#8a6a30',2)}${[[-26,-52,'#e8402a'],[0,-58,'#8ac040'],[26,-52,'#e8402a'],[-12,-70,'#e8402a'],[14,-72,'#f6c030']].map(([x,y,c])=>C(x,y,14,c,'rgba(0,0,0,.3)',1.5)+L(`M${x} ${y-14}v-5`,'#5a3a1c',2)).join('')}${L('M-44 -44Q0 -128 44 -44','#8a6a30',5)}`;
const zugv=()=>`${pf(40,240)}${R(-58,-50,116,90,'#f6e8c8','#8a6238',4)}${R(-58,-50,116,14,'#d8a030')}${L('M-44 24Q-4 -26 40 -30','#7ab8f0',3)}${[[-34,12],[-12,-6],[10,-18],[32,-28]].map(([x,y])=>L(`M${x-10} ${y-6}Q${x-5} ${y-12} ${x} ${y}Q${x+5} ${y-12} ${x+10} ${y-6}`,'#3a3a5a',3)).join('')}`;
const pilze=()=>`${sch(70)}${[[-34,-28,30,'#c85a3a'],[8,-44,38,'#f0e0b0'],[40,-24,24,'#a8784a']].map(([x,h,w,c])=>R(x-w/5,h,w*.4,-h,'#f4ecd8','#a89878',2)+P(`M${x-w} ${h+6}Q${x-w} ${h-w*.8} ${x} ${h-w*.8}Q${x+w} ${h-w*.8} ${x+w} ${h+6}Z`,c,'#5a2a1a',2)+C(x-w*.35,h-w*.35,w*.12,'#fff')).join('')}${L('M-50 0l-4 -12M60 0l4 -10M10 0l0 -8','#6aa04a',3)}`;
const kranz=()=>`${sch(40)}${R(-4,-160,8,160,'#8a6238')}${L('M-30 0H30','#5a3a1c',6)}<circle cx="0" cy="-114" r="44" fill="none" stroke="#c89a30" stroke-width="16"/>${[...Array(10)].map((_,k)=>C(44*Math.cos(k*.628),-114+44*Math.sin(k*.628),k%2?7:6,['#e8402a','#e8a020','#6a8a30','#c0402a'][k%4],'rgba(0,0,0,.25)',1)).join('')}${P('M-12 -66L0 -74L12 -66L8 -48L0 -56L-8 -48Z','#e8507a')}`;
const kamin=()=>`${sch(90)}${C(0,-50,120,'url(#licht)')}${R(-84,-156,168,156,'#9a8a80','#4a3a30',4)}${[...Array(6)].map((_,k)=>L(`M-84 ${-130+k*26}H84`,'rgba(60,40,30,.4)',2)).join('')}${R(-52,-104,104,104,'#1a1008','#4a3a30',3)}${P('M-38 0Q-44 -50 -14 -90Q-10 -50 6 -64Q34 -50 38 0Z','#f08a2a')}${P('M-18 0Q-18 -34 0 -58Q18 -34 18 0Z','#ffd060')}${R(-44,-8,88,12,'#6a4a28','#3a2410',2)}${R(-100,-168,200,16,'#7a5230','#3a2410',3)}${[[-60,'#c0303a'],[0,'#2e8a4a'],[60,'#c0303a']].map(([x,c])=>P(`M${x-10} -152h20l-3 22q-7 6 -14 0Z`,c,'#fff',1.5)).join('')}`;
const schlitten=()=>`${sch(80)}${R(-72,-44,144,14,'#c0303a','#6a1a20',3)}${L('M-50 -30V-8M0 -30V-8M50 -30V-8','#8a6238',5)}${L('M-92 -36Q-92 -4 -62 -2H72Q96 -2 90 -26','#5a5a68',6)}${R(-50,-62,100,18,'#2e8a4a','#1a5a2a',2)}${L('M-30 -62V-44M0 -62V-44M30 -62V-44','#f6d84a',3)}${L('M-92 -36Q-112 -44 -120 -24','#8a6238',3)}`;
const schneemann=()=>`${sch(48)}${C(0,-28,30,'#fff','#b8c8e0',3)}${C(0,-76,23,'#fff','#b8c8e0',3)}${C(0,-112,17,'#fff','#b8c8e0',3)}${R(-16,-146,32,22,'#2a2a34')}${R(-24,-126,48,6,'#2a2a34')}${C(-6,-114,2.5,'#222')}${C(6,-114,2.5,'#222')}${P('M0 -110L22 -106L0 -104Z','#f08a2a')}${P('M-22 -92Q0 -84 22 -92L22 -84Q0 -76 -22 -84Z','#c0303a')}${P('M18 -88v22h8v-22Z','#c0303a')}${C(0,-74,3,'#222')}${C(0,-60,3,'#222')}${L('M-22 -78L-50 -98M22 -78L50 -98','#6a4a28',4)}`;
const garderobe=()=>`${R(-90,-24,180,22,'#8a5a30','#3a2410',3)}${[-60,-20,20,60].map(x=>C(x,-13,4,'#f2c14e')).join('')}${P('M-76 -2Q-74 -50 -50 -52Q-30 -48 -34 -2Z','#c0303a','#6a1a20',2)}${C(-54,-58,7,'#fff')}${P('M-30 -2L-30 50L-14 50L-14 -2Z','#4a90e0','#1a4a8a',2)}${R(-34,-2,24,12,'#fff','#1a4a8a',1)}${P('M10 -2Q10 -40 36 -42Q56 -38 52 -2Z','#2e8a4a','#1a5a2a',2)}${R(8,-12,46,12,'#fff6c8','#8a7a40',1.5)}${P('M66 -2L66 60L82 60L82 -2Z','#f6d84a','#a08020',2)}`;
const futter=()=>`${sch(40)}${R(-4,-116,8,116,'#8a6238')}${L('M-26 0H26','#5a3a1c',6)}${R(-38,-160,76,44,'#c89a60','#6a4a20',3)}${P('M-48 -160L0 -196L48 -160Z','#c0303a','#6a1a20',3)}${R(-14,-148,28,24,'#3a2410')}${E(0,-114,36,6,'#8a6238','#4a2a10',2)}${[-20,-8,6,18].map(x=>C(x,-120,3,'#e8c050')).join('')}${E(-34,-132,10,7,'#e8a030','#7a4a10',1.5)}${P('M-44 -130l-8 -2l8 -4Z','#e84a2a')}`;
const eismesser=()=>`${R(-34,-92,68,20,'#8a5a30','#3a2410',3)}${[[-24,60],[-8,86],[8,48],[24,72]].map(([x,h])=>P(`M${x-7} -72H${x+7}L${x} ${-72+h}Z`,'rgba(200,236,250,.85)','#7ab8d8',1.5)).join('')}${R(-52,-72,16,150,'#fff6e8','#8a7a60',2)}${[...Array(8)].map((_,k)=>L(`M-52 ${-62+k*18}h${k%2?8:14}`,'#6a7a8a',2)).join('')}`;
const tannenz=()=>`${sch(50)}${P('M-26 -44H26L20 0H-20Z','#8a3a2a','#4a1a10',3)}${R(-28,-48,56,8,'#a0503a','#4a1a10',2)}${L('M0 -48L-40 -110M0 -48V-130M0 -48L40 -110','#6a4a28',3)}${P('M0 -50L-56 -96L-22 -92L-48 -124Q-16 -114 0 -140Q16 -114 48 -124L22 -92L56 -96Z','#2e7a3a','#1a4a22',2)}${C(-30,-100,4,'#e8402a')}${C(22,-110,4,'#e8402a')}${C(2,-84,4,'#e8402a')}`;
const advent=()=>`${sch(50)}${L('M-36 0L-44 -30M36 0L44 -30','#5a3a1c',6)}${R(-52,-196,104,170,'#c0303a','#6a1a20',4)}${[...Array(12)].map((_,k)=>R(-42+k%3*30,-184+Math.floor(k/3)*40,24,32,k%2?'#f6e0a0':'#2e8a4a','#6a4a20',2)+C(-30+k%3*30,-168+Math.floor(k/3)*40,3,'#c0303a')).join('')}${stern(0,-210,10,'#f2c14e')}`;
const sanduhr=()=>`${sch(60)}${R(-50,-196,100,12,'#7a5ac0','#2a1a5a',3)}${R(-50,-12,100,12,'#7a5ac0','#2a1a5a',3)}${P('M-40 -184H40Q40 -120 8 -104Q40 -88 40 -12H-40Q-40 -88 -8 -104Q-40 -120 -40 -184Z','rgba(200,220,255,.4)','#b8c8f0',3)}${P('M-30 -184H30Q26 -140 0 -126Q-26 -140 -30 -184Z','#f2d890')}${P('M-34 -12H34Q28 -50 0 -62Q-28 -50 -34 -12Z','#f2d890')}${L('M0 -112V-64','#f2d890',3)}${L('M-46 -190V-8M46 -190V-8','#7a5ac0',6)}`;
const uh=(x,a)=>C(x,0,26,'#fffbe8','#c8a040',4)+L(`M${x} 0V-17M${x} 0L${x+14*Math.sin(a)} ${-14*Math.cos(a)}`,'#2a2060',3)+C(x,0,3,'#e8507a');
const weltzeit=()=>`${R(-110,-62,220,106,'#3a2a7a','#c8a040',5)}${uh(-70,1)}${uh(0,2.6)}${uh(70,4.4)}${[[-70,'#e8507a'],[0,'#4ab0f0'],[70,'#f6d84a']].map(([x,c])=>R(x-20,32,40,6,c)).join('')}`;
const pendel=()=>`${sch(50)}${R(-34,-10,68,10,'#5a3a1c','#2a1a08',2)}${R(-6,-230,12,222,'#8a6238','#4a2a10',2)}${R(-6,-236,88,12,'#8a6238','#4a2a10',2)}${L('M72 -226L56 -100','#c8c8d8',3)}${C(54,-84,22,'#f2c14e','#a07010',3)}${C(54,-84,9,'#fff6c8')}${L('M14 -66Q54 -48 94 -66','rgba(255,255,255,.35)',3)}`;
const jahreskreis=()=>`<g transform="translate(0 -26) scale(1 .36)">${[['#8ccf6a','M0 0H96A96 96 0 0 0 0 -96Z'],['#f6d84a','M0 0V96A96 96 0 0 0 96 0Z'],['#e8802a','M0 0H-96A96 96 0 0 0 0 96Z'],['#9ad0f0','M0 0V-96A96 96 0 0 0 -96 0Z']].map(([c,d])=>P(d,c,'#fff',4)).join('')}${C(0,0,18,'#fff6c8','#7a5ac0',4)}</g>${U('jzblume',34,-60,24,'#e8507a')}${U('jzsonne',34,-26,24,'#c8780a')}${U('jzblatt',-60,-26,24,'#8a3a10')}${U('jzflocke',-60,-60,24,'#3a6aa8')}`;
const mond=()=>`${pf(60,250)}${R(-86,-50,172,100,'#1a1450','#c8a040',5)}${[-66,-33,0,33,66].map((x,k)=>C(x,0,13,'#f6f0c0')+(k==4?'':C(x+[0,8,14,22][k],0,13,'#1a1450'))+C(x,0,13,'none','#f6f0c0',1)).join('')}${stern(-60,-30,5,'#fff6c8')}${stern(50,32,4,'#fff6c8')}`;
const flieg=()=>`${[[-40,-20,-18],[10,10,12],[-6,-60,6]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${R(-30,-38,60,76,'#fff','#8a7a9a',3)}${R(-30,-38,60,18,'#e8507a')}${C(0,-29,4,'#fff')}${L('M-18 -8H18M-18 6H18M-18 20H8','#b8b0c8',3)}</g>`).join('')}${L('M50 -50Q70 -60 84 -48M54 -30Q76 -34 90 -22','rgba(255,255,255,.5)',3)}`;
const wasseruhr=()=>`${sch(60)}${L('M-40 -190V0M40 -190V0','#7a5ac0',4)}${R(-34,-196,68,10,'#7a5ac0','#2a1a5a',3)}${P('M-30 -170H30L22 -110H-22Z','rgba(200,230,255,.35)','#b8c8f0',3)}${P('M-27 -150H27L22 -110H-22Z','#6ac0f0')}${P('M-18 -100H18L16 -50H-16Z','rgba(200,230,255,.35)','#b8c8f0',3)}${P('M-16 -66H16L16 -50H-16Z','#6ac0f0')}${R(-34,-40,68,40,'rgba(200,230,255,.35)','#b8c8f0',3)}${R(-30,-18,60,18,'#6ac0f0')}${L('M0 -110V-100M0 -50V-40','#6ac0f0',3)}${L('M34 -34H44M34 -20H44M34 -8H44','#c8a040',2)}`;
const sternkarte=()=>`${sch(50)}${L('M-40 0L-20 -140M40 0L20 -140M0 0V-150','#8a6238',6)}${R(-62,-210,124,86,'#1a1450','#c8a040',4)}${[[-40,-190],[-14,-176],[10,-196],[34,-180],[44,-150],[-30,-150]].map(([x,y])=>stern(x,y,5,'#fff6c8')).join('')}${L('M-40 -190L-14 -176L10 -196L34 -180L44 -150M-14 -176L-30 -150','rgba(255,246,200,.6)',1.5)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer .ob{opacity:0}.tuer.offen .ob{opacity:1}.tuer.offen #bl{transform:scaleX(.12)}.tuer.offen #br{transform:scaleX(.12)}.tuer.offen .bud{transform:scale(1.8);opacity:0}.tuer.offen #sg{transform:translateX(190px);opacity:0}.tuer #st{transform:scaleX(.04)}.tuer.offen #st{transform:scaleX(1)}.tuer.offen #ll{transform:translateX(-140px)}.tuer.offen #lr{transform:translateX(140px)}.tuer.offen #sd{transform:scaleX(.14)}.tuer.offen #sh{transform:translateY(70px);opacity:0}.tuer.offen #zd{transform:scaleX(.1);opacity:0}.tuer.offen #zh{transform:rotate(720deg)}</style>`;
function tuerBlumen(n){
let a='',b='',kn='',bo='';
for(let i=0;i<5;i++){a+=E(432+i%2*30,226+i*48,34,26,i%2?'#6fb85a':'#8ccf6a','#3f8a3a',2);b+=E(568-i%2*30,250+i*48,34,26,i%2?'#8ccf6a':'#6fb85a','#3f8a3a',2);}
[[392,236,'#9a6ae0'],[392,340,'#f08ac0'],[392,430,'#f6d84a'],[608,236,'#f6d84a'],[608,340,'#e8507a'],[608,430,'#9a6ae0'],[430,166,'#f08ac0'],[500,150,'#9a6ae0'],[570,166,'#f6d84a']].forEach(([x,y,c])=>{
kn+=`<g class="tb bud" style="transform-origin:${x}px ${y}px">${E(x,y,8,14,c,'#5a3a7a',1.5)}</g>`;
bo+=[0,72,144,216,288].map(t=>E(x+10*Math.cos(t*.01745),y+10*Math.sin(t*.01745),8,8,c,'#5a3a7a',1)).join('')+C(x,y,5,'#fff6a0');
});
return`${P('M372 470V210Q372 150 500 150Q628 150 628 210V470Z','#6fb85a','#3f8a3a',5)}${R(410,190,180,280,'#fff0b0')}${C(500,300,140,'url(#licht)')}${C(500,270,38,'#fff6a0')}${P('M410 400Q470 370 520 390T590 380V470H410Z','#9ad870')}${C(450,430,6,'#f6d84a')}${C(540,440,6,'#f08ac0')}
   <g id="bl" class="tb" style="transform-origin:410px 330px">${R(410,190,92,280,'#6fb85a','#3f8a3a',3)}${a}</g>
   <g id="br" class="tb" style="transform-origin:590px 330px">${R(498,190,92,280,'#6fb85a','#3f8a3a',3)}${b}</g>
   ${kn}<g class="tb ob">${bo}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerSteg(n){
let s='',w='',q='';for(let k=0;k<4;k++)s+=R(410+k*48,168,36,24,'#e8cf8c','#a08040',2);
for(let k=0;k<7;k++)w+=L(`M${416+k*26} ${330+(k%3)*30}q8 -6 16 0t16 0`,'#bfe8ff',3);
for(let k=0;k<6;k++)q+=L(`M${434+k*28} 414V440`,'#5a3a1c',3);
return`${R(372,170,38,300,'#e8cf8c','#a08040',3)}${R(590,170,38,300,'#e8cf8c','#a08040',3)}${P('M372 190Q372 130 500 130Q628 130 628 190Z','#e8cf8c','#a08040',4)}${L('M500 130V92','#6a4a2a',3)}${P('M500 92L532 102L500 112Z','#e74c3c')}${C(398,220,5,'#fff0e0')}${C(604,300,6,'#f8c8b8')}
   ${R(410,190,180,120,'#9adcf8')}${R(410,310,180,160,'#3a9ad8')}${C(540,230,24,'#fff6a0')}${C(500,300,130,'url(#licht)')}${w}
   <g id="st" class="tb" style="transform-origin:410px 420px">${R(410,414,180,26,'#b8803a','#5a3a1c',3)}${q}</g>
   <g id="sg" class="tb">${R(410,190,180,280,'#e8cf8c','#a08040',4)}${s}${L('M430 250h14M520 270h14M450 380h14M540 400h14M470 440h14','#c8a860',4)}${C(436,300,7,'#fff0e0','#c89a60',1.5)}${C(560,350,7,'#f8c8b8','#c89a60',1.5)}${sPl(n,330)}</g>`;
}
function tuerLaub(n){
let t='',hl='',hr='';
[[424,'#6a4a28'],[470,'#7a5230'],[530,'#6a4a28'],[576,'#7a5230']].forEach(([x,c],k)=>{t+=R(x-6,200+k%2*20,12,270-k%2*20,c)+C(x,196+k%2*20,34,k%2?'#e8a020':'#d8702a');});
for(let k=0;k<8;k++){hl+=E(424+(k*13)%70,230+(k*37)%220,11,5,['#e8a020','#c0402a','#b8802a'][k%3],'#7a3a14',1);hr+=E(504+(k*13)%70,240+(k*41)%210,11,5,['#c0402a','#e8a020','#b8802a'][k%3],'#7a3a14',1);}
return`<defs><clipPath id="lbclip"><rect x="406" y="150" width="188" height="320"/></clipPath></defs>${R(366,150,268,28,'#8a6238','#3a2410',3)}${R(366,170,34,300,'#8a6238','#3a2410',3)}${R(600,170,34,300,'#8a6238','#3a2410',3)}${L('M376 178V470M390 178V470M610 178V470M624 178V470','#5a3a18',2)}
   ${R(410,190,180,280,'#ffd070')}${C(500,330,130,'url(#licht)')}${t}${P('M410 470L450 410H550L590 470Z','#e8a030')}
   <g clip-path="url(#lbclip)"><g id="ll" class="tb">${P('M410 470V240Q420 194 500 200V470Z','#d8702a','#7a3a14',3)}${hl}${R(410,300,90,14,'#8a6238','#3a2410',2)}${R(410,400,90,14,'#8a6238','#3a2410',2)}</g><g id="lr" class="tb">${P('M590 470V240Q580 194 500 200V470Z','#d8702a','#7a3a14',3)}${hr}${R(500,300,90,14,'#8a6238','#3a2410',2)}${R(500,400,90,14,'#8a6238','#3a2410',2)}</g></g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuerSchnee(n){
let s='';for(let k=0;k<6;k++)s+=L(`M${420+k*30} 194V466`,'#5a3a18',3);
return`${P('M372 470V190Q372 150 500 150Q628 150 628 190V470Z','#7a5230','#3a2410',5)}${P('M360 470Q362 438 380 434Q400 438 402 470ZM598 470Q600 438 620 434Q638 438 640 470Z','#fff','#d8e4f4',2)}${R(410,190,180,280,'#16224a')}${[[430,220],[470,250],[570,270],[455,300],[580,225]].map(([x,y])=>stern(x,y,4,'#fff6c8')).join('')}${C(545,236,16,'#fff6c8')}${C(500,330,130,'url(#licht)')}${P('M410 420Q460 396 510 416T590 408V470H410Z','#eef4ff')}${P('M440 440L462 380L484 440ZM520 444L546 372L572 444Z','#1a4a30')}
   <g id="sd" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,'#8a5a30','#3a2410',4)}${s}${R(410,300,180,10,'#5a3a18')}${R(410,400,180,10,'#5a3a18')}<circle cx="500" cy="250" r="26" fill="none" stroke="#2e7a3a" stroke-width="9"/>${C(486,226,4,'#e8402a')}${C(514,228,4,'#e8402a')}${C(500,278,5,'#e8402a')}${C(568,340,7,'#f2c14e','#a07010',2)}${P('M410 470V446Q440 436 470 446T530 446T590 440V470Z','#fff')}</g>
   <g id="sh" class="tb">${P('M398 200Q392 160 436 168Q466 146 500 164Q536 146 566 168Q608 160 602 200Q580 190 560 200Q530 188 500 202Q470 188 440 200Q418 190 398 200Z','#fff','#b8c8e0',3)}${P('M430 200v16q4 6 8 0v-16ZM520 202v22q4 6 8 0v-22Z','#fff')}</g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuerUhr(n){
const tk=[...Array(12)].map((_,i)=>`<rect x="-3" y="-108" width="6" height="${i%3?10:20}" fill="#2a2060" transform="translate(500 352) rotate(${i*30})"/>`).join('');
return`${P('M356 470V240Q356 130 500 130Q644 130 644 240V470Z','#5a4a8a','#1a1040',5)}${[...Array(7)].map((_,k)=>stern(380+k*40,150+(k*37)%30,4,'#f6e8a0')).join('')}${R(410,190,180,280,'#f4f0ff')}${C(500,330,130,'url(#licht)')}${P('M410 470L450 400H550L590 470Z','#c8c0f0')}${R(450,250,100,150,'#fffbe8')}
   <g id="zd" class="tb" style="transform-origin:500px 352px">${R(410,190,180,280,'#2a2060')}${C(500,352,118,'#fffbe8','#c8a040',6)}${tk}<g id="zh" class="tb" style="transform-origin:500px 352px">${L('M500 352V286','#2a2060',7)}${L('M500 352L544 374','#2a2060',6)}${C(500,352,8,'#e8507a')}</g></g>
   <g class="tb pl">${sPl(n,412)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'blumentor';
const arten={blumentor:[tuerBlumen,'Blütentor mit Zahlenschloss'],steg:[tuerSteg,'Sandburg-Tor am Steg mit Zahlenschloss'],laub:[tuerLaub,'Laubhaufen-Tor mit Zahlenschloss'],schnee:[tuerSchnee,'Verschneite Holztür mit Zahlenschloss'],uhr:[tuerUhr,'Zifferblatt-Tor mit Zahlenschloss']};
const a=arten[art]||arten.blumentor;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.jahreszeiten={
name:"Die Jahreszeiten-Reise",
symbole:["jzblume","jzsonne","jzblatt","jzflocke","jzuhr"],
symbolNamen:["Blume","Sonne","Blatt","Schneeflocke","Uhr"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="60" cy="45" r="40" fill="#fff6e0" stroke="#7a5ac0" stroke-width="3"/><path d="M60 45V9A36 36 0 0 1 96 45Z" fill="#8ccf6a"/><path d="M60 45H96A36 36 0 0 1 60 81Z" fill="#f6d84a"/><path d="M60 45V81A36 36 0 0 1 24 45Z" fill="#e8802a"/><path d="M60 45H24A36 36 0 0 1 60 9Z" fill="#9ad0f0"/><circle cx="60" cy="45" r="17" fill="#fffbe8" stroke="#7a5ac0" stroke-width="3"/><path d="M60 45V33M60 45L68 50" stroke="#2a2060" stroke-width="3" stroke-linecap="round"/><use href="#sym-jzblatt" x="70" y="56" width="22" height="22" color="#8a3a10"/></svg>`,
texte:{
einleitung:"Ihr schlagt ein altes Kalenderbuch auf – und plötzlich wirbelt euch ein bunter Wind mitten in die Jahreszeiten! Die Jahreszeiten-Fee hat alles durcheinandergebracht, und die große Jahresuhr steht still. Der kleine Kuckuck flattert herbei und ruft: Nur wer alle Zahlenschlösser öffnet, kann die Uhr wieder anstellen! Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände in jeder Jahreszeit. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Schafft ihr es durch das ganze Jahr, vom Frühling bis zum Winter?",
startKnopf:"Auf Reise durchs Jahr",
hinweisGeber:"Der kleine Kuckuck ruft:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Der Kuckuck schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Zeit läuft davon!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und die Jahresuhr trotzdem noch anstellen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und die Jahresuhr wieder angestellt. Die Jahreszeiten-Fee ist stolz auf euch!"
},
texteDu:{
einleitung:"Du schlägst ein altes Kalenderbuch auf – und plötzlich wirbelt dich ein bunter Wind mitten in die Jahreszeiten! Die Jahreszeiten-Fee hat alles durcheinandergebracht, und die große Jahresuhr steht still. Der kleine Kuckuck flattert herbei und ruft: Nur wer alle Zahlenschlösser öffnet, kann die Uhr wieder anstellen! Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände in jeder Jahreszeit. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Schaffst du es durch das ganze Jahr, vom Frühling bis zum Winter?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Der Kuckuck schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und die Jahresuhr trotzdem noch anstellen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und die Jahresuhr wieder angestellt. Die Jahreszeiten-Fee ist stolz auf dich!"
},
einfach:{
name:"Die Jahreszeiten-Reise",
symbolNamen:["Blume","Sonne","Blatt","Schneeflocke","Uhr"],
texte:{
einleitung:"Ihr öffnet ein altes Kalender-Buch. Schwups! Ihr seid mitten im Jahr. Die Fee hat die Jahreszeiten vertauscht. Die große Uhr steht still. Der kleine Kuckuck sagt: Öffnet alle Zahlenschlösser. Dann geht die Uhr wieder. An jedem Durchgang hängt ein Zahlenschloss. Löst die Aufgaben. Für jede richtige Aufgabe bekommt ihr eine Zahl. Schafft ihr das ganze Jahr?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit läuft davon!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Die Jahresuhr geht wieder. Die Fee ist stolz auf euch!"
},
texteDu:{
einleitung:"Du öffnest ein altes Kalender-Buch. Schwups! Du bist mitten im Jahr. Die Fee hat die Jahreszeiten vertauscht. Die große Uhr steht still. Der kleine Kuckuck sagt: Öffne alle Zahlenschlösser. Dann geht die Uhr wieder. An jedem Durchgang hängt ein Zahlenschloss. Löse die Aufgaben. Für jede richtige Aufgabe bekommst du eine Zahl. Schaffst du das ganze Jahr?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Die Jahresuhr geht wieder. Die Fee ist stolz auf dich!"
},
raeume:[
{titel:"Die Frühlingswiese",intro:"Hier blühen Blumen. Die Bienen summen. Findet die Zahlen für das Blüten-Tor!",introDu:"Hier blühen Blumen. Die Bienen summen. Finde die Zahlen für das Blüten-Tor!",
objekte:[{name:"Frosch-Tafel",fund:"An der Tafel klebt:"},{name:"Krokusse",fund:"Bei den Krokussen liegt:"},{name:"Bienenkorb",fund:"Am Bienenkorb klebt:"},{name:"Regenschirm",fund:"Am Schirm hängt:"},{name:"Vogelnest",fund:"Im Nest liegt:"}],
infoObjekte:[{name:"April-Kalender",fund:"Am Kalender klebt:"},{name:"Gießkanne",fund:"An der Kanne klebt:"},{name:"Samen-Tüten",fund:"Bei den Tüten liegt:"}]},
{titel:"Der Sommerstrand",intro:"Die Sonne scheint. Das Meer glitzert. Eine Sandburg ist das Tor.",
objekte:[{name:"Sonnenschirm",fund:"Am Schirm klebt:"},{name:"Muschel-Eimer",fund:"Im Eimer liegt:"},{name:"Rettungsring",fund:"Am Ring hängt:"},{name:"Eis-Wagen",fund:"Am Eis-Wagen klebt:"},{name:"Strandkorb",fund:"Im Strandkorb liegt:"}],
infoObjekte:[{name:"Thermometer",fund:"Am Thermometer klebt:"},{name:"Fernrohr",fund:"Am Fernrohr klebt:"},{name:"Sonnen-Tafel",fund:"An der Tafel klebt:"}]},
{titel:"Der Herbstacker",intro:"Bunte Blätter liegen am Boden. Ein Laub-Haufen ist das Tor.",
objekte:[{name:"Kürbisse",fund:"Unter den Kürbissen liegt:"},{name:"Vogelscheuche",fund:"An der Vogelscheuche hängt:"},{name:"Drachen",fund:"Am Drachen klebt:"},{name:"Laubhaufen",fund:"Im Laub liegt:"},{name:"Apfelkorb",fund:"Im Korb liegt:"}],
infoObjekte:[{name:"Vogel-Tafel",fund:"An der Tafel klebt:"},{name:"Pilze",fund:"Bei den Pilzen liegt:"},{name:"Erntekranz",fund:"Am Kranz hängt:"}]},
{titel:"Die Winterhütte",intro:"Im Kamin brennt ein Feuer. Draußen fällt Schnee. Die Tür ist noch zu.",
objekte:[{name:"Kamin",fund:"Am Kamin liegt:"},{name:"Schlitten",fund:"Auf dem Schlitten liegt:"},{name:"Schneemann",fund:"Beim Schneemann liegt:"},{name:"Mützen-Brett",fund:"An den Mützen hängt:"},{name:"Futterhaus",fund:"Im Futterhaus liegt:"}],
infoObjekte:[{name:"Eiszapfen-Maß",fund:"Am Maß klebt:"},{name:"Tannenzweige",fund:"Zwischen den Zweigen steckt:"},{name:"Advents-Kalender",fund:"Am Kalender klebt:"}]},
{titel:"Das Zeitportal",intro:"Hier tickt eine riesige Uhr. Das Tor ist ein Zifferblatt. Öffnet das letzte Schloss!",introDu:"Hier tickt eine riesige Uhr. Das Tor ist ein Zifferblatt. Öffne das letzte Schloss!",
objekte:[{name:"Sanduhr",fund:"An der Sanduhr klebt:"},{name:"Weltzeit-Uhren",fund:"An den Uhren klebt:"},{name:"Pendel",fund:"Am Pendel hängt:"},{name:"Jahres-Kreis",fund:"Auf dem Kreis liegt:"},{name:"Mond-Tafel",fund:"An der Tafel klebt:"}],
infoObjekte:[{name:"Kalender-Blätter",fund:"Zwischen den Blättern steckt:"},{name:"Wasseruhr",fund:"An der Wasseruhr klebt:"},{name:"Sternen-Karte",fund:"An der Karte klebt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Frühlingswiese",
intro:"Auf der Frühlingswiese blühen Krokusse und Tulpen, und die Bienen summen von Blume zu Blume. Ein Tor aus Blüten versperrt den Weg. Findet die Ziffern, um es zu öffnen!",
introDu:"Auf der Frühlingswiese blühen Krokusse und Tulpen, und die Bienen summen von Blume zu Blume. Ein Tor aus Blüten versperrt den Weg. Finde die Ziffern, um es zu öffnen!",
tuerX:1300,tuerArt:"blumentor",
hintergrund:()=>`${defs('#9be07a','#5fb450','#fff8c8','#bfe4fa','#fff6e8')}${R(0,0,1600,470,'url(#himmel)')}${C(260,100,200,'url(#licht)')}${C(260,100,40,'#fffbd0')}${E(700,90,90,22,'#fff')}${E(780,76,60,18,'#fff')}${E(1200,130,100,22,'#fff')}${P('M0 330Q300 250 600 320T1200 280T1600 320V470H0Z','#cdeab8')}${P('M0 400Q400 340 800 400T1600 380V470H0Z','#b4e09a')}${[120,560,1000,1500].map((x,k)=>R(x-12,250,24,220,'#8a6a4a')+krone(x,230,64+k%2*10,'#f8c0d8')+[...Array(7)].map((_,j)=>C(x-50+j*17,200+(j*29)%60,5,'#fff')).join('')).join('')}${[...Array(9)].map((_,k)=>E(300+k*130,200+(k*47)%120,9,5,'#f6d84a')).join('')}${boden(1)}`,
objekte:[
{name:"Wetterfrosch-Tafel",x:300,y:230,wand:true,by:-70,zeichne:wetterfrosch,fund:"An der Wetterfrosch-Tafel klebt:"},
{name:"Krokusgruppe",x:600,boden:620,fuss:4,by:-75,zeichne:krokus,fund:"Zwischen den Krokussen liegt:"},
{name:"Bienenstock",x:1000,boden:700,fuss:4,by:-110,zeichne:bienenkorb,fund:"Am Bienenstock klebt:"},
{name:"Regenschirm im Ständer",x:150,boden:690,fuss:4,by:-190,zeichne:schirmst,fund:"Am Regenschirm hängt:"},
{name:"Vogelnest im Busch",x:850,boden:740,fuss:4,by:-115,zeichne:nestbusch,fund:"Im Vogelnest liegt:"}
],
infoObjekte:[{name:"Aprilkalender",x:800,y:250,wand:true,by:-80,zeichne:aprilkal,fund:"Am Kalender klebt:"},{name:"Gießkanne",x:450,boden:730,fuss:4,by:-100,zeichne:kanne,fund:"An der Gießkanne klebt:"},{name:"Saattüten-Ständer",x:1450,boden:650,fuss:4,by:-150,zeichne:saat,fund:"Bei den Saattüten liegt:"}]},
{titel:"Der Sommerstrand",
intro:"Am Sommerstrand scheint die Sonne, und das Meer glitzert blau. Eine große Sandburg versperrt den Steg. Findet die Ziffern, um den Weg frei zu machen!",
introDu:"Am Sommerstrand scheint die Sonne, und das Meer glitzert blau. Eine große Sandburg versperrt den Steg. Finde die Ziffern, um den Weg frei zu machen!",
tuerX:500,tuerArt:"steg",
hintergrund:()=>`${defs('#f4dc9a','#e0be70','#fff2b0','#3aa8f0','#cdeeff')}${R(0,0,1600,470,'url(#himmel)')}${C(1250,120,240,'url(#licht)')}${C(1250,120,56,'#fff3a0')}${E(400,100,100,22,'#fff')}${E(480,86,60,18,'#fff')}${E(800,150,90,20,'#fff')}${R(0,300,1600,170,'#2a9ad8')}${R(0,300,1600,16,'#5ac0f0')}${[...Array(20)].map((_,k)=>L(`M${k*90} ${350+(k*37)%110}q20 -8 40 0t40 0`,'#bfe8ff',3)).join('')}${P('M900 300H1000L970 330H920Z','#e8507a')}${P('M950 296V230L1000 296Z','#fff','#c8d8e8',2)}${R(949,226,3,70,'#5a3a1c')}${P('M0 470Q200 430 400 460Q700 420 1000 462Q1300 430 1600 460V470Z','#e8cc88')}${[[120,1],[1480,-1]].map(([x,s])=>L(`M${x} 470Q${x+30*s} 340 ${x+10*s} 240`,'#8a6238',16)+L(`M${x+10*s} 240Q${x-30} 200 ${x-70} 230M${x+10*s} 240Q${x+10*s} 180 ${x+50} 170M${x+10*s} 240Q${x+60} 190 ${x+100} 225M${x+10*s} 240Q${x-20} 260 ${x-50} 300M${x+10*s} 240Q${x+50} 260 ${x+80} 300`,'#2e9a4a',9)+C(x+8*s,250,6,'#6a4a2a')+C(x+22*s,252,6,'#6a4a2a')).join('')}${boden(2)}`,
objekte:[
{name:"Sonnenschirm",x:850,boden:620,fuss:4,by:-235,zeichne:schirmS,fund:"Unter dem Sonnenschirm liegt:"},
{name:"Eimer mit Muscheln",x:1100,boden:740,fuss:4,by:-100,zeichne:eimer,fund:"Im Eimer liegt:"},
{name:"Rettungsring",x:1000,y:240,wand:true,by:-70,zeichne:ring,fund:"Am Rettungsring hängt:"},
{name:"Eisstand",x:200,boden:680,fuss:4,by:-170,zeichne:eisstand,fund:"Am Eisstand klebt:"},
{name:"Strandkorb",x:1400,boden:600,fuss:4,by:-165,zeichne:korb,fund:"Im Strandkorb liegt:"}
],
infoObjekte:[{name:"Thermometer",x:1250,y:230,wand:true,by:-100,zeichne:thermo,fund:"Am Thermometer klebt:"},{name:"Fernrohr",x:700,boden:700,fuss:4,by:-140,zeichne:fernrohr,fund:"Am Fernrohr klebt:"},{name:"Sonnenschutz-Tafel",x:330,boden:600,fuss:4,by:-135,zeichne:sonnenschutz,fund:"Hinter der Tafel klebt:"}]},
{titel:"Der Herbstacker",
intro:"Auf dem Herbstacker liegen bunte Blätter und dicke Kürbisse. Ein Laubhaufen mit Brettern bildet das Tor. Findet die Ziffern, um es zu öffnen!",
introDu:"Auf dem Herbstacker liegen bunte Blätter und dicke Kürbisse. Ein Laubhaufen mit Brettern bildet das Tor. Finde die Ziffern, um es zu öffnen!",
tuerX:1000,tuerArt:"laub",
hintergrund:()=>`${defs('#8a6a3a','#5a3a1c','#ffb860','#b8a898','#f6d8a0')}${R(0,0,1600,470,'url(#himmel)')}${C(1250,120,240,'url(#licht)')}${[[200,90,120],[620,60,150],[1000,110,110],[1400,80,130]].map(([x,y,w])=>E(x,y,w,26,'#a89888')+E(x+w*.4,y-14,w*.6,20,'#b8a898')).join('')}${P('M0 330Q300 270 700 320T1300 290T1600 320V470H0Z','#c89a50')}${P('M0 400Q400 350 900 400T1600 390V470H0Z','#a8782a')}${[100,300,700,860,1180,1420,1560].map((x,k)=>R(x-6,290-k%3*10,12,120,'#6a4a28')+C(x,270-k%3*10,50,['#d8602a','#e8a020','#c0402a'][k%3])+C(x-26,300-k%3*10,32,['#e8a020','#d8602a','#e8a020'][k%3])).join('')}${R(440,330,110,80,'#b04a30','#5a1a10',3)}${P('M428 332L495 288L562 332Z','#7a2a1a','#3a1008',3)}${R(480,362,30,48,'#5a2a10')}${boden(3)}`,
objekte:[
{name:"Kürbisgruppe",x:400,boden:690,fuss:4,by:-110,zeichne:kuerbisse,fund:"Unter dem Kürbis liegt:"},
{name:"Vogelscheuche",x:700,boden:620,fuss:4,by:-200,zeichne:scheuche,fund:"An der Vogelscheuche hängt:"},
{name:"Drachen am Zaun",x:1300,y:250,wand:true,by:-100,zeichne:drache,fund:"Am Drachen klebt:"},
{name:"Laubhaufen",x:250,boden:740,fuss:4,by:-125,zeichne:laubh,fund:"Im Laub liegt:"},
{name:"Apfelkorb",x:1450,boden:700,fuss:4,by:-125,zeichne:apfelkorb,fund:"Im Apfelkorb liegt:"}
],
infoObjekte:[{name:"Zugvögel-Tafel",x:550,y:240,wand:true,by:-70,zeichne:zugv,fund:"An der Zugvögel-Tafel klebt:"},{name:"Pilze",x:850,boden:735,fuss:4,by:-85,zeichne:pilze,fund:"Bei den Pilzen liegt:"},{name:"Erntekranz-Ständer",x:1180,boden:650,fuss:4,by:-185,zeichne:kranz,fund:"Am Erntekranz hängt:"}]},
{titel:"Die Winterhütte",
intro:"In der Winterhütte knistert das Feuer im Kamin, und draußen vor dem Fenster fällt Schnee. Die verschneite Tür ist noch zu. Findet die Ziffern, um sie zu öffnen!",
introDu:"In der Winterhütte knistert das Feuer im Kamin, und draußen vor dem Fenster fällt Schnee. Die verschneite Tür ist noch zu. Finde die Ziffern, um sie zu öffnen!",
tuerX:400,tuerArt:"schnee",
hintergrund:()=>`${defs('#8a5a30','#4a2a14','#ffb050','#5a3a1c','#3a2410')}${[...Array(16)].map((_,k)=>R(k*100,0,100,470,k%2?'#8a5a34':'#7a4c2a','#4a2a14',3)).join('')}${R(0,0,1600,34,'#3a2010')}${R(1130,100,250,230,'#16224a','#4a2a14',12)}${[...Array(26)].map((_,k)=>C(1146+(k*53)%220,114+(k*71)%200,2.5,'#fff')).join('')}${C(1190,150,20,'#fff6c8')}${P('M1130 330Q1250 290 1380 320V330Z','#eef4ff')}${L('M1255 100V330M1130 215H1380','#4a2a14',8)}${R(1112,330,286,16,'#6a4a28','#3a2410',3)}${C(900,300,430,'url(#licht)')}${boden(4)}${E(700,680,260,46,'#a02a2a','#5a1010',4)}${E(700,680,190,28,'none','#f6d890',3)}`,
objekte:[
{name:"Kamin",x:950,boden:600,fuss:4,by:-195,zeichne:kamin,fund:"Am Kamin liegt:"},
{name:"Schlitten",x:700,boden:700,fuss:4,by:-85,zeichne:schlitten,fund:"Auf dem Schlitten liegt:"},
{name:"Schneemann",x:1150,boden:740,fuss:4,by:-160,zeichne:schneemann,fund:"Beim Schneemann liegt:"},
{name:"Mütze-und-Schal-Brett",x:750,y:240,wand:true,by:-50,zeichne:garderobe,fund:"Am Brett hängt:"},
{name:"Futterhäuschen",x:1300,boden:640,fuss:4,by:-200,zeichne:futter,fund:"Im Futterhäuschen liegt:"}
],
infoObjekte:[{name:"Eiszapfen-Messer",x:1450,y:240,wand:true,by:-100,zeichne:eismesser,fund:"Am Eiszapfen-Messer klebt:"},{name:"Tannenzweige",x:550,boden:740,fuss:4,by:-145,zeichne:tannenz,fund:"Zwischen den Tannenzweigen steckt:"},{name:"Adventskalender-Ständer",x:1480,boden:620,fuss:4,by:-215,zeichne:advent,fund:"Am Adventskalender klebt:"}]},
{titel:"Das Zeitportal",
intro:"Im Zeitportal tickt eine riesige Uhr zwischen den Sternen. Das Tor ist ein großes Zifferblatt. Findet die letzten Ziffern – dann läuft die Jahresuhr wieder!",
introDu:"Im Zeitportal tickt eine riesige Uhr zwischen den Sternen. Das Tor ist ein großes Zifferblatt. Finde die letzten Ziffern – dann läuft die Jahresuhr wieder!",
tuerX:800,tuerArt:"uhr",
hintergrund:()=>`${defs('#3a2a7a','#1a1240','#b8a0ff','#1a1450','#4a2a8a')}${R(0,0,1600,470,'url(#himmel)')}${[...Array(40)].map((_,k)=>stern((k*197)%1600,(k*61)%440+10,3+k%3*2,'#fff6c8')).join('')}${C(1500,90,40,'#f6f0c0')}${C(250,230,170,'#2a2068','#b8a0f0',8)}${[...Array(12)].map((_,k)=>`<rect x="-3" y="-158" width="6" height="${k%3?10:20}" fill="#b8a0f0" transform="translate(250 230) rotate(${k*30})"/>`).join('')}${L('M250 230V120M250 230L320 270','#f2c14e',8)}${C(250,230,12,'#f2c14e')}${[700,870].map(x=>R(x,0,34,470,'#4a3a8a','#1a1040',3)).join('')}${C(800,300,420,'url(#licht)')}${boden(5)}`,
objekte:[
{name:"Sanduhr",x:450,boden:650,fuss:4,by:-215,zeichne:sanduhr,fund:"An der Sanduhr klebt:"},
{name:"Weltzeituhr",x:560,y:240,wand:true,by:-80,zeichne:weltzeit,fund:"An der Weltzeituhr klebt:"},
{name:"Pendel",x:1100,boden:600,fuss:4,by:-255,zeichne:pendel,fund:"Am Pendel hängt:"},
{name:"Jahreskreis",x:950,boden:740,fuss:4,by:-95,zeichne:jahreskreis,fund:"Auf dem Jahreskreis liegt:"},
{name:"Mondphasen-Tafel",x:1050,y:250,wand:true,by:-80,zeichne:mond,fund:"An der Mondphasen-Tafel klebt:"}
],
infoObjekte:[{name:"Kalenderblätter",x:1420,y:230,wand:true,by:-90,zeichne:flieg,fund:"Zwischen den Kalenderblättern steckt:"},{name:"Wasseruhr",x:250,boden:730,fuss:4,by:-210,zeichne:wasseruhr,fund:"An der Wasseruhr klebt:"},{name:"Sternenkarte-Ständer",x:1250,boden:660,fuss:4,by:-235,zeichne:sternkarte,fund:"An der Sternenkarte klebt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="himmelA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ac0f0"/><stop offset="1" stop-color="#fff0d8"/></linearGradient></defs>
   <rect width="1000" height="600" fill="url(#himmelA)"/>${P('M0 450Q250 410 500 440T1000 420V600H0Z','#7ac060')}${P('M0 520Q300 480 600 520T1000 500V600H0Z','#5fa84a')}
   ${R(470,250,60,210,'#8a6238','#4a2a10',4)}${L('M500 300L440 250M500 330L570 280','#8a6238',8)}
   ${P('M500 190H380A120 120 0 0 1 500 70Z','#f8c0d8')}${P('M500 190V70A120 120 0 0 1 620 190Z','#4fa84a')}${P('M500 190H620A120 120 0 0 1 500 310Z','#e8802a')}${P('M500 190V310A120 120 0 0 1 380 190Z','#eef4ff')}
   ${[[430,120],[470,100],[410,160]].map(([x,y])=>C(x,y,6,'#fff','#e8507a',1.5)).join('')}${[[560,120],[590,160],[530,100]].map(([x,y])=>C(x,y,5,'#2e8a3a')).join('')}${[[540,250],[580,220],[600,260]].map(([x,y])=>C(x,y,8,'#e8402a')).join('')}${[[420,220],[460,260],[400,250]].map(([x,y])=>C(x,y,6,'#9ad0f0','#fff',2)).join('')}
   ${C(290,380,56,'#fffbe8','#c8a040',7)}${[...Array(12)].map((_,k)=>`<rect x="-2" y="-48" width="4" height="${k%3?6:12}" fill="#2a2060" transform="translate(290 380) rotate(${k*30})"/>`).join('')}${L('M290 380V344M290 380L312 392','#2a2060',5)}${C(290,380,6,'#e8507a')}${R(284,436,12,40,'#7a5ac0')}
   <g transform="translate(700 150)">${E(0,0,22,12,'#8a6a4a')}${C(20,-8,9,'#a8825a')}${P('M28 -8L42 -5L28 -2Z','#f2a81e')}${P('M-8 -2Q-30 -34 -52 -26Q-34 -6 -8 4Z','#a8825a','#5a3a1c',2)}${P('M-8 2Q-26 28 -46 28Q-30 6 -4 6Z','#c8a070','#5a3a1c',2)}${P('M-20 2L-44 12L-18 8Z','#8a6a4a')}${C(22,-10,2,'#222')}${L('M-60 40Q-80 30 -96 40M-50 60Q-70 56 -84 64','rgba(255,255,255,.7)',3)}</g>
   <path d="M0 0H1000V600H0Z M200 600V180H800V600Z" fill="#4a3a8a" fill-rule="evenodd"/><path d="M200 600V180H800V600" stroke="#1a1040" stroke-width="18" fill="none"/>${C(500,110,72,'#fffbe8','#c8a040',8)}${[...Array(12)].map((_,k)=>`<rect x="-2.5" y="-58" width="5" height="${k%3?7:14}" fill="#2a2060" transform="translate(500 110) rotate(${k*30})"/>`).join('')}${L('M500 110V74M500 110L526 126','#2a2060',6)}${C(500,110,7,'#e8507a')}${[[130,80],[880,100],[110,300],[900,320]].map(([x,y])=>stern(x,y,9,'#f6e8a0')).join('')}`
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
   DIE JAHRESZEITEN-REISE in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei jahreszeiten-raum<n>.js, die sich in RAEUME3D.jahreszeiten[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Grundlage: Bausteine der Mittelalterstadt (hier im Objekt JZ), dazu Farben der vier Jahreszeiten, Schnee, Laub und Kuckuck.
   Kindgerecht: keine Waffen, kein Fleisch, keine religiösen Zeichen als Deko, kein Feuer außer im Kamin.
   =================================================================== */
RAEUME3D.jahreszeiten = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Kirschbaum in Blüte','Am Kirschbaum hängt:','Kirsch-Baum','Am Baum hängt:'],['Ententeich','Am Ufer vom Ententeich liegt:','Teich mit Enten','Am Teich liegt:']],
  [['Surfbretter','An den Surfbrettern klebt:','Surf-Bretter','An den Brettern klebt:'],['Volleyballnetz','Am Volleyballnetz hängt:','Ball-Netz','Am Netz hängt:']],
  [['Traktor mit Anhänger','Am Traktor klebt:','Traktor','Am Traktor klebt:'],['Kastanienbaum','Unter dem Kastanienbaum liegt:','Kastanien-Baum','Unter dem Baum liegt:']],
  [['Eisteich mit Schlittschuhen','Bei den Schlittschuhen liegt:','Eis-Teich','Am Teich liegt:'],['Futterkrippe für Rehe','An der Futterkrippe hängt:','Futter-Krippe','An der Krippe hängt:']],
  [['Zahnrad-Uhrwerk','Am Uhrwerk klebt:','Zahn-Räder','An den Rädern klebt:'],['Jahreszeiten-Baum','Am Jahreszeiten-Baum hängt:','Baum der Jahres-Zeiten','Am Baum hängt:']]
];
const SZ3=SZENARIEN.jahreszeiten;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const JZ = (function(){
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
/* ---------- Jahreszeiten ---------- */
const BLUETE=0xf8c8d8, BLUETE2=0xf0a0bc, KROKUS=0xa070d8, TULPE=0xe8404a, FRISCHGRUEN=0x8ad04a, SAND=0xecd49a, SAND2=0xd8b878, MEERBLAU=0x2a9ad8, MEERTUERKIS=0x3ac8d0,
  LAUBROT=0xc8402a, LAUBORANGE=0xe8862a, LAUBGELB=0xe8c03a, ACKER=0x7a5634, SCHNEE=0xf4f8ff, SCHNEE2=0xdce6f4, EIS=0xbfe4f4, BLOCKHOLZ=0x8a5a30, NACHTBLAU=0x1a1e4a, STERNGOLD=0xffe07a, ZEITLILA=0x6a4ab0;
/* fallende Teilchen (Schneeflocken, Blätter, Blüten) im Quader um die Mitte. farben: Liste; groesse; tempo (fallen je Sekunde); n Anzahl */
function rieseln(k,par,n,farben,groesse,tempo,x1,x2,z1,z2,hoch,flach){
  const geo=flach?new THREE.PlaneGeometry(1,1):new THREE.SphereGeometry(1,5,4), im=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}),n), o=new THREE.Object3D(), C=new THREE.Color(), D=[];
  im.frustumCulled=false; im.userData.lebendig=true; par.add(im);
  for(let i=0;i<n;i++){ D.push([x1+zufall()*(x2-x1),zufall()*hoch,z1+zufall()*(z2-z1),zufall()*6.3]); im.setColorAt(i,C.set(farben[i%farben.length])); }
  k.anim.push(t=>{ for(let i=0;i<n;i++){ const d=D[i], y=hoch-((hoch-d[1]+t*tempo)%hoch); o.position.set(d[0]+Math.sin(t*.9+d[3])*.5,y,d[2]+Math.cos(t*.7+d[3])*.4); o.scale.setScalar(groesse); o.rotation.set(t*1.3+d[3],t+d[3],0); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; });
  return im;
}
/* Kuckuck (Begleiter aus der Geschichte), Füße bei y. Rückgabe { g, fluegel } */
function kuckuck(par,x,y,z,dreh){ const v=vogel(par,x,y,z,dreh,0x7a6a5a,0xe8e0d0); v.g.scale.setScalar(1.6); return v; }
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2,
  MINT, TUERKIS, ROSA, LILA, HIMMEL, GLAS, FELL, FELL2, HOEHLE, HOEHLE2, MARMOR, MARMOR2, TERRAKOTTA, MEER, PERGAMENT, TINTE, ZAHNKUPFER, MESSING, NEONBLAU, NEONVIOLETT, WOLKE, WOLKE2, PASTELLBLAU, ROSENROT, ROSEGOLD, SAMT, SAMTBLAU, ELFENBEIN, KUERBIS, SPIEGEL,
  BLUETE, BLUETE2, KROKUS, TULPE, FRISCHGRUEN, SAND, SAND2, MEERBLAU, MEERTUERKIS, LAUBROT, LAUBORANGE, LAUBGELB, ACKER, SCHNEE, SCHNEE2, EIS, BLOCKHOLZ, NACHTBLAU, STERNGOLD, ZEITLILA, rieseln, kuckuck,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, kind,
  regal, karton, haus, lampe, topfblume,
  EISEN, FACHWERK, LEHM, LEHM2, ZIEGELDACH, SCHIEFER, SANDSTEIN, STROH, BANNERROT, BANNERBLAU, ABENDROT, GLUT, steinBild, fackel, fachwerkhaus, zinnenmauer };
})();

/* Raum 1: Die Frühlingswiese (2D-Raum 1, tuerX 1300, Tür-Art Blütentor). Draußen an einem hellen Frühlingsmorgen:
   saftig hellgrüne Wiese voller Krokusse, Tulpen, Narzissen und Gänseblümchen, blühende Sträucher (gelb und rosa) in den Ecken,
   seitlich Hecken, hinten ein niedriger weißer Holzzaun, dahinter Wiese, Bäume mit frischem Laub und sanfte Hügel,
   hellblauer Himmel mit Schäfchenwolken und hinten links eine kleine Regenwolke (Aprilwetter).
   Gegenstände 1 bis 8 wie im 2D-Szenario (Wetterfrosch-Tafel, Krokusgruppe, Bienenstock, Regenschirm im Ständer, Vogelnest im Busch,
   Aprilkalender, Gießkanne, Saattüten-Ständer), 9 Kirschbaum in Blüte und 10 Ententeich mit Entenfamilie sind neu.
   Ausgang: das Blütentor hinten rechts im Zaun. Ein Torbogen über und über mit Blüten bewachsen, darin zwei Flügel aus Latten mit Blüten.
   Beim Öffnen schwingen die Flügel nach hinten auf, dahinter führt ein Sandweg weiter über die Wiese. Das Zahlenschloss hängt
   auf einer hellen Platte vorn am rechten Torpfeiler.
   Leben: Bienen am Bienenstock und an den Blumen, Schmetterlinge, Vögel am Himmel, Vogeleltern und Küken im Nest, ein hoppelnder Hase,
   Entenmutter mit Küken im Teich, eine Gärtnerin bei den Tulpen, zwei spielende Kinder, ein Opa mit Enkelin am Teich,
   der Kuckuck auf einem Zaunpfosten neben dem Tor, fallende Kirschblüten, ziehende Wolken und Regen aus der Regenwolke. */
RAEUME3D.jahreszeiten[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, RINDE, STEIN, STEIN2, ROT, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, DUNKEL,
  ROSA, LILA, BLUETE, BLUETE2, KROKUS, TULPE, FRISCHGRUEN } = JZ;
const B=36, T=27;
const TX=8, TZ=-13.3;              /* Mitte des Blütentors im hinteren Zaun */
const ZW=1.7;                       /* halbe Breite der Toröffnung */
const ZAUN=0xf4eee0, ZAUN2=0xd8cfbc, HECKE=0x4f9a38, ERDE=0x5a3c22, STROH=0xe0b858, STROH2=0xb88a30, WASSER=0x5ab8e8, WEG=0xdcc690,
  FORSYTHIE=0xf6d23a, ZIERROSA=0xf4a6c4, NARZISSE=0xfff2a8;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
/* sparsame Formen für die vielen kleinen Pflanzen (wenige Dreiecke) */
const HALM=new THREE.ConeGeometry(1,1,4,1,true), STIEL=new THREE.CylinderGeometry(1,1,1,4,1,true), KOPF=new THREE.SphereGeometry(1,6,4),
  SCHEIBE=new THREE.CircleGeometry(1,6), KELCH=new THREE.ConeGeometry(1,1,6);
/* Gras und Blümchen wie JZ.wiesenschmuck, aber mit den sparsamen Formen */
function wiese(par,x1,x2,z1,z2,nGras,nBlumen,frei){
  const G=[], K=[], GF=[LAUB,LAUB2,LAUB3,0x8cba48];
  for(let i=0;i<nGras;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; G.push([x,.09,z,.045,.18+zufall()*.1,.045,GF[i%4],zufall()*3,(zufall()-.5)*.5,(zufall()-.5)*.5]); }
  for(let i=0;i<nBlumen;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; K.push([x,.15,z,.065,.045,.065,[WEISS,GELB,0xf07a9a,0xb08ae0][i%4]]); G.push([x,.07,z,.015,.14,.015,LAUB3]); }
  JZ.viele(par,HALM,G); JZ.viele(par,KOPF,K);
}
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#4f9fe6'],[.28,'#86c4f2'],[.46,'#c8e6fa'],[.5,'#eef8fe'],[1,'#f2f8f0']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
const kreisF=(g,x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
function sonneMal(g,x,y,r){ g.strokeStyle='#f2b81e'; g.lineWidth=Math.max(2,r*.16); for(let i=0;i<8;i++){ const a=i*.785; g.beginPath(); g.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); g.lineTo(x+Math.cos(a)*r*1.65,y+Math.sin(a)*r*1.65); g.stroke(); } kreisF(g,x,y,r,'#ffd83a'); }
function wolkeMal(g,x,y,s,f){ [[0,0,.5],[-.45,.12,.36],[.45,.12,.38],[.2,-.22,.36]].forEach(c=>kreisF(g,x+c[0]*s,y+c[1]*s,c[2]*s,f||'#b8c4d0')); }
function regenMal(g,x,y,s){ wolkeMal(g,x,y,s,'#9aa8b8'); g.strokeStyle='#3a8ad8'; g.lineWidth=Math.max(2,s*.08); [-.35,0,.35].forEach(d=>{ g.beginPath(); g.moveTo(x+d*s,y+s*.45); g.lineTo(x+d*s-s*.1,y+s*.75); g.stroke(); }); }
/* Wetterfrosch-Tafel: Glas mit Leiter, oben sitzt der Frosch, links Sonne oben und Regenwolke unten, ein Pfeil dazwischen (ohne Schrift) */
function froschBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#d4ecf8'; g.fillRect(0,0,512,512); g.strokeStyle='#7a5228'; g.lineWidth=20; g.strokeRect(10,10,492,492);
    sonneMal(g,96,118,38); regenMal(g,96,392,84);
    g.strokeStyle='#4a9a3a'; g.lineWidth=10; g.beginPath(); g.moveTo(96,330); g.lineTo(96,190); g.stroke(); g.fillStyle='#4a9a3a'; g.beginPath(); g.moveTo(70,196); g.lineTo(122,196); g.lineTo(96,166); g.closePath(); g.fill();
    /* Glas mit Deckel und etwas Wasser */
    g.fillStyle='#c8a050'; g.fillRect(200,72,220,34); g.fillStyle='rgba(255,255,255,.6)'; g.fillRect(186,106,248,370); g.fillStyle='#7ac0e8'; g.fillRect(190,418,240,54);
    g.strokeStyle='#5a8aa8'; g.lineWidth=8; g.strokeRect(186,106,248,370); g.fillStyle='rgba(255,255,255,.8)'; g.fillRect(200,130,14,280);
    /* Leiter */
    g.strokeStyle='#8a5a28'; g.lineWidth=9; [262,358].forEach(x=>{ g.beginPath(); g.moveTo(x,170); g.lineTo(x,470); g.stroke(); }); for(let y=200;y<470;y+=44){ g.beginPath(); g.moveTo(262,y); g.lineTo(358,y); g.stroke(); }
    /* Frosch oben auf der Leiter */
    g.fillStyle='#4cb43a'; g.beginPath(); g.ellipse(310,192,50,36,0,0,7); g.fill(); [278,342].forEach(x=>{ kreisF(g,x,152,18,'#4cb43a'); kreisF(g,x,150,11,'#ffffff'); kreisF(g,x+2,151,6,'#1a1a1a'); });
    g.strokeStyle='#1e6a1e'; g.lineWidth=5; g.beginPath(); g.moveTo(282,198); g.quadraticCurveTo(310,218,338,198); g.stroke();
    g.fillStyle='#3a9a2a'; [[268,226],[352,226]].forEach(p=>{ g.beginPath(); g.ellipse(p[0],p[1],22,10,0,0,7); g.fill(); }); kreisF(g,300,200,4,'#f08a9a'); });
}
/* Aprilkalender: Kalenderblatt mit Ringen, oben Blumen und eine große 4, darunter 30 Tage mit Wetterbildchen (nur Zahlen) */
function aprilBild(){
  return bild(512,600,(g)=>{ g.fillStyle='#fffdf4'; g.fillRect(0,0,512,600); g.fillStyle='#f7b2c8'; g.fillRect(0,0,512,132);
    for(let i=0;i<7;i++){ kreisF(g,46+i*70,18,11,'#5a5a64'); kreisF(g,46+i*70,18,5,'#fffdf4'); }
    g.fillStyle='#ffffff'; g.font='700 92px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('4',256,78);
    const tulpe=(x,y,f)=>{ g.strokeStyle='#3a8a2a'; g.lineWidth=5; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+44); g.stroke(); g.fillStyle=f; g.beginPath(); g.moveTo(x-17,y-20); g.lineTo(x-9,y-6); g.lineTo(x,y-22); g.lineTo(x+9,y-6); g.lineTo(x+17,y-20); g.lineTo(x+15,y+4); g.quadraticCurveTo(x,y+14,x-15,y+4); g.closePath(); g.fill(); };
    tulpe(70,70,'#e8404a'); tulpe(120,80,'#f2c14e'); tulpe(400,80,'#a070d8'); tulpe(450,70,'#ffffff');
    const W=[0,1,2,3,0,0,1,2,0,3,1,1,0,2,3,0,1,0,0,2,3,1,0,0,2,1,3,0,0,1], cw=68, ch=90, x0=18, y0=150;
    g.strokeStyle='#e4d8c8'; g.lineWidth=3; for(let r=0;r<=5;r++){ g.beginPath(); g.moveTo(x0,y0+r*ch-6); g.lineTo(x0+7*cw,y0+r*ch-6); g.stroke(); }
    for(let d=0;d<30;d++){ const s=d+2, c=s%7, r=Math.floor(s/7), x=x0+c*cw, y=y0+r*ch;
      g.fillStyle=c===6?'#d83a3a':'#3a3a48'; g.font='700 26px Andika, Arial, sans-serif'; g.textAlign='left'; g.fillText(String(d+1),x+6,y+14);
      const w=W[d], mx=x+cw/2+4, my=y+54;
      if(w===0) sonneMal(g,mx,my,13); else if(w===1) regenMal(g,mx,my-6,36); else if(w===2) wolkeMal(g,mx,my,36); else { sonneMal(g,mx-8,my-6,11); wolkeMal(g,mx+6,my+6,30,'#c8d2dc'); } } });
}
/* Saattüten: eine Reihe mit vier Tüten, Bildchen von Blumen und Gemüse (ohne Schrift). arten: Liste von 4 Namen */
function saatBild(arten){
  return bild(512,160,(g)=>{ g.fillStyle='#8a5a30'; g.fillRect(0,0,512,160);
    const papier=['#fff4d0','#e0f4ff','#ffe4ec','#eaf8d8','#fff0e0','#f0e8ff'];
    arten.forEach((a,i)=>{ const x=10+i*126, y=8, w=114, h=146, mx=x+w/2, my=y+86;
      g.fillStyle=papier[(i+a.length)%papier.length]; g.fillRect(x,y,w,h); g.fillStyle='#ffffff'; g.fillRect(x,y,w,20); g.fillStyle='rgba(0,0,0,.12)'; for(let j=0;j<10;j++) g.fillRect(x+4+j*11,y+16,6,4);
      g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x,y+h-14,w,14);
      if(a==='sonnenblume'){ for(let j=0;j<12;j++){ const b=j*.524; g.fillStyle='#ffc81a'; g.beginPath(); g.ellipse(mx+Math.cos(b)*26,my-8+Math.sin(b)*26,13,7,b,0,7); g.fill(); } kreisF(g,mx,my-8,18,'#6a3a1a'); g.fillStyle='#3a8a2a'; g.fillRect(mx-3,my+14,6,34); }
      else if(a==='moehre'){ g.fillStyle='#f08a1a'; g.beginPath(); g.moveTo(mx-16,my-22); g.lineTo(mx+16,my-22); g.lineTo(mx,my+44); g.closePath(); g.fill(); g.strokeStyle='#3a9a2a'; g.lineWidth=6; [-10,0,10].forEach(d=>{ g.beginPath(); g.moveTo(mx,my-22); g.lineTo(mx+d,my-46); g.stroke(); }); }
      else if(a==='tomate'){ kreisF(g,mx-14,my+4,24,'#e0302a'); kreisF(g,mx+18,my+14,20,'#e8402a'); g.fillStyle='#3a8a2a'; g.fillRect(mx-18,my-24,8,8); g.fillRect(mx+14,my-10,8,8); }
      else if(a==='tulpe'){ g.strokeStyle='#3a8a2a'; g.lineWidth=6; g.beginPath(); g.moveTo(mx,my-4); g.lineTo(mx,my+48); g.stroke(); g.fillStyle='#e8404a'; g.beginPath(); g.moveTo(mx-22,my-40); g.lineTo(mx-11,my-22); g.lineTo(mx,my-42); g.lineTo(mx+11,my-22); g.lineTo(mx+22,my-40); g.lineTo(mx+20,my-6); g.quadraticCurveTo(mx,my+8,mx-20,my-6); g.closePath(); g.fill(); }
      else if(a==='radieschen'){ [[-16,6],[16,10]].forEach(p=>{ kreisF(g,mx+p[0],my+p[1],20,'#d83a6a'); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(mx+p[0]-5,my+p[1]+18); g.lineTo(mx+p[0]+5,my+p[1]+18); g.lineTo(mx+p[0],my+p[1]+34); g.fill(); g.fillStyle='#3a9a2a'; g.beginPath(); g.ellipse(mx+p[0],my+p[1]-30,8,14,0,0,7); g.fill(); }); }
      else if(a==='erbse'){ g.fillStyle='#5ab83a'; g.beginPath(); g.ellipse(mx,my,44,18,-.3,0,7); g.fill(); [-24,-8,8,24].forEach(d=>kreisF(g,mx+d,my-d*.3,9,'#9ae05a')); }
      else if(a==='gaensebluemchen'){ [[-18,-10],[18,8]].forEach(p=>{ for(let j=0;j<12;j++){ const b=j*.524; g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(mx+p[0]+Math.cos(b)*16,my+p[1]+Math.sin(b)*16,9,4,b,0,7); g.fill(); } kreisF(g,mx+p[0],my+p[1],8,'#f2c41e'); }); }
      else if(a==='erdbeere'){ g.fillStyle='#e0303a'; g.beginPath(); g.moveTo(mx-26,my-14); g.quadraticCurveTo(mx,my-30,mx+26,my-14); g.lineTo(mx,my+36); g.closePath(); g.fill(); g.fillStyle='#ffe07a'; for(let j=0;j<8;j++) g.fillRect(mx-14+(j%4)*9,my-8+Math.floor(j/4)*14,3,4); g.fillStyle='#3a9a2a'; g.fillRect(mx-14,my-30,28,8); }
      else if(a==='salat'){ [24,18,12].forEach((r,j)=>kreisF(g,mx,my+4-j*4,r+8,['#4a9a2a','#7ac84a','#b8e88a'][j])); }
      else { [-1,1].forEach(v=>{ g.fillStyle=v<0?'#a070d8':'#f2c14e'; g.beginPath(); g.ellipse(mx+v*18,my-6,12,24,0,0,7); g.fill(); g.fillStyle='#3a8a2a'; g.fillRect(mx+v*18-2,my+16,4,30); }); } }); });
}

/* ---------- Bauteile ---------- */
/* Bienen als Instanzen (Körper, Streifen, Flügel). liste: { x,y,z, R, n, art:'stock' (fliegen aus dem Flugloch hinaus und zurück) oder 'blume' (schwirren umher), tempo } */
function bienen(k,par,liste){
  const N=liste.reduce((s,e)=>s+e.n,0), geo=new THREE.SphereGeometry(1,7,5);
  const mk=(m,n)=>{ const im=new THREE.InstancedMesh(geo,m,n); im.frustumCulled=false; im.userData.lebendig=true; par.add(im); return im; };
  const koerper=mk(new THREE.MeshLambertMaterial({color:0xf6c21a}),N), streifen=mk(new THREE.MeshLambertMaterial({color:0x2a2018}),N*2), fluegel=mk(new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,depthWrite:false}),N*2);
  const b=new THREE.Object3D(), s1=new THREE.Object3D(), s2=new THREE.Object3D(), w1=new THREE.Object3D(), w2=new THREE.Object3D();
  [s1,s2,w1,w2].forEach(o=>b.add(o)); s1.position.set(.01,0,0); s2.position.set(-.05,0,0); w1.position.set(0,.05,.04); w2.position.set(0,.05,-.04);
  const alt=[], B2=[], M4=new THREE.Matrix4(), GR=new THREE.Vector3(.1,.068,.068); liste.forEach(e=>{ for(let j=0;j<e.n;j++) B2.push([e,j]); });
  k.anim.push(t=>{ B2.forEach((p,i)=>{ const e=p[0], j=p[1]; let x,y,z;
      if(e.art==='stock'){ const u=(t*(e.tempo||.18)+j/e.n)%1, s=Math.sin(u*Math.PI), a=j*2.4+u*2.2; x=e.x+Math.cos(a)*e.R*s+Math.sin(a)*e.R*.15*s; z=e.z+Math.abs(Math.sin(a))*e.R*s*.9+e.R*.4*s; y=e.y+s*.9+Math.sin(t*7+j)*.05; }
      else { x=e.x+Math.sin(t*.8+j*2.1)*e.R; z=e.z+Math.sin(t*1.13+j*1.3)*e.R*.7; y=e.y+Math.sin(t*2.3+j)*.18; }
      const a=alt[i]||[x,y,z]; const dx=x-a[0], dz=z-a[2]; if(Math.abs(dx)+Math.abs(dz)>.0005) b.rotation.y=Math.atan2(-dz,dx); else b.rotation.y=(alt[i]&&alt[i][3])||0; alt[i]=[x,y,z,b.rotation.y];
      b.position.set(x,y,z); b.scale.setScalar(1);
      s1.scale.set(.025,.073,.073); s2.scale.set(.025,.063,.063); const f=.4+Math.abs(Math.sin(t*38+i))*.9; w1.rotation.x=-f; w2.rotation.x=f; w1.scale.set(.06,.008,.08); w2.scale.set(.06,.008,.08);
      b.updateMatrixWorld(true);
      koerper.setMatrixAt(i,M4.compose(b.position,b.quaternion,GR));
      streifen.setMatrixAt(i*2,s1.matrixWorld); streifen.setMatrixAt(i*2+1,s2.matrixWorld); fluegel.setMatrixAt(i*2,w1.matrixWorld); fluegel.setMatrixAt(i*2+1,w2.matrixWorld); });
    koerper.instanceMatrix.needsUpdate=streifen.instanceMatrix.needsUpdate=fluegel.instanceMatrix.needsUpdate=true; });
}
/* Ente, schaut nach +x. gr Größe */
function ente(par,gr,koerper,kopf,fluegel){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0); o.scale.setScalar(gr);
  ball(r,.3,koerper,0,.1,0,1.35,.62,.92); ball(r,.13,koerper,-.38,.2,0,1,.55,.8); [-1,1].forEach(v=>ball(r,.2,fluegel,-.04,.17,v*.17,1.3,.5,.4));
  ball(r,.15,kopf,.33,.4,0); ball(r,.1,kopf,.28,.26,0,1,1.3,1); box(r,.17,.04,.11,ORANGE,.51,.37,0);
  [-1,1].forEach(v=>ball(r,.026,SCHWARZ,.42,.45,v*.1));
  verschmelze(r); return o;
}
/* Hase, hoppelt einen Weg entlang (laeufer dreht nach +x) */
function hase(k,weg,tempo,start){
  const o=lebt(k.scene,0,0,0), r=gruppe(o,0,0,0), F=0xa88a68, H=0xeadfcc;
  ball(r,.3,F,0,.34,0,1.3,1,.9); ball(r,.2,F,.34,.6,0); ball(r,.12,H,.24,.38,0,1,1.2,.8); ball(r,.035,0xe88a9a,.53,.6,0);
  [-1,1].forEach(v=>{ ball(r,.03,SCHWARZ,.46,.66,v*.11); const ohr=ball(r,.07,F,.24,.94,v*.08,.6,2.8,.9); ohr.rotation.z=.35; const in2=ball(r,.045,0xf0b0b8,.26,.95,v*.11,.5,2.2,.4); in2.rotation.z=.35;
    ball(r,.12,F,-.18,.12,v*.16,1.7,.55,.7); ball(r,.05,F,.26,.07,v*.1,1.4,.6,.8); });
  ball(r,.11,H,-.42,.42,0); verschmelze(r);
  laeufer(k,o,weg,tempo,start,0);
  k.anim.push(t=>{ const u=Math.abs(Math.sin(t*4.4+start)); o.position.y=u*.34; r.rotation.z=(u-.45)*.3; });
}
/* Mensch, der einen Weg entlang läuft (laeufer dreht nach +x, die Figur schaut nach +z, darum innen um 90 Grad gedreht) */
function geher(k,o,weg,tempo,start,kind){
  const h=lebt(k.scene,0,0,0), f=kind?JZ.kind(k,h,0,0,Math.PI/2,o):JZ.person(k,h,0,0,Math.PI/2,o);
  laeufer(k,h,weg,tempo,start,kind?9:5);
  const p=start||0; k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*5+p)*.5; f.rumpf.rotation.z=Math.sin(t*5+p)*.03; });
  return f;
}
/* Sonnenhut (Krempe und Band) auf einem Kopf */
function hut(f,farbe,band){ const h=gruppe(f.kopf,0,0,0); walze(h,.5,.04,farbe,0,.2,0); walze(h,.27,.24,farbe,0,.32,0); walze(h,.28,.06,band,0,.24,0); verschmelze(h); }

/* ---------- Himmel, Hügel, Bäume, Wolken ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(86,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  schein(sc,'rgba(255,250,220,.95)',30,40,-58,24);
  /* sanfte Hügel ringsum in frischem Grün */
  const H=[]; for(let i=0;i<32;i++){ const a=i/32*6.283+zufall()*.1, r=60+zufall()*14, s=11+zufall()*10; H.push([Math.cos(a)*r,-s*.38,Math.sin(a)*r-6,s*1.5,s*.7,s,[FRISCHGRUEN,LAUB2,0x9ad85a,LAUB][i%4]]); }
  JZ.viele(sc,GEO.sph,H);
  /* Bäume mit frischem Laub hinter dem Zaun und an den Seiten (kein Baum direkt hinter dem Tor) */
  const f=gruppe(sc,0,0,0);
  [[-17,-21,8],[-10,-24,9],[-3.5,-20,7],[1.5,-27,9.5],[15,-21,8],[21,-27,9],[-24,-30,10],[27,-17,8],[-27,-12,8.5],[-26,0,7.5],[-28,10,9],[27,-4,8],[28,8,9],[-22,22,8],[-8,26,9],[10,25,8.5],[24,20,8],[13,-34,10],[-14,-36,10]]
    .forEach((e,i)=>JZ.laubbaum(f,e[0],e[1],e[2],[FRISCHGRUEN,LAUB2,0x86c848][i%3]));
  JZ.sparsam(f);
  /* Schäfchenwolken ziehen langsam */
  [[-30,30,-62,1],[2,36,-70,.9],[34,30,-56,.85],[56,28,-18,1],[-58,30,-24,1.1],[18,40,-40,.7],[-14,38,-50,.8],[40,34,26,.9]].forEach((e,i)=>{ const w=lebt(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2);
    [[0,0,0,2.2,.9],[-1.8,-.3,.2,1.6,.7],[2,-.2,-.2,1.7,.75],[.5,.6,.1,1.3,.65],[-.9,.4,-.3,1.1,.6]].forEach(c=>ball(w,c[3],basis(0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+Math.sin(t*.025+i*1.7)*10; }); });
  /* kleine Regenwolke hinten links (Aprilwetter): grau, mit Regenstreifen darunter */
  { const w=lebt(sc,-34,15,-54); [[0,0,0,3,1.1],[-2.6,-.4,.4,2.2,.9],[2.6,-.3,-.3,2.4,.95],[.6,.9,.2,1.9,.8]].forEach(c=>ball(w,c[3],basis(0xa4aebe),c[0],c[1],c[2],1,c[4]/c[3],.85)); verschmelze(w);
    const n=70, im=new THREE.InstancedMesh(GEO.box,new THREE.MeshBasicMaterial({color:0x8ab0d8,transparent:true,opacity:.6,depthWrite:false}),n), o=new THREE.Object3D(), D=[]; im.frustumCulled=false; im.userData.lebendig=true; w.add(im);
    for(let i=0;i<n;i++) D.push([(zufall()-.5)*8,zufall()*15,(zufall()-.5)*4]);
    k.anim.push(t=>{ w.position.x=-34+Math.sin(t*.03)*6; for(let i=0;i<n;i++){ const d=D[i]; o.position.set(d[0],-1-((d[1]+t*9)%15),d[2]); o.scale.set(.07,.9,.07); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; }); }
}

/* ---------- Zaun, Hecken, Weg ---------- */
function zaunUndHecken(k,sc){
  const P=[], L=[], HB=[];
  /* Zaunstück zwischen zwei Punkten: Pfosten alle 1.5, zwei Latten */
  const zaun=(x1,z1,x2,z2)=>{ const len=Math.hypot(x2-x1,z2-z1), n=Math.max(1,Math.round(len/1.5)), dreh=Math.atan2(-(z2-z1),x2-x1);
    for(let i=0;i<=n;i++){ const u=i/n, x=x1+(x2-x1)*u, z=z1+(z2-z1)*u; P.push([x,.55,z,.16,1.1,.16,ZAUN,dreh]); P.push([x,1.12,z,.2,.05,.2,ZAUN2,dreh]); }
    [.45,.88].forEach(y=>L.push([(x1+x2)/2,y,(z1+z2)/2,len,.11,.05,ZAUN,dreh])); };
  zaun(-18.3,TZ,TX-ZW-.95,TZ); zaun(TX+ZW+.95,TZ,18.3,TZ);
  zaun(-18.3,TZ,-18.3,14); zaun(18.3,TZ,18.3,14);
  JZ.viele(sc,GEO.box,P); JZ.viele(sc,GEO.box,L);
  /* etwas höherer Pfosten links neben dem Tor: hier sitzt der Kuckuck */
  { const g=gruppe(sc,4.3,0,TZ); box(g,.24,1.5,.24,ZAUN,0,.75,0); box(g,.34,.08,.34,ZAUN2,0,1.52,0); verschmelze(g); }
  /* Hecken an den Seiten außerhalb des Zauns, mit Blüten */
  const d=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{ box(d,1.4,1.2,30,HECKE,v*19.6,.6,.5); for(let z=-14;z<=15;z+=.9){ HB.push([v*19.6+(zufall()-.5)*.5,1.2,z,.55,.4,.5,[HECKE,LAUB2,LAUB3][Math.floor(zufall()*3)]]); if(zufall()<.55) HB.push([v*(19.0+zufall()*.3),.6+zufall()*.7,z,.08,.08,.08,[WEISS,ZIERROSA,FORSYTHIE][Math.floor(zufall()*3)]]); } });
  /* Hecken vorn links und rechts (weit vorn, nur beim Umschauen zu sehen) */
  [-1,1].forEach(v=>{ box(d,14,1.2,1.4,HECKE,v*12,.6,15.6); for(let x=5.5;x<19;x+=.9) HB.push([v*x,1.2,15.6+(zufall()-.5)*.4,.5,.4,.55,[HECKE,LAUB2][Math.floor(zufall()*2)]]); });
  JZ.viele(sc,GEO.sph,HB);
  /* Sandweg: durch das Tor weit hinaus über die Wiese, innen ein schmaler Trampelpfad zum Tor */
  const W=[]; const weg=(pkte,br)=>{ for(let i=1;i<pkte.length;i++){ const a=pkte[i-1], b=pkte[i], len=Math.hypot(b[0]-a[0],b[1]-a[1]); W.push([(a[0]+b[0])/2,.008,(a[1]+b[1])/2,len+br*.6,.012,br,WEG,Math.atan2(-(b[1]-a[1]),b[0]-a[0])]); } };
  weg([[TX,TZ+.6],[TX,-18],[TX-.6,-24],[TX+.8,-32],[TX+.2,-44],[TX-1.2,-58]],1.9);
  weg([[TX,TZ+.6],[TX-.6,-10],[5.2,-6.5],[4.1,-3],[3.0,1.2],[2.4,6]],1.1);
  JZ.viele(sc,GEO.box,W);
  verschmelze(d);
}

/* ---------- Ausgang: Blütentor ---------- */
function baueTuer(k,sc){
  const g=gruppe(sc,TX,0,TZ), s=gruppe(g,0,0,0), BL=[ZIERROSA,WEISS,BLUETE2,GELB,KROKUS,0xf26a8a];
  /* zwei grüne, dicht bewachsene Pfeiler und der Bogen, alles voller Blüten */
  [-1,1].forEach(v=>{ const x=v*(ZW+.45); box(s,.9,3.1,.9,HECKE,x,1.55,0); for(let i=0;i<7;i++) ball(s,.42,[LAUB2,HECKE,LAUB3][i%3],x+(i%2?.12:-.12),.4+i*.45,(i%3-1)*.15,1.1,.9,1.1);
    for(let i=0;i<16;i++){ const y=.3+i*.18; if(v>0 && y>.9 && y<2.2) continue; ball(s,.13+(i%3)*.03,BL[(i+(v>0?3:0))%BL.length],x+Math.cos(i*2.3)*.48,y,.48+Math.sin(i*1.7)*.06); } });
  const bogen=ring(s,ZW+.45,.42,HECKE,0,3.1,0,Math.PI); bogen.scale.z=1.1;
  for(let i=0;i<22;i++){ const a=i/21*Math.PI, r=ZW+.45; ball(s,.4,[LAUB2,HECKE,LAUB3][i%3],Math.cos(a)*r,3.1+Math.sin(a)*r,(i%2?.12:-.12),1,1,1.05); }
  for(let i=0;i<40;i++){ const a=(i+.5)/40*Math.PI, r=ZW+.45+(i%3-1)*.2; ball(s,.14+(i%4)*.03,BL[i%BL.length],Math.cos(a)*r,3.1+Math.sin(a)*r,.4+(i%2)*.08); }
  /* Blütenranken hängen innen vom Bogen herab */
  for(let i=0;i<9;i++){ const x=-1.3+i*.33, y=3.1+Math.sqrt(Math.max(0,(ZW+.05)*(ZW+.05)-x*x))-.1; for(let j=0;j<3;j++) ball(s,.09,BL[(i+j)%BL.length],x,y-.25-j*.22,.1); }
  /* Blumen am Fuß der Pfeiler */
  [-1,1].forEach(v=>{ for(let i=0;i<8;i++){ const x=v*(ZW+.45)+Math.cos(i*.8)*.75, z=.75+Math.sin(i*1.3)*.2; strich(s,[x,0,z],[x,.38,z],.018,LAUB3); ball(s,.09,[TULPE,GELB,0xf27aa0,WEISS][i%4],x,.44,z,1,1.3,1); } });
  /* Zahlenschloss vorn am rechten Pfeiler auf einer hellen Platte */
  const zs=JZ.zahlenschloss(g,ZW+.45,1.55,.8); zs.scale.setScalar(1.15); box(zs,1.08,.84,.08,0xfff6e0,0,0,-.1); box(zs,1.16,.92,.05,HELLHOLZ,0,0,-.15); verschmelze(zs);
  JZ.sparsam(s);
  /* zwei Torflügel aus hellen Latten mit Blüten; drehen beim Öffnen nach hinten auf */
  const fluegel=[-1,1].map(v=>{ const p=lebt(g,v*ZW,0,0), w=gruppe(p,0,0,0), b=ZW-.04;
    for(let i=0;i<5;i++){ const x=-v*(.14+i*(b-.28)/4), h=1.95+(4-i)*.06; box(w,.13,h,.07,ZAUN,x,h/2+.08,0); ball(w,.12,BL[(i+(v>0?2:0))%BL.length],x,h+.14,.02); }
    [.45,1.45].forEach(y=>box(w,b,.13,.08,HELLHOLZ,-v*b/2,y,.05));
    const d=box(w,Math.hypot(b-.2,1.0),.11,.07,HELLHOLZ,-v*b/2,.95,.06); d.rotation.z=v*Math.atan2(1.0,b-.2);
    /* Blütenranke über den Flügel */
    for(let i=0;i<10;i++){ const x=-v*(.12+i*(b-.2)/9), y=.55+Math.sin(i*1.3)*.25+i*.09; ball(w,.08,[LAUB2,BL[i%BL.length]][i%2],x,y,.1); }
    JZ.sparsam(w); return p; });
  k.kasten(TX-ZW-.45,TZ,1.1,1.1); k.kasten(TX+ZW+.45,TZ,1.1,1.1);
  return ausgang(k,{ name:'Blütentor', einfach:'Blüten-Tor', steh:[TX,-11.2], durch:[TX,-17.5],
    treffer:{x:TX,y:1.6,z:TZ+.2,b:2*ZW+1.8,h:3.6,t:1.2}, schildOben:[TX,5.9,TZ], glanz:[TX+ZW+.45,1.55,TZ+1.1],
    bewege:(auf)=>{ const a=weich((auf-.05)/.85)*1.7; fluegel[0].rotation.y=a; fluegel[1].rotation.y=-a; } });
}

/* ---------- Blumen und Sträucher ---------- */
/* frei: Stellen, an denen keine Deko-Blumen wachsen (Gegenstände, Teich, Krokusbeet, Weg) */
function freiFuerBlumen(x,z){
  if(Math.hypot(x+4,z+2.5)<2.8) return false;                 /* Krokusbeet bleibt allein */
  if(Math.abs(x-9)<3.2 && Math.abs(z+1)<2.3) return false;    /* Teich */
  if(Math.abs(x-TX)<2.6 && z<-11) return false;               /* vor dem Tor */
  return true;
}
function blumen(k,sc){
  const ST=[], BL=[], KE=[], BT=[], BS=[];
  const tulpe=(x,z,c)=>{ const h=.42+zufall()*.14; ST.push([x,h/2,z,.018,h,.018,LAUB3]); BL.push([x,h+.04,z,.07,.1,.07,c]); BT.push([x+.04,.12,z,.05,.26,.014,LAUB2,zufall()*3,0,.25]); BT.push([x-.04,.1,z,.045,.22,.014,LAUB2,zufall()*3,0,-.3]); };
  const narzisse=(x,z)=>{ const h=.36+zufall()*.1; ST.push([x,h/2,z,.016,h,.016,LAUB3]); BL.push([x,h,z,.1,.03,.1,NARZISSE,0,.6]); ST.push([x+.03,h+.02,z,.035,.07,.035,zufall()<.5?ORANGE:GELB,0,0,-1.0]); BT.push([x,.13,z+.03,.03,.26,.012,LAUB2,zufall()*3]); };
  const krokus=(x,z,c)=>{ KE.push([x,.1,z,.045,.12,.045,c,0,Math.PI]); ST.push([x,.03,z,.012,.06,.012,LAUB3]); };
  const blume=(x,z)=>{ BS.push([x,.05,z,.055,.055,1,WEISS,0,-Math.PI/2]); BS.push([x,.058,z,.022,.022,1,GELB,0,-Math.PI/2]); };
  const feld=(cx,cz,rad,n,art,farben)=>{ for(let i=0;i<n;i++){ const a=zufall()*6.283, r=Math.sqrt(zufall())*rad, x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r*.8; if(!freiFuerBlumen(x,z)) continue;
      const c=farben?farben[i%farben.length]:0; if(art==='t') tulpe(x,z,c); else if(art==='n') narzisse(x,z); else if(art==='k') krokus(x,z,c); else blume(x,z); } };
  const TF=[TULPE,0xf27aa0,GELB,TULPE,WEISS,0xf28a3a], KF=[KROKUS,WEISS,GELB,0xc8a8f0];
  /* Tulpenfelder (gut sichtbar im Startbild) */
  feld(-1.6,7.2,1.3,26,'t',TF); feld(6.8,-8.2,1.4,26,'t',TF); feld(-7.5,-10.4,1.6,30,'t',[TULPE,0xf27aa0,GELB]); feld(-13.6,6.6,1.2,18,'t',TF); feld(14.5,1.6,1.1,16,'t',TF);
  feld(-14.5,-6.5,1.1,16,'t',[0xf27aa0,WEISS]); feld(2.8,-11.8,1.3,20,'t',[GELB,TULPE]); feld(12.8,-11.6,1.3,20,'t',TF);
  /* Narzissen */
  feld(-10.8,-1.4,1.2,20,'n'); feld(1.2,-3.6,1.1,16,'n'); feld(10.6,11.8,1.2,18,'n'); feld(-3.8,11.6,1.1,14,'n'); feld(16.2,-9.6,1.0,12,'n');
  /* kleine Krokusse verstreut (nicht beim Krokusbeet) */
  for(let i=0;i<120;i++){ const x=-17.5+zufall()*35, z=-12.8+zufall()*26; if(Math.hypot(x+4,z+2.5)<5) continue; krokus(x,z,KF[i%4]); }
  /* Gänseblümchen überall */
  for(let i=0;i<420;i++){ const x=-17.8+zufall()*35.6, z=-12.9+zufall()*26.6; if(freiFuerBlumen(x,z)) blume(x,z); }
  for(let i=0;i<360;i++){ const x=-40+zufall()*80, z=-60+zufall()*46; if(z>-13.8 && Math.abs(x)<18.6) continue; if(Math.abs(x-TX)<1.4 && z>-60) continue; if(i%3) blume(x,z); else tulpe(x,z,TF[i%TF.length]); }
  /* blühende Sträucher in den Ecken: Forsythie (gelb) und Zierkirsche-Strauch (rosa), niedrig */
  const d=gruppe(sc,0,0,0), SB=[];
  [[-16.6,-11.4,1.0,FORSYTHIE],[16.6,-11.6,1.0,ZIERROSA],[-16.8,11.8,1.1,ZIERROSA],[16.7,11.9,1.0,FORSYTHIE],[-16.9,-1.2,.85,FORSYTHIE],[16.9,4.6,.85,ZIERROSA]].forEach(e=>{
    JZ.busch(d,e[0],e[1],e[2],LAUB2); for(let i=0;i<22;i++){ const a=i*1.7, r=e[2]*(.5+(i%4)*.2); SB.push([e[0]+Math.cos(a)*r*1.1,e[2]*(.45+(i%5)*.2),e[1]+Math.sin(a)*r,.11,.11,.11,i%5?e[3]:WEISS]); }
    k.kreis(e[0],e[1],e[2]+.15); });
  verschmelze(d);
  /* Gras und Blümchen auf der Wiese, auch hinter dem Zaun */
  wiese(sc,-18,18,-13.2,13.5,1500,260,freiFuerBlumen);
  wiese(sc,-36,36,-48,-13.8,900,200,(x,z)=>Math.abs(x-TX)>1.3);
  JZ.viele(sc,STIEL,ST); JZ.viele(sc,KOPF,BL); JZ.viele(sc,GEO.sph,SB); JZ.viele(sc,KELCH,KE); JZ.viele(sc,GEO.box,BT); JZ.viele(sc,SCHEIBE,BS);
}

/* ---------- Deko ---------- */
function deko(k,sc){
  const d=gruppe(sc,0,0,0);
  /* Schubkarre der Gärtnerin mit Pflanztöpfen und Erde */
  { const g=gruppe(d,-4.9,0,-10.8); g.rotation.y=.35; box(g,1.3,.4,.8,0x3a8ac8,0,.62,0); box(g,1.2,.1,.7,ERDE,0,.8,0);
    [-1,1].forEach(v=>{ strich(g,[.5,.45,v*.3],[1.5,.62,v*.32],.04,HOLZ2); box(g,.08,.45,.08,DUNKEL,.35,.22,v*.3); });
    const rad=ring(g,.26,.07,DUNKEL,-.75,.28,0); ring(g,.12,.05,0x9aa0a8,-.75,.28,0);
    [[-.35,-.15],[0,.15],[.3,-.12]].forEach((e,i)=>{ rohr(g,.13,.1,.18,0xc8683a,e[0],.93,e[1],8); ball(g,.12,LAUB2,e[0],1.08,e[1],1,.7,1); ball(g,.05,[TULPE,GELB,0xf27aa0][i],e[0],1.15,e[1]); }); }
  k.kasten(-4.9,-10.8,1.8,1.3);
  /* Pflanzkiste vor der Gärtnerin mit jungen Pflänzchen */
  { const g=gruppe(d,-7.6,0,-9.6); box(g,1.1,.18,.6,HOLZ,0,.09,0); box(g,1.0,.04,.5,ERDE,0,.18,0); for(let i=0;i<8;i++) ball(g,.07,LAUB2,-.38+(i%4)*.25,.24,(i<4?-.12:.12),1,.8,1); }
  k.kasten(-7.6,-9.6,1.2,.7);
  /* Gartenbank vorn links */
  { const g=gruppe(d,-12.6,0,11.6); g.rotation.y=.2; [-.85,.85].forEach(x=>{ box(g,.1,.46,.5,HOLZ2,x,.23,0); box(g,.1,.5,.08,HOLZ2,x,.7,-.22); }); for(let i=0;i<3;i++) box(g,2.0,.06,.14,HELLHOLZ,0,.48,-.16+i*.16); [0,1].forEach(i=>box(g,2.0,.1,.05,HELLHOLZ,0,.72+i*.18,-.25)); }
  k.kasten(-12.6,11.6,2.2,.8);
  /* Steine mit Moos verstreut */
  [[-15.8,-8.8,.35],[3.4,-12.4,.3],[17,7.8,.4],[-2.6,12.6,.32],[13.4,-12.6,.36]].forEach(e=>{ JZ.stein(d,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]+.1); });
  /* niedrige Löwenzahn-Pusteblumen vorn */
  for(let i=0;i<10;i++){ const x=-10+i*2.2+zufall(), z=12.2+zufall()*.8; strich(d,[x,0,z],[x,.32,z],.012,LAUB3); ball(d,.08,0xf4f4f0,x,.36,z); }
  JZ.sparsam(d);
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* Gärtnerin bei den Tulpen hinten links, beugt sich vor */
  { const f=JZ.person(k,sc,-7.6,-11.0,.1,{ farbe:0xf27aa0, rock:true, haar:0x8a4a1c, kittel:0x5aa04a, phase:1 }); hut(f,0xf0d890,0xe8404a);
    k.anim.push(t=>{ f.rumpf.rotation.x=.18+Math.sin(t*1.2)*.06; f.armL.rotation.x=-.6+Math.sin(t*2.4)*.2; }); k.kreis(-7.6,-11.0,.45); }
  /* zwei Kinder spielen Fangen vorn rechts */
  const FANG=[[6.6,9.8],[10.6,10.2],[11.2,12.4],[7.2,12.6]];
  geher(k,{ farbe:GELB, hose:0x3a5a8a, haar:0x8a5a2a },FANG,1.8,0,true);
  geher(k,{ farbe:ROSA, rock:true, haar:0xc87a3a },FANG,1.8,3.4,true);
  /* Opa und Enkelin am Teich, füttern die Enten */
  { const f=JZ.person(k,sc,12.9,.6,-Math.PI/2,{ farbe:0x6a8ab0, hose:0x5a5040, haar:0xd8d8d8, kappe:0x7a6a50, phase:2 }); k.kreis(12.9,.6,.45);
    k.anim.push(t=>{ f.armR.rotation.x=-.6-Math.max(0,Math.sin(t*1.6))*.6; }); }
  JZ.kind(k,sc,12.7,-1.6,-Math.PI/2-.3,{ farbe:0xa070d8, rock:true, haar:0x3a2a1a, winkt:true, phase:3 }); k.kreis(12.7,-1.6,.4);
  /* ein Hase hoppelt über die Wiese links */
  hase(k,[[-13,-1.4],[-8.6,1.4],[-2.4,3.4],[-6.4,5.2],[-11.8,4.4]],1.2,0);
  /* Schmetterlinge */
  [[-5.5,1.3,-8.6,0xf6d23a,0],[9.2,1.5,-8.4,0xf27aa0,1.5],[-12,1.2,8.6,0x7ab8f0,3],[3.2,1.6,8.2,0xf28a3a,4.4],[-1.5,1.4,-5.8,WEISS,2.2],[14.4,1.5,-.2,0xa070d8,5]].forEach(e=>JZ.falter(k,e[0],e[1],e[2],e[3],e[4],1.5));
  /* Bienen an den Tulpen */
  bienen(k,sc,[{x:-1.6,y:.85,z:7.2,R:1.1,n:3,art:'blume'},{x:6.8,y:.85,z:-8.2,R:1.2,n:3,art:'blume'},{x:-7.5,y:.9,z:-10.2,R:1.3,n:2,art:'blume'}]);
  /* zwei Vögel kreisen über der Wiese */
  [0,3.1].forEach((p,i)=>{ const v=JZ.vogel(sc,0,0,0,0,[0x4a78b8,0xc84a2a][i],[0xf4b860,0xf4e0c8][i]); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.g.scale.setScalar(1.4);
    k.anim.push(t=>{ const a=t*.32+p, rx=9+i*3, rz=5+i; v.g.position.set(-2+Math.cos(a)*rx,6.5+i+Math.sin(t*.8+p)*.4,-3+Math.sin(a)*rz); v.g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx);
      const fl=Math.sin(t*12+p); v.fluegel[0].rotation.x=-fl*.7; v.fluegel[1].rotation.x=fl*.7; }); });
  /* der Kuckuck sitzt auf dem hohen Zaunpfosten links neben dem Tor, schaut umher und schlägt ab und zu mit den Flügeln */
  { const v=JZ.kuckuck(sc,4.3,1.56,TZ,-Math.PI/2+.4); v.fluegel.forEach(f=>f.userData.lebendig=true);
    k.anim.push(t=>{ v.g.rotation.y=-Math.PI/2+.4+Math.sin(t*.7)*.5; const s=Math.sin(t*1.3); const fl=s>.85?Math.sin(t*20)*.6:0; v.fluegel[0].rotation.x=-fl; v.fluegel[1].rotation.x=fl; v.g.position.y=1.56+Math.max(0,s-.9)*1.2; }); }
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  JZ.freiluft(k,{ bodenFarbe:'#88c852', punkte:['rgba(196,236,112,.5)','rgba(70,132,40,.35)','rgba(255,255,255,.16)'], himmelLicht:0xf4fbff, grund:0x7aa050, staerke:.92, sonne:0xfff6dc, sonneStaerke:.6 });
  umgebung(k,sc);
  zaunUndHecken(k,sc);
  const tuer=baueTuer(k,sc);
  blumen(k,sc);
  deko(k,sc);
  leben(k,sc);
  return { tuer, start:[1.5,11], pitch:.42 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-14.4,-9.8],[-10.2,-12.3],[-3.6,-12.4],[2.6,-10.4],[12.4,-10.2],[16.4,-8.6],
  [-15.6,-3.4],[-7,-1],[-0.2,-5.6],[5.4,-5.4],[13.2,-3.6],[16.6,1.4],
  [-16.2,6.8],[-10.6,9.6],[-3.6,7.8],[0.6,1.4],[7.2,7.6],[16.4,9.6],[10.4,4.2],[-0.8,12.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-12.5, z:-11.6, steh:[-12.5,-9.4], kasten:[2.3,.6], treffer:[2.3,2.9,.6], baue(g){ /* 1 Wetterfrosch-Tafel: Bildtafel auf zwei Pfosten unter einem Dächlein, oben sitzt ein kleiner Frosch */
      [-.95,.95].forEach(x=>{ box(g,.16,2.7,.16,HOLZ2,x,1.35,0); });
      box(g,1.86,1.86,.1,HOLZ3,0,1.6,.02);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.72,1.72),new THREE.MeshLambertMaterial({map:froschBild()})); m.position.set(0,1.6,.08); g.add(m);
      const d=box(g,2.4,.1,.7,0x3a8a4a,0,2.68,.08); d.rotation.x=.22; box(g,2.2,.1,.1,HOLZ3,0,2.58,-.1);
      /* kleiner grüner Frosch auf dem Dach */
      const f=gruppe(g,.55,2.78,.05); ball(f,.16,0x4cb43a,0,.1,0,1.2,.75,1); [-1,1].forEach(v=>{ ball(f,.07,0x4cb43a,.1,.22,v*.08); ball(f,.04,WEISS,.13,.25,v*.08); ball(f,.022,SCHWARZ,.16,.26,v*.08); ball(f,.06,0x3a9a2a,-.08,.03,v*.15,1.6,.5,.8); });
      f.rotation.y=-.6; } },
  { x:-4, z:-2.5, steh:[-4,-.4], r:1.45, treffer:[2.9,1.2,2.9], baue(g,k){ /* 2 Krokusgruppe: rundes, erhöhtes Beet mit Steinrand, dicht voller großer lila, weißer und gelber Krokusse */
      rohr(g,1.32,1.4,.4,STEIN,0,.2,0,22); walze(g,1.22,.06,ERDE,0,.39,0);
      for(let i=0;i<22;i++){ const a=i/22*6.283; ball(g,.16,i%2?STEIN2:STEIN,Math.cos(a)*1.34,.42,Math.sin(a)*1.34,1.3,.6,1); }
      const F=[KROKUS,WEISS,GELB,0x8a4ad0,0xc8a8f0,KROKUS];
      for(let i=0;i<34;i++){ const a=i*2.4, r=i?.18+Math.sqrt(i/34)*.9:0, x=Math.cos(a)*r, z=Math.sin(a)*r, h=.2+(i%3)*.05, c=F[i%F.length];
        strich(g,[x,.4,z],[x,.42+h,z],.025,0xe8f0d8);
        [-1,1].forEach(v=>{ const bl=box(g,.025,h+.1,.012,LAUB3,x+v*.05,.42+(h+.1)/2,z); bl.rotation.z=v*.25; bl.rotation.y=a; });
        rohr(g,.12,.045,.26,c,x,.55+h,z,7,true); ball(g,.035,ORANGE,x,.56+h,z); }
      bienen(k,g,[{x:0,y:1.0,z:0,R:.8,n:2,art:'blume'}]); } },
  { x:5, z:5, steh:[5,7.3], kasten:[1.9,1.5], treffer:[1.9,2.5,1.5], baue(g,k){ /* 3 Bienenstock: Strohkorb auf einer Holzbank unter einem kleinen Dach, Bienen fliegen aus dem Flugloch ein und aus */
      [[-.75,-.45],[.75,-.45],[-.75,.45],[.75,.45]].forEach(e=>box(g,.1,.55,.1,HOLZ2,e[0],.27,e[1])); box(g,1.8,.09,1.1,HELLHOLZ,0,.58,0);
      [-.85,.85].forEach(x=>box(g,.12,2.3,.12,HOLZ2,x,1.15,-.55)); const dach=box(g,2.1,.08,1.5,0xa84a2a,0,2.28,-.05); dach.rotation.x=.3; box(g,2.1,.1,.12,HOLZ3,0,2.2,-.56);
      /* Strohkorb: Ringe aus Stroh, oben rund, vorn das dunkle Flugloch mit Brettchen */
      for(let i=0;i<9;i++){ const u=i/9, r=.62*Math.cos(u*Math.PI/2)+.06, y=.68+i*.11; const rg=ring(g,r,.075,i%2?STROH:STROH2,0,y,0); rg.rotation.x=Math.PI/2; }
      ball(g,.56,STROH,0,.95,0,1,1,1); ball(g,.14,STROH2,0,1.66,0,1,.7,1);
      ball(g,.13,0x2a1a0a,0,.76,.6,1.2,.6,.4); box(g,.4,.03,.2,HELLHOLZ,0,.66,.68);
      bienen(k,g,[{x:0,y:.78,z:.68,R:1.6,n:9,art:'stock',tempo:.16}]);
      verschmelze(g); k.verdecker(g,5,5,1.4); } },
  { x:-15.2, z:2, steh:[-15.2,4.2], r:.7, treffer:[2.2,2.9,2.2], baue(g,k){ /* 4 Regenschirm im Ständer: blauer Schirmständer, darin ein bunter, aufgespannter Schirm, der sich im Wind leicht dreht */
      rohr(g,.3,.25,.75,0x2a6ac0,0,.38,0,16,true); ring(g,.3,.04,0x1a4a90,0,.75,0).rotation.x=Math.PI/2; walze(g,.25,.03,0x1a4a90,0,.02,0);
      [.2,.5].forEach(y=>{ const r=ring(g,.29,.025,WEISS,0,y,0); r.rotation.x=Math.PI/2; });
      const s=lebt(g,0,0,0), w=gruppe(s,0,0,0); s.rotation.z=.1;
      walze(w,.03,1.95,DUNKEL,0,1.6,0);
      const F=[ROT,ORANGE,GELB,0x4ab84a,0x2a8ad8,0x8a5ad0,0xf27aa0,0x3ac8c8];
      for(let i=0;i<8;i++){ const c=new THREE.Mesh(new THREE.ConeGeometry(1.05,.42,3,1,true,i*Math.PI/4,Math.PI/4),mat(F[i],{side:THREE.DoubleSide})); c.position.set(0,2.55,0); c.castShadow=true; w.add(c);
        const a=i*Math.PI/4; ball(w,.04,DUNKEL,Math.sin(a)*1.05,2.34,Math.cos(a)*1.05); }
      ball(w,.06,DUNKEL,0,2.8,0); walze(w,.012,.1,DUNKEL,0,2.86,0);
      verschmelze(w); k.anim.push(t=>{ s.rotation.y=Math.sin(t*.5)*.5; s.rotation.z=.1+Math.sin(t*.9)*.03; }); k.verdecker(g,-15.2,2,1.4); } },
  { x:-8, z:7.6, steh:[-8,10.0], r:1.35, treffer:[2.8,2.4,2.6], baue(g,k){ /* 5 Vogelnest im Busch: dichter grüner Busch, oben vorn ein Nest mit Küken, die die Schnäbel aufreißen; ein Vogel sitzt am Rand, einer fliegt um den Busch */
      [[0,.8,0,1.25,LAUB],[-.8,.6,.3,.85,LAUB2],[.85,.62,.2,.82,LAUB3],[.1,1.35,-.2,.95,LAUB2],[-.4,1.2,.5,.6,LAUB],[.5,1.15,.55,.6,LAUB3]].forEach(e=>ball(g,e[3],e[4],e[0],e[1],e[2],1.05,.85,1));
      const n=gruppe(g,.1,1.72,.62); const r=ring(n,.33,.12,0x8a6232,0,0,0); r.rotation.x=Math.PI/2; walze(n,.32,.08,0x5a3a1a,0,-.04,0);
      for(let i=0;i<14;i++){ const s=box(n,.4,.02,.02,i%2?0xa87a42:0x6a4a22,Math.cos(i*.45)*.33,.04,Math.sin(i*.45)*.33); s.rotation.y=-i*.45+.5; }
      ball(n,.07,0xb8e0f0,.16,.06,-.05,1,1.25,1);
      const kueken=[-.12,.04,.18].map((x,i)=>{ const c=lebt(n,x,.06,(i%2?.06:-.04)); ball(c,.1,0x9a8a7a,0,.05,0); ball(c,.08,0x9a8a7a,0,.16,0); kegel(c,.04,.1,0xf6c21a,0,.27,.02).rotation.x=-.3; kegel(c,.035,.08,0xf28a1a,0,.25,.05).rotation.x=.6; return c; });
      const v=JZ.vogel(n,-.34,.08,.1,.4,0x7a5a3a,0xe8a060); v.fluegel.forEach(f=>f.userData.lebendig=true);
      const v2=JZ.vogel(g,0,0,0,0,0x7a5a3a,0xe8a060); v2.fluegel.forEach(f=>f.userData.lebendig=true);
      k.anim.push(t=>{ kueken.forEach((c,i)=>{ const u=Math.max(0,Math.sin(t*3+i*2)); c.position.y=.06+u*.08; c.rotation.z=Math.sin(t*5+i)*.15; });
        v.g.rotation.z=Math.max(0,Math.sin(t*1.5))*-.5;
        const a=t*.9; v2.g.position.set(Math.cos(a)*2.0,2.3+Math.sin(t*1.7)*.25,Math.sin(a)*1.7); v2.g.rotation.y=Math.atan2(-Math.cos(a)*1.7,-Math.sin(a)*2.0); const fl=Math.sin(t*13); v2.fluegel[0].rotation.x=-fl*.7; v2.fluegel[1].rotation.x=fl*.7; });
      verschmelze(g); k.verdecker(g,-8,7.6,1.6); } },
  { x:-1, z:-11.9, steh:[-1,-9.7], kasten:[2.2,1.0], treffer:[2.2,3.0,1.0], baue(g,k){ /* 6 Aprilkalender: großes Kalenderblatt auf einer Staffelei, das oberste Blatt flattert leicht im Wind */
      strich(g,[-.75,0,.35],[-.45,2.9,0],.06,HELLHOLZ); strich(g,[.75,0,.35],[.45,2.9,0],.06,HELLHOLZ); strich(g,[0,0,-.75],[0,2.7,-.06],.05,HELLHOLZ);
      box(g,1.9,.1,.22,HOLZ2,0,.62,.32);
      box(g,1.82,2.06,.06,HOLZ3,0,1.72,.2);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.98),new THREE.MeshLambertMaterial({map:aprilBild()})); m.position.set(0,1.72,.24); g.add(m);
      /* lose Ecke des obersten Blattes flattert */
      const e=lebt(g,.85,.74,.25), bl=new THREE.Mesh(new THREE.PlaneGeometry(.32,.32),mat(0xfffdf4,{side:THREE.DoubleSide})); bl.position.set(-.16,.16,0); e.add(bl);
      k.anim.push(t=>{ e.rotation.y=-.2-Math.abs(Math.sin(t*2.2))*.5; }); } },
  { x:-9.6, z:-5, steh:[-9.6,-3.0], r:.75, treffer:[1.8,1.6,1.4], baue(g,k){ /* 7 Gießkanne: große blaue Gießkanne mit langer Tülle und Brause, aus der Wasser tropft */
      const s=gruppe(g,0,0,0); s.scale.setScalar(1.35); s.rotation.y=.4;
      walze(s,.34,.62,0x2a7ad0,0,.31,0); walze(s,.35,.05,0x1a5aa8,0,.62,0); walze(s,.35,.05,0x1a5aa8,0,.03,0); walze(s,.18,.05,0x1a5aa8,-.06,.64,0);
      const h=ring(s,.32,.04,0x1a5aa8,-.06,.62,0,Math.PI); h.rotation.y=0;
      strich(s,[-.33,.55,0],[-.42,.25,0],.04,0x1a5aa8);
      strich(s,[.28,.12,0],[.82,.6,0],.05,0x2a7ad0);
      const b=rohr(s,.11,.05,.14,0x1a5aa8,.88,.65,0,12); b.rotation.z=-.85; const p=walze(s,.11,.02,0x8ab0d0,.93,.7,0); p.rotation.z=-.85;
      const tr=[0,1,2,3].map(i=>{ const d=lebt(g,0,0,0); ball(d,.035,0x8ad0f8,0,0,0,1,1.4,1); return d; });
      const q=new THREE.Vector3(.95,.66,0).multiplyScalar(1.35).applyAxisAngle(new THREE.Vector3(0,1,0),.4);
      const pf=walze(g,1,.01,mat(0x6a9ac0,{emissive:0x10304a}),q.x+.05,.012,q.z); pf.scale.set(.26,.01,.2); pf.castShadow=false;
      k.anim.push(t=>{ tr.forEach((d,i)=>{ const u=(t*1.1+i/4)%1; d.position.set(q.x+(i-1.5)*.03,q.y-u*q.y,q.z+(i%2?.03:-.03)); d.visible=u<.96; }); }); } },
  { x:15.4, z:-6, dreh:-Math.PI/2, steh:[13.2,-6], kasten:[1.0,1.9], treffer:[1.9,2.2,.9], baue(g){ /* 8 Saattüten-Ständer: kleines Holzgestell mit drei schrägen Fächern voller bunter Samentüten, oben ein Blumenbrett */
      [-.8,.8].forEach(x=>{ box(g,.1,1.85,.1,HOLZ2,x,.92,-.15); strich(g,[x,0,.35],[x,1.2,-.12],.04,HOLZ2); });
      const R=[['sonnenblume','moehre','tulpe','tomate'],['radieschen','gaensebluemchen','erbse','erdbeere'],['salat','krokus','sonnenblume','moehre']];
      R.forEach((arten,i)=>{ const y=.45+i*.46, z=.2-i*.12, f=gruppe(g,0,y,z); f.rotation.x=-.32;
        box(f,1.62,.06,.32,HELLHOLZ,0,-.18,.05); box(f,1.62,.12,.04,HOLZ,0,-.12,.2);
        const m=new THREE.Mesh(new THREE.PlaneGeometry(1.56,.48),new THREE.MeshLambertMaterial({map:saatBild(arten)})); m.position.set(0,.06,.03); f.add(m); });
      box(g,1.8,.34,.06,0xf4eee0,0,1.98,-.12); [-.6,-.2,.2,.6].forEach((x,i)=>{ ball(g,.09,[TULPE,GELB,KROKUS,0xf27aa0][i],x,1.98,-.07,1,1,.4); ball(g,.04,GELB,x,1.98,-.04,1,1,.4); }); } },
  { x:13.6, z:8.2, steh:[11.4,8.6], r:.6, treffer:[4.4,6.4,4.4], baue(g,k){ /* 9 Kirschbaum in Blüte: dicker Stamm, große rosa-weiße Krone, Blütenblätter rieseln herab und liegen im Gras */
      rohr(g,.26,.4,3.0,RINDE,0,1.5,0,12);
      [[-1.3,3.6,.4],[1.4,3.8,-.3],[.2,4.4,1.1],[-.4,4.2,-1.2],[.9,3.3,.9]].forEach(e=>strich(g,[0,2.4,0],e,.13,RINDE));
      const K=[[0,4.6,0,1.7],[-1.5,4.0,.4,1.25],[1.5,4.1,-.3,1.3],[.3,4.2,1.3,1.15],[-.5,4.3,-1.35,1.2],[.9,5.4,.2,1.1],[-.9,5.3,-.2,1.05],[1.1,3.6,1.0,.95],[-1.2,3.6,-.9,.95]];
      K.forEach((e,i)=>ball(g,e[3],[BLUETE,0xfde4ee,BLUETE2,WEISS][i%4],e[0],e[1],e[2],1.05,.82,1.05));
      const P=[]; for(let i=0;i<80;i++){ const a=zufall()*6.283, r=1+zufall()*1.8; P.push([Math.cos(a)*r*1.1,4.3+(zufall()-.4)*1.8,Math.sin(a)*r,.13,.13,.13,[WEISS,BLUETE2,0xfde4ee][i%3]]); }
      JZ.viele(g,GEO.sph,P);
      const G=[]; for(let i=0;i<70;i++){ const a=zufall()*6.283, r=.7+zufall()*2.6; G.push([Math.cos(a)*r,.015,Math.sin(a)*r,.07,.01,.07,[BLUETE,WEISS,BLUETE2][i%3]]); }
      JZ.viele(g,GEO.cyl,G);
      JZ.rieseln(k,g,46,[BLUETE,WEISS,BLUETE2,0xfde4ee],.08,.55,-2.6,2.6,-2.4,2.4,4.4,true);
      verschmelze(g); k.verdecker(g,13.6,8.2,2.8); } },
  { x:9, z:-1, kasten:[5.6,3.8], steh:[9,1.6], treffer:[5.4,1.0,3.6], baue(g,k){ /* 10 Ententeich mit Entenfamilie: kleiner Teich mit Steinrand, Schilf und Seerosen, die Entenmutter schwimmt mit vier Küken im Kreis */
      const was=walze(g,1,.06,mat(WASSER,{emissive:0x14506a}),0,.1,0); was.scale.set(2.45,.06,1.55); was.castShadow=false;
      const ufer=walze(g,1,.06,ERDE,0,.06,0); ufer.scale.set(2.65,.06,1.72);
      const S=[]; for(let i=0;i<40;i++){ const a=i/40*6.283; S.push([Math.cos(a)*2.68,.1,Math.sin(a)*1.75,.24+(i%3)*.04,.13,.2,[STEIN,STEIN2,0xc4bcae][i%3],-a]); }
      JZ.viele(g,GEO.sph,S);
      /* Schilf hinten links mit braunen Kolben */
      const R=[]; for(let i=0;i<22;i++){ const a=2.5+zufall()*1.1, r=1.8+zufall()*.5, x=Math.cos(a)*r*1.35, z=Math.sin(a)*r*.85-.3, h=.9+zufall()*.6; R.push([x,h/2,z,.025,h,.025,i%3?LAUB3:LAUB2,0,(zufall()-.5)*.2]); if(i%2) R.push([x,h+.1,z,.05,.22,.05,0x7a4a22]); }
      JZ.viele(g,GEO.cyl,R);
      /* Seerosenblätter mit einer rosa Blüte */
      [[1.2,.5],[1.6,-.4],[-.6,-.9],[1.9,.2]].forEach((e,i)=>{ const b=walze(g,.24,.02,0x3a9a3a,e[0],.14,e[1]); b.castShadow=false; if(i===0){ ball(g,.09,0xf6a6c4,e[0],.2,e[1],1,.7,1); ball(g,.04,GELB,e[0],.24,e[1]); } });
      /* Entenmutter mit Küken */
      const mutter=ente(g,1,0x9a7048,0x7a5638,0x6a4a30), kueken=[0,1,2,3].map(()=>ente(g,.42,0xf6d84a,0xf2c83a,0xe8b830));
      const kreise=[0,1,2].map(()=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(1,.025,6,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false})); r.rotation.x=Math.PI/2; g.add(r); return r; });
      const RX=1.55, RZ=.85;
      k.anim.push(t=>{ const setze=(o,a,b)=>{ o.position.set(Math.cos(a)*RX,.08+Math.sin(t*3+b)*.015,Math.sin(a)*RZ); o.rotation.y=Math.atan2(Math.cos(a)*RZ,Math.sin(a)*RX); };
        const a0=-t*.3; setze(mutter,a0,0); kueken.forEach((c,i)=>setze(c,a0+.36+i*.24,i+1));
        kreise.forEach((r,i)=>{ const u=(t*.5+i/3)%1; r.position.set(Math.cos(a0+.1)*RX,.14,Math.sin(a0+.1)*RZ); r.scale.setScalar(.2+u*.8); r.material.opacity=.6*(1-u); }); }); } }
];

return { titel:'Die Frühlingswiese', breite:B, tiefe:T, himmel:0xbfe4fa, baue, gegenstaende, verstecke };
})();

/* Raum 2: Der Sommerstrand (2D-Raum 2, tuerX 500, Tür-Art Steg). Draußen am heißen Sommermittag:
   heller Sandstrand, hinten das glitzernde blaue Meer mit sanften Wellen bis zum Horizont, links und rechts Dünen mit Strandhafer
   und einem Strandzaun aus Holzpfählen, in der Ferne ein kleiner Leuchtturm und Segelboote, kräftig blauer Himmel mit Sonne.
   Nordsee-Stimmung: keine Palmen.
   Gegenstände 1 bis 8 wie im 2D-Szenario (Sonnenschirm, Eimer mit Muscheln, Rettungsring, Eisstand, Strandkorb, Thermometer, Fernrohr,
   Sonnenschutz-Tafel), 9 Surfbretter und 10 Volleyballnetz sind neu.
   Ausgang: Hinten etwas links der Mitte führt ein hölzerner Steg vom Strand aufs Meer hinaus. Davor versperrt eine große Sandburg mit
   Türmen und Fähnchen den Zugang. Das Zahlenschloss sitzt auf einem hellen Brett vorn rechts an der Burg. Beim Öffnen sinkt die Sandburg
   flach in den Sand zusammen (Sand staubt auf), der Steg wird frei, die Figur geht über den Steg hinaus.
   Leben: fliegende und laufende Möwen, krabbelnde Krebse, Kinder planschen am Wasserrand, zwei Kinder werfen sich einen Wasserball zu,
   ein Kind lässt einen Drachen steigen, Badegäste auf Handtüchern, eine Spaziergängerin, der Eisverkäufer, die Rettungsschwimmerin auf
   dem Hochsitz, die Badeflagge weht, Segelboote ziehen, Wellen rollen an den Strand, das Meer glitzert, Wolken ziehen.
   Der Kuckuck sitzt auf dem Dach des Strandkorbs. */
RAEUME3D.jahreszeiten[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB2, LAUB3, STEIN, STEIN2, ROT, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, METALL, METALL2, DUNKEL,
  HAUT, TUERKIS, ROSA, LILA, SAND, SAND2, MEERTUERKIS } = JZ;
const B=36, T=27;
const AX=-4, AZ=-10.2;            /* Mitte der Sandburg vor dem Steg */
const UFER=-12.3;                 /* hier trifft das Wasser den Sand */
const WASSER_Y=-.3;               /* Höhe der Meeresfläche */
const BURG=0xdcb46c, BURG2=0xc89c58, BURG3=0x8a6a3a, NASS=0xc8a466, GRAU=0xb8c0c8, GRAU2=0x6a7078, KREBS=0xd8482a, KREBS2=0xa83218,
  TREIBHOLZ=0xb8a488, HAFER=0x9ab65a, HAFER2=0x7a9a44, HAFER3=0xc2c87a, ZAUN=0x9a8064, ZAUN2=0x7a6448, SEIL=0x8a7a60, WAFFEL=0xd89a4a;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };

/* ---------- Bilder ---------- */
/* Himmel oben kräftig blau, am Horizont hell, darunter Meeresblau (passt zur Meeresfläche) */
function himmelBild(){
  return bild(4,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); [[0,'#1c6ad4'],[.22,'#2f86e4'],[.38,'#6ab6f2'],[.46,'#b8e0fa'],[.48,'#e4f4fe'],[.484,'#3a96d8'],[.52,'#2f8fd4'],[1,'#2a86cc']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,512); });
}
/* Meer: Blau mit hellen und dunklen Wellenstrichen */
function meerBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#2f8fd4'; g.fillRect(0,0,512,512);
    for(let i=0;i<300;i++){ const x=zufall()*512, y=zufall()*512, w=14+zufall()*30; g.strokeStyle=i%3?'rgba(150,215,255,.32)':'rgba(18,86,168,.3)'; g.lineWidth=2+zufall()*3;
      g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+w/2,y-5,x+w,y); g.stroke(); } });
}
/* flaches Wasser am Ufer: oben (weit draußen) durchsichtig, unten (am Ufer) türkis */
function flachBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'rgba(70,210,210,0)'); v.addColorStop(.6,'rgba(70,210,210,.45)'); v.addColorStop(1,'rgba(110,230,215,.85)'); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
/* Eisstand-Bild: drei Eistüten mit bunten Kugeln, ohne Schrift */
function eisBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#fdf3e0'; g.fillRect(0,0,512,256); g.strokeStyle='#e85a8a'; g.lineWidth=16; g.strokeRect(8,8,496,240);
    const K=[['#f4a0c0','#a8e0a0'],['#8a5a3a','#f8f4ec'],['#f8e070','#f4a0c0']];
    for(let i=0;i<3;i++){ const x=100+i*156;
      g.fillStyle='#d89a4a'; g.beginPath(); g.moveTo(x-34,120); g.lineTo(x+34,120); g.lineTo(x,226); g.closePath(); g.fill();
      g.strokeStyle='#a86a2a'; g.lineWidth=3; for(let j=0;j<4;j++){ g.beginPath(); g.moveTo(x-30+j*16,124); g.lineTo(x+6+j*6,190); g.stroke(); g.beginPath(); g.moveTo(x+30-j*16,124); g.lineTo(x-6-j*6,190); g.stroke(); }
      g.fillStyle=K[i][0]; g.beginPath(); g.arc(x,108,36,0,7); g.fill(); g.fillStyle=K[i][1]; g.beginPath(); g.arc(x,66,30,0,7); g.fill();
      g.fillStyle='rgba(255,255,255,.45)'; g.beginPath(); g.arc(x-12,96,9,0,7); g.fill(); g.beginPath(); g.arc(x-10,56,7,0,7); g.fill();
      g.fillStyle='#d8202a'; g.beginPath(); g.arc(x+4,34,9,0,7); g.fill(); } });
}
/* Sonnenschutz-Tafel: Sonne, Sonnenhut, Sonnencreme, Schatten unter dem Schirm, nur Bildchen */
function schutzBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#eaf6ff'; g.fillRect(0,0,512,512); g.strokeStyle='#2a7ad0'; g.lineWidth=18; g.strokeRect(9,9,494,494);
    g.lineWidth=5; g.beginPath(); g.moveTo(256,24); g.lineTo(256,488); g.moveTo(24,256); g.lineTo(488,256); g.stroke();
    /* Sonne */
    g.fillStyle='#ffc81e'; g.beginPath(); g.arc(138,138,48,0,7); g.fill(); g.strokeStyle='#ffb000'; g.lineWidth=10; g.lineCap='round';
    for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(138+Math.cos(a)*64,138+Math.sin(a)*64); g.lineTo(138+Math.cos(a)*92,138+Math.sin(a)*92); g.stroke(); }
    /* Sonnenhut */
    g.fillStyle='#e8c070'; g.beginPath(); g.ellipse(374,170,96,30,0,0,7); g.fill(); g.fillStyle='#f2d088'; g.beginPath(); g.ellipse(374,138,54,46,0,Math.PI,0); g.fill(); g.fillRect(320,136,108,22);
    g.fillStyle='#d83a2a'; g.fillRect(320,140,108,16); g.strokeStyle='#b8904a'; g.lineWidth=3; g.beginPath(); g.ellipse(374,170,96,30,0,0,7); g.stroke();
    /* Sonnencreme: Tube mit Kappe und einem Klecks Creme */
    g.fillStyle='#ffffff'; g.strokeStyle='#2a7ad0'; g.lineWidth=5; g.beginPath(); g.moveTo(70,300); g.lineTo(170,300); g.lineTo(150,446); g.lineTo(90,446); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#f28a1a'; g.fillRect(96,446,48,26); g.fillStyle='#ffc81e'; g.beginPath(); g.arc(120,352,24,0,7); g.fill();
    g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(206,452,26,16,0,0,7); g.fill(); g.strokeStyle='#9ac0e0'; g.lineWidth=3; g.stroke();
    /* Schatten: Sonnenschirm mit dunklem Schatten darunter */
    g.fillStyle='rgba(40,60,90,.35)'; g.beginPath(); g.ellipse(374,450,90,22,0,0,7); g.fill();
    g.strokeStyle='#5a3a1c'; g.lineWidth=8; g.beginPath(); g.moveTo(374,330); g.lineTo(374,456); g.stroke();
    for(let i=0;i<6;i++){ g.fillStyle=i%2?'#ffffff':'#e83a3a'; g.beginPath(); g.moveTo(374,300); g.arc(374,340,96,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6); g.closePath(); g.fill(); } });
}
/* Thermometer-Brett: Skala mit Strichen und Zahlen, rote Säule sehr hoch, oben eine Sonne */
function thermoBild(){
  return bild(128,512,(g)=>{ g.fillStyle='#fbfbf4'; g.fillRect(0,0,128,512); g.strokeStyle='#2a6ab0'; g.lineWidth=8; g.strokeRect(4,4,120,504);
    g.fillStyle='#ffc81e'; g.beginPath(); g.arc(64,40,16,0,7); g.fill(); g.strokeStyle='#ffb000'; g.lineWidth=4;
    for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(64+Math.cos(a)*21,40+Math.sin(a)*21); g.lineTo(64+Math.cos(a)*29,40+Math.sin(a)*29); g.stroke(); }
    g.fillStyle='#ffffff'; g.strokeStyle='#8a9aa8'; g.lineWidth=4; g.fillRect(56,92,20,350); g.strokeRect(56,92,20,350);
    g.fillStyle='#e8302a'; g.fillRect(60,150,12,300); g.beginPath(); g.arc(66,456,26,0,7); g.fill();
    g.strokeStyle='#24406a'; g.fillStyle='#24406a'; g.font='bold 22px sans-serif'; g.textAlign='right'; g.textBaseline='middle';
    for(let i=0;i<=40;i+=5){ const y=410-i*7; g.lineWidth=i%10?2:4; g.beginPath(); g.moveTo(80,y); g.lineTo(i%10?94:104,y); g.stroke(); if(i%10===0&&i>0) g.fillText(String(i),52,y); } });
}
/* Volleyballnetz: dunkle Maschen, sonst durchsichtig */
function netzBild(){
  return bild(512,96,(g)=>{ g.clearRect(0,0,512,96); g.strokeStyle='#1e2228'; g.lineWidth=3;
    for(let x=2;x<512;x+=16){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,96); g.stroke(); } for(let y=2;y<96;y+=16){ g.beginPath(); g.moveTo(0,y); g.lineTo(512,y); g.stroke(); } });
}
/* Korbgeflecht für den Strandkorb */
function korbBild(){
  return bild(128,128,(g)=>{ g.fillStyle='#b8986a'; g.fillRect(0,0,128,128);
    for(let r=0;r<8;r++) for(let c=0;c<8;c++){ g.fillStyle=(r+c)%2?'#ecdcb4':'#e2cc9c'; const x=c*16, y=r*16; if((r+c)%2) g.fillRect(x+1,y+3,14,10); else g.fillRect(x+3,y+1,10,14); } });
}

/* ---------- Bauteile ---------- */
/* Möwe, Schnabel nach +x. flieg = true: ausgebreitete Flügel. Rückgabe { o, fl } */
function moewe(par,flieg){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,.2,WEISS,0,.32,0,1.5,.75,.75); ball(r,.13,WEISS,.3,.46,0); kegel(r,.04,.16,GELB,.46,.45,0).rotation.z=-Math.PI/2; ball(r,.025,ROT,.44,.42,0);
  [-1,1].forEach(v=>ball(r,.022,SCHWARZ,.38,.5,v*.08)); box(r,.22,.05,.16,GRAU2,-.33,.36,0);
  if(!flieg){ [-1,1].forEach(v=>{ strich(r,[0,.18,v*.06],[.02,0,v*.06],.018,ORANGE); ball(r,.17,GRAU,-.06,.38,v*.1,1.45,.42,.35); }); ball(r,.08,SCHWARZ,-.3,.4,0,1.2,.4,.8); }
  verschmelze(r);
  const fl=[];
  if(flieg) [-1,1].forEach(v=>{ const f=lebt(o,0,.38,v*.08); ball(f,.5,GRAU,-.02,0,v*.42,.34,.05,1); ball(f,.18,SCHWARZ,-.06,0,v*.88,.5,.05,.6); verschmelze(f); fl.push(f); });
  return { o, fl };
}
/* Krebs: läuft seitwärts (für laeufer nach +x), Augen schauen nach +z */
function krebs(k,par,weg,tempo,start){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,.16,KREBS,0,.12,0,1.35,.55,1);
  [-1,1].forEach(v=>{ strich(r,[v*.06,.15,.1],[v*.07,.27,.14],.016,KREBS); ball(r,.032,SCHWARZ,v*.07,.28,.15); strich(r,[v*.16,.1,.08],[v*.22,.12,.18],.025,KREBS); ball(r,.075,KREBS,v*.24,.13,.24,1.2,.7,.9); });
  verschmelze(r);
  const beine=[-1,1].map(v=>{ const b=lebt(o,v*.18,.1,0); for(let i=0;i<3;i++) strich(b,[0,0,(i-1)*.08],[v*.15,-.09,(i-1)*.11],.016,KREBS2); verschmelze(b); return b; });
  laeufer(k,o,weg,tempo,start,0);
  k.anim.push(t=>{ beine.forEach((b,i)=>{ b.rotation.x=Math.sin(t*14+i*3+start)*.35; }); });
  return o;
}
/* Mensch, der einen Weg entlang läuft (laeufer dreht nach +x, die Figur schaut nach +z, darum innen um 90 Grad gedreht) */
function geher(k,o,weg,tempo,start){
  const h=lebt(k.scene,0,0,0), f=JZ.person(k,h,0,0,Math.PI/2,o);
  laeufer(k,h,weg,tempo,start,5);
  const p=start||0; k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*5+p)*.4; f.rumpf.rotation.z=Math.sin(t*5+p)*.03; });
  return f;
}
/* Badegast liegt auf dem Rücken (Kopf nach -z der Gruppe), Mitte bei (x,z) */
function liegend(k,par,x,z,dreh,o,p){
  const L=gruppe(par,x,.3,z); L.rotation.y=dreh||0; const L2=gruppe(L,0,0,.9); L2.rotation.x=-Math.PI/2;
  const f=JZ.person(null,L2,0,0,0,Object.assign({ ruhig:true },o));
  f.armL.rotation.z=-.15; f.armR.rotation.z=.15;
  k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.45+p)*.4; f.armR.rotation.x=Math.max(0,Math.sin(t*.6+p))*-.6; });
  return f;
}
/* Handtuch mit Streifen, Mitte (x,z), Länge entlang z */
function handtuch(par,x,z,dreh,f1,f2){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,1.1,.03,2.1,f1,0,.016,0); for(let i=0;i<4;i++) box(g,1.12,.032,.14,f2,0,.018,-.8+i*.52);
  return g;
}
/* Segelboot: Rumpf, Mast, dreieckiges Segel. Fährt nach +x. */
function segelboot(par,rumpf,segel,streif){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,1,rumpf,0,.1,0,2.4,.55,.75); box(r,4.0,.12,1.1,WEISS,0,.42,0); walze(r,.07,4.6,HOLZ2,.3,2.7,0); strich(r,[.3,.9,0],[-1.6,.9,0],.05,HOLZ2);
  const form=new THREE.Shape(); form.moveTo(.22,1.0); form.lineTo(.22,4.8); form.lineTo(-1.6,1.0); form.lineTo(.22,1.0);
  const s=new THREE.Mesh(new THREE.ShapeGeometry(form),mat(segel,{side:THREE.DoubleSide})); r.add(s);
  const f2=new THREE.Shape(); f2.moveTo(.4,1.2); f2.lineTo(.4,4.3); f2.lineTo(1.9,1.2); f2.lineTo(.4,1.2);
  const s2=new THREE.Mesh(new THREE.ShapeGeometry(f2),mat(streif||segel,{side:THREE.DoubleSide})); r.add(s2);
  verschmelze(r); return o;
}

/* ---------- Himmel, Meer, Strand, Dünen ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(90,32,24),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  /* Sonne links über dem Meer */
  ball(sc,3.0,basis(0xfff8d8),-18,11.3,-66); schein(sc,'rgba(255,246,200,.95)',-18,11.3,-65,34); schein(sc,'rgba(255,255,235,1)',-18,11.3,-64,11);
  /* Sand weit hinaus, damit beim Drehen keine Löcher entstehen */
  { const t=JZ.kornBild('#ecd49a',['rgba(255,248,222,.55)','rgba(190,150,90,.3)','rgba(150,112,64,.2)','rgba(255,255,255,.4)']); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(240/7,100/7);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(240,100),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(0,0,-11+50); m.receiveShadow=true; sc.add(m); }
  /* nasser Sand: flacher Hang ins Wasser */
  { const t=JZ.kornBild('#cfac6a',['rgba(120,90,50,.25)','rgba(255,240,210,.25)']); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(240/7,1);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(240,2.26),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2-Math.atan2(.5,2.2); m.position.set(0,-.25,-12.1); m.receiveShadow=true; sc.add(m); }
  /* Meer: unbeleuchtet, damit es nahtlos in den Himmel übergeht; die Wellenstriche wandern langsam */
  const mt=meerBild(); mt.wrapS=mt.wrapT=THREE.RepeatWrapping; mt.repeat.set(220/9,110/9);
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(220,110),new THREE.MeshBasicMaterial({map:mt})); m.rotation.x=-Math.PI/2; m.position.set(0,WASSER_Y,-11.6-55); m.userData.lebendig=true; sc.add(m); }
  /* flaches, türkises Wasser am Ufer */
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(220,13),new THREE.MeshBasicMaterial({map:flachBild(),transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(0,WASSER_Y+.04,-11.6-6.5); m.renderOrder=1; sc.add(m); }
  /* Wellen: helle, geschwungene Streifen rollen zum Ufer, dazu der Schaumsaum am Ufer */
  const wg=new THREE.PlaneGeometry(130,.5,90,1), pos=wg.attributes.position;
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i); pos.setY(i,pos.getY(i)+Math.sin(x*.35)*.22+Math.sin(x*.11+1)*.35); }
  const wellen=[0,1,2,3].map(i=>{ const m=new THREE.Mesh(wg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false})); m.rotation.x=-Math.PI/2; m.renderOrder=2; m.userData.lebendig=true; sc.add(m); return m; });
  k.anim.push(t=>{ mt.offset.set(t*.006,t*.004);
    wellen.forEach((m,i)=>{ if(i===3){ m.position.set(0,WASSER_Y+.09,UFER+.05+Math.sin(t*.9)*.22); m.scale.set(1,1+Math.sin(t*.9+1)*.3,1); m.material.opacity=.75+Math.sin(t*.9)*.15; return; }
      const u=(t*.12+i/3)%1; m.position.set(Math.sin(i*2.1)*6,WASSER_Y+.07,-27+u*(27+UFER)); m.scale.set(1,.8+u*.9,1); m.material.opacity=.55*Math.sin(u*Math.PI)*(u<.92?1:(1-u)/.08); }); });
  /* Glitzern auf dem Meer */
  { const n=90, im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false}),n), o=new THREE.Object3D(), D=[];
    im.frustumCulled=false; im.renderOrder=3; im.userData.lebendig=true; sc.add(im);
    for(let i=0;i<n;i++){ const z=-14-Math.pow(zufall(),.7)*52; D.push([-34+zufall()*68,z,zufall()*6.3,.25+(-z-14)*.018]); }
    k.anim.push(t=>{ D.forEach((d,i)=>{ const s=Math.pow(Math.max(0,Math.sin(t*2.6+d[2]*3)),6)*d[3]; o.position.set(d[0]+Math.sin(t*.3+d[2])*.4,WASSER_Y+.1,d[1]); o.rotation.set(-Math.PI/2,0,Math.PI/4); o.scale.set(s,s*.5,1); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; }); }
  /* Leuchtturm klein auf einer Felseninsel rechts in der Ferne */
  { const g=gruppe(sc,40,WASSER_Y,-62);
    [[0,0,0,5,1.6,4,STEIN2],[2.6,0,1.2,2.6,1.1,2.2,STEIN],[-2.8,0,-.6,2.4,.9,2,STEIN],[0,1.2,0,3.6,.9,2.8,0x6a9a44]].forEach(e=>ball(g,1,e[6],e[0],e[1],e[2],e[3],e[4],e[5]));
    [0,1,2,3].forEach(i=>rohr(g,.95-i*.1-.05,.95-i*.1+.05,1.7,i%2?WEISS:ROT,0,2.6+i*1.7,0,14));
    walze(g,.95,.15,DUNKEL,0,9.4,0); walze(g,.5,.9,mat(0xfff0a0,{emissive:0xb89a30}),0,9.95,0); kegel(g,.65,.9,ROT,0,10.85,0); ball(g,.12,DUNKEL,0,11.35,0);
    verschmelze(g); schein(sc,'rgba(255,240,170,.8)',40,9.7,-61.3,3); }
  /* flache Küste links in der Ferne */
  { const H=[]; for(let i=0;i<9;i++){ const x=-42-i*3.6, z=-50-i*1.2; H.push([x,-1.2,z,7+zufall()*3,2.6+zufall()*1.6,4,[0x7aa84a,0x8ab858,0xd8c080][i%3]]); } JZ.viele(sc,new THREE.SphereGeometry(1,14,8),H); }
  /* ziehende Wolken */
  [[-40,15,-62,1],[-6,18,-70,.8],[26,13,-66,.9],[52,16,-44,1],[-60,17,-36,1.1],[8,22,-58,.7]].forEach((e,i)=>{ const w=lebt(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.2);
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+((t*.3+i*19)%110)-55; }); });
  /* Segelboote kreuzen hin und her, jedes in seinem Bereich (nie durch den Steg, die Küste oder die Leuchtturm-Insel) */
  [[-30,ROT,WEISS,WEISS,8,34,.05],[-40,BLAU,GELB,GELB,12,36,.035],[-34,WEISS,0xf28aa0,WEISS,-33,-10,.045]].forEach((e,i)=>{ const b=segelboot(sc,e[1],e[2],e[3]), m=(e[4]+e[5])/2, h=(e[5]-e[4])/2;
    k.anim.push(t=>{ const u=t*e[6]+i*2.1; b.position.set(m+Math.sin(u)*h,WASSER_Y+Math.sin(t*1.1+i)*.08,e[0]); const ziel=Math.cos(u)>=0?0:Math.PI; b.rotation.y+=(ziel-b.rotation.y)*.03; b.rotation.x=Math.sin(t*.9+i)*.05; }); });
}
/* Dünen mit Strandhafer links, rechts und vorn, Strandzaun aus Holzpfählen, Bohlenweg durch die Dünen */
function duenen(k,sc,d){
  const M=[];
  [-1,1].forEach(s=>{ for(let z=-8.5;z<40;z+=4.2){ const rx=4.2+zufall()*1.4, ry=2.6+zufall()*1.8, rz=3.6+zufall()*1.8; M.push([s*(23.2+zufall()*2.8),-ry*.28,z+zufall()*1.2,rx,ry,rz]); }
    for(let z=-6;z<40;z+=6) M.push([s*(31+zufall()*4),-1.2,z,6,4.4,5]); });
  [-1,1].forEach(s=>{ for(let x=4.4;x<=46;x+=5.4) M.push([s*(x+zufall()*.6),-1,26+zufall()*3,x<5?3.2:4.2,3+zufall()*1.6,3.6]); });
  JZ.viele(sc,new THREE.SphereGeometry(1,22,12),M.map((e,i)=>[e[0],e[1],e[2],e[3],e[4],e[5],[SAND,0xe6cc90,0xf0dca8][i%3]]));
  const hoehe=(x,z)=>{ let h=-9; M.forEach(e=>{ const a=1-Math.pow((x-e[0])/e[3],2)-Math.pow((z-e[2])/e[5],2); if(a>0) h=Math.max(h,e[1]+e[4]*Math.sqrt(a)); }); return h; };
  /* Strandhafer: Büschel aus schmalen, schrägen Halmen auf den Dünen und am Dünenfuß */
  const G=[], halm=new THREE.ConeGeometry(1,1,4);
  const bueschel=(x,z,y)=>{ for(let j=0;j<5;j++){ const a=j*1.3+zufall(), h=.5+zufall()*.5; G.push([x+Math.cos(a)*.08,y+h/2-.05,z+Math.sin(a)*.08,.03,h,.03,[HAFER,HAFER2,HAFER3][(j+G.length)%3],0,Math.sin(a)*.35,Math.cos(a)*.35]); } };
  for(let i=0;i<900;i++){ const s=i%2?1:-1, x=s*(17.4+zufall()*18), z=-9+zufall()*42; const y=hoehe(x,z); if(y>.15) bueschel(x,z,y); }
  for(let i=0;i<260;i++){ const x=-44+zufall()*88, z=21+zufall()*12; if(Math.abs(x)<1.6) continue; const y=hoehe(x,z); if(y>.15) bueschel(x,z,y); }
  JZ.viele(sc,halm,G);
  /* Strandzaun: krumme Holzpfähle mit zwei Drähten an beiden Seiten und vorn (vorn geschlossen, dahinter beginnt der Bohlenweg) */
  const P=[];
  [-1,1].forEach(s=>{ for(let z=-9.2;z<=13.6;z+=.42){ const h=.75+zufall()*.45; P.push([s*17.7+(zufall()-.5)*.08,h/2,z,.06,h,.06,zufall()<.5?ZAUN:ZAUN2,0,(zufall()-.5)*.1,(zufall()-.5)*.1]); }
    [.42,.72].forEach(y=>box(d,.025,.025,22.8,SEIL,s*17.7,y,2.2));
    for(let x=s<0?.21:0;x<=17.7;x+=.42){ const h=.75+zufall()*.45; P.push([s*x,h/2,13.75+(zufall()-.5)*.08,.06,h,.06,zufall()<.5?ZAUN:ZAUN2,0,(zufall()-.5)*.1,(zufall()-.5)*.1]); }
    [.42,.72].forEach(y=>box(d,17.7,.025,.025,SEIL,s*8.85,y,13.75)); });
  JZ.viele(sc,new THREE.CylinderGeometry(1,1,1,6),P);
  /* Bohlenweg vorn durch die Dünen */
  const W=[]; for(let z=13.4;z<34;z+=.42) W.push([(zufall()-.5)*.06,.04,z,1.7,.07,.34,zufall()<.5?0xa88a64:0x968058,(zufall()-.5)*.04]); JZ.viele(sc,GEO.box,W);
  k.kasten(-17.75,2.2,.3,23); k.kasten(17.75,2.2,.3,23);
}

/* ---------- Ausgang: große Sandburg vor dem Steg ---------- */
function steg(k,sc){
  /* Planken als Instanzen, Pfähle mit runden Köpfen, Seile an beiden Seiten */
  const L=[], P=[], K=[];
  for(let z=-9.6;z>-44;z-=.36) L.push([AX+(zufall()-.5)*.04,.07,z,2.3,.09,.3,zufall()<.5?0xb08e64:0x9c7c56,(zufall()-.5)*.03]);
  for(let z=-44;z>-47;z-=.36) L.push([AX,.07,z,4.4,.09,.3,zufall()<.5?0xb08e64:0x9c7c56]);
  [-1,1].forEach(v=>{ for(let z=-11.6;z>-44;z-=2.5){ P.push([AX+v*1.2,-.3,z,.11,1.9,.11,0x7a5a38]); K.push([AX+v*1.2,.67,z,.13,.1,.13,0x6a4a2c]); }
    box(sc,.05,.05,32,SEIL,AX+v*1.2,.5,-11.6-16); box(sc,.18,.12,34.6,HOLZ3,AX+v*.9,-.03,-9.6-17.3); });
  [[-2.2,-44],[2.2,-44],[-2.2,-47],[2.2,-47]].forEach(e=>{ P.push([AX+e[0],-.3,e[1],.13,1.9,.13,0x7a5a38]); K.push([AX+e[0],.67,e[1],.15,.1,.15,0x6a4a2c]); });
  JZ.viele(sc,GEO.box,L); JZ.viele(sc,GEO.cyl,P); JZ.viele(sc,GEO.sph,K);
}
function baueTuer(k,sc){
  const g=lebt(sc,AX,0,AZ), w=gruppe(g,0,0,0);
  /* Sandhügel als Sockel, Mauern mit Zinnen, vier Ecktürme, ein großer Turm in der Mitte, Tor in der Mitte */
  ball(w,1,BURG2,0,.05,0,2.55,.5,1.45);
  box(w,3.4,1.0,1.7,BURG,0,.72,0);
  for(let i=0;i<9;i++){ const x=-1.6+i*.4; box(w,.24,.24,.24,BURG,x,1.34,.78); box(w,.24,.24,.24,BURG,x,1.34,-.78); }
  [[-1.75,.85],[1.75,.85],[-1.75,-.85],[1.75,-.85]].forEach(e=>{ rohr(w,.44,.56,1.6,BURG,e[0],.8,e[1],14); rohr(w,.52,.46,.22,BURG2,e[0],1.7,e[1],14);
    for(let j=0;j<6;j++){ const a=j*Math.PI/3; box(w,.16,.2,.16,BURG,e[0]+Math.cos(a)*.42,1.9,e[1]+Math.sin(a)*.42); }
    box(w,.12,.24,.04,BURG3,e[0],1.1,e[1]+(e[1]>0?.52:-.52)); });
  rohr(w,.72,.86,1.9,BURG,0,1.15,-.2,16); rohr(w,.8,.74,.2,BURG2,0,2.15,-.2,16);
  for(let j=0;j<8;j++){ const a=j*Math.PI/4; box(w,.18,.22,.18,BURG,Math.cos(a)*.68,2.36,-.2+Math.sin(a)*.68); }
  rohr(w,.38,.48,.8,BURG,0,2.65,-.2,14); kegel(w,.46,.7,BURG2,0,3.4,-.2);
  [[0,1.6],[-.36,1.3],[.36,1.3]].forEach(e=>box(w,.14,.22,.04,BURG3,e[0],e[1],.47));
  /* Tor mit Rundbogen (dunkler, feuchter Sand), Muscheln in den Mauern */
  box(w,.86,.82,.06,BURG3,0,.62,.86); ball(w,.43,BURG3,0,1.02,.86,1,.75,.08);
  [[-1.2,.6,ROSA],[-.8,.95,WEISS],[.8,.6,0xf2c8a0],[1.2,.95,WEISS],[-.45,.4,0xf2c8a0],[.45,.4,ROSA]].forEach(e=>ball(w,.08,e[2],e[0],e[1],.87,1,.8,.4));
  [[-1.75,.4,1.4],[1.75,.4,1.4]].forEach(e=>ball(w,.09,WEISS,e[0],e[1],e[2],1,.8,.5));
  /* Fahnenstangen (Holz, runder Knauf) */
  const fahnen=[[0,3.75,-.2,ROT,1.0],[-1.75,2.0,.85,GELB,.7],[1.75,2.0,.85,BLAU,.7],[-1.75,2.0,-.85,0x3aa84a,.7],[1.75,2.0,-.85,ORANGE,.7]];
  fahnen.forEach(e=>{ walze(w,.025,e[4],HOLZ2,e[0],e[1]+e[4]/2,e[2]); ball(w,.045,HOLZ3,e[0],e[1]+e[4]+.02,e[2]); });
  /* Brett mit dem Zahlenschloss vorn rechts, auf einem Pflock im Sand */
  walze(w,.06,1.05,HELLHOLZ,1.25,.52,1.3); box(w,1.12,.86,.08,0xf6ecd4,1.25,1.08,1.28); box(w,1.2,.08,.1,HOLZ,1.25,1.53,1.28);
  verschmelze(w);
  const zs=JZ.zahlenschloss(g,1.25,1.08,1.38); zs.scale.setScalar(1.05);
  /* Fähnchen flattern (dreieckig, ohne Schrift) */
  const tuecher=fahnen.map((e,i)=>{ const f=lebt(g,e[0],e[1]+e[4]-.14,e[2]); const s=kegel(f,.16,.42,e[3],.22,0,0); s.rotation.z=Math.PI/2; s.scale.z=.12; return f; });
  /* Sand staubt beim Zusammensinken auf */
  const n=16, staub=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:0xf0dcaa,transparent:true,opacity:.7,depthWrite:false}),n), o=new THREE.Object3D();
  staub.frustumCulled=false; staub.userData.lebendig=true; staub.visible=false; sc.add(staub);
  k.kasten(AX,AZ+.1,4.4,2.6);
  return ausgang(k,{ name:'Sandburg am Steg', einfach:'Sand-Burg', steh:[AX-.6,-7.2], durch:[AX,-17.5], losNach:1.3,
    treffer:{x:AX,y:1.5,z:AZ+.2,b:4.6,h:3.4,t:2.8}, schildOben:[AX,4.4,AZ], glanz:[AX+1.25,1.1,AZ+1.7],
    bewege:(auf,t)=>{ const s=weich((auf-.03)/.8);
      g.scale.set(1+.32*s,1-.93*s,1+.18*s);
      tuecher.forEach((f,i)=>{ f.rotation.y=Math.sin(t*4+i*1.3)*.35; });
      const z=s>.001&&s<.999; staub.visible=z;
      if(z){ for(let i=0;i<n;i++){ const a=i/n*6.283, r=1.6+s*1.6; o.position.set(AX+Math.cos(a)*r*1.3,.2+Math.sin(s*Math.PI)*(.6+(i%3)*.3),AZ+Math.sin(a)*r*.8); o.scale.setScalar(.12+.18*Math.sin(s*Math.PI)); o.updateMatrix(); staub.setMatrixAt(i,o.matrix); }
        staub.instanceMatrix.needsUpdate=true; staub.material.opacity=.7*(1-s); } } });
}

/* ---------- Deko ---------- */
function deko(k,sc){
  const d=gruppe(sc,0,0,0);
  duenen(k,sc,d);
  /* Hochsitz der Rettungsschwimmerin links hinten */
  { const g=gruppe(d,-15.4,0,-8.8);
    [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(e=>walze(g,.07,2.3,WEISS,e[0],1.15,e[1]));
    [-1,1].forEach(v=>{ strich(g,[-.6,.3,v*.6],[.6,1.9,v*.6],.035,WEISS); strich(g,[v*.6,.3,-.6],[v*.6,1.9,.6],.035,WEISS); });
    box(g,1.6,.12,1.6,0xd83a2a,0,2.34,0);
    [[0,-.75,1.5,.06],[-.75,0,.06,1.5],[.75,0,.06,1.5]].forEach(e=>{ box(g,e[2],.08,e[3],0xd83a2a,e[0],2.95,e[1]); [-1,0,1].forEach(j=>{ if(e[2]>1) box(g,.06,.6,.06,WEISS,j*.7,2.65,e[1]); else box(g,.06,.6,.06,WEISS,e[0],2.65,j*.7); }); });
    [-1,1].forEach(v=>strich(g,[v*.3,0,1.35],[v*.3,2.35,.75],.04,HOLZ2)); for(let i=1;i<6;i++){ const u=i/6; box(g,.66,.05,.08,HOLZ,0,u*2.35,1.35-u*.6); }
    walze(g,.05,2.2,WEISS,-.65,3.4,-.65);
    for(let i=0;i<6;i++){ const s=box(g,1.9/6,.06,1.9,i%2?GELB:0xd83a2a,-.95+(i+.5)*1.9/6,4.5,0); s.rotation.x=.12; }
    verschmelze(g);
    const f=JZ.person(k,g,.1,.1,2.7,{ farbe:0xd83a2a, hose:GELB, haar:0x3a2a1a, kappe:GELB, phase:2 }); f.g.position.y=2.4; }
  k.kasten(-15.4,-8.6,2.0,2.4);
  /* Badeflagge (rot und gelb) an einer Stange */
  { walze(d,.05,4.2,WEISS,-13.4,2.1,-10.2); ball(d,.08,WEISS,-13.4,4.25,-10.2);
    const f=lebt(sc,-13.4,3.6,-10.2); box(f,.9,.3,.03,0xd83a2a,.47,.15,0); box(f,.9,.3,.03,GELB,.47,-.15,0);
    k.anim.push(t=>{ f.rotation.y=Math.sin(t*2.2)*.3+.4; }); k.kreis(-13.4,-10.2,.25); }
  /* Treibholz links */
  { const g=gruppe(d,-13.0,0,-6.5); g.rotation.y=.25; const s=walze(g,.17,2.3,TREIBHOLZ,0,.17,0); s.rotation.z=Math.PI/2; strich(g,[.5,.2,0],[.8,.5,.35],.06,TREIBHOLZ); strich(g,[-.7,.2,0],[-1.0,.32,-.35],.05,TREIBHOLZ); }
  k.kasten(-13.0,-6.5,2.4,.8);
  /* Windschutz hinter den Badegästen (bunte Stoffbahnen zwischen Pfählen) */
  { for(let i=0;i<5;i++){ const x=2.05+i*1.0; box(d,.98,.85,.04,[ROT,WEISS,BLAU,WEISS,GELB][i],x+.5,.6,-1.0); }
    for(let i=0;i<=5;i++) walze(d,.04,1.25,HOLZ2,2.05+i*1.0,.6,-1.0); }
  k.kasten(4.55,-1.0,5.2,.3);
  /* zwei Handtücher mit Badegästen */
  handtuch(d,3.0,1.2,.05,ROSA,WEISS); handtuch(d,5.5,.9,-.08,MEERTUERKIS,WEISS);
  k.kasten(3.0,1.2,1.2,2.2); k.kasten(5.5,.9,1.2,2.2);
  /* Muscheln, Kiesel und Seetang am Strand */
  { const S=[], St=[], T2=[];
    const frei=(x,z)=>!(Math.abs(x-AX)<2.6&&z<-8.6);
    for(let i=0;i<110;i++){ const x=-17+zufall()*34, z=-11+zufall()*24; if(!frei(x,z)) continue; S.push([x,.02,z,.07+zufall()*.05,.035,.07+zufall()*.05,[WEISS,0xf2b8c0,0xf0d0a0,0xe8a070,CREME][i%5],zufall()*3]); }
    for(let i=0;i<50;i++){ const x=-17+zufall()*34, z=-11+zufall()*24; St.push([x,.03,z,.08+zufall()*.08,.05,.07+zufall()*.06,[STEIN,STEIN2,0x9a9488][i%3],zufall()*3]); }
    for(let i=0;i<34;i++){ const x=-17+zufall()*34, z=-11.2+zufall()*.6; if(!frei(x,z)) continue; T2.push([x,.006,z,.3+zufall()*.3,.012,.06,i%2?0x3a4a26:0x4a5a2a,zufall()*3]); }
    JZ.viele(sc,GEO.sph,S); JZ.viele(sc,GEO.sph,St); JZ.viele(sc,GEO.box,T2); }
  /* einzelne Steine am Dünenfuß */
  [[-16.6,-4.0],[-16.8,7.6],[16.7,-6.6],[16.6,9.8],[-16.2,12.6]].forEach((e,i)=>{ JZ.stein(d,e[0],e[1],.32+(i%2)*.1,false); k.kreis(e[0],e[1],.4); });
  /* Kühlbox und Strandtasche bei den Handtüchern */
  { box(d,.6,.4,.4,BLAU,6.6,.2,2.2); box(d,.64,.08,.44,WEISS,6.6,.44,2.2); box(d,.3,.05,.05,WEISS,6.6,.5,2.2); k.kasten(6.6,2.2,.7,.5); }
  JZ.sparsam(d);
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* Kinder planschen am Wasserrand: sie hüpfen und winken, um die Füße spritzt das Wasser */
  const KIN=[[1.6,-12.9,0,GELB],[3.6,-13.4,1.7,ROSA],[-12.0,-12.9,3.1,HELLBLAU],[14.2,-12.8,4.4,LAUB2],[9.0,-13.3,5.5,ORANGE]];
  const n=KIN.length*4, sp=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,depthWrite:false}),n), o=new THREE.Object3D();
  sp.frustumCulled=false; sp.userData.lebendig=true; sp.renderOrder=4; sc.add(sp);
  const P=KIN.map((e,i)=>{ const p=lebt(sc,e[0],-.48,e[1]); JZ.kind(k,p,0,0,(i%2?.4:-.4),{ farbe:e[3], hose:HAUT, haar:[0x8a5a2a,0xc87a3a,0x3a2a1a,0xd8b060,0x6a4a2a][i], winkt:i%2===0, phase:e[2] }); return p; });
  k.anim.push(t=>{ KIN.forEach((e,i)=>{ const h=Math.abs(Math.sin(t*2.6+e[2])); P[i].position.y=-.48+h*.38;
      for(let j=0;j<4;j++){ const a=j*1.57+t*.5, s=(1-h)*.22; o.position.set(e[0]+Math.cos(a)*.45,WASSER_Y+.05+(1-h)*.12,e[1]+Math.sin(a)*.4); o.scale.set(s,s*1.4,s); o.updateMatrix(); sp.setMatrixAt(i*4+j,o.matrix); } });
    sp.instanceMatrix.needsUpdate=true; });
  /* Badegäste liegen auf den Handtüchern */
  liegend(k,sc,3.0,1.2,.05,{ farbe:0x2a6ab0, hose:HAUT, haar:0x6a4a2a },0);
  liegend(k,sc,5.5,.9,-.08,{ farbe:0xd8406a, hose:HAUT, haar:0xd8b060 },2);
  /* Spaziergängerin mit Sonnenhut */
  { const f=geher(k,{ farbe:0xf2f0e6, rock:true, haar:0x8a4a1c, phase:1 },[[-11.5,-5],[-2.5,-4.3],[9.2,-5.6],[10.8,-1.2],[8.8,3.4],[.5,4.4],[-6,2.4],[-11,1.2]],.8,0);
    const hut=gruppe(f.kopf,0,0,0); walze(hut,.5,.04,0xe8c070,0,.2,0); walze(hut,.28,.24,0xe8c070,0,.32,0); walze(hut,.29,.06,ROT,0,.24,0); verschmelze(hut); }
  /* zwei Kinder werfen sich einen Wasserball zu */
  { const A=[-11.0,8.6], Bb=[-7.6,10.2], w=Math.atan2(Bb[0]-A[0],Bb[1]-A[1]);
    const f1=JZ.kind(k,sc,A[0],A[1],w,{ farbe:ORANGE, hose:0x3a5a8a, haar:0x3a2a1a, ruhig:true }), f2=JZ.kind(k,sc,Bb[0],Bb[1],w+Math.PI,{ farbe:LILA, rock:true, haar:0xc87a3a, ruhig:true });
    const ball2=lebt(sc,0,0,0); ball(ball2,.3,WEISS,0,0,0); [[ROT,0],[GELB,1.05],[BLAU,2.1]].forEach(e=>{ const r=ring(ball2,.3,.07,e[0],0,0,0); r.rotation.y=e[1]; });
    k.anim.push(t=>{ const u=(t*.55)%2, v=u<1?u:2-u, s=u<1?1:-1; ball2.position.set(A[0]+(Bb[0]-A[0])*v,1.3+Math.sin(v*Math.PI)*2.3,A[1]+(Bb[1]-A[1])*v); ball2.rotation.set(t*3,t*2,0);
      [f1,f2].forEach((f,i)=>{ const nah=i?v:1-v; f.armL.rotation.x=f.armR.rotation.x=-.6-nah*1.8; f.kopf.rotation.x=-.2-Math.sin(v*Math.PI)*.3; }); });
    k.kreis(A[0],A[1],.4); k.kreis(Bb[0],Bb[1],.4); }
  /* Kind lässt einen Drachen steigen */
  { const f=JZ.kind(k,sc,13.6,10.4,Math.PI,{ farbe:0x3a9a4a, hose:0x3a5a8a, haar:0xd8b060, ruhig:true }); f.armR.rotation.x=-2.4; f.armL.rotation.x=-.4; k.kreis(13.6,10.4,.4);
    const dr=lebt(sc,0,0,0), r=gruppe(dr,0,0,0); const q1=box(r,1.0,1.0,.03,ROT,0,0,0); q1.rotation.z=Math.PI/4; const q2=box(r,.56,.56,.04,GELB,0,0,0); q2.rotation.z=Math.PI/4;
    box(r,.03,1.4,.05,HOLZ3,0,0,0); box(r,1.4,.03,.05,HOLZ3,0,0,0); verschmelze(r);
    const sw=[0,1,2,3].map(i=>{ const s=lebt(dr,0,-.9-i*.38,0); box(s,.2,.1,.03,[BLAU,GELB,ROT,BLAU][i],0,0,0); return s; });
    const schnur=walze(sc,.012,1,0x4a4a4a,0,0,0), A=V(13.45,1.35,9.85), Z=V(0,0,0), D=V(0,0,0), OBEN=V(0,1,0);
    k.anim.push(t=>{ dr.position.set(10.4+Math.sin(t*.4)*1.6,8.6+Math.sin(t*.7)*.6,-3+Math.cos(t*.4)*.8); dr.rotation.z=Math.sin(t*.9)*.25;
      sw.forEach((s,i)=>{ s.position.x=Math.sin(t*3-i*.8)*.18*(i+1); });
      Z.copy(dr.position); D.copy(Z).sub(A); const l=D.length(); schnur.position.copy(A).addScaledVector(D,.5); schnur.scale.set(.012,l,.012); schnur.quaternion.setFromUnitVectors(OBEN,D.normalize()); }); }
  /* laufende Möwen vorn und rechts */
  [[[[-2,7.6],[2.5,6.6],[4,9.2],[-1,9.6]],0],[[[8.6,-3],[11.8,-4.6],[10,-6.2]],2],[[[-14,-2.6],[-11.8,-3.6],[-12.6,-1.2]],4]].forEach((e,i)=>{ const m=moewe(sc,false); laeufer(k,m.o,e[0],.5,e[1],7); });
  /* fliegende Möwen kreisen über dem Strand */
  [[2,-4,9,6,7.5,0],[-6,-8,7,5,8.6,2.2],[8,-14,10,6,6.6,4.1]].forEach((e,i)=>{ const m=moewe(sc,true); m.o.scale.setScalar(1.3);
    k.anim.push(t=>{ const a=t*.3+e[5]; m.o.position.set(e[0]+Math.cos(a)*e[2],e[4]+Math.sin(t*.7+i)*.5,e[1]+Math.sin(a)*e[3]); m.o.rotation.y=Math.atan2(-Math.cos(a)*e[3],-Math.sin(a)*e[2]);
      const f=Math.sin(t*5+i)*.5; m.fl[0].rotation.x=f; m.fl[1].rotation.x=-f; m.o.rotation.x=Math.sin(a)*.12; }); });
  /* Krebse krabbeln am Wasserrand */
  krebs(k,sc,[[6.4,-10.9],[9.5,-10.6],[13,-11],[15.8,-10.7]],.45,0);
  krebs(k,sc,[[-14,-10.9],[-10.4,-10.6]],.35,2);
  krebs(k,sc,[[-.8,-10.8],[2.8,-10.95]],.4,1);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  JZ.freiluft(k,{ boden:false, himmelLicht:0xf2f8ff, grund:0xd8c49a, staerke:.92, sonne:0xfff4d8, sonneStaerke:.7 });
  umgebung(k,sc);
  steg(k,sc);
  k.kasten(0,-12.95,37,2.3); /* Wasser: nicht begehbar */
  const tuer=baueTuer(k,sc);
  deko(k,sc);
  leben(k,sc);
  return { tuer, start:[0,11], pitch:.32 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-12,-10.6],[-7.2,-10.6],[1.0,-10.6],[7.2,-10.8],[16.2,-10.6],
  [-16.2,-5.4],[-6.2,-5.4],[3.2,-4.4],[8.6,-3.8],[12.8,-1.0],
  [-12.4,-1.4],[-5.2,1.2],[.6,2.0],[9.4,2.6],[-12.2,6.2],
  [-1.6,8.4],[4.8,5.2],[10.6,10.4],[16.2,11.0],[-15.6,10.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.5, z:-2.0, steh:[-8.5,.4], r:.6, treffer:[3.4,2.9,3.2], baue(g){ /* 1 Sonnenschirm: großer gestreifter Schirm, darunter Handtuch, Badelatschen und Kühltasche */
      walze(g,.05,2.7,WEISS,0,1.35,0); ball(g,.3,SAND2,0,.02,0,1,.25,1);
      const c=gruppe(g,0,2.55,0); c.rotation.z=.12; c.rotation.x=-.06;
      for(let i=0;i<8;i++){ const s=new THREE.Mesh(new THREE.CylinderGeometry(.04,1.8,.62,2,1,true,i*Math.PI/4,Math.PI/4),mat(i%2?WEISS:0xf28a1a,{side:THREE.DoubleSide})); s.castShadow=true; c.add(s); }
      ball(c,.09,0xf28a1a,0,.34,0); for(let i=0;i<16;i++){ const a=i*Math.PI/8+Math.PI/16; ball(c,.09,i%4<2?0xf28a1a:WEISS,Math.sin(a)*1.78,-.36,Math.cos(a)*1.78,1,.6,1); }
      handtuch(g,.75,.35,.1,0x2a8ad8,GELB);
      [[-.15,.05],[.05,.08]].forEach((e,i)=>{ box(g,.16,.03,.36,ROSA,.6+e[0],.045,1.6+e[1]); });
      box(g,.5,.34,.34,ROT,-.8,.17,.7); box(g,.54,.06,.38,WEISS,-.8,.36,.7); } },
  { x:-4.0, z:5.5, steh:[-4.0,7.3], r:.55, treffer:[1.4,1.2,1.4], baue(g){ /* 2 Eimer mit Muscheln: roter Eimer mit gelbem Rand, Schaufel, Muscheln und Seestern im Sand */
      rohr(g,.33,.26,.52,0xe83a3a,0,.26,0,16,true); walze(g,.26,.02,0xe83a3a,0,.01,0); rohr(g,.35,.35,.06,GELB,0,.52,0,16,true);
      walze(g,.31,.03,SAND2,0,.4,0);
      [[0,.48,0,WEISS],[.12,.5,.1,ROSA],[-.12,.5,.08,0xf0d0a0],[.05,.52,-.14,0xe8a070],[-.1,.46,-.1,WEISS]].forEach(e=>ball(g,.09,e[3],e[0],e[1],e[2],1,.45,1));
      const h=ring(g,.33,.018,GELB,0,.52,0,Math.PI); h.rotation.y=Math.PI/2; h.rotation.z=-.3;
      /* Kinderschaufel mit blauem Blatt, schräg im Sand */
      const s=gruppe(g,.55,0,.2); s.rotation.z=-.35; walze(s,.025,.6,GELB,0,.5,0); box(s,.12,.05,.05,GELB,0,.82,0); box(s,.2,.22,.03,BLAU,0,.12,0);
      [[-.6,.3,0xf2b8c0],[-.35,.6,WEISS],[.45,-.5,0xf0d0a0],[.7,.35,0xe8a070],[-.55,-.35,WEISS]].forEach(e=>{ ball(g,.1,e[2],e[0],.03,e[1],1,.35,1); for(let j=0;j<3;j++) box(g,.015,.03,.16,0xc89870,e[0]+(j-1)*.04,.05,e[1]); });
      for(let i=0;i<5;i++){ const a=i*Math.PI*2/5; const b=box(g,.07,.04,.24,ORANGE,.15+Math.sin(a)*.12,.03,-.6+Math.cos(a)*.12); b.rotation.y=a; } ball(g,.08,ORANGE,.15,.04,-.6,1,.5,1);
      kegel(g,.07,.2,0xf0e0c0,-.2,.08,-.55).rotation.z=1.2; } },
  { x:-9.0, z:-9.4, steh:[-9.0,-7.4], kasten:[.6,.5], treffer:[1.3,2.5,.7], baue(g){ /* 3 Rettungsring: rot-weißer Ring hängt an einem Holzpfosten mit Seil */
      box(g,.2,2.4,.2,HOLZ2,0,1.2,0); box(g,.34,.12,.34,HOLZ3,0,2.42,0); ball(g,.3,SAND2,0,.02,0,1,.25,1);
      box(g,.06,.12,.12,METALL2,0,1.92,.13);
      const r=gruppe(g,0,1.45,.2);
      for(let i=0;i<8;i++){ const s=ring(r,.42,.11,i%2?WEISS:0xe02a2a,0,0,0,Math.PI/4+.01); s.rotation.z=i*Math.PI/4; }
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+Math.PI/8, s=ring(r,.12,.02,SEIL,Math.cos(a)*.42,Math.sin(a)*.42,0); s.rotation.y=Math.PI/2; s.rotation.x=a; }
      strich(g,[0,1.92,.16],[0,1.87,.2],.02,SEIL); } },
  { x:-15.2, z:3.0, dreh:Math.PI/2, steh:[-12.6,3.0], kasten:[2.0,3.0], treffer:[2.8,3.6,1.6], baue(g,k){ /* 4 Eisstand: Eiswagen mit rosa Markise, Eisbild vorn, Eisbecher und Waffeln, oben eine große Eistüte */
      box(g,2.4,1.0,1.1,WEISS,0,.72,0); box(g,2.44,.12,1.14,0xf28aa8,0,.28,0); box(g,2.5,.08,1.22,0x8ad8e8,0,1.26,0);
      [-1,1].forEach(v=>{ const r=ring(g,.2,.06,DUNKEL,v*.8,.22,.58); ball(g,.06,METALL,v*.8,.22,.62); });
      JZ.tafel(g,eisBild(),2.0,.62,0,.74,.56);
      [-1,1].forEach(v=>{ walze(g,.035,1.45,METALL,v*1.18,2.0,.5); walze(g,.035,1.45,METALL,v*1.18,2.0,-.5); });
      const m=8; for(let i=0;i<m;i++){ const p=box(g,2.6/m+.01,.05,1.6,i%2?WEISS:0xf28aa8,-1.3+(i+.5)*2.6/m,2.8,.15); p.rotation.x=.22; ball(g,2.6/m/2,i%2?WEISS:0xf28aa8,-1.3+(i+.5)*2.6/m,2.56,.95,1,.7,.2); }
      /* Eiskugeln in Behältern */
      [[-.8,0xf4a0c0],[-.4,0x8a5a3a],[0,0xf8e070],[.4,0xa8e0a0],[.8,0xf8f4ec]].forEach(e=>{ rohr(g,.16,.14,.14,METALL,e[0],1.36,-.15,10); ball(g,.14,e[1],e[0],1.44,-.15,1,.7,1); });
      /* Waffeln im Ständer */
      box(g,.5,.08,.2,METALL2,.75,1.5,.3); [0,1,2,3].forEach(i=>{ const w=kegel(g,.07,.26,WAFFEL,.57+i*.12,1.48,.3); w.rotation.x=Math.PI; });
      /* große Eistüte auf dem Dach */
      walze(g,.04,.4,METALL,0,3.1,.1); const t2=kegel(g,.26,.7,WAFFEL,0,3.5,.1); t2.rotation.x=Math.PI; ball(g,.3,0xf4a0c0,0,3.92,.1); ball(g,.24,0x8a5a3a,0,4.25,.1); ball(g,.07,ROT,0,4.52,.1);
      verschmelze(g);
      JZ.person(k,g,0,-.95,0,{ farbe:WEISS, hose:0x3a4a6a, haar:0x3a2a1a, kappe:0xf28aa8, phase:3 }); } },
  { x:14.8, z:5.5, dreh:-.93, steh:[13.0,7.0], kasten:[1.8,1.8], treffer:[1.9,2.4,1.6], baue(g,k){ /* 5 Strandkorb: Korbgeflecht, blau-weiß gestreifte Polster, oben sitzt der Kuckuck */
      const kt=korbBild(); kt.wrapS=kt.wrapT=THREE.RepeatWrapping; kt.repeat.set(3,3); const K=new THREE.MeshLambertMaterial({map:kt});
      const kk=(w,h,d,x,y,z)=>{ const m=new THREE.Mesh(GEO.box,K); m.scale.set(w,h,d); m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; g.add(m); return m; };
      kk(1.6,.55,1.1,0,.28,0); kk(1.6,1.35,.16,0,1.2,-.48); [-1,1].forEach(v=>kk(.14,1.3,1.05,v*.8,1.15,0));
      /* Haube aus Korbgeflecht: halbe Walze, oben rund */
      const dach=new THREE.Mesh(new THREE.CylinderGeometry(.86,.86,1.62,16,1,false,0,Math.PI),K); dach.rotation.z=Math.PI/2; dach.scale.set(.5,1,.72); dach.position.set(0,1.84,-.08); dach.castShadow=dach.receiveShadow=true; g.add(dach);
      box(g,1.72,.14,.1,BLAU,0,1.8,.56); [-1,1].forEach(v=>box(g,.1,1.4,.1,BLAU,v*.84,1.12,.53)); box(g,1.72,.1,.1,BLAU,0,.57,.56);
      for(let i=0;i<5;i++){ const x=-.56+i*.28; box(g,.28,.12,.85,i%2?WEISS:BLAU,x,.62,.05); box(g,.28,1.0,.06,i%2?WEISS:BLAU,x,1.17,-.38); }
      [-1,1].forEach(v=>box(g,.55,.06,.45,HELLHOLZ,v*.4,.26,.72));
      const kv=JZ.kuckuck(g,.1,2.27,-.05,-.64); kv.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(kv.g);
      k.anim.push(t=>{ kv.g.rotation.y=-.64+Math.sin(t*.6)*.45; const f=Math.max(0,Math.sin(t*1.3))>.97?Math.sin(t*30)*.6:0; kv.fluegel[0].rotation.x=-f; kv.fluegel[1].rotation.x=f; }); } },
  { x:7.5, z:7.0, steh:[7.5,9.0], kasten:[.6,.5], treffer:[1.1,3.2,.6], baue(g){ /* 6 Thermometer: großes Brett mit Skala auf einem Pfosten, die rote Säule steht sehr hoch */
      box(g,.2,1.0,.2,HOLZ2,0,.5,0); box(g,.9,2.35,.1,HOLZ,0,1.95,0); ball(g,.3,SAND2,0,.02,0,1,.25,1);
      JZ.tafel(g,thermoBild(),.74,2.2,0,1.95,.06);
      const d1=box(g,1.05,.08,.34,0xd83a2a,0,3.2,.05); d1.rotation.x=.2;
      ball(g,.12,mat(0xe8302a,{emissive:0x501010}),-.06,1.0,.1); } },
  { x:4.5, z:-9.6, steh:[4.5,-7.6], kasten:[1.4,1.4], treffer:[1.4,2.2,1.4], baue(g){ /* 7 Fernrohr: türkises Münzfernrohr auf einer Säule, schaut aufs Meer hinaus; davor eine Trittstufe */
      box(g,1.4,.14,1.4,0xa88a64,0,.07,0); for(let i=0;i<4;i++) box(g,1.42,.02,.03,HOLZ3,0,.145,-.52+i*.35);
      rohr(g,.12,.2,1.15,TUERKIS,0,.72,0,12); walze(g,.3,.08,TUERKIS,0,.18,0);
      const h=gruppe(g,0,1.45,0); h.rotation.x=.1;
      box(h,.62,.36,.46,TUERKIS,0,0,0); ball(h,.31,TUERKIS,0,.12,0,1,.5,.75);
      [-1,1].forEach(v=>{ const r=walze(h,.11,.34,TUERKIS,v*.16,0,-.36); r.rotation.x=Math.PI/2; const l=walze(h,.085,.02,0x1e3a5a,v*.16,0,-.54); l.rotation.x=Math.PI/2;
        const a=walze(h,.055,.14,SCHWARZ,v*.13,.05,.29); a.rotation.x=Math.PI/2; });
      box(h,.5,.07,.16,SCHWARZ,0,.16,.3);
      box(g,.16,.24,.14,GELB,.32,1.05,0); box(g,.02,.1,.05,SCHWARZ,.405,1.1,0);
      box(g,.7,.2,.4,0xa88a64,0,.24,.5); } },
  { x:.5, z:-6.0, steh:[.5,-4.0], kasten:[2.2,.4], treffer:[2.4,2.8,.4], baue(g){ /* 8 Sonnenschutz-Tafel: Bildtafel mit Sonne, Hut, Creme und Schatten auf zwei Pfosten */
      [-1.02,1.02].forEach(x=>box(g,.14,2.5,.14,HOLZ2,x,1.25,0));
      box(g,2.24,1.62,.08,HOLZ,0,1.62,0);
      JZ.tafel(g,schutzBild(),2.04,1.46,0,1.62,.05);
      const d1=box(g,2.5,.08,.4,0x2a7ad0,0,2.58,.05); d1.rotation.x=.2; } },
  { x:15.6, z:-3.5, dreh:-Math.PI/2, steh:[13.6,-3.5], kasten:[1.0,2.8], treffer:[2.8,2.7,1.1], baue(g){ /* 9 Surfbretter: drei bunte Bretter mit Streifen in einem Holzständer */
      box(g,2.6,.14,.6,HOLZ,0,.07,0); [-1.25,1.25].forEach(x=>{ box(g,.12,1.7,.12,HOLZ2,x,.85,-.32); strich(g,[x,.1,.3],[x,1.5,-.3],.05,HOLZ2); });
      box(g,2.62,.12,.12,HOLZ2,0,1.6,-.32); box(g,2.62,.1,.1,HOLZ2,0,.35,.26);
      [[-.8,GELB,BLAU],[0,TUERKIS,WEISS],[.8,0xf2603a,WEISS]].forEach(e=>{ const b=gruppe(g,e[0],1.25,-.02); b.rotation.x=-.12; ball(b,1,e[1],0,0,0,.3,1.22,.05); box(b,.07,2.0,.1,e[2],0,0,0); ball(b,.08,e[2],0,-1.0,-.08,.3,1,1); }); } },
  { x:11.0, z:-9.2, steh:[11.0,-7.2], kasten:[6.4,.5], treffer:[6.4,2.8,.6], baue(g,k){ /* 10 Volleyballnetz: Netz zwischen zwei blau-weißen Pfosten, der Ball liegt daneben */
      [-3.1,3.1].forEach(x=>{ walze(g,.07,2.7,WEISS,x,1.35,0); for(let j=0;j<4;j++) walze(g,.075,.2,BLAU,x,.4+j*.6,0); ball(g,.08,BLAU,x,2.72,0); ball(g,.25,SAND2,x,.02,0,1,.25,1);
        strich(g,[x,2.6,0],[x+(x>0?.8:-.8),0,0],.012,0xd8d8d8); });
      const n=new THREE.Mesh(new THREE.PlaneGeometry(6.1,.85),new THREE.MeshLambertMaterial({map:netzBild(),transparent:true,alphaTest:.3,side:THREE.DoubleSide})); n.position.set(0,2.05,0); g.add(n);
      box(g,6.12,.08,.03,WEISS,0,2.5,0); box(g,6.12,.05,.03,WEISS,0,1.62,0);
      [-3.02,3.02].forEach(x=>{ walze(g,.015,.9,ROT,x,2.9,0); ball(g,.03,WEISS,x,3.36,0); });
      ball(g,.22,GELB,2.7,.22,1.0); [[BLAU,0],[BLAU,1.57]].forEach(e=>{ const r=ring(g,.22,.035,e[0],2.7,.22,1.0); r.rotation.y=e[1]; });
      k.kreis(13.7,-8.2,.25); } }
];

return { titel:'Der Sommerstrand', breite:B, tiefe:T, himmel:0x7cc0f0, baue, gegenstaende, verstecke };
})();

/* Raum 3: Der Herbstacker (2D-Raum 3, tuerX 1000, Tür-Art Laub). Draußen an einem goldenen Herbstnachmittag mit warmem, tiefem Licht:
   ein Acker mit gepflügten Furchen (links hinten, der Kastanienbaum steht daneben auf der Wiese) und ein abgeerntetes Stoppelfeld (rechts hinten), Wiesenränder mit bunten Blättern,
   Bäume in Rot, Orange und Gelb, fallende Blätter, ringsum ein Holzzaun, hinter dem Zaun Felder, eine rote Scheune, Strohrollen,
   ein bunter Herbstwald, goldene Hügel und ein warmer Himmel mit ein paar Wolken. Ein Feldweg führt von vorn zum Tor und dahinter weiter.
   Gegenstände 1 bis 8 wie im 2D-Szenario (Kürbisgruppe, Vogelscheuche, Drachen am Zaun, Laubhaufen, Apfelkorb, Zugvögel-Tafel, Pilze,
   Erntekranz-Ständer), 9 Traktor mit Anhänger und 10 Kastanienbaum sind neu.
   Ausgang: das Laubhaufen-Tor hinten rechts der Mitte (x = 4.5): ein Holztor im Zaun, davor ein großer, hoher Laubhaufen mit schräg
   steckenden Brettern. Das Zahlenschloss hängt an einem hellen Brett vorn rechts am Haufen. Beim Öffnen wirbelt ein Windstoß die Blätter weg,
   die Bretter klappen zur Seite, das Tor schwingt nach hinten auf, dahinter geht der Feldweg weiter.
   Leben: Wildgänse fliegen im Keil über den Himmel, ein Eichhörnchen klettert am Kastanienbaum, ein Igel trippelt, Krähen hüpfen auf dem Acker
   und kreisen, eine Bäuerin geht über die Wiese, ein Bauer steht am Traktor, Kinder sammeln Kastanien und Blätter, hinter dem Zaun lässt ein
   Kind einen Drachen hoch am Himmel steigen, Blätter fallen, Kastanien plumpsen herab, der Kuckuck sitzt auf dem Zaun, Wolken ziehen. */
RAEUME3D.jahreszeiten[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, RINDE, STEIN, STEIN2, ROT, GRUEN, BLAU, DUNKELBLAU, GELB, ORANGE, WEISS, SCHWARZ, GOLD, DUNKEL,
  ROSA, LILA, STROH, KUERBIS, LAUBROT, LAUBORANGE, LAUBGELB, EISEN } = JZ;
const B=36, T=27;
const AX=4.5, AZ=-12.35;          /* Mitte des großen Laubhaufens vor dem Tor */
const FZ=-13.5;                   /* Linie des hinteren Zauns */
const ZAUN=0x9a7650, ZAUN2=0x7a5a3a, KRAEHE=0x24242c, KRAEHE2=0x34343e, KORB=0xc89a50, KORB2=0x8a6228, SCHEUNE=0xa83a2a,
  BRAUNLAUB=0xa8642a, HERBSTGRUEN=0x8a8a36, KASTANIE=0x6a2e12, SCHALE=0xa8b448, APFELGRUEN=0x9ac83a, GANS=0x8a7a6a, GANS2=0x6a5c4e;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };
function dreieck(par,a,b,c,farbe){
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]],3)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,mat(farbe,{side:THREE.DoubleSide})); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* Abstand eines Punkts zu einem Linienzug */
function wegAbstand(P,x,z){ let d=99; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], dx=b[0]-a[0], dz=b[1]-a[1], l=dx*dx+dz*dz, u=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l)); d=Math.min(d,Math.hypot(x-a[0]-u*dx,z-a[1]-u*dz)); } return d; }
/* Feldweg: von vorn über die Wiese zum Tor und dahinter weiter */
const WEG=[[1.2,16],[1.5,9],[2.6,3],[3.9,-3.5],[4.5,-9],[4.5,-14],[4.7,-30],[4.0,-52]];
const imAcker=(x,z)=>x>-10.2&&x<1.4&&z>-13.4&&z<-2.4;
const imStoppel=(x,z)=>x>6.6&&x<11.8&&z>-13.4&&z<-6.6;

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#4a7ac8'],[.28,'#86a8dc'],[.42,'#e8c8a0'],[.5,'#f8d898'],[.53,'#f0c080'],[1,'#e8b878']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
/* Zugvögel-Tafel: oben kühle Wolken, ein Herbstbaum, Vögel im Keil, ein dicker Pfeil nach unten (Süden) zur warmen Sonne; ohne Schrift */
function zugBild(){
  return bild(512,384,(g)=>{
    const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#9ab4cc'); v.addColorStop(.55,'#cfe4f0'); v.addColorStop(1,'#f8e2a8'); g.fillStyle=v; g.fillRect(0,0,512,384);
    /* Wolken oben */
    g.fillStyle='#e8eef4'; [[300,46,34],[338,40,28],[370,50,24],[440,62,26],[468,56,20]].forEach(c=>{ g.beginPath(); g.arc(c[0],c[1],c[2],0,7); g.fill(); });
    /* Herbstbaum links oben */
    g.fillStyle='#6a4428'; g.fillRect(222,84,14,70);
    [['#d8602a',229,70,34],['#e8a020',206,88,24],['#c0402a',252,86,24],['#e8a020',230,52,20]].forEach(c=>{ g.fillStyle=c[0]; g.beginPath(); g.arc(c[1],c[2],c[3],0,7); g.fill(); });
    g.fillStyle='#8a9a48'; g.fillRect(160,150,140,10);
    /* dicker Pfeil nach unten */
    g.fillStyle='#d83a2a'; g.fillRect(84,40,46,220); g.beginPath(); g.moveTo(46,252); g.lineTo(168,252); g.lineTo(107,340); g.closePath(); g.fill();
    g.strokeStyle='#8a1a10'; g.lineWidth=5; g.strokeRect(84,40,46,212);
    /* Sonne unten rechts mit Strahlen */
    g.strokeStyle='#f0a020'; g.lineWidth=9; for(let i=0;i<12;i++){ const a=i*Math.PI/6; g.beginPath(); g.moveTo(420+Math.cos(a)*58,322+Math.sin(a)*58); g.lineTo(420+Math.cos(a)*84,322+Math.sin(a)*84); g.stroke(); }
    g.fillStyle='#f8c830'; g.beginPath(); g.arc(420,322,48,0,7); g.fill(); g.fillStyle='#ffe478'; g.beginPath(); g.arc(408,310,20,0,7); g.fill();
    /* Vögel im Keil, die Spitze zeigt nach unten zur Sonne */
    g.strokeStyle='#2a2a34'; g.lineWidth=7; g.lineCap='round';
    [[360,250],[332,220],[388,220],[304,190],[416,190],[276,160],[444,160]].forEach(p=>{ g.beginPath(); g.moveTo(p[0]-20,p[1]-8); g.quadraticCurveTo(p[0]-10,p[1]-18,p[0],p[1]); g.quadraticCurveTo(p[0]+10,p[1]-18,p[0]+20,p[1]-8); g.stroke(); });
  });
}

/* ---------- Bauteile ---------- */
/* Herbstbaum, Fuß bei y=0, Höhe etwa h, F = drei Laubfarben */
function herbstbaum(par,x,z,h,F){
  const g=gruppe(par,x,0,z); rohr(g,h*.05,h*.08,h*.56,RINDE,0,h*.28,0,8);
  [-1,1].forEach(s=>strich(g,[0,h*.4,0],[s*h*.2,h*.6,s*h*.05],h*.028,RINDE));
  [[0,.78,0,.24,0],[-.2,.66,.05,.18,1],[.21,.68,-.04,.19,2],[.04,.64,.18,.16,1],[-.04,.9,-.04,.15,2],[.1,.74,-.18,.15,0]].forEach(e=>ball(g,h*e[3],F[e[4]],h*e[0],h*e[1],h*e[2],1,.88,1));
  return g;
}
/* Kürbis mit Rippen, Fuß bei y, Radius r */
function kuerbis(par,x,y,z,r,farbe,dunkel){
  ball(par,r,farbe,x,y+r*.62,z,1,.62,1);
  for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(par,r*.52,i%2?farbe:dunkel,x+Math.cos(a)*r*.5,y+r*.62,z+Math.sin(a)*r*.5,1,1.15,1); }
  walze(par,Math.max(.035,r*.09),r*.32,0x6a6a2a,x,y+r*1.32,z);
}
/* Busch mit Hagebutten (Deko) */
function hagebuttenbusch(par,x,z,r){
  const g=gruppe(par,x,0,z);
  ball(g,r,0x6a7a30,0,r*.62,0,1.1,.8,1); ball(g,r*.7,0x8a7a2a,-r*.75,r*.45,r*.2,1,.8,1); ball(g,r*.66,0xa0602a,r*.78,r*.42,-r*.1,1,.8,1);
  for(let i=0;i<14;i++){ const a=i*2.4, h=.35+(i%4)*.18; ball(g,.07,0xd02a1a,Math.cos(a)*r*.95,r*h*1.6,Math.sin(a)*r*.8,1,1.2,1); }
  return g;
}
/* Krähe, schaut nach +x. flieg: Flügel ausgebreitet. Rückgabe { o, kopf, fl } */
function kraehe(par,flieg){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,.2,KRAEHE,0,.32,0,1.4,.85,.85); kegel(r,.045,.17,0x4a4a52,.44,.43,0).rotation.z=-Math.PI/2;
  const sw=box(r,.32,.04,.16,KRAEHE,-.36,.3,0); sw.rotation.z=.25;
  if(!flieg) [-1,1].forEach(v=>{ walze(r,.018,.2,0x3a3a40,.02,.1,v*.07); box(r,.12,.02,.06,0x3a3a40,.06,.01,v*.07); });
  verschmelze(r);
  const kopf=lebt(o,.26,.44,0); ball(kopf,.13,KRAEHE,0,0,0); [-1,1].forEach(v=>ball(kopf,.022,0x9a9aa4,.08,.04,v*.09)); verschmelze(kopf);
  const fl=[-1,1].map(v=>{ const f=lebt(o,-.02,.4,v*.12); if(flieg) ball(f,.3,KRAEHE2,0,0,v*.3,.8,.08,1.15); else ball(f,.17,KRAEHE2,-.06,0,v*.04,1.5,.4,.35); verschmelze(f); return f; });
  return { o, kopf, fl };
}
/* Wildgans, fliegt nach +x. Rückgabe { o, fl } */
function gans(par){
  const o=lebt(par,0,0,0), r=gruppe(o,0,0,0);
  ball(r,.3,GANS,0,0,0,1.6,.7,.8); ball(r,.2,0xd8d0c0,-.05,-.08,0,1.6,.6,.8);
  strich(r,[.36,.04,0],[.78,.16,0],.065,SCHWARZ); ball(r,.11,SCHWARZ,.84,.18,0,1.3,.9,.9); ball(r,.06,WEISS,.82,.16,0,1,.8,1.6); kegel(r,.04,.14,SCHWARZ,.98,.17,0).rotation.z=-Math.PI/2;
  box(r,.24,.06,.18,GANS2,-.5,.02,0);
  verschmelze(r);
  const fl=[-1,1].map(v=>{ const f=lebt(o,0,.08,v*.16); ball(f,.36,GANS2,0,0,v*.4,.75,.07,1.2); verschmelze(f); return f; });
  return { o, fl };
}
/* Mensch, der einen Weg entlang läuft (laeufer dreht nach +x, die Figur schaut nach +z, darum innen um 90 Grad gedreht) */
function geher(k,o,weg,tempo,start,kind){
  const h=lebt(k.scene,0,0,0), f=kind?JZ.kind(k,h,0,0,Math.PI/2,o):JZ.person(k,h,0,0,Math.PI/2,o);
  laeufer(k,h,weg,tempo,start,kind?9:5);
  const p=start||0; k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*5+p)*.4; f.rumpf.rotation.z=Math.sin(t*5+p)*.03; });
  return f;
}

/* ---------- Himmel, Boden, Felder, Umgebung ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  /* tief stehende, warme Nachmittagssonne hinten links */
  schein(sc,'rgba(255,214,140,.95)',-38,13,-72,30); schein(sc,'rgba(255,246,210,1)',-38,13,-72,9);
  /* ziehende Wolken, warm angehaucht */
  [[-34,30,-60,1],[12,34,-66,.9],[44,27,-40,.8],[-58,29,-24,1.1],[26,31,26,.9]].forEach((e,i)=>{ const w=lebt(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.4);
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(i%2?0xfff2e0:0xffe8d0),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+((t*.3+i*17)%100)-50; }); });
  /* goldene Hügel in der Ferne */
  const H=[]; for(let i=0;i<30;i++){ const a=i/30*6.283+zufall()*.1, r=62+zufall()*14, s=12+zufall()*10; H.push([Math.cos(a)*r,-s*.35,Math.sin(a)*r-4,s*1.4,s*.75,s,[0xb8a050,0x9a8a40,0xc89a48,0x8a7a3a,0xa8783a][i%5]]); }
  JZ.viele(sc,GEO.sph,H);
  /* bunter Herbstwald ringsum (Kronen als Instanzen) */
  const W=[]; for(let i=0;i<96;i++){ const a=i/96*6.283+zufall()*.05, r=36+zufall()*10, s=2.4+zufall()*2.2; W.push([Math.cos(a)*r,s*.75,Math.sin(a)*r-4,s*1.1,s,s*1.1,[LAUBROT,LAUBORANGE,LAUBGELB,0x7a8a3a,0xb05a28,0xd89a30][i%6]]); }
  JZ.viele(sc,GEO.sph,W);
  /* Felder hinter dem Zaun: links gepflügt, rechts Stoppeln; im Raum Acker und Stoppelfeld */
  const flaeche=(farbe,punkte,w,t,x,z,y,wdh)=>{ const tex=JZ.kornBild(farbe,punkte); tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(w/wdh,t/wdh);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; sc.add(m); };
  const ERDE=['rgba(150,104,62,.5)','rgba(48,28,14,.45)','rgba(110,76,44,.4)'], STOPPEL=['rgba(240,210,120,.6)','rgba(150,110,50,.4)','rgba(220,180,90,.5)'];
  flaeche('#3e2614',ERDE,11.6,11,-4.4,-7.9,.006,4);
  flaeche('#4a2e18',ERDE,40,34,-21,-31,.004,6);
  flaeche('#c09848',STOPPEL,5.4,6.9,9.2,-10.0,.006,4);
  flaeche('#c09848',STOPPEL,38,34,27,-31,.004,6);
  /* Furchen: gepflügte Erdwälle aus vielen kurzen, unregelmäßigen Erdklumpen, dazwischen dunkle Rinnen; dazu Erdbrocken */
  const F=[], EF=[0x6a4426,0x5c3a20,0x76502c,0x553419,0x6e4a2a];
  for(let i=0;i<17;i++){ const x0=-9.85+i*.68; for(let z=-13.05;z<-2.7;z+=.42){ const j=zufall();
    F.push([x0+(j-.5)*.08,.04,z+(zufall()-.5)*.1,.22+j*.05,.1+zufall()*.06,.4+zufall()*.12,EF[Math.floor(zufall()*5)],zufall()*.3,0,0]); } }
  for(let i=0;i<190;i++){ const x=-10.0+zufall()*11.2, z=-13.2+zufall()*10.6, r=.05+zufall()*.08; F.push([x,r*.4,z,r*1.2,r*.8,r,EF[i%5]]); }
  for(let x=-40;x<-1;x+=.9) for(let z=-47;z<-15;z+=1.4) F.push([x+(zufall()-.5)*.1,.03,z,.3,.13+zufall()*.06,.85,EF[Math.floor(zufall()*5)]]);
  const KL=new THREE.SphereGeometry(1,8,5);   /* grobe Kugel für die vielen Erdklumpen (spart Dreiecke) */
  JZ.viele(sc,KL,F);
  /* Ackerrand: niedriger Erdwall mit Grasbüscheln */
  const R=[]; for(let x=-10.1;x<1.4;x+=.55){ R.push([x,.03,-2.45,.34,.12,.24,0x5a3a20]); }
  for(let z=-13.2;z<-2.4;z+=.55){ R.push([1.4,.03,z,.24,.12,.34,0x5a3a20]); R.push([-10.25,.03,z,.24,.12,.34,0x5a3a20]); }
  JZ.viele(sc,KL,R);
  /* Stoppeln in Reihen */
  const S=[]; for(let z=-13.1;z<-6.9;z+=.55) for(let x=6.9;x<11.6;x+=.3) S.push([x+(zufall()-.5)*.08,.09,z+(zufall()-.5)*.08,.035,.18,.035,(Math.round(x*10)%3)?0xd8b860:0xc0a048]);
  for(let z=-15;z>-47;z-=1.1) S.push([27,.03,z,22,.05,.12,0xa8843a]);
  JZ.viele(sc,GEO.cone,S.filter(e=>e[3]<1)); JZ.viele(sc,GEO.box,S.filter(e=>e[3]>=1));
  /* Feldweg (hell, in der Mitte ein Grasstreifen) */
  const P=[]; for(let i=0;i<WEG.length-1;i++){ const a=WEG[i], b=WEG[i+1], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz), w=Math.atan2(dx,dz);
    P.push([(a[0]+b[0])/2,.012,(a[1]+b[1])/2,2.1,.02,l+.4,0xc4a474,w]); P.push([(a[0]+b[0])/2,.018,(a[1]+b[1])/2,.36,.02,l+.2,0x8a8a40,w]); }
  JZ.viele(sc,GEO.box,P);
  /* bunte Blätter am Boden (vor allem im Raum, unter den Bäumen dichter) */
  const L=[], LF=[LAUBROT,LAUBORANGE,LAUBGELB,BRAUNLAUB,0xd85a20,LAUBGELB];
  for(let i=0;i<620;i++){ let x, z; if(i<420){ x=-17.8+zufall()*35.6; z=-13.2+zufall()*27; } else if(i<520){ const a=zufall()*6.3, r=zufall()*4; x=-13+Math.cos(a)*r; z=-10+Math.sin(a)*r; } else { x=-22+zufall()*44; z=-13.6-zufall()*6; }
    if(imAcker(x,z)&&i%3) continue; L.push([x,.016+(i%3)*.002,z,.17+zufall()*.08,.012,.12+zufall()*.05,LF[i%LF.length],zufall()*6.3,(zufall()-.5)*.3,(zufall()-.5)*.3]); }
  JZ.viele(sc,GEO.box,L);
  /* Grasbüschel und späte Blumen (Astern) auf der Wiese */
  const G=[], BL=[];
  for(let i=0;i<520;i++){ const x=-17.8+zufall()*35.6, z=-13.2+zufall()*28; if(imAcker(x,z)||imStoppel(x,z)||wegAbstand(WEG,x,z)<1.2) continue;
    G.push([x,.1,z,.05,.2+zufall()*.12,.05,[HERBSTGRUEN,0xa8a048,0x6a8a38,0xc0a858][i%4],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); }
  for(let i=0;i<70;i++){ const x=-17.6+zufall()*35.2, z=-12.8+zufall()*26; if(imAcker(x,z)||imStoppel(x,z)||wegAbstand(WEG,x,z)<1.3) continue; BL.push([x,.2,z,.07,.05,.07,[0x9a6ad0,0xb88ae0,GELB,WEISS][i%4]]); G.push([x,.1,z,.015,.2,.015,0x6a7a30]); }
  /* vorn dichtere, höhere Grasbüschel */
  for(let i=0;i<90;i++){ const cx=-17+zufall()*34, cz=4+zufall()*9.6; if(wegAbstand(WEG,cx,cz)<1.4) continue;
    for(let j=0;j<4;j++) G.push([cx+(zufall()-.5)*.3,.16,cz+(zufall()-.5)*.3,.05,.32+zufall()*.18,.05,[HERBSTGRUEN,0xa8a048,0xc0a858][j%3],0,(zufall()-.5)*.6,(zufall()-.5)*.6]); }
  JZ.viele(sc,GEO.cone,G); JZ.viele(sc,GEO.sph,BL);
}

/* ---------- Hintergrund: Scheune, Strohrollen, Bäume hinter dem Zaun ---------- */
function hintergrund(k,sc,W){
  const bg=gruppe(sc,0,0,0);
  /* rote Scheune hinten links, Giebel zum Acker, oben eine Heuluke mit Stroh */
  { const g=gruppe(bg,-12,0,-25), b=8, h=4.6, t=10;
    box(g,b,h,t,SCHEUNE,0,h/2,0); [-1,1].forEach(v=>box(g,.25,h,.25,WEISS,v*b/2,h/2,t/2)); box(g,b+.2,.25,.25,WEISS,0,h,t/2);
    const s=b*.42, w=Math.atan2(s,b/2), l=Math.hypot(s,b/2);
    for(let i=0;i<6;i++){ const u=(i+.5)/6; box(g,b*(1-u),s/6+.02,t-.1,SCHEUNE,0,h+u*s,0); }
    [-1,1].forEach(v=>{ box(g,l+.4,.2,t+.6,0x5a4a44,v*b/4,h+s/2+.1,0).rotation.z=-v*w; });
    box(g,1.6,1.3,.1,HOLZ3,0,h+.9,t/2+.02); box(g,1.8,.12,.14,WEISS,0,h+1.6,t/2+.04); ball(g,.7,STROH,0,h+.6,t/2+.1,1.1,.6,.4);
    [-2.4,2.4].forEach(x=>{ box(g,1.0,1.0,.1,0x3a2a24,x,2.6,t/2+.02); box(g,1.2,.1,.14,WEISS,x,2.05,t/2+.04); box(g,1.2,.1,.14,WEISS,x,3.15,t/2+.04); });
    for(let i=0;i<7;i++) box(g,.06,h-.4,.05,0x8a2a1e,-3.4+i*1.13,h/2,t/2+.03); }
  /* Strohrollen auf dem Stoppelfeld */
  [[15,-21],[21,-26],[13,-30],[26,-19.5],[19,-34]].forEach((e,i)=>{ const g=gruppe(bg,e[0],0,e[1]); g.rotation.y=i*.7; const w=walze(g,.85,1.3,STROH,0,.85,0); w.rotation.x=Math.PI/2;
    [-1,1].forEach(v=>{ const s=walze(g,.75,.02,0xe8cc78,0,.85,v*.66); s.rotation.x=Math.PI/2; }); });
  /* Bäume hinter dem hinteren Zaun (nicht auf dem Weg) */
  [[-17,-17,7.5,0],[-5,-17.5,6.5,1],[-1,-21,5.5,2],[14.5,-17,7,1],[20,-15.5,6.5,0],[-24,-20,7,2],[10,-24,6,0]].forEach(e=>herbstbaum(bg,e[0],e[1],e[2],[[LAUBROT,LAUBORANGE,0xa83a22],[LAUBGELB,LAUBORANGE,0xd8a030],[LAUBORANGE,LAUBGELB,LAUBROT]][e[3]]));
  /* Hecken mit Herbstlaub am Feldrand */
  for(let x=-26;x<0;x+=2.2) ball(bg,1.1,[0x8a7a2a,0xa0602a,0x7a6a28][Math.round(x)%3===0?0:Math.round(x)%2?1:2],x,.7,-15.6,1.1,.7,.8);
  for(let x=9;x<30;x+=2.2) ball(bg,1.1,[0x8a7a2a,0xa0602a,0x7a6a28][Math.round(x)%3],x,.7,-15.6,1.1,.7,.8);
  JZ.sparsam(bg);
  /* Bäume links und rechts außerhalb des Zauns (blenden mit dem Zaun aus, wenn die Kamera dort steht) */
  const links=W.links, rechts=W.rechts;
  [[-8,7],[0,6.5],[7,7.5],[-14,6]].forEach((e,i)=>herbstbaum(links,-21.5+(i%2)*.8,e[0],e[1],[[LAUBORANGE,LAUBGELB,LAUBROT],[LAUBROT,LAUBORANGE,0xa83a22]][i%2]));
  [[-10,7],[1,6.5],[9,7],[-1,5.5]].forEach((e,i)=>herbstbaum(rechts,21.5-(i%2)*.8,e[0],e[1],[[LAUBGELB,LAUBORANGE,0xd8a030],[LAUBORANGE,LAUBROT,LAUBGELB]][i%2]));
}

/* ---------- Zaun (hinten mit Lücke für das Tor, links, rechts) ---------- */
function zaun(k,W){
  const hinten=W.hinten, links=W.links, rechts=W.rechts;
  const pfosten=(par,x,z)=>{ box(par,.18,1.45,.18,ZAUN2,x,.72,z); box(par,.24,.06,.24,ZAUN2,x,1.47,z); };
  for(let x=-18;x<=0.1;x+=2) pfosten(hinten,x,FZ); for(let x=8;x<=18.1;x+=2) pfosten(hinten,x,FZ);
  [[-18,2.75],[6.25,18]].forEach(e=>[.55,1.1].forEach(y=>box(hinten,e[1]-e[0],.14,.08,ZAUN,(e[0]+e[1])/2,y,FZ+.1)));
  [[links,-18],[rechts,18]].forEach(e=>{ for(let z=-13.5;z<=13.6;z+=2.25) pfosten(e[0],e[1],z); [.55,1.1].forEach(y=>box(e[0],.08,.14,27,ZAUN,e[1]-Math.sign(e[1])*.1,y,0)); });
  /* Schatten auf dem Zaun: ein paar Blätter hängen an den Latten */
  const L=[]; for(let i=0;i<40;i++){ const x=-17.5+zufall()*35; if(x>2.5&&x<6.5) continue; L.push([x,.58+(i%2)*.55,FZ+.16,.16,.12,.01,[LAUBROT,LAUBORANGE,LAUBGELB][i%3],0,0,zufall()*3]); }
  JZ.viele(hinten,GEO.box,L);
  [hinten,links,rechts].forEach(JZ.sparsam);
}

/* ---------- Ausgang: Laubhaufen-Tor ---------- */
function baueTuer(k,sc){
  /* feste Teile: Torpfosten und Querbalken */
  const fest=gruppe(sc,0,0,0);
  [2.75,6.25].forEach(x=>{ box(fest,.32,2.7,.32,ZAUN2,x,1.35,FZ); box(fest,.42,.1,.42,HOLZ3,x,2.72,FZ); });
  box(fest,3.9,.24,.26,ZAUN2,AX,2.55,FZ); box(fest,3.6,.06,.3,HOLZ3,AX,2.41,FZ);
  verschmelze(fest);
  /* zwei Torflügel, Scharniere an den Pfosten; sie schwingen nach hinten auf */
  const fluegel=[[2.9,1],[6.1,-1]].map(e=>{ const g=lebt(sc,e[0],0,FZ-.05), v=e[1], L=1.6;
    [.45,1.45].forEach(y=>box(g,L,.14,.08,HOLZ,v*L/2,y,0));
    for(let i=0;i<4;i++) box(g,.34,1.5,.06,i%2?HOLZ:HELLHOLZ,v*(.22+i*.39),.95,-.04);
    strich(g,[v*.1,.5,.05],[v*1.5,1.4,.05],.05,HOLZ2); verschmelze(g); return g; });
  /* großer Laubhaufen aus Kugeln (Instanzen, damit jede Kugel beim Windstoß einzeln wegfliegen kann) */
  const PF=[LAUBROT,LAUBORANGE,LAUBGELB,BRAUNLAUB,0xd85a20,0xc8902a], KU=[], KUL=[];
  for(let i=0;i<40;i++){ const a=i*2.39996, u=Math.sqrt((i+.5)/40), x=Math.cos(a)*u*1.9, z=Math.sin(a)*u*.95, y=.22+(1-u*u)*1.5, s=.66-.24*u;
    KU.push([x,y,z,s*1.15,s*.85,s,a]); KUL.push([AX+x,y,AZ+z,s*1.15,s*.85,s,PF[i%6]]); }
  const haufen=JZ.viele(sc,GEO.sph,KUL);
  /* einzelne flache Blätter auf dem Haufen */
  const BT=[], BTL=[];
  for(let i=0;i<80;i++){ const a=i*2.39996+.7, u=Math.min(1,Math.sqrt((i+.5)/80)*1.04), x=Math.cos(a)*u*2.0, z=Math.sin(a)*u*1.05, y=.2+(1-u*u)*1.5+(.66-.24*u)*.78, d=zufall()*6.3;
    BT.push([x,y,z,d]); BTL.push([AX+x,y,AZ+z,.22,.014,.15,PF[(i+2)%6],d,(zufall()-.5)*.6,(zufall()-.5)*.6]); }
  const blaetter=JZ.viele(sc,GEO.box,BTL);
  /* Bretter stecken schräg im Haufen; Fuß im Laub, sie klappen beim Öffnen zur Seite */
  const BR=[[AX-1.15,AZ-.05,.42,0,-1,HOLZ],[AX+.1,AZ-.5,-.14,-.22,-1,HOLZ2],[AX+1.75,AZ-.1,-.5,.1,1,HELLHOLZ]].map(e=>{ const g=lebt(sc,e[0],.15,e[1]); g.rotation.set(e[3],0,e[2]);
    box(g,.34,2.7,.08,e[5],0,1.35,0); [.5,2.2].forEach(y=>{ box(g,.05,.05,.1,EISEN,-.08,y,.02); box(g,.05,.05,.1,EISEN,.08,y,.02); }); verschmelze(g); return { g, e }; });
  /* helles Brett vorn rechts mit dem Zahlenschloss */
  const sb=lebt(sc,AX+1.0,0,AZ+1.0); sb.rotation.x=-.12;
  box(sb,1.0,2.15,.1,0xe8c890,0,1.08,0); [.55,1.75].forEach(y=>box(sb,1.1,.14,.12,HOLZ2,0,y,.03));
  [[-.4,.55],[.4,.55],[-.4,1.75],[.4,1.75]].forEach(e=>box(sb,.06,.06,.06,EISEN,e[0],e[1],.1));
  const zs=JZ.zahlenschloss(sb,0,1.2,.12); zs.scale.setScalar(1.1); box(zs,1.1,.86,.08,0xfff6e0,0,0,-.1);
  verschmelze(sb);
  k.kasten(AX,-12.35,4.4,2.3);
  const o=new THREE.Object3D();
  let warAuf=false;
  return ausgang(k,{ name:'Laubhaufen-Tor', einfach:'Laub-Tor', steh:[AX,-10.3], durch:[AX,-19.5], losNach:1.6, warte:.2, blick:{ pitch:.45, zoom:.95 },
    treffer:{x:AX,y:1.4,z:AZ+.1,b:4.4,h:2.9,t:2.2}, schildOben:[AX,3.6,AZ+.4], glanz:[AX+1.0,1.25,AZ+1.4],
    bewege:(auf,t)=>{
      if(auf<.002 && !warAuf) return; warAuf=auf>.002;
      /* Windstoß: Kugeln und Blätter wirbeln nach oben und zur Seite weg */
      const s=weich(auf/.55), dreh=s*1.6;
      KU.forEach((e,i)=>{ const r=Math.hypot(e[0],e[2])+s*(3+i%5), a=Math.atan2(e[2],e[0])+dreh;
        o.position.set(AX+Math.cos(a)*r*(1+s*.6),e[1]+s*s*(4+(i%4)),AZ+Math.sin(a)*r*.7-s*2); const f=Math.max(.001,1-s); o.scale.set(e[3]*f,e[4]*f,e[5]*f); o.rotation.set(0,e[6]+s*3,0); o.updateMatrix(); haufen.setMatrixAt(i,o.matrix); });
      haufen.instanceMatrix.needsUpdate=true;
      BT.forEach((e,i)=>{ const r=Math.hypot(e[0],e[2])+s*(4+i%6), a=Math.atan2(e[2],e[0])+dreh*1.3;
        o.position.set(AX+Math.cos(a)*r,e[1]+s*s*(5+(i%5)),AZ+Math.sin(a)*r*.8-s*1.5); const f=Math.max(.001,1-s*s); o.scale.set(.22*f,.014*f,.15*f); o.rotation.set(s*7+e[3],e[3]+s*5,s*4); o.updateMatrix(); blaetter.setMatrixAt(i,o.matrix); });
      blaetter.instanceMatrix.needsUpdate=true;
      /* Bretter klappen zur Seite und rutschen weg */
      const b=weich((auf-.12)/.5);
      BR.forEach(r=>{ const e=r.e, v=e[4]; r.g.rotation.z=e[2]+(v*1.52-e[2])*b; r.g.rotation.x=e[3]*(1-b); r.g.position.x=e[0]+v*b*(1.5+Math.abs(e[0]-AX)*.4); });
      sb.rotation.z=-1.5*b; sb.rotation.x=-.12*(1-b); sb.position.x=AX+1.0+b*1.6;
      /* Tor schwingt nach hinten auf */
      const g=weich((auf-.35)/.55); fluegel[0].rotation.y=1.75*g; fluegel[1].rotation.y=-1.75*g; } });
}

/* ---------- Deko ---------- */
function deko(k,sc){
  const d=gruppe(sc,0,0,0);
  /* verblühte Sonnenblumen am linken Zaun, die Köpfe hängen */
  for(let i=0;i<7;i++){ const z=-8.6+i*.6, x=-17.35+(i%2)*.25, h=2.1+(i%3)*.25; walze(d,.04,h,0x7a7a30,x,h/2,z);
    const kp=gruppe(d,x+.12,h-.05,z); kp.rotation.z=-1.0; walze(kp,.24,.08,0x4a2e16,0,0,0); for(let j=0;j<10;j++){ const a=j*.628; ball(kp,.1,0xc8962a,Math.cos(a)*.3,-.02,Math.sin(a)*.3,1,.25,.6); }
    [-1,1].forEach(v=>{ const bl=ball(d,.2,0x8a7a2a,x+v*.18,h*.45+(i%2)*.2,z,1,.15,.55); bl.rotation.z=v*.6; }); }
  k.kasten(-17.25,-6.8,.8,4.6);
  /* Bäume vorn links und vorn rechts (eigene Gruppen, werden durchsichtig, wenn die Figur dahinter steht) */
  [[-16.8,11.8,6.5,[LAUBROT,LAUBORANGE,0xa83a22]],[16.5,12.0,6,[LAUBGELB,LAUBORANGE,0xd8a030]]].forEach(e=>{ const g=herbstbaum(sc,e[0],e[1],e[2],e[3]); JZ.sparsam(g); k.verdecker(g,e[0],e[1],2.6); k.kreis(e[0],e[1],.6); });
  /* Hagebuttenbüsche am Rand */
  [[-16.8,6.2,.9],[16.9,2.6,.9],[11.5,12.8,.8],[-8,12.8,.8]].forEach(e=>{ hagebuttenbusch(d,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]); });
  /* Holzbank vorn */
  { const g=gruppe(d,8,0,12.6); [-.8,.8].forEach(x=>box(g,.12,.45,.4,HOLZ2,x,.22,0)); box(g,2.0,.1,.48,HOLZ,0,.48,0); box(g,2.0,.4,.08,HOLZ,0,.85,-.22); [-.8,.8].forEach(x=>box(g,.1,.5,.08,HOLZ2,x,.7,-.22)); }
  k.kasten(8,12.6,2.1,.6);
  /* vorn auf der Wiese: Strohballen-Stapel, Schubkarre mit Holzscheiten, Astern-Büsche, Grasbüschel */
  { const g=gruppe(d,-4.6,0,12.5); [[-.55,0,0],[.55,0,0],[0,.62,0]].forEach((e,i)=>{ box(g,1.05,.6,.7,i%2?0xd8b860:0xe0c070,e[0],.3+e[1],e[2]);
      [-.25,.25].forEach(x=>box(g,.03,.62,.72,0xb89040,e[0]+x,.3+e[1],e[2])); }); }
  k.kasten(-4.6,12.5,2.3,.9);
  { const g=gruppe(d,15.7,0,10.7); g.rotation.y=2.2; g.scale.setScalar(.85); const w=walze(g,.28,.12,0x2a2a2e,.85,.28,0); w.rotation.x=Math.PI/2; walze(g,.1,.14,EISEN,.85,.28,0).rotation.x=Math.PI/2;
    box(g,1.1,.1,.7,0x3a7a4a,0,.5,0); [-1,1].forEach(v=>{ box(g,1.1,.32,.06,0x3a7a4a,0,.66,v*.36); strich(g,[.7,.3,v*.24],[-1.1,.62,v*.32],.035,HOLZ); box(g,.06,.42,.06,HOLZ2,-.4,.25,v*.26); });
    box(g,.06,.32,.7,0x3a7a4a,.55,.66,0); box(g,.06,.32,.7,0x3a7a4a,-.55,.66,0);
    for(let i=0;i<7;i++){ const l=walze(g,.08,.95,i%2?HOLZ3:RINDE,(i%3-1)*.28,.66+Math.floor(i/3)*.14,((i*7)%5-2)*.12); l.rotation.z=Math.PI/2; } }
  k.kreis(15.7,10.7,.75);
  /* junger Ahorn rechts auf der Wiese */
  { const g=herbstbaum(sc,8.4,8.0,3.6,[LAUBROT,0xd85a20,LAUBORANGE]); JZ.sparsam(g); k.verdecker(g,8.4,8.0,1.2); k.kreis(8.4,8.0,.3); }
  [[-.8,8.6,.45],[16.6,6.0,.5],[-15.8,2.2,.45],[9.6,1.0,.4]].forEach((e,i)=>{ const g=gruppe(d,e[0],0,e[1]); ball(g,e[2],0x5a7a30,0,e[2]*.5,0,1.2,.8,1);
    for(let j=0;j<12;j++){ const a=j*2.4, r=e[2]*(.4+(j%3)*.3); ball(g,.07,[0x9a6ad0,0xb88ae0,0x7a4ab8][(i+j)%3],Math.cos(a)*r,e[2]*(.55+(j%4)*.18),Math.sin(a)*r,1,.6,1); }
    k.kreis(e[0],e[1],e[2]); });
  /* kleine Steine am Wegrand */
  [[-.4,11.5,.22],[3.2,6.4,.18],[5.8,-7.5,.2],[-.3,-.8,.16],[2.4,-11.6,.2],[6.4,-12.4,.18]].forEach(e=>{ ball(d,e[2],STEIN,e[0],e[2]*.35,e[1],1.2,.6,1); ball(d,e[2]*.6,STEIN2,e[0]+e[2]*.7,e[2]*.2,e[1]+e[2]*.3,1,.6,1); });
  JZ.sparsam(d);
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* Wildgänse im Keil fliegen über den Himmel (zwei Züge) */
  [[7,15,-30,3.0,0],[5,19,-46,2.4,40]].forEach((zug,z)=>{ const n=zug[0], V=[]; for(let i=0;i<n;i++){ const r=Math.ceil(i/2), s=i%2?1:-1; V.push([-r*1.3,i?s*r*1.1:0]); }
    const G=V.map((p,i)=>{ const v=gans(sc); v.o.scale.setScalar(1.35); return { v, p, ph:i*.7 }; });
    k.anim.push(t=>{ const x=-60+((t*zug[3]+zug[4])%120);
      G.forEach(e=>{ e.v.o.position.set(x+e.p[0],zug[1]+Math.sin(t*.8+e.ph)*.25,zug[2]+e.p[1]); const f=Math.sin(t*6+e.ph); e.v.fl[0].rotation.x=-f*.6; e.v.fl[1].rotation.x=f*.6; }); }); });
  /* Krähen hüpfen auf dem Acker */
  [[-4.6,-8.6,1.2,0],[-8.6,-4.4,1.0,2.5]].forEach(e=>{ const c=kraehe(sc,false);
    k.anim.push(t=>{ const u=(t+e[3])/.7, n=Math.floor(u), f=u-n, w=(n+weich(f*1.6))*.32, a=w; c.o.position.set(e[0]+Math.cos(a)*e[2],f<.62?Math.sin(f/.62*Math.PI)*.2:0,e[1]+Math.sin(a)*e[2]);
      c.o.rotation.y=-a-Math.PI/2; c.kopf.rotation.z=f>.7?-(f-.7)*3:0; }); });
  /* eine Krähe kreist über dem Acker */
  { const c=kraehe(sc,true); k.anim.push(t=>{ const a=t*.4; c.o.position.set(-5+Math.cos(a)*4.5,6.5+Math.sin(t*.9)*.4,-7+Math.sin(a)*3.2); c.o.rotation.y=Math.atan2(-Math.cos(a)*3.2,-Math.sin(a)*4.5); const f=Math.sin(t*7); c.fl[0].rotation.x=-f*.5; c.fl[1].rotation.x=f*.5; }); }
  /* Igel trippelt vorn links über die Wiese */
  { const o=lebt(sc,0,0,0), r=gruppe(o,0,0,0);
    ball(r,.28,0x8a6a4a,0,.22,0,1.3,.75,1); for(let i=0;i<16;i++){ const a=i*.8, sp=kegel(r,.06,.22,0x4a3424,-.05+Math.cos(a)*.12,.3+Math.sin(i)*.06,Math.sin(a)*.2); sp.rotation.z=.9+(i%3)*.2; sp.rotation.x=Math.sin(a)*.5; }
    kegel(r,.1,.24,0xd8b088,.42,.16,0).rotation.z=-Math.PI/2; ball(r,.04,SCHWARZ,.54,.16,0); [-1,1].forEach(v=>ball(r,.025,SCHWARZ,.36,.24,v*.08));
    verschmelze(r); laeufer(k,o,[[-10,10.6],[-6.2,11.6],[-4.6,9.6],[-8.2,8.8]],.35,0,14); }
  /* Eichhörnchen: läuft zum Kastanienbaum, klettert hinauf, sitzt, klettert herunter und läuft zurück */
  { const o=lebt(sc,0,0,0), r=gruppe(o,0,0,0), FE=0xc0602a;
    ball(r,.14,FE,0,.16,0,1.5,1,.9); ball(r,.1,FE,.2,.26,0); ball(r,.06,0xf0d8b0,.12,.14,0,1.2,.8,.8); [-1,1].forEach(v=>{ kegel(r,.03,.08,FE,.18,.37,v*.05); ball(r,.018,SCHWARZ,.28,.29,v*.05); });
    ball(r,.13,0xd07a34,-.24,.32,0,.7,1.6,.8); ball(r,.11,0xd07a34,-.16,.5,0,.8,.9,.8);
    verschmelze(r);
    const A=[-10.6,-11.8], BX=-12.28, BZ=-10, DAUER=12, SX=y=>BX-y/3.2*.18;
    k.anim.push(t=>{ const u=t%DAUER;
      if(u<2.5){ const s=weich(u/2.5); o.position.set(A[0]+(BX-A[0])*s,Math.abs(Math.sin(u*9))*.12,A[1]+(BZ-A[1])*s); o.rotation.set(0,Math.atan2(-(BZ-A[1]),BX-A[0]),0); }
      else if(u<5){ const s=(u-2.5)/2.5; o.position.set(SX(s*3.2),s*3.2,BZ); o.rotation.set(0,Math.PI,Math.PI/2); }
      else if(u<7){ o.position.set(SX(3.2),3.2+Math.abs(Math.sin(u*3))*.05,BZ); o.rotation.set(0,Math.PI,Math.PI/2+Math.sin(u*2)*.2); }
      else if(u<9.5){ const s=(u-7)/2.5; o.position.set(SX(3.2*(1-s)),3.2*(1-s),BZ); o.rotation.set(0,0,-Math.PI/2); }
      else { const s=weich((u-9.5)/2.5); o.position.set(BX+(A[0]-BX)*s,Math.abs(Math.sin(u*9))*.12,BZ+(A[1]-BZ)*s); o.rotation.set(0,Math.atan2(-(A[1]-BZ),A[0]-BX),0); } }); }
  /* Bäuerin geht über die Wiese */
  geher(k,{ farbe:0xc8602a, rock:true, haar:0x8a4a1c, kappe:0x6a8a3a },[[-11,-1.2],[-4.2,-1.6],[-4.0,7.4],[-6.2,8.2],[-11.3,6.2]],.8,0);
  /* Bauer steht am Traktor */
  JZ.person(k,sc,12.0,-6.6,Math.PI/2,{ farbe:0x5a7a3a, hose:0x3a4a6a, haar:0x6a4a2a, kappe:0x8a5a2a, phase:1 }); k.kreis(12.0,-6.6,.45);
  /* zwei Kinder sammeln Kastanien unter dem Baum (bücken sich immer wieder) */
  [[-15.6,-7.4,LAUBGELB,false],[-11.0,-12.4,ROSA,true]].forEach((e,i)=>{ const f=JZ.kind(k,sc,e[0],e[1],Math.atan2(-13-e[0],-10-e[1]),{ farbe:e[2], rock:e[3], haar:[0x8a5a2a,0x3a2a1a][i], ruhig:true });
    k.kreis(e[0],e[1],.4);
    k.anim.push(t=>{ const s=weich(Math.sin(t*1.1+i*2)*1.4); f.rumpf.rotation.x=.45*s; f.rumpf.position.y=-.12*s; f.armR.rotation.x=-.9*s; f.armL.rotation.x=-.6*s; f.kopf.rotation.x=.3*s; }); });
  /* Kind läuft mit einem bunten Blätterstrauß über die Wiese rechts */
  { const f=geher(k,{ farbe:0x6aa8e0, hose:0x3a5a8a, haar:0xc87a3a },[[6.0,6.2],[10.4,5.0],[11.0,10.4],[6.4,10.6]],1.2,2,true);
    const s=gruppe(f.armR,.16,-.66,.06); [LAUBROT,LAUBGELB,LAUBORANGE,LAUBROT,LAUBGELB].forEach((c,i)=>ball(s,.09,c,Math.cos(i*1.3)*.07,.06+(i%2)*.06,Math.sin(i*1.3)*.07,1,.25,.8)); verschmelze(s); }
  /* Kind hinter dem Zaun lässt einen Drachen hoch am Himmel steigen */
  { const f=JZ.kind(k,sc,10.5,-18.5,Math.PI,{ farbe:ORANGE, hose:DUNKELBLAU, haar:0x6a4a2a, ruhig:true }); f.armR.rotation.x=-2.5; f.armL.rotation.x=-.4;
    const dr=lebt(sc,6,14,-31), FD=[ROT,GELB,BLAU,GRUEN];
    [[0,.9,0],[.6,.15,0],[0,-.9,0],[-.6,.15,0]].forEach((p,i,A)=>dreieck(dr,[0,.15,0],p,A[(i+1)%4],FD[i])); box(dr,.04,1.8,.04,HOLZ3,0,0,.02); box(dr,1.2,.04,.04,HOLZ3,0,.15,.02); verschmelze(dr);
    const sw=[0,1,2,3,4,5,6].map(i=>{ const b=lebt(sc,0,0,0); ball(b,.14,[ROT,GELB,BLAU,GRUEN][i%4],-.12,0,0,1,.7,.25); ball(b,.14,[ROT,GELB,BLAU,GRUEN][i%4],.12,0,0,1,.7,.25); verschmelze(b); return b; });
    const sch=new THREE.Mesh(GEO.cyl,mat(0xf4f0e6)); sch.castShadow=false; sc.add(sch);
    const hand=V(10.3,1.38,-18.62);
    k.anim.push(t=>{ const px=6+Math.sin(t*.5)*1.4, py=14+Math.sin(t*.8)*.7; dr.position.set(px,py,-31); dr.rotation.set(0,0,Math.sin(t*.9)*.25);
      sw.forEach((b,i)=>{ b.position.set(px+Math.sin(t*2.2-i*.7)*(.15+i*.1),py-1.0-i*.55,-31+.1); b.rotation.z=Math.sin(t*3-i)*.4; });
      const top=V(px,py-.75,-31), dv=top.clone().sub(hand), l=dv.length(); sch.position.copy(hand).addScaledVector(dv,.5); sch.scale.set(.02,l,.02); sch.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize()); });
    dr.scale.setScalar(1.6); }
  /* der Kuckuck sitzt auf dem Zaunpfosten links vom Tor und schaut sich um */
  { const v=JZ.kuckuck(sc,0,1.5,FZ,-Math.PI/2); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.fluegel.forEach(verschmelze);
    k.anim.push(t=>{ v.g.rotation.y=-Math.PI/2+Math.sin(t*.7)*.6; const f=Math.sin(t*1.3)>.85?Math.sin(t*14):0; v.fluegel[0].rotation.x=-f*.7; v.fluegel[1].rotation.x=f*.7; }); }
  /* fallende Blätter überall */
  JZ.rieseln(k,sc,130,[LAUBROT,LAUBORANGE,LAUBGELB,0xc0702a],.17,.55,-19,19,-15,13,8,true);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  JZ.freiluft(k,{ bodenFarbe:'#a09048', punkte:['rgba(208,176,84,.5)','rgba(98,104,44,.42)','rgba(150,92,40,.3)'], himmelLicht:0xffe4b8, grund:0x7a5a2a, staerke:.82, sonne:0xffc880, sonneStaerke:.74 });
  umgebung(k,sc);
  const W={ hinten:k.wand('hinten'), links:k.wand('links'), rechts:k.wand('rechts') };
  hintergrund(k,sc,W);
  zaun(k,W);
  const tuer=baueTuer(k,sc);
  deko(k,sc);
  leben(k,sc);
  return { tuer, start:[2.0,3.2], pitch:.38 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-16.8,-12.6],[-8.6,-12.5],[-3.0,-9.5],[.5,-12.5],[8.5,-12.4],[16.8,-12.4],
  [-14.5,.5],[-8.5,-2.0],[2.0,-6.0],[10.5,-9.0],[16.6,-.2],[-16.5,9.4],
  [-6.0,6.5],[6.5,3.5],[11.0,1.5],[-11.0,12.6],[-2.5,12.6],[5.0,12.6],[16.5,9.4],[14.0,12.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-2.0, z:3.0, steh:[-2.0,5.5], r:1.4, treffer:[2.8,1.6,2.4], baue(g){ /* 1 Kürbisgruppe: dicke orange Kürbisse auf einem Strohbett */
      ball(g,1.35,0xe6d290,0,.05,0,1,.1,.85);
      for(let i=0;i<30;i++){ const a=i*2.1, r=.4+(i%5)*.22, s=box(g,.03,.02,.34,i%2?0xe8d898:0xd0b870,Math.cos(a)*r,.14,Math.sin(a)*r*.8); s.rotation.y=a+.5; s.rotation.x=(i%3-1)*.25; }
      kuerbis(g,-.35,.08,.1,.72,KUERBIS,0xd8701a); kuerbis(g,.62,.08,-.35,.58,0xf0962a,0xd8781a); kuerbis(g,.25,.08,.6,.46,KUERBIS,0xd8701a);
      kuerbis(g,-.85,.08,-.6,.38,0xf0a030,0xd8801e); kuerbis(g,.9,.08,.45,.32,0xf4d060,0xe0b040);
      /* Ranke mit Blättern */
      strich(g,[-1.1,.12,.3],[-.6,.2,.7],.03,0x6a7a2a); strich(g,[-.6,.2,.7],[.0,.15,.95],.03,0x6a7a2a);
      [[-1.05,.35],[-.55,.75],[.05,.98],[1.1,-.1]].forEach(e=>ball(g,.2,0x6a8a2a,e[0],.18,e[1],1,.15,.8)); } },
  { x:-6.5, z:-6.5, steh:[-6.5,-4.4], r:.5, treffer:[2.2,3.0,.8], baue(g,k){ /* 2 Vogelscheuche: Hut, Flickenhemd, Strohhände; eine Krähe sitzt auf dem Arm */
      walze(g,.07,2.4,HOLZ2,0,1.2,0); ball(g,.2,0x6a4a2a,0,.04,0,1,.2,1);
      const o=lebt(g,0,0,0), w=gruppe(o,0,0,0);
      box(w,2.1,.08,.08,HOLZ2,0,1.86,-.05);
      box(w,.72,.85,.34,0xc0503a,0,1.5,0); [[-.2,1.66,BLAU],[.18,1.36,GELB],[-.08,1.2,0x3a8a4a],[.22,1.75,0x8a5ab0]].forEach(e=>{ const f=box(w,.2,.2,.02,e[2],e[0],e[1],.18); f.rotation.z=.2; });
      for(let i=0;i<4;i++) box(w,.74,.035,.35,0x8a2a1e,0,1.2+i*.2,0);
      [-1,1].forEach(v=>{ const s=walze(w,.14,.75,0xc0503a,v*.6,1.86,0); s.rotation.z=Math.PI/2;
        for(let j=0;j<6;j++){ const a=(j-2.5)*.35; strich(w,[v*.98,1.86,0],[v*(1.24+Math.cos(a)*.05),1.86+Math.sin(a)*.25,(j%2-.5)*.12],.018,STROH); }
        box(w,.2,.6,.22,0x3a5a8a,v*.14,.82,0); for(let j=0;j<4;j++) strich(w,[v*.14+(j-1.5)*.04,.52,0],[v*.14+(j-1.5)*.07,.34,.04],.016,STROH); });
      for(let j=0;j<8;j++){ const a=j*.785; strich(w,[0,1.95,0],[Math.cos(a)*.24,2.0,Math.sin(a)*.2],.016,STROH); }
      ball(w,.27,0xe0c890,0,2.3,0); [-1,1].forEach(v=>ball(w,.045,0x2a2a2a,v*.1,2.36,.24)); kegel(w,.05,.2,ORANGE,0,2.28,.34).rotation.x=Math.PI/2;
      for(let j=0;j<5;j++) box(w,.04,.02,.02,0x5a3a1a,-.1+j*.05,2.18,.25);
      walze(w,.44,.04,0xd8b455,0,2.52,0); rohr(w,.2,.24,.32,0xd8b455,0,2.7,0,12); walze(w,.245,.07,0xb02a2a,0,2.58,0);
      verschmelze(w);
      const c=kraehe(o,false); c.o.position.set(.82,1.9,0); c.o.scale.setScalar(.85); c.o.rotation.y=-.4;
      k.anim.push(t=>{ o.rotation.z=Math.sin(t*1.1)*.03; o.rotation.y=Math.sin(t*.6)*.05; c.kopf.rotation.y=Math.sin(t*1.7)*.6; c.kopf.rotation.z=Math.sin(t*2.3)>.8?-.4:0; });
      k.verdecker(g,-6.5,-6.5,1.2); } },
  { x:12.5, z:-13.1, wand:'hinten', steh:[12.5,-11.0], kasten:[2.2,.5], treffer:[2.0,2.3,.6], baue(g,k){ /* 3 Drachen am Zaun: bunter Kinderdrachen mit Schleifen-Schwanz, flattert leicht */
      const d=lebt(g,-.1,1.25,.05), FD=[ROT,GELB,BLAU,GRUEN];
      [[0,.8,0],[.52,.12,0],[0,-.75,0],[-.52,.12,0]].forEach((p,i,A)=>dreieck(d,[0,.12,0],p,A[(i+1)%4],FD[i]));
      box(d,.035,1.55,.035,HOLZ3,0,.02,.02); box(d,1.04,.035,.035,HOLZ3,0,.12,.02); ball(d,.05,WEISS,0,.12,.04);
      verschmelze(d);
      /* Schnur zum Zaunpfosten */
      strich(g,[-.1,1.37,.02],[-.5,1.47,-.38],.012,0xf4f0e6);
      /* Schwanz aus Schleifen, er fällt bis ins Gras */
      const sw=[0,1,2,3,4,5].map(i=>{ const b=lebt(g,0,0,0); const c=[ROT,GELB,BLAU,GRUEN,ORANGE,LILA][i];
        ball(b,.1,c,-.09,0,0,1,.65,.25); ball(b,.1,c,.09,0,0,1,.65,.25); ball(b,.035,c,0,0,0); box(b,.012,.3,.012,0xf4f0e6,0,.15,0); verschmelze(b); return b; });
      k.anim.push(t=>{ d.rotation.z=.25+Math.sin(t*2.3)*.05; d.rotation.x=-.12+Math.sin(t*3.1)*.06;
        sw.forEach((b,i)=>{ const y=Math.max(.06,.56-i*.24), x=.15+i*.16+(y<.1?(i-2)*.1:0); b.position.set(x+Math.sin(t*2.6-i*.8)*.05*(i+1)*(y>.1?1:.3),y,.08+Math.sin(t*1.7-i)*.03); b.rotation.z=Math.sin(t*3.3-i)*.3; }); }); } },
  { x:-13.0, z:8.0, steh:[-13.0,10.1], r:.9, treffer:[2.0,1.3,2.0], baue(g){ /* 4 Laubhaufen: kleiner, runder Blätterhaufen mit Rechen */
      const F=[LAUBROT,LAUBORANGE,LAUBGELB,BRAUNLAUB,0xd85a20];
      for(let i=0;i<16;i++){ const a=i*2.39996, u=Math.sqrt((i+.5)/16), r=.34-.12*u; ball(g,r,F[i%5],Math.cos(a)*u*.72,.12+(1-u*u)*.42,Math.sin(a)*u*.72,1.2,.8,1.1); }
      const L=[]; for(let i=0;i<46;i++){ const a=i*2.39996, u=Math.sqrt((i+.5)/46)*1.25; L.push([Math.cos(a)*u,u<.8?.12+(1-u*u/.64)*.5+.12:.02,Math.sin(a)*u,.17,.012,.12,F[(i+1)%5],a,(zufall()-.5)*.6,(zufall()-.5)*.6]); }
      JZ.viele(g,GEO.box,L);
      /* Rechen lehnt am Haufen, der Kopf liegt im Gras */
      strich(g,[.95,.08,.55],[.05,1.25,-.05],.03,HOLZ);
      const kp=gruppe(g,.98,.06,.58); kp.rotation.y=-.55; box(kp,.62,.06,.07,0x3a7a3a,0,.04,0); for(let i=0;i<9;i++) box(kp,.025,.025,.14,0x3a7a3a,-.28+i*.07,.02,.08); } },
  { x:13.5, z:7.5, steh:[13.5,9.6], r:.7, treffer:[1.6,1.4,1.6], baue(g){ /* 5 Apfelkorb: Weidenkorb voller roter und grüner Äpfel */
      rohr(g,.62,.46,.58,KORB,0,.29,0,18); [.12,.28,.44].forEach(y=>rohr(g,.48+y*.3,.48+y*.3,.05,KORB2,0,y,0,18)); rohr(g,.66,.66,.07,KORB2,0,.58,0,18);
      for(let i=0;i<12;i++){ const a=i*.5236; box(g,.035,.54,.04,KORB2,Math.cos(a)*.55,.29,Math.sin(a)*.55).rotation.y=-a; }
      const A=[[0,0],[.3,.12],[-.3,.16],[.1,.34],[-.14,-.32],[.32,-.22],[-.36,-.1],[.18,-.05,1],[-.12,.12,1],[.02,-.18,1]];
      A.forEach((e,i)=>ball(g,.15,i%3===1?APFELGRUEN:i%3===2?0xe8402a:ROT,e[0],.66+(e[2]?.18:0),e[1]));
      ring(g,.6,.04,KORB2,0,.6,0,Math.PI).rotation.y=Math.PI/2;
      [[.75,.4,ROT],[.62,.72,APFELGRUEN],[-.2,.8,ROT]].forEach(e=>{ ball(g,.15,e[2],e[0],.15,e[1]); walze(g,.015,.08,0x5a3a1a,e[0],.32,e[1]); }); } },
  { x:-16.5, z:-3.0, dreh:Math.PI/2, steh:[-14.3,-3.0], kasten:[.6,2.6], treffer:[2.4,2.6,.5], baue(g){ /* 6 Zugvögel-Tafel: Bildtafel auf zwei Pfosten unter einem Dächlein */
      [-1.05,1.05].forEach(x=>{ box(g,.16,2.6,.16,HOLZ2,x,1.3,0); box(g,.4,.1,.4,HOLZ3,x,.05,0); });
      box(g,2.3,1.75,.1,HOLZ3,0,1.6,0);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(2.08,1.56),new THREE.MeshLambertMaterial({map:zugBild()})); m.position.set(0,1.6,.06); g.add(m);
      const d=box(g,2.6,.08,.6,0x8a4a2a,0,2.68,.05); d.rotation.x=.3; } },
  { x:7.5, z:-3.5, steh:[7.5,-1.4], r:.8, treffer:[1.8,1.2,1.8], baue(g){ /* 7 Pilze: braune Pilze an einem Baumstumpf (keine Fliegenpilze) */
      rohr(g,.42,.55,.62,RINDE,0,.31,0,12); walze(g,.41,.03,0xd8b080,0,.63,0); ring(g,.26,.015,0xa87a48,0,.645,0).rotation.x=Math.PI/2; ring(g,.13,.015,0xa87a48,0,.645,0).rotation.x=Math.PI/2;
      [[.45,.1,0],[-.3,.4,1],[.1,-.45,2]].forEach(e=>{ strich(g,[e[0]*.8,.08,e[1]*.8],[e[0]*1.6,.02,e[1]*1.6],.08,RINDE); });
      ball(g,.2,0x6a9a34,-.3,.5,.3,1,.4,1); ball(g,.15,0x7aaa3a,.36,.3,.3,1,.4,.8);
      [[.62,.35,.32,.2],[.72,-.05,.22,.14],[.48,.6,.18,.11],[-.55,.48,.28,.17],[-.62,.1,.2,.12],[-.1,.7,.16,.1],[.05,.05,.66,.16,1]].forEach(e=>{ const y=e[4]?.64:0, h=e[2];
        walze(g,h*.32,h,0xece0c4,e[0],y+h/2,e[1]); ball(g,h*.75,0x8a5428,e[0],y+h,e[1],1,.55,1); walze(g,h*.7,.02,0xd8c49a,e[0],y+h-.01,e[1]); });
      [[0,.42,.38],[Math.PI*.6,.36,.3]].forEach(e=>ball(g,.16,0xb8742a,Math.sin(e[0])*.48,e[1],Math.cos(e[0])*.48,1,.22,.9));
      [[.9,.5,LAUBROT],[-.85,-.4,LAUBGELB],[.3,-.85,LAUBORANGE],[-.4,.9,LAUBROT]].forEach(e=>box(g,.2,.012,.14,e[2],e[0],.02,e[1]).rotation.y=e[0]*3); } },
  { x:-9.0, z:3.5, steh:[-9.0,5.6], kasten:[2.4,1.0], treffer:[2.4,3.0,1.0], baue(g,k){ /* 8 Erntekranz-Ständer: Kranz aus Ähren mit bunten Bändern an einem Holzgestell */
      [-1.05,1.05].forEach(x=>{ strich(g,[x,0,.42],[x,2.62,0],.06,HOLZ2); strich(g,[x,0,-.42],[x,2.62,0],.06,HOLZ2); box(g,.12,.1,.9,HOLZ3,x,.05,0); box(g,.08,.08,.7,HOLZ2,x,.9,0); });
      const q=walze(g,.07,2.4,HOLZ,0,2.62,0); q.rotation.z=Math.PI/2;
      [[-.32,0],[.32,0],[0,-.32],[0,.32]].forEach(e=>strich(g,[e[0]*.6,2.58,e[1]*.6],[e[0],1.85,e[1]],.012,0xd8c090));
      const ky=1.32, AE=0xe0b848, AE2=0xc89a30;
      const rg=ring(g,.38,.09,0xc8a050,0,ky,0); rg.rotation.x=Math.PI/2;
      for(let i=0;i<26;i++){ const a=i/26*6.283; const e=ball(g,.06,i%2?AE:AE2,Math.cos(a)*.38,ky+.05,Math.sin(a)*.38,1,1,2.4); e.rotation.y=-a; e.rotation.x=.5; }
      [0,Math.PI/2].forEach(w=>{ const b=ring(g,.38,.05,0xc8a050,0,ky,0,Math.PI); b.rotation.y=w;
        for(let i=1;i<10;i++){ const a=i/10*Math.PI; ball(g,.055,i%2?AE:AE2,Math.cos(a)*.38*Math.cos(w),ky+Math.sin(a)*.38,-Math.cos(a)*.38*Math.sin(w),1,2.2,1); } });
      for(let i=0;i<7;i++){ const a=i*.9; strich(g,[0,ky+.38,0],[Math.cos(a)*.1,ky+.6,Math.sin(a)*.1],.012,AE2); ball(g,.04,AE,Math.cos(a)*.1,ky+.64,Math.sin(a)*.1,1,2,1); }
      /* bunte Bänder, sie wehen im Wind */
      const BF=[ROT,BLAU,GELB,0x3a9a4a,ORANGE,LILA];
      BF.forEach((c,i)=>{ const a=i/6*6.283+.3, b=lebt(g,Math.cos(a)*.38,ky-.06,Math.sin(a)*.38); box(b,.08,.85,.012,c,0,-.42,0); b.rotation.y=-a+Math.PI/2; verschmelze(b);
        k.anim.push(t=>{ b.rotation.x=Math.sin(t*2.1+i)*.16; b.rotation.z=Math.sin(t*1.6+i*1.7)*.1; }); }); } },
  { x:14.5, z:-4.0, dreh:-Math.PI/2, steh:[12.3,-2.4], kasten:[2.4,7.0], treffer:[7.0,2.6,2.4], baue(g,k){ /* 9 Traktor mit Anhänger: kleiner roter Traktor, Anhänger mit Kürbissen und Kartoffelsäcken (vorn = +x) */
      const TR=0xc8302a, TR2=0x8a1e1a, REIFEN=0x26262a;
      /* Traktor */
      [-1,1].forEach(v=>{ const r=walze(g,.72,.36,REIFEN,1.0,.72,v*.86); r.rotation.x=Math.PI/2; const n=walze(g,.36,.38,TR,1.0,.72,v*.86); n.rotation.x=Math.PI/2;
        for(let i=0;i<10;i++){ const a=i*.628, p=box(g,.1,.16,.38,0x1a1a1e,1.0+Math.cos(a)*.72,.72+Math.sin(a)*.72,v*.86); p.rotation.z=a; }
        const f=ring(g,.8,.11,TR,1.0,.72,v*.86,Math.PI); f.scale.z=2.2;
        const r2=walze(g,.38,.24,REIFEN,2.95,.38,v*.6); r2.rotation.x=Math.PI/2; const n2=walze(g,.18,.26,0xe8e0d0,2.95,.38,v*.6); n2.rotation.x=Math.PI/2; });
      box(g,1.7,.72,.78,TR,2.35,1.0,0); box(g,.08,.6,.66,0x3a3a40,3.22,1.0,0); for(let i=0;i<4;i++) box(g,.1,.04,.68,0x8a8a90,3.24,.8+i*.13,0);
      box(g,1.2,.5,.9,TR2,1.3,.95,0); box(g,1.75,.06,.8,0xe8e0d0,2.35,1.38,0);
      box(g,.5,.1,.5,0x2a2a30,.9,1.55,0); box(g,.1,.5,.5,0x2a2a30,.62,1.8,0); walze(g,.04,.7,0x2a2a30,.9,1.25,0);
      strich(g,[1.6,1.38,0],[1.3,1.85,0],.03,0x2a2a30); const lr=ring(g,.2,.03,0x2a2a30,1.27,1.9,0); lr.rotation.y=Math.PI/2; lr.rotation.x=.5;
      walze(g,.05,.9,0x3a3a40,2.8,1.75,.28); walze(g,.07,.1,0x3a3a40,2.8,2.22,.28);
      /* Deichsel */
      box(g,.9,.08,.1,0x3a3a40,.05,.55,0);
      /* Anhänger: Ladefläche mit Bordwänden */
      box(g,3.0,.12,1.8,HOLZ,-2.0,.78,0); [-1,1].forEach(v=>{ box(g,3.0,.45,.08,HOLZ2,-2.0,1.06,v*.86); const r=walze(g,.45,.28,REIFEN,-2.0,.45,v*1.0); r.rotation.x=Math.PI/2; const n=walze(g,.2,.3,0xe0b830,-2.0,.45,v*1.0); n.rotation.x=Math.PI/2; });
      [-3.46,-.54].forEach(x=>box(g,.08,.45,1.8,HOLZ2,x,1.06,0)); for(let i=0;i<5;i++) box(g,.06,.47,.1,HOLZ3,-3.3+i*.65,1.06,.9);
      kuerbis(g,-1.1,.84,.35,.4,KUERBIS,0xd8701a); kuerbis(g,-1.15,.84,-.38,.34,0xf0962a,0xd8781a); kuerbis(g,-1.7,.84,0,.3,0xf0a030,0xd8801e);
      [[-2.5,.4],[-2.6,-.4],[-3.1,0]].forEach(e=>{ ball(g,.36,0xd8c49a,e[0],1.2,e[1],1,1.15,.9); ball(g,.12,0xc8b088,e[0],1.65,e[1],1,1.2,1); walze(g,.07,.06,0x8a6a3a,e[0],1.56,e[1]); });
      for(let i=0;i<7;i++) ball(g,.07,0xb8864a,-2.9+i*.15,.9,(i%3-1)*.25);
      k.verdecker(g,14.5,-4.0,2.6); } },
  { x:-13.0, z:-10.0, steh:[-11.0,-8.4], r:1.0, treffer:[2.6,4.5,2.6], baue(g,k){ /* 10 Kastanienbaum: großer Baum mit gelb-braunem Laub, Kastanien in stacheligen Schalen am Boden */
      rohr(g,.38,.58,3.6,RINDE,0,1.8,0,12);
      [[0,2.6,0,1.6,4.2,.6],[0,2.9,0,-1.5,4.4,-.4],[0,3.2,0,.3,4.8,-1.5],[0,3.0,0,-.4,4.6,1.4]].forEach(e=>strich(g,[e[0],e[1],e[2]],[e[3],e[4],e[5]],.16,RINDE));
      [[.6,.1,.4],[-.5,.1,.5],[.1,.1,-.6],[-.55,.1,-.35]].forEach(e=>strich(g,[0,.4,0],[e[0]*1.4,e[1],e[2]*1.4],.14,RINDE));
      const KR=[LAUBGELB,0xd8a038,0xb8862a,LAUBORANGE,0x9a9a38];
      [[0,5.6,0,2.2,0],[1.7,4.9,.6,1.6,1],[-1.6,5.0,-.3,1.7,2],[.4,5.1,-1.6,1.5,3],[-.5,4.9,1.6,1.5,1],[.3,6.6,.1,1.5,4],[1.3,5.8,-1.0,1.2,0],[-1.2,6.0,1.0,1.2,3],[-1.5,4.4,1.2,1.0,0]].forEach(e=>ball(g,e[3],KR[e[4]],e[0],e[1],e[2],1,.85,1));
      /* Kastanien und offene, stachelige Schalen im Laub */
      const N=[], ST=[];
      for(let i=0;i<22;i++){ const a=i*2.4, r=1.1+(i%5)*.45, x=Math.cos(a)*r, z=Math.sin(a)*r;
        if(i%2){ N.push([x,.07,z,.085,.07,.085,KASTANIE]); N.push([x+.03,.1,z+.03,.03,.02,.03,0xe8d0a0]); }
        else { N.push([x,.09,z,.13,.09,.13,SCHALE]); N.push([x+.02,.15,z,.075,.06,.075,KASTANIE]); for(let j=0;j<8;j++){ const b=j*.785; ST.push([x+Math.cos(b)*.13,.1,z+Math.sin(b)*.13,.018,.09,.018,0x8a9a3a,-b,0,1.2]); } } }
      JZ.viele(g,GEO.sph,N); JZ.viele(g,GEO.cone,ST);
      k.verdecker(g,-13.0,-10.0,3.2);
      /* Kastanien plumpsen herab */
      [[.9,.6],[-1.2,-.4],[.2,1.3]].forEach((e,i)=>{ const c=lebt(g,e[0],4,e[1]); ball(c,.13,SCHALE,0,0,0); for(let j=0;j<6;j++){ const s=kegel(c,.02,.1,0x8a9a3a,Math.cos(j)*.12,Math.sin(j*1.7)*.05,Math.sin(j)*.12); s.rotation.z=Math.cos(j)*-1.4; s.rotation.x=Math.sin(j)*1.4; } verschmelze(c);
        k.anim.push(t=>{ const u=(t*.22+i*.33)%1; if(u<.25){ const s=u/.25; c.position.y=4.2-s*s*4.08; c.visible=true; } else if(u<.85){ c.position.y=.12; c.visible=true; } else c.visible=false; c.rotation.y=u*9; }); }); } }
];
return { titel:'Der Herbstacker', breite:B, tiefe:T, himmel:0xf2cc8a, baue, gegenstaende, verstecke };
})();

/* Raum 4: Die Winterhütte (2D-Raum 4, tuerX 400, Tür-Art Schnee). Später Winternachmittag, blaues Dämmerlicht, draußen schneit es.
   Hinten (z < -2.6) die große, gemütliche Stube einer Blockhütte: Dielenboden, Wände aus Rundhölzern hinten, links und rechts
   (an den Vorderkanten schauen die runden Balkenenden heraus), Fenster mit Schneegestöber dahinter, Dachbalken, Wandkanten mit Schnee,
   warmes Licht vom Kamin und von zwei Hängelampen. Die Vorderseite der Stube ist offen: eine breite, überdachte Veranda mit Holzpfosten,
   auf dem Vordach liegt Schnee, an der Traufe hängen Eiszapfen. Der Schnee fällt nur draußen, nicht in der Stube.
   Vorn (z > -2.6) der verschneite Garten: Schneeboden, Rodelhügel, verschneite Tannen, Holzzaun mit Schneehauben, Schneewälle, ringsum Wald.
   Gegenstände 1 bis 8 wie im 2D-Szenario (Kamin, Schlitten, Schneemann, Mütze-und-Schal-Brett, Futterhäuschen, Eiszapfen-Messer,
   Tannenzweige, Adventskalender-Ständer), 9 Eisteich mit Schlittschuhen und 10 Futterkrippe für Rehe sind neu.
   Ausgang: die verschneite Holztür in der Rückwand der Stube links (x = -7). Dicke Bohlentür mit Eisenbeschlägen, Schneekappe auf dem Türsturz,
   Schneewehe davor und Schnee am Rahmen; das Zahlenschloss sitzt links auf der Tür (die Figur steht rechts davor und verdeckt es nicht).
   Beim Öffnen rutscht der Schnee herab, die Tür schwingt nach draußen auf, dahinter führt ein Weg mit zwei Laternen in den verschneiten Wald
   mit hellem Abendlicht (Loch in der Rückwand, Schneeboden läuft weiter).
   Leben: Schneefall draußen, Feuer flackert, Rauch steigt aus dem Schornstein, Katze schläft vor dem Kamin und streckt sich, Dampf aus der Teekanne,
   Oma am Tisch, der Kuckuck auf seinem Wandbrett, Rotkehlchen und Meisen am Futterhäuschen, zwei Rehe fressen an der Krippe,
   ein Kind rodelt auf dem Po-Rutscher den Hügel hinab und stapft wieder hinauf, ein Kind winkt oben, ein Mann schippt Schnee, Mutter und Kind gehen spazieren. */
RAEUME3D.jahreszeiten[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, TANNE, TANNE2, RINDE, STEIN2, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, BRAUN, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  ROSA, LILA, TERRAKOTTA, EISEN, STROH, GLUT, SCHNEE, SCHNEE2, EIS, BLOCKHOLZ, HAUT } = JZ;
const B=36, T=27, H=6.6;
const ZW=-13.5;                   /* Innenseite der Rückwand */
const VZ=-2.8;                    /* Linie der Verandapfosten (Vorderkante der Stube) */
const AX=-7, TB=2.4, TH=3.1;      /* Ausgang: Mitte, Breite und Höhe der Türöffnung */
const FX=10, SFZ=-8;              /* Fenster in der Rückwand (x) und in den Seitenwänden (z) */
const HX=14.8, HZ=1.2, HR=2.8, HH=1.54;   /* Rodelhügel */
const REH=0xa8703a, REH2=0x7a4a22, KRUG=0x3a6a9a, KRUG2=0x2a4a7a, KUFE=0x3a3a44, TUERHOLZ=0x5a3418, TUERHOLZ2=0x4a2a12;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };
/* Höhe des Rodelhügels an der Stelle (x,z) */
const hy=(x,z)=>{ const d=((x-HX)*(x-HX)+(z-HZ)*(z-HZ))/(HR*HR); return d>=1?0:HH*Math.sqrt(1-d); };

/* ---------- Bilder ---------- */
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#18204a'],[.28,'#2e4282'],[.43,'#7a80b8'],[.49,'#f0b4a4'],[.52,'#c8d0e8'],[1,'#c8d0e8']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
/* Rundholzwand: 15 waagerechte Stämme je Kachel (6 x 6), helle Fugen dazwischen */
function blockBild(){
  return bild(512,512,(g)=>{ const n=15, s=512/n;
    for(let i=0;i<n;i++){ const y=i*s, v=Math.floor(zufall()*22)-11, f=(r,gg,b)=>'rgb('+(r+v)+','+(gg+v)+','+(b+v)+')';
      const gr=g.createLinearGradient(0,y,0,y+s); gr.addColorStop(0,f(84,52,26)); gr.addColorStop(.32,f(156,106,60)); gr.addColorStop(.7,f(128,84,44)); gr.addColorStop(1,f(64,38,18));
      g.fillStyle=gr; g.fillRect(0,y,512,s);
      g.fillStyle='rgba(232,218,190,.6)'; g.fillRect(0,y+s-3,512,3);
      for(let k=0;k<5;k++){ g.fillStyle='rgba(60,34,14,.32)'; g.fillRect(zufall()*480,y+s*.25+zufall()*s*.45,40+zufall()*90,2); }
      if(zufall()<.6){ g.fillStyle='rgba(70,40,16,.55)'; g.beginPath(); g.ellipse(zufall()*500,y+s*.5,6,4,0,0,7); g.fill(); } } });
}
function schneeBild(){ return JZ.kornBild('#e9eef8',['rgba(255,255,255,.75)','rgba(168,186,222,.3)','rgba(210,222,244,.6)']); }
/* Messlatte: weiß mit Strichen und Zahlen 10 bis 50 */
function messBild(){
  return bild(64,512,(g)=>{ g.fillStyle='#fbf8ee'; g.fillRect(0,0,64,512); g.fillStyle='#c0303a'; g.fillRect(0,0,64,8); g.fillRect(0,504,64,8);
    g.font='700 19px Arial, sans-serif'; g.textBaseline='middle';
    for(let i=0;i<=25;i++){ const y=496-i*19.2; g.fillStyle='#22355a'; g.fillRect(0,y-1,i%5?16:30,i%5?3:5); if(i%5===0 && i>0) g.fillText(String(i*2),32,y); } });
}
/* Adventskalender: 24 bunte Türchen mit Zahlen */
function adventBild(){
  return bild(256,320,(g)=>{ g.fillStyle='#b8303a'; g.fillRect(0,0,256,320); g.strokeStyle='#6a1a20'; g.lineWidth=10; g.strokeRect(5,5,246,310);
    const F=['#2e8a4a','#f6e0a0','#e8b830','#ffffff'], N=[7,15,2,21,11,5,18,1,13,24,9,3,20,6,16,10,22,4,14,8,23,12,19,17];
    g.font='700 24px Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let i=0;i<24;i++){ const c=i%4, r=Math.floor(i/4), x=18+c*56, y=18+r*49, f=F[(i+r)%4];
      g.fillStyle=f; g.fillRect(x,y,48,41); g.strokeStyle='#6a4a20'; g.lineWidth=3; g.strokeRect(x,y,48,41);
      g.fillStyle='#e8b830'; g.fillRect(x+38,y+18,5,5);
      g.fillStyle=f==='#2e8a4a'?'#ffffff':'#7a1a20'; g.fillText(String(N[i]),x+22,y+22); } });
}

/* ---------- Bauteile ---------- */
/* verschneite Tanne (Deko), Fuß bei y=0 */
function schneetanne(par,x,z,h){
  const g=gruppe(par,x,0,z); walze(g,h*.06,h*.3,RINDE,0,h*.15,0);
  [[.36,.38,.38],[.28,.34,.57],[.2,.3,.75],[.12,.24,.9]].forEach((e,i)=>{ kegel(g,h*e[0],h*e[1],i%2?TANNE2:TANNE,0,h*e[2],0); kegel(g,h*e[0]*.52,h*e[1]*.44,SCHNEE,0,h*(e[2]+e[1]*.29),0); });
  ball(g,h*.2,SCHNEE,0,0,0,1.3,.3,1.3);
  return g;
}
/* Fenster in einer Blockwand (Öffnung 2.2 breit, y 1.3 bis 3.1). Gruppe in der Wandmitte, innen ist +z */
function fenster(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  [-1,1].forEach(v=>{ box(g,.16,1.96,.62,HOLZ3,v*1.1,2.2,0);
    box(g,.42,2.1,.07,ROT,v*1.42,2.25,.34); [1.5,1.9,2.3,2.7,3.1].forEach(y=>box(g,.43,.08,.075,CREME,v*1.42,y,.345)); ball(g,.07,GOLD,v*1.42,1.75,.4); });
  box(g,2.36,.16,.62,HOLZ3,0,3.18,0); box(g,2.36,.14,.62,HOLZ3,0,1.24,0);
  box(g,2.6,.08,.36,HELLHOLZ,0,1.3,.42);
  box(g,.07,1.8,.08,HOLZ3,0,2.2,0); box(g,2.2,.07,.08,HOLZ3,0,2.2,0);
  box(g,2.1,1.75,.02,mat(0xb0cdf0,{transparent:true,opacity:.22}),0,2.2,-.04);
  /* draußen liegt Schnee auf dem Sims und an der Scheibe */
  box(g,2.4,.1,.32,SCHNEE,0,1.27,-.42); ball(g,.5,SCHNEE,-.6,1.34,-.3,1.3,.35,.45); ball(g,.4,SCHNEE,.55,1.34,-.3,1.2,.3,.45);
  /* Eisblumen auf der Scheibe */
  [[-.55,2.72],[.6,1.75],[.5,2.85]].forEach(e=>{ for(let i=0;i<3;i++){ const b=box(g,.3,.025,.01,WEISS,e[0],e[1],.02); b.rotation.z=i*1.047; } });
  /* kleiner Topf mit Beerenzweig auf der Fensterbank */
  rohr(g,.1,.08,.16,TERRAKOTTA,.85,1.42,.45,10); ball(g,.15,0x3a8a3a,.85,1.6,.45,1,.8,1); [0,2,4].forEach(a=>ball(g,.04,ROT,.85+Math.cos(a)*.1,1.7,.45+Math.sin(a)*.1));
  return g;
}
/* Mensch, der einen Weg entlang läuft (laeufer dreht nach +x, die Figur schaut nach +z, darum innen um 90 Grad gedreht) */
function geher(k,o,weg,tempo,start,istKind){
  const h=lebt(k.scene,0,0,0), f=istKind?JZ.kind(k,h,0,0,Math.PI/2,o):JZ.person(k,h,0,0,Math.PI/2,o);
  laeufer(k,h,weg,tempo,start,istKind?9:5);
  const p=start||0; k.anim.push(t=>{ f.armL.rotation.x=Math.sin(t*5+p)*.4; });
  return f;
}
/* Wollschal um den Hals einer Figur */
function schal(f,c){ const s=ring(f.rumpf,.24,.08,c,0,1.56,0); s.rotation.x=Math.PI/2; box(f.rumpf,.14,.42,.06,c,.1,1.32,.27); }

/* ---------- Himmel, Schneeboden, Wald, Weg hinter der Tür ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  /* tief stehende Abendsonne hinten links (dort führt der Weg hin), blasser Mond rechts */
  schein(sc,'rgba(255,196,150,.9)',-24,7,-70,46);
  ball(sc,2.0,basis(0xf4f0dc),30,32,-66); schein(sc,'rgba(240,240,255,.5)',30,32,-65.5,9);
  /* Schneeboden weit hinaus, damit beim Drehen keine Löcher entstehen */
  { const t=schneeBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/8,280/8);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m); }
  /* Wald ringsum: verschneite Tannen als Instanzen (Stämme und Kegel) */
  const C=[], W=[];
  /* Tannen an den Seiten kommen in eigene Wand-Gruppen: sie blenden aus, wenn die Kamera beim Drehen dort steht */
  const SEITE={ links:{ g:k.wand('links'), C:[], W:[] }, rechts:{ g:k.wand('rechts'), C:[], W:[] } };
  const baum=(x,z,h,ziel)=>{ const cc=ziel?ziel.C:C, ww=ziel?ziel.W:W; ww.push([x,h*.12,z,h*.06,h*.24,h*.06,RINDE]);
    [[.36,.38,.38],[.27,.34,.58],[.19,.3,.76]].forEach((e,i)=>{ cc.push([x,h*e[2],z,h*e[0],h*e[1],h*e[0],i%2?TANNE2:TANNE]); cc.push([x,h*(e[2]+e[1]*.29),z,h*e[0]*.52,h*e[1]*.44,h*e[0]*.52,SCHNEE]); }); };
  /* hinter der Hütte: dichte Reihen, nur der Weg hinter der Tür bleibt frei */
  [-18.6,-22,-26,-30.5,-35].forEach((z,r)=>{ for(let x=-36;x<=36;x+=2.8){ const px=x+(r%2)*1.4+(zufall()-.5)*.9; if(Math.abs(px-AX)<3.4) continue; baum(px,z+(zufall()-.5)*.8,r?6+zufall()*4:5+zufall()*1.2); } });
  /* an den Seiten und vorn */
  [-1,1].forEach(v=>{ const s=SEITE[v<0?'links':'rechts']; for(let z=-13;z<=22;z+=3){ baum(v*(23+zufall()*1.5),z+zufall(),6+zufall()*3.5,s); baum(v*(27.5+zufall()*2.5),z+1.5,7+zufall()*3.5,s); baum(v*(31+zufall()*3),z,7+zufall()*4,s); } });
  for(let x=-34;x<=34;x+=3.4){ baum(x+zufall(),23+zufall()*2,6+zufall()*4); baum(x+1.7,28+zufall()*2,7+zufall()*4); }
  /* weiter Ring */
  for(let i=0;i<80;i++){ const a=zufall()*6.283, r=40+zufall()*22; baum(Math.cos(a)*r,Math.sin(a)*r*.9-6,8+zufall()*5); }
  JZ.viele(sc,GEO.cone,C); JZ.viele(sc,GEO.cyl,W);
  ['links','rechts'].forEach(n=>{ const s=SEITE[n]; JZ.viele(s.g,GEO.cone,s.C); JZ.viele(s.g,GEO.cyl,s.W); });
  /* Schneewälle draußen um den Garten */
  const S=[];
  for(let x=-17;x<=17;x+=2.2) S.push([x+(zufall()-.5),.0,14.9+zufall()*.6,1.4+zufall()*.6,.55+zufall()*.3,1.0,zufall()<.5?SCHNEE:SCHNEE2]);
  [-1,1].forEach(v=>{ for(let z=-1;z<=15;z+=2.4) S.push([v*(19.4+zufall()*.8),0,z,1.3,.6+zufall()*.4,1.5,zufall()<.5?SCHNEE:SCHNEE2]); for(let z=-13;z<=-2;z+=3) S.push([v*(20.5+zufall()),0,z,1.6,.5,1.6,SCHNEE]); });
  for(let x=-30;x<=30;x+=3.5){ if(Math.abs(x-AX)<3) continue; S.push([x,0,-15.2-zufall(),1.6,.5+zufall()*.3,1.2,SCHNEE]); }
  JZ.viele(sc,GEO.sph,S);
  /* Weg hinter der Tür: festgetretener Schnee, zwei Laternen, helles Abendlicht am Ende */
  const w=gruppe(sc,0,0,0);
  box(w,2.4,.03,22,0xc6d2e8,AX,.012,-25);
  for(let z=-15;z>-36;z-=1.1){ ball(w,.12,0xb4c2dc,AX-.35+((z*7)%2?0:.6),.02,z,1,.12,1.6); }
  [[AX-1.7,-17.5],[AX+1.7,-24]].forEach(e=>{ walze(w,.07,2.3,DUNKEL,e[0],1.15,e[1]); box(w,.34,.44,.34,DUNKEL,e[0],2.5,e[1]); box(w,.26,.34,.26,mat(0xffe0a0,{emissive:0xd09040}),e[0],2.5,e[1]);
    kegel(w,.3,.26,DUNKEL,e[0],2.85,e[1]); ball(w,.22,SCHNEE,e[0],2.96,e[1],1,.45,1); schein(sc,'rgba(255,210,140,.8)',e[0],2.5,e[1]+.1,1.8); });
  JZ.sparsam(w);
  schein(sc,'rgba(255,222,170,.9)',AX,3.2,-37,16);
}

/* ---------- Stube: Boden, Rundholzwände, Fenster, Vordach ---------- */
function stube(k,sc,hinten,links,rechts,d){
  /* Dielenboden der Stube und der Veranda */
  { const t=JZ.dielenBild([150,104,62]); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(36.4/8,11.4/8);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(36.4,11.4),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(0,.01,-8.05); m.receiveShadow=true; sc.add(m); }
  box(d,36.6,.12,.3,HOLZ3,0,.06,-2.3);
  [-14,-6,3,9,15].forEach(x=>ball(d,.5,SCHNEE,x,.02,-2.05,1.6,.22,.5));
  const tex=blockBild();
  /* Rückwand mit Loch für die Tür und das Fenster */
  const bw=(x1,x2,y1,y2)=>JZ.mauer(hinten,tex,x2-x1,y2-y1,.5,(x1+x2)/2,(y1+y2)/2,ZW-.25);
  bw(-18.5,AX-TB/2,0,H); bw(AX-TB/2,AX+TB/2,TH,H); bw(AX+TB/2,FX-1.1,0,H); bw(FX-1.1,FX+1.1,0,1.3); bw(FX-1.1,FX+1.1,3.1,H); bw(FX+1.1,18.5,0,H);
  fenster(hinten,FX,ZW-.25,0);
  /* Seitenwände mit je einem Fenster */
  [-1,1].forEach(v=>{ const par=v<0?links:rechts, X=v*18.25, sw=(z1,z2,y1,y2)=>JZ.mauer(par,tex,.5,y2-y1,z2-z1,X,(y1+y2)/2,(z1+z2)/2);
    sw(-14,SFZ-1.1,0,H); sw(SFZ-1.1,SFZ+1.1,0,1.3); sw(SFZ-1.1,SFZ+1.1,3.1,H); sw(SFZ+1.1,-2.6,0,H);
    fenster(par,X,SFZ,-v*Math.PI/2);
    /* runde Balkenenden an der Vorderkante */
    for(let i=0;i<16;i++){ const y=.2+i*.4, l=walze(par,.19,.5,BLOCKHOLZ,X,y,-2.45); l.rotation.x=Math.PI/2; const e=walze(par,.15,.02,HELLHOLZ,X,y,-2.19); e.rotation.x=Math.PI/2; }
    /* Dachkante mit Schnee oben auf der Wand */
    box(par,1.3,.22,11.9,HOLZ3,X,6.71,-8.2); box(par,1.25,.26,11.8,SCHNEE,X,6.95,-8.2);
    for(let z=-13;z<-3;z+=1.7) ball(par,.34,SCHNEE,X-v*.5,6.92,z,.9,.5,1.4); });
  box(hinten,37.4,.22,1.3,HOLZ3,0,6.71,ZW-.25); box(hinten,37.3,.26,1.2,SCHNEE,0,6.95,ZW-.25);
  for(let x=-17.5;x<18;x+=1.7) ball(hinten,.34,SCHNEE,x,6.92,ZW+.3,1.4,.5,.9);
  /* Kuckucksbrett über dem Holzstapel: kleines Brett mit Dächlein (ohne Uhr), dort sitzt der Kuckuck */
  box(hinten,.92,.75,.04,HELLHOLZ,-.6,2.9,ZW+.03); box(hinten,1.0,.08,.45,HOLZ,-.6,2.52,ZW+.22); [-1,1].forEach(v=>{ box(hinten,.06,.3,.3,HOLZ2,-.6+v*.4,2.34,ZW+.17); const r=box(hinten,.62,.05,.5,HOLZ3,-.6+v*.25,3.32,ZW+.24); r.rotation.z=-v*.5; });
  [[-.95,3.0],[-.25,3.0],[-.6,2.7]].forEach(e=>ball(hinten,.06,0x3a8a3a,e[0],e[1],ZW+.06));
  /* Verandapfosten, Balken und Kopfbänder (der Pfosten bei x 11.2 gehört zum Eiszapfen-Messer) */
  [-16.6,-10.6,-1.5,4.6,16.6].forEach(x=>{ box(d,.32,5.45,.32,HOLZ2,x,2.725,VZ); ball(d,.36,SCHNEE,x,.02,VZ+.25,1.2,.4,1); k.kreis(x,VZ,.3); });
  [-16.6,-10.6,-1.5,4.6,11.2,16.6].forEach(x=>[-1,1].forEach(v=>{ if(Math.abs(x+v*.8)>18) return; strich(d,[x,4.65,VZ],[x+v*.85,5.42,VZ],.07,HOLZ2); }));
  box(d,37.2,.3,.35,HOLZ3,0,5.55,VZ);
  /* Dachbalken über der Stube und hinterer Querbalken */
  [-12,-6,0,6,12].forEach(x=>box(d,.24,.3,7.7,HOLZ3,x,6.45,-9.75));
  box(d,37,.3,.3,HOLZ3,0,6.32,-6.0);
  /* Vordach in sechs Stücken (jedes wird durchsichtig, wenn es die Figur verdeckt), Schnee obendrauf */
  for(let i=0;i<6;i++){ const xc=-18.6+i*6.2+3.1, s=gruppe(sc,0,0,0);
    const b=box(s,6.22,.2,3.9,HOLZ2,xc,6.0,-4.1); b.rotation.x=.22; const w=box(s,6.22,.22,3.85,SCHNEE,xc,6.2,-4.06); w.rotation.x=.22;
    box(s,6.22,.3,.08,HOLZ3,xc,5.6,-2.2);
    for(let j=0;j<5;j++) ball(s,.3,SCHNEE,xc-2.5+j*1.25+zufall()*.3,5.84,-2.14,1.5,.55,.8);
    JZ.sparsam(s); k.verdecker(s,xc,-4.1,3.2); }
  /* Eiszapfen an der Traufe (beim Messer hängen eigene, längere) */
  const E=[];
  for(let x=-18.2;x<18.3;x+=.36){ if(Math.abs(x-11.2)<1.5) continue; const l=.18+zufall()*.55+(zufall()<.15?.4:0); E.push([x+(zufall()-.5)*.1,5.47-l/2,-2.22,.055+zufall()*.025,l,.055,zufall()<.5?EIS:0xe4f4fc,0,Math.PI]); }
  JZ.viele(sc,GEO.cone,E);
}

/* ---------- Ausgang: verschneite Holztür in der Rückwand ---------- */
function baueTuer(k,sc,hinten){
  const X=AX, Z=ZW, r=gruppe(hinten,0,0,0);
  /* dicker Rahmen, Schwelle, Schnee am Rahmen und daneben am Boden */
  [-1,1].forEach(v=>box(r,.28,TH+.1,.62,HOLZ3,X+v*1.18,(TH+.1)/2,Z-.25)); box(r,TB+.6,.34,.66,HOLZ3,X,TH+.12,Z-.25); box(r,TB,.06,.7,HOLZ3,X,.03,Z-.25);
  [-1,1].forEach(v=>{ for(let i=0;i<7;i++) ball(r,.1+(i%2)*.03,SCHNEE,X+v*1.2,.3+i*.42,Z+.1,.8,1.3,.6); ball(r,.42,SCHNEE,X+v*1.55,.03,Z+.32,1.1,.55,.8); });
  verschmelze(r);
  /* Türflügel aus fünf Bohlen, Angel rechts, Zahlenschloss links auf heller Platte */
  const p=lebt(hinten,X+1.04,0,Z-.2), w=gruppe(p,0,0,0);
  for(let i=0;i<5;i++) box(w,.4,TH-.05,.14,i%2?TUERHOLZ:TUERHOLZ2,-.21-i*.415,(TH-.05)/2,0);
  [.5,1.55,2.6].forEach(y=>{ box(w,1.95,.12,.04,EISEN,-.98,y,.09); ball(w,.08,EISEN,-.02,y,.09); [.25,.7,1.15,1.6].forEach(u=>ball(w,.035,METALL2,-u,y,.12)); });
  const zb=box(w,.12,1.25,.04,0x6a4020,-1.04,1.03,.08); zb.rotation.z=.75;
  ring(w,.11,.025,EISEN,-1.86,1.0,.14); ball(w,.05,EISEN,-1.86,1.12,.13);
  box(w,2.08,.12,.2,SCHNEE,-1.04,TH-.02,.02); ball(w,.25,SCHNEE,-.55,.06,.13,2.2,.6,.5); ball(w,.2,SCHNEE,-1.65,.05,.13,1.6,.5,.5);
  [[-.15,2.85],[-1.9,2.8],[-.2,.35]].forEach(e=>ball(w,.12,WEISS,e[0],e[1],.08,1,1,.3));
  box(w,.98,.82,.04,0xfff6e0,-1.6,1.55,.1);
  const zs=JZ.zahlenschloss(w,-1.6,1.55,.24); zs.scale.setScalar(.98);
  verschmelze(w);
  /* Schneekappe auf dem Türsturz und Schneewehe davor: rutschen beim Öffnen herab */
  const kap=lebt(hinten,X,TH+.36,Z-.1); ball(kap,.5,SCHNEE,0,0,0,3.0,.45,.85); [-1,1].forEach(v=>ball(kap,.3,SCHNEE,v*1.3,-.04,.05,1,.7,.9)); ball(kap,.18,SCHNEE,.4,-.16,.32); ball(kap,.14,SCHNEE,-.6,-.15,.3); verschmelze(kap);
  const wehe=lebt(hinten,X,0,Z+.5); ball(wehe,.55,SCHNEE,0,0,0,2.1,.5,.85); ball(wehe,.3,SCHNEE2,.6,.05,.2,1.2,.6,1); verschmelze(wehe);
  const licht=new THREE.PointLight(0xffd8a0,0,14,1.5); licht.position.set(X,2.6,Z-2.6); sc.add(licht);
  return ausgang(k,{ name:'Verschneite Holztür', einfach:'Holz-Tür', steh:[-5.4,-11.2], durch:[X,-16.2], losNach:1.4, warte:.3, blick:{ pitch:.45, zoom:.9 },
    treffer:{x:X,y:1.7,z:Z+.2,b:2.8,h:3.4,t:.8}, schildOben:[X,4.3,Z+.6], glanz:[X-.56,1.55,Z+.55],
    bewege:(auf)=>{ const s=bis1(auf/.4), q=weich((auf-.2)/.75);
      kap.position.set(X,TH+.36-s*s*(TH+.2),Z-.1+s*.9); kap.scale.setScalar(Math.max(.01,1-s*.45)); kap.visible=s<.98;
      wehe.scale.set(1,Math.max(.05,1-s*.85),1); wehe.position.z=Z+.5+s*.35;
      p.rotation.y=-q*1.6; licht.intensity=1.5*auf; } });
}

/* ---------- Deko in der Stube ---------- */
function stubeDeko(k,sc,links,rechts,d){
  /* Holzstapel links neben dem Kamin */
  { for(let r=0;r<4;r++) for(let i=0;i<5-r;i++){ const l=walze(d,.15,.85,i%2?HOLZ2:BLOCKHOLZ,-1.25+i*.3+r*.15,.15+r*.27,-12.9); l.rotation.x=Math.PI/2; const e=walze(d,.12,.02,HELLHOLZ,-1.25+i*.3+r*.15,.15+r*.27,-12.47); e.rotation.x=Math.PI/2; } }
  k.kasten(-.6,-12.9,1.7,.95);
  /* Teppich in der Mitte */
  box(d,4.6,.02,3.0,0xa8323a,-3.6,.025,-8.0); [-1.1,-.4,.4,1.1].forEach(z=>box(d,4.6,.024,.16,CREME,-3.6,.03,-8.0+z));
  for(let x=-5.8;x<=-1.4;x+=.25) [-1,1].forEach(v=>box(d,.04,.02,.16,CREME,x,.025,-8.0+v*1.56));
  /* kleine Decke vor dem Kamin, darauf schläft die Katze */
  box(d,1.6,.025,1.0,0x3a6a9a,.3,.03,-10.8); box(d,1.4,.027,.8,0x5a8aba,.3,.032,-10.8);
  /* Schaukelstuhl am Feuer mit Decke, daneben ein Korb mit Wollknäueln */
  { const g=gruppe(d,6.4,0,-10.2); g.rotation.y=Math.atan2(2.5-6.4,-12.7+10.2);
    [-1,1].forEach(v=>{ box(g,.06,.06,1.3,HOLZ3,v*.3,.07,0); const a=box(g,.06,.06,.3,HOLZ3,v*.3,.13,.76); a.rotation.x=-.45; const b=box(g,.06,.06,.3,HOLZ3,v*.3,.13,-.76); b.rotation.x=.45;
      [-.25,.25].forEach(z=>box(g,.06,.44,.06,HOLZ,v*.3,.3,z)); const pf=box(g,.06,1.2,.06,HOLZ,v*.32,1.05,-.33); pf.rotation.x=-.15; box(g,.08,.06,.6,HOLZ,v*.35,.82,0); });
    box(g,.7,.08,.65,HOLZ,0,.52,0); for(let i=0;i<4;i++){ const s=box(g,.06,.85,.03,HELLHOLZ,-.21+i*.14,1.05,-.33); s.rotation.x=-.15; } box(g,.74,.1,.08,HOLZ,0,1.62,-.42);
    const dk=box(g,.66,.75,.05,0x3a8a5a,0,1.08,-.27); dk.rotation.x=-.15; [-.2,.2].forEach(x=>{ const q=box(g,.12,.75,.052,0xf2c14e,x,1.08,-.27); q.rotation.x=-.15; });
    ball(g,.25,ROT,0,.62,.05,1.1,.35,1); }
  k.kreis(6.4,-10.2,.7);
  { rohr(d,.32,.26,.32,0xc89a50,5.0,.16,-8.9,12); [[0,0,ROT],[.14,.08,BLAU],[-.12,.1,GELB],[.02,-.14,GRUEN]].forEach(e=>ball(d,.12,e[2],5.0+e[0],.38,-8.9+e[1])); }
  k.kreis(5.0,-8.9,.4);
  /* runder Tisch mit Teekanne, Tassen und Plätzchen, zwei Stühle */
  { const X=9.0, Z=-6.6; walze(d,.85,.08,HELLHOLZ,X,.8,Z); walze(d,.88,.02,0xf4ecd6,X,.85,Z); walze(d,.1,.76,HOLZ2,X,.38,Z); walze(d,.4,.06,HOLZ2,X,.03,Z);
    ball(d,.18,0xc0303a,X,1.0,Z+.1,1.15,.9,1.15); ball(d,.06,0xc0303a,X,1.18,Z+.1); strich(d,[X+.15,.98,Z+.1],[X+.32,1.08,Z+.1],.03,0xc0303a); const hg=ring(d,.1,.022,0xc0303a,X-.2,1.0,Z+.1); hg.rotation.y=0;
    [[-.45,-.25,BLAU],[.4,-.3,GELB],[-.3,.45,WEISS]].forEach(e=>{ walze(d,.07,.1,e[2],X+e[0],.91,Z+e[1]); walze(d,.1,.01,WEISS,X+e[0],.865,Z+e[1]); });
    walze(d,.22,.02,WEISS,X+.35,.87,Z+.35); for(let i=0;i<5;i++) walze(d,.05,.02,0xd8a050,X+.35+Math.cos(i*1.25)*.12,.89,Z+.35+Math.sin(i*1.25)*.12);
    [-1,1].forEach(v=>{ const c=gruppe(d,X+v*1.35,0,Z); c.rotation.y=-v*Math.PI/2; box(c,.46,.06,.46,HOLZ,0,.46,0); [-1,1].forEach(a=>[-1,1].forEach(b=>box(c,.05,.46,.05,HOLZ2,a*.2,.23,b*.2))); box(c,.46,.5,.06,HOLZ,0,.75,-.21); box(c,.38,.08,.38,ROT,0,.52,0); k.kreis(X+v*1.35,Z,.4); }); }
  k.kreis(9.0,-6.6,1.0);
  /* Ofenbank mit Kissen unter dem rechten Fenster */
  { box(d,.9,.42,2.6,HOLZ,17.0,.21,-8.6); box(d,.95,.06,2.7,HOLZ2,17.0,.44,-8.6); [-.65,.65].forEach(z=>{ box(d,.8,.14,1.2,0x2a5a9a,17.0,.54,-8.6+z); box(d,.2,.6,1.15,z<0?ROT:GELB,17.42,.86,-8.6+z); }); }
  k.kasten(17.0,-8.6,1.0,2.8);
  /* Wandbretter mit Gläsern und Töpfchen (links und rechts hinten) */
  [[links,-17.8,1],[rechts,17.8,-1]].forEach(e=>{ const par=e[0], x=e[1], v=e[2]; box(par,.4,.07,2.0,HOLZ,x,2.3,-11.6); [-.7,.7].forEach(z=>box(par,.25,.25,.06,HOLZ2,x-v*.08,2.15,-11.6+z));
    [[-.75,ROT],[-.35,GELB],[.05,0x8ac04a],[.45,ORANGE],[.8,0x9a5ac0]].forEach((j,i)=>{ walze(par,.11,.28,j[1],x+v*.05,2.48,-11.6+j[0]); walze(par,.12,.06,i%2?WEISS:0xe0d0b0,x+v*.05,2.65,-11.6+j[0]); }); });
  /* Skier an der linken Wand */
  [-4.35,-4.8].forEach((z,i)=>{ const s=box(links,.05,1.95,.14,i?BLAU:ROT,-17.86,1.0,z); s.rotation.x=i?.05:-.04; ball(links,.08,i?BLAU:ROT,-17.84,1.98,z,.6,1,.9); });
  k.kasten(-17.8,-4.6,.4,.8);
  /* zwei Hängelampen an den Dachbalken mit warmem Licht */
  [[-12,-7],[12,-7]].forEach(e=>{ JZ.lampe(d,e[0],4.45,e[1],0x8a3a2a,1.85); const l=new THREE.PointLight(0xffc888,.7,15,1.5); l.position.set(e[0],4.1,e[1]); sc.add(l); });
  /* Laterne am Verandapfosten */
  { const g=gruppe(d,-1.5,0,VZ+.3); box(g,.06,.06,.3,EISEN,0,4.2,-.1); box(g,.3,.4,.3,DUNKEL,0,3.95,.1); box(g,.22,.3,.22,mat(0xffe0a0,{emissive:0xd09040}),0,3.95,.1); kegel(g,.26,.22,DUNKEL,0,4.27,.1); }
  schein(sc,'rgba(255,210,140,.75)',-1.5,3.95,VZ+.45,1.6);
}

/* ---------- Garten: Zaun, Hügel, Bäume, Schnee ---------- */
function garten(k,sc,links,rechts,d){
  /* Zaun links, rechts und vorn mit Schneehauben (ohne Tor) */
  const zaun=(par,x1,z1,x2,z2)=>{ const L=Math.hypot(x2-x1,z2-z1), n=Math.round(L/1.5), dr=Math.atan2(-(z2-z1),x2-x1);
    for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n, z=z1+(z2-z1)*i/n; box(par,.14,1.1,.14,HOLZ2,x,.55,z); ball(par,.12,SCHNEE,x,1.13,z,1,.6,1); }
    [.45,.85].forEach(y=>{ const r=box(par,L,.1,.06,HOLZ,(x1+x2)/2,y,(z1+z2)/2); r.rotation.y=dr; }); const s=box(par,L,.06,.1,SCHNEE,(x1+x2)/2,.93,(z1+z2)/2); s.rotation.y=dr; };
  zaun(links,-17.8,-2.1,-17.8,13.8); zaun(rechts,17.8,-2.1,17.8,13.8); zaun(d,-17.8,13.8,17.8,13.8);
  /* verschneite Tannen im Garten (durchsichtig, wenn sie die Figur verdecken) */
  [[-16.8,4.2,5.4,1.3],[16.9,5.6,5.8,1.3],[-16.9,12.4,4.6,1.2]].forEach(e=>{ const t=schneetanne(sc,e[0],e[1],e[2]); JZ.sparsam(t); k.verdecker(t,e[0],e[1],1.4); k.kreis(e[0],e[1],e[3]); });
  /* Tannen gleich hinter dem Zaun */
  [[-20.6,1.0,7],[-21.2,6.4,8],[-20.4,10.6,6.5],[20.8,-.4,7.5],[21.2,9.2,8],[20.4,13.4,6],[-12,17,7],[-4,17.6,6.5],[6,17.2,7.5],[14,17.4,6.8],[-20.8,15.8,7],[21.0,3.4,6.4]].forEach(e=>schneetanne(Math.abs(e[0])>19?(e[0]<0?links:rechts):d,e[0],e[1],e[2]));
  /* verschneite Büsche am Rand */
  [[-15.6,13.4],[-7.2,13.5],[1.4,13.6],[9.8,13.4],[15.8,13.5],[-17.3,-1.6],[17.3,-1.4]].forEach((e,i)=>{ const g=gruppe(d,e[0],0,e[1]); ball(g,.6,TANNE2,0,.4,0,1.2,.8,1); ball(g,.45,TANNE,.5,.3,.1,1,.8,1); ball(g,.58,SCHNEE,0,.68,0,1.2,.45,1); ball(g,.4,SCHNEE,.5,.55,.1,1,.45,1); });
  k.kreis(-17.3,-1.6,.6); k.kreis(17.3,-1.4,.6);
  /* Schneehaufen im Garten */
  ball(d,1.0,SCHNEE,-16.3,0,8.6,1.1,.6,1); ball(d,.6,SCHNEE2,-15.8,0,9.4,1,.5,1); k.kreis(-16.3,8.6,1.0);
  /* Rodelhügel mit Rutschspur */
  ball(d,HR,SCHNEE,HX,0,HZ,1,HH/HR,1); ball(d,1.2,SCHNEE2,HX+1.6,0,HZ+1.4,1,.6,1);
  for(let x=11.0;x<HX;x+=.3){ const a=Math.atan2(hy(x+.15,1.4)-hy(x-.15,1.4),.3), s=box(d,.32,.03,.7,0xd0dcef,x,hy(x,1.4)+.012,1.4); s.rotation.z=a; }
  k.kreis(HX,HZ,2.7);
  /* Schneehaufen beim Schneeschipper */
  ball(d,.6,SCHNEE,-10.1,.08,-.6,1.2,.6,1); k.kreis(-10.1,-.6,.55);
  /* vorderer Garten dichter: junge verschneite Tannen, Steine mit Schneehauben, Schneeball-Haufen, Holzstoß, Büsche */
  [[-1.6,12.5,3.0],[6.6,12.6,3.4],[2.2,12.9,2.4]].forEach(e=>{ const t=schneetanne(sc,e[0],e[1],e[2]); JZ.sparsam(t); k.verdecker(t,e[0],e[1],1.0); k.kreis(e[0],e[1],.7); });
  [[-3.6,8.8,.42],[9.4,6.6,.36],[-.9,11.0,.3],[4.6,10.2,.32]].forEach(e=>{ ball(d,e[2],STEIN2,e[0],e[2]*.3,e[1],1.3,.85,1.1); ball(d,e[2]*.6,STEIN2,e[0]+e[2]*.9,e[2]*.15,e[1]+e[2]*.3,1.2,.8,1); ball(d,e[2]*.85,SCHNEE,e[0]-e[2]*.1,e[2]*.82,e[1]-e[2]*.05,1.2,.5,1.0); ball(d,e[2]*.5,SCHNEE,e[0]+e[2]*.6,0,e[1]+e[2]*.7,1.4,.4,1.2); k.kreis(e[0],e[1],e[2]+.1); });
  { const P=[[0,0],[.42,0],[-.42,0],[.21,.36],[-.21,.36],[0,-.36],[.21,.72,1],[-.21,.72,1],[0,1.0,2]];
    P.forEach(e=>ball(d,.21,SCHNEE,2.6+e[0],.2+(e[2]?e[2]*.32:0),8.4+(e[2]?0:e[1]))); ball(d,.2,SCHNEE,3.3,.18,9.1); ball(d,.18,SCHNEE,1.9,.16,7.8); k.kreis(2.6,8.5,.65); }
  { const g=gruppe(d,11.6,0,12.8); for(let r=0;r<3;r++) for(let i=0;i<5-r;i++){ const l=walze(g,.17,1.4,i%2?HOLZ3:HOLZ,(i-(4-r)/2)*.36,.17+r*.31,0); l.rotation.x=Math.PI/2; ball(g,.12,0xe8c890,(i-(4-r)/2)*.36,.17+r*.31,.71,1,1,.15); }
    ball(g,.5,SCHNEE,0,.98,0,1.3,.22,1.15); [-.55,.55].forEach(x=>ball(g,.22,SCHNEE,x,.7,.5,1.2,.4,.8)); [-1,1].forEach(v=>box(g,.1,1.1,.1,HOLZ2,v*1.0,.55,0)); }
  k.kasten(11.6,12.8,2.2,1.5);
  [[-6.2,12.6],[-4.4,12.9],[2.0,11.2]].forEach(e=>{ const g=gruppe(d,e[0],0,e[1]); ball(g,.5,TANNE2,0,.34,0,1.2,.8,1); ball(g,.38,TANNE,.48,.26,.12,1,.8,1); ball(g,.34,TANNE2,-.42,.22,-.1,1,.8,1); ball(g,.48,SCHNEE,0,.64,0,1.15,.42,1); ball(g,.32,SCHNEE,.48,.5,.12,1,.42,1); ball(g,.28,SCHNEE,-.42,.44,-.1,1,.42,1); });
  /* Fußspuren im Schnee */
  for(let i=0;i<14;i++) ball(d,.09,0xc4d0e6,-.3+(i%2)*.35,.01,-1.6+i*.75,1,.15,1.5);
}

/* ---------- Leben ---------- */
function katzeSchlaeft(k,sc,x,z,dreh){
  const o=lebt(sc,x,.04,z); o.rotation.y=dreh; const F=0xe08a30, D=0xa85a18, W=0xf6ead8;
  const rumpf=lebt(o,0,0,0); ball(rumpf,.4,F,0,.24,0,1.5,.55,.85); [-.3,0,.3].forEach(xx=>ball(rumpf,.3,D,xx,.3,0,.18,.7,.9)); ball(rumpf,.2,W,.2,.17,.2,1.2,.5,.6); verschmelze(rumpf);
  const kopf=lebt(o,.62,.3,0); ball(kopf,.22,F,0,.04,0); ball(kopf,.1,W,.17,-.01,0,.8,.7,1.1); ball(kopf,.025,0xe0707a,.25,.03,0);
  [-1,1].forEach(v=>{ kegel(kopf,.08,.16,F,-.02,.25,v*.12); box(kopf,.02,.015,.08,SCHWARZ,.19,.09,v*.09); }); verschmelze(kopf);
  const pf=lebt(o,.55,.07,0); [-1,1].forEach(v=>ball(pf,.08,W,0,0,v*.12,1.5,.7,.9)); verschmelze(pf);
  const sw=lebt(o,-.55,.12,0); [[-.12,.12],[-.05,.32],[.15,.42],[.38,.42]].forEach((e,i)=>ball(sw,.08,i===3?D:F,e[0],0,e[1],1.3,.8,1.3)); verschmelze(sw);
  k.kreis(x,z,.5);
  k.anim.push(t=>{ const u=(t%12)/12, st=u>.72?Math.sin((u-.72)/.28*Math.PI):0;
    rumpf.scale.y=1+Math.sin(t*1.8)*.04; kopf.position.y=.3+st*.2; kopf.rotation.z=st*.35; pf.position.x=.55+st*.3; sw.rotation.y=Math.sin(t*.8)*.25-st*.3; });
}
/* Reh, schaut nach +x; Hals und Kopf neigen sich zum Heu */
function reh(k,sc,x,z,dreh,p){
  const o=lebt(sc,x,0,z); o.rotation.y=dreh; const r=gruppe(o,0,0,0);
  ball(r,.45,REH,0,1.0,0,1.45,.75,.72); ball(r,.17,WEISS,-.62,1.05,0,.55,.9,.9); ball(r,.07,REH,-.68,1.16,0);
  [[.42,.16],[.42,-.16],[-.42,.16],[-.42,-.16]].forEach(e=>{ walze(r,.055,.86,REH2,e[0],.43,e[1]); ball(r,.06,SCHWARZ,e[0],.03,e[1]); });
  verschmelze(r);
  const hals=lebt(o,.5,1.12,0);
  ball(hals,.13,REH,.12,.25,0,1,1.8,1); ball(hals,.17,REH,.32,.55,0,1.5,.95,.9); ball(hals,.09,REH2,.54,.5,0); ball(hals,.045,SCHWARZ,.62,.51,0); ball(hals,.08,WEISS,.38,.44,0,1.3,.6,1);
  [-1,1].forEach(v=>{ ball(hals,.035,SCHWARZ,.38,.62,v*.12); const oh=ball(hals,.1,REH,.2,.76,v*.13,.45,1.2,.3); oh.rotation.x=v*.4; });
  verschmelze(hals);
  k.anim.push(t=>{ const u=Math.sin(t*.6+p); hals.rotation.z=u>0?-Math.min(1,u*1.6)*.95:u*.15; o.rotation.y=dreh+Math.sin(t*.3+p)*.05; });
  k.kreis(x,z,.75);
}
function leben(k,sc){
  /* Katze vor dem Kamin */
  katzeSchlaeft(k,sc,.2,-10.8,.25);
  /* Oma am Tisch, sie gießt Tee ein */
  { const f=JZ.person(k,sc,9.0,-8.1,0,{ farbe:0x8a3a5a, rock:true, haar:0xdcdcdc, phase:1 }); schal(f,0xe8a830); k.kreis(9.0,-8.1,.45); }
  /* Dampf aus der Teekanne */
  { const g=lebt(sc,9.0,1.15,-6.5), Q=[0,1,2,3,4].map(()=>ball(g,1,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),0,0,0));
    k.anim.push(t=>{ Q.forEach((m,i)=>{ const u=(t*.45+i/5)%1; m.position.set(Math.sin(u*6+i)*.07,u*.9,0); m.scale.setScalar(.05+u*.13); m.material.opacity=.5*(1-u); }); }); }
  /* Rauch aus dem Schornstein */
  { const g=lebt(sc,2.5,7.4,-12.95), Q=[0,1,2,3].map(()=>ball(g,1,new THREE.MeshBasicMaterial({color:0xd8dce6,transparent:true,opacity:.5,depthWrite:false}),0,0,0));
    k.anim.push(t=>{ Q.forEach((m,i)=>{ const u=(t*.2+i/4)%1; m.position.set(u*1.6,u*3.2,-u*.4); m.scale.setScalar(.3+u*.7); m.material.opacity=.45*(1-u); }); }); }
  /* Kuckuck auf seinem Brett */
  { const ku=JZ.kuckuck(k.wand('hinten'),-.6,2.56,ZW+.22,-Math.PI/2);
    k.anim.push(t=>{ ku.g.rotation.y=-Math.PI/2+Math.sin(t*.6)*.45; ku.g.position.y=2.56+Math.max(0,Math.sin(t*1.7))*.05; const f=Math.sin(t*2.3)>.75?Math.sin(t*20)*.7:0; ku.fluegel[0].rotation.x=-f; ku.fluegel[1].rotation.x=f; }); }
  /* Mann schippt Schnee vor der Veranda */
  { const f=JZ.person(null,sc,-8.5,-1.2,-Math.PI/2,{ farbe:0x3a6a3a, hose:0x3b4a6b, haar:0x5a3a1a, kappe:0xc0303a, ruhig:true }); schal(f,GELB);
    strich(f.rumpf,[0,1.0,.3],[0,.25,1.05],.04,HOLZ); box(f.rumpf,.3,.05,.05,HOLZ3,0,1.02,.28); const bl=box(f.rumpf,.5,.04,.45,0xd84a2a,0,.17,1.2); bl.rotation.x=.25; ball(f.rumpf,.18,SCHNEE,0,.25,1.2,1.3,.5,1.1);
    k.anim.push(t=>{ const u=Math.sin(t*1.6); f.rumpf.rotation.x=.18+u*.14; f.armL.rotation.x=f.armR.rotation.x=-.85-u*.2; f.kopf.rotation.y=Math.sin(t*.5)*.2; });
    k.kreis(-8.5,-1.2,.45); }
  /* Mutter und Kind gehen vor der Veranda spazieren */
  const WEG=[[-1.5,-.9],[8.6,-.9],[8.6,-.1],[-1.5,-.1]];
  schal(geher(k,{ farbe:0x2a6a8a, rock:true, haar:0x8a4a1c, kappe:ROT },WEG,.8,1.6),WEISS);
  schal(geher(k,{ farbe:GELB, hose:0x3a5a8a, haar:0x3a2a1a, kappe:BLAU },WEG,.8,0,true),ROT);
  /* Kind oben auf dem Rodelhügel winkt */
  { const f=JZ.kind(k,sc,15.7,2.1,-.7,{ farbe:0x3a9a4a, hose:0x3a4a6b, haar:0x8a5a2a, kappe:GELB, winkt:true, phase:2 }); f.g.position.y=hy(15.7,2.1); schal(f,ROT); }
  /* Kind rodelt auf dem Po-Rutscher hinab und stapft wieder hinauf */
  { const c=lebt(sc,0,0,0), s=gruppe(c,0,0,0), J=LILA;
    walze(s,.42,.06,ROT,0,.04,0); [-1,1].forEach(v=>{ box(s,.5,.14,.14,0x3a4a6b,-.25,.16,v*.1); ball(s,.09,HOLZ3,-.52,.17,v*.1,1.3,1,1); });
    rohr(s,.17,.22,.5,J,.05,.4,0,12); ball(s,.19,HAUT,.05,.86,0); ball(s,.2,ORANGE,.05,.93,0,1,.75,1); ball(s,.07,WEISS,.05,1.12,0); [-1,1].forEach(v=>ball(s,.025,SCHWARZ,-.12,.9,v*.07));
    const sr=ring(s,.15,.05,ROT,.05,.66,0); sr.rotation.x=Math.PI/2;
    [-1,1].forEach(v=>{ strich(s,[.05,.6,v*.15],[-.15,.9,v*.32],.06,J); ball(s,.07,ROT,-.17,.93,v*.33); });
    verschmelze(s);
    const st=JZ.kind(k,c,0,0,0,{ farbe:J, hose:0x3a4a6b, haar:0x3a2a1a, kappe:ORANGE, ruhig:true });
    { const tl=walze(st.armR,.36,.05,ROT,.2,-.55,0); tl.rotation.z=Math.PI/2; }
    k.anim.push(t=>{ const u=(t%7.5)/7.5; let x, z, sitzt=true;
      if(u<.3){ const e=u/.3; x=14.2-3.4*e*e; z=1.4; }
      else if(u<.4){ x=10.8; z=1.4; }
      else { x=10.8+3.4*(u-.4)/.6; z=2.1; sitzt=false; }
      const y=hy(x,z); c.position.set(x,y,z); s.visible=sitzt; st.g.visible=!sitzt;
      if(sitzt){ c.rotation.y=0; s.rotation.z=Math.atan2(hy(x+.05,z)-hy(x-.05,z),.1); }
      else { c.rotation.y=Math.PI/2; st.armL.rotation.x=Math.sin(t*8)*.5; c.position.y=y+Math.abs(Math.sin(t*8))*.03; } }); }
  /* zwei Rehe an der Futterkrippe */
  reh(k,sc,11.6,9.7,0,0); reh(k,sc,16.5,9.8,Math.PI,2.1);
  /* Schneefall: im Garten, hinter der Hütte und vor den Seitenfenstern (nicht in der Stube) */
  JZ.rieseln(k,sc,280,[0xffffff,0xeef4ff],.05,.8,-26,26,-1.6,22,12);
  JZ.rieseln(k,sc,130,[0xffffff],.05,.8,-24,24,-30,-14.4,12);
  JZ.rieseln(k,sc,50,[0xffffff],.05,.8,18.8,26,-14,-1.6,10);
  JZ.rieseln(k,sc,50,[0xffffff],.05,.8,-26,-18.8,-14,-1.6,10);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  JZ.freiluft(k,{ boden:false, himmelLicht:0xb4c4f0, grund:0x8088a8, staerke:.66, sonne:0xffc8a8, sonneStaerke:.36 });
  const hinten=k.wand('hinten'), links=k.wand('links'), rechts=k.wand('rechts'), d=gruppe(sc,0,0,0);
  umgebung(k,sc);
  stube(k,sc,hinten,links,rechts,d);
  const tuer=baueTuer(k,sc,hinten);
  stubeDeko(k,sc,links,rechts,d);
  garten(k,sc,links,rechts,d);
  leben(k,sc);
  [hinten,links,rechts].forEach(verschmelze);
  JZ.sparsam(d);
  return { tuer, start:[-.4,4.6], pitch:.42 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-16.6,-12.4],[-9.8,-12.4],[-3.4,-10.4],[5.4,-12.6],[11.2,-12.6],[16.6,-12.2],[-16.6,-5.6],[-6.4,-5.2],[2.4,-6.2],[13.6,-4.6],
  [-15.6,.4],[-8.0,2.8],[1.2,3.2],[9.2,2.4],[11.6,6.4],[-15.0,11.4],[-3.2,11.8],[4.6,8.4],[9.6,12.2],[16.6,12.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:2.5, z:-12.7, steh:[2.5,-10.4], kasten:[3.6,1.8], treffer:[3.8,4.2,1.8], baue(g,k){ /* 1 Kamin: gemauert, mit Kaminsims, Feuer flackert */
      const ST=JZ.steinBild(150,40,true);
      JZ.mauer(g,ST,.85,1.95,1.6,-1.275,.975,0); JZ.mauer(g,ST,.85,1.95,1.6,1.275,.975,0); JZ.mauer(g,ST,1.7,.75,1.6,0,1.575,0);
      JZ.mauer(g,ST,2.6,4.8,1.1,0,4.5,-.25); box(g,2.8,.2,1.3,STEIN2,0,7.0,-.25); box(g,2.7,.25,1.2,SCHNEE,0,7.2,-.25);
      box(g,1.7,1.2,.1,0x1a0f08,0,.6,-.7); box(g,1.7,.05,1.4,0x1a0f08,0,1.18,0); box(g,1.7,.06,1.5,0x2a1a10,0,.03,0);
      box(g,3.8,.08,.9,STEIN2,0,.04,1.2);
      box(g,3.9,.16,.6,HOLZ3,0,2.03,.12); box(g,3.9,.06,.06,HOLZ2,0,1.93,.42);
      /* auf dem Sims: Gläser, Tannenzapfen-Schale, kleine Holztanne, Zweig mit Beeren */
      walze(g,.12,.3,0x3a7ac8,-1.5,2.26,.1); walze(g,.1,.24,0x3a9a4a,-1.2,2.23,.15); walze(g,.25,.06,HOLZ,1.2,2.14,.15); [-.1,0,.1].forEach((x,i)=>ball(g,.07,BRAUN,1.2+x,2.2,.15+(i-1)*.04,1,1.3,1));
      kegel(g,.18,.45,TANNE,1.65,2.33,.1); walze(g,.04,.08,HOLZ2,1.65,2.15,.1);
      for(let i=0;i<9;i++){ const x=-1.7+i*.42; ball(g,.1,i%2?TANNE:TANNE2,x,2.02,.44,1.6,.6,.7); if(i%2===0) ball(g,.04,ROT,x+.1,1.97,.5); }
      /* Holzscheite, Glut und Flammen */
      [.3,-.3].forEach(a=>{ const l=walze(g,.12,1.2,HOLZ3,0,.18,.1); l.rotation.z=Math.PI/2; l.rotation.y=a; });
      ball(g,.35,basis(GLUT),0,.12,.05,1.6,.3,1);
      const fl=lebt(g,0,.15,.05), F=[[-.3,.7,0xff7a1a],[0,.95,0xff7a1a],[.3,.6,0xff7a1a],[-.12,.55,0xffd050],[.14,.5,0xffd050]].map((e,i)=>{ const f=kegel(fl,i<3?.2:.11,e[1],basis(e[2]),e[0],e[1]/2,i<3?0:.08); f.castShadow=false; return [f,e[1]]; });
      const gl=schein(g,'rgba(255,160,60,.85)',0,.6,.55,2.6);
      flacker(k,2.5,1.0,-11.5,0xffa050,1.7,16);
      k.anim.push(t=>{ F.forEach((e,i)=>{ const a=1+Math.sin(t*13+i*1.7)*.16+Math.sin(t*7.3+i)*.1; e[0].scale.y=e[1]*a; e[0].position.y=e[1]*a/2; }); const s=2.6+Math.sin(t*9)*.2; gl.scale.set(s,s,1); }); } },
  { x:-3.5, z:3.2, steh:[-3.5,5.0], kasten:[2.8,1.2], treffer:[3.0,1.2,1.3], baue(g){ /* 2 Schlitten: Holzschlitten mit Metallkufen und Zugseil */
      [-1,1].forEach(v=>{ box(g,2.0,.07,.08,KUFE,-.05,.08,v*.42); const c=ring(g,.28,.04,KUFE,.95,.36,v*.42,Math.PI); c.rotation.z=-Math.PI/2;
        [-.8,-.1,.6].forEach(x=>box(g,.08,.36,.08,HOLZ,x,.28,v*.42)); box(g,1.9,.08,.1,HOLZ,-.05,.48,v*.42); });
      for(let i=0;i<6;i++) box(g,.24,.06,1.0,i%2?HELLHOLZ:0xd8a060,-.85+i*.32,.54,0);
      box(g,.08,.08,.95,HOLZ,.98,.62,0);
      strich(g,[1.0,.62,.38],[1.5,.05,.1],.025,ROT); strich(g,[1.0,.62,-.38],[1.5,.05,.1],.025,ROT); strich(g,[1.5,.05,.1],[2.0,.03,.45],.025,ROT);
      box(g,.6,.08,.7,ROT,-.35,.61,0); box(g,.6,.085,.12,WEISS,-.35,.61,0);
      ball(g,.18,SCHNEE,.45,.6,.2,1.4,.4,1.2); [-1,1].forEach(v=>ball(g,.3,SCHNEE,-.6,.02,v*.65,2,.3,.6)); } },
  { x:5.0, z:2.6, steh:[5.0,4.6], r:.95, treffer:[2.0,3.4,1.8], baue(g,k){ /* 3 Schneemann: Kohleaugen, Karottennase, Schal, Mütze, Zweigarme und Besen */
      ball(g,1.1,SCHNEE2,0,.02,0,1,.12,1); ball(g,.9,SCHNEE,0,.72,0,1,.85,1); ball(g,.62,SCHNEE,0,1.82,0); ball(g,.42,SCHNEE,0,2.68,0);
      [-1,1].forEach(v=>ball(g,.055,SCHWARZ,v*.14,2.78,.37));
      const n=kegel(g,.07,.42,ORANGE,0,2.68,.6); n.rotation.x=Math.PI/2;
      for(let i=-2;i<=2;i++) ball(g,.035,SCHWARZ,i*.08,2.53+i*i*.014,.38);
      [1.62,1.84,2.06].forEach(y=>ball(g,.06,SCHWARZ,0,y,Math.sqrt(Math.max(0,.62*.62-(y-1.82)*(y-1.82)))+.01));
      const sr=ring(g,.4,.11,ROT,0,2.3,0); sr.rotation.x=Math.PI/2;
      const se=box(g,.22,.62,.08,ROT,.22,1.98,.46); se.rotation.z=.15; [1.82,2.0].forEach(y=>box(g,.23,.06,.085,WEISS,.22+(y-1.98)*-.15,y,.46));
      ball(g,.4,BLAU,0,2.9,0,1,.75,1); const rr=ring(g,.39,.08,0x2a4a9a,0,2.86,0); rr.rotation.x=Math.PI/2; ball(g,.12,WEISS,0,3.26,0);
      strich(g,[.55,1.95,0],[1.15,2.45,.05],.035,HOLZ3); strich(g,[1.0,2.32,.04],[1.2,2.32,.15],.02,HOLZ3); strich(g,[-.55,1.95,0],[-1.1,2.3,.1],.035,HOLZ3); strich(g,[-.95,2.22,.08],[-1.1,2.42,.0],.02,HOLZ3);
      strich(g,[1.3,0,.25],[1.08,2.2,.12],.045,HOLZ); rohr(g,.24,.08,.55,STROH,1.05,2.45,.1,10);
      k.verdecker(g,5.0,2.6,1.0); } },
  { x:-12.8, z:ZW, wand:'hinten', steh:[-12.8,-11.6], treffer:[3.2,1.9,.6], trefferY:1.0, baue(g){ /* 4 Mütze-und-Schal-Brett: Wandbrett mit Haken, bunte Mützen und Schals */
      box(g,3.0,.3,.1,HOLZ2,0,2.6,.06); box(g,3.1,.06,.35,HOLZ,0,2.85,.18); [-1.3,1.3].forEach(x=>box(g,.06,.22,.3,HOLZ2,x,2.72,.15));
      box(g,.3,.12,.25,ROT,-.9,2.94,.18); box(g,.3,.12,.25,0x3a9a4a,-.5,2.94,.18);
      [-1.2,-.6,0,.6,1.2].forEach(x=>{ const p=walze(g,.04,.22,HOLZ3,x,2.5,.2); p.rotation.x=Math.PI/2; ball(g,.06,HOLZ3,x,2.5,.31); });
      const muetze=(x,c,c2)=>{ ball(g,.22,c,x,2.22,.3,1,1.2,.55); box(g,.44,.12,.16,c2,x,1.98,.3); ball(g,.09,c2,x,2.5,.34); };
      const schalH=(x,c,c2,l)=>{ [-1,1].forEach(v=>{ const len=l+(v>0?-.2:0); box(g,.2,len,.05,c,x+v*.1,2.45-len/2,.3+v*.02); for(let y=2.3;y>2.45-len+.1;y-=.22) box(g,.205,.06,.055,c2,x+v*.1,y,.3+v*.02);
        for(let i=0;i<3;i++) box(g,.03,.1,.03,c,x+v*.1-.06+i*.06,2.45-len-.05,.3+v*.02); }); };
      muetze(-1.2,ROT,WEISS); schalH(-.6,BLAU,WEISS,1.3); schalH(0,GELB,ORANGE,1.1); muetze(.6,0x3a9a4a,GELB); schalH(1.2,ORANGE,ROT,1.2);
      /* Fäustlinge an einer Schnur und Winterstiefel darunter */
      strich(g,[.45,2.05,.36],[.75,2.05,.36],.01,WEISS); [.45,.75].forEach(x=>{ box(g,.14,.2,.06,ROT,x,1.93,.36); box(g,.06,.08,.06,ROT,x+.07,1.97,.36); });
      [[-.6,.62],[-.25,.7],[.5,.6],[.85,.68]].forEach((e,i)=>{ box(g,.2,.42,.26,i<2?0x5a3a2a:0x2a3a5a,e[0],.21,e[1]); box(g,.2,.14,.42,i<2?0x5a3a2a:0x2a3a5a,e[0],.07,e[1]+.1); box(g,.22,.08,.28,WEISS,e[0],.43,e[1]); }); } },
  { x:-12.6, z:1.2, steh:[-12.6,3.1], r:.5, treffer:[1.6,2.9,1.4], baue(g,k){ /* 5 Futterhäuschen auf einem Pfahl, Vögel picken */
      ball(g,.45,SCHNEE,0,.04,0,1,.3,1); walze(g,.07,1.75,HOLZ2,0,.875,0);
      box(g,1.1,.07,.9,HOLZ,0,1.78,0); [-1,1].forEach(v=>{ box(g,1.1,.1,.05,HOLZ2,0,1.84,v*.43); box(g,.05,.1,.9,HOLZ2,v*.53,1.84,0); });
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.07,.55,.07,HOLZ2,a*.48,2.08,b*.38)));
      [-1,1].forEach(v=>{ const r=box(g,.74,.06,1.2,ROT,v*.3,2.52,0); r.rotation.z=-v*.6; const s=box(g,.68,.08,1.16,SCHNEE,v*.32,2.6,0); s.rotation.z=-v*.6; });
      for(let i=0;i<16;i++) ball(g,.035,[GELB,0xc8963a,0xe8d080][i%3],-.35+(i%6)*.14,1.84,-.25+Math.floor(i/6)*.2);
      strich(g,[0,2.36,0],[0,2.2,0],.01,WEISS); ball(g,.1,0xc8a060,0,2.12,0);
      const V=[[-.32,1.82,.22,0,0x8a6a48,0xe8602a],[.3,1.82,-.2,Math.PI,0x3a7ac8,GELB],[.05,1.88,.43,-Math.PI/2,0x5a7a3a,0xf0d040]].map((e,i)=>{ const v=JZ.vogel(g,e[0],e[1],e[2],e[3],e[4],e[5]); v.g.scale.setScalar(.85); return v; });
      const fl=JZ.vogel(g,0,0,0,0,0x8a6a48,0xe8602a); fl.g.scale.setScalar(.85);
      k.anim.push(t=>{ V.forEach((v,i)=>{ const u=Math.sin(t*3.1+i*2.1); v.g.rotation.z=u>.3?-(u-.3)*1.1:0; const f=Math.sin(t*1.3+i*2)>.85?Math.sin(t*22)*.8:0; v.fluegel[0].rotation.x=-f; v.fluegel[1].rotation.x=f; });
        const a=t*.9; fl.g.position.set(Math.cos(a)*1.6,2.7+Math.sin(t*1.7)*.2,Math.sin(a)*1.3); fl.g.rotation.y=Math.atan2(-Math.cos(a)*1.3,-Math.sin(a)*1.6);
        const w=Math.sin(t*14); fl.fluegel[0].rotation.x=-w*.8; fl.fluegel[1].rotation.x=w*.8; });
      k.verdecker(g,-12.6,1.2,.8); } },
  { x:11.2, z:VZ, steh:[11.2,-.9], kasten:[.6,.6], treffer:[1.8,5.6,.9], baue(g){ /* 6 Eiszapfen-Messer: Messlatte mit Zahlen am Verandapfosten, daneben lange Eiszapfen */
      box(g,.32,5.45,.32,HOLZ2,0,2.725,0); ball(g,.36,SCHNEE,0,.02,.25,1.2,.4,1);
      box(g,.38,2.74,.06,HOLZ3,0,3.9,.19); JZ.tafel(g,messBild(),.3,2.6,0,3.9,.225);
      [2.7,5.1].forEach(y=>ball(g,.025,METALL,0,y,.24));
      const EM=mat(EIS,{emissive:0x2a5068});
      [[.38,1.7,.09],[.62,1.15,.07],[.86,1.95,.1],[1.08,.85,.06],[1.28,1.35,.08],[-.4,1.25,.08],[-.62,1.8,.09],[-.86,.9,.06],[-1.1,1.4,.07]].forEach(e=>{ const c=kegel(g,e[2],e[1],EM,e[0],5.38-e[1]/2,.05); c.rotation.x=Math.PI; });
      [.86,-.62].forEach(x=>ball(g,.03,0xe8f8ff,x,3.4,.05)); } },
  { x:-15.6, z:-9.0, steh:[-13.8,-8.6], r:.7, treffer:[1.8,2.5,1.8], baue(g){ /* 7 Tannenzweige: großer blauer Krug mit Zweigen und Zapfen */
      rohr(g,.42,.36,.2,KRUG,0,.1,0,14); ball(g,.5,KRUG,0,.55,0); rohr(g,.28,.4,.35,KRUG,0,1.0,0,14); const rr=ring(g,.3,.05,KRUG2,0,1.17,0); rr.rotation.x=Math.PI/2;
      for(let i=0;i<10;i++){ const a=i*.628; ball(g,.05,WEISS,Math.cos(a)*.5,.6,Math.sin(a)*.5); }
      [-1,1].forEach(v=>{ const h=ring(g,.16,.04,KRUG2,v*.52,.82,0,Math.PI); h.rotation.z=-v*Math.PI/2; });
      for(let i=0;i<9;i++){ const a=i*.7+.2, l=.55+(i%3)*.12, top=1.95+(i%3)*.28, A=[Math.cos(a)*.08,1.1,Math.sin(a)*.08], E=[Math.cos(a)*l,top,Math.sin(a)*l];
        strich(g,A,E,.025,RINDE);
        for(let j=1;j<=6;j++){ const u=j/6; ball(g,.13-u*.03,j%2?TANNE:TANNE2,A[0]+(E[0]-A[0])*u,A[1]+(E[1]-A[1])*u,A[2]+(E[2]-A[2])*u,1.4,.5,1.4); }
        kegel(g,.08,.25,TANNE2,E[0],E[1]+.1,E[2]);
        if(i%3===0) ball(g,.09,BRAUN,A[0]+(E[0]-A[0])*.55,A[1]+(E[1]-A[1])*.55-.14,A[2]+(E[2]-A[2])*.55,.8,1.35,.8);
        if(i%3===1) [0,1,2].forEach(b=>ball(g,.04,ROT,E[0]*.7+b*.05,E[1]-.25,E[2]*.7)); } } },
  { x:14.2, z:-11.6, dreh:-.35, steh:[13.4,-9.6], kasten:[1.9,1.2], treffer:[1.9,2.7,1.0], baue(g){ /* 8 Adventskalender-Ständer: Holzständer mit 24 Türchen und Säckchen */
      [-1,1].forEach(v=>{ box(g,.12,.1,.9,HOLZ2,v*.75,.05,0); box(g,.12,2.3,.12,HOLZ,v*.75,1.15,0); });
      box(g,1.42,1.76,.08,HOLZ3,0,1.5,0); JZ.tafel(g,adventBild(),1.36,1.7,0,1.5,.045);
      box(g,1.7,.12,.16,HOLZ,0,2.42,0); [-.85,.85].forEach(x=>ball(g,.08,ROT,x,2.42,0));
      /* kleine Schneeflocke aus Holz oben drauf */
      walze(g,.03,.2,HOLZ,0,2.58,0); for(let i=0;i<3;i++){ const b=box(g,.42,.04,.04,HELLHOLZ,0,2.85,0); b.rotation.z=i*1.047; } ball(g,.05,GOLD,0,2.85,.03);
      /* Leiste mit sechs bunten Säckchen unten */
      box(g,1.5,.06,.06,HOLZ2,0,.58,.05);
      [ROT,0x3a9a4a,GOLD,BLAU,ROT,0x3a9a4a].forEach((c,i)=>{ const x=-.62+i*.25; ball(g,.09,c,x,.43,.07,1,1.25,1); box(g,.05,.05,.05,WEISS,x,.55,.07); }); } },
  { x:-9.4, z:7.6, steh:[-8.6,10.3], kasten:[7.6,3.8], treffer:[7.6,1.3,4.0], baue(g){ /* 9 Eisteich mit Schlittschuhen: zugefrorener Teich, Bank mit Schlittschuhen am Rand */
      const e=walze(g,1,.06,mat(EIS,{emissive:0x26465a}),-.6,.03,0); e.scale.set(2.9,.06,1.9);
      [[-1.4,-.3,.9,.5],[.4,.6,.6,.35],[-.2,-.9,.5,.3]].forEach(f=>{ const m=walze(g,1,.01,0xe4f4fc,-.6+f[0],.065,f[1]); m.scale.set(f[2],.01,f[3]); m.castShadow=false; });
      [[-1.8,.2,.5],[-.6,-.5,-.4],[.6,.3,1.0]].forEach(c=>{ const b=box(g,1.1,.012,.03,0x8ab8d0,-.6+c[0],.066,c[1]); b.rotation.y=c[2]; b.castShadow=false; });
      for(let i=0;i<24;i++){ const a=i/24*6.283; ball(g,.42+(i%3)*.08,i%4?SCHNEE:SCHNEE2,-.6+Math.cos(a)*3.0,.06,Math.sin(a)*2.0,1.3,.4,1.1); }
      [[-3.2,-1.2],[-3.0,-1.5],[-3.4,-.9],[-2.7,-1.6]].forEach((r,i)=>{ strich(g,[r[0],0,r[1]],[r[0]+.05,1.1+i*.12,r[1]],.02,0x8a7a4a); ball(g,.05,BRAUN,r[0]+.05,.95+i*.12,r[1],1,2.6,1); });
      /* Bank am rechten Ufer */
      [[3.2,-.5],[3.2,.9],[3.6,-.5],[3.6,.9]].forEach(p=>box(g,.08,.42,.08,HOLZ2,p[0],.21,p[1]));
      box(g,.22,.06,1.8,HOLZ,3.28,.45,.2); box(g,.22,.06,1.8,HOLZ,3.52,.45,.2); [-.5,.9].forEach(z=>box(g,.06,.55,.08,HOLZ2,3.7,.72,z)); box(g,.06,.18,1.8,HOLZ,3.72,.85,.2); box(g,.06,.14,1.8,HOLZ,3.72,.62,.2);
      ball(g,.22,SCHNEE,3.4,.5,1.0,1.1,.4,1.1); box(g,.42,.05,.4,SCHNEE,3.4,.49,-.55);
      /* zwei Schlittschuhe: weiße Stiefel mit Kufen */
      [[3.38,-.05,.15],[3.42,.42,-.2]].forEach(s=>{ const k2=gruppe(g,s[0],.48,s[1]); k2.rotation.y=s[2];
        box(k2,.17,.12,.34,WEISS,0,.14,0); box(k2,.17,.3,.18,WEISS,0,.33,-.07); box(k2,.18,.05,.19,0xe0e4ec,0,.49,-.07);
        [.06,.12,.18,.24].forEach(y=>box(k2,.18,.02,.02,ROT,0,.1+y,.03));
        box(k2,.025,.05,.44,METALL,0,.04,.02); [-.12,.12].forEach(z=>box(k2,.03,.06,.04,METALL2,0,.07,z)); ball(k2,.03,METALL,0,.06,.25); }); } },
  { x:14.0, z:9.6, steh:[13.6,11.8], kasten:[2.6,1.4], treffer:[2.8,2.9,1.6], baue(g,k){ /* 10 Futterkrippe für Rehe: Raufe mit Dach und Heu */
      [-1,1].forEach(a=>[-1,1].forEach(b=>{ box(g,.14,2.25,.14,HOLZ2,a*1.15,1.12,b*.55); ball(g,.22,SCHNEE,a*1.15,.03,b*.55,1,.4,1); }));
      [-1,1].forEach(v=>{ const r=box(g,2.8,.08,.85,HOLZ3,0,2.42,v*.36); r.rotation.x=v*.55; const s=box(g,2.75,.1,.8,SCHNEE,0,2.5,v*.38); s.rotation.x=v*.55; });
      box(g,2.9,.12,.12,HOLZ3,0,2.66,0);
      box(g,2.3,.3,.5,HOLZ2,0,.6,0); [-1,1].forEach(v=>box(g,2.3,.08,.08,HOLZ,0,1.72,v*.52));
      for(let x=-1.0;x<=1.0;x+=.25) [-1,1].forEach(v=>strich(g,[x,.78,v*.12],[x,1.7,v*.5],.025,HOLZ));
      [[-.7,0],[0,.05],[.7,-.05],[-.35,.1],[.35,-.1]].forEach(e=>ball(g,.3,STROH,e[0],1.42,e[1],1.2,.75,1));
      for(let i=0;i<14;i++){ const s=box(g,.02,.02,.4,0xe6d6a2,-1+i*.15,1.65+(i%3)*.05,(i%2?.25:-.25)); s.rotation.x=(i%2?.6:-.6); }
      [[-.5,.6],[.4,-.2]].forEach(e=>ball(g,.25,STROH,e[0],.82,e[1],1.1,.6,1));
      k.verdecker(g,14.0,9.6,1.6); } }
];

return { titel:'Die Winterhütte', breite:B, tiefe:T, himmel:0x2c3c78, baue, gegenstaende, verstecke };
})();

/* Raum 5: Das Zeitportal (2D-Raum 5, tuerX 800, Tür-Art Uhr). Ein zauberhafter Ort zwischen den Sternen:
   eine große achteckige Plattform aus poliertem nachtblau-violettem Stein mit Messingfugen schwebt im Nachthimmel,
   in den Boden ist ein riesiges goldenes Zifferblatt mit den Zahlen 1 bis 12 eingelassen. Ringsum ein Messinggeländer,
   an den Seiten Messingsäulen mit leuchtenden Glaskugeln und goldenen Bögen, darunter lila Sternennebel.
   Dahinter funkelnder Sternenhimmel (Nachtblau und Zeitlila) mit einem Ringplaneten und Sternschnuppen.
   Vier große runde Bullaugen schweben hoch über dem Rand im All, durch jedes sieht man eine Jahreszeit
   (links Frühling rosa, hinten links Sommer gelb, hinten rechts Herbst orange, rechts Winter weiß).
   Gegenstände 1 bis 8 wie im 2D-Szenario (Sanduhr, Weltzeituhr, Pendel, Jahreskreis, Mondphasen-Tafel, Kalenderblätter,
   Wasseruhr, Sternenkarte-Ständer), 9 Zahnrad-Uhrwerk und 10 Jahreszeiten-Baum sind neu.
   Ausgang: das Zifferblatt-Tor hinten in der Mitte, ein riesiges aufrecht stehendes Zifferblatt (Zahlen 1 bis 12, Messingrahmen)
   zwischen zwei Messingsäulen mit Leuchtkugeln. Die Zeiger ticken (die riesige Uhr, die tickt). Beim Öffnen drehen sich die Zeiger
   schnell, das Zifferblatt teilt sich in zwei Hälften, die nach hinten zur Seite schwingen; dahinter leuchtet ein Lichttunnel
   in den Farben der Jahreszeiten über einer Brücke, die weiter ins Licht führt. Das Zahlenschloss sitzt links unten an der linken Torsäule.
   Leben: die Jahreszeiten-Fee mit Blütenkrone und durchsichtigen Flügeln schwebt neben dem Tor und winkt, der Kuckuck fliegt Runden,
   hoch oben schweben Kalenderblätter, Glühwürmchen-Lichter, funkelnde Sterne, Sternschnuppen, drehende Zahnräder,
   zwei Schmetterlinge am Jahreszeiten-Baum, fallende Blüten, Blätter und Flocken unter dem Baum. */
RAEUME3D.jahreszeiten[4] = (function(){
const { WEISS, GELB, LAUB, LAUB2, LAUB3, RINDE, CREME, ZAHNKUPFER, MESSING, BLUETE, BLUETE2, FRISCHGRUEN, SAND2, MEERBLAU,
  LAUBROT, LAUBORANGE, LAUBGELB, SCHNEE, SCHNEE2, NACHTBLAU, STERNGOLD } = JZ;
const B=36, T=27;
const GX=0, GZ=-13.2, GY=3.1, GR=2.8;          /* Mitte des Zifferblatt-Tors, Radius des Zifferblatts */
const FX=5.0, FZ=-11.3;                          /* Jahreszeiten-Fee neben dem Tor */
const PX=20.5, PZB=-16.5, PZF=17.5, PE=4;        /* Plattform: halbe Breite, hinterer und vorderer Rand, Eckschräge */
const ECK=[[-PX+PE,PZB],[PX-PE,PZB],[PX,PZB+PE],[PX,PZF-PE],[PX-PE,PZF],[-PX+PE,PZF],[-PX,PZF-PE],[-PX,PZB+PE]];
const TIEFLILA=0x3a2a6a, STEINBLAU=0x2c2c58, GLASLICHT=0xe8dcff, WASSER=0x5ab8f0;
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const bis1=v=>Math.max(0,Math.min(1,v));
const weich=v=>{ const a=bis1(v); return a*a*(3-2*a); };
const leuchtMat=(c,e)=>mat(c,{emissive:e});
const glas=new THREE.MeshLambertMaterial({color:0xdcecff,emissive:0x2a3050,transparent:true,opacity:.32,depthWrite:false});

/* ---------- kleine Zeichnungen für die Bilder ---------- */
function sternchen(g,x,y,r){ g.beginPath(); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2, q=i%2?r*.45:r; g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q); } g.closePath(); g.fill(); }
function blume(g,x,y,r){ g.fillStyle='#f27aa6'; for(let i=0;i<5;i++){ const a=i/5*Math.PI*2; g.beginPath(); g.arc(x+Math.sin(a)*r*.55,y-Math.cos(a)*r*.55,r*.45,0,7); g.fill(); } g.fillStyle='#ffd84a'; g.beginPath(); g.arc(x,y,r*.32,0,7); g.fill(); }
function sonne(g,x,y,r){ g.strokeStyle='#f0a020'; g.lineWidth=r*.12; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g.beginPath(); g.moveTo(x+Math.sin(a)*r*.62,y-Math.cos(a)*r*.62); g.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r); g.stroke(); } g.fillStyle='#ffc81e'; g.beginPath(); g.arc(x,y,r*.5,0,7); g.fill(); }
function blatt(g,x,y,r){ g.save(); g.translate(x,y); g.rotate(-.6); g.fillStyle='#d8561e'; g.beginPath(); g.ellipse(0,0,r*.45,r*.85,0,0,7); g.fill();
  g.strokeStyle='#8a3010'; g.lineWidth=r*.08; g.beginPath(); g.moveTo(0,-r*.8); g.lineTo(0,r*1.05); g.stroke();
  for(let i=-1;i<=1;i++){ g.beginPath(); g.moveTo(0,i*r*.3); g.lineTo(-r*.3,i*r*.3-r*.25); g.moveTo(0,i*r*.3); g.lineTo(r*.3,i*r*.3-r*.25); g.stroke(); } g.restore(); }
function flocke(g,x,y,r,farbe){ g.strokeStyle=farbe||'#4a8ad8'; g.lineWidth=r*.12; g.lineCap='round';
  for(let i=0;i<6;i++){ const a=i/6*Math.PI*2, sx=Math.sin(a), cy=-Math.cos(a); g.beginPath(); g.moveTo(x,y); g.lineTo(x+sx*r,y+cy*r); g.stroke();
    const bx=x+sx*r*.6, by=y+cy*r*.6; [-.6,.6].forEach(d=>{ g.beginPath(); g.moveTo(bx,by); g.lineTo(bx+Math.sin(a+d)*r*.3,by-Math.cos(a+d)*r*.3); g.stroke(); }); } }

/* ---------- Bilder ---------- */
/* Sternenhimmel rundum: Nachtblau oben, violetter Schimmer am Horizont, zarte Nebel, viele Sterne */
function himmelBild(){
  return bild(2048,1024,(g)=>{ const v=g.createLinearGradient(0,0,0,1024);
    [[0,'#05061a'],[.28,'#121640'],[.45,'#2a2468'],[.5,'#4a3290'],[.56,'#2a2468'],[1,'#0a0a24']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,2048,1024);
    for(let i=0;i<14;i++){ const x=zufall()*2048, y=250+zufall()*500, r=120+zufall()*220, n=g.createRadialGradient(x,y,0,x,y,r);
      n.addColorStop(0,i%2?'rgba(190,110,230,.22)':'rgba(240,140,200,.15)'); n.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=n; g.fillRect(x-r,y-r,r*2,r*2); }
    for(let i=0;i<2400;i++){ const x=zufall()*2048, y=zufall()*1024, s=zufall(); g.fillStyle=s>.9?'#fff4c8':s>.75?'#d8e4ff':'rgba(255,255,255,.7)'; const w=s>.97?3:s>.8?2:1.2; g.fillRect(x,y,w,w); } });
}
/* funkelnder Stern für die Sternpunkte */
function sternBild(){
  return bild(64,64,(g)=>{ const v=g.createRadialGradient(32,32,0,32,32,32); v.addColorStop(0,'rgba(255,255,240,1)'); v.addColorStop(.25,'rgba(255,240,190,.6)'); v.addColorStop(1,'rgba(255,220,150,0)'); g.fillStyle=v; g.fillRect(0,0,64,64);
    g.fillStyle='rgba(255,255,235,.9)'; g.beginPath(); g.moveTo(32,0); g.lineTo(35,29); g.lineTo(64,32); g.lineTo(35,35); g.lineTo(32,64); g.lineTo(29,35); g.lineTo(0,32); g.lineTo(29,29); g.closePath(); g.fill(); });
}
/* polierter Steinboden: kleinere nachtblaue und violette Platten mit Kanten und Marmoradern, Messingfugen,
   in jeder vierten Platte ein kleiner goldener Stern, an den Kreuzungen Messingrauten */
function bodenBild(){
  return bild(768,768,(g)=>{ const Q=128; g.fillStyle='#b8903a'; g.fillRect(0,0,768,768);
    for(let r=0;r<6;r++) for(let c=0;c<6;c++){ const v=Math.floor(zufall()*18)-9, x=c*Q, y=r*Q, hell=(r+c)%2;
      g.fillStyle=hell?'rgb('+(66+v)+','+(52+v)+','+(118+v)+')':'rgb('+(42+v)+','+(40+v)+','+(94+v)+')'; g.fillRect(x+3,y+3,Q-6,Q-6);
      g.fillStyle='rgba(255,255,255,.08)'; g.fillRect(x+3,y+3,Q-6,5); g.fillRect(x+3,y+3,5,Q-6);
      g.fillStyle='rgba(0,0,20,.22)'; g.fillRect(x+3,y+Q-8,Q-6,5); g.fillRect(x+Q-8,y+3,5,Q-6);
      g.strokeStyle=hell?'rgba(220,200,255,.16)':'rgba(170,170,255,.12)'; g.lineWidth=1.5;
      for(let a=0;a<2;a++){ g.beginPath(); g.moveTo(x+8,y+12+zufall()*100); g.bezierCurveTo(x+40,y+zufall()*Q,x+80,y+zufall()*Q,x+Q-8,y+12+zufall()*100); g.stroke(); }
      g.fillStyle='rgba(120,90,200,.18)'; g.fillRect(x+16,y+16,Q-32,Q-32);
      g.fillStyle=hell?'rgb('+(70+v)+','+(56+v)+','+(124+v)+')':'rgb('+(46+v)+','+(44+v)+','+(100+v)+')'; g.fillRect(x+19,y+19,Q-38,Q-38);
      if(r%2===0 && c%2===0){ g.fillStyle='#e0b850'; sternchen(g,x+Q/2,y+Q/2,18); g.fillStyle='#fff0b0'; g.beginPath(); g.arc(x+Q/2,y+Q/2,4,0,7); g.fill(); }
      else if((r+c)%2===0){ g.fillStyle='rgba(224,184,80,.55)'; for(let i=0;i<4;i++){ const a=i*Math.PI/2+Math.PI/4; g.beginPath(); g.arc(x+Q/2+Math.cos(a)*22,y+Q/2+Math.sin(a)*22,3,0,7); g.fill(); } } }
    g.fillStyle='#e0b850'; for(let r=0;r<=6;r++) for(let c=0;c<=6;c++){ g.save(); g.translate(c*Q,r*Q); g.rotate(Math.PI/4); g.fillRect(-7,-7,14,14); g.restore(); } });
}
/* eingelassenes Zifferblatt im Boden (durchsichtig zwischen den Linien) */
function zifferBodenBild(){
  return bild(1024,1024,(g)=>{ const m=512;
    g.fillStyle='rgba(106,74,176,.38)'; g.beginPath(); g.arc(m,m,436,0,7); g.arc(m,m,254,0,7,true); g.fill();
    g.strokeStyle='#d8aa40'; g.lineWidth=22; g.beginPath(); g.arc(m,m,490,0,7); g.stroke();
    g.lineWidth=8; g.beginPath(); g.arc(m,m,440,0,7); g.stroke(); g.beginPath(); g.arc(m,m,250,0,7); g.stroke();
    for(let i=0;i<60;i++){ const a=i/60*Math.PI*2, l=i%5?16:34; g.lineWidth=i%5?4:9; g.strokeStyle='#e8c060'; g.beginPath(); g.moveTo(m+Math.sin(a)*(478-l),m-Math.cos(a)*(478-l)); g.lineTo(m+Math.sin(a)*478,m-Math.cos(a)*478); g.stroke(); }
    g.fillStyle='#f2d070'; g.font='700 92px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let i=1;i<=12;i++){ const a=i/12*Math.PI*2; g.fillText(String(i),m+Math.sin(a)*348,m-Math.cos(a)*348+4); }
    g.fillStyle='#e8c060'; g.beginPath(); for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, r=i%2?40:(i%4?120:200); g.lineTo(m+Math.sin(a)*r,m-Math.cos(a)*r); } g.closePath(); g.fill();
    g.fillStyle='#6a4ab0'; g.beginPath(); g.arc(m,m,28,0,7); g.fill(); });
}
/* Zifferblatt des Tors: Elfenbein, Ring in Nachtblau mit Sternen, Zahlen 1 bis 12, vier Jahreszeiten-Bildchen */
function torBild(){
  return bild(1024,1024,(g)=>{ const m=512;
    const v=g.createRadialGradient(m,m,30,m,m,512); v.addColorStop(0,'#fffaf0'); v.addColorStop(.7,'#f6e8c8'); v.addColorStop(1,'#e4c890'); g.fillStyle=v; g.fillRect(0,0,1024,1024);
    g.fillStyle='#1e2258'; g.beginPath(); g.arc(m,m,512,0,7); g.arc(m,m,428,0,7,true); g.fill();
    g.fillStyle='#ffe07a'; for(let i=0;i<36;i++){ const a=(i+.5)/36*Math.PI*2; sternchen(g,m+Math.sin(a)*470,m-Math.cos(a)*470,i%2?9:14); }
    g.strokeStyle='#c8a040'; g.lineWidth=6; g.beginPath(); g.arc(m,m,424,0,7); g.stroke();
    for(let i=0;i<60;i++){ const a=i/60*Math.PI*2, l=i%5?18:36; g.strokeStyle='#1e2258'; g.lineWidth=i%5?5:11; g.beginPath(); g.moveTo(m+Math.sin(a)*(414-l),m-Math.cos(a)*(414-l)); g.lineTo(m+Math.sin(a)*414,m-Math.cos(a)*414); g.stroke(); }
    g.fillStyle='#1e2258'; g.font='700 104px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let i=1;i<=12;i++){ const a=i/12*Math.PI*2; g.fillText(String(i),m+Math.sin(a)*318,m-Math.cos(a)*318+4); }
    blume(g,m+150,m-150,58); sonne(g,m+150,m+150,62); blatt(g,m-150,m+150,56); flocke(g,m-150,m-150,58);
    g.strokeStyle='rgba(200,160,64,.6)'; g.lineWidth=4; g.beginPath(); g.arc(m,m,232,0,7); g.stroke(); });
}
/* Jahreskreis: vier Viertel mit Blüte, Sonne, Blatt, Schneeflocke */
function jahreskreisBild(){
  return bild(512,512,(g)=>{ const m=256, F=['#f8b4cc','#ffe066','#f29a40','#eef6ff'];
    g.fillStyle='#d8aa40'; g.beginPath(); g.arc(m,m,256,0,7); g.fill();
    F.forEach((f,i)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(m,m); g.arc(m,m,236,-Math.PI/2+i*Math.PI/2,i*Math.PI/2); g.closePath(); g.fill(); });
    g.strokeStyle='#b88a2a'; g.lineWidth=8; [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2; g.beginPath(); g.moveTo(m,m); g.lineTo(m+Math.sin(a)*236,m-Math.cos(a)*236); g.stroke(); });
    blume(g,m+95,m-95,62); sonne(g,m+95,m+95,66); blatt(g,m-95,m+95,58); flocke(g,m-95,m-95,60);
    g.fillStyle='#d8aa40'; g.beginPath(); g.arc(m,m,30,0,7); g.fill(); });
}
/* Mondphasen von Neumond bis Vollmond, mit kleinen goldenen Pfeilen */
function mondBild(){
  return bild(1024,384,(g)=>{ g.fillStyle='#1a1e4a'; g.fillRect(0,0,1024,384); g.strokeStyle='#d8aa40'; g.lineWidth=16; g.strokeRect(8,8,1008,368);
    for(let i=0;i<70;i++){ g.fillStyle='rgba(255,240,200,.7)'; const s=zufall()*3+1; g.fillRect(20+zufall()*984,20+zufall()*344,s,s); }
    const hell='#f6eec8', dunkel='#2e3266';
    [0,.25,.5,.75,1].forEach((p,i)=>{ const x=112+i*200, y=186, r=74;
      g.fillStyle=dunkel; g.beginPath(); g.arc(x,y,r,0,7); g.fill();
      g.fillStyle=hell; g.beginPath(); g.arc(x,y,r,-Math.PI/2,Math.PI/2); g.fill();
      if(p<.5){ g.fillStyle=dunkel; g.beginPath(); g.ellipse(x,y,Math.max(.5,r*(1-2*p)),r,0,0,7); g.fill(); }
      else if(p>.5){ g.fillStyle=hell; g.beginPath(); g.ellipse(x,y,r*(2*p-1),r,0,0,7); g.fill(); }
      g.strokeStyle='#9aa0c8'; g.lineWidth=4; g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); });
    g.fillStyle='#d8aa40'; for(let i=0;i<4;i++){ const x=212+i*200; g.beginPath(); g.moveTo(x-14,174); g.lineTo(x+14,186); g.lineTo(x-14,198); g.closePath(); g.fill(); } });
}
/* fünf große Abreißkalender-Blätter nebeneinander (für die Blätter am Kalender, je ein Fünftel) */
function kalenderBild(){
  const Z=['3','7','12','21','30'];
  return bild(1280,384,(g)=>{ Z.forEach((z,i)=>{ const x=i*256;
    g.fillStyle='#fffdf6'; g.fillRect(x+6,6,244,372); g.fillStyle='#d83a3a'; g.fillRect(x+6,6,244,96);
    g.fillStyle='#f4f0e6'; [70,186].forEach(h=>{ g.beginPath(); g.arc(x+h,30,12,0,7); g.fill(); });
    g.fillStyle='#2a2a4a'; g.font='700 170px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(z,x+128,240);
    g.fillStyle='rgba(42,42,74,.25)'; g.fillRect(x+40,332,176,8); }); });
}
/* kleines Kalenderblatt ohne Zahl (schwebt hoch oben) */
function blattBild(){
  return bild(128,160,(g)=>{ g.fillStyle='#fffdf4'; g.fillRect(0,0,128,160); g.fillStyle='#d83a3a'; g.fillRect(0,0,128,40);
    g.fillStyle='#f4ece0'; [36,92].forEach(x=>{ g.beginPath(); g.arc(x,12,6,0,7); g.fill(); });
    g.fillStyle='rgba(42,42,74,.3)'; for(let r=0;r<4;r++) for(let c=0;c<5;c++) g.fillRect(14+c*21,58+r*24,14,14); });
}
/* Sternenkarte: Sternbilder als Punkte und Linien */
function sternkarteBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#141a44'; g.fillRect(0,0,512,384); g.strokeStyle='#d8aa40'; g.lineWidth=12; g.strokeRect(6,6,500,372);
    g.strokeStyle='rgba(160,170,230,.25)'; g.lineWidth=2; g.beginPath(); g.arc(256,192,150,0,7); g.stroke(); g.beginPath(); g.moveTo(30,192); g.lineTo(482,192); g.stroke(); g.beginPath(); g.moveTo(256,24); g.lineTo(256,360); g.stroke();
    for(let i=0;i<90;i++){ g.fillStyle='rgba(255,255,255,.55)'; const s=1+zufall()*2; g.fillRect(14+zufall()*484,14+zufall()*356,s,s); }
    const BILDER=[ [[[52,90],[96,80],[138,96],[172,112],[186,154],[238,152],[232,110]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],
      [[[298,66],[328,108],[360,78],[394,114],[430,72]],[[0,1],[1,2],[2,3],[3,4]]],
      [[[300,232],[350,226],[318,272],[336,276],[354,280],[300,334],[360,330]],[[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]],
      [[[90,250],[130,290],[170,260],[150,320]],[[0,1],[1,2],[1,3]]] ];
    BILDER.forEach(b=>{ g.strokeStyle='rgba(240,210,120,.85)'; g.lineWidth=3; b[1].forEach(l=>{ const p=b[0][l[0]], q=b[0][l[1]]; g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(q[0],q[1]); g.stroke(); });
      g.fillStyle='#fff6d0'; b[0].forEach(p=>sternchen(g,p[0],p[1],9)); }); });
}
/* Zifferblatt der kleinen Weltzeit-Uhren (nur Striche) */
function uhrBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fbf3dc'; g.fillRect(0,0,256,256); g.fillStyle='#1e2258';
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, l=i%3?18:34, w=i%3?6:12; g.save(); g.translate(128+Math.sin(a)*104,128-Math.cos(a)*104); g.rotate(a); g.fillRect(-w/2,0,w,l); g.restore(); } });
}
/* Lichttunnel: Bänder in Rosa, Gelb, Orange und Weiß */
function tunnelBild(){
  return bild(64,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); [[0,'#ff9ec8'],[.25,'#ffe25a'],[.5,'#ffa040'],[.75,'#f4f8ff'],[1,'#ff9ec8']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,64,512);
    g.fillStyle='rgba(255,255,255,.35)'; for(let i=0;i<40;i++) g.fillRect(zufall()*60,zufall()*510,3,10); });
}
/* Blick durch ein Bullauge in eine Jahreszeit */
function fensterBild(art){
  return bild(256,256,(g)=>{
    const himmel=(a,b)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,a); v.addColorStop(1,b); g.fillStyle=v; g.fillRect(0,0,256,256); };
    const huegel=(f,y,h)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(0,256); g.lineTo(0,y); g.quadraticCurveTo(128,y-h,256,y); g.lineTo(256,256); g.closePath(); g.fill(); };
    const baum=(x,y,s,krone)=>{ g.fillStyle='#6a4428'; g.fillRect(x-s*.12,y-s*.9,s*.24,s*.9); krone.forEach((f,i)=>{ g.fillStyle=f; g.beginPath(); g.arc(x+(i-1)*s*.32,y-s*1.05-(i%2)*s*.2,s*.42,0,7); g.fill(); }); };
    const punkte=(n,F,y1,y2,r)=>{ for(let i=0;i<n;i++){ g.fillStyle=F[i%F.length]; g.beginPath(); g.arc(zufall()*256,y1+zufall()*(y2-y1),r,0,7); g.fill(); } };
    if(art==='fruehling'){ himmel('#ffd0e2','#eaf6ff'); huegel('#8ad04a',176,40); baum(150,206,72,['#f8b4cc','#f48ab0','#fbd0de']); baum(60,214,44,['#fbd0de','#f8b4cc','#f48ab0']); punkte(34,['#ff7aa8','#ffffff','#ffd84a'],190,250,4); punkte(14,['#f8b4cc'],20,150,3); }
    else if(art==='sommer'){ himmel('#ffd84a','#fff6c0'); sonne(g,176,74,54); g.fillStyle='#3ab0e0'; g.fillRect(0,150,256,44); g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=3; for(let i=0;i<6;i++){ g.beginPath(); g.moveTo(20+i*40,168); g.lineTo(40+i*40,168); g.stroke(); } huegel('#f4d890',214,24); }
    else if(art==='herbst'){ himmel('#ff9a3a','#ffd8a0'); huegel('#c8702a',184,50); baum(80,218,62,['#e8862a','#c8402a','#f0b030']); baum(190,206,52,['#f0a030','#d85a20','#e8c03a']); for(let i=0;i<10;i++) blatt(g,zufall()*256,20+zufall()*140,9); }
    else { himmel('#dcecff','#ffffff'); huegel('#ffffff',176,46);
      [[70,214,60],[180,204,48],[128,222,36]].forEach(e=>{ for(let k=0;k<3;k++){ const w=e[2]*(.7-k*.17), y=e[1]-k*e[2]*.32; g.fillStyle='#2f6a3a'; g.beginPath(); g.moveTo(e[0]-w,y); g.lineTo(e[0]+w,y); g.lineTo(e[0],y-e[2]*.5); g.closePath(); g.fill();
        g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(e[0]-w*.45,y-e[2]*.28); g.lineTo(e[0]+w*.45,y-e[2]*.28); g.lineTo(e[0],y-e[2]*.5); g.closePath(); g.fill(); } });
      punkte(50,['#ffffff','#e8f2ff'],0,250,3); flocke(g,60,60,20,'#9ac4f0'); flocke(g,200,90,16,'#9ac4f0'); }
  });
}

/* ---------- Himmel, Sterne, Planet, Sternschnuppen, Nebel, Bullaugen ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(86,32,20),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  /* drei Gruppen funkelnder Sterne (blinken abwechselnd) */
  const st=sternBild();
  [[230,1.6,0],[150,2.2,2.1],[80,3.0,4.2]].forEach(e=>{ const P=[];
    for(let i=0;i<e[0];i++){ const a=zufall()*Math.PI*2, h=zufall()*1.4-.4, r=58+zufall()*22, c=Math.sqrt(Math.max(0,1-h*h)); P.push(Math.cos(a)*c*r,h*r,Math.sin(a)*c*r); }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
    const m=new THREE.PointsMaterial({ size:e[1], map:st, color:0xfff4d8, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, sizeAttenuation:true });
    const p=new THREE.Points(geo,m); p.frustumCulled=false; sc.add(p);
    k.anim.push(t=>{ m.size=e[1]*(.6+.4*Math.abs(Math.sin(t*1.3+e[2]))); }); });
  /* Ringplanet weit oben links */
  { const g=gruppe(sc,-44,22,-58); ball(g,4.2,leuchtMat(0xc8a0e8,0x4a3070),0,0,0); ball(g,4.25,leuchtMat(0xe0b8f0,0x5a3a80),0,1.2,0,1,.22,1);
    const r=ring(g,6.8,.35,leuchtMat(0xf0d8a0,0x806a30),0,0,0); r.rotation.x=1.25; r.rotation.y=.3; verschmelze(g); }
  /* zwei Sternschnuppen */
  [[0,-40,34],[5.2,-12,30]].forEach(e=>{ const s=lebt(sc,0,0,0); const kopf=ball(s,.32,basis(0xfff8e0),0,0,0); kopf.castShadow=false;
    const sw=new THREE.Mesh(new THREE.ConeGeometry(.24,8,8,1,true),new THREE.MeshBasicMaterial({color:0xffe8c0,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending})); sw.rotation.z=Math.PI/2; sw.position.x=-4; s.add(sw);
    schein(s,'rgba(255,240,200,.9)',0,0,0,2.4);
    s.rotation.z=Math.atan2(-.45,1);
    k.anim.push(t=>{ const u=((t+e[0])%11)/11; s.visible=u<.16; if(s.visible){ const w=u/.16*46; s.position.set(e[1]+w*.91,e[2]-w*.41,-55); } }); });
  /* lila Sternennebel unter der Plattform */
  const W=[]; for(let i=0;i<40;i++){ const a=zufall()*Math.PI*2, r=23+zufall()*16, s=2.5+zufall()*3; W.push([Math.cos(a)*r,-4-zufall()*6,Math.sin(a)*r*.85,s*1.6,s*.55,s,[0x8a70c8,0xb08ad8,0x6a5ab0,0xc8a0d8][i%4]]); }
  JZ.viele(sc,GEO.sph,W);
  /* vier runde Bullaugen hoch über dem Rand: Frühling, Sommer, Herbst, Winter */
  const r=gruppe(sc,0,0,0);
  [[-27,5.6,-4,Math.PI/2,'fruehling','rgba(255,170,210,.6)'],[-12.5,4.8,-24,.25,'sommer','rgba(255,225,110,.6)'],[12.5,4.8,-24,-.25,'herbst','rgba(255,160,70,.6)'],[27,5.6,-4,-Math.PI/2,'winter','rgba(235,245,255,.6)']].forEach(e=>{
    const g=gruppe(r,e[0],e[1],e[2]); g.rotation.y=e[3];
    schein(g,e[5],0,0,-.5,8.5);
    const m=new THREE.Mesh(new THREE.CircleGeometry(2.25,40),new THREE.MeshBasicMaterial({map:fensterBild(e[4])})); m.position.z=.02; g.add(m);
    ring(g,2.42,.28,MESSING,0,0,0); ring(g,2.12,.06,STERNGOLD,0,0,.1);
    for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(g,.15,STERNGOLD,Math.cos(a)*2.42,Math.sin(a)*2.42,.26); } });
  verschmelze(r);
}

/* ---------- Plattform: Boden, Zifferblatt, Rand, Geländer, Säulen mit Bögen ---------- */
function gelaender(d,S,a,b){
  const dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz); let nx=-dz/L, nz=dx/L; const mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2;
  if(nx*(0-mx)+nz*(.5-mz)<0){ nx=-nx; nz=-nz; }
  const ax=a[0]+nx*.3, az=a[1]+nz*.3, w=-Math.atan2(dz,dx), n=Math.max(1,Math.round(L/.42));
  for(let j=0;j<=n;j++){ const u=j/n; S.push([ax+dx*u,.55,az+dz*u,.05,.9,.05,MESSING]); }
  [[1.08,.12,.22,STERNGOLD],[.12,.1,.16,MESSING]].forEach(e=>{ box(d,L,e[1],e[2],e[3],mx+nx*.3,e[0],mz+nz*.3).rotation.y=w; });
  [[ax,az],[ax+dx,az+dz]].forEach(p=>{ box(d,.3,1.2,.3,TIEFLILA,p[0],.6,p[1]); ball(d,.16,STERNGOLD,p[0],1.32,p[1]); });
}
function saeule(par,x,z){
  box(par,.8,.3,.8,TIEFLILA,x,.15,z); walze(par,.3,.2,STERNGOLD,x,.4,z); walze(par,.2,4.3,MESSING,x,2.6,z);
  [1.4,2.8].forEach(y=>walze(par,.25,.1,STERNGOLD,x,y,z)); walze(par,.32,.22,STERNGOLD,x,4.8,z);
  ball(par,.36,leuchtMat(GLASLICHT,0x7a60c0),x,5.2,z);
}
function plattform(k,sc){
  const d=gruppe(sc,0,0,0);
  /* polierter Steinboden in Form eines Achtecks */
  const tex=bodenBild(); tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(1/9,1/9);
  const form=new THREE.Shape(); ECK.forEach((p,i)=>{ if(i) form.lineTo(p[0],-p[1]); else form.moveTo(p[0],-p[1]); });
  const boden=new THREE.Mesh(new THREE.ShapeGeometry(form),new THREE.MeshPhongMaterial({map:tex,shininess:40,specular:0x3a3060})); boden.rotation.x=-Math.PI/2; boden.receiveShadow=true; sc.add(boden);
  /* großes Zifferblatt im Boden, die 12 zeigt zum Tor */
  const zb=new THREE.Mesh(new THREE.CircleGeometry(8.6,64),new THREE.MeshLambertMaterial({map:zifferBodenBild(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  zb.rotation.x=-Math.PI/2; zb.position.set(0,.012,-.5); zb.receiveShadow=true; sc.add(zb);
  /* Rand der Plattform mit Goldband, darunter ein spitzer Steinsockel */
  ECK.forEach((a,i)=>{ const b=ECK[(i+1)%ECK.length], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), w=-Math.atan2(dz,dx), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2;
    box(d,L+.3,.9,.5,TIEFLILA,mx,-.47,mz).rotation.y=w; box(d,L+.36,.14,.56,STERNGOLD,mx,-.1,mz).rotation.y=w; box(d,L+.36,.08,.56,STERNGOLD,mx,-.8,mz).rotation.y=w; });
  { const u=rohr(d,22.2,2.4,13,STEINBLAU,0,-7.4,.5,8); u.rotation.y=Math.PI/8; u.scale.z=.85; ball(d,1.2,leuchtMat(0xb89af0,0x5a3aa0),0,-14,.5,1,1.6,1); }
  /* Geländer ringsum (hinten mit Lücke für die Brücke hinter dem Tor) */
  const S=[];
  ECK.forEach((a,i)=>{ const b=ECK[(i+1)%ECK.length]; if(i===0){ gelaender(d,S,a,[-2.4,PZB]); gelaender(d,S,[2.4,PZB],b); } else gelaender(d,S,a,b); });
  JZ.viele(d,GEO.cyl,S);
  /* Säulen mit Leuchtkugeln an den Seiten (in den Wandgruppen, damit sie beim Drehen ausblenden) und goldene Bögen dazwischen */
  [['links',-1],['rechts',1]].forEach(e=>{ const w=k.wand(e[0]), x=e[1]*(PX-.3), Z=[-9,-3,3,9];
    Z.forEach(z=>saeule(w,x,z));
    for(let i=0;i<3;i++){ const r=ring(w,3,.08,STERNGOLD,x,5.0,(Z[i]+Z[i+1])/2,Math.PI); r.rotation.y=Math.PI/2; ball(w,.18,STERNGOLD,x,8.05,(Z[i]+Z[i+1])/2); }
    verschmelze(w); });
  /* Säulen hinten und an den hinteren Ecken */
  [[-7.5,PZB+.3],[7.5,PZB+.3],[-18.3,-14.3],[18.3,-14.3]].forEach(p=>saeule(d,p[0],p[1]));
  /* Sternblumen in Messingrinnen am vorderen Rand und an den Seiten (außerhalb der Lauffläche) */
  const ST=[], BL=[];
  const rinne=(x,z,lang,quer)=>{ box(d,quer?lang:.6,.4,quer?.6:lang,TIEFLILA,x,.2,z); box(d,quer?lang+.1:.7,.06,quer?.7:lang+.1,STERNGOLD,x,.42,z);
    const n=Math.round(lang/.5); for(let i=0;i<n;i++){ const u=(i+.5)/n-.5, px=x+(quer?u*lang:(i%2?.12:-.12)), pz=z+(quer?(i%2?.12:-.12):u*lang);
      ST.push([px,.62,pz,.02,.4,.02,LAUB3]); BL.push([px,.86,pz,.09,.07,.09,[0xffe07a,0xc8a0ff,0xffa8d0,0xa8e0ff][i%4]]); } };
  [-12,-4,4,12].forEach(x=>rinne(x,15.8,5,true));
  [-1,1].forEach(v=>[-6,6].forEach(z=>rinne(v*19.2,z,4,false)));
  JZ.viele(d,GEO.cyl,ST);
  const bl=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),BL.length), o=new THREE.Object3D(), C=new THREE.Color();
  BL.forEach((e,i)=>{ o.position.set(e[0],e[1],e[2]); o.scale.set(e[3],e[4],e[5]); o.updateMatrix(); bl.setMatrixAt(i,o.matrix); bl.setColorAt(i,C.set(e[6])); }); bl.frustumCulled=false; d.add(bl);
  JZ.sparsam(d);
}

/* ---------- Ausgang: Zifferblatt-Tor mit Lichttunnel ---------- */
function baueTuer(k,sc){
  const g=gruppe(sc,GX,0,GZ), ZB=torBild();
  /* Schwelle, zwei Messingsäulen mit Leuchtkugeln, Halter zum Rahmen */
  box(g,7.2,.06,1.4,STERNGOLD,0,.03,0); box(g,6.6,.07,1.2,TIEFLILA,0,.04,0);
  [-1,1].forEach(v=>{ const x=v*3.65; box(g,.9,.5,.9,TIEFLILA,x,.25,0); box(g,.96,.08,.96,STERNGOLD,x,.52,0); walze(g,.28,4.4,MESSING,x,2.75,0);
    [1.0,2.2,3.4].forEach(y=>walze(g,.33,.12,STERNGOLD,x,y,0)); box(g,.78,.26,.78,MESSING,x,5.05,0); ball(g,.38,leuchtMat(GLASLICHT,0x8a70c0),x,5.55,0);
    box(g,.62,.16,.16,MESSING,v*3.2,GY,0); schein(g,'rgba(225,205,255,.7)',x,5.55,.1,2.2); });
  /* Rahmen: Messingring und goldener Außenring (unten offen, damit man durchgehen kann), goldene Kugeln an den Stunden */
  const fr=ring(g,GR+.14,.2,MESSING,0,GY,0,Math.PI*2-.9); fr.rotation.z=-Math.PI/2+.45;
  const f2=ring(g,GR+.42,.07,STERNGOLD,0,GY,-.02,Math.PI*2-1.1); f2.rotation.z=-Math.PI/2+.55;
  for(let i=0;i<12;i++){ if(i>=5&&i<=7) continue; const a=i/12*Math.PI*2; ball(g,.12,STERNGOLD,Math.sin(a)*(GR+.42),GY+Math.cos(a)*(GR+.42),.06); }
  /* Zahlenschloss links unten an der linken Torsäule auf einer nachtblauen Platte */
  const zs=JZ.zahlenschloss(g,-3.65,1.35,.5); zs.scale.setScalar(1.15); box(zs,1.12,.9,.08,NACHTBLAU,0,0,-.1); box(zs,1.2,.98,.06,STERNGOLD,0,0,-.15);
  verschmelze(g);
  /* zwei Hälften des Zifferblatts: drehen an der Außenkante nach hinten auf */
  const haelften=[-1,1].map(v=>{ const p=lebt(g,v*GR,GY,0), geo=new THREE.CircleGeometry(GR,48,v<0?Math.PI/2:-Math.PI/2,Math.PI);
    const f=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:ZB,emissive:0x2a2418})); f.position.set(-v*GR,0,.1); f.receiveShadow=true; p.add(f);
    const hb=new THREE.Mesh(geo,mat(MESSING,{side:THREE.DoubleSide})); hb.position.set(-v*GR,0,-.08); hb.castShadow=true; p.add(hb);
    const r=ring(p,GR,.1,MESSING,-v*GR,0,0,Math.PI); r.rotation.z=v<0?Math.PI/2:-Math.PI/2;
    box(p,.06,GR*2,.24,STERNGOLD,-v*GR+v*.03,0,0);
    verschmelze(p); return p; });
  /* Zeiger: Stunde, Minute, Sekunde (tickt) */
  const zeiger=lebt(g,0,GY,.2);
  const std=lebt(zeiger,0,0,0), min=lebt(zeiger,0,0,.05), sek=lebt(zeiger,0,0,.1);
  box(std,.2,1.5,.06,NACHTBLAU,0,.6,0); kegel(std,.2,.35,STERNGOLD,0,1.45,0); verschmelze(std);
  box(min,.13,2.1,.06,NACHTBLAU,0,.9,0); kegel(min,.15,.3,STERNGOLD,0,2.05,0); verschmelze(min);
  box(sek,.05,2.2,.04,0xd83a3a,0,.75,0); ball(sek,.08,0xd83a3a,0,0,0); verschmelze(sek);
  { const nb=walze(zeiger,.2,.22,STERNGOLD,0,0,.1); nb.rotation.x=Math.PI/2; }
  /* Brücke hinter dem Tor, die weiter ins Licht führt */
  const d=gruppe(sc,0,0,0);
  box(d,4.4,.5,28,TIEFLILA,0,-.27,-30.5); [-1,1].forEach(v=>box(d,.16,.12,27.8,STERNGOLD,v*2.05,.04,-30.4));
  walze(d,3.2,.5,TIEFLILA,0,-.27,-45.6); walze(d,3.3,.1,STERNGOLD,0,-.04,-45.6); walze(d,2.9,.04,leuchtMat(0xf8f0ff,0x8a80c0),0,.0,-45.6);
  verschmelze(d);
  { const t=bodenBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(4/9,27.8/9);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(4.0,27.8),new THREE.MeshPhongMaterial({map:t,shininess:40,specular:0x3a3060})); m.rotation.x=-Math.PI/2; m.position.set(0,-.005,-30.4); m.receiveShadow=true; sc.add(m); }
  /* Lichttunnel (erscheint beim Öffnen): Ringe in den Jahreszeitenfarben und ein leuchtender Schlauch */
  const RN=11, rim=new THREE.InstancedMesh(new THREE.TorusGeometry(2.7,.12,8,40),new THREE.MeshBasicMaterial({color:0xffffff}),RN), o=new THREE.Object3D(), C=new THREE.Color();
  rim.frustumCulled=false; rim.visible=false; sc.add(rim); for(let i=0;i<RN;i++) rim.setColorAt(i,C.set([0xff9ec8,0xffe25a,0xffa040,0xf4f8ff][i%4]));
  const tt=tunnelBild(); tt.wrapS=tt.wrapT=THREE.RepeatWrapping; tt.repeat.set(1,2);
  const rohrM=new THREE.MeshBasicMaterial({map:tt,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
  const tunnel=new THREE.Mesh(new THREE.CylinderGeometry(2.55,2.55,27,32,1,true),rohrM); tunnel.rotation.x=Math.PI/2; tunnel.position.set(0,1.6,-29); tunnel.visible=false; sc.add(tunnel);
  const ende=schein(sc,'rgba(255,248,225,.95)',0,2,-43,.01);
  const tl=new THREE.PointLight(0xfff0e0,0,18,1.5); tl.position.set(0,2.4,-17); sc.add(tl);
  flacker(k,0,4.4,-10.2,0xffe2a8,1.0,13);
  k.kasten(GX,GZ,8.3,.9);
  return ausgang(k,{ name:'Zifferblatt-Tor', einfach:'Uhr-Tor', steh:[GX,-10.4], durch:[GX,-19.5], warte:.4,
    treffer:{x:GX,y:GY,z:GZ+.2,b:7.8,h:6.2,t:1.2}, schildOben:[GX,6.9,GZ+.4], glanz:[GX-3.65,1.4,GZ+1.0],
    bewege:(auf,t)=>{
      /* Zeiger: ticken, beim Öffnen schnell drehen und dann verschwinden */
      const spin=auf*auf*50;
      sek.rotation.z=-Math.floor(t)*Math.PI/30-spin*2; min.rotation.z=-t*.03-spin; std.rotation.z=-1.2-t*.0025-spin*.25;
      const zsk=1-weich((auf-.3)/.12); zeiger.visible=zsk>.01; zeiger.scale.setScalar(Math.max(.01,zsk));
      /* Hälften schwingen nach hinten auf */
      const h=weich((auf-.32)/.55); haelften[0].rotation.y=h*1.75; haelften[1].rotation.y=-h*1.75;
      /* Lichttunnel wächst */
      const s=weich((auf-.3)/.5); rim.visible=tunnel.visible=s>.01; rohrM.opacity=.5*s; tl.intensity=s*2.2; ende.scale.set(16*s+.01,16*s+.01,1);
      if(rim.visible){ for(let i=0;i<RN;i++){ const q=weich(s*1.8-i*.08); o.position.set(0,1.6,-15.4-i*2.6); o.rotation.set(0,0,t*.5+i); o.scale.set(q+.001,q+.001,q+.001); o.updateMatrix(); rim.setMatrixAt(i,o.matrix); } rim.instanceMatrix.needsUpdate=true; }
    } });
}

/* ---------- Deko ---------- */
function deko(k,sc){
  const d=gruppe(sc,0,0,0);
  /* Kristalle in Messingschalen an den Seiten (niedrig, alle gleich) */
  const KR=[leuchtMat(0xb89af0,0x4a2a90),leuchtMat(0x8ad0ff,0x1a5a90)];
  [[-17.3,-6.6],[17.3,-6.8],[-17.3,4.4],[17.3,4.6]].forEach(e=>{ const g=gruppe(d,e[0],0,e[1]); rohr(g,.45,.3,.4,MESSING,0,.2,0,10); walze(g,.5,.06,STERNGOLD,0,.42,0);
    [[0,0,.8,0],[.2,.1,.55,.35],[-.2,.05,.5,-.35],[.05,-.2,.45,.25],[-.08,.22,.42,-.25]].forEach((c,j)=>{ const m=rohr(g,0,.12,c[2],KR[j%2],c[0],.42+c[2]/2,c[1],6); m.rotation.z=c[3]; });
    k.kreis(e[0],e[1],.55); });
  /* Sternenlaternen vorn */
  [[-17.2,12.6],[17.2,12.6],[-4.2,12.9],[4.2,12.9]].forEach(e=>{ const g=gruppe(d,e[0],0,e[1]); walze(g,.3,.12,TIEFLILA,0,.06,0); walze(g,.05,1.7,MESSING,0,.95,0);
    box(g,.34,.42,.34,leuchtMat(0xfff0c0,0xc8a040),0,2.0,0); [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.04,.46,.04,MESSING,v*.17,2.0,w*.17)));
    const dach=kegel(g,.3,.28,STERNGOLD,0,2.36,0); dach.rotation.y=Math.PI/4; ball(g,.06,STERNGOLD,0,2.54,0); box(g,.4,.04,.4,MESSING,0,1.78,0);
    k.kreis(e[0],e[1],.35); });
  /* zwei weitere Sternenlaternen an den Seiten zwischen Zifferblatt und Gegenständen */
  [[-11.3,-3.0],[11.3,-3.0]].forEach(e=>{ const g=gruppe(d,e[0],0,e[1]); walze(g,.3,.12,TIEFLILA,0,.06,0); walze(g,.05,1.7,MESSING,0,.95,0);
    box(g,.34,.42,.34,leuchtMat(0xfff0c0,0xc8a040),0,2.0,0); [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.04,.46,.04,MESSING,v*.17,2.0,w*.17)));
    const dach=kegel(g,.3,.28,STERNGOLD,0,2.36,0); dach.rotation.y=Math.PI/4; ball(g,.06,STERNGOLD,0,2.54,0); box(g,.4,.04,.4,MESSING,0,1.78,0);
    k.kreis(e[0],e[1],.35); });
  /* zwei Sternenbänke vorn, Blick zum Zifferblatt, daneben kleine Blumentöpfe in den Jahreszeiten-Farben */
  [-11,11].forEach(x=>{ const g=gruppe(d,x,0,13.5);
    box(g,2.6,.14,.62,TIEFLILA,0,.5,0); box(g,2.66,.05,.68,STERNGOLD,0,.58,0);
    box(g,2.6,.55,.1,TIEFLILA,0,.98,.3); box(g,2.66,.06,.14,STERNGOLD,0,1.28,.3); [-1.3,1.3].forEach(v=>ball(g,.09,STERNGOLD,v,1.34,.3));
    [-1.1,1.1].forEach(v=>[-.22,.22].forEach(w=>walze(g,.05,.46,MESSING,v,.23,w)));
    for(let i=0;i<3;i++) ball(g,.07,STERNGOLD,-.6+i*.6,.98,.36,1,1,.4);
    k.kasten(x,13.5,2.8,.8);
    [[-1.75,BLUETE2],[1.75,x<0?LAUBORANGE:GELB]].forEach(p=>{ JZ.topfblume(g,p[0],0,.1,p[1],1.3); k.kreis(x+p[0],13.6,.3); }); });
  /* Sternbilder als Goldeinlagen im Boden (flach, nicht antippbar) */
  [[-11.8,4.4,.3],[11.8,4.4,-.4],[-4.6,13.0,1.2],[4.6,13.0,-1.0]].forEach(e=>{ const g=gruppe(d,e[0],.016,e[1]); g.rotation.y=e[2];
    const P=[[-1.2,-.4],[-.6,-.7],[0,-.3],[.5,-.6],[1.1,-.2],[.4,.4],[-.3,.6]], L=[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]];
    L.forEach(l=>{ const a=P[l[0]], b=P[l[1]], dx=b[0]-a[0], dz=b[1]-a[1]; box(g,Math.hypot(dx,dz),.012,.045,STERNGOLD,(a[0]+b[0])/2,0,(a[1]+b[1])/2).rotation.y=-Math.atan2(dz,dx); });
    P.forEach((p,i)=>walze(g,i%3?.09:.13,.02,leuchtMat(0xffe8a0,0x8a6a20),p[0],.004,p[1])); });
  JZ.sparsam(d);
  /* Licht: links, rechts, vorn (dazu Tor und Tunnel: 5 Punktlichter) */
  flacker(k,-12,4.4,-3,0xd8c0ff,.8,15); flacker(k,12,4.4,-3,0xd8c0ff,.8,15); flacker(k,0,4.2,8,0xffe0b8,.7,15);
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* Jahreszeiten-Fee: langes Kleid, Blütenkrone, durchsichtige Flügel; schwebt auf und ab und winkt */
  { const h=lebt(sc,FX,0,FZ), f=JZ.person(k,h,0,0,-.35,{ farbe:0xe2c4f6, rock:true, haar:0xf2d27a, winkt:true, phase:1.5 });
    const kr=gruppe(f.kopf,0,0,0); for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; ball(kr,.075,[BLUETE2,GELB,WEISS,LAUBORANGE][i%4],Math.sin(a)*.25,.27,Math.cos(a)*.25-.03); ball(kr,.05,LAUB2,Math.sin(a+.4)*.27,.23,Math.cos(a+.4)*.27-.03); } verschmelze(kr);
    const FM=new THREE.MeshLambertMaterial({color:0xeaf4ff,emissive:0x6a7aa8,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false});
    const fl=[-1,1].map(v=>{ const w=lebt(f.rumpf,v*.1,1.35,-.26); const ob=ball(w,.42,FM,v*.36,.24,0,1,1.25,.06); ob.rotation.z=-v*.5; ob.castShadow=false; const un=ball(w,.28,FM,v*.3,-.26,0,1,1.2,.06); un.rotation.z=v*.6; un.castShadow=false; return w; });
    const gl=schein(h,'rgba(255,200,250,.75)',0,.1,0,1.8);
    k.anim.push(t=>{ h.position.y=.45+Math.sin(t*1.4)*.2; const s=Math.sin(t*7)*.35; fl[0].rotation.y=.35+s; fl[1].rotation.y=-.35-s; const q=1.6+Math.sin(t*3)*.3; gl.scale.set(q,q,1); });
    k.kreis(FX,FZ,.55); }
  /* Kuckuck fliegt Runden über der Plattform */
  { const v=JZ.kuckuck(sc,0,0,0,0); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g);
    k.anim.push(t=>{ const a=t*.3, rx=11, rz=7; v.g.position.set(Math.cos(a)*rx,6.6+Math.sin(t*.9)*.5,-1+Math.sin(a)*rz); v.g.rotation.y=Math.atan2(-Math.cos(a)*rz,-Math.sin(a)*rx);
      const s=Math.sin(t*11); v.fluegel[0].rotation.x=-s*.7; v.fluegel[1].rotation.x=s*.7; }); }
  /* Glühwürmchen-Lichter */
  { const n=40, im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:0xffffff}),n), o=new THREE.Object3D(), C=new THREE.Color(), L=[];
    im.frustumCulled=false; im.userData.lebendig=true; sc.add(im);
    for(let i=0;i<n;i++){ L.push([-17+zufall()*34,.7+zufall()*3.2,-12+zufall()*25,zufall()*6.3,.6+zufall()*.8]); im.setColorAt(i,C.set([0xfff3a0,0xd8ff8a,0xffc8e8,0xc8e0ff][i%4])); }
    k.anim.push(t=>{ for(let i=0;i<n;i++){ const e=L[i], u=t*.35*e[4]+e[3]; o.position.set(e[0]+Math.sin(u)*1.4,e[1]+Math.sin(u*1.7)*.5,e[2]+Math.cos(u*.8)*1.2); o.scale.setScalar(.05+.03*Math.abs(Math.sin(t*3+e[3]))); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; }); }
  /* kleine Kalenderblätter schweben hoch oben im Kreis */
  { const n=12, im=new THREE.InstancedMesh(new THREE.PlaneGeometry(.46,.58),new THREE.MeshLambertMaterial({map:blattBild(),side:THREE.DoubleSide}),n), o=new THREE.Object3D(), D=[];
    im.frustumCulled=false; im.userData.lebendig=true; sc.add(im);
    for(let i=0;i<n;i++) D.push([i/n*Math.PI*2+zufall()*.3,12+zufall()*5,5.6+zufall()*2.8,.08+zufall()*.06,zufall()*6.3]);
    k.anim.push(t=>{ for(let i=0;i<n;i++){ const e=D[i], a=e[0]+t*e[3]; o.position.set(Math.cos(a)*e[1],e[2]+Math.sin(t*.8+e[4])*.4,-1+Math.sin(a)*e[1]*.75); o.rotation.set(Math.sin(t*.7+e[4])*.5,t*.4+e[4],Math.sin(t*.5+e[4])*.3); o.scale.setScalar(1); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; }); }
  /* zwei Schmetterlinge am Jahreszeiten-Baum */
  JZ.falter(k,-12.9,1.9,8.0,0xf8a0c8,0,1.1); JZ.falter(k,-13.4,2.4,10.6,LAUBORANGE,2.4,.9);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  JZ.freiluft(k,{ boden:false, himmelLicht:0xd8ccff, grund:0x3a3266, staerke:.95, sonne:0xe6e0ff, sonneStaerke:.55 });
  umgebung(k,sc);
  plattform(k,sc);
  const tuer=baueTuer(k,sc);
  deko(k,sc);
  leben(k,sc);
  return { tuer, start:[0,3], pitch:.38 };
}

/* Verstecke für den Edelstein */
const verstecke=[[-10.4,-12.0],[-5.4,-12.2],[5.8,-12.4],[11.2,-12.3],[17.2,-12.6],[-17.2,-9.8],
  [-11.8,-5.6],[-4.0,-6.0],[4.2,-7.4],[13.0,-5.2],[-17.0,1.6],[-9.6,1.2],
  [10.2,.8],[17.0,1.8],[-12.2,6.2],[-2.4,8.8],[3.4,7.6],[12.6,5.4],[-5.0,12.4],[7.2,12.6]];

/* Zahnrad mit Zähnen und Speichen, Achse entlang z (dreht sich mit rotation.z) */
function zahnrad(par,x,y,z,r,farbe){
  const g=lebt(par,x,y,z), s=walze(g,r,.12,farbe,0,0,0); s.rotation.x=Math.PI/2;
  const n=Math.round(r*16); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, t=box(g,.13,.16,.12,farbe,Math.sin(a)*(r+.06),Math.cos(a)*(r+.06),0); t.rotation.z=-a; }
  const innen=walze(g,r*.62,.14,NACHTBLAU,0,0,.01); innen.rotation.x=Math.PI/2;
  for(let i=0;i<4;i++){ const sp=box(g,r*1.25,.1,.16,farbe,0,0,.02); sp.rotation.z=i*Math.PI/4; }
  const nb=walze(g,.12,.24,STERNGOLD,0,0,.04); nb.rotation.x=Math.PI/2;
  verschmelze(g); return g;
}

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-7.5, z:-8.6, steh:[-7.5,-6.4], r:.95, treffer:[2.0,3.5,2.0], baue(g,k){ /* 1 Sanduhr: große Sanduhr im Messinggestell, der Sand rieselt */
      walze(g,.95,.22,MESSING,0,.11,0); walze(g,.82,.1,STERNGOLD,0,.27,0); walze(g,.95,.22,MESSING,0,3.05,0); walze(g,.82,.1,STERNGOLD,0,2.89,0); ball(g,.18,STERNGOLD,0,3.3,0);
      for(let i=0;i<3;i++){ const a=i*2.094+.5; walze(g,.06,2.6,MESSING,Math.sin(a)*.78,1.58,Math.cos(a)*.78); [.45,2.72].forEach(y=>ball(g,.1,STERNGOLD,Math.sin(a)*.78,y,Math.cos(a)*.78)); }
      ball(g,.62,glas,0,1.0,0,1,1.1,1); ball(g,.62,glas,0,2.2,0,1,1.1,1); walze(g,.1,.3,glas,0,1.6,0);
      const oben=lebt(g,0,1.62,0); const so=kegel(oben,.5,.6,SAND2,0,.3,0); so.rotation.x=Math.PI;
      const unten=lebt(g,0,.38,0); kegel(unten,.54,.5,SAND2,0,.25,0);
      const strahl=lebt(g,0,1.25,0); walze(strahl,.022,.7,SAND2,0,0,0);
      k.anim.push(t=>{ const u=1-((t*.05)%1), a=.3+.7*u, b=.3+.7*(1-u); oben.scale.set(a,u+.02,a); unten.scale.set(b,(1-u)+.05,b); strahl.scale.x=strahl.scale.z=1+Math.sin(t*20)*.15; });
      verschmelze(g); k.verdecker(g,-7.5,-8.6,1.2); } },
  { x:-13.8, z:-12.0, steh:[-13.8,-9.9], kasten:[4.6,.8], treffer:[4.6,3.8,.8], baue(g,k){ /* 2 Weltzeituhr: Ständer mit vier kleinen Uhren, jede zeigt eine andere Zeit, oben eine Weltkugel */
      [-2.1,2.1].forEach(x=>{ box(g,.5,.25,.6,TIEFLILA,x,.13,0); walze(g,.12,3.0,MESSING,x,1.6,0); ball(g,.17,STERNGOLD,x,3.15,0); });
      box(g,4.4,1.5,.16,NACHTBLAU,0,2.05,0); box(g,4.5,.1,.22,STERNGOLD,0,2.82,0); box(g,4.5,.1,.22,STERNGOLD,0,1.28,0);
      walze(g,.06,.35,MESSING,0,3.0,0); ball(g,.36,MEERBLAU,0,3.5,0);
      [[.2,.12,.26],[-.24,.02,.24],[.02,-.2,.3],[-.1,.26,.18]].forEach(e=>{ const l=Math.hypot(e[0],e[1],e[2]); ball(g,.15,LAUB2,e[0]/l*.3,3.5+e[1]/l*.3,e[2]/l*.3,1,.8,1); });
      const mr=ring(g,.43,.03,MESSING,0,3.5,0); mr.rotation.y=Math.PI/2;
      const ub=uhrBild(), UM=new THREE.MeshLambertMaterial({map:ub});
      [[-1.6,1],[-.53,4],[.53,8],[1.6,11]].forEach((e,i)=>{ const f=new THREE.Mesh(new THREE.CircleGeometry(.42,32),UM); f.position.set(e[0],2.05,.1); g.add(f); ring(g,.44,.05,STERNGOLD,e[0],2.05,.1);
        const z=lebt(g,e[0],2.05,.13), h=lebt(z,0,0,0), m=lebt(z,0,0,.02); box(h,.06,.24,.02,NACHTBLAU,0,.1,0); box(m,.04,.34,.02,NACHTBLAU,0,.15,0); ball(z,.035,STERNGOLD,0,0,.04);
        k.anim.push(t=>{ const mm=t*.08+i; m.rotation.z=-mm; h.rotation.z=-(e[1]*Math.PI/6+mm/12); });
        /* darüber Sonne (Tag) oder Mond (Nacht) */
        if(i<2){ ball(g,.11,leuchtMat(GELB,0x8a6a10),e[0],2.62,.12); for(let j=0;j<6;j++){ const a=j/6*Math.PI*2; ball(g,.035,GELB,e[0]+Math.sin(a)*.17,2.62+Math.cos(a)*.17,.12); } }
        else { ball(g,.11,CREME,e[0],2.62,.1); ball(g,.1,NACHTBLAU,e[0]+.06,2.65,.15); } });
      verschmelze(g); } },
  { x:8.6, z:-8.4, steh:[8.6,-6.1], r:1.55, treffer:[3.0,4.8,3.0], baue(g,k){ /* 3 Pendel: großes Pendel an einem Dreibein aus Messing, schwingt über einer runden Schale */
      walze(g,1.25,.3,TIEFLILA,0,.15,0); walze(g,1.32,.08,STERNGOLD,0,.32,0); walze(g,1.08,.05,CREME,0,.34,0);
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; walze(g,.04,.22,STERNGOLD,Math.sin(a)*.98,.45,Math.cos(a)*.98); }
      [Math.PI,Math.PI/3,-Math.PI/3].forEach(a=>{ strich(g,[Math.sin(a)*1.45,0,Math.cos(a)*1.45],[0,4.6,0],.07,MESSING); ball(g,.12,STERNGOLD,Math.sin(a)*1.45,.08,Math.cos(a)*1.45); });
      ball(g,.22,STERNGOLD,0,4.62,0);
      const p=lebt(g,0,4.55,0), q=lebt(p,0,0,0); walze(q,.015,3.7,0xd8d8e0,0,-1.85,0); ball(q,.3,STERNGOLD,0,-3.75,0); const sp=kegel(q,.08,.2,MESSING,0,-4.1,0); sp.rotation.x=Math.PI; verschmelze(q);
      k.anim.push(t=>{ p.rotation.y=t*.06; q.rotation.z=Math.sin(t*1.5)*.3; });
      verschmelze(g); k.verdecker(g,8.6,-8.4,1.6); } },
  { x:-15.8, z:-1.5, dreh:Math.PI/2, steh:[-13.5,-1.5], r:.85, treffer:[3.0,4.4,1.0], baue(g,k){ /* 4 Jahreskreis: runde Scheibe mit vier Jahreszeiten-Vierteln auf einem Sockel, dreht sich langsam */
      walze(g,.7,.25,TIEFLILA,0,.13,0); walze(g,.55,.1,STERNGOLD,0,.3,0); rohr(g,.18,.26,1.4,MESSING,0,1.0,0,14); box(g,.5,.3,.3,MESSING,0,1.6,0);
      const hinten=walze(g,1.38,.12,TIEFLILA,0,2.9,-.04); hinten.rotation.x=Math.PI/2; ring(g,1.38,.09,MESSING,0,2.9,.06);
      const s=lebt(g,0,2.9,.11); s.add(new THREE.Mesh(new THREE.CircleGeometry(1.3,48),new THREE.MeshLambertMaterial({map:jahreskreisBild(),emissive:0x221a10})));
      const zg=kegel(g,.14,.3,STERNGOLD,0,4.42,.1); zg.rotation.x=Math.PI;
      k.anim.push(t=>{ s.rotation.z=-t*.15; });
      verschmelze(g); } },
  { x:16.0, z:-1.5, dreh:-Math.PI/2, steh:[13.8,-1.5], kasten:[.7,3.6], treffer:[3.6,3.4,.5], baue(g){ /* 5 Mondphasen-Tafel: Bildtafel mit den Mondphasen von Neumond bis Vollmond */
      [-1.6,1.6].forEach(x=>{ box(g,.4,.2,.5,TIEFLILA,x,.1,0); walze(g,.09,3.0,MESSING,x,1.5,0); ball(g,.14,STERNGOLD,x,3.08,0); });
      box(g,3.3,1.36,.12,STERNGOLD,0,2.05,0);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(3.1,1.16),new THREE.MeshLambertMaterial({map:mondBild(),emissive:0x1a1a2a})); m.position.set(0,2.05,.07); g.add(m);
      ring(g,.5,.05,STERNGOLD,0,2.73,0,Math.PI); ball(g,.12,STERNGOLD,0,3.25,0); } },
  { x:-8.2, z:7.6, steh:[-8.2,9.7], kasten:[3.6,.9], treffer:[3.6,4.0,.9], baue(g,k){ /* 6 Kalenderblätter: große Abreißblätter an einer Schnur, zwei schweben darüber */
      [-1.6,1.6].forEach(x=>{ box(g,.44,.2,.44,TIEFLILA,x,.1,0); walze(g,.08,2.7,MESSING,x,1.35,0); ball(g,.13,STERNGOLD,x,2.75,0); });
      const sn=walze(g,.025,3.2,0xd8c8a0,0,2.5,0); sn.rotation.z=Math.PI/2;
      const KM=new THREE.MeshLambertMaterial({map:kalenderBild(),side:THREE.DoubleSide,emissive:0x1a1a1a});
      const seite=(i,par,x,y,z)=>{ const geo=new THREE.PlaneGeometry(.62,.93), uv=geo.attributes.uv; for(let j=0;j<uv.count;j++) uv.setX(j,(i+uv.getX(j))/5); const m=new THREE.Mesh(geo,KM); m.position.set(x,y,z); par.add(m); return m; };
      for(let i=0;i<4;i++){ const x=-1.05+i*.7, h=lebt(g,x,2.48,0); seite(i,h,0,-.5,0); box(h,.12,.1,.06,STERNGOLD,0,-.02,0); k.anim.push(t=>{ h.rotation.x=Math.sin(t*1.3+i)*.12; }); }
      [[-.6,3.25,.1,4,0],[.7,3.55,-.1,1,2]].forEach(e=>{ const h=lebt(g,e[0],e[1],e[2]); seite(e[3],h,0,0,0);
        k.anim.push(t=>{ h.position.y=e[1]+Math.sin(t*1.1+e[4])*.15; h.rotation.y=Math.sin(t*.6+e[4])*.5; h.rotation.z=Math.sin(t*.9+e[4])*.15; }); });
      verschmelze(g); k.verdecker(g,-8.2,7.6,1.6); } },
  { x:8.2, z:7.4, steh:[8.2,9.6], r:1.0, treffer:[2.0,3.7,2.0], baue(g,k){ /* 7 Wasseruhr: drei Gefäße übereinander, das Wasser tropft von oben nach unten, unten steigt der Wasserstand */
      walze(g,.95,.2,TIEFLILA,0,.1,0); walze(g,.8,.06,STERNGOLD,0,.23,0);
      walze(g,.08,3.4,MESSING,0,1.9,-.72); ball(g,.15,STERNGOLD,0,3.65,-.72);
      const WM=leuchtMat(WASSER,0x1a5a9a);
      [[3.0,.5],[2.05,.6]].forEach(e=>{ rohr(g,e[1],e[1]*.55,.32,MESSING,0,e[0],0,16,true); walze(g,e[1]*.55,.04,MESSING,0,e[0]-.16,0); walze(g,e[1]*.92,.03,WM,0,e[0]+.1,0); box(g,.08,.08,.72-e[1]*.5,MESSING,0,e[0],-.72+(.72-e[1]*.5)/2); walze(g,.04,.12,MESSING,0,e[0]-.22,0); });
      rohr(g,.6,.6,1.1,glas,0,.82,0,20,true); walze(g,.62,.06,STERNGOLD,0,1.38,0); walze(g,.62,.06,STERNGOLD,0,.28,0);
      box(g,.05,1.0,.03,STERNGOLD,.5,.82,.42); for(let i=0;i<5;i++) box(g,.12,.025,.03,STERNGOLD,.46,.4+i*.2,.43);
      const lv=lebt(g,0,.31,0); walze(lv,.56,1,WM,0,.5,0);
      const sw=lebt(g,0,.6,0); ball(sw,.1,STERNGOLD,0,0,0);
      const n=10, im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xc8ecff),n), o=new THREE.Object3D(); im.frustumCulled=false; im.userData.lebendig=true; g.add(im);
      k.anim.push(t=>{ const u=(t*.04)%1, s=.15+.8*u; lv.scale.y=s; sw.position.y=.31+s+.06;
        for(let i=0;i<n;i++){ const oben=i<5, v=((t*.9)+(i%5)/5)%1, y0=oben?2.75:1.8, y1=oben?2.12:.31+s; o.position.set(0,y0-(y0-y1)*v*v,0); o.scale.set(.035,.05,.035); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; });
      verschmelze(g); k.verdecker(g,8.2,7.4,1.3); } },
  { x:15.2, z:9.6, dreh:-.8, steh:[13.6,11.2], r:.85, treffer:[2.0,3.2,.9], baue(g,k){ /* 8 Sternenkarte-Ständer: Staffelei mit einer Sternenkarte, Sternbilder als Punkte und Linien */
      strich(g,[-.75,0,.35],[-.15,3.0,-.05],.05,MESSING); strich(g,[.75,0,.35],[.15,3.0,-.05],.05,MESSING); strich(g,[0,0,-.85],[0,2.8,-.05],.05,MESSING);
      [[-.75,.35],[.75,.35],[0,-.85]].forEach(p=>ball(g,.08,STERNGOLD,p[0],.05,p[1]));
      box(g,1.9,.08,.3,MESSING,0,1.12,.3); box(g,1.9,.06,.06,STERNGOLD,0,1.19,.44);
      const b=gruppe(g,0,1.95,.2); b.rotation.x=-.12; box(b,1.96,1.5,.06,STERNGOLD,0,0,0);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.35),new THREE.MeshLambertMaterial({map:sternkarteBild(),emissive:0x1a1a30})); m.position.z=.04; b.add(m);
      ball(g,.1,STERNGOLD,0,3.05,-.05);
      verschmelze(g); k.verdecker(g,15.2,9.6,1.2); } },
  { x:14.0, z:-11.7, steh:[14.0,-9.4], kasten:[3.8,1.0], treffer:[3.8,3.9,1.0], baue(g,k){ /* 9 Zahnrad-Uhrwerk: offenes Uhrwerk mit drehenden Messingzahnrädern auf einem Sockel */
      box(g,3.6,.7,.9,TIEFLILA,0,.35,0); box(g,3.7,.08,1.0,STERNGOLD,0,.72,0);
      [-1.7,1.7].forEach(x=>{ box(g,.14,3.0,.14,MESSING,x,2.2,-.2); ball(g,.12,STERNGOLD,x,3.75,-.2); });
      box(g,3.54,.14,.14,MESSING,0,3.7,-.2); box(g,3.3,2.9,.06,NACHTBLAU,0,2.2,-.35);
      const R=[[-.45,2.15,.85,MESSING,.4],[1.0,2.45,.5,STERNGOLD,-.68],[.95,1.3,.4,ZAHNKUPFER,.85],[-1.15,3.2,.32,ZAHNKUPFER,-1.06],[-1.2,1.2,.3,STERNGOLD,-1.13]];
      const raeder=R.map((e,i)=>zahnrad(g,e[0],e[1],.12+(i%2)*.06,e[2],e[3]));
      const unruh=lebt(g,1.15,3.3,.2); ring(unruh,.22,.03,STERNGOLD,0,0,0); box(unruh,.44,.04,.03,STERNGOLD,0,0,0); verschmelze(unruh);
      k.anim.push(t=>{ raeder.forEach((r,i)=>{ r.rotation.z=t*R[i][4]; }); unruh.rotation.z=Math.sin(t*5)*1.2; });
      verschmelze(g); } },
  { x:-15.2, z:9.4, steh:[-14.4,11.8], r:1.0, treffer:[2.8,5.2,2.8], baue(g,k){ /* 10 Jahreszeiten-Baum: Krone in vier Vierteln (Blüten, Laub, Herbstlaub, Schnee) */
      rohr(g,.22,.38,2.6,RINDE,0,1.3,0,10); [-1,1].forEach(v=>ball(g,.3,RINDE,v*.3,.12,v*.1,1.2,.4,1));
      const VIER=[[3*Math.PI/4,[BLUETE,BLUETE2,0xfbe0ea]],[5*Math.PI/4,[LAUB,LAUB2,FRISCHGRUEN]],[7*Math.PI/4,[LAUBORANGE,LAUBROT,LAUBGELB]],[Math.PI/4,[SCHNEE,SCHNEE2,WEISS]]];
      const kr=gruppe(g,0,0,0);
      VIER.forEach(e=>{ const a=e[0]; strich(g,[0,2.2,0],[Math.cos(a)*1.0,3.1,Math.sin(a)*1.0],.08,RINDE);
        [[0,1.0,3.5,.75],[-.4,.7,3.1,.6],[.4,.7,3.2,.6],[-.25,.45,4.1,.55],[.3,1.25,3.0,.5],[0,.35,3.7,.6]].forEach((c,j)=>{ const w=a+c[0]; ball(kr,c[3],e[1][j%3],Math.cos(w)*c[1],c[2],Math.sin(w)*c[1],1,.85,1); }); });
      JZ.sparsam(kr);
      /* am Boden: Blütenblätter, Gras, Herbstlaub, Schnee */
      const P=[]; VIER.forEach((e,q)=>{ for(let i=0;i<14;i++){ const w=e[0]+(zufall()-.5)*1.3, r=.6+zufall()*.9; P.push([Math.cos(w)*r,.02,Math.sin(w)*r,.12,.02,.08,e[1][i%3],zufall()*3]); } });
      JZ.viele(g,GEO.sph,P);
      JZ.rieseln(k,g,24,[BLUETE2,LAUBORANGE,WEISS,LAUBGELB],.06,.5,-1.6,1.6,-1.6,1.6,3.6,true);
      verschmelze(g); k.verdecker(g,-15.2,9.4,2.0); } }
];

return { titel:'Das Zeitportal', breite:B, tiefe:T, himmel:0x0c0e2c, baue, gegenstaende, verstecke };
})();

/* Schlussbild Jahreszeiten-Reise: Die Jahresuhr läuft wieder.
   Eine runde Wiese ist in vier Viertel geteilt, im Uhrzeigersinn wie das Jahr: hinten links der Frühling (hellgrün, Krokusse,
   Tulpen, rosa blühender Kirschbaum, Ententeich mit Entenfamilie, Hochbeet), hinten rechts der Sommer (Sand, kleines Wasser,
   Sonnenschirm mit Handtuch, Wasserball, Sandburg, Sonnenblumen, Möwe), vorn rechts der Herbst (oranges Laub, Kürbisse,
   bunter Baum, Strohballen, Apfelkiste, Pilze, Eichhörnchen), vorn links der Winter (Schnee, Schneemann, verschneite Tannen,
   Schlitten, Futterkrippe mit Reh). Steinplatten-Wege trennen die Viertel.
   In der Mitte steht die große Jahresuhr auf einem Steinsockel: Holzgehäuse mit Giebeldach, Zifferblatt in vier
   Jahreszeiten-Farben mit Messingrahmen und den Zahlen 1 bis 12, die Zeiger laufen wieder, das Pendel schwingt. Oben im Giebel
   geht ein Türchen auf, der Kuckuck kommt heraus, wippt und ruft (goldene Klangringe), dann schlüpft er zurück.
   Über jedem Viertel rieselt das Passende: Blütenblätter, Sonnenglitzern, bunte Blätter, Schneeflocken.
   Vorn winken groß: die Gärtnerin (Strohhut, Blumentopf), das Winterkind (Mütze, Schal), die Jahreszeiten-Fee (langes Kleid
   in Pastell-Regenbogenfarben, durchsichtige Flügel, Blütenkrone; sie schwebt), in der Mitte jubelt die Spielfigur, dann das
   Sommerkind (Sonnenhut, Eis) und der Bauer (Latzhose, Kürbis). Rechts daneben ein Kürbisstapel.
   Tiere: Entenfamilie, Möwe, Eichhörnchen, Reh, Schmetterlinge, Bienen. Große Urkunde links über der Wiese.
   Freundlicher Taghimmel mit Sonne und Wolken, grüne Hügel und Bäume rundherum, alles innerhalb von etwa 90.
   Keine Waffen, keine religiösen Zeichen, keine Schrift außer dem Wort Urkunde und den Zahlen der Uhr.
   Zeiten (Sekunden): Zeiger laufen ab 0 an, Kuckuck ruft alle 5 Sekunden (zuerst ab 1), Urkunde schwebt ab 0.3 herein,
   Menschen winken ab 0.6 (voll ab 1.6), Konfetti ab 0.8; Kamera pendelt sanft ab 4. */
FINALE3D.jahreszeiten = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, DUNKEL, ROSA, LILA, MINT, HELLBLAU,
    BLUETE, BLUETE2, KROKUS, TULPE, FRISCHGRUEN, SAND, SAND2, MEERBLAU, MEERTUERKIS, LAUBROT, LAUBORANGE, LAUBGELB, ACKER, SCHNEE, SCHNEE2, KUERBIS, MESSING, SANDSTEIN, STROH, FELL, FELL2 } = JZ;
  /* Konfetti in den Farben der vier Jahreszeiten */
  const BUNT=[0xf6a0c0,0x8ad04a,0xffd23a,0x4ab8f0,0xf08a24,0xd8402a,0xffffff,0xa8d8f8];

  /* ---------- Werkzeuge ---------- */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };
  const hand=(f,v)=>gruppe(v>0?f.armR:f.armL,v*.16,-.62,.04);
  /* Zeichen der vier Jahreszeiten auf Leinwand (Blüte, Sonne, Blatt, Schneeflocke), s = Größe */
  const zeichen=(g,art,x,y,s)=>{
    if(art===0){ g.fillStyle='#f27aa8'; for(let i=0;i<5;i++){ const a=i*Math.PI*2/5-Math.PI/2; g.beginPath(); g.arc(x+Math.cos(a)*s*.5,y+Math.sin(a)*s*.5,s*.36,0,7); g.fill(); } g.fillStyle='#ffd23a'; g.beginPath(); g.arc(x,y,s*.28,0,7); g.fill(); }
    if(art===1){ g.strokeStyle='#f0a010'; g.lineWidth=s*.12; for(let i=0;i<8;i++){ const a=i*Math.PI/4; g.beginPath(); g.moveTo(x+Math.cos(a)*s*.55,y+Math.sin(a)*s*.55); g.lineTo(x+Math.cos(a)*s*.9,y+Math.sin(a)*s*.9); g.stroke(); } g.fillStyle='#ffc21a'; g.beginPath(); g.arc(x,y,s*.45,0,7); g.fill(); }
    if(art===2){ g.fillStyle='#e8761a'; g.beginPath(); g.ellipse(x,y,s*.4,s*.8,.6,0,7); g.fill(); g.strokeStyle='#9a4a10'; g.lineWidth=s*.08; g.beginPath(); g.moveTo(x-s*.5,y+s*.65); g.lineTo(x+s*.4,y-s*.6); g.stroke(); }
    if(art===3){ g.strokeStyle='#4a86c8'; g.lineWidth=s*.12; g.lineCap='round'; for(let i=0;i<3;i++){ const a=i*Math.PI/3; g.beginPath(); g.moveTo(x-Math.cos(a)*s*.85,y-Math.sin(a)*s*.85); g.lineTo(x+Math.cos(a)*s*.85,y+Math.sin(a)*s*.85); g.stroke(); }
      for(let i=0;i<6;i++){ const a=i*Math.PI/3, px=x+Math.cos(a)*s*.55, py=y+Math.sin(a)*s*.55; g.beginPath(); g.moveTo(px+Math.cos(a+2.2)*s*.22,py+Math.sin(a+2.2)*s*.22); g.lineTo(px,py); g.lineTo(px+Math.cos(a-2.2)*s*.22,py+Math.sin(a-2.2)*s*.22); g.stroke(); } } };

  /* ---------- Taghimmel, Licht, Dunst ---------- */
  const DUNST=0xd8ecf6;
  sc.background=new THREE.Color(DUNST);
  sc.fog=new THREE.Fog(DUNST,55,106);
  const himmelslicht=new THREE.HemisphereLight(0xf4faff,0x6a8a4a,.82); sc.add(himmelslicht);
  const sonnenLicht=new THREE.DirectionalLight(0xfff0d0,.62); sonnenLicht.position.set(14,26,18); sc.add(sonnenLicht);
  const CZ=-8, R=14; /* Mitte und Halbmesser der Jahreszeiten-Wiese, die Uhr steht in der Mitte */
  const L1=new THREE.PointLight(0xfff0d0,.5,16); L1.position.set(0,8,CZ+5); sc.add(L1);
  const L2=new THREE.PointLight(0xfff4e0,.4,18); L2.position.set(0,5.5,12); sc.add(L2);

  /* Himmelskuppel folgt der Kamera (Halbmesser 86), darin Sonne und Wolken */
  const himmel=gruppe(sc,0,0,0);
  const himmelBild=bild(4,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#3a86dc'); v.addColorStop(.25,'#5aa2e8'); v.addColorStop(.4,'#8cc2f0');
    v.addColorStop(.48,'#c4e2f6'); v.addColorStop(.5,'#d8ecf6'); v.addColorStop(1,'#d8ecf6'); g.fillStyle=v; g.fillRect(0,0,4,512); });
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(86,24,24),new THREE.MeshBasicMaterial({map:himmelBild,side:THREE.BackSide,fog:false,depthWrite:false}));
  kuppel.frustumCulled=false; kuppel.renderOrder=-2; himmel.add(kuppel);
  const sonne=new THREE.Mesh(new THREE.CircleGeometry(4,32),basis(0xfff6c0,{fog:false})); sonne.position.set(34,38,-64); sonne.lookAt(0,0,0); himmel.add(sonne);
  const sonnenSchein=schein(himmel,'rgba(255,240,170,.8)',34,38,-63,26); sonnenSchein.material.fog=false;
  const wolken=gruppe(himmel,0,0,0), wolkeM=basis(0xffffff,{fog:false});
  [[-38,30,-62,1],[6,44,-68,.8],[56,22,-48,.9],[-62,20,-30,1],[-14,26,-74,.7]].forEach(w=>{ const g=gruppe(wolken,w[0],w[1],w[2]); g.lookAt(0,w[1],0); g.scale.setScalar(w[3]);
    [[0,0,5],[-5,-1,3.6],[5.4,-1.2,3.8],[-2.4,2.2,3.4],[2.6,2,3.6],[-8.6,-2,2.4],[8.8,-2.2,2.4]].forEach(p=>{ const m=new THREE.Mesh(GEO.sph,wolkeM); m.position.set(p[0],p[1],0); m.scale.set(p[2],p[2]*.62,p[2]*.5); g.add(m); }); });
  verschmelze(wolken);

  /* Grüne Hügel in der Ferne (innerhalb etwa 90 von der Kamera) */
  const huegel=gruppe(sc,0,0,0);
  [[-44,-44,26,9,0x7aae5a],[-12,-52,24,8,0x8aba62],[16,-50,28,10,0x74a854],[46,-40,24,8,0x86b660],[-60,-12,20,7,0x80b25c],[60,-10,20,7,0x7aae5a]].forEach(h=>{
    const m=new THREE.Mesh(GEO.sph,new THREE.MeshLambertMaterial({color:h[4],fog:false})); m.scale.set(h[2],h[3],h[2]*.5); m.position.set(h[0],-1.2,h[1]); huegel.add(m); });
  fertig(huegel);

  /* ---------- Boden: Wiese ringsum, runde Jahreszeiten-Wiese in vier Vierteln ---------- */
  const gras=JZ.kornBild('#74b04a',['rgba(170,220,100,.5)','rgba(50,100,30,.38)','rgba(250,250,200,.25)'],true); gras.wrapS=gras.wrapT=THREE.RepeatWrapping; gras.repeat.set(220/9,220/9);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(220,220),new THREE.MeshLambertMaterial({map:gras})); boden.rotation.x=-Math.PI/2; boden.position.set(0,0,-8); sc.add(boden);
  const flecken=(grund,punkte,n,gr)=>bild(256,256,g=>{ g.fillStyle=grund; g.fillRect(0,0,256,256);
    for(let i=0;i<n;i++){ g.fillStyle=punkte[i%punkte.length]; g.beginPath(); g.ellipse(zufall()*256,zufall()*256,gr*(.5+zufall()),gr*(.3+zufall()*.5),zufall()*3,0,7); g.fill(); } });
  /* Viertel: Winkel in der Fläche (0 = nach rechts, gegen den Uhrzeiger), nach dem Hinlegen: 0..90 hinten rechts, 90..180 hinten links usw. */
  const VIERTEL=[
    [Math.PI/2,flecken('#9ad860',['#b8ec7a','#7cc04a','#ffffff','#f6a8c8','#c8a0f0'],420,4)],            /* Frühling, hinten links */
    [0,flecken('#ecd49a',['#f6e4b4','#d8b878','#fff4d0'],520,3)],                                           /* Sommer, hinten rechts */
    [-Math.PI/2,flecken('#d8862a',['#e8a03a','#c8402a','#e8c03a','#a8601a'],520,6)],                     /* Herbst, vorn rechts */
    [Math.PI,flecken('#f4f8ff',['#ffffff','#dce6f4','#e8f0fa'],300,8)] ];                                  /* Winter, vorn links */
  VIERTEL.forEach(v=>{ v[1].wrapS=v[1].wrapT=THREE.RepeatWrapping; v[1].repeat.set(5,5);
    const m=new THREE.Mesh(new THREE.CircleGeometry(R,24,v[0],Math.PI/2),new THREE.MeshLambertMaterial({map:v[1]})); m.rotation.x=-Math.PI/2; m.position.set(0,.012,CZ); sc.add(m); });
  /* Steinplatten-Wege zwischen den Vierteln, Rand aus Büschen, Steinen, Laub und Schneehügeln */
  const PL=[], RAND=[];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{ for(let r=2.6;r<R-.3;r+=.95) PL.push([d[0]*r+(zufall()-.5)*.12,.03,CZ+d[1]*r+(zufall()-.5)*.12,.42,.05,.42,zufall()<.5?0xd8d2c4:0xc4bcae,zufall()*3]); });
  for(let i=0;i<72;i++){ const a=i/72*Math.PI*2+.04, x=Math.cos(a)*(R+.15), z=CZ-Math.sin(a)*(R+.15), q=Math.floor(((a%(Math.PI*2))/(Math.PI/2)));
    const F=[[SAND2,0xf4e2b8,0xfff0f0],[LAUB2,BLUETE2,LAUB],[SCHNEE,SCHNEE2,SCHNEE],[LAUBORANGE,LAUBROT,LAUBGELB]][q], gr=.3+zufall()*.22;
    RAND.push([x,gr*.35,z,gr,gr*.7,gr,F[i%3]]); }
  JZ.viele(sc,GEO.cyl,PL); JZ.viele(sc,GEO.sph,RAND);
  /* Wiese ringsum: Halme und Blümchen, frei um die Jahreszeiten-Wiese */
  JZ.wiesenschmuck(sc,-28,28,-30,14,700,160,(x,z)=>Math.hypot(x,z-CZ)>R+.8);

  /* Bäume und Büsche rings um die Wiese */
  const wald=gruppe(sc,0,0,0);
  for(let i=0;i<22;i++){ const f=-1.95+i/21*3.9, r=19+(i%3)*3.2+zufall()*1.5, x=Math.sin(f)*r, z=CZ-Math.cos(f)*r, h=5+zufall()*3;
    if(i%3===1) JZ.tanne(wald,x,z,h+1.5); else JZ.laubbaum(wald,x,z,h,[LAUB,LAUB2,0x5aa83a][i%3]); }
  [[-16,2],[16.5,1.5],[-17.5,-6],[17.8,-7],[-12,-23.5],[12.5,-24],[0,-25]].forEach((p,i)=>JZ.busch(wald,p[0],p[1],.9+(i%3)*.2));
  fertig(wald);

  /* ---------- Frühling (hinten links) ---------- */
  const fr=gruppe(sc,0,0,0);
  /* rosa blühender Kirschbaum */
  const kirsch=(par,x,z,h)=>{ const g=gruppe(par,x,0,z); rohr(g,h*.045,h*.075,h*.52,RINDE,0,h*.26,0,10);
    [[-1,.05],[1,-.06],[.2,1]].forEach(s=>strich(g,[0,h*.4,0],[s[0]*h*.22,h*.64,s[1]*h*.2],h*.028,RINDE));
    const B=[BLUETE,BLUETE2,0xfff0f4,BLUETE];
    for(let i=0;i<18;i++){ const a=i*2.4, r=h*(.08+zufall()*.22), y=h*(.6+zufall()*.3); ball(g,h*(.1+zufall()*.06),B[i%4],Math.cos(a)*r,y,Math.sin(a)*r*.8,1,.82,1); }
    return JZ.sparsam(g); };
  kirsch(fr,-6.2,-16.2,6.8);
  JZ.laubbaum(fr,-11.6,-15.2,4.6,FRISCHGRUEN);
  /* Blütenblätter unter dem Kirschbaum */
  const BB=[]; for(let i=0;i<70;i++){ const a=zufall()*6.3, r=zufall()*2.6; BB.push([-6.2+Math.cos(a)*r,.03,-16.2+Math.sin(a)*r,.09,.012,.07,i%2?BLUETE:BLUETE2,zufall()*3]); }
  JZ.viele(fr,GEO.box,BB);
  /* Tulpen in drei Beeten, Krokusse überall im Frühlingsviertel */
  const STIEL=[], KELCH=[], KROK=[];
  [[-3,-12.2,1.2],[-8.8,-16.6,1],[-2.6,-17.4,.9]].forEach((b,j)=>{ for(let i=0;i<16;i++){ const a=i*2.4, r=Math.sqrt(i/16)*b[2], x=b[0]+Math.cos(a)*r, z=b[1]+Math.sin(a)*r, h=.45+zufall()*.15;
    STIEL.push([x,h/2,z,.022,h,.022,LAUB3]); KELCH.push([x,h+.06,z,.085,.13,.085,[TULPE,GELB,ROSA,WEISS,0xf07a2a][(i+j)%5]]); } });
  for(let i=0;i<110;i++){ const x=-.8-zufall()*12.4, z=CZ-.8-zufall()*12.4; if(Math.hypot(x,z-CZ)>R-.6) continue;
    if(Math.hypot(x+10,z+11)<2.8||Math.hypot(x+6.2,z+16.2)<.8) continue; KROK.push([x,.1,z,.05,.18,.05,[KROKUS,WEISS,GELB,0xc8a0f0][i%4]]); }
  JZ.viele(fr,GEO.cyl,STIEL); JZ.viele(fr,GEO.sph,KELCH); JZ.viele(fr,GEO.cone,KROK);
  /* Ententeich mit Steinrand, Schilf und Seerosenblättern */
  const TX=-10, TZ=-11;
  const teich=new THREE.Mesh(new THREE.CircleGeometry(1,32),mat(0x5ab0e0,{emissive:0x103048})); teich.rotation.x=-Math.PI/2; teich.scale.set(2.5,1.7,1); teich.position.set(TX,.04,TZ); fr.add(teich);
  const TS=[]; for(let i=0;i<26;i++){ const a=i/26*Math.PI*2, g=.18+zufall()*.12; TS.push([TX+Math.cos(a)*2.6,g*.35,TZ+Math.sin(a)*1.8,g*1.3,g*.7,g,i%2?STEIN:STEIN2]); }
  JZ.viele(fr,GEO.sph,TS);
  for(let i=0;i<7;i++){ const x=TX-2.2+(i%4)*.22, z=TZ-.9+Math.floor(i/4)*.3+i*.05; walze(fr,.025,1.1+(i%3)*.2,LAUB3,x,.6,z); walze(fr,.06,.26,HOLZ2,x,1.1+(i%3)*.2,z); }
  [[1.2,.5],[.6,-.8],[-.6,.9]].forEach(p=>{ walze(fr,.28,.02,LAUB,TX+p[0],.06,TZ+p[1]); ball(fr,.08,0xfff0f4,TX+p[0]+.1,.1,TZ+p[1]); });
  /* Hochbeet mit Pflänzchen und Gießkanne, Vogelhaus */
  box(fr,2.4,.5,1.1,HOLZ,-3.2,.25,-19.8); box(fr,2.2,.06,.9,ACKER,-3.2,.52,-19.8);
  for(let i=0;i<10;i++) ball(fr,.1,LAUB2,-4.1+(i%5)*.45,.6,-20.05+Math.floor(i/5)*.5,1,.8,1);
  const kanne=gruppe(fr,-1.5,0,-19.2); walze(kanne,.22,.42,0x3aa86a,0,.21,0); strich(kanne,[.18,.15,0],[.52,.42,0],.035,0x3aa86a); walze(kanne,.06,.04,0x3aa86a,.53,.43,0); ring(kanne,.16,.03,0x3aa86a,-.05,.44,0,Math.PI);
  walze(fr,.06,2.2,HOLZ2,-13,1.1,-8.9); box(fr,.5,.5,.5,HELLHOLZ,-13,2.4,-8.9); ball(fr,.1,DUNKEL,-13,2.45,-8.64,1,1,.2);
  [-1,1].forEach(v=>{ const d=box(fr,.42,.05,.66,ROT,v*.17-13,2.76,-8.9); d.rotation.z=-v*.75; });
  JZ.sparsam(fr); ohneSchatten(fr);

  /* ---------- Sommer (hinten rechts) ---------- */
  const so=gruppe(sc,0,0,0);
  /* kleines Wasser mit hellem Ufer */
  const WX=7.4, WZ=-13.2;
  const ufer=new THREE.Mesh(new THREE.CircleGeometry(1,32),mat(0xf6e8c0)); ufer.rotation.x=-Math.PI/2; ufer.scale.set(3.1,2.15,1); ufer.position.set(WX,.025,WZ); so.add(ufer);
  const wasser=new THREE.Mesh(new THREE.CircleGeometry(1,32),mat(MEERTUERKIS,{emissive:0x0a3a48})); wasser.rotation.x=-Math.PI/2; wasser.scale.set(2.6,1.7,1); wasser.position.set(WX,.04,WZ); so.add(wasser);
  const wellen=[0,1,2].map(i=>{ const m=new THREE.Mesh(new THREE.RingGeometry(.92,1,32),basis(0xffffff,{transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(WX,.06,WZ); sc.add(m); return m; });
  const wglitzer=[[-1,.3],[.8,-.5],[.2,.7],[1.4,.2]].map(p=>schein(sc,'rgba(255,255,235,.95)',WX+p[0],.25,WZ+p[1],.5));
  /* Sonnenschirm mit Streifen, Handtuch, Eimer und Schaufel, Sandburg */
  const schirm=gruppe(so,3.9,0,-11.2);
  walze(schirm,.05,2.5,WEISS,0,1.25,0); ball(schirm,.07,ROT,0,2.62,0);
  for(let i=0;i<8;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(1.7,.6,3,1,true,i*Math.PI/4,Math.PI/4),mat(i%2?WEISS:0xe8403a,{side:THREE.DoubleSide})); m.position.y=2.32; schirm.add(m); }
  [0xf2c14e,0x2fb4ff,0xf2c14e,0x2fb4ff,0xf2c14e].forEach((c,i)=>box(so,.34,.02,2,c,3.2+i*.34,.03,-10.4));
  walze(so,.2,.32,0xe8403a,5.6,.16,-8.9); ring(so,.18,.02,DUNKEL,5.6,.34,-8.9,Math.PI);
  strich(so,[6,.05,-8.6],[6.45,.05,-9.1],.03,GELB); box(so,.2,.02,.16,GELB,6.5,.05,-9.18);
  const burg=gruppe(so,10.2,0,-9.6);
  walze(burg,.9,.5,SAND2,0,.25,0); walze(burg,.6,.42,SAND2,0,.71,0); walze(burg,.3,.4,SAND2,0,1.12,0); kegel(burg,.32,.34,SAND2,0,1.49,0);
  [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.4; walze(burg,.18,.7,SAND2,Math.cos(a)*.95,.35,Math.sin(a)*.95); kegel(burg,.2,.26,SAND2,Math.cos(a)*.95,.83,Math.sin(a)*.95); });
  ball(burg,.06,0xfff4e8,.5,.52,.6); ball(burg,.05,0xf6a0b4,-.4,.5,.7);
  /* Sonnenblumen im Bogen am Rand */
  for(let i=0;i<8;i++){ const f=.2+i*.16, r=12.4, x=Math.sin(f)*r, z=CZ-Math.cos(f)*r, h=2.1+(i%3)*.35, g=gruppe(so,x,0,z);
    walze(g,.05,h,LAUB3,0,h/2,0); [-1,1].forEach(v=>ball(g,.22,LAUB,v*.2,h*.45+(v>0?.25:0),0,1.2,.2,.6));
    const kopf=gruppe(g,0,h,.05); kopf.rotation.x=-.35; kopf.rotation.y=-x*.03;
    const sch=walze(kopf,.24,.08,0x6a3a10,0,0,.05); sch.rotation.x=Math.PI/2;
    for(let j=0;j<12;j++){ const a=j/12*Math.PI*2, b=ball(kopf,.13,0xffc81a,Math.cos(a)*.38,Math.sin(a)*.38,.02,1.15,.45,.18); b.rotation.z=a; } }
  JZ.sparsam(so); ohneSchatten(so);
  /* Wasserball hüpft */
  const wball=gruppe(sc,6.4,0,-10.2); wball.userData.lebendig=true;
  [0xe8403a,0xffffff,0x2fb4ff,0xf2c14e].forEach((c,i)=>{ const m=new THREE.Mesh(new THREE.SphereGeometry(.3,12,8,i*Math.PI/2,Math.PI/2),mat(c)); wball.add(m); });

  /* ---------- Herbst (vorn rechts) ---------- */
  const he=gruppe(sc,0,0,0);
  const bunterBaum=(par,x,z,h,F)=>{ const g=gruppe(par,x,0,z); rohr(g,h*.05,h*.08,h*.56,RINDE,0,h*.28,0,10);
    [-1,1].forEach(s=>strich(g,[0,h*.42,0],[s*h*.2,h*.62,s*h*.05],h*.03,RINDE));
    [[0,.8,0,.24],[-.2,.68,.05,.18],[.22,.69,-.04,.19],[.04,.66,.18,.17],[-.05,.9,-.05,.15],[.14,.82,.12,.13]].forEach((e,i)=>ball(g,h*e[3],F[i%F.length],h*e[0],h*e[1],h*e[2],1,.88,1));
    return JZ.sparsam(g); };
  bunterBaum(he,9,-3.2,6.6,[LAUBORANGE,LAUBROT,LAUBGELB,0xd8602a]);
  bunterBaum(he,12.2,-6.6,4.2,[LAUBGELB,0xf0d050,LAUBORANGE]);
  /* Kürbisse */
  const kuerbis=(par,x,y,z,r)=>{ ball(par,r,KUERBIS,x,y+r*.78,z,1.15,.78,1.15); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.4; ball(par,r*.66,0xe07a1a,x+Math.cos(a)*r*.5,y+r*.78,z+Math.sin(a)*r*.5,1,1.12,1); });
    walze(par,r*.1,r*.4,0x5a6a2a,x,y+r*1.5,z); };
  [[4.6,-4.2,.42],[5.4,-3.4,.32],[7.6,-5.3,.5],[3.4,-1.6,.36],[11.4,-3.4,.4],[7.4,.4,.3],[8.4,1.6,.34],[2.4,-6.2,.3]].forEach(p=>kuerbis(he,p[0],0,p[1],p[2]));
  /* Strohballen, Apfelkiste, Pilze, Laubhaufen, Blätter am Boden */
  [[5,-6.6,.3],[6.4,-6.9,-.2]].forEach(p=>{ const b=walze(he,.55,1.1,STROH,p[0],.55,p[1]); b.rotation.z=Math.PI/2; b.rotation.y=p[2]; });
  box(he,1,.5,.7,HOLZ,3.3,.25,-3.4); for(let i=0;i<8;i++) ball(he,.12,i%3?ROT:0x8ac03a,2.95+(i%4)*.22,.56,-3.55+Math.floor(i/4)*.3);
  [[10.6,-.9],[11,-1.3],[10.2,-1.4]].forEach((p,i)=>{ walze(he,.06,.2+i*.04,CREME,p[0],.1+i*.02,p[1]); ball(he,.15,0x9a5a2a,p[0],.22+i*.04,p[1],1,.55,1); });
  const LH=[]; [[9.8,.4,1],[6.2,1.8,.8],[2.6,.6,.7]].forEach(h=>{ for(let i=0;i<9;i++){ const a=i*2.3; LH.push([h[0]+Math.cos(a)*h[2]*.5*(i%3)/2,.15+(i%3)*.08,h[1]+Math.sin(a)*h[2]*.4*(i%3)/2,h[2]*.55,h[2]*.3,h[2]*.5,[LAUBROT,LAUBORANGE,LAUBGELB][i%3]]); } });
  JZ.viele(he,GEO.sph,LH);
  const BL=[]; for(let i=0;i<90;i++){ const x=.8+zufall()*12.4, z=CZ+.8+zufall()*12.6; if(Math.hypot(x,z-CZ)>R-.4) continue; BL.push([x,.03,z,.16,.015,.11,[LAUBROT,LAUBORANGE,LAUBGELB,0xa8601a][i%4],zufall()*3]); }
  JZ.viele(he,GEO.box,BL);
  JZ.sparsam(he); ohneSchatten(he);

  /* ---------- Winter (vorn links) ---------- */
  const wi=gruppe(sc,0,0,0);
  /* verschneite Tannen: auf jeder Stufe liegt Schnee */
  const schneeTanne=(par,x,z,h)=>{ JZ.tanne(par,x,z,h); const g=gruppe(par,x,0,z);
    [[.34,.38,.38],[.27,.34,.58],[.2,.3,.76],[.12,.24,.9]].forEach(e=>kegel(g,h*e[0]*.62,h*e[1]*.62,SCHNEE,0,h*e[2]+h*e[1]*.19+.03,0)); return g; };
  schneeTanne(wi,-10.6,-6.2,6.2); schneeTanne(wi,-12.8,-3.6,3.6); schneeTanne(wi,-3.4,-5.6,2.6);
  /* Schneemann mit Möhrennase, Schal und Mütze */
  const sm=gruppe(wi,-7,0,-4.8); sm.rotation.y=.25;
  ball(sm,.75,SCHNEE,0,.65,0); ball(sm,.52,SCHNEE,0,1.62,0); ball(sm,.37,SCHNEE,0,2.36,0);
  const nase=kegel(sm,.07,.36,ORANGE,0,2.34,.5); nase.rotation.x=Math.PI/2;
  [-1,1].forEach(v=>{ ball(sm,.05,SCHWARZ,v*.13,2.46,.32); strich(sm,[v*.45,1.75,0],[v*1.1,2.25,0],.035,HOLZ3); strich(sm,[v*.95,2.12,0],[v*1.15,2.35,.05],.025,HOLZ3); });
  [1.82,1.6,1.38].forEach(y=>ball(sm,.055,SCHWARZ,0,y,.5));
  ring(sm,.33,.08,ROT,0,2.05,0).rotation.x=Math.PI/2; box(sm,.16,.5,.06,ROT,.18,1.8,.32);
  walze(sm,.4,.05,0x2a4a9a,0,2.62,0); walze(sm,.27,.38,0x2a4a9a,0,2.82,0); ball(sm,.12,WEISS,0,3.06,0);
  /* Schlitten, Futterkrippe, Schneehügel */
  const schl=gruppe(wi,-4,0,-2.6); schl.rotation.y=.5;
  [-1,1].forEach(v=>{ box(schl,1.5,.06,.06,ROT,0,.06,v*.3); strich(schl,[.75,.06,v*.3],[.92,.3,v*.3],.03,ROT); walze(schl,.03,.26,HOLZ2,-.5,.2,v*.3); walze(schl,.03,.26,HOLZ2,.5,.2,v*.3); });
  for(let i=0;i<5;i++) box(schl,.22,.05,.74,HOLZ,-.6+i*.3,.35,0);
  const kr=gruppe(wi,-10.8,0,-1.6);
  [-1,1].forEach(v=>[-1,1].forEach(w=>walze(kr,.06,1.5,HOLZ2,v*.7,.75,w*.4)));
  for(let i=0;i<7;i++) strich(kr,[-.6+i*.2,.6,-.35],[-.6+i*.2,1.2,-.05],.025,HOLZ);
  ball(kr,.5,STROH,0,1.05,-.1,1.4,.35,.5); box(kr,1.8,.08,1.2,HOLZ3,0,1.6,0); box(kr,1.84,.14,1.24,SCHNEE,0,1.7,0);
  const SH=[]; [[-9,1.4,.9],[-5.6,-6.8,.7],[-13.2,-6.2,.6],[-2.2,1.6,.6],[-6.4,-.4,.5],[-6,2.6,.55]].forEach(p=>SH.push([p[0],0,p[1],p[2]*1.4,p[2]*.5,p[2],p[0]%2?SCHNEE:SCHNEE2]));
  JZ.viele(wi,GEO.sph,SH);
  JZ.sparsam(wi); ohneSchatten(wi);

  /* ---------- Die große Jahresuhr in der Mitte ---------- */
  const UHRB=5.2, UHRT=1.6, UU=3.92, UO=10.5, FZC=CZ+UHRT/2, DY=7.15, DR=2.2;
  const uhr=gruppe(sc,0,0,0);
  /* Steinsockel mit Blumen- und Schneekranz */
  box(uhr,3.4,.4,3.4,STEIN,0,.2,CZ); box(uhr,1.8,3.3,1.8,SANDSTEIN,0,2.05,CZ); box(uhr,2.2,.22,1.7,STEIN,0,3.81,CZ);
  for(let i=0;i<28;i++){ const a=i/28*Math.PI*2, x=Math.cos(a)*1.95, z=Math.sin(a)*1.95, F=x<0?(z<0?[BLUETE2,LAUB2]:[SCHNEE,SCHNEE2]):(z<0?[GELB,0xffe070]:[LAUBORANGE,LAUBROT]); ball(uhr,.2,F[i%2],x,.22,CZ+z,1,.8,1); }
  /* Holzgehäuse, helle Vorderplatte, Säulen an den Ecken */
  box(uhr,UHRB,UO-UU,UHRT,HOLZ,0,(UU+UO)/2,CZ); box(uhr,UHRB-.4,UO-UU-.4,.04,HELLHOLZ,0,(UU+UO)/2,FZC+.02);
  [-1,1].forEach(v=>walze(uhr,.14,UO-UU,HOLZ2,v*(UHRB/2),(UU+UO)/2,FZC));
  box(uhr,UHRB+.3,.22,UHRT+.3,HOLZ2,0,UU+.05,CZ);
  /* Giebel (Dreieck) mit Dach, Türchen für den Kuckuck */
  const giebel=teil(uhr,new THREE.CylinderGeometry(1,1,1,3),HOLZ,0,UO+.5,CZ,3.29,UHRT,1); giebel.rotation.x=-Math.PI/2;
  const DA=Math.atan2(1.5,2.85);
  [-1,1].forEach(v=>{ const d=box(uhr,3.65,.2,UHRT+.5,0x8a3a26,v*(1.425+Math.sin(DA)*.11),UO+.75+Math.cos(DA)*.11,CZ); d.rotation.z=-v*DA; });
  ball(uhr,.2,MESSING,0,UO+1.75,CZ); for(let i=0;i<5;i++) ball(uhr,.12,LAUB,(i-2)*.16,UO+1.55-Math.abs(i-2)*.08,FZC+.1,1,.6,.5);
  box(uhr,.74,.86,.04,DUNKEL,0,UO+.45,FZC+.01);
  [[0,UO+.92,.92,.08],[0,UO-.02,.92,.08]].forEach(p=>box(uhr,p[2],p[3],.06,HELLHOLZ,p[0],p[1],FZC+.02)); [-1,1].forEach(v=>box(uhr,.08,.94,.06,HELLHOLZ,v*.42,UO+.45,FZC+.02));
  /* geschnitzte Blätter an der Oberkante und unter dem Zifferblatt */
  for(let i=0;i<13;i++){ const x=-2.4+i*.4; ball(uhr,.15,i%2?LAUB:LAUB2,x,UO-.18,FZC+.08,1,.8,.5); }
  for(let i=0;i<9;i++){ const x=-1.6+i*.4; ball(uhr,.12,i%2?LAUB2:LAUB3,x,4.42,FZC+.07,1,.7,.5); }
  /* Jahreszeiten-Zeichen in den vier Ecken der Vorderseite */
  const MED=[[-2.05,9.9,0xd8f0c0],[2.05,9.9,0xfff0b0],[2.05,4.45,0xffd8b0],[-2.05,4.45,0xdcecfa]];
  MED.forEach(p=>{ const s=walze(uhr,.4,.06,p[2],p[0],p[1],FZC+.06); s.rotation.x=Math.PI/2; ring(uhr,.4,.04,MESSING,p[0],p[1],FZC+.08); });
  { const p=MED[0]; for(let i=0;i<5;i++){ const a=i*Math.PI*2/5; ball(uhr,.12,BLUETE2,p[0]+Math.cos(a)*.15,p[1]+Math.sin(a)*.15,FZC+.11,1,1,.4); } ball(uhr,.08,GELB,p[0],p[1],FZC+.14,1,1,.4); }
  { const p=MED[1]; ball(uhr,.17,0xffc21a,p[0],p[1],FZC+.12,1,1,.4); for(let i=0;i<8;i++){ const a=i*Math.PI/4, b=box(uhr,.05,.1,.03,0xf0a010,p[0]+Math.cos(a)*.27,p[1]+Math.sin(a)*.27,FZC+.11); b.rotation.z=a-Math.PI/2; } }
  { const p=MED[2]; const b=ball(uhr,.26,LAUBORANGE,p[0],p[1],FZC+.11,.55,1,.25); b.rotation.z=.6; }
  { const p=MED[3]; for(let i=0;i<3;i++){ const b=box(uhr,.05,.56,.03,0x4a86c8,p[0],p[1],FZC+.11); b.rotation.z=i*Math.PI/3; } }
  /* Messingrahmen um das Zifferblatt, Mittelknopf */
  ring(uhr,DR+.06,.13,MESSING,0,DY,FZC+.08);
  ball(uhr,.14,MESSING,0,DY,FZC+.22,1,1,.6);
  /* Pendel-Halter und Gewichte (Tannenzapfen an Ketten) */
  box(uhr,.3,.16,.3,MESSING,0,UU-.06,CZ+1);
  [-1,1].forEach(v=>{ strich(uhr,[v*1.15,UU,CZ+.85],[v*1.15,2.75,CZ+.85],.02,DUNKEL); ball(uhr,.17,HOLZ3,v*1.15,2.5,CZ+.85,1,1.7,1); kegel(uhr,.1,.14,HOLZ3,v*1.15,2.82,CZ+.85); });
  JZ.sparsam(uhr); ohneSchatten(uhr);
  /* Zifferblatt: vier Jahreszeiten-Farben, Zahlen 1 bis 12, Zeichen der Jahreszeiten */
  const blattUhr=bild(512,512,g=>{ const M=256;
    [['#fff0a0',-Math.PI/2,0],['#ffd0a0',0,Math.PI/2],['#d4e8fa',Math.PI/2,Math.PI],['#cdeeb0',Math.PI,Math.PI*1.5]].forEach(q=>{ g.beginPath(); g.moveTo(M,M); g.arc(M,M,256,q[1],q[2]); g.closePath(); g.fillStyle=q[0]; g.fill(); });
    g.strokeStyle='#b8902a'; g.lineWidth=5; g.beginPath(); g.arc(M,M,170,0,7); g.stroke();
    for(let i=0;i<60;i++){ const a=i/60*Math.PI*2, r1=i%5?238:226; g.lineWidth=i%5?3:7; g.strokeStyle='#5a4020'; g.beginPath(); g.moveTo(M+Math.cos(a)*r1,M+Math.sin(a)*r1); g.lineTo(M+Math.cos(a)*250,M+Math.sin(a)*250); g.stroke(); }
    g.fillStyle='#3a2a14'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 54px Andika, Arial, sans-serif';
    for(let n=1;n<=12;n++){ const a=-Math.PI/2+n*Math.PI/6; g.fillText(String(n),M+Math.cos(a)*198,M+Math.sin(a)*198+3); }
    [[0,-3*Math.PI/4],[1,-Math.PI/4],[2,Math.PI/4],[3,3*Math.PI/4]].forEach(z=>zeichen(g,z[0],M+Math.cos(z[1])*100,M+Math.sin(z[1])*100,42)); });
  const zblatt=new THREE.Mesh(new THREE.CircleGeometry(DR,48),new THREE.MeshLambertMaterial({map:blattUhr})); zblatt.position.set(0,DY,FZC+.04); sc.add(zblatt);
  /* Zeiger (laufen wieder) */
  const stunde=gruppe(sc,0,DY,FZC+.1), minute=gruppe(sc,0,DY,FZC+.15); stunde.userData.lebendig=minute.userData.lebendig=true;
  box(stunde,.16,1.2,.04,DUNKEL,0,.5,0); ball(stunde,.14,DUNKEL,0,1.12,0,1,1.5,.3); box(stunde,.1,.4,.04,DUNKEL,0,-.15,0);
  box(minute,.1,1.8,.04,DUNKEL,0,.75,0); ball(minute,.1,DUNKEL,0,1.66,0,1,1.6,.3); box(minute,.07,.5,.04,DUNKEL,0,-.2,0);
  fertig(stunde); fertig(minute);
  /* Pendel mit Sonnen-Scheibe */
  const pendel=gruppe(sc,0,UU-.1,CZ+1.02); pendel.userData.lebendig=true;
  strich(pendel,[0,0,0],[0,-1.75,0],.03,MESSING); const ps=walze(pendel,.32,.06,MESSING,0,-1.95,0); ps.rotation.x=Math.PI/2; ball(pendel,.14,0xffc21a,0,-1.95,.05,1,1,.4);
  fertig(pendel);
  /* Türchen (dreht sich zum Öffnen nach vorn auf) und Kuckuck */
  const tuer=gruppe(sc,-.37,UO+.45,FZC+.05); tuer.userData.lebendig=true;
  box(tuer,.74,.86,.05,HOLZ2,.37,0,0); ball(tuer,.05,MESSING,.62,0,.04); box(tuer,.5,.06,.02,HELLHOLZ,.37,.25,.03); box(tuer,.5,.06,.02,HELLHOLZ,.37,-.25,.03);
  fertig(tuer);
  const KZ0=CZ+.2, KZ1=FZC+.55;
  const kuck=JZ.kuckuck(sc,0,UO+.07,KZ0,-Math.PI/2); strich(kuck.g,[-.55,0,0],[.1,0,0],.02,HOLZ3);
  const klang=[0,1].map(()=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(1,.04,6,32),basis(0xffd860,{transparent:true,depthWrite:false,fog:false})); m.position.set(0,UO+.7,FZC+1); sc.add(m); return m; });
  const uhrGlanz=schein(sc,'rgba(255,240,190,.35)',0,DY,FZC+.3,7);

  /* ---------- Tiere ---------- */
  /* Entenfamilie schwimmt im Kreis: Mutter vorn, vier Küken hinterher */
  const ente=(gr,koerper,kopf,schnabel)=>{ const g=gruppe(sc,TX,0,TZ); g.userData.lebendig=true; const e=gruppe(g,0,0,0); e.scale.setScalar(gr);
    ball(e,.3,koerper,0,.2,0,1.4,.75,1); kegel(e,.12,.25,koerper,-.42,.3,0).rotation.z=1.2; ball(e,.17,kopf,.32,.48,0); ball(e,.08,schnabel,.5,.45,0,1.3,.45,1);
    [-1,1].forEach(v=>ball(e,.03,SCHWARZ,.42,.53,v*.1)); ball(e,.2,koerper,-.05,.28,0,1.1,.5,1.2); fertig(e); return g; };
  const enten=[ente(1,0x9a7a5a,0x7a5a3a,ORANGE)]; for(let i=0;i<4;i++) enten.push(ente(.5,0xffe060,0xffe060,ORANGE));
  /* Möwe kreist über dem Wasser */
  const moewe=JZ.vogel(sc,WX,6,WZ,0,0xeaeef2,0xffffff); moewe.g.scale.setScalar(2.4);
  /* Eichhörnchen hüpft mit einer Nuss zwischen Baum und Laubhaufen */
  const hoernchen=gruppe(sc,7.4,0,-1); hoernchen.userData.lebendig=true;
  { const e=gruppe(hoernchen,0,0,0), F=0xb8562a; ball(e,.22,F,0,.28,0,1.25,1,.85); ball(e,.14,0xf4e0c0,.12,.26,0,.8,1,.9); ball(e,.15,F,.24,.52,0);
    [-1,1].forEach(v=>{ kegel(e,.05,.12,F,.22,.7,v*.08); ball(e,.03,SCHWARZ,.36,.56,v*.07); ball(e,.05,F,.12,.08,v*.12,1.6,.6,1); });
    ball(e,.06,0x7a4a1a,.42,.46,0); ball(e,.16,F,-.3,.4,0,.9,1.3,.8); ball(e,.17,F,-.36,.72,0,.9,1.2,.8); ball(e,.14,F,-.24,.96,0,1,1,.8); fertig(e); }
  /* Reh frisst an der Futterkrippe (nickt mit dem Kopf) */
  const reh=gruppe(sc,-8.9,0,-1.6); reh.rotation.y=Math.PI; reh.userData.lebendig=true;
  { const e=gruppe(reh,0,0,0); ball(e,.42,FELL,0,1.05,0,1.5,.8,.75); ball(e,.14,WEISS,-.6,1.1,0,.5,.8,.7);
    [[.45,.18],[.45,-.18],[-.45,.18],[-.45,-.18]].forEach(p=>{ walze(e,.06,.9,FELL2,p[0],.45,p[1]); ball(e,.06,DUNKEL,p[0],.04,p[1]); }); fertig(e); }
  const rehKopf=gruppe(reh,.5,1.25,0);
  { const e=gruppe(rehKopf,0,0,0); strich(e,[0,0,0],[.25,.55,0],.12,FELL); ball(e,.17,FELL,.32,.66,0,1.3,.9,.9); ball(e,.07,DUNKEL,.52,.62,0);
    [-1,1].forEach(v=>{ const r=ball(e,.1,FELL,.22,.86,v*.12,.5,1.3,.4); r.rotation.x=v*.4; ball(e,.03,SCHWARZ,.4,.7,v*.1); }); fertig(e); }
  /* Schmetterlinge */
  JZ.falter(k,-4.5,1.7,-10.5,ROSA,0,1.8); JZ.falter(k,-9,1.5,-14.5,GELB,2,1.6); JZ.falter(k,5.2,1.9,-15,0x4ab8f0,4,1.8);
  JZ.falter(k,3,2.6,2.5,LILA,1.3,2.2); JZ.falter(k,-1.8,2.4,-13,0xf08a24,3.1,1.4);
  /* Bienen um Tulpen und Sonnenblumen (Körper, Streifen und Flügel als Instanzen) */
  const NB=6, BIENE=[[-3,1,-12.2],[-8.8,.9,-16.6],[-2.6,.9,-17.4],[3.2,2.4,-19.6],[6.8,2.6,-18.6],[9.4,2.5,-16.8]];
  const bKoerper=menge(sc,new THREE.SphereGeometry(1,8,6),mat(0xffc81a),NB), bStreif=menge(sc,new THREE.SphereGeometry(1,8,6),mat(0x2a2010),NB);
  const bFluegel=menge(sc,new THREE.CircleGeometry(1,10),basis(0xffffff,{transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}),NB*2);

  /* ---------- Rieseln über den Vierteln ---------- */
  JZ.rieseln(k,sc,50,[BLUETE,BLUETE2,0xffffff],.09,.55,-13,-1,-20,-9,8,true);
  const glitzer=JZ.rieseln(k,sc,44,[0xfff6b0,0xffffff,0xffe070],.055,.4,1,13,-20,-9,8,false);
  glitzer.material.blending=THREE.AdditiveBlending; glitzer.material.transparent=true; glitzer.material.depthWrite=false;
  JZ.rieseln(k,sc,50,[LAUBROT,LAUBORANGE,LAUBGELB],.13,.7,1,13,-7,3,8,true);
  JZ.rieseln(k,sc,70,[0xffffff,0xf0f6ff],.065,.6,-13,-1,-7,3,8,false);

  /* ---------- Vorn winken die Hauptfiguren ---------- */
  const GR=1.28, leute=[];
  const dazu=(f,x,z,art,schwebt)=>leute.push({ f, x, z, art, schwebt:schwebt||0, p:leute.length*1.37 });
  /* Gärtnerin: Strohhut, Schürze, Blumentopf mit Tulpen */
  const gt=JZ.person(null,sc,-6,6.3,0,{ gr:GR, farbe:0x6aa84a, hose:0x4a6aa0, haar:0xb86a2a, schuh:HOLZ3 });
  { const b=gruppe(gt.rumpf,0,0,0); const s=box(b,.48,.7,.04,0x3a7a3a,0,.98,.3); s.rotation.x=-.1; box(b,.12,.14,.03,0x2a5a2a,.1,.9,.33); fertig(b);
    const h=gruppe(gt.kopf,0,0,0); walze(h,.56,.04,STROH,0,.2,0); ball(h,.27,STROH,0,.28,0,1,.62,1); ring(h,.27,.04,0xe8404a,0,.24,0).rotation.x=Math.PI/2; fertig(h);
    const tp=hand(gt,-1); JZ.topfblume(tp,0,-.22,.1,TULPE,.95); fertig(tp); }
  gt.armL.rotation.set(-.55,0,-.15);
  dazu(gt,-6,6.3,'korb');
  /* Winterkind: Mütze mit Bommel, Schal, Fäustlinge */
  const wk=JZ.kind(null,sc,-4,7.2,0,{ gr:.95, farbe:0x3a7ad8, hose:0x3a3a5a, haar:0x3a2a1a, schuh:HOLZ3 });
  { const b=gruppe(wk.rumpf,0,0,0); ring(b,.25,.09,ROT,0,1.56,0).rotation.x=Math.PI/2; box(b,.14,.55,.05,ROT,.14,1.3,.27); [1.1,1.25].forEach(y=>box(b,.15,.05,.06,WEISS,.14,y,.29)); fertig(b);
    const h=gruppe(wk.kopf,0,0,0); ball(h,.32,ROT,0,.12,-.02,1.04,.68,1.04); ring(h,.3,.06,WEISS,0,.02,0).rotation.x=Math.PI/2; ball(h,.12,WEISS,0,.42,0); fertig(h);
    [-1,1].forEach(v=>{ const s=hand(wk,v); ball(s,.12,ROT,0,.03,0); fertig(s); }); }
  dazu(wk,-4,7.2,'beide');
  /* Jahreszeiten-Fee: Kleid in Pastell-Regenbogenfarben, durchsichtige Flügel, Blütenkrone; sie schwebt */
  const fee=JZ.person(null,sc,-2,6.6,0,{ gr:GR*1.05, farbe:0xf8b8d0, rock:true, haar:0xf2d48a, schuh:0xf8b8d0 });
  { const b=gruppe(fee.rumpf,0,0,0), rr=y=>.5-.26*(y-.05)/.95+.025;
    [[.05,.25,0xc8a8f0],[.25,.44,0xa8d0f8],[.44,.62,0xa8ecc8],[.62,.8,0xfff0a0],[.8,.98,0xffc8a0]].forEach(s=>rohr(b,rr(s[1]),rr(s[0]),s[1]-s[0],s[2],0,(s[0]+s[1])/2,0,18));
    ring(b,.3,.04,0xffffff,0,.98,0).rotation.x=Math.PI/2; for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; ball(b,.04,0xffffff,Math.cos(a)*.53,.06,Math.sin(a)*.53); }
    for(let i=0;i<5;i++) ball(b,.1-i*.012,0xf2d48a,0,1.65-i*.17,-.26-i*.02); fertig(b);
    const h=gruppe(fee.kopf,0,0,0); for(let i=0;i<9;i++){ const a=i/9*Math.PI*2; ball(h,.075,[0xf27aa8,0xffd23a,0xffffff,0xc8a0f0,0x8ad04a][i%5],Math.sin(a)*.27,.24,Math.cos(a)*.27); ball(h,.05,LAUB2,Math.sin(a+.35)*.28,.2,Math.cos(a+.35)*.28,1,.5,1.4); } fertig(h); }
  const feeFluegel=[-1,1].map(v=>{ const g=gruppe(fee.rumpf,v*.06,1.4,-.22); g.userData.lebendig=true;
    const m1=new THREE.Mesh(new THREE.CircleGeometry(1,20),basis(0xe8f0ff,{transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}));
    m1.scale.set(.32,.62,1); m1.position.set(v*.42,.32,0); m1.rotation.z=-v*.6; g.add(m1);
    const m2=new THREE.Mesh(new THREE.CircleGeometry(1,20),basis(0xf6d8ff,{transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}));
    m2.scale.set(.24,.42,1); m2.position.set(v*.34,-.22,0); m2.rotation.z=v*.7; g.add(m2);
    const r1=new THREE.Mesh(new THREE.RingGeometry(.92,1,24),basis(0xc8b8f0,{transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false})); r1.position.copy(m1.position); r1.rotation.copy(m1.rotation); r1.scale.copy(m1.scale); g.add(r1);
    return g; });
  const feeFunkel=[0,1,2,3,4].map(()=>schein(sc,'rgba(255,245,200,.95)',-2,2,6.6,.4));
  dazu(fee,-2,6.6,'beide',.4);
  /* Sommerkind: Sonnenhut, Eis in der Hand */
  const sk=JZ.kind(null,sc,2.1,7.2,0,{ gr:.95, farbe:0xffb030, hose:0x3ab0d0, haar:0x8a5a2a, schuh:0xe8403a });
  { const h=gruppe(sk.kopf,0,0,0); walze(h,.6,.03,0xfff0a0,0,.17,0); ball(h,.28,0xfff0a0,0,.24,0,1,.6,1); ring(h,.28,.04,0xe8403a,0,.2,0).rotation.x=Math.PI/2; fertig(h);
    const e=hand(sk,-1); const tuete=kegel(e,.1,.32,HELLHOLZ,0,-.02,.08); tuete.rotation.x=Math.PI; ball(e,.1,ROSA,0,.18,.08); ball(e,.09,MINT,0,.3,.08); fertig(e); }
  sk.armL.rotation.set(-.7,0,-.1);
  dazu(sk,2.1,7.2,'korb');
  /* Bauer: rotes Hemd, Latzhose, grüne Schirmmütze, Kürbis im Arm */
  const ba=JZ.person(null,sc,4.2,6.5,0,{ gr:GR, farbe:0xc84a3a, hose:0x3a5a9a, haar:0x6a4a2a, schuh:HOLZ3 });
  { const b=gruppe(ba.rumpf,0,0,0); box(b,.42,.5,.05,0x3a5a9a,0,1.12,.27); [-1,1].forEach(v=>strich(b,[v*.15,1.36,.28],[v*.18,1.56,-.12],.03,0x3a5a9a)); [-1,1].forEach(v=>ball(b,.035,GOLD,v*.15,1.34,.3)); fertig(b);
    const h=gruppe(ba.kopf,0,0,0); ball(h,.32,0x2f6a3a,0,.13,-.02,1.03,.55,1.03); box(h,.4,.04,.24,0x2f6a3a,0,.07,.34); ball(h,.1,0x6a4a2a,0,-.13,.27,1.6,.4,.5); fertig(h);
    const kb=gruppe(hand(ba,-1),0,-.12,.2); kuerbis(kb,0,-.25,0,.3); fertig(kb); }
  ba.armL.rotation.set(-.9,0,-.25);
  dazu(ba,4.2,6.5,'korb');
  /* Kürbisstapel rechts neben den Figuren */
  const stapel=gruppe(sc,6.5,0,6.6); box(stapel,1.4,.5,1,STROH,0,.25,0); kuerbis(stapel,-.3,.5,0,.36); kuerbis(stapel,.35,.5,.1,.3); kuerbis(stapel,0,1.05,0,.26); kuerbis(stapel,.9,0,.6,.28);
  JZ.sparsam(stapel); ohneSchatten(stapel);

  /* ---------- Spielfigur jubelt vorn in der Mitte ---------- */
  const u=figur.userData, FS=1.42, FX=0, FZ=7.7;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Urkunde mit der Jahresuhr, schwebt links über der Wiese ---------- */
  const UX=-7, UZ=-8, UY=10.2, UB=5, UH=3.5;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fffaee'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76,'#f27aa8'],[746,76,'#ffc21a'],[746,494,'#e8761a'],[74,494,'#4a86c8']].forEach(p=>stern(g,p[0],p[1],24,p[2]));
    g.fillStyle='#2f6a3a'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    const M=[410,372], r=118;
    [['#fff0a0',-Math.PI/2,0],['#ffd0a0',0,Math.PI/2],['#d4e8fa',Math.PI/2,Math.PI],['#cdeeb0',Math.PI,Math.PI*1.5]].forEach(q=>{ g.beginPath(); g.moveTo(M[0],M[1]); g.arc(M[0],M[1],r,q[1],q[2]); g.closePath(); g.fillStyle=q[0]; g.fill(); });
    g.lineWidth=12; g.strokeStyle='#d8aa40'; g.beginPath(); g.arc(M[0],M[1],r,0,7); g.stroke();
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g.lineWidth=5; g.strokeStyle='#6a4a20'; g.beginPath(); g.moveTo(M[0]+Math.cos(a)*(r-20),M[1]+Math.sin(a)*(r-20)); g.lineTo(M[0]+Math.cos(a)*(r-8),M[1]+Math.sin(a)*(r-8)); g.stroke(); }
    [[0,-3*Math.PI/4],[1,-Math.PI/4],[2,Math.PI/4],[3,3*Math.PI/4]].forEach(z=>zeichen(g,z[0],M[0]+Math.cos(z[1])*60,M[1]+Math.sin(z[1])*60,24));
    g.strokeStyle='#3a2a14'; g.lineCap='round'; g.lineWidth=10; g.beginPath(); g.moveTo(M[0],M[1]); g.lineTo(M[0]+46,M[1]-30); g.stroke();
    g.lineWidth=7; g.beginPath(); g.moveTo(M[0],M[1]); g.lineTo(M[0]-8,M[1]-86); g.stroke(); g.fillStyle='#d8aa40'; g.beginPath(); g.arc(M[0],M[1],11,0,7); g.fill();
    g.fillStyle='#b8a47a'; [[96,300],[96,360],[96,420],[564,300],[564,360],[564,420]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.15,GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,236,160,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.85,1.7],[2.9,1.4],[-3,-.8],[2.95,-1.2],[-1.5,2],[1.7,1.98]].map(p=>schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6));

  /* ---------- Konfetti ---------- */
  const NK=200, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-12+zufall()*24, z:-7+zufall()*16, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Kamera: alle winkenden Figuren groß im Bild. Hoch- und normales Querformat: dazu die ganze Uhr mit Giebel und die Urkunde.
     Sehr breite Streifen (Seitenverhältnis über 2): Uhr bis zum Kuckuckstürchen, Urkunde schwebt links neben den Figuren ---------- */
  const UBREIT=[-10.5,6.8,-1];
  const NEIG=.2, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELZ=-3;
  const WICHTIG=[[-6.7,0,6.3],[7.2,0,6.6],[-6.6,3.9,6.3],[4.9,3.9,6.5],[0,0,8.4],[0,3.5,7.7],[-2.1,4.9,6.6],[-2.6,DY,CZ],[2.6,DY,CZ],
    [UX-2.75,UY+1.95,UZ,1],[UX+2.75,UY+1.95,UZ,1],[UX-2.75,UY-1.95,UZ,1],[0,UO+2,CZ,1],[2.9,UO+.2,CZ,1],
    [0,UO+1.3,CZ,2],[UBREIT[0]-2.75,UBREIT[1]+1.95,UBREIT[2],2],[UBREIT[0]+2.75,UBREIT[1]+1.95,UBREIT[2],2],[UBREIT[0]-2.75,UBREIT[1]-1.95,UBREIT[2],2],[UBREIT[0]+2.75,UBREIT[1]-1.95,UBREIT[2],2]];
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
    const fest=weich((t-.6)/1), an=weich(t/1.5);

    /* Sonne glüht, Wolken ziehen langsam */
    const sg=26+Math.sin(t*.9)*1.5; sonnenSchein.scale.set(sg,sg,1); wolken.rotation.y=Math.sin(t*.05)*.04;

    /* Zeiger laufen wieder an, Pendel schwingt */
    const lauf=t<1.5?t*t/3:t-.75; /* Zeiger laufen sanft an */
    minute.rotation.z=-lauf*Math.PI*2/8-.5; stunde.rotation.z=-lauf*Math.PI*2/96-2.1;
    pendel.rotation.z=Math.sin(t*2.6)*.26*an;
    uhrGlanz.material.opacity=.7+.3*Math.sin(t*1.4);

    /* Kuckuck: Türchen auf, heraus, wippt und ruft, zurück, Türchen zu (alle 5 Sekunden, zuerst ab 1) */
    const P=5, s=t<1?0:((t-1)%P)/P;
    const auf=weich(s/.08)*(1-weich((s-.72)/.08)), raus=weich((s-.08)/.1)*(1-weich((s-.6)/.1)), ruft=s>.2&&s<.6?1:0;
    tuer.rotation.y=-1.75*auf;
    kuck.g.position.z=KZ0+(KZ1-KZ0)*raus; kuck.g.visible=raus>.01;
    /* draußen vor dem Türchen wird der Kuckuck größer, damit man ihn auch im kleinen Schlussbild gut erkennt */
    const gross=weich((s-.17)/.05)*(1-weich((s-.56)/.04)); kuck.g.scale.setScalar(1.6*(1+.6*gross));
    const wipp=ruft?Math.max(0,Math.sin((s-.2)/.4*Math.PI*4)):0;
    kuck.g.rotation.z=wipp*.35; kuck.g.position.y=UO+.07+wipp*.06;
    kuck.fluegel[0].rotation.x=ruft?.3+wipp*.6:0; kuck.fluegel[1].rotation.x=ruft?-.3-wipp*.6:0;
    klang.forEach((r,i)=>{ const q=((s-.2)/.2+i*.5)%1, g2=.3+q*1.6; r.scale.set(g2,g2,1); r.material.opacity=ruft?(1-q)*.85:0; r.position.z=KZ1+.4; });

    /* Wasser: Wellenringe und Glitzern, Wasserball hüpft */
    wellen.forEach((w,i)=>{ const q=(t*.25+i/3)%1; w.scale.set(.3+q*2.2,.2+q*1.45,1); w.material.opacity=(1-q)*.5; });
    wglitzer.forEach((g2,i)=>{ const q=Math.max(0,Math.sin(t*2.4+i*1.7)); g2.scale.set(.6*q+.05,.6*q+.05,1); });
    const hb=Math.abs(Math.sin(t*2.2)); wball.position.y=.3+hb*1.1; wball.rotation.set(t*1.2,t*.7,0);

    /* Entenfamilie schwimmt im Kreis um die Teichmitte */
    enten.forEach((e,i)=>{ const w=t*.35-i*.45-(i?.25:0), x=TX+Math.cos(w)*1.5, z=TZ+Math.sin(w)*.85;
      e.position.set(x,.04+Math.sin(t*3+i)*.02,z); e.rotation.y=Math.atan2(-Math.cos(w)*.85,-Math.sin(w)*1.5); });

    /* Möwe kreist über dem Wasser und gleitet */
    { const w=t*.45, x=WX+Math.cos(w)*4.2, z=WZ+Math.sin(w)*2.6, dx=-Math.sin(w)*4.2, dz=Math.cos(w)*2.6;
      moewe.g.position.set(x,6+Math.sin(t*.9)*.5,z); moewe.g.rotation.y=Math.atan2(-dz,dx); moewe.g.rotation.x=-.25;
      const f=Math.sin(t*5)*.7*(Math.sin(t*.6)>0?1:.25); moewe.fluegel[0].rotation.x=f; moewe.fluegel[1].rotation.x=-f; }

    /* Eichhörnchen hüpft hin und her */
    { const q=(t*.32)%2, hin=q<1, s2=hin?q:2-q, x=6.6+s2*2.1, z=-.4-s2*.9;
      hoernchen.position.set(x,Math.abs(Math.sin(s2*Math.PI*5))*.35,z); hoernchen.rotation.y=hin?Math.atan2(.9,2.1):Math.atan2(-.9,-2.1); }

    /* Reh nickt zur Krippe und schaut wieder auf */
    rehKopf.rotation.z=-.55*weich((Math.sin(t*.7)+.3)*1.4); reh.children[0].position.y=Math.sin(t*1.1)*.01;

    /* Bienen summen um die Blumen */
    BIENE.forEach((b,i)=>{ const w=t*1.6+i*1.9, x=b[0]+Math.sin(w)*1.1, y=b[1]+.5+Math.sin(w*2.3)*.25, z=b[2]+Math.cos(w*1.3)*.8, ry=Math.atan2(-Math.cos(w*1.3)*1.04,Math.cos(w)*1.1);
      setze(bKoerper,i,x,y,z,.11,.08,.08,0,ry,0); setze(bStreif,i,x,y,z,.035,.085,.085,0,ry,0);
      const fl=Math.sin(t*40+i)*.6; [-1,1].forEach((v,j)=>setze(bFluegel,i*2+j,x-Math.sin(ry)*v*.06,y+.08,z-Math.cos(ry)*v*.06,.07,.045,1,Math.PI/2+v*fl,ry,0)); });
    bKoerper.instanceMatrix.needsUpdate=true; bStreif.instanceMatrix.needsUpdate=true; bFluegel.instanceMatrix.needsUpdate=true;

    /* Urkunde schwebt von oben herein und pendelt sanft */
    const da=weich((t-.3)/1.3), gr=.15+.85*da;
    urkunde.position.y=uy+(1-da)*2.4+Math.sin(t*1.3)*.09*da;
    urkunde.scale.set(gr,gr,gr); urkunde.rotation.y=.14+Math.sin(t*.7)*.08; urkunde.rotation.z=Math.sin(t*.9)*.015;
    glanz.position.y=urkunde.position.y; const gg=(7.4+Math.sin(t*2)*.5)*da; glanz.scale.set(gg,gg,1);
    funkel.forEach((f,i)=>{ const s3=Math.max(0,Math.sin(t*3.2+i*2.1))*.75*da; f.scale.set(s3,s3,1); });

    /* Spielfigur jubelt */
    figur.rotation.y=Math.atan2(c.x-FX,c.z-FZ)+Math.sin(t*1.2)*.25*fest;
    u.armR.rotation.z=.18+fest*(2.45+Math.sin(t*8)*.25-.18);
    u.armL.rotation.z=-.18+fest*(-2.45-Math.sin(t*8+1.4)*.25+.18);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.22*fest; u.koerper.rotation.z=Math.sin(t*2.2)*.05*fest;

    /* Hauptfiguren winken und hüpfen, die Fee schwebt */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      f.g.position.y=e.schwebt?e.schwebt*(.4+.6*fest)+Math.sin(t*1.6)*.12:Math.abs(Math.sin(t*(3.4+(i%3)*.5)+e.p))*.12*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      if(e.art==='beide') f.armL.rotation.z=-fest*(2.35+Math.sin(t*6+e.p)*.4);
      else if(e.art==='eins') f.armL.rotation.z=-.08-.12*fest*(1+Math.sin(t*3+e.p)); });
    /* Feenflügel schlagen sanft, Funkeln um die Fee */
    feeFluegel.forEach((g2,i)=>{ const v=i?1:-1; g2.rotation.y=v*(.35+Math.sin(t*3.2)*.3); });
    feeFunkel.forEach((f,i)=>{ const w=t*.9+i*1.26, q=Math.max(0,Math.sin(t*2.6+i*1.9));
      f.position.set(-2+Math.cos(w)*1.1,fee.g.position.y+1.6+Math.sin(w*1.4)*1.2,6.6+Math.sin(w)*.5); f.scale.set(.5*q+.05,.5*q+.05,1); });

    /* Konfetti fällt */
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=13-(q*f.v)%12.97, g2=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g2,.085*g2,.13*g2,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true; if(konfetti.instanceColor) konfetti.instanceColor.needsUpdate=true;
    himmelslicht.intensity=.82+.04*fest;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

