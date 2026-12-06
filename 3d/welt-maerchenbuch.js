document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-mbbuch\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M0 -10Q-10 -17 -19 -14V12Q-10 10 0 16Q10 10 19 12V-14Q10 -17 0 -10Z\"/><path d=\"M0 -9V15M-14 -6Q-8 -8 -4 -5M-14 0Q-8 -2 -4 1M4 -5Q8 -8 14 -6M4 1Q8 -2 14 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-mbfeder\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M16 -19Q-8 -14 -10 8L-17 18L-7 10Q16 4 16 -19Z\"/><path d=\"M-15 16L12 -14\" stroke=\"#fff\" stroke-width=\"1.8\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-mbkrone\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M-18 10V-12L-9 -1L0 -17L9 -1L18 -12V10Z\"/><rect x=\"-18\" y=\"11\" width=\"36\" height=\"6\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"3\" r=\"3.5\" fill=\"#fff\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-mbapfel\" viewBox=\"-20 -20 40 40\"><path fill=\"currentColor\" d=\"M0 -8Q-8 -14 -14 -9Q-20 -1 -15 9Q-9 18 0 14Q9 18 15 9Q20 -1 14 -9Q8 -14 0 -8Z\"/><path d=\"M0 -8Q1 -14 4 -18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M3 -13Q10 -19 15 -13Q8 -9 3 -13Z\" fill=\"currentColor\" opacity=\".7\"/></symbol>\n<symbol id=\"sym-mbflocke\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -18V18M-15.6 -9L15.6 9M-15.6 9L15.6 -9M-5 -15L0 -10L5 -15M-5 15L0 10L5 15M-15 -3L-9 -5L-12 -10M15 3L9 5L12 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k||2}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const RR=(x,y,w,h,r,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round"/>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const X=(x,y,t,g,f)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" font-family="Arial,Helvetica,sans-serif" font-weight="bold" text-anchor="middle">${t}</text>`;
const B=(x,y,a,s,c)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0Q25 -16 50 0Q25 16 0 0Z" fill="${c}"/>`;
const G=(x,y,s,i)=>`<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.25)');
const holz='#b07840',dk='#4a2a14',gold='#e8b83a',dgold='#a07a20',rot='#d84a5a',rosa='#f48ab8',lila='#a88ae8',blau='#5a8ae0',hblau='#8ab0d8',tk='#4ac8c0',gruen='#5ab05a',orange='#f29a3a',weiss='#fff',pflaume='#6a3a6a',grau='#9a9aa8';
const FB=[rot,blau,gold,tk,lila,gruen,rosa,orange,'#3a4a9a','#8a3a5a'];
const W=(x,y,s,c)=>[[0,0,1],[-.85,.25,.7],[.85,.25,.75],[-.4,-.45,.7],[.45,-.5,.65]].map(([a,b,r])=>C(x+a*s,y+b*s,r*s,c||weiss)).join('');
const ST=(x,y,r,c)=>P('M'+[...Array(10)].map((_,k)=>{const a=k*Math.PI/5,q=k%2?r*.45:r;return(x+Math.sin(a)*q).toFixed(1)+' '+(y-Math.cos(a)*q).toFixed(1);}).join('L')+'Z',c);
const reihe=(x,y,w,h)=>{let s='',k=0;for(let p=x;p<x+w-10;k++){const b=10+(k*7)%9,t=(k*5)%16;s+=R(p,y-h+t,b,h-t,FB[(k*3)%10],'rgba(0,0,0,.3)',1);p+=b+1;}return s;};
const apfel=(x,y,r)=>C(x,y,r,rot,'#8a2030',2)+L(`M${x} ${y-r}l2 -5`,dk,2);
const korb=(w,h)=>P(`M${-w} ${-h}H${w}L${w-12} 0H${-w+12}Z`,'#d8a050','#7a4a1a',3)+L(`M${-w+4} ${-h*.66}H${w-4}M${-w+8} ${-h*.33}H${w-8}`,'#7a4a1a',2);
const taube=(x,y,s)=>G(x,y,s,E(0,0,20,12,weiss,'#b0c0d0',2)+C(16,-10,8,weiss,'#b0c0d0',2)+P('M23 -11l7 2l-7 3Z',orange)+C(18,-12,1.8,'#222')+P('M-4 -4Q-20 -24 -30 -8Q-16 -2 -4 2Z','#eef4fa','#b0c0d0',1.5)+P('M-18 2l-14 4l14 4Z','#eef4fa'));
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".55"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
</defs>`;
const hg=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==0){for(let k=0;k<46;k++)d+=C((k*137+20)%1600,490+(k*53)%280,26+k%4*12,k%3?'rgba(255,255,255,.75)':'rgba(170,200,240,.35)');for(let k=0;k<10;k++)d+=U('mbflocke',(k*173+60)%1600,500+(k*61)%240,18,'#bcd8f4');return g+d;}
if(m==1){for(let r=0;r<7;r++){const y=480+r*44+r*r*2;d+=`M0 ${y}Q800 ${y+26} 1600 ${y}`;for(let x=(r%2)*60;x<1600;x+=120)d+=`M${x} ${y+4}l${(x-800)*.03} 40`;}return g+L(d,'rgba(90,60,120,.4)',3)+E(820,630,300,70,'#f4b8d0','#b85a8a',5)+E(820,630,230,48,'none','#fff',3)+ST(820,630,30,'#fff');}
if(m==2){for(let y of[494,524,560,604,656,716])d+=`M0 ${y}H1600`;for(let k=0;k<16;k++)d+=`M${k*100+(k%2)*40} ${494+(k%5)*30}v34`;let f='';for(let k=0;k<30;k++)f+=L(`M${(k*131)%1600} ${490+(k*43)%280}l${14+k%3*6} ${-6+k%4*4}`,'#e8c860',3);return g+L(d,'rgba(90,50,20,.5)',3)+E(500,640,230,54,'#c84a5a','#7a2a3a',4)+E(500,640,180,38,'none',gold,4)+f;}
if(m==3){for(let r=0;r<7;r++)for(let k=0;k<18;k++){const x=k*96+(r%2)*48-20,y=476+r*46;d+=`M${x} ${y}L${x+48} ${y+23}L${x} ${y+46}L${x-48} ${y+23}Z`;}return g+P(d,'rgba(255,255,255,.18)','rgba(160,120,40,.45)',2)+ST(800,620,90,'rgba(232,184,58,.5)')+C(800,620,40,'rgba(255,255,255,.4)');}
for(let x=-400;x<2000;x+=100)d+=`M${800+(x-800)*.5} 470L${x} 780`;for(let y of[520,590,680])d+=`M0 ${y}H1600`;let f='';for(let k=0;k<14;k++)f+=X((k*197+60)%1600,520+(k*59)%230,'ABCDEFGHIKLMNO'[k],'22','rgba(255,230,160,.35)');return g+L(d,'rgba(255,200,220,.18)',3)+R(0,470,1600,12,gold)+f;}
const flockenkette=()=>`${L('M-90 -40Q0 0 90 -40',hblau,3)}${C(-90,-40,6,gold)}${C(90,-40,6,gold)}${[-60,-20,20,60].map((x,k)=>{const y=-34+(90-Math.abs(x))*.2;return L(`M${x} ${y}V${y+16+k%2*22}`,hblau,2)+U('mbflocke',x-15,y+14+k%2*22,30,[blau,lila,tk,rosa][k]);}).join('')}`;
const regenschild=()=>`${RR(-86,-60,172,120,10,'#fffaf0',gold,4)}${[rot,orange,gold,gruen,blau,lila].map((c,k)=>L(`M${-64+k*8} 34A${64-k*8} ${64-k*8} 0 0 1 ${64-k*8} 34`,c,7)).join('')}${W(-62,38,13,'#d8e8f8')}${W(62,38,13,'#d8e8f8')}`;
const apfelbaum=()=>`${sch(80)}${P('M-16 0Q-10 -80 -14 -150H14Q10 -80 16 0Z',holz,dk,3)}${L('M0 -120L-40 -160M4 -130L40 -170',holz,8)}${[[0,-200,60],[-52,-170,44],[52,-176,46],[-30,-236,40],[34,-240,40]].map(([x,y,r])=>C(x,y,r,gruen)).join('')}${[[-40,-170],[20,-190],[54,-160],[-10,-236],[30,-232],[-62,-204],[62,-212]].map(([x,y])=>apfel(x,y,9)).join('')}${apfel(-34,-8,8)}`;
const wolkenbrunnen=()=>`${sch(90)}${R(-70,-80,140,80,'#d8d0e8','#6a6a8a',3)}${L('M-70 -54H70M-70 -28H70M-30 -80V-54M30 -80V-54M0 -54V-28M-50 -28V0M50 -28V0','#8a8aa8',2)}${E(0,-80,70,16,'#ece6f8','#6a6a8a',3)}${E(0,-80,56,10,'#7ac0f0')}${L('M-60 -80V-170M60 -80V-170',holz,8)}${P('M-82 -160L0 -212L82 -160Z',rosa,'#a04a6a',3)}${L('M-56 -140H56',dk,4)}${L('M10 -140V-112',dk,2)}${P('M0 -112H20L17 -96H3Z',holz,dk,2)}${W(-22,-88,9)}`;
const bettenstapel=()=>`${sch(100)}${[[-96,-40,192,weiss,blau],[-88,-78,176,'#fde2ee',rosa],[-80,-114,160,'#eef0ff',lila]].map(([x,y,w,c,s])=>RR(x,y,w,38,16,c,s,3)+[1,2,3,4].map(j=>C(x+w*j/5,y+19,4,s)).join('')).join('')}${E(-20,-122,46,14,weiss,hblau,3)}${U('mbflocke',30,-150,30,hblau)}`;
const jahrestafel=()=>`${R(-88,-64,176,128,weiss,hblau,4)}${L('M0 -60V60M-84 0H84',hblau,2)}${[0,72,144,216,288].map(a=>`<ellipse transform="translate(-44 -32) rotate(${a})" cx="0" cy="-11" rx="6" ry="9" fill="${rosa}"/>`).join('')}${C(-44,-32,6,gold)}${C(44,-32,13,gold)}${L('M44 -56V-50M44 -14V-8M20 -32H26M62 -32H68M27 -49l4 4M57 -19l4 4M61 -49l-4 4M27 -15l4 -4',gold,3)}${B(-70,34,-20,.7,orange)}${B(-36,24,150,.6,'#d85a3a')}${U('mbflocke',28,14,32,blau)}`;
const flockenkissen=()=>`${sch(90)}${RR(-84,-62,168,62,28,weiss,hblau,3)}${C(-84,-58,8,weiss,hblau,2)}${C(84,-58,8,weiss,hblau,2)}${[[-44,-38,blau],[0,-30,lila],[44,-38,tk]].map(([x,y,c])=>U('mbflocke',x-12,y-12,24,c)).join('')}`;
const apfelkorb=()=>`${sch(70)}${[[-38,-54],[-12,-58],[14,-56],[40,-54],[-24,-74],[4,-78],[30,-72]].map(([x,y])=>apfel(x,y,14)).join('')}${korb(64,50)}${L('M-56 -50Q0 -130 56 -50','#7a4a1a',5)}`;
const wandteppich=()=>`${L('M-84 -82H84',holz,6)}${R(-70,-78,140,150,'#b84a7a','#6a2a4a',3)}${R(-58,-66,116,126,'#fbe0ea')}${L('M-20 50V-10M30 50V0',gruen,4)}${B(-20,20,-150,.6,gruen)}${B(30,30,-30,.6,gruen)}${[[-20,-16,rot],[30,-6,lila]].map(([x,y,c])=>C(x-8,y,7,c)+C(x+8,y,7,c)+C(x,y-8,7,c)+C(x,y+8,7,c)+C(x,y,5,gold)).join('')}${taube(-10,-42,.7)}${[...Array(14)].map((_,k)=>L(`M${-65+k*10} 72v12`,'#b84a7a',3)).join('')}`;
const buecherbord=()=>`${reihe(-84,40,168,72)}${R(-92,40,184,10,holz,dk,2)}${L('M-80 50l14 22M80 50l-14 22',dk,4)}`;
const spinnrad=()=>`${sch(80)}${L('M-60 0L-34 -60M40 0L24 -60M-70 -60H60',holz,7)}${C(10,-122,60,'none',holz,6)}${[0,45,90,135].map(a=>`<path transform="translate(10 -122) rotate(${a})" d="M-58 0H58" stroke="${holz}" stroke-width="3"/>`).join('')}${C(10,-122,10,dk)}${L('M-60 -60V-122',holz,6)}${E(-60,-130,14,8,'#f0d890','#a08030',2)}${L('M-60 -130Q-30 -112 10 -122','#e8c860',2)}`;
const wollzopf=()=>`${sch(60)}${R(-40,-12,80,12,dk)}${L('M0 -12V-232',holz,8)}${L('M0 -228H40V-214',holz,6)}${[...Array(9)].map((_,k)=>E(40+(k%2?6:-6),-204+k*18,9,12,k%2?'#f2c84a':gold,dgold,2)).join('')}${E(30,-30,44,14,'#f2c84a',dgold,3)}${P('M30 -44l-18 -10v20ZM30 -44l18 -10v20Z',rosa,'#a04a6a',2)}`;
const lesesessel=()=>`${sch(90)}${RR(-60,-150,120,100,30,'#8a6ad8','#4a3a8a',3)}${RR(-70,-70,140,40,12,'#9a7ae8','#4a3a8a',3)}${RR(-86,-100,30,70,12,'#7a5ac8','#4a3a8a',3)}${RR(56,-100,30,70,12,'#7a5ac8','#4a3a8a',3)}${L('M-60 -30V0M60 -30V0',dk,6)}${U('mbbuch',-22,-96,44,rot)}`;
const turmuhr=()=>`${C(0,0,64,'#fffaf0','#8a6aa8',6)}${[1,2,4,5,7,8,10,11].map(k=>C(Math.sin(k*Math.PI/6)*52,-Math.cos(k*Math.PI/6)*52,3,'#4a3a8a')).join('')}${['12','3','6','9'].map((t,k)=>X([0,46,0,-46][k],[-40,5,50,5][k],t,'15','#4a3a8a')).join('')}${L('M0 0V-38M0 0L24 14','#4a3a8a',5)}${C(0,0,5,gold)}`;
const wollkorb=()=>`${sch(70)}${[[-34,-56,rosa],[0,-62,tk],[32,-56,gold],[-14,-80,lila]].map(([x,y,c])=>C(x,y,18,c,'rgba(0,0,0,.25)',2)+L(`M${x-12} ${y-8}Q${x} ${y+4} ${x+12} ${y-10}M${x-14} ${y+4}Q${x} ${y-12} ${x+14} ${y+6}`,'rgba(255,255,255,.6)',2)).join('')}${L('M20 -60L60 -110M30 -56L74 -100',grau,4)}${korb(62,48)}`;
const schreibpult=()=>`${sch(70)}${L('M-56 0V-90M56 0V-90',dk,6)}${P('M-70 -90L70 -100V-110L-70 -104Z',holz,dk,3)}${P('M-50 -106L10 -112L14 -100L-46 -94Z','#fffaf0','#a09080',2)}${L('M-40 -102H0M-38 -98H-4',hblau,2)}${R(30,-130,22,24,'#3a4a9a',dk,2)}${U('mbfeder',30,-160,34,lila)}`;
const eselT=()=>`${R(-52,-60,12,60,grau)}${R(-30,-60,12,60,grau)}${R(20,-60,12,60,grau)}${R(40,-60,12,60,grau)}${L('M-62 -84q-16 10 -10 30','#5a5a6a',4)}${E(0,-82,64,32,'#a8a8b8','#5a5a6a',3)}${P('M36 -100L58 -150L84 -140L64 -88Z','#a8a8b8','#5a5a6a',3)}${P('M62 -160L56 -202L72 -166Z',grau,'#5a5a6a',2)}${P('M74 -162L82 -200L86 -160Z',grau,'#5a5a6a',2)}${E(78,-150,22,16,'#a8a8b8','#5a5a6a',3)}${E(94,-142,12,10,'#e0d8e0')}${C(76,-156,3,'#111')}${L('M90 -134q6 4 10 -2','#5a5a6a',2)}${L('M58 -150l-8 30','#5a5a6a',5)}`;
const katzeT=()=>`${L('M20 -10Q50 -20 40 -60','#e8902a',8)}${E(0,-28,26,30,'#f4a040','#a05a10',2)}${C(0,-68,20,'#f4a040','#a05a10',2)}${P('M-18 -78L-14 -100L-2 -86ZM18 -78L14 -100L2 -86Z','#f4a040','#a05a10',2)}${C(-7,-70,3,'#2a6a2a')}${C(7,-70,3,'#2a6a2a')}${P('M-3 -62h6l-3 3Z',rosa)}${L('M-6 -56q6 4 12 0M-22 -62h12M10 -62h12','#7a4010',1.5)}`;
const hahnT=()=>`${L('M-22 -10Q-54 -46 -40 -74M-26 -4Q-62 -24 -58 -56M-26 4Q-60 0 -66 -30','#3a9a6a',7)}${E(0,-6,28,24,'#d86a3a','#8a3a1a',2)}${C(20,-36,14,'#e88a4a','#8a3a1a',2)}${P('M10 -48q4 -12 8 -2q4 -12 8 -2q4 -10 6 2Z',rot)}${P('M32 -38l12 4l-12 4Z',gold)}${E(30,-24,4,7,rot)}${C(23,-40,2.5,'#111')}${L('M-6 16V30M8 16V30',gold,3)}`;
const hundT=()=>`${L('M-46 -20q-20 -10 -16 -30','#8a5a3a',6)}${E(0,-20,50,20,'#c89a6a','#6a4a2a',2)}${C(50,-36,20,'#c89a6a','#6a4a2a',2)}${E(40,-34,8,16,'#8a5a3a')}${C(68,-34,4,'#222')}${C(54,-42,2.5,'#222')}${L('M58 -26q6 4 10 0','#6a4a2a',2)}`;
const sternlaterne=()=>`${C(0,-6,110,'url(#licht)')}${L('M0 -90V-50',dk,3)}${P('M-26 -50H26L34 -40H-34Z',dk)}${R(-26,-40,52,70,'rgba(255,240,170,.9)',dk,4)}${L('M0 -40V30M-26 -5H26',dk,2)}${ST(0,-5,16,gold)}${R(-30,30,60,8,dk)}`;
const hahnstange=()=>`${L('M-90 30H90',holz,10)}${L('M-80 30v24M80 30v24',dk,6)}${hahnT()}`;
const eselLaute=()=>`${sch(80)}${eselT()}${E(-10,-84,22,16,'#d8984a','#7a4a1a',2)}${L('M8 -92L50 -114','#7a4a1a',5)}${C(-10,-84,5,'#5a3010')}`;
const katzeFass=()=>`${sch(60)}${P('M-46 0Q-56 -55 -46 -110H46Q56 -55 46 0Z',holz,dk,3)}${L('M-52 -30H52M-52 -80H52',dk,4)}${E(0,-110,46,10,'#c88a50',dk,2)}${G(0,-112,1,katzeT())}`;
const trommel=()=>`${sch(70)}${R(-60,-90,120,84,rot,'#7a2a2a',3)}${L('M-60 -86L-40 -10L-20 -86L0 -10L20 -86L40 -10L60 -86',gold,3)}${E(0,-6,60,14,'#a03a3a','#7a2a2a',3)}${E(0,-90,60,16,'#fffaf0','#7a4a1a',3)}${L('M-40 -110L20 -94M40 -112L-18 -96',holz,5)}${P('M70 -30L110 -50L114 -20Z',gold,dgold,2)}${L('M70 -30H40',gold,6)}`;
const notentafel=()=>`${R(-88,-62,176,124,'#fff8e8','#8a5a2a',4)}${[-30,-20,-10,0,10].map(y=>L(`M-74 ${y}H74`,'#8a7a6a',1.5)).join('')}${[[-56,-5],[-30,-15],[-4,0],[22,-20],[48,-10]].map(([x,y])=>E(x,y,7,5,'#3a2a5a')+L(`M${x+6} ${y}V${y-28}`,'#3a2a5a',2)).join('')}${[[-60,40,'#a8a8b8'],[-20,40,'#c89a6a'],[20,40,'#f4a040'],[60,40,'#d86a3a']].map(([x,y,c])=>C(x,y,12,c,'#5a4a3a',2)).join('')}`;
const hundHeu=()=>`${sch(100)}${R(-92,-60,184,60,'#ecd060','#a8862a',3)}${L('M-80 -40h40M-20 -24h60M30 -46h50M-70 -14h30','#c8a040',3)}${G(-10,-58,1,hundT())}`;
const tisch=()=>`${sch(100)}${L('M-80 0V-70M80 0V-70',dk,8)}${R(-100,-80,200,14,holz,dk,3)}${P('M-100 -66H100L90 -40H-90Z','#fbe0ea','#c86a8a',2)}${E(-56,-96,30,16,'#d8a050','#8a5a20',2)}${L('M-70 -100l8 -6M-56 -104l8 -6M-42 -100l8 -6','#8a5a20',2)}${P('M-10 -80V-122H14V-80Z',blau,'#2a4a8a',2)}${L('M14 -114q12 4 0 20',blau,4)}${E(54,-86,30,8,'#fffaf0',grau,2)}${apfel(44,-98,9)}${apfel(64,-96,9)}`;
const kronleuchter=()=>`${C(0,-20,120,'url(#licht)')}${L('M0 -100V-30',gold,4)}${E(0,-10,80,14,'none',gold,5)}${E(0,-34,44,8,'none',gold,4)}${L('M0 -30L-80 -10M0 -30L80 -10M0 -30L-40 -6M0 -30L40 -6',gold,2)}${[-80,-40,0,40,80].map(x=>C(x,-18,8,'#fff8d0',gold,2)+P(`M${x} -4l-5 10l5 10l5 -10Z`,'#cfeff8',hblau,1)).join('')}`;
const koenigsbild=()=>`${R(-80,-74,160,148,gold,dgold,4)}${R(-66,-60,132,120,'#bfe4e0')}${P('M-50 60Q-46 10 0 4Q46 10 50 60Z',rot)}${P('M-30 14Q0 30 30 14L24 60H-24Z',weiss)}${C(0,-14,24,'#f6d2b0')}${P('M-18 -4Q0 30 18 -4Q10 10 0 10Q-10 10 -18 -4Z',weiss)}${C(-8,-18,2.5,'#222')}${C(8,-18,2.5,'#222')}${L('M-6 -6q6 4 12 0','#a04a4a',2)}${U('mbkrone',-20,-62,40,gold)}`;
const glitzertreppe=()=>`${sch(110)}${[0,1,2,3].map(k=>R(-110+k*22,-30-k*30,220-k*44,30,k%2?'#f4f0ff':'#e0f4f2','#8ac8c0',2)+[...Array(5-k)].map((_,j)=>ST(-80+k*22+j*(160-k*44)/(4-k||1),-15-k*30,6,gold)).join('')).join('')}${L('M-110 0V-60M110 0V-60M-110 -60L-44 -150',gold,4)}${P('M10 -96Q12 -104 22 -104Q30 -104 34 -98L44 -92H14Z','rgba(200,240,255,.85)','#6ab0d0',2)}`;
const taubenbrunnen=()=>`${sch(110)}${E(0,-20,110,24,'#e8f0f0','#8ac8c0',4)}${E(0,-22,92,14,'#8ad0f0')}${R(-14,-120,28,100,'#f4f8f8','#8ac8c0',3)}${E(0,-122,50,12,'#e8f0f0','#8ac8c0',3)}${L('M0 -134Q-40 -170 -70 -30M0 -134Q40 -170 70 -30M0 -134V-170',blau,3)}${C(0,-172,6,'#cfeff8')}${taube(-80,-44,.9)}${taube(76,-40,-.9)}`;
const harfe=()=>`${sch(60)}${[-24,-10,4,18,32,46].map(x=>L(`M${x} ${-(x+36)*1.04}V${-205+(x+40)*(x+40)*.006}`,'#fff8d0',2)).join('')}${L('M-40 0V-200',gold,10)}${L('M-40 -200Q10 -222 50 -152Q60 -122 70 -110',gold,8)}${L('M-36 0L70 -110',dgold,12)}${C(-40,-204,7,rosa)}`;
const tanztafel=()=>`${R(-88,-64,176,128,'#fdf6fa',gold,4)}${[[-50,30,'1'],[-10,-10,'2'],[40,20,'3']].map(([x,y,t])=>E(x,y,12,20,rosa)+C(x,y-28,6,rosa)+X(x,y+42,t,'16','#8a3a5a')).join('')}${L('M-40 10Q-30 -10 -22 -10M2 -4Q20 10 28 16','#8a3a5a',2)}`;
const festtorte=()=>`${sch(80)}${L('M0 0V-40',gold,8)}${E(0,-44,70,12,weiss,gold,3)}${RR(-60,-100,120,52,8,'#fbd0e0','#c86a8a',2)}${RR(-44,-140,88,40,8,weiss,hblau,2)}${RR(-28,-172,56,32,8,'#c8f0ec','#4ac8c0',2)}${L('M-60 -84Q-45 -74 -30 -84T0 -84T30 -84T60 -84M-44 -126Q-30 -116 -16 -126T14 -126T44 -126',weiss,4)}${[-40,-14,14,40].map(x=>C(x,-104,6,rot)).join('')}${ST(0,-186,14,gold)}`;
const thronsessel=()=>`${sch(80)}${RR(-60,-220,120,170,20,gold,dgold,4)}${RR(-46,-204,92,140,14,'#c83a5a')}${R(-70,-70,140,30,gold,dgold,3)}${RR(-60,-84,120,20,8,'#e85a7a')}${L('M-60 -40V0M60 -40V0',dgold,8)}${U('mbkrone',-22,-252,44,gold)}${C(0,-150,8,'#fff8d0')}`;
const maerchenkarte=()=>`${R(-90,-62,180,124,'#f6e8c8','#8a5a2a',4)}${L('M-70 40Q-40 0 -10 20T40 -10T70 -40','#a07a50',3)}${W(-58,-34,12,'#fff')}${R(-20,-6,22,26,'#c8b8e0','#5a4a80',2)}${P('M-24 -6L-9 -24L6 -6Z',rosa)}${R(36,-30,30,22,holz,dk,2)}${P('M32 -30L51 -44L70 -30Z',rot)}${U('mbkrone',50,20,26,gold)}${apfel(-60,36,6)}`;
const abcbild=()=>`${R(-90,-66,180,132,pflaume,gold,5)}${[['A',-50,rot],['B',0,blau],['C',50,gruen]].map(([t,x,c],k)=>RR(x-24,-32+k*8,48,48,6,c,weiss,2)+X(x,k*8+4,t,'32',weiss)).join('')}`;
const riesenbuch=()=>`${sch(110)}${P('M-20 0L-12 -110H12L20 0Z',pflaume,'#3a1a3a',3)}${P('M-100 -110L0 -96L100 -110L96 -170Q50 -186 0 -168Q-50 -186 -96 -170Z','#fffaf0','#a09080',3)}${L('M0 -168V-96',grau,2)}${[-148,-136,-124].map(y=>L(`M-82 ${y}Q-46 ${y-10} -12 ${y+2}M12 ${y+2}Q46 ${y-10} 82 ${y}`,'#b0a8c0',2)).join('')}${C(50,-150,10,gold)}${ST(-30,-196,10,gold)}${C(0,-150,110,'url(#licht)')}`;
const leselampe=()=>`${sch(50)}${E(0,-6,36,10,dk)}${L('M0 -10V-200',gold,6)}${P('M-50 -190L-30 -240H30L50 -190Z','#3aa08a','#1a5a4a',3)}${C(0,-180,120,'url(#licht)')}${E(0,-190,50,8,'#fff4b0')}`;
const buecherturm=()=>`${sch(80)}${[[-70,'#3a4a9a'],[-60,rot],[-74,gold],[-56,tk],[-64,lila],[-50,gruen],[-58,rosa]].map(([w,c],k)=>R(w+(k%2)*8,-26-k*26,-w*2,26,c,'rgba(0,0,0,.35)',2)+L(`M${w+(k%2)*8+10} ${-13-k*26}H${-w+(k%2)*8-10}`,'rgba(255,255,255,.5)',2)).join('')}${U('mbbuch',-24,-226,48,'#fffaf0')}`;
const maerchentafel=()=>`${R(-90,-64,180,128,'#fffaf0',pflaume,4)}${R(-90,-64,180,22,pflaume)}${X(0,-47,'ES WAR EINMAL','14',gold)}${[-20,-4,12,28,44].map(y=>L(`M-74 ${y}H${y>30?20:74}`,'#b0a8c0',3)).join('')}${U('mbkrone',40,30,26,gold)}`;
const tintenfass=()=>`${sch(50)}${U('mbfeder',-30,-160,60,rosa)}${U('mbfeder',-6,-150,52,tk)}${U('mbfeder',-44,-140,44,gold)}${P('M-36 0Q-44 -40 -24 -60H24Q44 -40 36 0Z','#2a2a6a','#141440',3)}${R(-20,-74,40,16,'#2a2a6a','#141440',2)}`;
const lesekissen=()=>`${sch(100)}${RR(-100,-50,200,50,24,'#c84a6a','#7a2a4a',3)}${RR(-70,-86,140,40,20,'#3aa08a','#1a5a4a',3)}${[-70,-35,0,35,70].map(x=>C(x,-25,4,gold)).join('')}${U('mbbuch',-24,-118,48,blau)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=`<circle cx="${x0+k*22}" cy="${y}" r="8" fill="#3a2a5a" stroke="#e8b83a" stroke-width="2"/>`;return`<rect x="${500-n*11-12}" y="${y-18}" width="${n*22+24}" height="36" rx="6" fill="#3a2a5a" stroke="#e8b83a" stroke-width="2"/>${d}`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.8s ease-in-out}.tuer.offen .pl{opacity:0}.tuer.offen #mbw1{transform:translateX(-120px);opacity:.3}.tuer.offen #mbw2{transform:translateX(120px);opacity:.3}.tuer.offen #mbf1,.tuer.offen #mbf2,.tuer.offen #mbs1,.tuer.offen #mbs2,.tuer.offen #mbh{transform:scaleX(.1)}.tuer.offen #mbd{transform:scaleX(.06)}.tuer .fit{opacity:0;transform:translateY(-90px)}.tuer.offen .fit{opacity:1;transform:none}@keyframes mbs{0%{transform:translateY(-40px);opacity:0}30%{opacity:1}100%{transform:translateY(70px);opacity:0}}.mbsn{animation:mbs 5s linear infinite}@keyframes mbg{50%{opacity:.25}}.mbgl{animation:mbg 2.2s ease-in-out infinite}</style>`;
function tuerWolke(n){
const h=a=>[190,250,310,370,430].map((y,k)=>C(a?580:420,y,52,k%2?'#f4f8ff':weiss)+C(a?530:470,y+26,44,k%2?weiss:'#eef4ff')).join('');
return`${R(390,150,220,320,'#fff2d0')}${C(500,320,130,'url(#licht)')}${[rot,orange,gold,gruen,blau,lila].map((c,k)=>R(410+k*8,422-k*46,180-k*16,48,c)).join('')}${ST(500,170,16,gold)}
   <g id="mbw1" class="tb">${h(0)}</g>
   <g id="mbw2" class="tb">${h(1)}</g>
   ${W(380,190,46)}${W(620,190,46)}${W(500,140,54)}${W(370,440,40)}${W(630,440,40)}
   <g class="tb pl">${sPl(n,310)}</g>`;
}
function tuerTurm(n){
const f=x=>R(x,170,100,270,'#d87a9a','#7a3a5a',3)+L(`M${x+25} 172V438M${x+50} 172V438M${x+75} 172V438`,'#b85a7a',2)+L(`M${x+8} 220H${x+92}M${x+8} 390H${x+92}`,'#7a3a5a',4)+C(x+(x<500?90:10),305,5,gold);
let z='';for(let k=0;k<15;k++)z+=E(500+(k%2?6:-6),186+k*19,10,12,k%2?'#f2c84a':gold,dgold,2);
return`${P('M400 470V240Q400 170 500 170Q600 170 600 240V470Z','#bfe0fa')}${P('M400 420Q470 340 540 400T600 380V470H400Z','#7ac07a')}${C(560,230,22,'#fff4b0')}${W(450,230,16)}
   <g id="mbf1" class="tb" style="transform-origin:400px 300px">${f(400)}</g>
   <g id="mbf2" class="tb" style="transform-origin:600px 300px">${f(500)}</g>
   <path fill-rule="evenodd" d="M360 470V230Q360 130 500 130Q640 130 640 230V470ZM400 470V240Q400 170 500 170Q600 170 600 240V470Z" fill="#b8a4d8" stroke="#5a4a80" stroke-width="4"/>${R(380,440,240,30,'#d8c8ec','#5a4a80',3)}${L('M378 230Q378 150 500 150Q622 150 622 230','#8a74b8',3)}
   <g class="tb fit">${z}${P('M500 470l-14 -12h28Z',rosa)}</g>
   <g class="tb pl">${sPl(n,300)}</g>`;
}
function tuerHinter(n){
return`${R(380,170,240,300,'#5a3a1a')}${R(410,190,180,280,'#1a2a5a')}${C(540,240,22,'#fff6c0')}${C(552,234,18,'#1a2a5a')}${[[430,220],[470,260],[520,210],[575,300]].map(([x,y])=>C(x,y,2.5,'#fff')).join('')}${P('M410 470V330L440 300L470 340L500 290L530 340L560 310L590 330V470Z','#0f1a3a')}${P('M470 470L495 360H505L530 470Z','#6a7a9a')}
   <g id="mbh" class="tb" style="transform-origin:410px 330px">${R(410,190,180,280,holz,dk,3)}${L('M446 192V468M482 192V468M518 192V468M554 192V468','#8a5a2a',2)}${L('M420 230H580M420 430H580M420 430L580 230',dk,8)}${C(500,280,26,'#ffe9a0',dk,4)}${L('M500 254V306M474 280H526',dk,3)}${C(570,340,8,gold,dgold,2)}</g>
   ${L('M440 156l14 -6v18M476 150l14 -6v18',gold,3)}${C(448,170,5,gold)}${C(484,164,5,gold)}${R(368,160,264,14,'#7a4a20')}
   <g class="tb pl">${sPl(n,380)}</g>`;
}
function tuerSpiegel(n){
const f=x=>R(x,170,100,300,'#f8fcfc',gold,4)+R(x+12,190,76,190,'#bfe4f0',dgold,2)+L(`M${x+20} 260L${x+60} 200M${x+26} 300L${x+80} 220`,'rgba(255,255,255,.9)',4)+R(x+16,396,68,56,'none',gold,2)+C(x+(x<500?90:10),330,6,gold);
return`${R(400,170,200,300,'#fff0c0')}${C(500,340,140,'url(#licht)')}${P('M470 300H530L600 470H400Z','#f8e0a0')}${R(476,240,48,60,'#ffe080','#c8a040',2)}
   <g id="mbs1" class="tb" style="transform-origin:400px 320px">${f(400)}</g>
   <g id="mbs2" class="tb" style="transform-origin:600px 320px">${f(500)}</g>
   ${R(380,150,20,320,gold,dgold,3)}${R(600,150,20,320,gold,dgold,3)}${P('M372 160Q500 60 628 160Z',gold,dgold,3)}${[...Array(7)].map((_,k)=>L(`M500 158L${410+k*30} ${150-Math.sin(k*Math.PI/6)*40}`,dgold,2)).join('')}${U('mbkrone',480,104,40,'#fff8d0')}
   <g class="tb pl">${sPl(n,330)}</g>`;
}
function tuerBuch(n){
let s='';for(let k=0;k<8;k++)s+=ST(430+(k*53)%150,200+(k*71)%220,6+k%3*3,'#fff8a0');
return`${R(372,140,256,330,pflaume,'#3a1a3a',4)}${R(390,154,224,306,'#fffaf0','#a09080',2)}${L('M606 160V454M598 160V454',grau,1.5)}${C(500,300,140,'url(#licht)')}<g class="mbgl">${s}</g>${P('M440 460Q480 380 500 300Q520 380 560 460Z','#f8e0a0')}${R(480,250,40,56,'#ffe080',gold,2)}
   <g id="mbd" class="tb" style="transform-origin:390px 300px">${R(390,146,232,320,'#b84a6a','#6a2a4a',4)}${R(406,162,200,288,'none',gold,4)}${[[406,162],[606,162],[406,450],[606,450]].map(([x,y])=>C(x,y,9,gold)).join('')}${U('mbbuch',466,190,80,gold)}${X(506,300,'MÄRCHEN','24',gold)}</g>
   ${R(372,140,22,330,'#8a3a5a','#3a1a3a',3)}
   <g class="tb pl">${sPl(n,380)}</g>`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'wolkentor';
const arten={wolkentor:[tuerWolke,'Wolkentor mit Zahlenschloss'],turmfenster:[tuerTurm,'Fensterläden am Turmfenster mit Zahlenschloss'],hintertuer:[tuerHinter,'Hintertür der Hütte mit Zahlenschloss'],spiegeltuer:[tuerSpiegel,'Spiegeltür des Ballsaals mit Zahlenschloss'],buchdeckel:[tuerBuch,'Großer Buchdeckel mit Zahlenschloss']};
const a=arten[art]||arten.wolkentor;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const figur=(x,y,k,o)=>`${P(`M${x-30} ${y}L${x-14} ${y-70}H${x+14}L${x+30} ${y}Z`,k)}${L(`M${x-12} ${y-62}L${x-32} ${y-28}`,k,9)}<g class="mbwk" style="transform-origin:${x+12}px ${y-62}px">${L(`M${x+12} ${y-62}L${x+40} ${y-102}`,k,9)}${C(x+42,y-106,6,'#f6d2b0')}</g>${C(x,y-86,18,'#f6d2b0')}${C(x-6,y-88,2.5,'#222')}${C(x+6,y-88,2.5,'#222')}${L(`M${x-6} ${y-80}q6 5 12 0`,'#a04a4a',2)}${o}`;
SZENARIEN.maerchenbuch={
name:"Das Märchenbuch",
symbole:["mbbuch","mbfeder","mbkrone","mbapfel","mbflocke"],
symbolNamen:["Buch","Feder","Krone","Apfel","Schneeflocke"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><rect width="120" height="90" rx="10" fill="#fbe0ea"/><circle cx="60" cy="44" r="34" fill="#fff4b0" opacity=".7"/><path d="M60 34Q40 22 18 28V72Q40 66 60 78Q80 66 102 72V28Q80 22 60 34Z" fill="#fffaf0" stroke="#6a3a6a" stroke-width="3"/><path d="M60 34V78M26 40Q40 36 52 42M26 50Q40 46 52 52M68 42Q80 36 94 40M68 52Q80 46 94 50" fill="none" stroke="#a88ae8" stroke-width="2"/><path d="M60 6L63 14L71 14L65 19L67 27L60 22L53 27L55 19L49 14L57 14Z" fill="#e8b83a"/><circle cx="24" cy="16" r="3" fill="#e8b83a"/><circle cx="98" cy="14" r="3" fill="#e8b83a"/></svg>`,
texte:{
einleitung:"Willkommen im Märchenbuch! Ein altes, dickes Buch liegt aufgeschlagen vor euch. Plötzlich leuchten seine Seiten, und ihr landet mitten in den Märchen. Ihr besucht das Wolkenland von Frau Holle, ein hohes Turmzimmer, die Hütte der Bremer Stadtmusikanten, einen glänzenden Ballsaal und die große Bibliothek im Buch. Die Märchenerzählerin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersucht die Gegenstände auf jeder Seite. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, kommt wieder nach Hause. Schafft ihr es, ihr Leseratten?",
startKnopf:"Ins Märchenbuch",
hinweisGeber:"Die Märchenerzählerin flüstert:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Märchenerzählerin lächelt und blättert zurück … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Durchgang",
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Die Geschichte macht eine Pause!",
zeitUm:"Eure Zeit ist abgelaufen. Aber keine Sorge – ihr dürft weiterspielen und das Märchenbuch trotzdem zu Ende lesen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Das Märchenbuch leuchtet hell auf, und seine Seiten klappen sanft zu. Ihr sitzt wieder zu Hause, und das Buch liegt vor euch. Frau Holle, die Bremer Stadtmusikanten, die Prinzessin und der König winken euch zum Abschied zu. Ihr seid jetzt echte Märchen-Expertinnen und Märchen-Experten!"
},
texteDu:{
einleitung:"Willkommen im Märchenbuch! Ein altes, dickes Buch liegt aufgeschlagen vor dir. Plötzlich leuchten seine Seiten, und du landest mitten in den Märchen. Du besuchst das Wolkenland von Frau Holle, ein hohes Turmzimmer, die Hütte der Bremer Stadtmusikanten, einen glänzenden Ballsaal und die große Bibliothek im Buch. Die Märchenerzählerin hat überall Rätsel versteckt. Jeder Durchgang hat ein Zahlenschloss. Untersuche die Gegenstände auf jeder Seite. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Wer alle Schlösser öffnet, kommt wieder nach Hause. Schaffst du es?",
falsch:["Das stimmt leider noch nicht. Versuche es noch einmal!","Die Märchenerzählerin lächelt und blättert zurück … Prüfe deine Antwort!","Fast! Lies die Aufgabe noch einmal ganz genau."],
schlossSymbol:"Über jedem Rad ist ein Zeichen eingeprägt. Stelle unter jedem Zeichen die Ziffer ein, die du dafür gefunden hast.",
schlossStelle:"Stelle jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klickt – aber der Durchgang bleibt zu. Überprüfe deine Ziffern!",
zeitUm:"Deine Zeit ist abgelaufen. Aber keine Sorge – du darfst weiterspielen und das Märchenbuch trotzdem zu Ende lesen!",
geschafft:"Du hast es geschafft!",
abschluss:"Geschafft! Du hast alle Rätsel zum Thema <b>{titel}</b> gelöst. Das Märchenbuch leuchtet hell auf, und seine Seiten klappen sanft zu. Du sitzt wieder zu Hause, und das Buch liegt vor dir. Frau Holle, die Bremer Stadtmusikanten, die Prinzessin und der König winken dir zum Abschied zu. Du bist jetzt eine echte Märchen-Expertin oder ein echter Märchen-Experte!"
},
einfach:{
name:"Das Märchenbuch",
symbolNamen:["Buch","Feder","Krone","Apfel","Schnee-Flocke"],
texte:{
einleitung:"Vor euch liegt ein altes Märchen-Buch. Die Seiten leuchten. Ihr seid jetzt im Buch! Ihr seht fünf Orte: das Wolken-Land, den Turm, die Hütte, den Ball-Saal und die Bücherei. Die Märchen-Erzählerin hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommt ihr eine Zahl. Am Ende kommt ihr nach Hause. Schafft ihr es?",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss an der Tür",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Buch klappt zu. Ihr seid wieder zu Hause. Alle Märchen-Figuren winken euch zu!"
},
texteDu:{
einleitung:"Vor dir liegt ein altes Märchen-Buch. Die Seiten leuchten. Du bist jetzt im Buch! Du siehst fünf Orte: das Wolken-Land, den Turm, die Hütte, den Ball-Saal und die Bücherei. Die Märchen-Erzählerin hat Rätsel versteckt. Jede Tür hat ein Zahlenschloss. Für jede richtige Aufgabe bekommst du eine Zahl. Am Ende kommst du nach Hause. Schaffst du es?",
falsch:["Das stimmt noch nicht. Versuche es noch einmal!","Leider falsch. Schau noch einmal genau hin!","Fast! Lies die Aufgabe noch einmal."],
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stelle unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stelle jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüfe deine Zahlen noch einmal!",
zeitUm:"Die Zeit ist vorbei. Aber du darfst weiterspielen!",
geschafft:"Du hast es geschafft!",
abschluss:"Super! Du hast alle Aufgaben zum Thema <b>{titel}</b> gelöst. Das Buch klappt zu. Du bist wieder zu Hause. Alle Märchen-Figuren winken dir zu!"
},
raeume:[
{titel:"Das Wolken-Land",intro:"Ihr seid auf einer weichen Wolke. Hier wohnt Frau Holle. Es schneit. Ein Tor aus Wolken ist zu. Findet die Zahlen!",introDu:"Du bist auf einer weichen Wolke. Hier wohnt Frau Holle. Es schneit. Ein Tor aus Wolken ist zu. Finde die Zahlen!",
objekte:[{name:"Flocken-Kette",fund:"An der Kette hängt:"},{name:"Regen-Bogen-Schild",fund:"Am Schild klebt:"},{name:"Apfel-Baum",fund:"Am Baum hängt:"},{name:"Wolken-Brunnen",fund:"Im Brunnen liegt:"},{name:"Betten-Stapel",fund:"In den Betten liegt:"}],
infoObjekte:[{name:"Jahres-Zeiten-Tafel",fund:"An der Tafel klebt:"},{name:"Flocken-Kissen",fund:"Im Kissen steckt:"},{name:"Apfel-Korb",fund:"Im Korb liegt:"}]},
{titel:"Der hohe Turm",intro:"Ihr seid oben im Turm. Hier steht ein Spinn-Rad. Am Fenster sind Läden. Sie sind zu. Findet die Zahlen!",introDu:"Du bist oben im Turm. Hier steht ein Spinn-Rad. Am Fenster sind Läden. Sie sind zu. Finde die Zahlen!",
objekte:[{name:"Wand-Teppich",fund:"Am Teppich steckt:"},{name:"Bücher-Brett",fund:"Auf dem Brett liegt:"},{name:"Spinn-Rad",fund:"Am Rad hängt:"},{name:"Woll-Zopf",fund:"Im Zopf steckt:"},{name:"Lese-Sessel",fund:"Auf dem Sessel liegt:"}],
infoObjekte:[{name:"Turm-Uhr",fund:"An der Uhr klebt:"},{name:"Woll-Korb",fund:"Im Korb liegt:"},{name:"Schreib-Tisch",fund:"Auf dem Tisch liegt:"}]},
{titel:"Die Hütte im Wald",intro:"In der Hütte ist es warm. Esel, Hund, Katze und Hahn machen Musik. Die Hinter-Tür ist zu.",
objekte:[{name:"Stern-Laterne",fund:"An der Laterne hängt:"},{name:"Hahn",fund:"Beim Hahn liegt:"},{name:"Esel",fund:"Beim Esel liegt:"},{name:"Katze",fund:"Bei der Katze liegt:"},{name:"Trommel",fund:"Auf der Trommel liegt:"}],
infoObjekte:[{name:"Noten-Tafel",fund:"An der Tafel klebt:"},{name:"Hund",fund:"Beim Hund liegt:"},{name:"Ess-Tisch",fund:"Auf dem Tisch liegt:"}]},
{titel:"Der Ball-Saal",intro:"Im Schloss ist ein Fest. Die Lampe funkelt. Tauben sitzen am Brunnen. Die Spiegel-Tür ist zu.",
objekte:[{name:"Kron-Leuchter",fund:"Am Leuchter hängt:"},{name:"König-Bild",fund:"Am Bild klebt:"},{name:"Glitzer-Treppe",fund:"Auf der Treppe liegt:"},{name:"Tauben-Brunnen",fund:"Am Brunnen liegt:"},{name:"Harfe",fund:"An der Harfe hängt:"}],
infoObjekte:[{name:"Tanz-Tafel",fund:"An der Tafel klebt:"},{name:"Fest-Torte",fund:"Bei der Torte liegt:"},{name:"Thron",fund:"Auf dem Thron liegt:"}]},
{titel:"Die Bücherei im Buch",intro:"Hier stehen viele Bücher. Buchstaben leuchten. Ein großes Buch ist die letzte Tür. Öffnet es!",introDu:"Hier stehen viele Bücher. Buchstaben leuchten. Ein großes Buch ist die letzte Tür. Öffne es!",
objekte:[{name:"Märchen-Karte",fund:"An der Karte klebt:"},{name:"ABC-Bild",fund:"Am Bild klebt:"},{name:"Riesen-Buch",fund:"Im Buch liegt:"},{name:"Lese-Lampe",fund:"An der Lampe hängt:"},{name:"Bücher-Turm",fund:"Im Turm steckt:"}],
infoObjekte:[{name:"Märchen-Tafel",fund:"An der Tafel klebt:"},{name:"Tinten-Fass",fund:"Beim Fass liegt:"},{name:"Lese-Kissen",fund:"Auf dem Kissen liegt:"}]}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Im Wolkenland von Frau Holle",
intro:"Ihr rutscht durch einen alten Brunnen und landet weich auf einer Wolke. Hier oben wohnt Frau Holle. Sie schüttelt gerade ihre Betten aus, und darum schneit es unten auf der Erde. Ein Apfelbaum trägt rote Äpfel. Hinten versperrt ein dichtes Wolkentor den Weg. Findet die Ziffern, damit sich die Wolken teilen!",
introDu:"Du rutschst durch einen alten Brunnen und landest weich auf einer Wolke. Hier oben wohnt Frau Holle. Sie schüttelt gerade ihre Betten aus, und darum schneit es unten auf der Erde. Ein Apfelbaum trägt rote Äpfel. Hinten versperrt ein dichtes Wolkentor den Weg. Finde die Ziffern, damit sich die Wolken teilen!",
tuerX:1250,tuerArt:"wolkentor",
hintergrund:()=>`${defs('#f4f8ff','#c8dcf4','#fff6d0')}${hg('mbH1','#7cc0f0','#bfe0fa','#fde2ee')}${R(0,0,1600,470,'url(#mbH1)')}${C(1480,80,46,'#fff4b0')}${C(1480,80,200,'url(#licht)')}${[[150,110,40],[480,60,30],[1150,50,32],[900,150,26]].map(([x,y,s])=>W(x,y,s)).join('')}${W(470,330,70,'#f4f8ff')}${R(400,220,140,100,'#fde8d0','#c89a7a',3)}${P('M386 224L470 166L554 224Z',rosa,'#a04a6a',3)}${R(445,246,50,40,'#bfe0fa','#c89a7a',3)}${P('M440 282H500V312Q470 322 440 312Z',weiss,hblau,2)}${[...Array(17)].map((_,k)=>C(k*100,452+(k%3)*8,70,k%2?weiss:'#f4f8ff')).join('')}${[...Array(26)].map((_,k)=>`<g class="mbsn" style="animation-delay:${(k%9)*.55}s">${U('mbflocke',(k*67+20)%1600,40+(k*41)%360,10+k%3*5,k%2?'#fff':'#d8ecfa')}</g>`).join('')}${boden(0)}`,
objekte:[
{name:"Schneeflocken-Kette",x:250,y:200,wand:true,by:-60,zeichne:flockenkette,fund:"An der Schneeflocken-Kette hängt:"},
{name:"Regenbogen-Schild",x:650,y:220,wand:true,by:-80,zeichne:regenschild,fund:"Am Regenbogen-Schild klebt:"},
{name:"Apfelbaum",x:150,boden:700,fuss:4,by:-290,zeichne:apfelbaum,fund:"Am Apfelbaum hängt:"},
{name:"Wolkenbrunnen",x:500,boden:650,fuss:4,by:-225,zeichne:wolkenbrunnen,fund:"Am Rand des Wolkenbrunnens liegt:"},
{name:"Bettenstapel",x:850,boden:720,fuss:4,by:-165,zeichne:bettenstapel,fund:"Zwischen den Betten steckt:"}
],
infoObjekte:[{name:"Jahreszeiten-Tafel",x:1000,y:240,wand:true,by:-82,zeichne:jahrestafel,fund:"An der Jahreszeiten-Tafel klebt:"},{name:"Schneeflocken-Kissen",x:1050,boden:600,fuss:4,by:-90,zeichne:flockenkissen,fund:"Im Schneeflocken-Kissen steckt:"},{name:"Apfelkorb",x:1450,boden:740,fuss:4,by:-110,zeichne:apfelkorb,fund:"Im Apfelkorb liegt:"}]},
{titel:"Das hohe Turmzimmer",
intro:"Eine Wendeltreppe führt hinauf in ein rundes Turmzimmer. Hier stehen ein Spinnrad, viele Bücher und ein gemütlicher Sessel. Ein langer, goldener Zopf aus Wolle liegt bereit. Das große Fenster hat Fensterläden mit einem Zahlenschloss. Findet die Ziffern, dann könnt ihr am Wollzopf sicher nach unten klettern!",
introDu:"Eine Wendeltreppe führt hinauf in ein rundes Turmzimmer. Hier stehen ein Spinnrad, viele Bücher und ein gemütlicher Sessel. Ein langer, goldener Zopf aus Wolle liegt bereit. Das große Fenster hat Fensterläden mit einem Zahlenschloss. Finde die Ziffern, dann kannst du am Wollzopf sicher nach unten klettern!",
tuerX:450,tuerArt:"turmfenster",
hintergrund:()=>`${defs('#ead8f0','#c0a8d8','#ffe8f4')}${hg('mbH2','#c8b8e4','#d8cce8','#e8dcf0')}${R(0,0,1600,470,'url(#mbH2)')}${[...Array(10)].map((_,r)=>L(`M0 ${r*47+20}Q800 ${r*47+40} 1600 ${r*47+20}`,'rgba(90,70,130,.3)',2)+[...Array(14)].map((_,k)=>L(`M${k*120+(r%2)*60} ${r*47+24}v44`,'rgba(90,70,130,.25)',2)).join('')).join('')}${[150,1315].map(x=>P(`M${x-34} 340V200Q${x-34} 160 ${x} 160Q${x+34} 160 ${x+34} 200V340Z`,'#bfe0fa','#6a5a90',8)+P(`M${x-30} 340Q${x} 300 ${x+30} 330V340Z`,'#7ac07a')+L(`M${x} 160V340M${x-34} 250H${x+34}`,'#6a5a90',4)).join('')}${R(0,0,1600,36,'#8a6aa8')}${L('M0 44Q100 74 200 44T400 44T600 44T800 44T1000 44T1200 44T1400 44T1600 44',gruen,4)}${[...Array(16)].map((_,k)=>B(k*100+20,54+(k%2)*8,k*40,.4,gruen)+C(k*100+60,58,6,k%2?rosa:weiss)).join('')}${R(0,440,1600,30,'#a890c8')}${boden(1)}`,
objekte:[
{name:"Wandteppich",x:800,y:220,wand:true,by:-100,zeichne:wandteppich,fund:"Hinter dem Wandteppich steckt:"},
{name:"Bücherbord",x:1150,y:210,wand:true,by:-50,zeichne:buecherbord,fund:"Auf dem Bücherbord liegt:"},
{name:"Spinnrad",x:150,boden:700,fuss:4,by:-200,zeichne:spinnrad,fund:"Am Spinnrad hängt:"},
{name:"Langer Wollzopf",x:700,boden:650,fuss:4,by:-250,zeichne:wollzopf,fund:"Im langen Wollzopf steckt:"},
{name:"Lesesessel",x:1000,boden:720,fuss:4,by:-165,zeichne:lesesessel,fund:"Auf dem Lesesessel liegt:"}
],
infoObjekte:[{name:"Turmuhr",x:1480,y:240,wand:true,by:-82,zeichne:turmuhr,fund:"An der Turmuhr klebt:"},{name:"Wollkorb",x:1300,boden:600,fuss:4,by:-125,zeichne:wollkorb,fund:"Im Wollkorb liegt:"},{name:"Schreibpult",x:1500,boden:740,fuss:4,by:-170,zeichne:schreibpult,fund:"Auf dem Schreibpult liegt:"}]},
{titel:"In der Hütte der Stadtmusikanten",
intro:"Mitten im Wald steht eine kleine Hütte. Draußen ist es schon Nacht, aber drinnen ist es warm und hell. Esel, Hund, Katze und Hahn wohnen hier und machen zusammen Musik. Sie freuen sich über Besuch! Die Hintertür der Hütte hat ein Zahlenschloss. Findet die Ziffern, dann geht die Reise weiter zum Schloss!",
introDu:"Mitten im Wald steht eine kleine Hütte. Draußen ist es schon Nacht, aber drinnen ist es warm und hell. Esel, Hund, Katze und Hahn wohnen hier und machen zusammen Musik. Sie freuen sich über Besuch! Die Hintertür der Hütte hat ein Zahlenschloss. Finde die Ziffern, dann geht die Reise weiter zum Schloss!",
tuerX:800,tuerArt:"hintertuer",
hintergrund:()=>`${defs('#e0b060','#9a6a2a','#ffd890')}${hg('mbH3','#2a6a66','#3a7a70','#4a8a76')}${R(0,0,1600,470,'url(#mbH3)')}${[...Array(32)].map((_,k)=>L(`M${k*50+25} 0V470`,'rgba(10,40,40,.35)',3)).join('')}${[560,1280].map(x=>R(x-44,150,88,110,'#1a2a5a','#7a4a20',10)+C(x+14,180,10,'#fff6c0')+C(x-20,200,2,'#fff')+P(`M${x-40} 256L${x-20} 216L${x} 256ZM${x} 256L${x+20} 226L${x+40} 256Z`,'#0f1a3a')+L(`M${x} 150V260M${x-44} 205H${x+44}`,'#7a4a20',5)).join('')}${R(0,0,1600,40,'#7a4a20')}${C(250,180,260,'url(#licht)')}${C(1100,200,240,'url(#licht)')}${R(0,446,1600,24,'#7a4a20')}${boden(2)}`,
objekte:[
{name:"Sternenlaterne",x:250,y:190,wand:true,by:-96,zeichne:sternlaterne,fund:"An der Sternenlaterne hängt:"},
{name:"Hahn auf der Stange",x:1100,y:230,wand:true,by:-82,zeichne:hahnstange,fund:"Neben dem Hahn liegt:"},
{name:"Esel mit Laute",x:150,boden:700,fuss:4,by:-215,zeichne:eselLaute,fund:"Unter der Laute des Esels liegt:"},
{name:"Katze auf dem Fass",x:500,boden:650,fuss:4,by:-230,zeichne:katzeFass,fund:"Neben der Katze auf dem Fass liegt:"},
{name:"Musikantentrommel",x:1050,boden:720,fuss:4,by:-130,zeichne:trommel,fund:"Auf der Musikantentrommel liegt:"}
],
infoObjekte:[{name:"Notentafel",x:1450,y:240,wand:true,by:-80,zeichne:notentafel,fund:"An der Notentafel klebt:"},{name:"Hund auf dem Heuballen",x:1350,boden:600,fuss:4,by:-125,zeichne:hundHeu,fund:"Neben dem Hund im Heu liegt:"},{name:"Gedeckter Tisch",x:800,boden:745,fuss:4,by:-140,zeichne:tisch,fund:"Auf dem gedeckten Tisch liegt:"}]},
{titel:"Der Ballsaal im Schloss",
intro:"Im Schloss ist heute ein großes Fest. Der Kronleuchter funkelt, eine Harfe spielt leise, und weiße Tauben gurren am Brunnen. Auf der glitzernden Treppe steht ein gläserner Schuh. Die Spiegeltür am Ende des Saals hat ein Zahlenschloss. Findet die Ziffern, damit sie sich öffnet!",
introDu:"Im Schloss ist heute ein großes Fest. Der Kronleuchter funkelt, eine Harfe spielt leise, und weiße Tauben gurren am Brunnen. Auf der glitzernden Treppe steht ein gläserner Schuh. Die Spiegeltür am Ende des Saals hat ein Zahlenschloss. Finde die Ziffern, damit sie sich öffnet!",
tuerX:1100,tuerArt:"spiegeltuer",
hintergrund:()=>`${defs('#f6ecd8','#d8c49a','#fff4c8')}${hg('mbH4','#c8ece8','#e0f6f2','#f2fbf8')}${R(0,0,1600,470,'url(#mbH4)')}${P('M240 440V230Q240 170 300 170Q360 170 360 230V440Z','#2a3a7a',gold,6)}${[40,520,880,1260,1560].map(x=>R(x-25,90,50,350,'#fafcfc','#c8d8d8',2)+R(x-32,80,64,18,gold)+R(x-32,430,64,14,gold)).join('')}${R(0,0,1600,80,'#f4b8d0')}${[...Array(20)].map((_,k)=>P(`M${k*80} 80Q${k*80+40} 130 ${k*80+80} 80Z`,'#e88ab0')).join('')}${L('M0 120H1600M0 440H1600',gold,4)}${taube(560,180,1)}${taube(980,150,-1)}${[...Array(12)].map((_,k)=>`<g class="mbgl" style="animation-delay:${(k%4)*.5}s">${ST((k*137+80)%1600,150+(k*53)%250,5,gold)}</g>`).join('')}${boden(3)}`,
objekte:[
{name:"Kronleuchter",x:300,y:160,wand:true,by:-110,zeichne:kronleuchter,fund:"Am Kronleuchter hängt:"},
{name:"Bild vom König",x:700,y:230,wand:true,by:-90,zeichne:koenigsbild,fund:"Am Bild vom König klebt:"},
{name:"Glitzertreppe",x:150,boden:700,fuss:4,by:-160,zeichne:glitzertreppe,fund:"Auf der Glitzertreppe liegt:"},
{name:"Taubenbrunnen",x:500,boden:650,fuss:4,by:-190,zeichne:taubenbrunnen,fund:"Am Rand des Taubenbrunnens liegt:"},
{name:"Goldene Harfe",x:850,boden:720,fuss:4,by:-240,zeichne:harfe,fund:"An der goldenen Harfe hängt:"}
],
infoObjekte:[{name:"Tanzschritt-Tafel",x:1400,y:240,wand:true,by:-82,zeichne:tanztafel,fund:"An der Tanzschritt-Tafel klebt:"},{name:"Festtorte",x:1350,boden:600,fuss:4,by:-205,zeichne:festtorte,fund:"Neben der Festtorte liegt:"},{name:"Thronsessel",x:1500,boden:740,fuss:4,by:-260,zeichne:thronsessel,fund:"Auf dem Thronsessel liegt:"}]},
{titel:"Die Bibliothek im Märchenbuch",
intro:"Ihr steht in einer riesigen Bibliothek mitten im Märchenbuch. Bis unter die Decke stehen bunte Bücher. Leuchtende Buchstaben schweben durch die Luft. Hier ist der Ausgang: ein großer Buchdeckel mit dem letzten Zahlenschloss. Findet die Ziffern, damit sich das Buch öffnet und ihr nach Hause kommt!",
introDu:"Du stehst in einer riesigen Bibliothek mitten im Märchenbuch. Bis unter die Decke stehen bunte Bücher. Leuchtende Buchstaben schweben durch die Luft. Hier ist der Ausgang: ein großer Buchdeckel mit dem letzten Zahlenschloss. Finde die Ziffern, damit sich das Buch öffnet und du nach Hause kommst!",
tuerX:600,tuerArt:"buchdeckel",
hintergrund:()=>`${defs('#c84a6a','#7a2a4a','#fff0b0')}${hg('mbH5','#24245a','#30306a','#3a3a7a')}${R(0,0,1600,470,'url(#mbH5)')}${[100,190,280,370].map(y=>reihe(0,y,1600,74)+R(0,y,1600,10,pflaume,'#3a1a3a',2)).join('')}${[0,400,800,1200,1590].map(x=>R(x,0,14,470,pflaume)).join('')}${L('M1460 40V450M1510 40V450',holz,6)}${[80,140,200,260,320,380,440].map(y=>L(`M1460 ${y}H1510`,holz,5)).join('')}${[...Array(14)].map((_,k)=>`<g class="mbgl" style="animation-delay:${(k%5)*.4}s">${X((k*113+60)%1600,40+(k*47)%60,'ABCDEFGHIJKLMN'[k],'26','#fff0a0')}</g>`).join('')}${C(800,60,300,'url(#licht)')}${R(0,446,1600,24,pflaume)}${boden(4)}`,
objekte:[
{name:"Märchenkarte",x:200,y:220,wand:true,by:-80,zeichne:maerchenkarte,fund:"An der Märchenkarte klebt:"},
{name:"Buchstabenbild",x:1000,y:210,wand:true,by:-84,zeichne:abcbild,fund:"Am Buchstabenbild klebt:"},
{name:"Riesenbuch",x:300,boden:700,fuss:4,by:-215,zeichne:riesenbuch,fund:"Im Riesenbuch liegt:"},
{name:"Leselampe",x:950,boden:640,fuss:4,by:-255,zeichne:leselampe,fund:"An der Leselampe hängt:"},
{name:"Bücherturm",x:1250,boden:700,fuss:4,by:-240,zeichne:buecherturm,fund:"Im Bücherturm steckt:"}
],
infoObjekte:[{name:"Tafel der Märchen",x:1350,y:240,wand:true,by:-82,zeichne:maerchentafel,fund:"An der Tafel der Märchen klebt:"},{name:"Tintenfass mit Federn",x:1450,boden:600,fuss:4,by:-170,zeichne:tintenfass,fund:"Neben dem Tintenfass liegt:"},{name:"Lesekissen",x:800,boden:740,fuss:4,by:-125,zeichne:lesekissen,fund:"Auf dem Lesekissen liegt:"}]}
],
tuer,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>`<defs>${hg('mbE','#2a2a6a','#a86aa8','#fbd0e0')}<radialGradient id="mbS"><stop offset="0" stop-color="#fff6c0" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c0" stop-opacity="0"/></radialGradient></defs>
   <style>@keyframes mbz{0%,25%{transform:scaleX(-1)}70%,100%{transform:scaleX(1)}}@keyframes mbo{0%,40%{opacity:1}70%,100%{opacity:0}}@keyframes mbp{50%{transform:scale(1.15);opacity:.7}}@keyframes mbw{50%{transform:rotate(-30deg)}}.mbzu{animation:mbz 4s ease-in-out both}.mblf{animation:mbo 4s ease-in-out both}.mbpu{animation:mbp 2.4s ease-in-out infinite;transform-origin:500px 330px}.mbwk{animation:mbw .9s ease-in-out infinite}</style>
   <rect width="1000" height="600" fill="url(#mbE)"/>${[[60,40],[200,90],[420,30],[620,70],[760,40],[900,110],[120,200]].map(([x,y])=>ST(x,y,6,'#fff6c8')).join('')}
   <g class="mbpu">${C(500,330,260,'url(#mbS)')}</g>
   ${P('M320 430L500 410L680 430V250L500 230L320 250Z','#fffaf0','#a09080',3)}<g class="mblf">${P('M320 430L500 410V230L320 250Z','#fffaf0','#a09080',3)}${[270,300,330,360].map(y=>L(`M340 ${y}Q420 ${y-14} 486 ${y-8}`,'#b0a8c0',3)).join('')}</g>${[270,300,330,360].map(y=>L(`M514 ${y-8}Q580 ${y-14} 660 ${y}`,'#b0a8c0',3)).join('')}
   <g class="mbzu" style="transform-origin:500px 330px">${P('M500 410L684 432V246L500 226Z','#b84a6a','#6a2a4a',4)}${U('mbbuch',552,286,80,gold)}</g>${R(494,224,12,190,'#8a3a5a')}
   ${P('M0 600V520Q250 490 500 510Q750 490 1000 520V600Z','#7ac07a')}
   ${figur(110,540,'#8ab0d8',E(110,434,22,10,weiss)+C(90,440,7,weiss))}${U('mbflocke',150,380,26,weiss)}${U('mbflocke',60,360,20,weiss)}
   ${figur(250,550,rosa,P('M226 492L230 452Q250 430 270 452L274 492H262V456Q250 448 238 456V492Z','#f2c84a')+U('mbkrone',236,428,28,gold))}
   ${figur(390,560,rot,P('M374 476Q390 500 406 476Q398 486 390 486Q382 486 374 476Z',weiss)+U('mbkrone',374,438,32,gold))}
   ${G(800,560,.9,eselT())}${G(806,450,.7,hundT())}${G(816,420,.6,katzeT())}${G(818,340,.6,hahnT())}
   ${[[640,180],[700,120],[300,140],[900,260]].map(([x,y],k)=>U(['mbapfel','mbfeder','mbkrone','mbflocke'][k],x,y,30,'#fff6c0')).join('')}`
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
   DAS MÄRCHENBUCH in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei maerchenbuch-raum<n>.js, die sich in RAEUME3D.maerchenbuch[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   Kindgerecht: keine Waffen, keine Flammen (Laternen und Glut nur als Leuchten), keine religiösen Zeichen als Deko.
   =================================================================== */
RAEUME3D.maerchenbuch = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Brotofen','Am Brotofen hängt:','Ofen mit Broten','Am Ofen hängt:'],['Wolkenschaukel','An der Wolkenschaukel hängt:','Schaukel auf der Wolke','An der Schaukel hängt:']],
  [['Fernrohr am Fenster','Am Fernrohr klebt:','Fern-Rohr','Am Rohr klebt:'],['Rosenstock','Am Rosenstock hängt:','Rosen im Topf','An den Rosen hängt:']],
  [['Kamin mit Teekessel','Am Kamin hängt:','Kamin mit Kessel','Am Kamin hängt:'],['Schaukelstuhl','Am Schaukelstuhl hängt:','Stuhl zum Schaukeln','Am Stuhl hängt:']],
  [['Kürbiskutsche','An der Kürbiskutsche hängt:','Kutsche aus Kürbis','An der Kutsche hängt:'],['Spieluhr mit Tanzpaar','An der Spieluhr klebt:','Spiel-Uhr','An der Uhr klebt:']],
  [['Sternen-Globus','Am Globus klebt:','Globus mit Sternen','Am Globus klebt:'],['Rollende Bücherleiter','An der Bücherleiter hängt:','Leiter für Bücher','An der Leiter hängt:']]
];
const SZ3=SZENARIEN.maerchenbuch;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZ3.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZ3.einfach) SZ3.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const MB = (function(){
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

/* Farben der Zeitreise (bleiben verfügbar) und des Märchenbuchs */
const FELL=0xb88a5a, FELL2=0x8a5e34, HOEHLE=0x7a6a5a, HOEHLE2=0x5a4c40, MARMOR=0xf0ece4, MARMOR2=0xd0c8b8, TERRAKOTTA=0xc0663a, MEER=0x2a8ac8, PERGAMENT=0xf0e0b8, TINTE=0x2a2a4a, ZAHNKUPFER=0xc0763a, MESSING=0xd8aa40, NEONBLAU=0x4ad0ff, NEONVIOLETT=0xb06aff;
const WOLKE=0xf6f8ff, WOLKE2=0xdce4f4, PASTELLBLAU=0xbcd8f4, ROSENROT=0xd8345a, ROSEGOLD=0xe8b4a0, SAMT=0x8a1a3a, SAMTBLAU=0x2a3a8a, ELFENBEIN=0xfff6e0, KUERBIS=0xf08a24, SPIEGEL=0xcfe0ec;
return { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GRUEN, DUNKELGRUEN, BLAU, HELLBLAU, DUNKELBLAU, GELB, NEON, ORANGE, BRAUN, PAPPE, CREME, WEISS, SCHWARZ, GOLD, METALL, METALL2, DUNKEL, HAUT, HAUT2,
  MINT, TUERKIS, ROSA, LILA, HIMMEL, GLAS, FELL, FELL2, HOEHLE, HOEHLE2, MARMOR, MARMOR2, TERRAKOTTA, MEER, PERGAMENT, TINTE, ZAHNKUPFER, MESSING, NEONBLAU, NEONVIOLETT, WOLKE, WOLKE2, PASTELLBLAU, ROSENROT, ROSEGOLD, SAMT, SAMTBLAU, ELFENBEIN, KUERBIS, SPIEGEL,
  dielenBild, bretterBild, pflasterBild, kornBild, fliesenBild, ziegelBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, tanne, laubbaum, busch, farn, stein, wiesenschmuck, vogel, falter, freiluft, mensch, person, kind,
  regal, karton, haus, lampe, topfblume };
})();

/* Raum 1: Im Wolkenland von Frau Holle (2D-Raum 1, tuerX 1250). Draußen hoch oben auf den Wolken: weicher, unebener Wolkenboden,
   hellblauer Himmel mit Wolkenbergen, ein zarter Regenbogen in der Ferne, überall leichter Schneefall.
   Hinten links das kleine Haus von Frau Holle (Fachwerk, verschneites Dach); aus dem rechten Fenster hängt ein Federbett,
   am linken Fenster schüttelt Frau Holle (freundliche ältere Frau mit weißem Haarknoten) ein Kissen aus, Federn fliegen.
   Ringsum Wolkenwälle, verschneite Tannen, ein Schneemann, eine Bank und ein Holzstapel am Brotofen.
   Leben: Schneeflocken, fliegende Federn, ein Vogel kreist, Frau Holle schüttelt das Kissen, die Wolkenschaukel schwingt, die Flocken an der Kette pendeln.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Brotofen) und 10 (Wolkenschaukel) sind neu.
   Ausgang: das Wolkentor hinten rechts (x = 10). Zwei Wolkenflügel verschließen es; beim Öffnen schrumpfen sie in die Wolkensäulen,
   dahinter leuchtet ein heller Weg aus Sonnenlicht. Das Zahlenschloss sitzt gut sichtbar an der rechten Wolkensäule. */
RAEUME3D.maerchenbuch[0] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, BRAUN, CREME, WEISS, SCHWARZ, GOLD, DUNKEL,
  ROSA, LILA, TUERKIS, WOLKE, WOLKE2, PASTELLBLAU, ROSENROT, ELFENBEIN } = MB;
const B=36, T=27;
const AX=10, AZ=-13.6;               /* Mitte des Wolkentors */
const HX=-8;                         /* Mitte von Frau Holles Haus */
const HF=-10.85;                     /* Vorderseite des Hauses */
const APFEL=0xd8302a, APFEL2=0xe85a3a, STEINL=0xc8c4dc, STEINL2=0xa8a2c0, LEHM=0xe2c6a0, ZIEGEL=0xb8583a;

/* Wolkenstoff: weiß mit leichtem Eigenleuchten, damit die Schatten weich bleiben */
const WM=new THREE.MeshLambertMaterial({ color:0xffffff, emissive:0x3a4256 });
const WM2=new THREE.MeshLambertMaterial({ color:0xe8eefc, emissive:0x2c3448 });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
/* Wolkenbausch: Liste [x,y,z,r,sy] */
const bausch=(par,liste,m)=>liste.forEach(e=>ball(par,e[3],m||WM,e[0],e[1],e[2],1,e[4]||.8,1));
/* Bildfläche mit Licht, Blick nach +z */
const flaeche=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(durch?{map:tex,transparent:true,alphaTest:.4}:{map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
/* Schneeflocke aus drei Stäbchen mit runden Enden (stehend, Blick nach +z) */
function flocke(par,r,farbe,x,y,z){
  const g=gruppe(par,x,y,z);
  [0,1,2].forEach(i=>{ const a=i*Math.PI/3; box(g,r*2,r*.16,r*.08,farbe,0,0,0).rotation.z=a;
    [-1,1].forEach(s=>{ ball(g,r*.13,farbe,Math.cos(a)*r*s,Math.sin(a)*r*s,0); [-1,1].forEach(w=>{ const b=a+w*.6; strich(g,[Math.cos(a)*r*.55*s,Math.sin(a)*r*.55*s,0],[Math.cos(a)*r*.55*s+Math.cos(b)*r*.28*s,Math.sin(a)*r*.55*s+Math.sin(b)*r*.28*s,0],r*.05,farbe); }); }); });
  ball(g,r*.2,farbe,0,0,0,1,1,.5);
  return g;
}

/* ---------- Bilder ---------- */
function wolkenBodenBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#edf2fb'; g.fillRect(0,0,512,512);
    for(let i=0;i<150;i++){ const x=zufall()*512, y=zufall()*512, r=24+zufall()*64, hell=i%3;
      [-512,0,512].forEach(ox=>[-512,0,512].forEach(oy=>{ const cx=x+ox, cy=y+oy; if(cx+r<0||cx-r>512||cy+r<0||cy-r>512) return;
        const v=g.createRadialGradient(cx,cy,0,cx,cy,r); v.addColorStop(0,hell?'rgba(255,255,255,.6)':'rgba(188,206,236,.38)'); v.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=v; g.fillRect(cx-r,cy-r,2*r,2*r); })); }
    for(let i=0;i<260;i++){ g.fillStyle=i%2?'rgba(255,255,255,.95)':'rgba(170,196,236,.5)'; g.fillRect(zufall()*510,zufall()*510,2,2); } });
}
function himmelBild(){
  return bild(4,256,(g)=>{ const v=g.createLinearGradient(0,0,0,256); [[0,'#3f8fe0'],[.25,'#6cb2ee'],[.44,'#b8dcf8'],[.5,'#e8f4ff'],[1,'#f2f7ff']].forEach(s=>v.addColorStop(s[0],s[1])); g.fillStyle=v; g.fillRect(0,0,4,256); });
}
const BOGEN=['#e84a3a','#f28a2a','#f2c84a','#5ab84a','#3a8ae0','#8a5ad0'];
/* Bild für das Regenbogen-Schild: Regenbogen mit zwei Wölkchen, ohne Schrift */
function regenbogenBild(){
  return bild(384,256,(g)=>{ g.fillStyle='#fffaf0'; g.fillRect(0,0,384,256);
    g.lineWidth=16; BOGEN.forEach((c,i)=>{ g.strokeStyle=c; g.beginPath(); g.arc(192,226,150-i*16,Math.PI,0); g.stroke(); });
    const wolk=(x,y)=>{ g.fillStyle='#ffffff'; g.strokeStyle='#9ac0e8'; g.lineWidth=4; [[0,0,30],[-30,8,22],[30,8,22],[0,14,24]].forEach(c=>{ g.beginPath(); g.arc(x+c[0],y+c[1],c[2],0,7); g.fill(); }); g.beginPath(); g.arc(x,y,30,Math.PI*1.05,Math.PI*1.95); g.stroke(); };
    wolk(56,212); wolk(328,212);
    g.fillStyle='#f6d050'; g.beginPath(); g.arc(340,40,20,0,7); g.fill(); });
}
/* Bild für die Jahreszeiten-Tafel: Blüte, Sonne, Blätter, Schneeflocke, ohne Schrift */
function jahresBild(){
  return bild(512,352,(g)=>{ [['#e6f6da',0,0],['#fff4c4',256,0],['#fde2c4',0,176],['#deecfc',256,176]].forEach(q=>{ g.fillStyle=q[0]; g.fillRect(q[1],q[2],256,176); });
    g.strokeStyle='#6aa0d8'; g.lineWidth=8; g.strokeRect(4,4,504,344); g.beginPath(); g.moveTo(256,0); g.lineTo(256,352); g.moveTo(0,176); g.lineTo(512,176); g.stroke();
    /* Frühling: Blüten */
    const bluete=(x,y,s,c)=>{ g.strokeStyle='#5a9a3a'; g.lineWidth=5; g.beginPath(); g.moveTo(x,y); g.lineTo(x+6,y+70*s); g.stroke(); g.fillStyle=c; for(let i=0;i<5;i++){ const a=i*1.2566; g.beginPath(); g.ellipse(x+Math.cos(a)*18*s,y+Math.sin(a)*18*s,13*s,9*s,a,0,7); g.fill(); } g.fillStyle='#f2c040'; g.beginPath(); g.arc(x,y,9*s,0,7); g.fill(); };
    bluete(100,74,1.2,'#f28ab0'); bluete(170,96,.9,'#ffffff');
    /* Sommer: Sonne */
    g.fillStyle='#f6c030'; g.beginPath(); g.arc(384,88,36,0,7); g.fill(); g.strokeStyle='#f6c030'; g.lineWidth=7; for(let i=0;i<10;i++){ const a=i*.6283; g.beginPath(); g.moveTo(384+Math.cos(a)*48,88+Math.sin(a)*48); g.lineTo(384+Math.cos(a)*66,88+Math.sin(a)*66); g.stroke(); }
    /* Herbst: Blätter */
    const blatt=(x,y,r,c)=>{ g.save(); g.translate(x,y); g.rotate(r); g.fillStyle=c; g.beginPath(); g.ellipse(0,0,40,20,0,0,7); g.fill(); g.strokeStyle='rgba(90,40,10,.6)'; g.lineWidth=3; g.beginPath(); g.moveTo(-48,0); g.lineTo(36,0); g.stroke(); g.restore(); };
    blatt(96,250,-.5,'#e8782a'); blatt(160,280,.4,'#c8402a'); blatt(150,226,1.2,'#e8b030');
    /* Winter: Schneeflocke */
    g.strokeStyle='#3a7ad0'; g.lineWidth=7; g.lineCap='round'; for(let i=0;i<3;i++){ const a=i*Math.PI/3, c=Math.cos(a)*52, s=Math.sin(a)*52; g.beginPath(); g.moveTo(384-c,264-s); g.lineTo(384+c,264+s); g.stroke(); }
    g.lineWidth=5; for(let i=0;i<6;i++){ const a=i*Math.PI/3, mx=384+Math.cos(a)*32, my=264+Math.sin(a)*32; [-.7,.7].forEach(w=>{ g.beginPath(); g.moveTo(mx,my); g.lineTo(mx+Math.cos(a+w)*16,my+Math.sin(a+w)*16); g.stroke(); }); } });
}
/* zarter Regenbogen in der Ferne (durchsichtig) */
function fernBogenBild(){
  return bild(512,256,(g)=>{ g.clearRect(0,0,512,256); g.lineWidth=13; BOGEN.forEach((c,i)=>{ g.globalAlpha=.42; g.strokeStyle=c; g.beginPath(); g.arc(256,256,236-i*13,Math.PI,0); g.stroke(); }); g.globalAlpha=1; });
}
/* heller Weg aus Licht hinter dem Wolkentor */
function wegBild(){
  return bild(128,256,(g)=>{ const v=g.createLinearGradient(0,0,128,0); v.addColorStop(0,'rgba(255,240,180,0)'); v.addColorStop(.2,'rgba(255,240,170,.85)'); v.addColorStop(.5,'rgba(255,252,230,1)'); v.addColorStop(.8,'rgba(255,240,170,.85)'); v.addColorStop(1,'rgba(255,240,180,0)'); g.fillStyle=v; g.fillRect(0,0,128,256);
    for(let i=0;i<60;i++){ g.fillStyle='rgba(255,255,255,.9)'; g.fillRect(24+zufall()*80,zufall()*256,3,3); } });
}

/* ---------- Bauteile ---------- */
/* Schneeflocken, die in einem Quader fallen (eine Instanz-Gruppe) */
function schneefall(k,par,x1,x2,y1,y2,z1,z2,n){
  const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xffffff),n), o=new THREE.Object3D(), L=[];
  for(let i=0;i<n;i++) L.push([x1+zufall()*(x2-x1),zufall()*(y2-y1),z1+zufall()*(z2-z1),.03+zufall()*.04,.35+zufall()*.5,zufall()*7]);
  const setze=t=>{ L.forEach((f,i)=>{ const hh=y2-y1, y=y1+hh-((f[1]+t*f[4])%hh); o.position.set(f[0]+Math.sin(t*.8+f[5])*.25,y,f[2]+Math.cos(t*.6+f[5])*.15); o.scale.setScalar(f[3]); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; };
  setze(0); im.frustumCulled=false; im.userData.lebendig=true; par.add(im); k.anim.push(setze); return im;
}
/* verschneite Tanne, Fuß bei y = 0 */
function schneetanne(par,x,z,h){
  const g=gruppe(par,x,0,z); walze(g,h*.06,h*.3,RINDE,0,h*.15,0);
  [[.34,.38,.38],[.27,.34,.58],[.2,.3,.76],[.12,.24,.9]].forEach((e,i)=>{ kegel(g,h*e[0],h*e[1],i%2?TANNE2:TANNE,0,h*e[2],0); kegel(g,h*e[0]*.72,h*e[1]*.45,WEISS,0,h*(e[2]+e[1]*.3),0); });
  ball(g,h*.035,WEISS,0,h*1.03,0);
  verschmelze(g); return g;
}
/* Schneemann mit Möhrennase, Schal und Mütze */
function schneemann(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  ball(g,.55,WM,0,.48,0,1,.9,1); ball(g,.4,WM,0,1.18,0,1,.92,1); ball(g,.29,WM,0,1.72,0);
  kegel(g,.05,.32,ORANGE,0,1.72,.42).rotation.x=Math.PI/2; [-1,1].forEach(v=>ball(g,.04,SCHWARZ,v*.1,1.8,.25));
  [1.0,1.2,1.4].forEach(y=>ball(g,.045,SCHWARZ,0,y,.39));
  ring(g,.27,.07,ROT,0,1.48,0).rotation.x=Math.PI/2; box(g,.14,.42,.06,ROT,.16,1.28,.27).rotation.z=.15;
  rohr(g,.2,.24,.28,BLAU,0,1.98,0,12); ball(g,.09,WEISS,0,2.16,0);
  [-1,1].forEach(v=>{ strich(g,[v*.36,1.25,0],[v*.78,1.55,.05],.03,HOLZ2); strich(g,[v*.66,1.47,.03],[v*.78,1.42,.05],.02,HOLZ2); });
  verschmelze(g); return g;
}

/* ---------- Himmel und Wolkenland ringsum ---------- */
function umgebung(k,sc){
  const kuppel=new THREE.Mesh(new THREE.SphereGeometry(92,28,18),new THREE.MeshBasicMaterial({map:himmelBild(),side:THREE.BackSide,depthWrite:false})); kuppel.frustumCulled=false; kuppel.renderOrder=-10; sc.add(kuppel);
  schein(sc,'rgba(255,250,215,.95)',34,40,-58,30);
  /* zarter Regenbogen in der Ferne */
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(76,38),new THREE.MeshBasicMaterial({map:fernBogenBild(),transparent:true,depthWrite:false})); m.position.set(-26,-1,-74); m.rotation.y=.3; m.renderOrder=-5; sc.add(m); }
  /* Wolkenboden */
  { const t=wolkenBodenBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(200/11,200/11);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshLambertMaterial({map:t,emissive:0x262c3a})); m.rotation.x=-Math.PI/2; m.position.y=-.01; m.receiveShadow=true; sc.add(m); }
  /* weiche Buckel im Raum (flach, man läuft darüber) */
  const innen=[]; for(let i=0;i<150;i++){ const x=-17.5+zufall()*35, z=-13+zufall()*26.5, r=.5+zufall()*1.1; innen.push([x,0,z,r*1.3,.07+zufall()*.09,r,[0xd4e0f6,0xf4dcea,WOLKE,0xdce8f8][i%4],zufall()*3]); }
  const im1=MB.viele(sc,GEO.sph,innen); im1.material.emissive=new THREE.Color(0x2a3040); /* leicht eingefärbt, damit die Buckel auf dem weißen Boden sichtbar sind */
  /* Wolkenwälle hinten und an den Seiten, mit Lücke für den hellen Weg hinter dem Tor */
  const wall=[];
  for(let x=-22;x<=22;x+=1.5){ if(Math.abs(x-AX)<3.3) continue; for(let r=0;r<2;r++){ const s=1.3+zufall()*1.1+r*.6; wall.push([x+zufall()*.6,.3+r*.6+zufall()*.4,-15.2-r*1.6-zufall()*.5,s,s*(.62+zufall()*.2),s*.85,(r+Math.round(x))%3?WOLKE:WOLKE2]); } }
  [-1,1].forEach(v=>{ for(let z=-16;z<=16;z+=1.5) for(let r=0;r<2;r++){ const s=1.3+zufall()*1.1+r*.6; wall.push([v*(19.7+r*1.6+zufall()*.4),.3+r*.6+zufall()*.4,z+zufall()*.6,s*.85,s*(.6+zufall()*.2),s,(r+Math.round(z))%3?WOLKE:WOLKE2]); } });
  [-1,1].forEach(v=>{ for(let z=-15;z>=-40;z-=1.4){ const s=.9+zufall()*.6; wall.push([AX+v*(2.5+zufall()*.4),.3+zufall()*.3,z,s,s*.7,s,zufall()>.5?WOLKE:WOLKE2]); } });
  const im2=MB.viele(sc,GEO.sph,wall); im2.material.emissive=new THREE.Color(0x3a4256);
  /* weites Wolkenmeer und Wolkenberge in der Ferne */
  const fern=[];
  for(let i=0;i<220;i++){ const a=zufall()*6.283, r=24+zufall()*44, x=Math.cos(a)*r, z=Math.sin(a)*r-6; if(Math.abs(x)<22 && z>-20 && z<24) continue; if(Math.abs(x-AX)<4 && z<-14 && z>-44) continue; const s=2+zufall()*3.5; fern.push([x,.2+zufall()*.6,z,s,s*.45,s,zufall()>.4?WOLKE:0xeef0fc]); }
  for(let i=0;i<22;i++){ const a=Math.PI*(1.05+zufall()*.9)+(i%5===0?Math.PI*.9:0), r=56+zufall()*16, cx=Math.cos(a)*r, cz=Math.sin(a)*r, gr=7+zufall()*6, n=5+Math.floor(zufall()*3);
    for(let j=0;j<n;j++){ const s=gr*(.55+zufall()*.5); fern.push([cx+(zufall()-.5)*gr*2.4,j*gr*.3+zufall()*gr*.5,cz+(zufall()-.5)*gr,s,s*.75,s*.8,[0xffffff,0xfbeaf2,0xe8f0fc,0xfff6e4][(i+j)%4]]); } }
  const im3=MB.viele(sc,GEO.sph,fern); im3.material=basis(0xffffff); im3.receiveShadow=false;
  /* ziehende Wolken am Himmel */
  [[-30,26,-56,1],[18,30,-62,.9],[44,24,-40,.8],[-52,28,-34,1.1],[2,34,-70,.7]].forEach((e,i)=>{ const w=gruppe(sc,e[0],e[1],e[2]); w.scale.setScalar(e[3]*2.4); w.userData.lebendig=true;
    [[0,0,0,2.4,.8],[-2,-.3,.2,1.7,.6],[2.2,-.2,-.2,1.9,.65],[.6,.5,.1,1.4,.6]].forEach(c=>ball(w,c[3],basis(0xffffff),c[0],c[1],c[2],1,c[4]/c[3],.8)); verschmelze(w);
    k.anim.push(t=>{ w.position.x=e[0]+((t*.3+i*17)%100)-50; }); });
  /* Schneefall über dem ganzen Raum */
  schneefall(k,sc,-22,22,0,11,-18,15,320);
}

/* ---------- Frau Holles Haus mit Frau Holle am Fenster ---------- */
function haus(k,sc){
  const g=gruppe(sc,HX,0,0), W=5.8, HH=3.6, ZM=-12.95, ZS=HF-.525, F1=-1.3, F2=1.3, FU=1.85, FO=3.05, PUTZ=0xfaf0dc, BALKEN=0x8a5a30;
  /* hinterer Block und Vorderwand mit zwei Fensteröffnungen */
  box(g,W,HH,2.1,PUTZ,0,HH/2,ZM);
  box(g,W,FU,1.05,PUTZ,0,FU/2,ZS); box(g,W,HH-FO,1.05,PUTZ,0,(HH+FO)/2,ZS);
  [[-W/2,F1-.65],[F1+.65,F2-.65],[F2+.65,W/2]].forEach(e=>box(g,e[1]-e[0],FO-FU,1.05,PUTZ,(e[0]+e[1])/2,(FU+FO)/2,ZS));
  /* warmes Licht hinter den Fenstern */
  [F1,F2].forEach(x=>box(g,1.3,1.2,.05,mat(0xffe2a8,{emissive:0x8a6a30}),x,(FU+FO)/2,-11.88));
  /* Fachwerk */
  [-W/2+.06,-2.0,-.6,.6,2.0,W/2-.06].forEach(x=>box(g,.14,HH,.06,BALKEN,x,HH/2,HF+.02));
  [.05,FU-.06,FO+.06,HH-.06].forEach(y=>box(g,W,.12,.06,BALKEN,0,y,HF+.02));
  [-1,1].forEach(v=>{ strich(g,[v*2.0,.1,HF+.03],[v*2.78,FU-.1,HF+.03],.05,BALKEN); strich(g,[v*.6,.1,HF+.03],[v*.05,FU-.1,HF+.03],.05,BALKEN); });
  /* Fensterbänke, offene Fensterläden, Blumenkästen */
  [F1,F2].forEach(x=>{ box(g,1.5,.1,.36,WEISS,x,FU-.02,HF+.12); [-1,1].forEach(v=>{ box(g,.6,1.22,.06,0x4a7ac8,x+v*.98,(FU+FO)/2,HF+.06); box(g,.44,.08,.07,WEISS,x+v*.98,(FU+FO)/2+.3,HF+.1); box(g,.44,.08,.07,WEISS,x+v*.98,(FU+FO)/2-.3,HF+.1); });
    if(x===F1){ box(g,1.3,.26,.26,HOLZ2,x,FU-.3,HF+.16); for(let i=0;i<5;i++) ball(g,.1,[ROSENROT,0xf07aa0,GELB][i%3],x-.5+i*.25,FU-.12,HF+.2); } });
  /* Dach mit Schnee, Giebel, Schornstein */
  for(let i=0;i<6;i++){ const u=(i+.5)/6; box(g,W,1.3/6+.02,3.15*(1-u),PUTZ,0,HH+u*1.3,-12.43); }
  [-1,1].forEach(v=>{ const d=box(g,W+.6,.2,2.3,0xc8584a,0,HH+.68,-12.43+v*.82); d.rotation.x=v*.69; const s=box(g,W+.5,.22,2.1,WEISS,0,HH+.84,-12.43+v*.76); s.rotation.x=v*.69; });
  for(let i=0;i<9;i++) ball(g,.2,WM,-W/2-.1+i*W/8,HH+.08,HF-.2,1.3,.6,1);
  box(g,.6,1.2,.6,ZIEGEL,1.6,HH+1.3,-13.3); box(g,.7,.18,.7,WEISS,1.6,HH+1.95,-13.3);
  verschmelze(g);
  k.kasten(HX,-12.45,W+.4,3.3); k.verdecker(g,HX,-12.4,3.2);
  /* Federbett hängt aus dem rechten Fenster */
  { const b=gruppe(sc,HX+F2,0,0); box(b,1.25,.18,.7,0xf4f6ff,0,FU+.12,HF+.05); box(b,1.25,.9,.14,0xf4f6ff,0,FU-.35,HF+.26); ball(b,.62,0xf4f6ff,0,FU+.08,HF+.24,1,.18,.25);
    for(let i=0;i<3;i++) for(let j=0;j<2;j++) box(b,.3,.3,.02,0x9ac0f0,-.4+i*.4,FU-.12-j*.42,HF+.34);
    box(b,.9,.28,.4,0xfde2ee,0,FU+.36,HF-.2); verschmelze(b); }
  /* Frau Holle schüttelt ein Kissen aus dem linken Fenster */
  const f=MB.person(null,sc,HX+F1,-11.4,0,{ gr:.85, farbe:0x6a7ad0, rock:true, haar:0xf0eef4, ruhig:true });
  f.g.position.y=1.05;
  { const s=gruppe(f.rumpf,0,0,0); box(s,.4,.5,.05,WEISS,0,1.15,.3); ball(s,.06,ROSENROT,0,1.32,.32); verschmelze(s);
    const knoten=gruppe(f.kopf,0,0,0); ball(knoten,.14,0xf0eef4,0,.22,-.26); verschmelze(knoten); }
  const kissen=gruppe(f.rumpf,0,0,0); box(kissen,.95,.2,.6,0xfafcff,0,0,0); [-1,1].forEach(v=>[-1,1].forEach(w=>ball(kissen,.07,GOLD,v*.47,0,w*.29))); flocke(kissen,.14,HELLBLAU,0,.11,0).rotation.x=-Math.PI/2; verschmelze(kissen);
  k.anim.push(t=>{ const sch=Math.max(0,Math.sin(t*.9)), th=-1.25+Math.sin(t*9)*.28*sch;
    f.armL.rotation.x=th; f.armR.rotation.x=th; f.armL.rotation.z=.2; f.armR.rotation.z=-.2;
    kissen.position.set(0,1.4-.6*Math.cos(th),-.6*Math.sin(th)+.35); kissen.rotation.x=Math.sin(t*9)*.25*sch;
    f.kopf.rotation.y=Math.sin(t*.5)*.3; f.kopf.rotation.x=.1; });
  /* Federn fliegen aus dem Kissen */
  { const n=18, im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xffffff),n), o=new THREE.Object3D(), X0=HX+F1, Y0=2.35, Z0=HF+.4;
    im.frustumCulled=false; im.userData.lebendig=true; sc.add(im);
    k.anim.push(t=>{ for(let i=0;i<n;i++){ const u=((t/6)+i/n)%1, s=(i%2?1:-1)*(.4+(i%5)*.25);
        o.position.set(X0+s*u*2+Math.sin(u*9+i)*.35,Math.max(.05,Y0+.5*u-2.4*u*u+Math.sin(u*14+i)*.06),Z0+u*(2.2+(i%3)*.8));
        o.rotation.set(Math.sin(t*2+i)*.8,i,Math.cos(t*1.7+i)*.8); o.scale.set(.05,.012,.12); o.updateMatrix(); im.setMatrixAt(i,o.matrix); } im.instanceMatrix.needsUpdate=true; }); }
  const lampe=new THREE.PointLight(0xffd8a0,.5,7,1.5); lampe.position.set(HX,2.4,HF+.8); sc.add(lampe);
}

/* ---------- Wolkentor: Ausgang ---------- */
function baueTuer(k,sc){
  const g=gruppe(sc,AX,0,AZ);
  /* zwei Wolkensäulen in Rosa und Flieder (heben sich vom weißen Wolkenwall ab) und ein weißer Wolkenbogen */
  const SM=new THREE.MeshLambertMaterial({ color:0xf2cce2, emissive:0x3a2636 }), SM2=new THREE.MeshLambertMaterial({ color:0xdccef4, emissive:0x2c2840 });
  [-1,1].forEach(v=>{ [[v*2.5,.6,0,1.25,.75],[v*2.6,1.6,.05,1.1,.8],[v*2.45,2.6,-.05,1.15,.8],[v*2.6,3.6,0,1.05,.85],[v*2.5,4.5,.05,1.0,.85],[v*3.2,.5,.3,.8,.7],[v*1.9,.4,.5,.6,.7]].forEach((e,i)=>ball(g,e[3],i%2?SM2:SM,e[0],e[1],e[2],1,e[4],1));
    [1.1,2.1,3.1,4.0].forEach(y=>ball(g,.1,GOLD,v*2.5-v*.15,y,1.12)); });
  for(let i=0;i<=10;i++){ const a=Math.PI*i/10; ball(g,.85+(i%2)*.2,i%3?WM:WM2,Math.cos(a)*2.5,4.6+Math.sin(a)*1.9,(i%2)*.15,1,.85,.9); }
  ball(g,.6,WM,0,6.85,.25,1.4,.7,1);
  /* Regenbogenband vorn im Bogen und ein goldener Schlussstein */
  [0xe84a3a,0xf28a2a,0xf2c84a,0x5ab84a,0x3a8ae0,0x8a5ad0].forEach((c,i)=>ring(g,2.62-i*.1,.05,c,0,4.6,1.18,Math.PI));
  ball(g,.22,GOLD,0,7.05,.85);
  verschmelze(g);
  /* Zahlenschloss an der rechten Säule */
  const zs=MB.zahlenschloss(sc,AX+2.45,2.0,AZ+1.22); zs.scale.setScalar(1.25); box(zs,1.1,.86,.1,0xfff6e0,0,0,-.12); verschmelze(zs);
  const glanz=schein(sc,'rgba(255,225,110,.45)',AX+2.45,2.0,AZ+1.5,1.5);
  /* zwei pastellblaue Torflügel mit Goldrand, oben rund; in der Mitte treffen sie sich an einer goldenen Fuge. Drehpunkt in der Säule */
  const FL=new THREE.MeshLambertMaterial({ color:0xa8c8f0, emissive:0x1a2a44 });
  const fluegel=[-1,1].map(v=>{ const f=lebt(sc,AX+v*2.5,0,AZ+.1), innen=gruppe(f,0,0,0);
    box(innen,2.3,4.6,.3,FL,-v*1.35,2.3,0);
    const rund=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,.3,16,1,false,v>0?Math.PI/2:Math.PI,Math.PI/2),FL); rund.rotation.x=Math.PI/2; rund.position.set(-v*2.5,4.6,0); innen.add(rund);
    box(innen,.1,4.6,.06,GOLD,-v*2.44,2.3,.18); box(innen,.03,4.6,.08,0x4a6aa8,-v*2.5,2.3,.19);
    box(innen,2.3,.1,.06,GOLD,-v*1.35,.08,.18); box(innen,2.3,.08,.06,GOLD,-v*1.35,2.2,.18);
    const rand=ring(innen,2.22,.05,GOLD,-v*2.5,4.6,.18,Math.PI/2); if(v<0) rand.rotation.z=Math.PI/2;
    flocke(innen,.34,WEISS,-v*1.45,3.5,.2); [[.9,1.1],[1.8,1.25],[1.35,1.55]].forEach(e=>ball(innen,.07,GOLD,-v*e[0],e[1],.2));
    bausch(innen,[[-v*.9,.3,.25,.42,.6],[-v*1.75,.25,.3,.36,.6]]);
    verschmelze(innen); return f; });
  /* heller Weg aus Licht dahinter */
  const wt=wegBild(); wt.wrapT=THREE.RepeatWrapping; wt.repeat.set(1,6);
  const wm=new THREE.MeshBasicMaterial({map:wt,transparent:true,opacity:0,depthWrite:false});
  const weg=new THREE.Mesh(new THREE.PlaneGeometry(3.4,28),wm); weg.rotation.x=-Math.PI/2; weg.position.set(AX,.06,AZ-14); sc.add(weg);
  const fern=schein(sc,'rgba(255,246,200,.95)',AX,2.6,AZ-24,9); fern.material.opacity=0;
  const funken=[]; for(let i=0;i<8;i++){ const s=schein(sc,'rgba(255,240,170,.9)',AX+(zufall()-.5)*2.4,.6+zufall()*2.4,AZ-1.5-i*2.6,.5+zufall()*.4); s.material.opacity=0; funken.push(s); }
  const licht=new THREE.PointLight(0xfff0c0,0,14,1.5); licht.position.set(AX,2.5,AZ-2); sc.add(licht);
  k.kasten(AX,-13.3,7.4,2.0);
  return ausgang(k,{ name:'Wolkentor', einfach:'Wolken-Tor', steh:[AX,-11.2], durch:[AX,-19.5],
    treffer:{x:AX,y:2.4,z:AZ+.3,b:5,h:4.8,t:1.4}, schildOben:[AX,7.6,AZ+.6], glanz:[AX,2.3,AZ+.9],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.8)), w=a*a*(3-2*a), s=1-w*.82;
      fluegel.forEach((f,i)=>{ f.scale.set(Math.max(.01,s-w*.18),1-w*.5,1); f.position.z=AZ+.1-w*.3; f.visible=w<.97; });
      wm.opacity=Math.min(1,auf*1.4); weg.visible=auf>.01; fern.material.opacity=Math.min(1,auf*1.2); fern.visible=auf>.01;
      funken.forEach((sp,i)=>{ sp.material.opacity=Math.min(1,auf*1.5)*(.6+Math.sin((t||0)*3+i)*.4); sp.visible=auf>.01; sp.position.y=.8+((((t||0)*.4+i*.37)%1)*2.6); });
      licht.intensity=1.3*auf; glanz.visible=auf<.05; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  MB.freiluft(k,{ boden:false, himmelLicht:0xf4f8ff, grund:0xc8d4ec, staerke:.86, sonne:0xfff4e0, sonneStaerke:.5 });
  umgebung(k,sc);
  haus(k,sc);
  const tuer=baueTuer(k,sc);

  /* ---------- Deko mit Hindernissen ---------- */
  const deko=gruppe(sc,0,0,0);
  /* Bank am Haus */
  { const b=gruppe(deko,-3.6,0,-12.7); [-.7,.7].forEach(x=>box(b,.12,.45,.5,HOLZ2,x,.22,0)); box(b,1.7,.1,.55,HOLZ,0,.48,0); box(b,1.7,.45,.08,HOLZ,0,.82,-.25); box(b,1.5,.12,.45,0x8ab4ec,0,.58,0); box(b,1.5,.4,.07,0xf4b8d2,0,.84,-.2); }
  k.kasten(-3.6,-12.7,1.9,.7);
  /* Holzstapel neben dem Brotofen */
  { const s=gruppe(deko,17.3,0,-8.6); for(let r=0;r<3;r++) for(let i=0;i<4-r;i++){ const w=walze(s,.17,.7,HOLZ2,0,.17+r*.3,-.5+i*.34+r*.17); w.rotation.x=Math.PI/2; walze(s,.12,.71,HELLHOLZ,0,.17+r*.3,-.5+i*.34+r*.17).rotation.x=Math.PI/2; } box(s,.8,.12,1.6,WEISS,0,1.06,0); }
  k.kasten(17.3,-8.6,.8,1.7);
  /* Schneemann rechts zwischen Tanne und Wolkenhügel, schaut in den Raum */
  schneemann(deko,16.4,1.2,-1.0); k.kreis(16.4,1.2,.65);
  /* kleine Wolkenhügel am Rand */
  [[16.9,4.0,1.0],[-16.9,-1.4,1.0],[6.2,12.9,.9],[-1.8,13.0,.8]].forEach(e=>{ bausch(deko,[[0+e[0],.3,e[1],e[2],.6],[e[0]+e[2]*.7,.2,e[1]+e[2]*.3,e[2]*.7,.6],[e[0]-e[2]*.6,.2,e[1]-e[2]*.2,e[2]*.65,.6]]); k.kreis(e[0],e[1],e[2]+.1); });
  /* Schneeglöckchen-Tupfer und Fallobst unter dem Apfelbaum */
  { const L=[]; for(let i=0;i<70;i++){ const x=-17.5+zufall()*35, z=-13+zufall()*26.5; if(Math.abs(z+12.4)<2&&Math.abs(x-HX)<3.5) continue; L.push([x,.12,z,.06,.05,.06,[WEISS,0xbcd8f4,0xf6c8dc][i%3]]); } MB.viele(sc,GEO.sph,L); }
  verschmelze(deko);
  /* ---------- farbige Deko auf den freien Flächen: alles als Instanzen (3 Zeichenaufrufe) ---------- */
  { const K=[], KE=[], GL=[];   /* K Kugeln, KE Kegel, GL Glitzersternchen */
    /* kleine Pastellwölkchen in Rosa, Hellblau und Flieder */
    [[-12.8,-2.4,0xf8d0e4],[-14.0,8.8,0xc8defa],[7.0,5.5,0xc8defa],[-7.4,9.0,0xe2d4f8],[3.0,11.6,0xf8d0e4],[11.0,9.8,0xf8d0e4],[-10.0,-7.0,0xe2d4f8],[12.6,-1.0,0xcce6fa]].forEach(e=>{
      K.push([e[0],.32,e[1],.62,.42,.55,e[2]],[e[0]+.5,.24,e[1]+.2,.42,.32,.4,e[2]],[e[0]-.45,.22,e[1]+.15,.4,.3,.38,e[2]],[e[0]+.1,.52,e[1]-.05,.34,.28,.32,0xffffff]);
      k.kreis(e[0],e[1],.8); });
    /* kleine Schneehaufen mit funkelnden Glitzersternchen */
    [[-0.2,4.6],[8.6,8.2],[-11.8,7.6],[-9.5,-3.0],[16.0,9.0],[-4.6,11.2],[7.6,11.4]].forEach((e,i)=>{ K.push([e[0],.05,e[1],.6,.34,.55,0xf0f6ff],[e[0]+.42,.03,e[1]+.25,.38,.22,.36,0xe6eefc]);
      for(let j=0;j<5;j++){ const a=j*1.26+i; GL.push([e[0]+Math.cos(a)*.34,.4+(j%2)*.06,e[1]+Math.sin(a)*.3]); }
      k.kreis(e[0]+.15,e[1]+.1,.65); });
    /* Eiszapfen-Büsche aus hellblauen Eiskristallen */
    [[-16.0,3.0],[16.2,-4.6],[2.5,12.2],[-13.0,-6.0],[7.6,-1.2]].forEach((e,i)=>{ for(let j=0;j<8;j++){ const a=j*.785+i, d=j?.18+(j%3)*.1:0, h=j?.45+((j*7+i)%4)*.12:.95, r=.07+(j%2)*.03;
        KE.push([e[0]+Math.cos(a)*d,h/2,e[1]+Math.sin(a)*d,r,h,r,[0xa8daf6,0xd6f0ff,0x88c4ee][j%3]]); }
      K.push([e[0],.06,e[1],.45,.14,.45,0xeef6ff]); GL.push([e[0],1.02,e[1]]); k.kreis(e[0],e[1],.5); });
    /* Schneeglöckchen und bunte Krokusse in kleinen Gruppen */
    [[-15.2,0.2],[-3.0,6.2],[-5.2,8.2],[9.0,12.0],[-9.6,12.2],[12.2,3.2],[-1.6,-6.6],[7.8,-8.6],[-12.2,-11.6],[0.6,1.6],[-15.5,11.0],[15.6,6.8]].forEach((c,i)=>{
      for(let j=0;j<6;j++){ const a=j*1.05+i*.7, d=.15+(j%3)*.18, x=c[0]+Math.cos(a)*d, z=c[1]+Math.sin(a)*d, h=.22+(j%2)*.08;
        KE.push([x,h/2,z,.02,h,.02,0x5aa84a],[x+.05,.08,z,.03,.16,.012,0x6ab85a,0,0,.3]); K.push([x,h+.03,z,.055,.075,.055,[WEISS,0xc8a8f0,0xf6a8c8,0xf6d860,WEISS,0x9ac8f4][(i+j)%6]]); } });
    /* Fußspuren im Schnee: vom Haus quer durchs Wolkenland nach vorn */
    for(let i=0;i<34;i++){ const u=i/33, x=-4.6+u*6.8+Math.sin(u*6.28)*1.6, z=-10+u*22, dx=6.8+Math.cos(u*6.28)*10.05, dz=22, l=Math.hypot(dx,dz), s=i%2?1:-1;
      K.push([x+dz/l*.13*s,.015,z-dx/l*.13*s,.08,.012,.13,0xb4c4e6,Math.atan2(dx,dz)]); }
    /* ein paar Äpfel sind vom Baum gefallen */
    K.push([-4.9,.13,1.9,.14,.13,.14,APFEL],[-7.9,.13,2.3,.14,.13,.14,APFEL2]);
    const imK=MB.viele(sc,GEO.sph,K); imK.material.emissive=new THREE.Color(0x1e2230);
    MB.viele(sc,GEO.cone,KE);
    const gl=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),basis(0xfff2a8),GL.length), o=new THREE.Object3D(); gl.frustumCulled=false; gl.userData.lebendig=true; sc.add(gl);
    k.anim.push(t=>{ GL.forEach((p,i)=>{ const s=.03+.045*Math.max(0,Math.sin(t*2.2+i*1.7)); o.position.set(p[0],p[1],p[2]); o.rotation.set(0,t+i,0); o.scale.set(s,s*1.7,s); o.updateMatrix(); gl.setMatrixAt(i,o.matrix); }); gl.instanceMatrix.needsUpdate=true; }); }
  /* verschneite Tannen am Rand */
  [[-17.1,-5.2,4.2],[-17.2,8.2,4.6],[17.2,-1.8,4.0],[17.2,10.6,4.8],[-17.2,-12.7,3.4],[-16.8,12.8,3.8],[14.8,12.9,3.2]].forEach(e=>{ const t=schneetanne(sc,e[0],e[1],e[2]); k.kreis(e[0],e[1],.75); k.verdecker(t,e[0],e[1],1.4); });

  /* ---------- Leben ---------- */
  /* ein Vogel kreist über dem Wolkenland */
  { const v=MB.vogel(sc,0,0,0,0,0x5a8ad8,0xf4ead8); v.fluegel.forEach(f=>f.userData.lebendig=true); verschmelze(v.g); v.g.scale.setScalar(1.6);
    k.anim.push(t=>{ const a=t*.32, x=Math.cos(a)*8.5, z=-3+Math.sin(a)*5.5; v.g.position.set(x,6.6+Math.sin(t*.9)*.5,z); v.g.rotation.y=Math.atan2(-Math.cos(a)*5.5,-Math.sin(a)*8.5);
      const fl=Math.sin(t*13); v.fluegel[0].rotation.x=-fl*.7; v.fluegel[1].rotation.x=fl*.7; }); }

  return { tuer, start:[1.0,8.4] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.5,-7.0],[-11.0,-8.6],[-7.5,-8.8],[-2.5,-8.4],[1.8,-8.2],[7.0,-9.0],[12.8,-10.6],
  [-15.6,-3.0],[-8.6,-4.4],[0.2,-5.2],[6.6,-6.8],[13.0,-3.8],
  [-14.6,5.6],[-10.2,5.0],[-2.2,4.0],[6.0,2.8],[10.8,1.0],
  [-11.5,11.6],[-2.6,10.8],[10.0,11.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-14.5, z:-10.6, steh:[-14.5,-8.6], kasten:[3.7,.7], treffer:[3.6,2.9,.7], baue(g,k){ /* 1 Schneeflocken-Kette zwischen zwei verschneiten Pfosten */
      [-1.65,1.65].forEach(x=>{ walze(g,.11,2.7,HOLZ,x,1.35,0); ball(g,.2,WM,x,2.78,0,1.1,.7,1.1); bausch(g,[[x,.2,0,.45,.5],[x+.3,.15,.2,.3,.5]]); });
      for(let i=0;i<=20;i++){ const x=-1.6+i*.16, y=2.5-.55*(1-Math.pow(x/1.6,2)); ball(g,.055,GOLD,x,y,0); }
      [[-1.0,.32,0x3a8ae0],[-.5,.62,LILA],[0,.42,TUERKIS],[.5,.68,0xf07aa8],[1.0,.36,0x6aa8e0]].forEach((e,i)=>{ const y=2.5-.55*(1-Math.pow(e[0]/1.6,2));
        const p=lebt(g,e[0],y,0); strich(p,[0,0,0],[0,-e[1],0],.012,0xc8d8ec); flocke(p,.2,e[2],0,-e[1]-.2,0); verschmelze(p);
        k.anim.push(t=>{ p.rotation.z=Math.sin(t*1.4+i*1.3)*.12; p.rotation.y=Math.sin(t*.9+i)*.5; }); }); } },
  { x:-0.6, z:-11.6, steh:[-0.6,-9.7], kasten:[2.6,.7], treffer:[2.5,3.2,.6], baue(g){ /* 2 Regenbogen-Schild auf einem Holzpfosten */
      walze(g,.12,2.0,HOLZ2,0,1.0,-.1); bausch(g,[[0,.2,0,.55,.5],[.4,.15,.25,.35,.5],[-.4,.15,.2,.3,.5]]);
      box(g,2.4,1.75,.14,GOLD,0,2.55,0); box(g,2.24,1.6,.16,0xfffaf0,0,2.55,0); flaeche(g,regenbogenBild(),2.16,1.44,0,2.55,.09);
      bausch(g,[[-.9,3.48,0,.3,.55],[-.4,3.52,0,.34,.55],[.2,3.5,0,.32,.55],[.8,3.47,0,.3,.55]]); } },
  { x:-6.2, z:0.6, steh:[-6.2,2.7], r:.7, treffer:[3.0,5.2,3.0], baue(g,k){ /* 3 Apfelbaum mit roten Äpfeln, leicht verschneit */
      rohr(g,.22,.34,2.8,RINDE,0,1.4,0,10); [-1,1].forEach(s=>strich(g,[0,2.0,0],[s*.9,2.9,s*.2],.11,RINDE)); strich(g,[0,2.2,0],[.2,3.1,-.7],.1,RINDE);
      bausch(g,[[0,.15,0,.7,.4],[.6,.1,.3,.45,.4]]);
      const KR=[[0,3.7,0,1.55],[-1.1,3.2,.3,1.1],[.95,3.25,-.35,1.05],[.2,3.1,1.0,1.05],[-.2,4.45,-.2,1.05],[.4,3.3,-1.0,1.0]];
      KR.forEach((e,i)=>ball(g,e[3],[LAUB,LAUB2,LAUB3][i%3],e[0],e[1],e[2],1,.85,1));
      [[0,4.95,-.1,.8],[-1.0,3.95,.3,.6],[1.1,4.0,-.2,.6]].forEach(e=>ball(g,e[3],WEISS,e[0],e[1],e[2],1,.28,1));
      for(let i=0;i<26;i++){ const a=i*2.4, h=-.6+(i%7)*.2, c=KR[i%KR.length], rr=c[3]*.97, ry=Math.sqrt(Math.max(0,1-h*h));
        ball(g,.15,i%4?APFEL:APFEL2,c[0]+Math.cos(a)*rr*ry,c[1]+h*rr*.85,c[2]+Math.sin(a)*rr*ry); }
      [[.8,.12,.9],[-.7,.12,1.1],[1.1,.12,-.6]].forEach(e=>ball(g,.15,APFEL,e[0],e[1],e[2]));
      verschmelze(g); k.verdecker(g,-6.2,0.6,2.4); } },
  { x:-4.2, z:-4.0, steh:[-4.2,-1.7], r:1.55, treffer:[3.2,3.6,3.2], baue(g,k){ /* 4 Wolkenbrunnen mit Dach, Kurbel und Eimer */
      rohr(g,1.35,1.4,.9,STEINL,0,.45,0,20,true); ring(g,1.38,.1,STEINL2,0,.92,0).rotation.x=Math.PI/2; /* offener Rand */
      for(let i=0;i<10;i++){ const a=i*.628; box(g,.5,.22,.08,STEINL2,Math.cos(a)*1.4,.3+(i%2)*.3,Math.sin(a)*1.4).rotation.y=-a+Math.PI/2; }
      rohr(g,1.32,1.32,.06,mat(0x3a90e8,{emissive:0x1a4a90}),0,.79,0,20); /* Wasser knapp unter dem Rand */
      [[-.4,.3],[.5,-.2],[.1,.6]].forEach(e=>ball(g,.12,mat(0xd8f0ff,{emissive:0x5a8ab8}),e[0],.82,e[1],1.6,.15,.7));
      bausch(g,[[1.3,.25,.6,.55,.6],[-1.3,.25,.5,.5,.6],[.2,.25,1.35,.5,.6],[-.6,.25,-1.3,.5,.6],[1.0,.25,-1.0,.45,.6]]);
      [-1.25,1.25].forEach(x=>{ box(g,.18,2.6,.18,HOLZ,x,2.1,0); });
      const dach=rohr(g,0,1.9,1.1,0xf07aa0,0,3.75,0,4); dach.rotation.y=Math.PI/4; rohr(g,.02,.8,.5,WEISS,0,4.15,0,4).rotation.y=Math.PI/4; ball(g,.14,GOLD,0,4.35,0);
      const w=walze(g,.12,2.3,HOLZ2,0,2.75,0); w.rotation.z=Math.PI/2; strich(g,[1.3,2.75,0],[1.5,2.75,0],.04,DUNKEL); strich(g,[1.5,2.75,0],[1.5,2.45,0],.04,DUNKEL); walze(g,.06,.2,HOLZ3,1.5,2.35,0);
      strich(g,[0,2.65,0],[0,1.55,0],.025,0xd8c090); rohr(g,.2,.16,.3,HOLZ,0,1.4,0,10); ring(g,.18,.02,DUNKEL,0,1.5,0,Math.PI);
      verschmelze(g); k.verdecker(g,-4.2,-4.0,1.8);
      const r=new THREE.Mesh(new THREE.TorusGeometry(1,.025,6,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false})); r.rotation.x=Math.PI/2; r.position.y=.835; g.add(r);
      k.anim.push(t=>{ const u=(t*.35)%1; r.scale.setScalar(.15+u*1.1); r.material.opacity=.75*(1-u); }); } },
  { x:3.6, z:-3.0, steh:[3.6,-.9], kasten:[3.5,2.3], treffer:[3.4,2.0,2.2], baue(g){ /* 5 Bettenstapel: Holzgestell mit drei dicken Federbetten und einem Kissen */
      [-1,1].forEach(v=>[-1,1].forEach(w=>{ walze(g,.09,.55,HELLHOLZ,v*1.5,.27,w*.9); ball(g,.12,HELLHOLZ,v*1.5,.6,w*.9); }));
      box(g,3.1,.14,1.9,HELLHOLZ,0,.3,0);
      [[.52,0xffffff,0x3a8ae0,3.0,1.85],[.92,0xfde2ee,ROSENROT,2.85,1.78],[1.3,0xeef0ff,LILA,2.7,1.7]].forEach((e,i)=>{ const y=e[0], w=e[3], d=e[4];
        box(g,w-.36,.38,d,e[1],(i-1)*.06,y,0); [-1,1].forEach(v=>{ const r=walze(g,.19,d,e[1],(i-1)*.06+v*(w/2-.18),y,0); r.rotation.x=Math.PI/2; });
        [-1,-.33,.33,1].forEach(x=>ball(g,.045,e[2],(i-1)*.06+x*(w/2-.5),y,d/2+.005)); box(g,w-.2,.05,.03,e[2],(i-1)*.06,y-.05,d/2); });
      box(g,1.2,.24,.7,WEISS,-.5,1.6,0); [-1,1].forEach(v=>ball(g,.12,WEISS,-.5+v*.6,1.6,0,1,1,2.8)); flocke(g,.18,HELLBLAU,-.5,1.73,0).rotation.x=-Math.PI/2;
      const zipfel=box(g,.9,.5,.06,0xfde2ee,.55,.82,.93); zipfel.rotation.x=.12; } },
  { x:4.3, z:-11.6, steh:[4.3,-9.7], kasten:[3.6,.7], treffer:[3.4,3.3,.6], baue(g){ /* 6 Jahreszeiten-Tafel mit Dächlein */
      [-1.55,1.55].forEach(x=>{ box(g,.16,3.2,.16,HOLZ2,x,1.6,-.06); bausch(g,[[x,.18,0,.42,.5]]); });
      box(g,3.3,2.3,.12,HOLZ,0,2.0,0); flaeche(g,jahresBild(),3.04,2.08,0,2.0,.07);
      [-1,1].forEach(v=>{ const d=box(g,1.9,.08,.7,0xc8584a,v*.8,3.4,0); d.rotation.z=-v*.32; const s=box(g,1.85,.1,.62,WEISS,v*.8,3.47,0); s.rotation.z=-v*.32; });
      box(g,3.3,.1,.26,HOLZ3,0,.85,.06); } },
  { x:9.5, z:-5.2, steh:[9.5,-3.3], kasten:[2.8,1.9], treffer:[2.6,1.4,1.8], baue(g){ /* 7 Schneeflocken-Kissen auf einem Wolkenpolster */
      bausch(g,[[0,.25,0,1.2,.35],[-.9,.2,.3,.7,.4],[.9,.2,-.2,.75,.4],[.2,.2,.65,.6,.4]],WM2);
      const k2=gruppe(g,0,0,0); k2.rotation.y=-.15;
      box(k2,2.0,.42,1.3,0xb8d8f8,0,.75,0); [-1,1].forEach(v=>{ const r=walze(k2,.21,1.3,0xb8d8f8,v*1.0,.75,0); r.rotation.x=Math.PI/2; [-1,1].forEach(w=>ball(k2,.09,GOLD,v*1.18,.75,w*.62)); });
      box(k2,2.0,.03,.03,WEISS,0,.96,.62); box(k2,2.0,.03,.03,WEISS,0,.96,-.62);
      [[-.62,WEISS],[0,LILA],[.62,0x2a5ac0]].forEach(e=>flocke(k2,.2,e[1],e[0],.98,0).rotation.x=-Math.PI/2); } },
  { x:13.8, z:5.2, steh:[13.8,7.2], r:.8, treffer:[1.7,1.6,1.7], baue(g){ /* 8 Apfelkorb mit Henkel */
      rohr(g,.72,.52,.62,0xb07a3a,0,.31,0,16); [.15,.32,.5].forEach(y=>rohr(g,.56+y*.33,.56+y*.33,.05,0x8a5a22,0,y,0,16)); rohr(g,.76,.76,.07,0x8a5a22,0,.62,0,16);
      for(let i=0;i<11;i++){ const a=i*1.9, rr=i<6?.42:.18; ball(g,.17,i%3?APFEL:APFEL2,Math.cos(a)*rr,.7+(i<6?0:.12),Math.sin(a)*rr); }
      ball(g,.035,0x3a8a2a,.1,.98,0); const h=ring(g,.7,.04,0x8a5a22,0,.62,0,Math.PI); h.rotation.y=Math.PI/2;
      ball(g,.17,APFEL,.95,.17,.4); } },
  { x:15.3, z:-8.6, steh:[15.3,-6.4], kasten:[2.9,3.0], treffer:[2.8,2.4,2.4], baue(g,k){ /* 9 Brotofen: gemauerter Backofen mit Broten, warmes Glühen, keine Flammen */
      MB.mauer(g,MB.ziegelBild([200,118,84],'#efe2cc'),2.7,1.0,2.3,0,.5,0);
      box(g,2.85,.12,2.45,0xe8dcc8,0,1.06,0);
      ball(g,1.08,LEHM,0,1.1,-.05,1.1,.95,1); bausch(g,[[0,2.05,-.1,.55,.45],[.45,1.9,.15,.4,.45]],WM);
      for(let i=0;i<9;i++){ const a=Math.PI*i/8; ball(g,.09,ZIEGEL,Math.cos(a)*.62,1.12+Math.sin(a)*.62,1.0,1,1,.6); }
      box(g,1.1,.55,.1,0x3a1a10,0,1.36,.98); ball(g,.55,0x3a1a10,0,1.5,.97,1,.45,.15);
      box(g,.9,.36,.06,mat(0xffa040,{emissive:0xe0601a}),0,1.3,1.04);
      [-.25,.18].forEach((x,i)=>ball(g,.2,0xc8843a,x,1.3,1.02,1.3,.55,.8));
      walze(g,.2,.7,ZIEGEL,.55,2.25,-.6); walze(g,.24,.08,0x8a3a2a,.55,2.62,-.6); ball(g,.22,WM,.55,2.7,-.6,1,.5,1);
      box(g,1.5,.08,.5,HOLZ,0,.95,1.38); [-.55,0,.55].forEach((x,i)=>{ ball(g,.22,i===1?0xb87030:0xd09a50,x,1.1,1.38,1.4,.65,.9); [-.1,.1].forEach(v=>box(g,.03,.02,.3,0xf0d8a0,x+v,1.22,1.38).rotation.y=.5); });
      [-.6,.6].forEach(x=>box(g,.1,.9,.1,HOLZ2,x,.45,1.55));
      strich(g,[1.45,.05,.9],[1.55,1.6,.95],.04,HELLHOLZ); box(g,.36,.04,.5,HELLHOLZ,1.44,.18,.9).rotation.z=1.48;
      const s=schein(g,'rgba(255,170,80,.75)',0,1.35,1.3,1.4); s.userData.lebendig=true;
      flacker(k,15.3,1.4,-7.0,0xffa050,.7,6); } },
  { x:5.0, z:7.5, steh:[5.0,9.4], kasten:[3.9,1.1], treffer:[3.7,4.1,1.2], baue(g,k){ /* 10 Wolkenschaukel an einem Wolkenbogen (rechts vorn, auf 0,8 verkleinert, damit sie im Startbild ganz zu sehen ist) */
      const s=gruppe(g,0,0,0); s.scale.setScalar(.8);
      const SR=new THREE.MeshLambertMaterial({ color:0xf6d4e6, emissive:0x3a2834 }), SB=new THREE.MeshLambertMaterial({ color:0xd4e4fa, emissive:0x26304a });
      [-1,1].forEach(v=>bausch(s,[[v*1.9,.55,0,.85,.75],[v*1.95,1.4,0,.75,.8],[v*1.9,2.2,.05,.72,.8],[v*1.95,3.0,0,.7,.85],[v*1.85,3.7,0,.68,.85]],SB));
      [-1,1].forEach(z=>{ const b=ring(s,1.9,.06,GOLD,0,3.7,z*.68,Math.PI); b.scale.y=1.3/1.9; }); strich(s,[-1.45,4.4,0],[1.45,4.4,0],.06,GOLD); /* Goldband folgt dem flachen Wolkenbogen, Stange für die Seile */
      for(let i=0;i<=9;i++){ const a=Math.PI*i/9; ball(s,.62+(i%2)*.12,i%3?SR:WM2,Math.cos(a)*1.9,3.7+Math.sin(a)*1.3,0,1,.85,.9); }
      verschmelze(g); k.verdecker(g,5.0,7.5,2.1);
      const p=lebt(s,0,4.4,0), sitz=gruppe(p,0,0,0);
      [-.6,.6].forEach(x=>strich(sitz,[x,0,0],[x,-3.65,0],.025,GOLD)); box(sitz,1.5,.1,.55,HELLHOLZ,0,-3.7,0); box(sitz,1.3,.12,.45,0xf6a8c4,0,-3.6,0); [-.6,.6].forEach(x=>ball(sitz,.06,GOLD,x,-3.66,0));
      verschmelze(sitz);
      k.anim.push(t=>{ p.rotation.x=Math.sin(t*1.5)*.28; }); } }
];

return { titel:'Im Wolkenland von Frau Holle', breite:B, tiefe:T, himmel:0xcfe6fa, baue, gegenstaende, verstecke };
})();

/* Raum 2: Das hohe Turmzimmer. Rundes Turmzimmer aus hellem Stein mit Holzbalken (Pfosten, Querbalken, Rosengirlanden oben),
   ein runder Holzboden in Ringen, Teppiche, große Bogenfenster mit Blick auf Wälder und Hügel. Vorn rechts die Öffnung der Wendeltreppe
   im Boden, rundum mit einem Geländer abgesperrt (dort ist man hochgekommen). Rapunzel steht am linken Fenster, Dornröschen schläft im Himmelbett rechts.
   Leben: Taube auf dem Fensterbrett, Pendel und Zeiger der Turmuhr, eine Maus, das Spinnrad dreht sich, ein Schmetterling am Rosenstock,
   der Wollzopf schwingt leicht, Rapunzel schaut umher, Dornröschen atmet.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Fernrohr am Fenster) und 10 (Rosenstock) sind neu.
   Ausgang: das große Turmfenster in der Rückwand bei x = -8 mit lila Fensterläden; beim Öffnen klappen die Läden nach draußen auf,
   dahinter liegt eine Holzbrücke über dem Tal zu einem grünen Felsen, darüber Himmel. Das Zahlenschloss hängt rechts daneben. */
RAEUME3D.maerchenbuch[1] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, RINDE, STEIN, STEIN2, ROT, GELB, GOLD, WEISS, CREME, SCHWARZ, METALL, METALL2, DUNKEL,
  HAUT, HAUT2, ROSA, LILA, MESSING, PERGAMENT, TINTE, ROSENROT, ELFENBEIN, TERRAKOTTA, BLAU, HELLBLAU } = MB;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-8, OB=3.4, OH=4.0;               /* Turmfenster: Mitte, Breite und Höhe der Öffnung */
const SX=-4.3;                             /* Zahlenschloss rechts neben dem Fenster */
const TRX=4.5, TRZ=9.5;                    /* Wendeltreppe im Boden */
const HSTEIN=0xe8e0d4, HSTEIN2=0xc8bcaa, LADEN=0x9a82d0, LADEN2=0x6a52a0, VEILCHEN=0x8a6ad8, VEILCHEN2=0x6a4ab0, ZOPF=0xf2c84a, ZOPF2=0xd8a428, TUERKIS=0x3ab0b0, BLATT=0x3f8a3a;

const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const leuchte=c=>mat(c||0xfff0c0,{emissive:0xd8b060});
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* Bildfläche mit Licht (Blick nach +z); durch = Lücken durchsichtig */
const flaeche=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(durch?{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide}:{map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
/* leuchtende Bildfläche ohne Schatten (Fensterblick, Himmel) */
const schirm=(par,tex,w,h,x,y,z,durch)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial(durch?{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide}:{map:tex})); m.position.set(x,y,z); par.add(m); return m; };
/* runde Bildscheibe flach auf dem Boden */
const scheibe=(par,tex,r,x,y,z)=>{ const m=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshLambertMaterial({map:tex})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const rund=(g,x,y,r)=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };

/* ---------- Bilder ---------- */
/* heller Turmstein, kachelbar */
function turmsteinBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#a89c98'; g.fillRect(0,0,512,512);
    const h=512/7;
    for(let r=0;r<7;r++) for(let s=-1;s<5;s++){ const x=s*128+(r%2)*64, v=((r*19+((s+5)%4)*23)%26)-12;
      const mal=xx=>{ g.fillStyle='rgb('+(230+v)+','+(222+v)+','+(214+v)+')'; g.fillRect(xx+3,r*h+3,122,h-6);
        g.fillStyle='rgba(255,252,245,.22)'; g.fillRect(xx+5,r*h+5,118,5); g.fillStyle='rgba(110,90,110,.09)'; g.fillRect(xx+5,r*h+h-11,118,5); };
      mal(x); if(x<0) mal(x+512); if(x+128>512) mal(x-512); } });
}
/* runder Holzboden: Bretter in Ringen, Rosette in der Mitte, dunkler Rand */
function holzrundBild(){
  return bild(1024,1024,(g)=>{ const c=512; g.fillStyle='#3a2210'; g.fillRect(0,0,1024,1024);
    const ringe=[96,180,262,342,420,476];
    for(let i=0;i<ringe.length-1;i++){ const r1=ringe[i], r2=ringe[i+1], n=Math.round(Math.PI*(r1+r2)/80);
      for(let s=0;s<n;s++){ const a1=s/n*6.2832+i*.21, a2=a1+6.2832/n-.012, v=Math.floor(zufall()*30)-15;
        g.fillStyle='rgb('+(176+v)+','+(124+v)+','+(74+v)+')'; g.beginPath(); g.arc(c,c,r2-3,a1,a2); g.arc(c,c,r1+3,a2,a1,true); g.closePath(); g.fill();
        g.strokeStyle='rgba(60,30,10,.18)'; g.lineWidth=2; g.beginPath(); g.arc(c,c,(r1+r2)/2+(s%3-1)*12,a1+.02,a2-.04); g.stroke(); } }
    g.fillStyle='#d8aa70'; rund(g,c,c,92); g.fillStyle='#7a4a24';
    for(let i=0;i<8;i++){ g.save(); g.translate(c,c); g.rotate(i*Math.PI/4); g.beginPath(); g.ellipse(0,-48,18,38,0,0,7); g.fill(); g.restore(); }
    g.fillStyle='#e8c890'; rund(g,c,c,20);
    g.fillStyle='#6a3a1a'; g.beginPath(); g.arc(c,c,512,0,7); g.arc(c,c,478,7,0,true); g.fill();
    g.strokeStyle='#e8c890'; g.lineWidth=5; g.beginPath(); g.arc(c,c,495,0,7); g.stroke(); });
}
/* runder Teppich: Rosenrand, lila Feld, Blumenkranz */
function teppichRundBild(){
  return bild(512,512,(g)=>{ const c=256; g.fillStyle='#c84a7a'; rund(g,c,c,256); g.fillStyle='#fbe0ea'; rund(g,c,c,232); g.fillStyle='#a88ad8'; rund(g,c,c,218);
    g.fillStyle='#8a6ac8'; rund(g,c,c,150); g.fillStyle='#fbe0ea'; rund(g,c,c,70);
    for(let i=0;i<16;i++){ const a=i*Math.PI/8, x=c+Math.cos(a)*184, y=c+Math.sin(a)*184; g.fillStyle=i%2?'#f6f0ff':'#f2c84a'; for(let k=0;k<5;k++) rund(g,x+Math.cos(k*1.256)*10,y+Math.sin(k*1.256)*10,8); g.fillStyle='#c84a7a'; rund(g,x,y,6); }
    for(let i=0;i<8;i++){ const a=i*Math.PI/4+.39; g.fillStyle='#5a9a48'; g.beginPath(); g.ellipse(c+Math.cos(a)*110,c+Math.sin(a)*110,22,9,a,0,7); g.fill(); }
    g.fillStyle='#d8345a'; rund(g,c,c,44); g.fillStyle='#f07a9a'; rund(g,c,c,28); g.fillStyle='#d8345a'; rund(g,c,c,12); });
}
/* kleiner runder Teppich unter dem Teetisch: türkis mit cremefarbenem Rand und Blättern */
function kleinTeppichBild(){
  return bild(256,256,(g)=>{ const c=128; g.fillStyle='#2a8a8a'; rund(g,c,c,128); g.fillStyle='#f6ecd8'; rund(g,c,c,116); g.fillStyle='#3ab0b0'; rund(g,c,c,104);
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; g.fillStyle=i%2?'#f6ecd8':'#f2c84a'; rund(g,c+Math.cos(a)*86,c+Math.sin(a)*86,9); }
    for(let i=0;i<6;i++){ const a=i*Math.PI/3+.5; g.fillStyle='#2a7a6a'; g.beginPath(); g.ellipse(c+Math.cos(a)*52,c+Math.sin(a)*52,18,7,a,0,7); g.fill(); }
    g.fillStyle='#f6ecd8'; rund(g,c,c,24); });
}
/* Läufer vor dem Turmfenster */
function laeuferBild(){
  return bild(256,512,(g)=>{ g.fillStyle='#c84a7a'; g.fillRect(0,0,256,512); g.fillStyle='#fbe0ea'; g.fillRect(12,12,232,488); g.fillStyle='#8a6ac8'; g.fillRect(22,22,212,468);
    for(let y=56;y<480;y+=56){ g.fillStyle='#f2c84a'; g.beginPath(); g.moveTo(128,y-22); g.lineTo(152,y); g.lineTo(128,y+22); g.lineTo(104,y); g.fill(); g.fillStyle='#fbe0ea'; rund(g,60,y,8); rund(g,196,y,8); } });
}
/* Wendeltreppe von oben: Stufen drehen sich in die Tiefe und werden dunkler */
function treppeBild(){
  return bild(256,256,(g)=>{ const c=128; g.fillStyle='#1a1418'; rund(g,c,c,128);
    for(let i=0;i<15;i++){ const a1=-1.2+i*.44, a2=a1+.42, l=Math.max(18,206-i*13); g.fillStyle='rgb('+l+','+Math.round(l*.94)+','+Math.round(l*.9)+')';
      g.beginPath(); g.arc(c,c,108,a1,a2); g.arc(c,c,22,a2,a1,true); g.closePath(); g.fill();
      g.strokeStyle='rgba(0,0,0,.55)'; g.lineWidth=3; g.beginPath(); g.moveTo(c+Math.cos(a2)*22,c+Math.sin(a2)*22); g.lineTo(c+Math.cos(a2)*108,c+Math.sin(a2)*108); g.stroke(); }
    g.fillStyle='#d4c8b4'; g.beginPath(); g.arc(c,c,128,0,7); g.arc(c,c,110,7,0,true); g.fill(); g.strokeStyle='rgba(90,70,60,.4)'; g.lineWidth=2; for(let i=0;i<18;i++){ const a=i*.349; g.beginPath(); g.moveTo(c+Math.cos(a)*110,c+Math.sin(a)*110); g.lineTo(c+Math.cos(a)*128,c+Math.sin(a)*128); g.stroke(); }
    g.fillStyle='#8a7e70'; rund(g,c,c,22); g.fillStyle='#b8ac9c'; rund(g,c,c,14); });
}
/* Blick aus dem Bogenfenster: Himmel, Wolken, Hügel, Wälder, ein Fluss (Bogen ausgeschnitten) */
function blickBild(){
  return bild(256,384,(g)=>{
    const v=g.createLinearGradient(0,0,0,220); v.addColorStop(0,'#5a9ee8'); v.addColorStop(1,'#dcf0fc'); g.fillStyle=v; g.fillRect(0,0,256,384);
    g.fillStyle='rgba(255,255,255,.92)'; [[50,96,14],[70,88,20],[90,98,13],[180,140,11],[198,132,16],[216,142,11]].forEach(([x,y,r])=>rund(g,x,y,r));
    g.fillStyle='#9ac0b4'; g.beginPath(); g.moveTo(0,212); g.quadraticCurveTo(70,168,140,206); g.quadraticCurveTo(200,176,256,200); g.lineTo(256,260); g.lineTo(0,260); g.fill();
    g.fillStyle='#86b46a'; g.beginPath(); g.moveTo(0,236); g.quadraticCurveTo(110,206,256,232); g.lineTo(256,384); g.lineTo(0,384); g.fill();
    for(let i=0;i<26;i++){ const x=(i*37)%256, y=236+((i*53)%40); g.fillStyle=i%3?'#4f8a48':'#3a7040'; rund(g,x,y,10+(i%3)*3); }
    g.fillStyle='#6ab0e0'; g.beginPath(); g.moveTo(110,384); g.quadraticCurveTo(140,320,120,290); g.quadraticCurveTo(110,270,150,256); g.lineTo(160,258); g.quadraticCurveTo(126,276,136,296); g.quadraticCurveTo(160,330,150,384); g.fill();
    for(let i=0;i<22;i++){ const x=(i*61)%256, y=296+((i*29)%80); g.fillStyle=['#3f7a3a','#2f6a3a','#5a9a48'][i%3]; g.beginPath(); g.moveTo(x,y-26); g.lineTo(x+11,y); g.lineTo(x-11,y); g.fill(); }
    g.globalCompositeOperation='destination-in'; g.fillStyle='#000'; g.beginPath(); g.moveTo(0,384); g.lineTo(0,128); g.arc(128,128,128,Math.PI,0); g.lineTo(256,384); g.closePath(); g.fill(); });
}
/* Himmel und ferne Hügel hinter dem Turmfenster */
function himmelBild(){
  return bild(1024,512,(g)=>{
    const v=g.createLinearGradient(0,0,0,300); v.addColorStop(0,'#4a90e0'); v.addColorStop(1,'#d8eefa'); g.fillStyle=v; g.fillRect(0,0,1024,512);
    g.fillStyle='rgba(255,246,190,.55)'; rund(g,760,80,46); g.fillStyle='#fff2a0'; rund(g,760,80,28);
    g.fillStyle='rgba(255,255,255,.92)'; [[200,110,26],[236,98,34],[272,112,24],[520,150,20],[548,140,28],[580,152,20],[860,190,18],[884,182,24]].forEach(([x,y,r])=>rund(g,x,y,r));
    g.fillStyle='#a8c4c8'; g.beginPath(); g.moveTo(0,300); for(let x=0;x<=1024;x+=64) g.lineTo(x,282+Math.sin(x*.012)*26); g.lineTo(1024,512); g.lineTo(0,512); g.fill();
    /* kleines Schloss auf einem fernen Hügel */
    g.fillStyle='#ece6f0'; g.fillRect(612,236,70,40); g.fillRect(604,214,16,62); g.fillRect(674,214,16,62); g.fillRect(638,200,18,76);
    g.fillStyle='#6a7ad8'; [[612,214],[682,214],[647,200]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x-12,y); g.lineTo(x,y-26); g.lineTo(x+12,y); g.fill(); });
    g.fillStyle='#86ac70'; g.beginPath(); g.moveTo(0,330); for(let x=0;x<=1024;x+=48) g.lineTo(x,312+Math.sin(x*.02+1)*18); g.lineTo(1024,512); g.lineTo(0,512); g.fill();
    for(let i=0;i<90;i++){ const x=(i*47)%1024, y=322+((i*31)%60); g.fillStyle=['#4f8a48','#3a7040','#5a9a50'][i%3]; rund(g,x,y,14+(i%4)*3); }
    g.fillStyle='#5a8a44'; g.fillRect(0,380,1024,132); });
}
/* Wandteppich: Rosen und weiße Taube, Fransen unten */
function wandteppichBild(){
  return bild(384,448,(g)=>{ g.clearRect(0,0,384,448);
    g.fillStyle='#b84a7a'; g.fillRect(0,0,384,400); g.fillStyle='#fbe0ea'; g.fillRect(18,18,348,364);
    g.fillStyle='#f2c84a'; for(let x=30;x<360;x+=24){ rund(g,x,10,4); rund(g,x,390,4); }
    g.strokeStyle='#3a8a3a'; g.lineWidth=9; g.beginPath(); g.moveTo(130,370); g.quadraticCurveTo(110,270,140,200); g.moveTo(250,370); g.quadraticCurveTo(272,300,246,236); g.stroke();
    g.fillStyle='#4f9a38'; [[118,300,-.6],[146,262,.6],[262,320,.6],[236,286,-.5]].forEach(([x,y,a])=>{ g.beginPath(); g.ellipse(x,y,22,9,a,0,7); g.fill(); });
    [[140,196,'#d8345a'],[246,232,'#9a6ad8']].forEach(([x,y,c])=>{ g.fillStyle=c; for(let k=0;k<5;k++) rund(g,x+Math.cos(k*1.256)*16,y+Math.sin(k*1.256)*16,15); g.fillStyle='#f2c84a'; rund(g,x,y,10); });
    /* Taube */
    g.fillStyle='#ffffff'; g.strokeStyle='#8a7a9a'; g.lineWidth=3; g.beginPath(); g.ellipse(196,106,56,26,-.15,0,7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(182,96); g.quadraticCurveTo(150,40,122,58); g.quadraticCurveTo(150,80,166,104); g.fill(); g.stroke();
    rund(g,252,88,20); g.beginPath(); g.arc(252,88,20,0,7); g.stroke(); g.fillStyle='#f28a1a'; g.beginPath(); g.moveTo(270,86); g.lineTo(288,92); g.lineTo(270,96); g.fill();
    g.fillStyle='#2a2a3a'; rund(g,258,84,3.5);
    g.strokeStyle='#4f9a38'; g.lineWidth=4; g.beginPath(); g.moveTo(276,104); g.lineTo(300,118); g.stroke(); g.fillStyle='#4f9a38'; g.beginPath(); g.ellipse(298,112,8,4,.5,0,7); g.fill();
    g.strokeStyle='#b84a7a'; g.lineWidth=5; for(let x=12;x<376;x+=12){ g.beginPath(); g.moveTo(x,398); g.lineTo(x,440); g.stroke(); } });
}
/* Zifferblatt der Turmuhr (nur Zahlen) */
function uhrBild(){
  return bild(256,256,(g)=>{ const c=128; g.fillStyle='#8a6aa8'; rund(g,c,c,128); g.fillStyle='#fffaf0'; rund(g,c,c,114);
    g.fillStyle='#4a3a8a'; for(let i=0;i<12;i++){ const a=i*Math.PI/6; if(i%3) rund(g,c+Math.sin(a)*96,c-Math.cos(a)*96,6); }
    [['12',0],['3',3],['6',6],['9',9]].forEach(([t,i])=>{ const a=i*Math.PI/6; schrift(g,t,34,'#4a3a8a',c+Math.sin(a)*90,c-Math.cos(a)*90+2); });
    g.strokeStyle='#d8b060'; g.lineWidth=3; g.beginPath(); g.arc(c,c,62,0,7); g.stroke(); });
}
/* Bild: Schloss auf dem Hügel */
function schlossBild(){
  return bild(256,192,(g)=>{ const v=g.createLinearGradient(0,0,0,130); v.addColorStop(0,'#7ab4ec'); v.addColorStop(1,'#e8f4fc'); g.fillStyle=v; g.fillRect(0,0,256,192);
    g.fillStyle='#7ab05a'; g.beginPath(); g.moveTo(0,150); g.quadraticCurveTo(128,100,256,150); g.lineTo(256,192); g.lineTo(0,192); g.fill();
    g.fillStyle='#f4d8e8'; g.fillRect(90,86,76,46); g.fillRect(78,64,22,68); g.fillRect(156,64,22,68); g.fillRect(118,50,20,40);
    g.fillStyle='#6a7ad8'; [[89,64],[167,64],[128,50]].forEach(([x,y])=>{ g.beginPath(); g.moveTo(x-15,y); g.lineTo(x,y-30); g.lineTo(x+15,y); g.fill(); });
    g.fillStyle='#8a5a8a'; g.beginPath(); g.moveTo(116,132); g.lineTo(116,112); g.arc(128,112,12,Math.PI,0); g.lineTo(140,132); g.fill();
    g.fillStyle='#ffffff'; rund(g,40,40,12); rund(g,56,36,16); rund(g,72,42,11); });
}
/* Bild: Froschkönig auf dem Seerosenblatt */
function froschBild(){
  return bild(192,192,(g)=>{ g.fillStyle='#bfe4f0'; g.fillRect(0,0,192,192); g.fillStyle='#6ab0d8'; g.fillRect(0,120,192,72);
    g.fillStyle='#4f9a38'; g.beginPath(); g.ellipse(96,150,62,18,0,0,7); g.fill();
    g.fillStyle='#5ab048'; g.beginPath(); g.ellipse(96,122,36,26,0,0,7); g.fill(); rund(g,78,96,13); rund(g,114,96,13);
    g.fillStyle='#ffffff'; rund(g,78,94,8); rund(g,114,94,8); g.fillStyle='#1a1a1a'; rund(g,79,95,4); rund(g,115,95,4);
    g.strokeStyle='#2a6a2a'; g.lineWidth=3; g.beginPath(); g.arc(96,120,14,.3,2.8); g.stroke();
    g.fillStyle='#f2c84a'; g.fillRect(80,70,32,10); [80,96,112].forEach(x=>rund(g,x,68,6));
    g.fillStyle='#f07a9a'; rund(g,152,150,9); rund(g,40,152,7); });
}

/* ---------- Bauteile ---------- */
/* Bogenfenster mit Blick nach draußen (Wanddeko, keine Tür: Fensterbrett hoch, Sprossen). In der Wandgruppe g bei (x,z), Blick nach +z gedreht um dreh */
let BLICK=null;
function wandFenster(par,x,z,dreh){
  const p=gruppe(par,x,0,z); p.rotation.y=dreh; const YU=1.55, YO=4.5, W=2.3, R=W/2;
  schirm(p,BLICK||(BLICK=blickBild()),W,YO-YU,0,(YU+YO)/2,.03,true);
  [-1,1].forEach(s=>{ box(p,.32,YO-R-YU+.1,.44,HSTEIN2,s*(R+.16),(YU+YO-R)/2,.18); });
  ring(p,R+.16,.16,HSTEIN2,0,YO-R,.2,Math.PI); box(p,.34,.36,.42,HSTEIN,0,YO+.24,.2);
  box(p,W+.9,.16,.62,HSTEIN2,0,YU-.06,.28); box(p,W+.6,.18,.2,HSTEIN,0,YU-.24,.12);
  /* Sprossen aus dunklem Holz: klar ein Fenster */
  box(p,.07,YO-YU,.06,HOLZ3,0,(YU+YO)/2,.07); box(p,W,.07,.06,HOLZ3,0,YU+1.15,.07); box(p,W,.06,.06,HOLZ3,0,YU+.03,.07);
  ring(p,R-.02,.035,HOLZ3,0,YO-R,.07,Math.PI);
  return p;
}
/* Holzpfosten an der Wand (Fachwerk) mit Kopfbändern; in Gruppe g bei (x,z), Blick nach +z gedreht */
function pfosten(par,x,z,dreh,mitStreben){
  const p=gruppe(par,x,0,z); p.rotation.y=dreh; box(p,.42,H,.22,HOLZ2,0,H/2,.11); box(p,.56,.3,.3,HOLZ3,0,.15,.14);
  if(mitStreben) [-1,1].forEach(s=>{ const b=box(p,.16,1.3,.16,HOLZ2,s*.48,4.95,.1); b.rotation.z=-s*.75; });
  return p;
}
/* Wandleuchte: Messingarm mit leuchtender Glaskugel (keine Flamme) */
function wandlampe(par,x,z,dreh){
  const p=gruppe(par,x,0,z); p.rotation.y=dreh; box(p,.24,.42,.08,MESSING,0,3.35,.26); box(p,.08,.08,.5,MESSING,0,3.35,.5);
  rohr(p,.12,.18,.12,MESSING,0,3.36,.74,12); ball(p,.2,leuchte(),0,3.6,.74); ball(p,.06,MESSING,0,3.84,.74);
  return p;
}
/* Rosengirlande entlang einer Strecke (Instanzen), y oben; sammelt in listen G (grün) und F (Blüten) */
function girlande(G,F,a,b,y,durchhang){
  const dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz), n=Math.max(4,Math.round(l/.32));
  for(let i=0;i<=n;i++){ const u=i/n, bogen=((u*l)%3)/3, yy=y-Math.sin(bogen*Math.PI)*durchhang, x=a[0]+dx*u, z=a[1]+dz*u;
    G.push([x,yy,z,.2,.13,.2,[LAUB,LAUB2,LAUB3][i%3]]); if(i%2===0) F.push([x,yy-.06,z,.1,.09,.1,[ROSENROT,0xf4a0b8,WEISS,0xf07a9a][(i/2)%4]]); }
}
/* Kübel mit kugeligem Bäumchen */
function kuebel(par,k,x,z,gr,bluete){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.42,.32,.6,0xb88ad8,0,.3,0,14); rohr(g,.45,.45,.1,0x8a6ac0,0,.62,0,14); walze(g,.36,.03,0x5a3a1e,0,.64,0);
  rohr(g,.05,.07,1.1,HOLZ2,0,1.2,0,8); [[0,2.05,0,.55,0],[-.32,1.82,.1,.38,1],[.32,1.86,-.08,.4,2],[.04,1.66,.3,.32,1]].forEach(e=>ball(g,e[3],[LAUB,LAUB2,LAUB3][e[4]],e[0],e[1],e[2],1,.9,1));
  for(let i=0;i<9;i++){ const a=i*2.3; ball(g,.07,bluete||WEISS,Math.cos(a)*.5,1.75+(i%4)*.12,Math.sin(a)*.5); }
  k.kreis(x,z,.5*(gr||1)); return g;
}
/* dickes, weiches Kissen (Unterkante bei y = 0): gewölbte Mitte und gebauschte Ecken, damit es nicht wie ein Buch aussieht */
function polster(p,s,d,f){
  box(p,s*.78,d*.8,s*.78,f,0,d*.42,0); ball(p,s*.5,f,0,d*.5,0,1,d/s,1);
  [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([u,w])=>ball(p,d*.42,f,u*s*.34,d*.42,w*s*.34,1.15,.95,1.15));
}
/* Kissenberg: dicke, bauschige Kissen übereinander, Quasten an den Ecken, Knopf in der Mitte */
function kissen(par,k,x,z){
  const g=gruppe(par,x,0,z);
  [[0,0,0,1.15,.4,ROSA,.3,0],[.1,.37,.05,.95,.38,VEILCHEN,.95,.05],[-.12,.72,-.04,.8,.36,TUERKIS,1.5,-.04],[.04,1.05,.02,.62,.34,CREME,.6,.06],[-.5,0,.62,.72,.36,0xf07a9a,.15,0]].forEach(([a,y,c,s,d,f,dr,kipp])=>{
    const p=gruppe(g,a,y,c); p.rotation.set(kipp,dr,0); polster(p,s,d,f); ball(p,.045,GOLD,0,d+.01,0,1,.6,1);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([u,w])=>kegel(p,.045,.13,GOLD,u*(s*.34+d*.42),d*.3,w*(s*.34+d*.42))); });
  k.kreis(x,z,1.0); return g;
}
/* Schneiderpuppe mit Prinzessinnenkleid (Deko am Rand) */
function kleidpuppe(par,k,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  walze(g,.32,.06,HOLZ3,0,.03,0); walze(g,.04,.5,HOLZ3,0,.3,0);
  rohr(g,.18,.62,1.1,0x7ab8e8,0,1.05,0,16); rohr(g,.62,.66,.08,0x5a98d8,0,.52,0,16); rohr(g,.2,.24,.5,0x7ab8e8,0,1.84,0,14); ball(g,.24,0x9ac8f0,0,2.1,0,1,.55,.8);
  for(let i=0;i<8;i++){ const a=i*Math.PI/4; ball(g,.05,WEISS,Math.cos(a)*.6,.6,Math.sin(a)*.6); }
  walze(g,.05,.22,CREME,0,2.3,0); ball(g,.1,CREME,0,2.45,0);
  k.kreis(x,z,.7); return g;
}

/* ---------- Leben ---------- */
/* Rapunzel: langes goldenes Haar (offen, kein Zopf), lila Kleid */
function rapunzel(k,par,x,z,dreh){
  const f=MB.person(k,par,x,z,dreh,{ farbe:0xb89ae8, rock:true, haar:ZOPF, schuh:VEILCHEN2, phase:1.3 });
  const h=gruppe(f.rumpf,0,0,0); rohr(h,.22,.3,1.0,ZOPF,0,1.42,-.2,12); ball(h,.27,ZOPF,0,1.92,-.12,1.05,.6,1); verschmelze(h);
  const b=gruppe(f.kopf,0,0,0); [0,1,2,3,4].forEach(i=>ball(b,.05,i%2?WEISS:0xf07a9a,-.22+i*.03,.2+i*.02,-.06)); verschmelze(b);
  return f;
}
/* Himmelbett mit schlafendem Dornröschen; Kopfende an der rechten Wand */
function himmelbett(k,par,x,z){
  const g=gruppe(par,x,0,z), L=3.2, W=2.2, P=3.2;
  box(g,L,.42,W,HOLZ,0,.42,0); box(g,L-.2,.3,W-.16,ELFENBEIN,0,.78,0);
  box(g,.16,1.9,W+.1,HOLZ2,L/2,.95,0); box(g,.18,.14,W+.2,HOLZ3,L/2,1.92,0); box(g,.14,1.05,W+.1,HOLZ2,-L/2,.6,0); box(g,.16,.12,W+.2,HOLZ3,-L/2,1.12,0);
  ball(g,.36,ROSA,L/2-.12,1.42,0,.3,1,1); /* rosa Herz-Polster am Kopfende */
  [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{ walze(g,.075,P,HOLZ2,a*L/2,P/2,b*W/2); ball(g,.13,GOLD,a*L/2,P+.08,b*W/2); });
  [-1,1].forEach(b=>box(g,L+.1,.1,.1,HOLZ3,0,P-.02,b*W/2)); [-1,1].forEach(a=>box(g,.1,.1,W+.1,HOLZ3,a*L/2,P-.02,0));
  box(g,L+.2,.06,W+.2,0xf4b8cc,0,P+.04,0);
  [-1,1].forEach(b=>box(g,L+.2,.4,.04,0xe88aac,0,P-.18,b*(W/2+.08))); box(g,.04,.4,W+.2,0xe88aac,-L/2-.08,P-.18,0);
  /* zusammengebundene Vorhänge an den vier Pfosten */
  [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{ rohr(g,.16,.26,2.5,0xf4b8cc,a*(L/2-.05),1.75+.2,b*(W/2-.05),10); walze(g,.2,.08,GOLD,a*(L/2-.05),1.6,b*(W/2-.05)); });
  /* Rosenranken an den Pfosten (Dornröschen) */
  [[-1,-1],[-1,1]].forEach(([a,b])=>{ for(let i=0;i<9;i++){ const y=.5+i*.3, w=i*1.7; ball(g,.1,i%3?LAUB:LAUB3,a*L/2+Math.cos(w)*.12,y,b*W/2+Math.sin(w)*.12,1,.7,1); if(i%2) ball(g,.08,ROSENROT,a*L/2+Math.cos(w+1)*.13,y+.08,b*W/2+Math.sin(w+1)*.13); } });
  /* Kissen und Dornröschen */
  box(g,.6,.2,1.0,WEISS,L/2-.45,1.02,0);
  /* Kopf liegt auf dem Kissen, Gesicht nach oben, Augen geschlossen, kleine Krone am Scheitel */
  const kopf=gruppe(g,L/2-.62,1.2,0); ball(kopf,.3,0xc88a40,.1,-.04,0,.85,.7,1.05); ball(kopf,.26,HAUT,-.02,.02,0,.95,1,1);
  [-1,1].forEach(s=>{ box(kopf,.03,.02,.08,0x5a3a2a,-.04,.27,s*.09); ball(kopf,.045,0xe89080,-.12,.2,s*.16,.6,.5,1); }); box(kopf,.03,.02,.07,0xc0504a,-.17,.22,0);
  ring(kopf,.13,.025,GOLD,.34,.04,0).rotation.y=Math.PI/2; [[.14,0],[.08,.1],[.08,-.1]].forEach(([y,c])=>ball(kopf,.035,GOLD,.36,.04+y,c));
  const decke=lebt(g,-.25,.95,0); box(decke,2.3,.24,2.0,0xd8345a,0,0,0); box(decke,2.32,.05,2.02,0xf6d0dc,.9,.12,0); ball(decke,.55,0xd8345a,-.2,.08,0,1.6,.35,1.2);
  verschmelze(decke); verschmelze(g); ohneSchatten(decke);
  k.anim.push(t=>{ decke.scale.y=1+Math.sin(t*1.4)*.08; });
  k.kasten(x,z,L+.3,W+.4); return g;
}
/* kleine Katze, zusammengerollt am Fußende, atmet */
function schlafkatze(par,x,y,z,dreh){
  const g=lebt(par,x,y,z); g.rotation.y=dreh; const F=0x9a9aa4;
  const rumpf=gruppe(g,0,0,0); ball(rumpf,.25,F,0,.15,0,1.35,.72,1); ball(rumpf,.15,0xf6f0e8,.05,.1,.18,1.3,.5,.8);
  ball(g,.14,F,.28,.13,.1,1,.9,1); [-1,1].forEach(s=>kegel(g,.045,.09,F,.3,.25,.1+s*.07)); ball(g,.028,0xe0707a,.4,.11,.1);
  ring(g,.2,.045,0x7a7a84,-.08,.1,0,4.2).rotation.x=Math.PI/2;
  return { g, rumpf };
}

/* ---------- Draußen: Brücke, Felsen, Tal, Himmel (nur durch das Turmfenster zu sehen) ---------- */
function draussen(k,sc){
  const Z0=HINTEN-.5;
  /* Himmel ganz hinten */
  schirm(sc,himmelBild(),220,110,-8,4,-76);
  /* Tal mit Wald tief unten */
  const gt=MB.kornBild('#5f9a48',['rgba(170,210,110,.4)','rgba(40,90,30,.4)'],true); gt.wrapS=gt.wrapT=THREE.RepeatWrapping; gt.repeat.set(20,8);
  const tal=new THREE.Mesh(new THREE.PlaneGeometry(220,72),new THREE.MeshLambertMaterial({map:gt})); tal.rotation.x=-Math.PI/2; tal.position.set(-8,-14,-50); sc.add(tal);
  const baeume=[], kronen=[];
  for(let i=0;i<240;i++){ const x=-60+zufall()*104, z=-16-zufall()*58; if(Math.hypot(x+8,z+31)<6.5) continue;
    if(i%3===0) baeume.push([x,-12.2,z,1.1,3.6+zufall()*1.6,1.1,[TANNE,TANNE2,0x2a5a34][i%3]]); else kronen.push([x,-12.4,z,1.5+zufall()*.8,1.2+zufall()*.5,1.5+zufall()*.8,[LAUB,LAUB2,LAUB3,0x5a9a48][i%4]]); }
  MB.viele(sc,GEO.cone,baeume); MB.viele(sc,GEO.sph,kronen);
  /* Fluss im Tal */
  { const f=new THREE.Mesh(new THREE.PlaneGeometry(4,80),basis(0x6ab0e0)); f.rotation.x=-Math.PI/2; f.rotation.z=.5; f.position.set(6,-13.9,-46); sc.add(f); }
  /* Felsen mit Wiese, zu dem die Brücke führt */
  const fe=gruppe(sc,AX,0,-31); rohr(fe,5.2,6.4,15,STEIN,0,-7.6,0,16); rohr(fe,5.4,5.2,.4,0x6a9a40,0,-.2,0,24); ball(fe,1.6,STEIN2,4.6,-3,2,1,1.6,1); ball(fe,1.3,STEIN2,-4.8,-5,1.5,1,1.8,1);
  box(fe,1.6,.03,5.0,0xdcc690,0,.01,2.6); verschmelze(fe);
  MB.laubbaum(sc,AX-3.2,-31.5,4.2); MB.laubbaum(sc,AX+3.0,-33,4.8); MB.tanne(sc,AX-1.2,-34.8,5.2); MB.busch(sc,AX+2.6,-28.6,.6); MB.busch(sc,AX-2.8,-28.4,.55);
  MB.wiesenschmuck(sc,AX-5,AX+5,-36,-26.2,160,40,(x,z)=>Math.hypot(x-AX,z+31)<5 && Math.abs(x-AX)>1.0);
  /* Holzbrücke vom Fenster zum Felsen */
  const br=gruppe(sc,AX,0,0);
  for(let z=Z0-.2;z>-26.3;z-=.42) box(br,2.5,.12,.36,(Math.round(z*3)%2)?HOLZ:HELLHOLZ,0,-.06,z);
  [-1,1].forEach(s=>{ box(br,.16,.2,12.6,HOLZ3,s*1.28,-.18,Z0-6.3); for(let z=Z0-2.0;z>-26.4;z-=2.1){ walze(br,.07,1.1,HOLZ2,s*1.28,.5,z); ball(br,.1,HOLZ3,s*1.28,1.08,z); } box(br,.06,.06,10.6,0xd8c090,s*1.28,1.0,Z0-7.3); box(br,.04,.04,10.6,0xd8c090,s*1.28,.55,Z0-7.3); });
  [-1,1].forEach(s=>strich(br,[s*1.1,-.2,-22],[s*1.6,-8,-26],.12,HOLZ3));
  verschmelze(br);
  /* zwei Vögel fliegen über dem Tal */
  [[0,4.5,-40,8,.25],[2.4,3.2,-46,11,.18]].forEach(e=>{ const v=MB.vogel(sc,0,0,0,0,0xf4f4f8,0xe8e8f0); v.g.scale.setScalar(1.6);
    k.anim.push(t=>{ const a=t*e[4]+e[0]; v.g.position.set(AX+Math.cos(a)*e[3],e[1]+Math.sin(t*.8+e[0])*.4,e[2]+Math.sin(a)*e[3]*.4); v.g.rotation.y=-a-Math.PI/2; v.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.sin(t*7+e[0])*.6); }); });
}

/* ---------- Ausgang: Fensterläden am Turmfenster ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* Rahmen: helle Steinlaibung, Bogen mit buntem Rundfenster darüber, Holzrahmen innen */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>{ box(r,.42,OH+.1,.5,HSTEIN2,AX+s*(OB/2+.21),(OH+.1)/2,Z+.12); box(r,.6,.3,.6,HSTEIN,AX+s*(OB/2+.21),.15,Z+.16); });
  ring(r,OB/2+.2,.24,HSTEIN2,AX,OH,Z+.14,Math.PI); box(r,.44,.5,.5,HSTEIN,AX,OH+OB/2+.22,Z+.16);
  box(r,OB+.9,.16,.5,HSTEIN,AX,OH+.02,Z+.14);
  [-1,1].forEach(s=>box(r,.14,OH,.12,HOLZ3,AX+s*(OB/2-.04),OH/2,Z-.04)); box(r,OB,.14,.14,HOLZ3,AX,OH-.06,Z-.04); box(r,OB+.2,.08,.52,HSTEIN2,AX,.04,Z-.24);
  /* flache Schwelle mit Fensterbrett-Kante (darüber kann man hinausgehen) und seitliche Fensterbretter mit Blumenkästen: klar ein Fenster, keine Tür */
  box(r,OB+.5,.14,.62,HSTEIN,AX,.07,Z+.2); quer(walze(r,.075,OB+.5,HSTEIN2,AX,.1,Z+.5)); box(r,OB+.3,.04,.5,0xd8ccb8,AX,.15,Z+.16);
  [-1,1].forEach(s=>{ const x=AX+s*(OB/2+.27);
    box(r,.44,.12,.62,HSTEIN,x,1.02,Z+.5); quer(walze(r,.06,.44,HSTEIN2,x,1.02,Z+.8)); box(r,.16,.34,.36,HSTEIN2,x,.78,Z+.4);
    box(r,.36,.26,.34,LADEN2,x,1.21,Z+.5); box(r,.38,.05,.36,LADEN,x,1.33,Z+.5);
    for(let i=0;i<5;i++){ ball(r,.09,i%2?LAUB:LAUB3,x+(i-2)*.07,1.42+(i%2)*.04,Z+.48+((i*7)%3-1)*.06,1,.8,1); ball(r,.06,[ROSENROT,WEISS,0xf07a9a][i%3],x+(i-2)*.07,1.5+(i%3)*.04,Z+.5+((i*5)%3-1)*.07); } });
  verschmelze(r);
  const ros=bild(256,128,(g)=>{ g.fillStyle='#4a3a8a'; g.fillRect(0,0,256,128); const c=128; const F=['#e85a8a','#f2c84a','#6ab0e8','#8ad86a','#b88ae8'];
    for(let i=0;i<7;i++){ g.fillStyle=F[i%5]; g.beginPath(); g.moveTo(c,128); g.arc(c,128,120,Math.PI+i*Math.PI/7+.03,Math.PI+(i+1)*Math.PI/7-.03); g.closePath(); g.fill(); }
    g.fillStyle='#4a3a8a'; g.beginPath(); g.arc(c,128,52,Math.PI,0); g.fill(); g.fillStyle='#fff2b0'; g.beginPath(); g.arc(c,128,40,Math.PI,0); g.fill(); });
  const lue=new THREE.Mesh(new THREE.CircleGeometry(OB/2-.02,28,0,Math.PI),new THREE.MeshBasicMaterial({map:ros})); lue.position.set(AX,OH+.08,Z+.03); hinten.add(lue);
  /* zwei Fensterläden, Scharniere an der Außenkante, klappen nach draußen auf */
  /* Läden beginnen erst über der Schwelle (YL), damit sie nicht wie eine Tür bis zum Boden reichen */
  const ZL=Z-.46, YL=.5, LH=OH-YL, fl=[-1,1].map(s=>{ const f=lebt(sc,AX+s*OB/2,0,ZL), w=gruppe(f,0,0,0), m=-s*OB/4;
    box(w,OB/2,LH,.1,LADEN,m,YL+LH/2,.06); [-.5,0,.5].forEach(v=>box(w,.03,LH-.1,.03,LADEN2,m+v*.55,YL+LH/2,.12));
    [YL+.45,OH-.6].forEach(y=>box(w,OB/2-.1,.16,.05,LADEN2,m,y,.13)); const d=box(w,.14,2.55,.05,LADEN2,m,YL+LH/2,.13); d.rotation.z=s*.42;
    [YL+.7,OH-.9].forEach(y=>{ box(w,1.0,.09,.04,SCHWARZ,-s*.5,y,.15); ball(w,.05,SCHWARZ,-s*.95,y,.17); });
    ball(w,.09,0x3a2a5a,m-.045,OH*.72,.13,1,1,.4); ball(w,.09,0x3a2a5a,m+.045,OH*.72,.13,1,1,.4); const sp=box(w,.11,.11,.03,0x3a2a5a,m,OH*.72-.07,.13); sp.rotation.z=Math.PI/4;
    ring(w,.1,.025,MESSING,-s*(OB/2-.22),OH*.5,.16);
    verschmelze(w); return f; });
  /* Zahlenschloss rechts daneben auf einer Holzplatte mit Rosen */
  const zs=gruppe(hinten,SX,0,Z);
  box(zs,1.55,1.45,.1,HOLZ2,0,1.95,.06); box(zs,1.65,.1,.14,MESSING,0,2.7,.07); box(zs,1.65,.1,.14,MESSING,0,1.2,.07);
  [-1,1].forEach(s=>{ ball(zs,.11,ROSENROT,s*.72,2.78,.16); ball(zs,.1,LAUB,s*.56,2.76,.14,1.2,.6,1); });
  const sl=MB.zahlenschloss(zs,0,1.92,.26); sl.scale.setScalar(1.35); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',SX,1.95,Z+.7,1.4);
  const licht=new THREE.PointLight(0xfff4e0,0,14,1.5); licht.position.set(AX,3.0,Z-2.5); sc.add(licht);
  k.kasten(AX,Z+.05,OB+1.0,.9);
  return ausgang(k,{ name:'Turmfenster', einfach:'Großes Fenster', steh:[AX,-11.3], durch:[AX,-18.6],
    treffer:{x:AX,y:2.0,z:-13.1,b:OB+.6,h:OH+.2,t:1.2}, schildOben:[AX,OH+2.3,-12.8], glanz:[AX,2.0,-12.9], blick:{pitch:.44,zoom:.95},
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      fl[0].rotation.y=q*2.85; fl[1].rotation.y=-q*2.85; licht.intensity=1.2*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.3+Math.sin((t||0)*3)*.12); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=MB.huelle(k,{ B,T,H, himmelLicht:0xfff4ec, grund:0x8a7088, staerke:.84, sonne:0xfff0dc, sonneStaerke:.4,
    wandBild:turmsteinBild(), bodenBild:MB.fliesenBild([214,206,198],'#9a8e86',4), bodenWdh:[B/4,T/4], leiste:HOLZ3, sockel:0, oeffnung:{x:AX,b:OB,h:OH} });
  sc.background=new THREE.Color(0x2a2234);
  /* dunkle Grundfläche ganz nach unten, damit man durch das Fenster ins Tal sieht */
  sc.children.forEach(m=>{ if(m.isMesh && m.position.y<-.05 && m.position.y>-.07) m.position.y=-30; });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  draussen(k,sc);
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: Fachwerkpfosten, Querbalken, Bogenfenster, Bilder, Leuchten, Rosengirlanden ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  [-17.65,-12.0,-2.4,4.6,11.6,17.65].forEach((x,i)=>pfosten(dh,x,HINTEN,0,i>0&&i<5));
  [-9.8,-1.2,9.2].forEach(z=>pfosten(dl,-B/2,z,Math.PI/2,true)); [-10.5,-3.2,5.0,11.8].forEach(z=>pfosten(dr,B/2,z,-Math.PI/2,true));
  /* Querbalken (über dem Turmfenster unterbrochen) */
  box(dh,AX-OB/2-1.0+B/2,.3,.3,HOLZ2,(-B/2+AX-OB/2-1.0)/2,5.5,HINTEN+.15); box(dh,B/2-(AX+OB/2+1.0),.3,.3,HOLZ2,(B/2+AX+OB/2+1.0)/2,5.5,HINTEN+.15);
  box(dl,.3,.3,T,HOLZ2,-B/2+.15,5.5,0); box(dr,.3,.3,T,HOLZ2,B/2-.15,5.5,0);
  /* Bogenfenster: zwei links (eins mit Fernrohr), eins rechts, eins hinten rechts */
  wandFenster(dl,-B/2,-6.0,Math.PI/2); const fl2=wandFenster(dl,-B/2,5.5,Math.PI/2); wandFenster(dr,B/2,8.5,-Math.PI/2); wandFenster(dh,14.6,HINTEN,0);
  [[dl,-B/2,5.5,Math.PI/2],[dr,B/2,8.5,-Math.PI/2],[dh,14.6,HINTEN,0]].forEach(([g,x,z,d])=>{ const p=gruppe(g,x,0,z); p.rotation.y=d; MB.topfblume(p,-.6,1.5,.32,0xf07a9a,.9); MB.topfblume(p,.6,1.5,.32,GELB,.8); });
  /* gerahmte Bilder */
  { const p=gruppe(dh,-14.8,0,HINTEN); box(p,2.0,1.6,.1,GOLD,0,3.2,.05); flaeche(p,schlossBild(),1.7,1.3,0,3.2,.11); }
  { const p=gruppe(dl,-B/2,0,11.2); p.rotation.y=Math.PI/2; box(p,1.5,1.5,.1,GOLD,0,3.2,.05); flaeche(p,froschBild(),1.25,1.25,0,3.2,.11); }
  /* Wandleuchten */
  [-12.0,4.6,11.6].forEach(x=>wandlampe(dh,x,HINTEN,0)); wandlampe(dl,-B/2,-1.2,Math.PI/2); wandlampe(dr,B/2,-3.2,-Math.PI/2); wandlampe(dr,B/2,11.8,-Math.PI/2);
  /* Rosengirlanden oben über den Querbalken */
  { const G=[], F=[]; girlande(G,F,[-17.6,HINTEN+.3],[AX-OB/2-1.0,HINTEN+.3],6.15,.32); girlande(G,F,[AX+OB/2+1.0,HINTEN+.3],[17.6,HINTEN+.3],6.15,.32);
    MB.viele(dh,GEO.sph,G); MB.viele(dh,GEO.sph,F); }
  { const G=[], F=[]; girlande(G,F,[-B/2+.3,-13.2],[-B/2+.3,13.2],6.15,.32); MB.viele(dl,GEO.sph,G); MB.viele(dl,GEO.sph,F); }
  { const G=[], F=[]; girlande(G,F,[B/2-.3,-13.2],[B/2-.3,13.2],6.15,.32); MB.viele(dr,GEO.sph,G); MB.viele(dr,GEO.sph,F); }
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });
  /* Taube auf dem Fensterbrett des linken vorderen Fensters */
  { const v=MB.vogel(fl2,0,1.55,.34,-Math.PI/2,0xb8bcc8,0xe8dce8); v.g.scale.setScalar(1.6);
    k.anim.push(t=>{ v.g.rotation.y=-Math.PI/2+Math.sin(t*.6)*.5; v.g.position.y=1.55+Math.max(0,Math.sin(t*2.4))*.03; v.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.max(0,Math.sin(t*.5)-.85)*4); }); }

  /* ---------- Boden: runder Holzboden, Teppiche, Wendeltreppe ---------- */
  scheibe(sc,holzrundBild(),12.8,0,.012,0);
  scheibe(sc,teppichRundBild(),3.0,-1.2,.026,2.2);
  { const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,4.4),new THREE.MeshLambertMaterial({map:laeuferBild()})); m.rotation.x=-Math.PI/2; m.position.set(AX,.026,-9.4); m.receiveShadow=true; sc.add(m); }
  scheibe(sc,treppeBild(),1.55,TRX,.034,TRZ);
  /* Geländer rund um die Treppenöffnung (abgesperrt), Mittelpfosten der Wendeltreppe ragt heraus */
  { const g=gruppe(sc,TRX,0,TRZ), R=1.72;
    for(let i=0;i<14;i++){ const a=i*Math.PI/7; walze(g,.05,.95,HOLZ2,Math.cos(a)*R,.48,Math.sin(a)*R); }
    for(let i=0;i<4;i++){ const a=i*Math.PI/2+.22; walze(g,.09,1.15,HOLZ3,Math.cos(a)*R,.58,Math.sin(a)*R); ball(g,.12,GOLD,Math.cos(a)*R,1.2,Math.sin(a)*R); }
    flach(ring(g,R,.06,HOLZ,0,1.0,0)); flach(ring(g,R,.035,HOLZ,0,.5,0)); walze(g,1.86,.04,HSTEIN2,0,.02,0);
    walze(g,.09,.62,HOLZ2,0,.31,0); ball(g,.12,HOLZ3,0,.66,0);
    verschmelze(g); k.kreis(TRX,TRZ,1.95); }

  /* ---------- Möbel und Deko am Rand ---------- */
  const v=gruppe(sc,0,0,0);
  kuebel(v,k,-16.9,-12.3,1.05,WEISS); kuebel(v,k,16.9,-12.3,1.0,GELB); kuebel(v,k,16.9,12.2,.95,WEISS); kuebel(v,k,11.8,-12.4,.85,0xb88ae8);
  kissen(v,k,-16.6,11.8);
  /* Bank mit Kissen unter dem Schlossbild */
  { const g=gruppe(v,-14.8,0,-12.75); box(g,2.6,.12,.62,HOLZ,0,.5,0); [-1,1].forEach(s=>box(g,.14,.5,.56,HOLZ2,s*1.15,.25,0)); box(g,2.4,.14,.5,VEILCHEN,0,.63,0); [-.7,.5].forEach((x,i)=>ball(g,.24,i?ROSA:TUERKIS,x,.82,-.05,1.2,.8,.5)); k.kasten(-14.8,-12.75,2.7,.7); }
  /* Nachttisch mit Leuchte neben dem Bett */
  { const g=gruppe(v,17.2,0,4.4); box(g,.7,.7,.7,HOLZ,0,.35,0); box(g,.78,.06,.78,HOLZ2,0,.73,0); ball(g,.05,MESSING,-.36,.45,0); rohr(g,.1,.16,.1,MESSING,0,.81,0,10); ball(g,.17,leuchte(),0,1.0,0); box(g,.3,.08,.22,0x4a6ad8,.18,.8,.18); k.kasten(17.2,4.4,.8,.8); }
  kleidpuppe(v,k,10.0,11.8,-.5);

  /* ---------- Deko in der Mitte (vordere Hälfte des Holzbodens) ---------- */
  /* Teetisch mit Kanne und Tassen auf einem kleinen runden Teppich, zwei Sitzkissen mit Rosen, ein Fußschemel */
  { const TX=-4.8, TZ=6.6;
    scheibe(sc,kleinTeppichBild(),1.75,TX,.03,TZ);
    const g=gruppe(v,TX,0,TZ);
    walze(g,.62,.08,HOLZ,0,.52,0); walze(g,.64,.03,HOLZ3,0,.47,0); walze(g,.1,.46,HOLZ2,0,.24,0); walze(g,.36,.04,HOLZ2,0,.02,0);
    walze(g,.5,.01,0xfbe0ea,0,.565,0);
    /* Teekanne: weiß mit rosa Punkten, Tülle und Henkel */
    ball(g,.2,WEISS,0,.72,0,1,.85,1); walze(g,.09,.04,WEISS,0,.88,0); ball(g,.04,ROSENROT,0,.92,0);
    strich(g,[.14,.7,0],[.32,.84,0],.035,WEISS); const hk=ring(g,.1,.025,WEISS,-.2,.74,0,Math.PI*1.2); hk.rotation.z=Math.PI*.4;
    [[0,.18],[1.6,.2],[3.2,.18],[4.7,.19]].forEach(([a,y])=>ball(g,.035,0xf07a9a,Math.cos(a)*.19,.72+(y-.18),Math.sin(a)*.19));
    /* drei Tassen auf Untertassen */
    [[.42,-.12,ROSA],[-.12,.42,HELLBLAU],[-.3,-.36,0xf4d070]].forEach(([x,z,f])=>{ walze(g,.11,.015,WEISS,x,.58,z); rohr(g,.065,.05,.09,f,x,.635,z,12); });
    /* zwei Sitzkissen mit Rosen und Quasten */
    [[-1.05,.15,VEILCHEN,.3],[.2,-1.05,TUERKIS,-.2]].forEach(([x,z,f,dr])=>{ const p=gruppe(g,x,0,z); p.rotation.y=dr;
      polster(p,.72,.37,f); ball(p,.09,ROSENROT,0,.39,0,1,.5,1); [[-1,0],[1,0]].forEach(([u])=>ball(p,.07,LAUB,u*.12,.37,.06,1,.4,.6));
      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([u,w])=>kegel(p,.04,.12,GOLD,u*.42,.1,w*.42)); });
    /* Fußschemel: rund, gepolstert, auf vier Beinchen */
    { const p=gruppe(g,.95,0,.75); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.4; walze(p,.035,.2,HOLZ3,Math.cos(a)*.2,.1,Math.sin(a)*.2); });
      walze(p,.28,.06,HOLZ,0,.22,0); ball(p,.27,ROSA,0,.28,0,1,.36,1); ball(p,.03,GOLD,0,.38,0); }
    k.kreis(TX,TZ,1.35); }
  /* kleines, schlichtes Puppenhaus am Rand neben der Kleiderpuppe (Spielzeug, blasse Farben, Front zum Raum) */
  { const PX=12.0, PZ=12.55, g=gruppe(v,PX,0,PZ); g.rotation.y=Math.PI;
    box(g,1.2,.14,.8,0xb89a78,0,.07,0); box(g,1.0,.72,.6,0xf2ebdc,0,.5,0);
    [-1,1].forEach(s=>{ const d=box(g,.6,.05,.68,0xe0b4b8,s*.25,.98,0); d.rotation.z=-s*.72; });
    box(g,.18,.28,.03,0xc8b8d8,0,.28,.31);
    [[-.3,.36],[.3,.36],[-.3,.7],[.3,.7]].forEach(([x,y])=>box(g,.16,.15,.03,0xc8dcea,x,y,.31));
    k.kasten(PX,PZ,1.3,.9); }
  /* Topfblumen und eine Gießkanne */
  { const g=gruppe(v,-10.0,0,8.6);
    MB.topfblume(g,0,0,0,0xf07a9a,1.7); MB.topfblume(g,.55,0,.35,GELB,1.25); MB.topfblume(g,-.45,0,.45,WEISS,1.1);
    rohr(g,.16,.18,.34,0x6aa0d8,.45,.17,-.4,12); strich(g,[.6,.2,-.4],[.88,.42,-.4],.03,0x6aa0d8); walze(g,.05,.03,0x6aa0d8,.9,.44,-.4); ring(g,.12,.02,0x4a80b8,.35,.4,-.4,Math.PI);
    k.kreis(-10.0,8.6,.75); }
  /* runder türkiser Sitzpuff mit rosa Pantoffeln vorn in der Mitte */
  { const g=gruppe(v,.9,0,10.2); rohr(g,.36,.4,.42,0x6ac4bc,0,.21,0,16); ball(g,.36,0x8ad6ce,0,.42,0,1,.3,1); ball(g,.05,WEISS,0,.53,0,1,.5,1);
    k.kreis(.9,10.2,.42); }
  { const g=gruppe(v,-.1,0,9.9); g.rotation.y=.5;
    [-1,1].forEach(s=>{ ball(g,.09,0xf4a0b8,s*.1,.05,0,.8,.45,1.5); box(g,.14,.05,.12,0xf4a0b8,s*.1,.06,-.06); ball(g,.04,WEISS,s*.1,.1,.06); });
    k.kreis(-.1,9.9,.25); }
  ohneSchatten(v); verschmelze(v);
  himmelbett(k,sc,16.2,2.2);
  { const c=schlafkatze(sc,14.95,1.05,3.0,.4); k.anim.push(t=>{ c.rumpf.scale.y=1+Math.sin(t*1.8)*.05; }); }

  /* ---------- Licht: warm (mit dem Fensterlicht vier Punktlichter) ---------- */
  [[-8,5,-3,.45,20],[8,5,-1,.45,20],[0,4.6,9,.4,18]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffe8c8,i,d,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  const leute=gruppe(sc,0,0,0);
  rapunzel(k,leute,-15.8,3.6,.95); k.kreis(-15.8,3.6,.45);
  MB.falter(k,-14.4,2.2,8.0,0xf07a9a,0,1.3); MB.falter(k,6.0,1.8,-6.5,0x8ac0f0,2.4,1.6);
  maeuschen(k,[[-10.5,12.2],[-3.5,12.6],[1.5,11.6],[-2.5,10.9],[-8.5,11.3]],1.3,0);

  return { tuer, start:[-1.5,9.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-12.4,-11.6],[-5.6,-11.8],[3.6,-11.6],[10.6,-10.6],[15.6,-10.0],[-16.6,-8.8],[-10.0,-6.6],[-6.6,-3.0],[0.2,-6.8],[7.6,-5.6],
  [14.0,-3.6],[-16.6,-0.6],[-11.6,0.4],[6.4,0.4],[11.6,3.8],[-12.2,5.8],[-8.6,5.4],[6.4,4.4],[-12.0,11.4],[13.0,11.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:1.0, z:HINTEN, wand:'hinten', steh:[1.0,-11.3], treffer:[3.5,4.2,.5], trefferY:1.2, baue(g){ /* 1 Wandteppich mit Rosen und Taube */
      quer(walze(g,.07,3.7,HOLZ3,0,5.15,.2)); [-1,1].forEach(s=>{ ball(g,.12,GOLD,s*1.9,5.15,.2); box(g,.1,.3,.2,HOLZ3,s*1.6,5.25,.1); });
      flaeche(g,wandteppichBild(),3.3,3.85,0,3.25,.14,true);
      [-1.1,0,1.1].forEach(x=>{ strich(g,[x,5.12,.2],[x,5.3,.14],.02,0xb84a7a); }); } },
  { x:8.0, z:HINTEN, wand:'hinten', steh:[8.0,-11.3], kasten:[3.6,1.0], treffer:[3.6,2.9,.6], trefferY:1.1, baue(g){ /* 2 Bücherbord an der Wand */
      const Y=[1.25,2.2,3.15];
      Y.forEach(y=>{ box(g,3.5,.08,.46,HOLZ,0,y,.24); box(g,3.5,.05,.05,HOLZ3,0,y+.02,.48); });
      [-1,1].forEach(s=>{ box(g,.08,2.15,.46,HOLZ2,s*1.72,2.22,.24); strich(g,[s*1.4,.75,.02],[s*1.4,1.2,.4],.04,HOLZ3); box(g,.06,.5,.08,HOLZ3,s*1.4,.98,.04); });
      box(g,3.4,2.1,.04,HOLZ3,0,2.22,.02);
      const FB=[0x8a2a24,0x2a4a8a,0x3a6a44,0xb08a30,0x7a3a8a,0xd8345a,0x2a8a8a,CREME,0xe8a030];
      Y.forEach((y,b)=>{ let x=-1.6; while(x<1.55){ const bw=.1+zufall()*.13, bh=.48+zufall()*.3; if(b===2&&x>.7) break; if(zufall()<.06){ x+=.25; continue; }
        const bk=box(g,bw,bh,.36,FB[Math.floor(zufall()*FB.length)],x+bw/2,y+.04+bh/2,.24); if(zufall()<.12) bk.rotation.z=.18; box(g,bw*.8,.04,.02,GOLD,x+bw/2,y+.04+bh*.7,.43); x+=bw+.012; } });
      /* oben rechts: Topfpflanze und kleiner Froschkönig aus Ton */
      MB.topfblume(g,1.2,3.19,.24,0xf07a9a,.8);
      ball(g,.16,0x5ab048,.82,3.34,.26,1.2,.8,1); [-1,1].forEach(s=>{ ball(g,.06,WEISS,.88,3.44,.26+s*.07); ball(g,.03,SCHWARZ,.92,3.45,.26+s*.07); }); flach(ring(g,.07,.02,GOLD,.82,3.5,.26)); } },
  { x:-6.6, z:2.0, steh:[-6.6,3.9], kasten:[3.8,1.3], treffer:[2.4,2.9,1.2], baue(g,k){ /* 3 Spinnrad mit drehendem Rad */
      strich(g,[-1.0,.75,0],[1.0,1.05,0],.11,HOLZ); [[-.9,-.4],[-.9,.4],[.85,0]].forEach(([a,c])=>strich(g,[a*1.1,0,c],[a*.85,.85,0],.07,HOLZ2));
      [-.14,.14].forEach(c=>strich(g,[-.45,.8,c],[-.45,1.65,c],.065,HOLZ2)); strich(g,[.85,1.0,0],[.85,1.8,0],.07,HOLZ2);
      /* Spinnrocken mit goldener Wolle und rosa Band */
      strich(g,[.85,1.0,0],[.85,2.7,0],.1,HOLZ2); ball(g,.14,GOLD,.85,2.76,0);
      for(let i=0;i<26;i++){ const u=i/25, a=i*2.4, ra=.1+Math.sin(u*Math.PI*.85+.25)*.18; ball(g,.13,i%3?ZOPF:0xf8dc80,.85+Math.cos(a)*ra,1.75+u*.8,Math.sin(a)*ra,1,1.15,1); }
      flach(ring(g,.29,.045,0xf07a9a,.85,2.0,0)); strich(g,[.65,1.75,.12],[-.45,2.4,.08],.016,ZOPF);
      /* Hocker daneben */
      walze(g,.3,.08,HOLZ,-1.6,.55,.3); [0,2.1,4.2].forEach(a=>strich(g,[-1.6+Math.cos(a)*.2,.52,.3+Math.sin(a)*.2],[-1.6+Math.cos(a)*.3,0,.3+Math.sin(a)*.3],.035,HOLZ2));
      const rad=lebt(g,-.45,1.65,0); ring(rad,.8,.075,HOLZ,0,0,0); ring(rad,.66,.03,HELLHOLZ,0,0,0);
      for(let i=0;i<4;i++){ const a=i*Math.PI/4; strich(rad,[-Math.cos(a)*.78,-Math.sin(a)*.78,0],[Math.cos(a)*.78,Math.sin(a)*.78,0],.035,HELLHOLZ); }
      flach(walze(rad,.15,.34,GOLD,0,0,0)); verschmelze(rad);
      k.anim.push(t=>{ rad.rotation.z=-t*1.4; }); } },
  { x:3.2, z:-7.5, steh:[3.2,-5.3], kasten:[2.4,1.4], treffer:[2.2,5.3,1.4], baue(g,k){ /* 4 Langer Wollzopf am Zopfhaken */
      walze(g,.85,.03,0xf4b8cc,.4,.02,.1);
      box(g,.8,.18,.8,HOLZ3,-.7,.09,0); walze(g,.14,4.6,HOLZ2,-.7,2.4,0); [1.2,3.0].forEach(y=>walze(g,.18,.1,HOLZ3,-.7,y,0));
      ring(g,.55,.1,HOLZ2,-.15,4.65,0,Math.PI); ball(g,.12,GOLD,-.7,4.72,0); walze(g,.05,.2,HOLZ3,.4,4.55,0); ball(g,.08,GOLD,.4,4.45,0);
      /* Zopf aus goldener Wolle, schwingt leicht */
      const z=lebt(g,.4,4.38,0);
      for(let i=0;i<24;i++){ const b=ball(z,.12,i%2?ZOPF:ZOPF2,(i%2?.05:-.05),-.1-i*.17,0,1,1.3,.9); b.rotation.z=i%2?.4:-.4; }
      [-1,1].forEach(s=>ball(z,.13,0xf07a9a,s*.15,-.2,.05,1.2,.7,.5)); ball(z,.06,0xd8345a,0,-.2,.07);
      [-1,1].forEach(s=>ball(z,.11,0xf07a9a,s*.13,-3.85,.05,1.2,.7,.5)); ball(z,.05,0xd8345a,0,-3.85,.07);
      verschmelze(z);
      /* aufgerolltes Ende auf dem Boden */
      [[.5,.08,.2],[.4,.17,.16],[.28,.25,.12]].forEach(([r,y,d])=>flach(ring(g,r,d*.6,ZOPF,.55,y,.15)));
      k.anim.push(t=>{ z.rotation.z=Math.sin(t*.9)*.025; z.rotation.x=Math.sin(t*.7+1)*.02; });
      verschmelze(g); k.verdecker(g,3.2,-7.5,1.0); } },
  { x:3.0, z:1.5, steh:[3.0,3.4], kasten:[2.0,1.6], treffer:[2.0,2.0,1.6], baue(g,k){ /* 5 Lesesessel mit rotem Buch, Tischchen mit Leuchte */
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>walze(g,.07,.24,HOLZ3,a*.72,.12,b*.56));
      box(g,1.7,.45,1.4,VEILCHEN,0,.45,0); box(g,1.3,.22,1.15,0x9a7ae8,0,.78,.1);
      box(g,1.7,1.35,.36,VEILCHEN,0,1.25,-.54); ball(g,.85,VEILCHEN,0,1.9,-.54,1,.3,.21);
      [-1,1].forEach(s=>{ box(g,.3,.62,1.4,VEILCHEN2,s*.86,.86,0); flach(walze(g,.18,1.45,VEILCHEN2,s*.86,1.18,0)); });
      [[-.4,1.5],[.4,1.5],[0,1.2],[-.4,.9],[.4,.9]].forEach(([x,y])=>ball(g,.04,GOLD,x,y,-.35));
      box(g,.5,.08,.38,ROT,0,.93,.2).rotation.y=.3; box(g,.46,.05,.34,CREME,0,.97,.2).rotation.y=.3;
      /* Tischchen rechts daneben */
      walze(g,.36,.05,HOLZ,1.45,.76,0); walze(g,.05,.72,HOLZ2,1.45,.38,0); walze(g,.24,.04,HOLZ2,1.45,.02,0);
      [[.0,.16,0x2a4a8a],[.02,.12,0x3a6a44],[-.02,.1,0xb08a30]].forEach(([d,hh,c],i)=>box(g,.42-i*.04,hh,.3,c,1.4+d,.84+i*.13,-.05).rotation.y=i*.3);
      rohr(g,.09,.13,.08,MESSING,1.6,.83,.18,10); ball(g,.15,leuchte(),1.6,1.0,.18);
      k.kreis(4.45,1.5,.45); } },
  { x:17.9, z:-6.5, dreh:-Math.PI/2, wand:'rechts', steh:[16.1,-6.5], kasten:[.9,1.8], treffer:[1.7,3.9,.7], trefferY:.9, baue(g,k){ /* 6 Turmuhr mit Pendel */
      box(g,1.1,2.1,.36,HOLZ2,0,2.0,.2); box(g,1.2,.12,.42,HOLZ3,0,.92,.22); box(g,1.2,.12,.42,HOLZ3,0,3.04,.22);
      box(g,.8,1.7,.02,0x2a1a10,0,2.0,.39);
      [-1,1].forEach(s=>box(g,.1,1.8,.14,HOLZ3,s*.45,2.0,.45)); [1.08,2.92].forEach(y=>box(g,1.0,.1,.14,HOLZ3,0,y,.45));
      const glas=mat(0xd8ecf8,{transparent:true,opacity:.22,depthWrite:false}); box(g,.84,1.74,.02,glas,0,2.0,.5);
      walze(g,.78,.36,HOLZ2,0,3.85,.2).rotation.x=Math.PI/2; ring(g,.76,.06,GOLD,0,3.85,.4);
      const zb=new THREE.Mesh(new THREE.CircleGeometry(.68,36),new THREE.MeshLambertMaterial({map:uhrBild()})); zb.position.set(0,3.85,.385); g.add(zb);
      ball(g,.6,0x8a6aa8,0,4.55,.2,1.1,.55,.5); ball(g,.12,GOLD,0,4.95,.2);
      [-1,1].forEach(s=>ball(g,.1,GOLD,s*.6,3.05,.4));
      /* Zeiger */
      const gz=lebt(g,0,3.85,.42), kz=lebt(g,0,3.85,.43);
      box(gz,.05,.5,.02,0x4a3a8a,0,.22,0); box(kz,.07,.34,.02,0x4a3a8a,0,.14,0); ball(g,.05,GOLD,0,3.85,.45);
      /* Pendel hinter dem Glas */
      const p=lebt(g,0,2.75,.44); box(p,.04,1.25,.03,GOLD,0,-.62,0); walze(p,.2,.04,GOLD,0,-1.3,0).rotation.x=Math.PI/2;
      k.anim.push(t=>{ p.rotation.z=Math.sin(t*2.6)*.32; gz.rotation.z=-t*.1; kz.rotation.z=-t*.1/12-1.2; }); } },
  { x:11.0, z:-2.5, steh:[11.0,-0.6], r:.75, treffer:[1.6,1.5,1.6], baue(g){ /* 7 Wollkorb mit Knäueln */
      rohr(g,.62,.46,.56,0xc89a52,0,.28,0,16); flach(ring(g,.62,.07,0x9a7030,0,.56,0)); flach(ring(g,.54,.04,0x9a7030,0,.26,0));
      for(let i=0;i<10;i++){ const a=i*Math.PI/5; box(g,.04,.5,.03,0xa87a3a,Math.cos(a)*.555,.28,Math.sin(a)*.555).rotation.y=-a; }
      ring(g,.55,.05,0x9a7030,0,.56,0,Math.PI);
      [[-.24,0,ROSA],[.24,.1,TUERKIS],[0,-.24,ZOPF],[.02,.22,0x9a5ac8],[-.05,.02,0xf07a9a]].forEach(([a,c,f],i)=>{ const y=.62+(i%2)*.1+(i===4?.16:0); ball(g,.22,f,a,y,c); const r=ring(g,.225,.012,WEISS,a,y,c); r.rotation.set(1+i*.4,i*.7,0); });
      /* Stricknadeln mit runden Knöpfen und ein loser Faden */
      [[.2,-.6],[.32,-.42]].forEach(([x,a],i)=>{ strich(g,[x,.7,.05],[x+.4,1.35,-.1+i*.1],.02,METALL); ball(g,.05,0xd8345a,x+.42,1.38,-.1+i*.1); ball(g,.03,METALL,x-.01,.69,.05); });
      strich(g,[-.3,.6,.45],[-.6,.02,.8],.015,ROSA); strich(g,[-.6,.02,.8],[-.2,.02,1.1],.015,ROSA); } },
  { x:14.5, z:8.5, steh:[14.5,10.3], kasten:[2.0,1.0], treffer:[2.0,2.3,1.1], baue(g){ /* 8 Schreibpult mit Feder */
      [-1,1].forEach(a=>{ box(g,.12,1.5,.12,HOLZ2,a*.8,.75,-.36); box(g,.12,1.12,.12,HOLZ2,a*.8,.56,.36); box(g,.12,.12,.84,HOLZ3,a*.8,.2,0); });
      box(g,1.66,.08,.7,HOLZ,0,.45,0); box(g,1.66,.1,.1,HOLZ3,0,1.0,.36);
      const p=gruppe(g,0,1.3,0); p.rotation.x=.44; box(p,1.85,.08,.95,HOLZ,0,0,0); box(p,1.85,.12,.07,HOLZ2,0,.07,.47);
      box(p,1.15,.016,.66,0xfffaf0,-.15,.05,0); for(let i=0;i<6;i++) box(p,.85-(i%3)*.12,.006,.025,0x6a8ad8,-.2,.062,-.22+i*.08);
      walze(p,.08,.15,0x3a4a9a,.66,.1,-.12); walze(p,.09,.02,GOLD,.66,.18,-.12);
      strich(p,[.66,.15,-.12],[.8,.66,-.24],.014,CREME); ball(p,.12,LILA,.77,.48,-.2,.3,2.1,.1).rotation.z=-.28;
      [0,1,2].forEach(i=>box(g,.5-i*.05,.09,.36,[0x8a2a24,0x2a4a8a,0x3a6a44][i],-.4,.54+i*.09,0).rotation.y=i*.2); } },
  { x:-15.2, z:-6.0, steh:[-13.1,-5.0], r:.8, treffer:[1.8,2.5,1.8], baue(g){ /* 9 Fernrohr am Fenster: Messing auf Dreibein */
      [[-.55,.5],[.55,.5],[0,-.65]].forEach(([x,z])=>{ strich(g,[x,.04,z],[0,1.45,0],.06,HOLZ2); ball(g,.1,MESSING,x,.07,z); });
      walze(g,.16,.2,MESSING,0,1.5,0); box(g,.18,.26,.18,HOLZ3,0,1.68,0);
      const f=gruppe(g,0,1.9,0); f.rotation.y=Math.PI; const r=gruppe(f,0,0,0); r.rotation.z=.22;
      const stueck=(x,l,r1,c)=>{ quer(walze(r,r1,l,c,x,0,0)); };
      stueck(-.6,.6,.11,MESSING); stueck(0,.7,.15,0x6a4ab0); stueck(.66,.66,.19,MESSING);
      [[-.9,.13],[-.34,.17],[.34,.21],[.98,.23]].forEach(([x,r1])=>stueck(x,.08,r1,0xf0c850));
      stueck(-1.0,.18,.07,DUNKEL);
      quer(walze(r,.17,.02,0x8ad0f0,1.0,0,0)); } },
  { x:-14.8, z:8.5, steh:[-14.8,10.5], r:.9, treffer:[1.9,3.4,1.9], baue(g){ /* 10 Rosenstock: Kletterrose im großen Kübel */
      rohr(g,.78,.62,.8,HOLZ,0,.4,0,18); [.15,.65].forEach(y=>walze(g,.76+(y>.5?.02:-.06),.07,METALL2,0,y,0));
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; box(g,.03,.78,.03,HOLZ2,Math.cos(a)*.72,.4,Math.sin(a)*.72).rotation.y=-a; }
      walze(g,.7,.04,0x5a3a1e,0,.79,0);
      /* Rankgitter: vier Stäbe laufen oben zusammen */
      [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>strich(g,[a*.42,.8,b*.42],[a*.06,3.15,b*.06],.035,HELLHOLZ)); ball(g,.12,HELLHOLZ,0,3.22,0);
      [1.5,2.3].forEach(y=>{ const s=.42*(1-(y-.8)/2.35)+.06; flach(ring(g,s*1.42,.025,HELLHOLZ,0,y,0)); });
      /* Ranke mit Blättern und roten Rosen */
      for(let i=0;i<44;i++){ const u=i/43, y=.95+u*2.25, w=i*.85, s=.42*(1-(y-.8)/2.35)+.12; ball(g,.13,[LAUB,LAUB3,BLATT][i%3],Math.cos(w)*s,y,Math.sin(w)*s,1.1,.6,1); }
      for(let i=0;i<16;i++){ const u=i/15, y=1.0+u*2.1, w=i*1.9+.4, s=.42*(1-(y-.8)/2.35)+.2; ball(g,.11,ROSENROT,Math.cos(w)*s,y,Math.sin(w)*s); ball(g,.06,0x9a1a3a,Math.cos(w)*(s+.07),y+.03,Math.sin(w)*(s+.07)); }
      for(let i=0;i<6;i++){ const a=i*1.05; ball(g,.15,LAUB2,Math.cos(a)*.45,.9,Math.sin(a)*.45,1.1,.6,1); ball(g,.1,ROSENROT,Math.cos(a+.5)*.5,.98,Math.sin(a+.5)*.5); } } }
];

return { titel:'Das hohe Turmzimmer', breite:B, tiefe:T, oben:['42,34,52','150,136,150','214,206,204'], baue, gegenstaende, verstecke };
})();

/* Raum 3: In der Hütte der Stadtmusikanten. Gemütliche Blockhütte im Wald: Wände aus waagerechten Rundbalken, Holzdielen,
   bunte Flickenteppiche. Draußen ist Nacht: Fenster mit Sternenhimmel, Mond und Tannen-Schatten. Drinnen warmes Licht von der
   Sternenlaterne und vom Kaminfeuer (gemütliches Feuer als Leuchten, hinter dem Kamingitter aus Stein).
   Gegenstände 1 bis 8 wie im 2D-Szenario (die vier Tiere sind selbst Gegenstände), 9 (Kamin mit Teekessel) und 10 (Schaukelstuhl) sind neu.
   Leben: der Hahn kräht und flattert, der Esel nickt und wackelt mit den Ohren, Katzen- und Hundeschwanz wedeln, das Kaminfeuer flackert,
   Dampf steigt aus dem Teekessel, der Schaukelstuhl schaukelt, eine Maus huscht über den Boden, eine Motte flattert an der Laterne.
   Ausgang: die Hintertür der Hütte (Bretter mit Z-Strebe und rundem Fenster) in der Mitte der Rückwand, Zahlenschloss rechts daneben.
   Beim Öffnen schwingt sie nach draußen auf, dahinter liegt der nächtliche Wald mit einem Weg und in der Ferne das Schloss. */
RAEUME3D.maerchenbuch[2] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, TANNE, TANNE2, STEIN, STEIN2, ROT, GRUEN, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ,
  GOLD, METALL, METALL2, DUNKEL, ROSA, LILA, TERRAKOTTA, ZAHNKUPFER, MESSING } = MB;
const B=36, T=27, H=6.2, HINTEN=-13.5;
const GRAU=0xa8a8b8, GRAU2=0x8a8a9c, MAEHNE=0x4a4a58, MAUL=0xeae2e6, FELLHUND=0xc89a6a, HUND2=0x8a5a3a, SCHNAUZE=0xe8cca4, KATZ=0xf4a040, KATZ2=0xc8741c,
  HAHN=0xd86a3a, HAHN2=0xa8482a, HALS=0xf09a4a, FEDER=0x2f8a64, FEDER2=0x1f5a7a, KAMM=0xe0282a, HEU=0xe8c85a, HEU2=0xc8a43a, TISCHTUCH=0xfbe0ea, GLUT=0xff6a20;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* fünfzackiger Stern als flache Form (Blick nach +z) */
function sternGeo(r1,r2){ const s=new THREE.Shape(); for(let i=0;i<10;i++){ const a=Math.PI/2+i*Math.PI/5, r=i%2?r2:r1, x=Math.cos(a)*r, y=Math.sin(a)*r; if(i) s.lineTo(x,y); else s.moveTo(x,y); } s.closePath(); return new THREE.ShapeGeometry(s); }
/* Bildfläche ohne Licht (Nachthimmel), Blick nach +z */
const schirm=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})); m.position.set(x,y,z); par.add(m); return m; };

/* ---------- Bilder ---------- */
/* Blockhauswand aus waagerechten Rundbalken (eine Kachel = 6 mal 6 Einheiten, 10 Balken) */
function balkenBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#24140a'; g.fillRect(0,0,512,512);
    for(let i=0;i<10;i++){ const y=i*51.2, v=Math.floor(zufall()*20)-10, f=g.createLinearGradient(0,y,0,y+51.2);
      f.addColorStop(0,'rgb('+(96+v)+','+(60+v)+','+(30+v)+')'); f.addColorStop(.35,'rgb('+(176+v)+','+(124+v)+','+(72+v)+')'); f.addColorStop(.62,'rgb('+(156+v)+','+(108+v)+','+(60+v)+')'); f.addColorStop(1,'rgb('+(72+v)+','+(44+v)+','+(20+v)+')');
      g.fillStyle=f; g.fillRect(0,y+2,512,47);
      g.fillStyle='rgba(60,30,10,.22)'; for(let j=0;j<8;j++) g.fillRect(zufall()*480,y+8+zufall()*34,40+zufall()*120,2);
      g.fillStyle='rgba(50,26,8,.45)'; for(let j=0;j<2;j++){ g.beginPath(); g.ellipse(zufall()*500,y+16+zufall()*20,8,5,0,0,7); g.fill(); } } });
}
/* Nachthimmel im Fenster: Sterne, Tannen-Schatten, mit oder ohne Mond */
function nachtBild(mond){
  return bild(256,224,(g)=>{ const v=g.createLinearGradient(0,0,0,224); v.addColorStop(0,'#0a1230'); v.addColorStop(1,'#2c4678'); g.fillStyle=v; g.fillRect(0,0,256,224);
    g.fillStyle='#fffbe0'; for(let i=0;i<46;i++){ g.beginPath(); g.arc(zufall()*256,zufall()*150,.6+zufall()*1.6,0,7); g.fill(); }
    if(mond){ g.fillStyle='rgba(255,246,200,.22)'; g.beginPath(); g.arc(176,58,36,0,7); g.fill(); g.fillStyle='#fff4c0'; g.beginPath(); g.arc(176,58,22,0,7); g.fill(); g.fillStyle='rgba(220,200,140,.5)'; g.beginPath(); g.arc(170,52,5,0,7); g.arc(184,66,4,0,7); g.fill(); }
    g.fillStyle='#0b1a26'; for(let i=0;i<9;i++){ const x=i*32+zufall()*14, h=56+zufall()*54; g.beginPath(); g.moveTo(x-20,224); g.lineTo(x,224-h); g.lineTo(x+20,224); g.fill(); }
    g.fillStyle='#08141c'; g.fillRect(0,206,256,18);
    g.fillStyle='#f4ff90'; [[40,190],[96,172],[150,196],[210,180]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,2,0,7); g.fill(); }); });
}
/* Blick durch die offene Hintertür: Nachtwald, Mond, in der Ferne das Schloss auf dem Hügel */
function waldBild(){
  return bild(512,384,(g)=>{ const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#081028'); v.addColorStop(.7,'#26407a'); v.addColorStop(1,'#3a5a8a'); g.fillStyle=v; g.fillRect(0,0,512,384);
    g.fillStyle='#fffbe0'; for(let i=0;i<90;i++){ g.beginPath(); g.arc(zufall()*512,zufall()*220,.6+zufall()*1.8,0,7); g.fill(); }
    g.fillStyle='rgba(255,246,200,.2)'; g.beginPath(); g.arc(390,80,60,0,7); g.fill(); g.fillStyle='#fff4c0'; g.beginPath(); g.arc(390,80,36,0,7); g.fill();
    g.fillStyle='#1c2e4a'; g.beginPath(); g.moveTo(0,300); g.quadraticCurveTo(140,230,256,250); g.quadraticCurveTo(380,226,512,290); g.lineTo(512,384); g.lineTo(0,384); g.fill();
    /* Schloss auf dem Hügel */
    g.fillStyle='#22304e'; g.fillRect(206,196,100,60); [[200,160,24],[288,150,26],[244,140,24]].forEach(([x,y,w])=>{ g.fillRect(x,y,w,110); g.beginPath(); g.moveTo(x-6,y); g.lineTo(x+w/2,y-34); g.lineTo(x+w+6,y); g.fill(); });
    g.fillStyle='#ffe08a'; [[210,180],[296,172],[252,162],[230,214],[270,214],[252,236]].forEach(([x,y])=>g.fillRect(x,y,7,10));
    g.fillStyle='#10202c'; g.beginPath(); g.moveTo(0,330); g.quadraticCurveTo(256,300,512,336); g.lineTo(512,384); g.lineTo(0,384); g.fill();
    g.fillStyle='#0a1620'; for(let i=0;i<14;i++){ const x=i<7?i*30:290+(i-7)*32, h=90+zufall()*80; g.beginPath(); g.moveTo(x-24,384); g.lineTo(x+4,384-h); g.lineTo(x+30,384); g.fill(); }
    g.fillStyle='#f4ff90'; [[120,330],[180,350],[330,340],[400,356],[60,356]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,2.4,0,7); g.fill(); }); });
}
/* Notentafel: zwei Notenzeilen und unten die vier Musikanten als kleine Gesichter (keine Schrift) */
function notenBild(){
  return bild(512,352,(g)=>{ g.fillStyle='#fff6e2'; g.fillRect(0,0,512,352); g.strokeStyle='#c8a070'; g.lineWidth=6; g.strokeRect(8,8,496,336);
    [54,150].forEach((y0,s)=>{ g.fillStyle='#8a7a6a'; for(let i=0;i<5;i++) g.fillRect(30,y0+i*14,452,2);
      [[0,4],[1,2],[2,5],[3,1],[4,3],[5,6],[6,2]].forEach(([j,l])=>{ const x=78+j*58, y=y0+l*7; g.fillStyle=s?'#2a4a8a':'#3a2a5a'; g.beginPath(); g.ellipse(x,y,10,7,-.35,0,7); g.fill(); g.fillRect(x+7,y-44,3,44);
        if(j%2){ g.beginPath(); g.moveTo(x+10,y-44); g.quadraticCurveTo(x+26,y-30,x+20,y-16); g.lineTo(x+10,y-34); g.fill(); } }); });
    const auge=(x,y)=>{ g.fillStyle='#1a1410'; g.beginPath(); g.arc(x,y,4,0,7); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(x+1.4,y-1.4,1.4,0,7); g.fill(); };
    const Y=284;
    /* Esel */
    g.fillStyle='#a8a8b8'; [[-14,-50],[14,-50]].forEach(([dx,dy])=>{ g.beginPath(); g.ellipse(84+dx,Y+dy,8,26,dx*.02,0,7); g.fill(); }); g.beginPath(); g.arc(84,Y,30,0,7); g.fill();
    g.fillStyle='#eae2e6'; g.beginPath(); g.ellipse(84,Y+14,18,13,0,0,7); g.fill(); auge(74,Y-8); auge(94,Y-8);
    /* Hund */
    g.fillStyle='#c89a6a'; g.beginPath(); g.arc(202,Y,30,0,7); g.fill(); g.fillStyle='#8a5a3a'; [-1,1].forEach(s=>{ g.beginPath(); g.ellipse(202+s*30,Y+4,10,22,s*.3,0,7); g.fill(); });
    g.fillStyle='#e8cca4'; g.beginPath(); g.ellipse(202,Y+12,15,11,0,0,7); g.fill(); g.fillStyle='#1a1410'; g.beginPath(); g.arc(202,Y+6,5,0,7); g.fill(); auge(192,Y-8); auge(212,Y-8);
    /* Katze */
    g.fillStyle='#f4a040'; [-1,1].forEach(s=>{ g.beginPath(); g.moveTo(320+s*26,Y-12); g.lineTo(320+s*20,Y-44); g.lineTo(320+s*4,Y-26); g.fill(); }); g.beginPath(); g.arc(320,Y,28,0,7); g.fill();
    g.fillStyle='#3a9a3a'; [-1,1].forEach(s=>{ g.beginPath(); g.ellipse(320+s*10,Y-6,5,6,0,0,7); g.fill(); }); g.fillStyle='#e07a8a'; g.beginPath(); g.moveTo(315,Y+6); g.lineTo(325,Y+6); g.lineTo(320,Y+11); g.fill();
    /* Hahn */
    g.fillStyle='#e0282a'; [[-10,-30],[0,-34],[10,-30]].forEach(([dx,dy])=>{ g.beginPath(); g.arc(436+dx,Y+dy,9,0,7); g.fill(); });
    g.fillStyle='#f09a4a'; g.beginPath(); g.arc(436,Y,27,0,7); g.fill(); g.fillStyle='#f2c14e'; g.beginPath(); g.moveTo(430,Y+2); g.lineTo(452,Y+8); g.lineTo(430,Y+14); g.fill();
    g.fillStyle='#e0282a'; g.beginPath(); g.ellipse(438,Y+22,5,8,0,0,7); g.fill(); auge(428,Y-8); auge(446,Y-8); });
}
/* Feldsteine für den Kamin */
function steinBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#5a5248'; g.fillRect(0,0,256,256);
    for(let r=0;r<6;r++) for(let c=-1;c<6;c++){ const x=c*52+(r%2)*26, y=r*43, v=Math.floor(zufall()*34)-17;
      const mal=xx=>{ g.fillStyle='rgb('+(150+v)+','+(140+v)+','+(124+v)+')'; g.beginPath(); g.ellipse(xx+26,y+21,23,18,0,0,7); g.fill(); g.fillStyle='rgba(255,250,235,.14)'; g.beginPath(); g.ellipse(xx+22,y+14,14,6,0,0,7); g.fill(); };
      mal(x); if(x<0) mal(x+256); if(x+52>256) mal(x-256); } });
}
/* runder Flickenteppich (konzentrische Ringe) */
function flickenBild(){
  const F=['#c84a3a','#e8b84a','#4a7a9a','#efe2c4','#7a9a4a','#c86a8a','#e8a050','#5a6aa8'];
  return bild(256,256,(g)=>{ g.fillStyle='#8a3a2a'; g.fillRect(0,0,256,256); for(let i=0;i<12;i++){ g.fillStyle=F[i%F.length]; g.beginPath(); g.arc(128,128,126-i*10.5,0,7); g.fill(); g.strokeStyle='rgba(60,30,20,.25)'; g.lineWidth=1.5; g.stroke(); } });
}
/* gestreifter Läufer */
function streifenBild(){
  const F=['#c84a3a','#efe2c4','#4a7a9a','#e8b84a','#7a9a4a','#efe2c4'];
  return bild(128,384,(g)=>{ g.fillStyle='#7a3a2a'; g.fillRect(0,0,128,384); for(let y=10;y<374;y+=20){ g.fillStyle=F[(y/20|0)%F.length]; g.fillRect(8,y,112,14); } g.fillStyle='#efe2c4'; for(let y=0;y<384;y+=8){ g.fillRect(0,y,4,4); g.fillRect(124,y,4,4); } });
}
/* Karostoff (Vorhänge, Decke) */
function karoBild(farbe){
  return bild(64,64,(g)=>{ g.fillStyle='#f8f2e4'; g.fillRect(0,0,64,64); g.fillStyle=farbe; g.globalAlpha=.55; g.fillRect(0,0,64,16); g.fillRect(0,32,64,16); g.fillRect(0,0,16,64); g.fillRect(32,0,16,64); g.globalAlpha=1; });
}

/* ---------- Kleinteile ---------- */
/* Fenster mit Nachthimmel, Rahmen, Fensterbrett mit Blume, Karo-Vorhänge. Blick nach +z */
function fenster(par,x,z,dreh,nacht,vorhang){
  const f=gruppe(par,x,0,z); f.rotation.y=dreh;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.7),nacht); m.position.set(0,3.15,.03); f.add(m);
  box(f,2.3,.16,.18,HOLZ3,0,4.08,.08); box(f,2.3,.16,.18,HOLZ3,0,2.22,.08); [-1,1].forEach(s=>box(f,.16,2.0,.18,HOLZ3,s*1.07,3.15,.08));
  box(f,.07,1.7,.08,HOLZ2,0,3.15,.07); box(f,2.0,.07,.08,HOLZ2,0,3.15,.07);
  box(f,2.5,.1,.42,HOLZ,0,2.1,.2); box(f,2.3,.08,.08,HOLZ2,0,2.0,.38);
  rohr(f,.14,.1,.22,TERRAKOTTA,.6,2.26,.22,10); ball(f,.14,LAUB,.6,2.46,.22,1.1,.8,1.1); [[.52,ROT],[.66,GELB],[.6,0xf07a9a]].forEach(([px,c],i)=>ball(f,.05,c,px,2.58+(i%2)*.04,.22+(i-1)*.06));
  walze(f,.03,2.9,HOLZ3,0,4.32,.3).rotation.z=Math.PI/2;
  [-1,1].forEach(s=>{ box(f,.5,2.1,.05,vorhang,s*1.3,3.22,.3); box(f,.54,.1,.07,vorhang,s*1.3,2.5,.31); });
  box(f,2.9,.32,.06,vorhang,0,4.15,.33);
  return f;
}
/* Tonkrug mit Henkel */
function krug(par,x,y,z,farbe,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); const c=farbe||BLAU;
  ball(g,.13,c,0,.14,0,1,1.15,1); walze(g,.07,.14,c,0,.3,0); walze(g,.085,.03,c,0,.37,0); kegel(g,.04,.06,c,.08,.36,0).rotation.z=-1.2;
  ring(g,.07,.018,c,-.12,.2,0); return g;
}
/* Becher mit Henkel */
function becher(par,x,y,z,farbe){ walze(par,.06,.13,farbe,x,y+.065,z); ring(par,.035,.012,farbe,x+.07,y+.07,z); }

/* ---------- Ausgang: Hintertür ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* draußen: Nachtwald mit Weg, Tannen, Glühwürmchen, Schloss in der Ferne (erst beim Öffnen sichtbar) */
  const d=gruppe(hinten,0,0,0);
  box(d,9,.1,11,0x1c3420,0,-.05,Z-5.6); box(d,1.5,.03,10,0x7a6e58,0,.01,Z-5.2);
  [[-.4,-1.2],[.3,-2.6],[-.2,-4.2],[.35,-5.8],[-.3,-7.4]].forEach(([x,dz])=>ball(d,.28,0x9a927e,x,.02,Z+dz,1.2,.15,.9));
  schirm(d,waldBild(),11,8.2,0,3.6,Z-10.8);
  MB.wiesenschmuck(d,-4,4,Z-10,Z-1.5,90,18,(x)=>Math.abs(x)>1.0);
  [[-3.4,-2.6,4.6],[3.6,-3.4,5.2],[-3.9,-6.4,5.8],[3.9,-7.6,5.4],[-2.6,-9.4,4.8],[2.4,-9.8,4.4]].forEach(([x,dz,h])=>MB.tanne(d,x,Z+dz,h,(x>0)?TANNE:TANNE2));
  [[-1.8,-3],[2.0,-5.5]].forEach(([x,dz])=>MB.busch(d,x,Z+dz,.5,LAUB3));
  const gw=basis(0xf4ff90); [[-1.6,1.2,-3.5],[1.4,.8,-4.6],[-.9,1.8,-6.2],[1.9,1.5,-7.5],[-2.2,.9,-8.3]].forEach(([x,y,dz])=>ball(d,.045,gw,x,y,Z+dz));
  d.visible=false;
  /* Türrahmen aus dunklen Balken, Schwelle, goldene Noten darüber */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>box(r,.34,3.95,.56,HOLZ3,s*1.47,1.97,Z+.02)); box(r,3.5,.42,.6,HOLZ3,0,3.95,Z+.02); box(r,2.9,.1,.62,HOLZ2,0,.05,Z+.02);
  [[-.55,4.55],[.5,4.45]].forEach(([x,y],i)=>{ ball(r,.11,GOLD,x,y,Z+.33,1.25,.85,.5); box(r,.04,.42,.05,GOLD,x+.11,y+.2,Z+.33); box(r,.16,.05,.05,GOLD,x+.18,y+.39,Z+.33).rotation.z=-.5; });
  box(r,.06,.06,.06,GOLD,0,4.9,Z+.33);
  verschmelze(r);
  /* Türblatt: Bretter, Z-Strebe, rundes Fenster mit Nachthimmel, Scharniere links */
  const s=lebt(hinten,-1.25,0,Z-.05);
  const w=gruppe(s,0,0,0);
  for(let i=0;i<5;i++) box(w,.48,3.62,.12,i%2?HOLZ:0xb8844a,.25+i*.5,1.83,0);
  box(w,2.4,.24,.07,HOLZ2,1.25,.6,.09); box(w,2.4,.24,.07,HOLZ2,1.25,3.05,.09);
  box(w,3.1,.22,.06,HOLZ2,1.25,1.82,.1).rotation.z=Math.atan2(2.45,2.1);
  ring(w,.38,.06,HOLZ3,1.25,2.45,.1); box(w,.76,.05,.05,HOLZ3,1.25,2.45,.11);
  [.6,3.05].forEach(y=>{ box(w,.9,.13,.04,DUNKEL,.45,y,.14); ball(w,.04,METALL2,.75,y,.17); }); walze(w,.05,.3,DUNKEL,0,.6,.06); walze(w,.05,.3,DUNKEL,0,3.05,.06);
  ring(w,.09,.02,GOLD,2.15,1.75,.14); ball(w,.045,GOLD,2.15,1.84,.15);
  verschmelze(w);
  const fe=new THREE.Mesh(new THREE.CircleGeometry(.36,24),new THREE.MeshBasicMaterial({map:nachtBild(true)})); fe.position.set(1.25,2.45,.065); s.add(fe);
  /* Zahlenschloss rechts neben der Tür auf einem Brett */
  const zs=gruppe(hinten,2.4,0,Z);
  box(zs,1.25,1.15,.08,HOLZ2,0,1.85,.05); box(zs,1.35,.08,.12,HOLZ3,0,2.45,.06); box(zs,1.35,.08,.12,HOLZ3,0,1.27,.06);
  const sl=MB.zahlenschloss(zs,0,1.82,.2); sl.scale.setScalar(1.2); verschmelze(zs);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',2.4,1.85,Z+.6,1.3);
  const licht=new THREE.PointLight(0xa8c0ff,0,14,1.5); licht.position.set(0,3.2,Z-3.5); sc.add(licht);
  k.kasten(0,Z+.45,3.4,1.0);
  return ausgang(k,{ name:'Hintertür', einfach:'Hinter-Tür', steh:[.3,-11.3], durch:[0,-18.4],
    treffer:{x:.6,y:2.0,z:-13.0,b:5.2,h:4.0,t:1.2}, schildOben:[0,5.3,-12.8], glanz:[2.4,1.9,-12.9],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      s.rotation.y=q*1.6; d.visible=auf>.02; licht.intensity=1.3*auf; glanz.visible=auf<.5; glanz.scale.setScalar(1.2+Math.sin((t||0)*3)*.15); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=MB.huelle(k,{ B,T,H, himmelLicht:0xffdcb0, grund:0x4a2e18, staerke:.66, sonne:0xffd8a0, sonneStaerke:.3,
    wandBild:balkenBild(), bodenBild:MB.dielenBild([150,100,58],'#2a1608'), bodenWdh:[B/6,T/6], leiste:HOLZ3, sockel:0, oeffnung:{x:0,b:2.6,h:3.7} });
  sc.background=new THREE.Color(0x0e0a10);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: Eckpfosten, Balken oben, Fenster, Regale, Kräuter, Girlande ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  [-1,1].forEach(v=>{ walze(dh,.36,H,HOLZ2,v*17.75,H/2,HINTEN+.1); [.6,1.8,3.0,4.2,5.4].forEach(y=>flach(walze(dh,.3,.5,HOLZ,v*17.75,y,HINTEN+.35))); });
  box(dh,B,.4,.4,HOLZ3,0,5.75,HINTEN+.2); [-1,1].forEach((v,i)=>box([dl,dr][i],.4,.4,T,HOLZ3,v*(B/2-.2),5.75,0));
  /* Girlande aus Trockenblumen an der Rückwand */
  { const G=[]; [[-16.5,-3.0],[3.0,16.5]].forEach(([a,b])=>{ let vor=null; for(let i=0;i<=24;i++){ const u=i/24, x=a+(b-a)*u, y=5.35-Math.sin(u*Math.PI)*.55; G.push([x,y,HINTEN+.42,.09,.09,.09,[ROT,GELB,0xf07a9a,LILA,WEISS,ORANGE][i%6]]); if(i%2) G.push([x,y-.12,HINTEN+.4,.07,.12,.04,LAUB3]);
        /* dünne Schnur, an der die Blüten hängen */
        if(vor) strich(dh,[vor[0],vor[1]+.04,HINTEN+.41],[x,y+.04,HINTEN+.41],.012,0xe8dcb4); vor=[x,y]; } });
    MB.viele(dh,GEO.sph,G); }
  /* Wandbord über der Katze mit Gläsern */
  { const q=gruppe(dh,-1.6,0,HINTEN); box(q,2.2,.08,.4,HOLZ,0,3.6,.22); [-.8,.8].forEach(x=>box(q,.06,.3,.36,HOLZ2,x,3.45,.2));
    [[-.75,ROT],[-.35,GELB],[.05,GRUEN],[.45,ORANGE],[.8,LILA]].forEach(([x,c],i)=>{ walze(q,.11,.26,0xf4ecd6,x,3.78,.22); walze(q,.12,.05,c,x,3.93,.22); if(i%2) box(q,.14,.08,.01,c,x,3.75,.335); }); }
  /* linke Wand: Regal mit Töpfen und Bechern, Stange mit Kräutersträußen */
  { const q=gruppe(dl,-B/2,0,-5.4); q.rotation.y=Math.PI/2;
    [3.0,3.9].forEach(y=>{ box(q,2.4,.08,.42,HOLZ,0,y,.22); [-1.05,1.05].forEach(x=>box(q,.06,.3,.38,HOLZ2,x,y-.16,.2)); });
    [-.8,-.3,.3,.8].forEach((x,i)=>{ if(i%2) krug(q,x,3.04,.2,[BLAU,TERRAKOTTA][i%2],.9); else becher(q,x,3.04,.2,[ROT,GELB][i/2]); });
    [-.9,-.45,0,.45,.9].forEach((x,i)=>{ walze(q,.13,.3,[0xd8c8a0,TERRAKOTTA,0xf4ecd6][i%3],x,4.09,.2); walze(q,.14,.04,[ROT,GRUEN,HOLZ3][i%3],x,4.26,.2); }); }
  { const q=gruppe(dl,-B/2,0,5.6); q.rotation.y=Math.PI/2; walze(q,.05,3.8,HOLZ2,0,4.7,.4).rotation.z=Math.PI/2; [-1.8,1.8].forEach(x=>box(q,.08,.08,.45,HOLZ3,x,4.7,.2));
    /* Kräutersträuße kopfüber: Bündel aus dünnen Stielen mit Blattkugeln, oben zusammengebunden */
    for(let i=0;i<7;i++){ const x=-1.5+i*.5, c=[LAUB,LAUB3,0x9ab89a,0x8a6a3a,LAUB2,0xb89ad8,GELB][i], stiel=i===3?0x6a4a2a:0x5a7a3a;
      walze(q,.012,.25,0xe8dcb4,x,4.55,.4); walze(q,.04,.05,0xe8dcb4,x,4.42,.4);
      [[-.1,-.02],[-.05,.06],[0,0],[.05,-.06],[.1,.03]].forEach(([dx,dz],j)=>{ const ux=x+dx, uz=.4+dz, uy=3.92+(j%2)*.08;
        strich(q,[x,4.42,.4],[ux,uy,uz],.008,stiel); ball(q,.045,c,ux,uy,uz,1,1.3,1); ball(q,.035,c,x+dx*.6,uy+.17,.4+dz*.6,1,1.3,1); ball(q,.03,c,x+dx*.3,uy+.33,.4+dz*.3); }); } }
  /* rechte Wand: Wäscheleine mit Tüchern und Socken über dem Regal (Leine zwischen zwei Holzarmen) */
  { const q=gruppe(dr,B/2,0,3.1), L=3.2; q.rotation.y=-Math.PI/2;
    [-L,L].forEach(x=>{ box(q,.1,.1,.62,HOLZ3,x,3.25,.3); ball(q,.06,HOLZ2,x,3.25,.62); });
    const yL=x=>3.25-.16*(1-(x/L)*(x/L));
    for(let i=0;i<8;i++){ const a=-L+i*L/4, b=a+L/4; strich(q,[a,yL(a),.58],[b,yL(b),.58],.012,0xe8dcb4); }
    const klammer=x=>box(q,.04,.12,.05,HELLHOLZ,x,yL(x)-.02,.6);
    [[-2.5,.62,.72,ROT,WEISS],[-.75,.72,.58,0x4a7ac8,CREME],[1.05,.58,.7,0xf07a9a,WEISS],[2.5,.55,.6,0xe8a050,0xfff3cf]].forEach(([x,w,hh,c,c2],i)=>{
      const y=yL(x), t=box(q,w,hh,.035,c,x,y-hh/2,.58); t.rotation.z=(i%2?.04:-.05);
      box(q,w+.01,.07,.04,c2,x,y-hh*.3,.585); box(q,w+.01,.07,.04,c2,x,y-hh*.7,.585); klammer(x-w*.32); klammer(x+w*.32); });
    /* zwei Paar Socken */
    [[-1.65,GELB],[.15,GRUEN]].forEach(([x,c])=>[-.13,.13].forEach(dx=>{ const y=yL(x+dx); box(q,.14,.42,.08,c,x+dx,y-.21,.58); box(q,.24,.13,.09,c,x+dx+.05,y-.4,.58); box(q,.15,.07,.09,WEISS,x+dx,y-.04,.58); klammer(x+dx); })); }
  /* rechte Wand: Hakenleiste mit Schal und Filzhut */
  { const q=gruppe(dr,B/2,0,-8.8); q.rotation.y=-Math.PI/2; box(q,2.2,.18,.08,HOLZ,0,3.6,.04); [-.7,0,.7].forEach(x=>flach(walze(q,.04,.22,HOLZ3,x,3.6,.15)));
    box(q,.3,1.4,.05,ROT,-.7,2.95,.14); box(q,.3,.1,.06,WEISS,-.7,2.6,.16); box(q,.3,.1,.06,WEISS,-.7,2.9,.16);
    walze(q,.32,.05,0x5a4a6a,.7,3.42,.32).rotation.x=-1.3; walze(q,.2,.28,0x5a4a6a,.7,3.48,.18).rotation.x=-1.3; ring(q,.2,.03,ROT,.7,3.48,.26).rotation.x=Math.PI/2-1.3; }
  const NACHT=new THREE.MeshBasicMaterial({map:nachtBild(false)}), MOND=new THREE.MeshBasicMaterial({map:nachtBild(true)});
  const KARO=new THREE.MeshLambertMaterial({map:karoBild('#c83a3a')});
  fenster(dh,-12.4,HINTEN,0,NACHT,KARO); fenster(dh,10.4,HINTEN,0,MOND,KARO);
  fenster(dl,-B/2,-9.2,Math.PI/2,MOND,KARO); fenster(dl,-B/2,9.0,Math.PI/2,NACHT,KARO); fenster(dr,B/2,8.6,-Math.PI/2,NACHT,KARO);
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* ---------- Teppiche (flach, nicht fest) ---------- */
  { const rund=new THREE.Mesh(new THREE.CircleGeometry(3.1,40),new THREE.MeshLambertMaterial({map:flickenBild()})); rund.rotation.x=-Math.PI/2; rund.position.set(0,.022,.6); rund.receiveShadow=true; sc.add(rund);
    const oval=new THREE.Mesh(new THREE.CircleGeometry(1.5,32),new THREE.MeshLambertMaterial({map:flickenBild()})); oval.rotation.x=-Math.PI/2; oval.scale.set(.8,1.4,1); oval.position.set(-14.2,.022,-.5); oval.receiveShadow=true; sc.add(oval);
    const oval2=new THREE.Mesh(oval.geometry,oval.material); oval2.rotation.x=-Math.PI/2; oval2.scale.set(1.35,.95,1); oval2.position.set(-6,.022,9.2); oval2.receiveShadow=true; sc.add(oval2);
    const lauf=new THREE.Mesh(new THREE.PlaneGeometry(1.6,4.6),new THREE.MeshLambertMaterial({map:streifenBild()})); lauf.rotation.x=-Math.PI/2; lauf.position.set(0,.021,-10.6); lauf.receiveShadow=true; sc.add(lauf);
    /* zweiter Läufer vorn in der Mitte, leicht schräg (flach, kein Hindernis) */
    const lauf2=new THREE.Mesh(new THREE.PlaneGeometry(1.7,4.8),lauf.material); lauf2.rotation.set(-Math.PI/2,0,.12); lauf2.position.set(-1,.021,8.4); lauf2.receiveShadow=true; sc.add(lauf2); }

  /* ---------- Möbel und Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  /* Brennholzstapel neben dem Kamin (Stämme längs der Wand) */
  { const X=-17.1, Z0=3.7; [[0,4],[1,3],[2,2]].forEach(([r,n])=>{ for(let i=0;i<n;i++){ const x=X-(n-1)*.15+i*.3, y=.15+r*.26; flach(walze(v,.14,1.4,HOLZ2,x,y,Z0)); flach(walze(v,.12,.02,HELLHOLZ,x,y,Z0+.71)); } });
    k.kasten(X,Z0,1.2,1.6); }
  /* große Grünpflanze in der hinteren linken Ecke */
  { const q=gruppe(v,-16.6,0,-12.3); rohr(q,.42,.32,.6,TERRAKOTTA,0,.3,0,14); walze(q,.36,.03,0x5a3a1e,0,.6,0);
    [[0,1.6,0,.5,0],[-.35,1.25,.15,.38,1],[.35,1.3,-.1,.4,2],[.1,1.1,.35,.32,1],[-.1,2.0,-.1,.32,2]].forEach(e=>ball(q,e[3],[LAUB,LAUB2,LAUB3][e[4]],e[0],e[1],e[2],1,.85,1));
    strich(q,[0,.6,0],[0,1.5,0],.05,HOLZ2); k.kreis(-16.6,-12.3,.6); }
  /* Besen in der Ecke */
  { strich(v,[-17.35,.35,-10.6],[-17.75,2.6,-10.7],.035,HELLHOLZ); const bs=kegel(v,.22,.55,HEU2,-17.3,.27,-10.6); bs.rotation.z=.15; k.kreis(-17.4,-10.6,.35); }
  /* Geschirrschrank hinten rechts (geschlossene Türen unten, Krüge und Becher oben) */
  { const q=gruppe(v,15.1,0,-12.95); box(q,2.6,1.2,.9,HOLZ,0,.6,0); [-.62,.62].forEach(x=>{ box(q,1.1,.9,.04,HOLZ2,x,.62,.46); ball(q,.05,MESSING,x+(x<0?.4:-.4),.62,.5); });
    box(q,2.7,.08,1.0,HOLZ2,0,1.24,0); box(q,2.6,1.4,.06,HOLZ2,0,1.95,-.42); [-1.27,1.27].forEach(x=>box(q,.08,1.4,.5,HOLZ,x,1.95,-.2)); box(q,2.7,.1,.6,HOLZ,0,2.66,-.18); box(q,2.6,.06,.45,HOLZ,0,1.95,-.2);
    krug(q,-.9,1.28,-.15,BLAU); krug(q,.2,1.28,-.15,TERRAKOTTA,.9); becher(q,-.4,1.28,-.1,GELB); becher(q,.75,1.28,-.1,ROT); becher(q,-.6,1.98,-.2,GRUEN); krug(q,.5,1.98,-.2,0xf4ecd6,.8); becher(q,1.0,1.98,-.2,BLAU);
    MB.topfblume(q,0,2.71,-.18,undefined,.8); k.kasten(15.1,-12.95,2.8,1.0); }
  /* kleiner Beistelltisch mit Teetasse neben dem Schaukelstuhl */
  { const q=gruppe(v,-13.9,0,3.1); walze(q,.36,.06,HOLZ,0,.66,0); walze(q,.05,.62,HOLZ2,0,.33,0); walze(q,.22,.05,HOLZ2,0,.03,0);
    walze(q,.14,.02,WEISS,0,.7,0); walze(q,.06,.08,WEISS,0,.75,0); ring(q,.03,.01,WEISS,.07,.75,0); k.kreis(-13.9,3.1,.42); }
  /* Topfblumen vorn und an den Seiten, Milchkanne */
  [[-16.4,11.4,1.4,ROT],[-15.4,12.1,1.1,GELB],[16.2,11.6,1.4,0xf07a9a],[16.8,1.8,1.2,LILA]].forEach(([x,z,s,c])=>{ MB.topfblume(v,x,0,z,c,s); k.kreis(x,z,.32*s); });
  { const q=gruppe(v,15.2,0,12.2); walze(q,.26,.6,METALL,0,.3,0); kegel(q,.26,.25,METALL,0,.72,0); walze(q,.1,.16,METALL,0,.9,0); walze(q,.13,.04,METALL2,0,.99,0); ring(q,.12,.02,METALL2,0,1.05,0); [.15,.45].forEach(y=>walze(q,.27,.03,METALL2,0,y,0)); k.kreis(15.2,12.2,.35); }
  /* Hocker vorn links */
  { const q=gruppe(v,-12.6,0,11.6); walze(q,.32,.08,HOLZ,0,.5,0); [0,1,2].forEach(i=>{ const a=i*2.094; strich(q,[Math.cos(a)*.2,.48,Math.sin(a)*.2],[Math.cos(a)*.32,0,Math.sin(a)*.32],.035,HOLZ2); }); k.kreis(-12.6,11.6,.38); }
  /* niedriges offenes Regal an der rechten Wand: zwei Bretter mit Töpfen, Tassen und Tellern */
  { const q=gruppe(v,17.45,0,3.4); box(q,.06,1.0,1.7,HOLZ2,.37,.5,0); [-.82,.82].forEach(z=>box(q,.7,1.0,.06,HOLZ,0,.5,z));
    [.06,.5,.98].forEach(y=>box(q,.72,.06,1.7,HOLZ,0,y,0));
    [[-.5,TERRAKOTTA,.16],[.05,0xd8c8a0,.2],[.55,BLAU,.14]].forEach(([z,c,r])=>{ walze(q,r,.26,c,-.02,.22,z); walze(q,r+.02,.03,c,-.02,.36,z); });
    becher(q,-.12,.53,-.55,ROT); becher(q,.05,.53,-.3,GELB); becher(q,-.1,.53,-.05,GRUEN); krug(q,-.02,.53,.5,TERRAKOTTA,.85);
    [[-.55,WEISS],[.15,0xe8f0f8]].forEach(([z,c])=>{ walze(q,.16,.03,c,.1,1.03,z); walze(q,.16,.03,c,.1,1.06,z); });
    becher(q,-.08,1.01,.6,0x4a7ac8);
    k.kasten(17.45,3.4,.9,1.8); }
  /* Bank mit Kissen rechts vorn (Lehne zur Wand, Blick in den Raum) */
  { const q=gruppe(v,14.1,0,6.0); box(q,.56,.08,2.2,HOLZ,0,.48,0); [-.95,.95].forEach(z=>box(q,.5,.46,.08,HOLZ2,0,.23,z));
    box(q,.08,.08,2.0,HOLZ2,0,.15,0); [-1.02,1.02].forEach(z=>box(q,.08,1.05,.08,HOLZ2,.27,.62,z)); const le=box(q,.06,.42,2.1,HOLZ,.29,.9,0); le.rotation.z=-.08;
    [[-.72,ROT],[0,GELB],[.72,0x4a7ac8]].forEach(([z,c])=>box(q,.48,.1,.68,c,-.02,.57,z));
    [[-.4,0xf07a9a],[.45,GRUEN]].forEach(([z,c])=>{ const ki=ball(q,.26,c,.12,.85,z,.4,1,1.15); ki.rotation.z=-.25; ball(q,.04,WEISS,-.0,.85,z); });
    k.kasten(14.1,6.0,.75,2.3); }
  /* Futtertrog für den Esel mit Heu und zwei Möhren */
  { const q=gruppe(v,-4.75,0,-5.85); [-.5,.5].forEach(x=>[-1,1].forEach(s=>box(q,.08,.42,.08,HOLZ2,x,.21,s*.17)));
    box(q,1.3,.06,.32,HOLZ,0,.42,0); [-1,1].forEach(s=>{ const w=box(q,1.3,.32,.05,HOLZ,0,.57,s*.2); w.rotation.x=s*.35; box(q,.06,.36,.56,HOLZ2,s*.66,.58,0); });
    ball(q,.5,HEU2,0,.6,0,1.2,.16,.38);
    for(let i=0;i<16;i++){ const st=box(q,.28+zufall()*.18,.014,.02,i%2?HEU:HEU2,(zufall()-.5)*1.1,.66+zufall()*.06,(zufall()-.5)*.3); st.rotation.set(0,zufall()*3,(zufall()-.5)*.5); }
    [[-.25,.05],[.2,-.06]].forEach(([x,z],i)=>{ const wd=i?.5:-.4, m=kegel(q,.045,.24,ORANGE,x,.72,z); m.rotation.z=Math.PI/2; m.rotation.y=wd; ball(q,.04,LAUB,x+Math.cos(wd)*.13,.72,z-Math.sin(wd)*.13,1.3,.8,1.3); });
    k.kasten(-4.75,-5.85,1.4,.6); }
  /* kleines offenes Fass voller roter Äpfel */
  { const q=gruppe(v,16.0,0,9.5); rohr(q,.36,.3,.5,HOLZ,0,.25,0,14,true); walze(q,.3,.03,HOLZ2,0,.02,0); walze(q,.33,.03,0x7a2a1a,0,.44,0);
    [.08,.42].forEach(y=>ring(q,y<.2?.31:.355,.025,METALL2,0,y,0).rotation.x=Math.PI/2);
    const A=[[0,.6,0]]; for(let i=0;i<7;i++){ const a=i*.9; A.push([Math.cos(a)*.21,.53,Math.sin(a)*.21]); } [[.1,.66,.08],[-.09,.65,-.07],[.02,.64,-.12]].forEach(p=>A.push(p));
    A.forEach(([x,y,z],i)=>{ ball(q,.1,i%3?ROT:0xc8302a,x,y,z); box(q,.012,.05,.012,HOLZ3,x,y+.11,z); });
    ball(q,.1,ROT,.42,.1,.22); ball(q,.1,0xc8302a,.36,.1,-.3); k.kreis(16.0,9.5,.48); }
  /* zweite Sitzecke links vorn: runder Tisch, zwei Hocker (einer mit Kissen), Becher und Blumentopf */
  { const q=gruppe(v,-6,0,9.2); walze(q,.6,.06,HOLZ,0,.74,0); walze(q,.07,.7,HOLZ2,0,.37,0); [0,1].forEach(i=>box(q,.9,.06,.1,HOLZ2,0,.03,0).rotation.y=i*Math.PI/2);
    MB.topfblume(q,0,.77,0,GELB,.6); becher(q,.32,.77,.16,ROT); becher(q,-.3,.77,-.14,0x4a7ac8);
    [-1.15,1.15].forEach((x,j)=>{ walze(q,.3,.08,HOLZ,x,.5,0); [0,1,2].forEach(i=>{ const a=i*2.094+j; strich(q,[x+Math.cos(a)*.18,.48,Math.sin(a)*.18],[x+Math.cos(a)*.29,0,Math.sin(a)*.29],.035,HOLZ2); });
      if(j) ball(q,.26,0x4a7ac8,x,.6,0,1,.3,1); });
    k.kreis(-6,9.2,.65); k.kreis(-7.15,9.2,.36); k.kreis(-4.85,9.2,.36); }
  /* Stroh auf dem Boden bei Hund und Hahn */
  { const S=[]; [[7.4,-6.5,2.2],[4.4,-10.8,1.6]].forEach(([cx,cz,w])=>{ for(let i=0;i<40;i++){ const x=cx+(zufall()-.5)*w*1.6, z=cz+(zufall()-.5)*2.0; S.push([x,.02,z,.25+zufall()*.2,.015,.02,i%2?HEU:HEU2,zufall()*3]); } }); MB.viele(v,GEO.box,S); }
  verschmelze(v);

  /* ---------- Licht: zwei warme Grundlichter (mit Kamin, Laterne und Tür fünf Punktlichter) ---------- */
  [[6,4.6,-4.5,.6,20],[-1,4.6,5,.5,20]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffd0a0,i,d,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben: Maus ---------- */
  maeuschen(k,[[-10,10.8],[-4.5,11.9],[-1.5,10.8],[-2.6,7.4],[-9.2,7.3]],1.3,0);

  return { tuer, start:[0,3] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-14.6,-12.2],[-10.0,-11.8],[-5.4,-12.2],[6.8,-12.0],[12.4,-10.4],[16.4,-7.4],[11.8,-3.6],[-4.4,-5.0],[-1.4,-7.4],[5.4,-6.6],
  [-15.2,-6.2],[-11.0,-1.4],[-4.8,-1.2],[13.6,0.8],[-16.2,7.0],[-8.6,5.8],[3.4,3.4],[12.2,9.6],[-2.6,12.0],[5.6,11.6]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-7.5, z:HINTEN, wand:'hinten', steh:[-7.5,-11.5], treffer:[1.5,2.4,1.4], trefferY:2.5, baue(g,k){ /* 1 Sternenlaterne */
      box(g,.32,.55,.06,DUNKEL,0,4.75,.04); flach(walze(g,.035,.85,DUNKEL,0,4.9,.45)); ball(g,.05,DUNKEL,0,4.9,.88);
      const sb=ring(g,.16,.02,DUNKEL,0,4.7,.3); sb.rotation.y=Math.PI/2;
      walze(g,.012,.45,DUNKEL,0,4.655,.85);
      const lan=gruppe(g,0,3.55,.85), GL=mat(0xffe9a0,{emissive:0xd8a040});
      hell(rohr(lan,.3,.3,.72,GL,0,0,0,6)); walze(lan,.34,.06,DUNKEL,0,-.39,0); walze(lan,.33,.05,DUNKEL,0,.38,0);
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; walze(lan,.02,.76,DUNKEL,Math.cos(a)*.3,0,Math.sin(a)*.3); }
      kegel(lan,.4,.34,DUNKEL,0,.58,0); ball(lan,.06,GOLD,0,.78,0); ring(lan,.07,.015,DUNKEL,0,.86,0); ball(lan,.06,DUNKEL,0,-.47,0);
      const ST=sternGeo(.18,.075), SM=mat(GOLD,{emissive:0x8a6010,side:THREE.DoubleSide});
      for(let i=0;i<6;i++){ const a=i*Math.PI/3, m=new THREE.Mesh(ST,SM); m.position.set(Math.cos(a)*.285,0,Math.sin(a)*.285); m.rotation.y=Math.atan2(Math.cos(a),Math.sin(a)); lan.add(m); }
      /* kleine goldene Sterne baumeln am Arm */
      const baumel=[[-.0,.35,.42],[.0,.62,.62]].map(([x,lz,lang])=>{ const b=lebt(g,x,4.88,lz); walze(b,.006,lang,0xe8dcb4,0,-lang/2,0); const m=new THREE.Mesh(sternGeo(.15,.062),SM); m.position.set(0,-lang-.12,0); b.add(m); return b; });
      const gl=schein(g,'rgba(255,220,130,.7)',0,3.55,.85,2.0);
      const L=new THREE.PointLight(0xffd890,.7,11,1.5); L.position.set(-7.5,3.5,HINTEN+1.0); k.scene.add(L);
      const motte=MB.falter(k,-7.5,3.7,HINTEN+1.5,0xf0e6c8,.7,.55); motte.scale.setScalar(.45);
      k.anim.push(t=>{ L.intensity=.7+Math.sin(t*2.3)*.05; const s=2.0+Math.sin(t*2.3)*.08; gl.scale.set(s,s,1); baumel.forEach((b,i)=>{ b.rotation.y=t*(i?.9:-1.2); b.rotation.z=Math.sin(t*1.4+i)*.08; }); });
      ohneSchatten(g); } },
  { x:4.4, z:-10.8, steh:[4.4,-8.9], kasten:[2.6,.8], treffer:[2.6,2.9,1.0], baue(g,k){ /* 2 Hahn auf der Stange */
      [-1,1].forEach(s=>{ strich(g,[s*1.05,0,.4],[s*1.05,1.5,0],.055,HOLZ2); strich(g,[s*1.05,0,-.4],[s*1.05,1.5,0],.055,HOLZ2); strich(g,[s*1.05,.5,.27],[s*1.05,.5,-.27],.04,HOLZ3); });
      quer(walze(g,.075,2.4,HOLZ,0,1.55,0)); [-1,1].forEach(s=>ball(g,.09,HOLZ,s*1.2,1.55,0));
      const hh=lebt(g,.05,1.62,0); hh.rotation.y=-.45;
      const hk=gruppe(hh,0,0,0);
      ball(hk,.28,HAHN,0,.4,0,1.25,1,.9); ball(hk,.2,HAHN2,.18,.33,0,1,1.1,.9); ball(hk,.15,HALS,.22,.63,0,.9,1.3,.9); ball(hk,.17,0xf0a040,-.08,.58,0,1.3,.55,.95);
      [[.44,FEDER,-.07,0],[.37,FEDER2,0,.12],[.3,FEDER,.07,.24],[.4,FEDER2,.02,-.1]].forEach(([rr,c,z,dr])=>{ const f=ring(hk,rr,.05,c,-.32,.42,z,Math.PI*.8); f.rotation.z=Math.PI*.3+dr; });
      [-1,1].forEach(s=>{ walze(hk,.03,.3,GOLD,.02,.1,s*.08); box(hk,.18,.03,.04,GOLD,.07,-.04,s*.08); box(hk,.12,.03,.04,GOLD,-.04,-.04,s*.08); });
      verschmelze(hk);
      const kopf=lebt(hh,.3,.8,0), kh=gruppe(kopf,0,0,0);
      ball(kh,.14,HALS,0,0,0); [[-.06,.14],[.02,.17],[.1,.14]].forEach(([x,y])=>ball(kh,.06,KAMM,x,y,0,.8,1.2,.5));
      kegel(kh,.045,.14,GOLD,.17,-.0,0).rotation.z=-Math.PI/2; ball(kh,.05,KAMM,.1,-.12,0,.6,1.3,.5);
      [-1,1].forEach(s=>{ ball(kh,.036,WEISS,.07,.04,s*.11); ball(kh,.022,SCHWARZ,.09,.045,s*.135); });
      verschmelze(kh);
      const sn=gruppe(kopf,.12,-.035,0); kegel(sn,.032,.11,0xe8a830,.05,0,0).rotation.z=-Math.PI/2;
      const fl=[-1,1].map(s=>{ const f=lebt(hh,0,.58,s*.24); ball(f,.2,HAHN2,-.05,-.13,0,1.3,.7,.28); verschmelze(f); return [f,s]; });
      k.anim.push(t=>{ const c=t%7, kr=c<1.5?Math.sin(c/1.5*Math.PI):0, ruh=1-kr;
        kopf.rotation.z=kr*.55+ruh*Math.sin(t*1.3)*.08; kopf.rotation.y=ruh*Math.sin(t*.7)*.25; sn.rotation.z=-kr*.5;
        fl.forEach(([f,s])=>f.rotation.x=-s*(.05+kr*.9*Math.abs(Math.sin(t*16)))); hh.position.y=1.62+kr*.06; }); } },
  { x:-6.8, z:-5.8, dreh:-.35, steh:[-6.8,-3.6], kasten:[2.8,1.4], treffer:[2.8,2.5,1.4], baue(g,k){ /* 3 Esel mit Laute */
      const E=gruppe(g,-.3,0,0);
      ball(E,.55,GRAU,0,1.2,0,1.55,.82,.8); ball(E,.42,0xd8d8e2,.05,1.0,0,1.5,.6,.78);
      [[.55,.22],[.55,-.22],[-.55,.22],[-.55,-.22]].forEach(([x,z])=>{ walze(E,.1,.95,GRAU2,x,.55,z); walze(E,.12,.12,0x3a3036,x,.06,z); });
      strich(E,[.6,1.35,0],[.95,1.85,0],.22,GRAU); ball(E,.24,GRAU,.62,1.38,0);
      for(let i=0;i<5;i++) ball(E,.08,MAEHNE,.52+i*.1,1.56+i*.11,0,1,1.4,.55);
      /* Laute hängt am Band an der Seite des Esels */
      const L=gruppe(E,.3,1.0,.5); L.rotation.z=-1.0;
      ball(L,.3,0xd8984a,0,0,0,1,1.25,.42); ball(L,.07,0x3a2010,0,.06,.12,1,1,.2); ring(L,.09,.015,0x7a4a1a,0,.06,.125);
      box(L,.09,.75,.05,HOLZ2,0,.62,.08); box(L,.12,.22,.06,HOLZ3,.05,1.06,.06).rotation.z=-.5; box(L,.06,.95,.01,0xf0e0b0,0,.42,.135); box(L,.16,.05,.04,HOLZ3,0,-.2,.13);
      strich(E,[.85,1.7,.18],[.45,1.45,.5],.025,ROT); strich(E,[.85,1.7,.18],[.05,.82,.52],.025,ROT);
      const sw=lebt(E,-.84,1.3,0); strich(sw,[0,0,0],[-.15,-.45,0],.05,GRAU2); ball(sw,.09,MAEHNE,-.17,-.56,0,.8,1.5,.8); verschmelze(sw);
      const kopf=lebt(E,.98,1.88,0), ks=gruppe(kopf,0,0,0);
      ball(ks,.24,GRAU,.18,-.03,0,1.45,.95,.85); ball(ks,.19,MAUL,.48,-.13,0,1,.9,.9); [-1,1].forEach(s=>{ ball(ks,.03,0x5a5060,.64,-.1,s*.07); ball(ks,.058,WEISS,.24,.08,s*.17); ball(ks,.036,SCHWARZ,.27,.09,s*.2); ball(ks,.012,WEISS,.285,.105,s*.218); });
      ball(ks,.1,MAEHNE,.02,.2,0,1,.8,.8);
      verschmelze(ks);
      const ohr=[-1,1].map(s=>{ const o=lebt(kopf,0,.15,s*.1); kegel(o,.075,.5,GRAU,0,.25,0); kegel(o,.04,.36,0xe8b0bc,.03,.22,0); verschmelze(o); return [o,s]; });
      k.anim.push(t=>{ kopf.rotation.z=-.12+Math.sin(t*1.5)*.15; ohr.forEach(([o,s])=>{ o.rotation.x=s*(.35+Math.sin(t*2.2+s)*.12); o.rotation.z=-.25; }); sw.rotation.x=Math.sin(t*1.7)*.3; }); } },
  { x:-3.2, z:-9.6, r:.62, steh:[-3.2,-7.7], treffer:[1.3,2.2,1.3], baue(g,k){ /* 4 Katze auf dem Fass */
      walze(g,.46,1.0,HOLZ,0,.55,0); ball(g,.53,HOLZ,0,.55,0,1,1.0,1); [.22,.88].forEach(y=>walze(g,.535,.07,METALL2,0,y,0)); walze(g,.47,.04,HOLZ2,0,1.08,0);
      for(let i=0;i<8;i++){ const a=i*Math.PI/4; box(g,.02,.9,.02,HOLZ3,Math.cos(a)*.535,.55,Math.sin(a)*.535); }
      walze(g,.38,.08,0x6a5ac8,0,1.13,0); [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.78; ball(g,.04,GOLD,Math.cos(a)*.38,1.13,Math.sin(a)*.38); });
      const c=gruppe(g,0,1.17,0);
      ball(c,.24,KATZ,0,.3,0,1,1.25,.95); ball(c,.15,CREME,0,.32,.14,1,1.3,.7);
      [-1,1].forEach(s=>{ ball(c,.13,KATZ,s*.15,.14,-.02,1,.9,1.3); ball(c,.07,CREME,s*.08,.04,.2,1,.7,1.3); });
      [.2,.32,.44].forEach(y=>ball(c,.12,KATZ2,0,y,-.13,1.6,.25,.5));
      const kopf=lebt(c,0,.68,.03), kk=gruppe(kopf,0,0,0);
      ball(kk,.2,KATZ,0,0,0,1.1,1,1); ball(kk,.09,CREME,0,-.07,.15,1.2,.8,.8); ball(kk,.028,0xe0707a,0,-.02,.2);
      [-1,1].forEach(s=>{ const o=kegel(kk,.08,.16,KATZ,s*.12,.2,0); o.rotation.z=-s*.3; const o2=kegel(kk,.045,.1,0xf0a0a8,s*.115,.19,.04); o2.rotation.z=-s*.3;
        ball(kk,.045,0x6fd05a,s*.08,.04,.16); ball(kk,.022,SCHWARZ,s*.08,.04,.2,.5,1.3,.5); ball(kk,.01,WEISS,s*.08+.01,.06,.21);
        [-.03,.02].forEach(hy=>strich(kk,[s*.06,-.06,.19],[s*.3,-.06+hy,.16],.005,WEISS)); });
      verschmelze(kk);
      const sw=lebt(c,0,.08,-.2); strich(sw,[0,0,0],[0,.08,-.25],.05,KATZ); strich(sw,[0,.08,-.25],[.04,.4,-.3],.045,KATZ); ball(sw,.06,KATZ2,.04,.43,-.3); verschmelze(sw);
      k.anim.push(t=>{ sw.rotation.z=Math.sin(t*2.1)*.4; sw.rotation.x=Math.sin(t*1.3)*.15; kopf.rotation.y=Math.sin(t*.6)*.35; kopf.rotation.z=Math.sin(t*.9)*.08; }); } },
  { x:3.2, z:-4.2, r:.75, steh:[3.2,-2.3], treffer:[1.5,1.4,1.5], baue(g){ /* 5 Musikantentrommel */
      walze(g,.55,.72,ROT,0,.46,0); walze(g,.585,.08,GOLD,0,.12,0); walze(g,.585,.08,GOLD,0,.8,0); walze(g,.54,.02,CREME,0,.85,0);
      for(let i=0;i<10;i++){ const a=i*Math.PI/5, b=a+Math.PI/10; strich(g,[Math.cos(a)*.57,.76,Math.sin(a)*.57],[Math.cos(b)*.57,.16,Math.sin(b)*.57],.014,GOLD); strich(g,[Math.cos(b)*.57,.16,Math.sin(b)*.57],[Math.cos(a+Math.PI/5)*.57,.76,Math.sin(a+Math.PI/5)*.57],.014,GOLD); }
      [[.5,.05],[-.6,-.08]].forEach(([dr,dz])=>{ const st=walze(g,.025,.78,HOLZ,0,.9,dz); st.rotation.set(0,dr,Math.PI/2); const cx=Math.cos(dr)*.39, cz=-Math.sin(dr)*.39; ball(g,.055,CREME,cx,.9,dz+cz); ball(g,.055,CREME,-cx,.9,dz-cz); });
      /* kleines Horn lehnt an der Trommel */
      const hn=gruppe(g,.72,.18,.25); hn.rotation.set(0,-.5,.25); quer(walze(hn,.035,.5,MESSING,0,0,0)); quer(rohr(hn,.04,.16,.2,MESSING,-.32,0,0,14,true)); ring(hn,.08,.02,MESSING,.1,.06,0).rotation.y=Math.PI/2; ball(hn,.04,MESSING,.27,0,0); } },
  { x:B/2, z:-2.5, wand:'rechts', dreh:-Math.PI/2, steh:[16.0,-2.5], kasten:[.8,3.1], treffer:[3.0,2.3,.5], trefferY:1.85, baue(g){ /* 6 Notentafel */
      box(g,3.0,2.2,.1,HOLZ2,0,3.0,.06); MB.tafel(g,notenBild(),2.6,1.78,0,3.0,.12);
      box(g,3.1,.1,.14,HOLZ3,0,4.12,.08); box(g,3.1,.1,.14,HOLZ3,0,1.88,.08); [-1.5,1.5].forEach(x=>box(g,.1,2.3,.14,HOLZ3,x,3.0,.08));
      [-1.15,1.15].forEach(x=>{ ball(g,.05,MESSING,x,3.95,.14); strich(g,[x,4.16,.08],[0,4.7,.06],.012,0xe8dcb4); }); ball(g,.06,METALL2,0,4.72,.06);
      box(g,1.4,.07,.22,HOLZ,0,1.75,.14); [-.45,-.15].forEach((x,i)=>walze(g,.025,.18,[ROT,BLAU][i],x,1.8,.2).rotation.z=Math.PI/2);
      ohneSchatten(g); } },
  { x:7.4, z:-6.5, steh:[7.4,-4.4], kasten:[2.5,1.3], treffer:[2.4,2.0,1.3], baue(g,k){ /* 7 Hund auf dem Heuballen */
      box(g,2.2,.85,1.15,HEU,0,.43,0); [-.55,.55].forEach(x=>box(g,.05,.87,1.17,0xb8742a,x,.43,0));
      { const S=[]; for(let i=0;i<70;i++){ const seite=i%3; if(seite===0) S.push([(zufall()-.5)*2.1,.2+zufall()*.6,.585,.3+zufall()*.25,.02,.01,i%2?HEU2:0xf4dc78,0,0,(zufall()-.5)*.6]);
          else if(seite===1) S.push([(zufall()-.5)*2.1,.86,(zufall()-.5)*1.1,.3+zufall()*.2,.012,.02,i%2?HEU2:0xf4dc78,zufall()*3]);
          else S.push([(zufall()-.5)*2.5,.015,(zufall()-.5)*1.6+.2,.3+zufall()*.2,.012,.02,HEU2,zufall()*3]); } MB.viele(g,GEO.box,S); }
      const d=gruppe(g,0,.85,0);
      ball(d,.3,FELLHUND,0,.24,0,1.6,.72,.95); ball(d,.22,FELLHUND,-.32,.22,.1,1.2,.9,1); ball(d,.2,SCHNAUZE,.25,.2,.12,1.2,.7,.8);
      [-1,1].forEach(s=>ball(d,.09,SCHNAUZE,.66,.07,s*.15,1.8,.6,.8)); ball(d,.09,FELLHUND,-.18,.07,.32,1.8,.6,.8);
      ball(d,.12,HUND2,-.05,.4,0,1.6,.5,.9);
      const kopf=lebt(d,.52,.5,0), kh=gruppe(kopf,0,0,0); kopf.rotation.y=-.65;
      ball(kh,.2,FELLHUND,0,0,0,1.1,1,1); ball(kh,.12,SCHNAUZE,.2,-.06,0,1.3,.8,.9); ball(kh,.045,SCHWARZ,.34,-.03,0); ball(kh,.04,0xe8707a,.27,-.15,.03,.7,.3,.6);
      [-1,1].forEach(s=>{ ball(kh,.035,SCHWARZ,.13,.07,s*.1); ball(kh,.012,WEISS,.155,.085,s*.11); ball(kh,.11,HUND2,-.02,.0,s*.19,.6,1.4,.45); });
      verschmelze(kh);
      /* Schwanz: gebogen aus zwei Stücken in Fellfarbe, dicht am Körper */
      const sw=lebt(d,-.56,.32,0); strich(sw,[0,0,0],[-.15,.1,0],.06,FELLHUND); ball(sw,.06,FELLHUND,-.15,.1,0); strich(sw,[-.15,.1,0],[-.2,.3,0],.05,FELLHUND); ball(sw,.05,HUND2,-.2,.31,0); verschmelze(sw);
      verschmelze(d);
      k.anim.push(t=>{ sw.rotation.y=Math.sin(t*9)*.6; kopf.rotation.z=Math.sin(t*.9)*.08; kopf.rotation.x=Math.sin(t*.6)*.1; }); } },
  { x:5.0, z:6.0, steh:[5.0,8.6], kasten:[4.4,2.7], treffer:[3.4,1.8,2.2], baue(g){ /* 8 Gedeckter Tisch: Brot, Obst, Käse, Krüge */
      const Z=.5;
      [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.12,.9,.12,HOLZ2,a*1.35,.45,Z+b*.6))); box(g,3.0,.1,1.5,HOLZ,0,.95,Z);
      box(g,3.1,.03,1.6,TISCHTUCH,0,1.015,Z); box(g,3.1,.22,.02,TISCHTUCH,0,.9,Z+.8); box(g,.02,.22,1.6,TISCHTUCH,1.55,.9,Z); box(g,.02,.22,1.6,TISCHTUCH,-1.55,.9,Z);
      /* Bank hinten, Hocker an den Enden */
      box(g,2.8,.1,.45,HOLZ,0,.55,Z-1.05); [-1.2,1.2].forEach(x=>box(g,.1,.5,.4,HOLZ2,x,.27,Z-1.05));
      [-1,1].forEach(s=>{ walze(g,.24,.07,HOLZ,s*1.95,.5,Z); [0,1,2].forEach(i=>{ const a=i*2.094; strich(g,[s*1.95+Math.cos(a)*.14,.48,Z+Math.sin(a)*.14],[s*1.95+Math.cos(a)*.24,0,Z+Math.sin(a)*.24],.03,HOLZ2); }); });
      /* Brot auf dem Brett */
      box(g,.7,.04,.4,HELLHOLZ,-.95,1.05,Z+.1); ball(g,.2,0xd8a050,-.95,1.15,Z+.1,1.6,.7,.9); [-.12,0,.12].forEach(x=>box(g,.03,.02,.2,0x9a6a2a,-.95+x,1.28,Z+.1).rotation.y=.5);
      ball(g,.16,0xc88a40,-.45,1.11,Z+.4,1,.6,1);
      /* Käse */
      walze(g,.2,.02,WEISS,-.3,1.04,Z-.2); const ks=rohr(g,.2,.2,.18,0xf2d050,-.3,1.14,Z-.2,3); ks.rotation.y=.4; ball(g,.03,0xd8b030,-.25,1.17,Z-.11);
      /* Obstschale mit Äpfeln, Birne, Trauben */
      rohr(g,.3,.18,.14,0xf4f0e8,.35,1.1,Z+.15,16,true); walze(g,.18,.02,0xf4f0e8,.35,1.04,Z+.15);
      [[.25,.1,ROT],[.45,.05,0x8ac040],[.36,.26,ROT],[.22,.22,GELB]].forEach(([x,dz,c])=>ball(g,.1,c,x,1.2,Z+dz));
      ball(g,.09,0xc8d050,.5,1.24,Z+.28); kegel(g,.06,.12,0xc8d050,.5,1.36,Z+.28); strich(g,[.5,1.4,Z+.28],[.52,1.46,Z+.28],.01,HOLZ3);
      [[0,0],[.06,0],[-.06,0],[.03,-.07],[-.03,-.07],[0,-.13],[.03,.07],[-.03,.07]].forEach(([dx,dy])=>ball(g,.04,0x7a3a9a,.6+dx,1.3+dy*.8,Z+.05+dy*.3));
      /* Krüge, Becher, Teller */
      krug(g,1.0,1.03,Z-.15,BLAU,1.2); krug(g,-1.3,1.03,Z-.4,TERRAKOTTA,1.0);
      [[-.55,-.45,GELB],[1.2,.35,ROT],[.85,-.45,GRUEN]].forEach(([x,dz,c])=>becher(g,x,1.03,Z+dz,c));
      [[-.55,.45],[.9,.45],[-.1,-.5]].forEach(([x,dz])=>{ walze(g,.17,.02,WEISS,x,1.04,Z+dz); walze(g,.12,.022,0xe8f0f8,x,1.045,Z+dz); });
      MB.topfblume(g,1.25,1.03,Z-.4,0xf07a9a,.55);
      /* drei Kerzen mit leuchtender Flamme */
      const FL=mat(0xffd860,{emissive:0xffa020});
      [[-.12,.3,.22],[.62,-.2,.16],[-.7,-.2,.19]].forEach(([x,dz,hh])=>{ walze(g,.06,.03,MESSING,x,1.045,Z+dz); walze(g,.035,hh,0xfff6e0,x,1.06+hh/2,Z+dz); hell(ball(g,.035,FL,x,1.1+hh,Z+dz,1,1.6,1)); }); } },
  { x:-17.15, z:-.5, dreh:Math.PI/2, steh:[-15.0,.9], kasten:[1.9,3.7], treffer:[3.4,3.0,1.6], baue(g,k){ /* 9 Kamin mit Teekessel */
      const KX=-17.15, KZ=-.5, STB=steinBild();
      /* Steinbild je Block passend wiederholen (etwa 1,4 Einheiten je Kachel) */
      const steinMat=(w,h)=>{ const t=STB.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(Math.max(.5,w/1.4),Math.max(.5,h/1.4)); return new THREE.MeshLambertMaterial({map:t}); };
      const SM1=steinMat(1.1,2.3), SM3=steinMat(3.0,1.0), SM4=steinMat(2.1,2.3);
      const st=gruppe(g,0,0,0);
      box(st,3.5,.22,1.9,STEIN2,0,.11,.25); [-1,1].forEach(s=>box(st,.75,2.3,1.4,SM1,s*1.32,1.37,0));
      box(st,1.95,2.3,.3,0x2a1a12,0,1.37,-.55); box(st,1.9,.04,1.0,0x3a2a22,0,.24,-.1);
      box(st,3.6,.35,1.55,HOLZ2,0,2.7,.05); box(st,3.8,.08,1.7,HOLZ,0,2.91,.05);
      box(st,3.0,1.0,.7,SM3,0,3.45,-.35); box(st,2.1,2.3,.8,SM4,0,5.05,-.3);
      /* Sachen auf dem Kaminsims */
      krug(st,-1.4,2.95,.3,BLAU,.9); becher(st,-.95,2.95,.4,ROT); becher(st,-.7,2.95,.35,GELB); MB.topfblume(st,1.35,2.95,.3,0xf07a9a,.7);
      walze(st,.11,.22,0xf4ecd6,.9,3.06,.3); walze(st,.12,.04,GRUEN,.9,3.19,.3); walze(st,.09,.18,TERRAKOTTA,.55,3.04,.35);
      /* Kesselhaken mit Teekessel */
      walze(st,.035,1.7,DUNKEL,.88,1.3,.4); quer(walze(st,.025,.6,DUNKEL,.6,1.95,.4)); walze(st,.015,.25,DUNKEL,.32,1.84,.4); ring(st,.04,.012,DUNKEL,.32,1.7,.4);
      const ke=gruppe(st,.32,1.2,.4);
      ball(ke,.22,ZAHNKUPFER,0,0,0,1.1,.85,1.1); walze(ke,.12,.05,ZAHNKUPFER,0,.18,0); ball(ke,.035,DUNKEL,0,.23,0); strich(ke,[.18,-.02,0],[.36,.12,0],.035,ZAHNKUPFER);
      ring(ke,.18,.016,DUNKEL,0,.14,0,Math.PI); walze(ke,.225,.03,MESSING,0,-.02,0);
      /* Holzscheite und Glut */
      [[0,.3],[-.1,-.4],[.15,1.2]].forEach(([dz,dr])=>{ const s=quer(walze(st,.1,1.1,0x6a4020,0,.36,-.1+dz*.1)); s.rotation.y=dr; });
      hell(ball(st,.32,mat(GLUT,{emissive:0xc83a00}),0,.3,-.05,1.6,.28,.8));
      verschmelze(st); k.verdecker(st,KX,KZ,1.7);
      /* Flammen (gemütliches Kaminfeuer) */
      const fl=lebt(g,0,.38,-.08), F1=basis(0xff8a20), F2=basis(0xffc040), F3=basis(0xfff0a0);
      const fl2=[[-.32,.13,.5,F1],[.3,.12,.46,F1],[0,.17,.68,F1],[-.13,.1,.44,F2],[.14,.1,.48,F2],[0,.08,.36,F3]].map(([x,r,hh,m],i)=>{ const f=kegel(fl,r,hh,m,x,hh/2,i>2?.06:0); f.castShadow=false; return [f,hh,i]; });
      const glut=schein(g,'rgba(255,150,60,.75)',0,.75,.35,2.4);
      flacker(k,KX+1.4,1.1,KZ,0xff9a48,1.6,15);
      /* Dampf aus dem Kessel */
      const da=lebt(g,.68,1.36,.4), DM=new THREE.SpriteMaterial({map:leuchtBild('rgba(255,255,255,.55)'),transparent:true,depthWrite:false});
      const wolken=[0,1,2].map(i=>{ const s=new THREE.Sprite(DM); da.add(s); return s; });
      k.anim.push(t=>{ fl2.forEach(([f,hh,i])=>{ const q=1+Math.sin(t*9+i*1.7)*.2+Math.sin(t*14.3+i)*.08; f.scale.y=hh*q; f.position.y=hh*q/2; f.rotation.z=Math.sin(t*5+i)*.08; });
        const s=2.4+Math.sin(t*7)*.12; glut.scale.set(s,s,1);
        wolken.forEach((w,i)=>{ const u=(t*.45+i/3)%1; w.position.set(u*.15,u*.7,Math.sin(t+i)*.05); const gr=.12+u*.35; w.scale.set(gr,gr,1); w.visible=u<.95; }); }); } },
  { x:-12.2, z:4.6, dreh:-1.75, steh:[-12.2,6.6], kasten:[1.4,1.4], treffer:[1.4,1.9,1.4], baue(g,k){ /* 10 Schaukelstuhl */
      const r=lebt(g,0,0,0), c=gruppe(r,0,0,0);
      [-1,1].forEach(s=>{ const ku=ring(c,1.6,.045,HOLZ2,s*.42,1.62,0,.7); ku.rotation.set(0,Math.PI/2,-Math.PI/2-.35);
        [-.3,.3].forEach(z=>box(c,.06,.42,.06,HOLZ,s*.42,.32,z));
        box(c,.06,1.35,.07,HOLZ,s*.42,1.15,-.42).rotation.x=-.15; box(c,.08,.06,.75,HOLZ,s*.47,.88,-.05); walze(c,.025,.33,HOLZ,s*.47,.7,.28); ball(c,.05,HOLZ,s*.47,.9,.32); });
      box(c,.95,.08,.8,HOLZ,0,.54,0); box(c,.85,.1,.7,0xc84a3a,0,.62,.02);
      box(c,.98,.12,.08,HOLZ,0,1.8,-.52); box(c,.9,.07,.06,HOLZ,0,1.0,-.42);
      for(let i=0;i<5;i++){ const x=-.3+i*.15; strich(c,[x,1.0,-.42],[x,1.75,-.51],.02,HOLZ); }
      ball(c,.12,0x5a8ad0,.15,.78,-.12,1.4,1.0,.8);
      verschmelze(c);
      const KD=new THREE.MeshLambertMaterial({map:karoBild('#3a8a4a')});
      const dk=box(r,.72,.95,.04,KD,-.05,1.3,-.38); dk.rotation.x=-.17; const dk2=box(r,.72,.05,.3,KD,-.05,1.78,-.48); dk2.rotation.x=-.17;
      k.anim.push(t=>{ r.rotation.x=Math.sin(t*1.3)*.08; }); } }
];

return { titel:'In der Hütte der Stadtmusikanten', breite:B, tiefe:T, oben:['20,12,8','44,28,16','78,52,30'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Der Ballsaal im Schloss (2D-Raum 4, tuerX 1100). Prächtiger Festsaal beim Aschenputtel-Fest: Marmorboden im Schachbrettmuster mit
   goldenen Rauten, mintgrüne Seidentapete mit Goldstreifen, weiße Halbsäulen mit goldenen Kapitellen und Wandleuchten (leuchtende Kugeln, keine Flammen),
   hohe Rundbogenfenster mit Abendhimmel (Mond, erste Sterne, Schlossgarten), rote Samtvorhänge mit goldenen Fransen, Blumengirlanden,
   ein roter Läufer führt zur Spiegeltür. Goldener Glitzer schwebt in der Luft.
   Leben: Tauben am Brunnen (sitzen und picken, eine trippelt um den Brunnen, eine fliegt Kreise), Prinzessin und Prinz tanzen vorn rechts,
   der Kronleuchter funkelt, die Harfe spielt von selbst (Saiten zittern, goldene Noten steigen auf), auf der Spieluhr dreht sich das Tanzpaar,
   zwei Mäuschen flitzen hinter der Kürbiskutsche, Wasser springt im Brunnen, Lichtschimmer gleitet über die Spiegeltür.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Kürbiskutsche) und 10 (Spieluhr mit Tanzpaar) sind neu.
   Ausgang: die Spiegeltür in der Rückwand bei x = 7, zwei Flügel mit silbrig glänzenden Spiegeln im Goldrahmen, Rundbogen mit Krone darüber.
   Beim Öffnen schwingen die Flügel nach hinten auf, dahinter ein rosa-golden leuchtender Gang. Das Zahlenschloss hängt links daneben. */
RAEUME3D.maerchenbuch[3] = (function(){
const { HOLZ2, LAUB, LAUB2, LAUB3, ROT, WEISS, CREME, SCHWARZ, GOLD, HAUT, ROSA, PASTELLBLAU, ROSENROT, SAMT, SAMTBLAU, ELFENBEIN, KUERBIS, MARMOR, MARMOR2 } = MB;
const B=36, T=27, H=7, HINTEN=-13.5, AX=7;
const BANKSAMT=0xe07aa0, GOLD2=0xc8941e, MINTW=0xc8ece6, ZUCKER=0xfbd0e0, MINZE=0xc8f0ec, LACK=0x8ac4e0, KRISTALL=0xdff6ff;
let GP=null, LEUCHT=null, KL=null, KL6=null, KEGEL6=null;   /* glänzendes Gold, leuchtende Kugeln und sparsame Formen (wenige Dreiecke), beim Bauen angelegt */

const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const hell=m=>{ m.castShadow=false; return m; };
/* Kugel mit wenigen Dreiecken (8 x 6 statt 16 x 12) */
const kugel=(p,r,c,x,y,z,sx,sy,sz)=>teil(p,KL,c,x,y,z,r*(sx||1),r*(sy||1),r*(sz||1));
/* Figuren der Gäste mit sparsamen Kugeln bauen (weniger Dreiecke) */
const sparsamBauen=f=>{ const alt=GEO.sph; GEO.sph=KL; try{ return f(); } finally { GEO.sph=alt; } };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };   /* Walze entlang x */
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };  /* Ring waagrecht */
const vorn=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze entlang z */
const schrift=(g,text,px,farbe,x,y)=>{ g.fillStyle=farbe; g.font='700 '+px+'px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,x,y); };
/* leuchtende Bildfläche, Blick nach +z */
const schirm=(par,mt,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt); m.position.set(x,y,z); par.add(m); return m; };
/* funkelnder Lichtpunkt (Sprite), blinkt mit Phase p */
const funkel=(par,k,x,y,z,gr,p,farbe)=>{ const s=schein(par,farbe||'rgba(255,250,220,.95)',x,y,z,gr); k.anim.push(t=>{ const a=Math.max(0,Math.sin(t*2.3+p)); s.scale.setScalar(gr*(.25+a*a)); }); return s; };

/* ---------- Bilder ---------- */
/* Marmorboden: hell und zartrosa im Schachbrett, goldene Rauten an den Ecken (eine Kachel = 4 x 4 Platten) */
function marmorBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#d4b25a'; g.fillRect(0,0,512,512); const s=128;
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=c*s, y=r*s, ro=(r+c)%2;
      g.fillStyle=ro?'#e6c8c2':'#efe3d6'; g.fillRect(x+2,y+2,s-4,s-4);
      g.save(); g.beginPath(); g.rect(x+2,y+2,s-4,s-4); g.clip();
      g.strokeStyle=ro?'rgba(170,110,110,.22)':'rgba(140,140,160,.2)'; g.lineWidth=1.5;
      for(let i=0;i<3;i++){ const x0=x+6+zufall()*(s-12); g.beginPath(); g.moveTo(x0,y); g.bezierCurveTo(x0+(zufall()-.5)*90,y+40,x0+(zufall()-.5)*90,y+90,x+6+zufall()*(s-12),y+s); g.stroke(); }
      g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(x+8,y+8,s*.45,4); g.restore(); }
    for(let r=0;r<=4;r++) for(let c=0;c<=4;c++){ const x=c*s, y=r*s; g.fillStyle='#e0bc58'; g.beginPath(); g.moveTo(x,y-12); g.lineTo(x+12,y); g.lineTo(x,y+12); g.lineTo(x-12,y); g.fill(); g.fillStyle='#f6e8b8'; g.beginPath(); g.arc(x,y,3.5,0,7); g.fill(); } });
}
/* Seidentapete: Mintgrün mit Goldstreifen und hellen Ornamenten */
function tapeteBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#bfe8dc'; g.fillRect(0,0,512,512);
    for(let i=0;i<4;i++){ g.fillStyle='rgba(222,184,90,.6)'; g.fillRect(i*128,0,4,512); g.fillRect(i*128+10,0,2,512); }
    for(let r=0;r<4;r++) for(let c=0;c<4;c++){ const x=c*128+66, y=r*128+(c%2?0:64)+32;
      g.fillStyle='#e4f8f3'; g.beginPath(); g.ellipse(x,y,24,38,0,0,7); g.fill();
      g.fillStyle='#b8ddd4'; g.beginPath(); g.moveTo(x,y-16); g.lineTo(x+12,y); g.lineTo(x,y+16); g.lineTo(x-12,y); g.fill();
      g.fillStyle='#e4f8f3'; [[-1],[1]].forEach(([v])=>{ g.beginPath(); g.arc(x,y+v*48,6,0,7); g.fill(); });
      g.fillStyle='rgba(222,184,90,.7)'; g.beginPath(); g.arc(x,y,4,0,7); g.fill(); } });
}
/* Blick aus dem Rundbogenfenster: Abendhimmel über dem Schlossgarten (2,4 x 4,0, Bogen ausgeschnitten) */
function abendBild(){
  return bild(240,400,(g)=>{
    const v=g.createLinearGradient(0,0,0,320); v.addColorStop(0,'#2a2866'); v.addColorStop(.42,'#7a54a4'); v.addColorStop(.72,'#ee88a2'); v.addColorStop(1,'#ffc878'); g.fillStyle=v; g.fillRect(0,0,240,400);
    g.fillStyle='#fff8d8'; for(let i=0;i<30;i++) g.fillRect(zufall()*236,zufall()*150,2,2);
    g.fillStyle='rgba(255,244,200,.3)'; g.beginPath(); g.arc(176,72,26,0,7); g.fill(); g.fillStyle='#fff4c8'; g.beginPath(); g.arc(176,72,15,0,7); g.fill();
    g.fillStyle='rgba(255,196,214,.55)'; [[40,200,34,9],[90,210,26,7],[190,226,30,8]].forEach(([x,y,a,b])=>{ g.beginPath(); g.ellipse(x,y,a,b,0,0,7); g.fill(); });
    /* Schloss in der Ferne */
    g.fillStyle='#6a4a8a'; g.fillRect(36,262,80,46); [[36,240,18],[98,234,18],[64,222,22]].forEach(([x,y,w])=>{ g.fillRect(x,y,w,70); g.beginPath(); g.moveTo(x-4,y); g.lineTo(x+w/2,y-26); g.lineTo(x+w+4,y); g.fill(); });
    g.fillStyle='#ffe08a'; [[44,266],[70,250],[104,262],[86,280],[56,284]].forEach(([x,y])=>g.fillRect(x,y,5,7));
    /* Hügel, Bäume, Garten */
    g.fillStyle='#5a3a7a'; g.beginPath(); g.moveTo(0,312); g.quadraticCurveTo(80,282,150,304); g.quadraticCurveTo(200,288,240,300); g.lineTo(240,400); g.lineTo(0,400); g.fill();
    g.fillStyle='#3e2a5e'; [[150,292,16],[176,286,20],[206,292,14],[16,300,14]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
    g.fillStyle='#4a3068'; g.fillRect(0,330,240,70); g.fillStyle='#3a2458'; [30,80,160,210].forEach(x=>{ g.beginPath(); g.arc(x,346,13,0,7); g.fill(); g.fillRect(x-2,352,4,14); });
    /* Fenstersprossen */
    g.fillStyle='#f4e4b0'; g.fillRect(117,0,6,400); g.fillRect(0,236,240,6); g.fillStyle='rgba(244,228,176,.5)'; g.fillRect(58,120,2,280); g.fillRect(180,120,2,280); g.fillRect(0,320,240,2);
    g.globalCompositeOperation='destination-in'; g.fillStyle='#000'; g.beginPath(); g.moveTo(0,400); g.lineTo(0,120); g.arc(120,120,120,Math.PI,0); g.lineTo(240,400); g.closePath(); g.fill(); });
}
/* Bild vom König: freundlicher König mit Krone, weißem Bart und rotem Mantel */
function koenigBild(){
  return bild(256,320,(g)=>{
    const v=g.createLinearGradient(0,0,0,320); v.addColorStop(0,'#cdeee8'); v.addColorStop(1,'#a8d8d0'); g.fillStyle=v; g.fillRect(0,0,256,320);
    g.fillStyle='rgba(255,255,255,.35)'; g.beginPath(); g.arc(128,150,96,0,7); g.fill();
    g.fillStyle='#c8283a'; g.beginPath(); g.moveTo(24,320); g.quadraticCurveTo(34,204,128,192); g.quadraticCurveTo(222,204,232,320); g.closePath(); g.fill();
    g.fillStyle='#fbf8f0'; g.beginPath(); g.moveTo(64,232); g.quadraticCurveTo(128,276,192,232); g.lineTo(178,210); g.quadraticCurveTo(128,246,78,210); g.closePath(); g.fill();
    g.fillStyle='#2a2a2a'; [[86,228],[108,242],[130,246],[152,240],[172,228]].forEach(([x,y])=>g.fillRect(x,y,4,6));
    g.strokeStyle='#e8b830'; g.lineWidth=5; g.beginPath(); g.moveTo(92,262); g.quadraticCurveTo(128,300,164,262); g.stroke(); g.fillStyle='#e8b830'; g.beginPath(); g.arc(128,290,10,0,7); g.fill(); g.fillStyle='#d83a4a'; g.beginPath(); g.arc(128,290,5,0,7); g.fill();
    g.fillStyle='#f4f2ee'; g.beginPath(); g.arc(84,146,16,0,7); g.arc(172,146,16,0,7); g.fill();
    g.fillStyle='#f6d2b0'; g.beginPath(); g.arc(128,148,44,0,7); g.fill(); g.beginPath(); g.arc(84,152,9,0,7); g.arc(172,152,9,0,7); g.fill();
    g.fillStyle='rgba(232,128,128,.5)'; g.beginPath(); g.arc(104,160,9,0,7); g.arc(152,160,9,0,7); g.fill();
    g.fillStyle='#222'; g.beginPath(); g.arc(112,140,4.5,0,7); g.arc(144,140,4.5,0,7); g.fill();
    g.fillStyle='#f4f2ee'; g.beginPath(); g.moveTo(88,158); g.quadraticCurveTo(128,236,168,158); g.quadraticCurveTo(150,186,128,186); g.quadraticCurveTo(106,186,88,158); g.fill();
    g.beginPath(); g.ellipse(116,170,14,6,.2,0,7); g.ellipse(140,170,14,6,-.2,0,7); g.fill();
    g.strokeStyle='#a04a4a'; g.lineWidth=3; g.beginPath(); g.arc(128,172,9,.3,2.8); g.stroke();
    g.fillStyle='#e8b830'; g.beginPath(); g.moveTo(84,114); g.lineTo(84,74); g.lineTo(104,94); g.lineTo(128,62); g.lineTo(152,94); g.lineTo(172,74); g.lineTo(172,114); g.closePath(); g.fill();
    g.fillStyle='#fff3c0'; [[84,72],[128,60],[172,72]].forEach(([x,y])=>{ g.beginPath(); g.arc(x,y,6,0,7); g.fill(); });
    g.fillStyle='#d83a4a'; g.beginPath(); g.arc(128,100,7,0,7); g.fill(); g.fillStyle='#3a6ad8'; g.beginPath(); g.arc(102,104,5,0,7); g.arc(154,104,5,0,7); g.fill(); });
}
/* Tanzschritt-Tafel: Fußspuren mit den Zahlen 1, 2, 3 und Pfeilen */
function tanzBild(){
  return bild(384,272,(g)=>{ g.fillStyle='#fdf6fa'; g.fillRect(0,0,384,272); g.strokeStyle='#f2a0b4'; g.lineWidth=6; g.strokeRect(10,10,364,252);
    const fuss=(x,y,d,f)=>{ g.save(); g.translate(x,y); g.rotate(d); g.fillStyle=f; g.beginPath(); g.ellipse(0,0,12,21,0,0,7); g.fill(); g.beginPath(); g.ellipse(0,29,9,10,0,0,7); g.fill();
      [-8,-3,2,7].forEach((a,i)=>{ g.beginPath(); g.arc(a,-26+Math.abs(i-1.5)*2,3.2,0,7); g.fill(); }); g.restore(); };
    [[80,118,-.3],[192,92,.1],[304,124,.4]].forEach(([x,y,d],i)=>{ fuss(x-16,y,d,'#e06a90'); fuss(x+16,y+14,d,'#6a8ad0'); schrift(g,String(i+1),44,'#8a3a5a',x,y+86); });
    g.strokeStyle='#8a3a5a'; g.lineWidth=3; g.setLineDash([9,7]); g.beginPath(); g.moveTo(110,96); g.quadraticCurveTo(140,60,166,72); g.moveTo(224,80); g.quadraticCurveTo(262,70,280,96); g.stroke(); g.setLineDash([]);
    g.fillStyle='#8a3a5a'; [[166,72,.3],[280,96,1.1]].forEach(([x,y,a])=>{ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.moveTo(8,0); g.lineTo(-6,-7); g.lineTo(-6,7); g.fill(); g.restore(); });
    g.fillStyle='#e8b830'; [[36,40],[346,44],[40,236],[342,232]].forEach(([x,y])=>{ g.beginPath(); g.ellipse(x,y,8,6,-.4,0,7); g.fill(); g.fillRect(x+6,y-24,3,24); g.fillRect(x+6,y-24,10,4); }); });
}
/* Spiegelfläche: silbrig-hell mit schrägen Lichtstreifen (waagrecht kachelbar) */
function spiegelBild(){
  return bild(256,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#f6fbfd'); v.addColorStop(.35,'#cadeea'); v.addColorStop(.62,'#e2edf3'); v.addColorStop(1,'#aec2d2'); g.fillStyle=v; g.fillRect(0,0,256,512);
    [[20,40,.5],[110,16,.35],[160,60,.45]].forEach(([x,w,a])=>{ [-256,0,256].forEach(dx=>{ g.fillStyle='rgba(255,255,255,'+a+')'; g.beginPath(); g.moveTo(x+dx,512); g.lineTo(x+dx+w,512); g.lineTo(x+dx+w+200,0); g.lineTo(x+dx+200,0); g.fill(); }); });
    g.fillStyle='rgba(255,255,255,.8)'; for(let i=0;i<14;i++){ g.beginPath(); g.arc(zufall()*256,zufall()*512,1.5+zufall()*2,0,7); g.fill(); } });
}
/* Ende des Gangs hinter der Spiegeltür: rosa-goldenes Leuchten */
function gangBild(){
  return bild(256,320,(g)=>{ const v=g.createRadialGradient(128,170,4,128,170,170); v.addColorStop(0,'#ffffff'); v.addColorStop(.25,'#ffeec0'); v.addColorStop(.6,'#f6a8c8'); v.addColorStop(1,'#5a3488'); g.fillStyle=v; g.fillRect(0,0,256,320);
    g.strokeStyle='rgba(255,240,180,.8)'; g.lineWidth=4; [36,64,92].forEach((r,i)=>{ g.beginPath(); g.arc(128,170,r,i*1.3,i*1.3+4.2); g.stroke(); });
    g.fillStyle='#fff6c8'; for(let i=0;i<24;i++){ const a=i*.8, r=24+i*5; g.beginPath(); g.arc(128+Math.cos(a)*r,170+Math.sin(a)*r,2.6,0,7); g.fill(); } });
}
/* roter Läufer mit Goldkante */
function laeuferBild(){
  return bild(128,512,(g)=>{ g.fillStyle='#a8182a'; g.fillRect(0,0,128,512); g.fillStyle='#e8c050'; g.fillRect(8,0,6,512); g.fillRect(114,0,6,512); g.fillStyle='#c83040'; g.fillRect(22,0,84,512);
    for(let y=32;y<512;y+=64){ g.fillStyle='#f2d880'; g.beginPath(); g.moveTo(64,y-14); g.lineTo(78,y); g.lineTo(64,y+14); g.lineTo(50,y); g.fill(); g.fillStyle='#a8182a'; g.beginPath(); g.arc(64,y,4,0,7); g.fill(); } });
}
/* Bodenrosette unter dem Kronleuchter (rund, außen durchsichtig) */
function rosetteBild(){
  return bild(512,512,(g)=>{ const c=256;
    g.fillStyle='#8a5a2a'; g.beginPath(); g.arc(c,c,255,0,7); g.fill(); g.fillStyle='#c8962e'; g.beginPath(); g.arc(c,c,246,0,7); g.fill(); g.fillStyle='#f2e6d8'; g.beginPath(); g.arc(c,c,230,0,7); g.fill();
    g.fillStyle='#c87a8a'; g.beginPath(); g.arc(c,c,200,0,7); g.fill(); g.fillStyle='#f2e6d8'; g.beginPath(); g.arc(c,c,186,0,7); g.fill();
    for(let i=0;i<12;i++){ const a=i*Math.PI/6; g.save(); g.translate(c,c); g.rotate(a); g.fillStyle=i%2?'#d88a9c':'#d4a438'; g.beginPath(); g.ellipse(0,-110,30,72,0,0,7); g.fill(); g.strokeStyle='#8a5a2a'; g.lineWidth=3; g.stroke(); g.restore(); }
    g.fillStyle='#d8b050'; g.beginPath(); g.arc(c,c,46,0,7); g.fill(); g.fillStyle='#f6e8b8'; g.beginPath(); g.arc(c,c,30,0,7); g.fill();
    g.fillStyle='#c8962e'; for(let i=0;i<36;i++){ const a=i*Math.PI/18; g.beginPath(); g.arc(c+Math.cos(a)*216,c+Math.sin(a)*216,5,0,7); g.fill(); } });
}

/* ---------- Bauteile ---------- */
/* weiße Halbsäule an der Wand mit goldenem Kapitell und Wandleuchte (leuchtende Kugel), Blick nach +z */
function pilaster(par,x,z,dreh){
  const p=gruppe(par,x,0,z); p.rotation.y=dreh;
  box(p,.9,.4,.5,ELFENBEIN,0,.2,.1); walze(p,.3,5.3,MARMOR,0,3.05,.1); [.48,5.55].forEach(y=>walze(p,.34,.12,GP,0,y,.1));
  box(p,.9,.36,.56,GP,0,5.88,.12); box(p,1.0,.12,.62,GOLD2,0,6.1,.12);
  box(p,.08,.08,.5,GP,0,3.45,.5); rohr(p,.08,.18,.14,GP,0,3.55,.78,12); hell(ball(p,.16,LEUCHT,0,3.74,.78));
}
/* hohes Rundbogenfenster mit Abendhimmel, Samtvorhängen und Goldfransen, Blick nach +z */
function fenster(par,x,z,dreh,fm){
  const p=gruppe(par,x,0,z); p.rotation.y=dreh;
  schirm(p,fm,2.4,4.0,0,3.8,.04);
  [-1,1].forEach(s=>box(p,.22,2.9,.22,ELFENBEIN,s*1.31,3.15,.1)); ring(p,1.31,.11,GP,0,4.6,.1,Math.PI); box(p,.3,.36,.26,GP,0,5.96,.12);
  box(p,3.0,.14,.42,ELFENBEIN,0,1.72,.2); box(p,3.0,.06,.44,GP,0,1.8,.2);
  [-1,1].forEach(s=>{ [1.62,1.82,2.02].forEach((a,i)=>rohr(p,.15,.21+i*.02,5.6,SAMT,s*a,2.9,.3+i*.03,10)); ring(p,.3,.05,GP,s*1.82,2.3,.42); kugel(p,.09,GP,s*1.82,2.0,.5); });
  box(p,4.5,.6,.34,SAMT,0,6.2,.3); box(p,4.5,.1,.38,GP,0,5.88,.3); [-1.8,-.9,0,.9,1.8].forEach(a=>kugel(p,.32,SAMT,a,5.86,.36,1.4,.6,.5));
  [-2.1,-1.05,0,1.05,2.1].forEach(a=>kugel(p,.07,GP,a,5.6,.46));
}
/* Blumengirlande entlang einer Wand von [x1,z1] nach [x2,z2], n = Richtung in den Raum */
function girlande(F,L,x1,z1,x2,z2,nx,nz,y0,sag){
  const l=Math.hypot(x2-x1,z2-z1), N=Math.round(l/.17);
  for(let i=0;i<=N;i++){ const u=i/N, y=y0-sag*Math.sin(Math.PI*u)+(zufall()-.5)*.06, x=x1+(x2-x1)*u+nx*.55, z=z1+(z2-z1)*u+nz*.55;
    F.push([x+(zufall()-.5)*.06,y,z+(zufall()-.5)*.06,.1,.09,.1,[ROSA,WEISS,0xf07aa0,ZUCKER,ROSENROT][i%5]]);
    if(i%2) L.push([x+nx*-.05,y-.07,z+nz*-.05,.11,.05,.08,[LAUB,LAUB2][i%4?0:1],zufall()*3]); }
  [[x1,z1],[x2,z2]].forEach(([x,z])=>F.push([x+nx*.6,y0+.05,z+nz*.6,.2,.16,.2,ROSA]));
}
/* Kübel mit Kugelbäumchen in goldenem Topf */
function baeumchen(par,k,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.42,.32,.6,GP,0,.3,0,14); walze(g,.38,.04,0x5a3a1e,0,.6,0); walze(g,.05,1.2,HOLZ2,0,1.1,0);
  kugel(g,.5,LAUB,0,1.25,0,1,.92,1); kugel(g,.34,LAUB2,0,1.95,0,1,.92,1); [[.3,1.4,.3],[-.32,1.2,.22],[.1,2.05,.25],[-.2,1.32,-.38]].forEach((e,i)=>kugel(g,.06,i%2?ROSA:WEISS,e[0],e[1],e[2]));
  k.kreis(x,z,.52*(gr||1)); return g;
}
/* weiße Säule mit Rosenvase */
function rosensockel(par,k,x,z,vase){
  const g=gruppe(par,x,0,z);
  box(g,.7,.14,.7,MARMOR2,0,.07,0); walze(g,.22,1.0,MARMOR,0,.64,0); box(g,.62,.1,.62,GP,0,1.18,0);
  rohr(g,.13,.2,.42,vase||PASTELLBLAU,0,1.44,0,12); walze(g,.15,.05,GP,0,1.66,0);
  [[0,1.92,0,.15,ROSENROT],[.16,1.84,.06,.12,ROSA],[-.15,1.85,.05,.12,WEISS],[.05,1.82,-.15,.12,ROSA],[-.06,1.8,.16,.11,ROSENROT],[.18,1.74,-.1,.09,WEISS]].forEach(e=>kugel(g,e[3],e[4],e[0],e[1],e[2]));
  [[.25,1.7,.12],[-.24,1.72,-.1],[.0,1.7,.26],[-.1,1.68,-.24]].forEach(e=>kugel(g,.1,LAUB3,e[0],e[1],e[2],1.3,.4,.8));
  k.kreis(x,z,.45); return g;
}
/* goldener Lampenständer mit drei leuchtenden Kugeln (ohne Flammen, ohne Spitzen) */
function lampenstaender(par,k,x,z){
  const g=gruppe(par,x,0,z);
  walze(g,.32,.12,GP,0,.06,0); rohr(g,.08,.16,.5,GP,0,.36,0,10); walze(g,.06,1.9,GP,0,1.5,0); kugel(g,.12,GP,0,1.2,0); kugel(g,.12,GP,0,2.4,0);
  [0,2.094,4.189].forEach(a=>{ const cx=Math.cos(a)*.36, cz=Math.sin(a)*.36; box(g,.06,.06,.4,GP,cx/2,2.42,cz/2).rotation.y=-a+Math.PI/2; rohr(g,.05,.11,.1,GP,cx,2.47,cz,10); hell(kugel(g,.13,LEUCHT,cx,2.64,cz)); });
  hell(kugel(g,.15,LEUCHT,0,2.78,0));
  k.kreis(x,z,.38); return g;
}
/* Sitzbank mit rosa Samtpolster und niedriger Lehne (anders als der Thron), Lehne bei lokal -z */
function sitzbank(par,k,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{ walze(g,.05,.4,GP,a*.95,.2,b*.22); kugel(g,.06,GP,a*.95,.03,b*.22); });
  box(g,2.1,.08,.58,ELFENBEIN,0,.42,0); box(g,2.14,.04,.62,GP,0,.37,0);
  box(g,2.0,.14,.52,BANKSAMT,0,.53,.02); [-.66,0,.66].forEach(a=>kugel(g,.035,GP,a,.605,.02));
  box(g,2.1,.6,.08,ELFENBEIN,0,.88,-.27); box(g,1.9,.44,.05,BANKSAMT,0,.88,-.22); box(g,2.14,.05,.12,GP,0,1.2,-.27);
  [-1,1].forEach(v=>{ box(g,.08,.3,.52,GP,v*1.04,.62,0); kugel(g,.07,GP,v*1.04,.8,.22); });
  const seitlich=Math.abs(Math.sin(dreh))>.5; k.kasten(x,z,seitlich?.8:2.3,seitlich?2.3:.8); return g;
}
/* langer Buffet-Tisch an der linken Wand: Plätzchen, Obst, Gläser (keine Torte), Vorderseite nach +x */
function buffet(par,k,x,z){
  const g=gruppe(par,x,0,z);
  box(g,1.1,.07,2.7,WEISS,0,.9,0); box(g,1.12,.42,2.72,0xfff2f4,0,.66,0); box(g,1.14,.05,2.74,GP,0,.46,0);
  [-1.1,-.55,0,.55,1.1].forEach(b=>kugel(g,.07,ROSA,.57,.6,b));
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>walze(g,.05,.45,GP,a*.45,.22,b*1.2));
  /* Teller mit Plätzchen (nebeneinander, nicht gestapelt) */
  [[.12,-1.0],[.12,.2]].forEach(([a,b],i)=>{ walze(g,.25,.03,WEISS,a,.95,b); flach(ring(g,.24,.012,GP,a,.966,b));
    for(let j=0;j<6;j++){ const w=j*1.05+i; walze(g,.06,.025,[0xd8a060,ZUCKER,0xc07a3a][j%3],a+Math.cos(w)*.13,.98,b+Math.sin(w)*.13); } });
  /* Obstschalen: Äpfel, Birnen, Trauben */
  [[.1,-.42],[.1,.92]].forEach(([a,b],i)=>{ rohr(g,.27,.15,.14,GP,a,1.0,b,12); walze(g,.12,.06,GP,a,.95,b);
    [[0,0,ROT],[.12,.06,0x8ac040],[-.11,.07,0xf0a030],[.04,-.12,ROT],[-.06,.12,0x8ac040]].forEach(([u,v,c])=>kugel(g,.085,c,a+u,1.11,b+v));
    for(let j=0;j<5;j++) kugel(g,.04,0x7a3a8a,a-.02+(j%2)*.05,1.2+Math.floor(j/2)*.05,b+(j-2)*.03); });
  /* Gläser mit Saft */
  [[-.25,.55],[-.05,.62],[-.2,.36],[.25,.5]].forEach(([a,b],i)=>{ walze(g,.05,.02,0xe8f6ff,a,.945,b); walze(g,.012,.09,0xe8f6ff,a,1.0,b); rohr(g,.06,.04,.12,0xd8f0ff,a,1.1,b,10); walze(g,.045,.05,i%2?0xf07aa0:0xf6c040,a,1.08,b); });
  /* kleine Rosenvase hinten */
  rohr(g,.09,.13,.3,PASTELLBLAU,-.38,1.08,-.05,10); [[0,0,ROSENROT],[.08,.05,ROSA],[-.07,.04,WEISS]].forEach(([u,v,c])=>kugel(g,.09,c,-.38+u*.5,1.3,-.05+v));
  k.kasten(x,z,1.2,2.8); return g;
}
/* Musikerpodest mit zwei Stühlen, Cello und Geige (ohne Notenpulte), steht an der Vorderwand, Blick nach -z (in den Saal) */
function musikerpodest(par,k,x,z){
  const g=gruppe(par,x,0,z), HB=0xb4561c, HD=0x6a2e10;
  box(g,3.2,.3,1.8,ELFENBEIN,0,.15,0); box(g,2.9,.02,1.5,0xa8182a,0,.31,0); box(g,3.26,.06,1.86,GP,0,.03,0);
  [-1,1].forEach(v=>{ box(g,3.24,.04,.06,GP,0,.31,v*.9); box(g,.06,.04,1.84,GP,v*1.6,.31,0); });
  for(let i=0;i<6;i++) kugel(g,.08,[ROSA,WEISS,ROSENROT][i%3],-1.3+i*.52,.17,-.92);
  [-.75,.75].forEach(a=>{
    box(g,.46,.06,.44,ELFENBEIN,a,.75,.38); box(g,.42,.08,.4,BANKSAMT,a,.82,.38); box(g,.46,.5,.05,ELFENBEIN,a,1.05,.6); box(g,.36,.36,.03,BANKSAMT,a,1.05,.57);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([u,v])=>walze(g,.025,.42,GP,a+u*.19,.53,.38+v*.19)); });
  /* Cello: steht vor dem linken Stuhl auf dem Stachel und lehnt am Sitz */
  { const c=gruppe(g,-.75,.33,.02); c.rotation.x=.18;
    walze(c,.012,.14,SCHWARZ,0,.07,0); ball(c,.32,HB,0,.5,0,1,1.05,.32); ball(c,.22,HB,0,.82,0,.85,.6,.3); ball(c,.26,HB,0,1.05,0,1,1.0,.32);
    ball(c,.3,HD,0,.5,-.01,1.05,1.08,.3); ball(c,.25,HD,0,1.05,-.01,1.05,1.03,.3);
    [-1,1].forEach(v=>box(c,.025,.22,.02,SCHWARZ,v*.12,.78,.1));
    box(c,.16,.04,.04,ELFENBEIN,0,.66,.11); box(c,.1,.2,.03,SCHWARZ,0,.38,.1);
    box(c,.09,.85,.05,SCHWARZ,0,1.55,.09); box(c,.07,.75,.05,HD,0,1.5,.04); box(c,.08,.2,.07,HD,0,2.03,.04); ball(c,.065,HD,0,2.17,.06,1,1,.8);
    [-.03,-.01,.01,.03].forEach(u=>box(c,.006,1.42,.006,0xf4ecd0,u,1.32,.13)); }
  /* Geige: steht auf dem rechten Stuhl und lehnt an der Lehne */
  { const c=gruppe(g,.75,.86,.46); c.rotation.x=.32;
    ball(c,.13,HB,0,.15,0,1,1.05,.3); ball(c,.09,HB,0,.27,0,.8,.6,.28); ball(c,.11,HB,0,.36,0,1,.95,.3);
    [-1,1].forEach(v=>box(c,.012,.09,.01,SCHWARZ,v*.05,.26,.04)); box(c,.07,.02,.02,ELFENBEIN,0,.22,.045);
    box(c,.035,.3,.025,SCHWARZ,0,.5,.035); box(c,.03,.1,.03,HD,0,.68,.01); ball(c,.03,HD,0,.75,.02); }
  k.kasten(x,z,3.2,1.8); return g;
}
/* Kletterrosen an der linken Wand (hinter der Glitzertreppe): keine Fläche, keine Türform */
function rosenranken(par,zs){
  const F=[], L=[], x=-B/2+.1;
  zs.forEach((z0,j)=>{ walze(par,.022,4.0,LAUB3,x,3.8,z0);
    for(let i=0;i<15;i++){ const y=1.95+i*.26, z=z0+Math.sin(i*.9+j*1.7)*.2;
      L.push([x+.02,y,z+.09,.04,.11,.08,[LAUB,LAUB2,LAUB3][(i+j)%3],0,.4]); L.push([x+.02,y+.11,z-.09,.04,.1,.07,LAUB2,0,-.4]);
      if((i+j)%2===0 || i>11) F.push([x+.05,y+.05,z+((i+j)%3-1)*.07,.1,.1,.1,[ROSENROT,ROSA,WEISS,0xf07aa0][(i+j)%4]]); } });
  MB.viele(par,KL6,F); MB.viele(par,KL6,L);
}
/* Tanzpaar, ganz zu einem Körper zusammengefasst, dreht sich als Ganzes */
function tanzpaar(par,k,x,z,kleid,haar,jacke,phase){
  const cg=gruppe(par,x,0,z);
  const a=sparsamBauen(()=>MB.person(null,cg,.42,0,-Math.PI/2,{ rock:true, farbe:kleid, haar, ruhig:true })); rohr(a.rumpf,.3,.72,.9,kleid,0,.45,0,14);
  const b=sparsamBauen(()=>MB.person(null,cg,-.42,0,Math.PI/2,{ farbe:jacke, hose:SAMTBLAU, haar:HOLZ2, schuh:SCHWARZ, ruhig:true }));
  [a,b].forEach(f=>{ f.armL.rotation.x=-1.0; f.armR.rotation.x=-1.25; f.armL.rotation.z=.25; f.armR.rotation.z=-.25; f.g.userData.lebendig=false; });
  verschmelze(cg); k.kreis(x,z,1.0);
  k.anim.push(t=>{ cg.rotation.y=-t*.8+phase; cg.position.y=Math.abs(Math.sin(t*1.6+phase))*.05; });
}
/* Gast am Rand (steht, wiegt sich leicht), zu einem Körper zusammengefasst */
function gast(par,k,x,z,dreh,o,phase){
  const f=sparsamBauen(()=>MB.person(null,par,x,z,dreh,Object.assign({ ruhig:true },o))); if(o.rock) rohr(f.rumpf,.26,.62,.85,o.farbe,0,.42,0,14);
  f.armR.rotation.x=-.55; f.armR.rotation.z=-.15; f.g.userData.lebendig=false; verschmelze(f.g); k.kreis(x,z,.42);
  k.anim.push(t=>{ f.g.rotation.y=dreh+Math.sin(t*.7+phase)*.18; });
}
/* weiße Taube (sitzt, pickt, flattert). Flügel bleiben beweglich, der Körper wird zusammengefasst */
function taube(par,x,y,z,dreh,gr){
  const v=MB.vogel(par,x,y,z,dreh,0xf6f6fa,0xe6e8f0); v.g.scale.setScalar(gr||1.6); v.fluegel.forEach(f=>{ f.userData.lebendig=true; }); verschmelze(v.g); return v;
}
/* goldene Note (schwebt auf) */
function note(par){ const n=lebt(par,0,0,0); ball(n,.07,GP,0,0,0,1.25,.85,1).rotation.z=.4; walze(n,.014,.24,GP,.075,.12,0); box(n,.1,.035,.025,GP,.11,.23,0); verschmelze(n); return n; }

/* ---------- Ausgang: die Spiegeltür ---------- */
function baueTuer(k,sc,hinten){
  const Z=HINTEN;
  /* Gang dahinter: rosa Marmor, Wände in Mint, Leuchtkugeln, am Ende rosa-goldenes Leuchten (erst beim Öffnen sichtbar) */
  const gang=gruppe(hinten,0,0,0), GM=Z-2.5;
  box(gang,4.0,.1,5.0,0xe8cccc,AX,-.045,GM); box(gang,1.6,.02,5.0,0xa8182a,AX,.012,GM); [-.7,.7].forEach(x=>box(gang,.08,.025,5.0,GOLD,AX+x,.018,GM));
  [-1,1].forEach(s=>{ box(gang,.2,5.0,5.0,MINTW,AX+s*1.95,2.5,GM); [-1.2,-2.6,-4.0].forEach(d=>box(gang,.16,5.0,.24,GOLD2,AX+s*1.82,2.5,Z+d)); [-1.9,-3.3].forEach(d=>hell(ball(gang,.17,LEUCHT,AX+s*1.75,3.3,Z+d))); });
  box(gang,4.0,.1,5.0,0xd8b8c8,AX,5.0,GM);
  const ende=new THREE.Mesh(new THREE.PlaneGeometry(3.8,4.9),new THREE.MeshBasicMaterial({map:gangBild()})); ende.position.set(AX,2.45,Z-4.95); gang.add(ende);
  verschmelze(gang); gang.visible=false;
  /* fester Rahmen: goldene Pfeiler, Rundbogen mit hellem Bogenfeld und Strahlen, Krone obenauf */
  const r=gruppe(hinten,0,0,0);
  [-1,1].forEach(s=>{ box(r,.5,4.8,.5,GP,AX+s*2.02,2.4,Z+.2); box(r,.72,.3,.62,GOLD2,AX+s*2.02,.15,Z+.22); box(r,.7,.26,.62,GOLD2,AX+s*2.02,4.7,Z+.22); hell(ball(r,.16,LEUCHT,AX+s*2.02,5.0,Z+.3)); });
  ring(r,2.02,.22,GP,AX,4.75,Z+.2,Math.PI); ring(r,1.78,.06,GOLD2,AX,4.75,Z+.42,Math.PI);
  const feld=new THREE.Mesh(new THREE.CircleGeometry(1.78,28,0,Math.PI),mat(ELFENBEIN)); feld.position.set(AX,4.75,Z+.04); r.add(feld);
  for(let i=0;i<7;i++){ const a=(i+.5)*Math.PI/7, st=box(r,.06,1.3,.03,GP,AX+Math.cos(a)*.95,4.75+Math.sin(a)*.95,Z+.07); st.rotation.z=a-Math.PI/2; }
  walze(r,.32,.06,GP,AX,4.78,Z+.1).rotation.x=Math.PI/2; hell(ball(r,.16,LEUCHT,AX,4.95,Z+.16));
  const kr=gruppe(r,AX,6.95,Z+.2); walze(kr,.42,.3,GP,0,0,0); [0,1,2,3,4].forEach(i=>{ const a=i*Math.PI/4.5-Math.PI*.44; box(kr,.13,.32,.1,GP,Math.sin(a)*.4,.28,Math.cos(a)*.12); ball(kr,.08,0xfff3c0,Math.sin(a)*.4,.48,Math.cos(a)*.12); }); ball(kr,.1,ROSENROT,0,0,.4);
  verschmelze(r);
  /* die beiden Spiegelflügel: Scharniere außen, schwingen nach hinten in den Gang */
  const sp=spiegelBild(); sp.wrapS=THREE.RepeatWrapping; const spM=new THREE.MeshBasicMaterial({map:sp});
  const fluegel=(s)=>{ const w=lebt(hinten,AX+s*1.75,0,Z+.12), m=-s;   /* m: Richtung von der Angel zur Mitte */
    box(w,1.75,4.6,.14,GP,m*.875,2.3,0); box(w,1.45,3.25,.06,GOLD2,m*.875,2.6,.06);
    schirm(w,spM,1.3,3.1,m*.875,2.6,.1);
    box(w,1.3,.85,.08,ELFENBEIN,m*.875,.66,.08); box(w,1.0,.55,.04,GP,m*.875,.66,.12); ball(w,.12,ROSA,m*.875,.66,.15,1,1,.5);
    ball(w,.08,GP,m*1.58,2.2,.14); box(w,.05,.36,.06,GP,m*1.58,2.2,.12);
    [.6,3.9].forEach(y=>walze(w,.06,.45,GP,0,y,0));
    verschmelze(w); return w; };
  const wl=fluegel(-1), wr=fluegel(1);
  /* Zahlenschloss links daneben auf einer goldgerahmten Platte, gut sichtbar */
  const zs=gruppe(hinten,AX-3.3,0,Z);
  box(zs,1.4,1.4,.1,ELFENBEIN,0,1.65,.06); box(zs,1.55,.1,.14,GP,0,2.38,.08); box(zs,1.55,.1,.14,GP,0,.92,.08); [-1,1].forEach(s=>box(zs,.1,1.5,.14,GP,s*.75,1.65,.08));
  const sl=MB.zahlenschloss(zs,0,1.62,.25); sl.scale.setScalar(1.3); verschmelze(zs);
  const licht=new THREE.PointLight(0xffd0e0,0,12,1.5); licht.position.set(AX,2.8,Z-3.0); sc.add(licht);
  k.kasten(AX,Z+.45,4.8,1.0);
  return ausgang(k,{ name:'Spiegeltür', einfach:'Tür mit Spiegel', steh:[AX,-11.2], durch:[AX,-17.6],
    treffer:{x:AX,y:2.4,z:-12.9,b:4.6,h:4.8,t:1.3}, schildOben:[AX,7.6,-12.8], glanz:[AX-3.3,1.65,-12.6],
    bewege:(auf,t)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), q=a*a*(3-2*a);
      wl.rotation.y=q*1.45; wr.rotation.y=-q*1.45; gang.visible=auf>.02; licht.intensity=1.6*auf; sp.offset.x=((t||0)*.04)%1; } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  GP=new THREE.MeshPhongMaterial({color:GOLD,specular:0xfff2c0,shininess:60});
  LEUCHT=mat(0xfff4cc,{emissive:0xf0cc70});
  KL=new THREE.SphereGeometry(1,8,6); KL6=new THREE.SphereGeometry(1,6,4); KEGEL6=new THREE.ConeGeometry(1,1,6);
  const h=MB.huelle(k,{ B,T,H, himmelLicht:0xfff0e6, grund:0x8a6a70, staerke:.74, sonne:0xffd8c0, sonneStaerke:.36,
    wandBild:tapeteBild(), bodenBild:marmorBild(), bodenWdh:[B/6,T/6], leiste:GOLD2, sockel:1.1, sockelFarbe:ELFENBEIN, oeffnung:{x:AX,b:3.6,h:4.75} });
  sc.background=new THREE.Color(0x1c1420);
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände: Halbsäulen, Fenster, Vorhänge, Girlanden, Goldgesims ---------- */
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  const fm=new THREE.MeshBasicMaterial({map:abendBild(),transparent:true,alphaTest:.5});
  const PH=[-17.6,-11.6,-5.4,0.6,11.9,17.6], PL=[-12.0,-5.0,10.0], PR=[-7.4,-3.1,2.65,7.75];
  PH.forEach(x=>pilaster(dh,x,HINTEN,0)); PL.forEach(z=>pilaster(dl,-B/2,z,Math.PI/2)); PR.forEach(z=>pilaster(dr,B/2,z,-Math.PI/2));
  [-14.6,-8.6,14.6].forEach(x=>fenster(dh,x,HINTEN,0,fm));
  [-8.6,6.3].forEach(z=>fenster(dl,-B/2,z,Math.PI/2,fm));
  [-10.4,-.2,11.0].forEach(z=>fenster(dr,B/2,z,-Math.PI/2,fm));
  /* Goldgesims oben und Goldband über der Täfelung */
  box(dh,B,.24,.3,GP,0,6.55,HINTEN+.15); [-1,1].forEach((v,i)=>box([dl,dr][i],.3,.24,T,GP,v*(B/2-.15),6.55,0));
  box(dh,B,.06,.06,GOLD2,0,1.24,HINTEN+.12); [-1,1].forEach((v,i)=>box([dl,dr][i],.06,.06,T,GOLD2,v*(B/2-.12),1.24,0));
  /* Kletterrosen hinter der Glitzertreppe (links, ohne Fläche) und Baldachin hinter dem Thron (rechts) */
  rosenranken(dl,[-.4,.3,1.0,1.7,3.2,3.75]);
  { const q=gruppe(dr,B/2,0,5.0); q.rotation.y=-Math.PI/2;
    box(q,3.0,5.0,.08,SAMT,0,3.1,.05); [-1,1].forEach(s=>box(q,.1,5.0,.12,GP,s*1.5,3.1,.08)); box(q,3.4,.55,.4,SAMT,0,5.95,.25); box(q,3.4,.1,.44,GP,0,5.65,.25);
    [-1,1].forEach(s=>{ rohr(q,.18,.26,5.4,0xa8203a,s*1.75,2.9,.3,10); ring(q,.3,.05,GP,s*1.75,2.4,.46); });
    const kr=gruppe(q,0,6.55,.3); walze(kr,.38,.28,GP,0,0,0); [-.3,0,.3].forEach((a,i)=>{ box(kr,.12,.3,.1,GP,a,.26,.2); ball(kr,.08,0xfff3c0,a,.45,.2); }); ball(kr,.09,ROSENROT,0,0,.38); }
  /* Girlanden zwischen den Halbsäulen (Instanzen) */
  { const F=[], L=[]; [[-17.6,-11.6],[-11.6,-5.4],[-5.4,0.6],[11.9,17.6]].forEach(([a,b])=>girlande(F,L,a,HINTEN,b,HINTEN,0,1,6.3,.6)); MB.viele(dh,KL6,F); MB.viele(dh,KL6,L); }
  { const F=[], L=[]; [[-13.3,-12.0],[-12.0,-5.0],[-5.0,1.5],[1.5,10.0],[10.0,13.3]].forEach(([a,b])=>girlande(F,L,-B/2,a,-B/2,b,1,0,6.3,.55)); MB.viele(dl,KL6,F); MB.viele(dl,KL6,L); }
  { const F=[], L=[]; [[-13.3,-7.4],[-7.4,-3.1],[-3.1,2.65],[2.65,7.75],[7.75,13.3]].forEach(([a,b])=>girlande(F,L,B/2,a,B/2,b,-1,0,6.3,.55)); MB.viele(dr,KL6,F); MB.viele(dr,KL6,L); }
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });

  /* Querbalken unter dem Wandabschluss: daran hängt der Kronleuchter (der Saal hat keine Decke) */
  { const qb=gruppe(sc,0,0,0); box(qb,B,.2,.36,ELFENBEIN,0,6.98,-4.5); [6.88,7.08].forEach(y=>box(qb,B,.04,.4,GP,0,y,-4.5));
    [-1,1].forEach(v=>{ box(qb,.5,.6,.5,GP,v*(B/2-.25),6.75,-4.5); kugel(qb,.1,GP,v*(B/2-.25),6.4,-4.5); });
    verschmelze(qb); ohneSchatten(qb); }

  /* ---------- Boden: roter Läufer zur Spiegeltür, Rosette unter dem Kronleuchter, Tanzkreis ---------- */
  { const lt=laeuferBild(); lt.wrapS=lt.wrapT=THREE.RepeatWrapping; lt.repeat.set(1,26.2/4);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,26.2),new THREE.MeshLambertMaterial({map:lt})); m.rotation.x=-Math.PI/2; m.position.set(AX,.022,.4); m.receiveShadow=true; sc.add(m);
    const ro=new THREE.Mesh(new THREE.PlaneGeometry(4.0,4.0),new THREE.MeshLambertMaterial({map:rosetteBild(),transparent:true,depthWrite:false})); ro.rotation.x=-Math.PI/2; ro.position.set(-6,.02,-4.5); ro.receiveShadow=true; sc.add(ro);
    const tk=gruppe(sc,11.6,0,9.8); flach(ring(tk,1.15,.05,GP,0,.03,0)); flach(ring(tk,.95,.025,GOLD2,0,.025,0)); verschmelze(tk); ohneSchatten(tk); }

  /* ---------- Deko am Rand (alles mit Hindernis) ---------- */
  const v=gruppe(sc,0,0,0);
  baeumchen(v,k,-16.9,-12.4,1.05); baeumchen(v,k,16.9,-12.4,1.05); baeumchen(v,k,16.9,7.7,.9); baeumchen(v,k,-17.1,12.9,.9);
  rosensockel(v,k,11.0,-12.7,PASTELLBLAU); rosensockel(v,k,-17.0,-5.2,ROSA); rosensockel(v,k,17.0,-1.6,ROSA); rosensockel(v,k,-10.6,-12.7,ROSA);
  lampenstaender(v,k,15.4,2.5); lampenstaender(v,k,15.4,7.5); lampenstaender(v,k,9.95,-12.6);
  /* entlang des Läufers: Rosensäulen vorn und hinten, Lampenständer in der Mitte */
  [4.5,9.5].forEach((x,i)=>{ rosensockel(v,k,x,0,i?ROSA:PASTELLBLAU); lampenstaender(v,k,x,6); rosensockel(v,k,x,9.5,i?PASTELLBLAU:ROSA); });
  /* Sitzbänke an den Wänden, Buffet links, Musikerpodest rechts vorn an der Wand */
  sitzbank(v,k,-17.3,-2.4,Math.PI/2); sitzbank(v,k,-17.3,-10.2,Math.PI/2); sitzbank(v,k,17.3,-9.6,-Math.PI/2); sitzbank(v,k,17.3,10.0,-Math.PI/2);
  buffet(v,k,-16.4,5.9); musikerpodest(v,k,15.6,12.5);
  ohneSchatten(v); verschmelze(v);

  /* ---------- Licht: warm und festlich (mit Kronleuchter und Gang fünf Punktlichter) ---------- */
  [[-6,5.5,2,.45,22],[9,5.5,0,.45,22],[13,4,-1,.32,12]].forEach(([x,y,z,i,d])=>{ const l=new THREE.PointLight(0xffe2c8,i,d,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- goldener Glitzer in der Luft ---------- */
  { const N=110, pos=new Float32Array(N*3), b=[];
    for(let i=0;i<N;i++) b.push([-17+zufall()*34, 2.2+zufall()*4, -13+zufall()*23, zufall()*6.3]);
    const pk=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xfff0b0,size:.16,map:leuchtBild('rgba(255,244,190,1)'),alphaTest:.02,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));
    pk.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3)); pk.frustumCulled=false; sc.add(pk);
    k.anim.push(t=>{ for(let i=0;i<N;i++){ const e=b[i]; pos[i*3]=e[0]+Math.sin(t*.25+e[3])*.4; pos[i*3+1]=e[1]+Math.sin(t*.4+e[3]*1.7)*.35; pos[i*3+2]=e[2]+Math.cos(t*.22+e[3])*.35; }
      pk.geometry.attributes.position.needsUpdate=true; pk.material.opacity=.65+Math.sin(t*1.3)*.2; }); }

  /* ---------- Leben ---------- */
  /* Prinzessin und Prinz tanzen vorn rechts im Kreis */
  { const cg=lebt(sc,11.6,0,9.8);
    const pr=MB.person(null,cg,.42,0,-Math.PI/2,{ rock:true, farbe:PASTELLBLAU, haar:0xf0c860, ruhig:true });
    rohr(pr.rumpf,.3,.78,.92,PASTELLBLAU,0,.46,0,18); ring(pr.rumpf,.78,.03,WEISS,0,.02,0).rotation.x=Math.PI/2; ring(pr.kopf,.17,.035,GP,0,.3,0).rotation.x=Math.PI/2; ball(pr.kopf,.05,0xfff3c0,0,.34,.16);
    const pz=MB.person(null,cg,-.42,0,Math.PI/2,{ farbe:0xf4f2ec, hose:SAMTBLAU, haar:HOLZ2, schuh:SCHWARZ, ruhig:true });
    box(pz.rumpf,.07,.62,.5,ROT,0,1.15,0).rotation.x=.5; [1.05,1.2,1.35].forEach(y=>ball(pz.rumpf,.03,GP,0,y,.3)); ring(pz.kopf,.18,.04,GP,0,.3,0).rotation.x=Math.PI/2;
    [pr,pz].forEach(f=>{ f.armL.rotation.x=-1.0; f.armR.rotation.x=-1.25; f.armL.rotation.z=.25; f.armR.rotation.z=-.25; });
    k.kreis(11.6,9.8,1.2);
    k.anim.push(t=>{ cg.rotation.y=t*.9; cg.position.y=Math.abs(Math.sin(t*1.8))*.05; pr.rumpf.rotation.z=Math.sin(t*1.8)*.05; pz.rumpf.rotation.z=-Math.sin(t*1.8)*.05;
      pr.kopf.rotation.z=Math.sin(t*.9)*.12; pz.kopf.rotation.z=-Math.sin(t*.9)*.1; pr.armR.rotation.x=-1.25+Math.sin(t*1.8)*.12; pz.armR.rotation.x=-1.25-Math.sin(t*1.8)*.12; }); }
  /* zwei weitere Tanzpaare in der Saalmitte, Gäste am Rand */
  tanzpaar(sc,k,1.8,-7.4,ROSA,0x6a4020,0x3a5aa8,0); tanzpaar(sc,k,-1.6,-1.0,0xf6e6a0,0x2a1a10,0x2a6a5a,2.2);
  gast(sc,k,13.6,-10.6,.9,{ rock:true, farbe:0xb8a0e0, haar:0xc89040 },0); gast(sc,k,14.5,-10.0,-2.3,{ farbe:0x8a1a3a, hose:SCHWARZ, haar:0x4a3020, schuh:SCHWARZ },1.4);
  gast(sc,k,-14.6,-3.4,.6,{ rock:true, farbe:0x9ad8c0, haar:0x2a1a10 },2.1); gast(sc,k,-13.8,-2.6,-2.6,{ farbe:SAMTBLAU, hose:0xf4f2ec, haar:0xd8b060, schuh:SCHWARZ },.7);
  gast(sc,k,-8.2,7.5,.8,{ rock:true, farbe:0xf0b0c8, haar:0x8a5020 },3.0);
  /* zwei Mäuschen flitzen hinter der Kürbiskutsche */
  maeuschen(k,[[-16.2,11.4],[-10.8,11.4],[-10.6,12.6],[-16.2,12.7]],1.1,0);
  maeuschen(k,[[-16.2,11.4],[-10.8,11.4],[-10.6,12.6],[-16.2,12.7]],1.1,7);

  return { tuer, start:[-5,6.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-15.8,-11.6],[-12.6,-10.8],[-5.0,-11.8],[1.2,-10.6],[10.8,-11.2],[15.6,-11.4],[16.2,-8.0],[8.8,-6.8],[3.2,-5.6],[-10.6,-4.2],
  [-13.6,5.2],[-8.6,3.6],[-1.8,9.6],[6.0,2.0],[12.0,1.0],[16.0,9.8],[12.6,12.6],[-8.6,11.4],[0.6,12.0],[-12.8,-6.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-6, z:-4.5, steh:[-6,-2.3], treffer:[3.0,2.6,3.0], trefferY:2.9, baue(g0,k){ /* 1 Kronleuchter (hängt am Querbalken, Unterkante etwa 3,1) */
      /* Kette vom Kronleuchter (Oberkante 5,2) bis zum Querbalken (Unterkante 6,9) mit Deckenrosette und Haken */
      walze(g0,.035,1.7,GP,0,6.05,0); [5.45,5.85,6.25,6.6].forEach(y=>kugel(g0,.06,GP,0,y,0));
      walze(g0,.32,.06,GP,0,6.86,0); walze(g0,.2,.06,GOLD2,0,6.8,0); flach(ring(g0,.36,.03,GP,0,6.85,0)); ring(g0,.07,.018,GP,0,6.72,0);
      const g=gruppe(g0,0,-.4,0);   /* der Leuchter selbst hängt 0,4 tiefer als früher */
      walze(g,.09,1.7,GP,0,4.75,0); [4.0,4.55,5.15,5.6].forEach((y,i)=>kugel(g,.13-i*.015,GP,0,y,0)); kugel(g,.17,KRISTALL,0,3.72,0,.8,1.3,.8);
      [[1.3,4.3],[.85,4.95],[.45,5.5]].forEach(([r,y])=>{ flach(ring(g,r,.05,GP,0,y,0)); });
      for(let i=0;i<8;i++){ const a=i*Math.PI/4, cx=Math.cos(a)*1.3, cz=Math.sin(a)*1.3;
        strich(g,[0,4.95,0],[cx*.6,4.75,cz*.6],.03,GP); strich(g,[cx*.6,4.75,cz*.6],[cx,4.35,cz],.03,GP);
        rohr(g,.06,.12,.12,GP,cx,4.42,cz,10); hell(kugel(g,.12,LEUCHT,cx,4.6,cz,1,1.2,1)); }
      for(let i=0;i<6;i++){ const a=i*Math.PI/3+.3; hell(kugel(g,.09,LEUCHT,Math.cos(a)*.85,5.12,Math.sin(a)*.85)); }
      /* Kristalle als Instanzen: Tropfen unter den Ringen und Perlenketten */
      const K=[], P=[];
      [[1.3,4.25,24],[.85,4.9,16],[.45,5.45,10]].forEach(([r,y,n])=>{ for(let i=0;i<n;i++){ const a=i*Math.PI*2/n; K.push([Math.cos(a)*r,y-.2,Math.sin(a)*r,.06,.26,.06,i%3?KRISTALL:0xfff6e0,0,Math.PI]); } });
      for(let i=0;i<8;i++){ const a0=i*Math.PI/4, a1=a0+Math.PI/4; for(let j=1;j<8;j++){ const u=j/8, a=a0+(a1-a0)*u; P.push([Math.cos(a)*1.3,4.3-Math.sin(Math.PI*u)*.32,Math.sin(a)*1.3,.045,.045,.045,KRISTALL]); } }
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; for(let j=1;j<5;j++) P.push([Math.cos(a)*.13,3.95-j*.1,Math.sin(a)*.13,.04,.04,.04,KRISTALL]); }
      MB.viele(g,KEGEL6,K); MB.viele(g,KL6,P);
      /* Funkeln */
      schein(g,'rgba(255,240,190,.35)',0,4.6,0,4.2);
      [[1.1,4.1,.6,0],[-.9,4.2,.8,1.3],[.3,4.0,-1.2,2.6],[-1.2,4.4,-.4,3.9],[.7,5.0,.5,5.1],[-.4,4.85,.6,.7],[.2,3.6,.1,2.0]].forEach(([x,y,z,p])=>funkel(g,k,x,y,z,.7,p));
      const l=new THREE.PointLight(0xffe8b8,.95,17,1.5); l.position.set(g0.position.x,3.4,g0.position.z); k.scene.add(l);
      k.anim.push(t=>{ l.intensity=.95+Math.sin(t*1.7)*.05; });
      ohneSchatten(g0); } },
  { x:-2.5, z:HINTEN, wand:'hinten', steh:[-2.5,-11.3], kasten:[2.8,.8], treffer:[2.7,3.4,.6], trefferY:1.5, baue(g){ /* 2 Bild vom König */
      box(g,2.6,3.1,.14,GP,0,3.15,.08); box(g,2.3,2.8,.06,GOLD2,0,3.15,.16); MB.tafel(g,koenigBild(),2.0,2.5,0,3.15,.2);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.12,GP,a*1.3,3.15+b*1.55,.16));
      const kr=gruppe(g,0,4.85,.12); walze(kr,.3,.24,GP,0,0,0); [-.22,0,.22].forEach(a=>{ box(kr,.1,.24,.08,GP,a,.22,.14); ball(kr,.07,0xfff3c0,a,.38,.14); }); ball(kr,.07,ROSENROT,0,0,.3);
      box(g,1.2,.08,.2,GP,0,1.48,.16); [-.45,.45].forEach(a=>ball(g,.08,GP,a,1.48,.24));
      ohneSchatten(g); } },
  { x:-12.0, z:1.5, steh:[-9.0,1.5], kasten:[4.8,4.6], treffer:[4.6,2.6,4.2], baue(g,k){ /* 3 Glitzertreppe mit gläsernem Schuh (fünf breite Stufen, oben ein Absatz bis zur Wand) */
      const STUFE=[0xf6f2ff,0xe0f4f2], G=[], ZT=2.1;
      for(let i=0;i<5;i++){ const xf=2.3-i*.7, w=xf+2.4;
        box(g,w,.36,2*ZT,STUFE[i%2],(xf-2.4)/2,i*.36+.18,0); box(g,.07,.07,2*ZT+.04,GP,xf,(i+1)*.36,0);
        box(g,.7,.012,1.4,0xa8182a,xf-.35,(i+1)*.36+.006,0); box(g,.08,.38,1.42,0xa8182a,xf+.005,i*.36+.18,0);
        for(let j=0;j<16;j++){ const zz=-1.95+zufall()*3.9; if(Math.abs(zz)<.75 || (i===1 && zz>.6)) continue; G.push([xf-.05-zufall()*.6,(i+1)*.36+.015,zz,.03,.018,.03,[0xffffff,GOLD,0xf8d0e0,KRISTALL][j%4]]); } }
      /* Absatz oben bis zur Wand, vorn mit Goldkante und Röschen */
      box(g,3.5,1.8,2*ZT,STUFE[0],-4.15,.9,0); box(g,3.5,.07,.07,GP,-4.15,1.8,ZT); box(g,3.5,.07,.07,GP,-4.15,.07,ZT);
      for(let i=0;i<9;i++) G.push([-2.6-i*.38,1.62,ZT+.04,.09,.09,.09,[ROSENROT,ROSA,WEISS][i%3]]);
      box(g,8.2,.08,2*ZT+.1,GP,-1.8,.04,0);
      k.kasten(-12.0-4.15,1.5,3.5,4.6);
      /* Seitenwange und Geländer hinten (runde Docken, glatter Handlauf) */
      for(let i=0;i<5;i++){ const xf=2.3-i*.7, y=(i+1)*.36; box(g,.7,y+.1,.14,ELFENBEIN,xf-.35,(y+.1)/2,-ZT+.33); walze(g,.045,.8,GP,xf-.35,y+.4,-ZT+.33); kugel(g,.07,GP,xf-.35,y+.82,-ZT+.33); }
      strich(g,[2.3,1.0,-ZT+.33],[-.85,2.62,-ZT+.33],.05,GP); box(g,5.05,.07,.1,GP,-3.375,2.62,-ZT+.33); [-1.6,-2.4,-3.2,-4.0,-4.8,-5.6].forEach(x=>{ walze(g,.045,.8,GP,x,2.2,-ZT+.33); });
      kugel(g,.14,GP,2.3,1.05,-ZT+.33); walze(g,.1,1.0,MARMOR,2.3,.5,-ZT+.33);
      MB.viele(g,KL6,G);
      /* auf dem Absatz: Rosenvase */
      rohr(g,.16,.24,.5,PASTELLBLAU,-1.8,2.05,1.3,12); [[0,0],[.15,.08],[-.14,.06],[.05,-.15]].forEach(([a,b],i)=>kugel(g,.14,[ROSENROT,ROSA,WEISS,ROSA][i],-1.8+a,2.42+(i?-.05:0),1.3+b)); kugel(g,.22,LAUB3,-1.8,2.3,1.3,1.2,.4,1.2);
      /* der gläserne Schuh auf einem rosa Kissen, zweite Stufe, neben dem Läufer (zur Kamera hin) */
      const ki=gruppe(g,1.25,.72,1.4); ki.rotation.y=1.6;
      box(ki,.5,.14,1.2,0xf4a0c0,0,.07,0); box(ki,.42,.04,1.1,0xf8c0d4,0,.15,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>kugel(ki,.05,GP,a*.25,.07,b*.6)); kugel(ki,.04,GP,0,.17,0);
      const glas=new THREE.MeshPhongMaterial({color:0x7cd0ff,emissive:0x1a4a70,specular:0xffffff,shininess:120,transparent:true,opacity:.9,depthWrite:false});
      const sh=lebt(g,1.25,.88,1.4); sh.rotation.y=.1; sh.scale.setScalar(2.9);
      ball(sh,.1,glas,.15,.04,0,1.8,.45,.7); ball(sh,.09,glas,-.12,.13,0,.95,.9,.75).rotation.z=-.5; rohr(sh,.045,.018,.24,glas,-.22,.12,0,10); box(sh,.05,.025,.05,glas,-.22,.012,0); box(sh,.42,.03,.12,glas,.02,.06,0).rotation.z=-.3;
      ball(sh,.035,0xffffff,.2,.08,0); ball(sh,.03,ROSA,.06,.1,.06); flach(ring(sh,.075,.008,0xffffff,-.08,.17,0)).scale.set(1.3,.9,1);
      /* deutliches Funkeln am Schuh */
      schein(g,'rgba(210,240,255,.45)',1.25,1.35,1.4,1.0);
      [[1.25,1.45,1.4,1.3,0],[1.35,1.05,2.0,.9,1.1],[1.15,1.2,.85,.9,2.3],[1.5,1.6,1.7,.7,3.4],[1.0,1.0,1.6,.7,4.6]].forEach(([x,y,z,gr,p])=>funkel(g,k,x,y,z,gr,p,'rgba(220,245,255,.98)'));
      funkel(g,k,-.5,2.3,-.6,.7,1.1); funkel(g,k,1.6,.9,-1.2,.6,3.3); funkel(g,k,-1.2,2.1,.9,.55,4.4);
      ohneSchatten(g); } },
  { x:-10.0, z:-6.5, r:1.7, steh:[-10.0,-4.3], treffer:[3.2,2.6,3.2], baue(g,k){ /* 4 Taubenbrunnen */
      rohr(g,1.58,1.42,.55,MARMOR,0,.28,0,28); flach(ring(g,1.55,.1,GP,0,.56,0)); walze(g,1.45,.04,0x7ac8ec,0,.5,0);
      walze(g,1.7,.08,MARMOR2,0,.04,0);
      walze(g,.24,1.25,MARMOR,0,1.1,0); [.62,1.6].forEach(y=>walze(g,.3,.1,GP,0,y,0));
      rohr(g,.72,.26,.28,MARMOR,0,1.78,0,22); flach(ring(g,.72,.05,GP,0,1.92,0)); walze(g,.66,.03,0x8ad0f0,0,1.9,0);
      walze(g,.1,.4,MARMOR,0,2.1,0); ball(g,.17,MARMOR,0,2.35,0); ball(g,.07,GP,0,2.52,0);
      /* Wasservorhang vom oberen Becken und Kreise im Wasser */
      const wasser=new THREE.MeshBasicMaterial({color:0xcff0ff,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide});
      rohr(g,.74,1.0,1.3,wasser,0,1.25,0,22,true);
      const kreise=[0,1].map(i=>{ const m=new THREE.Mesh(new THREE.RingGeometry(.9,.98,32),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.53; g.add(m); return m; });
      /* springendes Wasser oben (Punkte) */
      const N=48, pos=new Float32Array(N*3), wp=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xe0f6ff,size:.08,transparent:true,opacity:.9,depthWrite:false}));
      wp.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3)); wp.frustumCulled=false; g.add(wp);
      /* Tauben: drei auf dem Rand, eine oben, eine trippelt, eine fliegt */
      const T1=[[.4,0],[2.3,2.1],[4.3,4.0]].map(([a,p])=>({ v:taube(g,Math.cos(a)*1.5,.6,Math.sin(a)*1.5,-a-Math.PI/2+.4,1.6), p }));
      T1.push({ v:taube(g,.5,1.95,.2,2.0,1.4), p:5.2 });
      const lauf=lebt(g,0,0,0), lt=taube(lauf,1.95,0,0,Math.PI/2,1.6);
      const flug=lebt(g,0,0,0), ft=taube(flug,2.7,3.2,0,Math.PI/2,1.5);
      k.anim.push(t=>{
        T1.forEach(({v,p})=>{ v.g.rotation.z=-Math.max(0,Math.sin(t*1.4+p)-.4)*.9; v.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*Math.max(0,Math.sin(t*.6+p)-.86)*4.5); });
        lauf.rotation.y=t*.2; lt.g.position.y=Math.abs(Math.sin(t*7))*.03; lt.g.rotation.z=-Math.max(0,Math.sin(t*1.1)-.6)*.9;
        flug.rotation.y=t*.55; ft.g.position.y=3.2+Math.sin(t*1.1)*.3; ft.fluegel.forEach((f,i)=>f.rotation.x=(i?-1:1)*(.2+Math.sin(t*14)*.9));
        kreise.forEach((m,i)=>{ const u=(t*.35+i*.5)%1; m.scale.setScalar(.3+u*1.2); m.material.opacity=.45*(1-u); });
        for(let i=0;i<N;i++){ const a=i*2.39996, u=((t*.55+i/N)%1), r=.12+u*.6; pos[i*3]=Math.cos(a)*r; pos[i*3+1]=2.45+u*.55-u*u*1.05; pos[i*3+2]=Math.sin(a)*r; }
        wp.geometry.attributes.position.needsUpdate=true; });
      ohneSchatten(g); } },
  { x:0.5, z:2.2, dreh:.35, r:.9, steh:[0.5,4.3], treffer:[1.8,2.9,1.4], baue(g,k){ /* 5 Goldene Harfe (spielt von selbst) */
      box(g,1.4,.2,.75,GOLD2,.05,.1,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.08,GP,.05+a*.62,.04,b*.3));
      walze(g,.1,2.4,GP,-.5,1.4,0); [.35,1.3,2.62].forEach((y,i)=>ball(g,[.14,.12,.15][i],GP,-.5,y,0)); ball(g,.07,ROSA,-.5,2.75,0);
      strich(g,[-.42,.3,0],[.64,1.48,0],.14,GOLD2); [.0,.25,.5,.75].forEach(u=>ball(g,.06,ROSA,-.42+1.06*u,.3+1.18*u+.12,.1));
      const P0=[-.5,2.62], P1=[.35,3.05], P2=[.66,1.5], q=u=>[(1-u)*(1-u)*P0[0]+2*u*(1-u)*P1[0]+u*u*P2[0],(1-u)*(1-u)*P0[1]+2*u*(1-u)*P1[1]+u*u*P2[1]];
      for(let i=0;i<8;i++){ const a=q(i/8), b=q((i+1)/8); strich(g,[a[0],a[1],0],[b[0],b[1],0],.075,GP); ball(g,.08,GP,b[0],b[1],0); }
      ball(g,.12,GP,P2[0],P2[1],0);
      /* Saiten: eigene Gruppe, zittert leicht */
      const str=lebt(g,0,0,0), probe=[]; for(let i=0;i<=40;i++) probe.push(q(i/40));
      for(let i=0;i<10;i++){ const x=-.36+i*.1, yb=.3+(x+.42)*(1.18/1.06)+.06; let best=probe[0]; probe.forEach(p=>{ if(Math.abs(p[0]-x)<Math.abs(best[0]-x)) best=p; });
        const yt=best[1]-.06; if(yt>yb+.1) walze(str,.011,yt-yb,i%3===1?0xf2a0b4:0xfff6d0,x,(yt+yb)/2,0); }
      verschmelze(str);
      const noten=[0,1,2].map(()=>note(g));
      [[.1,1.9,.15,0],[.4,1.4,.12,1.6],[-.2,1.2,.1,3.1]].forEach(([x,y,z,p])=>funkel(g,k,x,y,z,.55,p,'rgba(255,236,160,.9)'));
      k.anim.push(t=>{ str.position.x=Math.sin(t*41)*.006; str.position.z=Math.sin(t*37)*.004;
        noten.forEach((n,i)=>{ const u=(t*.3+i/3)%1; n.position.set(.25+Math.sin(u*6+i*2)*.3,1.7+u*1.6,.1+i*.05); n.rotation.z=Math.sin(t*2+i)*.3; n.scale.setScalar(u<.75?1:Math.max(.01,(1-u)*4)); }); });
      ohneSchatten(g); } },
  { x:B/2, z:-5.2, dreh:-Math.PI/2, wand:'rechts', steh:[16.2,-5.2], kasten:[.8,2.9], treffer:[2.8,2.3,.6], trefferY:1.9, baue(g){ /* 6 Tanzschritt-Tafel */
      box(g,2.75,2.05,.12,GP,0,3.05,.07); box(g,2.55,1.85,.04,ELFENBEIN,0,3.05,.14); MB.tafel(g,tanzBild(),2.45,1.73,0,3.05,.17);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.1,GP,a*1.37,3.05+b*1.02,.14));
      ball(g,.16,ROSA,0,4.2,.16,1.1,.9,.6); [-1,1].forEach(s=>{ ball(g,.14,ROSA,s*.2,4.22,.15,1.3,.7,.5); strich(g,[s*.08,4.15,.16],[s*.3,3.85,.16],.03,ROSA); });
      ohneSchatten(g); } },
  { x:12.0, z:-5.6, r:1.1, steh:[12.0,-3.5], treffer:[2.2,2.5,2.2], baue(g,k){ /* 7 Festtorte auf dem runden Tisch */
      walze(g,1.0,.06,ELFENBEIN,0,.95,0); rohr(g,1.02,1.12,.55,0xf6c8d8,0,.7,0,24,true); flach(ring(g,1.02,.03,GP,0,.93,0)); walze(g,.12,.9,GP,0,.45,0); walze(g,.5,.06,GP,0,.03,0);
      [0,1,2,3,4,5,6,7,8,9].forEach(i=>{ const a=i*Math.PI/5; ball(g,.09,0xf2a0b8,Math.cos(a)*1.08,.86,Math.sin(a)*1.08,1,.8,1); });
      walze(g,.1,.26,GP,0,1.1,0); walze(g,.58,.04,GP,0,1.25,0);
      walze(g,.48,.38,ZUCKER,0,1.46,0); walze(g,.36,.32,WEISS,0,1.81,0); walze(g,.24,.28,MINZE,0,2.11,0);
      [[.48,1.65],[.36,1.97],[.24,2.25]].forEach(([r,y])=>{ flach(ring(g,r,.035,WEISS,0,y,0)); for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.04,WEISS,Math.cos(a)*r,y-.06,Math.sin(a)*r,1,1.5,1); } });
      for(let i=0;i<8;i++){ const a=i*Math.PI/4+.2; ball(g,.06,ROT,Math.cos(a)*.4,1.69,Math.sin(a)*.4,1,1.2,1); }
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; ball(g,.045,ROSA,Math.cos(a)*.29,2.0,Math.sin(a)*.29); }
      const kr=gruppe(g,0,2.3,0); walze(kr,.12,.12,GP,0,.06,0); [0,1,2,3,4].forEach(i=>{ const a=i*Math.PI*2/5; ball(kr,.045,0xfff3c0,Math.cos(a)*.12,.16,Math.sin(a)*.12); }); ball(kr,.05,ROSENROT,0,.1,.12);
      /* Teller mit Tortenstückchen, Teetassen */
      [[.7,.35],[-.65,.45],[.1,-.75],[-.4,-.6]].forEach(([x,z],i)=>{ walze(g,.18,.03,WEISS,x,1.0,z); flach(ring(g,.17,.012,GP,x,1.02,z));
        if(i<2){ box(g,.14,.12,.1,ZUCKER,x,1.08,z).rotation.y=i; ball(g,.03,ROT,x,1.16,z); } else { rohr(g,.07,.05,.1,WEISS,x,1.07,z,10); ring(g,.035,.012,WEISS,x+.08,1.07,z); } });
      funkel(g,k,0,2.6,0,.7,.5); funkel(g,k,.4,1.8,.3,.5,2.4);
      ohneSchatten(g); } },
  { x:16.2, z:5.0, dreh:-Math.PI/2, kasten:[2.8,2.6], steh:[13.6,5.0], treffer:[2.2,3.5,1.6], baue(g){ /* 8 Thronsessel auf dem Podest */
      box(g,2.6,.25,2.2,SAMT,0,.125,0); box(g,2.64,.05,2.24,GP,0,.26,0); box(g,1.6,.12,.5,SAMT,0,.06,1.3); box(g,1.64,.03,.52,GP,0,.13,1.3);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>walze(g,.06,.45,GP,a*.55,.5,b*.4-.05));
      box(g,1.3,.18,1.0,GP,0,.78,-.05); box(g,1.18,.18,.9,0xc83a5a,0,.94,0);
      box(g,1.3,1.9,.18,GP,0,1.85,-.5); box(g,1.0,1.6,.05,0xc83a5a,0,1.8,-.39);
      vorn(walze(g,.65,.18,GP,0,2.8,-.5)); vorn(walze(g,.5,.05,0xc83a5a,0,2.8,-.39));
      [-1,1].forEach(s=>{ box(g,.14,.5,.9,GP,s*.66,1.15,-.05); ball(g,.12,GP,s*.66,1.42,.4); ball(g,.1,GP,s*.66,3.0,-.5); });
      ball(g,.1,0xfff8d0,0,2.2,-.36); ball(g,.07,ROSENROT,0,2.8,-.36);
      const kr=gruppe(g,0,3.5,-.5); walze(kr,.3,.24,GP,0,0,0); [0,1,2,3,4].forEach(i=>{ const a=i*Math.PI/4.5-Math.PI*.44; box(kr,.1,.26,.08,GP,Math.sin(a)*.28,.22,Math.cos(a)*.1); ball(kr,.06,0xfff3c0,Math.sin(a)*.28,.38,Math.cos(a)*.1); }); ball(kr,.07,ROSENROT,0,0,.3);
      ohneSchatten(g); } },
  { x:-13.3, z:9.2, kasten:[4.4,2.8], steh:[-10.4,9.2], treffer:[4.0,3.4,2.6], baue(g,k){ /* 9 Kürbiskutsche */
      for(let i=0;i<10;i++){ const a=i*Math.PI/5, m=ball(g,1,i%2?KUERBIS:0xe07418,Math.cos(a)*.6,1.75,Math.sin(a)*.6); m.scale.set(.72,1.05,.6); m.rotation.y=-a; }
      ball(g,.9,KUERBIS,0,1.75,0,1.05,1.12,1.05);
      flach(ring(g,1.3,.05,GP,0,1.75,0)); walze(g,.12,.3,LAUB3,0,2.92,0); ring(g,.18,.04,LAUB3,.16,3.05,0,Math.PI*1.4);
      [[.4,0],[-.35,.3],[0,-.4]].forEach(([x,z])=>ball(g,.3,LAUB2,x,2.78,z,1,.25,.7).rotation.y=x*3);
      const kr=gruppe(g,0,3.0,0); walze(kr,.3,.18,GP,0,.05,0); [0,1,2,3,4,5].forEach(i=>{ const a=i*Math.PI/3; ball(kr,.06,0xfff3c0,Math.cos(a)*.3,.2,Math.sin(a)*.3); });
      /* Tür mit warm leuchtendem Fenster (zur Kamera) */
      const t=gruppe(g,0,1.6,1.36); ring(t,.5,.06,GP,0,.1,0); hell(walze(t,.42,.04,mat(0xffe8a8,{emissive:0xe0b060}),0,.1,0)).rotation.x=Math.PI/2; box(t,.05,.84,.04,GP,0,.1,.04); box(t,.84,.05,.04,GP,0,.1,.04);
      box(g,.9,.06,.4,GP,0,.62,1.3); [-1,1].forEach(s=>walze(g,.03,.3,GP,s*.4,.46,1.3));
      /* goldene Räder */
      [[-1.15,.78],[1.15,.62]].forEach(([x,r])=>[-1,1].forEach(s=>{ const z=s*1.28, w=gruppe(g,x,r,z); ring(w,r,.065,GP,0,0,0); ring(w,r*.55,.03,GP,0,0,0); vorn(walze(w,.11,.14,GP,0,0,0));
        for(let i=0;i<6;i++){ box(w,.045,r*2-.08,.04,GOLD2,0,0,0).rotation.z=i*Math.PI/6; } }));
      [-1.15,1.15].forEach(x=>vorn(walze(g,.05,2.7,GOLD2,x,.7,0)));
      /* Kutschbock vorn, zwei Leuchtkugeln, goldene Ranken */
      box(g,.6,.12,1.2,GP,1.75,1.45,0); box(g,.55,.12,1.1,SAMT,1.75,1.55,0); box(g,.08,.5,1.2,GP,1.48,1.75,0); strich(g,[1.3,.9,0],[1.75,1.4,0],.05,GP);
      [-1,1].forEach(s=>{ walze(g,.03,.5,GP,1.95,1.75,s*.55); hell(ball(g,.1,LEUCHT,1.95,2.06,s*.55)); });
      [-1,1].forEach(s=>{ ring(g,.35,.03,GP,-1.25,1.2,s*.9,Math.PI); ring(g,.3,.03,GP,1.2,1.25,s*.95,Math.PI); });
      funkel(g,k,.6,2.7,.8,.7,.3); funkel(g,k,-.8,2.2,1.0,.6,2.1); funkel(g,k,1.95,2.1,.55,.5,3.6,'rgba(255,236,160,.9)');
      ohneSchatten(g); } },
  { x:3.6, z:7.4, r:.6, steh:[3.6,5.4], treffer:[1.2,1.9,1.2], baue(g,k){ /* 10 Spieluhr mit Tanzpaar auf dem Tischchen */
      walze(g,.36,.06,GP,0,.03,0); rohr(g,.05,.1,.3,GP,0,.2,0,10); walze(g,.045,.6,GP,0,.62,0); ball(g,.08,GP,0,.55,0);
      walze(g,.5,.06,ELFENBEIN,0,.95,0); flach(ring(g,.5,.025,GP,0,.95,0));
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.04,GP,a*.3,1.0,b*.2));
      box(g,.7,.3,.5,LACK,0,1.14,0); box(g,.72,.04,.52,GP,0,1.3,0); box(g,.72,.04,.52,GP,0,1.0,0); [-1,1].forEach(s=>box(g,.04,.3,.52,GP,s*.35,1.15,0));
      ball(g,.06,ROSA,0,1.15,.25,1,1,.4); [-.2,.2].forEach(a=>ball(g,.035,WEISS,a,1.15,.25,1,1,.4));
      /* offener Deckel mit Röschen innen */
      const lid=gruppe(g,0,1.32,-.25); lid.rotation.x=-1.95; box(lid,.7,.05,.5,ROSA,0,0,.25); box(lid,.56,.01,.38,0xfbe0ea,0,-.03,.25); ball(lid,.06,ROSENROT,0,-.04,.25,1,.4,1); ball(lid,.05,LAUB2,.08,-.04,.2,1,.3,.7);
      /* Drehteller mit kleinem Tanzpaar */
      walze(g,.2,.03,GP,0,1.335,0);
      const fig=lebt(g,0,1.35,0);
      kegel(fig,.07,.2,PASTELLBLAU,.06,.1,0); ball(fig,.035,HAUT,.06,.24,0); ball(fig,.036,0xf0c860,.055,.255,-.01);
      walze(fig,.035,.17,SAMTBLAU,-.06,.085,0); ball(fig,.033,HAUT,-.06,.21,0); ball(fig,.034,HOLZ2,-.065,.225,-.01); box(fig,.1,.03,.03,CREME,0,.16,0);
      verschmelze(fig);
      /* Aufziehschlüssel dreht sich */
      const cr=lebt(g,.36,1.14,0); quer(walze(cr,.02,.12,GP,.06,0,0)); box(cr,.03,.22,.06,GP,.12,0,0); [-1,1].forEach(s=>ball(cr,.045,GP,.12,s*.11,0)); verschmelze(cr);
      funkel(g,k,0,1.65,0,.45,0,'rgba(255,236,160,.9)'); funkel(g,k,.25,1.75,.1,.35,2.5,'rgba(255,236,160,.9)');
      k.anim.push(t=>{ fig.rotation.y=t*1.6; fig.position.y=1.35+Math.abs(Math.sin(t*3.2))*.015; cr.rotation.x=t*1.1; });
      ohneSchatten(g); } }
];

return { titel:'Der Ballsaal im Schloss', breite:B, tiefe:T, oben:['34,20,30','80,48,66','150,104,112'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Die Bibliothek im Märchenbuch (2D-Raum 5, tuerX 600). Riesige, warm beleuchtete Bibliothek: Regale mit bunten Büchern bis unter die Decke,
   eine Galerie mit Geländer an der Rückwand und der linken Wand, eine Wendeltreppe hinten rechts, rechts ein hohes Bogenfenster mit Abendhimmel.
   Leben: schwebende leuchtende Buchstaben, eine Eule auf dem Galerie-Geländer (dreht den Kopf, blinzelt, schlägt mit den Flügeln),
   zwei fliegende Bücher unter der Decke, eine Maus, im Riesenbuch blättert eine Seite um, die Federn im Tintenfass wiegen sich.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Sternen-Globus) und 10 (Rollende Bücherleiter) sind neu.
   Ausgang: ein riesiger stehender Buchdeckel in der Rückwand (x = -4,5), mit Buchrücken links und Seitenkanten rechts und oben.
   Das Zahlenschloss sitzt auf der goldenen Buchschließe. Beim Öffnen klappt der Deckel wie eine Tür auf, dahinter leuchtet ein heller
   Gang aus Buchseiten mit dem Weg nach Hause (Bild mit Haus, Weg und Morgenhimmel). */
RAEUME3D.maerchenbuch[4] = (function(){
const { GOLD, MESSING, CREME, WEISS, SCHWARZ, ROT, BLAU, GRUEN, LILA, ROSA, TUERKIS, ELFENBEIN, SAMT, LAUB, LAUB2, LAUB3, TERRAKOTTA, HAUT } = MB;
const B=36, T=27, H=7.6, Z=-13.5;
const AX=-4.5;                        /* Mitte des Buchdeckels */
const PFLAUME=0x6a2a5a, PFLAUME2=0x3e1838, DECKEL=0xb84a6a, NUSS=0x6a3e1e, NUSS2=0x42240e, PETROL=0x2f9a86, TINTENBLAU=0x24286a;
const HOLZ_HELL=0xb07a44;
const BUCHF=[0x8a2a3a,0x2a4a8a,0x2f6a3a,0xb8862a,0x6a2a5a,0x1f6a6a,0xc84a6a,0x5a341a,0xd8c8a0,0xc8642a,0x3a3a6a,0x9a3a1a,0x4a7a9a,0x7a8a2a];

const LB={}; const hell=c=>LB[c]||(LB[c]=basis(c));          /* geteiltes Leuchtmaterial, damit verschmelze() es zusammenfasst */
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const glatt=u=>u*u*(3-2*u);
const klemm=u=>Math.max(0,Math.min(1,u));
/* Bildflächen, Blick nach +z: leuchtend (schirm) oder beleuchtet (bildfeld) */
const schirm=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})); m.position.set(x,y,z); par.add(m); return m; };
const bildfeld=(par,tex,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex})); m.position.set(x,y,z); m.receiveShadow=true; par.add(m); return m; };
const rund=(g,x,y,w,h,r)=>{ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
const dreieck=(g,a,b,c,farbe)=>{ g.fillStyle=farbe; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.fill(); };
const kreis=(g,x,y,r,farbe)=>{ g.fillStyle=farbe; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };

/* ---------- Bilder ---------- */
/* Tapete: Pflaume mit goldenen Rauten */
function tapeteBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#5a2448'; g.fillRect(0,0,512,512);
    for(let i=0;i<8;i++) for(let j=0;j<8;j++){ const x=i*64+(j%2)*32, y=j*64+32;
      g.fillStyle='rgba(232,184,48,.3)'; g.beginPath(); g.moveTo(x,y-16); g.lineTo(x+10,y); g.lineTo(x,y+16); g.lineTo(x-10,y); g.fill();
      kreis(g,x+32,y,3,'rgba(255,226,150,.2)'); }
    g.fillStyle='rgba(0,0,0,.14)'; for(let x=0;x<512;x+=128) g.fillRect(x,0,3,512); });
}
/* Märchenkarte: Pergament mit Wolke, Turm, Hütte, Schloss, Wald, See und gestricheltem Weg */
function kartenBild(){
  return bild(512,352,(g)=>{ g.fillStyle='#f2e0b6'; g.fillRect(0,0,512,352);
    const r=g.createRadialGradient(256,176,90,256,176,300); r.addColorStop(0,'rgba(255,250,230,0)'); r.addColorStop(1,'rgba(150,100,40,.45)'); g.fillStyle=r; g.fillRect(0,0,512,352);
    g.fillStyle='#8ac0e0'; g.beginPath(); g.ellipse(392,276,72,36,-.2,0,7); g.fill();
    for(let i=0;i<9;i++){ const x=58+(i%5)*26+(i>4?13:0), y=262+(i>4?28:0); dreieck(g,[x,y-36],[x+15,y],[x-15,y],i%2?'#3a8a4a':'#2f6a3a'); g.fillStyle='#6a4a2a'; g.fillRect(x-3,y,6,8); }
    g.strokeStyle='#a07a50'; g.lineWidth=5; g.setLineDash([12,9]); g.beginPath(); g.moveTo(40,322); g.bezierCurveTo(160,330,170,214,250,214); g.bezierCurveTo(330,214,330,140,420,128); g.stroke(); g.setLineDash([]);
    [[74,74,24],[100,60,30],[128,76,22],[96,84,22]].forEach(p=>kreis(g,p[0],p[1],p[2],'#ffffff'));
    g.fillStyle='#c8b8e0'; g.fillRect(232,112,30,84); dreieck(g,[226,112],[247,74],[268,112],'#e07a9a'); g.fillStyle='#5a4a80'; g.fillRect(241,132,12,16);
    g.fillStyle='#b8743a'; g.fillRect(150,178,46,34); dreieck(g,[144,180],[173,152],[202,180],'#d83a2a'); g.fillStyle='#ffe080'; g.fillRect(160,188,10,10);
    g.fillStyle='#ead8ea'; g.fillRect(402,64,84,56); [398,436,474].forEach(x=>{ g.fillRect(x,40,18,34); dreieck(g,[x-4,40],[x+9,16],[x+22,40],'#d83a2a'); });
    g.fillStyle='#8a6a9a'; g.fillRect(436,92,16,28);
    kreis(g,330,306,11,'#d83a2a'); g.fillStyle='#3a8a4a'; g.fillRect(330,290,8,5);
    g.strokeStyle='#8a5a2a'; g.lineWidth=10; g.strokeRect(5,5,502,342); });
}
/* Buchstabenbild: drei bunte Kacheln A, B, C auf Pflaume */
function abcBild(){
  return bild(512,384,(g)=>{ g.fillStyle='#6a2a5a'; g.fillRect(0,0,512,384); g.strokeStyle='#e8b830'; g.lineWidth=6; g.strokeRect(22,22,468,340);
    [['A',96,'#d83a2a'],['B',256,'#1a5ab0'],['C',416,'#3a9a4a']].forEach(([t,x,c],k)=>{ const y=120+k*22; g.fillStyle=c; rund(g,x-66,y-66,132,132,16); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=5; g.stroke();
      g.fillStyle='#ffffff'; g.font='700 96px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,x,y+6); });
    for(let i=0;i<9;i++) kreis(g,60+i*49,340,6,'#e8b830'); });
}
/* Tafel der Märchen: helle Tafel mit Kopfleiste, Zeilen mit bunten Punkten und einer Krone (ohne Schrift) */
function maerchenTafelBild(){
  return bild(512,368,(g)=>{ g.fillStyle='#fffaf0'; g.fillRect(0,0,512,368); g.fillStyle='#6a2a5a'; g.fillRect(0,0,512,62);
    for(let i=0;i<7;i++) kreis(g,96+i*53,31,7,'#e8b830');
    ['#d83a2a','#e8b830','#3a9a4a','#1a5ab0','#e07a9a'].forEach((c,i)=>{ const y=104+i*50; kreis(g,52,y,12,c); g.fillStyle='#b0a8c0'; g.fillRect(80,y-4,i===4?220:370,8); });
    g.fillStyle='#e8b830'; g.beginPath(); g.moveTo(370,330); g.lineTo(370,282); g.lineTo(392,304); g.lineTo(410,272); g.lineTo(428,304); g.lineTo(450,282); g.lineTo(450,330); g.closePath(); g.fill();
    g.strokeStyle='#6a2a5a'; g.lineWidth=12; g.strokeRect(6,6,500,356); });
}
/* Sternenhimmel für den Globus (rundum): dunkelblau mit goldenen Sternen und Sternbild-Linien */
function globusBild(){
  return bild(1024,512,(g)=>{ const v=g.createLinearGradient(0,0,0,512); v.addColorStop(0,'#10204a'); v.addColorStop(.5,'#1c3a7a'); v.addColorStop(1,'#10204a'); g.fillStyle=v; g.fillRect(0,0,1024,512);
    g.strokeStyle='rgba(120,160,230,.35)'; g.lineWidth=2; for(let x=0;x<1024;x+=128){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,512); g.stroke(); } for(let y=64;y<512;y+=96){ g.beginPath(); g.moveTo(0,y); g.lineTo(1024,y); g.stroke(); }
    const S=[]; for(let i=0;i<70;i++) S.push([zufall()*1000+12,60+zufall()*390,2+zufall()*5]);
    g.strokeStyle='rgba(255,214,110,.75)'; g.lineWidth=3; for(let i=0;i<60;i+=6){ g.beginPath(); for(let j=0;j<4;j++){ const p=S[i+j]; if(j) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); } g.stroke(); }
    S.forEach(p=>{ const s=g.createRadialGradient(p[0],p[1],0,p[0],p[1],p[2]*2.4); s.addColorStop(0,'rgba(255,240,170,1)'); s.addColorStop(1,'rgba(255,200,80,0)'); g.fillStyle=s; g.beginPath(); g.arc(p[0],p[1],p[2]*2.4,0,7); g.fill(); kreis(g,p[0],p[1],p[2]*.6,'#fff4c0'); }); });
}
/* Abendhimmel hinter dem Bogenfenster */
function abendBild(){
  return bild(256,384,(g)=>{ const v=g.createLinearGradient(0,0,0,384); v.addColorStop(0,'#2a2a6a'); v.addColorStop(.55,'#8a5a9a'); v.addColorStop(1,'#f4a87a'); g.fillStyle=v; g.fillRect(0,0,256,384);
    for(let i=0;i<30;i++) kreis(g,zufall()*256,zufall()*190,1+zufall()*1.4,'rgba(255,250,220,.9)');
    kreis(g,180,90,26,'#fff6d0'); kreis(g,192,82,22,'rgba(42,42,106,1)');
    g.fillStyle='#2a1e3a'; g.beginPath(); g.moveTo(0,330); g.quadraticCurveTo(80,280,150,318); g.quadraticCurveTo(210,290,256,312); g.lineTo(256,384); g.lineTo(0,384); g.fill();
    [[40,300],[70,292],[214,296]].forEach(([x,y])=>{ dreieck(g,[x,y-46],[x+16,y],[x-16,y],'#1e1430'); }); });
}
/* Weg nach Hause: Morgenhimmel, Hügel, Weg, Haus mit hellen Fenstern */
function heimBild(){
  return bild(512,640,(g)=>{ const v=g.createLinearGradient(0,0,0,640); v.addColorStop(0,'#ffe6a8'); v.addColorStop(.5,'#ffd0b0'); v.addColorStop(1,'#fff4dc'); g.fillStyle=v; g.fillRect(0,0,512,640);
    const s=g.createRadialGradient(256,250,10,256,250,260); s.addColorStop(0,'rgba(255,255,240,1)'); s.addColorStop(.3,'rgba(255,244,200,.8)'); s.addColorStop(1,'rgba(255,230,160,0)'); g.fillStyle=s; g.fillRect(0,0,512,640);
    [[90,120],[400,90],[330,170]].forEach(([x,y])=>{ [[-24,0,20],[0,-10,28],[26,0,20]].forEach(q=>kreis(g,x+q[0],y+q[1],q[2],'rgba(255,255,255,.85)')); });
    g.fillStyle='#9ad078'; g.beginPath(); g.moveTo(0,420); g.quadraticCurveTo(140,360,280,410); g.quadraticCurveTo(400,370,512,400); g.lineTo(512,640); g.lineTo(0,640); g.fill();
    g.fillStyle='#7ab85a'; g.beginPath(); g.moveTo(0,500); g.quadraticCurveTo(200,450,512,500); g.lineTo(512,640); g.lineTo(0,640); g.fill();
    g.fillStyle='#fff0c8'; g.beginPath(); g.moveTo(200,640); g.quadraticCurveTo(230,520,300,470); g.quadraticCurveTo(320,440,300,416); g.lineTo(316,416); g.quadraticCurveTo(342,446,330,476); g.quadraticCurveTo(290,540,330,640); g.fill();
    g.fillStyle='#f6ead0'; g.fillRect(262,340,96,70); dreieck(g,[250,344],[310,296],[370,344],'#d84a3a'); g.fillStyle='#ffd25a'; g.fillRect(276,358,22,20); g.fillRect(322,358,22,20); g.fillStyle='#8a5a2a'; g.fillRect(300,380,20,30);
    g.fillStyle='#8a5a2a'; g.fillRect(150,330,12,70); kreis(g,156,318,34,'#5aa848'); kreis(g,138,334,22,'#6ab858'); kreis(g,176,334,22,'#4a9a3a'); });
}
/* leuchtender Buchstabe (für die schwebenden Buchstaben) */
function buchstabeBild(ch,farbe){
  return bild(128,128,(g)=>{ const s=g.createRadialGradient(64,64,4,64,64,62); s.addColorStop(0,'rgba(255,240,180,.55)'); s.addColorStop(1,'rgba(255,220,120,0)'); g.fillStyle=s; g.fillRect(0,0,128,128);
    g.font='700 84px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.lineWidth=8; g.strokeStyle='rgba(120,60,20,.55)'; g.strokeText(ch,64,70); g.fillStyle=farbe; g.fillText(ch,64,70); });
}

/* ---------- Bauteile ---------- */
/* Bücherregal: Gruppe bei (sx, y0, sz), um rot gedreht, Vorderseite +z. Bücher als eine Instanz-Gruppe, Goldbänder als zweite */
function regalTeil(par,sx,sz,rot,breite,y0,hoehe,faecher,tiefe){
  const g=gruppe(par,sx,y0,sz); g.rotation.y=rot; const t=tiefe||.6, fh=hoehe/faecher, L=[], G=[];
  box(g,breite,hoehe,.06,NUSS2,0,hoehe/2,-t/2+.03);
  const n=Math.max(1,Math.round(breite/1.5)), bw=breite/n;
  for(let i=0;i<=n;i++) box(g,.1,hoehe,t,NUSS,-breite/2+i*bw,hoehe/2,0);
  for(let j=0;j<=faecher;j++) box(g,breite,.06,t,NUSS,0,j*fh+.03,0);
  box(g,breite+.12,.12,t+.08,NUSS2,0,hoehe+.06,.02);
  for(let i=0;i<n;i++) for(let j=0;j<faecher;j++){ let a=-breite/2+i*bw+.09; const ende=-breite/2+(i+1)*bw-.08, y=j*fh+.06;
    while(a<ende-.08){ const w=.08+zufall()*.1; if(a+w>ende) break; if(zufall()<.05){ a+=.16; continue; }
      const hh=Math.min(fh-.1,fh*(.56+zufall()*.32)), kipp=zufall()<.04?.16:0, c=BUCHF[Math.floor(zufall()*BUCHF.length)];
      L.push([a+w/2,y+hh/2,.03,w,hh,t*.76,c,0,0,kipp]);
      if(zufall()<.32) G.push([a+w/2,y+hh*.78,.03,w+.006,.035,t*.77,GOLD,0,0,kipp]);
      a+=w+.008; } }
  if(L.length) MB.viele(g,GEO.box,L); if(G.length) MB.viele(g,GEO.box,G);
  return g;
}
/* Galerie (Laufsteg mit Geländer) an einer Wand: Gruppe bei (sx,0,sz), um rot gedreht, Wand bei z=0, Länge len.
   gel: Stücke des Geländers [von,bis] (örtliches x), lampen: örtliche x-Stellen der Leuchtkugeln */
function galerie(par,sx,sz,rot,len,gel,lampen){
  const g=gruppe(par,sx,0,sz); g.rotation.y=rot; const Y=4.3;
  box(g,len,.18,1.0,NUSS,0,Y,.5); box(g,len,.07,.05,GOLD,0,Y-.02,1.02);
  for(let x=-len/2+.6;x<len/2-.3;x+=1.9){ box(g,.14,.55,.75,NUSS2,x,Y-.36,.38); box(g,.14,.2,.35,NUSS2,x,Y-.72,.18); }
  const P=[];
  gel.forEach(([a,b])=>{ box(g,b-a,.09,.12,NUSS2,(a+b)/2,Y+.88,.94); box(g,b-a,.05,.06,NUSS2,(a+b)/2,Y+.2,.94);
    for(let x=a+.06;x<=b;x+=.3) P.push([x,Y+.52,.94,.03,.66,.03,HOLZ_HELL]);
    [a,b].forEach(x=>box(g,.12,.95,.12,NUSS2,x,Y+.5,.94)); });
  if(P.length) MB.viele(g,GEO.cyl,P);
  (lampen||[]).forEach(x=>{ walze(g,.035,.42,MESSING,x,Y+1.1,.94); ball(g,.13,hell(0xffe4a0),x,Y+1.4,.94); schein(g,'rgba(255,215,130,.55)',x,Y+1.4,1.0,1.1); });
  return g;
}
/* Topfpflanze (Deko) */
function pflanze(par,k,x,z,gr){
  const g=gruppe(par,x,0,z); g.scale.setScalar(gr||1);
  rohr(g,.42,.32,.62,TERRAKOTTA,0,.31,0,16); walze(g,.44,.08,GOLD,0,.55,0); walze(g,.38,.04,0x4a2a14,0,.6,0);
  [[0,1.15,0,.5],[-.3,.9,.15,.36],[.3,.95,-.1,.38],[.05,1.5,.05,.34],[-.12,1.25,-.25,.3]].forEach((e,i)=>ball(g,e[3],[LAUB,LAUB2,LAUB3][i%3],e[0],e[1],e[2],1,.9,1));
  MB.sparsam(g); k.kreis(x,z,.48*(gr||1));
}
/* Stuhl, Vorderseite +z */
function stuhl(par,x,z,dreh){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh; box(g,.52,.07,.5,NUSS,0,.5,0); box(g,.5,.04,.46,SAMT,0,.55,0);
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.06,.5,.06,NUSS2,a*.22,.25,b*.21))); box(g,.52,.62,.06,NUSS,0,.85,-.23); box(g,.36,.3,.07,SAMT,0,.88,-.2);
}
/* Eule (etwa 1,3 hoch, Füße bei y=0, Blick nach +z): Kopf dreht sich, Augen blinzeln, ab und zu schlägt sie mit den Flügeln */
function eule(k,par,x,y,z,gr){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); g.userData.lebendig=true;
  const F=0x8a5c34, D=0x5e3c20, Hl=0xe8d2a8, r=gruppe(g,0,0,0);
  ball(r,.42,F,0,.52,0,1,1.18,.88); ball(r,.3,Hl,0,.46,.17,.9,1.12,.72);
  [[-.1,.55],[.1,.55],[0,.42],[-.13,.32],[.13,.32],[0,.65]].forEach(([a,b])=>ball(r,.035,D,a,b,.39,1.4,.7,.5));
  [-1,1].forEach(s=>{ [-.07,.07].forEach(a=>ball(r,.05,0xe8a030,s*.14+a,.04,.16,.7,.7,1.5)); }); ball(r,.14,D,0,.14,-.34,1,.5,1.8);
  verschmelze(r);
  const fl=[-1,1].map(s=>{ const f=gruppe(g,s*.36,.82,-.02); ball(f,.34,D,s*.05,-.28,0,.3,1.05,.72); return f; });
  const kopf=gruppe(g,0,1.08,0); ball(kopf,.36,F,0,0,0,1.08,.9,.92);
  const augen=[];
  [-1,1].forEach(s=>{ ball(kopf,.16,Hl,s*.15,.01,.26,1,1,.45); const a=gruppe(kopf,s*.15,.02,.34); ball(a,.095,0xffc81e,0,0,0,1,1,.45); ball(a,.052,SCHWARZ,0,0,.035,1,1,.5); ball(a,.018,WEISS,.025,.03,.06); augen.push(a);
    const o=kegel(kopf,.09,.24,D,s*.25,.31,0); o.rotation.z=-s*.5; });
  const sch=kegel(kopf,.06,.16,0xe8a030,0,-.09,.37); sch.rotation.x=Math.PI*.85;
  k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.5)*.6*Math.max(0,Math.sin(t*.23)+.5); const z2=(t%4.2)<.14?.12:1; augen.forEach(a=>a.scale.y=z2);
    const p=t%9, sl=p<1.4?Math.abs(Math.sin(p*Math.PI*3))*1.1:0; fl.forEach((f,i)=>f.rotation.z=(i?-1:1)*sl); g.position.y=y+(p<1.4?Math.sin(p/1.4*Math.PI)*.08:0); });
  return g;
}
/* fliegendes Buch: kreist unter der Decke und schlägt mit den Deckeln wie mit Flügeln */
function flugbuch(k,cx,cz,rad,y,farbe,ph,tempo){
  const g=gruppe(k.scene,0,0,0); g.userData.lebendig=true; const b=gruppe(g,0,0,0); b.rotation.x=tempo>0?-.2:.2;
  box(b,.56,.08,.08,farbe,0,0,0); box(b,.5,.02,.07,GOLD,0,.045,0);
  const D=[-1,1].map(s=>{ const d=gruppe(b,0,0,0); box(d,.56,.025,.42,farbe,0,0,s*.22); box(d,.5,.045,.38,ELFENBEIN,0,-.035,s*.2); box(d,.06,.03,.3,GOLD,.2,.016,s*.22); return d; });
  k.anim.push(t=>{ const a=t*tempo+ph, w=Math.sin(t*6+ph);
    g.position.set(cx+Math.cos(a)*rad,y+Math.sin(t*1.3+ph)*.25,cz+Math.sin(a)*rad); g.rotation.y=Math.atan2(-Math.cos(a)*tempo,-Math.sin(a)*tempo);
    D.forEach((d,i)=>d.rotation.x=(i?-1:1)*(.35+w*.5)); });
  ohneSchatten(g);                 /* keine dunklen Rechtecke am Boden */
}
/* freistehende niedrige Regalinsel (zwei Regale Rücken an Rücken). quer=true: Vorderseiten nach +z und -z, sonst nach +x und -x */
function regalInsel(par,k,x,z,quer,len,hh,faecher){
  if(quer){ regalTeil(par,x,z+.3,0,len,0,hh,faecher,.6); regalTeil(par,x,z-.3,Math.PI,len,0,hh,faecher,.6); box(par,len+.2,.08,1.34,NUSS2,x,hh+.16,z); k.kasten(x,z,len+.2,1.34); }
  else { regalTeil(par,x+.3,z,Math.PI/2,len,0,hh,faecher,.6); regalTeil(par,x-.3,z,-Math.PI/2,len,0,hh,faecher,.6); box(par,1.34,.08,len+.2,NUSS2,x,hh+.16,z); k.kasten(x,z,1.34,len+.2); }
}
/* Bücherwagen mit zwei Böden, Bücher stehend, Schiebegriff aus Messing; Vorderseite +z */
function buecherwagen(par,k,x,z,dreh){
  const g=gruppe(par,x,0,z), L=1.3, D=.6; g.rotation.y=dreh||0;
  [.3,.78].forEach(y=>box(g,L,.05,D,NUSS,0,y,0));
  [-1,1].forEach(a=>[-1,1].forEach(b=>{ box(g,.06,.86,.06,NUSS2,a*(L/2-.03),.5,b*(D/2-.03)); const r=walze(g,.08,.05,SCHWARZ,a*(L/2-.1),.08,b*(D/2-.06)); flach(r); }));
  [-1,1].forEach(b=>strich(g,[L/2-.03,.93,b*(D/2-.03)],[L/2+.18,1.02,b*(D/2-.03)],.025,MESSING)); strich(g,[L/2+.18,1.02,-D/2+.03],[L/2+.18,1.02,D/2-.03],.03,MESSING);
  [.33,.81].forEach((y,j)=>{ let a=-L/2+.08; while(a<L/2-.14){ const w=.07+zufall()*.07, hh=.26+zufall()*.12; box(g,w,hh,.42,BUCHF[Math.floor(zufall()*BUCHF.length)],a+w/2,y+hh/2,0); if(zufall()<.3) box(g,w+.006,.03,.426,GOLD,a+w/2,y+hh*.78,0); a+=w+.01; } });
  k.kasten(x,z,1.75,.8);
}
/* Standuhr mit schwingendem Pendel (Vorderseite +z) */
function standuhr(par,k,x,z,dreh,kx,kz){
  const g=gruppe(par,x,0,z); g.rotation.y=dreh||0;
  box(g,.72,.3,.48,NUSS2,0,.15,0); box(g,.58,1.6,.42,NUSS,0,1.1,0); box(g,.4,1.2,.02,0x24140a,0,1.15,.215);
  box(g,.72,.72,.48,NUSS,0,2.26,0); box(g,.8,.1,.54,NUSS2,0,2.66,0); box(g,.5,.16,.4,NUSS2,0,2.78,0); ball(g,.07,GOLD,0,2.92,0);
  flach(walze(g,.27,.03,ELFENBEIN,0,2.26,.25)); flach(ring(g,.27,.025,GOLD,0,2.26,.265));
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,i%3?.014:.024,SCHWARZ,Math.cos(a)*.21,2.26+Math.sin(a)*.21,.268); }
  const z1=box(g,.025,.17,.012,SCHWARZ,.05,2.3,.272); z1.rotation.z=-.6; const z2=box(g,.025,.12,.012,SCHWARZ,-.04,2.23,.272); z2.rotation.z=-2.2;
  const P=lebt(g,0,1.72,.245); strich(P,[0,0,0],[0,-.85,0],.012,MESSING); const sch=walze(P,.12,.025,GOLD,0,-.9,0); flach(sch);
  k.anim.push(t=>{ P.rotation.z=Math.sin(t*2.4)*.16; });
  k.kasten(kx===undefined?x:kx,kz===undefined?z:kz,.75,.75);
}
/* Sofa (Vorderseite +z) */
function sofa(par,k,x,z,dreh){
  const g=gruppe(par,x,0,z), S=0x34508a, S2=0x4a6aa8; g.rotation.y=dreh||0;
  box(g,2.4,.36,.9,S,0,.3,0); [-1,1].forEach(a=>{ box(g,1.08,.14,.76,S2,a*.56,.55,.05); box(g,.22,.66,.9,S,a*1.15,.5,0); box(g,.26,.1,.94,NUSS,a*1.15,.86,0); });
  box(g,2.4,.62,.22,S,0,.82,-.36); box(g,2.46,.08,.26,NUSS,0,1.15,-.36);
  [-1,1].forEach(a=>[-1,1].forEach(b=>walze(g,.05,.12,NUSS2,a*1.1,.06,b*.36)));
  k.kasten(x,z,2.5,1.0);
}
/* kleines Schaukelpferd (Spielzeug, steht still), Kopf nach +x */
function schaukelpferd(par,k,x,z,dreh){
  const g=gruppe(par,x,0,z), W=0xf4ecdc, M=0x8a4a20; g.rotation.y=dreh||0;
  [-1,1].forEach(s=>{ const r=ring(g,.75,.035,ROT,0,.79,s*.17,1.2); r.rotation.z=-Math.PI/2-.6; });
  [-.36,.36].forEach(a=>[-1,1].forEach(s=>strich(g,[a,.12,s*.17],[a*.75,.5,s*.1],.03,W)));
  ball(g,.3,W,0,.6,0,1.35,.7,.75); box(g,.3,.05,.34,ROT,-.02,.79,0);
  strich(g,[.28,.62,0],[.44,.92,0],.09,W); ball(g,.13,W,.52,.95,0,1.4,.8,.8); ball(g,.03,SCHWARZ,.58,1.0,.09); ball(g,.03,SCHWARZ,.58,1.0,-.09);
  strich(g,[.25,.76,0],[.42,1.05,0],.05,M); strich(g,[-.38,.62,0],[-.56,.42,0],.04,M);
  k.kreis(x,z,.6);
}

/* ---------- Ausgang: der riesige Buchdeckel ---------- */
function baueTuer(k,sc,hinten){
  const ZV=Z+.62;                    /* Vorderkante des Buchs */
  /* Buchrücken links mit Goldbändern, Seitenkanten rechts und oben */
  const rahmen=gruppe(hinten,0,0,0);
  box(rahmen,.55,6.0,.86,PFLAUME2,AX-2.47,3.0,Z+.4); [.6,1.6,4.4,5.4].forEach(y=>box(rahmen,.6,.12,.9,GOLD,AX-2.47,y,Z+.41));
  ball(rahmen,.12,GOLD,AX-2.47,3.0,Z+.86);
  box(rahmen,.34,5.72,.6,ELFENBEIN,AX+2.38,2.86,Z+.3); box(rahmen,4.62,.3,.6,ELFENBEIN,AX+.12,5.85,Z+.3);
  for(let i=1;i<5;i++){ box(rahmen,.36,5.72,.012,0xd8c8a0,AX+2.38,2.86,Z+i*.12); box(rahmen,4.64,.32,.012,0xd8c8a0,AX+.12,5.85,Z+i*.12); }
  box(rahmen,.06,5.5,.04,hell(0xfff0b0),AX+2.22,2.85,ZV-.06); box(rahmen,4.4,.06,.04,hell(0xfff0b0),AX,5.69,ZV-.06);   /* Licht dringt durch den Spalt */
  verschmelze(rahmen); ohneSchatten(rahmen);
  /* Gang aus Buchseiten mit dem Weg nach Hause (erst beim Öffnen sichtbar) */
  const tun=gruppe(hinten,AX,0,0);
  box(tun,4.6,.1,8.4,hell(0xfff2d0),0,-.04,Z-4.2);
  [-1,1].forEach(s=>{ box(tun,.1,5.8,8.4,hell(0xfff8ea),s*2.3,2.9,Z-4.2); for(let y=.8;y<5.5;y+=.55) box(tun,.02,.03,8.4,hell(0xead8b0),s*2.24,y,Z-4.2); });
  box(tun,4.7,.1,8.4,hell(0xffeec8),0,5.85,Z-4.2);
  for(let i=0;i<4;i++){ const zz=Z-1.4-i*1.7; ring(tun,2.05,.07,hell(0xffd860),0,3.0,zz,Math.PI); [-1,1].forEach(s=>box(tun,.14,3.0,.14,hell(0xffd860),s*2.05,1.5,zz)); }
  schirm(tun,heimBild(),4.5,5.6,0,2.85,Z-8.3);
  const lichtG=[schein(tun,'rgba(255,244,200,.75)',0,2.6,Z-4.5,5.0),schein(tun,'rgba(255,230,170,.6)',0,1.2,Z-2.0,3.2)];
  verschmelze(tun); ohneSchatten(tun); tun.visible=false;
  /* Deckel: klappt um die linke Kante auf */
  const dreh=gruppe(hinten,AX-2.2,0,ZV), d=gruppe(dreh,0,0,0); d.userData.lebendig=true;
  box(d,4.42,5.62,.14,DECKEL,2.21,2.86,0);
  [[2.21,5.3,3.8,.12],[2.21,.42,3.8,.12]].forEach(e=>box(d,e[2],e[3],.04,GOLD,e[0],e[1],.08)); [.32,4.1].forEach(x=>box(d,.12,4.96,.04,GOLD,x,2.86,.08));
  [[.32,5.3],[4.1,5.3],[.32,.42],[4.1,.42]].forEach(([x,y])=>ball(d,.15,GOLD,x,y,.1));
  /* goldenes Emblem: aufgeschlagenes Buch im Kreis aus Punkten */
  [-1,1].forEach(s=>{ const p=box(d,.62,.46,.05,GOLD,2.21+s*.33,3.55,.1); p.rotation.z=-s*.14; });
  box(d,.05,.5,.06,0x9a6a20,2.21,3.53,.12);
  for(let i=0;i<14;i++){ const a=i*Math.PI/7; ball(d,.05,GOLD,2.21+Math.cos(a)*.86,3.55+Math.sin(a)*.86,.09); }
  /* Buchschließe mit dem Zahlenschloss rechts */
  box(d,1.1,.42,.05,GOLD,3.9,2.6,.09); box(d,.08,.5,.24,GOLD,4.45,2.6,-.02);
  const sl=MB.zahlenschloss(d,3.75,2.6,.2); sl.scale.setScalar(1.2);
  verschmelze(d);
  const licht=new THREE.PointLight(0xfff0c8,.3,13,1.5); licht.position.set(AX,3.0,Z+1.8); sc.add(licht);
  k.kasten(AX,-13.0,5.4,1.4);           /* geschlossener Deckel */
  return ausgang(k,{ name:'Großer Buchdeckel', einfach:'Buch-Deckel', steh:[AX,-11.0], durch:[AX,-19.6], losNach:1.6, warte:.4,
    treffer:{x:AX,y:2.9,z:-12.8,b:4.8,h:5.8,t:1.4}, schildOben:[AX,6.5,-12.6], glanz:[AX+1.55,2.6,-12.4],
    bewege:(auf,t)=>{ const w=glatt(klemm((auf-.03)/.85)); dreh.rotation.y=-w*1.85; tun.visible=w>.03;
      licht.intensity=.3+1.7*w; lichtG.forEach((s,i)=>{ const q=(i?3.2:5.0)*(1+Math.sin((t||0)*2+i)*.06); s.scale.set(q,q,1); }); } });
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=MB.huelle(k,{ B,T,H, himmelLicht:0xffe8c8, grund:0x5a3a2a, staerke:.82, sonne:0xffe0b0, sonneStaerke:.38,
    wandBild:tapeteBild(), bodenBild:MB.dielenBild([150,98,58]), bodenWdh:[B/7,T/7], leiste:NUSS2, sockel:0, oeffnung:{x:AX,b:4.8,h:5.9} });
  sc.background=new THREE.Color(0x140c10);
  const hinten=h.hinten, links=h.links, rechts=h.rechts, LX=-B/2, RX=B/2;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Rückwand: untere Regale (Lücken für die Wandbilder), Galerie, obere Regale bis unter die Decke ---------- */
  const dh=gruppe(hinten,0,0,0);
  [[-18,-15],[-11,-7.8],[-1.5,2.5],[6.5,10.3],[14.7,18]].forEach(([a,b])=>{ regalTeil(dh,(a+b)/2,Z+.3,0,b-a,0,4.15,4,.6); k.kasten((a+b)/2,Z+.3,b-a,.6); });
  galerie(dh,(-18+-7.6)/2,Z,0,10.4,[[-4.4,5.2]],[-2.6,2.4]);
  galerie(dh,(-1.6+18)/2,Z,0,19.6,[[-9.8,7.1],[8.5,9.8]],[-7.6,-2.6,2.4,6.4]);
  regalTeil(dh,(-18+-7.4)/2,Z+.25,0,10.6,4.39,2.83,3,.5); regalTeil(dh,(-1.6+18)/2,Z+.25,0,19.6,4.39,2.83,3,.5);
  regalTeil(dh,AX,Z+.25,0,5.4,6.05,1.17,1,.5);
  verschmelze(dh); ohneSchatten(dh);

  /* ---------- linke Wand: untere Regale, Galerie, obere Regale ---------- */
  const dl=gruppe(links,0,0,0);
  regalTeil(dl,LX+.3,0,Math.PI/2,T,0,4.15,4,.6); k.kasten(LX+.3,0,.6,T);
  galerie(dl,LX,0,Math.PI/2,T,[[-13.5,12.5]],[-9.5,-3.5,2.5,8.5]);
  regalTeil(dl,LX+.25,0,Math.PI/2,T,4.39,2.83,3,.5);
  verschmelze(dl); ohneSchatten(dl);

  /* ---------- rechte Wand: Regale bis unter die Decke, Schiene der Bücherleiter, Bogenfenster mit Abendhimmel ---------- */
  const dr=gruppe(rechts,0,0,0);
  regalTeil(dr,RX-.3,-3.25,-Math.PI/2,20.5,0,7.2,7,.6); regalTeil(dr,RX-.3,11.75,-Math.PI/2,3.5,0,7.2,7,.6); regalTeil(dr,RX-.3,8.5,-Math.PI/2,3.0,0,1.25,1,.6);
  k.kasten(RX-.3,0,.6,T);
  { const r=walze(dr,.04,19.8,MESSING,RX-.68,5.6,-3.1); flach(r); for(let z=-12.8;z<=6.6;z+=2.4) box(dr,.32,.08,.08,MESSING,RX-.52,5.6,z); }
  { const fg=gruppe(dr,RX-.03,1.5,8.5); fg.rotation.y=-Math.PI/2; const b=2.4, hh=4.3, r=b/2, eck=hh-r;
    const form=new THREE.Shape(); form.moveTo(-r,0); form.lineTo(r,0); form.lineTo(r,eck); form.absarc(0,eck,r,0,Math.PI,false); form.lineTo(-r,0);
    const geo=new THREE.ShapeGeometry(form,20), uv=geo.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,(uv.getX(i)+r)/b,uv.getY(i)/hh);
    const m=new THREE.Mesh(geo,basis(0xffffff,{map:abendBild()})); m.position.z=.02; fg.add(m);
    [-1,1].forEach(s=>box(fg,.18,eck,.22,NUSS2,s*r,eck/2,.08)); ring(fg,r,.1,NUSS2,0,eck,.08,Math.PI); box(fg,b+.5,.16,.42,NUSS,0,-.04,.16);
    box(fg,.07,hh-.05,.08,NUSS2,0,(hh-.05)/2,.08); [eck*.33,eck*.7].forEach(y=>box(fg,b,.06,.08,NUSS2,0,y,.08)); }
  verschmelze(dr); ohneSchatten(dr);

  /* ---------- Wendeltreppe hinten rechts zur Galerie ---------- */
  { const cx=16.0, cz=-11.4, w=gruppe(sc,cx,0,cz);
    walze(w,.14,4.7,NUSS2,0,2.35,0); ball(w,.2,GOLD,0,4.75,0);
    let alt=null;
    for(let i=0;i<15;i++){ const a=Math.PI-i*(1.5*Math.PI/14), y=.28*(i+1), st=box(w,1.25,.08,.5,NUSS,Math.cos(a)*.75,y,Math.sin(a)*.75); st.rotation.y=-a;
      box(w,.06,.92,.06,NUSS2,Math.cos(a)*1.3,y+.48,Math.sin(a)*1.3);
      const p=[Math.cos(a)*1.3,y+.94,Math.sin(a)*1.3]; if(alt) strich(w,alt,p,.04,NUSS2); alt=p; }
    verschmelze(w); k.kreis(cx,cz,1.45); k.verdecker(w,cx,cz,1.5); }

  /* ---------- Boden: Teppiche ---------- */
  const v=gruppe(sc,0,0,0);
  { const tep=(x,z,b,t,f,rand)=>{ box(v,b,.012,t,rand,x,.008,z); box(v,b-.4,.012,t-.4,f,x,.013,z); box(v,b-1.0,.012,t-1.0,rand,x,.017,z); box(v,b-1.2,.012,t-1.2,f,x,.021,z); };
    tep(.6,4.0,8.6,6.2,0x8a2a4a,0xd8a838); tep(AX,-7.8,2.3,5.6,0xa8283a,0xe0b040); tep(0,10.7,5.6,3.2,0x2a4a7a,0xd8a838); }

  /* ---------- Möbel und Deko ---------- */
  /* Lesetisch mit vier Stühlen */
  { const tx=5.5, tz=-7.0; box(v,4.0,.1,1.4,NUSS,tx,.82,tz); box(v,3.8,.16,1.2,NUSS2,tx,.7,tz); [-1,1].forEach(a=>[-1,1].forEach(b=>box(v,.12,.78,.12,NUSS2,tx+a*1.8,.39,tz+b*.58)));
    [[4.4,-8.05,0],[6.6,-8.05,0],[4.4,-5.95,Math.PI],[6.6,-5.95,Math.PI]].forEach(([x,z,r])=>stuhl(v,x,z,r));
    { const ob=gruppe(v,4.6,.87,-7.1); ob.rotation.y=.3; [-1,1].forEach(s=>{ const p=box(ob,.32,.05,.44,ELFENBEIN,s*.17,.03,0); p.rotation.z=-s*.08; }); box(ob,.72,.02,.48,0x2a4a8a,0,0,0); }
    box(v,.6,.1,.42,0x2f6a3a,6.6,.92,-7.2); box(v,.56,.06,.4,ELFENBEIN,6.62,.92,-7.2); box(v,.52,.09,.38,0xb8862a,6.6,1.015,-7.18).rotation.y=.25;
    k.kasten(tx,tz,4.4,3.0); }
  /* Ohrensessel mit Beistelltisch und Teetasse (vorn links) */
  { const s=gruppe(v,-15.3,0,8.6); s.rotation.y=Math.PI/2;
    box(s,1.1,.42,1.0,SAMT,0,.32,0); box(s,.9,.14,.8,0xa83a5a,0,.6,.05); box(s,1.2,1.4,.26,SAMT,0,1.0,-.46); [-1,1].forEach(a=>{ box(s,.24,.78,1.0,SAMT,a*.6,.5,0); box(s,.26,.36,.3,SAMT,a*.56,1.55,-.36); });
    [-1,1].forEach(a=>[-1,1].forEach(b=>ball(s,.07,NUSS2,a*.5,.06,b*.4))); k.kasten(-15.3,8.6,1.2,1.5);
    walze(v,.42,.06,NUSS,-15.4,.72,10.6); walze(v,.05,.7,NUSS2,-15.4,.36,10.6); walze(v,.24,.04,NUSS2,-15.4,.02,10.6);
    walze(v,.15,.02,WEISS,-15.3,.76,10.55); rohr(v,.08,.06,.12,0xd86a8a,-15.3,.83,10.55,12); k.kreis(-15.4,10.6,.45); }
  /* Topfpflanzen neben dem Buchdeckel und in den Ecken */
  pflanze(v,k,-8.4,-12.3,1); pflanze(v,k,-1.2,-12.3,1); pflanze(v,k,-16.4,12.4,1.15); pflanze(v,k,16.3,12.3,1.15); pflanze(v,k,-16.6,-7.0,.9);
  /* freistehende niedrige Regalinseln: vorn links, vorn rechts, links in der Mitte, rechts in der Mitte */
  regalInsel(v,k,-8,9.5,true,3.0,1.8,3); regalInsel(v,k,8,9.5,true,3.0,1.8,3);
  regalInsel(v,k,-13,0,false,2.6,1.6,2); regalInsel(v,k,11.4,-2.6,false,2.4,1.5,2);
  MB.topfblume(v,-8.9,2.0,9.5,undefined,.8); MB.topfblume(v,8.9,2.0,9.5,undefined,.8);
  /* Bücherwagen vorn, Sofa vorn rechts (Rücken zur Kamera), Standuhr an der linken Wand, Schaukelpferd vorn links, eine weitere Pflanze rechts */
  buecherwagen(v,k,4.3,10.4,0);
  sofa(v,k,12.6,11.9,Math.PI);
  standuhr(v,k,-17.0,4.2,Math.PI/2,-16.95,4.2);
  schaukelpferd(v,k,-11.4,10.8,.7);
  pflanze(v,k,15.9,6.3,.9);
  verschmelze(v); ohneSchatten(v);

  /* ---------- Licht (5 Punktlichter mit dem Ausgang) ---------- */
  [[0,6.6,2,0xffd9a0,.5,30],[4.2,2.2,3.0,0xffd28a,.75,8],[-11,2.6,3.4,0xffe6a8,.7,7],[11.5,4.2,-4.0,0xffd8a0,.4,14]].forEach(([x,y,z,c,s,w])=>{ const l=new THREE.PointLight(c,s,w,1.5); l.position.set(x,y,z); sc.add(l); });

  /* ---------- Leben ---------- */
  /* schwebende leuchtende Buchstaben */
  { const BS=['A','B','C','M','Ä','O','S','R','E','K','L','D','F','H','Ü','T'], FB=['#ffd860','#ff9ab8','#9ad8ff','#a8f0b0','#d8b0ff','#ffc080'], buch=[];
    BS.forEach((ch,i)=>{ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:buchstabeBild(ch,FB[i%FB.length]),transparent:true,depthWrite:false}));
      const x=-14+((i*7)%16)*1.85+zufall()*.6, z=-9.5+((i*5)%8)*2.4+zufall()*.8, y=3.2+zufall()*3.0, gr=.6+zufall()*.35; s.scale.set(gr,gr,1); s.position.set(x,y,z); sc.add(s); buch.push({s,x,y,z,p:i*1.7}); });
    k.anim.push(t=>{ buch.forEach(b=>{ b.s.position.set(b.x+Math.sin(t*.3+b.p)*.4,b.y+Math.sin(t*.8+b.p)*.28,b.z+Math.cos(t*.25+b.p)*.3); b.s.material.rotation=Math.sin(t*.6+b.p)*.25; b.s.material.opacity=.72+.28*Math.sin(t*1.4+b.p); }); }); }
  /* Eule auf dem Galerie-Geländer */
  eule(k,sc,8.6,5.22,Z+.94,.62);
  /* zwei fliegende Bücher */
  flugbuch(k,-1,1,5,6.0,0x2a5a9a,0,.22); flugbuch(k,2,1.5,5.2,5.6,0xc84a6a,2.5,-.28);
  /* eine Maus huscht vorn herum */
  maeuschen(k,[[-10.3,8.1],[-10.3,12.8],[-2,13.0],[9.6,12.9],[10.6,11.0],[10.3,8.0],[2,7.9],[-6,8.1]],.9,0);

  return { tuer, start:[-3,3.5] };
}

/* Verstecke für den Edelstein */
const verstecke=[[-16.2,-11.4],[-10.2,-11.6],[-1.0,-10.6],[2.0,-11.6],[8.6,-11.4],[14.0,-9.0],[16.4,-6.0],[9.2,-3.6],[1.5,-4.0],[-3.0,-6.0],
  [-12.6,-5.6],[-16.4,-1.0],[-14.4,5.0],[-8.0,7.6],[-12.2,12.4],[-4.6,12.6],[5.4,11.8],[12.4,9.6],[16.4,4.4],[7.0,7.0]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-13, z:Z, wand:'hinten', steh:[-13,-11.3], kasten:[3.4,.8], treffer:[3.3,2.5,.6], trefferY:1.2, baue(g,k){ /* 1 Märchenkarte */
      box(g,3.3,2.3,.1,NUSS,0,2.45,.06); box(g,3.06,2.06,.04,0x3a2010,0,2.45,.1);
      bildfeld(g,kartenBild(),2.96,1.98,0,2.45,.13);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>ball(g,.09,GOLD,a*1.6,2.45+b*1.1,.13));
      walze(g,.03,.5,MESSING,0,3.85,.04); ohneSchatten(g); } },
  { x:4.5, z:Z, wand:'hinten', steh:[4.5,-11.3], kasten:[3.4,.8], treffer:[3.3,2.6,.6], trefferY:1.15, baue(g,k){ /* 2 Buchstabenbild */
      box(g,3.3,2.5,.12,GOLD,0,2.45,.07); box(g,3.0,2.2,.04,0x9a6a20,0,2.45,.12);
      bildfeld(g,abcBild(),2.9,2.17,0,2.45,.15);
      [-1,1].forEach(s=>ball(g,.12,GOLD,s*1.65,3.7,.12)); ball(g,.16,GOLD,0,3.72,.12); ohneSchatten(g); } },
  { x:-11, z:2.5, steh:[-11,4.7], r:1.3, treffer:[2.7,2.3,2.0], baue(g,k){ /* 3 Riesenbuch auf dem Lesepult */
      walze(g,.9,.12,NUSS2,0,.06,0); walze(g,.7,.06,GOLD,0,.14,0);
      const fuss=rohr(g,.3,.52,1.0,PFLAUME,0,.66,0,4); fuss.rotation.y=Math.PI/4; walze(g,.45,.05,GOLD,0,1.0,0);
      const top=gruppe(g,0,1.22,0); top.rotation.x=.36;
      box(top,1.9,.12,1.3,NUSS,0,0,0); box(top,1.95,.06,.08,GOLD,0,.03,.66);
      box(top,2.7,.06,1.8,PFLAUME2,0,.09,0);
      [-1,1].forEach(s=>{ const pg=gruppe(top,s*.65,.19,0); pg.rotation.z=-s*.05; box(pg,1.26,.14,1.66,ELFENBEIN,0,0,0);
        for(let i=0;i<6;i++) box(pg,i===5?.5:.92,.012,.035,0xa8a0b8,i===5?-s*.2:0,.075,-.6+i*.22); });
      box(top,.05,.03,1.66,0x9a8a7a,0,.24,0);
      box(top,.08,.012,.9,ROT,.22,.27,.4); const bd=box(top,.08,.7,.012,ROT,.22,-.06,.86); bd.rotation.x=-.2;
      verschmelze(top);
      /* Seite, die umblättert */
      const L=lebt(top,0,.28,0), blatt=box(L,1.22,.014,1.6,ELFENBEIN,.62,0,0); blatt.castShadow=false;
      const gl=schein(g,'rgba(255,230,150,.55)',0,2.0,.35,2.8);
      k.anim.push(t=>{ const p=t%7, u=glatt(klemm(p/1.4))-glatt(klemm((p-3.5)/1.4)); L.rotation.z=u*Math.PI*.985; L.position.y=.28+Math.sin(u*Math.PI)*.03; gl.scale.setScalar(2.8+Math.sin(t*1.6)*.2); }); } },
  { x:4.2, z:3.0, steh:[4.2,4.8], r:.6, treffer:[1.5,3.1,1.5], baue(g,k){ /* 4 Leselampe */
      walze(g,.48,.08,NUSS2,0,.04,0); walze(g,.34,.1,MESSING,0,.13,0); walze(g,.045,2.4,MESSING,0,1.38,0); [.7,1.6].forEach(y=>walze(g,.075,.08,GOLD,0,y,0));
      rohr(g,.28,.68,.6,PETROL,0,2.65,0,20,true); flach(ring(g,.68,.03,GOLD,0,2.35,0)); flach(ring(g,.28,.025,GOLD,0,2.95,0));
      for(let i=0;i<14;i++){ const a=i*Math.PI/7; ball(g,.045,GOLD,Math.cos(a)*.68,2.28,Math.sin(a)*.68); }
      ball(g,.2,hell(0xfff3c0),0,2.48,0); walze(g,.6,.02,hell(0xfff0b8),0,2.37,0);
      verschmelze(g);
      schein(g,'rgba(255,225,140,.75)',0,2.3,0,2.8);
      const L=lebt(g,.22,2.37,.1); strich(L,[0,0,0],[0,-.42,0],.012,GOLD); ball(L,.05,GOLD,0,-.45,0);
      k.anim.push(t=>{ L.rotation.z=Math.sin(t*1.7)*.18; L.rotation.x=Math.sin(t*1.1)*.1; });
      k.verdecker(g,4.2,3.0,.75); } },
  { x:10.5, z:4.5, steh:[10.5,6.7], r:1.0, treffer:[1.9,3.1,1.9], baue(g,k){ /* 5 Bücherturm */
      const F=[0x2a3a8a,0xc83a3a,0xd8a830,0x1f8a8a,0x8a5ac0,0x3a8a4a,0xd86a8a,0x8a2a3a,0x2a5a9a];
      let y=0; F.forEach((c,i)=>{ const w=1.55-(i%3)*.12-i*.03, d=1.1-(i%2)*.12, hh=.26+((i*7)%3)*.04, b=gruppe(g,((i%3)-1)*.06,y+hh/2,((i%2)-.5)*.08); b.rotation.y=(i%2?.2:-.14)+i*.04;
        box(b,w,hh,d,c,0,0,0); box(b,w-.1,hh*.72,d+.012,ELFENBEIN,.04,0,0); box(b,.03,hh*.5,d*.7,GOLD,-w/2-.005,0,0); y+=hh; });
      const ob=gruppe(g,0,y,0); ob.rotation.y=.4; box(ob,1.0,.05,.7,0x2a4a8a,0,.03,0); [-1,1].forEach(s=>{ const p=box(ob,.46,.07,.64,ELFENBEIN,s*.24,.09,0); p.rotation.z=-s*.12; });
      box(ob,.06,.012,.36,ROT,.12,.14,.12);
      verschmelze(g); k.verdecker(g,10.5,4.5,1.1); } },
  { x:12.5, z:Z, wand:'hinten', steh:[12.5,-11.3], kasten:[3.4,.8], treffer:[3.3,2.5,.6], trefferY:1.2, baue(g,k){ /* 6 Tafel der Märchen */
      box(g,3.3,2.4,.1,PFLAUME,0,2.45,.06); bildfeld(g,maerchenTafelBild(),3.0,2.16,0,2.45,.12);
      [-1,1].forEach(s=>{ walze(g,.03,.6,MESSING,s*1.2,3.95,.04); ball(g,.07,GOLD,s*1.2,3.66,.1); }); box(g,2.6,.04,.04,MESSING,0,4.24,.04); ohneSchatten(g); } },
  { x:13, z:-6, steh:[13,-4.1], r:.8, treffer:[1.7,2.6,1.7], baue(g,k){ /* 7 Tintenfass mit Federn */
      walze(g,.72,.08,NUSS2,0,.04,0);
      rohr(g,.48,.62,.5,TINTENBLAU,0,.33,0,20); ball(g,.62,TINTENBLAU,0,.58,0,1,.42,1); walze(g,.27,.28,TINTENBLAU,0,.9,0); walze(g,.32,.06,GOLD,0,1.06,0);
      flach(ring(g,.6,.035,GOLD,0,.36,0)); walze(g,.24,.01,0x0a0a2a,0,1.09,0);
      verschmelze(g);
      [[0xe8a0b8,-.3,.2,0],[0x3ab8b0,.25,-.25,1.3],[0xe8b830,.02,-.38,2.6]].forEach(([c,rz,rx,ph])=>{ const f=lebt(g,0,.85,0), fe=gruppe(f,0,0,0); fe.rotation.set(rx,0,rz);
        strich(fe,[0,0,0],[0,2.05,0],.022,ELFENBEIN); ball(fe,1,c,0,1.3,0,.17,.82,.035); ball(fe,1,ELFENBEIN,0,1.3,.01,.02,.8,.04);
        k.anim.push(t=>{ f.rotation.z=Math.sin(t*.9+ph)*.06; f.rotation.x=Math.sin(t*.7+ph)*.04; }); }); } },
  { x:.5, z:5.6, steh:[.5,7.6], r:1.25, treffer:[2.6,1.1,2.2], baue(g,k){ /* 8 Lesekissen */
      ball(g,1.2,0xc84a6a,0,.3,0,1,.3,.85); flach(ring(g,1.02,.04,0x7a2a4a,0,.3,0)).scale.set(1.17,1,1);
      [[-.5,-.3],[.0,-.4],[.5,-.3],[-.55,.3],[.55,.3]].forEach(([x,z])=>{ const y=.3+.3*Math.sqrt(Math.max(0,1-(x/1.2)*(x/1.2)-(z/1.02)*(z/1.02))); ball(g,.06,GOLD,x,y,z); });
      [[1,.56],[-1,.56],[1,-.56],[-1,-.56]].forEach(([a,b])=>{ ball(g,.07,GOLD,a,.32,b); kegel(g,.06,.18,GOLD,a*1.04,.2,b*1.04); });
      ball(g,.74,PETROL,-.25,.72,-.2,1,.34,.78); [-1,1].forEach(s=>ball(g,.06,GOLD,-.25+s*.6,.75,-.2));
      const bu=gruppe(g,.5,.62,.3); bu.rotation.y=.4; box(bu,.56,.1,.76,BLAU,0,0,0); box(bu,.52,.07,.72,ELFENBEIN,.03,0,0); box(bu,.2,.02,.2,GOLD,-.05,.055,0); } },
  { x:-7.5, z:-3, steh:[-7.5,-0.9], r:.95, treffer:[2.1,2.7,2.1], baue(g,k){ /* 9 Sternen-Globus */
      [0,1,2].forEach(i=>{ const a=i*Math.PI*2/3+.5; strich(g,[Math.cos(a)*.78,.05,Math.sin(a)*.78],[Math.cos(a)*.2,.95,Math.sin(a)*.2],.06,NUSS); ball(g,.1,GOLD,Math.cos(a)*.8,.08,Math.sin(a)*.8); });
      walze(g,.26,.16,NUSS,0,.98,0); walze(g,.06,.4,MESSING,0,1.2,0);
      [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+.3; strich(g,[Math.cos(a)*.22,1.02,Math.sin(a)*.22],[Math.cos(a)*1.0,1.72,Math.sin(a)*1.0],.035,NUSS); });
      flach(ring(g,1.0,.07,NUSS,0,1.75,0)); flach(ring(g,1.0,.025,GOLD,0,1.81,0));
      verschmelze(g);
      const L=lebt(g,0,1.75,0); L.rotation.z=.41;
      ring(L,.88,.035,GOLD,0,0,0); ball(L,.06,GOLD,0,.92,0); ball(L,.06,GOLD,0,-.92,0);
      const tex=globusBild(), S=new THREE.Mesh(new THREE.SphereGeometry(.8,32,20),new THREE.MeshLambertMaterial({map:tex,emissive:0x8a8a8a,emissiveMap:tex})); S.castShadow=true; L.add(S);
      k.anim.push(t=>{ S.rotation.y=t*.25; }); } },
  { x:16.6, z:-.5, steh:[14.6,1.4], kasten:[1.6,1.3], treffer:[1.6,5.6,1.3], baue(g,k){ /* 10 Rollende Bücherleiter */
      const U=[-.56,.12], O=[.62,5.5];
      [-1,1].forEach(s=>{ strich(g,[U[0],U[1],s*.42],[O[0],O[1],s*.42],.07,HOLZ_HELL); strich(g,[O[0]-.24,O[1]-1.1,s*.5],[O[0]+.02,O[1]+.05,s*.5],.035,MESSING); const w=ring(g,.11,.04,MESSING,U[0],.11,s*.42); w.rotation.y=Math.PI/2; ball(g,.05,NUSS2,U[0],.11,s*.42);
        ring(g,.09,.025,MESSING,.68,5.6,s*.42); });
      for(let i=1;i<14;i++){ const u=i/14, x=U[0]+(O[0]-U[0])*u, y=U[1]+(O[1]-U[1])*u; strich(g,[x,y,-.42],[x,y,.42],.03,HOLZ_HELL); }
      ohneSchatten(g); } }
];

return { titel:'Die Bibliothek im Märchenbuch', breite:B, tiefe:T, oben:['20,12,18','40,24,30','72,44,40'], baue, gegenstaende, verstecke };
})();

/* Schlussbild Märchenbuch: Die Kinder sind wieder zu Hause, in einem gemütlichen Kinderzimmer am Abend.
   Holzdielen, Tapete mit Streifen und Sternchen, runder bunter Teppich, Fenster mit Sternenhimmel, Mond und Sternschnuppe,
   Vorhänge, Lichterketten, Leuchtsterne an der Decke, Bett mit Kuscheltieren, Nachttisch mit Pilzlampe, Sternen-Mobile,
   Bücherregal, Schaukelpferd, Spielzeugkiste, großer Teddy, Bauklötze und Ball.
   In der Mitte steht ein runder Tisch. Darauf liegt das große Märchenbuch und leuchtet golden (Lichtkegel, Schein);
   nach einigen Sekunden klappt es sanft zu, es blitzt kurz auf. Glitzer und goldene Buchstaben steigen die ganze Zeit auf.
   Im Bogen hinter und neben dem Buch stehen wie aus dem Buch gestiegen und winken: Frau Holle (schüttelt ihr Kissen, Federn rieseln),
   die Bremer Stadtmusikanten übereinander (Esel, Hund, Katze, Hahn), Aschenputtel im Ballkleid und der König mit Krone.
   Die Spielfigur jubelt rechts vorn neben dem Tisch. Große Urkunde über dem Buch, Konfetti.
   Keine Waffen, keine Flammen, keine religiösen Zeichen, keine Schrift außer dem Wort Urkunde und den aufsteigenden Einzelbuchstaben.
   Zeiten (Sekunden): Buch leuchtet von 0 an (voll ab etwa 2), Glitzer und Buchstaben ab 0.3, Urkunde schwebt ab 0.3 herein,
   Figuren winken ab 0.6 (voll ab 1.6), Konfetti ab 0.8, Buch klappt von 4.5 bis 6.3 zu, Aufblitzen bei etwa 6.4,
   Kamera pendelt sanft ab 4. */
FINALE3D.maerchenbuch = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, LAUB, LAUB2, LAUB3, ROT, BLAU, HELLBLAU, GELB, ORANGE, CREME, WEISS, SCHWARZ, GOLD, DUNKEL,
    MINT, TUERKIS, ROSA, LILA, FELL, FELL2, ELFENBEIN, SAMT, ROSENROT } = MB;
  const BUNT=[0xff4f6e,0xffc21a,0x2fb4ff,0x3fd07a,0xb264ec,0xff8a30];

  /* ---------- Werkzeuge ---------- */
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const o=new THREE.Object3D(), FARBE=new THREE.Color(), WP=new THREE.Vector3();
  const menge=(par,geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; par.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh){ m.castShadow=false; m.receiveShadow=false; } });
  const fertig=g=>{ ohneSchatten(g); verschmelze(g); return g; };
  const stern=(g,x,y,r,farbe)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.closePath(); g.fillStyle=farbe; g.fill(); };
  const sternForm=()=>{ const s=new THREE.Shape(); for(let i=0;i<10;i++){ const a=Math.PI/2+i*Math.PI/5, q=i%2?.45:1, x=Math.cos(a)*q, y=Math.sin(a)*q; if(i===0) s.moveTo(x,y); else s.lineTo(x,y); } s.closePath(); return s; };
  const sternFlach=new THREE.ShapeGeometry(sternForm()), sternDick=new THREE.ExtrudeGeometry(sternForm(),{depth:.3,bevelEnabled:false});
  sternDick.translate(0,0,-.15);

  /* ---------- Maße ---------- */
  const WB=11, WZ=-8, HH=7.6;          /* halbe Zimmerbreite, Rückwand, Deckenhöhe */
  const TZ=-1, TY=1.05, TR=3.2;        /* Tisch: Mitte z, Höhe der Tischplatte, Halbmesser */
  const BZ=TZ+.55, BW=1.35, BD=1.9, CT=.06, PH=.2, PP=CT+PH; /* Buch: Mitte z (vorn, damit die Figuren dahinter frei stehen), Breite je Hälfte, Tiefe, Deckel, Seitenblock */

  /* ---------- Licht: Abendstimmung, aber hell genug für die Figuren (höchstens 4 Punktlichter) ---------- */
  sc.background=new THREE.Color(0x1c1a34);
  const himmelslicht=new THREE.HemisphereLight(0xfff0e0,0x6a5070,.8); sc.add(himmelslicht);
  const mondlicht=new THREE.DirectionalLight(0xc8d4ff,.3); mondlicht.position.set(-10,14,10); sc.add(mondlicht);
  const warmlicht=new THREE.DirectionalLight(0xffd8a0,.28); warmlicht.position.set(8,10,14); sc.add(warmlicht);
  const buchLicht=new THREE.PointLight(0xffc860,1.8,14,1.5); buchLicht.position.set(0,TY+1.4,BZ+.4); sc.add(buchLicht);
  const lampenLicht=new THREE.PointLight(0xffa860,.9,9,1.5); lampenLicht.position.set(10.1,2.4,-4.3); sc.add(lampenLicht);
  const kettenLicht=new THREE.PointLight(0xffc8b0,.6,16,1.5); kettenLicht.position.set(0,6,WZ+1.6); sc.add(kettenLicht);
  const fensterLicht=new THREE.PointLight(0x9ab0ff,.5,10,1.5); fensterLicht.position.set(-5.6,4,WZ+1.3); sc.add(fensterLicht);

  /* ---------- Boden, Wände, Decke ---------- */
  const dielen=MB.dielenBild([178,126,80]); dielen.wrapS=dielen.wrapT=THREE.RepeatWrapping; dielen.repeat.set(5.5,10);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(2*WB,40),new THREE.MeshLambertMaterial({map:dielen})); boden.rotation.x=-Math.PI/2; boden.position.set(0,0,WZ+20); sc.add(boden);
  const tapete=bild(256,256,g=>{ g.fillStyle='#bfe0e8'; g.fillRect(0,0,256,256); g.fillStyle='#d2ecf0'; for(let i=0;i<4;i++) g.fillRect(i*64+16,0,32,256);
    [[32,40],[96,120],[160,40],[224,120],[32,200],[160,200]].forEach(p=>stern(g,p[0],p[1],9,'#fff4c8'));
    g.fillStyle='rgba(242,160,180,.7)'; [[96,40],[224,40],[32,120],[160,120],[96,200],[224,200]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],4,0,7); g.fill(); }); });
  const wandFlaeche=(b,h,x,y,z,dreh)=>{ const t=tapete.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(b/2.6,h/2.6);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(b,h),new THREE.MeshLambertMaterial({map:t})); m.position.set(x,y,z); m.rotation.y=dreh; sc.add(m); return m; };
  wandFlaeche(2*WB,HH,0,HH/2,WZ,0);
  wandFlaeche(40,HH,-WB,HH/2,WZ+20,Math.PI/2);
  wandFlaeche(40,HH,WB,HH/2,WZ+20,-Math.PI/2);
  const decke=new THREE.Mesh(new THREE.PlaneGeometry(2*WB,40),mat(0xf2e8f4,{side:THREE.DoubleSide})); decke.rotation.x=Math.PI/2; decke.position.set(0,HH,WZ+20); sc.add(decke);
  const raum=gruppe(sc,0,0,0);
  /* Fußleisten, Bordüre, Deckenleiste */
  box(raum,2*WB,.32,.1,WEISS,0,.16,WZ+.05); box(raum,2*WB,.16,.06,ROSA,0,2.1,WZ+.03); box(raum,2*WB,.22,.14,WEISS,0,HH-.11,WZ+.07);
  [-1,1].forEach(v=>{ box(raum,.1,.32,40,WEISS,v*(WB-.05),.16,WZ+20); box(raum,.06,.16,40,ROSA,v*(WB-.03),2.1,WZ+20); box(raum,.14,.22,40,WEISS,v*(WB-.07),HH-.11,WZ+20); });
  fertig(raum);
  /* Leuchtsterne an der Decke */
  const NDS=26, deckenSterne=menge(sc,sternFlach,basis(0xeaffb8,{side:THREE.DoubleSide}),NDS);
  for(let i=0;i<NDS;i++){ const gr=.12+zufall()*.14; setze(deckenSterne,i,-WB+1+zufall()*(2*WB-2),HH-.02,WZ+1+zufall()*16,gr,gr,gr,Math.PI/2,0,zufall()*3); }

  /* ---------- Teppich ---------- */
  const teppichBild=bild(256,256,g=>{ const F=['#f2a0b4','#fff2d0','#9ad0f0','#fff2d0','#b8e0b0','#fff2d0','#d8b8f0','#fff2d0'];
    for(let i=0;i<8;i++){ g.fillStyle=F[i]; g.beginPath(); g.arc(128,128,128-i*15,0,Math.PI*2); g.fill(); }
    g.fillStyle='#f2c14e'; for(let i=0;i<24;i++){ const a=i/24*Math.PI*2; g.beginPath(); g.arc(128+Math.cos(a)*105,128+Math.sin(a)*105,3.5,0,7); g.fill(); } });
  const teppich=new THREE.Mesh(new THREE.CircleGeometry(5.4,48),new THREE.MeshLambertMaterial({map:teppichBild})); teppich.rotation.x=-Math.PI/2; teppich.position.set(0,.015,TZ+.5); sc.add(teppich);

  /* ---------- Fenster mit Sternenhimmel ---------- */
  const FX0=-5.6, FY0=4.0, FB=3.2, FH=3.4;
  const nachtBild=bild(256,272,g=>{ const v=g.createLinearGradient(0,0,0,272); v.addColorStop(0,'#0c1040'); v.addColorStop(.7,'#283a88'); v.addColorStop(1,'#5a5aa8'); g.fillStyle=v; g.fillRect(0,0,256,272);
    for(let i=0;i<70;i++){ g.fillStyle='rgba(255,255,240,'+(.4+zufall()*.6).toFixed(2)+')'; g.beginPath(); g.arc(zufall()*256,zufall()*200,.6+zufall()*1.6,0,7); g.fill(); }
    [[40,50],[118,28],[214,128],[72,132],[150,96]].forEach(p=>stern(g,p[0],p[1],7,'#fff6c0'));
    g.fillStyle='#fff4c0'; g.beginPath(); g.arc(190,62,30,0,7); g.fill(); g.fillStyle='#131b54'; g.beginPath(); g.arc(176,52,28,0,7); g.fill();
    g.fillStyle='#1a2458'; g.beginPath(); g.moveTo(0,272); g.lineTo(0,228); g.quadraticCurveTo(70,196,140,224); g.quadraticCurveTo(200,204,256,222); g.lineTo(256,272); g.fill();
    g.fillStyle='#141c48'; g.fillRect(170,186,40,30); g.fillRect(164,172,12,44); g.fillRect(204,172,12,44); g.beginPath(); g.moveTo(162,172); g.lineTo(170,158); g.lineTo(178,172); g.moveTo(202,172); g.lineTo(210,158); g.lineTo(218,172); g.fill();
    g.fillStyle='#ffd860'; g.fillRect(180,194,5,6); g.fillRect(195,194,5,6); g.fillRect(168,180,4,5); g.fillRect(208,180,4,5); });
  const himmelGlas=new THREE.Mesh(new THREE.PlaneGeometry(FB,FH),basis(0xffffff,{map:nachtBild,fog:false})); himmelGlas.position.set(FX0,FY0,WZ+.02); sc.add(himmelGlas);
  const deko=gruppe(sc,0,0,0);
  box(deko,FB+.44,.22,.22,WEISS,FX0,FY0+FH/2+.11,WZ+.1); box(deko,FB+.8,.16,.55,WEISS,FX0,FY0-FH/2-.08,WZ+.27);
  [-1,1].forEach(v=>box(deko,.22,FH,.22,WEISS,FX0+v*(FB/2+.11),FY0,WZ+.1));
  box(deko,.1,FH,.1,WEISS,FX0,FY0,WZ+.07); box(deko,FB,.1,.1,WEISS,FX0,FY0+.45,WZ+.07);
  /* Vorhangstange mit runden Enden und Vorhänge in Falten */
  strich(deko,[FX0-FB/2-1.2,FY0+FH/2+.45,WZ+.4],[FX0+FB/2+1.2,FY0+FH/2+.45,WZ+.4],.05,HELLHOLZ);
  [-1,1].forEach(v=>{ ball(deko,.11,HELLHOLZ,FX0+v*(FB/2+1.25),FY0+FH/2+.45,WZ+.4);
    for(let j=0;j<5;j++) walze(deko,.14,FH+.85,j%2?0xf6b8c8:ROSA,FX0+v*(FB/2+.32+j*.17),FY0+.05,WZ+.36+(j%2)*.07);
    box(deko,.95,.16,.36,0xd87a98,FX0+v*(FB/2+.66),FY0-.55,WZ+.42); });
  MB.topfblume(deko,FX0+.95,FY0-FH/2,WZ+.3,undefined,1.15);
  /* Bilderrahmen an den Wänden (ohne Schrift) */
  const bildRegenbogen=bild(160,120,g=>{ g.fillStyle='#e8f4ff'; g.fillRect(0,0,160,120); ['#e84a4a','#f29a2a','#f2d040','#5ac05a','#4a8ae0','#9a6ad0'].forEach((c,i)=>{ g.strokeStyle=c; g.lineWidth=8; g.beginPath(); g.arc(80,112,70-i*8,Math.PI,0); g.stroke(); });
    g.fillStyle='#ffffff'; [[24,104],[136,104]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],14,0,7); g.arc(p[0]+12,p[1]-6,12,0,7); g.arc(p[0]-12,p[1]-4,10,0,7); g.fill(); }); });
  const bildSchloss=bild(160,120,g=>{ g.fillStyle='#ffe8f0'; g.fillRect(0,0,160,120); g.fillStyle='#8ac87a'; g.fillRect(0,96,160,24);
    g.fillStyle='#f2a0b4'; g.fillRect(52,52,56,46); g.fillRect(36,36,18,62); g.fillRect(106,36,18,62); g.fillRect(70,30,20,26);
    g.fillStyle='#a07ad0'; [[36,54,36],[106,124,36],[70,90,30]].forEach(d=>{ g.beginPath(); g.moveTo(d[0]-3,d[2]); g.lineTo((d[0]+d[1])/2,d[2]-24); g.lineTo(d[1]+3,d[2]); g.fill(); });
    g.fillStyle='#8a5a3a'; g.beginPath(); g.arc(80,98,10,Math.PI,0); g.fill(); g.fillRect(70,88,20,10); stern(g,24,22,9,'#f2c14e'); });
  const bildBallon=bild(120,150,g=>{ g.fillStyle='#fff6e0'; g.fillRect(0,0,120,150); g.strokeStyle='#8a7a6a'; g.lineWidth=2; g.beginPath(); g.moveTo(60,80); g.quadraticCurveTo(50,110,64,140); g.stroke();
    g.fillStyle='#e84a6a'; g.beginPath(); g.moveTo(60,82); g.bezierCurveTo(10,52,30,12,60,36); g.bezierCurveTo(90,12,110,52,60,82); g.fill(); });
  const bildSonne=bild(140,140,g=>{ g.fillStyle='#e8f6ff'; g.fillRect(0,0,140,140); g.fillStyle='#ffc830'; g.beginPath(); g.arc(70,62,26,0,7); g.fill();
    g.strokeStyle='#ffc830'; g.lineWidth=6; g.lineCap='round'; for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; g.beginPath(); g.moveTo(70+Math.cos(a)*34,62+Math.sin(a)*34); g.lineTo(70+Math.cos(a)*46,62+Math.sin(a)*46); g.stroke(); }
    g.fillStyle='#7ac060'; g.fillRect(0,116,140,24); [[30,116,'#f07a9a'],[104,118,'#b08ae0']].forEach(b=>{ g.fillStyle=b[2]; g.beginPath(); g.arc(b[0],b[1]-8,7,0,7); g.fill(); }); });
  const bilder=[];
  const rahmen=(x,y,z,b,h,tex,farbe,dreh)=>{ const g=gruppe(sc,x,y,z); g.rotation.y=dreh||0;
    const r=gruppe(g,0,0,0); box(r,b+.26,h+.26,.08,farbe,0,0,.04); fertig(r);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(b,h),new THREE.MeshLambertMaterial({map:tex})); m.position.z=.09; g.add(m); bilder.push(g); return g; };
  rahmen(8.1,4.3,WZ,2.0,1.5,bildSchloss,HELLHOLZ,0);
  rahmen(3.6,3.7,WZ,1.3,1.3,bildSonne,0xf2c14e,0);
  rahmen(-9.3,4.7,WZ,1.0,1.25,bildBallon,MINT,0);
  rahmen(WB,3.9,-.6,1.9,1.4,bildRegenbogen,0x9ad0f0,-Math.PI/2);
  fertig(deko);

  /* ---------- Lichterketten (bunte Birnchen glitzern) ---------- */
  const kette=[], kabel=gruppe(sc,0,0,0);
  const bogen=(a,b,durch,n)=>{ const pt=u=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-durch*4*u*(1-u),a[2]+(b[2]-a[2])*u];
    for(let i=0;i<12;i++) strich(kabel,pt(i/12),pt((i+1)/12),.018,0x2a4a2a); for(let i=0;i<n;i++) kette.push(pt((i+.5)/n)); };
  bogen([-10.8,6.85,WZ+.14],[-3.6,6.85,WZ+.14],.7,11); bogen([-3.6,6.85,WZ+.14],[3.6,6.85,WZ+.14],.75,11); bogen([3.6,6.85,WZ+.14],[10.8,6.85,WZ+.14],.7,11);
  bogen([-WB+.14,6.85,WZ],[-WB+.14,6.85,0],.7,10); bogen([-WB+.14,6.85,0],[-WB+.14,6.85,8],.6,9);
  bogen([WB-.14,6.85,WZ],[WB-.14,6.85,0],.7,10); bogen([WB-.14,6.85,0],[WB-.14,6.85,8],.6,9);
  fertig(kabel);
  const KF=[0xffd860,0xff8aa8,0x8ae8ff,0xb8ff9a,0xffb060], NL=kette.length, birnen=menge(sc,new THREE.SphereGeometry(1,8,6),basis(0xffffff),NL);
  kette.forEach((p,i)=>{ setze(birnen,i,p[0],p[1]-.1,p[2],.08,.11,.08); birnen.setColorAt(i,FARBE.set(KF[i%KF.length])); });
  /* Wimpelkette über dem Bett */
  const NW=13, wimpelM=menge(sc,new THREE.CircleGeometry(1,3),basis(0xffffff,{side:THREE.DoubleSide}),NW), wimpel=[];
  { const a=[5.3,5.7,WZ+.16], b=[10.7,5.7,WZ+.16], pt=u=>[a[0]+(b[0]-a[0])*u,a[1]-.45*4*u*(1-u),a[2]];
    const schnur=gruppe(sc,0,0,0); for(let i=0;i<10;i++) strich(schnur,pt(i/10),pt((i+1)/10),.015,CREME); fertig(schnur);
    for(let i=0;i<NW;i++){ const q=pt((i+.5)/NW); wimpel.push([q[0],q[1]-.2,q[2]]); wimpelM.setColorAt(i,FARBE.set([0xf2a0b4,0x9ad0f0,0xf2d060,0xb8e0b0,0xd8b8f0][i%5])); } }

  /* ---------- Bett mit Kuscheltieren, Nachttisch mit Pilzlampe ---------- */
  const decken=bild(256,128,g=>{ g.fillStyle='#8ab8e8'; g.fillRect(0,0,256,128); for(let i=0;i<14;i++) stern(g,10+((i*73)%240),12+((i*41)%108),7,i%3?'#ffffff':'#fff0a0'); });
  const bett=gruppe(sc,8.1,0,-6.55);
  box(bett,4.8,.5,2.6,HELLHOLZ,0,.5,0); [-1,1].forEach(v=>[-1,1].forEach(w=>box(bett,.22,.3,.22,HOLZ,v*2.3,.12,w*1.2)));
  box(bett,4.6,.36,2.44,WEISS,0,.92,0);
  box(bett,.16,2.2,2.74,HELLHOLZ,2.42,1.1,0); box(bett,.24,.14,2.9,HOLZ,2.42,2.24,0); [-1,1].forEach(w=>{ walze(bett,.1,2.4,HOLZ,2.42,1.2,w*1.37); ball(bett,.15,ROSA,2.42,2.48,w*1.37); });
  box(bett,.16,1.4,2.74,HELLHOLZ,-2.42,.7,0); box(bett,.24,.14,2.9,HOLZ,-2.42,1.44,0); [-1,1].forEach(w=>{ walze(bett,.1,1.6,HOLZ,-2.42,.8,w*1.37); ball(bett,.15,MINT,-2.42,1.68,w*1.37); });
  ball(bett,.5,WEISS,1.7,1.26,0,.9,.36,1.9); ball(bett,.3,0xf6d0dc,1.75,1.3,.55,.7,.3,.8);
  fertig(bett);
  const bettdecke=new THREE.Mesh(GEO.box,new THREE.MeshLambertMaterial({map:decken})); bettdecke.scale.set(3.4,.2,2.56); bettdecke.position.set(7.4,1.18,-6.55); sc.add(bettdecke);
  box(sc,.5,.21,2.58,0xf6f8ff,9.05,1.19,-6.55).castShadow=false;
  const nacht=gruppe(sc,10.1,0,-4.3);
  box(nacht,1.1,1.2,1.1,0xf6e6c8,0,.6,0); box(nacht,1.2,.08,1.2,HELLHOLZ,0,1.24,0); [.35,.85].forEach(y=>{ box(nacht,.9,.04,.02,HOLZ,0,y+.2,.56); ball(nacht,.06,ROSA,0,y,.57); });
  walze(nacht,.2,.08,WEISS,0,1.32,0); walze(nacht,.07,.5,WEISS,0,1.6,0);
  fertig(nacht);
  const pilz=new THREE.Mesh(new THREE.SphereGeometry(.42,18,10,0,Math.PI*2,0,Math.PI/2),mat(0xff7a6a,{emissive:0xb84030})); pilz.position.set(10.1,1.82,-4.3); sc.add(pilz);
  const pilzPunkte=gruppe(sc,10.1,1.82,-4.3); [[.0,.4,0],[.22,.3,.18],[-.25,.28,.12],[.1,.26,-.3],[-.2,.25,-.22],[.3,.18,-.12]].forEach(p=>ball(pilzPunkte,.07,mat(0xffffff,{emissive:0x8a8a7a}),p[0],p[1],p[2],1,.5,1)); verschmelze(pilzPunkte);
  const pilzSchein=schein(sc,'rgba(255,180,120,.7)',10.1,1.9,-4.3,2.4);

  /* Kuscheltiere: Teddy (sitzend), Hase */
  const teddy=(par,x,y,z,gr,farbe,hell,dreh)=>{ const g=gruppe(par,x,y,z); g.scale.setScalar(gr); g.rotation.y=dreh||0; g.userData.lebendig=true;
    const t2=gruppe(g,0,0,0);
    ball(t2,.5,farbe,0,.55,0,1,1.1,.9); ball(t2,.3,hell,0,.5,.32,1,1.1,.5); ball(t2,.38,farbe,0,1.28,0);
    [-1,1].forEach(v=>{ ball(t2,.14,farbe,v*.28,1.58,0,1,1,.6); ball(t2,.08,hell,v*.28,1.58,.06,1,1,.4); ball(t2,.045,SCHWARZ,v*.13,1.36,.33);
      ball(t2,.2,farbe,v*.26,.2,.38,.9,.75,1.3); ball(t2,.12,hell,v*.26,.2,.64,1,1,.3); });
    ball(t2,.15,hell,0,1.2,.32,1.1,.85,.8); ball(t2,.06,SCHWARZ,0,1.27,.45);
    box(t2,.14,.12,.08,ROT,0,.98,.33); [-1,1].forEach(v=>ball(t2,.1,ROT,v*.12,.98,.33,1,.8,.5));
    fertig(t2);
    const arme=[-1,1].map(v=>{ const a=gruppe(g,v*.42,.88,0); ball(a,.14,farbe,v*.08,-.25,.12,1,1.8,1); ball(a,.08,hell,v*.1,-.5,.2,1,.6,.6); a.userData.lebendig=true; fertig(a); return a; });
    return { g, arme };
  };
  const hase=(par,x,y,z,gr,dreh)=>{ const g=gruppe(par,x,y,z); g.scale.setScalar(gr); g.rotation.y=dreh||0; const F=0xf4f0ec, P=0xf2a0b4;
    ball(g,.4,F,0,.42,0,1,1.05,.9); ball(g,.22,0xffffff,0,.38,.27,1,1.1,.5); ball(g,.3,F,0,1.0,0);
    [-1,1].forEach(v=>{ ball(g,.11,F,v*.13,1.5,-.02,.9,3,.6); ball(g,.06,P,v*.13,1.5,.04,.8,2.6,.3); ball(g,.04,SCHWARZ,v*.11,1.06,.27); ball(g,.15,F,v*.22,.12,.3,.9,.7,1.3); });
    ball(g,.05,P,0,.98,.3); ball(g,.12,0xffffff,0,.3,-.38);
    fertig(g); return g; };
  const grosserTeddy=teddy(sc,-5.7,0,1.5,1.15,FELL,0xe8c8a0,.55);
  const kleinerTeddy=teddy(sc,9.3,1.26,-6.9,.42,0xf2a0b4,0xfff0f4,-.5);
  hase(sc,6.4,1.27,-6.1,.5,.3);

  /* Sternen-Mobile über dem Bett (dreht sich langsam) */
  const mobile=gruppe(sc,7.6,0,-6.3); mobile.userData.lebendig=true;
  { const m2=gruppe(mobile,0,0,0);
    strich(m2,[0,HH,0],[0,5.9,0],.012,CREME); strich(m2,[-1,5.9,0],[1,5.9,0],.025,HELLHOLZ); strich(m2,[0,5.9,-1],[0,5.9,1],.025,HELLHOLZ);
    [[1,0,GOLD],[-1,0,0xfff0a0],[0,1,GOLD],[0,-1,0xfff0a0]].forEach((p,i)=>{ const y=5.15-(i%2)*.3; strich(m2,[p[0],5.9,p[1]],[p[0],y+.25,p[1]],.008,CREME);
      if(i===2){ ring(m2,.22,.07,0xfff0a0,p[0],y,p[1],Math.PI*1.2).rotation.z=-1.2; }
      else if(i===3){ ball(m2,.16,WEISS,p[0],y,p[1]); ball(m2,.12,WEISS,p[0]+.16,y-.03,p[1]); ball(m2,.12,WEISS,p[0]-.16,y-.03,p[1]); }
      else { const s=new THREE.Mesh(sternDick,mat(p[2])); s.position.set(p[0],y,p[1]); s.scale.setScalar(.24); m2.add(s); } });
    fertig(m2); }

  /* ---------- Bücherregal links, Schaukelpferd, Spielzeugkiste, Bauklötze, Ball ---------- */
  const regal=gruppe(sc,-WB+.45,0,-3.4); regal.rotation.y=Math.PI/2;
  { const RB=3.6, RH=4.4, RT=.8, BF=[ROT,BLAU,GELB,LAUB2,LILA,ORANGE,TUERKIS,ROSA,SAMT,0x2a3a8a];
    [-1,1].forEach(v=>box(regal,.14,RH,RT,HELLHOLZ,v*(RB/2-.07),RH/2,0)); box(regal,RB,RH,.06,0xeed2a8,0,RH/2,-RT/2+.03);
    for(let i=0;i<5;i++) box(regal,RB-.2,.1,RT,HELLHOLZ,0,.1+i*1.05,0);
    for(let e=1;e<4;e++){ const y=.15+e*1.05, ende=e===3?.1:RB/2-.25; let x=-RB/2+.22;
      while(x<ende){ const w=.12+zufall()*.1, h=.6+zufall()*.26; box(regal,w,h,.55,BF[Math.floor(zufall()*BF.length)],x+w/2,y+h/2,.05); box(regal,w+.004,.05,.56,GOLD,x+w/2,y+h*.8,.05); x+=w+.02; } }
    ball(regal,.26,ROT,.6,.15+3*1.05+.26,.05); ring(regal,.26,.03,WEISS,.6,.15+3*1.05+.26,.05).rotation.y=.4;
    box(regal,.34,.34,.34,GELB,1.25,.15+3*1.05+.17,.05); box(regal,.3,.3,.3,BLAU,1.2,.15+3*1.05+.5,.05).rotation.y=.4;
    [[-1.1,ROT],[-.3,LAUB2],[.5,BLAU],[1.2,GELB]].forEach(p=>{ box(regal,.62,.5,.6,p[1],p[0],.4,.05); box(regal,.3,.08,.02,WEISS,p[0],.5,.36); });
    MB.topfblume(regal,-.9,RH+.05,0,undefined,1.1); box(regal,.5,.3,.4,0x9ad0f0,.7,RH+.2,0); kegel(regal,.36,.3,ROT,.7,RH+.5,0);
    fertig(regal); }
  const pferd=gruppe(sc,-7.5,1.65,-5.3); pferd.rotation.y=-.55; pferd.userData.lebendig=true;
  { const p2=gruppe(pferd,0,-1.65,0), PF=0xf6eee2, MAEHNE=0xd8345a;
    [-1,1].forEach(w=>{ const r=ring(p2,1.6,.07,HOLZ,0,1.65,w*.38,1.3); r.rotation.z=-Math.PI/2-.65; });
    [[.5,.38],[.5,-.38],[-.5,.38],[-.5,-.38]].forEach(p=>strich(p2,[p[0]*1.05,.12,p[1]],[p[0]*.8,.95,p[1]*.6],.07,PF));
    ball(p2,.55,PF,0,1.15,0,1.5,.8,.75); [[.2,1.3,.4],[-.35,1.0,.38],[.4,.95,-.4],[-.2,1.35,-.38]].forEach(p=>ball(p2,.09,0xb8b0a8,p[0],p[1],p[2],1,1,.4));
    strich(p2,[.65,1.3,0],[.95,1.9,0],.2,PF); ball(p2,.28,PF,1.15,2.0,0,1.5,.8,.8); ball(p2,.14,0xe8d8c8,1.5,1.92,0,1,.9,1);
    [-1,1].forEach(v=>{ ball(p2,.045,SCHWARZ,1.25,2.12,v*.2); kegel(p2,.07,.22,PF,.95,2.3,v*.12); });
    for(let i=0;i<6;i++) ball(p2,.12,MAEHNE,.62+i*.1,1.35+i*.16,0,1,1,.6);
    strich(p2,[-.78,1.2,0],[-1.15,.75,0],.1,MAEHNE); ball(p2,.13,MAEHNE,-1.15,.72,0);
    box(p2,.55,.1,.95,ROT,-.05,1.6,0); [-1,1].forEach(v=>strich(p2,[-.05,1.55,v*.46],[-.05,1.0,v*.5],.02,GOLD));
    strich(p2,[.85,2.0,-.35],[.85,2.0,.35],.04,GOLD);
    fertig(p2); }
  const kiste=gruppe(sc,-9.3,0,3.0); kiste.rotation.y=.9;
  { box(kiste,1.8,1.0,1.1,0x9ad0f0,0,.5,0); box(kiste,1.85,.12,1.15,0xf2a0b4,0,1.02,0);
    const deckel=box(kiste,1.85,.1,1.15,0xf2a0b4,0,1.5,-.8); deckel.rotation.x=-1.2;
    ball(kiste,.28,GELB,-.4,1.15,0); ring(kiste,.28,.03,ROT,-.4,1.15,0).rotation.y=1; box(kiste,.3,.3,.3,LAUB2,.3,1.1,.15).rotation.y=.5; box(kiste,.28,.28,.28,ROT,.55,1.08,-.2);
    ball(kiste,.2,FELL,.1,1.25,-.2); [-1,1].forEach(v=>ball(kiste,.08,FELL,.1+v*.15,1.42,-.2));
    [[.5,LILA],[-.5,GELB],[0,MINT]].forEach(p=>ball(kiste,.12,p[1],p[0],.55,.56,1,1,.3));
    fertig(kiste); }
  const kloetze=gruppe(sc,-3.4,0,3.4);
  [[0,.21,0,ROT,0],[0,.63,0,GELB,.3],[0,1.05,0,BLAU,.1],[.75,.21,.35,LAUB2,.5],[-.65,.21,.45,LILA,.9],[.35,.21,-.6,ORANGE,.2]].forEach(b=>box(kloetze,.42,.42,.42,b[3],b[0],b[1],b[2]).rotation.y=b[4]);
  kegel(kloetze,.3,.42,ROT,.75,.63,.35);
  fertig(kloetze);
  const spielball=gruppe(sc,6.9,.42,1.3); spielball.userData.lebendig=true;
  { ball(spielball,.42,WEISS,0,0,0); ring(spielball,.42,.06,ROT,0,0,0); ring(spielball,.42,.06,BLAU,0,0,0).rotation.y=Math.PI/2; ring(spielball,.42,.06,GELB,0,0,0).rotation.x=Math.PI/2; fertig(spielball); }

  /* ---------- Tisch mit Tischdecke ---------- */
  const tisch=gruppe(sc,0,0,TZ);
  walze(tisch,TR,.14,HELLHOLZ,0,TY-.09,0); walze(tisch,TR+.05,.06,HOLZ,0,TY-.19,0);
  [0,1,2,3].forEach(i=>{ const a=i*Math.PI/2+Math.PI/4; rohr(tisch,.14,.1,TY-.2,HOLZ,Math.cos(a)*TR*.68,(TY-.2)/2,Math.sin(a)*TR*.68,10); });
  walze(tisch,TR-.25,.02,CREME,0,TY-.01,0); ring(tisch,TR-.25,.035,WEISS,0,TY,0).rotation.x=Math.PI/2;
  for(let i=0;i<30;i++){ const a=i/30*Math.PI*2; ball(tisch,.06,WEISS,Math.cos(a)*(TR-.25),TY-.03,Math.sin(a)*(TR-.25),1,.5,1); }
  fertig(tisch);

  /* ---------- Das große Märchenbuch (rechte Hälfte klappt zu) ---------- */
  const seite=links=>bild(256,340,g=>{ g.fillStyle='#fbf3dc'; g.fillRect(0,0,256,340);
    const v=g.createLinearGradient(links?256:0,0,links?196:60,0); v.addColorStop(0,'rgba(150,110,50,.35)'); v.addColorStop(1,'rgba(150,110,50,0)'); g.fillStyle=v; g.fillRect(0,0,256,340);
    g.fillStyle='rgba(120,100,80,.45)'; for(let i=0;i<8;i++) g.fillRect(28,24+i*17,182-((i*37)%60),6); for(let i=0;i<2;i++) g.fillRect(28,300+i*17,150+i*20,6);
    g.strokeStyle='#d8b050'; g.lineWidth=4; g.strokeRect(40,170,176,118);
    if(links){ g.fillStyle='#fff0f4'; g.fillRect(42,172,172,114); g.fillStyle='#f2a0b4'; g.fillRect(96,222,64,60); g.fillRect(80,204,20,78); g.fillRect(156,204,20,78);
      g.fillStyle='#a07ad0'; [[80,100],[156,176]].forEach(d=>{ g.beginPath(); g.moveTo(d[0]-3,204); g.lineTo((d[0]+d[1])/2,180); g.lineTo(d[1]+3,204); g.fill(); });
      g.fillStyle='#8a5a3a'; g.beginPath(); g.arc(128,282,10,Math.PI,0); g.fill(); }
    else { g.fillStyle='#e8f6ff'; g.fillRect(42,172,172,114); g.fillStyle='#ffd040'; g.beginPath(); g.arc(178,204,18,0,7); g.fill();
      g.fillStyle='#7ac060'; g.beginPath(); g.ellipse(128,292,110,36,0,Math.PI,0); g.fill(); g.fillStyle='#8a5a2a'; g.fillRect(84,226,10,40);
      g.fillStyle='#4f9a38'; g.beginPath(); g.arc(89,222,24,0,7); g.fill(); g.fillStyle='#d83a2a'; [[80,214],[98,226],[92,206]].forEach(p=>{ g.beginPath(); g.arc(p[0],p[1],4,0,7); g.fill(); }); } });
  const deckelBild=bild(256,340,g=>{ g.strokeStyle='#f2c84a'; g.lineWidth=10; g.strokeRect(18,18,220,304); g.lineWidth=4; g.strokeRect(36,36,184,268);
    g.fillStyle='#f2c84a'; g.beginPath(); g.ellipse(128,170,62,80,0,0,7); g.fill(); g.fillStyle='#8a1a3a'; g.beginPath(); g.ellipse(128,170,50,68,0,0,7); g.fill();
    stern(g,128,170,34,'#f2c84a'); [[36,36],[220,36],[36,304],[220,304]].forEach(p=>stern(g,p[0],p[1],14,'#f2c84a')); });
  const buch=gruppe(sc,0,TY+.01,BZ);
  const SEITE=0xfbf3dc;
  box(buch,BW+.06,CT,BD+.1,SAMT,-BW/2-.01,CT/2,0); box(buch,BW-.06,PH,BD-.08,SEITE,-BW/2+.01,CT+PH/2,0);
  [-1,1].forEach(w=>box(buch,.08,CT+.012,.1,GOLD,-BW+.03,CT/2,w*(BD/2))); walze(buch,PP*.55,BD+.1,SAMT,0,PP*.5,0).rotation.x=Math.PI/2;
  fertig(buch);
  const seiteL=new THREE.Mesh(new THREE.PlaneGeometry(BW-.06,BD-.08),new THREE.MeshLambertMaterial({map:seite(true),emissive:0x5a4a20})); seiteL.rotation.x=-Math.PI/2; seiteL.position.set(-BW/2+.01,PP+.003,0); buch.add(seiteL);
  const rechts=gruppe(buch,0,PP,0); rechts.userData.lebendig=true;
  { const r2=gruppe(rechts,0,0,0);
    box(r2,BW+.06,CT,BD+.1,SAMT,BW/2+.01,CT/2-PP,0); box(r2,BW-.06,PH,BD-.08,SEITE,BW/2-.01,CT+PH/2-PP,0);
    [-1,1].forEach(w=>box(r2,.08,CT+.012,.1,GOLD,BW-.03,CT/2-PP,w*(BD/2))); walze(r2,PP*.55,BD+.1,SAMT,0,-PP*.5,0).rotation.x=Math.PI/2;
    fertig(r2);
    const seiteR=new THREE.Mesh(new THREE.PlaneGeometry(BW-.06,BD-.08),new THREE.MeshLambertMaterial({map:seite(false),emissive:0x5a4a20})); seiteR.rotation.x=-Math.PI/2; seiteR.position.set(BW/2-.01,.003,0); rechts.add(seiteR);
    const deckel=new THREE.Mesh(new THREE.PlaneGeometry(BW-.04,BD+.04),new THREE.MeshLambertMaterial({map:deckelBild,transparent:true})); deckel.rotation.x=Math.PI/2; deckel.position.set(BW/2+.01,-PP-.004,0); rechts.add(deckel); }
  /* goldenes Leuchten: Schein, Lichtkegel nach oben, Aufblitzen beim Zuklappen */
  const buchSchein=schein(sc,'rgba(255,220,120,.95)',0,TY+.6,BZ,2.5);
  const strahlBild=bild(32,128,g=>{ const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'rgba(255,220,120,0)'); v.addColorStop(.6,'rgba(255,220,120,.25)'); v.addColorStop(1,'rgba(255,230,150,.6)'); g.fillStyle=v; g.fillRect(0,0,32,128); });
  const strahl=new THREE.Mesh(new THREE.CylinderGeometry(2.1,1.15,3.6,28,1,true),new THREE.MeshBasicMaterial({map:strahlBild,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));
  strahl.position.set(0,TY+.3+1.8,BZ); sc.add(strahl);
  const blitz=schein(sc,'rgba(255,240,190,.95)',0,TY+.7,BZ,.01); blitz.visible=false;

  /* Glitzer und goldene Buchstaben steigen aus dem Buch auf */
  const NG=120, glitzer=menge(sc,new THREE.SphereGeometry(1,6,4),basis(0xffffff),NG), gd=[];
  for(let i=0;i<NG;i++){ const a=zufall()*Math.PI*2, r=Math.sqrt(zufall())*1.3; gd.push({ a, r, v:.7+zufall()*.8, p:zufall()*10, w:.2+zufall()*.5 }); glitzer.setColorAt(i,FARBE.set([0xffe066,0xffffff,0xffc8e0,0xfff0a0,0xc8f0ff][i%5])); }
  const ZEICHEN=['A','B','C','E','M','O','R','S'], NJE=4, buchstaben=[], bd=[];
  ZEICHEN.forEach((z,j)=>{ const tex=bild(64,64,g=>{ g.font='700 50px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.shadowColor='rgba(255,200,80,.9)'; g.shadowBlur=10; g.fillStyle='#ffe27a'; g.fillText(z,32,35); });
    const m=menge(sc,new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}),NJE); buchstaben.push(m);
    for(let i=0;i<NJE;i++) bd.push({ j, i, a:zufall()*Math.PI*2, r:.3+zufall()*.9, v:.13+zufall()*.08, p:zufall(), dreh:(zufall()-.5)*.8 }); });

  /* ---------- Märchenfiguren auf dem Tisch (klein wie aus dem Buch gestiegen) ----------
     Im Bogen hinter und neben dem Buch, von vorn gesehen nebeneinander: links außen Frau Holle, links hinten die Stadtmusikanten,
     rechts hinten der König, rechts außen Aschenputtel. Das flache Buch liegt vorn und wird von keiner Figur verdeckt. */
  const GR=.75, leute=[];
  const dazu=(f,x,z,art)=>{ leute.push({ f, x, z, art, p:zufall()*6 }); return f; };
  const hand=(f,seite)=>gruppe(seite>0?f.armR:f.armL,seite*.16,-.6,.02);

  /* Frau Holle: blaues Kleid, weiße Schürze, Haube, schüttelt mit rechts ihr Kissen zur Tischmitte hin (Federn rieseln links neben dem Buch auf den Tisch) */
  const HX=-2.5, HZ=TZ;
  const holle=MB.person(null,sc,HX,HZ,0,{ gr:GR, farbe:0x3a62b0, rock:true, haar:0xf4f4f4, kappe:WEISS, schuh:HOLZ3, ruhig:true });
  { const b=gruppe(holle.rumpf,0,0,0); const s=box(b,.5,.66,.03,WEISS,0,.62,.4); s.rotation.x=-.26; box(b,.3,.26,.03,WEISS,0,1.18,.27); ring(b,.29,.035,WEISS,0,.86,0).rotation.x=Math.PI/2; fertig(b);
    const h=gruppe(holle.kopf,0,0,0); [-1,1].forEach(v=>ball(h,.1,0xf4f4f4,v*.26,.0,.1)); ball(h,.16,0xf4f4f4,0,.18,-.28); ring(h,.31,.03,0x9ad0f0,0,.06,0).rotation.x=Math.PI/2+.25; fertig(h); }
  const kissen=gruppe(hand(holle,1),.05,.05,.1); kissen.userData.lebendig=true;
  { box(kissen,.62,.38,.18,WEISS,0,0,0); [-1,1].forEach(v=>[-1,1].forEach(w=>ball(kissen,.06,0xe8eef8,v*.31,w*.19,0))); ball(kissen,.16,0xf4f8ff,0,0,.06,1.8,1,.4); fertig(kissen); }
  dazu(holle,HX,HZ,'kissen');
  const NF=40, federn=menge(sc,new THREE.SphereGeometry(1,6,4),basis(0xffffff),NF), fe=[];
  for(let i=0;i<NF;i++) fe.push({ dx:(zufall()-.5)*.6, dz:(zufall()-.5)*.45, v:.18+zufall()*.18, p:zufall(), w:zufall()*6 });

  /* Aschenputtel im hellblauen Ballkleid mit Puffärmeln, Haarknoten und kleinem Diadem */
  const AX=2.45, AZ=TZ;
  const aschenputtel=MB.person(null,sc,AX,AZ,0,{ gr:GR, farbe:0x9fd4f6, rock:true, haar:0xf2c858, schuh:0xd8eefc, ruhig:true });
  { const b=gruppe(aschenputtel.rumpf,0,0,0); rohr(b,.3,.8,.92,0xbfe4fa,0,.47,0,20); rohr(b,.26,.56,.36,0x8ac4ee,0,.88,0,20);
    for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, h=.2+(i%3)*.22, r=.76-h*.5; ball(b,.04,WEISS,Math.cos(a)*r,h,Math.sin(a)*r); }
    [-1,1].forEach(v=>ball(b,.15,0xd8f0ff,v*.3,1.42,0)); ring(b,.18,.03,0xf6f0ff,0,1.5,.02).rotation.x=Math.PI/2; fertig(b);
    const h=gruppe(aschenputtel.kopf,0,0,0); ball(h,.17,0xf2c858,0,.3,-.18); [-1,1].forEach(v=>ball(h,.11,0xf2c858,v*.24,-.08,-.06,1,1.6,1));
    ring(h,.2,.03,GOLD,0,.23,0).rotation.x=Math.PI/2; kegel(h,.04,.1,GOLD,0,.3,.19); ball(h,.045,0xff8ad8,0,.27,.21); [-1,1].forEach(v=>ball(h,.03,0x8ae8ff,v*.13,.25,.16)); fertig(h); }
  dazu(aschenputtel,AX,AZ,'beide');
  const kleidFunkeln=[0,1,2,3].map(i=>schein(sc,'rgba(220,240,255,.95)',AX,TY+.3,AZ,.4));

  /* König mit rotem Mantel, Hermelinkragen, Bart und Krone */
  const KX=1.3, KZ=TZ-1.65;
  const koenig=MB.person(null,sc,KX,KZ,0,{ gr:.8, farbe:SAMT, rock:true, haar:0xd8d8d8, schuh:HOLZ3, ruhig:true });
  { const b=gruppe(koenig.rumpf,0,0,0); rohr(b,.36,.6,1.3,0xc0283a,0,.72,-.08,18); ring(b,.31,.1,WEISS,0,1.46,0).rotation.x=Math.PI/2;
    [0,1.2,2.4,3.6,4.8].forEach(a=>ball(b,.03,SCHWARZ,Math.cos(a)*.33,1.5,Math.sin(a)*.33+.02)); ring(b,.29,.04,GOLD,0,.95,0).rotation.x=Math.PI/2;
    [-1,1].forEach(v=>box(b,.08,1.15,.04,WEISS,v*.12,.62,.42).rotation.x=-.2); fertig(b);
    const h=gruppe(koenig.kopf,0,0,0); ball(h,.22,0xe6e6e6,0,-.2,.16,1,1.1,.72); ball(h,.08,0xe6e6e6,0,-.05,.27,1.8,.6,.6);
    rohr(h,.27,.25,.2,GOLD,0,.34,0,16,true); ring(h,.26,.03,GOLD,0,.25,0).rotation.x=Math.PI/2;
    for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; kegel(h,.06,.16,GOLD,Math.cos(a)*.26,.52,Math.sin(a)*.26); ball(h,.04,GOLD,Math.cos(a)*.26,.61,Math.sin(a)*.26); ball(h,.04,[ROT,0x3a8ae0,LAUB2][i%3],Math.cos(a)*.27,.34,Math.sin(a)*.27); }
    ball(h,.22,SAMT,0,.36,0,1,.6,1); fertig(h); }
  dazu(koenig,KX,KZ,'beide');

  /* Die Bremer Stadtmusikanten übereinander: Esel, Hund, Katze, Hahn */
  const MX=-1.0, MZ=TZ-1.65, MS=.8;
  const musik=gruppe(sc,MX,TY,MZ); musik.scale.setScalar(MS); musik.rotation.y=-.45; musik.userData.lebendig=true;
  const ESEL=0x9a948e, ESEL2=0xd8d0c8, HUND=0xb07a40, HUND2=0x6a4020, KATZE=0x5a5a64, HAHN=0xc8582a;
  const eselKopf=gruppe(musik,.62,1.25,0);
  const hundSchwanz=gruppe(musik,-.42,1.85,0), katzSchwanz=gruppe(musik,-.3,2.25,0), hahnKopf=gruppe(musik,.12,2.72,0), hahnFluegel=[];
  { const e=gruppe(musik,0,0,0);
    ball(e,.5,ESEL,0,1.05,0,1.45,.8,.75); [[.42,.2],[.42,-.2],[-.42,.2],[-.42,-.2]].forEach(p=>{ walze(e,.09,.75,ESEL,p[0],.42,p[1]); walze(e,.1,.1,DUNKEL,p[0],.05,p[1]); });
    ball(e,.16,ESEL2,0,.9,0,2.2,.6,.7); strich(e,[-.68,1.1,0],[-.82,.72,0],.04,ESEL); ball(e,.08,DUNKEL,-.83,.68,0,1,1.4,1);
    box(e,.9,.12,.5,0xc84a4a,-.05,1.46,0); fertig(e); }
  { const k2=gruppe(eselKopf,0,0,0);
    strich(k2,[0,0,0],[.3,.45,0],.17,ESEL); ball(k2,.24,ESEL,.42,.52,0,1.45,.85,.8); ball(k2,.17,ESEL2,.7,.45,0,1,.85,.9);
    [-1,1].forEach(v=>{ ball(k2,.035,SCHWARZ,.52,.64,v*.17); ball(k2,.1,ESEL,.3,.92,v*.1,.4,1.5,.5); ball(k2,.05,ESEL2,.31,.92,v*.12,.3,1.1,.3); ball(k2,.025,SCHWARZ,.82,.46,v*.07); });
    for(let i=0;i<5;i++) ball(k2,.06,DUNKEL,.06+i*.07,.2+i*.12,0,1,1,.6); eselKopf.userData.lebendig=true; fertig(k2); }
  { const h=gruppe(musik,0,0,0);
    ball(h,.28,HUND,-.05,1.82,0,1.35,.85,.8); [[.2,.12],[.2,-.12],[-.25,.12],[-.25,-.12]].forEach(p=>walze(h,.06,.3,HUND,p[0],1.6,p[1]));
    ball(h,.2,HUND,.32,2.08,0); ball(h,.11,0xd8a870,.5,2.03,0,1.2,.8,.9); ball(h,.04,SCHWARZ,.62,2.06,0);
    [-1,1].forEach(v=>{ ball(h,.03,SCHWARZ,.44,2.14,v*.09); ball(h,.09,HUND2,.28,2.06,v*.18,.5,1.4,.5); }); fertig(h); }
  { const s=gruppe(hundSchwanz,0,0,0); strich(s,[0,0,0],[-.2,.18,0],.04,HUND); ball(s,.05,HUND2,-.21,.2,0); hundSchwanz.userData.lebendig=true; fertig(s); }
  { const c=gruppe(musik,0,0,0);
    ball(c,.2,KATZE,0,2.24,0,1.3,.85,.8); ball(c,.11,WEISS,.14,2.2,0,.8,1,.9); [[.14,.09],[.14,-.09],[-.16,.09],[-.16,-.09]].forEach(p=>walze(c,.04,.16,KATZE,p[0],2.08,p[1]));
    ball(c,.15,KATZE,.26,2.44,0); ball(c,.07,WEISS,.38,2.4,0,1,.8,1); [-1,1].forEach(v=>{ kegel(c,.05,.12,KATZE,.24,2.6,v*.08); ball(c,.03,0x8ae05a,.38,2.47,v*.06,.6,1,.8); }); fertig(c); }
  { const s=gruppe(katzSchwanz,0,0,0); strich(s,[0,0,0],[-.12,.25,0],.03,KATZE); strich(s,[-.12,.25,0],[-.04,.42,0],.03,KATZE); katzSchwanz.userData.lebendig=true; fertig(s); }
  { const r=gruppe(musik,0,0,0);
    ball(r,.18,HAHN,0,2.62,0,1.15,.95,.8); [[-.1,LAUB3,.5],[-.14,0x2a3a8a,.25],[-.12,0x2a6a3a,0]].forEach((f,i)=>{ const q=ball(r,.08,f[1],-.22+f[0]*.4,2.78+i*.05,0,1,2.6,.5); q.rotation.z=.6+f[2]; });
    [-1,1].forEach(v=>strich(r,[0,2.45,v*.06],[0,2.36,v*.06],.015,GELB)); fertig(r);
    const kp=gruppe(hahnKopf,0,0,0); strich(kp,[0,0,0],[.03,.16,0],.07,0xe89a40); ball(kp,.09,0xe89a40,.05,.2,0); kegel(kp,.03,.08,GELB,.16,.2,0).rotation.z=-Math.PI/2;
    [-.02,.04,.1].forEach(x=>ball(kp,.035,ROT,x,.3,0)); ball(kp,.03,ROT,.11,.12,0,1,1.5,.6); [-1,1].forEach(v=>ball(kp,.018,SCHWARZ,.1,.23,v*.06)); hahnKopf.userData.lebendig=true; fertig(kp);
    [-1,1].forEach(v=>{ const f=gruppe(musik,0,2.66,v*.13); ball(f,.12,0x8a3a1a,-.02,0,0,1.2,.6,.25); f.userData.lebendig=true; fertig(f); hahnFluegel.push(f); }); }

  /* ---------- Spielfigur jubelt rechts vorn neben dem Tisch ---------- */
  const u=figur.userData, FS=1.3, FX=4.3, FZ=TZ+2.2;
  figur.position.set(FX,0,FZ); figur.scale.set(FS,FS,FS); sc.add(figur);
  figur.traverse(m=>{ if(m.isMesh) m.castShadow=false; });

  /* ---------- Urkunde mit Märchenbuch-Abzeichen, schwebt über dem Buch ---------- */
  const UX=0, UZ=TZ-2.4, UY=5.15, UB=4.2, UH=2.9;
  const blatt=bild(820,570,g=>{ g.fillStyle='#fdf6e0'; g.fillRect(0,0,820,570);
    g.strokeStyle='#c8961e'; g.lineWidth=18; g.strokeRect(20,20,780,530); g.lineWidth=5; g.strokeRect(46,46,728,478);
    [[74,76],[746,76],[74,494],[746,494]].forEach(p=>stern(g,p[0],p[1],24,'#d8345a'));
    g.fillStyle='#8a1a3a'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 124px Andika, Arial, sans-serif'; g.fillText('Urkunde',410,144);
    g.fillStyle='#8a1a3a'; g.beginPath(); g.arc(410,350,118,0,Math.PI*2); g.fill(); g.lineWidth=12; g.strokeStyle='#e0b030'; g.stroke();
    const v=g.createRadialGradient(410,350,4,410,350,96); v.addColorStop(0,'#fffbe0'); v.addColorStop(.5,'#ffd870'); v.addColorStop(1,'#e8a020'); g.fillStyle=v; g.beginPath(); g.arc(410,350,96,0,Math.PI*2); g.fill();
    g.fillStyle='#ffffff'; g.strokeStyle='#8a1a3a'; g.lineWidth=5;
    g.beginPath(); g.moveTo(410,400); g.quadraticCurveTo(372,380,336,392); g.lineTo(336,330); g.quadraticCurveTo(372,318,410,338); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(410,400); g.quadraticCurveTo(448,380,484,392); g.lineTo(484,330); g.quadraticCurveTo(448,318,410,338); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle='#d8b050'; g.lineWidth=3; for(let i=0;i<3;i++){ const y=350+i*13; g.beginPath(); g.moveTo(348,y); g.quadraticCurveTo(375,y-8,400,y+2); g.moveTo(420,y+2); g.quadraticCurveTo(445,y-8,472,y); g.stroke(); }
    stern(g,410,292,18,'#ffffff'); stern(g,368,304,9,'#ffffff'); stern(g,452,304,9,'#ffffff');
    g.fillStyle='#b8a47a'; [[96,290],[96,350],[96,410],[564,290],[564,350],[564,410]].forEach(p=>g.fillRect(p[0],p[1],160,9)); });
  const urkunde=gruppe(sc,UX,UY,UZ); urkunde.userData.lebendig=true;
  box(urkunde,UB+.3,UH+.3,.1,GOLD,0,0,-.08);
  [-1,1].forEach(v=>[-1,1].forEach(w=>ball(urkunde,.15,GOLD,v*(UB/2+.12),w*(UH/2+.12),-.04)));
  ohneSchatten(urkunde);
  const blattM=new THREE.Mesh(new THREE.PlaneGeometry(UB,UH),basis(0xffffff,{map:blatt,fog:false})); blattM.position.z=.01; urkunde.add(blattM);
  const glanz=schein(sc,'rgba(255,226,140,.5)',UX,UY,UZ-.5,6.2);
  const funkel=[[-2.35,1.5],[2.4,1.2],[-2.45,-.6],[2.4,-1.0],[-1.2,1.7],[1.35,1.68]].map(p=>({ p, s:schein(urkunde,'rgba(255,245,190,.95)',p[0],p[1],.15,.5) }));

  /* ---------- Sterne im Fenster funkeln, Sternschnuppe ---------- */
  const fensterSterne=[[-6.7,5.3],[-4.6,5.5],[-5.2,4.7],[-6.3,4.4],[-4.4,4.2]].map((p,i)=>({ s:schein(sc,'rgba(255,250,220,.95)',p[0],p[1],WZ+.05,.3), i }));
  const schnuppe=schein(sc,'rgba(255,250,220,.95)',FX0,FY0,WZ+.06,.4), schweif=[1,2,3].map(i=>schein(sc,'rgba(255,240,200,.6)',FX0,FY0,WZ+.05,.3-i*.06));

  /* ---------- Konfetti ---------- */
  const NK=200, konfetti=menge(sc,new THREE.PlaneGeometry(1,1),basis(0xffffff,{side:THREE.DoubleSide}),NK), kd=[];
  for(let i=0;i<NK;i++){ kd.push({ x:-9+zufall()*18, z:TZ-5+zufall()*10, v:.8+zufall()*.9, ab:zufall()*3.5, p:zufall()*7 }); konfetti.setColorAt(i,FARBE.set(BUNT[i%BUNT.length])); }

  /* ---------- Kamera: Urkunde, Buch, alle Figuren und die Spielfigur im Bild ---------- */
  /* Nachgerechnet für Seitenverhältnisse 0.7 bis 3.3: quer (3.0 bis 3.36) Abstand etwa 9.8, Kamera bei z etwa 8.9 und y etwa 4.2, Urkunde mit Rand bis etwa 90 Prozent der halben Bildhöhe;
     hochkant (0.7) Abstand etwa 15.7, Kamera bei z etwa 14.8 und y etwa 5.2, also im Zimmer (Wände bis z 32, Decke 7.6). */
  const NEIG=.17, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=2.55, ZIELZ=TZ+.3;
  /* [x,y,z]: nur Urkunde, Tisch mit Buch und Figuren, Spielfigur; viertes Feld 2 = nur im schmalen Bild (Tischfuß am Boden) */
  const WICHTIG=[[UX-2.25,UY+1.9,UZ],[UX+2.25,UY+1.9,UZ],[UX-2.25,UY-1.7,UZ],[UX+2.25,UY-1.7,UZ],
    [FX+.8,0,FZ+.5],[FX-.6,0,FZ+.5],[FX,FS*2.05,FZ],[FX+.75,FS*2.3,FZ],[-TR,TY,TZ],[TR,TY,TZ],[0,TY,TZ+TR],[0,0,TZ+TR+.4,2],
    [HX-.6,TY+1.6,HZ],[MX,TY+MS*3.05,MZ],[KX,TY+1.9,KZ],[AX+.7,TY+1.7,AZ],[AX+.6,TY,AZ+.5]];
  const abstand=(a,tn)=>WICHTIG.filter(p=>!(p[3]===2&&a>=1.2)).reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, h=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.97*tn*a)+naeher,h/(.9*tn)+naeher); },8);

  let t0=null, aAlt=0, dAlt=0;
  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0; dt=dt||.016;
    k.anim.forEach(fn=>fn(t,dt));
    const a=kamera.aspect||1.55, tn=Math.tan((a<1.1?30:25)*Math.PI/180);
    if(a!==aAlt){ aAlt=a; dAlt=abstand(a,tn); }
    const d=dAlt, wippen=Math.sin(t*.22)*.3*weich((t-4)/4);
    kamera.position.set(wippen,ZIELY+d*SN,ZIELZ+d*CN); kamera.lookAt(0,ZIELY,ZIELZ);
    const c=kamera.position;
    const fest=weich((t-.6)/1), an=weich(t/2), puls=.5+.5*Math.sin(t*2.4);

    /* Buch: leuchtet, klappt zu, blitzt auf */
    const zu=weich((t-4.5)/1.8);
    rechts.rotation.z=zu*Math.PI;
    const offenLicht=an*(1-zu);
    strahl.material.opacity=(.15+.1*puls)*offenLicht; strahl.visible=offenLicht>.01; strahl.rotation.y=t*.3;
    const bs=(2.0+puls*.4)*an*(1-zu*.55); buchSchein.scale.set(bs,bs,1); buchSchein.position.y=TY+.6+zu*.15;
    buchLicht.intensity=(1.5+.5*puls)*an*(1-.55*zu);
    const bl=(t-5.9)/1.1; blitz.visible=bl>0&&bl<1; if(blitz.visible){ const s=4*Math.sin(bl*Math.PI); blitz.scale.set(s,s,1); }
    const quelleY=TY+.3+zu*.32, mehr=1+(bl>0&&bl<1?Math.sin(bl*Math.PI)*.8:0);
    gd.forEach((f,i)=>{ const q=t-.3-f.p*.08; if(q<0){ setze(glitzer,i,0,-50,0,0,0,0); return; }
      const u2=(q*f.v*.2+f.p)%1, rr=f.r*(1+u2*.8), w=f.a+u2*2.2, g=Math.sin(u2*Math.PI)*(.04+.03*Math.sin(t*9+f.p))*mehr;
      setze(glitzer,i,Math.cos(w)*rr+Math.sin(t*1.3+f.p)*f.w*.3,quelleY+u2*5.6,BZ+Math.sin(w)*rr*.8,g,g,g); });
    glitzer.instanceMatrix.needsUpdate=true;
    bd.forEach(b=>{ const m=buchstaben[b.j], q=t-.3-b.p*2; if(q<0){ setze(m,b.i,0,-50,0,0,0,0); return; }
      const u2=(q*b.v+b.p)%1, w=b.a+u2*2.6, x=Math.cos(w)*b.r*(1+u2*.6), z=BZ+Math.sin(w)*b.r*.6, y=quelleY+.1+u2*4.6, g=Math.sin(u2*Math.PI)*.42;
      setze(m,b.i,x,y,z,g,g,g,0,Math.atan2(c.x-x,c.z-z),b.dreh*Math.sin(t+b.p*6)); });
    buchstaben.forEach(m=>{ m.instanceMatrix.needsUpdate=true; });

    /* Urkunde schwebt von oben herein und pendelt sanft */
    const da=weich((t-.3)/1.3), gr=.15+.85*da;
    urkunde.position.y=UY+(1-da)*2.2+Math.sin(t*1.3)*.08*da;
    urkunde.scale.set(gr,gr,gr); urkunde.rotation.y=Math.sin(t*.7)*.1; urkunde.rotation.z=Math.sin(t*.9)*.015;
    glanz.position.y=urkunde.position.y; const gg=(6.4+Math.sin(t*2)*.4)*da; glanz.scale.set(gg,gg,1);
    funkel.forEach((f,i)=>{ const s=Math.max(0,Math.sin(t*3.2+i*2.1))*.6*da; f.s.scale.set(s,s,1); });

    /* Spielfigur jubelt */
    const zurKamera=Math.atan2(c.x-FX,c.z-FZ);
    figur.rotation.y=zurKamera-.25+Math.sin(t*1.2)*.25*fest;
    u.armR.rotation.z=.18+fest*(2.45+Math.sin(t*8)*.25-.18);
    u.armL.rotation.z=-.18+fest*(-2.45-Math.sin(t*8+1.4)*.25+.18);
    u.koerper.position.y=Math.abs(Math.sin(t*4.4))*.22*fest; u.koerper.rotation.z=Math.sin(t*2.2)*.05*fest;

    /* Märchenfiguren winken und hüpfen auf dem Tisch; Frau Holle schüttelt ihr Kissen */
    leute.forEach((e,i)=>{ const f=e.f, vorn=Math.atan2(c.x-e.x,c.z-e.z);
      f.g.rotation.y=vorn+Math.sin(t*.8+e.p)*.14;
      f.kopf.rotation.y=Math.sin(t*.9+e.p)*.2;
      f.g.position.y=TY+Math.abs(Math.sin(t*(3.4+(i%3)*.5)+e.p))*.07*fest;
      f.rumpf.rotation.z=Math.sin(t*3+e.p)*.05*fest;
      f.armL.rotation.z=-fest*(2.35+Math.sin(t*6+e.p)*.4);
      if(e.art==='kissen'){ f.armR.rotation.z=.1+fest*(1.5+Math.sin(t*9)*.25); f.armR.rotation.x=-.5*fest; }
      else f.armR.rotation.z=fest*(2.35+Math.sin(t*6.4+e.p)*.42); });
    kissen.rotation.z=Math.sin(t*9)*.25*fest;
    kissen.getWorldPosition(WP);
    fe.forEach((f,i)=>{ const q=t-.8-f.p*2; if(q<0||fest<.5){ setze(federn,i,0,-50,0,0,0,0); return; }
      const u2=(q*f.v+f.p)%1, y=WP.y-u2*(WP.y-TY-.04), g=.07*Math.min(1,(1-u2)*6,u2*12+.3);
      setze(federn,i,Math.min(-BW-.18,WP.x+f.dx*(.4+u2)+Math.sin(t*2+f.w)*.14),y,WP.z+f.dz*(.4+u2)+Math.cos(t*1.7+f.w)*.1,g*1.6,g*.55,g,0,0,Math.sin(t*3+f.w)); });
    federn.instanceMatrix.needsUpdate=true;
    kleidFunkeln.forEach((f,i)=>{ const w=t*.9+i*1.6, s=Math.max(0,Math.sin(t*4+i*1.9))*.45*fest; f.scale.set(s,s,1);
      f.position.set(AX+Math.cos(w)*.6,TY+.2+((i*.13+t*.07)%1)*.7,AZ+Math.sin(w)*.6); });

    /* Stadtmusikanten: Turm wackelt, Esel nickt, Hund wedelt, Katze schwenkt den Schwanz, Hahn kräht und schlägt mit den Flügeln */
    musik.rotation.z=Math.sin(t*2.1)*.035*fest; musik.rotation.x=Math.sin(t*1.7)*.02*fest; musik.position.y=TY+Math.abs(Math.sin(t*3.2))*.04*fest;
    eselKopf.rotation.z=Math.sin(t*2.6)*.12*fest;
    hundSchwanz.rotation.x=Math.sin(t*12)*.6*fest;
    katzSchwanz.rotation.x=Math.sin(t*2.4)*.35;
    hahnKopf.rotation.z=(.15+Math.sin(t*3.1)*.25)*fest;
    hahnFluegel.forEach((f,i)=>{ const s=Math.max(0,Math.sin(t*7))*.9*fest; f.rotation.x=(i?-1:1)*s; });

    /* Kuscheltiere, Schaukelpferd, Mobile, Ball */
    grosserTeddy.arme[1].rotation.z=fest*(1.9+Math.sin(t*4.5)*.35); grosserTeddy.arme[0].rotation.z=-.15*fest;
    grosserTeddy.g.rotation.z=Math.sin(t*1.5)*.03;
    kleinerTeddy.arme[1].rotation.z=fest*(1.2+Math.sin(t*5.2)*.4); kleinerTeddy.g.rotation.z=Math.sin(t*1.8+1)*.05;
    pferd.rotation.z=Math.sin(t*1.6)*.12;
    mobile.rotation.y=t*.25;
    spielball.rotation.x=Math.sin(t*1.1)*.25; spielball.position.x=6.9+Math.sin(t*1.1)*.105;

    /* Lichterkette glitzert, Wimpel flattern, Pilzlampe glimmt, Leuchtsterne an der Decke */
    for(let i=0;i<NL;i++){ const h=.55+.45*Math.max(0,Math.sin(t*2.3+i*1.7)); birnen.setColorAt(i,FARBE.set(KF[i%KF.length]).multiplyScalar(h)); }
    if(birnen.instanceColor) birnen.instanceColor.needsUpdate=true;
    wimpel.forEach((q,i)=>setze(wimpelM,i,q[0],q[1],q[2],.3,.36,.3,Math.PI+Math.sin(t*2.6+i*.8)*.25,0,Math.PI/2+Math.sin(t*1.9+i)*.08));
    wimpelM.instanceMatrix.needsUpdate=true;
    const ps=2.2+Math.sin(t*1.3)*.25; pilzSchein.scale.set(ps,ps,1); lampenLicht.intensity=.85+.08*Math.sin(t*1.3);
    kettenLicht.intensity=.55+.08*Math.sin(t*2.1);
    deckenSterne.material.color.setRGB(.85+.15*Math.sin(t*1.2),1,.65+.1*Math.sin(t*1.2));

    /* Fenster: Sterne funkeln, alle 7 Sekunden fliegt eine Sternschnuppe */
    fensterSterne.forEach(f=>{ const s=.15+Math.max(0,Math.sin(t*2.2+f.i*1.9))*.35; f.s.scale.set(s,s,1); });
    const sp=((t+3)%7)/1.1;
    if(sp<1){ const x=FX0-1.35+sp*2.7, y=FY0+1.5-sp*1.2, s=.45*Math.sin(sp*Math.PI); schnuppe.visible=true; schnuppe.position.set(x,y,WZ+.06); schnuppe.scale.set(s,s,1);
      schweif.forEach((w,i)=>{ const q=Math.max(0,sp-(i+1)*.06); w.visible=true; w.position.set(FX0-1.35+q*2.7,FY0+1.5-q*1.2,WZ+.05); const g=s*(.7-i*.18); w.scale.set(g,g,1); }); }
    else { schnuppe.visible=false; schweif.forEach(w=>{ w.visible=false; }); }

    /* Konfetti fällt */
    kd.forEach((f,i)=>{ const q=t-.8-f.ab;
      if(q<0){ setze(konfetti,i,0,-50,0,0,0,0); return; }
      const y=HH-.3-(q*f.v)%(HH-.33), g=Math.min(1,(y-.03)*3);
      setze(konfetti,i,f.x+Math.sin(t*1.7+f.p)*.2,y,f.z,.12*g,.08*g,.12*g,t*3+f.p,t*2+f.p,f.p); });
    konfetti.instanceMatrix.needsUpdate=true;
    himmelslicht.intensity=.8+.04*fest;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

