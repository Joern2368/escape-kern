document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-bxberg\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M-19 16L-6 -6L-1 1L7 -15L19 16ZM7 -9L3 -1L6 -3L9 0L11 -3Z\"/></symbol>\n<symbol id=\"sym-bxblume\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\" transform=\"rotate(60)\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\" transform=\"rotate(120)\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\" transform=\"rotate(180)\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\" transform=\"rotate(240)\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"4.5\" ry=\"9\" transform=\"rotate(300)\"/></g><circle r=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/></symbol>\n<symbol id=\"sym-bxsonne\" viewBox=\"-20 -20 40 40\"><circle r=\"8\" fill=\"currentColor\"/><path d=\"M0 -18V-12M0 12V18M-18 0H-12M12 0H18M-13 -13L-9 -9M9 9L13 13M-13 13L-9 9M9 -9L13 -13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"sym-bxschnee\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -18V18M-15.6 -9L15.6 9M-15.6 9L15.6 -9M-5 -15L0 -10L5 -15M-5 15L0 10L5 15M-15 -4L-9 -5L-11 -11M15 4L9 5L11 11M-15 4L-9 5L-11 11M15 -4L9 -5L11 -11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"sym-bxfahne\" viewBox=\"-20 -20 40 40\"><g fill=\"currentColor\"><rect x=\"-14\" y=\"-18\" width=\"4\" height=\"36\"/><path d=\"M-10 -17H16L9 -8L16 1H-10Z\"/></g></symbol>\n</defs>\n</svg>");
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
const holz='#8a5a30',dk='#3a2410',gold='#f2c14e',fels='#8a8680',fd='#3a3632',eis='#c8ecfa',ed='#4a8ab8';
const berg=(x,y,w,yb,f,sn)=>{const h=yb-y;return P(`M${x-w/2} ${yb}L${x} ${y}L${x+w/2} ${yb}Z`,f)+(sn?P(`M${x-w*.13} ${y+h*.26}L${x} ${y}L${x+w*.13} ${y+h*.26}L${x+w*.05} ${y+h*.2}L${x} ${y+h*.28}L${x-w*.05} ${y+h*.2}Z`,sn):'');};
const wolke=(x,y,s,f)=>E(x,y,60*s,18*s,f)+E(x-26*s,y-10*s,26*s,16*s,f)+E(x+18*s,y-14*s,30*s,20*s,f);
const tanne=(x,y,h,f)=>R(x-4,y-h*.2,8,h*.2,'#5a3a1c')+P(`M${x-h*.28} ${y-h*.18}L${x} ${y-h}L${x+h*.28} ${y-h*.18}Z`,f);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="bxH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa8e8"/><stop offset="1" stop-color="#e4f4fc"/></linearGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<70;k++){const x=(k*137+20)%1600,y=490+(k*53)%280;d+=`M${x} ${y}l-5 -12M${x} ${y}l2 -14M${x} ${y}l7 -10`;}let f='';for(let k=0;k<36;k++)f+=C((k*211+60)%1600,500+(k*79)%260,4+k%3,['#fff','#f6d84a','#e85a8a','#9a7ae8'][k%4]);return g+L(d,'#3a8a2a',3)+f;}
if(m==1){for(const y of[490,515,545,580,625,680,745])d+=`M0 ${y}H1600`;for(let k=0;k<7;k++){const y=[470,490,515,545,580,625,680,745][k];for(let x=(k%2)*90;x<1600;x+=180+k*20)d+=`M${x} ${y}V${[490,515,545,580,625,680,745,780][k]}`;}return g+L(d,'rgba(40,20,5,.4)',3);}
if(m==2){for(let k=0;k<14;k++){const x=(k*233+80)%1600,y=500+(k*41)%250;d+=`M${x} ${y}l40 10l30 -8l50 14`;}let f='';for(let k=0;k<10;k++)f+=E((k*317+150)%1600,520+(k*67)%230,60,6,'rgba(255,255,255,.6)');return g+L(d,'#5a9ac8',3)+f;}
if(m==3){for(let k=0;k<60;k++)d+=E((k*149+30)%1600,490+(k*47)%285,8+k%5*4,4+k%3*2,['#9a948a','#7a746a','#b0a898'][k%3]);return g+d;}
for(let k=0;k<22;k++)d+=E((k*181+50)%1600,500+(k*59)%270,50+k%4*20,8,'rgba(255,255,255,.75)');for(let k=0;k<6;k++)d+=P(`M${(k*277+120)%1600} ${560+(k*71)%180}l20 -24l26 6l14 18Z`,'#7a746a','#4a4640',2);return g+d;}
const fahrplan=()=>`${R(-80,-56,160,112,'#2e5a8a','#1a3050',4)}${R(-80,-56,160,24,gold,'#1a3050',4)}${L('M-56 -44H56','#1a3050',4)}${[-12,8,28,44].map(y=>L(`M-62 ${y}H-24M-4 ${y}H62`,'#fff',4)).join('')}`;
const suhr=()=>`${L('M0 -76V-48','#4a4a52',6)}${R(-30,-80,60,8,'#4a4a52')}${C(0,0,48,'#fff','#2a2a30',7)}${[...Array(12)].map((_,k)=>{const a=k*Math.PI/6,s=Math.sin(a),c=Math.cos(a);return L(`M${s*35} ${c*35}L${s*41} ${c*41}`,'#2a2a30',3);}).join('')}${L('M0 0V-30M0 0L22 8','#2a2a30',5)}${C(0,0,4,'#c0303a')}`;
const automat=()=>`${sch(46)}${R(-40,-160,80,160,'#c0303a','#5a1818',4)}${R(-28,-144,56,40,'#9ad0f0','#2a2a30',3)}${U('bxberg',-12,-140,24,'#2e5a8a')}${[0,1,2].map(k=>C(-16+k*16,-88,6,['#7ad06a','#f6d84a','#fff'][k],'#2a2a30',2)).join('')}${R(-20,-66,40,8,'#2a2a30')}${R(-14,-62,28,26,'#fff','#888',1.5)}${L('M-8 -52H8M-8 -44H4','#888',2)}`;
const rucksack=()=>`${sch(40)}${P('M-34 0V-70Q-34 -104 0 -104Q34 -104 34 -70V0Z','#e8703a','#7a3010',4)}${P('M-36 -78Q-36 -100 0 -102Q36 -100 36 -78V-58H-36Z','#c04a20','#7a3010',3)}${R(-22,-40,44,30,'#c04a20','#7a3010',3)}${L('M0 -58V-48','#f2c14e',4)}${L('M-14 -104Q0 -122 14 -104','#5a3a1c',4)}${E(-38,-60,6,26,'#5aa0d8','#2a5a8a',2)}`;
const picknick=()=>`${sch(70)}${E(0,-6,70,12,'#e8403a')}${L('M-60 -6H60M-30 -16L-36 4M0 -18V6M30 -16L36 4','#fff',4)}${P('M-38 -14L-32 -58H32L38 -14Z','#c89a50','#6a4a1c',3)}${L('M-36 -30H36M-34 -44H34','#8a6a28',2)}${L('M-26 -58Q0 -96 26 -58','#6a4a1c',5)}${C(-14,-64,9,'#e74c3c')}${E(12,-64,12,7,'#f6d84a','#a08020',1.5)}`;
const bergkarte=()=>`${L('M-50 -52V-80M50 -52V-80','#4a4a52',4)}${R(-84,-56,168,112,'#f0f4e8','#5a6a50',4)}${P('M-76 48L-40 -10L-20 14L10 -34L40 10L76 -14V48Z','#9ac090')}${P('M10 -34L2 -22L10 -26L18 -22Z','#fff')}${L('M-66 40Q-40 30 -20 14T10 -20','#c0303a',3)}${C(10,-30,5,'#c0303a')}${C(-66,40,5,'#2e5a8a')}${L('M30 34Q50 26 70 30','#5ab0e0',4)}`;
const wegweiser=()=>`${sch(26)}${R(-6,-200,12,200,'#c8c8d0','#5a5a68',2)}${[[-180,1],[-140,-1],[-100,1]].map(([y,s])=>P(`M${s>0?-6:6} ${y}H${s*70}L${s*84} ${y+14}L${s*70} ${y+28}H${s>0?-6:6}Z`,'#f6d84a','#8a6a10',3)+L(`M${s*16} ${y+10}H${s*56}M${s*16} ${y+18}H${s*44}`,'#3a3a40',3)).join('')}`;
const kuebel=()=>`${sch(60)}${R(-60,-50,120,50,'#a0703a',dk,4)}${L('M-60 -26H60','#6a4020',3)}${[[-44,-80,'#e85a8a'],[-20,-92,'#f6d84a'],[4,-84,'#fff'],[26,-96,'#9a7ae8'],[46,-78,'#e85a8a']].map(([x,y,c])=>L(`M${x} -50V${y}`,'#3a8a2a',4)+C(x,y,9,c,'#555',1.5)+C(x,y,3,'#f2a030')).join('')}`;
const glockenbrett=()=>`${R(-90,-60,180,22,holz,dk,4)}${[-56,0,56].map((x,k)=>L(`M${x} -38V${-16+k*6}`,'#c0303a',6)+P(`M${x-20} ${30+k*6}H${x+20}Q${x+16} ${10+k*6} ${x+14} ${-6+k*6}Q${x} ${-20+k*6} ${x-14} ${-6+k*6}Q${x-16} ${10+k*6} ${x-20} ${30+k*6}Z`,gold,'#8a6a10',3)+C(x,34+k*6,5,'#6a4a20')).join('')}`;
const kaeseregal=()=>`${R(-90,-64,180,128,'#7a4a28',dk,5)}${L('M-86 0H86','#5a3418',6)}${[[-50,-24],[0,-24],[50,-24],[-26,40],[26,40]].map(([x,y])=>E(x,y,26,14,'#f2c860','#a07a20',3)+R(x-26,y-14,52,8,'#f8dc80')).join('')}${P('M60 30L82 42L60 50Z','#f8dc80','#a07a20',2)}`;
const schemel=()=>`${sch(50)}${L('M-26 0L-14 -46M26 0L14 -46M0 0V-46','#6a4020',7)}${E(0,-50,32,9,holz,dk,3)}${P('M30 0L36 -50H74L80 0Z','#b8bec8','#4a5058',3)}${E(55,-50,19,5,'#fff','#4a5058',2)}${L('M38 -40Q55 -60 72 -40','#4a5058',3)}`;
const butterfass=()=>`${sch(40)}${P('M-36 0L-28 -110H28L36 0Z','#b8803a',dk,4)}${L('M-34 -26H34M-31 -84H31','#3a3a40',5)}${E(0,-110,28,7,'#c89a50',dk,3)}${L('M0 -116V-170','#a0703e',7)}${L('M-14 -170H14','#a0703e',8)}`;
const kanne=()=>`${sch(36)}${P('M-30 0V-70L-18 -92V-108H18V-92L30 -70V0Z','#c8ced8','#4a5058',4)}${E(0,-108,20,6,'#e0e4ea','#4a5058',3)}${L('M-30 -40H30','#8a9098',4)}${L('M-12 -100Q0 -124 12 -100','#4a5058',4)}${L('M-24 -60Q-14 -50 -24 -20','rgba(255,255,255,.7)',4)}`;
const kraeuter=()=>`${R(-70,-62,140,124,'#e8d8b0','#6a4a28',5)}${C(-70,-62,6,'#5a3418')}${[[-36,-20,'#6ab04a','#fff'],[0,-24,'#4a9a3a','#9a7ae8'],[36,-20,'#6ab04a','#f6d84a'],[-18,30,'#4a9a3a','#e85a8a'],[22,30,'#6ab04a','#fff']].map(([x,y,g,b])=>L(`M${x} ${y+22}V${y-14}M${x} ${y}l-10 -8M${x} ${y+8}l10 -8`,g,3)+C(x,y-16,6,b,'#555',1)).join('')}`;
const ofen=()=>`${sch(70)}${R(-66,-150,132,150,'#4a8a6a','#1a3a2a',4)}${L('M-66 -100H66M-66 -50H66M-22 -150V0M22 -150V0','#2a5a40',3)}${R(-74,-162,148,14,'#7a4a28',dk,3)}${R(-24,-60,48,40,'#2a1a10',dk,3)}${E(0,-34,16,10,'#ff9a30')}${E(0,-32,8,6,'#ffe070')}${C(0,-40,60,'url(#licht)')}`;
const heu=()=>`${sch(84)}${P('M-84 0Q-80 -70 -10 -84Q70 -80 84 0Z','#e8c860','#a08020',3)}${L('M-60 -20l14 -20M-30 -50l16 -16M10 -60l10 -18M44 -30l14 -18','#c8a040',3)}${E(14,-80,26,16,'#f4f0e8','#6a6058',3)}${C(40,-92,10,'#f4f0e8','#6a6058',3)}${L('M36 -100l-4 -10M44 -100l4 -10','#8a7a60',3)}${C(44,-92,2,'#222')}${L('M-4 -66V-52M24 -66V-52','#6a6058',4)}`;
const zapfen=()=>`${P('M-90 -40Q0 -64 90 -40V-20H-90Z','#f4fcff',ed,3)}${[-74,-48,-22,4,30,56,80].map((x,k)=>P(`M${x-10} -22L${x} ${20+(k%3)*18}L${x+10} -22Z`,eis,ed,2)).join('')}${L('M-70 -36H-30M10 -38H50','#fff',3)}`;
const kristall=()=>`${P('M0 -70L60 -36V36L0 70L-60 36V-36Z','rgba(200,236,250,.85)',ed,4)}${P('M0 -70L60 -36L0 0L-60 -36Z','rgba(255,255,255,.4)')}${U('bxschnee',-36,-36,72,'#fff')}`;
const schlitten=()=>`${sch(70)}${L('M-70 -4H60Q80 -4 76 -22','#c0303a',6)}${L('M-50 -4V-30M40 -4V-30','#c0303a',5)}${R(-64,-46,124,16,holz,dk,3)}${L('M-64 -38H60','#6a4020',2)}${R(-40,-76,60,30,'#e8703a','#7a3010',3)}${L('M-40 -64H20','#f6d84a',3)}`;
const eisen=()=>`${sch(50)}${P('M-40 -20V-80H-6V-46L40 -36Q50 -32 48 -20Z','#4a6ab0','#1a2a5a',4)}${R(-42,-22,92,10,'#2a2a30')}${L('M-40 -80H-6','#e8703a',6)}${L('M-36 -12l-4 12M-16 -12l-4 12M4 -12l-4 12M24 -12l-4 12M44 -12l-4 12','#a8b0bc',4)}${L('M-36 -12H44','#a8b0bc',3)}`;
const messstab=()=>`${sch(30)}${E(0,0,40,10,'#fff')}${R(-6,-220,12,222,'#fff','#4a4a52',2)}${[0,1,2,3,4,5].map(k=>R(-6,-210+k*36,12,18,'#c0303a')).join('')}${L('M6 -210H50L40 -196L50 -182H6','#2e6ac8',3)}${P('M6 -210H50L40 -196L50 -182H6Z','#2e6ac8')}`;
const gtafel=()=>`${R(-80,-58,160,116,'#2a5a8a','#14304a',5)}${P('M-66 40L-40 -6L-14 18L14 -34L40 4L66 -20V40Z','#c8ecfa')}${L('M-60 30Q-20 20 10 26T60 20','#5aa0d8',4)}${R(-66,-46,60,10,'#fff')}${R(-66,-30,40,6,'rgba(255,255,255,.6)')}${U('bxschnee',38,-48,26,'#fff')}`;
const eisblock=()=>`${sch(60)}${P('M-56 0V-80L-30 -100H50V-20L24 0Z','rgba(200,236,250,.9)',ed,4)}${P('M-56 -80L-30 -100H50L24 -80Z','#f4fcff',ed,3)}${L('M24 -80V0M24 -80L50 -100','#8ac8e8',3)}${[[-30,-50,5],[-10,-30,3],[0,-60,4],[-36,-22,3]].map(([x,y,r])=>C(x,y,r,'#fff')).join('')}`;
const schneehaufen=()=>`${sch(70)}${P('M-72 0Q-70 -44 -30 -52Q0 -76 34 -54Q70 -44 72 0Z','#fafcff','#a8c0d8',3)}${E(-20,-36,20,8,'#e4eef8')}${L('M30 -56V-118','#5a3a1c',4)}${P('M30 -118H70L60 -106L70 -94H30Z','#e8403a','#7a1a10',2)}`;
const haken=()=>`${P('M-90 -50L-60 -64L40 -58L90 -40L84 50L-40 60L-86 40Z',fels,fd,4)}${L('M-70 -10L60 -20M-60 30L70 20','#6a6660',3)}${[-50,0,50].map((x,k)=>C(x,-24+k*10,7,'#c8ccd4','#3a3a40',3)+P(`M${x-6} ${-14+k*10}Q${x-12} ${16+k*10} ${x} ${20+k*10}Q${x+12} ${16+k*10} ${x+6} ${-14+k*10}`,'none',['#e8a030','#5aa0d8','#7ad06a'][k],4)).join('')}`;
const seilrolle=()=>`${L('M0 -70V-40','#3a3a40',6)}${C(0,-74,7,'#c8ccd4','#3a3a40',3)}${[44,34,24].map((r,k)=>E(0,4,r+10,r,'none',['#e8403a','#f2803a','#e8403a'][k],7)).join('')}${L('M-20 40Q-30 60 -10 70','#e8403a',6)}`;
const helm=()=>`${sch(60)}${P('M-60 0Q-50 -30 0 -32Q50 -30 60 0Z','#9a948a',fd,3)}${P('M-40 -30Q-40 -86 0 -86Q40 -86 40 -30Z','#f2c14e','#8a6a10',4)}${R(-44,-34,88,8,'#e8a030','#8a6a10',2)}${L('M-20 -80Q0 -90 20 -80','#fff',4)}${C(26,-52,5,'#fff')}`;
const kiste=()=>`${sch(64)}${R(-60,-70,120,70,'#4a7a5a','#1a3a2a',4)}${R(-64,-80,128,14,'#3a6a4a','#1a3a2a',3)}${L('M-40 -70V0M40 -70V0','#2a4a3a',4)}${R(-12,-60,24,14,'#c8ccd4','#3a3a40',2)}${[[-36,-92,'#e8a030'],[-12,-96,'#5aa0d8'],[14,-92,'#e8403a']].map(([x,y,c])=>E(x,y,8,12,'none',c,4)).join('')}`;
const steinbock=()=>`${sch(70)}${P('M-70 0L-60 -40H60L70 0Z',fels,fd,3)}${E(0,-80,40,20,'#a07a50','#4a3020',3)}${L('M-26 -64V-40M-10 -64V-40M14 -64V-40M30 -64V-40','#6a4a30',7)}${P('M30 -92L48 -118L62 -110L52 -88Z','#a07a50','#4a3020',3)}${L('M50 -116Q36 -150 8 -146M56 -114Q50 -148 26 -152','#6a5a48',6)}${C(54,-104,2.5,'#222')}${L('M-40 -86l-10 -6','#6a4a30',4)}`;
const gestein=()=>`${R(-82,-58,164,116,'#e8e4dc','#4a4640',4)}${[['#c89a70',-40],['#a8a49a',-14],['#d8c090',10],['#8a7a6a',34]].map(([c,y])=>P(`M-70 ${y}Q-30 ${y-8} 0 ${y}T70 ${y-6}V${y+22}Q30 ${y+16} 0 ${y+22}T-70 ${y+22}Z`,c)).join('')}${L('M-70 -46H70','#4a4640',2)}${C(40,22,6,'#f4f0e8','#6a6660',2)}`;
const kristallstein=()=>`${sch(60)}${P('M-60 0Q-62 -40 -30 -50Q0 -60 30 -48Q62 -40 60 0Z','#7a746a',fd,3)}${[[-24,-40,-1],[0,-50,0],[22,-44,1]].map(([x,y,s])=>P(`M${x-8} ${y}L${x-6+s*6} ${y-44}L${x+s*6} ${y-56}L${x+6+s*6} ${y-44}L${x+8} ${y}Z`,'rgba(230,240,255,.9)','#7a8ab8',2)).join('')}${L('M-2 -96V-60','#fff',2)}`;
const quelle=()=>`${sch(70)}${P('M-70 -40Q-64 -110 -20 -116Q20 -112 30 -60L24 -40Z',fels,fd,3)}${R(-40,-36,110,30,holz,dk,3)}${R(-36,-36,102,10,'#6ac0e8')}${L('M10 -66Q22 -56 20 -40','#9ad8f8',5)}${R(-30,-6,10,6,'#5a3418')}${R(50,-6,10,6,'#5a3418')}`;
const gbuch=()=>`${L('M0 30V110','#4a4a52',8)}${P('M-40 110L-20 92H20L40 110Z',fels,fd,2)}${R(-44,-36,88,66,'#c8ccd4','#3a3a40',4)}${P('M-48 -36L0 -60L48 -36Z','#9aa0a8','#3a3a40',3)}${R(-30,-24,60,42,'#c0303a','#5a1818',2)}${L('M0 -24V18','#5a1818',2)}${L('M-24 -12H-6M6 -12H24M-24 0H-6M6 0H24','#f6ecc8',2)}`;
const adler=()=>`${P('M0 0Q-40 -40 -90 -30Q-60 -16 -50 -4Q-30 0 -14 8Z','#6a4a30','#2a1a10',2)}${P('M0 0Q40 -40 90 -30Q60 -16 50 -4Q30 0 14 8Z','#6a4a30','#2a1a10',2)}${E(0,6,14,22,'#7a5a38','#2a1a10',2)}${C(0,-18,10,'#f4f0e8','#2a1a10',2)}${P('M0 -16L8 -12L0 -8Z',gold)}${P('M-10 26L0 40L10 26Z','#7a5a38')}`;
const fernglas=()=>`${sch(40)}${R(-6,-110,12,110,'#3a6a8a','#1a3a4a',2)}${R(-22,-8,44,10,'#3a6a8a')}${R(-40,-150,80,44,'#4a8aaa','#1a3a4a',4)}${C(-20,-128,12,'#9ad0f0','#1a3a4a',3)}${C(20,-128,12,'#9ad0f0','#1a3a4a',3)}${R(-8,-156,16,8,'#1a3a4a')}`;
const steinmann=()=>`${sch(50)}${E(0,-14,48,16,'#8a8680',fd,3)}${E(-2,-40,38,13,'#a09a90',fd,3)}${E(4,-62,30,11,'#7a766e',fd,3)}${E(0,-82,22,9,'#b0aaa0',fd,3)}${E(2,-98,14,8,'#8a8680',fd,3)}`;
const murmel=()=>`${sch(36)}${E(0,-44,26,42,'#b08a5a','#5a3a1c',3)}${E(0,-30,14,24,'#d8b888')}${C(0,-96,18,'#b08a5a','#5a3a1c',3)}${C(-7,-100,3,'#222')}${C(7,-100,3,'#222')}${E(0,-90,6,4,'#5a3a1c')}${L('M-12 -60l-10 10M12 -60l10 10','#5a3a1c',6)}${C(-14,-112,5,'#8a6a40')}${C(14,-112,5,'#8a6a40')}`;
const panorama=()=>`${L('M0 60V130','#5a3a1c',8)}${P('M-90 60H90L80 -40H-80Z','#5a3a1c',dk,4)}${P('M-80 50H80L72 -32H-72Z','#f6f0e0')}${P('M-72 30L-46 -10L-30 6L-6 -26L18 0L40 -18L72 20V50H-72Z','#8aa0c0')}${[[-46,-10],[-6,-26],[40,-18]].map(([x,y])=>L(`M${x} ${y-6}V${y-18}`,'#c0303a',2)+C(x,y-20,3,'#c0303a')).join('')}`;
const wetter=()=>`${sch(36)}${R(-4,-220,8,220,'#c8ccd4','#4a4a52',2)}${L('M-36 -210H36','#4a4a52',4)}${[-36,36].map(x=>E(x,-210,10,7,'#e8403a','#7a1a10',2)).join('')}${L('M-30 -176H30','#4a4a52',3)}${P('M30 -186L44 -176L30 -166Z','#f2c14e')}${R(-30,-110,60,46,'#fff','#4a4a52',3)}${L('M-30 -96H30M-30 -82H30','#c8ccd4',3)}${U('bxsonne',-14,-150,28,gold)}`;
const edelweiss=()=>`${sch(60)}${P('M-60 0Q-56 -36 -20 -40Q20 -46 60 0Z','#7a746a',fd,3)}${P('M-44 -26Q0 -54 44 -16','none','#4a8a3a',8)}${[[-26,-56,30],[6,-70,34],[34,-48,26]].map(([x,y,w])=>L(`M${x} ${y+16}V-30`,'#6aa05a',3)+U('bxblume',x-w/2,y-w/2,w,'#f4f6f0')+C(x,y,4,'#e8d870')).join('')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#1a2a3a" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#1a2a3a" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #bxa{transform:rotate(-80deg);transition-delay:.6s}.tuer.offen #bxg1{transform:scaleX(.14)}.tuer.offen #bxg2{transform:scaleX(.14)}.tuer.offen #bxh{transform:scaleX(.14)}.tuer.offen #bxe1{transform:scaleX(.12)}.tuer.offen #bxe2{transform:scaleX(.12)}.tuer.offen #bxk{transform:translateY(-200px);opacity:0}.tuer.offen #bxs{transform:translateY(90px);opacity:0}</style>`;
const aussicht=(h)=>`${R(410,190,180,280,h)}${berg(470,250,220,470,'#8aa0c0','#fff')}${berg(560,290,160,470,'#6a88b0','#fff')}`;
function tuerStation(n){
const gl=x=>R(x,190,90,280,'rgba(170,215,240,.8)','#4a5a68',4)+L(`M${x+16} 220L${x+40} 200M${x+16} 260L${x+60} 220`,'#fff',4)+R(x+(x<500?74:8),300,8,60,'#4a5a68');
return`${R(350,130,300,340,'#ece6da','#5a5048',5)}${R(336,108,328,34,'#c0303a','#5a1818',4)}${U('bxberg',484,110,30,'#fff')}${aussicht('#bfe4fa')}${L('M410 210L590 170','#3a3a40',3)}${L('M520 186V214','#3a3a40',3)}${R(500,214,40,34,'#e8403a','#5a1818',2)}${R(506,220,28,12,'#bfe4fa')}${R(410,440,180,30,'#a8a8b0','#5a5a68',2)}
   <g id="bxg1" class="tb" style="transform-origin:410px 330px">${gl(410)}</g>
   <g id="bxg2" class="tb" style="transform-origin:590px 330px">${gl(500)}</g>
   ${R(392,370,22,100,'#6a6a78','#2a2a30',3)}<g id="bxa" class="tb" style="transform-origin:403px 392px">${R(403,385,196,14,'#fff','#5a1818',2)}${[0,1,2,3].map(k=>R(423+k*44,385,22,14,'#c0303a')).join('')}</g>
   <g class="tb pl">${sPl(n,300)}</g>`;
}
function tuerHuette(n){
let b='';for(let k=1;k<6;k++)b+=`M${410+k*30} 190V470`;
return`${P('M350 180L500 96L650 180Z','#6a3a1c',dk,5)}${R(386,170,228,300,'#5a3418',dk,4)}${aussicht('#9ad8f8')}${P('M410 400Q480 380 590 396V470H410Z','#7ac05a')}${C(440,220,14,'#fff6a0')}
   <g id="bxh" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,'#a0683a',dk,4)}${L(b,'#6a4020',3)}${L('M420 236H580M420 424H580M424 424L576 236','#6a4020',12)}${P('M500 228Q488 212 478 224Q470 236 500 256Q530 236 522 224Q512 212 500 228Z',dk)}${C(570,334,9,'#3a3a40')}</g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuerEis(n){
const pl=x=>R(x,190,90,280,'rgba(210,242,255,.94)',ed,4)+L(`M${x+20} 210L${x+50} 280L${x+30} 340M${x+60} 380L${x+40} 440`,'#7ab8e0',3)+L(`M${x+12} 200V250`,'#fff',5);
return`${P('M354 470V240Q354 132 500 132Q646 132 646 240V470Z',eis,ed,5)}${L('M372 240Q372 152 500 152Q628 152 628 240','#fff',5)}${R(410,190,180,280,'#14406a')}${E(500,330,80,120,'#2a6aa0')}${E(500,340,50,80,'#4a9ad0')}${E(500,350,24,40,'#9ae0ff')}${C(500,340,140,'url(#licht)')}
   <g id="bxe1" class="tb" style="transform-origin:410px 330px">${pl(410)}</g>
   <g id="bxe2" class="tb" style="transform-origin:590px 330px">${pl(500)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerKamin(n){
let s='';for(let k=0;k<7;k++)s+=`M462 ${200+k*40}H538`;
return`${P('M340 470L352 300L380 180L440 140L560 136L620 190L650 320L660 470Z','#6a6660',fd,5)}${P('M430 470V200L470 168H530L570 200V470Z','#24221e')}${E(500,180,40,14,'#ffe8a0')}${C(500,190,120,'url(#licht)')}${L('M462 180V470M538 180V470','#a0703e',6)}${L(s,'#a0703e',5)}${C(500,126,18,'#c8ccd4','#3a3a40',4)}${L('M500 126V200','#e8a030',4)}
   <g id="bxk" class="tb">${P('M408 470L400 260L430 196H570L600 262L594 470Z','#8a8680',fd,5)}${L('M420 300L480 320L520 300L586 320M416 400L470 380L540 410L590 390','#6a6660',4)}${C(500,214,10,'none','#3a3a40',5)}</g>
   <g class="tb pl">${sPl(n,340)}</g>`;
}
function tuerSchnee(n){
return`${R(410,170,180,300,'#ffc890')}${C(500,270,40,'#fff0a0')}${C(500,270,130,'url(#licht)')}${E(500,330,110,24,'#fff')}${P('M440 470Q490 400 500 330Q510 400 560 470Z','#f4f8ff')}${L('M500 330V256','#5a3a1c',4)}${P('M500 256H530L522 266L530 276H500Z','#e8403a')}${P('M340 470L360 260L410 170L430 470Z',fels,fd,4)}${P('M660 470L640 270L590 160L570 470Z',fels,fd,4)}${P('M360 262L410 170L426 230L392 222Z','#fff')}${P('M640 272L590 160L574 226L612 214Z','#fff')}
   <g id="bxs" class="tb">${P('M404 470V250Q430 200 466 226Q500 180 534 222Q570 196 596 246V470Z','#f6faff','#a8c0d8',4)}${E(450,320,28,10,'#e0ecf8')}${E(550,400,34,10,'#e0ecf8')}${E(480,440,40,10,'#e0ecf8')}</g>
   <g class="tb pl">${sPl(n,350)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'schranke';
const arten={schranke:[tuerStation,'Schranke zur Gondel mit Zahlenschloss'],huettentuer:[tuerHuette,'Hüttentür mit Zahlenschloss'],eistor:[tuerEis,'Eistor zur Eishöhle mit Zahlenschloss'],kamin:[tuerKamin,'Felsplatte vor dem Kamin mit Zahlenschloss'],schneewand:[tuerSchnee,'Schneewand vor dem Gipfelweg mit Zahlenschloss']};
const a=arten[art]||arten.schranke;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
SZENARIEN.bergexpedition={
name:"Die Bergexpedition",
symbole:["bxberg","bxblume","bxsonne","bxschnee","bxfahne"],
symbolNamen:["Berg","Edelweiß","Sonne","Schneeflocke","Fahne"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="92" cy="26" r="12" fill="#f6c84a"/><path d="M4 84L44 22L62 48L78 30L116 84Z" fill="#6a88b0" stroke="#2a3a5a" stroke-width="3"/><path d="M44 22L34 38L44 34L52 40Z" fill="#fff"/><path d="M44 22V4" stroke="#3a3a40" stroke-width="3"/><path d="M44 4H62L56 10L62 16H44Z" fill="#e8403a"/><path d="M4 84Q40 70 60 78T116 74V84Z" fill="#7ac05a"/></svg>`,
texte:{
einleitung:"Ihr startet zu einer großen Bergexpedition! Mit der Seilbahn geht es hinauf zur Alm, über den Gletscher, die Steilwand hoch und bis zum Gipfel. Die Bergführerin hat auf dem Weg Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, steht am Ende auf dem Gipfel und sieht über das Wolkenmeer. Schafft ihr es?",
startKnopf:"Losgehen",
hinweisGeber:"Die Bergführerin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Bergführerin schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Weg bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Es wird Abend!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und den Gipfel trotzdem noch erreichen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst und den Gipfel erreicht. Die Bergführerin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du startest zu einer großen Bergexpedition! Mit der Seilbahn geht es hinauf zur Alm, über den Gletscher, die Steilwand hoch und bis zum Gipfel. Die Bergführerin hat auf dem Weg Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, steht am Ende auf dem Gipfel und sieht über das Wolkenmeer. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Bergführerin schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Weg bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und den Gipfel trotzdem noch erreichen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst und den Gipfel erreicht. Die Bergführerin ist stolz auf dich!"
},
einfach:{
name:"Die Bergexpedition",
symbolNamen:["Berg","Edelweiß","Sonne","Schneeflocke","Fahne"],
texte:{
einleitung:"Ihr wandert auf einen hohen Berg. Zuerst fahrt ihr mit der Seilbahn. Dann geht es zur Alm, über das Eis und die Felswand hoch. Die Bergführerin hat Rätsel versteckt. Jeder Weg hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Oben auf dem Gipfel ist das Ziel. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss am Weg",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Weg bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Es wird Abend!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Ihr steht auf dem Gipfel. Die Bergführerin ist stolz auf euch!"
},
texteDu:{
einleitung:"Du wanderst auf einen hohen Berg. Zuerst fährst du mit der Seilbahn. Dann geht es zur Alm, über das Eis und die Felswand hoch. Die Bergführerin hat Rätsel versteckt. Jeder Weg hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Oben auf dem Gipfel ist das Ziel. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Der Weg bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Du stehst auf dem Gipfel. Die Bergführerin ist stolz auf dich!"
},
raeume:[
{titel:"Die Talstation",intro:"Ihr steht unten im Tal. Hier fährt die Seilbahn ab. Eine Schranke ist zu. Findet die Zahlen!",introDu:"Du stehst unten im Tal. Hier fährt die Seilbahn ab. Eine Schranke ist zu. Finde die Zahlen!",
objekte:[{name:"Fahr-Plan",fund:"Am Plan klebt:"},{name:"Stations-Uhr",fund:"An der Uhr klebt:"},{name:"Fahrkarten-Automat",fund:"Im Automaten liegt:"},{name:"Ruck-Sack",fund:"Im Rucksack liegt:"},{name:"Picknick-Korb",fund:"Im Korb liegt:"}],
infoObjekte:[{name:"Wander-Karte",fund:"An der Karte klebt:"},{name:"Weg-Weiser",fund:"Am Schild klebt:"},{name:"Blumen-Kasten",fund:"Bei den Blumen liegt:"}]},
{titel:"Die Almhütte",intro:"Ihr seid in einer Hütte aus Holz. Hier leben Kühe und Ziegen. Es riecht nach Käse. Die Tür ist zu.",introDu:"Du bist in einer Hütte aus Holz. Hier leben Kühe und Ziegen. Es riecht nach Käse. Die Tür ist zu.",
objekte:[{name:"Glocken-Brett",fund:"Am Brett klebt:"},{name:"Käse-Regal",fund:"Im Regal liegt:"},{name:"Melk-Hocker",fund:"Am Hocker klebt:"},{name:"Butter-Fass",fund:"Am Fass klebt:"},{name:"Milch-Kanne",fund:"An der Kanne klebt:"}],
infoObjekte:[{name:"Kräuter-Brett",fund:"Am Brett liegt:"},{name:"Kachel-Ofen",fund:"Am Ofen klebt:"},{name:"Heu mit Ziege",fund:"Im Heu liegt:"}]},
{titel:"Der Gletscher",intro:"Hier ist alles aus Eis. Es ist kalt und blau. Ein Tor aus Eis ist zu.",
objekte:[{name:"Eis-Zapfen",fund:"Am Eis klebt:"},{name:"Eis-Stern",fund:"Am Stern klebt:"},{name:"Schlitten",fund:"Auf dem Schlitten liegt:"},{name:"Berg-Schuh",fund:"Im Schuh liegt:"},{name:"Mess-Stange",fund:"An der Stange klebt:"}],
infoObjekte:[{name:"Eis-Tafel",fund:"An der Tafel klebt:"},{name:"Eis-Würfel",fund:"Im Eis liegt:"},{name:"Schnee-Berg",fund:"Im Schnee liegt:"}]},
{titel:"Die Steilwand",intro:"Vor euch ist eine hohe Felswand. Hier hängen Seile. Eine Felsplatte versperrt den Weg.",introDu:"Vor dir ist eine hohe Felswand. Hier hängen Seile. Eine Felsplatte versperrt den Weg.",
objekte:[{name:"Kletter-Haken",fund:"Am Haken hängt:"},{name:"Seil-Rolle",fund:"Am Seil hängt:"},{name:"Kletter-Helm",fund:"Im Helm liegt:"},{name:"Seil-Kiste",fund:"In der Kiste liegt:"},{name:"Stein-Bock",fund:"Beim Steinbock liegt:"}],
infoObjekte:[{name:"Stein-Tafel",fund:"An der Tafel klebt:"},{name:"Kristall-Stein",fund:"Am Stein klebt:"},{name:"Wasser-Quelle",fund:"An der Quelle liegt:"}]},
{titel:"Der Gipfel",intro:"Ihr seid fast oben! Die Sonne geht auf. Unter euch sind Wolken. Öffnet den Weg durch den Schnee!",introDu:"Du bist fast oben! Die Sonne geht auf. Unter dir sind Wolken. Öffne den Weg durch den Schnee!",
objekte:[{name:"Gipfel-Buch",fund:"Im Buch liegt:"},{name:"Adler",fund:"Beim Adler klebt:"},{name:"Fern-Glas",fund:"Am Fernglas klebt:"},{name:"Stein-Turm",fund:"Im Stein-Turm liegt:"},{name:"Murmel-Tier",fund:"Beim Murmeltier liegt:"}],
infoObjekte:[{name:"Aussichts-Tafel",fund:"An der Tafel klebt:"},{name:"Wetter-Mast",fund:"Am Mast klebt:"},{name:"Edelweiß",fund:"Bei den Blumen liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Talstation",
intro:"Die Morgensonne scheint auf die Sommerwiese im Tal. Bienen summen über den Blumen, und hoch oben glitzern die verschneiten Gipfel. An der Seilbahnstation ist die Schranke zur Gondel noch zu. Findet die Ziffern, um sie zu öffnen!",
introDu:"Die Morgensonne scheint auf die Sommerwiese im Tal. Bienen summen über den Blumen, und hoch oben glitzern die verschneiten Gipfel. An der Seilbahnstation ist die Schranke zur Gondel noch zu. Finde die Ziffern, um sie zu öffnen!",
tuerX:1250,tuerArt:"schranke",
hintergrund:()=>`${defs('#8ad060','#4a9a3a','#fff4b0')}${R(0,0,1600,470,'url(#bxH)')}${C(180,90,40,'#fff6b0')}${C(180,90,140,'url(#licht)')}${wolke(500,80,1,'#fff')}${wolke(950,50,.8,'#fff')}${berg(200,120,700,470,'#7a90b8','#fff')}${berg(650,60,800,470,'#6a80a8','#fff')}${berg(1150,140,700,470,'#8aa0c0','#fff')}${P('M0 380Q300 330 700 370T1600 350V470H0Z','#6ab04a')}${[60,140,330,420,560,820,900,1500,1560].map((x,k)=>tanne(x,420+k%3*14,120+k%2*40,'#2a6a3a')).join('')}${L('M0 40L1250 150','#3a3a40',4)}${L('M520 98V130','#3a3a40',3)}${R(492,130,56,44,'#e8403a','#5a1818',3)}${R(500,138,40,16,'#bfe4fa')}${R(1040,110,420,360,'#d8d0c0','#5a5048',4)}${P('M1020 116L1250 40L1480 116Z','#5a5a68','#2a2a30',4)}${R(1060,200,30,70,'#bfe4fa','#5a5048',3)}${R(1410,200,30,70,'#bfe4fa','#5a5048',3)}${L('M0 440H1040','#a0703e',5)}${[...Array(14)].map((_,k)=>R(k*75+20,420,8,50,'#a0703e')).join('')}${boden(0)}`,
objekte:[
{name:"Fahrplan",x:250,y:240,wand:true,by:-75,zeichne:fahrplan,fund:"Am Fahrplan klebt:"},
{name:"Stationsuhr",x:900,y:230,wand:true,by:-100,zeichne:suhr,fund:"An der Uhr klebt:"},
{name:"Fahrkartenautomat",x:150,boden:700,fuss:4,by:-180,zeichne:automat,fund:"Im Ausgabefach liegt:"},
{name:"Wanderrucksack",x:450,boden:730,fuss:4,by:-135,zeichne:rucksack,fund:"Im Rucksack liegt:"},
{name:"Picknickkorb",x:750,boden:650,fuss:4,by:-110,zeichne:picknick,fund:"Im Picknickkorb liegt:"}
],
infoObjekte:[{name:"Wanderkarte",x:600,y:250,wand:true,by:-100,zeichne:bergkarte,fund:"An der Wanderkarte klebt:"},{name:"Wegweiser",x:1000,boden:610,fuss:4,by:-220,zeichne:wegweiser,fund:"Am Wegweiser klebt:"},{name:"Blumenkasten",x:1450,boden:740,fuss:4,by:-115,zeichne:kuebel,fund:"Zwischen den Blumen liegt:"}]},
{titel:"Die Almhütte",
intro:"In der gemütlichen Almhütte knistert der Ofen. Es riecht nach Heu und frischem Käse, und draußen läuten die Kuhglocken. Die schwere Hüttentür ist verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"In der gemütlichen Almhütte knistert der Ofen. Es riecht nach Heu und frischem Käse, und draußen läuten die Kuhglocken. Die schwere Hüttentür ist verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:450,tuerArt:"huettentuer",
hintergrund:()=>`${defs('#a0703a','#5a3418','#ffd890')}${R(0,0,1600,470,'#8a5a32')}${[...Array(20)].map((_,k)=>L(`M0 ${k*24+12}H1600`,'rgba(40,20,5,.35)',3)).join('')}${[...Array(9)].map((_,k)=>R(k*200-10,0,26,470,'#5a3418',dk,2)).join('')}${R(0,0,1600,30,'#4a2a10')}${[[60,140],[650,150]].map(([x,y])=>R(x,y,150,120,'#9ad8f8','#4a2a10',8)+berg(x+60,y+30,140,y+120,'#8aa0c0','#fff')+P(`M${x} ${y+100}Q${x+75} ${y+80} ${x+150} ${y+96}V${y+120}H${x}Z`,'#7ac05a')+L(`M${x+75} ${y}V${y+120}M${x} ${y+60}H${x+150}`,'#4a2a10',6)+P(`M${x-10} ${y-6}H${x+160}L${x+150} ${y+24}H${x}Z`,'#c0303a')).join('')}${C(1000,60,120,'url(#licht)')}${L('M1000 0V40','#3a2410',3)}${P('M980 40H1020L1030 70H970Z','#f2c14e','#8a6a10',2)}${R(0,440,1600,30,'#4a2a10')}${boden(1)}`,
objekte:[
{name:"Glockenbrett",x:900,y:230,wand:true,by:-75,zeichne:glockenbrett,fund:"An der Kuhglocke klebt:"},
{name:"Käseregal",x:1200,y:240,wand:true,by:-80,zeichne:kaeseregal,fund:"Zwischen den Käselaiben liegt:"},
{name:"Melkschemel",x:150,boden:740,fuss:4,by:-75,zeichne:schemel,fund:"Unter dem Schemel klebt:"},
{name:"Butterfass",x:750,boden:700,fuss:4,by:-185,zeichne:butterfass,fund:"Am Butterfass klebt:"},
{name:"Milchkanne",x:1050,boden:640,fuss:4,by:-130,zeichne:kanne,fund:"An der Milchkanne klebt:"}
],
infoObjekte:[{name:"Kräutertafel",x:1450,y:240,wand:true,by:-80,zeichne:kraeuter,fund:"An der Kräutertafel klebt:"},{name:"Kachelofen",x:650,boden:600,fuss:4,by:-180,zeichne:ofen,fund:"Am Kachelofen klebt:"},{name:"Heuhaufen mit Zicklein",x:1350,boden:720,fuss:4,by:-125,zeichne:heu,fund:"Im Heu liegt:"}]},
{titel:"Der Gletscher",
intro:"Blaues Licht schimmert durch das uralte Eis. Der Gletscher knackt leise, und in den Spalten glitzert es wie Glas. Ein Tor aus Eis führt in eine Eishöhle. Findet die Ziffern, um es zu öffnen!",
introDu:"Blaues Licht schimmert durch das uralte Eis. Der Gletscher knackt leise, und in den Spalten glitzert es wie Glas. Ein Tor aus Eis führt in eine Eishöhle. Finde die Ziffern, um es zu öffnen!",
tuerX:800,tuerArt:"eistor",
hintergrund:()=>`${defs('#eef8ff','#9ac8e8','#9ae0ff')}<linearGradient id="bxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3a6a"/><stop offset="1" stop-color="#8ac8f0"/></linearGradient>${R(0,0,1600,470,'url(#bxG)')}${[[100,40],[400,80],[900,30],[1300,60],[1500,30]].map(([x,y])=>C(x,y,2,'#fff')).join('')}${berg(300,60,800,470,'#9ac0e0','#fff')}${berg(1300,80,900,470,'#8ab0d8','#fff')}${P('M0 200L120 150L260 210L420 160L560 230L700 170L900 160L1080 220L1240 150L1400 210L1600 170V470H0Z',eis,ed,4)}${L('M60 260L120 380M300 240L280 400M1100 250L1140 420M1380 240L1360 380M1500 260L1540 400','#7ab8e0',4)}${P('M0 330L200 300L400 340L560 310V470H0Z','#a8d8f0',ed,3)}${P('M1040 320L1250 290L1600 330V470H1040Z','#a8d8f0',ed,3)}${C(400,300,220,'url(#licht)')}${C(1250,300,220,'url(#licht)')}${boden(2)}${P('M200 600L260 590L320 610L420 596','none','#2a6aa0',8)}`,
objekte:[
{name:"Eiszapfen",x:250,y:220,wand:true,by:-80,zeichne:zapfen,fund:"Am Eiszapfen klebt:"},
{name:"Eiskristall",x:1100,y:240,wand:true,by:-90,zeichne:kristall,fund:"Im Eiskristall steckt:"},
{name:"Schlitten",x:150,boden:720,fuss:4,by:-95,zeichne:schlitten,fund:"Auf dem Schlitten liegt:"},
{name:"Bergschuh mit Steigeisen",x:500,boden:650,fuss:4,by:-100,zeichne:eisen,fund:"Im Bergschuh liegt:"},
{name:"Messstange",x:1300,boden:700,fuss:4,by:-240,zeichne:messstab,fund:"An der Messstange klebt:"}
],
infoObjekte:[{name:"Gletschertafel",x:1450,y:250,wand:true,by:-78,zeichne:gtafel,fund:"An der Gletschertafel klebt:"},{name:"Eisblock",x:1050,boden:600,fuss:4,by:-120,zeichne:eisblock,fund:"Im Eisblock steckt:"},{name:"Schneehaufen",x:650,boden:740,fuss:4,by:-135,zeichne:schneehaufen,fund:"Im Schnee liegt:"}]},
{titel:"Die Steilwand",
intro:"Die graue Felswand ragt steil in den Himmel. Bunte Kletterseile hängen an festen Haken, und die Nachmittagssonne wärmt den Stein. Eine schwere Felsplatte versperrt den Kamin nach oben. Findet die Ziffern, um sie hochzuziehen!",
introDu:"Die graue Felswand ragt steil in den Himmel. Bunte Kletterseile hängen an festen Haken, und die Nachmittagssonne wärmt den Stein. Eine schwere Felsplatte versperrt den Kamin nach oben. Finde die Ziffern, um sie hochzuziehen!",
tuerX:1350,tuerArt:"kamin",
hintergrund:()=>`${defs('#a8a090','#5a5248','#ffd090')}<linearGradient id="bxS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a860"/><stop offset="1" stop-color="#ffe0b0"/></linearGradient>${R(0,0,1600,470,'url(#bxS)')}${C(140,80,36,'#fff0b0')}${P('M0 470V260L80 200L150 120L230 60L330 20L330 0H1600V470Z','#7a746c',fd,5)}${[...Array(9)].map((_,k)=>L(`M${280+k*30} ${60+k*48}Q900 ${30+k*50} 1600 ${50+k*50}`,'rgba(40,36,30,.3)',4)).join('')}${[[420,130],[760,90],[1120,140],[600,330],[980,300]].map(([x,y])=>P(`M${x-60} ${y}L${x+60} ${y-8}L${x+50} ${y+14}L${x-50} ${y+16}Z`,'#9a948a',fd,3)).join('')}${[[500,'#e8403a'],[830,'#2e6ac8'],[1180,'#7ad06a']].map(([x,c])=>L(`M${x} 0Q${x+20} 200 ${x-10} 460`,c,5)+C(x,40,6,'#c8ccd4','#3a3a40',2)+C(x+12,200,6,'#c8ccd4','#3a3a40',2)).join('')}${C(900,200,500,'url(#licht)')}${boden(3)}`,
objekte:[
{name:"Kletterhaken",x:300,y:250,wand:true,by:-80,zeichne:haken,fund:"Am Karabiner hängt:"},
{name:"Seilrolle",x:1000,y:230,wand:true,by:-95,zeichne:seilrolle,fund:"Am Seil hängt:"},
{name:"Kletterhelm",x:200,boden:720,fuss:4,by:-105,zeichne:helm,fund:"Im Helm liegt:"},
{name:"Materialkiste",x:700,boden:650,fuss:4,by:-120,zeichne:kiste,fund:"In der Kiste liegt:"},
{name:"Steinbock",x:1050,boden:600,fuss:4,by:-170,zeichne:steinbock,fund:"Neben dem Steinbock liegt:"}
],
infoObjekte:[{name:"Gesteinstafel",x:650,y:250,wand:true,by:-78,zeichne:gestein,fund:"An der Gesteinstafel klebt:"},{name:"Bergkristall",x:450,boden:740,fuss:4,by:-120,zeichne:kristallstein,fund:"Am Bergkristall klebt:"},{name:"Bergquelle",x:1500,boden:740,fuss:4,by:-135,zeichne:quelle,fund:"An der Quelle liegt:"}]},
{titel:"Der Gipfel",
intro:"Ihr seid fast am Ziel! Die Sonne geht auf und färbt den Himmel rosa und gold. Unter euch liegt ein weißes Wolkenmeer. Nur noch eine Schneewand trennt euch vom Gipfel. Findet die Ziffern für das letzte Schloss!",
introDu:"Du bist fast am Ziel! Die Sonne geht auf und färbt den Himmel rosa und gold. Unter dir liegt ein weißes Wolkenmeer. Nur noch eine Schneewand trennt dich vom Gipfel. Finde die Ziffern für das letzte Schloss!",
tuerX:600,tuerArt:"schneewand",
hintergrund:()=>`${defs('#f6f8fc','#c8d0e0','#ffd0a0')}<linearGradient id="bxA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a9a"/><stop offset=".5" stop-color="#e88aa0"/><stop offset="1" stop-color="#ffd890"/></linearGradient>${R(0,0,1600,470,'url(#bxA)')}${[[80,40],[300,70],[1300,50],[1500,90]].map(([x,y])=>C(x,y,2.5,'#fff')).join('')}${C(1150,330,70,'#fff0a0')}${C(1150,330,300,'url(#licht)')}${berg(250,200,500,400,'#8a7aa8','#fff')}${berg(1450,230,400,400,'#7a6a98','#fff')}${berg(900,260,300,400,'#9a8ab8','#fff')}${[...Array(18)].map((_,k)=>E(k*95+20,390+(k%3)*18,90,30,k%2?'#fff':'#fbeef4')).join('')}${R(0,420,1600,50,'#fff4f6')}${boden(4)}`,
objekte:[
{name:"Gipfelbuch-Kasten",x:200,y:250,wand:true,by:-75,zeichne:gbuch,fund:"Im Gipfelbuch liegt:"},
{name:"Steinadler",x:1000,y:200,wand:true,by:-50,zeichne:adler,fund:"In den Federn des Adlers steckt:"},
{name:"Aussichtsfernrohr",x:950,boden:700,fuss:4,by:-170,zeichne:fernglas,fund:"Am Fernrohr klebt:"},
{name:"Steinmännchen",x:1250,boden:650,fuss:4,by:-120,zeichne:steinmann,fund:"Zwischen den Steinen liegt:"},
{name:"Murmeltier",x:150,boden:740,fuss:4,by:-135,zeichne:murmel,fund:"Neben dem Murmeltier liegt:"}
],
infoObjekte:[{name:"Panoramatafel",x:1350,y:250,wand:true,by:-60,zeichne:panorama,fund:"An der Panoramatafel klebt:"},{name:"Wetterstation",x:1450,boden:600,fuss:4,by:-240,zeichne:wetter,fund:"An der Wetterstation klebt:"},{name:"Edelweiß-Polster",x:330,boden:640,fuss:4,by:-105,zeichne:edelweiss,fund:"Bei den Edelweißblüten liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="bxE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a9a"/><stop offset=".5" stop-color="#f08aa0"/><stop offset="1" stop-color="#ffd870"/></linearGradient><radialGradient id="bxL"><stop offset="0" stop-color="#fff6c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></radialGradient></defs>
   <rect width="1000" height="600" fill="url(#bxE)"/>${[[90,50],[260,90],[760,60],[920,110]].map(([x,y])=>C(x,y,3,'#fff6c8')).join('')}${C(500,330,260,'url(#bxL)')}${C(500,330,70,'#fff0a0')}${L('M500 200V150M410 240L370 210M590 240L630 210M380 320H320M620 320H680','#fff6c0',6)}
   ${berg(140,220,360,400,'#8a7aa8','#fff')}${berg(860,240,320,400,'#7a6a98','#fff')}${[...Array(12)].map((_,k)=>E(k*90+10,390+(k%3)*16,90,30,k%2?'#fff':'#fbeef4')).join('')}${R(0,420,1000,40,'#fff4f6')}
   ${P('M120 600L260 470L380 420L470 360L540 380L640 440L800 500L900 600Z','#7a746a',fd,5)}${P('M330 440L470 360L540 380L600 420L500 410L420 430Z','#fff')}
   ${L('M500 372V240','#5a3a1c',6)}${P('M503 244H600L580 268L600 292H503Z','#e8403a','#7a1a10',3)}${U('bxberg',530,250,36,'#fff')}
   <g transform="translate(740 470)">${E(0,-30,30,16,'#a07a50','#4a3020',3)}${L('M-18 -18V4M-6 -18V4M10 -18V4M22 -18V4','#6a4a30',5)}${P('M22 -40L34 -60L44 -54L36 -36Z','#a07a50','#4a3020',3)}${L('M36 -58Q26 -84 6 -82M42 -56Q38 -82 22 -86','#6a5a48',5)}</g>
   <g transform="translate(300 520)">${E(0,-26,16,26,'#b08a5a','#5a3a1c',3)}${C(0,-58,12,'#b08a5a','#5a3a1c',3)}${C(-4,-60,2,'#222')}${C(4,-60,2,'#222')}</g>
   ${U('bxblume',380,520,40,'#f4f6f0')}${U('bxblume',430,540,30,'#f4f6f0')}${U('bxblume',600,530,34,'#f4f6f0')}${L('M120 160q14 -10 28 0q14 -10 28 0M800 140q12 -8 24 0q12 -8 24 0','#3a2a4a',3)}`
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
   DIE BERGEXPEDITION in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei bergexpedition-raum<n>.js, die sich in RAEUME3D.bergexpedition[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Kindgerecht: keine Waffen (kein Eispickel), kein Fleisch, keine Flammen außer dem Ofenfeuer als Leuchten, kein Gipfelkreuz, keine religiösen Zeichen.
   =================================================================== */
RAEUME3D.bergexpedition = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Bienenstock','Am Bienenstock klebt:','Bienen-Haus','Am Bienen-Haus klebt:'],['Postkartenständer','Am Postkartenständer steckt:','Karten-Ständer','Am Ständer steckt:']],
  [['Brennholzstapel','Am Brennholzstapel klemmt:','Holz-Stapel','Am Holz-Stapel klemmt:'],['Schaukelstuhl','Am Schaukelstuhl hängt:','Schaukel-Stuhl','Am Stuhl hängt:']],
  [['Leiterbrücke über der Spalte','An der Leiterbrücke hängt:','Leiter-Brücke','An der Leiter hängt:'],['Forschungszelt','Am Forschungszelt hängt:','Zelt','Am Zelt hängt:']],
  [['Erste-Hilfe-Kasten der Bergwacht','Am Erste-Hilfe-Kasten klebt:','Hilfe-Kasten','Am Kasten klebt:'],['Vogelnest in der Felsnische','Am Vogelnest liegt:','Vogel-Nest','Am Nest liegt:']],
  [['Gipfelbank','An der Gipfelbank klebt:','Rast-Bank','An der Bank klebt:'],['Kamera auf dem Stativ','An der Kamera klebt:','Foto-Kamera','An der Kamera klebt:']]
];
const SZ3=SZENARIEN.bergexpedition;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const BX = (function(){
const HOLZ=0xa8743a, HOLZ2=0x7a5028, HOLZ3=0x4a2a10, HELLHOLZ=0xd8aa70, LAUB=0x4f9a38, LAUB2=0x72b844, LAUB3=0x367830, TANNE=0x2f6a3a, TANNE2=0x3f8248, RINDE=0x6e4a2a, STEIN=0xa8a296, STEIN2=0x7e786c, MOOS=0x6a9a34, MOOS2=0x8cba48,
  ROT=0xd83a2a, GRUEN=0x3a9a4a, DUNKELGRUEN=0x1f5a30, BLAU=0x1a5ab0, HELLBLAU=0x6aa8e0, DUNKELBLAU=0x16325e, GELB=0xf2c14e, NEON=0xd8f030, ORANGE=0xf28a1a, BRAUN=0xb8742a, PAPPE=0xc8945a, CREME=0xf4ecd6, WEISS=0xfaf8f2, SCHWARZ=0x1c1814, GOLD=0xe8b830, METALL=0xc8ccd4, METALL2=0x6a7078, DUNKEL=0x3a3a40;
const HAUT=0xf0c098, HAUT2=0xd89868;
/* weitere Farben */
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


/* ===================== Berg-Bausteine ===================== */
const FELS=0x8a857e, FELS2=0x6a655e, FELS3=0xaaa59c, SCHNEE=0xf6f9fc, SCHNEE2=0xdce8f4, EIS=0x9fd4f0, EIS2=0x5aa8d8, EIS3=0xd8f0fc,
  ALM=0x6aa840, ALM2=0x8cc050, HEU=0xd8b860, HEU2=0xb89840, KAESE=0xf2cc5a, KUHBRAUN=0x8a5a3a, JACKE=0xd8402a, JACKE2=0x2a7ad0, JACKE3=0xf2a21a, GONDELROT=0xd83a2a, LODEN=0x4a6a3a;
/* kantiges Material (Fels, Eis): MeshLambertMaterial kennt in three r128 kein flatShading, deshalb Phong ohne Glanz. opt wie bei mat() */
const KANTIG={};
function kantig(c,opt){ const k=c+JSON.stringify(opt||''); return KANTIG[k] || (KANTIG[k]=new THREE.MeshPhongMaterial(Object.assign({color:c,flatShading:true,shininess:0,specular:0x000000},opt||{}))); }
/* Felswand mit Schichten und Rissen. grund = [r,g,b] */
function felsBild(grund){
  const G=grund||[138,133,126];
  return bild(512,512,(g)=>{ g.fillStyle='rgb('+G[0]+','+G[1]+','+G[2]+')'; g.fillRect(0,0,512,512);
    for(let i=0;i<60;i++){ const v=Math.floor(zufall()*40)-20; g.fillStyle='rgba('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+',.85)'; const x=zufall()*512, y=zufall()*512, w=40+zufall()*140, h=14+zufall()*40;
      g.beginPath(); g.moveTo(x,y); g.lineTo(x+w*.6,y-h*.4); g.lineTo(x+w,y+h*.2); g.lineTo(x+w*.4,y+h); g.closePath(); g.fill(); }
    g.strokeStyle='rgba(40,36,32,.45)'; g.lineWidth=2; for(let i=0;i<26;i++){ let x=zufall()*512, y=zufall()*512; g.beginPath(); g.moveTo(x,y); for(let j=0;j<4;j++){ x+=(zufall()-.5)*50; y+=10+zufall()*30; g.lineTo(x,y); } g.stroke(); }
    g.strokeStyle='rgba(255,250,240,.18)'; g.lineWidth=3; for(let i=0;i<9;i++){ const y=i*57+zufall()*20; g.beginPath(); g.moveTo(0,y); for(let x=0;x<=512;x+=32) g.lineTo(x,y+Math.sin(x/60+i)*6); g.stroke(); } });
}
/* blaues Gletschereis mit hellen Adern und Rissen */
function eisBild(){
  return bild(512,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#bfe6fa'); v.addColorStop(1,'#7cc0e8'); g.fillStyle=v; g.fillRect(0,0,512,512);
    for(let i=0;i<40;i++){ g.fillStyle=i%2?'rgba(255,255,255,.22)':'rgba(40,120,190,.16)'; g.beginPath(); g.ellipse(zufall()*512,zufall()*512,30+zufall()*90,8+zufall()*20,(zufall()-.5)*.6,0,7); g.fill(); }
    g.strokeStyle='rgba(30,90,160,.4)'; g.lineWidth=2; for(let i=0;i<18;i++){ let x=zufall()*512, y=zufall()*512; g.beginPath(); g.moveTo(x,y); for(let j=0;j<3;j++){ x+=(zufall()-.5)*70; y+=(zufall()-.5)*70; g.lineTo(x,y); } g.stroke(); }
    g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=1; for(let i=0;i<30;i++){ const x=zufall()*512, y=zufall()*512; g.beginPath(); g.moveTo(x,y); g.lineTo(x+20+zufall()*30,y+(zufall()-.5)*10); g.stroke(); } });
}
/* Schneeboden mit leichtem Glitzern und blauen Schatten */
function schneeBild(){
  return kornBild('#eef4fa',['rgba(255,255,255,.9)','rgba(170,200,230,.35)','rgba(200,220,240,.5)','rgba(255,255,255,.6)']);
}
/* Himmelskuppel mit Verlauf (Kamera sieht im Raum nur 120 weit: alles in der Ferne innerhalb von etwa 90 halten). farben = [[anteil,'#farbe'],…] von oben nach unten; sonne = [x,y,z,gr] oder null; wolken = Liste [x,y,z,gr] */
function himmel(k,sc,opt){
  opt=opt||{}; const F=opt.farben||[[0,'#2f7fe0'],[.3,'#5aa8ee'],[.46,'#bfe2fa'],[.5,'#eaf6ff'],[1,'#d4e8f6']];
  const t=bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); F.forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(opt.r||92,28,18),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,depthWrite:false,fog:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  if(opt.sonne!==null){ const s=opt.sonne||[-30,40,-70,24]; schein(sc,opt.sonnenFarbe||'rgba(255,248,200,.95)',s[0],s[1],s[2],s[3]); }
  const W=[]; (opt.wolken||[[-30,34,-72,1],[22,40,-76,.9],[52,30,-56,.8],[-58,32,-44,1.1],[4,44,-82,.7]]).forEach((e,i)=>{ const w=gruppe(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*3);
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(opt.wolkenFarbe||0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w); w.userData.lebendig=true; W.push([w,e[0]]); });
  if(W.length) k.anim.push(t=>W.forEach((w,i)=>{ w[0].position.x=w[1]+Math.sin(t*.02+i)*6; }));
  return kuppel;
}
/* Bergkette als Hintergrund rund um den Raum (Felsgipfel mit Schneekappen). opt: { r1, r2 (Abstand, Standard 58 bis 84; höchstens etwa 90), n, h1, h2 (Höhe), vorn (true: auch vorn), farbe, schnee (0..1: Anteil der Kappe), tal (y des Fußes), ausser(x,z) → false lässt Stellen frei } */
function bergkette(k,sc,opt){
  opt=opt||{}; const n=opt.n||22, r1=opt.r1||58, r2=opt.r2||84, h1=opt.h1||26, h2=opt.h2||58, y0=opt.tal===undefined?-2:opt.tal, g=gruppe(sc,0,0,0);
  const geo=new THREE.ConeGeometry(1,1,6,1), Fm=kantig(opt.farbe||FELS2), Sm=kantig(SCHNEE), F2=kantig(FELS);
  for(let i=0;i<n;i++){ const a=(opt.vorn?0:-.08*Math.PI)+(i+zufall()*.6)/n*(opt.vorn?2*Math.PI:1.16*Math.PI)+(opt.vorn?0:Math.PI*1.0), r=r1+zufall()*(r2-r1);
    const x=Math.cos(a)*r, z=Math.sin(a)*r; if(opt.ausser && !opt.ausser(x,z)) continue;
    const h=h1+zufall()*(h2-h1), b=h*(.7+zufall()*.4), dreh=zufall()*3;
    const m=new THREE.Mesh(geo,i%3?Fm:F2); m.scale.set(b,h,b*.9); m.position.set(x,y0+h/2,z); m.rotation.y=dreh; g.add(m);
    const q=opt.schnee===undefined?.32:opt.schnee; if(q>0){ const s=new THREE.Mesh(geo,Sm); s.scale.set(b*q*1.04,h*q,b*q*.94); s.position.set(x,y0+h-h*q/2+.05,z); s.rotation.y=dreh; g.add(s); } }
  g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } }); verschmelze(g); return g;
}
/* kantiger Felsbrocken, Fuß bei y=0. schnee: Schneehaube oben */
function fels(par,x,z,r,farbe,schnee,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||zufall()*3; const geo=new THREE.DodecahedronGeometry(1,0);
  const a=new THREE.Mesh(geo,kantig(farbe||FELS)); a.scale.set(r*1.2,r*.75,r); a.position.y=r*.45; a.castShadow=true; a.receiveShadow=true; g.add(a);
  const b=new THREE.Mesh(geo,kantig(FELS2)); b.scale.set(r*.6,r*.45,r*.55); b.position.set(r*.8,r*.22,r*.3); b.rotation.set(.4,.8,.2); b.castShadow=true; g.add(b);
  if(schnee){ const s=new THREE.Mesh(geo,kantig(SCHNEE)); s.scale.set(r*1.05,r*.28,r*.85); s.position.y=r*1.02; g.add(s); }
  verschmelze(g); return g;
}
/* Schneehügel (flache Kuppe), Fuß bei y=0 */
function schneehuegel(par,x,z,r,h){
  const g=gruppe(par,x,0,z); ball(g,r,SCHNEE,0,0,0,1,(h||r*.4)/r,1); ball(g,r*.6,SCHNEE2,r*.5,0,r*.3,1,(h||r*.4)/r*.7,1); return sparsam(g);
}
/* Schneeflocken, die in einem Quader fallen */
function schneefall(k,par,x1,x2,y1,y2,z1,z2,n){
  const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xffffff),n), o=new THREE.Object3D(), L=[];
  for(let i=0;i<n;i++) L.push([x1+zufall()*(x2-x1),zufall()*(y2-y1),z1+zufall()*(z2-z1),.025+zufall()*.035,.4+zufall()*.6,zufall()*7]);
  const setze=t=>{ L.forEach((f,i)=>{ const hh=y2-y1, y=y2-((f[1]+t*f[4])%hh); o.position.set(f[0]+Math.sin(t+f[5])*.15,y,f[2]); o.scale.setScalar(f[3]); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; };
  setze(0); im.frustumCulled=false; par.add(im); if(k&&k.anim) k.anim.push(setze); return im;
}
/* Wolkenmeer: viele flache weiße Kugeln auf Höhe y im Ring um den Raum (innen frei bis r1). farbe: z. B. rosa getönt am Morgen */
function wolkenmeer(k,sc,y,r1,r2,n,farbe){
  const L=[]; for(let i=0;i<n;i++){ const a=zufall()*6.283, r=r1+zufall()*(r2-r1), s=3+zufall()*6; L.push([Math.cos(a)*r,y+zufall()*1.5,Math.sin(a)*r,s,s*.32,s*.8,i%4?(farbe||0xffffff):SCHNEE2]); }
  const im=viele(sc,GEO.sph,L); im.material=basis(0xffffff); im.receiveShadow=false;
  im.userData.lebendig=true; if(k&&k.anim) k.anim.push(t=>{ im.position.x=Math.sin(t*.05)*2; });
  return im;
}
/* Wanderin oder Wanderer mit Rucksack und Mütze. o wie person(): { farbe (Jacke), hose, haar, haut, kappe, rucksack (Farbe), stock (true), winkt, ruhig, phase, gr } */
function wanderer(k,par,x,z,dreh,o){
  o=o||{}; const f=person(k,par,x,z,dreh,Object.assign({ farbe:JACKE2, hose:0x4a4a52 },o));
  const r=gruppe(f.rumpf,0,0,0); const rc=o.rucksack===undefined?JACKE3:o.rucksack;
  box(r,.5,.62,.28,rc,0,1.18,-.32); box(r,.42,.22,.06,rc,0,1.0,-.47); walze(r,.09,.5,0x3a6a3a,0,1.56,-.34).rotation.z=Math.PI/2; [-1,1].forEach(v=>box(r,.06,.6,.05,DUNKEL,v*.17,1.22,-.18));
  verschmelze(r);
  if(o.stock){ const s=gruppe(f.armR,0,0,0); strich(s,[.16,-.6,.05],[.22,-1.5,.2],.025,METALL2); }
  return f;
}
/* die Bergführerin: rote Jacke, Helm, Seil über der Schulter. Rückgabe wie person() */
function bergfuehrerin(k,par,x,z,dreh,o){
  o=o||{}; const f=wanderer(k,par,x,z,dreh,Object.assign({ farbe:JACKE, hose:0x34405a, haar:0x6a3a1a, rucksack:0x2a5a9a, kappe:0xf2c14e },o));
  const s=gruppe(f.rumpf,0,0,0); const ring1=ring(s,.3,.05,0x30a0e0,.05,1.25,0); ring1.rotation.z=.9; ring1.rotation.y=.3; verschmelze(s);
  return f;
}
/* Kuh mit Glocke, Fuß bei y=0, Blick nach +x (dreh). Rückgabe { g, kopf, schwanz } */
function kuh(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const F=o.farbe||KUHBRAUN, r=gruppe(g,0,0,0);
  ball(r,.55,F,0,1.05,0,1.6,.85,.85); ball(r,.3,WEISS,.2,.9,.35,1.4,.9,.5); ball(r,.25,WEISS,-.5,1.15,-.3,1.2,.9,.5);
  [[.6,.25],[.6,-.25],[-.6,.25],[-.6,-.25]].forEach(e=>{ walze(r,.1,.8,F,e[0],.4,e[1]); walze(r,.11,.12,DUNKEL,e[0],.06,e[1]); });
  ball(r,.18,0xf0a0a8,-.35,.62,0,1,.6,1);
  verschmelze(r);
  const kopf=gruppe(g,.95,1.25,0), k2=gruppe(kopf,0,0,0); ball(k2,.3,F,.1,0,0,1.2,.9,.85); ball(k2,.22,0xf0c0b0,.38,-.12,0,.8,.7,1); ball(k2,.12,WEISS,.12,.18,0,1,.5,1.3);
  [-1,1].forEach(v=>{ ball(k2,.045,SCHWARZ,.3,.08,v*.17); ball(k2,.1,F,0,.12,v*.32,.6,.4,1.2); kegel(k2,.045,.22,CREME,.04,.3,v*.18).rotation.z=-v*.2; ball(k2,.03,SCHWARZ,.5,-.12,v*.07); });
  walze(k2,.2,.06,0x6a3a1a,-.1,-.32,0); const gl=rohr(k2,.08,.12,.18,GOLD,-.05,-.48,0,10,true); verschmelze(k2);
  const schwanz=gruppe(g,-.88,1.15,0); strich(schwanz,[0,0,0],[-.08,-.6,0],.035,F); ball(schwanz,.07,DUNKEL,-.08,-.66,0);
  const p=o.phase||0; if(k) k.anim.push(t=>{ kopf.rotation.z=-.25+Math.sin(t*.6+p)*.2; kopf.rotation.y=Math.sin(t*.4+p)*.25; schwanz.rotation.x=Math.sin(t*2.4+p)*.5; });
  return { g, kopf, schwanz };
}
/* Ziege (Zicklein mit gr ~.6), Blick nach +x. o: { gr, farbe, phase, huepft (true) } Rückgabe { g, kopf } */
function ziege(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const F=o.farbe===undefined?0xf2ece0:o.farbe, r=gruppe(g,0,0,0);
  ball(r,.42,F,0,.85,0,1.4,.8,.75); [[.38,.17],[.38,-.17],[-.38,.17],[-.38,-.17]].forEach(e=>{ walze(r,.06,.6,F,e[0],.3,e[1]); walze(r,.065,.08,0x3a2a1a,e[0],.04,e[1]); });
  kegel(r,.06,.18,F,-.58,.98,0).rotation.z=1.2; verschmelze(r);
  const kopf=gruppe(g,.56,1.12,0), k2=gruppe(kopf,0,0,0); ball(k2,.2,F,.08,0,0,1.25,.85,.8); ball(k2,.1,0xe8d0c0,.3,-.06,0);
  [-1,1].forEach(v=>{ ball(k2,.035,SCHWARZ,.18,.06,v*.12); ball(k2,.09,F,-.02,.04,v*.2,.5,.3,1.3); kegel(k2,.035,.2,0xa89878,-.02,.2,v*.07).rotation.z=.5; });
  kegel(k2,.04,.12,0xd8d0c0,.24,-.2,0).rotation.z=Math.PI; verschmelze(k2);
  const p=o.phase||0; if(k) k.anim.push(t=>{ kopf.rotation.z=Math.sin(t*1.1+p)*.25-.1; if(o.huepft) g.position.y=Math.max(0,Math.sin(t*2.2+p))*.18; });
  return { g, kopf };
}
/* Vogel im Flug, kreist um (cx,y,cz) mit Radius r. farbe: Dohle schwarz, Adler braun. gr = Größe. Rückgabe Gruppe */
function flugvogel(k,sc,cx,y,cz,r,o){
  o=o||{}; const F=o.farbe===undefined?0x1c1c22:o.farbe, gr=o.gr||1, g=gruppe(sc,cx+r,y,cz); g.userData.lebendig=true; const s=gruppe(g,0,0,0); s.scale.setScalar(gr);
  ball(s,.16,F,0,0,0,2.2,.8,.9); ball(s,.11,o.kopf===undefined?F:o.kopf,.34,.04,0); kegel(s,.04,.12,o.schnabel||GELB,.46,.03,0).rotation.z=-Math.PI/2; box(s,.26,.03,.2,F,-.38,0,0);
  const fl=[-1,1].map(v=>{ const f=gruppe(s,0,.03,v*.08); box(f,.3,.03,.7,F,0,0,v*.35); box(f,.2,.03,.3,F,-.05,0,v*.82); f.userData.lebendig=true; return f; });
  const sp=o.tempo||.35, ph=o.phase||0;
  k.anim.push(t=>{ const a=t*sp+ph; g.position.set(cx+Math.cos(a)*r,y+Math.sin(a*2)*.6,cz+Math.sin(a)*r); g.rotation.y=-a-Math.PI/2*(sp>0?1:-1); g.rotation.x=sp>0?-.25:.25;
    const w=o.gleiten?Math.sin(t*1.5+ph)*.15:Math.sin(t*9+ph)*.6; fl[0].rotation.x=-w; fl[1].rotation.x=w; });
  return g;
}
/* rote Seilbahn-Gondel mit Fenstern und Bügel, Mitte unten bei (x,y,z). Rückgabe Gruppe */
function gondel(par,x,y,z,farbe){
  const g=gruppe(par,x,y,z), F=farbe||GONDELROT;
  box(g,1.8,1.4,1.5,F,0,.75,0); box(g,1.86,.12,1.56,0x8a1a10,0,.06,0); box(g,1.86,.12,1.56,0x8a1a10,0,1.48,0);
  [-1,1].forEach(v=>{ box(g,1.5,.6,.04,0xa8d8f0,0,1.05,v*.77); box(g,.04,.6,1.2,0xa8d8f0,v*.92,1.05,0); });
  box(g,1.4,.14,1.2,METALL,0,1.6,0); strich(g,[0,1.66,0],[0,2.7,0],.06,METALL2); box(g,.6,.18,.24,METALL2,0,2.75,0); [-1,1].forEach(v=>walze(g,.1,.12,DUNKEL,v*.22,2.86,0).rotation.x=Math.PI/2);
  verschmelze(g); return g;
}
/* Holzzaun von (x1,z1) nach (x2,z2), Fuß bei y=0 (Hindernis selbst setzen) */
function zaun(par,x1,z1,x2,z2,farbe){
  const g=gruppe(par,0,0,0), L=Math.hypot(x2-x1,z2-z1), n=Math.max(1,Math.round(L/1.6)), F=farbe||HOLZ2, w=Math.atan2(z2-z1,x2-x1);
  for(let i=0;i<=n;i++){ const u=i/n; box(g,.14,1.0,.14,F,x1+(x2-x1)*u,.5,z1+(z2-z1)*u); }
  [.45,.85].forEach(y=>{ const b=box(g,L,.1,.06,HOLZ,(x1+x2)/2,y,(z1+z2)/2); b.rotation.y=-w; });
  verschmelze(g); return g;
}
/* Kuhglocke mit Riemen (Deko), Mitte oben bei (x,y,z) */
function kuhglocke(par,x,y,z,gr,riemen){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); box(g,.08,.2,.04,riemen||ROT,0,.05,0); rohr(g,.09,.16,.24,GOLD,0,-.16,0,10,true); ball(g,.04,0x8a6a20,0,-.3,0); return g;
}
/* Edelweiß-Blüte (Deko), Fuß bei y */
function edelweiss(par,x,y,z,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); strich(g,[0,0,0],[0,.18,0],.012,0x8aa080);
  for(let i=0;i<7;i++){ const a=i*.9; ball(g,.05,0xf4f4ee,Math.cos(a)*.07,.19,Math.sin(a)*.07,1.6,.4,.7).rotation.y=-a; } ball(g,.035,0xe8e0a0,0,.21,0); return g;
}

return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, MOOS, MOOS2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2,
  MINT, TUERKIS, ROSA, LILA, HIMMEL, GLAS, ASPHALT, FELS, FELS2, FELS3, SCHNEE, SCHNEE2, EIS, EIS2, EIS3, ALM, ALM2, HEU, HEU2, KAESE, KUHBRAUN, JACKE, JACKE2, JACKE3, GONDELROT, LODEN,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, felsBild, eisBild, schneeBild, kantig, tafel, mauer, huelle, zahlenschloss, viele, sparsam,
  tanne, laubbaum, busch, farn, stein, fels, schneehuegel, wiesenschmuck, vogel, falter, flugvogel, freiluft, himmel, bergkette, schneefall, wolkenmeer,
  mensch, person, kind, wanderer, bergfuehrerin, kuh, ziege, regal, karton, haus, lampe, topfblume, gondel, zaun, kuhglocke, edelweiss };
})();

/* Raum 1: Die Talstation. Sommerwiese im Tal in der Morgensonne, Bienen summen über den Blumen, hoch oben glitzern verschneite Gipfel.
   Hinten rechts die Talstation der Seilbahn (Steinsockel, Holzwände, Schieferdach); aus ihr läuft das Tragseil schräg nach oben hinten
   über eine Stütze zur Bergstation auf dem Gipfel. Zwei rote Gondeln fahren weit oben hin und her. Hinten links ein Holzschuppen mit der Wanderkarte.
   Links Zaun, Tannen und Laubbäume, rechts Zaun und dahinter die Kuhweide, vorn eine niedrige Trockenmauer.
   Leben: Kühe auf der Weide, ein Wanderer und eine Wanderin laufen über die Wiese, die Bergführerin winkt an der Schranke,
   ein Kind rennt mit seinem Hund über die Wiese, eine Familie rastet am Holztisch, Ziegen grasen, ein Bach mit Holzsteg, Bienen am Bienenstock und über den Blumen, Schmetterlinge, ein Adler und Vögel, ziehende Wolken.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Bienenstock) und 10 (Postkartenständer) sind neu.
   Ausgang: die Schranke zur Gondel in der Rückwand der Station bei x = 7; beim Öffnen hebt sich der Schlagbaum, dahinter wartet eine Gondel.
   Zahlenschloss auf einem Pfosten links neben der Schranke. */
RAEUME3D.bergexpedition[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, ORANGE, CREME, WEISS,
  SCHWARZ, GOLD, METALL, METALL2, DUNKEL, ROSA, LILA, FELS, FELS2, SCHNEE, JACKE, JACKE2, JACKE3, GONDELROT } = BX;
const B=36, T=27, HINTEN=-13.5;
const AX=7;                          /* Mitte der Schranke */
const SL=-4.3, SR=16.3;              /* Station links und rechts */
const SF=-13.45;                     /* Vorderseite der Stationswand */
const SH=-18.25, SZ2=-23;            /* First und Rückwand der Station */
const SEIL=[5.6,8.4];                /* x der beiden Tragseile */
const SEILY=z=>4.0+.522*(-19.6-z);   /* Höhe des Seils über z */

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
const flaeche=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,transparent:true})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
function dreieck(par,a,b,c,farbe){
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]],3)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,mat(farbe,{side:THREE.DoubleSide})); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* Abstand eines Punkts zu einem Linienzug */
function wegAbstand(P,x,z){ let d=99; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], dx=b[0]-a[0], dz=b[1]-a[1], l=dx*dx+dz*dz, u=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l)); d=Math.min(d,Math.hypot(x-a[0]-u*dx,z-a[1]-u*dz)); } return d; }
const WEG1=[[1,14],[1.6,9],[3.4,4],[6.8,0],[9.2,-5],[AX,-9],[AX,-12.6]];
const WEG2=[[2.6,2.2],[-2,-1.5],[-6.5,-6.5],[-10,-10],[-11,-12.4]];
const WEG3=[[AX-.4,-10.2],[3,-10.4],[0,-10.9],[-2.2,-10.8]];
/* Bach vorn links (fließt unter der Trockenmauer hinaus), Steg bei STEG */
const BACH=[[-17.6,8.4],[-14,9.4],[-11,10.6],[-8,11.6],[-5.4,12.6],[-4.2,13.5]];
const STEG=[-9.5,11.1];
const amWeg=(x,z)=>wegAbstand(BACH,x,z)<.8||wegAbstand(WEG1,x,z)<1.2||wegAbstand(WEG2,x,z)<.95||wegAbstand(WEG3,x,z)<.9;

/* ---------- Bilder ---------- */
function fahrplanBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#2e5a8a'; g.fillRect(0,0,512,384); g.fillStyle='#f2c14e'; g.fillRect(0,0,512,74); schrift(g,'Fahrplan',52,'#1a3050',256,40);
    for(let i=0;i<5;i++){ const y=118+i*54;
      g.fillStyle='#d83a2a'; g.fillRect(40,y-16,40,30); g.fillStyle='#bfe4fa'; g.fillRect(46,y-11,28,12); g.strokeStyle='#ffffff'; g.lineWidth=3; g.beginPath(); g.moveTo(60,y-16); g.lineTo(60,y-26); g.stroke();
      g.fillStyle='#ffffff'; g.fillRect(104,y-5,130,10); g.fillRect(270,y-5,90+(i%3)*30,10); }
    g.strokeStyle='#1a3050'; g.lineWidth=8; g.strokeRect(4,4,504,376); });
}
function karteBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#eef2e2'; g.fillRect(0,0,512,384);
    g.fillStyle='#a8cc90'; g.beginPath(); g.moveTo(0,384); g.lineTo(0,250); g.lineTo(110,160); g.lineTo(170,220); g.lineTo(270,80); g.lineTo(360,200); g.lineTo(430,140); g.lineTo(512,210); g.lineTo(512,384); g.fill();
    g.fillStyle='#8ab078'; g.beginPath(); g.moveTo(170,384); g.lineTo(270,80); g.lineTo(330,384); g.fill();
    g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(270,80); g.lineTo(244,124); g.lineTo(262,114); g.lineTo(276,128); g.lineTo(296,118); g.fill(); g.beginPath(); g.moveTo(430,140); g.lineTo(414,166); g.lineTo(444,162); g.fill();
    g.fillStyle='#5ab0e0'; g.beginPath(); g.ellipse(410,318,62,24,0,0,7); g.fill();
    for(let i=0;i<14;i++){ g.fillStyle='#2f6a3a'; const x=20+i*34, y=300+(i%3)*22; g.beginPath(); g.moveTo(x,y); g.lineTo(x+10,y-26); g.lineTo(x+20,y); g.fill(); }
    g.setLineDash([12,9]); g.strokeStyle='#d83a2a'; g.lineWidth=7; g.beginPath(); g.moveTo(60,350); g.quadraticCurveTo(140,300,180,250); g.quadraticCurveTo(230,180,268,96); g.stroke(); g.setLineDash([]);
    g.fillStyle='#d83a2a'; g.beginPath(); g.arc(268,92,11,0,7); g.fill(); g.fillStyle='#2e5a8a'; g.beginPath(); g.arc(60,350,11,0,7); g.fill();
    g.strokeStyle='#3a3a40'; g.lineWidth=3; g.beginPath(); g.moveTo(80,330); g.lineTo(262,96); g.stroke();
    g.strokeStyle='#5a6a50'; g.lineWidth=10; g.strokeRect(5,5,502,374); });
}
function automatBild(){
  return bild(256,512,(g)=>{ g.fillStyle='#c0303a'; g.fillRect(0,0,256,512);
    g.fillStyle='#2a2a30'; g.fillRect(30,40,196,140); g.fillStyle='#9ad0f0'; g.fillRect(40,50,176,120);
    g.fillStyle='#2e5a8a'; g.beginPath(); g.moveTo(60,160); g.lineTo(110,80); g.lineTo(140,120); g.lineTo(165,90); g.lineTo(200,160); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(110,80); g.lineTo(98,100); g.lineTo(122,100); g.fill();
    ['#7ad06a','#f6d84a','#ffffff'].forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); g.arc(70+i*58,232,20,0,7); g.fill(); g.strokeStyle='#2a2a30'; g.lineWidth=4; g.stroke(); });
    g.fillStyle='#2a2a30'; g.fillRect(96,282,64,12); g.fillStyle='#1a1a20'; g.fillRect(60,350,136,70); g.fillStyle='#f4ecd6'; g.fillRect(84,360,88,40); g.fillStyle='#8a8a90'; g.fillRect(96,372,60,5); g.fillRect(96,384,44,5);
    schrift(g,'Fahrkarten',30,'#ffffff',128,462); });
}
function deckeBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#f6f2ea'; g.fillRect(0,0,256,256); g.fillStyle='rgba(216,58,42,.85)'; for(let i=0;i<8;i+=2){ g.fillRect(i*32,0,32,256); g.fillRect(0,i*32,256,32); }
    g.fillStyle='rgba(160,30,20,.9)'; for(let i=0;i<8;i+=2) for(let j=0;j<8;j+=2) g.fillRect(i*32,j*32,32,32); });
}
function kartenBild(n){
  const F=[['#5aa8e8','#7ac060','#8a90a8'],['#f2a070','#6aa850','#7a7090'],['#3a7ad0','#4a9a4a','#9aa0b8'],['#f4c060','#88b858','#6a6a88']];
  return bild(256,512,(g)=>{ g.fillStyle='#e8e4dc'; g.fillRect(0,0,256,512);
    for(let i=0;i<3;i++){ const f=F[(i+n)%4], y=12+i*168;
      g.fillStyle='#ffffff'; g.fillRect(14,y,228,150); g.fillStyle=f[0]; g.fillRect(24,y+10,208,130);
      g.fillStyle=f[2]; g.beginPath(); g.moveTo(24,y+110); g.lineTo(90,y+40); g.lineTo(130,y+80); g.lineTo(170,y+30); g.lineTo(232,y+110); g.lineTo(232,y+140); g.lineTo(24,y+140); g.fill();
      g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(90,y+40); g.lineTo(76,y+56); g.lineTo(104,y+56); g.fill(); g.beginPath(); g.moveTo(170,y+30); g.lineTo(154,y+50); g.lineTo(186,y+50); g.fill();
      g.fillStyle=f[1]; g.fillRect(24,y+112,208,28); g.fillStyle='#fff6a0'; g.beginPath(); g.arc(206,y+32,12,0,7); g.fill();
      for(let j=0;j<5;j++){ g.fillStyle=['#ffffff','#f6d84a','#e85a8a'][j%3]; g.beginPath(); g.arc(40+j*40,y+128,4,0,7); g.fill(); } } });
}
function wappenBild(){
  return bild(256,256,(g)=>{ g.clearRect(0,0,256,256); g.fillStyle='#f4ecd6'; g.beginPath(); g.arc(128,128,120,0,7); g.fill(); g.strokeStyle='#7a5028'; g.lineWidth=12; g.stroke();
    g.strokeStyle='#3a3a40'; g.lineWidth=6; g.beginPath(); g.moveTo(20,70); g.lineTo(236,120); g.stroke(); g.beginPath(); g.moveTo(128,92); g.lineTo(128,124); g.stroke();
    g.fillStyle='#d83a2a'; g.fillRect(92,124,72,62); g.fillStyle='#bfe4fa'; g.fillRect(100,134,56,22); g.fillStyle='#8a1a10'; g.fillRect(92,180,72,8); });
}

/* ---------- Bienen (alle als Instanzen, drei Zeichenaufrufe) ---------- */
function bienen(k,sc,schwaerme){
  const L=[]; schwaerme.forEach(s=>{ for(let i=0;i<s[4];i++) L.push({ c:[s[0],s[1],s[2]], r:s[3]*(.6+zufall()*.6), v:.9+zufall()*.9, p:zufall()*7 }); });
  const kg=new THREE.SphereGeometry(1,7,5);
  const leib=new THREE.InstancedMesh(kg,mat(0xf2b81e),L.length), kopf=new THREE.InstancedMesh(kg,mat(0x2a2010),L.length), fl=new THREE.InstancedMesh(kg,basis(0xffffff,{transparent:true,opacity:.75,depthWrite:false}),L.length);
  [leib,kopf,fl].forEach(m=>{ m.frustumCulled=false; sc.add(m); }); leib.userData.lebendig=true;
  const o=new THREE.Object3D(), pos=(b,t)=>{ const u=t*b.v+b.p; return [b.c[0]+Math.sin(u)*b.r,b.c[1]+Math.sin(u*2.3)*.22,b.c[2]+Math.cos(u*1.3)*b.r*.7]; };
  const setze=t=>{ L.forEach((b,i)=>{ const p=pos(b,t), q=pos(b,t+.05), a=Math.atan2(-(q[2]-p[2]),q[0]-p[0]);
      o.position.set(p[0],p[1],p[2]); o.rotation.set(0,a,0); o.scale.set(.09,.065,.065); o.updateMatrix(); leib.setMatrixAt(i,o.matrix);
      o.position.set(p[0]+Math.cos(a)*.085,p[1]+.01,p[2]-Math.sin(a)*.085); o.scale.setScalar(.045); o.updateMatrix(); kopf.setMatrixAt(i,o.matrix);
      o.position.set(p[0],p[1]+.06,p[2]); o.scale.set(.05,.01,.06+Math.abs(Math.sin(t*40+i))*.08); o.updateMatrix(); fl.setMatrixAt(i,o.matrix); });
    leib.instanceMatrix.needsUpdate=true; kopf.instanceMatrix.needsUpdate=true; fl.instanceMatrix.needsUpdate=true; };
  setze(0); k.anim.push(setze);
}

/* ---------- Himmel, Berge, Seilbahn, Landschaft ---------- */
function umgebung(k,sc){
  BX.himmel(k,sc,{ farben:[[0,'#3a86e0'],[.3,'#6ab0ee'],[.46,'#d4ecfa'],[.5,'#fff2d8'],[1,'#e4f0f8']], sonne:[-62,30,-88,34], sonnenFarbe:'rgba(255,240,190,.95)' });
  BX.bergkette(k,sc,{ n:22, r1:66, r2:86, h1:22, h2:42, schnee:.5, ausser:(x,z)=>!(Math.abs(x-AX)<22 && z<0) });
  /* Gipfel mit der Bergstation und zwei Nachbargipfel, große Schneekappen */
  { const g=gruppe(sc,0,0,0), Fm=BX.kantig(FELS2), Sm=BX.kantig(SCHNEE);
    const kegelBerg=(x,z,r,h)=>{ const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),Fm); m.position.set(x,h/2-2,z); g.add(m); const s=new THREE.Mesh(new THREE.ConeGeometry(r*.48,h*.48,7),Sm); s.position.set(x,h-2-h*.24+.08,z); g.add(s); };
    kegelBerg(-16,-114,21,42); kegelBerg(30,-112,20,46);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(5,30,48,8),Fm); m.position.set(AX,22,-106); g.add(m);
    const s=new THREE.Mesh(new THREE.CylinderGeometry(5.3,14,14,8),Sm); s.position.set(AX,39.2,-106); g.add(s);
    box(g,7,3.2,5,0xd8d0c0,AX,48,-102); box(g,7.6,.6,5.6,0x5a5a68,AX,49.8,-102); box(g,2.4,1.6,.2,0x2a2a30,AX,47.6,-99.4);
    g.traverse(q=>{ if(q.isMesh){ q.castShadow=false; q.receiveShadow=false; } }); verschmelze(g); }
  /* grüne Almstufen mit Wald vor den Bergen */
  { const al=[], wa=[];
    for(let i=0;i<18;i++){ const a=Math.PI*(1.04+i/17*.92), r=44+(i%3)*10, x=Math.cos(a)*r, z=Math.sin(a)*r*.9-6; if(Math.abs(x-AX)<11) continue;
      const b=13+zufall()*9, h=5+zufall()*5; al.push([x,-.6,z,b,h,b*.8,[0x7ab04a,0x6aa040,0x88bc56][i%3]]);
      for(let j=0;j<12;j++){ const u=(zufall()-.5)*1.5, v=(zufall()-.5)*1.5, q=1-u*u-v*v; if(q<.08) continue; const y=-.6+h*Math.sqrt(q), th=2.6+zufall()*2; wa.push([x+u*b,y+th*.45,z+v*b*.8,th*.34,th,th*.34,[TANNE,0x2a5e34,0x3a7a44][j%3]]); } }
    BX.viele(sc,GEO.sph,al).receiveShadow=false; BX.viele(sc,GEO.cone,wa); }
  /* Tragseile, Stütze */
  { const g=gruppe(sc,0,0,0);
    SEIL.forEach(x=>strich(g,[x,4.0,-19.6],[x,SEILY(-100)+.2,-100],.05,0x2a2a30));
    /* Stütze seitlich neben den Seilen, ein Ausleger reicht über beide Seile (die Gondeln fahren frei darunter durch) */
    const sy=SEILY(-50), TX=AX+6; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(e=>strich(g,[TX+e[0]*1.8,0,-50+e[1]*1.8],[TX+e[0]*.45,sy+1.4,-50+e[1]*.45],.13,METALL2));
    for(let i=1;i<6;i++){ const y=(sy+1.4)*i/6, w=1.8-(1.8-.45)*i/6; box(g,w*2,.12,.12,METALL2,TX,y,-50+w); box(g,w*2,.12,.12,METALL2,TX,y,-50-w); }
    box(g,TX-SEIL[0]+1.2,.4,.5,METALL2,(TX+SEIL[0])/2-.4,sy+1.5,-50); SEIL.forEach(x=>{ box(g,.12,1.2,.12,METALL2,x,sy+.85,-50); walze(g,.25,.2,DUNKEL,x,sy+.25,-50).rotation.x=Math.PI/2; });
    g.traverse(q=>{ if(q.isMesh) q.castShadow=false; }); verschmelze(g); }
  /* zwei Gondeln fahren hin und her, weit oben */
  [0,1].forEach(i=>{ const gd=BX.gondel(sc,SEIL[i],0,-40,i?0xe0503a:GONDELROT); gd.scale.setScalar(1.4); gd.userData.lebendig=true; gd.traverse(q=>{ if(q.isMesh) q.castShadow=false; });
    k.anim.push(t=>{ const u=.5+.5*Math.sin(t*.05+i*Math.PI), z=-30-u*58; gd.position.set(SEIL[i],SEILY(z)-2.9*1.4,z); gd.rotation.z=Math.sin(t*.7+i)*.03; }); });
  /* Wald links, rechts und hinten (Instanzen) */
  const tn=[], lb=[], st=[];
  for(let i=0;i<150;i++){ const s=i%3; let x, z;
    if(s===0){ x=-21-zufall()*30; z=-30+zufall()*60; } else if(s===1){ x=34+zufall()*24; z=-30+zufall()*60; } else { x=-46+zufall()*92; z=-24-zufall()*30; }
    if(Math.abs(x-AX)<7 && z<-20) continue; if(x>-6 && x<18 && z>-24) continue;
    const h=4+zufall()*4; if(i%4) tn.push([x,h*.55,z,h*.32,h,h*.32,[TANNE,0x2a5e34,0x3a7a44][i%3]]); else lb.push([x,h*.6,z,h*.3,h*.26,h*.3,[LAUB,LAUB2,LAUB3][i%3]]);
    st.push([x,.5,z,.18,1,.18,RINDE]); }
  BX.viele(sc,GEO.cone,tn); BX.viele(sc,GEO.sph,lb); BX.viele(sc,GEO.cyl,st);
  /* Tannen und Laubbäume nah am Zaun (außen) */
  [[-19.8,-9,6.4],[-20.6,-2,7],[-19.6,5,6],[-21,11,7.4],[-23,-12,7.2],[-24,3,7.8]].forEach((e,i)=>{ if(i%3===1) BX.laubbaum(sc,e[0],e[1],e[2]); else BX.tanne(sc,e[0],e[1],e[2]); });
  [[19.6,-11.5,6.6],[-6,17.5,6],[8,18.5,6.6],[-15,18,7]].forEach((e,i)=>{ if(i%2) BX.laubbaum(sc,e[0],e[1],e[2]); else BX.tanne(sc,e[0],e[1],e[2]); });
  /* Kuhweide rechts außerhalb des Raums */
  BX.zaun(sc,31,-14,31,14); BX.zaun(sc,18.2,-14,31,-14);
  [[22.5,-6,Math.PI*.85,0,1],[26.5,1.5,-Math.PI*.6,1.5,1],[22.2,8.5,Math.PI*1.05,3,1],[25.5,9.6,Math.PI,4.2,.62]].forEach(e=>BX.kuh(k,sc,e[0],e[1],e[2],{ phase:e[3], gr:e[4] }));
  /* Wiese mit Gras und Blumen außerhalb */
  BX.wiesenschmuck(sc,-60,-18.2,-30,40,500,120); BX.wiesenschmuck(sc,18.2,60,-30,40,500,120); BX.wiesenschmuck(sc,-18,18,13.8,40,300,90);
  /* Büsche ringsum */
  const bu=[]; for(let i=0;i<50;i++){ const s=i%3, x=s===0?-18.8-zufall()*10:s===1?18.8+zufall()*10:-18+zufall()*36, z=s===2?14.4+zufall()*8:-13+zufall()*26; bu.push([x,.3,z,.5+zufall()*.6,.4+zufall()*.4,.5+zufall()*.6,[LAUB,LAUB2,LAUB3,0x9ab070][i%4]]); }
  BX.viele(sc,GEO.sph,bu);
  /* Vögel am Himmel */
  BX.flugvogel(k,sc,-4,17,-26,12,{ farbe:0x6a4422, kopf:0xe8dcc8, gr:2.2, tempo:.18, gleiten:true });
  BX.flugvogel(k,sc,6,11,-6,9,{ farbe:0x3a3a44, gr:1, tempo:-.42, phase:1 });
  BX.flugvogel(k,sc,8,12,-8,10,{ farbe:0x3a3a44, gr:.9, tempo:-.4, phase:1.6 });
}

/* ---------- Boden: Kieswege im Gras ---------- */
function wege(k,sc){
  const w=bild(1024,768,g=>{
    const X=x=>(x+B/2)/B*1024, Z=z=>(z+T/2)/T*768;
    g.lineCap='round'; g.lineJoin='round';
    const spur=(P,b,f)=>{ g.strokeStyle=f; g.lineWidth=b; g.beginPath(); g.moveTo(X(P[0][0]),Z(P[0][1])); for(let i=1;i<P.length-1;i++) g.quadraticCurveTo(X(P[i][0]),Z(P[i][1]),X((P[i][0]+P[i+1][0])/2),Z((P[i][1]+P[i+1][1])/2)); const e=P[P.length-1]; g.lineTo(X(e[0]),Z(e[1])); g.stroke(); };
    [WEG1,WEG2,WEG3].forEach((P,i)=>{ const b=i?48:64; spur(P,b+14,'rgba(150,130,96,.45)'); spur(P,b,'rgba(196,184,158,.92)'); spur(P,b*.4,'rgba(214,204,182,.6)'); });
    /* Bach: Ufer, Wasser, helle Strömung */
    spur(BACH,46,'rgba(110,90,60,.8)'); spur(BACH,34,'rgba(70,150,210,.95)'); spur(BACH,14,'rgba(150,210,245,.7)');
    /* Kieskörner nur auf den Wegen */
    [WEG1,WEG2,WEG3].forEach(P=>{ for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])*22);
      for(let j=0;j<n;j++){ const u=zufall(), x=X(a[0]+(b[0]-a[0])*u)+(zufall()-.5)*34, y=Z(a[1]+(b[1]-a[1])*u)+(zufall()-.5)*34; g.fillStyle=['rgba(120,110,96,.5)','rgba(240,232,214,.55)'][j%2]; g.fillRect(x,y,2+(j%3),2); } } });
  });
  const m=new THREE.Mesh(new THREE.PlaneGeometry(B,T),new THREE.MeshLambertMaterial({map:w,transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.008; m.receiveShadow=true; sc.add(m);
  /* Gras und Blumen im Raum, nicht auf den Wegen */
  BX.wiesenschmuck(sc,-17.6,17.6,-12.8,13.2,1100,300,(x,z)=>!amWeg(x,z));
  /* Blumeninseln (größere Blüten) */
  const bl=[], st=[];
  [[-9,8,1.6],[13.2,9.6,1.4],[-3.5,-7.2,1.2],[-15.6,-6.6,1.2],[6.8,10.8,1.1],[-12.2,0.4,1.3]].forEach((e,n)=>{ for(let i=0;i<26;i++){ const a=zufall()*6.283, r=Math.sqrt(zufall())*e[2], x=e[0]+Math.cos(a)*r, z=e[1]+Math.sin(a)*r, h=.25+zufall()*.25;
    st.push([x,h/2,z,.02,h,.02,LAUB3]); bl.push([x,h,z,.1,.07,.1,[WEISS,GELB,0xf07a9a,0xb08ae0,ORANGE][(i+n)%5]]); } });
  BX.viele(sc,GEO.cyl,st); BX.viele(sc,GEO.sph,bl);
}

/* ---------- Talstation (in der Wandgruppe hinten) ---------- */
function station(k,sc,w){
  const holz=BX.bretterBild([176,124,74],'#4a2c14'), stein=BX.felsBild([150,144,134]);
  /* Vorderwand: links, rechts, Sturz über der Öffnung */
  BX.mauer(w,holz,AX-2.2-SL,5,.5,(SL+AX-2.2)/2,2.5,SF-.25); BX.mauer(w,holz,SR-AX-2.2,5,.5,(SR+AX+2.2)/2,2.5,SF-.25); BX.mauer(w,holz,4.4,1.6,.5,AX,4.2,SF-.25);
  BX.mauer(w,stein,AX-2.2-SL,1.2,.6,(SL+AX-2.2)/2,.6,SF-.2); BX.mauer(w,stein,SR-AX-2.2,1.2,.6,(SR+AX+2.2)/2,.6,SF-.2);
  /* Seitenwände und Rückwand */
  BX.mauer(w,holz,.5,5,SF-SZ2,SL+.25,2.5,(SF+SZ2)/2); BX.mauer(w,holz,.5,5,SF-SZ2,SR-.25,2.5,(SF+SZ2)/2); BX.mauer(w,holz,SR-SL,5,.5,(SL+SR)/2,2.5,SZ2+.25);
  const g=gruppe(w,0,0,0);
  /* Giebel und Schieferdach */
  [SL+.25,SR-.25].forEach(x=>dreieck(g,[x,5,SF],[x,5,SZ2],[x,7.6,SH],0xb07a46));
  const L=Math.hypot(SF-SH+.7,2.6+.35), wi=Math.atan2(2.6+.35,SF-SH+.7);
  [-1,1].forEach(s=>{ const d=box(g,SR-SL+1.2,.28,L,0x5a5a68,(SL+SR)/2,5+1.3-.1,s>0?(SF+.7+SH)/2:(SZ2-.7+SH)/2); d.rotation.x=s*wi; });
  box(g,SR-SL+1.3,.3,.4,0x3a3a44,(SL+SR)/2,7.62,SH);
  /* Balken und Rahmen der Öffnung */
  [AX-2.2,AX+2.2].forEach(x=>box(g,.34,3.5,.62,HOLZ3,x,1.75,SF+.02)); box(g,4.8,.36,.64,HOLZ3,AX,3.48,SF+.02);
  box(g,SR-SL+.2,.22,.3,HOLZ3,(SL+SR)/2,5.05,SF+.08); box(g,SR-SL+.2,.14,.2,HOLZ3,(SL+SR)/2,1.22,SF+.08);
  /* Fenster mit grünen Läden */
  [[-2.2,3.4],[15.0,3.2]].forEach(e=>{ box(g,1.3,1.1,.12,WEISS,e[0],e[1],SF+.05); box(g,1.1,.9,.14,0x7ab0d8,e[0],e[1],SF+.06); box(g,.06,.9,.16,WEISS,e[0],e[1],SF+.07); box(g,1.1,.06,.16,WEISS,e[0],e[1],SF+.07);
    [-1,1].forEach(v=>{ box(g,.5,1.1,.08,0x3f7a4a,e[0]+v*.92,e[1],SF+.06); }); box(g,1.5,.1,.3,HOLZ3,e[0],e[1]-.6,SF+.12); });
  /* Innen: Boden, Bahnsteigkante, Schiene, großes Seilrad, Maschinenkästen */
  box(g,SR-SL-.8,.04,SF-SZ2-.6,0x9a968e,(SL+SR)/2,.02,(SF+SZ2)/2); box(g,4.2,.05,.2,GELB,AX,.045,-18.4);
  box(g,10,.16,.16,METALL2,AX,4.05,-19.6); SEIL.forEach(x=>box(g,.12,.12,3.6,0x2a2a30,x,4.05,-21.2));
  const rad=ring(g,1.9,.14,METALL2,AX,4.5,-21.4); rad.rotation.x=Math.PI/2; [0,1,2].forEach(i=>{ const sp=box(g,3.8,.1,.1,METALL2,AX,4.5,-21.4); sp.rotation.y=i*Math.PI/3; }); walze(g,.3,.4,DUNKEL,AX,4.5,-21.4);
  box(g,1.6,1.4,1.2,0x7a8a9a,2.4,.7,-21.5); box(g,1.6,.12,1.22,GELB,2.4,1.2,-21.5); box(g,1.6,1.4,1.2,0x7a8a9a,11.8,.7,-21.5); box(g,1.6,.12,1.22,GELB,11.8,1.2,-21.5);
  verschmelze(g);
  /* Wappen mit Gondel über der Öffnung */
  const wp=flaeche(w,wappenBild(),1.3,1.3,AX,4.3,SF+.35);
  /* die wartende Gondel */
  const gd=BX.gondel(w,AX,.35,-19.6,GONDELROT); gd.scale.setScalar(1.25); gd.traverse(q=>{ if(q.isMesh) q.castShadow=false; });
  /* Hindernisse: Vorderwand links und rechts, Öffnung (Schranke) */
  k.kasten((SL+AX-2.2)/2,-13.6,AX-2.2-SL,.6); k.kasten((SR+AX+2.2)/2,-13.6,SR-AX-2.2,.6);
  const l=new THREE.PointLight(0xfff0d0,.55,14,1.5); l.position.set(AX,3.6,-17.6); sc.add(l);
}
/* Holzschuppen hinten links (Wand für die Wanderkarte) */
function schuppen(k,w){
  const x1=-16.8, x2=-5.6, holz=BX.bretterBild([156,104,60],'#3a2210');
  BX.mauer(w,holz,x2-x1,3.4,.5,(x1+x2)/2,1.7,SF-.25); BX.mauer(w,holz,.5,3.4,3.6,x1+.25,1.7,SF-1.8); BX.mauer(w,holz,.5,3.4,3.6,x2-.25,1.7,SF-1.8);
  const g=gruppe(w,0,0,0);
  const d=box(g,x2-x1+.8,.22,4.4,0x8a4a2a,(x1+x2)/2,3.75,SF-1.6); d.rotation.x=-.2;
  box(g,x2-x1+.1,.2,.2,HOLZ3,(x1+x2)/2,3.38,SF+.05); box(g,x2-x1+.1,.2,.2,HOLZ3,(x1+x2)/2,.3,SF+.05);
  [-14.7,-7.4].forEach(x=>{ box(g,1.2,1.0,.12,WEISS,x,2.1,SF+.05); box(g,1.0,.8,.14,0x7ab0d8,x,2.1,SF+.06); box(g,.06,.8,.16,WEISS,x,2.1,SF+.07); [-1,1].forEach(v=>box(g,.46,1.0,.08,0xb0402c,x+v*.84,2.1,SF+.06)); });
  verschmelze(g);
  k.kasten((x1+x2)/2,-13.6,x2-x1,.6);
}

/* ---------- Schranke: Ausgang ---------- */
function baueTuer(k,sc){
  const Z=-13.05, g=gruppe(sc,0,0,0);
  /* Schrankenpfosten links, Auflage rechts */
  box(g,.42,1.25,.42,WEISS,AX-1.9,.625,Z); [.25,.75].forEach(y=>box(g,.44,.2,.44,ROT,AX-1.9,y,Z)); box(g,.5,.12,.5,DUNKEL,AX-1.9,1.31,Z); box(g,.6,.1,.6,STEIN2,AX-1.9,.05,Z);
  box(g,.14,.9,.14,METALL2,AX+2.0,.45,Z); box(g,.36,.08,.16,METALL2,AX+2.0,.92,Z); [-1,1].forEach(v=>box(g,.06,.18,.16,METALL2,AX+2.0+v*.15,1.0,Z));
  verschmelze(g);
  /* Schlagbaum (bewegt) */
  const baum=lebt(sc,AX-1.9,1.02,Z+.05), bi=gruppe(baum,0,0,0);
  for(let i=0;i<8;i++) box(bi,.48,.14,.1,i%2?ROT:WEISS,.35+i*.48,0,0);
  ball(bi,.11,DUNKEL,0,0,.06); box(bi,.4,.2,.14,0x3a3a44,-.3,0,0); verschmelze(bi);
  /* Pfosten mit Zahlenschloss links neben der Schranke */
  const px=3.4, pz=-12.6, p=gruppe(sc,px,0,pz);
  box(p,.36,1.5,.36,METALL2,0,.75,0); box(p,1.3,1.1,.24,0x2e5a8a,0,1.9,0); box(p,1.4,.1,.3,METALL2,0,2.5,0); box(p,.7,.1,.5,STEIN2,0,.05,0);
  const zs=BX.zahlenschloss(p,0,1.9,.18); zs.scale.setScalar(1.25); verschmelze(p);
  k.kasten(px,pz,.7,.6);
  k.kasten(AX,-13.3,4.4,.6);
  return ausgang(k,{ name:'Schranke zur Gondel', einfach:'Schranke', steh:[AX,-11.3], durch:[AX,-17.6],
    treffer:{x:AX,y:1.6,z:-13.0,b:4.4,h:3.2,t:1.2}, schildOben:[AX,5.6,-12.6], glanz:[AX,1.3,-12.4],
    blick:{ pitch:.45, zoom:.9 }, losNach:1.2, warte:.3,
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,auf/.9)), s=a*a*(3-2*a); baum.rotation.z=s*1.4; } });
}

/* ---------- Ränder: Zäune, Trockenmauer, Bäume, Büsche, Bank, Brunnen, Felsen ---------- */
function raender(k,sc){
  BX.zaun(sc,-17.9,-13.2,-17.9,13.3); BX.zaun(sc,17.9,-13.2,17.9,13.3);
  k.kasten(-17.9,0,.4,27); k.kasten(17.9,0,.4,27);
  /* niedrige Trockenmauer vorn */
  const ms=[]; for(let x=-17.8;x<=17.8;x+=.62){ for(let r=0;r<2;r++) ms.push([x+(r?.3:0),.16+r*.26,13.55+(zufall()-.5)*.08,.36,.16,.3,[STEIN,STEIN2,0xb8b2a6][Math.floor(zufall()*3)],zufall()*.4]); }
  BX.viele(sc,GEO.sph,ms); k.kasten(0,13.55,36,.5);
  /* hinten in den Lücken neben den Häusern */
  BX.zaun(sc,-17.9,-13.3,-16.8,-13.3); BX.zaun(sc,-5.6,-13.3,SL,-13.3); BX.zaun(sc,SR,-13.3,17.9,-13.3); k.kasten(0,-13.6,36,.4);
  /* Bäume im Raum (am Rand) */
  [[-17.0,-11.6,6.2,0],[-16.8,1.6,5.6,0],[-16.4,10.8,6.2,1],[16.6,11.0,6.6,0],[17.0,-11.6,6,1]].forEach(e=>{ const t=e[3]?BX.laubbaum(sc,e[0],e[1],e[2]):BX.tanne(sc,e[0],e[1],e[2]); k.kreis(e[0],e[1],.5); k.verdecker(t,e[0],e[1],1.3); });
  [[-5.0,-12.7,.75],[-16.9,-7.6,.7],[16.9,-8.4,.7],[-16.9,6.4,.7],[16.8,3.8,.6]].forEach(e=>{ BX.busch(sc,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]*.9); });
  /* Holzbank vor dem Schuppen */
  { const g=gruppe(sc,-7.4,0,-12.1); box(g,2.2,.1,.55,HELLHOLZ,0,.5,0); box(g,2.2,.5,.08,HELLHOLZ,0,.85,-.26); [-.9,.9].forEach(v=>{ box(g,.1,.5,.5,HOLZ3,v,.25,0); box(g,.1,.9,.1,HOLZ3,v,.6,-.27); }); verschmelze(g); k.kasten(-7.4,-12.1,2.3,.7); }
  /* Steinbrunnen mit Holzröhre am rechten Zaun */
  { const bx=15.8, bz=6.8, g=gruppe(sc,bx,0,bz);
    box(g,1.0,.7,2.4,STEIN,0,.35,0); box(g,1.08,.1,2.48,STEIN2,0,.72,0); box(g,.76,.04,2.16,0x5ab0e0,0,.62,0);
    box(g,.24,1.5,.24,HOLZ2,0,.75,1.35); strich(g,[0,1.2,1.3],[0,1.15,.75],.06,HOLZ3); verschmelze(g);
    const wasser=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,.52,8),basis(0xbfe8ff,{transparent:true,opacity:.7})); wasser.position.set(bx,.9,bz+.72); sc.add(wasser);
    const r=new THREE.Mesh(new THREE.TorusGeometry(1,.02,6,20),basis(0xffffff,{transparent:true,opacity:.5,depthWrite:false})); r.rotation.x=Math.PI/2; r.position.set(bx,.65,bz+.72); sc.add(r);
    k.anim.push(t=>{ wasser.scale.x=wasser.scale.z=1+Math.sin(t*18)*.12; const u=(t*.8)%1; r.scale.setScalar(.06+u*.3); r.material.opacity=.6*(1-u); });
    k.kasten(bx,bz,1.2,2.6); }
  /* Felsen in der Wiese */
  [[-8.4,9.8,.45],[-14.4,-9.6,.5],[12.6,-1.2,.45],[-3.4,12.0,.4]].forEach(e=>{ BX.fels(sc,e[0],e[1],e[2]); k.kreis(e[0],e[1],e[2]*1.15); });
}

/* ---------- Leben ---------- */
function leben(k,sc){
  /* die Bergführerin winkt an der Schranke */
  BX.bergfuehrerin(k,sc,15.3,-10.5,-.7,{ winkt:true }); k.kreis(15.3,-10.5,.45);
  /* Wanderin und Wanderer laufen über die Wiese */
  const runde=[[-9,-8.2],[-1,-8.6],[6,-7.6],[8.4,-3.6],[3,-1.4],[-4,-3.0],[-9.5,-4.5]];
  [[0,JACKE2,0x6a3a1a,true,JACKE3],[9,0x3a9a4a,0x2a1a10,false,0xd83a2a]].forEach((e,i)=>{ const o=lebt(sc,0,0,0);
    const f=BX.wanderer(k,o,0,0,Math.PI/2,{ farbe:e[1], haar:e[2], rucksack:e[4], stock:e[3], phase:i*2 });
    laeufer(k,o,runde,.85,e[0],6); });
  /* Bienen am Bienenstock und über den Blumeninseln */
  bienen(k,sc,[[-14.6,1.0,-3.1,.7,7],[-9,.7,8,1.2,4],[13.2,.7,9.6,1.1,3],[-3.5,.6,-7.2,1,3],[11.5,1.3,2.9,.9,3],[-12.2,.7,.4,1,3]]);
  /* Schmetterlinge */
  BX.falter(k,-6.5,1.4,6.0,0xf2c14e,0,2.0); BX.falter(k,7.5,1.5,-2.0,0xf07a9a,2.1,2.4); BX.falter(k,-11,1.3,-8.0,0x8ac0f0,4.0,1.8); BX.falter(k,4,1.6,10.5,0xf28a1a,1.2,2.0);
}

/* ---------- mehr Leben in Mitte und vorn: Rastplatz, Ziegen, Heuballen, Bach mit Steg, Fahrräder, Kind mit Hund, Wandernde ---------- */
/* kleiner Hund, Blick nach +x. Rückgabe { g, schwanz } */
function hund(par){
  const g=lebt(par,0,0,0), r=gruppe(g,0,0,0), F=0xc8884a, F2=0x6a3a1a;
  ball(r,.26,F,0,.42,0,1.5,.8,.8); ball(r,.14,WEISS,.12,.36,0,1.4,.8,.9);
  [[.24,.12],[.24,-.12],[-.24,.12],[-.24,-.12]].forEach(e=>{ walze(r,.05,.34,F,e[0],.17,e[1]); ball(r,.06,WEISS,e[0]+.02,.03,e[1],1.3,.6,1); });
  ball(r,.17,F,.4,.62,0,1.1,1,.95); ball(r,.09,WEISS,.55,.57,0,1.2,.8,.9); ball(r,.04,SCHWARZ,.64,.6,0);
  [-1,1].forEach(v=>{ ball(r,.03,SCHWARZ,.5,.68,v*.09); ball(r,.08,F2,.36,.7,v*.15,.6,1.2,.4); });
  box(r,.04,.05,.26,ROT,.3,.52,0); verschmelze(r);
  const schwanz=lebt(g,-.36,.5,0); strich(schwanz,[0,0,0],[-.14,.2,0],.035,F); ball(schwanz,.045,WEISS,-.15,.22,0);
  return { g, schwanz };
}
/* Fahrrad längs z, Mitte bei (x,z) */
function fahrrad(par,x,z,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=-Math.PI/2;
  [-.42,.42].forEach(v=>{ const r=ring(g,.31,.035,0x2a2a30,v,.33,0); ring(g,.05,.03,METALL,v,.33,0); [0,1,2].forEach(i=>{ const sp=box(g,.6,.012,.012,METALL,v,.33,0); sp.rotation.z=i*Math.PI/3; }); });
  strich(g,[-.42,.33,0],[-.05,.33,0],.03,farbe); strich(g,[-.05,.33,0],[-.12,.78,0],.03,farbe); strich(g,[-.42,.33,0],[-.12,.78,0],.03,farbe);
  strich(g,[-.12,.78,0],[.32,.8,0],.03,farbe); strich(g,[-.05,.33,0],[.32,.8,0],.03,farbe); strich(g,[.42,.33,0],[.34,.95,0],.03,farbe);
  box(g,.22,.05,.1,SCHWARZ,-.14,.84,0); strich(g,[.34,.95,-.22],[.34,.95,.22],.025,METALL2); [-1,1].forEach(v=>walze(g,.03,.1,SCHWARZ,.34,.95,v*.24).rotation.x=Math.PI/2);
  return g;
}
function dichte(k,sc){
  /* Rastplatz: Holztisch mit zwei Bänken, eine Wanderfamilie macht Brotzeit (Mitte) */
  { const tx=2.6, tz=-5.2, g=gruppe(sc,tx,0,tz);
    box(g,2.4,.1,.95,HELLHOLZ,0,.76,0); [-1,1].forEach(v=>{ strich(g,[v*.95,0,-.4],[v*.95,.72,.25],.05,HOLZ2); strich(g,[v*.95,0,.4],[v*.95,.72,-.25],.05,HOLZ2); });
    [-1,1].forEach(s=>{ box(g,2.4,.08,.38,HELLHOLZ,0,.45,s*.85); [-.95,.95].forEach(v=>box(g,.08,.42,.3,HOLZ2,v,.21,s*.85)); });
    /* nur Trinkflaschen und eine aufgeklappte Thermoskanne, kein Essen */
    [[-.8,.15,ROT],[-.45,-.2,0x2a9ad0],[.7,.25,GRUEN]].forEach(e=>{ walze(g,.06,.3,e[2],e[0],.96,e[1]); walze(g,.035,.06,WEISS,e[0],1.14,e[1]); });
    walze(g,.08,.38,METALL2,.15,1.0,-.1); walze(g,.05,.04,DUNKEL,.15,1.21,-.1); walze(g,.075,.09,METALL2,.4,.86,.05);
    verschmelze(g); k.kasten(tx,tz,2.8,2.4);
    const a=BX.wanderer(k,sc,tx-1.7,tz,Math.PI/2,{ farbe:0x2a7ad0, haar:0x3a2a1a, rucksack:0xf2c14e, phase:1 }); k.kreis(tx-1.7,tz,.4);
    const b=BX.wanderer(k,sc,tx+1.7,tz-.1,-Math.PI/2,{ farbe:0xd8402a, haar:0xe8c070, rucksack:0x3a6a3a, phase:3 }); k.kreis(tx+1.7,tz-.1,.4);
    const c=BX.kind(k,sc,tx+.4,tz-.85,0,{ farbe:ROSA, haar:0x8a4a1a }); c.g.position.y=-.1;
    const d=BX.kind(k,sc,tx-.5,tz+.85,Math.PI,{ farbe:HELLBLAU, haar:0x4a2a10 }); d.g.position.y=-.1; }
  /* Ziegen grasen links frei auf der Wiese, ein Zicklein hüpft */
  { const z1=BX.ziege(k,sc,0,0,0,{ phase:0 }); laeufer(k,z1.g,[[-10,0.2],[-7.4,-.6],[-6.4,2.2],[-8.4,4.4],[-10.6,2.8]],.3,0,4);
    const z2=BX.ziege(k,sc,-7.0,6.4,2.4,{ farbe:0x8a6a4a, phase:1.5 }); k.kreis(-7.0,6.4,.55);
    const z3=BX.ziege(k,sc,-9.8,6.2,-.6,{ gr:.6, huepft:true, phase:3 }); k.kreis(-9.8,6.2,.4); }
  /* runde Heuballen */
  [[-14.4,-0.2,.3],[-16.2,4.4,1.4],[-5.8,7.4,2.2]].forEach(e=>{ const g=gruppe(sc,e[0],0,e[1]); g.rotation.y=e[2];
    const w=walze(g,.62,1.1,0xe0c060,0,.62,0); w.rotation.x=Math.PI/2; [-1,1].forEach(v=>{ const s=walze(g,.5,.02,0xc8a040,0,.62,v*.56); s.rotation.x=Math.PI/2; }); ring(g,.62,.03,0xd8b850,0,.62,0).rotation.y=0;
    verschmelze(g); k.kreis(e[0],e[1],.75); });
  /* Bach mit Steinen am Ufer, Holzsteg; Glitzer zieht mit dem Wasser */
  { const L=[]; let ges=0; for(let i=0;i<BACH.length-1;i++){ const l=Math.hypot(BACH[i+1][0]-BACH[i][0],BACH[i+1][1]-BACH[i][1]); L.push(l); ges+=l; }
    const punkt=s=>{ let i=0; while(i<L.length-1 && s>L[i]){ s-=L[i]; i++; } const a=BACH[i], b=BACH[i+1], u=Math.min(1,s/L[i]); return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]; };
    const ufer=[]; for(let s=0;s<ges;s+=.55){ const p=punkt(s), nx=-Math.sin(p[2]), nz=Math.cos(p[2]); if(Math.hypot(p[0]-STEG[0],p[1]-STEG[1])<1.5) continue;
      [-1,1].forEach(v=>ufer.push([p[0]+nx*v*(.62+zufall()*.12),.07,p[1]+nz*v*(.62+zufall()*.12),.16+zufall()*.1,.09,.13+zufall()*.08,[STEIN,STEIN2,0xb8b2a6][Math.floor(zufall()*3)],zufall()*3]));
      if(Math.hypot(p[0]-STEG[0],p[1]-STEG[1])>1.8 && p[1]<13.1) k.kreis(p[0],p[1],.62); }
    BX.viele(sc,GEO.sph,ufer);
    /* Wasser außerhalb des Raums: links herein, vorn unter der Mauer hinaus */
    const wm=mat(0x5aaee0);
    [[-30,4.6,-17.6,8.4],[-4.2,13.5,-1.5,24]].forEach(e=>{ const l=Math.hypot(e[2]-e[0],e[3]-e[1]), m=new THREE.Mesh(new THREE.PlaneGeometry(l,1.1),wm); m.rotation.x=-Math.PI/2; m.rotation.z=-Math.atan2(e[3]-e[1],e[2]-e[0]); m.position.set((e[0]+e[2])/2,.012,(e[1]+e[3])/2); m.receiveShadow=true; sc.add(m); });
    const n=26, gl=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xffffff,{transparent:true,opacity:.75}),n), o=new THREE.Object3D(); gl.frustumCulled=false; sc.add(gl);
    const Q=[]; for(let i=0;i<n;i++) Q.push([zufall()*ges,(zufall()-.5)*.6,.7+zufall()*.6]);
    k.anim.push(t=>{ Q.forEach((q,i)=>{ const p=punkt((q[0]+t*q[2])%ges); o.position.set(p[0]-Math.sin(p[2])*q[1],.03,p[1]+Math.cos(p[2])*q[1]); o.rotation.set(0,-p[2],0); o.scale.set(.16,.01,.04); o.updateMatrix(); gl.setMatrixAt(i,o.matrix); }); gl.instanceMatrix.needsUpdate=true; });
    /* Holzsteg quer über den Bach */
    const w=Math.atan2(BACH[3][1]-BACH[2][1],BACH[3][0]-BACH[2][0]), s=gruppe(sc,STEG[0],0,STEG[1]); s.rotation.y=-w;
    for(let i=0;i<7;i++) box(s,.3,.08,2.6,i%2?HOLZ:HELLHOLZ,-.95+i*.32,.14,0);
    [-1,1].forEach(v=>{ box(s,.1,.14,2.7,HOLZ2,v*1.15,.06,0); [-1.1,0,1.1].forEach(q=>box(s,.1,.7,.1,HOLZ2,v*1.18,.45,q)); box(s,.08,.08,2.4,HOLZ,v*1.18,.8,0); });
    verschmelze(s); }
  /* Fahrradständer mit drei Rädern rechts vorn */
  { const g=gruppe(sc,0,0,0); strich(g,[10.2,.45,11.8],[13.0,.45,11.8],.04,METALL2); [10.2,13.0].forEach(x=>strich(g,[x,0,11.8],[x,.45,11.8],.04,METALL2));
    [[10.6,ROT],[11.6,0x2a7ad0],[12.6,GRUEN]].forEach(e=>fahrrad(g,e[0],11.8,e[1])); verschmelze(g); k.kasten(11.6,11.8,3.3,1.3); }
  /* Kind rennt mit dem Hund hinterher über die Wiese rechts vorn */
  { const runde=[[7,7.4],[10.6,6.2],[13.4,8.2],[10.4,9.9],[7.4,9.7]];
    const o=lebt(sc,0,0,0); BX.kind(k,o,0,0,Math.PI/2,{ farbe:GELB, haar:0x6a3a1a, winkt:true, phase:2 }); laeufer(k,o,runde,1.3,1.4,7);
    const h=hund(sc); laeufer(k,h.g,runde,1.3,0,9); k.anim.push(t=>{ h.schwanz.rotation.x=Math.sin(t*14)*.6; }); }
  /* zwei Wandernde gehen auch vorn über die Wiese */
  { const runde=[[-3.0,8.6],[3.6,10.2],[6.4,12.4],[-1.2,12.6]];
    [[0,0xf2a21a,0x2a1a10,0x2a5a9a,true],[9,0x8a5ac0,0xd8b070,0xd83a2a,false]].forEach((e,i)=>{ const o=lebt(sc,0,0,0);
      BX.wanderer(k,o,0,0,Math.PI/2,{ farbe:e[1], haar:e[2], rucksack:e[3], stock:e[4], phase:i*3+1 }); laeufer(k,o,runde,.8,e[0],6); }); }
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=BX.freiluft(k,{ himmelLicht:0xf0f6ff, grund:0x6a7a44, staerke:.8, sonne:0xfff0cc, sonneStaerke:.55, bodenFarbe:'#6ea844' });
  umgebung(k,sc);
  wege(k,sc);
  const w=k.wand('hinten');
  station(k,sc,w);
  schuppen(k,w);
  const tuer=baueTuer(k,sc);
  raender(k,sc);
  leben(k,sc);
  dichte(k,sc);
  return { tuer, start:[1.0,8.4] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.0,-10.6],[-9.4,-10.6],[-4.0,-9.5],[3.2,-9.8],[7.6,-10.4],[15.2,-7.6],[11.5,-6.5],[5.8,-4.0],[-2.5,-5.6],[-11.0,-6.5],
  [-16.0,-1.5],[-8.5,1.5],[0.5,0.8],[8.0,1.0],[15.0,1.0],[13.4,7.4],[6.2,11.4],[-1.4,10.4],[-13.2,12.0],[-14.8,6.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:0.4, z:-13.3, wand:'hinten', steh:[0.4,-11.3], treffer:[2.5,1.9,.5], trefferY:1.3, baue(g){ /* 1 Fahrplan an der Station */
      box(g,2.5,1.9,.1,0x1a3050,0,2.25,0); flaeche(g,fahrplanBild(),2.3,1.72,0,2.25,.06);
      [-1,1].forEach(v=>box(g,.1,.1,.12,METALL,v*1.1,3.1,.04)); } },
  { x:12.0, z:-13.3, wand:'hinten', steh:[12.0,-11.3], treffer:[1.5,1.6,.6], trefferY:2.8, baue(g,k){ /* 2 Stationsuhr */
      box(g,.3,.3,.5,METALL2,0,4.45,.2); box(g,.12,.55,.12,METALL2,0,4.1,.42);
      const s=walze(g,.62,.14,0x2a2a30,0,3.6,.5); s.rotation.x=Math.PI/2; const f=walze(g,.55,.04,WEISS,0,3.6,.58); f.rotation.x=Math.PI/2;
      for(let i=0;i<12;i++){ const a=i*Math.PI/6, st=box(g,.04,i%3?.08:.14,.02,0x2a2a30,Math.sin(a)*.46,3.6+Math.cos(a)*.46,.61); st.rotation.z=-a; }
      const z1=lebt(g,0,3.6,.63), z2=lebt(g,0,3.6,.645); box(z1,.05,.3,.02,0x2a2a30,0,.13,0); box(z2,.035,.44,.02,0x2a2a30,0,.2,0); ball(g,.04,ROT,0,3.6,.66);
      k.anim.push(t=>{ z1.rotation.z=-t*.01-1.2; z2.rotation.z=-t*.12; }); } },
  { x:-2.2, z:-12.4, steh:[-2.2,-10.6], kasten:[1.2,.9], treffer:[1.2,2.1,.9], baue(g){ /* 3 Fahrkartenautomat */
      box(g,1.0,1.95,.7,0xc0303a,0,.975,0); box(g,1.1,.12,.8,0x5a1818,0,2.0,0); box(g,1.1,.08,.8,0x5a1818,0,.04,0);
      flaeche(g,automatBild(),.9,1.8,0,1.0,.355); box(g,.5,.04,.1,0x2a2a30,0,.6,.4); } },
  { x:-4.5, z:2.0, steh:[-4.5,3.7], r:.6, treffer:[1.2,1.5,1.0], baue(g){ /* 4 Wanderrucksack */
      const R=0xe8703a, R2=0xc04a20, S=0x7a3010;
      ball(g,.42,R,0,.55,0,1,1.3,.72); ball(g,.38,R2,0,1.02,.02,1.05,.45,.8);
      box(g,.5,.34,.16,R2,0,.42,.3); box(g,.06,.1,.04,GELB,0,.6,.39);
      [-1,1].forEach(v=>{ strich(g,[v*.18,1.0,-.3],[v*.2,.2,-.32],.035,S); ball(g,.1,0x5aa0d8,v*.45,.5,0,.8,1.6,.8); });
      walze(g,.13,.9,0x3a7a3a,0,1.3,-.05).rotation.z=Math.PI/2; ring(g,.14,.025,S,0,1.42,.04).rotation.y=Math.PI/2;
      box(g,.12,.3,.04,S,0,1.15,.32); } },
  { x:5.0, z:5.2, steh:[5.0,7.2], kasten:[1.1,.8], treffer:[2.6,1.2,2.0], baue(g){ /* 5 Picknickkorb auf der Decke */
      const d=flaeche(g,deckeBild(),2.8,2.1,.5,.02,-.2); d.rotation.x=-Math.PI/2;
      const W=0xc89a50, W2=0x9a6a22;
      box(g,.9,.5,.6,W,0,.27,0); [.12,.27,.42].forEach((y,i)=>box(g,.92,.05,.62,i%2?W2:0xb8843a,0,y,0));
      box(g,.94,.06,.32,W2,0,.55,-.15).rotation.x=-.25; box(g,.94,.06,.32,W2,0,.55,.15).rotation.x=.25;
      const h=ring(g,.3,.035,W2,0,.56,0,Math.PI); h.rotation.y=Math.PI/2;
      ball(g,.11,ROT,.85,.11,.3); ball(g,.1,0x7ac040,1.05,.1,.05); box(g,.3,.16,.22,GELB,.8,.08,-.45).rotation.y=.4;
      walze(g,.09,.42,BLAU,-.7,.21,.5); walze(g,.06,.06,WEISS,-.7,.45,.5); } },
  { x:-11.0, z:-13.3, wand:'hinten', steh:[-11.0,-11.3], treffer:[2.8,2.1,.5], trefferY:.95, baue(g){ /* 6 Wanderkarte am Schuppen */
      box(g,2.8,2.1,.1,0x5a6a50,0,2.0,0); flaeche(g,karteBild(),2.6,1.9,0,2.0,.06); box(g,3.0,.14,.3,HOLZ3,0,3.1,.1); } },
  { x:-12.5, z:6.0, steh:[-12.5,7.8], r:.4, treffer:[2.4,3.0,.8], baue(g){ /* 7 Wegweiser */
      walze(g,.1,2.9,HOLZ2,0,1.45,0); kegel(g,.14,.24,HOLZ3,0,3.0,0); [[.9,ROT],[1.05,WEISS],[1.2,ROT]].forEach(e=>walze(g,.105,.15,e[1],0,e[0],0));
      [[2.6,1],[2.15,-1],[1.7,1]].forEach(e=>{ const s=e[1];
        box(g,1.1,.32,.07,GELB,s*.6,e[0],.1); const sp=rohr(g,.19,.19,.07,GELB,s*1.17,e[0],.1,3); sp.rotation.x=Math.PI/2; sp.rotation.z=s>0?-Math.PI/2:Math.PI/2;
        box(g,.6,.05,.08,0x3a3a40,s*.55,e[0]+.06,.11); box(g,.4,.05,.08,0x3a3a40,s*.45,e[0]-.06,.11); }); } },
  { x:11.5, z:2.5, steh:[11.5,4.2], kasten:[2.6,.9], treffer:[2.6,1.4,.9], baue(g){ /* 8 Blumenkasten */
      box(g,2.5,.55,.8,0xa0703a,0,.45,0); box(g,2.56,.08,.86,0x6a4020,0,.74,0); box(g,2.56,.06,.86,0x6a4020,0,.32,0); [-1.1,1.1].forEach(v=>box(g,.14,.2,.7,HOLZ3,v,.1,0));
      box(g,2.34,.06,.66,0x4a2c12,0,.73,0);
      const F=[0xe85a8a,GELB,WEISS,0x9a7ae8,ORANGE];
      for(let i=0;i<14;i++){ const x=-1.0+i*.155, z=(i%2?.15:-.15), h=.35+(i%3)*.12; strich(g,[x,.74,z],[x,.74+h,z],.02,LAUB3); ball(g,.08,F[i%5],x,.76+h,z); ball(g,.03,0xf2a030,x,.78+h,z+.06); ball(g,.08,LAUB2,x+.04,.85,z,1.3,.5,1); }
      BX.sparsam(g); } },
  { x:-14.6, z:-4.0, steh:[-14.6,-2.0], kasten:[1.3,1.1], treffer:[1.3,2.0,1.1], baue(g){ /* 9 Bienenstock */
      [-1,1].forEach(v=>[-1,1].forEach(w=>box(g,.1,.5,.1,HOLZ3,v*.45,.25,w*.35))); box(g,1.15,.08,.9,HOLZ2,0,.52,0);
      [[GELB,.78],[0x6ab0e0,1.2],[0xe8603a,1.62]].forEach(e=>{ box(g,1.0,.4,.8,e[0],0,e[1],0); box(g,1.02,.04,.82,WEISS,0,e[1]-.2,0); });
      const d=box(g,1.3,.12,1.1,0x3f7a4a,0,1.92,0); d.rotation.x=-.12;
      box(g,.5,.08,.04,0x2a1a08,0,.66,.41); box(g,.62,.04,.22,HELLHOLZ,0,.6,.5);
      [[-.3,.86],[.3,.9],[-.25,1.28],[.28,1.24],[0,1.7]].forEach((e,i)=>{ for(let j=0;j<5;j++){ const a=j*1.257; ball(g,.04,[WEISS,ROSA,WEISS,GELB,WEISS][i],e[0]+Math.cos(a)*.06,e[1]+Math.sin(a)*.06,.41,1,1,.3); } ball(g,.035,ORANGE,e[0],e[1],.42,1,1,.3); }); } },
  { x:14.8, z:-4.5, steh:[14.8,-2.6], r:.55, treffer:[1.1,2.4,1.1], baue(g,k){ /* 10 Postkartenständer, dreht sich langsam */
      walze(g,.42,.08,METALL2,0,.04,0); walze(g,.05,2.1,METALL,0,1.08,0); ball(g,.1,ROT,0,2.2,0);
      const d=lebt(g,0,0,0), K=[kartenBild(0),kartenBild(2)];
      for(let i=0;i<4;i++){ const s=gruppe(d,0,0,0); s.rotation.y=i*Math.PI/2; box(s,.56,1.36,.03,METALL,0,1.3,.24); flaeche(s,K[i%2],.52,1.3,0,1.3,.26); }
      box(d,.62,.04,.62,METALL2,0,.6,0); box(d,.62,.04,.62,METALL2,0,2.0,0);
      k.anim.push(t=>{ d.rotation.y=t*.25; }); } }
];

return { titel:'Die Talstation', breite:B, tiefe:T, himmel:0xd4ecfa, baue, gegenstaende, verstecke };
})();

/* Raum 2: Die Almhütte. Gemütlicher Innenraum aus Holz: Bretterwände mit dunklen Ständern, Dielenboden, Balken oben an den Wänden, warmes Licht.
   Der grüne Kachelofen links knistert (Feuer nur als Leuchten hinter der Glasklappe), daneben der Brennholzstapel und der Schaukelstuhl mit Wolldecke.
   Hinten zwei Fenster mit karierten Vorhängen und Blick auf Almwiese und Berge; durch das rechte Fenster sieht man eine Kuh grasen.
   Leben: die Sennerin schneidet am Tisch Brot, das Zicklein hüpft im Heu, die Katze streicht über den Flickenteppich, der Hütehund schläft im Korb,
   die Glocken am Glockenbrett schwingen leise, das Pendel der Wanduhr schwingt, der Schaukelstuhl schaukelt.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Brennholzstapel) und 10 (Schaukelstuhl) sind neu.
   Ausgang: die schwere Hüttentür mit Eisenbeschlägen in der Rückwand bei x = -3 (wie in 2D links der Mitte). Beim Öffnen schwingt sie nach draußen auf,
   dahinter helles Tageslicht und die Almwiese. Das Zahlenschloss hängt rechts daneben an der Wand. Mitte: Esstisch mit Kind, Käsekessel über der Glut, Wiege, freies Zicklein. */
RAEUME3D.bergexpedition[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, GRUEN, BLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  HEU, HEU2, KAESE, KUHBRAUN, ROSA } = BX;
const B=36, T=27, H=6.4, HINTEN=-13.5, AX=-3;
const KACHEL=0x3f7f62, KACHEL2=0x2a5a44, RINDE=0xd89a3a, BROT=0xb8783a, STAENDER=0x5a3418, MILCH=0xf6f4ee;

const hell=m=>{ m.castShadow=false; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* Bildfläche ohne Licht, Blick nach +z; durch = Lücken durchsichtig */
const schirm=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(durch?{map:tex,transparent:true,alphaTest:.5}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };
const bildMat=tex=>new THREE.MeshLambertMaterial({map:tex});

/* ---------- Bilder ---------- */
/* Blick aus dem Fenster: Himmel, Berge mit Schnee, Almwiese mit Blumen und Zaun */
function almBild(w,h,zaun){
  return bild(w,h,(g)=>{
    const v=g.createLinearGradient(0,0,0,h*.55); v.addColorStop(0,'#5aa2e8'); v.addColorStop(1,'#d4ecfa'); g.fillStyle=v; g.fillRect(0,0,w,h);
    g.fillStyle='rgba(255,255,255,.9)'; [[.18,.14,.05],[.24,.12,.07],[.3,.15,.045],[.72,.1,.04],[.78,.09,.06]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x*w,y*h,r*w,0,7); g.fill(); });
    const berg=(x0,x1,top,farbe)=>{ const m=(x0+x1)/2; g.fillStyle=farbe; g.beginPath(); g.moveTo(x0*w,h*.6); g.lineTo(m*w,top*h); g.lineTo(x1*w,h*.6); g.fill();
      g.fillStyle='#f6f9fc'; g.beginPath(); g.moveTo((m-(x1-x0)*.12)*w,(top+.12)*h); g.lineTo(m*w,top*h); g.lineTo((m+(x1-x0)*.12)*w,(top+.12)*h); g.lineTo((m+.02)*w,(top+.09)*h); g.lineTo(m*w,(top+.13)*h); g.closePath(); g.fill(); };
    berg(-.2,.5,.2,'#8a9ab8'); berg(.3,1.1,.14,'#7a8aa8'); berg(.05,.6,.3,'#9aa8c0');
    g.fillStyle='#4f8a3a'; g.beginPath(); g.moveTo(0,h*.6); g.quadraticCurveTo(w*.3,h*.5,w*.6,h*.58); g.quadraticCurveTo(w*.85,h*.52,w,h*.57); g.lineTo(w,h); g.lineTo(0,h); g.fill();
    g.fillStyle='#2f6a3a'; for(let i=0;i<9;i++){ const x=(i*.13+.04)*w, y=h*(.56+(i%3)*.02), s=h*.08; g.beginPath(); g.moveTo(x,y-s); g.lineTo(x+s*.4,y); g.lineTo(x-s*.4,y); g.fill(); }
    const v2=g.createLinearGradient(0,h*.6,0,h); v2.addColorStop(0,'#7ab84a'); v2.addColorStop(1,'#5a9a34'); g.fillStyle=v2; g.fillRect(0,h*.66,w,h*.34);
    g.fillStyle='#6aa83e'; g.beginPath(); g.moveTo(0,h*.68); g.quadraticCurveTo(w*.5,h*.62,w,h*.68); g.lineTo(w,h*.7); g.lineTo(0,h*.7); g.fill();
    const F=['#ffffff','#f2c14e','#e85a8a','#9a7ae8'];
    for(let i=0;i<90;i++){ g.fillStyle=F[i%4]; g.beginPath(); g.arc(zufall()*w,h*(.7+zufall()*.29),1.5+zufall()*2.5,0,7); g.fill(); }
    if(zaun){ g.fillStyle='#7a5028'; for(let x=6;x<w;x+=w/9) g.fillRect(x,h*.62,w*.012,h*.1); g.fillRect(0,h*.64,w,h*.012); g.fillRect(0,h*.68,w,h*.012); }
  });
}
/* Kuh, die über die Wiese im Fenster zieht: breites Bild, durchsichtig, wird verschoben */
function kuhBild(){
  return bild(1024,256,(g)=>{ [170,680].forEach(cx=>{ g.save(); g.translate(cx,-94); g.scale(1.6,1.6); g.translate(-170,0);
    const x=170, y=150;
    g.fillStyle='#8a5a3a'; g.beginPath(); g.ellipse(x,y,62,32,0,0,7); g.fill();
    g.fillStyle='#f6f2ea'; g.beginPath(); g.ellipse(x-18,y-6,20,14,.3,0,7); g.fill(); g.beginPath(); g.ellipse(x+26,y+8,16,11,0,0,7); g.fill();
    g.fillStyle='#8a5a3a'; [[-44,0],[-26,4],[30,4],[46,0]].forEach(([dx,s])=>g.fillRect(x+dx-5,y+18,10,42-s));
    g.fillStyle='#3a2a1a'; [[-44,0],[-26,4],[30,4],[46,0]].forEach(([dx,s])=>g.fillRect(x+dx-5,y+56-s,10,6));
    g.strokeStyle='#8a5a3a'; g.lineWidth=5; g.beginPath(); g.moveTo(x-60,y-10); g.quadraticCurveTo(x-76,y+10,x-70,y+36); g.stroke();
    g.fillStyle='#8a5a3a'; g.beginPath(); g.ellipse(x+76,y+22,20,15,.9,0,7); g.fill();
    g.fillStyle='#f0c0b0'; g.beginPath(); g.ellipse(x+88,y+36,11,9,.5,0,7); g.fill();
    g.fillStyle='#f6ecd6'; g.beginPath(); g.moveTo(x+70,y+6); g.lineTo(x+62,y-8); g.lineTo(x+74,y+4); g.fill();
    g.fillStyle='#e8b830'; g.beginPath(); g.arc(x+64,y+34,7,0,7); g.fill();
    g.fillStyle='#4a8a2a'; for(let i=0;i<6;i++) g.fillRect(x+82+i*3,y+46,2,10);
    g.restore(); });
  });
}
/* rot-weiß kariert (Vorhänge, Kissen, Tischdecke) */
function karoBild(farbe){
  return bild(128,128,(g)=>{ g.fillStyle='#fbf7ee'; g.fillRect(0,0,128,128); g.fillStyle=farbe||'rgba(200,40,40,.55)';
    for(let i=0;i<8;i++){ g.fillRect(i*16,0,8,128); g.fillRect(0,i*16,128,8); } });
}
/* Wolldecke: grün-rote Streifen mit Fransen */
function deckeBild(){
  return bild(128,128,(g)=>{ g.fillStyle='#3a7a4a'; g.fillRect(0,0,128,128);
    [['#c83a2a',10,14],['#f2d890',34,6],['#c83a2a',52,14],['#f2d890',78,6],['#c83a2a',96,14]].forEach(([c,y,hh])=>{ g.fillStyle=c; g.fillRect(0,y,128,hh); });
    g.fillStyle='rgba(255,255,255,.12)'; for(let i=0;i<128;i+=4) g.fillRect(i,0,1,128); });
}
/* grüne Kacheln mit hellem Glanz */
function kachelBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#1e4434'; g.fillRect(0,0,256,256);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=c*64, y=r*64, v=g.createRadialGradient(x+24,y+22,4,x+32,y+32,40); v.addColorStop(0,'#7ac8a0'); v.addColorStop(.5,'#3f8a66'); v.addColorStop(1,'#2a6a4c');
      g.fillStyle=v; g.fillRect(x+3,y+3,58,58); g.strokeStyle='rgba(240,220,150,.5)'; g.lineWidth=2; g.beginPath(); g.arc(x+32,y+32,14,0,7); g.stroke(); } });
}
/* Flickenteppich: bunte Streifen */
function flickenBild(){
  return bild(256,512,(g)=>{ const F=['#c83a2a','#3a6aa8','#e8c060','#5a9a4a','#e8e0cc','#a85a8a','#d87a3a'];
    let y=0, i=0; while(y<512){ const hh=14+Math.floor(zufall()*26); g.fillStyle=F[i%F.length]; g.fillRect(0,y,256,hh);
      g.fillStyle='rgba(255,255,255,.12)'; for(let x=0;x<256;x+=6) g.fillRect(x,y,3,hh); y+=hh; i+=1+Math.floor(zufall()*3); }
    g.fillStyle='#f4ecd6'; for(let y2=0;y2<512;y2+=6){ g.fillRect(0,y2,6,3); g.fillRect(250,y2,6,3); } });
}
/* Kräutertafel: helles Brett mit fünf gemalten Kräutern (ohne Schrift) */
function kraeuterBild(){
  return bild(384,320,(g)=>{ g.fillStyle='#ead8ac'; g.fillRect(0,0,384,320);
    g.fillStyle='rgba(140,100,50,.12)'; for(let i=0;i<18;i++) g.fillRect(0,i*18+4,384,3);
    g.strokeStyle='#7a5028'; g.lineWidth=8; g.strokeRect(6,6,372,308);
    const kraut=(x,y,blatt,bluete,form)=>{ g.strokeStyle='#3a7a2a'; g.lineWidth=4; g.beginPath(); g.moveTo(x,y+80); g.lineTo(x,y-40); g.stroke();
      for(let i=0;i<4;i++){ const yy=y+60-i*28, s=i%2?1:-1; g.fillStyle=blatt; g.beginPath(); g.ellipse(x+s*16,yy,form?18:12,form?7:10,s*.5,0,7); g.fill(); }
      g.fillStyle=bluete; for(let i=0;i<5;i++){ g.beginPath(); g.arc(x+Math.cos(i*1.26)*9,y-46+Math.sin(i*1.26)*9,7,0,7); g.fill(); }
      g.fillStyle='#f6e070'; g.beginPath(); g.arc(x,y-46,5,0,7); g.fill(); };
    kraut(70,120,'#5aa04a','#ffffff',1); kraut(190,110,'#4a8a3a','#9a7ae8',0); kraut(310,120,'#6ab04a','#f2c14e',1);
    kraut(130,230,'#4a9a3a','#e85a8a',0); kraut(250,230,'#5aa04a','#ffffff',0); });
}
/* Bilderrahmen mit gemaltem Berg, Blick nach +z */
function rahmen(par,x,y,z,dreh,w,h){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; box(g,w+.24,h+.24,.08,HOLZ3,0,y,.05); box(g,w+.08,h+.08,.1,GOLD,0,y,.05);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),bildMat(almBild(256,192,false))); m.position.set(0,y,.11); g.add(m); return g;
}
/* Lichtfleck vom Fenster auf dem Boden */
function fleckBild(){
  return bild(128,128,(g)=>{ const v=g.createRadialGradient(64,64,6,64,64,64); v.addColorStop(0,'rgba(255,236,180,.5)'); v.addColorStop(1,'rgba(255,236,180,0)'); g.fillStyle=v; g.fillRect(0,0,128,128);
    g.globalCompositeOperation='destination-out'; g.fillStyle='rgba(0,0,0,.5)'; g.fillRect(60,0,8,128); g.fillRect(0,60,128,8); });
}

/* ---------- Kleinteile ---------- */
/* Fenster mit Rahmen, Sprossen, karierten Vorhängen und Geranien, Blick nach +z. kuh: Kuh zieht vorbei (Rückgabe der Kuh-Ebene) */
function fenster(par,k,x,z,dreh,kuh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const Y=2.75, W=2.4, HH=1.9;
  schirm(g,almBild(256,200,!kuh),W-.1,HH-.1,0,Y,.03);
  let schicht=null;
  if(kuh){ const t=kuhBild(); t.wrapS=THREE.RepeatWrapping; t.repeat.set(1/3,1); schicht=schirm(g,t,W-.1,HH-.1,0,Y,.04,true); schicht.renderOrder=2;
    k.anim.push(tt=>{ t.offset.x=((tt*.012)%1+1)%1; }); }
  const r=gruppe(g,0,0,0);
  [-1,1].forEach(s=>{ box(r,.16,HH+.2,.22,HOLZ3,s*(W/2+.02),Y,.1); box(r,W+.36,.16,.22,HOLZ3,0,Y+s*(HH/2+.02),.1); });
  box(r,.07,HH,.08,HOLZ3,0,Y,.08); box(r,W,.07,.08,HOLZ3,0,Y+.15,.08);
  box(r,W+.6,.1,.42,HOLZ,0,Y-HH/2-.12,.2); box(r,W+.2,.24,.24,HOLZ2,0,Y-HH/2-.05,.36);
  [-.8,-.27,.27,.8].forEach((px,i)=>{ ball(r,.13,LAUB3,px,Y-HH/2+.12,.36,1.4,.8,1); [-1,0,1].forEach(j=>ball(r,.07,i%2?ROT:0xe85a8a,px+j*.1,Y-HH/2+.24+(j?0:.05),.38+j*.02)); });
  box(r,W+1.2,.05,.05,METALL2,0,Y+HH/2+.32,.25); [-1,1].forEach(s=>ball(r,.06,GOLD,s*(W/2+.6),Y+HH/2+.32,.25));
  verschmelze(r);
  const vm=new THREE.MeshLambertMaterial({map:karoBild(),side:THREE.DoubleSide});
  [-1,1].forEach(s=>{ const v=new THREE.Mesh(new THREE.PlaneGeometry(.62,HH+.4,6,1),vm), p=v.geometry.attributes.position;
      for(let i=0;i<p.count;i++) p.setZ(i,Math.sin(p.getX(i)*15)*.04); v.geometry.computeVertexNormals(); v.position.set(s*(W/2+.28),Y+.08,.22); g.add(v);
      box(g,.08,.12,.08,ROT,s*(W/2+.28),Y-.25,.27); });
  const v2=new THREE.Mesh(new THREE.PlaneGeometry(W+1.1,.34),vm); v2.position.set(0,Y+HH/2+.2,.27); g.add(v2);
  ohneSchatten(g); return { g, schicht };
}
/* Bank mit Sitzfläche entlang x */
function bank(par,x,z,dreh,L,kissen){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,L,.1,.5,HOLZ,0,.48,0); [-1,1].forEach(s=>{ box(g,.12,.46,.44,HOLZ2,s*(L/2-.25),.24,0); });
  box(g,L-.5,.06,.06,HOLZ3,0,.18,0);
  if(kissen) [-1,1].forEach(s=>box(g,.6,.1,.4,kissen,s*L*.25,.58,0));
  return g;
}
/* Laterne mit warmem Leuchten, Fuß bei (x,y,z) */
function laterne(par,x,y,z){
  const g=gruppe(par,x,y,z), glas=mat(0xfff4c8,{transparent:true,opacity:.28,depthWrite:false});
  walze(g,.17,.04,METALL2,0,.02,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>box(g,.025,.44,.025,METALL2,a*.12,.25,b*.12));
  [-1,1].forEach(s=>{ box(g,.24,.4,.01,glas,0,.25,s*.12); box(g,.01,.4,.24,glas,s*.12,.25,0); });
  hell(ball(g,.08,mat(0xfff0b0,{emissive:0xffd070}),0,.22,0)); walze(g,.17,.04,METALL2,0,.48,0); kegel(g,.19,.14,METALL2,0,.57,0); ring(g,.07,.012,METALL,0,.7,0);
  return g;
}

/* ---------- Ausgang: die Hüttentür ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN, BR=2.6, HO=3.7;
  /* draußen: Almwiese im Sonnenlicht (erst beim Öffnen sichtbar) */
  const aussen=gruppe(hinten,0,0,0);
  box(aussen,7,.1,7,0x6aa83e,AX,-.04,Z-3.6); box(aussen,1.4,.02,6,0xb8a070,AX,.02,Z-3.4);
  [[-2.2,-2],[1.8,-2.6],[-1.6,-4.4],[2.4,-4.8],[-.6,-5.6]].forEach(([dx,dz],i)=>{ ball(aussen,.22,LAUB2,AX+dx,.12,Z+dz,1.3,.6,1.2); ball(aussen,.06,[WEISS,GELB,0xe85a8a][i%3],AX+dx,.28,Z+dz); });
  schirm(aussen,almBild(512,384,true),12,8,AX,3.0,Z-6.8);
  verschmelze(aussen); aussen.visible=false;
  /* fester Rahmen: dicke Pfosten, Sturz mit Zierbrett, Schwelle */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>{ box(r,.34,HO+.3,.62,HOLZ3,AX+s*(BR/2+.17),(HO+.3)/2,Z+.12); });
  box(r,BR+1.1,.4,.66,HOLZ3,AX,HO+.32,Z+.12); box(r,BR+1.5,.14,.3,HOLZ,AX,HO+.6,Z+.3); box(r,BR+.4,.08,.7,HOLZ2,AX,.04,Z+.1);
  [-1,1].forEach(s=>{ ball(r,.09,HOLZ2,AX+s*.9,HO+.32,Z+.46); }); box(r,.9,.18,.05,ROT,AX,HO+.32,Z+.46);
  verschmelze(r);
  /* kleine Türglocke am Rahmen */
  BX.kuhglocke(hinten,AX+BR/2+.55,HO-.2,Z+.35,.9);
  /* das Türblatt: Scharniere links, schwingt nach draußen */
  const s=gruppe(hinten,AX-BR/2,0,Z+.08); s.userData.lebendig=true;
  const w=gruppe(s,0,0,0);
  for(let i=0;i<5;i++) box(w,BR/5-.02,HO,.16,i%2?0x8a5a30:0x7a4e28,(i+.5)*BR/5,HO/2,0);
  [.6,HO-.6].forEach(y=>box(w,BR-.1,.22,.08,HOLZ3,BR/2,y,.1));
  const d=box(w,.2,Math.hypot(BR-.4,HO-1.4),.07,HOLZ3,BR/2,HO/2,.1); d.rotation.z=-Math.atan2(BR-.4,HO-1.4);
  [.6,HO-.6].forEach(y=>{ box(w,BR*.7,.12,.04,0x2a2a2e,BR*.35,y,.16); [.2,.6,1.0,1.4].forEach(px=>ball(w,.04,0x4a4a50,px,y,.19)); });
  box(w,.3,.5,.04,0x2a2a2e,BR-.35,HO*.45,.15); ring(w,.13,.025,0x2a2a2e,BR-.35,HO*.45-.25,.2); ball(w,.05,0x4a4a50,BR-.35,HO*.45,.19);
  verschmelze(w);
  /* Zahlenschloss rechts daneben auf einer Holzplatte, gut sichtbar */
  const zs=gruppe(hinten,AX+2.7,0,Z);
  box(zs,1.5,1.4,.1,HOLZ2,0,1.95,.06); box(zs,1.6,.1,.14,HOLZ3,0,2.68,.08); box(zs,1.6,.1,.14,HOLZ3,0,1.22,.08);
  const sl=BX.zahlenschloss(zs,0,1.92,.25); sl.scale.setScalar(1.3); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX+2.7,1.95,Z+.7,1.4);
  const licht=new THREE.PointLight(0xfff2d8,0,13,1.5); licht.position.set(AX,2.6,Z-1.6); sc.add(licht);
  k.kasten(AX,Z+.3,BR+.8,.8);
  return ausgang(k,{ name:'Hüttentür', einfach:'Tür', steh:[AX+.4,-11.3], durch:[AX,-17.6],
    treffer:{x:AX+.8,y:2.0,z:-13.0,b:5.2,h:4.2,t:1.2}, schildOben:[AX,4.9,-12.9], glanz:[AX+2.7,2.0,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      s.rotation.y=q*1.45; aussen.visible=auf>.02; licht.intensity=1.7*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.3+Math.sin((t||0)*3)*.15); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=BX.huelle(k,{ B,T,H, himmelLicht:0xffe8c4, grund:0x6a4426, staerke:.78, sonne:0xffe0b0, sonneStaerke:.36,
    wandBild:BX.bretterBild([172,122,74],'#3e2814'), bodenBild:BX.dielenBild([150,104,60],'#2e1a0a'), bodenWdh:[B/7,T/7],
    leiste:HOLZ3, sockel:1.0, sockelFarbe:HOLZ2, oeffnung:{x:AX,b:2.9,h:3.9} });
  sc.background=new THREE.Color(0x1a120a);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: dunkle Ständer, Balken oben mit Balkenköpfen ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  [-17.6,-12.2,-7.6,.8,4.9,11.6,17.6].forEach(x=>box(dh,.34,H,.3,STAENDER,x,H/2,HINTEN+.12));
  [-13.2,-7.6,-1.8,4.2,9.6,13.2].forEach(z=>box(dl,.3,H,.34,STAENDER,-B/2+.12,H/2,z));
  [-13.2,-7.6,-1.0,6.6,9.4,13.2].forEach(z=>box(dr,.3,H,.34,STAENDER,B/2-.12,H/2,z));
  box(dh,B,.45,.5,STAENDER,0,H-.3,HINTEN+.25); box(dl,.5,.45,T,STAENDER,-B/2+.25,H-.3,0); box(dr,.5,.45,T,STAENDER,B/2-.25,H-.3,0);
  [-15,-10,-5,0,5,10,15].forEach(x=>box(dh,.34,.34,.8,HOLZ3,x,H-.75,HINTEN+.4));
  [-10,-5,0,5,10].forEach(z=>{ box(dl,.8,.34,.34,HOLZ3,-B/2+.4,H-.75,z); box(dr,.8,.34,.34,HOLZ3,B/2-.4,H-.75,z); });
  /* Garderobe links neben der Tür: Hakenleiste mit Hut, Jacke und Rucksack */
  { const q=gruppe(dh,-10.0,0,HINTEN); box(q,2.0,.16,.1,HOLZ,0,2.75,.08); [-.7,0,.7].forEach(x=>{ strich(q,[x,2.72,.12],[x,2.82,.3],.03,HOLZ3); });
    ball(q,.3,0x4a6a3a,-.7,2.6,.35,1,.35,1); walze(q,.18,.2,0x4a6a3a,-.7,2.74,.35); walze(q,.185,.05,ROT,-.7,2.68,.35);
    box(q,.55,1.1,.18,0xc83a2a,0,2.2,.3); box(q,.6,.25,.2,0xc83a2a,0,2.72,.3); [-1,1].forEach(s=>box(q,.14,.9,.16,0xc83a2a,s*.33,2.25,.3));
    box(q,.5,.62,.3,0xf2a21a,.72,2.2,.3); box(q,.42,.22,.08,0xd88a10,.72,2.05,.47); [-1,1].forEach(s=>box(q,.05,.5,.04,DUNKEL,.72+s*.15,2.3,.47)); }
  /* Tellerbord links an der Wand: aufrechte Teller und Krüge */
  { const q=gruppe(dl,-B/2,0,-10.4); q.rotation.y=Math.PI/2; box(q,3.0,.08,.36,HOLZ,0,3.3,.2); box(q,3.0,.08,.3,HOLZ,0,4.3,.18); [-1.4,1.4].forEach(x=>box(q,.08,1.2,.36,HOLZ2,x,3.8,.2));
    [-1.05,-.35,.35,1.05].forEach((x,i)=>{ const t=walze(q,.26,.04,i%2?0xf4ecd6:0x3a6aa8,x,3.62,.12); t.rotation.x=Math.PI/2-.15; walze(q,.18,.045,i%2?0x3a6aa8:0xf4ecd6,x,3.62,.14).rotation.x=Math.PI/2-.15; });
    [-1.0,-.3,.4,1.1].forEach((x,i)=>{ ball(q,.14,[0xc8683a,0x3a6aa8,0xe8dcb8,0xc8683a][i],x,4.5,.18,1,1.2,1); walze(q,.07,.12,[0xc8683a,0x3a6aa8,0xe8dcb8,0xc8683a][i],x,4.7,.18); }); }
  /* Trockenkräuter-Bündel an einer Stange (links) */
  { const q=gruppe(dl,-B/2,0,2.2); q.rotation.y=Math.PI/2; box(q,2.6,.08,.08,HOLZ3,0,4.3,.3); [-1.3,1.3].forEach(x=>box(q,.08,.3,.3,HOLZ3,x,4.3,.15));
    [-1.0,-.5,0,.5,1.0].forEach((x,i)=>{ strich(q,[x,4.28,.3],[x,4.05,.3],.012,0xe8dcb4); const c=[0x6a8a4a,0x8a9a5a,0x5a7a3a,0x9aa06a,0x7a8a40][i];
      kegel(q,.16,.55,c,x,3.8,.3).rotation.x=Math.PI; ball(q,.06,[WEISS,0x9a7ae8,GELB,0xe85a8a,WEISS][i],x,3.55,.33); box(q,.1,.06,.1,ROT,x,4.07,.3); }); }
  /* Schneeschuhe an der Wand (links vorn) */
  { const q=gruppe(dl,-B/2,0,11.4); q.rotation.y=Math.PI/2; [-.35,.35].forEach((x,i)=>{ const o=ring(q,.3,.04,HOLZ2,x,2.9,.12); o.scale.set(1,1.6,1); o.rotation.z=(i?-1:1)*.12;
      [-.2,0,.2].forEach(y=>box(q,.5,.025,.02,0xd8c8a0,x,2.9+y*1.6,.12)); box(q,.22,.18,.05,0x7a4a28,x,2.9,.15); }); }
  /* Holzrechen an zwei Haken (rechts), ohne Spitzen: kurze runde Zinken */
  { const q=gruppe(dr,B/2,0,.6); q.rotation.y=-Math.PI/2; [-1.2,.4].forEach(x=>strich(q,[x,4.0,.04],[x,4.0,.2],.03,DUNKEL));
    quer(walze(q,.04,2.6,HELLHOLZ,-.2,4.1,.12)); box(q,.12,.9,.12,HELLHOLZ,1.12,4.1,.12);
    for(let i=0;i<6;i++){ const y=3.72+i*.15; walze(q,.025,.1,HELLHOLZ,1.12,y,.22).rotation.x=Math.PI/2; } }
  /* Bilder mit gemalten Bergen */
  rahmen(dh,14.6,3.9,HINTEN,0,1.7,1.25); rahmen(dr,B/2,3.5,8.2,-Math.PI/2,1.4,1.05); rahmen(dl,-B/2,3.6,7.0,Math.PI/2,1.2,.9);
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Fenster: zwei hinten (rechts mit Kuh), eins rechts ---------- */
  fenster(hinten,k,-14.6,HINTEN,0,false);
  fenster(hinten,k,7.6,HINTEN,0,true);
  fenster(rechts,k,B/2,-10.6,-Math.PI/2,false);
  { const fl=fleckBild(); [[-14.6,-11.2],[7.6,-11.2],[15.6,-10.6]].forEach(([x,z])=>{
      const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.0),new THREE.MeshBasicMaterial({map:fl,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.rotation.x=-Math.PI/2; m.position.set(x,.03,z); sc.add(m); }); }

  /* ---------- Wanduhr rechts vorn: Pendel schwingt ---------- */
  { const q=gruppe(rechts,B/2,0,11.4); q.rotation.y=-Math.PI/2;
    box(q,.9,1.2,.3,HOLZ2,0,3.9,.15); kegel(q,.62,.5,HOLZ3,0,4.75,.15).rotation.y=Math.PI/4; walze(q,.32,.04,CREME,0,4.0,.31).rotation.x=Math.PI/2;
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(q,.03,.06,.02,SCHWARZ,Math.sin(a)*.26,4.0+Math.cos(a)*.26,.34); }
    box(q,.025,.2,.02,SCHWARZ,0,4.09,.35); const z2=box(q,.025,.15,.02,SCHWARZ,.05,4.0,.355); z2.rotation.z=-1.2;
    box(q,.5,.9,.06,HOLZ3,0,2.95,.05); verschmelze(q);
    const p=lebt(q,0,3.4,.12); strich(p,[0,0,0],[0,-.85,0],.015,GOLD); walze(p,.12,.04,GOLD,0,-.9,0).rotation.x=Math.PI/2;
    [[-.12,2.7],[.12,2.85]].forEach(([x,y])=>{ walze(q,.05,.26,HOLZ3,x,y,.12); strich(q,[x,y+.13,.12],[x,3.35,.12],.008,SCHWARZ); });
    k.anim.push(t=>{ p.rotation.z=Math.sin(t*2.6)*.3; }); ohneSchatten(q); }

  /* ---------- Flickenteppich in der Mitte (flach) ---------- */
  { const t=new THREE.Mesh(new THREE.PlaneGeometry(5.8,8.6),bildMat(flickenBild())); t.rotation.x=-Math.PI/2; t.rotation.z=Math.PI/2; t.position.set(-4.5,.022,3.5); t.receiveShadow=true; sc.add(t); }

  { const t=new THREE.Mesh(new THREE.CircleGeometry(1.8,32),bildMat(flickenBild())); t.scale.x=1.5; t.rotation.x=-Math.PI/2; t.position.set(3.2,.022,10.4); t.receiveShadow=true; sc.add(t); }

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Tisch mit Bank (Sennerin steht dahinter), karierte Tischdecke in der Mitte */
  { const q=gruppe(v,8.5,0,5.0); box(q,3.4,.12,1.4,HOLZ,0,.86,0); [-1,1].forEach(a=>[-1,1].forEach(b=>box(q,.14,.8,.14,HOLZ2,a*1.5,.4,b*.55))); box(q,3.0,.08,.08,HOLZ3,0,.25,0);
    bank(q,0,1.55,0,3.2,null); }
  bank(v,-17.2,10.7,Math.PI/2,3.4,0x3a6aa8); k.kasten(-17.2,10.7,.8,3.6);
  { const d=new THREE.Mesh(GEO.box,bildMat(deckeBild())); d.scale.set(.5,.12,1.1); d.position.set(-17.2,.6,11.6); v.add(d); }
  k.kasten(8.5,5.55,3.6,2.7);
  /* Spinnrad hinten links */
  { const q=gruppe(v,-15.4,0,-10.4); q.rotation.y=.5; box(q,1.2,.1,.36,HOLZ,0,.55,0); [[-.5,-1],[.5,-1],[0,1]].forEach(([x,s])=>strich(q,[x,.55,0],[x*1.2,0,s*.25],.035,HOLZ2));
    strich(q,[.2,.6,0],[.2,1.3,0],.03,HOLZ2); ring(q,.42,.03,HOLZ2,.2,1.3,.0); for(let i=0;i<6;i++){ const a=i*Math.PI/3; strich(q,[.2,1.3,0],[.2+Math.cos(a)*.42,1.3+Math.sin(a)*.42,0],.012,HOLZ3); }
    strich(q,[-.45,.6,0],[-.45,1.15,0],.03,HOLZ2); ball(q,.12,0xe8dcc0,-.45,1.2,0,1,1.4,1); k.kreis(-15.4,-10.4,.7); }
  /* Rodelschlitten vorn rechts */
  { const q=gruppe(v,14.2,0,11.4); q.rotation.y=.2; [-1,1].forEach(s=>{ box(q,.06,.08,1.9,HOLZ3,s*.32,.05,0); strich(q,[s*.32,.05,.95],[s*.32,.35,1.05],.03,HOLZ3); [-.6,.6].forEach(z=>box(q,.05,.38,.05,HOLZ2,s*.32,.24,z)); });
    [-.6,-.3,0,.3,.6].forEach(z=>box(q,.74,.05,.2,0xc87a3a,0,.44,z)); k.kasten(14.2,11.4,1.2,2.2); }
  /* großer Esstisch mit vier Stühlen (hohe Lehne mit Herz) auf dem Flickenteppich */
  { const q=gruppe(v,-4.5,0,3.5); box(q,3.6,.14,1.6,HOLZ,0,.86,0); [-1,1].forEach(a=>[-1,1].forEach(b=>box(q,.16,.8,.16,HOLZ2,a*1.6,.4,b*.62))); box(q,3.2,.1,.1,HOLZ3,0,.22,0);
    [[-.85,-1],[.85,-1],[-.85,1],[.85,1]].forEach(([x,sg])=>{ const c=gruppe(q,x,0,sg*1.2); c.rotation.y=sg>0?Math.PI:0; box(c,.62,.08,.56,HOLZ,0,.5,0);
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(c,.07,.48,.07,HOLZ2,a*.25,.24,b*.22))); box(c,.62,.8,.08,HOLZ2,0,1.0,-.26); ball(c,.09,ROT,0,1.15,-.21,1,.9,.4); box(c,.5,.08,.4,0xc83a2a,0,.57,.02); });
    [-1.2,-.4,.4,1.2].forEach((x,i)=>{ walze(q,.22,.03,0xf4ecd6,x,.95,i%2?.45:-.45); walze(q,.14,.032,0x3a6aa8,x,.955,i%2?.45:-.45); });
    rohr(q,.32,.2,.18,HELLHOLZ,0,1.02,0,16); [[-.12,0],[.1,.08],[.02,-.12],[.14,-.06],[-.06,.12]].forEach(([x,z],i)=>ball(q,.09,i%2?0xd83a2a:0x8ac040,x,1.13,z));
    walze(q,.08,.3,0x6a9ac8,1.0,1.08,0); [-1,0,1].forEach(j=>{ strich(q,[1.0,1.2,0],[1.0+j*.1,1.45,j*.05],.012,LAUB3); ball(q,.06,[WEISS,GELB,0x9a7ae8][j+1],1.0+j*.1,1.47,j*.05); }); }
  k.kasten(-4.5,3.5,4.0,3.6);
  /* Käsekessel aus Kupfer über der Glut (keine Flammen), Kesselgalgen an der Wand */
  { const q=gruppe(v,-16.2,0,5.4); walze(q,1.0,.3,0x8a857e,0,.15,0);
    for(let i=0;i<12;i++){ const a=i*.5236; ball(q,.24,i%2?0x9a958e:0x7a756e,Math.cos(a)*1.0,.3,Math.sin(a)*1.0,1,.7,1); }
    hell(walze(q,.78,.04,mat(0xa8441a,{emissive:0x5a1804}),0,.32,0)); [[-.3,.1],[.2,-.25],[.25,.3],[-.1,-.35]].forEach(([x,z])=>ball(q,.12,0x3a2a20,x,.36,z,1.2,.5,1));
    box(q,.24,3.1,.24,HOLZ2,-1.15,1.55,0); box(q,1.45,.18,.18,HOLZ2,-.48,2.95,0); strich(q,[-1.05,2.3,0],[-.45,2.9,0],.06,HOLZ3);
    walze(q,.025,.55,METALL2,0,2.6,0); ring(q,.74,.025,METALL2,0,1.58,0,Math.PI);
    rohr(q,.76,.56,.82,0xc8743a,0,1.16,0,20); walze(q,.78,.06,0xa85a28,0,1.56,0); walze(q,.7,.02,MILCH,0,1.55,0); }
  k.kasten(-16.3,5.4,2.6,2.4);
  /* bemalte Bauerntruhe an der linken Wand */
  { const q=gruppe(v,-17.0,0,-7.8); q.rotation.y=Math.PI/2; box(q,1.8,.8,.9,0x2a5a8a,0,.45,0); box(q,1.9,.14,.98,0x1f4a74,0,.9,0); box(q,1.9,.1,.98,HOLZ3,0,.05,0);
    [-.5,.5].forEach(x=>{ box(q,.62,.5,.02,0xf4ecd6,x,.45,.46); ball(q,.1,ROT,x,.47,.48,1,1,.3); [0,1,2,3].forEach(j=>ball(q,.06,j%2?GELB:0xe85a8a,x+Math.cos(j*1.57)*.16,.47+Math.sin(j*1.57)*.14,.48,1,1,.3)); });
    box(q,.16,.2,.04,GOLD,0,.72,.47); }
  k.kasten(-17.0,-7.8,1.0,1.9);
  /* Holzpfosten, der das Dach trägt (mit Kopfbändern), rechts hinten aus dem Blick zur Tür */
  [[11.0,-3.6]].forEach(([x,z])=>{ const q=gruppe(sc,x,0,z); box(q,.42,H,.42,STAENDER,0,H/2,0); box(q,.6,.2,.6,HOLZ3,0,.1,0);
    [-1,1].forEach(s=>{ const b2=box(q,.16,1.2,.16,STAENDER,s*.4,H-.85,0); b2.rotation.z=s*.75; });
    verschmelze(q); k.kreis(x,z,.36); k.verdecker(q,x,z,.5); });
  ohneSchatten(v); verschmelze(v);

  /* ---------- Tisch gedeckt: Brot, Käse, Krug, Laterne ---------- */
  { const q=gruppe(sc,8.5,.92,5.0);
    const tdm=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.2),new THREE.MeshLambertMaterial({map:karoBild()})); tdm.rotation.x=-Math.PI/2; tdm.position.set(.2,.005,0); q.add(tdm);
    box(q,.7,.05,.45,HELLHOLZ,-.9,.03,.1); ball(q,.24,BROT,-.95,.14,.1,1.3,.6,.9); [-.1,.05].forEach(dx=>box(q,.03,.08,.36,0xe8c890,-.95+dx*3,.2,.1));
    box(q,.6,.05,.4,HELLHOLZ,.35,.03,.15); walze(q,.22,.18,KAESE,.35,.14,.15); box(q,.3,.16,.18,KAESE,.55,.13,.28).rotation.y=.4;
    ball(q,.15,0xc8683a,1.2,.17,-.2,1,1.2,1); walze(q,.07,.12,0xc8683a,1.2,.34,-.2); ring(q,.08,.02,0xc8683a,1.32,.2,-.2).rotation.y=0;
    [-.4,.9].forEach(x=>{ walze(q,.06,.12,0xf4ecd6,x,.06,.4); walze(q,.05,.01,MILCH,x,.12,.4); });
    laterne(q,-.2,.02,-.35); verschmelze(q); }
  /* zwei warme Grundlichter, die Laterne am Tisch (mit Ofen und Tür fünf Punktlichter) */
  [[-4,5.2,-4,.55,20],[2,5.2,6,.5,20]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffdca0,i,d,1.5); l.position.set(x,y,z); sc.add(l); });
  { const l=new THREE.PointLight(0xffd890,.6,9,1.5); l.position.set(8.3,1.6,4.6); sc.add(l); const gl=schein(sc,'rgba(255,225,150,.55)',8.3,1.15,4.65,1.2); gl.renderOrder=3;
    k.anim.push(t=>{ l.intensity=.6+Math.sin(t*2.3)*.05; const s=1.2+Math.sin(t*2.3)*.06; gl.scale.set(s,s,1); }); }

  /* Glutschein und Dampf über dem Käsekessel */
  { const gl=schein(sc,'rgba(255,120,40,.35)',-16.2,.5,5.4,2.2); gl.renderOrder=3; const dm=mat(0xffffff,{transparent:true,opacity:.35,depthWrite:false}), D=[];
    for(let i=0;i<7;i++){ const b=ball(sc,.22,dm,-16.2,1.8,5.4); b.castShadow=false; D.push(b); }
    k.anim.push(t=>{ gl.scale.setScalar(2.1+Math.sin(t*4.3)*.15); D.forEach((b,i)=>{ const u=(t*.35+i/7)%1; b.position.set(-16.2+Math.sin(t*.7+i*2)*.3*u,1.7+u*1.9,5.4+Math.cos(t*.6+i)*.25*u); b.scale.setScalar(.15+u*.35); b.material.opacity=.35; }); }); }
  /* Wiege mit Decke und Teddy, schaukelt leise */
  { const q=gruppe(sc,-8.2,0,10.2); q.rotation.y=.3; const w=lebt(q,0,0,0);
    [-.55,.55].forEach(x=>{ const P=[-.45,-.22,0,.22,.45].map(z=>[x,.05+z*z*.5,z]); for(let i=0;i<4;i++) strich(w,P[i],P[i+1],.04,HOLZ3); box(w,.06,.75,.7,HOLZ2,x,.5,0); });
    box(w,1.1,.06,.62,HOLZ,0,.3,0); [-1,1].forEach(z=>box(w,1.16,.42,.05,HOLZ,0,.5,z*.32)); [-1,1].forEach(z=>ball(w,.07,ROT,0,.55,z*.35,1,1,.4));
    const dk=new THREE.Mesh(GEO.box,bildMat(karoBild('rgba(60,110,190,.5)'))); dk.scale.set(.8,.1,.56); dk.position.set(.1,.58,0); w.add(dk);
    ball(w,.16,WEISS,-.38,.62,0,1,.6,1.4); ball(w,.12,0xb8864a,-.25,.72,.05); [-1,1].forEach(z=>ball(w,.05,0xb8864a,-.25,.82,.05+z*.08));
    k.anim.push(t=>{ w.rotation.z=Math.sin(t*1.1)*.07; }); k.kreis(-8.2,10.2,.85); }

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  /* Sennerin hinter dem Tisch: schneidet Brot, schaut sich um */
  { const f=BX.person(k,leute,8.0,3.55,0,{ farbe:0x3a6a4a, rock:true, haar:0x8a5a2a, kappe:0xc83a2a, ruhig:true });
    const sch=gruppe(f.rumpf,0,0,0); rohr(sch,.27,.42,.75,0xf4ecd6,0,.75,.06,14); box(sch,.38,.4,.04,0xf4ecd6,0,1.2,.27); verschmelze(sch);
    const m=gruppe(f.armR,.18,-.68,.12); ball(m,.13,0xc8683a,0,0,0,1,1.25,1); walze(m,.07,.1,0xc8683a,0,.18,0); kegel(m,.04,.12,0xc8683a,0,.2,.1).rotation.x=1.2; 
    k.kreis(8.0,3.55,.45);
    k.anim.push(t=>{ f.armR.rotation.x=-1.0+Math.sin(t*.9)*.12; m.rotation.x=Math.max(0,Math.sin(t*.9))*.6; f.armL.rotation.x=-.75; f.kopf.rotation.x=.25+Math.sin(t*.6)*.05; f.kopf.rotation.y=Math.sin(t*.4)*.35; }); }
  /* Katze streicht über den Flickenteppich */
  katze(k,[[-9.5,7.2],[-5,7.8],[-1,6.8],[1.5,5],[0,.5],[-2,-.5],[-7.5,.8],[-8.5,4]],1.1);
  /* Kind am Esstisch löffelt Milchsuppe */
  { const f=BX.kind(k,leute,-7.0,3.5,Math.PI/2,{ farbe:0xf2a21a, haar:0xe8c060, ruhig:true }); k.kreis(-7.0,3.5,.4);
    const l=gruppe(f.armR,.16,-.66,.1); box(l,.03,.03,.3,HELLHOLZ,0,0,.12); ball(l,.05,HELLHOLZ,0,0,.28,1,.4,1);
    k.anim.push(t=>{ f.armR.rotation.x=-1.0+Math.sin(t*2.2)*.25; f.armL.rotation.x=-.7; f.kopf.rotation.x=.15+Math.sin(t*2.2)*.06; f.kopf.rotation.y=Math.sin(t*.5)*.3; }); }
  /* zweites Zicklein läuft frei durch die Mitte */
  { const z=gruppe(sc,0,0,0); BX.ziege(k,z,0,0,0,{ gr:.75, phase:1.7 }); laeufer(k,z,[[0,-1.5],[3.5,-3.8],[7.5,-1.5],[6,1.8],[1.5,1.5]],1.0,0,5); }
  /* Hütehund schläft im Korb vorn (atmet, wedelt ab und zu) */
  { const q=gruppe(leute,-2.8,0,11.6); rohr(q,.75,.62,.32,0xb8864a,0,.16,0,18,true); walze(q,.64,.05,0xa87a40,0,.04,0); ring(q,.73,.06,0x9a6a34,0,.32,0).rotation.x=Math.PI/2;
    walze(q,.6,.08,0x3a6aa8,0,.1,0); verschmelze(q);
    const hund=lebt(q,0,.12,0), rumpf=lebt(hund,0,0,0); ball(rumpf,.36,0x2a2420,0,.22,0,1.3,.62,.9); ball(rumpf,.2,WEISS,.25,.18,.18,1,.7,.8);
    ball(hund,.18,0x2a2420,.4,.22,-.2,1.1,.9,1); ball(hund,.1,WEISS,.55,.18,-.24,1,.7,.9); ball(hund,.04,SCHWARZ,.63,.2,-.25); [-1,1].forEach(s=>ball(hund,.08,0x2a2420,.36,.36,-.2+s*.1,.6,1,.5));
    const sw=lebt(hund,-.42,.22,.1); strich(sw,[0,0,0],[-.2,.02,.25],.06,0x2a2420); ball(sw,.06,WEISS,-.2,.02,.25);
    k.kreis(-2.8,11.6,.8); k.anim.push(t=>{ rumpf.scale.y=1+Math.sin(t*1.6)*.05; sw.rotation.y=Math.max(0,Math.sin(t*.5)-.7)*Math.sin(t*14)*1.6; }); }

  return { tuer, start:[0,8] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-13.4,-12.0],[-8.6,-12.2],[5.4,-12.2],[10.0,-12.2],[16.9,-7.6],[-2.0,-7.0],[6.8,-6.0],[-9.0,-6.5],[-14.0,-7.6],[-14.2,2.8],
  [-9.0,-.6],[.5,-2.0],[12.0,-1.0],[16.5,7.6],[11.8,8.6],[5.0,8.6],[-6.0,12.3],[-15.2,12.4],[-9.6,4.6],[2.6,12.3]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:2.8, z:HINTEN, wand:'hinten', steh:[2.8,-11.3], kasten:[3.0,.8], treffer:[3.2,2.0,.6], trefferY:1.7, baue(g,k){ /* 1 Glockenbrett mit Kuhglocken */
      box(g,3.2,.36,.14,HOLZ,0,3.45,.08); box(g,3.3,.08,.18,HOLZ3,0,3.66,.1); box(g,3.3,.08,.18,HOLZ3,0,3.24,.1);
      [-1.45,1.45].forEach(x=>ball(g,.07,0x4a4a50,x,3.45,.17)); [-.8,0,.8].forEach(x=>{ box(g,.08,.08,.03,ROT,x-.3,3.47,.16); box(g,.08,.08,.03,GELB,x+.3,3.47,.16); });
      const G=[[-1.1,1.5,ROT],[-.4,2.0,BLAU],[.4,2.3,ROT],[1.1,1.7,0x3a8a4a]];
      G.forEach(([x,gr,c],i)=>{ const p=lebt(g,x,3.28,.22); box(p,.1,.45,.04,c,0,-.2,0); BX.kuhglocke(p,0,-.42,0,gr,c);
        k.anim.push(t=>{ p.rotation.z=Math.sin(t*1.7+i*1.3)*.12*(1+Math.max(0,Math.sin(t*.4+i))); }); });
      ohneSchatten(g); } },
  { x:B/2, z:-4.5, wand:'rechts', dreh:-Math.PI/2, steh:[16.2,-4.5], kasten:[.9,3.6], treffer:[3.5,2.6,.7], trefferY:1.0, baue(g){ /* 2 Käseregal mit Käselaiben */
      [-1,1].forEach(s=>box(g,.12,2.6,.56,HOLZ2,s*1.7,2.3,.28)); box(g,3.5,2.6,.05,HOLZ3,0,2.3,.03);
      [1.1,1.95,2.8,3.6].forEach(y=>box(g,3.4,.08,.56,HOLZ,0,y,.28));
      const laib=(x,y,r,steht)=>{ const w=walze(g,r,.22,KAESE,x,y+(steht?r:.11),.3); if(steht) w.rotation.x=Math.PI/2; const w2=walze(g,r*1.02,.06,RINDE,x,y+(steht?r:.11),.3); if(steht) w2.rotation.x=Math.PI/2; };
      laib(-1.05,1.14,.33,true); laib(-.25,1.14,.33,true); laib(.9,1.14,.3,false); laib(1.2,1.14,.22,false);
      laib(-1.1,1.99,.3,false); laib(-.3,1.99,.33,true); laib(.6,1.99,.33,true);
      laib(-.8,2.84,.3,true); laib(.2,2.84,.28,false); laib(1.05,2.84,.3,true);
      /* angeschnittener Laib mit Löchern */
      const kk=box(g,.4,.2,.3,KAESE,1.25,2.1,.32); kk.rotation.y=.3; [[1.15,2.12],[1.32,2.06]].forEach(([x,y])=>ball(g,.035,0xd8a838,x,y,.48,1,1,.3));
      ohneSchatten(g); } },
  { x:-12.0, z:8.5, steh:[-11.6,10.4], kasten:[3.0,1.6], treffer:[2.8,1.5,1.6], baue(g0){ /* 3 Melkschemel (einbeinig) mit Holzeimer */
      const g=gruppe(g0,0,0,0); g.scale.setScalar(1.4);
      walze(g,.32,.08,HOLZ,-.35,.5,0); walze(g,.06,.48,HOLZ2,-.35,.24,0); walze(g,.1,.04,HOLZ3,-.35,.02,0); ball(g,.05,HOLZ3,-.35,.55,.2);
      rohr(g,.27,.22,.48,HELLHOLZ,.55,.24,0,14); [.08,.4].forEach(y=>walze(g,y>.2?.27:.23,.04,METALL2,.55,y,0)); walze(g,.24,.02,MILCH,.55,.44,0);
      ring(g,.27,.018,METALL2,.55,.48,0,Math.PI).rotation.y=Math.PI/2;
      ohneSchatten(g); } },
  { x:-3.5, z:-8.0, r:.75, steh:[-3.5,-6.1], treffer:[1.5,2.8,1.5], baue(g0){ /* 4 Butterfass mit Stößel */
      const g=gruppe(g0,0,0,0); g.scale.setScalar(1.4);
      rohr(g,.3,.4,1.1,0xb8803a,0,.55,0,16); [.18,.55,.95].forEach(y=>walze(g,.4-y*.09,.05,0x3a3a40,0,y,0));
      walze(g,.33,.08,0xc89a50,0,1.13,0); walze(g,.06,.06,HOLZ3,0,1.2,0);
      walze(g,.03,.75,HELLHOLZ,0,1.55,0); quer(walze(g,.035,.42,HELLHOLZ,0,1.9,0));
      ohneSchatten(g); } },
  { x:3.8, z:-6.5, r:.62, steh:[3.8,-4.6], treffer:[1.3,2.3,1.3], baue(g){ /* 5 Milchkanne */
      const s=gruppe(g,0,0,0); s.scale.setScalar(1.75);
      walze(s,.3,.68,0xc8ced8,0,.34,0); walze(s,.31,.05,0x8a9098,0,.36,0); rohr(s,.15,.3,.22,0xc8ced8,0,.79,0,16); walze(s,.15,.18,0xc8ced8,0,.99,0);
      walze(s,.17,.05,0xe0e4ea,0,1.1,0); walze(s,.06,.05,0x8a9098,0,1.14,0); [-1,1].forEach(v=>ring(s,.06,.015,0x4a5058,v*.17,1.0,0).rotation.y=Math.PI/2);
      ring(s,.14,.018,0x4a5058,0,1.18,0,Math.PI);
      ohneSchatten(g); } },
  { x:B/2, z:3.5, wand:'rechts', dreh:-Math.PI/2, steh:[16.3,3.5], kasten:[.6,2.6], treffer:[2.4,2.1,.5], trefferY:1.6, baue(g){ /* 6 Kräutertafel */
      box(g,2.4,2.0,.1,HOLZ2,0,2.6,.06); BX.tafel(g,kraeuterBild(),2.15,1.78,0,2.6,.12);
      [-1.05,1.05].forEach(x=>ball(g,.06,0x4a4a50,x,3.5,.14)); strich(g,[-.9,3.6,.1],[0,4.05,.08],.012,0xe8dcb4); strich(g,[.9,3.6,.1],[0,4.05,.08],.012,0xe8dcb4); ball(g,.05,0x4a4a50,0,4.06,.08);
      ohneSchatten(g); } },
  { x:-16.3, z:-4.5, dreh:Math.PI/2, steh:[-13.9,-4.5], kasten:[3.2,2.8], treffer:[2.6,3.0,2.4], baue(g,k){ /* 7 Kachelofen mit Ofenbank */
      const km=bildMat(kachelBild());
      const unten=new THREE.Mesh(GEO.box,km); unten.scale.set(2.4,1.4,2.0); unten.position.set(0,.85,-.5); g.add(unten);
      const oben=new THREE.Mesh(GEO.box,km); oben.scale.set(1.9,1.3,1.6); oben.position.set(0,2.2,-.6); g.add(oben);
      box(g,2.6,.15,2.2,0x4a3a30,0,.07,-.5); box(g,2.6,.12,2.2,HOLZ3,0,1.6,-.5); box(g,2.1,.14,1.8,HOLZ3,0,2.92,-.6); box(g,1.7,.12,1.4,KACHEL2,0,3.05,-.6);
      /* Feuerklappe mit Glas, dahinter flackerndes Leuchten */
      box(g,.8,.62,.06,0x2a2a2e,0,.7,.52); const fe=box(g,.6,.42,.04,mat(0xff8a30,{emissive:0xe85a10}),0,.7,.54); hell(fe);
      [-.3,-.1,.1,.3].forEach(x=>box(g,.03,.42,.02,0x2a2a2e,x,.7,.57)); ball(g,.05,GOLD,.34,.7,.58);
      const glut=schein(g,'rgba(255,150,50,.75)',0,.72,.7,1.3); glut.renderOrder=3;
      k.anim.push(t=>{ const s=1.2+Math.sin(t*9)*.08+Math.sin(t*5.3)*.06; glut.scale.set(s,s,1); });
      /* Ofenbank vorn und Ofenrohr zur Wand */
      box(g,2.4,.1,.6,HOLZ,0,.5,.8); [-1.05,1.05].forEach(x=>box(g,.12,.46,.5,HOLZ2,x,.24,.8));
      walze(g,.16,1.3,0x2a2a2e,0,3.7,-1.0);
      /* Kissen und Filzpantoffeln auf der Bank */
      box(g,.6,.12,.45,0xc83a2a,-.7,.6,.8); [-.08,.12].forEach(dx=>ball(g,.1,0x7a6a5a,.75+dx,.62,.75,1,.6,1.7));
      flacker(k,-15.0,1.0,-4.5,0xff9a40,.9,8);
      ohneSchatten(g); } },
  { x:13.5, z:-10.2, steh:[13.0,-7.6], kasten:[4.2,3.2], treffer:[3.8,2.2,2.6], baue(g,k){ /* 8 Heuhaufen mit Zicklein */
      const q=gruppe(g,0,0,0); ball(q,1.9,HEU,0,0,0,1,.68,.75); ball(q,1.2,HEU2,-1.0,0,.4,1,.6,.8); ball(q,1.1,HEU,1.1,0,.3,1,.7,.9); ball(q,.9,0xe8c870,.3,.8,.2,1.3,.5,1); BX.sparsam(q);
      const L=[]; for(let i=0;i<70;i++){ const a=zufall()*6.28, r=.4+zufall()*1.6, x=Math.cos(a)*r, z=Math.sin(a)*r*.7; L.push([x,1.25-r*.5+zufall()*.1,z,.025,.45,.025,i%2?HEU2:0xe8d080,zufall()*3,(zufall()-.5)*1.6,(zufall()-.5)*1.6]); }
      for(let i=0;i<30;i++){ const x=-2.1+zufall()*4.2, z=1.0+zufall()*.9; L.push([x,.03,z,.02,.4,.02,HEU,zufall()*3,1.4,(zufall()-.5)*.6]); }
      BX.viele(g,GEO.cyl,L);
      const halter=gruppe(g,.1,1.05,.2); BX.ziege(k,halter,0,0,.4,{ gr:.8, huepft:true, phase:.5 });
      ohneSchatten(g); } },
  { x:-17.1, z:-.8, dreh:Math.PI/2, steh:[-15.3,-.8], kasten:[1.5,2.4], treffer:[2.4,1.8,1.4], baue(g){ /* 9 Brennholzstapel neben dem Ofen */
      [-1.1,1.1].forEach(x=>{ box(g,.12,1.7,.12,HOLZ2,x,.85,-.3); box(g,.12,1.7,.12,HOLZ2,x,.85,.3); });
      box(g,2.4,.1,.9,HOLZ3,0,.05,0);
      for(let r=0;r<5;r++){ const n=r===4?3:4; for(let i=0;i<n;i++){ const z=-.36+i*.24+(r%2)*.12, y=.24+r*.26, rr=.12+((r*3+i)%3)*.015;
        if(z>.38) continue; const w=walze(g,rr,2.1,0x6e4a2a,(r%2?.04:-.04),y,z); w.rotation.z=Math.PI/2;
        [-1,1].forEach(s=>{ const c=walze(g,rr*.92,.02,0xe8c890,s*1.06+(r%2?.04:-.04),y,z); c.rotation.z=Math.PI/2; }); } }
      ohneSchatten(g); } },
  { x:-11.5, z:.5, dreh:-.6, r:.8, steh:[-12.0,2.2], treffer:[1.4,1.9,1.4], baue(g,k){ /* 10 Schaukelstuhl mit Wolldecke, schaukelt sanft */
      const s=lebt(g,0,0,0);
      [-1,1].forEach(v=>{ const P=[-.6,-.3,0,.3,.6].map(z=>[v*.34,.05+z*z*.35,z]); for(let i=0;i<4;i++) strich(s,P[i],P[i+1],.04,HOLZ3); });
      [-1,1].forEach(v=>{ [-.25,.25].forEach(z=>box(s,.08,.5,.08,HOLZ2,v*.34,.3,z)); box(s,.08,.08,.7,HOLZ,v*.34,.82,.05); strich(s,[v*.34,.55,.25],[v*.34,.82,.3],.035,HOLZ2); });
      box(s,.76,.08,.62,HOLZ,0,.55,0);
      const r2=gruppe(s,0,.55,-.3); r2.rotation.x=-.25; [-1,1].forEach(v=>box(r2,.08,1.15,.08,HOLZ2,v*.34,.58,0)); box(r2,.76,.12,.08,HOLZ,0,1.15,0);
      [-.2,0,.2].forEach(x=>box(r2,.08,.95,.04,HOLZ,x,.55,0));
      const dm=bildMat(deckeBild());
      const d1=new THREE.Mesh(GEO.box,dm); d1.scale.set(.66,.9,.06); d1.position.set(.02,.5,.06); d1.rotation.z=.05; r2.add(d1);
      const d2=new THREE.Mesh(GEO.box,dm); d2.scale.set(.6,.05,.55); d2.position.set(.02,.62,.04); s.add(d2);
      box(s,.5,.14,.38,0xc83a2a,0,.68,.0);
      k.anim.push(t=>{ s.rotation.x=Math.sin(t*1.3)*.09; });
      ohneSchatten(g); } }
];

return { titel:'Die Almhütte', breite:B, tiefe:T, oben:['36,22,12','70,44,22','120,82,44'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Der Gletscher. Außenraum auf dem Eis: Boden aus Schnee mit Flächen aus blauem Blankeis, am Rand kantige blaue Eistürme (Seracs) und Felsen mit Schnee,
   vorn ein niedriger Schneewall, hinten eine hohe Eiswand mit dem Eistor (x = 0), dahinter das Eismassiv mit der leuchtenden Eishöhle. Ringsum die Bergkette unter kühlem Himmel.
   Hinten an der Eiswand: links der Felsvorsprung mit Eiszapfen (1), rechts der große Eiskristall (2) und die Gletschertafel (6); links vom Tor der Eispfosten mit dem Zahlenschloss.
   Mitte: links die Leiterbrücke über der Spalte (9), der Bergschuh mit Steigeisen auf einem Stein (4), rechts der Eisblock (7) und die Messstange (5).
   Vorn: links der Schlitten (3) und der Schneehaufen mit Fähnchen (8), rechts das orange Forschungszelt mit Messgeräten (10).
   Leben: Schneefall, eine Seilschaft aus drei Bergsteigenden am Seil, ein Schneehuhn trippelt, Dohlen kreisen, Glitzern im Eis, ein Wassertropfen fällt vom Eiszapfen,
   Fahnen und Zeltstoff bewegen sich im Wind, das Windrad am Messmast dreht sich.
   Deko: Gruppen kleiner Eistürme, Markierungsstangen mit Wimpeln zum Tor, Skistöcke, Schneewechten vorn, Dohle auf dem Felsen, Spur der Seilschaft im Schnee.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Leiterbrücke über der Spalte) und 10 (Forschungszelt) sind neu.
   Ausgang: das Eistor in der Rückwand bei x = 0; beim Öffnen sinkt die Eisplatte in den Boden, dahinter leuchtet die blaue Eishöhle. */
RAEUME3D.bergexpedition[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ROT, BLAU, GELB, ORANGE, WEISS, SCHWARZ, METALL, METALL2, DUNKEL, JACKE, JACKE2, JACKE3,
  FELS, FELS2, FELS3, SCHNEE, SCHNEE2, EIS, EIS2, EIS3 } = BX;
const B=36, T=27, HINTEN=-13.5;
const WH=5.5;                 /* Höhe der Eiswand */
const TB=3.6, TH=3.9;         /* Breite und Höhe der Toröffnung */
const SEIL=0xe8403a;
/* Runde der Seilschaft: zwei Halbkreise mit geraden Stücken, links in der Mitte (nicht zwischen Start und Tor) */
const SPUR=(function(){ const P=[], r=1.4, cz=3.8;
  for(let i=0;i<=8;i++){ const a=-Math.PI/2+i*Math.PI/8; P.push([-4.8+Math.cos(a)*r,cz+Math.sin(a)*r]); }
  for(let i=0;i<=8;i++){ const a=Math.PI/2+i*Math.PI/8; P.push([-8.6+Math.cos(a)*r,cz+Math.sin(a)*r]); }
  return P; })();

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const DG=new THREE.DodecahedronGeometry(1,0);
/* kantiger Brocken (Eis oder Fels) */
const brocken=(par,m,x,y,z,sx,sy,sz,ry)=>{ const b=new THREE.Mesh(DG,m); b.position.set(x,y,z); b.scale.set(sx,sy,sz); b.rotation.set(.2,ry||0,.1); b.castShadow=true; b.receiveShadow=true; par.add(b); return b; };
/* Eis-Materialien (leuchten leicht blau von innen) */
const EISM=mat(0x86c8ee,{emissive:0x153e60}), EISM2=mat(0xb8e2f8,{emissive:0x1a4a6a});
const KLAR=mat(0xbfe6fa,{transparent:true,opacity:.8,emissive:0x1e5a88});

/* ---------- Bilder ---------- */
/* Boden im Raum: Schnee mit Flächen aus blauem Blankeis (x -22 bis 22, z -14.5 bis 21.5) */
function bodenBild(){
  const X=x=>(x+22)/44*1024, Z=z=>(z+14.5)/36*1024;
  return bild(1024,1024,(g)=>{ g.fillStyle='#eef4fa'; g.fillRect(0,0,1024,1024);
    const P=['rgba(255,255,255,.9)','rgba(170,200,230,.35)','rgba(200,220,240,.5)'];
    for(let i=0;i<5000;i++){ g.fillStyle=P[i%3]; g.fillRect(zufall()*1020,zufall()*1020,2+zufall()*3,2+zufall()*2); }
    /* blaue Schatten am Rand bei den Eistürmen */
    [[X(-22),X(-16)],[X(22),X(16)]].forEach(e=>{ const v=g.createLinearGradient(e[0],0,e[1],0); v.addColorStop(0,'rgba(110,160,215,.45)'); v.addColorStop(1,'rgba(110,160,215,0)'); g.fillStyle=v; g.fillRect(Math.min(e[0],e[1]),0,Math.abs(e[1]-e[0]),1024); });
    { const v=g.createLinearGradient(0,Z(-14.5),0,Z(-11)); v.addColorStop(0,'rgba(90,150,210,.5)'); v.addColorStop(1,'rgba(90,150,210,0)'); g.fillStyle=v; g.fillRect(0,Z(-14.5),1024,Z(-11)-Z(-14.5)); }
    /* Blankeis */
    [[-1,-9,5.2,2.2,.1],[-7.5,-6,3,1.5,-.3],[8,-.5,3.6,1.7,.4],[1.5,4.5,3.2,1.3,-.2],[-12.5,1.5,2.6,1.3,.6],[13,-8.5,2.4,1.2,.2],[-1,11.8,2.6,.9,0],[14.5,10.5,2,.9,.3],[-15,-11,2,.8,.2],[6,10,2.2,.8,-.4]].forEach(e=>{
      g.save(); g.translate(X(e[0]),Z(e[1])); g.rotate(e[4]); const rx=e[2]*23.3, rz=e[3]*28.4;
      const v=g.createRadialGradient(0,0,4,0,0,rx); v.addColorStop(0,'rgba(100,176,228,.95)'); v.addColorStop(.7,'rgba(150,206,240,.9)'); v.addColorStop(1,'rgba(220,238,250,0)');
      g.scale(1,rz/rx); g.fillStyle=v; g.beginPath(); g.arc(0,0,rx,0,7); g.fill();
      g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=2; for(let i=0;i<7;i++){ const x=(zufall()-.5)*rx*1.2, y=(zufall()-.5)*rx*.8; g.beginPath(); g.moveTo(x,y); g.lineTo(x+20+zufall()*40,y+(zufall()-.5)*8); g.stroke(); }
      g.strokeStyle='rgba(30,90,160,.45)'; g.lineWidth=2; for(let i=0;i<4;i++){ let x=(zufall()-.5)*rx, y=(zufall()-.5)*rx*.6; g.beginPath(); g.moveTo(x,y); for(let j=0;j<3;j++){ x+=(zufall()-.5)*40; y+=(zufall()-.5)*30; g.lineTo(x,y); } g.stroke(); }
      g.restore(); });
    /* Spur der Seilschaft im Schnee: festgetretenes Band mit Fußtritten */
    g.strokeStyle='rgba(140,175,215,.4)'; g.lineWidth=16; g.lineJoin='round'; g.beginPath(); SPUR.forEach((p,i)=>{ if(i) g.lineTo(X(p[0]),Z(p[1])); else g.moveTo(X(p[0]),Z(p[1])); }); g.closePath(); g.stroke();
    g.fillStyle='rgba(110,150,200,.45)'; for(let i=0;i<SPUR.length;i++){ const a=SPUR[i], b=SPUR[(i+1)%SPUR.length]; for(let j=0;j<3;j++){ const u=j/3, x=X(a[0]+(b[0]-a[0])*u), y=Z(a[1]+(b[1]-a[1])*u); g.fillRect(x-3+(j%2)*5,y-2,4,5); } } });
}
/* Spalte im Eis: hell am Rand, dunkelblau in der Tiefe */
let SPALTBILD=null;
function spaltBild(){
  return SPALTBILD||(SPALTBILD=bild(64,256,(g)=>{ const v=g.createLinearGradient(0,0,64,0); v.addColorStop(0,'#cfeefc'); v.addColorStop(.16,'#5aa8d8'); v.addColorStop(.5,'#0a1e3c'); v.addColorStop(.84,'#5aa8d8'); v.addColorStop(1,'#cfeefc'); g.fillStyle=v; g.fillRect(0,0,64,256);
    g.fillStyle='rgba(190,235,255,.8)'; for(let i=0;i<30;i++) g.fillRect(18+zufall()*28,zufall()*250,2,2); }));
}
/* Gletschertafel: gemalter Gletscher zwischen Bergen, ohne Text */
function tafelBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#6aaee6'); v.addColorStop(1,'#d8eefa'); g.fillStyle=v; g.fillRect(0,0,512,384);
    g.fillStyle='#fff4c0'; g.beginPath(); g.arc(430,64,30,0,7); g.fill();
    const berg=(pts,f)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); pts.forEach(p=>g.lineTo(p[0],p[1])); g.closePath(); g.fill(); };
    berg([[0,300],[90,110],[170,230],[256,70],[340,220],[420,120],[512,280],[512,384],[0,384]],'#8a96a8');
    berg([[60,170],[90,110],[118,165],[100,155],[80,172]],'#ffffff'); berg([[220,130],[256,70],[292,130],[270,120],[245,135]],'#ffffff'); berg([[392,170],[420,120],[450,172],[430,160],[410,175]],'#ffffff');
    /* Gletscherzunge fließt ins Tal */
    g.fillStyle='#c8ecfa'; g.strokeStyle='#5aa0d8'; g.lineWidth=5; g.beginPath(); g.moveTo(226,120); g.quadraticCurveTo(250,110,290,124); g.quadraticCurveTo(300,220,250,290); g.quadraticCurveTo(220,330,170,330); g.quadraticCurveTo(200,280,212,220); g.quadraticCurveTo(220,160,226,120); g.fill(); g.stroke();
    g.strokeStyle='#7ab8e0'; g.lineWidth=3; [[236,170,270,176],[226,210,262,220],[214,250,246,262],[196,292,226,300]].forEach(e=>{ g.beginPath(); g.moveTo(e[0],e[1]); g.lineTo(e[2],e[3]); g.stroke(); });
    g.fillStyle='#7aaa50'; g.fillRect(0,340,512,44); g.fillStyle='#4a90c8'; g.beginPath(); g.ellipse(150,352,70,16,0,0,7); g.fill(); });
}
/* Licht in der Eishöhle */
function hoehleBild(){
  return bild(256,256,(g)=>{ const v=g.createRadialGradient(128,140,8,128,128,150); v.addColorStop(0,'#ffffff'); v.addColorStop(.35,'#a8e8ff'); v.addColorStop(1,'#2a6ab0'); g.fillStyle=v; g.fillRect(0,0,256,256); });
}

/* ---------- Bauteile ---------- */
/* Gletscherspalte (flach im Boden), Länge entlang der lokalen z-Achse */
function spalte(par,x,z,len,br,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(br,len),basis(0xffffff,{map:spaltBild()})); p.rotation.x=-Math.PI/2; p.position.y=.025; g.add(p);
  const k=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ box(k,.28,.05,len+.1,EISM,v*(br/2+.1),.022,0); ball(k,1,SCHNEE,v*(br/2+.26),.02,0,.32,.06,len/2+.15); });
  [-1,1].forEach(v=>ball(k,1,SCHNEE,0,.02,v*(len/2+.12),br/2+.3,.05,.35));
  verschmelze(k); return g;
}
/* Hindernis entlang einer Spalte */
function spaltHindernis(k,x,z,len,br,dreh){
  const n=Math.max(2,Math.ceil(len/.8)); for(let i=0;i<=n;i++){ const u=-len/2+i*len/n; k.kreis(x+Math.sin(dreh)*u,z+Math.cos(dreh)*u,br/2+.25); }
}
/* Schneehuhn (weiß, Blick nach +x). Rückgabe { g, kopf } */
function schneehuhn(par){
  const g=lebt(par,0,0,0), s=gruppe(g,0,0,0); s.scale.setScalar(1.25);
  const r=gruppe(s,0,0,0); ball(r,.2,WEISS,0,.25,0,1.3,1,1); ball(r,.14,0xf0f2f6,-.2,.3,0,1,.8,.9); box(r,.14,.05,.18,SCHWARZ,-.33,.34,0).rotation.z=.4;
  [-1,1].forEach(v=>{ walze(r,.035,.14,WEISS,.02,.07,v*.07); ball(r,.04,0xe8e8e8,.05,.01,v*.07,1.4,.5,1); });
  verschmelze(r);
  const kopf=gruppe(s,.22,.42,0); kopf.userData.lebendig=true; ball(kopf,.1,WEISS,0,0,0); kegel(kopf,.025,.07,SCHWARZ,.11,-.01,0).rotation.z=-Math.PI/2;
  [-1,1].forEach(v=>{ ball(kopf,.018,SCHWARZ,.06,.03,v*.075); box(kopf,.06,.018,.02,ROT,.045,.065,v*.065); }); verschmelze(kopf);
  return { g, kopf };
}

/* ---------- Umgebung: Himmel, Berge, Boden, Eiswand, Eistürme ---------- */
function umgebung(k,sc){
  BX.freiluft(k,{ boden:false, himmelLicht:0xe4f2ff, grund:0x7aa0c8, staerke:.82, sonne:0xf6faff, sonneStaerke:.5 });
  BX.himmel(k,sc,{ farben:[[0,'#3a78c8'],[.3,'#7ab4e8'],[.46,'#d0e8f8'],[.5,'#eef6fc'],[1,'#dceaf4']], sonne:[-46,50,-92,26] });
  BX.bergkette(k,sc,{ r1:64, r2:106, n:34, h1:28, h2:62, vorn:true, schnee:.5 });
  /* Schnee weit über den Raum hinaus, im Raum das Blankeis */
  { const t=BX.schneeBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/8,280/8);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.02; m.receiveShadow=true; sc.add(m); }
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(44,36),new THREE.MeshLambertMaterial({map:bodenBild()})); m.rotation.x=-Math.PI/2; m.position.set(0,.012,3.5); m.receiveShadow=true; sc.add(m); }

  /* Hohe Eiswand hinten (mit Öffnung für das Eistor) */
  const hinten=k.wand('hinten'), et=BX.eisBild();
  const l=22-TB/2;
  [BX.mauer(hinten,et,l,WH,1,-22+l/2,WH/2,-14),BX.mauer(hinten,et,l,WH,1,22-l/2,WH/2,-14),BX.mauer(hinten,et,TB,WH-TH,1,0,TH+(WH-TH)/2,-14)].forEach(m=>m.material.emissive.setHex(0x10304c));
  /* gezackte Eisblöcke oben auf der Wand */
  { const L=[], S=[], C=[EIS,EIS2,0x8cc8ea,EIS3]; let i=0;
    for(let x=-22;x<22;x+=1.3+zufall()*.8){ const w=1.3+zufall()*1.0, h=.7+zufall()*1.6, ry=(zufall()-.5)*.5, rz=(zufall()-.5)*.25; L.push([x,WH+h/2-.3,-14.1,w,h,1.15,C[i%4],ry,0,rz]); if(i%2) S.push([x,WH+h-.2,-14.1,w*.85,.18,1.0,SCHNEE,ry,0,rz]); i++; }
    const m=BX.viele(hinten,GEO.box,L); m.material=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x0c2a46}); BX.viele(hinten,GEO.box,S); }

  /* Eismassiv hinter der Wand, steigt nach hinten an; über dem Tor bleibt der Tunnel frei */
  { const L=[], S=[], C=[EIS,EIS2,0x8cc8ea,EIS3,0x6ab0e0];
    for(let i=0;i<80;i++){ const w=3+zufall()*5, d=3+zufall()*4, x=-48+zufall()*96, z=-15-d/2-zufall()*26, h=6+zufall()*4+(-z-16)*.35;
      if(Math.abs(x)<4+w/2 && z+d/2>-26) continue; const ry=(zufall()-.5)*.6;
      L.push([x,h/2,z,w,h,d,C[i%5],ry]); if(i%3) S.push([x,h+.1,z,w*.9,.3,d*.9,SCHNEE,ry]); }
    const m=BX.viele(sc,GEO.box,L); m.material=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x0c2a46}); BX.viele(sc,GEO.box,S); }

  /* Eistürme (Seracs) und Felsen am linken und rechten Rand: in den Wandgruppen, damit sie beim Drehen nicht die Sicht nehmen */
  [-1,1].forEach(v=>{ const par=k.wand(v<0?'links':'rechts'), L=[], S=[], F=[], FS=[], C=[EIS,EIS2,0x8cc8ea,EIS3]; let i=0;
    for(let z=-13.6;z<15;z+=1.4+zufall()*.7){ const w=1.3+zufall()*1.1, h=1.8+zufall()*2.4, d=1.2+zufall()*.9, x=v*(17.3+zufall()*.7), ry=(zufall()-.5)*.8, rz=(zufall()-.5)*.16;
      L.push([x,h/2,z,w,h,d,C[i%4],ry,0,rz]); S.push([x,h+.04,z,w*.9,.2,d*.9,SCHNEE,ry,0,rz]);
      const x2=v*(19.6+zufall()*2.2), h2=2.4+zufall()*2.4, z2=z+.7; L.push([x2,h2/2,z2,w*1.2,h2,d*1.1,C[(i+2)%4],-ry,0,-rz]); S.push([x2,h2+.04,z2,w*1.1,.2,d,SCHNEE,-ry,0,-rz]);
      if(i%3===1){ const r=.6+zufall()*.4; F.push([v*(16.8+zufall()*.3),r*.4,z+.6,r*1.2,r*.75,r,[FELS,FELS2,FELS3][i%3],zufall()*3]); FS.push([v*16.9,r*.95,z+.6,r*1.05,r*.25,r*.85,SCHNEE,0]); }
      i++; }
    const m=BX.viele(par,GEO.box,L); m.material=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x0c2a46}); BX.viele(par,GEO.box,S);
    const f=BX.viele(par,DG,F); f.material=new THREE.MeshLambertMaterial({color:0xffffff}); BX.viele(par,DG,FS); });

  /* vorn ein niedriger Schneewall mit Steinen, dahinter flache Schneehügel, Felsen und kleine Eistürme */
  { const W=[], F=[], E=[];
    for(let x=-22;x<=22;x+=1.1){ const r=.8+zufall()*.4; W.push([x+zufall()*.4,0,14.3+zufall()*.5,r*1.2,r*.55,r,(Math.round(x)%3)?SCHNEE:SCHNEE2]); }
    [[-9,14.4,.45],[3.5,14.6,.4],[12,14.3,.5]].forEach(e=>F.push([e[0],e[2]*.4,e[1],e[2]*1.2,e[2]*.75,e[2],FELS2,e[0]]));
    for(let i=0;i<60;i++){ const x=-60+zufall()*120, z=16.5+zufall()*30; if(i%3===0){ const r=.5+zufall()*.9; F.push([x,r*.35,z,r*1.2,r*.7,r,[FELS,FELS2,FELS3][i%3],zufall()*3]); } else { const r=1.5+zufall()*2.5; W.push([x,0,z,r*1.3,r*.32,r,i%2?SCHNEE:SCHNEE2]); } }
    for(let i=0;i<40;i++){ const s=i%2?1:-1, x=s*(24+zufall()*30), z=-14+zufall()*40, h=1+zufall()*2.4; E.push([x,h/2,z,1.4+zufall(),h,1.3+zufall(),[EIS,EIS2,0x8cc8ea][i%3],zufall()*3]); W.push([x+s*2.5,0,z+1.5,2.5,.6,2,SCHNEE]); }
    BX.viele(sc,GEO.sph,W); const f=BX.viele(sc,DG,F); f.material=new THREE.MeshLambertMaterial({color:0xffffff});
    const e=BX.viele(sc,GEO.box,E); e.material=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x0c2a46}); }
  /* Raumrand als Hindernis */
  k.kasten(-18.6,0,4.0,32); k.kasten(18.6,0,4.0,32); k.kasten(0,14.4,44,1.8); k.kasten(0,-14.2,44,1.4);
}

/* ---------- Eistor: Ausgang ---------- */
function baueTuer(k,sc){
  const Z=HINTEN;
  /* Rahmen aus kantigen Eisblöcken */
  const rahmen=gruppe(sc,0,0,0);
  [-1,1].forEach(v=>{ box(rahmen,1.0,TH+.3,1.2,EISM,v*(TB/2+.5),(TH+.3)/2,Z-.1); brocken(rahmen,EISM2,v*(TB/2+.6),.45,Z+.25,.7,.55,.55,.3*v); brocken(rahmen,EISM2,v*(TB/2+.65),TH-.5,Z+.2,.6,.75,.5,v); });
  box(rahmen,TB+2.4,1.0,1.3,EISM,0,TH+.5,Z-.1);
  [-1.9,-.7,.7,1.9].forEach((x,i)=>brocken(rahmen,i%2?EISM:EISM2,x,TH+1.15,Z-.1,.8,.5+(i%2)*.2,.7,i));
  brocken(rahmen,EISM2,0,TH+1.3,Z+.15,.85,.7,.7,.5);
  ball(rahmen,1,SCHNEE,0,TH+1.75,Z-.15,2.5,.28,.75);
  verschmelze(rahmen);
  /* Eisplatte im Tor (durchscheinend) */
  const pm=new THREE.MeshLambertMaterial({map:BX.eisBild(),transparent:true,opacity:.86,emissive:0x2a6a98});
  const platte=new THREE.Mesh(GEO.box,pm); platte.scale.set(TB+.1,TH,.3); platte.position.set(0,TH/2,Z-.2); sc.add(platte);
  /* Eishöhle dahinter: Tunnel bis z = -25 mit leuchtendem Ende */
  const hoehle=gruppe(sc,0,0,0), HM=mat(0x7cc8f0,{emissive:0x1d5a8c}), HZ=-19.75;
  [-1,1].forEach(v=>{ box(hoehle,1.9,TH+.4,10.5,HM,v*(TB/2+.95),(TH+.4)/2,HZ); for(let i=0;i<4;i++) brocken(hoehle,EISM2,v*(TB/2+.05),.6+(i%2)*1.6,-15.6-i*2.2,.35,.6,.6,i); });
  box(hoehle,TB+4,5,10.5,HM,0,TH+2.5,HZ); box(hoehle,TB,.05,10.5,mat(0xbfe8fa,{emissive:0x3a7aa8}),0,.03,HZ);
  verschmelze(hoehle);
  const ende=new THREE.Mesh(new THREE.PlaneGeometry(TB,TH),basis(0xffffff,{map:hoehleBild()})); ende.position.set(0,TH/2,-24.95); sc.add(ende);
  const leuchten=schein(sc,'rgba(140,220,255,.9)',0,1.9,-17,5); leuchten.material.opacity=0;
  const dampf=schein(sc,'rgba(255,255,255,.85)',0,.7,-13.1,3.2); dampf.material.opacity=0;
  const licht=new THREE.PointLight(0x8adcff,.25,14,1.5); licht.position.set(0,2,-17.5); sc.add(licht);
  /* Eispfosten mit dem Zahlenschloss links vom Tor */
  const sx=-3.7, sz=-12.95, s=gruppe(sc,sx,0,sz);
  box(s,1.0,2.3,.8,EISM,0,1.15,0); brocken(s,EISM2,.35,.3,.3,.4,.35,.35,.4); ball(s,1,SCHNEE,0,2.34,0,.6,.16,.48);
  const zs=BX.zahlenschloss(s,0,1.65,.48); zs.scale.setScalar(1.3); verschmelze(s);
  const glanz=schein(sc,'rgba(255,225,110,.4)',sx,1.7,sz+.8,1.6);
  k.kasten(sx,sz,1.1,.95); [-1,1].forEach(v=>k.kasten(v*(TB/2+.5),-13.3,1.2,1.0));
  return ausgang(k,{ name:'Eistor', einfach:'Tor aus Eis', steh:[0,-11.3], durch:[0,-18.2],
    treffer:{x:0,y:2.1,z:-13.3,b:4.4,h:4.4,t:1.2}, schildOben:[0,TH+2.3,-12.8], glanz:[0,2.0,-12.7],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.85)), w=a*a*(3-2*a);
      platte.position.y=TH/2-w*(TH+.1); pm.opacity=.86*(1-w*.5); platte.visible=w<.98;
      dampf.material.opacity=Math.sin(Math.PI*w)*.8; dampf.position.y=.5+w*.8;
      leuchten.material.opacity=Math.min(1,auf*1.3); leuchten.scale.setScalar(5+Math.sin((t||0)*2)*.3);
      licht.intensity=.25+1.5*auf; glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  umgebung(k,sc);
  const tuer=baueTuer(k,sc);

  /* Spalten im Eis (Deko, flach, kurz, quer zur Blickrichtung, ohne Leiter) */
  [[-15,-8.5,2.0,.9,Math.PI/2],[14.6,.8,2.0,.8,Math.PI/2]].forEach(e=>{ spalte(sc,e[0],e[1],e[2],e[3],e[4]); spaltHindernis(k,e[0],e[1],e[2],e[3],e[4]); });

  /* Felsen mit Schnee */
  [[-15.4,-2.5,.8],[15.2,-8.5,.9],[-15.6,9.8,.8],[15.8,11.4,.7],[-7.2,-9.8,.55],[3.5,-10.8,.5],[-1.5,11.5,.55],[8.2,-8.6,.7],[15.4,-12.2,.75],[13.6,12.3,.55]].forEach(e=>{ BX.fels(sc,e[0],e[1],e[2],FELS,true); k.kreis(e[0],e[1],e[2]*1.15); });
  /* flache Schneewehen am Rand */
  [[16.2,3.5,1.3,.6],[-16.2,4.5,1.2,.55]].forEach(e=>{ BX.schneehuegel(sc,e[0],e[1],e[2],e[3]); k.kreis(e[0],e[1],e[2]*.85); });
  /* Schneewechten vorn: langgezogene Wälle mit überhängender Kante */
  { const g=gruppe(sc,0,0,0);
    [[-9,12.3,3.2],[8.8,12.4,3.0]].forEach(e=>{ ball(g,1,SCHNEE,e[0],0,e[1],e[2]/2,.85,.7); ball(g,1,SCHNEE2,e[0],.1,e[1]-.3,e[2]/2*.9,.55,.45); ball(g,1,WEISS,e[0]+.2,.72,e[1]-.25,e[2]/2*.8,.18,.6); k.kasten(e[0],e[1],e[2]+.2,1.4); });
    BX.sparsam(g); }
  /* Gruppen kleiner Eistürme (kantige, schräge Eisprismen mit Schneekappe) */
  { const L=[], S=[], C=[0x7ab4d8,0x8cc0e0,0x6aa6d0,0x9ccbe6];
    [[5.5,9.8,1.0,4,.6],[7.6,.8,.9,3,.6],[-6.5,-7,.9,3,.7],[-15.2,-5.6,.9,3,1],[15.2,4.2,1.0,4,1],[-1.8,7.4,.7,3,.55]].forEach((e,j)=>{
      for(let i=0;i<e[3];i++){ const a=i*2.4+j, rr=i?e[2]*.55:0, x=e[0]+Math.cos(a)*rr, z=e[1]+Math.sin(a)*rr, h=(.8+zufall()*1.3+(i?0:.6))*e[4], w=(.4+zufall()*.35)*(.7+e[4]*.3), rx=(zufall()-.5)*.3, rz=(zufall()-.5)*.3, ry=zufall()*3;
        L.push([x,h/2,z,w,h,w*.9,C[(i+j)%4],ry,rx,rz]); S.push([x,h+.02,z,w*.85,.12,w*.8,SCHNEE,ry,rx,rz]); }
      k.kreis(e[0],e[1],e[2]); });
    const m=BX.viele(sc,GEO.box,L); m.material=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x04121e}); m.castShadow=true; BX.viele(sc,GEO.box,S); }
  /* Markierungsstangen mit kleinen orangen Wimpeln: zeigen den sicheren Weg zum Eistor */
  { const ST=[], W=[], tri=new THREE.CylinderGeometry(1,1,1,3);
    [[-2.2,4.5],[-2.2,1.9],[-2.2,-.7],[-2.2,-3.3],[-2.2,-5.9],[-1.4,-8.6]].forEach(e=>{ ST.push([e[0],.7,e[1],.025,1.4,.025,0xd8c070]); ST.push([e[0],1.42,e[1],.035,.04,.035,0x2a2a30]); W.push([e[0]+.13,1.22,e[1],.16,.015,.16,ORANGE,0,Math.PI/2,0]); k.kreis(e[0],e[1],.22); });
    BX.viele(sc,GEO.cyl,ST); BX.viele(sc,tri,W); }
  /* Skistöcke mit Tellern, im Schnee steckend */
  { const g=gruppe(sc,3.4,0,11.6); ball(g,.38,SCHNEE,0,0,0,1,.35,1);
    [[-.12,.18],[.14,-.16]].forEach(e=>{ const s=gruppe(g,e[0],0,0); s.rotation.z=e[1]; walze(s,.022,1.25,METALL2,0,.62,0); walze(s,.04,.22,SCHWARZ,0,1.2,0); ring(s,.06,.012,ROT,0,1.32,0).rotation.y=1.2; walze(s,.11,.015,0x2a2a30,0,.16,0); });
    k.kreis(3.4,11.6,.35); }
  /* Dohle sitzt auf dem Felsen vorn */
  { const v=BX.vogel(sc,-1.5,.72,11.5,.6,0x1c1c22,0x2a2a30); v.g.scale.setScalar(1.15); verschmelze(v.g);
    k.anim.push(t=>{ v.g.rotation.y=.6+Math.sin(t*.7)*.6; v.g.position.y=.72+Math.max(0,Math.sin(t*1.3))*.04; }); }

  /* Glitzern im Eis: in den Spalten, auf dem Blankeis, an den Eistürmen und der Eiswand */
  { const P=[];
    for(let i=0;i<10;i++) P.push([-10+(zufall()-.5)*.5,.05,-5+i*.44]);
    [[-15,-8.5,2.0,Math.PI/2],[14.6,.8,2.0,Math.PI/2]].forEach(e=>{ for(let i=0;i<5;i++){ const u=(i/4-.5)*e[2]; P.push([e[0]+Math.sin(e[3])*u,.05,e[1]+Math.cos(e[3])*u]); } });
    [[-1,-9,4],[8,-.5,3],[1.5,4.5,2.6],[-12.5,1.5,2],[13,-8.5,2]].forEach(e=>{ for(let i=0;i<5;i++) P.push([e[0]+(zufall()-.5)*e[2]*1.6,.04,e[1]+(zufall()-.5)*1.6]); });
    for(let i=0;i<12;i++){ const v=i%2?1:-1; P.push([v*16.7,.5+zufall()*2.5,-12+zufall()*25]); }
    for(let i=0;i<30;i++){ const x=-17.5+zufall()*35; if(Math.abs(x)<2.8||Math.abs(x+12)<2.1||Math.abs(x-6.5)<1.7||Math.abs(x-13)<1.9||Math.abs(x+3.7)<.9) continue; P.push([x,.4+zufall()*4.6,-13.44]); }
    const geo=new THREE.OctahedronGeometry(1,0), teile=[[],[]];
    P.forEach((p,i)=>teile[i%2].push([p[0],p[1],p[2],.05,.09,.05,i%3?0xffffff:0xc8f0ff,i*.7]));
    const ms=teile.map(L=>{ const m=BX.viele(sc,geo,L); m.material=basis(0xffffff,{transparent:true,opacity:.9,depthWrite:false}); m.userData.lebendig=true; return m; });
    k.anim.push(t=>{ ms[0].material.opacity=.12+.88*Math.max(0,Math.sin(t*2.1)); ms[1].material.opacity=.12+.88*Math.max(0,Math.sin(t*2.1+2.4)); }); }

  /* Schneefall */
  BX.schneefall(k,sc,-24,24,0,13,-18,20,420);

  /* ---------- Licht ---------- */
  { const l=new THREE.PointLight(0xaee8ff,.55,7,1.5); l.position.set(6.5,2.1,-12.2); sc.add(l); }
  { const l=new THREE.PointLight(0xd8f0ff,.2,30,1.2); l.position.set(0,7,2); sc.add(l); }

  /* ---------- Leben ---------- */
  /* Seilschaft: drei Bergsteigende am Seil gehen hintereinander eine Runde */
  { const PFAD=SPUR, O=[
      { farbe:JACKE, kappe:0xf2f2f2, rucksack:0x2a5a9a, haar:0x6a3a1a, phase:0 },
      { farbe:JACKE3, kappe:0x2a7ad0, rucksack:0x3a8a4a, haar:0x2a1a10, phase:1.3 },
      { farbe:0x3aa05a, kappe:0xf2c14e, rucksack:ROT, haar:0xc89a50, phase:2.6 } ];
    const H=O.map((o,i)=>{ const h=lebt(sc,0,0,0); BX.wanderer(k,h,0,0,Math.PI/2,o); laeufer(k,h,PFAD,.6,i*2.2,4); return h; });
    const A=V(0,0,0), M=V(0,0,0), D=V(0,0,0), OBEN=V(0,1,0);
    const teil2=()=>{ const m=walze(sc,.03,1,SEIL,0,0,0); m.castShadow=false; return m; };
    const S=[[teil2(),teil2()],[teil2(),teil2()]], Bv=V(0,0,0);
    const setze=(m,p,q)=>{ D.subVectors(q,p); const l=D.length(); m.position.copy(p).addScaledVector(D,.5); m.scale.set(.03,l,.03); m.quaternion.setFromUnitVectors(OBEN,D.normalize()); };
    k.anim.push(()=>{ for(let i=0;i<2;i++){ const a=H[i].position, b=H[i+1].position; A.set(a.x,1.0,a.z); M.set((a.x+b.x)/2,.72,(a.z+b.z)/2); Bv.set(b.x,1.0,b.z); setze(S[i][0],A,M); setze(S[i][1],M,Bv); } }); }
  /* Schneehuhn trippelt und pickt */
  { const h=schneehuhn(sc); laeufer(k,h.g,[[-14.5,1.4],[-12.4,.6],[-11.4,2.4],[-13.6,3.6]],.45,0,8);
    k.anim.push(t=>{ h.g.position.y+=Math.max(0,Math.sin(t*8))*.05; h.kopf.rotation.z=-Math.max(0,Math.sin(t*1.7))*.7; }); }
  /* Dohlen kreisen über dem Gletscher */
  BX.flugvogel(k,sc,-2,11,-3,9,{ tempo:.3 }); BX.flugvogel(k,sc,6,12.5,2,6,{ tempo:-.26, phase:2 }); BX.flugvogel(k,sc,-8,10,-8,5,{ tempo:.36, phase:4 });

  return { tuer, start:[1.5,6.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.5,-11.6],[-8.5,-11.4],[-4.6,-5.2],[3.4,-7.6],[10.2,-10.2],[15.6,-5.6],[-15.6,0.4],[-13.2,-3.6],[0.3,-3.5],[7.0,-6.0],
  [14.6,-1.5],[-11.4,8.9],[-15.5,7.2],[-12.8,10.8],[1.2,9.8],[3.8,6.4],[8.0,4.2],[13.6,9.8],[10.6,1.4],[-12.0,-.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-12, y:1.75, z:-13.4, wand:'hinten', steh:[-12,-11.3], treffer:[3.6,2.6,.8], trefferY:-1.3, baue(g,k){ /* 1 Eiszapfen an einem Felsvorsprung der Eiswand */
      box(g,3.7,2.5,.22,FELS2,0,0,.02); BX.tafel(g,BX.felsBild(),3.5,2.3,0,0,.14);
      const fm=mat(FELS); [[-1.85,.7],[1.85,.5],[-1.7,-.9],[1.75,-.8]].forEach((e,i)=>brocken(g,fm,e[0],e[1],.2,.45,.55,.3,i));
      [[-1.5,.98,.36,.62,.24,.5],[-.6,.92,.42,.55,.2,.45],[.35,.97,.4,.6,.26,.52],[1.35,.9,.38,.55,.22,.46],[-1.95,.86,.3,.4,.2,.36],[1.9,.88,.3,.38,.18,.34]].forEach((e,i)=>brocken(g,i%2?fm:mat(FELS2),e[0],e[1],e[2],e[3],e[4],e[5],i*1.3));
      [[-1.3,1.12,.62],[-.1,1.1,.75],[1.15,1.08,.6]].forEach(e=>ball(g,e[2],SCHNEE,e[0],e[1],.45,1,.26,.75));
      const zm=mat(0xd2f0ff,{emissive:0x2a5a80});
      /* Zapfen: verschieden lang und dick, unregelmäßig verteilt, runde Spitzen */
      [[-1.72,.35,.07],[-1.5,.8,.1],[-1.28,.5,.08],[-.98,1.05,.12],[-.8,.3,.06],[-.45,.65,.09],[-.12,.4,.07],[.1,.95,.11],[.42,.55,.08],[.62,.25,.06],[.95,.75,.1],[1.3,.45,.08],[1.55,.85,.1],[1.78,.3,.06]].forEach((e,i)=>{
        const y0=.78-((i*5)%3)*.03, L=e[1]; kegel(g,e[2],L,zm,e[0],y0-L/2,.5+((i*7)%3)*.04).rotation.x=Math.PI; ball(g,e[2]*.32,zm,e[0],y0-L+.02,.5+((i*7)%3)*.04); });
      /* ein Wassertropfen fällt vom längsten Zapfen */
      const tr=lebt(g,-.98,-.3,.5); const tropfen=ball(tr,.045,mat(0xbfe8ff,{emissive:0x4a8ab8}),0,0,0,1,1.4,1);
      k.anim.push(t=>{ const u=(t*.6)%1; tropfen.position.y=-u*u*1.3; tropfen.visible=u<.95; }); } },
  { x:6.5, y:2.1, z:-13.4, wand:'hinten', steh:[6.5,-11.3], treffer:[2.8,2.8,.9], trefferY:-1.4, baue(g,k){ /* 2 großer sechseckiger Eiskristall in einer Eisnische */
      /* kleiner Eishalter an der Wand, davor schwebt frei die große Schneeflocke */
      brocken(g,EISM2,0,-1.25,.25,.35,.25,.3,.4); box(g,.08,.9,.08,EISM,0,-.75,.3);
      const kr=gruppe(g,0,0,.5);
      const p1=rohr(kr,.42,.42,.14,KLAR,0,0,0,6); p1.rotation.x=Math.PI/2; p1.rotation.y=Math.PI/6;
      const W2=mat(0xf4fcff,{emissive:0x3a6a90});
      for(let i=0;i<6;i++){ const a=gruppe(kr,0,0,0); a.rotation.z=i*Math.PI/3; box(a,.12,1.12,.1,W2,0,.6,0); ball(a,.09,W2,0,1.18,0);
        [[.45,.32],[.78,.22]].forEach(e=>[-1,1].forEach(v=>{ const z2=box(a,.08,e[1]*2,.08,W2,v*e[1]*.62,e[0]+e[1]*.8,0); z2.rotation.z=-v*.9; })); }
      const p2=rohr(kr,.22,.22,.18,mat(0xe8f8ff,{transparent:true,opacity:.8,emissive:0x3a7ab0}),0,0,.02,6); p2.rotation.x=Math.PI/2; p2.rotation.y=Math.PI/6;
      verschmelze(kr); kr.userData.lebendig=true;
      k.anim.push(t=>{ kr.rotation.z=t*.25; kr.rotation.y=Math.sin(t*.6)*.25; });
      schein(g,'rgba(170,230,255,.55)',0,0,.3,3.4); } },
  { x:-12, z:6.6, dreh:.15, steh:[-12,8.7], kasten:[2.8,1.3], treffer:[2.6,1.3,1.2], baue(g){ /* 3 Holzschlitten mit Gepäck */
      const R=0xc0303a;
      [-1,1].forEach(v=>{ box(g,2.3,.08,.08,R,-.05,.05,v*.38); const r=ring(g,.28,.045,R,1.1,.33,v*.38,Math.PI/2); r.rotation.z=-Math.PI/2; strich(g,[1.38,.33,v*.38],[1.3,.58,v*.38],.045,R);
        [-.9,-.3,.3,.9].forEach(x=>box(g,.07,.3,.07,R,x,.22,v*.38)); });
      for(let i=0;i<5;i++) box(g,2.2,.06,.15,HELLHOLZ,0,.4,-.36+i*.18);
      [-.9,.9].forEach(x=>box(g,.1,.05,.86,HOLZ2,x,.36,0));
      box(g,.9,.45,.62,0xe8703a,-.25,.65,0); ball(g,.31,0xe8703a,-.25,.86,0,1.45,.35,1); box(g,.09,.5,.66,GELB,-.25,.66,0); box(g,.09,.5,.66,GELB,.05,.66,0);
      box(g,.5,.3,.46,JACKE2,.6,.58,.02); box(g,.52,.05,.48,0x1a4a90,.6,.74,.02);
      strich(g,[1.3,.58,0],[1.75,.05,.25],.025,SEIL); strich(g,[1.75,.05,.25],[1.2,.03,.55],.025,SEIL); } },
  { x:-4, z:-1, steh:[-4,1.1], r:.65, treffer:[1.4,1.5,1.3], baue(g){ /* 4 Bergschuh mit Steigeisen auf einem flachen Stein */
      ball(g,.62,FELS2,0,.1,0,1.1,.35,.9); ball(g,.5,SCHNEE,-.12,.22,-.1,1,.2,.8);
      const b=gruppe(g,0,.33,0); b.rotation.y=.45; b.scale.setScalar(1.6);
      const BL=0x3a62b0;
      box(b,.62,.07,.26,0x2a2a30,0,.035,0); box(b,.5,.18,.24,BL,-.02,.16,0); ball(b,.13,BL,.2,.14,0,1,.75,.95);
      box(b,.26,.42,.25,BL,-.16,.42,0); box(b,.28,.08,.27,0xe8703a,-.16,.66,0); box(b,.04,.36,.16,0x2a4a90,-.02,.4,0);
      for(let i=0;i<4;i++) box(b,.03,.02,.2,GELB,-.02,.28+i*.09,0);
      /* Steigeisen: Rahmen unter der Sohle mit kleinen, stumpfen Zacken */
      box(b,.66,.025,.3,METALL,0,-.01,0); [-.05,.18].forEach(x=>box(b,.03,.16,.3,0xe8703a,x,.12,0));
      for(let i=0;i<5;i++) [-1,1].forEach(v=>{ const z=kegel(b,.022,.05,METALL2,-.24+i*.12,-.045,v*.12); z.rotation.x=Math.PI; });
      [-1,1].forEach(v=>{ const z=kegel(b,.022,.05,METALL2,.33,.0,v*.06); z.rotation.z=-Math.PI/2; }); } },
  { x:11, z:-3.5, steh:[11,-1.5], r:.5, treffer:[1.3,3.6,1.3], baue(g,k){ /* 5 rot-weiße Messstange im Eis */
      walze(g,.6,.04,mat(0x9fd4f0,{emissive:0x1a4a6a}),0,.03,0); ball(g,.36,SCHNEE,0,.05,0,1,.45,1);
      walze(g,.08,3.3,WEISS,0,1.65,0); for(let i=0;i<6;i++) walze(g,.086,.26,0xc0303a,0,.42+i*.52,0);
      ball(g,.11,0xc0303a,0,3.33,0);
      const f=lebt(g,.08,3.02,0); box(f,.72,.42,.02,0x2e6ac8,.37,0,0); box(f,.72,.06,.025,WEISS,.37,0,0);
      k.anim.push(t=>{ f.rotation.y=Math.sin(t*2.2)*.35; }); } },
  { x:13, y:1.9, z:-13.4, wand:'hinten', steh:[13,-11.3], treffer:[3.3,2.5,.6], trefferY:-1.25, baue(g){ /* 6 Gletschertafel mit gemaltem Gletscher */
      box(g,3.3,2.4,.14,0x2a5a8a,0,0,.07); [[0,1.2,3.4,.14],[0,-1.2,3.4,.14],[-1.65,0,.14,2.5],[1.65,0,.14,2.5]].forEach(e=>box(g,e[2],e[3],.2,0x14304a,e[0],e[1],.12));
      BX.tafel(g,tafelBild(),3.0,2.1,0,0,.16);
      [-1.2,1.2].forEach(x=>{ box(g,.12,.3,.3,METALL2,x,1.35,.12); });
      ball(g,1,SCHNEE,0,1.3,.12,1.75,.12,.22); } },
  { x:4.5, z:-5.5, steh:[4.5,-3.3], kasten:[2.6,2.0], treffer:[2.4,2.0,2.0], baue(g){ /* 7 großer Eisblock mit Luftblasen */
      ball(g,1.1,SCHNEE,0,0,0,1.1,.18,1);
      const e=gruppe(g,0,0,0); e.rotation.y=.25;
      box(e,1.7,1.5,1.4,KLAR,0,.8,0);
      [[-.4,.5,.2,.07],[.2,.9,-.1,.05],[.5,.4,.3,.06],[-.2,1.2,.1,.04],[.3,1.25,.35,.05],[-.55,.95,-.3,.06],[0,.6,-.4,.05],[.6,1.0,-.2,.04]].forEach(b=>ball(e,b[3],WEISS,b[0],b[1],b[2]));
      [[-.3,.9,.71,.7,.03],[.25,.55,.71,.5,.03]].forEach(r=>{ const s=box(e,r[3],r[4],.01,0xeaf8ff,r[0],r[1],r[2]); s.rotation.z=.5; });
      box(e,1.62,.14,1.32,SCHNEE,0,1.6,0); ball(e,.6,SCHNEE,-.2,1.65,.05,1.3,.25,1);
      const k2=gruppe(g,.95,0,.45); k2.rotation.y=.8; box(k2,.5,.4,.45,KLAR,0,.21,0); box(k2,.44,.06,.4,SCHNEE,0,.44,0); } },
  { x:-5, z:8, steh:[-5,10.4], r:1.35, treffer:[2.8,2.4,2.4], baue(g,k){ /* 8 Schneehaufen mit rotem Fähnchen */
      ball(g,1.35,SCHNEE,0,0,0,1,.62,.95); ball(g,.85,SCHNEE2,.75,.05,.45,1,.6,1); ball(g,.75,SCHNEE,-.7,.1,-.3,1,.7,1); ball(g,.5,WEISS,.1,.78,0,1,.6,1);
      walze(g,.035,1.6,0x5a3a1c,.35,1.3,-.1); ball(g,.05,0x5a3a1c,.35,2.12,-.1);
      const f=lebt(g,.38,1.92,-.1); box(f,.62,.36,.02,0xe8403a,.32,0,0);
      k.anim.push(t=>{ f.rotation.y=Math.sin(t*2.6+1)*.4; }); } },
  { x:-10, z:-3, steh:[-7.6,-3], kasten:[3.4,4.6], treffer:[3.6,1.3,3.0], baue(g){ /* 9 Aluleiter als Brücke über einer schmalen Gletscherspalte, Seil als Geländer */
      spalte(g,0,0,4.4,1.1,0);
      [-1.45,1.45].forEach(x=>box(g,.5,.06,.85,HOLZ2,x,.05,0));
      [-.28,.28].forEach(z=>box(g,3.2,.08,.07,METALL,0,.16,z));
      for(let i=0;i<11;i++) box(g,.06,.05,.56,0xa8b0bc,-1.4+i*.28,.18,0);
      [-1,1].forEach(v=>{ [-1.5,1.5].forEach(x=>{ walze(g,.05,1.0,HOLZ2,x,.5,v*.55); ball(g,.07,SEIL,x,1.02,v*.55); });
        strich(g,[-1.5,.95,v*.55],[0,.76,v*.52],.025,SEIL); strich(g,[0,.76,v*.52],[1.5,.95,v*.55],.025,SEIL); }); } },
  { x:11, z:6, steh:[10.4,8.8], kasten:[4.2,3.0], treffer:[4.2,2.2,3.0], baue(g,k){ /* 10 oranges Kuppelzelt mit Messgeräten davor */
      const zg=gruppe(g,.6,0,-.2);
      ball(zg,1.4,ORANGE,0,0,0,1.15,.95,1); ball(zg,.55,0xc8600e,0,.42,1.28,.9,1.0,.18); box(zg,.025,.85,.03,DUNKEL,0,.45,1.38);
      [-1,1].forEach(v=>{ const r=ring(zg,1.45,.03,DUNKEL,0,0,0,Math.PI); r.rotation.y=v*Math.PI/4; r.scale.y=.92; });
      ball(zg,1.05,0xf2a040,0,.02,0,1.3,.12,1.15);
      verschmelze(zg); zg.userData.lebendig=true;
      k.anim.push(t=>{ zg.scale.x=1+Math.sin(t*1.7)*.025; zg.scale.y=1+Math.sin(t*1.7+1)*.018; zg.rotation.z=Math.sin(t*1.3)*.012; });
      [[-1.6,-.6],[1.9,.4],[.2,-1.7]].forEach(e=>{ strich(g,[.6+e[0]*.6,.95,-.2+e[1]*.6],[.6+e[0]*1.15,.03,-.2+e[1]*1.15],.012,0xd8d8d0); box(g,.08,.1,.08,METALL2,.6+e[0]*1.15,.05,-.2+e[1]*1.15); });
      /* Messmast mit Windrad, Messkasten und Solarplatte */
      const mx=-1.5, mz=.7;
      [0,2.1,4.2].forEach(a=>strich(g,[mx,1.2,mz],[mx+Math.cos(a)*.45,0,mz+Math.sin(a)*.45],.025,METALL2));
      walze(g,.03,1.0,METALL,mx,1.55,mz);
      box(g,.34,.28,.2,WEISS,mx,1.2,mz+.12); box(g,.24,.12,.02,mat(0x60d0ff,{emissive:0x2a7aa0}),mx,1.24,mz+.23); ball(g,.025,mat(0x60e060,{emissive:0x30a030}),mx+.12,1.12,mz+.23);
      const sp=box(g,.55,.03,.38,0x1a3a6a,mx,1.72,mz+.05); sp.rotation.x=.5;
      const wr=lebt(g,mx,2.08,mz); ball(wr,.05,METALL2,0,0,0);
      for(let i=0;i<3;i++){ const a=i*2.094; strich(wr,[0,0,0],[Math.cos(a)*.26,0,Math.sin(a)*.26],.012,METALL2); ball(wr,.07,WEISS,Math.cos(a)*.28,0,Math.sin(a)*.28,1,1,1); }
      k.anim.push(t=>{ wr.rotation.y=t*4; });
      /* Messkoffer auf dem Schnee */
      box(g,.62,.34,.4,0xd8d8d0,-.4,.17,1.1); box(g,.64,.04,.42,0x8a8a90,-.4,.35,1.1); box(g,.2,.05,.04,DUNKEL,-.4,.4,1.1); } }
];

return { titel:'Der Gletscher', breite:B, tiefe:T, himmel:0xd6e8f4, baue, gegenstaende, verstecke };
})();

/* Raum 4: Die Steilwand (2D-Raum 4). Außenraum am Fuß einer hohen grauen Felswand in der warmen Nachmittagssonne.
   Boden aus Geröll und Kies mit Grasflecken, Latschen (Bergkiefern), kleine Tannen, Felsgruppen mit Edelweiß und Alpenrosen.
   Hinten ragt die Felswand steil auf (mit Felsband, auf dem Gämsen laufen), links und rechts fallen Felsgrate nach vorn ab;
   dazwischen sieht man die Bergkette in der Ferne. Ein Wanderweg aus Steinplatten führt vom Start zum Kamin,
   ein kleiner Bach fließt aus der Quelle hinten rechts quer durch den Raum nach vorn (flach, mit Trittsteinen, begehbar).
   Hinten an der Wand von links: Kletterhaken, Gesteinstafel, Kletterer am Seil mit sichernder Person, Zahlenschloss, Kamin, Seilrolle.
   Vorn links Kletterhelm und Bergkristall, Mitte die Materialkiste, Totholz, zwei Gämsen;
   vorn rechts der Steinbock auf seinem Felsblock, hinten rechts die Bergquelle, links hinten der Erste-Hilfe-Kasten am Pfosten,
   links in der Felswand das Vogelnest.
   Leben: Kletterer steigt langsam auf und ab, die sichernde Person schaut hoch, Steinbock bewegt den Kopf, Gämsen laufen auf dem Felsband
   und grasen am Boden, Bergdohlen kreisen, eine Dohle am Nest nickt, Quelle und Bach fließen, der Bergkristall glitzert, Falter, Wolken.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Erste-Hilfe-Kasten) und 10 (Vogelnest) sind neu.
   Ausgang: der Kamin (enge Felsrinne nach oben) in der Rückwand bei x = 6.5. Eine schwere rötliche Felsplatte versperrt ihn; beim Öffnen wird sie
   an zwei Seilen über eine Umlenkrolle hochgezogen, dahinter führen Trittbügel nach oben. Zahlenschloss links daneben am Fels. */
RAEUME3D.bergexpedition[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, MOOS, MOOS2, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS,
  SCHWARZ, GOLD, METALL, METALL2, DUNKEL, FELS, FELS2, FELS3, JACKE, JACKE2, JACKE3, ROSA, LILA } = BX;
const B=36, T=27, HINTEN=-13.5;
const AX=6.5;                        /* Mitte des Kamins */
const KB=3.2;                        /* Breite des Kamins */
const SX=AX-2.75, SY=1.55;           /* Zahlenschloss */
const LEISTE=6.0;                    /* Höhe des Felsbands mit den Gämsen */
const KX=-3.0;                       /* x des Kletterers */
const HORN=0x5a4a38, BOCK=0x8a7258, BOCK2=0x6a5640, NADEL=0x2f5a32, NADEL2=0x3a6a3a, NADEL3=0x264a2a, MOOSD=0x4a6a2a, MOOSD2=0x3e5a26, AST=0x5a3e26;
/* Bachlauf: von der Quelle hinten rechts nach vorn */
const BACH=[[15.0,-10.5],[13.2,-8.2],[10.6,-6.4],[9.2,-3.0],[8.2,1.5],[8.6,5.0],[7.8,9.0],[7.2,13.0],[6.8,17.0],[6.0,24.0]];

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const DODE=new THREE.DodecahedronGeometry(1,0);
/* Sparsame Geometrien (wenige Dreiecke): Kugeln, Walzen, Kegel, kleine Steine */
const LOWS=new THREE.SphereGeometry(1,10,7), LOWC=new THREE.CylinderGeometry(1,1,1,10), LOWK=new THREE.ConeGeometry(1,1,8), K6=new THREE.SphereGeometry(1,6,4), K5=new THREE.SphereGeometry(1,5,3),
  OKTA=new THREE.OctahedronGeometry(1,0), WALDK=new THREE.ConeGeometry(1,1,5);
/* Während des Bauens die Standard-Kugeln, -Walzen und -Kegel gegen sparsame tauschen (auch in BX-Bausteinen), danach zurück */
function spar(fn){ const a=GEO.sph, b=GEO.cyl, c=GEO.cone; GEO.sph=LOWS; GEO.cyl=LOWC; GEO.cone=LOWK; try{ return fn(); } finally { GEO.sph=a; GEO.cyl=b; GEO.cone=c; } }
/* Ring mit wenigen Dreiecken (ersetzt hier den allgemeinen ring) */
function ring(p,r,d,c,x,y,z,bogen){ const t=new THREE.Mesh(new THREE.TorusGeometry(r,d,5,16,bogen||Math.PI*2),typeof c==='number'?mat(c):c); t.position.set(x,y,z); t.castShadow=true; p.add(t); return t; }
/* kantiger Brocken (für Felsrelief, Felsblöcke, Felsnischen) */
function brocken(par,x,y,z,sx,sy,sz,farbe,dreh){
  const m=new THREE.Mesh(DODE,BX.kantig(farbe||FELS)); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.rotation.set((dreh||0)*.3,dreh||0,(dreh||0)*.2);
  m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* dunkle Moospolster: mehrere kleine Bälle an der Seite eines Felsens (nicht flach obenauf) */
function moos(par,x,y,z,s){
  [[0,0,0,1],[.6,-.25,.3,.75],[-.55,-.3,.2,.7]].forEach((e,i)=>brocken(par,x+e[0]*s*.4,y+e[1]*s*.4,z+e[2]*s*.4,.2*s*e[3],.15*s*e[3],.2*s*e[3],i%2?MOOSD2:MOOSD,i));
}
/* Seilstück, das man jedes Bild neu zwischen zwei Punkten spannen kann */
function seil(par,farbe,r){
  const m=walze(par,r||.035,1,farbe,0,0,0);
  return (a,b)=>{ const A=V(a[0],a[1],a[2]), d=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]), l=d.length(); m.position.copy(A).addScaledVector(d,.5); m.scale.y=Math.max(.01,l); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); };
}

/* ---------- Bilder ---------- */
function bodenBild(){
  return BX.kornBild('#9c958a',['rgba(70,66,60,.42)','rgba(200,194,182,.55)','rgba(130,118,96,.35)','rgba(110,140,70,.22)','rgba(60,56,52,.3)'],false);
}
function wasserBild(){
  return bild(64,256,(g)=>{ g.fillStyle='#3a8ac8'; g.fillRect(0,0,64,256);
    for(let i=0;i<60;i++){ g.strokeStyle=i%3?'rgba(255,255,255,.4)':'rgba(20,70,130,.3)'; g.lineWidth=1.5+zufall()*2; const x=zufall()*64, y=zufall()*256; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+4,y+8,x,y+18); g.stroke(); } });
}
/* Tafel mit gemalten Gesteinsschichten (ohne Text) */
function gesteinBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#ece6da'; g.fillRect(0,0,512,384);
    const F=['#d8c090','#a8a49a','#c89a70','#8a7a6a','#b8865a','#6a6660'];
    F.forEach((c,i)=>{ const y=34+i*52; g.fillStyle=c; g.beginPath(); g.moveTo(30,y+Math.sin(30/50+i)*8);
      for(let x=30;x<=482;x+=16) g.lineTo(x,y+Math.sin(x/50+i)*8);
      for(let x=482;x>=30;x-=16) g.lineTo(x,y+50+Math.sin(x/60+i*1.3)*7);
      g.closePath(); g.fill();
      g.fillStyle='rgba(40,36,30,.25)'; for(let j=0;j<18;j++){ g.beginPath(); g.ellipse(40+zufall()*430,y+12+zufall()*30,2+zufall()*5,2+zufall()*3,0,0,7); g.fill(); } });
    /* kleine Versteinerung (Schneckenhaus) in einer Schicht */
    g.strokeStyle='#5a4a3a'; g.lineWidth=4; g.beginPath(); for(let a=0;a<14;a+=.2){ const r=2+a*1.9, x=380+Math.cos(a)*r, y=196+Math.sin(a)*r; if(a===0) g.moveTo(x,y); else g.lineTo(x,y); } g.stroke();
    g.strokeStyle='#4a4640'; g.lineWidth=10; g.strokeRect(5,5,502,374); });
}

/* ---------- Pflanzen als Instanzen (wenige Zeichenaufrufe, wenige Dreiecke) ---------- */
const LB=[], LS=[], AR=[], EWB=[], EWS=[];
/* Latsche: flach und breit, kriechende Äste mit Nadelbüscheln an den Enden */
function latsche(x,z,s,rosen){
  const n=5, kipp=1.25;
  for(let i=0;i<n;i++){ const a=i*6.283/n+zufall()*.6, L=(.8+zufall()*.35)*s, h=Math.sin(kipp)*L, c=Math.cos(a), d=-Math.sin(a);
    LS.push([x+c*h*.5,.12*s+Math.cos(kipp)*L*.5,z+d*h*.5,.07*s,L,.07*s,AST,a,0,-kipp]);
    LB.push([x+c*h*.85,(.28+zufall()*.08)*s,z+d*h*.85,(.5+zufall()*.15)*s,.2*s,(.42+zufall()*.12)*s,[NADEL,NADEL2,NADEL3][i%3],a]);
    LB.push([x+c*h*.45,(.36+zufall()*.08)*s,z+d*h*.45,.36*s,.18*s,.34*s,[NADEL2,NADEL,NADEL3][i%3],a]);
    if(rosen) for(let j=0;j<3;j++) AR.push([x+c*h*(.4+j*.22)+(zufall()-.5)*.3*s,.47*s,z+d*h*(.4+j*.22)+(zufall()-.5)*.3*s,.08,.065,.08,[0xe0508a,0xf06a9a,0xd03a7a][j]]); }
  LB.push([x,.42*s,z,.4*s,.2*s,.4*s,NADEL]);
}
/* Edelweiß: weiße Sternblüte aus kleinen Kugeln */
function edelweiss(x,z,s){
  for(let i=0;i<5;i++){ const a=i*1.257; EWB.push([x+Math.cos(a)*.07*s,.2*s,z+Math.sin(a)*.07*s,.075*s,.022*s,.04*s,0xf4f4ee,-a]); }
  EWB.push([x,.215*s,z,.035*s,.03*s,.035*s,0xe8e0a0]);
}

/* ---------- Bauteile ---------- */
/* Steinbock, Blick nach +x. Rückgabe Kopf (bewegt) */
function steinbock(par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  ball(r,.45,BOCK,0,.98,0,1.5,.85,.8); ball(r,.3,0xd8ccb8,.05,.82,0,1.3,.6,.7); ball(r,.28,BOCK2,-.58,1.08,0,.8,.8,.8);
  [[.42,.17],[.42,-.17],[-.45,.17],[-.45,-.17]].forEach(e=>{ walze(r,.065,.72,BOCK,e[0],.38,e[1]); walze(r,.07,.1,0x2a221a,e[0],.04,e[1]); });
  kegel(r,.06,.16,BOCK2,-.72,1.12,0).rotation.z=1.3;
  rohr(r,.18,.26,.5,BOCK,.55,1.3,0,10).rotation.z=-.7;
  verschmelze(r);
  const kopf=lebt(g,.78,1.52,0), k2=gruppe(kopf,0,0,0);
  ball(k2,.2,BOCK,.08,0,0,1.35,.85,.8); ball(k2,.11,0x6a5a48,.32,-.08,0,1,.8,.9); ball(k2,.07,0x3a2e22,.18,-.26,0,.6,1.3,.6);
  [-1,1].forEach(v=>{ ball(k2,.035,SCHWARZ,.2,.07,v*.12); ball(k2,.08,BOCK,-.04,.08,v*.19,.5,.3,1.2);
    /* große gebogene Hörner: Bogen nach oben und hinten, mit Wülsten */
    const R=.5, h=ring(k2,R,.065,HORN,.02-R,.2,v*.09,Math.PI*1.08); h.rotation.y=v*.12;
    for(let i=1;i<7;i++){ const a=i*.48; ball(k2,.075,0x6e5c46,.02-R+Math.cos(a)*R,.2+Math.sin(a)*R,v*.09,1,1,1); } });
  verschmelze(k2);
  return kopf;
}
/* Bergdohle (sitzend) mit kräftig gelbem Schnabel und roten Beinen, Blick nach +x. Rückgabe Kopf (bewegt) */
function dohle(par,x,y,z,dreh,gr){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; g.scale.setScalar(gr||1); const r=gruppe(g,0,0,0);
  ball(r,.15,0x1c1c22,0,.2,0,1.3,.9,.9); box(r,.24,.03,.13,0x1c1c22,-.27,.17,0).rotation.z=-.3; [-1,1].forEach(v=>{ ball(r,.11,0x2a2a34,-.03,.22,v*.1,1.3,.6,.35); walze(r,.018,.12,0xe8302a,.02,.06,v*.06); box(r,.1,.02,.05,0xe8302a,.05,.005,v*.06); });
  verschmelze(r);
  const kopf=lebt(g,.16,.34,0); ball(kopf,.1,0x1c1c22,0,0,0); kegel(kopf,.035,.13,0xffd21a,.13,-.01,0).rotation.z=-Math.PI/2; [-1,1].forEach(v=>ball(kopf,.022,0xf0f0e0,.06,.03,v*.07));
  verschmelze(kopf);
  return kopf;
}
/* Gämse (aus der Ziege), läuft auf dem Felsband hin und her (weite 0: steht) */
function gaemse(k,sc,x0,y,z,weite,tempo,ph,gr){
  const w=lebt(sc,x0,y,z), z0=BX.ziege(k,w,0,0,0,{ gr:gr||.55, farbe:0x8a6440, phase:ph });
  const s=gruppe(z0.kopf,0,0,0); [-1,1].forEach(v=>ball(s,.06,0x2a1e14,.2,.02,v*.1,1.6,.5,.5)); verschmelze(s);
  if(weite>0) k.anim.push(t=>{ const u=t*tempo+ph; w.position.x=x0+Math.sin(u)*weite; w.rotation.y=Math.cos(u)>=0?0:Math.PI; });
  return w;
}
/* ---------- Felswände ---------- */
function felswaende(k,sc){
  const fb=BX.felsBild([138,133,126]), fd=BX.felsBild([86,82,78]), hell=BX.felsBild([160,154,144]);
  const hinten=k.wand('hinten'), links=k.wand('links'), rechts=k.wand('rechts');
  /* Rückwand mit Lücke für den Kamin: [x1, x2, Höhe] */
  const L=AX-KB/2, R=AX+KB/2;
  [[-19.5,-13,17],[-13,-6.5,19],[-6.5,-1,16],[-1,L,20],[R,13,17],[13,19.5,18]].forEach(e=>{ const w=e[1]-e[0]; BX.mauer(hinten,fb,w,e[2],3.4,(e[0]+e[1])/2,e[2]/2,-15.2); });
  BX.mauer(hinten,fd,KB+.4,14,1,AX,7,-17.3);                 /* Rückseite der Felsrinne (dunkel) */
  BX.mauer(hinten,hell,9,.5,1.6,-11,LEISTE-.25,-13.3);          /* Felsband für die Gämsen */
  BX.mauer(hinten,hell,4,.4,1.0,15,9.2,-13.6);                  /* kleines Felsband rechts */
  /* Felsrelief an der Wand (frei um die Gegenstände, die Kletterroute, die Seile und den Kamin) */
  const rel=gruppe(hinten,0,0,0);
  for(let i=0;i<70;i++){ const x=-18+zufall()*36, y=.4+zufall()*15;
    if(Math.abs(x-AX)<KB/2+.7) continue;
    if(y<4.4 && (Math.abs(x+13)<2.2 || Math.abs(x+7.5)<1.9 || Math.abs(x-11.5)<1.6 || Math.abs(x-SX)<1.2)) continue;
    if(Math.abs(x+11)<5 && Math.abs(y-LEISTE)<1.1) continue;
    if(Math.abs(x-KX)<1.1 || [-10,-5.2,9.6,-16.2].some(q=>Math.abs(x-q)<.6)) continue;
    const s=.35+zufall()*.7; brocken(rel,x,y,HINTEN-.05,s*1.3,s*.8,s*.45,[FELS,FELS2,FELS3][i%3],zufall()*3); }
  /* Felszacken oben auf der Kante */
  [[-17,17],[-14.5,17],[-11,19],[-8,19],[-4,16],[-2,16],[1,20],[3.5,20],[9.5,17],[11.5,17],[14.5,18],[17.5,18]].forEach((e,i)=>brocken(rel,e[0],e[1],-14.6,1.4+(i%3)*.4,1.2+(i%2)*.6,1.3,[FELS,FELS2][i%2],i));
  /* Geröll am Wandfuß (niedrig aufgelöste Brocken) */
  const ger=[]; for(let i=0;i<100;i++){ const x=-17.6+zufall()*35.2, z=HINTEN+.1+zufall()*zufall()*1.3; if(Math.abs(x-AX)<KB/2+.2) continue; const s=.06+zufall()*.18; ger.push([x,s*.4,z,s*1.2,s*.7,s,[0x8a857e,0x6a655e,0xaaa59c,0x9a948a][i%4],zufall()*3]); }
  BX.viele(sc,OKTA,ger);
  verschmelze(rel);
  /* Seitliche Felsgrate: hinten hoch, nach vorn niedriger */
  const SEG=[[-13.5,-7,12],[-7,-1,9],[-1,4,6],[4,9,3.6],[9,14.5,2.6]];
  [[links,-1],[rechts,1]].forEach(([w,v])=>{
    SEG.forEach(e=>{ const l=e[1]-e[0]; BX.mauer(w,fb,3.4,e[2],l,v*19.7,e[2]/2,(e[0]+e[1])/2); });
    const r2=gruppe(w,0,0,0);
    for(let i=0;i<40;i++){ const z=-13+zufall()*27, hmax=z<-7?12:z<-1?9:z<4?6:z<9?3.6:2.6, y=.4+zufall()*(hmax-.8);
      if(v<0 && Math.abs(z+5)<2.2 && y<3.4) continue;   /* Vogelnest frei lassen */
      const s=.35+zufall()*.6; brocken(r2,v*17.95,y,z,s*.45,s*.8,s*1.3,[FELS,FELS2,FELS3][i%3],zufall()*3); }
    SEG.forEach((e,i)=>{ if(v>0 && i===2) return; brocken(r2,v*19.5,e[2],(e[0]+e[1])/2,1.6,1.0+(i%2)*.5,(e[1]-e[0])*.45,[FELS,FELS2][i%2],i); });
    verschmelze(r2); });
  /* Raumrand als Hindernis */
  k.kasten(-18.6,0,1.2,T+2); k.kasten(18.6,0,1.2,T+2); k.kasten((-B/2+L)/2,-14.1,L+B/2,1.2); k.kasten((R+B/2)/2,-14.1,B/2-R,1.2);
}

/* ---------- Umgebung: Boden, Himmel, Berge, Wald, Vorderkante ---------- */
function umgebung(k,sc){
  const t=bodenBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/7,280/7);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m);
  BX.himmel(k,sc,{ farben:[[0,'#3f86d8'],[.3,'#7ab2e6'],[.45,'#f4d6a8'],[.5,'#ffe6bc'],[1,'#e6d0b0']], sonne:[60,40,-70,34], sonnenFarbe:'rgba(255,226,160,.95)' });
  BX.bergkette(k,sc,{ vorn:true, n:30, r1:72, r2:120, h1:24, h2:58, schnee:.3 });
  /* ferner Wald aus kleinen Tannen (Instanzen) */
  const W=[], S=[];
  for(let i=0;i<150;i++){ const a=zufall()*6.283, r=24+zufall()*40, x=Math.cos(a)*r, z=Math.sin(a)*r; if(z<-17) continue; const h=2.5+zufall()*3;
    W.push([x,h*.5,z,h*.32,h,h*.32,[TANNE,TANNE2,0x2a5a34][i%3]]); }
  BX.viele(sc,WALDK,W);
  /* Felsbrocken draußen vor dem Raum */
  for(let i=0;i<40;i++){ const x=-30+zufall()*60, z=14.6+zufall()*14, s=.4+zufall()*1.1; S.push([x,s*.35,z,s*1.2,s*.7,s,[0x8a857e,0x6a655e,0xaaa59c][i%3],zufall()*3]); }
  BX.viele(sc,DODE,S);
  /* Vorderkante: niedrige Felsen und Latschen als Grenze (Lücke für den Bach) */
  const vk=gruppe(sc,0,0,0);
  for(let x=-17.5;x<=17.5;x+=1.8){ if(Math.abs(x-7.0)<1.0) continue; const s=.5+zufall()*.45; if(zufall()<.6) brocken(vk,x+zufall()*.6,s*.4,14.3+zufall()*.6,s*1.3,s*.75,s,[FELS,FELS2,FELS3][Math.floor(zufall()*3)],zufall()*3); else latsche(x,14.7,.8+zufall()*.3,zufall()<.4); }
  verschmelze(vk);
  k.kasten(0,14.1,B+2,1.2);
  /* kleine Tannen draußen vorn an den Seiten */
  const tw=gruppe(sc,0,0,0);
  [[-15,16.5,3.0],[-11,17.5,2.6],[11.5,17,2.8],[15.5,16,3.2],[-21,8,4.6],[-22,1,5.2],[21.5,7,4.4],[22,-1,5.0],[-21.5,14,3.8],[22,13.5,3.6]].forEach(e=>BX.tanne(tw,e[0],e[1],e[2]));
  verschmelze(tw);
}

/* ---------- Bach aus der Quelle: flaches Wasserband mit Ufersteinen und Trittsteinen (begehbar) ---------- */
function bach(k,sc){
  const P=[], N=[], U=[], I=[]; let lang=0; const br=.45;
  BACH.forEach((p,i)=>{ const a=BACH[Math.max(0,i-1)], b=BACH[Math.min(BACH.length-1,i+1)], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1, nx=-dz/l, nz=dx/l;
    if(i) lang+=Math.hypot(p[0]-BACH[i-1][0],p[1]-BACH[i-1][1]);
    const w=br*(i<2?.7:1);
    P.push(p[0]+nx*w,.03,p[1]+nz*w, p[0]-nx*w,.03,p[1]-nz*w); N.push(0,1,0,0,1,0); U.push(0,lang/2,1,lang/2);
    if(i) { const o=(i-1)*2; I.push(o,o+1,o+2, o+1,o+3,o+2); } });
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); geo.setIndex(I);
  const wt=wasserBild(); wt.wrapS=wt.wrapT=THREE.RepeatWrapping;
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:wt,emissive:0x0a2a48,side:THREE.DoubleSide})); m.receiveShadow=true; sc.add(m);
  k.anim.push(t=>{ wt.offset.y=-t*.35; });
  /* Ufersteine links und rechts */
  const ST=[];
  for(let i=1;i<BACH.length;i++){ const a=BACH[i-1], b=BACH[i], l=Math.hypot(b[0]-a[0],b[1]-a[1]), nx=-(b[1]-a[1])/l, nz=(b[0]-a[0])/l, n=Math.round(l/.55);
    for(let j=0;j<n;j++){ const u=j/n, x=a[0]+(b[0]-a[0])*u, z=a[1]+(b[1]-a[1])*u; [-1,1].forEach(v=>{ if(zufall()<.25) return; const s=.1+zufall()*.13, d=br+.08+zufall()*.12;
      ST.push([x+nx*d*v,s*.35,z+nz*d*v,s*1.3,s*.6,s,[0x8a857e,0x6a655e,0xaaa59c,0x7a7268][(i+j)%4],zufall()*3]); }); } }
  /* Trittsteine im Wasser */
  [[8.8,-1.0],[9.25,-1.25],[8.35,-.8],[8.15,7.0],[8.65,7.15]].forEach(e=>ST.push([e[0],.07,e[1],.26,.12,.22,0xb0aa9e,zufall()*3]));
  BX.viele(sc,OKTA,ST);
}

/* ---------- Ausgang: Kamin mit Felsplatte ---------- */
function baueTuer(k,sc){
  const Z=HINTEN, fest=gruppe(sc,0,0,0);
  /* Trittbügel aus Stahl in der Felsrinne, ganz nach oben */
  for(let i=0;i<16;i++){ const y=.55+i*.55; box(fest,.75,.07,.07,METALL,AX,y,-16.62); [-1,1].forEach(v=>box(fest,.07,.07,.3,METALL,AX+v*.36,y,-16.75)); }
  strich(fest,[AX+1.2,.3,-16.6],[AX+1.2,9.5,-16.6],.03,METALL2);
  /* Umlenkrolle auf einem Stahlbalken quer über der Rinne */
  quer(walze(fest,.13,KB+.8,METALL2,AX,12,-14.5));
  [-1,1].forEach(v=>{ const r=ring(fest,.28,.07,DUNKEL,AX+v*.85,11.75,-14.5); r.rotation.y=Math.PI/2; walze(fest,.12,.12,METALL,AX+v*.85,11.75,-14.5).rotation.z=Math.PI/2; });
  /* Zugseile laufen hinter der Rolle die Rinne hinunter */
  [-1,1].forEach(v=>strich(fest,[AX+v*.85,11.5,-14.75],[AX+v*.55,.1,-16.3],.05,ORANGE));
  /* dunkler Spalt ringsum die Platte (Schatten an den Seiten und unten) */
  [-1,1].forEach(v=>box(fest,.22,4.7,.06,0x24201c,AX+v*(KB/2+.38),2.35,Z+.04));
  box(fest,KB+.9,.06,.9,0x3a342e,AX,.03,Z+.5);
  /* Stahlplatte mit dem Zahlenschloss links neben dem Kamin */
  box(fest,1.4,1.15,.12,METALL2,SX,SY,Z+.06); [[-.58,.48],[.58,.48],[-.58,-.48],[.58,-.48]].forEach(e=>ball(fest,.05,METALL,SX+e[0],SY+e[1],Z+.13));
  const zs=BX.zahlenschloss(fest,SX,SY,Z+.24); zs.scale.setScalar(1.3);
  verschmelze(fest);
  /* rötliche Felsplatte (bewegt) mit Stahlband, großen Ösen und orangen Seilen */
  const P0=0, HP=4.4, HUB=6.0, PZ=Z+.2, pl=lebt(sc,AX,P0,PZ);
  BX.mauer(pl,BX.felsBild([196,150,118]),KB+.5,HP,.6,0,HP/2,0);
  const pr=gruppe(pl,0,0,0);
  [[-1.75,.4],[-1.8,1.6],[-1.7,2.9],[-1.75,4.0],[1.75,.5],[1.8,1.7],[1.7,3.0],[1.75,4.1]].forEach((e,i)=>brocken(pr,e[0],e[1],.05,.3,.55,.4,[0xa87a5a,0x8a6448][i%2],i));
  box(pr,KB+.56,.16,.68,METALL2,0,HP-.35,0); box(pr,KB+.56,.16,.68,METALL2,0,.5,0);
  [-1,1].forEach(v=>{ const r=ring(pr,.24,.07,GOLD,v*.85,HP+.2,.05); r.rotation.y=Math.PI/2; box(pr,.24,.36,.72,METALL2,v*.85,HP-.12,0);
    strich(pr,[v*.85,HP+.2,.33],[v*.85,HP-.35,.34],.06,ORANGE); });
  verschmelze(pr);
  const seile=[-1,1].map(v=>seil(sc,ORANGE,.06));
  const glanz=schein(sc,'rgba(255,225,110,.4)',SX,SY,Z+.7,1.5);
  k.kasten(AX,-13.6,KB+.6,1.4);
  let tuer=null;
  tuer=ausgang(k,{ name:'Felsplatte', einfach:'Stein-Platte', steh:[AX,-11.3], durch:[AX,-15.9], hoch:3.0, losNach:1.6, warte:.8,
    treffer:{x:AX,y:2.2,z:-13.0,b:KB+.4,h:4.4,t:1.0}, schildOben:[AX,5.3,-12.6], glanz:[AX,2.3,-12.7], blick:{ pitch:.42, zoom:1.0, hoehe:.5 },
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,auf*1.15)), w=a*a*(3-2*a); pl.position.y=P0+w*HUB;
      seile.forEach((s,i)=>{ const v=i?1:-1; s([AX+v*.85,pl.position.y+HP+.3,PZ+.05],[AX+v*.85,11.5,-14.3]); });
      glanz.visible=!(tuer&&tuer.offen); } });
  /* Kletterbewegung der Figur in der Felsrinne */
  k.anim.push(t=>{ const f=k.figur&&k.figur(); if(!tuer.offen || !f || !(f.position.y>.05) || !(f.position.y<tuer.hoch-.02)) return; const u=f.userData, s=Math.sin(t*11);
    f.rotation.y=Math.PI; u.armL.rotation.x=-2.4+s*.5; u.armR.rotation.x=-2.4-s*.5; u.beinL.rotation.x=-.45-s*.45; u.beinR.rotation.x=-.45+s*.45; });
  return tuer;
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  BX.freiluft(k,{ boden:false, himmelLicht:0xfff0dc, grund:0x6a5a48, staerke:.82, sonne:0xffd8a0, sonneStaerke:.58 });
  umgebung(k,sc);
  felswaende(k,sc);
  bach(k,sc);
  const tuer=baueTuer(k,sc);

  /* ---------- Felsbrocken und Felsgruppen im Raum (Hindernisse) ---------- */
  const fg=gruppe(sc,0,0,0);
  [[-9.5,-7.5,1.0],[12.0,-3.8,.9],[16.2,-3.5,1.1],[1.5,2.5,.7],[10.5,10.0,1.0],[-16.2,10.5,1.2],[-9.0,11.8,.8],[-6.0,-9.4,.55],[16.8,11.2,.7],[-3.5,1.5,.8],[4.2,-7.6,.5]].forEach((e,i)=>{
    const g=gruppe(fg,e[0],0,e[1]); brocken(g,0,e[2]*.42,0,e[2]*1.15,e[2]*.72,e[2],[FELS,FELS3,FELS2][i%3],i); brocken(g,e[2]*.7,e[2]*.2,e[2]*.35,e[2]*.55,e[2]*.42,e[2]*.5,FELS2,i+1);
    moos(g,-e[2]*.75,e[2]*.35,e[2]*.45,e[2]); k.kreis(e[0],e[1],e[2]*1.05); });
  /* Edelweiß bei den Felsen und auf den Grasflecken */
  [[-8.6,-6.4],[11,-2.8],[2.4,1.6],[9.4,9.0],[-15.0,9.6],[-6.9,4.9],[-12.6,5.4],[-2.6,2.5],[4.9,-6.8],[-1.2,8.0],[5.6,9.9]].forEach((e,i)=>{ for(let j=0;j<2;j++) edelweiss(e[0]+(j-1)*.22,e[1]+(j%2)*.2,.9+(i%2)*.2); });
  /* Totholz: liegender alter Stamm mit Wurzelteller */
  { const g=gruppe(fg,-6.2,0,11.6); g.rotation.y=.2; quer(walze(g,.22,2.2,0x8a7a62,0,.22,0)); walze(g,.2,.03,0xc8b088,1.11,.22,0).rotation.z=Math.PI/2;
    ball(g,.45,0x6a5a44,-1.15,.35,0,.35,1,1);
    [[-.4,1],[.5,.8],[.9,-.3],[-.6,-.8],[0,-1.1]].forEach(e=>strich(g,[-1.15,.35,0],[-1.35,.35+e[1]*.45,e[0]*.55],.05,0x6a5a44));
    strich(g,[.3,.4,.1],[.6,.75,.3],.05,0x8a7a62); ball(g,.12,MOOSD,.2,.42,.12,1.3,.6,1); k.kasten(-6.2,11.6,2.6,.9); }
  verschmelze(fg);

  /* ---------- Latschen und Alpenrosen im Raum ---------- */
  [[-15.6,1.8,1.2,true],[-3.5,9.5,.9,true],[16.0,8.5,1.2,false],[4.5,12.2,.9,true],[-12.0,-3.0,.9,false],[11.5,-1.5,.8,true],[-16.8,-8.8,1.0,false],[1.0,-1.5,.8,true],[-0.5,10.5,.8,false],[-1.8,1.9,.7,true]].forEach(e=>{ latsche(e[0],e[1],e[2],e[3]); k.kreis(e[0],e[1],e[2]*.95); });
  /* Latschen auf dem Felsband */
  [[-14.6,LEISTE+.05,-12.9,.5],[-7.0,LEISTE+.05,-12.9,.45],[14.0,9.4,-13.4,.45]].forEach(e=>{ for(let i=0;i<4;i++) LB.push([e[0]+(zufall()-.5)*.8,e[1]+.15,e[2]+(zufall()-.5)*.4,e[3]*.9,e[3]*.35,e[3]*.7,[NADEL,NADEL2][i%2]]); });
  BX.viele(sc,K6,LB); BX.viele(sc,LOWC,LS); if(AR.length) BX.viele(sc,K5,AR);
  BX.viele(sc,K5,EWB);

  /* ---------- kleine Tannen (verdecken nichts Wichtiges) ---------- */
  [[-16.6,-11.8,4.4],[17.0,-7.4,4.0],[-16.9,12.3,3.4],[-5.5,-0.5,3.2]].forEach(e=>{ const tn=BX.tanne(sc,e[0],e[1],e[2]); k.kreis(e[0],e[1],.55); k.verdecker(tn,e[0],e[1],1.2); });

  /* ---------- Wanderweg aus Steinplatten vom Start zum Kamin ---------- */
  { const W=[[3.0,13.6],[3.1,11],[3.2,8.6],[3.6,6],[4.1,3.4],[4.6,.8],[5.1,-1.8],[5.5,-4.4],[5.9,-7],[6.3,-9.4],[6.5,-11.2]], PL=[];
    for(let i=1;i<W.length;i++){ const a=W[i-1], b=W[i]; for(let j=0;j<3;j++){ const u=j/3, x=a[0]+(b[0]-a[0])*u+(j%2?.22:-.22), z=a[1]+(b[1]-a[1])*u;
      PL.push([x,.03,z,.42+zufall()*.12,.05,.32+zufall()*.08,[0xb4ada0,0xa49c8e,0xc0b8aa][(i+j)%3],zufall()*3]); } }
    BX.viele(sc,DODE,PL); }

  /* ---------- Grasflecken (Halme und Blümchen) und Kiesel ---------- */
  const FL=[[-11,2,3.2,2.2],[-5,7,3,1.8],[1,8,2.2,1.6],[12,7.5,2.2,1.8],[-14,-6,2.2,2.4],[2.8,-1.5,1.6,1.4],[-1,-8,2.6,1.4],[13,-1,2.0,2.0],[-6,12.6,2.4,.9],[10.5,12.4,2.4,1.1],[-15,12.5,2,1.2],[-9,-11.5,2,.9],[-1.5,3.8,2,1.2]];
  const imFleck=(x,z)=>FL.some(f=>{ const a=(x-f[0])/f[2], b=(z-f[1])/f[3]; return a*a+b*b<1; });
  BX.wiesenschmuck(sc,-17.6,17.6,-13,13.6,1100,150,imFleck);
  const ki=[]; for(let i=0;i<180;i++){ const x=-17.6+zufall()*35.2, z=-12.8+zufall()*26.4, s=.04+zufall()*.09; ki.push([x,s*.3,z,s*1.3,s*.6,s,[0x8a857e,0x6a655e,0xb8b2a6,0x9a948a,0x7a6a58][i%5],zufall()*3]); }
  BX.viele(sc,OKTA,ki);

  /* ---------- Bunte Seile an der Wand (an festen Haken, hängen glatt herab) ---------- */
  const sw=gruppe(sc,0,0,0);
  [[-10,5.0,BLAU],[-5.2,11,0x7ad06a],[9.6,7.5,GELB],[-16.2,8,ROT]].forEach(e=>{ ring(sw,.12,.03,METALL,e[0],e[1],HINTEN+.12); strich(sw,[e[0],e[1]-.1,HINTEN+.16],[e[0]+.05,.25,HINTEN+.22],.035,e[2]); });
  /* Bohrhaken der Kletterroute neben dem Kletterer */
  for(let i=0;i<9;i++){ ring(sw,.08,.025,METALL,KX+.45+((i%2)?.25:-.25),1.4+i*1.25,HINTEN+.1); }
  verschmelze(sw);

  /* ---------- Licht (warme Nachmittagssonne als Aufhellung) ---------- */
  [[-8,6,2],[8,6,-5]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xffdcae,.22,24,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  /* Kletterer mit Helm steigt an der Wand am Seil langsam hoch und runter */
  { const ANKER=[KX,13.0,HINTEN+.12], kl=lebt(sc,KX,1,HINTEN+.5);
    const f=BX.person(k,kl,0,0,Math.PI,{ farbe:JACKE3, hose:0x34405a, kappe:ROT, haar:0x3a2414, ruhig:true });
    const gurt=gruppe(f.rumpf,0,0,0); rohr(gurt,.27,.27,.12,BLAU,0,.86,0,14); [-1,1].forEach(v=>ring(gurt,.12,.035,BLAU,v*.17,.7,0).rotation.x=Math.PI/2); verschmelze(gurt);
    const s1=seil(sc,0x30a0e0,.03);
    ring(sc,.14,.035,METALL,ANKER[0],ANKER[1],ANKER[2]);
    /* sichernde Person unten mit Helm, schaut nach oben */
    const s=BX.person(k,sc,KX+.95,-11.0,Math.PI+.25,{ farbe:0x3a8a5a, hose:0x4a4a52, kappe:GELB, haar:0x6a3a1a, ruhig:true });
    k.kreis(KX+.95,-11.0,.45);
    const s2=seil(sc,0x30a0e0,.03); s2(ANKER,[KX+.9,1.3,-11.35]);
    k.anim.push(t=>{ const u=.5-.5*Math.cos(t*.17), w=Math.sin(t*1.7);
      kl.position.y=1.0+u*4.8; kl.rotation.x=.08; f.rumpf.rotation.z=w*.06;
      f.armL.rotation.x=-2.6+w*.45; f.armR.rotation.x=-2.6-w*.45;
      s1(ANKER,[KX,kl.position.y+.95,HINTEN+.3]);
      s.kopf.rotation.x=-.45; s.armR.rotation.x=-1.1+Math.sin(t*.9)*.2; s.armL.rotation.x=-.5-Math.sin(t*.9)*.15; }); }
  /* Gämsen auf dem Felsband, auf dem rechten Grat und grasend am Boden (Mutter mit Kitz) */
  gaemse(k,sc,-11,LEISTE,-12.85,3.0,.13,0); gaemse(k,sc,-12.5,LEISTE,-13.1,2.4,.1,2.4);
  gaemse(k,sc,19.3,6.0,1.6,0,0,1.2).rotation.y=Math.PI*.8;
  gaemse(k,sc,-4.8,0,7.2,0,0,.5,.8).rotation.y=-.5; gaemse(k,sc,-3.7,0,7.9,0,0,2.0,.45).rotation.y=-.9;
  k.kreis(-4.6,7.3,.75); k.kreis(-3.7,7.9,.45);
  /* Bergdohlen kreisen */
  BX.flugvogel(k,sc,-2,11,-6,8,{ tempo:.32, gr:1.2 }); BX.flugvogel(k,sc,4,13,-8,6,{ tempo:-.27, phase:2, gr:1.1 }); BX.flugvogel(k,sc,-8,9.5,-2,5,{ tempo:.4, phase:4, gr:1.0, gleiten:true });
  /* Falter (weiß und blau) über den Grasflecken */
  BX.falter(k,-11,1.2,2,0xf6f6ee,0,1.6); BX.falter(k,1,1.4,8,0x6aa8e0,2.2,1.8);

  return { tuer, start:[3,8.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-14.5,-9.5],[-9.8,-11.0],[-0.5,-8.0],[2.0,-6.0],[9.0,-9.5],[15.2,-6.5],[-16.0,-1.0],[-9.5,-3.5],[-6.8,1.8],[2.8,0.2],
  [9.0,-2.5],[16.0,0.5],[-12.0,4.0],[-1.0,4.0],[5.8,5.5],[11.0,3.0],[-14.5,12.2],[-7.0,9.0],[1.5,12.0],[14.0,12.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-13, z:HINTEN, wand:'hinten', steh:[-13,-11.3], kasten:[3.0,1.0], treffer:[2.8,2.8,.8], trefferY:.8, baue(g){ /* 1 Kletterhaken mit Karabinern in der Felswand */
      brocken(g,0,2.0,.02,1.55,1.35,.25,FELS3,.2);
      [[-.75,1.55,0xe8a030],[0,2.05,0x3a8ad8],[.75,2.5,0x5ac04a]].forEach(e=>{
        box(g,.18,.26,.06,METALL,e[0],e[1],.24); ball(g,.06,METALL2,e[0],e[1]+.06,.28);
        const r=ring(g,.11,.03,METALL,e[0],e[1]-.18,.3); r.scale.set(1,1.5,1); r.rotation.y=Math.PI/2;
        box(g,.09,.38,.04,e[2],e[0],e[1]-.52,.3);
        const r2=ring(g,.12,.035,e[2],e[0],e[1]-.86,.3); r2.scale.set(1,1.5,1); r2.rotation.y=Math.PI/2; });
      /* ein Seilstück hängt im mittleren Karabiner */
      strich(g,[0,1.1,.34],[-.12,.4,.38],.04,ROT); strich(g,[0,1.1,.34],[.14,.5,.38],.04,ROT); } },
  { x:11.5, z:HINTEN, wand:'hinten', steh:[11.5,-11.3], kasten:[2.2,1.0], treffer:[1.9,2.8,.9], trefferY:.4, baue(g){ /* 2 aufgerolltes Seil an einem Haken, loses Ende hängt herab */
      box(g,.2,.28,.06,METALL,0,3.0,.22); ball(g,.06,METALL2,0,3.06,.26);
      const kb=ring(g,.12,.035,GOLD,0,2.78,.3); kb.scale.set(1,1.5,1); kb.rotation.y=Math.PI/2;
      strich(g,[0,2.62,.32],[0,2.45,.4],.04,ROT);
      /* dünne, versetzte Windungen, hängen lang nach unten */
      for(let i=0;i<9;i++){ const r=ring(g,.3+(i%3)*.05,.03,i%3===1?ORANGE:ROT,(i-4)*.035,1.95-(i%4)*.05,.4+i*.015); r.scale.set(1,1.75,1); r.rotation.z=(i-4)*.07; }
      box(g,.36,.07,.2,ROT,0,2.45,.44);
      strich(g,[-.12,1.45,.45],[-.2,.25,.5],.04,ROT); strich(g,[-.2,.25,.5],[.05,.08,.6],.04,ROT); strich(g,[.14,1.45,.47],[.2,.7,.52],.04,ORANGE); } },
  { x:-13.5, z:6.5, r:.8, steh:[-12.2,8.2], treffer:[1.6,1.4,1.6], baue(g){ /* 3 Kletterhelm auf einem flachen Stein */
      brocken(g,0,.2,0,1.0,.32,.85,FELS3,.6);
      const h=gruppe(g,0,.5,0); h.rotation.set(-.15,.6,.1);
      const kup=new THREE.Mesh(new THREE.SphereGeometry(.42,18,10,0,Math.PI*2,0,Math.PI/2),mat(GELB)); kup.castShadow=true; h.add(kup);
      const rand=ring(h,.42,.04,ORANGE,0,.02,0); rand.rotation.x=Math.PI/2;
      [-1,0,1].forEach(v=>box(h,.05,.04,.22,WEISS,v*.12,.39,0));
      box(h,.14,.1,.06,WEISS,0,.12,.4); ball(h,.05,0xfff2b0,0,.12,.43);
      strich(h,[-.38,0,.08],[-.2,-.3,.2],.02,SCHWARZ); strich(h,[.38,0,.08],[.2,-.3,.2],.02,SCHWARZ); strich(h,[-.2,-.3,.2],[.2,-.3,.2],.02,SCHWARZ); } },
  { x:-2.5, z:-4.5, steh:[-2.5,-2.6], kasten:[2.1,1.3], treffer:[2.0,1.5,1.2], baue(g){ /* 4 Materialkiste mit Karabinern */
      box(g,1.8,.85,1.0,0x4a7a5a,0,.45,0); box(g,1.9,.14,1.1,0x3a6a4a,0,.94,0);
      [-.45,.45].forEach(x=>box(g,.08,.85,1.02,0x2a4a3a,x,.45,0)); box(g,1.82,.08,1.02,0x2a4a3a,0,.12,0);
      box(g,.3,.18,.06,METALL,0,.72,.52); box(g,.12,.12,.04,METALL2,0,.64,.56);
      [-1,1].forEach(v=>box(g,.06,.2,.5,DUNKEL,v*.95,.65,0));
      [[-.5,0xe8a030],[-.1,0x3a8ad8],[.3,0xe8403a]].forEach((e,i)=>{ const r=ring(g,.12,.035,e[1],e[0],1.03,.1-i*.1); r.scale.set(1,1.5,1); r.rotation.x=Math.PI/2; r.rotation.z=i*.6; });
      strich(g,[.55,1.03,-.3],[.75,1.03,.3],.03,0x5ac04a); } },
  { x:12.5, z:6.5, r:1.5, steh:[12.5,9.0], treffer:[2.8,3.8,2.6], baue(g,k){ /* 5 Steinbock auf einem Felsblock (vorn rechts, verdeckt nichts) */
      brocken(g,0,.62,0,1.45,.95,1.2,FELS,.4); brocken(g,.9,.3,.55,.7,.5,.6,FELS2,1.2); brocken(g,-.95,.28,-.4,.6,.45,.55,FELS3,2);
      moos(g,-1.05,.55,.55,1.2);
      const kopf=steinbock(g,0,1.3,0,-1.9);
      k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.45)*.45; kopf.rotation.z=Math.sin(t*.7+1)*.12-.05; }); } },
  { x:-7.5, z:HINTEN, wand:'hinten', steh:[-7.5,-11.3], kasten:[2.8,1.0], treffer:[2.6,2.2,.7], trefferY:1.0, baue(g){ /* 6 Gesteinstafel mit gemalten Schichten */
      box(g,2.5,1.9,.12,HOLZ2,0,2.05,.1);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.72),new THREE.MeshLambertMaterial({map:gesteinBild()})); m.position.set(0,2.05,.17); m.receiveShadow=true; g.add(m);
      [-1,1].forEach(v=>{ box(g,.16,.16,.1,METALL,v*1.0,3.05,.08); ball(g,.05,METALL2,v*1.0,3.05,.15); strich(g,[v*1.0,3.0,.14],[v*.9,2.98,.16],.02,METALL2); }); } },
  { x:-7.5, z:3.5, r:.9, steh:[-7.5,5.5], treffer:[1.7,1.8,1.7], baue(g,k){ /* 7 Bergkristall: Quarzspitzen auf einem Stein */
      brocken(g,0,.25,0,.95,.42,.8,0x7a746a,.3); brocken(g,.5,.15,.3,.4,.25,.35,FELS2,1);
      const Q=mat(0xe8f4ff,{emissive:0x3a5a78}), Q2=mat(0xd8e6ff,{emissive:0x4a4a80});
      [[0,.5,0,.13,.85,0,0],[-.28,.45,.08,.09,.6,-.35,.1],[.25,.45,-.05,.1,.65,.3,-.1],[.05,.45,.28,.08,.45,.1,.4],[-.1,.45,-.25,.08,.5,-.1,-.4],[.38,.42,.2,.06,.38,.5,.2]].forEach((e,i)=>{
        const s=gruppe(g,e[0],e[1],e[2]); s.rotation.set(e[6],0,e[5]);
        const p=new THREE.Mesh(new THREE.CylinderGeometry(e[3],e[3],e[4],6),i%2?Q2:Q); p.position.y=e[4]/2; p.castShadow=true; s.add(p);
        const sp=new THREE.Mesh(new THREE.ConeGeometry(e[3],e[3]*2.2,6),i%2?Q2:Q); sp.position.y=e[4]+e[3]*1.1; sp.castShadow=true; s.add(sp); });
      const gl=[[0,1.55,.1],[-.35,1.15,.15],[.33,1.2,.05]].map(p=>schein(g,'rgba(220,240,255,.95)',p[0],p[1],p[2],.4));
      k.anim.push(t=>{ gl.forEach((s,i)=>{ const u=Math.max(0,Math.sin(t*1.3+i*2.1)); s.scale.set(.15+u*.5,.15+u*.5,1); s.material.opacity=u; }); }); } },
  { x:15.8, z:-11.9, dreh:-.35, steh:[14.8,-9.3], kasten:[3.2,2.4], treffer:[3.0,2.6,2.2], baue(g,k){ /* 8 Bergquelle: Wasser aus dem Fels in einen Holztrog */
      brocken(g,0,1.3,-.7,1.5,1.45,.9,FELS2,.3); brocken(g,-1.0,.8,-.5,.9,.9,.8,FELS,1); brocken(g,1.05,.9,-.4,.8,1.0,.7,FELS3,2);
      moos(g,-.9,.5,-.05,1.1); moos(g,1.1,.45,0,1.0);
      box(g,.2,.1,.75,HOLZ2,0,1.42,.05); box(g,.24,.04,.75,HOLZ3,0,1.48,.05);
      box(g,1.9,.55,.85,HOLZ2,0,.28,.75); box(g,1.7,.06,.65,0x2a7ab8,0,.5,.75); [-1,1].forEach(v=>box(g,.12,.6,.9,HOLZ3,v*.95,.3,.75));
      box(g,.18,.06,.5,HOLZ3,-.6,.5,1.35);
      /* Wasserstrahl und Tropfen */
      const wm=new THREE.MeshBasicMaterial({color:0xa8dcf8,transparent:true,opacity:.75,depthWrite:false});
      const st=new THREE.Mesh(GEO.cyl,wm); st.scale.set(.05,.9,.05); st.position.set(0,.98,.42); g.add(st);
      const tr=[0,1,2,3].map(i=>{ const d=new THREE.Mesh(GEO.sph,wm); d.scale.setScalar(.04); g.add(d); return d; });
      const ringe=[0,.33,.66].map(ph=>{ const r=new THREE.Mesh(new THREE.TorusGeometry(1,.06,6,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false})); r.rotation.x=Math.PI/2; r.position.set(0,.54,.6); g.add(r); return [r,ph]; });
      k.anim.push(t=>{ tr.forEach((d,i)=>{ const u=((t*1.4)+i*.25)%1; d.position.set((i%2?.03:-.03),1.42-u*.9,.42); });
        ringe.forEach(([r,ph])=>{ const u=((t*.6)+ph)%1; r.scale.setScalar(.06+u*.26); r.material.opacity=.6*(1-u); }); }); } },
  { x:-12.5, z:-7.5, r:.5, steh:[-12.5,-5.7], treffer:[1.2,2.5,1.0], baue(g){ /* 9 Erste-Hilfe-Kasten der Bergwacht an einem Pfosten (weiß mit grünem Pluszeichen) */
      box(g,.5,.1,.5,FELS2,0,.05,0); box(g,.18,2.2,.18,HOLZ2,0,1.15,-.1);
      box(g,1.0,.08,.5,HOLZ3,0,2.32,-.02).rotation.x=.15;
      box(g,.86,.72,.36,WEISS,0,1.65,.12); box(g,.9,.06,.4,0xd8dce0,0,2.03,.12); box(g,.9,.06,.4,0xd8dce0,0,1.27,.12);
      box(g,.5,.14,.04,0x2aa04a,0,1.68,.31); box(g,.14,.5,.04,0x2aa04a,0,1.68,.31);
      box(g,.08,.14,.06,METALL2,.4,1.65,.31); box(g,.7,.1,.04,0xf28a1a,0,1.36,.31); } },
  { x:-18, z:-5, wand:'links', dreh:Math.PI/2, steh:[-15.8,-5], kasten:[1.7,2.8], treffer:[2.2,2.2,1.2], trefferY:.4, baue(g,k){ /* 10 Vogelnest in der Felsnische mit Dohle */
      [[-1.05,.6,.6,.9],[1.05,.7,.55,.95],[-1.0,1.95,.6,.7],[1.0,1.95,.55,.75],[0,2.6,1.15,.5],[-.5,.15,.6,.4],[.55,.2,.5,.45]].forEach((e,i)=>brocken(g,e[0],e[1],.15,e[2],e[3],.5,[FELS,FELS2,FELS3][i%3],i));
      ball(g,.85,0x5e564c,0,1.45,.02,1,.75,.3);
      brocken(g,0,.92,.32,.9,.2,.5,FELS3,.1);
      /* großes helles Nest aus Stroh und Zweigen */
      const n=ring(g,.36,.14,0xd8b060,0,1.2,.45); n.rotation.x=Math.PI/2; ball(g,.32,0x9a7a40,0,1.14,.45,1,.35,1);
      for(let i=0;i<12;i++){ const a=i*.55; strich(g,[Math.cos(a)*.4,1.22+(i%3)*.04,.45+Math.sin(a)*.4],[Math.cos(a+1.1)*.46,1.26,.45+Math.sin(a+1.1)*.46],.018,i%2?0xc8a060:0x8a6a3a); }
      [[-.1,.4],[.1,.44],[0,.56]].forEach(e=>ball(g,.085,0xdcece4,e[0],1.26,e[1],1,1.25,1));
      schein(g,'rgba(255,240,200,.55)',0,1.5,.7,1.8);
      const kopf=dohle(g,.4,1.28,.62,-1.2,1.35);
      k.anim.push(t=>{ const u=t%2.6; kopf.rotation.z=u<.5?-Math.sin(u/.5*Math.PI)*.5:0; kopf.rotation.y=Math.sin(t*.6)*.4; }); } }
];

gegenstaende.forEach(d=>{ const f=d.baue; d.baue=(g,k)=>spar(()=>f(g,k)); });
return { titel:'Die Steilwand', breite:B, tiefe:T, himmel:0xe6d6bc, baue:k=>spar(()=>baue(k)), gegenstaende, verstecke };
})();

/* Raum 5: Der Gipfel. Ganz oben auf dem Berg, die Sonne geht rechts am Horizont auf und färbt den Himmel rosa und gold.
   Das Gipfelplateau aus Schnee und Fels liegt über einem weißen, leicht rosa Wolkenmeer, aus dem die Nachbargipfel ragen.
   Links, rechts und vorn fällt der Berg ab: Felsbrocken und Schneewälle bilden den Rand. Hinten steht eine Felswand,
   dahinter der letzte Gipfelaufbau mit Stufen hinauf zum leuchtenden Gipfel (kein Gipfelkreuz).
   Ausgang: die Schneewand in der Felswand bei x = -4.5; beim Öffnen sinkt sie in den Boden, dahinter führen Stufen hinauf.
   Zahlenschloss an einem Holzpfosten rechts daneben.
   Leben: Murmeltier schaut aus dem Bau, Steinadler sitzt am Fels und kreist hoch oben, Alpendohlen fliegen, die Bergführerin zeigt in die Ferne,
   Wanderinnen und Wanderer, ein Kind winkt, Wolken ziehen, Wimpel flattern, das Windrad der Wetterstation dreht sich, Schneeflocken glitzern.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Gipfelbank) und 10 (Kamera auf dem Stativ) sind neu. */
RAEUME3D.bergexpedition[4] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, MOOS, MOOS2, ROT, BLAU, HELLBLAU, GELB, ORANGE, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL,
  FELS, FELS2, FELS3, SCHNEE, SCHNEE2, EIS3, JACKE, JACKE2, JACKE3, LILA, ROSA } = BX;
const B=36, T=27, HINTEN=-13.5;
const EX=-4.5;                         /* Mitte der Schneewand (Ausgang) */
const SX=-1.6, SZ=-12.7;               /* Holzpfosten mit dem Zahlenschloss */
const FELSV=0x8a7e8c;                  /* Fels im rosa Morgenlicht */
const ERDE=0x8a6a48;
const HIMMEL=0xf2c8d0;            /* Hinweis: die Kamera sieht nur bis 120 weit, deshalb Himmel und Ferne innerhalb von etwa 95 */

let DODE=null, KEGEL7=null;
const dode=()=>DODE||(DODE=new THREE.DodecahedronGeometry(1,0));
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
/* kantiger Stein in einer Gruppe */
function brocken(par,r,sx,sy,sz,farbe,x,y,z,ry,rx){ const m=new THREE.Mesh(dode(),BX.kantig(farbe)); m.scale.set(r*sx,r*sy,r*sz); m.position.set(x,y,z); m.rotation.set(rx||0,ry||0,0); m.castShadow=true; m.receiveShadow=true; par.add(m); return m; }
/* kantiger Kegel (Gipfel) */
function spitze(par,farbe,x,y,z,r,h,dreh){ if(!KEGEL7) KEGEL7=new THREE.ConeGeometry(1,1,7); const m=new THREE.Mesh(KEGEL7,BX.kantig(farbe)); m.scale.set(r,h,r*.9); m.position.set(x,y,z); m.rotation.y=dreh||0; m.receiveShadow=true; par.add(m); return m; }
/* Bildfläche, Blick nach +z */
const flaeche=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
/* Dreieck (beidseitig), z. B. Wimpel */
function dreieck(par,a,b,c,farbe){
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]],3)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,mat(farbe,{side:THREE.DoubleSide})); par.add(m); return m;
}

/* ---------- Bilder ---------- */
/* steiler Hang: Fels mit Schneerinnen */
function hangBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#8a7e8c'; g.fillRect(0,0,512,512);
    for(let i=0;i<70;i++){ const v=Math.floor(zufall()*36)-18; g.fillStyle='rgba('+(138+v)+','+(126+v)+','+(140+v)+',.9)'; const x=zufall()*512, y=zufall()*512; g.beginPath(); g.moveTo(x,y); g.lineTo(x+30+zufall()*60,y+10); g.lineTo(x+20,y+40+zufall()*40); g.closePath(); g.fill(); }
    for(let i=0;i<26;i++){ const x=zufall()*512, w=10+zufall()*26; g.fillStyle=i%3?'rgba(250,246,250,.92)':'rgba(226,226,240,.85)'; g.beginPath(); g.moveTo(x,0); g.lineTo(x+w,0); g.lineTo(x+w*.4+(zufall()-.5)*40,512); g.lineTo(x-w*.3,512); g.closePath(); g.fill(); }
    g.fillStyle='rgba(255,255,255,.85)'; for(let i=0;i<30;i++){ g.beginPath(); g.ellipse(zufall()*512,zufall()*512,20+zufall()*50,6+zufall()*10,0,0,7); g.fill(); } });
}
/* Panoramatafel: gemaltes Bergpanorama ohne Schrift */
function panoramaBild(){
  return bild(512,300,(g)=>{ const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#5a7ad0'); v.addColorStop(.55,'#f0b0c4'); v.addColorStop(1,'#ffe2b0'); g.fillStyle=v; g.fillRect(0,0,512,300);
    g.fillStyle='rgba(255,240,170,.95)'; g.beginPath(); g.arc(430,190,26,0,7); g.fill();
    const reihe=(farbe,punkte,schnee)=>{ g.fillStyle=farbe; g.beginPath(); g.moveTo(0,300); punkte.forEach(p=>g.lineTo(p[0],p[1])); g.lineTo(512,300); g.closePath(); g.fill();
      if(schnee){ g.fillStyle='#ffffff'; punkte.forEach((p,i)=>{ if(i===0||i===punkte.length-1) return; const a=punkte[i-1], b=punkte[i+1]; if(p[1]>a[1]||p[1]>b[1]) return; const u=.3;
        g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(p[0]+(b[0]-p[0])*u,p[1]+(b[1]-p[1])*u); g.lineTo(p[0]+(b[0]-p[0])*u*.5,p[1]+(b[1]-p[1])*u*.7); g.lineTo(p[0],p[1]+(b[1]-p[1])*u*.9); g.lineTo(p[0]+(a[0]-p[0])*u*.5,p[1]+(a[1]-p[1])*u*.7); g.lineTo(p[0]+(a[0]-p[0])*u,p[1]+(a[1]-p[1])*u); g.closePath(); g.fill(); }); } };
    reihe('#9a88b8',[[0,190],[60,120],[110,160],[170,80],[230,150],[300,100],[350,140],[410,70],[470,130],[512,110]],true);
    reihe('#6a6a9a',[[0,230],[50,180],[120,215],[200,150],[260,205],[330,170],[400,215],[460,175],[512,210]],true);
    g.fillStyle='#ffffff'; for(let i=0;i<14;i++){ g.beginPath(); g.ellipse(i*40+10,262+(i%3)*8,46,16,0,0,7); g.fill(); } g.fillRect(0,272,512,28);
    g.fillStyle='#c0303a'; [[170,80],[300,100],[410,70]].forEach(p=>{ g.fillRect(p[0]-1.5,p[1]-22,3,18); g.beginPath(); g.arc(p[0],p[1]-24,5,0,7); g.fill(); }); });
}

/* ---------- Umgebung: Himmel, Plateau, Hang, Wolkenmeer, Nachbargipfel ----------
   Die Startkamera schaut steil von oben (oberer Bildrand etwa 8 Grad unter der Waagerechten). Damit Sonne und Wolkenmeer
   trotzdem im Bild sind, ist das Plateau klein (Radius 23.5), die Rückwand niedrig, und die Sonne steht hinten rechts
   tief über den Wolken (Blickachse über x = 6 an der Rückwand, dort nichts Hohes). */
const SONNE=[15,-4.5,-56];
/* liegt (x,z) in der Blickschneise zur Sonne? */
const zurSonne=(x,z,breite)=>z<-3 && Math.abs(Math.atan2(x,-z+18)-Math.atan2(SONNE[0],-SONNE[2]+18))<(breite||.2);
function umgebung(k,sc){
  sc.add(new THREE.HemisphereLight(0xffe2ec,0x7a6a92,.8));
  const sonne=new THREE.DirectionalLight(0xffd2a8,.55); sonne.position.set(8,12,-26); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-26; c.right=26; c.top=24; c.bottom=-24; c.near=1; c.far=70; sonne.shadow.bias=-.001; sc.add(sonne);
  BX.himmel(k,sc,{ farben:[[0,'#262a6a'],[.2,'#3e4a9a'],[.36,'#8a72b8'],[.45,'#e888a8'],[.49,'#ffb890'],[.52,'#ffdca8'],[.6,'#fbe8ee'],[1,'#f4e2ec']],
    r:92, sonne:[SONNE[0],SONNE[1],SONNE[2],24], sonnenFarbe:'rgba(255,232,160,.98)', wolkenFarbe:0xffcadb,
    wolken:[[-28,22,-70,.75],[22,30,-74,.6],[56,16,-42,.7],[-58,18,-34,.8],[2,36,-80,.45],[48,24,40,.6],[-42,22,48,.6]] });
  schein(sc,'rgba(255,190,150,.55)',SONNE[0],SONNE[1],SONNE[2],70);
  schein(sc,'rgba(255,214,150,.5)',SONNE[0],SONNE[1]-1,SONNE[2]+4,34);
  /* ein paar Sterne hoch oben im noch dunklen Himmel */
  { const L=[]; for(let i=0;i<46;i++){ const a=Math.PI*(.9+zufall()*1.2), r=25+zufall()*35; L.push([Math.cos(a)*r,70+zufall()*12,Math.sin(a)*r,.25+zufall()*.2,.25+zufall()*.2,.25+zufall()*.2,0xfff8e8]); }
    const im=BX.viele(sc,GEO.sph,L); im.material=basis(0xffffff); }
  /* kleines Plateau aus Schnee, hinten links liegt noch Schnee unter dem Gipfelaufbau */
  const st=BX.schneeBild(); st.wrapS=st.wrapT=THREE.RepeatWrapping; st.repeat.set(8,8);
  const bm=new THREE.MeshLambertMaterial({map:st});
  const boden=new THREE.Mesh(new THREE.CircleGeometry(23.5,64),bm); boden.rotation.x=-Math.PI/2; boden.receiveShadow=true; sc.add(boden);
  const hl=new THREE.Mesh(new THREE.PlaneGeometry(17,16),bm); hl.rotation.x=-Math.PI/2; hl.position.set(-6,-.01,-24); hl.receiveShadow=true; sc.add(hl);
  /* der Berg fällt ringsum steil ab */
  const ht=hangBild(); ht.wrapS=ht.wrapT=THREE.RepeatWrapping; ht.repeat.set(8,2);
  const hang=new THREE.Mesh(new THREE.CylinderGeometry(23.5,58,18,56,1,true),new THREE.MeshLambertMaterial({map:ht,side:THREE.DoubleSide})); hang.position.y=-9; hang.receiveShadow=true; sc.add(hang);
  const fuell=new THREE.Mesh(new THREE.RingGeometry(34,112,48),basis(0xf8e6ee)); fuell.rotation.x=-Math.PI/2; fuell.position.y=-8; sc.add(fuell);
  /* Wolkenmeer knapp unter der Plateaukante, leicht rosa und gold */
  BX.wolkenmeer(k,sc,-6.6,27,88,560,0xffe0ea);
  BX.wolkenmeer(k,sc,-5.9,30,80,240,0xfff0dc);
  /* Nachbargipfel ragen aus den Wolken (nicht vor der Sonne) */
  BX.bergkette(k,sc,{ n:30, r1:62, r2:84, h1:16, h2:34, vorn:true, tal:-12, schnee:.48, farbe:0x766a8c, ausser:(x,z)=>z<-38 && !zurSonne(x,z,.3) });
  BX.bergkette(k,sc,{ n:34, r1:60, r2:86, h1:9, h2:16, vorn:true, tal:-10, schnee:.55, farbe:0x7a6e90, ausser:(x,z)=>z>=-38 });
  /* Felsen und Schneebuckel an der Plateaukante (außerhalb des Raums, niedrig) */
  const F=[], S=[];
  for(let i=0;i<80;i++){ const a=zufall()*6.283, r=20.5+zufall()*3.2, x=Math.cos(a)*r, z=Math.sin(a)*r; if(z<-14.5 && x<1.5) continue; if(Math.abs(x)<19.4&&Math.abs(z)<14.8) continue; if(zurSonne(x,z,.28)) continue;
    const s=.5+zufall()*.8; if(i%2) F.push([x,s*.2,z,s*1.2,s*.6,s,[FELS,FELS2,FELSV][i%3],zufall()*3]); else S.push([x,0,z,s*1.6,s*.4,s*1.2,i%4?SCHNEE:SCHNEE2]); }
  BX.viele(sc,dode(),F); viele2(sc,S);
}
/* runde Kugeln mit genug Ecken (Schneewehen sollen weich aussehen, nicht achteckig) */
let RUND=null;
function viele2(par,liste){ if(!RUND) RUND=new THREE.SphereGeometry(1,20,12); if(!liste.length) return null; return BX.viele(par,RUND,liste); }
/* Schneewehe: weicher, länglicher Buckel aus drei Kugeln. l = Länge, h = Höhe, d = Drehung */
function wehe(L,x,z,l,h,d){ const c=Math.cos(d), s=Math.sin(d);
  L.push([x,0,z,l,h,l*.42,SCHNEE,d]); L.push([x+c*l*.45,0,z-s*l*.45,l*.55,h*.7,l*.32,SCHNEE,d]); L.push([x-c*l*.35+s*.15,0,z+s*l*.35+c*.15,l*.5,h*.6,l*.3,SCHNEE2,d]); }

/* ---------- Rand: lückige, niedrige Felsbrocken und Schneewälle links, rechts und vorn ---------- */
function rand(k,sc){
  const F=[], S=[], K=[];
  const reihe=(x1,z1,x2,z2,n)=>{ for(let i=0;i<=n;i++){ const u=i/n, x=x1+(x2-x1)*u+(zufall()-.5)*.5, z=z1+(z2-z1)*u+(zufall()-.5)*.5;
    if(i%3===1){ S.push([x,0,z,.7+zufall()*.3,.32,.6,SCHNEE2,0]); continue; }
    const s=.38+zufall()*.34;
    F.push([x,s*.3,z,s*1.15,s*.75,s,[FELS,FELS2,FELSV,FELS3][i%4],zufall()*3,(zufall()-.5)*.4]);
    K.push([x,s*.3+s*.58,z,s*.95,s*.24,s*.8,SCHNEE,zufall()*3]);
    if(i%3===2) S.push([x+(x2-x1)/n*.5,0,z+(z2-z1)/n*.5,.9+zufall()*.3,.42,.75,SCHNEE,0]); } };
  reihe(-18.5,-12.8,-18.5,13.6,20); reihe(18.5,-12.8,18.5,13.6,20); reihe(-18.2,14.0,18.2,14.0,26);
  BX.viele(sc,dode(),F); BX.viele(sc,dode(),K); viele2(sc,S);
  k.kasten(-18.2,0,1.6,28); k.kasten(18.2,0,1.6,28); k.kasten(0,14.1,38,1.2);
}

/* ---------- niedrige Felswand hinten und Gipfelaufbau dahinter (nur links vom Sonnenblick) ---------- */
function felswand(k,sc){
  const W=k.wand('hinten'), ft=BX.felsBild([140,128,144]);
  BX.mauer(W,ft,12.5,2.3,1.8,-12.55,1.15,HINTEN-.9);
  BX.mauer(W,ft,21.3,2.0,1.8,8.0,1.0,HINTEN-.9);
  const g=gruppe(W,0,0,0);
  box(g,12.5,.24,1.9,SCHNEE,-12.55,2.32,HINTEN-.9); box(g,21.3,.24,1.9,SCHNEE,8.0,2.02,HINTEN-.9);
  verschmelze(g);
  /* Felsbuckel auf der Kante (niedrig), am Fuß, höhere Felsen nur ganz seitlich und als Pfeiler neben der Schneewand */
  const F=[], S=[];
  for(let x=-18;x<=18;x+=1.5){ if(Math.abs(x-EX)<2.4) continue; if(x>4 && x<9) continue; const hh=x<EX?2.3:2.0, s=.4+zufall()*.3; F.push([x+(zufall()-.5)*.6,hh+s*.1,HINTEN-.8,s*1.2,s*.6,s,[FELS,FELS2,FELSV][Math.round(x*2+40)%3],zufall()*3]); S.push([x,hh+s*.45,HINTEN-.8,s*.95,s*.2,s*.8,SCHNEE,zufall()*3]); }
  [-16.2,-10.0,-7.6,-0.6,2.2,7.4,9.6,15.4].forEach((x,i)=>{ const s=.45+(i%3)*.12; F.push([x,s*.3,HINTEN-.15,s*1.3,s*.7,s*.8,[FELS2,FELSV,FELS][i%3],i]); });
  [[-17.4,1],[17.4,-1]].forEach(([x,v])=>{ F.push([x,1.4,HINTEN-.6,1.3,1.9,1.1,FELSV,v]); S.push([x,3.1,HINTEN-.6,1.0,.3,.9,SCHNEE,0]); });
  [[-6.55,1],[-2.45,-1]].forEach(([x,v])=>{ F.push([x,1.45,HINTEN-.45,.9,1.6,.9,FELSV,v*.4]); S.push([x,2.9,HINTEN-.45,.75,.22,.7,SCHNEE,0]); });
  BX.viele(W,dode(),F); BX.viele(W,dode(),S);
  /* Gipfelaufbau hinter der Wand links, Gasse für den Weg frei; rechts nur flacher Schnee und kleine Steine (Blick zur Sonne) */
  const M=[], MS=[], R=[];
  for(let i=0;i<46;i++){ const x=-13+zufall()*14, z=-16-zufall()*11; if(Math.abs(x-EX)<3.2) continue;
    const r=1.4+zufall()*1.6, h=2+zufall()*2+(z<-20?2:0); M.push([x,h*.45-1,z,r*1.2,h+1,r,[FELS,FELS2,FELSV][i%3],zufall()*3]); MS.push([x,h*.45-1+(h+1)*.82,z,r*.92,(h+1)*.24,r*.8,SCHNEE,zufall()*3]); }
  for(let i=0;i<6;i++){ const z=-15.6-i*1.35, h=1.4+i*.4; [-1,1].forEach(v=>{ const x=EX+v*(2.55+zufall()*.3); M.push([x,h*.45,z,1.0,h,1.0,[FELS2,FELSV][i%2],i+v]); MS.push([x,h*.45+h*.8,z,.85,h*.22,.8,SCHNEE,i]); }); }
  for(let i=0;i<22;i++){ const x=1+zufall()*17, z=-15.5-zufall()*6; if(Math.hypot(x,z)>22.5) continue; const s=.3+zufall()*.4; if(zurSonne(x,z,.12)) continue; M.push([x,s*.25,z,s*1.2,s*.6,s,[FELS,FELS2][i%2],zufall()*3]); }
  for(let i=0;i<9;i++){ const x=1.5+i*2, z=-16-(i%3)*1.8; R.push([x,0,z,1.6,.5,1.0,i%2?SCHNEE:SCHNEE2,zufall()]); }
  BX.viele(sc,dode(),M); BX.viele(sc,dode(),MS); viele2(sc,R);
  /* Stufen hinauf zum Gipfel */
  const st=gruppe(sc,0,0,0);
  for(let i=0;i<8;i++){ const h=.3*(i+1), z=-15.2-i*.85; box(st,3.0,h,.9,i%2?FELS3:FELS,EX,h/2,z); box(st,3.04,.08,.5,SCHNEE,EX,h+.02,z-.15); }
  box(st,4.4,2.6,3.6,FELSV,EX,1.3,-23.3); box(st,4.2,.12,3.4,SCHNEE,EX,2.65,-23.3);
  verschmelze(st);
  /* der Gipfel: hoher Felskegel mit Schneehaube (reicht tief hinunter, weil das Plateau dort endet) */
  const gp=gruppe(sc,EX,0,-27); spitze(gp,FELSV,0,2,0,5.4,16,.3); spitze(gp,FELS2,3.2,0,1.2,3.2,12,1.1); spitze(gp,FELS,-3.6,0,.8,3.4,12,2.0);
  spitze(gp,SCHNEE,0,8.05,0,2.15,3.9,.3); spitze(gp,SCHNEE,3.2,5.0,1.2,1.0,2.0,1.1); spitze(gp,SCHNEE,-3.6,5.1,.8,1.05,1.8,2.0);
  verschmelze(gp);
  const glut=schein(sc,'rgba(255,222,150,.38)',EX,9.6,-26.2,2.2);
  const strahl=schein(sc,'rgba(255,200,150,.18)',EX,8.6,-25.6,4);
  return { glut, strahl };
}

/* ---------- Schneewand (Ausgang) und Zahlenschloss ---------- */
function baueTuer(k,sc,gipfel){
  const sw=lebt(sc,EX,0,-13.45);
  /* weiche, gewölbte Schneewand mit Wechte (überhängende Schneekante) und bläulichen Schatten */
  ball(sw,1,SCHNEE,0,1.1,0,2.05,1.35,.78); [-1,1].forEach(v=>{ ball(sw,1,SCHNEE,v*1.45,.85,.12,.85,1.05,.72); ball(sw,1,SCHNEE2,v*1.35,.35,.5,.7,.45,.34); });
  ball(sw,1,SCHNEE,0,2.15,.05,1.85,.58,.68); ball(sw,1,SCHNEE,-.5,2.35,-.1,1.0,.5,.6);
  ball(sw,1,SCHNEE2,0,2.18,.58,1.72,.24,.42); ball(sw,1,SCHNEE,0,2.5,.5,1.95,.3,.72); ball(sw,1,SCHNEE,.9,2.62,.35,.8,.26,.6);
  ball(sw,1,SCHNEE,0,.08,.72,2.15,.42,.6);
  verschmelze(sw);
  /* Schneestaub beim Absinken */
  const staub=[0,1,2,3].map(i=>{ const m=new THREE.Mesh(GEO.sph,basis(0xffffff,{transparent:true,opacity:0,depthWrite:false})); m.position.set(EX-1.5+i,1,-12.6); sc.add(m); return m; });
  /* Holzpfosten mit dem Zahlenschloss */
  const p=gruppe(sc,SX,0,SZ);
  box(p,.24,2.5,.24,HOLZ2,0,1.25,0); box(p,1.0,.85,.1,HOLZ,0,1.75,.14); box(p,1.1,.1,.18,HOLZ3,0,2.22,.12); ball(p,.45,SCHNEE,0,.05,0,1.2,.4,1.1); ball(p,.16,SCHNEE,0,2.55,0,1.1,.5,1.1);
  const zs=BX.zahlenschloss(p,0,1.75,.3); zs.scale.setScalar(1.15); verschmelze(p);
  const glanz=schein(sc,'rgba(255,225,110,.4)',SX,1.8,SZ+.6,1.5);
  k.kreis(SX,SZ,.4); k.kasten(EX,-13.4,4.2,1.3);
  const licht=new THREE.PointLight(0xffe0b0,0,16,1.5); licht.position.set(EX,3.6,-18); sc.add(licht);
  return ausgang(k,{ name:'Schneewand', einfach:'Schnee-Wand', steh:[EX,-11.2], durch:[EX,-16.05], hoch:.6, losNach:1.6, warte:.5, blick:{ pitch:.4, zoom:.95 },
    treffer:{x:EX,y:1.5,z:-13.0,b:4.0,h:3.0,t:1.4}, schildOben:[EX,3.7,-12.6], glanz:[EX,1.6,-12.3],
    bewege:(auf,t)=>{ const tt=t||0, a=Math.max(0,Math.min(1,(auf-.05)/.8)), w=a*a*(3-2*a);
      sw.position.y=-w*3.3; sw.position.x=EX+(a>0&&a<1?Math.sin(tt*40)*.05:0);
      const s=Math.sin(a*Math.PI); staub.forEach((m,i)=>{ m.material.opacity=s*.6; m.visible=s>.01; m.scale.set(.6+a*1.4+i*.1,.5+a*.9,.5+a*.6); m.position.y=.4+a*1.2+(i%2)*.3; });
      licht.intensity=1.3*auf; const g=2.2+auf*1.6+Math.sin(tt*2)*.15; gipfel.glut.scale.set(g,g,1); gipfel.strahl.scale.set(4+auf*3,4+auf*3,1); glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  umgebung(k,sc);
  rand(k,sc);
  const gipfel=felswand(k,sc);
  const tuer=baueTuer(k,sc,gipfel);

  /* Felsbrocken im Gipfelplateau (fest) */
  [[-7.6,-5.2,.9],[7.2,-3.4,.7],[12.2,-5.9,.65],[1.8,-9.4,.6],[-1.6,11.3,.7],[16.0,11.4,.85],[-16.0,-11.5,.8],[11.0,10.6,.6],[-7.4,12.2,.55]].forEach((e,i)=>{ BX.fels(sc,e[0],e[1],e[2],[FELS,FELSV,FELS2][i%3],true,i*1.3); k.kreis(e[0],e[1],e[2]+.1); });
  /* Schneewehen mit weichen Rändern (die größeren sind fest), kleine Steingruppen, Grasbüschel */
  { const S=[], St=[], G=[];
    [[-12.6,5.0,1.6,.55,.3,.9],[12.8,-9.4,1.6,.55,-.4,.9],[7.8,8.6,1.5,.5,.6,.8],[-14.8,-6.4,1.4,.5,1.2,.8],[15.4,1.4,1.2,.45,1.5,.7],[-6.2,9.6,1.3,.45,-.3,.7],[-0.6,-6.0,.9,.28,.2,0],[5.6,-.9,.8,.26,-.7,0],[-11.6,10.8,1.0,.3,.9,0]].forEach(e=>{ wehe(S,e[0],e[1],e[2],e[3],e[4]); if(e[5]) k.kreis(e[0],e[1],e[5]); });
    [[-3.2,3.2,.6],[6.4,10.8,.55],[-11.2,-2.6,.55],[3.6,-6.4,.5]].forEach((e,j)=>{ for(let i=0;i<4;i++){ const a=i*1.7+j, r=i?.32:0, s=i?.16+zufall()*.1:.3; St.push([e[0]+Math.cos(a)*r,s*.3,e[1]+Math.sin(a)*r,s*1.3,s*.8,s,[FELS,FELS2,FELSV,FELS3][(i+j)%4],zufall()*3]); } k.kreis(e[0],e[1],e[2]); });
    for(let i=0;i<60;i++){ const x=-17+zufall()*34, z=-12.4+zufall()*25.6; if(Math.hypot(x,z-8.2)<1.2) continue; const s=.06+zufall()*.1; St.push([x,s*.3,z,s*1.3,s*.7,s,[FELS,FELS2,FELSV,FELS3][i%4],zufall()*3]); }
    [[-7.0,-4.1],[-8.4,-6.1],[6.5,-2.6],[2.5,-8.7],[-15.3,-10.6],[-2.3,10.5],[15.1,10.7],[11.6,9.9],[-3.7,3.6],[6.9,11.2],[-10.7,-2.2],[4.0,-6.0],[1.2,1.0],[-7.9,11.6],[12.7,-5.3]].forEach((e,j)=>{ for(let i=0;i<5;i++){ const a=i*1.26+j; G.push([e[0]+Math.cos(a)*.06,.12,e[1]+Math.sin(a)*.06,.03,.24+(i%2)*.08,.03,[0x8aa04a,0xb8b060,0x6a8a3a][i%3],0,Math.cos(a)*.35,Math.sin(a)*.35]); } });
    viele2(sc,S); BX.viele(sc,dode(),St); BX.viele(sc,GEO.cone,G); }
  /* Spuren im Schnee vom Start bis zur Schneewand */
  { const P=[]; for(let i=0;i<24;i++){ const u=i/23, x=.6-5*u+Math.sin(u*5)*.8, z=12.4-23*u, d=Math.atan2(-5+Math.cos(u*5)*4,-23), v=i%2?1:-1;
      P.push([x+v*.13*Math.cos(d),.003,z-v*.13*Math.sin(d),.06,.004,.11,0xb4c6e6,d]); }
    viele2(sc,P); }
  /* Rast-Ecke des Teams am linken Rand: flacher Stein mit Thermoskanne und Bechern, zwei Rucksäcke mit Trägern und Klappe in gedeckten Farben */
  { const RX=-15.4, RZ=2.4, g=gruppe(sc,RX,0,RZ); brocken(g,.55,1.3,.45,1,FELS3,0,.15,0,.4);
    walze(g,.08,.36,0x3a5a4a,.1,.48,.05); walze(g,.085,.07,METALL2,.1,.7,.05); walze(g,.05,.08,METALL,-.22,.37,.12); walze(g,.05,.08,0x6a7a8a,-.1,.37,-.2);
    [[.75,.6,0x4a6a3a,-.6],[.15,-.8,0x6a5a48,2.4]].forEach(e=>{ const r=gruppe(g,e[0],0,e[1]); r.rotation.y=e[3]; r.rotation.x=-.18;
      box(r,.46,.56,.28,e[2],0,.3,0); ball(r,.24,e[2],0,.58,0,.96,.3,.6);
      box(r,.48,.05,.3,0x2a2a2a,0,.46,.02); ball(r,.25,e[2],0,.54,.06,.95,.22,.66); box(r,.36,.2,.05,e[2],0,.44,.16); ball(r,.03,METALL,0,.4,.19);
      [-1,1].forEach(v=>{ box(r,.07,.5,.04,0x2a2a2a,v*.13,.32,-.16); box(r,.08,.24,.16,e[2],v*.26,.2,0); });
      walze(r,.07,.44,0x5a5a62,0,.07,.12).rotation.z=Math.PI/2; });
    verschmelze(g); k.kreis(RX,RZ,1.15); }
  /* Schneemann mit Mütze und Schal */
  { const g=gruppe(sc,-6.8,0,-1.0); ball(g,.55,SCHNEE,0,.45,0); ball(g,.4,SCHNEE,0,1.18,0); ball(g,.28,SCHNEE,0,1.72,0);
    kegel(g,.05,.26,ORANGE,0,1.72,.36).rotation.x=Math.PI/2; [-1,1].forEach(v=>ball(g,.035,SCHWARZ,v*.1,1.8,.25)); [0,1,2].forEach(i=>ball(g,.04,SCHWARZ,0,1.0+i*.17,.38-i*.02));
    walze(g,.3,.1,ROT,0,1.48,0); box(g,.1,.4,.06,ROT,.15,1.3,.28); ball(g,.27,BLAU,0,1.9,0,1,.7,1); ball(g,.08,WEISS,0,2.12,0);
    verschmelze(g); k.kreis(-6.8,-1.0,.65); }
  /* Wimpelkette zwischen zwei Felsen (an Holzstangen, hoch genug zum Durchgehen) */
  { const A=[7.2,-3.4], E2=[12.2,-5.9], g=gruppe(sc,0,0,0); [A,E2].forEach(p=>{ walze(g,.06,2.8,HOLZ2,p[0],1.9,p[1]); ball(g,.09,HOLZ3,p[0],3.32,p[1]); }); verschmelze(g);
    const pkt=u=>[A[0]+(E2[0]-A[0])*u,3.22-Math.sin(u*Math.PI)*.42,A[1]+(E2[1]-A[1])*u];
    const L=gruppe(sc,0,0,0); for(let i=0;i<8;i++) strich(L,pkt(i/8),pkt((i+1)/8),.012,DUNKEL); verschmelze(L);
    const W=[]; for(let i=1;i<10;i++){ const p=pkt(i/10), w=lebt(sc,p[0],p[1],p[2]); w.rotation.y=Math.atan2(-(E2[1]-A[1]),E2[0]-A[0]); dreieck(w,[-.14,0,0],[.14,0,0],[0,-.34,0],[ROT,GELB,BLAU,0x3aa06a,ORANGE,WEISS][i%6]); W.push(w); }
    k.anim.push(t=>W.forEach((w,i)=>{ w.rotation.x=Math.sin(t*4.2+i*.9)*.35; })); }
  /* Dohle sitzt auf einem Felsen und hüpft */
  { const v=BX.vogel(sc,-1.6,.98,11.3,2.2,0x1c1c22,0x2a2a32); k.anim.push(t=>{ v.g.position.y=.98+Math.max(0,Math.sin(t*2.6))*.08; v.g.rotation.y=2.2+Math.sin(t*.6)*.6; v.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.max(0,Math.sin(t*2.6))*.5); }); }

  /* ---------- Leben ---------- */
  /* Bergführerin zeigt zur aufgehenden Sonne */
  { const f=BX.bergfuehrerin(k,sc,8.6,-7.6,2.95,{ ruhig:true }); k.kreis(8.6,-7.6,.45);
    k.anim.push(t=>{ f.armR.rotation.x=-1.55+Math.sin(t*.9)*.08; f.armR.rotation.z=-.1; f.kopf.rotation.y=Math.sin(t*.35)*.25; }); }
  { BX.kind(k,sc,10.1,-8.8,.5,{ winkt:true, farbe:GELB }); k.kreis(10.1,-8.8,.35); }
  /* zwei Wanderer an der Felswand neben dem Weg, einer vorn am Rand schaut über die Wolken */
  BX.wanderer(k,sc,-6.9,-11.7,.4,{ stock:true, phase:1 }); k.kreis(-6.9,-11.7,.45);
  BX.wanderer(k,sc,-8.6,-12.2,.9,{ farbe:0x3aa06a, rucksack:ROT, haar:0x2a1a10, phase:2.5 }); k.kreis(-8.6,-12.2,.45);
  BX.wanderer(k,sc,-14.6,12.0,-.8,{ farbe:LILA, rucksack:BLAU, haar:0xd8a860, winkt:true, phase:4 }); k.kreis(-14.6,12.0,.45);
  /* Steinadler kreist hoch oben, Alpendohlen fliegen am Rand (ohne Schatten auf dem Schnee) */
  ohneSchatten(BX.flugvogel(k,sc,-2,14,-6,15,{ farbe:0x6a4a2a, kopf:0xc8a060, gr:2.4, gleiten:true, tempo:.16 }));
  ohneSchatten(BX.flugvogel(k,sc,15,6.5,3,5,{ farbe:0x1c1c22, schnabel:GELB, tempo:.5, phase:1 }));
  ohneSchatten(BX.flugvogel(k,sc,-16,7.5,-2,6,{ farbe:0x1c1c22, schnabel:GELB, tempo:-.42, phase:2.4 }));
  /* Schneeflocken glitzern im Morgenlicht */
  BX.schneefall(k,sc,-18,18,.2,8,-13,13,80);
  const glitzer=[[-6,.08,3],[5.6,.08,-6],[12.6,.08,7],[-12,.08,-2],[1,.08,-3.5],[-2.6,.08,9]].map(e=>schein(sc,'rgba(255,255,255,.9)',e[0],e[1],e[2],.4));
  k.anim.push(t=>glitzer.forEach((s,i)=>{ const v=Math.max(0,Math.sin(t*2.1+i*1.7)); s.scale.set(.1+v*.5,.1+v*.5,1); }));

  /* ---------- Licht: warmes Morgenlicht vorn ---------- */
  { const l=new THREE.PointLight(0xffcaa8,.25,32,1.5); l.position.set(0,6,4); sc.add(l); }

  return { tuer, start:[0,8.2] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.4,-8.6],[-12.2,-5.0],[-6.2,-10.6],[-1.0,-7.2],[3.8,-8.8],[7.0,-10.8],[10.4,-1.6],[16.0,-10.4],[16.2,-0.6],[12.6,8.4],
  [15.8,8.6],[7.4,10.2],[2.6,11.8],[-3.8,12.0],[-8.8,9.4],[-15.8,5.4],[-15.8,-2.4],[-5.8,0.4],[1.2,-2.6],[6.6,1.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-13.5, z:-13.1, wand:'hinten', steh:[-13.5,-11.3], kasten:[1.8,1.0], treffer:[1.6,2.8,1.0], baue(g){ /* 1 Gipfelbuch-Kasten an einem Felspfeiler */
      brocken(g,1,.85,1.0,.6,FELSV,0,.8,-.1,.4); brocken(g,.6,1,.8,.8,FELS2,.55,.35,.15,1.2); brocken(g,.5,1,.7,.8,FELS,-.5,.3,.2,2.1); ball(g,.45,SCHNEE,-.1,1.62,-.1,1.2,.3,.9);
      walze(g,.05,.9,METALL2,0,1.75,.15);
      box(g,.95,.7,.5,0xc8ccd4,0,2.3,.15); box(g,.99,.06,.54,0x3a3a40,0,1.95,.15);
      [-1,1].forEach(v=>{ const d=box(g,.6,.06,.6,0x9aa0a8,v*.25,2.78,.15); d.rotation.z=-v*.5; });
      box(g,.7,.5,.03,0x9ad0e8,0,2.3,.415); box(g,.42,.34,.06,0xc0303a,-.03,2.28,.38); box(g,.03,.34,.07,0x5a1818,-.03,2.28,.39); box(g,.06,.18,.04,GOLD,.42,2.3,.42); } },
  { x:4.5, z:-13.1, wand:'hinten', steh:[4.5,-11.3], kasten:[1.6,.9], treffer:[1.8,3.2,1.0], baue(g,k){ /* 2 Steinadler auf einem Felsvorsprung */
      brocken(g,1,.8,.75,.55,FELSV,0,.6,-.15,.3); brocken(g,.75,1.25,.45,1.0,FELS2,0,1.25,.15,.8); brocken(g,.5,1.1,.6,.9,FELS,.55,.3,.2,1.7); ball(g,.4,SCHNEE,-.45,1.55,-.1,1.1,.25,.8);
      const a=lebt(g,.05,1.55,.3); a.scale.setScalar(1.5); const r=gruppe(a,0,0,0);
      ball(r,.3,0x5a3a22,0,.38,0,1,1.35,.95); ball(r,.2,0x7a5a38,0,.32,.14,.9,1.2,.6);
      kegel(r,.16,.5,0x4a2e18,0,.02,-.22).rotation.x=-2.6;
      [-1,1].forEach(v=>{ walze(r,.03,.12,GELB,v*.1,.02,.06); box(r,.12,.03,.14,GELB,v*.1,-.04,.1); });
      verschmelze(r);
      const kopf=lebt(a,0,.82,.04); ball(kopf,.18,0xc8a060,0,0,0,1,1,1.05); ball(kopf,.06,GELB,0,-.03,.17); kegel(kopf,.05,.12,0x3a2a1a,0,-.1,.22).rotation.x=2.4;
      [-1,1].forEach(v=>ball(kopf,.035,0x2a1a08,v*.11,.05,.13)); verschmelze(kopf);
      const fl=[-1,1].map(v=>{ const f=lebt(a,v*.26,.55,-.02); ball(f,.24,0x4a2e18,v*.04,-.1,0,.45,1.3,.9); verschmelze(f); return f; });
      k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.7)*.6; const s=Math.max(0,Math.sin(t*.45))*Math.max(0,Math.sin(t*.45)); fl[0].rotation.z=.35+s*.9; fl[1].rotation.z=-.35-s*.9; a.position.y=1.55+s*.05; }); } },
  { x:4.5, z:5.0, steh:[4.5,6.9], r:.55, treffer:[1.2,1.8,1.2], baue(g,k){ /* 3 Aussichtsfernrohr auf einer Säule, dreht sich langsam */
      box(g,.7,.12,.7,FELS3,0,.06,0); walze(g,.13,1.2,0x3a6a8a,0,.7,0); walze(g,.2,.1,0x2a4a5a,0,1.3,0);
      const kopf=lebt(g,0,1.5,0), h=gruppe(kopf,0,0,0);
      box(h,.55,.36,.62,0x4a8aaa,0,0,0); box(h,.6,.06,.68,0x2a4a5a,0,.2,0); box(h,.16,.2,.1,GELB,0,-.02,.33);
      [-1,1].forEach(v=>{ walze(h,.1,.4,0x3a6a8a,.42,.04,v*.13).rotation.z=Math.PI/2; walze(h,.11,.04,0x1a2a3a,.63,.04,v*.13).rotation.z=Math.PI/2; walze(h,.085,.02,0x2a5a7a,.655,.04,v*.13).rotation.z=Math.PI/2;
        walze(h,.05,.14,0x1a2a3a,-.33,.06,v*.12).rotation.z=Math.PI/2; });
      verschmelze(h);
      k.anim.push(t=>{ kopf.rotation.y=.55+Math.sin(t*.22)*.75; }); } },
  { x:10.0, z:1.5, steh:[10.0,3.4], r:.6, treffer:[1.2,1.7,1.2], baue(g){ /* 4 Steinmännchen: Turm aus gestapelten Steinen */
      const S=[[.55,.22,FELS2,0],[.46,.2,FELS3,1],[.4,.18,FELSV,2],[.32,.16,FELS,3],[.25,.14,FELS3,4],[.17,.12,FELS2,5]]; let y=0;
      S.forEach((e,i)=>{ y+=e[1]; brocken(g,e[0],1.1,e[1]/e[0]*1.1,.95,e[2],(i%2?.04:-.04),y,(i%3-1)*.03,e[3]); y+=e[1]*.9; });
      ball(g,.12,SCHNEE,0,y+.02,0,1.1,.4,1); brocken(g,.22,1,.6,1,FELS,.6,.1,.2,1); brocken(g,.16,1,.6,1,FELSV,-.55,.08,-.25,2); } },
  { x:-13.5, z:9.0, steh:[-11.5,9.6], r:.9, treffer:[2.0,1.4,2.0], baue(g,k){ /* 5 Murmeltier vor seinem Bau, richtet sich auf */
      ball(g,.95,ERDE,0,0,-.2,1.1,.55,1); brocken(g,.4,1,.7,1,FELS2,-.6,.35,-.5,1); brocken(g,.3,1,.7,1,FELS,.7,.25,-.6,2); ball(g,.6,SCHNEE,-.2,.42,-.55,1.2,.35,.9);
      ball(g,.3,0x2a1a10,.25,.22,.62,1.2,.85,.35);
      [[-.5,.6],[.7,.3]].forEach(e=>[0,1,2,3].forEach(i=>{ const a=i*1.6; strich(g,[e[0],0,e[1]],[e[0]+Math.cos(a)*.1,.26,e[1]+Math.sin(a)*.1],.02,i%2?0x8aa04a:0xb8b060); }));
      const m=lebt(g,.25,0,.82), r=gruppe(m,0,0,0);
      ball(r,.22,0xa8804e,0,.38,0,1,1.5,.9); ball(r,.13,0xd8b888,0,.38,.13,.9,1.6,.5);
      [-1,1].forEach(v=>{ ball(r,.06,0x8a6038,v*.12,.6,.16,1,1.3,1); ball(r,.07,0x8a6038,v*.12,.08,.08,1,.6,1.4); });
      ball(r,.15,0xa8804e,0,.78,.02); ball(r,.08,0xd8b888,0,.74,.13,1,.8,.8); ball(r,.03,0x2a1a10,0,.77,.2);
      [-1,1].forEach(v=>{ ball(r,.025,SCHWARZ,v*.07,.83,.12); ball(r,.04,0x8a6038,v*.11,.9,0,1,1,.5); });
      verschmelze(r);
      k.anim.push(t=>{ const u=Math.max(0,Math.sin(t*.6)); m.position.y=-.3+Math.min(1,u*1.6)*.3; m.rotation.y=Math.sin(t*1.1)*.35; }); } },
  { x:12.4, z:-13.1, wand:'hinten', steh:[12.4,-11.3], kasten:[3.0,.7], treffer:[3.0,2.9,.8], baue(g){ /* 6 Panoramatafel mit gemaltem Bergpanorama */
      [-1.3,1.3].forEach(v=>{ box(g,.18,2.6,.18,HOLZ2,v,1.3,0); ball(g,.3,SCHNEE,v,.04,.05,1.2,.4,1); });
      const t=gruppe(g,0,1.95,.12); t.rotation.x=-.12;
      box(t,2.9,1.75,.1,HOLZ,0,0,0); box(t,3.0,.1,.16,HOLZ3,0,.9,0); box(t,3.0,.1,.16,HOLZ3,0,-.9,0); [-1,1].forEach(v=>box(t,.1,1.85,.16,HOLZ3,v*1.47,0,0));
      flaeche(t,panoramaBild(),2.7,1.58,0,0,.06);
      box(g,3.2,.1,.5,HOLZ3,0,2.95,.1); box(g,3.1,.08,.4,SCHNEE,0,3.03,.1); } },
  { x:15.0, z:-4.5, steh:[13.3,-3.3], r:.9, treffer:[1.4,5.2,1.4], baue(g,k){ /* 7 Wetterstation mit Windrad und Wimpeln */
      box(g,.8,.15,.8,FELS3,0,.075,0); walze(g,.07,4.7,0xc8ccd4,0,2.45,0);
      [[.7,.4],[-.6,.5],[0,-.75]].forEach(e=>strich(g,[0,3.2,0],[e[0],.05,e[1]],.012,METALL2));
      /* kleines weißes Wetterhäuschen mit Lamellen am Fuß */
      { const h=gruppe(g,.85,0,.3); [-1,1].forEach(v=>[-1,1].forEach(w=>walze(h,.035,.95,WEISS,v*.26,.47,w*.2))); box(h,.7,.62,.56,WEISS,0,1.25,0);
        for(let i=0;i<5;i++) box(h,.66,.035,.04,0xb8bec8,0,1.02+i*.11,.29); box(h,.04,.6,.04,0xb8bec8,0,1.25,.3); [-1,1].forEach(v=>{ const d=box(h,.48,.05,.7,0xd8dce4,v*.2,1.66,0); d.rotation.z=-v*.35; }); ball(h,.3,SCHNEE,0,1.72,0,1.3,.3,1.1); }
      const sp=box(g,.6,.04,.4,0x1a3a6a,-.32,3.05,0); sp.rotation.z=.5; box(g,.6,.01,.38,0x4a7ac0,-.31,3.07,0).rotation.z=.5;
      const rad=lebt(g,0,4.85,0); walze(rad,.03,.25,METALL2,0,0,0); [0,1,2].forEach(i=>{ const a=i*2.094; strich(rad,[0,.05,0],[Math.cos(a)*.38,.05,Math.sin(a)*.38],.015,METALL2); ball(rad,.09,ROT,Math.cos(a)*.4,.05,Math.sin(a)*.4,1,.8,.6).rotation.y=-a; });
      const fahne=lebt(g,0,4.35,0); walze(fahne,.025,.6,METALL2,0,0,0).rotation.z=Math.PI/2; ball(fahne,.05,GELB,.3,0,0); dreieck(fahne,[-.25,.0,0],[-.6,.22,0],[-.6,-.18,0],GELB);
      const W=[]; for(let i=0;i<6;i++){ const u=(i+.5)/6, w=lebt(g,.05,4.4-u*3.8,u*1.9); dreieck(w,[0,0,0],[0,-.32,0],[.02,-.16,.32],[ROT,GELB,BLAU,0x3aa06a,ORANGE,WEISS][i]); W.push(w); }
      strich(g,[.05,4.4,0],[.05,.6,1.9],.01,DUNKEL); ball(g,.12,FELS2,.05,.08,1.9); k.kreis(15.05,-2.6,.2);
      k.anim.push(t=>{ rad.rotation.y=t*3.2; fahne.rotation.y=Math.sin(t*.3)*.5; W.forEach((w,i)=>{ w.rotation.y=Math.sin(t*5+i*1.1)*.5; }); });
      k.verdecker(g,15.0,-4.5,1.3); } },
  { x:-10.0, z:1.0, steh:[-10.0,2.9], r:.8, treffer:[1.8,1.2,1.8], baue(g){ /* 8 Edelweiß-Polster auf einem Felsen */
      brocken(g,.75,1.2,.45,1,FELS3,0,.2,0,.5); brocken(g,.4,1,.6,1,FELS2,.6,.15,-.35,1.4);
      [[-.2,.48,0,.55],[.3,.44,.15,.4],[-.45,.38,.3,.35],[.1,.42,-.35,.4]].forEach((e,i)=>ball(g,e[3],i%2?0x7aa85a:0x5a8a42,e[0],e[1],e[2],1.2,.45,1));
      [[-.3,.6,.1],[.05,.62,-.1],[.35,.58,.2],[-.5,.52,.35],[.15,.56,.35],[-.1,.58,-.4],[.45,.52,-.2]].forEach(e=>BX.edelweiss(g,e[0],e[1],e[2],2.1)); } },
  { x:15.2, z:5.2, dreh:Math.PI/2, steh:[13.3,5.2], kasten:[.9,2.4], treffer:[2.4,1.3,1.0], baue(g){ /* 9 Gipfelbank aus Holz mit Blick ins Tal */
      [-1,1].forEach(v=>{ brocken(g,.3,1.1,1.3,1,FELS2,v*.9,.3,0,v); box(g,.12,.9,.1,HOLZ3,v*.9,.95,-.32); });
      [-.14,0,.14].forEach(z=>box(g,2.3,.07,.12,HOLZ,0,.6,z)); box(g,2.3,.06,.12,HOLZ2,0,.6,.24);
      [.95,1.2].forEach(y=>box(g,2.3,.14,.06,HOLZ,0,y,-.34));
      box(g,2.2,.06,.4,SCHNEE,0,.66,-.02).scale.y=.6; ball(g,.35,SCHNEE,1.25,.05,.2,1.2,.35,1); } },
  { x:-4.5, z:4.5, steh:[-4.5,6.4], r:.6, treffer:[1.2,1.9,1.2], baue(g,k){ /* 10 Fotokamera auf einem Stativ, Blick zum Gipfel */
      [[.5,.3],[-.5,.3],[0,-.55]].forEach(e=>strich(g,[0,1.25,0],[e[0],0,e[1]],.03,DUNKEL));
      walze(g,.05,.25,DUNKEL,0,1.32,0); box(g,.28,.05,.22,METALL2,0,1.45,0);
      box(g,.52,.34,.26,0x2a2a30,0,1.65,0); box(g,.14,.12,.18,0x2a2a30,-.12,1.86,0); box(g,.1,.05,.1,METALL,.15,1.84,0);
      const o=walze(g,.12,.24,0x1a1a1e,0,1.64,-.24); o.rotation.x=Math.PI/2; const o2=walze(g,.105,.02,0x2a4a6a,0,1.64,-.365); o2.rotation.x=Math.PI/2;
      strich(g,[-.26,1.75,0],[-.24,1.35,.05],.02,ROT); strich(g,[.26,1.75,0],[.24,1.35,.05],.02,ROT); strich(g,[-.24,1.35,.05],[.24,1.35,.05],.02,ROT);
      const led=lebt(g,.2,1.74,.135); ball(led,.025,mat(0xff3020,{emissive:0xff2010}),0,0,0);
      k.anim.push(t=>{ led.visible=Math.sin(t*3)>0; }); } }
];

return { titel:'Der Gipfel', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Schlussbild Bergexpedition: Das Team steht mit der Bergführerin auf dem Gipfel über dem Wolkenmeer, die Sonne geht auf.
   Himmel oben blau, zum Horizont rosa und gold; Nachbargipfel ragen aus den Wolken, in der Ferne fährt die rote
   Seilbahn-Gondel am Seil zwischen zwei Bergstationen, ein Adler kreist. Auf dem verschneiten Gipfel jubeln die Spielfigur,
   die Bergführerin, Wanderinnen und Wanderer und zwei Kinder; ein Murmeltier macht Männchen, ein Steinbock steht auf
   einem Fels, Edelweiß blüht, eine Wimpelkette flattert zwischen zwei Stangen, bunte Ballons steigen auf, Konfetti fällt,
   die große Urkunde schwebt über dem Gipfel ein. Kein Gipfelkreuz, keine religiösen Zeichen, keine Waffen, keine Flammen,
   keine Schrift außer dem Wort Urkunde.
   Zeiten (Sekunden): Sonne steigt von 0 bis etwa 7 über den Horizont, der Himmel wird dabei heller; Urkunde schwebt ab 0.3
   herein; Menschen winken und jubeln ab 0.6 (voll ab 1.6); Konfetti ab 0.8; Ballons steigen ab 1.4 immer wieder auf;
   Gondel, Adler, Wimpel und Murmeltier von Anfang an; Kamera pendelt sanft ab 4. */
FINALE3D.bergexpedition = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const { FELS, FELS2, FELS3, SCHNEE, SCHNEE2, JACKE, JACKE2, JACKE3, GONDELROT, GOLD, WEISS, CREME, SCHWARZ, DUNKEL, METALL, METALL2, HOLZ, HOLZ2, HOLZ3,
    GELB, ORANGE, ROSA, LILA, MINT, TUERKIS, GRUEN, LAUB2, LAUB3, MOOS, HAUT2 } = BX;
  const BUNT=[0xff4f6e,0xffc21a,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30];

  /* ---------- Werkzeuge ---------- */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };

  /* ---------- Morgenhimmel, Dunst und Licht (ohne Schattenwurf) ---------- */
  const DUNST=0xfbd6c6; /* gleich der unteren Himmelsfarbe */
  sc.background=new THREE.Color(DUNST);
  sc.fog=new THREE.Fog(DUNST,50,112);
  /* Die Kamera sieht nur bis 120 weit (raum3d.js, gilt für alle Räume, wird hier nicht verändert): alles Ferne liegt innerhalb
     etwa 100 von der Kamera, ab 112 deckt der Dunst in der Hintergrundfarbe alles ab, die Himmelskuppel (Halbmesser 85) wandert mit der Kamera. */
  const kuppel=BX.himmel(k,sc,{ farben:[[0,'#2c62c8'],[.26,'#5a90e2'],[.38,'#a8b4e8'],[.44,'#f2a8c4'],[.475,'#ffb890'],[.495,'#ffd27a'],[.5,'#ffe2a8'],[1,'#fbd6c6']], r:85, sonne:null, wolkenFarbe:0xffe6ee,
    wolken:[[-34,26,-44,.6],[26,30,-50,.5],[54,20,-18,.55],[-58,18,-8,.6]] });
  kuppel.material.fog=false;
  const himmelslicht=new THREE.HemisphereLight(0xffe8f2,0x7a86b0,.6); sc.add(himmelslicht);
  const vorn=new THREE.DirectionalLight(0xffdcb0,.55); vorn.position.set(-8,14,16); sc.add(vorn);
  const gegen=new THREE.DirectionalLight(0xffc080,.35); gegen.position.set(-34,10,-120); sc.add(gegen);
  /* ein warmes Punktlicht auf die jubelnde Gruppe */
  const warm=new THREE.PointLight(0xffd8a0,.0,22,1.5); warm.position.set(0,6,9); sc.add(warm);

  /* aufgehende Sonne links hinten (Scheibe dreht sich zur Kamera) */
  const SX=-18, SZ=-55, KZ=19; /* Sonne etwa 76 von der Kamera (Kamera steht bei z ungefähr KZ) */
  const sonne=new THREE.Mesh(new THREE.CircleGeometry(2.8,32),basis(0xfff0b0,{fog:false})); sonne.position.set(SX,0,SZ); sc.add(sonne);
  const sonnenSchein=schein(sc,'rgba(255,200,110,.85)',SX,0,SZ+1,22); sonnenSchein.material.fog=false;
  const sonnenHof=schein(sc,'rgba(255,150,170,.5)',SX,0,SZ+2,50); sonnenHof.material.fog=false;

  /* ---------- Wolkenmeer und Nachbargipfel ---------- */
  const wolkenBoden=new THREE.Mesh(new THREE.CircleGeometry(104,40),basis(0xfbe4ea)); wolkenBoden.rotation.x=-Math.PI/2; wolkenBoden.position.y=-5.3; sc.add(wolkenBoden);
  BX.wolkenmeer(k,sc,-5,12,78,150,0xffe4ee);
  const sonnenWinkel=Math.atan2(SX,KZ-SZ); /* Richtung zur Sonne, von der Kamera aus gesehen */
  BX.bergkette(k,sc,{ r1:40, r2:68, n:20, h1:12, h2:30, tal:-9, schnee:.36, ausser:(x,z)=>Math.abs(Math.atan2(x,KZ-z)-sonnenWinkel)>.45 && !(Math.abs(x-17)<15 && z>-62 && z<-28) });

  /* Seilbahn: zwei eigene Gipfel mit Bergstation, Seil und Gondel */
  const SA=[8,2.5,-40], SB=[26,13,-50];
  const bahn=gruppe(sc,0,0,0), spitzGeo=new THREE.ConeGeometry(1,1,7,1), felsM=BX.kantig(FELS2), schneeM=BX.kantig(SCHNEE);
  [[SA,7],[SB,11]].forEach(e=>{ const p=e[0], h=p[1]+9, m=new THREE.Mesh(spitzGeo,felsM); m.scale.set(e[1],h+1.4,e[1]*.9); m.position.set(p[0],-9+(h+1.4)/2,p[2]-.6); bahn.add(m);
    const s=new THREE.Mesh(spitzGeo,schneeM); s.scale.set(e[1]*.3,(h+1.4)*.3,e[1]*.28); s.position.set(p[0],-9+(h+1.4)*.85+.05,p[2]-.6); bahn.add(s);
    box(bahn,3,1.8,2.4,0xd8d2c8,p[0],p[1]-.6,p[2]); box(bahn,3.4,.4,2.8,GONDELROT,p[0],p[1]+.45,p[2]); });
  const seilVon=[SA[0]+1,SA[1],SA[2]], seilBis=[SB[0]-1,SB[1],SB[2]];
  [-.5,.5].forEach(v=>strich(bahn,[seilVon[0],seilVon[1],seilVon[2]+v],[seilBis[0],seilBis[1],seilBis[2]+v],.07,DUNKEL));
  fertig(bahn);
  const GS=2.2, gon=BX.gondel(sc,0,0,0); gon.scale.setScalar(GS); gon.rotation.y=Math.atan2(-(seilBis[2]-seilVon[2]),seilBis[0]-seilVon[0]); ohneSchatten(gon);

  /* ---------- Gipfel: zerklüfteter Bergkörper, Schneedecke, Felsen am Rand ---------- */
  const GR=10;
  const bergGeo=new THREE.CylinderGeometry(GR,34,40,16,5), bp=bergGeo.attributes.position;
  for(let i=0;i<bp.count;i++){ const x=bp.getX(i), y=bp.getY(i), z=bp.getZ(i); if(y>19.9 || (x===0 && z===0)) continue;
    const a=Math.atan2(z,x), f=1+.13*Math.sin(a*3+y*.3)+.08*Math.sin(a*7+y*.7); bp.setXYZ(i,x*f,y+Math.sin(a*5+y)*.8,z*f); }
  bergGeo.computeVertexNormals();
  const berg=new THREE.Mesh(bergGeo,BX.kantig(FELS)); berg.position.y=-20.05; sc.add(berg);
  const gipfelBild=bild(512,512,g=>{ g.fillStyle='#eef3f9'; g.fillRect(0,0,512,512);
    for(let i=0;i<34;i++){ g.fillStyle=i%3?'rgba(150,145,138,.55)':'rgba(110,105,98,.5)'; g.beginPath(); g.ellipse(zufall()*512,zufall()*512,14+zufall()*40,8+zufall()*20,zufall()*3,0,7); g.fill(); }
    for(let i=0;i<500;i++){ g.fillStyle=i%2?'rgba(255,255,255,.9)':'rgba(170,196,228,.4)'; g.fillRect(zufall()*510,zufall()*510,2+zufall()*3,2); } });
  const decke=new THREE.Mesh(new THREE.CircleGeometry(GR+.3,40),new THREE.MeshLambertMaterial({map:gipfelBild})); decke.rotation.x=-Math.PI/2; decke.position.y=.01; sc.add(decke);
  const rand=gruppe(sc,0,0,0);
  [[-.3,1.6,1],[.2,1.3,0],[.7,2.1,1],[1.2,1.4,0],[1.7,1.9,1],[2.2,1.5,0],[2.7,2.1,1],[3.2,1.4,0],[3.6,1.5,1],[4.4,.6,0],[5.2,.5,0]].forEach((e,i)=>{
    const a=e[0]+Math.PI, r=GR-.4; BX.fels(rand,Math.cos(a)*r,Math.sin(a)*r,e[1],i%2?FELS3:FELS,!!e[2]); });
  [[-8.6,-2.6,1.6],[8.4,-3.4,1.8],[-3.6,-7.4,1.5],[4.2,-7.6,1.3]].forEach(e=>BX.schneehuegel(rand,e[0],e[1],e[2],.6));
  /* kleiner Steinmann (Steinstapel) und ein paar Grasbüschel mit Moos */
  [[.55,.25],[.42,.62],[.32,.92],[.22,1.14]].forEach((s,i)=>ball(rand,s[0],i%2?FELS2:FELS3,7.6,s[1],1.2,1,.55,.9));
  fertig(rand);
  BX.viele(sc,GEO.cone,[[-6.2,.12,4.6,.06,.24,.06,LAUB3],[-6,.1,4.9,.05,.2,.05,MOOS],[5.9,.12,5.2,.06,.24,.06,LAUB3],[6.2,.1,4.8,.05,.2,.05,LAUB2],[-2.9,.1,6.4,.05,.2,.05,MOOS],[2.8,.1,6.6,.05,.2,.05,LAUB3],
    [-6.5,.1,4.4,.05,.2,.05,LAUB2],[6.6,.1,5.4,.05,.2,.05,MOOS]]);
  /* Edelweiß in kleinen Gruppen */
  const blumen=gruppe(sc,0,0,0);
  [[-5.6,4.8],[-5.1,5.3],[-6.0,5.4],[5.3,5.6],[5.8,5.1],[4.9,6.0],[-2.4,6.6],[2.3,6.9],[-.8,7.2]].forEach((p,i)=>BX.edelweiss(blumen,p[0],0,p[1],2+(i%3)*.3));
  fertig(blumen);

  /* ---------- Hilfen für Menschen ---------- */
  const leute=[];
  const dazu=(f,x,z,art)=>{ leute.push({ f, x, z, art, p:zufall()*6 }); return f; };

  /* Bergführerin (rote Jacke, gelber Helm, Seil) rechts neben der Spielfigur */
  dazu(BX.bergfuehrerin(k,sc,2.4,3.0,0,{ ruhig:true }),2.4,3.0,'beide');
  /* Wanderin mit lila Jacke und langem Zopf */
  const wa=BX.wanderer(k,sc,-2.5,3.0,0,{ farbe:LILA, hose:0x2a3a5a, haar:0x3a2414, rucksack:GRUEN, kappe:0xff5a7a, ruhig:true });
  { const h=gruppe(wa.kopf,0,0,0); for(let i=0;i<4;i++) ball(h,.1-i*.012,0x3a2414,0,-.1-i*.14,-.3-i*.02); ball(h,.06,0xff5a7a,0,.42,-.03); fertig(h); }
  dazu(wa,-2.5,3.0,'beide');
  /* Wanderer mit grüner Jacke und Bart, links hinten */
  const wb=BX.wanderer(k,sc,-4.6,1.3,0,{ farbe:0x3a8a4a, hose:0x4a4038, haar:0x8a5a2a, rucksack:JACKE2, ruhig:true });
  { const h=gruppe(wb.kopf,0,0,0); ball(h,.2,0x8a5a2a,0,-.16,.16,1.2,.8,.7); box(h,.42,.06,.42,0x5a4a30,0,.28,0); ball(h,.24,0x5a4a30,0,.34,0,1,.5,1); fertig(h); }
  dazu(wb,-4.6,1.3,'eine');
  /* Wanderin mit orangefarbener Jacke und Mütze, rechts hinten */
  dazu(BX.wanderer(k,sc,4.6,1.4,0,{ farbe:JACKE3, hose:0x34405a, haar:0x1c1410, haut:HAUT2, rucksack:TUERKIS, kappe:0x2a5ab0, ruhig:true }),4.6,1.4,'eine');
  /* zwei Kinder vorn */
  dazu(BX.wanderer(k,sc,-1.6,5.5,0,{ gr:.72, farbe:0x2fb4ff, hose:0x3a3a52, haar:0xe0a040, rucksack:ROSA, kappe:0xffc21a, ruhig:true }),-1.6,5.5,'beide');
  dazu(BX.wanderer(k,sc,3.9,4.7,0,{ gr:.7, farbe:MINT, hose:0x4a3a5a, haar:0x1c1410, haut:HAUT2, rucksack:ORANGE, ruhig:true }),3.9,4.7,'beide');

  /* ---------- Murmeltier vorn rechts: macht Männchen ---------- */
  const MX=1.5, MZ=5.9;
  const mt=gruppe(sc,MX,0,MZ); mt.scale.setScalar(1.35); mt.userData.lebendig=true;
  const MF=0x8a6440, MH=0xc8a070;
  { const r=gruppe(mt,0,0,0);
    ball(r,.27,MF,0,.42,0,1,1.45,.9); ball(r,.18,MH,0,.44,.13,1,1.5,.7); ball(r,.12,MF,0,.24,-.28,.8,.6,1.6);
    [-1,1].forEach(v=>{ ball(r,.1,MF,v*.13,.06,.08,1,.6,1.5); ball(r,.06,MF,v*.12,.62,.2,1,1.3,1); }); fertig(r); }
  const mk=gruppe(mt,0,.86,0); mk.userData.lebendig=true;
  { const h=gruppe(mk,0,0,0); ball(h,.17,MF,0,0,0,1,.92,1); ball(h,.09,MH,0,-.05,.13,1.1,.8,1); ball(h,.03,SCHWARZ,0,-.02,.22);
    [-1,1].forEach(v=>{ ball(h,.028,SCHWARZ,v*.075,.05,.14); ball(h,.05,MF,v*.13,.12,-.02,1,.8,.6); }); box(h,.05,.04,.02,WEISS,0,-.11,.19); fertig(h); }

  /* ---------- Steinbock auf einem Fels links ---------- */
  const STX=-6.3, STZ=-1.1;
  const steinFels=gruppe(sc,0,0,0); BX.fels(steinFels,STX,STZ,1.45,FELS,true,.4); fertig(steinFels);
  const bock=BX.ziege(k,sc,STX,STZ,-.5,{ gr:1.15, farbe:0x8a6a48, phase:1.3 }); bock.g.position.y=1.78;
  { const h=gruppe(bock.kopf,0,0,0); [-1,1].forEach(v=>{ const horn=ring(h,.34,.055,0x5a4a38,-.22,.16,v*.08,Math.PI*.95); horn.rotation.y=v*.12; }); fertig(h); }

  /* ---------- Spielfigur jubelt vorn in der Mitte ---------- */
  const u=figur.userData, FS=1.45, FX=0, FZ=4.2;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Urkunde mit Berg-Abzeichen, schwebt über dem Gipfel ---------- */
  const UX=0, UZ=-1.5, UY=9.6, UB=5.2, UH=3.6;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76],[746,76],[74,494],[746,494]].forEach(p=>stern(g,p[0],p[1],24,'#d8402a'));
    g.fillStyle='#16325e'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.save(); g.beginPath(); g.arc(410,350,118,0,Math.PI*2); g.clip();
    const v=g.createLinearGradient(0,232,0,468); v.addColorStop(0,'#3a78d8'); v.addColorStop(.5,'#f4a8c0'); v.addColorStop(.75,'#ffd27a'); v.addColorStop(1,'#ffffff'); g.fillStyle=v; g.fillRect(280,220,260,260);
    g.fillStyle='#ffd040'; g.beginPath(); g.arc(352,330,30,0,Math.PI*2); g.fill();
    g.fillStyle='#6a655e'; g.beginPath(); g.moveTo(290,470); g.lineTo(440,268); g.lineTo(560,470); g.closePath(); g.fill();
    g.fillStyle='#8a857e'; g.beginPath(); g.moveTo(400,470); g.lineTo(490,330); g.lineTo(560,470); g.closePath(); g.fill();
    g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(440,268); g.lineTo(474,314); g.lineTo(456,306); g.lineTo(440,322); g.lineTo(424,306); g.lineTo(407,312); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(490,330); g.lineTo(510,362); g.lineTo(490,354); g.lineTo(472,360); g.closePath(); g.fill();
    g.fillStyle='rgba(255,255,255,.92)'; [[330,430,60,16],[470,440,70,15],[400,452,90,14]].forEach(e=>{ g.beginPath(); g.ellipse(e[0],e[1],e[2],e[3],0,0,7); g.fill(); });
    g.restore();
    g.lineWidth=12; g.strokeStyle='#e0b030'; g.beginPath(); g.arc(410,350,118,0,Math.PI*2); g.stroke();
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.16,GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const seite=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); seite.position.z=.01; urkunde.add(seite);
  const glanz=schein(sc,'rgba(255,226,140,.5)',UX,UY,UZ-.5,7);
  const funkel=[[-2.95,1.8],[3,1.5],[-3.1,-.8],[3.05,-1.3],[-1.6,2.1],[1.75,2.08]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.6) }));

  /* ---------- Wimpelkette zwischen zwei Holzstangen ---------- */
  const PL=[-5.4,-3.6], PR=[6.0,-3.4], PH=3.7;
  const stangen=gruppe(sc,0,0,0);
  [PL,PR].forEach(p=>{ walze(stangen,.07,PH,HOLZ2,p[0],PH/2,p[1]); ball(stangen,.13,GOLD,p[0],PH+.06,p[1]); ball(stangen,.3,FELS2,p[0],.12,p[1],1,.5,1); });
  const NW=26, wimpelM=menge(sc,new THREE.CircleGeometry(1,3),basis(0xffffff,{side:THREE.DoubleSide}),NW), wimpel=[];
  const kette=u2=>[PL[0]+(PR[0]-PL[0])*u2,PH-.1-1.3*4*u2*(1-u2),PL[1]+(PR[1]-PL[1])*u2];
  for(let i=0;i<20;i++) strich(stangen,kette(i/20),kette((i+1)/20),.022,DUNKEL);
  for(let i=0;i<NW;i++){ wimpel.push(kette((i+.5)/NW)); wimpelM.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }
  fertig(stangen);

  /* ---------- Ballons und Konfetti ---------- */
  const STARTS=[[-2.5,3.4],[2.4,3.4],[-4.6,1.7],[4.6,1.8],[-1.6,5.7],[3.9,5],[0,4.5],[-6,-1]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302420}),NB), faden=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  const NK=220, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-9+zufall()*18, z:-4+zufall()*11, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Adler kreist links über dem Wolkenmeer ---------- */
  BX.flugvogel(k,sc,-9,11.2,-13,6,{ farbe:0x5a3a1e, kopf:0xc89a50, schnabel:GELB, gr:2.4, gleiten:true, tempo:.22, phase:1 });

  /* ---------- Kamera: Urkunde, Gruppe und Tiere im Bild ---------- */
  const NEIG=.1, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=4.9, ZIELZ=0;
  /* [x,y,z]; viertes Feld 1 = nur im breiten Bild; Punkte mit |x| über 6.5 zählen sonst nur im breiten Bild */
  const WICHTIG=[[UX-2.9,UY+1.95,UZ],[UX+2.9,UY+1.95,UZ],[UX-2.9,UY-1.95,UZ],[FX,0,FZ+.6],[FX,3,FZ],[-2.5,2.3,3],[2.4,2.3,3],[-1.6,0,5.9],[3.9,0,5.1],[MX,0,MZ+.4],
    [-4.6,2.2,1.3],[4.6,2.2,1.4],[STX-1.4,3.4,STZ],[STX,0,STZ+1.6],[-6,0,5.4],[5.8,0,5.6],[0,0,7.4]];
  const abstand=(a,tn)=>WICHTIG.filter(p=>(a>=1.2||Math.abs(p[0])<=6.5)&&!(p[3]===1&&a<1.2)).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.95*tn)+naeher); },12);

  let t0=null, aAlt=0, dAlt=0;
  const HIMMEL0=new THREE.Color(0xc8b0cc), HIMMEL1=new THREE.Color(0xffffff);
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0; dt=dt||.016;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.3*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ); kuppel.position.copy(kamera.position);
    const c=kamera.position;
    const fest=weich((t-.6)/1), morgen=weich(t/7);

    /* Sonne steigt, Himmel und Licht werden heller */
    const sy=-9+23*morgen+Math.sin(t*.3)*.1;
    sonne.position.y=sy; sonne.lookAt(c.x,c.y,c.z);
    sonnenSchein.position.y=sy; const sg=18+6*morgen+Math.sin(t*1.2)*.8; sonnenSchein.scale.set(sg,sg,1);
    sonnenHof.position.y=sy*.8; const hg=44+16*morgen; sonnenHof.scale.set(hg,hg*.6,1);
    kuppel.material.color.copy(HIMMEL0).lerp(HIMMEL1,morgen);
    himmelslicht.intensity=.6+.32*morgen; vorn.intensity=.4+.25*morgen; gegen.intensity=.2+.3*morgen; warm.intensity=.7*fest;

    /* Gondel fährt am Seil hin und her (hält kurz an den Stationen) */
    const fahrt=.5-.5*Math.cos(t*.16), q=weich(fahrt*1.08-.04);
    gon.position.set(seilVon[0]+(seilBis[0]-seilVon[0])*q,seilVon[1]+(seilBis[1]-seilVon[1])*q-2.86*GS-.05,seilVon[2]+(seilBis[2]-seilVon[2])*q);
    gon.rotation.z=Math.sin(t*1.3)*.03;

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

    /* Team winkt und hüpft */
    leute.forEach((e,i)=>{ const f=e.f, blick=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=blick+Math.sin(t*.8+e.p)*.14;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      f.g.position.y=Math.abs(Math.sin(t*(3.4+(i%3)*.5)+e.p))*.12*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42);
      f.armL.rotation.z=e.art==='beide'?-fest*(2.35+Math.sin(t*6+e.p)*.4):-.08-.12*fest*(1+Math.sin(t*3+e.p)); });

    /* Murmeltier: richtet sich auf, schaut umher, hüpft vor Freude */
    const auf=.5+.5*Math.sin(t*1.1);
    mt.rotation.y=Math.atan2(c.x-MX,c.z-MZ)+Math.sin(t*.7)*.25; mt.position.y=Math.pow(Math.max(0,Math.sin(t*3.2)),3)*.16*fest;
    mt.scale.set(1.35,1.35*(.92+.1*auf),1.35); mk.rotation.y=Math.sin(t*1.6)*.5; mk.rotation.z=Math.sin(t*2.3)*.12;

    /* Steinbock schaut zur Gruppe und zur Kamera */
    bock.g.rotation.y=-.5+Math.sin(t*.35)*.3;

    /* Wimpel flattern, Ballons steigen auf, Konfetti fällt */
    wimpel.forEach((p,i)=>setze(wimpelM,i,p[0],p[1]-.22,p[2],.3,.3,.3,Math.sin(t*3+i*.8)*.4,0,-Math.PI/2+Math.sin(t*2.1+i)*.08));
    wimpelM.instanceMatrix.needsUpdate=true; if(wimpelM.instanceColor) wimpelM.instanceColor.needsUpdate=true;
    for(let i=0;i<NB;i++){ const los=1.4+(i%8)*.45+Math.floor(i/8)*1.5, st=STARTS[i%8];
      if(t<los){ setze(ballons,i,0,-50,0,0,0,0); setze(faden,i,0,-50,0,0,0,0); continue; }
      const v=((t-los)%11)/11, g=Math.min(1,v*14), y=2.4+v*26, x=st[0]+Math.sin(t*.9+i)*.35+(i%3-1)*.6+v*v*(i%2?4:-4), z=st[1]+(Math.floor(i/8)-1)*.8-v*6;
      setze(ballons,i,x,y,z,.36*g,.43*g,.36*g); setze(faden,i,x,y-.8*g,z,.014*g,.8*g,.014*g,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; faden.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q2=t-.8-f.ab;
      if(q2<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=13-(q2*f.v)%12.97, g=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.13*g,.085*g,.13*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

