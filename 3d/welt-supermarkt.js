document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-smapfel\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M0 -8Q-6 -13 -12 -11Q-19 -8 -18 2Q-17 13 -8 17Q-4 18 0 16Q4 18 8 17Q17 13 18 2Q19 -8 12 -11Q6 -13 0 -8Z\"/><path d=\"M0 -8Q0 -14 3 -18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path fill=\"currentColor\" d=\"M3 -13Q10 -20 15 -15Q9 -10 3 -13Z\"/></symbol>\n<symbol id=\"sym-smkorb\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-18 -4H18L13 17H-13Z\"/><path d=\"M-11 -4Q-11 -18 0 -18Q11 -18 11 -4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.5\"/><path d=\"M-6 1V13M0 1V13M6 1V13\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".6\"/></symbol>\n<symbol id=\"sym-smbrot\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-19 10Q-19 -12 0 -12Q19 -12 19 10Z\"/><path d=\"M-9 -6L-5 4M0 -8L4 3M9 -6L12 3\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-smwaage\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -16V14M-12 14H12M-16 -10H16M-16 -10L-21 3M-16 -10L-11 3M16 -10L11 3M16 -10L21 3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path fill=\"currentColor\" d=\"M-22 3H-10Q-10 9 -16 9Q-22 9 -22 3ZM10 3H22Q22 9 16 9Q10 9 10 3Z\"/></symbol>\n<symbol id=\"sym-smmoehre\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-8 -6Q4 -12 10 -4L-14 18Q-16 4 -8 -6Z\"/><path d=\"M8 -6L16 -16M10 -4L19 -8M6 -8L8 -19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/></symbol>\n</defs>\n</svg>");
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
const holz='#a8743a',dk='#4a2a10',gr='#3a3a40',chrom='#c8ccd4',rot='#d83a2a',gruen='#3a9a3a',gelb='#f2c14e',braun='#b8742a',orange='#f28a1a';
const apf=(x,y,r,c)=>C(x,y,r,c,'rgba(0,0,0,.25)',1)+L(`M${x} ${y-r}l2 -5`,dk,2);
const kiste=(x,y,w,h)=>R(x,y,w,h,holz,dk,3)+L(`M${x} ${y+h/2}H${x+w}`,dk,2);
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".5"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<110;k++)d+=E((k*137+20)%1600,484+(k*53)%290,20+k%3*5,7+k%2*3,['#9a958c','#b0aaa0','#857f76'][k%3],'rgba(60,55,50,.4)',1.5);return g+d;}
if(m==1){for(const y of[505,550,605,670,750])d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=120)d+=`M${800+(x-800)*.5} 470L${x} 780`;return g+L(d,'rgba(120,50,20,.45)',3);}
if(m==2){for(const y of[500,540,590,650,720])d+=`M0 ${y}H1600`;for(let x=-400;x<2000;x+=140)d+=`M${800+(x-800)*.6} 470L${x} 780`;let f='';for(let k=0;k<6;k++)f+=E(k*290+120,560+(k*71)%160,90,10,'rgba(255,255,255,.35)');return g+L(d,'rgba(120,130,140,.4)',2)+f;}
if(m==3){for(let k=0;k<12;k++)d+=E((k*211+60)%1600,500+(k*67)%250,50,8,'rgba(60,60,70,.15)');let f='';for(let k=0;k<30;k++)f+=C((k*41)%260,480+(k*37)%280,3,'rgba(220,240,255,.8)');return g+d+L('M0 520H1600M0 740H1600',gelb,8)+f;}
for(let x=0;x<1600;x+=200)d+=`M${x+40} 560L${x+10} 760`;return g+L(d,'#e8e8e0',6)+R(0,470,1600,16,'#8a8680');}
const markise=(x,y,w,a,b)=>{let s='';const n=Math.round(w/40);for(let k=0;k<n;k++)s+=R(x+k*40,y,40,46,k%2?b:a)+C(x+k*40+20,y+46,20,k%2?b:a);return s;};
const hausreihe=(y)=>{let d='';const f=['#e8b878','#c8d8a8','#e8c8c0','#b8d0e0','#f0e0a0'];for(let k=0;k<11;k++){const x=k*150-20,h=170+(k*47)%70;d+=R(x,y-h,140,h,f[k%5],'#8a7060',2)+P(`M${x-6} ${y-h}L${x+70} ${y-h-50}L${x+146} ${y-h}Z`,'#b04a30')+R(x+24,y-h+30,30,40,'#7aa0c0','#fff',3)+R(x+86,y-h+30,30,40,'#7aa0c0','#fff',3);}return d;};
const preistafel=()=>`${R(-84,-62,168,124,'#2a3a30',holz,8)}${[[-52,-30,rot],[-52,6,gruen],[-52,40,orange]].map(([x,y,c])=>C(x,y,11,c)+L(`M-30 ${y}H20`,'#fff',4)+X(52,y+8,'€','22','#fff')).join('')}`;
const marktuhr=()=>`${L('M0 52V90','#2a5a3a',8)}${C(0,0,52,'#fff','#2a5a3a',9)}${[...Array(12)].map((_,k)=>{const a=k*Math.PI/6,s=Math.sin(a),c=Math.cos(a);return L(`M${s*34} ${c*34}L${s*40} ${c*40}`,gr,k%3?2:4);}).join('')}${L('M0 0V-30M0 0L22 8','#2a2a30',5)}${C(0,0,4,rot)}`;
const jahresplakat=()=>`${R(-84,-64,168,128,'#fff','#5a6a3a',4)}${R(-80,-60,80,60,'#d8f0b0')}${R(0,-60,80,60,'#fff0a0')}${R(-80,0,80,60,'#f8c890')}${R(0,0,80,60,'#d8e8f8')}${L('M-62 -18q8 -22 22 -4',gruen,4)}${P('M18 -40Q30 -52 42 -40Q42 -20 30 -16Q18 -20 18 -40Z',rot)}${C(-40,32,18,orange,'#a05010',2)}${L('M-40 14V8',gruen,4)}${C(40,30,16,'#a8c870','#5a7a30',2)}${C(40,30,8,'#d8f0b0')}`;
const apfelkiste=()=>`${sch(70)}${kiste(-70,-60,140,60)}${kiste(-60,-120,120,60)}${[-50,-24,2,28,54].map((x,k)=>apf(x,-66,13,k%2?rot:'#8ac040')).join('')}${[-40,-12,16,44].map(x=>apf(x,-126,13,'#e85030')).join('')}`;
const marktwaage=()=>`${sch(80)}${L('M-70 0V-70M70 0V-70',dk,7)}${R(-84,-82,168,14,holz,dk,3)}${R(-10,-150,20,68,'#8a8070','#3a3020',2)}${L('M-60 -150H60',gr,6)}${L('M-56 -150L-70 -110M-56 -150L-42 -110M56 -150L42 -110M56 -150L70 -110',gr,2)}${P('M-76 -110H-36Q-40 -96 -56 -96Q-72 -96 -76 -110Z',gelb,'#8a6a10',2)}${P('M36 -110H76Q72 -96 56 -96Q40 -96 36 -110Z',gelb,'#8a6a10',2)}${apf(-56,-120,10,rot)}${R(46,-120,20,12,gr)}`;
const kartoffelsack=()=>`${sch(70)}${[[-34,0],[34,0]].map(([x])=>P(`M${x-36} 0Q${x-44} -70 ${x-24} -96L${x+24} -96Q${x+44} -70 ${x+36} 0Z`,'#c8a46a','#6a4a20',3)+L(`M${x-22} -96Q${x} -88 ${x+22} -96`,'#6a4a20',4)).join('')}${[-50,-20,10,40,-34,24].map((x,k)=>E(x,-100-(k>3?14:0),13,10,'#d8b070','#8a6030',2)).join('')}`;
const bollerwagen=()=>`${sch(90)}${R(-80,-74,150,50,holz,dk,3)}${L('M70 -40L120 -70',dk,6)}${C(-50,-14,16,gr,'#111',3)}${C(40,-14,16,gr,'#111',3)}${C(-36,-96,26,orange,'#a05010',3)}${C(18,-92,22,'#f2a030','#a05010',3)}${L('M-36 -122v-8M18 -114v-8',gruen,5)}${L('M-50 -96Q-36 -106 -22 -96M4 -92Q18 -100 32 -92','#a05010',2)}`;
const kraeutertopf=()=>`${sch(60)}${[-38,0,38].map((x,k)=>P(`M${x-18} 0L${x-22} -36H${x+22}L${x+18} 0Z`,'#c8683a','#6a3010',2)+[...Array(5)].map((_,j)=>L(`M${x} -36L${x-14+j*7} ${-70-(j%2)*14}`,['#3a8a2a','#5aa83a','#2a6a2a'][k],4)).join('')).join('')}`;
const brotregal=()=>`${R(-90,-64,180,128,'#8a5a30',dk,4)}${[-30,16,60].map(y=>R(-90,y,180,6,dk)).join('')}${[-60,-20,20,60].map(x=>E(x,-42,18,11,braun,'#6a3a10',2)).join('')}${[-66,-36,-6,24,54].map(x=>C(x+6,8,10,'#d8a050','#6a3a10',2)).join('')}${[-50,0,50].map(x=>R(x-22,36,44,22,'#8a4a20','#4a2010',2)).join('')}`;
const rezepttafel=()=>`${R(-66,-74,132,148,'#fffaf0','#a08060',4)}${C(0,-74,7,rot)}${E(-26,-36,22,12,'#e8d8c0','#8a6a40',2)}${L('M-6 -54L22 -28M14 -56L30 -36',gr,3)}${[-6,12,30,48].map(y=>L(`M-48 ${y}H${y%12?30:48}`,'#8a7a6a',4)).join('')}`;
const getreideplakat=()=>`${R(-84,-64,168,128,'#fff4d8','#8a6a30',4)}${[-52,-18,18,52].map((x,k)=>L(`M${x} 52V-20`,'#b08a30',3)+[...Array(5)].map((_,j)=>E(x-5,-24+j*10,5,3,['#e0b040','#c89030','#d8c070','#a87a30'][k])+E(x+5,-20+j*10,5,3,['#e0b040','#c89030','#d8c070','#a87a30'][k])).join('')).join('')}${R(-84,-64,168,18,'#c8a040')}`;
const mehlsaecke=()=>`${sch(80)}${[[-40,0],[40,0],[0,-70]].map(([x,y])=>P(`M${x-38} ${y}Q${x-44} ${y-50} ${x-30} ${y-70}H${x+30}Q${x+44} ${y-50} ${x+38} ${y}Z`,'#f4f0e8','#a09880',3)+X(x,y-28,'MEHL','15','#8a7a5a')).join('')}`;
const teigmaschine=()=>`${sch(60)}${R(-50,-20,100,20,'#9aa0a8','#4a5058',3)}${R(-50,-150,30,130,'#b8bcc4','#4a5058',3)}${R(-50,-170,100,30,'#b8bcc4','#4a5058',3)}${L('M20 -140V-96Q20 -80 6 -84','#6a7078',6)}${P('M-20 -100H58L48 -20H-10Z',chrom,'#4a5058',3)}${E(19,-100,39,8,'#f0e0b8','#a08860',2)}${C(-35,-128,6,'#40c060')}`;
const brottheke=()=>`${sch(130)}${R(-130,-100,260,100,'#c89060','#5a3a20',4)}${R(-130,-150,260,50,'rgba(220,240,255,.45)','#8a9aa8',3)}${R(-130,-104,260,6,'#fff')}${[-96,-50,-4,42,88].map((x,k)=>k%2?P(`M${x-16} -110Q${x-24} -128 ${x-8} -130Q${x} -118 ${x+8} -130Q${x+24} -128 ${x+16} -110Q${x} -122 ${x-16} -110Z`,braun,'#6a3a10',2):E(x,-116,18,10,'#d8a050','#6a3a10',2)).join('')}${R(-130,-60,260,10,'#8a5a30')}`;
const broetchenkorb=()=>`${sch(70)}${P('M-66 -50H66L52 0H-52Z','#c8963a','#6a4a10',3)}${L('M-60 -34H60M-56 -18H56','#6a4a10',2)}${[-46,-16,14,44,-30,0,30].map((x,k)=>E(x,k>3?-70:-56,16,11,'#e0a850','#7a4a10',2)+L(`M${x-6} ${k>3?-72:-58}L${x+6} ${k>3?-68:-54}`,'#fff4d0',2)).join('')}`;
const blechwagen=()=>`${sch(60)}${L('M-50 -8V-190M50 -8V-190',chrom,6)}${[-170,-130,-90,-50].map(y=>R(-56,y,112,6,'#6a7078')+[-36,-12,12,36].map(x=>E(x,y-6,10,6,'#e0a850','#7a4a10',1.5)).join('')).join('')}${C(-50,-4,7,gr)}${C(50,-4,7,gr)}`;
const angebot=()=>`${L('M-50 -90V-60M50 -90V-60','#8a8e98',3)}${P('M-80 -60H80V40L60 60H-80Z',gelb,'#a07010',4)}${X(0,-22,'ANGEBOT','24',rot)}${C(-36,20,18,rot)}${X(-36,28,'%','22','#fff')}${L('M0 14H56M0 32H40',rot,6)}`;
const konservenregal=()=>`${R(-92,-62,184,124,'#e8ecf0','#7a8088',4)}${[-4,58].map(y=>R(-92,y,184,6,'#7a8088')).join('')}${[-74,-46,-18,10,38,66].map((x,k)=>R(x-11,-44,22,40,['#e84a3a','#3a8ae0',gruen,gelb][k%4],gr,2)+R(x-11,-30,22,10,'#fff')).join('')}${[-70,-34,2,38,74].map((x,k)=>R(x-12,20,24,38,'rgba(230,150,60,.7)',gr,2)+R(x-13,14,26,8,['#c83a2a','#3a6ab0'][k%2])).join('')}`;
const ernaehrungskreis=()=>`${R(-80,-76,160,152,'#fff','#4a6a8a',4)}${[['#5ab0e8',0,60],['#6ac04a',60,150],['#f0c040',150,240],['#e89040',240,300],['#e85a5a',300,360]].map(([c,a,b])=>{const p=v=>[Math.sin(v*Math.PI/180)*60,-Math.cos(v*Math.PI/180)*60];const[x1,y1]=p(a),[x2,y2]=p(b);return P(`M0 0L${x1.toFixed(1)} ${y1.toFixed(1)}A60 60 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`,c,'#fff',3);}).join('')}${C(0,0,16,'#fff')}${U('smapfel',30,8,24,'#fff')}`;
const einkaufswagen=()=>`${sch(70)}${P('M-70 -130H70L56 -50H-56Z','rgba(200,210,220,.35)',chrom,4)}${L('M-60 -110H64M-58 -90H60M-56 -70H58M-30 -130V-50M0 -130V-50M30 -130V-50',chrom,2)}${L('M70 -130L94 -150H108M-56 -50L-60 -20H60L56 -50',chrom,5)}${C(-50,-10,9,gr)}${C(50,-10,9,gr)}${R(-50,-158,34,32,'#f4e0b0','#8a6a40',2)}${apf(0,-138,12,rot)}${R(16,-170,22,44,'#fff','#5a8ab8',2)}${C(-24,-140,10,'#8ac040')}`;
const kassenband=()=>`${sch(130)}${R(-130,-90,260,90,'#5a6a7a','#2a3440',4)}${R(-130,-100,200,14,'#2a2a30')}${L('M-120 -93H60','#5a5a62',2)}${R(70,-110,60,20,'#3a4a5a')}${R(84,-160,40,44,'#1a2a3a','#8a9aa8',3)}${R(90,-152,28,26,'#5ad0b0')}${L('M104 -116V-110','#8a9aa8',4)}${R(-110,-124,30,24,'#f0c040',gr,2)}${C(-56,-112,12,orange)}${R(-28,-130,22,30,'#fff','#5a8ab8',2)}${R(-122,-60,40,30,'#9aa8b8',gr,2)}`;
const obstwaage=()=>`${sch(50)}${R(-36,-8,72,8,gr)}${L('M0 -8V-96','#8a8e98',8)}${R(-46,-108,92,14,'#c8ccd4','#5a5e68',3)}${R(-30,-170,60,50,'#2a3a4a','#8a9aa8',3)}${R(-22,-162,44,22,'#9af0c0')}${[-16,0,16].map(x=>R(x-6,-136,12,10,'#e8ecf0')).join('')}${L('M0 -120V-108','#8a9aa8',4)}${R(52,-140,14,40,'#e8ecf0','#8a8e98',2)}`;
const korbstapel=()=>`${sch(60)}${[0,-22,-44,-66].map(y=>P(`M-56 ${y-40}H56L46 ${y}H-46Z`,rot,'#7a1a10',3)+L(`M-40 ${y-28}H40M-36 ${y-14}H36`,'#7a1a10',2)).join('')}${L('M-30 -106Q-30 -130 0 -130Q30 -130 30 -106','#2a2a30',5)}`;
const wasserkisten=()=>`${sch(70)}${[[-38,0],[38,0],[0,-60]].map(([x,y])=>[...Array(4)].map((_,k)=>R(x-28+k*15,y-86,11,36,'rgba(170,220,255,.9)','#3a7ab0',1.5)+R(x-26+k*15,y-92,7,7,'#3a7ab0')).join('')+R(x-34,y-54,68,54,'#3a8ae0','#1a3a6a',3)+R(x-14,y-40,28,10,'#1a3a6a')).join('')}`;
const lagerliste=()=>`${R(-60,-80,120,160,'#c8a070','#6a4a20',4)}${R(-50,-64,100,136,'#fff')}${R(-20,-88,40,18,'#8a8e98',gr,2)}${[-40,-12,16,44].map((y,k)=>R(-40,y-8,14,14,'#fff',gr,2)+L(`M-18 ${y}H38`,'#8a8a90',4)+(k<3?L(`M-38 ${y}l4 5l8 -11`,gruen,3):'')).join('')}`;
const thermometer=()=>`${R(-34,-90,68,180,'#e8f4fc','#5a8ab0',4)}${R(-7,-70,14,110,'#fff','#5a8ab0',2)}${R(-4,-6,8,46,'#3a8ae0')}${C(0,52,14,'#3a8ae0','#5a8ab0',2)}${[-60,-40,-20,0,20].map(y=>L(`M10 ${y}H20`,'#5a8ab0',2)).join('')}${L('M-22 -60v20M-32 -50h20M-29 -57l14 14M-29 -43l14 -14','#8ac8f0',3)}`;
const herkunftskarte=()=>`${R(-92,-64,184,128,'#bfe4fa','#3a6a8a',4)}${P('M-70 -40Q-50 -50 -40 -30Q-44 -6 -56 6Q-74 -10 -70 -40Z','#9ac070')}${P('M-50 14Q-30 10 -34 46Q-46 54 -50 14Z','#9ac070')}${P('M-6 -46Q20 -54 30 -40Q22 -26 4 -30Q-8 -36 -6 -46Z','#9ac070')}${P('M0 -20Q20 -24 22 10Q10 40 0 20Q-8 0 0 -20Z','#9ac070')}${P('M30 -40Q70 -50 80 -20Q60 0 40 -12Z','#9ac070')}${P('M54 22Q76 18 78 40Q60 46 54 22Z','#9ac070')}${L('M10 -40Q-30 -60 -50 -30M10 -40Q10 0 10 6M10 -40Q60 0 64 30','#d83a2a',2)}${C(10,-40,6,rot,'#fff',2)}${C(-50,-30,4,gelb)}${C(10,6,4,gelb)}${C(64,30,4,gelb)}`;
const hubwagen=()=>`${sch(100)}${L('M80 -10L110 -110',gr,6)}${R(96,-124,30,10,'#1a1a1a')}${R(-90,-26,180,16,'#c8a070','#6a4a20',3)}${R(-90,-14,180,10,orange,'#8a4a08',2)}${C(-80,-2,6,gr)}${C(84,-2,8,gr)}${[[-84,-86],[-4,-86],[-84,-136],[-4,-136]].map(([x,y])=>R(x,y,80,58,'#c8945a','#6a4a20',3)+L(`M${x} ${y+12}H${x+80}`,'#e8c890',3)).join('')}`;
const kartonturm=()=>`${sch(60)}${[[-58,-60,70],[4,-60,56],[-44,-120,80],[-20,-170,50]].map(([x,y,w])=>R(x,y,w,y==-170?50:60,'#c8945a','#6a4a20',3)+L(`M${x+w/2} ${y}V${y+18}`,'#e8c890',4)).join('')}${L('M-12 -24V-48M-20 -40L-12 -48L-4 -40',gr,3)}${L('M28 -24V-48M20 -40L28 -48L36 -40',gr,3)}`;
const bananenkisten=()=>`${sch(80)}${[[-42,0],[42,0],[0,-50]].map(([x,y])=>R(x-40,y-50,80,50,'#e8d8a8','#8a7040',3)+[...Array(3)].map((_,k)=>P(`M${x-28+k*18} ${y-50}Q${x-30+k*18} ${y-80} ${x-12+k*18} ${y-86}Q${x-20+k*18} ${y-70} ${x-16+k*18} ${y-50}Z`,'#f4d830','#8a7a10',2)).join('')).join('')}`;
const milchwagen=()=>`${sch(60)}${L('M-52 -8V-180M52 -8V-180M-52 -180H52M-52 -94H52',chrom,5)}${L('M-26 -180V-8M0 -180V-8M26 -180V-8','rgba(200,204,212,.6)',2)}${[-38,-12,14,40].map(x=>P(`M${x-10} -98V-130L${x} -140L${x+10} -130V-98Z`,'#fff','#5a8ab8',2)+R(x-10,-122,20,8,'#5ab0e8')+P(`M${x-10} -12V-44L${x} -54L${x+10} -44V-12Z`,'#fff','#5a8ab8',2)+R(x-10,-36,20,8,'#5ab0e8')).join('')}${C(-52,-4,6,gr)}${C(52,-4,6,gr)}`;
const sackkarre=()=>`${sch(50)}${L('M-30 -10L-14 -170M30 -10L14 -170','#3a6ab0',6)}${L('M-22 -170H22','#1a1a1a',8)}${R(-40,-12,80,8,'#5a5e68')}${C(-34,-4,12,'#1a1a1a')}${C(34,-4,12,'#1a1a1a')}${[[-28,-20],[-24,-76]].map(([x,y])=>P(`M${x} ${y}V${y-50}Q${x+28} ${y-60} ${x+56} ${y-50}V${y}Z`,'#f0e8d0','#8a7a5a',3)).join('')}`;
const lieferplan=()=>`${R(-86,-62,172,124,'#f4f4f0','#3a5a3a',4)}${R(-86,-62,172,20,'#3a9a5a')}${L('M-60 30Q-30 -20 0 10T60 -20',gr,4)}${[[-60,30,rot],[0,10,gelb],[60,-20,gruen]].map(([x,y,c])=>C(x,y,9,c,'#fff',2)).join('')}${R(-60,40,40,16,'#fff','#3a9a5a',2)}${C(-52,58,4,gr)}${C(-28,58,4,gr)}`;
const hoflaterne=()=>`${C(0,40,120,'url(#licht)')}${L('M-60 -40H0V-10',gr,6)}${R(-66,-60,12,40,gr)}${P('M-24 -10H24L16 30H-16Z','#4a4a52',gr,2)}${E(0,32,18,6,'#fff6b0')}`;
const berufetafel=()=>`${R(-90,-64,180,128,'#fff8e8','#6a4a28',4)}${[[-56,'#f0c8a0','#fff'],[0,'#a8704a',rot],[56,'#e8b890','#3a9a5a']].map(([x,h,c],k)=>R(x-18,0,36,44,c,gr,1.5)+C(x,-16,15,h)+(k==0?E(x,-34,20,10,'#fff','#aaa',2)+R(x-14,-36,28,8,'#fff'):k==1?P(`M${x-17} -24Q${x} -44 ${x+17} -24Z`,'#3a7a3a'):R(x-16,-34,32,8,'#2a5a9a')+R(x-6,-28,26,4,'#2a5a9a'))).join('')}`;
const rollcontainer=()=>`${sch(60)}${L('M-54 -8V-170M54 -8V-170M-54 -170H54M-54 -60H54M-54 -116H54','#8a8e98',5)}${[-26,0,26].map(x=>L(`M${x} -170V-8`,'rgba(138,142,152,.6)',2)).join('')}${R(-46,-110,52,48,'#c8945a','#6a4a20',2)}${R(10,-104,38,42,'#3a9a5a','#1a4a2a',2)}${R(-40,-56,80,46,'#c8945a','#6a4a20',2)}${C(-50,-4,6,gr)}${C(50,-4,6,gr)}`;
const paketwaage=()=>`${sch(70)}${R(-64,-14,128,14,'#5a5e68','#2a2a30',3)}${R(-44,-76,88,62,'#c8945a','#6a4a20',3)}${L('M-44 -56H44M0 -76V-14','#e8c890',4)}${L('M60 -14V-110','#5a5e68',6)}${R(40,-140,46,32,'#1a2a3a','#8a9aa8',3)}${R(46,-134,34,18,'#9af0c0')}`;
const hochbeet=()=>`${sch(90)}${R(-86,-60,172,60,holz,dk,3)}${L('M-86 -30H86',dk,2)}${R(-80,-68,160,10,'#5a3a20')}${[-60,-30,0].map(x=>E(x,-78,16,11,'#6ac04a','#3a7a2a',2)).join('')}${[30,52,74].map(x=>P(`M${x-4} -66L${x} -84L${x+4} -66Z`,orange)+L(`M${x} -84L${x-6} -104M${x} -84L${x+6} -102`,gruen,3)).join('')}`;
const mehrwegkisten=()=>`${sch(60)}${[0,-34,-68,-102].map((y,k)=>R(-50+(k%2)*6,y-34,100,34,'#3a9a5a','#1a4a2a',3)+R(-24+(k%2)*6,y-26,48,10,'#1a4a2a')).join('')}`;
const lastenrad=()=>`${sch(100)}${C(-70,-28,26,'none','#1a1a1a',5)}${C(70,-28,26,'none','#1a1a1a',5)}${L('M-70 -28L-20 -40L30 -28L70 -28M-20 -40L-10 -100M30 -28L60 -110M48 -110H76',gr,5)}${R(-24,-106,30,8,'#1a1a1a')}${R(-108,-110,80,58,'#3a9a5a','#1a4a2a',3)}${U('smkorb',-84,-102,32,'#fff')}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#2a3a2a" stroke="#f2c14e" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#2a3a2a" stroke="#f2c14e" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #smp1{transform:scaleX(.12)}.tuer.offen #smp2{transform:scaleX(.12)}.tuer.offen #smb{transform:scaleX(.1)}.tuer.offen #sms1{transform:translateX(-88px)}.tuer.offen #sms2{transform:translateX(88px)}.tuer.offen #smr{transform:scaleY(.06)}.tuer.offen #smk1{transform:scaleX(.08)}.tuer.offen #smk2{transform:scaleX(.08)}</style>`;
function tuerPlane(n){
const pl=x=>{let s='';for(let k=0;k<5;k++)s+=R(x+k*20,170,10,300,'rgba(255,255,255,.75)');return R(x,170,100,300,'#3a8a4a','#1a4a2a',2)+s;};
return`${R(400,170,200,300,'#f4d8a8')}${R(420,230,160,8,'#8a5a30')}${[440,480,520,560].map(x=>E(x,222,16,9,braun)).join('')}${R(440,300,120,90,'#ffe8a0','#8a5a30',4)}${C(500,345,70,'url(#licht)')}${R(400,400,200,70,'#c89060')}${R(380,140,20,330,holz,dk,3)}${R(600,140,20,330,holz,dk,3)}${markise(370,110,260,'#3a8a4a','#fff')}
   <g id="smp1" class="tb" style="transform-origin:400px 300px">${pl(400)}</g>
   <g id="smp2" class="tb" style="transform-origin:600px 300px">${pl(500)}</g>
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerBack(n){
return`${R(380,150,240,320,'#c89060','#5a3a20',5)}${R(410,180,180,290,'#eef2f4')}${R(410,180,180,14,'#fff')}${[250,330,410].map(y=>R(410,y,180,6,'#9aa0a8')+[430,470,510,550].map((x,k)=>R(x,y-34,26,34,['#e84a3a','#3a8ae0',gelb,gruen][k])).join('')).join('')}${R(410,140,180,36,'#8a5a30','#4a2a10',3)}${X(500,166,'BACKSTUBE','20','#fff4d0')}
   <g id="smb" class="tb" style="transform-origin:410px 300px">${R(410,180,180,290,'#e8dcc4','#6a4a28',4)}${C(500,260,36,'#bfe4fa','#6a4a28',6)}${L('M484 246L508 236M480 264L516 246','#fff',4)}${R(420,420,160,40,chrom,'#6a6e78',2)}${R(566,320,10,46,'#6a4a28')}${U('smbrot',476,320,48,braun)}</g>
   <g class="tb pl">${sPl(n,380)}</g>`;
}
function tuerGlas(n){
const gl=x=>R(x,190,90,280,'rgba(190,230,250,.55)','#8a9aa8',5)+L(`M${x+16} 230L${x+44} 210M${x+16} 270L${x+66} 230`,'#fff',3)+R(x+(x<500?80:4),300,6,60,'#8a9aa8');
return`${R(370,150,260,320,'#d8dce2','#6a7078',5)}${R(400,190,200,280,'#7a8490')}${L('M420 190V470M580 190V470',orange,10)}${L('M420 260H580M420 340H580M420 420H580','#2a5aa8',8)}${[440,500,540].map(x=>R(x,226,34,34,'#c8945a')+R(x-10,306,30,34,'#c8945a')).join('')}${R(430,118,140,30,gruen,'#1a5a2a',3)}${X(500,140,'LAGER','20','#fff')}
   <g id="sms1" class="tb">${gl(410)}</g>
   <g id="sms2" class="tb">${gl(500)}</g>
   <g class="tb pl">${sPl(n,370)}</g>`;
}
function tuerRoll(n){
let b='';for(let k=0;k<14;k++)b+=`M410 ${206+k*20}H590`;
let w='';for(let k=0;k<8;k++)w+=R(372,140+k*40,24,20,'#1a1a1a')+R(604,140+k*40,24,20,'#1a1a1a');
return`${R(370,130,260,340,gelb,'#3a3c44',5)}${w}${R(410,170,180,300,'#f0906a')}${R(410,170,180,80,'#7a5aa0')}${C(540,300,24,'#ffe0a0')}${R(410,380,180,90,'#5a5a60')}${R(420,320,110,70,'#f4f4f0','#3a5a3a',3)}${R(530,340,40,50,'#f4f4f0','#3a5a3a',3)}${R(400,150,200,24,'#5a5c64')}
   <g id="smr" class="tb" style="transform-origin:500px 172px">${R(410,172,180,298,'#a8b0bc','#4a5260',4)}${L(b,'#7a8290',4)}${R(470,440,60,12,'#4a5260')}</g>
   <g class="tb pl">${sPl(n,320)}</g>`;
}
function tuerKlappe(n){
const fl=x=>R(x,180,120,250,'#f4f4f0','#3a5a3a',4)+R(x,300,120,20,'#3a9a5a')+L(`M${x+(x<500?108:12)} 260V360`,'#5a5e68',6);
return`${C(500,330,200,'url(#licht)')}${R(360,160,280,280,'#e8ece8','#2a4a2a',5)}${R(380,180,240,250,'#5a4a3a')}${R(390,330,100,90,'#3a9a5a','#1a4a2a',3)}${R(500,330,110,90,holz,dk,3)}${[410,440,470].map(x=>apf(x,324,12,rot)).join('')}${[520,550,580].map(x=>E(x,322,14,9,braun)).join('')}${R(400,250,90,70,'#c8945a','#6a4a20',3)}${R(510,260,90,60,'#c8945a','#6a4a20',3)}${R(350,430,300,16,'#5a5e68')}${R(352,400,12,22,'#e83a2a')}${R(636,400,12,22,'#e83a2a')}${C(410,456,24,'#2a2a30','#111',3)}${C(590,456,24,'#2a2a30','#111',3)}${C(410,456,9,chrom)}${C(590,456,9,chrom)}
   <g id="smk1" class="tb" style="transform-origin:380px 300px">${fl(380)}</g>
   <g id="smk2" class="tb" style="transform-origin:620px 300px">${fl(500)}</g>
   <g class="tb pl">${sPl(n,240)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'plane';
const arten={plane:[tuerPlane,'Planenvorhang am Marktstand mit Zahlenschloss'],backstube:[tuerBack,'Tür der Backstube mit Zahlenschloss'],glastuer:[tuerGlas,'Glas-Schiebetür zum Lager mit Zahlenschloss'],rolltor:[tuerRoll,'Rolltor zum Hof mit Zahlenschloss'],ladeklappe:[tuerKlappe,'Ladeklappe des Lieferwagens mit Zahlenschloss']};
const a=arten[art]||arten.plane;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const mensch=(x,y,h,k,hut)=>`${L(`M${x-7} ${y}V${y-30}M${x+7} ${y}V${y-30}`,'#3a3a5a',9)}${R(x-15,y-70,30,42,k)}${C(x,y-82,12,h)}${hut}<g class="smwk" style="transform-origin:${x+13}px ${y-64}px">${L(`M${x+13} ${y-64}L${x+28} ${y-100}`,k,8)}</g>${L(`M${x-13} ${y-64}L${x-20} ${y-34}`,k,8)}`;
SZENARIEN.supermarkt={
name:"Supermarkt und Markt",
symbole:["smapfel","smkorb","smbrot","smwaage","smmoehre"],
symbolNamen:["Apfel","Korb","Brot","Waage","Möhre"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect x="14" y="30" width="92" height="50" fill="#a8743a" stroke="#4a2a10" stroke-width="3"/><path d="M8 12H112V30H8Z" fill="#3a8a4a"/><path d="M28 12V30M48 12V30M68 12V30M88 12V30" stroke="#fff" stroke-width="10"/><circle cx="34" cy="52" r="10" fill="#d83a2a"/><circle cx="56" cy="54" r="10" fill="#8ac040"/><circle cx="78" cy="52" r="10" fill="#f28a1a"/><ellipse cx="56" cy="70" rx="30" ry="7" fill="#b8742a"/></svg>`,
texte:{
einleitung:"Willkommen auf dem Wochenmarkt! Heute helft ihr den Marktleuten und dem Team vom Supermarkt. Ihr kommt zum Obststand, in die Bäckerei, an die Kasse, ins Lager und zur Laderampe. Die Marktleiterin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, schickt am Ende den Lieferwagen auf die Reise. Schafft ihr es?",
startKnopf:"Los geht&rsquo;s",
hinweisGeber:"Die Marktleiterin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Marktleiterin schüttelt den Kopf … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Feierabend auf dem Markt!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und den Markt trotzdem noch ganz erkunden!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Alle Waren sind verteilt, und der Lieferwagen fährt los. Die Marktleute, die Bäckerin und der Bäcker und viele Kundinnen und Kunden winken euch fröhlich zu. Ihr seid jetzt echte Markt-Profis!"
},
texteDu:{
einleitung:"Willkommen auf dem Wochenmarkt! Heute hilfst du den Marktleuten und dem Team vom Supermarkt. Du kommst zum Obststand, in die Bäckerei, an die Kasse, ins Lager und zur Laderampe. Die Marktleiterin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände an jedem Ort. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, schickt am Ende den Lieferwagen auf die Reise. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Marktleiterin schüttelt den Kopf … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber gib nicht auf – du darfst weiterspielen und den Markt trotzdem noch ganz erkunden!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Alle Waren sind verteilt, und der Lieferwagen fährt los. Die Marktleute, die Bäckerin und der Bäcker und viele Kundinnen und Kunden winken dir fröhlich zu. Du bist jetzt ein echter Markt-Profi!"
},
einfach:{
name:"Supermarkt und Markt",
symbolNamen:["Apfel","Korb","Brot","Waage","Möhre"],
texte:{
einleitung:"Ihr seid auf dem Markt. Ihr seht fünf Orte: den Obst-Stand, die Bäckerei, die Kasse, das Lager und den Hof. Die Chefin vom Markt hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende fährt das Liefer-Auto los. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss an der Tür",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Liefer-Auto fährt los. Alle winken euch zu!"
},
texteDu:{
einleitung:"Du bist auf dem Markt. Du siehst fünf Orte: den Obst-Stand, die Bäckerei, die Kasse, das Lager und den Hof. Die Chefin vom Markt hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende fährt das Liefer-Auto los. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Liefer-Auto fährt los. Alle winken dir zu!"
},
raeume:[
{titel:"Der Obst-Stand",intro:"Die Sonne scheint. Auf dem Markt gibt es Obst und Gemüse. Der Stand hat einen Vorhang. Findet die Zahlen!",introDu:"Die Sonne scheint. Auf dem Markt gibt es Obst und Gemüse. Der Stand hat einen Vorhang. Finde die Zahlen!",
objekte:[{name:"Preis-Tafel",fund:"An der Tafel klebt:"},{name:"Markt-Uhr",fund:"An der Uhr klebt:"},{name:"Apfel-Kisten",fund:"In der Kiste liegt:"},{name:"Markt-Waage",fund:"Auf der Waage liegt:"},{name:"Kartoffel-Säcke",fund:"Im Sack liegt:"}],
infoObjekte:[{name:"Obst-Kalender",fund:"Am Kalender klebt:"},{name:"Hand-Wagen",fund:"Im Wagen liegt:"},{name:"Kräuter-Töpfe",fund:"Bei den Kräutern liegt:"}]},
{titel:"Die Bäckerei",intro:"Hier riecht es nach Brot. Der Ofen ist warm. Die Tür zur Back-Stube ist zu.",
objekte:[{name:"Brot-Regal",fund:"Im Regal liegt:"},{name:"Rezept-Zettel",fund:"Am Zettel klebt:"},{name:"Mehl-Säcke",fund:"Am Sack klebt:"},{name:"Knet-Maschine",fund:"An der Maschine klebt:"},{name:"Brot-Theke",fund:"Auf der Theke liegt:"}],
infoObjekte:[{name:"Getreide-Bild",fund:"Am Bild klebt:"},{name:"Brötchen-Korb",fund:"Im Korb liegt:"},{name:"Blech-Wagen",fund:"Auf dem Blech liegt:"}]},
{titel:"Die Kasse",intro:"Hier bezahlen die Leute. Die Lampen sind hell. Die Glas-Tür zum Lager ist zu.",
objekte:[{name:"Angebots-Schild",fund:"Am Schild klebt:"},{name:"Dosen-Regal",fund:"Im Regal liegt:"},{name:"Einkaufs-Wagen",fund:"Im Wagen liegt:"},{name:"Kassen-Band",fund:"Auf dem Band liegt:"},{name:"Obst-Waage",fund:"An der Waage klebt:"}],
infoObjekte:[{name:"Essens-Kreis",fund:"Am Bild klebt:"},{name:"Korb-Stapel",fund:"Im Korb liegt:"},{name:"Wasser-Kisten",fund:"In der Kiste liegt:"}]},
{titel:"Das Lager",intro:"Hier stehen hohe Regale. Im Kühl-Raum ist es kalt. Das große Tor ist zu.",
objekte:[{name:"Lager-Liste",fund:"An der Liste klebt:"},{name:"Thermo-Meter",fund:"Am Thermometer klebt:"},{name:"Hub-Wagen",fund:"Auf dem Wagen liegt:"},{name:"Karton-Turm",fund:"Im Karton liegt:"},{name:"Bananen-Kisten",fund:"In der Kiste liegt:"}],
infoObjekte:[{name:"Welt-Karte",fund:"An der Karte klebt:"},{name:"Milch-Wagen",fund:"Im Wagen liegt:"},{name:"Sack-Karre",fund:"Auf der Karre liegt:"}]},
{titel:"Der Hof",intro:"Es ist Abend. Das Liefer-Auto wartet. Öffnet die Klappe hinten am Auto!",introDu:"Es ist Abend. Das Liefer-Auto wartet. Öffne die Klappe hinten am Auto!",
objekte:[{name:"Liefer-Plan",fund:"Am Plan klebt:"},{name:"Hof-Lampe",fund:"An der Lampe klebt:"},{name:"Gitter-Wagen",fund:"Im Wagen liegt:"},{name:"Paket-Waage",fund:"Auf der Waage liegt:"},{name:"Hoch-Beet",fund:"Im Beet liegt:"}],
infoObjekte:[{name:"Berufe-Tafel",fund:"An der Tafel klebt:"},{name:"Grüne Kisten",fund:"In der Kiste liegt:"},{name:"Lasten-Rad",fund:"Im Rad-Korb liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Der Obststand auf dem Wochenmarkt",
intro:"Die Sonne scheint auf den Wochenmarkt. Unter bunten Markisen leuchten Äpfel, Kürbisse und frische Kräuter. Die Marktfrauen und Marktmänner wiegen das Obst ab. Hinten am Stand hängt ein Planenvorhang mit Zahlenschloss. Findet die Ziffern, um ihn zu öffnen!",
introDu:"Die Sonne scheint auf den Wochenmarkt. Unter bunten Markisen leuchten Äpfel, Kürbisse und frische Kräuter. Die Marktfrauen und Marktmänner wiegen das Obst ab. Hinten am Stand hängt ein Planenvorhang mit Zahlenschloss. Finde die Ziffern, um ihn zu öffnen!",
tuerX:1250,tuerArt:"plane",
hintergrund:()=>`${defs('#a8a49c','#7a766e','#fff4c0')}<linearGradient id="smH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa8e8"/><stop offset="1" stop-color="#d8f0fc"/></linearGradient>${R(0,0,1600,470,'url(#smH)')}${C(1480,70,40,'#fff6b0')}${C(1480,70,170,'url(#licht)')}${[[260,60],[860,90]].map(([x,y])=>E(x,y,70,20,'#fff')+E(x-30,y-12,34,18,'#fff')+E(x+24,y-14,36,22,'#fff')).join('')}${hausreihe(380)}${[[40,'#d83a2a'],[560,'#2a6ab0'],[1420,'#f28a1a']].map(([x,c])=>R(x+10,320,140,120,'#c89060',dk,3)+markise(x,290,160,c,'#fff')+[...Array(5)].map((_,k)=>apf(x+30+k*26,330,10,['#d83a2a','#8ac040',gelb,orange,'#a8c870'][(k+x)%5])).join('')).join('')}${[300,900].map(x=>L(`M${x} 250V440`,'#5a5a62',5)+P(`M${x-40} 250Q${x} 200 ${x+40} 250`,'#e8e0c0')).join('')}${boden(0)}`,
objekte:[
{name:"Preistafel",x:250,y:220,wand:true,by:-80,zeichne:preistafel,fund:"An der Preistafel klebt:"},
{name:"Marktuhr",x:650,y:200,wand:true,by:-70,zeichne:marktuhr,fund:"An der Marktuhr klebt:"},
{name:"Apfelkisten",x:150,boden:700,fuss:4,by:-165,zeichne:apfelkiste,fund:"In der Apfelkiste liegt:"},
{name:"Marktwaage",x:450,boden:650,fuss:4,by:-175,zeichne:marktwaage,fund:"Auf der Marktwaage liegt:"},
{name:"Kartoffelsäcke",x:850,boden:720,fuss:4,by:-140,zeichne:kartoffelsack,fund:"Im Kartoffelsack steckt:"}
],
infoObjekte:[{name:"Obst-Jahreskalender",x:1000,y:240,wand:true,by:-82,zeichne:jahresplakat,fund:"Am Obst-Jahreskalender klebt:"},{name:"Bollerwagen mit Kürbissen",x:1050,boden:600,fuss:4,by:-150,zeichne:bollerwagen,fund:"Im Bollerwagen liegt:"},{name:"Kräutertöpfe",x:1450,boden:740,fuss:4,by:-105,zeichne:kraeutertopf,fund:"Zwischen den Kräutertöpfen liegt:"}]},
{titel:"Die Bäckerei",
intro:"In der Bäckerei ist es warm, und es duftet nach frischem Brot. Im Steinofen glüht das Feuer. Die Bäckerin und der Bäcker sind schon seit dem frühen Morgen wach. Die Tür zur Backstube ist noch verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"In der Bäckerei ist es warm, und es duftet nach frischem Brot. Im Steinofen glüht das Feuer. Die Bäckerin und der Bäcker sind schon seit dem frühen Morgen wach. Die Tür zur Backstube ist noch verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:450,tuerArt:"backstube",
hintergrund:()=>`${defs('#c8704a','#8a4a2a','#ffc070')}${R(0,0,1600,470,'#f4d8a8')}${R(0,300,1600,170,'#e8c090')}${[...Array(40)].map((_,k)=>R((k%20)*80,300+Math.floor(k/20)*85,80,85,'none','#d0a070',2)).join('')}${R(0,0,1600,30,'#c89060')}${[150,700,1100,1500].map(x=>L(`M${x} 30V90`,gr,3)+P(`M${x-30} 110L${x-14} 90H${x+14}L${x+30} 110Z`,'#5a3a20')+C(x,130,130,'url(#licht)')).join('')}${R(90,120,130,160,'#ffe8b0','#8a5a30',6)}${L('M155 120V280M90 200H220','#8a5a30',5)}${P('M930 440V230Q1030 140 1130 230V440Z','#a8988a','#5a4a3a',5)}${P('M970 440V270Q1030 210 1090 270V440Z','#2a1a10')}${C(1030,400,90,'url(#licht)')}${P('M985 440Q1000 380 1020 420Q1030 360 1045 420Q1060 380 1075 440Z',orange)}${P('M1005 440Q1015 410 1030 430Q1045 400 1055 440Z',gelb)}${boden(1)}`,
objekte:[
{name:"Brotregal",x:800,y:230,wand:true,by:-80,zeichne:brotregal,fund:"Im Brotregal liegt:"},
{name:"Rezeptzettel",x:1250,y:220,wand:true,by:-90,zeichne:rezepttafel,fund:"Am Rezeptzettel klebt:"},
{name:"Mehlsäcke",x:150,boden:740,fuss:4,by:-155,zeichne:mehlsaecke,fund:"Am Mehlsack klebt:"},
{name:"Knetmaschine",x:700,boden:680,fuss:4,by:-185,zeichne:teigmaschine,fund:"An der Knetmaschine klebt:"},
{name:"Brottheke",x:1000,boden:560,fuss:4,by:-165,zeichne:brottheke,fund:"In der Brottheke liegt:"}
],
infoObjekte:[{name:"Getreide-Plakat",x:1480,y:240,wand:true,by:-80,zeichne:getreideplakat,fund:"Am Getreide-Plakat klebt:"},{name:"Brötchenkorb",x:1350,boden:700,fuss:4,by:-100,zeichne:broetchenkorb,fund:"Im Brötchenkorb liegt:"},{name:"Backblechwagen",x:1500,boden:600,fuss:4,by:-205,zeichne:blechwagen,fund:"Auf dem Backblech liegt:"}]},
{titel:"Die Supermarkt-Kasse",
intro:"Im Supermarkt summen die hellen Leuchtröhren. Kundinnen und Kunden legen ihre Einkäufe auf das Kassenband. In den Regalen stehen Nudeln, Dosen und Gläser. Die Glas-Schiebetür zum Lager ist noch verschlossen. Findet die Ziffern, um sie zu öffnen!",
introDu:"Im Supermarkt summen die hellen Leuchtröhren. Kundinnen und Kunden legen ihre Einkäufe auf das Kassenband. In den Regalen stehen Nudeln, Dosen und Gläser. Die Glas-Schiebetür zum Lager ist noch verschlossen. Finde die Ziffern, um sie zu öffnen!",
tuerX:800,tuerArt:"glastuer",
hintergrund:()=>`${defs('#e0e4e8','#a8b0b8','#eaf8ff')}${R(0,0,1600,470,'#eef2f4')}${R(0,0,1600,40,'#d8dee4')}${[150,550,1050,1450].map(x=>R(x-90,48,180,10,'#fff','#b8c0c8',2)+C(x,60,150,'url(#licht)')).join('')}${R(0,90,1600,36,'#3a9a5a')}${[[200,'OBST'],[560,'GEMÜSE'],[1060,'BROT'],[1400,'MILCH']].map(([x,t])=>X(x,116,t,'24','#fff')).join('')}${[0,1000].map(x0=>R(x0+20,280,x0?580:560,180,'#d8dce2','#8a9098',3)+[320,380,440].map(y=>R(x0+20,y,x0?580:560,6,'#8a9098')+[...Array(13)].map((_,k)=>R(x0+34+k*42,y-34,30,34,['#e84a3a','#3a8ae0',gelb,gruen,'#f0f0f0',orange][(k+y/20)%6])).join('')).join('')).join('')}${R(0,450,1600,20,'#c8d0d8')}${boden(2)}`,
objekte:[
{name:"Angebotsschild",x:250,y:200,wand:true,by:-110,zeichne:angebot,fund:"Am Angebotsschild klebt:"},
{name:"Konservenregal",x:1150,y:230,wand:true,by:-80,zeichne:konservenregal,fund:"Im Konservenregal steht:"},
{name:"Einkaufswagen",x:150,boden:700,fuss:4,by:-185,zeichne:einkaufswagen,fund:"Im Einkaufswagen liegt:"},
{name:"Kassenband",x:450,boden:650,fuss:4,by:-175,zeichne:kassenband,fund:"Auf dem Kassenband liegt:"},
{name:"Obstwaage zum Selbstwiegen",x:1100,boden:720,fuss:4,by:-190,zeichne:obstwaage,fund:"An der Obstwaage klebt:"}
],
infoObjekte:[{name:"Ernährungskreis",x:1480,y:240,wand:true,by:-95,zeichne:ernaehrungskreis,fund:"Am Ernährungskreis klebt:"},{name:"Einkaufskorb-Stapel",x:1300,boden:600,fuss:4,by:-150,zeichne:korbstapel,fund:"Im obersten Einkaufskorb liegt:"},{name:"Wasserkisten",x:600,boden:740,fuss:4,by:-170,zeichne:wasserkisten,fund:"In der Wasserkiste liegt:"}]},
{titel:"Das Lager",
intro:"Im Lager stehen Hochregale bis unter die Decke. Überall warten Kartons und Paletten. Aus dem Kühlraum kommt eisige Luft, an seiner Tür glitzert Frost. Das Rolltor zum Hof ist noch unten. Findet die Ziffern, um es hochzufahren!",
introDu:"Im Lager stehen Hochregale bis unter die Decke. Überall warten Kartons und Paletten. Aus dem Kühlraum kommt eisige Luft, an seiner Tür glitzert Frost. Das Rolltor zum Hof ist noch unten. Finde die Ziffern, um es hochzufahren!",
tuerX:1300,tuerArt:"rolltor",
hintergrund:()=>`${defs('#9aa0a8','#6a7078','#e8f0ff')}${R(0,0,1600,470,'#8a94a0')}${[...Array(10)].map((_,k)=>L(`M0 ${k*46+20}H1600`,'rgba(40,50,60,.15)',2)).join('')}${[300,800,1300].map(x=>R(x-60,10,120,8,'#fff')+C(x,30,150,'url(#licht)')).join('')}${R(0,60,270,410,'#d8eefa','#5a8ab0',5)}${R(40,110,190,360,'#eaf6fe','#7aaad0',4)}${R(190,260,14,60,'#5a8ab0')}${[...Array(24)].map((_,k)=>C(20+(k*53)%240,80+(k*71)%380,3+k%3,'#fff')).join('')}${L('M10 64Q60 90 100 64T200 64T270 70','#fff',8)}${[420,760].map(x=>L(`M${x} 40V470M${x+260} 40V470`,orange,12)+[120,220,320,420].map(y=>L(`M${x} ${y}H${x+260}`,'#2a5aa8',9)+[0,1,2].map(k=>R(x+20+k*80,y-60,64,58,'#c8945a','#6a4a20',2)).join('')).join('')).join('')}${boden(3)}`,
objekte:[
{name:"Lagerliste",x:300,y:230,wand:true,by:-100,zeichne:lagerliste,fund:"An der Lagerliste klebt:"},
{name:"Kühlraum-Thermometer",x:700,y:220,wand:true,by:-105,zeichne:thermometer,fund:"Am Kühlraum-Thermometer klebt:"},
{name:"Hubwagen mit Palette",x:200,boden:700,fuss:4,by:-175,zeichne:hubwagen,fund:"Auf der Palette liegt:"},
{name:"Kartonturm",x:550,boden:640,fuss:4,by:-210,zeichne:kartonturm,fund:"Im obersten Karton liegt:"},
{name:"Bananenkisten",x:900,boden:720,fuss:4,by:-150,zeichne:bananenkisten,fund:"In der Bananenkiste liegt:"}
],
infoObjekte:[{name:"Herkunftskarte",x:1050,y:240,wand:true,by:-82,zeichne:herkunftskarte,fund:"An der Herkunftskarte klebt:"},{name:"Rollwagen mit Milch",x:1050,boden:600,fuss:4,by:-195,zeichne:milchwagen,fund:"Im Milch-Rollwagen liegt:"},{name:"Sackkarre",x:1500,boden:740,fuss:4,by:-195,zeichne:sackkarre,fund:"Auf der Sackkarre liegt:"}]},
{titel:"Laderampe und Hof",
intro:"Draußen am Hof wird es Abend. Der Himmel färbt sich orange, und die Hoflaterne geht an. An der Laderampe wartet der Lieferwagen. Seine Ladeklappe hat das letzte Zahlenschloss. Findet die Ziffern, damit die Waren verteilt werden können!",
introDu:"Draußen am Hof wird es Abend. Der Himmel färbt sich orange, und die Hoflaterne geht an. An der Laderampe wartet der Lieferwagen. Seine Ladeklappe hat das letzte Zahlenschloss. Finde die Ziffern, damit die Waren verteilt werden können!",
tuerX:600,tuerArt:"ladeklappe",
hintergrund:()=>`${defs('#6a6a70','#3a3a42','#ffd090')}<linearGradient id="smA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a8a"/><stop offset=".6" stop-color="#e8806a"/><stop offset="1" stop-color="#ffd080"/></linearGradient>${R(0,0,1600,470,'url(#smA)')}${[[140,40],[420,60],[1300,36],[1520,70]].map(([x,y])=>C(x,y,2.5,'#fff')).join('')}${C(820,360,70,'#ffe0a0')}${C(820,360,260,'url(#licht)')}${[...Array(16)].map((_,k)=>{const x=k*100,h=60+(k*37)%90;return R(x,440-h,90,h,'#5a4a7a')+R(x+20,440-h+20,14,14,'#ffe08a')+R(x+54,440-h+20,14,14,(k%2)?'#ffe08a':'#3a2e5a');}).join('')}${R(1100,60,500,410,'#b0583a','#5a2a1a',4)}${[...Array(9)].map((_,k)=>L(`M1100 ${90+k*42}H1600`,'rgba(255,230,210,.3)',2)).join('')}${R(1100,380,500,90,'#8a8680','#4a4640',3)}${R(1100,372,500,12,'#f2c14e')}${boden(4)}`,
objekte:[
{name:"Lieferplan",x:200,y:220,wand:true,by:-80,zeichne:lieferplan,fund:"Am Lieferplan klebt:"},
{name:"Hoflaterne",x:1000,y:200,wand:true,by:-75,zeichne:hoflaterne,fund:"An der Hoflaterne klebt:"},
{name:"Rollcontainer",x:300,boden:700,fuss:4,by:-215,zeichne:rollcontainer,fund:"Im Rollcontainer liegt:"},
{name:"Paketwaage",x:950,boden:640,fuss:4,by:-185,zeichne:paketwaage,fund:"Auf der Paketwaage liegt:"},
{name:"Hochbeet",x:1250,boden:700,fuss:4,by:-150,zeichne:hochbeet,fund:"Im Hochbeet liegt:"}
],
infoObjekte:[{name:"Tafel der Berufe",x:1350,y:240,wand:true,by:-82,zeichne:berufetafel,fund:"An der Tafel der Berufe klebt:"},{name:"Mehrwegkisten",x:1450,boden:600,fuss:4,by:-180,zeichne:mehrwegkisten,fund:"In der obersten Mehrwegkiste liegt:"},{name:"Lastenrad",x:800,boden:740,fuss:4,by:-155,zeichne:lastenrad,fund:"In der Kiste vom Lastenrad liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs><linearGradient id="smE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a8a"/><stop offset=".55" stop-color="#f0806a"/><stop offset="1" stop-color="#ffd870"/></linearGradient><radialGradient id="smS"><stop offset="0" stop-color="#fff0c0" stop-opacity=".8"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes smf{from{transform:translateX(0)}to{transform:translateX(440px)}}@keyframes smw{50%{transform:rotate(-30deg)}}.smfz{animation:smf 5s ease-in both}.smwk{animation:smw .8s ease-in-out infinite}</style>
   <rect width="1000" height="600" fill="url(#smE)"/>${[[90,50],[260,90],[760,60],[920,110]].map(([x,y])=>C(x,y,3,'#fff6c8')).join('')}${C(820,300,200,'url(#smS)')}${C(820,300,56,'#fff0a0')}
   ${[...Array(10)].map((_,k)=>{const x=k*100,h=50+(k*37)%80;return R(x,420-h,90,h,'#5a4a7a')+R(x+30,440-h,14,14,'#ffe08a');}).join('')}${R(0,420,1000,180,'#4a4a52')}${R(0,420,1000,20,'#8a8680')}${L('M0 520H120M200 520H320M400 520H520M600 520H720M800 520H920','#fff',6)}
   ${R(30,330,170,110,'#c89060',dk,3)}${markise(20,290,200,'#3a8a4a','#fff')}${[...Array(5)].map((_,k)=>apf(60+k*28,326,11,['#d83a2a','#8ac040',orange,gelb,'#d83a2a'][k])).join('')}
   <g class="smfz">${R(250,370,190,120,'#f4f4f0','#2a4a2a',4)}${R(250,420,190,18,'#3a9a5a')}${P('M440 490V390H490L526 440V490Z','#f4f4f0','#2a4a2a',4)}${P('M450 400H486L512 436H450Z','#9ad0f0')}${U('smkorb',320,380,40,'#3a9a5a')}${C(300,494,20,'#2a2a30')}${C(470,494,20,'#2a2a30')}${C(300,494,8,chrom)}${C(470,494,8,chrom)}${C(522,466,7,'#fff6b0')}</g>
   ${mensch(130,570,'#f0c8a0','#3a8a4a',P('M114 484Q130 466 146 484Z','#3a7a3a'))}${mensch(240,585,'#a8704a','#fff',E(240,487,18,9,'#fff','#aaa',2)+R(227,489,26,8,'#fff'))}${mensch(350,570,'#e8b890',rot,'')}${mensch(460,585,'#8a5a3a',gelb,R(445,489,30,8,'#2a5a9a')+R(455,493,24,4,'#2a5a9a'))}
   ${U('smapfel',600,150,30,'#fff6c0')}${U('smbrot',380,110,26,'#fff6c0')}${U('smmoehre',880,140,34,'#fff6c0')}`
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
   SUPERMARKT UND MARKT in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei supermarkt-raum<n>.js, die sich in RAEUME3D.supermarkt[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.supermarkt = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Blumeneimer','Zwischen den Blumeneimern liegt:','Blumen-Eimer','Bei den Blumen liegt:'],['Eierstand','Am Eierstand klebt:','Eier-Stand','Am Eier-Stand klebt:']],
  [['Steinofen','Am Steinofen klebt:','Back-Ofen','Am Back-Ofen klebt:'],['Gewürzregal','Im Gewürzregal liegt:','Gewürz-Regal','Im Regal liegt:']],
  [['Pfandautomat','Am Pfandautomaten klebt:','Pfand-Automat','Am Automaten klebt:'],['Kühlregal','Im Kühlregal liegt:','Kühl-Regal','Im Kühl-Regal liegt:']],
  [['Packtisch','Auf dem Packtisch liegt:','Pack-Tisch','Auf dem Tisch liegt:'],['Gabelstapler','Am Gabelstapler klebt:','Gabel-Stapler','Am Stapler klebt:']],
  [['Wertstofftonnen','An den Wertstofftonnen klebt:','Müll-Tonnen','An den Tonnen klebt:'],['Regentonne','An der Regentonne klebt:','Regen-Tonne','An der Tonne klebt:']]
];
const SZ3=SZENARIEN.supermarkt;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const SM = (function(){
const HOLZ=0xa8743a, HOLZ2=0x7a5028, HOLZ3=0x4a2a10, HELLHOLZ=0xd8aa70, LAUB=0x4f9a38, LAUB2=0x72b844, LAUB3=0x367830, TANNE=0x2f6a3a, TANNE2=0x3f8248, RINDE=0x6e4a2a, STEIN=0xa8a296, STEIN2=0x7e786c, MOOS=0x6a9a34, MOOS2=0x8cba48,
  ROT=0xd83a2a, GRUEN=0x3a9a4a, DUNKELGRUEN=0x1f5a30, BLAU=0x3a7ad0, GELB=0xf2c14e, ORANGE=0xf28a1a, BRAUN=0xb8742a, BROT=0xd8a050, PAPPE=0xc8945a, CREME=0xf4ecd6, WEISS=0xfaf8f2, SCHWARZ=0x1c1814, GOLD=0xe8b830, METALL=0xc8ccd4, METALL2=0x6a7078, DUNKEL=0x3a3a40;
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
/* ---------- Markt und Supermarkt ---------- */
/* Mensch mit Arbeitskleidung. o: { gr, farbe, hose, haar, haut, rock, schuerze (Farbe), kappe (Farbe), kochmuetze (true), ruhig, winkt (true), phase }.
   Rückgabe wie mensch(): { g, rumpf, kopf, armL, armR } */
function person(k,par,x,z,dreh,o){
  o=o||{}; const f=mensch(par,x,z,dreh,{ gr:o.gr, kleid:o.farbe===undefined?BLAU:o.farbe, rock:o.rock, hose:o.hose===undefined?0x3b4a6b:o.hose, haar:o.haar, haut:o.haut });
  if(o.schuerze!==undefined){ const s=gruppe(f.rumpf,0,0,0), m=new THREE.Mesh(new THREE.CylinderGeometry(.325,o.rock?.47:.37,.8,12,1,true,-.7,1.4),mat(o.schuerze,{side:THREE.DoubleSide})); m.position.set(0,.85,0); s.add(m); [-1,1].forEach(v=>strich(s,[v*.14,1.2,.27],[v*.09,1.52,.19],.025,o.schuerze)); verschmelze(s); }
  if(o.kappe!==undefined||o.kochmuetze){ const h=gruppe(f.kopf,0,0,0);
    if(o.kochmuetze){ walze(h,.23,.26,WEISS,0,.34,0); ball(h,.3,WEISS,0,.52,0,1,.62,1); }
    else { ball(h,.32,o.kappe,0,.13,-.03,1.03,.72,1.03); box(h,.3,.04,.22,o.kappe,0,.2,.32); }
    verschmelze(h); }
  if(!o.ruhig&&k){ const p=o.phase||0; k.anim.push(t=>{ f.kopf.rotation.y=Math.sin(t*.8+p)*.3; if(o.winkt){ f.armR.rotation.z=2.3+Math.sin(t*6+p)*.4; } else f.armR.rotation.x=-.35+Math.sin(t*2+p)*.25; }); }
  return f;
}
/* ein Stück Obst oder Gemüse. art: 'apfel','birne','orange','zitrone','tomate','kartoffel','moehre','kuerbis','salat','banane','brot','broetchen' */
function frucht(par,art,x,y,z,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1);
  if(art==='apfel'){ ball(g,.15,zufall()>.4?ROT:0x8ac040,0,0,0,1,.92,1); walze(g,.015,.1,HOLZ3,0,.17,0); }
  else if(art==='birne'){ ball(g,.14,0xc8d040,0,-.01,0); ball(g,.09,0xc8d040,0,.13,0); walze(g,.015,.08,HOLZ3,0,.24,0); }
  else if(art==='orange') ball(g,.15,ORANGE,0,0,0);
  else if(art==='zitrone') ball(g,.12,0xf8e030,0,0,0,1.35,.95,.95);
  else if(art==='tomate'){ ball(g,.13,ROT,0,0,0,1,.85,1); ball(g,.05,LAUB3,0,.11,0,1.3,.3,1.3); }
  else if(art==='kartoffel') ball(g,.13,0xd0a868,0,0,0,1.35,.85,1);
  else if(art==='moehre'){ const m=kegel(g,.075,.5,ORANGE,0,0,0); m.rotation.z=Math.PI/2; [-1,0,1].forEach(v=>strich(g,[-.24,0,0],[-.42,.07,v*.07],.016,LAUB)); }
  else if(art==='kuerbis'){ [-1,0,1].forEach(v=>ball(g,.24,v?0xe87818:ORANGE,v*.12,0,0,.78,.9,1)); walze(g,.03,.14,LAUB3,0,.24,0); }
  else if(art==='salat'){ ball(g,.17,0x9ad050,0,0,0,1,.75,1); ball(g,.1,0xc0e870,0,.08,0); }
  else if(art==='banane'){ [[-.14,.02,.5],[0,-.03,0],[.14,.02,-.5]].forEach(p=>{ ball(g,.065,0xf8d830,p[0],p[1],0,1.6,.8,.8).rotation.z=-p[2]; }); ball(g,.03,HOLZ3,-.24,.08,0); }
  else if(art==='brot'){ ball(g,.2,BRAUN,0,0,0,1.5,.75,.95); [-.12,0,.12].forEach(v=>{ box(g,.035,.03,.24,0xf0d090,v,.135,0).rotation.y=.4; }); }
  else { ball(g,.13,BROT,0,0,0,1.15,.75,1); box(g,.18,.025,.03,0xf4dca0,0,.09,0); }
  return g;
}
/* flache Holzkiste (Boden bei y), darin n Früchte. o: { b, t, h, art, n, holz, schraeg (Neigung nach vorn, Bogenmaß) } */
function obstkiste(par,x,y,z,o){
  o=o||{}; const b=o.b||1.2, t=o.t||.8, h=o.h||.35, c=o.holz===undefined?HOLZ:o.holz, g=gruppe(par,x,y,z); g.rotation.x=o.schraeg||0;
  box(g,b,.07,t,HOLZ2,0,.035,0); [-1,1].forEach(v=>{ box(g,b,h,.07,c,0,h/2,v*(t/2-.035)); box(g,.07,h,t,c,v*(b/2-.035),h/2,0); });
  const art=o.art||'apfel', n=o.n===undefined?12:o.n, sp=Math.max(1,Math.round(Math.sqrt(n*b/t))), ze=Math.ceil(n/sp);
  for(let i=0;i<n;i++){ const f=frucht(g,art,-b/2+(i%sp+.5)*b/sp+(zufall()-.5)*.05,h+.01+zufall()*.05,-t/2+(Math.floor(i/sp)+.5)*t/ze+(zufall()-.5)*.05,1); f.rotation.y=zufall()*3; }
  return g;
}
/* gestreifte Markise: Hinterkante bei (x,y,z), fällt um tief nach vorn ab. Rückgabe Gruppe (zum Flattern: userData.lebendig vorher setzen) */
function markise(par,x,y,z,breite,tief,f1,f2){
  const g=gruppe(par,x,y,z), n=Math.max(3,Math.round(breite/.6)), w=breite/n, a=.34, c1=f1===undefined?ROT:f1, c2=f2===undefined?WEISS:f2;
  for(let i=0;i<n;i++){ const px=-breite/2+(i+.5)*w, c=i%2?c2:c1, d=box(g,w,.07,tief,c,px,-Math.sin(a)*tief/2,Math.cos(a)*tief/2); d.rotation.x=a;
    const bogen=walze(g,w/2,.05,c,px,-Math.sin(a)*tief-.02,Math.cos(a)*tief); bogen.rotation.x=Math.PI/2; bogen.scale.set(w/2,.05,.22); }
  return g;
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
/* Holzpalette, Boden bei y=0 */
function palette(par,x,z,b,t,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; [-1,0,1].forEach(v=>box(g,b,.1,.2,HOLZ2,0,.05,v*(t/2-.1))); for(let i=0;i<5;i++) box(g,b/6,.07,t,HELLHOLZ,-b/2+b/12+i*(b-b/6)/4,.135,0); return g;
}
/* Einkaufswagen, Räder auf dem Boden, Griff bei -x. o: { gr, voll (true: mit Waren) } */
function wagen(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1);
  [-1,1].forEach(v=>{ [-.45,.45].forEach(px=>{ walze(g,.1,.08,SCHWARZ,px,.1,v*.32).rotation.x=Math.PI/2; });
    strich(g,[-.45,.18,v*.32],[.5,.2,v*.32],.025,METALL); strich(g,[-.45,.18,v*.32],[-.62,1.15,v*.38],.025,METALL);
    [0,1,2].forEach(i=>{ const y=.55+i*.22; strich(g,[-.5+i*-.04,y,v*(.34+i*.02)],[.52+i*.08,y,v*(.28+i*.03)],.018,METALL); });
    for(let i=0;i<6;i++){ const u=i/5; strich(g,[-.5+u*1.0,.55,v*(.34-u*.06)],[-.58+u*1.26,.99,v*(.38-u*.04)],.012,METALL); } });
  [0,1,2].forEach(i=>{ const y=.55+i*.22; strich(g,[.52+i*.08,y,-(.28+i*.03)],[.52+i*.08,y,.28+i*.03],.018,METALL); });
  box(g,.98,.03,.62,METALL2,0,.53,0); strich(g,[-.66,1.18,-.42],[-.66,1.18,.42],.045,ROT);
  if(o.voll!==false){ karton(g,-.22,.55,0,.4,.48,.36,.3); frucht(g,'brot',.2,.68,.08,.9); frucht(g,'apfel',.3,.65,-.18,1); walze(g,.09,.45,BLAU,.12,.78,-.12); }
  return g;
}
/* Lieferwagen, Räder auf dem Boden, Führerhaus bei +x, Hecktüren bei -x (Länge etwa 5.4, Breite 2.4, Höhe 2.7). o: { gr, offen (0..1) }.
   Rückgabe { g, tueren:[l,r], raeder:[...], oeffne(a) }; oeffne(0) = zu, oeffne(1) = beide Hecktüren ganz auf. Im Laderaum liegen Kisten.
   Hecktüren zeigen nach +z (zum Betrachter), wenn dreh = +Math.PI/2. Hindernis immer selbst setzen. */
function lieferwagen(par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  /* Laderaum von -2.7 bis 0.9, hinten offen */
  box(r,3.6,.14,2.4,METALL2,-.9,.7,0); box(r,3.6,.12,2.4,WEISS,-.9,2.68,0); [-1,1].forEach(v=>{ box(r,3.6,1.96,.1,WEISS,-.9,1.72,v*1.15); box(r,3.6,.34,.04,GRUEN,-.9,1.3,v*1.215); ball(r,.28,ROT,-.9,1.95,v*1.2,1,1,.15); box(r,.06,.18,.03,LAUB3,-.9,2.24,v*1.22); });
  box(r,.1,1.96,2.4,CREME,.9,1.72,0);
  karton(r,.35,.77,-.55,.8,.7,.8,.1); karton(r,.35,1.47,-.5,.6,.5,.6,-.2); karton(r,.4,.77,.5,.7,.55,.7,-.15); obstkiste(r,-.55,.77,-.7,{b:.9,t:.6,art:'apfel',n:6}); obstkiste(r,-.5,.77,.68,{b:.9,t:.6,art:'orange',n:6});
  /* Führerhaus */
  box(r,1.4,1.1,2.4,WEISS,1.65,1.2,0); box(r,1.0,.9,2.34,WEISS,1.45,2.18,0); const sch=box(r,.1,1.0,2.0,0x8ac8e8,2.04,2.14,0); sch.rotation.z=.34; box(r,.5,.12,2.36,WEISS,1.7,2.63,0);
  [-1,1].forEach(v=>{ box(r,.7,.55,.04,0x8ac8e8,1.38,2.12,v*1.19); box(r,.2,.06,.05,DUNKEL,1.15,1.5,v*1.22); box(r,.08,.3,.2,DUNKEL,2.2,1.85,v*1.34); box(r,.08,.2,.34,0xfff2a0,2.37,1.15,v*.8); box(r,.06,.2,.2,ROT,-2.72,.82,v*1.08); });
  box(r,.14,.26,2.46,DUNKEL,2.38,.72,0); box(r,.04,.3,.8,DUNKEL,2.36,1.15,0);
  verschmelze(r);
  const raeder=[]; [-1.75,1.55].forEach(px=>[-1,1].forEach(v=>{ const w=gruppe(g,px,.5,v*1.12), w2=gruppe(w,0,0,0); walze(w2,.5,.34,SCHWARZ,0,0,0).rotation.x=Math.PI/2; walze(w2,.24,.37,METALL,0,0,0).rotation.x=Math.PI/2; box(w2,.34,.07,.39,METALL2,0,0,0); verschmelze(w2); raeder.push(w); }));
  const tueren=[-1,1].map(v=>{ const t=gruppe(g,-2.72,1.72,v*1.2), t2=gruppe(t,0,0,0); box(t2,.1,1.96,1.18,WEISS,0,0,-v*.6); box(t2,.04,.34,1.18,GRUEN,-.06,-.42,-v*.6); box(t2,.04,.6,.8,0xdfe6ea,-.055,.4,-v*.6); box(t2,.06,.36,.08,DUNKEL,-.08,-.05,-v*1.05); verschmelze(t2); return t; });
  const oeffne=a=>{ tueren[0].rotation.y=-a*1.9; tueren[1].rotation.y=a*1.9; }; oeffne(o.offen||0);
  return { g, tueren, raeder, oeffne };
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
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, GELB, ORANGE, BRAUN, BROT, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person,
  frucht, obstkiste, markise, regal, warenreihe, karton, palette, wagen, lieferwagen, haus, lampe, topfblume };
})();

/* Raum 1: Der Obststand auf dem Wochenmarkt. Sonniger Marktplatz mit Pflaster, bunten Ständen, Brunnen, Bäumen und
   einer Häuserreihe als Horizont; Marktleute, Kundschaft, Spatzen und flatternde Markisen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: der grün-weiß gestreifte Planenvorhang an der Rückseite eines Standes, dahinter der Weg zur Bäckerei. */
RAEUME3D.supermarkt[0] = (function(){
const B=36, T=27;
const EX=10, ZV=-10.9;          /* Mitte und Linie des Planenvorhangs */
const HIMMEL=0xbfe4fa;
const JUTE=0xd2ac70, JUTE2=0x9a7440, TON=0xc8683a, TON2=0x9a4a26, EIWEISS=0xfffcf2, EIBRAUN=0xd89a62, STROH=0xe8c860, ZINK=0xaab4c0;
const KUERZEL=()=>new THREE.SphereGeometry(1,10,7);
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });

/* ---------- Boden, Licht, Weg zur Bäckerei ---------- */
function boden(k,D){
  const sc=SM.freiluft(k,{ boden:false, himmelLicht:0xf2f8ff, grund:0x7a6a54, staerke:.74, sonne:0xffeec4, sonneStaerke:.52 });
  sc.fog=new THREE.Fog(HIMMEL,48,115);
  const t=SM.pflasterBild([178,164,146],'#7a6a58'); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(240/6,240/6);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m);
  /* heller Plattenweg hinter dem Vorhang bis zur Bäckerei */
  const w=SM.fliesenBild([232,206,160],'#a88a5c',4); w.wrapS=w.wrapT=THREE.RepeatWrapping; w.repeat.set(1,2.4);
  const weg=new THREE.Mesh(new THREE.PlaneGeometry(3.6,7.4),new THREE.MeshLambertMaterial({map:w})); weg.rotation.x=-Math.PI/2; weg.position.set(EX,.004,-14.4); weg.receiveShadow=true; sc.add(weg);
  [-1,1].forEach(v=>{ for(let z=-11.8;z>-17.6;z-=.7) box(D,.28,.16,.62,SM.STEIN,EX+v*2,.08,z); SM.busch(D,EX+v*2.75,-13.2,.55,SM.LAUB3); SM.busch(D,EX+v*2.9,-15.6,.45,SM.LAUB); });
}

/* ---------- Häuser als Horizont, Bäckerei hinter dem Ausgang ---------- */
function haeuser(k){
  const sc=k.scene, H=gruppe(sc,0,0,0);
  const F=[0xf0b878,0xe88a6a,0xf4dc8a,0x9ac8d8,0xc8d89a,0xe8a8b0,0xf4ecd6], DA=[0xb04a30,0x8a3a2a,0x5a5a6a,0xa85a2a];
  [[-40,-19,6,5.2],[-33,-21,5.4,6.4],[-26.4,-19.5,6,4.8],[-19.8,-20.5,5.6,6],[-13.6,-19.6,5.6,4.6],[-7.6,-21,5.4,6.6],[-1.6,-19.8,5.8,5],[4,-21.5,4.6,6.2],[17,-20.2,5.8,5.6],[23.4,-19.6,5.8,4.6],[30,-21,5.6,6.4],[37,-19,6,5]]
    .forEach(([x,z,b,h],i)=>SM.haus(H,x,z,b,h,F[i%7],DA[i%4],0,false));
  /* Häuser an den Seiten */
  [-1,1].forEach(v=>[[-10,5.6],[-3,4.6],[4.4,6],[12,4.8],[20,5.6]].forEach(([z,h],i)=>SM.haus(H,v*(27+(i%2)*1.2),z,6.2,h,F[(i*2+(v>0?1:4))%7],DA[(i+(v>0?0:2))%4],-v*Math.PI/2,false)));
  /* zweite Reihe weit hinten */
  for(let i=0;i<13;i++) SM.haus(H,-54+i*9,-34-(i%3)*2,6.4,6.4+(i*5%4),F[(i*3)%7],DA[(i+1)%4],0,false);
  /* die Bäckerei am Ende des Weges */
  SM.haus(H,EX,-19.4,6.4,4.4,0xfff0cc,0xb0502c,0,false);
  const z=-17.86;
  box(H,2.5,1.5,.1,SM.HOLZ2,EX+1.45,1.35,z); box(H,2.3,1.3,.12,0xffe29a,EX+1.45,1.35,z+.01); box(H,2.5,.12,.5,SM.HOLZ,EX+1.45,.62,z+.2);
  [[.7,1.0,'brot'],[1.45,1.0,'broetchen'],[2.15,1.0,'brot'],[1.0,.82,'broetchen'],[1.85,.82,'broetchen']].forEach(([x,y,a])=>SM.frucht(H,a,EX+x,y,z+.28,1.35));
  box(H,1.5,2.3,.12,SM.HOLZ2,EX-1.2,1.15,z); box(H,1.24,2.1,.14,0xffd27a,EX-1.2,1.07,z+.01); box(H,.34,2.1,.16,SM.HOLZ,EX-1.75,1.07,z+.02);
  SM.markise(H,EX,2.75,z,5.8,1.1,SM.BRAUN,SM.CREME);
  /* Brezel als Zeichen */
  const br=gruppe(H,EX,3.75,z+.2); [-.24,.24].forEach(a=>ring(br,.27,.09,SM.BROT,a,0,0)); ring(br,.42,.09,SM.BROT,0,.04,.02,Math.PI).rotation.z=Math.PI;
  box(H,.6,1.6,.6,0x9a4a30,EX+2.1,5.7,-19.6);
  ohneSchatten(H); verschmelze(H);
  const rm=basis(0xf6f6f4,{transparent:true,opacity:.5,depthWrite:false}), P=[0,1,2,3].map(()=>{ const p=ball(sc,.3,rm,EX+2.1,6.6,-19.6); p.castShadow=false; return p; });
  k.anim.push(t=>P.forEach((p,i)=>{ const u=(t*.12+i*.25)%1; p.position.set(EX+2.1+u*u*1.5,6.6+u*2.4,-19.6); p.scale.setScalar(.14+Math.sin(u*Math.PI)*.34); }));
  /* Bäume zwischen und hinter den Häusern, Wolken */
  const G=gruppe(sc,0,0,0);
  [[-22.5,-16,4.6],[-10.5,-16.4,3.8],[2.6,-16,4.2],[20.4,-16.2,4.4],[27,-15.4,5],[-30,-15,5],[-21.5,-8,4.4],[-22,2,5],[-20.8,11,4.2],[21.6,-7.4,4.6],[22.2,3.4,4.2],[21,12.4,5],[-34,8,5.4],[34,0,5.6],[-23,19,5],[23,20,4.6]]
    .forEach(([x,z,h],i)=>SM.laubbaum(G,x,z,h,i%3?SM.LAUB:SM.LAUB3));
  ohneSchatten(G); verschmelze(G);
  [[-30,13,-52,1.4],[-4,16,-60,1.8],[24,12,-48,1.1],[46,17,-58,1.5]].forEach(([x,y,z,s],i)=>{ const w=gruppe(sc,x,y,z); w.userData.lebendig=true; [[0,0,2.4],[-2.4,-.4,1.7],[2.5,-.3,1.9],[.8,.8,1.6]].forEach(e=>ball(w,e[2]*s,basis(0xffffff,{fog:false}),e[0]*s,e[1]*s,0,1.3,.65,.6).castShadow=false); verschmelze(w); k.anim.push(t=>{ w.position.x=x+Math.sin(t*.03+i*2)*9; }); });
}

/* ---------- Marktstände (Deko) ---------- */
function flatterMarkise(k,par,x,y,z,breite,tief,farbe,phase){
  const g=SM.markise(par,x,y,z,breite,tief,farbe,SM.WEISS); g.userData.lebendig=true; verschmelze(g); ohneSchatten(g);
  k.anim.push(t=>{ g.rotation.x=Math.sin(t*2.3+phase)*.035+Math.sin(t*5.1+phase*2)*.012; });
  return g;
}
/* flacher, runder Weidenkorb mit Früchten */
function korbMit(g,x,y,z,art,gr){
  rohr(g,.46,.34,.26,0xb8863c,x,y+.13,z,12); ring(g,.46,.045,0x8a6028,x,y+.26,z).rotation.x=Math.PI/2;
  [[0,0],[-.24,.06],[.24,.04],[-.08,.24],[.1,-.23],[-.17,-.18],[.19,.22]].forEach(([a,b],i)=>SM.frucht(g,art,x+a,y+.28+(i?0:.14),z+b,gr||1).rotation.y=i*1.3);
}
function warenObst(g){ korbMit(g,-1.1,1.04,.35,'birne'); korbMit(g,0,1.04,.35,'orange'); korbMit(g,1.1,1.04,.35,'zitrone'); }
function warenGemuese(g){ korbMit(g,-1.1,1.04,.35,'salat'); korbMit(g,0,1.04,.35,'moehre',.85); korbMit(g,1.1,1.04,.35,'tomate'); }
function warenBrot(g){ [-1.15,-.55,.1].forEach((x,i)=>SM.frucht(g,'brot',x,1.2,.25+(i%2)*.25,1.15).rotation.y=.4*i); korbMit(g,1.05,1.04,.35,'broetchen'); }
function warenKaese(g){
  [[-1.05,.3,.42,3],[0,.35,.34,2],[1.0,.35,.4,1]].forEach(([x,z,r,n],i)=>{ for(let j=0;j<n;j++){ walze(g,r-j*.03,.18,i%2?0xf2a830:0xf8d050,x,1.14+j*.2,z); walze(g,r-j*.03+.008,.05,0xd88a20,x,1.14+j*.2,z); } });
  box(g,.4,.28,.3,0xfbe070,.5,1.19,.7).rotation.y=.5;
}
function warenHonig(g){
  for(let i=0;i<7;i++) [0,1].forEach(j=>{ const x=-1.35+i*.45, z=.12+j*.42, y=1.04+(j?0:.12); if(!j) box(g,.42,.12,.34,SM.HELLHOLZ,x,1.1,z); walze(g,.14,.3,(i+j)%3?0xf0a418:0xc02848,x,y+.16,z); walze(g,.155,.07,SM.CREME,x,y+.34,z); });
}
function warenStoff(g){
  [SM.BLAU,SM.ROT,SM.GRUEN,0x9a5ac0,SM.GELB].forEach((c,i)=>{ walze(g,.15,.9,c,-1.2+i*.52,1.2,.35).rotation.x=Math.PI/2; walze(g,.06,.93,SM.CREME,-1.2+i*.52,1.2,.35).rotation.x=Math.PI/2; });
  walze(g,.15,1.1,SM.ORANGE,0,1.46,.2).rotation.z=Math.PI/2;
}
/* Stand: Tisch, vier Pfosten, Markise; Blick nach +z. Rückgabe feste Gruppe */
function stand(k,ziel,x,z,dreh,farbe,waren,phase){
  const g=gruppe(ziel,x,0,z); g.rotation.y=dreh;
  box(g,3.4,.12,1.4,SM.HELLHOLZ,0,.98,.25); box(g,3.2,.7,.08,farbe,0,.55,.9);
  for(let i=0;i<7;i++) box(g,.2,.7,.03,SM.CREME,-1.4+i*.47,.55,.95);
  [-1.55,1.55].forEach(a=>{ [-.35,.85].forEach(b=>box(g,.12,.95,.12,SM.HOLZ2,a,.47,b)); walze(g,.07,3.3,SM.HOLZ2,a*1.1,1.65,-.7); walze(g,.06,3.0,SM.HOLZ2,a*1.1,1.5,1.0); });
  waren(g);
  const o=gruppe(k.scene,x,0,z); o.rotation.y=dreh; flatterMarkise(k,o,0,3.5,-.8,3.9,2.05,farbe,phase);
  return { fest:g, dach:o };
}
/* stehender Mensch ohne Bewegung: geht ganz in der festen Kulisse auf (spart Zeichenaufrufe) */
function steher(D,x,z,dreh,o){ SM.person(null,D,x,z,dreh,Object.assign({ ruhig:true },o)).g.userData.lebendig=false; }
/* Mensch mit Bewegung, ohne Schlagschatten */
function marktmensch(k,x,z,dreh,o){ ohneSchatten(SM.person(k,k.scene,x,z,dreh,o).g); }
function staende(k,D){
  /* Standtische ragen vor die gesperrte Rückseite */
  [[-16.1,-11.4],[-8.2,-11.4],[.2,-11.5],[5.3,-11.8],[15.6,-11.3]].forEach(p=>k.kasten(p[0],p[1]+.35,3.6,1.4));
  stand(k,D,-16.1,-11.4,0,SM.BLAU,warenBrot,0);
  stand(k,D,-8.2,-11.4,0,SM.ORANGE,warenGemuese,1.3);
  stand(k,D,.2,-11.5,0,SM.ROT,warenObst,2.6);
  stand(k,D,5.3,-11.8,0,0x8a4ab0,warenHonig,3.7);
  stand(k,D,15.6,-11.3,0,SM.GELB,warenKaese,4.9);
  marktmensch(k,-8.4,-12.5,.1,{ farbe:0x3a8a5a, schuerze:SM.CREME, rock:true, haar:0x6a3a14, winkt:true, phase:1 });
  steher(D,.5,-12.6,-.1,{ farbe:0xc8482e, schuerze:SM.WEISS, haar:0xe0a830, kappe:SM.DUNKELGRUEN });
  steher(D,15.4,-12.4,-.3,{ farbe:0x3a6ab0, schuerze:SM.CREME, haar:0x3a2410 });
  /* Stände an den Seiten, mit Durchsicht, wenn sie die Figur verdecken */
  [[-16.5,-4.8,Math.PI/2,SM.GRUEN,warenStoff,.8],[16.5,1.6,-Math.PI/2,SM.BLAU,warenKaese,2]].forEach(([x,z,d,f,w,p])=>{
    const s=stand(k,k.scene,x,z,d,f,w,p); verschmelze(s.fest); ohneSchatten(s.fest); k.verdecker(s.fest,x,z,1.9); k.verdecker(s.dach,x,z,1.9); k.kasten(x+(x<0?.15:-.15),z,2.2,3.7);
  });
}

/* ---------- Ausgang: Planenvorhang ---------- */
function vorhang(k,D){
  const sc=k.scene;
  /* Standgestell: Pfosten, Stange, Dach und seitliche Planen */
  [-1,1].forEach(v=>{ const x=EX+v*2.18; rohr(D,.17,.2,3.9,SM.HOLZ2,x,1.95,ZV,12); ball(D,.22,SM.GOLD,x,4.0,ZV); box(D,.55,.2,.55,SM.HOLZ3,x,.1,ZV);
    k.kreis(x,ZV+.05,.32); });
  box(D,4.6,.24,.28,SM.HOLZ3,EX,3.56,ZV);
  walze(D,.055,4.2,SM.METALL,EX,3.34,ZV+.17).rotation.z=Math.PI/2;
  flatterMarkise(k,sc,EX,4.2,ZV-.55,5.0,1.5,SM.DUNKELGRUEN,1.9);
  [-1,1].forEach(v=>{ walze(D,.06,.6,SM.HOLZ2,EX+v*2.18,3.9,ZV-.15); });
  const haelften=[-1,1].map(v=>{
    const f=gruppe(sc,EX+v*2.0,0,ZV+.12); f.userData.lebendig=true; const r=-v;
    for(let i=0;i<6;i++){ const x=r*(i+.5)*2/6, c=i%2?SM.WEISS:0x2f9a4a;
      box(f,.345,3.18,.08,c,x,1.7,i%2?.03:-.03); walze(f,.17,.08,c,x,.12,i%2?.03:-.03).rotation.x=Math.PI/2; ring(f,.075,.022,SM.METALL2,x,3.33,.05); }
    verschmelze(f); return f; });
  const schloss=gruppe(sc,EX+.42,1.62,ZV+.35); schloss.userData.lebendig=true;
  box(schloss,1.5,.12,.08,SM.METALL2,-.32,.04,-.1);
  SM.zahlenschloss(schloss,0,0,.02).scale.setScalar(1.3);
  const tuer=ausgang(k,{ steh:[EX-1.35,-9.1], durch:[EX,-15.2], treffer:{x:EX,y:1.8,z:ZV+.25,b:4,h:3.6,t:.8}, name:'Planenvorhang', einfach:'Vorhang', schildOben:[EX,4.5,ZV+.3], glanz:[EX+.45,1.65,ZV+.95],
    blick:{ pitch:.42, zoom:.9 }, losNach:1.2, warte:.4,
    bewege:auf=>{ haelften[0].scale.x=haelften[1].scale.x=1-auf*.8; const s=Math.max(0,1-auf*2.4); schloss.visible=s>.02; schloss.scale.setScalar(Math.max(.02,s)); schloss.position.y=1.62-(1-s)*1.2; } });
  k.kasten(EX,ZV,4.2,.4);
  return tuer;
}

/* ---------- Brunnen, Bänke, Laternen, Bäume, Wimpel ---------- */
function brunnen(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  rohr(g,1.55,1.7,.6,SM.STEIN,0,.3,0,16); ring(g,1.52,.14,0xc8c2b4,0,.62,0).rotation.x=Math.PI/2; walze(g,1.42,.05,0x58b8e0,0,.62,0);
  rohr(g,.22,.34,1.35,SM.STEIN2,0,1.2,0,12); rohr(g,.78,.3,.28,SM.STEIN,0,1.9,0,16); walze(g,.7,.05,0x78d0f0,0,2.04,0); walze(g,.1,.45,SM.STEIN2,0,2.25,0); ball(g,.18,SM.GOLD,0,2.55,0);
  verschmelze(g);
  const wm=mat(0xbce8ff,{emissive:0x204050}), T=[];
  for(let i=0;i<14;i++){ const t=ball(g,.065,wm,0,2,0,1,1.5,1); t.castShadow=false; t.userData.lebendig=true; T.push(t); }
  k.anim.push(t=>T.forEach((p,i)=>{ const u=(t*.8+i/14*3)%1, a=i*.8976; const r=.68+u*.55; p.position.set(Math.cos(a)*r,2.05+u*.45-u*u*1.85,Math.sin(a)*r); }));
  k.kreis(x,z,1.75);
}
function bank(g,k,x,z,dreh){
  const s=gruppe(g,x,0,z); s.rotation.y=dreh||0; box(s,2.2,.12,.6,SM.HOLZ,0,.55,0); [-.85,.85].forEach(a=>{ box(s,.14,.5,.5,SM.DUNKEL,a,.25,0); box(s,.1,.6,.1,SM.DUNKEL,a,.82,-.3); }); [.85,1.08].forEach(y=>box(s,2.2,.16,.08,SM.HOLZ,0,y,-.32));
  if(Math.abs(Math.sin(dreh||0))>.7) k.kasten(x,z,.8,2.3); else k.kasten(x,z,2.3,.8);
}
function fass(g,k,x,z){
  rohr(g,.4,.33,.5,0xa87040,x,.25,z,12); rohr(g,.33,.4,.5,0xa87040,x,.75,z,12); [.12,.5,.9].forEach((y,i)=>ring(g,i===1?.41:.36,.035,SM.DUNKEL,x,y,z).rotation.x=Math.PI/2); walze(g,.31,.04,SM.HOLZ2,x,1.01,z);
  k.kreis(x,z,.45);
}
function laterne(k,x,z){
  const g=gruppe(k.scene,x,0,z); rohr(g,.2,.28,.4,0x2a4a3a,0,.2,0,10); walze(g,.08,3.4,0x2a4a3a,0,1.9,0); ring(g,.13,.04,SM.GOLD,0,2.9,0).rotation.x=Math.PI/2;
  rohr(g,.3,.2,.5,mat(0xfff2b8,{emissive:0x806a30}),0,3.85,0,8); kegel(g,.42,.28,0x2a4a3a,0,4.24,0); ball(g,.08,SM.GOLD,0,4.44,0);
  verschmelze(g); ohneSchatten(g); k.verdecker(g,x,z,.45); k.kreis(x,z,.32);
}
function platzbaum(k,x,z,h){
  const g=gruppe(k.scene,x,0,z); ring(g,.8,.14,SM.STEIN,0,.1,0).rotation.x=Math.PI/2; walze(g,.76,.08,0x6a4a2a,0,.06,0); SM.laubbaum(g,0,0,h,SM.LAUB);
  [[-.5,.2],[.45,.35],[.1,-.55],[.55,-.2]].forEach(([a,b],i)=>ball(g,.13,i%2?SM.LAUB2:SM.LAUB3,a,.18,b,1.2,.8,1.2));
  verschmelze(g); k.verdecker(g,x,z,1.3); k.kreis(x,z,.95);
}
function wimpelkette(k,a,b,n,durch){
  const g=gruppe(k.scene,0,0,0), F=[SM.ROT,SM.GELB,SM.BLAU,SM.GRUEN,SM.ORANGE];
  const P=u=>[a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*durch, a[2]+(b[2]-a[2])*u];
  for(let i=0;i<n;i++){ strich(g,P(i/n),P((i+1)/n),.014,SM.DUNKEL); const p=P((i+.5)/n), w=kegel(g,.18,.4,F[i%5],p[0],p[1]-.2,p[2]); w.rotation.x=Math.PI; w.scale.z=.04; }
  ohneSchatten(g); verschmelze(g);
}
function ausstattung(k,D){
  brunnen(k,14.7,8.4);
  platzbaum(k,-15.6,7.8,4.4); platzbaum(k,-12.4,11.2,3.4); platzbaum(k,6.6,11.4,3.2);
  laterne(k,-6.8,-9.4); laterne(k,13.4,-7.6); laterne(k,-7,9.6); laterne(k,16.6,-3.4);
  const g=gruppe(D,0,0,0);
  bank(g,k,-16.6,3.8,Math.PI/2); bank(g,k,16.9,12,-Math.PI/2); bank(g,k,-2.8,11.9,Math.PI); bank(g,k,2,11.9,Math.PI);
  [[-12.4,-11],[-11.6,-10.9],[3,-10.6],[17,-8.2],[16.8,5.3],[-17,-8.6],[-17,-1.6],[-16.8,12.3]].forEach(([x,z])=>fass(g,k,x,z));
  [[-17,10],[-9.4,12.4],[-6.4,12.5],[9.4,12.3],[12.4,12.5],[17,-6],[-17,1.4],[17,-.9],[-4.6,-9.9],[13,-10]].forEach(([x,z],i)=>{ const r=.4+(i%3)*.07; SM.busch(g,x,z,r,[0x5c9c3c,0x4c8838,0x72b048][i%3]); k.kreis(x,z,r*1.3); });
  /* Wimpelketten über dem Platz */
  [[-17.4,-9.8],[-4.9,-9.2],[7.2,-10.2],[17.5,-9.6]].forEach(([x,z])=>{ walze(g,.08,5,SM.HOLZ2,x,2.5,z); ball(g,.14,SM.GOLD,x,5.05,z); k.kreis(x,z,.2); });
  wimpelkette(k,[-17.4,4.9,-9.8],[-4.9,4.9,-9.2],22,.7); wimpelkette(k,[-4.9,4.9,-9.2],[7.2,4.9,-10.2],22,.7); wimpelkette(k,[7.2,4.9,-10.2],[17.5,4.9,-9.6],18,.45);
  /* Gras in den Fugen am Rand und draußen niedrige Büsche */
  SM.wiesenschmuck(k.scene,-24,24,13.8,30,260,60);
  [-1,1].forEach(v=>SM.wiesenschmuck(k.scene,v*18.6,v*23.6,-12,13,110,20));
  const aussen=gruppe(k.scene,0,0,0);
  for(let x=-34;x<=34;x+=3.4){ SM.busch(aussen,x+zufall(),15.4+zufall()*2.4,.35+zufall()*.35,SM.LAUB3); SM.busch(aussen,x+1.6,23+zufall()*7,.5+zufall()*.5,SM.LAUB); }
  [-1,1].forEach(v=>{ for(let z=-12;z<=13;z+=2.8) SM.busch(aussen,v*(19+zufall()*1.4),z+zufall(),.35+zufall()*.35,z%2?SM.LAUB:SM.LAUB3); });
  ohneSchatten(aussen); verschmelze(aussen);
}

/* ---------- Leben: Kundschaft, Spatzen, Katze, Schmetterlinge ---------- */
function bummler(k,punkte,tempo,start,o,tasche){
  const g=gruppe(k.scene,punkte[0][0],0,punkte[0][1]); g.userData.lebendig=true;
  const f=SM.person(null,g,0,0,Math.PI/2,Object.assign({ ruhig:true },o));
  if(tasche!==undefined){ box(f.armL,.24,.32,.42,tasche,-.2,-.82,0); ring(f.armL,.13,.025,tasche,-.2,-.64,0).rotation.y=Math.PI/2; }
  /* die ganze Figur zu einem Körper je Farbe zusammenfassen */
  f.g.userData.lebendig=false; verschmelze(g); ohneSchatten(g); laeufer(k,g,punkte,tempo,start,7);
}
function spatz(k,x,z,dreh,phase){
  const v=SM.vogel(k.scene,x,0,z,dreh,0x8a5a34,0xe8d4b0); v.g.scale.setScalar(.9);
  v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g); ohneSchatten(v.g);
  k.anim.push(t=>{ const u=t*.9+phase, h=Math.max(0,Math.sin(u))*Math.abs(Math.sin(t*9+phase));
    v.g.position.set(x+Math.sin(u*.37)*.55,h*.2,z+Math.cos(u*.29)*.4); v.g.rotation.y=dreh+Math.sin(u*.5)*1.3; v.g.rotation.z=h<.01?-Math.max(0,Math.sin(t*5+phase*3))*.35:0;
    v.fluegel[0].rotation.x=-h*1.6; v.fluegel[1].rotation.x=h*1.6; });
}
function leben(k,D){
  bummler(k,[[-6.6,4.6],[-2.4,7.8],[4.4,8.6],[6.4,6],[.6,6.2]],1.1,0,{ farbe:0xd84a6a, rock:true, haar:0x5a3414 },SM.GELB);
  bummler(k,[[-7.4,-7.2],[-1,-5.4],[-1.4,-3.8],[-6.8,-5.2]],.95,5,{ farbe:0x2e7a8a, kappe:0xc8362a, haar:0x2a1a0a },SM.ROT);
  bummler(k,[[8.4,-6.8],[11.8,-5.6],[9.6,-3.4],[7.8,-4.6]],.9,2,{ farbe:0xe8a020, gr:.68, haar:0x8a4a1c });
  /* Marktfrau und Marktmann, stehend */
  marktmensch(k,-13.9,-1.9,.35,{ farbe:0x6a8a2a, schuerze:SM.CREME, haar:0x8a4a1c, kappe:0x8a3a2a, winkt:true, phase:.6 }); k.kreis(-13.9,-1.9,.4);
  steher(D,15.5,-5.5,-.7,{ farbe:0x8a3a6a, rock:true, schuerze:SM.WEISS, haar:0xd8a038 }); k.kreis(15.5,-5.5,.4);
  [[-1.6,-4.6,.6,0],[-.7,-4.1,2.8,1.7],[7.4,2.6,-1,3.1],[-6.2,2,1.2,4.4],[-4.6,8.8,-2.2,2.2],[8.2,8.4,.2,5.3]].forEach(a=>spatz(k,a[0],a[1],a[2],a[3]));
  katze(k,[[-13,5.4],[-11,8.2],[-8.6,7.4],[-12,6.6]],.9);
  SM.falter(k,11,2.2,3.6,SM.GELB,0,1.5); SM.falter(k,12.4,2,-2,0xf07ab0,2.4,1.2);
}

/* ---------- Gegenstände ---------- */
/* 1 Preistafel: Kreidetafel mit Bildern und Euro-Zeichen */
function preistafel(g){
  [-1.1,1.1].forEach(x=>{ strich(g,[x*1.12,0,.28],[x,2.7,0],.07,SM.HOLZ2); strich(g,[x*1.05,0,-.65],[x,2.4,-.05],.06,SM.HOLZ3); });
  box(g,2.5,1.85,.12,SM.HOLZ,0,1.75,0);
  const t=bild(512,368,c=>{ c.fillStyle='#24382c'; c.fillRect(0,0,512,368); c.lineCap='round';
    [['#e8483a',72],['#8ad04a',184],['#f8a030',296]].forEach(([f,y],i)=>{
      c.fillStyle=f; c.beginPath(); if(i===1){ c.ellipse(80,y+8,30,36,0,0,7); c.fill(); c.beginPath(); c.ellipse(80,y-22,19,24,0,0,7); } else c.arc(80,y,38,0,7); c.fill();
      c.strokeStyle='#9ad870'; c.lineWidth=8; c.beginPath(); c.moveTo(80,y-34); c.lineTo(94,y-52); c.stroke();
      c.strokeStyle='#f4f6ee'; c.lineWidth=9; c.setLineDash([2,20]); c.beginPath(); c.moveTo(150,y+16); c.lineTo(285,y+16); c.stroke(); c.setLineDash([]);
      c.fillStyle='#fffdf0'; c.font='700 74px Andika, Arial, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(['2','3','1'][i]+' €',400,y+4); }); });
  SM.tafel(g,t,2.24,1.6,0,1.75,.075);
  box(g,2.65,.14,.2,SM.HOLZ2,0,2.72,0); box(g,2.65,.1,.34,SM.HOLZ2,0,.82,.08);
  [[-.7,SM.WEISS],[-.35,SM.GELB]].forEach(([x,c])=>walze(g,.04,.26,c,x,.91,.16).rotation.z=Math.PI/2); box(g,.3,.12,.16,0x6a8ac0,.7,.93,.15);
}
/* 2 Marktuhr auf grüner Säule */
function marktuhr(g,k){
  const F=0x1f6a40;
  rohr(g,.36,.5,.5,F,0,.25,0,14); rohr(g,.13,.18,2.4,F,0,1.6,0,12); [.55,2.6].forEach(y=>ring(g,.2,.06,SM.GOLD,0,y,0).rotation.x=Math.PI/2);
  walze(g,.82,.34,F,0,3.55,0).rotation.x=Math.PI/2; ring(g,.8,.09,SM.GOLD,0,3.55,.18);
  const t=bild(256,256,c=>{ c.fillStyle='#fffdf4'; c.fillRect(0,0,256,256); c.strokeStyle='#22222a'; c.lineCap='round';
    for(let i=0;i<12;i++){ const a=i*Math.PI/6, s=Math.sin(a), co=Math.cos(a); c.lineWidth=i%3?5:11; c.beginPath(); c.moveTo(128+s*(i%3?98:88),128-co*(i%3?98:88)); c.lineTo(128+s*112,128-co*112); c.stroke(); } });
  const bl=new THREE.Mesh(new THREE.CircleGeometry(.73,32),new THREE.MeshLambertMaterial({map:t})); bl.position.set(0,3.55,.185); g.add(bl);
  const zeiger=(l,b,c,z)=>{ const a=gruppe(g,0,3.55,z); a.userData.lebendig=true; box(a,b,l,.03,c,0,l/2-.08,0).castShadow=false; return a; };
  const std=zeiger(.45,.1,SM.SCHWARZ,.21), min=zeiger(.68,.07,SM.SCHWARZ,.235), sek=zeiger(.7,.028,SM.ROT,.26);
  ball(g,.075,SM.ROT,0,3.55,.28);
  walze(g,.07,.2,SM.GOLD,0,4.45,0); ball(g,.17,SM.GOLD,0,4.62,0); kegel(g,.06,.22,SM.GOLD,0,4.86,0);
  k.anim.push(t2=>{ sek.rotation.z=-Math.floor(t2)*Math.PI/30; min.rotation.z=-1.7-t2*Math.PI/1800; std.rotation.z=1.05-t2*Math.PI/21600; });
}
/* 3 Apfelkisten: gestapelte Holzkisten voller Äpfel */
function apfelkisten(g){
  [-.76,.76].forEach(x=>SM.obstkiste(g,x,0,.15,{ b:1.45,t:1.2,h:.62,art:'apfel',n:16,holz:SM.HOLZ }));
  box(g,1.7,.8,.5,SM.HOLZ2,0,.4,-.7);
  SM.obstkiste(g,0,.84,-.55,{ b:1.5,t:1.0,h:.5,art:'apfel',n:14,holz:SM.HELLHOLZ,schraeg:.3 });
  [-.76,.76,0].forEach((x,i)=>{ const y=i<2?.34:1.1, z=i<2?.76:-.02; box(g,.42,.2,.02,SM.CREME,x,y,z+(i<2?.0:.0)); ball(g,.075,SM.ROT,x,y,z+.02,1,1,.3); box(g,.02,.08,.02,SM.LAUB3,x,y+.09,z+.025); });
  [[1.65,.55],[1.8,.15],[-1.7,.7]].forEach(([x,z],i)=>SM.frucht(g,'apfel',x,.15,z,1.1+i*.05));
}
/* 4 Marktwaage: Balkenwaage mit zwei Schalen auf einem Tisch */
function marktwaage(g,k){
  box(g,2.5,.14,1.15,SM.HOLZ,0,.9,0); [-1.05,1.05].forEach(x=>[-.42,.42].forEach(z=>box(g,.14,.85,.14,SM.HOLZ2,x,.43,z))); box(g,2.15,.1,.08,SM.HOLZ2,0,.38,.42);
  rohr(g,.22,.38,.18,SM.DUNKEL,0,1.06,0,14); walze(g,.07,1.5,SM.GOLD,0,1.85,0); ball(g,.13,SM.GOLD,0,2.66,0); kegel(g,.06,.22,SM.ROT,0,2.86,0);
  const balken=gruppe(g,0,2.52,0); balken.userData.lebendig=true; const br=gruppe(balken,0,0,0); box(br,2.2,.09,.09,SM.GOLD,0,0,0); [-1.07,1.07].forEach(x=>ball(br,.09,SM.GOLD,x,0,0)); verschmelze(br);
  const schalen=[-1,1].map(v=>{ const s=gruppe(g,v*1.07,2.52,0); s.userData.lebendig=true; const r=gruppe(s,0,0,0);
    [[-.36,0],[.18,.31],[.18,-.31]].forEach(([a,b])=>strich(r,[0,0,0],[a,-.9,b],.014,SM.METALL2));
    rohr(r,.48,.3,.16,SM.GOLD,0,-.98,0,18); ring(r,.48,.03,0xf8d860,0,-.9,0).rotation.x=Math.PI/2;
    if(v<0){ [[-.16,0],[.17,.08],[0,-.18]].forEach(([a,b])=>SM.frucht(r,'apfel',a,-.76,b,1.1)); }
    else { [[-.15,.28,.15],[.18,.2,.12]].forEach(([a,h,rr])=>{ walze(r,rr,h,0x45454e,a,-.9+h/2,0); ball(r,.055,0x45454e,a,-.87+h,0); }); }
    verschmelze(r); return s; });
  /* kleine Gewichte auf dem Tisch */
  [[-.75,.13,.2],[-.5,.1,.15],[-.29,.075,.11],[.5,.1,.16]].forEach(([x,r,h])=>{ walze(g,r,h,0x45454e,x,.97+h/2,.38); ball(g,r*.45,SM.GOLD,x,.99+h,.38); });
  k.anim.push(t=>{ const a=Math.sin(t*1.5)*.08; balken.rotation.z=a; schalen.forEach((s,i)=>{ const v=i?1:-1; s.position.set(v*1.07*Math.cos(a),2.52+v*1.07*Math.sin(a),0); }); });
}
/* 5 Kartoffelsäcke aus Jute */
function sack(g,x,z,s,dreh){
  const q=gruppe(g,x,0,z); q.scale.setScalar(s); q.rotation.y=dreh;
  rohr(q,.56,.47,.5,JUTE,0,.25,0,14); rohr(q,.42,.56,.66,JUTE,0,.83,0,14);
  ring(q,.43,.09,0xe4c48a,0,1.17,0).rotation.x=Math.PI/2; ring(q,.5,.025,JUTE2,0,.95,0).rotation.x=Math.PI/2;
  walze(q,.4,.05,JUTE2,0,1.14,0);
  [[0,.1,0],[-.22,0,.1],[.22,.02,.08],[.05,0,.25],[-.08,.01,-.22],[.19,0,-.18],[-.24,0,-.1]].forEach(([a,b,c],i)=>{ SM.frucht(q,'kartoffel',a,1.2+b,c,1.05).rotation.y=i*1.4; });
  /* eine große Kartoffel als Zeichen auf dem Sack */
  ball(q,.2,0x8a5a2a,0,.55,.53,1.3,.85,.2); [[-.1,.58],[.08,.5],[.12,.61]].forEach(([a,b])=>ball(q,.025,0x4a2a10,a,b,.575));
}
function kartoffelsaecke(g){
  sack(g,-.6,0,1.08,.25); sack(g,.62,-.18,.95,-.3);
  [[.35,.75,.2],[.66,.68,1.4],[-.02,.62,2.2],[.5,.95,.6]].forEach(([x,z,d])=>{ SM.frucht(g,'kartoffel',x,.12,z,1.1).rotation.y=d; });
}
/* 6 Obst-Jahreskalender: große Bildtafel mit vier Jahreszeiten */
function kalender(g){
  [-1.35,1.35].forEach(x=>{ walze(g,.11,2.9,SM.HOLZ2,x,1.45,-.1); box(g,.4,.12,.7,SM.HOLZ3,x,.06,-.05); });
  box(g,2.85,2.15,.12,0x4a7a3a,0,1.95,0);
  const t=bild(512,384,c=>{
    [['#d8f2b4',0,0],['#fff0a0',256,0],['#cfe4fa',0,192],['#fbcb98',256,192]].forEach(([f,x,y])=>{ c.fillStyle=f; c.fillRect(x,y,256,192); });
    const kreis=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
    const oval=(x,y,a,b,f,d)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,a,b,d||0,0,7); c.fill(); };
    /* Frühling: Blüte und Erdbeere */
    for(let i=0;i<5;i++) kreis(66+Math.cos(i*1.256)*26,78+Math.sin(i*1.256)*26,21,'#f488ac'); kreis(66,78,16,'#f8d030');
    c.fillStyle='#e03028'; c.beginPath(); c.moveTo(138,92); c.quadraticCurveTo(178,64,218,92); c.quadraticCurveTo(214,148,178,164); c.quadraticCurveTo(142,148,138,92); c.fill(); [[160,104],[184,100],[200,112],[168,126],[188,132],[178,148]].forEach(p=>kreis(p[0],p[1],3,'#fff2a0')); oval(178,84,30,10,'#3a8a2a');
    /* Sommer: Sonne und Kirschen */
    kreis(318,66,30,'#f8a818'); c.strokeStyle='#f8a818'; c.lineWidth=7; for(let i=0;i<8;i++){ const a=i*.785; c.beginPath(); c.moveTo(318+Math.cos(a)*38,66+Math.sin(a)*38); c.lineTo(318+Math.cos(a)*52,66+Math.sin(a)*52); c.stroke(); }
    c.strokeStyle='#3a7a2a'; c.beginPath(); c.moveTo(398,140); c.quadraticCurveTo(414,92,446,66); c.quadraticCurveTo(450,100,458,146); c.stroke(); kreis(398,146,24,'#c81830'); kreis(458,150,24,'#c81830'); oval(466,64,24,11,'#4aa030',.3);
    /* Herbst (unten rechts): Apfel und Birne */
    kreis(326,300,38,'#d8342a'); kreis(360,300,34,'#d8342a'); oval(356,256,18,8,'#3a8a2a',-.5); oval(438,318,36,42,'#b8c830'); oval(438,278,22,30,'#b8c830'); c.strokeStyle='#5a3410'; c.beginPath(); c.moveTo(342,272); c.lineTo(346,244); c.moveTo(438,252); c.lineTo(446,228); c.stroke();
    /* Winter (unten links): Schneeflocke und Kohlkopf */
    c.strokeStyle='#4a88c8'; c.lineWidth=7; for(let i=0;i<3;i++){ const a=i*1.047; c.beginPath(); c.moveTo(66-Math.cos(a)*42,268-Math.sin(a)*42); c.lineTo(66+Math.cos(a)*42,268+Math.sin(a)*42); c.stroke(); }
    kreis(170,316,46,'#7aa848'); kreis(170,316,32,'#a8cc68'); kreis(170,316,16,'#d8ecaa');
    c.strokeStyle='#4a6a3a'; c.lineWidth=8; c.beginPath(); c.moveTo(256,0); c.lineTo(256,384); c.moveTo(0,192); c.lineTo(512,192); c.stroke(); });
  SM.tafel(g,t,2.6,1.95,0,1.95,.075);
  [-1,1].forEach(v=>{ box(g,1.7,.14,.55,0xb04a30,v*.76,3.22,0).rotation.z=-v*.24; }); ball(g,.13,SM.GOLD,0,3.48,0);
}
/* 7 Bollerwagen mit Kürbissen */
function bollerwagen(g){
  const C=0xb86a30;
  box(g,2.3,.14,1.25,SM.HOLZ2,0,.62,0);
  [-.62,.62].forEach(z=>{ [.8,1.02].forEach(y=>box(g,2.34,.17,.09,C,0,y,z)); [-1.12,-.38,.38,1.12].forEach(x=>box(g,.1,.55,.12,SM.HOLZ3,x,.9,z)); });
  [-1.14,1.14].forEach(x=>[.8,1.02].forEach(y=>box(g,.09,.17,1.24,C,x,y,0)));
  [-.75,.75].forEach(x=>{ walze(g,.06,1.6,SM.DUNKEL,x,.38,0).rotation.x=Math.PI/2;
    [-.8,.8].forEach(z=>{ ring(g,.31,.075,SM.DUNKEL,x,.39,z); for(let i=0;i<4;i++){ const a=i*Math.PI/4; box(g,.56,.06,.06,SM.ROT,x,.39,z).rotation.z=a; } walze(g,.09,.14,SM.GOLD,x,.39,z).rotation.x=Math.PI/2; }); });
  strich(g,[1.15,.55,0],[2.0,.95,0],.055,SM.DUNKEL); walze(g,.07,.55,SM.HOLZ3,2.0,.95,0).rotation.x=Math.PI/2;
  [[-.65,1.1,.1,1.45],[.15,1.04,-.18,1.25],[.78,1.0,.16,1.05],[-.1,1.46,.1,1.0]].forEach(([x,y,z,s],i)=>{ SM.frucht(g,'kuerbis',x,y,z,s).rotation.y=i*.7-.8; });
}
/* 8 Kräutertöpfe: drei große Tontöpfe mit verschiedenen Kräutern auf einer Holzstufe */
function kraeutertoepfe(g){
  box(g,3.2,.14,1.0,SM.HOLZ,0,.38,0); [-1.35,1.35].forEach(x=>box(g,.16,.32,.85,SM.HOLZ3,x,.16,0));
  [-1.02,0,1.02].forEach((x,i)=>{ rohr(g,.42,.29,.62,TON,x,.76,0,14); ring(g,.42,.065,TON2,x,1.07,0).rotation.x=Math.PI/2; walze(g,.38,.04,0x4a3018,x,1.08,0);
    box(g,.3,.18,.02,SM.CREME,x,.74,.38); ball(g,.06,SM.LAUB3,x,.74,.395,.7,1.2,.25).rotation.z=-.6;
    if(i===0){ /* Basilikum: runde Blätter */ for(let j=0;j<16;j++){ const a=j*2.4, r=.08+(j%4)*.08; ball(g,.14,j%2?0x4aa830:0x68c040,x+Math.cos(a)*r,1.2+(j%5)*.1,Math.sin(a)*r,1.1,.5,.9); } }
    else if(i===1){ /* Schnittlauch: lange Halme mit lila Blüten */ for(let j=0;j<18;j++){ const a=j*2.4, r=.05+(j%5)*.055, h=1.65+(j%4)*.14; strich(g,[x+Math.cos(a)*r*.6,1.08,Math.sin(a)*r*.6],[x+Math.cos(a)*r*1.5,h,Math.sin(a)*r*1.5],.018,j%2?0x3a8a30:0x58a848); if(j%4===0) ball(g,.08,0xa868d8,x+Math.cos(a)*r*1.5,h+.04,Math.sin(a)*r*1.5); } }
    else { /* Rosmarin: Zweige mit Nadeln */ for(let j=0;j<6;j++){ const a=j*1.05, ex=x+Math.cos(a)*.34*(j?1:0), ez=Math.sin(a)*.34*(j?1:0), h=1.66+(j%3)*.13; strich(g,[x,1.08,0],[ex,h,ez],.025,0x5a4a24);
        for(let n=1;n<6;n++){ const u=n/5.4; ball(g,.075,n%2?0x2f6a48:0x4a8a60,x+(ex-x)*u,1.08+(h-1.08)*u,ez*u,1.2,.45,1.2); } } } });
}
/* 9 Blumeneimer */
function blumeneimer(g){
  const eimer=(x,y,z,farbe,art)=>{ rohr(g,.36,.27,.62,ZINK,x,y+.31,z,14); ring(g,.36,.035,0x7a848e,x,y+.62,z).rotation.x=Math.PI/2; ring(g,.3,.025,0x7a848e,x,y+.2,z).rotation.x=Math.PI/2; ring(g,.36,.022,0x5a626a,x,y+.6,z,Math.PI).rotation.x=2.5;
    for(let j=0;j<7;j++){ const a=j*.9, r=j?.27:0, px=x+Math.cos(a)*r, pz=z+Math.sin(a)*r*.8, h=y+1.02+(j%3)*.12+(j?0:.2);
      strich(g,[x+(px-x)*.3,y+.5,z+(pz-z)*.3],[px,h,pz],.018,SM.LAUB3); ball(g,.09,SM.LAUB,x+(px-x)*.8,y+.76,z+(pz-z)*.8,1.3,.45,.8);
      if(art===0){ ball(g,.15,SM.GELB,px,h,pz,1,.5,1).rotation.x=.9; ball(g,.075,0x5a3410,px,h+.03,pz+.07,1,1,.6); }
      else if(art===1){ rohr(g,.1,.055,.2,farbe,px,h+.06,pz,8); }
      else { ball(g,.11,farbe,px,h,pz,1,.75,1); ball(g,.045,SM.GELB,px,h+.08,pz+.02); } } };
  box(g,2.4,.5,.75,SM.HOLZ2,0,.25,-.5); box(g,2.5,.08,.85,SM.HOLZ,0,.52,-.5);
  eimer(-.72,.56,-.5,SM.WEISS,0); eimer(.12,.56,-.52,0x8a58d0,2); eimer(.9,.56,-.5,SM.WEISS,2);
  eimer(-.82,0,.42,SM.ROT,1); eimer(0,0,.55,0xf07ab0,2); eimer(.84,0,.42,SM.ORANGE,1);
}
/* 10 Eierstand */
function ei(g,x,y,z,c,s){ ball(g,.105*(s||1),c,x,y,z,1,1.32,1); }
function eierstand(g,k){
  box(g,2.7,.14,1.3,SM.HELLHOLZ,0,.95,0); [-1.15,1.15].forEach(x=>[-.5,.5].forEach(z=>box(g,.13,.9,.13,SM.HOLZ2,x,.45,z)));
  box(g,2.6,.4,.05,SM.GELB,0,.72,.66); for(let i=0;i<6;i++){ ball(g,.1,EIWEISS,-1.08+i*.43,.7,.7,1,1.3,.3); }
  /* zwei offene Eierkartons mit je acht Eiern */
  [-.78,.12].forEach((x,n)=>{ const pappe=0x9a9a8c; box(g,.82,.14,.5,pappe,x,1.09,.28); const d=box(g,.82,.06,.46,pappe,x,1.3,-.07); d.rotation.x=1.15;
    for(let i=0;i<4;i++) for(let j=0;j<2;j++) ei(g,x-.29+i*.195,1.22,.17+j*.22,n?EIBRAUN:EIWEISS,.82); });
  /* Nest-Korb voller Eier */
  rohr(g,.44,.32,.28,0xa87830,.93,1.16,.05,12); ring(g,.43,.08,STROH,.93,1.3,.05).rotation.x=Math.PI/2;
  for(let i=0;i<14;i++){ const a=i*.45; strich(g,[.93+Math.cos(a)*.38,1.27,.05+Math.sin(a)*.38],[.93+Math.cos(a+.7)*.55,1.34+(i%3)*.04,.05+Math.sin(a+.7)*.52],.014,STROH); }
  [[0,.1,0],[-.19,0,.08],[.18,0,.1],[.03,0,-.18],[.04,0,.22]].forEach(([a,b,c],i)=>ei(g,.93+a,1.36+b,.05+c,i%2?EIBRAUN:EIWEISS,1.05));
  /* Dach in Gelb mit großem Ei obendrauf */
  [-1.35,1.35].forEach(x=>walze(g,.06,2.75,SM.HOLZ2,x,1.4,-.62));
  const m=gruppe(g,0,2.78,-.72); m.userData.lebendig=true; const r=gruppe(m,0,0,0); SM.markise(r,0,0,0,3.0,.95,SM.GELB,SM.WEISS); verschmelze(r);
  walze(g,.1,.3,SM.HOLZ2,0,2.9,-.7); rohr(g,.34,.16,.26,SM.ROT,0,3.1,-.7,14); ball(g,.31,EIWEISS,0,3.38,-.7,1,1.3,1);
  k.anim.push(t=>{ m.rotation.x=Math.sin(t*2.5)*.035; });
}

const verstecke=[[-15.4,-8.2],[-10.6,-8.4],[-6,-5.8],[0,-8],[1.2,-4.2],[6.4,-7.6],[15,-8.4],[11.4,-6],[8.2,.6],[14,4.6],[10.8,9.4],[3.8,9.8],[-.4,9],[-4.6,5.2],[-9,9.4],[-14,10],[-13.6,5],[-6.4,-2.6],[-11.4,-.8],[1.2,-1.8]];
const gegenstaende=[
  { x:-2.4, z:-8.4, steh:[-2.4,-6.7], kasten:[2.8,1.2], treffer:[2.7,2.8,.8], baue:preistafel },
  { x:3.6, z:-7.2, steh:[3.4,-5.5], r:.5, treffer:[1.8,4.8,.9], baue:marktuhr },
  { x:-9.4, z:-4.6, dreh:.12, steh:[-8.8,-2.7], kasten:[3.3,2.2], treffer:[3.2,1.8,2], baue:apfelkisten },
  { x:-4.4, z:-.8, steh:[-4,.95], kasten:[2.9,1.3], treffer:[3.1,2.9,1.3], baue:marktwaage },
  { x:5.6, z:-1.4, dreh:-.15, steh:[4.9,.45], kasten:[2.5,1.5], treffer:[2.5,1.7,1.6], baue:kartoffelsaecke },
  { x:-12.8, z:-8, dreh:.18, steh:[-12.3,-6.2], kasten:[3.1,.9], treffer:[3.1,3.6,.8], baue:kalender },
  { x:-9.6, z:2.8, dreh:.18, steh:[-8.4,4.7], kasten:[3.4,2], treffer:[3.5,1.9,1.8], baue:bollerwagen },
  { x:9.8, z:3.8, dreh:-.15, steh:[8.9,5.6], kasten:[3.4,1.4], treffer:[3.4,2.1,1.2], baue:kraeutertoepfe },
  { x:12.4, z:-3.2, dreh:-.25, steh:[11,-1.4], kasten:[2.7,1.9], treffer:[2.7,2.1,1.8], baue:blumeneimer },
  { x:-13.4, z:1, dreh:.45, steh:[-12.2,3.05], kasten:[2.8,2.2], treffer:[2.9,3.7,1.6], baue:eierstand }
];

function baue(k){
  /* Kulisse mit weniger Dreiecken (Figuren, Bäume, Häuser) */
  const feinKugel=GEO.sph, feinWalze=GEO.cyl, feinKegel=GEO.cone; GEO.sph=KUERZEL(); GEO.cyl=new THREE.CylinderGeometry(1,1,1,10); GEO.cone=new THREE.ConeGeometry(1,1,8);
  const D=gruppe(k.scene,0,0,0); /* feste Zierteile, am Ende je Farbe zusammengefasst */
  boden(k,D);
  haeuser(k);
  staende(k,D);
  const tuer=vorhang(k,D);
  ausstattung(k,D);
  leben(k,D);
  verschmelze(D); ohneSchatten(D); /* Kulisse ohne Schlagschatten (spart Zeichenaufrufe) */
  GEO.sph=feinKugel; GEO.cyl=feinWalze; GEO.cone=feinKegel;
  /* Rückseite: die ganze hintere Reihe ist gesperrt */
  k.kasten(0,-12.4,36,2.4);
  return { tuer, start:[2.2,1.8] };
}
return { titel:'Der Obststand auf dem Wochenmarkt', himmel:HIMMEL, breite:B, tiefe:T, baue, gegenstaende, verstecke };
})();

/* Raum 2: Die Bäckerei. Warmer Innenraum mit gelbem Putz und Terrakottafliesen, Hängelampen, Fenstern, Steinofen mit Feuer,
   Bäckerin hinter der Theke, Bäcker mit Brotschieber, drehender Knethaken und Dampf.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Steinofen) und 10 (Gewürzregal) sind neu.
   Ausgang: die Backstubentür in der Rückwand links, eine helle Holztür mit rundem Fenster, dahinter die Backstube. */
RAEUME3D.supermarkt[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, BLAU, GELB, ORANGE, BRAUN, BROT, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL } = SM;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-8;                      /* Mitte der Backstubentür */
const SACK=0xe8ddc4, SACK2=0xd6c8a8, TEIG=0xf2dfae, STEIN=0xb0a090, STEIN2=0x8c7c6c, TERRA=0xc06840, ZIEGEL=0xb05030, STAHL=0xaab2bc, WEIDE=0xb8883e, WEIDE2=0x8a6028;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };

/* ---------- Bilder ---------- */
/* Blick aus dem Fenster: Himmel, Häuser, Baum */
function aussichtBild(){
  return bild(256,256,(g)=>{ const v=g.createLinearGradient(0,0,0,180); v.addColorStop(0,'#8ec8f4'); v.addColorStop(1,'#fdf0cc'); g.fillStyle=v; g.fillRect(0,0,256,256);
    g.fillStyle='#ffffff'; [[60,52,22],[84,46,28],[110,56,18],[190,90,16],[208,86,20]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    [[8,150,'#e8a868'],[96,128,'#c8d8a0'],[178,160,'#e8c878']].forEach(([x,y,f])=>{ g.fillStyle=f; g.fillRect(x,y,70,100); g.fillStyle='#b04a30'; g.beginPath(); g.moveTo(x-8,y+2); g.lineTo(x+35,y-36); g.lineTo(x+78,y+2); g.fill(); g.fillStyle='#4a78a8'; g.fillRect(x+12,y+18,16,20); g.fillRect(x+42,y+18,16,20); });
    g.fillStyle='#5a9a3a'; g.beginPath(); g.arc(88,206,28,0,7); g.fill(); g.fillStyle='#8a8278'; g.fillRect(0,232,256,24); });
}
/* Rezeptzettel: Papier mit Ei, Mehltüte, Löffel und Zeilen */
function rezeptBild(){
  return bild(384,480,(g)=>{ g.fillStyle='#fffaee'; g.fillRect(0,0,384,480);
    g.strokeStyle='#c8a878'; g.lineWidth=8; g.strokeRect(6,6,372,468);
    g.fillStyle='#8a3a1a'; g.font='700 58px Andika, Arial, sans-serif'; g.textAlign='center'; g.fillText('Rezept',192,88); g.fillRect(90,106,204,6);
    /* Ei */
    g.fillStyle='#f0d8b0'; g.strokeStyle='#8a6a40'; g.lineWidth=5; g.beginPath(); g.ellipse(80,172,28,38,0,0,7); g.fill(); g.stroke();
    /* Tüte */
    g.fillStyle='#e8d098'; g.beginPath(); g.moveTo(158,212); g.lineTo(166,140); g.lineTo(224,140); g.lineTo(232,212); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#c8502a'; g.fillRect(174,164,42,24);
    /* Löffel */
    g.fillStyle='#b8803c'; g.beginPath(); g.ellipse(308,156,24,30,.5,0,7); g.fill(); g.strokeStyle='#b8803c'; g.lineWidth=12; g.beginPath(); g.moveTo(296,180); g.lineTo(268,214); g.stroke();
    for(let i=0;i<5;i++){ const y=266+i*42; g.fillStyle='#d8602a'; g.beginPath(); g.arc(52,y,8,0,7); g.fill(); g.fillStyle='#6a5a4a'; g.fillRect(76,y-5,i%2?200:260,10); } });
}
/* Getreide-Plakat: vier verschiedene Ähren auf hellem Grund */
function getreideBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#fff3d2'; g.fillRect(0,0,512,384); g.fillStyle='#c89a30'; g.fillRect(0,0,512,46); g.fillStyle='#6aa040'; g.fillRect(0,340,512,44);
    const korn=(x,y,rx,ry,a,f)=>{ g.fillStyle=f; g.beginPath(); g.ellipse(x,y,rx,ry,a,0,7); g.fill(); };
    const halm=(x,f)=>{ g.strokeStyle=f; g.lineWidth=7; g.beginPath(); g.moveTo(x,352); g.lineTo(x,150); g.stroke(); korn(x+17,296,22,6,-.7,'#8aa840'); korn(x-17,262,22,6,.7,'#8aa840'); };
    /* dicke Ähre */
    halm(70,'#a88a28'); for(let i=0;i<6;i++){ korn(57,176-i*19,11,17,-.45,'#e0a828'); korn(83,176-i*19,11,17,.45,'#c88c18'); } korn(70,66,9,16,0,'#e0a828');
    /* lange Ähre mit Grannen */
    halm(194,'#8a8450'); g.strokeStyle='#8a7440'; g.lineWidth=3; for(let i=0;i<8;i++){ [-1,1].forEach(v=>{ const y=186-i*15; korn(194+v*9,y,6,13,v*.35,'#a89458'); g.beginPath(); g.moveTo(194+v*13,y-6); g.lineTo(194+v*38,y-48); g.stroke(); }); }
    /* lockere Rispe */
    halm(318,'#b8a850'); g.strokeStyle='#b8a850'; g.lineWidth=4; [[-38,96],[34,84],[-26,140],[42,132],[-44,182],[30,178],[4,70]].forEach(([a,y])=>{ g.beginPath(); g.moveTo(318,y+34); g.quadraticCurveTo(318+a*.7,y-4,318+a,y+14); g.stroke(); korn(318+a,y+27,9,16,a*.006,'#e8d070'); });
    /* Ähre mit sehr langen Grannen */
    halm(442,'#987028'); g.strokeStyle='#a87820'; g.lineWidth=3; for(let i=0;i<7;i++){ [-1,1].forEach(v=>{ const y=180-i*14; korn(442+v*10,y,8,11,v*.3,'#c07820'); g.beginPath(); g.moveTo(442+v*12,y-4); g.lineTo(442+v*30,y-100+i*2); g.stroke(); }); } });
}
/* Etikett auf dem Mehlsack */
function mehlBild(){
  return bild(256,128,(g)=>{ g.fillStyle='#e8ddc4'; g.fillRect(0,0,256,128); g.strokeStyle='#8a6a3a'; g.lineWidth=7; g.strokeRect(34,14,188,100);
    g.fillStyle='#6a4a20'; g.font='700 60px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('MEHL',128,68); });
}

/* ---------- kleine Backwaren ---------- */
function baguette(par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; ball(g,.11,0xd89438,0,0,0,4.6,.85,1); [-.24,0,.24].forEach(v=>box(g,.04,.025,.16,0xf6dca0,v,.09,0).rotation.y=.6);
}
function brezel(par,x,y,z){
  const g=gruppe(par,x,y,z); g.rotation.x=-1.15;
  [-1,1].forEach(v=>ring(g,.12,.04,0xa85a1a,v*.1,.02,0)); strich(g,[-.14,-.08,0],[.1,.12,.03],.035,0xa85a1a); strich(g,[.14,-.08,0],[-.1,.12,.03],.035,0xa85a1a);
  return g;
}
function hoernchen(par,x,y,z){
  [[-.17,-.05,.07],[-.08,0,.1],[.03,.02,.12],[.13,0,.095],[.2,-.06,.065]].forEach(p=>ball(par,p[2],p[0]===.03?0xe0982c:0xd08424,x+p[0],y,z+p[1]));
}
/* Torte auf einem Fuß */
function torte(par,x,y,z,farbe){
  walze(par,.1,.16,METALL,x,y+.08,z); walze(par,.48,.05,WEISS,x,y+.18,z); walze(par,.38,.3,farbe,x,y+.35,z); walze(par,.39,.07,WEISS,x,y+.52,z);
  for(let i=0;i<6;i++){ const a=i*1.047; ball(par,.065,ROT,x+Math.cos(a)*.26,y+.59,z+Math.sin(a)*.26); }
}
/* Dampfwölkchen, die aufsteigen */
function dampf(k,par,x,y,z,n,hoch,gr){
  const D=[]; for(let i=0;i<n;i++) D.push(hell(ball(par,.1,basis(0xffffff,{transparent:true,opacity:.2,depthWrite:false}),x,y,z)));
  k.anim.push(t=>D.forEach((d,i)=>{ const u=(t*.3+i/n)%1; d.position.set(x+Math.sin(u*6+i*2)*.18,y+u*hoch,z+Math.cos(u*5+i)*.1); d.scale.setScalar((.05+u*.12)*(gr||1)); d.material.opacity=.3*Math.min(1,u*4)*(1-u); }));
}

/* ---------- Ausgang: die Backstubentür ---------- */
function baueTuer(k,sc,hinten){
  /* die Backstube dahinter: Fliesenboden, geflieste Wände, Arbeitstisch mit Teig, Rührschüssel, Lampe */
  const st=gruppe(hinten,0,0,0), Z=HINTEN;
  const fl=SM.fliesenBild([214,226,230],'#8aa0a8',6); fl.wrapS=fl.wrapT=THREE.RepeatWrapping;
  SM.tafel(hinten,fl,11,6.4,AX,3.2,Z-5.2);
  [-1,1].forEach(v=>{ const w=SM.tafel(hinten,fl,5,6.4,AX+v*5.5,3.2,Z-2.7); w.rotation.y=-v*Math.PI/2; });
  hell(box(st,11,.04,4.8,0xd8c8a8,AX,-.012,Z-2.8));
  for(let i=0;i<5;i++) box(st,.04,.01,4.8,0xa89878,AX-4+i*2,.012,Z-2.8);
  /* langer Arbeitstisch */
  box(st,4.6,.16,1.2,HELLHOLZ,AX+.9,1.15,Z-4.3); [-1.3,3.1].forEach(v=>[-.45,.45].forEach(c=>box(st,.16,1.1,.16,HOLZ2,AX+v,.55,Z-4.3+c)));
  [-.4,.15,.7].forEach((v,i)=>ball(st,.28,TEIG,AX+v,1.38,Z-4.3+(i%2)*.2,1,.7,1));
  quer(walze(st,.1,.9,HOLZ,AX+1.7,1.34,Z-4.0)); [-.58,.58].forEach(v=>quer(walze(st,.05,.26,HOLZ3,AX+1.7+v,1.34,Z-4.0)));
  rohr(st,.5,.3,.42,STAHL,AX+2.7,1.44,Z-4.4,16); ball(st,.4,WEISS,AX+2.7,1.62,Z-4.4,1,.35,1);
  /* Fenster in der Backstube und Kellen an der Wand */
  box(st,2.0,1.6,.1,WEISS,AX-1.2,3.2,Z-5.14); box(st,1.75,1.35,.06,mat(0xbfe4ff,{emissive:0x4a6a80}),AX-1.2,3.2,Z-5.08); box(st,.08,1.35,.05,WEISS,AX-1.2,3.2,Z-5.03); box(st,1.75,.08,.05,WEISS,AX-1.2,3.2,Z-5.03);
  quer(walze(st,.05,2.4,HOLZ3,AX+2.0,3.5,Z-5.05)); [1.1,1.7,2.3,2.9].forEach((v,i)=>{ strich(st,[AX+v,3.5,Z-5.0],[AX+v,2.85,Z-5.0],.028,METALL2); ball(st,.14+(i%2)*.05,METALL,AX+v,2.75,Z-5.0,1,1,.45); });
  SM.lampe(st,AX+.6,4.1,Z-3.2,ORANGE,.9);
  verschmelze(st); ohneSchatten(st);
  /* Rahmen aus dunklem Holz mit Steinschwelle und Brezelzeichen */
  const r=gruppe(hinten,AX,0,Z);
  [-1,1].forEach(s=>{ box(r,.42,4.5,.56,HOLZ3,s*1.8,2.25,.2); box(r,.56,.34,.66,STEIN2,s*1.8,.17,.22); });
  box(r,4.2,.44,.6,HOLZ3,0,4.66,.22); box(r,4.4,.12,.68,HOLZ2,0,4.93,.22); box(r,3.2,.06,.8,STEIN,0,.025,.1);
  const br=gruppe(r,0,5.45,.2); br.scale.setScalar(2.1); flach(walze(br,.3,.05,CREME,0,0,-.03)); [-1,1].forEach(v=>ring(br,.1,.035,0xa85a1a,v*.085,.02,.02)); strich(br,[-.13,-.1,.04],[.08,.1,.04],.032,0xa85a1a); strich(br,[.13,-.1,.04],[-.08,.1,.04],.032,0xa85a1a);
  verschmelze(r);
  /* Türblatt: helles Holz, Drehpunkt links, schwingt in die Backstube */
  const bl=lebt(hinten,AX-1.58,0,Z+.06);
  box(bl,3.16,4.4,.18,0xe6bc7c,1.58,2.23,0);
  for(let i=1;i<6;i++) box(bl,.04,4.38,.03,0xb88a50,i*.527,2.23,.1);
  [.35,2.15,4.15].forEach(y=>box(bl,3.0,.2,.07,0xc8985c,1.58,y,.11));
  /* rundes Fenster */
  flach(walze(bl,.66,.06,mat(0xcdeeff,{emissive:0x6a8a98}),1.58,3.15,.13)); ring(bl,.7,.12,HOLZ2,1.58,3.15,.18); box(bl,1.32,.07,.05,HOLZ2,1.58,3.15,.18); box(bl,.07,1.32,.05,HOLZ2,1.58,3.15,.18);
  strich(bl,[1.2,3.35,.18],[1.4,3.58,.18],.03,WEISS);
  box(bl,1.4,.98,.08,HOLZ3,1.58,1.25,.12);
  const schloss=SM.zahlenschloss(bl,1.58,1.15,.27); schloss.scale.setScalar(1.3);
  ball(bl,.14,METALL,2.8,2.0,.2); flach(walze(bl,.06,.14,METALL2,2.8,2.0,.12));
  [.8,3.6].forEach(y=>box(bl,.8,.12,.06,METALL2,.42,y,.17));
  verschmelze(bl);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.2,Z+.7,1.2);
  const licht=new THREE.PointLight(0xfff0cc,.35,9,1.5); licht.position.set(AX,3.4,Z-2.4); sc.add(licht);
  k.kasten(AX,-13.1,4.2,.8); /* geschlossene Tür */
  return ausgang(k,{ name:'Backstubentür', einfach:'Tür zur Back-Stube', steh:[AX+1.5,-11.0], durch:[AX+.2,-15.3],
    treffer:{x:AX,y:2.4,z:-12.95,b:3.9,h:4.8,t:.9}, schildOben:[AX,5.75,-12.4], glanz:[AX,2.2,-12.8],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)); bl.rotation.y=1.75*a*a*(3-2*a); glanz.visible=auf<.05; licht.intensity=.35+.6*auf; } });
}

/* ---------- Wandschmuck ---------- */
function fenster(par,tex,x,z,dreh){
  const g=gruppe(par,x,3.25,z); g.rotation.y=dreh;
  SM.tafel(g,tex,2.3,2.0,0,0,.07);
  [-1.22,0,1.22].forEach(a=>box(g,a?.18:.09,2.2,.14,WEISS,a,0,.12)); [-1.08,.15,1.08].forEach(y=>box(g,2.62,y===.15?.09:.18,.14,WEISS,0,y,.12));
  box(g,2.9,.14,.5,HELLHOLZ,0,-1.24,.27);
  /* rot-weiße Vorhänge */
  [-1,1].forEach(s=>{ for(let i=0;i<4;i++) walze(g,.12,2.0-i*.22,i%2?WEISS:ROT,s*(1.62-i*.17),.18+i*.11,.24); ball(g,.12,GELB,s*1.5,-.35,.34,1.8,.6,.8); });
  quer(walze(g,.06,3.9,HOLZ3,0,1.38,.26)); [-1.95,1.95].forEach(a=>ball(g,.11,GOLD,a,1.38,.26));
  SM.topfblume(g,-.55,-1.17,.32,ROT,.75); SM.topfblume(g,.6,-1.17,.32,GELB,.65);
}
/* Stange mit Töpfen, Kellen und Schneebesen */
function toepfe(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.9,.18,.1,HOLZ2,0,3.9,.08); quer(walze(g,.05,2.7,METALL2,0,3.75,.32));
  [-1.05,.15].forEach((a,i)=>{ strich(g,[a,3.75,.32],[a,3.2,.32],.03,METALL2); flach(walze(g,.42-i*.06,.2,i?STAHL:0xc8763a,a,2.85,.32)); flach(walze(g,.3-i*.05,.06,i?METALL:0xe0965a,a,2.85,.44)); });
  strich(g,[-.4,3.75,.32],[-.4,2.8,.32],.03,HOLZ); ball(g,.17,HOLZ,-.4,2.65,.32,1,1.25,.45);
  strich(g,[.85,3.75,.32],[.85,3.15,.32],.045,ROT); [0,1,2].forEach(i=>{ const r=ring(g,.17,.015,METALL,.85,2.9,.32); r.rotation.y=i*1.05; r.scale.y=1.7; });
  strich(g,[1.25,3.75,.32],[1.25,2.9,.32],.03,METALL2); ball(g,.18,METALL,1.25,2.75,.32,1,.8,.5);
}
/* Schürzen und Kochmützen an Haken */
function schuerzen(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.4,.2,.12,HOLZ2,0,3.7,.08);
  [[-.75,ROT],[.15,BLAU]].forEach(([a,f])=>{ ball(g,.07,GOLD,a,3.65,.2); [-1,1].forEach(v=>strich(g,[a,3.65,.18],[a+v*.2,3.15,.16],.025,f)); box(g,.55,.5,.07,f,a,2.95,.15); box(g,.9,1.0,.07,f,a,2.25,.15); box(g,.5,.28,.03,CREME,a,2.15,.2); });
  walze(g,.24,.3,WEISS,1.0,3.5,.28); ball(g,.31,WEISS,1.0,3.74,.28,1,.65,.8);
}
function uhr(k,par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh;
  flach(walze(g,.62,.1,WEISS,0,0,.07)); ring(g,.62,.08,ROT,0,0,.12);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.035,SCHWARZ,Math.cos(a)*.48,Math.sin(a)*.48,.13); }
  box(g,.06,.34,.03,SCHWARZ,.0,.15,.15); const z1=lebt(g,0,0,.18); box(z1,.04,.48,.02,ROT,0,.2,0);
  k.anim.push(t=>{ z1.rotation.z=-t*.8; });
}
/* Wandbord mit Schüsseln und Milchkrügen */
function geschirrbord(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  [2.15,3.25].forEach(y=>{ box(g,2.8,.11,.6,HELLHOLZ,0,y,.32); [-1.15,1.15].forEach(a=>strich(g,[a,y-.45,.06],[a,y-.05,.45],.05,HOLZ3)); });
  [-.85,.05].forEach((a,i)=>[0,1,2].forEach(j=>rohr(g,.34-j*.02,.22,.12,j%2?WEISS:(i?BLAU:TERRA),a,2.28+j*.12,.34,14)));
  [-.8,.75].forEach((a,i)=>{ rohr(g,.2,.27,.55,i?0x5a9ac8:WEISS,a,3.58,.34,14); ring(g,.14,.035,i?0x5a9ac8:WEISS,a+.28,3.6,.34); });
  rohr(g,.42,.24,.26,GELB,0,3.45,.34,16); rohr(g,.36,.22,.24,0xc8763a,.9,2.34,.34,14);
}

/* ---------- Möbel und Deko am Boden ---------- */
function holzstapel(par,x,z){
  [[3,.2],[2,.55],[1,.9]].forEach(([n,y])=>{ for(let i=0;i<n;i++){ const a=x+(i-(n-1)/2)*.42; flach(walze(par,.2,.75,0x7a5030,a,y,z)); flach(walze(par,.15,.03,0xe8c088,a,y,z+.39)); flach(walze(par,.06,.04,0xc89658,a,y,z+.395)); } });
}
/* Arbeitstisch mit Teig, Nudelholz, Eiern und Ausstechern */
function teigtisch(par,x,z){
  const g=gruppe(par,x,0,z);
  box(g,3.8,.18,1.6,HELLHOLZ,0,1.0,0); [-1.7,1.7].forEach(a=>[-.62,.62].forEach(c=>box(g,.2,.92,.2,HOLZ2,a,.46,c))); box(g,3.4,.1,1.2,HOLZ,0,.35,0);
  box(g,1.5,.02,1.0,0xfbf6ea,-.7,1.1,0); ball(g,.42,TEIG,-1.0,1.2,-.1,1.2,.5,1);
  quer(walze(g,.12,1.0,HOLZ,.05,1.22,.35)); [-.64,.64].forEach(a=>quer(walze(g,.06,.3,HOLZ3,.05+a,1.22,.35)));
  box(g,.7,.12,.5,0xc8a878,1.2,1.15,-.35); [0,1,2].forEach(i=>[0,1].forEach(j=>ball(g,.1,j?0xf6ead0:0xe0b888,1.0+i*.2,1.26,-.47+j*.24,1,1.2,1)));
  [[.45,-.4,ROT],[.75,.35,BLAU],[1.35,.35,GELB]].forEach(([a,c,f])=>flach(ring(g,.17,.035,f,a,1.14,c)));
  rohr(g,.42,.26,.34,0x5a9ac8,0,.58,0,14); rohr(g,.35,.22,.3,TERRA,1.0,.55,.1,14); [0,1,2,3].forEach(i=>walze(g,.3,.05,METALL,-1.0,.44+i*.07,0));
}
function stuhl(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  walze(g,.36,.1,ROT,0,.62,0); [-1,1].forEach(a=>[-1,1].forEach(c=>strich(g,[a*.28,0,c*.28],[a*.2,.6,c*.2],.045,HOLZ3)));
  [-1,1].forEach(a=>strich(g,[a*.25,.62,-.26],[a*.28,1.35,-.34],.045,HOLZ3)); box(g,.68,.24,.08,ROT,0,1.28,-.34);
}
/* kleiner Café-Tisch mit zwei Stühlen, Tassen und Muffins */
function cafetisch(k,par,x,z,deck){
  walze(par,.82,.1,CREME,x,1.0,z); flach(ring(par,.82,.04,deck,x,1.0,z)); walze(par,.1,.95,HOLZ3,x,.5,z); walze(par,.45,.08,HOLZ3,x,.05,z);
  [-1,1].forEach(v=>{ walze(par,.15,.22,deck,x+v*.45,1.16,z+.1); ring(par,.08,.022,deck,x+v*.64,1.17,z+.1); walze(par,.12,.02,0x6a3a1a,x+v*.45,1.275,z+.1); stuhl(par,x+v*1.35,z,-v*Math.PI/2); });
  rohr(par,.15,.11,.2,GELB,x,1.15,z-.3,10); ball(par,.18,0x8a4a22,x,1.29,z-.3,1,.7,1); ball(par,.06,ROT,x,1.44,z-.3);
  k.kasten(x,z,3.5,1.7);
}
/* Küchenschrank mit geschlossenen Türen, darauf Schüssel und Küchenwaage */
function schrank(k,par,x,z,dreh,farbe){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,3.2,1.2,1.0,farbe,0,.65,0); box(g,3.4,.14,1.12,HELLHOLZ,0,1.32,0); box(g,3.1,.1,.9,HOLZ3,0,.05,0);
  [-1.05,0,1.05].forEach(a=>{ box(g,.9,.9,.05,CREME,a,.66,.51); box(g,.7,.7,.04,farbe,a,.66,.535); ball(g,.07,GOLD,a+.25,.72,.58); });
  rohr(g,.5,.28,.4,WEISS,-.9,1.6,0,16); ball(g,.38,TEIG,-.9,1.78,0,1,.45,1); strich(g,[-.8,1.8,.05],[-.35,2.25,.2],.04,HOLZ);
  box(g,.6,.3,.45,ROT,.65,1.54,0); flach(walze(g,.14,.03,WEISS,.65,1.55,.24)); walze(g,.05,.16,METALL2,.65,1.77,0); rohr(g,.4,.24,.14,METALL,.65,1.9,0,14);
  const quer90=Math.abs(Math.sin(dreh))>.5; k.kasten(x,z,quer90?1.15:3.4,quer90?3.4:1.15);
}
/* Spülbecken mit Wasserhahn */
function spuele(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,2.4,1.1,1.0,WEISS,0,.55,0); box(g,2.5,.14,1.1,STAHL,0,1.17,0); box(g,1.2,.04,.7,0x5a6a7a,-.35,1.25,0); box(g,1.1,.03,.6,0x7ac4e8,-.35,1.27,0);
  strich(g,[-.35,1.24,-.42],[-.35,1.85,-.42],.06,METALL2); strich(g,[-.35,1.85,-.42],[-.35,1.8,-.02],.055,METALL2);
  [0,1,2].forEach(i=>flach(walze(g,.28,.05,i%2?CREME:BLAU,.6+i*.17,1.52,0)).rotation.set(0,0,Math.PI/2));
  [-.6,.6].forEach(a=>{ box(g,1.0,.75,.04,0xdfe8ee,a,.55,.51); box(g,.3,.06,.05,METALL2,a,.82,.55); });
  const quer90=Math.abs(Math.sin(dreh))>.5; k.kasten(x,z,quer90?1.15:2.5,quer90?2.5:1.15);
}
/* Kuchentisch mit Tischdecke und zwei Torten */
function kuchentisch(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  box(g,3.0,.12,1.1,WEISS,0,1.0,0); for(let i=0;i<8;i++) box(g,.38,.4,.05,i%2?WEISS:0x6aa8d8,-1.31+i*.375,.78,.55); [-1.3,1.3].forEach(a=>[-.4,.4].forEach(c=>box(g,.14,.96,.14,HOLZ2,a,.48,c)));
  torte(g,-.75,1.06,0,0xf08aa8); torte(g,.7,1.06,0,0x8a4a22);
  const quer90=Math.abs(Math.sin(dreh))>.5; k.kasten(x,z,quer90?1.2:3.1,quer90?3.1:1.2);
}
function milchkanne(par,x,z){
  rohr(par,.32,.36,.8,STAHL,x,.4,z,14); rohr(par,.18,.32,.28,STAHL,x,.94,z,14); walze(par,.22,.12,METALL2,x,1.13,z); [.15,.7].forEach(y=>flach(ring(par,.36,.03,METALL2,x,y,z))); [-1,1].forEach(v=>ring(par,.11,.028,METALL2,x+v*.3,.88,z));
}
function fass(par,x,z){
  rohr(par,.52,.44,.55,HOLZ,x,.28,z,14); rohr(par,.44,.52,.55,HOLZ,x,.83,z,14); [.12,.55,1.0].forEach((y,i)=>flach(ring(par,i===1?.53:.47,.045,DUNKEL,x,y,z))); walze(par,.4,.05,HOLZ2,x,1.12,z);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=SM.huelle(k,{ B,T,H, himmelLicht:0xfff0d8, grund:0x6a4430, staerke:.74, sonne:0xffdcaa, sonneStaerke:.4,
    wandBild:SM.putzBild('#f2d296'), bodenBild:SM.fliesenBild([190,104,68],'#e0c8a8',4), bodenWdh:[7,5.25],
    leiste:HOLZ2, sockel:1.15, sockelFarbe:0xb8603a, oeffnung:{x:AX,b:3.2,h:4.44} });
  sc.background=new THREE.Color(0x1c1008);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand: Balken und Wimpelkette ---------- */
  const dh=gruppe(hinten,0,0,0), Z=HINTEN;
  [-17.75,-11.2,-5.2,-1.3,5.7,11.6,17.75].forEach(x=>{ box(dh,.34,H,.2,HOLZ,x,H/2,Z+.1); box(dh,.56,.24,.3,HOLZ2,x,H-.12,Z+.14); });
  let vor=null;
  for(let i=0;i<60;i++){ const x=-17.4+i*.59; if(Math.abs(x-AX)<2.4 || Math.abs(x-2.2)<1.6 || Math.abs(x+11.2)<.9){ vor=null; continue; }
    const y=5.75-Math.abs(Math.sin(i*.55))*.18, w=kegel(dh,.19,.36,[ROT,WEISS,GELB,0x5a9ac8][i%4],x,y,Z+.24); w.rotation.x=Math.PI; w.scale.z=.04;
    if(vor) strich(dh,vor,[x,y+.18,Z+.24],.018,HOLZ3); vor=[x,y+.18,Z+.24]; }
  uhr(k,dh,-11.2,5.0,Z+.2,0);

  /* ---------- Seitenwände ---------- */
  const aussicht=aussichtBild();
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2;
  [-8.6,-.6,7.6].forEach(z=>fenster(dl,aussicht,LX,z,LD));
  schuerzen(dl,LX,-4.6,LD); toepfe(dl,LX,3.5,LD); geschirrbord(dl,LX,11.4,LD);
  const dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  [-6.4,1.8,9.8].forEach(z=>fenster(dr,aussicht,RX,z,RD));
  toepfe(dr,RX,-10.6,RD); geschirrbord(dr,RX,-2.3,RD); schuerzen(dr,RX,5.8,RD);
  [dh,dl,dr].forEach(g=>{ SM.sparsam(g); ohneSchatten(g); });

  /* ---------- Hängelampen ---------- */
  const lp=gruppe(sc,0,0,0);
  [[-12.6,-9.6,ROT],[-3.2,-9.6,0xc8763a],[7.0,-9.6,0xc8763a],[13.0,-9.6,ROT],[-15.2,-1.0,0xc8763a],[15.2,-.5,0xc8763a],[-15.0,8.0,ROT],[15.0,9.0,ROT]]
    .forEach(([x,z,f])=>SM.lampe(lp,x,5.35,z,f,.9));
  verschmelze(lp); ohneSchatten(lp);

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  holzstapel(v,5.6,-12.8); k.kasten(5.6,-12.8,1.5,.9);
  milchkanne(v,-1.2,-12.7); k.kreis(-1.2,-12.7,.42);
  fass(v,-17.1,-12.5); k.kreis(-17.1,-12.5,.58);
  SM.topfblume(v,17.1,0,-12.6,ROT,1.8); k.kreis(17.1,-12.6,.45);
  /* Seiten */
  spuele(k,v,-17.3,-8.4,Math.PI/2);
  schrank(k,v,-17.3,.4,Math.PI/2,0x5a8a6a);
  fass(v,-17.1,4.0); k.kreis(-17.1,4.0,.58);
  milchkanne(v,-17.2,5.5); k.kreis(-17.2,5.5,.42);
  kuchentisch(k,v,17.3,-8.2,-Math.PI/2);
  schrank(k,v,17.3,-.6,-Math.PI/2,0x5a7ab0);
  milchkanne(v,17.2,2.4); k.kreis(17.2,2.4,.42);
  SM.obstkiste(v,16.9,0,8.4,{ b:1.1, t:1.5, h:.5, art:'apfel', n:12 }); k.kasten(16.9,8.4,1.2,1.6);
  /* vorn (niedrig) */
  teigtisch(v,-11.6,7.2); k.kasten(-11.6,7.2,3.9,1.7);
  SM.obstkiste(v,-14.7,0,8.6,{ b:1.3, t:1.0, h:.45, art:'birne', n:9 }); k.kasten(-14.7,8.6,1.4,1.1);
  cafetisch(k,v,-5.4,10.4,ROT);
  cafetisch(k,v,4.4,10.4,BLAU);
  cafetisch(k,v,12.6,11.0,0x3a9a4a);
  [[-17.0,12.4,GELB],[17.0,12.4,ROT],[-12.4,12.4,0xf07a9a],[-.5,12.5,ORANGE]].forEach(([x,z,f])=>{ SM.topfblume(v,x,0,z,f,1.7); k.kreis(x,z,.45); });
  SM.sparsam(v);
  /* Schatten nur von den großen Möbelteilen (weniger Zeichenaufrufe) */
  const gross=[HOLZ,HOLZ2,HELLHOLZ,WEISS,CREME,0x5a8a6a,0x5a7ab0].map(c=>mat(c));
  v.children.forEach(m=>{ if(m.isMesh && gross.indexOf(m.material)<0) m.castShadow=false; });

  /* gestreifter Läufer vor der Theke */
  const matte=gruppe(sc,0,0,0);
  [[0x9a3a2a,6.0,1.5,.012],[CREME,5.8,1.1,.016],[0x3a6a8a,5.8,.7,.02],[CREME,5.8,.22,.024]].forEach(([f,b,t,y])=>hell(box(matte,b,.008,t,f,6.4,y,4.5)));
  /* Mehlstaub und Krümel (flach, nicht fest) */
  const kr=[]; for(let i=0;i<110;i++){ const nahMehl=i<60; const x=nahMehl?-13.6+(zufall()-.5)*5:-10.0+(zufall()-.5)*5, z=nahMehl?-3.6+(zufall()-.5)*3.6:1.0+(zufall()-.5)*3.6; kr.push([x,.014,z,.04+zufall()*.07,.008,.04+zufall()*.07,i%3?0xf8f0e0:0xead8b8,zufall()*3]); }
  SM.viele(sc,GEO.box,kr);

  /* ---------- Licht: Ofenfeuer und zwei warme Raumlichter (mit der Türlampe vier Punktlichter) ---------- */
  flacker(k,2.2,2.0,-10.0,0xff7a20,.95,11);
  flacker(k,-11.5,4.4,-1.0,0xffc880,.3,16); flacker(k,10.5,4.4,0,0xffc880,.3,16);

  /* ---------- Leben: Bäckerin an der Theke, Bäcker mit Brotschieber ---------- */
  const leute=gruppe(sc,0,0,0);
  SM.person(k,leute,5.6,.5,-.1,{ rock:true, farbe:ROT, schuerze:WEISS, haar:0x7a4018, kochmuetze:true, winkt:true, phase:1 }); k.kreis(5.6,.5,.55);
  const baecker=SM.person(k,leute,5.8,-9.0,-.75,{ farbe:0xf4f0e8, hose:0x4a5a78, schuerze:0x5a8ac8, haar:0x3a2414, haut:0xd89868, kochmuetze:true, gr:1.06, phase:3 }); k.kreis(5.8,-9.0,.6); k.kreis(5.0,-7.9,.4);
  /* Brotschieber in der Hand */
  const sch=gruppe(baecker.armR,.16,-.6,.02); strich(sch,[0,0,-.4],[0,-.05,.95],.04,HOLZ2); box(sch,.55,.06,.65,HELLHOLZ,0,-.06,1.25); ball(sch,.2,BRAUN,0,.08,1.25,1.1,.65,1.25); verschmelze(sch);

  /* kleine Teile der Figuren werfen keinen Schatten */
  leute.children.forEach(f=>{ const rumpf=f.children[0]; if(rumpf) rumpf.children.slice(1).forEach(ohneSchatten); });

  return { tuer, start:[-2.0,3.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.6,-10.6],[-11.4,-8.2],[-3.0,-8.0],[-.8,-10.0],[7.6,-8.0],[14.0,-9.2],[15.2,-3.6],[-15.6,-5.8],[-6.4,-1.8],[-2.6,-5.4],
  [2.4,-3.6],[13.4,-1.0],[-14.8,3.2],[-7.4,3.4],[1.2,1.4],[10.2,1.4],[15.4,6.6],[-8.0,8.0],[.2,7.6],[8.4,8.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.4, z:-12.9, steh:[-14.2,-11.0], kasten:[4.4,1.2], treffer:[4.4,4.2,1.2], baue(g){ /* 1 Brotregal */
      const F=0x8a5428;
      box(g,4.3,3.9,.1,HOLZ3,0,1.95,-.45); [-2.15,2.15].forEach(a=>box(g,.2,4.0,1.0,F,a,2.0,0));
      box(g,4.7,.24,1.15,F,0,4.05,0); box(g,4.4,.5,.16,F,0,.25,.42);
      [.55,1.55,2.55].forEach((y,e)=>{ box(g,4.15,.12,.95,HELLHOLZ,0,y,0); box(g,4.15,.16,.07,F,0,y+.04,.48);
        if(e===2) [-1.45,-.48,.48,1.45].forEach((a,i)=>{ ball(g,.38,i%2?BRAUN:0xc8903c,a,y+.34,.08,1.15,.75,1); [-.1,.12].forEach(c=>box(g,.05,.03,.4,0xf2d494,a+c,y+.63,.08).rotation.y=.4); });
        else if(e===1) [-1.35,0,1.35].forEach((a,i)=>{ ball(g,.3,i%2?0xa86420:BRAUN,a,y+.3,.1,1.9,.8,1.05); [-.24,0,.24].forEach(c=>box(g,.06,.03,.46,0xf2d494,a+c,y+.545,.1).rotation.y=.5); });
        else [0,1,2].forEach(i=>{ baguette(g,-1.05,y+.16,-.22+i*.28,0); baguette(g,1.05,y+.16,-.22+i*.28,0); }); });
      [-1.2,0,1.2].forEach(a=>{ brezel(g,a,3.5,.28).rotation.x=0; strich(g,[a,3.75,.28],[a,3.6,.28],.015,CREME); }); quer(walze(g,.04,3.6,HOLZ3,0,3.75,.28)); ohneSchatten(g); } },
  { x:-3.4, z:HINTEN, wand:'hinten', steh:[-3.4,-11.3], kasten:[2.4,.8], treffer:[2.5,3.1,.8], trefferY:1.4, baue(g){ /* 2 Rezeptzettel */
      box(g,2.36,2.86,.06,HOLZ,0,2.95,.07);
      SM.tafel(g,rezeptBild(),2.05,2.56,0,2.95,.12);
      ball(g,.15,ROT,0,4.28,.2,1,1,.7); ball(g,.05,WEISS,-.05,4.33,.3);
      /* Kochlöffel hängt darunter */
      strich(g,[-.55,1.62,.15],[.4,1.62,.15],.05,HELLHOLZ); ball(g,.15,HELLHOLZ,.55,1.62,.15,1.3,1,.45); ohneSchatten(g); } },
  { x:-13.6, z:-4.2, steh:[-12.4,-2.0], kasten:[3.2,1.8], treffer:[3.2,2.8,1.8], baue(g){ /* 3 Mehlsäcke */
      const tex=mehlBild();
      const sack=(x,y,z,f)=>{ const s=gruppe(g,x,y,z);
        rohr(s,.62,.66,.85,f,0,.45,0,18); ball(s,.66,f,0,.18,0,1,.3,1); ball(s,.62,f,0,.87,0,1,.38,1);
        rohr(s,.2,.34,.2,f,0,1.12,0,12); flach(ring(s,.21,.05,0x9a7030,0,1.2,0)); rohr(s,.32,.19,.2,SACK2,0,1.32,0,12); ball(s,.22,WEISS,0,1.41,0,1,.3,1);
        const e=new THREE.Mesh(new THREE.CylinderGeometry(.655,.675,.56,16,1,true,-.75,1.5),new THREE.MeshLambertMaterial({map:tex})); e.position.set(0,.5,0); s.add(e); return s; };
      sack(-.75,0,0,SACK); sack(.7,0,.12,SACK2); sack(0,1.2,-.35,SACK).scale.setScalar(.92);
      /* Mehlschaufel und etwas verschüttetes Mehl */
      ball(g,.42,WEISS,.1,.03,.72,1.5,.28,.7); const s=gruppe(g,.3,.2,.72); s.rotation.z=.18; rohr(s,.2,.2,.4,METALL,0,0,0,12).rotation.z=Math.PI/2; quer(walze(s,.06,.4,HOLZ2,.38,0,0)); ball(s,.17,WEISS,-.08,.1,0,1.2,.6,1); } },
  { x:-10.0, z:1.0, steh:[-9.4,3.3], kasten:[3.0,2.1], treffer:[3.0,3.6,2.1], baue(g,k){ /* 4 Knetmaschine */
      const F=0xd84a3a;
      box(g,2.7,.35,1.8,DUNKEL,0,.18,0); box(g,.85,2.6,1.3,F,-.9,1.6,-.15); box(g,2.2,.7,1.2,F,-.2,3.05,-.15); quer(walze(g,.36,2.2,F,-.2,3.38,-.15)).scale.z=1.55; ball(g,.4,F,.9,3.05,-.15,.7,.9,1.5);
      flach(walze(g,.16,.08,0x40c060,-.9,2.4,.53)); flach(walze(g,.16,.08,GELB,-.9,1.95,.53)); box(g,.55,.35,.05,WEISS,-.9,1.35,.52);
      /* Edelstahlschüssel mit Teig */
      walze(g,.5,.3,METALL2,.45,.5,0); rohr(g,1.0,.65,1.05,mat(0xc0c8d2,{side:THREE.DoubleSide}),.45,1.15,0,24,true); walze(g,.66,.05,STAHL,.45,.65,0); flach(ring(g,1.01,.08,METALL,.45,1.68,0)); box(g,.5,.16,.3,METALL2,-.45,1.3,0);
      const teig=lebt(g,.45,1.4,0); walze(teig,.85,.2,TEIG,0,0,0); [[-.4,.2,.32],[.35,-.25,.4],[.3,.4,.25]].forEach(([a,c,r])=>ball(teig,r,TEIG,a,.1,c,1,.65,1));
      /* drehender Knethaken */
      walze(g,.28,.2,METALL2,.45,2.65,0);
      const hak=lebt(g,.45,2.55,0); walze(hak,.09,.55,METALL,0,-.2,0);
      const P=[]; for(let i=0;i<=10;i++){ const a=i*.75, r=.1+Math.sin(i/10*Math.PI*.8)*.38; P.push([Math.cos(a)*r,-.4-i*.09,Math.sin(a)*r]); }
      for(let i=0;i<10;i++){ strich(hak,P[i],P[i+1],.08,METALL); ball(hak,.08,METALL,P[i+1][0],P[i+1][1],P[i+1][2]); }
      k.anim.push(t=>{ hak.rotation.y=t*3.2; teig.rotation.y=t*.7; });
      /* durchsichtig, wenn die Figur dahinter steht */
      verschmelze(g); k.verdecker(g,-10.0,1.0,1.5); } },
  { x:6.4, z:2.4, steh:[6.4,4.5], kasten:[5.4,1.7], treffer:[5.4,2.5,1.7], baue(g,k){ /* 5 Brottheke */
      box(g,5.2,1.1,1.5,0xc88a48,0,.55,0); box(g,5.4,.14,1.68,HOLZ2,0,1.17,0); box(g,5.25,.16,1.55,HOLZ3,0,.08,0);
      for(let i=0;i<5;i++){ box(g,.8,.7,.06,CREME,-2.0+i,.6,.76); ring(g,.2,.05,0xa85a1a,-2.0+i,.6,.81); }
      /* Auslage unter Glas */
      box(g,5.0,.05,1.3,WEISS,0,1.27,0);
      [-1.95,-1.5].forEach(a=>[-.3,.25].forEach(c=>hoernchen(g,a,1.39,c)));
      [-.75,-.2].forEach(a=>[-.3,.3].forEach(c=>brezel(g,a,1.37,c)));
      [0,1,2].forEach(i=>baguette(g,.7,1.4,-.35+i*.35,0));
      [1.65,2.15].forEach(a=>[-.3,.28].forEach(c=>{ ball(g,.23,BRAUN,a,1.45,c,1,.75,1.2); box(g,.04,.03,.3,0xf2d494,a,1.625,c); }));
      [-2.55,2.55].forEach(a=>[-.68,.68].forEach(c=>box(g,.08,.75,.08,METALL,a,1.6,c))); [-.68,.68].forEach(c=>box(g,5.18,.07,.08,METALL,0,1.98,c)); [-2.55,2.55].forEach(a=>box(g,.08,.07,1.36,METALL,a,1.98,0));
      const glas=basis(0xcfeaff,{transparent:true,opacity:.16,depthWrite:false});
      hell(box(g,5.05,.7,.03,glas,0,1.6,.69)); hell(box(g,5.05,.03,1.34,glas,0,1.99,0)); } },
  { x:8.4, z:HINTEN, wand:'hinten', steh:[8.4,-11.3], kasten:[4.0,.8], treffer:[4.0,3.3,.8], trefferY:1.4, baue(g){ /* 6 Getreide-Plakat */
      SM.tafel(g,getreideBild(),3.6,2.7,0,3.1,.14);
      [-1.87,1.87].forEach(a=>box(g,.16,2.98,.14,HOLZ2,a,3.1,.13)); [1.68,4.52].forEach(y=>box(g,3.9,.16,.14,HOLZ2,0,y,.13));
      [-1.87,1.87].forEach(a=>[1.68,4.52].forEach(y=>ball(g,.11,GOLD,a,y,.22))); ohneSchatten(g); } },
  { x:13.0, z:5.0, steh:[11.1,6.3], r:1.25, treffer:[2.7,2.4,2.4], baue(g,k){ /* 7 Brötchenkorb */
      walze(g,.95,.14,HOLZ,0,.62,0); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.78; strich(g,[Math.cos(a)*.85,0,Math.sin(a)*.85],[Math.cos(a)*.6,.58,Math.sin(a)*.6],.09,HOLZ2); });
      rohr(g,1.2,.82,.72,WEIDE,0,1.05,0,22); [[.86,.76],[1.02,.98],[1.2,1.21]].forEach(([r,y])=>flach(ring(g,r,.06,WEIDE2,0,y===1.21?1.4:y,0)));
      for(let i=0;i<18;i++){ const a=i*Math.PI/9; strich(g,[Math.cos(a)*.84,.72,Math.sin(a)*.84],[Math.cos(a)*1.2,1.4,Math.sin(a)*1.2],.035,WEIDE2); }
      walze(g,1.1,.04,CREME,0,1.38,0);
      const broetchen=(x,y,z,i)=>{ ball(g,.3,i%2?0xe0a444:0xd08c30,x,y,z,1.1,.72,1); box(g,.36,.03,.06,0xf8e0a8,x,y+.215,z).rotation.y=i*.9; };
      for(let i=0;i<9;i++){ const a=i*Math.PI*2/9; broetchen(Math.cos(a)*.78,1.5,Math.sin(a)*.78,i); }
      for(let i=0;i<5;i++){ const a=i*1.256+.4; broetchen(Math.cos(a)*.4,1.72,Math.sin(a)*.4,i+1); }
      broetchen(0,1.95,0,2);
      const henkel=ring(g,1.2,.08,WEIDE2,0,1.4,-.15,Math.PI); henkel.rotation.x=-.12;
      dampf(k,g,0,2.1,0,3,.8,.9); } },
  { x:9.0, z:-3.8, steh:[8.4,-1.6], kasten:[2.6,1.7], treffer:[2.6,3.6,1.7], baue(g,k){ /* 8 Backblechwagen */
      [-1.15,1.15].forEach(a=>[-.65,.65].forEach(c=>{ walze(g,.07,3.1,STAHL,a,1.75,c); flach(walze(g,.17,.12,SCHWARZ,a,.17,c)); }));
      [-.65,.65].forEach(c=>{ box(g,2.38,.1,.1,STAHL,0,3.32,c); box(g,2.38,.1,.1,STAHL,0,.34,c); });
      [-1.15,1.15].forEach(a=>box(g,.1,.1,1.4,STAHL,a,3.32,0));
      [.65,1.35,2.05,2.75].forEach((y,e)=>{ box(g,2.25,.06,1.25,0x5a626c,0,y,0); box(g,2.25,.12,.06,METALL,0,y+.02,.64);
        [-.78,-.26,.26,.78].forEach((a,i)=>[-.3,.28].forEach(c=>{ if(e%2) brezel(g,a,y+.1,c); else { ball(g,.21,(i+e)%3?0xe0a444:0xc07c28,a,y+.17,c,1.05,.7,1.1); box(g,.24,.025,.045,0xf8e0a8,a,y+.32,c); } })); });
      dampf(k,g,-.3,3.05,.1,4,1.0,1); 
      verschmelze(g); k.verdecker(g,9.0,-3.8,1.3); } },
  { x:2.2, z:-12.2, steh:[1.8,-9.7], kasten:[4.7,2.6], treffer:[4.7,4.6,2.6], baue(g,k){ /* 9 Steinofen */
      /* Sockel aus Steinen mit Holzfach */
      box(g,4.5,1.15,2.3,STEIN,0,.58,0); box(g,4.75,.2,2.5,STEIN2,0,1.24,0);
      for(let r=0;r<2;r++) for(let i=0;i<6;i++){ const a=-1.88+i*.75+(r%2)*.1; if(Math.abs(a)<1.0) continue; box(g,.62,.44,.1,(i+r)%2?STEIN2:0xc4b4a0,a,.3+r*.5,1.17); }
      box(g,1.8,.8,.06,0x241410,0,.52,1.17);
      [[-.55,.28],[0,.28],[.55,.28],[-.28,.63],[.28,.63]].forEach(([a,y])=>{ flach(walze(g,.21,.2,0x7a5030,a,y,1.22)); flach(walze(g,.15,.03,0xe8c088,a,y,1.33)); });
      /* Kuppel und Vorderwand aus Ziegeln */
      const zt=SM.ziegelBild([182,84,52]); zt.wrapS=zt.wrapT=THREE.RepeatWrapping; zt.repeat.set(3,1.5);
      const kuppel=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({map:zt})); kuppel.scale.set(2.15,2.35,1.04); kuppel.position.set(0,1.33,-.1); kuppel.castShadow=true; g.add(kuppel);
      box(g,2.9,1.2,.35,ZIEGEL,0,1.93,.82); flach(walze(g,1.45,.35,ZIEGEL,0,2.4,.82));
      /* Feuerloch mit Steinbogen */
      box(g,1.9,.85,.04,0x1c0c06,0,1.76,1.02); const bogen=new THREE.Mesh(new THREE.CircleGeometry(.95,24,0,Math.PI),basis(0x2c1006)); bogen.position.set(0,2.18,1.045); g.add(bogen);
      for(let i=0;i<=8;i++){ const a=i*Math.PI/8, q=box(g,.34,.3,.2,i%2?STEIN:0xd0c0a8,Math.cos(a)*1.1,2.18+Math.sin(a)*1.1,1.08); q.rotation.z=a-Math.PI/2; }
      [-1.1,1.1].forEach(a=>[0,1].forEach(i=>box(g,.3,.38,.2,i?STEIN:0xd0c0a8,a,1.54+i*.42,1.08)));
      /* Glut, Scheite und Flammen */
      [-.6,-.2,.2,.6].forEach((a,i)=>ball(g,.17,basis(i%2?0xff5a10:0xff8a18),a,1.42,1.12,1.3,.55,.7));
      [-1,1].forEach(s=>strich(g,[-.65*s,1.4,1.14],[.5*s,1.62,1.14],.09,0x4a2a14));
      const flammen=[[-.55,.8,0xff6a10],[-.2,1.15,0xff9418],[.18,.95,0xff7a14],[.52,.75,0xffa020],[-.04,.7,0xffe058],[.34,.55,0xffd040],[-.38,.5,0xffd848]]
        .map(([a,hh,f],i)=>{ const q=lebt(g,a,1.45,1.16+(i>3?.07:0)); const m=hell(kegel(q,.22,hh,basis(f),0,hh/2,0)); m.scale.z=.1; return q; });
      k.anim.push(t=>flammen.forEach((q,i)=>{ q.scale.y=.82+Math.sin(t*(9+i*1.3)+i*2)*.2+Math.sin(t*17+i)*.07; q.rotation.z=Math.sin(t*(5+i*.6)+i*1.3)*.15; }));
      schein(g,'rgba(255,140,40,.45)',0,1.9,1.4,3.2);
      /* Schornstein */
      box(g,.95,3.0,.8,ZIEGEL,0,4.7,-.5); [3.9,4.9,5.9].forEach(y=>box(g,1.12,.16,.95,STEIN2,0,y,-.5));
      box(g,3.2,.14,.8,HOLZ2,0,3.92,.7); [-1.1,-.5].forEach((a,i)=>{ rohr(g,.2,.26,.4,i?GELB:BLAU,a,4.19,.75,12); }); ball(g,.28,BRAUN,.9,4.17,.75,1.3,.7,.9);
      dampf(k,g,0,3.0,1.35,4,1.1,1.2); } },
  { x:14.4, z:-12.95, steh:[14.0,-11.0], kasten:[3.2,1.1], treffer:[3.2,4.3,1.1], baue(g){ /* 10 Gewürzregal */
      const F=0x3a7a6a;
      box(g,3.0,3.9,.1,0xf2e4c0,0,2.15,-.4); [-1.52,1.52].forEach(a=>box(g,.16,4.1,.85,F,a,2.05,0)); box(g,3.4,.2,1.0,F,0,4.15,0);
      box(g,3.0,.85,.8,F,0,.45,0); [-.75,.75].forEach(a=>{ box(g,1.3,.6,.05,0x5aa08a,a,.45,.42); ball(g,.07,GOLD,a-(a<0?-.45:.45),.5,.48); });
      const W=[0xd8301a,0xf0a010,0x4a8a2a,0x7a4018,0xe8d020,0x9a2a5a,0xe86018,0x2a2a1a];
      [.93,1.75,2.57,3.37].forEach((y,e)=>{ box(g,2.95,.1,.75,HELLHOLZ,0,y,0);
        if(e<3) for(let i=0;i<5;i++){ const a=-1.12+i*.56, f=W[(i+e*3)%W.length]; walze(g,.2,.4,f,a,y+.25,.08); walze(g,.215,.06,METALL,a,y+.07,.08); walze(g,.215,.1,HOLZ2,a,y+.5,.08); box(g,.24,.16,.03,CREME,a,y+.22,.285); ball(g,.04,f,a,y+.22,.31,1,1,.4); }
        else [-.95,0,.95].forEach((a,i)=>{ rohr(g,.34,.22,.24,[TERRA,0xe8e0d0,TERRA][i],a,y+.17,.08,14); ball(g,.27,[0xd8301a,0xf0b010,0x4a8a2a][i],a,y+.3,.08,1,.55,1); }); });
      /* Kräuterbündel an der Seite */
      [-1.0,-.35,.35,1.0].forEach((a,i)=>{ strich(g,[a,4.05,.5],[a,3.9,.52],.015,CREME); for(let j=0;j<4;j++){ const b=ball(g,.08,i%2?LAUB:LAUB3,a+(j-1.5)*.07,3.74-(j%2)*.07,.53,.45,1.5,.45); b.rotation.z=(j-1.5)*.3; } }); ohneSchatten(g); } }
];

return { titel:'Die Bäckerei', breite:B, tiefe:T, oben:['28,16,8','70,44,22','128,90,48'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Die Supermarkt-Kasse. Heller, kühler Innenraum mit Fliesen, Leuchtröhren, grünem Wandband,
   Regalreihen an den Rändern, Obst- und Gemüseecke rechts, laufendem Kassenband, Kassierer und Kundschaft mit Einkaufswagen.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Pfandautomat) und 10 (Kühlregal) sind neu.
   Ausgang: die Glas-Schiebetür zum Lager in der Mitte der Rückwand, zwei Flügel fahren auseinander. */
RAEUME3D.supermarkt[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ROT, GRUEN, DUNKELGRUEN, BLAU, GELB, ORANGE, BRAUN, BROT, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, LAUB, LAUB3 } = SM;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const HELLGRAU=0xdde4e8, GRAU=0xb4bec6, BLASSBLAU=0xcfe6f4, LILA=0x8a5ab0, ROSA=0xf07a9a, TUERKIS=0x2aa8a0;
const BUNT=[ROT,GELB,ORANGE,GRUEN,LILA,TUERKIS,ROSA,BRAUN];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const leucht=(c,staerke)=>mat(c,{emissive:staerke||0x8a9298});

/* ---------- Bilder ---------- */
/* Schrift im grünen Wandband */
function wortBild(text){
  return bild(512,128,(g)=>{ g.fillStyle='#2f8a46'; g.fillRect(0,0,512,128); g.fillStyle='#ffffff'; g.font='700 82px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,256,68,490); });
}
/* Angebotsschild: gelb, großes Wort, roter Prozentkreis */
function angebotBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#f8d040'; g.fillRect(0,0,512,384); g.strokeStyle='#a87010'; g.lineWidth=16; g.strokeRect(8,8,496,368);
    g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#c8241a'; g.font='700 98px Andika, Arial, sans-serif'; g.fillText('ANGEBOT',256,92,460);
    g.beginPath(); g.arc(142,256,90,0,7); g.fill(); g.fillStyle='#ffffff'; g.font='700 118px Andika, Arial, sans-serif'; g.fillText('%',142,262);
    g.fillStyle='#c8241a'; [[200,230],[256,230],[312,180]].forEach(([y,w])=>g.fillRect(262,y,w,26)); });
}
/* Ernährungskreis: fünf bunte Felder mit einfachen Zeichnungen */
function kreisBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,512);
    const W=a=>(a-90)*Math.PI/180, F=[['#5ab0e8',0,70],['#6ac04a',70,170],['#f0c040',170,260],['#e89040',260,310],['#e86a6a',310,360]];
    F.forEach(([f,a,b])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(256,256); g.arc(256,256,238,W(a),W(b)); g.closePath(); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=9; g.stroke(); });
    const P=(a,r)=>[256+Math.cos(W(a))*r,256+Math.sin(W(a))*r];
    const rund=(x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
    /* Wasser: Glas */
    let [x,y]=P(35,160); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(x-32,y-44); g.lineTo(x+32,y-44); g.lineTo(x+23,y+44); g.lineTo(x-23,y+44); g.fill(); g.fillStyle='#2a78c8'; g.fillRect(x-24,y-12,48,48);
    /* Obst und Gemüse */
    [x,y]=P(100,165); rund(x,y,34,'#d83a2a'); g.fillStyle='#3a6a1a'; g.fillRect(x-3,y-50,7,22);
    [x,y]=P(142,165); g.fillStyle='#f28a1a'; g.beginPath(); g.moveTo(x-22,y-30); g.lineTo(x+22,y-30); g.lineTo(x,y+48); g.fill(); g.fillStyle='#2f7a2a'; g.fillRect(x-18,y-52,9,24); g.fillRect(x-4,y-58,9,30); g.fillRect(x+10,y-52,9,24);
    /* Brot */
    [x,y]=P(215,160); g.fillStyle='#a8641a'; g.beginPath(); g.ellipse(x,y,58,36,0,0,7); g.fill(); g.strokeStyle='#f8dca0'; g.lineWidth=8; [-24,0,24].forEach(v=>{ g.beginPath(); g.moveTo(x+v-8,y-18); g.lineTo(x+v+8,y+10); g.stroke(); });
    /* Milch */
    [x,y]=P(285,165); g.fillStyle='#ffffff'; g.fillRect(x-22,y-24,44,66); g.beginPath(); g.moveTo(x-22,y-24); g.lineTo(x,y-48); g.lineTo(x+22,y-24); g.fill(); g.fillStyle='#2a78c8'; g.fillRect(x-22,y-4,44,20);
    /* Nüsse und Öl */
    [x,y]=P(335,170); rund(x-12,y,18,'#8a5a20'); rund(x+18,y+14,15,'#a8742a');
    rund(256,256,58,'#ffffff'); rund(256,262,28,'#d83a2a'); g.fillStyle='#3a6a1a'; g.fillRect(253,218,7,22); });
}
/* Zeichen am Pfandautomaten: Flasche mit Pfeilen im Kreis */
function pfandBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,512,256); g.fillStyle='#1f6a34'; g.font='700 78px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('PFAND',336,128,320);
    g.strokeStyle='#2f9a4a'; g.lineWidth=18; [0,Math.PI].forEach(a=>{ g.beginPath(); g.arc(96,128,76,a+.35,a+2.7); g.stroke(); const w=a+2.7, x=96+Math.cos(w)*76, y=128+Math.sin(w)*76; g.save(); g.translate(x,y); g.rotate(w+Math.PI/2); g.fillStyle='#2f9a4a'; g.beginPath(); g.moveTo(30,0); g.lineTo(-8,-26); g.lineTo(-8,26); g.fill(); g.restore(); });
    g.fillStyle='#1f6a34'; g.fillRect(76,108,40,70); g.fillRect(87,74,18,36); });
}

/* ---------- Waren für die Deko-Regale (bewusst ohne Dosen und Flaschen) ---------- */
const nudeln=(g,b,i,y)=>{ for(let x=-b/2+.3,n=0;x<b/2-.2;x+=.42,n++){ const c=BUNT[(n+i*3)%BUNT.length], h=.38+((n+i)%3)*.07; box(g,.32,h,.26,c,x,y+h/2,.08); box(g,.22,.14,.02,CREME,x,y+h*.55,.22); } };
const tueten=(g,b,i,y)=>{ for(let x=-b/2+.34,n=0;x<b/2-.25;x+=.48,n++){ const c=BUNT[(n*2+i+1)%BUNT.length]; ball(g,.2,c,x,y+.2,.08,1,1,.7); box(g,.24,.07,.07,c,x,y+.41,.08); ball(g,.08,CREME,x,y+.2,.2,1,1,.3); } };
const brote=(g,b,i,y)=>{ for(let x=-b/2+.4,n=0;x<b/2-.3;x+=.6,n++) SM.frucht(g,(n+i)%2?'brot':'broetchen',x,y+.16,.08,1.15); };
const rollen=(g,b,i,y)=>{ for(let x=-b/2+.45,n=0;x<b/2-.35;x+=.72,n++){ const c=[0xbfe0f4,0xf4d0dc,0xd8f0c8][(n+i)%3]; box(g,.62,.44,.34,c,x,y+.22,.06); [-.15,.15].forEach(v=>{ box(g,.22,.3,.03,WEISS,x+v,y+.22,.24); }); } };
/* Deko-Regal an einer Wand: Waren wechseln von Boden zu Boden */
function dekoRegal(par,x,z,dreh,b,h,start){
  const W=[nudeln,tueten,rollen,brote];
  return SM.regal(par,x,z,dreh,{ b, h:h||3.4, t:.8, boeden:3, farbe:HELLGRAU, ware:(g,br,i,y)=>W[(i+(start||0))%4](g,br,i,y) });
}
/* niedriges Doppelregal im Raum (zwei Seiten), Länge entlang x */
function gondel(k,par,x,z,b,start){
  [0,Math.PI].forEach((d,s)=>{ SM.regal(par,x,z+(s?-.36:.36),d,{ b, h:1.75, t:.65, boeden:2, farbe:HELLGRAU, ware:(g,br,i,y)=>[nudeln,tueten,rollen][(i+s+start)%3](g,br,i,y) }); });
  box(par,b+.1,.12,1.46,GRUEN,x,1.8,z);
  k.kasten(x,z,b+.1,1.45);
}
/* schräger Obst- und Gemüsetisch, Länge entlang x, Vorderseite +z */
function obsttisch(par,x,z,dreh,arten){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const b=arten.length*1.3;
  [-1,1].forEach(v=>[-.4,.4].forEach(w=>box(g,.14,w<0?1.15:.75,.14,HOLZ2,v*(b/2-.1),w<0?.575:.375,w)));
  box(g,b,.3,.1,DUNKELGRUEN,0,.55,.5);
  arten.forEach((a,i)=>SM.obstkiste(g,-b/2+.65+i*1.3,.86,0,{ b:1.24,t:.95,h:.28,art:a,n:a==='moehre'||a==='banane'?8:a==='kuerbis'?4:9,schraeg:.3 }));
}
function topfpflanze(par,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.5,.36,.75,0x8a929a,0,.38,0,14); walze(g,.45,.04,HOLZ3,0,.76,0);
  [[0,1.5,0,.5],[-.3,1.15,.1,.36],[.32,1.2,-.05,.36],[.05,1.9,0,.3]].forEach(([x,y,z,r],i)=>ball(g,r,i%2?SM.LAUB2:LAUB,x,y,z)); walze(g,.07,.7,HOLZ2,0,1.0,0);
}

/* ---------- Ausgang: die Glas-Schiebetür zum Lager ---------- */
function baueTuer(k,sc,hinten){
  /* Blick ins Lager */
  const lager=gruppe(hinten,0,0,0);
  hell(box(lager,9.4,.04,4.6,0x8a9098,0,-.01,HINTEN-2.3));
  box(lager,9.4,H,.2,0x6a7682,0,H/2,HINTEN-4.6);
  [-1,1].forEach(v=>box(lager,.2,H,4.2,0x7a8692,v*4.7,H/2,HINTEN-2.5));
  [-2.25,2.25].forEach((x,s)=>{ SM.regal(lager,x,HINTEN-3.9,0,{ b:3.9, h:4.2, t:.9, boeden:4, farbe:ORANGE, ware:(g,br,i,y)=>{ for(let n=0;n<4;n++) SM.karton(g,-br/2+.5+n*.95,y,.05,.72,.4+((n+i+s)%3)*.14,.6,(n%2?.06:-.05)); } }); });
  [[-3.4,-1.6],[3.5,-1.8]].forEach(([x,dz])=>{ SM.palette(lager,x,HINTEN+dz,1.5,1.3); SM.karton(lager,x,.17,HINTEN+dz,1.1,.8,.9,.1); SM.karton(lager,x+.1,.97,HINTEN+dz,.8,.55,.7,-.2); });
  SM.sparsam(lager); ohneSchatten(lager);
  /* Rahmen */
  const r=gruppe(hinten,0,0,HINTEN);
  [-1,1].forEach(v=>{ box(r,.3,4.5,.55,METALL2,v*2.24,2.25,.18); box(r,.1,4.4,.1,METALL,v*2.36,2.2,.48); });
  box(r,4.9,.55,.6,METALL2,0,4.68,.2); box(r,4.4,.08,.7,METALL,0,4.38,.22);
  box(r,4.6,.05,.9,METALL2,0,.025,.2);
  verschmelze(r);
  SM.tafel(hinten,wortBild('LAGER'),2.3,.5,0,4.69,HINTEN+.52);
  /* zwei Glasflügel */
  const glas=new THREE.MeshLambertMaterial({color:0xbfe4f8,transparent:true,opacity:.36,depthWrite:false});
  const fluegel=[-1,1].map(v=>{ const f=lebt(hinten,v*1.05,0,HINTEN+(v<0?.62:.7));
    const sch=new THREE.Mesh(GEO.box,glas); sch.scale.set(1.9,4.0,.04); sch.position.set(0,2.2,0); f.add(sch);
    [-1,1].forEach(w=>box(f,.12,4.28,.12,METALL,w*.99,2.18,0)); [.14,4.28].forEach(y=>box(f,2.08,.18,.12,METALL,0,y,0)); box(f,1.9,.1,.07,GRUEN,0,1.15,.04);
    box(f,.09,1.0,.12,DUNKEL,-v*.8,2.1,.1);
    /* weiße Glanzstriche */
    [[.1,3.5,.9],[.35,3.1,.6]].forEach(([x,y,l])=>{ const s=hell(box(f,.05,l,.02,WEISS,x*v,y,.04)); s.rotation.z=-.75; });
    if(v<0){ const schloss=SM.zahlenschloss(f,.48,2.15,.2); schloss.scale.setScalar(1.35); }
    verschmelze(f); return f; });
  const glanz=schein(hinten,'rgba(255,225,110,.4)',-.55,2.15,HINTEN+1.05,1.2);
  const licht=new THREE.PointLight(0xe8f4ff,.35,9,1.5); licht.position.set(0,3.8,HINTEN-1.8); sc.add(licht);
  k.kasten(0,-13.1,4.9,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Glas-Schiebetür', einfach:'Glas-Tür', steh:[1.5,-11.0], durch:[.2,-15.4],
    treffer:{x:0,y:2.4,z:-12.95,b:4.5,h:4.8,t:.9}, schildOben:[0,5.6,-12.4], glanz:[-.55,2.15,-12.45],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), q=a*a*(3-2*a); fluegel[0].position.x=-1.05-1.75*q; fluegel[1].position.x=1.05+1.75*q; glanz.visible=auf<.05; licht.intensity=.35+.6*auf; } });
}

/* ---------- Wände: grünes Band, Leuchtröhren ---------- */
function wandband(par,x,z,dreh,laenge,worte){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,laenge,.6,.08,0x2f8a46,0,5.35,.06); box(g,laenge,.07,.1,WEISS,0,4.99,.07);
  worte.forEach(([a,t])=>SM.tafel(g,wortBild(t),2.2,.55,a,5.35,.12));
}
function roehre(par,x,z,dreh,l){
  const g=gruppe(par,x,6.02,z); g.rotation.y=dreh||0;
  box(g,l+.3,.14,.28,METALL2,0,.1,.14); hell(quer(walze(g,.09,l,basis(0xf4fcff),0,-.02,.24))); [-1,1].forEach(v=>box(g,.12,.24,.24,METALL,v*(l/2+.07),0,.2));
  schein(g,'rgba(210,240,255,.28)',0,-.1,.5,l*.8);
}

/* ---------- Kundschaft ---------- */
/* Person mit Tragetasche, läuft im Rundgang (nicht fest). Keine Wagen: Verwechslung mit Gegenstand 3 */
function schieber(k,weg,tempo,start,o){
  const g=lebt(k.scene,weg[0][0],0,weg[0][1]);
  const p=SM.person(null,g,0,0,Math.PI/2,Object.assign({ ruhig:true },o));
  const t=gruppe(p.armR,.22,-.93,.05); box(t,.16,.42,.36,o.tuete,0,0,0); ring(t,.11,.022,o.tuete,0,.21,0,Math.PI).rotation.y=Math.PI/2; SM.frucht(t,'salat',0,.2,.12,.5);
  p.g.userData.lebendig=false; verschmelze(g); ohneSchatten(g);
  laeufer(k,g,weg,tempo,start,7);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=SM.huelle(k,{ B,T,H, himmelLicht:0xf0f8ff, grund:0x66707a, staerke:.74, sonne:0xf4f8ff, sonneStaerke:.32,
    wandBild:SM.putzBild('#e6eef2'), bodenBild:SM.fliesenBild([214,222,228],'#98a4ae',4), bodenWdh:[6,4.5], leiste:METALL2, sockel:1.1, sockelFarbe:0xc2ced6, oeffnung:{x:0,b:4.2,h:4.42} });
  sc.background=new THREE.Color(0x1c262e);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const Z=HINTEN, dh=gruppe(hinten,0,0,0);
  wandband(dh,-10.3,Z,0,15.4,[[-4.3,'GETRÄNKE'],[4.7,'ANGEBOTE']]);
  wandband(dh,10.3,Z,0,15.4,[[-4.2,'KONSERVEN'],[2.5,'MILCH']]);
  [-12.4,-5.6,5.9,12.7].forEach(x=>roehre(dh,x,Z,0,3.4));
  dekoRegal(dh,-16.9,Z+.45,0,1.9,3.4,1); k.kasten(-16.9,-13.05,1.9,.9);
  dekoRegal(dh,9.6,Z+.45,0,1.7,3.4,0); k.kasten(9.6,-13.05,1.7,.9);
  dekoRegal(dh,16.7,Z+.45,0,2.2,3.4,3); k.kasten(16.7,-13.05,2.2,.9);

  /* ---------- Seitenwände ---------- */
  const dl=gruppe(links,0,0,0), LX=-B/2, LD=Math.PI/2;
  wandband(dl,LX,0,LD,27,[[7,'BROT'],[-1,'NUDELN']]);
  [-8,0,8].forEach(z=>roehre(dl,LX,z,LD,3.6));
  [-9.8,-6.4,-.2,3.2,9.4].forEach((z,i)=>{ dekoRegal(dl,LX+.45,z,LD,3.1,3.4,[3,0,1,2,3][i]); k.kasten(LX+.45,z,.9,3.1); });
  const dr=gruppe(rechts,0,0,0), RX=B/2, RD=-Math.PI/2;
  wandband(dr,RX,0,RD,27,[[-6,'OBST'],[3,'GEMÜSE']]);
  [-8,0,8].forEach(z=>roehre(dr,RX,z,RD,3.6));
  [-9.4,-6.1].forEach((z,i)=>{ dekoRegal(dr,RX-.45,z,RD,3.1,3.4,i+1); k.kasten(RX-.45,z,.9,3.1); });
  dekoRegal(dr,RX-.45,11.0,RD,3.1,3.4,2); k.kasten(RX-.45,11.0,.9,3.1);
  [dh,dl,dr].forEach(g=>{ SM.sparsam(g); ohneSchatten(g); });

  /* ---------- Obst- und Gemüseecke rechts ---------- */
  const oz=gruppe(rechts,0,0,0);
  obsttisch(oz,RX-.7,-1.5,RD,['apfel','birne','orange']); k.kasten(17.3,-1.5,1.3,4.0);
  obsttisch(oz,RX-.7,2.7,RD,['tomate','salat','moehre']); k.kasten(17.3,2.7,1.3,4.0);
  obsttisch(oz,RX-.7,6.9,RD,['kartoffel','zitrone','kuerbis']); k.kasten(17.3,6.9,1.3,4.0);
  [-1.5,2.7,6.9].forEach((z,i)=>{ const m=SM.markise(oz,RX-.05,3.9,z,4.0,1.1,i%2?ORANGE:GRUEN,WEISS); m.rotation.y=RD; });
  SM.sparsam(oz); ohneSchatten(oz);
  const ob=gruppe(sc,0,0,0);
  obsttisch(ob,11.9,1.4,0,['banane','apfel']); k.kasten(11.9,1.45,2.7,1.15);
  obsttisch(ob,13.0,7.8,0,['orange','salat']); k.kasten(13.0,7.85,2.7,1.15);
  SM.sparsam(ob);

  /* ---------- Möbel und Deko im Raum ---------- */
  const v=gruppe(sc,0,0,0);
  gondel(k,v,-8.4,-7.2,3.6,0);
  gondel(k,v,4.6,-7.2,3.4,1);
  gondel(k,v,-4.6,9.3,3.8,2);
  gondel(k,v,-15.0,12.1,3.4,1);
  /* Aktionsstapel aus Müslipackungen */
  const stapel=(x,z)=>{ SM.palette(v,x,z,1.9,1.3); [[3,.17],[2,.77],[1,1.37]].forEach(([n,y],e)=>{ for(let i=0;i<n;i++){ const px=x+(i-(n-1)/2)*.56; box(v,.5,.58,.8,BUNT[(e*2+i)%BUNT.length],px,y+.29,z); box(v,.34,.24,.02,CREME,px,y+.32,z+.41); ball(v,.09,BRAUN,px,y+.32,z+.43,1,.7,.3); } }); k.kasten(x,z,1.9,1.35); };
  stapel(9.3,10.9);
  stapel(-.2,-5.9);
  /* Lieferkartons vorn */
  const kisten=(x,z,d)=>{ SM.palette(v,x,z,1.8,1.4,d); SM.karton(v,x-.35,.17,z,.9,.75,.9,.1); SM.karton(v,x+.5,.17,z+.1,.7,.55,.8,-.15); SM.karton(v,x-.25,.92,z,.65,.5,.65,-.2); k.kasten(x,z,1.9,1.5); };
  kisten(2.6,11.7,0); kisten(15.9,11.6,0); kisten(-10.4,12.0,0);
  topfpflanze(v,-16.8,6.4); k.kreis(-16.8,6.4,.55);
  topfpflanze(v,6.0,12.1); k.kreis(6.0,12.1,.55);
  topfpflanze(v,-.9,12.2,.8); k.kreis(-.9,12.2,.45);
  /* gelbe Warteline vor der Kasse (flach) */
  for(let i=0;i<7;i++) hell(box(v,.45,.015,.12,GELB,-8.2+i*.8,.012,.45));
  SM.sparsam(v);
  /* Kassensitz hinter dem Band */
  const sitz=gruppe(sc,0,0,0); walze(sitz,.09,.5,METALL2,-3.9,.25,-2.75); walze(sitz,.4,.08,DUNKEL,-3.9,.05,-2.75); box(sitz,.9,1.3,.12,DUNKEL,-3.9,1.0,-3.12); verschmelze(sitz);

  /* ---------- Licht (mit der Lagerlampe vier Punktlichter) ---------- */
  flacker(k,-10,5.2,-5,0xe8f4ff,.22,15);
  flacker(k,9,5.2,-3,0xe8f4ff,.22,15);
  flacker(k,12.8,2.4,-11.4,0xbfe4ff,.25,7);

  /* ---------- Leben (ohne Schattenwurf: weniger Zeichenaufrufe) ---------- */
  const leute=gruppe(sc,0,0,0);
  SM.person(k,leute,-3.9,-2.7,-.15,{ farbe:ROT, schuerze:DUNKELGRUEN, kappe:DUNKELGRUEN, haar:0x5a3418, winkt:false, phase:1 }); k.kasten(-3.9,-2.8,1.0,1.0);
  const wartet=SM.person(k,leute,-9.3,-.9,Math.PI/2,{ farbe:LILA, haar:0xc8902a, rock:true, phase:2 }); k.kreis(-9.3,-.9,.55);
  const beutel=gruppe(wartet.rumpf,-.52,.62,.05); ball(beutel,.24,TUERKIS,0,-.1,0,1,1.1,.8); ring(beutel,.13,.025,TUERKIS,0,.14,0); verschmelze(beutel);
  SM.person(k,leute,15.0,3.4,Math.PI/2,{ farbe:GELB, hose:0x3a5a3a, haar:0x2a1a10, haut:SM.HAUT, phase:3 }); k.kreis(15.0,3.4,.55);
  SM.person(k,leute,-14.6,1.8,-Math.PI/2,{ farbe:GRUEN, schuerze:CREME, kappe:GRUEN, haar:0xa85a28, phase:4 }); k.kreis(-14.6,1.8,.55);
  SM.person(k,leute,-1.9,7.0,2.5,{ farbe:ORANGE, gr:.68, haar:0x7a4418, winkt:true, phase:5 }); k.kreis(-1.9,7.0,.45);
  ohneSchatten(leute);
  schieber(k,[[-2.6,-8.8],[7.4,-8.8],[7.4,-2.4],[2.2,-2.4],[2.2,-4.2],[-2.6,-4.2]],1.2,0,{ farbe:BLAU, haar:0xd8d0c8, rock:true, tuete:ROSA });
  schieber(k,[[1.4,7.9],[8.6,7.9],[8.6,6.0],[1.4,6.0]],1.0,9,{ farbe:TUERKIS, haar:0x2a1a10, haut:SM.HAUT, tuete:GELB });

  return { tuer, start:[-3.4,3.2] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.2,-11.0],[-12.4,-8.6],[-5.2,-8.8],[-2.6,-6.8],[2.2,-11.2],[10.6,-10.4],[14.8,-8.4],[12.4,-2.2],[15.0,.8],[-15.2,-6.0],
  [-10.8,-3.6],[-7.4,-4.8],[-15.4,4.4],[-13.4,9.8],[-7.2,7.2],[-2.4,11.4],[4.4,9.8],[11.4,5.4],[15.4,9.6],[1.6,1.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-5.6, z:HINTEN, wand:'hinten', steh:[-5.6,-11.2], kasten:[3.4,.8], treffer:[3.4,2.7,.8], trefferY:1.7, baue(g){ /* 1 Angebotsschild */
      box(g,3.2,2.4,.12,GOLD,0,3.0,.14); SM.tafel(g,angebotBild(),3.05,2.28,0,3.0,.215);
      [-1.15,1.15].forEach(a=>{ for(let i=0;i<4;i++){ const r=ring(g,.09,.025,METALL2,a,4.28+i*.14,.14); r.rotation.y=i%2?Math.PI/2:0; } ball(g,.09,METALL2,a,4.8,.1); ball(g,.07,ROT,a,4.1,.23); });
      /* rote Zacken-Sterne an den unteren Ecken */
      [-1,1].forEach(v=>{ const s=gruppe(g,v*1.5,1.9,.25); flach(walze(s,.2,.05,ROT,0,0,0)); for(let i=0;i<8;i++){ const a=i*Math.PI/4, z=kegel(s,.08,.17,ROT,Math.cos(a)*.24,Math.sin(a)*.24,0); z.rotation.z=a-Math.PI/2; z.scale.z=.03; } }); ohneSchatten(g); } },
  { x:6.1, z:HINTEN, wand:'hinten', steh:[6.1,-10.9], kasten:[4.2,2.3], treffer:[4.2,3.9,2.3], baue(g){ /* 2 Konservenregal */
      [-2.0,2.0].forEach(a=>box(g,.14,3.75,1.0,METALL2,a,1.88,.55));
      box(g,4.0,3.75,.08,0x8a96a0,0,1.88,.1);
      [.25,1.35,2.45].forEach((y,e)=>{ box(g,4.0,.12,1.0,METALL,0,y,.55); box(g,4.0,.12,.04,ROT,0,y,1.07);
        for(let i=0;i<7;i++){ const x=-1.66+i*.553, c=[ROT,BLAU,GRUEN,GELB,ORANGE][(i+e*2)%5];
          [[.76,0],[.34,-.02]].forEach(([z,dy])=>{ walze(g,.235,.62,METALL,x,y+.37+dy,z); walze(g,.246,.36,c,x,y+.36+dy,z); walze(g,.25,.04,METALL,x,y+.69+dy,z); walze(g,.18,.02,METALL2,x,y+.715+dy,z); });
          ball(g,.1,CREME,x,y+.36,.99,1,1,.25); ball(g,.05,[GRUEN,ROT,ORANGE][(i+e)%3],x,y+.36,1.02,1,1,.4); } });
      box(g,4.2,.35,1.05,ROT,0,3.8,.55); for(let i=0;i<5;i++){ const x=-1.4+i*.7; flach(walze(g,.12,.04,CREME,x,3.8,1.09)); } ohneSchatten(g); } },
  { x:-11.2, z:5.4, dreh:.25, steh:[-10.4,7.6], kasten:[2.6,1.8], treffer:[2.6,2.5,1.7], baue(g){ /* 3 Einkaufswagen */
      const w=SM.wagen(g,0,0,0,{ gr:1.6 });
      /* gut gefüllt: Milch, Salat, Möhren, Orangen, Nudeln */
      box(w,.2,.5,.2,WEISS,-.34,1.0,.12); box(w,.205,.16,.205,BLAU,-.34,.97,.12); rohr(w,.001,.145,.16,WEISS,-.34,1.33,.12,4).rotation.y=Math.PI/4;
      SM.frucht(w,'salat',.02,1.02,-.08,1.1); SM.frucht(w,'orange',.3,.93,.12,1); SM.frucht(w,'orange',.14,.9,.2,1); SM.frucht(w,'apfel',.4,.95,-.08,1.1);
      const m=SM.frucht(w,'moehre',.02,1.05,.2,.9); m.rotation.z=.5; box(w,.16,.5,.24,GELB,.2,1.0,-.22).rotation.z=-.25;
      SM.sparsam(w); } },
  { x:-5.4, z:-1.2, steh:[-5.6,1.15], kasten:[5.4,1.7], treffer:[5.5,3.1,1.8], baue(g,k){ /* 4 Kassenband */
      /* Unterbau mit Band */
      box(g,5.2,.85,1.4,0x4a6a84,0,.47,0); box(g,5.0,.1,1.2,DUNKEL,0,.05,0); box(g,5.36,.12,1.56,METALL,0,.95,0);
      box(g,5.2,.14,.05,GRUEN,0,.72,.72); box(g,3.7,.05,1.04,0x22222a,-.68,1.035,0);
      [-.64,.64].forEach(z=>box(g,3.8,.1,.08,METALL2,-.68,1.08,z)); [-2.58,1.2].forEach(x=>flach(walze(g,.08,1.1,METALL2,x,1.0,0)));
      /* Bandstreifen laufen mit */
      const streifen=[0,1,2,3,4,5].map(()=>{ const s=lebt(g,0,1.063,0); hell(box(s,.05,.008,1.0,0x5a5a68,0,0,0)); return s; });
      /* Waren auf dem Band */
      const ware=[0,1,2,3].map(i=>{ const w=lebt(g,0,1.07,0), w2=gruppe(w,0,0,0);
        if(i===0){ SM.frucht(w2,'brot',0,.15,0,1.35); }
        else if(i===1){ box(w2,.3,.6,.3,WEISS,0,.3,0); box(w2,.305,.2,.305,BLAU,0,.28,0); rohr(w2,.001,.215,.2,WEISS,0,.7,0,4).rotation.y=Math.PI/4; }
        else if(i===2){ SM.frucht(w2,'banane',0,.12,.05,1.3); SM.frucht(w2,'apfel',.05,.17,-.25,1.15); }
        else { box(w2,.46,.55,.26,ORANGE,0,.28,0); box(w2,.3,.2,.02,CREME,0,.32,.14); }
        verschmelze(w2); return w; });
      k.anim.push(t=>{ streifen.forEach((s,i)=>{ s.position.x=-2.45+((t*.45+i*.6)%3.5); });
        ware.forEach((w,i)=>{ const u=(t*.45+i*.88)%3.5; w.position.x=-2.35+u*.97; w.position.z=(i%2?.16:-.12); w.scale.setScalar(Math.max(.01,Math.min(1,u*3,(3.5-u)*3))); }); });
      /* Warentrenner */
      quer(walze(g,.06,.9,ROT,0,1.13,.0)).rotation.set(Math.PI/2,0,0);
      /* Kasse mit Bildschirm, Scanner und Tasten */
      box(g,.62,.06,.52,SCHWARZ,1.55,1.04,.1); const strahl=lebt(g,1.55,1.085,.1); hell(box(strahl,.5,.012,.05,basis(0xff3020),0,0,0));
      k.anim.push(t=>{ strahl.position.z=.1+Math.sin(t*2.2)*.17; });
      box(g,.9,.4,.8,0x39475a,2.15,1.22,-.2); walze(g,.07,.55,METALL2,2.2,1.6,-.4);
      const schirm=gruppe(g,2.15,2.05,-.38); schirm.rotation.y=-.2; box(schirm,.95,.68,.12,DUNKEL,0,0,0); box(schirm,.82,.54,.02,leucht(0x5ad0b0,0x2a6a58),0,0,.07); [.14,0,-.14].forEach((y,i)=>box(schirm,i===2?.36:.6,.05,.01,SCHWARZ,i===2?.16:-.04,y,.085));
      for(let i=0;i<3;i++) for(let j=0;j<4;j++) box(g,.13,.05,.11,j===3?GRUEN:CREME,1.86+j*.19,1.44,-.05+i*.14);
      box(g,.5,.2,.4,METALL,2.28,1.1,.45);
      /* Kassenlampe mit Nummer 1 */
      walze(g,.06,2.1,METALL,-2.45,2.05,-.55); box(g,.55,.55,.3,leucht(0x40c060,0x1f6a30),-2.45,3.25,-.55); box(g,.09,.34,.03,WEISS,-2.43,3.25,-.39); strich(g,[-2.54,3.31,-.39],[-2.43,3.42,-.39],.035,WEISS); box(g,.24,.07,.03,WEISS,-2.43,3.08,-.39); } },
  { x:9.8, z:-5.0, dreh:-.2, steh:[9.2,-3.1], r:1.0, treffer:[2.1,3.3,1.5], baue(g){ /* 5 Obstwaage zum Selbstwiegen */
      walze(g,.72,.14,DUNKEL,0,.07,0); rohr(g,.2,.3,1.1,METALL2,0,.68,0,14); box(g,1.2,.34,1.0,0xd8dee4,0,1.36,.05);
      box(g,1.1,.1,.06,GRUEN,0,1.36,.57);
      /* runde Wiegeschale mit Äpfeln */
      walze(g,.16,.1,METALL2,0,1.58,.12); rohr(g,.72,.56,.14,METALL,0,1.68,.12,24); flach(ring(g,.72,.04,METALL2,0,1.75,.12));
      [[-.25,.05],[.2,.22],[.12,-.15]].forEach(([x,z])=>SM.frucht(g,'apfel',x,1.9,.12+z,1.35));
      /* Säule mit Anzeige und Obst-Tasten */
      box(g,.18,1.2,.18,METALL2,0,2.0,-.52); box(g,1.8,1.15,.24,0x2f8a46,0,2.85,-.5); box(g,1.64,.99,.04,WEISS,0,2.85,-.37);
      box(g,1.4,.36,.03,leucht(0x9af0c0,0x3a7a5a),0,3.12,-.345);
      [-.45,-.22,.08,.3].forEach((x,i)=>{ box(g,i===2?.05:.13,i===2?.05:.2,.01,SCHWARZ,x,i===2?3.04:3.12,-.325); });
      box(g,.18,.05,.01,SCHWARZ,.54,3.04,-.325);
      [ROT,ORANGE,GELB,0x8ac040].forEach((c,i)=>{ const x=-.6+i*.4; box(g,.32,.32,.04,HELLGRAU,x,2.62,-.34); ball(g,.1,c,x,2.61,-.3,1,1,.5); walze(g,.014,.08,LAUB3,x,2.73,-.3); });
      box(g,.5,.1,.05,SCHWARZ,0,2.37,-.34); box(g,.36,.18,.02,WEISS,0,2.27,-.31); } },
  { x:-10.4, z:HINTEN, wand:'hinten', steh:[-10.4,-11.2], kasten:[3.3,.8], treffer:[3.3,3.2,.8], trefferY:1.45, baue(g){ /* 6 Ernährungskreis */
      box(g,3.2,3.2,.1,0x3a6a9a,0,3.05,.12); box(g,2.98,2.98,.06,WEISS,0,3.05,.17);
      const m=new THREE.Mesh(new THREE.CircleGeometry(1.42,48),new THREE.MeshLambertMaterial({map:kreisBild()})); m.position.set(0,3.05,.215); g.add(m);
      ring(g,1.43,.045,0x3a6a9a,0,3.05,.23);
      [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.08,METALL,a*1.38,3.05+b*1.38,.22))); ohneSchatten(g); } },
  { x:-13.0, z:-3.4, steh:[-11.2,-2.4], r:1.15, treffer:[2.2,2.7,1.8], baue(g){ /* 7 Einkaufskorb-Stapel */
      walze(g,.95,.06,DUNKEL,0,.03,0);
      for(let e=0;e<5;e++){ const q=gruppe(g,(e%2?.04:-.04),.08+e*.34,0); q.rotation.y=(e%2?.07:-.05);
        /* nach oben breiter werdender roter Korb mit Schlitzen und dickem Rand */
        box(q,1.35,.08,.9,0x9a1c14,0,.05,0);
        [-1,1].forEach(v=>{ const a=box(q,1.5,.42,.08,ROT,0,.25,v*.52); a.rotation.x=v*.2; const b=box(q,.08,.42,1.0,ROT,v*.76,.25,0); b.rotation.z=-v*.2;
          box(q,1.7,.09,.13,0xff5a40,0,.47,v*.58); box(q,.13,.09,1.28,0xff5a40,v*.82,.47,0);
          for(let i=0;i<5;i++) box(q,.12,.22,.02,0x7a1008,-.48+i*.24,.22,v*.57+(v>0?.005:-.005)).rotation.x=v*.2; }); }
      /* zwei schwarze Henkel auf dem obersten Korb */
      [-.3,.3].forEach(z=>{ const h=ring(g,.55,.055,SCHWARZ,0,1.9,z*1.9,Math.PI); h.scale.y=1.05; h.rotation.x=z*.35; });
      box(g,.5,.1,.13,DUNKEL,0,2.47,-.63); } },
  { x:5.0, z:3.4, dreh:0, steh:[4.4,5.1], kasten:[3.0,1.4], treffer:[3.0,2.7,1.4], baue(g){ /* 8 Wasserkisten */
      const kiste=(x,y,z)=>{ const q=gruppe(g,x,y,z);
        box(q,1.26,.1,.96,0x1f4a9a,0,.05,0);
        [-1,1].forEach(v=>{ box(q,1.3,.34,.08,0x2f78e0,0,.22,v*.48); box(q,1.3,.12,.1,0x2f78e0,0,.66,v*.48); box(q,.08,.34,1.0,0x2f78e0,v*.62,.22,0); box(q,.1,.12,1.0,0x2f78e0,v*.62,.66,0); box(q,.4,.12,.02,0x0e2450,0,.25,v*.525);
          [-1,1].forEach(w=>box(q,.12,.72,.12,0x1f5ab8,v*.6,.36,w*.46)); });
        for(let i=0;i<4;i++) for(let j=0;j<3;j++){ const px=-.43+i*.287, pz=-.29+j*.29;
          walze(q,.12,.62,0x8ad0ff,px,.41,pz);
          walze(q,.123,.14,WEISS,px,.46,pz); kegel(q,.115,.18,0xbfe8ff,px,.81,pz); walze(q,.05,.14,0xbfe8ff,px,.88,pz); walze(q,.065,.08,0x1f5ab8,px,.97,pz); } };
      kiste(-.7,0,0); kiste(.7,0,0); kiste(0,1.02,0); } },
  { x:-14.7, z:HINTEN, wand:'hinten', steh:[-14.5,-11.0], kasten:[2.3,2.4], treffer:[2.3,3.9,2.2], baue(g,k){ /* 9 Pfandautomat */
      box(g,2.2,3.7,.95,0x2f7a46,0,1.85,.52); box(g,2.3,.12,1.05,DUNKELGRUEN,0,3.74,.52); box(g,2.3,.2,1.05,DUNKEL,0,.1,.52);
      box(g,1.9,3.2,.06,0xd8dee4,0,1.85,1.01);
      SM.tafel(g,pfandBild(),1.7,.85,0,2.98,1.06);
      /* runde Öffnung für Flaschen */
      flach(walze(g,.6,.08,METALL2,-.25,1.8,1.05)); flach(walze(g,.46,.1,0x101014,-.25,1.8,1.06)); ring(g,.52,.07,METALL,-.25,1.8,1.12);
      /* Anzeige, großer grüner Knopf, Zettelschlitz */
      box(g,.42,.32,.05,leucht(0x9af0c0,0x3a7a5a),.62,2.2,1.06); ball(g,.17,0x30c050,.62,1.72,1.08,1,1,.55); ring(g,.19,.03,METALL2,.62,1.72,1.07);
      box(g,.5,.07,.06,SCHWARZ,.58,1.28,1.06); box(g,.34,.3,.02,WEISS,.58,1.12,1.07);
      box(g,1.5,.5,.06,METALL,0,.62,1.04); box(g,1.2,.24,.04,DUNKEL,0,.62,1.08);
      /* eine Flasche fährt in die Öffnung */
      const f=lebt(g,-.25,1.72,1.4), f2=gruppe(f,0,0,0); f2.rotation.x=-Math.PI/2;
      walze(f2,.17,.5,0x48b868,0,0,0); kegel(f2,.17,.2,0x48b868,0,.33,0); walze(f2,.065,.2,0x48b868,0,.44,0); walze(f2,.085,.08,ROT,0,.56,0); walze(f2,.175,.2,WEISS,0,-.02,0); verschmelze(f2);
      const licht=lebt(g,.62,2.55,1.07); ball(licht,.07,basis(0x50ff70),0,0,0);
      ohneSchatten(g);
      k.anim.push(t=>{ const u=(t*.4)%1; f.position.z=1.55-Math.min(1,u/.75)*.6; f.scale.setScalar(u<.6?Math.min(1,u*8):Math.max(.01,1-(u-.6)*5)); f.rotation.z=u*3; licht.visible=Math.sin(t*5)>-.3; }); } },
  { x:13.0, z:HINTEN, wand:'hinten', steh:[12.8,-10.8], kasten:[4.7,2.8], treffer:[4.7,3.9,2.8], baue(g){ /* 10 Kühlregal */
      const innen=leucht(0xd8f0ff,0x4a6a80);
      box(g,4.6,3.6,.1,innen,0,1.9,.11);
      [-2.3,2.3].forEach(a=>{ box(g,.16,3.8,1.2,0x2a68b0,a,1.9,.65); box(g,.08,3.4,.04,basis(0xeafaff),a*.955,1.95,1.2); });
      box(g,4.76,.45,1.35,0x2a68b0,0,3.75,.7); box(g,4.3,.12,.05,basis(0xeafaff),0,3.49,1.3);
      box(g,4.6,.55,1.35,0x2a68b0,0,.28,.72); for(let i=0;i<16;i++) box(g,.12,.28,.03,0x143a68,-1.95+i*.26,.25,1.41);
      /* Schneeflocken auf der Blende */
      [-1.5,0,1.5].forEach(x=>{ for(let i=0;i<3;i++){ const s=box(g,.34,.045,.02,WEISS,x,3.76,1.39); s.rotation.z=i*Math.PI/3; } });
      [1.55,2.5].forEach(y=>{ box(g,4.45,.09,1.05,METALL,0,y,.65); box(g,4.45,.11,.04,WEISS,0,y,1.19); });
      /* oben: Milchtüten */
      for(let i=0;i<10;i++){ const x=-1.93+i*.43, c=i<5?0x2a78d8:GRUEN; [[.9,0],[.45,.01]].forEach(([z,d])=>{ box(g,.31,.52,.31,WEISS,x,2.81+d,z); box(g,.315,.2,.315,c,x,2.78+d,z); const dach=rohr(g,.001,.22,.17,WEISS,x,3.155+d,z,4); dach.rotation.y=Math.PI/4; box(g,.2,.07,.03,WEISS,x,3.26+d,z); }); ball(g,.06,WEISS,x,2.78,1.07,1,1.3,.2); }
      /* Mitte: Joghurtbecher, je zwei übereinander */
      for(let i=0;i<9;i++){ const x=-1.88+i*.47, c=[ROSA,GELB,LILA,ROT][i%4]; [0,1].forEach(e=>{ const y=1.77+e*.37; rohr(g,.2,.14,.3,WEISS,x,y,.92,14); walze(g,.188,.14,c,x,y+.01,.92); walze(g,.215,.04,c,x,y+.17,.92); ball(g,.06,e?ROT:c,x,y,1.12,1,1,.3); }); }
      /* unten: Käse-Ecken mit Löchern und runde Käselaibe */
      [-1.65,-.55,.55].forEach(x=>{ const q=gruppe(g,x,.8,.8); const keil=rohr(q,.52,.52,.42,0xffd040,0,0,0,3); keil.rotation.y=Math.PI; [[-.18,.04,.28],[.12,-.07,.28],[.03,.1,.28]].forEach(([a,b,c])=>ball(q,.065,0xd89a18,a,b,c,1,1,.25)); [[-.05,.1],[.14,-.12]].forEach(([a,c])=>ball(q,.07,0xd89a18,a,.212,c,1,.2,1)); });
      [0,1].forEach(e=>{ walze(g,.42,.22,0xf4b830,1.62,.68+e*.25,.75); walze(g,.428,.08,ROT,1.62,.68+e*.25,.75); });
      /* Käse-Ecken vorn größer: kleines Preisschild */
      [-1.1,0,1.1].forEach(x=>box(g,.34,.13,.02,GELB,x,1.55,1.22)); ohneSchatten(g); } }
];

return { titel:'Die Supermarkt-Kasse', breite:B, tiefe:T, oben:['28,38,46','80,96,108','176,190,200'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Das Lager. Hohe Halle mit grauem Betonboden und gelben Linien, orange-blauen Hochregalen an den Rändern,
   der Kühlraum-Tür mit Frost und wehendem kaltem Nebel links hinten, Lagerleuten mit Warnweste, einem kleinen
   Fahr-Roboter und einer Maus.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Packtisch) und 10 (Gabelstapler) sind neu.
   Ausgang: das graue Rolltor zum Hof in der Rückwand rechts, die Lamellen rollen nach oben. */
RAEUME3D.supermarkt[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ROT, GRUEN, BLAU, GELB, ORANGE, PAPPE, CREME, WEISS, SCHWARZ, METALL, METALL2, DUNKEL } = SM; /* Farben aus den gemeinsamen Bausteinen */
const B=36, T=27, H=7.4, HINTEN=-13.5;
const AX=10.8;                       /* Mitte des Rolltors */
const KX=-10.8;                      /* Mitte der Kühlraum-Tür */
const STAHLBLAU=0x2a5aa8, STAHLORANGE=0xf07a1a, WARN=0xf6c818, FROST=0xe8f6fd, EIS=0xa8d4ee, PAPPE2=0xb07e48, PAPPE3=0xdcb078, SACK=0xe8dcbc;

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const laengs=m=>{ m.rotation.x=Math.PI/2; return m; };  /* Walze entlang z, Ring flach auf den Boden */
const hell=m=>{ m.castShadow=false; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

/* ---------- Bilder ---------- */
/* Hallenwand aus senkrechten Blechbahnen */
function wandBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#8c969f'; g.fillRect(0,0,512,512);
    for(let x=0;x<512;x+=64){ g.fillStyle='#a2acb5'; g.fillRect(x+6,0,22,512); g.fillStyle='#78828c'; g.fillRect(x+44,0,10,512); g.fillStyle='#626c76'; g.fillRect(x,0,3,512); }
    g.fillStyle='rgba(40,50,60,.35)'; for(let x=20;x<512;x+=64) [24,280].forEach(y=>g.fillRect(x,y,6,6)); });
}
/* grauer Betonboden mit Fugen */
function betonBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#a4a6a8'; g.fillRect(0,0,512,512);
    for(let i=0;i<1700;i++){ g.fillStyle=['rgba(255,255,255,.14)','rgba(60,62,66,.13)','rgba(130,120,105,.16)'][i%3]; g.fillRect(zufall()*506,zufall()*506,2+zufall()*5,2+zufall()*4); }
    g.fillStyle='rgba(60,62,68,.45)'; g.fillRect(0,0,512,3); g.fillRect(0,0,3,512); });
}
/* Abendhimmel über dem Hof */
function himmelBild(){
  return bild(512,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#4a3a8a'); v.addColorStop(.55,'#e8806a'); v.addColorStop(1,'#ffd080'); g.fillStyle=v; g.fillRect(0,0,512,256);
    g.fillStyle='#fff0b0'; g.beginPath(); g.arc(190,168,28,0,7); g.fill();
    g.fillStyle='rgba(255,214,190,.6)'; [[90,90,60],[330,70,76],[420,130,48]].forEach(([x,y,r])=>{ g.beginPath(); g.ellipse(x,y,r,r*.2,0,0,7); g.fill(); });
    g.fillStyle='#46305a'; for(let x=0;x<512;x+=46){ const h=32+((x*7)%38); g.fillRect(x,256-h,40,h); }
    g.fillStyle='#ffd870'; for(let x=10;x<512;x+=46){ g.fillRect(x,238,7,8); g.fillRect(x+16,226,7,8); } });
}
/* Lagerliste: Zeilen mit Kästchen, Haken und kleinen Warenbildern */
function listenBild(){
  return bild(384,512,(g)=>{ g.fillStyle='#ffffff'; g.fillRect(0,0,384,512);
    g.fillStyle='#2a5aa8'; g.fillRect(28,28,328,30);
    [0,1,2,3,4].forEach(i=>{ const y=98+i*82; g.strokeStyle='#5a5e68'; g.lineWidth=6; g.strokeRect(34,y,44,44);
      if(i<3){ g.strokeStyle='#2a9a3a'; g.lineWidth=11; g.beginPath(); g.moveTo(42,y+22); g.lineTo(56,y+36); g.lineTo(86,y-6); g.stroke(); }
      g.fillStyle=['#d83a2a','#f28a1a','#f2c14e','#3a7ad0','#3a9a4a'][i]; g.beginPath(); g.arc(122,y+22,17,0,7); g.fill();
      g.fillStyle='#8a8a94'; g.fillRect(158,y+9,190-(i%3)*30,10); g.fillRect(158,y+28,130+(i%2)*40,8); }); });
}
/* Weltkarte mit Kontinenten und roten Transportwegen */
function kartenBild(){
  return bild(768,512,(g)=>{ g.fillStyle='#a8dcf6'; g.fillRect(0,0,768,512);
    g.strokeStyle='rgba(60,110,150,.25)'; g.lineWidth=3; for(let x=96;x<768;x+=96){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,512); g.stroke(); } for(let y=102;y<512;y+=102){ g.beginPath(); g.moveTo(0,y); g.lineTo(768,y); g.stroke(); }
    const land=(p)=>{ g.fillStyle='#8cbc58'; g.strokeStyle='#4e7a30'; g.lineWidth=5; g.beginPath(); g.moveTo(p[0],p[1]); for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.closePath(); g.fill(); g.stroke(); };
    land([40,80,120,50,230,70,260,120,200,160,190,220,150,240,120,180,70,150]);          /* Nordamerika */
    land([190,260,250,270,290,320,260,390,220,460,200,400,180,320]);                     /* Südamerika */
    land([350,100,400,60,450,80,430,130,390,140,370,170,340,140]);                       /* Europa */
    land([350,200,430,190,480,240,460,300,420,390,390,330,380,280,340,250]);             /* Afrika */
    land([460,70,590,45,710,90,690,160,620,180,600,250,560,200,500,220,450,160]);        /* Asien */
    land([600,340,680,320,720,370,690,420,610,400]);                                     /* Australien */
    land([100,480,300,460,520,485,660,470,660,505,100,505]);
    g.strokeStyle='#d83a2a'; g.lineWidth=6; g.setLineDash([16,10]);
    [[220,350,300,170],[420,300,455,190],[600,150,500,40],[140,120,260,40]].forEach(([x,y,mx,my])=>{ g.beginPath(); g.moveTo(400,105); g.quadraticCurveTo(mx,my,x,y); g.stroke(); });
    g.setLineDash([]); [[400,105,18,'#d83a2a'],[220,350,12,'#f2c14e'],[420,300,12,'#f2c14e'],[600,150,12,'#f2c14e'],[140,120,12,'#f2c14e']].forEach(([x,y,r,f])=>{ g.fillStyle=f; g.strokeStyle='#ffffff'; g.lineWidth=5; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.stroke(); }); });
}

/* Schneeflocke aus Strichen, Blick nach +z */
function flocke(par,x,y,z,r,farbe,d){
  for(let i=0;i<6;i++){ const a=i*Math.PI/3, c=Math.cos(a), s=Math.sin(a); strich(par,[x,y,z],[x+c*r,y+s*r,z],d,farbe);
    [-.8,.8].forEach(w=>strich(par,[x+c*r*.6,y+s*r*.6,z],[x+c*r*.6+Math.cos(a+w)*r*.34,y+s*r*.6+Math.sin(a+w)*r*.34,z],d*.8,farbe)); }
}

/* ---------- Kühlraum-Tür: dicke weiße Isoliertür, einen Spalt offen, mit Frost, Eiszapfen und Nebel ---------- */
function kuehlraum(k,sc,hinten){
  const g=gruppe(hinten,KX,0,HINTEN);
  box(g,3.2,4.3,.06,0x3a78b0,0,2.15,.04);                                   /* kaltblaues Inneres */
  [1.1,2.2,3.3].forEach(y=>box(g,2.9,.08,.12,EIS,0,y,.1));
  [-1,1].forEach(v=>box(g,.32,4.6,.34,METALL,v*1.74,2.3,.17)); box(g,3.8,.34,.34,METALL,0,4.55,.17); box(g,3.5,.08,.7,METALL2,0,.04,.35);
  flocke(g,0,5.35,.14,.5,FROST,.05);
  for(let i=0;i<15;i++){ const l=.18+((i*7)%5)*.08; const z=hell(kegel(g,.075,l,FROST,-1.65+i*.235,4.38-l/2,.38)); z.rotation.z=Math.PI; }
  for(let i=0;i<22;i++){ const v=i%2?1:-1; ball(g,.05+zufall()*.05,FROST,v*(1.62+zufall()*.22),.15+zufall()*4.4,.34,1,.8,.15); }
  /* Türblatt, Scharniere links */
  const blatt=gruppe(g,-1.55,0,.2); blatt.rotation.y=-.38;
  box(blatt,2.95,4.24,.26,0xdcecf6,1.5,2.2,0); box(blatt,2.6,3.85,.05,0xf4fbff,1.5,2.2,.14);
  laengs(walze(blatt,.5,.08,METALL,1.5,3.15,.17)); laengs(walze(blatt,.39,.1,0x5aa8e0,1.5,3.15,.18)); flocke(blatt,1.5,3.15,.25,.28,WEISS,.025);
  [.8,2.2,3.7].forEach(y=>box(blatt,.5,.18,.1,METALL2,.28,y,.18));
  box(blatt,.2,.5,.14,METALL2,2.62,2.0,.2); strich(blatt,[2.62,2.1,.34],[2.0,2.1,.34],.075,ROT); ball(blatt,.11,ROT,2.0,2.1,.34);
  for(let i=0;i<46;i++){ const unten=i<30; const x=.15+zufall()*2.7, y=unten?.15+zufall()*zufall()*1.5:3.7+zufall()*.55; ball(blatt,.05+zufall()*.1,i%2?FROST:EIS,x,y,.15,1.2,.8,.2); }
  verschmelze(g);
  /* Nebel quillt unten aus dem Spalt und weht über den Boden */
  const puffs=[]; for(let i=0;i<18;i++){ const m=hell(ball(sc,.5,basis(0xeaf8ff,{transparent:true,opacity:.2,depthWrite:false}),KX+1,.3,HINTEN+.6)); puffs.push(m); }
  k.anim.push(t=>puffs.forEach((m,i)=>{ const u=(t*.14+i/18)%1, s=(i%6-2.5)/2.5;
    m.position.set(KX+.9+s*u*2.6+Math.sin(t*.9+i)*.18,.25+(i%3)*.16+(1-u)*(i%4)*.22,HINTEN+.5+u*3.6);
    const r=.22+u*.55; m.scale.set(r*1.25,r*.5,r); m.material.opacity=.3*Math.min(1,u*6)*(1-u); }));
  schein(hinten,'rgba(150,215,255,.45)',KX+1.2,1.6,HINTEN+1.0,3.2);
  k.kasten(KX,-12.85,3.9,1.4);
}

/* ---------- Ausgang: Rolltor zum Hof ---------- */
function baueTor(k,sc,hinten){
  /* draußen: Abendhimmel, Hof, Zaun, Laterne und Lieferwagen */
  const himmel=new THREE.Mesh(new THREE.PlaneGeometry(22,7.4),basis(0xffffff,{map:himmelBild()})); himmel.position.set(AX,3.1,HINTEN-8.6); hinten.add(himmel);
  const d=gruppe(hinten,0,0,0);
  hell(box(d,10,.04,8.4,0x62606a,AX,-.014,HINTEN-4.3)); [-1.7,1.7].forEach(x=>hell(box(d,.14,.02,5.4,WARN,AX+x,.012,HINTEN-3.2)));
  for(let i=0;i<12;i++) box(d,.12,1.1,.1,0x3a3a48,AX-4.2+i*.76,.55,HINTEN-7.6); box(d,8.8,.1,.08,0x3a3a48,AX,.9,HINTEN-7.6);
  walze(d,.08,3.4,DUNKEL,AX-1.7,1.7,HINTEN-3.6); box(d,.7,.12,.2,DUNKEL,AX-1.45,3.45,HINTEN-3.6); ball(d,.2,basis(0xfff0a0),AX-1.15,3.3,HINTEN-3.6);
  SM.busch(d,AX+2.6,HINTEN-5.6,.7); SM.busch(d,AX-3.0,HINTEN-6.2,.6);
  verschmelze(d);
  schein(hinten,'rgba(255,220,120,.7)',AX-1.15,3.3,HINTEN-3.5,1.6);
  SM.lieferwagen(hinten,AX+.7,HINTEN-5.6,0,{gr:.78});
  /* gelb-schwarzer Rahmen und Rollkasten */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(v=>{ for(let i=0;i<12;i++) box(r,.46,.4,.46,i%2?SCHWARZ:WARN,v*2.5,.2+i*.4,.22); });
  for(let i=0;i<12;i++) box(r,.455,.3,.5,i%2?WARN:SCHWARZ,-2.5+i*.4545,4.95,.24);
  box(r,5.6,.62,.66,METALL2,0,5.42,.3); box(r,5.7,.08,.72,DUNKEL,0,5.76,.3); [-2.82,2.82].forEach(x=>box(r,.1,.7,.76,DUNKEL,x,5.42,.3));
  [-1,1].forEach(v=>box(r,.09,4.8,.12,DUNKEL,v*2.24,2.4,.2));
  /* Warnleuchte */
  walze(r,.2,.14,DUNKEL,0,5.87,.4); ball(r,.19,basis(0xff9a18),0,6.02,.4);
  verschmelze(r);
  /* Lamellen */
  const N=13, HOEHE=4.74/N, lamellen=[];
  for(let i=0;i<N;i++){ const l=lebt(hinten,AX,(i+.5)*HOEHE,HINTEN+.07); box(l,4.5,HOEHE-.045,.1,i%2?0xb4bcc8:0xa2abb8,0,0,0); box(l,4.5,.05,.13,0x6c7482,0,-HOEHE/2+.03,.0);
    if(i===0){ box(l,4.5,.16,.17,DUNKEL,0,-.1,.01); [-.8,.8].forEach(x=>box(l,.5,.09,.1,DUNKEL,x,.12,.12)); }
    verschmelze(l); lamellen.push(l); }
  const schloss=lebt(hinten,AX,2.25,HINTEN+.34); const platte=box(schloss,1.75,1.4,.08,STAHLBLAU,0,.08,-.13); platte.castShadow=false;
  SM.zahlenschloss(schloss,0,0,.02).scale.setScalar(1.45); verschmelze(schloss);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.35,HINTEN+.8,1.6);
  const licht=new THREE.PointLight(0xffb070,.3,11,1.5); licht.position.set(AX,3.2,HINTEN-1.4); sc.add(licht);
  k.kasten(AX,-13.15,5.5,.8); /* geschlossenes Tor: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Rolltor', einfach:'Großes Tor', steh:[AX-1.3,-11.0], durch:[AX-.4,-15.8],
    treffer:{x:AX,y:2.5,z:-12.95,b:4.8,h:5.0,t:.9}, schildOben:[AX,6.35,-12.4], glanz:[AX,2.3,-12.7],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.05)/.88)), hub=a*a*(3-2*a)*4.75;
      lamellen.forEach((l,i)=>{ const y=(i+.5)*HOEHE+hub; l.position.y=y; l.visible=y<5.05; });
      schloss.position.y=2.25+hub; schloss.visible=hub<2.4; glanz.visible=auf<.05; licht.intensity=.3+.8*a; licht.position.z=HINTEN-1.4+2.2*a; } });
}

/* ---------- Hintergrund: Hochregale ---------- */
/* Regal entlang x (Vorderseite +z), Boden bei y=0 */
function hochregal(par,x,z,dreh,l,n){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; const felder=Math.max(2,Math.round(l/2.2)), fb=l/felder;
  for(let i=0;i<=felder;i++) [-.55,.55].forEach(c=>box(g,.16,5.9,.16,STAHLBLAU,-l/2+i*fb,2.95,c));
  for(let i=0;i<=felder;i++) [1.0,2.7,4.4].forEach(y=>box(g,.08,.08,1.1,STAHLBLAU,-l/2+i*fb,y,0));
  [1.75,3.5,5.25].forEach(y=>[-.55,.55].forEach(c=>box(g,l,.17,.12,STAHLORANGE,0,y,c)));
  [.07,1.82,3.57,5.32].forEach((y,e)=>{
    for(let i=0;i<felder;i++){ const m=-l/2+(i+.5)*fb, art=(i*3+e*5+(n||0))%7;
      box(g,fb-.28,.1,1.15,HOLZ,m,y+.03,0);
      const hoch=e===3?.5:1;
      if(art<3){ [-.27,.27].forEach((v,j)=>SM.karton(g,m+v*fb,y+.08,.03,fb*.4,(.7+((i+j+e)%3)*.2)*hoch,.9,(zufall()-.5)*.14)); }
      else if(art===3){ box(g,fb-.55,1.15*hoch,.95,0xd8e2ea,m,y+.08+.575*hoch,0); [.3,.75].forEach(u=>box(g,fb-.53,.07,.97,0xaebcc8,m,y+.08+u*hoch,0)); }
      else if(art===4){ for(let j=0;j<3;j++){ const px=m+(j-1)*fb*.28; walze(g,fb*.12,.9*hoch,j%2?0x3a7ad0:0x2e64b0,px,y+.08+.45*hoch,.05); walze(g,fb*.125,.06,METALL,px,y+.08+.62*hoch,.05); } }
      else if(art===5){ SM.karton(g,m,y+.08,0,fb*.7,.6*hoch,1.0,.04); SM.karton(g,m-.1,y+.08+.6*hoch,0,fb*.45,.45*hoch,.8,-.1); }
      else { for(let j=0;j<3;j++) box(g,fb*.26,(.55+(j%2)*.3)*hoch,.9,[0x3a9a5a,0xd85a3a,0x7a5ab0][(j+e)%3],m+(j-1)*fb*.29,y+.08+(.275+(j%2)*.15)*hoch,0); }
    } });
  return g;
}

/* ---------- Deko am Boden ---------- */
/* Stahlstütze mit gelb-schwarzem Fuß */
function stuetze(k,x,z){
  const g=gruppe(k.scene,x,0,z);
  box(g,.3,6.4,.3,STAHLBLAU,0,3.2,0); [-.18,.18].forEach(c=>box(g,.46,6.4,.07,0x3a6ab8,0,3.2,c));
  for(let i=0;i<5;i++) box(g,.62,.24,.62,i%2?SCHWARZ:WARN,0,.12+i*.24,0);
  box(g,.7,.14,.7,METALL2,0,6.45,0); box(g,.5,.4,.08,0x2a9a4a,0,3.0,.25); box(g,.26,.08,.04,WEISS,0,3.0,.3); box(g,.08,.26,.04,WEISS,0,3.0,.3);
  verschmelze(g); k.kreis(x,z,.45); k.verdecker(g,x,z,.45);
}
/* leere Paletten übereinander */
function palettenstapel(par,x,z,n,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  for(let i=0;i<n;i++){ const y=i*.23; [-.62,0,.62].forEach(a=>box(g,.18,.12,1.2,HOLZ2,a,y+.06,0)); for(let j=0;j<5;j++) box(g,1.6,.07,.18,j%2?HELLHOLZ:HOLZ,0,y+.16,-.5+j*.25); }
}
function fass(par,x,z,farbe){
  walze(par,.5,1.15,farbe,x,.58,z); [.25,.58,.92].forEach(y=>walze(par,.53,.07,METALL2,x,y,z)); walze(par,.46,.05,DUNKEL,x,1.17,z); walze(par,.09,.07,METALL,x+.2,1.2,z+.1);
}
function huetchen(par,x,z){ box(par,.55,.07,.55,SCHWARZ,x,.04,z); kegel(par,.22,.75,0xff6a10,x,.44,z); walze(par,.125,.11,WEISS,x,.45,z); }
/* gelb-schwarze Leitplanke entlang x */
function planke(par,x,z,l){
  [-l/2,0,l/2].forEach(a=>{ box(par,.22,.75,.22,WARN,x+a,.38,z); box(par,.36,.06,.36,SCHWARZ,x+a,.03,z); });
  const n=Math.round(l/.4); for(let i=0;i<n;i++) box(par,l/n,.24,.14,i%2?SCHWARZ:WARN,x-l/2+(i+.5)*l/n,.62,z);
}
/* Rollen Wickelfolie auf einem Ständer */
function folienrollen(par,x,z){
  box(par,1.5,.14,.8,METALL2,x,.07,z); [-.45,0,.45].forEach((a,i)=>{ walze(par,.2,1.0,i===1?0xa8dcf0:0xc8ecfa,x+a,.64,z); walze(par,.07,1.12,PAPPE2,x+a,.7,z); });
}
/* gestapelte blaue Klappkisten */
function klappkisten(par,x,z,n){
  for(let i=0;i<n;i++){ const y=i*.42; box(par,1.15,.36,.8,i%2?0x3a86c8:0x2a68a8,x,y+.2,z); box(par,1.22,.07,.87,DUNKEL,x,y+.39,z); [-.28,.28].forEach(a=>box(par,.3,.09,.04,DUNKEL,x+a,y+.24,z+.41)); }
}
function besen(par,x,z){
  walze(par,.3,.5,0xd83a2a,x+.65,.25,z); ring(par,.3,.025,METALL,x+.65,.5,z,Math.PI);
  box(par,.7,.16,.22,HOLZ2,x,.22,z); for(let i=0;i<9;i++) box(par,.05,.18,.18,0xd8b050,x-.3+i*.075,.09,z); strich(par,[x,.28,z],[x-.25,1.7,z-.1],.04,HELLHOLZ);
}
/* Feuerlöscher an der Wand */
function loescher(par,x,y,z){
  walze(par,.2,.8,ROT,x,y,z+.24); ball(par,.2,ROT,x,y+.4,z+.24,1,.6,1); walze(par,.06,.18,SCHWARZ,x,y+.55,z+.24); strich(par,[x,y+.6,z+.24],[x+.28,y+.2,z+.34],.03,SCHWARZ); box(par,.24,.26,.03,WEISS,x,y,z+.44);
}

/* Lagerperson mit leuchtender Warnweste */
function lagerperson(k,par,x,z,dreh,o){
  const f=SM.person(k,par,x,z,dreh,o), w=gruppe(f.rumpf,0,0,0), farbe=o.weste||0xd8f420;
  rohr(w,.255,.34,.6,farbe,0,1.13,0,14,true);
  [[.98,.333],[1.14,.312]].forEach(([y,r])=>laengs(ring(w,r,.022,0xe8eef4,0,y,0)));
  box(w,.025,.55,.02,DUNKEL,0,1.13,.31).rotation.x=-.14;
  verschmelze(w); k.kreis(x,z,.55*(o.gr||1)); return f;
}
/* kleiner Fahr-Roboter mit einem Päckchen, fährt eine Runde */
function roboter(k,weg){
  const g=lebt(k.scene,weg[0][0],0,weg[0][1]), r=gruppe(g,0,0,0);
  box(r,1.1,.28,.76,0x40b0c0,0,.3,0); box(r,1.16,.1,.82,DUNKEL,0,.18,0);
  [-.38,.38].forEach(a=>[-.38,.38].forEach(c=>laengs(walze(r,.14,.12,SCHWARZ,a,.14,c))));
  ball(r,.27,0xe8f4f8,.46,.58,0,.8,.9,1.1); [-.11,.11].forEach(c=>ball(r,.06,basis(0x203040),.66,.62,c)); box(r,.04,.04,.18,basis(0x203040),.68,.5,0);
  strich(r,[.42,.76,0],[.42,1.05,0],.022,METALL2);
  SM.karton(r,-.2,.44,0,.58,.42,.52,.1);
  verschmelze(r);
  const blink=lebt(g,.42,1.1,0), kugel=ball(blink,.08,basis(0xff5a20),0,0,0);
  k.anim.push(t=>{ kugel.visible=(t*2)%1<.6; });
  laeufer(k,g,weg,1.2,0,0);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=SM.huelle(k,{ B,T,H, himmelLicht:0xeef4ff, grund:0x50545c, staerke:.76, sonne:0xfff4e4, sonneStaerke:.36,
    wandBild:wandBild(), bodenBild:betonBild(), bodenWdh:[6,4.5], leiste:0x4a5260, sockel:.9, sockelFarbe:0x6a727e, oeffnung:{x:AX,b:4.55,h:4.75} });
  sc.background=new THREE.Color(0x14181e);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTor(k,sc,hinten);
  kuehlraum(k,sc,hinten);

  /* ---------- gelbe Bodenlinien und Warnstreifen vor dem Tor ---------- */
  const linien=[], strich2=(x,z,b,t,dreh)=>linien.push([x,.012,z,b,.012,t,WARN,dreh||0]);
  [-14.6,14.6].forEach(x=>strich2(x,-.5,.16,19));
  strich2(-4.2,-8.5,20.8,.16); strich2(0,9.0,29.4,.16);
  [AX-2.7,AX+2.7].forEach(x=>strich2(x,-10.9,.16,4.8));
  for(let i=0;i<8;i++) strich2(AX-2.1+i*.6,-12.25,.16,1.0,.7);
  for(let z=-7.4;z<8.4;z+=1.5) strich2(.2,z,.14,.75);
  SM.viele(sc,GEO.box,linien);

  /* ---------- Hochregale (in den Wandgruppen, blenden beim Drehen mit aus) ---------- */
  const rh=gruppe(hinten,0,0,0);
  hochregal(rh,-15.55,-12.75,0,4.2,1); hochregal(rh,15.85,-12.75,0,4.0,4);
  k.kasten(-15.55,-12.75,4.4,1.35); k.kasten(15.85,-12.75,4.2,1.35);
  const rl=gruppe(links,0,0,0), rr=gruppe(rechts,0,0,0);
  [-7.4,-.8,5.8].forEach((z,i)=>{ hochregal(rl,-17.05,z,Math.PI/2,5.8,i*2); hochregal(rr,17.05,z,-Math.PI/2,5.8,i*2+3); k.kasten(-17.05,z,1.4,5.95); k.kasten(17.05,z,1.4,5.95); });

  /* ---------- Rückwand: Rohre, Lüftung, Lampen, Uhr, Feuerlöscher ---------- */
  const wd=gruppe(hinten,0,0,0), Z=HINTEN;
  quer(walze(wd,.13,21.2,0xc8503a,-2.8,6.75,Z+.25)); quer(walze(wd,.09,21.2,0x3a8ac0,-2.8,6.4,Z+.2));
  for(let x=-13;x<=7;x+=4){ box(wd,.12,.62,.16,DUNKEL,x,6.6,Z+.1); }
  box(wd,4.6,.55,.5,METALL,-5.6,5.75,Z+.28); for(let i=0;i<9;i++) box(wd,.06,.58,.53,METALL2,-7.7+i*.52,5.75,Z+.28);
  [-14.4,-1.6,6.2,15.4].forEach(x=>{ box(wd,.16,.16,.5,DUNKEL,x,6.15,Z+.25); box(wd,1.3,.2,.4,DUNKEL,x,6.12,Z+.55); box(wd,1.16,.08,.3,basis(0xfff6d8),x,5.99,Z+.55); });
  laengs(walze(wd,.55,.12,STAHLBLAU,6.4,4.6,Z+.1)); laengs(walze(wd,.45,.14,WEISS,6.4,4.6,Z+.11)); strich(wd,[6.4,4.6,Z+.2],[6.4,4.95,Z+.2],.03,SCHWARZ); strich(wd,[6.4,4.6,Z+.2],[6.64,4.52,Z+.2],.035,SCHWARZ);
  loescher(wd,6.2,1.75,Z); loescher(wd,6.9,1.75,Z);
  /* Besen an der Wand */
  [-.5,0,.5].forEach((a,i)=>{ const x=-.5+a; strich(wd,[x,2.9,Z+.14],[x,1.45,Z+.14],.04,HELLHOLZ); box(wd,.34,.2,.16,[ROT,BLAU,GRUEN][i],x,1.35,Z+.16); box(wd,.34,.24,.1,0xd8b050,x,1.13,Z+.16); }); box(wd,1.5,.12,.1,DUNKEL,-.5,2.8,Z+.07);
  [wd,rh,rl,rr].forEach(g=>{ SM.sparsam(g); ohneSchatten(g); });
  /* Warnstreifen und Lampen an den Seitenwänden über den Regalen */
  [[links,-1],[rechts,1]].forEach(([w,v])=>{ const g=gruppe(w,0,0,0); [-9.5,-3.5,2.5,8.5].forEach(z=>{ box(g,.4,.2,1.3,DUNKEL,v*17.7,6.6,z); box(g,.3,.08,1.16,basis(0xfff6d8),v*17.7,6.46,z); });
    for(let i=0;i<8;i++) box(g,.06,.3,.5,i%2?SCHWARZ:WARN,v*17.96,1.2,9.9+i*.46); verschmelze(g); });

  /* ---------- Stützen und Deko am Boden ---------- */
  stuetze(k,-8.7,-.9); stuetze(k,8.4,2.6);
  const v=gruppe(sc,0,0,0);
  palettenstapel(v,-16.7,11.9,5,.06); k.kasten(-16.7,11.9,1.75,1.4);
  fass(v,-14.5,12.2,0x2a68a8); fass(v,-13.35,12.45,0x3a9a5a); k.kreis(-14.5,12.2,.55); k.kreis(-13.35,12.45,.55);
  planke(v,-9.6,12.3,3.2); k.kasten(-9.6,12.3,3.5,.4);
  klappkisten(v,-6.2,12.3,3); klappkisten(v,-4.9,12.4,2); k.kasten(-5.55,12.35,2.55,.95);
  folienrollen(v,-1.6,12.35); k.kasten(-1.6,12.35,1.55,.85);
  planke(v,2.6,12.3,3.2); k.kasten(2.6,12.3,3.5,.4);
  besen(v,5.9,12.4); k.kasten(6.15,12.4,1.4,.7);
  fass(v,14.0,12.3,0xd85a2a); fass(v,15.15,12.0,0x2a68a8); k.kreis(14.0,12.3,.55); k.kreis(15.15,12.0,.55);
  palettenstapel(v,16.8,11.7,4,-.08); k.kasten(16.8,11.7,1.75,1.4);
  klappkisten(v,12.0,12.4,2); k.kasten(12.0,12.4,1.25,.9);
  [[-14.0,9.7],[14.0,9.6],[8.0,-9.7],[13.9,-9.9],[-13.8,-10.2],[-7.4,9.7],[8.2,8.9]].forEach(([x,z])=>{ huetchen(v,x,z); k.kreis(x,z,.32); });
  SM.sparsam(v);

  /* ---------- Leben: Lagerleute, Fahr-Roboter, Maus ---------- */
  const leute=gruppe(sc,0,0,0);
  lagerperson(k,leute,-13.9,.6,1.35,{ farbe:BLAU, kappe:WARN, haar:0x5a3418, phase:1 });
  lagerperson(k,leute,6.4,-9.2,-.35,{ farbe:GRUEN, kappe:WEISS, haar:0x2a1a10, haut:SM.HAUT, weste:0xff7a18, winkt:true, phase:3 });
  lagerperson(k,leute,-6.2,5.8,.75,{ farbe:ROT, kappe:STAHLBLAU, haar:0xd89030, gr:.96, phase:5 });
  roboter(k,[[-7.0,.8],[-2.2,-2.4],[-1.8,-7.0],[1.2,-7.0],[-1.0,-.4],[-2.6,7.2],[-8.0,8.0]]);
  maeuschen(k,[[7.6,10.2],[11.6,10.0],[11.0,11.2],[8.2,11.3]],1.5,0);

  /* ---------- Licht (mit dem Hoflicht vier Punktlichter) ---------- */
  const kalt=new THREE.PointLight(0x80c8ff,.7,9,1.5); kalt.position.set(KX+.6,2.4,HINTEN+1.8); sc.add(kalt);
  [[-8,5.8,0],[8,5.8,0]].forEach(([x,y,z])=>{ const l=new THREE.PointLight(0xfff0d0,.3,18,1.5); l.position.set(x,y,z); sc.add(l); });

  return { tuer, start:[3.6,.4] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-8.6,-9.6],[-5.8,-9.8],[-1.4,-10.4],[.8,-5.8],[4.8,-10.4],[12.6,-9.6],[-14.8,-2.6],[-8.6,-5.2],[-1.6,-2.4],[2.2,-.8],
  [7.4,-3.4],[15.0,-1.6],[-14.8,7.6],[-9.0,7.0],[-3.6,3.0],[2.8,2.6],[9.4,2.2],[10.2,7.8],[-.6,10.6],[15.0,7.6]];

/* ein Milchkarton mit spitzem Dach und blauem Etikett */
function milch(par,x,y,z){
  box(par,.3,.46,.3,WEISS,x,y+.23,z); const d=rohr(par,.001,.22,.17,WEISS,x,y+.545,z,4); d.rotation.y=Math.PI/4; box(par,.04,.08,.22,0x5ab0e8,x,y+.62,z);
  box(par,.31,.17,.31,0x2f86d8,x,y+.18,z); ball(par,.055,WEISS,x,y+.18,z+.155,1,1.2,.3);
}
/* ein Büschel Bananen: gebogene Früchte an einem gemeinsamen Stiel, Mitte bei (x,y,z) */
function bananen(par,x,y,z,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0;
  [-.2,-.07,.07,.2].forEach((c,i)=>{ const b=gruppe(g,0,.05+(i%2)*.06,c); b.rotation.x=c*.8;
    ring(b,.34,.075,i%2?0xf8d424:0xffe448,0,.34,0,2.0).rotation.z=-Math.PI/2-1.0;
    ball(b,.055,0x6a4a10,.29,.16,0); });
  box(g,.12,.18,.34,0x8a9a28,-.3,.24,0).rotation.z=.5; box(g,.08,.1,.14,HOLZ3,-.36,.34,0);
}

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-3.7, z:HINTEN, wand:'hinten', steh:[-3.7,-11.3], kasten:[2.3,.8], treffer:[2.2,3.1,.8], trefferY:1.2, baue(g){ /* 1 Lagerliste */
      box(g,2.1,2.8,.12,0xc08c50,0,2.65,.1); box(g,2.2,.1,.14,HOLZ2,0,1.22,.1);
      SM.tafel(g,listenBild(),1.74,2.32,0,2.5,.17);
      box(g,1.0,.34,.14,METALL2,0,3.9,.22); box(g,.8,.1,.18,METALL,0,3.8,.23); ring(g,.18,.05,METALL,0,4.1,.2,Math.PI); laengs(walze(g,.06,.2,DUNKEL,0,3.97,.26));
      strich(g,[.9,3.9,.2],[1.22,2.5,.22],.012,SCHWARZ); strich(g,[1.22,2.5,.22],[1.18,1.75,.22],.06,ROT); kegel(g,.06,.14,SCHWARZ,1.176,1.68,.22).rotation.z=Math.PI; } },
  { x:-7.5, z:HINTEN, wand:'hinten', steh:[-7.5,-11.3], kasten:[1.4,.8], treffer:[1.4,3.3,.8], trefferY:1.1, baue(g,k){ /* 2 Kühlraum-Thermometer */
      box(g,1.3,3.1,.14,STAHLBLAU,0,2.75,.1); box(g,1.12,2.9,.08,FROST,0,2.75,.19);
      box(g,.26,1.9,.06,0xb8ccd8,-.14,2.65,.24); box(g,.16,1.84,.07,WEISS,-.14,2.65,.25);
      ball(g,.27,0x2a78e0,-.14,1.68,.28,1,1,.5); ball(g,.07,0xa8d8ff,-.24,1.76,.41,1,1,.4);
      const s=lebt(g,-.14,1.8,.3); box(s,.12,1.0,.03,0x2a78e0,0,.5,0); k.anim.push(t=>{ s.scale.y=.72+Math.sin(t*.8)*.12; });
      for(let i=0;i<9;i++) box(g,i%2?.18:.32,.045,.03,DUNKEL,i%2?.15:.22,1.95+i*.21,.25);
      flocke(g,0,3.92,.26,.28,0x2a78e0,.028); } },
  { x:-11.4, z:3.9, dreh:.12, steh:[-10.6,6.3], kasten:[3.9,2.0], treffer:[3.8,2.4,1.7], baue(g){ /* 3 Hubwagen mit Palette */
      const R=0xe0301c;
      /* Gabeln unter der Palette */
      [-.45,.45].forEach(c=>{ box(g,2.7,.14,.3,R,-.45,.17,c); laengs(walze(g,.09,.26,SCHWARZ,-1.65,.09,c)); });
      SM.palette(gruppe(g,-.6,.2,0),0,0,2.1,1.5);
      [[-.5,-.36],[.5,-.36],[-.5,.36],[.5,.36]].forEach(([a,c],i)=>{ SM.karton(g,-.6+a,.37,c,.94,.66,.68,(i%2?.04:-.03)); });
      /* Pumpe, Deichsel und großer Griff */
      box(g,.4,.75,1.25,R,1.0,.5,0); walze(g,.2,.55,R,1.35,.7,0); walze(g,.11,.2,METALL,1.35,1.06,0);
      laengs(walze(g,.24,.34,SCHWARZ,1.42,.24,0)); laengs(walze(g,.09,.38,METALL,1.42,.24,0));
      strich(g,[1.35,1.0,0],[1.85,2.05,0],.085,R);
      const gr=ring(g,.3,.065,SCHWARZ,1.95,2.25,.0); gr.scale.y=.85; strich(g,[1.72,2.22,0],[2.18,2.28,0],.04,SCHWARZ); } },
  { x:-5.1, z:-4.0, steh:[-4.5,-1.9], r:1.25, treffer:[2.1,4.0,1.8], baue(g){ /* 4 Kartonturm */
      const L=[[0,0,1.9,1.05,1.5,.06,PAPPE],[.14,1.05,1.45,.9,1.25,-.22,PAPPE3],[-.12,1.95,1.6,.75,1.15,.18,PAPPE2],[.16,2.7,1.15,.7,1.0,-.14,PAPPE],[-.02,3.4,.82,.55,.8,.3,PAPPE3]];
      L.forEach(([x,y,b,h,t,d,f])=>{ const q=gruppe(g,x,y,0); q.rotation.y=d; box(q,b,h-.02,t,f,0,h/2,0); box(q,b*.15,.025,t+.02,0xf0dcae,0,h,0); box(q,b*.15,h*.28,.025,0xf0dcae,0,h*.86,t/2+.012);
        /* Pfeile nach oben */
        [b*.25,b*.38].forEach(a=>{ box(q,.05,h*.28,.025,SCHWARZ,a,h*.3,t/2+.014); [-1,1].forEach(s=>strich(q,[a,h*.47,t/2+.02],[a+s*.07,h*.36,t/2+.02],.022,SCHWARZ)); });
        box(q,b*.28,h*.2,.02,WEISS,-b*.24,h*.34,t/2+.012); }); } },
  { x:4.3, z:-4.5, steh:[3.7,-2.4], kasten:[3.5,1.7], treffer:[3.4,2.3,1.6], baue(g){ /* 5 Bananenkisten */
      [[-.82,0],[.82,0],[0,.76]].forEach(([x,y])=>{
        box(g,1.54,.08,1.15,0xd8c490,x,y+.05,0); [-1,1].forEach(v=>{ box(g,1.54,.62,.08,0xf0e0ac,x,y+.34,v*.54); box(g,.08,.62,1.1,0xe4d29c,x+v*.73,y+.34,0); });
        box(g,1.56,.13,.02,0x2a8a4a,x,y+.25,.59); ball(g,.15,0x2a6ac8,x,y+.43,.585,1.5,.8,.12); box(g,.4,.09,.03,SCHWARZ,x-.45,y+.5,.585); box(g,.4,.09,.03,SCHWARZ,x+.45,y+.5,.585);
        bananen(g,x-.32,y+.55,.17,.5); bananen(g,x+.38,y+.57,-.12,-.4); bananen(g,x+.18,y+.52,.28,2.7); bananen(g,x-.3,y+.5,-.24,3.5); });
      bananen(g,.05,1.6,.1,1.2); } },
  { x:2.9, z:HINTEN, wand:'hinten', steh:[2.9,-11.3], kasten:[4.1,.8], treffer:[4.1,3.0,.8], trefferY:1.4, baue(g){ /* 6 Herkunftskarte */
      box(g,4.0,2.8,.1,HOLZ2,0,2.9,.09); box(g,3.84,2.64,.06,CREME,0,2.9,.13);
      SM.tafel(g,kartenBild(),3.66,2.44,0,2.9,.175);
      [[.15,3.44,ROT],[-.7,2.28,GELB],[.17,2.47,ORANGE],[1.03,3.22,GRUEN],[-1.16,3.38,BLAU]].forEach(([x,y,f])=>{ ball(g,.09,f,x,y+.08,.29); strich(g,[x,y,.19],[x,y+.08,.28],.012,METALL); });
      [-1.85,1.85].forEach(x=>[1.66,4.14].forEach(y=>ball(g,.07,METALL,x,y,.17))); } },
  { x:-12.5, z:-5.4, dreh:.2, steh:[-11.2,-3.5], r:1.15, treffer:[2.0,3.0,1.5], baue(g){ /* 7 Rollwagen mit Milch */
      const M=0xdde2ea;
      [-.85,.85].forEach(x=>[-.55,.55].forEach(z=>{ walze(g,.05,2.5,M,x,1.55,z); laengs(walze(g,.14,.12,SCHWARZ,x,.14,z)); box(g,.1,.14,.14,METALL2,x,.28,z); }));
      [.36,1.3,2.24].forEach(y=>{ box(g,1.78,.08,1.18,METALL2,0,y,0); [-.55,.55].forEach(z=>strich(g,[-.85,y+.3,z],[.85,y+.3,z],.022,M)); [-.85,.85].forEach(x=>strich(g,[x,y+.3,-.55],[x,y+.3,.55],.022,M)); });
      [-.85,.85].forEach(x=>strich(g,[x,2.8,-.55],[x,2.8,.55],.045,M)); strich(g,[-.85,2.8,-.55],[.85,2.8,-.55],.045,M);
      for(let i=-2;i<=2;i++) strich(g,[i*.34,.36,-.56],[i*.34,2.8,-.56],.015,M);
      [.4,1.34,2.28].forEach(y=>[-.6,-.2,.2,.6].forEach(x=>[-.24,.22].forEach(z=>milch(g,x,y,z)))); } },
  { x:13.0, z:4.3, dreh:-.35, steh:[11.4,5.7], r:1.1, treffer:[1.9,3.2,1.7], baue(g){ /* 8 Sackkarre */
      const F=0x2a62c0;
      [-.55,.55].forEach(x=>{ strich(g,[x,.25,.05],[x*.85,2.75,-.6],.075,F); strich(g,[x*.85,2.75,-.6],[x*.85,3.0,-.82],.075,F); strich(g,[x*.85,2.94,-.77],[x*.85,3.06,-.9],.11,SCHWARZ);
        const w=gruppe(g,x*1.45,.34,-.2); quer(walze(w,.34,.22,SCHWARZ,0,0,0)); quer(walze(w,.16,.25,METALL,0,0,0)); quer(walze(w,.06,.28,ROT,0,0,0)); });
      quer(walze(g,.05,1.65,METALL2,0,.34,-.2));
      [.8,1.5,2.2].forEach(y=>{ const z=.05-(y-.25)*.26; strich(g,[-.53,y,z],[.53,y,z],.05,F); });
      strich(g,[-.47,2.75,-.6],[.47,2.75,-.6],.065,F);
      box(g,1.3,.09,.9,METALL,0,.12,.45);
      /* zwei zugebundene Säcke */
      [[.19,.35,1],[1.17,.12,.9]].forEach(([y,z,s])=>{ const q=gruppe(g,0,y,z); q.scale.setScalar(s); q.rotation.x=-.12;
        ball(q,.5,SACK,0,.4,0,1.15,.85,.75); rohr(q,.18,.42,.4,SACK,0,.75,0,14); laengs(ring(q,.19,.045,0x8a5a2a,0,.95,0)); kegel(q,.24,.24,SACK,0,1.07,0).rotation.z=Math.PI; box(q,.4,.3,.03,0xd8a050,0,.42,.39); ball(q,.09,GRUEN,0,.42,.41,1,1.3,.2); }); } },
  { x:5.5, z:5.5, dreh:-.12, steh:[4.7,7.8], kasten:[3.9,1.9], treffer:[3.7,2.7,1.7], baue(g){ /* 9 Packtisch */
      box(g,3.6,.14,1.5,HELLHOLZ,0,1.1,0); [-1.65,1.65].forEach(x=>[-.62,.62].forEach(z=>box(g,.14,1.05,.14,STAHLBLAU,x,.53,z))); box(g,3.3,.09,1.2,METALL2,0,.35,0);
      SM.karton(g,-1.0,.39,0,.9,.46,.8,.1); SM.karton(g,.2,.39,0,.8,.36,.8,-.15);
      /* Rolle Packpapier hinten auf Haltern */
      [-1.6,1.6].forEach(x=>box(g,.1,1.15,.1,STAHLBLAU,x,1.72,-.66)); quer(walze(g,.26,2.9,0xc89860,0,2.2,-.66)); quer(walze(g,.07,3.4,METALL,0,2.2,-.66)); box(g,2.85,.75,.03,0xd8ac74,0,1.78,-.45).rotation.x=.12;
      /* Paket mit Schleife aus Klebeband und offener Karton mit Füllstoff */
      SM.karton(g,-1.05,1.17,.05,.9,.55,.75,.25);
      const o=gruppe(g,.12,1.17,-.02); box(o,.85,.4,.7,PAPPE,0,.2,0); [-1,1].forEach(v=>{ box(o,.34,.04,.7,PAPPE3,v*.56,.44,0).rotation.z=v*.5; }); for(let i=0;i<14;i++){ const s=box(o,.2,.05,.13,i%2?0xdcb884:0xc89c64,-.28+(i%5)*.14,.39+(i%3)*.04,-.2+Math.floor(i/5)*.2); s.rotation.set((zufall()-.5)*.9,zufall()*3,(zufall()-.5)*.9); }
      /* Tisch-Abroller: schwerer roter Fuß mit großer brauner Klebeband-Rolle */
      const a=gruppe(g,1.15,1.17,.3); a.scale.setScalar(1.15);
      box(a,.9,.18,.4,ROT,0,.09,0); [-.19,.19].forEach(z=>{ box(a,.44,.28,.06,ROT,-.1,.3,z); });
      ring(a,.24,.1,0xc88a30,-.1,.46,0); laengs(walze(a,.14,.3,CREME,-.1,.46,0)); laengs(walze(a,.045,.46,METALL,-.1,.46,0));
      box(a,.14,.22,.34,ROT,.36,.26,0); box(a,.34,.025,.24,0xe0b058,.2,.52,0).rotation.z=-.45; } },
  { x:12.2, z:-4.8, steh:[11.2,-2.3], kasten:[5.0,2.5], treffer:[4.8,3.8,2.2], baue(g,k){ /* 10 Gabelstapler, Gabeln zeigen nach links */
      const Y=0xffc40c, Y2=0xe0a000;
      /* Karosserie, Gegengewicht rechts */
      box(g,2.6,.75,1.7,Y,.45,.85,0); box(g,.9,1.15,1.72,Y,1.45,1.25,0); laengs(walze(g,.5,1.7,Y2,1.9,1.25,0)); box(g,.75,.45,1.55,Y,-.55,1.4,0);
      for(let i=0;i<6;i++) box(g,.16,.2,.05,i%2?SCHWARZ:WEISS,.85+i*.16,.78,.875);
      [-1,1].forEach(v=>box(g,.1,.14,.2,ROT,2.38,1.35,v*.55));
      /* vier Räder */
      [[-.55,.52],[1.55,.42]].forEach(([x,r])=>[-1,1].forEach(v=>{ laengs(walze(g,r,.42,SCHWARZ,x,r,v*.88)); laengs(walze(g,r*.5,.46,METALL,x,r,v*.88)); laengs(walze(g,r*.17,.5,Y2,x,r,v*.88)); ring(g,r+.09,.07,DUNKEL,x,r,v*.9,Math.PI); }));
      /* Fahrersitz, Lenkrad und Schutzdach */
      box(g,.6,.16,.7,SCHWARZ,.7,1.35,0); box(g,.16,.75,.7,SCHWARZ,1.02,1.75,0);
      strich(g,[-.35,1.55,0],[-.05,2.0,0],.05,DUNKEL); ring(g,.26,.045,SCHWARZ,-.03,2.05,0).rotation.set(Math.PI/2,.6,0,'YXZ');
      [[-.75,1.5],[1.35,1.8]].forEach(([x,y])=>[-.75,.75].forEach(z=>strich(g,[x,y,z],[x<0?-.6:1.2,3.35,z],.065,DUNKEL)));
      box(g,2.1,.1,.18,DUNKEL,.3,3.38,-.75); box(g,2.1,.1,.18,DUNKEL,.3,3.38,.75); for(let i=0;i<5;i++) box(g,.14,.08,1.6,DUNKEL,-.6+i*.45,3.38,0);
      /* Hubmast und flache Gabeln */
      [-.6,.6].forEach(z=>{ box(g,.18,3.4,.16,METALL2,-1.15,1.9,z); box(g,.1,3.0,.1,METALL,-1.02,1.9,z*.8); });
      [.9,2.4,3.55].forEach(y=>box(g,.14,.16,1.36,METALL2,-1.15,y,0));
      box(g,.12,.75,1.6,DUNKEL,-1.32,.68,0);
      [-.45,.45].forEach(z=>{ box(g,.14,.95,.26,METALL,-1.42,.65,z); box(g,1.15,.1,.28,METALL,-1.96,.22,z); });
      /* drehende Warnleuchte auf dem Dach */
      walze(g,.2,.1,DUNKEL,.9,3.48,0);
      const l=lebt(g,.9,3.67,0); ball(l,.2,basis(0xff8a10),0,0,0,1,1.1,1); box(l,.46,.09,.07,basis(0xfff0a0),0,0,0);
      const s=schein(l,'rgba(255,150,30,.6)',0,0,0,1.1);
      k.anim.push(t=>{ l.rotation.y=t*6; const q=.9+Math.sin(t*12)*.35; s.scale.set(q,q,1); }); } }
];

return { titel:'Das Lager', breite:B, tiefe:T, oben:['14,18,24','40,48,58','78,88,100'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Laderampe und Hof. Abends hinter dem Supermarkt. Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Die beiden Hecktüren des Lieferwagens schwingen auf, eine Ladeschräge fährt aus, die Figur steigt in den Laderaum. */
RAEUME3D.supermarkt[4] = (function(){
const B=36, T=27;
const VX=-4, VZ=-6.1, VG=1.25;           /* Lieferwagen: Mitte und Größe */
const HECK=VZ+2.7*VG, BODEN=.77*VG;      /* hintere Kante und Höhe des Laderaums */
const SCHRAEG=1.5;                       /* Länge der Ladeschräge */
const FRONT=-10;                         /* Vorderwand des Supermarkts */
const H1=SM.HOLZ, H2=SM.HOLZ2, H3=SM.HOLZ3, HH=SM.HELLHOLZ, ROT=SM.ROT, GRUEN=SM.GRUEN, DGRUEN=SM.DUNKELGRUEN, BLAU=SM.BLAU, GELB=SM.GELB, ORANGE=SM.ORANGE, WEISS=SM.WEISS, CREME=SM.CREME, SCHWARZ=SM.SCHWARZ, METALL=SM.METALL, METALL2=SM.METALL2, DUNKEL=SM.DUNKEL, PAPPE=SM.PAPPE, LAUB=SM.LAUB, LAUB2=SM.LAUB2, LAUB3=SM.LAUB3;
const ohneSchatten=g=>g.traverse(m=>{ m.castShadow=false; });
const fern=g=>{ ohneSchatten(g); SM.sparsam(g); return g; };
const flach=(par,w,t,tex,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,t),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const kachel=(tex,x,y)=>{ tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.repeat.set(x,y); return tex; };
const licht=(sc,x,y,z,farbe,staerke,weit)=>{ const l=new THREE.PointLight(farbe,staerke,weit,1.5); l.position.set(x,y,z); sc.add(l); return l; };

/* ---------- Abendhimmel, Wolken, Boden ---------- */
function grund(k){
  const sc=SM.freiluft(k,{ himmelLicht:0xffe2d0, grund:0x6e5c68, staerke:.76, sonne:0xffb87a, sonneStaerke:.5, boden:false });
  const himmel=bild(8,512,g=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#3a2e72'); v.addColorStop(.24,'#644c94'); v.addColorStop(.37,'#b86a98'); v.addColorStop(.45,'#f28868'); v.addColorStop(.51,'#ffc070'); v.addColorStop(1,'#ffc070'); g.fillStyle=v; g.fillRect(0,0,8,512); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(88,24,18),basis(0xffffff,{map:himmel,side:THREE.BackSide})));
  /* untergehende Sonne und erste Sterne */
  ball(sc,3.6,basis(0xffd890),-52,5,-58,1,1,.3).castShadow=false; schein(sc,'rgba(255,170,90,.8)',-50,5,-55,24);
  const sterne=[]; for(let i=0;i<70;i++){ const a=i*2.399, h=.45+zufall()*.5, r=80*Math.sqrt(1-h*h); sterne.push([Math.cos(a)*r,80*h,Math.sin(a)*r,.13,.13,.13,0xfff6d8]); }
  const st=SM.viele(sc,GEO.sph,sterne); st.material=basis(0xffffff);
  const wolke=leuchtBild('rgba(255,178,170,.9)');
  [[-40,17,-60,24],[-8,22,-66,20],[26,16,-62,26],[58,20,-30,20],[-62,19,-6,22],[60,15,22,24],[-30,21,58,22],[18,17,62,26]].forEach(([x,y,z,w],i)=>{
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:wolke,transparent:true,depthWrite:false,opacity:.75})); s.position.set(x,y,z); s.scale.set(w,w*.22,1); sc.add(s); k.anim.push(t=>{ s.position.x=x+Math.sin(t*.05+i*2)*5; }); });
  /* Wiese weit außen, darauf der Hof aus Asphalt, Gehwege aus Pflaster und die Straße */
  flach(sc,260,260,kachel(SM.kornBild('#5e7c46',['rgba(160,190,100,.4)','rgba(40,70,30,.4)'],true),28,28),0,-.014,0);
  flach(sc,39,28.4,kachel(SM.kornBild('#827a80',['rgba(220,206,200,.28)','rgba(40,30,40,.3)','rgba(170,150,140,.25)']),8,6),0,0,.7);
  flach(sc,39,1.7,kachel(SM.pflasterBild([178,134,112],'#5e463e'),11,.5),0,.004,-9.2);
  flach(sc,3,25,kachel(SM.pflasterBild([166,146,134],'#5a4a44'),.9,7),-17.9,.006,2.1);
  flach(sc,3,25,kachel(SM.pflasterBild([166,146,134],'#5a4a44'),.9,7),17.9,.006,2.1);
  flach(sc,90,4.6,kachel(SM.kornBild('#5a545e',['rgba(200,190,200,.25)','rgba(20,15,30,.3)']),20,1),0,-.004,18.4);
  /* Fahrbahnmarken, Parkstreifen und Gullys */
  const m=gruppe(sc,0,0,0);
  for(let i=-14;i<=14;i++) box(m,1.5,.01,.16,0xe8dcc0,i*3,.006,18.4);
  [-7,-1].forEach(x=>box(m,.14,.01,5.6,GELB,x,.008,-4.6));
  [[-9.2,10.6],[-9.2,13],[-4.4,13],[.4,13]].forEach(([x,z])=>box(m,.12,.008,1.8,0xd8d0c4,x,.007,z-.4));
  [[1.2,1.8],[-10.4,-6.2],[9.8,7.2]].forEach(([x,z])=>{ walze(m,.5,.02,0x4a4650,x,.008,z); [-.24,0,.24].forEach(v=>box(m,.7,.012,.08,0x2a262e,x,.022,z+v)); });
  ohneSchatten(m); verschmelze(m);
  const laub=[]; for(let i=0;i<150;i++) laub.push([-9+zufall()*18,.018,-2+zufall()*7,.06+zufall()*.07,.008,.04+zufall()*.04,[0xd8782a,0xe8b030,0xa85a24][i%3],zufall()*3]); SM.viele(sc,GEO.box,laub);
}

/* ---------- Supermarkt von hinten mit Laderampe ---------- */
function gebaeude(k){
  const w=k.wand('hinten');
  SM.mauer(w,SM.ziegelBild([170,84,58],'#c8b09a'),37,5.6,3.2,0,2.8,FRONT-1.6);
  const g=gruppe(w,0,0,0), warm=basis(0xffd880);
  box(g,37.4,.32,3.5,0xb8a898,0,5.72,FRONT-1.55); box(g,37.2,.18,.2,0x8a6a5a,0,5.46,FRONT+.06); box(g,37.1,.4,.12,0x6a5a5c,0,.2,FRONT+.04);
  /* obere Fensterreihe mit Licht */
  [-15.2,-12.2,-9.8,-7.4,.4,2.8,5.2,7.6,10,12.4,16.6].forEach((x,i)=>{
    box(g,1.5,1.05,.1,CREME,x,4.4,FRONT+.03); box(g,1.3,.86,.06,i%4===2?0x6a74a0:warm,x,4.4,FRONT+.08); box(g,.08,.9,.05,CREME,x,4.4,FRONT+.12); box(g,1.35,.07,.05,CREME,x,4.4,FRONT+.12); box(g,1.65,.12,.26,0xb8a898,x,3.82,FRONT+.12); });
  /* zwei kleine Fenster unten links */
  [-15.6,-7.4].forEach(x=>{ box(g,1.3,1.1,.1,CREME,x,2.1,FRONT+.03); box(g,1.1,.9,.06,warm,x,2.1,FRONT+.08); box(g,.08,.94,.05,CREME,x,2.1,FRONT+.12); box(g,1.46,.12,.24,0xb8a898,x,1.5,FRONT+.1); });
  /* rundes Schild mit Apfel, ohne Schrift */
  walze(g,.95,.14,DGRUEN,-3.4,4.65,FRONT+.1).rotation.x=Math.PI/2; walze(g,.8,.16,CREME,-3.4,4.65,FRONT+.11).rotation.x=Math.PI/2; ball(g,.5,ROT,-3.4,4.55,FRONT+.2,1.05,.95,.25); strich(g,[-3.4,4.95,FRONT+.28],[-3.3,5.22,FRONT+.28],.05,H3); ball(g,.17,LAUB,-3.08,5.14,FRONT+.28,1.4,.6,.3);
  /* Wandlampen und Lüftung */
  [-12.6,-.6,11.8].forEach(x=>{ box(g,.14,.14,.34,DUNKEL,x,3.55,FRONT+.18); ball(g,.17,warm,x,3.38,FRONT+.34); kegel(g,.28,.2,DUNKEL,x,3.6,FRONT+.34); schein(w,'rgba(255,196,110,.5)',x,3.35,FRONT+.5,1.8); });
  /* Dachaufbauten */
  [-12,-2,8].forEach((x,i)=>{ box(g,1.8,.8,1.4,0x9a949c,x,6.25,FRONT-1.8); walze(g,.45,.12,DUNKEL,x,6.72,FRONT-1.8); if(i!==1){ box(g,.5,1.4,.5,0x8a4a3a,x+3,6.5,FRONT-2.2); box(g,.66,.14,.66,DUNKEL,x+3,7.26,FRONT-2.2); } });
  verschmelze(g);
  /* Rampe: Betonsockel mit gelb-schwarzer Kante, Gummipuffern, Treppe und Waren */
  const r=gruppe(k.scene,0,0,0);
  box(r,10.6,1.05,2.05,0xa49c9c,5.1,.525,-9.0); box(r,10.7,.14,2.15,0xbcb4b0,5.1,1.1,-9.0);
  for(let i=0;i<21;i++) box(r,.5,.15,.06,i%2?DUNKEL:GELB,.05+i*.505,1.08,-7.9);
  [1.2,3.8,6.4,9].forEach(x=>box(r,.5,.6,.16,SCHWARZ,x,.55,-7.93));
  [0,1,2,3].forEach(i=>box(r,.3,1.0-i*.25,1.7,0x948c90,-.35-i*.3,(1.0-i*.25)/2,-9.15));
  [[2.2,-9.35,.9,.8,.1],[3.25,-9.4,.8,.6,-.15],[2.7,-9.35,.7,.55,.3]].forEach(([x,z,b,h,d],i)=>SM.karton(r,x,i===2?1.97:1.17,z,b,h,.75,d));
  SM.palette(r,8.7,-9.1,1.7,1.3).position.y=1.17;
  [[8.3,0],[9.1,0],[8.7,1]].forEach(([x,e])=>{ ball(r,.42,0xd8c090,x,1.62+e*.52,-9.1,1.05,.78,1.1); ball(r,.14,0xc0a470,x,1.97+e*.52,-9.1,1.2,.6,1); });
  SM.obstkiste(r,4.7,1.17,-9.3,{b:1.1,t:.75,art:'kuerbis',n:4}); SM.obstkiste(r,10.0,1.17,-9.3,{b:.7,t:.7,art:'apfel',n:9});
  SM.sparsam(r); k.kasten(5.1,-9.0,10.7,2.1); k.kasten(-.8,-9.15,1.4,1.7);
  /* gestreiftes Vordach und Lichterkette */
  const v=gruppe(w,0,0,0); SM.markise(v,5.2,3.55,FRONT+.1,10.4,1.25,DGRUEN,CREME); verschmelze(v);
  const kette=[]; for(let i=0;i<=40;i++){ const x=-.1+i*.265; kette.push([x,2.95-Math.abs(Math.sin(i/8*Math.PI))*.14,FRONT+1.34,.055,.07,.055,[0xffe080,0xffb060,0xfff2c0][i%3]]); }
  SM.viele(w,GEO.sph,kette).material=basis(0xffffff);
  /* Mitarbeiter auf der Rampe */
  const p=gruppe(k.scene,6.3,1.17,-8.35); SM.person(k,p,0,0,.15,{ farbe:0x2e8a5a, schuerze:DGRUEN, haar:0x3a2410, haut:SM.HAUT, phase:3 });
  /* alles hinter der Vorderwand ist gesperrt */
  k.kasten(0,(-T/2+FRONT)/2,B,FRONT+T/2);
}

/* ---------- Ausgang: Lieferwagen mit Hecktüren, Zahlenschloss und Ladeschräge ---------- */
function ladeklappe(k){
  const sc=k.scene, w=SM.lieferwagen(sc,VX,VZ,Math.PI/2,{ gr:VG });
  k.kasten(VX,-5.9,3.5,6.65);
  const lg=gruppe(w.g,-2.85,1.78,0); lg.rotation.y=-Math.PI/2;
  box(lg,1.24,1.08,.06,DUNKEL,0,.08,-.04); const zs=SM.zahlenschloss(lg,0,-.02,.08); zs.scale.setScalar(1.15); verschmelze(lg);
  /* Ladeschräge, fährt erst nach dem Öffnen unter dem Wagen hervor */
  const rampe=gruppe(sc,VX,0,HECK), r2=gruppe(rampe,0,BODEN/2,SCHRAEG/2); r2.rotation.x=Math.atan2(BODEN,SCHRAEG);
  const L=Math.hypot(BODEN,SCHRAEG);
  box(r2,1.7,.08,L,0x8a909a,0,-.05,0); for(let i=0;i<6;i++) box(r2,1.56,.03,.07,GELB,0,0,-L/2+.14+i*(L-.28)/5); [-1,1].forEach(v=>box(r2,.1,.14,L,METALL2,v*.88,0,0));
  verschmelze(r2); rampe.visible=false;
  /* Licht im Laderaum */
  const innen=licht(sc,VX,2.8,HECK-.9,0xffe0a8,0,6);
  let tuer=null;
  tuer=ausgang(k,{ steh:[VX,-.5], durch:[VX,HECK-.95], treffer:{x:VX,y:2.15,z:HECK+.2,b:3.1,h:3,t:.7}, name:'Ladeklappe', einfach:'Auto-Klappe', schildOben:[VX,4.35,HECK+.3], glanz:[VX,3.8,HECK+.5],
    blick:{ pitch:.3, zoom:.85 }, losNach:1.6, warte:.5,
    bewege:auf=>{ w.oeffne(Math.min(1,auf*1.15)); lg.visible=!(tuer && tuer.offen); const u=Math.max(0,Math.min(1,(auf-.55)/.4)); rampe.visible=u>.02; rampe.position.z=HECK-SCHRAEG*(1-u); innen.intensity=auf*.9; } });
  /* die Figur steigt über die Schräge in den Laderaum */
  k.anim.push(()=>{ if(!tuer.offen) return; const f=k.figur(); if(!f||!f.position) return; const z=f.position.z; f.position.y=z<HECK+SCHRAEG?Math.min(1,(HECK+SCHRAEG-z)/SCHRAEG)*BODEN:0; });
  return tuer;
}

/* ---------- Leben: Fahrerin, Katze, Falter, Vögel ---------- */
function leben(k){
  const sc=k.scene;
  SM.person(k,sc,-7.3,-1.5,.45,{ farbe:ORANGE, hose:0x3b4a6b, haar:0xb8601c, kappe:BLAU, winkt:true, phase:1 }); k.kreis(-7.3,-1.5,.45);
  katze(k,[[-5.6,6.6],[-.6,8.2],[.8,11.4],[-5.2,10.8],[-7,8.6]],1.0);
  [[2.2,3.7,-1.1,0xffe27a,0,.45],[2.2,4.3,-1.2,0xfff6dc,2.4,.5],[2.3,3.1,-1.0,0xffb86a,4.3,.4]].forEach(f=>SM.falter(k,f[0],f[1],f[2],f[3],f[4],f[5]).scale.setScalar(.45));
  /* Vögel: sitzen auf dem Dach, andere fliegen */
  [[-14,.3],[-6.4,-.5],[3.6,.2],[13,-.2]].forEach(([x,d],i)=>{ const v=SM.vogel(k.wand('hinten'),x,5.9,FRONT-.1,-Math.PI/2+d,i%2?0x6a6a7a:0x8a5a3a); k.anim.push(t=>{ v.g.rotation.y=-Math.PI/2+d+Math.sin(t*.7+i*2)*.6; }); });
  [[-8,6.8,-14,5,.4,0],[9,7.6,-6,7,.3,2],[-20,6.4,8,4,.45,4],[22,7,2,5,.35,1]].forEach(([x,y,z,r,s,p])=>{ const v=SM.vogel(sc,x,y,z,0,0x3a3448,0x6a5a68); v.g.scale.setScalar(1.3);
    k.anim.push(t=>{ const u=t*s+p; v.g.position.set(x+Math.cos(u)*r,y+Math.sin(u*2.3)*.3,z+Math.sin(u)*r); v.g.rotation.y=Math.atan2(-Math.cos(u),-Math.sin(u)); const a=Math.sin(t*9+p)*.8; v.fluegel[0].rotation.x=a; v.fluegel[1].rotation.x=-a; }); });
}

/* ---------- Ausstattung im Hof (feste Dinge mit Hindernis) ---------- */
function hofdeko(k){
  const sc=k.scene, g=gruppe(sc,0,0,0);
  /* Bäume in Baumscheiben */
  [[-15.8,1.6,4.2],[15.8,.8,4.0],[-15.6,12,3.6],[15.7,11.9,3.8],[5.6,12.1,3.2]].forEach(([x,z,h],i)=>{ walze(g,.8,.1,0x6a4a36,x,.05,z); ring(g,.8,.08,0xb0a49c,x,.09,z).rotation.x=Math.PI/2; const baum=SM.laubbaum(sc,x,z,h,i%2?0x6a8a34:0x8a8a30); k.verdecker(baum,x,z,1.1); [0,1,2,3,4].forEach(j=>ball(g,.14,LAUB3,x+Math.cos(j*1.3)*.55,.14,z+Math.sin(j*1.3)*.55,1,.7,1)); k.kreis(x,z,.8); });
  /* zwei Bänke an den Seiten */
  [[-16.6,-4.8,Math.PI/2],[16.5,7.6,-Math.PI/2]].forEach(([x,z,d])=>{ const b=gruppe(g,x,0,z); b.rotation.y=d; [.52,.62,.72].forEach((v,i)=>box(b,2.2,.08,.2,i%2?HH:H1,0,.55,-.25+i*.23)); [.95,1.2].forEach(y=>box(b,2.2,.18,.08,H1,0,y,-.38)); [-.95,.95].forEach(px=>{ box(b,.12,.55,.62,DUNKEL,px,.27,-.03); box(b,.1,.8,.08,DUNKEL,px,.95,-.43); }); k.kasten(x,z,.95,2.3); });
  /* Picknicktisch für die Pause mit Brot und Obst */
  const t=gruppe(g,10.4,0,10); box(t,2.3,.12,1.1,H1,0,1.0,0); [-1,1].forEach(v=>{ box(t,2.3,.1,.4,H2,0,.55,v*.9); [-.85,.85].forEach(x=>strich(t,[x,0,v*.9],[x,.98,v*.25],.07,H3)); }); [-.85,.85].forEach(x=>box(t,.12,.1,1.9,H3,x,.48,0));
  SM.frucht(t,'brot',-.55,1.2,0,.9); SM.frucht(t,'apfel',.1,1.2,.2,.9); SM.frucht(t,'birne',.35,1.2,-.15,.9); walze(t,.13,.4,BLAU,.8,1.26,0); walze(t,.07,.1,METALL,.8,1.5,0); k.kasten(10.4,10,2.4,2.3);
  /* Palettenstapel links hinten */
  const p=gruppe(g,-15.8,0,-8.2); for(let i=0;i<5;i++) SM.palette(p,(i%2)*.08-.04,0,1.9,1.4,(i%3-1)*.05).position.y=i*.18; SM.karton(p,-.3,.9,0,.9,.7,.8,.15); SM.karton(p,.55,.9,.1,.7,.5,.7,-.2); k.kasten(-15.8,-8.2,2.2,1.7);
  /* Sackkarre und Besen an der Wand */
  const s=gruppe(g,-12.4,0,-9.35); [-.28,.28].forEach(x=>{ strich(s,[x,.12,.15],[x,1.6,-.35],.045,ROT); walze(s,.2,.1,SCHWARZ,x*1.35,.2,.05).rotation.z=Math.PI/2; }); [.55,1.05,1.55].forEach(y=>strich(s,[-.28,y,.16-y*.33],[.28,y,.16-y*.33],.03,ROT)); box(s,.7,.07,.4,METALL2,0,.07,.36); k.kasten(-12.4,-9.3,1,.8);
  strich(g,[-6.7,.25,-9.35],[-6.5,2.0,-9.9],.045,HH); box(g,.65,.2,.24,H2,-6.72,.3,-9.33); box(g,.6,.22,.2,0xe0b860,-6.74,.11,-9.3); k.kreis(-6.7,-9.35,.4);
  /* Leitkegel neben dem Lieferwagen */
  [[-6.7,-3.4],[-1.3,-3.4],[-1.3,-6.6]].forEach(([x,z])=>{ box(g,.56,.08,.56,DUNKEL,x,.04,z); kegel(g,.24,.8,ORANGE,x,.46,z); walze(g,.145,.13,WEISS,x,.42,z); ball(g,.07,ORANGE,x,.86,z); k.kreis(x,z,.32); });
  /* Poller an der Rampe */
  [[.2,-6.9],[10.4,-6.9]].forEach(([x,z])=>{ walze(g,.16,1.0,DUNKEL,x,.5,z); walze(g,.18,.16,GELB,x,.84,z); ball(g,.17,DUNKEL,x,1.02,z); k.kreis(x,z,.22); });
  SM.sparsam(g);
}

/* ---------- Zaun, Büsche, Gras, Straßenlaternen ---------- */
function rand(k){
  const sc=k.scene, links=k.wand('links'), rechts=k.wand('rechts');
  const zaun=(par,x1,z1,x2,z2)=>{ const g=gruppe(par,0,0,0), l=Math.hypot(x2-x1,z2-z1), n=Math.round(l/.42);
    for(let i=0;i<=n;i++){ const x=x1+(x2-x1)*i/n, z=z1+(z2-z1)*i/n, pf=i%6===0; walze(g,pf?.09:.045,pf?1.4:1.15,pf?H3:H1,x,pf?.7:.62,z); ball(g,pf?.12:.06,pf?H2:H1,x,pf?1.43:1.2,z); }
    [.45,.95].forEach(y=>strich(g,[x1,y,z1],[x2,y,z2],.045,H2)); fern(g); };
  zaun(links,-19.6,-9.9,-19.6,14.6); zaun(rechts,19.6,-9.9,19.6,14.6); zaun(sc,-19.6,14.6,19.6,14.6);
  [[links,-1],[rechts,1]].forEach(([w,s])=>{ const g=gruppe(w,0,0,0);
    for(let i=0;i<10;i++) SM.busch(g,s*(18.7+(i%2)*.15),-8.6+i*2.45,.55+(i%3)*.1,i%3?LAUB:0x7a8a30);
    [[22,-7,4.6],[23,3,3.8],[21.8,11,4.2],[24,-14.5,6],[34,7,5.6],[23.5,19,5],[40,-4,6.4],[38,20,5.4]].forEach(([x,z,h],i)=>i%3?SM.laubbaum(g,s*x,z,h,i%2?0x7a8a30:0x55803a):SM.tanne(g,s*x,z,h));
    fern(g); });
  const sued=gruppe(sc,0,0,0);
  for(let i=0;i<22;i++){ const x=-17.8+i*1.7; if(i%5!==2) SM.busch(sued,x,15.4,.5+(i%3)*.09,i%4?LAUB:0x8a8a34); }
  [-26,-19,-7,3,13,23].forEach((x,i)=>SM.laubbaum(sued,x,22.6+(i%2),3+(i%3)*.5,i%2?0x8a8a30:0x55803a));
  fern(sued);
  /* Grasbüschel am Hofrand */
  const G=[]; for(let i=0;i<520;i++){ const seite=i%3, x=seite===2?-19+zufall()*38:(seite?1:-1)*(18+zufall()*1.5), z=seite===2?13.9+zufall()*.65:-9+zufall()*23; const h=.14+zufall()*.22; G.push([x,h/2,z,.035,h,.035,[0x7a8e3a,0x96a044,0x587030][i%3],0,(zufall()-.5)*.7,(zufall()-.5)*.7]); }
  SM.viele(sc,GEO.cone,G);
  /* Straßenlaternen hinter dem Zaun (ohne echtes Licht) */
  const lat=gruppe(sc,0,0,0), glas=basis(0xffe8a8);
  [-23,-11,11,23].forEach(x=>{ walze(lat,.09,3.2,DUNKEL,x,1.6,20.9); strich(lat,[x,3.15,20.9],[x,3.25,20.3],.06,DUNKEL); ball(lat,.24,glas,x,3.12,20.25,1,.75,1); schein(sc,'rgba(255,210,120,.55)',x,3.1,20.2,2.2); });
  ohneSchatten(lat); verschmelze(lat);
}

/* ---------- Häuser mit leuchtenden Fenstern ringsum, ferne Baumkronen ---------- */
function stadt(k){
  const sc=k.scene, hell=basis(0xffd878), orange=basis(0xffb050);
  const reihe=(par,liste)=>{ const g=gruppe(par,0,0,0);
    liste.forEach(([x,z,b,h,f,d,dreh],i)=>{ SM.haus(g,x,z,b,h,f,d,dreh,false);
      const l=gruppe(g,x,0,z); l.rotation.y=dreh; const n=Math.max(1,Math.round(b/1.8)), e=Math.max(1,Math.floor((h-1.6)/1.4));
      for(let a=0;a<n;a++) for(let c=0;c<e;c++) if((a*3+c*2+i)%4){ const px=-b/2+(a+.5)*b/n, py=2.1+c*1.4; box(l,.6,.75,.04,(a+i)%3?hell:orange,px,py,1.57); box(l,.05,.75,.02,WEISS,px,py,1.6); }
      box(l,.5,1.2,.5,0x8a4a3a,b*.25,h+b*.28,0); });
    ohneSchatten(g); verschmelze(g); };
  const F=[0xe0a878,0xc8b8a8,0xd88870,0xa8a8c0,0xe8c890,0xb89098], D=[0x9a4030,0x5a4a6a,0x7a3a30];
  [[k.wand('links'),-1],[k.wand('rechts'),1]].forEach(([w,s])=>reihe(w,[[-9,5.6,5.4],[-.8,6.4,4.4],[7.4,5,6.2],[16.2,6,4.6],[25,5.4,5]].map(([z,b,h],i)=>[s*(26.5+(i%2)*3),z,b,h,F[(i+(s>0?2:0))%6],D[i%3],-s*Math.PI/2])));
  reihe(sc,[-28,-20.5,-13,-5,3,10.5,19,27].map((x,i)=>[x,28+(i%3)*1.6,5.2+(i%2),4.4+(i%3)*.8,F[(i+1)%6],D[(i+1)%3],Math.PI]));
  reihe(k.wand('hinten'),[-30,-21,-11,-2,8,17,27].map((x,i)=>[x,-24-(i%2)*4,6,7+(i%3)*1.2,F[(i+3)%6],D[i%3],0]));
  /* Baumkronen als ferner Gürtel */
  const K=[]; for(let i=0;i<150;i++){ const a=i/150*6.283, r=43+(i%4)*3.5+zufall()*2, h=1.6+zufall()*1.8; K.push([Math.cos(a)*r,h*.7,Math.sin(a)*r,h*1.2,h,h*1.2,[0x4a5a3a,0x5a6234,0x3e5040,0x66603a][i%4]]); }
  SM.viele(sc,GEO.sph,K);
}

/* ---------- Gegenstände ---------- */
/* 1 Lieferplan: Tafel an der Wand mit Stadtkarte, Route und Haltepunkten */
function lieferplan(g){
  box(g,3.0,2.15,.1,DGRUEN,0,0,-.02);
  const t=bild(512,360,c=>{ c.fillStyle='#f6f4ea'; c.fillRect(0,0,512,360); c.fillStyle='#3a9a5a'; c.fillRect(0,0,512,62);
    c.fillStyle='#fff'; c.fillRect(36,18,56,28); c.fillRect(92,28,24,18); c.fillStyle='#1c1814'; [[52,48],[102,48]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,8,0,7); c.fill(); });
    c.fillStyle='#c8dca8'; [[30,90,120,80],[330,86,150,70],[190,250,130,86]].forEach(r=>c.fillRect(...r));
    c.strokeStyle='#c8c0b0'; c.lineWidth=14; [[0,190,512,190],[170,62,170,360],[360,62,360,360],[0,300,512,240]].forEach(([a,b,d,e])=>{ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); });
    c.strokeStyle='#3a5a9a'; c.lineWidth=9; c.setLineDash([18,10]); c.beginPath(); c.moveTo(70,280); c.quadraticCurveTo(150,90,260,190); c.quadraticCurveTo(350,290,445,125); c.stroke(); c.setLineDash([]);
    [[70,280,'#d83a2a'],[260,190,'#f2b01e'],[445,125,'#3a9a4a']].forEach(([x,y,f])=>{ c.fillStyle=f; c.beginPath(); c.moveTo(x,y+4); c.bezierCurveTo(x-44,y-44,x-18,y-70,x,y-68); c.bezierCurveTo(x+18,y-70,x+44,y-44,x,y+4); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y-43,10,0,7); c.fill(); });
    c.fillStyle='#fff'; c.beginPath(); c.arc(450,300,38,0,7); c.fill(); c.strokeStyle='#2a4a2a'; c.lineWidth=6; c.stroke(); c.beginPath(); c.moveTo(450,274); c.lineTo(450,300); c.lineTo(470,310); c.stroke(); });
  SM.tafel(g,t,2.74,1.9,0,0,.05);
  [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.06,METALL,a*1.4,b*.98,.05,1,1,.6)));
  box(g,1.0,.1,.28,DUNKEL,0,1.3,.2); box(g,.86,.05,.16,basis(0xfff0b8),0,1.23,.22); box(g,.08,.24,.08,DUNKEL,0,1.17,.01);
}
/* 2 Hoflaterne: gusseiserner Mast mit leuchtender Laterne */
function hoflaterne(g){
  rohr(g,.28,.42,.35,0x3a3a44,0,.17,0,10); walze(g,.18,.4,0x4a4a56,0,.54,0); walze(g,.09,2.9,0x3a3a44,0,2.1,0); [.78,1.9,3.45].forEach(y=>ring(g,.13,.045,0xb89038,0,y,0).rotation.x=Math.PI/2);
  strich(g,[-.55,3.0,0],[.55,3.0,0],.035,0x3a3a44); [-1,1].forEach(v=>ball(g,.08,0xb89038,v*.58,3.0,0));
  rohr(g,.44,.28,.66,basis(0xfff4b0),0,3.9,0,6);
  for(let i=0;i<6;i++){ const a=i*1.0472+.5236; strich(g,[Math.sin(a)*.29,3.56,Math.cos(a)*.29],[Math.sin(a)*.45,4.23,Math.cos(a)*.45],.028,0x2a2a32); }
  walze(g,.32,.09,0x2a2a32,0,3.54,0); kegel(g,.66,.4,0x3a3a44,0,4.45,0); ball(g,.1,0xb89038,0,4.72,0);
  schein(g,'rgba(255,224,130,.85)',0,3.9,.25,3.2);
}
/* 3 Rollcontainer: hoher Gitterwagen auf Rollen mit Paketen */
function rollcontainer(g){
  const X=.8, Z=.52, C=0xb8c0cc;
  box(g,1.7,.12,1.14,METALL2,0,.3,0);
  [-1,1].forEach(a=>[-1,1].forEach(b=>{ walze(g,.13,.1,SCHWARZ,a*.66,.13,b*.42).rotation.x=Math.PI/2; box(g,.09,.16,.18,DUNKEL,a*.66,.23,b*.42); walze(g,.05,2.1,C,a*X,1.4,b*Z); ball(g,.07,BLAU,a*X,2.47,b*Z); }));
  [.8,1.4,2.0,2.42].forEach(y=>{ strich(g,[-X,y,-Z],[X,y,-Z],.028,C); [-1,1].forEach(a=>strich(g,[a*X,y,-Z],[a*X,y,Z],.028,C)); });
  for(let i=1;i<8;i++){ const x=-X+i*X/4; strich(g,[x,.35,-Z],[x,2.42,-Z],.017,C); }
  [-1,1].forEach(a=>[-.26,0,.26].forEach(z=>strich(g,[a*X,.35,z],[a*X,2.42,z],.017,C)));
  strich(g,[-X,.75,Z],[X,.75,Z],.028,C); box(g,1.56,.06,1.0,C,0,1.36,0);
  SM.karton(g,-.36,.36,.02,.76,.7,.8,.08); SM.karton(g,.43,.36,0,.62,.52,.8,-.1); box(g,.6,.4,.7,BLAU,.42,1.1,0); box(g,.3,.08,.02,0x1a3a70,.42,1.18,.36);
  SM.karton(g,-.34,1.39,0,.74,.56,.7,-.12); SM.karton(g,.42,1.39,.05,.6,.4,.6,.16); SM.karton(g,-.3,1.95,0,.5,.34,.5,.25);
}
/* 4 Paketwaage: flache Waagenplatte mit Paket und Anzeigesäule */
function paketwaage(g){
  box(g,1.75,.22,1.35,0x5a606c,-.25,.14,0); box(g,1.62,.07,1.22,METALL,-.25,.29,0); [-1,1].forEach(a=>[-1,1].forEach(b=>walze(g,.09,.06,SCHWARZ,-.25+a*.75,.03,b*.55)));
  for(let i=0;i<22;i++) box(g,.08,.1,.03,i%2?DUNKEL:GELB,-1.06+i*.077,.15,.68);
  const p=gruppe(g,-.32,.33,0); p.rotation.y=.18; box(p,1.15,.8,.86,PAPPE,0,.4,0); box(p,.16,.02,.88,0xe8cc98,0,.81,0); box(p,1.17,.02,.14,0xe8cc98,0,.815,0); box(p,.16,.8,.02,0xe8cc98,0,.4,.44); box(p,.34,.24,.02,WEISS,-.36,.5,.44); [0,1,2].forEach(i=>box(p,.24,.025,.01,DUNKEL,-.36,.56-i*.06,.455));
  strich(p,[-.1,.83,0],[-.24,.95,.1],.025,ROT); strich(p,[.1,.83,0],[.24,.95,.1],.025,ROT); ball(p,.07,ROT,0,.85,0);
  walze(g,.08,1.65,0x5a606c,.96,.98,-.25); box(g,.5,.1,.5,0x5a606c,.96,.09,-.25); strich(g,[.6,.14,-.25],[.96,.14,-.25],.07,0x5a606c);
  const a=gruppe(g,.92,1.98,-.2); a.rotation.set(-.25,-.18,0); box(a,.86,.58,.22,0x22344a,0,0,0); box(a,.72,.3,.03,basis(0x8cf4c0),0,.06,.12);
  [0,1,2,3,4].forEach(i=>box(a,.08,.07+i*.035,.01,0x14301f,-.24+i*.12,-.05+(.07+i*.035)/2,.14));
  [ROT,GELB,0x3a9a4a].forEach((f,i)=>walze(a,.05,.04,f,-.2+i*.2,-.18,.12).rotation.x=Math.PI/2);
}
/* 5 Hochbeet: Holzkasten mit Salat, Möhren, Tomaten und Blumen */
function hochbeet(g){
  [.14,.39,.64].forEach((y,i)=>{ [-1,1].forEach(v=>{ box(g,2.8,.23,.12,i%2?H1:0xbc8a4c,0,y,v*.66); box(g,.12,.23,1.34,i%2?0xbc8a4c:H1,v*1.36,y,0); }); });
  [-1,1].forEach(a=>[-1,1].forEach(b=>{ box(g,.18,.9,.18,H3,a*1.36,.45,b*.66); ball(g,.12,H2,a*1.36,.93,b*.66); }));
  box(g,2.65,.2,1.24,0x4a2e1c,0,.68,0);
  [[-1.0,.25],[-.45,.28],[-.78,-.22]].forEach(([x,z])=>{ SM.frucht(g,'salat',x,.88,z,1.45); [0,1,2,3,4].forEach(i=>ball(g,.14,0x6ac04a,x+Math.cos(i*1.256)*.24,.84,z+Math.sin(i*1.256)*.2,1,.35,1)); });
  [[.12,.34],[.44,.3],[.16,-.04],[.48,-.1]].forEach(([x,z])=>{ kegel(g,.1,.22,ORANGE,x,.85,z).rotation.x=Math.PI; ball(g,.1,ORANGE,x,.93,z,1,.4,1); [-1,0,1].forEach(v=>{ strich(g,[x,.94,z],[x+v*.16,1.26-Math.abs(v)*.06,z+v*.03],.018,LAUB); ball(g,.06,LAUB2,x+v*.16,1.26-Math.abs(v)*.06,z+v*.03); }); });
  [[.95,-.28],[1.1,.22]].forEach(([x,z],i)=>{ walze(g,.035,1.1,HH,x,1.3,z); ball(g,.055,HH,x,1.86,z); [[-.14,.28,.05],[.15,.46,0],[-.1,.66,-.04],[.06,.84,.03]].forEach(([a,b,c])=>{ ball(g,.17,i?LAUB:LAUB3,x+a,.78+b,z+c,1,.65,1); ball(g,.085,ROT,x-a*.9,.72+b,z+.12); }); });
  [[-.2,-.42],[-1.15,-.4],[.7,.42],[-.15,.45],[.75,-.45]].forEach(([x,z],i)=>{ strich(g,[x,.78,z],[x,1.08,z],.015,LAUB3); ball(g,.1,[GELB,0xf07a9a,0xb08ae0,WEISS,GELB][i],x,1.1,z,1,.6,1); ball(g,.04,ORANGE,x,1.16,z); });
}
/* 6 Tafel der Berufe: Tafel auf Pfosten mit Dach und drei Gesichtern */
function berufetafel(g){
  [-1.3,1.3].forEach(x=>{ box(g,.16,2.8,.16,H2,x,1.4,-.08); box(g,.3,.12,.7,H3,x,.06,0); });
  box(g,2.76,1.78,.1,H1,0,1.72,-.02);
  const t=bild(512,320,c=>{ c.fillStyle='#fff4dc'; c.fillRect(0,0,512,320);
    const kreis=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
    [['#f6c8a0','#ffffff','#e8e4da',0],['#a8704a','#3a7a3a','#d86a2a',1],['#e8b890','#2a5a9a','#3a9a5a',2]].forEach(([haut,hut,kleid,n])=>{ const x=92+n*164;
      c.fillStyle=['#f8dca0','#cce4b0','#c0dcf4'][n]; c.fillRect(x-72,20,144,280);
      c.fillStyle=kleid; c.beginPath(); c.moveTo(x-62,300); c.quadraticCurveTo(x-56,186,x,184); c.quadraticCurveTo(x+56,186,x+62,300); c.fill(); c.strokeStyle='#4a3a30'; c.lineWidth=4; c.stroke();
      kreis(x,140,48,haut); kreis(x-17,138,6,'#2a1a10'); kreis(x+17,138,6,'#2a1a10'); c.strokeStyle='#8a3020'; c.lineWidth=5; c.beginPath(); c.arc(x,150,20,.4,2.74); c.stroke();
      if(n===0){ c.fillStyle=hut; c.fillRect(x-34,70,68,36); [[x-28,66,24],[x,52,30],[x+28,66,24]].forEach(p=>kreis(p[0],p[1],p[2],hut)); c.strokeStyle='#8a8a90'; c.lineWidth=3; c.strokeRect(x-34,92,68,14); kreis(x,252,26,'#d89040'); }
      else if(n===1){ c.fillStyle=hut; c.beginPath(); c.ellipse(x,100,76,15,0,0,7); c.fill(); c.beginPath(); c.arc(x,98,40,3.14,0); c.fill(); kreis(x,252,24,'#d83a2a'); c.fillStyle='#3a7a3a'; c.fillRect(x-3,216,7,18); }
      else { c.fillStyle=hut; c.beginPath(); c.arc(x,110,48,3.14,0); c.fill(); c.fillRect(x-6,98,70,13); c.fillStyle='#fff'; c.fillRect(x-30,236,40,28); c.fillRect(x+10,246,20,18); kreis(x-18,268,8,'#1c1814'); kreis(x+18,268,8,'#1c1814'); } }); });
  SM.tafel(g,t,2.54,1.59,0,1.72,.05);
  [-1,1].forEach(v=>{ box(g,1.62,.12,.6,ROT,v*.74,2.87,0).rotation.z=-v*.22; }); ball(g,.13,GELB,0,3.08,0);
}
/* 7 Mehrwegkisten: zwei Stapel grüner Kisten mit Grifflöchern */
function mehrwegkisten(g){
  const kiste=(x,y,z,d,voll)=>{ const c=gruppe(g,x,y,z); c.rotation.y=d; box(c,1.02,.08,.78,DGRUEN,0,.05,0);
    [-1,1].forEach(v=>{ box(c,1.02,.44,.07,GRUEN,0,.26,v*.39); box(c,.07,.44,.78,GRUEN,v*.5,.26,0); box(c,1.1,.07,.1,0x56b866,0,.49,v*.39); box(c,.1,.07,.86,0x56b866,v*.51,.49,0); });
    box(c,.36,.1,.02,0x0e2a18,0,.34,.43); [-.36,-.18,0,.18,.36].forEach(px=>box(c,.06,.14,.02,0x2a7038,px,.15,.43));
    if(voll) ['apfel','moehre','salat','orange','apfel','birne'].forEach((a,i)=>SM.frucht(c,a,-.28+(i%3)*.28,.5,-.17+Math.floor(i/3)*.34,.95)); };
  [0,1,2,3].forEach(i=>kiste(-.4+(i%2)*.07,i*.52,0,(i%2?.07:-.05),i===3));
  [0,1].forEach(i=>kiste(.72,i*.52,.08,i?-.12:.06,i===1));
}
/* 8 Lastenrad: Fahrrad mit großer roter Transportkiste vorn */
function lastenrad(g){
  const rad=(x,y,r)=>{ ring(g,r,.075,SCHWARZ,x,y,0); ring(g,r-.1,.025,METALL,x,y,0); for(let i=0;i<6;i++){ const a=i*.5236; strich(g,[x-Math.cos(a)*(r-.1),y-Math.sin(a)*(r-.1),0],[x+Math.cos(a)*(r-.1),y+Math.sin(a)*(r-.1),0],.012,METALL); } walze(g,.09,.22,DUNKEL,x,y,0).rotation.x=Math.PI/2; };
  rad(1.35,.58,.5); rad(-1.45,.46,.38);
  const R=0x2a6ac0;
  strich(g,[1.35,.58,0],[.35,.45,0],.065,R); strich(g,[.35,.45,0],[.65,1.4,0],.065,R); strich(g,[.65,1.35,0],[1.35,.58,0],.05,R); strich(g,[.35,.45,0],[-.3,.5,0],.07,R); strich(g,[-.3,.5,0],[-1.7,.5,0],.06,R); strich(g,[-.3,.5,0],[.62,1.15,0],.045,R);
  strich(g,[-1.45,.46,0],[-1.45,1.35,0],.05,R); strich(g,[-1.45,1.35,0],[-1.4,1.4,0],.045,R); strich(g,[.35,.45,0],[.2,1.58,0],.045,R);
  box(g,.46,.11,.26,SCHWARZ,.7,1.47,0); strich(g,[.2,1.58,-.42],[.2,1.58,.42],.04,METALL2); [-1,1].forEach(v=>walze(g,.065,.2,SCHWARZ,.2,1.58,v*.46).rotation.x=Math.PI/2); ball(g,.08,GELB,-1.6,1.3,0);
  ring(g,.19,.035,METALL2,.35,.45,.12); [-1,1].forEach(v=>{ strich(g,[.35,.45,v*.14],[.35+v*.2,.45-v*.22,v*.16],.03,METALL2); box(g,.2,.06,.14,DUNKEL,.35+v*.22,.45-v*.24,v*.24); });
  /* Kiste zwischen Lenker und Sattel */
  const K=0xd0482c; box(g,1.25,.08,.9,H2,-.55,.65,0); [-1,1].forEach(v=>{ box(g,1.3,.62,.08,K,-.55,.98,v*.45); box(g,.08,.62,.9,K,-.55+v*.63,.98,0); box(g,1.38,.08,.12,HH,-.55,1.31,v*.45); });
  ring(g,.15,.03,WEISS,-.55,1.06,.5,Math.PI); box(g,.44,.22,.03,WEISS,-.55,.92,.5); [-.12,0,.12].forEach(v=>box(g,.035,.17,.035,K,-.55+v,.92,.51));
  SM.karton(g,-.85,.69,0,.5,.72,.6,.1); SM.frucht(g,'brot',-.3,1.2,.05,1.1).rotation.y=1.3; SM.frucht(g,'salat',-.3,1.25,-.28,1);
  strich(g,[.45,.45,.06],[.55,.03,.3],.035,METALL2);
}
/* 9 Wertstofftonnen: vier bunte Tonnen mit Rollen, ohne Schrift */
function wertstofftonnen(g){
  [[BLAU,0x24508c],[GELB,0xc89818],[0x9a5a30,0x6a3a1c],[0x606674,0x3a3e48]].forEach(([f,d],i)=>{ const t=gruppe(g,-1.35+i*.9,0,0);
    const k=rohr(t,.52,.44,1.35,f,0,.82,0,4); k.rotation.y=Math.PI/4; k.scale.z=1.1;
    box(t,.82,.1,.9,d,0,1.55,.02); box(t,.74,.08,.8,f,0,1.63,.02); box(t,.6,.07,.09,d,0,1.55,-.5); box(t,.3,.06,.09,d,0,1.62,.46);
    [-1,1].forEach(v=>walze(t,.15,.1,SCHWARZ,v*.34,.15,-.34).rotation.z=Math.PI/2); box(t,.5,.1,.12,DUNKEL,0,.1,.26);
    ring(t,.19,.04,WEISS,0,.95,.38); for(let j=0;j<3;j++){ const a=j*2.094+.5; kegel(t,.08,.15,WEISS,Math.cos(a)*.19,.95+Math.sin(a)*.19,.39).rotation.z=a; } });
}
/* 10 Regentonne: Holzfass mit Wasser unter dem Fallrohr */
function regentonne(g,k){
  const holz=[0xa06a38,0x8a5628];
  rohr(g,.72,.62,.62,holz[0],0,.43,0,16); rohr(g,.62,.72,.62,holz[0],0,1.05,0,16,true);
  for(let i=0;i<16;i++){ const a=i*.3927; strich(g,[Math.sin(a)*.625,.12,Math.cos(a)*.625],[Math.sin(a)*.728,.74,Math.cos(a)*.728],.016,holz[1]); strich(g,[Math.sin(a)*.728,.74,Math.cos(a)*.728],[Math.sin(a)*.625,1.36,Math.cos(a)*.625],.016,holz[1]); }
  [[.24,.66],[.56,.72],[.96,.72],[1.34,.64]].forEach(([y,r])=>ring(g,r,.04,0x4a505c,0,y,0).rotation.x=Math.PI/2);
  [-1,1].forEach(v=>box(g,.3,.14,1.0,SM.STEIN2,v*.38,.07,0));
  walze(g,.6,.04,mat(0x5aa8d8,{emissive:0x12384a}),0,1.27,0);
  /* Wasserhahn */
  strich(g,[0,.45,.68],[0,.45,.9],.05,0xc8a030); strich(g,[0,.45,.9],[0,.33,.92],.045,0xc8a030); ring(g,.08,.025,ROT,0,.57,.86).rotation.x=Math.PI/2; strich(g,[0,.45,.86],[0,.56,.86],.02,0xc8a030);
  /* Rohr vom Dach */
  const Z=0x9aa8b4; walze(g,.13,3.55,Z,0,3.9,-.76); [2.4,3.6,4.8].forEach(y=>ring(g,.15,.035,METALL2,0,y,-.76).rotation.x=Math.PI/2);
  strich(g,[0,2.15,-.76],[0,1.8,-.3],.13,Z); ball(g,.135,Z,0,2.15,-.76); ball(g,.135,Z,0,1.8,-.3); strich(g,[0,1.8,-.3],[0,1.6,-.2],.12,Z); box(g,.44,.22,.34,METALL2,0,5.65,-.74);
  const tropfen=gruppe(g,0,1.5,-.18); tropfen.userData.lebendig=true; ball(tropfen,.065,0x9ae0ff,0,0,0,1,1.4,1);
  const welle=gruppe(g,0,1.3,-.18); welle.userData.lebendig=true; ring(welle,.14,.014,0xd0f0ff,0,0,0).rotation.x=Math.PI/2;
  k.anim.push(t=>{ const u=(t*1.1)%1; tropfen.position.y=1.52-u*u*.24; tropfen.visible=u<.95; const s=.4+((u+.1)%1)*2; welle.scale.set(s,1,s); });
}

const gegenstaende=[
  { x:-9.8, z:-9.88, y:2.35, wand:'hinten', steh:[-9.8,-8.3], treffer:[3.1,2.4,.6], trefferY:-1.15, baue:lieferplan },
  { x:2.2, z:-2.4, steh:[2.2,-.8], r:.45, treffer:[1.5,4.7,1.3], baue:hoflaterne },
  { x:5.8, z:-5.2, dreh:-.12, steh:[5.4,-3.4], kasten:[1.85,1.4], treffer:[1.9,2.6,1.4], baue:rollcontainer },
  { x:11.4, z:-2.8, dreh:-.15, steh:[10.2,-1.2], kasten:[2.5,1.6], treffer:[2.6,2.4,1.6], baue:paketwaage },
  { x:11.8, z:3.4, dreh:-.2, steh:[9.4,3.8], kasten:[3.0,1.9], treffer:[3,2,1.8], baue:hochbeet },
  { x:-12.4, z:-3.4, dreh:.3, steh:[-11.5,-1.7], kasten:[2.9,1.4], treffer:[3,3.2,1], baue:berufetafel },
  { x:-9.2, z:2.4, dreh:.2, steh:[-7.4,3.8], kasten:[2.4,1.4], treffer:[2.5,2.4,1.3], baue:mehrwegkisten },
  { x:5.2, z:5.4, dreh:-.15, steh:[3.8,7], kasten:[3.9,1.5], treffer:[3.9,1.9,1.4], baue:lastenrad },
  { x:-11.8, z:8.2, dreh:.3, steh:[-10,9.9], kasten:[3.8,2.1], treffer:[3.7,1.9,1.4], baue:wertstofftonnen },
  { x:14.4, z:-9.1, steh:[12.8,-8.0], r:.8, treffer:[1.7,2.2,1.6], baue:regentonne }
];
const verstecke=[[-15.4,-4.2],[-14.2,-9.2],[-8,-5.6],[-.8,-5],[1.4,-5.8],[8.6,-6.4],[16.4,-5.4],[14,-1],[16.6,3.6],[13.6,7],[13.6,12.6],[7.4,8.2],[2.4,12.4],[-3.4,12.8],[-8.6,12],[-16.2,6.8],[-14.4,4.6],[-5,2],[8.4,1],[-13.6,.4]];

function baue(k){
  grund(k); gebaeude(k);
  const tuer=ladeklappe(k);
  hofdeko(k); rand(k); stadt(k); leben(k);
  /* echtes Licht: Hoflaterne, Wandlampen (dazu das Licht im Laderaum) */
  flacker(k,2.2,3.9,-1.9,0xffd078,.8,11); licht(k.scene,-11,3.3,-8.6,0xffc880,.5,9); licht(k.scene,9.5,2.8,-8.2,0xffc880,.45,9);
  return { tuer, start:[-1.2,4.4] };
}
return { titel:'Laderampe und Hof', breite:B, tiefe:T, himmel:0xf29a72, baue, gegenstaende, verstecke };
})();

/* Schlussbild Supermarkt und Markt: Hof am Abend. Die Hecktüren des Lieferwagens schließen sich, der Wagen fährt
   los und hält hinten auf dem Platz. Dann beginnt das Marktfest: Bäckerin, Bäcker, Marktleute und Kundschaft winken
   und hüpfen, die Spielfigur jubelt, Lichterketten leuchten auf, Ballons steigen, Konfetti fällt. Ohne Schrift.
   Zeiten (Sekunden): Türen 0.8 bis 2.7, Fahrt 3.2 bis 8.0, Fest ab 8.2. */
FINALE3D.supermarkt = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  /* ---------- Abendhimmel und Licht (ohne Schattenwurf: spart Zeichenaufrufe) ---------- */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#26275e'); v.addColorStop(.05,'#5a448a'); v.addColorStop(.11,'#d0688a'); v.addColorStop(.17,'#fc9c6a'); v.addColorStop(.24,'#ffd084'); v.addColorStop(.36,'#b07a80'); v.addColorStop(1,'#6a5060'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(0x9a6a80,36,110);
  const himmelslicht=new THREE.HemisphereLight(0xffe0d8,0x5a4a5a,.72); sc.add(himmelslicht);
  const sonne=new THREE.DirectionalLight(0xffc898,.42); sonne.position.set(-7,12,10); sc.add(sonne);
  const festlicht=new THREE.PointLight(0xffc060,0,26,1.5); festlicht.position.set(0,5,0); sc.add(festlicht);

  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const misch=(a,b,u)=>a+(b-a)*u;
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const fleckM=basis(0x1c0c24,{transparent:true,opacity:.26,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,18);
  const fleck=(par,rx,rz,x,y,z)=>{ const m=new THREE.Mesh(fleckGeo,fleckM); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.scale.set(rx,rz,1); par.add(m); return m; };
  const BUNT=[SM.ROT,SM.GELB,SM.BLAU,SM.GRUEN,SM.ORANGE,0xb060d0,0xf07a9a];

  /* ---------- Pflaster ---------- */
  const pfl=SM.pflasterBild([168,140,128],'#5e4a46'); pfl.wrapS=pfl.wrapT=THREE.RepeatWrapping; pfl.repeat.set(200/6,200/6);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshLambertMaterial({map:pfl})); boden.rotation.x=-Math.PI/2; boden.position.y=-.01; sc.add(boden);

  /* ---------- Häuserzeile hinten (zwei Reihen), Supermarkt links ---------- */
  const stadt=gruppe(sc,0,0,0);
  [ [-30,-13.5,5,5.2,0xe8b878,0xa04030,.35],[-24,-15,4.6,6.2,0xd89a8a,0x5a4a6a,.2],
    [-6.6,-14.6,4.4,4.6,0xf0d098,0xa84a30,0],[-1.9,-15.2,4.6,5.8,0xc88a9a,0x70382c,0],[3,-14.5,4.8,4.2,0x9ab8a8,0xa04030,0],[8.2,-15.3,5,5.6,0xe8a870,0x5a4a6a,0],
    [13.6,-14.4,5,4.6,0xf0d098,0x8a3a30,-.15],[19.4,-13.8,5.4,5.8,0xa8a8d0,0xa04030,-.3],[25.6,-12,5,4.8,0xe8b878,0x70382c,-.45]
  ].forEach(h=>SM.haus(stadt,h[0],h[1],h[2],h[3],h[4],h[5],h[6],true));
  [[-27,-23,6,8],[-19,-24,6,7],[-9,-23,7,8.4],[1,-24,6,7.2],[11,-23,7,8],[21,-24,6,7],[31,-21,6,8],[-37,-20,6,7]]
    .forEach((h,i)=>SM.haus(stadt,h[0],h[1],h[2],h[3]*.75,i%2?0x806080:0x907068,0x503848,0,true));
  fertig(stadt);
  const markt=gruppe(sc,0,0,0), MX=-14.6;
  box(markt,10,4.8,3,0xf0e4cc,MX,2.4,-12); box(markt,10.4,.35,3.3,SM.DUNKELGRUEN,MX,4.97,-12); box(markt,10.1,.4,.1,SM.GRUEN,MX,3.75,-10.47);
  /* Rolltor und Schaufenster */
  box(markt,3,3,.1,SM.METALL,MX+3,1.5,-10.48); for(let i=0;i<9;i++) box(markt,2.9,.05,.06,SM.METALL2,MX+3,.25+i*.32,-10.41);
  [-1,1].forEach(v=>box(markt,.18,3.15,.16,SM.GELB,MX+3+v*1.6,1.57,-10.45));
  [-3.4,-.9].forEach(x=>{ box(markt,2.1,2,.08,SM.WEISS,MX+x,1.45,-10.49); box(markt,1.9,1.8,.1,0xffe08a,MX+x,1.45,-10.47); box(markt,.07,1.8,.12,SM.WEISS,MX+x,1.45,-10.46); box(markt,1.9,.07,.12,SM.WEISS,MX+x,1.1,-10.46); });
  SM.markise(markt,MX-2.15,3.3,-10.4,5,.9,SM.GRUEN,SM.WEISS);
  /* Zeichen über dem Eingang: ein großer Apfel */
  ball(markt,.5,SM.ROT,MX,4.5,-10.35,1,.92,.3); walze(markt,.05,.3,SM.HOLZ3,MX,5.03,-10.3); ball(markt,.2,SM.LAUB2,MX+.25,5.05,-10.3,1.4,.6,.4);
  fertig(markt);

  /* ---------- Bäume, Büsche, Hofsachen, Blumen ---------- */
  const gruen=gruppe(sc,0,0,0);
  [[12.9,-8.6,4.2],[16.5,-4,3.8],[-17.5,-5,4],[-15.5,2.5,3],[15.2,2,3.1],[-22,-9,4.6],[22,-8,4.8]].forEach(p=>SM.laubbaum(gruen,p[0],p[1],p[2]));
  [[-20,1,1],[19,-1,.9],[10,-11.4,.7],[-8.4,-11.6,.6],[5.4,-11.8,.55],[-18,6,.8],[18,6,.8]].forEach(p=>SM.busch(gruen,p[0],p[1],p[2]));
  fertig(gruen);
  const hof=gruppe(sc,0,0,0);
  /* Paletten mit Kartons am Rolltor */
  [[-9.8,-8.4,.15],[-12.6,-7.4,-.2]].forEach((p,i)=>{ SM.palette(hof,p[0],p[1],1.6,1.2,p[2]); SM.karton(hof,p[0]-.3,.17,p[1],.8,.7,.8,p[2]); SM.karton(hof,p[0]+.45,.17,p[1]+.1,.6,.5,.6,-.2); if(!i) SM.karton(hof,p[0]-.25,.87,p[1],.6,.45,.6,.4); });
  SM.wagen(hof,12.2,-2.2,2.4,{}); SM.wagen(hof,-13.4,-2,.5,{voll:false});
  /* Kisten und Blumen ganz vorn an den Seiten */
  [[-9.2,4.8,'apfel',.2],[-7.8,5.1,'orange',-.15],[8.2,4.9,'salat',.1],[9.6,4.6,'kuerbis',-.2],[13,3.8,'moehre',.4],[-13.6,3.9,'zitrone',-.4]].forEach(p=>{ const kiste=SM.obstkiste(hof,p[0],0,p[1],{art:p[2],n:p[2]==='kuerbis'?4:9,b:1.15,t:.8}); kiste.rotation.y=p[3]; });
  [[-10.6,4.4],[-6.6,5.6],[7,5.5],[10.9,4.2],[-3.9,6],[3.9,6.1],[12.6,-.4],[-13,.4],[-7.4,-9.6],[6.8,-10.4],[0,-11.2]].forEach((p,i)=>SM.topfblume(hof,p[0],0,p[1],[SM.ROT,SM.GELB,0xf07a9a,0xb08ae0][i%4],1.05));
  [[14,-.8],[14.6,.2],[-14.6,-.8]].forEach(p=>{ walze(hof,.42,.9,SM.HOLZ,p[0],.45,p[1]); [.2,.7].forEach(y=>walze(hof,.445,.07,SM.METALL2,p[0],y,p[1])); });
  fertig(hof);

  /* ---------- zwei Marktstände ---------- */
  const staende=gruppe(sc,0,0,0);
  const stand=(x,z,b,farbe,art)=>{ const g=gruppe(staende,x,0,z), h=b/2;
    box(g,b,.14,1,SM.HELLHOLZ,0,1.03,.05); box(g,b-.15,.95,.1,SM.HOLZ,0,.5,.46); [-1,1].forEach(v=>box(g,.1,.95,.85,SM.HOLZ2,v*(h-.15),.5,.05));
    for(let i=0;i<Math.round(b/.5);i++){ const w=(b-.15)/Math.round(b/.5); box(g,w*.5,.7,.04,i%2?farbe:SM.CREME,-(b-.15)/2+(i+.5)*w,.52,.53); }
    [-1,1].forEach(v=>{ walze(g,.07,2.9,SM.HOLZ2,v*(h+.05),1.45,.65); walze(g,.07,3.8,SM.HOLZ2,v*(h+.05),1.9,-1.75); ball(g,.12,SM.GOLD,v*(h+.05),3.86,-1.75); });
    SM.markise(g,0,3.76,-1.8,b+.45,2.6,farbe,SM.WEISS);
    if(art==='brot'){ [-1.35,0,1.35].forEach((px,i)=>{ box(g,1.15,.12,.8,SM.HOLZ,px,1.16,.05); for(let a=0;a<3;a++) for(let c=0;c<2;c++) SM.frucht(g,(i+c)%2?'brot':'broetchen',px-.36+a*.36,1.33+(c?0:.06),-.15+c*.4,(i+c)%2?.75:1); });
      [-1.5,1.5].forEach(px=>{ rohr(g,.36,.28,.5,0xc89050,px,.25,.95,12); [-.14,.06,.18].forEach((v,j)=>{ const l=walze(g,.065,.8,SM.BROT,px+v,.72,.95+(j-1)*.08); l.rotation.z=-v*1.2; }); }); }
    else { [['apfel',-1.1],['orange',0],['birne',1.1]].forEach(e=>SM.obstkiste(g,e[1],1.1,.1,{art:e[0],n:9,b:1,t:.75,h:.25,schraeg:.22}));
      SM.obstkiste(g,-.75,0,1.05,{art:'tomate',n:8,b:1.1,t:.7}); SM.obstkiste(g,.7,0,1.05,{art:'kartoffel',n:8,b:1.1,t:.7}); }
    return g; };
  const BX=7.6, BZ=-.5, OX=-9.6, OZ=.5;
  stand(BX,BZ,4.2,SM.ROT,'brot'); stand(OX,OZ,3.4,SM.GRUEN,'obst');
  fertig(staende);
  fleck(sc,2.6,1.4,BX,.012,BZ+.2); fleck(sc,2.2,1.4,OX,.012,OZ+.2);

  /* ---------- Lichterketten ---------- */
  const masten=gruppe(sc,0,0,0), P={ vl:[-11.9,5.8,2.4], vr:[11.9,5.8,2.4], hl:[-9.4,5.3,-9.5], hm:[0,5.5,-9.8], hr:[11,5.3,-9.4] };
  Object.keys(P).forEach(n=>{ const p=P[n]; walze(masten,.08,p[1],SM.HOLZ2,p[0],p[1]/2,p[2]); ball(masten,.15,SM.GOLD,p[0],p[1]+.08,p[2]); walze(masten,.26,.16,SM.DUNKEL,p[0],.08,p[2]); });
  const KETTEN=[[P.hl,P.hm,.8,14],[P.hm,P.hr,.8,14],[P.vl,P.hl,.7,12],[P.vr,P.hr,.7,12],[P.vl,P.vr,.6,26],[P.vl,P.hm,1,18],[P.hm,P.vr,1,18]];
  const birnen=[];
  KETTEN.forEach(c=>{ const a=c[0], b=c[1], punkt=u=>[misch(a[0],b[0],u),misch(a[1],b[1],u)-c[2]*4*u*(1-u),misch(a[2],b[2],u)];
    for(let i=0;i<12;i++) strich(masten,punkt(i/12),punkt((i+1)/12),.014,SM.DUNKEL);
    for(let i=0;i<c[3];i++){ const q=punkt((i+.5)/c[3]); birnen.push([q[0],q[1]-.12,q[2]]); } });
  fertig(masten);
  const lampen=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff,{fog:false}),birnen.length);
  const LF=[0xffe27a,0xff7a5a,0x8ae0ff,0xa8f07a,0xff9ad0].map(c=>new THREE.Color(c));
  birnen.forEach((p,i)=>{ setze(lampen,i,p[0],p[1],p[2],.1,.13,.1); lampen.setColorAt(i,FARBE.copy(LF[i%5]).multiplyScalar(.5)); });
  const scheine=[[-6,5.25,2.4],[0,5.05,2.4],[6,5.25,2.4],[-6,4.6,-9.6],[5.5,4.7,-9.6],[BX,2.6,BZ],[OX,2.6,OZ]].map(p=>schein(sc,'rgba(255,200,100,.55)',p[0],p[1],p[2],2.6));

  /* ---------- Lieferwagen mit Fahrweg (weiche Kurve von vorn links nach hinten) ---------- */
  const wagen=SM.lieferwagen(sc,-5.6,-4,0,{ offen:1 });
  ohneSchatten(wagen.g);
  const schatten=fleck(sc,3.1,1.5,-5.6,.016,-4);
  const lichter=[-1,1].map(v=>schein(wagen.g,'rgba(255,240,170,.85)',2.55,1.15,v*.8,1.2));
  const ruecklichter=[-1,1].map(v=>schein(wagen.g,'rgba(255,70,50,.8)',-2.84,.82,v*1.08,.7));
  const W=[[-5.6,-4],[-2.8,-6.86],[-.6,-7.05],[2.7,-7.05]], NW=80, weg=[];
  const bez=u=>{ const m=1-u; return [0,1].map(j=>m*m*m*W[0][j]+3*m*m*u*W[1][j]+3*m*u*u*W[2][j]+u*u*u*W[3][j]); };
  const richtung=u=>{ const m=1-u, d=[0,1].map(j=>3*m*m*(W[1][j]-W[0][j])+6*m*u*(W[2][j]-W[1][j])+3*u*u*(W[3][j]-W[2][j])); return Math.atan2(-d[1],d[0]); };
  let LANG=0;
  for(let i=0;i<=NW;i++){ const p=bez(i/NW); if(i){ const q=weg[i-1]; LANG+=Math.hypot(p[0]-q.x,p[1]-q.z); } weg.push({ x:p[0], z:p[1], s:LANG, w:richtung(i/NW) }); }
  const ort_wagen=s=>{ let i=1; while(i<NW && weg[i].s<s) i++; const a=weg[i-1], b=weg[i], u=Math.min(1,Math.max(0,(s-a.s)/(b.s-a.s||1))); return { x:misch(a.x,b.x,u), z:misch(a.z,b.z,u), w:misch(a.w,b.w,u) }; };
  const NQ=16, qualm=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xf0e0e8,{transparent:true,opacity:.45,depthWrite:false}),NQ);

  /* ---------- Menschen ---------- */
  const leute=[];
  const mensch=(x,z,gr,aussehen,art)=>{ const f=SM.person(null,sc,x,z,0,Object.assign({ gr, ruhig:true },aussehen)); ohneSchatten(f.g); fleck(sc,.45*gr,.4*gr,x,.02,z);
    const e={ f, x, z, gr, art:art||'gast', p:leute.length*1.7 }; leute.push(e); return e; };
  /* Bäckerin und Bäcker hinter dem Brotstand, zwei Marktleute hinter dem Obststand */
  mensch(BX-.9,BZ-.98,1,{ farbe:0xe8a0a0, rock:true, schuerze:SM.WEISS, kochmuetze:true, haar:0x8a4a20 },'stand');
  mensch(BX+.9,BZ-.98,1.04,{ farbe:0x8ab0d8, schuerze:SM.WEISS, kochmuetze:true, haar:0x20140e, haut:0xa86a44 },'stand');
  mensch(OX-.75,OZ-.98,1,{ farbe:SM.GELB, schuerze:SM.DUNKELGRUEN, kappe:SM.DUNKELGRUEN, haar:0xc8742a },'stand');
  mensch(OX+.75,OZ-.98,.98,{ farbe:SM.ORANGE, rock:true, schuerze:SM.GRUEN, haar:0xe8c050 },'stand');
  /* Kundschaft */
  mensch(-7.2,2.9,.8,{ farbe:0x3a8ad0, haar:0xe8c050 });
  mensch(-5.5,2.1,1.02,{ farbe:0x7a4a9e, rock:true, haar:0x3a2410, haut:0xa86a44 });
  mensch(-4.5,3.7,.72,{ farbe:SM.ROT, rock:true, haar:0xb8601c });
  mensch(.3,3.5,.76,{ farbe:0x40a060, haar:0x8a4a20, kappe:SM.ROT });
  const trommler=mensch(1.9,2.1,.98,{ farbe:0x2a6a9a, hose:0x2a2a40, kappe:SM.GELB, haar:0x6a3418 },'trommel');
  mensch(3.8,3.3,.74,{ farbe:SM.GELB, rock:true, haar:0x20140e, haut:0xa86a44 });
  mensch(5.5,2.2,1,{ farbe:0xe86a8a, haar:0x6a3418 });
  mensch(9.2,2.5,.82,{ farbe:0x2a9a9a, haar:0xd8a040 });
  mensch(10.9,3.7,.95,{ farbe:0x6a4a8a, rock:true, haar:0xe4e0d8 });
  mensch(-11.9,3.2,.9,{ farbe:SM.ORANGE, haar:0x20140e });
  mensch(-1.4,-3.1,.9,{ farbe:0xd84a3a, rock:true, haar:0xd8a840 });
  mensch(5.2,-3.5,.84,{ farbe:0x4a68c0, haar:0x3a2410 });
  const trommel=gruppe(trommler.f.g,0,0,0);
  walze(trommel,.34,.4,SM.ROT,0,.95,.62); [1.16,.74].forEach(y=>walze(trommel,.36,.05,SM.GOLD,0,y,.62)); walze(trommel,.32,.02,SM.CREME,0,1.19,.62);
  [-1,1].forEach(v=>strich(trommel,[v*.2,1.5,.2],[v*.3,1.15,.5],.025,SM.HOLZ3));
  fertig(trommel);
  [-1,1].forEach(v=>{ const a=v<0?trommler.f.armL:trommler.f.armR, s=gruppe(a,v*.16,-.6,.02); s.userData.lebendig=true; strich(s,[0,0,0],[-v*.1,-.3,.12],.022,SM.HELLHOLZ); ball(s,.05,SM.CREME,-v*.1,-.3,.12); ohneSchatten(s); });

  /* ---------- Ballonsträuße an den Ständen (angebunden) ---------- */
  const straeusse=[[BX-2.15,3.86,BZ-1.75],[BX+2.15,3.86,BZ-1.75],[OX-1.75,3.86,OZ-1.75],[OX+1.75,3.86,OZ-1.75]].map((p,i)=>{ const g=gruppe(sc,p[0],p[1],p[2]); g.userData.lebendig=true;
    [[-.32,.85,0],[.3,.95,-.1],[0,1.3,.1]].forEach((q,j)=>{ const c=BUNT[(i*2+j)%BUNT.length]; strich(g,[0,0,0],[q[0],q[1]-.34,q[2]],.01,SM.CREME); ball(g,.3,c,q[0],q[1],q[2],1,1.18,1); kegel(g,.07,.1,c,q[0],q[1]-.37,q[2]); });
    fertig(g); return g; });
  /* steigende Ballons: starten auf freien Stellen */
  const STARTS=[[-1.2,-2.4],[6,-3.8],[-11,-4.6],[12.6,-4.6],[-3,-10.8],[7.6,-10.9],[-7.8,-3.2],[3.4,-1.2]];
  const NB=24, ballons=menge(sc,new THREE.SphereGeometry(1,12,9),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x302020}),NB), schnur=menge(sc,GEO.box,basis(0xf4ecd6),NB);
  for(let i=0;i<NB;i++) ballons.setColorAt(i,FARBE.set(BUNT[i%BUNT.length]));
  /* Konfetti; über den Ständen bleibt es auf der Markise liegen */
  const NK=260, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ const x=-12+zufall()*24, z=-5+zufall()*10.5; const unten=(Math.abs(x-BX)<2.5 && Math.abs(z-BZ+.6)<1.6)||(Math.abs(x-OX)<2.1 && Math.abs(z-OZ+.6)<1.6)?3.9:.03;
    kd.push({ x, z, unten, v:.9+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Spielfigur ---------- */
  const u=figur.userData, FS=1.5, FX=-2.2, FZ=1.7;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);

  /* ---------- Kamera: Wagen (Start und Ziel), Stände, Kundschaft und Figur bleiben quer und hochkant im Bild ---------- */
  const NEIG=.23, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.1, ZIELZ=-1;
  const WICHTIG=[[-8.9,.3,-1.8],[-8.6,2.8,-2],[-4,2.9,-6.2],[5.6,2.9,-7],[5.6,.3,-5.9],
    [BX+2.5,0,BZ+.8],[BX+2.4,5.2,BZ-1.7],[OX-2,0,OZ+.8],[OX-2,5.2,OZ-1.7],[-12.2,0,3.2],[-12.2,2,3.2],[11.4,0,3.7],[FX,0,FZ+.5],[FX,3.9,FZ],[0,0,4.2]];
  /* hochkant dürfen die äußersten Ränder angeschnitten sein, damit die Menschen größer werden */
  const abstand=(a,tn)=>WICHTIG.filter(p=>a>=1.7||Math.abs(p[0])<=9.5).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.35)/(.96*tn*a)+naeher,h/(.93*tn)+naeher); },13);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0;
    k.anim.forEach(fn=>fn(t,dt||.016));
    const a=kamera.aspect||1.5, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.3*weich((t-8)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    sc.fog.near=d+14; sc.fog.far=Math.min(116,d+85);
    const fest=weich((t-8.2)/1);

    /* Hecktüren schließen sich nacheinander */
    const zuL=weich((t-.8)/1.4), zuR=weich((t-1.3)/1.4);
    wagen.tueren[0].rotation.y=-(1-zuL)*1.9; wagen.tueren[1].rotation.y=(1-zuR)*1.9;
    /* Fahrt: sanft anfahren, sanft anhalten; Räder drehen passend zum Weg */
    const q=weich((t-3.2)/4.8), s=q*LANG, w=ort_wagen(s), tempo=Math.max(0,Math.min(1,(t-3.2)/4.8))*(1-Math.max(0,Math.min(1,(t-3.2)/4.8)))*4;
    const motor=t>2.8&&t<8.1?1:0;
    wagen.g.position.set(w.x,motor*Math.abs(Math.sin(t*17))*.025,w.z); wagen.g.rotation.y=w.w;
    wagen.raeder.forEach(r=>r.rotation.z=-s/.5);
    schatten.position.set(w.x,.016,w.z); schatten.rotation.z=w.w;
    /* Lichter: an beim Motorstart, zweimal blinken bei der Ankunft */
    const blink=t>8.1&&t<9.9?(Math.sin((t-8.1)*11)>0?1.5:.3):1;
    lichter.forEach(l=>{ l.visible=t>2.8; const g=1.2*blink; l.scale.set(g,g,1); });
    ruecklichter.forEach(l=>{ l.visible=t>2.8; });
    const heckX=w.x-Math.cos(w.w)*3, heckZ=w.z+Math.sin(w.w)*3;
    for(let i=0;i<NQ;i++){ const v=(t*.9+i/NQ)%1, kraft=motor*(.5+tempo*.5), g=(.08+v*.3)*(1-v)*1.4*kraft;
      setze(qualm,i,heckX-Math.cos(w.w)*v*1.1+Math.sin(i*3)*.15,.55+v*.9,heckZ+Math.sin(w.w)*v*1.1,g,g,g); }
    qualm.instanceMatrix.needsUpdate=true;

    /* Spielfigur: winkt dem Wagen, dann Jubel */
    const gruss=weich((t-2.6)/.6)*(1-fest);
    const zurKamera=Math.atan2(c.x-FX,c.z-FZ), zumWagen=Math.atan2(w.x-FX,w.z-FZ);
    let dw=zumWagen-zurKamera; dw=Math.atan2(Math.sin(dw),Math.cos(dw));
    figur.rotation.y=zurKamera+dw*.3*(1-fest)+Math.sin(t*1.2)*.28*fest;
    u.armR.rotation.z=.18+gruss*(2.3+Math.sin(t*7)*.35-.18)+fest*(2.5+Math.sin(t*8)*.25-.18);
    u.armL.rotation.z=-.18+fest*(-2.5-Math.sin(t*8+1.4)*.25+.18);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.2*fest; u.koerper.rotation.z=Math.sin(t*2.2)*.05*fest;

    /* Marktleute und Kundschaft */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      let zw=Math.atan2(w.x-e.x,w.z-e.z)-vorn; zw=Math.atan2(Math.sin(zw),Math.cos(zw));
      const hin=Math.max(-1.1,Math.min(1.1,zw))*(1-fest);
      f.g.rotation.y=vorn+hin*(e.art==='stand'?.25:.5); f.kopf.rotation.y=hin*.35+Math.sin(t*.9+e.p)*.22;
      if(e.art==='trommel'){ const schlag=.2+.8*fest; f.armL.rotation.x=-.95-Math.max(0,Math.sin(t*9))*.5*schlag; f.armR.rotation.x=-.95-Math.max(0,-Math.sin(t*9))*.5*schlag; f.armL.rotation.z=.1; f.armR.rotation.z=-.1; f.g.position.y=0; return; }
      f.g.position.y=e.art==='gast'?Math.abs(Math.sin(t*4.3+e.p))*(i%2?.3:.16)*fest:0;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      const winkt=Math.max(fest,i%2===0?weich((t-1.5-i*.1)/.8):0);
      f.armR.rotation.z=winkt*(2.35+Math.sin(t*6.4+e.p)*.45);
      f.armL.rotation.z=(i%3===0)?-fest*(2.3+Math.sin(t*6+e.p)*.4):-.05-fest*.25*(1+Math.sin(t*4+e.p)); });

    /* Lichterketten leuchten zum Fest auf und funkeln */
    birnen.forEach((p,i)=>{ const hell=.5+fest*(.5+.25*Math.sin(t*5+i*1.9)); lampen.setColorAt(i,FARBE.copy(LF[i%5]).multiplyScalar(hell)); });
    if(lampen.instanceColor) lampen.instanceColor.needsUpdate=true;
    scheine.forEach((sp,i)=>{ const g=1.2+fest*(1.9+Math.sin(t*3+i)*.3); sp.scale.set(g,g,1); });
    festlicht.intensity=fest*(.5+Math.sin(t*3)*.05); himmelslicht.intensity=.72-.06*fest;

    straeusse.forEach((g,i)=>{ g.rotation.z=Math.sin(t*1.4+i*1.7)*.12; g.rotation.x=Math.sin(t*1.1+i)*.06; });
    for(let i=0;i<NB;i++){ const los=8.4+(i%8)*.35+Math.floor(i/8)*2.4, v=t<los?-1:((t-los)%7.2)/7.2, st=STARTS[(i*3)%8];
      if(v<0){ setze(ballons,i,0,-5,0,0,0,0); setze(schnur,i,0,-5,0,0,0,0); continue; }
      const gr=Math.min(1,v*9)*Math.min(1,(1-v)*8), x=st[0]+Math.sin(t*.9+i)*.35*Math.min(1,v*3)+v*(i%2?.8:-.8), y=1+v*11, z=st[1];
      setze(ballons,i,x,y,z,.33*gr,.4*gr,.33*gr); setze(schnur,i,x,y-.75*gr,z,.014*gr,.75*gr,.014*gr,0,0,Math.sin(t*2+i)*.1); }
    ballons.instanceMatrix.needsUpdate=true; schnur.instanceMatrix.needsUpdate=true;
    kd.forEach((f,i)=>{ const q2=t-8.2-f.ab;
      if(q2<0){ setze(konfetti,i,0,-5,0,0,0,0); return; }
      const hoehe=8-f.unten, y=8-(q2*f.v)%hoehe, g=Math.min(1,(y-f.unten)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.25,y,f.z,.14*g,.09*g,.14*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

