document.body.insertAdjacentHTML('beforeend',"<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"sym-geschenk\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-14 -2V16H14V-2M-17 -8H17V-2H-17ZM0 -8V16\"/><path d=\"M0 -8Q-14 -8 -11 -15Q-6 -20 0 -8Q6 -20 11 -15Q14 -8 0 -8\"/></g></symbol>\n<symbol id=\"sym-glocke\" viewBox=\"-20 -20 40 40\"><path d=\"M-16 10Q-10 6 -10 -3Q-10 -14 0 -14Q10 -14 10 -3Q10 6 16 10Z\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"14\" r=\"4\" fill=\"currentColor\"/><circle cx=\"0\" cy=\"-16\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/></symbol>\n<symbol id=\"sym-lebkuchen\" viewBox=\"-20 -20 40 40\"><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\"><path d=\"M-13 -1H13M0 -3V6M0 5L-9 15M0 5L9 15\" stroke-width=\"8\"/></g><circle cx=\"0\" cy=\"-10\" r=\"8.5\" fill=\"currentColor\"/><g fill=\"#fff\"><circle cx=\"-3\" cy=\"-12\" r=\"1.5\"/><circle cx=\"3\" cy=\"-12\" r=\"1.5\"/><circle cx=\"0\" cy=\"0\" r=\"1.7\"/><circle cx=\"0\" cy=\"5\" r=\"1.7\"/></g></symbol>\n<symbol id=\"sym-tanne\" viewBox=\"-20 -20 40 40\"><path d=\"M0 -19L10 -6H5L13 4H8L17 13H3V19H-3V13H-17L-8 4H-13L-5 -6H-10Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"sym-flocke\" viewBox=\"-20 -20 40 40\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M0 -17V17M-15 -8.5L15 8.5M-15 8.5L15 -8.5\"/><path d=\"M-5 -15L0 -11L5 -15M-5 15L0 11L5 15M-15 -2L-10 -5.5L-10.5 -11M15 -2L10 -5.5L10.5 -11M-15 2L-10 5.5L-10.5 11M15 2L10 5.5L10.5 11\" stroke-width=\"2.2\"/></g></symbol>\n</defs>\n</svg>");
const SZENARIEN={};
(function(){
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}"`:'';
const R=(x,y,w,h,f,s,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${st(s,k)}/>`;
const C=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const L=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`;
const G=(x,y,s,i)=>`<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
const U=(id,x,y,w,c)=>`<use href="#sym-${id}" x="${x}" y="${y}" width="${w}" height="${w}" color="${c}"/>`;
const N=n=>[...Array(n).keys()];
const GO='#f0b428',RO='#c8202c',HA='#f4c8a0',SI='#c8ccd4',DU='#3a2010',HO='#8a5a30',GR='#2f8a4a',BL='#2c6fc0',KR='#d8343c',BR='#5a3a1c',HE='#c8904c';
const sch=rx=>E(0,4,rx,8,'rgba(0,0,0,.3)');
const BUNT=[KR,GR,BL,GO,'#8a4ab0'];
const defs=(b1,b2,l)=>`<defs>
 <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
 <radialGradient id="licht"><stop offset="0" stop-color="${l}" stop-opacity=".55"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
</defs>`;
function boden(m){let d='';const g='<polygon points="0,470 1600,470 1600,780 0,780" fill="url(#boden)"/>';
if(m==1){for(let y=470,r=0;y<780;y+=44,r++){d+=`M0 ${y}H1600`;for(let x=(r%2)*55;x<1600;x+=110)d+=`M${x} ${y}v44`;}return g+L(d,'rgba(80,30,10,.3)',2);}
if(m==2){return g+N(90).map(k=>L(`M${(k*137)%1580} ${484+(k*71)%280}l${14+k%12} ${k%2?-5:6}`,k%3?'#e8c45a':'#b8862a',3)).join('');}
for(let x=-1600;x<=3200;x+=130)d+=`M${800+(x-800)*.35} 470L${x} 780`;if(m==3)for(const y of[500,545,605,680,765])d+=`M0 ${y}H1600`;return g+L(d,'rgba(0,0,0,.24)',3);}
const FEN=[[[470,120,170,150],[930,120,150,150]],[[740,110,150,140],[980,110,160,140]],[[60,120,110,150],[520,120,140,150],[1040,120,100,150],[1440,120,120,150]],[[320,110,100,110],[660,110,100,110],[1340,90,120,100]],[[170,120,130,150],[1320,110,130,150]]];
const fen=(n,rahmen)=>FEN[n].map(([x,y,w,h])=>`${R(x,y,w,h,'#223a6a')}${C(x+w*.72,y+h*.24,13,'#fff4c8')}${P(`M${x} ${y+h*.74}Q${x+w*.3} ${y+h*.52} ${x+w*.6} ${y+h*.74}T${x+w} ${y+h*.68}V${y+h}H${x}Z`,'#e8f2ff')}${U('tanne',x+8,y+h*.46,34,'#1f5a48')}${L(`M${x+w/2} ${y}V${y+h}M${x} ${y+h/2}H${x+w}`,rahmen,5)}${R(x,y,w,h,'none',rahmen,10)}${P(`M${x-10} ${y+h+4}Q${x+w*.3} ${y+h-14} ${x+w*.55} ${y+h}T${x+w+10} ${y+h+4}Z`,'#fff')}`).join('');
const girlande=(y)=>{let d=`M0 ${y}`,s='';for(let x=0;x<1600;x+=200)d+=`Q${x+100} ${y+46} ${x+200} ${y}`;s=L(d,'#1f5a34',9);return s;};
const kugeln=y=>N(32).map(k=>{const x=25+k*50,t=(x%200)/200,yy=y+92*t*(1-t)+9;return`<circle class="blink" style="animation-delay:${((k%5)*.23).toFixed(2)}s" cx="${x}" cy="${yy.toFixed(1)}" r="7" fill="${['#ffd23a','#ff5a4a','#6ae07a','#6ab8ff'][k%4]}"/>`;}).join('');
const zr=(r,f)=>`${N(8).map(k=>`<rect x="${-r*.2}" y="${-r*1.28}" width="${r*.4}" height="${r*.5}" fill="${f}" transform="rotate(${k*45})"/>`).join('')}${C(0,0,r,f,'#5a3a10',3)}${C(0,0,r*.34,'#5a3a10')}`;
const paket=(x,y,w,h,f,b)=>`${R(x,y,w,h,f,'rgba(0,0,0,.35)',2)}${R(x+w/2-4,y,8,h,b)}${R(x,y+h/2-4,w,8,b)}${L(`M${x+w/2} ${y}q-18 -18 -14 -2M${x+w/2} ${y}q18 -18 14 -2`,b,5)}`;
function wichtel(x,y,s,f,arm){
return G(x,y,s,`${sch(30)}${R(-15,-26,11,22,'#2a6a3a')}${R(4,-26,11,22,'#2a6a3a')}${P('M-18 -8H-4V2H-28Q-26 -8 -18 -8ZM18 -8H4V2H28Q26 -8 18 -8Z','#6a3a1c')}${P('M-24 -24L-16 -66H16L24 -24Z',f,'rgba(0,0,0,.3)',2)}${R(-20,-40,40,7,'#4a2a14')}${R(-5,-41,10,9,GO)}
 ${L(arm?'M-14 -60L-32 -84M14 -60L28 -40':'M-14 -60L-28 -40M14 -60L28 -40',f,9)}${C(arm?-34:-29,arm?-87:-38,6,HA)}${C(29,-38,6,HA)}${P('M-22 -86L-36 -96L-20 -74ZM22 -86L36 -96L20 -74Z',HA)}${C(0,-82,21,HA)}${C(-8,-84,3,'#222')}${C(8,-84,3,'#222')}${C(-13,-76,4,'#f09a90')}${C(13,-76,4,'#f09a90')}${L('M-7 -73Q0 -67 7 -73','#8a3a2a',2.5)}${P('M-24 -96Q-4 -132 34 -128Q14 -118 22 -96Z',f,'rgba(0,0,0,.3)',2)}${R(-25,-100,50,8,'#fff')}${C(35,-128,7,'#fff')}`);
}
const weihnachtsmann=()=>`${sch(52)}${P('M-34 -14H-8V2H-44Q-44 -14 -34 -14ZM34 -14H8V2H44Q44 -14 34 -14Z','#222')}${P('M-46 -12L-34 -104Q0 -122 34 -104L46 -12Z',RO,'#7a1018',3)}${R(-46,-22,92,12,'#fff')}${R(-8,-104,16,84,'#fff')}${R(-41,-54,82,13,'#222')}${R(-10,-58,20,21,'#222',GO,4)}
 ${L('M-30 -98L-52 -56',RO,18)}${C(-54,-50,10,'#2a6a3a')}<g class="winkt">${L('M30 -98L58 -118L66 -144',RO,17)}${C(68,-152,11,'#2a6a3a')}</g>${C(0,-134,27,HA)}${P('M-28 -132Q-44 -84 -14 -86Q0 -70 14 -86Q44 -84 28 -132Q14 -112 0 -120Q-14 -112 -28 -132Z','#fff','#c8d0d8',2)}${C(-9,-141,3.5,'#222')}${C(9,-141,3.5,'#222')}${C(0,-129,6,'#f09a88')}${C(-17,-130,5,'#f4a098')}${C(17,-130,5,'#f4a098')}${L('M-8 -114Q0 -108 8 -114','#a03a30',3)}${P('M-28 -152Q-14 -196 20 -188Q42 -180 46 -152Q32 -168 26 -152Z',RO,'#7a1018',2)}${R(-31,-159,62,12,'#fff')}${C(46,-150,9,'#fff')}`;
const renKopf=(x,y,nase)=>G(x,y,1,`${L('M-16 -40Q-40 -62 -34 -92M-30 -64L-50 -76M-34 -80L-20 -92M16 -40Q40 -62 34 -92M30 -64L50 -76M34 -80L20 -92','#d8b078',7)}${P('M-30 90L-22 0H22L30 90Z','#9a6a42')}${E(-34,-22,17,8,'#9a6a42')}${E(34,-22,17,8,'#9a6a42')}${P('M-28 -30Q0 -50 28 -30Q28 10 16 32Q0 44 -16 32Q-28 10 -28 -30Z','#a87648',BR,2)}${E(0,24,17,14,'#e0c49a')}${C(-12,-12,5,'#222')}${C(12,-12,5,'#222')}${C(-10,-14,1.6,'#fff')}${C(14,-14,1.6,'#fff')}${E(0,19,9,7,nase||'#3a2418')}${L('M-6 32Q0 37 6 32',BR,2)}${R(-28,56,56,9,RO)}${C(0,70,7,GO,'#8a6420',2)}`);
const ren=(x,y,s)=>G(x,y,s,`${L('M-26 8L-36 26L-46 36M-14 12L-18 30L-26 42M22 10L34 26L46 34M12 14L16 32L26 44','#8a5a36',11)}${[[-46,36],[-26,42],[46,34],[26,44]].map(([p,q])=>C(p,q,7,'#3a2414')).join('')}${E(0,0,42,25,'#a87648',BR,2)}${P('M-38 -14L-56 -24L-42 -2Z','#f4ecd8')}${L('M28 -10L48 -36','#a87648',21)}${E(56,-40,21,15,'#a87648',BR,2)}${E(70,-35,11,8,'#e0c8a4')}${C(79,-37,5,'#3a2414')}${C(58,-45,3.5,'#222')}${P('M42 -48L24 -62L46 -58Z','#8a5a36',BR,2)}${L('M48 -52Q36 -72 46 -84M42 -68L28 -72M56 -52Q58 -70 74 -78M60 -66L58 -82','#d8b078',5)}${L('M28 -20L46 -8',RO,5)}${C(40,-10,4,GO)}`);
const werkbank=()=>`${sch(90)}${L('M-72 -70V-2M72 -70V-2M-70 -26H70','#6a3a1c',11)}${R(-90,-84,180,18,HE,'#6a3a1c',3)}${R(-76,-108,40,24,'#8a969e','#444',2)}${L('M-80 -112H-32','#555',6)}${L('M-12 -90L24 -108','#8a5a2a',7)}${R(18,-122,16,28,'#778088','#333',2)}${P('M40 -86L84 -100L86 -86Z',SI,'#555',2)}${R(30,-94,14,10,KR)}${R(-30,-50,50,22,'#a86a32','#6a3a1c',2)}${C(-5,-39,4,GO)}`;
const spielregal=()=>`${R(-110,-90,220,180,'#7a4a24',DU,5)}${L('M-108 -4H108M-108 80H108',HE,10)}${C(-76,-36,20,'#b8804a')}${C(-92,-54,8,'#b8804a')}${C(-60,-54,8,'#b8804a')}${E(-76,-30,10,7,'#e8c8a0')}${C(-83,-42,2.5,'#222')}${C(-69,-42,2.5,'#222')}${C(-76,-33,3,'#222')}${E(-76,-14,22,12,'#b8804a')}${C(-6,-30,22,KR)}${L('M-28 -30Q-6 -16 16 -30','#fff',6)}${P('M40 -14H98L88 -38H78V-62H56V-38H46Z',BL,'#163a6a',2)}${R(60,-56,12,12,'#fff')}${C(52,-14,7,'#222')}${C(86,-14,7,'#222')}${P('M-96 72L-74 20L-52 72Z','#8a4ab0')}${L('M-86 48H-62',GO,6)}${C(-74,18,6,GO)}${R(-30,34,28,40,GO)}${C(-16,22,14,HA)}${P('M-32 16L-16 -2L0 16Z',GR)}${C(-21,22,2,'#222')}${C(-11,22,2,'#222')}${R(22,40,34,34,GR)}${R(58,52,30,22,KR)}${P('M20 40L39 22L58 40Z',GO)}`;
const eisenbahn=()=>`${sch(100)}${L('M-104 -3H104M-104 4H104','#8a6a4a',4)}${R(-96,-46,52,32,BL,'#163a6a',3)}${R(-90,-60,18,16,GO)}${C(-60,-54,9,KR)}${R(-34,-40,48,26,GR,'#154a24',3)}${C(-22,-48,8,HE)}${C(-6,-48,8,HE)}${R(24,-52,52,38,KR,'#7a1018',3)}${R(64,-82,34,68,'#a8202c','#5a1018',3)}${R(71,-74,20,20,'#bfe8f0')}${R(58,-90,46,10,GO)}${R(34,-76,14,26,'#333')}${C(40,-92,9,'#e8e8e8')}${C(30,-108,12,'#f4f4f4')}${L('M-44 -22H-34M14 -22H24','#444',5)}${[-84,-56,-22,2,38,62,88].map(x=>C(x,-12,11,'#e8c070',BR,3)+C(x,-12,3,BR)).join('')}`;
const farbtoepfe=()=>`${sch(70)}${[[-42,KR,0,52],[2,BL,6,66],[44,GO,0,46]].map(([x,f,o,h])=>`${R(x-21,-h+o,42,h-o-2,SI,'#555',2.5)}${E(x,-h+o,21,7,f,'#555',2)}${P(`M${x-18} ${-h+o+3}V${-h+o+24}Q${x-12} ${-h+o+32} ${x-8} ${-h+o+20}V${-h+o+6}Z`,f)}`).join('')}${L('M-40 -56L-62 -104M4 -64L22 -118','#a86a32',7)}${P('M-66 -108L-72 -128L-54 -116Z',GR)}${P('M20 -118L22 -140L34 -124Z',KR)}${E(28,2,22,5,GR)}`;
const schaukelpferd=()=>`${sch(76)}${L('M-84 -24Q0 22 84 -24','#8a4a1c',10)}${L('M-40 -52L-52 -10M-20 -52L-22 -4M30 -52L26 -4M48 -52L58 -10','#e8d0a8',11)}${E(2,-66,52,24,'#f0dcb8','#8a6a3a',3)}${P('M26 -76L46 -130Q60 -140 66 -126L90 -104Q86 -90 72 -96L58 -104L52 -66Z','#f0dcb8','#8a6a3a',3)}${P('M48 -132L48 -150L60 -134Z','#f0dcb8','#8a6a3a',2)}${L('M44 -126Q30 -108 28 -80','#6a3a1c',10)}${L('M-48 -70Q-82 -74 -76 -36','#6a3a1c',11)}${C(64,-118,4,'#222')}${P('M-22 -90H22L16 -64H-16Z',KR)}${L('M-16 -66V-56M16 -66V-56M72 -98L20 -84',GR,5)}${C(-8,-60,5,'#c8a878')}${C(14,-56,4,'#c8a878')}`;
const bauplan=()=>`${R(-80,-65,160,130,'#2a5a9a',HE,7)}${L('M-60 40H20V-6L-20 -36L-60 -6ZM-34 40V12H-8V40M34 40V-30H62V40M34 -4H62','#dff0ff',3)}${L('M-60 52H20M-60 46V56M20 46V56M-68 -48H0','#9ac8f0',2)}${C(48,-44,12,'none','#dff0ff',3)}${C(-72,-57,5,KR)}${C(72,-57,5,KR)}`;
const nussknacker=()=>`${sch(36)}${R(-28,-10,56,10,GR,'#154a24',2)}${R(-18,-48,14,38,'#fff','#555',2)}${R(4,-48,14,38,'#fff','#555',2)}${R(-20,-24,18,14,'#222')}${R(2,-24,18,14,'#222')}${R(-25,-100,50,54,RO,'#7a1018',3)}${R(-25,-56,50,9,'#222')}${[-90,-76,-64].map(y=>C(0,y,4,GO)).join('')}${R(-38,-98,13,44,BL)}${R(25,-98,13,44,BL)}${C(-31,-52,7,HA)}${C(31,-52,7,HA)}${R(-22,-142,44,42,HA,'#8a5a3a',2)}${C(-9,-128,3.5,'#222')}${C(9,-128,3.5,'#222')}${L('M-16 -138H-4M4 -138H16','#222',3)}${R(-15,-114,30,12,'#7a1018')}${R(-13,-114,26,5,'#fff')}${P('M-18 -116Q0 -126 18 -116L0 -118Z','#222')}${R(-14,-102,28,12,'#fff')}${R(-24,-184,48,42,'#222')}${R(-27,-148,54,8,GO)}${C(0,-166,8,GO)}`;
const bausteine=()=>`${sch(66)}${R(-52,-104,32,32,BL,'#163a6a',2)}${R(-16,-90,30,30,GO,'#8a6420',2)}${P('M18 -62L36 -100L54 -62Z',GR,'#154a24',2)}${C(-36,-88,8,'#fff')}${R(-8,-80,13,12,KR)}${R(-60,-64,120,64,HE,'#6a3a1c',4)}${L('M-58 -44H58M-58 -22H58','#a86a32',3)}${R(-22,-48,44,34,'#f4e2b0','#6a3a1c',2)}${R(-16,-34,14,14,KR)}${R(2,-34,14,14,BL)}${R(-7,-46,14,12,GR)}`;
const backofen=()=>`${sch(96)}${R(54,-262,30,90,'#5a4038')}${P('M-90 0V-140Q-90 -216 0 -216Q90 -216 90 -140V0Z','#b8563c','#5a2418',4)}${L('M-90 -40H90M-90 -80H-60M60 -80H90M-90 -122H-66M66 -122H90M-60 -178H60M0 -214V-180M-45 -40V-6M45 -40V-6','#e8b8a0',2)}${P('M-58 -46V-122Q-58 -164 0 -164Q58 -164 58 -122V-46Z','#2a120c','#333',6)}${C(0,-90,50,'url(#licht)')}${[-28,0,28].map(x=>G(x,-50,.5,'<g class="flamme">'+P('M0 -58Q24 -24 12 -4H-12Q-24 -24 0 -58Z','#ff8a1a')+P('M0 -36Q12 -16 6 -6H-6Q-12 -16 0 -36Z','#ffe05a')+'</g>')).join('')}${L('M-44 -100H44','#999',3)}${[-26,0,26].map(x=>E(x,-108,12,7,'#c8883a')).join('')}${R(-96,-48,192,10,'#8a8f98','#333',2)}`;
const teigtisch=()=>`${sch(90)}${L('M-70 -64L-78 -2M70 -64L78 -2',HO,11)}${R(-92,-76,184,16,'#e8c890',HO,3)}${E(-30,-80,44,10,'#f6e0ac','#c8a060',2)}${E(-52,-88,18,12,'#f6e0ac','#c8a060',2)}<g transform="rotate(-8 34 -90)">${R(6,-100,58,20,HE,'#6a3a1c',2)}${L('M-8 -90H4M66 -90H78','#6a3a1c',8)}</g>${U('tanne',-34,-96,22,'#c8a060')}${C(74,-84,8,'#fff','#bbb',2)}${E(0,-61,60,5,'rgba(255,255,255,.8)')}`;
const mehlsack=()=>`${sch(60)}${P('M-48 0Q-62 -60 -30 -92L-38 -118Q-14 -104 0 -116Q18 -102 38 -118L30 -92Q62 -60 48 0Z','#f0e4c8','#a89060',3)}${L('M-30 -92Q0 -82 30 -92',HO,6)}${C(0,-44,26,'#fff','#c8a060',3)}${L('M0 -26V-64M0 -36L-11 -46M0 -36L11 -46M0 -48L-10 -58M0 -48L10 -58','#b8862a',4)}${E(52,0,24,8,'#fff')}${L('M44 -6L70 -44','#8a969e',7)}${E(42,-5,15,9,SI,'#667',2)}`;
const lk=(x,y,s)=>G(x,y,s,U('lebkuchen',-20,-20,40,'#a8642c'));
const blech=()=>`${sch(70)}${L('M-52 -56L44 0M52 -56L-44 0','#6a7280',7)}${P('M-70 -112H70L86 -54H-86Z','#5a606a','#2a2e34',4)}${lk(-46,-94,.9)}${lk(2,-96,.9)}${lk(48,-94,.9)}${U('tanne',-64,-82,30,'#e8b45a')}${C(-6,-67,12,'#e8b45a','#a8742a',2)}${C(-6,-67,4,KR)}${P('M22 -72Q32 -86 40 -72Q48 -86 58 -72L40 -58Z','#e8b45a')}${R(70,-70,24,18,KR)}`;
const gewuerze=()=>`${R(-110,-80,220,160,HO,'#4a2a10',5)}${L('M-108 -2H108M-108 72H108','#e8c890',9)}${[0,1].map(r=>[0,1,2,3].map(k=>{const x=-98+k*52,y=-62+r*74,f=['#a8481c','#e8a820','#5a3418','#d8c090','#b82a1c','#6a8a3a','#c87a30','#3a2a20'][r*4+k];return R(x,y+10,40,46,'#dff0f4','#667',2)+R(x+3,y+24,34,29,f)+R(x+5,y,30,11,RO)+R(x+9,y+30,22,13,'#fff');}).join('')).join('')}${L('M-84 80V96','#6a3a1c',3)}${[0,1,2].map(k=>L(`M${-92+k*7} 92l8 18`,'#a8642c',5)).join('')}`;
const rezept=()=>`${R(-70,-70,140,140,'#2a4a3a',HE,7)}${P('M-48 -24Q-62 -52 -34 -50Q-30 -68 -14 -52Q8 -54 -6 -24Z','#fff')}${L('M12 -46H54M12 -30H48M-52 0H52M-52 18H28M-52 36H44M-52 54H10','#e8f4ec',3)}${C(44,48,9,'none',GO,3)}`;
const lebkuchenhaus=()=>`${sch(80)}${R(-74,-22,148,10,'#e8e0d0','#999',2)}${L('M-56 -12V0M56 -12V0',HO,9)}${R(-52,-92,104,70,'#a8642c','#5a3010',3)}${P('M-72 -86L0 -156L72 -86Z','#8a4a1c','#5a3010',3)}${L('M-70 -86L0 -154L70 -86','#fff',10)}${L('M-62 -82q10 14 20 0t20 0t20 0t20 0t20 0t20 0','#fff',5)}${P('M-14 -22V-52Q0 -70 14 -52V-22Z','#6a3010','#fff',3)}${[-34,34].map(x=>R(x-12,-68,24,22,'#ffe080','#fff',3)+L(`M${x} -68v22M${x-12} -57h24`,'#fff',2)).join('')}${[[-30,-98,0],[0,-124,1],[30,-98,2],[0,-96,3]].map(([x,y,k])=>C(x,y,7,BUNT[k],'#fff',2)).join('')}${R(36,-152,18,30,'#a8642c','#5a3010',2)}${R(32,-160,26,10,'#fff')}`;
const dampf=(x,y)=>[0,1,2].map(k=>`<circle class="treibt" style="animation-delay:${k*3}s" cx="${x+k*14-14}" cy="${y}" r="${9+k*2}" fill="#fff" opacity=".7"/>`).join('');
const kessel=()=>`${sch(60)}${L('M-36 -4L-26 -30M36 -4L26 -30','#333',9)}${P('M-30 -22L-16 -2L0 -22L16 -2L30 -22Z','#ff8a1a')}${P('M-54 -92Q-62 -22 0 -22Q62 -22 54 -92Z','#b8642c','#5a2a10',4)}${E(0,-92,56,14,'#d88a48','#5a2a10',4)}${E(0,-92,44,9,'#5a2c14')}${L('M-54 -80Q-80 -70 -50 -54M54 -80Q80 -70 50 -54','#5a2a10',6)}${L('M10 -94L42 -146',HE,8)}${C(-14,-94,6,'#fff')}${C(0,-91,5,'#fff')}${L('M-36 -70Q-40 -48 -24 -38','#f0b880',5)}${dampf(-4,-110)}`;
const brief=(x,y,w,f)=>`${R(x,y,w,w*.65,f||'#fff','#8a8a9a',1.5)}${L(`M${x} ${y}l${w/2} ${w*.36}l${w/2} ${-w*.36}`,'#8a8a9a',1.5)}`;
const sortier=()=>`${R(-120,-90,240,180,HO,DU,5)}${[0,1,2].map(r=>[0,1,2,3].map(c=>{const x=-112+c*57,y=-82+r*57;return R(x,y,52,51,'#4a2c18')+R(x+14,y+43,24,8,'#f0d880')+((r+c)%3?brief(x+6,y+18,38,(r*c)%2?'#fff':'#f8e8c0'):'')+((r+c)%2?brief(x+10,y+8,30,'#f4b8b8'):'');}).join('')).join('')}`;
const stempel=()=>`${sch(78)}${L('M-64 -64V-2M64 -64V-2M-62 -24H62','#4a3018',9)}${R(-80,-78,160,16,'#a86a32','#4a3018',3)}${R(-66,-90,48,12,'#2a2a34')}${R(-62,-94,40,6,'#7a1a2a')}${[[4,KR],[32,BL]].map(([x,f])=>`${R(x-12,-92,24,14,'#333')}${R(x-5,-112,10,20,HE)}${C(x,-120,11,f,'#333',2)}`).join('')}${brief(46,-92,30)}${C(61,-84,5,KR)}`;
const briefsack=()=>`${sch(64)}${brief(-34,-124,34)}<g transform="rotate(18 22 -108)">${brief(4,-122,38,'#f8e8c0')}</g><g transform="rotate(-14 -4 -118)">${brief(-18,-136,32,'#cfe8ff')}</g>${P('M-52 0Q-66 -56 -38 -98Q0 -80 38 -98Q66 -56 52 0Z','#c8343c','#6a1018',3)}${L('M-38 -96Q0 -76 38 -96','#f0d880',7)}${C(0,-42,23,'#fff')}${brief(-16,-52,32)}${brief(46,-22,32)}`;
const paketwaage=()=>`${sch(66)}${R(-60,-26,120,26,'#3a5a8a','#1a2a4a',3)}${R(-9,-56,18,30,'#8a969e','#444',2)}${R(-62,-66,124,10,SI,'#556',2)}${paket(-52,-108,62,42,'#c8a060',RO)}${L('M44 -26V-136','#667',8)}${C(44,-154,30,'#fff','#1a2a4a',5)}${L('M24 -160l6 4M44 -178v7M64 -160l-6 4M30 -172l4 5M58 -172l-4 5','#333',2.5)}${L('M44 -154L58 -168',KR,4)}${C(44,-154,4,'#222')}`;
const briefkasten=()=>`${sch(44)}${R(-10,-60,20,60,'#4a4a54')}${R(-26,-8,52,8,'#333')}${P('M-42 -52V-150Q-42 -184 0 -184Q42 -184 42 -150V-52Z','#d8242c','#7a0c14',4)}${R(-28,-142,56,10,'#2a0608')}${brief(-10,-154,26)}${R(-26,-112,52,44,GO,'#7a5a10',2)}${brief(-18,-104,36)}${P('M-46 -164Q-24 -196 0 -188Q28 -196 46 -164Q20 -178 0 -170Q-20 -180 -46 -164Z','#fff')}`;
const weltkarte=()=>`${R(-100,-70,200,140,'#8ac8ea',HO,7)}${P('M-86 -40Q-60 -62 -34 -46Q-30 -24 -52 -14Q-44 -4 -52 4Q-70 -6 -86 -40ZM-52 10Q-28 6 -32 28L-48 56Q-60 32 -52 10ZM-8 -44Q14 -60 24 -42L8 -28ZM-6 -20Q28 -26 28 -2L10 38Q-6 20 -6 -20ZM28 -44Q64 -62 88 -34Q80 -6 60 -8L50 12L42 -14L26 -24ZM56 28Q82 18 86 40Q66 52 56 28Z','#6aaa58','#3a7a3a',1.5)}${P('M-96 -66H96L80 -58Q0 -46 -80 -58Z','#fff')}${L('M0 -56Q-34 -50 -58 -30M0 -56Q36 -40 56 -26M0 -56Q10 -20 8 4',RO,2)}${[[-58,-30],[56,-26],[8,4],[0,-56]].map(([x,y])=>C(x,y,5,KR,'#fff',2)).join('')}`;
const postkarren=()=>`${sch(84)}${L('M-70 -40L-96 -104H-112','#2f6a4a',9)}${paket(-56,-104,48,42,'#c8a060',GR)}${paket(-4,-92,40,30,'#e0c080',BL)}${paket(34,-110,38,48,KR,'#f0d880')}${paket(-30,-132,42,28,'#8a4ab0','#fff')}${P('M-78 -64H84L74 -22H-66Z','#3a8a5a','#1a4a2a',4)}${L('M-60 -43H66','#f0d880',5)}${[-44,50].map(x=>C(x,-18,18,'#4a4a54','#222',4)+C(x,-18,5,SI)).join('')}`;
const schreibpult=()=>`${sch(60)}${L('M-36 -80L-44 -2M36 -80L44 -2M-40 -30H40','#5a3418',9)}${P('M-62 -86L56 -118L62 -96L-56 -66Z','#a86a32','#4a2a10',3)}${P('M-40 -94L22 -112L30 -94L-32 -76Z','#fff','#999',1.5)}${L('M-28 -92L14 -104M-24 -86L10 -96','#667',2)}${R(36,-130,18,18,'#2a3a7a','#111',2)}${L('M44 -130Q52 -154 70 -164','#e8e8f0',5)}`;
const halme=(x,y,w,n)=>N(n).map(k=>L(`M${x+(k*w/n)} ${y}l${(k%3-1)*14} ${-10-(k*7)%16}`,k%2?'#f4d860':'#d8a830',3.5)).join('');
const krippe=()=>`${sch(90)}${L('M-70 -2L-40 -60M-40 -2L-70 -60M40 -2L70 -60M70 -2L40 -60','#6a4220',9)}${P('M-84 -66Q-60 -122 -20 -104Q10 -132 40 -108Q76 -116 84 -66Z','#e8bc40')}${halme(-76,-72,152,22)}${[-84,-60,-36,-12,12,36,60,84].map(x=>L(`M${x} -92L${x*.74} -46`,HO,7)).join('')}${L('M-88 -92H88M-66 -46H66','#6a4220',10)}`;
const ballen=(x,y,w,h)=>`${R(x,y,w,h,'#e8bc40','#a87a20',3)}${L(`M${x+w*.25} ${y}v${h}M${x+w*.75} ${y}v${h}`,'#8a4a20',5)}${L(`M${x+8} ${y+h*.3}h${w*.14}M${x+w*.4} ${y+h*.6}h${w*.2}M${x+w*.8} ${y+h*.4}h${w*.12}M${x+w*.4} ${y+h*.25}h${w*.14}`,'#f8e080',3)}`;
const heuballen=()=>`${sch(84)}${ballen(-80,-52,80,52)}${ballen(2,-52,80,52)}${ballen(-38,-106,82,52)}${halme(-34,-106,74,10)}`;
const trog=()=>`${sch(84)}${L('M-58 -22V-2M58 -22V-2','#4a2c14',13)}${P('M-86 -66H86L68 -18H-68Z',HO,DU,4)}${E(0,-66,84,12,'#7ac8f0',DU,5)}${L('M-46 -66h24M14 -63h30','#fff',3)}${L('M-78 -48H78M-72 -32H72','#5a6a74',4)}${R(60,-122,12,56,'#6a7280')}${L('M66 -118H36V-106','#6a7280',9)}${L('M36 -96v22','#7ac8f0',5)}`;
const schelle=(x,y,r)=>`${C(x,y,r,'#f4c030','#8a6010',2.5)}${L(`M${x-r*.6} ${y+r*.2}H${x+r*.6}`,'#6a4a08',2.5)}${C(x,y+r*.55,2,'#6a4a08')}`;
const geschirr=()=>`${sch(70)}${L('M-62 -4V-168M62 -4V-168M-76 -2H-48M48 -2H76M-70 -160H70','#6a4220',11)}${L('M-44 -156Q-58 -20 6 -90Q40 -128 44 -156','#b8202c',15)}${L('M30 -156Q74 -100 34 -48Q18 -30 8 -52','#6a3a1c',6)}${[[-45,-125],[-41,-95],[-29,-73],[-11,-70],[7,-90],[25,-113],[38,-136]].map(([x,y])=>schelle(x,y,10)).join('')}`;
const moehre=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${P('M-10 0Q0 -8 10 0L0 48Z','#f07a1c','#a84a08',2)}${L('M0 -3L-9 -22M0 -3V-26M0 -3L9 -22','#3a9a3a',4.5)}${L('M-5 10h6M0 22h5','#a84a08',2)}</g>`;
const moehren=()=>`${sch(64)}${moehre(-34,-80,-20)}${moehre(-8,-90,-4)}${moehre(18,-84,12)}${moehre(40,-78,28)}${R(-58,-56,116,56,'#b8864a',BR,4)}${L('M-56 -37H56M-56 -18H56','#7a5228',4)}${R(-60,-60,14,60,HO)}${R(46,-60,14,60,HO)}<g transform="rotate(100 74 -10)">${moehre(74,-26,0)}</g>`;
const stalltafel=()=>`${R(-70,-60,140,120,'#2c3a34','#a8743c',8)}${[0,1,2].map(k=>G(-46,-34+k*34,.7,U('glocke',-18,-18,36,[GO,'#ff8a7a','#8ad0ff'][k]))+L(`M-26 ${-34+k*34}H${30-k*8}M44 ${-34+k*34}l5 6l10 -12`,'#fff',3.5)).join('')}${L('M-30 -62Q0 -90 30 -62','#6a4220',4)}${C(0,-76,4,'#888')}`;
const strohlager=()=>`${sch(100)}${P('M-104 0Q-96 -34 -60 -34Q-40 -62 -4 -46Q28 -66 56 -40Q96 -40 104 0Z','#e8bc40','#a87a20',3)}${halme(-94,-8,180,26)}${halme(-70,-28,130,16)}${P('M-44 -38Q-10 -58 36 -40L28 -22Q-8 -32 -40 -20Z',BL,'#163a6a',3)}${L('M-30 -36Q-4 -46 24 -36','#fff',4)}`;
const pflegekiste=()=>`${sch(60)}${L('M-44 -54V-104H44V-54',HO,9)}<g transform="rotate(-14 -22 -66)">${E(-22,-70,22,12,HE,BR,2)}${L('M-36 -60v10M-28 -58v11M-20 -58v11M-12 -60v10','#3a2a20',4)}</g>${R(8,-92,22,38,'#2c9ac0','#165a70',2)}${R(13,-102,12,10,'#fff')}${R(32,-76,18,26,'#f4a0b0')}${R(-54,-56,108,56,'#2f7a5a','#154a30',4)}${C(0,-28,19,'#f4ecd8')}${L('M-9 -20Q0 -42 9 -20M-9 -30h18',HO,4)}`;
const schlitten=()=>`${sch(140)}${L('M-130 -6H96Q142 -8 140 -46Q136 -70 116 -56',GO,10)}${L('M-80 -8V-40M60 -8V-40','#c89020',9)}${P('M-124 -126Q-100 -140 -92 -108Q-76 -78 -20 -82H40Q60 -118 100 -124Q128 -104 108 -66Q94 -34 54 -32H-78Q-124 -40 -124 -126Z',RO,'#6a0c14',4)}${L('M-112 -106Q-96 -54 -42 -54H50Q92 -56 106 -100',GO,6)}${R(-76,-106,66,26,'#2a6a3a','#154a24',3)}${C(-96,-94,5,GO)}${U('flocke',-18,-78,36,'#fff')}${L('M106 -108Q150 -130 130 -152','#6a3a1c',6)}${schelle(130,-152,9)}`;
const sack=()=>`${sch(70)}${paket(-40,-146,36,34,BL,'#f0d880')}${paket(6,-136,34,30,GR,'#fff')}${C(42,-118,13,GO)}${P('M-56 0Q-80 -64 -42 -116Q0 -94 42 -116Q80 -64 56 0Z',HO,'#4a2a10',4)}${L('M-42 -114Q0 -92 42 -114',GO,8)}${L('M18 -102q22 14 14 34M18 -102q4 22 -6 34',GO,5)}${R(-34,-54,32,28,'#a87444','#d8b080',2)}`;
const globus=()=>`${sch(56)}${L('M-40 -2L0 -36L40 -2M0 -36V-2','#6a3a1c',9)}${L('M-52 -118A56 56 0 0 0 46 -66','#d8a030',7)}${C(-4,-104,48,'#4aa0d8','#1f5a80',3)}${P('M-40 -122Q-24 -144 -6 -134Q4 -120 -14 -114Q-8 -100 -22 -90Q-38 -104 -40 -122ZM8 -108Q30 -124 40 -104Q36 -78 18 -72Q6 -86 8 -108Z','#6aaa58')}${P('M-34 -137Q-4 -164 28 -137Q10 -144 -4 -138Q-18 -146 -34 -137Z','#fff')}${L('M-4 -150Q24 -140 30 -108T20 -86',RO,3)}${C(20,-86,5,RO,'#fff',2)}`;
const stapel=()=>`${sch(84)}${paket(-82,-62,86,62,KR,'#f8e080')}${paket(10,-48,70,48,BL,'#fff')}${paket(-66,-108,60,46,GR,'#ff8a7a')}${paket(14,-88,50,40,GO,'#8a4ab0')}${paket(-44,-142,40,34,'#8a4ab0','#fff')}`;
const werkzeugwagen=()=>`${sch(70)}${R(-60,-96,120,74,RO,'#6a0c14',4)}${[-86,-62,-38].map(y=>R(-50,y,100,17,'#e04048','#6a0c14',2)+R(-16,y+6,32,5,SI)).join('')}${L('M-30 -98L-48 -134','#9aa4b0',9)}${C(-51,-140,12,'none','#9aa4b0',7)}${L('M4 -98V-130',HE,8)}${R(-12,-144,34,16,'#667',"#333",2)}${L('M36 -98V-118','#9aa4b0',5)}${R(30,-140,12,24,GO)}${L('M60 -86H78V-70','#667',6)}${[-40,40].map(x=>C(x,-12,12,'#333','#999',3)).join('')}`;
const flugplan=()=>`${R(-95,-72,190,144,'#14254a','#d8a030',7)}${L('M-70 40Q-50 -40 -10 -10T40 -30T70 -46','#ffe080',3)}${L('M70 -46Q80 10 30 30T-70 40','#8ad0ff',3)}${[[-70,40],[-10,-10],[40,-30],[70,-46],[30,30]].map(([x,y],k)=>R(x-9,y-5,18,14,'#fff4d0')+P(`M${x-13} ${y-5}L${x} ${y-18}L${x+13} ${y-5}Z`,BUNT[k])).join('')}${U('flocke',-78,-62,26,'#fff')}${L('M-30 52H60M-30 62H30','#8ad0ff',2.5)}`;
const laternen=()=>`${sch(44)}${L('M0 -4V-188M-34 -2H34M-44 -168H44','#3a3a44',9)}${[[-44,-150],[44,-150],[0,-214]].map(([x,y])=>`<g pointer-events="none">${C(x,y+4,42,'url(#licht)')}</g>${L(`M${x} ${y-18}v-8`,'#3a3a44',4)}${R(x-15,y-14,30,38,'#ffe080','#3a3a44',4)}${P(`M${x-21} ${y-14}L${x} ${y-30}L${x+21} ${y-14}Z`,RO)}${G(x,y+16,.35,'<g class="flamme">'+P('M0 -58Q22 -22 10 -4H-10Q-22 -22 0 -58Z','#ff8a1a')+'</g>')}`).join('')}`;
const kompasstisch=()=>`${sch(66)}${L('M-40 -62L-52 -2M40 -62L52 -2M0 -60V-2','#4a2c18',9)}${E(0,-66,74,24,HO,DU,4)}${E(0,-76,52,19,GO,'#8a6010',3)}${E(0,-78,42,14,'#fff8e0')}${P('M0 -91L7 -78H-7Z','#d8242c')}${P('M0 -65L7 -78H-7Z','#2a3a5a')}${C(0,-78,3,GO)}${L('M-37 -78h8M29 -78h8','#333',3)}${L('M44 -88L64 -100',SI,5)}`;
const sPl=(n,y)=>{let d='';const x0=500-(n-1)*11;for(let k=0;k<n;k++)d+=C(x0+k*22,y,8,'#2a1a08','#f0c04a',2);return`<g class="tb pl">${R(500-n*11-12,y-18,n*22+24,36,'#2a1a08','#f0c04a',2)}${d}</g>`;};
const TSTIL=`<style>.tuer .tb{transition:transform 1.8s ease-in-out,opacity 1.2s}.tuer.offen .pl{opacity:0}.tuer.offen .li{transform:translateX(-170px)}.tuer.offen .re{transform:translateX(170px)}.tuer.offen .wrad{transform:rotate(220deg)}.tuer .wrad{transform-origin:0 0}.tuer.offen .fl{transform:scaleX(.12)}.tuer.offen .whoch{transform:translateY(-285px)}</style>`;
const clip=(id,d)=>`<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>`;
const nacht=(x,y,w,h)=>`${R(x,y,w,h,'#1c2c5c')}${P(`M${x} ${y+h*.74}Q${x+w*.3} ${y+h*.6} ${x+w*.6} ${y+h*.76}T${x+w} ${y+h*.7}V${y+h}H${x}Z`,'#e4eefc')}${N(18).map(k=>C(x+8+(k*53)%(w-16),y+10+(k*37)%(h*.6),2+k%2,'#fff')).join('')}${U('tanne',x+14,y+h*.52,50,'#1f5a48')}${U('tanne',x+w-62,y+h*.56,44,'#1f5a48')}`;
function tuerRund(n){
const k='M375 330a125 125 0 1 0 250 0a125 125 0 1 0 -250 0Z';
const fl=(c,x)=>`<g class="tb ${c}">${R(x,200,125,265,'#b8743c','#5a3010',4)}${L([1,2,3].map(i=>`M${x+i*31} 205V460`).join(''),'#8a5228',3)}${L(`M${x} 260h125M${x} 400h125`,'#5a6470',9)}</g>`;
return`${clip('wclipR',k)}${C(500,330,142,'#7a4a24',DU,5)}<g clip-path="url(#wclipR)">${R(370,200,260,260,'#4a2a18')}${C(500,330,125,'url(#licht)')}${paket(430,390,50,50,GR,'#fff')}${paket(500,400,60,44,KR,'#f8e080')}${fl('li',375)}${fl('re',500)}</g>${C(500,330,128,'none','#d8a030',7)}
   ${[[388,218,30],[622,226,22],[630,432,28],[374,440,20]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y})"><g class="tb wrad">${zr(r,i%2?'#9aa4b0':'#e0a830')}</g></g>`).join('')}${sPl(n,330)}`;
}
function tuerKuchen(n){
const b='M415 470V250Q415 180 500 180Q585 180 585 250V470Z';
return`${P('M390 470V245Q390 150 500 150Q610 150 610 245V470Z','#e8b86a','#8a5a20',5)}${P(b,'#3a1c10')}${C(500,330,110,'url(#licht)')}${L('M430 470L476 400H524L570 470','#a86a3a',4)}
   <g class="tb fl" style="transform-origin:415px 330px">${P(b,'#a05a24','#5a2c0c',4)}${L('M431 458V252Q431 196 500 196Q569 196 569 252V458Z','#fff',5)}${L('M440 400q15 18 30 0t30 0t30 0t30 0','#fff',5)}${U('lebkuchen',470,215,60,'#f4d8a8')}${[[450,285,0],[550,285,1],[450,430,2],[500,438,3],[550,430,4]].map(([x,y,k])=>C(x,y,10,BUNT[k],'#fff',2.5)).join('')}${C(560,365,8,GO)}</g>
   ${[388,612].map(x=>L(`M${x} 466V250q0 -26 ${x<500?22:-22} -22q14 2 12 16`,'#fff',16)+`<path d="M${x} 466V250" stroke="#d8242c" stroke-width="16" stroke-dasharray="18 22" fill="none"/>`).join('')}${[[420,190],[452,162],[500,152],[548,162],[580,190]].map(([x,y],k)=>C(x,y,13,BUNT[k],'#fff',3)).join('')}${sPl(n,330)}`;
}
function tuerRutsche(n){
return`${R(382,155,236,315,'#2a5a9a','#122c50',6)}${clip('wclipP','M406 190H594V470H406Z')}<g clip-path="url(#wclipP)">${R(406,190,188,280,'#14203c')}${C(500,320,110,'url(#licht)')}${L('M420 200Q590 240 520 300Q420 350 500 390Q580 420 560 480',SI,48)}${L('M420 200Q590 240 520 300Q420 350 500 390Q580 420 560 480','#8a96a8',24)}${paket(430,206,34,30,'#c8a060',KR)}${paket(498,276,34,30,GR,'#fff')}${paket(520,404,38,34,KR,'#f8e080')}
   <g class="tb whoch">${R(406,190,188,280,'#e8c070','#8a5a20',4)}${L(N(8).map(k=>`M406 ${222+k*32}H594`).join(''),'#b88a40',4)}${brief(466,226,68)}${R(464,420,72,14,'#8a5a20')}</g></g>${R(370,150,260,34,RO,'#6a0c14',4)}${U('geschenk',484,151,32,'#fff')}${[394,606].map(x=>N(6).map(k=>C(x,205+k*48,6,k%2?'#fff':GO)).join('')).join('')}${sPl(n,360)}`;
}
function tuerStall(n){
const fl=(x,o)=>`<g class="tb fl" style="transform-origin:${o}px 330px">${R(x,200,150,270,'#9a5a2c','#3a1c08',5)}${L([1,2,3,4].map(i=>`M${x+i*30} 204V466`).join(''),'#7a4218',3)}${L(`M${x+8} 214H${x+142}V330H${x+8}ZM${x+8} 214L${x+142} 330M${x+142} 214L${x+8} 330M${x+8} 346H${x+142}V458H${x+8}ZM${x+8} 346L${x+142} 458M${x+142} 346L${x+8} 458`,'#d8a860',9)}</g>`;
return`${R(328,180,344,290,'#4a2a14','#2a1408',5)}${nacht(350,200,300,270)}${L('M450 470Q500 420 495 394M560 470Q530 420 510 394','#b8c8e0',4)}${fl(350,350)}${fl(500,650)}${R(318,174,364,26,'#6a3a18','#2a1408',4)}${P('M318 174Q360 150 420 168T540 164T682 174Z','#fff')}${U('glocke',476,126,48,'#f0c04a')}${sPl(n,338)}`;
}
function tuerHalle(n){
const b='M345 470V270Q345 150 500 150Q655 150 655 270V470Z';
const fl=(c,x)=>`<g class="tb ${c}">${R(x,140,155,330,'#2f6a5a','#12342c',5)}${L(`M${x+14} 190H${x+141}M${x+14} 440H${x+141}`,'#d8a030',8)}${N(5).map(k=>C(x+22+k*28,215,4,'#f0c04a')+C(x+22+k*28,416,4,'#f0c04a')).join('')}${U('flocke',x+46,236,62,'#bfe8e0')}</g>`;
return`${P('M320 470V265Q320 124 500 124Q680 124 680 265V470Z','#8a8ca8','#3a3c58',6)}${clip('wclipH',b)}<g clip-path="url(#wclipH)">${nacht(345,150,310,320)}${L('M350 250Q420 190 500 240T650 200','rgba(110,255,180,.5)',26)}${C(575,230,26,'#fff4c8')}${P('M390 470L480 390H520L610 470Z','#c8d8f4')}${fl('li',345)}${fl('re',500)}</g>${L(b,'#d8a030',8)}${sPl(n,340)}`;
}
function tuer(n,bereit,def){
const dx=((def&&def.tuerX)||500)-500,art=(def&&def.tuerArt)||'rund';
const arten={rund:[tuerRund,'Rundtor mit Zahnrädern und Zahlenschloss'],kuchen:[tuerKuchen,'Lebkuchentür mit Zahlenschloss'],rutsche:[tuerRutsche,'Tür der Paketrutsche mit Zahlenschloss'],stall:[tuerStall,'Stalltor mit Zahlenschloss'],halle:[tuerHalle,'Hallentor mit Zahlenschloss']};
const a=arten[art]||arten.rund;
return`${TSTIL}<g transform="translate(${dx} 0)"><g class="tuer${bereit?' bereit':''}" role="button" tabindex="0" aria-label="${a[1]}">${a[0](n)}</g></g>`;
}
const hg1=()=>`${defs('#b07a42','#5a3418','#ffd070')}${R(0,0,1600,470,'#3f7258')}${L(N(20).map(k=>`M${k*84+20} 0V330`).join(''),'rgba(0,0,0,.14)',4)}${R(0,330,1600,140,'#9a5c30')}${L('M0 330H1600'+N(27).map(k=>`M${k*60+30} 336V470`).join(''),'#5a3014',4)}${R(0,0,1600,30,'#6a3a1c')}${[60,1100,1520].map(x=>R(x,30,24,440,'#7a4624',DU,3)).join('')}${[[1010,350,28],[1048,388,18]].map(([x,y,r])=>G(x,y,1,zr(r,'#c89030'))).join('')}${C(700,190,360,'url(#licht)')}${fen(0,'#8a5228')}${girlande(44)}${boden(0)}`;
const hg2=()=>`${defs('#c86a48','#6a2c1c','#ffb050')}${R(0,0,1600,470,'#f4dcb4')}${R(0,300,1600,170,'#e89a58')}${L(N(5).map(k=>`M0 ${300+k*42}H1600`).join('')+N(38).map(k=>`M${k*43} 300V470`).join(''),'#fff0d8',3)}${R(0,0,1600,34,'#a84a28')}${N(33).map(k=>C(k*50,34,25,k%2?'#a84a28':'#fff4e0')).join('')}${R(0,0,1600,34,'#a84a28')}${L('M1500 70V150M1540 70V130M1570 70V160',HO,4)}${[[1500,168],[1540,148],[1570,178]].map(([x,y])=>C(x,y,17,'#c8742c','#6a3a14',3)).join('')}${C(960,420,300,'url(#licht)')}${fen(1,'#a85a30')}${girlande(70)}${boden(1)}`;
const hg3=()=>`${defs('#5a6a90','#242c48','#ffe0a0')}${R(0,0,1600,470,'#4a76b0')}${L(N(23).map(k=>`M${k*72+10} 40V340`).join(''),'rgba(255,255,255,.14)',14)}${R(0,340,1600,130,'#27487a')}${[20,200,380,560,1040,1220,1400].map(x=>R(x,358,150,96,'#325a94','#162c50',3)).join('')}${R(0,332,1600,14,'#f0c04a')}${R(0,0,1600,40,'#1c345c')}${L('M1180 40V90M520 40V70','#222',3)}${C(1180,104,15,'#ffe8a0')}${C(1180,110,170,'url(#licht)')}${C(520,100,220,'url(#licht)')}${fen(2,'#e8d8b0')}${girlande(52)}${boden(3)}`;
const hg4=()=>`${defs('#9a7440','#3a2610','#ffb860')}${R(0,0,1600,470,'#5a3820')}${L(N(30).map(k=>`M${k*56} 0V470`).join(''),'#3a2210',5)}${P('M0 0H1600V60H0Z','#2c1a0c')}${L('M0 60L180 250M580 60L400 250M580 60L900 230M1320 60L1500 240','#7a4c24',16)}${L('M0 68H1600','#7a4c24',20)}${[40,420,620,1320].map(x=>R(x,68,26,402,'#7a4c24','#2c1a0c',3)).join('')}${[230,780,1460].map(x=>R(x-105,230,210,240,'#2a180c')+C(x,300,130,'url(#licht)')).join('')}${fen(3,'#9a6a38')}${L('M860 60V110','#222',3)}${R(844,110,32,38,'#ffd070','#222',3)}${C(860,130,150,'url(#licht)')}${boden(2)}`;
const hg5=()=>`${defs('#5a5478','#1e1a34','#ffd890')}${R(0,0,1600,470,'#2e2a58')}${[0,1,2,3].map(k=>L(`M${k*400} 470V230Q${k*400} 40 ${k*400+200} 40T${k*400+400} 230V470`,'#8a5a38',22)).join('')}${R(0,0,1600,26,'#5a3820')}${R(0,390,1600,80,'#46406c')}${L('M0 390H1600M0 430H1600'+N(20).map(k=>`M${k*80} 390v40M${k*80+40} 430v40`).join(''),'#2a2448',3)}${[960,1530,100].map(x=>L(`M${x} 100V160`,'#222',3)+R(x-14,160,28,34,'#ffe080','#222',3)+C(x,178,110,'url(#licht)')).join('')}${C(1130,420,320,'url(#licht)')}${fen(4,'#c89048')}${girlande(36)}${boden(3)}`;
const AST=`<style>@keyframes wnFall{to{transform:translateY(40px)}}@keyframes wnHopp{50%{transform:translateY(-6px)}}@keyframes wnWink{50%{transform:rotate(9deg)}}.wnS{animation:wnFall 2.4s linear infinite}.wnH{animation:wnHopp 2.2s ease-in-out infinite}.winkt{transform-origin:30px -98px;animation:wnWink 1.4s ease-in-out infinite}</style>`;
const schnee=n=>FEN[n].map(([x,y,w,h],i)=>N(10).map(k=>`<circle class="wnS" style="animation-delay:-${((k*7+i)%24/10).toFixed(1)}s" cx="${x+10+(k*43)%(w-20)}" cy="${y+6+(k*29)%(h-52)}" r="${2+k%2}" fill="#fff"/>`).join('')).join('');
const hopp=(i,d)=>`<g class="wnH" style="animation-delay:-${d}s">${i}</g>`;
const halbtor=x=>`${R(x-105,390,210,84,'#8a5428','#2c1a0c',5)}${L(`M${x-95} 400L${x+95} 464M${x+95} 400L${x-95} 464`,'#b88048',8)}${R(x-112,382,224,12,'#a86c34','#2c1a0c',3)}`;
function ambiente(n){
const leben=[
()=>hopp(wichtel(690,500,.95,RO,true),0)+hopp(wichtel(945,492,.85,BL),1.1),
()=>hopp(wichtel(1180,500,.95,GR,true),.4)+dampf(560,440),
()=>hopp(wichtel(610,505,.95,'#2f6ab0'),.7)+G(645,452,1,brief(-18,-14,36)),
()=>hopp(renKopf(230,330),0)+hopp(renKopf(780,330),.8)+hopp(renKopf(1460,320),1.5)+[230,780,1460].map(halbtor).join('')+wichtel(875,505,.85,GR),
()=>G(925,520,1.2,weihnachtsmann())+hopp(wichtel(420,495,.8,GR,true),.5)
];
return AST+schnee(n)+(n===3?'':kugeln(n===1?70:n===0?44:n===2?52:36))+leben[n]();
}
const B=(name,x,boden,by,zeichne,fund)=>({name,x,boden,fuss:4,by,zeichne,fund});
const W=(name,x,y,by,zeichne,fund)=>({name,x,y,wand:true,by,zeichne,fund});
const A=l=>l.map(([name,fund])=>({name,fund}));
const einzahl=r=>{r.introDu=[['Findet','Finde'],['Löst','Löse'],['Öffnet','Öffne'],['euch zu','dir zu'],['schauen euch','schauen dich']].reduce((t,[a,b])=>t.split(a).join(b),r.intro);};
const DUW=[['Versucht es','Versuche es'],['Prüft eure','Prüfe deine'],['Überprüft eure','Überprüfe deine'],['Lest','Lies'],['Schaut','Schau'],['Stellt','Stelle'],['die ihr dafür gefunden habt','die du dafür gefunden hast'],['Eure Zeit','Deine Zeit'],['gebt nicht','gib nicht'],['ihr dürft','du darfst'],['Ihr habt','Du hast'],['euch dankbar','dir dankbar']];
const duText=t=>DUW.reduce((u,[a,b])=>u.split(a).join(b),t);
const duTexte=o=>['falsch','schlossSymbol','schlossStelle','schlossFalsch','zeitUm','geschafft','abschluss'].forEach(k=>{const t=o.texte[k]||Z.texte[k];o.texteDu[k]=t.map?t.map(duText):duText(t);});
SZENARIEN.weihnachten={
name:"Weihnachten am Nordpol",
symbole:["geschenk","glocke","lebkuchen","tanne","flocke"],
symbolNamen:["Geschenk","Glocke","Lebkuchenmann","Tannenbaum","Schneeflocke"],
emblem:`<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true"><circle cx="60" cy="45" r="42" fill="#243a6e" stroke="#f0c04a" stroke-width="3"/><path d="M24 66Q60 50 96 66Q60 96 24 66Z" fill="#eef6ff"/><use href="#sym-tanne" x="26" y="24" width="44" height="46" color="#3fae6a"/><use href="#sym-geschenk" x="62" y="42" width="30" height="30" color="#ff6a5a"/><use href="#sym-flocke" x="64" y="12" width="24" height="24" color="#fff"/></svg>`,
texte:{
einleitung:"Es ist die Nacht vor der Bescherung am Nordpol. Der Schlitten ist fast bereit, doch das Schloss zur Schlittenhalle ist verriegelt! Auch an allen anderen Durchgängen hängen Zahlenschlösser. Untersucht die Gegenstände in jedem Raum. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Geht von Raum zu Raum, damit der Weihnachtsmann starten kann!",
startKnopf:"Zum Nordpol aufbrechen",
hinweisGeber:"Ein Tipp aus dem Wichtelteam:",
richtig:"Richtig gelöst!",
falsch:["Das stimmt leider noch nicht. Versucht es noch einmal!","Die Glöckchen bleiben still … Prüft eure Antwort!","Fast! Lest die Aufgabe noch einmal ganz genau."],
schlossTitel:"Das Zahlenschloss am Nordpol",
schlossSymbol:"Über jedem Rad ist ein Zeichen aufgemalt. Stellt unter jedem Zeichen die Ziffer ein, die ihr dafür gefunden habt.",
schlossStelle:"Stellt jede gefundene Ziffer an der richtigen Stelle ein.",
schlossFalsch:"Das Schloss klingelt leise – aber es bleibt zu. Überprüft eure Ziffern!",
zeitUmTitel:"Gleich ist Mitternacht!",
zeitUm:"Eure Zeit ist abgelaufen. Aber gebt nicht auf – ihr dürft weiterspielen und dem Weihnachtsmann trotzdem noch helfen!",
geschafft:"Ihr habt es geschafft!",
abschluss:"Geschafft! Ihr habt alle Rätsel zum Thema <b>{titel}</b> gelöst. Der Schlitten kann starten, und die Rentiere heben ab. Der Weihnachtsmann winkt euch dankbar zu!"
},
texteDu:{einleitung:"Es ist die Nacht vor der Bescherung am Nordpol. Der Schlitten ist fast bereit, doch das Schloss zur Schlittenhalle ist verriegelt! Auch an allen anderen Durchgängen hängen Zahlenschlösser. Untersuche die Gegenstände in jedem Raum. Hinter jeder gelösten Aufgabe verbirgt sich eine Ziffer. Gehe von Raum zu Raum, damit der Weihnachtsmann starten kann!"},
einfach:{
name:"Weihnachten am Nordpol",
symbolNamen:["Geschenk","Glocke","Lebkuchen-Mann","Tannen-Baum","Schnee-Flocke"],
texte:{
startKnopf:"Los zum Nordpol",
einleitung:"Ihr seid am Nordpol. Heute Nacht bringt der Weihnachtsmann die Geschenke. Aber die Halle mit dem Schlitten ist zu! An jeder Tür hängt ein Zahlenschloss. Löst die Aufgaben in den Räumen. Für jede richtige Aufgabe bekommt ihr eine Zahl. Helft dem Weihnachtsmann beim Start!",
falsch:["Das stimmt noch nicht. Versucht es noch einmal!","Leider falsch. Schaut noch einmal genau hin!","Fast! Lest die Aufgabe noch einmal."],
schlossTitel:"Das Zahlenschloss",
schlossSymbol:"Über jedem Rad ist ein Zeichen. Stellt unter jedem Zeichen die passende Zahl ein.",
schlossStelle:"Stellt jede Zahl an die richtige Stelle.",
schlossFalsch:"Die Tür bleibt zu. Prüft eure Zahlen noch einmal!",
zeitUmTitel:"Die Zeit ist um!",
zeitUm:"Die Zeit ist vorbei. Aber ihr dürft weiterspielen!",
abschluss:"Super! Ihr habt alle Aufgaben zum Thema <b>{titel}</b> gelöst. Der Schlitten fliegt los!"
},
texteDu:{einleitung:"Du bist am Nordpol. Heute Nacht bringt der Weihnachtsmann die Geschenke. Aber die Halle mit dem Schlitten ist zu! An jeder Tür hängt ein Zahlenschloss. Löse die Aufgaben in den Räumen. Für jede richtige Aufgabe bekommst du eine Zahl. Hilf dem Weihnachtsmann beim Start!"},
raeume:[
{titel:"Die Werkstatt der Wichtel",intro:"Hier bauen die Wichtel Spielzeug. Es riecht nach Holz und Farbe. Das runde Tor ist zu. Findet die Zahlen für das Schloss!",
objekte:A([["Tisch zum Bauen","Auf dem Tisch liegt:"],["Regal mit Spielzeug","Hinter dem Teddy steckt:"],["Zug aus Holz","Im Zug liegt:"],["Töpfe mit Farbe","Unter einem Topf klebt:"],["Pferd zum Schaukeln","Am Sattel hängt:"]]),
infoObjekte:A([["Plan zum Bauen","Am Plan klebt:"],["Nussknacker","Der Nussknacker hat etwas im Mund:"],["Kiste mit Bausteinen","In der Kiste liegt:"]])},
{titel:"Die Bäckerei",intro:"Hier ist es warm. Es duftet nach Plätzchen. Die Tür aus Lebkuchen ist zu. Findet die Zahlen für das Schloss!",
objekte:A([["Ofen","Neben dem Ofen liegt:"],["Tisch mit Teig","Unter dem Teig liegt:"],["Sack mit Mehl","Im Mehl steckt:"],["Blech mit Plätzchen","Unter dem Blech klebt:"],["Regal mit Gewürzen","Hinter einem Glas steht:"]]),
infoObjekte:A([["Tafel mit Rezept","An der Tafel klebt:"],["Haus aus Lebkuchen","Hinter dem kleinen Haus liegt:"],["Topf mit Kakao","Am Topf klebt:"]])},
{titel:"Das Postamt",intro:"Hier kommen alle Wunschzettel an. Überall liegen Briefe und Pakete. Die Tür zur Rutsche ist zu. Löst die Aufgaben!",
objekte:A([["Regal mit Briefen","In einem Fach liegt:"],["Tisch mit Stempeln","Unter einem Stempel liegt:"],["Sack mit Briefen","Im Sack steckt:"],["Waage für Pakete","An der Waage klebt:"],["Briefkasten","Im Briefkasten liegt:"]]),
infoObjekte:A([["Karte der Welt","Hinter der Karte steckt:"],["Wagen für die Post","Auf dem Wagen liegt:"],["Pult zum Schreiben","Auf dem Pult liegt:"]])},
{titel:"Der Stall der Rentiere",intro:"Die Rentiere schauen euch neugierig an. Es riecht nach Heu. Das große Tor ist zu. Findet die Zahlen für das Schloss!",
objekte:A([["Futterkrippe","Im Heu steckt:"],["Ballen aus Heu","Zwischen den Ballen liegt:"],["Trog mit Wasser","Am Trog klebt:"],["Gurte mit Glöckchen","An einem Glöckchen hängt:"],["Kiste mit Möhren","Unter den Möhren liegt:"]]),
infoObjekte:A([["Tafel im Stall","An der Tafel klebt:"],["Bett aus Stroh","Im Stroh liegt:"],["Kiste mit Bürsten","In der Bürsten-Kiste steckt:"]])},
{titel:"Die Halle mit dem Schlitten",intro:"Hier steht der große Schlitten. Der Weihnachtsmann wartet schon. Das letzte Tor ist zu. Öffnet das Schloss!",
objekte:A([["Großer Schlitten","Unter dem Sitz liegt:"],["Sack mit Geschenken","Oben im Sack liegt:"],["Globus für die Reise","Am Globus klebt:"],["Turm aus Geschenken","Zwischen den Geschenken steckt:"],["Wagen mit Werkzeug","In einer Schublade liegt:"]]),
infoObjekte:A([["Plan für den Flug","Hinter dem Plan steckt:"],["Ständer mit Laternen","An einer Laterne hängt:"],["Tisch mit Kompass","Unter dem Kompass liegt:"]])}
]
},
welt:{w:1600,h:780},
raeume:[
{titel:"Die Wichtelwerkstatt",
intro:"In der Wichtelwerkstatt wird gehämmert, gesägt und gemalt. Lichterketten leuchten, vor den Fenstern fällt leise Schnee. Doch das runde Tor mit den Zahnrädern ist verriegelt. Findet die Ziffern für das Zahlenschloss!",
tuerX:1300,tuerArt:"rund",
hintergrund:hg1,
objekte:[
B("Werkbank",510,590,-146,werkbank,"Auf der Werkbank liegt:"),
W("Spielzeugregal",270,240,-105,spielregal,"Hinter dem Teddy steckt:"),
B("Holzeisenbahn",780,715,-128,eisenbahn,"Im Anhänger der Holzeisenbahn liegt:"),
B("Farbtöpfe",180,620,-148,farbtoepfe,"Unter einem Farbtopf klebt:"),
B("Schaukelpferd",1460,710,-165,schaukelpferd,"Am Sattel des Schaukelpferds hängt:")
],
infoObjekte:[W("Bauplan",790,240,-85,bauplan,"Am Bauplan klebt:"),B("Nussknacker",1070,590,-200,nussknacker,"Der Nussknacker hält etwas im Mund:"),B("Bausteinkiste",380,735,-122,bausteine,"In der Bausteinkiste liegt:")]},
{titel:"Die Weihnachtsbäckerei",
intro:"In der Weihnachtsbäckerei duftet es nach Zimt und frischen Plätzchen. Im Ofen knistert das Feuer. Die Lebkuchentür ist fest verschlossen. Findet die Ziffern für das Zahlenschloss!",
tuerX:330,tuerArt:"kuchen",
hintergrund:hg2,
objekte:[
B("Backofen",940,575,-230,backofen,"Neben dem Backofen liegt:"),
B("Teigtisch",780,705,-125,teigtisch,"Unter dem Teig liegt:"),
B("Mehlsack",180,715,-138,mehlsack,"Im Mehl steckt:"),
B("Plätzchenblech",1180,720,-132,blech,"Unter dem Plätzchenblech klebt:"),
W("Gewürzregal",1330,230,-95,gewuerze,"Hinter einem Gewürzglas steht:")
],
infoObjekte:[W("Rezepttafel",620,230,-90,rezept,"An der Rezepttafel klebt:"),B("Lebkuchenhaus",1430,610,-178,lebkuchenhaus,"Hinter dem Lebkuchenhaus liegt:"),B("Kakaokessel",560,590,-172,kessel,"Am Kakaokessel klebt:")]},
{titel:"Das Wunschzettel-Postamt",
intro:"Im Postamt stapeln sich Wunschzettel aus aller Welt. Es wird gestempelt, sortiert und gewogen. Die Tür zur Paketrutsche ist verriegelt. Findet die Ziffern für das Zahlenschloss!",
tuerX:850,tuerArt:"rutsche",
hintergrund:hg3,
objekte:[
W("Sortierregal",340,230,-105,sortier,"In einem Fach des Sortierregals liegt:"),
B("Stempeltisch",430,600,-148,stempel,"Unter einem Stempel liegt:"),
B("Briefsack",200,720,-150,briefsack,"Im Briefsack steckt:"),
B("Paketwaage",1130,595,-198,paketwaage,"An der Paketwaage klebt:"),
B("Briefkasten",1490,630,-205,briefkasten,"Im Briefkasten liegt:")
],
infoObjekte:[W("Weltkarte",1280,230,-90,weltkarte,"Hinter der Weltkarte steckt:"),B("Postkarren",720,725,-150,postkarren,"Auf dem Postkarren liegt:"),B("Schreibpult",1300,725,-172,schreibpult,"Auf dem Schreibpult liegt:")]},
{titel:"Der Rentierstall",
intro:"Im Rentierstall riecht es nach frischem Heu. Die Rentiere spitzen die Ohren, sie wollen bald losfliegen. Doch das breite Stalltor ist verriegelt. Findet die Ziffern für das Zahlenschloss!",
tuerX:1100,tuerArt:"stall",
hintergrund:hg4,
objekte:[
B("Futterkrippe",400,590,-142,krippe,"Im Heu der Futterkrippe steckt:"),
B("Heuballen",170,710,-135,heuballen,"Zwischen den Heuballen liegt:"),
B("Wassertrog",780,690,-135,trog,"Am Wassertrog klebt:"),
B("Geschirr mit Glöckchen",640,600,-182,geschirr,"An einem Glöckchen hängt:"),
B("Möhrenkiste",1280,730,-125,moehren,"Unter den Möhren liegt:")
],
infoObjekte:[W("Stalltafel",530,240,-95,stalltafel,"An der Stalltafel klebt:"),B("Strohlager",500,740,-82,strohlager,"Im Strohlager liegt:"),B("Pflegekiste",1340,575,-125,pflegekiste,"In der Pflegekiste steckt:")]},
{titel:"Die Schlittenhalle",
intro:"In der Schlittenhalle glänzt der große Schlitten. Der Weihnachtsmann winkt euch zu, bald ist es Zeit für die Bescherung. Nur noch das Hallentor ist verschlossen. Öffnet das letzte Zahlenschloss!",
tuerX:650,tuerArt:"halle",
hintergrund:hg5,
objekte:[
B("Großer Schlitten",1160,610,-165,schlitten,"Unter dem Sitz des Schlittens liegt:"),
B("Geschenkesack",1360,650,-165,sack,"Oben im Geschenkesack liegt:"),
B("Reiseglobus",330,590,-172,globus,"Am Reiseglobus klebt:"),
B("Geschenkestapel",180,720,-162,stapel,"Zwischen den Geschenken steckt:"),
B("Werkzeugwagen",870,730,-165,werkzeugwagen,"In einer Schublade des Werkzeugwagens liegt:")
],
infoObjekte:[W("Flugplan",1100,225,-92,flugplan,"Hinter dem Flugplan steckt:"),B("Laternenständer",1530,745,-258,laternen,"An einer Laterne hängt:"),B("Kompasstisch",490,730,-118,kompasstisch,"Unter dem Kompass liegt:")]}
],
tuer,
ambiente,
vignette:`<rect width="1000" height="600" fill="url(#vig)" pointer-events="none"/>`,
ausgang:()=>{
const haus=(x,y,w,f)=>`${R(x,y,w,70,f,'#2a1a20',2)}${P(`M${x-12} ${y+4}L${x+w/2} ${y-46}L${x+w+12} ${y+4}Z`,'#eef6ff','#8aa0c8',3)}${R(x+10,y+16,20,22,'#ffe080','#5a3410',3)}${R(x+w-30,y+16,20,22,'#ffe080','#5a3410',3)}${R(x+w/2-9,y+40,18,30,'#5a3018')}`;
return[140,70,52].reduce((t,r)=>t.split(sch(r)).join(''),`<defs><linearGradient id="himmelW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a42"/><stop offset="1" stop-color="#4a6aa8"/></linearGradient></defs>
   ${R(0,0,1000,600,'url(#himmelW)')}${L('M-20 170Q180 60 400 140T760 110T1020 70','rgba(110,255,180,.28)',44)}${L('M-20 220Q220 130 460 200T1020 130','rgba(150,130,255,.22)',30)}${C(820,130,62,'#fff6d0')}${C(820,130,90,'rgba(255,246,208,.18)')}${N(70).map(k=>C((k*149)%990,(k*83)%420,1.5+k%3,'#fff')).join('')}
   <path d="M90 330Q480 330 900 120" stroke="#ffe080" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round" fill="none"/>
   ${L('M300 268Q420 262 530 214L680 178','#8a3a20',4)}${ren(470,238,.85)}${ren(575,206,.8)}${ren(680,180,.75)}<g transform="translate(300 290) rotate(-14)">${G(-34,-60,.62,weihnachtsmann())}${G(-96,-84,.55,sack())}${G(0,0,.8,schlitten())}</g>
   ${P('M0 420Q180 350 380 410T760 390T1000 400V600H0Z','#b8ccec')}${haus(70,400,100,'#a84a38')}${haus(230,420,86,'#3a7a5a')}${haus(640,412,96,'#b8803a')}${haus(820,396,110,'#5a5a9a')}${P('M0 500Q250 450 520 495T1000 480V600H0Z','#eef6ff')}${[30,190,350,420,570,760,950].map((x,k)=>U('tanne',x-35,420+k%3*22,70+k%2*16,'#1f5a48')).join('')}${N(12).map(k=>C(450+k*17,470+(k%3)*4,3,BUNT[k%5])).join('')}${haus(450,430,90,'#8a3a5a')}`);
}
};
const Z=SZENARIEN.weihnachten;
Z.raeume.concat(Z.einfach.raeume).forEach(einzahl);
[Z,Z.einfach].forEach(duTexte);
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
   WEIHNACHTEN AM NORDPOL in 3D: gemeinsame Bausteine für alle fünf Räume und das Schlussbild.
   Je Raum eine Datei weihnachten-raum<n>.js, die sich in RAEUME3D.weihnachten[n-1] einträgt.
   Global aus helfer3d.js: box, ball, walze, kegel, rohr, ring, strich, gruppe, teil, verschmelze, bild, schein, leuchtBild, mat, basis, GEO, V,
   zufall, textSprite, laeufer, katze, maeuschen, flacker, ausgang.
   =================================================================== */
RAEUME3D.weihnachten = [];
(function(){
/* Zwei neue Gegenstände je Raum (Nummer 9 und 10), damit bis zu 5 Rätsel mit je einer Wissenskarte gehen.
   [Name, Fundtext, leichter Name, leichter Fundtext] */
const NEU=[
  [['Kreisel-Tisch', 'Zwischen den Kreiseln liegt:', 'Tisch mit Kreiseln', 'Bei den Kreiseln liegt:'], ['Puppenhaus', 'Im Puppenhaus liegt:', 'Haus für Puppen', 'Im kleinen Haus liegt:']],
  [['Rührschüssel', 'Neben der Rührschüssel liegt:', 'Schüssel', 'Bei der Schüssel liegt:'], ['Zuckerstangen-Glas', 'Am Zuckerstangen-Glas klebt:', 'Glas mit Zuckerstangen', 'Am Glas klebt:']],
  [['Paketstapel', 'Zwischen den Paketen steckt:', 'Viele Pakete', 'Bei den Paketen liegt:'], ['Standuhr', 'In der Standuhr liegt:', 'Große Uhr', 'Bei der Uhr liegt:']],
  [['Sattelbock', 'Am Sattelbock hängt:', 'Sattel-Gestell', 'Beim Sattel liegt:'], ['Milchkannen', 'Hinter den Milchkannen liegt:', 'Kannen mit Milch', 'Bei den Kannen liegt:']],
  [['Schneeschaufel-Ecke', 'Bei den Schneeschaufeln liegt:', 'Schaufeln für Schnee', 'Bei den Schaufeln liegt:'], ['Mantelständer', 'Am Mantelständer hängt:', 'Ständer für Mäntel', 'Bei den Mänteln liegt:']]
];
const SZW=SZENARIEN.weihnachten;
NEU.forEach((paar,r)=>paar.forEach(n=>{ SZW.raeume[r].infoObjekte.push({ name:n[0], fund:n[1] }); if(SZW.einfach) SZW.einfach.raeume[r].infoObjekte.push({ name:n[2], fund:n[3] }); }));
})();

const WN = (function(){
const ROT=0xc8362a, ROT2=0x922018, WEISS=0xfaf6ee, CREME=0xf4ead0, GELB=0xffd23a, ORANGE=0xee7c22, BLAU=0x3a74c0, GRUEN=0x3a9448,
  SCHWARZ=0x1a1410, GUMMI=0x2a2a2e, METALL=0xaab2ba, METALL2=0x626a74, EISEN=0x34363a, GOLD=0xe8b830, HOLZ=0xa8743e, HOLZ2=0x74502a, HOLZ3=0x4a3018, HELLHOLZ=0xd0a468,
  ERDE=0x8a5c38, ERDE2=0x64401f, STROH=0xe6c050, STROH2=0xc89c34, STEIN=0xa8a296, STEIN2=0x7e786c, LAUB=0x4f9038, LAUB2=0x6cae42, LAUB3=0x367030, RINDE=0x6e4a2a, GLAS=0xbfe6f4,
  HAUT=[0xf0c8a0,0xa8704a,0xe8b890,0x7a4a30];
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
    for(let i=0;i<120;i++){ g.fillStyle='rgba(60,50,40,.25)'; g.fillRect(zufall()*500,zufall()*500,2+zufall()*10,2); } });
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
  sc.background=new THREE.Color(opt.dunkel||0x14161c);
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xfff0d6,opt.grund||0x585660,opt.staerke||.76));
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
  const aussen=new THREE.Mesh(new THREE.PlaneGeometry(160,160),basis(opt.dunkel||0x22242a)); aussen.rotation.x=-Math.PI/2; aussen.position.y=-.06; sc.add(aussen);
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
let KUGEL_MITTEL=null;
/* Deko-Kugeln mit weniger Dreiecken, dann verschmelzen */
function sparsam(g){ const k=KUGEL_MITTEL||(KUGEL_MITTEL=new THREE.SphereGeometry(1,10,7)); g.traverse(m=>{ if(m.isMesh && m.geometry===GEO.sph) m.geometry=k; }); verschmelze(g); return g; }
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
/* viele Grashalme und Blümchen im Rechteck, frei(x,z) darf Stellen ausschließen */
function wiesenschmuck(par,x1,x2,z1,z2,nGras,nBlumen,frei){
  const G=[], B=[];
  for(let i=0;i<nGras;i++){ const x=x1+zufall()*(x2-x1), z=z1+zufall()*(z2-z1); if(frei&&!frei(x,z)) continue; G.push([x,.09,z,.04,.18+zufall()*.1,.04,[LAUB,LAUB2,LAUB3,0x8cba48][i%4],0,(zufall()-.5)*.5,(zufall()-.5)*.5]); }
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
/* Außenraum (Garten, Hof): Licht, Himmel-Boden (Raster 280), Rückgabe der Szene. opt: bodenFarbe, punkte, himmelLicht, grund, staerke, sonne, sonneStaerke */
function freiluft(k,opt){
  opt=opt||{}; const sc=k.scene;
  sc.add(new THREE.HemisphereLight(opt.himmelLicht||0xeaf6ff,opt.grund||0x5a6a40,opt.staerke||.76));
  const sonne=new THREE.DirectionalLight(opt.sonne||0xfff0cc,opt.sonneStaerke===undefined?.5:opt.sonneStaerke); sonne.position.set(-8,26,11); sonne.castShadow=true; sonne.shadow.mapSize.set(2048,2048);
  const c=sonne.shadow.camera; c.left=-23; c.right=23; c.top=20; c.bottom=-20; c.near=1; c.far=60; sonne.shadow.bias=-.001; sc.add(sonne);
  if(opt.boden!==false){ const t=kornBild(opt.bodenFarbe||'#6c9c42',opt.punkte||['rgba(176,214,96,.5)','rgba(50,90,28,.42)','rgba(130,90,50,.28)'],true); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(280/9,280/9);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(280,280),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.y=-.012; m.receiveShadow=true; sc.add(m); }
  return sc;
}

/* Ziegelwand. grund = [r,g,b] */
function ziegelBild(grund,fuge){
  const G=grund||[178,84,60];
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#d8ccb8'; g.fillRect(0,0,512,512);
    for(let r=0;r<16;r++){ for(let s=-1;s<8;s++){ const x=s*73.14+(r%2)*36.5, v=Math.floor(zufall()*30)-15, f='rgb('+(G[0]+v)+','+(G[1]+v)+','+(G[2]+v)+')';
      const mal=xx=>{ g.fillStyle=f; g.fillRect(xx+2,r*32+2,69,28); };
      mal(x); if(x<0) mal(x+512); if(x+73>512) mal(x-512); } } });
}
/* Fliesen im Schachbrett. a, b = CSS-Farben */
function fliesenBild(a,b,fuge){
  return bild(512,512,(g)=>{ g.fillStyle=fuge||'#6a665e'; g.fillRect(0,0,512,512);
    for(let r=0;r<8;r++) for(let s=0;s<8;s++){ g.fillStyle=(r+s)%2?(a||'#c8c0b0'):(b||'#b4ac9c'); g.fillRect(s*64+1,r*64+1,62,62); g.fillStyle='rgba(255,255,255,.1)'; g.fillRect(s*64+3,r*64+3,58,5); } });
}
/* glatter Putz / Beton mit leichten Flecken. grund = CSS-Farbe */
function putzBild(grund){
  return bild(512,512,(g)=>{ g.fillStyle=grund||'#e8dcc4'; g.fillRect(0,0,512,512);
    for(let i=0;i<900;i++){ g.fillStyle=i%2?'rgba(255,255,255,.14)':'rgba(90,70,40,.1)'; g.fillRect(zufall()*505,zufall()*505,2+zufall()*6,2+zufall()*5); } });
}
/* ---------- Leute ---------- */
/* Mensch (Reisende, Zugpersonal, Kind), steht bei y=0, Blick nach +z. o: { haut (0-3), hemd, hose, hut (Sonnenhut, Standard false), muetze (Farbe einer Dienstmütze), haar, gr (1.15; Kind .85), phase, winkt (true) }.
   Rückgabe { g, armL, armR, kopf }. userData.lebendig gesetzt, nicht fest. */
function mensch(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1.15); g.userData.lebendig=true;
  const H=HAUT[(o.haut||0)%4], HE=o.hemd===undefined?ROT:o.hemd, HO=o.hose===undefined?BLAU:o.hose, haar=o.haar===undefined?[0x7a4a1e,0x1c120c,0xd89a3a,0xa8401a][(o.haut||0)%4]:o.haar, r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ walze(r,.11,.6,HO,v*.14,.36,0); ball(r,.13,HOLZ3,v*.14,.08,.06,1,.65,1.5); });
  rohr(r,.23,.3,.66,HE,0,.97,0,14); [.82,.98,1.14].forEach((h,i)=>ball(r,.032,GOLD,0,h,.285-i*.018)); walze(r,.3,.08,SCHWARZ,0,.68,0);
  const kopf=gruppe(g,0,1.62,0), k2=gruppe(kopf,0,0,0); ball(k2,.28,H,0,0,0); [-.1,.1].forEach(v=>ball(k2,.036,0x20140e,v,.02,.265));
  const mund=ring(k2,.08,.015,0x8a3a30,0,-.08,.26,Math.PI); mund.rotation.z=Math.PI; ball(k2,.285,haar,0,.08,-.07,1,.92,.95);
  if(o.muetze!==undefined){ walze(k2,.27,.16,o.muetze,0,.29,0); walze(k2,.275,.05,GOLD,0,.23,0); box(k2,.34,.04,.2,SCHWARZ,0,.2,.28); }
  else if(o.hut===true){ walze(k2,.46,.04,STROH,0,.2,0); rohr(k2,.2,.26,.2,STROH,0,.31,0,16); walze(k2,.265,.06,ROT2,0,.25,0); }
  verschmelze(k2);
  const arm=v=>{ const a=gruppe(g,v*.33,1.24,0); walze(a,.085,.52,HE,0,-.25,0); ball(a,.09,H,0,-.56,0); a.rotation.z=v*.18; verschmelze(a); return a; };
  const armL=arm(-1), armR=arm(1); verschmelze(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.7+p)*.3; if(o.winkt!==false) armR.rotation.z=2.4+Math.sin(t*5+p)*.35; }); }
  return { g, armL, armR, kopf };
}
/* ---------- Weihnachtliches ---------- */
const SCHNEE=0xf6faff, TANNE=0x2c6e44, TANNE2=0x3c8650, TANNE3=0x1f5434, FELL=0x9a6a40, FELL2=0x74482a, FELLHELL=0xe8d4b4, GEWEIH=0xc8a878, BART=0xfaf8f2, MANTEL=0xd02a26;
const TLICHT=[basis(0xfff2a0),basis(0xffd060)], LATLICHT=basis(0xffe28a);
/* Geschenk mit Band und Schleife, Unterkante bei y */
function geschenk(par,x,y,z,w,h,d,farbe,band,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; const c=farbe===undefined?ROT:farbe, b=band===undefined?GOLD:band;
  box(g,w,h,d,c,0,h/2,0); box(g,w+.02,h+.012,d*.16,b,0,h/2,0); box(g,w*.16,h+.014,d+.02,b,0,h/2,0);
  const s=Math.min(w,d); [-1,1].forEach(v=>{ const r=ring(g,s*.14,s*.045,b,v*s*.13,h+s*.1,0); r.rotation.y=.3*v; r.rotation.z=v*.5; }); ball(g,s*.07,b,0,h+s*.04,0);
  return g;
}
/* Zuckerstange (rot-weiß), Unterkante bei y, Haken zeigt nach +x */
function zuckerstange(par,x,y,z,h,dreh){
  const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; const r=h*.055, n=8;
  for(let i=0;i<n;i++) walze(g,r,h*.8/n,i%2?WEISS:ROT,0,(i+.5)*h*.8/n,0);
  const R=h*.14; let alt=[0,h*.8,0]; for(let i=1;i<=6;i++){ const a=Math.PI-i*Math.PI*1.1/6, p=[R+Math.cos(a)*R,h*.8+Math.sin(a)*R,0]; strich(g,alt,p,r,i%2?ROT:WEISS); ball(g,r,i%2?ROT:WEISS,p[0],p[1],0); alt=p; }
  verschmelze(g); return g;
}
/* Tannenbaum, Fuß bei y=0, Höhe etwa h. o: { schmuck (Kugeln und Lichter), schnee, topf } */
function tanne(par,x,z,h,o){
  o=o||{}; const g=gruppe(par,x,0,z); let y0=h*.16;
  if(o.topf){ rohr(g,h*.14,h*.1,h*.16,0x9a4a30,0,h*.08,0,14); y0=h*.24; } rohr(g,h*.04,h*.05,y0+h*.05,RINDE,0,(y0+h*.05)/2,0,8);
  const lagen=[[.30,.36,0],[.235,.32,.21],[.17,.28,.40],[.11,.25,.57]];
  lagen.forEach((l,i)=>{ const r=h*l[0], hh=h*l[1], y=y0+h*l[2]; rohr(g,0,r,hh,[TANNE3,TANNE,TANNE2,TANNE][i],0,y+hh/2,0,14);
    if(o.schnee) rohr(g,0,r*.5,hh*.5,SCHNEE,0,y+hh*.76,0,14);
    if(o.schmuck){ for(let j=0;j<6-i;j++){ const a=j*Math.PI*2/(6-i)+i*.7, rr=r*.8; ball(g,h*.027,[ROT,GOLD,BLAU,0xe8e8f0][(i+j)%4],Math.cos(a)*rr,y+hh*.2,Math.sin(a)*rr);
        const b=a+.5; ball(g,h*.014,TLICHT[j%2],Math.cos(b)*r*.62,y+hh*.42,Math.sin(b)*r*.62); } } });
  if(o.schmuck) ball(g,h*.05,GOLD,0,y0+h*.84,0);
  return sparsam(g);
}
/* Lichterkette von Punkt a nach b ([x,y,z]), hängt um 'durch' durch, n Lämpchen. Die Lämpchen funkeln. */
const LICHT=[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff];
let LICHTMAT=null;
function lichterkette(k,par,a,b,durch,n){
  if(!LICHTMAT) LICHTMAT=LICHT.map(c=>new THREE.MeshBasicMaterial({color:c}));
  const g=gruppe(par,0,0,0), P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*(durch||.4),a[2]+(b[2]-a[2])*t], m=n||12; let alt=P(0);
  for(let i=1;i<=m;i++){ const p=P(i/m); const faden=strich(g,alt,p,.018,0x1c3020); if(faden) faden.castShadow=false; alt=p; }
  for(let i=0;i<m;i++){ const p=P((i+.5)/m); const l=ball(g,.09,LICHTMAT[i%4],p[0],p[1]-.09,p[2],.8,1.15,.8); l.castShadow=false; }
  sparsam(g);
  if(k&&k.anim&&!k.lichtAn){ k.lichtAn=true; const C=new THREE.Color(); k.anim.push(t=>{ LICHTMAT.forEach((mm,i)=>{ C.set(LICHT[i]); mm.color.copy(C).multiplyScalar(.82+.18*Math.sin(t*2.2+i*1.7)); }); }); }
  return g;
}
/* Winternacht für Fenster: Himmel, verschneite Hügel, Tannen, Häuschen mit Licht */
function winterBild(o){
  o=o||{}; return bild(512,320,(g)=>{ const v=g.createLinearGradient(0,0,0,220); v.addColorStop(0,'#162a5e'); v.addColorStop(1,'#6a8cc8'); g.fillStyle=v; g.fillRect(0,0,512,320);
    g.fillStyle='#fff4c8'; g.beginPath(); g.arc(o.mondX||420,64,28,0,7); g.fill();
    const huegel=(f,y,h,p)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(0,320); for(let x=0;x<=512;x+=8) g.lineTo(x,y+Math.sin(x/90+p)*h); g.lineTo(512,320); g.fill(); };
    huegel('#b8ccee',214,22,0); huegel('#e4eefc',258,14,2);
    for(let i=0;i<11;i++){ const x=18+i*48+((i*29)%17), y=232+((i*37)%52);
      if(i%4===2){ g.fillStyle='#8a4a34'; g.fillRect(x-20,y-6,40,28); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(x-27,y-6); g.lineTo(x,y-30); g.lineTo(x+27,y-6); g.fill(); g.fillStyle='#ffd860'; g.fillRect(x-12,y,9,10); g.fillRect(x+4,y,9,10); }
      else { for(let j=0;j<3;j++){ g.fillStyle=j%2?'#2c6a48':'#1f5438'; g.beginPath(); g.moveTo(x-18+j*4,y+16-j*15); g.lineTo(x,y-14-j*15); g.lineTo(x+18-j*4,y+16-j*15); g.fill(); } } } });
}
function flockenBild(){
  return bild(256,256,(g)=>{ for(let i=0;i<46;i++){ g.fillStyle='rgba(255,255,255,'+(.6+(i%4)*.1)+')'; g.beginPath(); g.arc((i*97+13)%250+3,(i*151+29)%250+3,1.5+(i%3),0,7); g.fill(); } });
}
/* Sprossenfenster mit Winternacht und fallendem Schnee, Mitte bei (x,y,z), Blick nach +z (dreh für Seitenwände). o: { w (2.6), h (2), rahmen, mondX } */
function schneefenster(k,par,x,y,z,dreh,o){
  o=o||{}; const w=o.w||2.6, h=o.h||2, F=o.rahmen===undefined?HOLZ3:o.rahmen, f=gruppe(par,x,y,z); f.rotation.y=dreh||0;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basis(0xffffff,{map:winterBild(o)})); m.position.z=.04; f.add(m);
  const t=flockenBild(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(w/2,h/2);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false})); s.position.z=.06; f.add(s);
  [-1,1].forEach(v=>{ box(f,.16,h+.3,.18,F,v*(w/2+.07),0,.09); box(f,w+.3,.16,.18,F,0,v*(h/2+.07),.09); }); box(f,.07,h,.09,F,0,0,.09); box(f,w,.07,.09,F,0,0,.09);
  box(f,w+.5,.1,.34,F,0,-h/2-.19,.17); [-.34,-.12,.13,.35].forEach((a,i)=>ball(f,.16,SCHNEE,a*w,-h/2+.06,.1,1.5,.45+(i%2)*.15,.6));
  verschmelze(f);
  if(k&&k.anim) k.anim.push(zeit=>{ t.offset.y=(zeit*.12)%1; t.offset.x=Math.sin(zeit*.5)*.03; });
  return f;
}
/* Schneeflocken, die in einem Quader fallen (für offene Ausgänge und das Schlussbild) */
function schneefall(k,par,x1,x2,y1,y2,z1,z2,n){
  const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,4),basis(0xffffff),n), o=new THREE.Object3D(), L=[];
  for(let i=0;i<n;i++) L.push([x1+zufall()*(x2-x1),zufall()*(y2-y1),z1+zufall()*(z2-z1),.025+zufall()*.035,.4+zufall()*.6,zufall()*7]);
  const setze=t=>{ L.forEach((f,i)=>{ const hh=y2-y1, y=y2-((f[1]+t*f[4])%hh); o.position.set(f[0]+Math.sin(t+f[5])*.15,y,f[2]); o.scale.setScalar(f[3]); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; };
  setze(0); im.frustumCulled=false; par.add(im); if(k&&k.anim) k.anim.push(setze); return im;
}
/* Wichtel, steht bei y=0, Blick nach +z. o: { haut (0-3), kleid (Farbe), hose, muetze, haar, gr (.85), phase, tut ('winkt' | 'haemmert' | 'ruehrt' | 'ruhig') }.
   Rückgabe { g, armL, armR, kopf }. userData.lebendig gesetzt, nicht fest. */
function wichtel(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||.85); g.userData.lebendig=true;
  const H=HAUT[(o.haut||0)%4], KL=o.kleid===undefined?GRUEN:o.kleid, HO=o.hose===undefined?ROT:o.hose, MU=o.muetze===undefined?KL:o.muetze, haar=o.haar===undefined?[0xc86a20,0x1c120c,0xe0b040,0x6a3a1a][(o.haut||0)%4]:o.haar, r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ walze(r,.1,.5,HO,v*.13,.34,0); [.2,.36].forEach(q=>walze(r,.108,.07,WEISS,v*.13,q,0)); ball(r,.13,HOLZ3,v*.14,.09,.07,1,.65,1.6); ball(r,.055,HOLZ3,v*.14,.15,.27); ball(r,.035,GOLD,v*.14,.2,.31); });
  rohr(r,.2,.34,.62,KL,0,.88,0,14); walze(r,.29,.09,HOLZ3,0,.72,0); box(r,.14,.12,.06,GOLD,0,.72,.29); for(let i=0;i<10;i++){ const a=i*Math.PI/5; kegel(r,.1,.16,HO,Math.cos(a)*.27,.53,Math.sin(a)*.27).rotation.x=Math.PI; } ring(r,.2,.05,WEISS,0,1.18,0).rotation.x=Math.PI/2;
  const kopf=gruppe(g,0,1.48,0), k2=gruppe(kopf,0,0,0); ball(k2,.28,H,0,0,0); [-.1,.1].forEach(v=>ball(k2,.036,0x20140e,v,.02,.265)); ball(k2,.045,H,0,-.04,.29);
  [-1,1].forEach(v=>{ ball(k2,.055,0xf09080,v*.17,-.07,.22,1,.7,.5); const ohr=kegel(k2,.075,.24,H,v*.33,.04,0); ohr.rotation.z=-v*1.15; });
  const mund=ring(k2,.08,.015,0x8a3a30,0,-.09,.255,Math.PI); mund.rotation.z=Math.PI; ball(k2,.285,haar,0,.09,-.08,1,.9,.92);
  ring(k2,.25,.06,WEISS,0,.21,0).rotation.x=Math.PI/2; rohr(k2,.09,.26,.32,MU,0,.37,0,14); const sp=rohr(k2,.015,.1,.32,MU,.1,.63,0,10); sp.rotation.z=-.75; ball(k2,.06,GOLD,.23,.74,0);
  verschmelze(k2);
  const arm=v=>{ const a=gruppe(g,v*.28,1.1,0); walze(a,.075,.44,KL,0,-.21,0); walze(a,.088,.07,WEISS,0,-.4,0); ball(a,.085,H,0,-.49,0); a.rotation.z=v*.22; return a; };
  const armL=arm(-1), armR=arm(1), tut=o.tut||'winkt';
  if(tut==='haemmert'){ walze(armR,.025,.34,HELLHOLZ,0,-.52,.14).rotation.x=Math.PI/2; box(armR,.22,.12,.12,METALL2,0,-.52,.32); armR.rotation.z=.1; }
  if(tut==='ruehrt'){ walze(armR,.025,.42,HELLHOLZ,0,-.58,.12).rotation.x=.9; ball(armR,.06,HELLHOLZ,0,-.7,.28,1,.5,1.3); armR.rotation.z=0; }
  verschmelze(armL); verschmelze(armR); verschmelze(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.7+p)*.3;
      if(tut==='winkt') armR.rotation.z=2.4+Math.sin(t*5+p)*.35;
      else if(tut==='haemmert') armR.rotation.x=-1.0+Math.abs(Math.sin(t*4+p))*-.8;
      else if(tut==='ruehrt'){ armR.rotation.x=-.8+Math.sin(t*4+p)*.2; armR.rotation.z=Math.cos(t*4+p)*.2; } }); }
  return { g, armL, armR, kopf };
}
/* Weihnachtsmann, steht bei y=0, Blick nach +z, etwa 2.9 hoch bei gr 1.15. o: { gr, phase, winkt (true), sitzt }. Rückgabe { g, armL, armR, kopf } */
function weihnachtsmann(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1.15); g.userData.lebendig=true; const H=HAUT[0], r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ if(o.sitzt){ const b=walze(r,.16,.5,MANTEL,v*.2,.5,.3); b.rotation.x=Math.PI/2; walze(r,.15,.45,SCHWARZ,v*.2,.28,.55); ball(r,.17,SCHWARZ,v*.2,.09,.63,1,.65,1.45); }
    else { walze(r,.16,.5,MANTEL,v*.2,.45,0); walze(r,.17,.3,SCHWARZ,v*.2,.22,0); ball(r,.17,SCHWARZ,v*.2,.09,.08,1,.65,1.45); } });
  ball(r,.52,MANTEL,0,1.03,0,1,1.05,.92); rohr(r,.3,.46,.42,MANTEL,0,1.43,0,18); rohr(r,.505,.52,.12,BART,0,.65,0,18).scale.z=.93;
  const g1=ring(r,.505,.065,SCHWARZ,0,.93,0); g1.rotation.x=Math.PI/2; g1.scale.y=.93; box(r,.24,.19,.07,GOLD,0,.93,.52); box(r,.12,.08,.09,SCHWARZ,0,.93,.52);
  box(r,.12,.2,.05,BART,0,.78,.48).rotation.x=.1;
  const kopf=gruppe(g,0,1.87,0), k2=gruppe(kopf,0,0,0); ball(k2,.3,H,0,0,0); [-.11,.11].forEach(v=>{ ball(k2,.036,0x20140e,v,.05,.285); ball(k2,.075,BART,v,.14,.27,1,.35,.5); ball(k2,.06,0xf08878,v*1.6,-.05,.24,1,.75,.5); });
  ball(k2,.06,0xe89080,0,-.03,.31); [-1,1].forEach(v=>ball(k2,.12,BART,v*.11,-.11,.27,1.25,.55,.6)); ball(k2,.05,0xa83a30,0,-.17,.29,1.3,.7,.5);
  [[0,-.34,.17,.19],[-.17,-.24,.15,.15],[.17,-.24,.15,.15],[0,-.52,.17,.13],[-.13,-.43,.17,.13],[.13,-.43,.17,.13],[-.26,-.1,.08,.11],[.26,-.1,.08,.11]].forEach(e=>ball(k2,e[3],BART,e[0],e[1],e[2],1,1,.8));
  ball(k2,.3,BART,0,.02,-.09,1.04,1,.95);
  ring(k2,.28,.075,BART,0,.23,0).rotation.x=Math.PI/2; rohr(k2,.12,.28,.3,MANTEL,0,.39,0,14); const sp=rohr(k2,.04,.14,.38,MANTEL,.17,.55,0,12); sp.rotation.z=-1.2; ball(k2,.1,BART,.37,.5,0);
  verschmelze(k2);
  const arm=v=>{ const a=gruppe(g,v*.43,1.47,0); ball(a,.135,MANTEL,0,.02,0); walze(a,.13,.54,MANTEL,0,-.25,0); walze(a,.15,.12,BART,0,-.5,0); ball(a,.12,0x2c6a40,0,-.62,0); a.rotation.z=v*.35; verschmelze(a); return a; };
  const armL=arm(-1), armR=arm(1); verschmelze(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.6+p)*.25; if(o.winkt!==false) armR.rotation.z=2.35+Math.sin(t*4+p)*.3; }); }
  return { g, armL, armR, kopf };
}
/* Rentier, Hufe bei y=0, Blick nach +x, etwa 2.4 hoch (mit Geweih) bei gr 1. o: { gr, phase, laeuft (Beine bewegen), nickt (true), fell }.
   Rückgabe { g, kopf, beine }. userData.lebendig gesetzt; Hindernis setzt der Aufrufer (etwa kasten 2.2 x 1.0). */
function rentier(k,par,x,z,dreh,o){
  o=o||{}; const g=gruppe(par,x,0,z); g.rotation.y=dreh||0; g.scale.setScalar(o.gr||1); g.userData.lebendig=true; const F=o.fell===undefined?FELL:o.fell, r=gruppe(g,0,0,0);
  ball(r,.46,F,0,1.0,0,1.65,.92,.9); ball(r,.3,FELLHELL,.52,.9,0,.9,1.1,1.05); ball(r,.25,FELLHELL,-.66,1.04,0,.55,1,1); ball(r,.12,SCHNEE,-.79,1.2,0,.8,1.1,.9);
  strich(r,[.52,1.1,0],[.86,1.55,0],.17,F); ball(r,.2,FELLHELL,.72,1.22,0,.75,1.25,.95);
  const hals=ring(r,.2,.05,ROT,.7,1.34,0); hals.rotation.x=Math.PI/2; hals.rotation.y=-.62; [-.14,0,.14].forEach(v=>ball(r,.055,GOLD,.88,1.2+Math.abs(v)*.15,v));
  const kopf=gruppe(g,.88,1.6,0), k2=gruppe(kopf,0,0,0); ball(k2,.23,F,.04,.04,0,1.15,.95,.95); ball(k2,.15,FELLHELL,.27,-.05,0,1.35,.85,.9); ball(k2,.075,SCHWARZ,.47,-.02,0);
  [-1,1].forEach(v=>{ ball(k2,.05,0x181008,.2,.12,v*.16); ball(k2,.016,WEISS,.235,.14,v*.185); const ohr=ball(k2,.07,F,-.08,.2,v*.24,.7,.55,1.9); ohr.rotation.x=-v*.5; ball(k2,.04,0xe8a8a0,-.05,.2,v*.25,.5,.35,1.6);
    const A=[-.02,.2,v*.09], B=[-.12,.5,v*.22], C=[-.08,.72,v*.36]; strich(k2,A,B,.04,GEWEIH); strich(k2,B,C,.033,GEWEIH); ball(k2,.042,GEWEIH,C[0],C[1],C[2]);
    [[A,[.2,.38,v*.14]],[B,[.1,.68,v*.25]],[B,[-.34,.62,v*.3]],[C,[.08,.84,v*.4]]].forEach(([p,q])=>{ const m=[(p[0]+B[0])/2,(p[1]+B[1])/2,(p[2]+B[2])/2], s=p===C?C:(p===A?m:B); strich(k2,s,q,.028,GEWEIH); ball(k2,.032,GEWEIH,q[0],q[1],q[2]); }); });
  verschmelze(k2);
  const beine=[[.5,.22],[.5,-.22],[-.48,.22],[-.48,-.22]].map(p=>{ const b=gruppe(g,p[0],.84,p[1]); strich(b,[0,0,0],[.03,-.4,0],.09,F); strich(b,[.03,-.4,0],[0,-.74,0],.062,FELL2); walze(b,.085,.12,SCHWARZ,.01,-.78,0); verschmelze(b); return b; });
  verschmelze(r);
  if(k&&k.anim){ const p=o.phase||0; k.anim.push(t=>{ if(o.nickt!==false){ kopf.rotation.z=-Math.max(0,Math.sin(t*.9+p))*.35; kopf.rotation.y=Math.sin(t*.55+p)*.3; }
      if(o.laeuft) beine.forEach((b,i)=>b.rotation.z=Math.sin(t*9+p+(i<2?0:2.4)+(i%2)*.5)*.55); }); }
  return { g, kopf, beine };
}
/* roter Schlitten mit goldenen Kufen, Boden bei y, Spitze zeigt nach +x, etwa 4.2 lang, 2.2 breit, 2.1 hoch. Rückgabe { g, sitz } */
function schlitten(par,x,y,z,o){
  o=o||{}; const C=o.farbe===undefined?MANTEL:o.farbe, g=gruppe(par,x,y,z); g.userData.lebendig=true; const r=gruppe(g,0,0,0);
  [-1,1].forEach(v=>{ const s=v*.95; strich(r,[-1.9,.1,s],[1.5,.1,s],.08,GOLD); let alt=[1.5,.1,s]; for(let i=1;i<=8;i++){ const a=-Math.PI/2+i*Math.PI*1.35/8, p=[1.5+Math.cos(a)*.55,.65+Math.sin(a)*.55,s]; strich(r,alt,p,.075,GOLD); ball(r,.075,GOLD,p[0],p[1],s); alt=p; } ball(r,.13,GOLD,alt[0],alt[1],s); ball(r,.09,GOLD,-1.9,.1,s);
    [-1.2,0,1.0].forEach(q=>strich(r,[q,.1,s],[q,.52,v*.86],.055,GOLD));
    box(r,3.0,.72,.12,C,-.15,.9,v*.92); box(r,3.04,.09,.17,GOLD,-.15,1.28,v*.92); box(r,2.5,.06,.15,GOLD,-.2,.72,v*.92);
    ball(r,.62,C,-1.38,1.3,v*.9,1,1.05,.13); const rr=ring(r,.62,.06,GOLD,-1.38,1.3,v*.98,Math.PI*1.25); rr.rotation.z=.2;
    ball(r,.42,C,1.15,1.05,v*.9,1,1,.15); });
  box(r,3.2,.14,1.86,HOLZ2,-.1,.56,0); box(r,.14,1.35,1.86,C,-1.7,1.25,0); const rolle=walze(r,.13,1.96,GOLD,-1.72,1.93,0); rolle.rotation.x=Math.PI/2;
  box(r,.14,.9,1.86,C,1.38,1.0,0); const vr=walze(r,.1,1.96,GOLD,1.4,1.47,0); vr.rotation.x=Math.PI/2;
  box(r,.75,.3,1.7,0x2c6a40,-1.2,.82,0); box(r,.2,.85,1.7,0x2c6a40,-1.55,1.35,0);
  verschmelze(r);
  return { g, sitz:V(-1.1,.7,0) };
}
/* Standlaterne mit warmem Licht (ohne Punktlicht), Unterkante bei y, etwa .6*gr hoch */
function laterne(par,x,y,z,gr,farbe){
  const g=gruppe(par,x,y,z); g.scale.setScalar(gr||1); const C=farbe===undefined?EISEN:farbe;
  box(g,.34,.06,.34,C,0,.03,0); box(g,.24,.34,.24,LATLICHT,0,.23,0); [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.035,.38,.035,C,a*.13,.23,b*.13))); rohr(g,.02,.24,.18,C,0,.5,0,4).rotation.y=Math.PI/4; ring(g,.07,.018,C,0,.62,0);
  schein(g,'rgba(255,210,100,.55)',0,.25,0,1.1);
  return g;
}
return { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, GUMMI, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, ERDE, ERDE2, STROH, STROH2, STEIN, STEIN2, LAUB, LAUB2, LAUB3, RINDE, GLAS, HAUT,
  SCHNEE, TANNE, TANNE2, TANNE3, FELL, FELL2, FELLHELL, GEWEIH, BART, MANTEL,
  dielenBild, bretterBild, pflasterBild, kornBild, ziegelBild, fliesenBild, putzBild, tafel, mauer, huelle, zahlenschloss, viele, sparsam, laubbaum, busch, wiesenschmuck, vogel, freiluft, mensch,
  geschenk, zuckerstange, tanne, lichterkette, winterBild, flockenBild, schneefenster, schneefall, wichtel, weihnachtsmann, rentier, schlitten, laterne };
})();

/* Raum 1: Die Wichtelwerkstatt. Warme Werkstatt mit grünen Bretterwänden, Holzvertäfelung, Dielenboden,
   Schneefenstern, Lichterketten und Tannengrün. Wichtel hämmern, winken und tragen Geschenke,
   kleine Holzenten auf Rädern fahren auf einem Wandbord an der linken Wand.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: das runde Tor mit den Zahnrädern rechts hinten; die Räder drehen sich, die beiden Torhälften
   schwingen nach hinten, dahinter ein warm beleuchteter Gang. */
RAEUME3D.weihnachten[0] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, TANNE, TANNE2, TANNE3 } = WN;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=9.5;                       /* Mitte des Rundtors */
const TR=2.45, TY=2.25;             /* Halbmesser und Höhe der Tormitte */
const WAND=0x42745a, WAND2=0x2c5440, LILA=0x8a4ab0, ROSA=0xf08aa8, SILBER=0xc8ccd4;
const BUNT=[ROT,GRUEN,BLAU,GELB,LILA];

const hell=m=>{ m.castShadow=false; return m; };
const vorn=m=>{ m.rotation.x=Math.PI/2; return m; };    /* Walze nach vorn legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const flachRing=m=>{ m.rotation.x=Math.PI/2; return m; };
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const lebt=(par,x,y,z)=>{ const g=gruppe(par,x,y,z); g.userData.lebendig=true; return g; };
/* Schatten sparen (weniger Zeichenaufrufe): ganz ohne, oder nur große Teile werfen Schatten */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const grossSchatten=(g,ab)=>g.traverse(m=>{ if(m.isMesh && Math.max(m.scale.x,m.scale.y,m.scale.z)<(ab||.65)) m.castShadow=false; });

/* ---------- Bilder ---------- */
function eck(g,x,y,w,h,f){ g.fillStyle=f; g.fillRect(x,y,w,h); }
function kreisF(g,x,y,r,f){ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
/* blauer Bauplan: ein Spielzeughaus und ein Zahnrad, mit Maßlinien */
function planBild(){
  return bild(512,384,(g)=>{ eck(g,0,0,512,384,'#2a5a9a');
    g.strokeStyle='rgba(190,220,255,.22)'; g.lineWidth=1.5; g.beginPath(); for(let x=16;x<512;x+=32){ g.moveTo(x,0); g.lineTo(x,384); } for(let y=16;y<384;y+=32){ g.moveTo(0,y); g.lineTo(512,y); } g.stroke();
    g.strokeStyle='#eef8ff'; g.lineWidth=7; g.lineJoin='round';
    g.beginPath(); g.moveTo(60,300); g.lineTo(60,170); g.lineTo(170,80); g.lineTo(280,170); g.lineTo(280,300); g.closePath(); g.moveTo(60,170); g.lineTo(280,170); g.stroke();
    g.strokeRect(95,225,50,75); g.strokeRect(185,205,60,50); g.beginPath(); g.moveTo(215,205); g.lineTo(215,255); g.moveTo(185,230); g.lineTo(245,230); g.stroke(); g.beginPath(); g.arc(170,130,20,0,7); g.stroke();
    g.beginPath(); for(let i=0;i<=48;i++){ const a=i*Math.PI/24, r=(i%6<3)?72:56; const x=398+Math.cos(a)*r, y=140+Math.sin(a)*r; if(i) g.lineTo(x,y); else g.moveTo(x,y); } g.stroke(); g.beginPath(); g.arc(398,140,22,0,7); g.stroke();
    g.strokeRect(330,262,140,50); [358,442].forEach(x=>{ g.beginPath(); g.arc(x,318,20,0,7); g.stroke(); }); g.strokeRect(418,232,40,30);
    g.strokeStyle='#9ac8f0'; g.lineWidth=4; g.beginPath(); g.moveTo(60,336); g.lineTo(280,336); g.moveTo(60,322); g.lineTo(60,350); g.moveTo(280,322); g.lineTo(280,350); g.moveTo(32,80); g.lineTo(32,300); g.moveTo(18,80); g.lineTo(46,80); g.moveTo(18,300); g.lineTo(46,300); g.stroke(); });
}
/* runder Webteppich */
function teppichBild(){
  return bild(512,512,(g)=>{ [[254,'#8a1e1a'],[232,'#f0dcb0'],[214,'#2c6e44'],[176,'#c8362a'],[134,'#f0dcb0'],[120,'#2c6e44'],[74,'#e8b830'],[46,'#c8362a']].forEach(([r,f])=>kreisF(g,256,256,r,f));
    for(let i=0;i<36;i++){ const a=i*Math.PI/18; kreisF(g,256+Math.cos(a)*195,256+Math.sin(a)*195,9,i%2?'#f0dcb0':'#e8b830'); }
    for(let i=0;i<16;i++){ const a=i*Math.PI/8; kreisF(g,256+Math.cos(a)*97,256+Math.sin(a)*97,8,'#f0dcb0'); }
    g.strokeStyle='rgba(60,20,10,.18)'; g.lineWidth=2; for(let r=14;r<250;r+=11){ g.beginPath(); g.arc(256,256,r,0,7); g.stroke(); } });
}

/* ---------- Bausteine dieses Raums ---------- */
/* Tannengirlande von a nach b, hängt um 'durch' durch, mit roten und goldenen Kugeln */
function girlande(par,a,b,durch,n){
  const P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*durch,a[2]+(b[2]-a[2])*t];
  for(let i=0;i<=n;i++){ const p=P(i/n); hell(ball(par,.2+(i%3)*.025,[TANNE,TANNE2,TANNE3][i%3],p[0],p[1]+((i%2)-.5)*.07,p[2])); }
  for(let i=2;i<n;i+=4){ const p=P(i/n), s=Math.abs(b[0]-a[0])>Math.abs(b[2]-a[2]); hell(ball(par,.13,(i%8===2)?ROT:GOLD,p[0]+(s?0:(a[0]<0?.2:-.2)),p[1]-.14,p[2]+(s?.2:0))); }
  [a,b].forEach(p=>{ const s=Math.abs(b[0]-a[0])>Math.abs(b[2]-a[2]), g=gedreht(par,p[0]+(s?0:(a[0]<0?.18:-.18)),p[1],p[2]+(s?.18:0),s?0:(a[0]<0?Math.PI/2:-Math.PI/2));
    [-1,1].forEach(v=>{ ball(g,.18,ROT,v*.17,0,.05,1.2,.7,.45).rotation.z=v*.4; box(g,.1,.46,.05,ROT,v*.1,-.28,.04).rotation.z=v*.3; }); ball(g,.1,ROT2,0,0,.1); });
}
/* Tannenkranz mit Schleife an der Wand, Blick nach +z */
function kranz(par,x,y,z,dreh,r){
  const g=gedreht(par,x,y,z,dreh);
  for(let i=0;i<18;i++){ const a=i*Math.PI/9; ball(g,r*.27,[TANNE,TANNE2,TANNE3][i%3],Math.cos(a)*r,Math.sin(a)*r,.12+(i%2)*.04,1,1,.7); }
  for(let i=0;i<6;i++){ const a=i*Math.PI/3+.5; ball(g,r*.09,i%2?ROT:GOLD,Math.cos(a)*r*1.02,Math.sin(a)*r*1.02,.34); }
  [-1,1].forEach(v=>{ ball(g,r*.25,ROT,v*r*.26,-r,.34,1.2,.65,.4).rotation.z=v*.4; box(g,r*.14,r*.6,.05,ROT,v*r*.18,-r*1.38,.3).rotation.z=v*.35; }); ball(g,r*.13,ROT2,0,-r,.4);
}
/* Zahnrad, Blick nach +z. Rückgabe: Gruppe (dreht sich um z) */
function zahnrad(par,x,y,z,r,farbe,zaehne){
  const g=lebt(par,x,y,z), n=zaehne||Math.round(r*11)+3;
  ring(g,r*.74,r*.17,farbe,0,0,0);
  for(let i=0;i<n;i++){ const a=i*Math.PI*2/n, s=box(g,r*.26,r*.3,.2,farbe,Math.cos(a)*r*.97,Math.sin(a)*r*.97,0); s.rotation.z=a-Math.PI/2; }
  [0,1,2].forEach(i=>{ box(g,r*1.42,r*.15,.14,farbe,0,0,0).rotation.z=i*Math.PI/3; });
  vorn(walze(g,r*.26,.28,farbe,0,0,0)); vorn(walze(g,r*.1,.36,HOLZ3,0,0,0));
  ohneSchatten(g); verschmelze(g); return g;
}
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,.3,.5,.08,HOLZ3,0,0,.05); strich(g,[0,0,.08],[0,.12,.45],.045,EISEN); WN.laterne(g,0,.12,.45,.95);
}
/* Strumpf an der Wand */
function strumpf(par,x,y,z,dreh,f){
  const g=gedreht(par,x,y,z,dreh);
  box(g,.34,.7,.12,f,0,0,0); ball(g,.2,f,.12,-.36,0,1.35,.9,.5); box(g,.42,.17,.17,WEISS,0,.4,0); [-.06,.14].forEach((a,i)=>box(g,.35,.08,.13,i?GELB:WEISS,0,a,.005));
}

/* ---------- Rückwand: runde Öffnung, Rahmen, Zahnräder ---------- */
/* Zwickel, die das Rechteck-Loch rund machen */
function zwickel(par){
  const unten=Math.asin(-TY/TR);
  [-1,1].forEach(v=>{ const s=new THREE.Shape(), X=2.62; s.moveTo(AX+v*X,0); s.lineTo(AX+v*X,4.9); s.lineTo(AX,4.9);
    for(let i=0;i<=16;i++){ const w=Math.PI/2+(unten-Math.PI/2)*i/16; s.lineTo(AX+v*TR*Math.cos(w),TY+TR*Math.sin(w)); }
    s.lineTo(AX+v*X,0);
    const q=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(WAND2,{side:THREE.DoubleSide})); q.position.set(0,0,HINTEN-.02); q.receiveShadow=true; par.add(q); });
}
/* eine Torhälfte. v=-1 links, v=1 rechts. Die Gruppe sitzt an der Angel (außen) */
function torHaelfte(par,v){
  const a=lebt(par,AX+v*TR,0,HINTEN+.16), g=gruppe(a,-v*TR,0,0), unten=Math.asin(-TY/TR);
  const s=new THREE.Shape(); s.moveTo(0,0);
  s.lineTo(v*TR*Math.cos(unten),0);
  for(let i=1;i<=18;i++){ const w=unten+(Math.PI/2-unten)*i/18; s.lineTo(v*TR*Math.cos(w),TY+TR*Math.sin(w)); }
  s.lineTo(0,0);
  const holz=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),mat(0xb8743c)); holz.position.z=-.1; holz.castShadow=true; holz.receiveShadow=true; g.add(holz);
  /* Bretterfugen */
  for(let i=1;i<5;i++){ const x=i*.49, h=Math.sqrt(TR*TR-x*x), y1=Math.max(0,TY-h), y2=TY+h; box(g,.06,y2-y1-.1,.04,0x7a4a22,v*x,(y1+y2)/2,.12); }
  /* Eisenbänder mit Nieten */
  [.75,3.75].forEach(y=>{ const br=Math.sqrt(TR*TR-(y-TY)*(y-TY))-.08; box(g,br,.24,.08,0x5a6470,v*br/2,y,.15); for(let x=.3;x<br;x+=.45) ball(g,.06,SILBER,v*x,y,.2); });
  box(g,.12,4.55,.1,0x6a3a1c,v*.06,TY+.05,.13);
  /* Zahnrad-Schmuck und Griffring */
  const rad=zahnrad(g,v*1.3,TY+.02,.25,.52,v<0?GOLD:0x9aa4b0,9);
  ring(g,.2,.05,GOLD,v*.45,1.35,.22);
  if(v<0){ /* großes Zahlenschloss in der Tormitte */
    box(g,1.35,1.05,.08,HOLZ3,-.02,TY+.35,.22); const z=WN.zahlenschloss(g,-.02,TY+.22,.42); z.scale.setScalar(1.3); rad.position.set(-1.6,TY-.8,.25); }
  verschmelze(g);
  return { a, rad };
}
function baueTor(k,sc,hinten){
  const fest=gruppe(hinten,0,0,0);
  zwickel(fest);
  const unten=Math.asin(-TY/TR), bogen=Math.PI-2*unten;
  const rahmen=ring(fest,TR+.1,.22,0x7a4a24,AX,TY,HINTEN+.14,bogen); rahmen.rotation.z=unten;
  const gold=ring(fest,TR+.34,.09,GOLD,AX,TY,HINTEN+.2,bogen); gold.rotation.z=unten;
  for(let i=0;i<=10;i++){ const w=unten+bogen*i/10; ball(fest,.11,GOLD,AX+Math.cos(w)*(TR+.1),TY+Math.sin(w)*(TR+.1),HINTEN+.37); }
  /* Stufenschwelle */
  box(fest,2.6,.1,.5,HOLZ3,AX,.05,HINTEN+.2);
  ohneSchatten(fest); verschmelze(fest);
  /* Zahnräder rund um das Tor */
  const raeder=[[-4.15,3.55,1.05,GOLD,1],[-5.15,2.0,.62,0x9aa4b0,-1],[-2.85,4.45,.6,0xc87a3a,-1],[2.85,4.4,.68,0x9aa4b0,1],[4.2,3.35,1.0,0xc87a3a,-1],[3.45,1.65,.6,GOLD,1],[-3.35,.85,.55,0xc87a3a,1],[3.25,.68,.45,0x9aa4b0,-1]]
    .map(([dx,y,r,f,v],i)=>({ g:zahnrad(hinten,AX+dx,y,HINTEN+.34+(i%2)*.06,r,f), tempo:v/r }));
  const links=torHaelfte(hinten,-1), rechts=torHaelfte(hinten,1);
  /* Gang hinter dem Tor */
  gang(k,hinten);
  k.kasten(AX,-13.15,5.6,.8); /* geschlossenes Tor: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  let dreh=0;
  return ausgang(k,{ name:'Rundtor', einfach:'Rundes Tor', steh:[AX,-11.0], durch:[AX,-16.4],
    treffer:{x:AX,y:2.25,z:-12.95,b:5.2,h:4.4,t:.9}, schildOben:[AX,4.55,-11.9], glanz:[AX,2.6,-12.4], losNach:1.8, blick:{pitch:.5,zoom:1.05},
    bewege:(auf,t)=>{
      dreh=(t||0)*.22+auf*9;
      raeder.forEach(q=>q.g.rotation.z=dreh*q.tempo);
      links.rad.rotation.z=-dreh*1.6; rechts.rad.rotation.z=dreh*1.6;
      const a=Math.max(0,Math.min(1,(auf-.18)/.76)), w=1.52*a*a*(3-2*a);
      links.a.rotation.y=w; rechts.a.rotation.y=-w; } });
}
function gang(k,hinten){
  const g=gruppe(hinten,0,0,0), L=6.4, mz=HINTEN-.4-L/2, ende=HINTEN-.4-L;
  hell(box(g,5.9,.08,L+.5,HOLZ,AX,-.02,mz)); hell(box(g,2.2,.03,L+.5,ROT,AX,.035,mz)); [-1,1].forEach(v=>hell(box(g,.16,.035,L+.5,GOLD,AX+v*1.2,.04,mz)));
  [-1,1].forEach(v=>{ hell(box(g,.3,5.0,L,0xc88a4c,AX+v*2.95,2.5,mz)); hell(box(g,.12,1.4,L,0x8a5228,AX+v*2.76,.7,mz));
    [-14.7,-16.6,-18.5].forEach(z=>{ box(g,.2,5.0,.22,HOLZ2,AX+v*2.74,2.5,z); });
    [-16.6,-18.4].forEach(z=>{ WN.laterne(g,AX+v*2.45,2.45,z,1.1); box(g,.5,.08,.3,HOLZ3,AX+v*2.6,2.4,z); }); });
  hell(box(g,6.2,.2,L,0x8a5a30,AX,5.05,mz));
  /* Rückwand des Gangs mit warm leuchtendem Bogen und Tannenbaum */
  hell(box(g,6.2,5.1,.3,0xd89a58,AX,2.5,ende-.1));
  hell(box(g,3.0,2.4,.08,basis(0xffd884),AX,1.2,ende+.08)); const bg=new THREE.Mesh(new THREE.CircleGeometry(1.5,24,0,Math.PI),basis(0xffd884)); bg.position.set(AX,2.4,ende+.13); g.add(bg);
  ring(g,1.55,.13,HOLZ3,AX,2.4,ende+.18,Math.PI); [-1,1].forEach(v=>box(g,.26,2.4,.2,HOLZ3,AX+v*1.55,1.2,ende+.16));
  WN.tanne(g,AX+1.75,ende+1.0,2.5,{ schmuck:true }); WN.geschenk(g,AX-1.9,0,ende+1.0,.8,.7,.7,BLAU,GELB,.3); WN.geschenk(g,AX-1.85,.7,ende+1.0,.5,.45,.5,ROT,WEISS,-.2); WN.geschenk(g,AX-2.2,0,-16.3,.55,.5,.55,GRUEN,GOLD,.4);
  ohneSchatten(g); verschmelze(g);
  schein(hinten,'rgba(255,200,110,.55)',AX,2.0,ende+.8,4.6);
  const l=new THREE.PointLight(0xffbc60,.9,11,1.4); l.position.set(AX,3.2,-16.4); k.scene.add(l);
}

/* ---------- Fahrende Holzenten auf dem Wandbord (links) ---------- */
function wandenten(k,links){
  const fest=gruppe(links,0,0,0), X=-17.52, Y=4.15;
  box(fest,.8,.12,21.4,HOLZ2,X,Y,-.5); box(fest,.1,.14,21.4,GOLD,X+.4,Y,-.5);
  [-10.4,-6.4,-2.4,1.6,5.6,9.6].forEach(z=>{ strich(fest,[-17.95,Y-.65,z],[X+.2,Y-.08,z],.06,HOLZ3); box(fest,.08,.8,.14,HOLZ3,-17.94,Y-.4,z); });
  [-11.0,10.0].forEach(z=>{ WN.tanne(fest,X,z,.9).position.y=Y+.06; });
  ohneSchatten(fest); verschmelze(fest);
  const reihe=lebt(links,X,Y+.07,0);
  const enten=[[1.65,1.25],[.35,.8],[-.65,.8],[-1.65,.8]].map(([z,gr],i)=>{ const e=lebt(reihe,0,0,z), q=gruppe(e,0,0,0); q.scale.setScalar(gr);
    box(q,.4,.07,.62,[ROT,BLAU,GRUEN,ROT][i],0,.17,0); [-.22,.22].forEach(a=>[-.2,.2].forEach(b=>{ quer(walze(q,.12,.07,HOLZ3,a,.12,b)); quer(walze(q,.045,.09,GOLD,a,.12,b)); }));
    ball(q,.22,GELB,0,.42,-.03,.95,.85,1.35); kegel(q,.1,.24,GELB,0,.55,-.34).rotation.x=-.9; ball(q,.17,GELB,0,.72,.2); box(q,.15,.07,.2,ORANGE,0,.69,.42);
    [-1,1].forEach(v=>{ ball(q,.032,SCHWARZ,v*.13,.77,.3); ball(q,.13,0xf0b020,v*.19,.43,-.05,.4,.7,1.3); });
    ohneSchatten(q); verschmelze(q); return e; });
  k.anim.push(t=>{ const w=t*.28, hin=Math.cos(w)>=0; reihe.position.z=-.5+Math.sin(w)*7.6;
    enten.forEach((e,i)=>{ e.rotation.y=hin?0:Math.PI; e.rotation.z=Math.sin(t*5+i*1.4)*.07; }); });
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function ofen(k,par,x,z){
  const g=gruppe(par,x,0,z);
  box(g,1.7,.1,1.5,0x6a6660,0,.05,0);
  [-.45,.45].forEach(a=>[-.35,.35].forEach(b=>walze(g,.08,.4,SCHWARZ,a,.3,b)));
  walze(g,.68,1.5,EISEN,0,1.2,0); [.55,1.85].forEach(y=>flachRing(ring(g,.7,.08,METALL2,0,y,0))); walze(g,.75,.12,SCHWARZ,0,2.02,0);
  box(g,.7,.62,.1,SCHWARZ,0,1.1,.66); box(g,.52,.44,.06,basis(0xff8a20),0,1.1,.71); [-.13,.0,.13].forEach(a=>box(g,.04,.46,.04,SCHWARZ,a,1.1,.76)); ball(g,.07,GOLD,.42,1.1,.74);
  walze(g,.2,3.9,EISEN,0,4.0,-.15); [3.0,4.6].forEach(y=>flachRing(ring(g,.21,.04,METALL2,0,y,-.15)));
  rohr(g,.24,.18,.34,ROT,.32,2.25,.15,12); ring(g,.1,.03,ROT,.58,2.26,.15); walze(g,.2,.02,0x6a3a1c,.32,2.43,.15);
  schein(k.scene,'rgba(255,140,40,.6)',x,1.1,z+1.0,1.8);
  k.kreis(x,z,.85);
}
function baum(k,par,x,z,h){
  const g=gruppe(par||k.scene,x,0,z); WN.tanne(g,0,0,h,{ schmuck:true, topf:true });
  k.kreis(x,z,h*.24); grossSchatten(g,.4); if(!par){ verschmelze(g); k.verdecker(g,x,z,h*.24); }
}
function geschenke(k,par,x,z,art){
  const g=gruppe(par,x,0,z), F=[[ROT,GOLD],[BLAU,WEISS],[GRUEN,ROT],[LILA,GELB],[GELB,ROT]], f=i=>F[(i+art)%5];
  WN.geschenk(g,-.5,0,0,1.0,.85,.9,f(0)[0],f(0)[1],.2); WN.geschenk(g,.55,0,.15,.8,.65,.8,f(1)[0],f(1)[1],-.35); WN.geschenk(g,-.45,.85,0,.65,.55,.6,f(2)[0],f(2)[1],-.15); WN.geschenk(g,.15,0,-.65,.7,1.05,.6,f(3)[0],f(3)[1],.1); WN.geschenk(g,.45,.65,.15,.45,.4,.45,f(4)[0],f(4)[1],.4);
  k.kasten(x,z,2.3,1.9);
}
/* liegende Stoffrollen im Gestell */
function stoffrollen(k,par,x,z){
  const g=gruppe(par,x,0,z);
  [-1,1].forEach(v=>{ box(g,1.2,.16,.16,HOLZ3,0,.08,v*1.15); box(g,.16,2.0,.16,HOLZ3,-.5,1.0,v*1.15); box(g,.16,2.0,.16,HOLZ3,.5,1.0,v*1.15); });
  [.45,1.12,1.8].forEach((y,r)=>[-.27,.27].forEach((a,i)=>{ const f=[ROT,GRUEN,BLAU,GELB,LILA,WEISS][(r*2+i)%6]; vorn(walze(g,.27,2.5,f,a,y,0)); [-1,1].forEach(v=>vorn(walze(g,.09,.05,HELLHOLZ,a,y,v*1.27))); vorn(walze(g,.28,.16,r%2?GOLD:CREME,a,y,.4-i*.8)); }));
  k.kasten(x,z,1.4,2.8);
}
/* Stapel aus Brettern */
function bretterstapel(k,par,x,z){
  const g=gruppe(par,x,0,z);
  for(let r=0;r<4;r++){ [-.42,0,.42].forEach((b,i)=>box(g,3.2-(r*.12)-(i%2)*.2,.17,.36,[HELLHOLZ,0xc08c50,0xdab478][(r+i)%3],(r%2-.5)*.14+(i-1)*.04,.17+r*.25,b)); if(r<3) [-1.1,1.1].forEach(a=>box(g,.14,.08,1.2,HOLZ3,a,.3+r*.25,0)); }
  [-1.1,1.1].forEach(a=>box(g,.2,.09,1.35,HOLZ3,a,.045,0));
  k.kasten(x,z,3.4,1.4);
}
/* Fass mit Laterne */
function fass(k,par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.48,.42,.55,0x9a5c2c,0,.3,0,16); rohr(g,.42,.48,.55,0x9a5c2c,0,.85,0,16); [.12,.5,.68,1.08].forEach(y=>flachRing(ring(g,.46,.035,EISEN,0,y,0))); walze(g,.42,.06,HOLZ2,0,1.15,0);
  WN.laterne(g,0,1.18,0,1.3); k.kreis(x,z,.55);
}
/* Schubladenschrank an der Wand */
function schubladen(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,3.0,2.1,.9,HOLZ2,0,1.05,0); box(g,3.2,.16,1.05,HOLZ3,0,2.18,0);
  for(let r=0;r<3;r++) for(let s=0;s<3;s++){ box(g,.85,.52,.08,[HELLHOLZ,0xc08c50][(r+s)%2],-.95+s*.95,.45+r*.62,.47); ball(g,.08,GOLD,-.95+s*.95,.45+r*.62,.55); }
  /* Garnrollen, Leimtopf und Pakete obendrauf */
  [-1.15,-.75,-.35].forEach((a,i)=>{ walze(g,.16,.4,BUNT[i],a,2.47,0); [2.28,2.68].forEach(y=>walze(g,.2,.05,HELLHOLZ,a,y,0)); });
  WN.geschenk(g,.75,2.26,0,.75,.55,.6,GRUEN,ROT,.2); rohr(g,.2,.16,.36,METALL,.12,2.44,.1,12);
}
/* geschnitzte Holzspäne: kleine Kringel */
function spaene(par,x,z,breit,tief,n){
  const L=[]; for(let i=0;i<n;i++) L.push([x+(zufall()-.5)*breit,.035,z+(zufall()-.5)*tief,.07+zufall()*.06,.03,.035,[0xe8c890,0xd8a868][i%2],zufall()*3]);
  WN.viele(par,GEO.box,L);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=WN.huelle(k,{ B,T,H, dunkel:0x2a1a10, himmelLicht:0xfff0d4, grund:0x6a5040, staerke:.78, sonne:0xffe2b4, sonneStaerke:.38,
    wandBild:WN.bretterBild([66,116,90],'#234535'), bodenBild:WN.dielenBild([170,108,62],'#44240e'), bodenWdh:[B/8,T/8], leiste:HOLZ3, sockel:1.4, sockelFarbe:0x9a5c30, oeffnung:{ x:AX, b:5.2, h:4.9 } });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTor(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0);
  [-14.6,1.5,16.15].forEach((x,i)=>WN.schneefenster(k,dh,x,2.75,HINTEN,0,{ w:i===2?2.1:2.6, h:2.0, rahmen:0x9a5c30, mondX:[420,110,300][i] }));
  /* Holzpfeiler an der Wand */
  [-17.7,-12.2,-5.75,17.75].forEach(x=>{ box(dh,.34,H,.24,0x8a5228,x,H/2,HINTEN+.12); box(dh,.5,.2,.34,HOLZ3,x,5.35,HINTEN+.17); });
  box(dh,12.3,.18,.2,HOLZ3,-11.8,5.35,HINTEN+.1);
  kranz(dh,-5.75,3.7,HINTEN+.2,0,.58);
  [[-17.7,-12.2],[-12.2,-5.75],[-5.75,.4],[.4,5.9]].forEach(([a,b])=>girlande(dh,[a,6.15,HINTEN+.2],[b,6.15,HINTEN+.2],.55,18));
  girlande(dh,[13.0,6.15,HINTEN+.2],[17.8,6.15,HINTEN+.2],.5,14);
  [[-17.5,-9],[-9,-.8],[-.8,6.2],[12.8,17.8]].forEach(([a,b])=>WN.lichterkette(k,dh,[a,5.25,HINTEN+.34],[b,5.25,HINTEN+.34],.4,Math.round((b-a)*1.5)));
  WN.lichterkette(k,dh,[AX-2.9,5.45,HINTEN+.5],[AX+2.9,5.45,HINTEN+.5],-.35,10);
  wandlampe(dh,3.45,4.15,HINTEN,0);
  strumpf(dh,-16.95,2.7,HINTEN+.15,0,ROT);
  ohneSchatten(dh); WN.sparsam(dh);

  /* ---------- Seitenwände ---------- */
  [[links,-1],[rechts,1]].forEach(([wand,v])=>{ const g=gruppe(wand,0,0,0), X=v*B/2, D=-v*Math.PI/2, I=X-v*.2;
    [-8.6,-.4,8.2].forEach((z,i)=>WN.schneefenster(k,g,X,2.7,z,D,{ w:2.5, h:1.9, rahmen:0x9a5c30, mondX:[130,380,250][i] }));
    [-12.6,-4.5,4.0,12.6].forEach(z=>{ box(g,.24,H,.34,0x8a5228,X-v*.12,H/2,z); box(g,.34,.2,.5,HOLZ3,X-v*.17,5.5,z); });
    [[-12.6,-4.5],[-4.5,4.0],[4.0,12.6]].forEach(([a,b])=>{ girlande(g,[I,6.15,a],[I,6.15,b],.5,20); WN.lichterkette(k,g,[X-v*.34,5.55,a],[X-v*.34,5.55,b],.22,12); });
    if(v<0){ [4.0,12.0].forEach(z=>kranz(g,X,2.9,z,D,.52)); strumpf(g,X+.15,2.5,-12.0,D,ROT); strumpf(g,X+.15,2.4,-11.2,D,GRUEN); }
    else {
      kranz(g,X-.2,3.2,-12.0,D,.52); kranz(g,X-.2,3.2,12.0,D,.52);
      /* Werkzeugbrett */
      const w=gedreht(g,X,3.0,-4.5,D); box(w,4.2,2.4,.12,0xd0a468,0,0,.34); [-1,1].forEach(a=>{ box(w,4.4,.16,.2,HOLZ3,0,a*1.25,.36); box(w,.16,2.5,.2,HOLZ3,a*2.15,0,.36); });
      [-1.6,-1.0].forEach((a,i)=>{ box(w,.12,1.1-i*.2,.1,HOLZ,a,-.15,.46); box(w,.5-i*.1,.24,.16,METALL2,a,.5-i*.2,.46); });
      [-.3,.15].forEach((a,i)=>{ box(w,.13,1.0-i*.2,.08,METALL,a,-.1,.46); ring(w,.17,.065,METALL,a,.54-i*.1,.46,Math.PI*1.5).rotation.z=2.35; });
      [.75,1.05].forEach((a,i)=>{ box(w,.18,.5,.12,i?BLAU:ROT,a,.4,.46); box(w,.06,.6,.06,METALL2,a,-.15,.46); });
      ring(w,.36,.07,HOLZ2,1.7,.45,.46); ring(w,.28,.07,HELLHOLZ,1.65,-.5,.46); [-1.6,-1,-.3,.15,.9,1.7].forEach(a=>ball(w,.06,SCHWARZ,a,.92,.44));
    }
    ohneSchatten(g); WN.sparsam(g); });
  wandenten(k,links);

  /* ---------- Teppich und Holzspäne ---------- */
  const tep=new THREE.Mesh(new THREE.CircleGeometry(3.7,48),new THREE.MeshLambertMaterial({map:teppichBild()})); tep.rotation.x=-Math.PI/2; tep.position.set(.4,.016,.2); tep.receiveShadow=true; sc.add(tep);
  spaene(sc,-8.2,-2.9,4.4,1.1,40); spaene(sc,-9.8,-6.0,2.0,1.2,18);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  ofen(k,v,-16.8,-11.4);
  /* Holzkorb neben dem Ofen */
  box(v,1.1,.55,.9,HOLZ2,-14.4,.28,-12.4); [[-14.65,.68,-12.55],[-14.15,.68,-12.5],[-14.4,.68,-12.2],[-14.4,.96,-12.45]].forEach(([x,y,z])=>{ vorn(walze(v,.18,.7,0x8a5a30,x,y,z)); vorn(walze(v,.13,.72,HELLHOLZ,x,y,z)); }); k.kasten(-14.4,-12.4,1.2,1.0);
  /* Zuckerstangen und Geschenke neben dem Tor */
  [[AX-3.55,0],[AX+3.55,Math.PI]].forEach(([x,d])=>{ rohr(v,.4,.32,.5,ROT,x,.25,-12.5,14); flachRing(ring(v,.4,.07,GOLD,x,.5,-12.5)); WN.zuckerstange(v,x,.45,-12.5,2.2,d); k.kreis(x,-12.5,.5); });
  geschenke(k,v,16.2,-12.0,1);
  geschenke(k,v,2.3,-12.4,3);
  /* rechts */
  stoffrollen(k,v,16.8,-1.0);
  schubladen(k,v,17.15,4.6,-Math.PI/2); k.kasten(17.15,4.6,1.1,3.3);
  geschenke(k,v,16.2,9.0,0);
  fass(k,v,16.8,-3.9);
  /* links */
  fass(k,v,-16.9,-1.6);
  geschenke(k,v,-16.1,8.4,2);
  /* vorn */
  bretterstapel(k,v,-9.6,11.6);
  geschenke(k,v,-2.2,11.6,4);
  fass(k,v,2.0,11.9); fass(k,v,3.2,12.1);
  geschenke(k,v,10.2,11.4,2);
  /* Mitte rechts vorn: niedriger Schlitten aus Holz mit Paketen */
  const s=gruppe(v,8.2,0,7.6); s.rotation.y=-.25;
  [-.55,.55].forEach(b=>{ strich(s,[-1.2,.09,b],[1.0,.09,b],.08,ROT2); strich(s,[1.0,.09,b],[1.45,.5,b],.075,ROT2); ball(s,.1,GOLD,1.47,.53,b); [-.8,.6].forEach(a=>strich(s,[a,.1,b],[a,.45,b],.06,ROT2)); });
  [-.4,0,.4].forEach(b=>box(s,2.3,.1,.32,HELLHOLZ,-.15,.5,b)); WN.geschenk(s,-.65,.55,0,.8,.65,.8,BLAU,GOLD,.15); WN.geschenk(s,.35,.55,.05,.65,.45,.65,GRUEN,WEISS,-.25);
  k.kasten(8.25,7.6,3.0,2.0);
  [[-12.6,-12.3,3.4],[17.0,-9.6,3.2],[-6.0,11.9,2.0],[6.2,12.0,2.0],[-17.0,-8.4,2.6]].forEach(([x,z,h])=>baum(k,v,x,z,h));
  grossSchatten(v); WN.sparsam(v);
  baum(k,null,-17.0,11.6,3.0); baum(k,null,16.9,12.0,3.0);

  /* ---------- Wichtel bei der Arbeit (nicht fest) ---------- */
  const leicht=w=>{ [w.kopf,w.armL,w.armR].forEach(ohneSchatten); return w; };
  leicht(WN.wichtel(k,sc,-9.3,-5.65,.15,{ tut:'haemmert', kleid:ROT, hose:GRUEN, haut:0, gr:1.0 }));
  leicht(WN.wichtel(k,sc,13.4,-11.6,-.45,{ tut:'winkt', kleid:GRUEN, haut:2, phase:1.4 }));
  leicht(WN.wichtel(k,sc,-13.9,1.35,.15,{ tut:'winkt', kleid:BLAU, hose:WEISS, haut:1, phase:.7, gr:.95 }));
  const traeger=(weg,tempo,start,o,f,band)=>{ const a=lebt(sc,weg[0][0],0,weg[0][1]); const w=leicht(WN.wichtel(k,a,0,0,Math.PI/2,Object.assign({ tut:'ruhig' },o)));
    const p=gruppe(w.g,0,.82,.52); WN.geschenk(p,0,0,0,.52,.46,.42,f,band); ohneSchatten(p); verschmelze(p); w.armL.rotation.x=w.armR.rotation.x=-1.05; laeufer(k,a,weg,tempo,start,7); };
  traeger([[-2.4,-8.6],[2.8,-8.4],[2.2,-7.1],[-2.2,-7.3]],1.0,0,{ kleid:GELB, hose:BLAU, haut:2, phase:2 },ROT,WEISS);
  traeger([[6.2,-1.4],[9.6,-1.0],[9.0,.9],[6.4,.7]],.8,4,{ kleid:LILA, hose:GRUEN, haut:3, phase:4.2 },BLAU,GOLD);

  /* ---------- Licht ---------- */
  flacker(k,-14.8,2.2,-10.0,0xff9a40,.55,11); flacker(k,-3.0,4.4,-8.6,0xffd090,.26,15); flacker(k,-12.0,4.2,4.0,0xffc878,.22,14); flacker(k,11.5,4.2,1.0,0xffc878,.22,14);

  return { tuer, start:[.6,1.4] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-11.6,-9.8],[-10.4,-8.0],[-4.8,-10.4],[.2,-10.6],[6.4,-9.2],[13.0,-9.4],[-16.2,-3.4],[-4.2,-4.8],[.4,-3.6],[9.0,-4.4],
  [15.4,-4.6],[-11.0,.2],[-5.6,.6],[14.6,2.4],[-16.2,6.0],[-6.2,6.6],[.6,8.8],[7.4,4.4],[13.4,8.2],[-13.0,9.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.2, z:-4.2, steh:[-7.8,-2.1], kasten:[4.8,1.8], treffer:[4.7,2.5,1.7], baue(g,k){ /* 1 Werkbank */
      box(g,4.6,.28,1.6,0xd8a868,0,1.24,0); box(g,4.64,.1,.12,HOLZ2,0,1.16,.78);
      [-2.0,2.0].forEach(x=>[-.55,.55].forEach(z=>box(g,.28,1.15,.28,HOLZ2,x,.57,z)));
      box(g,4.0,.14,1.2,HOLZ,0,.38,0); box(g,4.0,.22,.1,HOLZ2,0,.95,.62);
      [-.9,.9].forEach(x=>{ box(g,1.15,.36,.08,0xb87c40,x,.9,.72); ball(g,.09,GOLD,x,.9,.79); });
      /* Schraubstock */
      box(g,.5,.3,.6,0x5a6a7a,-1.85,1.52,.3); [.12,.5].forEach(z=>box(g,.62,.34,.14,METALL2,-1.85,1.8,z)); vorn(walze(g,.06,.55,METALL,-1.85,1.56,.8)); quer(walze(g,.035,.5,METALL,-1.85,1.56,1.05));
      /* Hammer */
      quer(walze(g,.07,.95,HOLZ,-.65,1.46,.42)).rotation.y=.25; box(g,.28,.26,.62,METALL2,-1.08,1.52,.52).rotation.y=.25;
      /* halbfertiges Holzauto */
      box(g,1.15,.34,.62,ROT,.45,1.68,-.15); box(g,.55,.36,.58,ROT,.28,2.02,-.15); box(g,.3,.22,.6,0xbfe8f0,.32,2.03,-.15); ball(g,.08,GELB,1.05,1.7,-.05);
      [.05,.85].forEach(x=>[.19,-.49].forEach(z=>{ vorn(walze(g,.2,.12,SCHWARZ,x,1.57,z)); vorn(walze(g,.08,.14,GOLD,x,1.57,z)); }));
      /* einzelnes Rad, Hobel, Leimtopf mit Pinsel, Nägel */
      walze(g,.2,.1,SCHWARZ,1.05,1.45,.5); walze(g,.08,.12,GOLD,1.05,1.46,.5);
      box(g,.75,.22,.28,HOLZ,1.75,1.5,.3); box(g,.2,.22,.18,HOLZ3,1.65,1.7,.3); ball(g,.13,HOLZ3,2.0,1.68,.3);
      rohr(g,.24,.2,.42,METALL,1.75,1.59,-.4,12); strich(g,[1.75,1.7,-.4],[2.05,2.35,-.45],.045,HELLHOLZ); ball(g,.08,CREME,1.75,1.82,-.4);
      [-.25,-.12,.0].forEach((a,i)=>box(g,.04,.04,.3,SILBER,a,1.41,.55).rotation.y=i*.4);
      /* Bretter unten */
      [0,1,2].forEach(i=>box(g,2.6-i*.3,.13,.34,[HELLHOLZ,0xc08c50,0xdab478][i],-.3+i*.2,.52+i*.13,.1)); } },
  { x:-9.0, z:-12.75, steh:[-9.0,-10.8], kasten:[4.6,1.2], treffer:[4.5,4.4,1.2], baue(g,k){ /* 2 Spielzeugregal */
      const W=0x9a5c2c, W2=0x6a3a18;
      box(g,4.4,4.0,.14,W2,0,2.0,-.5); [-2.2,2.2].forEach(x=>box(g,.18,4.1,1.15,W,x,2.05,0));
      [.15,1.45,2.75,4.05].forEach(y=>{ box(g,4.55,.14,1.15,W,0,y,0); box(g,4.55,.08,.06,GOLD,0,y,.58); });
      for(let i=0;i<9;i++) ball(g,.2,i%2?ROT:CREME,-1.92+i*.48,4.18,.35,1.2,.8,.7);
      /* großer Teddy */
      const t=gruppe(g,-1.25,1.52,.15);
      ball(t,.4,0xb8804a,0,.4,0,1,1.05,.85); ball(t,.22,0xe8c8a0,0,.36,.27,1,1.15,.6); ball(t,.33,0xb8804a,0,.9,.05); [-1,1].forEach(v=>{ ball(t,.14,0xb8804a,v*.26,1.12,0); ball(t,.07,0xe8c8a0,v*.27,1.12,.1); ball(t,.042,SCHWARZ,v*.11,.97,.35); ball(t,.16,0xb8804a,v*.38,.48,.15,.8,1.3,.8).rotation.z=v*.5; ball(t,.18,0xb8804a,v*.26,.12,.3,1,.8,1.3); ball(t,.09,0xe8c8a0,v*.26,.12,.53,1,1,.4); ball(t,.12,ROT,v*.14,.64,.34,1.3,.8,.5); });
      ball(t,.15,0xe8c8a0,0,.82,.33,1.1,.8,.7); ball(t,.055,SCHWARZ,0,.86,.44);
      /* Ball, Trommel, Ente */
      ball(g,.42,ROT,.05,1.94,.1); flachRing(ring(g,.42,.065,WEISS,.05,1.94,.1)); ball(g,.12,GELB,.05,2.32,.18,1,.5,1);
      walze(g,.46,.55,BLAU,1.35,1.8,.05); [1.54,2.08].forEach(y=>walze(g,.49,.09,GOLD,1.35,y,.05)); walze(g,.43,.04,CREME,1.35,2.13,.05); for(let i=0;i<6;i++) strich(g,[1.35+Math.cos(i*1.047)*.47,1.56,.05+Math.sin(i*1.047)*.47],[1.35+Math.cos(i*1.047+.52)*.47,2.06,.05+Math.sin(i*1.047+.52)*.47],.018,WEISS);
      /* oben: Ente, Puppe, Stapelringe */
      const e=gruppe(g,-1.35,2.82,.15); ball(e,.34,GELB,0,.3,0,1.25,.9,1); ball(e,.23,GELB,.26,.72,0); kegel(e,.1,.28,ORANGE,.55,.7,0).rotation.z=-Math.PI/2; [-1,1].forEach(v=>ball(e,.04,SCHWARZ,.4,.78,v*.15)); ball(e,.16,0xf0b820,-.1,.34,.3,1.4,.8,.4); kegel(e,.13,.3,GELB,-.45,.45,0).rotation.z=.9;
      const p=gruppe(g,0,2.82,.1); rohr(p,.12,.4,.62,LILA,0,.34,0,12); ball(p,.23,0xf0c8a0,0,.84,0); ball(p,.25,0xc86a20,0,.9,-.08); [-1,1].forEach(v=>{ ball(p,.1,0xc86a20,v*.28,.76,0); ball(p,.06,ROT,v*.28,.86,.04); ball(p,.032,SCHWARZ,v*.08,.86,.21); strich(p,[v*.14,.58,.05],[v*.4,.38,.15],.055,0xf0c8a0); });
      walze(g,.4,.1,HOLZ3,1.35,2.87,.1); walze(g,.05,1.0,HELLHOLZ,1.35,3.4,.1); [ROT,ORANGE,GELB,GRUEN,BLAU].forEach((f,i)=>flachRing(ring(g,.32-i*.045,.095,f,1.35,3.0+i*.18,.1))); ball(g,.11,ROT,1.35,3.94,.1);
      /* unten: Spielzeugauto und Segelboot */
      box(g,1.1,.34,.6,BLAU,-1.15,.58,.15); box(g,.55,.3,.56,BLAU,-1.28,.9,.15); box(g,.34,.2,.58,0xbfe8f0,-1.24,.9,.15); [-1.55,-.75].forEach(x=>{ vorn(walze(g,.18,.1,SCHWARZ,x,.4,.48)); vorn(walze(g,.07,.12,SILBER,x,.4,.49)); });
      ball(g,.45,ROT,.3,.55,.1,1.5,.65,.8); box(g,1.2,.1,.5,WEISS,.3,.66,.1); walze(g,.03,.6,HOLZ3,.3,.98,.1); box(g,.34,.42,.04,WEISS,.5,1.02,.1); box(g,.24,.28,.04,GELB,.14,.96,.1);
      WN.geschenk(g,1.55,.22,.15,.62,.55,.55,GRUEN,ROT,.2); } },
  { x:-3.4, z:3.5, steh:[-3.2,5.9], kasten:[5.6,1.8], treffer:[5.4,2.6,1.8], baue(g,k){ /* 3 Holzeisenbahn */
      /* Holzgleis */
      for(let x=-2.55;x<=2.6;x+=.42) box(g,.2,.08,1.5,HOLZ2,x,.04,0);
      [-.5,.5].forEach(z=>{ box(g,5.4,.12,.16,HELLHOLZ,0,.13,z); });
      const rad=(x,r)=>[-.56,.56].forEach(z=>{ vorn(walze(g,r,.16,0xe8c070,x,.19+r,z)); vorn(walze(g,r*.32,.2,HOLZ3,x,.19+r,z+(z>0?.02:-.02))); });
      /* Lok, Front nach rechts */
      box(g,2.1,.24,.95,HOLZ3,1.35,.6,0); quer(walze(g,.44,1.2,ROT,1.6,1.14,0)); [1.2,1.75].forEach(x=>{ const r=ring(g,.45,.045,GOLD,x,1.14,0); r.rotation.y=Math.PI/2; }); quer(walze(g,.34,.1,GOLD,2.24,1.14,0)); ball(g,.12,basis(0xfff2a0),2.31,1.14,0,.5,1,1);
      box(g,.85,1.15,1.0,BLAU,.65,1.3,0); box(g,1.05,.14,1.15,GOLD,.65,1.95,0); [-.51,.51].forEach(z=>box(g,.5,.45,.04,0xbfe8f0,.65,1.52,z));
      walze(g,.13,.42,SCHWARZ,1.9,1.72,0); walze(g,.21,.14,GOLD,1.9,1.98,0); ball(g,.17,GOLD,1.35,1.55,0,1,.8,1); kegel(g,.34,.42,GOLD,2.45,.45,0).rotation.z=-Math.PI/2;
      rad(.65,.34); rad(1.5,.24); rad(2.05,.24);
      /* zwei Anhänger */
      [[-.55,GRUEN,0],[-1.95,GELB,1]].forEach(([x,f,i])=>{ box(g,1.15,.2,.9,HOLZ3,x,.6,0); box(g,1.15,.5,.9,f,x,.93,0); box(g,1.2,.08,.95,HELLHOLZ,x,1.2,0); rad(x-.33,.22); rad(x+.33,.22); quer(walze(g,.06,.35,EISEN,x+.7,.6,0));
        if(i){ WN.geschenk(g,x,1.2,0,.7,.55,.6,ROT,WEISS,.15); }
        else { [-.32,0,.32].forEach((a,j)=>{ vorn(walze(g,.17,.7,[HOLZ,HELLHOLZ,HOLZ][j],x+a,1.38,0)); vorn(walze(g,.1,.74,CREME,x+a,1.38,0)); }); vorn(walze(g,.17,.7,HELLHOLZ,x-.16,1.66,0)); vorn(walze(g,.17,.7,HOLZ,x+.16,1.66,0)); } });
      const rauch=[0,1,2].map(i=>{ const b=lebt(g,1.9,2.2,0); ball(b,.17,0xf4f4f4,0,0,0); return b; });
      k.anim.push(t=>{ rauch.forEach((b,i)=>{ const u=(t*.4+i/3)%1; b.position.set(1.9-u*.6,2.12+u*.75,0); b.scale.setScalar(.5+Math.sin(u*Math.PI)*.8); }); }); } },
  { x:-13.4, z:3.1, steh:[-12.8,5.4], kasten:[3.9,1.9], treffer:[3.8,2.8,1.8], baue(g,k){ /* 4 Farbtöpfe */
      /* offene Farbdosen: blankes Blech, oben der Farbspiegel, wenige flache Farbläufe über den Rand */
      const dose=(x,z,r,h,f,laeufe)=>{ rohr(g,r,r,h,SILBER,x,h/2,z,22,true); walze(g,r*.97,.05,f,x,h-.07,z); flachRing(ring(g,r,.04,SILBER,x,h,z));
        laeufe.forEach(([w,l,b])=>{ const q=gedreht(g,x+Math.sin(w)*r,h,z+Math.cos(w)*r,w); box(q,b,l,.03,f,0,-l/2,.02); ball(q,b*.62,f,0,-l,.02,1,1,.2); ball(q,b*.8,f,0,.01,-.01,1,.35,.5); }); };
      dose(-1.15,-.15,.62,1.3,ROT,[[-.3,.62,.2],[.45,.24,.3]]); dose(.2,.15,.58,.92,BLAU,[[.15,.4,.34],[.95,.18,.14]]); dose(1.35,-.25,.54,1.15,GELB,[[-.6,.2,.26],[.35,.7,.16]]);
      /* flacher Pinsel: Stiel, Blechzwinge, eckiger Borstenkopf (zeigt entlang +y) */
      const pinsel=(x,y,z,kipp,f)=>{ const q=gruppe(g,x,y,z); q.rotation.z=kipp; box(q,.11,.75,.07,HELLHOLZ,0,.38,0); box(q,.34,.17,.11,METALL2,0,.83,0); box(q,.32,.22,.09,0xe8d4a8,0,1.02,0); box(q,.325,.14,.095,f,0,1.19,0); };
      pinsel(-1.2,1.0,-.2,.38,ROT); pinsel(1.4,.85,-.3,-.34,GELB); pinsel(-.95,1.0,-.35,-.15,GRUEN);
      /* ein Pinsel liegt quer über dem Rand der blauen Dose */
      pinsel(-.5,.99,.3,-Math.PI/2,BLAU);
      /* schräg angelehnter Deckel mit Farbrest */
      const d=gruppe(g,-1.0,.46,.66); d.rotation.x=-.42; vorn(walze(d,.47,.06,SILBER,0,0,0)); ring(d,.43,.035,METALL2,0,0,.04); vorn(walze(d,.3,.02,ROT,-.03,.02,.04));
      /* Farbpfütze am Boden */
      [[.75,.62,.34,.22],[1.1,.72,.24,.2],[.5,.74,.16,.12],[1.48,.56,.09,.08]].forEach(([x,z,a,b])=>{ ball(g,1,ORANGE,x,.025,z,a,.018,b); }); } },
  { x:3.6, z:-4.8, steh:[3.4,-2.6], kasten:[3.9,1.5], treffer:[3.8,3.2,1.5], baue(g,k){ /* 5 Schaukelpferd */
      const pf=lebt(g,0,0,0), p=gruppe(pf,0,0,0), F=0xf2e0bc, M=0x6a3a1c;
      [-.5,.5].forEach(z=>{ const R=3.2, w=1.1; const kufe=ring(p,R,.12,ROT2,0,R+.14,z,w); kufe.rotation.z=-Math.PI/2-w/2; [-1,1].forEach(v=>ball(p,.17,GOLD,v*R*Math.sin(w/2),R+.14-R*Math.cos(w/2),z)); });
      [-1.1,1.1].forEach(x=>box(p,.22,.12,1.1,ROT2,x,.36,0));
      [-1,1].forEach(v=>{ strich(p,[v*.65,1.4,.18],[v*1.12,.35,.46],.14,F); strich(p,[v*.65,1.4,-.18],[v*1.12,.35,-.46],.14,F); [-.46,.46].forEach(z=>ball(p,.16,M,v*1.12,.38,z)); });
      ball(p,.55,F,0,1.55,0,1.85,.92,.85);
      strich(p,[.7,1.65,0],[1.15,2.45,0],.27,F); ball(p,.33,F,1.22,2.55,0,1.05,1,.9); strich(p,[1.28,2.5,0],[1.78,2.22,0],.2,F); ball(p,.21,0xf8ecd4,1.8,2.2,0,1,.95,.95);
      [-1,1].forEach(v=>{ kegel(p,.1,.34,F,1.1,2.92,v*.17).rotation.x=v*.25; ball(p,.065,SCHWARZ,1.38,2.65,v*.27); ball(p,.04,SCHWARZ,1.96,2.24,v*.1); });
      [[1.0,2.86],[.82,2.66],[.7,2.43],[.58,2.2],[.46,2.0]].forEach(([x,y],i)=>ball(p,.2-i*.008,M,x,y,0,1,1.1,.75));
      ball(p,.14,M,1.33,2.87,0);
      /* Schwanz */
      strich(p,[-.9,1.75,0],[-1.45,1.55,0],.15,M); strich(p,[-1.45,1.55,0],[-1.6,.95,0],.12,M); ball(p,.16,M,-1.6,.9,0,1,1.5,1);
      /* Sattel, Zaumzeug */
      box(p,.85,.12,1.0,ROT,-.1,2.02,0); box(p,.9,.08,1.04,GOLD,-.1,1.96,0); ball(p,.2,ROT,-.5,2.12,0,.8,1,1.9); ball(p,.16,ROT,.28,2.12,0,.8,1.1,1.4);
      [-.5,.5].forEach(z=>{ box(p,.6,.55,.05,GRUEN,-.12,1.62,z); strich(p,[-.12,1.55,z*1.08],[-.12,1.0,z*1.14],.03,HOLZ3); ring(p,.14,.04,GOLD,-.12,.88,z*1.14); });
      [-1,1].forEach(v=>{ strich(p,[1.65,2.3,v*.21],[.28,2.15,v*.3],.032,ROT); ball(p,.07,GOLD,1.62,2.32,v*.2); }); const z=ring(p,.23,.035,ROT,1.58,2.34,0); z.rotation.y=Math.PI/2; z.rotation.x=.5;
      verschmelze(p);
      k.anim.push(t=>{ const a=Math.sin(t*1.7)*.07; pf.rotation.z=a; pf.position.x=-Math.sin(a)*.14; pf.position.y=Math.abs(a)*.12; }); } },
  { x:-2.7, z:HINTEN, wand:'hinten', steh:[-2.7,-11.1], kasten:[3.8,.9], treffer:[4.3,3.4,.9], trefferY:1.0, baue(g,k){ /* 6 Bauplan */
      const Y=2.75;
      box(g,4.1,3.0,.14,0xc08048,0,Y,.12); WN.tafel(g,planBild(),3.65,2.6,0,Y,.21);
      [-1,1].forEach(v=>{ box(g,4.35,.18,.24,HOLZ3,0,Y+v*1.45,.16); box(g,.18,3.05,.24,HOLZ3,v*2.05,Y,.16); });
      [-1,1].forEach(a=>[-1,1].forEach(b=>ball(g,.13,ROT,a*1.72,Y+b*1.18,.3)));
      /* Ablage mit zusammengerollten Plänen und Winkel */
      box(g,3.6,.14,.55,HOLZ2,0,Y-1.68,.35); [-1.4,1.4].forEach(a=>box(g,.14,.35,.35,HOLZ3,a,Y-1.9,.25));
      [[-.9,0],[-.75,.26],[-.55,.02]].forEach(([a,b],i)=>{ quer(walze(g,.14,1.3,[0x4a80c0,WEISS,0x6aa0d8][i],a,Y-1.46+b,.35)); quer(walze(g,.15,.1,ROT,a+.25,Y-1.46+b,.35)); });
      rohr(g,.18,.15,.4,BLAU,1.2,Y-1.4,.35,12); [[-.12,GELB],[.02,ROT],[.14,GRUEN]].forEach(([a,f])=>strich(g,[1.2,Y-1.3,.35],[1.2+a*1.6,Y-.8,.4],.035,f)); } },
  { x:14.3, z:-6.9, steh:[13.5,-4.9], r:.95, treffer:[1.9,4.1,1.7], baue(g,k){ /* 7 Nussknacker */
      walze(g,.92,.28,GRUEN,0,.14,0); flachRing(ring(g,.9,.06,GOLD,0,.28,0));
      [-1,1].forEach(v=>{ walze(g,.22,.55,SCHWARZ,v*.28,.55,0); ball(g,.24,SCHWARZ,v*.28,.4,.12,1,.65,1.4); walze(g,.2,.5,WEISS,v*.28,1.05,0); walze(g,.235,.07,GOLD,v*.28,.84,0); });
      rohr(g,.52,.58,1.2,ROT,0,1.9,0,18); walze(g,.575,.18,SCHWARZ,0,1.42,0); box(g,.28,.24,.08,GOLD,0,1.42,.57); box(g,.14,.9,.06,GOLD,0,1.96,.54);
      [1.7,1.98,2.26].forEach(y=>[-.2,.2].forEach(x=>ball(g,.075,GOLD,x,y,.51)));
      [-1,1].forEach(v=>{ ball(g,.22,GOLD,v*.56,2.45,0,1.25,.55,1.1); strich(g,[v*.62,2.35,0],[v*.78,1.65,.05],.16,BLAU); walze(g,.18,.12,WEISS,v*.78,1.65,.05); ball(g,.16,0xf0c8a0,v*.79,1.47,.07); });
      /* Kopf */
      walze(g,.4,.8,0xf4c8a0,0,2.9,0);
      [-1,1].forEach(v=>{ ball(g,.085,WEISS,v*.16,3.07,.36,1,1.1,.6); ball(g,.05,SCHWARZ,v*.16,3.06,.42); box(g,.24,.07,.07,SCHWARZ,v*.17,3.22,.4).rotation.z=-v*.18; ball(g,.07,0xf09080,v*.28,2.9,.31,1,1,.4); ball(g,.17,WEISS,v*.39,2.85,.02,.7,1.5,1); ball(g,.15,SCHWARZ,v*.15,2.82,.4,1.35,.5,.5).rotation.z=v*.25; });
      ball(g,.09,0xf0a888,0,2.92,.43);
      box(g,.52,.28,.12,0x7a1018,0,2.62,.39); box(g,.48,.08,.05,WEISS,0,2.73,.46); [-.12,0,.12].forEach(x=>box(g,.015,.08,.01,SCHWARZ,x,2.73,.49));
      /* hoher Hut mit Goldzier */
      walze(g,.48,.66,SCHWARZ,0,3.62,0); walze(g,.52,.1,GOLD,0,3.34,0); walze(g,.5,.07,ROT,0,3.97,0); ball(g,.15,GOLD,0,3.62,.47,1,1,.4); ball(g,.17,ROT,0,4.1,0,1,1.2,1);
      /* Unterkiefer mit Nuss, klappt auf und zu */
      const kiefer=lebt(g,0,2.55,.34); box(kiefer,.5,.2,.28,0xf4c8a0,0,-.12,.05); box(kiefer,.46,.07,.05,WEISS,0,-.03,.19); ball(kiefer,.19,WEISS,0,-.3,.24,1.5,1,.6); ball(kiefer,.12,WEISS,0,-.45,.26,1,1.1,.6);
      const nuss=ball(kiefer,.15,0x9a6430,0,.07,.2,1,1.1,1); flachRing(ring(kiefer,.15,.014,0x5a3414,0,.07,.2)).rotation.y=Math.PI/2;
      k.anim.push(t=>{ kiefer.position.y=2.55-Math.max(0,Math.sin(t*1.3))*.09; }); } },
  { x:11.7, z:2.9, steh:[11.3,5.3], kasten:[4.0,2.4], treffer:[3.9,3.1,2.2], baue(g,k){ /* 8 Bausteinkiste */
      const W=0xd09a58, W2=0x8a5424;
      box(g,3.1,.16,1.6,W2,0,.14,-.15); [-.93,.63].forEach(z=>box(g,3.1,1.1,.15,W,0,.72,z)); [-1.5,1.5].forEach(x=>box(g,.15,1.1,1.6,W,x,.72,-.15));
      [-1.5,1.5].forEach(x=>[-.93,.63].forEach(z=>box(g,.24,1.25,.24,W2,x,.72,z))); [.3,1.24].forEach(y=>box(g,3.2,.12,.08,W2,0,y,.72));
      /* Schild mit drei Klötzen vorn */
      box(g,1.5,.62,.07,CREME,0,.76,.73); box(g,.32,.32,.08,ROT,-.42,.66,.78); box(g,.32,.32,.08,BLAU,.42,.66,.78); box(g,.32,.32,.08,GRUEN,0,.88,.79);
      const klotz=(x,y,z,s,f,d)=>{ const q=gedreht(g,x,y,z,d||0); box(q,s,s,s,f,0,0,0); box(q,s*.55,s*.55,s+.02,CREME,0,0,0); box(q,s*.3,s*.3,s+.04,f,0,0,0); };
      box(g,2.85,.5,1.35,0x2a70a8,0,.85,-.15);
      [[-1.05,1.28,.2,.55,ROT,.3],[-.45,1.35,-.35,.6,GRUEN,-.4],[.2,1.25,.18,.52,GELB,.6],[.8,1.33,-.3,.62,BLAU,.15],[1.15,1.24,.25,.48,LILA,-.5],[-1.1,1.22,-.45,.48,GELB,.8],[-.1,1.7,-.2,.5,ORANGE,.2],[.62,1.74,.05,.42,ROT,-.7]].forEach(e=>klotz(...e));
      /* Turm mit Dach obendrauf, Säule, Brücke */
      klotz(-.75,1.85,-.1,.46,BLAU,.2); klotz(-.75,2.3,-.1,.42,GELB,-.15); kegel(g,.36,.48,GRUEN,-.75,2.75,-.1);
      walze(g,.2,.6,ROT,.2,2.1,-.25); ball(g,.2,GELB,.2,2.52,-.25);
      /* Klötze neben der Kiste */
      klotz(-1.78,.26,.65,.45,GRUEN,.5); klotz(1.75,.28,.55,.5,ROT,-.35); klotz(1.78,.74,.55,.4,GELB,.15); klotz(-.95,.23,1.03,.4,BLAU,-.6); klotz(.65,.22,1.05,.38,LILA,.35); walze(g,.18,.5,ORANGE,1.15,.26,1.0); kegel(g,.22,.36,BLAU,1.15,.68,1.0); } },
  { x:4.3, z:4.3, steh:[4.0,6.5], r:1.5, treffer:[2.9,3.0,2.9], baue(g,k){ /* 9 Kreisel-Tisch */
      walze(g,.75,.14,HOLZ3,0,.07,0); rohr(g,.2,.34,.9,HOLZ2,0,.55,0,14); ball(g,.3,HOLZ,0,.5,0,1,.7,1);
      walze(g,1.45,.18,0xd8a868,0,1.08,0); flachRing(ring(g,1.45,.09,ROT2,0,1.08,0));
      /* bauchiger Kreisel, Spitze bei y=0: Metallspitze, runder Bauch mit Farbringen, Stiel mit Knauf */
      const form=(q,r,f1,f2,f3)=>{ rohr(q,r*.34,.012,r*.5,METALL2,0,r*.25,0,14); ball(q,r,f1,0,r*.95,0,1,.78,1);
        [[.78,.86,f2],[1.02,1.0,f3],[1.34,.86,f2]].forEach(([y,w,f])=>flachRing(ring(q,r*w,r*.075,f,0,r*y,0)));
        walze(q,r*.12,r*.8,HOLZ3,0,r*2.02,0); ball(q,r*.2,f2,0,r*2.45,0);
        for(let i=0;i<3;i++){ const w=i*Math.PI*2/3; ball(q,r*.14,WEISS,Math.cos(w)*r*.82,r*1.38,Math.sin(w)*r*.82); } };
      const kreisel=(x,z,r,f1,f2,f3,tempo,phase)=>{ const a=lebt(g,x,1.18,z), q=gruppe(a,0,0,0);
        form(q,r,f1,f2,f3); verschmelze(q);
        k.anim.push(t=>{ q.rotation.y=t*tempo; a.rotation.z=Math.sin(t*2.1+phase)*.2; a.rotation.x=Math.cos(t*2.1+phase)*.2; }); };
      kreisel(-.45,-.15,.66,ROT,GOLD,BLAU,6,0); kreisel(.75,.55,.38,BLAU,GELB,WEISS,9,2); kreisel(.75,-.65,.44,GRUEN,ROT,GELB,7,4);
      /* ein ruhender Kreisel, umgekippt, mit Schnur */
      const u=gruppe(g,-.25,1.42,.95); u.rotation.z=1.9; const uq=gruppe(u,0,-.28,0); form(uq,.27,LILA,GELB,GRUEN);
      strich(g,[.15,1.2,1.0],[.45,1.2,1.15],.022,CREME); strich(g,[.45,1.2,1.15],[.2,1.2,1.3],.022,CREME); ball(g,.06,ROT,.17,1.21,1.31); } },
  { x:-14.8, z:-4.9, steh:[-14.0,-2.6], kasten:[4.0,1.7], treffer:[3.9,4.3,1.6], baue(g,k){ /* 10 Puppenhaus */
      const W=0xf4e4c8, DACH=0xc8362a;
      box(g,3.8,.22,1.5,0x6a3a1c,0,.11,0);
      box(g,3.3,2.7,.12,W,0,1.57,-.55); [-1.65,1.65].forEach(x=>box(g,.14,2.75,1.2,0x5a9ac8,x,1.58,0));
      [.28,1.55,2.88].forEach(y=>box(g,3.4,.12,1.22,HOLZ,0,y,0)); box(g,.1,2.6,1.1,0x5a9ac8,.15,1.58,-.02);
      /* Tapeten */
      box(g,1.65,1.1,.04,0xf4b8c0,-.77,.95,-.47); box(g,1.35,1.1,.04,0xf8e090,.9,.95,-.47); box(g,1.65,1.1,.04,0xb8e0b0,-.77,2.22,-.47); box(g,1.35,1.1,.04,0xc8d0f4,.9,2.22,-.47);
      /* unten links: Tisch, Stuhl, Teller */
      walze(g,.42,.07,HOLZ2,-.75,.82,.0); walze(g,.07,.45,HOLZ2,-.75,.57,0); walze(g,.16,.03,WEISS,-.75,.87,0); ball(g,.08,ROT,-.75,.93,0); box(g,.32,.07,.32,GRUEN,-1.35,.62,0); box(g,.07,.55,.32,GRUEN,-1.48,.85,0); [-1.45,-1.25].forEach(x=>box(g,.06,.28,.28,HOLZ3,x,.46,0));
      /* unten rechts: Herd mit Topf */
      box(g,.7,.62,.55,WEISS,1.05,.65,-.15); box(g,.44,.3,.04,SCHWARZ,1.05,.6,.14); walze(g,.2,.22,BLAU,1.05,1.07,-.15); ball(g,.05,GOLD,1.05,1.21,-.15);
      /* oben links: Bett mit Puppe */
      box(g,1.25,.3,.6,HOLZ2,-.75,1.8,-.1); box(g,1.15,.16,.58,ROT,-.62,2.02,-.1); box(g,.3,.16,.5,WEISS,-1.2,2.02,-.1); ball(g,.17,0xf0c8a0,-1.16,2.22,-.08); ball(g,.18,0x7a4a1e,-1.2,2.27,-.14); [-1,1].forEach(v=>ball(g,.025,SCHWARZ,-1.13+v*.06,2.24,.09)); box(g,.1,.65,.65,HOLZ3,-1.42,1.95,-.1);
      /* oben rechts: Sessel und Lampe */
      box(g,.55,.28,.5,LILA,.75,1.77,-.1); box(g,.55,.6,.15,LILA,.75,2.15,-.35); [-.32,.32].forEach(a=>box(g,.12,.4,.5,LILA,.75+a,1.9,-.1)); walze(g,.03,.7,GOLD,1.38,1.96,-.15); rohr(g,.13,.24,.25,basis(0xffe090),1.38,2.42,-.15,12);
      /* kleine Bilder an der Wand */
      [[-.35,2.48,BLAU],[-.8,1.2,GRUEN],[.55,1.22,ROT]].forEach(([x,y,f])=>{ box(g,.34,.28,.04,GOLD,x,y,-.43); box(g,.26,.2,.04,f,x,y,-.41); });
      /* Dach mit Giebelfenster und Schornstein */
      const giebel=new THREE.Shape(); giebel.moveTo(-1.65,2.92); giebel.lineTo(1.65,2.92); giebel.lineTo(0,4.15); giebel.lineTo(-1.65,2.92);
      const gm=new THREE.Mesh(new THREE.ExtrudeGeometry(giebel,{depth:.9,bevelEnabled:false}),mat(W)); gm.position.z=-.55; gm.castShadow=true; g.add(gm);
      [-1,1].forEach(v=>{ const d=gruppe(g,v*.93,3.59,0); d.rotation.z=-v*.645; box(d,2.34,.18,1.45,DACH,0,0,0); [-.75,-.25,.25,.75].forEach(a=>box(d,.07,.21,1.48,ROT2,a,0,0)); });
      box(g,.35,.7,.35,0x9a4a30,.95,3.95,-.1); box(g,.45,.12,.45,HOLZ3,.95,4.32,-.1); ball(g,.14,GOLD,0,4.28,.3);
      vorn(walze(g,.32,.08,HOLZ3,0,3.38,.37)); vorn(walze(g,.24,.1,basis(0xffe28a),0,3.38,.38)); box(g,.5,.05,.04,HOLZ3,0,3.38,.45); box(g,.05,.5,.04,HOLZ3,0,3.38,.45);
      /* Blumenkästchen */
      [-1,1].forEach(v=>{ box(g,.5,.18,.22,GRUEN,v*1.25,.31,.78); [-.15,0,.15].forEach((a,i)=>ball(g,.09,i%2?GELB:ROSA,v*1.25+a,.47,.78)); }); } }
];

/* kleine Teile der Gegenstände werfen keinen Schatten */
gegenstaende.forEach(d=>{ const alt=d.baue; d.baue=(g,k)=>{ alt(g,k); grossSchatten(g,.6); }; });

return { titel:'Die Wichtelwerkstatt', breite:B, tiefe:T, oben:['40,24,14','96,62,38','150,104,66'], baue, gegenstaende, verstecke };
})();

/* Raum 2: Die Weihnachtsbäckerei. Warme Backstube in Ziegelrot und Creme mit gekacheltem Boden, großem Kuppelofen,
   Fenstern mit Schneefall, Lichterketten, Tannen und backenden Wichteln.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: Lebkuchentür mit Zuckerguss und Süßigkeiten links hinten, dahinter ein verschneiter Weg. */
RAEUME3D.weihnachten[1] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, ORANGE, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, SCHNEE, TANNE, TANNE2 } = WN;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=-8.9;                      /* Mitte der Lebkuchentür */
const ZIEGEL=0xb4523a, ZIEGEL2=0x8e3a28, ZIEGELHELL=0xd0704c, FUGE=0xe8d4bc, LEB=0xb06a2e, LEB2=0x8a4c1c, LEB3=0xc8843e,
  GUSS=0xfffaf0, TEIG=0xf2d89c, TEIG2=0xe0be78, KUPFER=0xc8703a, KUPFER2=0x9a4e24, KAKAO=0x5a2a12, KEKS=0xd0903c, ZIMT=0x9a5424,
  SACK=0xe8d4a8, SACK2=0xc4a870, MEHL=0xfffcf2, KRUSTE=0xeab45c, KRUSTE2=0xf2c674, KRUME=0xfff0c4;
const BUNT=[ROT,GRUEN,BLAU,GELB,0x9a52c0,0xf07a9a];

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const durch=(f,o)=>basis(f,{ transparent:true, opacity:o, depthWrite:false });
/* halbe Scheibe (Bogen oben), Blick nach +z, gerade Kante unten bei y */
function halb(par,r,d,farbe,x,y,z){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d,28,1,false,Math.PI/2,Math.PI),typeof farbe==='number'?mat(farbe):farbe);
  m.rotation.x=Math.PI/2; m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; par.add(m); return m;
}
/* Herz, flach in der x-y-Ebene (Blick nach +z) */
function herz(par,x,y,z,r,farbe,tief){
  const g=gruppe(par,x,y,z), t=tief||.4;
  [-1,1].forEach(v=>flach(walze(g,r*.62,r*t,farbe,v*r*.44,r*.18,0)));
  const q=box(g,r*1.24,r*1.24,r*t*.96,farbe,0,-r*.24,0); q.rotation.z=Math.PI/4;
  return g;
}
/* Lebkuchen-Figur, flach in der x-y-Ebene */
function lebmann(par,x,y,z,s,farbe){
  const g=gruppe(par,x,y,z), c=farbe||LEB; g.scale.setScalar(s);
  flach(walze(g,.24,.1,c,0,.42,0)); flach(walze(g,.27,.09,c,0,.04,0));
  strich(g,[-.46,.14,0],[.46,.14,0],.09,c); [-1,1].forEach(v=>{ ball(g,.09,c,v*.47,.14,0,1,1,.6); strich(g,[v*.1,-.08,0],[v*.3,-.45,0],.11,c); ball(g,.11,c,v*.3,-.45,0,1,1,.6); ball(g,.04,GUSS,v*.09,.47,.07); });
  [.12,-.05].forEach((h,i)=>ball(g,.055,i?GRUEN:ROT,0,h,.07)); box(g,.18,.035,.03,GUSS,0,.34,.07);
  return g;
}

/* ---------- Bilder (ohne Wörter) ---------- */
/* Rezepttafel: Kreidebilder Ähren, Eier, Milch, Schüssel mit Besen, Herzkeks, Uhr, Zahlen */
function rezeptBild(){
  return bild(512,400,(g)=>{ g.fillStyle='#2a4a3a'; g.fillRect(0,0,512,400);
    for(let i=0;i<90;i++){ g.fillStyle='rgba(255,255,255,.035)'; g.fillRect(zufall()*480,zufall()*385,10+zufall()*40,3+zufall()*9); }
    const W='#f8faf2'; g.strokeStyle=W; g.fillStyle=W; g.lineWidth=7; g.lineCap='round'; g.lineJoin='round';
    const linie=p=>{ g.beginPath(); p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])); g.stroke(); };
    const oval=(x,y,a,b,w)=>{ g.beginPath(); g.ellipse(x,y,a,b,w||0,0,7); g.stroke(); };
    /* Ähre */
    g.strokeStyle='#f4d060'; linie([[80,140],[80,48]]); [0,1,2,3].forEach(i=>{ oval(64,60+i*20,9,15,-.6); oval(96,60+i*20,9,15,.6); }); oval(80,38,8,14);
    g.strokeStyle=W; oval(228,96,27,38); oval(286,106,23,32,.35);
    linie([[390,140],[390,82],[404,62],[404,38],[440,38],[440,62],[454,82],[454,140],[390,140]]); g.fillStyle='#a8d8f8'; g.fillRect(397,100,50,34);
    g.fillStyle=W; g.font='700 54px Andika, Arial, sans-serif'; g.textBaseline='middle'; g.textAlign='center';
    g.fillText('3',80,178); g.fillText('2',250,178); g.fillText('1',422,178);
    linie([[140,96],[170,96]]); linie([[155,81],[155,111]]); linie([[330,96],[360,96]]); linie([[345,81],[345,111]]);
    /* Schüssel mit Schneebesen, Pfeil, Herzkeks */
    g.beginPath(); g.arc(100,266,64,0,Math.PI); g.closePath(); g.stroke(); linie([[108,276],[158,214]]); oval(96,290,13,26,.65);
    g.strokeStyle='#f4d060'; linie([[190,288],[244,288]]); linie([[226,270],[246,288],[226,306]]);
    g.strokeStyle='#f8a8b8'; g.beginPath(); g.moveTo(312,332); g.bezierCurveTo(236,280,268,220,312,262); g.bezierCurveTo(356,220,388,280,312,332); g.stroke();
    /* Uhr */
    g.strokeStyle=W; oval(436,284,46,46); linie([[436,284],[436,254]]); linie([[436,284],[458,296]]);
    g.fillStyle='#f06a60'; [296,312,328].forEach((x,i)=>{ g.beginPath(); g.arc(x,276+(i%2)*14,6,0,7); g.fill(); });
    g.strokeStyle='rgba(255,255,255,.65)'; linie([[40,364],[210,364]]); linie([[252,364],[472,364]]); });
}
function laeuferBild(grund){
  return bild(512,128,(g)=>{ g.fillStyle=grund||'#9a2a22'; g.fillRect(0,0,512,128);
    g.fillStyle='#f4e6c8'; g.fillRect(0,10,512,9); g.fillRect(0,109,512,9); g.fillStyle='#2c6a44'; g.fillRect(0,25,512,10); g.fillRect(0,93,512,10);
    g.fillStyle='#f4e6c8'; for(let i=0;i<16;i++){ const x=16+i*32; g.beginPath(); g.moveTo(x,50); g.lineTo(x+11,64); g.lineTo(x,78); g.lineTo(x-11,64); g.fill(); } });
}

/* ---------- Ausgang: Lebkuchentür ---------- */
function baueTuer(k,sc,hinten){
  /* verschneiter Weg hinter der Wand */
  const n=gruppe(hinten,AX,0,HINTEN);
  hell(box(n,14,.06,8.4,SCHNEE,0,-.03,-4.7));
  hell(box(n,2.3,.03,8.2,0xc8d8ee,0,.012,-4.7));
  for(let i=0;i<9;i++) [-1,1].forEach(v=>{ if(i<(v<0?4:2)) return; ball(n,.26,SCHNEE,v*(1.4+(i%2)*.14),.02,-.8-i*.85,1.3,.7,1.2); }); /* vorn bleibt Platz für das Türblatt */
  for(let i=0;i<7;i++) hell(ball(n,.2,0x9ab0d4,(i%2?-.35:.35),.025,-1.1-i*.9,.8,.1,1.3));
  [[-3.7,-3.0,3.0],[3.0,-4.2,3.4],[-3.6,-6.3,3.8],[2.4,-6.8,2.6],[-1.7,-7.4,2.2],[5.0,-2.4,2.8],[-5.2,-2.6,2.6]].forEach(([x,z,h])=>WN.tanne(n,x,z,h,{ schnee:true }));
  [[-1.45,-5.4],[1.75,-4.8]].forEach(([x,z])=>{ walze(n,.07,1.7,EISEN,x,.85,z); WN.laterne(n,x,1.7,z,1.15); });
  const himmel=new THREE.Mesh(new THREE.PlaneGeometry(14,6.4),basis(0xffffff,{map:WN.winterBild({mondX:300})})); himmel.position.set(0,3.2,-8.7); n.add(himmel);
  const schnee=gruppe(hinten,0,0,0); WN.schneefall(k,schnee,AX-3.2,AX+3.2,0,4.6,HINTEN-8.0,HINTEN-.9,70);
  verschmelze(n); ohneSchatten(n);
  /* Rahmen aus Lebkuchen mit Zuckerguss und Bonbons */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(v=>{ box(r,.62,4.2,.34,LEB3,v*2.01,2.1,.15);
    for(let i=0;i<9;i++){ const w=box(r,.09,.34,.05,GUSS,v*1.8+(i%2?.07:-.07),.25+i*.47,.34); w.rotation.z=(i%2?1:-1)*.45; }
    /* große Zuckerstangen */
    WN.zuckerstange(r,v*2.55,0,.42,3.9,v<0?0:Math.PI);
    [.62,1.55,2.48,3.41].forEach((y,i)=>{ ball(r,.17,BUNT[(i+(v>0?2:0))%6],v*2.07,y,.36,1,1,.7); ball(r,.05,WEISS,v*2.07-.05,y+.06,.48); }); });
  const giebel=halb(r,2.45,.34,LEB3,0,4.18,.16); giebel.scale.z=.52;
  box(r,5.0,.2,.42,GUSS,0,4.22,.2);
  for(let i=0;i<15;i++) ball(r,.12,GUSS,-2.24+i*.32,4.08-(i%2)*.06,.38,1,1.2+(i%3)*.3,.6);
  for(let i=0;i<=14;i++){ const a=Math.PI*i/14, x=Math.cos(a)*2.43, y=4.2+Math.sin(a)*2.43*.52; ball(r,.17,GUSS,x,y,.26); if(i%2) ball(r,.17,BUNT[((i-1)/2)%6],Math.cos(a)*2.0,4.2+Math.sin(a)*2.0*.52,.37,1,1,.65); }
  herz(r,0,4.74,.4,.34,GUSS,.35); herz(r,0,4.74,.47,.24,ROT,.45);
  box(r,3.7,.08,.8,0xd8b890,0,.04,.35);
  verschmelze(r); ohneSchatten(r);
  /* Türblatt, dreht sich um die linke Kante nach hinten */
  const f=gruppe(hinten,AX-1.68,0,HINTEN-.12); f.userData.lebendig=true;
  const M=1.68;
  box(f,3.36,4.14,.16,LEB,M,2.09,0);
  [[.14,.14],[3.22,.14],[.14,4.0],[3.22,4.0]].forEach(([x,y])=>ball(f,.13,GUSS,x,y,.1,1,1,.6));
  [.16,3.2].forEach(x=>box(f,.09,3.84,.05,GUSS,x,2.07,.1)); [.16,3.98].forEach(y=>box(f,3.05,.09,.05,GUSS,M,y,.1));
  /* Zuckerguss-Wellen */
  [.72,3.62].forEach(y=>{ for(let i=0;i<8;i++){ const w=box(f,.46,.08,.05,GUSS,.43+i*.36,y,.11); w.rotation.z=(i%2?1:-1)*.5; } });
  lebmann(f,M,1.72,.17,1.15,0xdc9c52);
  [[.65,2.55],[2.71,2.55]].forEach(([x,y])=>{ herz(f,x,y,.11,.34,GUSS,.28); herz(f,x,y,.15,.24,ROT,.4); });
  [[.62,1.45,GRUEN],[2.74,1.45,BLAU],[.62,.36,GELB],[1.68,.36,ROT],[2.74,.36,0x9a52c0]].forEach(([x,y,c])=>{ ball(f,.2,c,x,y,.1,1,1,.6); ball(f,.06,WEISS,x-.06,y+.07,.23); ring(f,.23,.035,GUSS,x,y,.1); });
  ball(f,.15,GOLD,2.98,2.05,.2); ring(f,.17,.035,KUPFER2,2.98,2.05,.11);
  const schloss=WN.zahlenschloss(f,M,3.05,.24); schloss.scale.setScalar(1.35); schloss.userData.lebendig=true; verschmelze(schloss);
  verschmelze(f);
  const glanz=schein(hinten,'rgba(255,225,110,.4)',AX,2.2,HINTEN+.9,1.2);
  const draussen=schein(hinten,'rgba(170,200,255,.4)',AX,1.8,HINTEN-3.0,4.6); draussen.visible=false;
  k.kasten(AX,-13.1,5.6,.9);
  return ausgang(k,{ name:'Lebkuchentür', einfach:'Tür aus Lebkuchen', steh:[AX,-11.15], durch:[AX,-16.6],
    treffer:{x:AX,y:2.3,z:-12.9,b:4.4,h:4.6,t:.9}, schildOben:[AX,5.7,-12.3], glanz:[AX,2.1,-12.6], losNach:1.5, blick:{pitch:.52,zoom:1},
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.88)), w=a*a*(3-2*a);
      f.rotation.y=w*1.72; schloss.visible=a<.3; glanz.visible=auf<.05; draussen.visible=a>.15; } });
}

/* Lichterkette wie WN.lichterkette, hier eigenständig (die Rasterprüfung verträgt den Rückgabewert von strich nicht) */
const LICHT=[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff];
function lichter(k,par,ketten){
  const farben=LICHT.map(c=>new THREE.MeshBasicMaterial({color:c}));
  const g=gruppe(par,0,0,0);
  ketten.forEach(([a,b,durchhang,m])=>{ const P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*durchhang,a[2]+(b[2]-a[2])*t]; let alt=P(0);
    for(let i=1;i<=m;i++){ const p=P(i/m); strich(g,alt,p,.018,0x1c3020); alt=p; }
    for(let i=0;i<m;i++){ const p=P((i+.5)/m); ball(g,.09,farben[i%4],p[0],p[1]-.09,p[2],.8,1.15,.8); } });
  WN.sparsam(g); ohneSchatten(g);
  const C=new THREE.Color(); k.anim.push(t=>{ farben.forEach((f,i)=>{ C.set(LICHT[i]); f.color.copy(C).multiplyScalar(.82+.18*Math.sin(t*2.2+i*1.7)); }); });
}

/* ---------- Wandschmuck ---------- */
/* gekachelter Sockel und Zuckerguss-Borte; seite 0 = Rückwand, -1 links, 1 rechts */
function wandrahmen(par,seite,kachel){
  const sockel=(x,z,w,d)=>WN.mauer(par,kachel,w,1.5,d,x,.75,z);
  if(!seite){ const l=AX-1.7, r=AX+1.7; sockel((-B/2+l)/2,HINTEN+.04,l+B/2,.08); sockel((r+B/2)/2,HINTEN+.04,B/2-r,.08); }
  else sockel(seite*(B/2-.04),0,.08,T);
  const g=gruppe(par,0,0,0);
  if(!seite){ [[-B/2,AX-1.7],[AX+1.7,B/2]].forEach(([a,b])=>box(g,b-a,.16,.2,ZIEGEL2,(a+b)/2,1.56,HINTEN+.08));
    box(g,B,.55,.14,ZIEGEL,0,H-.2,HINTEN+.07);
    for(let x=-17.6;x<18;x+=.8){ ball(g,.3,Math.round((x+17.6)/.8)%2?ZIEGEL:GUSS,x,H-.52,HINTEN+.08,1.2,1,.28); } }
  else { const X=seite*(B/2-.08); box(g,.2,.16,T,ZIEGEL2,X,1.56,0); box(g,.14,.55,T,ZIEGEL,X,H-.2,0);
    for(let i=0;i<34;i++) ball(g,.3,i%2?ZIEGEL:GUSS,X,H-.52,-13.1+i*.8,.28,1,1.2); }
  verschmelze(g); ohneSchatten(g);
}
/* Kranz aus Tannengrün mit Schleife */
function kranz(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  ring(g,.55,.17,TANNE,0,0,.16);
  for(let i=0;i<14;i++){ const a=i*Math.PI/7; ball(g,.17,i%2?TANNE2:TANNE,Math.cos(a)*.57,Math.sin(a)*.57,.22,1,1,.6); if(i%2) ball(g,.07,i%4===1?ROT:GOLD,Math.cos(a+.2)*.55,Math.sin(a+.2)*.55,.37); }
  [-1,1].forEach(v=>{ const s=ball(g,.2,ROT,v*.2,-.55,.38,1.2,.7,.35); s.rotation.z=v*.4; strich(g,[0,-.55,.38],[v*.22,-1.0,.34],.055,ROT); }); ball(g,.1,ROT2,0,-.55,.42);
}
/* Stange mit Kupferpfannen und Kellen */
function pfannen(par,x,y,z,dreh,breit){
  const g=gedreht(par,x,y,z,dreh);
  quer(walze(g,.05,breit,EISEN,0,.75,.28)); [-1,1].forEach(v=>strich(g,[v*breit/2,.75,0],[v*breit/2,.75,.28],.05,EISEN));
  const n=Math.floor(breit/.85);
  for(let i=0;i<n;i++){ const a=-breit/2+(i+.5)*breit/n, r=[.36,.27,.31][i%3];
    strich(g,[a,.76,.3],[a,.3,.3],.04,i%3===1?HOLZ2:KUPFER2);
    if(i%3===1){ ball(g,.14,KUPFER,a,.13,.3,1,1.2,.55); }
    else { flach(walze(g,r,.14,KUPFER,a,.32-r,.26)); flach(walze(g,r*.74,.16,KUPFER2,a,.32-r,.27)); } }
}
/* Brezeln und Orangenscheiben an Bändern (ohne Sterne) */
function gehaenge(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  [[-.55,0],[0,-.45],[.55,-.1]].forEach(([a,h],i)=>{ strich(g,[a,.9,.2],[a,h+.2,.2],.018,ROT);
    if(i===1){ flach(walze(g,.24,.07,ORANGE,a,h,.2)); flach(walze(g,.18,.09,0xf8b050,a,h,.2)); for(let j=0;j<3;j++) box(g,.34,.025,.02,0xfce0b0,a,h,.26).rotation.z=j*Math.PI/3; }
    else herz(g,a,h,.2,.27,LEB,.4); });
  strich(g,[-.8,.9,.2],[.8,.9,.2],.05,HOLZ2);
}

/* ---------- Deko am Boden (keine Säcke, Bleche, Gewürzgläser, Rührschüsseln) ---------- */
function holzstapel(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [4,3,2].forEach((n,r)=>{ for(let i=0;i<n;i++){ const a=-(n-1)*.23+i*.46; flach(walze(g,.22,.9,0x7a4e2a,a,.23+r*.38,0)); flach(walze(g,.165,.92,0xe0b878,a,.23+r*.38,0)); flach(walze(g,.06,.94,0xb88848,a,.23+r*.38,0)); } });
  [-1,1].forEach(v=>box(g,.12,1.25,.5,HOLZ3,v*1.03,.62,0));
  if(Math.abs(Math.sin(dreh||0))>.5) k.kasten(x,z,1.1,2.3); else k.kasten(x,z,2.3,1.1);
}
/* Anrichte mit Torte, Äpfeln, Milchkrug; lokal Blick nach +z */
function anrichte(k,par,x,z,dreh,lang){
  const g=gedreht(par,x,0,z,dreh);
  box(g,lang,1.15,1.1,0xf2e2c4,0,.575,0); box(g,lang+.16,.14,1.26,HOLZ,0,1.22,0); box(g,lang+.02,.16,1.14,ZIEGEL2,0,.08,0);
  const n=Math.round(lang/1.4); for(let i=0;i<n;i++){ const a=-lang/2+(i+.5)*lang/n; box(g,lang/n-.22,.78,.05,ZIEGEL,a,.64,.56); box(g,lang/n-.52,.5,.07,ZIEGELHELL,a,.64,.57); ball(g,.07,GOLD,a,.92,.63); }
  /* Torte auf Fuß */
  const t=-lang/2+.8; walze(g,.14,.28,WEISS,t,1.43,0); walze(g,.62,.07,WEISS,t,1.6,0); walze(g,.5,.28,LEB3,t,1.77,0); walze(g,.52,.08,GUSS,t,1.95,0); walze(g,.34,.24,0xf6b0c0,t,2.1,0); walze(g,.36,.06,GUSS,t,2.24,0);
  for(let i=0;i<8;i++){ const w=i*.785; ball(g,.07,ROT,t+Math.cos(w)*.42,2.02,Math.sin(w)*.42); } ball(g,.1,ROT,t,2.34,0);
  /* Obstkiste */
  box(g,1.0,.28,.75,HOLZ2,0,1.43,0); [[-.3,.1],[.02,.18],[.32,.06],[-.15,-.18],[.2,-.2],[.02,0]].forEach(([a,c],i)=>ball(g,.19,i%3?ROT:ORANGE,a,1.62+(i===5?.18:0),c));
  /* Krug */
  const m=lang/2-.7; rohr(g,.2,.3,.7,BLAU,m,1.64,0,14); rohr(g,.25,.19,.2,BLAU,m,2.08,0,14); ring(g,.21,.05,0x2a5a98,m+.3,1.72,0); [1.55,1.72].forEach(y=>flach(ring(g,.28-(y-1.55)*.2,.025,WEISS,m,y,0)));
  if(Math.abs(Math.sin(dreh||0))>.5) k.kasten(x,z,1.4,lang+.3); else k.kasten(x,z,lang+.3,1.4);
}
/* Geschirrschrank mit Tellern und Tassen */
function geschirrschrank(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,3.0,1.2,1.0,HOLZ,0,.6,0); box(g,3.16,.14,1.14,HOLZ2,0,1.26,0); [-.74,.74].forEach(a=>{ box(g,1.25,.86,.05,HELLHOLZ,a,.62,.52); herz(g,a,.68,.57,.2,ZIEGEL,.3); });
  box(g,3.0,2.1,.14,ZIEGEL2,0,2.35,-.42); [-1.45,1.45].forEach(a=>box(g,.14,2.1,.6,HOLZ,a,2.35,-.2)); [2.2,3.1].forEach(y=>box(g,2.9,.09,.55,HOLZ,0,y,-.2)); box(g,3.24,.2,.75,HOLZ2,0,3.48,-.18);
  [-1.0,-.33,.34,1.01].forEach((a,i)=>{ flach(walze(g,.3,.06,WEISS,a,2.57,-.3)); flach(walze(g,.19,.08,i%2?BLAU:ROT,a,2.57,-.3));
    rohr(g,.18,.13,.28,i%2?ROT:WEISS,a,3.3,-.15,10); ring(g,.09,.025,i%2?ROT:WEISS,a+.19,3.3,-.15);
    rohr(g,.19,.14,.26,i%2?WEISS:GRUEN,a,1.47,.05,10); });
  if(Math.abs(Math.sin(dreh||0))>.5) k.kasten(x,z,1.2,3.3); else k.kasten(x,z,3.3,1.2);
}
/* runder Brotlaib mit hellem Kreuzschnitt, Unterkante bei y */
function laib(par,x,y,z,r,farbe){
  ball(par,r,farbe||KRUSTE,x,y+r*.6,z,1,.62,1);
  [-1,1].forEach(v=>{ const q=gruppe(par,x,y+r*1.2,z); q.rotation.y=v*Math.PI/4; box(q,r*1.2,.045,r*.2,KRUME,0,0,0); [-1,1].forEach(e=>box(q,r*.34,.045,r*.17,KRUME,e*r*.7,-r*.09,0).rotation.z=-e*.5); });
}
/* offenes Brotregal: unten Brötchen in Körben, in der Mitte runde Laibe, oben Baguettes */
function brotregal(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [-1.35,1.35].forEach(a=>[-.4,.4].forEach(c=>box(g,.14,2.9,.14,HOLZ3,a,1.45,c)));
  [.5,1.35,2.2].forEach(y=>box(g,2.85,.1,.95,HOLZ,0,y,0));
  /* Brötchenkörbe */
  [-.65,.65].forEach(a=>{ box(g,1.12,.06,.78,0x9a6428,a,.58,0); [-1,1].forEach(v=>{ box(g,1.18,.24,.07,0xb87c34,a,.7,v*.4); box(g,.07,.24,.82,0xb87c34,a+v*.56,.7,0); box(g,1.22,.05,.1,HELLHOLZ,a,.83,v*.4); });
    for(let i=-2;i<=2;i++) box(g,.05,.24,.03,HELLHOLZ,a+i*.22,.7,.445);
    [[-.32,-.15],[0,-.17],[.32,-.14],[-.17,.17],[.18,.18],[0,.02]].forEach(([u,c],i)=>{ const y=i===5?.98:.8; ball(g,.17,i%2?KRUSTE:KRUSTE2,a+u,y,c,1,.75,1); box(g,.2,.035,.05,KRUME,a+u,y+.13,c).rotation.y=.5+i; }); });
  [-.82,.0,.82].forEach((a,i)=>laib(g,a,1.4,.04,.37,i===1?KRUSTE2:KRUSTE));
  /* Baguettes */
  [[-.62,2.36,.22],[.68,2.36,.2],[-.55,2.36,-.2],[.62,2.36,-.2],[.02,2.58,.0]].forEach(([a,y,c],i)=>{ ball(g,.13,i%2?KRUSTE:KRUSTE2,a,y,c,4.8,1,1);
    [-.33,-.11,.11,.33].forEach(u=>box(g,.07,.035,.24,KRUME,a+u,y+.125,c).rotation.y=.75); });
  box(g,2.95,.12,1.0,HOLZ2,0,2.94,0);
  if(Math.abs(Math.sin(dreh||0))>.5) k.kasten(x,z,1.15,3.0); else k.kasten(x,z,3.0,1.15);
}
function hocker(k,par,x,z,farbe){
  [-1,1].forEach(a=>[-1,1].forEach(b=>strich(par,[x+a*.32,0,z+b*.32],[x+a*.22,.7,z+b*.22],.06,HOLZ3)));
  walze(par,.4,.14,farbe,x,.76,z); k.kreis(x,z,.42);
}
/* runder Tisch mit Törtchen-Etagere */
function toertchentisch(k,par,x,z,tuch){
  walze(par,.5,.08,HOLZ3,x,.05,z); walze(par,.13,1.0,HOLZ2,x,.55,z); walze(par,1.05,.1,HOLZ,x,1.07,z);
  rohr(par,1.07,1.18,.34,tuch,x,.95,z,22,true); walze(par,1.06,.03,tuch,x,1.135,z); flach(ring(par,1.07,.045,GUSS,x,1.12,z));
  walze(par,.04,1.1,GOLD,x,1.7,z); ball(par,.09,GOLD,x,2.28,z);
  [[1.3,.68,7],[1.85,.42,4]].forEach(([y,r,n],e)=>{ walze(par,r,.05,WEISS,x,y,z); for(let i=0;i<n;i++){ const a=i*Math.PI*2/n+e, px=x+Math.cos(a)*r*.72, pz=z+Math.sin(a)*r*.72;
    rohr(par,.14,.1,.18,[ROT,GRUEN,BLAU][i%3],px,y+.11,pz,8); ball(par,.15,[GUSS,0xf6b0c0,0x8a5030][(i+e)%3],px,y+.24,pz,1,.75,1); ball(par,.045,ROT,px,y+.38,pz); } });
  k.kreis(x,z,1.15);
}
function obstkisten(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [[-.6,0,ROT],[.6,0,ORANGE],[0,.6,0x8ac83a]].forEach(([a,y,f])=>{ [.1,.35,.55].forEach(h=>{ [-.45,.45].forEach(c=>box(g,1.1,.14,.08,HELLHOLZ,a,y+h,c)); [-.52,.52].forEach(v=>box(g,.08,.14,.9,HOLZ,a+v,y+h,0)); });
    box(g,1.0,.08,.85,HOLZ2,a,y+.05,0); [-.3,0,.3].forEach((u,i)=>[-.22,.22].forEach((c,j)=>ball(g,.17,f,a+u,y+.55+((i+j)%2)*.07,c))); });
  if(Math.abs(Math.sin(dreh||0))>.5) k.kasten(x,z,1.1,2.4); else k.kasten(x,z,2.4,1.1);
}
/* Eierkorb auf Schemel und Butterfass */
function butterfass(k,par,x,z){
  rohr(par,.42,.55,1.3,HOLZ,x,.65,z,14); [.18,.65,1.14].forEach(y=>flach(ring(par,.55-y*.1,.045,EISEN,x,y,z))); walze(par,.45,.08,HOLZ2,x,1.33,z); walze(par,.06,.95,HELLHOLZ,x,1.82,z); quer(walze(par,.08,.5,HOLZ3,x,2.28,z));
  k.kreis(x,z,.58);
}

/* Wichtel mit Schürze; fest, wenn er steht */
function baecker(k,par,x,z,dreh,o,fest){
  const w=WN.wichtel(k,par,x,z,dreh,Object.assign({ muetze:WEISS },o));
  const s=gruppe(w.g,0,0,0); box(s,.34,.44,.05,WEISS,0,.78,.315).rotation.x=-.13; box(s,.16,.13,.03,ROT,0,.74,.355).rotation.x=-.13; verschmelze(s); ohneSchatten(s);
  if(fest) k.kreis(x,z,.42);
  return w;
}

/* Holzschemel mit Trittfläche in Höhe h */
function schemel(par,x,z,h){
  const g=gruppe(par,x,0,z);
  [-1,1].forEach(a=>[-1,1].forEach(b=>strich(g,[a*.34,0,b*.3],[a*.26,h-.06,b*.22],.05,HOLZ3)));
  box(g,.7,.1,.62,HOLZ,0,h-.05,0); if(h>.8) [-1,1].forEach(b=>box(g,.62,.07,.07,HOLZ2,0,h*.45,b*.27));
  verschmelze(g);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const fl=WN.fliesenBild('#b65a40','#ecd6b6','#8a6450');
  const h=WN.huelle(k,{ B,T,H, dunkel:0x2a120c, himmelLicht:0xffe8cc, grund:0x8a5440, staerke:.74, sonne:0xffd8a8, sonneStaerke:.36,
    wandBild:WN.putzBild('#f2dcb4'), bodenBild:fl, bodenWdh:[B/11,T/11], leiste:ZIEGEL2, sockel:0, oeffnung:{x:AX,b:3.4,h:4.2} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  const tuer=baueTuer(k,sc,hinten);

  /* ---------- Wände ---------- */
  const kachel=WN.fliesenBild('#d8744a','#f8ead0','#fff6e8');
  wandrahmen(hinten,0,kachel); wandrahmen(links,-1,kachel); wandrahmen(rechts,1,kachel);
  [[-15.3,2.5],[6.55,2.0],[15.0,2.6]].forEach(([x,w],i)=>ohneSchatten(WN.schneefenster(k,hinten,x,3.55,HINTEN,0,{ w, h:1.75, rahmen:ZIEGEL2, mondX:[420,90,260][i] })));
  const dh=gruppe(hinten,0,0,0), dl=gruppe(links,0,0,0), dr=gruppe(rechts,0,0,0);
  gehaenge(dh,-.65,3.35,HINTEN,0); kranz(dh,-12.75,3.5,HINTEN,0); kranz(dh,12.85,3.9,HINTEN,0);
  lichter(k,hinten,[[-17.8,-11.9],[-5.9,-1.8],[-1.8,1.4],[4.0,9.0],[9.0,13.4],[13.4,17.8]].map(([a,b])=>[[a,5.5,HINTEN+.3],[b,5.5,HINTEN+.3],.38,Math.round((b-a)*2.2)]));

  ohneSchatten(WN.schneefenster(k,links,-B/2,3.55,2.2,Math.PI/2,{ w:3.0, h:1.75, rahmen:ZIEGEL2 }));
  pfannen(dl,-B/2,2.75,-6.2,Math.PI/2,5.2); pfannen(dl,-B/2,2.75,-11.4,Math.PI/2,2.4); kranz(dl,-B/2,3.6,-1.4,Math.PI/2); gehaenge(dl,-B/2,3.4,11.0,Math.PI/2);
  ohneSchatten(WN.schneefenster(k,rechts,B/2,3.55,-1.0,-Math.PI/2,{ w:3.0, h:1.75, rahmen:ZIEGEL2, mondX:110 }));
  ohneSchatten(WN.schneefenster(k,rechts,B/2,3.55,8.6,-Math.PI/2,{ w:2.6, h:1.75, rahmen:ZIEGEL2 }));
  gehaenge(dr,B/2,3.4,-5.4,-Math.PI/2); kranz(dr,B/2,3.6,3.8,-Math.PI/2); pfannen(dr,B/2,2.75,-9.9,-Math.PI/2,3.0);
  [dh,dl,dr].forEach(g=>{ verschmelze(g); ohneSchatten(g); });
  [[links,-1],[rechts,1]].forEach(([w,v])=>lichter(k,w,[[-13,-4.4],[-4.4,4.4],[4.4,13]].map(([a,b])=>[[v*(B/2-.3),5.5,a],[v*(B/2-.3),5.5,b],.4,16])));

  /* ---------- Möbel und Deko am Boden ---------- */
  const d=gruppe(sc,0,0,0);
  anrichte(k,d,-15.3,-12.7,0,3.4);
  holzstapel(k,d,6.7,-12.8,0);
  /* Ofenschieber an der Wand (flaches Brett oben), zwischen Ofen und Fenster */
  strich(d,[5.12,.05,-12.65],[5.02,3.0,-13.3],.06,HELLHOLZ); box(d,.56,.9,.07,HELLHOLZ,5.02,3.4,-13.38); k.kreis(5.15,-12.9,.3);
  anrichte(k,d,-17.25,-6.3,Math.PI/2,4.6);
  holzstapel(k,d,-17.3,-10.55,Math.PI/2);
  butterfass(k,d,-17.1,-1.9);
  geschirrschrank(k,d,-17.25,7.2,Math.PI/2);
  brotregal(k,d,17.25,-9.3,-Math.PI/2);
  anrichte(k,d,17.25,1.0,-Math.PI/2,3.6);
  butterfass(k,d,17.1,-2.4);
  obstkisten(k,d,17.15,8.0,-Math.PI/2);
  toertchentisch(k,d,-9.6,11.5,ROT); hocker(k,d,-11.6,11.8,ROT); hocker(k,d,-7.7,11.9,GRUEN);
  toertchentisch(k,d,7.4,11.5,0x2c7a4a); hocker(k,d,5.4,11.9,ROT); hocker(k,d,9.4,11.8,GRUEN);
  obstkisten(k,d,-17.2,3.6,Math.PI/2);
  obstkisten(k,d,-4.2,12.2,0); obstkisten(k,d,12.0,12.2,0);
  holzstapel(k,d,2.4,12.4,0);
  /* Pakete als Schmuck bei den Tannen */
  [[-13.3,11.6,ROT,GOLD,.9],[-12.4,12.4,GRUEN,WEISS,.7],[14.8,10.6,BLAU,GOLD,.8],[14.5,-12.5,ROT,WEISS,.7]].forEach(([x,z,c,b,s],i)=>{ WN.geschenk(d,x,0,z,s,s*.8,s,c,b,i*.4); k.kasten(x,z,s+.2,s+.2); });
  /* Standlaternen */
  [[15.0,-3.7],[-1.6,12.3]].forEach(([x,z])=>{ walze(d,.34,.08,EISEN,x,.04,z); walze(d,.07,1.5,EISEN,x,.8,z); WN.laterne(d,x,1.55,z,1.2); k.kreis(x,z,.36); });
  verschmelze(d);
  /* Tannen (werden durchsichtig, wenn sie die Figur verdecken) */
  [[16.4,-12.1,4.0],[-16.2,11.6,4.2],[16.3,11.8,3.8]].forEach(([x,z,hh])=>{ const t=WN.tanne(sc,x,z,hh,{ schmuck:true, topf:true }); k.kreis(x,z,hh*.28); if(z>0) k.verdecker(t,x,z,hh*.28); });

  /* Läufer vor Ofen und Tür (flach, nicht fest) */
  const lt=laeuferBild(); lt.wrapS=THREE.RepeatWrapping;
  const bahn=(l,br,x,z,y,dreh)=>{ const t=lt.clone(); t.needsUpdate=true; t.wrapS=THREE.RepeatWrapping; t.repeat.set(l/(br*4),1);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(l,br),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.rotation.z=dreh||0; m.position.set(x,y,z); m.receiveShadow=true; sc.add(m); };
  bahn(12.9,2.2,-2.55,-9.4,.014,0); bahn(3.6,2.2,AX,-11.3,.018,Math.PI/2);

  /* kleiner grüner Läufer mit Fransen vorn und Mehlspuren (alles flach) */
  { const t=laeuferBild('#2f6044'); t.wrapS=THREE.RepeatWrapping; t.repeat.set(1,1);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(7.6,2.3),new THREE.MeshLambertMaterial({map:t})); m.rotation.x=-Math.PI/2; m.position.set(.4,.015,5.0); m.receiveShadow=true; sc.add(m);
    const flach2=[]; [-1,1].forEach(v=>{ for(let i=0;i<12;i++) flach2.push([.4+v*3.95,.02,3.96+i*.19,.3,.015,.06,0xf4e6c8]); });
    /* Schuhabdrücke aus Mehl: Sohle und Absatz, abwechselnd links und rechts */
    const spur=(x1,z1,x2,z2,n)=>{ const w=Math.atan2(x2-x1,z2-z1); for(let i=0;i<n;i++){ const u=i/(n-1), s=i%2?.17:-.17, x=x1+(x2-x1)*u+Math.cos(w)*s, z=z1+(z2-z1)*u-Math.sin(w)*s;
        flach2.push([x,.018,z,.085,.008,.15,0xf6ead8,w]); flach2.push([x-Math.sin(w)*.22,.018,z-Math.cos(w)*.22,.07,.008,.065,0xf6ead8,w]); } };
    spur(-9.9,.7,-6.3,-.2,7); spur(2.4,-3.2,3.6,-5.6,5); spur(2.6,1.0,7.4,2.2,8); spur(-1.2,7.2,3.4,8.8,8);
    /* kleine Mehlkörnchen */
    [[-8.8,.0],[-2.6,-4.4],[4.4,-.2],[1.6,6.9]].forEach(([x,z])=>{ for(let i=0;i<14;i++) flach2.push([x+(zufall()-.5)*1.5,.016,z+(zufall()-.5)*1.1,.035+zufall()*.04,.006,.035+zufall()*.04,0xfff8ea]); });
    ohneSchatten(WN.viele(sc,GEO.sph,flach2)); }

  /* ---------- Licht ---------- */
  flacker(k,2.6,1.9,-9.9,0xff8a30,.55,11); flacker(k,-10.4,1.6,-1.9,0xffa040,.2,7);
  flacker(k,-10.5,4.6,-4.0,0xffd090,.24,17); flacker(k,11.0,4.6,-5.0,0xffd090,.24,17); flacker(k,0,5.2,5.0,0xffe0b0,.2,19);

  /* ---------- Wichtel ---------- */
  /* am Teigtisch: steht auf einem Schemel und knetet mit beiden Händen */
  { const x=-5.2, z=-3.5; schemel(sc,x,z,.45);
    const w=baecker(k,sc,x,z,0,{ haut:2, kleid:GRUEN, tut:'ruhig', phase:1.3 },true); w.g.position.y=.45;
    const teig=gruppe(sc,x,1.25,-3.08); teig.userData.lebendig=true; ball(teig,.24,TEIG,0,0,0,1.25,.5,.85); verschmelze(teig);
    k.anim.push(t=>{ w.armL.rotation.x=-1.25+Math.sin(t*5)*.16; w.armR.rotation.x=-1.25-Math.sin(t*5)*.16; w.armL.rotation.z=.08; w.armR.rotation.z=-.08;
      teig.scale.set(1+Math.sin(t*10)*.05,1-Math.sin(t*10)*.1,1); }); }
  /* an der Rührschüssel: steht auf einem Tritt und rührt mit langem Löffel in der großen Schüssel */
  { const x=6.75, z=-7.0; schemel(sc,x,z,1.3);
    const w=baecker(k,sc,x,z,-Math.PI/2,{ haut:1, kleid:BLAU, tut:'ruhig', phase:0 },false); w.g.position.y=1.3;
    const l=gruppe(w.armR,0,0,0); walze(l,.045,.5,HOLZ2,0,-.74,0); ball(l,.1,HOLZ2,0,-.98,0,1,1.3,.6); verschmelze(l);
    k.anim.push(t=>{ w.armR.rotation.x=-.8+Math.sin(t*3.5)*.06; w.armR.rotation.z=Math.cos(t*3.5)*.1; }); k.kreis(x,z,.42); }
  baecker(k,sc,-5.4,6.2,.5,{ haut:0, kleid:ROT, hose:GRUEN, tut:'winkt', phase:2.4 },true);
  const traeger=(o,weg,tempo,start,last)=>{ const g=gruppe(sc,weg[0][0],0,weg[0][1]); const w=baecker(k,g,0,0,Math.PI/2,Object.assign({ tut:'ruhig' },o),false);
    w.armL.rotation.x=w.armR.rotation.x=-1.15; const l=gruppe(w.g,0,.92,.55); last(l); verschmelze(l); laeufer(k,g,weg,tempo,start,9); };
  traeger({ haut:3, kleid:0x9a52c0, phase:4 },[[-15.2,-8.8],[-15.0,-.6],[-13.1,-.8],[-13.2,-8.6]],1.1,0,
    l=>{ walze(l,.34,.05,WEISS,0,0,0); walze(l,.27,.2,LEB3,0,.12,0); walze(l,.29,.06,GUSS,0,.25,0); ball(l,.08,ROT,0,.33,0); });
  traeger({ haut:0, kleid:ORANGE, hose:BLAU, phase:5.5 },[[-2.8,3.9],[8.4,3.8],[8.6,5.8],[-2.6,5.9]],1.3,7,
    l=>{ WN.geschenk(l,0,0,0,.5,.4,.45,ROT,GOLD,0); });

  return { tuer, start:[-.8,2.2] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.0,-9.6],[-12.6,-11.4],[-.6,-11.4],[8.6,-9.8],[10.2,-9.4],[-14.6,-3.8],[-7.9,-5.6],[-2.2,-7.0],[9.6,-4.0],[15.2,-1.6],
  [-14.8,3.6],[-8.0,2.8],[3.2,-3.0],[9.0,2.0],[14.6,5.8],[-13.6,9.4],[-2.4,8.4],[1.8,7.4],[10.8,9.4],[-6.8,9.2]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:2.6, z:-12.1, steh:[2.6,-9.6], kasten:[4.5,2.8], treffer:[4.4,4.6,2.8], baue(g,k){ /* 1 Backofen */
      /* gemauerter Sockel mit niedrigem Holzfach */
      box(g,4.3,1.1,2.3,ZIEGEL2,0,.55,0);
      for(let r=0;r<4;r++) for(let i=0;i<6;i++){ const x=-1.82+i*.72+(r%2?.12:-.12); if(Math.abs(x)<.95 && r<3) continue; box(g,.62,.22,.06,(i+r)%2?ZIEGEL:ZIEGELHELL,x,.15+r*.27,1.16); }
      box(g,1.7,.7,.04,0x2a120c,0,.4,1.16);
      [[-.58,.22],[-.19,.22],[.2,.22],[.59,.22],[-.38,.54],[.01,.54],[.4,.54]].forEach(([a,y])=>{ flach(walze(g,.18,.16,0x7a4e2a,a,y,1.18)); flach(walze(g,.12,.18,0xe0b878,a,y,1.19)); });
      box(g,4.55,.22,2.55,0xc8b8a4,0,1.2,.03);
      /* Kuppel */
      const R=2.1; { const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),mat(ZIEGEL)); m.position.set(0,1.3,-.05); m.scale.set(R,2.05,1.15); m.castShadow=true; m.receiveShadow=true; g.add(m); }
      [.2,.5,.8,1.08].forEach((p,r)=>{ for(let i=-5;i<=5;i++){ const a=(i+(r%2)*.5)*.27, x=Math.cos(p)*R*Math.sin(a), y=1.3+2.05*Math.sin(p), z=-.05+Math.cos(p)*1.15*Math.cos(a);
          if(Math.abs(x)<1.4 && y<2.9) continue; if(Math.abs(a)>1.4) continue; const b=box(g,.38,.2,.07,i%2?ZIEGELHELL:ZIEGEL2,x,y,z); b.rotation.y=a; b.rotation.x=-p*.5; } });
      /* Ofenmund mit Steinbogen, beginnt erst über dem Sockel */
      halb(g,1.3,.5,0xd8c4a8,0,1.3,1.0);
      for(let i=0;i<=8;i++){ const a=Math.PI*(i+.0)/8, b=box(g,.34,.3,.12,i%2?ZIEGELHELL:0xe8d8bc,Math.cos(a)*1.14,1.42+Math.sin(a)*1.12,1.27); b.rotation.z=a-Math.PI/2; }
      halb(g,.98,.5,0x2a0e06,0,1.31,1.05);
      hell(halb(g,.8,.03,basis(0x8a2a08),0,1.32,1.31));
      const flammen=[-.5,-.22,.08,.36,.55].map((a,i)=>{ const f=gruppe(g,a,1.38,1.36); f.userData.lebendig=true; const gr=i%2?.8:.62;
        hell(kegel(f,.17,gr,basis(0xff7a18),0,gr/2,0)); hell(kegel(f,.09,gr*.62,basis(0xffe050),0,gr*.31,.1)); return f; });
      [-.35,.15].forEach((a,i)=>{ const s=walze(g,.09,.8,0x4a2410,a,1.4,1.36); s.rotation.z=Math.PI/2+(i?-.14:.12); });
      for(let i=0;i<7;i++) walze(g,.025,.34,EISEN,-.72+i*.24,1.49,1.5); box(g,1.7,.06,.07,EISEN,0,1.66,1.5);
      /* Brote auf der Steinplatte */
      laib(g,-1.65,1.31,.95,.34,KRUSTE); laib(g,1.65,1.31,.95,.34,KRUSTE2); laib(g,1.6,1.31,.42,.26,KRUSTE);
      /* Kamin */
      box(g,1.25,3.3,.8,ZIEGEL2,0,4.7,-.9); for(let r=0;r<9;r++) [-.31,.31].forEach(a=>box(g,.54,.24,.06,(r+(a>0?1:0))%2?ZIEGEL:ZIEGELHELL,a,3.5+r*.34,-.48));
      box(g,1.7,.24,1.0,0xc8b8a4,0,3.48,-.8);
      const glut=schein(g,'rgba(255,150,40,.6)',0,1.85,1.75,2.7);
      const rauch=[0,1,2].map(i=>hell(ball(g,.1,durch(0xfff0e0,.3),0,3,1.2)));
      k.anim.push(t=>{ flammen.forEach((f,i)=>f.scale.set(1+Math.sin(t*7+i*2)*.12,1+Math.sin(t*9+i*1.7)*.22,1));
        const s=2.6+Math.sin(t*8)*.18; glut.scale.set(s,s*.75,1);
        rauch.forEach((r,i)=>{ const u=(t*.3+i/3)%1; r.position.set(-.5+i*.5+Math.sin(u*6+i)*.14,2.5+u*1.1,1.35); r.scale.setScalar(.05+u*.1); r.material.opacity=.4*(1-u)*Math.min(1,u*5); }); }); } },
  { x:-4.5, z:-2.2, steh:[-4.5,.15], kasten:[4.1,2.0], treffer:[4.1,2.1,2.1], baue(g,k){ /* 2 Teigtisch */
      [-1.75,1.75].forEach(a=>[-.7,.7].forEach(c=>{ walze(g,.12,1.0,HOLZ2,a,.5,c); ball(g,.15,HOLZ2,a,.72,c); })); box(g,3.5,.1,.14,HOLZ3,0,.32,0);
      box(g,3.75,.2,1.7,HOLZ,0,.96,0); box(g,4.0,.14,1.92,HELLHOLZ,0,1.13,0);
      /* ausgerollter Teig mit ausgestochenen Formen */
      box(g,2.1,.09,1.35,TEIG,-.55,1.24,.1); [-1.6,.5].forEach(a=>walze(g,.68,.088,TEIG,a,1.238,.1).scale.set(.34,.088,.68));
      [[-1.25,-.25],[-.65,.4],[.05,-.2]].forEach(([a,c],i)=>{ if(i===1){ const q=herz(g,a,1.29,c,.24,TEIG2,.12); q.rotation.x=-Math.PI/2; }
        else { [[0,.3,.16],[.1,.24,0],[.19,.2,-.14]].forEach(([z,r,v])=>{ const m=walze(g,r,.02,TEIG2,a,1.295,c+v*.9+(i?0:0)); m.scale.set(r,.02,r*.7); }); box(g,.09,.02,.16,TEIG2,a,1.295,c+.26); } });
      /* großes Nudelholz */
      const n=gruppe(g,-.55,1.5,.45); n.rotation.y=.3; quer(walze(n,.22,1.45,0xc8884a,0,0,0)); [-1,1].forEach(v=>{ quer(walze(n,.235,.09,0x9a5c28,v*.68,0,0)); quer(walze(n,.085,.42,ROT,v*.94,0,0)); ball(n,.11,ROT2,v*1.17,0,0); });
      /* Teigkugel, Eier, Ausstechformen, Butter */
      ball(g,.38,TEIG,1.0,1.45,-.4,1.15,.8,1); ball(g,.2,TEIG,1.45,1.33,-.5,1,.75,1);
      box(g,.62,.14,.42,HOLZ2,1.45,1.27,.45); [[-.18,-.08],[.04,.07],[.2,-.07],[-.08,.11]].forEach(([a,c])=>ball(g,.11,0xf8ecd8,1.45+a,1.42,.45+c,1,1.3,1));
      [[.75,.55,ROT],[.95,.12,METALL]].forEach(([a,c,f])=>{ const q=gruppe(g,a,1.27,c); flach(ring(q,.19,.04,f,0,0,0)); });
      const hh=gruppe(g,.62,1.27,-.15); hh.rotation.x=-Math.PI/2; [-1,1].forEach(v=>ring(hh,.1,.03,METALL,v*.08,.05,0,Math.PI).rotation.z=v*-.35); [-1,1].forEach(v=>strich(hh,[v*.17,.02,0],[0,-.18,0],.03,METALL));
      /* Mehlstaub */
      [[-1.75,.65],[-1.6,-.6],[.7,-.72],[.35,.75],[-1.8,.1]].forEach(([a,c],i)=>box(g,.16+i%2*.08,.015,.07,MEHL,a,1.21,c).rotation.y=i*1.3);
      /* Geschirrtuch an der Seite */
      box(g,.65,.7,.05,WEISS,1.1,.82,.98); [.6,.76].forEach(y=>box(g,.66,.06,.06,ROT,1.1,y,.985)); } },
  { x:-11.6, z:1.4, steh:[-11.2,3.55], r:1.3, treffer:[2.7,3.0,2.4], baue(g,k){ /* 3 Mehlsack */
      ball(g,1.0,SACK,0,.78,0,1.08,.82,.9); rohr(g,.72,.98,1.15,SACK,0,1.35,0,18); rohr(g,.82,.72,.34,SACK,0,2.05,0,18);
      flach(ring(g,.83,.13,SACK2,0,2.24,0));
      flach(ring(g,.75,.055,ZIEGEL2,0,1.84,0)); [-1,1].forEach(v=>{ strich(g,[.15,1.84,.74],[.15+v*.26,1.5,.9],.04,ZIEGEL2); ball(g,.07,ZIEGEL2,.15+v*.26,1.5,.9); });
      /* Zipfel unten */
      [-1,1].forEach(v=>{ const z=kegel(g,.28,.5,SACK2,v*1.02,.2,.25); z.rotation.z=-v*1.3; });
      /* Mehlberg */
      ball(g,.74,MEHL,0,2.18,0,1,.5,1); ball(g,.38,MEHL,-.2,2.45,.1,1,.7,1);
      /* Ährenbild vorn */
      flach(walze(g,.5,.06,WEISS,-.05,.98,.93)); ring(g,.52,.045,GOLD,-.05,.98,.96);
      strich(g,[-.05,.66,1.0],[-.05,1.25,1.0],.03,0xb8862a); [0,1,2].forEach(i=>[-1,1].forEach(v=>{ const e=ball(g,.09,0xd8a030,-.05+v*.13,.9+i*.16,1.0,.65,1.35,.4); e.rotation.z=-v*.65; })); ball(g,.08,0xd8a030,-.05,1.35,1.0,.65,1.4,.4);
      /* Mehlschaufel im Sack */
      const s=gruppe(g,.5,2.5,.15); s.rotation.z=-.65; rohr(s,.24,.17,.55,METALL,0,0,0,12); ball(s,.17,METALL2,0,-.27,0,1,.4,1); walze(s,.075,.5,HOLZ,0,.5,0); ball(s,.11,HOLZ2,0,.76,0); ball(s,.2,MEHL,0,-.3,0,1,.6,1);
      /* verschüttetes Mehl */
      [[.9,.75,.34],[1.15,.45,.22],[.6,1.0,.18]].forEach(([a,c,r])=>ball(g,r,MEHL,a,.04,c,1.2,.35,1));
      const staub=[0,1,2,3].map(i=>hell(ball(g,.05,durch(0xffffff,.7),0,2.6,0)));
      k.anim.push(t=>{ staub.forEach((s,i)=>{ const u=(t*.35+i/4)%1; s.position.set(-.45+i*.25+Math.sin(u*5+i)*.2,2.55+u*.8,.3); s.material.opacity=.65*(1-u)*Math.min(1,u*5); }); }); } },
  { x:6.3, z:-1.5, steh:[6.0,.7], kasten:[3.6,2.1], treffer:[3.7,2.3,2.2], baue(g,k){ /* 4 Plätzchenblech */
      /* Holzbock */
      [-1.3,1.3].forEach(a=>{ strich(g,[a,0,.8],[a,1.2,-.35],.09,HOLZ2); strich(g,[a,0,-.8],[a,1.2,.35],.09,HOLZ2); }); quer(walze(g,.07,2.7,HOLZ3,0,.6,0));
      const b=gruppe(g,0,1.4,0); b.rotation.x=.5;
      box(b,3.4,.09,2.1,0x4a525c,0,0,0); [-1,1].forEach(v=>{ box(b,3.55,.2,.12,METALL2,0,.07,v*1.07); box(b,.12,.2,2.2,METALL2,v*1.72,.07,0); const gr=flach(ring(b,.22,.055,METALL,v*1.86,.1,0)); gr.scale.set(.8,1.5,1); });
      const liege=(x,z)=>{ const q=gruppe(b,x,.11,z); q.rotation.x=-Math.PI/2; return q; };
      /* Lebkuchen-Figuren, Herzen, Tannen, Taler mit Marmelade */
      lebmann(liege(-1.15,-.38),0,0,0,.85,KEKS); lebmann(liege(1.15,.42),0,0,0,.85,KEKS);
      [[.0,-.5],[-.55,.48]].forEach(([x,z])=>{ const q=liege(x,z); herz(q,0,0,0,.34,KEKS,.28); herz(q,0,0,.06,.19,ROT,.2); });
      [[-.45,-.35],[.62,.45]].forEach(([x,z])=>{ const q=liege(x,z); [[-.14,.34],[.07,.27],[.26,.18]].forEach(([y,r])=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.1,3),mat(0xe0a850)); m.rotation.x=Math.PI/2; m.rotation.y=Math.PI; m.position.set(0,y,0); q.add(m); [-1,1].forEach(v=>ball(q,.04,v>0?ROT:GUSS,v*r*.35,y-r*.2,.07)); }); box(q,.12,.16,.09,ZIMT,0,-.36,0); });
      [[.55,-.45],[1.15,-.5],[-1.2,.55],[.05,.42]].forEach(([x,z],i)=>{ walze(b,.25,.11,KEKS,x,.1,z); walze(b,.17,.04,i%2?GUSS:0xf0b860,x,.165,z); ball(b,.085,i%2?ROT:0xa8201c,x,.19,z,1,.55,1); });
      /* gestreifter Topflappen hängt am Bock */
      const t=gruppe(g,-1.35,.82,.92); t.rotation.z=.12; box(t,.58,.62,.07,ROT,0,0,0); [-.18,0,.18].forEach(y=>box(t,.6,.06,.09,GELB,0,y,0)); ring(t,.09,.025,ROT2,0,.37,0);
      const duft=[0,1,2].map(i=>hell(ball(g,.1,durch(0xfff8ee,.3),0,1.9,0)));
      k.anim.push(z=>{ duft.forEach((d,i)=>{ const u=(z*.32+i/3)%1; d.position.set(-.9+i*.9+Math.sin(u*7+i)*.12,1.75+u*.8,0); d.scale.setScalar(.05+u*.09); d.material.opacity=.45*(1-u)*Math.min(1,u*5); }); }); } },
  { x:10.3, z:HINTEN, wand:'hinten', steh:[10.3,-11.3], kasten:[3.8,.9], treffer:[3.8,3.2,.9], trefferY:1.55, baue(g,k){ /* 5 Gewürzregal */
      box(g,3.4,2.9,.1,HOLZ3,0,3.15,.07);
      [-1.75,1.75].forEach(a=>{ box(g,.16,2.9,.55,HOLZ,a,3.15,.32); ball(g,.13,HOLZ2,a,4.68,.32); });
      box(g,3.75,.18,.66,HOLZ2,0,4.58,.34);
      [1.75,2.7,3.65].forEach((y,r)=>{ box(g,3.45,.12,.6,HELLHOLZ,0,y,.35); box(g,3.45,.1,.05,HOLZ2,0,y+.1,.65);
        for(let i=0;i<4;i++){ const x=-1.23+i*.82, f=[0xa8381c,0xf0b020,0x6a3418,0x5a8a2c,0xd02a1c,0xe8d4a0,0xd87828,0x4a2a50,0xc89048,0x8a1c14,0x3a6a30,0xf4d850][r*4+i];
          walze(g,.29,.5,f,x,y+.32,.37); walze(g,.31,.04,0xdaf0f6,x,y+.59,.37); walze(g,.23,.15,(r+i)%2?ROT:GRUEN,x,y+.68,.37); box(g,.3,.2,.04,WEISS,x,y+.28,.66); ball(g,.06,f,x,y+.28,.69,1,1,.5); } });
      /* Zimtstangen und Trockenorangen darunter */
      [-1.2,-.4,.4,1.2].forEach((a,i)=>{ strich(g,[a,1.7,.5],[a,1.5,.5],.018,ZIEGEL2);
        if(i%2){ flach(walze(g,.18,.05,ORANGE,a,1.35,.5)); flach(walze(g,.12,.07,0xf8b858,a,1.35,.5)); }
        else { [-1,0,1].forEach(v=>strich(g,[a+v*.09,1.52,.5],[a+v*.13,1.08,.5],.05,ZIMT)); box(g,.34,.07,.14,ROT,a,1.38,.52); } }); } },
  { x:-3.3, z:HINTEN, wand:'hinten', steh:[-3.1,-11.3], kasten:[3.4,.9], treffer:[3.4,3.1,.9], trefferY:1.45, baue(g,k){ /* 6 Rezepttafel */
      box(g,3.1,2.55,.1,HOLZ3,0,3.15,.08); WN.tafel(g,rezeptBild(),2.8,2.2,0,3.15,.15);
      [-1,1].forEach(s=>box(g,.2,2.62,.18,HOLZ,s*1.48,3.15,.16)); [1.93,4.37].forEach(y=>box(g,3.16,.2,.18,HOLZ,0,y,.16));
      [-1.48,1.48].forEach(x=>[1.93,4.37].forEach(y=>ball(g,.1,GOLD,x,y,.28)));
      strich(g,[-.9,4.45,.15],[0,4.85,.15],.025,ROT); strich(g,[.9,4.45,.15],[0,4.85,.15],.025,ROT); ball(g,.09,GOLD,0,4.86,.18);
      box(g,2.6,.1,.34,HOLZ2,0,1.78,.27); [[-.7,WEISS],[-.3,0xf6b0c0],[.05,GELB]].forEach(([a,f])=>quer(walze(g,.045,.28,f,a,1.88,.32))); box(g,.4,.14,.2,0x8a5a30,.8,1.89,.3); box(g,.4,.07,.2,0xe8dcc4,.8,1.99,.3);
      /* Holzlöffel hängt daneben */
      strich(g,[-1.2,1.7,.24],[-1.2,1.15,.24],.04,HELLHOLZ); ball(g,.12,HELLHOLZ,-1.2,1.05,.24,.85,1.3,.4); } },
  { x:13.0, z:-5.8, steh:[12.6,-3.45], kasten:[3.2,2.4], treffer:[3.2,3.7,2.4], baue(g,k){ /* 7 Lebkuchenhaus */
      [-1.2,1.2].forEach(a=>[-.8,.8].forEach(c=>walze(g,.11,.95,HOLZ2,a,.48,c)));
      box(g,3.0,.16,2.2,HOLZ,0,1.0,0); box(g,3.06,.06,2.26,GUSS,0,1.11,0); for(let i=0;i<10;i++) ball(g,.19,GUSS,-1.35+i*.3,1.03,1.12,1,.9,.3);
      /* Haus */
      box(g,1.9,1.15,1.35,LEB,0,1.72,-.1);
      { const s=new THREE.Shape(); s.moveTo(-.95,0); s.lineTo(.95,0); s.lineTo(0,.82); s.lineTo(-.95,0);
        const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{ depth:1.35, bevelEnabled:false }),mat(LEB)); m.position.set(0,2.29,-.775); m.castShadow=true; g.add(m); }
      [-1,1].forEach(v=>{ const d=box(g,1.44,.14,1.7,LEB2,v*.56,2.75,-.1); d.rotation.z=-v*.71;
        for(let i=0;i<4;i++){ const u=.16+i*.3, x=v*u*1.0, y=3.22-u*.86; [-.35,.25].forEach((c,j)=>ball(g,.1,BUNT[(i+j+(v>0?3:0))%6],x+v*.05,y+.04,c-.1+(i%2)*.1,1,.8,1)); }
        for(let i=0;i<8;i++){ const u=i/7; ball(g,.09,GUSS,v*(.04+u*1.1),3.17-u*.95,.76); }
        for(let i=0;i<6;i++) ball(g,.1,GUSS,v*1.13,2.22-(i%2)*.06,-.9+i*.32,1,1.3,1); });
      strich(g,[0,3.27,-.9],[0,3.27,.7],.12,GUSS);
      box(g,.26,.55,.26,LEB2,.55,3.05,-.45); box(g,.36,.12,.36,GUSS,.55,3.37,-.45);
      /* Tür und Fenster */
      box(g,.42,.5,.05,0x6a3010,0,1.4,.6); flach(walze(g,.21,.05,0x6a3010,0,1.65,.6)); ring(g,.23,.035,GUSS,0,1.65,.62,Math.PI); ball(g,.045,GOLD,.1,1.45,.65);
      [-.6,.6].forEach(a=>{ box(g,.44,.42,.04,basis(0xffe080),a,1.78,.59); box(g,.52,.06,.07,GUSS,a,2.01,.61); box(g,.52,.06,.07,GUSS,a,1.55,.61); [-.23,0,.23].forEach(b=>box(g,.05,.44,.07,GUSS,a+b,1.78,.61)); box(g,.44,.04,.07,GUSS,a,1.78,.61); });
      herz(g,0,2.6,.62,.2,ROT,.4);
      /* Bonbonweg, Zuckerbäumchen, Zaun */
      [[0,.8],[.1,.98]].forEach(([a,c],i)=>ball(g,.09,i?GELB:ROT,a,1.17,c,1,.6,1));
      [[-1.25,.5],[1.25,.45],[-1.2,-.6]].forEach(([a,c])=>{ kegel(g,.22,.55,GRUEN,a,1.44,c); kegel(g,.1,.2,GUSS,a,1.66,c); });
      [-1,-.7,-.4,.4,.7,1].forEach(a=>{ box(g,.07,.24,.06,GUSS,a,1.26,.98); ball(g,.06,ROT,a,1.41,.98); }); [-.7,.7].forEach(a=>box(g,.65,.05,.04,GUSS,a,1.25,.98));
      const licht=schein(g,'rgba(255,210,100,.45)',0,1.75,.85,1.8); const qualm=[0,1,2].map(i=>hell(ball(g,.1,durch(0xffffff,.55),.55,3.5,-.45)));
      k.anim.push(t=>{ const s=1.7+Math.sin(t*2.4)*.12; licht.scale.set(s,s*.75,1); qualm.forEach((q,i)=>{ const u=(t*.3+i/3)%1; q.position.set(.55+u*.35+Math.sin(u*6+i)*.08,3.45+u*.8,-.45); q.scale.setScalar(.06+u*.12); q.material.opacity=.6*(1-u)*Math.min(1,u*5); }); }); } },
  { x:-10.4, z:-3.2, steh:[-10.2,-1.0], r:1.4, treffer:[2.9,2.9,2.6], baue(g,k){ /* 8 Kakaokessel */
      /* Steinring und kleines Feuer */
      for(let i=0;i<10;i++){ const a=i*Math.PI/5; ball(g,.24,i%2?0x9a948a:0xb8b0a4,Math.cos(a)*.98,.13,Math.sin(a)*.98,1.2,.75,1.2); }
      [0,1,2].forEach(i=>{ const s=walze(g,.1,1.3,0x5a3014,0,.14,0); s.rotation.z=Math.PI/2; s.rotation.y=i*Math.PI/3; });
      const feuer=gruppe(g,0,.18,0); feuer.userData.lebendig=true; const fa=basis(0xff8a1a), fb=basis(0xffe050);
      [[0,.5],[.42,.25],[-.4,.3],[.05,.72],[-.55,-.1],[.55,-.15]].forEach(([a,c],i)=>{ const h=.42+(i%3)*.08; hell(kegel(feuer,.15,h,fa,a,h/2,c)); hell(kegel(feuer,.08,h*.6,fb,a,h*.32,c+.07)); }); verschmelze(feuer);
      /* Dreibein-Füße und Kessel */
      [0,1,2].forEach(i=>{ const a=i*Math.PI*2/3+.5; strich(g,[Math.cos(a)*.95,.05,Math.sin(a)*.95],[Math.cos(a)*.62,1.0,Math.sin(a)*.62],.11,EISEN); });
      { const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),mat(KUPFER,{side:THREE.DoubleSide})); m.position.set(0,1.45,0); m.scale.set(1.05,.82,1.05); m.castShadow=true; g.add(m); }
      rohr(g,1.1,1.05,.5,KUPFER,0,1.7,0,24,true); flach(ring(g,1.11,.11,0xe09858,0,1.96,0)); flach(ring(g,1.07,.045,KUPFER2,0,1.46,0));
      walze(g,1.03,.05,KAKAO,0,1.88,0);
      [-1,1].forEach(v=>{ const q=ring(g,.27,.065,EISEN,v*1.17,1.65,0); q.scale.y=1.1; });
      for(let i=0;i<5;i++) ball(g,.05,GOLD,-.6+i*.3,1.68,1.07-Math.abs(i-2)*Math.abs(i-2)*.045);
      /* Marshmallows und Kelle */
      const mm=[[-.45,.35],[.3,.45],[.05,-.1],[-.2,-.45]].map(([a,c],i)=>{ const q=gruppe(g,a,1.93,c); q.userData.lebendig=true; walze(q,.14,.17,i%2?0xf8b8c8:WEISS,0,0,0).rotation.z=.4*i; return q; });
      strich(g,[.35,1.8,.1],[1.0,2.62,-.1],.07,HOLZ); ball(g,.11,HOLZ2,1.02,2.65,-.1);
      /* Tasse mit Sahne am Rand der Steine */
      walze(g,.3,.55,HOLZ2,1.12,.28,.75); rohr(g,.25,.19,.4,ROT,1.12,.76,.75,14); ring(g,.12,.035,ROT,1.38,.77,.75); ball(g,.22,WEISS,1.12,.98,.75,1,.65,1); ball(g,.09,WEISS,1.12,1.12,.75);
      const dampf=[0,1,2,3,4,5].map(i=>hell(ball(g,.12,durch(0xffffff,.4),0,2.1,0)));
      k.anim.push(t=>{ feuer.scale.set(1+Math.sin(t*11)*.04,1+Math.sin(t*8)*.18,1+Math.sin(t*6.3)*.04);
        mm.forEach((q,i)=>q.position.y=1.93+Math.sin(t*2.4+i*1.5)*.03);
        dampf.forEach((d,i)=>{ const u=(t*.3+i/6)%1, a=(i%3-1)*.45; d.position.set(a+Math.sin(u*7+i)*.18,2.0+u*1.35,(i%2?.25:-.25)); d.scale.setScalar(.07+u*.17); d.material.opacity=.5*(1-u)*Math.min(1,u*5); }); }); } },
  { x:5.35, z:-7.0, steh:[5.0,-5.0], r:1.15, treffer:[2.4,2.9,2.4], baue(g,k){ /* 9 Rührschüssel */
      walze(g,.75,.1,HOLZ3,0,.05,0); walze(g,.2,.65,HOLZ2,0,.4,0); walze(g,1.05,.14,HOLZ,0,.76,0);
      rohr(g,1.12,.62,.9,0x3a86c8,0,1.28,0,26,true); walze(g,.62,.08,0x2a6aa8,0,.87,0);
      flach(ring(g,1.12,.1,WEISS,0,1.73,0)); flach(ring(g,.9,.04,WEISS,0,1.36,0));
      for(let i=0;i<12;i++){ const a=i*Math.PI/6; ball(g,.09,WEISS,Math.cos(a)*.8,1.15,Math.sin(a)*.8); }
      walze(g,1.02,.06,TEIG,0,1.62,0); ball(g,.5,TEIG,-.15,1.63,.1,1.2,.35,1.1); ball(g,.26,TEIG2,.2,1.7,-.2,1,.4,1);
      /* großer Schneebesen rührt im Kreis */
      const b=gruppe(g,0,1.72,0); b.userData.lebendig=true; const s=gruppe(b,.35,0,0); s.rotation.z=-.42;
      [0,1,2,3].forEach(i=>{ const q=ring(s,.22,.025,METALL,0,.18,0); q.rotation.y=i*Math.PI/4; q.scale.y=1.6; });
      walze(s,.065,.35,METALL2,0,.68,0); walze(s,.095,.55,ROT,0,1.08,0); ball(s,.11,ROT2,0,1.37,0); verschmelze(s);
      /* Eierschalen und Messbecher am Fuß */
      [[-.8,.62],[-.5,.85]].forEach(([a,c],i)=>{ ball(g,.13,0xf4e4cc,a,.9,c,1,.7,1); ball(g,.07,GELB,a,.95+i*.0,c); });
      k.anim.push(t=>{ b.rotation.y=t*2.2; }); } },
  { x:11.6, z:3.4, steh:[11.0,5.45], r:1.15, treffer:[2.4,3.8,2.4], baue(g,k){ /* 10 Zuckerstangen-Glas */
      walze(g,.7,.1,HOLZ3,0,.05,0); walze(g,.18,.85,HOLZ2,0,.5,0); walze(g,1.1,.14,HOLZ,0,.97,0); walze(g,.95,.05,GRUEN,0,1.07,0); flach(ring(g,1.1,.05,GOLD,0,.97,0));
      walze(g,.8,.1,0xbfe4f0,0,1.14,0);
      /* Stangen eng in der Mitte, alle Haken zeigen nach innen */
      [[0,0,2.3],[-.45,.14,1.95],[.45,.12,2.05],[-.22,-.4,2.25],[.25,-.4,2.1],[-.2,.42,1.9],[.24,.42,1.95]].forEach(([a,c,hh])=>{ WN.zuckerstange(g,a,1.18,c,hh,Math.atan2(c,-a)); });
      [[-.5,.35],[.48,.36],[0,.62],[-.62,-.1],[.64,-.12]].forEach(([a,c],i)=>ball(g,.14,BUNT[i],a,1.32,c));
      hell(rohr(g,.84,.84,1.75,durch(0xbfe8ff,.35),0,2.07,0,24,true));
      flach(ring(g,.845,.038,0xcfeefa,0,2.945,0)); flach(ring(g,.85,.055,0xcfeefa,0,1.2,0));
      [[-.78,.11,1.62],[-.55,.05,1.3],[.82,.07,1.5],[1.5,.04,1.7],[-1.5,.04,1.7]].forEach(([w,br,hh])=>{ hell(box(g,br,hh,.02,durch(0xffffff,.7),Math.sin(w)*.855,2.08,Math.cos(w)*.855)).rotation.y=w; });
      /* Schleife und Deckel */
      flach(ring(g,.87,.05,ROT,0,1.55,0)); [-1,1].forEach(v=>{ const s=ball(g,.2,ROT,v*.2,1.55,.9,1.2,.75,.35); s.rotation.z=v*.4; strich(g,[0,1.55,.9],[v*.24,1.18,.95],.05,ROT); }); ball(g,.1,ROT2,0,1.55,.94);
      const d=gruppe(g,.95,1.22,.35); d.rotation.z=-.3; walze(d,.28,.08,ROT,0,0,0); ball(d,.09,GOLD,0,.1,0);
      const f=[0,1,2].map(i=>hell(ball(g,.05,basis(0xffffff),0,2,0)));
      k.anim.push(t=>{ f.forEach((q,i)=>{ const a=t*.8+i*2.1; q.position.set(Math.cos(a)*.9,1.5+i*.5,Math.sin(a)*.9); q.scale.setScalar(.012+.05*Math.max(0,Math.sin(t*3+i*2))); }); }); } }
];

return { titel:'Die Weihnachtsbäckerei', breite:36, tiefe:27, oben:['32,12,8','96,38,24','172,76,50'], baue, gegenstaende, verstecke };
})();

/* Raum 3: Das Wunschzettel-Postamt. Nachtblaue Bretterwände mit petrolfarbener Täfelung, helles Holz, Rot und Gold,
   Rohrpost mit sausenden Kapseln, Förderband an der rechten Wand, Kachelofen, Schneefenster und Lichterketten.
   Wichtel tragen Päckchen, Briefe fliegen durch den Raum.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: die Tür der Paketrutsche in der Rückwand, sie rollt hoch, die Figur rutscht hinunter. */
RAEUME3D.weihnachten[2] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STROH, SCHNEE, TANNE, TANNE2, TANNE3 } = WN;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=0, TB=4.4, TH=4.2;      /* Tür der Paketrutsche: Mitte, Breite, Höhe der Öffnung */
const PETROL=0x1e6a74, PETROL2=0x2a8690, PETROLD=0x12444e, NACHT=0x1c345c, NACHT2=0x2c4c80, MESSING=0xd8a844,
  PAKET=0xc8985a, PAKET2=0xa87840, PAKET3=0xe4c488, TINTE=0x2a3a7a, KARREN=0x35905a, KARREND=0x1e5c3a, ROSA=0xf4b8b8, HELLBLAU=0xcfe4ff;

const hell=m=>{ if(m) m.castShadow=false; return m; };   /* m kann in der Rasterprüfung fehlen */
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze/Ring nach vorn bzw. flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };

/* ---------- kleine Bausteine ---------- */
/* Briefumschlag, Mitte bei (x,y,z), Vorderseite nach +z. siegel: Farbe oder undefined */
function umschlag(par,x,y,z,w,farbe,siegel,neig){
  const g=gruppe(par,x,y,z); g.rotation.z=neig||0; const h=w*.66;
  hell(box(g,w,h,.035,farbe===undefined?WEISS:farbe,0,0,0));
  [-1,1].forEach(v=>hell(strich(g,[v*w*.47,h*.45,.024],[0,-h*.05,.024],w*.018,0x8a8ea0)));
  if(siegel!==undefined) hell(ball(g,w*.09,siegel,0,-h*.07,.028,1,1,.4));
  return g;
}
/* Päckchen mit Band, Unterkante bei y */
function paeckchen(par,x,y,z,w,h,d,farbe,band,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,w,h,d,farbe,0,h/2,0); box(g,w+.02,h+.012,d*.14,band,0,h/2,0); box(g,w*.12,h+.016,d+.02,band,0,h/2,0);
  [-1,1].forEach(v=>ball(g,Math.min(w,d)*.1,band,v*Math.min(w,d)*.12,h+.04,0,1.2,.6,.7));
  return g;
}

/* ---------- Bilder ---------- */
/* Weltkarte: Meer, Erdteile, Eis oben, rote Flugwege vom Nordpol. Ohne Schrift */
function kartenBild(){
  return bild(640,448,(g)=>{ g.fillStyle='#8accee'; g.fillRect(0,0,640,448);
    g.strokeStyle='rgba(255,255,255,.35)'; g.lineWidth=2; for(let x=40;x<640;x+=80){ g.beginPath(); g.moveTo(x,0); g.quadraticCurveTo(320+(x-320)*1.25,224,x,448); g.stroke(); } for(let y=64;y<448;y+=80){ g.beginPath(); g.moveTo(0,y); g.quadraticCurveTo(320,y+26,640,y); g.stroke(); }
    g.fillStyle='#6cae54'; g.strokeStyle='#33703a'; g.lineWidth=5; g.lineJoin='round';
    const land=P=>{ g.beginPath(); P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); g.stroke(); };
    land([[40,100],[110,70],[190,92],[196,130],[160,160],[168,186],[130,200],[140,226],[112,218],[70,170]]);
    land([[140,246],[200,236],[222,270],[190,340],[166,386],[150,330],[132,282]]);
    land([[288,104],[330,74],[372,96],[358,130],[300,142]]);
    land([[290,168],[368,156],[400,200],[372,240],[352,314],[322,330],[306,260],[274,214]]);
    land([[390,90],[470,64],[560,80],[604,126],[570,168],[530,160],[510,214],[476,178],[440,196],[410,150],[374,140]]);
    land([[494,300],[560,284],[590,326],[548,356],[500,338]]);
    g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(0,0); g.lineTo(640,0); g.lineTo(640,34); for(let x=640;x>=0;x-=40) g.quadraticCurveTo(x-10,(x%80?66:40),x-40,36); g.fill();
    g.fillRect(0,420,640,28);
    const Z=[[110,132],[180,286],[330,110],[336,220],[530,120],[540,322]];
    g.strokeStyle='#d0281c'; g.lineWidth=5; g.setLineDash([12,10]); Z.forEach(([x,y])=>{ g.beginPath(); g.moveTo(320,30); g.quadraticCurveTo((320+x)/2+(x-320)*.2,y*.35,x,y); g.stroke(); }); g.setLineDash([]);
    Z.concat([[320,30]]).forEach(([x,y],i)=>{ g.fillStyle=i===6?'#ffd23a':'#d0281c'; g.beginPath(); g.arc(x,y,i===6?15:9,0,7); g.fill(); g.strokeStyle='#ffffff'; g.lineWidth=3; g.stroke(); });
  });
}
function uhrBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fffaec'; g.beginPath(); g.arc(128,128,126,0,7); g.fill(); g.fillStyle='#201810'; g.font='700 34px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(let i=1;i<=12;i++){ const a=i*Math.PI/6-Math.PI/2; g.fillText(String(i),128+Math.cos(a)*98,128+Math.sin(a)*98); } });
}
function waageBild(){
  return bild(256,256,(g)=>{ g.fillStyle='#fffdf4'; g.beginPath(); g.arc(128,128,126,0,7); g.fill();
    g.fillStyle='#9ad06a'; g.beginPath(); g.moveTo(128,128); g.arc(128,128,112,Math.PI*1.2,Math.PI*1.5); g.fill(); g.fillStyle='#fffdf4'; g.beginPath(); g.arc(128,128,92,0,7); g.fill();
    g.strokeStyle='#241c14'; g.lineCap='round'; for(let i=0;i<=40;i++){ const a=Math.PI*.75+i*Math.PI*1.5/40, gr=i%8===0; g.lineWidth=gr?8:3; g.beginPath(); g.moveTo(128+Math.cos(a)*(gr?90:104),128+Math.sin(a)*(gr?90:104)); g.lineTo(128+Math.cos(a)*116,128+Math.sin(a)*116); g.stroke(); }
    g.fillStyle='#241c14'; g.font='700 28px Andika, Arial, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; [0,2,4,6,8,10].forEach((n,i)=>{ const a=Math.PI*.75+i*Math.PI*1.5/5; g.fillText(String(n),128+Math.cos(a)*68,128+Math.sin(a)*68); });
  });
}
/* Läufer auf dem Boden: rot mit Zickzack und cremefarbenem Rand */
function teppichBild(){
  return bild(256,1024,(g)=>{ g.fillStyle='#a82c26'; g.fillRect(0,0,256,1024); g.fillStyle='#f0e0b8'; g.fillRect(10,10,236,1004); g.fillStyle='#1e5a68'; g.fillRect(24,24,208,976); g.fillStyle='#b8342c'; g.fillRect(40,40,176,944);
    g.strokeStyle='#e8c060'; g.lineWidth=7; [62,194].forEach(x=>{ g.beginPath(); for(let y=48,i=0;y<=976;y+=29,i++){ const xx=x+(i%2?10:-10); i?g.lineTo(xx,y):g.moveTo(xx,y); } g.stroke(); });
    g.fillStyle='rgba(255,230,180,.14)'; for(let y=96;y<960;y+=128){ g.beginPath(); g.moveTo(128,y-44); g.lineTo(170,y); g.lineTo(128,y+44); g.lineTo(86,y); g.fill(); } });
}

/* ---------- Ausgang: die Tür der Paketrutsche ---------- */
function baueRutsche(k,sc,hinten){
  /* Schacht hinter der Tür mit Winternacht */
  const aus=gruppe(hinten,AX,0,0);
  const sicht=new THREE.Mesh(new THREE.PlaneGeometry(5.4,9.4),basis(0xffffff,{map:WN.winterBild({mondX:340})})); sicht.position.set(0,.7,-20.6); aus.add(sicht);
  [-1,1].forEach(v=>{ hell(box(aus,.14,8.6,6.7,NACHT,v*2.66,.3,-17.3)); [-15.2,-17.0,-18.8].forEach(z=>hell(box(aus,.1,8.4,.18,NACHT2,v*2.56,.3,z)));
    [[-15.0,2.2],[-16.6,1.4],[-18.2,.5],[-19.6,-.2]].forEach(([z,y],i)=>hell(ball(aus,.12,basis(i%2?0xffd34a:0xff8a5a),v*2.5,y,z))); });
  hell(box(aus,5.2,.12,6.7,0x8ea4d0,0,-3.95,-17.3));
  [[-1.8,-15.0],[1.6,-16.4],[-1.5,-18.6],[1.9,-19.6],[.3,-20.0]].forEach(([x,z],i)=>hell(ball(aus,.9+(i%2)*.25,SCHNEE,x,-3.95,z,1.1,.55,1)));
  /* die Rutsche: silberne Bahn mit rotem Rand */
  const W=[[-13.45,0],[-14.4,-.04],[-16.2,-1.12],[-18.2,-2.36],[-19.6,-2.68],[-20.45,-2.68]];
  for(let i=0;i<W.length-1;i++){ const a=W[i], b=W[i+1], dz=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dz,dy);
    const s=hell(box(aus,2.9,.12,L+.04,0x6486ac,0,(a[1]+b[1])/2-.08,(a[0]+b[0])/2)); s.rotation.x=Math.atan2(dy,-dz);
    [-1,1].forEach(v=>{ hell(strich(aus,[v*1.52,a[1]+.2,a[0]],[v*1.52,b[1]+.2,b[0]],.14,ROT)); hell(ball(aus,.14,ROT,v*1.52,b[1]+.2,b[0])); });
    const glanz=hell(box(aus,.22,.04,L,0x9cc0dc,-.6,(a[1]+b[1])/2-.028,(a[0]+b[0])/2)); glanz.rotation.x=s.rotation.x;
    if(i>0&&i<4) [-1,1].forEach(v=>hell(strich(aus,[v*1.3,a[1]-.1,a[0]],[v*1.3,-3.9,a[0]],.09,HOLZ2))); }
  verschmelze(aus); ohneSchatten(aus);
  const flocken=WN.schneefall(k,hinten,AX-2.3,AX+2.3,-3.4,4.4,-20.3,-14.3,70), draussen=[aus,flocken]; /* erst sichtbar, wenn die Tür aufgeht */
  /* kleine Päckchen sausen am Rand der Rutsche hinunter */
  [-1,1].forEach((v,i)=>{ const p=gruppe(hinten,AX+v*1.05,0,-15); p.userData.lebendig=true; paeckchen(p,0,0,0,.46,.34,.46,i?PAKET:0x3a8a5a,i?ROT:GOLD,.2*v); verschmelze(p); ohneSchatten(p); draussen.push(p);
    k.anim.push(t=>{ const u=(t*.34+i*.5)%1, z=-14.3-u*5.8; let j=0; while(j<W.length-2 && z<W[j+1][0]) j++; const a=W[j], b=W[j+1], f=(z-a[0])/(b[0]-a[0]); p.position.z=z; p.position.y=a[1]+(b[1]-a[1])*f; p.rotation.x=Math.atan2(b[1]-a[1],-(b[0]-a[0])); }); });
  /* Rahmen: rot mit Gold und bunten Lämpchen, oben der Kasten für die Tür */
  const r=gruppe(hinten,AX,0,HINTEN);
  [-1,1].forEach(s=>{ box(r,.5,TH+.1,.55,ROT,s*(TB/2+.24),TH/2,.08); box(r,.1,TH,.62,GOLD,s*(TB/2-.02),TH/2,.09);
    for(let i=0;i<7;i++) hell(ball(r,.1,basis(i%2?0xffffff:0xffd34a),s*(TB/2+.26),.5+i*.55,.4));
    box(r,.7,.3,.72,ROT2,s*(TB/2+.24),.15,.1); });
  box(r,TB+1.2,.62,.74,ROT,0,TH+.32,.18); box(r,TB+1.34,.12,.82,GOLD,0,TH+.68,.18); box(r,TB+1.2,.08,.8,GOLD,0,TH+.02,.18);
  box(r,TB+1.2,.08,.8,SCHNEE,0,TH+.77,.19); for(let i=0;i<17;i++) ball(r,.3,SCHNEE,-2.56+i*.32,TH+.79,.2,1.25,.3+(i%3)*.04,1.35); /* eine dichte Schneedecke */
  hell(box(r,TB,.04,.6,MESSING,0,.015,.14));
  /* Zeichen darüber: Paket mit Flügeln */
  paeckchen(r,0,TH+.98,.3,.8,.6,.35,PAKET3,ROT);
  [-1,1].forEach(s=>[[.54,.5],[.45,.22],[.34,-.06]].forEach(([L,w],i)=>{ const f=ball(r,L,i%2?CREME:WEISS,s*(.4+L*Math.cos(w)),TH+1.46-i*.17+L*Math.sin(w),.32-i*.02,1,.15,.14); f.rotation.z=s*w; })); /* Flügel aus drei gestaffelten Federn */
  verschmelze(r);
  /* Türlamellen aus hellem Holz, rollen nach oben in den Kasten */
  const n=10, hh=TH/n, lamellen=[];
  for(let i=0;i<n;i++){ const l=gruppe(hinten,AX,hh*(i+.5),HINTEN+.06); l.userData.lebendig=true;
    box(l,TB-.1,hh-.03,.14,i%2?0xe8c070:0xdcae5c,0,0,0); box(l,TB-.1,.05,.18,0x9a6828,0,-hh/2+.03,0);
    if(i%3===2) [-1,1].forEach(s=>{ ball(l,.07,GOLD,s*(TB/2-.3),0,.09); });
    if(i===0){ box(l,1.1,.12,.18,MESSING,0,-.02,.12); [-.5,.5].forEach(a=>ball(l,.09,MESSING,a,-.02,.2)); }
    verschmelze(l); lamellen.push(l); }
  const schlossG=gruppe(hinten,AX,2.0,HINTEN+.26); schlossG.userData.lebendig=true;
  box(schlossG,1.9,1.55,.07,MESSING,0,.1,-.05); box(schlossG,1.7,1.35,.08,PETROLD,0,.1,-.03);
  const schloss=WN.zahlenschloss(schlossG,0,-.02,.17); schloss.scale.setScalar(1.5); verschmelze(schlossG);
  const licht=new THREE.PointLight(0xcfe0ff,.12,11,1.5); licht.position.set(AX,2.6,HINTEN-2.4); sc.add(licht);
  const glimm=schein(hinten,'rgba(190,215,255,.3)',AX,1.9,HINTEN-1.2,5); glimm.visible=false;
  k.kasten(AX,-13.15,TB+1.2,.8); /* geschlossene Tür: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Tür zur Paketrutsche', einfach:'Tür zur Rutsche', steh:[AX+1.7,-10.9], durch:[AX,-13.8], losNach:1.5,
    rutsch:[[AX,-.04,-14.4],[AX,-1.12,-16.2],[AX,-2.36,-18.2],[AX,-2.68,-19.5]], rutschDauer:1.6, blick:{ pitch:.68, zoom:.95 },
    treffer:{x:AX,y:2.15,z:-12.95,b:TB,h:4.3,t:.9}, schildOben:[AX,4.25,-12.2], glanz:[AX,1.9,-12.7],
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.04)/.9)), hub=a*a*(3-2*a)*TH;
      lamellen.forEach((l,i)=>{ const y=hh*(i+.5)+hub; l.position.y=y; l.visible=y<TH-hh*.3; });
      schlossG.position.y=2.0+hub; schlossG.visible=2.0+hub<TH-.7;
      draussen.forEach(o=>{ o.visible=auf>.01; });
      glimm.visible=auf>.3; licht.intensity=.12+.8*auf; } });
}

/* ---------- Wandschmuck ---------- */
/* Tannengirlande mit roten Schleifen zwischen zwei Punkten an der Wand */
function girlande(par,a,b,durch){
  const g=gruppe(par,0,0,0), n=18, P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*durch,a[2]+(b[2]-a[2])*t];
  for(let i=0;i<=n;i++){ const p=P(i/n); hell(ball(g,.17,[TANNE,TANNE2,TANNE3][i%3],p[0],p[1],p[2],1.35,.75,.8)); }
  [0,1].forEach(t=>{ const p=P(t); [-1,1].forEach(s=>{ hell(ball(g,.15,ROT,p[0]+(Math.abs(b[0]-a[0])>.1?s*.17:0),p[1]+.03,p[2]+(Math.abs(b[0]-a[0])>.1?0:s*.17),1,.7,.7)); }); hell(ball(g,.09,GOLD,p[0],p[1],p[2])); });
}
function kranz(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  ring(g,.52,.17,TANNE,0,0,.14); for(let i=0;i<14;i++){ const a=i*Math.PI*2/14; ball(g,.13,i%2?TANNE2:TANNE3,Math.cos(a)*.54,Math.sin(a)*.54,.2); if(i%3===0) ball(g,.08,ROT,Math.cos(a+.2)*.5,Math.sin(a+.2)*.5,.33); }
  [-1,1].forEach(s=>{ ball(g,.18,ROT,s*.17,-.52,.34,1.1,.65,.5); strich(g,[0,-.55,.33],[s*.24,-.95,.28],.05,ROT); }); ball(g,.1,GOLD,0,-.52,.4);
}
function socke(par,x,y,z,dreh,farbe){
  const g=gedreht(par,x,y,z,dreh);
  walze(g,.19,.6,farbe,0,0,.2); ball(g,.2,farbe,0,-.3,.2); const f=ball(g,.2,farbe,.17,-.4,.2,1.5,.85,.95); f.rotation.z=-.25;
  walze(g,.23,.17,WEISS,0,.36,.2); ball(g,.1,WEISS,.38,-.46,.2,1,1,1); strich(g,[-.1,.45,.1],[0,.66,.06],.018,GOLD);
}
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  flach(walze(g,.24,.08,MESSING,0,.1,.05)); strich(g,[0,.2,.08],[0,.42,.42],.04,MESSING);
  rohr(g,.14,.32,.22,ROT,0,.34,.42,14); ball(g,.2,basis(0xffe4a0),0,.1,.42); flach(ring(g,.19,.025,MESSING,0,-.08,.42));
  schein(g,'rgba(255,205,125,.5)',0,.08,.65,1.8);
}
/* Wandbord mit großen Bandrollen */
function bandbord(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  box(g,2.8,.12,.5,HELLHOLZ,0,0,.28); [-1.1,1.1].forEach(a=>strich(g,[a,-.55,.05],[a,-.05,.45],.05,HOLZ));
  [ROT,0x3a9448,GOLD,0xf0f0f8,0x7a4ab0].forEach((f,i)=>{ const a=-1.08+i*.54; walze(g,.23,.32,f,a,.24,.28); [.07,.41].forEach(h=>walze(g,.27,.04,HELLHOLZ,a,h,.28)); ball(g,.06,HOLZ3,a,.45,.28); });
  strich(g,[-.9,.2,.5],[-.82,-.7,.52],.03,ROT); strich(g,[.3,.2,.5],[.42,-.55,.52],.03,0xf0f0f8);
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
/* Ständer mit stehenden Geschenkpapier-Rollen */
function papierrollen(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,2.3,.14,.95,HOLZ2,0,.07,0); [-1.08,1.08].forEach(a=>box(g,.14,1.15,.95,HELLHOLZ,a,.65,0)); box(g,2.3,.1,.1,HELLHOLZ,0,1.1,.43); box(g,2.3,.1,.1,HELLHOLZ,0,1.1,-.43);
  [[ROT,WEISS],[0x2c8a58,GOLD],[0x3a74c0,WEISS],[GOLD,ROT],[0x8a4ab0,HELLBLAU],[WEISS,ROT]].forEach(([f,s],i)=>{ const a=-.78+(i%3)*.78, c=i<3?-.2:.2, h=1.75+((i*7)%4)*.17;
    walze(g,.17,h,f,a,.14+h/2,c); [.55,.72,.89].forEach(u=>walze(g,.176,.08,s,a,.14+h*u,c)); walze(g,.07,.03,HOLZ3,a,.15+h,c); });
}
/* Kachelofen in Petrol mit warmer Feuertür, +z ist vorn */
function ofen(k,par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,2.1,.3,1.45,CREME,0,.15,0); box(g,1.9,1.9,1.3,PETROL,0,1.25,0); box(g,2.1,.2,1.46,CREME,0,2.3,0); box(g,1.35,1.8,1.05,PETROL,0,3.3,-.08); box(g,1.55,.18,1.2,CREME,0,4.28,-.08); ball(g,.45,PETROL2,0,4.4,-.08,1.1,.55,.8);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++){ if(i<2 && (j===1||j===2)) continue; box(g,.4,.5,.05,PETROL2,-.69+j*.46,.66+i*.57,.66); }
  for(let i=0;i<3;i++) for(let j=0;j<3;j++){ box(g,.36,.47,.05,PETROL2,-.42+j*.42,2.72+i*.54,.46); ball(g,.06,CREME,-.42+j*.42,2.72+i*.54,.49,1,1,.5); }
  box(g,.86,.86,.08,EISEN,0,.92,.66); box(g,.62,.56,.05,basis(0xff9a2a),0,.92,.7); [-.18,0,.18].forEach(a=>box(g,.05,.6,.05,EISEN,a,.92,.74)); ball(g,.07,MESSING,.36,.92,.74);
  [-.5,.1,.62].forEach((a,i)=>{ kegel(g,.09,.2,basis(0xffd040),a*.4,.76+(i%2)*.05,.725).scale.z=.02; });
  schein(g,'rgba(255,150,50,.55)',0,.95,1.0,2.2);
  return g;
}
function bank(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,2.5,.18,.85,HELLHOLZ,0,.7,0); box(g,2.5,.9,.14,HELLHOLZ,0,1.3,-.4); [-.95,-.32,.31,.94].forEach(a=>box(g,.2,.6,.05,HOLZ,a,1.28,-.31));
  [-1.2,1.2].forEach(a=>{ box(g,.16,.75,.8,HOLZ2,a,.37,0); box(g,.18,.14,.85,HOLZ2,a,1.1,0); box(g,.14,1.8,.14,HOLZ2,a,.9,-.4); ball(g,.12,ROT,a,1.86,-.4); });
  box(g,2.25,.16,.7,ROT,0,.87,.03); [-.65,.65].forEach(a=>{ ball(g,.36,PETROL2,a,1.2,-.18,1,.9,.45); ball(g,.07,GOLD,a,1.2,-.01); });
}
/* großer bunter Nussknacker als Schmuckfigur */
function nussknacker(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  walze(g,.52,.28,PETROL,0,.14,0); walze(g,.55,.06,GOLD,0,.3,0);
  [-.19,.19].forEach(a=>{ walze(g,.13,.35,SCHWARZ,a,.48,0); walze(g,.12,.45,WEISS,a,.86,0); });
  rohr(g,.34,.4,.75,ROT,0,1.45,0,14); walze(g,.4,.09,SCHWARZ,0,1.14,0); box(g,.16,.12,.06,GOLD,0,1.14,.4); [1.35,1.53,1.71].forEach(y=>ball(g,.05,GOLD,0,y,.37));
  [-1,1].forEach(v=>{ strich(g,[v*.42,1.75,0],[v*.5,1.18,.05],.1,ROT); ball(g,.11,0xf0c8a0,v*.5,1.1,.05); ball(g,.16,GOLD,v*.38,1.82,0,1,.5,1); });
  ball(g,.28,0xf0c8a0,0,2.08,0); [-.1,.1].forEach(v=>{ ball(g,.04,SCHWARZ,v,2.15,.26); ball(g,.09,WEISS,v,2.0,.27,1.3,.5,.6); }); box(g,.24,.17,.08,WEISS,0,1.86,.24); box(g,.18,.03,.03,ROT2,0,1.95,.29); ball(g,.05,0xe89080,0,2.07,.28);
  walze(g,.31,.55,SCHWARZ,0,2.55,0); walze(g,.33,.08,GOLD,0,2.34,0); ball(g,.12,ROT,0,2.94,0);
}
/* Holzschlitten zum Rodeln */
function rodel(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [-.32,.32].forEach(c=>{ strich(g,[-.85,.07,c],[.7,.07,c],.05,ROT); strich(g,[.7,.07,c],[1.0,.25,c],.05,ROT); strich(g,[1.0,.25,c],[.92,.45,c],.05,ROT); [-.6,.35].forEach(a=>strich(g,[a,.08,c],[a,.42,c],.04,HOLZ2)); });
  [-.27,-.09,.09,.27].forEach(c=>box(g,1.6,.07,.13,HELLHOLZ,-.1,.46,c)); strich(g,[.92,.45,-.32],[.92,.45,.32],.03,HOLZ2); strich(g,[.95,.42,.1],[1.3,.04,.2],.02,0xe8d8a8);
}
/* Topf mit rotem Winterblumen-Busch */
function blume(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.4,.28,.55,0xb8603a,0,.28,0,14); flach(ring(g,.4,.05,GOLD,0,.55,0));
  for(let i=0;i<9;i++){ const a=i*.7; ball(g,.22,i%2?TANNE2:0x3a8a3a,Math.cos(a)*.3,.68+(i%3)*.08,Math.sin(a)*.3,1.3,.55,.8); }
  [[0,1.02,0],[-.28,.86,.2],[.3,.88,.14],[.04,.84,-.3]].forEach(([a,y,c])=>{ for(let j=0;j<5;j++){ const w=j*1.257; const bl=ball(g,.13,ROT,a+Math.cos(w)*.12,y,c+Math.sin(w)*.12,1.4,.35,.7); bl.rotation.y=-w; } ball(g,.06,GELB,a,y+.05,c); });
}
/* Korb mit Tannenzapfen */
function zapfenkorb(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.55,.4,.45,0xb88444,0,.23,0,14); [.14,.32].forEach(y=>flach(ring(g,.43+y*.26,.035,HOLZ2,0,y,0))); flach(ring(g,.55,.06,HOLZ,0,.45,0));
  for(let i=0;i<9;i++){ const a=i*2.4, r=i?.28:0, h=gruppe(g,Math.cos(a)*r,.5+(i?0:.12),Math.sin(a)*r); h.rotation.set((i%3-1)*.7,a,.5); [0,1,2].forEach(j=>kegel(h,.15-j*.035,.14,j%2?0x8a5a30:0x6a4020,0,j*.08,0)); }
}
/* Zuckerstangen-Pfosten mit Laterne */
function pfosten(k,x,z,dreh){
  const g=gruppe(k.scene,x,0,z);
  walze(g,.38,.18,PETROL,0,.09,0); walze(g,.3,.1,GOLD,0,.22,0);
  const s=WN.zuckerstange(g,0,.2,0,3.6,dreh);
  WN.laterne(s,.98,2.0,0,1.05,MESSING);
  verschmelze(g); ohneSchatten(g); k.kreis(x,z,.42); k.verdecker(g,x,z,.4);
}

/* ---------- Förderband an der rechten Wand ---------- */
function band(k,sc){
  const X=16.85, z1=-5.6, z2=10.6, L=z2-z1, mz=(z1+z2)/2, g=gruppe(sc,0,0,0);
  box(g,1.25,.14,L,0x34343c,X,.98,mz); [-1,1].forEach(v=>{ box(g,.14,.28,L+.1,PETROL2,X+v*.7,.98,mz); box(g,.05,.08,L,GOLD,X+v*.78,1.02,mz); });
  for(let i=0;i<=6;i++){ const z=z1+.4+i*(L-.8)/6; [-.6,.6].forEach(a=>box(g,.14,.9,.14,PETROLD,X+a,.45,z)); box(g,1.2,.1,.1,PETROLD,X,.35,z); const r=quer(walze(g,.13,1.38,METALL,X,.82,z)); r.castShadow=false; }
  /* Durchlässe an beiden Enden */
  [z1,z2].forEach((z,i)=>{ const v=i?1:-1; box(g,1.8,.55,.9,ROT,X,2.05,z+v*.1); box(g,1.9,.12,1.0,GOLD,X,2.37,z+v*.1); [-.8,.8].forEach(a=>box(g,.22,1.8,.9,ROT,X+a,.9,z+v*.1));
    for(let j=0;j<5;j++) box(g,.22,.5,.05,j%2?NACHT2:NACHT,X-.5+j*.25,1.55,z-v*.33); box(g,1.4,.7,.1,NACHT,X,1.4,z+v*.45); });
  verschmelze(g); ohneSchatten(g);
  k.kasten(X,mz,1.8,L+1.1);
  const F=[[PAKET,ROT],[0x3a74c0,WEISS],[PAKET3,0x2c8a58],[ROT,GOLD],[0x7a4ab0,WEISS]], n=F.length;
  F.forEach(([f,b],i)=>{ const p=gruppe(sc,X,1.05,z1); p.userData.lebendig=true; paeckchen(p,0,0,0,.6+(i%3)*.1,.36+(i%2)*.18,.58,f,b,(i%3-1)*.18); verschmelze(p); ohneSchatten(p);
    k.anim.push(t=>{ p.position.z=z1+((t*.85+i*L/n)%L); }); });
}
/* ---------- Rohrpost an der Rückwand mit sausenden Kapseln ---------- */
function rohrpost(k,hinten,dh){
  const Y=5.45, Z=HINTEN+.34, wege=[[[-17.6,Y],[-11.2,Y],[-11.2,1.5]],[[-3.1,Y],[-11.2,Y]],[[3.1,Y],[11.3,Y]],[[17.6,Y],[11.3,Y],[11.3,1.5]]];
  [[-17.6,-3.1],[3.1,17.6]].forEach(([a,b])=>{ hell(quer(walze(dh,.11,b-a,MESSING,(a+b)/2,Y,Z))); for(let x=a+.2;x<b;x+=1.8){ hell(quer(walze(dh,.16,.14,0x9a742c,x,Y,Z))); } [a,b].forEach(x=>hell(ball(dh,.2,MESSING,x,Y,Z))); });
  [-11.2,11.3].forEach(x=>{ walze(dh,.11,Y-1.5,MESSING,x,(Y+1.5)/2,Z); for(let y=2.1;y<Y;y+=1.1) walze(dh,.16,.12,0x9a742c,x,y,Z); ball(dh,.2,MESSING,x,Y,Z); rohr(dh,.14,.34,.4,MESSING,x,1.35,Z+.02,14); flach(ring(dh,.34,.05,0x9a742c,x,1.15,Z+.02)); });
  [[0,0],[2,.5],[3,.25]].forEach(([w,start],i)=>{ const P=wege[w], c=gruppe(hinten,0,0,Z); c.userData.lebendig=true; const m=gruppe(c,0,0,0); walze(m,.17,.4,i%2?ROT:0x2c8a58,0,0,0); [-.2,.2].forEach(y=>ball(m,.17,CREME,0,y,0,1,.6,1)); verschmelze(m); ohneSchatten(c);
    const L=P.slice(1).map((p,j)=>Math.hypot(p[0]-P[j][0],p[1]-P[j][1])), ges=L.reduce((a,b)=>a+b,0);
    k.anim.push(t=>{ let s=((t*.17+start)%1)*ges, j=0; while(j<L.length-1 && s>L[j]){ s-=L[j]; j++; } const a=P[j], b=P[j+1], u=s/L[j]; c.position.x=a[0]+(b[0]-a[0])*u; c.position.y=a[1]+(b[1]-a[1])*u; c.rotation.z=Math.abs(b[0]-a[0])>.1?Math.PI/2:0; }); });
}
/* ---------- fliegende Briefe mit Flügeln (zwei Instanz-Gruppen) ---------- */
function flugbriefe(k){
  const tex=bild(128,88,(g)=>{ g.fillStyle='#fffdf6'; g.fillRect(0,0,128,88); g.strokeStyle='#7a82a0'; g.lineWidth=5; g.strokeRect(3,3,122,82); g.beginPath(); g.moveTo(4,4); g.lineTo(64,50); g.lineTo(124,4); g.stroke(); g.fillStyle='#c8281c'; g.beginPath(); g.arc(64,48,13,0,7); g.fill(); });
  const bahn=[[-10,-7,3.4,2.4,4.2,.5],[-10,2,2.6,4,4.6,-.42],[11,-7.5,3.6,2.2,4.65,-.55],[12.5,2.5,2.4,4.2,4.45,.46],[-6.5,-10,4,1.3,4.7,.38],[6.5,-9.8,3.6,1.4,4.7,-.4],[-1,-7,6.5,2.6,5.0,.27]], n=bahn.length;
  const brief=new THREE.InstancedMesh(new THREE.PlaneGeometry(.62,.43),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,color:0xf0ece0}),n);
  const fl=new THREE.InstancedMesh(GEO.sph,mat(0xffffff),n*6), o=new THREE.Object3D();
  brief.frustumCulled=false; fl.frustumCulled=false; k.scene.add(brief); k.scene.add(fl);
  const setze=t=>{ bahn.forEach((b,i)=>{ const a=t*b[5]+i*2.1, x=b[0]+Math.cos(a)*b[2], z=b[1]+Math.sin(a)*b[3], y=b[4]+Math.sin(t*2+i)*.22, schlag=Math.sin(t*11+i)*.7;
      o.position.set(x,y,z); o.scale.set(1,1,1); o.rotation.set(-.35,Math.sin(a)*.5,Math.sin(t*1.6+i)*.2); o.updateMatrix(); brief.setMatrixAt(i,o.matrix);
      [-1,1].forEach((v,j)=>{ [.27,.22,.16].forEach((L,m)=>{ const w=schlag+.34-m*.34; /* drei gestaffelte, schmale Federn */
        o.position.set(x+v*(.27+L*Math.cos(w)),y+.13-m*.08+L*Math.sin(w),z-.03-m*.012); o.scale.set(L,.036,.045); o.rotation.set(0,0,v*w); o.updateMatrix(); fl.setMatrixAt(i*6+j*3+m,o.matrix); }); }); });
    brief.instanceMatrix.needsUpdate=true; fl.instanceMatrix.needsUpdate=true; };
  setze(0); k.anim.push(setze);
}
/* Wichtel, der ein Päckchen trägt und eine Runde läuft */
function traeger(k,weg,tempo,start,o,farbe,band){
  const aussen=gruppe(k.scene,weg[0][0],0,weg[0][1]); aussen.userData.lebendig=true;
  const w=WN.wichtel(k,aussen,0,0,Math.PI/2,Object.assign({ tut:'ruhig' },o));
  const p=gruppe(w.g,0,.78,.62); paeckchen(p,0,0,0,.62,.46,.46,farbe,band,0); verschmelze(p);
  [w.armL,w.armR].forEach((a,i)=>{ a.rotation.x=-1.3; a.rotation.z=(i?-1:1)*.06; });
  ohneSchatten(aussen);
  laeufer(k,aussen,weg,tempo,start,9);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  const h=WN.huelle(k,{ B,T,H, dunkel:0x0e1830, himmelLicht:0xffecd0, grund:0x4a4658, staerke:.74, sonne:0xffdcaa, sonneStaerke:.36,
    wandBild:WN.bretterBild([48,86,128],'#142440'), bodenBild:WN.dielenBild([196,150,98],'#5a3a1c'), bodenWdh:[B/7,T/7], leiste:0xb8863c, sockel:1.25, sockelFarbe:PETROL, oeffnung:{x:AX,b:TB,h:TH} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  /* eigener Außenboden mit Loch hinter der Tür (der Schacht der Rutsche geht nach unten) */
  sc.children.forEach(m=>{ if(m.isMesh && m.position.y===-.06) m.visible=false; });
  const aussenM=basis(0x0e1830);
  [[-80,-2.7,-80,-13.5],[2.7,80,-80,-13.5],[-2.7,2.7,-80,-20.65],[-80,-18,-13.5,80],[18,80,-13.5,80],[-18,18,13.5,80]].forEach(([x1,x2,z1,z2])=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),aussenM); m.rotation.x=-Math.PI/2; m.position.set((x1+x2)/2,-.07,(z1+z2)/2); sc.add(m); });
  const tuer=baueRutsche(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const dh=gruppe(hinten,0,0,0);
  WN.schneefenster(k,dh,-4.35,3.35,HINTEN,0,{ w:2.0, h:1.6, rahmen:HELLHOLZ, mondX:380 });
  WN.schneefenster(k,dh,4.35,3.35,HINTEN,0,{ w:2.0, h:1.6, rahmen:HELLHOLZ, mondX:120 });
  WN.schneefenster(k,dh,-14.4,3.9,HINTEN,0,{ w:2.2, h:1.4, rahmen:HELLHOLZ });
  WN.schneefenster(k,dh,14.4,3.9,HINTEN,0,{ w:2.2, h:1.4, rahmen:HELLHOLZ, mondX:200 });
  [[-17.5,-8.2],[-8.2,-3.0],[3.0,8.4],[8.4,17.5]].forEach(([a,b],i)=>{ girlande(dh,[a,6.22,HINTEN+.2],[b,6.22,HINTEN+.2],.34); WN.lichterkette(k,dh,[a,6.12,HINTEN+.42],[b,6.12,HINTEN+.42],.46,12); });
  kranz(dh,-4.35,1.85,HINTEN,0);
  wandlampe(dh,5.7,1.9,HINTEN,0); wandlampe(dh,-12.35,2.9,HINTEN,0); wandlampe(dh,12.45,2.9,HINTEN,0);
  rohrpost(k,hinten,dh);
  verschmelze(dh); ohneSchatten(dh);
  /* ---------- Seitenwände ---------- */
  const seite=(wand,v)=>{ const g=gruppe(wand,0,0,0), X=v*B/2, D=-v*Math.PI/2;
    (v<0?[-8.4,5.2,10.8]:[-9.4,-1.2,6.2]).forEach((z,i)=>WN.schneefenster(k,g,X,3.55,z,D,{ w:2.4, h:1.6, rahmen:HELLHOLZ, mondX:140+i*130 }));
    [[-13.2,-6.6],[-6.6,0],[0,6.6],[6.6,13.2]].forEach(([a,b])=>{ girlande(g,[X-v*.2,6.22,a],[X-v*.2,6.22,b],.34); WN.lichterkette(k,g,[X-v*.42,6.12,a],[X-v*.42,6.12,b],.46,12); });
    if(v<0){ bandbord(g,X,3.3,-5.25,D); bandbord(g,X,3.0,8.0,D); kranz(g,X,4.0,-.7,D); [[-11.3,ROT],[-10.5,0x2c8a58],[1.9,0x3a74c0],[2.8,ROT]].forEach(([z,f])=>socke(g,X,2.5,z,D,f)); wandlampe(g,X,2.0,-6.75,D); }
    else { bandbord(g,X,3.2,-5.4,D); bandbord(g,X,3.2,2.5,D); bandbord(g,X,3.4,10.4,D); kranz(g,X,4.7,2.5,D); [[-12.0,ROT],[-7.4,0x2c8a58]].forEach(([z,f])=>socke(g,X,2.5,z,D,f)); wandlampe(g,X,3.0,-3.4,D); }
    verschmelze(g); ohneSchatten(g); };
  seite(links,-1); seite(rechts,1);

  /* ---------- Deko am Boden ---------- */
  const v=gruppe(sc,0,0,0), LD=Math.PI/2;
  /* hinten */
  WN.tanne(v,-16.3,-11.8,4.4,{ schmuck:true, topf:true }); k.kreis(-16.3,-11.8,1.3);
  WN.tanne(v,16.3,-11.8,4.4,{ schmuck:true, topf:true }); k.kreis(16.3,-11.8,1.3);
  papierrollen(v,-13.2,-12.75,0); k.kasten(-13.2,-12.75,2.4,1.1);
  papierrollen(v,13.1,-12.75,0); k.kasten(13.1,-12.75,2.4,1.1);
  WN.tanne(v,3.75,-12.7,2.1,{ schmuck:true, topf:true }); k.kreis(3.75,-12.7,.65);
  /* links */
  ofen(k,v,-17.0,-2.7,LD); k.kasten(-17.0,-2.7,1.6,2.2);
  bank(v,-17.15,5.2,LD); k.kasten(-17.15,5.2,1.2,2.7);
  nussknacker(v,-16.9,9.0,1.2); k.kreis(-16.9,9.0,.6);
  blume(v,-17.15,-9.4); k.kreis(-17.15,-9.4,.55);
  WN.tanne(v,-16.2,11.9,3.0,{ schmuck:true, schnee:true, topf:true }); k.kreis(-16.2,11.9,1.0);
  /* vorn (niedrig) */
  blume(v,-12.8,12.4); k.kreis(-12.8,12.4,.55);
  rodel(v,-6.8,12.2,.08); k.kasten(-6.65,12.2,2.3,1.0);
  zapfenkorb(v,-3.4,12.35); k.kreis(-3.4,12.35,.6);
  WN.tanne(v,2.8,12.3,1.7,{ schmuck:true, topf:true }); k.kreis(2.8,12.3,.55);
  blume(v,6.4,12.4); k.kreis(6.4,12.4,.55);
  rodel(v,10.6,12.2,Math.PI-.1); k.kasten(10.45,12.2,2.3,1.0);
  WN.tanne(v,16.1,12.2,2.6,{ schmuck:true, schnee:true, topf:true }); k.kreis(16.1,12.2,.9);
  nussknacker(v,13.4,12.1,-.25); k.kreis(13.4,12.1,.6);
  /* Inseln auf dem freien Boden */
  WN.tanne(v,-3.6,8.4,1.9,{ schmuck:true, topf:true }); k.kreis(-3.6,8.4,.6);
  WN.tanne(v,3.7,8.6,1.9,{ schmuck:true, topf:true }); k.kreis(3.7,8.6,.6);
  blume(v,12.4,8.6); k.kreis(12.4,8.6,.55);
  zapfenkorb(v,-13.6,10.0); k.kreis(-13.6,10.0,.6);
  verschmelze(v); ohneSchatten(v);
  pfosten(k,-4.6,-9.3,0); pfosten(k,4.6,-9.3,Math.PI);

  /* ---------- Boden: Läufer in der Mitte, helle Matten, Tannennadeln am Rand ---------- */
  const tep=new THREE.Mesh(new THREE.PlaneGeometry(4.4,20.4),new THREE.MeshLambertMaterial({map:teppichBild()})); tep.rotation.x=-Math.PI/2; tep.position.set(AX,.012,-1.9); tep.receiveShadow=true; sc.add(tep);
  const bo=gruppe(sc,0,0,0);
  for(let i=0;i<34;i++){ const z=-12.05+i*.62; [-2.34,2.34].forEach(x=>{ if(z<8.2) hell(box(bo,.28,.012,.05,CREME,x,.01,z)); }); }
  /* Messingstreifen im Boden: Rahmen um die Waage und Wege zu den Seiten */
  [-8.9,3.9].forEach(z=>[-1,1].forEach(s=>{ hell(box(bo,9.6,.012,.16,MESSING,s*7.2,.006,z)); hell(box(bo,9.6,.012,.07,PETROL,s*7.2,.008,z+.24)); for(let i=0;i<5;i++){ const m=hell(box(bo,.26,.014,.26,PETROL,s*(3.4+i*2),.01,z)); m.rotation.y=Math.PI/4; } }));
  verschmelze(bo);
  const nadeln=[]; for(let i=0;i<150;i++){ const c=i%4, x=(c<2?-1:1)*(15.4+zufall()*1.6), z=(c%2?-11.8:11.9)+(zufall()-.5)*2.2; nadeln.push([x,.015,z,.09+zufall()*.08,.008,.016,[TANNE,TANNE2,TANNE3][i%3],zufall()*3.14]); }
  WN.viele(sc,GEO.box,nadeln);

  band(k,sc);
  flugbriefe(k);

  /* ---------- Licht ---------- */
  flacker(k,-15.2,1.6,-2.7,0xff9a40,.5,9); flacker(k,-7.5,4.6,-8.6,0xffc880,.32,15); flacker(k,8.5,4.6,-8.6,0xffc880,.32,15);
  flacker(k,-7.0,4.8,4.5,0xffd8a0,.24,16); flacker(k,8.0,4.8,4.0,0xffd8a0,.24,16);

  /* ---------- Leben: Wichtel ---------- */
  traeger(k,[[-3.4,-7.4],[3.3,-7.6],[3.5,-1.0],[3.2,3.8],[-3.2,3.6],[-3.7,-1.6]],1.25,1.5,{ haut:0, kleid:0x2c8a58, hose:ROT },PAKET,ROT);
  traeger(k,[[5.6,9.9],[-5.8,10.0],[-5.6,5.4],[-.6,6.4],[5.2,5.0]],1.1,9,{ haut:1, kleid:ROT, hose:0x2c8a58, phase:2 },0x3a74c0,WEISS);
  const am=WN.wichtel(k,sc,15.35,5.0,LD,{ haut:2, kleid:0x7a4ab0, hose:0x2c8a58, tut:'ruhig', phase:4 }); k.kreis(15.35,5.0,.45); ohneSchatten(am.g);
  k.anim.push(t=>{ am.armL.rotation.x=-1.2+Math.sin(t*3)*.35; am.armR.rotation.x=-1.2+Math.sin(t*3+2.4)*.35; am.armR.rotation.z=.1; });
  ohneSchatten(WN.wichtel(k,sc,-4.35,-12.3,.2,{ haut:3, kleid:0x2c8a58, hose:ROT, phase:1, tut:'winkt' }).g); k.kreis(-4.35,-12.3,.45);

  [hinten,links,rechts].forEach(ohneSchatten); /* Wände und Tür werfen keinen Schatten (weniger Zeichenaufrufe) */

  return { tuer, start:[0,1.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.2,-10.0],[-11.4,-9.0],[-5.8,-8.0],[2.6,-9.8],[5.8,-8.6],[10.4,-9.4],[15.2,-10.0],[-11.0,-2.6],[-4.0,-4.4],[3.6,-3.0],
  [10.4,-2.2],[15.0,-3.2],[-15.2,7.2],[-5.6,2.4],[5.2,2.2],[11.2,5.4],[-13.0,6.0],[-5.4,8.6],[1.2,9.2],[14.4,9.4]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-8.2, z:HINTEN, wand:'hinten', steh:[-8.0,-10.9], kasten:[4.8,2.2], treffer:[4.7,4.8,1.2], baue(g,k){ /* 1 Sortierregal */
      box(g,4.5,4.1,.08,0x5a3418,0,2.1,.12);
      [.3,1.28,2.26,3.24,4.22].forEach(y=>{ box(g,4.62,.12,.95,HELLHOLZ,0,y,.55); });
      for(let i=0;i<=5;i++) box(g,.12,4.06,.92,HELLHOLZ,-2.25+i*.9,2.24,.54);
      box(g,4.8,.18,1.1,ROT,0,4.38,.55); box(g,4.86,.07,1.15,GOLD,0,4.5,.55); [-2.1,2.1].forEach(a=>box(g,.3,.3,.9,HOLZ2,a,.12,.55));
      const F=[WEISS,0xf8e8c0,ROSA,HELLBLAU];
      for(let r=0;r<4;r++) for(let c=0;c<5;c++){ const x=-1.8+c*.9, y=.36+r*.98, art=(r*3+c*2)%5;
        box(g,.4,.11,.04,MESSING,x,y-.06,1.04);
        if(art===0){ [0,1,2].forEach(j=>box(g,.62,.09,.6,F[(c+j)%4],x+(j-1)*.04,y+.07+j*.1,.6)); box(g,.09,.32,.62,ROT,x,y+.17,.6); }
        else if(art===1){ [-.2,0,.2].forEach((a,j)=>{ const m=box(g,.1,.56,.62,F[(r+j)%4],x+a,y+.3,.56); m.rotation.z=-.14; }); umschlag(g,x+.05,y+.3,.94,.5,F[(c+1)%4],ROT,.12); }
        else { umschlag(g,x-.06,y+.3,.72,.6,F[(r+c)%4],undefined,.14); umschlag(g,x+.07,y+.25,.92,.58,F[(r+c+2)%4],art===2?ROT:art===3?0x2c8a58:TINTE,-.1); } }
      /* oben: Ablagekorb mit Briefen */
      box(g,1.5,.2,.7,HOLZ,-.8,4.65,.55); [-.4,0,.42].forEach((a,i)=>umschlag(g,-.8+a,4.9,.6,.55,F[i],ROT,(i-1)*.2)); } },
  { x:-6.8, z:-3.4, steh:[-6.7,-.8], kasten:[3.7,2.2], treffer:[3.6,2.9,2.1], baue(g,k){ /* 2 Stempeltisch */
      [-1.55,1.55].forEach(a=>[-.78,.78].forEach(c=>{ box(g,.22,1.35,.22,HOLZ2,a,.68,c); ball(g,.17,HOLZ3,a,.12,c); }));
      box(g,3.3,.1,.1,HOLZ2,0,.45,-.78); [-1.55,1.55].forEach(a=>box(g,.1,.1,1.5,HOLZ2,a,.45,0));
      box(g,3.5,.18,2.0,HOLZ,0,1.42,0); box(g,3.2,.28,1.8,ROT2,0,1.2,0); [-.7,.7].forEach(a=>ball(g,.08,GOLD,a,1.2,.93));
      box(g,3.1,.04,1.65,0x2c6a48,0,1.53,0);
      /* zwei offene Stempelkissen in flachen Blechschalen */
      [[-.1,.45,ROT],[.85,.5,TINTE]].forEach(([x,z,f])=>{ box(g,.72,.14,.52,METALL,x,1.62,z); box(g,.58,.05,.38,f,x,1.71,z); });
      /* große Stempel mit Holzgriff */
      const stempel=(p,x,y,z,f,gr)=>{ const s=gruppe(p,x,y,z); s.scale.setScalar(gr||1); box(s,.46,.16,.36,f,0,.08,0); box(s,.5,.08,.4,HOLZ3,0,.2,0); walze(s,.08,.32,HELLHOLZ,0,.4,0); ball(s,.18,HELLHOLZ,0,.65,0,1,.9,1); return s; };
      stempel(g,-1.35,1.55,.45,ROT,1.15); stempel(g,-.85,1.55,-.5,TINTE,1); stempel(g,.1,1.55,-.55,0x2c8a58,.9);
      /* Stempelkarussell */
      walze(g,.52,.08,MESSING,1.1,1.59,-.4); walze(g,.07,1.0,MESSING,1.1,2.1,-.4); ball(g,.13,GOLD,1.1,2.64,-.4); flach(ring(g,.42,.04,MESSING,1.1,2.3,-.4)); [0,1,2].forEach(i=>strich(g,[1.1,2.3,-.4],[1.1+Math.cos(i*2.09)*.42,2.3,-.4+Math.sin(i*2.09)*.42],.025,MESSING));
      for(let i=0;i<6;i++){ const a=i*Math.PI/3; stempel(g,1.1+Math.cos(a)*.42,1.93,-.4+Math.sin(a)*.42,[ROT,TINTE,0x2c8a58,0x7a4ab0,GOLD,ROT2][i],.52); }
      /* gestempelte Briefe auf dem Tisch */
      [[-.7,.35,.25,WEISS],[1.45,.4,-.2,0xf8e8c0]].forEach(([x,z,d,f])=>{ const b=gruppe(g,x,1.57,z); b.rotation.y=d; box(b,.66,.03,.46,f,0,0,0); flach(ring(b,.1,.018,ROT,.14,.025,0)); [-.08,.06].forEach(c=>box(b,.24,.01,.025,0x50587a,-.14,.02,c)); });
      /* ein Stempel stempelt von selbst */
      const s=gruppe(g,-.12,1.75,.45); s.userData.lebendig=true; const sm=gruppe(s,0,0,0); stempel(sm,0,0,0,ROT2,1.05); verschmelze(sm);
      k.anim.push(t=>{ const u=Math.max(0,Math.sin(t*3.2)); s.position.y=1.74+u*u*.62; }); } },
  { x:-13.8, z:-7.2, steh:[-12.1,-5.7], r:1.25, treffer:[2.5,3.3,2.3], baue(g,k){ /* 3 Briefsack */
      const J=0xc8342c, J2=0x9a2018;
      ball(g,1.08,J,0,.84,0,1.08,.8,.95); rohr(g,.74,1.1,.9,J,0,1.3,0,20); rohr(g,.52,.74,.4,J,0,1.93,0,20);
      [-.8,.78].forEach(a=>ball(g,.38,J,a,.3,.34,1.1,.75,1)); [-.44,.5].forEach(a=>strich(g,[a,1.98,.46],[a*1.8,.86,.84],.045,J2));
      rohr(g,.78,.48,.46,J,0,2.34,0,14,true); flach(ring(g,.78,.08,J2,0,2.56,0)); walze(g,.52,.05,0x5a100c,0,2.2,0);
      flach(ring(g,.54,.07,J2,0,2.1,0));
      [[-.4,2.7,.08,.36,WEISS],[.08,2.9,-.14,-.08,0xfff0c0],[.42,2.66,.14,-.44,HELLBLAU],[-.08,2.62,.36,.12,ROSA],[.1,2.72,-.4,.3,WEISS]].forEach(([x,y,z,n,f])=>{ const q=umschlag(g,x,y,z,.66,f,ROT,n); q.rotation.x=-.25; });
      /* großes Zeichen: ein Briefumschlag flach auf dem Sack */
      const s=umschlag(g,0,1.15,1.03,.92,WEISS,ROT); s.rotation.x=-.38;
      /* zwei Briefe sind herausgerutscht und lehnen am Sack */
      [[-1.0,.42,.85,.5,0xfff0c0],[1.02,.36,.8,-.7,HELLBLAU]].forEach(([x,y,z,n,f])=>{ const q=umschlag(g,x,y,z,.62,f,TINTE,n); q.rotation.x=-.3; }); } },
  { x:6.5, z:-4.8, steh:[6.3,-2.2], kasten:[3.2,2.4], treffer:[3.1,3.9,2.2], baue(g,k){ /* 4 Paketwaage */
      const BL=0x3a68a8, BL2=0x24467a;
      box(g,2.9,.34,2.1,BL,0,.27,.1); box(g,3.0,.1,2.2,GOLD,0,.08,.1); [-1.3,1.3].forEach(a=>[-.75,.95].forEach(c=>ball(g,.14,EISEN,a,.1,c)));
      box(g,.5,.3,.5,METALL2,-.45,.58,.25); box(g,2.1,.14,1.7,METALL,-.45,.78,.25); for(let i=0;i<5;i++) box(g,.08,.025,1.6,METALL2,-1.25+i*.4,.86,.25);
      /* das Paket auf der Waage */
      paeckchen(g,-.55,.87,.25,1.35,.95,1.1,PAKET,ROT,.14); const e=gruppe(g,-.55,1.34,.25); e.rotation.y=.14; box(e,.42,.3,.03,WEISS,-.38,.02,.57); [.06,-.04].forEach(y=>box(e,.28,.025,.02,TINTE,-.38,y,.59));
      /* Säule mit großer runder Anzeige */
      box(g,.34,2.4,.34,BL2,1.05,1.55,-.55); box(g,.7,.22,.6,BL,1.05,.54,-.55);
      flach(walze(g,.86,.34,BL,1.05,3.0,-.5)); ring(g,.82,.1,GOLD,1.05,3.0,-.31);
      const m=new THREE.Mesh(new THREE.CircleGeometry(.77,32),basis(0xeeeae0,{map:waageBild()})); m.position.set(1.05,3.0,-.32); g.add(m);
      ball(g,.16,GOLD,1.05,3.98,-.5); walze(g,.07,.16,GOLD,1.05,3.86,-.5);
      const z=gruppe(g,1.05,3.0,-.27); z.userData.lebendig=true; hell(box(z,.065,.62,.025,ROT,0,.24,0)); const sp=hell(kegel(z,.07,.17,ROT,0,.6,0)); sp.scale.z=.02; hell(ball(z,.09,SCHWARZ,0,0,.02,1,1,.5));
      k.anim.push(t=>{ z.rotation.z=-.7+Math.sin(t*1.9)*.1+Math.sin(t*7)*.025; });
      /* Messinggewichte */
      [[.85,.17,.75],[1.18,.13,.65],[1.0,.1,.98]].forEach(([x,r,c])=>{ walze(g,r,r*1.6,MESSING,x,.44+r*.8,c); ball(g,r*.45,MESSING,x,.44+r*1.75,c); }); } },
  { x:13.6, z:-8.0, steh:[12.0,-6.3], r:1.05, treffer:[2.1,3.8,1.8], baue(g,k){ /* 5 Briefkasten */
      const q=gedreht(g,0,0,0,-.35), R=0xd8242c, R2=0x8a0c14;
      walze(q,.7,.14,EISEN,0,.07,0); walze(q,.28,.9,EISEN,0,.55,0); flach(ring(q,.3,.07,GOLD,0,.9,0)); box(q,1.5,.14,.95,R2,0,1.04,0);
      box(q,1.4,1.75,.85,R,0,1.98,0); const kuppel=walze(q,.7,.85,R,0,2.85,0); kuppel.rotation.x=Math.PI/2; box(q,1.52,.12,.97,R2,0,2.82,0);
      const haube=ring(q,.72,.075,SCHNEE,0,2.85,0,1.7); haube.rotation.z=Math.PI/2-.85; haube.scale.z=6; /* eine flache Schneehaube auf der Rundung */
      [-1,1].forEach(v=>ball(q,.076,SCHNEE,v*.72*Math.sin(.85),2.85+.72*Math.cos(.85),0,1,1,5.9));
      box(q,.96,.2,.08,GOLD,0,2.48,.45); box(q,.82,.09,.05,0x1a0204,0,2.48,.49);
      /* Brief steckt halb im Schlitz und wackelt */
      const b=gruppe(q,.04,2.48,.56); b.userData.lebendig=true; const bm=gruppe(b,0,0,0); const u=umschlag(bm,0,.0,.1,.56,WEISS,ROT); u.rotation.x=-1.15; verschmelze(bm);
      k.anim.push(t=>{ b.rotation.z=Math.sin(t*2.3)*.12; b.position.z=.55+Math.sin(t*1.1)*.05; });
      box(q,.98,.86,.06,GOLD,0,1.72,.44); box(q,.84,.72,.05,0xf0c838,0,1.72,.47); umschlag(q,0,1.76,.52,.62,WEISS,R); ball(q,.07,EISEN,0,1.26,.45);
      /* Fähnchen an der Seite */
      box(q,.08,.8,.08,GOLD,.76,2.5,.1); box(q,.05,.3,.42,GOLD,.78,2.78,.3); ball(q,.09,MESSING,.76,2.1,.1); } },
  { x:8.4, z:HINTEN, wand:'hinten', steh:[8.3,-11.1], kasten:[4.4,.8], treffer:[4.4,3.2,.8], trefferY:1.35, baue(g,k){ /* 6 Weltkarte */
      box(g,4.2,3.0,.1,HOLZ3,0,2.95,.12); WN.tafel(g,kartenBild(),3.86,2.68,0,2.95,.19);
      [-1,1].forEach(s=>box(g,.22,3.14,.22,HELLHOLZ,s*2.04,2.95,.2)); [1.47,4.43].forEach(y=>box(g,4.34,.22,.24,HELLHOLZ,0,y,.21));
      [-2.04,2.04].forEach(x=>[1.47,4.43].forEach(y=>ball(g,.16,GOLD,x,y,.36)));
      [-1.4,1.4].forEach(a=>strich(g,[a,4.5,.22],[0,4.98,.16],.025,GOLD)); ball(g,.11,MESSING,0,5.0,.2);
      /* Stecknadeln auf den Zielen */
      [[-1.27,.89,ROT],[-.84,-.04,0x2c8a58],[.06,1.02,GOLD],[.1,.36,ROT],[1.27,.96,0x7a4ab0],[1.33,-.25,ROT]].forEach(([x,y,f])=>{ strich(g,[x,2.95+y,.2],[x+.03,3.02+y,.38],.014,METALL); ball(g,.085,f,x+.03,3.03+y,.4); }); } },
  { x:-9.8, z:6.2, steh:[-9.3,8.7], kasten:[4.0,2.3], treffer:[3.9,2.9,2.1], baue(g,k){ /* 7 Postkarren */
      const q=gedreht(g,0,0,0,.08);
      box(q,2.7,.14,1.5,KARREND,.1,.72,0);
      [-.76,.76].forEach(c=>{ box(q,2.8,.62,.12,KARREN,.1,1.07,c); box(q,2.88,.12,.18,GOLD,.1,1.4,c); box(q,2.5,.1,.04,GELB,.1,1.0,c*1.1); });
      [-1.3,1.5].forEach(a=>{ box(q,.14,.66,1.5,KARREN,a,1.08,0); box(q,.18,.12,1.58,GOLD,a,1.42,0); });
      /* große Speichenräder */
      [-.75,1.05].forEach(a=>[-.97,.97].forEach(c=>{ ring(q,.5,.09,EISEN,a,.6,c); ring(q,.4,.035,ROT,a,.6,c); for(let i=0;i<4;i++){ const w=i*Math.PI/4; strich(q,[a-Math.cos(w)*.42,.6-Math.sin(w)*.42,c],[a+Math.cos(w)*.42,.6+Math.sin(w)*.42,c],.032,ROT); } flach(walze(q,.12,.2,GOLD,a,.6,c)); }));
      [-.75,1.05].forEach(a=>flach(walze(q,.06,1.9,EISEN,a,.6,0)));
      /* Schiebegriff */
      [-.55,.55].forEach(c=>{ strich(q,[-1.35,1.15,c],[-1.75,1.85,c],.065,KARREND); ball(q,.09,GOLD,-1.75,1.85,c); }); flach(walze(q,.075,1.25,HELLHOLZ,-1.75,1.85,0));
      /* Ladung */
      paeckchen(q,-.7,.8,-.1,.95,.95,1.0,PAKET,0x2c8a58,.1); paeckchen(q,.3,.8,.05,.85,.78,.9,PAKET3,0x3a74c0,-.12); paeckchen(q,1.08,.8,-.12,.66,1.2,.7,ROT,GOLD,.18);
      paeckchen(q,-.45,1.78,-.05,.8,.52,.68,0x8a4ab0,WEISS,.28); paeckchen(q,.36,1.6,.1,.56,.42,.52,0x3a74c0,WEISS,-.3);
      [[-1.05,1.62,.5,.32,WEISS],[.85,1.55,.52,-.25,0xfff0c0],[.2,1.5,.62,.06,ROSA]].forEach(([x,y,z,n,f])=>umschlag(q,x,y,z,.55,f,ROT,n));
      /* Laterne vorn */
      strich(q,[1.55,1.4,.6],[1.9,1.75,.6],.04,GOLD); WN.laterne(q,1.9,1.1,.6,.9,MESSING); } },
  { x:8.4, z:6.0, steh:[8.2,8.3], kasten:[2.9,1.9], treffer:[2.8,3.2,1.8], baue(g,k){ /* 8 Schreibpult */
      [-1.1,1.1].forEach(a=>{ box(g,.2,1.45,.2,HOLZ2,a,.72,.55); box(g,.2,1.9,.2,HOLZ2,a,.95,-.55); box(g,.28,.12,1.4,HOLZ3,a,.06,0); box(g,.12,.12,1.1,HOLZ2,a,.5,0); });
      box(g,2.2,.14,.14,HOLZ2,0,.5,-.55);
      box(g,2.5,.34,1.25,HOLZ,0,1.38,0); box(g,.9,.2,.04,HELLHOLZ,0,1.38,.65); ball(g,.07,GOLD,0,1.38,.69);
      /* schräge Schreibfläche */
      const p=gruppe(g,0,1.82,.04); p.rotation.x=.38;
      box(p,2.7,.14,1.5,0x8a4a22,0,0,0); box(p,2.7,.12,.12,HOLZ3,0,.1,.74);
      box(p,1.45,.03,1.1,WEISS,-.3,.09,.02); for(let i=0;i<5;i++) box(p,i===4?.5:1.1,.012,.04,0x50587a,i===4?-.6:-.3,.11,-.34+i*.17); flach(walze(p,.12,.03,ROT,.2,.115,.42)).rotation.x=0;
      box(p,.5,.03,.36,0xf8e8c0,.85,.09,.3).rotation.y=-.2;
      /* Brett oben mit Tintenfass, Kerzenlicht und Federkiel */
      box(g,2.7,.12,.5,HOLZ3,0,2.14,-.82); [-1.1,1.1].forEach(a=>box(g,.16,.4,.16,HOLZ2,a,1.95,-.72));
      walze(g,.24,.32,TINTE,.72,2.36,-.8); walze(g,.12,.12,MESSING,.72,2.57,-.8); ball(g,.07,0xe8f0ff,.62,2.42,-.59,1,1.8,.4);
      WN.laterne(g,-.85,2.2,-.82,1.15,MESSING);
      [[-.2,ROT],[.08,0x2c8a58]].forEach(([a,f])=>{ flach(walze(g,.09,.42,f,a,2.3,-.82)); flach(walze(g,.1,.07,GOLD,a,2.3,-.62)); });
      /* große weiße Feder, wippt beim Schreiben */
      const fe=gruppe(g,.72,2.55,-.8); fe.userData.lebendig=true; const fm=gruppe(fe,0,0,0);
      strich(fm,[0,0,0],[.5,1.05,.05],.025,CREME); [[.18,.38,.12],[.28,.6,.19],[.38,.82,.17],[.47,1.0,.11]].forEach(([x,y,r])=>{ const b=ball(fm,r,WEISS,x,y,.04,.75,1.7,.22); b.rotation.z=-.45; }); ball(fm,.07,ROT,.5,1.1,.05,.7,1.6,.4); verschmelze(fm);
      k.anim.push(t=>{ fe.rotation.z=Math.sin(t*2.4)*.09; fe.rotation.x=Math.sin(t*5.2)*.04; }); } },
  { x:13.2, z:1.0, steh:[11.0,2.5], r:1.5, treffer:[2.8,3.8,2.5], baue(g,k){ /* 9 Paketstapel */
      const q=gedreht(g,0,0,0,-.4);
      box(q,2.7,.16,1.9,HOLZ2,0,.1,0); [-1.1,0,1.1].forEach(a=>box(q,.3,.1,1.95,HELLHOLZ,a,.22,0));
      paeckchen(q,-.62,.26,.0,1.3,1.05,1.45,PAKET,ROT,.05); paeckchen(q,.72,.26,.05,1.2,.9,1.35,0x3a74c0,WEISS,-.08);
      paeckchen(q,-.5,1.34,-.02,1.1,.85,1.15,0x2c8a58,GOLD,-.15); paeckchen(q,.65,1.19,.08,.95,.8,1.0,PAKET3,0x8a4ab0,.2);
      paeckchen(q,.05,2.22,0,.95,.7,.9,ROT,WEISS,.35); paeckchen(q,.0,2.95,.0,.62,.5,.6,GOLD,0x2c8a58,-.2);
      WN.geschenk(q,1.0,2.02,.1,.4,.34,.4,0x8a4ab0,WEISS,-.3);
      [[-.8,.75,.76,.05],[.72,.65,.76,-.08],[-.6,1.72,.6,-.15]].forEach(([x,y,z,d])=>{ const e=gedreht(q,x,y,z,d); box(e,.46,.3,.03,WEISS,0,0,0); [.05,-.05].forEach(v=>box(e,.3,.025,.02,TINTE,-.03,v,.02)); box(e,.08,.09,.02,ROT,.15,.07,.025); }); } },
  { x:-14.4, z:1.3, steh:[-12.6,2.7], r:.95, treffer:[2.0,4.6,1.5], baue(g,k){ /* 10 Standuhr */
      const q=gedreht(g,0,0,0,.75), U=0x7a2a1c, U2=0x4a140e;
      box(q,1.6,.5,1.0,U2,0,.25,0); box(q,1.68,.1,1.06,GOLD,0,.52,0);
      box(q,1.2,1.9,.6,U,0,1.52,-.08); box(q,.16,1.9,.2,U,-.52,1.52,.3); box(q,.16,1.9,.2,U,.52,1.52,.3); box(q,.9,1.7,.04,0x24100a,0,1.52,.23);
      [.66,2.38].forEach(y=>box(q,.9,.08,.1,GOLD,0,y,.35)); [-.43,.43].forEach(a=>box(q,.06,1.75,.08,GOLD,a,1.52,.36));
      box(q,1.4,.12,.86,GOLD,0,2.53,0); box(q,1.55,1.45,.82,U,0,3.3,0); box(q,1.72,.16,.96,U2,0,4.1,0);
      const bogen=walze(q,.6,.7,U,0,4.14,0); bogen.rotation.x=Math.PI/2; ring(q,.6,.06,GOLD,0,4.16,.36,Math.PI); ball(q,.16,GOLD,0,4.86,0); [-.72,.72].forEach(a=>{ walze(q,.09,.2,GOLD,a,4.27,.2); ball(q,.13,GOLD,a,4.46,.2); });
      ring(q,.6,.07,GOLD,0,3.3,.43);
      const m=new THREE.Mesh(new THREE.CircleGeometry(.58,32),basis(0xece8dc,{map:uhrBild()})); m.position.set(0,3.3,.425); q.add(m);
      const zeiger=(l,br,f,zz)=>{ const z=gruppe(q,0,3.3,zz); z.userData.lebendig=true; hell(box(z,br,l,.022,f,0,l/2-.06,0)); return z; };
      const st=zeiger(.33,.075,SCHWARZ,.45), mi=zeiger(.5,.045,SCHWARZ,.475); ball(q,.05,GOLD,0,3.3,.5);
      const pendel=gruppe(q,0,2.28,.3); pendel.userData.lebendig=true; const pm=gruppe(pendel,0,0,0); box(pm,.05,1.1,.03,MESSING,0,-.55,0); flach(walze(pm,.24,.07,GOLD,0,-1.18,.01)); ball(pm,.09,MESSING,0,-1.18,.05,1,1,.5); verschmelze(pm);
      k.anim.push(t=>{ pendel.rotation.z=Math.sin(t*2.6)*.2; mi.rotation.z=-t*.05-1.0; st.rotation.z=-t*.0042+1.05; });
      verschmelze(g); k.verdecker(g,-14.4,1.3,.9); } }
];

return { titel:'Das Wunschzettel-Postamt', breite:36, tiefe:27, oben:['10,16,34','24,40,70','50,74,112'], baue, gegenstaende, verstecke };
})();

/* Raum 4: Der Rentierstall. Warmer Stall aus dunklem Holz mit Pflasterboden: Rentierboxen an der Rückwand, Laternen, Balken,
   Lichterketten, Schneefenster, Ofen, Holzstapel, ein Wichtel bei der Fellpflege, ein Rentier spaziert durch die Stallgasse.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 (Sattelbock) und 10 (Milchkannen) sind neu.
   Ausgang: das breite Stalltor in der Rückwand, beide Flügel schwingen nach hinten auf, dahinter Schnee, Tannen und Schneefall. */
RAEUME3D.weihnachten[3] = (function(){
const { HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STROH, STROH2, METALL, METALL2, EISEN, GOLD, ROT, ROT2, BLAU, GRUEN, CREME, SCHWARZ, WEISS, STEIN, STEIN2, SCHNEE, TANNE, TANNE2, TANNE3 } = WN;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const AX=6.6, TB=5.6, TH=4.4; /* Mitte, Breite und Höhe des Stalltors */
const BOX=0x7a4a24, BOX2=0x5a3418, LEDER=0x7a4020, ROSA=0xf4a0b0;
const HALMFARBEN=[0xf8dc80,STROH,0xd8ac38,0xfce8a0,STROH2];

/* ---------- kleine Helfer ---------- */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };   /* Walze entlang x */
const laengs=m=>{ m.rotation.x=Math.PI/2; return m; }; /* Walze entlang z, Ring flach auf dem Boden */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
/* Halme auf einer Haube (Strohhaufen): teile = [[x,y,z,Radius x,Höhe,Radius z,Anzahl]] */
function haube(par,teile){
  const L=[];
  teile.forEach(([x,y,z,a,h,c,n])=>{ for(let i=0;i<n;i++){ const az=i*2.39996+zufall()*.4, el=Math.asin(Math.min(.99,(i+.5)/n)), l=.24+zufall()*.3;
      L.push([x+Math.cos(el)*Math.cos(az)*a*1.03, y+Math.max(.02,Math.sin(el))*h*1.03, z+Math.cos(el)*Math.sin(az)*c*1.03, l,.024,.03, HALMFARBEN[i%5], -az+(zufall()-.5)*1.6, 0, -(1.45-el)*.5+(zufall()-.5)*.8]); } });
  return WN.viele(par,GEO.box,L);
}
/* lose Halme flach am Boden (man läuft darüber). stellen = [[x,z,Radius,Anzahl]] */
function bodenHalme(par,stellen){
  const L=[];
  stellen.forEach(([x,z,r,n])=>{ for(let i=0;i<n;i++){ const a=zufall()*6.283, d=Math.sqrt(zufall())*r; L.push([x+Math.cos(a)*d,.014+zufall()*.025,z+Math.sin(a)*d*.75,.22+zufall()*.34,.016,.028,HALMFARBEN[i%5],zufall()*3.14]); } });
  return WN.viele(par,GEO.box,L);
}
/* Girlande mit bunten Lämpchen (funkeln), von a nach b */
const LAMPEN=[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff];
function kette(k,par,mats,a,b,durch,n){
  const g=gruppe(par,0,0,0), P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*durch,a[2]+(b[2]-a[2])*t]; let alt=P(0);
  for(let i=1;i<=n;i++){ const p=P(i/n); strich(g,alt,p,.02,0x1c3020); alt=p; }
  for(let i=0;i<n;i++){ const p=P((i+.5)/n); ball(g,.095,mats[i%4],p[0],p[1]-.1,p[2],.8,1.15,.8); }
  ohneSchatten(g); WN.sparsam(g); return g;
}
/* grüner Kranz mit roter Schleife, Blick nach +z */
function kranz(g,x,y,z,r){
  ring(g,r,r*.24,TANNE,x,y,z); ring(g,r*1.04,r*.13,TANNE2,x,y,z+r*.13);
  for(let i=0;i<7;i++){ const a=i*.897+.3; ball(g,r*.1,i%2?ROT:GOLD,x+Math.cos(a)*r,y+Math.sin(a)*r,z+r*.28); }
  [-1,1].forEach(v=>{ ball(g,r*.2,ROT,x+v*r*.22,y-r,z+r*.28,1.4,.8,.5); strich(g,[x,y-r,z+r*.25],[x+v*r*.3,y-r*1.6,z+r*.25],r*.08,ROT); });
}
/* rotes Holzherz an einer Schnur */
function herz(g,x,y,z,r){
  strich(g,[x,y+r*2.6,z],[x,y+r*.6,z],.018,CREME);
  [-1,1].forEach(v=>ball(g,r*.62,ROT,x+v*r*.45,y+r*.25,z,1,1,.35));
  const s=box(g,r*1.05,r*1.05,r*.38,ROT,x,y-r*.12,z); s.rotation.z=Math.PI/4;
  ball(g,r*.14,WEISS,x,y+r*.05,z+r*.25);
}

/* ---------- Bilder ---------- */
function tafelBild(){
  return bild(384,288,(g)=>{ g.fillStyle='#28443a'; g.fillRect(0,0,384,288); g.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<30;i++) g.fillRect((i*71)%340,(i*47)%270,50,6);
    ['#f4c43a','#ff8a7a','#8ad0ff'].forEach((f,i)=>{ const y=62+i*82;
      g.fillStyle=f; g.beginPath(); g.moveTo(30,y+22); g.quadraticCurveTo(46,y+16,44,y-4); g.quadraticCurveTo(48,y-30,62,y-30); g.quadraticCurveTo(76,y-30,80,y-4); g.quadraticCurveTo(78,y+16,94,y+22); g.closePath(); g.fill();
      g.beginPath(); g.arc(62,y+30,9,0,7); g.fill(); g.beginPath(); g.arc(62,y-33,6,0,7); g.fill();
      g.strokeStyle='#f4f4ea'; g.lineCap='round'; g.lineWidth=8; g.beginPath(); g.moveTo(122,y); for(let a=0;a<150-i*24;a+=22) g.quadraticCurveTo(133+a,y-10,144+a,y); g.stroke();
      g.strokeStyle='#9af08a'; g.lineWidth=10; g.beginPath(); g.moveTo(308,y); g.lineTo(324,y+17); g.lineTo(356,y-20); g.stroke(); }); });
}

/* ---------- Rentierboxen an der Rückwand ---------- */
function boxen(k,sc,hinten,mats){
  const g=gruppe(hinten,0,0,0), vz=-11.15;
  [[-15.0,4.2,{ fell:0x8a5c36 },ROT],[-9.8,4.2,{ fell:0xa4764a },GRUEN],[.3,4.2,{ fell:0x9a6a40 },BLAU]].forEach(([x,w,o,farbe],i)=>{
    /* dunkle Rückwand der Box */
    box(g,w,3.5,.08,0x3c2412,x,1.75,HINTEN+.08);
    /* Pfosten */
    [-1,1].forEach(v=>{ const px=x+v*w/2; box(g,.3,3.8,.3,HOLZ2,px,1.9,vz); ball(g,.2,GOLD,px,3.98,vz);
      /* Seitenwand mit Gitterstäben */
      box(g,.16,1.5,2.3,BOX2,px,.75,-12.35); box(g,.2,.14,2.3,HOLZ3,px,1.55,-12.35);
      for(let j=0;j<4;j++) walze(g,.04,1.1,METALL2,px,2.15,-13.1+j*.5);
      box(g,.18,.14,2.3,HOLZ3,px,2.75,-12.35); });
    /* Halbtür vorn */
    box(g,w-.3,1.2,.14,BOX,x,.68,vz); box(g,w-.2,.14,.22,HELLHOLZ,x,1.34,vz); box(g,w-.3,.12,.18,HOLZ3,x,.14,vz);
    for(let j=1;j<6;j++) box(g,.04,1.1,.02,HOLZ3,x-w/2+j*w/6,.7,vz+.08);
    [-1,1].forEach(v=>{ strich(g,[x-v*(w/2-.3),.22,vz+.11],[x+v*(w/2-.3),1.2,vz+.11],.055,HELLHOLZ); });
    /* Querbalken über der Box mit Herz in der Boxfarbe */
    box(g,w+.3,.26,.34,HOLZ3,x,3.75,vz); herz(g,x,3.1,vz+.05,.27); ball(g,.16,farbe,x,3.75,vz+.2,1.8,1,.4);
    /* Stroh in der Box */
    haube(g,[[x-1.1,0,-12.6,.9,.45,.7,60],[x+1.1,0,-12.4,.8,.35,.7,50]]);
    const r=WN.rentier(k,sc,x,-12.3,-Math.PI/2,{ gr:1.12, fell:o.fell, phase:i*2.3+.4 });
    r.beine.forEach(b=>{ b.visible=false; }); ohneSchatten(r.g);
    k.kasten(x,-12.35,w+.35,2.55);
    kette(k,g,mats,[x-w/2,3.6,vz+.22],[x+w/2,3.6,vz+.22],.35,9);
  });
  verschmelze(g); ohneSchatten(g);
}

/* ---------- Ausgang: breites Stalltor ---------- */
function baueAusgang(k,sc,hinten){
  const g=gruppe(hinten,0,0,0), x1=AX-TB/2, x2=AX+TB/2;
  [-1,1].forEach(v=>{ const px=AX+v*(TB/2+.2); box(g,.42,TH+.3,.5,HOLZ3,px,(TH+.3)/2,-13.4); box(g,.5,.4,.58,STEIN2,px,.2,-13.4);
    /* Laternen neben dem Tor */
    strich(g,[px,3.4,-13.1],[px+v*.55,3.45,-12.8],.04,EISEN); WN.laterne(g,px+v*.55,2.75,-12.8,1.05); });
  box(g,TB+1.1,.46,.62,HOLZ3,AX,TH+.28,-13.34);
  /* Schnee und Tannengrün auf dem Torbalken, große goldene Glocke */
  for(let i=0;i<13;i++) ball(g,.3,SCHNEE,x1-.35+i*(TB+.7)/12,TH+.55,-13.25,1.2,.45+(i%3)*.12,.9);
  for(let i=0;i<22;i++){ const x=x1-.2+i*(TB+.4)/21, y=TH+.18-Math.abs(Math.sin(i*Math.PI/7))*.28; ball(g,.19,i%2?TANNE:TANNE2,x,y,-12.98,1.4,.85,.8); if(i%4===2) ball(g,.09,ROT,x,y-.05,-12.8); }
  const gl=gruppe(g,AX,TH+1.12,-13.05); rohr(gl,.16,.4,.55,GOLD,0,0,0,18); laengs(ring(gl,.4,.06,GOLD,0,-.27,0)); ball(gl,.1,0x8a6010,0,-.36,0); ball(gl,.12,GOLD,0,.3,0);
  [-1,1].forEach(v=>{ ball(gl,.22,ROT,v*.36,.36,0,1.5,.7,.5); strich(gl,[0,.35,0],[v*.55,.05,0],.06,ROT); });
  verschmelze(g);
  /* Torflügel mit hellen Streben, Eisenbändern und Griffring */
  const fluegel=[1,-1].map(v=>{
    const f=gruppe(sc,v>0?x1:x2,0,-13.42), w=TB/2-.02, m=v*w/2;
    box(f,w,TH-.04,.16,0x9a4a24,m,TH/2,0);
    for(let i=1;i<6;i++) box(f,.045,TH-.1,.02,0x6a2e12,v*i*w/6,TH/2,.09);
    [[.16,2.2],[2.45,4.24]].forEach(([a,b])=>{ [a,b].forEach(y=>box(f,w-.14,.17,.07,0xe0b468,m,y,.12));
      strich(f,[v*.16,a,.12],[v*(w-.16),b,.12],.07,0xe0b468); strich(f,[v*.16,b,.12],[v*(w-.16),a,.12],.07,0xe0b468); });
    [.16,w-.1].forEach(q=>box(f,.15,TH-.2,.08,0xe0b468,v*q,TH/2,.12));
    [.75,3.65].forEach(y=>{ box(f,.9,.13,.06,EISEN,v*.5,y,.18); ball(f,.07,EISEN,v*.95,y,.18); });
    ring(f,.17,.045,EISEN,v*(w-.42),1.62,.22);
    return f; });
  /* Zahlenschloss: hängt am rechten Flügel genau in der Mitte, auf dunklem Beschlag */
  const rechts=fluegel[1], sx=-TB/2+.02;
  box(rechts,1.5,.2,.08,EISEN,sx+.35,2.36,.2); const schloss=WN.zahlenschloss(rechts,sx,2.42,.34); schloss.scale.setScalar(1.35);
  fluegel.forEach(verschmelze);
  /* draußen: Schneeboden, Winternacht, Tannen, fallender Schnee */
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(36,10),mat(0xdce8f8)); boden.rotation.x=-Math.PI/2; boden.position.set(AX,-.012,-18.55); boden.receiveShadow=true; sc.add(boden);
  const himmel=new THREE.Mesh(new THREE.PlaneGeometry(40,13),basis(0xffffff,{map:WN.winterBild({ mondX:236 })})); himmel.position.set(AX,5.2,-23.4); sc.add(himmel);
  const a=gruppe(sc,0,0,0);
  [[-3.6,-15.6,3.4],[3.5,-15.9,3.0],[-5.8,-18.4,4.4],[5.6,-18.8,4.0],[-2.9,-20.4,3.2],[2.6,-21.2,3.6],[9.0,-17.0,3.6],[-9.2,-16.6,3.8]].forEach(([dx,z,h])=>WN.tanne(a,AX+dx,z,h,{ schnee:true }));
  [[-2.4,-14.6,.6],[2.7,-15.0,.8],[-1.7,-18.0,.5],[3.6,-18.0,.7],[.4,-21.8,1.0]].forEach(([dx,z,r])=>ball(a,r,SCHNEE,AX+dx,0,z,1.5,.5,1));
  /* Spur im Schnee */
  [[-.2,-14.4],[.25,-15.3],[-.15,-16.3],[.3,-17.4],[0,-18.7],[.4,-20]].forEach(([dx,z])=>ball(a,.17,0xa8bcdc,AX+dx,.0,z,1,.15,1.5));
  WN.sparsam(a); ohneSchatten(a);
  WN.schneefall(k,sc,AX-8,AX+8,0,6,-21,-14.2,170);
  return ausgang(k,{ steh:[AX,-11.5], durch:[AX,-16.2], name:'Stalltor mit Zahlenschloss', einfach:'Tor mit Schloss',
    treffer:{ x:AX, y:TH/2, z:-13.25, b:TB, h:TH, t:.6 }, schildOben:[AX,5.0,-12.7], glanz:[AX,2.45,-12.8],
    bewege:auf=>{ fluegel[0].rotation.y=auf*1.85; fluegel[1].rotation.y=-auf*1.85; } });
}

/* ---------- Wände und Deko ---------- */
function waende(k,h,mats){
  const sc=h.sc, hg=gruppe(h.hinten,0,0,0), L=gruppe(h.links,0,0,0), R=gruppe(h.rechts,0,0,0);
  /* Fachwerk: senkrechte Balken und Streben */
  [-17.7,-6.8,-2.3,17.7].forEach(x=>box(hg,.34,H,.18,HOLZ3,x,H/2,HINTEN+.09));
  box(hg,15.0,.22,.2,HOLZ3,-10.4,4.7,HINTEN+.1); box(hg,7.8,.22,.2,HOLZ3,14.1,4.7,HINTEN+.1); box(hg,5.9,.22,.2,HOLZ3,.65,4.7,HINTEN+.1);
  [-14.4,-9.4,.3,13.8].forEach((x,i)=>{ [-1,1].forEach(v=>strich(hg,[x+v*2.1,6.25,HINTEN+.1],[x+v*.5,4.8,HINTEN+.1],.09,HOLZ)); kranz(hg,x,5.35,HINTEN+.2,.42); });
  kranz(hg,-4.55,5.4,HINTEN+.2,.46);
  WN.schneefenster(k,h.hinten,12.8,3.0,HINTEN+.02,0,{ w:2.8, h:2.0, mondX:100 });
  /* Brett mit gefalteten Decken unter dem Fenster */
  box(hg,3.6,.14,.7,HOLZ,12.8,1.5,HINTEN+.4);
  [[11.62,ROT],[12.8,0x2c6a40],[13.98,BLAU]].forEach(([x,c])=>{ const y=1.85, z=HINTEN+.42;
    quer(walze(hg,.28,.96,c,x,y,z));
    [-.14,.14].forEach(v=>{ const q=ring(hg,.285,.028,CREME,x+v,y,z); q.rotation.y=Math.PI/2; });
    [-.34,.34].forEach(v=>{ const q=ring(hg,.29,.035,LEDER,x+v,y,z); q.rotation.y=Math.PI/2; });
    [-1,1].forEach(v=>{ [.2,.11].forEach(rr=>{ const q=ring(hg,rr,.022,CREME,x+v*.485,y,z); q.rotation.y=Math.PI/2; }); });
    /* loses Ende mit Fransen */
    box(hg,.8,.26,.05,c,x,1.56,HINTEN+.79); for(let i=0;i<6;i++) box(hg,.045,.12,.03,CREME,x-.33+i*.132,1.38,HINTEN+.79); });
  [11.2,14.4].forEach(x=>strich(hg,[x,.95,HINTEN+.14],[x,1.44,HINTEN+.66],.06,HOLZ3));
  k.kasten(12.8,-13.1,3.6,.75);
  kette(k,hg,mats,[-17.8,6.2,-13.2],[-6.8,6.2,-13.2],.55,18); kette(k,hg,mats,[-6.8,6.2,-13.2],[3.3,6.2,-13.2],.55,16); kette(k,hg,mats,[9.9,6.2,-13.2],[17.8,6.2,-13.2],.5,13);
  /* Seitenwände */
  [[L,-1],[R,1]].forEach(([g,v])=>{
    [-9.2,-.8,7.6].forEach(z=>{ box(g,.2,H,.34,HOLZ3,v*17.92,H/2,z); strich(g,[v*17.88,4.8,z],[v*17.88,6.2,z+1.5],.09,HOLZ); strich(g,[v*17.88,4.8,z],[v*17.88,6.2,z-1.5],.09,HOLZ);
      strich(g,[v*17.85,4.25,z],[v*17.2,4.25,z],.045,EISEN); WN.laterne(g,v*17.2,3.55,z,1.0); });
    box(g,.18,.22,26.6,HOLZ3,v*17.9,4.72,0);
  });
  [[h.links,-1,-5.0,100],[h.links,-1,3.4,400],[h.rechts,1,-5.0,380],[h.rechts,1,3.4,130]].forEach(([w,v,z,m])=>WN.schneefenster(k,w,v*17.96,3.0,z,-v*Math.PI/2,{ w:2.6, h:1.9, mondX:m }));
  /* Kränze, Decken an Stangen, Herzen und Zuckerstangen */
  [[L,-1],[R,1]].forEach(([g,v])=>{
    [[-11.4,0],[-2.0,1],[11.0,2]].forEach(([z,i])=>{ const q=gruppe(g,v*17.9,0,z); q.rotation.y=-v*Math.PI/2;
      if(i===1){ kranz(q,-.6,3.2,.1,.5); herz(q,.65,2.7,.1,.28); }
      else { const c=[ROT,0x2c6a40,BLAU][(i+(v>0?1:0))%3]; quer(walze(q,.06,2.2,HELLHOLZ,0,2.9,.22)); [-1,1].forEach(s=>box(q,.1,.1,.24,EISEN,s*1.05,2.9,.1));
        box(q,1.7,1.25,.07,c,0,2.28,.28); [1.82,2.02].forEach(y=>box(q,1.72,.08,.09,CREME,0,y,.28)); for(let j=0;j<10;j++) box(q,.05,.18,.04,CREME,-.76+j*.17,1.57,.28); } });
    [6.0,9.0].forEach(z=>{ const q=gruppe(g,v*17.86,2.5,z); q.rotation.y=-v*Math.PI/2; WN.zuckerstange(q,-.12,0,0,1.0,0).rotation.z=.35; WN.zuckerstange(q,.12,0,.08,1.0,Math.PI).rotation.z=-.35; ball(q,.14,ROT,0,.38,.18,1.6,.7,.5); });
  });
  [hg,L,R].forEach(g=>{ verschmelze(g); ohneSchatten(g); });
}

/* Stallpfosten mit Laterne (bekommt einen Verdecker) */
function pfosten(k,sc,x,z){
  const g=gruppe(sc,x,0,z);
  walze(g,.42,.35,STEIN,0,.17,0); box(g,.34,4.4,.34,HOLZ2,0,2.4,0); box(g,.5,.18,.5,HOLZ3,0,4.68,0); ball(g,.22,SCHNEE,0,4.8,0,1.1,.5,1.1);
  [2.2,2.55,2.9].forEach((y,i)=>laengs(ring(g,.27,.06,i%2?WEISS:ROT,0,y,0)));
  strich(g,[0,4.0,0],[0,4.05,.62],.05,EISEN); strich(g,[0,3.5,0],[0,4.0,.5],.035,EISEN);
  verschmelze(g); WN.laterne(g,0,3.35,.62,1.1);
  k.kreis(x,z,.45); k.verdecker(g,x,z,.4);
}
function holzstapel(k,g,x,z){
  for(let r=0;r<4;r++) for(let i=0;i<7-r;i++){ const px=x-1.2+r*.2+i*.4, y=.2+r*.34; laengs(walze(g,.2,1.0,i%2?0x7a5030:0x66401f,px,y,z)); laengs(walze(g,.15,1.02,0xc89864,px,y,z)); }
  [-1,1].forEach(v=>box(g,.16,1.3,.2,HOLZ3,x+v*1.55,.65,z));
  k.kasten(x,z,3.3,1.15);
}
function ofen(k,g,x,z){
  box(g,2.0,.1,1.8,STEIN2,x,.05,z);
  [-1,1].forEach(a=>[-1,1].forEach(b=>strich(g,[x+a*.5,.1,z+b*.4],[x+a*.42,.5,z+b*.32],.08,SCHWARZ)));
  rohr(g,.62,.62,1.2,EISEN,x,1.05,z,18); [.5,1.6].forEach(y=>laengs(ring(g,.64,.06,SCHWARZ,x,y,z))); walze(g,.68,.1,SCHWARZ,x,1.7,z);
  box(g,.62,.5,.08,SCHWARZ,x,1.0,z+.6); box(g,.46,.34,.04,basis(0xff9a2a),x,1.0,z+.65); [-.12,0,.12].forEach(v=>box(g,.04,.36,.03,SCHWARZ,x+v,1.0,z+.68));
  walze(g,.18,4.9,EISEN,x,4.15,z-.2);
  /* roter Teekessel */
  ball(g,.28,ROT,x-.18,1.97,z+.1,1,.8,1); strich(g,[x-.4,1.95,z+.1],[x-.66,2.18,z+.1],.05,ROT); ring(g,.2,.03,SCHWARZ,x-.18,2.12,z+.1,Math.PI);
  schein(g,'rgba(255,150,50,.6)',x,1.0,z+.9,1.7);
  k.kasten(x,z,2.0,1.8);
}
function rodel(k,g,x,z){
  [-1,1].forEach(s=>{ const v=s*.72;
    const P=[[-1.25,.11],[.9,.11],[1.2,.17],[1.4,.36],[1.42,.58],[1.27,.72],[1.12,.66]];
    P.forEach((p,i)=>{ if(i){ strich(g,[x+P[i-1][0],P[i-1][1],z+v],[x+p[0],p[1],z+v],.105,ROT); ball(g,.105,ROT,x+p[0],p[1],z+v); } }); ball(g,.105,ROT,x-1.25,.11,z+v); ball(g,.13,GOLD,x+1.12,.66,z+v);
    [-.85,.5].forEach(q=>strich(g,[x+q,.12,z+v],[x+q,.6,z+s*.42],.065,HOLZ2));
    box(g,2.05,.12,.13,HOLZ2,x-.18,.62,z+s*.42); });
  for(let i=0;i<5;i++) box(g,.28,.08,.98,HELLHOLZ,x-.98+i*.4,.72,z);
  strich(g,[x+1.35,.5,z-.72],[x+1.35,.5,z+.72],.045,HOLZ3);
  [-1,1].forEach(s=>strich(g,[x+1.35,.5,z+s*.3],[x+1.75,.05,z],.025,CREME));
  k.kasten(x+.1,z,3.1,1.7);
}
function bank(k,g,x,z){
  [-1.15,1.15].forEach(a=>{ box(g,.18,.62,.7,HOLZ3,x+a,.31,z); box(g,.16,1.25,.14,HOLZ3,x+a,.92,z-.38); });
  box(g,2.8,.14,.85,HOLZ,x,.69,z); [1.1,1.42].forEach(y=>box(g,2.8,.2,.1,HOLZ,x,y,z-.38));
  box(g,1.1,.14,.7,ROT,x-.6,.83,z+.03); [-.25,.25].forEach(a=>box(g,.09,.15,.72,CREME,x-.6+a,.835,z+.03));
  /* sitzende Katze, schaut nach vorn */
  const kx=x+.65, F=0xe08a30, D=0xa85a18;
  ball(g,.3,F,kx,1.06,z-.04,1,1.15,1); ball(g,.18,CREME,kx,1.04,z+.2,.85,1.3,.6);
  [-1,1].forEach(v=>{ ball(g,.19,F,kx+v*.2,.92,z-.04,.8,.9,1.2); strich(g,[kx+v*.1,1.1,z+.24],[kx+v*.11,.8,z+.34],.065,F); ball(g,.085,CREME,kx+v*.11,.8,z+.37,1,.65,1.2); });
  [1.04,1.2].forEach(y=>[-1,1].forEach(v=>ball(g,.09,D,kx+v*.25,y,z,.45,.35,1.5)));
  ball(g,.27,F,kx,1.54,z+.08,1.1,.95,.95); ball(g,.12,CREME,kx,1.47,z+.29,1.35,.8,.7); ball(g,.035,ROSA,kx,1.5,z+.38);
  [-1,1].forEach(v=>{ const o=kegel(g,.11,.26,F,kx+v*.19,1.82,z+.06); o.rotation.z=-v*.35; const i=kegel(g,.055,.15,ROSA,kx+v*.185,1.81,z+.13); i.rotation.z=-v*.35;
    ball(g,.055,0x8ae060,kx+v*.11,1.6,z+.31,1,1,.5); ball(g,.025,SCHWARZ,kx+v*.11,1.6,z+.345,.55,1.5,.5);
    [-.03,.05].forEach(h=>strich(g,[kx+v*.08,1.46,z+.37],[kx+v*.42,1.46+h,z+.34],.008,WEISS)); });
  [-.09,0,.09].forEach(v=>strich(g,[kx+v,1.77,z+.2],[kx+v*.7,1.69,z+.31],.02,D));
  const S=[[.2,.86,-.2],[.45,.84,-.05],[.48,.84,.22],[.32,.84,.38]]; S.forEach((p,i)=>{ if(i){ const a=S[i-1]; strich(g,[kx+a[0],a[1],z+a[2]],[kx+p[0],p[1],z+p[2]],.075,F); ball(g,.075,i===3?D:F,kx+p[0],p[1],z+p[2]); } });
  k.kasten(x,z-.05,3.0,1.1);
}
/* Hafersack aus Sackleinen: zugebunden mit Stoffzipfeln oder offen mit Hafer */
function hafersack(g,x,z,dreh,c,offen){
  const q=gruppe(g,x,0,z); q.rotation.y=dreh;
  const D=0x8a6c3c;
  box(q,.82,.55,.6,c,0,.3,0); ball(q,.5,c,0,.36,0,1,.72,.74); rohr(q,.34,.46,.55,c,0,.78,0,8);
  [-1,1].forEach(v=>{ const e=kegel(q,.13,.34,c,v*.47,.13,.16); e.rotation.z=-v*1.25; strich(q,[v*.18,.98,.29],[v*.3,.5,.38],.014,D); });
  if(offen){ laengs(ring(q,.35,.09,c,0,1.08,0)); walze(q,.32,.06,0xe8c050,0,1.07,0); ball(q,.28,0xf0cc60,0,1.08,0,1,.55,1);
    for(let i=0;i<16;i++){ const a=i*2.4, d=.05+(i%5)*.05; ball(q,.035,0xffe08a,Math.cos(a)*d,1.23-d*.35,Math.sin(a)*d,1.6,.7,.8); } }
  else { rohr(q,.15,.34,.2,c,0,1.14,0,8); laengs(ring(q,.17,.05,ROT2,0,1.25,0));
    for(let i=0;i<5;i++){ const a=i*1.257, f=kegel(q,.12,.36,c,Math.cos(a)*.15,1.42,Math.sin(a)*.15); f.rotation.set(Math.PI-Math.sin(a)*.6,0,Math.cos(a)*.6); f.scale.z=.05; }
    strich(q,[0,1.25,.2],[.16,.96,.4],.022,ROT2); }
  /* aufgenähter Flicken mit Ähre */
  box(q,.42,.4,.03,CREME,0,.5,.385); strich(q,[0,.36,.41],[0,.65,.41],.014,0x8a6010); [0,1,2].forEach(i=>[-1,1].forEach(v=>{ const b=ball(q,.05,0xd8a428,v*.06,.46+i*.08,.41,.65,1.3,.3); b.rotation.z=-v*.55; }));
}
function eule(k,sc,x,y,z){
  const g=gruppe(sc,x,y,z); g.userData.lebendig=true; const r=gruppe(g,0,0,0), F=0xf0ece4;
  ball(r,.3,F,0,.34,0,.95,1.2,.9); [-1,1].forEach(v=>{ ball(r,.17,0xcac2b4,v*.25,.3,0,.45,1.2,.9); ball(r,.08,0xf0a020,v*.1,.04,.14,1,.5,1.2); });
  verschmelze(r);
  const kopf=gruppe(g,0,.84,0); ball(kopf,.25,F,0,0,0); [-1,1].forEach(v=>{ kegel(kopf,.07,.16,F,v*.16,.23,0); ball(kopf,.085,0xffc030,v*.1,.03,.2,1,1,.5); ball(kopf,.04,SCHWARZ,v*.1,.03,.25); });
  const s=kegel(kopf,.05,.13,0xd88018,0,-.07,.27); s.rotation.x=Math.PI*.75; verschmelze(kopf); ohneSchatten(g);
  k.anim.push(t=>{ kopf.rotation.y=Math.sin(t*.8)*.7; });
}

/* ---------- Gegenstände (Reihenfolge = ort 1 bis 10) ---------- */
const gegenstaende=[
  { x:-9.4, z:-5.8, steh:[-9.2,-3.9], kasten:[3.5,1.7], treffer:[3.5,2.4,1.7], baue(g){ /* 1 Futterkrippe: Futterraufe mit schrägen Sprossen und Heu */
      [-1,1].forEach(v=>{ const x=v*1.55; strich(g,[x,.06,-.72],[x,1.85,.62],.1,HOLZ2); strich(g,[x,.06,.72],[x,1.85,-.62],.1,HOLZ2); box(g,.26,.12,1.7,HOLZ3,x,.06,0); ball(g,.11,GOLD,x,.84,0,.8,1,1); });
      quer(walze(g,.09,3.2,HOLZ3,0,.72,0));
      [-1,1].forEach(s=>{ quer(walze(g,.11,3.4,HELLHOLZ,0,1.84,s*.66)); for(let i=0;i<9;i++){ const x=-1.36+i*.34; strich(g,[x,.74,s*.1],[x,1.82,s*.66],.05,HOLZ); } });
      [[-.9,1.25,.42],[0,1.28,.45],[.9,1.25,.42]].forEach(([x,y,r])=>ball(g,r,0xb89028,x,y,0,1.35,1,.75));
      haube(g,[[-.85,1.45,0,.72,.62,.55,110],[.05,1.5,0,.72,.74,.55,120],[.9,1.45,0,.7,.58,.55,100]]);
      const L=[]; for(let i=0;i<70;i++){ const x=-1.3+(i*.618%1)*2.6, s=i%2?1:-1, y=.95+(i*.37%1)*.85; L.push([x,y,s*(.14+(y-.74)*.5+.05),.03,.34,.03,i%9?HALMFARBEN[i%5]:0x9cac44,0,s*(.3+(i%3)*.3),((i%5)-2)*.35]); } WN.viele(g,GEO.box,L);
      bodenHalme(g,[[-.9,.5,.5,16],[.7,-.45,.5,14],[.2,.55,.45,12]]); } },
  { x:-12.6, z:2.6, steh:[-12.3,4.6], kasten:[3.4,1.5], treffer:[3.4,2.0,1.5], baue(g){ /* 2 Heuballen: zwei unten, einer oben, mit Schnüren */
      const ballen=(x,y,z,dreh,farbe)=>{ const q=gruppe(g,x,y,z); q.rotation.y=dreh; box(q,1.55,.8,1.05,farbe,0,.4,0); [-1,1].forEach(v=>box(q,.1,.83,1.08,0xb83a22,v*.4,.4,0));
        const L=[]; for(let i=0;i<150;i++){ const f=i%3, u=zufall()-.5, w=zufall()-.5; const p=f===0?[u*1.55,.815,w*1.05]:(f===1?[u*1.55,.4+w*.74,.535]:[(i%2?1:-1)*.785,.4+w*.74,u*1.0]);
          L.push([p[0],p[1],p[2],f===2?.025:.2+zufall()*.18,.025,f===2?.24:.025,HALMFARBEN[i%5],0,f===0?0:(f===1?0:(zufall()-.5)*.8),f===1?(zufall()-.5)*.8:0]); }
        WN.viele(q,GEO.box,L);
        for(let i=0;i<16;i++){ const x2=-.75+(i%8)*.21, z2=i<8?.5:-.5; strich(q,[x2,.76,z2],[x2+((i%3)-1)*.14,.98,z2*1.18],.016,HALMFARBEN[i%5]); } };
      ballen(-.82,0,0,.04,0xe8bc40); ballen(.82,0,0,-.04,0xdcae34); ballen(-.1,.81,-.02,.14,0xf0c850);
      bodenHalme(g,[[-1.5,.6,.55,18],[1.4,.65,.55,16],[0,.75,.5,14]]); } },
  { x:-3.4, z:3.4, steh:[-3.2,5.4], kasten:[3.4,1.5], treffer:[3.4,2.2,1.5], baue(g,k){ /* 3 Wassertrog mit Schwengelpumpe */
      [-1,1].forEach(v=>{ box(g,.28,.34,1.15,HOLZ3,v*.95,.17,0); box(g,.14,.74,1.28,HOLZ2,v*1.38,.68,0); });
      [-1,1].forEach(s=>{ const w=box(g,2.74,.72,.14,HOLZ,0,.66,s*.55); w.rotation.x=s*.14; [.45,.82].forEach(y=>box(g,2.84,.09,.04,METALL2,0,y,s*(.56+(y-.34)*.14+.04))); });
      box(g,2.74,.1,1.0,HOLZ3,0,.34,0);
      box(g,2.68,.06,1.1,0x1f4e6a,0,.76,0);
      [-1,1].forEach(s=>{ box(g,2.95,.14,.17,HOLZ2,0,1.04,s*.62); box(g,.2,.14,1.3,HOLZ2,s*1.42,1.04,0); });
      laengs(ring(g,.17,.008,0x4a86a4,.62,.795,-.2));
      [[-.8,.15,.4],[-.5,-.2,2.1],[.1,.22,1.2],[-.15,-.05,2.8]].forEach(([x,z,a])=>{ const h=box(g,.3,.015,.025,STROH,x,.8,z); h.rotation.y=a; });
      /* Pumpe hinten rechts */
      walze(g,.17,1.9,0x2c7a5a,1.1,.95,-.74); ball(g,.2,0x2c7a5a,1.1,1.95,-.74); strich(g,[1.1,1.65,-.74],[.62,1.62,-.25],.09,0x2c7a5a); walze(g,.1,.14,0x1f5a42,.62,1.55,-.25);
      strich(g,[1.1,1.9,-.74],[1.58,2.14,-.74],.05,EISEN); ball(g,.1,ROT,1.6,2.15,-.74);
      const tropf=[0,1,2].map(i=>{ const q=gruppe(g,.62,1.4,-.25); q.userData.lebendig=true; ball(q,.065,0x9ae0ff,0,0,0,.8,1.4,.8); q.castShadow=false; return q; });
      k.anim.push(t=>tropf.forEach((q,i)=>{ const u=(t*1.1+i/3)%1; q.position.y=1.43-u*u*.62; })); } },
  { x:-4.4, z:-5.9, steh:[-4.2,-4.2], kasten:[3.0,1.1], treffer:[3.0,3.3,1.1], baue(g,k){ /* 4 Geschirr mit Glöckchen auf einem Holzgestell */
      [-1,1].forEach(v=>{ box(g,.22,2.95,.22,HOLZ2,v*1.28,1.48,0); box(g,.34,.14,1.1,HOLZ3,v*1.28,.07,0); strich(g,[v*1.28,.12,.45],[v*1.28,.75,0],.06,HOLZ3); strich(g,[v*1.28,.12,-.45],[v*1.28,.75,0],.06,HOLZ3); ball(g,.17,GOLD,v*1.28,3.08,0); });
      quer(walze(g,.12,2.8,HOLZ,0,2.82,0));
      /* großer roter Brustgurt als Schlaufe */
      const P=[[-.95,2.82],[-1.02,2.25],[-.9,1.65],[-.62,1.22],[-.22,.98],[.22,.98],[.62,1.22],[.9,1.65],[1.02,2.25],[.95,2.82]];
      P.forEach((p,i)=>{ if(i){ strich(g,[P[i-1][0],P[i-1][1],.18],[p[0],p[1],.18],.13,0xc0242e); ball(g,.13,0xc0242e,p[0],p[1],.18); } });
      [-1,1].forEach(v=>{ strich(g,[v*.95,2.82,.18],[v*.95,2.98,0],.1,0xc0242e); strich(g,[v*.4,2.82,.1],[v*.12,1.9,.14],.065,LEDER); ring(g,.14,.045,GOLD,v*.12,1.85,.16); });
      quer(walze(g,.06,.26,LEDER,0,1.85,.15));
      P.slice(1,9).forEach(([x,y],i)=>{ const q=gruppe(g,x*1.02,y,.34); q.userData.lebendig=true;
        walze(q,.03,.12,GOLD,0,-.06,0); ball(q,.17,GOLD,0,-.22,0); box(q,.24,.03,.04,0x6a4a08,0,-.25,.155); ball(q,.035,0x6a4a08,0,-.31,.14); verschmelze(q);
        k.anim.push(t=>{ q.rotation.z=Math.sin(t*2.2+i*.9)*.14; }); }); } },
  { x:9.8, z:3.4, steh:[9.5,5.4], kasten:[2.5,1.8], treffer:[2.5,2.0,1.8], baue(g){ /* 5 Möhrenkiste */
      const A=0xb8864a, D=0x7a5228;
      box(g,2.1,.1,1.35,D,0,.12,0);
      [-1,1].forEach(s=>{ [.3,.56,.82].forEach(y=>{ box(g,2.1,.21,.09,A,0,y,s*.66); box(g,.09,.21,1.25,A,s*1.02,y,0); }); [-1,1].forEach(v=>box(g,.18,1.05,.18,HOLZ2,s*1.03,.52,v*.64)); });
      box(g,1.9,.45,1.15,0x8a4408,0,.5,0);
      const moehre=(x,y,z,rx,rz,l)=>{ const q=gruppe(g,x,y,z); q.rotation.set(rx,0,rz); rohr(q,.17,.02,l,0xf47a1c,0,-l/2+.15,0,10); ball(q,.17,0xf47a1c,0,.15,0,1,.5,1);
        [-.5,0,.5].forEach((a,i)=>{ strich(q,[0,.18,0],[a*.22,.5+(i===1?.1:0),(i-1)*.08],.028,0x3a9a3a); ball(q,.075,0x4cb044,a*.25,.54+(i===1?.1:0),(i-1)*.09,.7,1.5,.7); }); };
      for(let i=0;i<8;i++) moehre(-.77+i*.22,.95+(i%2)*.08,-.28,-.35-(i%3)*.12,((i%5)-2)*.22,.7);
      for(let i=0;i<7;i++) moehre(-.68+i*.225,.98,.22,.35+(i%2)*.2,((i%4)-1.5)*.35,.7);
      for(let i=0;i<5;i++) moehre(-.65+i*.33,.93,.02,1.35,(i%2?1.5:-1.4),.75);
      moehre(.95,.15,.98,0,1.5,.75);
      /* helles Möhrenzeichen vorn */
      box(g,.72,.56,.04,CREME,0,.56,.73); const z=gruppe(g,-.02,.52,.77); z.rotation.z=.6; rohr(z,.12,.01,.4,0xf47a1c,0,-.04,0,8).scale.z=.3; [-.4,0,.4].forEach(a=>strich(z,[0,.16,0],[a*.2,.32,0],.025,0x3a9a3a)); } },
  { x:-4.55, z:HINTEN, wand:'hinten', steh:[-4.55,-11.5], kasten:[3.2,.9], treffer:[3.2,2.9,.9], trefferY:1.5, baue(g){ /* 6 Stalltafel */
      const y=2.95;
      box(g,3.2,2.45,.12,0xa8743c,0,y,.2);
      const q=new THREE.Mesh(new THREE.PlaneGeometry(2.86,2.12),new THREE.MeshLambertMaterial({map:tafelBild(),emissive:0x14201c})); q.position.set(0,y,.27); g.add(q);
      [-1,1].forEach(s=>{ box(g,3.34,.18,.2,HELLHOLZ,0,y+s*1.17,.24); box(g,.18,2.5,.2,HELLHOLZ,s*1.57,y,.24); [-1,1].forEach(v=>ball(g,.08,GOLD,s*1.57,y+v*1.17,.36)); });
      box(g,2.9,.1,.34,HOLZ,0,1.64,.4);
      [[-.9,WEISS],[-.45,0xffe27a],[0,0xff9a8a]].forEach(([x,c])=>quer(walze(g,.05,.34,c,x,1.74,.44)));
      box(g,.45,.14,.22,BLAU,.9,1.76,.42);
      [-1,1].forEach(s=>strich(g,[s*1.1,y+1.22,.26],[0,y+1.62,.22],.03,LEDER)); ball(g,.09,EISEN,0,y+1.62,.24); } },
  { x:-8.2, z:7.0, steh:[-7.9,4.9], kasten:[3.3,2.1], treffer:[3.3,1.3,2.1], baue(g){ /* 7 Strohlager mit Schlafdecke */
      [[-.85,.12,0,1.0,.5,.95],[.2,.15,-.15,1.15,.62,1.0],[1.0,.1,.15,.85,.45,.85]].forEach(([x,y,z,a,h,c])=>ball(g,1,0xc89a28,x,y,z,a*.95,h*.9,c*.95));
      haube(g,[[-.85,.12,0,1.0,.5,.95,150],[.2,.15,-.15,1.15,.62,1.0,190],[1.0,.1,.15,.85,.45,.85,110]]);
      bodenHalme(g,[[0,0,1.85,110]]);
      /* weiche blaue Decke: folgt dem Strohhaufen, hängt an den Seiten herab, runde Ecken, umgeschlagene Kante */
      const P=(u,v,hoch)=>[.3+u*.86*Math.sqrt(1-v*v*.28), .96-.24*u*u-.46*v*v+.035*Math.sin(u*7+v*4)+.025*Math.sin(v*9)+(hoch||0), .1+v*.88*Math.sqrt(1-u*u*.28)];
      const geo=new THREE.PlaneGeometry(2,2,16,16), a=geo.attributes.position;
      for(let i=0;i<a.count;i++){ const q=P(a.getX(i),-a.getY(i)); a.setXYZ(i,q[0],q[1],q[2]); }
      geo.computeVertexNormals();
      teil(g,geo,mat(BLAU,{side:THREE.DoubleSide}),0,0,0,1,1,1);
      const kante=(f,r,c)=>{ let alt=f(-1); for(let i=1;i<=10;i++){ const q=f(-1+i/5); strich(g,alt,q,r,c); ball(g,r,c,q[0],q[1],q[2]); alt=q; } ball(g,r,c,...f(-1)); };
      kante(t=>P(-.86,t,.06),.11,CREME);             /* umgeschlagene Kante am Kopfende */
      kante(t=>P(.7,t,.012),.028,WEISS); kante(t=>P(.86,t,.012),.016,WEISS);
      kante(t=>P(t,1,0),.035,0x28569a); kante(t=>P(1,t,0),.035,0x28569a);
      ball(g,.42,ROT,-.95,.72,-.25,1.2,.45,.85); ball(g,.08,CREME,-.95,.92,-.25,1,.5,1); } },
  { x:11.4, z:-4.6, steh:[11.0,-2.7], kasten:[2.3,1.5], treffer:[2.3,2.3,1.5], baue(g){ /* 8 Pflegekiste mit Bürste, Flasche und Schwamm */
      const A=0x2f8a62, D=0x1c5a3e;
      box(g,2.0,.12,1.2,D,0,.08,0);
      [-1,1].forEach(s=>{ box(g,2.0,.72,.1,A,0,.5,s*.57); box(g,.1,.72,1.1,A,s*.96,.5,0); box(g,2.08,.09,.15,CREME,0,.88,s*.57); box(g,.15,.09,1.2,CREME,s*.96,.88,0); box(g,.14,1.55,.18,HELLHOLZ,s*.96,1.05,0); });
      quer(walze(g,.09,2.15,HOLZ2,0,1.82,0)); [-1,1].forEach(s=>ball(g,.12,GOLD,s*1.08,1.82,0));
      box(g,1.82,.5,1.0,D,0,.42,0);
      /* Fellbürste */
      const b=gruppe(g,-.5,1.12,.24); b.rotation.set(-.5,.1,.1); ball(b,.3,HELLHOLZ,0,0,0,1.5,1,.38); for(let i=0;i<7;i++) for(let j=0;j<3;j++) box(b,.07,.07,.2,j===1?0x3a2a18:0x5a4630,-.3+i*.1,-.13+j*.13,.17); box(b,.5,.09,.07,LEDER,0,0,-.14);
      /* Flasche */
      walze(g,.18,.62,0x2ca0d0,.35,1.12,-.15); ball(g,.18,0x2ca0d0,.35,1.43,-.15,1,.6,1); walze(g,.08,.2,WEISS,.35,1.6,-.15); box(g,.24,.22,.03,WEISS,.35,1.12,.035);
      /* Schwamm und Kamm */
      box(g,.45,.34,.36,ROSA,.6,1.0,.25); [[.5,1.19,.2],[.68,1.19,.32],[.7,1.19,.15]].forEach(([x,y,z])=>ball(g,.055,0xd8708a,x,y,z,1,.4,1));
      box(g,.5,.14,.08,ROT,-.3,1.15,-.3); for(let i=0;i<8;i++) box(g,.03,.2,.05,ROT,-.52+i*.063,1.3,-.3);
      /* Zeichen: Herz vorn */
      ball(g,.3,CREME,0,.5,.62,1,1,.2); [-1,1].forEach(v=>ball(g,.1,ROT,v*.075,.55,.69,1,1,.4)); const s=box(g,.17,.17,.06,ROT,0,.48,.69); s.rotation.z=Math.PI/4; } },
  { x:4.2, z:2.4, steh:[4.0,4.3], kasten:[2.4,1.8], treffer:[2.4,2.3,1.8], baue(g){ /* 9 Sattelbock mit Sattel */
      const q=gruppe(g,0,0,0); q.rotation.y=.32;
      /* Holzbock mit gespreizten Beinen */
      [-1,1].forEach(v=>{ [-1,1].forEach(s=>{ strich(q,[v*.98,.05,s*.6],[v*.82,1.05,s*.08],.095,HELLHOLZ); box(q,.26,.09,.22,HOLZ3,v*.98,.05,s*.6); }); strich(q,[v*.92,.42,.38],[v*.92,.42,-.38],.055,HOLZ2); });
      quer(walze(q,.17,2.15,HOLZ,0,1.08,0)); [-1,1].forEach(v=>quer(walze(q,.18,.07,HOLZ3,v*1.08,1.08,0))); strich(q,[-.92,.42,0],[.92,.42,0],.06,HOLZ2);
      /* kurze rote Satteldecke mit goldenem Saum */
      box(q,1.4,.07,.66,ROT,0,1.28,0); [-1,1].forEach(s=>{ const d=box(q,1.4,.36,.06,ROT,0,1.13,s*.37); d.rotation.x=-s*.3; const r=box(q,1.42,.07,.08,GOLD,0,.96,s*.425); r.rotation.x=-s*.3; });
      /* Sattel: Seitenform mit Sitzmulde */
      const L=0x6e3414, L2=0x46200c, HELL=0xc9823e;
      const form=(punkte,tiefe)=>{ const f=new THREE.Shape(); f.moveTo(punkte[0][0],punkte[0][1]); punkte.slice(1).forEach(p=>{ if(p.length>2) f.quadraticCurveTo(p[0],p[1],p[2],p[3]); else f.lineTo(p[0],p[1]); });
        return new THREE.ExtrudeGeometry(f,{ depth:tiefe, bevelEnabled:true, bevelThickness:.035, bevelSize:.035, bevelSegments:2, curveSegments:10 }); };
      teil(q,form([[-.74,0],[.7,0],[.76,.3,.62,.48],[.5,.54,.4,.38],[.02,.04,-.38,.28],[-.58,.62,-.78,.52],[-.84,.3,-.74,0]],.5),L,0,1.33,-.25,1,1,1);
      /* flache Bögen vorn und hinten */
      [[.57,1.82,.25],[-.7,1.87,.31]].forEach(([x,y,r])=>{ const b=ring(q,r,.055,L2,x,y-.07,0,Math.PI); b.rotation.y=Math.PI/2; b.scale.y=.62; });
      [-1,1].forEach(s=>{
        /* helles U-förmiges Sattelblatt mit dunklem Rand */
        const w=gruppe(q,0,1.54,s*.4); w.rotation.x=-s*.14;
        const U=[[-.46,0],[.48,0],[.5,-.42],[.46,-.76,.04,-.76],[-.4,-.76,-.44,-.4]];
        teil(w,form(U,.03),HELL,0,0,-.015,1,1,1);
        const R2=[[-.46,0],[-.44,-.4],[-.36,-.68],[-.16,-.77],[.14,-.77],[.38,-.67],[.5,-.42],[.48,0]]; R2.forEach((p,i)=>{ if(i) strich(w,[R2[i-1][0],R2[i-1][1],s*.05],[p[0],p[1],s*.05],.028,L2); });
        /* Riemen und Steigbügel */
        strich(q,[.06,1.5,s*.43],[.1,.84,s*.62],.045,L2);
        const b=ring(q,.19,.045,0xe4ecf2,.1,.63,s*.62,Math.PI); b.scale.y=1.2; box(q,.47,.09,.17,0xe4ecf2,.1,.61,s*.62); box(q,.34,.03,.12,METALL2,.1,.665,s*.62);
        ball(q,.055,GOLD,-.55,1.62,s*.31); ball(q,.055,GOLD,.5,1.6,s*.31); }); } },
  { x:-12.9, z:-3.6, steh:[-12.5,-1.7], kasten:[2.6,1.6], treffer:[2.6,2.2,1.6], baue(g){ /* 10 Milchkannen */
      const kanne=(x,z,s,band)=>{ const q=gruppe(g,x,0,z); q.scale.setScalar(s); const M=0xc4d0da;
        rohr(q,.45,.47,1.15,M,0,.6,0,18); rohr(q,.23,.45,.35,M,0,1.35,0,18); walze(q,.23,.24,M,0,1.62,0); walze(q,.31,.1,METALL,0,1.78,0); ball(q,.17,METALL,0,1.83,0,1,.6,1); ball(q,.07,METALL2,0,1.96,0);
        [.1,1.16].forEach(y=>laengs(ring(q,.47,.04,METALL2,0,y,0))); laengs(ring(q,.465,.07,band,0,.72,0));
        [-1,1].forEach(v=>{ const h=ring(q,.19,.045,METALL2,v*.35,1.45,0); h.scale.y=1.15; });
        box(q,.07,.7,.02,0xf0f8ff,-.2,.55,.43); };
      kanne(-.68,.12,1.05,ROT); kanne(.35,-.22,1.15,BLAU); kanne(.8,.42,.82,ROT);
      /* ein abgenommener Deckel liegt vor den Kannen */
      walze(g,.3,.08,METALL,-.1,.05,.65); ball(g,.08,METALL2,-.1,.13,.65); } }
];

function baue(k){
  const sc=k.scene;
  const h=WN.huelle(k,{ B,T,H, himmelLicht:0xffe8c4, grund:0x4e3420, staerke:.74, sonne:0xffdca8, sonneStaerke:.38, dunkel:0x160e0a,
    wandBild:WN.bretterBild([134,88,52],'#2a1808'), bodenBild:WN.pflasterBild([168,138,106],'#54402c'), bodenWdh:[B/7,T/7], leiste:HOLZ3, sockel:1.3, sockelFarbe:BOX2, oeffnung:{ x:AX, b:TB, h:TH } });
  const mats=LAMPEN.map(c=>basis(c));
  const tuer=baueAusgang(k,sc,h.hinten);
  boxen(k,sc,h.hinten,mats);
  waende(k,h,mats);
  k.anim.push(t=>mats.forEach((m,i)=>{ if(m.color && m.color.set) m.color.set(LAMPEN[i]).multiplyScalar(.82+.18*Math.sin(t*2.2+i*1.7)); }));

  /* ---------- Ausstattung am Boden ---------- */
  const m=gruppe(sc,0,0,0);
  ofen(k,m,16.2,-11.6);
  holzstapel(k,m,-15.8,10.2); holzstapel(k,m,-15.9,7.8);
  rodel(k,m,5.6,11.4);
  bank(k,m,-2.0,11.6);
  /* Hafersäcke */
  hafersack(m,11.55,11.55,.25,0xbf9c62); hafersack(m,12.75,11.7,-.3,0xa8854e); hafersack(m,12.2,10.65,.1,0xcaaa70,true);
  k.kasten(12.15,11.35,2.3,2.1);
  /* Besen an einem Halter an der rechten Wand */
  { const x=17.1, z=8.4; box(m,.7,.14,1.0,HOLZ3,x+.35,2.2,z); [-.25,.25].forEach(v=>{ strich(m,[x,.55,z+v],[x+.45,2.7,z+v],.06,HELLHOLZ); box(m,.4,.2,.34,ROT,x-.02,.46,z+v); box(m,.44,.36,.32,STROH2,x-.07,.2,z+v); }); k.kasten(17.3,8.4,1.0,1.3); }
  verschmelze(m);
  const t=gruppe(sc,0,0,0);
  [[16.0,6.6,2.8],[-16.2,-.6,2.6],[16.3,-4.6,2.2],[-9.8,11.7,2.4],[2.0,11.8,2.0],[16.0,11.6,3.4]].forEach(([x,z,hh])=>{ WN.tanne(t,x,z,hh,{ schmuck:true, topf:true }); k.kreis(x,z,hh*.3); });
  verschmelze(t); ohneSchatten(t);
  pfosten(k,sc,-15.4,-5.4); pfosten(k,sc,15.2,-7.6); pfosten(k,sc,-12.2,9.8); pfosten(k,sc,9.0,9.8);

  bodenHalme(sc,[[-15.2,-9.6,1.2,50],[-9.4,-5.6,2.3,70],[-4.4,-10.4,1.5,35],[1.0,-10.4,1.6,45],[14.0,-10.0,1.2,25],[-12.6,2.8,2.4,80],[-14.8,5.2,1.6,40],[-3.4,3.8,1.2,18],
    [14.0,.6,2.4,90],[9.8,3.8,1.6,25],[-8.2,7.0,2.7,70],[-1.0,-4.0,1.3,25],[7.4,-2.4,1.5,30],[1.0,6.6,1.6,35],[-6.4,.4,1.5,35],[8.0,7.4,1.4,30],[-14.2,-7.2,1.1,25],[12.4,-6.8,1.1,22]]);

  /* ---------- Leben ---------- */
  /* ein Rentier spaziert durch die Gasse vor den Boxen */
  const lauf=WN.rentier(k,sc,-5,-8.3,0,{ gr:1.0, fell:0x946238, laeuft:true, nickt:false, phase:1.1 });
  laeufer(k,lauf.g,[[-11.6,-8.4],[1.6,-8.4],[1.6,-9.35],[-11.6,-9.35]],1.25,8.2,9);
  /* ein Rentier wird gebürstet */
  WN.rentier(k,sc,14.2,.2,Math.PI,{ gr:1.05, fell:0xa4764a, phase:4.2 }); k.kasten(14.1,.2,3.0,1.2);
  const w=WN.wichtel(k,sc,14.0,-.95,0,{ tut:'ruhig', haut:2, gr:.95, kleid:GRUEN }); k.kreis(14.0,-1.0,.4);
  box(w.armR,.34,.14,.22,HELLHOLZ,0,-.56,.04); box(w.armR,.3,.1,.18,0x4a3420,0,-.67,.04);
  k.anim.push(zeit=>{ w.armR.rotation.x=-1.25+Math.sin(zeit*3.4)*.3; w.armR.rotation.z=Math.sin(zeit*1.7)*.25; });
  eule(k,sc,-6.8,4.82,-13.2);
  maeuschen(k,[[-12.0,5.6],[-11.4,8.8],[-5.2,9.4],[-4.8,5.8],[-9.0,4.6]],1.5,0);
  maeuschen(k,[[7.0,5.6],[7.6,8.0],[13.8,8.4],[13.4,4.8],[9.4,6.4]],1.8,5);

  /* ---------- Licht (5 Punktlichter) ---------- */
  flacker(k,-12.4,3.6,-8.8,0xffc064,.55,11);
  flacker(k,-1.4,3.8,-9.0,0xffc874,.45,11);
  flacker(k,13.6,3.2,-9.4,0xffb050,.6,11);
  flacker(k,-1.0,4.8,4.0,0xffd090,.35,15);
  flacker(k,AX,3.2,-15.6,0x9cc4ff,.6,9);

  return { tuer, start:[0,-1.6] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-16.6,-7.2],[-13.6,-9.0],[-6.8,-4.4],[-1.4,-10.4],[3.0,-10.4],[10.6,-10.2],[13.8,-5.8],[16.4,-1.8],[-15.8,2.0],[-15.2,5.4],[-10.4,-.6],[-6.0,1.0],[1.2,-4.6],[7.6,-1.0],[14.6,4.4],[-12.0,7.2],[-4.6,8.8],[1.6,8.4],[8.8,6.8],[15.4,9.2]];

return { titel:'Der Rentierstall', breite:B, tiefe:T, oben:['22,12,6','56,34,18','100,66,38'], baue, gegenstaende, verstecke };
})();

/* Raum 5: Die Schlittenhalle. Große festliche Halle am Nordpol: tiefrote Bretterwände mit goldenen Leisten, Holzbögen,
   nachtblauer Fliesenboden mit rotem Teppich zum Hallentor, Tannen, Zuckerstangen, Lichterketten und Winterfenster.
   Der Weihnachtsmann winkt neben dem großen Schlitten, Wichtel beladen ihn, zwei Rentiere warten.
   Gegenstände 1 bis 8 wie im 2D-Szenario, 9 und 10 sind neu.
   Ausgang: das Hallentor. Die Torflügel fahren auseinander, dahinter Nachthimmel, Schneeland, Mond und fallender Schnee. */
RAEUME3D.weihnachten[4] = (function(){
const { ROT, ROT2, WEISS, CREME, GELB, BLAU, GRUEN, SCHWARZ, METALL, METALL2, EISEN, GOLD, HOLZ, HOLZ2, HOLZ3, HELLHOLZ, STROH, SCHNEE, RINDE } = WN;
const B=36, T=27, H=6.4, HINTEN=-13.5;
const TB=8.4, TH=4.8;                              /* Hallentor: Breite, Höhe (Mitte x=0) */
const NACHTBLAU=0x24285a, ROTDUNKEL=0x6e141a, GOLD2=0xb8861c, TOR=0x2f6a5a, TOR2=0x1c4a3e, STEIN=0x8a8ca8, STEIN2=0x5c5e7e, BOGEN=0x8a5a38;

const hell=m=>{ m.castShadow=false; return m; };
const flach=m=>{ m.rotation.x=Math.PI/2; return m; };   /* Walze nach vorn zeigen lassen bzw. Ring flach legen */
const quer=m=>{ m.rotation.z=Math.PI/2; return m; };    /* Walze entlang x */
const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
const gedreht=(par,x,y,z,dreh)=>{ const g=gruppe(par,x,y,z); g.rotation.y=dreh||0; return g; };
const lebt=g=>{ g.userData.lebendig=true; return g; };
/* gemeinsame Leuchtfarben, damit verschmelze() sie zusammenfassen kann */
let LEUCHT={};
const leucht=c=>LEUCHT[c]||(LEUCHT[c]=basis(c));
/* Leuchtteile aus den Bausteinen (Tannenlichter, Laternenglas) auf die gemeinsamen Farben umstellen und neu zusammenfassen */
const einheit=g=>{ g.traverse(m=>{ if(m.isMesh && m.material && m.material.type==='MeshBasicMaterial' && !m.material.transparent && !m.material.map && m.material.color) m.material=leucht(m.material.color.getHex()); }); verschmelze(g); return g; };

/* Lichterkette von a nach b, hängt um 'durch' durch, n Lämpchen (gemeinsame Farben, die im Raum funkeln) */
const KETTE=[0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff];
function kette(par,a,b,durch,n){
  const g=gruppe(par,0,0,0), P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*durch,a[2]+(b[2]-a[2])*t]; let alt=P(0);
  for(let i=1;i<=n;i++){ const p=P(i/n); strich(g,alt,p,.018,0x1c3020); alt=p; }
  for(let i=0;i<n;i++){ const p=P((i+.5)/n); hell(ball(g,.09,leucht(KETTE[i%4]),p[0],p[1]-.09,p[2],.8,1.15,.8)); }
  WN.sparsam(g);
}

/* ---------- Bilder ---------- */
/* Boden: große nachtblaue Steinplatten */
function bodenBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#232048'; g.fillRect(0,0,512,512);
    for(let r=0;r<4;r++) for(let s=-1;s<4;s++){ const x=s*128+(r%2)*64, v=Math.floor(zufall()*18)-9;
      const mal=xx=>{ g.fillStyle='rgb('+(66+v)+','+(64+v)+','+(112+v)+')'; g.fillRect(xx+2,r*128+2,124,124); g.fillStyle='rgba(200,210,255,.1)'; g.fillRect(xx+6,r*128+6,116,7); };
      mal(x); if(x<0) mal(x+512); }
    for(let i=0;i<500;i++){ g.fillStyle=i%2?'rgba(220,225,255,.09)':'rgba(10,8,30,.14)'; g.fillRect(zufall()*500,zufall()*500,2+zufall()*7,2+zufall()*4); } });
}
/* Nachthimmel draußen (90 x 8, Unterkante bei y=-0.5) */
function himmelBild(){
  return bild(2048,192,(g)=>{ const v=g.createLinearGradient(0,0,0,192); v.addColorStop(0,'#0a1236'); v.addColorStop(.55,'#1c2e66'); v.addColorStop(1,'#6a8cc8'); g.fillStyle=v; g.fillRect(0,0,2048,192);
    [['rgba(90,255,170,.4)',108,13,0],['rgba(160,130,255,.34)',122,10,2]].forEach(([f,y,w,p])=>{ g.strokeStyle=f; g.lineWidth=w; g.lineCap='round'; g.beginPath(); for(let x=0;x<=2048;x+=16){ const yy=y+Math.sin(x/70+p)*9+Math.sin(x/190+p)*6; x?g.lineTo(x,yy):g.moveTo(x,yy); } g.stroke(); });
    for(let i=0;i<340;i++){ g.fillStyle='rgba(255,255,255,'+(.45+zufall()*.55)+')'; const s=1+Math.floor(zufall()*3); g.fillRect(zufall()*2040,zufall()*150,s,s); }
    const huegel=(f,y,h,p)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(0,192); for(let x=0;x<=2048;x+=10) g.lineTo(x,y+Math.sin(x/75+p)*h+Math.sin(x/31+p)*h*.35); g.lineTo(2048,192); g.fill(); };
    huegel('#8aa4d8',156,9,0); huegel('#c4d6f6',172,6,2);
    for(let i=0;i<60;i++){ const x=10+i*34+zufall()*16, y=166+zufall()*12; g.fillStyle='#1f4a48'; g.beginPath(); g.moveTo(x-8,y+8); g.lineTo(x,y-14-(i%3)*4); g.lineTo(x+8,y+8); g.fill(); } });
}
/* Flugplan: Weltkarte der Nacht mit goldener Flugroute von Haus zu Haus, ohne Schrift */
function planBild(){
  return bild(768,512,(g)=>{ g.fillStyle='#142a5c'; g.fillRect(0,0,768,512);
    g.strokeStyle='rgba(140,190,255,.22)'; g.lineWidth=3; for(let x=64;x<768;x+=96){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,512); g.stroke(); } for(let y=64;y<512;y+=96){ g.beginPath(); g.moveTo(0,y); g.lineTo(768,y); g.stroke(); }
    const land=(P,f)=>{ g.fillStyle=f; g.beginPath(); P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); };
    land([[40,90],[190,50],[280,130],[230,210],[250,300],[150,420],[90,330],[120,230],[40,170]],'#3e8a5a');
    land([[400,260],[500,220],[600,270],[570,350],[640,440],[500,470],[430,380]],'#3e8a5a');
    land([[420,60],[560,40],[710,100],[690,180],[560,200],[470,150]],'#4c9c66');
    const orte=[[130,130],[200,350],[350,240],[500,320],[610,110],[690,390],[380,90]];
    g.strokeStyle='#ffd84a'; g.lineWidth=9; g.setLineDash([20,16]); g.lineCap='round'; g.beginPath(); g.moveTo(380,90); [[130,130],[200,350],[350,240],[500,320],[690,390],[610,110],[380,90]].forEach((p,i,P)=>{ const a=i?P[i-1]:[380,90]; g.quadraticCurveTo((a[0]+p[0])/2+30,(a[1]+p[1])/2-40,p[0],p[1]); }); g.stroke(); g.setLineDash([]);
    const farben=['#e8402e','#ffd23a','#6ae07a','#6ab8ff','#ee7c22','#d870d0'];
    orte.slice(0,6).forEach(([x,y],i)=>{ g.fillStyle='#fff4d0'; g.fillRect(x-22,y-6,44,32); g.fillStyle=farben[i]; g.beginPath(); g.moveTo(x-30,y-4); g.lineTo(x,y-34); g.lineTo(x+30,y-4); g.closePath(); g.fill(); g.fillStyle='#7a4a24'; g.fillRect(x-7,y+8,14,18); });
    /* Startpunkt: Schneeflocke */
    g.fillStyle='#ffffff'; g.beginPath(); g.arc(380,90,34,0,7); g.fill(); g.strokeStyle='#2a6ab0'; g.lineWidth=6; for(let i=0;i<3;i++){ const a=i*Math.PI/3; g.beginPath(); g.moveTo(380-Math.cos(a)*25,90-Math.sin(a)*25); g.lineTo(380+Math.cos(a)*25,90+Math.sin(a)*25); g.stroke(); }
    g.fillStyle='#fff4c8'; g.beginPath(); g.arc(714,56,28,0,7); g.fill(); g.fillStyle='#142a5c'; g.beginPath(); g.arc(728,46,24,0,7); g.fill(); });
}
/* Erdkugel für den Reiseglobus mit roter Flugroute */
function erdBild(){
  return bild(512,256,(g)=>{ g.fillStyle='#3a9ad8'; g.fillRect(0,0,512,256);
    const fleck=(x,y,rx,ry,dr)=>{ g.fillStyle='#6ab458'; g.beginPath(); g.ellipse(x,y,rx,ry,dr,0,7); g.fill(); };
    [[60,80,42,28,.4],[92,132,22,40,-.3],[200,70,46,24,0],[222,128,28,44,.2],[300,86,60,30,-.2],[352,120,30,22,.5],[420,176,34,22,0],[474,76,24,30,.6],[150,190,18,14,0],[20,160,16,24,0]].forEach(f=>fleck(...f));
    g.fillStyle='#ffffff'; g.fillRect(0,0,512,26); for(let x=0;x<512;x+=32){ g.beginPath(); g.arc(x+16,26,19,0,7); g.fill(); } g.fillRect(0,236,512,20);
    g.strokeStyle='#e02a20'; g.lineWidth=7; g.setLineDash([14,9]); g.beginPath(); for(let x=0;x<=512;x+=8){ const y=112+Math.sin(x/512*Math.PI*4)*48; x?g.lineTo(x,y):g.moveTo(x,y); } g.stroke(); g.setLineDash([]);
    [0,64,192,320,448].forEach(x=>{ const y=112+Math.sin(x/512*Math.PI*4)*48; g.fillStyle='#ffd23a'; g.beginPath(); g.arc(x,y,9,0,7); g.fill(); }); });
}
/* Kompass: Windrose ohne Buchstaben */
function roseBild(){
  return bild(512,512,(g)=>{ g.fillStyle='#fff6dc'; g.fillRect(0,0,512,512); g.strokeStyle='#8a6010'; g.lineWidth=9; [236,176].forEach(r=>{ g.beginPath(); g.arc(256,256,r,0,7); g.stroke(); });
    for(let i=0;i<48;i++){ const a=i*Math.PI/24; g.lineWidth=i%6?4:11; g.beginPath(); g.moveTo(256+Math.cos(a)*(i%6?210:192),256+Math.sin(a)*(i%6?210:192)); g.lineTo(256+Math.cos(a)*234,256+Math.sin(a)*234); g.stroke(); }
    const zacke=(a,l,b,f1,f2)=>{ [[1,f1],[-1,f2]].forEach(([v,f])=>{ g.fillStyle=f; g.beginPath(); g.moveTo(256,256); g.lineTo(256+Math.cos(a+v*.5)*b,256+Math.sin(a+v*.5)*b); g.lineTo(256+Math.cos(a)*l,256+Math.sin(a)*l); g.closePath(); g.fill(); }); };
    for(let i=0;i<4;i++) zacke(i*Math.PI/2+Math.PI/4,126,52,'#3a6ab0','#8ab0e0');
    for(let i=0;i<4;i++) zacke(i*Math.PI/2,170,62,'#b8261e','#e8b830'); });
}

/* ---------- Draußen vor dem Tor ---------- */
function baueDraussen(k,hinten){
  const hg=new THREE.Mesh(new THREE.PlaneGeometry(90,8),basis(0xffffff,{map:himmelBild()})); hg.position.set(0,3.5,-26.4); hinten.add(hg);
  const d=gruppe(hinten,0,0,0);
  hell(box(d,90,.1,12.6,0xd4e2fa,0,-.09,-20.2));
  /* Startspur im Schnee */
  [-1.1,1.1].forEach(x=>hell(box(d,.22,.02,11,0x92a8d8,x,-.02,-19.6)));
  for(let i=0;i<8;i++) [-2.4,2.4].forEach((x,j)=>ball(d,.1,leucht([0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][(i+j)%4]),x,.14,-15.2-i*1.2));
  /* Schneehaufen */
  [[-5.4,-15.6,1.0],[5.8,-16.0,1.2],[-8.5,-19,1.5],[9,-20.5,1.6],[-3.6,-22,.9],[3.2,-23.5,1.0],[-13,-17,1.3],[13.5,-17.5,1.2],[-18,-21,1.8],[18,-22,1.7]].forEach(([x,z,r])=>ball(d,r,SCHNEE,x,-.05,z,1.5,.38,1));
  /* Häuschen mit Licht */
  [[-4.6,-20.4,0x9a3a30],[5.4,-21.6,0x2f6a5a],[-10.5,-22.5,0x7a5a9a],[11.5,-19.5,0xa8702a]].forEach(([x,z,f])=>{
    box(d,1.7,1.0,1.1,f,x,.5,z); const dach=kegel(d,1.42,.9,SCHNEE,x,1.45,z); dach.rotation.y=Math.PI/4; dach.scale.z=.85;
    [-.45,.45].forEach(a=>box(d,.34,.34,.04,leucht(0xffd860),x+a,.6,z+.57)); box(d,.3,.55,.04,HOLZ3,x,.28,z+.57); box(d,.22,.55,.22,ROT2,x+.45,1.55,z-.1); });
  /* Mond */
  hell(ball(d,.62,leucht(0xfff4c8),2.5,2.55,-24.4,1,1,.4)); schein(d,'rgba(255,244,200,.55)',2.5,2.55,-23.9,3.4);
  verschmelze(d); ohneSchatten(d);
  const tannen=gruppe(hinten,0,0,0);
  [[-6.8,-18,2.2],[7.4,-18.4,2.5],[-2.9,-24,1.7],[1.0,-25,1.4],[-12.4,-19.4,2.6],[8.6,-24,2.0],[-8,-24.6,1.8],[15.6,-22.4,2.3],[-16,-18.6,2.0]].forEach(([x,z,h])=>WN.tanne(tannen,x,z,h,{ schnee:true }));
  verschmelze(tannen); ohneSchatten(tannen);
  WN.schneefall(k,hinten,-9,9,0,4.8,-21,-14.4,150);
}

/* ---------- Ausgang: das Hallentor ---------- */
function baueTor(k,sc,hinten){
  const r=gruppe(hinten,0,0,HINTEN);
  /* Steinrahmen mit rundem Bogen: die Ecken über dem Tor sind ausgefüllt */
  [-1,1].forEach(v=>{
    box(r,.6,TH,.55,STEIN,v*(TB/2+.2),TH/2,.02); for(let i=0;i<6;i++) box(r,.64,.07,.6,STEIN2,v*(TB/2+.2),.45+i*.82,.02); box(r,.86,.4,.72,STEIN2,v*(TB/2+.2),.2,.06);
    const f=new THREE.Shape(); f.moveTo(v*TB/2,TH-1.5); f.lineTo(v*TB/2,TH+.02); f.lineTo(0,TH+.02);
    for(let i=1;i<=12;i++){ const a=Math.PI/2*(1-i/12); f.lineTo(v*Math.cos(a)*TB/2,TH-1.5+Math.sin(a)*1.42); }
    const ecke=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.2,bevelEnabled:false}),mat(STEIN2,{side:THREE.DoubleSide})); ecke.position.set(0,0,-.06); ecke.receiveShadow=true; r.add(ecke);
  });
  box(r,TB+1.1,.45,.62,STEIN,0,TH+.2,.04);
  let alt=null; for(let i=0;i<=20;i++){ const a=Math.PI*i/20, p=[-Math.cos(a)*TB/2,TH-1.5+Math.sin(a)*1.42,.2]; if(alt) strich(r,alt,p,.11,GOLD); alt=p; }
  /* goldene Glocke über dem Tor */
  rohr(r,.18,.42,.55,GOLD,0,5.72,.34,18); ball(r,.2,GOLD,0,5.98,.34); flach(ring(r,.43,.05,GOLD2,0,5.45,.34)); ball(r,.11,GOLD2,0,5.37,.34); ring(r,.13,.035,GOLD2,0,6.2,.34);
  [-1,1].forEach(v=>{ const s=box(r,.7,.24,.1,ROT,v*.62,5.86,.38); s.rotation.z=-v*.35; });
  /* Girlande um den Rahmen */
  for(let i=0;i<=18;i++){ const x=-4.7+i*9.4/18; ball(r,.2,i%2?WN.TANNE:WN.TANNE2,x,5.2+(i%2)*.05,.34,1.3,.8,.7); if(i%3===1) ball(r,.09,i%2?ROT:GOLD,x,5.17,.5); }
  verschmelze(r);
  /* zwei Torflügel: fahren seitlich in die Mauer */
  const fluegel=[-1,1].map(v=>{
    const f=lebt(gruppe(hinten,v*2.12,0,HINTEN-.35)), w=4.26;
    box(f,w,TH,.16,TOR,0,TH/2,0);
    for(let i=1;i<6;i++) box(f,.05,TH-.2,.03,TOR2,-w/2+i*w/6,TH/2,.09);
    [.28,1.06,3.95].forEach(y=>{ box(f,w-.06,.2,.07,GOLD,0,y,.09); for(let i=0;i<8;i++) ball(f,.07,0xffe07a,-w/2+.3+i*(w-.6)/7,y,.13); });
    box(f,.14,TH-.1,.07,GOLD2,-v*(w/2-.08),TH/2,.09);
    /* Schneeflocke */
    const cx=v*.1, cy=3.0;
    for(let i=0;i<6;i++){ const a=i*Math.PI/3+Math.PI/6, c=Math.cos(a), s=Math.sin(a), P=(l,q)=>[cx+c*l-s*(q||0),cy+s*l+c*(q||0),.12];
      strich(f,P(0),P(.8),.05,0xd8fff4); [-1,1].forEach(q=>strich(f,P(.46),P(.7,q*.21),.038,0xd8fff4)); }
    ball(f,.16,0xd8fff4,cx,cy,.12,1,1,.5);
    verschmelze(f); return f;
  });
  const schloss=WN.zahlenschloss(fluegel[1],-1.3,1.78,.13); schloss.scale.setScalar(1.4); lebt(schloss); verschmelze(schloss);
  /* das Schloss sitzt über der Mitte: Halteplatte */
  const platte=gruppe(fluegel[1],-1.3,1.82,.095); box(platte,1.75,1.4,.04,NACHTBLAU,0,0,0); verschmelze(platte);
  const glanz=schein(hinten,'rgba(255,225,110,.35)',.82,1.8,HINTEN+.5,1.6);
  k.kasten(0,-13.15,TB+.4,.8); /* geschlossenes Tor: beim Öffnen läuft die Figur ohne Wegsuche hindurch */
  return ausgang(k,{ name:'Hallentor', einfach:'Großes Tor', steh:[0,-11.1], durch:[0,-15.8],
    treffer:{x:0,y:2.4,z:-12.95,b:TB+.2,h:4.8,t:.9}, schildOben:[-2.8,4.7,-12.2], glanz:[.82,1.8,-12.7], losNach:1.8, warte:.8, blick:{pitch:.34,zoom:.95},
    bewege:(auf)=>{ const a=Math.max(0,Math.min(1,(auf-.12)/.8)), s=a*a*(3-2*a); fluegel[0].position.x=-2.12-s*4.2; fluegel[1].position.x=2.12+s*4.2; glanz.visible=auf<.05; } });
}

/* ---------- Wandschmuck ---------- */
function wandlampe(par,x,y,z,dreh){
  const g=gedreht(par,x,y,z,dreh);
  flach(walze(g,.28,.08,GOLD2,0,0,.05)); strich(g,[0,0,.08],[0,.1,.34],.05,GOLD); rohr(g,.26,.12,.14,GOLD,0,.14,.36,14); ball(g,.22,leucht(0xffe6a8),0,.38,.36);
  schein(g,'rgba(255,205,130,.45)',0,.36,.62,1.7);
  verschmelze(g);
}
/* Holzbogen an der Wand zwischen zwei Pfosten (Mitte a, Breite w) */
function bogen(g,a,w){
  let alt=null; for(let i=0;i<=14;i++){ const u=Math.PI*i/14, p=[a-Math.cos(u)*w/2,4.5+Math.sin(u)*1.5,.2]; if(alt){ strich(g,alt,p,.15,BOGEN); ball(g,.15,BOGEN,p[0],p[1],p[2]); } alt=p; }
}
function pfosten(g,x){
  box(g,.46,4.5,.34,BOGEN,x,2.25,.17); box(g,.66,.4,.46,HOLZ3,x,.2,.2); box(g,.64,.22,.44,GOLD2,x,4.5,.2);
  for(let i=0;i<5;i++){ const s=box(g,.5,.12,.06,i%2?WEISS:ROT,x,1.7+i*.5,.37); s.rotation.z=.5; s.scale.x=.4; }
}
function kranz(g,x,y,r){
  for(let i=0;i<16;i++){ const a=i*Math.PI/8; ball(g,r*.32,i%2?WN.TANNE:WN.TANNE2,x+Math.cos(a)*r,y+Math.sin(a)*r,.16,1,1,.6); }
  for(let i=0;i<5;i++){ const a=i*1.257+.5; ball(g,r*.13,GOLD,x+Math.cos(a)*r,y+Math.sin(a)*r,.34); }
  [-1,1].forEach(v=>{ const s=box(g,r*.75,r*.3,.1,ROT,x+v*r*.34,y-r,.38); s.rotation.z=-v*.35; const e=box(g,r*.2,r*.7,.08,ROT2,x+v*r*.2,y-r*1.4,.34); e.rotation.z=v*.25; }); ball(g,r*.17,ROT,x,y-r,.42);
}
function strumpf(g,x,y,f){
  box(g,.44,.74,.12,f,x,y,.14); ball(g,.27,f,x+.16,y-.38,.14,1.5,.85,.45); box(g,.54,.22,.17,WEISS,x,y+.44,.15); ring(g,.1,.025,GOLD,x,y+.66,.12); [-.1,.18].forEach(d=>ball(g,.07,GOLD,x,y+d,.21,1,1,.4));
}
/* Brett mit kleinem Spielzeug (Bär, Kreisel, Holzzug, Ball) */
function regal(g,x,y){
  box(g,2.8,.14,.55,HELLHOLZ,x,y,.3); [-1.1,1.1].forEach(a=>strich(g,[x+a,y-.5,.06],[x+a,y-.06,.45],.055,GOLD2));
  const t=y+.07;
  ball(g,.22,0xb87a40,x-1.0,t+.22,.32); ball(g,.17,0xb87a40,x-1.0,t+.55,.32); [-1,1].forEach(v=>{ ball(g,.07,0xb87a40,x-1.0+v*.14,t+.7,.32); ball(g,.09,0xb87a40,x-1.0+v*.2,t+.1,.45); ball(g,.025,SCHWARZ,x-1.0+v*.06,t+.58,.48); }); ball(g,.07,CREME,x-1.0,t+.5,.47);
  rohr(g,.24,.02,.28,BLAU,x-.35,t+.18,.32,14); walze(g,.25,.07,GELB,x-.35,t+.35,.32); walze(g,.03,.18,HOLZ3,x-.35,t+.47,.32);
  box(g,.4,.24,.28,ROT,x+.35,t+.22,.32); box(g,.18,.4,.28,GRUEN,x+.5,t+.32,.32); walze(g,.06,.2,SCHWARZ,x+.25,t+.43,.32); [.22,.5].forEach(a=>flach(walze(g,.09,.34,HOLZ3,x+a,t+.09,.32)));
  ball(g,.22,GELB,x+1.05,t+.22,.32); ring(g,.222,.035,ROT,x+1.05,t+.22,.32);
}
/* Geschirrriemen mit Glöckchen an goldenem Haken */
function glockenband(g,x,y){
  box(g,1.5,.14,.12,HOLZ3,x,y+.1,.1); [-.5,.5].forEach(a=>ball(g,.09,GOLD,x+a,y+.1,.2));
  let alt=null; for(let i=0;i<=10;i++){ const u=i/10, p=[x-.5+u,y+.05-Math.sin(Math.PI*u)*1.15,.22]; if(alt) strich(g,alt,p,.07,ROT); alt=p; if(i>0&&i<10){ ball(g,.12,GOLD,p[0],p[1]-.13,.28); box(g,.1,.025,.05,HOLZ3,p[0],p[1]-.21,.37); } }
}
function uhr(k,hinten,x,y){
  const g=gruppe(hinten,x,y,HINTEN);
  flach(walze(g,1.15,.12,GOLD,0,0,.1)); flach(walze(g,.98,.14,CREME,0,0,.12)); ring(g,1.16,.09,GOLD2,0,0,.18);
  for(let i=0;i<12;i++){ const a=i*Math.PI/6, s=box(g,.07,i%3?.14:.24,.04,SCHWARZ,Math.sin(a)*.78,Math.cos(a)*.78,.21); s.rotation.z=-a; }
  const zeiger=(l,b,z)=>{ const q=lebt(gruppe(g,0,0,z)); box(q,b,l,.025,SCHWARZ,0,l/2-.08,0); verschmelze(q); return q; };
  const st=zeiger(.55,.11,.23), mi=zeiger(.78,.07,.26); ball(g,.09,ROT,0,0,.28);
  verschmelze(g);
  k.anim.push(t=>{ st.rotation.z=.22-t*.002; mi.rotation.z=.9-Math.floor(t)*Math.PI/180; });
}

/* ---------- Deko am Boden (nichts davon ist ein Gegenstand) ---------- */
function baum(k,par,x,z,h){
  const g=gruppe(par,x,0,z); einheit(WN.tanne(g,0,0,h,{ schmuck:true, schnee:true, topf:true })); verschmelze(g);
  const r=h*.24; k.kreis(x,z,r); k.verdecker(g,x,z,r);
}
/* Bäume, hinter denen die Figur nie verschwindet: gemeinsam zusammengefasst */
function baumgruppe(k,par,liste){
  const g=gruppe(par,0,0,0); liste.forEach(([x,z,h])=>{ einheit(WN.tanne(g,x,z,h,{ schmuck:true, schnee:true, topf:true })); k.kreis(x,z,h*.24); }); verschmelze(g);
}
function stange(k,par,x,z,dreh){
  const g=gruppe(par,x,0,z); walze(g,.34,.2,GOLD2,0,.1,0); const s=WN.zuckerstange(g,0,.2,0,3.2,dreh); s.scale.set(1.2,1,1.2);
  ball(g,.16,GRUEN,0,1.9,0,2,.5,1.2); [-1,1].forEach(v=>ball(g,.15,ROT,v*.26,1.88,.16,1.4,.7,.7));
  verschmelze(g); k.kreis(x,z,.38); k.verdecker(g,x,z,.35);
}
function bank(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  [-1.2,1.2].forEach(a=>{ box(g,.18,.62,.85,HOLZ3,a,.31,0); ball(g,.13,GOLD,a,.68,.4); });
  box(g,2.7,.16,.95,HOLZ,0,.66,0); box(g,2.4,.16,.78,ROT,0,.8,.03); [-.6,0,.6].forEach(a=>ball(g,.05,GOLD,a,.89,.05));
  box(g,2.7,.2,.14,HOLZ,0,1.2,-.42); [-1.2,-.4,.4,1.2].forEach(a=>box(g,.12,.6,.1,HOLZ2,a,.95,-.42));
}
function fass(par,x,z){
  const g=gruppe(par,x,0,z);
  rohr(g,.5,.5,1.2,HOLZ,0,.6,0,16); ball(g,.58,HOLZ,0,.6,0,1,.8,1); [.14,.38,.84,1.08].forEach(y=>flach(ring(g,y>.2&&y<1?.58:.52,.04,EISEN,0,y,0))); walze(g,.46,.06,HOLZ2,0,1.22,0);
  /* Zuckerstangen-freie Deko: Tannenzweig mit roter Schleife obenauf */
  ball(g,.28,WN.TANNE2,0,1.3,0,1.5,.35,1); [-1,1].forEach(v=>ball(g,.13,ROT,v*.14,1.4,.05,1.3,.6,.7)); ball(g,.08,GOLD,0,1.42,.08);
}
function pfostenlicht(par,x,z,i){
  const g=gruppe(par,x,0,z); walze(g,.2,.08,GOLD2,0,.04,0); walze(g,.08,.34,GOLD,0,.22,0); ball(g,.13,leucht([0xffd34a,0xff5a4a,0x6ae06a,0x5ab4ff][i%4]),0,.46,0);
}
function heukorb(par,x,z,dreh){
  const g=gedreht(par,x,0,z,dreh);
  box(g,1.5,.5,.8,HOLZ2,0,.4,0); [-.65,.65].forEach(a=>box(g,.14,.3,.9,HOLZ3,a,.15,0)); box(g,1.56,.1,.86,HOLZ3,0,.67,0);
  ball(g,.5,STROH,0,.72,0,1.4,.4,.75);
  for(let i=0;i<26;i++){ const a=-.62+(i%9)*.155, q=-.25+(i%3)*.24; strich(g,[a,.66,q],[a+(zufall()-.5)*.3,.88+zufall()*.1,q+(zufall()-.5)*.3],.03,i%2?STROH:WN.STROH2); }
}

/* ---------- Wichtel ---------- */
/* läuft mit einem kleinen Päckchen in den Armen */
function traeger(k,par,weg,tempo,start,o,farbe,band){
  const g=gruppe(par,weg[0][0],0,weg[0][1]); lebt(g);
  const w=WN.wichtel(k,g,0,0,Math.PI/2,Object.assign({ tut:'ruhig' },o));
  const p=gruppe(w.g,0,.86,.52); WN.geschenk(p,0,0,0,.5,.38,.4,farbe,band,0); verschmelze(p);
  w.armL.rotation.x=w.armR.rotation.x=-1.15; w.armL.rotation.z=.05; w.armR.rotation.z=-.05;
  laeufer(k,g,weg,tempo,start,9);
}

/* ---------- Raum ---------- */
function baue(k){
  const sc=k.scene;
  LEUCHT={};
  const h=WN.huelle(k,{ B,T,H, dunkel:0x161234, himmelLicht:0xffe8d4, grund:0x4c3a60, staerke:.74, sonne:0xffd8aa, sonneStaerke:.4,
    wandBild:WN.bretterBild([138,32,40],'#3e0a12'), bodenBild:bodenBild(), bodenWdh:[B/8,T/8], leiste:GOLD2, sockel:1.3, sockelFarbe:NACHTBLAU, oeffnung:{x:0,b:TB,h:TH} });
  const hinten=h.hinten, links=h.links, rechts=h.rechts;
  baueDraussen(k,hinten);
  const tuer=baueTor(k,sc,hinten);

  /* ---------- Rückwand ---------- */
  const rw=gruppe(hinten,0,0,HINTEN);
  [-17.4,-11.3,-5.5,5.5,12.9,17.4].forEach(x=>pfosten(rw,x));
  bogen(rw,-14.35,6.1); bogen(rw,-8.4,5.8); bogen(rw,9.2,7.4); bogen(rw,15.15,4.5);
  kranz(rw,15.15,4.25,.7);
  [-6.4,-10.4,6.35,12.15].forEach(x=>wandlampe(rw,x,3.3,0,0));
  strumpf(rw,-9.5,2.3,ROT); strumpf(rw,-8.5,2.3,GRUEN); strumpf(rw,-7.5,2.3,BLAU); box(rw,3.0,.16,.3,HOLZ,-8.5,2.98,.15);
  verschmelze(rw); ohneSchatten(rw);
  WN.schneefenster(k,hinten,-13.95,3.35,HINTEN,0,{ w:2.9, h:2.1, rahmen:GOLD2 });
  uhr(k,hinten,-8.5,4.45);

  /* ---------- Seitenwände (u läuft entlang der Wand, nach vorn positiv) ---------- */
  const seite=(wd,v)=>{
    const D=-v*Math.PI/2, g=gedreht(wd,v*(B/2),0,0,D);
    const u=z=>v*z; /* Raum-z in Wand-Richtung */
    [-12.9,-8.9,-2.4,4.1,10.6].forEach(z=>pfosten(g,u(z)));
    [[-10.9,4.0],[-5.65,6.5],[.85,6.5],[7.35,6.5],[12.0,2.8]].forEach(([z,w])=>bogen(g,u(z),w));
    kranz(g,u(.85),3.75,.75); regal(g,u(v<0?7.35:-5.65),2.0); glockenband(g,u(v<0?12.0:-10.9),2.9);
    [-.5,.5,1.5].forEach((a,i)=>strumpf(g,u(v<0?-10.9:12.0)+a-.5,2.35,[ROT,GRUEN,BLAU][i]));
    wandlampe(g,u(-7.9),3.2,0,0); wandlampe(g,u(-3.4),3.2,0,0); wandlampe(g,u(5.1),3.2,0,0); wandlampe(g,u(9.6),3.2,0,0);
    verschmelze(g); ohneSchatten(g);
    [v<0?-5.65:7.35, v<0?7.35:-5.65].forEach((z,i)=>WN.schneefenster(k,wd,v*(B/2),i?3.9:3.35,z,D,{ w:i?2.8:3.4, h:i?1.4:2.1, rahmen:GOLD2, mondX:i?100:400 }));
  };
  seite(links,-1); seite(rechts,1);

  /* Lichterketten und Tannengrün oben an den Wänden */
  const lk=[gruppe(hinten,0,0,0),gruppe(links,0,0,0),gruppe(rechts,0,0,0)];
  [[-17.4,-11.3],[-11.3,-5.5],[5.5,12.9],[12.9,17.4]].forEach(([a,b])=>kette(lk[0],[a,6.15,HINTEN+.45],[b,6.15,HINTEN+.45],.45,10));
  [-1,1].forEach(v=>{ [[-13.2,-8.9],[-8.9,-2.4],[-2.4,4.1],[4.1,10.6],[10.6,13.3]].forEach(([a,b])=>kette(lk[v<0?1:2],[v*(B/2-.45),6.15,a],[v*(B/2-.45),6.15,b],.45,9)); });
  lk.forEach(g=>{ verschmelze(g); ohneSchatten(g); });
  const AN=new THREE.Color(); k.anim.push(t=>{ KETTE.forEach((c,i)=>{ AN.set(c); leucht(c).color.copy(AN).multiplyScalar(.82+.18*Math.sin(t*2.2+i*1.7)); }); });
  const gruen=[], G=[[],[]];
  for(let x=-17.6;x<17.8;x+=.42){ if(Math.abs(x)<5.1) continue; gruen.push([x,6.28,HINTEN+.2,.32,.2,.24,gruen.length%2?WN.TANNE:WN.TANNE2]); }
  [-1,1].forEach((v,i)=>{ for(let z=-13.2;z<13.4;z+=.42) G[i].push([v*(B/2-.2),6.28,z,.24,.2,.32,G[i].length%2?WN.TANNE:WN.TANNE2]); });
  WN.viele(hinten,GEO.sph,gruen); WN.viele(links,GEO.sph,G[0]); WN.viele(rechts,GEO.sph,G[1]);

  /* ---------- Boden: roter Teppich zum Tor, eingelegte Schneeflocken, Schneereste am Tor (alles begehbar) ---------- */
  const f=gruppe(sc,0,0,0);
  hell(box(f,4.4,.012,22.6,ROTDUNKEL,0,.006,-1.7)); hell(box(f,3.8,.016,22.6,0xa8222a,0,.009,-1.7));
  [-1.95,1.95].forEach(x=>hell(box(f,.14,.02,22.6,GOLD,x,.012,-1.7)));
  const flocke=(x,z,r,farbe)=>{ for(let i=0;i<6;i++){ const a=i*Math.PI/3, c=Math.cos(a), s=Math.sin(a); strich(f,[x,.022,z],[x+c*r,.022,z+s*r],.045,farbe);
      [-1,1].forEach(q=>strich(f,[x+c*r*.55,.022,z+s*r*.55],[x+Math.cos(a+q*.34)*r*.85,.022,z+Math.sin(a+q*.34)*r*.85],.03,farbe)); } };
  flocke(0,-3.0,1.5,0xf0c85a); flocke(0,6.4,1.2,0xf0c85a);
  [[-10.4,2.2,1.5],[9.8,-6.8,1.0],[-9.4,-1.8,1.1],[10.6,5.0,1.1],[-10.5,9.2,.9],[8.6,10.0,1.3]].forEach(([x,z,r])=>flocke(x,z,r,0x9aa8e0));
  verschmelze(f); ohneSchatten(f);
  WN.viele(sc,GEO.sph,[[-3.6,-12.7],[-3.0,-12.9],[3.2,-12.8],[3.9,-12.6],[2.5,-13.0],[-2.4,-13.0]].map(([x,z],i)=>[x,.04,z,.5+(i%3)*.12,.12,.34,SCHNEE]));

  /* ---------- Möbel und Schmuck am Boden ---------- */
  const v=gruppe(sc,0,0,0);
  baumgruppe(k,sc,[[-16.4,-12.0,4.2],[-5.9,-12.2,3.4],[5.6,-12.2,3.2],[-13.2,12.2,2.4],[13.6,12.2,2.4]]);
  baum(k,sc,16.5,-6.2,4.2); baum(k,sc,-16.6,-4.4,4.0); baum(k,sc,16.4,10.8,3.4); baum(k,sc,-16.4,6.8,3.8); baum(k,sc,16.6,1.2,3.6);
  stange(k,sc,-4.5,-10.3,0); stange(k,sc,4.5,-10.3,Math.PI);
  for(let i=0;i<5;i++) [-2.6,2.6].forEach((x,j)=>{ const z=-8.4+i*2.1; if((z>-1&&z<3)||(x<0&&z<-5)) return; pfostenlicht(v,x,z,i+j); k.kreis(x,z,.2); });
  bank(v,-8.8,12.2,Math.PI); k.kasten(-8.8,12.2,2.9,1.1);
  bank(v,10.4,12.2,Math.PI); k.kasten(10.4,12.2,2.9,1.1);
  bank(v,-17.1,2.4,Math.PI/2); k.kasten(-17.1,2.4,1.1,2.9);
  fass(v,-3.9,11.9); k.kreis(-3.9,11.9,.62); fass(v,4.2,12.1); k.kreis(4.2,12.1,.62); fass(v,17.0,-2.8); k.kreis(17.0,-2.8,.62);
  heukorb(v,16.8,6.2,Math.PI/2); k.kasten(16.8,6.2,1.0,1.7);
  heukorb(v,-16.8,11.2,Math.PI/2); k.kasten(-16.8,11.2,1.0,1.7);
  verschmelze(v);

  /* ---------- Licht ---------- */
  flacker(k,-8.4,4.2,-9.4,0xffc080,.36,13); flacker(k,8.4,4.2,-9.4,0xffc080,.32,13);
  flacker(k,-13.0,4.2,3.0,0xffb070,.3,14); flacker(k,13.0,4.2,2.4,0xffb070,.3,14); flacker(k,.5,5.2,2.0,0xffe0c0,.2,15);

  /* ---------- Weihnachtsmann, Wichtel, Rentiere, Katze ---------- */
  WN.weihnachtsmann(k,sc,-2.75,-7.4,.18,{ phase:.4 }); k.kreis(-2.75,-7.4,.75);
  /* ein Wichtel reicht am Schlitten ein Päckchen hinauf */
  const lade=WN.wichtel(k,sc,-10.05,-5.8,Math.PI/2,{ tut:'ruhig', haut:1, kleid:BLAU, hose:ROT, phase:2 }); k.kreis(-10.05,-5.8,.45);
  const pk=lebt(gruppe(lade.g,0,1.0,.56)); WN.geschenk(pk,0,0,0,.52,.4,.42,GELB,ROT,0); verschmelze(pk);
  k.anim.push(t=>{ const u=(Math.sin(t*1.8)+1)/2; pk.position.y=.85+u*.55; lade.armL.rotation.x=lade.armR.rotation.x=-1.0-u*1.2; });
  traeger(k,sc,[[-11.4,-9.9],[-8.0,-9.4],[-5.7,-9.8],[-5.7,-8.8],[-8.4,-8.5],[-11.2,-8.9]],1.0,0,{ haut:0, phase:1 },ROT,GOLD);
  traeger(k,sc,[[3.4,-8.6],[7.0,-8.4],[10.4,-9.0],[9.8,-7.7],[6.4,-7.6],[3.5,-7.4]],.9,5,{ haut:3, kleid:ROT, hose:GRUEN, phase:4 },BLAU,WEISS);
  WN.wichtel(k,sc,12.6,-3.6,-.7,{ haut:2, kleid:GRUEN, phase:3 }); k.kreis(12.6,-3.6,.45);
  WN.rentier(k,sc,14.0,6.2,Math.PI+.15,{ phase:.5 }); k.kasten(13.9,6.2,2.4,1.3);
  WN.rentier(k,sc,-14.2,9.8,-.15,{ phase:2.4, fell:0x8a5c36 }); k.kasten(-14.1,9.8,2.4,1.3);
  katze(k,[[-1.4,9.0],[1.8,9.2],[6.2,9.6],[5.4,10.7],[.6,10.4],[-2.0,10.2]],1.0);

  /* feste Wandteile zusammenfassen (bewegte Teile, Bilder und Durchsichtiges bleiben einzeln) */
  [hinten,links,rechts].forEach(w=>{ verschmelze(w); ohneSchatten(w); });

  return { tuer, start:[-1.7,1.8] };
}

/* Verstecke für die Edelsteine */
const verstecke=[[-15.2,-9.8],[-9.4,-11.4],[-2.4,-9.4],[2.6,-9.8],[12.6,-10.6],[15.2,-8.2],[-15.2,-6.2],[-10.6,-.2],[-3.6,-2.0],[3.4,-3.6],
  [9.4,-2.6],[15.6,-2.0],[-15.4,.4],[-6.0,1.0],[9.0,2.2],[-12.2,7.4],[-6.2,9.4],[2.6,7.6],[8.4,7.2],[15.2,8.8]];

/* Gegenstände: Reihenfolge = ort 1 bis 10. steh = Platz der Figur davor, treffer = Tippfläche [Breite, Höhe, Tiefe] */
const gegenstaende=[
  { x:-6.7, z:-5.8, steh:[-6.7,-3.2], kasten:[5.5,3.1], treffer:[5.4,3.0,3.0], baue(g,k){ /* 1 Großer Schlitten auf flachem Podest */
      box(g,5.5,.14,3.05,NACHTBLAU,0,.07,0); box(g,5.56,.06,3.11,GOLD2,0,.03,0);
      const s=WN.schlitten(g,-.1,.14,0); s.g.scale.setScalar(1.22);
      const z=gruppe(s.g,0,0,0);
      /* ein paar kleine Päckchen im Laderaum */
      WN.geschenk(z,.05,.63,-.35,.55,.8,.5,BLAU,WEISS,.2); WN.geschenk(z,.7,.63,.3,.5,.66,.5,GRUEN,GOLD,-.25); WN.geschenk(z,.1,.63,.45,.45,.55,.45,GELB,ROT,.4);
      /* karierte Decke auf dem Sitz und über die Bordwand */
      box(z,.62,.07,1.2,CREME,-1.15,1.0,0); [-.35,0,.35].forEach(a=>box(z,.64,.075,.1,ROT,-1.15,1.003,a)); box(z,.55,.62,.06,CREME,-.8,1.06,1.03); [-.16,.12].forEach(a=>box(z,.09,.63,.07,ROT,-.8+a,1.06,1.035)); box(z,.56,.09,.07,ROT,-.8,.98,1.035);
      /* Zügel mit Glöckchen an der Spitze */
      [-1,1].forEach(v=>{ let alt=[2.0,1.3,v*.98]; for(let i=1;i<=8;i++){ const u=i/8, p=[2.0-u*1.7,1.3-Math.sin(Math.PI*u)*.5,v*(.98+Math.sin(Math.PI*u)*.1)]; strich(z,alt,p,.035,0x6a3a1c); alt=p; if(i<8&&i%2) ball(z,.085,0xffe07a,p[0],p[1]-.09,p[2]); } });
      ball(z,.09,0xffe07a,2.0,1.3,.98);
      verschmelze(z);
      schein(g,'rgba(255,220,120,.22)',0,1.8,1.2,3.6); } },
  { x:7.4, z:-4.9, steh:[7.0,-2.7], r:1.35, treffer:[2.7,3.4,2.4], baue(g,k){ /* 2 Geschenkesack */
      const F=0xb87c46, F2=0x8a5a2c;
      const P=[[0,.02],[.9,.04],[1.22,.35],[1.3,.85],[1.15,1.45],[.82,1.95],[.62,2.2],[.7,2.38],[.9,2.58]].map(p=>new THREE.Vector2(p[0],p[1]));
      const bauch=new THREE.Mesh(new THREE.LatheGeometry(P,22),mat(F,{side:THREE.DoubleSide})); bauch.castShadow=true; bauch.receiveShadow=true; g.add(bauch);
      flach(ring(g,.9,.07,F2,0,2.58,0)); walze(g,.66,.06,0x4a2e16,0,2.28,0);
      flach(ring(g,.66,.09,GOLD,0,2.2,0)); [-1,1].forEach(v=>{ strich(g,[v*.12,2.2,.7],[v*.42,1.35,1.18],.05,GOLD); ball(g,.15,GOLD,v*.43,1.27,1.2,1,1.3,1); }); ball(g,.14,GOLD,0,2.2,.72);
      WN.geschenk(g,-.35,2.25,-.1,.62,.75,.5,BLAU,0xf0d880,.3); WN.geschenk(g,.35,2.3,.15,.5,.55,.45,GRUEN,WEISS,-.35); WN.geschenk(g,.05,2.2,-.4,.45,.95,.4,ROT,GOLD,.1);
      /* Zuckerstange und Bärenkopf schauen heraus */
      const zs=WN.zuckerstange(g,.55,2.05,-.2,1.2,0); zs.rotation.z=-.3;
      ball(g,.25,0xd8a060,-.1,2.66,.46); [-1,1].forEach(v=>{ ball(g,.09,0xd8a060,-.1+v*.19,2.86,.46); ball(g,.032,SCHWARZ,-.1+v*.08,2.72,.7); }); ball(g,.1,CREME,-.1,2.6,.68); ball(g,.035,SCHWARZ,-.1,2.63,.78);
      /* Flicken */
      const q=box(g,.55,.5,.08,0xd04a3a,-.5,.85,1.18); q.rotation.y=-.4; [-.16,0,.16].forEach(a=>{ const n=box(g,.05,.1,.03,CREME,-.5+a*.92,1.13,1.22+a*.38); n.rotation.y=-.4; }); } },
  { x:-12.8, z:-.4, dreh:.25, steh:[-11.0,.9], r:1.3, treffer:[2.6,3.6,2.2], baue(g,k){ /* 3 Reiseglobus */
      for(let i=0;i<3;i++){ const a=i*2.094+.5; strich(g,[Math.cos(a)*1.0,.08,Math.sin(a)*1.0],[0,.62,0],.1,HOLZ2); ball(g,.14,GOLD,Math.cos(a)*1.0,.12,Math.sin(a)*1.0); }
      walze(g,.16,.5,HOLZ,0,.75,0); ball(g,.22,GOLD,0,.64,0);
      const achse=gruppe(g,0,2.15,0); achse.rotation.z=-.32;
      const mer=ring(achse,1.25,.075,GOLD,0,0,0,Math.PI*1.04); mer.rotation.z=Math.PI/2-.02;
      [-1,1].forEach(v=>{ walze(achse,.06,.24,GOLD2,0,v*1.18,0); ball(achse,.11,GOLD,0,v*1.34,0); });
      strich(g,[0,.95,0],[-.39,.97,0],.09,GOLD2);
      const kugel=new THREE.Mesh(new THREE.SphereGeometry(1.08,32,22),new THREE.MeshLambertMaterial({map:erdBild()})); kugel.castShadow=true; lebt(kugel); achse.add(kugel);
      const aq=ring(achse,1.095,.022,GOLD,0,0,0); aq.rotation.x=Math.PI/2;
      k.anim.push(t=>{ kugel.rotation.y=t*.5; }); } },
  { x:12.6, z:.2, steh:[10.5,1.4], kasten:[3.0,2.4], treffer:[3.0,3.7,2.3], baue(g,k){ /* 4 Geschenkestapel */
      WN.geschenk(g,-.68,0,.1,1.5,1.2,1.5,0xf0e0b8,ROT,.12); WN.geschenk(g,.82,0,-.12,1.25,.95,1.35,BLAU,WEISS,-.18);
      WN.geschenk(g,-.52,1.2,0,1.2,.9,1.15,GRUEN,0xff8a7a,-.22); WN.geschenk(g,.78,.95,-.05,.95,.75,.95,GELB,0x8a4ab0,.25);
      WN.geschenk(g,-.35,2.1,0,.88,.68,.85,0x8a4ab0,WEISS,.3); WN.geschenk(g,-.35,2.78,0,.55,.45,.55,ROT,GOLD,-.2); } },
  { x:6.0, z:3.4, dreh:-.2, steh:[5.5,5.7], kasten:[3.3,2.0], treffer:[3.1,3.3,1.8], baue(g,k){ /* 5 Werkzeugwagen */
      const R1=0xe0382c;
      [-1.15,1.15].forEach(a=>[-.5,.5].forEach(c=>{ flach(walze(g,.26,.18,SCHWARZ,a,.26,c)); flach(walze(g,.11,.2,METALL,a,.26,c)); box(g,.14,.2,.1,METALL2,a,.5,c); }));
      box(g,2.7,1.5,1.3,R1,0,1.3,0); box(g,2.86,.12,1.44,METALL,0,2.1,0); box(g,2.76,.1,1.36,ROT2,0,.58,0);
      [[.86,.34],[1.24,.34],[1.6,.3]].forEach(([y,hh])=>{ box(g,2.4,hh,.06,0xf05848,0,y,.66); quer(walze(g,.05,1.1,METALL,0,y+.05,.76)); [-.5,.5].forEach(a=>flach(walze(g,.035,.1,METALL2,a,y+.05,.71))); });
      /* Schiebegriff */
      [-.45,.45].forEach(c=>strich(g,[1.35,1.85,c],[1.72,2.05,c],.05,METALL)); flach(walze(g,.08,1.0,SCHWARZ,1.72,2.05,0));
      /* Lochwand mit Werkzeug */
      box(g,2.7,1.05,.1,HELLHOLZ,0,2.68,-.6); box(g,2.8,.1,.16,HOLZ2,0,3.24,-.6);
      /* Hammer */
      walze(g,.065,.65,HOLZ2,-.95,2.62,-.47); box(g,.5,.2,.18,EISEN,-.95,2.97,-.47);
      /* Maulschlüssel */
      strich(g,[-.35,2.35,-.5],[-.35,2.9,-.5],.065,METALL2); const m=ring(g,.15,.065,METALL2,-.35,3.01,-.5,Math.PI*1.5); m.rotation.z=Math.PI*.75; ring(g,.1,.05,METALL2,-.35,2.28,-.5);
      /* Pinsel */
      walze(g,.06,.45,HOLZ2,.5,2.93,-.49); box(g,.28,.14,.08,METALL,.5,2.66,-.49); box(g,.26,.2,.07,0x2a1a10,.5,2.5,-.49);
      /* Schraubendreher */
      [[1.18,GELB],[-1.2,BLAU]].forEach(([a,f])=>{ walze(g,.08,.28,f,a,2.92,-.48); walze(g,.028,.42,METALL2,a,2.57,-.48); });
      /* Zahnrad, Farbtopf und Werkzeugkasten oben */
      walze(g,.24,.1,GOLD,-.75,2.21,.2); for(let i=0;i<8;i++){ const a=i*Math.PI/4, z=box(g,.12,.1,.12,GOLD,-.75+Math.cos(a)*.28,2.21,.2+Math.sin(a)*.28); z.rotation.y=-a; } walze(g,.08,.12,HOLZ3,-.75,2.22,.2);
      walze(g,.24,.4,BLAU,.05,2.36,.12); flach(ring(g,.24,.03,METALL,.05,2.56,.12)); walze(g,.2,.03,0x6ab8ff,.05,2.56,.12);
      box(g,.75,.36,.5,GRUEN,.85,2.34,.12); strich(g,[.62,2.56,.12],[.62,2.7,.12],.035,METALL); strich(g,[1.08,2.56,.12],[1.08,2.7,.12],.035,METALL); quer(walze(g,.05,.5,SCHWARZ,.85,2.7,.12)); } },
  { x:9.2, z:HINTEN, wand:'hinten', steh:[9.1,-11.2], kasten:[5.0,1.0], treffer:[4.9,3.4,.8], trefferY:1.45, baue(g,k){ /* 6 Flugplan */
      box(g,4.75,3.2,.1,HOLZ3,0,3.05,.1); WN.tafel(g,planBild(),4.4,2.93,0,3.05,.16).material.emissive.set(0x343848);
      [-2.34,2.34].forEach(x=>box(g,.24,3.34,.18,GOLD,x,3.05,.19)); [1.46,4.64].forEach(y=>box(g,4.92,.24,.18,GOLD,0,y,.19));
      [-2.34,2.34].forEach(x=>[1.46,4.64].forEach(y=>ball(g,.2,ROT,x,y,.28,1,1,.6)));
      [[-1.9,4.3,ROT],[1.9,4.3,GRUEN],[1.9,1.8,GELB]].forEach(([x,y,f])=>ball(g,.11,f,x,y,.22,1,1,.6));
      box(g,3.0,.14,.34,HOLZ2,0,1.22,.18); [[-.7,ROT],[-.35,BLAU],[0,GRUEN]].forEach(([x,f])=>{ quer(walze(g,.055,.28,f,x,1.35,.23)); }); quer(walze(g,.13,.8,CREME,.85,1.42,.23)); ring(g,.135,.025,ROT,.85,1.42,.23).rotation.y=Math.PI/2; } },
  { x:-6.2, z:3.8, steh:[-6.0,5.8], r:1.1, treffer:[2.4,4.2,1.4], baue(g,k){ /* 7 Laternenständer */
      for(let i=0;i<4;i++){ const a=i*Math.PI/2; strich(g,[Math.cos(a)*.85,.06,Math.sin(a)*.85],[0,.35,0],.09,EISEN); ball(g,.11,GOLD,Math.cos(a)*.85,.1,Math.sin(a)*.85); }
      walze(g,.11,3.1,EISEN,0,1.75,0); [.55,1.6,2.55].forEach(y=>walze(g,.17,.1,GOLD,0,y,0));
      quer(walze(g,.075,2.0,EISEN,0,3.05,0));
      [-1,1].forEach(v=>{ strich(g,[0,2.45,0],[v*.7,3.0,0],.045,EISEN); ball(g,.11,GOLD,v*1.0,3.05,0); walze(g,.025,.22,EISEN,v*.9,2.92,0);
        const l=WN.laterne(g,v*.9,1.75,0,1.65,0x24242c); einheit(l); });
      const o=WN.laterne(g,0,3.3,0,1.35,0x24242c); einheit(o);
      /* rote Schleife */
      [-1,1].forEach(v=>{ const s=box(g,.36,.18,.1,ROT,v*.2,2.2,.14); s.rotation.z=-v*.35; const e=box(g,.1,.42,.07,ROT2,v*.1,1.94,.14); e.rotation.z=v*.25; }); ball(g,.1,ROT,0,2.2,.18); } },
  { x:-2.9, z:5.8, steh:[-.9,6.5], r:1.2, treffer:[2.4,2.8,2.2], baue(g,k){ /* 8 Kompasstisch */
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+.785; strich(g,[Math.cos(a)*.95,.06,Math.sin(a)*.95],[Math.cos(a)*.55,1.15,Math.sin(a)*.55],.11,HOLZ2); ball(g,.13,GOLD,Math.cos(a)*.95,.1,Math.sin(a)*.95); }
      flach(ring(g,.72,.05,HOLZ3,0,.55,0));
      walze(g,1.2,.18,HOLZ,0,1.22,0); flach(ring(g,1.2,.07,GOLD2,0,1.26,0));
      const u=gruppe(g,0,1.76,-.06); u.rotation.x=.36;
      walze(u,.98,.28,GOLD,0,0,0); flach(ring(u,.94,.1,0xf6d468,0,.15,0));
      const blatt=new THREE.Mesh(new THREE.CircleGeometry(.88,40),new THREE.MeshLambertMaterial({map:roseBild()})); blatt.rotation.x=-Math.PI/2; blatt.position.y=.15; blatt.material.emissive.set(0x403828); u.add(blatt);
      const n=lebt(gruppe(u,0,.2,0));
      [[-1,0xd8201a],[1,0x24365a]].forEach(([v,f])=>{ const s=hell(kegel(n,.13,.72,f,0,.02,v*.36)); s.rotation.x=v*Math.PI/2; s.scale.z=.04; });
      ball(n,.09,GOLD,0,.07,0); verschmelze(n);
      k.anim.push(t=>{ n.rotation.y=.35+Math.sin(t*1.3)*.3+Math.sin(t*3.7)*.07; });
      strich(g,[0,1.3,.1],[0,1.68,-.05],.12,GOLD2);
      /* Klappdeckel hinten */
      const d=gruppe(g,0,2.12,-.98); d.rotation.x=-.28; flach(walze(d,.62,.09,GOLD,0,.36,0)); flach(walze(d,.5,.11,0xfff0c0,0,.36,0)); box(d,.3,.2,.1,GOLD2,0,-.2,0); } },
  { x:15.0, z:-11.9, steh:[14.5,-10.0], kasten:[3.2,1.7], treffer:[3.1,3.5,1.5], baue(g,k){ /* 9 Schneeschaufel-Ecke */
      [-1.5,1.5].forEach(a=>{ box(g,.18,2.3,.18,HELLHOLZ,a,1.15,-.55); box(g,.3,.14,.9,HOLZ2,a,.07,-.25); ball(g,.13,GOLD,a,2.36,-.55); }); box(g,3.1,.18,.16,HELLHOLZ,0,2.0,-.55); box(g,3.1,.14,.12,HELLHOLZ,0,.8,-.55);
      [[-.95,0xffc81a,-.05],[0,0x3a9ae0,.03],[.95,0xd8e0e8,.07]].forEach(([x,f,n])=>{
        const s=gruppe(g,x,0,.15); s.rotation.z=n;
        const bl=gruppe(s,0,.14,.38); bl.rotation.x=-.18; box(bl,.82,.8,.09,f,0,.4,0); [-.4,.4].forEach(a=>box(bl,.07,.8,.2,f,a,.4,.05)); box(bl,.84,.1,.13,EISEN,0,.03,0);
        strich(s,[0,.85,.26],[0,2.72,-.6],.07,0xe8c48a); walze(s,.1,.28,EISEN,0,.98,.22);
        const o=gruppe(s,0,2.72,-.6); o.rotation.x=-.42; [-1,1].forEach(v=>strich(o,[0,0,0],[v*.22,.32,0],.05,GELB)); quer(walze(o,.065,.54,GELB,0,.34,0)); });
      [[-1.2,.55,.4],[-.75,.68,.26],[1.25,.6,.35]].forEach(([x,z,r])=>ball(g,r,SCHNEE,x,.04,z,1.2,.5,.8)); } },
  { x:-13.8, z:-8.0, dreh:.35, steh:[-12.1,-6.6], r:1.15, treffer:[2.4,4.0,1.8], baue(g,k){ /* 10 Mantelständer */
      for(let i=0;i<4;i++){ const a=i*Math.PI/2+.4; strich(g,[Math.cos(a)*.9,.07,Math.sin(a)*.9],[0,.5,0],.1,HELLHOLZ); ball(g,.12,GOLD,Math.cos(a)*.9,.1,Math.sin(a)*.9); }
      walze(g,.13,3.2,HELLHOLZ,0,1.9,0); ball(g,.2,GOLD,0,3.55,0);
      [-1,1].forEach(v=>{ strich(g,[0,3.05,0],[v*.85,3.32,0],.07,HELLHOLZ); ball(g,.11,GOLD,v*.85,3.32,0); strich(g,[0,3.05,0],[0,3.32,v*.7],.07,HELLHOLZ); ball(g,.11,GOLD,0,3.32,v*.7); });
      /* zwei Mäntel mit Pelzkragen */
      const mantel=(x,z,f,dr)=>{ const m=gruppe(g,x,.28,z); m.rotation.y=dr; strich(g,[Math.sign(x)*.85,3.32,0],[x,3.24,z],.04,HOLZ3); rohr(m,.24,.52,1.75,f,0,2.05,0,14).scale.z=.55;
        flach(ring(m,.26,.1,WEISS,0,2.93,0)).scale.y=.6; const sl=rohr(m,.5,.54,.17,WEISS,0,1.18,0,14); sl.scale.z=.57; box(m,.1,1.6,.05,WEISS,0,2.05,.25).rotation.x=-.09; [1.6,2.05,2.5].forEach((y,i)=>ball(m,.07,GOLD,.13,y,.3-i*.04));
        [-1,1].forEach(v=>{ strich(m,[v*.24,2.8,0],[v*.55,1.85,.04],.13,f); ball(m,.15,WEISS,v*.56,1.8,.04); }); };
      mantel(-.68,.18,0xe0302a,.1); mantel(.7,.14,0x2e9a50,-.1);
      /* Zipfelmütze oben, gestreifter Schal */
      rohr(g,.04,.34,.62,0x3a7ae0,0,3.88,0,14).rotation.z=-.2; flach(ring(g,.31,.08,WEISS,-.05,3.6,0)); ball(g,.13,WEISS,.1,4.2,0);
      for(let i=0;i<9;i++){ box(g,.28,.2,.1,i%2?WEISS:GELB,.02,3.22-i*.2,.7+(i%2)*.004); } [-.08,0,.08].forEach(a=>box(g,.04,.16,.04,GELB,.02+a,1.45,.7));
      /* Stiefel */
      [[-.28,.72],[.26,.78]].forEach(([x,z])=>{ walze(g,.17,.5,HOLZ3,x,.35,z); ball(g,.2,HOLZ3,x,.13,z+.14,1,.65,1.5); flach(ring(g,.17,.065,WEISS,x,.61,z)); }); } }
];

return { titel:'Die Schlittenhalle', breite:36, tiefe:27, oben:['34,14,40','40,18,48','78,30,52'], baue, gegenstaende, verstecke };
})();

/* Schlussbild Weihnachten am Nordpol: Winternacht über dem verschneiten Dorf. Der rote Schlitten mit dem
   Weihnachtsmann und der Spielfigur startet auf der Schneebahn, hebt ab und fliegt Runden über das Dorf, gezogen
   von fünf Rentieren. Wichtel winken, Geschenke liegen bereit, Schnee fällt, eine
   Funkelspur folgt dem Schlitten, am Himmel stehen Mond, Sterne und Polarlicht. Ohne Schrift. */
FINALE3D.weihnachten = function(k,kamera,figur){
  const sc=k.scene;
  if(!k.anim) k.anim=[];
  const DUNST=0x2a3c72;
  /* Himmelsverlauf bis zum Horizont, darunter dieselbe Farbe wie der Dunst (die Kamera sieht nur bis Tiefe 120) */
  sc.background=bild(4,256,g=>{ const v=g.createLinearGradient(0,0,0,256); v.addColorStop(0,'#08102e'); v.addColorStop(.16,'#142456'); v.addColorStop(.31,'#2a3c72'); v.addColorStop(1,'#2a3c72'); g.fillStyle=v; g.fillRect(0,0,4,256); });
  sc.fog=new THREE.Fog(DUNST,42,112);
  sc.add(new THREE.HemisphereLight(0xb8ccff,0x56608a,.74));
  const licht=new THREE.DirectionalLight(0xd0dcff,.42); licht.position.set(10,22,14); licht.castShadow=true; licht.shadow.mapSize.set(2048,2048);
  const sk=licht.shadow.camera; sk.left=-24; sk.right=24; sk.top=18; sk.bottom=-18; sk.near=1; sk.far=60; licht.shadow.bias=-.001; sc.add(licht);
  const weich=x=>{ const a=Math.min(1,Math.max(0,x)); return a*a*(3-2*a); };
  const klemm=(x,a,b)=>Math.min(b,Math.max(a,x));
  const o=new THREE.Object3D(), FARBE=new THREE.Color();
  const menge=(geo,m,n)=>{ const t=new THREE.InstancedMesh(geo,m,n); t.frustumCulled=false; sc.add(t); return t; };
  const setze=(t,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ o.position.set(x,y,z); o.scale.set(sx,sy,sz); o.rotation.set(rx||0,ry||0,rz||0); o.updateMatrix(); t.setMatrixAt(i,o.matrix); };
  const ohneSchatten=g=>g.traverse(m=>{ if(m.isMesh) m.castShadow=false; });
  /* gleichfarbige Leuchtmaterialien aus den Bausteinen zusammenlegen, damit verschmelze() sie fassen kann */
  const LEUCHT={};
  const leucht=c=>LEUCHT[c]||(LEUCHT[c]=basis(c));
  const einheit=g=>g.traverse(m=>{ if(m.isMesh && m.material.type==='MeshBasicMaterial' && !m.material.transparent && !m.material.map) m.material=leucht(m.material.color.getHex()); });
  const fleckM=basis(0x0a1440,{transparent:true,opacity:.22,depthWrite:false});
  const fleckGeo=new THREE.CircleGeometry(1,18);
  const fleck=(r,x,z,y)=>{ const m=new THREE.Mesh(fleckGeo,fleckM); m.rotation.x=-Math.PI/2; m.position.set(x,y||.05,z); m.scale.set(r,r,1); sc.add(m); return m; };

  /* ---------- Schneeboden, Schneehügel, ferne Berge ---------- */
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(320,320),mat(0xd6e4fb)); boden.rotation.x=-Math.PI/2; boden.position.y=-.02; boden.receiveShadow=true; sc.add(boden);
  const huegel=[];
  for(let i=0;i<170;i++){ const x=-34+zufall()*68, z=-30+zufall()*44; if(z>.6 && z<5.6 && x>-15 && x<8) continue;
    const g=(.25+zufall()*.8)*(z>5?.45:1); huegel.push([x,-.04,z,g*1.5,g*.28,g,[0xe8f0ff,0xd2e0fa,0xf6faff][i%3],zufall()*3]); }
  WN.viele(sc,GEO.sph,huegel);
  const berge=gruppe(sc,0,0,0);
  for(let i=0;i<19;i++){ const x=-90+i*10+zufall()*5, z=-48-(i%3)*7, h=5+((i*7)%5)*1.2, r=8+(i%4)*1.6;
    rohr(berge,0,r,h,0x7088c0,x,h/2-.1,z,7); rohr(berge,0,r*.42,h*.42,0xe4eeff,x,h*.79-.07,z,7); }
  ohneSchatten(berge); verschmelze(berge);

  /* ---------- Schneebahn (z = 3) ---------- */
  const bahn=gruppe(sc,0,0,0);
  box(bahn,19,.06,3.0,0xb4c8ee,-5.5,0,3);
  [-.72,.72].forEach(v=>box(bahn,18.6,.02,.12,0x8ea6d8,-5.5,.04,3+v));
  for(let x=-15;x<=4;x+=.8) [-1,1].forEach(v=>ball(bahn,.24+zufall()*.14,WN.SCHNEE,x+zufall()*.2,.02,3+v*1.72,1.3,.55,1));
  ohneSchatten(bahn); WN.sparsam(bahn);
  const laternen=gruppe(sc,0,0,0);
  [-13,-9,-5,-1,3].forEach(x=>{ [1.05,4.95].forEach(z=>WN.laterne(laternen,x,0,z,z>3?.9:1.15)); });
  einheit(laternen); ohneSchatten(laternen); verschmelze(laternen);

  /* ---------- Häuschen mit Licht ---------- */
  const dorf=gruppe(sc,0,0,0);
  const fensterM=leucht(0xffd66a);
  const rauchOrte=[];
  const haus=(x,z,w,h,farbe,dreh,n)=>{
    const g=gruppe(dorf,x,0,z); g.rotation.y=dreh; const d=w*.85, rh=w*.46;
    box(g,w,h,d,farbe,0,h/2,0);
    const f=new THREE.Shape(); f.moveTo(-w/2,0); f.lineTo(w/2,0); f.lineTo(0,rh); f.lineTo(-w/2,0);
    const giebel=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:d,bevelEnabled:false}),mat(farbe)); giebel.position.set(0,h,-d/2); giebel.castShadow=true; g.add(giebel);
    const lang=Math.hypot(w/2,rh)+.28, wi=Math.atan2(rh,w/2);
    [-1,1].forEach(v=>{ const cx=v*(w/4+.07), cy=h+rh/2+.02;
      box(g,lang,.1,d+.4,0x6a3426,cx,cy,0).rotation.z=-v*wi; box(g,lang+.04,.17,d+.46,WN.SCHNEE,cx+v*.04,cy+.13,0).rotation.z=-v*wi; });
    const first=walze(g,.13,d+.48,WN.SCHNEE,0,h+rh+.17,0); first.rotation.x=Math.PI/2;
    box(g,.3,.75,.3,0x8a4636,w*.27,h+rh*.75,-d*.2); box(g,.38,.12,.38,WN.SCHNEE,w*.27,h+rh*.75+.42,-d*.2);
    box(g,w*.22,h*.58,.08,0x6a4220,-w*.22,h*.29,d/2+.02); ball(g,.04,WN.GOLD,-w*.17,h*.29,d/2+.09);
    const fenster=(fx,fy,fg)=>{ box(g,fg+.14,fg+.14,.06,0x3a2814,fx,fy,d/2+.02); box(g,fg,fg,.08,fensterM,fx,fy,d/2+.03); box(g,.05,fg,.1,0x3a2814,fx,fy,d/2+.035); box(g,fg,.05,.1,0x3a2814,fx,fy,d/2+.035); box(g,fg+.24,.09,.18,WN.SCHNEE,fx,fy-fg/2-.1,d/2+.08); };
    fenster(w*.22,h*.55,w*.24); fenster(0,h+rh*.34,w*.16);
    [-1,1].forEach(v=>{ box(g,.06,h*.4+.1,d*.3+.1,0x3a2814,v*(w/2+.01),h*.55,0); box(g,.08,h*.4,d*.3,fensterM,v*(w/2+.02),h*.55,0); });
    ball(g,.3,WN.SCHNEE,w*.4,.04,d/2+.1,1.6,.5,1);
    if(n%2===0) rauchOrte.push([x+Math.cos(dreh)*w*.27-Math.sin(dreh)*d*.2, h+rh*.75+.55, z-Math.sin(dreh)*w*.27-Math.cos(dreh)*d*.2]);
  };
  [[-6.2,-2.2,2.5,1.7,0xc8503a,.2],[-3.4,-6,2.2,1.6,0x3a74a8,.08],[3.6,-5.6,2.4,1.8,0x3a8a5a,-.12],[6.4,-2.1,2.5,1.6,0xd89a3a,-.22],
   [-9.8,-6.6,2.6,1.9,0xe0b45a,.25],[.6,-9.4,2.8,2.0,0xb8443c,0],[9.2,-7.6,2.5,1.8,0x4a86b8,-.25],[-13.4,-1.8,2.6,1.8,0x4a9a6a,.4],
   [13.2,-2.8,2.7,1.9,0xc8503a,-.4],[-5.8,-12.6,2.8,2.0,0x8a6ab0,.1],[5.6,-13.4,2.6,2.0,0xd89a3a,-.1],[14.6,-11.4,3.0,2.1,0x3a8a5a,-.3],
   [-15.4,-10.4,3.0,2.1,0xb8443c,.3],[17.8,1.2,2.6,1.7,0x3a74a8,-.5],[-18.2,.8,2.6,1.7,0xd89a3a,.5],[-22,-6,2.8,2.0,0x4a86b8,.4],[22,-7,2.8,2.0,0x8a6ab0,-.4]
  ].forEach((e,n)=>{ haus(e[0],e[1],e[2],e[3],e[4],e[5],n); });
  verschmelze(dorf);
  [[-6.2,-.7],[6.4,-.6],[-3.4,-4.6],[3.6,-4.1],[-13,-.2],[12.8,-1.1],[.6,-7.8]].forEach(([x,z])=>schein(sc,'rgba(255,190,90,.5)',x,.8,z,2.6));

  /* ---------- Tannen: großer geschmückter Baum in der Mitte, viele rundherum ---------- */
  const wald=gruppe(sc,0,0,0);
  WN.tanne(wald,0,-3,4.8,{ schmuck:true, schnee:true });
  [[-9,-1.2,2.6],[9.4,-.8,1.6],[-16,3.6,2.4],[14.8,3.4,2.6]].forEach(([x,z,h])=>WN.tanne(wald,x,z,h,{ schmuck:true, schnee:true }));
  [[-8,-3.8,2.4],[-1.8,-7.2,2.6],[2.4,-8,2.2],[7.4,-4.8,2.5],[-12,-9.6,3.2],[11.8,-6,3],[-11,-4,2.2],[11,-10.8,3.3],[-2.6,-13,3.4],[1.8,-14,3],[-9,-14,3.6],[9,-15,3.4],
   [-17,-4.6,3.4],[17,-6,3.6],[20.4,-2,3],[-20.6,-2.4,3.2],[16,6.6,2],[-17.8,7,2.2],[24,2,3.4],[-24,3,3.4]].forEach(([x,z,h])=>WN.tanne(wald,x,z,h,{ schnee:true }));
  for(let i=0;i<34;i++){ const x=-48+i*2.9+zufall()*1.6, z=-18-((i*7)%5)*3.4-zufall()*2; WN.tanne(wald,x,z,2.8+zufall()*2,{ schnee:i%2===0 }); }
  einheit(wald); verschmelze(wald);
  schein(sc,'rgba(255,215,120,.45)',0,2.6,-1.8,5);

  /* ---------- Lichterketten zwischen Pfosten ---------- */
  const pfosten=gruppe(sc,0,0,0);
  const PF=[[-4.2,2.7,-.5],[-1.6,3.0,-1.6],[1.6,3.0,-1.6],[4.2,2.7,-.5]];
  PF.forEach(([x,h,z])=>{ walze(pfosten,.08,h,WN.HOLZ3,x,h/2,z); ball(pfosten,.13,WN.SCHNEE,x,h+.04,z,1,.7,1); });
  verschmelze(pfosten);
  [[0,1],[2,3]].forEach(([a,b])=>WN.lichterkette(k,sc,[PF[a][0],PF[a][1],PF[a][2]],[PF[b][0],PF[b][1],PF[b][2]],.45,11));

  /* ---------- Geschenke ---------- */
  const gaben=gruppe(sc,0,0,0);
  [[-8.1,.1],[-3.5,.4],[3.1,.5],[7.1,.8],[10.4,3.0],[-12.2,5.4],[6.4,4.4],[1.1,-1.3],[-1.2,-1.4]].forEach(([x,z],i)=>{
    const F=[WN.ROT,WN.BLAU,WN.GRUEN,0x9a4ab0,WN.ORANGE], B=[WN.GOLD,WN.WEISS,WN.ROT];
    WN.geschenk(gaben,x,0,z,.62,.48,.55,F[i%5],B[(i%2)],i*.7); WN.geschenk(gaben,x+.58,0,z+.2,.42,.36,.42,F[(i+2)%5],B[(i+1)%2],-i*.4);
    if(i%3!==1) WN.geschenk(gaben,x+.03,.48,z,.36,.3,.34,F[(i+3)%5],B[i%2],i*1.3); });
  ohneSchatten(gaben); WN.sparsam(gaben);
  const stangen=gruppe(sc,0,0,0);
  [[-12.6,.2],[5.2,.2],[-6.9,5.3]].forEach(([x,z],i)=>WN.zuckerstange(stangen,x,0,z,1.5,i*1.4));
  ohneSchatten(stangen); WN.sparsam(stangen);

  /* ---------- Wichtel ---------- */
  const wichtel=[[-9.9,.7,.25,0,WN.GRUEN],[-7.5,.4,.15,1,WN.ROT],[-4.1,.2,.1,2,WN.BLAU],[2.0,.7,-.1,3,WN.GRUEN],[4.3,.3,-.2,0,0x9a4ab0],[8.4,1.4,-.35,2,WN.ROT],[9.5,4.0,-.55,1,WN.GRUEN],[-13.2,3.0,.6,3,WN.BLAU]]
    .map(([x,z,d,haut,kleid],i)=>{ const w=WN.wichtel(null,sc,x,z,d,{ haut:haut, kleid:kleid, hose:kleid===WN.ROT?WN.GRUEN:WN.ROT, gr:i%3===0?.95:.85 }); ohneSchatten(w.g); fleck(.45,x,z); return { w, d, x, z }; });

  /* ---------- Gespann: Schlitten mit Weihnachtsmann und Spielfigur, fünf Rentiere ---------- */
  const S=.72;
  const element=()=>{ const g=gruppe(sc,0,0,0); g.scale.setScalar(S); g.rotation.order='YZX'; g.userData.lebendig=true; return g; };
  const wagen=element(), schl=WN.schlitten(wagen,0,0,0);
  const fracht=gruppe(schl.g,0,0,0);
  WN.geschenk(fracht,-1.4,.97,-.45,.5,.5,.55,WN.BLAU,WN.GOLD,.3); WN.geschenk(fracht,-1.4,.97,.42,.48,.4,.5,0x9a4ab0,WN.WEISS,-.25); WN.geschenk(fracht,-1.43,1.47,-.4,.36,.34,.36,WN.GRUEN,WN.ROT,-.5);
  WN.sparsam(fracht);
  const mann=WN.weihnachtsmann(null,schl.g,.55,0,0,{ gr:.95 }); mann.g.position.y=.63;
  figur.position.set(-.72,.76,0); figur.scale.setScalar(1.03); schl.g.add(figur);
  figur.children.forEach(c=>{ if(c.isMesh) c.visible=false; }); /* Bodenschatten der Figur */
  const ud=figur.userData; ud.beinL.rotation.x=-1.45; ud.beinR.rotation.x=-1.45;
  ohneSchatten(wagen);
  /* [Abstand vor dem Schlitten, seitlich] */
  const PLATZ=[[2.9,-.55],[2.9,.55],[5.0,-.55],[5.0,.55],[7.2,0]];
  const tiere=PLATZ.map(([vor,seit],i)=>{ const g=element();
    const r=WN.rentier(null,g,0,0,0,{ fell:[0x9a6a40,0x8a5c36,0xa4764a,0x946238,0x9a6a40][i] });
    const rumpf=r.g.children[0], gurt=ring(rumpf,.45,.055,WN.ROT,.05,1.0,0); gurt.rotation.y=Math.PI/2;
    [-1,1].forEach(v=>ball(rumpf,.07,WN.GOLD,.05,.74,v*.33));
    verschmelze(rumpf);
    ohneSchatten(g); return { g, r, vor, seit }; });
  /* Zugleinen: links und rechts vom Schlitten über die Paare bis zum vordersten Rentier */
  const leinen=menge(GEO.cyl,mat(0xa81e18),6), glocken=menge(GEO.sph,mat(WN.GOLD),18);
  const schatten=menge(fleckGeo,fleckM,6);

  /* ---------- Flugbahn: gerade Schneebahn, danach Runden (Ellipse) über dem Dorf ---------- */
  const L0=11, RX=9, RZ=6, MZ=-3, TEILE=360;
  const bogen=[0];
  for(let i=1;i<=TEILE;i++){ const a=(i-1)/TEILE*Math.PI*2, b=i/TEILE*Math.PI*2; bogen.push(bogen[i-1]+Math.hypot(RX*(Math.sin(b)-Math.sin(a)),RZ*(Math.cos(b)-Math.cos(a)))); }
  const UM=bogen[TEILE];
  const winkel=s=>{ const w=s%UM; let u=0, v=TEILE; while(v-u>1){ const m=(u+v)>>1; if(bogen[m]<=w) u=m; else v=m; } return (u+(w-bogen[u])/(bogen[u+1]-bogen[u]))/TEILE*Math.PI*2; };
  const ort=(s,ziel)=>{
    if(s<L0) return ziel.set(s-L0,.03,MZ+RZ);
    const a=winkel(s-L0), q=s-L0, steig=weich(q/19);
    return ziel.set(RX*Math.sin(a),.03+steig*(5.1-1.1*Math.cos(a)),MZ+RZ*Math.cos(a)); };
  const A=V(0,0,0), B=V(0,0,0), P=V(0,0,0);
  /* Element auf die Bahn setzen und in Flugrichtung drehen */
  const aufBahn=(g,s,seit,heben)=>{ ort(s-.25,A); ort(s+.25,B); ort(s,P); const dx=B.x-A.x, dy=B.y-A.y, dz=B.z-A.z, flach=Math.hypot(dx,dz), gier=Math.atan2(-dz,dx);
    g.position.set(P.x+Math.sin(gier)*seit,P.y+heben,P.z+Math.cos(gier)*seit); g.rotation.set(0,gier,Math.atan2(dy,flach)); g.updateMatrix(); };
  const S0=1.8, TEMPO=6.0, LOS=.9, ANLAUF=1.5;

  /* ---------- Funkelspur ---------- */
  const funken=menge(new THREE.OctahedronGeometry(1),basis(0xffffff),130), fd=[];
  for(let i=0;i<130;i++){ fd.push({ u:i/130, y:(zufall()-.5), z:(zufall()-.5), g:.05+zufall()*.08, p:zufall()*7 }); funken.setColorAt(i,FARBE.set([0xffe680,0xffffff,0xffc040,0xbfe4ff][i%4])); }

  /* ---------- Rauch aus den Schornsteinen ---------- */
  const rauch=menge(new THREE.SphereGeometry(1,8,6),basis(0x9aaad0,{transparent:true,opacity:.42,depthWrite:false}),rauchOrte.length*5);

  /* ---------- Schnee ---------- */
  WN.schneefall(k,sc,-24,24,0,13,-20,9,380);

  /* ---------- Himmel: Polarlicht, Mond, Sterne (wandern mit der Kamera mit) ---------- */
  const polarBild=farbe=>bild(256,128,g=>{ for(let x=0;x<256;x+=2){ const hell=.45+.35*Math.sin(x*.11)+.2*Math.sin(x*.31+1.7), rand=Math.min(1,Math.min(x,255-x)/48), a=Math.max(0,hell)*rand;
    const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'rgba('+farbe[0]+',0)'); v.addColorStop(.42,'rgba('+farbe[0]+','+(a*.4)+')'); v.addColorStop(.82,'rgba('+farbe[1]+','+a+')'); v.addColorStop(1,'rgba('+farbe[1]+',0)'); g.fillStyle=v; g.fillRect(x,0,2,128); } });
  const polar=[[['150,90,230','70,255,160'],-.36,.76,1.3,.4],[['80,120,255','60,230,210'],.3,.82,1.1,.34],[['190,90,210','110,255,130'],.02,.66,1.7,.22]].map(([f,ox,oy,br,ho],i)=>{
    const geo=new THREE.PlaneGeometry(1,1,48,1), grund=geo.attributes.position.array.slice();
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:polarBild(f),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide}));
    m.frustumCulled=false; sc.add(m); return { m, grund, ox, oy, br, ho, i }; });
  const mond=gruppe(sc,0,0,0);
  const scheibe=new THREE.Mesh(new THREE.CircleGeometry(1,36),basis(0xfff6cc,{fog:false})); mond.add(scheibe);
  [[-.35,.25,.22],[.3,-.2,.28],[.12,.45,.12],[-.2,-.45,.14]].forEach(([x,y,r])=>{ const fl=new THREE.Mesh(new THREE.CircleGeometry(r,18),basis(0xeade9e,{fog:false})); fl.position.set(x,y,.02); mond.add(fl); });
  const hof=schein(sc,'rgba(220,230,255,.55)',0,0,0,10); hof.material.fog=false;
  const sterne=menge(new THREE.OctahedronGeometry(1),basis(0xfffbe8,{fog:false}),90), sd=[];
  for(let i=0;i<90;i++) sd.push({ x:-1.05+zufall()*2.1, y:.52+zufall()*.48, g:.0025+zufall()*.0045, p:zufall()*7 });

  /* ---------- Kamera: so weit weg, dass die ganze Flugbahn im Bild bleibt ---------- */
  const NEIG=.2, CN=Math.cos(NEIG), SN=Math.sin(NEIG), ZIELY=3.5, ZIELZ=-1;
  const WICHTIG=[];
  const merke=(x,y,z)=>WICHTIG.push([x,y,z]);
  for(let i=0;i<=90;i++){ const p=ort(L0+19+i/90*UM,V(0,0,0)); const dx=p.x<0?-.8:.8; merke(p.x+dx,p.y-.2,p.z); merke(p.x+dx,p.y+2.0,p.z); }
  for(let i=0;i<=30;i++){ const p=ort(.4+i/30*(L0+19),V(0,0,0)); const dx=p.x<0?-.8:.8; merke(p.x+dx,p.y,p.z); merke(p.x+dx,p.y+2.0,p.z); }
  merke(0,5.4,-3);
  const abstand=(a,tn)=>WICHTIG.reduce((m,p)=>{ const Y=p[1]-ZIELY, Z=p[2]-ZIELZ, naeher=Y*SN+Z*CN, hoch=Math.abs(Y*CN-Z*SN);
    return Math.max(m,(Math.abs(p[0])+.3)/(.96*tn*a)+naeher,hoch/(.92*tn)+naeher); },12);
  let t0=null, kx=0, dAlt=0, aAlt=0;

  const schritt=(zeit,dt)=>{
    if(t0===null) t0=zeit; const t=zeit-t0;
    k.anim.forEach(fn=>fn(t,dt||.016));
    /* Fahrt und Flug */
    const q=Math.max(0,t-LOS), s=S0+TEMPO*(q-ANLAUF*(1-Math.exp(-q/ANLAUF))), fahrt=1-Math.exp(-q/ANLAUF);
    aufBahn(wagen,s,0,Math.sin(t*2.3)*.07*weich((s-L0)/6));
    const luft=y=>weich(y/1.2);
    tiere.forEach((e,i)=>{ const se=s+e.vor, oben=weich((se-L0)/6);
      aufBahn(e.g,se,e.seit,Math.sin(t*5+i*1.3)*.12*oben+Math.abs(Math.sin(t*9+i))*.07*fahrt*(1-oben));
      e.r.beine.forEach((b,j)=>{ b.rotation.z=Math.sin(t*9+i*.9+(j<2?0:2.4)+(j%2)*.5)*.6*fahrt; });
      e.r.kopf.rotation.z=Math.sin(t*4.5+i)*.07; e.r.kopf.rotation.y=Math.sin(t*.8+i*2)*.15*(1-fahrt); });
    /* Leinen */
    const punkt=(e,x,y,z)=>V(x,y,z).multiplyScalar(S).applyQuaternion(e.quaternion).add(e.position);
    let n=0, gl=0;
    [-1,1].forEach(v=>{ const kette=[punkt(wagen,1.4,1.2,v*.82), punkt(tiere[v<0?0:1].g,.05,1.02,v*.46), punkt(tiere[v<0?2:3].g,.05,1.02,v*.46), punkt(tiere[4].g,.05,1.02,v*.46)];
      for(let i=0;i<3;i++){ const a=kette[i], b=kette[i+1], d=b.clone().sub(a), l=d.length();
        o.position.copy(a).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); o.scale.set(.028,l,.028); o.updateMatrix(); leinen.setMatrixAt(n++,o.matrix);
        for(let j=1;j<=3;j++){ const p=a.clone().lerp(b,j/4); setze(glocken,gl++,p.x,p.y-.03,p.z,.055,.055,.055); } } });
    leinen.instanceMatrix.needsUpdate=true; glocken.instanceMatrix.needsUpdate=true;
    /* Schatten auf dem Schnee */
    [wagen,tiere[0].g,tiere[1].g,tiere[2].g,tiere[3].g,tiere[4].g].forEach((g,i)=>{ const h=1-.55*luft(g.position.y*.4), r=(i?.55:1.2)*h;
      setze(schatten,i,g.position.x,.07+i*.002,g.position.z,r*1.5,r*.8,1,-Math.PI/2,0,g.rotation.y); }); schatten.instanceMatrix.needsUpdate=true;
    /* Weihnachtsmann und Spielfigur schauen zur Kamera und winken */
    const zurKamera=Math.atan2(kamera.position.x-wagen.position.x,kamera.position.z-wagen.position.z)-wagen.rotation.y;
    mann.g.rotation.y=zurKamera; mann.armR.rotation.z=2.35+Math.sin(t*4)*.3; mann.kopf.rotation.y=Math.sin(t*.8)*.2;
    figur.rotation.y=zurKamera+Math.sin(t*.9)*.12; ud.koerper.position.y=Math.abs(Math.sin(t*4.2))*.05;
    ud.armR.rotation.z=2.5+Math.sin(t*7)*.3; const beide=weich((t-4)/1)*(Math.sin(t*.7)>0?1:0); ud.armL.rotation.z=beide?-2.4-Math.sin(t*7+1.5)*.3:-.18;
    /* Wichtel winken, hüpfen und schauen dem Schlitten nach */
    const jubel=weich((t-2.2)/1);
    wichtel.forEach((e,i)=>{ e.w.g.position.y=Math.abs(Math.sin(t*4.4+i*1.7))*(i%2?.34:.12)*jubel;
      e.w.armR.rotation.z=2.45+Math.sin(t*6+i)*.35; e.w.armL.rotation.z=i%2?-.22-2.15*jubel:-.22;
      const hin=Math.atan2(wagen.position.x-e.x,wagen.position.z-e.z)-e.d; e.w.kopf.rotation.y=klemm(Math.atan2(Math.sin(hin),Math.cos(hin)),-.8,.8); });
    /* Funkelspur hinter dem Schlitten */
    fd.forEach((f,i)=>{ const u=(f.u+t*.75)%1, se=s-1.45-u*7.5;
      if(se<0 || fahrt<.15){ setze(funken,i,0,-5,0,.001,.001,.001); return; }
      ort(se,P); const g=f.g*(1-u)*fahrt*(.65+.35*Math.sin(t*11+f.p));
      setze(funken,i,P.x+f.z*.3*u,P.y+.45+f.y*(.35+u*1.1)-u*u*.4,P.z+f.z*(.5+u*1.1),g,g*1.5,g,0,t*2+f.p,0); });
    funken.instanceMatrix.needsUpdate=true;
    rauchOrte.forEach((r,i)=>{ for(let j=0;j<5;j++){ const u=(t*.2+j/5+i*.13)%1, g=(.1+u*.28)*Math.min(1,(1-u)*2.5)*Math.min(1,u*6);
      setze(rauch,i*5+j,r[0]+u*u*.9+Math.sin(t+j)*.06,r[1]+u*1.7,r[2],g,g,g); } }); rauch.instanceMatrix.needsUpdate=true;

    /* Kamera */
    const asp=kamera.aspect||1.5, tn=Math.tan((asp<1.1?30:25)*Math.PI/180);
    if(asp!==aAlt){ aAlt=asp; dAlt=abstand(asp,tn); }
    kx+=(wagen.position.x*.05-kx)*Math.min(1,(dt||.016)*1.5);
    const weit=dAlt*(1+.07*(1-weich(t/5))), wippen=Math.sin(t*.23)*.25;
    kamera.position.set(kx+wippen,ZIELY+weit*SN,ZIELZ+weit*CN); kamera.lookAt(kx,ZIELY,ZIELZ);
    const c=kamera.position;
    const amHimmel=(ox,oy,fern)=>{ const h=oy*fern*tn; return [c.x+ox*fern*tn*asp, c.y-SN*fern+CN*h, c.z-CN*fern-SN*h]; };
    const mp=amHimmel(.66,.75,96), mr=.085*96*tn;
    mond.position.set(mp[0],mp[1],mp[2]); mond.scale.set(mr,mr,mr); mond.lookAt(c.x,c.y,c.z);
    hof.position.set(mp[0],mp[1],mp[2]+.6); const hw=mr*(5.4+Math.sin(t*1.1)*.2); hof.scale.set(hw,hw,1);
    polar.forEach(p=>{ const f=104+p.i*2, pp=amHimmel(p.ox+Math.sin(t*.11+p.i*2)*.05,p.oy,f);
      p.m.position.set(pp[0],pp[1],pp[2]); p.m.scale.set(p.br*f*tn*asp,p.ho*f*tn*(1+.1*Math.sin(t*.5+p.i)),1); p.m.rotation.x=-NEIG;
      const a=p.m.geometry.attributes.position;
      for(let j=0;j<a.count;j++){ const x=p.grund[j*3]; a.setY(j,p.grund[j*3+1]+Math.sin(x*9+t*.8+p.i*2)*.17+Math.sin(x*19-t*.55)*.07); }
      a.needsUpdate=true; });
    sd.forEach((st1,i)=>{ const p=amHimmel(st1.x,st1.y,112), g=st1.g*112*tn*(.7+.3*Math.sin(t*1.8+st1.p)); setze(sterne,i,p[0],p[1],p[2],g,g*1.3,g); }); sterne.instanceMatrix.needsUpdate=true;
  };
  schritt(0,.016); t0=null;
  return schritt;
};

