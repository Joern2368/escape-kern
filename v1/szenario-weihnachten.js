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