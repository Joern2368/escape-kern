document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-buch\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-16 -12Q-8 -16 0 -10Q8 -16 16 -12V12Q8 8 0 14Q-8 8 -16 12Z\"/><path d=\"M0 -10V14M-10 -4Q-6 -6 -3 -4M3 -4Q6 -6 10 -4\"/></g></symbol>\n<symbol id=\"sym-stern\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -18L5 -6L18 -6L8 3L12 16L0 8L-12 16L-8 3L-18 -6L-5 -6Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-krone\" viewBox=\"-20 -20 40 40\"><path d=\"M-16 14V-8L-8 2L0 -14L8 2L16 -8V14Z\" fill=\"currentColor\"/><circle cx=\"-16\" cy=\"-10\" r=\"3\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"-16\" r=\"3\" fill=\"currentColor\"/><circle cx=\"16\" cy=\"-10\" r=\"3\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-rose\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"-5\" r=\"11\"/><path d=\"M0 -5Q4 -8 0 -10Q-6 -9 -5 -3Q-3 3 4 1\"/><path d=\"M0 6V19M0 14L8 10\"/></g></symbol>\n<symbol id=\"sym-zauberstab\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-15 16L5 -4\"/><path d=\"M10 -18V-6M4 -12H16M6 -16L14 -8M14 -16L6 -8\" stroke-width=\"2.5\"/></g></symbol>\n</defs>\n</svg>");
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
const auge=(x,y)=>C(x,y,4,'#fff')+C(x,y,2.2,'#222');
const rs=(x,y,r)=>C(x,y,r,'#e8507a','#a02a50',1.5)+C(x,y,r*.6,'#f27a9a')+L(`M${x-r*.3} ${y}Q${x} ${y-r*.5} ${x+r*.3} ${y}`,'#a02a50',1.5);
const pil=(x,h,w,c)=>R(x-w/5,-h,w*.4,h,'#f4ecd8','#a89878',2)+P(`M${x-w} ${-h+6}Q${x-w} ${-h-w*.9} ${x} ${-h-w*.9}Q${x+w} ${-h-w*.9} ${x+w} ${-h+6}Z`,c,'#5a2a1a',2)+C(x-w*.4,-h-w*.4,w*.13,'#fff')+C(x+w*.3,-h-w*.55,w*.1,'#fff');
const stern=(x,y,r,f)=>P(`M${x} ${y-r}L${x+r*.28} ${y-r*.3}L${x+r} ${y-r*.3}L${x+r*.45} ${y+r*.15}L${x+r*.62} ${y+r}L${x} ${y+r*.5}L${x-r*.62} ${y+r}L${x-r*.45} ${y+r*.15}L${x-r} ${y-r*.3}L${x-r*.28} ${y-r*.3}Z`,f);
const stamm=(x,w,f)=>R(x-w/2,0,w,470,f,'#4a3018',3)+L(`M${x-w*.2} 0V470M${x+w*.15} 0V470`,'rgba(0,0,0,.2)',3);
const krone=(x,y,r,f)=>C(x,y,r,f)+C(x-r*.7,y+r*.4,r*.7,f)+C(x+r*.7,y+r*.3,r*.75,f);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad0f0"/><stop offset="1" stop-color="#fdeedd"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==1){for(let x=20;x<1600;x+=90)for(const y of[510,580,660,740])d+=`M${x+(y%7)*9} ${y}l6 -16l4 14l6 -12l2 14`;return g+L(d,'rgba(40,100,40,.5)',3)+[...Array(36)].map((_,k)=>C((k*131+40)%1600,500+(k*53)%270,4+k%3,['#f8a8c8','#fff','#f6d84a','#b8a0f0'][k%4])).join('');}
if(m==2){for(let x=30;x<1600;x+=110)for(const y of[500,560,630,700,760])d+=`M${x+(y%5)*13} ${y}h8`;return g+L(d,'rgba(0,0,0,.28)',6);}
for(let x=-1600;x<=3200;x+=120)d+=`M${800+(x-800)*.35} 470L${x} 780`;for(const y of[490,520,560,610,670,740])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.18)',2);}
const wegweiser=()=>`${P('M-70 -34H46L72 -18L46 -2H-70Z','#e8c888','#6a4a20',3)}${P('M70 6H-46L-72 22L-46 38H70Z','#e8c888','#6a4a20',3)}${rs(-46,-18,8)}${stern(40,22,9,'#f2c14e')}${L('M-34 -18H20M-20 22H30','#a08040',3)}`;
const buchstumpf=()=>`${sch(60)}${P('M-48 -50H48L56 0H-56Z','#8a6238','#3a2410',3)}${E(0,-50,48,14,'#d8b070','#3a2410',3)}${P('M-38 -56Q-18 -72 0 -58Q18 -72 38 -56V-84Q18 -98 0 -86Q-18 -98 -38 -84Z','#fffbe8','#7a4a8a',3)}${L('M0 -58V-86M-30 -78Q-18 -82 -8 -76M-30 -70Q-18 -74 -8 -68M8 -76Q18 -82 30 -78M8 -68Q18 -74 30 -70','#9a8a70',2)}${stern(0,-112,10,'#f2c14e')}${L('M-16 -104l-6 -6M16 -104l6 -6','#f2c14e',2)}`;
const wunschbrunnen=()=>`${sch(62)}${P('M-56 -24Q-56 2 0 2Q56 2 56 -24Z','#a8aeb8','#4a5058',3)}${E(0,-24,56,16,'#b8bec8','#4a5058',3)}${E(0,-24,44,10,'#6ac0e8')}${R(-52,-96,9,72,'#8a6238','#3a2410',2)}${R(43,-96,9,72,'#8a6238','#3a2410',2)}${P('M-64 -94L0 -128L64 -94Z','#c85a8a','#6a2a4a',3)}${L('M0 -112V-64','#6a4a2a',3)}${R(-9,-66,18,16,'#a0703e','#4a2a10',2)}${stern(0,-24,5,'#fff6c8')}`;
const rosenbusch=()=>`${sch(70)}${E(0,-42,70,44,'#3f8a44','#1f5a24',3)}${E(-34,-62,32,24,'#4f9a4a')}${E(34,-58,32,24,'#4f9a4a')}${rs(-36,-50,11)}${rs(-4,-76,12)}${rs(30,-48,11)}${rs(46,-72,9)}${rs(-52,-72,8)}${rs(8,-40,9)}${L('M-60 -20l-8 -6M62 -26l8 -6','#2a5a2a',3)}`;
const pilzring=()=>`${sch(80)}${E(0,-6,80,14,'#6ab05a')}${[[-64,-6,26,16,'#e74c3c'],[-30,6,34,20,'#c85a8a'],[24,8,30,18,'#e08a3a'],[62,-4,24,14,'#b070d0'],[0,-12,22,14,'#e74c3c']].map(([x,y,h,w,c])=>`<g transform="translate(${x} ${y})">${pil(0,h,w,c)}</g>`).join('')}${stern(-20,-60,6,'#fff6c8')}${stern(40,-52,5,'#fff6c8')}`;
const briefkasten=()=>`${R(-34,-30,68,60,'#f6a8c8','#a04a70',3)}${P('M-42 -28L0 -62L42 -28Z','#c85a8a','#6a2a4a',3)}${R(-16,-8,32,7,'#6a2a4a')}${C(0,14,9,'#fff6c8','#a04a70',2)}${stern(0,14,6,'#f2c14e')}${L('M34 -10H52','#8a6238',3)}${P('M52 -10L52 -26L68 -18Z','#f2c14e','#a07a20',2)}`;
const falterbank=()=>`${sch(70)}${R(-64,-34,128,12,'#c89a60','#5a3a1c',3)}${R(-64,-66,128,10,'#c89a60','#5a3a1c',3)}${R(-56,-22,10,22,'#8a6238')}${R(46,-22,10,22,'#8a6238')}${R(-60,-66,6,34,'#8a6238')}${R(54,-66,6,34,'#8a6238')}${[[-30,-100,'#f08ac0'],[24,-122,'#7ab8f0'],[0,-90,'#f6d84a']].map(([x,y,c])=>P(`M${x} ${y}Q${x-22} ${y-22} ${x-20} ${y+6}Q${x-8} ${y+8} ${x} ${y}Q${x+8} ${y+8} ${x+20} ${y+6}Q${x+22} ${y-22} ${x} ${y}Z`,c,'#6a4a8a',1.5)+L(`M${x} ${y-6}V${y+8}`,'#4a2a5a',2)).join('')}`;
const blumenschild=()=>`${sch(40)}${R(-5,-150,10,150,'#8a6238')}${R(-62,-196,124,58,'#fff6e8','#8a6238',4)}${[[-34,-166,'#f08ac0'],[0,-160,'#f6d84a'],[34,-166,'#7ab8f0']].map(([x,y,c])=>C(x,y,9,c,'#6a4a8a',1.5)+C(x,y,3,'#fff')+L(`M${x} ${y+9}V${y+22}`,'#4f9a4a',3)).join('')}${[[-24,'#f08ac0'],[0,'#f6d84a'],[26,'#b8a0f0']].map(([x,c])=>L(`M${x} 0V-22`,'#4f9a4a',3)+C(x,-26,8,c,'#6a4a8a',1.5)).join('')}`;
const kessel=()=>`${sch(60)}${L('M-30 -6L-40 -30M30 -6L40 -30','#3a2410',6)}${P('M-34 0Q-12 -12 4 -4Q20 -14 34 0Z','#ff9a30')}${P('M-52 -66Q-62 -12 -30 -10H30Q62 -12 52 -66Z','#3a3a44','#16161c',3)}${E(0,-66,52,11,'#2a2a30','#16161c',3)}${E(0,-66,44,8,'#7adc6a')}${C(-14,-76,6,'#b8f08a')}${C(14,-72,4,'#b8f08a')}${C(2,-86,5,'#b8f08a')}${L('M-12 -100Q-20 -112 -10 -122T-10 -140M14 -98Q22 -110 14 -120','rgba(200,255,200,.7)',3)}${R(-60,-60,12,8,'#16161c')}${R(48,-60,12,8,'#16161c')}`;
const spruchtafel=()=>`${R(-74,-56,148,112,'#2e4a3a','#8a6238',7)}${L('M-52 -30Q-40 -40 -30 -30T-8 -30T14 -30T36 -30M-52 -8Q-40 -18 -30 -8T-8 -8T14 -8T36 -8M-52 14Q-40 4 -30 14T-8 14','rgba(255,255,255,.8)',3)}${stern(46,26,13,'#f2c14e')}${C(-50,32,2,'#fff')}${C(-40,38,2,'#fff')}`;
const kraeuterregal=()=>`${sch(60)}${R(-54,-170,108,170,'#8a6238','#3a2410',4)}${R(-46,-162,92,154,'#5a3a1c')}${[-110,-58,-6].map(y=>R(-50,y,100,8,'#a0703e','#3a2410',2)).join('')}${[[-30,-124,'#4f9a4a'],[0,-124,'#b070d0'],[30,-124,'#e8b02a'],[-24,-72,'#e8507a'],[16,-72,'#4f9a4a']].map(([x,y,c])=>R(x-11,y-26,22,26,'#dfe8e4','#7a8a96',2)+R(x-11,y-30,22,6,'#8a5a2a')+C(x,y-13,7,c)).join('')}${[-30,0,30].map(x=>L(`M${x} -30V-10`,'#8a9a3a',3)+E(x,-8,10,5,'#6aa04a')).join('')}${L('M-54 -170Q0 -190 54 -170','#4f9a4a',5)}`;
const besen=()=>`${sch(36)}${L('M22 -190L-12 -36','#a0703e',8)}${P('M-34 -40L-6 -30L8 0H-40Z','#e8c060','#8a6a20',3)}${L('M-30 -30L-30 -4M-20 -26L-18 -2M-8 -20L-4 -2','#a08030',2)}${R(-18,-44,28,8,'#e8507a','#a02a50',2)}${stern(24,-196,8,'#f2c14e')}`;
const rezeptbuch=()=>`${sch(40)}${R(-8,-70,16,70,'#8a6238','#3a2410',3)}${R(-30,-8,60,10,'#8a6238','#3a2410',3)}${P('M-48 -76L48 -76L40 -108L-40 -108Z','#a0703e','#3a2410',3)}${P('M-42 -80L0 -80L0 -106L-36 -104Z','#fffbe8','#7a5a2a',2)}${P('M2 -80L42 -80L36 -104L2 -106Z','#fffbe8','#7a5a2a',2)}${L('M-34 -98H-8M-34 -90H-8M10 -98H32M10 -90H32','#8a7a60',2)}${C(24,-72,0,'none')}${P('M30 -106Q44 -134 62 -138Q56 -116 38 -104Z','#f6f0f0','#8a7a90',2)}`;
const katze=()=>`${sch(44)}${E(0,-30,30,32,'#2a2a34','#101018',2)}${E(0,-26,16,24,'#3a3a46')}${C(0,-76,22,'#2a2a34','#101018',2)}${P('M-20 -86L-24 -108L-6 -94Z','#2a2a34')}${P('M20 -86L24 -108L6 -94Z','#2a2a34')}${E(-8,-78,5,6,'#a8f08a')}${E(8,-78,5,6,'#a8f08a')}${E(-8,-78,1.5,5,'#101018')}${E(8,-78,1.5,5,'#101018')}${P('M-3 -70L3 -70L0 -66Z','#e8909a')}${L('M-26 -70L-12 -68M-26 -64L-12 -66M26 -70L12 -68M26 -64L12 -66','#ccc',1.5)}${L('M28 -6Q58 -10 54 -44Q50 -58 40 -52','#2a2a34',9)}${R(-16,-96,32,6,'#7a3a9a')}${P('M-12 -96L0 -128L12 -96Z','#7a3a9a','#4a1a6a',2)}${stern(0,-110,4,'#f2c14e')}`;
const teekanne=()=>`${sch(52)}${L('M-36 -50L-40 0M36 -50L40 0','#7a5230',7)}${R(-46,-58,92,8,'#a0703e','#4a2a10',3)}${P('M-26 -60Q-30 -92 0 -94Q30 -92 26 -60Z','#e8a8c8','#a04a70',3)}${R(-8,-102,16,8,'#a04a70')}${C(0,-106,5,'#a04a70')}${L('M26 -82Q50 -84 44 -66','#a04a70',6)}${P('M-26 -78Q-46 -86 -48 -100Q-30 -94 -24 -86Z','#e8a8c8','#a04a70',2)}${R(34,-78,20,18,'#7ab8f0','#3a6a9a',2)}${R(-62,-76,18,16,'#f6d84a','#a08020',2)}${L('M-6 -116Q-14 -126 -4 -136T-4 -152','rgba(255,255,255,.7)',3)}`;
const sanduhr=()=>`${R(-34,-64,68,10,'#8a6238','#3a2410',3)}${R(-34,54,68,10,'#8a6238','#3a2410',3)}${P('M-26 -54H26Q26 -12 6 0Q26 12 26 54H-26Q-26 12 -6 0Q-26 -12 -26 -54Z','rgba(200,232,240,.55)','#4a6a7a',3)}${P('M-20 -54H20Q18 -26 0 -14Q-18 -26 -20 -54Z','#f2d890')}${P('M-18 54H18Q12 28 0 18Q-12 28 -18 54Z','#f2d890')}${L('M0 -6V16','#f2d890',3)}${L('M-30 -54V54M30 -54V54','#8a6238',5)}`;
const laterne=()=>`${sch(30)}${C(0,-110,80,'url(#licht)')}${R(-5,-130,10,130,'#5a5a68')}${R(-28,-26,56,10,'#3a3a48')}${R(-24,-92,48,64,'rgba(255,220,130,.6)','#3a3a48',3)}${E(0,-60,9,14,'#ffd060')}${P('M-32 -92H32L18 -112H-18Z','#3a3a48')}${C(0,-116,6,'none','#3a3a48',3)}`;
const schubkarre=()=>`${sch(70)}${P('M-56 -62H44L28 -22H-38Z','#a0703e','#4a2a10',3)}${[[-34,-70,'#e8507a'],[-8,-80,'#4ab0f0'],[18,-72,'#7ad06a'],[34,-66,'#f6d84a']].map(([x,y,c])=>P(`M${x} ${y-12}L${x+11} ${y}L${x} ${y+12}L${x-11} ${y}Z`,c,'#fff',1.5)).join('')}${L('M-56 -62L-84 -78M-30 -22L-44 0','#5a3a1c',6)}${C(30,-14,18,'#3a3a44','#16161c',3)}${C(30,-14,6,'#8a8a98')}${L('M44 -50L74 -40L64 -10','#5a3a1c',5)}`;
const werkzeugbrett=()=>`${R(-82,-60,164,120,'#8a6238','#3a2410',5)}${L('M-82 0H82','#6a4a28',3)}${L('M-56 -44V0','#7a5230',5)}${P('M-72 -44Q-56 -66 -40 -44Q-56 -38 -72 -44Z','#8a9098','#4a5058',2)}${R(-30,-48,10,32,'#c8a060','#6a4a20',2)}${R(-34,-22,18,14,'#e8c870','#6a4a20',2)}${L('M10 -48V-6','#7a5230',6)}${P('M-2 -8H22L20 14H0Z','#e8507a','#a02a50',2)}${C(52,-26,16,'rgba(200,232,240,.6)','#5a5a68',4)}${L('M64 -14L76 -2','#5a5a68',5)}${R(-70,14,140,8,'#a0a0a8','#5a5a68',2)}${L('M-56 14V22M-36 14V22M-16 14V22M4 14V22M24 14V22M44 14V22M64 14V22','#3a3a48',2)}${C(-48,36,5,'#f6d84a')}${C(-30,36,5,'#4ab0f0')}${C(-12,36,5,'#e8507a')}`;
const lore=()=>`${sch(76)}${L('M-76 -4H76','#5a5a68',5)}${P('M-54 -76H54L44 -22H-44Z','#6a6a78','#2a2a38',3)}${R(-58,-82,116,10,'#8a8a98','#2a2a38',3)}${[[-32,-90,'#4ab0f0'],[-6,-98,'#e8507a'],[20,-92,'#7ad06a'],[40,-88,'#b070d0']].map(([x,y,c])=>P(`M${x} ${y-12}L${x+10} ${y}L${x} ${y+10}L${x-10} ${y}Z`,c,'#fff',1.5)).join('')}${C(-30,-12,14,'#3a3a44','#16161c',3)}${C(30,-12,14,'#3a3a44','#16161c',3)}${C(-30,-12,5,'#8a8a98')}${C(30,-12,5,'#8a8a98')}`;
const muetzen=()=>`${sch(44)}${R(-5,-190,10,190,'#8a6238','#3a2410',2)}${L('M-36 0L0 -20L36 0','#5a3a1c',6)}${L('M-5 -170H-44M5 -140H44M-5 -112H-38','#8a6238',7)}${P('M-44 -172L-76 -176L-58 -214L-44 -172Z','#e8507a','#a02a50',2)}${P('M44 -142L74 -146L58 -186L44 -142Z','#4a90e0','#1a4a8a',2)}${P('M-38 -114L-68 -118L-52 -154L-38 -114Z','#7ad06a','#2a7a2a',2)}${C(-58,-216,5,'#fff')}${C(58,-188,5,'#fff')}${C(-52,-156,5,'#fff')}${P('M-6 -190L0 -214L6 -190Z','#f6d84a')}`;
const wegtafel=()=>`${R(-70,-56,140,112,'#c8a060','#5a3a1c',5)}${P('M-54 -32H20L36 -20L20 -8H-54Z','#f6e8c0','#6a4a20',2)}${P('M54 8H-20L-36 20L-20 32H54Z','#f6e8c0','#6a4a20',2)}${stern(-34,-20,7,'#7a4aa0')}${P('M34 20l8 -10l8 10l-6 0v8h-4v-8Z','#4a90e0')}${C(-60,-46,3,'#555')}${C(60,46,3,'#555')}`;
const kristalle=()=>`${sch(70)}${C(0,-60,76,'url(#licht)')}${[[-44,-70,'#b070f0',14],[-12,-110,'#7ab8f0',18],[26,-84,'#f08ac0',16],[52,-50,'#7ad8c8',12]].map(([x,h,c,w])=>P(`M${x-w} 0L${x-w+3} ${h+20}L${x} ${h}L${x+w-3} ${h+20}L${x+w} 0Z`,c,'rgba(255,255,255,.7)',2)+L(`M${x-3} ${h+10}V-10`,'rgba(255,255,255,.5)',2)).join('')}`;
const erzstufen=()=>`${sch(64)}${P('M-60 0Q-56 -34 -24 -40Q0 -56 30 -38Q58 -30 60 0Z','#6a6a78','#2a2a38',3)}${[[-32,-22,'#f6d84a'],[-6,-36,'#e8a030'],[22,-26,'#f6d84a'],[40,-12,'#e8a030'],[-44,-8,'#e8a030']].map(([x,y,c])=>P(`M${x-7} ${y}L${x} ${y-8}L${x+8} ${y}L${x+2} ${y+7}L${x-5} ${y+6}Z`,c,'#fff6c8',1.5)).join('')}${stern(8,-60,7,'#fff6c8')}`;
const goldhaufen=()=>`${sch(80)}${C(0,-40,90,'url(#licht)')}${P('M-84 0Q-70 -40 -30 -56Q0 -76 34 -56Q76 -40 84 0Z','#e8b020','#a07010',3)}${[[-50,-14],[-20,-30],[10,-14],[40,-26],[-6,-52],[60,-8],[-70,-6],[22,-44]].map(([x,y])=>E(x,y,13,8,'#f6d84a','#a07010',2)+L(`M${x-6} ${y}h12`,'#c89a20',2)).join('')}${U('krone',-14,-100,34,'#f6d84a')}${stern(46,-70,6,'#fff6c8')}`;
const drachenei=()=>`${sch(44)}${E(0,-8,44,12,'#8a8a98','#3a3a48',3)}${P('M0 -142Q-44 -130 -42 -64Q-38 -14 0 -14Q38 -14 42 -64Q44 -130 0 -142Z','#8ad8a0','#2a7a4a',4)}${[[-16,-100,10],[14,-84,12],[-8,-56,9],[18,-38,7],[-24,-34,6]].map(([x,y,r])=>C(x,y,r,'#e8507a','#a02a50',1.5)).join('')}${L('M-30 -118Q0 -130 28 -116','rgba(255,255,255,.55)',4)}${stern(0,-160,8,'#f2c14e')}`;
const truhe=()=>`${sch(66)}${R(-60,-50,120,50,'#a0603a','#4a2a10',4)}${P('M-60 -50Q-60 -96 0 -96Q60 -96 60 -50Z','#b8703a','#4a2a10',4)}${L('M-30 -94V-2M30 -94V-2','#5a5a68',6)}${R(-12,-52,24,22,'#f6d84a','#a07010',3)}${C(0,-42,4,'#4a2a10')}${[[-40,-100,'#4ab0f0'],[-14,-114,'#e8507a'],[16,-108,'#7ad06a'],[42,-98,'#f6d84a']].map(([x,y,c])=>C(x,y,9,c,'#fff',1.5)).join('')}${stern(0,-130,7,'#fff6c8')}`;
const stabstaender=()=>`${sch(40)}${P('M-30 0L-22 -50H22L30 0Z','#8a8a98','#3a3a48',3)}${R(-26,-62,52,12,'#a8a8b8','#3a3a48',3)}${L('M0 -62L0 -176','#a0703e',8)}${C(0,-186,26,'url(#licht)')}${stern(0,-188,14,'#f6d84a')}${stern(0,-188,7,'#fff')}${L('M-26 -150l-8 -6M26 -160l8 -6M-20 -208l-6 -8M22 -206l6 -8','#f6d84a',3)}${C(0,-120,5,'#e8507a')}${C(0,-96,5,'#4ab0f0')}`;
const kerzenhalter=()=>`${C(0,-20,60,'url(#licht)')}${R(-24,-8,48,12,'#5a3a1c')}${P('M-30 -6Q-30 16 0 18Q30 16 30 -6Z','#c89a40','#7a5a20',3)}${R(-8,-52,16,48,'#fff6e0','#a89878',2)}${P('M0 -82Q-12 -62 0 -54Q12 -62 0 -82Z','#ffb030')}${P('M0 -74Q-5 -64 0 -60Q5 -64 0 -74Z','#fff6a0')}${L('M0 -54V-50','#333',2)}`;
const nest=()=>`${sch(76)}${E(0,-16,76,26,'#9a6a30','#5a3a1c',3)}${L('M-60 -14Q0 8 60 -14M-50 -26Q0 -8 50 -26','#6a4a20',3)}${E(0,-34,48,26,'#e8a0b8','#a04a60',3)}${C(-34,-44,18,'#e8a0b8','#a04a60',3)}${P('M-48 -58l6 -14l8 12Z','#e8a0b8','#a04a60',2)}${P('M-24 -58l6 -14l6 14Z','#e8a0b8','#a04a60',2)}${L('M-44 -44Q-38 -40 -32 -44','#6a2a3a',2.5)}${L('M44 -30Q74 -34 70 -52','#e8a0b8',8)}${stern(-20,-100,6,'#fff6c8')}${L('M-30 -84h14l-14 10h14','#fff',2)}`;
const edelkrone=()=>`${sch(44)}${L('M-24 -2V-38M24 -2V-38','#8a6238',7)}${E(0,-40,42,12,'#a0703e','#4a2a10',3)}${E(0,-48,34,10,'#c8386a','#7a1a40',2)}${P('M-30 -52V-82L-16 -66L0 -94L16 -66L30 -82V-52Z','#f6d84a','#a07010',3)}${C(-30,-84,5,'#4ab0f0')}${C(0,-96,6,'#e8507a')}${C(30,-84,5,'#7ad06a')}${C(0,-62,5,'#b070f0','#fff',1.5)}`;
const reimzettel=()=>`${R(-60,-62,120,124,'#8a6238','#3a2410',5)}${P('M-46 -50H46V44Q30 52 14 44T-18 44T-46 44Z','#f6ecc8','#7a5a2a',3)}${L('M-32 -30H30M-32 -14H18M-32 2H30M-32 18H14','#6a5a40',3)}${C(0,-54,6,'#e8507a','#a02a50',2)}${P('M26 50Q44 20 64 14Q58 40 38 52Z','#f6f0f0','#8a7a90',2)}`;
const wappen=()=>`${R(-46,-96,92,20,'#c0303a','#6a1a20',3)}${P('M-44 -76H44V-20Q44 20 0 44Q-44 20 -44 -20Z','#e8e0f8','#6a4a9a',5)}${P('M0 -76H44V-20Q44 20 0 44Z','#7a5ac8')}${U('krone',-34,-62,34,'#f2c14e')}${rs(-18,4,11)}${stern(22,-30,9,'#f2c14e')}${stern(22,6,6,'#f2c14e')}`;
const fahnen=()=>`${R(-90,-92,180,10,'#8a6238','#3a2410',3)}${P('M-76 -82H-30V10L-53 -10L-76 10Z','#c0303a','#6a1a20',3)}${P('M-18 -82H28V10L5 -10L-18 10Z','#7a5ac8','#3a2a6a',3)}${P('M40 -82H86V10L63 -10L40 10Z','#2e9ac8','#1a5a7a',3)}${stern(-53,-56,12,'#f2c14e')}${U('krone',-12,-70,34,'#f2c14e')}${rs(63,-52,12)}`;
const turmuhr=()=>`${sch(50)}${R(-36,-170,72,170,'#c8bca8','#5a4a3a',4)}${[-36,-12,12].map(x=>R(x,-184,24,16,'#c8bca8','#5a4a3a',3)).join('')}${P('M-46 -184L0 -250L46 -184Z','#5a7ac8','#2a3a7a',4)}${C(0,-120,26,'#fffbe8','#5a4a3a',4)}${L('M0 -120V-138M0 -120L12 -112','#222',3)}${[0,90,180,270].map(a=>`<rect x="-1.5" y="-144" width="3" height="6" fill="#5a4a3a" transform="translate(0 -120) rotate(${a})"/>`).join('')}${P('M-12 0V-36Q0 -50 12 -36V0Z','#7a5230','#3a2410',2)}${R(-6,-80,12,18,'#ffd060','#5a4a3a',2)}${stern(0,-206,9,'#f2c14e')}`;
const schlossbrunnen=()=>`${sch(70)}${E(0,-10,68,14,'#a8aeb8','#4a5058',3)}${R(-68,-30,136,22,'#a8aeb8','#4a5058',3)}${E(0,-30,68,14,'#b8bec8','#4a5058',3)}${E(0,-30,56,9,'#6ac0e8')}${R(-6,-30,12,70,'#a8aeb8','#4a5058',2)}${E(0,-96,32,10,'#b8bec8','#4a5058',3)}${E(0,-96,24,6,'#6ac0e8')}${R(-5,-132,10,40,'#a8aeb8')}${L('M0 -130Q-30 -140 -34 -100M0 -130Q30 -140 34 -100M0 -130V-150','#9ad8f8',4)}${C(-34,-98,3,'#bfe8ff')}${C(34,-98,3,'#bfe8ff')}${stern(0,-156,6,'#fff6c8')}`;
const waechterbank=()=>`${sch(72)}${R(-66,-46,132,16,'#8a8a98','#3a3a48',3)}${R(-60,-30,16,30,'#7a7a88','#3a3a48',2)}${R(44,-30,16,30,'#7a7a88','#3a3a48',2)}${E(0,-54,48,10,'#c8386a','#7a1a40',2)}${R(-62,-90,124,14,'#8a8a98','#3a3a48',3)}${R(-56,-76,10,30,'#7a7a88')}${R(46,-76,10,30,'#7a7a88')}${C(-80,-30,0,'none')}${R(76,-34,22,34,'rgba(255,220,130,.6)','#3a3a48',3)}${E(87,-17,5,8,'#ffd060')}${C(87,-40,0,'none')}`;
const karte=()=>`${R(-80,-58,160,116,'#f0dcb0','#7a5a2a',4)}${L('M-60 40Q-30 10 -10 24T30 0T62 -26','#e8507a',4)}${P('M-20 -20V-40L-12 -34L-4 -44L4 -34L12 -40V-20Z','#c8bce8','#5a4a8a',2)}${R(-20,-20,32,18,'#c8bce8','#5a4a8a',2)}${U('buch',-70,-50,24,'#7a4a8a')}${stern(56,-34,8,'#f2c14e')}${P('M30 30L38 22L46 30L38 38Z','#7ad06a','#2a7a2a',2)}${[[-76,-54],[76,-54],[-76,54],[76,54]].map(([x,y])=>C(x,y,3,'#555')).join('')}`;
const kutsche=()=>`${sch(84)}${E(0,-70,74,56,'#f08a2a','#a0501a',4)}${[-44,-22,0,22,44].map(x=>L(`M${x} -120Q${x+(x>0?12:-12)} -70 ${x} -22`,'#c8601a',3)).join('')}${R(-4,-130,8,14,'#4f9a4a')}${R(-26,-90,52,34,'rgba(200,232,240,.65)','#a0501a',3)}${C(-52,-14,26,'#8a5a2a','#4a2a10',4)}${C(52,-14,26,'#8a5a2a','#4a2a10',4)}${C(-52,-14,8,'#f6d84a')}${C(52,-14,8,'#f6d84a')}${L('M-52 -40V12M-78 -14H-26M52 -40V12M26 -14H78','#4a2a10',2)}${stern(0,-148,8,'#f2c14e')}`;
const laternen=()=>`${sch(36)}${R(-5,-240,10,240,'#3a3a48')}${L('M-5 -214H-52M5 -214H52','#3a3a48',6)}${[[-52,'#ffd060'],[52,'#ffd060']].map(([x,c])=>C(x,-176,50,'url(#licht)')+R(x-14,-212,28,40,'rgba(255,220,130,.65)','#3a3a48',3)+E(x,-192,6,10,c)+P(`M${x-18} -212H${x+18}L${x} -228Z`,'#3a3a48')).join('')}${R(-18,-14,36,14,'#5a5a68','#3a3a48',2)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a1a08" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #dl{transform:scaleX(.14)}.tuer.offen #dr{transform:scaleX(.14)}.tuer .ob{opacity:0}.tuer.offen .ob{opacity:1}.tuer.offen #zk{transform:scaleX(.14)}.tuer.offen #zt{transform:translateX(-200px);opacity:0}.tuer.offen #zg{transform:rotate(-300deg)}.tuer.offen #dk{transform:scaleY(.12)}.tuer.offen #br{transform:scaleY(.1)}.tuer.offen #tl{transform:scaleX(.14)}.tuer.offen #tr{transform:scaleX(.14)}.tuer .bp{opacity:0}.tuer.offen .bp{opacity:1}</style>`;
function tuerDornen(n){
let a='',b='';
for(let k=0;k<6;k++){a+=E(430+k%2*34,214+k*44,32,28,k%2?'#4f9a4a':'#3f8a44','#1f5a24',2);b+=E(570-k%2*34,236+k*44,32,28,k%2?'#3f8a44':'#4f9a4a','#1f5a24',2);}
a+=rs(432,250,11)+rs(470,330,11)+rs(440,420,11)+L('M420 280l-10 -5M480 380l10 -5M456 210l-4 -10','#6a4a2a',3);
b+=rs(568,262,11)+rs(530,350,11)+rs(560,430,11)+L('M580 300l10 -5M520 250l-10 -5M544 410l-6 8','#6a4a2a',3);
return`${P('M372 470V210Q372 150 500 150Q628 150 628 210V470Z','#2f7a34','#1f5a24',5)}${R(410,190,180,280,'#fff4d0')}${C(500,320,130,'url(#licht)')}${P('M410 360Q470 320 520 350T590 340V470H410Z','#b8e0a0')}${P('M470 470L492 350H508L530 470Z','#f0dca8')}${R(486,300,28,40,'#d8c8f0','#7a5aa0',2)}${P('M482 302L500 262L518 302Z','#e07aa0','#a04a70',2)}
   <g id="dl" class="tb" style="transform-origin:410px 330px">${R(410,190,92,280,'#3f8a44','#1f5a24',3)}${a}</g>
   <g id="dr" class="tb" style="transform-origin:590px 330px">${R(498,190,92,280,'#3f8a44','#1f5a24',3)}${b}</g>
   <g class="tb ob">${rs(398,210,15)}${rs(438,170,15)}${rs(500,158,16)}${rs(562,170,15)}${rs(602,210,15)}${rs(384,320,13)}${rs(616,330,13)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerZucker(n){
let p='',q='';for(let k=0;k<7;k++){p+=L(`M381 ${182+k*40}l24 14`,'#e74c3c',9);q+=L(`M595 ${182+k*40}l24 14`,'#e74c3c',9);}
return`${R(410,190,180,280,'#2a1a08')}${C(500,330,130,'url(#licht)')}${R(446,230,108,170,'#fff0b0')}${P('M410 470L446 400H554L590 470Z','#6a4a28')}${R(378,170,30,300,'#fff','#c0392b',2)}${R(592,170,30,300,'#fff','#c0392b',2)}${p}${q}${R(372,160,256,28,'#fff','#c0392b',2)}${P('M358 162L500 96L642 162Z','#a0603a','#5a2a14',4)}${L('M376 152Q500 96 624 152','#fffbe8',7)}${C(430,128,8,'#e74c3c')}${C(500,114,8,'#4ab0f0')}${C(570,128,8,'#7ad06a')}
   <g id="zk" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,'#b8783a','#6a3a14',4)}<path d="M422 202H578V458H422Z" fill="none" stroke="#fffbe8" stroke-width="6" stroke-dasharray="14 8" stroke-linecap="round"/>${C(452,236,12,'#e74c3c','#a02a20',2)}${C(548,236,12,'#7ad06a','#2a7a2a',2)}${C(452,424,12,'#f6d84a','#a08020',2)}${C(548,424,12,'#4ab0f0','#1a5a8a',2)}${L('M440 214Q460 232 480 214M520 214Q540 232 560 214','#fffbe8',4)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerZahnrad(n){
let s='';for(let k=0;k<6;k++)s+=L(`M${372+k*2} ${240+k*40}H${400+k%2*8}`,'#5a5a68',3)+L(`M${628-k*2} ${240+k*40}H${600-k%2*8}`,'#5a5a68',3);
return`${P('M372 470V240Q372 150 500 150Q628 150 628 240V470Z','#7a7a88','#2a2a38',5)}${s}${P('M486 160l14 -16l14 16Z','#b070f0','#fff',1.5)}${P('M430 176l10 -14l10 14Z','#7ab8f0','#fff',1.5)}${P('M550 176l10 -14l10 14Z','#f08ac0','#fff',1.5)}${R(410,190,180,280,'#f0f4ff')}${P('M410 190H590L556 250V420L590 470H410L444 420V250Z','#d8e0f8')}${C(500,330,130,'url(#licht)')}${R(444,250,112,170,'#fffbe8')}${P('M410 470L444 420H556L590 470Z','#b8c0e0')}
   <g id="zt" class="tb">${P('M410 470V250Q410 190 500 190Q590 190 590 250V470Z','#8a8a98','#2a2a38',4)}${L('M430 220Q500 190 570 220M420 440H580','#6a6a78',3)}
   <g id="zg" class="tb" style="transform-origin:500px 290px">${C(500,290,60,'#a8a8b8','#3a3a48',4)}<circle cx="500" cy="290" r="67" fill="none" stroke="#a8a8b8" stroke-width="12" stroke-dasharray="14 14.2"/>${L('M500 232V348M442 290H558M459 249L541 331M541 249L459 331','#3a3a48',5)}${C(500,290,14,'#6a6a78','#3a3a48',3)}${C(500,290,5,'#f2c14e')}</g></g>
   <g class="tb pl">${sPl(n,410)}</g>`;
}
function tuerDrachen(n){
let zo='',zu='';[432,472,528,568].forEach(x=>{zo+=E(x,298,15,17,'#fff8e8','#8a7a6a',2);zu+=E(x,330,13,15,'#fff8e8','#8a7a6a',2);});
return`${P('M366 470V200Q366 120 500 120Q634 120 634 200V470Z','#8a7a6a','#3a2a20',5)}${E(396,126,15,24,'#7a6a5a','#3a2a20',3)}${E(604,126,15,24,'#7a6a5a','#3a2a20',3)}${C(440,156,22,'#fff','#3a2a20',3)}${C(560,156,22,'#fff','#3a2a20',3)}${C(446,160,10,'#3a8a4a')}${C(566,160,10,'#3a8a4a')}${C(446,160,4,'#222')}${C(566,160,4,'#222')}${L('M418 128Q440 116 462 126M538 126Q560 116 582 128','#3a2a20',4)}${E(486,184,5,3,'#4a3a2e')}${E(514,184,5,3,'#4a3a2e')}
   ${R(410,190,180,280,'#ffb060')}${C(500,340,140,'url(#licht)')}${P('M410 430Q470 400 530 428T590 418V470H410Z','#e8b84a')}${C(450,420,5,'#fff6c8')}${C(540,432,4,'#fff6c8')}${stern(500,380,9,'#fff6c8')}
   ${P('M392 190H608V294Q500 318 392 294Z','#8a7a6a','#3a2a20',3)}${zo}
   <g id="dk" class="tb" style="transform-origin:500px 470px">${P('M392 330Q500 350 608 330V470H392Z','#7a6a5a','#3a2a20',3)}${zu}${E(500,420,64,28,'#e8707a','#a03a4a',3)}${L('M500 396V440','#a03a4a',3)}</g>
   <g class="tb pl">${sPl(n,404)}</g>`;
}
function tuerBruecke(n){
const ob='M340 470V210Q340 110 500 110Q660 110 660 210V470Z',ib='M385 470V228Q385 150 500 150Q615 150 615 228V470Z';
let pl='';for(let x=420;x<600;x+=26)pl+=`M${x} 190V440`;
return`<defs><clipPath id="tgclip"><path d="${ib}"/></clipPath><linearGradient id="abT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5ac0"/><stop offset=".6" stop-color="#f08a5a"/><stop offset="1" stop-color="#ffd890"/></linearGradient></defs>
   <path d="${ob}" fill="#a89a8e" stroke="#4a3a40" stroke-width="5"/><path d="M340 270H385M615 270H660M340 360H385M615 360H660M356 170L392 190M644 170L608 190" stroke="#6a5a5e" stroke-width="3"/>
   <g clip-path="url(#tgclip)"><rect x="380" y="140" width="240" height="340" fill="url(#abT)"/>${C(500,330,120,'url(#licht)')}${P('M380 380Q440 350 500 372T620 366V470H380Z','#6aa04a')}${R(440,300,40,80,'#d8c8f0','#7a5aa0',2)}${P('M434 302L460 250L486 302Z','#e07aa0','#a04a70',2)}${stern(560,210,8,'#fff6c8')}
   <g id="tl" class="tb" style="transform-origin:385px 330px;transition-delay:.9s">${R(385,150,115,320,'#8a5a30','#3a2410',4)}${L('M410 150V470M440 150V470M470 150V470','#5a3a18',3)}${C(488,330,6,'#f2c14e')}</g>
   <g id="tr" class="tb" style="transform-origin:615px 330px;transition-delay:.9s">${R(500,150,115,320,'#8a5a30','#3a2410',4)}${L('M530 150V470M560 150V470M590 150V470','#5a3a18',3)}${C(512,330,6,'#f2c14e')}</g></g>
   ${R(330,440,340,30,'#4a90c8')}${L('M346 452q10-4 20 0t20 0M560 458q10-4 20 0t20 0M450 462q10-4 20 0t20 0','#bfe0f0',3)}${L('M330 440H670','#3a6a9a',3)}
   <g class="tb bp">${R(420,440,160,30,'#a0703a','#5a3418',3)}${L('M446 440V470M472 440V470M498 440V470M524 440V470M550 440V470','#5a3418',2)}</g>
   <g id="br" class="tb" style="transform-origin:500px 440px">${R(405,190,190,250,'#a0703a')}${L(pl,'#5a3418',3)}${L('M405 250H595M405 340H595M405 420H595','#3a3a40',10)}${R(405,190,190,250,'none','#5a3418',8)}${L('M405 190L380 150M595 190L620 150','#3a3a40',5)}${P('M462 214H538V250Q538 276 500 288Q462 276 462 250Z','#e8e0f8','#6a4a9a',3)}${U('krone',484,222,32,'#f2c14e')}</g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'dornen';
const arten={dornen:[tuerDornen,'Dornenhecke mit Zahlenschloss'],zucker:[tuerZucker,'Pfefferkuchen-Tür mit Zahlenschloss'],zahnrad:[tuerZahnrad,'Steintor mit Zahnrad und Zahlenschloss'],drachen:[tuerDrachen,'Drachenmaul-Tor mit Zahlenschloss'],bruecke:[tuerBruecke,'Zugbrücke mit Zahlenschloss']};
const a=arten[art]||arten.dornen;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.maerchenwald={
name:"Der Märchenwald",
symbole:["buch","stern","krone","rose","zauberstab"],
symbolNamen:["Buch","Stern","Krone","Rose","Zauberstab"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="60" cy="45" r="40" fill="#e0d0f4" stroke="#6a4a9a" stroke-width="3"/><use href="#sym-buch" x="30" y="40" width="40" height="40" color="#7a4a8a"/><use href="#sym-krone" x="40" y="8" width="34" height="34" color="#f2a81e"/><use href="#sym-rose" x="68" y="40" width="30" height="30" color="#e8507a"/><use href="#sym-stern" x="22" y="18" width="20" height="20" color="#f2c14e"/></svg>`,
texte:{
einleitung:"Ihr schlagt in der Bibliothek ein altes Märchenbuch auf – und plötzlich zieht es euch hinein! Ihr steht mitten im Märchenwald. Die kleine Märchenfee flattert herbei und ruft: Nur wer alle Zahlenschlösser öffnet, findet den Weg ins Schloss zum großen Fest! Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände im Märchenwald. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Schafft ihr es bis zum Schloss?",
startKnopf:"Ins Märchen eintauchen",
hinweisGeber:"Die Märchenfee flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Märchenfee schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Mitternacht kommt!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und das Schloss trotzdem noch finden!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und den Weg ins Schloss gefunden. Die Märchenfee ist stolz auf euch!"
},
texteDu:{
einleitung:"Du schlägst in der Bibliothek ein altes Märchenbuch auf – und plötzlich zieht es dich hinein! Du stehst mitten im Märchenwald. Die kleine Märchenfee flattert herbei und ruft: Nur wer alle Zahlenschlösser öffnet, findet den Weg ins Schloss zum großen Fest! Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände im Märchenwald. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Schaffst du es bis zum Schloss?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Märchenfee schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und das Schloss trotzdem noch finden!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und den Weg ins Schloss gefunden. Die Märchenfee ist stolz auf dich!"
},
einfach:{
name:"Der Märchenwald",
symbolNamen:["Buch","Stern","Krone","Rose","Zauberstab"],
texte:{
einleitung:"Ihr öffnet ein altes Märchen-Buch. Schwups! Ihr seid im Märchenwald. Die kleine Fee sagt: Öffnet alle Zahlenschlösser. Dann findet ihr das Schloss zum Fest. An jedem Durchgang hängt ein Zahlenschloss. Löst die Aufgaben. Für jede richtige Aufgabe bekommt ihr eine Zahl. Findet ihr das Schloss?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Mitternacht kommt!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst und das Schloss gefunden. Die Fee ist stolz auf euch!"
},
texteDu:{
einleitung:"Du öffnest ein altes Märchen-Buch. Schwups! Du bist im Märchenwald. Die kleine Fee sagt: Öffne alle Zahlenschlösser. Dann findest du das Schloss zum Fest. An jedem Durchgang hängt ein Zahlenschloss. Löse die Aufgaben. Für jede richtige Aufgabe bekommst du eine Zahl. Findest du das Schloss?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Durchgang bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst und das Schloss gefunden. Die Fee ist stolz auf dich!"
},
raeume:[
{titel:"Die Waldlichtung",intro:"Hier blühen viele Blumen. Das Licht glitzert. Findet die Zahlen für die Rosen-Hecke!",introDu:"Hier blühen viele Blumen. Das Licht glitzert. Finde die Zahlen für die Rosen-Hecke!",
objekte:[{name:"Wegweiser",fund:"Am Wegweiser klebt:"},{name:"Märchenbuch",fund:"Im Buch liegt:"},{name:"Wunsch-Brunnen",fund:"Im Brunnen liegt:"},{name:"Rosen",fund:"Zwischen den Rosen hängt:"},{name:"Pilze",fund:"Bei den Pilzen liegt:"}],
infoObjekte:[{name:"Briefkasten",fund:"Im Briefkasten liegt:"},{name:"Bank mit Faltern",fund:"Auf der Bank liegt:"},{name:"Blumen-Schild",fund:"Hinter dem Schild klebt:"}]},
{titel:"Das Hexenhaus",intro:"Die Kräuter-Hexe ist nett. Es riecht nach Tee und Kräutern. Eine Tür aus Pfefferkuchen versperrt den Weg.",
objekte:[{name:"Kessel",fund:"Im Kessel liegt:"},{name:"Zauber-Tafel",fund:"An der Tafel klebt:"},{name:"Kräuter-Regal",fund:"Im Regal steckt:"},{name:"Besen",fund:"Am Besen hängt:"},{name:"Rezept-Buch",fund:"Im Buch liegt:"}],
infoObjekte:[{name:"Katze",fund:"Bei der Katze liegt:"},{name:"Teekanne",fund:"Neben der Kanne liegt:"},{name:"Sanduhr",fund:"An der Sanduhr klebt:"}]},
{titel:"Die Zwergenmine",intro:"Hier unten glitzern Kristalle. Die Zwerge haben Laternen. Das Steintor mit dem Zahnrad ist noch zu.",
objekte:[{name:"Laterne",fund:"An der Laterne klebt:"},{name:"Schubkarre",fund:"In der Schubkarre liegt:"},{name:"Werkzeug-Brett",fund:"Am Brett klebt:"},{name:"Lore",fund:"In der Lore liegt:"},{name:"Mützen-Ständer",fund:"An den Mützen hängt:"}],
infoObjekte:[{name:"Zwergen-Tafel",fund:"Hinter der Tafel klebt:"},{name:"Kristalle",fund:"Zwischen den Kristallen liegt:"},{name:"Erz-Steine",fund:"Bei den Steinen liegt:"}]},
{titel:"Die Drachenhöhle",intro:"Der kleine Drache hütet hier den Schatz. Er ist freundlich. Das Drachen-Maul ist das nächste Tor.",
objekte:[{name:"Goldhaufen",fund:"Im Gold liegt:"},{name:"Drachen-Ei",fund:"Am Ei klebt:"},{name:"Truhe",fund:"In der Truhe liegt:"},{name:"Zauberstab",fund:"Am Stab klebt:"},{name:"Kerze",fund:"An der Kerze klebt:"}],
infoObjekte:[{name:"Reim-Zettel",fund:"Am Zettel klebt:"},{name:"Drachen-Nest",fund:"Im Nest liegt:"},{name:"Krone",fund:"Bei der Krone liegt:"}]},
{titel:"Das Schlosstor",intro:"Es ist Abend. Das Schloss ist ganz nah. Hier ist das letzte Schloss. Öffnet es!",introDu:"Es ist Abend. Das Schloss ist ganz nah. Hier ist das letzte Schloss. Öffne es!",
objekte:[{name:"Wappen",fund:"Am Wappen klebt:"},{name:"Fahnen",fund:"An den Fahnen hängt:"},{name:"Turm-Uhr",fund:"An der Uhr klebt:"},{name:"Schloss-Brunnen",fund:"Im Brunnen liegt:"},{name:"Wächter-Bank",fund:"Auf der Bank liegt:"}],
infoObjekte:[{name:"Karte",fund:"Hinter der Karte klebt:"},{name:"Kutsche",fund:"In der Kutsche liegt:"},{name:"Laternen",fund:"An der Laterne klebt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Waldlichtung",
intro:"Auf der Waldlichtung blühen unzählige Blumen, und das Märchenlicht glitzert zwischen den Bäumen. Eine Dornenhecke mit Rosen versperrt den Weg. Findet die Ziffern, um sie zu öffnen!",
introDu:"Auf der Waldlichtung blühen unzählige Blumen, und das Märchenlicht glitzert zwischen den Bäumen. Eine Dornenhecke mit Rosen versperrt den Weg. Finde die Ziffern, um sie zu öffnen!",
tuerX:1300,tuerArt:"dornen",
hintergrund:()=>`${defs('#8ccf7a','#52a050','#fff8c8')}${R(0,0,1600,470,'url(#himmel)')}${C(1000,110,220,'url(#licht)')}${C(1000,110,46,'#fffbe0')}${E(300,90,90,22,'#fff')}${E(380,76,64,20,'#fff')}${E(1350,150,100,22,'#fff')}${P('M0 300Q300 220 600 290T1200 250T1600 290V470H0Z','#b8e0b0')}${R(1180,230,60,70,'#e0d0f0','#8a6aa8',2)}${P('M1170 232L1210 190L1250 232Z','#e07aa0')}${R(1250,250,36,50,'#e0d0f0','#8a6aa8',2)}${P('M1244 252L1268 214L1292 252Z','#7a9ae0')}${[60,420,640,1000,1520].map((x,k)=>C(x,300,56+k%2*14,'#9fd89a')+R(x-8,300,16,60,'#8a6a4a')).join('')}${[300,800].map(x=>`${stamm(x,90,'#8a6a4a')}${krone(x,30,110,'#58b05a')}`).join('')}${boden(1)}${P('M1000 780L1240 470H1360L1700 780Z','#f0dca8','rgba(0,0,0,.12)',3)}`,
objekte:[
{name:"Wegweiser mit Herz",x:300,y:230,wand:true,by:-70,zeichne:wegweiser,fund:"Am Wegweiser klebt:"},
{name:"Märchenbuch auf dem Stumpf",x:600,boden:620,fuss:4,by:-135,zeichne:buchstumpf,fund:"Im Märchenbuch liegt:"},
{name:"Wunschbrunnen",x:1000,boden:690,fuss:4,by:-150,zeichne:wunschbrunnen,fund:"Im Brunnen liegt:"},
{name:"Rosenbusch",x:150,boden:690,fuss:4,by:-110,zeichne:rosenbusch,fund:"Zwischen den Rosen hängt:"},
{name:"Pilzring",x:850,boden:740,fuss:4,by:-90,zeichne:pilzring,fund:"Im Pilzring liegt:"}
],
infoObjekte:[{name:"Fee-Briefkasten",x:800,y:260,wand:true,by:-80,zeichne:briefkasten,fund:"Im Briefkasten liegt:"},{name:"Schmetterlingsbank",x:450,boden:730,fuss:4,by:-145,zeichne:falterbank,fund:"Auf der Bank liegt:"},{name:"Blumenschild",x:1450,boden:650,fuss:4,by:-210,zeichne:blumenschild,fund:"Hinter dem Schild klebt:"}]},
{titel:"Das Hexenhaus",
intro:"Im Hexenhaus brodelt es gemütlich im Kessel, und ein warmes grünes Licht erfüllt den Raum. Die Kräuterhexe ist freundlich und hat dir eine Tür aus Pfefferkuchen gebacken. Irgendwo hier sind die Ziffern dafür versteckt …",
introDu:"Im Hexenhaus brodelt es gemütlich im Kessel, und ein warmes grünes Licht erfüllt den Raum. Die Kräuterhexe ist freundlich und hat dir eine Tür aus Pfefferkuchen gebacken. Irgendwo hier sind die Ziffern dafür versteckt …",
tuerX:400,tuerArt:"zucker",
hintergrund:()=>`${defs('#6a4a2a','#2e2210','#b8e87a')}${[...Array(16)].map((_,k)=>R(k*100,0,100,470,k%2?'#6a5a34':'#5e4e2c','#3a2e18',3)).join('')}${R(0,0,1600,34,'#3a2410')}${R(1380,100,150,170,'#1a3a4a','#3a2410',10)}${C(1460,160,24,'#fff6c8')}${stern(1420,220,5,'#fff')}${stern(1500,200,4,'#fff')}${L('M1455 100V270M1380 185H1530','#3a2410',6)}${[200,640,1000,1280].map((x,k)=>L(`M${x} 34V${80+k*8}`,'#3a2410',3)+E(x,100+k*8,12,26,['#6aa04a','#b070d0','#8a9a3a','#e8b02a'][k],'#2a2a18',2)).join('')}${C(900,300,430,'url(#licht)')}${boden(0)}${E(900,660,300,50,'#4f8a4a','#2a5a2a',3)}${E(900,660,200,28,'none','#c8e8a0',3)}`,
objekte:[
{name:"Hexenkessel",x:900,boden:620,fuss:4,by:-150,zeichne:kessel,fund:"Im Kessel liegt:"},
{name:"Zauberspruch-Tafel",x:800,y:240,wand:true,by:-75,zeichne:spruchtafel,fund:"An der Tafel klebt:"},
{name:"Kräuterregal",x:1450,boden:600,fuss:4,by:-190,zeichne:kraeuterregal,fund:"Zwischen den Kräutern steckt:"},
{name:"Hexenbesen",x:1150,boden:740,fuss:4,by:-205,zeichne:besen,fund:"Am Besen hängt:"},
{name:"Rezeptbuch",x:650,boden:720,fuss:4,by:-150,zeichne:rezeptbuch,fund:"Im Rezeptbuch liegt:"}
],
infoObjekte:[{name:"Schwarze Katze",x:1300,boden:690,fuss:4,by:-135,zeichne:katze,fund:"Bei der Katze liegt:"},{name:"Teekanne mit Tassen",x:1000,boden:740,fuss:4,by:-125,zeichne:teekanne,fund:"Neben der Teekanne liegt:"},{name:"Sanduhr",x:1150,y:230,wand:true,by:-80,zeichne:sanduhr,fund:"An der Sanduhr klebt:"}]},
{titel:"Die Zwergenmine",
intro:"In der Zwergenmine glitzern Kristalle in der Felswand, und die Laternen werfen bläuliches Licht. Das große Steintor mit dem Zahnrad ist noch geschlossen. Findet die Ziffern, um es zu öffnen!",
introDu:"In der Zwergenmine glitzern Kristalle in der Felswand, und die Laternen werfen bläuliches Licht. Das große Steintor mit dem Zahnrad ist noch geschlossen. Finde die Ziffern, um es zu öffnen!",
tuerX:900,tuerArt:"zahnrad",
hintergrund:()=>`${defs('#5a5478','#2a2640','#a8b8ff')}${R(0,0,1600,470,'#4a4668')}${[...Array(30)].map((_,k)=>E((k*211)%1600,(k*83)%430+20,40+k%4*14,26+k%3*8,k%2?'#56527a':'#403c5e')).join('')}${[[150,300],[560,140],[1250,380],[1480,120],[700,400]].map(([x,y],k)=>P(`M${x} ${y}L${x+10} ${y-44}L${x+22} ${y}ZM${x+14} ${y}L${x+30} ${y-30}L${x+40} ${y}Z`,['#b070f0','#7ab8f0','#f08ac0'][k%3],'rgba(255,255,255,.6)',2)).join('')}${R(0,0,1600,40,'#4a3018')}${[620,1180].map(x=>R(x,0,26,470,'#6a4a28','#3a2410',3)).join('')}${[[640,60],[1200,60],[250,100]].map(([x,y])=>R(x-2,34,4,y-34,'#333')+C(x,y+10,70,'url(#licht)')+R(x-12,y,24,24,'rgba(255,220,130,.8)','#3a3a48',2)).join('')}${boden(2)}${L('M0 700H1600M0 740H1600','#6a6a78',5)}${[...Array(30)].map((_,k)=>R(k*56,692,10,56,'#4a3018')).join('')}`,
objekte:[
{name:"Grubenlaterne",x:250,boden:700,fuss:4,by:-135,zeichne:laterne,fund:"An der Laterne klebt:"},
{name:"Schubkarre mit Edelsteinen",x:600,boden:650,fuss:4,by:-105,zeichne:schubkarre,fund:"In der Schubkarre liegt:"},
{name:"Werkzeugbrett",x:400,y:240,wand:true,by:-80,zeichne:werkzeugbrett,fund:"Am Brett klebt:"},
{name:"Kristall-Lore",x:1350,boden:620,fuss:4,by:-115,zeichne:lore,fund:"In der Lore liegt:"},
{name:"Mützenständer",x:1130,boden:600,fuss:4,by:-230,zeichne:muetzen,fund:"Zwischen den Mützen hängt:"}
],
infoObjekte:[{name:"Wegtafel der Zwerge",x:1250,y:240,wand:true,by:-70,zeichne:wegtafel,fund:"Hinter der Tafel klebt:"},{name:"Kristallgruppe",x:740,boden:740,fuss:4,by:-125,zeichne:kristalle,fund:"Zwischen den Kristallen liegt:"},{name:"Erzstufen",x:1500,boden:740,fuss:4,by:-70,zeichne:erzstufen,fund:"Bei den Erzstufen liegt:"}]},
{titel:"Die Drachenhöhle",
intro:"In der Drachenhöhle funkelt der Goldschatz im warmen roten Licht. Der kleine Drache, der den Schatz hütet, ist freundlich. Sein steinernes Maul ist das Tor zum nächsten Weg. Findet die Ziffern dafür!",
introDu:"In der Drachenhöhle funkelt der Goldschatz im warmen roten Licht. Der kleine Drache, der den Schatz hütet, ist freundlich. Sein steinernes Maul ist das Tor zum nächsten Weg. Finde die Ziffern dafür!",
tuerX:600,tuerArt:"drachen",
hintergrund:()=>`${defs('#7a4a30','#3a1a10','#ffa040')}${R(0,0,1600,470,'#5a2a22')}${[...Array(26)].map((_,k)=>E((k*257)%1600,(k*97)%420+20,44+k%4*14,28+k%3*8,k%2?'#6a342a':'#4a2018')).join('')}${[100,360,760,1040,1300,1540].map((x,k)=>P(`M${x-30} 0H${x+30}L${x} ${60+k%3*30}Z`,'#4a2018','#2a100c',2)).join('')}${P('M900 470Q1100 380 1300 410T1600 400V470Z','#d8a020')}${C(1100,440,440,'url(#licht)')}${R(0,0,1600,6,'#2a100c')}${boden(2)}${[...Array(30)].map((_,k)=>C((k*149)%1600,490+(k*61)%280,5,'rgba(255,214,90,.7)')).join('')}`,
objekte:[
{name:"Goldhaufen",x:1100,boden:700,fuss:4,by:-125,zeichne:goldhaufen,fund:"Im Gold liegt:"},
{name:"Drachenei",x:900,boden:620,fuss:4,by:-180,zeichne:drachenei,fund:"Am Drachenei klebt:"},
{name:"Schatztruhe",x:1450,boden:740,fuss:4,by:-145,zeichne:truhe,fund:"In der Schatztruhe liegt:"},
{name:"Zauberstab im Ständer",x:300,boden:600,fuss:4,by:-230,zeichne:stabstaender,fund:"Am Zauberstab klebt:"},
{name:"Kerzenhalter",x:250,y:250,wand:true,by:-60,zeichne:kerzenhalter,fund:"Am Kerzenhalter klebt:"}
],
infoObjekte:[{name:"Reimzettel",x:1250,y:240,wand:true,by:-80,zeichne:reimzettel,fund:"Am Zettel klebt:"},{name:"Drachennest",x:800,boden:730,fuss:4,by:-115,zeichne:nest,fund:"Im Nest liegt:"},{name:"Edelsteinkrone",x:1350,boden:640,fuss:4,by:-120,zeichne:edelkrone,fund:"Bei der Krone liegt:"}]},
{titel:"Das Schlosstor",
intro:"Das Abendrot färbt den Himmel, und das Schloss ragt vor euch auf. Eine Zugbrücke über dem Graben führt zum großen Tor mit dem letzten Zahlenschloss. Findet die Ziffern – das Fest wartet schon!",
introDu:"Das Abendrot färbt den Himmel, und das Schloss ragt vor dir auf. Eine Zugbrücke über dem Graben führt zum großen Tor mit dem letzten Zahlenschloss. Finde die Ziffern – das Fest wartet schon!",
tuerX:1100,tuerArt:"bruecke",
hintergrund:()=>`${defs('#a89880','#5a4a40','#ffc890')}<defs><linearGradient id="abend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6ac0"/><stop offset=".6" stop-color="#f08a5a"/><stop offset="1" stop-color="#ffd890"/></linearGradient></defs>${R(0,0,1600,470,'url(#abend)')}${C(1300,120,26,'#fff6c8')}${[[200,40],[500,70],[760,30],[1000,60],[1450,40]].map(([x,y])=>C(x,y,2,'#fff')).join('')}${R(0,150,1600,320,'#bcae9e')}${[...Array(10)].map((_,k)=>L(`M0 ${170+k*32}H1600`,'rgba(90,70,60,.3)',2)).join('')}${[...Array(10)].map((_,k)=>L([...Array(27)].map((_,j)=>`M${j*60+(k%2)*30} ${170+k*32}v32`).join(''),'rgba(90,70,60,.3)',2)).join('')}${R(0,130,1600,24,'#a89a8a','#5a4a40',2)}${[...Array(18)].map((_,k)=>R(k*90+6,104,50,28,'#a89a8a','#5a4a40',2)).join('')}${R(40,40,130,430,'#b0a090','#5a4a40',4)}${P('M24 44L105 -20L186 44Z','#c8386a','#7a1a40',4)}${R(88,120,34,56,'#ffd890','#5a4a40',3)}${R(1440,50,130,420,'#b0a090','#5a4a40',4)}${P('M1424 54L1505 -10L1586 54Z','#5a7ac8','#2a3a7a',4)}${R(1488,130,34,56,'#ffd890','#5a4a40',3)}${C(1100,300,420,'url(#licht)')}${boden(2)}${[...Array(16)].map((_,k)=>R(k*110,740,70,26,'rgba(255,255,255,.12)')).join('')}`,
objekte:[
{name:"Schlosswappen",x:520,y:240,wand:true,by:-80,zeichne:wappen,fund:"Am Wappen klebt:"},
{name:"Fahnen am Tor",x:820,y:240,wand:true,by:-80,zeichne:fahnen,fund:"An den Fahnen hängt:"},
{name:"Wachturm-Uhr",x:1400,boden:610,fuss:4,by:-260,zeichne:turmuhr,fund:"An der Turmuhr klebt:"},
{name:"Schlossbrunnen",x:650,boden:700,fuss:4,by:-165,zeichne:schlossbrunnen,fund:"Im Brunnen liegt:"},
{name:"Wächter-Bank",x:900,boden:735,fuss:4,by:-100,zeichne:waechterbank,fund:"Auf der Bank liegt:"}
],
infoObjekte:[{name:"Märchenkarte",x:220,y:250,wand:true,by:-75,zeichne:karte,fund:"Hinter der Karte klebt:"},{name:"Kürbis-Kutsche",x:300,boden:740,fuss:4,by:-160,zeichne:kutsche,fund:"In der Kutsche liegt:"},{name:"Laternen am Weg",x:1350,boden:740,fuss:4,by:-245,zeichne:laternen,fund:"An der Laterne klebt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="himmelA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a6a"/><stop offset=".6" stop-color="#7a5ac0"/><stop offset="1" stop-color="#f0a0a0"/></linearGradient></defs>
   <rect width="1000" height="600" fill="url(#himmelA)"/>${[[120,60],[300,120],[430,50],[620,90],[780,40],[900,130],[700,160]].map(([x,y])=>stern(x,y,7,'#fff6c8')).join('')}
   <path d="M0 400H1000V600H0Z" fill="#8a7a8a"/><path d="M0 300H80V220L110 200L140 220V300H260V260H300V300H700V260H740V300H860V220L890 200L920 220V300H1000V420H0Z" fill="#c8bce8"/>
   <path d="M60 220L110 150L160 220Z" fill="#e07aa0"/><path d="M840 220L890 150L940 220Z" fill="#5a7ac8"/>${[[110,250],[890,250],[500,300]].map(([x,y])=>R(x-10,y-14,20,28,'#ffd890')).join('')}
   <path d="M0 330Q250 380 500 340T1000 330" fill="none" stroke="#333" stroke-width="3"/>${[...Array(14)].map((_,k)=>C(k*72+30,345+Math.sin(k)*18,7,['#ffd060','#f08ac0','#7ab8f0'][k%3])).join('')}
   <path d="M240 330V420M620 330V420M760 330V420" stroke="#5a3a1c" stroke-width="5"/>${[[240,330,'#c0303a'],[620,330,'#7a5ac8'],[760,330,'#2e9ac8']].map(([x,y,c])=>P(`M${x} ${y}H${x+34}V${y+60}L${x+17} ${y+44}L${x} ${y+60}Z`,c,'#222',2)).join('')}
   <g transform="translate(400 500)">${R(-60,-30,120,20,'#a0703e','#4a2a10',3)}${R(-50,-10,10,30,'#7a5230')}${R(40,-10,10,30,'#7a5230')}${C(-30,-42,10,'#f6d84a')}${C(0,-42,10,'#e8507a')}${C(30,-42,10,'#7ad06a')}</g>
   <g transform="translate(700 480)">${C(0,-10,14,'rgba(255,246,200,.8)')}${E(-22,-26,16,8,'rgba(255,255,255,.8)','#c8d8f8',1.5)}${E(20,-26,16,8,'rgba(255,255,255,.8)','#c8d8f8',1.5)}${P('M-6 -2L-12 22L0 12L12 22L6 -2Z','#f08ac0')}${C(0,-18,7,'#f6d8b8')}${L('M-30 40Q-60 70 -90 60M-50 50l-10 -10','#f6d84a',3)}${stern(-100,50,6,'#fff6c8')}${stern(-70,66,4,'#fff6c8')}</g>
   <path d="M0 0H1000V600H0Z M200 600V180H800V600Z" fill="#7a6a8a" fill-rule="evenodd"/><path d="M200 600V180H800V600" stroke="#3a2a4a" stroke-width="18" fill="none"/><path d="M150 186L500 40L850 186Z" fill="#7a4a9a" stroke="#3a1a5a" stroke-width="6"/>${U('krone',470,84,60,'#f2c14e')}`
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
   MÄRCHENWALD in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei maerchenwald-raum<n>.js, die sich in RAEUME3D.maerchenwald[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.maerchenwald = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Picknickkorb','Im Picknickkorb liegt:','Korb mit Essen','Im Korb liegt:'],['Spinnennetz mit Tautropfen','Am Spinnennetz hängt:','Netz der Spinne','Am Netz hängt:']],
  [['Backofen','Im Backofen liegt:','Ofen','Im Ofen liegt:'],['Bett mit Flickendecke','Auf dem Bett liegt:','Bett','Auf dem Bett liegt:']],
  [['Brotzeit-Tisch','Auf dem Tisch liegt:','Tisch mit Essen','Auf dem Tisch liegt:'],['Grubenglocke','An der Glocke hängt:','Glocke','An der Glocke hängt:']],
  [['Goldene Harfe','An der Harfe hängt:','Harfe','An der Harfe hängt:'],['Warme Quelle','Bei der Quelle liegt:','Warmes Wasser','Beim Wasser liegt:']],
  [['Festtrommel','Auf der Trommel liegt:','Trommel','Auf der Trommel liegt:'],['Apfelbaum','Am Apfelbaum hängt:','Baum mit Äpfeln','Am Baum hängt:']]
];
const SZ3=SZENARIEN.maerchenwald;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const MW = (function(){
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
/* ---------- Waldpflanzen (Deko; Hindernis immer selbst setzen) ---------- */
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
/* Pilz mit Fuß, Hut und (bei rotem Hut) weißen Punkten; gr = Größe (1 = etwa 0,6 hoch) */
function pilz(par,x,y,z,gr,hut){
  const g=gruppe(par,x,y,z), c=hut===undefined?ROT:hut; g.scale.setScalar(gr||1);
  rohr(g,.09,.13,.34,CREME,0,.17,0,10); ball(g,.28,c,0,.36,0,1,.62,1); walze(g,.25,.04,0xe8d8b8,0,.32,0);
  if(c===ROT) [[0,.54,0],[.17,.47,.08],[-.15,.48,.1],[.02,.47,-.18],[-.08,.48,-.12],[.1,.46,.19]].forEach(p=>ball(g,.045,WEISS,p[0],p[1],p[2],1,.55,1));
  verschmelze(g); return g;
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
/* ---------- Märchenfiguren (Blick nach +z, Füße bei y=0, userData.lebendig). Nicht fest: Hindernis bei Bedarf selbst setzen ---------- */
const HAUT=0xf0c098, HAUT2=0xd89868;
/* Grundfigur. o: { gr, kleid (Farbe), rock (true: langer Rock statt Beine), hose, schuh, haar (null = ohne), haut }.
   Rückgabe { g, rumpf, kopf, armL, armR }; Arme drehen mit rotation.z (seitlich heben) und rotation.x (nach vorn: negativ) */
function mensch(par,x,z,dreh,o){
  o=o||{}; const K=o.kleid===undefined?BLAU:o.kleid, H=o.haut||HAUT, g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true;
  const rumpf=gruppe(g,0,0,0), r=gruppe(rumpf,0,0,0);
  if(o.rock){ rohr(r,.24,.5,.95,K,0,.52,0,16); [-1,1].forEach(v=>ball(r,.12,o.schuh||HOLZ3,v*.18,.08,.34,1,.7,1.5)); }
  else [-1,1].forEach(v=>{ walze(r,.12,.6,o.hose||HOLZ2,v*.17,.4,0); ball(r,.15,o.schuh||HOLZ3,v*.17,.11,.08,1,.75,1.55); });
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
/* freundliche Kräuterhexe: grünes Kleid, Schürze, lila Hut mit Blume, graue Haare, Brille. o: { gr, ruhig, phase } */
function hexe(k,par,x,z,dreh,o){
  o=o||{}; const f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:0x3f7a4a, rock:true, haar:0xc8c4c0 });
  const s=gruppe(f.rumpf,0,0,0); box(s,.34,.62,.04,CREME,0,.66,.4).rotation.x=-.27; ball(s,.07,ROT,.1,1.28,.27); verschmelze(s);
  const h=gruppe(f.kopf,0,0,0); walze(h,.5,.05,0x6a4a9a,0,.23,-.02); kegel(h,.29,.55,0x6a4a9a,0,.52,-.04); const sp=kegel(h,.11,.3,0x6a4a9a,.08,.83,-.06); sp.rotation.z=-.7; walze(h,.275,.09,GELB,0,.3,-.03);
  ball(h,.075,0xf07a9a,.24,.33,.16); ball(h,.035,GELB,.26,.34,.22); [-1,1].forEach(v=>{ ball(h,.14,0xc8c4c0,v*.27,-.12,-.08,.8,1.3,.9); ring(h,.08,.012,METALL2,v*.11,.05,.3); }); verschmelze(h);
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.7+p)*.3; f.armR.rotation.x=-.5+Math.sin(t*2.2+p)*.25; f.armL.rotation.z=-.1+Math.sin(t*1.3+p)*.06; }); }
  return f;
}
/* Zwerg oder Zwergin: kleiner, Zipfelmütze. o: { gr, farbe (Mütze und Jacke), bart (Farbe; null = ohne Bart, dann Zöpfe), ruhig, phase } */
function zwerg(k,par,x,z,dreh,o){
  o=o||{}; const C=o.farbe===undefined?ROT:o.farbe, bart=o.bart===undefined?0xf0ece4:o.bart, f=mensch(par,x,z,dreh,{ gr:(o.gr||1)*.72, kleid:C, hose:HOLZ2, haar:bart===null?0xb8601c:bart });
  const s=gruppe(f.rumpf,0,0,0); walze(s,.31,.1,HOLZ3,0,.93,0); box(s,.14,.11,.04,GOLD,0,.93,.31); verschmelze(s);
  const h=gruppe(f.kopf,0,0,0); walze(h,.33,.1,C,0,.2,-.02); kegel(h,.31,.52,C,0,.48,-.05); const sp=kegel(h,.12,.3,C,.1,.76,-.07); sp.rotation.z=-.9; ball(h,.075,CREME,.23,.82,-.07);
  if(bart!==null){ ball(h,.24,bart,0,-.27,.17,1.1,1,.7); ball(h,.14,bart,0,-.45,.17,1,1.1,.7); [-1,1].forEach(v=>ball(h,.1,bart,v*.1,-.11,.29,1.3,.55,.7)); }
  else [-1,1].forEach(v=>{ [0,1,2].forEach(i=>ball(h,.1-i*.012,0xb8601c,v*(.3+i*.02),-.14-i*.15,.02)); ball(h,.05,GELB,v*.35,-.55,.02); });
  verschmelze(h);
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.9+p)*.35; f.armR.rotation.x=-.4+Math.sin(t*3+p)*.35; }); }
  return f;
}
/* kleiner freundlicher Drache, sitzt, etwa 2 hoch. o: { gr, farbe, bauch, ruhig, phase }. Rückgabe { g, kopf, fluegel:[l,r], schwanz } */
function drache(k,par,x,y,z,dreh,o){
  o=o||{}; const F=o.farbe===undefined?0x4fae58:o.farbe, B=o.bauch===undefined?0xf4e08a:o.bauch, Z=0xf09a30, g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true;
  const r=gruppe(g,0,0,0);
  ball(r,.55,F,0,.62,0,1,1.1,.95); ball(r,.4,B,0,.57,.27,.85,1.1,.6); [.38,.55,.72].forEach(h=>box(r,.42,.035,.05,Z,0,h,.5));
  [-1,1].forEach(v=>{ ball(r,.25,F,v*.45,.28,.05,.9,1,1.2); ball(r,.16,F,v*.46,.1,.35,1,.65,1.4); [-1,0,1].forEach(q=>ball(r,.035,CREME,v*.46+q*.08,.07,.56)); strich(r,[v*.38,.85,.25],[v*.22,.62,.55],.1,F); ball(r,.11,F,v*.21,.6,.57); });
  strich(r,[0,.95,0],[0,1.42,.12],.22,F); [[1.1,-.48],[.82,-.55],[.52,-.55]].forEach(p=>{ kegel(r,.09,.2,Z,0,p[0],p[1]).rotation.x=-1.2; });
  verschmelze(r);
  const kopf=gruppe(g,0,1.62,.15), k2=gruppe(kopf,0,0,0);
  ball(k2,.38,F,0,0,0,1,.95,.95); ball(k2,.24,F,0,-.1,.32,1.15,.75,1.1);
  [-1,1].forEach(v=>{ ball(k2,.115,WEISS,v*.17,.11,.29); ball(k2,.062,SCHWARZ,v*.17,.11,.385); ball(k2,.022,WEISS,v*.15,.135,.44); ball(k2,.035,SCHWARZ,v*.09,-.04,.575); kegel(k2,.08,.26,CREME,v*.2,.4,-.04).rotation.z=-v*.35; kegel(k2,.11,.3,F,v*.42,.08,-.06).rotation.z=-v*1.35; ball(k2,.07,0xf09a90,v*.28,-.09,.28,1,.7,.6); });
  const m=ring(k2,.13,.018,0x1e5a28,0,-.14,.53,Math.PI); m.rotation.z=Math.PI; kegel(k2,.07,.17,Z,0,.42,-.12);
  verschmelze(k2);
  const fluegel=[-1,1].map(v=>{ const f=gruppe(g,v*.35,1.05,-.35), f2=gruppe(f,0,0,0); strich(f2,[0,0,0],[v*.55,.5,-.15],.05,F); strich(f2,[v*.55,.5,-.15],[v*.95,.15,-.2],.035,F);
    [[.32,.12,.3],[.6,.18,.28],[.78,.08,.2]].forEach(p=>ball(f2,p[2],Z,v*p[0],p[1],-.14,1,.85,.12)); verschmelze(f2); return f; });
  const schwanz=gruppe(g,0,.25,-.45), s2=gruppe(schwanz,0,0,0); strich(s2,[0,0,0],[.25,-.08,-.42],.18,F); strich(s2,[.25,-.08,-.42],[.7,-.13,-.4],.11,F); strich(s2,[.7,-.13,-.4],[.98,-.1,-.12],.065,F); kegel(s2,.14,.26,Z,1.05,-.08,-.01).rotation.x=1; verschmelze(s2);
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.8+p)*.35; kopf.rotation.z=Math.sin(t*1.5+p)*.08; const a=Math.sin(t*3+p)*.28; fluegel[0].rotation.y=a; fluegel[1].rotation.y=-a; schwanz.rotation.y=Math.sin(t*1.8+p)*.22; }); }
  return { g, kopf, fluegel, schwanz };
}
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, RINDE, RINDE2, ERDE, ERDE2, MOOS, MOOS2, LAUB, LAUB2, LAUB3, TANNE, TANNE2, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN, WASSER, SCHILF, HAUT,
  dielenBild, bretterBild, pflasterBild, kornBild, rindenBild, tafel, mauer, huelle, zahlenschloss, viele, tanne, laubbaum, busch, pilz, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, hexe, zwerg, drache };
})();

/* Raum 1: Die Waldlichtung im hellen Märchenlicht: Blumenwiese, Blütenbäume, ein Froschteich, in der Ferne das Schloss.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: eine hohe Dornenhecke mit Rosen und Zahlenschloss. Sie teilt sich, dahinter führt der Weg weiter zum Schloss. */
RAEUME3D.maerchenwald[0] = (function(){
const B=36, T=27;
const EX=7;                  /* Mitte des Rosentors */
const ZF=-11.5;              /* Vorderseite der Hecke */
const HIMMEL=0xd4e9ff;
const HECKE=[0x2f7a34,0x3f8a44,0x4f9a4a,0x276a30], ROSEN=[0xd8284e,0xf2557c,0xff8fae,0xc01c40];
const BLUETEN=[0xffffff,0xffd23a,0xf582ac,0xb694ee,0x7ec4ff,0xff8a5a];
const KLEIN=()=>new THREE.SphereGeometry(1,7,5);
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
/* Gruppen mit vielen Kugeln: sparsamere Form */
function leicht(g){ const k=new THREE.SphereGeometry(1,10,7); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); }
const leuchtend=(c,e)=>mat(c,{emissive:e});
/* flache Form (Umriss als Punkteliste) mit etwas Dicke, Vorderseite nach +z */
function platte(par,form,dicke,farbe,x,y,z){ const m=new THREE.Mesh(new THREE.ExtrudeGeometry(form,{depth:dicke,bevelEnabled:false,curveSegments:10}),mat(farbe)); m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; par.add(m); return m; }
function umriss(p){ const s=new THREE.Shape(); s.moveTo(p[0][0],p[0][1]); for(let i=1;i<p.length;i++) s.lineTo(p[i][0],p[i][1]); s.lineTo(p[0][0],p[0][1]); return s; }
function herzForm(r){ const s=new THREE.Shape(); s.moveTo(0,-r);
  s.bezierCurveTo(-r*.35,-r*.6,-r*1.25,-r*.15,-r*1.05,r*.45); s.bezierCurveTo(-r*.85,r*1.0,-r*.15,r*.9,0,r*.42);
  s.bezierCurveTo(r*.15,r*.9,r*.85,r*1.0,r*1.05,r*.45); s.bezierCurveTo(r*1.25,-r*.15,r*.35,-r*.6,0,-r); return s; }
/* Rosenblüte, schaut nach +z */
function rose(par,x,y,z,r,farbe){
  ball(par,r,farbe,x,y,z,1,1,.5); ring(par,r*.62,r*.13,0xa01840,x,y,z+r*.45); ball(par,r*.4,farbe,x+r*.05,y+r*.03,z+r*.45,1,1,.7); ring(par,r*.2,r*.08,0xa01840,x+r*.05,y+r*.03,z+r*.74,Math.PI*1.5);
}
/* Blume mit fünf Blütenblättern an einem Stiel */
function blume(par,x,y,z,r,farbe){
  strich(par,[x,y,z],[x,y+r*3,z],r*.16,0x3f8a34); for(let i=0;i<5;i++) ball(par,r*.55,farbe,x+Math.cos(i*1.257)*r*.6,y+r*3,z+Math.sin(i*1.257)*r*.6,1,.4,1);
  ball(par,r*.36,farbe===0xffd23a?0xe07a28:0xffd23a,x,y+r*3.15,z); ball(par,r*.6,0x5ea83c,x+r*.5,y+r*1.1,z,1.2,.25,.6);
}

/* ---------- Licht, Wiese und Weg ---------- */
/* Weg in weichen Schichten: vor und hinter der Hecke gleich gemalt (gleiche Farben, gleiche Breite je Einheit) */
function wegSpur(g,X,Z,P){
  g.lineCap='round'; g.lineJoin='round';
  [[100,'rgba(244,214,150,.24)'],[76,'rgba(242,214,156,.7)'],[48,'rgba(250,228,178,.75)'],[18,'rgba(255,242,206,.5)']].forEach(([b,f])=>{ g.strokeStyle=f; g.lineWidth=b; g.beginPath(); g.moveTo(X(P[0][0]),Z(P[0][1])); for(let i=1;i<P.length-1;i++) g.quadraticCurveTo(X(P[i][0]),Z(P[i][1]),X((P[i][0]+P[i+1][0])/2),Z((P[i][1]+P[i+1][1])/2)); const e=P[P.length-1]; g.lineTo(X(e[0]),Z(e[1])); g.stroke(); });
}
function grund(k){
  const sc=MW.freiluft(k,{ himmelLicht:0xfff4fb, grund:0x6c8a58, staerke:.8, sonne:0xffeec2, sonneStaerke:.5, bodenFarbe:'#7cbc58', punkte:['rgba(206,240,130,.5)','rgba(60,120,50,.36)','rgba(255,224,236,.28)'] });
  const w=bild(1024,768,g=>{
    const X=x=>(x+B/2)/B*1024, Z=z=>(z+T/2)/T*768;
    wegSpur(g,X,Z,[[EX,-13.5],[EX,-10],[6,-7],[2.4,-4.2],[.6,-.8],[1.8,2.8],[.8,6.4],[1.4,10],[.6,13.5]]);
    g.globalCompositeOperation='destination-out'; const aus=g.createLinearGradient(0,Z(7.5),0,Z(13.3)); aus.addColorStop(0,'rgba(0,0,0,0)'); aus.addColorStop(1,'rgba(0,0,0,1)'); g.fillStyle=aus; g.fillRect(0,Z(7.5),1024,768-Z(7.5)); g.globalCompositeOperation='source-over';
    /* helle Lichtflecken und winzige Blütenblätter */
    for(let i=0;i<26;i++){ const x=zufall()*1024, y=zufall()*700, r=30+zufall()*60, v=g.createRadialGradient(x,y,0,x,y,r); v.addColorStop(0,'rgba(255,250,190,.22)'); v.addColorStop(1,'rgba(255,250,190,0)'); g.fillStyle=v; g.fillRect(x-r,y-r,r*2,r*2); }
    for(let i=0;i<520;i++){ g.fillStyle=['rgba(255,255,255,.75)','rgba(248,150,190,.75)','rgba(255,224,90,.75)'][i%3]; g.beginPath(); g.ellipse(zufall()*1020,zufall()*764,2+(i%3),1.5+(i%2),i,0,7); g.fill(); }
  });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(B,T),new THREE.MeshLambertMaterial({map:w,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.006; m.receiveShadow=true; sc.add(m);
}

/* ---------- Ausgang: die Dornenhecke mit Rosen ---------- */
function rosentor(k){
  const sc=k.scene;
  /* feste Hecke links und rechts: Blätterkugeln, Rosen und Dornen als Instanzen */
  const blatt=[], rosen=[], herz=[], dorn=[];
  const nah=x=>Math.max(0,1-Math.max(0,Math.abs(x-EX)-3.3)/2.6);
  for(let x=-24;x<=24.01;x+=.52){ if(Math.abs(x-EX)<2.95) continue;
    const h=1.75+Math.sin(x*1.3)*.18+Math.sin(x*.47)*.15+nah(x)*1.5;
    for(let y=.3;y<h;y+=.46) for(let r=0;r<2;r++){ const gr=.4+zufall()*.14; blatt.push([x+(zufall()-.5)*.25+(r?.2:0),y+(zufall()-.5)*.15,-11.95-r*.65+(zufall()-.5)*.2,gr,gr*.85,gr*.8,HECKE[Math.floor(zufall()*4)],zufall()*6]); }
    blatt.push([x,h,-12.25,.42,.36,.5,HECKE[2],0]);
  }
  /* Bogen und Pfeiler rund um das Tor */
  for(let i=0;i<=30;i++){ const a=i/30*Math.PI, x=EX+Math.cos(a)*2.85, y=2.25+Math.sin(a)*2.75; for(let r=0;r<2;r++){ const gr=.5+(i%3)*.05-r*.06; blatt.push([x+(r?Math.cos(a)*.32:0),y+(r?Math.sin(a)*.3:0),-11.85-r*.5,gr,gr,gr*.85,HECKE[(i+r)%4],i]); } }
  [-1,1].forEach(v=>{ for(let y=.3;y<2.3;y+=.4) for(let j=0;j<2;j++){ blatt.push([EX+v*(2.85+j*.42),y,-11.75-j*.35,.5,.42,.48,HECKE[(j+Math.floor(y*3))%4],y]); } });
  const setzRose=(x,y,z,r,i)=>{ rosen.push([x,y,z,r,r,r*.6,ROSEN[i%4],0]); herz.push([x+r*.12,y+r*.08,z+r*.5,r*.45,r*.45,r*.35,ROSEN[(i+2)%4],0]); };
  for(let i=0;i<200;i++){ const x=-23+zufall()*46; if(Math.abs(x-EX)<3.5) continue; const h=1.75+Math.sin(x*1.3)*.18+Math.sin(x*.47)*.15+nah(x)*1.5; setzRose(x,.4+zufall()*(h-.35),-11.52+(zufall()-.5)*.12,.1+zufall()*.07,i); }
  for(let i=0;i<=16;i++){ const a=i/16*Math.PI; setzRose(EX+Math.cos(a)*(2.75+(i%2)*.35),2.25+Math.sin(a)*(2.65+(i%2)*.35),-11.3,.2+(i%3)*.03,i); }
  [-1,1].forEach(v=>[.6,1.35,1.9].forEach((y,i)=>setzRose(EX+v*(2.85+(i%2)*.4),y,-11.22,.17,i+(v>0?1:0))));
  for(let i=0;i<150;i++){ const x=-22+zufall()*44; if(Math.abs(x-EX)<3.2) continue; dorn.push([x,.35+zufall()*1.4,-11.5,.04,.22,.04,0x7a5a34,0,1.2,(zufall()-.5)*2]); }
  MW.viele(sc,KLEIN(),blatt);
  MW.viele(sc,KLEIN(),rosen); MW.viele(sc,KLEIN(),herz); MW.viele(sc,GEO.cone,dorn);
  k.kasten(0,-12.55,36,2.3);
  [-1,1].forEach(v=>k.kreis(EX+v*3,-11.5,.65));
  /* zwei Torflügel aus Dornenranken, außen verankert: beim Öffnen ziehen sie sich zur Seite zurück */
  const BR=2.45;
  const fluegel=[-1,1].map(v=>{
    const f=gruppe(sc,EX+v*BR,0,ZF), r=-v; /* r: Richtung zur Mitte */
    const oben=ab=>2.2+Math.sqrt(Math.max(0,BR*BR-(BR-ab)*(BR-ab)));
    for(let ab=.2;ab<BR;ab+=.37){ const h=oben(ab)-.15; for(let y=.28;y<h;y+=.4){ const gr=.29+zufall()*.08; ball(f,gr,HECKE[Math.floor(zufall()*3)],r*(ab+(zufall()-.5)*.1),y+(zufall()-.5)*.12,-.25+(zufall()-.5)*.16,1,.92,.75); } }
    /* knorrige Ranken mit Dornen */
    [[.35,.9,0],[1.55,-.55,1],[2.55,.65,0],[3.4,-.4,1]].forEach(([y,sch,n])=>{ let a=[r*.05,y,.04];
      for(let j=1;j<=5;j++){ const ab=j*BR/5-.04, b=[r*ab,Math.min(oben(ab)-.2,y+sch*j/5+(j%2?.18:-.12)),.05+(j%2)*.05]; strich(f,a,b,.065,n?0x6a4a2a:0x84603a);
        const d=kegel(f,.045,.22,0xb89468,(a[0]+b[0])/2,(a[1]+b[1])/2+.11,.12); d.rotation.z=j%2?.6:-.6; a=b; } });
    [[.5,1.0],[1.25,.55],[1.85,1.55],[.8,2.7],[1.7,3.35],[2.15,2.5],[.35,1.9],[2.05,.7],[1.2,4.0],[2.2,4.25]].forEach(([ab,y],i)=>rose(f,r*ab,y,.12,.19+(i%3)*.03,ROSEN[(i+(v>0?1:0))%4]));
    leicht(f); verschmelze(f); return f; });
  /* großes Zahlenschloss in der Mitte */
  const schloss=gruppe(sc,EX,2.05,ZF+.42);
  platte(schloss,herzForm(.86),.1,0x4a2a18,0,.14,-.2);
  const z=MW.zahlenschloss(schloss,0,0,.06); z.scale.setScalar(1.35);
  [-1,1].forEach(v=>strich(schloss,[v*.6,.1,-.1],[v*1.6,.45,-.2],.055,MW.METALL));
  verschmelze(schloss);
  const tuer=ausgang(k,{ steh:[EX-1.3,-9.5], durch:[EX,-16.5], treffer:{x:EX,y:2.4,z:ZF+.2,b:5.2,h:4.8,t:1.1}, name:'Rosenhecke', einfach:'Rosen-Hecke', schildOben:[EX,5.65,-10.7], glanz:[EX+.65,2.15,ZF+1.1],
    blick:{ pitch:.36, zoom:.85 }, losNach:1.5, warte:.4,
    bewege:auf=>{ fluegel.forEach((f,i)=>{ f.scale.x=1-auf*.84; }); const s=Math.max(0,1-auf*2.2); schloss.visible=s>.02; schloss.scale.setScalar(Math.max(.02,s)); schloss.position.y=2.05-(1-s)*1.2; } });
  hinterDerHecke(k);
  return tuer;
}
function hinterDerHecke(k){
  const sc=k.scene, weg=gruppe(sc,0,0,0);
  /* schließt bei z = -T/2 nahtlos an den Weg der Lichtung an (Maßstab wie dort: 1024 Pixel je B Einheiten) */
  const HB=14, HL=21.5, M=1024/B;
  const t=bild(Math.round(HB*M),Math.round(HL*M),(g,bw,bh)=>{ const X=x=>(x-EX+HB/2)/HB*bw, Z=z=>(z+T/2+HL)/HL*bh;
    wegSpur(g,X,Z,[[EX-.6,-33],[EX-1.2,-29],[EX+.4,-25],[EX+1.6,-21],[EX,-17],[EX,-15],[EX,-13.5],[EX,-11]]); });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(HB,HL),new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(EX,.006,-T/2-HL/2); m.receiveShadow=true; sc.add(m);
  for(let i=0;i<22;i++){ const v=i%2?1:-1, z=-13.8-i*.8, x=EX+v*(2+(i%3)*.25)+(z<-18&&z>-24?.9:0); ball(weg,.3,i%4<2?0x5ea83c:0x7cc050,x,.15,z,1,.75,1); ball(weg,.13,BLUETEN[i%6],x,.42,z,1,.7,1); }
  /* Hügel mit Märchenschloss */
  const S=gruppe(sc,EX-.8,0,-37);
  ball(S,1,0x9ad486,0,-.2,0,9,1.7,4.5);
  const turm=(x,z,r,h,dach)=>{ rohr(S,r,r*1.08,h,0xf0e4f4,x,1.1+h/2,z,12); kegel(S,r*1.4,r*2.4,dach,x,1.1+h+r*1.15,z); strich(S,[x,1.1+h+r*2.2,z],[x,1.1+h+r*2.2+.7,z],.04,0x8a6a2a); box(S,.5,.28,.04,0xffc830,x+.27,1.1+h+r*2.2+.55,z); box(S,r*.45,r*.7,.05,0x6a4a9a,x,1.1+h*.7,z+r*1.02); };
  box(S,4.4,2,1.6,0xf8eefa,0,2.1,0); for(let i=0;i<7;i++) box(S,.35,.35,1.62,0xf8eefa,-2+i*.66,3.25,0);
  box(S,.9,1.2,.05,0x8a4a2a,0,1.7,.82); ball(S,.45,0x8a4a2a,0,2.3,.82,1,1,.06);
  turm(-2.4,.2,.62,2.9,0xe47aa4); turm(2.4,.2,.62,2.9,0x7a9ae4); turm(-.9,-.7,.5,3.6,0x7a9ae4); turm(.95,-.6,.55,4.1,0xe47aa4); turm(-4,.6,.45,1.7,0xa47ad4); turm(4,.6,.45,1.7,0xa47ad4);
  ohneSchatten(weg); ohneSchatten(S); leicht(weg); leicht(S); verschmelze(weg); verschmelze(S);
  schein(sc,'rgba(255,238,180,.6)',EX,1.8,-19,6);
}

/* ---------- Blütenwald ringsum (Instanzen), Hügel, Regenbogen, Wolken ---------- */
function ringsum(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  const toepfe=[0,1,2].map(()=>({ stamm:[], krone:[], tupf:[] }));
  const C=new THREE.Color(), D=new THREE.Color(0xd8e4f4);
  const misch=(f,a)=>{ C.set(f); C.lerp(D,a); return C.getHex(); };
  const KRONEN=[0xf6a8c8,0x7cc058,0xffd0e0,0x62ac4a,0xc8aaf0,0x94d064,0xfff0f4,0x58a456];
  for(let gz=-60; gz<44; gz+=3.9) for(let gx=-60; gx<61; gx+=3.9){
    const x=gx+(zufall()-.5)*2.6, z=gz+(zufall()-.5)*2.6;
    if(Math.abs(x)<20.8 && z>-15.8 && z<14.5) continue;
    if(Math.abs(x)<25 && z>=14 && z<38) continue;
    if(Math.abs(x-EX)<5.5+Math.max(0,-z-24)*.35 && z<-9) continue;
    const t=toepfe[(z>-15.8 && x<-20 && x>-34)?1:(z>-15.8 && x>20 && x<34)?2:0];
    const fern=Math.max(0,Math.min(.55,(Math.hypot(x*.8,z)-22)/55)), h=(z>14?2.8:z<-14&&z>-24?3.2:4.2)+zufall()*2.4, f=KRONEN[Math.floor(zufall()*8)];
    t.stamm.push([x,h*.28,z,h*.05,h*.56,h*.05,misch(0x8a6040,fern),0]);
    [[0,.72,0,.27],[-.2,.6,.05,.19],[.2,.63,-.04,.2],[.02,.9,.02,.18]].forEach((e,i)=>t.krone.push([x+e[0]*h,h*e[1],z+e[2]*h,h*e[3],h*e[3]*.88,h*e[3],misch(i===3?KRONEN[(KRONEN.indexOf(f)+2)%8]:f,fern),zufall()*6]));
    for(let i=0;i<5;i++) t.tupf.push([x+(zufall()-.5)*h*.45,h*(.62+zufall()*.3),z+h*.24,.13,.13,.1,misch(BLUETEN[i%4],fern),0]);
  }
  const stammGeo=new THREE.CylinderGeometry(1,1.3,1,7), kronGeo=KLEIN(), tupfGeo=new THREE.OctahedronGeometry(1);
  [sc,links,rechts].forEach((par,i)=>{ const t=toepfe[i]; if(t.stamm.length) MW.viele(par,stammGeo,t.stamm); if(t.krone.length) MW.viele(par,kronGeo,t.krone); if(t.tupf.length) MW.viele(par,tupfGeo,t.tupf); });
  /* Büsche und Blütenbüschel rings um die Lichtung, vorn niedrig */
  const busch=[[],[],[]], bl=[[],[],[]], F=[0x58a83c,0x6ebc46,0x489434,0x8cc858];
  for(let i=0;i<330;i++){ const s=i%4; let x,z,t=0,r=.35+zufall()*.5;
    if(s===1){ x=-18.8-zufall()*5; z=-14+zufall()*30; t=1; }
    else if(s===2){ x=18.8+zufall()*5; z=-14+zufall()*30; t=2; }
    else { x=-32+zufall()*64; z=14.9+zufall()*20; r=.25+zufall()*.35; if(x<-19) t=1; else if(x>19) t=2; }
    busch[t].push([x,r*.35,z,r,r*.68,r*.9,F[i%4],i]); busch[t].push([x+r*.75,r*.24,z+r*.3,r*.6,r*.45,r*.6,F[(i+1)%4],i]);
    for(let j=0;j<3;j++) bl[t].push([x+(j-1)*r*.5,r*(.98-Math.abs(j-1)*.2),z+r*.35,.11,.09,.11,BLUETEN[(i+j)%6],0]); }
  [sc,links,rechts].forEach((par,i)=>{ if(busch[i].length){ MW.viele(par,kronGeo,busch[i]); MW.viele(par,tupfGeo,bl[i]); } });
  /* sanfte Hügel in der Ferne */
  const berge=gruppe(sc,0,0,0);
  [[-52,-62,30,9,0xaed4c0],[-18,-74,34,11,0xc0d8e4],[34,-70,30,9,0xb4d8cc],[66,-40,26,9,0xaed4c0],[-70,-18,24,8,0xaed4c0],[68,10,22,7,0xc0d8e4],[-68,24,22,7,0xaed4c0]].forEach(([x,z,r,h,f])=>ball(berge,1,f,x,-.4,z,r,h,r*.55));
  ohneSchatten(berge); verschmelze(berge);
  /* Regenbogen hinter dem Schloss */
  [0xf08a9a,0xffc07a,0xfff08a,0xa8e49a,0x94c8f4,0xc4a8ec].forEach((f,i)=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(15-i*.55,.28,6,48,Math.PI),basis(f,{transparent:true,opacity:.6,depthWrite:false})); m.position.set(EX-3,-1,-52); sc.add(m); });
  /* ziehende Wolken */
  [[-30,10,-48,1.3],[8,12,-58,1.6],[30,9,-40,1.1],[-8,14,-66,1.5]].forEach(([x,y,z,s],i)=>{ const w=gruppe(sc,x,y,z); const m=basis(i%2?0xfff0f6:0xffffff);
    [[0,0,0,2],[1.9,-.3,0,1.4],[-1.9,-.35,0,1.35],[.8,.8,-.3,1.3]].forEach(e=>ball(w,e[3],m,e[0],e[1],e[2],1.2,.65,.8)); w.scale.setScalar(s); ohneSchatten(w); leicht(w); verschmelze(w);
    k.anim.push(t=>{ w.position.x=((x+t*(.4+i*.1)+50)%100)-50; }); });
}

/* ---------- Märchenlicht: schwebende Glühwürmchen und Lichtschimmer ---------- */
function maerchenlicht(k){
  const sc=k.scene;
  const m=new THREE.SpriteMaterial({map:leuchtBild('rgba(255,240,150,.9)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  const punkt=basis(0xfffff0);
  [[-15,-9],[-10.5,-8.6],[-6,-4],[-1.5,-9],[2.5,-8],[12,-9.4],[16,-5],[7,-1],[-14,2],[-7.5,7.5],[1,3.5],[9,9],[15.5,1],[-1,11],[-15.5,9],[11.5,-7],[3.5,-6],[-8,.8]].forEach(([x,z],i)=>{
    const g=gruppe(sc,x,1,z); const s=new THREE.Sprite(m); s.scale.set(.5,.5,1); g.add(s); ball(g,.028,punkt,0,0,0).castShadow=false;
    k.anim.push(t=>{ g.position.set(x+Math.sin(t*.45+i*1.7)*.9,1.15+(i%4)*.35+Math.sin(t*.9+i)*.35,z+Math.cos(t*.37+i*2.3)*.8); const a=.24+Math.abs(Math.sin(t*1.6+i*1.3))*.24; s.scale.set(a,a,1); }); });
  [[-12,3.4,-12.5,5,'rgba(255,214,236,.35)'],[1,3.8,-13,6,'rgba(255,244,180,.35)'],[15,3.2,-12.5,5,'rgba(210,220,255,.35)']].forEach(([x,y,z,gr,f],i)=>{ const s=schein(sc,f,x,y,z,gr); k.anim.push(t=>{ s.material.opacity=.75+Math.sin(t*.6+i*2)*.25; }); });
}

/* ---------- Tiere und die kleine Fee ---------- */
function hase(k,weg,start){
  const g=gruppe(k.scene,weg[0][0],0,weg[0][1]); g.userData.lebendig=true; const r=gruppe(g,0,0,0), F=0xd8c0a0;
  ball(r,.28,F,0,.32,0,1.35,.95,.95); ball(r,.2,F,.36,.6,0); ball(r,.12,MW.WEISS,-.39,.39,0); ball(r,.13,MW.CREME,.2,.27,0,1,1,1.2);
  [-1,1].forEach(s=>{ ball(r,.07,F,.28,.93,s*.09,.7,3,.8); ball(r,.034,0xf0a8a8,.33,.93,s*.09,.4,3.9,.8); ball(r,.035,MW.SCHWARZ,.52,.66,s*.11); ball(r,.1,F,.24,.1,s*.15,1.4,.7,.8); ball(r,.17,F,-.14,.17,s*.2,1.3,.9,.7); });
  ball(r,.035,0xe8708a,.56,.58,0);
  leicht(r); verschmelze(r); laeufer(k,g,weg,1,start,7);
}
function reh(k,x,z,dreh,gr){
  const g=gruppe(k.scene,x,0,z), F=0xc0804a; g.rotation.y=dreh; g.scale.setScalar(gr);
  const r=gruppe(g,0,0,0);
  ball(r,.48,F,0,1.05,0,1.5,.85,.72); ball(r,.2,MW.CREME,-.7,1.12,0,.6,1,1); ball(r,.09,F,-.8,1.32,0,.8,1.3,.8);
  [[.48,.23],[.48,-.23],[-.48,.23],[-.48,-.23]].forEach(p=>{ strich(r,[p[0],.95,p[1]],[p[0]+.03,.06,p[1]],.065,F); ball(r,.078,MW.SCHWARZ,p[0]+.05,.055,p[1],1.1,.7,1); });
  [[-.35,.22],[-.05,.31],[.28,.25],[-.2,.08]].forEach(([a,b])=>[-1,1].forEach(s=>ball(r,.045,MW.CREME,a,1.2+b*.4,s*(.33-b*.12))));
  leicht(r); verschmelze(r);
  const hals=gruppe(g,.56,1.2,0); hals.userData.lebendig=true; const h=gruppe(hals,0,0,0);
  strich(h,[0,0,0],[.34,.6,0],.14,F); ball(h,.21,F,.44,.72,0,1.15,.95,.9); ball(h,.11,MW.CREME,.66,.65,0,1.4,.8,.85); ball(h,.052,MW.SCHWARZ,.81,.67,0);
  [-1,1].forEach(s=>{ const o=kegel(h,.095,.34,F,.36,1.0,s*.18); o.rotation.x=s*.55; ball(h,.04,MW.SCHWARZ,.57,.8,s*.15); });
  leicht(h); verschmelze(h);
  k.anim.push(t=>{ const u=Math.max(0,Math.min(1,Math.sin(t*.45+x)*1.8)); hals.rotation.z=-u*1.55; });
}
function fee(k){
  const g=gruppe(k.scene,-4,2.8,-8); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  kegel(r,.22,.48,0xf48ac0,0,0,0); ball(r,.15,MW.HAUT,0,.38,0); ball(r,.16,0xf4c840,0,.43,-.04); ball(r,.08,0xf4c840,0,.57,-.03);
  [-1,1].forEach(s=>{ ball(r,.022,MW.SCHWARZ,s*.05,.39,.14); strich(r,[s*.07,.16,0],[s*.27,.04,.08],.025,MW.HAUT); strich(r,[s*.07,-.22,0],[s*.09,-.42,0],.028,MW.HAUT); });
  strich(r,[.27,.04,.08],[.42,.27,.14],.012,MW.GOLD); ball(r,.05,leuchtend(0xfff0a0,0x806010),.43,.29,.14);
  verschmelze(r);
  const fm=basis(0xd8f0ff,{transparent:true,opacity:.75,depthWrite:false});
  const fl=[-1,1].map(s=>{ const f=gruppe(g,0,.14,-.12); ball(f,.24,fm,s*.27,.14,0,1,.8,.08); ball(f,.15,fm,s*.2,-.13,0,1,.85,.08); return f; });
  schein(g,'rgba(255,220,250,.55)',0,.15,0,1.5);
  k.anim.push(t=>{ const w=t*.33; g.position.set(-3+Math.sin(w)*7.5,2.7+Math.sin(t*1.7)*.3,-8+Math.sin(w*2)*1.4); g.rotation.y=Math.cos(w)*.6; const a=Math.sin(t*16)*.55; fl[0].rotation.y=a; fl[1].rotation.y=-a; });
}
function froschteich(k,x,z){
  const sc=k.scene, g=gruppe(sc,x,0,z);
  walze(g,1.55,.05,leuchtend(0x58b8e4,0x103848),0,.03,0);
  ring(g,1.15,.015,0xa8e4f8,0,.062,0).rotation.x=Math.PI/2; ring(g,.5,.012,0xa8e4f8,-.4,.063,.35).rotation.x=Math.PI/2;
  for(let i=0;i<20;i++){ const a=i/20*6.283; ball(g,.2+(i%3)*.05,i%2?0xc8c0b4:0xaaa296,Math.cos(a)*1.62,.07,Math.sin(a)*1.62,1.15,.6,1); }
  [[-.75,-.35,.34],[.6,.55,.28],[.2,-.7,.24]].forEach(([a,b,r])=>{ walze(g,r,.025,0x3f8a34,a,.07,b); ball(g,r*.34,0xffc4dc,a+r*.4,.13,b-r*.3,1,.75,1); ball(g,r*.12,MW.GELB,a+r*.4,.2,b-r*.3); });
  [[-1.2,-1.0],[-.9,-1.25],[-1.45,-.7],[1.35,-.85]].forEach(([a,b],i)=>{ strich(g,[a,0,b],[a+.05,1+(i%2)*.3,b],.025,0x5a9a34); walze(g,.065,.28,0x7a4a24,a+.05,1.05+(i%2)*.3,b); });
  walze(g,.42,.03,0x4a9a38,.15,.075,.15);
  leicht(g); verschmelze(g);
  /* Frosch mit kleiner Krone */
  const f=gruppe(sc,x+.15,.1,z+.15); f.userData.lebendig=true; f.rotation.y=.5; const r=gruppe(f,0,0,0), G=0x58c040;
  ball(r,.27,G,0,.2,0,1.05,.8,1); ball(r,.2,0xd8f08a,0,.17,.12,1,.75,.8);
  [-1,1].forEach(s=>{ ball(r,.1,G,s*.13,.42,.08); ball(r,.07,MW.WEISS,s*.13,.44,.15); ball(r,.037,MW.SCHWARZ,s*.13,.44,.215); ball(r,.14,G,s*.25,.1,-.05,1,.65,1.3); ball(r,.07,G,s*.19,.04,.24,1.3,.45,1.5); });
  const m=ring(r,.11,.014,0x1e5a20,0,.27,.255,Math.PI); m.rotation.z=Math.PI;
  walze(r,.1,.06,MW.GOLD,0,.45,-.04); for(let i=0;i<5;i++) kegel(r,.032,.11,MW.GOLD,Math.cos(i*1.257)*.08,.53,-.04+Math.sin(i*1.257)*.08);
  leicht(r); verschmelze(r);
  k.anim.push(t=>{ f.position.y=.1+Math.max(0,Math.sin(t*1.4)-.8)*2.2; f.rotation.y=.5+Math.sin(t*.35)*.5; });
  k.kreis(x,z,1.75);
}
function tiere(k){
  hase(k,[[-8,1.6],[-5.2,2.6],[-6,5],[-9.2,3.6]],0);
  hase(k,[[8.2,9.8],[11.4,9.2],[12.4,10.5],[9,10.9]],4);
  reh(k,-7.6,-9.4,-.25,1.1); k.kreis(-7.6,-9.4,.95);
  reh(k,15.2,8.2,3.6,.82); k.kreis(15.2,8.2,.75);
  reh(k,EX-2.6,-17.4,.35,1);
  fee(k);
  [[-6,1.4,-4,0xff9a2a],[5.5,1.7,-6.4,0x5aa8f0],[-12,1.5,9.6,MW.GELB],[14,1.5,-.8,0xf06ab0],[2.5,1.9,3,0xa878e8],[10,2.4,-9,0xff7a5a]].forEach(([x,y,z,f],i)=>MW.falter(k,x,y,z,f,i*1.7,1.3));
}

/* ---------- Ausstattung der Lichtung ---------- */
function bluetenbaum(k,x,z,h,farbe,farbe2){
  const g=gruppe(k.scene,0,0,0), b=gruppe(g,x,0,z);
  rohr(b,h*.05,h*.085,h*.58,0x8a6040,0,h*.29,0,10); [-1,1].forEach(s=>strich(b,[0,h*.4,0],[s*h*.2,h*.62,s*h*.05],h*.028,0x8a6040));
  [[0,.8,0,.24,0],[-.2,.67,.04,.17,1],[.21,.69,-.03,.18,0],[.04,.66,.17,.16,1],[-.05,.95,-.04,.14,1]].forEach(e=>ball(b,h*e[3],e[4]?farbe2:farbe,h*e[0],h*e[1],h*e[2],1,.86,1));
  for(let i=0;i<22;i++){ const a=zufall()*6.283, u=zufall()*1.8-.5, r=h*.25*Math.cos(u*.8); ball(b,.1,i%3?0xffffff:0xffe070,Math.cos(a)*r,h*.76+Math.sin(u)*h*.2,Math.sin(a)*r,1,.7,1); }
  leicht(g); verschmelze(g); k.verdecker(g,x,z,h*.22); k.kreis(x,z,.55);
}
function riesenblumen(g,k,x,z,farbe,art){
  [[0,0,1.5],[.42,.2,1.05],[-.36,.26,.8]].forEach(([a,b,h],i)=>{ const X=x+a, Z=z+b;
    strich(g,[X,0,Z],[X+a*.15,h,Z],.05,0x4a9436); ball(g,.26,0x62b042,X+.18,h*.3,Z+.05,1.3,.22,.6); ball(g,.22,0x62b042,X-.16,h*.18,Z+.05,1.3,.22,.6);
    const tx=X+a*.15;
    if(art){ /* Glockenblumen */ [[0,0],[.2,-.28],[-.2,-.5]].forEach(([c,d])=>{ strich(g,[tx,h+d,Z],[tx+c,h+d+.04,Z+.08],.018,0x4a9436); kegel(g,.14,.27,farbe,tx+c,h+d-.09,Z+.08); ball(g,.04,MW.GELB,tx+c,h+d-.25,Z+.08); }); }
    else { /* Tulpen */ ball(g,.2,farbe,tx,h+.1,Z,1,1.15,1); [-1,0,1].forEach(c=>kegel(g,.085,.25,farbe,tx+c*.12,h+.32,Z+(c?0:.1))); } });
  k.kreis(x,z,.7);
}
function blumenlaterne(g,k,x,z,farbe){
  strich(g,[x,0,z],[x,1.35,z],.05,0x4a8434); strich(g,[x,1.35,z],[x+.3,1.5,z],.04,0x4a8434);
  ball(g,.2,leuchtend(farbe,0x6a5a20),x+.34,1.32,z,1,1.1,1); kegel(g,.22,.16,0x4a8434,x+.34,1.57,z); ball(g,.2,0x62b042,x-.15,.25,z,1.3,.25,.7);
  schein(k.scene,'rgba(255,236,150,.5)',x+.34,1.3,z,1.1); k.kreis(x,z,.25);
}
function ausstattung(k){
  const sc=k.scene;
  [[-16.6,-9.8,5.2,0xf6a8c8,0xffd0e0],[-16.8,-4.6,4.4,0x7cc058,0x94d064],[-16.7,11,4.2,0xc8aaf0,0xe0ccff],[16.8,-10,5,0xc8aaf0,0xe0ccff],[16.8,-2.4,4.6,0xf6a8c8,0xffd0e0],[17,11.6,4,0x7cc058,0x94d064],[-1.8,-10.3,4.6,0xfff0f4,0xffd0e0],[16.6,6,4,0xfff0f4,0xffd0e0]].forEach(a=>bluetenbaum(k,a[0],a[1],a[2],a[3],a[4]));
  const r=gruppe(sc,0,0,0);
  [[-14.7,-10.2,0xf2557c,0],[1.6,-10.4,0x7a8ae8,1],[12.4,-10.4,0xffc22a,0],[-16.7,2.8,0x9a6ae0,1],[16.9,1.6,0xff7a3a,0],[-16.6,7.8,0xff9ac0,0],[-10.6,12.2,0x5a9ae8,1],[10.4,12.3,0xf2557c,0],[16.6,-6.2,0x7a8ae8,1],[-12.4,-10.3,0xffc22a,1]].forEach(a=>riesenblumen(r,k,a[0],a[1],a[2],a[3]));
  [[3.6,-8.4,0xfff2b0],[-.4,-3.8,0xffd0e8],[3.6,3.4,0xfff2b0],[-1.2,11.4,0xd0e8ff],[11.3,-9.2,0xffd0e8]].forEach(a=>blumenlaterne(r,k,a[0],a[1],a[2]));
  leicht(r); verschmelze(r);
  /* grüne Büsche und kleine Steine (alle fest) */
  const g=gruppe(sc,0,0,0);
  [[-17.1,-7.2,.55],[-17.1,5.4,.5],[17.1,-4.4,.5],[17.1,8.8,.5],[-10.4,-10.6,.55],[-4.6,-10.6,.5],[.2,-10.7,.45],[-13.4,12.4,.45],[13.6,12.4,.45],[17,-8,.5],[-6,12.6,.4],[5.8,12.6,.4]].forEach(([x,z,s],i)=>{ MW.busch(g,x,z,s,[0x5aa83c,0x4c9838,0x72bc48][i%3]); k.kreis(x,z,s*1.3); });
  [[-6.8,-1.8,.24],[7.8,4.2,.22],[-9.8,9.8,.28],[12.6,-.6,.22],[3.2,11.4,.2],[-14.8,-3.4,.26]].forEach(([x,z,s])=>{ MW.stein(g,x,z,s,false); k.kreis(x,z,s*1.25); });
  verschmelze(g);
  /* unzählige Blumen und Gras (flach, ohne Hindernis) */
  const frei=(x,z)=>!gegenstaende.some(d=>Math.hypot(d.x-x,d.z-z)<1.9) && Math.hypot(x+15.2,z+.4)>1.9 && z>-11.2;
  MW.wiesenschmuck(sc,-17.8,17.8,-11.2,13.3,520,0,frei);
  MW.wiesenschmuck(sc,-26,26,14,26,300,0);
  const stiele=[], blatt=[], mitte=[];
  const setze=(x,z,h,f,r)=>{ stiele.push([x,h/2,z,.018,h,.018,0x3f8a30]); for(let j=0;j<5;j++){ const a=j*1.257+x; blatt.push([x+Math.cos(a)*r*.75,h,z+Math.sin(a)*r*.75,r*.7,r*.35,r*.7,f,-a]); } mitte.push([x,h+r*.25,z,r*.45,r*.4,r*.45,f===0xffd23a?0xe07a28:0xffd23a,0]); };
  /* Blumeninseln */
  for(let i=0;i<86;i++){ const vorn=i>=60, cx=vorn?-24+zufall()*48:-17.2+zufall()*34.4, cz=vorn?14+zufall()*10:-10.8+zufall()*23.6, f=BLUETEN[i%6];
    const abseits=vorn||Math.abs(cx-1.4)>1.8;
    for(let j=0;j<(abseits?7:2);j++){ const x=cx+(zufall()-.5)*1.7, z=cz+(zufall()-.5)*1.4; if(!vorn && !frei(x,z)) continue; setze(x,z,.14+zufall()*.2,j%6===5?0xffffff:f,.075+zufall()*.025); } }
  MW.viele(sc,GEO.box,stiele); MW.viele(sc,new THREE.OctahedronGeometry(1,0),blatt).castShadow=false; MW.viele(sc,new THREE.OctahedronGeometry(1,0),mitte);
}

/* ---------- Gegenstände ---------- */
/* 1 Wegweiser mit Herz (ohne Schrift) */
function wegweiser(g){
  walze(g,.14,2.9,0x84582e,0,1.45,-.14); ball(g,.2,MW.GOLD,0,3.02,-.14);
  platte(g,umriss([[-1.25,-.34],[.8,-.34],[1.3,0],[.8,.34],[-1.25,.34]]),.14,0xf0d090,.02,2.4,-.06);
  platte(g,umriss([[1.25,-.3],[-.8,-.3],[-1.28,0],[-.8,.3],[1.25,.3]]),.14,0xe4bc7c,-.02,1.6,-.06);
  platte(g,herzForm(.27),.08,0xe0284e,-.55,2.4,.08); ball(g,.055,0xffb0c0,-.66,2.5,.17,1.2,.8,.4);
  rose(g,.55,1.6,.12,.17,0xf2557c); [-1,1].forEach(s=>ball(g,.12,0x4f9a3a,.55+s*.24,1.55,.1,1.4,.6,.35));
  [[.05,2.5,1.0],[.15,2.3,.8],[-.75,1.7,.8],[-.65,1.5,.65]].forEach(([x,y,w])=>box(g,w,.045,.02,0x9a7038,x,y,.095));
  [[.36,.12],[-.34,.18],[.04,-.45]].forEach(([x,z],i)=>ball(g,.2-i*.02,MW.STEIN,x,.09,z,1.1,.7,1));
  blume(g,-.25,0,.42,.1,0xf582ac); blume(g,.3,0,.38,.085,0xffffff); blume(g,.55,0,.05,.1,0xb694ee);
  leicht(g);
}
/* 2 Märchenbuch auf dem Baumstumpf */
function buchstumpf(g,k){
  rohr(g,.84,.98,.85,0x8a6238,0,.425,0,20,true);
  for(let i=0;i<14;i++){ const a=i/14*6.283; strich(g,[Math.cos(a)*.98,.05,Math.sin(a)*.98],[Math.cos(a)*.86,.82,Math.sin(a)*.86],.045,i%2?MW.RINDE2:MW.RINDE); }
  [0,1.5,2.7,4,5.3].forEach(a=>strich(g,[Math.cos(a)*.7,.4,Math.sin(a)*.7],[Math.cos(a)*1.32,.05,Math.sin(a)*1.32],.14,MW.RINDE));
  walze(g,.86,.04,0xe0b878,0,.85,0); [.6,.76].forEach(r=>ring(g,r,.018,0xa8783c,0,.875,0).rotation.x=Math.PI/2);
  /* aufgeschlagenes Buch, leicht zum Betrachter geneigt */
  const b=gruppe(g,0,1.12,.02); b.rotation.x=.42;
  const seite=(links)=>bild(256,320,c=>{ c.fillStyle='#fff8e2'; c.fillRect(0,0,256,320); c.strokeStyle='#d8a838'; c.lineWidth=6; c.strokeRect(12,12,232,296); c.strokeStyle='#8a7458'; c.lineWidth=7; c.lineCap='round';
    const zeile=(y,x1,x2)=>{ c.beginPath(); c.moveTo(x1,y); for(let x=x1;x<x2;x+=22) c.quadraticCurveTo(x+11,y-6,x+22,y); c.stroke(); };
    if(links){ c.fillStyle='#a0d4f4'; c.fillRect(34,34,188,140); c.fillStyle='#62b050'; c.beginPath(); c.ellipse(128,180,110,45,0,Math.PI,0); c.fill(); c.fillStyle='#e4d0f0'; c.fillRect(100,92,56,60); c.fillRect(72,108,26,44); c.fillRect(158,108,26,44); c.fillStyle='#e0608c'; [[128,92,34,42],[85,108,19,30],[171,108,19,30]].forEach(([x,y,w,h])=>{ c.beginPath(); c.moveTo(x-w,y); c.lineTo(x,y-h); c.lineTo(x+w,y); c.fill(); }); [212,244,276].forEach(y=>zeile(y,38,200)); }
    else { c.fillStyle='#c83058'; c.fillRect(36,38,46,56); [56,82].forEach(y=>zeile(y,98,200)); [122,154,186,218,250].forEach(y=>zeile(y,38,200)); zeile(282,38,140); } });
  [-1,1].forEach(v=>{ const h=gruppe(b,0,0,0); h.rotation.z=v*.16;
    box(h,.86,.07,1.12,0x7a3a98,v*.43,-.06,0); box(h,.8,.1,1.02,0xfff0cc,v*.41,.02,0);
    const t=MW.tafel(h,seite(v<0),.76,.98,v*.41,.076,0); t.rotation.x=-Math.PI/2;
    [-.5,.5].forEach(z=>ball(h,.05,MW.GOLD,v*.83,-.03,z)); });
  walze(b,.045,1.14,0x7a3a98,0,-.07,0).rotation.x=Math.PI/2;
  box(b,.09,.025,.5,0xe0284e,.04,.1,.45); box(g,.09,.3,.025,0xe0284e,.04,.78,.99);
  ball(g,.28,MW.MOOS,-.82,.16,.5,1.2,.65,1); blume(g,.95,0,.55,.1,0xffffff); blume(g,-1.05,0,.2,.09,0xf582ac);
  /* Märchenglitzern über den Seiten */
  const gl=gruppe(g,0,1.4,0); gl.userData.lebendig=true; const gm=basis(0xffe46a);
  const P=[0,1,2,3,4].map(i=>ball(gl,.035,gm,0,0,0));
  k.anim.push(t=>P.forEach((p,i)=>{ const u=(t*.22+i*.2)%1, a=i*2.4+t*.5; p.position.set(Math.cos(a)*(.25+u*.35),u*.7,Math.sin(a)*(.2+u*.2)); p.scale.setScalar(.04*(1-u)+.008); }));
  leicht(g);
}
/* 3 Wunschbrunnen */
function brunnen(g,k){
  rohr(g,1.12,1.18,.82,0x8e8a94,0,.41,0,24,true);
  for(let r=0;r<3;r++) for(let i=0;i<16;i++){ const a=(i+r*.5)/16*6.283, s=box(g,.4,.23,.2,[0xc4c0cc,0xaeaab8,0xd4ccd4][(i+r)%3],Math.sin(a)*1.16,.15+r*.27,Math.cos(a)*1.16); s.rotation.y=a; }
  ring(g,1.12,.14,0xdcd6e0,0,.88,0).rotation.x=Math.PI/2;
  walze(g,1.04,.04,leuchtend(0x48b4ec,0x104060),0,.72,0); ring(g,.55,.018,0xc4f0ff,0,.745,0).rotation.x=Math.PI/2; [[-.35,.4],[.45,.2],[.1,-.45]].forEach(([x,z])=>walze(g,.09,.03,MW.GOLD,x,.75,z));
  [-1,1].forEach(v=>box(g,.18,1.9,.18,0x8a5a30,v*1.15,1.65,0));
  walze(g,.09,2.4,0xa87442,0,1.95,0).rotation.z=Math.PI/2; strich(g,[1.2,1.95,0],[1.42,1.95,0],.04,MW.METALL2); strich(g,[1.42,1.95,0],[1.42,1.7,.2],.035,MW.METALL2); ball(g,.07,MW.HOLZ3,1.42,1.68,.24);
  const dach=new THREE.Mesh(new THREE.ConeGeometry(1.75,1.05,8),mat(0xd8588c)); dach.position.set(0,3.08,0); dach.castShadow=true; g.add(dach);
  ring(g,1.62,.07,0xf8a8c8,0,2.6,0).rotation.x=Math.PI/2; ball(g,.13,MW.GOLD,0,3.68,0);
  const e=gruppe(g,0,1.95,.04); e.userData.lebendig=true; strich(e,[0,0,0],[0,-.46,0],.02,0xe0c890);
  rohr(e,.24,.18,.32,0xb87c40,0,-.74,0,14); [-.65,-.84].forEach(y=>ring(e,y<-.7?.2:.23,.02,MW.METALL2,0,y,0).rotation.x=Math.PI/2); ring(e,.23,.018,MW.METALL2,0,-.58,0,Math.PI);
  k.anim.push(t=>{ e.rotation.z=Math.sin(t*1.3)*.09; });
  const gm=basis(0xfff4a8), P=[0,1,2,3].map(i=>{ const p=gruppe(g,0,1,0); p.userData.lebendig=true; ball(p,.03,gm,0,0,0); return p; });
  k.anim.push(t=>P.forEach((p,i)=>{ const u=(t*.3+i*.25)%1; p.position.set(Math.cos(i*2.1)*.55,.8+u*.6,.3+Math.sin(i*2.1)*.35); p.scale.setScalar(1-u*.8); }));
  blume(g,-1.45,0,.45,.1,0xffd23a); blume(g,1.4,0,.55,.1,0xf582ac);
  leicht(g);
}
/* 4 Rosenbusch: runde Kuppel mit großen Rosen in weißer Einfassung */
function rosenbusch(g){
  [[0,.8,0,.85],[-.65,.65,.1,.6],[.68,.66,0,.6],[0,1.35,-.05,.6],[0,.55,.6,.55],[-.1,.6,-.6,.6]].forEach(([x,y,z,r],i)=>ball(g,r,i%2?0x58a848:0x449040,x,y,z));
  for(let i=0;i<70;i++){ const a=zufall()*6.283, h=zufall(), r=1.25*Math.sqrt(1-h*h*.75), b=ball(g,.13,i%2?0x6cb84c:0x37803a,Math.cos(a)*r,.25+h*1.65,Math.sin(a)*r*.9,1.3,.35,.85); b.rotation.set(.5,i*1.7,i%2?.4:-.4); }
  const o=V(0,.75,0), vorn=V(0,0,1);
  [[0,.2],[.9,.55],[-.9,.5],[.35,1.0],[-.45,1.05],[1.55,.25],[-1.6,.2],[0,1.5],[2.4,.6],[-2.3,.65],[3.14,.4],[1.3,1.1],[-1.5,1.15],[.15,-.12]].forEach(([a,h],i)=>{
    const d=V(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h)), q=gruppe(g,o.x+d.x*1.25,o.y+d.y*1.18,o.z+d.z*1.18); q.quaternion.setFromUnitVectors(vorn,d.clone().normalize());
    /* Blüte aus fünf Blättern und eingerollter Mitte, Schatten nur wenig dunkler */
    const f=[0xff6a98,0xfff2f4,0xff9ab8][i%3], ton=[0xf25c8a,0xf8dfe6,0xf88aaa][i%3], r=.27-(i%3)*.02;
    for(let j=0;j<5;j++){ const w=j*1.257+i; ball(q,r*.62,f,Math.cos(w)*r*.5,Math.sin(w)*r*.5,(j%2)*r*.08,1,1,.45); }
    ball(q,r*.5,ton,0,0,r*.28,1,1,.6); ball(q,r*.3,f,r*.07,r*.05,r*.52,1,.85,.7); ring(q,r*.36,r*.055,ton,-r*.02,0,r*.55,Math.PI*1.1).rotation.z=i*1.9; });
  for(let i=0;i<20;i++){ const a=i/20*6.283; box(g,.09,.45,.09,0xfaf6ee,Math.sin(a)*1.55,.22,Math.cos(a)*1.55); kegel(g,.075,.12,0xfaf6ee,Math.sin(a)*1.55,.5,Math.cos(a)*1.55); }
  ring(g,1.55,.035,0xfaf6ee,0,.3,0).rotation.x=Math.PI/2;
  leicht(g);
}
/* 5 Pilzring: bunte Pilze im Kreis */
function pilzring(g,k){
  const boden=new THREE.Mesh(new THREE.CircleGeometry(1.55,32),mat(0xa6dc6c)); boden.rotation.x=-Math.PI/2; boden.position.y=.025; boden.receiveShadow=true; g.add(boden);
  const F=[0xd82c2c,0xd84c94,0xe88a28,0x9a5ac8];
  for(let i=0;i<9;i++){ const a=i/9*6.283+.2, gr=[1.55,1.1,1.35,.95][i%4], x=Math.sin(a)*1.3, z=Math.cos(a)*1.3, f=F[i%4];
    MW.pilz(g,x,0,z,gr,f);
    if(f!==0xc8362a) [[0,.54,0],[.17,.47,.08],[-.15,.48,.1],[.02,.47,-.18],[.1,.46,.19]].forEach(p=>ball(g,.04*gr,MW.WEISS,x+p[0]*gr,p[1]*gr,z+p[2]*gr,1,.55,1)); }
  [[.4,.2],[-.45,-.15],[0,-.5],[-.2,.5]].forEach(([x,z],i)=>blume(g,x,0,z,.06,i%2?0xffffff:0xffd23a));
  const gm=basis(0xfff8c0), P=[0,1,2,3,4,5].map(i=>{ const p=gruppe(g,0,.5,0); p.userData.lebendig=true; ball(p,.035,gm,0,0,0); return p; });
  k.anim.push(t=>P.forEach((p,i)=>{ const a=t*.7+i*1.047; p.position.set(Math.cos(a)*.65,.55+Math.sin(t*2+i)*.22,Math.sin(a)*.65); }));
  leicht(g);
}
/* 6 Feen-Briefkasten: klassischer Kasten mit rundem Deckel und großem Einwurfschlitz */
function briefkasten(g,k){
  walze(g,.12,1.4,0x8a6238,0,.7,0); walze(g,.26,.1,0x6a4220,0,.05,0);
  const P=0xf06aa8;
  box(g,1.1,.76,.7,P,0,1.76,0); walze(g,.55,.7,P,0,2.14,0).rotation.x=Math.PI/2;
  ring(g,.55,.05,MW.GOLD,0,2.14,.35,Math.PI); [-.55,.55].forEach(x=>box(g,.09,.76,.05,MW.GOLD,x,1.76,.35)); box(g,1.19,.09,.05,MW.GOLD,0,1.38,.35);
  /* Einwurfschlitz mit Rahmen und kleiner Klappe */
  box(g,.9,.26,.04,MW.GOLD,0,2.1,.37); box(g,.76,.13,.04,0x2a0a1e,0,2.09,.39); box(g,.86,.07,.14,MW.GOLD,0,2.25,.42).rotation.x=.35;
  /* der Brief schaut aus dem Schlitz heraus */
  const b=gruppe(g,.06,2.09,.41); b.rotation.set(-.55,0,-.12);
  box(b,.58,.44,.03,0xfffcf4,0,-.21,0); [-1,1].forEach(v=>strich(b,[v*.28,-.42,.022],[0,-.22,.022],.011,0xb89878)); platte(b,herzForm(.085),.02,0xd81c44,0,-.22,.025);
  platte(g,herzForm(.15),.05,MW.GOLD,0,2.42,.35);
  strich(g,[.62,1.75,0],[.68,2.75,0],.035,MW.GOLD); platte(g,umriss([[0,-.16],[.42,0],[0,.16]]),.05,0xffd23a,.7,2.6,-.02);
  const fm=basis(0xdcf2ff,{transparent:true,opacity:.78,depthWrite:false});
  const fl=[-1,1].map(s=>{ const f=gruppe(g,s*.56,1.85,-.14); f.userData.lebendig=true; ball(f,.32,fm,s*.34,.22,0,1.1,.75,.07); ball(f,.2,fm,s*.25,-.18,0,1.1,.8,.07); return f; });
  k.anim.push(t=>{ const a=Math.max(0,Math.sin(t*.9))*Math.sin(t*9)*.4; fl[0].rotation.y=a; fl[1].rotation.y=-a; });
  blume(g,-.35,0,.3,.11,0xb694ee); blume(g,.32,0,.34,.095,0xffffff); blume(g,.05,0,-.4,.1,0xf582ac);
  leicht(g);
}
/* ein Schmetterling: weit = 0 sitzt mit hochgestellten Flügeln, sonst flattert er umher */
function schmetterling(g,k,x,y,z,farbe,phase,weit){
  const s=gruppe(g,x,y,z); s.userData.lebendig=true; s.scale.setScalar(weit?.85:.9); s.rotation.y=weit?0:1.1;
  walze(s,.025,.28,MW.SCHWARZ,0,0,0).rotation.x=Math.PI/2;
  [-1,1].forEach(v=>{ strich(s,[0,0,.12],[v*.08,.13,.23],.008,MW.SCHWARZ); ball(s,.02,MW.SCHWARZ,v*.08,.13,.23); });
  const fl=[-1,1].map(v=>{ const f=gruppe(s,0,.01,0); ball(f,.18,farbe,v*.18,0,.08,1.1,.07,.85); ball(f,.12,farbe,v*.12,0,-.12,1,.07,.95); ball(f,.05,MW.WEISS,v*.26,0,.1,1,.35,1); verschmelze(f); return f; });
  k.anim.push(t=>{ const a=weit?.15+Math.abs(Math.sin(t*9+phase)):1.15+Math.sin(t*1.8+phase)*.25; fl[0].rotation.z=-a; fl[1].rotation.z=a;
    if(weit){ s.position.set(x+Math.sin(t*.7+phase)*weit,y+Math.sin(t*1.8+phase)*.22,z+Math.cos(t*1.1+phase)*weit*.4); s.rotation.y=Math.sin(t*.7+phase)*1.2; } });
}
/* 7 Schmetterlingsbank */
function bank(g,k){
  const H=0x58b4c4, D=0x2e7a8a;
  [-1.15,1.15].forEach(x=>{ box(g,.17,.62,.17,D,x,.31,.3); box(g,.17,1.5,.17,D,x,.75,-.35); box(g,.19,.1,.82,D,x,.95,0); box(g,.12,.34,.12,D,x,.77,.32); ball(g,.13,MW.GOLD,x,1.56,-.35); });
  [-.2,.06,.32].forEach(z=>box(g,2.6,.11,.23,H,0,.65,z));
  box(g,2.6,.2,.1,H,0,1.02,-.3); box(g,2.6,.2,.1,H,0,1.38,-.3);
  /* geschnitzte Schmetterlingsflügel in der Lehne */
  [-1,1].forEach(v=>{ ball(g,.34,0xf8a0c8,v*.36,1.75,-.32,1.15,.9,.16); ball(g,.23,0xffd23a,v*.28,1.38,-.24,1.1,.95,.16); ball(g,.12,MW.WEISS,v*.44,1.8,-.26,1,1,.3); strich(g,[0,1.95,-.28],[v*.2,2.25,-.28],.018,MW.SCHWARZ); ball(g,.045,MW.SCHWARZ,v*.2,2.25,-.28); });
  walze(g,.07,.85,0x6a3a8a,0,1.6,-.24);
  schmetterling(g,k,-.8,.82,.18,0xf08a24,.3);
  schmetterling(g,k,1.1,1.62,-.28,0x3a8ae0,2.1);
  schmetterling(g,k,-1.1,2.1,.15,0x9a4ac8,1,.4);
  schmetterling(g,k,.75,2.4,0,MW.GELB,3.3,.5);
  blume(g,-1.45,0,.2,.11,0xf582ac); blume(g,1.45,0,.25,.1,0xffffff);
  leicht(g);
}
/* 8 Blumenschild: Bild-Tafel mit drei großen Blumen */
function blumenschild(g){
  [-.95,.95].forEach(x=>{ walze(g,.1,2.1,0x8a6238,x,1.05,-.08); ball(g,.15,MW.GOLD,x,2.18,-.08); });
  box(g,2.35,1.35,.14,0x9a6a3a,0,1.45,0);
  const t=bild(512,288,c=>{ c.fillStyle='#fff6e4'; c.fillRect(0,0,512,288); c.lineCap='round';
    [[96,112,'#f066a0'],[256,128,'#f4b820'],[416,112,'#4a98e8']].forEach(([x,y,f])=>{ c.strokeStyle='#3f9038'; c.lineWidth=12; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+16,y+70,x,266); c.stroke(); c.fillStyle='#58ac44'; [-1,1].forEach(s=>{ c.beginPath(); c.ellipse(x+s*28,218-s*10,30,12,-s*.5,0,7); c.fill(); });
      c.fillStyle=f; for(let i=0;i<6;i++){ c.beginPath(); c.ellipse(x+Math.cos(i*1.047)*40,y+Math.sin(i*1.047)*40,29,29,0,0,7); c.fill(); } c.fillStyle='#fff0a0'; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.fillStyle='#c87818'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }); });
  MW.tafel(g,t,2.1,1.12,0,1.45,.08);
  [[0,2.12,2.45,.14],[0,.78,2.45,.14]].forEach(([x,y,w,h])=>box(g,w,h,.22,0x6a4220,x,y,.02));
  [-1.14,1.14].forEach(x=>box(g,.14,1.4,.22,0x6a4220,x,1.45,.02));
  strich(g,[-1.15,2.2,.08],[0,2.5,.08],.035,0x3f8a34); strich(g,[0,2.5,.08],[1.15,2.2,.08],.035,0x3f8a34);
  [[-.75,2.31],[-.38,2.41],[0,2.5],[.38,2.41],[.75,2.31]].forEach(([x,y],i)=>{ const f=[0xf582ac,0xffffff,0xb694ee][i%3]; for(let j=0;j<5;j++) ball(g,.08,f,x+Math.cos(j*1.257)*.09,y+Math.sin(j*1.257)*.09,.12,1,1,.5); ball(g,.05,MW.GELB,x,y,.17); });
  [-.65,0,.65].forEach((x,i)=>{ rohr(g,.2,.14,.28,0xd0704a,x,.14,.32,12); ball(g,.17,0x58ac44,x,.32,.32,1,.6,1); [-.09,.09,0].forEach((a,j)=>ball(g,.075,[0xf582ac,0xffd23a,0x7ec4ff][(i+j)%3],x+a,.42+(j===2?.08:0),.36)); });
  leicht(g);
}
/* 9 Picknickkorb auf karierter Decke */
function picknick(g){
  const t=bild(256,256,c=>{ c.fillStyle='#fff6ea'; c.fillRect(0,0,256,256); c.fillStyle='rgba(222,48,66,.55)'; for(let i=0;i<8;i+=2){ c.fillRect(i*32,0,32,256); c.fillRect(0,i*32,256,32); } });
  const d=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.1),new THREE.MeshLambertMaterial({map:t})); d.rotation.x=-Math.PI/2; d.position.y=.03; d.receiveShadow=true; g.add(d);
  const b=gruppe(g,-.25,0,-.1), F=0xc88a44, F2=0x9a6228;
  box(b,1.3,.66,.86,F,0,.38,0);
  for(let i=0;i<4;i++) box(b,1.34,.055,.9,F2,0,.13+i*.16,0);
  for(let i=0;i<7;i++) [-1,1].forEach(v=>box(b,.055,.66,.03,i%2?F2:0xe0a860,-.54+i*.18,.38,v*.455));
  box(b,1.42,.11,.98,0xe0a860,0,.73,0); box(b,1.2,.04,.76,0xfffaf0,0,.79,0);
  ring(b,.66,.065,F2,0,.74,0,Math.PI).scale.y=1.25;
  /* aufgeklappter Deckel und Tuch */
  const kl=gruppe(b,0,.8,-.47); kl.rotation.x=-1.15; box(kl,1.34,.07,.48,F,0,0,.24); box(kl,1.34,.09,.07,F2,0,0,.46);
  const tu=box(b,.5,.34,.03,0xe0384a,-.38,.62,.5); tu.rotation.x=-.1; [-.14,.04].forEach(x=>box(b,.06,.32,.035,0xfffaf0,-.38+x,.62,.505).rotation.x=-.1);
  strich(b,[-.45,.75,-.1],[.02,1.18,-.2],.13,0xe8b060); ball(b,.135,0xe8b060,.02,1.18,-.2); [.3,.55,.8].forEach(u=>ball(b,.07,0xc88434,-.45+u*.47,.78+u*.43,-.01-u*.1,1.4,.5,.6));
  [[.18,.9,.14],[.45,.88,-.05],[.35,.92,.25]].forEach(([x,y,z])=>{ ball(b,.17,0xd8282c,x,y,z); strich(b,[x,y+.14,z],[x+.04,y+.25,z],.015,MW.HOLZ3); ball(b,.065,0x4f9a3a,x+.1,y+.2,z,1.4,.35,.8); });
  walze(g,.15,.5,0x8ad0e8,.9,.29,-.35); kegel(g,.15,.2,0x8ad0e8,.9,.63,-.35); walze(g,.065,.14,0xe0384a,.9,.76,-.35); box(g,.22,.18,.02,0xfffaf0,.9,.3,-.19);
  [[.75,.45],[1.0,.2]].forEach(([x,z])=>{ walze(g,.11,.2,0xffd23a,x,.14,z); ring(g,.07,.02,0xffd23a,x+.13,.14,z); });
  walze(g,.28,.03,0x7ec4ff,-.65,.055,.65); [[-.72,.62],[-.56,.72],[-.58,.55]].forEach(([x,z])=>ball(g,.085,0xe84a6a,x,.13,z,1,1.1,1));
  leicht(g);
}
/* 10 Spinnennetz mit Tautropfen und freundlicher Spinne */
function spinnennetz(g,k){
  /* dunkles Laub dahinter, damit das Netz gut zu sehen ist */
  [[-.75,.8,.65],[0,1.25,.82],[.8,.85,.68],[-.55,1.85,.55],[.55,1.9,.55],[0,.45,.6],[0,2.25,.45]].forEach(([x,y,r],i)=>ball(g,r,i%2?0x2c6a34:0x1f5a2c,x,y,-.62,1.1,1,.6));
  [-1,1].forEach(v=>{ strich(g,[v*1.45,0,0],[v*1.35,1.4,0],.13,0x8a5a30); strich(g,[v*1.35,1.4,0],[v*1.45,2.85,0],.1,0x8a5a30); strich(g,[v*1.37,1.9,0],[v*1.75,2.45,0],.055,0x8a5a30); strich(g,[v*1.42,2.55,0],[v*.95,3.0,0],.05,0x8a5a30);
    [[1.75,2.5],[.95,3.05],[1.45,2.9]].forEach(([x,y])=>ball(g,.14,0x72bc48,v*x,y,0,1.3,.7,.6)); });
  const W=leuchtend(0xffffff,0x909aa4), M=[0,1.65], N=10;
  const ecke=(i,u)=>{ const a=i/N*6.283+.31; return [M[0]+Math.cos(a)*1.2*u,M[1]+Math.sin(a)*1.1*u,.14]; };
  for(let i=0;i<N;i++){ strich(g,[M[0],M[1],.14],ecke(i,1),.014,W); strich(g,ecke(i,1),ecke(i+1,1),.016,W);
    [.22,.4,.58,.77].forEach(u=>strich(g,ecke(i,u),ecke(i+1,u),.01,W)); }
  [[-1,2.45],[1,2.45],[-1,.75],[1,.75]].forEach(([v,y])=>strich(g,[v*.95,y>1?2.35:.95,.14],[v*1.4,y>1?2.75:.45,0],.014,W));
  const tau=leuchtend(0x9ae4ff,0x2a7aa8);
  for(let i=0;i<30;i++){ const p=ecke(i*3,[.4,.58,.77,1][i%4]); ball(g,.04+(i%3)*.012,tau,p[0],p[1]-.03,.17); }
  [[-.55,2.15],[.75,1.5],[-.8,1.2]].forEach(([x,y],i)=>{ const s=schein(g,'rgba(255,255,255,.95)',x,y,.24,.3); k.anim.push(t=>{ const a=.08+Math.max(0,Math.sin(t*2+i*2.1))*.3; s.scale.set(a,a,1); }); });
  /* Spinne mit großen Augen, wippt am Faden */
  const s=gruppe(g,.45,1.15,.34); s.userData.lebendig=true; const r=gruppe(s,0,0,0), F=0x8a5ac0;
  strich(r,[0,.2,-.05],[0,.62,-.18],.01,W);
  ball(r,.22,F,0,0,0,1,.95,.85); ball(r,.17,0xa878d8,0,.2,-.08);
  [-1,1].forEach(v=>{ ball(r,.085,MW.WEISS,v*.085,.07,.17); ball(r,.043,MW.SCHWARZ,v*.08,.065,.245); ball(r,.015,MW.WEISS,v*.065,.085,.285); ball(r,.04,0xf090b0,v*.15,-.07,.17,1,.65,.4);
    [[.14,.2,.4,.33],[.05,.06,.46,.08],[-.05,-.08,.46,-.18],[-.12,-.19,.36,-.38]].forEach(([y0,y1,x,y2])=>{ strich(r,[v*.16,y0,0],[v*.34,y1+.08,.04],.022,0x5a3a88); strich(r,[v*.34,y1+.08,.04],[v*x,y2,.06],.019,0x5a3a88); ball(r,.028,0x5a3a88,v*x,y2,.06); }); });
  const m=ring(r,.065,.011,MW.SCHWARZ,0,-.06,.19,Math.PI); m.rotation.z=Math.PI;
  leicht(r); verschmelze(r);
  k.anim.push(t=>{ s.position.y=1.15+Math.sin(t*1.5)*.09; s.rotation.z=Math.sin(t*.9)*.12; });
  blume(g,-1.0,0,.4,.11,0xffffff); blume(g,.95,0,.45,.09,0xf582ac);
  leicht(g);
}

const verstecke=[[-14.4,-8.8],[-10,-6],[-5.8,-4.6],[-.8,-8.6],[2.8,-6.4],[13.8,-2.8],[15,-4.6],[7.6,-5.4],[14.8,.4],[11,8.6],[7.8,11],[2.8,8.8],[-6.4,9.8],[-11.8,10.2],[-15.2,3.2],[-10.8,1],[-3.4,-2.2],[3.8,-2.6],[-12.2,-3.8],[9.6,2.2]];
const gegenstaende=[
  { x:-3.6, z:-6.6, steh:[-3.2,-4.8], kasten:[2.7,.6], treffer:[2.7,3.2,.8], baue:wegweiser },
  { x:-8.8, z:-2.2, steh:[-8,-.3], r:1.2, treffer:[2.4,2,2], baue:buchstumpf },
  { x:10.8, z:-3.6, steh:[9.4,-1.5], r:1.45, treffer:[3.2,3.7,2.6], baue:brunnen },
  { x:-13.2, z:6, steh:[-11,6.7], r:1.65, treffer:[3.2,2.3,3], baue:rosenbusch },
  { x:-2.8, z:6.4, steh:[-2.4,8.9], r:1.6, treffer:[3.3,1.2,3.3], baue:pilzring },
  { x:-12.6, z:-7, dreh:.25, steh:[-11.8,-5.2], r:.65, treffer:[1.8,2.85,1.1], baue:briefkasten },
  { x:5.2, z:6.8, dreh:-.12, steh:[4.9,8.9], kasten:[2.9,1.2], treffer:[3,2.4,1.2], baue:bank },
  { x:13, z:3.8, dreh:-.2, steh:[12.2,5.8], kasten:[2.6,1.1], treffer:[2.6,2.6,.9], baue:blumenschild },
  { x:5.8, z:.8, dreh:-.15, steh:[4.8,2.9], kasten:[2.6,2], treffer:[2.7,1.4,2.1], baue:picknick },
  { x:14, z:-7.4, dreh:-.2, steh:[12.6,-5.5], kasten:[3,1.8], treffer:[3.4,3,1.4], baue:spinnennetz }
];

function baue(k){
  grund(k);
  const tuer=rosentor(k);
  ringsum(k);
  ausstattung(k);
  froschteich(k,-15,-.6);
  tiere(k);
  maerchenlicht(k);
  return { tuer, start:[1.4,-.8] };
}
return { titel:'Die Waldlichtung', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Raum 2: Das Hexenhaus. Gemütliche Bretterstube in warmem grünem Licht, mit Zuckerguss-Borte, Butzenfenstern, Spinnrad,
   Kürbissen, Pilzen, freundlicher Kräuterhexe, Rabe und hüpfenden Fröschen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Backofen) und 10 (Bett mit Flickendecke) sind neu.
   Ausgang: die Pfefferkuchen-Tür in der Rückwand links, sie schwingt nach draußen auf, dahinter liegt der Märchenwald. */
RAEUME3D.maerchenwald[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, RINDE, RINDE2, MOOS, MOOS2, LAUB, LAUB2, LAUB3, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN } = MW;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-5;                      /* Mitte der Pfefferkuchen-Tür */
const KUCHEN=0xb86e2c, KUCHEN2=0xa25c20, KUCHEN3=0x74400f, ROSA=0xf07a9a, LILA=0x7a4a9a, GRUEN=0x4f8a4a, ZIEGEL=0xb4563a, ZIEGEL2=0x93402a, KUPFER=0x3c3c48;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };

/* Deko-Kugeln mit weniger Dreiecken, dann zusammenfassen */
let KUGEL_DEKO=null;
function sparsam(g){ const k=KUGEL_DEKO||(KUGEL_DEKO=new THREE.SphereGeometry(1,10,7)); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); verschmelze(g); return g; }

/* ---------- Bilder ---------- */
/* Blick durch ein Fenster in den Märchenwald */
function fensterBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#9fd8e8'); v.addColorStop(1,'#e4f6c0'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='#fff4b0'; g.beginPath(); g.arc(188,62,24,0,7); g.fill();
    g.fillStyle='#5a9a4a'; [[30,170,60],[100,185,50],[175,170,62],[235,185,55]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#3a7a38'; [[60,200,42],[150,210,48],[220,215,38]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#74b04a'; g.fillRect(0,218,256,38);
    [[50,232],[128,240],[206,228]].forEach(([x,y])=>{ g.fillStyle='#fbf0d8'; g.fillRect(x-4,y,8,14); g.fillStyle='#d83a2a'; g.beginPath(); g.arc(x,y+2,15,Math.PI,0); g.fill(); }); });
}
/* Blick durch die offene Tür: sonniger Märchenwald mit Weg */
function waldBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#7ac8e8'); v.addColorStop(1,'#fff0b0'); g.fillStyle=v; g.fillRect(0,0,512,384);
    const l=g.createRadialGradient(256,230,8,256,230,170); l.addColorStop(0,'rgba(255,250,210,1)'); l.addColorStop(1,'rgba(255,230,140,0)'); g.fillStyle=l; g.fillRect(0,60,512,324);
    const baum=(x,y,r,f)=>{ g.fillStyle='#5a3a1c'; g.fillRect(x-r*.16,y,r*.32,150); g.fillStyle=f; [[0,0,1],[-.7,.35,.7],[.7,.35,.7]].forEach(([a,b,c])=>{ g.beginPath(); g.arc(x+a*r,y+b*r,r*c,0,7); g.fill(); }); };
    [[40,170,60],[120,200,46],[175,225,32],[340,225,34],[400,195,48],[480,165,62]].forEach(([x,y,r],i)=>baum(x,y,r,i%2?'#4c8c3c':'#62a448'));
    g.fillStyle='#6cae42'; g.fillRect(0,292,512,92);
    g.fillStyle='#ecd498'; g.beginPath(); g.moveTo(246,292); g.lineTo(266,292); g.lineTo(345,384); g.lineTo(167,384); g.fill();
    [[70,340],[130,318],[390,322],[450,350]].forEach(([x,y])=>{ g.fillStyle='#fbf0d8'; g.fillRect(x-6,y,12,22); g.fillStyle='#d83a2a'; g.beginPath(); g.arc(x,y+3,22,Math.PI,0); g.fill(); g.fillStyle='#fff'; [[-10,-8],[4,-13],[12,-5]].forEach(([a,b])=>{ g.beginPath(); g.arc(x+a,y+b,3,0,7); g.fill(); }); }); });
}
/* Tafel: grüne Kreidetafel mit Zauberzeichen (Kringel, Mond, Blatt, Trank) */
function spruchBild(){
  return bild(512,352,(g)=>{ g.fillStyle='#274a38'; g.fillRect(0,0,512,352); g.strokeStyle='rgba(255,255,255,.9)'; g.lineWidth=7; g.lineCap='round';
    for(let r=0;r<4;r++){ const y=62+r*62, ende=r<2?470:300; g.beginPath(); g.moveTo(42,y); for(let x=42;x<ende;x+=46) g.bezierCurveTo(x+8,y-30,x+38,y+28,x+46,y); g.stroke(); }
    g.strokeStyle='#ffe070'; g.beginPath(); g.arc(380,232,34,.6,5.2); g.stroke(); g.beginPath(); g.arc(398,222,27,1.2,4.5); g.stroke();
    g.strokeStyle='#a8f0a0'; g.beginPath(); g.moveTo(440,320); g.quadraticCurveTo(490,265,452,225); g.quadraticCurveTo(414,270,440,320); g.moveTo(440,320); g.lineTo(450,248); g.stroke();
    g.fillStyle='rgba(255,255,255,.75)'; [[330,290],[348,312],[305,308],[470,190],[322,196]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,5,0,7); g.fill(); }); });
}
/* Rezeptbuch: zwei Seiten mit Pilz, Kräuterzweig und Zeilen */
function rezeptBild(){
  return bild(384,256,(g)=>{ g.fillStyle='#fdf4d8'; g.fillRect(0,0,384,256);
    const v=g.createLinearGradient(160,0,224,0); v.addColorStop(0,'rgba(120,90,40,0)'); v.addColorStop(.5,'rgba(120,90,40,.55)'); v.addColorStop(1,'rgba(120,90,40,0)'); g.fillStyle=v; g.fillRect(160,0,64,256);
    g.fillStyle='#f4e6c0'; g.fillRect(88,66,18,42); g.fillStyle='#d83a2a'; g.beginPath(); g.arc(97,72,44,Math.PI,0); g.fill(); g.fillStyle='#fff'; [[75,52],[100,40],[122,60]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,6,0,7); g.fill(); });
    g.strokeStyle='#6a5438'; g.lineWidth=5; for(let i=0;i<4;i++){ const y=135+i*28; g.beginPath(); g.moveTo(24,y); for(let x=24;x<165;x+=14) g.lineTo(x+7,y+(x%28?3:-3)); g.stroke(); }
    for(let i=0;i<4;i++){ const y=34+i*28; g.beginPath(); g.moveTo(218,y); for(let x=218;x<355;x+=14) g.lineTo(x+7,y+(x%28?3:-3)); g.stroke(); }
    g.strokeStyle='#3a6a28'; g.beginPath(); g.moveTo(290,240); g.lineTo(290,150); g.stroke(); g.fillStyle='#5a9a40'; [[268,215],[312,200],[270,180],[310,165],[290,148]].forEach(([x,y])=>{ g.beginPath(); g.ellipse(x,y,22,10,x<290?.6:x>290?-.6:1.57,0,7); g.fill(); }); });
}
/* Flickendecke: bunte Stoffquadrate mit Stichen */
function flickenBild(){
  return bild(512,512,(g)=>{ const F=['#c8362a','#f0b830','#3a7a9a','#5a9a4a','#e87a9a','#7a4a9a','#e07a28','#f4ecd6'];
    for(let i=0;i<5;i++) for(let j=0;j<5;j++){ const x=i*102.4, y=j*102.4, f=F[(i*3+j*5+i*j)%F.length]; g.fillStyle=f; g.fillRect(x,y,103,103); g.fillStyle='rgba(255,255,255,.45)';
      if((i+j)%3===0) for(let a=0;a<3;a++) for(let b=0;b<3;b++){ g.beginPath(); g.arc(x+22+a*30,y+22+b*30,6,0,7); g.fill(); } else if((i+j)%3===1) for(let a=0;a<4;a++) g.fillRect(x+12+a*24,y+4,8,95);
      g.strokeStyle='#4a2a14'; g.lineWidth=4; g.setLineDash([9,7]); g.strokeRect(x+5,y+5,92,92); g.setLineDash([]); } });
}

/* ---------- Ausgang: die Pfefferkuchen-Tür ---------- */
function baueTuer(k,sc,hinten){
  const aus=new THREE.Mesh(new THREE.PlaneGeometry(11,6.4),basis(0xffffff,{map:waldBild()})); aus.position.set(AX,3.2,HINTEN-4.4); hinten.add(aus);
  const wiese=hell(box(hinten,9,.04,4.4,0x6aa844,AX,-.012,HINTEN-2.2)); wiese.receiveShadow=true;
  const d=gruppe(hinten,0,0,0);
  box(d,1.9,.03,3.9,0xe4c88c,AX+.2,.015,HINTEN-2.1);
  MW.laubbaum(d,AX-3.6,HINTEN-2.6,3.6); MW.tanne(d,AX+2.9,HINTEN-2.2,3.2); MW.pilz(d,AX-1.3,0,HINTEN-1.6,1.3); MW.pilz(d,AX+1.5,0,HINTEN-3.0,1.6); MW.busch(d,AX+2.0,HINTEN-1.2,.45);
  /* Schmetterlingsbunte Lichtpunkte draußen */
  const gm=basis(0xfff48a), punkte=[0,1,2,3,4].map(i=>hell(ball(hinten,.05,gm,AX,1.5,HINTEN-2)));
  k.anim.push(t=>punkte.forEach((w,i)=>w.position.set(AX+Math.sin(t*.7+i*2.1)*1.2,1.2+i*.35+Math.sin(t*1.3+i)*.25,HINTEN-1.5-(i%3)*.7)));
  /* Rahmen: zwei Zuckerstangen und ein Pfefferkuchen-Giebel mit Zuckerguss */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{ for(let i=0;i<12;i++) walze(r,.24,.4,i%2?ROT:WEISS,s*1.72,.2+i*.39,.24); ball(r,.34,s<0?GRUEN:ROSA,s*1.72,4.95,.24); ring(r,.2,.05,WEISS,s*1.72,4.95,.54); box(r,.62,.2,.6,KUCHEN3,s*1.72,.1,.26); });
  box(r,3.3,.34,.42,KUCHEN2,0,4.6,.18);
  [-1,1].forEach(s=>{ const dach=box(r,2.0,.34,.55,KUCHEN3,s*.8,5.27,.24); dach.rotation.z=-s*.42; for(let i=0;i<9;i++){ const x=s*(.1+i*.2), y=5.62-(.1+i*.2)*.45; ball(r,.14,WEISS,x,y,.5,1,.75,.8); } });
  for(let i=0;i<12;i++) ball(r,.1,WEISS,-1.4+i*.255,4.43-(i%2)*.06,.4,1,1.3,.7);
  flach(walze(r,.27,.12,ROT,0,5.02,.45)); ring(r,.19,.045,WEISS,0,5.02,.52); ball(r,.08,GELB,0,5.02,.53);
  box(r,3.1,.07,.8,STEIN,0,.025,.1);
  verschmelze(r);
  /* Türblatt: Drehpunkt links, schwingt nach draußen */
  const bl=lebt(hinten,AX-1.47,0,HINTEN+.06);
  box(bl,2.94,4.36,.18,KUCHEN,1.47,2.22,0);
  /* Zuckerguss-Rand in Wellen */
  for(let i=0;i<14;i++){ const y=.22+i*.31; [.17,2.77].forEach((x,n)=>ball(bl,.085,WEISS,x+Math.sin(i*1.6+n*3)*.05,y,.1,1,1.2,.6)); }
  for(let i=0;i<10;i++){ ball(bl,.085,WEISS,.3+i*.26,4.2+Math.sin(i*1.6)*.05,.1,1.2,1,.6); ball(bl,.085,WEISS,.3+i*.26,.24+Math.sin(i*1.6)*.05,.1,1.2,1,.6); }
  /* Bonbons */
  const F=[ROT,GRUEN,GELB,0x4a9ad8,ROSA,0x9a5ac8];
  [[.55,3.75],[2.39,3.75],[.55,2.85],[2.39,2.85],[.55,.7],[1.0,.7],[1.94,.7],[2.39,.7],[1.47,.7]].forEach((p,i)=>{ ball(bl,.17,F[i%6],p[0],p[1],.1,1,1,.65); ball(bl,.05,WEISS,p[0]-.05,p[1]+.05,.21); });
  /* Herzfenster mit Zuckerrand */
  const herz=(m,gr,z)=>{ [-1,1].forEach(s=>ball(bl,gr,m,1.47+s*gr*.75,3.42,z,1,1,.2)); const sp=kegel(bl,gr*1.55,gr*2,m,1.47,3.42-gr*1.18,z); sp.rotation.x=Math.PI; sp.scale.z=gr*.18; };
  herz(WEISS,.29,.085); herz(basis(0xffd870),.21,.14);
  box(bl,1.4,1.06,.07,KUCHEN3,1.47,1.74,.11);
  const schloss=MW.zahlenschloss(bl,1.47,1.62,.26); schloss.scale.setScalar(1.3);
  ball(bl,.14,ROT,2.52,1.75,.2); ring(bl,.17,.04,WEISS,2.52,1.75,.17);
  verschmelze(bl);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.3,HINTEN+.7,1.2);
  const licht=new THREE.PointLight(0xffc880,.25,9,1.5); licht.position.set(AX,3.4,HINTEN+1.6); sc.add(licht);
  k.kasten(AX,-13.1,4.1,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Pfefferkuchen-Tür', einfach:'Tür aus Pfefferkuchen', steh:[AX+.2,-11.1], durch:[AX+.3,-15.3],
    treffer:{x:AX,y:2.5,z:-12.95,b:3.7,h:5.0,t:.9}, schildOben:[AX,5.65,-12.4], glanz:[AX,2.3,-12.8],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)); bl.rotation.y=1.8*a*a*(3-2*a); glanz.visible=auf<.05; licht.intensity=.25+.9*auf; licht.position.z=HINTEN+1.6-3*auf; } });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,x,z,dreh,tex){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  const aus=new THREE.Mesh(new THREE.CircleGeometry(.98,28),basis(0xffffff,{map:tex})); aus.position.set(0,3.35,.04); g.add(aus);
  ring(g,1.03,.14,HELLHOLZ,0,3.35,.1); box(g,.08,1.96,.07,HELLHOLZ,0,3.35,.09); box(g,1.96,.08,.07,HELLHOLZ,0,3.35,.09);
  box(g,2.4,.34,.5,HOLZ2,0,2.0,.27);
  for(let i=0;i<7;i++){ const a=-.96+i*.32; ball(g,.19,i%2?LAUB:LAUB2,a,2.24,.32,1,.8,1); ball(g,.09,[ROSA,GELB,WEISS][i%3],a+.05,2.4,.45); }
}
function laterne(par,x,z,dreh){
  const g=gruppe(par,x,3.7,z); g.rotation.y=dreh||0;
  box(g,.3,.5,.08,EISEN,0,.35,.06); strich(g,[0,.45,.08],[0,.65,.55],.04,EISEN); strich(g,[0,.65,.55],[0,.44,.55],.025,EISEN);
  kegel(g,.34,.24,LILA,0,.36,.55); box(g,.34,.46,.34,basis(0xd8f890),0,0,.55); [-.18,.18].forEach(a=>[-.18,.18].forEach(c=>box(g,.05,.5,.05,EISEN,a,0,.55+c))); box(g,.46,.08,.46,EISEN,0,-.27,.55);
  schein(g,'rgba(200,255,130,.5)',0,0,.7,1.7);
}
/* Kette aus Äpfeln, Möhren oder Zwiebeln, hoch an der Wand */
function kette(par,x,z,dreh,art){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; let alt=null;
  for(let i=0;i<=8;i++){ const u=i/8, a=-1.6+u*3.2, y=5.45-Math.sin(u*Math.PI)*.45, p=[a,y,.18]; if(alt) strich(g,alt,p,.025,0xd8bc80); alt=p; if(i===0||i===8){ ball(g,.09,GOLD,a,y,.18); continue; }
    if(art===0){ ball(g,.17,i%2?ROT:0xe8a030,a,y-.22,.2,1,.95,1); ball(g,.05,LAUB,a+.06,y-.04,.22,1.5,.5,1); }
    else if(art===1){ const m=kegel(g,.11,.5,ORANGE,a,y-.34,.2); m.rotation.x=Math.PI; [-1,0,1].forEach(s=>strich(g,[a,y-.1,.2],[a+s*.1,y+.08,.2],.02,LAUB2)); }
    else { ball(g,.17,i%2?0xf0e0c0:0xc87850,a,y-.24,.2,1,.9,1); kegel(g,.05,.15,0xd8c890,a,y-.06,.2); } }
}
/* Zuckerguss-Borte oben an einer Wand: weiße Bögen und Bonbons */
function borte(par,x,z,dreh,laenge){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  const n=Math.round(laenge/.62), W=[], F=[ROSA,GELB,0x7ac8e8,0x9ad86a];
  box(g,laenge,.22,.1,KUCHEN2,0,6.12,.08);
  for(let i=0;i<n;i++){ const a=-laenge/2+(i+.5)*laenge/n; W.push([a,6.01,.12,.3,.17,.09,WEISS]); W.push([a+.31,6.17,.17,.07,.07,.06,F[i%4]]); }
  MW.viele(g,GEO.sph,W);
}
/* Küchenbord mit Holztellern und bunten Tellern (keine Gläser, keine Kannen) */
function tellerbord(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.6,.12,.45,HELLHOLZ,0,3.2,.25); [-1.05,1.05].forEach(a=>strich(g,[a,2.7,.06],[a,3.15,.4],.05,HOLZ3));
  [-.82,0,.82].forEach((a,i)=>{ flach(walze(g,.37,.07,[0x4a8ab8,CREME,0x5a9a5a][i],a,3.63,.14)); flach(walze(g,.2,.09,[CREME,ROSA,CREME][i],a,3.63,.14)); });
  [-.9,-.45,0,.45,.9].forEach((a,i)=>{ strich(g,[a,3.12,.45],[a,2.78,.45],.02,METALL); ball(g,.09,i%2?HOLZ:HELLHOLZ,a,2.7,.45,1,1.4,.5); });
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function kuerbis(par,x,y,z,r,f){
  const g=gruppe(par,x,y,z), c=f||ORANGE;
  [-.45,0,.45].forEach((a,i)=>ball(g,r,i===1?c:0xc8641c,a*r,r*.75,i===1?.05*r:0,.72,.8,i===1?1:.92));
  strich(g,[0,r*1.4,0],[r*.22,r*1.85,0],r*.12,LAUB3); ball(g,r*.34,LAUB,-r*.3,r*1.5,.05,1.2,.18,.8);
}
function kuerbisse(par,x,z){ kuerbis(par,x-.35,0,z-.1,.62); kuerbis(par,x+.5,0,z+.2,.42,0xe8a828); kuerbis(par,x-.2,0,z+.55,.28,0x9ab040); }
function topfpflanze(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.5,.36,.7,0xc06034,0,.35,0); flach(ring(g,.5,.06,0x964420,0,.7,0)); walze(g,.45,.05,0x4a2c14,0,.68,0);
  for(let i=0;i<9;i++){ const a=i*2.4, ra=i<5?.42:.2, y=i<5?1.1:1.55; strich(g,[0,.7,0],[Math.cos(a)*ra,y,Math.sin(a)*ra],.035,LAUB3); ball(g,.26,i%2?LAUB:LAUB2,Math.cos(a)*ra*1.15,y+.06,Math.sin(a)*ra*1.15,1.2,.6,1); }
  [[0,1.85,0],[.3,1.45,.35],[-.35,1.4,.25]].forEach((p,i)=>ball(g,.13,[ROSA,GELB,0xb08ae0][i],p[0],p[1],p[2]));
}
function pilzgruppe(par,x,z){ MW.pilz(par,x,0,z,1.35); MW.pilz(par,x+.45,0,z+.25,.85,0xc88a40); MW.pilz(par,x-.4,0,z+.3,.65); }
function pilzhocker(par,x,z,f){
  rohr(par,.22,.3,.55,CREME,x,.28,z,12); ball(par,.52,f,x,.62,z,1,.42,1); walze(par,.47,.05,0xf0e0c0,x,.55,z);
  [[0,0],[.28,.12],[-.24,.18],[.05,-.3]].forEach(p=>ball(par,.08,WEISS,x+p[0],.81-Math.hypot(p[0],p[1])*.2,z+p[1],1,.4,1));
}
function holzstapel(par,x,z){
  let n=0; [[4,.25],[3,.68],[2,1.11]].forEach(([zahl,y])=>{ for(let i=0;i<zahl;i++){ const a=x+(i-(zahl-1)/2)*.48; n++; flach(walze(par,.25,1.0,n%2?RINDE:RINDE2,a,y,z)); flach(walze(par,.19,.04,0xe8c088,a,y,z+.51)); flach(walze(par,.09,.05,0xc89658,a,y,z+.515)); } });
}
function kiste(par,x,z,dreh,inhalt){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,1.6,.1,1.1,HOLZ2,0,.06,0); [-.5,.5].forEach(c=>[.25,.55].forEach(y=>box(g,1.62,.22,.08,HELLHOLZ,0,y,c))); [-.77,.77].forEach(a=>[.25,.55].forEach(y=>box(g,.08,.22,1.02,HOLZ,a,y,0)));
  [-.77,.77].forEach(a=>[-.5,.5].forEach(c=>box(g,.12,.74,.12,HOLZ2,a,.38,c))); box(g,1.4,.3,.9,HOLZ3,0,.3,0);
  for(let i=0;i<12;i++){ const a=-.52+(i%4)*.35, c=-.28+Math.floor(i/4)*.28, y=.58+((i%3)===0?.07:0);
    if(inhalt===0){ ball(g,.19,i%3?ROT:0x9ab838,a,y,c); strich(g,[a,y+.17,c],[a+.04,y+.27,c],.015,HOLZ3); }
    else { rohr(g,.05,.07,.16,CREME,a,y,c,8); ball(g,.16,i%2?0xc88a40:0xa8602c,a,y+.1,c,1,.6,1); } }
}
/* Ohrensessel, Blick nach +z */
function sessel(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const F=0x4a7a4a, D=0x35603a;
  [-.75,.75].forEach(a=>[-.5,.55].forEach(c=>walze(g,.1,.35,HOLZ3,a,.18,c)));
  box(g,1.8,.55,1.5,D,0,.6,0); ball(g,.75,0xe8b050,0,.9,.1,1,.3,.85);
  box(g,1.6,1.7,.4,F,0,1.55,-.62); ball(g,.8,F,0,2.4,-.62,1,.55,.28);
  [-1,1].forEach(a=>{ box(g,.34,.6,1.4,F,a*.85,1.05,.02); flach(walze(g,.24,1.42,D,a*.88,1.38,.02)); ball(g,.3,F,a*.72,2.05,-.45,.55,1.4,1); });
  [[-.35,2.0],[.35,2.0],[0,1.6]].forEach(p=>ball(g,.07,GOLD,p[0],p[1],-.4));
}
function kommode(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.4,1.4,.95,0x5a7a3a,0,.8,0); box(g,2.55,.13,1.08,HELLHOLZ,0,1.57,0); box(g,2.5,.14,1.0,HOLZ3,0,.07,0);
  [.48,1.12].forEach(y=>[-.58,.58].forEach(a=>{ box(g,1.02,.52,.06,0x76964c,a,y,.5); ball(g,.08,GOLD,a,y,.57); }));
  /* Kerzen und Blumenvase obenauf */
  [[-.8,.55],[-.45,.35]].forEach(([a,h])=>{ walze(g,.14,.05,GOLD,a,1.66,0); walze(g,.075,h,CREME,a,1.66+h/2,0); ball(g,.07,basis(0xffc840),a,1.76+h,0,1,1.7,1); });
  rohr(g,.14,.26,.5,0x4a8ab8,.6,1.89,0); [[-.2,.7],[.1,.85],[.28,.55]].forEach(([a,h],i)=>{ strich(g,[.6,2.1,0],[.6+a,2.1+h,0],.025,LAUB3); ball(g,.15,[ROSA,GELB,WEISS][i],.6+a,2.1+h,0,1,.65,1); });
}
function truhe(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,2.3,.85,1.1,0x7a4a8a,0,.48,0); quer(walze(g,.54,2.3,0x8a5a9a,0,.9,0)).scale.x=.6;
  [-.8,.8].forEach(a=>{ box(g,.16,.9,1.15,GOLD,a,.48,0); quer(walze(g,.565,.16,GOLD,a,.9,0)).scale.x=.62; });
  box(g,.32,.34,.08,GOLD,0,.85,.57); [-.35,.35].forEach(a=>{ ball(g,.12,CREME,a,.45,.56,1,1,.2); ball(g,.05,GRUEN,a,.45,.59,1,1,.4); });
}
function bank(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  [-.3,0,.3].forEach((c,i)=>box(g,3.0,.12,.28,i%2?HOLZ:HELLHOLZ,0,.7,c));
  [-1.25,1.25].forEach(a=>box(g,.18,.66,.85,HOLZ2,a,.33,0)); box(g,2.4,.1,.12,HOLZ3,0,.28,0);
  ball(g,.42,ROSA,-.75,.86,0,1,.34,.9); ball(g,.38,0x7ac86a,.75,.85,0,1,.34,.9);
}
/* Korb mit Wollknäueln */
function wollkorb(par,x,z){
  rohr(par,.6,.45,.5,0xc89a52,x,.25,z); flach(ring(par,.6,.07,0x9a7030,x,.5,z)); flach(ring(par,.53,.04,0x9a7030,x,.24,z));
  [[-.22,0,ROSA],[.24,.1,0x4a9ad8],[0,-.25,GELB],[.02,.22,0x9a5ac8]].forEach(([a,c,f],i)=>{ ball(par,.23,f,x+a,.58+(i%2)*.1,z+c); const r=ring(par,.235,.012,WEISS,x+a,.58+(i%2)*.1,z+c); r.rotation.set(1+i*.4,i*.7,0); });
}
/* Spinnrad mit drehendem Rad */
function spinnrad(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  strich(g,[-1.0,.75,0],[1.0,1.05,0],.11,HOLZ); [[-.9,-.4],[-.9,.4],[.85,0]].forEach(([a,c])=>strich(g,[a*1.1,0,c],[a*.85,.85,0],.07,HOLZ2));
  [-.14,.14].forEach(c=>strich(g,[-.45,.8,c],[-.45,1.65,c],.065,HOLZ2)); strich(g,[.85,1.0,0],[.85,1.8,0],.07,HOLZ2);
  /* Spinnrocken: dicker Stab, darum zottige Wolle, mit rotem Band gebunden */
  strich(g,[.85,1.0,0],[.85,2.75,0],.12,HOLZ2); ball(g,.15,GOLD,.85,2.8,0);
  for(let i=0;i<34;i++){ const u=i/33, a=i*2.4, ra=.1+Math.sin(u*Math.PI*.85+.25)*.2, x=.85+Math.cos(a)*ra, y=1.7+u*.85, z=Math.sin(a)*ra, f=i%3?CREME:0xe4d8bc;
    ball(g,.13+(i%4)*.015,f,x,y,z,1,1.15,1); if(i%2) strich(g,[x,y,z],[.85+Math.cos(a)*(ra+.22),y-.24,Math.sin(a)*(ra+.22)],.022,f); }
  flach(ring(g,.31,.05,ROT,.85,1.98,0)); [-.09,.09].forEach(a=>strich(g,[.85+a*.4,1.98,.34],[.85+a*2,1.55,.38],.025,ROT));
  strich(g,[.65,1.75,.12],[-.45,2.43,.08],.016,CREME);
  const rad=lebt(g,-.45,1.65,0); ring(rad,.8,.075,HOLZ,0,0,0); ring(rad,.66,.03,HELLHOLZ,0,0,0);
  for(let i=0;i<4;i++){ const a=i*Math.PI/4; strich(rad,[-Math.cos(a)*.78,-Math.sin(a)*.78,0],[Math.cos(a)*.78,Math.sin(a)*.78,0],.035,HELLHOLZ); }
  flach(walze(rad,.15,.34,GOLD,0,0,0)); verschmelze(rad);
  k.anim.push(t=>{ rad.rotation.z=-t*1.4; });
}
/* ovaler Teppich */
function teppich(par,x,z,rx,rz,farben,lage){
  farben.forEach((f,i)=>{ const u=1-i*.17, m=hell(walze(par,1,.01,f,x,.007+i*.005+(lage||0),z)); m.scale.set(rx*u,.01,rz*u); });
}
/* Eckpfosten: heller Stamm mit Efeuranke */
function pfosten(par,x,z){
  rohr(par,.26,.36,H,0xa87a48,x,H/2,z,10); const v=x<0?1:-1; let alt=null;
  for(let i=0;i<=16;i++){ const y=.2+i*.37, w=Math.sin(i*.9)*.9, p=[x+v*Math.sin(w)*.34,y,z+Math.cos(w)*.34]; if(alt) strich(par,alt,p,.025,LAUB3); alt=p;
    ball(par,.11,i%2?LAUB:LAUB2,p[0]+(i%2?.07:-.07),y+.05,p[2],1,.8,.45); }
}

/* ---------- Rabe und Frösche ---------- */
function rabe(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  walze(g,.5,.1,HOLZ3,0,.05,0); walze(g,.09,2.35,HOLZ2,0,1.2,0); quer(walze(g,.09,1.5,HOLZ,0,2.35,0)); [-.75,.75].forEach(a=>ball(g,.13,GOLD,a,2.35,0));
  verschmelze(g);
  const F=0x2a2c48, v=lebt(g,.05,2.43,0); v.rotation.y=.25; v.scale.setScalar(1.25);
  const leib=gruppe(v,0,0,0); [-.12,.12].forEach(a=>{ strich(leib,[a,0,.02],[a,.2,0],.025,ORANGE); box(leib,.07,.035,.17,ORANGE,a,.01,.06); });
  ball(leib,.3,F,0,.42,0,.95,1.05,1.1); ball(leib,.18,0x44486c,0,.4,.18,.9,1,.8); const sw=box(leib,.22,.07,.48,F,0,.28,-.42); sw.rotation.x=-.35; verschmelze(leib);
  const kopf=gruppe(v,0,.78,.1), k2=gruppe(kopf,0,0,0); ball(k2,.23,F,0,0,0); const s=kegel(k2,.09,.3,GELB,0,-.04,.31); s.rotation.x=Math.PI/2;
  [-1,1].forEach(a=>{ ball(k2,.062,WEISS,a*.11,.05,.18); ball(k2,.034,SCHWARZ,a*.12,.05,.235); }); [-.05,.05].forEach((a,i)=>strich(k2,[a,.18,0],[a*2.4,.34,-.06-i*.03],.025,F)); verschmelze(k2);
  const fl=[-1,1].map(a=>{ const f=gruppe(v,a*.24,.55,-.02); ball(f,.23,0x383c60,a*.04,-.14,-.07,.3,1.05,1.15); return f; });
  k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.9)*.65; kopf.rotation.z=Math.sin(t*2.1)*.12; const a=(t%5)<1.3?Math.abs(Math.sin(t*11))*1.0:0; fl[0].rotation.z=-a; fl[1].rotation.z=a; });
  k.kreis(x,z,.6);
}
function froschForm(par,farbe){
  const g=gruppe(par,0,0,0);
  ball(g,.3,farbe,0,.24,0,1.05,.75,1.15); ball(g,.2,0xe4f090,0,.2,.17,1,.65,.9);
  [-1,1].forEach(s=>{ ball(g,.13,farbe,s*.15,.47,.17); ball(g,.082,WEISS,s*.15,.5,.255); ball(g,.043,SCHWARZ,s*.15,.5,.325);
    ball(g,.17,farbe,s*.31,.16,-.12,.75,.7,1.4); ball(g,.08,0x3a7a28,s*.37,.04,.1,1.2,.45,1.5); ball(g,.065,0x3a7a28,s*.16,.04,.3,1.1,.5,1.4); });
  const m=ring(g,.13,.017,0x24501c,0,.31,.34,Math.PI); m.rotation.z=Math.PI;
  sparsam(g); return g;
}
/* Frosch hüpft von Punkt zu Punkt und wartet dazwischen */
function huepfer(k,punkte,phase,farbe){
  const g=lebt(k.scene,punkte[0][0],0,punkte[0][1]); froschForm(g,farbe);
  k.anim.push(t=>{ const u=(t*.55+phase), i=Math.floor(u), s=u-i, a=punkte[i%punkte.length], b=punkte[(i+1)%punkte.length], q=Math.max(0,Math.min(1,(s-.55)/.45));
    g.position.set(a[0]+(b[0]-a[0])*q,Math.sin(q*Math.PI)*.75,a[1]+(b[1]-a[1])*q); g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]); g.scale.y=q>0?1:1+Math.sin(t*6+phase)*.05; });
}
/* Holzzuber mit Wasser, Seerosen und einem sitzenden Frosch */
function zuber(k,par,x,z){
  rohr(par,1.2,1.05,.65,HOLZ,x,.33,z,22); [.14,.52].forEach(y=>flach(ring(par,y>.3?1.19:1.1,.05,EISEN,x,y,z))); walze(par,1.1,.04,0x3a9ac0,x,.665,z);
  [[-.5,.3],[.55,-.35],[-.15,-.6]].forEach(([a,c],i)=>{ walze(par,.3,.025,i%2?LAUB:LAUB2,x+a,.7,z+c); if(i<2){ ball(par,.11,ROSA,x+a,.78,z+c,1,.7,1); ball(par,.05,GELB,x+a,.85,z+c); } });
  const q=lebt(k.scene,x+.35,.7,z+.25); froschForm(q,0x8ac838); q.rotation.y=-.35;
  k.anim.push(t=>{ q.scale.y=1+Math.max(0,Math.sin(t*2.3))*.14; q.rotation.y=-.35+Math.sin(t*.6)*.5; });
  k.kreis(x,z,1.25);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=MW.huelle(k,{ B,T,H, himmelLicht:0xe8ffd0, grund:0x44401c, staerke:.74, sonne:0xffe0a8, sonneStaerke:.34,
    wandBild:MW.bretterBild([124,116,66],'#2a220e'), bodenBild:MW.dielenBild([146,102,62],'#33200c'), leiste:HOLZ3, sockel:1.2, sockelFarbe:HOLZ2, oeffnung:{x:AX,b:3.0,h:4.45} });
  sc.background=new THREE.Color(0x182008);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, tex=fensterBild();
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  fenster(dh,-15.6,Z,0,tex); fenster(dh,-1.1,Z,0,tex); fenster(dh,6.4,Z,0,tex); fenster(dh,16.1,Z,0,tex);
  laterne(dh,-8.1,Z); laterne(dh,12.0,Z);
  kette(dh,6.1,Z,0,0); kette(dh,13.9,Z,0,1); kette(dh,-14.6,Z,0,2); kette(dh,1.2,Z,0,1);
  borte(dh,-12.7,Z,0,10.4); borte(dh,7.8,Z,0,20.2);
  pfosten(dh,-17.7,Z+.3); pfosten(dh,17.7,Z+.3);
  /* ---------- Seitenwände ---------- */
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2;
  fenster(dl,LX,-.6,LD,tex); fenster(dl,LX,9.0,LD,tex); tellerbord(dl,LX,4.6,LD); kette(dl,LX,-6.6,LD,2); kette(dl,LX,4.6,LD,0);
  laterne(dl,LX,-3.6,LD); laterne(dl,LX,12.0,LD); borte(dl,LX,0,LD,26);
  const dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  fenster(dr,RX,-8.4,RD,tex); fenster(dr,RX,5.4,RD,tex); tellerbord(dr,RX,-1.6,RD); kette(dr,RX,-3.0,RD,1); kette(dr,RX,10.4,RD,2); kette(dr,RX,1.2,RD,0);
  laterne(dr,RX,-5.0,RD); laterne(dr,RX,2.6,RD); laterne(dr,RX,8.8,RD); borte(dr,RX,0,RD,26);
  [dh,dl,dr].forEach(g=>{ sparsam(g); ohneSchatten(g); });

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* hinten */
  holzstapel(v,-14.5,-12.7); k.kasten(-14.5,-12.7,2.1,1.1);
  kuerbisse(v,-16.7,-12.2); k.kreis(-16.7,-12.2,.95);
  topfpflanze(v,-.9,-12.7,1.0); k.kreis(-.9,-12.7,.65);
  kiste(v,6.1,-12.75,0,1); k.kasten(6.1,-12.75,1.75,1.25);
  kommode(v,13.6,-12.85,0); k.kasten(13.6,-12.85,2.6,1.15);
  kuerbisse(v,16.7,-12.2); k.kreis(16.7,-12.2,.95);
  /* links */
  sessel(v,-16.7,-.7,Math.PI/2); k.kasten(-16.7,-.7,1.8,2.1);
  kommode(v,-17.3,4.6,Math.PI/2); k.kasten(-17.3,4.6,1.15,2.6);
  wollkorb(v,-16.9,2.0); k.kreis(-16.9,2.0,.65);
  topfpflanze(v,-17.0,9.0,1.15); k.kreis(-17.0,9.0,.65);
  pilzgruppe(v,-16.7,12.0); k.kreis(-16.7,12.1,.9);
  /* rechts */
  spinnrad(k,v,15.6,-7.8,-.35); k.kasten(15.6,-7.8,2.4,1.5);
  wollkorb(v,17.0,-5.2); k.kreis(17.0,-5.2,.65);
  truhe(v,17.15,-1.6,-Math.PI/2); k.kasten(17.15,-1.6,1.2,2.45);
  bank(v,17.05,2.6,-Math.PI/2); k.kasten(17.05,2.6,1.1,3.15);
  kuerbisse(v,16.8,6.8); k.kreis(16.8,6.8,.95);
  topfpflanze(v,17.0,9.6,1.15); k.kreis(17.0,9.6,.65);
  pilzgruppe(v,16.6,12.0); k.kreis(16.6,12.1,.9);
  /* vorn (niedrig) */
  kuerbisse(v,-13.4,12.3); k.kreis(-13.4,12.3,.95);
  bank(v,-9.4,12.4,0); k.kasten(-9.4,12.4,3.15,1.1);
  kiste(v,-5.4,12.3,.08,0); k.kasten(-5.4,12.3,1.8,1.35);
  pilzgruppe(v,-2.2,12.0); k.kreis(-2.2,12.1,.9);
  topfpflanze(v,2.6,12.4,.8); k.kreis(2.6,12.4,.5);
  kiste(v,5.6,12.3,-.1,1); k.kasten(5.6,12.3,1.8,1.35);
  bank(v,9.6,12.4,0); k.kasten(9.6,12.4,3.15,1.1);
  kuerbisse(v,13.5,12.3); k.kreis(13.5,12.3,.95);
  zuber(k,v,1.0,9.2);
  /* Hocker am Teetisch und beim Rezeptbuch */
  pilzhocker(v,-7.9,2.6,ROT); k.kreis(-7.9,2.6,.5);
  pilzhocker(v,-3.1,2.4,0x9a5ac8); k.kreis(-3.1,2.4,.5);
  pilzhocker(v,9.4,3.4,0xc88a40); k.kreis(9.4,3.4,.5);
  pilzgruppe(v,13.4,-5.2); k.kreis(13.4,-5.1,.85);
  topfpflanze(v,-13.4,.8,.95); k.kreis(-13.4,.8,.6);
  topfpflanze(v,13.4,6.4,.9); k.kreis(13.4,6.4,.6);
  sparsam(v);

  /* Teppiche (flach, nicht fest) */
  const tp=gruppe(sc,0,0,0);
  teppich(tp,1.0,.4,5.0,3.0,[0x3f7a40,0xc8e8a0,0x4f8a4a,0xe8c860,0x35663a]);
  teppich(tp,2.6,-6.0,2.5,1.9,[0x8a8478,0xa8a296,0x7e786c]);
  teppich(tp,-5.5,3.0,2.9,2.4,[0x8a3a6a,0xe8c8a0,0xa84a7a],.002);
  teppich(tp,-11.6,7.6,2.6,1.8,[0xc8602a,0xf0d890,0x3a7a8a]);
  teppich(tp,11.2,8.0,2.6,1.8,[0x3a6a9a,0xf0d890,0x7a4a9a]);
  verschmelze(tp); ohneSchatten(tp);

  /* ---------- Licht: Kessel, Ofen, drei Raumlichter (mit der Türlampe sechs Punktlichter) ---------- */
  flacker(k,2.5,2.8,-5.4,0x9aff6a,.6,10);
  flacker(k,-10.9,2.2,-10.0,0xff8a30,.7,10);
  flacker(k,10.0,4.2,-9.6,0xd8ffa0,.35,14); flacker(k,-13.6,4.2,3.4,0xffd890,.35,15); flacker(k,12.6,4.2,4.0,0xffd890,.35,15);

  /* ---------- Leben ---------- */
  const hx=lebt(sc,0,0,0); MW.hexe(k,hx,5.5,-6.4,-.5,{ gr:1.15 }); k.kreis(5.5,-6.4,.65);
  rabe(k,-1.0,-7.8);
  huepfer(k,[[-1.8,6.6],[-.4,5.4],[1.4,5.8],[2.8,6.8],[.6,6.9]],0,0x6ab830);
  huepfer(k,[[12.4,-1.8],[13.6,-.4],[13.0,1.6],[11.8,.4]],.45,0x9ac830);
  huepfer(k,[[-10.2,9.6],[-8.4,8.6],[-7.2,9.8],[-8.8,10.4]],.2,0x4a9a48);
  /* schwebende Glühwürmchen */
  const gm=basis(0xf4ff90);
  [[-12,3.6,-8],[-1,4.2,-9],[8,3.8,-2],[14,3.4,-10],[-15,3.2,6],[14,3.8,8],[-8,4.4,1]].forEach(([x,y,z],i)=>{ const w=hell(ball(sc,.05,gm,x,y,z)), s=schein(sc,'rgba(220,255,120,.5)',x,y,z,.5);
    k.anim.push(t=>{ w.position.set(x+Math.sin(t*.5+i*2)*1.1,y+Math.sin(t*1.1+i)*.35,z+Math.cos(t*.4+i)*.9); s.position.copy(w.position); }); });

  return { tuer, start:[-2.4,-2.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-13.6,-10.0],[-8.2,-10.2],[.9,-9.7],[7.4,-8.4],[13.0,-9.6],[-12.0,-8.0],[-6.4,-5.6],[-1.4,-5.4],[7.8,-4.8],[14.8,-3.6],
  [-14.4,-2.8],[-8.0,-.6],[.6,1.6],[10.6,1.0],[14.6,4.4],[-14.6,6.8],[-2.2,6.2],[4.2,7.6],[-6.8,8.4],[11.6,9.8]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:2.5, z:-6.0, steh:[1.9,-3.65], r:1.4, treffer:[2.7,2.7,2.5], baue(g,k){ /* 1 Hexenkessel über dem Feuer */
      walze(g,1.35,.09,STEIN2,0,.045,0); for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.25,i%2?STEIN:STEIN2,Math.cos(a)*1.23,.16,Math.sin(a)*1.23,1,.75,1); }
      [0,1,2].forEach(i=>{ const q=gruppe(g,0,.2+i*.03,0); q.rotation.y=i*1.05+.3; quer(walze(q,.13,1.9,i%2?RINDE:RINDE2,0,0,0)); [-.96,.96].forEach(a=>quer(walze(q,.1,.03,0xe8c088,a,0,0))); });
      const flammen=[[-.55,.55,.6,0xff7a18],[0,.85,.7,0xff9a20],[.55,.5,.62,0xff6a10],[-.25,.9,.48,0xffe060],[.3,.88,.5,0xffd040]].map(([a,c,hh,f])=>{ const q=lebt(g,a,.25,c); const m=hell(kegel(q,.17,hh,basis(f),0,hh/2,0)); m.scale.z=.1; return q; });
      k.anim.push(t=>flammen.forEach((q,i)=>{ q.scale.y=.82+Math.sin(t*(9+i*1.7)+i*2)*.2+Math.sin(t*17+i)*.07; q.rotation.z=Math.sin(t*(5+i)+i*1.3)*.14; }));
      /* drei Beine und runder Bauch */
      [[-.75,.35],[.75,.35],[0,-.8]].forEach(([a,c])=>strich(g,[a*1.15,.1,c*1.15],[a*.7,.9,c*.7],.12,KUPFER));
      ball(g,1.1,KUPFER,0,1.35,0,1,.82,1); rohr(g,.98,.9,.4,KUPFER,0,1.93,0,22); flach(ring(g,1.0,.11,0x55556a,0,2.15,0));
      [-1,1].forEach(s=>{ const r=ring(g,.22,.055,0x55556a,s*1.14,1.6,0); r.rotation.y=.2; }); ball(g,.18,0x8a8aa4,-.55,1.55,.91,.7,1.3,.35);
      walze(g,.93,.05,basis(0x66e04a),0,2.17,0);
      const blasen=[[-.45,.2],[.3,.4],[.05,-.35],[.5,-.15],[-.2,.55],[-.55,-.3]].map(([a,c],i)=>{ const q=lebt(g,a,2.2,c); hell(ball(q,.15,basis(i%2?0xc8ff90:0x9af470),0,0,0)); return q; });
      k.anim.push(t=>blasen.forEach((q,i)=>{ const u=(t*.7+i*.37)%1; q.scale.setScalar(.3+u*.85*(u<.9?1:(1-u)*10)); q.position.y=2.18+u*.1; }));
      const dampf=[0,1,2,3,4,5,6].map(()=>hell(ball(g,.14,basis(0xd8ffc8,{transparent:true,opacity:.4,depthWrite:false}),0,2.5,0)));
      k.anim.push(t=>dampf.forEach((d,i)=>{ const u=(t*.28+i/7)%1; d.position.set(Math.sin(u*6+i*2)*.45*u+((i%3)-1)*.3,2.35+u*1.7,Math.cos(u*5+i)*.35*u); d.scale.setScalar(.09+u*.3); d.material.opacity=.5*(1-u); }));
      schein(g,'rgba(130,255,90,.35)',0,2.4,0,2.8); } },
  { x:2.7, z:HINTEN, wand:'hinten', steh:[2.7,-11.3], kasten:[3.7,.8], treffer:[3.6,2.9,.8], trefferY:1.5, baue(g,k){ /* 2 Zauberspruch-Tafel */
      MW.tafel(g,spruchBild(),3.1,2.14,0,2.95,.17); box(g,3.2,2.24,.08,HOLZ3,0,2.95,.1);
      [-1,1].forEach(s=>box(g,.24,2.6,.2,HELLHOLZ,s*1.67,2.95,.18)); [1.76,4.14].forEach(y=>box(g,3.58,.24,.2,HELLHOLZ,0,y,.18));
      [-1.67,1.67].forEach(x=>[1.76,4.14].forEach(y=>ball(g,.13,GOLD,x,y,.3)));
      box(g,2.6,.1,.34,HOLZ,0,1.58,.32); [[-.8,WEISS],[-.35,GELB],[.15,ROSA]].forEach(([a,f])=>quer(walze(g,.055,.34,f,a,1.69,.36))); box(g,.5,.17,.2,0x4a9ad8,.85,1.71,.34);
      /* Hexenhut oben auf dem Rahmen */
      walze(g,.52,.07,LILA,0,4.32,.38); kegel(g,.3,.6,LILA,0,4.64,.36); walze(g,.28,.1,GELB,0,4.42,.37); } },
  { x:9.4, z:-12.7, steh:[9.4,-10.55], kasten:[3.4,1.35], treffer:[3.3,4.3,1.3], baue(g,k){ /* 3 Kräuterregal */
      const R=0x9a6a38; box(g,3.1,3.9,.14,HOLZ3,0,2.05,-.45); [-1.57,1.57].forEach(a=>{ box(g,.2,4.1,1.05,R,a,2.05,0); ball(g,.16,GOLD,a,4.2,.35); });
      [.25,1.55,2.8,4.0].forEach(y=>box(g,3.1,.14,1.05,HELLHOLZ,0,y,0));
      /* Kräuter in Tontöpfen: jede Pflanze sieht anders aus */
      const topf=(x,y,art)=>{ rohr(g,.3,.21,.38,0xc8683a,x,y+.19,.12,12); flach(ring(g,.3,.04,0xa04a24,x,y+.38,.12));
        const o=y+.4;
        if(art===0) for(let i=0;i<9;i++){ const a=i*2.4, r=.08+(i%3)*.09; strich(g,[x,o,.12],[x+Math.cos(a)*r*1.4,o+.42-(i%3)*.08,.12+Math.sin(a)*r],.018,LAUB3); ball(g,.11,i%2?LAUB:LAUB2,x+Math.cos(a)*r*1.4,o+.44-(i%3)*.08,.12+Math.sin(a)*r,1,.55,1); }
        else if(art===1) for(let i=0;i<7;i++){ const a=(i-3)*.1; strich(g,[x+a*.5,o,.12],[x+a*1.9,o+.6-(i%2)*.1,.12+(i%3-1)*.1],.016,0x7a9a58); ball(g,.07,0x9a6ad0,x+a*1.95,o+.64-(i%2)*.1,.12+(i%3-1)*.1,.8,1.8,.8); }
        else if(art===2) for(let i=0;i<6;i++){ const a=(i-2.5)*.14; strich(g,[x,o,.12],[x+a,o+.5-Math.abs(a)*.3,.12+(i%2)*.12],.018,LAUB3); const bx=x+a, by=o+.53-Math.abs(a)*.3, bz=.12+(i%2)*.12; ball(g,.09,WEISS,bx,by,bz,1,.4,1); ball(g,.045,GELB,bx,by+.04,bz); }
        else for(let i=0;i<12;i++){ const a=(i-5.5)*.075; strich(g,[x+a*.5,o,.12],[x+a*1.3,o+.52-(i%3)*.12,.12+(i%4-1.5)*.1],.02,i%2?0x88c040:LAUB); } };
      [[-1.0,.32,3],[0,.32,0],[1.0,.32,2],[-1.0,1.62,1],[0,1.62,3],[1.0,1.62,0],[-1.0,2.87,2],[0,2.87,0],[1.0,2.87,1]].forEach(e=>topf(e[0],e[1],e[2]));
      [-1.0,0,1.0].forEach(a=>{ box(g,.4,.13,.03,CREME,a,1.55,.55); box(g,.4,.13,.03,CREME,a,2.8,.55); });
      /* Rankwerk oben */
      for(let i=0;i<11;i++){ const u=i/10, x=-1.5+u*3, y=4.15+Math.sin(u*Math.PI)*.3; ball(g,.17,i%2?LAUB:LAUB2,x,y,.35,1.1,.6,1); } } },
  { x:10.4, z:-3.6, steh:[9.8,-1.7], kasten:[3.3,1.4], treffer:[3.4,3.9,1.4], baue(g,k){ /* 4 Hexenbesen: schwebt schräg in der Luft */
      const b=lebt(g,0,2.15,0), s=gruppe(b,0,0,0); s.rotation.z=-.87;
      /* gerader, kräftiger Stiel */
      strich(s,[0,-.6,0],[0,2.1,0],.13,0x5e3614); ball(s,.17,0x5e3614,0,2.12,0);
      /* breites Reisigbündel */
      rohr(s,.17,.5,1.15,0xd8a838,0,-1.1,0,16).scale.z=.6;
      for(let i=0;i<44;i++){ const a=(i-21.5)/21.5, c=((i*7)%5-2)*.13; strich(s,[a*.13,-.58,c*.5],[a*.82+((i%3)-1)*.04,-2.0+a*a*.2+(i%4)*.05,c],.03,[0xf8dc78,0xc89028,0xecc050][i%3]); }
      flach(ring(s,.22,.08,ROSA,0,-.6,0)).scale.set(1,.7,1); flach(ring(s,.3,.055,LILA,0,-.82,0)).scale.set(1,.68,1);
      [-1,1].forEach(v=>{ ball(s,.18,ROSA,v*.22,-.54,.27,1.2,.65,.4); strich(s,[v*.05,-.58,.28],[v*.32,-1.1,.46],.04,ROSA); }); ball(s,.09,ROT,0,-.57,.31);
      verschmelze(s);
      k.anim.push(t=>{ b.position.y=2.15+Math.sin(t*1.8)*.16; b.rotation.z=Math.sin(t*1.1)*.06; });
      /* Zauberfunken unter dem Besen */
      const fm=basis(0xfff0a0); for(let i=0;i<8;i++){ const w=hell(ball(g,.05,fm,0,.5,0)); k.anim.push(t=>{ const u=(t*.45+i/8)%1; w.position.set(-1.3+i*.36+Math.sin(t*2+i)*.12,.15+u*(.55+i*.17),Math.cos(t*1.7+i*2)*.35); w.scale.setScalar(.05*(1-u*.7)); }); } } },
  { x:6.6, z:2.6, dreh:-.16, steh:[6.2,4.75], kasten:[2.7,1.9], treffer:[2.7,2.9,1.7], baue(g,k){ /* 5 Rezeptbuch auf dem Pult */
      walze(g,.7,.16,HOLZ3,0,.08,0); rohr(g,.16,.24,1.25,HOLZ,0,.75,0); ball(g,.27,GOLD,0,.62,0,1,.6,1); flach(ring(g,.19,.045,HOLZ3,0,1.1,0));
      const p=gruppe(g,0,1.72,.05); p.rotation.x=.55;
      box(p,2.45,.14,1.65,HOLZ,0,-.12,0); box(p,2.45,.16,.14,HELLHOLZ,0,.02,.82);
      box(p,2.28,.09,1.5,0x6a2a6a,0,0,0); [-.54,.54].forEach(a=>box(p,1.04,.1,1.38,CREME,a,.06,0));
      const s=new THREE.Mesh(new THREE.PlaneGeometry(2.08,1.34),new THREE.MeshLambertMaterial({map:rezeptBild()})); s.rotation.x=-Math.PI/2; s.position.y=.116; p.add(s);
      box(p,.1,.025,1.2,ROT,.04,.13,.2); box(p,.1,.4,.025,ROT,.04,-.07,.93);
      [-1,1].forEach(a=>[-.7,.7].forEach(c=>ball(p,.09,GOLD,a*1.1,.06,c,1,.6,1)));
      /* Löffel am Haken und Feder im Tintenfass */
      strich(g,[-.2,1.2,.1],[-1.0,1.15,.35],.04,HOLZ2); strich(g,[-1.0,1.15,.35],[-1.0,.65,.38],.04,HELLHOLZ); ball(g,.14,HELLHOLZ,-1.0,.55,.38,1,1.3,.5);
      walze(g,.2,.25,0x2a3a6a,1.05,.13,.45); strich(g,[1.05,.2,.45],[1.4,1.0,.35],.025,CREME); const f=ball(g,.17,WEISS,1.33,.84,.37,.5,1.8,.2); f.rotation.z=-.42; } },
  { x:-10.2, z:-2.8, dreh:.2, steh:[-9.5,-.65], r:1.15, treffer:[2.1,3.0,2.0], baue(g,k){ /* 6 Schwarze Katze auf dem Kissenhocker */
      [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.785; strich(g,[Math.cos(a)*.85,0,Math.sin(a)*.85],[Math.cos(a)*.6,.7,Math.sin(a)*.6],.1,HOLZ2); });
      walze(g,1.0,.16,HOLZ,0,.75,0); ball(g,.95,0xe8b040,0,.95,0,1,.26,1); flach(ring(g,.9,.07,ROT,0,.93,0)); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.4; ball(g,.12,ROT,Math.cos(a)*.98,.86,Math.sin(a)*.98,1,1.4,1); });
      const F=0x26242e, F2=0x3c3a4a, c=gruppe(g,0,1.1,0);
      const leib=lebt(c,0,0,0), l2=gruppe(leib,0,0,0);
      ball(l2,.52,F,0,.5,-.1,.95,1.05,.95); ball(l2,.36,F,0,.82,.08,.95,1.1,.9); ball(l2,.24,F2,0,.7,.33,.9,1.25,.6);
      [-1,1].forEach(s=>{ ball(l2,.28,F,s*.38,.26,-.05,.8,.9,1.2); strich(l2,[s*.18,.65,.32],[s*.2,.1,.5],.11,F); ball(l2,.14,F2,s*.2,.09,.55,1,.7,1.25); });
      verschmelze(l2);
      const kopf=lebt(c,0,1.38,.16), k2=gruppe(kopf,0,0,0);
      ball(k2,.42,F,0,0,0,1.08,.95,.95); ball(k2,.17,F2,0,-.13,.33,1.35,.75,.7); ball(k2,.05,ROSA,0,-.08,.47,1.2,.8,.8);
      [-1,1].forEach(s=>{ const o=kegel(k2,.17,.36,F,s*.27,.43,0); o.rotation.z=-s*.3; const i=kegel(k2,.09,.22,ROSA,s*.27,.42,.1); i.rotation.z=-s*.3; i.scale.z=.04;
        ball(k2,.115,basis(0x9af060),s*.17,.06,.34,1,1.1,.55); ball(k2,.045,SCHWARZ,s*.17,.06,.405,.7,1.7,.4); ball(k2,.022,basis(0xffffff),s*.14,.11,.43);
        [-.06,.02,.09].forEach(q=>strich(k2,[s*.17,-.13+q*.3,.43],[s*.66,-.13+q*1.3,.32],.007,0xe8e8f0)); });
      const m=ring(k2,.06,.012,ROSA,0,-.16,.45,Math.PI); m.rotation.z=Math.PI;
      verschmelze(k2);
      flach(ring(c,.31,.055,LILA,0,1.06,.13)); ball(c,.11,GOLD,0,.96,.45); ball(c,.03,HOLZ3,0,.92,.55);
      const sw=lebt(c,.35,.14,-.35), s2=gruppe(sw,0,0,0); strich(s2,[0,0,0],[.55,0,.1],.12,F); strich(s2,[.55,0,.1],[.72,.12,.55],.11,F); strich(s2,[.72,.12,.55],[.55,.28,.8],.095,F); ball(s2,.12,F,.55,0,.1); ball(s2,.11,F,.72,.12,.55); ball(s2,.12,F2,.55,.28,.8); verschmelze(s2);
      k.anim.push(t=>{ sw.rotation.y=Math.sin(t*1.7)*.28; kopf.rotation.y=Math.sin(t*.7)*.35; kopf.rotation.z=Math.sin(t*.43)*.1; leib.scale.y=1+Math.sin(t*2.2)*.018; }); } },
  { x:-5.5, z:3.0, steh:[-5.2,5.2], r:1.4, treffer:[2.6,2.7,2.4], baue(g,k){ /* 7 Teekanne mit Tassen */
      walze(g,.16,.95,HOLZ2,0,.55,0); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.785; strich(g,[0,.3,0],[Math.cos(a)*.75,.05,Math.sin(a)*.75],.09,HOLZ2); });
      walze(g,1.3,.12,HELLHOLZ,0,1.05,0); walze(g,1.22,.04,CREME,0,1.13,0); flach(ring(g,1.05,.035,GRUEN,0,1.15,0)); flach(ring(g,.86,.02,GRUEN,0,1.15,0));
      for(let i=0;i<18;i++){ const a=i*Math.PI/9; ball(g,.14,CREME,Math.cos(a)*1.25,1.04,Math.sin(a)*1.25,1,1.1,1); }
      const K=0xec8cb4, KD=0xb04a7a, t=gruppe(g,-.1,1.15,-.22); t.rotation.y=.1;
      walze(t,.36,.1,KD,0,.05,0); ball(t,.6,K,0,.56,0,1.08,.92,1);
      walze(t,.32,.1,KD,0,1.08,0); ball(t,.3,K,0,1.12,0,1,.5,1); ball(t,.12,GOLD,0,1.32,0);
      strich(t,[.5,.42,0],[.9,.66,0],.13,K); strich(t,[.9,.66,0],[1.08,1.06,0],.085,K); ball(t,.11,K,.9,.66,0); flach(ring(t,.085,.027,KD,1.08,1.06,0)).rotation.y=.5;
      ring(t,.36,.085,KD,-.68,.6,0,4.4).rotation.z=.95;
      [[0,.55,.6],[-.34,.4,.48],[.34,.4,.48],[-.3,.74,.46],[.3,.74,.46]].forEach(([a,y,c])=>ball(t,.08,WEISS,a,y,c,1,1,.5));
      [[-.82,.38,0x4a9ad8],[.05,.82,GELB],[.82,.34,0x6ab850]].forEach(([x,z,f])=>{ walze(g,.31,.03,WEISS,x,1.17,z); rohr(g,.21,.15,.3,f,x,1.33,z); walze(g,.18,.02,0xa86020,x,1.485,z); const s=x<0?-1:1; ring(g,.1,.028,f,x+s*.24,1.33,z); });
      const dampf=[0,1,2,3,4,5].map(()=>hell(ball(g,.1,basis(0xffffff,{transparent:true,opacity:.5,depthWrite:false}),0,2.2,0)));
      k.anim.push(tt=>dampf.forEach((d,i)=>{ const u=(tt*.35+i/6)%1; d.position.set(.97+Math.sin(u*7+i)*.16*u+u*.15,2.28+u*1.0,-.33+Math.cos(u*5+i)*.1*u); d.scale.setScalar(.06+u*.18); d.material.opacity=.6*(1-u); })); } },
  { x:-11.9, z:4.4, dreh:.15, steh:[-11.4,6.5], r:1.1, treffer:[2.0,3.5,1.9], baue(g,k){ /* 8 große Sanduhr auf einem Sockel */
      walze(g,.95,.14,HOLZ3,0,.07,0); rohr(g,.55,.75,.5,HOLZ2,0,.38,0); walze(g,.85,.14,HOLZ,0,.68,0);
      const U=.75, Hh=2.4;
      [U+.09,U+Hh+.09].forEach(y=>{ walze(g,.78,.18,0x9a6430,0,y,0); flach(ring(g,.77,.055,GOLD,0,y,0)); }); ball(g,.15,GOLD,0,U+Hh+.28,0);
      [Math.PI*.08,Math.PI*.92,Math.PI*1.5].forEach(a=>{ const x=Math.cos(a)*.67, z=Math.sin(a)*.67; walze(g,.065,Hh-.1,HELLHOLZ,x,U+Hh/2+.09,z); ball(g,.11,GOLD,x,U+Hh/2+.09,z,1,1.6,1); });
      const M=U+Hh/2+.09, GH=1.12;
      const glas=basis(0xc8f0ff,{transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide});
      const oben=hell(rohr(g,.55,.07,GH,glas,0,M+GH/2,0,20,true)), unten=hell(rohr(g,.07,.55,GH,glas,0,M-GH/2,0,20,true)); oben.renderOrder=unten.renderOrder=2;
      flach(ring(g,.1,.035,GOLD,0,M,0));
      const SAND=0xf4cc58;
      const so=lebt(g,0,M+.03,0); rohr(so,.37,.04,.72,SAND,0,.36,0,20);
      const su=lebt(g,0,M-GH+.03,0); kegel(su,.47,.62,SAND,0,.31,0);
      const strahl=lebt(g,0,M-.5,0); hell(walze(strahl,.025,1.0,SAND,0,0,0));
      k.anim.push(t=>{ const u=(t*.07+.25)%1; so.scale.setScalar(Math.max(.05,1-u*.92)); su.scale.setScalar(.35+u*.65); strahl.visible=u<.96; }); } },
  { x:-10.9, z:-12.25, steh:[-10.7,-9.9], kasten:[4.0,2.3], treffer:[3.7,4.2,1.9], baue(g,k){ /* 9 Backofen */
      /* gemauerter Sockel */
      box(g,3.7,1.05,1.9,STEIN2,0,.53,0); for(let r=0;r<2;r++) for(let i=0;i<5;i++) box(g,.62,.4,.08,(i+r)%2?STEIN:0xbab4a6,-1.4+i*.7+(r?.1:-.05),.3+r*.48,.97);
      box(g,3.95,.16,2.15,STEIN,0,1.13,.03);
      /* runde Kuppel aus Ziegeln */
      ball(g,1.7,ZIEGEL,0,1.2,-.25,1,1.35,.62);
      [[1.9,1.66],[2.5,1.4],[3.05,.95]].forEach(([y,r])=>{ const q=flach(ring(g,r,.035,ZIEGEL2,0,y,-.25)); q.scale.set(1,.62,1); });
      /* Ofenloch: halbrund, mit Glut und Broten */
      const loch=new THREE.Mesh(new THREE.CircleGeometry(.86,24,0,Math.PI),basis(0x2a0e04)); loch.position.set(0,1.28,.87); g.add(loch);
      box(g,1.72,.14,.2,0x2a0e04,0,1.27,.78);
      for(let i=0;i<=8;i++){ const a=i*Math.PI/8, q=box(g,.34,.34,.34,i%2?CREME:0xd8c8a8,Math.cos(a)*1.0,1.3+Math.sin(a)*1.0,.82); q.rotation.z=a; }
      const flammen=[[-.45,.5,0xff7a18],[-.1,.65,0xff9a20],[.3,.55,0xff6a10],[.52,.38,0xffd040],[-.2,.35,0xffe870]].map(([a,hh,f],i)=>{ const q=lebt(g,a,1.28,.9+(i>2?.03:0)); const m=hell(kegel(q,.16,hh,basis(f),0,hh/2,0)); m.scale.z=.03; return q; });
      k.anim.push(t=>flammen.forEach((q,i)=>{ q.scale.y=.82+Math.sin(t*(8+i*1.9)+i*2)*.2+Math.sin(t*15+i)*.07; q.rotation.z=Math.sin(t*(4+i)+i)*.12; }));
      [[-.46,1.4,1.06],[.42,1.4,1.1]].forEach(([x,y,z])=>{ ball(g,.34,0xd89038,x,y,z,1.2,.6,.65); [-.14,.04,.22].forEach(a=>{ const q=box(g,.05,.04,.28,0xf8d890,x+a,y+.19,z+.02); q.rotation.y=.5; }); });
      /* Schornstein */
      box(g,.8,2.3,.7,ZIEGEL2,.55,4.1,-.65); [3.4,3.9,4.4,4.9].forEach(y=>box(g,.84,.06,.74,CREME,.55,y,-.65)); box(g,1.02,.2,.9,STEIN2,.55,5.3,-.65);
      /* Herzschild aus Ton über dem Loch */
      [-1,1].forEach(s=>ball(g,.13,CREME,s*.1,2.8,.54,1,1,.35)); const sp=kegel(g,.21,.28,CREME,0,2.62,.62); sp.rotation.x=Math.PI; sp.scale.z=.06;
      schein(g,'rgba(255,150,50,.5)',0,1.65,1.25,2.1); } },
  { x:-16.2, z:-7.0, steh:[-13.75,-6.4], kasten:[3.0,4.6], treffer:[2.9,2.4,4.4], baue(g,k){ /* 10 Bett mit Flickendecke, Kopfende hinten */
      [-1.3,1.3].forEach(a=>[-2.1,2.1].forEach(c=>{ walze(g,.15,c<0?2.1:1.35,HOLZ2,a,c<0?1.05:.68,c); ball(g,.2,GOLD,a,c<0?2.16:1.42,c); }));
      box(g,2.7,.34,4.2,HOLZ,0,.55,0); box(g,2.5,.34,4.05,CREME,0,.86,0);
      box(g,2.55,1.1,.16,HOLZ,0,1.3,-2.1); quer(walze(g,.12,2.6,HELLHOLZ,0,1.88,-2.1)); box(g,2.55,.55,.16,HOLZ,0,.85,2.1);
      [-1,1].forEach(s=>ball(g,.17,ROT,s*.13,1.55,-2.0,1,1,.3)); const sp=kegel(g,.27,.34,ROT,0,1.32,-2.0); sp.rotation.x=Math.PI; sp.scale.z=.06;
      ball(g,.62,WEISS,0,1.2,-1.45,1.6,.42,.75); [-1,1].forEach(s=>ball(g,.14,WEISS,s*.95,1.22,-1.45,1,1.1,1));
      const decke=new THREE.MeshLambertMaterial({map:flickenBild()});
      const t=new THREE.Mesh(new THREE.PlaneGeometry(2.72,2.9),decke); t.rotation.x=-Math.PI/2; t.position.set(0,1.215,.6); t.receiveShadow=true; g.add(t);
      [-1,1].forEach(s=>{ const q=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.62),decke); q.rotation.y=s*Math.PI/2; q.position.set(s*1.36,.91,.6); g.add(q); });
      const vorn=new THREE.Mesh(new THREE.PlaneGeometry(2.72,.4),decke); vorn.position.set(0,1.02,2.2); g.add(vorn);
      box(g,2.66,.16,2.86,0x9a3a2a,0,1.12,.6); quer(walze(g,.13,2.76,WEISS,0,1.22,-.85));
      /* Pantoffeln vor dem Bett */
      [-.3,.35].forEach(c=>{ ball(g,.26,ROSA,1.75,.1,c+.9,1.4,.45,.8); ball(g,.16,0xc84a78,1.62,.18,c+.9,1,.7,1); ball(g,.08,WEISS,1.9,.22,c+.9); }); } }
];

return { titel:'Das Hexenhaus', breite:36, tiefe:27, oben:['10,16,4','28,40,14','58,76,30'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Zwergenmine. Felswände, Holzstützen, Kristalle in der Wand, blaue Hängelaternen, arbeitende Zwerge und eine Steinlore auf Schienen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Brotzeit-Tisch) und 10 (Grubenglocke) sind neu.
   Ausgang: das Steintor mit dem großen Zahnrad in der Rückwand. Das Zahnrad dreht sich, beide Torflügel schwingen nach hinten auf. */
RAEUME3D.maerchenwald[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STEIN, STEIN2, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN } = MW;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=3;                       /* Mitte des Steintors */
const TORSTEIN=0xb4ae9e, TORFUGE=0x7a7468, RAHMEN=0x8a8496, BRONZE=0xc8862e, BRONZE2=0x96601c, GRUEN=0x3a8c56;
const FELS=[0x7a7498,0x65608a,0x8a84a8,0x58527a];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze/Ring nach vorn bzw. flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gruppeDreh=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };

/* ---------- Kristalle (sechseckige Säule mit Spitze, immer fest verwachsen: nie wie die schwebenden Sammel-Edelsteine) ---------- */
let SAEULE=null, SPITZE=null, BROCKEN=null;
const kantig=g=>{ const q=g.toNonIndexed(); q.computeVertexNormals(); return q; };
function formen(){ SAEULE=kantig(new THREE.CylinderGeometry(1,1,1,6)); SPITZE=kantig(new THREE.ConeGeometry(1,1,6)); BROCKEN=new THREE.DodecahedronGeometry(1,0); }
const glanzMat=f=>mat(f,{emissive:f,emissiveIntensity:.32});
/* Kristall ab Fußpunkt (x,y,z), Höhe h, Dicke r, Neigung nx (um x) und nz (um z) */
function kristall(par,x,y,z,r,h,farbe,nx,nz){
  const g=gruppe(par,x,y,z); g.rotation.set(nx||0,0,nz||0);
  teil(g,SAEULE,glanzMat(farbe),0,h*.36,0,r,h*.72,r); teil(g,SPITZE,glanzMat(farbe),0,h*.86,0,r,h*.28,r);
  return g;
}
/* kantiger Felsbrocken */
const brocken=(par,x,y,z,sx,sy,sz,farbe,dreh)=>{ const m=teil(par,BROCKEN,farbe,x,y,z,sx,sy,sz); m.rotation.y=dreh||0; return m; };

/* ---------- Bilder ---------- */
/* Felswand: unregelmäßige Steinflächen in Blaugrau und Violett (kachelbar) */
function felsBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#5c5680'; g.fillRect(0,0,512,512);
    const F=['#6c668e','#5a5480','#767098','#645e8a','#807aa2'];
    for(let i=0;i<150;i++){ const x=zufall()*512, y=zufall()*512, r=22+zufall()*46, n=6+Math.floor(zufall()*3), P=[];
      for(let j=0;j<n;j++){ const a=j*6.283/n, q=r*(.7+zufall()*.4); P.push([Math.cos(a)*q,Math.sin(a)*q*.7]); }
      const f=F[i%F.length];
      [-512,0,512].forEach(dx=>[-512,0,512].forEach(dy=>{ g.fillStyle=f; g.strokeStyle='rgba(36,30,60,.45)'; g.lineWidth=4; g.beginPath(); P.forEach((p,j)=>g[j?'lineTo':'moveTo'](x+dx+p[0],y+dy+p[1])); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle='rgba(220,215,255,.22)'; g.lineWidth=3; g.beginPath(); g.moveTo(x+dx+P[3][0],y+dy+P[3][1]); g.lineTo(x+dx+P[4][0],y+dy+P[4][1]); g.lineTo(x+dx+P[5][0],y+dy+P[5][1]); g.stroke(); })); } });
}
/* Blick durch das offene Tor: Stollen mit warmem Tageslicht am Ende */
function stollenBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#4a4268'; g.fillRect(0,0,512,384);
    [['#5a5078',240],['#6c5c80',200],['#8a6c80',162],['#b8887a',126],['#e8b878',92]].forEach(([f,r])=>{ g.fillStyle=f; g.beginPath(); g.ellipse(256,270,r,r*1.05,0,0,7); g.fill(); });
    const l=g.createRadialGradient(256,262,6,256,262,86); l.addColorStop(0,'#fffbe0'); l.addColorStop(1,'#ffd880'); g.fillStyle=l; g.beginPath(); g.ellipse(256,262,62,72,0,0,7); g.fill();
    g.fillStyle='#6aa84a'; g.beginPath(); g.ellipse(256,324,70,16,0,0,7); g.fill();
    g.fillStyle='#8a6a58'; g.beginPath(); g.moveTo(236,318); g.lineTo(276,318); g.lineTo(400,384); g.lineTo(112,384); g.fill();
    g.strokeStyle='#6a4a28'; [[190,12],[142,16]].forEach(([a,d])=>{ g.lineWidth=d; g.beginPath(); g.moveTo(256-a,360); g.lineTo(256-a*.82,278-a*.75); g.lineTo(256+a*.82,278-a*.75); g.lineTo(256+a,360); g.stroke(); }); });
}
/* Wegtafel: zwei Wegweiser-Pfeile mit Bildzeichen (Stern, Tropfen) */
function wegBild(){
  return bild(512,400,(g)=>{ g.fillStyle='#c8a060'; g.fillRect(0,0,512,400);
    g.strokeStyle='rgba(110,70,30,.4)'; g.lineWidth=3; for(let i=0;i<14;i++){ g.beginPath(); g.moveTo(0,14+i*29); g.bezierCurveTo(150,4+i*29,340,34+i*29,512,16+i*29); g.stroke(); }
    const pfeil=(P)=>{ g.fillStyle='#f8ecc4'; g.strokeStyle='#6a4a20'; g.lineWidth=8; g.beginPath(); P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1])); g.closePath(); g.fill(); g.stroke(); };
    pfeil([[50,50],[380,50],[470,115],[380,180],[50,180]]); pfeil([[462,220],[132,220],[42,285],[132,350],[462,350]]);
    g.fillStyle='#7a4aa0'; g.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, r=i%2?22:52; g[i?'lineTo':'moveTo'](130+Math.cos(a)*r,117+Math.sin(a)*r); } g.fill();
    g.fillStyle='#3a88d8'; g.beginPath(); g.moveTo(374,240); g.bezierCurveTo(390,270,412,288,412,306); g.arc(374,306,38,0,Math.PI); g.bezierCurveTo(336,288,358,270,374,240); g.fill();
    g.strokeStyle='#8a4a20'; g.lineWidth=9; g.setLineDash([18,14]); [[200,115,350,115],[300,285,150,285]].forEach(([a,b,c,d])=>{ g.beginPath(); g.moveTo(a,b); g.lineTo(c,d); g.stroke(); }); g.setLineDash([]); });
}
/* Karo-Tischdecke */
function karoBild(){
  return bild(256,192,(g)=>{ g.fillStyle='#f6eedc'; g.fillRect(0,0,256,192); g.fillStyle='rgba(200,54,42,.5)'; for(let x=0;x<256;x+=48) g.fillRect(x,0,24,192); for(let y=0;y<192;y+=48) g.fillRect(0,y,256,24); });
}

/* ---------- Ausgang: das Steintor mit dem Zahnrad ---------- */
function zahnrad(par,r,dicke,farbe,dunkel){
  ring(par,r*.8,r*.13,farbe,0,0,0);
  const n=Math.max(8,Math.round(r*10));
  for(let i=0;i<n;i++){ const a=i*6.283/n, z=box(par,r*.22,r*.28,dicke,farbe,Math.cos(a)*r,Math.sin(a)*r,0); z.rotation.z=a-Math.PI/2; }
  for(let i=0;i<6;i++){ const a=i*Math.PI/3; strich(par,[0,0,0],[Math.cos(a)*r*.75,Math.sin(a)*r*.75,0],r*.07,dunkel); }
  flach(walze(par,r*.3,dicke*1.1,dunkel,0,0,0));
}
function baueTor(k,sc,hinten){
  const aus=new THREE.Mesh(new THREE.PlaneGeometry(9,6),basis(0xffffff,{map:stollenBild()})); aus.position.set(AX,2.9,HINTEN-4.4); hinten.add(aus);
  const st=gruppe(hinten,0,0,0);
  hell(box(st,6,.04,4.4,0x8a7468,AX,-.008,HINTEN-2.2));
  [-.6,.6].forEach(a=>hell(box(st,.09,.05,4.2,METALL,AX+a,.04,HINTEN-2.2)));
  [-1,1].forEach(s=>{ for(let i=0;i<4;i++) brocken(st,AX+s*(3.2+(i%2)*.3),.8+(i%3)*.5,HINTEN-.9-i*1.0,.75,1.6,.75,FELS[i%4],i); });
  /* Steinrahmen aus Quadern, oben ein Bogen */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{ for(let i=0;i<5;i++) box(r,i%2?.8:.94,.84,.62,i%2?RAHMEN:STEIN2,s*2.36,.43+i*.87,.1); box(r,1.12,.26,.8,STEIN2,s*2.38,.13,.15); });
  for(let i=0;i<7;i++){ const u=(i-3)/3, q=box(r,.86,.78,.66,i%2?RAHMEN:STEIN2,u*2.4,5.0-u*u*.4,.1); q.rotation.z=-u*.24; }
  box(r,3.9,.08,.9,STEIN,0,.025,.1);
  verschmelze(r); verschmelze(st);
  /* zwei kleine Zahnräder oben am Bogen */
  const klein=[-1,1].map(s=>{ const g=gruppe(r,s*1.55,5.25,.55); g.userData.lebendig=true; zahnrad(g,.46,.14,s<0?BRONZE:METALL,s<0?BRONZE2:METALL2); verschmelze(g); return g; });
  const gross=gruppe(r,0,5.65,.45); gross.userData.lebendig=true; zahnrad(gross,.58,.14,METALL,METALL2); verschmelze(gross);
  /* zwei Torflügel, Drehpunkt außen */
  const fluegel=[-1,1].map(s=>{ const f=gruppe(hinten,AX+s*1.9,0,HINTEN+.05); f.userData.lebendig=true; const m=-s*.95;
    box(f,1.88,4.5,.26,TORSTEIN,m,2.25,0);
    [.95,2.0,3.05,3.95].forEach((y,i)=>{ box(f,1.84,.06,.03,TORFUGE,m,y,.14); box(f,.06,.9,.03,TORFUGE,m+(i%2?.35:-.35),y-.5,.14); });
    [.45,4.2].forEach(y=>{ box(f,1.6,.18,.07,EISEN,-s*.84,y,.17); [.2,.7,1.25].forEach(a=>ball(f,.06,METALL,-s*a,y,.22)); });
    return f; });
  /* großes Zahnrad in der Mitte, hängt am rechten Flügel; davor steht das Zahlenschloss still */
  const rad=gruppe(fluegel[1],-1.9,2.35,.36); rad.userData.lebendig=true; zahnrad(rad,1.38,.2,BRONZE,BRONZE2);
  for(let i=0;i<6;i++){ const a=i*Math.PI/3+.52; ball(rad,.08,GOLD,Math.cos(a)*1.1,Math.sin(a)*1.1,.17); }
  verschmelze(rad);
  const halter=gruppe(fluegel[1],-1.9,2.35,.5); flach(walze(halter,.76,.1,EISEN,0,0,0)); flach(ring(halter,.76,.06,GOLD,0,0,.05)).rotation.x=0;
  const schloss=MW.zahlenschloss(halter,0,-.1,.18); schloss.scale.setScalar(1.3);
  verschmelze(halter); fluegel.forEach(verschmelze);
  [st,r,fluegel[0],fluegel[1]].forEach(ohneSchatten); /* an der Rückwand braucht es keine Schlagschatten (weniger Zeichenaufrufe) */
  const glanz=schein(hinten,'rgba(255,225,130,.4)',AX,2.4,HINTEN+1.0,1.4);
  const licht=new THREE.PointLight(0xffd8a0,.3,10,1.5); licht.position.set(AX,3.4,HINTEN+1.4); sc.add(licht);
  k.kasten(AX,-13.1,4.9,.9); /* geschlossenes Tor: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Steintor', einfach:'Tor aus Stein', steh:[AX,-11.1], durch:[AX,-15.4],
    treffer:{x:AX,y:2.4,z:-12.9,b:4.2,h:4.8,t:.9}, schildOben:[AX,4.5,-12.2], glanz:[AX,2.35,-12.5],
    bewege:(auf,t)=>{ const dreh=Math.min(1,auf/.4), a=Math.max(0,Math.min(1,(auf-.28)/.66)), w=1.75*a*a*(3-2*a);
      rad.rotation.z=-dreh*3.1; gross.rotation.z=t*.25+dreh*4; klein[0].rotation.z=-t*.32-dreh*5; klein[1].rotation.z=-t*.32-dreh*5;
      fluegel[0].rotation.y=w; fluegel[1].rotation.y=-w; glanz.visible=auf<.05; licht.intensity=.3+1.0*auf; } });
}

/* ---------- Wände ---------- */
/* Felsvorsprünge an einer Wand (lokal: x entlang der Wand, +z in den Raum). frei(x,y) = false lässt Stellen aus */
function felswand(par,halb,frei){
  const L=[];
  for(let x=-halb+.4;x<halb;x+=1.15){
    [[.25,.65,.5],[1.5,.5,.26],[3.1,.6,.22],[4.7,.6,.28],[5.9,.65,.42],[6.5,.8,.5]].forEach(([y,gr,tief],i)=>{
      if(i>0&&i<4&&zufall()<.45) return;
      const px=x+(zufall()-.5)*.8, py=y+(zufall()-.5)*.5, r=gr*(.7+zufall()*.55);
      if(frei&&!frei(px,py,r)) return;
      L.push([px,py,0,r*(1+zufall()*.4),r*(.65+zufall()*.4),tief*(.8+zufall()*.35),FELS[Math.floor(zufall()*4)],0,0,zufall()*3]); });
  }
  MW.viele(par,BROCKEN,L);
}
/* kleine Kristalle, die schräg aus der Wand wachsen */
function wandkristalle(par,x,y,farbe,gr){
  const g=gruppe(par,x,y,.36); g.scale.setScalar(gr||1);
  brocken(g,0,-.1,0,.55,.3,.3,FELS[3],x);
  [[-.28,.1,.5,.13,.62],[0,.14,0,.17,.95],[.28,.08,-.55,.12,.7],[.1,.05,-1.15,.09,.46]].forEach(([a,b,n,r,h])=>kristall(g,a,b-.12,.14,r,h,farbe,.45,n));
}
/* Holzstütze mit Fuß und Kopfband */
function stuetze(par,x){
  const g=gruppe(par,x,0,0);
  box(g,.4,6.1,.4,HOLZ,0,3.05,.32); box(g,.58,.26,.58,HOLZ3,0,.13,.34); box(g,.5,.16,.5,EISEN,0,4.2,.32);
  [-1,1].forEach(s=>strich(g,[s*.12,4.9,.4],[s*1.05,5.95,.4],.11,HOLZ2));
  [4.2].forEach(y=>[-.15,.15].forEach(a=>ball(g,.05,METALL,a,y,.59)));
}
/* kleine blaue Hängelaterne hoch oben am Balken (nur Licht, kein Gegenstand) */
function haengeLicht(par,x){
  const g=gruppe(par,x,0,.9);
  strich(g,[0,6.0,-.5],[0,6.0,0],.07,HOLZ3); strich(g,[0,6.0,0],[0,5.45,0],.022,EISEN);
  kegel(g,.27,.2,EISEN,0,5.36,0); box(g,.28,.34,.28,basis(0xa8e4ff),0,5.1,0); box(g,.36,.07,.36,EISEN,0,4.9,0);
  [-.14,.14].forEach(a=>[-.14,.14].forEach(c=>box(g,.04,.38,.04,EISEN,a,5.1,c)));
  schein(g,'rgba(110,180,255,.6)',0,5.1,.1,2.1);
}

/* ---------- Schienen und die fahrende Steinlore (nur ganz hinten) ---------- */
function schienen(par,x1,x2,z){
  const g=gruppe(par,0,0,0), n=Math.round((x2-x1)/.7);
  for(let i=0;i<=n;i++) hell(box(g,.26,.07,1.3,HOLZ3,x1+i*(x2-x1)/n,.035,z));
  [-.42,.42].forEach(c=>hell(box(g,x2-x1+.3,.09,.09,METALL,(x1+x2)/2,.11,z+c)));
  [x1-.2,x2+.2].forEach(x=>{ box(g,.28,.55,1.3,HOLZ2,x,.28,z); [-.42,.42].forEach(c=>ball(g,.13,EISEN,x,.4,z+c)); });
  verschmelze(g);
}
function steinlore(k,sc){
  const o=gruppe(sc,-9.5,0,-12.45); o.userData.lebendig=true;
  const w=gruppe(o,0,0,0);
  box(w,1.9,.12,.98,HOLZ3,0,.48,0);
  [-.5,.5].forEach(c=>{ box(w,1.9,.62,.1,HOLZ,0,.85,c); box(w,2.0,.11,.14,EISEN,0,1.17,c); });
  [-.92,.92].forEach(a=>{ box(w,.1,.62,1.05,HOLZ2,a,.85,0); box(w,.14,.11,1.1,EISEN,a,1.17,0); });
  [[-.55,1.2,.12,.42],[.05,1.32,-.1,.5],[.58,1.2,.1,.4],[-.15,1.18,.24,.32],[.4,1.38,.14,.28]].forEach(([a,y,c,r],i)=>brocken(w,a,y,c,r,r*.75,r*.8,i%2?0x8c8890:0x6c6870,i));
  verschmelze(w);
  const raeder=[]; [-.62,.62].forEach(a=>[-.46,.46].forEach(c=>{ const r=gruppe(o,a,.38,c); r.userData.lebendig=true; flach(walze(r,.24,.1,EISEN,0,0,0)); box(r,.34,.06,.12,METALL,0,0,0); verschmelze(r); raeder.push(r); }));
  k.anim.push(t=>{ const x=-9.6+Math.sin(t*.32)*6.0; o.position.x=x; raeder.forEach(r=>r.rotation.z=-x/.24); });
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function fass(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.62,.52,.7,HOLZ,0,.35,0); rohr(g,.52,.62,.7,HOLZ,0,1.05,0); walze(g,.47,.06,HOLZ2,0,1.41,0);
  [.14,.55,.85,1.28].forEach(y=>flach(ring(g,y>.4&&y<1?.61:.55,.04,EISEN,0,y,0)));
}
function kiste(par,x,y,z,gr,dreh){
  const g=gruppeDreh(par,x,y,z,dreh); box(g,gr,gr,gr,HELLHOLZ,0,gr/2,0);
  [-1,1].forEach(s=>{ [.06,.94].forEach(h=>box(g,gr+.06,gr*.13,.06,HOLZ2,0,gr*h,s*gr/2)); box(g,gr*.12,gr,.07,HOLZ2,s*gr*.44,gr/2,gr/2); const q=box(g,gr*1.1,gr*.1,.04,HOLZ,0,gr/2,s*(gr/2+.01)); q.rotation.z=.72; });
}
/* Tropfstein-Gruppe: stumpfe, runde Felskegel */
function tropfstein(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  [[0,0,.5,1.5],[.55,.2,.34,.9],[-.48,.28,.3,.7]].forEach(([a,c,r,h],i)=>{ rohr(g,r*.28,r,h,FELS[(i+2)%4],a,h/2,c,8); ball(g,r*.29,FELS[(i+2)%4],a,h,c); });
  brocken(g,.15,.12,.55,.28,.18,.24,FELS[1],x);
}
function felshaufen(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  brocken(g,0,.4,0,.75,.55,.62,FELS[0],x); brocken(g,.72,.24,.2,.42,.34,.4,FELS[1],z); brocken(g,-.62,.2,.3,.36,.3,.34,FELS[2],x+z); brocken(g,.05,.85,-.05,.34,.26,.3,FELS[2],1);
}
/* Höhlenpilze, schwach leuchtend, mit unregelmäßig verteilten Tupfen (nie paarweise wie Augen) */
function leuchtpilze(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  [[0,0,.34,.75],[.42,.18,.22,.46],[-.38,.22,.2,.38],[.1,.45,.14,.24]].forEach(([a,c,r,h],i)=>{ const f=i%2?0x3c8e8a:0x56709e;
    rohr(g,r*.28,r*.38,h,0xd8d0c0,a,h/2,c,8); ball(g,r,mat(f,{emissive:f,emissiveIntensity:.12}),a,h,c,1,.55,1);
    /* [Richtung, Abstand von der Mitte, Größe] */
    [[.3,.15,.15],[2.2,.65,.09],[3.9,.5,.12],[5.4,.75,.07]].forEach(([w,q,d])=>{ const u=w+i*1.9; ball(g,r*d,0xc8dcd8,a+Math.cos(u)*r*q,h+r*.55*Math.sqrt(1-q*q),c+Math.sin(u)*r*q,1,.45,1); }); });
}
function eimer(par,x,y,z){
  const g=gruppe(par,x,y,z); rohr(g,.34,.26,.5,HOLZ,0,.25,0,12); [.08,.42].forEach(h=>flach(ring(g,h>.2?.34:.28,.03,EISEN,0,h,0))); ring(g,.32,.025,EISEN,0,.5,0,Math.PI);
}
function seilrolle(par,x,z){
  const g=gruppe(par,x,0,z); [0,1,2].forEach(i=>flach(ring(g,.42-i*.05,.075,0xd0aa68,0,.08+i*.12,0))); strich(g,[.4,.08,0],[.8,.07,.3],.06,0xd0aa68);
}
/* Wasserbecken mit kleinem Wasserfall aus der rechten Wand */
function quellbecken(k,sc,par,x,z){
  const g=gruppe(par,x,0,z);
  hell(walze(g,1,.1,0x3a90c8,0,.06,0)).scale.set(1.15,.1,1.6);
  for(let i=0;i<15;i++){ const a=i*6.283/15; brocken(g,Math.cos(a)*1.22,.18,Math.sin(a)*1.68,.34,.26,.34,FELS[i%4],i); }
  /* Fels vom Boden bis an die Wand, oben ein Überhang, aus dem das Wasser quillt */
  brocken(g,1.5,1.0,0,.4,1.4,.9,FELS[3],1.1); brocken(g,1.4,2.45,0,.62,.36,.75,FELS[1],.4); brocken(g,1.55,2.95,.15,.5,.55,.8,FELS[0],2.0);
  [-1,1].forEach(s=>brocken(g,1.38,1.75,s*.62,.42,.8,.32,FELS[s>0?2:1],s));
  const wm=basis(0x9ad8ff,{transparent:true,opacity:.7,depthWrite:false});
  /* drei schmale runde Stränge */
  [[-.2,.055,0],[.02,.085,-.04],[.23,.045,.03]].forEach(([c,r,a])=>{ const m=hell(walze(sc,r,2.15,wm,x+.92+a,1.17,z+c)); m.rotation.z=-.11; hell(ball(sc,r*1.5,wm,x+.8+a,.14,z+c,1,.6,1)); });
  const tr=basis(0xe8f8ff), tropfen=[0,1,2,3,4].map(i=>hell(ball(sc,.065,tr,x+.88,1,z)));
  const welle=[0,1].map(()=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(1,.025,4,24),basis(0xd8f4ff,{transparent:true,opacity:.5,depthWrite:false})); m.rotation.x=Math.PI/2; m.position.set(x+.6,.13,z); sc.add(m); return m; });
  k.anim.push(t=>{ tropfen.forEach((d,i)=>{ const u=(t*.9+i/5)%1; d.position.set(x+1.0-u*.24-(i%2)*.04,2.2-u*u*2.05,z+((i*3)%5-2)*.11); });
    welle.forEach((w,i)=>{ const u=(t*.55+i*.5)%1; w.scale.set(.15+u*.4,.15+u*.6,1); w.material.opacity=.6*(1-u); }); });
}
/* Seilwinde mit Kurbel: der Eimer fährt auf und ab */
function winde(k,sc,par,x,z){
  const g=gruppe(par,x,0,z);
  [-.9,.9].forEach(a=>{ box(g,.22,3.0,.22,HOLZ,a,1.5,0); box(g,.3,.18,.9,HOLZ3,a,.09,0); strich(g,[a,.2,.4],[a,1.0,0],.06,HOLZ2); strich(g,[a,.2,-.4],[a,1.0,0],.06,HOLZ2); });
  box(g,2.2,.22,.3,HOLZ3,0,3.05,0); walze(g,.1,.12,METALL2,0,2.88,0);
  rohr(g,.72,.78,.5,STEIN2,0,.25,0,10); walze(g,.58,.04,SCHWARZ,0,.51,0); flach(ring(g,.68,.1,STEIN,0,.5,0));
  const rolle=gruppe(sc,x,2.68,z); rolle.userData.lebendig=true; flach(walze(rolle,.22,.14,HELLHOLZ,0,0,0)); box(rolle,.36,.06,.17,HOLZ3,0,0,0); box(rolle,.06,.36,.17,HOLZ3,0,0,0); verschmelze(rolle);
  const seil=walze(sc,.025,1,0xd0aa68,x,2,z), e=gruppe(sc,x,1,z); e.userData.lebendig=true; eimer(e,0,0,0); verschmelze(e);
  k.anim.push(t=>{ const y=1.15+Math.sin(t*.6)*.55; e.position.y=y; seil.scale.y=2.5-(y+.8); seil.position.y=(2.5+y+.8)/2; rolle.rotation.z=y*4.5; });
}

/* ---------- Zwerge bei der Arbeit ---------- */
/* Hammer in der rechten Hand (runder Kopf aus Holz: Werkzeug) */
function hammer(arm){ const g=gruppe(arm,.16,-.6,.02); strich(g,[0,0,0],[0,-.06,.55],.04,HELLHOLZ); box(g,.2,.34,.2,METALL2,0,-.06,.58); box(g,.22,.07,.22,METALL,0,.11,.58); verschmelze(g); }
const wenigSchatten=f=>{ [f.kopf,f.armL,f.armR].forEach(ohneSchatten); };
function zwerge(k,sc){
  const v=gruppe(sc,0,0,0);
  /* 1: Schmied am Amboss */
  const a=MW.zwerg(k,sc,12.4,-7.5,Math.PI/2,{ farbe:ROT, ruhig:true, gr:1.08 }); hammer(a.armR); wenigSchatten(a);
  rohr(v,.42,.5,.55,HOLZ2,13.5,.28,-7.5,10); box(v,.45,.2,.5,EISEN,13.5,.66,-7.5); box(v,.95,.2,.6,METALL2,13.5,.86,-7.5); const hrn=kegel(v,.2,.45,METALL2,14.15,.86,-7.5); hrn.rotation.z=-Math.PI/2; hrn.scale.z=.2;
  const funken=[0,1,2,3,4].map(i=>hell(ball(sc,.045,basis(i%2?0xffe060:0xffa030),13.3,1,-7.5)));
  k.anim.push(t=>{ const u=(t*1.15)%1, w=u<.7?u/.7:1-(u-.7)/.3; a.armR.rotation.x=-.85-w*1.15; a.kopf.rotation.x=.12-w*.08;
    funken.forEach((f,i)=>{ const s=u<.35?u/.35:1; f.visible=u<.35; f.position.set(13.3+Math.cos(i*1.7)*s*.7, 1.0+s*.55-s*s*.4, -7.5+Math.sin(i*2.3)*s*.6); }); });
  k.kasten(13.1,-7.5,2.4,1.2);
  /* 2: Zwergin klopft einen Stein zurecht */
  const b=MW.zwerg(k,sc,-14.9,6.6,Math.PI/2-.25,{ farbe:0x3a8c56, bart:null, ruhig:true, gr:1.05 }); hammer(b.armR); wenigSchatten(b);
  brocken(v,-13.8,.45,6.85,.55,.5,.55,0x9a94a8,.7); brocken(v,-13.4,.12,7.55,.2,.14,.2,0x9a94a8,2);
  k.anim.push(t=>{ b.armR.rotation.x=-.9-Math.abs(Math.sin(t*3.1+1))*.8; b.kopf.rotation.y=Math.sin(t*.6)*.3; });
  k.kasten(-14.35,6.8,2.0,1.4);
  /* 3: Zwerg kehrt den Boden */
  const c=MW.zwerg(k,sc,9.3,8.6,-.5,{ farbe:BLAU, ruhig:true, gr:1.1 }); wenigSchatten(c);
  const besen=gruppe(c.rumpf,.1,.95,.4); besen.userData.lebendig=true; strich(besen,[.18,.28,-.2],[-.08,-.7,.42],.04,HELLHOLZ); rohr(besen,.07,.24,.34,0xd8b050,-.12,-.8,.47,10).scale.z=.55; verschmelze(besen);
  k.anim.push(t=>{ const s=Math.sin(t*2.4); c.rumpf.rotation.y=s*.28; c.armR.rotation.x=-.75+s*.1; c.armL.rotation.x=-.7-s*.1; c.armL.rotation.z=.35; });
  k.kreis(9.3,8.7,.75);
  /* 4 und 5: laufende Zwerge (mit Sack und mit Eimer) */
  const geher=(punkte,tempo,start,opt,trag)=>{ const o=gruppe(sc,0,0,0); o.userData.lebendig=true; const z=MW.zwerg(k,o,0,0,Math.PI/2,Object.assign({ ruhig:true },opt)); wenigSchatten(z); trag(z);
    laeufer(k,o,punkte,tempo,start,9); k.anim.push(t=>{ z.armL.rotation.x=Math.sin(t*6+start)*.5; }); };
  geher([[-9.5,-8.9],[-2.2,-8.9],[.4,-6.4],[-3.4,-1.9],[-9.0,-3.0],[-10.8,-6.4]],1.3,0,{ farbe:ORANGE, gr:1.0 },z=>{ const s=gruppe(z.rumpf,0,1.3,-.45); ball(s,.38,0xc8a468,0,0,0,1,1.1,.85); kegel(s,.16,.25,0xc8a468,0,.46,0); flach(ring(s,.1,.03,ROT,0,.4,0)); verschmelze(s); });
  geher([[-8.6,10.2],[-.8,9.0],[1.2,11.2],[-5.2,11.9]],1.1,6,{ farbe:0x8a4aa8, bart:null, gr:1.0 },z=>{ z.armR.rotation.x=-.35; const e=gruppe(z.armR,.3,-1.22,.02); e.scale.setScalar(.75); eimer(e,0,0,0); verschmelze(e); });
  verschmelze(v);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene; formen();
  const boden=MW.kornBild('#8a7a84',['rgba(190,175,200,.35)','rgba(60,44,60,.28)','rgba(150,120,100,.35)']);
  const h=MW.huelle(k,{ B,T,H, himmelLicht:0xdce6ff, grund:0x5a4660, staerke:.8, sonne:0xfff0dc, sonneStaerke:.4,
    wandBild:felsBild(), bodenBild:boden, bodenWdh:[4,3], leiste:0x45405e, sockel:0, oeffnung:{x:AX,b:3.8,h:4.5} });
  sc.background=new THREE.Color(0x1c1830);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTor(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const rw=gruppe(hinten,0,0,HINTEN);
  felswand(rw,B/2,(x,y,r)=>!(Math.abs(x-AX)<3.0+r&&y<5.7+r*.4) && !(x+r>7.7&&x-r<16.6&&y>1.2&&y<4.9));
  const dh=gruppe(rw,0,0,0);
  [-17.55,-12.6,-5.4,12.2,17.55].forEach(x=>stuetze(dh,x)); stuetze(dh,-.35); stuetze(dh,6.4);
  box(dh,17.4,.34,.46,HOLZ3,-9,6.1,.34); box(dh,11.4,.34,.46,HOLZ3,12.1,6.1,.34);
  [-9,-2.9,12.3].forEach(x=>haengeLicht(dh,x));
  [[-15.2,3.2,0xb070f0,1.1],[-10.4,2.1,0x7ac8f0,.9],[-7.2,4.0,0xf08ac0,.95],[-2.9,2.6,0x68d8c0,1.05],[7.2,2.5,0xb070f0,.75],[17,3.0,0x7ac8f0,.8]].forEach(e=>wandkristalle(dh,e[0],e[1],e[2],e[3]));
  verschmelze(dh);
  /* ---------- Seitenwände ---------- */
  [[links,-B/2,Math.PI/2,[[-9.5,2.4,0x7ac8f0,1.15],[-3.2,3.8,0xf08ac0,.9],[2.8,1.9,0xb070f0,1.0],[8.6,3.3,0x68d8c0,1.1]]],
   [rechts,B/2,-Math.PI/2,[[-9,3.4,0xf08ac0,1.0],[3.6,2.8,0x7ac8f0,1.15],[9.4,2.0,0xb070f0,.95],[-4.8,4.4,0x68d8c0,.8]]]].forEach(([w,x,dreh,kr])=>{
    const g=gruppeDreh(w,x,0,0,dreh);
    felswand(g,T/2);
    const d=gruppe(g,0,0,0);
    [-12.6,-6.4,0,6.4,12.6].forEach(a=>stuetze(d,a)); box(d,T,.34,.46,HOLZ3,0,6.1,.34);
    [-9.5,-3.2,3.2,9.5].forEach(a=>haengeLicht(d,a));
    kr.forEach(e=>wandkristalle(d,e[0],e[1],e[2],e[3]));
    verschmelze(d); ohneSchatten(d); });
  ohneSchatten(dh);
  [-12.6,-6.4,0,6.4,12.6].forEach(z=>[-1,1].forEach(s=>k.kreis(s*17.65,z,.35)));
  /* Funkeln an den Wandkristallen */
  [[hinten,-15.2,4.0,-12.9],[hinten,-2.9,3.4,-12.9],[links,-17.4,3.2,9.5],[links,-17.4,3.4,-9.6],[rechts,17.4,3.6,-3.6]].forEach((e,i)=>{ const s=schein(e[0],'rgba(220,240,255,.85)',e[1],e[2],e[3],.6);
    k.anim.push(t=>{ const q=Math.max(0,Math.sin(t*1.7+i*2.2)); s.scale.setScalar(.15+q*q*q*.85); }); });

  /* ---------- Schienen und Steinlore ganz hinten ---------- */
  schienen(sc,-16.6,-2.6,-12.45); steinlore(k,sc); k.kasten(-9.6,-12.45,15.4,1.35);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* rechts vom Tor */
  tropfstein(v,6.9,-12.5,.95); k.kreis(6.9,-12.5,.85);
  leuchtpilze(v,16.9,-12.4,1.2); k.kreis(16.9,-12.4,.75);
  /* rechte Seite */
  fass(v,17.0,-9.6); k.kreis(17.0,-9.6,.66);
  quellbecken(k,sc,v,16.45,-3.0); k.kasten(16.5,-3.0,3.0,4.0);
  leuchtpilze(v,17.0,.4,1.0); k.kreis(17.0,.4,.65);
  winde(k,sc,v,16.2,6.2); k.kasten(16.2,6.2,2.2,1.7);
  kiste(v,16.9,0,9.2,1.2,.1); kiste(v,16.9,1.2,9.3,.85,-.35); kiste(v,16.6,0,10.7,.95,-.2); k.kasten(16.75,9.9,1.6,2.8);
  /* linke Seite */
  tropfstein(v,-16.8,-9.8,1.15); k.kreis(-16.8,-9.8,1.0);
  fass(v,-17.0,-2.4); k.kreis(-17.0,-2.4,.66); fass(v,-16.9,-1.0); k.kreis(-16.9,-1.0,.66);
  leuchtpilze(v,-16.9,1.2,1.15); k.kreis(-16.9,1.2,.75);
  kiste(v,-16.9,0,3.8,1.15,-.1); kiste(v,-16.9,1.15,3.7,.8,.4); k.kreis(-16.9,3.8,.85);
  felshaufen(v,-16.6,9.9,1.1); k.kreis(-16.6,9.9,1.25);
  /* vorn (niedrig) */
  felshaufen(v,-12.4,12.3,.9); k.kasten(-12.4,12.3,2.4,1.4);
  seilrolle(v,-7.6,12.5); k.kreis(-7.5,12.55,.7);
  tropfstein(v,4.6,12.2,.8); k.kreis(4.6,12.25,.8);
  kiste(v,8.0,0,12.35,.9,.15); eimer(v,9.2,0,12.4); k.kasten(8.5,12.38,2.3,1.1);
  leuchtpilze(v,12.6,12.2,1.1); k.kreis(12.6,12.3,.75);
  felshaufen(v,16.2,12.2,.9); k.kasten(16.2,12.2,2.2,1.5);
  /* in der Fläche */
  tropfstein(v,-9.6,6.6,.9); k.kreis(-9.6,6.7,.95);
  felshaufen(v,.9,6.7,.5); k.kreis(.95,6.75,.62);
  leuchtpilze(v,-16.95,7.4,.7); k.kreis(-16.95,7.55,.5);
  felshaufen(v,12.9,-1.9,.65); k.kreis(12.9,-1.85,.8);
  fass(v,-3.2,-6.6); k.kreis(-3.2,-6.6,.66); eimer(v,-2.2,0,-6.4); k.kreis(-2.2,-6.4,.4);
  seilrolle(v,6.6,-8.4); k.kreis(6.7,-8.35,.65);
  /* kurzer alter Schienenrest (flach, begehbar) im vorderen Teil */
  const rest=gruppeDreh(v,-.7,0,5.2,.5);
  [-.9,-.3,.3,.9].forEach((x,i)=>hell(box(rest,.22,.05,1.0,HOLZ3,x,.025,0)).rotation.y=(i%2?.08:-.06));
  [-.3,.3].forEach((c,i)=>hell(box(rest,i?2.3:1.9,.05,.07,METALL2,i?0:-.2,.075,c)));
  verschmelze(v);
  /* Kiesel am Boden (flach, grau) und niedrige Felsen außerhalb des Raums */
  const kies=[], aussen=[];
  for(let i=0;i<170;i++){ const x=(zufall()-.5)*34, z=(zufall()-.5)*25.5, r=.05+zufall()*.08; kies.push([x,r*.25,z,r*1.3,r*.5,r,FELS[i%4],zufall()*3]); }
  for(let i=0;i<90;i++){ const s=i%2?1:-1, x=s*(20+zufall()*13), z=-15+zufall()*40, r=.35+zufall()*.8; aussen.push([x,r*.2,z,r,r*.55,r*.85,FELS[i%4],zufall()*3]); }
  for(let i=0;i<40;i++){ const x=-30+zufall()*60, z=17+zufall()*18, r=.3+zufall()*.6; aussen.push([x,r*.2,z,r,r*.5,r*.85,FELS[i%4],zufall()*3]); }
  /* kleine Kieselnester vorn (abseits der Verstecke) */
  [[1.2,5.0],[-1.9,8.0],[.2,10.2],[3.4,9.9],[-3.0,2.0],[1.8,1.2]].forEach(([x,z],n)=>{ for(let i=0;i<7;i++){ const r=.05+zufall()*.09; kies.push([x+(zufall()-.5)*1.1,r*.25,z+(zufall()-.5)*.8,r*1.3,r*.5,r,FELS[(i+n)%4],zufall()*3]); } });
  MW.viele(sc,BROCKEN,kies); MW.viele(sc,BROCKEN,aussen);

  /* ---------- Zwerge, Maus ---------- */
  zwerge(k,sc);
  maeuschen(k,[[10.2,10.4],[14.2,10.0],[14.0,8.2],[11.4,7.2]],1.4,0);

  /* ---------- Licht: vier blaue Laternen (mit Torlicht und Grubenlaterne sechs Punktlichter) ---------- */
  flacker(k,-9.5,4.8,-10.6,0x78b4ff,.5,14); flacker(k,11.5,4.8,-10.4,0x88c0ff,.45,14);
  flacker(k,-14.4,4.6,3.4,0x78b0ff,.5,15); flacker(k,14.4,4.6,3.0,0x80b8ff,.5,15);

  return { tuer, start:[0,-.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-14.8,-8.4],[-6.0,-9.8],[-1.4,-10.4],[7.0,-10.2],[15.2,-7.4],[-12.8,-1.6],[-6.4,-3.4],[2.4,-4.6],[6.2,-2.6],[13.4,-.2],
  [-14.2,10.0],[-8.4,2.4],[-1.0,3.4],[8.8,1.2],[14.2,4.0],[-10.6,9.4],[-3.8,12.2],[2.4,8.8],[12.6,9.6],[6.6,10.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.4, z:-6.3, steh:[-8.0,-4.4], r:1.0, treffer:[1.9,3.2,1.8], baue(g,k){ /* 1 Grubenlaterne: große Laterne auf einem Holzklotz */
      rohr(g,.78,.9,.7,HOLZ,0,.35,0,12); walze(g,.76,.05,HELLHOLZ,0,.72,0); flach(ring(g,.45,.025,HOLZ,0,.75,0)); flach(ring(g,.84,.05,EISEN,0,.18,0));
      const MESSING=0xd8a030;
      walze(g,.56,.24,MESSING,0,.87,0); walze(g,.44,.1,EISEN,0,1.03,0);
      hell(rohr(g,.4,.4,1.0,basis(0xffdc78,{transparent:true,opacity:.72,depthWrite:false}),0,1.58,0,12));
      const fl=gruppe(g,0,1.25,0); fl.userData.lebendig=true; hell(ball(fl,.17,basis(0xff9a18),0,.25,0,1,1.8,1)); hell(ball(fl,.09,basis(0xfff4b0),0,.18,.1,1,1.6,1));
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+.4; walze(g,.04,1.1,EISEN,Math.cos(a)*.45,1.6,Math.sin(a)*.45); }
      [1.28,1.9].forEach(y=>flach(ring(g,.45,.025,EISEN,0,y,0)));
      walze(g,.52,.12,MESSING,0,2.16,0); kegel(g,.58,.42,MESSING,0,2.43,0); walze(g,.14,.14,EISEN,0,2.67,0); ring(g,.34,.05,EISEN,0,2.72,0,Math.PI);
      schein(g,'rgba(255,200,90,.6)',0,1.6,.2,2.6);
      k.anim.push(t=>{ fl.scale.y=1+Math.sin(t*11)*.12+Math.sin(t*6.3)*.07; });
      flacker(k,-8.4,2.0,-5.4,0xffb850,.55,8); } },
  { x:-5.3, z:-.1, dreh:.18, steh:[-4.9,2.0], kasten:[3.3,1.9], treffer:[3.1,2.1,1.7], baue(g,k){ /* 2 Schubkarre mit Edelsteinen */
      const W=0xb0743a;
      box(g,1.7,.12,1.05,HOLZ2,-.1,.66,0);
      [-1,1].forEach(s=>{ const q=box(g,2.0,.66,.1,W,-.1,1.0,s*.6); q.rotation.x=s*.2; box(g,2.12,.1,.14,HOLZ2,-.1,1.33,s*.68); });
      [[-1.07,.34],[.87,-.34]].forEach(([a,n])=>{ const q=box(g,.1,.66,1.2,W,a,1.0,0); q.rotation.z=n; });
      [-.45,.45].forEach(c=>{ strich(g,[1.15,.42,c*.55],[-.5,.62,c],.07,HOLZ3); strich(g,[-.5,.62,c],[-1.6,1.0,c*1.15],.075,HELLHOLZ); strich(g,[-1.4,.93,c*1.1],[-1.68,1.03,c*1.17],.1,HOLZ3); strich(g,[-.65,.65,c],[-.85,.04,c*1.15],.07,HOLZ3); });
      flach(walze(g,.42,.2,HOLZ3,1.15,.42,0)); flach(ring(g,.42,.065,EISEN,1.15,.42,0)).rotation.x=0; flach(walze(g,.1,.62,METALL,1.15,.42,0)); [0,1,2].forEach(i=>{ const q=box(g,.7,.07,.24,HELLHOLZ,1.15,.42,0); q.rotation.z=i*1.047; });
      /* Haufen aus rohen Edelsteinen */
      brocken(g,-.1,1.12,0,.88,.3,.52,0x6a6280,.3);
      const F=[0xf0507a,0x40b0f0,0x70d868,0xf8d040,0xb070f0,0x50d8d0];
      for(let i=0;i<17;i++){ const x=-.1+((i*7)%11-5)*.15, z=((i*5)%7-3)*.13, y=1.26+(1-Math.abs(x+.1)/.9)*.26-Math.abs(z)*.2; const m=brocken(g,x,y,z,.19,.2,.18,glanzMat(F[i%6]),i); m.rotation.z=i*.7; }
      [[-.45,1.4,.05,.5],[.15,1.48,-.1,-.3],[.5,1.35,.15,-.8]].forEach(([x,y,z,n],i)=>kristall(g,x,y,z,.13,.55,F[(i*2+1)%6],0,n));
      schein(g,'rgba(255,240,200,.28)',-.1,1.5,.3,1.8); } },
  { x:9.9, z:HINTEN, wand:'hinten', steh:[9.9,-11.35], kasten:[3.9,1.2], treffer:[3.8,3.0,1.0], trefferY:1.4, baue(g,k){ /* 3 Werkzeugbrett */
      const Z=.62;
      box(g,3.5,2.6,.16,HELLHOLZ,0,2.95,Z); [1.6,4.3].forEach(y=>box(g,3.74,.18,.28,HOLZ3,0,y,Z+.02)); [-1.8,1.8].forEach(x=>box(g,.18,2.86,.28,HOLZ3,x,2.95,Z+.02));
      [-.7,.5].forEach(x=>box(g,.03,2.5,.02,HOLZ,x,2.95,Z+.09)); [-1.5,1.5].forEach(x=>strich(g,[x,3.8,.1],[x,3.8,Z],.1,HOLZ3));
      const fertig=()=>ohneSchatten(g);
      const v=Z+.2, haken=(x,y)=>{ flach(walze(g,.05,.2,EISEN,x,y,Z+.14)); ball(g,.075,GOLD,x,y,Z+.25); };
      /* Hammer */
      haken(-1.35,3.95); strich(g,[-1.35,3.9,v],[-1.35,2.8,v],.075,HOLZ); box(g,.66,.3,.24,METALL2,-1.35,3.85,v); box(g,.1,.34,.28,METALL,-1.66,3.85,v);
      /* Schaufel mit rundem Blatt */
      haken(-.6,4.05); ring(g,.15,.045,HOLZ2,-.6,3.9,v); strich(g,[-.6,3.76,v],[-.6,2.75,v],.065,HOLZ); box(g,.5,.42,.07,BLAU,-.6,2.52,v); ball(g,.25,BLAU,-.6,2.31,v,1,.75,.14);
      /* Zange */
      haken(.1,3.95); [-1,1].forEach(s=>{ strich(g,[.1-s*.12,3.9,v],[.1+s*.08,3.4,v],.05,EISEN); strich(g,[.1+s*.08,3.4,v],[.1+s*.24,2.7,v],.065,ROT); }); ball(g,.08,METALL,.1,3.5,v+.04);
      /* Lupe */
      haken(.85,4.0); ring(g,.34,.065,GOLD,.85,3.55,v); flach(walze(g,.3,.03,0xbfe8f4,.85,3.55,v-.04)); strich(g,[.85,3.2,v],[.85,2.6,v],.085,HOLZ3);
      /* Handfeger und Maßband */
      haken(1.45,3.95); strich(g,[1.45,3.9,v],[1.45,3.1,v],.08,GRUEN); box(g,.42,.22,.16,GRUEN,1.45,3.0,v); for(let i=0;i<6;i++) box(g,.05,.42,.1,0xe8c458,1.28+i*.07,2.7,v);
      /* Brettchen mit Dosen und Handschuhen */
      box(g,3.2,.1,.42,HOLZ2,0,1.98,Z+.26);
      [[-1.2,ROT],[-.75,GELB],[-.3,BLAU]].forEach(([x,f])=>{ walze(g,.16,.34,f,x,2.2,Z+.28); walze(g,.17,.06,CREME,x,2.39,Z+.28); });
      [[.55,0],[1.05,.1]].forEach(([x,d])=>{ ball(g,.18,0xa86830,x,2.14+d*.2,Z+.3,1,.7,.9); ball(g,.07,0xa86830,x+.17,2.12,Z+.34,1.2,.8,1); box(g,.2,.1,.24,CREME,x-.18,2.14,Z+.3); });
      fertig(); } },
  { x:9.4, z:-5.3, dreh:-.16, steh:[9.0,-3.0], kasten:[3.4,2.4], treffer:[2.9,2.9,1.9], baue(g,k){ /* 4 Kristall-Lore */
      [-.9,-.3,.3,.9].forEach((x,i)=>box(g,.28,.08,1.8,HOLZ3,x*1.45,.04,0));
      [-.58,.58].forEach(c=>box(g,3.1,.1,.1,METALL,0,.13,c));
      [-.75,.75].forEach(x=>{ [-.62,.62].forEach(c=>{ flach(walze(g,.34,.14,EISEN,x,.52,c)); flach(walze(g,.12,.18,GOLD,x,.52,c)); }); flach(walze(g,.07,1.3,METALL2,x,.52,0)); });
      const M=0x4a76a0, M2=0x36597e;
      box(g,1.9,.16,1.0,M2,0,.78,0);
      [-1,1].forEach(s=>{ const q=box(g,2.35,.95,.12,M,0,1.24,s*.6); q.rotation.x=s*.2; box(g,2.55,.16,.2,METALL,0,1.72,s*.71); const e=box(g,.12,.95,1.28,M2,s*1.14,1.24,0); e.rotation.z=-s*.24; box(g,.2,.16,1.6,METALL,s*1.27,1.72,0); });
      [-.75,0,.75].forEach(x=>[1.0,1.5].forEach(y=>ball(g,.06,GOLD,x,y,.68+(y-1.24)*.2)));
      const F=[0x40b0f0,0xf0507a,0x70d868,0xb070f0,0x50d8d0];
      brocken(g,0,1.55,0,1.0,.3,.5,0x6a6280,.2);
      [[-.75,.15,.22,.95,.35],[-.3,-.15,.27,1.25,.1],[.2,.15,.24,1.05,-.15],[.68,-.1,.2,.9,-.45],[-.05,.35,.15,.7,.05],[.45,.35,.13,.62,-.3],[-.6,-.3,.15,.7,.5]].forEach(([x,z,r,hh,n],i)=>kristall(g,x,1.6,z,r,hh,F[i%5],z*.5,n));
      schein(g,'rgba(190,220,255,.3)',0,2.2,.3,2.6); } },
  { x:-11.7, z:1.7, steh:[-10.9,3.6], r:1.05, treffer:[2.5,3.8,1.8], baue(g,k){ /* 5 Mützenständer */
      walze(g,.78,.16,HOLZ3,0,.08,0); walze(g,.55,.14,HOLZ2,0,.22,0); walze(g,.12,3.2,HELLHOLZ,0,1.8,0); ball(g,.17,GOLD,0,3.45,0);
      const muetze=(x,y,z,f,n)=>{ const m=gruppe(g,x,y,z); m.rotation.z=n; walze(m,.37,.14,CREME,0,0,0); kegel(m,.34,.62,f,0,.38,0); const s=kegel(m,.13,.34,f,-Math.sign(n||1)*.12,.74,0); s.rotation.z=Math.sign(n||1)*.9; ball(m,.1,WEISS,-Math.sign(n||1)*.29,.82,0); };
      [[-1,2.55,.15,ROT],[1,2.15,.1,BLAU],[-1,1.35,.25,0x4aaa48],[1,1.05,.3,0x9a52c0]].forEach(([s,y,z,f])=>{ strich(g,[0,y-.35,0],[s*.85,y-.05,z],.07,HOLZ); ball(g,.09,HOLZ3,s*.85,y-.04,z); muetze(s*.86,y,z,f,-s*.2); });
      muetze(0,3.55,0,GELB,.08); } },
  { x:14.65, z:HINTEN, wand:'hinten', steh:[14.4,-11.35], kasten:[3.5,1.2], treffer:[3.3,3.5,1.0], trefferY:1.5, baue(g,k){ /* 6 Wegtafel der Zwerge */
      box(g,2.9,2.35,.18,HOLZ2,0,2.9,.62); MW.tafel(g,wegBild(),2.7,2.12,0,2.9,.72);
      [1.74,4.06].forEach(y=>box(g,3.14,.17,.28,HOLZ3,0,y,.64)); [-1.5,1.5].forEach(x=>{ box(g,.17,2.48,.28,HOLZ3,x,2.9,.64); [1.8,4.0].forEach(y=>ball(g,.09,GOLD,x,y,.82)); strich(g,[x,3.5,.1],[x,3.5,.6],.1,HOLZ3); });
      /* kleines Dach mit Zwergenmütze als Zeichen */
      [-1,1].forEach(s=>{ const d=box(g,1.9,.18,.55,0x8a3a2a,s*.83,4.42,.66); d.rotation.z=-s*.24; });
      kegel(g,.2,.42,ROT,0,4.95,.7); walze(g,.23,.09,CREME,0,4.74,.7); ball(g,.07,WEISS,0,5.19,.7); ohneSchatten(g); } },
  { x:-4.3, z:5.7, steh:[-3.4,7.8], r:1.35, treffer:[2.7,3.1,2.4], baue(g,k){ /* 7 Kristallgruppe */
      brocken(g,0,.22,0,1.35,.45,1.1,0x524a72,.4); brocken(g,.85,.18,.5,.5,.35,.45,0x645c88,1.2); brocken(g,-.9,.18,.35,.5,.34,.45,0x645c88,2.3); brocken(g,0,.45,.2,.75,.35,.65,0x6a628e,.9);
      [[0,-.15,.36,2.6,0xb070f0,-.05,.05],[-.62,.05,.28,1.85,0x58b8f8,.05,.42],[.65,-.05,.27,1.75,0xf078b8,0,-.45],[-.2,.45,.22,1.3,0x60e0c8,.4,.18],[.36,.52,.18,1.0,0x58b8f8,.5,-.25],[-.9,.42,.15,.9,0xf078b8,.3,.8],[1.0,.38,.14,.85,0x60e0c8,.25,-.85],[.2,-.6,.2,1.5,0xf078b8,-.45,-.15]].forEach(([x,z,r,h,f,nx,nz])=>kristall(g,x,.4,z,r,h,f,nx,nz));
      const s=schein(g,'rgba(180,170,255,.45)',0,1.7,.5,3.4), f=schein(g,'rgba(255,255,255,.9)',0,2.9,.4,.5);
      k.anim.push(t=>{ s.scale.setScalar(3.3+Math.sin(t*1.6)*.35); const u=Math.floor(t*.7)%3; f.position.set([0,-.95,.9][u],[2.9,1.9,1.8][u],.5); f.scale.setScalar(Math.sin((t*.7%1)*Math.PI)*.65); }); } },
  { x:12.5, z:2.2, dreh:-.2, steh:[11.8,4.4], kasten:[3.1,2.3], treffer:[2.9,2.0,2.0], baue(g,k){ /* 8 Erzstufen: dunkle Gesteinsbrocken mit Gold- und Kupferadern auf einer Stufenbank */
      box(g,2.8,.18,1.9,HOLZ2,0,.09,0); box(g,2.7,.36,.95,HELLHOLZ,0,.36,-.42); [-1.2,0,1.2].forEach(x=>box(g,.14,.38,.97,HOLZ,x,.37,-.42));
      const GO=mat(0xffcc28,{emissive:0xb07800,emissiveIntensity:.55}), KU=mat(0xf08038,{emissive:0x903c08,emissiveIntensity:.5});
      /* zackiger, schiefer Brocken; Gold- oder Kupfer-Nuggets stecken halb im Stein und bilden zusammenhängende Bänder */
      const stufe=(x,y,z,r,m,d)=>{ const my=y+r*.62;
        brocken(g,x,my,z,r*1.05,r*.7,r*.78,0x5c5462,d).rotation.z=Math.sin(d*3)*.3;
        const a=brocken(g,x-r*.5,my+r*.22,z-r*.15,r*.42,r*.78,r*.4,0x746a76,d+1); a.rotation.z=.5;
        const b=brocken(g,x+r*.55,my-r*.2,z+r*.15,r*.55,r*.38,r*.5,0x48424e,d+2); b.rotation.z=-.35;
        const auf=(u,v,w)=>{ const l=.93/Math.hypot(u,v,w); return [x+u*l*r*1.05,my+v*l*r*.7,z+w*l*r*.78]; };
        /* Band von Richtung A nach Richtung B, n Nuggets dicht an dicht, leicht versetzt */
        const band=(A,B,n)=>{ for(let i=0;i<n;i++){ const u=i/(n-1), v=(i%2?.07:-.05), q=auf(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+v,A[2]+(B[2]-A[2])*u), gr=r*(.13+((i*5)%3)*.028);
          const c=brocken(g,q[0],q[1],q[2],gr*1.15,gr*.85,gr,m,d+i*1.3); c.rotation.x=i*.8; } };
        band([-.75,.15,.6],[-.05,.7,.7],6); band([-.2,-.35,.92],[.72,.2,.66],7); band([.05,.97,.2],[.6,.7,-.15],4); };
      stufe(-.85,.52,-.45,.5,GO,.3); stufe(.1,.52,-.45,.64,KU,1.4); stufe(1.0,.52,-.4,.45,GO,2.2);
      stufe(-.62,.16,.42,.47,KU,2.8); stufe(.62,.16,.45,.55,GO,.9);
      const s=schein(g,'rgba(255,225,120,.7)',.6,1.1,.9,.5);
      k.anim.push(t=>{ s.scale.setScalar(.1+Math.pow(Math.max(0,Math.sin(t*2.1)),3)*.65); }); } },
  { x:4.9, z:3.6, dreh:-.15, steh:[4.4,6.2], kasten:[4.4,2.7], treffer:[3.2,2.4,2.1], baue(g,k){ /* 9 Brotzeit-Tisch */
      [-1.2,1.2].forEach(x=>[-.65,.65].forEach(z=>walze(g,.12,1.1,HOLZ2,x,.55,z)));
      box(g,2.95,.15,1.85,HOLZ,0,1.15,0);
      const d=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.55),new THREE.MeshLambertMaterial({map:karoBild()})); d.rotation.x=-Math.PI/2; d.position.y=1.232; d.receiveShadow=true; g.add(d);
      /* Brotlaib mit Scheiben auf einem Brett */
      box(g,1.15,.07,.75,HELLHOLZ,-.65,1.27,-.15); ball(g,.38,0xb87430,-.8,1.5,-.2,1.25,.7,.95); [-.2,0,.2].forEach(a=>{ const s=box(g,.06,.04,.42,0xe8bc78,-.8+a,1.76,-.2); s.rotation.y=.4; });
      [0,1].forEach(i=>{ const s=flach(walze(g,.22,.07,0xf0cc88,-.24+i*.13,1.42,-.05+i*.04)); s.rotation.set(0,0,Math.PI/2-.35); flach(ring(g,.22,.03,0xb87430,-.24+i*.13,1.42,-.05+i*.04)).rotation.set(0,Math.PI/2,-.35); });
      /* Käserad mit Löchern */
      walze(g,.34,.26,0xf8cc40,.35,1.37,-.4); [[.2,-.3],[.42,-.52],[.5,-.28]].forEach(([x,z])=>walze(g,.06,.02,0xd89c18,x,1.51,z));
      /* Apfelschale, Möhren */
      rohr(g,.36,.24,.2,BLAU,.95,1.33,-.1,14); [[.84,-.14,ROT],[1.07,-.05,0x8ac030],[.95,.08,ROT],[.96,-.1,ROT]].forEach(([x,z,f],i)=>{ const y=i===3?1.66:1.5; ball(g,.15,f,x,y,z); walze(g,.015,.09,HOLZ3,x,y+.16,z); });
      [0,1,2].forEach(i=>{ const m=kegel(g,.085,.55,ORANGE,.5+i*.06,1.32,.35+i*.17); m.rotation.z=Math.PI/2; ball(g,.09,0x4aa040,.82+i*.06,1.32,.35+i*.17,1.2,.7,.7); });
      /* Milchkrug und Becher */
      rohr(g,.17,.27,.55,CREME,-.1,1.51,.42,14); walze(g,.19,.09,CREME,-.1,1.82,.42); flach(ring(g,.24,.03,BLAU,-.1,1.46,.42)); ring(g,.14,.04,CREME,.16,1.57,.42);
      [[-.95,.5,ROT],[-.55,.55,GELB]].forEach(([x,z,f])=>{ rohr(g,.14,.12,.28,f,x,1.37,z,12); ring(g,.08,.025,f,x-.17,1.37,z); });
      /* zwei Hocker */
      [[-1.8,.35],[1.8,.35]].forEach(([x,z])=>{ rohr(g,.36,.4,.18,HELLHOLZ,x,.68,z,12); [-.2,.2].forEach(a=>[-.2,.2].forEach(c=>strich(g,[x+a*1.3,0,z+c*1.3],[x+a,.62,z+c],.07,HOLZ3))); flach(ring(g,.22,.025,HOLZ,x,.78,z)); }); } },
  { x:-13.2, z:-5.8, dreh:.28, steh:[-12.6,-3.75], kasten:[2.8,1.7], treffer:[2.5,3.7,1.4], baue(g,k){ /* 10 Grubenglocke */
      [-1.1,1.1].forEach(x=>{ box(g,.26,3.3,.26,HOLZ,x,1.65,0); box(g,.4,.2,1.2,HOLZ3,x,.1,0); [-1,1].forEach(s=>strich(g,[x,.2,s*.5],[x,1.1,0],.07,HOLZ2)); ball(g,.17,GOLD,x,3.66,0); });
      box(g,2.8,.3,.36,HOLZ3,0,3.38,0); [-1,1].forEach(s=>strich(g,[s*1.05,2.7,0],[s*.65,3.25,0],.07,HOLZ2));
      const gl=gruppe(g,0,3.22,0); gl.userData.lebendig=true;
      const M=0xe8b030, M2=0xb87c18;
      ring(gl,.15,.055,EISEN,0,-.12,0); walze(gl,.3,.14,M2,0,-.32,0); ball(gl,.46,M,0,-.58,0,1,.78,1);
      rohr(gl,.46,.58,.62,M,0,-.9,0,18); rohr(gl,.58,.8,.3,M,0,-1.34,0,18); flach(ring(gl,.79,.07,M2,0,-1.48,0)); flach(ring(gl,.53,.03,M2,0,-1.08,0));
      walze(gl,.035,.5,EISEN,0,-1.5,0); ball(gl,.17,EISEN,0,-1.78,0);
      strich(gl,[0,-1.9,0],[0,-2.4,.04],.04,0xd0aa68); ball(gl,.12,ROT,0,-2.48,.04,1,1.4,1);
      verschmelze(gl);
      k.anim.push(t=>{ gl.rotation.z=Math.sin(t*1.8)*.09; }); } }
];
return { titel:'Die Zwergenmine', breite:36, tiefe:27, oben:['16,13,30','34,30,58','54,48,84'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Die Drachenhöhle. Rotbraune Felswände mit Goldadern, warmes Licht, Tropfsteine, Feuerschalen, Teppiche,
   ein kleiner freundlicher Drache auf seinem Felsen, niedliche Fledermäuse und viel Dampf.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Goldene Harfe) und 10 (Warme Quelle) sind neu.
   Ausgang: das steinerne Drachenmaul in der Rückwand. Der Unterkiefer sinkt in den Boden, der Kopf hebt sich, dahinter geht es weiter. */
RAEUME3D.maerchenwald[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ROT, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, EISEN } = MW;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=3;                                   /* Mitte des Drachenmauls */
const OBEN=-.45;                              /* Höhe des Oberkopfs bei geschlossenem Maul */
const FELS=0x9a4a36, FELS2=0x7a3428, FELS3=0xb8644a, FELSD=0x522218;
const KOPF=0xa898a4, KOPF2=0x867484, KOPF3=0xc4b4bc, ZAHN=0xfff2d8, ZUNGE=0xe8687c, ZUNGE2=0xb83c58;
const GOLD2=0xffd448, GOLD3=0xb88418, SILBER=0xd8dee6, PERLE=0xfdf4ea, LILA=0x7a4a9a, LILA2=0x9a6ab8, ROSA=0xf08aa8, SAMT=0xa81e48;
/* runde, matte Schmucksteine (bewusst nicht wie die sammelbaren, spitzen und leuchtenden Edelsteine) */
const SCHMUCK=[0x2a6aa0,0x9a2448,0x2e7a52,0x6a3a8a];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const weich=u=>{ const a=Math.max(0,Math.min(1,u)); return a*a*(3-2*a); };

/* ---------- Bilder ---------- */
/* Felsbild (kachelbar): runde Brocken in Rottönen; adern = feine Goldadern und Goldkörnchen */
function felsBild(grund,toene,adern){
  return bild(512,512,(g)=>{ g.fillStyle=grund; g.fillRect(0,0,512,512);
    const kachel=mal=>{ [-512,0,512].forEach(dx=>[-512,0,512].forEach(dy=>{ g.save(); g.translate(dx,dy); mal(); g.restore(); })); };
    for(let i=0;i<110;i++){ const x=zufall()*512, y=zufall()*512, a=24+zufall()*52, b=14+zufall()*30, w=(zufall()-.5)*.8, f=toene[i%toene.length];
      kachel(()=>{ g.fillStyle='rgba(40,8,4,.32)'; g.beginPath(); g.ellipse(x+3,y+6,a,b,w,0,7); g.fill(); g.fillStyle=f; g.beginPath(); g.ellipse(x,y,a,b,w,0,7); g.fill();
        g.fillStyle='rgba(255,190,140,.13)'; g.beginPath(); g.ellipse(x-a*.15,y-b*.3,a*.6,b*.4,w,0,7); g.fill(); }); }
    if(adern){ g.lineCap='round';
      for(let i=0;i<5;i++){ const x=zufall()*512, y=zufall()*512, p=[[x,y]]; for(let j=0;j<5;j++) p.push([p[j][0]+14+zufall()*22,p[j][1]+(zufall()-.5)*34]);
        kachel(()=>{ g.strokeStyle='rgba(255,190,70,.75)'; g.lineWidth=4; g.beginPath(); p.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); }); }
      g.fillStyle='rgba(255,215,110,.8)'; for(let i=0;i<90;i++) g.fillRect(zufall()*508,zufall()*508,3,3); } });
}
/* Blick durch das offene Maul: heller Gang ins Abendrot mit Weg zum Schloss */
function gangBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#7a5ab8'); v.addColorStop(.55,'#f89870'); v.addColorStop(1,'#ffe49a'); g.fillStyle=v; g.fillRect(0,0,512,384);
    const l=g.createRadialGradient(256,240,10,256,240,200); l.addColorStop(0,'rgba(255,252,220,1)'); l.addColorStop(1,'rgba(255,210,130,0)'); g.fillStyle=l; g.fillRect(0,0,512,384);
    g.fillStyle='#7aa850'; g.beginPath(); g.moveTo(0,290); g.quadraticCurveTo(130,225,260,280); g.quadraticCurveTo(390,230,512,285); g.lineTo(512,384); g.lineTo(0,384); g.fill();
    g.fillStyle='#b8a0d8'; g.fillRect(236,196,40,74); g.fillRect(214,222,18,48); g.fillRect(280,222,18,48);
    g.fillStyle='#c8486a'; [[230,282,256,152],[210,236,223,196],[276,302,289,196]].forEach(([a,b,m,s])=>{ const y=s===152?198:224; g.beginPath(); g.moveTo(a,y); g.lineTo(m,s); g.lineTo(b,y); g.fill(); });
    g.fillStyle='#f0d498'; g.beginPath(); g.moveTo(246,270); g.lineTo(266,270); g.lineTo(350,384); g.lineTo(162,384); g.fill(); });
}
/* Pergament mit vier Reimzeilen, Herz und Siegel */
function reimBild(){
  return bild(320,384,(g)=>{ g.fillStyle='#fbefc8'; g.fillRect(0,0,320,384);
    const v=g.createRadialGradient(160,192,90,160,192,250); v.addColorStop(0,'rgba(160,110,40,0)'); v.addColorStop(1,'rgba(160,110,40,.4)'); g.fillStyle=v; g.fillRect(0,0,320,384);
    g.strokeStyle='#8a3a5a'; g.lineWidth=9; g.lineCap='round'; g.beginPath(); g.moveTo(90,52); g.lineTo(230,52); g.stroke();
    g.strokeStyle='#4a3420'; g.lineWidth=5;
    [105,142,198,235].forEach((y,i)=>{ g.beginPath(); g.moveTo(44,y); const e=i%2?228:262; for(let x=44;x<e;x+=16) g.lineTo(x+8,y+(x%32>15?4:-4)); g.stroke(); g.fillStyle=i<2?'#c8386a':'#3a7ab0'; g.beginPath(); g.arc(278,y,8,0,7); g.fill(); });
    g.fillStyle='#d0405a'; g.beginPath(); g.moveTo(110,318); g.bezierCurveTo(60,282,90,258,110,284); g.bezierCurveTo(130,258,160,282,110,318); g.fill(); });
}

/* ---------- kleine Helfer ---------- */
/* aufsteigende Dampfwölkchen */
function dampf(k,par,x,y,z,o){
  const n=o.n||6, farbe=o.farbe||0xffffff;
  const W=[]; for(let i=0;i<n;i++){ const m=hell(ball(par,.1,basis(farbe,{transparent:true,opacity:.4,depthWrite:false}),x,y,z)); m.receiveShadow=false; W.push(m); }
  k.anim.push(t=>W.forEach((m,i)=>{ const u=(t*(o.tempo||.3)+i/n)%1, a=i*2.4, br=o.breit||.3;
    m.position.set(x+Math.cos(a)*br*(.4+u*.6)+Math.sin(t+i)*.08*u+(o.dx||0)*u, y+u*(o.hoch||1.6), z+Math.sin(a)*br*(.4+u*.6)+(o.dz||0)*u);
    m.scale.setScalar((o.gr||.3)*(.35+u*.85)); m.material.opacity=(o.deck||.42)*Math.sin(Math.PI*Math.min(1,u*.96+.02)); }));
}
/* niedliche Fledermaus, kreist um (x,y,z) */
function fledermaus(k,x,y,z,rx,rz,tempo,phase){
  const F=0x6a4a8a, F2=0x8a68a8, g=gruppe(k.scene,x,y,z), l=gruppe(g,0,0,0); g.userData.lebendig=true;
  ball(l,.26,F,0,0,0,1,1.05,.95); ball(l,.17,0xc8a8d0,0,-.07,.13,1,1,.7);
  [-1,1].forEach(v=>{ kegel(l,.1,.24,F,v*.15,.29,0).rotation.z=-v*.35; ball(l,.095,WEISS,v*.1,.08,.21); ball(l,.052,SCHWARZ,v*.1,.08,.29); ball(l,.018,WEISS,v*.085,.1,.34); ball(l,.045,ROSA,v*.18,-.04,.21,1,.7,.5); ball(l,.04,F2,v*.09,-.27,.05); });
  ring(l,.055,.012,SCHWARZ,0,-.04,.26,Math.PI).rotation.z=Math.PI;
  verschmelze(l);
  const fl=[-1,1].map(v=>{ const f=gruppe(g,v*.2,.03,-.02), f2=gruppe(f,0,0,0); ball(f2,.26,F2,v*.24,.02,0,1.25,.55,.1); ball(f2,.2,F2,v*.55,.06,0,1.1,.5,.1); [.18,.4,.62].forEach(a=>ball(f2,.1,F2,v*a,-.1+(a>.5?.05:0),0,1,.8,.14)); strich(f2,[0,.04,.01],[v*.74,.13,.01],.025,F); verschmelze(f2); return f; });
  ohneSchatten(g);
  k.anim.push(t=>{ const u=t*tempo+phase; g.position.set(x+Math.sin(u)*rx, y+Math.sin(u*3+phase)*.22+Math.sin(t*8+phase)*.04, z+Math.cos(u)*rz);
    g.rotation.y=Math.sin(Math.atan2(Math.cos(u)*rx,-Math.sin(u)*rz))*.7; const a=Math.sin(t*9+phase)*.6; fl[0].rotation.y=a; fl[1].rotation.y=-a; fl[0].rotation.z=-a*.5; fl[1].rotation.z=a*.5; });
}

/* ---------- Ausgang: das Drachenmaul ---------- */
function baueMaul(k,sc,hinten){
  /* Gang dahinter */
  const aus=new THREE.Mesh(new THREE.PlaneGeometry(10,6.4),basis(0xffffff,{map:gangBild()})); aus.position.set(AX,3.0,HINTEN-4.4); hinten.add(aus);
  const gang=gruppe(hinten,AX,0,HINTEN);
  box(gang,3.4,.04,4.4,0xc89060,0,-.012,-2.2); box(gang,1.5,.03,3.9,ZUNGE,0,.015,-2.1);
  [-1,1].forEach(s=>{ box(gang,.5,5.0,3.8,FELSD,s*2.35,2.5,-2.4); [[-1.0,.55],[-2.2,.45],[-3.4,.6]].forEach(([z,r])=>ball(gang,r,FELS2,s*2.05,r*.5,z,.8,1,1)); });
  box(gang,5.2,.5,3.8,FELSD,0,5.05,-2.4);
  verschmelze(gang); ohneSchatten(gang);
  /* feste Kopfseiten: Wangen, Vorderpfoten */
  const w=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{
    ball(w,.85,KOPF,s*2.35,.75,.1,1,1.15,.9); ball(w,.78,KOPF,s*2.3,1.9,.05,1,1.15,.85); ball(w,.74,KOPF,s*2.28,3.0,.05,1,1.1,.85);
    ball(w,.3,0xd8808c,s*2.42,2.85,.65,1,.7,.35);                                  /* rosige Backe */
    ball(w,.5,KOPF2,s*2.55,.28,.75,1.15,.65,1.1); [-.28,0,.28].forEach(a=>ball(w,.15,ZAHN,s*2.55+a,.17,1.26,1,.8,1));  /* Pfote mit runden Zehen */
  });
  verschmelze(w); ohneSchatten(w);
  [-1,1].forEach(s=>k.kreis(AX+s*2.42,-12.7,.82));
  /* Oberkopf: hebt sich beim Öffnen */
  const ob=gruppe(hinten,AX,OBEN,HINTEN); ob.userData.lebendig=true;
  const o=gruppe(ob,0,0,0);
  ball(o,1,KOPF,0,4.42,-.05,2.55,1.0,.7);                                          /* Stirn */
  ball(o,1,KOPF3,0,4.0,.38,1.75,.6,.8);                                            /* Schnauze */
  box(o,3.5,.22,.7,KOPF2,0,3.6,.3);                                                /* Oberlippe */
  [-1,1].forEach(s=>{
    ball(o,.18,KOPF2,s*.55,4.3,1.07,1.2,1,.7); ball(o,.09,FELSD,s*.55,4.31,1.19,1,.8,.5);                 /* Nüstern */
    ball(o,.55,KOPF,s*1.28,5.0,.25,1,1,.8);                                                                /* Augenhöcker */
    ball(o,.42,WEISS,s*1.27,5.04,.6,1,1.05,.6); ball(o,.24,0x3aa060,s*1.22,5.02,.82,1,1,.5); ball(o,.14,SCHWARZ,s*1.22,5.02,.92,1,1.1,.5); ball(o,.065,WEISS,s*1.15,5.1,1.0);
    strich(o,[s*.8,5.55,.7],[s*1.28,5.68,.74],.07,KOPF2); strich(o,[s*1.28,5.68,.74],[s*1.72,5.52,.62],.07,KOPF2); /* freundliche Brauen */
    strich(o,[s*1.75,5.35,.1],[s*2.25,5.9,.15],.2,CREME); strich(o,[s*2.25,5.9,.15],[s*2.35,6.35,.2],.13,CREME); ball(o,.14,CREME,s*2.35,6.35,.2); /* runde Hörner */
    const ohr=ball(o,.55,KOPF2,s*2.6,4.75,.05,1.1,.55,.3); ohr.rotation.z=s*.5; const innen=ball(o,.36,0xd8909c,s*2.65,4.77,.2,1.1,.5,.2); innen.rotation.z=s*.5;
    ring(o,.3,.045,KOPF2,s*1.5,3.82,.98,Math.PI).rotation.z=Math.PI+s*.25;                                  /* Lachfalte */
  });
  [[0,5.55,.35,.3],[0,5.95,.15,.24],[-.5,5.35,.5,.16],[.5,5.35,.5,.16]].forEach(([x,y,z,r])=>ball(o,r,KOPF3,x,y,z,1,.9,1));
  [-1.35,-.8,-.27,.27,.8,1.35].forEach((x,i)=>ball(o,.17,ZAHN,x,3.43,.5,1,i===0||i===5?1.5:1.15,.75));     /* runde Zähne oben */
  verschmelze(o); ohneSchatten(o);
  /* Unterkiefer mit Zunge und Zahlenschloss: sinkt in den Boden */
  const un=gruppe(hinten,AX,0,HINTEN+.12); un.userData.lebendig=true;
  box(un,3.4,2.72,.28,KOPF2,0,1.36,0);
  ball(un,1,KOPF,0,.3,.2,1.78,.52,.42);                                             /* Unterlippe */
  [-1.25,-.62,0,.62,1.25].forEach((x,i)=>ball(un,.17,ZAHN,x,2.72,.14,1,i%4?1.1:1.45,.75));
  ball(un,1,ZUNGE,0,1.2,.12,1.25,1.05,.14); ball(un,.5,ZUNGE,0,.55,.35,1.5,.75,.55);
  strich(un,[0,.7,.64],[0,.85,.42],.035,ZUNGE2); strich(un,[0,.85,.32],[0,1.15,.28],.035,ZUNGE2);
  box(un,1.42,1.1,.08,KOPF3,0,1.75,.28);
  const schloss=MW.zahlenschloss(un,0,1.63,.42); schloss.scale.setScalar(1.35);
  [-.58,.58].forEach(x=>[1.33,2.17].forEach(y=>ball(un,.07,GOLD,x,y,.34)));
  verschmelze(un);
  /* Zunge als Teppich: rollt sich beim Öffnen nach vorn aus */
  const zt=gruppe(sc,AX,0,HINTEN); zt.userData.lebendig=true;
  box(zt,1.6,.025,1.7,ZUNGE,0,.03,.85); const spitze=walze(zt,.8,.026,ZUNGE,0,.031,1.7); box(zt,.09,.03,1.8,ZUNGE2,0,.036,.9); zt.scale.z=.01; zt.visible=false; ohneSchatten(zt);
  /* Dampf aus den Nüstern */
  [-1,1].forEach(s=>dampf(k,hinten,AX+s*.7,3.62,HINTEN+1.35,{ n:3, hoch:.08, gr:.18, breit:.05, tempo:.3, dx:s*1.15, dz:.55, deck:.3 }));
  const glanz=schein(hinten,'rgba(255,225,130,.4)',AX,1.7,HINTEN+.95,1.5);
  const licht=new THREE.PointLight(0xffcf90,.25,10,1.5); licht.position.set(AX,3.0,HINTEN+1.8); sc.add(licht);
  k.kasten(AX,-13.1,3.9,.8); /* geschlossenes Maul: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Drachenmaul', einfach:'Drachen-Maul', steh:[AX+.7,-10.8], durch:[AX,-15.5],
    treffer:{x:AX,y:2.8,z:-12.8,b:4.4,h:5.6,t:1.0}, schildOben:[AX+3.3,3.9,-11.9], glanz:[AX,1.8,-12.4], losNach:1.4,
    bewege:(auf)=>{ const a=weich((auf-.04)/.9); un.position.y=-3.8*a; un.visible=a<.995; ob.position.y=OBEN+.35*a; zt.visible=a>.03; zt.scale.z=Math.max(.01,a); glanz.visible=auf<.05; licht.intensity=.25+.8*auf; } });
}

/* ---------- Höhlenschmuck (nichts davon ist ein Gegenstand) ---------- */
/* Tropfstein vom Boden: runde Spitze */
function stalagmit(par,k,x,z,h,r){
  const g=gruppe(par,x,0,z);
  rohr(g,r*.45,r,h*.6,FELS,0,h*.3,0,9); rohr(g,r*.16,r*.47,h*.4,FELS3,0,h*.78,0,9); ball(g,r*.17,FELS3,0,h*.98,0);
  rohr(g,r*.18,r*.55,h*.45,FELS2,r*.95,h*.22,r*.25,8); ball(g,r*.19,FELS2,r*.95,h*.45,r*.25);
  ball(g,r*.6,FELS2,-r*.8,r*.2,r*.35,1,.6,1);
  if(k) k.kreis(x+r*.25,z+r*.1,r*1.35);
}
/* Tropfsteine, die oben an der Wand hängen (in Wand-Gruppe) */
function haengend(par,x,z,l,r,f){
  const m=kegel(par,r,l,f,x,H+.2-l/2,z); m.rotation.x=Math.PI; ball(par,r*1.15,f,x,H+.2,z,1,.6,1);
}
function felsbrocken(par,x,y,z,r,f){ const m=teil(par,BROCKEN(),f,x,y,z,r*1.2,r*.85,r); m.rotation.set(zufall()*.6,zufall()*6,zufall()*.6); return m; }
let KAN=null; function KANTIG(){ return KAN||(KAN=new THREE.DodecahedronGeometry(1,0)); }
let BRO=null; function BROCKEN(){ return BRO||(BRO=new THREE.SphereGeometry(1,8,6)); }
/* Feuerschale auf Steinsockel */
function feuerschale(k,par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.5,.7,.3,FELSD,0,.15,0,10); rohr(g,.24,.34,1.5,KOPF2,0,1.0,0,10); flach(ring(g,.28,.07,GOLD3,0,1.65,0));
  rohr(g,.75,.35,.45,EISEN,0,1.98,0,14); flach(ring(g,.75,.08,GOLD,0,2.2,0)); walze(g,.66,.05,basis(0xc8401a),0,2.19,0);
  const fl=gruppe(k.scene,x,2.2,z); fl.userData.lebendig=true;
  const Z=[[0,0,.34,1.0,0xff8a20],[-.3,.1,.2,.6,0xff5a18],[.3,-.06,.22,.7,0xff6a18],[.04,.2,.18,.62,0xffd848]].map(([a,c,r,h,f])=>{ const q=gruppe(fl,a,0,c); hell(kegel(q,r,h,basis(f),0,h/2,0)); return q; });
  schein(fl,'rgba(255,140,40,.5)',0,.5,0,2.2);
  k.anim.push(t=>Z.forEach((q,i)=>{ q.scale.y=.85+Math.sin(t*(8+i*1.9)+i*2+x)*.2+Math.sin(t*15+i)*.07; q.rotation.z=Math.sin(t*(4+i)+i+x)*.14; }));
  k.kreis(x,z,.82);
}
/* Wandbehang mit Bild: Herz, Sonne oder kleiner Drache (Stange mit runden Knöpfen) */
function behang(par,x,y,z,dreh,farbe,motiv){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  strich(g,[-1.05,1.15,.2],[1.05,1.15,.2],.06,HOLZ3); [-1.1,1.1].forEach(a=>ball(g,.13,GOLD,a,1.15,.2));
  box(g,1.75,2.1,.07,farbe,0,.05,.18); [-.58,0,.58].forEach(a=>ball(g,.31,farbe,a,-1.0,.18,1,.8,.12));
  [-.78,.78].forEach(a=>box(g,.09,2.1,.03,GOLD,a,.05,.23)); [-.58,0,.58].forEach(a=>ball(g,.09,GOLD,a,-1.3,.2));
  if(motiv==='herz'){ [-1,1].forEach(s=>ball(g,.28,ROSA,s*.2,.28,.24,1,1,.22)); const s=kegel(g,.43,.5,ROSA,0,-.08,.24); s.rotation.x=Math.PI; s.scale.z=.06; }
  else if(motiv==='sonne'){ ball(g,.36,GELB,0,.15,.24,1,1,.22); for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(g,.09,ORANGE,Math.cos(a)*.57,.15+Math.sin(a)*.57,.24,1,1,.3); } [-.12,.12].forEach(a=>ball(g,.045,HOLZ3,a,.22,.34)); ring(g,.14,.025,HOLZ3,0,.1,.33,Math.PI).rotation.z=Math.PI; }
  else { ball(g,.36,0x5ac060,0,-.1,.24,1,1.1,.22); ball(g,.3,0x5ac060,0,.45,.26,1,.9,.22); [-1,1].forEach(v=>{ ball(g,.09,WEISS,v*.13,.52,.32,1,1,.4); ball(g,.045,SCHWARZ,v*.13,.52,.37); ball(g,.22,ORANGE,v*.48,.08,.23,1.2,.7,.15); kegel(g,.07,.2,CREME,v*.17,.76,.26); }); ball(g,.2,0xf4e08a,0,-.15,.29,.8,1.1,.2); }
}
/* gemalte Zeichen direkt auf dem Fels (Handabdrücke) */
function handabdruck(par,x,y,z,dreh,farbe){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  ball(g,.24,farbe,0,0,.02,1,1,.08); [[-.28,.2],[-.1,.34],[.12,.34],[.3,.2]].forEach(([a,c])=>ball(g,.09,farbe,a,c,.02,1,1.2,.1));
}
/* bauchiger Tonkrug mit Deckel */
function krug(par,k,x,z,gr,farbe){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr);
  rohr(g,.55,.32,.5,farbe,0,.25,0,14); rohr(g,.3,.55,.55,farbe,0,.77,0,14); walze(g,.3,.18,farbe,0,1.12,0); flach(ring(g,.32,.06,CREME,0,1.22,0)); flach(ring(g,.55,.035,CREME,0,.5,0)); ball(g,.27,HOLZ,0,1.24,0,1,.35,1); ball(g,.08,HOLZ3,0,1.36,0);
  if(k) k.kreis(x,z,.58*gr);
}
/* Höhlenpilze mit warm leuchtendem Hut */
function pilzgruppe(par,k,x,z){
  const g=gruppe(par,x,0,z), M=basis(0xffa848), M2=basis(0xff7a90);
  [[0,0,1.0,M],[.55,.2,.65,M2],[-.45,.3,.5,M],[.15,.5,.38,M2]].forEach(([a,c,h,m])=>{ rohr(g,.07*h+.03,.11*h+.04,h*.7,CREME,a,h*.35,c,8); ball(g,.34*h+.05,m,a,h*.72,c,1,.55,1); [[-.12,.08],[.1,-.05],[.02,.14]].forEach(([u,v])=>ball(g,.04,CREME,a+u*h,h*.72+(.34*h+.05)*.5,c+v*h,1,.5,1)); });
  if(k) k.kreis(x,z,.75);
}
/* weiches Sitzkissen */
function kissen(par,x,y,z,f,r){ const g=gruppe(par,x,y,z); ball(g,r,f,0,r*.28,0,1,.34,1); flach(ring(g,r*.93,.045,GOLD,0,r*.28,0)); ball(g,.09,GOLD,0,r*.62,0); }
function teppich(par,x,z,rx,rz,farben){
  farben.forEach((f,i)=>{ const u=1-i*.16, m=hell(walze(par,1,.012,f,x,.008+i*.006,z)); m.scale.set(rx*u,.012,rz*u); });
  [-1,1].forEach(s=>{ for(let i=-4;i<=4;i++){ const a=i*.13; hell(box(par,.35,.012,.07,0xf0c860,x+s*(Math.cos(a)*rx+.14),.012,z+Math.sin(a)*rz)); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=MW.huelle(k,{ B,T,H, himmelLicht:0xffd4b8, grund:0x6a2418, staerke:.76, sonne:0xffbc8c, sonneStaerke:.38,
    wandBild:felsBild('#5a261c',['#8a3c2a','#9c4a32','#743022','#a85a3c','#84342c'],true),
    bodenBild:MW.kornBild('#5c4244',['rgba(170,128,124,.2)','rgba(34,16,20,.2)','rgba(120,84,80,.25)']),
    bodenWdh:[B/9,T/9], leiste:FELSD, sockel:0, oeffnung:{x:AX,b:3.2,h:3.4} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueMaul(k,sc,hinten);

  /* ---------- Rückwand: Brocken, Tropfsteine, Behänge ---------- */
  const dh=gruppe(hinten,0,0,0);
  for(let x=-17.6;x<=17.8;x+=1.45){ if(Math.abs(x-AX)<2.9) continue; felsbrocken(dh,x,6.35,HINTEN+.15,.55+zufall()*.35,[FELS,FELS2,FELSD][Math.floor(zufall()*3)]); felsbrocken(dh,x+.5,.12,HINTEN+.2,.35+zufall()*.25,zufall()<.5?FELS2:FELSD); }
  [-17,-15.2,-9.4,-8.5,-3.6,-1.9,7.3,8.2,13.4,14.5,16.8].forEach((x,i)=>haengend(dh,x,HINTEN+.45,.8+(i*7%5)*.28,.26+(i%3)*.07,i%2?FELS:FELS3));
  behang(dh,-8.9,3.1,HINTEN,0,0x3a5a9a,'herz'); behang(dh,-15.5,3.2,HINTEN,0,LILA,'sonne'); behang(dh,14.8,3.2,HINTEN,0,0x2e7a68,'drache');
  handabdruck(dh,-2.6,3.4,HINTEN,0,0xf4c070); handabdruck(dh,-1.6,2.5,HINTEN,0,0xf0e0c0); handabdruck(dh,7.2,3.8,HINTEN,0,0xf0e0c0); handabdruck(dh,17.0,1.9,HINTEN,0,0xf4c070);
  [-18,18].forEach(x=>{ [[.8,1.1],[2.4,.95],[3.9,.85],[5.4,.9]].forEach(([y,r])=>felsbrocken(dh,x,y,HINTEN+.1,r,FELS2)); });
  /* ---------- Seitenwände ---------- */
  const LD=Math.PI/2, RD=-Math.PI/2;
  const seite=(par,v)=>{ const g=gruppe(par,0,0,0), X=v*B/2;
    for(let z=-12.4;z<=13;z+=1.55){ felsbrocken(g,X-v*.15,6.35,z,.55+zufall()*.35,[FELS,FELS2,FELSD][Math.floor(zufall()*3)]); felsbrocken(g,X-v*.2,.12,z+.5,.35+zufall()*.25,zufall()<.5?FELS2:FELSD); }
    [-11,-9.8,-6.2,-2.4,-1.2,3.6,7.0,8.2,11.6].forEach((z,i)=>haengend(g,X-v*.45,z,.75+(i*5%4)*.32,.25+(i%3)*.08,i%2?FELS:FELS3));
    /* Felspfeiler an der Wand */
    [-8,5.6].forEach(z=>{ [[.6,1.15],[1.65,.98],[2.6,.86],[3.55,.82],[4.5,.9],[5.5,1.1]].forEach(([y,r],i)=>{
      /* kantige Brocken, stark ineinandergeschoben */
      const m=teil(g,KANTIG(),i%2?FELS3:FELS,X-v*.1,y,z+(zufall()-.5)*.25,r*.9,r,r*.95); m.rotation.set(zufall()*3,zufall()*6,zufall()*3);
      const e=teil(g,KANTIG(),i%3?FELS2:FELS,X-v*(.12+r*.36),y+.45,z+(i%2?.42:-.42),r*.55,r*.7,r*.6); e.rotation.set(zufall()*3,zufall()*6,zufall()*3); });
      k.kreis(X-v*.2,z,1.05); });
    return g; };
  const dl=seite(links,-1), dr=seite(rechts,1);
  behang(dl,-B/2,3.2,-3.6,LD,0x2e7a68,'drache'); behang(dl,-B/2,3.1,9.4,LD,SAMT,'sonne'); handabdruck(dl,-B/2+.02,2.6,1.4,LD,0xf0e0c0); handabdruck(dl,-B/2+.02,3.6,2.5,LD,0xf4c070);
  behang(dr,B/2,3.2,-4.4,RD,LILA,'herz'); behang(dr,B/2,3.1,9.0,RD,0x3a5a9a,'drache'); handabdruck(dr,B/2-.02,3.2,1.2,RD,0xf4c070);
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* hinten */
  stalagmit(v,k,-17.0,-12.4,2.6,.62); stalagmit(v,k,-8.9,-12.6,1.7,.5); stalagmit(v,k,-3.3,-12.65,2.1,.5); stalagmit(v,k,16.6,-12.4,2.8,.65);
  krug(v,k,13.3,-12.4,1.25,0x3a7a88); krug(v,k,14.8,-12.3,.9,0xc8783a);
  pilzgruppe(v,k,6.9,-12.4);
  /* links */
  stalagmit(v,k,-16.9,-4.9,1.9,.55); krug(v,k,-16.9,-1.6,1.15,0x8a5aa0); pilzgruppe(v,k,-16.8,3.7); stalagmit(v,k,-16.9,8.4,2.2,.58); krug(v,k,-16.9,11.0,1.0,0xc8783a);
  /* rechts */
  stalagmit(v,k,16.9,-10.3,2.3,.6); krug(v,k,16.9,-5.6,1.2,0xc8783a); pilzgruppe(v,k,16.7,3.6); stalagmit(v,k,16.9,8.6,1.9,.55); krug(v,k,16.9,11.2,1.0,0x3a7a88);
  /* vorn (niedrig) */
  stalagmit(v,k,-14.4,12.3,1.2,.55); pilzgruppe(v,k,-7.2,12.3); stalagmit(v,k,-2.4,12.4,.9,.5); stalagmit(v,k,4.2,12.4,1.1,.5); pilzgruppe(v,k,10.0,12.3); stalagmit(v,k,14.6,12.2,1.3,.55);
  [[-11.2,12.5,.6],[1.2,12.6,.55],[7.2,12.5,.65],[12.4,-4.6,.5],[-6.6,-7.8,.45]].forEach(([x,z,r])=>{ felsbrocken(v,x,r*.5,z,r,FELS2); felsbrocken(v,x+r*.9,r*.25,z+.1,r*.55,FELS3); k.kreis(x+r*.2,z,r*1.35); });
  /* Leseplatz mit Sitzkissen und Laterne */
  kissen(v,-14.0,0,9.2,0x3a5a9a,.8); kissen(v,-12.6,0,10.3,0x2e7a68,.65); kissen(v,-14.15,.4,9.15,GELB,.52); k.kreis(-14.0,9.2,.85); k.kreis(-12.6,10.3,.7);
  kissen(v,13.4,0,9.4,LILA,.8); kissen(v,12.0,0,10.4,ORANGE,.62); k.kreis(13.4,9.4,.85); k.kreis(12.0,10.4,.66);
  feuerschale(k,v,-15.9,1.7); feuerschale(k,v,15.9,-1.7);
  verschmelze(v); ohneSchatten(v);

  /* flach am Boden: Teppiche und einzelne Münzen */
  const tp=gruppe(sc,0,0,0);
  teppich(tp,.6,1.2,3.9,2.7,[SAMT,0xe8a838,0x8a1838,0x6a3a8a,0xd86050]);
  teppich(tp,-12.4,9.8,3.0,2.0,[0x2e6a70,0xe8c878,0x3a5a9a]);
  teppich(tp,12.6,9.9,3.0,2.0,[0x6a3a8a,0xe8c878,0xa83a58]);
  verschmelze(tp); ohneSchatten(tp);
  const muenzen=[]; [[9.6,-6.5,1.6,34],[10.0,-10.9,1.0,10],[13.0,3.4,.7,6],[7.4,-8.6,.8,8],[12.4,-8.4,.8,8]].forEach(([x,z,r,n])=>{ for(let i=0;i<n;i++){ const a=zufall()*6.3, d=Math.sqrt(zufall())*r; muenzen.push([x+Math.cos(a)*d*1.5,.025+zufall()*.015,z+Math.sin(a)*d*.55,.12,.025,.12,[GOLD,GOLD2,GOLD3][i%3]]); } });
  MW.viele(sc,GEO.cyl,muenzen);

  /* ---------- der kleine Drache auf seinem Felsen ---------- */
  const sitz=gruppe(sc,-1.5,0,-9.3);
  walze(sitz,1.25,.36,FELS3,0,.18,0); walze(sitz,1.05,.1,SAMT,0,.4,0); flach(ring(sitz,1.03,.07,GOLD,0,.43,0)); [[-1.15,.4,.35],[1.1,-.55,.4],[.9,.85,.28]].forEach(([x,z,r])=>felsbrocken(sitz,x,r*.5,z,r,FELS));
  verschmelze(sitz); ohneSchatten(sitz); k.kreis(-1.5,-9.3,1.5);
  MW.drache(k,sc,-1.5,.46,-9.3,.28,{ gr:1.25 });
  /* kleine Dampfwölkchen aus seiner Nase */
  dampf(k,sc,-1.5+Math.sin(.28)*1.0-.3,2.18,-9.3+Math.cos(.28)*1.0,{ n:3, hoch:.1, gr:.13, breit:.04, tempo:.26, dx:-.95, dz:.35, deck:.3 });

  /* ---------- Fledermäuse ---------- */
  fledermaus(k,-9.5,4.4,-8.0,3.2,1.8,.55,0);
  fledermaus(k,10.8,4.7,-5.0,2.8,2.4,-.47,2.1);
  fledermaus(k,-12.5,4.2,2.0,2.2,3.0,.62,4.0);
  fledermaus(k,-4.2,5.0,-10.6,1.6,1.0,.8,1.2);
  /* eine schläft kopfüber an einem Tropfstein */
  const sch=gruppe(rechts,17.5,4.55,7.0); sch.rotation.y=RD;
  strich(sch,[0,.75,0],[0,.35,0],.03,SCHWARZ); ball(sch,.28,0x6a4a8a,0,0,0,.95,1.25,.85); [-1,1].forEach(s=>{ ball(sch,.2,0x8a68a8,s*.19,.04,.1,.7,1.6,.5); ring(sch,.05,.012,SCHWARZ,s*.085,-.18,.25,Math.PI).rotation.z=Math.PI; kegel(sch,.08,.2,0x6a4a8a,s*.13,-.38,0).rotation.z=Math.PI+s*.35; ball(sch,.04,ROSA,s*.16,-.25,.22,1,.7,.5); });
  verschmelze(sch); ohneSchatten(sch);

  /* ---------- Licht (mit dem Licht am Maul sechs Punktlichter) ---------- */
  flacker(k,9.8,3.2,-7.4,0xffc840,.55,11);
  flacker(k,-6.0,3.8,-11.8,0xffb860,.45,10);
  flacker(k,-15.0,3.2,1.7,0xff7a30,.7,15);
  flacker(k,15.0,3.2,-1.7,0xff7a30,.7,15);
  flacker(k,6.2,2.2,6.0,0xff9a78,.35,9);

  return { tuer, start:[.4,.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.2,-10.6],[-9.4,-9.4],[-5.9,-6.8],[1.2,-7.2],[7.0,-10.4],[13.6,-9.8],[-13.4,-3.4],[-7.0,-.8],[-.8,-5.2],[3.2,-4.6],
  [10.4,-3.0],[14.4,4.6],[-13.8,5.2],[-4.8,2.6],[2.4,4.6],[10.6,5.4],[-10.4,8.6],[-3.6,9.4],[2.0,9.2],[9.4,9.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:9.8, z:-8.7, steh:[9.4,-6.0], kasten:[4.4,3.2], treffer:[4.4,2.8,3.0], baue(g,k){ /* 1 Goldhaufen */
      ball(g,1,GOLD3,0,.1,0,2.15,.75,1.5); ball(g,1,GOLD,-.15,.55,-.1,1.5,.95,1.1); ball(g,1,GOLD,.1,1.15,-.15,.85,.9,.75); ball(g,.65,GOLD,1.15,.4,.35,1.1,.8,1); ball(g,.6,GOLD,-1.35,.35,.3,1.15,.75,1);
      /* Münzen auf der Oberfläche */
      const liste=[], kuppen=[[0,.1,0,2.15,.75,1.5,110],[-.15,.55,-.1,1.5,.95,1.1,110],[.1,1.15,-.15,.85,.9,.75,60]];
      kuppen.forEach(([x,y,z,a,b,c,n])=>{ for(let i=0;i<n;i++){ const w=zufall()*6.283, u=.15+zufall()*.85, s=Math.sqrt(1-u*u), nx=Math.cos(w)*s, nz=Math.sin(w)*s;
        liste.push([x+nx*a*1.01,y+u*b*1.01,z+nz*c*1.01,.15,.035,.15,[GOLD2,GOLD2,0xffe680,GOLD,0xd89c20][i%5],0,nz*.9+(zufall()-.5)*.4,-nx*.9+(zufall()-.5)*.4]); } });
      MW.viele(g,GEO.cyl,liste);
      /* Pokal obenauf, goldene Kanne, Teller, Barren, Perlenkette */
      const p=gruppe(g,.12,2.02,-.15); walze(p,.2,.06,GOLD2,0,.03,0); walze(p,.055,.34,GOLD2,0,.23,0); rohr(p,.3,.1,.42,GOLD2,0,.6,0,14); flach(ring(p,.3,.04,0xffe680,0,.81,0)); [-1,1].forEach(s=>ring(p,.14,.028,GOLD2,s*.31,.62,0));
      const kn=gruppe(g,-1.3,.9,.65); kn.rotation.z=.35; ball(kn,.3,GOLD2,0,.15,0,1,1.15,1); walze(kn,.1,.3,GOLD2,0,.55,0); flach(ring(kn,.13,.03,0xffe680,0,.7,0)); ring(kn,.2,.035,GOLD2,.3,.3,0);
      const t=flach(walze(g,.42,.08,0xffe680,1.2,.9,.9)); t.rotation.x=1.15; ring(g,.3,.03,GOLD3,1.2,.92,.96).rotation.x=-.42;
      [[-.55,.14,1.6,.2],[.15,.14,1.72,-.15],[-.2,.38,1.6,.05]].forEach(([x,y,z,d])=>{ box(g,.62,.22,.3,GOLD2,x,y,z).rotation.y=d; box(g,.42,.04,.18,0xffe680,x,y+.13,z).rotation.y=d; });
      for(let i=0;i<22;i++){ const u=i/21; ball(g,.075,PERLE,.45+u*1.35,1.55-u*1.15+Math.sin(u*3.14)*.12,.55+Math.sin(u*3.14)*.65); }
      /* Funkeln */
      const funken=[[-.9,1.45,.8],[.55,2.0,.4],[1.6,1.0,.7],[-1.7,.85,.9],[.1,1.2,1.1]].map(([x,y,z])=>schein(g,'rgba(255,248,200,.95)',x,y,z,.5));
      k.anim.push(tt=>funken.forEach((f,i)=>{ const s=Math.max(0,Math.sin(tt*2.2+i*1.9))*.6+.02; f.scale.set(s,s,1); }));
      schein(g,'rgba(255,200,60,.28)',0,1.0,.6,5.0); } },
  { x:-4.2, z:-4.2, steh:[-3.7,-2.1], r:1.15, treffer:[2.1,3.0,2.0], baue(g,k){ /* 2 Drachenei */
      rohr(g,.95,1.1,.34,KOPF2,0,.17,0,14); rohr(g,.8,.7,.38,KOPF,0,.53,0,14); flach(ring(g,.78,.11,KOPF3,0,.74,0));
      for(let i=0;i<9;i++){ const a=i*.698; ball(g,.2,i%2?0xe8c458:0xc89a38,Math.cos(a)*.62,.76,Math.sin(a)*.62,1.3,.5,1.3); }
      const ei=gruppe(g,0,.7,0); ei.userData.lebendig=true; const e=gruppe(ei,0,0,0);
      const EI=0x8adca4; ball(e,.74,EI,0,.76,0,1,1.05,1); ball(e,.6,EI,0,1.16,0,1,1.35,1);
      /* Tupfen liegen auf der Schale */
      [[0,.55,0xe8507a,.17],[.75,.95,0xe8507a,.14],[-.7,1.05,0xf4d848,.15],[.15,1.45,0xf4d848,.11],[-.25,.4,0xe8507a,.11],[1.7,.65,0xf4d848,.15],[-1.7,.6,0xe8507a,.16],[2.5,1.2,0xe8507a,.13],[-2.5,1.0,0xf4d848,.13],[3.14,.7,0xe8507a,.17],[-.35,1.65,0xe8507a,.08],[.55,.3,0xf4d848,.09]].forEach(([w,y,f,r])=>{ const rad=y<1?.74*Math.sqrt(Math.max(0,1-Math.pow((y-.76)/.78,2))):.6*Math.sqrt(Math.max(0,1-Math.pow((y-1.16)/.81,2))); const m=ball(e,r,f,Math.sin(w)*(rad-.01),y,Math.cos(w)*(rad-.01),1,1,.28); m.rotation.y=w; });
      strich(e,[-.34,1.62,.34],[-.17,1.82,.24],.035,0xd8fce4);
      verschmelze(e);
      k.anim.push(t=>{ const u=(t*.45)%2.2; ei.rotation.z=u<.7?Math.sin(u*18)*.07*Math.sin(u/.7*Math.PI):0; });
      schein(g,'rgba(150,255,190,.22)',0,1.9,.2,2.6); } },
  { x:13.0, z:1.4, dreh:-.32, steh:[12.2,3.7], kasten:[3.2,2.3], treffer:[2.9,2.8,2.0], baue(g,k){ /* 3 Schatztruhe */
      const K=0x2a6a78, K2=0x388492;
      [-1.15,1.15].forEach(a=>[-.6,.6].forEach(c=>ball(g,.19,GOLD3,a,.14,c)));
      box(g,2.7,1.0,1.45,K,0,.72,0); [-.9,-.3,.3,.9].forEach(a=>box(g,.54,.86,.03,K2,a,.72,.73));
      [-1.22,0,1.22].forEach(a=>box(g,.2,1.06,1.52,GOLD,a,.72,0)); box(g,2.76,.14,1.52,GOLD,0,.28,0); box(g,2.76,.1,1.52,GOLD,0,1.2,0);
      box(g,.5,.52,.1,GOLD2,0,.92,.8); ball(g,.09,SCHWARZ,0,.98,.86,1,1,.4); box(g,.07,.18,.03,SCHWARZ,0,.84,.86);
      /* offener, gewölbter Deckel */
      const dk=gruppe(g,0,1.24,-.72); dk.rotation.x=-.62;
      const w=walze(dk,.72,2.7,K,0,.62,0); w.rotation.z=Math.PI/2; w.position.z=-.1; w.scale.set(.66,2.7,.26);
      box(dk,2.7,1.24,.12,K,0,.62,0); [-1.22,0,1.22].forEach(a=>box(dk,.2,1.34,.5,GOLD,a,.62,-.1)); box(dk,2.76,.13,.5,GOLD,0,1.24,0); box(dk,2.4,1.0,.03,SAMT,0,.62,.17);
      /* Inhalt: Silbermünzen, Perlen, runde Schmucksteine, Silberbecher */
      box(g,2.5,.1,1.25,SAMT,0,1.24,0);
      const liste=[]; for(let i=0;i<80;i++){ const a=(zufall()-.5)*2.3, c=(zufall()-.5)*1.1; liste.push([a,1.31+(1-Math.abs(a)/1.3)*.18*zufall()+zufall()*.05,c,.13,.035,.13,[SILBER,0xb8c4d0,0xf0f4f8,GOLD2][i%4],0,(zufall()-.5)*.8,(zufall()-.5)*.8]); }
      MW.viele(g,GEO.cyl,liste);
      for(let i=0;i<20;i++){ const u=i/19; ball(g,.08,PERLE,-1.0+u*1.6,1.58-Math.sin(u*3.14)*.02-(u>.8?(u-.8)*.6:0),.25+Math.sin(u*3.14)*.35+(u>.85?(u-.85)*1.9:0)); }
      [[-.65,-.15],[.15,-.25],[.75,.2],[-.15,.12]].forEach(([a,c],i)=>ball(g,.17,SCHMUCK[i],a,1.52,c,1,.62,1));
      rohr(g,.24,.09,.34,SILBER,.9,1.72,-.2,12); walze(g,.06,.2,SILBER,.9,1.48,-.2);
      const f=schein(g,'rgba(255,250,220,.9)',.2,1.9,.3,.5); k.anim.push(t=>{ const s=.1+Math.max(0,Math.sin(t*2.6))*.55; f.scale.set(s,s,1); }); } },
  { x:-10.6, z:-3.0, steh:[-10.0,-1.1], r:1.05, treffer:[1.9,3.9,1.7], baue(g,k){ /* 4 Zauberstab im Ständer */
      rohr(g,.85,1.0,.25,KOPF2,0,.12,0,8); rohr(g,.5,.72,.55,KOPF,0,.52,0,8); walze(g,.62,.14,KOPF3,0,.86,0); flach(ring(g,.55,.05,LILA2,0,.95,0));
      [0,1,2].forEach(i=>{ const a=i*2.094+.5; strich(g,[Math.cos(a)*.45,.9,Math.sin(a)*.45],[Math.cos(a)*.36,1.35,Math.sin(a)*.36],.06,GOLD); strich(g,[Math.cos(a)*.36,1.35,Math.sin(a)*.36],[Math.cos(a)*.14,1.55,Math.sin(a)*.14],.05,GOLD); ball(g,.09,GOLD2,Math.cos(a)*.14,1.55,Math.sin(a)*.14); });
      flach(ring(g,.15,.045,GOLD,0,1.55,0));
      strich(g,[0,.92,0],[0,2.85,0],.095,0x4a2a68); [1.75,1.95,2.15].forEach(y=>flach(ring(g,.1,.03,GOLD,0,y,0))); ball(g,.15,GOLD,0,2.85,0);
      [-1,1].forEach(s=>{ strich(g,[0,2.72,.05],[s*.34,2.3,.14],.025,ROSA); ball(g,.07,ROSA,s*.34,2.28,.14,1,1.6,.5); });
      /* Stern an der Spitze */
      const st=gruppe(g,0,3.28,0); st.userData.lebendig=true; const s2=gruppe(st,0,0,0), M=basis(0xffe860);
      for(let i=0;i<5;i++){ const a=i*1.2566, m=kegel(s2,.17,.42,M,-Math.sin(a)*.28,Math.cos(a)*.28,0); m.rotation.z=a; m.scale.z=.09; }
      ball(s2,.22,M,0,0,0,1,1,.45); ball(s2,.07,basis(0xffffff),0,0,.11,1,1,.4); verschmelze(s2); ohneSchatten(s2);
      schein(st,'rgba(255,230,150,.6)',0,0,.05,1.7);
      const P=[0xf6a0ff,0x9ad8ff,0xfff0a0,0xff9ac0,0xb0ffc0].map(f=>hell(ball(g,.065,basis(f),0,2,0)));
      k.anim.push(t=>{ st.rotation.y=Math.sin(t*1.2)*.6; P.forEach((p,i)=>{ const a=t*1.7+i*1.2566, y=1.5+((t*.35+i/5)%1)*2.1; p.position.set(Math.cos(a)*.62,y,Math.sin(a)*.62); p.scale.setScalar(.04+.045*Math.abs(Math.sin(t*4+i))); }); }); } },
  { x:-5.9, z:HINTEN, wand:'hinten', steh:[-5.8,-11.3], kasten:[3.1,2.4], treffer:[2.5,3.3,1.5], trefferY:.9, baue(g,k){ /* 5 Kerzenhalter */
      /* Wandhalter: runde Rückplatte mit geschwungenem Arm */
      flach(walze(g,.5,.1,GOLD3,0,1.35,.08)); ring(g,.5,.06,GOLD,0,1.35,.14); ball(g,.16,GOLD2,0,1.35,.17,1,1,.7);
      strich(g,[0,1.35,.15],[0,1.45,.5],.09,GOLD); strich(g,[0,1.45,.5],[0,1.86,.65],.09,GOLD); ring(g,.22,.045,GOLD,0,1.15,.35,4.6).rotation.y=Math.PI/2;
      /* runder Goldteller */
      walze(g,.82,.1,GOLD,0,1.92,.65); flach(ring(g,.82,.065,GOLD2,0,1.98,.65)); rohr(g,.55,.23,.18,GOLD3,0,1.8,.65,16); ball(g,.12,GOLD2,0,1.66,.65);
      /* drei dicke Kerzen, verschieden hoch, im Dreieck */
      const flammen=[[-.1,.4,1.45,.26,0xf8ecd0],[-.4,.88,.85,.22,0xe86a58],[.38,.85,.5,.24,0xf4c050]].map(([a,c,l,r,f])=>{ const y=1.97;
        walze(g,r,l,f,a,y+l/2,c); flach(ring(g,r*.88,.035,f,a,y+l,c)); [[.9,.8],[2.3,.62],[-.4,.9]].forEach(([w,u])=>ball(g,.055,f,a+Math.sin(w)*r,y+l*u,c+Math.cos(w)*r,1,2.3,1)); walze(g,.014,.12,SCHWARZ,a,y+l+.05,c);
        const q=gruppe(g,a,y+l+.07,c); q.userData.lebendig=true; hell(ball(q,.13,basis(0xff9a20),0,.17,0,.85,1.7,.85)); hell(ball(q,.07,basis(0xfff0a0),0,.13,.07,.9,1.5,.9)); schein(q,'rgba(255,190,70,.6)',0,.18,.09,1.1); return q; });
      k.anim.push(t=>flammen.forEach((f,i)=>{ f.scale.y=.9+Math.sin(t*(10+i)+i*2)*.14+Math.sin(t*6.3+i)*.07; f.rotation.z=Math.sin(t*(5+i*.6)+i)*.09; }));
      ohneSchatten(g); } },
  { x:-12.1, z:HINTEN, wand:'hinten', steh:[-11.8,-11.3], kasten:[2.7,.9], treffer:[2.6,3.3,.9], trefferY:1.15, baue(g,k){ /* 6 Reimzettel */
      box(g,2.5,2.95,.14,HOLZ,0,2.85,.14); [-1.27,1.27].forEach(a=>box(g,.16,3.1,.2,HOLZ3,a,2.85,.16)); [1.35,4.35].forEach(y=>box(g,2.7,.16,.2,HOLZ3,0,y,.16));
      strich(g,[-1.0,4.4,.15],[0,5.0,.1],.03,HOLZ3); strich(g,[1.0,4.4,.15],[0,5.0,.1],.03,HOLZ3); ball(g,.13,GOLD,0,5.0,.12);
      MW.tafel(g,reimBild(),1.85,2.22,0,2.85,.23);
      [4.02,1.68].forEach(y=>{ const r=walze(g,.13,2.05,0xf0dca8,0,y,.31); r.rotation.z=Math.PI/2; [-1.07,1.07].forEach(a=>ball(g,.1,GOLD3,a,y,.31)); });
      ball(g,.2,0xc0283c,.55,1.95,.3,1,1,.4); ball(g,.09,0xe05060,.55,1.95,.37,1,1,.4); [-1,1].forEach(s=>box(g,.11,.45,.03,0xc0283c,.55+s*.1,1.68,.46).rotation.z=s*.3);
      /* große Schreibfeder am Rahmen */
      const f=gruppe(g,1.18,2.7,.42); f.rotation.z=-.5; strich(f,[0,-.75,0],[0,.75,0],.025,CREME); ball(f,.28,WEISS,0,.35,0,.7,2.0,.14); ball(f,.18,0x58a8e0,0,.78,.02,.75,1.5,.16); kegel(f,.045,.18,SCHWARZ,0,-.83,0).rotation.x=Math.PI;
      ohneSchatten(g); } },
  { x:-9.8, z:5.0, steh:[-7.4,5.5], r:1.8, treffer:[3.5,1.9,3.2], baue(g,k){ /* 7 Drachennest */
      const Z=[0xd8ac60,0xb88840,0xecc880,0x946428], STROHF=0xf0d890;
      [[1.45,.24,.2,3],[1.55,.22,.44,0],[1.42,.18,.66,1]].forEach(([r,d,y,f])=>flach(ring(g,r,d,Z[f],0,y,0)));
      walze(g,1.35,.12,Z[3],0,.08,0); walze(g,1.25,.18,Z[1],0,.24,0);
      /* verflochtene Zweige im Rand */
      for(let i=0;i<70;i++){ const a=zufall()*6.283, r=1.35+zufall()*.35, y=.15+zufall()*.7, a2=a+.55+zufall()*.3, r2=1.35+zufall()*.35; strich(g,[Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(a2)*r2,y+(zufall()-.5)*.4,Math.sin(a2)*r2],.04,Z[i%4]); }
      /* deutlich abstehende Zweigenden mit kleiner Gabel */
      for(let i=0;i<30;i++){ const a=i*6.283/30+zufall()*.12, y=.22+zufall()*.5, a2=a+(i%2?.3:-.3), l=1.62+zufall()*.16, y2=y+.1+zufall()*.55, f=Z[i%3];
        const p=[Math.cos(a)*1.35,y,Math.sin(a)*1.35], q=[Math.cos(a2)*l,y2,Math.sin(a2)*l], m=[(p[0]+q[0])/2,(y+y2)/2,(p[2]+q[2])/2];
        strich(g,p,q,.045,f); strich(g,m,[m[0]*1.1,m[1]+.3,m[2]*1.1],.028,f); }
      /* Stroh in der Mulde */
      for(let i=0;i<90;i++){ const a=zufall()*6.283, d=Math.sqrt(zufall())*1.05, m=hell(box(g,.3+zufall()*.35,.025,.03,i%3?STROHF:0xfff0b8,Math.cos(a)*d,.35+zufall()*.09,Math.sin(a)*d)); m.rotation.y=zufall()*3.14; m.rotation.z=(zufall()-.5)*.35; }
      /* zerbrochene Eierschalen: offene Stücke mit gezackter Kante (kein ganzes Ei) */
      const SCH=mat(0xfdf6e4,{side:THREE.DoubleSide});
      [[-.5,.62,.3,.45,.35,-.3],[.55,.58,-.25,.36,-.5,.35],[.25,.5,.6,.26,1.25,.2]].forEach(([x,y,z,r,kx,kz])=>{ const q=gruppe(g,x,y,z); q.rotation.set(kx,x*2,kz);
        const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,6,0,Math.PI*2,Math.PI*.62,Math.PI*.38),SCH); m.castShadow=true; q.add(m);
        const hoehe=r*Math.cos(Math.PI*.62), rand=r*Math.sin(Math.PI*.62);
        for(let i=0;i<8;i++){ const a=i*.785, zk=kegel(q,r*.28,r*(i%2?.42:.7),SCH,Math.cos(a)*rand*.97,hoehe+r*(i%2?.18:.31),Math.sin(a)*rand*.97); zk.rotation.y=-a+Math.PI/2; zk.scale.z=.025; } });
      /* Flaumfedern: liegend in der Mulde, groß am Rand steckend */
      [[-.1,-.55,.4,0xffffff],[.75,.4,2.2,0x9ad8ff],[-.75,-.1,-1.0,ROSA],[-.1,.15,1.3,0xffffff]].forEach(([x,z,w,f])=>{ const q=gruppe(g,x,.5,z); q.rotation.y=w; ball(q,.17,f,0,0,0,2.1,.18,.75); strich(q,[-.5,.02,0],[.3,.05,0],.014,CREME); });
      [[-1.35,1.05,.7,.7,0x58c8a0],[1.45,1.1,.3,-.6,0xf06a80],[.2,1.05,-1.45,.3,0x58a8e0]].forEach(([x,y,z,w,f])=>{ const q=gruppe(g,x,y,z); q.rotation.z=w; strich(q,[0,-.4,0],[0,.5,0],.022,CREME); ball(q,.2,f,0,.28,0,.65,1.9,.18); });
      [[-.3,-.2],[.15,-.05],[.9,-.6]].forEach(([x,z])=>[[0,0],[.1,.06],[-.09,.07]].forEach(([a,c])=>ball(g,.09,WEISS,x+a,.5,z+c,1.2,.7,1)));
      /* Flaumfedern schweben über dem Nest */
      const flaum=[0xffffff,ROSA,0x9ad8ff].map(f=>{ const q=gruppe(g,-.2,1.6,0); q.userData.lebendig=true; const m=ball(q,.14,basis(f),0,0,0,.55,1.5,.1); m.castShadow=false; strich(q,[0,-.26,0],[0,.16,0],.012,CREME); return q; });
      k.anim.push(t=>flaum.forEach((q,i)=>{ const u=(t*.14+i/3)%1; q.position.set((i-1)*.55+Math.sin(u*8+i)*.25,1.2+u*1.2,Math.cos(u*5+i)*.2); q.rotation.z=Math.sin(u*9+i)*.7; q.scale.setScalar(Math.min(1,Math.sin(u*Math.PI)*1.6)+.01); })); } },
  { x:5.0, z:-1.2, steh:[4.7,.7], r:.95, treffer:[1.9,3.1,1.7], baue(g,k){ /* 8 Edelsteinkrone */
      rohr(g,.78,.9,.22,KOPF2,0,.11,0,10); rohr(g,.42,.52,.95,KOPF3,0,.68,0,10); rohr(g,.68,.45,.22,KOPF,0,1.24,0,10); flach(ring(g,.46,.05,GOLD3,0,.45,0));
      ball(g,.78,SAMT,0,1.47,0,1,.34,1); [-1,1].forEach(a=>[-1,1].forEach(c=>{ ball(g,.09,GOLD2,a*.54,1.44,c*.54); ball(g,.07,GOLD,a*.58,1.3,c*.58,1,1.8,1); }));
      const kr=gruppe(g,0,1.66,0); kr.userData.lebendig=true; const q=gruppe(kr,0,0,0);
      rohr(q,.62,.55,.46,mat(GOLD2,{side:THREE.DoubleSide}),0,.25,0,20,true); flach(ring(q,.55,.06,GOLD,0,.04,0)); flach(ring(q,.62,.05,GOLD,0,.47,0));
      for(let i=0;i<8;i++){ const a=i*Math.PI/4, x=Math.sin(a), z=Math.cos(a), hoch=i%2?.34:.52;
        const s=kegel(q,.17,hoch,GOLD2,x*.62,.48+hoch/2,z*.62); s.rotation.y=a; s.scale.z=.07; ball(q,.095,i%2?PERLE:GOLD,x*.62,.5+hoch,z*.62);
        const st=ball(q,i%2?.085:.125,SCHMUCK[Math.floor(i/2)%4],x*.6,.25,z*.6,1,1.15,.5); st.rotation.y=a; }
      ball(q,.5,0x8a1848,0,.34,0,1,.62,1);
      verschmelze(q); ohneSchatten(q);
      k.anim.push(t=>{ kr.rotation.y=Math.sin(t*.55)*.7; kr.position.y=1.66+Math.sin(t*1.8)*.05; });
      const f=schein(g,'rgba(255,245,200,.9)',.45,2.35,.5,.5); k.anim.push(t=>{ const s=.05+Math.max(0,Math.sin(t*3.1))*.55; f.scale.set(s,s,1); }); } },
  { x:-14.3, z:-8.2, dreh:.62, steh:[-12.9,-6.4], r:1.25, treffer:[2.4,3.9,1.4], baue(g,k){ /* 9 Goldene Harfe */
      rohr(g,1.15,1.25,.2,KOPF2,0,.1,0,16); walze(g,1.0,.1,SAMT,0,.25,0); flach(ring(g,1.0,.045,GOLD3,0,.3,0));
      /* Säule links, Klangkörper schräg, geschwungener Hals oben */
      strich(g,[-.85,.3,0],[-.85,3.35,0],.12,GOLD2); [.5,.7,3.0].forEach(y=>flach(ring(g,.14,.04,GOLD,-.85,y,0))); ball(g,.2,GOLD,-.85,.42,0); ball(g,.23,GOLD2,-.85,3.5,0); ball(g,.1,ROSA,-.85,3.76,0);
      strich(g,[-.78,.48,0],[.85,2.75,0],.19,GOLD); strich(g,[-.75,.44,.13],[.86,2.68,.13],.05,0xffe680); ball(g,.23,GOLD,.85,2.75,0);
      const hals=[[-.85,3.35],[-.45,3.12],[0,2.88],[.45,2.82],[.85,2.95],[1.08,3.22]];
      for(let i=1;i<hals.length;i++){ strich(g,[hals[i-1][0],hals[i-1][1],0],[hals[i][0],hals[i][1],0],.11,GOLD2); ball(g,.12,GOLD2,hals[i][0],hals[i][1],0); }
      strich(g,[.85,2.75,0],[.85,2.95,0],.12,GOLD2); ring(g,.18,.06,GOLD2,.93,3.28,0,4.6).rotation.z=-.4;
      for(let i=0;i<9;i++){ const x=-.62+i*.15, unten=.48+(x+.78)*1.39+.1; const oben=x<0?2.88+(-x/.85)*.47:(x<.45?2.88-x*.13:2.82+(x-.45)*.3); if(oben-unten>.15){ strich(g,[x,unten,0],[x,oben,0],.014,0xfffaf0); ball(g,.04,GOLD3,x,oben,.1); } }
      const noten=[0xfff0a0,0x9ae0ff,0xffa8d0,0xb8ffb0].map((f,i)=>{ const q=gruppe(g,0,3,0); q.userData.lebendig=true; const M=basis(f); ball(q,.12,M,0,0,0,1.25,.95,.5); box(q,.04,.42,.04,M,.12,.2,0); const fa=box(q,.2,.08,.04,M,.2,.37,0); fa.rotation.z=-.5; ohneSchatten(q); return q; });
      k.anim.push(t=>noten.forEach((q,i)=>{ const u=(t*.2+i/4)%1; q.position.set(-.2+(i%2?1:-1)*(.2+u*.7)+Math.sin(u*9+i)*.15,2.2+u*2.1,.45); q.rotation.z=Math.sin(t*2+i)*.25; q.scale.setScalar(Math.min(1,Math.sin(u*Math.PI)*1.5)+.01); }));
      schein(g,'rgba(255,215,110,.25)',0,2.0,.3,3.4); } },
  { x:6.3, z:6.0, steh:[6.0,3.1], r:2.2, treffer:[4.3,1.6,4.0], baue(g,k){ /* 10 Warme Quelle */
      walze(g,1.75,.1,0x1e6a80,0,.06,0);
      const wasser=bild(256,256,(c)=>{ const v=c.createRadialGradient(128,128,10,128,128,128); v.addColorStop(0,'#d8fff4'); v.addColorStop(.5,'#58d0d0'); v.addColorStop(1,'#1e86a8'); c.fillStyle=v; c.fillRect(0,0,256,256);
        c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let i=0;i<26;i++){ const x=30+zufall()*196, y=30+zufall()*196; c.beginPath(); c.arc(x,y,4+zufall()*14,zufall()*3,3.4+zufall()*2.5); c.stroke(); } });
      const w=new THREE.Mesh(new THREE.CircleGeometry(1.72,32),new THREE.MeshLambertMaterial({map:wasser,emissive:0x0c3a40})); w.rotation.x=-Math.PI/2; w.position.y=.3; w.receiveShadow=true; g.add(w);
      /* Rand aus runden Steinen */
      for(let i=0;i<17;i++){ const a=i*6.283/17, r=.36+((i*7)%5)*.035; ball(g,r,[KOPF,KOPF2,KOPF3][i%3],Math.cos(a)*1.86,.24,Math.sin(a)*1.86,1.1,.8,1.1); }
      /* kleiner Zulauf: Felsen mit Wasserstrahl */
      ball(g,.55,KOPF2,-1.35,.55,-1.2,1,1.2,.9); ball(g,.36,KOPF,-1.35,1.2,-1.22);
      [[[-1.22,.98,-.95],[-1.0,.85,-.72]],[[-1.0,.85,-.72],[-.86,.34,-.55]]].forEach(([a,b])=>strich(g,a,b,.09,basis(0x9af0f0)));
      /* Badeente */
      const e=gruppe(g,.3,.36,.35); e.userData.lebendig=true; const e2=gruppe(e,0,0,0);
      ball(e2,.28,GELB,0,.12,0,1.25,.8,1); ball(e2,.18,GELB,.22,.43,0); ball(e2,.09,ORANGE,.41,.4,0,1.2,.5,1); [-1,1].forEach(v=>{ ball(e2,.032,SCHWARZ,.34,.49,v*.1); ball(e2,.13,0xf0b828,-.05,.16,v*.24,1.3,.7,.4); }); kegel(e2,.1,.22,GELB,-.34,.24,0).rotation.z=.9; verschmelze(e2);
      /* Ringe auf dem Wasser, Blubberblasen */
      const ringe=[0,1,2].map(i=>{ const m=hell(ring(g,1,.025,basis(0xffffff,{transparent:true,opacity:.5,depthWrite:false}),0,.32,0)); m.rotation.x=Math.PI/2; return m; });
      const blasen=[[-.7,.5],[.9,-.3],[-.2,-.9],[-.9,-.2],[.8,.9]].map(([x,z])=>hell(ball(g,.1,basis(0xe8ffff),x,.32,z)));
      k.anim.push(t=>{ e.position.set(.2+Math.sin(t*.5)*.6,.36+Math.sin(t*2.3)*.04,.3+Math.cos(t*.5)*.45); e.rotation.y=t*.5; e.rotation.z=Math.sin(t*2)*.08;
        ringe.forEach((m,i)=>{ const u=(t*.28+i/3)%1; m.position.set(-.75,.32,-.45); const s=.15+u*.85; m.scale.set(s,s,.4); m.material.opacity=.6*(1-u); });
        blasen.forEach((b,i)=>{ const u=(t*.8+i*.37)%1; b.scale.setScalar(.02+.11*Math.sin(u*Math.PI)); b.position.y=.3+u*.12; }); });
      ohneSchatten(g);
      dampf(k,g,0,.5,0,{ n:12, hoch:2.4, gr:.42, breit:1.1, tempo:.2, deck:.34 });
      schein(g,'rgba(180,255,245,.2)',0,.9,0,4.2); } }
];

return { titel:'Die Drachenhöhle', breite:36, tiefe:27, oben:['24,8,6','60,20,14','110,44,28'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Das Schlosstor am Abend. Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Die Zugbrücke senkt sich über den Wassergraben, dahinter schwingt das Schlosstor auf. */
RAEUME3D.maerchenwald[4] = (function(){
const B=36, T=27;
const GV=-6.4, GH=-9.8;      /* Wassergraben: vorderes und hinteres Ufer */
const WZ=-10.1;              /* Vorderseite der Schlossmauer */
const SZ=-10.0;              /* Drehachse der Zugbrücke */
const HIMMEL=0xf2a890;
const G=MW.GOLD, STEIN=0xd9c8c0, STEIN2=0xb7a2a6, STEIN3=0x8f7c8a, ROSA=0xd8709a, BLAU=0x5a72c0, LILA=0x7a5ac0, ROT=0xc0303a, EISEN=0x34343e;
const kugel=()=>new THREE.SphereGeometry(1,8,6);
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
/* Körper mit weniger Dreiecken für kugelreiche Teile */
function leicht(g){ const k=new THREE.SphereGeometry(1,10,7); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); }
function mauerBild(){
  return bild(512,512,g=>{ g.fillStyle='#8c7884'; g.fillRect(0,0,512,512);
    for(let r=0;r<10;r++) for(let s=-1;s<6;s++){ const x=s*102.4+(r%2)*51, v=Math.floor(zufall()*22)-11;
      const mal=xx=>{ g.fillStyle='rgb('+(212+v)+','+(188+v)+','+(186+v)+')'; g.fillRect(xx+3,r*51.2+3,97,46); g.fillStyle='rgba(255,240,225,.22)'; g.fillRect(xx+5,r*51.2+5,93,6); };
      mal(x); if(x<0) mal(x+512); if(x+102>512) mal(x-512); } });
}
/* flache Fahne, weht an der linken Kante (Mast) */
function wimpel(k,par,x,y,z,farbe,l,h,phase){
  const geo=new THREE.PlaneGeometry(l,h,8,2), p=geo.attributes.position, grund=[];
  for(let i=0;i<p.count;i++){ const u=(p.getX(i)+l/2)/l; grund.push([u*l,p.getY(i)*(1-u*.85)]); p.setXYZ(i,grund[i][0],grund[i][1],0); }
  const m=new THREE.Mesh(geo,basis(farbe,{side:THREE.DoubleSide})); m.position.set(x,y,z); m.frustumCulled=false; par.add(m);
  k.anim.push(t=>{ for(let i=0;i<p.count;i++){ const u=grund[i][0]/l; p.setZ(i,Math.sin(t*4+phase-u*6)*.16*u); p.setY(i,grund[i][1]+Math.sin(t*3+phase-u*4)*.05*u); } p.needsUpdate=true; });
}

/* ---------- Himmel, Wiese und Pflaster ---------- */
function grund(k){
  const sc=MW.freiluft(k,{ himmelLicht:0xffdccc, grund:0x6a5a70, staerke:.78, sonne:0xffbc80, sonneStaerke:.52, bodenFarbe:'#5f8c46' });
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#2e3478'); v.addColorStop(.27,'#6a58b0'); v.addColorStop(.4,'#d4749c'); v.addColorStop(.47,'#f89878'); v.addColorStop(.52,'#ffd494'); v.addColorStop(1,'#ffd494'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide})); sc.add(kuppel);
  schein(sc,'rgba(255,220,150,.9)',30,9,-68,26);
  /* Abendwolken, ziehen langsam */
  const wolke=leuchtBild('rgba(255,200,200,.85)');
  [[-44,13,-58,20],[-14,19,-66,24],[14,12,-64,18],[48,18,-48,22],[-62,16,-20,20],[64,12,-6,18]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.75})); s.position.set(x,y,z); s.scale.set(w,w*.24,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* gepflasterter Vorplatz mit Wegen */
  const stein=MW.pflasterBild([184,160,150],'#6e5a5e');
  const w=bild(1024,768,g=>{
    const X=x=>(x+B/2)/B*1024, Z=z=>(z+T/2)/T*768;
    const form=()=>{ g.beginPath();
      g.moveTo(X(-3),Z(GV)); g.lineTo(X(3),Z(GV)); g.quadraticCurveTo(X(4),Z(-3.4),X(9),Z(-2.6)); g.quadraticCurveTo(X(11.4),Z(1),X(6),Z(3.6));
      g.quadraticCurveTo(X(3),Z(5),X(2.6),Z(9)); g.lineTo(X(3.4),Z(13.5)); g.lineTo(X(-1.4),Z(13.5)); g.quadraticCurveTo(X(-.6),Z(8),X(-3),Z(6));
      g.quadraticCurveTo(X(-10),Z(4.6),X(-9.2),Z(-1)); g.quadraticCurveTo(X(-8),Z(-3.4),X(-4),Z(-3.4)); g.closePath(); };
    g.strokeStyle='rgba(150,120,100,.55)'; g.lineWidth=18; g.lineJoin='round'; form(); g.stroke();
    form(); g.save(); g.clip(); for(let x=0;x<1024;x+=170) for(let z=0;z<768;z+=170) g.drawImage(stein.image,x,z,170,170); g.restore();
  });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(B,T),new THREE.MeshLambertMaterial({map:w,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.008; m.receiveShadow=true; sc.add(m);
}

/* ---------- Wassergraben mit Ufersteinen, Seerosen und Glitzern ---------- */
function graben(k){
  const sc=k.scene;
  const wasser=new THREE.Mesh(new THREE.PlaneGeometry(190,GV-GH),mat(0x4a6cb0,{emissive:0x1c2450})); wasser.rotation.x=-Math.PI/2; wasser.position.set(0,.004,(GV+GH)/2); wasser.receiveShadow=true; sc.add(wasser);
  const ufer=[];
  for(let i=0;i<150;i++){ const x=-45+i*.6+zufall()*.2; if(Math.abs(x)<=2.75) continue; ufer.push([x,.04,GV+.04,.34+zufall()*.1,.14+zufall()*.07,.24,[0xc4b0ac,0xa8949a,0xd8c8bc][i%3],zufall()]);
    ufer.push([x,.06,GH-.08,.36,.2+zufall()*.1,.26,[0xb4a0a4,0x988690,0xc8b8b0][i%3],zufall()]); }
  MW.viele(sc,GEO.sph,ufer);
  const band=gruppe(sc,0,0,0); [-1,1].forEach(v=>box(band,92.8,.1,.4,STEIN3,v*48.6,.02,(GH+WZ)/2-.05)); /* Lücke am Tor */ ohneSchatten(band);
  /* Seerosen und Schilf, außerhalb der Schwimmbahnen */
  const blatt=[], bl=[], schilf=[];
  [[-17.4,-6.9],[-14,-9.45],[-9.6,-6.8],[-6.2,-9.45],[6.6,-6.8],[10.6,-9.45],[14.4,-6.85],[17.6,-9.2],[-20,-8],[21,-7.4]].forEach(([x,z],i)=>{ blatt.push([x,.03,z,.34,.014,.26,0x4a8a3c,i]); blatt.push([x+.45,.032,z+.1,.2,.012,.16,0x62a048,i*2]); if(i%2===0) { bl.push([x,.09,z,.13,.08,.13,0xf49ac0]); bl.push([x,.15,z,.05,.05,.05,0xffe066]); } });
  [-22.5,-18.4,18.6,23].forEach(x=>{ for(let i=0;i<14;i++){ const px=x+(zufall()-.5)*1.4, pz=-9.4+zufall()*.5, h=.5+zufall()*.6; schilf.push([px,h/2,pz,.03,h,.03,i%2?MW.SCHILF:MW.LAUB3,0,(zufall()-.5)*.3,(zufall()-.5)*.3]); } });
  MW.viele(sc,GEO.cyl,blatt); MW.viele(sc,GEO.sph,bl); MW.viele(sc,GEO.box,schilf);
  /* Glitzerstreifen im Wasser */
  const n=34, streif=new THREE.InstancedMesh(GEO.box,basis(0xffc8b0),n), o=new THREE.Object3D(); streif.frustumCulled=false; sc.add(streif);
  k.anim.push(t=>{ for(let i=0;i<n;i++){ const x=-24+((t*.25+i*1.43)%48), z=GH+.35+(i*7%11)*.27, s=Math.max(0,Math.sin(t*1.7+i*2.2)); o.position.set(x,.012,z); o.scale.set(.12+s*.55,.008,.035); if(Math.abs(x)<2.3) o.scale.set(0,0,0); o.updateMatrix(); streif.setMatrixAt(i,o.matrix); } streif.instanceMatrix.needsUpdate=true; });
}

/* ---------- Schwäne (und Schwanenküken) ---------- */
function schwan(k,punkte,tempo,start,kueken){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]), r=gruppe(g,0,0,0), F=kueken?0xc8c0c0:0xfffaf4;
  ball(r,.44,F,0,.22,0,1.45,.7,.95); kegel(r,.2,.44,F,-.68,.36,0).rotation.z=1.0;
  [-1,1].forEach(s=>{ const f=ball(r,.3,F,-.12,.38,s*.3,1.5,.65,.35); f.rotation.z=.18; ball(r,.18,F,-.44,.48,s*.24,1.5,.45,.35).rotation.z=.4; });
  const P=[[.45,.3],[.7,.55],[.68,.82],[.55,1.04],[.62,1.2],[.78,1.2]];
  for(let i=0;i<P.length-1;i++){ strich(r,[P[i][0],P[i][1],0],[P[i+1][0],P[i+1][1],0],.1-i*.008,F); ball(r,.1-i*.008,F,P[i+1][0],P[i+1][1],0); }
  ball(r,.13,F,.8,1.19,0,1.2,.95,.9); kegel(r,.065,.24,0xf08a24,1.03,1.14,0).rotation.z=-1.75; ball(r,.055,MW.SCHWARZ,.91,1.19,0,1,1,1.3); [-1,1].forEach(s=>ball(r,.022,MW.SCHWARZ,.86,1.23,s*.095));
  const welle=ring(r,.62,.018,basis(0xcfe0ff),0,.02,0); welle.rotation.x=Math.PI/2; welle.scale.set(1.3,.85,1); welle.castShadow=false;
  if(kueken) r.scale.setScalar(.46);
  verschmelze(r); laeufer(k,g,punkte,tempo,start,2);
}

/* ---------- Schloss: Mauer, Türme, Torhaus, Palast ---------- */
function turm(k,par,x,z,r,h,dach,dh,fahne){
  rohr(par,r,r*1.08,h,STEIN,x,h/2,z,16);
  walze(par,r*1.14,.26,STEIN2,x,h-.13,z); walze(par,r*1.12,.22,STEIN3,x,.11,z);
  kegel(par,r*1.34,dh,dach,x,h+dh/2,z); ball(par,r*.14,G,x,h+dh+.08,z);
  const fenster=basis(0xffd878);
  [h*.42,h*.72].forEach((y,i)=>{ if(y<1.2) return; const b=Math.min(.42,r*.36); box(par,b+.14,b*1.6+.12,.1,STEIN3,x,y,z+r*(1.02+(h-y)/h*.04)-.02); box(par,b,b*1.6,.06,fenster,x,y,z+r*(1.02+(h-y)/h*.04)+.04).castShadow=false; ball(par,b/2,fenster,x,y+b*.8,z+r*(1.02+(h-y)/h*.04)+.02,1,1,.25); box(par,.04,b*1.6,.03,STEIN3,x,y,z+r*(1.02+(h-y)/h*.04)+.09); });
  if(fahne!==undefined){ walze(par,.035,1.1,EISEN,x,h+dh+.55,z); ball(par,.07,G,x,h+dh+1.12,z); wimpel(k,k.scene,x+.03,h+dh+.86,z,fahne,1.15,.48,x); }
}
function schloss(k){
  const sc=k.scene, tex=mauerBild();
  [-1,1].forEach(s=>{ MW.mauer(sc,tex,38,4.4,1.3,s*(2.15+19),2.2,WZ-.65);
    /* Torpfosten, etwas vorspringend */
    MW.mauer(sc,tex,1.15,5.3,1.4,s*2.725,2.65,WZ-.66); });
  MW.mauer(sc,tex,4.3,1.35,1.4,0,4.625,WZ-.66);
  const fest=gruppe(sc,0,0,0);
  box(fest,76,.2,.2,STEIN2,-0,4.45,WZ-.75);
  for(let x=-40;x<=40;x+=1.25) if(Math.abs(x)>3.6){ box(fest,.7,.5,.5,STEIN,x,4.78,WZ-.3); box(fest,.78,.1,.58,STEIN2,x,5.06,WZ-.3); }
  [-1,1].forEach(s=>{ box(fest,38,.22,.14,STEIN2,s*21.15,4.34,WZ+.03); box(fest,38,.3,.12,STEIN3,s*21.15,.17,WZ+.03); });
  /* Torbogen aus hellen Steinen */
  [-1,1].forEach(s=>{ for(let i=0;i<8;i++) box(fest,i%2?.36:.48,.47,.16,i%2?0xf2e4d4:0xe0ccc0,s*(i%2?2.34:2.4),.25+i*.49,WZ+.06); });
  for(let i=0;i<11;i++){ const x=-2.4+i*.48; box(fest,.45,i===5?.62:.4,.16,i%2?0xf2e4d4:0xe0ccc0,x,4.22+(i===5?.1:0)+(1-Math.pow((i-5)/5,2))*.12,WZ+.07); }
  for(let i=0;i<7;i++) box(fest,.5,.44,.5,STEIN,-3+i,5.52,WZ-.35);
  box(fest,6.8,.18,.3,STEIN2,0,5.26,WZ-.02);
  /* goldene Krone über dem Bogen */
  box(fest,.9,.2,.1,G,0,4.84,WZ+.12); [-.36,-.18,0,.18,.36].forEach((x,i)=>{ kegel(fest,.11,i%2?.24:.38,G,x,5.0+(i%2?0:.07),WZ+.12); ball(fest,.055,i%2?G:ROT,x,5.13+(i%2?0:.14),WZ+.12); });
  [-.25,0,.25].forEach((x,i)=>ball(fest,.06,i===1?0x4a8ae0:ROT,x,4.84,WZ+.19));
  [-1,1].forEach(s=>box(fest,.28,.28,.16,0x2a1a20,s*2.38,4.7,WZ+.1));
  /* Torgang: Seiten, Decke, Boden */
  [-1,1].forEach(s=>box(fest,.08,3.95,1.35,0x9a7c70,s*2.17,1.97,WZ-.67));
  box(fest,4.3,.04,7.7,0xb89a86,0,-.005,WZ-3.75);
  /* Rosen an der Mauer */
  const blatt=[], rosen=[];
  [-16.6,-9.4,-6.6,6.7,9.6,16.4].forEach(x=>{ for(let i=0;i<46;i++){ const px=x+(zufall()-.5)*1.7*(1-i/70), py=.2+i*.062+zufall()*.2; blatt.push([px,py,WZ+.07,.18,.14,.08,[MW.LAUB,MW.LAUB2,MW.LAUB3][i%3],0]); if(i%4===0) rosen.push([px+.06,py+.04,WZ+.17,.095,.095,.06,[0xe8507a,0xf4a0c0,0xd02848][i%3]]); } });
  MW.viele(sc,GEO.sph,blatt); MW.viele(sc,GEO.sph,rosen);
  /* Mauerfenster, warm erleuchtet */
  const warm=basis(0xffcc70);
  [-17,-14.4,-8,8,14.4,17].forEach(x=>{ box(fest,.62,1.05,.08,STEIN3,x,2.75,WZ+.02); box(fest,.42,.82,.06,warm,x,2.72,WZ+.06); ball(fest,.21,warm,x,3.13,WZ+.05,1,1,.2); box(fest,.05,1.0,.04,STEIN3,x,2.78,WZ+.1); box(fest,.42,.05,.04,STEIN3,x,2.7,WZ+.1); box(fest,.78,.12,.24,0xf2e4d4,x,2.2,WZ+.1); });
  /* Türme an der Mauer */
  turm(k,fest,-4.4,WZ-.5,1.15,5.2,ROSA,2.2,0xf2c14e); turm(k,fest,4.4,WZ-.5,1.15,5.2,ROSA,2.2,0xf2c14e);
  turm(k,fest,-11.4,WZ-.5,1.2,4.8,BLAU,2.3,ROT); turm(k,fest,11.4,WZ-.5,1.2,4.8,BLAU,2.3,LILA);
  turm(k,fest,-20,WZ-.4,1.7,5.6,LILA,2.8,0x2e9ac8); turm(k,fest,20,WZ-.4,1.7,5.6,LILA,2.8,0xf06a90);
  turm(k,fest,-31,WZ-.4,1.5,5,ROSA,2.5); turm(k,fest,31,WZ-.4,1.5,5,BLAU,2.5);
  /* kleine Wimpel auf den Zinnen */
  [-15.5,-8.9,-6.6,6.4,8.9,15.5].forEach((x,i)=>{ walze(fest,.025,.9,EISEN,x,5.5,WZ-.3); ball(fest,.055,G,x,5.98,WZ-.3); wimpel(k,sc,x+.02,5.72,WZ-.3,[ROT,0xf2c14e,LILA,0x2e9ac8][i%4],.8,.36,i*1.7); });
  /* Palast dahinter */
  const palast=gruppe(sc,0,0,0);
  box(palast,15,7,3.6,0xe6d4d8,0,3.5,-19.4); box(palast,8,3.4,3,0xeadce0,0,8.6,-19.8);
  [[7.1,15.4,4.2],[10.4,8.4,3.4]].forEach(([y,w,d])=>box(palast,w,.28,d,STEIN2,0,y,-19.4-(y>8?.4:0)));
  [[0,11.5,-19.8,4.4,2.4],[-5.8,8.1,-19.4,2.4,1.7],[5.8,8.1,-19.4,2.4,1.7]].forEach(([x,y,z,r,h])=>{ const d=kegel(palast,r,h,x?ROSA:BLAU,x,y,z); d.geometry=new THREE.ConeGeometry(1,1,4); d.rotation.y=Math.PI/4; });
  for(let i=0;i<7;i++){ const x=-6+i*2; [3.2,5.4].forEach(y=>{ if(y<4 && Math.abs(x)<2.5) return; box(palast,.65,1.1,.08,warm,x,y,-17.56); ball(palast,.33,warm,x,y+.55,-17.58,1,1,.15); box(palast,.06,1.35,.05,STEIN3,x,y+.1,-17.5); }); }
  [-2,0,2].forEach(x=>{ box(palast,.65,1.1,.08,warm,x,8.9,-18.26); ball(palast,.33,warm,x,9.45,-18.28,1,1,.15); });
  /* Festsaal-Eingang, nur durch das Tor zu sehen */
  box(palast,3,2.9,.1,STEIN2,0,1.45,-17.56); box(palast,2.4,2.4,.1,basis(0xffe29a),0,1.2,-17.5); ball(palast,1.2,basis(0xffe29a),0,2.4,-17.52,1,.5,.06);
  turm(k,palast,-8.4,-18,1.35,9.2,BLAU,3.4,0xf2c14e); turm(k,palast,8.4,-18,1.35,9.2,BLAU,3.4,ROT);
  turm(k,palast,-4.4,-17.9,.8,10.2,ROSA,2.8,LILA); turm(k,palast,4.4,-17.9,.8,10.2,ROSA,2.8,0x2e9ac8);
  turm(k,palast,-15,-20,1.5,7.4,LILA,3.4); turm(k,palast,15,-20,1.5,7.4,LILA,3.4);
  walze(palast,.05,1.6,EISEN,0,13.4,-19.8); ball(palast,.13,G,0,14.25,-19.8); wimpel(k,sc,.05,13.85,-19.8,0xf2c14e,1.8,.8,0);
  ohneSchatten(palast); leicht(palast); verschmelze(palast);
  leicht(fest); verschmelze(fest);
  /* Lichterkette im Schlosshof */
  const lichter=[]; for(let i=0;i<40;i++){ const x=-7+i*.36; lichter.push([x,3.55-Math.abs(Math.sin(i*.31))*.45,-14.6,.08,.1,.08,[0xffd060,0xf08ac0,0x7ab8f0][i%3]]); }
  const li=MW.viele(sc,GEO.sph,lichter); li.material=basis(0xffffff);
  schein(sc,'rgba(255,214,140,.6)',0,1.7,-15.2,5.5);
}

/* ---------- Ausgang: Zugbrücke und Schlosstor ---------- */
function zugbruecke(k){
  const sc=k.scene;
  /* Torflügel hinter der Brücke */
  const fluegel=[-1,1].map(s=>{ const f=gruppe(sc,s*2.13,0,WZ-.8);
    for(let i=0;i<4;i++) box(f,.52,3.9,.16,i%2?0x7a4a8a:0x68407a,-s*(.27+i*.53),1.95,0);
    [.5,2,3.4].forEach(y=>{ box(f,2.1,.14,.06,G,-s*1.06,y,.11); });
    ring(f,.17,.045,G,-s*1.75,1.65,.18); ball(f,.09,G,-s*1.75,1.84,.15);
    verschmelze(f); return f; });
  const bruecke=gruppe(sc,0,.0,SZ), holz=gruppe(bruecke,0,0,0);
  for(let i=0;i<9;i++) box(holz,.465,.18,4,i%2?0xa8743e:0x8e5e30,-1.9+i*.475,-.07,2);
  /* Unterseite (bei geschlossener Brücke vorn zu sehen): goldene Beschläge */
  [.35,1.05,3.0,3.7].forEach(z=>{ box(holz,4.35,.05,.15,EISEN,0,-.175,z); for(let i=0;i<9;i++) ball(holz,.06,G,-1.9+i*.475,-.205,z,1,.6,1); });
  [-1,1].forEach(s=>{ box(holz,.14,.12,4,0x5e3a1c,s*2.12,.0,2); box(holz,.2,.1,.26,EISEN,s*1.98,.07,3.65); box(holz,.22,.1,.1,0xa8acb4,s*2.26,-.06,3.65); ball(holz,.09,G,s*2.36,-.06,3.65); });
  verschmelze(holz);
  const schlossG=gruppe(bruecke,0,-.3,2.0); schlossG.rotation.x=Math.PI/2;
  box(schlossG,2.2,.16,.08,EISEN,0,0,-.08); const zs=MW.zahlenschloss(schlossG,0,0,.05); zs.scale.setScalar(1.45); verschmelze(schlossG);
  /* Ketten */
  const GL=18, glieder=new THREE.InstancedMesh(new THREE.TorusGeometry(.095,.03,6,10),mat(0x8a8e9a),GL*2); glieder.frustumCulled=false; sc.add(glieder);
  const od=new THREE.Object3D(), hoch=V(0,1,0), quer=new THREE.Quaternion();
  let tuer=null;
  const stelle=auf=>{
    const a1=Math.min(1,auf*1.12), w=-(1-a1)*Math.PI/2; bruecke.rotation.x=w; schlossG.visible=!(tuer && tuer.offen);
    const dreh=Math.max(0,(auf-.45)/.55)*1.45; fluegel[0].rotation.y=dreh; fluegel[1].rotation.y=-dreh;
    [-1,1].forEach((s,j)=>{ const a=V(s*2.4,4.7,WZ+.2), b=V(s*2.36,-.06*Math.cos(w)-3.65*Math.sin(w),SZ-.06*Math.sin(w)+3.65*Math.cos(w)), d=b.clone().sub(a).normalize();
      for(let i=0;i<GL;i++){ od.position.lerpVectors(a,b,(i+.5)/GL); od.quaternion.setFromUnitVectors(hoch,d); quer.setFromAxisAngle(hoch,i%2?Math.PI/2:0); od.quaternion.multiply(quer); const l=Math.min(1.5,a.distanceTo(b)/GL/.15); od.scale.set(1,l,1); od.updateMatrix(); glieder.setMatrixAt(j*GL+i,od.matrix); } });
    glieder.instanceMatrix.needsUpdate=true;
  };
  stelle(0);
  /* Brückenlager am vorderen Ufer */
  const lager=gruppe(sc,0,0,0); box(lager,4.7,.08,.55,STEIN2,0,-.02,GV+.18); [-1,1].forEach(s=>{ box(lager,.28,.3,.5,STEIN,s*2.4,.15,GV+.2); ball(lager,.17,G,s*2.4,.42,GV+.2); }); verschmelze(lager);
  tuer=ausgang(k,{ steh:[0,-5.35], durch:[0,-12.4], treffer:{x:0,y:2.1,z:SZ+.35,b:4.6,h:4.2,t:.6}, name:'Schlosstor', einfach:'Schlosstor', schildOben:[0,5.05,SZ+.6], glanz:[0,1.9,SZ+.75],
    blick:{ pitch:.42, zoom:.9 }, losNach:1.7, warte:.3, bewege:stelle });
  /* Graben, Ufer und alles dahinter sind gesperrt */
  k.kasten(0,(-T/2+GV)/2,B,GV+T/2);
  return tuer;
}

/* ---------- Torwächterin (ohne Waffe, mit Federhut und Schlüsselbund) ---------- */
function waechterin(k){
  const f=MW.mensch(k.scene,-2.95,-5.4,.35,{ kleid:0x35569a, rock:true, haar:0x8a4a20, gr:1.02 });
  const s=gruppe(f.rumpf,0,0,0); walze(s,.3,.1,G,0,.95,0); ball(s,.09,G,0,1.28,.26,1,1,.4); [-.15,.15].forEach(x=>box(s,.04,.5,.03,G,x,.62,.4).rotation.x=-.27); verschmelze(s);
  const h=gruppe(f.kopf,0,0,0); walze(h,.46,.05,ROT,0,.24,-.02); rohr(h,.22,.29,.28,ROT,0,.4,-.04); walze(h,.295,.07,G,0,.29,-.04); [0,1,2,3].forEach(i=>ball(h,.1-i*.016,0xfff0f4,-.24-i*.09,.5+i*.12-i*i*.016,-.06,1.3,.8,.6)); [-1,1].forEach(v=>ball(h,.13,0x8a4a20,v*.27,-.16,-.1,.8,1.5,.9)); verschmelze(h);
  const bund=gruppe(f.armL,-.17,-.68,.03); ring(bund,.1,.018,G,0,-.08,0); [-.08,0,.08].forEach(x=>{ strich(bund,[x*.5,-.16,0],[x,-.36,0],.017,G); box(bund,.07,.03,.025,G,x+.03,-.34,0); }); verschmelze(bund);
  k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.6)*.4; const w=Math.max(0,Math.min(1,Math.sin(t*.5)*3)); f.armR.rotation.z=w*(2.3+Math.sin(t*7)*.25); f.armL.rotation.x=-.25+Math.sin(t*2)*.08; });
  k.kreis(-2.95,-5.4,.45);
}

/* ---------- Umgebung: Gärten, Bäume, Zelte, Hügel ---------- */
function umgebung(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  /* Bäume und Rosenbüsche jenseits des Rands */
  [[links,-1],[rechts,1]].forEach(([w,s])=>{ const g=gruppe(w,0,0,0);
    [[20.4,-4.6,4.8,0],[22.4,-.8,5.8,1],[20.8,3.6,4.4,1],[23.4,8,6,0],[20.6,12,4,0],[26.5,-4,6.4,1],[27,3,5.6,0],[25.5,13.5,5,1]].forEach(([x,z,h,a])=>a?MW.laubbaum(g,s*x,z,h,[0x4f8a44,0x6a9a4a][z>0?1:0]):MW.tanne(g,s*x,z,h));
    ohneSchatten(g); verschmelze(g);
    const bl=[], r=[];
    for(let i=0;i<70;i++){ const z=-5.6+i*.29, x=s*(18.7+zufall()*.7), y=.3+zufall()*.35; bl.push([x,y,z,.45,.4,.45,[MW.LAUB,MW.LAUB3,MW.LAUB2][i%3]]); r.push([x-s*.34,y+.2+zufall()*.2,z+.1,.12,.11,.12,[0xe8507a,0xfaf0f4,0xd02848][i%3]]); }
    MW.viele(w,GEO.sph,bl); MW.viele(w,GEO.sph,r); });
  const fern=gruppe(sc,0,0,0);
  for(let i=0;i<54;i++){ const s=i%2?1:-1, x=s*(31+zufall()*22), z=-7+zufall()*46, h=4+zufall()*3.5; if(i%3) MW.tanne(fern,x,z,h,0x35604a); else MW.laubbaum(fern,x,z,h,0x5a7a4a); }
  for(let i=0;i<20;i++){ const x=-32+i*3.4+zufall()*1.5, z=24+zufall()*14; if(Math.abs(x)<6) continue; MW.tanne(fern,x,z,3+zufall()*2.5,0x35604a); }
  [[-62,-50,30,13,0x7a6a9a],[-20,-66,34,10,0x9a7aa8],[30,-62,32,12,0x8a70a0],[64,-38,28,11,0x7a6a9a],[-72,0,26,9,0x6a6a8a],[72,14,26,9,0x6a6a8a],[-30,66,30,8,0x5a7060],[34,64,30,8,0x5a7060]].forEach(([x,z,r,h,f])=>ball(fern,1,f,x,-.6,z,r,h,r*.45));
  ohneSchatten(fern); leicht(fern); verschmelze(fern);
  /* gestreifte Festzelte auf den Wiesen neben dem Platz */
  [[links,-23.6,5.6,ROT],[rechts,23.8,1.4,LILA]].forEach(([w,x,z,c])=>{ const g=gruppe(w,x,0,z);
    rohr(g,1.7,1.8,1.7,0xfff0e0,0,.85,0,14); for(let i=0;i<7;i++){ const a=i/7*6.283; box(g,.5,1.7,.08,c,Math.sin(a)*1.77,.85,Math.cos(a)*1.77).rotation.y=a; }
    kegel(g,2.15,1.5,c,0,2.45,0); walze(g,2.0,.14,G,0,1.72,0); walze(g,.04,.8,EISEN,0,3.5,0); ball(g,.12,G,0,3.92,0); ohneSchatten(g); verschmelze(g); wimpel(k,w,x+.03,3.68,z,0xf2c14e,.9,.4,x); });
  /* Zierbäumchen in Kübeln, Rosenbeete, Steine (fest) */
  const g=gruppe(sc,0,0,0);
  [[-8.8,-5.1],[9,-5.1],[-16.2,-5.1],[16.2,-5.1],[-17,12],[17,12]].forEach(([x,z],i)=>{ rohr(g,.46,.34,.6,0xb8603a,x,.3,z,12); walze(g,.5,.1,0xd07a4a,x,.62,z); walze(g,.07,.8,MW.RINDE,x,1,z); ball(g,.46,MW.LAUB3,x,1.5,z); ball(g,.28,MW.LAUB,x,2.1,z); ball(g,.14,MW.LAUB2,x,2.5,z); [0,1,2,3].forEach(j=>ball(g,.07,i%2?0xf4a0c0:0xfaf0f4,x+Math.cos(j*1.6+i)*.34,1.4+j*.12,z+.3+Math.sin(j)*.06)); k.kreis(x,z,.52); });
  [[-17,-1.2],[-17.1,2.2],[-17,8.8],[17.1,.8],[17,9],[-9.4,12.6],[13.4,12.5],[17.1,-1.2]].forEach(([x,z],i)=>{ MW.busch(g,x,z,.48,MW.LAUB3); for(let j=0;j<9;j++){ const a=j*2.4, y=.35+(j%4)*.14; ball(g,.1,[0xe8507a,0xf4a0c0,0xd02848][(i+j)%3],x+Math.cos(a)*.46,y+.1,z+Math.sin(a)*.42); } k.kreis(x,z,.68); });
  verschmelze(g);
  /* Gras und Blumen auf den Wiesen; der Platz bleibt frei */
  const frei=(x,z)=>z>GV+.5 && !(x>-10.4&&x<11&&z<5) && !(x>-3.4&&x<4.2) && !gegenstaende.some(d=>Math.hypot(d.x-x,d.z-z)<2.1);
  MW.wiesenschmuck(sc,-17.8,17.8,-5.8,13.3,650,170,frei);
  MW.wiesenschmuck(sc,-32,32,13.8,28,420,110);
  [-1,1].forEach(s=>MW.wiesenschmuck(sc,s>0?18:-32,s>0?32:-18,-5.8,14,220,60));
  /* Rosenblätter auf dem Platz */
  const bl=[]; for(let i=0;i<120;i++){ const x=-8+zufall()*16, z=-5.8+zufall()*16; bl.push([x,.022,z,.09,.008,.06,[0xe8507a,0xf4a0c0,0xffd060][i%3],zufall()*6]); }
  MW.viele(sc,new THREE.OctahedronGeometry(1),bl).castShadow=false;
  blumenbeete(sc);
}
/* niedrige, unregelmäßige Blumenflecken in der Südhälfte; Verstecke, Gegenstände und Weg bleiben frei */
function blumenbeete(sc){
  const gruen=[], bluete=[];
  const frei=(x,z)=>!(x>-1.8&&x<3.7) && !verstecke.some(v=>Math.hypot(v[0]-x,v[1]-z)<.95) && !gegenstaende.some(d=>Math.hypot(d.x-x,d.z-z)<1.5 || Math.hypot(d.steh[0]-x,d.steh[1]-z)<.7);
  [[5.2,5.2,0],[6.1,8.1,1],[5.6,10.7,2],[7.8,12.4,3],[10.8,4.6,2],[11.2,7.3,0],[12.7,10.1,1],[14.9,11.6,2],[15.6,3.2,3],[13,12.9,0],[-2.8,12.1,1]].forEach(([cx,cz,f],n)=>{
    const farbe=[[0xe8507a,0xf4a0c0],[0xffd23a,0xfaf6ee],[0xb08ae0,0xfaf6ee],[0x6aa8f0,0xffd23a]][f];
    for(let i=0;i<70;i++){ const a=zufall()*6.283, u=Math.sqrt(zufall()), x=cx+Math.cos(a)*u*(1.25+Math.sin(a*3+n)*.35), z=cz+Math.sin(a)*u*(.85+Math.cos(a*2+n)*.25); if(!frei(x,z)) continue;
      if(i%2) gruen.push([x,.05,z,.15,.07,.13,[MW.LAUB,MW.LAUB2,MW.LAUB3][i%3],a]);
      const h=.12+zufall()*.1; bluete.push([x+.05,h,z,.065,.045,.065,farbe[i%3?0:1]]); gruen.push([x+.05,h/2,z,.014,h/2,.014,MW.LAUB3]); } });
  MW.viele(sc,GEO.sph,gruen); MW.viele(sc,GEO.sph,bluete);
}

/* ---------- Tiere und Abendleben ---------- */
function leben(k){
  const sc=k.scene;
  const L=[[-15.6,-7.45],[-4,-7.45],[-4,-8.75],[-15.6,-8.75]], R=[[4,-7.45],[15.6,-7.45],[15.6,-8.75],[4,-8.75]];
  schwan(k,L,.75,3); schwan(k,L,.75,17); schwan(k,R,.65,2);
  [25.7,24.5,23.3].forEach(s=>schwan(k,R,.65,s,true)); /* Küken schwimmen hinter dem großen Schwan (Start 2, Bahn 25.8; Abstand auch in den Ecken) */
  katze(k,[[-15.4,9.2],[-10,9.2],[-10.6,11.6],[-14.8,12]],1.1);
  [[-9,1.4,.6,0xff9a2a],[3.8,1.7,-2.6,0xf06ab0],[11.6,1.5,12,0x7ab8f0]].forEach(([x,y,z,f],i)=>MW.falter(k,x,y,z,f,i*2.1,1.3));
  /* Glühwürmchen */
  const n=44, im=new THREE.InstancedMesh(kugel(),basis(0xfff29a),n), o=new THREE.Object3D(), P=[];
  for(let i=0;i<n;i++){ const s=i%2?1:-1; P.push(i<30?[s*(10+zufall()*10),.6+zufall()*2,-4+zufall()*17]:[-18+zufall()*36,.4+zufall()*.9,-9.4+zufall()*2.6]); }
  im.frustumCulled=false; sc.add(im);
  k.anim.push(t=>{ P.forEach((p,i)=>{ o.position.set(p[0]+Math.sin(t*.6+i)*.6,p[1]+Math.sin(t*1.1+i*2)*.25,p[2]+Math.cos(t*.5+i*1.3)*.4); o.scale.setScalar(.02+Math.max(0,Math.sin(t*2+i*1.7))*.03); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; });
  /* Vögel am Abendhimmel, sie fliegen vor der Schlossmauer */
  for(let i=0;i<5;i++){ const g=gruppe(sc,0,6,-7), m=basis(0x3a2a50); ball(g,.12,m,0,0,0,2,.7,.7).castShadow=false;
    const fl=[-1,1].map(s=>{ const f=gruppe(g,0,0,0); box(f,.2,.025,.5,m,0,0,s*.3).castShadow=false; return f; }); const w0=i*1.3, r=8+(i%3)*2.5;
    k.anim.push(t=>{ const w=t*.22+w0; g.position.set(Math.cos(w)*r*1.6,5.7+(i%3)*.55,-6.8+Math.sin(w)*r*.12); g.rotation.y=Math.atan2(-Math.cos(w)*r*.12,-Math.sin(w)*r*1.6); const s=Math.sin(t*7+i)*.6; fl[0].rotation.x=s; fl[1].rotation.x=-s; }); }
}

/* ---------- Gegenstände ---------- */
/* 1 Schlosswappen: großes Wappen auf einem Steinsockel */
function wappen(g){
  box(g,2.3,.28,.8,STEIN3,0,.14,0); box(g,1.9,.55,.6,STEIN,0,.55,0); box(g,2.1,.14,.7,STEIN2,0,.89,0);
  [-1,1].forEach(s=>{ walze(g,.13,2.1,STEIN,s*.98,2,-.08); ball(g,.19,G,s*.98,3.18,-.08); box(g,.34,.14,.34,STEIN2,s*.98,3.0,-.08); });
  const t=bild(256,288,c=>{
    const schild=d=>{ c.beginPath(); c.moveTo(d,d); c.lineTo(256-d,d); c.lineTo(256-d,150); c.quadraticCurveTo(256-d,236,128,288-d); c.quadraticCurveTo(d,236,d,150); c.closePath(); };
    c.fillStyle='#f2c14e'; schild(0); c.fill(); schild(14); c.save(); c.clip(); c.fillStyle='#ece4fa'; c.fillRect(0,0,128,288); c.fillStyle='#7a5ac8'; c.fillRect(128,0,128,288); c.restore();
    c.strokeStyle='#6a4a9a'; c.lineWidth=5; schild(14); c.stroke();
    c.fillStyle='#f6c62e'; c.strokeStyle='#8a5a08'; c.lineWidth=5; c.beginPath(); [[68,122],[60,52],[98,84],[128,38],[158,84],[196,52],[188,122]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.fill(); c.stroke();
    [[60,50],[128,36],[196,50]].forEach(([x,y],i)=>{ c.fillStyle=i===1?'#e8507a':'#4ab0f0'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); c.stroke(); });
    /* Rose */
    c.fillStyle='#3f8a44'; [[-30,16,.5],[30,16,-.5]].forEach(([x,y,a])=>{ c.beginPath(); c.ellipse(128+x,188+y,24,12,a,0,7); c.fill(); });
    c.fillStyle='#d62850'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(128+Math.cos(i*1.257-1.57)*22,180+Math.sin(i*1.257-1.57)*22,19,0,7); c.fill(); }
    c.fillStyle='#f4809a'; c.beginPath(); c.arc(128,180,17,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(128,180,6,0,7); c.fill(); });
  const form=new THREE.Shape(); form.moveTo(-.82,.9); form.lineTo(.82,.9); form.lineTo(.82,-.05); form.quadraticCurveTo(.8,-.6,0,-.95); form.quadraticCurveTo(-.8,-.6,-.82,-.05); form.lineTo(-.82,.9);
  teil(g,new THREE.ExtrudeGeometry(form,{depth:.18,bevelEnabled:false}),mat(0xb88820),0,1.98,-.14,1,1,1);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.64,1.85),new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.4,emissive:0x1a1008})); m.position.set(0,1.955,.05); g.add(m);
  /* rotes Band darüber */
  box(g,1.9,.26,.2,ROT,0,3.0,-.04); [-1,1].forEach(s=>{ const e=box(g,.34,.22,.14,0x8a1a28,s*.8,2.82,.02); e.rotation.z=-s*.6; }); [-.5,0,.5].forEach(x=>ball(g,.07,G,x,3.0,.08,1,1,.5));
}
/* 2 Fahnen am Tor: drei Banner an einer goldenen Stange */
function fahnen(g,k){
  [-1,1].forEach(s=>{ box(g,.5,.3,.5,STEIN3,s*1.4,.15,0); walze(g,.12,3.1,MW.HOLZ,s*1.4,1.75,-.06); ball(g,.19,G,s*1.4,3.46,-.06); });
  walze(g,.07,3.1,G,0,3.04,.06).rotation.z=Math.PI/2; [-1,1].forEach(s=>ball(g,.12,G,s*1.6,3.04,.06));
  const motiv=(grund,art)=>bild(128,256,c=>{ c.fillStyle=grund; c.beginPath(); c.moveTo(0,0); c.lineTo(128,0); c.lineTo(128,252); c.lineTo(64,206); c.lineTo(0,252); c.closePath(); c.fill(); c.strokeStyle='#f6cc50'; c.lineWidth=12; c.stroke();
    c.fillStyle='#ffd650';
    if(art===0){ c.beginPath(); [[28,134],[24,70],[46,96],[64,56],[82,96],[104,70],[100,134]].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); c.fill(); c.fillRect(28,142,72,12); }
    else if(art===1){ for(let i=0;i<5;i++){ c.beginPath(); c.arc(64+Math.cos(i*1.257-1.57)*25,100+Math.sin(i*1.257-1.57)*25,21,0,7); c.fill(); } c.fillStyle='#e8507a'; c.beginPath(); c.arc(64,100,19,0,7); c.fill(); }
    else { c.beginPath(); c.moveTo(64,150); c.bezierCurveTo(8,108,22,58,50,68); c.quadraticCurveTo(62,74,64,88); c.quadraticCurveTo(66,74,78,68); c.bezierCurveTo(106,58,120,108,64,150); c.fill(); } });
  [[-.88,ROT,0],[0,'#7a5ac8',1],[.88,'#2e8ac0',2]].forEach(([x,f,a],i)=>{
    const geo=new THREE.PlaneGeometry(.76,2.0,4,10), p=geo.attributes.position, m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:motiv(i?f:'#c0303a',a),transparent:true,alphaTest:.4,side:THREE.DoubleSide,emissive:0x140810})); m.position.set(x,1.98,.1); g.add(m); ring(g,.08,.022,G,x-.26,3.01,.07).rotation.y=Math.PI/2; ring(g,.08,.022,G,x+.26,3.01,.07).rotation.y=Math.PI/2;
    k.anim.push(t=>{ for(let j=0;j<p.count;j++){ const h=(1-p.getY(j))/2; p.setZ(j,(Math.sin(t*2.6+i*1.4+p.getY(j)*2.8+p.getX(j)*2)*.14+.05)*h); } p.needsUpdate=true; }); });
}
/* 3 Wachturm mit Uhr */
function turmuhr(g,k){
  rohr(g,1.0,1.14,.4,STEIN3,0,.2,0,8); box(g,1.35,3.3,1.2,STEIN,0,1.9,0);
  for(let i=0;i<7;i++) [-1,1].forEach(s=>box(g,.34,.26,.08,i%2?STEIN2:0xeaded4,s*.5,.62+i*.45,.62));
  box(g,1.7,.22,1.5,STEIN2,0,3.62,0); [-.65,0,.65].forEach(x=>[-.58,.58].forEach(z=>box(g,.34,.28,.28,STEIN,x,3.87,z)));
  const d=kegel(g,1.0,1.15,BLAU,0,4.4,0); d.geometry=new THREE.ConeGeometry(1,1,4); d.rotation.y=Math.PI/4; ball(g,.14,G,0,5.04,0);
  /* Fenster */
  box(g,.4,.5,.06,0x6a5262,0,1.15,.61); box(g,.28,.4,.05,basis(0xffd870),0,1.14,.64); ball(g,.14,basis(0xffd870),0,1.34,.63,1,1,.2); box(g,.03,.55,.03,0x6a5262,0,1.18,.68);
  const zb=bild(256,256,c=>{ c.fillStyle='#fffbe8'; c.beginPath(); c.arc(128,128,126,0,7); c.fill(); c.fillStyle='#3a2a20'; c.font='700 36px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    for(let i=1;i<=12;i++){ const a=i*Math.PI/6; c.fillText(i,128+Math.sin(a)*98,128-Math.cos(a)*98); } });
  const z=new THREE.Mesh(new THREE.CircleGeometry(.58,32),new THREE.MeshLambertMaterial({map:zb,emissive:0x2a2418})); z.position.set(0,2.55,.65); g.add(z);
  ring(g,.61,.07,G,0,2.55,.65);
  const zeiger=(l,b,v)=>{ const p=gruppe(g,0,2.55,v); p.userData.lebendig=true; box(p,b,l,.025,MW.SCHWARZ,0,l/2-.05,0); return p; };
  const gross=zeiger(.45,.045,.7), klein=zeiger(.3,.075,.68); ball(g,.06,G,0,2.55,.72);
  k.anim.push(t=>{ gross.rotation.z=-t*.4; klein.rotation.z=-t*.4/12-4.2; });
}
/* 4 Schlossbrunnen mit zwei Schalen und Wasserstrahlen */
function brunnen(g,k){
  const m=mat(0xcfc8d4,{side:THREE.DoubleSide}), wasser=mat(0x70c4ee,{emissive:0x1c4a68});
  rohr(g,1.45,1.55,.6,m,0,.3,0,20,true); ring(g,1.45,.11,0xe4dce6,0,.6,0).rotation.x=Math.PI/2; walze(g,1.42,.06,wasser,0,.46,0); walze(g,1.58,.12,STEIN3,0,.06,0);
  rohr(g,.18,.3,1.1,0xcfc8d4,0,.95,0,12); rohr(g,.78,.3,.28,0xdcd4e0,0,1.55,0,16); walze(g,.72,.04,wasser,0,1.7,0); ring(g,.77,.06,0xe4dce6,0,1.69,0).rotation.x=Math.PI/2;
  rohr(g,.1,.15,.55,0xcfc8d4,0,1.96,0,10); rohr(g,.38,.16,.18,0xdcd4e0,0,2.28,0,14); walze(g,.34,.03,wasser,0,2.38,0); ball(g,.13,G,0,2.5,0);
  for(let i=0;i<8;i++){ const a=i*.785; ball(g,.09,G,Math.cos(a)*1.5,.34,Math.sin(a)*1.5); }
  const N=96, im=new THREE.InstancedMesh(kugel(),basis(0xd4f2ff),N), o=new THREE.Object3D(); im.frustumCulled=false; g.add(im);
  k.anim.push(t=>{ for(let i=0;i<N;i++){ const s=i%8, u=(t*.8+i/N*8.3)%1, a=s*.785+(i%2?.39:0), oben=i%3===0;
      const r=oben?u*.55:.74+u*.45, y=oben?2.55+u*1.3-u*u*1.55:1.74+u*.75-u*u*2.0;
      o.position.set(Math.cos(a)*r,y,Math.sin(a)*r); o.scale.setScalar(.045); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; });
}
/* 5 Wächter-Bank aus Stein mit Kissen, Helm mit Feder, Schlüssel und Becher */
function waechterbank(g){
  [-1.25,1.25].forEach(x=>{ box(g,.34,.6,.75,0x82808e,x,.3,0); box(g,.46,.12,.85,STEIN3,x,.06,0); box(g,.24,1.0,.2,0x82808e,x,1.15,-.34); ball(g,.17,G,x,1.78,-.34); box(g,.28,.14,.75,0xa4a2b0,x*1.12,1.0,0); box(g,.16,.34,.16,0x82808e,x*1.12,.8,.26); });
  box(g,3.0,.2,.85,0xa4a2b0,0,.68,0); box(g,2.4,.55,.14,0xa4a2b0,0,1.3,-.34); box(g,2.5,.1,.2,0x82808e,0,1.62,-.34);
  [-.7,0,.7].forEach(x=>ring(g,.17,.035,0x82808e,x,1.3,-.255));
  ball(g,.62,0xc8386a,-.35,.84,.03,1.5,.18,.58); [-1,1].forEach(s=>ball(g,.07,G,-.35+s*.9,.84,.34));
  /* Helm mit roter Feder */
  const h=ball(g,.28,0xc4cad4,.85,.94,0,1,.95,1); h.rotation.y=.3; walze(g,.34,.06,0x9aa0ac,.85,.82,0); walze(g,.285,.06,G,.85,.9,0); [0,1,2,3].forEach(i=>ball(g,.1-i*.014,ROT,.85-i*.1,1.23+i*.1-i*i*.018,0,1.3,.85,.6));
  /* großer Schlüssel und Becher */
  ring(g,.11,.03,G,-.85,.99,.25).rotation.x=Math.PI/2; strich(g,[-.74,.99,.25],[-.28,.99,.25],.03,G); [-.34,-.43].forEach(x=>box(g,.045,.035,.14,G,x,.99,.33));
  rohr(g,.13,.1,.28,0x3a6aa8,.28,.92,.1,12); ring(g,.08,.022,0x3a6aa8,.42,.93,.1);
}
/* 6 Märchenkarte auf einem Holzständer mit kleinem Dach */
function maerchenkarte(g){
  [-1.15,1.15].forEach(x=>{ box(g,.18,2.55,.18,MW.HOLZ2,x,1.27,-.08); box(g,.24,.12,.8,MW.HOLZ3,x,.06,0); });
  box(g,2.45,1.7,.12,MW.HOLZ,0,1.65,-.02);
  const t=bild(512,352,c=>{ c.fillStyle='#f4e2b6'; c.fillRect(0,0,512,352); c.strokeStyle='#9a763c'; c.lineWidth=6; c.strokeRect(10,10,492,332);
    c.fillStyle='#8ac4e0'; c.beginPath(); c.moveTo(10,90); c.bezierCurveTo(150,70,190,170,340,140); c.quadraticCurveTo(430,120,502,160); c.lineTo(502,188); c.quadraticCurveTo(420,150,340,172); c.bezierCurveTo(190,200,140,100,10,120); c.fill();
    const tanne=(x,y)=>{ c.fillStyle='#3f7a3a'; c.beginPath(); c.moveTo(x,y-30); c.lineTo(x+18,y+8); c.lineTo(x-18,y+8); c.closePath(); c.fill(); c.fillStyle='#6a4a20'; c.fillRect(x-3,y+8,6,9); };
    [[60,210],[96,236],[52,262],[200,70],[238,50],[450,250],[420,286],[300,270]].forEach(p=>tanne(p[0],p[1]));
    c.strokeStyle='#d63c60'; c.lineWidth=8; c.setLineDash([16,10]); c.beginPath(); c.moveTo(80,310); c.bezierCurveTo(200,200,230,310,290,220); c.quadraticCurveTo(340,160,390,106); c.stroke(); c.setLineDash([]);
    c.fillStyle='#b8a4e4'; c.fillRect(360,60,90,48); c.fillRect(350,40,24,68); c.fillRect(436,40,24,68); c.fillRect(392,34,26,30);
    c.fillStyle='#d8608c'; [[362,40],[448,40],[405,34]].forEach(([x,y])=>{ c.beginPath(); c.moveTo(x-18,y); c.lineTo(x,y-26); c.lineTo(x+18,y); c.fill(); });
    c.fillStyle='#6a3a20'; c.fillRect(396,84,18,24);
    c.fillStyle='#d63c60'; c.beginPath(); c.arc(80,310,14,0,7); c.fill();
    c.strokeStyle='#6a4a20'; c.lineWidth=4; c.beginPath(); c.arc(190,282,30,0,7); c.stroke(); c.fillStyle='#c0303a'; c.beginPath(); c.moveTo(190,248); c.lineTo(199,282); c.lineTo(181,282); c.fill(); c.fillStyle='#4a5a8a'; c.beginPath(); c.moveTo(190,316); c.lineTo(199,282); c.lineTo(181,282); c.fill(); });
  MW.tafel(g,t,2.2,1.5,0,1.65,.05);
  [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.055,ROT,a*1.04,1.65+b*.69,.08,1,1,.7)));
  [-1,1].forEach(s=>{ const d=box(g,1.5,.1,.62,ROT,s*.68,2.78,0); d.rotation.z=-s*.24; }); ball(g,.13,G,0,2.99,0);
}
/* 7 Kürbis-Kutsche */
function kutsche(g){
  const O=0xf08a28, O2=0xd8701c;
  /* Kürbis aus Rippen */
  [[0,1.05,.95,.86],[-.42,1,.9,.8],[.42,1,.9,.8],[-.78,.72,.74,.62],[.78,.72,.74,.62]].forEach(([x,rx,ry,rz],i)=>ball(g,1,i%2?O2:O,x,1.55,-.05,rx*.6,ry,rz));
  walze(g,.1,.5,0x4f8a34,0,2.65,-.05).rotation.z=.25; ball(g,.28,0x5e9e3a,.3,2.52,.05,1.4,.25,.8).rotation.z=.2; ring(g,.2,.03,0x4f8a34,-.28,2.68,-.05,4.4);
  /* Fenster mit goldenem Rahmen und Vorhängen */
  box(g,.82,.8,.1,G,0,1.68,.83); box(g,.66,.64,.08,basis(0xbfe4f4),0,1.68,.86); ring(g,.34,.06,G,0,2.04,.85,Math.PI); ball(g,.32,basis(0xbfe4f4),0,2.05,.84,1,1,.12);
  [-1,1].forEach(s=>{ ball(g,.13,0xc8386a,s*.26,1.88,.9,.9,1.7,.3); ball(g,.07,G,s*.28,1.64,.92); }); box(g,.05,.64,.04,G,0,1.68,.92);
  box(g,.9,.09,.16,G,0,1.24,.84); ball(g,.07,G,.3,1.1,.9);
  /* Gestell */
  box(g,2.6,.14,.8,0x8a5a2a,0,.68,0); box(g,.5,.09,.4,G,0,.5,.72);
  const rad=(x,z,r)=>{ ring(g,r,.075,0x7a4a20,x,r+.04,z); ring(g,r+.07,.025,G,x,r+.04,z); for(let i=0;i<4;i++){ const a=i*.785; strich(g,[x-Math.cos(a)*r,r+.04-Math.sin(a)*r,z],[x+Math.cos(a)*r,r+.04+Math.sin(a)*r,z],.03,0xc89040); } walze(g,.11,.16,G,x,r+.04,z).rotation.x=Math.PI/2; };
  [-.96,.96].forEach(z=>{ rad(-1.08,z,.55); rad(1.15,z,.42); });
  [[-1.08,.59],[1.15,.46]].forEach(([x,y])=>walze(g,.06,1.9,EISEN,x,y,0).rotation.x=Math.PI/2);
  /* Deichsel und Laterne an der Seite */
  strich(g,[1.3,.62,0],[1.65,.45,0],.06,0x8a5a2a); ball(g,.1,G,1.66,.45,0);
  strich(g,[1.1,1.5,.55],[1.32,1.78,.62],.03,G); box(g,.18,.24,.18,basis(0xffd870),1.32,1.62,.64); kegel(g,.16,.14,EISEN,1.32,1.82,.64);
  leicht(g);
}
/* 8 Laternen am Weg: zwei Laternen an einem Mast */
function laternen(g){
  rohr(g,.3,.42,.36,STEIN3,0,.18,0,10); walze(g,.1,3.2,EISEN,0,1.75,0); ring(g,.13,.04,G,0,.7,0).rotation.x=Math.PI/2; ball(g,.18,G,0,3.45,0);
  [-1,1].forEach(s=>{ strich(g,[0,3.12,0],[s*.92,3.12,0],.05,EISEN); const b=ring(g,.3,.035,EISEN,s*.32,2.82,0,Math.PI/2); b.rotation.z=s<0?0:Math.PI/2; walze(g,.025,.26,EISEN,s*.86,2.98,0);
    const x=s*.86; kegel(g,.38,.28,EISEN,x,2.74,0); ball(g,.06,G,x,2.91,0); box(g,.4,.54,.4,mat(0xffe08a,{emissive:0xb07818,transparent:true,opacity:.82}),x,2.33,0);
    [-1,1].forEach(a=>[-1,1].forEach(c=>box(g,.05,.58,.05,EISEN,x+a*.21,2.33,c*.21))); box(g,.52,.08,.52,EISEN,x,2.03,0); ball(g,.07,G,x,1.94,0); ball(g,.09,basis(0xfff4b0),x,2.32,0,1,1.6,1);
    schein(g,'rgba(255,205,110,.65)',x,2.33,.25,1.5); });
}
/* 9 Festtrommel mit zwei Schlägeln auf einem Holzgestell */
function trommel(g){
  [-1,1].forEach(s=>{ strich(g,[s*.8,.04,.55],[-s*.15,.55,.45],.07,MW.HOLZ2); strich(g,[s*.8,.04,-.55],[-s*.15,.55,-.45],.07,MW.HOLZ2); });
  walze(g,.9,1.0,ROT,0,1.05,0);
  [.55,1.55].forEach(y=>{ walze(g,.97,.14,G,0,y,0); ring(g,.97,.03,0x8a6010,0,y,0).rotation.x=Math.PI/2; });
  walze(g,.88,.05,0xfaf0dc,0,1.65,0); ring(g,.5,.012,0xd8c8a8,0,1.682,0).rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){ const a=i/12*6.283, b=(i+.5)/12*6.283, c=(i+1)/12*6.283, P=(w,y)=>[Math.sin(w)*.93,y,Math.cos(w)*.93]; strich(g,P(a,1.48),P(b,.62),.025,0xfff0d0); strich(g,P(b,.62),P(c,1.48),.025,0xfff0d0); ball(g,.06,G,...P(b,.62)); }
  ball(g,.2,0x3a56a8,0,1.05,.9,1,1,.2); ball(g,.1,G,0,1.05,.95,1,1,.3);
  [-1,1].forEach(s=>{ strich(g,[s*.6,1.74,.42],[-s*.3,1.82+(s>0?.07:0),-.28],.035,MW.HELLHOLZ); ball(g,.12,0xfaf6ee,-s*.35,1.84+(s>0?.07:0),-.32); ball(g,.05,MW.HOLZ2,s*.62,1.74,.44); });
}
/* 10 Apfelbaum */
function apfelbaum(g,k){
  const krone=gruppe(g,0,0,0);
  rohr(krone,.22,.36,1.9,MW.RINDE,0,.95,0,10); [-1,1].forEach(s=>{ strich(krone,[0,1.35,0],[s*.85,2.35,.1],.12,MW.RINDE); strich(krone,[s*.1,.06,.1],[s*.6,.04,.35],.1,MW.RINDE2); }); strich(krone,[0,1.6,0],[.05,2.6,-.4],.11,MW.RINDE);
  const KU=[[0,2.95,0,1.0],[-.88,2.5,.1,.72],[.9,2.52,0,.74],[0,2.45,.45,.7],[-.45,3.45,-.1,.6],[.5,3.42,.1,.58],[0,2.7,-.55,.72]];
  KU.forEach(([x,y,z,r],i)=>ball(krone,r,[MW.LAUB,MW.LAUB2,MW.LAUB3][i%3],x,y,z,1,.9,.95));
  [[-1.25,2.35,.68],[-.75,2.15,.76],[-.2,2.2,1.15],[.35,2.5,1.15],[.95,2.2,.68],[1.4,2.7,.45],[-.95,2.95,.62],[-.1,3.0,1.02],[.65,3.05,.85],[-.5,3.65,.45],[.45,3.75,.45],[.2,1.95,.95],[-1.55,2.65,.2],[1.62,2.35,.05],[0,3.82,.1]].forEach(([x,y,z],i)=>{
    ball(krone,.16,i%4===3?0xe8702a:0xd8202c,x,y,z); ball(krone,.04,0xffe8d8,x-.05,y+.06,z+.14); strich(krone,[x,y+.13,z],[x+.04,y+.24,z-.02],.016,MW.RINDE2); ball(krone,.07,MW.MOOS2,x+.12,y+.2,z,1.3,.3,.7); });
  [[.75,.55],[-.65,.75],[.2,.9],[-1.05,.1]].forEach(([x,z])=>{ ball(krone,.14,0xd8202c,x,.13,z); strich(krone,[x,.24,z],[x+.03,.33,z],.015,MW.RINDE2); });
  leicht(krone); verschmelze(krone); k.verdecker(krone,9,9.2,1.2); /* erst zusammenfassen, dann durchsichtig machbar */
}

const gegenstaende=[
  { x:-5.3, z:-4.9, steh:[-5.2,-3.3], kasten:[2.35,.85], treffer:[2.4,3.3,.9], baue:wappen },
  { x:5.7, z:-4.9, steh:[5.6,-3.3], kasten:[3.3,.6], treffer:[3.4,3.6,.7], baue:fahnen },
  { x:13.4, z:-2.8, steh:[11.4,-1.6], r:1.15, treffer:[2,5.1,1.8], baue:turmuhr },
  { x:-5.8, z:1.8, steh:[-3.2,2.4], r:1.62, treffer:[3.3,2.7,3.1], baue:brunnen },
  { x:7.6, z:1.8, steh:[7.4,3.6], kasten:[3.2,1], treffer:[3.2,1.9,1], baue:waechterbank },
  { x:-13, z:-2.8, dreh:.28, steh:[-12.4,-1.1], kasten:[2.8,1.2], treffer:[2.8,3.1,.9], baue:maerchenkarte },
  { x:-12.4, z:5.2, dreh:.2, steh:[-11.6,7.4], kasten:[3.6,2.4], treffer:[3.5,2.9,2.2], baue:kutsche },
  { x:13.4, z:5, steh:[11.8,5.8], r:.55, treffer:[2.4,3.6,.9], baue:laternen },
  { x:-5.2, z:8.8, steh:[-3.1,9], r:1.08, treffer:[2.1,2,2.1], baue:trommel },
  { x:9, z:9.2, steh:[7,9.6], r:.6, treffer:[3.4,4,2], baue:apfelbaum }
];
const verstecke=[[-15.8,-3.8],[-10,-3.8],[-8,-1],[-1.4,-3.2],[2.8,-4.8],[9.2,-3.6],[15.6,-3.9],[15.4,1.6],[10.2,.4],[2.6,.2],[-2,5.4],[-9.2,2.6],[-15.4,1],[-15.6,7.6],[-8.2,11],[-.8,12],[4.4,6.4],[11,11.8],[15.4,8],[5.4,12.2]];

function baue(k){
  grund(k);
  graben(k);
  schloss(k);
  const tuer=zugbruecke(k);
  waechterin(k);
  umgebung(k);
  leben(k);
  /* Laternenlicht am Weg und warmes Licht am Tor */
  flacker(k,13.4,2.4,5.6,0xffb050,.5,8);
  flacker(k,-3.2,3.2,-8.8,0xffa858,.4,9);
  flacker(k,3.2,3.2,-8.8,0xffa858,.4,9);
  flacker(k,0,2.8,-14,0xffc060,.7,10);
  return { tuer, start:[.8,.4] };
}
return { titel:'Das Schlosstor', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Schlussbild Märchenwald: das Fest im Schlosshof am Abend. Die Spielfigur kommt durch das Schlosstor, läuft über
   den roten Teppich nach vorn und jubelt. Zwerge, Kräuterhexe, Torwächterin und Gäste tanzen, der kleine Drache
   fliegt Runden vor dem Schloss, die Märchenfee schwebt mit Glitzerspur, Lampions, Wimpel, Feuerwerk, Konfetti.
   Alles Tanzende steht neben oder hinter der Spielfigur. Ohne Schrift. */
FINALE3D.maerchenwald = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const DUNST=0x9a6a9c;
  /* Abendhimmel: der Horizont liegt wegen der leicht gesenkten Kamera etwa bei einem Drittel von oben */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#161a4e'); v.addColorStop(.12,'#2c2c6e'); v.addColorStop(.24,'#6a4a9c'); v.addColorStop(.32,'#c47aa6'); v.addColorStop(.38,'#f4a098'); v.addColorStop(1,'#f4a098'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(DUNST,34,118);
  sc.add(new THREE.HemisphereLight(0xe4d4ff,0x8a6458,.78));
  const abendsonne=new THREE.DirectionalLight(0xffc89a,.42); abendsonne.position.set(-8,18,14); sc.add(abendsonne); /* ohne Schattenwurf: spart Zeichenaufrufe */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const misch=(a,b,u)=>a+(b-a)*u;
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; sc.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
  /* gleichfarbige Leuchtmaterialien nur einmal anlegen, damit verschmelze() sie zusammenfassen kann */
  const LEUCHT={};
  const leucht=c=>LEUCHT[c]||(LEUCHT[c]=basis(c));
  const fleckM=basis(0x1a0a28,{transparent:true,opacity:.26,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,18);
  const fleck=(r,x,z)=>{ const m=new THREE.Mesh(fleckGeo,fleckM); m.rotation.x=-Math.PI/2; m.position.set(x,.035,z); m.scale.set(r,r,1); sc.add(m); return m; };
  const BUNT=[0xff5a7a,0xffc828,0x40c0ff,0x50e090,0xc070ff,0xff9038];
  const STEIN=0xd6cce8, STEIN2=0xa89cc4, ROSA=0xd8608e, BLAU=0x4e6cc0, LILA=0x7a4a9e, FENSTER=0xffd878;
  const FZ=2.6, TOR=-8.4; /* Standplatz der Spielfigur vorn, Start im Tor */

  /* ---------- Pflaster, roter Teppich ---------- */
  const pfl=MW.pflasterBild([176,148,142],'#6e5460'); pfl.wrapS=pfl.wrapT=THREE.RepeatWrapping; pfl.repeat.set(30,30);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshLambertMaterial({map:pfl})); boden.rotation.x=-Math.PI/2; boden.position.y=-.012; sc.add(boden);
  const teppich=gruppe(sc,0,0,0);
  box(teppich,2.2,.02,16,0xb8283c,0,.004,-.8);
  [-1,1].forEach(v=>box(teppich,.13,.024,16,MW.GOLD,v*1.12,.006,-.8));
  ohneSchatten(teppich); verschmelze(teppich);

  /* ---------- Schloss ---------- */
  const schloss=gruppe(sc,0,0,0);
  const spitzbogen=(par,x,y,z,b,h)=>{ box(par,b+.16,h+.08,.08,STEIN2,x,y,z); walze(par,(b+.16)/2,.08,STEIN2,x,y+h/2,z).rotation.x=Math.PI/2;
    box(par,b,h,.1,leucht(FENSTER),x,y,z+.02); walze(par,b/2,.1,leucht(FENSTER),x,y+h/2,z+.02).rotation.x=Math.PI/2;
    box(par,.05,h+b/2,.13,MW.HOLZ3,x,y+b/4,z+.03); box(par,b,.05,.13,MW.HOLZ3,x,y,z+.03); box(par,b+.3,.1,.2,STEIN2,x,y-h/2-.08,z+.05); };
  /* Mittelbau mit Zinnen */
  box(schloss,9.4,4.4,2,STEIN,0,2.2,-10);
  box(schloss,9.6,.18,2.2,STEIN2,0,4.4,-10);
  for(let x=-4.4;x<=4.41;x+=.8) box(schloss,.42,.42,.35,STEIN,x,4.68,-9.1);
  /* hinterer Hauptturm */
  rohr(schloss,1.35,1.45,6.6,STEIN,0,3.3,-11.6,20); walze(schloss,1.52,.2,STEIN2,0,6.6,-11.6); kegel(schloss,1.75,2.4,LILA,0,7.9,-11.6);
  ball(schloss,.16,MW.GOLD,0,9.15,-11.6); spitzbogen(schloss,0,5.4,-10.15,.55,.7);
  /* zwei große Türme */
  [-1,1].forEach(v=>{ const x=v*5.4, dach=v<0?ROSA:BLAU;
    rohr(schloss,1.2,1.35,5.6,STEIN,x,2.8,-9.4,20); walze(schloss,1.42,.22,STEIN2,x,5.6,-9.4); walze(schloss,1.42,.16,STEIN2,x,.1,-9.4);
    kegel(schloss,1.68,2.4,dach,x,6.9,-9.4); ball(schloss,.15,MW.GOLD,x,8.15,-9.4); walze(schloss,.035,.8,MW.HOLZ3,x,8.45,-9.4);
    spitzbogen(schloss,x,4.1,-8.14,.5,.6); spitzbogen(schloss,x,2,-8.09,.5,.6); });
  /* kleine Erker-Türmchen und Fenster */
  [-1,1].forEach(v=>{ const x=v*2.75, dach=v<0?BLAU:ROSA;
    rohr(schloss,.6,.28,.6,STEIN2,x,3.5,-8.95,14); rohr(schloss,.6,.6,1.9,STEIN,x,4.75,-8.95,14); kegel(schloss,.82,1.4,dach,x,6.4,-8.95); ball(schloss,.09,MW.GOLD,x,7.14,-8.95);
    spitzbogen(schloss,x,4.85,-8.34,.3,.45); spitzbogen(schloss,x,1.85,-8.97,.55,.75);
    /* Banner mit goldenem Punkt */
    const bx=v*3.85; box(schloss,.8,.08,.1,MW.GOLD,bx,3.85,-8.94); box(schloss,.62,1.7,.04,v<0?0xb8283c:LILA,bx,2.96,-8.96);
    kegel(schloss,.31,.36,v<0?0xb8283c:LILA,bx,1.94,-8.96).rotation.x=Math.PI; ball(schloss,.17,MW.GOLD,bx,3.15,-8.93,1,1,.2); });
  /* offenes Tor mit warmem Licht, Steinbogen, Torflügel */
  box(schloss,2.5,2.4,.06,leucht(0xffbc6a),0,1.2,-8.99);
  const bogen=new THREE.Mesh(new THREE.CircleGeometry(1.25,24,0,Math.PI),leucht(0xffbc6a)); bogen.position.set(0,2.4,-8.97); schloss.add(bogen);
  ring(schloss,1.38,.2,STEIN2,0,2.4,-8.93,Math.PI);
  [-1,1].forEach(v=>{ box(schloss,.4,2.4,.35,STEIN2,v*1.4,1.2,-8.93);
    const fl=gruppe(schloss,v*1.62,0,-8.75); fl.rotation.y=v*.35; box(fl,1.05,2.7,.12,0x8a4e28,v*.55,1.36,0); [.5,1.5,2.4].forEach(y=>box(fl,1,.1,.16,MW.EISEN,v*.55,y,0)); ball(fl,.08,MW.GOLD,v*.9,1.3,.1); });
  /* Krone über dem Tor */
  box(schloss,.95,.2,.12,MW.GOLD,0,4.02,-8.9);
  [-.38,0,.38].forEach((x,i)=>{ const h=i===1?.55:.4; kegel(schloss,.16,h,MW.GOLD,x,4.12+h/2,-8.9); ball(schloss,.075,i===1?ROSA:0x40c0ff,x,4.14+h,-8.9); });
  /* Seitenmauern mit Ecktürmen */
  [-1,1].forEach(v=>{ box(schloss,18,2.4,.9,STEIN2,v*15.4,1.2,-10.2); for(let x=7.1;x<24;x+=1) box(schloss,.55,.45,.9,STEIN2,v*x,2.62,-10.2);
    [13.5,22.5].forEach((x,i)=>{ rohr(schloss,.95,1.05,3.8,STEIN,v*x,1.9,-10,16); walze(schloss,1.1,.18,STEIN2,v*x,3.8,-10); kegel(schloss,1.3,1.8,(v<0)===(i===0)?BLAU:ROSA,v*x,4.75,-10); spitzbogen(schloss,v*x,2.4,-9.04,.38,.45); }); });
  ohneSchatten(schloss); verschmelze(schloss);
  const torSchein=schein(sc,'rgba(255,180,90,.55)',0,1.8,-8.3,5);
  /* wehende Turmfahnen */
  const fahnen=[[-5.4,8.62,-9.4,MW.GELB],[5.4,8.62,-9.4,MW.GELB]].map(p=>{ const g=gruppe(sc,p[0],p[1],p[2]); box(g,.8,.38,.03,p[3],.42,0,0).castShadow=false; return g; });

  /* ---------- Märchenwald hinter den Mauern, ferne Hügel ---------- */
  const huegel=gruppe(sc,0,0,0);
  [[-48,-62,24,9,0x4a3a68],[-16,-72,26,7,0x6a4a7c],[20,-70,24,8,0x5a4274],[50,-60,22,10,0x4a3a68],[-72,-40,20,8,0x54406c],[72,-40,20,8,0x54406c]].forEach(p=>ball(huegel,1,p[4],p[0],-.5,p[1],p[2],p[3],p[2]*.4));
  ohneSchatten(huegel); verschmelze(huegel);
  const wald=gruppe(sc,0,0,0);
  for(let i=0;i<34;i++){ const x=-34+i*2.05+(zufall()-.5), z=-14-(i%3)*3-zufall()*2; if(Math.abs(x)<3) continue;
    if(i%5===2) MW.laubbaum(wald,x,z,4+zufall()*1.6,MW.LAUB3); else MW.tanne(wald,x,z,4.2+zufall()*2.4); }
  ohneSchatten(wald); verschmelze(wald);

  /* ---------- Festschmuck am Rand: Kuchenstände, Brunnen, Harfe, Apfelbaum, Büsche ---------- */
  const rand=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{ const s=gruppe(rand,v*10.2,0,-6.2); s.rotation.y=-v*.35;
    box(s,3,.14,1.2,MW.HELLHOLZ,0,.95,0); box(s,2.9,.75,1.05,v<0?0x9a3050:0x3a5a9a,0,.52,0);
    [-1.45,1.45].forEach(x=>walze(s,.07,2.5,MW.HOLZ2,x,1.25,-.5));
    for(let i=0;i<8;i++){ const c=i%2?MW.CREME:(v<0?ROSA:BLAU); box(s,.42,.1,1.5,c,-1.47+i*.42,2.58,-.1).rotation.x=.22; ball(s,.2,c,-1.47+i*.42,2.39,.62,1,.8,.4); }
    /* dreistöckige Torte, Äpfel, Becher */
    [[.4,.3,1.17,MW.CREME],[.3,.26,1.45,0xf09ab4],[.2,.22,1.69,MW.CREME]].forEach(e=>walze(s,e[0],e[1],e[3],-.6,e[2],0)); ball(s,.09,MW.ROT,-.6,1.86,0);
    [[.35,.1],[.58,.12],[.47,-.12],[.47,.02]].forEach((p,i)=>ball(s,.13,i%2?MW.ROT:0x8cc040,p[0],i===3?1.31:1.15,p[1]));
    [1,1.25].forEach(x=>{ walze(s,.09,.22,MW.GOLD,x,1.13,.2); });
    for(let i=0;i<2;i++){ walze(rand,.42,.85,MW.HOLZ,v*(12.6+i*.95),.43,-5+i*.5); [.2,.68].forEach(y=>walze(rand,.445,.07,MW.EISEN,v*(12.6+i*.95),y,-5+i*.5)); } });
  /* Schlossbrunnen links */
  const br=gruppe(rand,-11.8,0,-1.2);
  rohr(br,1.3,1.4,.55,STEIN,0,.28,0,20); walze(br,1.15,.06,0x60b8e8,0,.57,0); walze(br,.16,1.2,STEIN2,0,1,0); rohr(br,.6,.2,.28,STEIN,0,1.65,0,16); ball(br,.2,0x9ad8f8,0,1.92,0,1,1.4,1);
  [0,1.57,3.14,4.71].forEach(a=>{ for(let i=1;i<5;i++) ball(br,.07,0x9ad8f8,Math.cos(a)*(.4+i*.13),1.82-i*i*.07,Math.sin(a)*(.4+i*.13)); });
  /* goldene Harfe rechts */
  const ha=gruppe(rand,11.6,0,-1.4); ha.rotation.y=-.35; box(ha,1.3,.18,.55,MW.GOLD,0,.1,0); strich(ha,[-.5,.15,0],[-.5,2.4,0],.09,MW.GOLD); strich(ha,[-.5,2.4,0],[.15,2.05,0],.08,MW.GOLD); strich(ha,[.15,2.05,0],[.65,2.3,0],.08,MW.GOLD); strich(ha,[.65,2.3,0],[-.4,.2,0],.1,MW.GOLD); ball(ha,.16,MW.GOLD,-.5,2.47,0);
  for(let i=0;i<6;i++){ const x=-.34+i*.16; strich(ha,[x,.33+i*.31,0],[x,2.3-(i<5?i*.07:.12),0],.012,MW.CREME); }
  /* Apfelbäume in den Ecken */
  [[-17.5,-4.5],[17.5,-4.5]].forEach(p=>{ MW.laubbaum(rand,p[0],p[1],4.4);
    [[-.8,2.7,.6],[.7,3,.75],[.1,3.5,.85],[-.3,2.4,.75],[.95,2.5,.45]].forEach(a=>ball(rand,.15,MW.ROT,p[0]+a[0],a[1],p[1]+a[2])); });
  [[-6.9,-7.6,.55],[6.9,-7.6,.55],[-8.3,-8.4,.7],[8.3,-8.4,.7],[-17,-7,.9],[17,-7,.9],[-14,2,.5],[14,2,.5]].forEach(p=>MW.busch(rand,p[0],p[1],p[2]));
  /* Blumenkübel neben dem Tor */
  [-1,1].forEach(v=>{ rohr(rand,.36,.26,.55,0xb85a34,v*2.2,.28,-8.2,12); ball(rand,.38,MW.LAUB,v*2.2,.72,-8.2,1,.8,1); for(let i=0;i<7;i++) ball(rand,.09,[ROSA,MW.GELB,MW.WEISS][i%3],v*2.2+Math.cos(i*.9)*.3,.84+(i%2)*.16,-8.2+Math.sin(i*.9)*.3); });
  ohneSchatten(rand); verschmelze(rand);

  /* ---------- Lampions und Wimpel an Schnüren (alle hinter der Spielfigur) ---------- */
  const masten=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{ [[7.6,-1.2],[16,-2.5]].forEach(p=>{ walze(masten,.09,4.8,MW.HOLZ2,v*p[0],2.4,p[1]); ball(masten,.15,MW.GOLD,v*p[0],4.85,p[1]); }); });
  /* [Anfang, Ende, Durchhang, Lampions (sonst Wimpel), Anzahl] */
  const SCHNUERE=[];
  [-1,1].forEach(v=>{
    SCHNUERE.push([[v*7.6,4.75,-1.2],[v*5.4,5.45,-7.95],.8,true,7]);
    SCHNUERE.push([[v*7.6,4.6,-1.2],[v*16,4.7,-2.5],.9,true,8]);
    SCHNUERE.push([[v*16,4.7,-2.5],[v*13.5,3.7,-8.9],.5,false,9]);
    SCHNUERE.push([[v*7.6,3.9,-1.2],[v*13.5,3.4,-8.9],.7,false,11]); });
  SCHNUERE.push([[-5.4,5.5,-7.9],[5.4,5.5,-7.9],.85,false,19]);
  const punkt=(s,u)=>[misch(s[0][0],s[1][0],u),misch(s[0][1],s[1][1],u)-s[2]*4*u*(1-u),misch(s[0][2],s[1][2],u)];
  const lampions=[], wimpel=[];
  SCHNUERE.forEach(s=>{ for(let i=0;i<12;i++) strich(masten,punkt(s,i/12),punkt(s,(i+1)/12),.016,MW.HOLZ3);
    for(let i=0;i<s[4];i++){ const u=(i+.5)/s[4], p=punkt(s,u), q=punkt(s,Math.min(1,u+.03)); (s[3]?lampions:wimpel).push({ p, r:Math.atan2(q[1]-p[1],Math.hypot(q[0]-p[0],q[2]-p[2]))*(q[0]<p[0]?-1:1) }); } });
  ohneSchatten(masten); verschmelze(masten);
  const dreieck=new THREE.Shape(); dreieck.moveTo(-.22,0); dreieck.lineTo(.22,0); dreieck.lineTo(0,-.52); dreieck.lineTo(-.22,0);
  const wm=menge(new THREE.ShapeGeometry(dreieck),new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}),wimpel.length);
  wimpel.forEach((w,i)=>{ setze(wm,i,w.p[0],w.p[1],w.p[2],1,1,1,0,0,w.r); wm.setColorAt(i,FARBE.set(BUNT[i%6])); });
  const NL=lampions.length, lk=menge(GEO.sph,basis(0xffffff),NL), lo=menge(GEO.cyl,basis(0x3a1c20),NL), lu=menge(GEO.cyl,basis(0x3a1c20),NL),
    lh=menge(GEO.sph,basis(0xffb458,{transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending}),NL);
  lampions.forEach((l,i)=>lk.setColorAt(i,FARBE.set([0xffd040,0xff7060,0xff9a30,0xf080c0,0x70d0ff][i%5])));

  /* ---------- Figuren ---------- */
  /* Kopf (mit Hut, Bart, Brille) noch einmal zusammenfassen und Schattenwurf abschalten */
  const fertig=f=>{ verschmelze(f.kopf); ohneSchatten(f.g); return f; };
  const taenzer=[];
  /* Tanzkreis: Mitte (cx,cz), Halbmesser r, Winkel w0, Tempo; hoch = Sprunghöhe, klatsch = Arme vorn statt oben */
  const tanz=(f,cx,cz,r,w0,tempo,hoch,klatsch)=>{ taenzer.push({ f, cx, cz, r, w0, tempo, hoch, klatsch, p:taenzer.length*1.7, s:fleck(.45*f.g.scale.x,cx,cz) }); };
  /* vier Zwerge und Zwerginnen links */
  [[MW.ROT,0xf0ece4],[0x3a8a4a,null],[0x3a6ac8,0xc8742a],[0xe8a020,0xf0ece4]].forEach((e,i)=>tanz(fertig(MW.zwerg(null,sc,0,0,0,{ gr:1.2, farbe:e[0], bart:e[1], ruhig:true })),-4.7,-.5,1.55,i*Math.PI/2,.75,.3));
  /* Kräuterhexe und Torwächterin tanzen rechts zusammen */
  const hexe=fertig(MW.hexe(null,sc,0,0,0,{ gr:1.12, ruhig:true }));
  const waechterin=MW.mensch(sc,0,0,0,{ gr:1.16, kleid:0x2e4c9c, hose:0x28305a, haar:0x6a3418 });
  (()=>{ const r=gruppe(waechterin.rumpf,0,0,0); walze(r,.3,.09,MW.HOLZ3,0,.9,0); box(r,.14,.12,.04,MW.GOLD,0,.9,.3); [1.12,1.28].forEach(y=>ball(r,.035,MW.GOLD,0,y,.27));
    [-1,1].forEach(v=>ball(r,.13,MW.GOLD,v*.29,1.48,0,1,.45,1));
    ring(r,.075,.022,MW.GOLD,.26,.78,.22); box(r,.035,.24,.03,MW.GOLD,.26,.6,.22); box(r,.1,.035,.03,MW.GOLD,.3,.51,.22);
    verschmelze(r);
    const h=gruppe(waechterin.kopf,0,0,0); walze(h,.33,.06,MW.GOLD,0,.23,-.03); rohr(h,.26,.31,.24,0x2e4c9c,0,.37,-.04,16); const fe=ball(h,.07,MW.ROT,.24,.62,-.04,.7,2.6,1); fe.rotation.z=-.35;
    [0,1,2].forEach(i=>ball(h,.1-i*.015,0x6a3418,-.24,-.14-i*.14,-.18)); })();
  fertig(waechterin);
  tanz(hexe,4.15,.1,1.05,Math.PI*.5,.9,.2); tanz(waechterin,4.15,.1,1.05,Math.PI*1.5,.9,.2);
  /* Gäste: zwei klatschen neben dem Tor, je zwei tanzen weiter außen, zwei weiter hinten rechts und links */
  const gast=(kleid,rock,haar,haut,gr,schmuck)=>{ const f=MW.mensch(sc,0,0,0,{ gr, kleid, rock, haar, haut });
    const h=gruppe(f.kopf,0,0,0);
    if(schmuck===1){ for(let i=0;i<10;i++){ const a=i*.628; ball(h,.065,[ROSA,MW.GELB,MW.WEISS,0x70d0ff][i%4],Math.cos(a)*.26,.28,Math.sin(a)*.26-.04); } }
    else if(schmuck===2){ kegel(h,.19,.45,BUNT[(kleid>>3)%6],0,.5,-.04); ball(h,.065,MW.GELB,0,.74,-.04); }
    return fertig(f); };
  tanz(gast(0xc8386a,true,0x3a2010,0xd89868,1.05,1),-2.9,-5.4,.35,0,1.3,.14,true);
  tanz(gast(0x2a9a9a,false,0xd8a840,undefined,1.1,2),2.9,-5.4,.35,2,1.3,.14,true);
  tanz(gast(0x8a5ac8,true,0xb8601c,undefined,1.1,1),-7.0,-3.1,.75,0,.85,.22);
  tanz(gast(0xe07a28,false,0x20140e,0xa86a44,1.15,2),-7.0,-3.1,.75,Math.PI,.85,.22);
  tanz(gast(0x3a8a5a,false,0x6a3418,undefined,1.12,2),7.0,-3.1,.75,1,.85,.22);
  tanz(gast(0xe0508a,true,0x20140e,0xa86a44,1.05,1),7.0,-3.1,.75,1+Math.PI,.85,.22);
  tanz(gast(0xf0c030,true,0x6a3418,undefined,.8,1),-6.1,-5.3,.55,1,1.1,.26);
  tanz(gast(0x4a90d8,false,0xd8a840,0xd89868,.8,2),6.1,-5.3,.55,4,1.1,.26);
  /* Zwerg an der Festtrommel (hinten rechts neben dem Teppich) */
  const trommel=gruppe(sc,4.1,0,-3.7);
  rohr(trommel,.5,.5,.62,0xc8362a,0,.5,0,18); [.2,.8].forEach(y=>walze(trommel,.53,.08,MW.GOLD,0,y,0)); walze(trommel,.47,.04,MW.CREME,0,.86,0);
  for(let i=0;i<10;i++){ const a=i*.628; strich(trommel,[Math.cos(a)*.51,.22,Math.sin(a)*.51],[Math.cos(a+.31)*.51,.78,Math.sin(a+.31)*.51],.018,MW.CREME); }
  ohneSchatten(trommel); verschmelze(trommel); fleck(.65,4.1,-3.7);
  const trommler=fertig(MW.zwerg(null,sc,4.1,-4.45,0,{ gr:1.2, farbe:LILA, bart:0xc8742a, ruhig:true })); fleck(.4,4.1,-4.45);

  /* ---------- kleiner Drache fliegt Runden vor dem Schloss ---------- */
  const flug=gruppe(sc,0,6,-4); flug.userData.lebendig=true;
  const dr=MW.drache(null,flug,0,-.9,0,0,{ gr:1.05, ruhig:true }); ohneSchatten(dr.g);

  /* ---------- Märchenfee mit Glitzerspur, rechts über dem Tanzpaar ---------- */
  const fee=gruppe(sc,2.8,3.9,-1.4);
  rohr(fee,.05,.24,.46,0xf08ac0,0,0,0,12); ball(fee,.16,MW.HAUT,0,.38,0); ball(fee,.17,0xf4d050,0,.43,-.05);
  [-1,1].forEach(v=>{ ball(fee,.022,MW.SCHWARZ,v*.055,.39,.15); strich(fee,[v*.08,.14,.03],[v*.28,.02,.1],.03,MW.HAUT); walze(fee,.032,.22,MW.HAUT,v*.07,-.32,0); });
  kegel(fee,.07,.14,MW.GOLD,0,.63,-.02);
  strich(fee,[.28,.02,.1],[.46,.34,.12],.014,MW.GOLD); ball(fee,.07,leucht(0xfff6a0),.47,.37,.12);
  verschmelze(fee);
  const flM=basis(0xdcecff,{transparent:true,opacity:.75,depthWrite:false});
  const feeFluegel=[-1,1].map(v=>{ const g=gruppe(fee,v*.06,.14,-.12); ball(g,.26,flM,v*.24,.1,0,1,.75,.08); ball(g,.17,flM,v*.17,-.15,0,1,.8,.08); return g; });
  ohneSchatten(fee);
  const feeSchein=schein(sc,'rgba(255,230,160,.6)',2.8,4,-1.5,1.7);
  const NS=22, glitzer=menge(GEO.sph,basis(0xfff0a0,{transparent:true,opacity:.9,depthWrite:false}),NS);
  const feeOrt=t=>[3+Math.sin(t*.8)*1.1,4+Math.sin(t*1.9)*.3,-1.4+Math.cos(t*.8)*.5];

  /* ---------- Spielfigur ---------- */
  const u=figur.userData, FS=1.3;
  figur.position.set(0,0,TOR); figur.scale.set(FS,FS,FS); sc.add(figur);

  /* ---------- Sterne, Mond, Feuerwerk, Konfetti ---------- */
  const NST=70, sterne=menge(GEO.sph,basis(0xfff6d0,{fog:false}),NST), sd=[];
  for(let i=0;i<NST;i++) sd.push({ x:zufall()*2-1, y:.5+zufall()*.48, g:.5+zufall()*zufall(), p:zufall()*6.28 });
  const mond=new THREE.Mesh(new THREE.CircleGeometry(1,28),basis(0xfff2cc,{fog:false})); sc.add(mond);
  const mondSchein=schein(sc,'rgba(255,230,180,.5)',0,0,0,6); mondSchein.material.fog=false;
  /* Feuerwerk: je Rakete eine Aufstiegsspur und ein Funkenball. [Bildplatz x, y, Versatz in Sekunden] */
  const RAKETEN=[[-.62,.66,0],[.5,.72,.55],[-.2,.76,1.15],[.78,.58,1.7],[-.84,.62,2.2],[.22,.62,2.75]];
  const TAKT=3.3, STEIG=.65, NF=54, SPUR=6, NR=RAKETEN.length;
  const funken=menge(GEO.sph,basis(0xffffff,{fog:false,transparent:true,opacity:.95,depthWrite:false}),NR*(NF+SPUR));
  for(let i=0;i<NR*(NF+SPUR);i++) funken.setColorAt(i,FARBE.set(0xffffff));
  const richtung=[]; for(let i=0;i<NF;i++){ const a=i*2.399, h=1-2*(i+.5)/NF, q=Math.sqrt(1-h*h), l=i%3?1:.58; richtung.push([Math.cos(a)*q*l,h*l,Math.sin(a)*q*l*.4]); }
  const blitze=RAKETEN.map((r,i)=>{ const s=schein(sc,['rgba(255,90,130,.8)','rgba(255,200,60,.8)','rgba(70,190,255,.8)','rgba(90,230,140,.8)','rgba(190,110,255,.8)','rgba(255,150,60,.8)'][i],0,0,0,1); s.material.fog=false; s.visible=false; return s; });
  const letzte=RAKETEN.map(()=>-1);
  const NK=80, konfetti=menge(GEO.box,basis(0xffffff),NK), kd=[];
  for(let i=0;i<NK;i++){ const v=i%2?1:-1; kd.push({ x:v*(1.7+zufall()*8), y:zufall()*6, z:-4+zufall()*5.5, v:.5+zufall()*.6, p:zufall()*6.28, g:.7+zufall()*.6 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%6])); }
  konfetti.visible=false;

  /* ---------- Kamera ---------- */
  const NEIG=.14, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.7, ZIELZ=-1;
  /* kleinster Abstand, bei dem Schloss, Tanzende, Drachenbahn und die Spielfigur im Bild sind */
  const WICHTIG=[[0,-.15,FZ+.7],[0,3.9,FZ],[-6.5,0,.2],[5.6,0,.9],[-6.5,2.4,-.5],[6,2.9,-.5],[-6.4,8.4,-9.4],[6.4,8.4,-9.4],[0,9.4,-11.6],[-6.6,6.8,-4],[6.6,6.8,-4],[0,7.4,-1.6]];
  const abstand=(a,tn)=>WICHTIG.reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, hoch=Math.abs(Y*CN-Z*SN);
    return Math.max(m,Math.abs(p[0])/(.95*tn*a)+naeher,hoch/(.95*tn)+naeher); },9);

  /* Zeitplan in Sekunden */
  const LOS=.5, DA=4, JUBEL=4.1, FEUER=1.6;
  let t0=null, aAlt=0, dAlt=0;
  return function(zeit,dt){
    if(t0===null) t0=zeit; const t=zeit-t0;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.5, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.2)*.3*weich((t-5)/2);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    sc.fog.near=d+18; sc.fog.far=d+96;
    /* Weltpunkt zu einem Bildplatz (x,y von -1 bis 1) in der Entfernung weit */
    const ort=(bx,by,weit)=>{ const hoch=by*weit*tn; return [c.x+bx*weit*tn*a, c.y-SN*weit+CN*hoch, c.z-CN*weit-SN*hoch]; };

    /* Sterne und Mond */
    sd.forEach((s,i)=>{ const p=ort(s.x,s.y,80), g=80*tn*.0036*s.g*(.75+.25*Math.sin(t*2+s.p)); setze(sterne,i,p[0],p[1],p[2],g,g,g); });
    sterne.instanceMatrix.needsUpdate=true;
    const mp=ort(-.9+.06/a,.82,70); mond.position.set(mp[0],mp[1],mp[2]); mond.scale.setScalar(70*tn*.075); mond.lookAt(c.x,c.y,c.z);
    mondSchein.position.set(mp[0],mp[1],mp[2]+.4); mondSchein.scale.set(70*tn*.42,70*tn*.42,1);

    /* Spielfigur kommt aus dem Tor und jubelt */
    const lauf=Math.min(1,Math.max(0,(t-LOS)/(DA-LOS))), geht=lauf>0&&lauf<1, s=Math.sin(t*12), jubel=weich((t-JUBEL)/.5);
    figur.position.set(0,0,misch(TOR,FZ,lauf));
    figur.rotation.y=Math.sin(t*1.2)*.22*jubel;
    u.beinL.rotation.x=geht?s*.65:0; u.beinR.rotation.x=geht?-s*.65:0;
    u.armR.rotation.x=geht?s*.55:0; u.armL.rotation.x=geht?-s*.55:0;
    u.armR.rotation.z=misch(.18,2.45+Math.sin(t*8)*.25,jubel);
    u.armL.rotation.z=misch(-.18,-2.45+Math.sin(t*8+1.5)*.3,jubel);
    u.koerper.position.y=geht?Math.abs(Math.cos(t*12))*.07:Math.abs(Math.sin(t*4.6))*.22*jubel;
    u.koerper.rotation.z=Math.sin(t*2.3)*.04*jubel;

    /* Tanzkreise */
    taenzer.forEach(e=>{ const w=e.w0+t*e.tempo, x=e.cx+Math.sin(w)*e.r, z=e.cz+Math.cos(w)*e.r, sprung=Math.abs(Math.sin(t*4+e.p)), f=e.f;
      f.g.position.set(x,sprung*e.hoch,z); e.s.position.set(x,.035,z);
      f.g.rotation.y=Math.sin(t*1.4+e.p)*.75; f.rumpf.rotation.z=Math.sin(t*4+e.p)*.09;
      f.kopf.rotation.z=Math.sin(t*2+e.p)*.14;
      if(e.klatsch){ const kl=Math.abs(Math.sin(t*5+e.p)); f.armL.rotation.set(-1.25,0,.15+kl*.35); f.armR.rotation.set(-1.25,0,-.15-kl*.35); }
      else { f.armL.rotation.z=-1.7-Math.sin(t*4+e.p)*.6; f.armR.rotation.z=1.7-Math.sin(t*4+e.p)*.6; } });
    /* Trommler schlägt abwechselnd */
    trommler.armL.rotation.x=-1.05+Math.max(0,Math.sin(t*8))*-.7; trommler.armR.rotation.x=-1.05+Math.max(0,Math.sin(t*8+Math.PI))*-.7;
    trommler.kopf.rotation.z=Math.sin(t*4)*.15;

    /* Drache: Ellipse vor dem Schloss, Körper nach vorn geneigt, Flügelschlag */
    const dw=-1.9+t*.62;
    flug.position.set(Math.sin(dw)*6.2,6+Math.sin(t*1.7)*.35,-4+Math.cos(dw)*2.4);
    flug.rotation.y=Math.atan2(Math.cos(dw)*6.2,-Math.sin(dw)*2.4);
    dr.g.rotation.x=.42+Math.sin(t*1.7)*.07;
    const schlag=Math.sin(t*8)*.55; dr.fluegel[0].rotation.z=schlag; dr.fluegel[1].rotation.z=-schlag;
    dr.schwanz.rotation.y=Math.sin(t*3)*.35; dr.kopf.rotation.x=-.35; dr.kopf.rotation.y=Math.sin(t*1.1)*.3;

    /* Fee und Glitzerspur */
    const fp=feeOrt(t); fee.position.set(fp[0],fp[1],fp[2]); fee.rotation.y=Math.sin(t*.8)*.3;
    feeFluegel.forEach((f,i)=>f.rotation.y=(i?-1:1)*Math.sin(t*14)*.6);
    feeSchein.position.set(fp[0],fp[1]+.15,fp[2]-.3);
    for(let i=0;i<NS;i++){ const alt=((i/NS+t*.9)%1), q=feeOrt(t-alt*1.3), g=.065*(1-alt);
      setze(glitzer,i,q[0]+Math.sin(i*7)*.18*alt,q[1]-alt*.55+Math.cos(i*5)*.12,q[2]-.15,g,g,g); }
    glitzer.instanceMatrix.needsUpdate=true;

    /* Lampions schaukeln, Licht flackert sanft; Turmfahnen wehen */
    lampions.forEach((l,i)=>{ const sch=Math.sin(t*1.6+i*.8)*.09, x=l.p[0]+sch*.35, y=l.p[1]-.34, z=l.p[2], g=1+Math.sin(t*3+i*2.1)*.07;
      setze(lk,i,x,y,z,.23,.28,.23,0,0,sch); setze(lo,i,x-sch*.08,y+.28,z,.09,.08,.09,0,0,sch); setze(lu,i,x+sch*.08,y-.28,z,.08,.07,.08,0,0,sch); setze(lh,i,x,y,z,.46*g,.5*g,.46*g); });
    [lk,lo,lu,lh].forEach(m=>m.instanceMatrix.needsUpdate=true);
    fahnen.forEach((f,i)=>{ f.rotation.y=Math.sin(t*3+i*2)*.4; });
    const flack=5+Math.sin(t*7)*.2+Math.sin(t*4.3)*.15; torSchein.scale.set(flack,flack,1);

    /* Feuerwerk hinter dem Schloss */
    const weit=d+24, E=weit*tn;
    RAKETEN.forEach((r,i)=>{ const lz=t-FEUER-r[2], runde=Math.floor(lz/TAKT), ph=lz-runde*TAKT, an=lz>=0, basisNr=i*(NF+SPUR);
      const bx=r[0]+(an?Math.sin(runde*2.3+i)*.08:0), p=ort(bx,r[1],weit);
      if(an && letzte[i]!==runde){ letzte[i]=runde; const farbe=BUNT[(i+runde*2)%6]; for(let j=0;j<NF+SPUR;j++) funken.setColorAt(basisNr+j,FARBE.set(j<NF?(j%3?farbe:0xfff2c0):0xffe0a0)); if(funken.instanceColor) funken.instanceColor.needsUpdate=true; }
      const auf=an?ph/STEIG:2;
      for(let j=0;j<SPUR;j++){ const v=auf-j*.07, zeig=auf<1&&v>0, q=ort(bx,misch(.28,r[1],1-(1-Math.max(0,v))*(1-Math.max(0,v))),weit), g=zeig?E*.0065*(1-j/SPUR):0; setze(funken,basisNr+NF+j,q[0],q[1],q[2],g,g,g); }
      const b=an?(ph-STEIG)/1.9:-1, brennt=b>=0&&b<1, aus=brennt?1-(1-b)*(1-b)*(1-b):0, rad=E*.23*aus, g=brennt?E*.0085*(1-b*b)*(b>.6?.7+.3*Math.sin(t*30+i):1):0;
      for(let j=0;j<NF;j++){ const v=richtung[j]; setze(funken,basisNr+j,p[0]+v[0]*rad,p[1]+v[1]*rad-b*b*E*.07,p[2]+v[2]*rad,g,g,g); }
      blitze[i].visible=brennt&&b<.55; if(blitze[i].visible){ const w=E*(.2+aus*.42)*(1-b); blitze[i].position.set(p[0],p[1],p[2]); blitze[i].scale.set(w,w,1); } });
    funken.instanceMatrix.needsUpdate=true;

    /* Konfetti rieselt seitlich, sobald die Figur angekommen ist */
    konfetti.visible=t>JUBEL;
    if(konfetti.visible){ kd.forEach((f,i)=>{ const hy=.1+((f.y-t*f.v)%6+6)%6, g=f.g*weich((t-JUBEL)/.6)*weich((6.1-hy)/.6)*weich(hy/.25);
        setze(konfetti,i,f.x+Math.sin(t*1.5+f.p)*.3,hy,f.z,.09*g,.13*g,.012*g,t*2.2+f.p,t*1.5+f.p*2,Math.sin(t*2+f.p)); });
      konfetti.instanceMatrix.needsUpdate=true; }
  };
};

