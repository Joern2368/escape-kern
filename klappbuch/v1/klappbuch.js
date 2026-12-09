document.body.insertAdjacentHTML('afterbegin', "<div id=\"fehler\"></div>\n<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n <defs id=\"stildefs\">\n  <filter id=\"papier\" x=\"-10%\" y=\"-10%\" width=\"125%\" height=\"125%\"><feDropShadow dx=\"3\" dy=\"5\" stdDeviation=\"3\" flood-color=\"#000\" flood-opacity=\".28\"/></filter>\n  <filter id=\"nacht\" color-interpolation-filters=\"sRGB\"><feColorMatrix id=\"nachtmatrix\" type=\"matrix\" values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0\"/></filter>\n  <radialGradient id=\"glanz\"><stop offset=\"0\" stop-color=\"#fff6a0\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff6a0\" stop-opacity=\"0\"/></radialGradient>\n </defs>\n</svg>\n<div id=\"tisch\"><div id=\"buch\">\n <div class=\"seite links\" id=\"L\"></div>\n <div class=\"seite rechts\" id=\"R\"></div>\n <button class=\"nav aus\" id=\"zurueck\" aria-label=\"Zurückblättern\">&#9664;</button>\n <button class=\"nav aus\" id=\"weiter\" aria-label=\"Weiterblättern\">&#9654;</button>\n <button class=\"knopf aus\" id=\"oeffnen\">Buch öffnen</button>\n</div></div>\n");
(function(){
const C = CONFIG;
const $ = s => document.querySelector(s);
const L_ = $('#L'), R_ = $('#R'), BUCH = $('#buch');
const O = '#3b2a1a';
const esc = s => String(s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;');
const mischen = a => { const b=[...a]; for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; };
const klemm = (v,a,b) => Math.max(a,Math.min(b,v));
const mix = (a,b,t) => { const h=(c,i)=>parseInt(c.slice(1+i*2,3+i*2),16); let s='#'; for(let i=0;i<3;i++){ s+=Math.round(h(a,i)+(h(b,i)-h(a,i))*t).toString(16).padStart(2,'0'); } return s; };
let silben = !!C.silbenschrift;

/* ---------- Ablauf: Deckel, Doppelseiten, Ende ---------- */
const SP = [{typ:'deckel'}];
C.ablauf.forEach((a,i)=>{ if(a.siegel){ SP.push({typ:'siegel', aufgaben:a.siegel, nr:SP.filter(x=>x.typ==='siegel').length+1}); return; }
  const l={typ:'lesen', seite:a.seite||(SP.filter(x=>x.typ==='lesen').length+1), szene:a.buehne ? 'buehne'+i : a.szene, buehne:a.buehne, text:a.text}; SP.push(l);
  if(a.fragen && a.fragen.length) SP.push({typ:'siegel', aufgaben:a.fragen, nr:SP.filter(x=>x.typ==='siegel').length+1, lesen:l, szene:l.szene, buehne:l.buehne}); });
{ const lb=SP.filter(x=>x.buehne).pop(); SP.push(lb?{typ:'ende', szene:lb.szene, buehne:lb.buehne}:{typ:'ende'}); }
const SIEGELZAHL = SP.filter(x=>x.typ==='siegel').length;
let pos = 0, offen = {}, dreht = false;
const funde = {};
const GESCHAFFT = {}, STELLEN = {};
let BILDTIPP = null, STERNHINWEIS = false;

/* ---------- Töne (Web Audio, ohne Dateien) ---------- */
let AC = null;
function ac(){ if(!AC){ const K=window.AudioContext||window.webkitAudioContext; if(!K) return null; AC=new K(); } if(AC.state==='suspended') AC.resume(); return AC; }
function ton(f1,f2,d,typ,v,verz){ const a=ac(); if(!a) return; const t=a.currentTime+(verz||0); const o=a.createOscillator(), g=a.createGain();
  o.type=typ||'sine'; o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v||0.2,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t+d+0.05); }
function rauschen(d,f,v,verz){ const a=ac(); if(!a) return; const t=a.currentTime+(verz||0); const n=Math.floor(a.sampleRate*d), b=a.createBuffer(1,n,a.sampleRate), x=b.getChannelData(0);
  for(let i=0;i<n;i++) x[i]=(Math.random()*2-1)*(1-i/n); const s=a.createBufferSource(); s.buffer=b; const fi=a.createBiquadFilter(); fi.type='bandpass'; fi.frequency.value=f; const g=a.createGain(); g.gain.value=v;
  s.connect(fi); fi.connect(g); g.connect(a.destination); s.start(t); }
const TON = {
  zwitschern(){ for(let i=0;i<6;i++){ const f=2300+Math.random()*900; ton(f,f*1.4,0.07,'sine',0.1,i*0.12+Math.random()*0.04); } },
  kuckuck(){ ton(700,680,0.3,'sine',0.3,0); ton(560,545,0.45,'sine',0.3,0.42); },
  eule(){ ton(430,390,0.35,'sine',0.22,0); ton(410,360,0.55,'sine',0.22,0.5); },
  grunzen(){ ton(120,80,0.16,'sawtooth',0.08,0); ton(130,85,0.16,'sawtooth',0.08,0.22); },
  rascheln(){ rauschen(0.45,3200,0.3); },
  blaettern(){ rauschen(0.4,1600,0.25); },
  ziehen(){ rauschen(0.12,2200,0.12); },
  klappe(){ rauschen(0.15,900,0.3); ton(300,200,0.12,'triangle',0.1); },
  stern(){ ton(880,1320,0.18,'sine',0.15); ton(1320,1760,0.2,'sine',0.12,0.12); },
  richtig(){ ton(523,523,0.18,'triangle',0.2); ton(659,659,0.18,'triangle',0.2,0.15); ton(784,784,0.35,'triangle',0.2,0.3); },
  falsch(){ ton(240,200,0.3,'triangle',0.15); },
  siegel(){ rauschen(0.18,700,0.5); ton(260,110,0.3,'triangle',0.2); }
};

/* ---------- Silbenschrift (wie im Escape Game) ---------- */
const VOK='aeiouäöüy', DIPH=['ei','ai','au','eu','äu','ie','ey','ay'];
const ONSET=['schl','schr','schw','str','spr','spl','sch','ch','ck','ph','qu','bl','br','dr','fl','fr','gl','gr','kl','kr','pl','pr','tr','zw','th'];
function silbenWort(w){ const l=w.toLowerCase(), k=[]; let i=0;
  while(i<l.length){ if(VOK.includes(l[i]) && !(l[i]==='u' && l[i-1]==='q')){ let j=i+1; if(DIPH.includes(l.slice(i,i+2)) || (l[i+1]===l[i] && 'aeo'.includes(l[i]))) j=i+2; k.push([i,j]); i=j; } else i++; }
  if(k.length<2) return [w]; const out=[]; let s=0;
  for(let n=0;n<k.length-1;n++){ const a=k[n][1], b=k[n+1][0], kons=l.slice(a,b); let on=kons.slice(-1); for(const o of ONSET) if(kons.endsWith(o) && o.length>on.length) on=o; const cut=b-on.length; if(cut>s){ out.push(w.slice(s,cut)); s=cut; } }
  out.push(w.slice(s)); return out; }
const istB = c => c==='ß' || c.toLowerCase()!==c.toUpperCase();
function silbenHtml(t){ let out='', w=''; const f=()=>{ if(!w) return; silbenWort(w).forEach((s,k)=>{ out+=`<span class="${k%2?'sr':'sb'}">${s}</span>`; }); w=''; };
  for(const c of t){ if(istB(c)) w+=c; else { f(); out+=esc(c); } } f(); return out; }

/* ---------- Vorlesen mit Mitlese-Markierung ---------- */
let stimme = null;
function deutscheStimme(){ if(!('speechSynthesis' in window)) return null; const v=speechSynthesis.getVoices(); return v.find(x=>x.lang && x.lang.toLowerCase().startsWith('de')) || null; }
if('speechSynthesis' in window){ speechSynthesis.onvoiceschanged=()=>{ stimme=deutscheStimme(); }; stimme=deutscheStimme(); }
function sprich(text, beiWort, ende){
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text); u.lang='de-DE'; u.rate=0.85; if(stimme) u.voice=stimme;
  if(beiWort) u.onboundary=e=>{ if(!e.name || e.name==='word') beiWort(e.charIndex); };
  u.onend=()=>{ if(ende) ende(); }; u.onerror=u.onend;
  speechSynthesis.speak(u);
}
function stumm(){ if('speechSynthesis' in window) speechSynthesis.cancel(); }

/* ---------- Zeichen-Helfer ---------- */
const st=(s,k)=>s?` stroke="${s}" stroke-width="${k}" stroke-linejoin="round"`:'';
const R=(x,y,w,h,f,s,k,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:''} fill="${f}"${st(s,k)}/>`;
const Ci=(x,y,r,f,s,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st(s,k)}/>`;
const E=(x,y,a,b,f,s,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st(s,k)}/>`;
const P=(d,f,s,k)=>`<path d="${d}" fill="${f}"${st(s,k)}/>`;
const Li=(d,s,k)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T=(x,y,t,g,f,a)=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f||O}" text-anchor="${a||'middle'}" font-family="Andika,Trebuchet MS,sans-serif" font-weight="700">${t}</text>`;
const G=(x,y,s,inhalt,extra)=>`<g transform="translate(${x} ${y})${s&&s!==1?` scale(${s})`:''}"${extra||''}>${inhalt}</g>`;
const pop=(d,inhalt)=>`<g class="pop" style="--d:${d}s">${inhalt}</g>`;
const funkel=(x,y)=>`<g class="funkel">${P(`M${x} ${y-14}L${x+4} ${y-4}L${x+14} ${y}L${x+4} ${y+4}L${x} ${y+14}L${x-4} ${y+4}L${x-14} ${y}L${x-4} ${y-4}Z`,'#fff7a0','#e0a800',2)}</g>`;

function gras(y0,y1,farbe){ let d=''; for(let x=8;x<600;x+=38) for(let y=y0+22;y<y1;y+=56){ const xx=x+((y*7)%23); d+=`M${xx-6} ${y}Q${xx-9} ${y-10} ${xx-14} ${y-15}Q${xx-5} ${y-11} ${xx-2} ${y-6}Q${xx-1} ${y-16} ${xx+2} ${y-21}Q${xx+4} ${y-12} ${xx+3} ${y-5}Q${xx+7} ${y-12} ${xx+13} ${y-14}Q${xx+8} ${y-8} ${xx+6} ${y}Z`; } return P(d,farbe); }
function laubbaum(x,y,h,r,farbe,kl){ return R(x-14,y-h,28,h,'#7a5230',O,3)+Li(`M${x-4} ${y-h+20}V${y-10}`,'#5a3a1c',3)
  +`<g class="${kl||''}">`+Ci(x,y-h-r*.2,r,farbe,O,3)+Ci(x-r*.75,y-h+r*.25,r*.7,farbe,O,3)+Ci(x+r*.75,y-h+r*.2,r*.72,farbe,O,3)+Ci(x,y-h+r*.35,r*.7,farbe)+'</g>'; }
function tanne(x,y,s,f){ return G(x,y,s, R(-9,-24,18,26,'#6a4426',O,3)+P('M-60 -18L0 -120L60 -18Z',f,O,3)+P('M-46 -70L0 -160L46 -70Z',f,O,3)+P('M-32 -118L0 -198L32 -118Z',f,O,3)); }

/* Kinder: Fuß bei 0,0, etwa 170 hoch */
function kind(o){
  const arm=(s)=>Li(`M${22*s} -98Q${36*s} -78 ${30*s} -58`,O,13)+Li(`M${22*s} -98Q${36*s} -78 ${30*s} -58`,o.shirt,8)+Ci(30*s,-55,7,o.haut,O,2.5);
  let haar='';
  if(o.zopf) haar=P('M20 -150Q44 -156 46 -128Q48 -104 36 -96Q40 -120 22 -134Z',o.haar,O,3)+P('M-25 -134Q-28 -166 0 -166Q28 -166 25 -134Q18 -150 2 -150Q-12 -148 -25 -134Z',o.haar,O,3)+Ci(24,-146,5,'#e74c6c');
  else haar=P('M-25 -136Q-24 -166 0 -166Q24 -166 25 -136Q12 -148 -2 -146Q-16 -146 -25 -136Z',o.haar,O,3)+P('M-28 -150Q-26 -176 0 -176Q26 -176 28 -150Z',o.muetze,O,3)+R(-2,-152,36,8,o.muetze,O,2.5,4);
  return `<g class="koerper">
   ${R(-15,-54,13,52,o.hose,O,2.5)}${R(2,-54,13,52,o.hose,O,2.5)}${E(-10,-2,13,7,o.schuh,O,2.5)}${E(10,-2,13,7,o.schuh,O,2.5)}
   <g class="arm-l">${arm(-1)}</g>
   ${P('M-25 -100Q-27 -62 -23 -46H23Q27 -62 25 -100Q12 -110 0 -110Q-12 -110 -25 -100Z',o.shirt,O,3)}
   ${R(-6,-118,12,12,o.haut)}${Ci(0,-136,25,o.haut,O,3)}${haar}
   ${Ci(-8,-136,3.4,O)}${Ci(8,-136,3.4,O)}${Li('M-8 -125Q0 -118 8 -125',O,2.6)}${E(-15,-128,4.5,3,'#f29a8a')}${E(15,-128,4.5,3,'#f29a8a')}
   <g class="arm-r">${arm(1)}</g>
  </g>`;
}
const JENNA = kind({haut:'#f2c79a', haar:'#7a3e1c', shirt:'#e85d75', hose:'#3e5d9a', schuh:'#5a3a1c', zopf:true});
const MAX = kind({haut:'#f4cfa6', haar:'#e7b84a', shirt:'#4aa3d8', hose:'#5a6b3a', schuh:'#3a2a1a', muetze:'#e8a82a'});

function vogel(f){ return E(0,0,16,12,f,O,2.5)+Ci(13,-9,9,f,O,2.5)+P('M20 -10L30 -7L20 -4Z','#f0a020',O,1.5)+Ci(15,-11,2.2,O)+P('M-14 -2L-28 -10L-26 4Z',f,O,2)+Li('M-4 11V18M4 11V18',O,2); }
function kuckuck(){ return E(0,0,22,15,'#8c949c',O,2.5)+Ci(18,-12,12,'#8c949c',O,2.5)+P('M28 -13L40 -10L28 -7Z','#e0a020',O,1.5)+Ci(21,-15,2.6,O)+Li('M-10 2L6 2M-12 8L8 8M-8 -4L6 -4','#e8ecef',2.5)+P('M-20 -2L-40 -12L-38 6Z','#6e767e',O,2); }
function eule(){ return E(0,0,26,32,'#8a6a46',O,3)+E(0,8,17,20,'#d8c3a0')+Ci(-10,-12,10,'#fff3b0',O,2)+Ci(10,-12,10,'#fff3b0',O,2)+Ci(-10,-12,4.5,O)+Ci(10,-12,4.5,O)+P('M-4 -4L4 -4L0 4Z','#e0a020')+P('M-24 -24L-16 -38L-12 -26Z','#8a6a46',O,2)+P('M24 -24L16 -38L12 -26Z','#8a6a46',O,2)+Li('M-6 14l4 4l4 -4M0 22l4 4l4 -4','#a88a60',2); }
function wildschwein(s,boese){
  const k = E(0,-40,72,42,'#5b3a29',O,3)+P('M-40 -78Q-10 -92 30 -80','none','#3a2418',6)+R(-50,-12,14,14,'#4a2e1f',O,2.5)+R(-14,-10,14,12,'#4a2e1f',O,2.5)+R(26,-12,14,14,'#4a2e1f',O,2.5)+R(50,-14,14,14,'#4a2e1f',O,2.5)
   +P('M-60 -66Q-96 -56 -104 -34Q-106 -22 -94 -20L-60 -22Z','#5b3a29',O,3)+E(-102,-27,9,8,'#c98b7a',O,2.5)+Ci(-104,-28,1.8,O)+Ci(-99,-26,1.8,O)
   +P('M-62 -72L-54 -94L-46 -70Z','#4a2e1f',O,2.5)+Ci(-76,-50,4,O)+P('M72 -50Q88 -56 86 -40','none',O,3);
  const brauen = boese ? Li('M-88 -62L-70 -54',O,4) : Li('M-88 -58L-70 -58',O,3);
  return k+`<g class="${boese?'boese':'ruhig'}">${brauen}</g>`;
}
function frischling(){ return E(0,-18,30,18,'#a8754a',O,2.5)+Li('M-16 -32Q0 -36 16 -32M-20 -20Q0 -24 20 -20M-16 -8Q0 -12 16 -8','#e8c79a',3)+P('M-26 -26Q-42 -22 -44 -12L-26 -8Z','#a8754a',O,2.5)+E(-44,-12,5,5,'#d8a08a',O,2)+Ci(-32,-22,2.5,O)+R(-20,-4,7,8,'#7a5230',O,2)+R(12,-4,7,8,'#7a5230',O,2)+P('M30 -22Q38 -26 36 -16','none',O,2.5); }
function eichhoernchen(){ return P('M10 -20Q46 -30 40 -70Q36 -96 14 -90Q30 -74 22 -54Q14 -36 0 -30Z','#c0602a',O,3)+E(-4,-22,18,22,'#c8692e',O,3)+E(-2,-16,9,14,'#f2d3a8')+Ci(-14,-48,14,'#c8692e',O,3)+P('M-20 -58L-22 -74L-10 -60Z','#c8692e',O,2.5)+Ci(-19,-50,2.6,O)+Ci(-27,-45,2.2,O)+E(-16,-26,7,8,'#9a5a2a',O,2)+E(-18,-30,5,4,'#7a4a1a')+E(-14,0,10,5,'#a8501f',O,2)+E(8,0,10,5,'#a8501f',O,2); }
function schneegloeckchen(){ return Li('M0 0Q2 -30 0 -48Q-2 -56 -10 -58',`#3f8a3a`,4)+P('M6 0Q14 -22 6 -36','none','#3f8a3a',4)+P('M-18 -58Q-10 -66 -4 -58Q-4 -46 -11 -42Q-18 -46 -18 -58Z','#fff',O,2); }
function veilchen(){ let b=''; for(let i=0;i<5;i++){ const w=i*72*Math.PI/180; b+=E(Math.cos(w)*8,-40+Math.sin(w)*8,7,6,'#7b4fb0',O,1.5); } return Li('M0 0V-36','#3f8a3a',4)+E(-8,-14,8,4,'#4f9a3a')+b+Ci(0,-40,3.5,'#f5d33a'); }
function blatt(f){ return P('M0 -12Q10 -8 10 0Q8 10 0 14Q-8 10 -10 0Q-10 -8 0 -12Z',f,'#6a3a12',1.5)+Li('M0 -10V12','#6a3a12',1.2); }
function blase(x,y,t,kopf){ const z=[]; t.split(' ').forEach(w=>{ const l=z.length?z[z.length-1]:null; if(l!==null && (l+' '+w).length<=26) z[z.length-1]=l+' '+w; else z.push(w); });
  const n=z.length, w=Math.max(...z.map(l=>l.length))*15+36, h=18+n*32;
  if(kopf){ /* Blase neben dem Kopf (x,y): die Stelle wählen, die keinen anderen Kopf und nicht den Zähler verdeckt; der Zipfel zeigt auf den Kopf */
    const hx=x, hy=y, sperr=(Array.isArray(kopf)?kopf:[]).concat([{x:hx,y:hy,r:58,w:60},{x:hx,y:hy+40,r:40,w:8},{x:32,y:170,r:70,w:3}]);
    const lage=[[hx+40+w/2,hy-24],[hx-40-w/2,hy-24],[hx,hy-64],[hx+40+w/2,hy-90],[hx-40-w/2,hy-90],[hx+40+w/2,hy+60],[hx-40-w/2,hy+60],[hx+40+w/2,hy+140],[hx-40-w/2,hy+140],[hx,hy+h+120],[hx,hy-150],[hx+w/2,hy-150],[hx-w/2,hy-150],[hx,hy-230],[hx+w/2,hy-230],[hx-w/2,hy-230],[hx+40+w/2,hy+220],[hx-40-w/2,hy+220]].map(([a,b2])=>[klemm(a,w/2+12,588-w/2),klemm(b2,h+96,780)]);
    const stoss=([a,b2])=>{ const l=a-w/2-6,r2=a+w/2+6,o=b2-h-14,u=b2+4; let n=0; sperr.forEach(k=>{ const dx=Math.max(l-k.x,0,k.x-r2), dy=Math.max(o-k.y,0,k.y-u); const d=Math.hypot(dx,dy), rr=k.r||46; if(d<rr) n+=(rr-d)*(rr-d)*(k.w||1); }); return n+Math.hypot(a-hx,b2-hy)*.5; };
    let best=lage[0]; lage.forEach(c=>{ if(stoss(c)<stoss(best)) best=c; });
    let bx=best[0], by=best[1]; const rechts=hx<bx;
    const sx=klemm(rechts?bx-w/2+26:bx+w/2-26, bx-w/2+20, bx+w/2-20), sy=by-6; let dx=hx-sx, dy=hy-sy; const l=Math.max(1,Math.hypot(dx,dy)); dx=dx/l*30; dy=Math.max(10,dy/l*30);
    return `<g class="blase">${R(bx-w/2,by-h-8,w,h,'#fff',O,3,18)}${P(`M${sx-11} ${sy-6}L${sx+dx} ${sy+dy}L${sx+11} ${sy-6}Z`,'#fff')}${Li(`M${sx-11} ${sy-5}L${sx+dx} ${sy+dy}L${sx+11} ${sy-5}`,O,3)}${z.map((l,i)=>T(bx,by-h+26+i*32,l,26)).join('')}</g>`; }
  x=klemm(x,w/2+12,588-w/2); y=Math.max(y,h+20);
  return `<g class="blase">${R(x-w/2,y-h-8,w,h,'#fff',O,3,18)}${P(`M${x-10} ${y-10}L${x} ${y+6}L${x+8} ${y-10}Z`,'#fff')}${Li(`M${x-10} ${y-9}L${x} ${y+6}L${x+8} ${y-9}`,O,3)}${z.map((l,i)=>T(x,y-h+26+i*32,l,26)).join('')}</g>`; }

/* ---------- Weitere Figuren ---------- */
const MAMA = kind({haut:'#f2c79a', haar:'#5a3a1c', shirt:'#6a9a4a', hose:'#3e4d6a', schuh:'#3a2a1a', zopf:true});
function igel(){ let d='M-36 -4'; for(let i=0;i<=10;i++){ const x=-36+i*7.4, y=-4-Math.sin(i/10*Math.PI)*30; d+=`L${x+3.7} ${y-10}L${x+7.4} ${y}`; }
  return P(d+'Z','#6a4a2a',O,2.5)+E(0,-12,34,14,'#8a6440')+P('M-34 -14Q-52 -12 -54 -4L-34 -2Z','#e0b98a',O,2.5)+Ci(-55,-5,3.5,O)+Ci(-40,-12,2.4,O)+E(-12,-1,6,3,'#5a3a1c')+E(14,-1,6,3,'#5a3a1c'); }
function hase(){ return E(0,-22,24,21,'#b9aea2',O,3)+Ci(20,-30,7,'#fff',O,2)+Ci(-16,-44,14,'#b9aea2',O,3)+E(-22,-72,5,17,'#b9aea2',O,2.5)+E(-10,-74,5,17,'#b9aea2',O,2.5)+E(-22,-72,2,11,'#f0b0b8')+E(-10,-74,2,11,'#f0b0b8')+Ci(-20,-46,2.6,O)+Ci(-29,-41,2.4,'#e08a9a'); }
function maulwurf(){ return E(0,-16,24,18,'#34343e',O,3)+E(-22,-18,7,5,'#f0a0a0',O,2)+E(-12,-4,8,5,'#f0b0a0',O,2)+E(12,-4,8,5,'#f0b0a0',O,2)+Ci(-12,-24,1.8,'#fff'); }
function erdhuegel(){ return P('M-44 0Q-30 -34 0 -36Q30 -34 44 0Z','#7a5232',O,3)+Ci(-14,-18,3,'#5a3a1c')+Ci(12,-24,3,'#5a3a1c')+Ci(2,-8,3,'#5a3a1c'); }
function falterBild(f){ return `<g class="fluegel">${E(-10,-6,11,9,f,O,1.5)}${E(10,-6,11,9,f,O,1.5)}${E(-7,7,7,6,f,O,1.5)}${E(7,7,7,6,f,O,1.5)}</g>`+R(-2,-12,4,24,O,null,0,2)+Li('M0 -12l-5 -7M0 -12l5 -7',O,1.5); }
function kaefer(){ return Ci(0,0,11,'#d23b2b',O,2)+Li('M0 -11V11',O,2)+Ci(-5,-3,2.5,O)+Ci(5,4,2.5,O)+Ci(-4,6,2,O)+Ci(5,-5,2,O)+Ci(0,-13,5,O); }
function pilz(c){ return R(-7,-24,14,24,'#f4ecd8',O,2.5)+P('M-24 -20Q-24 -46 0 -46Q24 -46 24 -20Z',c,O,2.5)+Ci(-10,-32,4,'#fff')+Ci(8,-36,3.5,'#fff')+Ci(14,-26,3,'#fff'); }
function busch(w,f,beeren){ let s=Ci(-w*.45,-w*.35,w*.45,f,O,3)+Ci(w*.4,-w*.32,w*.42,f,O,3)+Ci(0,-w*.6,w*.5,f,O,3)+Ci(0,-w*.3,w*.5,f); if(beeren) [[-.4,-.5],[.2,-.8],[.45,-.35],[-.1,-.3],[.05,-.55]].forEach(([a,b])=>{ s+=Ci(a*w,b*w,w*.06,beeren,O,1.5); }); return s; }
function farn(s){ let d=''; for(const a of [-60,-35,-12,12,35,60]){ const r=a*Math.PI/180; d+=`M0 0Q${Math.sin(r)*40*s} ${-60*s} ${Math.sin(r)*90*s} ${-Math.cos(r)*110*s}`; } return Li(d,'#2f6b2a',9*s)+Li(d,'#4f9a3a',5*s); }
function stein(){ return P('M-38 0Q-42 -30 -14 -38Q14 -44 34 -26Q44 -12 38 0Z','#9aa0a6',O,3)+P('M-24 -28Q-6 -36 10 -32','none','#c4c8cc',4); }
function nest(){ return E(0,0,36,14,'#a8783e',O,3)+Li('M-30 -2Q0 8 30 -2M-26 4Q0 12 26 4','#7a5228',2); }
function kueken(){ return Ci(0,0,10,'#f5d33a',O,2)+P('M-4 -2L-14 -4L-4 3Z','#f0a020',O,1)+Ci(-3,-4,1.8,O); }
function nuss(){ return E(0,0,12,10,'#b5793a',O,2.5)+Li('M-6 -4Q0 -8 6 -4',O,1.5); }
function eichel(){ return E(0,4,9,11,'#c8903a',O,2.5)+P('M-11 -2Q-11 -12 0 -12Q11 -12 11 -2Z','#7a5228',O,2.5)+Li('M0 -12V-17',O,2.5); }
function briefkasten(){ return R(-4,0,8,70,'#7a5230',O,2.5)+R(-22,-34,44,36,'#e8b02a',O,3,6)+R(-14,-26,28,6,'#3a2a1a',null,0,3)+P('M-12 -14L0 -6L12 -14','none',O,2); }
function rauch(){ return `<g class="rauch">${Ci(0,0,12,'#e8e8ec',O,2)}${Ci(14,-18,15,'#e8e8ec',O,2)}${Ci(-6,-40,18,'#e8e8ec',O,2)}</g>`; }
const funk=(x,y,id)=>`<g class="funkel f-${id}">${P(`M${x} ${y-14}L${x+4} ${y-4}L${x+14} ${y}L${x+4} ${y+4}L${x} ${y+14}L${x-4} ${y+4}L${x-14} ${y}L${x-4} ${y-4}Z`,'#fff7a0','#e0a800',2)}</g>`;
const boden=(y,f,gf)=>P(`M-80 ${y}Q150 ${y-22} 300 ${y-6}T680 ${y-4}V940H-80Z`,f,O,3)+(gf?gras(y+4,y+150,gf):'');

/* ---------- Mechanik ---------- */
/* Punkt im Bild (600 x 800), unabhängig von der räumlichen Neigung */
let BILD = null;
function bildPunkt(e){ const r=BILD.getBoundingClientRect(), s=Math.max(r.width/600, r.height/800); return {x:(e.clientX-r.left-(r.width-600*s)/2)/s, y:(e.clientY-r.top-(r.height-800*s)/2)/s}; }
function fang(el,e){ e.preventDefault(); e.stopPropagation(); try{ el.setPointerCapture(e.pointerId); }catch(x){} }
function lasche(griff, o){
  let wert=o.von, start=null, bewegt=0;
  const setze=v=>{ wert=v; griff.setAttribute('transform', o.achse==='x'?`translate(${v} 0)`:`translate(0 ${v})`); o.aendern((v-o.von)/(o.bis-o.von)); };
  const lo=Math.min(o.von,o.bis), hi=Math.max(o.von,o.bis);
  griff.addEventListener('pointerdown',e=>{ if(dreht) return; fang(griff,e); start={p:bildPunkt(e), v:wert}; bewegt=0; TON.ziehen(); });
  griff.addEventListener('pointermove',e=>{ if(!start) return; const p=bildPunkt(e); const d=o.achse==='x'?p.x-start.p.x:p.y-start.p.y; bewegt=Math.max(bewegt,Math.abs(d)); setze(klemm(start.v+d,lo,hi)); });
  const los=()=>{ if(!start) return; start=null;
    if(bewegt<6){ const ziel = Math.abs(wert-o.von) < Math.abs(wert-o.bis) ? o.bis : o.von, a=wert, t0=performance.now();
      const schritt=n=>{ const k=klemm((n-t0)/700,0,1), e2=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2; setze(a+(ziel-a)*e2); if(k<1) requestAnimationFrame(schritt); else if(o.fertig) o.fertig((wert-o.von)/(o.bis-o.von)); };
      requestAnimationFrame(schritt); }
    else if(o.fertig) o.fertig((wert-o.von)/(o.bis-o.von)); };
  griff.addEventListener('pointerup',los); griff.addEventListener('pointercancel',los);
  setze(o.von);
}
function drehscheibe(scheibe, cx, cy, aendern){
  let w=0, start=null, bewegt=0;
  const setze=v=>{ w=v; scheibe.setAttribute('transform',`rotate(${v} ${cx} ${cy})`); aendern(Math.abs(v)/180); };
  const winkel=p=>Math.atan2(p.y-cy,p.x-cx)*180/Math.PI;
  scheibe.addEventListener('pointerdown',e=>{ if(dreht) return; fang(scheibe,e); start={a:winkel(bildPunkt(e))}; bewegt=0; TON.ziehen(); });
  scheibe.addEventListener('pointermove',e=>{ if(!start) return; let d=winkel(bildPunkt(e))-start.a; while(d>180) d-=360; while(d<-180) d+=360; start.a+=d; bewegt+=Math.abs(d); setze(klemm(w+d,-180,180)); });
  const los=()=>{ if(!start) return; start=null; if(bewegt<4){ const ziel=Math.abs(w)>90?0:180, a=w, t0=performance.now();
      const schritt=n=>{ const k=klemm((n-t0)/900,0,1); setze(a+(ziel-a)*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(schritt); }; requestAnimationFrame(schritt); } };
  scheibe.addEventListener('pointerup',los); scheibe.addEventListener('pointercancel',los);
  setze(0);
}
function tippe(el, f){ if(!el) return; el.classList.add('tippbar'); el.addEventListener('pointerdown',e=>{ if(dreht) return; e.stopPropagation(); f(e); }); }
/* Ding herumziehen: folgt dem Finger, ziel(x,y) sagt, ob es angekommen ist */
function ziehbar(el, o){
  let start=null, dx=0, dy=0; el.classList.add('tippbar');
  const setze=()=>el.setAttribute('transform',`translate(${dx} ${dy})`);
  el.addEventListener('pointerdown',e=>{ if(dreht || (o.darf && !o.darf())) return; fang(el,e); const p=bildPunkt(e); start={x:p.x-dx, y:p.y-dy}; el.classList.add('gehoben'); TON.ziehen(); });
  el.addEventListener('pointermove',e=>{ if(!start) return; const p=bildPunkt(e); dx=p.x-start.x; dy=p.y-start.y; setze(); });
  const los=()=>{ if(!start) return; start=null; el.classList.remove('gehoben');
    if(o.ziel(o.x+dx, o.y+dy)){ if(o.angekommen) o.angekommen(); }
    else { const a={x:dx,y:dy}, t0=performance.now(); const schritt=n=>{ const k=klemm((n-t0)/400,0,1); dx=a.x*(1-k); dy=a.y*(1-k); setze(); if(k<1) requestAnimationFrame(schritt); }; requestAnimationFrame(schritt); } };
  el.addEventListener('pointerup',los); el.addEventListener('pointercancel',los);
}
function nochmal(el, kl){ if(!el) return; el.classList.remove(kl); void el.getBoundingClientRect(); el.classList.add(kl); }
function klappeAuf(el, tr){ if(!el) return false; const auf=!el.classList.contains('offen'); el.classList.toggle('offen',auf); el.style.transform = auf ? tr : ''; TON.klappe(); return auf; }
function zeigeBlase(svg,x,y,text,dauer,kopf){ const g=svg.querySelector('.oben'); g.querySelectorAll('.blase').forEach(b=>b.remove()); g.insertAdjacentHTML('beforeend',blase(x,y,text,kopf)); const b=g.lastElementChild; setTimeout(()=>{ if(b.parentNode) b.remove(); },dauer||2200); }
function laschenGriff(icon, breite, hoehe){ return `<g class="tippbar">${R(-breite/2,-hoehe/2,breite,hoehe,'#fffaf0',O,3,12)}${R(-breite/2+6,-hoehe/2+6,breite-12,hoehe-12,'none','#e0cfa8',2,8)}${icon}</g>`; }
const pfeilLR = Li('M-34 0H-22M-30 -5L-35 0L-30 5M34 0H22M30 -5L35 0L30 5',O,3);
const sonneIcon = Ci(0,0,11,'#ffd34d',O,2)+Li('M0 -19V-15M0 15V19M-19 0H-15M15 0H19M-13 -13L-11 -11M13 13L11 11M-13 13L-11 11M13 -13L11 -11',O,2.5);
const mondIcon = P('M5 -14A14 14 0 1 0 5 14A10 10 0 1 1 5 -14Z','#fff3b0',O,2);

/* =====================================================================
   STILPROBEN: Waldrand als gebasteltes Papier-Pop-up und als gemaltes Bilderbuch
   (gleiche Klassen wie die flache Fassung, damit alle Klappen und Laschen gehen)
   ===================================================================== */
let SAAT=1; const saat=n=>{ SAAT=n; }; const zr=()=>{ SAAT=(SAAT*16807)%2147483647; return (SAAT-1)/2147483646; };
const f1=n=>Math.round(n*10)/10;
function glatt(p){ const n=p.length; let d=`M${f1(p[0][0])} ${f1(p[0][1])}`;
  for(let i=0;i<n;i++){ const p0=p[(i-1+n)%n],a=p[i],b=p[(i+1)%n],p3=p[(i+2)%n];
    d+=`C${f1(a[0]+(b[0]-p0[0])/6)} ${f1(a[1]+(b[1]-p0[1])/6)} ${f1(b[0]-(p3[0]-a[0])/6)} ${f1(b[1]-(p3[1]-a[1])/6)} ${f1(b[0])} ${f1(b[1])}`; }
  return d+'Z'; }
function klecks(cx,cy,rx,ry,n,j){ const p=[]; for(let i=0;i<n;i++){ const w=i/n*Math.PI*2, r=1+(zr()-.5)*j; p.push([cx+Math.cos(w)*rx*r, cy+Math.sin(w)*ry*r]); } return glatt(p); }
/* gerissene Oberkante (Papier) von x0 bis x1, darunter bis y=940 */
function rissKante(x0,x1,y,welle,fein){ let d=`M${x0} 940L${x0} ${y}`; for(let x=x0;x<=x1;x+=9){ const yy=y+Math.sin(x/97)*welle+Math.sin(x/41+1)*welle*.4+(zr()-.5)*fein; d+=`L${x} ${f1(yy)}`; } return d+`L${x1} 940Z`; }

/* ---------- gemeinsame Muster und Verläufe ---------- */
const STILDEFS = `
 <pattern id="p-punkte" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill="#fff" opacity=".6"/><circle cx="13.5" cy="13.5" r="2.6" fill="#fff" opacity=".6"/></pattern>
 <pattern id="p-streifen" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="14" fill="#fff" opacity=".35"/></pattern>
 <pattern id="p-karo" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="16" fill="#fff" opacity=".28"/><rect width="16" height="8" fill="#fff" opacity=".28"/></pattern>
 <pattern id="p-schuppen" width="24" height="16" patternUnits="userSpaceOnUse"><path d="M0 16Q6 2 12 16Q18 2 24 16" fill="none" stroke="#7a2418" stroke-width="2.2" opacity=".55"/></pattern>
 <pattern id="p-holz" width="12" height="40" patternUnits="userSpaceOnUse"><path d="M3 0V40M9 4Q10 20 8 40" stroke="#5a3418" stroke-width="1.4" opacity=".35" fill="none"/></pattern>
 <pattern id="p-ziegel" width="28" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H28M0 8H28M7 0V8M21 8V16" stroke="#7a2e1e" stroke-width="1.5" opacity=".45" fill="none"/></pattern>
 <linearGradient id="g-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa8e0"/><stop offset=".55" stop-color="#bfe2f5"/><stop offset="1" stop-color="#fdeccb"/></linearGradient>
 <radialGradient id="g-sonnenglanz"><stop offset="0" stop-color="#fff4b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
 <radialGradient id="g-sonne" cx=".4" cy=".38"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#ffd64a"/><stop offset="1" stop-color="#f4a81e"/></radialGradient>
 <radialGradient id="g-mond" cx=".35" cy=".35"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#e8d98a"/></radialGradient>
 <linearGradient id="g-berg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc6d8"/><stop offset="1" stop-color="#b9d9c4"/></linearGradient>
 <linearGradient id="g-huegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4de8e"/><stop offset="1" stop-color="#78b356"/></linearGradient>
 <linearGradient id="g-wiese" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94cc66"/><stop offset="1" stop-color="#4f8f37"/></linearGradient>
 <linearGradient id="g-wiese2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#82c05a"/><stop offset="1" stop-color="#3f7f2c"/></linearGradient>
 <linearGradient id="g-wiese3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fae4a"/><stop offset="1" stop-color="#2f6a22"/></linearGradient>
 <radialGradient id="g-krone" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#a6dc78"/><stop offset=".55" stop-color="#5a9e3e"/><stop offset="1" stop-color="#2f6a2a"/></radialGradient>
 <radialGradient id="g-krone2" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#8cc86a"/><stop offset=".6" stop-color="#3f7f3a"/><stop offset="1" stop-color="#24502a"/></radialGradient>
 <linearGradient id="g-tanne" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#24583a"/><stop offset=".45" stop-color="#3f8050"/><stop offset="1" stop-color="#1f4a30"/></linearGradient>
 <linearGradient id="g-stamm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2e1a"/><stop offset=".45" stop-color="#8a5a34"/><stop offset="1" stop-color="#4a2e1a"/></linearGradient>
 <linearGradient id="g-wand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1d0"/><stop offset="1" stop-color="#e6c896"/></linearGradient>
 <linearGradient id="g-dach" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9604a"/><stop offset="1" stop-color="#9c3426"/></linearGradient>
 <linearGradient id="g-fenster" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f7ff"/><stop offset="1" stop-color="#8cc4e6"/></linearGradient>
 <linearGradient id="g-tuer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4a26"/><stop offset=".5" stop-color="#a8703e"/><stop offset="1" stop-color="#6a3e1e"/></linearGradient>
 <linearGradient id="g-weg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2dcae"/><stop offset="1" stop-color="#cfa96c"/></linearGradient>
 <radialGradient id="g-haut" cx=".4" cy=".35"><stop offset="0" stop-color="#ffe6cc"/><stop offset="1" stop-color="#eab88c"/></radialGradient>
 <linearGradient id="g-rosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fa0"/><stop offset="1" stop-color="#c8445e"/></linearGradient>
 <linearGradient id="g-blau" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#80c8f0"/><stop offset="1" stop-color="#2f7ab8"/></linearGradient>
 <linearGradient id="g-jeans" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a568c"/><stop offset=".5" stop-color="#5a7cbc"/><stop offset="1" stop-color="#34507e"/></linearGradient>
 <linearGradient id="g-oliv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a6a34"/><stop offset=".5" stop-color="#7e9050"/><stop offset="1" stop-color="#4e5c2c"/></linearGradient>
 <linearGradient id="g-gruenjacke" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cc46a"/><stop offset="1" stop-color="#3f7f34"/></linearGradient>
 <linearGradient id="g-haarbraun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a5a2e"/><stop offset="1" stop-color="#5a2c12"/></linearGradient>
 <linearGradient id="g-haarblond" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe08a"/><stop offset="1" stop-color="#d4982a"/></linearGradient>
 <linearGradient id="g-haardunkel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a4028"/><stop offset="1" stop-color="#3a2010"/></linearGradient>
 <linearGradient id="g-gelb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd860"/><stop offset="1" stop-color="#e09a18"/></linearGradient>
 <radialGradient id="g-pilz" cx=".4" cy=".3"><stop offset="0" stop-color="#ff7a68"/><stop offset="1" stop-color="#b8301f"/></radialGradient>
 <radialGradient id="g-pilz2" cx=".4" cy=".3"><stop offset="0" stop-color="#f6b46a"/><stop offset="1" stop-color="#c07028"/></radialGradient>
 <radialGradient id="g-erde" cx=".45" cy=".3"><stop offset="0" stop-color="#9a6a42"/><stop offset="1" stop-color="#5a3a1e"/></radialGradient>
 <radialGradient id="g-schatten"><stop offset="0" stop-color="#2a3a10" stop-opacity=".45"/><stop offset="1" stop-color="#2a3a10" stop-opacity="0"/></radialGradient>
 <radialGradient id="g-wange"><stop offset="0" stop-color="#ff8a8a" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a8a" stop-opacity="0"/></radialGradient>
 <radialGradient id="g-busch" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8fcf64"/><stop offset=".6" stop-color="#438a36"/><stop offset="1" stop-color="#23542a"/></radialGradient>
 <filter id="weich" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="wolkig" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>`;

/* Papier-Körnung als Bild (einmal erzeugt, dann über das ganze Bild gelegt) */
let KORN = '';
function kornBild(stil){ if(KORN) return KORN; const c=document.createElement('canvas'); c.width=c.height=220; const g=c.getContext('2d'), d=g.createImageData(220,220);
  for(let i=0;i<d.data.length;i+=4){ const v = stil==='papier' ? 200+Math.random()*55 : 215+Math.random()*40; d.data[i]=v; d.data[i+1]=v*.98; d.data[i+2]=v*.93; d.data[i+3]=255; }
  g.putImageData(d,0,0);
  if(stil==='papier'){ g.strokeStyle='rgba(120,100,70,.18)'; g.lineWidth=.7; for(let i=0;i<140;i++){ const x=Math.random()*220, y=Math.random()*220, w=Math.random()*6.3; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+Math.cos(w)*6,y+Math.sin(w)*6,x+Math.cos(w+.6)*12,y+Math.sin(w+.6)*12); g.stroke(); } }
  else { for(let i=0;i<60;i++){ const x=Math.random()*220, y=Math.random()*220, r=8+Math.random()*26; const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(150,120,80,.09)'); gr.addColorStop(1,'rgba(150,120,80,0)'); g.fillStyle=gr; g.fillRect(x-r,y-r,r*2,r*2); } }
  KORN=c.toDataURL(); return KORN; }

/* ================= PAPIER-STIL ================= */
const SCH='rgba(70,45,20,.26)';
const pz=(d,f,x)=>`<path d="${d}" fill="${SCH}" transform="translate(2.5 4.5)"/><path d="${d}" fill="${f}"${x||''}/>`;
const pzm=(d,f,muster)=>pz(d,f)+`<path d="${d}" fill="url(#${muster})"/>`;
const pzr=(d,f)=>`<path d="${d}" fill="#fdf8ec" transform="translate(0 -4)"/>`+pz(d,f);
const kreisP=(x,y,r,f,s)=>{ saat(s||Math.round(x*7+y)); return pz(klecks(x,y,r,r,9,.08),f); };
function tanneP(x,y,s,f1_,f2,nr){ saat(nr||Math.round(x)); let o=pz(`M${x-9*s} ${y}V${y-34*s}H${x+9*s}V${y}Z`,'#7a4a26');
  [[0,70,60],[-52,58,50],[-100,44,38]].forEach(([dy,b,h],i)=>{ const yb=y-26*s+dy*s, w=b*s; let d=`M${x} ${yb-h*1.9*s}`; const n=6;
    for(let k=0;k<=n;k++){ const xx=x+w-(2*w*k/n), yy=yb+(k%2?-8*s:0)+(zr()-.5)*4; if(k===0) d+=`L${xx} ${yy}`; else d+=`L${xx} ${yy}`; } d+='Z';
    o+=pz(d, i%2?f2:f1_); });
  return o; }
function laubP(x,y,h,r,f,hell,nr){ saat(nr||Math.round(x*3)); let o=pz(`M${x-13} ${y}Q${x-10} ${y-h*.6} ${x-16} ${y-h}H${x+16}Q${x+10} ${y-h*.6} ${x+13} ${y}Z`,'#8a5630')+`<path d="M${x-13} ${y}Q${x-10} ${y-h*.6} ${x-16} ${y-h}H${x+16}Q${x+10} ${y-h*.6} ${x+13} ${y}Z" fill="url(#p-holz)"/>`;
  o+=pz(klecks(x,y-h-r*.1,r*1.15,r,11,.22),f); o+=`<path d="${klecks(x-r*.25,y-h-r*.35,r*.7,r*.55,9,.25)}" fill="${hell}"/>`; o+=`<path d="${klecks(x+r*.35,y-h+r*.1,r*.45,r*.35,8,.3)}" fill="${hell}" opacity=".7"/>`; return o; }
function buschP(x,y,w,f,hell,beere,nr){ saat(nr||Math.round(x*5)); let o=pz(klecks(x,y-w*.42,w*.62,w*.45,11,.25),f)+`<path d="${klecks(x-w*.15,y-w*.6,w*.35,w*.22,8,.3)}" fill="${hell}"/>`;
  if(beere) for(let i=0;i<6;i++){ const a=zr()*Math.PI*2, rr=zr()*.45; o+=Ci(x+Math.cos(a)*w*rr, y-w*.42+Math.sin(a)*w*rr*.7, w*.045, beere); } return o; }
function blumeP(x,y,f,s){ let o=Li(`M${x} ${y}V${y-30*s}`,'#3f7f2c',4*s); for(let i=0;i<5;i++){ const a=i*72*Math.PI/180; o+=E(x+Math.cos(a)*7*s,y-30*s+Math.sin(a)*7*s,6*s,5*s,f); } return o+Ci(x,y-30*s,4*s,'#ffd23a'); }
function farnP(x,y,s,spiegel){ let o=''; for(const a of [-50,-25,0,22,48]){ const r=a*Math.PI/180*(spiegel?-1:1); const ex=x+Math.sin(r)*110*s, ey=y-Math.cos(r)*120*s;
    let d=`M${x} ${y}Q${x+Math.sin(r)*50*s} ${y-70*s} ${ex} ${ey}`; o+=Li(d,'#2f6a2a',4*s);
    for(let k=1;k<7;k++){ const t=k/7, px=x+(ex-x)*t+Math.sin(r)*10*s*(1-t), py=y+(ey-y)*t; o+=pz(`M${px} ${py}l${-14*s*(1-t*.5)} ${-6*s}l${4*s} ${8*s}Z`,'#4f9a3a')+pz(`M${px} ${py}l${14*s*(1-t*.5)} ${-6*s}l${-4*s} ${8*s}Z`,'#5fae48'); } }
  return o; }
function pilzP(x,y,s,f){ return pz(`M${x-7*s} ${y}Q${x-9*s} ${y-14*s} ${x-6*s} ${y-26*s}H${x+6*s}Q${x+9*s} ${y-14*s} ${x+7*s} ${y}Z`,'#fbf2dc')+pzm(`M${x-26*s} ${y-22*s}Q${x-24*s} ${y-50*s} ${x} ${y-50*s}Q${x+24*s} ${y-50*s} ${x+26*s} ${y-22*s}Q${x} ${y-16*s} ${x-26*s} ${y-22*s}Z`,f,'p-punkte'); }
function stiftP(x,y){ return Ci(x,y,4.2,'#d8a636')+Ci(x-1.2,y-1.2,1.6,'#fff3c0'); }
function kindP(o){
  const arm=(s)=>pz(`M${20*s} -100Q${34*s} -96 ${36*s} -76L${30*s} -56L${22*s} -60L${24*s} -78Z`,o.shirt)+Ci(30*s,-54,7.5,o.haut);
  const kopf=pz(klecks(0,-136,25,26,10,.04),o.haut);
  let haar = o.zopf ? pz('M21 -150Q48 -152 48 -124Q50 -100 36 -92Q38 -118 22 -132Z',o.haar)+pz('M-27 -132Q-30 -168 0 -168Q30 -168 27 -132Q20 -150 4 -152Q-12 -150 -27 -132Z',o.haar)+Ci(22,-148,6,'#ff6f91')+Ci(22,-148,2.5,'#fff')
    : pz('M-27 -134Q-26 -166 0 -166Q26 -166 27 -134Q14 -146 -2 -146Q-16 -146 -27 -134Z',o.haar)+pzm('M-29 -150Q-28 -178 0 -178Q28 -178 29 -150Z',o.muetze,'p-streifen')+pz('M-2 -154H38Q40 -148 34 -146H-2Z',o.muetze);
  return `<g class="koerper">${E(0,2,34,7,'rgba(40,30,10,.22)')}
    ${pz('M-16 -54H-2V-4H-16Z',o.hose)}${pz('M2 -54H16V-4H2Z',o.hose)}${pz('M-24 -8Q-24 -14 -14 -14H-2V0H-24Z',o.schuh)}${pz('M2 -14H14Q24 -14 24 -6V0H2Z',o.schuh)}
    <g class="arm-l">${arm(-1)}</g>
    ${pzm('M-26 -102Q-30 -64 -24 -48H24Q30 -64 26 -102Q12 -112 0 -112Q-12 -112 -26 -102Z',o.shirt,o.muster)}${stiftP(-21,-96)}${stiftP(21,-96)}${stiftP(-9,-50)}${stiftP(9,-50)}
    ${pz('M-6 -118H6V-106H-6Z',o.haut)}${kopf}${haar}
    ${Ci(-9,-136,3.6,'#3b2a1a')}${Ci(9,-136,3.6,'#3b2a1a')}${Ci(-8,-137.5,1.2,'#fff')}${Ci(10,-137.5,1.2,'#fff')}
    ${P('M-8 -124Q0 -116 8 -124Q0 -120 -8 -124Z','#c0392b')}${Ci(-16,-127,5,'#ff9aa0',null,0)}${Ci(16,-127,5,'#ff9aa0',null,0)}
    <g class="arm-r">${arm(1)}</g></g>`;
}
const JENNA_P = kindP({haut:'#f7cba0', haar:'#8a4420', shirt:'#ef6a86', muster:'p-punkte', hose:'#3e64a8', schuh:'#7a3a1e', zopf:true});
const MAX_P = kindP({haut:'#f9d4ae', haar:'#f0bc48', shirt:'#4aa6dc', muster:'p-streifen', hose:'#6a7c3e', schuh:'#3a2a1a', muetze:'#f08a2a'});
const MAMA_P = kindP({haut:'#f2c69a', haar:'#5a2e14', shirt:'#7ab45a', muster:'p-karo', hose:'#38507a', schuh:'#3a2a1a', zopf:true});

function waldrandPapier(){
  let sterne=''; for(let i=0;i<26;i++){ const x=(i*137+31)%570+15, y=(i*89+17)%300+20, r=i%3?4:6; sterne+=P(`M${x} ${y-r}L${x+r*.3} ${y-r*.3}L${x+r} ${y}L${x+r*.3} ${y+r*.3}L${x} ${y+r}L${x-r*.3} ${y+r*.3}L${x-r} ${y}L${x-r*.3} ${y-r*.3}Z`,'#fff6c8'); }
  let strahlen=''; for(let i=0;i<12;i++){ const a=i*30*Math.PI/180; strahlen+=P(`M${130+Math.cos(a-.12)*52} ${120+Math.sin(a-.12)*52}L${130+Math.cos(a)*80} ${120+Math.sin(a)*80}L${130+Math.cos(a+.12)*52} ${120+Math.sin(a+.12)*52}Z`,'#ffc23a'); }
  saat(11); const wolke1=pz(klecks(470,90,62,24,10,.2)+klecks(440,76,30,24,8,.2),'#ffffff');
  saat(17); const berge=pzr(rissKante(-80,680,430,30,5),'#a9cfe0');
  saat(23); const huegel=pzr(rissKante(-80,680,478,26,6),'#9fd27a');
  saat(31); const boden1=pzr(rissKante(-80,680,566,14,6),'#86c05e');
  saat(37); const boden2=pzr(rissKante(-80,680,644,12,6),'#72b04c');
  saat(41); const boden3=pzr(rissKante(-80,680,694,10,6),'#62a040');
  saat(43); const boden4=pzr(rissKante(-80,680,748,10,6),'#4f8f34');
  let gras2=''; saat(5); for(let i=0;i<22;i++){ const x=zr()*600, y=660+zr()*60; gras2+=P(`M${x} ${y}l4 -14l3 14l4 -10l2 10Z`,'#4f8f34'); }
  let gras4=''; for(let i=0;i<20;i++){ const x=zr()*600, y=770+zr()*30; gras4+=P(`M${x} ${y}l5 -18l3 18l5 -13l3 13Z`,'#3f7f2a'); }
  const zaun=[...Array(7)].map((_,i)=>pz(`M${-6+i*22} 636V596L${4+i*22} 586L${14+i*22} 596V636Z`,'#fdf3dc')).join('')+pz('M-10 604H150V612H-10Z','#f1e2c0')+pz('M-10 624H150V631H-10Z','#f1e2c0');
  return [
  `<rect class="himmel" width="0" height="0"/><g class="tg"><rect x="-80" y="-80" width="760" height="1000" fill="#8fd0f0"/>${saat(3)||''}${pz(klecks(150,250,70,26,10,.2),'#ffffff')}
    <g class="sonne">${strahlen}${pz(klecks(130,120,46,46,12,.04),'#ffd84a')}${Ci(118,108,14,'#fff3b0')}</g>${wolke1}${berge}${huegel}</g>
    <rect class="nachthimmel" x="-80" y="-80" width="760" height="560" fill="#1b2452" opacity="0"/>
    <g class="sterne" opacity="0">${sterne}</g><g class="mond" opacity="0">${pz('M420 0A46 46 0 1 0 420 92A26 46 0 0 1 420 0Z','#fff1b0')}</g>`,
  `<g class="tg">${boden1}${tanneP(395,572,.95,'#2f7a46','#3f8f54',1)}${laubP(520,560,110,62,'#3f8f3a','#62ae4a',2)}${tanneP(590,582,1.05,'#286a3e','#358050',3)}${tanneP(462,590,.75,'#3f8f54','#2f7a46',4)}${tanneP(25,578,.8,'#2f7a46','#3f8f54',5)}
    ${pz('M478 428H560V436H478Z','#8a5630')}</g>
    <g class="augen" opacity="0">${E(440,540,5,4,'#ffe86a')+E(456,540,5,4,'#ffe86a')+E(548,500,4,3,'#ffe86a')+E(561,500,4,3,'#ffe86a')}</g>
    <g transform="translate(520 400)"><g class="eule erscheint">${pz(klecks(0,0,26,32,10,.06),'#9a7248')+E(0,8,17,20,'#e6d0a8')+Ci(-10,-12,11,'#fff6c0')+Ci(10,-12,11,'#fff6c0')+Ci(-10,-12,5,'#3b2a1a')+Ci(10,-12,5,'#3b2a1a')+P('M-4 -3L4 -3L0 5Z','#f0a020')+pz('M-24 -24L-16 -40L-11 -26Z','#9a7248')+pz('M24 -24L16 -40L11 -26Z','#9a7248')}</g></g>`,
  `<g class="tg">${boden2}${gras2}${pz('M168 640Q196 700 236 940H372Q262 700 214 640Z','#f2dcae')}${zaun}
    ${pzm('M40 452H240V640H40Z','#fbe7c0','p-karo')}${pz('M40 452H240V462H40Z','#e8cfa0')}
    ${pzm('M22 462L140 352L258 462Z','#e05a44','p-schuppen')}${pz('M184 372H214V420H184Z','#c4523e')}${pz('M180 366H218V376H180Z','#a8402e')}
    <g transform="translate(200 356)"><g class="rauchwolke">${rauch()}</g></g>
    ${pz('M166 540H214V640H166Z','#3a2618')}<g transform="translate(190 640) scale(.52)">${MAMA_P}</g>
    <g class="tuer klappe" style="transform-origin:0% 50%">${pzm('M166 540H214V640H166Z','#b4743e','p-holz')}${Ci(204,594,4,'#ffd23a')}${P('M190 556C184 548 174 556 190 568C206 556 196 548 190 556Z','#7a3e1e')}</g>
    ${pz('M58 482H140V552H58Z','#fdf6e6')}${pz('M64 488H134V546H64Z','#bfe6fa')}<g class="teddy">${Ci(99,530,11,'#c08040')+Ci(91,520,4.5,'#c08040')+Ci(107,520,4.5,'#c08040')+Ci(96,528,1.6,'#3b2a1a')+Ci(102,528,1.6,'#3b2a1a')}</g>
    <g class="vorhangL klappe" style="transform-origin:0% 50%">${pzm('M64 488H99V546H64Z','#ff7a95','p-punkte')}</g>
    <g class="vorhangR klappe" style="transform-origin:100% 50%">${pzm('M99 488H134V546H99Z','#ff7a95','p-punkte')}</g>
    ${pz('M96 488H102V546H96Z','#fdf6e6')}${pz('M64 514H134V519H64Z','#fdf6e6')}
    ${pz('M56 552H142V566H56Z','#a8703e')}${blumeP(70,552,'#ff5a6a',.5)}${blumeP(90,552,'#ffd23a',.5)}${blumeP(110,552,'#a070e0',.5)}${blumeP(128,552,'#ff5a6a',.5)}
    <g class="brief">${pz('M264 575H272V645H264Z','#8a5630')}${pz('M246 541Q246 532 256 532H280Q290 532 290 541V577H246Z','#ffc83a')}${pz('M254 552H282V558H254Z','#3a2a1a')}
      <g transform="translate(268 545)"><g class="briefchen erscheint">${pz('M-16 -12H16V10H-16Z','#fff')}${Li('M-16 -12L0 0L16 -12','#c0a070',1.5)}</g></g></g></g>
    <g class="fensterlicht" opacity="0" pointer-events="none">${E(99,517,95,75,'url(#glanz)')}${R(64,488,70,58,'#ffe27a')}${R(96,488,6,58,'#fdf6e6')}${R(64,514,70,5,'#fdf6e6')}</g>
    ${funk(190,600,'tuer')}${funk(99,505,'fenster')}${funk(268,522,'brief')}${funk(200,360,'rauch')}`,
  `<g class="tg">${boden3}${pz('M250 940Q262 800 246 698Q280 688 310 696Q330 800 370 940Z','#f2dcae')}
    <g class="hasenbusch">${buschP(70,712,120,'#3f8f3a','#5fae48','#e04050',7)}</g><g transform="translate(150 706)"><g class="hase erscheint">${pz(klecks(0,-22,24,21,9,.06),'#c8beb2')+pz('M-27 -66Q-30 -90 -20 -88Q-14 -80 -16 -56Z','#c8beb2')+pz('M-14 -68Q-12 -94 -4 -88Q2 -78 -6 -56Z','#c8beb2')+pz(klecks(-16,-44,14,13,8,.05),'#c8beb2')+Ci(20,-30,7,'#fff')+Ci(-20,-46,2.6,'#3b2a1a')+Ci(-29,-41,2.4,'#ff8aa0')}</g></g>
    <g class="jenna" transform="translate(335 702) scale(1.15)">${JENNA_P}</g><g class="max" transform="translate(428 710) scale(.92)">${MAX_P}</g></g>${funk(70,616,'hase')}`,
  `<g class="tg">${boden4}${gras4}${farnP(-6,770,1.15,false)}${farnP(606,772,1.15,true)}
    ${blumeP(40,790,'#ff5a6a',1)}${blumeP(560,792,'#ffd23a',1)}${blumeP(240,796,'#a070e0',.9)}
    <g class="pilze">${pilzP(480,750,1.2,'#e8483a')}${pilzP(514,756,.9,'#f0903a')}</g>
    <g transform="translate(150 742)"><g class="maulwurf erscheint">${pz(klecks(0,-16,24,18,9,.06),'#3a3a48')+pz('M-30 -20Q-22 -26 -16 -18Q-22 -12 -30 -16Z','#ff9aa8')+E(-12,-4,8,5,'#ffb0a0')+E(12,-4,8,5,'#ffb0a0')+Ci(-12,-24,2,'#fff')}</g></g>
    <g class="huegelchen">${pz(`M${150-52} 750Q${150-34} 712 150 710Q${150+34} 712 ${150+52} 750Z`,'#8a5a32')+Ci(136,734,4,'#6a4022')+Ci(160,726,4,'#6a4022')+Ci(150,742,4,'#6a4022')}</g></g>
    ${funk(150,700,'maulwurf')}${funk(495,690,'pilze')}`];
}

/* ================= GEMALTER STIL ================= */
const TU='#4a3424';
const gm=(d,f,k)=>`<path d="${d}" fill="${f}" stroke="${TU}" stroke-width="${k||2}" stroke-opacity=".75" stroke-linejoin="round"/>`;
const gl=(d,f,o)=>`<path d="${d}" fill="${f}" opacity="${o||.6}"/>`;
function kroneG(x,y,r,nr,dunkel){ saat(nr); const g=dunkel?'url(#g-krone2)':'url(#g-krone)'; let o='';
  o+=`<path d="${klecks(x,y+r*.15,r*1.2,r*.95,12,.3)}" fill="${dunkel?'#1f4a26':'#2f6a2a'}"/>`;
  for(let i=0;i<7;i++){ const a=zr()*Math.PI*2, rr=zr()*r*.55; o+=gm(klecks(x+Math.cos(a)*rr, y+Math.sin(a)*rr*.75-r*.1, r*(.45+zr()*.2), r*(.38+zr()*.15), 9, .3), g, 1.4); }
  for(let i=0;i<5;i++){ const a=-2.3+zr()*1.4, rr=r*(.35+zr()*.35); o+=gl(klecks(x+Math.cos(a)*rr, y+Math.sin(a)*rr*.7-r*.15, r*.18, r*.12, 7, .4), dunkel?'#9ad07a':'#c8ee96', .55); }
  for(let i=0;i<14;i++){ const a=zr()*Math.PI*2, rr=zr()*r*.9; o+=E(x+Math.cos(a)*rr, y+Math.sin(a)*rr*.7, 4, 2.6, dunkel?'#2a5a2a':'#3f7f30'); }
  return o; }
function laubG(x,y,h,r,nr,dunkel){ return gm(`M${x-14} ${y}Q${x-9} ${y-h*.5} ${x-12} ${y-h}H${x+12}Q${x+9} ${y-h*.5} ${x+14} ${y}Z`,'url(#g-stamm)',1.6)+Li(`M${x-4} ${y-10}Q${x-1} ${y-h*.5} ${x-5} ${y-h+20}M${x+5} ${y-30}Q${x+7} ${y-h*.4} ${x+4} ${y-h*.7}`,'#3a2412',1.6)+`<g opacity=".85">${E(x,y,30,6,'url(#g-schatten)')}</g>`+kroneG(x,y-h,r,nr,dunkel); }
function tanneG(x,y,s,nr){ saat(nr); let o=gm(`M${x-8*s} ${y}V${y-30*s}H${x+8*s}V${y}Z`,'url(#g-stamm)',1.4);
  [[0,66,66],[-48,54,56],[-92,42,46],[-128,28,38]].forEach(([dy,b,h])=>{ const yb=y-22*s+dy*s, w=b*s; let d=`M${x} ${yb-h*s}`; for(let k=0;k<=8;k++){ const t=k/8, xx=x+w-2*w*t, yy=yb+(k%2?-5*s:2*s)+(zr()-.5)*3; d+=`L${f1(xx)} ${f1(yy)}`; } d+='Z';
    o+=gm(d,'url(#g-tanne)',1.4)+Li(`M${x} ${yb-h*s+6}L${x-w*.55} ${yb-4}M${x+2} ${yb-h*s+10}L${x+w*.4} ${yb-6}`,'#6fae74',1.4); });
  return o; }
function buschG(x,y,w,nr,beere){ saat(nr); let o=E(x,y,w*.7,w*.08,'url(#g-schatten)')+`<path d="${klecks(x,y-w*.4,w*.66,w*.46,12,.28)}" fill="#23542a"/>`;
  for(let i=0;i<6;i++){ const a=zr()*Math.PI*2, rr=zr()*w*.35; o+=gm(klecks(x+Math.cos(a)*rr, y-w*.42+Math.sin(a)*rr*.6, w*.3, w*.24, 9, .3),'url(#g-busch)',1.3); }
  for(let i=0;i<4;i++) o+=gl(klecks(x-w*.2+zr()*w*.3, y-w*.62+zr()*w*.15, w*.1, w*.06, 7,.4),'#c8ee96',.6);
  if(beere) for(let i=0;i<7;i++){ const a=zr()*Math.PI*2, rr=zr()*w*.4; const bx=x+Math.cos(a)*rr, by=y-w*.42+Math.sin(a)*rr*.6; o+=Ci(bx,by,w*.04,beere,TU,1)+Ci(bx-1.5,by-1.5,w*.014,'#fff'); }
  return o; }
function grasG(y0,y1,n,nr,f1_,f2){ saat(nr); let o=''; for(let i=0;i<n;i++){ const x=zr()*620-10, y=y0+zr()*(y1-y0), h=10+zr()*12; o+=P(`M${x-4} ${y}Q${x-6} ${y-h*.6} ${x-9} ${y-h}Q${x-2} ${y-h*.5} ${x} ${y-3}Q${x+1} ${y-h*1.1} ${x+3} ${y-h*1.3}Q${x+4} ${y-h*.6} ${x+3} ${y-2}Q${x+7} ${y-h*.7} ${x+11} ${y-h*.9}Q${x+6} ${y-h*.3} ${x+5} ${y}Z`, i%3?f1_:f2); } return o; }
function blumeG(x,y,f,s,art){ let o=P(`M${x} ${y}Q${x+3*s} ${y-18*s} ${x} ${y-34*s}`,'none')+Li(`M${x} ${y}Q${x+3*s} ${y-18*s} ${x} ${y-34*s}`,'#3f7f2c',2.6*s)+E(x+6*s,y-14*s,7*s,3*s,'#5a9e3e');
  if(art==='glocke') return o+gm(`M${x-8*s} ${y-30*s}Q${x-8*s} ${y-46*s} ${x} ${y-46*s}Q${x+8*s} ${y-46*s} ${x+8*s} ${y-30*s}L${x+5*s} ${y-33*s}L${x} ${y-29*s}L${x-5*s} ${y-33*s}Z`,f,1);
  for(let i=0;i<6;i++){ const a=i*60*Math.PI/180; o+=`<ellipse cx="${x+Math.cos(a)*7*s}" cy="${y-34*s+Math.sin(a)*7*s}" rx="${6*s}" ry="${3.6*s}" transform="rotate(${i*60} ${x+Math.cos(a)*7*s} ${y-34*s+Math.sin(a)*7*s})" fill="${f}" stroke="${TU}" stroke-width=".8" stroke-opacity=".5"/>`; }
  return o+Ci(x,y-34*s,3.8*s,'#ffcf3a',TU,.8); }
function farnG(x,y,s,sp){ let o=''; for(const a of [-55,-30,-8,16,40,62]){ const r=a*Math.PI/180*(sp?-1:1), ex=x+Math.sin(r)*120*s, ey=y-Math.cos(r)*125*s, mx=x+Math.sin(r)*55*s, my=y-80*s;
    o+=Li(`M${x} ${y}Q${mx} ${my} ${ex} ${ey}`,'#2a5a22',3*s);
    for(let k=1;k<10;k++){ const t=k/10, px=(1-t)*(1-t)*x+2*(1-t)*t*mx+t*t*ex, py=(1-t)*(1-t)*y+2*(1-t)*t*my+t*t*ey, l=16*s*(1-t*.7);
      o+=`<ellipse cx="${px-l*.5}" cy="${py-3}" rx="${l*.6}" ry="${3.2*s}" transform="rotate(${-25+a*.3} ${px} ${py})" fill="${k%2?'#4f9a3a':'#5fae48'}"/><ellipse cx="${px+l*.5}" cy="${py-3}" rx="${l*.6}" ry="${3.2*s}" transform="rotate(${25+a*.3} ${px} ${py})" fill="${k%2?'#5fae48':'#4f9a3a'}"/>`; } }
  return o; }
function pilzG(x,y,s,g){ return E(x,y+2,22*s,4*s,'url(#g-schatten)')+gm(`M${x-7*s} ${y}Q${x-10*s} ${y-14*s} ${x-6*s} ${y-26*s}H${x+6*s}Q${x+10*s} ${y-14*s} ${x+7*s} ${y}Z`,'#fbf1dc',1.3)+Li(`M${x+3*s} ${y-4*s}Q${x+5*s} ${y-14*s} ${x+3*s} ${y-22*s}`,'#d8c8a8',2*s)
  +gm(`M${x-27*s} ${y-22*s}Q${x-26*s} ${y-52*s} ${x} ${y-52*s}Q${x+26*s} ${y-52*s} ${x+27*s} ${y-22*s}Q${x} ${y-15*s} ${x-27*s} ${y-22*s}Z`,`url(#${g})`,1.5)
  +E(x-10*s,y-38*s,5*s,3.5*s,'#fff',TU,.6)+E(x+8*s,y-42*s,4*s,3*s,'#fff',TU,.6)+E(x+16*s,y-30*s,3*s,2.4*s,'#fff',TU,.6)+E(x-18*s,y-28*s,2.6*s,2*s,'#fff',TU,.6)+gl(`M${x-16*s} ${y-40*s}Q${x-10*s} ${y-48*s} ${x} ${y-49*s}`,'none'); }
function kindG(o){
  const arm=(s)=>gm(`M${21*s} -100Q${35*s} -96 ${37*s} -76Q${37*s} -64 ${32*s} -56L${23*s} -59Q${27*s} -68 ${25*s} -80Z`,`url(#${o.shirt})`,1.6)+gm(klecks(31*s,-53,7.5,7,8,.05),'url(#g-haut)',1.4);
  const haar = o.zopf
    ? gm('M20 -150Q50 -152 49 -122Q50 -98 35 -90Q40 -112 28 -124Q22 -132 20 -136Z',`url(#${o.haar})`,1.6)+Li('M30 -140Q42 -128 38 -104M26 -144Q36 -132 32 -112',o.strähne,1.4)+gm('M-27 -132Q-31 -170 0 -169Q31 -170 27 -132Q22 -150 6 -153Q-14 -152 -27 -132Z',`url(#${o.haar})`,1.6)+Li('M-18 -150Q-6 -160 10 -158M-22 -142Q-12 -152 2 -152',o.strähne,1.4)+gm('M16 -154Q22 -160 28 -154Q28 -146 22 -144Q16 -146 16 -154Z','#ff6f91',1.2)
    : gm('M-27 -134Q-27 -167 0 -167Q27 -167 27 -134Q16 -147 0 -147Q-16 -147 -27 -134Z',`url(#${o.haar})`,1.6)+Li('M-20 -140Q-14 -150 -4 -150M6 -150Q16 -148 20 -140',o.strähne,1.4)+gm('M-29 -150Q-29 -180 0 -180Q29 -180 29 -150Q0 -156 -29 -150Z','url(#g-gelb)',1.6)+gm('M-4 -154Q18 -158 40 -150Q38 -144 30 -144Q14 -148 -4 -148Z','#e88a1e',1.4)+Ci(0,-180,4,'#e88a1e',TU,1);
  return `<g class="koerper">${E(0,1,38,8,'url(#g-schatten)')}
    ${gm('M-16 -56H-2L-3 -6H-15Z',`url(#${o.hose})`,1.5)}${gm('M2 -56H16L15 -6H3Z',`url(#${o.hose})`,1.5)}
    ${gm('M-26 -2Q-27 -12 -16 -13H-2Q0 -6 -2 0H-24Z',o.schuh,1.4)}${gm('M2 -13H16Q27 -12 26 -2L24 0H2Q0 -6 2 -13Z',o.schuh,1.4)}${Li('M-24 -1H-2M2 -1H24','#fff',1.6)}
    <g class="arm-l">${arm(-1)}</g>
    ${gm('M-26 -102Q-30 -64 -24 -48H24Q30 -64 26 -102Q12 -113 0 -113Q-12 -113 -26 -102Z',`url(#${o.shirt})`,1.8)}
    ${gl('M-20 -98Q-24 -70 -20 -54','none')}${Li('M-14 -60H14',o.saum,2)}${o.zopf?gm('M-10 -111Q0 -102 10 -111Q6 -104 0 -103Q-6 -104 -10 -111Z','#fff',1):gm('M-12 -111L0 -100L12 -111','#fff',1)}
    ${o.zopf?Ci(0,-80,5,'#fff',TU,1)+Ci(0,-80,2,'#ffd23a'):gm('M6 -88H18V-76H6Z','rgba(255,255,255,.35)',1)}
    ${gm('M-6 -119H6V-106H-6Z','url(#g-haut)',1.2)}
    ${gm(klecks(-25,-134,5,7,7,.05),'url(#g-haut)',1.2)}${gm(klecks(25,-134,5,7,7,.05),'url(#g-haut)',1.2)}
    ${gm('M-25 -136Q-25 -162 0 -162Q25 -162 25 -136Q25 -112 0 -110Q-25 -112 -25 -136Z','url(#g-haut)',1.8)}${haar}
    ${Li('M-15 -146Q-9 -149 -4 -146M4 -146Q9 -149 15 -146',TU,1.8)}
    ${E(-9,-136,4,4.8,'#fff',TU,1)}${E(9,-136,4,4.8,'#fff',TU,1)}${Ci(-8.5,-135.5,2.8,o.augen)}${Ci(9.5,-135.5,2.8,o.augen)}${Ci(-8.5,-135.5,1.4,'#1a1008')}${Ci(9.5,-135.5,1.4,'#1a1008')}${Ci(-7.6,-137,1,'#fff')}${Ci(10.4,-137,1,'#fff')}
    ${Li('M-1 -131Q1 -128 -1 -126',TU,1.4)}${gm('M-7 -122Q0 -115 7 -122Q0 -119 -7 -122Z','#c8445e',1)}
    ${Ci(-15,-126,7,'url(#g-wange)')}${Ci(15,-126,7,'url(#g-wange)')}
    <g class="arm-r">${arm(1)}</g></g>`;
}
const JENNA_G = kindG({shirt:'g-rosa', hose:'g-jeans', schuh:'#8a3e22', haar:'g-haarbraun', strähne:'#c27a44', zopf:true, saum:'#ff9fb0', augen:'#5a8a3a'});
const MAX_G = kindG({shirt:'g-blau', hose:'g-oliv', schuh:'#3a2a1a', haar:'g-haarblond', strähne:'#fff0b0', saum:'#a8dcf8', augen:'#3a6a9a'});
const MAMA_G = kindG({shirt:'g-gruenjacke', hose:'g-jeans', schuh:'#3a2a1a', haar:'g-haardunkel', strähne:'#8a5a38', zopf:true, saum:'#a8dc8a', augen:'#6a4a2a'});

function waldrandGemalt(){
  let sterne=''; for(let i=0;i<30;i++){ const x=(i*137+31)%570+15, y=(i*89+17)%300+20; sterne+=Ci(x,y,i%4?1.6:2.6,'#fff')+(i%4?'':Ci(x,y,6,'#fff6c0').split('fill').join('opacity=".25" fill')); }
  saat(71); const huegelfern=`<path d="${rissKante(-80,680,420,34,2)}" fill="url(#g-berg)"/>`;
  let fernbaeume=''; saat(73); for(let i=0;i<26;i++){ const x=-20+i*25+zr()*10, y=444+Math.sin(x/97)*20+zr()*6; fernbaeume+=E(x,y,10+zr()*5,16+zr()*6,'#7fae8c'); }
  saat(77); const huegel=gm(rissKante(-80,680,470,24,1),'url(#g-huegel)',2);
  saat(79); const w1=gm(rissKante(-80,680,566,12,1),'url(#g-wiese)',2), w2=gm(rissKante(-80,680,642,10,1),'url(#g-wiese2)',2), w3=gm(rissKante(-80,680,694,9,1),'url(#g-wiese2)',2), w4=gm(rissKante(-80,680,748,9,1),'url(#g-wiese3)',2);
  const wolke=(x,y,s)=>`<g filter="url(#wolkig)" opacity=".95">${E(x,y,70*s,26*s,'#fff')}${E(x-30*s,y-12*s,34*s,26*s,'#fff')}${E(x+22*s,y-18*s,40*s,30*s,'#fff')}</g>${E(x,y+12*s,60*s,10*s,'#dbe8f2')}`;
  const ziegel=[0,1,2,3,4].map(i=>{ const y=452-i*19, h=(y-350)*122/114-8; return Li(`M${f1(140-h)} ${y}H${f1(140+h)}`,'#8a2e20',1.5); }).join('');
  const fachwerk=Li('M40 520H240M40 500H166M214 500H240M150 452V540M60 452L100 500M100 452L60 500',  '#7a4a26',6);
  const zaun=[...Array(7)].map((_,i)=>gm(`M${-6+i*22} 636V598L${4+i*22} 588L${14+i*22} 598V636Z`,'#fff8ec',1.3)).join('')+gm('M-10 604H150V611H-10Z','#efe0c0',1.2)+gm('M-10 623H150V630H-10Z','#efe0c0',1.2);
  return [
  `<rect class="himmel" width="0" height="0"/><g class="tg"><rect x="-80" y="-80" width="760" height="1000" fill="url(#g-himmel)"/>
    <g class="sonne">${Ci(130,120,120,'url(#g-sonnenglanz)')}${Ci(130,120,46,'url(#g-sonne)')}</g>${wolke(450,110,1)}${wolke(260,200,.7)}
    ${huegelfern}${fernbaeume}${huegel}</g>
    <rect class="nachthimmel" x="-80" y="-80" width="760" height="580" fill="#141c48" opacity="0"/>
    <g class="sterne" opacity="0">${sterne}</g><g class="mond" opacity="0">${Ci(400,46,70,'url(#g-sonnenglanz)')}${P('M420 0A46 46 0 1 0 420 92A26 46 0 0 1 420 0Z','url(#g-mond)')}${Ci(392,40,5,'#e0cf80')}${Ci(400,64,3.5,'#e0cf80')}</g>`,
  `<g class="tg">${w1}${grasG(570,600,30,81,'#5a9a3e','#76b452')}${tanneG(395,572,.95,1)}${laubG(522,560,110,62,2,true)}${tanneG(590,582,1.05,3)}${tanneG(462,592,.75,4)}${tanneG(25,578,.8,5)}
    ${gm('M476 428Q520 424 562 430V437Q520 432 476 436Z','url(#g-stamm)',1.2)}</g>
    <g class="augen" opacity="0">${E(440,540,5,4,'#ffe86a')+E(456,540,5,4,'#ffe86a')+E(548,500,4,3,'#ffe86a')+E(561,500,4,3,'#ffe86a')}</g>
    <g transform="translate(520 400)"><g class="eule erscheint">${gm(klecks(0,0,26,32,10,.05),'#9a7248',1.6)+E(0,8,17,20,'#ead6b0')+Li('M-8 4l4 3l4 -3M0 12l4 3l4 -3M-6 20l4 3l4 -3','#b0905e',1.4)+Ci(-10,-12,11,'#fff6c0',TU,1.2)+Ci(10,-12,11,'#fff6c0',TU,1.2)+Ci(-10,-12,5,'#2a1a0a')+Ci(10,-12,5,'#2a1a0a')+Ci(-8,-14,1.6,'#fff')+Ci(12,-14,1.6,'#fff')+P('M-4 -3L4 -3L0 6Z','#f0a020')+gm('M-24 -24L-16 -42L-10 -26Z','#9a7248',1.2)+gm('M24 -24L16 -42L10 -26Z','#9a7248',1.2)}</g></g>`,
  `<g class="tg">${w2}${grasG(650,690,26,83,'#4f8f35','#6aa84a')}${gm('M168 640Q196 700 236 940H372Q262 700 214 640Z','url(#g-weg)',1.6)}${[0,1,2,3].map(i=>E(215+i*14,680+i*40,6+i,3+i*.6,'#c8a268')).join('')}${zaun}
    ${E(140,642,120,12,'url(#g-schatten)')}${gm('M40 452H240V640H40Z','url(#g-wand)',2)}${fachwerk}
    ${gm('M18 464L140 350L262 464Z','url(#g-dach)',2)}${ziegel}${gm('M18 464L140 350L262 464L254 470L140 364L26 470Z','#8a2e20',1)}
    ${gm('M184 370H214V420H184Z','#b44a36',1.6)}${Li('M184 382H214M184 394H214M184 406H214M199 370V382M192 382V394M206 394V406',  '#7a2a1a',1.2)}${gm('M180 364H218V374H180Z','#8a3424',1.4)}
    <g transform="translate(200 356)"><g class="rauchwolke">${rauch()}</g></g>
    ${gm('M166 540H214V640H166Z','#2a1a0e',1.6)}<g transform="translate(190 640) scale(.52)">${MAMA_G}</g>
    <g class="tuer klappe" style="transform-origin:0% 50%">${gm('M166 540H214V640H166Z','url(#g-tuer)',1.8)}${Li('M178 544V636M190 544V636M202 544V636','#5a3418',1.2)}${gm('M174 552H206V576H174Z','#a6dcf2',1.2)}${Li('M190 552V576M174 564H206','#5a3418',1.4)}${Ci(205,596,3.6,'#ffd23a',TU,1)}</g>
    ${gm('M222 548Q228 540 234 548V566H222Z','#ffe9a0',1.2)}
    ${gm('M56 482H142V554H56Z','#fff8ea',1.6)}${gm('M62 488H136V548H62Z','url(#g-fenster)',1.2)}${gl('M66 492L86 492L66 520Z','#fff',.55)}
    <g class="teddy">${Ci(99,532,11,'#c08040',TU,1)+Ci(91,522,4.5,'#c08040',TU,1)+Ci(107,522,4.5,'#c08040',TU,1)+Ci(96,530,1.6,TU)+Ci(102,530,1.6,TU)+E(99,535,4,3,'#e8c090')}</g>
    <g class="vorhangL klappe" style="transform-origin:0% 50%">${gm('M62 488H99Q96 520 99 548H62Z','url(#g-rosa)',1.2)}${Li('M70 490Q68 520 70 546M82 490Q80 520 82 546M92 490Q91 520 92 546','#c8445e',1.2)}</g>
    <g class="vorhangR klappe" style="transform-origin:100% 50%">${gm('M99 488H136V548H99Q102 520 99 488Z','url(#g-rosa)',1.2)}${Li('M108 490Q107 520 108 546M118 490Q116 520 118 546M128 490Q126 520 128 546','#c8445e',1.2)}</g>
    ${Li('M99 488V548M62 518H136','#fff8ea',4)}
    ${gm('M52 554H146V568H52Z','url(#g-tuer)',1.4)}${blumeG(66,556,'#ff5a6a',.55)}${blumeG(84,556,'#ffd23a',.55)}${blumeG(102,556,'#b07ae8',.55)}${blumeG(120,556,'#ff5a6a',.55)}${blumeG(136,556,'#ffd23a',.55)}
    <g class="brief">${gm('M264 575H272V645H264Z','url(#g-stamm)',1.2)}${gm('M246 543Q246 532 258 532H278Q290 532 290 543V577H246Z','url(#g-gelb)',1.6)}${gm('M254 552H282V558H254Z','#3a2a1a',1)}${gm('M290 540H296V556H290Z','#d43a2a',1)}
      <g transform="translate(268 545)"><g class="briefchen erscheint">${gm('M-16 -12H16V10H-16Z','#fff',1.2)}${Li('M-16 -12L0 0L16 -12','#b8a070',1.4)}${Ci(10,-6,3,'#d43a2a')}</g></g></g></g>
    <g class="fensterlicht" opacity="0" pointer-events="none">${E(99,517,100,80,'url(#glanz)')}${R(62,488,74,60,'#ffe27a')}${Li('M99 488V548M62 518H136','#fff8ea',4)}</g>
    ${funk(190,600,'tuer')}${funk(99,505,'fenster')}${funk(268,522,'brief')}${funk(200,360,'rauch')}`,
  `<g class="tg">${w3}${grasG(700,740,24,85,'#3f8a2c','#5aa040')}${gm('M250 940Q262 800 246 698Q280 688 310 696Q330 800 370 940Z','url(#g-weg)',1.4)}
    <g class="hasenbusch">${buschG(70,712,124,7,'#d8304a')}</g>
    <g transform="translate(150 706)"><g class="hase erscheint">${gm(klecks(0,-22,24,21,9,.05),'#c8beb2',1.5)+gm('M-27 -66Q-31 -92 -20 -90Q-13 -80 -16 -56Z','#c8beb2',1.4)+gm('M-14 -68Q-12 -96 -3 -90Q3 -78 -6 -56Z','#c8beb2',1.4)+P('M-24 -64Q-25 -84 -20 -84Q-17 -76 -18 -62Z','#f2b8c0')+gm(klecks(-16,-44,14,13,8,.04),'#c8beb2',1.4)+Ci(20,-30,7,'#fff',TU,1)+Ci(-20,-46,2.8,'#2a1a0a')+Ci(-19,-47,1,'#fff')+Ci(-29,-41,2.4,'#ff8aa0')}</g></g>
    <g class="jenna" transform="translate(335 702) scale(1.15)">${JENNA_G}</g><g class="max" transform="translate(428 710) scale(.92)">${MAX_G}</g></g>${funk(70,616,'hase')}`,
  `<g class="tg">${w4}${grasG(752,800,34,87,'#2f6a22','#4f8a35')}${farnG(-8,772,1.15,false)}${farnG(608,774,1.15,true)}
    ${blumeG(40,792,'#ff5a6a',1)}${blumeG(64,796,'#fff',.8)}${blumeG(560,794,'#ffd23a',1)}${blumeG(238,798,'#8aa8ff',.9,'glocke')}${blumeG(262,796,'#8aa8ff',.8,'glocke')}
    <g class="pilze">${pilzG(480,750,1.2,'g-pilz')}${pilzG(514,756,.9,'g-pilz2')}</g>
    <g transform="translate(150 742)"><g class="maulwurf erscheint">${gm(klecks(0,-16,24,18,9,.05),'#3a3a48',1.4)+gm('M-30 -20Q-22 -27 -16 -18Q-22 -11 -30 -16Z','#ff9aa8',1)+gm('M-20 -6Q-12 -12 -4 -6Q-12 0 -20 -6Z','#ffb0a0',1)+gm('M4 -6Q12 -12 20 -6Q12 0 4 -6Z','#ffb0a0',1)+Ci(-12,-24,2,'#fff')}</g></g>
    <g class="huegelchen">${gm('M98 750Q116 710 150 708Q184 710 202 750Z','url(#g-erde)',1.6)+[[132,734],[160,726],[150,742],[176,740],[122,746]].map(([x,y])=>E(x,y,4,3,'#4a2e16')).join('')}</g></g>
    ${funk(150,700,'maulwurf')}${funk(495,690,'pilze')}`];
}

/* =====================================================================
   KLAPPBUCH IN 3D: feste Ansicht, nichts bewegt sich von selbst.
   Nur beim Antippen ändert sich etwas (Tür auf, Tier erscheint, Licht an).
   Freie Teile (CC0) von Poly Haven stehen in window.KB_ASSETS.
   three.js r128 wird aus dem Netz geladen.
   ===================================================================== */
const DREI = {};
const DREI_SKRIPTE = [
  `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`,
  `https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js`,
  `https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/RGBELoader.js`];
let DREI_BEREIT = null, DR = null;
/* Zeichentrick-Look (CONFIG.stil = trick): wenige Lichtstufen, dunkle Umrisse, kräftige Farben */
const TRICK = typeof C !== 'undefined' && C.stil === `trick`;
if(TRICK) DREI_SKRIPTE.push(`https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/effects/OutlineEffect.js`);
const SCHNAPP = {};

function skriptLaden(url){ return new Promise((ja,nein)=>{ const s=document.createElement('script'); s.src=url; s.onload=ja; s.onerror=()=>nein(new Error('Laden fehlgeschlagen: '+url)); document.head.appendChild(s); }); }

function dreiStart(){
  if(DREI_BEREIT) return DREI_BEREIT;
  DREI_BEREIT = (async()=>{
    for(const u of DREI_SKRIPTE) await skriptLaden(u);
    const A = window.KB_ASSETS; if(!A) throw new Error('Bild-Teile fehlen');
    const T = THREE;
    const renderer = new T.WebGLRenderer({antialias:true, preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = false;
    const tl = new T.TextureLoader();
    const warten = [];
    const bildTex = (url, farbe, wdh) => { const t = tl.load(url, ()=>dreiZeichnen()); t.wrapS = t.wrapT = T.RepeatWrapping; if(wdh) t.repeat.set(wdh[0], wdh[1]); if(farbe) t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
    const stoff = (k, wdh, extra) => { const q = A.tex[k]; const m = new T.MeshStandardMaterial(Object.assign({ map: bildTex(q.map, true, wdh), normalMap: q.normal ? bildTex(q.normal, false, wdh) : null, roughnessMap: (q.rough||q.arm) ? bildTex(q.rough||q.arm, false, wdh) : null, roughness: 1, metalness: 0 }, extra||{})); return m; };
    const gl = new T.GLTFLoader();
    const modelle = {};
    for(const n of Object.keys(A.modelle)) warten.push(new Promise((ja,nein)=>gl.parse(JSON.stringify(A.modelle[n]), '', g=>{ g.scene.updateMatrixWorld(true); modelle[n] = g.scene.children.map(c => { const v = new T.Group(), k = c.clone(true); k.position.x = 0; k.position.z = 0; v.add(k); return v; }); ja(); }, nein)));
    const figuren = {};
    for(const n of Object.keys(A.figuren || {})){ const roh = atob(A.figuren[n]), u = new Uint8Array(roh.length); for(let i = 0; i < roh.length; i++) u[i] = roh.charCodeAt(i);
      warten.push(new Promise((ja, nein) => gl.parse(u.buffer, '', g => { figuren[n] = g.scene; ja(); }, nein))); }
    const pm = new T.PMREMGenerator(renderer);
    let umwelt = null;
    warten.push(new Promise(ja=>{ new T.RGBELoader().setDataType(T.UnsignedByteType).load(A.himmel, tex=>{ umwelt = pm.fromEquirectangular(tex).texture; tex.dispose(); pm.dispose(); ja(); }, undefined, ()=>ja()); }));
    await Promise.all(warten);
    DR = { T, renderer, stoff, bildTex, modelle, figuren, umwelt, szenen:{} };
    if(TRICK){ renderer.toneMapping = T.LinearToneMapping; renderer.toneMappingExposure = 1;
      DR.effekt = new T.OutlineEffect(renderer, { defaultThickness: .011, defaultColor: [.12, .09, .07], defaultAlpha: 1 }); }
    return DR;
  })();
  return DREI_BEREIT;
}

/* ---------- Zeichnen nur bei Bedarf (keine Dauerschleife) ---------- */
let AKTIV = null, ZEICHNEN_GEPLANT = false, SCHNAPP_ZEIT = 0;
function dreiZeichnen(){ if(ZEICHNEN_GEPLANT) return; ZEICHNEN_GEPLANT = true; requestAnimationFrame(()=>{ ZEICHNEN_GEPLANT = false; if(!AKTIV || !DR) return;
  const {renderer} = DR, z = AKTIV; const box = z.halter.getBoundingClientRect(); if(box.width < 2) return;
  const w = Math.round(box.width), h = Math.round(box.height); const g = renderer.getSize(new DR.T.Vector2());
  if(g.x !== w || g.y !== h){ renderer.setSize(w, h, false); z.kamera.aspect = w / h; z.kamera.updateProjectionMatrix(); }
  if(TRICK && trickFlach()) setTimeout(dreiZeichnen, 300);
  renderer.toneMappingExposure = z.belichtung !== undefined ? z.belichtung : (TRICK ? 1 : .82);
  (DR.effekt || renderer).render(z.szene, z.kamera);
  clearTimeout(SCHNAPP_ZEIT); SCHNAPP_ZEIT = setTimeout(()=>{ try{ SCHNAPP[z.name] = renderer.domElement.toDataURL('image/jpeg', .8); const i = z.halter.querySelector('.schnapp'); if(i) i.src = SCHNAPP[z.name]; }catch(x){} }, 250); }); }

/* Punkt in der Welt -> Koordinaten der Bedien-Ebene (600 x 800, slice) */
function dreiPunkt(z, v){ const p = v.clone().project(z.kamera); const r = z.halter.getBoundingClientRect(); const px = (p.x + 1) / 2 * r.width, py = (1 - p.y) / 2 * r.height; const s = Math.max(r.width / 600, r.height / 800); return { x: (px - (r.width - 600 * s) / 2) / s, y: (py - (r.height - 800 * s) / 2) / s }; }

/* ---------- Hilfen zum Bauen ---------- */
function dreiHilfen(){
  const T = DR.T;
  const farbe = (c, r, extra) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r === undefined ? .8 : r, metalness: 0 }, extra||{}));
  const leuchtend = c => new T.MeshBasicMaterial({ color: c, toneMapped: false });
  const netz = (geo, mat, x, y, z, schatten) => { const m = new T.Mesh(geo, mat); m.position.set(x||0, y||0, z||0); m.castShadow = schatten !== false; m.receiveShadow = true; return m; };
  const zufall = (n => () => { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646; })(7);
  const leinwand = (b, h, malen) => { const c = document.createElement('canvas'); c.width = b; c.height = h; malen(c.getContext('2d'), b, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
  const kopie = (n, s, x, y, z, dreh, toenung, v) => { const liste = DR.modelle[n]; const o = liste[(v === undefined ? Math.floor(zufall() * liste.length) : v) % liste.length].clone(true); o.scale.setScalar(s); o.position.set(x, y, z); o.rotation.y = dreh || 0;
    o.traverse(k => { if(k.isMesh){ k.castShadow = true; k.receiveShadow = true; if(toenung){ k.material = k.material.clone(); k.material.color.multiply(new T.Color(toenung)); } } }); return o; };
  return { T, farbe, leuchtend, netz, leinwand, kopie, zufall };
}

/* Echte Menschen (MakeHuman, CC0): auf Größe bringen, Schatten an, Knochen merken */
function mensch(H, name, hoehe){ const T = H.T, f = DR.figuren[name]; if(!f) return null;
  const g = new T.Group(); g.add(f); f.updateMatrixWorld(true);
  const b = new T.Box3().setFromObject(f), s = hoehe / (b.max.y - b.min.y); f.scale.multiplyScalar(s); f.position.y = -b.min.y * s;
  f.traverse(k => { if(k.isMesh){ k.castShadow = true; k.receiveShadow = true; k.frustumCulled = false; if(k.material){ k.material.envMapIntensity = .55; if(k.material.transparent) { k.material.alphaTest = .45; k.material.transparent = false; k.material.depthWrite = true; } } } });
  g.userData.knochen = {}; f.traverse(k => { if(k.isBone) g.userData.knochen[k.name] = k; });
  g.userData.ruhe = {}; Object.values(g.userData.knochen).forEach(k => { g.userData.ruhe[k.name] = k.quaternion.clone(); });
  return g; }
function knochenDrehen(T, k, achse, winkel){ const qw = new T.Quaternion().setFromAxisAngle(achse, winkel), pq = new T.Quaternion(), kq = new T.Quaternion();
  k.parent.getWorldQuaternion(pq); k.getWorldQuaternion(kq); k.quaternion.copy(pq.invert().multiply(qw.multiply(kq))); k.updateMatrixWorld(true); }
function winken(T, m){ const kn = m.userData.knochen, oben = kn.upperarm_r, unten = kn.lowerarm_r; if(!oben) return;
  if(m.userData.winkt){ ['upperarm_r', 'lowerarm_r', 'hand_r'].forEach(n => kn[n] && kn[n].quaternion.copy(m.userData.ruhe[n])); m.updateMatrixWorld(true); m.userData.winkt = false; return; }
  m.updateMatrixWorld(true); const vorn = new T.Vector3(0, 0, 1).applyQuaternion(m.getWorldQuaternion(new T.Quaternion()));
  knochenDrehen(T, oben, vorn, -2.3); knochenDrehen(T, unten, vorn, -.5); m.userData.winkt = true; }

/* Holzbretter, Stoffe und Kleinigkeiten als gemalte Texturen */
function holzTex(H, grund, dunkel){ return H.leinwand(256, 512, (g, b, h) => { g.fillStyle = grund; g.fillRect(0, 0, b, h);
  for(let i = 0; i < 4; i++){ const x = i * b / 4; g.fillStyle = 'rgba(0,0,0,' + (0.04 + (i % 2) * 0.05) + ')'; g.fillRect(x, 0, b / 4, h); g.fillStyle = dunkel; g.fillRect(x, 0, 3, h);
    for(let k = 0; k < 14; k++){ g.strokeStyle = 'rgba(40,20,5,.18)'; g.lineWidth = 1 + H.zufall() * 1.5; g.beginPath(); const xx = x + 8 + H.zufall() * (b / 4 - 16); g.moveTo(xx, 0); g.bezierCurveTo(xx + 6, h * .3, xx - 6, h * .6, xx + 3, h); g.stroke(); } } }); }

function d3Figur(H, o){
  const T = H.T, grp = new T.Group(), h = o.hoehe, kind = o.kind;
  const haut = H.farbe(o.haut, .65), hose = H.farbe(o.hose, .9), oben = H.farbe(o.shirt, .85), haar = H.farbe(o.haar, .7), schuh = H.farbe(o.schuh || '#3a2a1e', .6);
  const L = h * (kind ? .42 : .47), R = h * (kind ? .1 : .075);
  [-1, 1].forEach(s => {
    grp.add(H.netz(new T.CylinderGeometry(h * .045, h * .04, L, 12), hose, s * h * .055, L / 2 + h * .03, 0));
    grp.add(H.netz(new T.BoxGeometry(h * .08, h * .05, h * .15), schuh, s * h * .055, h * .025, h * .025));
  });
  const profil = [[0, 0], [.105, .01], [.12, .08], [.115, .2], [.105, .27], [.06, .31], [0, .315]].map(p => new T.Vector2(p[0] * h, p[1] * h));
  const rumpf = H.netz(new T.LatheGeometry(profil, 24), oben, 0, L, 0); rumpf.scale.z = .72; grp.add(rumpf);
  const sch = L + h * .27;
  [-1, 1].forEach(s => { const arm = new T.Group(); arm.position.set(s * h * .12, sch, 0);
    const a = H.netz(new T.CylinderGeometry(h * .035, h * .03, h * .3, 10), oben, 0, -h * .15, 0); arm.add(a);
    arm.add(H.netz(new T.SphereGeometry(h * .035, 12, 10), haut, 0, -h * .31, 0)); arm.rotation.z = s * .12; arm.name = s > 0 ? 'armR' : 'armL'; grp.add(arm); });
  grp.add(H.netz(new T.CylinderGeometry(h * .03, h * .035, h * .05, 10), haut, 0, L + h * .32, 0));
  const ky = L + h * .32 + R * .95;
  const kopf = H.netz(new T.SphereGeometry(R, 32, 24), haut, 0, ky, 0); kopf.scale.set(1, 1.08, 1); grp.add(kopf);
  const haare = H.netz(new T.SphereGeometry(R * 1.07, 32, 20, 0, Math.PI * 2, 0, Math.PI * .56), haar, 0, ky + R * .02, -R * .06); haare.rotation.x = -.35; grp.add(haare);
  if(o.zopf){ const z = H.netz(new T.CylinderGeometry(R * .22, R * .12, R * 1.6, 10), haar, 0, ky - R * .55, -R * .95); z.rotation.x = .25; grp.add(z); }
  if(o.muetze){ const m = H.netz(new T.SphereGeometry(R * 1.1, 24, 12, 0, Math.PI * 2, 0, Math.PI * .45), H.farbe(o.muetze, .9), 0, ky + R * .1, 0); grp.add(m); }
  const auge = H.farbe('#1c140e', .3);
  [-1, 1].forEach(s => { const a = H.netz(new T.SphereGeometry(R * .11, 10, 8), auge, s * R * .36, ky + R * .1, R * .9, false); grp.add(a); });
  const nase = H.netz(new T.SphereGeometry(R * .1, 10, 8), haut, 0, ky - R * .08, R * 1.0, false); grp.add(nase);
  return grp;
}

/* ---------- Tiere im Zeichentrick-Stil: runde Formen, große Augen mit Glanzpunkt ---------- */
function tierHilfen(H){ const T = H.T;
  const ohne = m => { m.userData.ohneUmriss = true; m.userData.outlineParameters = { visible: false }; return m; };
  const kugel = (r, mat, x, y, z, sx, sy, sz) => { const m = H.netz(new T.SphereGeometry(r, 24, 18), mat, x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); return m; };
  const weiss = ohne(H.farbe('#ffffff', .4)), schwarz = ohne(H.farbe('#16110d', .25)), glanz = ohne(H.leuchtend('#ffffff'));
  /* Auge: weißer Augapfel, Pupille, Glanzpunkt; iris = eigene Farbe (z. B. leuchtend gelb bei der Eule) */
  const auge = (g, x, y, z, r, iris) => { g.add(kugel(r, iris || weiss, x, y, z, 1, 1, .55));
    g.add(kugel(r * .58, schwarz, x, y, z + r * .38, 1, 1, .5)); g.add(kugel(r * .2, glanz, x + r * .2, y + r * .22, z + r * .62)); };
  return { ohne, kugel, auge };
}
function tierHase(H, fellFarbe){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const fell = H.farbe(fellFarbe || '#b48c64', .95), hell = H.farbe('#f6efe4', .95), rosa = ohne(H.farbe('#f2a7b0', .7));
  g.add(kugel(.17, fell, 0, .17, -.02, 1, .95, 1.15));
  g.add(kugel(.11, hell, 0, .16, .09, .85, 1.05, .7));
  [-1, 1].forEach(s => { g.add(kugel(.09, fell, s * .12, .1, -.08, .8, 1, 1.25));
    g.add(kugel(.042, hell, s * .06, .035, .16, 1, .7, 1.45));
    const ohr = new T.Group(); ohr.position.set(s * .05, .45, .07); ohr.rotation.z = s * -.22; ohr.rotation.x = -.15;
    ohr.add(kugel(.045, fell, 0, .1, 0, 1, 2.6, .55)); ohr.add(kugel(.03, rosa, 0, .1, .016, 1, 2.6, .35)); g.add(ohr);
    auge(g, s * .05, .4, .228, .032);
    g.add(kugel(.034, hell, s * .024, .335, .225, 1, .85, .8)); });
  g.add(kugel(.12, fell, 0, .37, .12, 1, .95, 1));
  g.add(kugel(.017, rosa, 0, .36, .245, 1.2, .9, 1));
  g.add(kugel(.055, hell, 0, .17, -.2));
  g.scale.setScalar(1.25); return g; }
function tierEule(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const f = H.farbe('#8a6440', .95), dunkel = H.farbe('#5e4128', .95), b = H.farbe('#ead8b4', .95), gelb = ohne(H.leuchtend('#ffd23f')), orange = ohne(H.farbe('#e8962e', .5));
  g.add(kugel(.15, f, 0, .2, 0, 1, 1.3, .95));
  g.add(kugel(.12, b, 0, .16, .07, .85, 1.1, .6));
  [-1, 1].forEach(s => { g.add(kugel(.09, dunkel, s * .135, .2, -.01, .35, 1.05, .85));
    g.add(kugel(.068, b, s * .056, .315, .1, 1, 1, .4));
    auge(g, s * .056, .315, .125, .047, gelb);
    const ohr = H.netz(new T.ConeGeometry(.032, .09, 10), f, s * .085, .45, .01); ohr.rotation.z = s * -.35; g.add(ohr);
    g.add(kugel(.026, orange, s * .045, .02, .09, 1.2, .55, 1.3)); });
  const sch = H.netz(new T.ConeGeometry(.022, .06, 10), orange, 0, .265, .15); sch.rotation.x = Math.PI * .62; g.add(sch);
  g.scale.setScalar(1.15); return g; }
function tierMaulwurf(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const f = H.farbe('#4a4250', .9), rosa = ohne(H.farbe('#f0a2ac', .6)), rosaG = H.farbe('#f0a2ac', .6);
  g.add(kugel(.13, f, 0, .09, -.02, 1.05, .85, 1.1));
  g.add(kugel(.09, f, 0, .14, .11, 1, .95, 1));
  const schnauze = H.netz(new T.CylinderGeometry(.022, .035, .08, 14), f, 0, .13, .2); schnauze.rotation.x = Math.PI / 2; g.add(schnauze);
  g.add(kugel(.03, rosa, 0, .135, .245));
  [-1, 1].forEach(s => { auge(g, s * .042, .18, .18, .017);
    const p = kugel(.058, rosaG, s * .13, .06, .13, 1.25, .35, 1); p.rotation.z = s * .5; g.add(p); });
  g.scale.setScalar(1.35); return g; }
function d3Pilz(H, r, rot){ const T = H.T, g = new T.Group();
  const stiel = H.netz(new T.LatheGeometry([[0, 0], [r * .32, 0], [r * .26, r * .5], [r * .22, r * 1], [0, r * 1]].map(p => new T.Vector2(p[0], p[1])), 16), H.farbe('#f1ead8', .8)); g.add(stiel);
  const tex = H.leinwand(256, 128, (c, b, h) => { c.fillStyle = rot ? '#c0261c' : '#b06a2a'; c.fillRect(0, 0, b, h); if(rot){ c.fillStyle = '#f6f0e0'; for(let i = 0; i < 26; i++){ c.beginPath(); c.arc(H.zufall() * b, 10 + H.zufall() * h * .7, 3 + H.zufall() * 5, 0, 7); c.fill(); } } });
  const hut = H.netz(new T.SphereGeometry(r * .8, 24, 12, 0, Math.PI * 2, 0, Math.PI * .5), new T.MeshStandardMaterial({ map: tex, roughness: .45 }), 0, r * .92, 0); hut.scale.y = .62; g.add(hut); return g; }

/* ---------- Bäume: echte Rinde, Zweige und Blätter als gemalte Bildkarten ---------- */
function zweigTex(H){ return H.leinwand(512, 256, (c, b, h) => {
  const f = ['#132a18', '#18321d', '#1e3b23', '#25452a', '#2d5031', '#3a6040'];
  const ast = (x0, y0, x1, y1, d) => { c.strokeStyle = '#4a3420'; c.lineWidth = d; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    const n = Math.hypot(x1 - x0, y1 - y0) / 2.2; for(let i = 0; i < n; i++){ const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = (1 - t * .55) * 22 * (d / 5 + .4);
      c.strokeStyle = f[Math.floor(H.zufall() * (t > .8 ? 6 : 5))]; c.lineWidth = 2.8; for(const s of [-1, 1]){ const a = Math.atan2(y1 - y0, x1 - x0) + s * (.75 + H.zufall() * .4); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } } };
  ast(4, h / 2, b - 8, h / 2 + 6, 6);
  for(let k = 0; k < 13; k++){ const t = .08 + k * .066, x = 4 + (b - 12) * t, y = h / 2 + t * 6, s = k % 2 ? 1 : -1, l = (1 - t) * 170 + 30; ast(x, y, x + l * .75, y + s * l * .42, 3); }
}); }
function blattTex(H, hell){ return H.leinwand(256, 256, (c, b, h) => {
  const f = hell ? ['#4f7f32', '#5e8f3a', '#6f9f44', '#86b052', '#3f6e2a'] : ['#2f5a24', '#3b6a2c', '#4a7a34', '#5a8a3c', '#26491e'];
  for(let i = 0; i < 230; i++){ const a = H.zufall() * Math.PI * 2, r = Math.sqrt(H.zufall()) * 108, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r * .9;
    c.save(); c.translate(x, y); c.rotate(H.zufall() * 6.3); c.fillStyle = f[Math.floor(H.zufall() * f.length)]; c.beginPath(); c.ellipse(0, 0, 11, 5.5, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(20,40,10,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.stroke(); c.restore(); }
}); }
function d3Laubbaum(H, x, z, hoehe, rinde, mats){ const T = H.T, g = new T.Group(); g.position.set(x, 0, z);
  g.add(H.netz(new T.CylinderGeometry(.2, .34, hoehe * .62, 14), rinde, 0, hoehe * .31, 0));
  for(let i = 0; i < 5; i++){ const a = i * 1.3 + .4, ast = H.netz(new T.CylinderGeometry(.05, .11, 1.8, 8), rinde, Math.cos(a) * .55, hoehe * .56 + i * .22, Math.sin(a) * .55); ast.rotation.z = Math.cos(a) * -.95; ast.rotation.x = Math.sin(a) * .95; g.add(ast); }
  const geo = new T.PlaneGeometry(1.5, 1.5), mitte = hoehe * .74, rx = hoehe * .3, ry = hoehe * .26;
  for(let i = 0; i < 150; i++){ const u = H.zufall() * Math.PI * 2, w = Math.acos(2 * H.zufall() - 1), r = .55 + .45 * Math.cbrt(H.zufall());
    const k = new T.Mesh(geo, i % 3 ? mats.blatt : mats.blattDunkel); k.position.set(Math.cos(u) * Math.sin(w) * rx * r, mitte + Math.cos(w) * ry * r, Math.sin(u) * Math.sin(w) * rx * r);
    k.rotation.set(H.zufall() * 6.3, H.zufall() * 6.3, H.zufall() * 6.3); k.castShadow = true; k.receiveShadow = true; g.add(k); }
  return g; }
function d3Tanne(H, x, z, hoehe, rinde, mats){ const T = H.T, g = new T.Group(); g.position.set(x, 0, z);
  g.add(H.netz(new T.CylinderGeometry(.06, .26, hoehe * .7, 10), rinde, 0, hoehe * .35, 0));
  const kern = H.netz(new T.ConeGeometry(hoehe * .13, hoehe * .86, 10), mats.kern, 0, hoehe * .14 + hoehe * .44, 0); g.add(kern);
  const stufen = 22, geo = new T.PlaneGeometry(1, .5); geo.translate(.5, 0, 0);
  for(let k = 0; k < stufen; k++){ const t = k / stufen, r = (1 - t) * hoehe * .3 + .14, y = hoehe * .12 + t * hoehe * .86, n = Math.max(4, Math.round(11 * (1 - t)) + 4);
    for(let j = 0; j < n; j++){ const a = j / n * Math.PI * 2 + k * .9 + H.zufall() * .3;
      for(const quer of [0, 1]){ const zw = new T.Mesh(geo, mats.zweig); zw.scale.set(r, r * .9, 1); zw.position.set(0, y, 0);
        zw.rotation.set(quer ? Math.PI / 2 : 0, a, -.28 - t * .1, 'YZX'); zw.castShadow = true; zw.receiveShadow = true; g.add(zw); } } }
  return g; }
function baumStoffe(H){ const T = H.T, m = (tex, farbe) => new T.MeshStandardMaterial({ map: tex, color: farbe || '#ffffff', alphaTest: .5, side: T.DoubleSide, roughness: .85 });
  const z = zweigTex(H), b = blattTex(H, true), d = blattTex(H, false); return { kern: new T.MeshLambertMaterial({ color: '#0e1d12' }), zweig: m(z, '#9fb59b'), blatt: m(b), blattDunkel: m(d), busch: m(b, '#d8e8c8') }; }

/* =====================================================================
   SZENE: WALDRAND (Haus, Kinder, Waldrand, Tag und Nacht)
   ===================================================================== */
DREI.waldrand = {
  bauen(opt){
    opt = opt || {};
    const H = dreiHilfen(), T = H.T, szene = new T.Scene();
    szene.environment = DR.umwelt; szene.background = DR.umwelt;
    szene.fog = new T.Fog('#b9c8cf', 30, 110);
    const kamera = new T.PerspectiveCamera(50, .75, .1, 300); kamera.position.set(-.3, 1.75, 11.8); kamera.lookAt(-.5, 1.55, 0);
    const z = { name: 'waldrand', szene, kamera, ziele: [], zustand: {} };
    const ziel = (obj, id) => { obj.userData.id = id; z.ziele.push(obj); return obj; };

    const hemi = new T.HemisphereLight('#e4f0ff', '#5a6a38', .3); szene.add(hemi);
    const sonne = new T.DirectionalLight('#fff1d6', 1.8); sonne.position.set(7, 11, 8); sonne.castShadow = true;
    sonne.shadow.mapSize.set(2048, 2048); Object.assign(sonne.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); sonne.shadow.bias = -.0004; sonne.shadow.normalBias = .02; szene.add(sonne);
    z.sonne = sonne; z.hemi = hemi;

    /* Boden: Wiese, Waldboden, Kiesweg */
    const wiese = H.netz(new T.PlaneGeometry(140, 140), DR.stoff('gras', [42, 42], { color: '#6c9646' }), 0, 0, 0, false); wiese.rotation.x = -Math.PI / 2; szene.add(wiese);
    const flaeche = (punkte, mat, hoehe) => { const s = new T.Shape(punkte.map(p => new T.Vector2(p[0], -p[1]))); const m = H.netz(new T.ShapeGeometry(s, 24), mat, 0, hoehe, 0, false); m.rotation.x = -Math.PI / 2; return m; };
    const laubMat = DR.stoff('laub', [.32, .32], { color: '#a8977e' });
    szene.add(flaeche([[2.2, 1.5], [4.5, 2.6], [8, 2.2], [14, 1], [16, -20], [-16, -20], [-14, -7], [-6, -6.2], [-3.5, -5.2], [0, -4.8], [1.6, -3]], laubMat, .012));
    const kiesMat = DR.stoff('kies', [.45, .45]);
    szene.add(flaeche([[-1.6, -.3], [-.6, -.3], [-.4, 1.4], [.1, 3.2], [.8, 5.6], [1.5, 9], [.1, 9], [-.5, 5.8], [-1.1, 3.4], [-1.5, 1.4]], kiesMat, .018));

    /* Haus aus Putz, Dachziegeln und Holz */
    const haus = new T.Group(); haus.position.set(-1.9, 0, -2.2); szene.add(haus);
    const putz = DR.stoff('putz', [1.6, 1], { map: null, color: '#eee4d0' });
    const B = 4.4, Tf = 3.6, Hw = 2.7;
    haus.add(H.netz(new T.BoxGeometry(B, Hw, Tf), putz, 0, Hw / 2, 0));
    haus.add(H.netz(new T.BoxGeometry(B + .08, .35, Tf + .08), H.farbe('#8f8a80', .9), 0, .17, 0));
    const giebel = new T.Shape([new T.Vector2(-Tf / 2, 0), new T.Vector2(Tf / 2, 0), new T.Vector2(0, 1.7)].map(v => v));
    const gg = new T.ExtrudeGeometry(giebel, { depth: B, bevelEnabled: false }); const gm = H.netz(gg, putz, -B / 2, Hw, 0); gm.rotation.y = Math.PI / 2; gm.position.set(-B / 2, Hw, 0); haus.add(gm);
    const ziegel = DR.stoff('ziegel', [3, 1.6], { color: '#d88a70' });
    const schraeg = Math.atan2(1.7, Tf / 2), dl = Math.hypot(1.7, Tf / 2) + .45;
    [-1, 1].forEach(s => { const d = H.netz(new T.BoxGeometry(B + .7, .1, dl), ziegel, 0, Hw + .85, s * Tf / 4 + s * .05); d.rotation.x = s * schraeg; haus.add(d); });
    haus.add(H.netz(new T.BoxGeometry(B + .72, .16, .2), H.farbe('#7a3a2a', .8), 0, Hw + 1.74, 0));
    const kamin = H.netz(new T.BoxGeometry(.5, 1.5, .5), H.farbe('#9a4f3c', .9), 1.1, Hw + 1.4, -.5); haus.add(kamin); ziel(kamin, 'rauch');
    haus.add(H.netz(new T.BoxGeometry(.62, .1, .62), H.farbe('#5a5a5a', .7), 1.1, Hw + 2.17, -.5));
    const vorn = Tf / 2;
    /* Tür mit Mama dahinter */
    const tuerX = .8;
    haus.add(H.netz(new T.BoxGeometry(1.16, 2.22, .1), H.farbe('#efe8da', .6), tuerX, 1.11 + .02, vorn + .01));
    const dunkel = H.netz(new T.PlaneGeometry(1, 2.08), H.farbe('#1d1612', 1), tuerX, 1.06, vorn + .07, false); haus.add(dunkel);
    const mama = mensch(H, 'mama', 1.66) || d3Figur(H, { hoehe: 1.68, haut: '#e7b994', hose: '#2f3f5e', shirt: '#4f7a55', haar: '#4a2c18', zopf: true }); mama.position.set(tuerX, .02, vorn + .12); mama.visible = false; haus.add(mama); z.mama = mama;
    const tuerAngel = new T.Group(); tuerAngel.position.set(tuerX - .5, 0, vorn + .1); haus.add(tuerAngel);
    const tuerMat = new T.MeshStandardMaterial({ map: holzTex(H, '#7b4b2a', '#3a2012'), roughness: .7 });
    const tuer = H.netz(new T.BoxGeometry(1, 2.08, .07), tuerMat, .5, 1.06, 0); tuerAngel.add(tuer);
    tuerAngel.add(H.netz(new T.SphereGeometry(.045, 12, 10), H.farbe('#c9a24a', .3, { metalness: .8 }), .88, 1.05, .06));
    tuerAngel.add(H.netz(new T.BoxGeometry(.46, .5, .02), new T.MeshStandardMaterial({ color: '#cfe6f2', roughness: .05, metalness: .1 }), .5, 1.62, .045));
    ziel(tuer, 'tuer'); z.tuer = tuerAngel; ziel(mama, 'tuer');
    haus.add(H.netz(new T.BoxGeometry(1.3, .14, .5), H.farbe('#9a958c', .9), tuerX, .07, vorn + .28));
    /* Fenster mit Fensterläden, dahinter der Teddy */
    const fx = -1.05, fy = 1.55;
    haus.add(H.netz(new T.BoxGeometry(1.24, 1.14, .1), H.farbe('#f6f2ea', .5), fx, fy, vorn + .02));
    const glas = H.netz(new T.PlaneGeometry(1.02, .92), new T.MeshStandardMaterial({ color: '#6f8ea6', roughness: .08, metalness: .2, envMapIntensity: 1.4 }), fx, fy, vorn + .075, false); haus.add(glas); z.glas = glas;
    haus.add(H.netz(new T.BoxGeometry(.05, .92, .03), H.farbe('#f6f2ea', .5), fx, fy, vorn + .09)); haus.add(H.netz(new T.BoxGeometry(1.02, .05, .03), H.farbe('#f6f2ea', .5), fx, fy + .1, vorn + .09));
    const teddy = new T.Group(); const tb = H.farbe('#a86c34', 1);
    teddy.add(H.netz(new T.SphereGeometry(.13, 14, 12), tb, 0, .13, 0)); teddy.add(H.netz(new T.SphereGeometry(.1, 14, 12), tb, 0, .32, 0));
    [-1, 1].forEach(s => teddy.add(H.netz(new T.SphereGeometry(.04, 10, 8), tb, s * .08, .41, 0)));
    teddy.position.set(fx + .25, fy - .45, vorn + .03); haus.add(teddy);
    haus.add(H.netz(new T.BoxGeometry(1.4, .07, .22), H.farbe('#e8e2d6', .6), fx, fy - .6, vorn + .12));
    const kasten = H.netz(new T.BoxGeometry(1.2, .2, .24), new T.MeshStandardMaterial({ map: holzTex(H, '#6a4428', '#2e1a0c'), roughness: .8 }), fx, fy - .5, vorn + .3); haus.add(kasten);
    for(let i = 0; i < 5; i++){ const bl = H.netz(new T.SphereGeometry(.07, 10, 8), H.farbe(['#d8344a', '#f2c230', '#e86a9a'][i % 3], .6), fx - .44 + i * .22, fy - .33, vorn + .3); bl.scale.y = .7; haus.add(bl); haus.add(H.netz(new T.SphereGeometry(.09, 8, 6), H.farbe('#3e6a2e', .9), fx - .33 + i * .22, fy - .37, vorn + .32)); }
    const ladenMat = new T.MeshStandardMaterial({ map: holzTex(H, '#3f6a4a', '#1e3a26'), roughness: .75 });
    z.laeden = [-1, 1].map(s => { const angel = new T.Group(); angel.position.set(fx + s * .62, fy, vorn + .14); const l = H.netz(new T.BoxGeometry(.6, 1.08, .05), ladenMat, -s * .3, 0, 0); angel.add(l); haus.add(angel); ziel(l, 'fenster'); angel.userData.s = s; return angel; });
    z.fensterLicht = new T.PointLight('#ffc870', 0, 7, 2); z.fensterLicht.position.set(fx, fy - .2, vorn + 1.8); haus.add(z.fensterLicht);
    /* Zaun am Garten */
    const holz = H.farbe('#c9b79c', .85);
    for(let i = 0; i < 9; i++){ const p = H.netz(new T.BoxGeometry(.09, .95, .05), holz, -4.6 + i * .42, .48, .9); szene.add(p); }
    szene.add(H.netz(new T.BoxGeometry(3.6, .08, .04), holz, -2.95, .7, .87)); szene.add(H.netz(new T.BoxGeometry(3.6, .08, .04), holz, -2.95, .3, .87));
    /* Briefkasten */
    const bk = new T.Group(); bk.position.set(.75, 0, .1); szene.add(bk);
    bk.add(H.netz(new T.BoxGeometry(.08, 1.1, .08), H.farbe('#5a5248', .7), 0, .55, 0));
    const kastenB = H.netz(new T.BoxGeometry(.42, .34, .28), H.farbe('#2f4b3d', .35, { metalness: .4 }), 0, 1.24, 0); bk.add(kastenB);
    bk.add(H.netz(new T.BoxGeometry(.3, .03, .01), H.farbe('#111', .4), 0, 1.3, .145));
    const briefTex = H.leinwand(256, 160, (c, b, h) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, b, h); c.strokeStyle = '#c8bfa8'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(b / 2, h * .55); c.lineTo(b, 0); c.stroke(); c.fillStyle = '#c03a2a'; c.fillRect(b - 48, 14, 32, 38); });
    const brief = H.netz(new T.PlaneGeometry(.3, .19), new T.MeshStandardMaterial({ map: briefTex, roughness: .9, side: T.DoubleSide }), 0, 1.47, .05); brief.visible = false; bk.add(brief); z.brief = brief;
    ziel(kastenB, 'brief');
    /* Rauch aus dem Kamin (erscheint beim Antippen) */
    const rauchTex = H.leinwand(128, 128, (c, b, h) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(235,235,238,.9)'); g.addColorStop(1, 'rgba(235,235,238,0)'); c.fillStyle = g; c.fillRect(0, 0, b, h); });
    z.rauch = new T.Group(); [[0, 0, .6], [.15, .55, .85], [-.1, 1.15, 1.1], [.25, 1.8, 1.35]].forEach(([x, y, s]) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: rauchTex, transparent: true, depthWrite: false, opacity: .85 })); sp.position.set(x, y, 0); sp.scale.setScalar(s); z.rauch.add(sp); });
    z.rauch.position.set(-1.9 + 1.1, Hw + 2.5, -2.2 - .5); z.rauch.visible = false; szene.add(z.rauch);

    /* Kinder (Platzhalter, bis echte Figuren da sind) */
    if(!opt.leer){
    const jenna = mensch(H, 'jenna', 1.36) || d3Figur(H, { hoehe: 1.32, kind: true, haut: '#efc6a2', hose: '#34486e', shirt: '#c8506a', haar: '#7a3e1c', zopf: true });
    jenna.position.set(.05, 0, 5.6); jenna.rotation.y = .2; szene.add(jenna); ziel(jenna, 'jenna'); z.jenna = jenna;
    const max = mensch(H, 'max', 1.17) || d3Figur(H, { hoehe: 1.1, kind: true, haut: '#f2cfac', hose: '#59603a', shirt: '#3a7fb4', haar: '#d9a840', muetze: '#d9762a' });
    max.position.set(1.05, 0, 6.0); max.rotation.y = -.25; szene.add(max); ziel(max, 'max'); z.max = max; }

    /* Waldrand: Bäume aus echter Rinde und echten Blättern */
    const rinde = DR.stoff('rinde', [1, 3]);
    const bm = baumStoffe(H);
    szene.add(d3Laubbaum(H, 4.2, -2.6, 6.6, rinde, bm));
    [[6.8, -.4, 8], [2.4, -6.2, 9], [7.6, -5.6, 10], [-6.8, -6, 8.5], [-8.6, -2.2, 7.5], [-4.2, -8.5, 10]].forEach(([x, zz, h]) => szene.add(d3Tanne(H, x, zz, h, rinde, bm)));
    for(let i = 0; i < 30; i++){ const x = -24 + i * 1.65 + H.zufall() * 1.2, zz = -11 - H.zufall() * 9 - (Math.abs(x) < 5 ? 2 : 0); szene.add(d3Tanne(H, x, zz, 8 + H.zufall() * 5, rinde, bm)); }
    /* Eule auf dem Ast (nur nachts) */
    const ast = H.netz(new T.CylinderGeometry(.05, .08, 1.6, 8), rinde, 3.5, 3.5, -2.2); ast.rotation.z = 1.25; szene.add(ast);
    const eule = tierEule(H); eule.position.set(2.95, 3.62, -1.75); eule.rotation.y = -.3; eule.visible = false; szene.add(eule); ziel(eule, 'eule'); z.eule = eule;
    /* Leuchtende Augen im Wald (nur nachts) */
    z.augen = new T.Group(); [[5.4, .7, -1.6], [-5.6, .6, -3.6]].forEach(([x, y, zz]) => [-1, 1].forEach(s => z.augen.add(H.netz(new T.SphereGeometry(.035, 8, 6), H.leuchtend('#ffe86a'), x + s * .07, y, zz, false)))); z.augen.visible = false; szene.add(z.augen);

    /* Busch mit Hase, Erdhügel mit Maulwurf, Pilze am Baumstumpf */
    const busch = new T.Group(); busch.position.set(-3.6, 0, 2.2); szene.add(busch);
    const bgeo = new T.PlaneGeometry(.9, .9);
    for(let i = 0; i < 70; i++){ const u = H.zufall() * Math.PI * 2, w = Math.acos(H.zufall()), r = .4 + .6 * Math.cbrt(H.zufall()); const k = new T.Mesh(bgeo, i % 3 ? bm.busch : bm.blattDunkel);
      k.position.set(Math.cos(u) * Math.sin(w) * .95 * r, .15 + Math.cos(w) * .85 * r, Math.sin(u) * Math.sin(w) * .7 * r); k.rotation.set(H.zufall() * 6.3, H.zufall() * 6.3, H.zufall() * 6.3); k.castShadow = true; k.receiveShadow = true; busch.add(k); }
    ziel(busch, 'hase');
    const hase = tierHase(H); hase.position.set(-2.75, 0, 2.75); hase.rotation.y = .35; hase.visible = false; szene.add(hase); z.hase = hase; ziel(hase, 'hase');
    const huegel = H.netz(new T.SphereGeometry(.42, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), DR.stoff('laub', [.6, .6], { color: '#5e4430' }), -1.85, 0, 4.4); huegel.scale.y = .55; szene.add(huegel); ziel(huegel, 'maulwurf');
    const maulwurf = tierMaulwurf(H); maulwurf.position.set(-1.85, .2, 4.45); maulwurf.visible = false; szene.add(maulwurf); z.maulwurf = maulwurf; ziel(maulwurf, 'maulwurf');
    szene.add(H.kopie('tree_stump_01', 1.1, 3.0, 0, 3.6, .5));
    const pilze = new T.Group(); pilze.add(d3Pilz(H, .22, true)); const p2 = d3Pilz(H, .15, true); p2.position.set(.25, 0, .12); pilze.add(p2); const p3 = d3Pilz(H, .17, false); p3.position.set(-.22, 0, .18); pilze.add(p3);
    pilze.position.set(2.15, 0, 4.15); szene.add(pilze); ziel(pilze, 'pilze');
    /* Steine, Farne, Äste, Löwenzahn als Schmuck */
    szene.add(H.kopie('rock_moss_set_01', .55, 5.2, .1, 1.6, 1));
    szene.add(H.kopie('dry_branches_medium_01', 2.2, 3.9, .02, 4.4, .8));
    [[3.4, 1.4], [5.9, 2.8], [1.8, -1.2], [-4.6, -1.8], [-5.8, .2], [4.6, -.2], [2.6, .9], [5.2, 4.2], [-5.4, 4.6]].forEach(([x, zz], i) => szene.add(H.kopie('fern_02', 2.2 + (i % 3) * .4, x, 0, zz, i)));
    [[-4.9, .6], [-.6, .3], [-4.2, -.1], [1.3, .5]].forEach(([x, zz], i) => szene.add(H.kopie('shrub_03', 2.6, x, 0, zz, i * 1.3, null, i)));
    for(let i = 0; i < 26; i++){ const x = -6 + H.zufall() * 12, zz = 1.2 + H.zufall() * 7; if(Math.abs(x - (zz * .3 - .5)) < 1.2) continue; szene.add(H.kopie('dandelion_01', .9 + H.zufall() * .5, x, 0, zz, H.zufall() * 6)); }

    /* Nachthimmel: dunkle Kuppel, Sterne, Mond */
    z.nachtKuppel = new T.Mesh(new T.SphereGeometry(200, 32, 16), new T.MeshBasicMaterial({ color: '#0d1430', side: T.BackSide, transparent: true, opacity: 0, fog: false, depthWrite: false, toneMapped: false })); z.nachtKuppel.renderOrder = -1; szene.add(z.nachtKuppel);
    const sp = []; for(let i = 0; i < 500; i++){ const a = H.zufall() * Math.PI * 2, b = .08 + H.zufall() * 1.3; sp.push(Math.cos(a) * Math.cos(b) * 190, Math.sin(b) * 190, Math.sin(a) * Math.cos(b) * 190); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    z.sterne = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false })); szene.add(z.sterne);
    const mondTex = H.leinwand(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 20, 64, 64, 64); g.addColorStop(0, 'rgba(255,248,215,.45)'); g.addColorStop(1, 'rgba(255,248,215,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(64, 64, 26, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(76, 56, 24, 0, 7); c.fill(); });
    z.mond = new T.Sprite(new T.SpriteMaterial({ map: mondTex, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false })); z.mond.position.set(-30, 46, -120); z.mond.scale.setScalar(26); szene.add(z.mond);
    szene.traverse(o => { if(o.isMesh && o.material && o.material.isMeshStandardMaterial) o.material.envMapIntensity = .55; });
    return z;
  },
  nacht(z, v){
    z.belichtung = (TRICK ? 1 : .82) * (1 - .62 * v); if(z.trickLicht) z.trickLicht.intensity = .55 * (1 - v * .7);
    z.sonne.intensity = 1.8 * (1 - v * .85); z.sonne.color.set(v > .5 ? '#9fb4ff' : '#fff1d6'); z.hemi.intensity = .3 * (1 - v * .6);
    z.szene.environment = (v > .55 || TRICK) ? null : DR.umwelt;
    z.nachtKuppel.material.opacity = Math.min(1, v * 1.05); z.sterne.material.opacity = Math.max(0, v * 1.6 - .5); z.mond.material.opacity = Math.max(0, v * 1.6 - .4);
    z.szene.fog.color.set(v > .5 ? '#121a34' : '#b9c8cf');
    const an = v > .55; z.fensterLicht.intensity = an ? 1.3 : 0; z.glas.material.emissive = new DR.T.Color(an ? '#ffc26a' : '#000000'); z.glas.material.emissiveIntensity = an ? 1.6 : 0;
    z.augen.visible = v > .75; z.eule.visible = v > .6;
  },
  init(api, z){
    const q = api.q;
    lasche(q('.lasche'), { achse: 'y', von: 0, bis: 250, aendern(v){ z.zustand.v = v; DREI.waldrand.nacht(z, v); q('.licon').innerHTML = v > .5 ? mondIcon : sonneIcon; dreiZeichnen(); }, fertig(v){ if(v > .9) api.fund('nacht'); } });
    const oben = (o, dy) => { const p = new DR.T.Vector3(); o.getWorldPosition(p); p.y += dy || 0; return dreiPunkt(z, p); };
    const sag = (o, dy, t) => { const p = oben(o, dy); api.blase(p.x, Math.max(60, p.y), t); };
    z.tippen = id => {
      if(id === 'jenna'){ const a = z.jenna.getObjectByName('armR'); if(a) a.rotation.z = a.rotation.z > 1 ? .12 : 2.6; else winken(DR.T, z.jenna); sag(z.jenna, 1.6, 'Ich bin Jenna.'); api.fund('jenna'); }
      if(id === 'max'){ const a = z.max.getObjectByName('armR'); if(a) a.rotation.z = a.rotation.z > 1 ? .12 : 2.6; else winken(DR.T, z.max); sag(z.max, 1.4, 'Ich bin Max.'); api.fund('max'); }
      if(id === 'tuer'){ const auf = z.tuer.rotation.y === 0; z.tuer.rotation.y = auf ? -1.9 : 0; z.mama.visible = auf; TON.klappe(); if(auf){ sag(z.mama, 1.9, 'Hallo, ihr zwei!'); api.fund('tuer'); } }
      if(id === 'fenster'){ const auf = z.laeden[0].rotation.y === 0; z.laeden.forEach(l => { l.rotation.y = auf ? l.userData.s * 1.75 : 0; }); TON.klappe(); if(auf) api.fund('fenster'); }
      if(id === 'brief'){ z.brief.visible = true; TON.klappe(); sag(z.brief, .35, 'Post für Jenna!'); api.fund('brief'); }
      if(id === 'rauch'){ z.rauch.visible = !z.rauch.visible; rauschen(.5, 500, .15); api.fund('rauch'); }
      if(id === 'hase'){ z.hase.visible = true; TON.rascheln(); sag(z.hase, .6, 'Ein Hase!'); api.fund('hase'); }
      if(id === 'maulwurf'){ z.maulwurf.visible = true; TON.rascheln(); sag(z.maulwurf, .5, 'Wer stört?'); api.fund('maulwurf'); }
      if(id === 'pilze'){ ton(500, 900, .12, 'sine', .15); sag(z.pilze || q, .5, 'Fliegenpilze! Nicht essen.'); api.fund('pilze'); }
      if(id === 'eule'){ if(!z.eule.visible) return; TON.eule(); sag(z.eule, .6, 'Huhu!'); api.fund('eule'); }
      dreiZeichnen();
    };
    z.pilze = z.ziele.find(o => o.userData.id === 'pilze');
  }
};

/* ---------- Zeichentrick: alle Stoffe in Toon-Stoffe umwandeln ---------- */
function trickStufen(T){ const d = new Uint8Array([70, 70, 70, 150, 150, 150, 255, 255, 255]); const t = new T.DataTexture(d, 3, 1, T.RGBFormat); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; }
/* Foto-Oberflächen werden zu einer flachen, kräftigen Farbe (Mittelwert des Bildes), sobald das Bild geladen ist */
const FLACH = [];
function trickFlach(){ if(!FLACH.length) return false; const T = DR.T; let offen = false;
  for(let i = FLACH.length - 1; i >= 0; i--){ const m = FLACH[i], b = m.userData.flachVon.image;
    if(!b || !(b.width > 0) || (b.complete === false)){ offen = true; continue; }
    try{ const c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d'); g.drawImage(b, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; let r = 0, gr = 0, bl = 0;
      for(let k = 0; k < d.length; k += 4){ r += d[k]; gr += d[k + 1]; bl += d[k + 2]; } const n = d.length / 4;
      const f = new T.Color().setRGB(r / n / 255, gr / n / 255, bl / n / 255); const hsl = {}; f.getHSL(hsl); f.setHSL(hsl.h, Math.min(1, hsl.s * 1.35 + .05), Math.min(.8, hsl.l * 1.08));
      f.convertSRGBToLinear(); m.color.multiply(f); m.map = null; m.needsUpdate = true; }catch(x){}
    FLACH.splice(i, 1); }
  return offen; }
function zeichentrick(z){ const T = DR.T, stufen = trickStufen(T), neu = new Map();
  const umbauen = m => { if(!m || !m.isMeshStandardMaterial) return m; if(neu.has(m)) return neu.get(m);
    const t = new T.MeshToonMaterial({ vertexColors: m.vertexColors, color: m.color.clone().multiplyScalar(1.12), map: m.map, alphaMap: m.alphaMap, alphaTest: m.alphaTest, transparent: m.transparent, opacity: m.opacity, side: m.side, emissive: m.emissive.clone(), emissiveIntensity: m.emissiveIntensity, emissiveMap: m.emissiveMap, gradientMap: stufen, depthWrite: m.depthWrite, fog: m.fog });
    t.name = m.name || '';
    /* von Hand gesetzte Farben sind sRGB-Werte: richtig umrechnen, sonst wirkt im Zeichentrick alles blass */
    if(!m.map && !/^Human/.test(m.name || '')) t.color.convertSRGBToLinear();
    if(m.userData.ohneUmriss) t.userData.outlineParameters = { visible: false };
    const figur = /suit|shoes|body/i.test(t.name), haar = /^Human/.test(t.name) && !figur;
    /* gemalte Bilder mit Linien oder Mustern (z. B. Spielfeld) bleiben auch im Zeichentrick erhalten */
    if(m.userData.bildBehalten) t.userData.bildBehalten = true;
    /* Figuren ohne Umriss: bei den feinen MakeHuman-Köpfen färbt er das Gesicht dunkel */
    if(figur || haar || m.alphaTest > 0 || m.transparent) t.userData.outlineParameters = { visible: false };
    else if(m.map && !m.userData.bildBehalten && (!figur || /body/i.test(t.name))) { t.userData.flachVon = m.map; FLACH.push(t); }
    neu.set(m, t); return t; };
  z.szene.traverse(o => { if(o.isMesh){ o.material = Array.isArray(o.material) ? o.material.map(umbauen) : umbauen(o.material); if(o.material && o.material.side === T.BackSide) o.material.userData.outlineParameters = { visible: false }; } if(o.isPoints || o.isSprite) o.material.userData.outlineParameters = { visible: false }; });
  /* Figuren: eigener Umriss als etwas größere, dunkle Rückseite (statt OutlineEffect) */
  const huelle = new T.MeshBasicMaterial({ color: '#2a1d14', side: T.BackSide, fog: true }); huelle.userData.outlineParameters = { visible: false };
  const netze = []; z.szene.traverse(o => { if(o.isMesh && o.material && /suit|shoes|body/i.test(o.material.name || '')) netze.push(o); });
  netze.forEach(o => { const g = o.geometry.clone(), p = g.attributes.position, n = g.attributes.normal; if(!n) return;
    const s = new T.Vector3(); o.getWorldScale(s); const d = .016 / s.x;
    for(let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * d, p.getY(i) + n.getY(i) * d, p.getZ(i) + n.getZ(i) * d);
    const h = new T.Mesh(g, huelle); h.name = 'huelle'; h.raycast = () => {}; o.add(h); });
  z.trickLicht = new T.AmbientLight('#ffffff', .55); z.szene.add(z.trickLicht); z.szene.environment = null; }

/* ---------- Bildseite in 3D aufbauen ---------- */
function dreiSeite(bild, sz, api){
  const halter = bild.querySelector('.drei');
  dreiStart().then(() => {
    if(!halter.isConnected) return;
    const D = DREI[sz]; let z = DR.szenen[sz];
    if(!z){ z = D.bauen(); if(TRICK) zeichentrick(z); DR.szenen[sz] = z; }
    z.halter = halter; AKTIV = z;
    const ld = halter.querySelector('.laden'); if(ld) ld.remove();
    halter.appendChild(DR.renderer.domElement);
    D.init(api, z);
    const ray = new DR.T.Raycaster(), m = new DR.T.Vector2();
    DR.renderer.domElement.onpointerdown = e => { if(dreht) return; const r = halter.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m, z.kamera);
      const t = ray.intersectObjects(z.ziele, true).find(h => { let o = h.object; while(o && !o.userData.id) o = o.parent; return o && o.visible !== false && (function sichtbar(x){ return !x || (x.visible && sichtbar(x.parent)); })(h.object); });
      if(!t && BILDTIPP && z.teile){ /* Bildfrage: auch knapp daneben zählt (kleine Dinge) */
        const pk = bildPunkt(e); let best = null, bd = 75;
        Object.values(z.teile).forEach(v => { if(!v.o.visible) return; const b = new DR.T.Box3().setFromObject(v.o); const c = dreiPunkt(z, b.getCenter(new DR.T.Vector3())), d = Math.hypot(c.x - pk.x, c.y - pk.y); if(d < bd){ bd = d; best = v; } });
        if(best){ BILDTIPP(best.t, best.o); dreiZeichnen(); } return; }
      if(!t) return; let o = t.object; while(!o.userData.id) o = o.parent;
      if(BILDTIPP){ const e = z.teile && z.teile[o.userData.id]; BILDTIPP(e ? e.t : null, e ? e.o : null); dreiZeichnen(); return; }
      z.tippen(o.userData.id); };
    dreiZeichnen();
  }).catch(f => { const l = halter.querySelector('.laden'); if(l) l.textContent = 'Das 3D-Bild konnte nicht geladen werden. Bitte Internet prüfen. (' + f.message + ')'; });
}

/* =====================================================================
   BAUKASTEN: feste Bühnen mit nummerierten Plätzen.
   Die KI schreibt je Seite nur:
     buehne: { ort, jahreszeit, zeit, teile: [ { teil, name, platz, sagt, kleidung, ski, versteckt } ] }
   Bühnen, Figuren, Tiere und Dinge stehen hier. Nichts bewegt sich von selbst,
   beim Antippen erscheint eine Sprechblase oder ein verstecktes Teil.
   ===================================================================== */
const BUEHNEN = {};
const TEILE = {};

/* ---------- Boden als Höhenfeld mit Farben je Stelle ---------- */
function bodenFeld(H, groesse, teile, hoehe, farbe){ const T = H.T;
  const g = new T.PlaneGeometry(groesse, groesse, teile, teile); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, f = [], c = new T.Color();
  for(let i = 0; i < p.count; i++){ const x = p.getX(i), z = p.getZ(i), y = hoehe(x, z); p.setY(i, y);
    c.set(farbe(x, z, y)); if(TRICK) c.convertSRGBToLinear(); const r = .94 + H.zufall() * .1; f.push(c.r * r, c.g * r, c.b * r); }
  g.setAttribute('color', new T.Float32BufferAttribute(f, 3)); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, metalness: 0 })); m.receiveShadow = true; return m; }

/* ---------- Jahreszeit: Farben für Gras, Laub, Schnee ---------- */
const JZ = {
  fruehling: { gras: '#7fb24c', gras2: '#94c25a', laub: ['#6fae3a', '#86c04a', '#9ccf5a', '#5d9a30', '#b6dc6a'], bluete: true },
  sommer: { gras: '#6c9a40', gras2: '#7da94a', laub: ['#3f7a2c', '#4f8a34', '#5e9a3c', '#356a26', '#6fa848'] },
  herbst: { gras: '#8a9a48', gras2: '#a49a4c', laub: ['#d9822b', '#c8542a', '#e8b13a', '#b8432a', '#9a6a2a'] },
  winter: { gras: '#f3f6fa', gras2: '#e6edf5', laub: null, schnee: true }
};
function jz(o){ return JZ[o.jahreszeit] || JZ.sommer; }
function blattTexF(H, farben){ return H.leinwand(256, 256, (c) => {
  for(let i = 0; i < 230; i++){ const a = H.zufall() * Math.PI * 2, r = Math.sqrt(H.zufall()) * 108, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r * .9;
    c.save(); c.translate(x, y); c.rotate(H.zufall() * 6.3); c.fillStyle = farben[Math.floor(H.zufall() * farben.length)]; c.beginPath(); c.ellipse(0, 0, 11, 5.5, 0, 0, 7); c.fill(); c.restore(); } }); }
function baumStoffeJZ(H, o){ const T = H.T, b = baumStoffe(H), j = jz(o);
  if(j.laub){ const m = tex => new T.MeshStandardMaterial({ map: tex, alphaTest: .5, side: T.DoubleSide, roughness: .85 });
    b.blatt = m(blattTexF(H, j.laub)); b.blattDunkel = m(blattTexF(H, j.laub.slice(2))); b.busch = m(blattTexF(H, j.laub)); }
  b.schnee = j.schnee ? H.farbe('#f7fafd', .9) : null; b.kahl = !j.laub; return b; }
/* Laubbaum je Jahreszeit (im Winter kahl mit Ästen), Tanne mit Schneehauben */
function bBaum(H, x, z, y, hoehe, rinde, bm){ const g = bm.kahl ? kahlBaum(H, hoehe, rinde) : d3Laubbaum(H, 0, 0, hoehe, rinde, bm); g.position.set(x, y, z); return g; }
function kahlBaum(H, hoehe, rinde){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.18, .3, hoehe * .62, 12), rinde, 0, hoehe * .31, 0));
  for(let i = 0; i < 7; i++){ const a = i * 1.1 + .3, l = 1.4 + (i % 3) * .5, ast = H.netz(new T.CylinderGeometry(.03, .09, l, 6), rinde, Math.cos(a) * .45, hoehe * .5 + i * .2, Math.sin(a) * .45); ast.rotation.z = Math.cos(a) * -.9; ast.rotation.x = Math.sin(a) * .9; g.add(ast); }
  return g; }
function bTanne(H, x, z, y, hoehe, rinde, bm){ const T = H.T, g = d3Tanne(H, 0, 0, hoehe, rinde, bm); g.position.set(x, y, z);
  if(bm.schnee) for(let k = 0; k < 4; k++){ const t = .15 + k * .22, r = (1 - t) * hoehe * .3 + .2, c = H.netz(new T.ConeGeometry(r, hoehe * .1, 12, 1, true), bm.schnee, 0, hoehe * .12 + t * hoehe * .86 + .05, 0); c.material.side = T.DoubleSide; g.add(c); }
  return g; }

/* ---------- Himmel und Licht je Tageszeit ---------- */
function himmelVerlauf(T, oben, unten){ const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), v = x.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, oben); v.addColorStop(.75, unten); v.addColorStop(1, unten); x.fillStyle = v; x.fillRect(0, 0, 4, 256); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; }
function lichtUndHimmel(H, z, o){ const T = H.T, szene = z.szene, zeit = o.zeit || 'tag', winter = o.jahreszeit === 'winter';
  szene.environment = DR.umwelt; szene.background = himmelVerlauf(T, zeit === 'morgen' ? '#7aa8dc' : '#4f8fd8', zeit === 'morgen' ? '#f6dcb8' : '#cfe6f6');
  const hemi = new T.HemisphereLight('#e4f0ff', winter ? '#c8d4e0' : '#5a6a38', .3); szene.add(hemi);
  const sonne = new T.DirectionalLight('#fff1d6', 1.8); sonne.position.set(7, 11, 8); sonne.castShadow = true;
  sonne.shadow.mapSize.set(2048, 2048); Object.assign(sonne.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 45 }); sonne.shadow.bias = -.0004; sonne.shadow.normalBias = .02; szene.add(sonne);
  szene.fog = new T.Fog(winter ? '#dfe8f0' : '#b9c8cf', 30, 120); z.belichtung = TRICK ? 1 : .82;
  if(zeit === 'morgen'){ sonne.color.set('#ffd9a8'); sonne.position.set(-9, 5, 6); sonne.intensity = 1.5; szene.fog = new T.Fog('#d8dfe4', 14, 80); }
  if(zeit === 'abend'){ sonne.color.set('#ffb070'); sonne.position.set(10, 3.5, 4); sonne.intensity = 1.4; hemi.color.set('#ffd2b0'); hemi.groundColor.set(winter ? '#8a9ad8' : '#6a5a6a'); hemi.intensity = .55; szene.background = himmelVerlauf(T, '#5a64a8', '#f4a878'); szene.fog = new T.Fog('#e0b49a', 25, 100); z.belichtung *= .85; }
  if(zeit === 'nacht'){ szene.environment = null; szene.background = new T.Color('#0d1430'); szene.fog = new T.Fog('#121a34', 18, 90);
    sonne.color.set('#9fb4ff'); sonne.intensity = .5; sonne.position.set(-6, 10, 4); hemi.intensity = .25; z.belichtung *= .55;
    const sp = []; for(let i = 0; i < 400; i++){ const a = H.zufall() * Math.PI * 2, b = .1 + H.zufall() * 1.3; sp.push(Math.cos(a) * Math.cos(b) * 190, Math.sin(b) * 190, Math.sin(a) * Math.cos(b) * 190); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    szene.add(new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false, toneMapped: false })));
    const mond = H.netz(new T.SphereGeometry(5, 24, 16), H.leuchtend('#fff6d8'), -30, 46, -120, false); mond.material.fog = false; szene.add(mond); }
  if(o.wetter === 'schnee' || o.wetter === 'sturm'){ [[1800, .07], [500, .14]].forEach(([anz, gr]) => { const sp = []; for(let i = 0; i < anz; i++) sp.push(-12 + H.zufall() * 24, H.zufall() * 8, -8 + H.zufall() * 18);
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
      szene.add(new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: gr, transparent: true, opacity: .92, depthWrite: false }))); });
    szene.fog = new T.Fog('#dde4ec', 8, o.wetter === 'sturm' ? 30 : 60); sonne.intensity *= .6; }
  if(o.wetter === 'regen'){ sonne.intensity *= .5; szene.background = new T.Color('#8a96a2'); szene.environment = null; szene.fog = new T.Fog('#8a96a2', 12, 70); }
  z.sonne = sonne; z.hemi = hemi; }

/* ---------- gemeinsamer Rahmen jeder Bühne ---------- */
function neueBuehne(name, o, kam){ const H = dreiHilfen(), T = H.T, szene = new T.Scene();
  const kamera = new T.PerspectiveCamera(kam.fov || 50, .75, .1, 300); kamera.position.set(kam.pos[0], kam.pos[1], kam.pos[2]); kamera.lookAt(kam.ziel[0], kam.ziel[1], kam.ziel[2]);
  const z = { name, szene, kamera, ziele: [], zustand: {}, plaetze: {} }; lichtUndHimmel(H, z, o); return { H, T, z }; }

/* ===================== BÜHNE: SEE MIT STEG ===================== */
BUEHNEN.see = {
  titel: 'See mit Steg, Schilf und Ufer',
  plaetze: { 1: 'auf dem Steg, Mitte', 2: 'auf dem Steg, ganz vorn am Wasser', 3: 'Ufer links', 4: 'Ufer Mitte', 5: 'Ufer rechts', 6: 'im Wasser neben dem Steg', 7: 'im Wasser, weiter weg', 8: 'Wiese vorn links', 9: 'Wiese vorn rechts', 10: 'beim Stein am Ufer links' },
  bauen(o){ const { H, T, z } = neueBuehne('see', o, { pos: [-.1, 1.75, 9.2], ziel: [.35, .55, 0] }); const szene = z.szene, j = jz(o);
    const see = (x, zz) => { const dx = (x - .5) / 11, dz = (zz + 3.4) / 6.2; return dx * dx + dz * dz; };
    const hoehe = (x, zz) => { const d = see(x, zz); return d < 1 ? -.55 * Math.min(1, (1 - d) * 4) : Math.min(.25, (d - 1) * .4) * (zz < -9 ? 3 : 1); };
    z.hoehe = hoehe; z.wasserY = -.12;
    szene.add(bodenFeld(H, 90, 120, hoehe, (x, zz, y) => y < -.05 ? '#5c5a3e' : (see(x, zz) < 1.12 ? (j.schnee ? '#e8eef4' : '#a8946a') : (H.zufall() < .5 ? j.gras : j.gras2))));
    const wasser = H.netz(new T.PlaneGeometry(26, 15, 1, 1), new T.MeshStandardMaterial({ color: o.jahreszeit === 'winter' ? '#b8d4e4' : '#3d7fa6', roughness: o.jahreszeit === 'winter' ? .4 : .12, metalness: .1 }), .5, -.12, -3.4, false);
    wasser.rotation.x = -Math.PI / 2; szene.add(wasser);
    /* Steg aus Holzbrettern */
    const holz = H.farbe('#a87a4a', .85), pfosten = H.farbe('#6e4a2a', .9);
    for(let i = 0; i < 16; i++) szene.add(H.netz(new T.BoxGeometry(1.3, .07, .26), i % 2 ? holz : H.farbe('#9c7042', .85), .9, .36, 4.1 - i * .29));
    [[.32, 3.7], [1.48, 3.7], [.32, 1.7], [1.48, 1.7], [.32, -.3], [1.48, -.3]].forEach(([x, zz]) => szene.add(H.netz(new T.CylinderGeometry(.07, .07, 1.2, 8), pfosten, x, -.2, zz)));
    /* Schilf am Ufer */
    const schilf = []; z.schilf = schilf;
    const schilfG = H.farbe(o.jahreszeit === 'herbst' || o.jahreszeit === 'winter' ? '#a89a5a' : '#6a9a3a', .8), kolben = H.farbe('#6a3e1e', .8);
    [[-3.2, 2.3], [-4.6, 2.0], [-6.5, -.5], [3.4, 2.6], [5.2, 1.6], [6.8, 0]].forEach(([x, zz]) => { for(let i = 0; i < 14; i++){ const sx = x + (H.zufall() - .5) * 1.2, sz = zz + (H.zufall() - .5) * .8, h = .9 + H.zufall() * .7, y = hoehe(sx, sz);
      const s = H.netz(new T.CylinderGeometry(.012, .02, h, 5), schilfG, sx, y + h / 2, sz); s.rotation.z = (H.zufall() - .5) * .2; s.userData.basis = { rz: s.rotation.z, x: sx, h }; schilf.push(s); szene.add(s);
      if(i % 3 === 0) szene.add(H.netz(new T.CylinderGeometry(.035, .035, .2, 8), kolben, sx, y + h + .02, sz)); } });
    /* Bäume rund um den See, Hügel dahinter */
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    [[-6.5, 4.2, 6.5], [6.8, 4.6, 7], [-12, -2, 8]].forEach(([x, zz, h]) => szene.add(bBaum(H, x, zz, hoehe(x, zz), h, rinde, bm)));
    for(let i = 0; i < 26; i++){ const x = -24 + i * 1.9 + H.zufall(), zz = -12.5 - H.zufall() * 6; szene.add(i % 4 === 1 ? bBaum(H, x, zz, hoehe(x, zz), 6 + H.zufall() * 3, rinde, bm) : bTanne(H, x, zz, hoehe(x, zz), 7 + H.zufall() * 5, rinde, bm)); }
    [[-30, -40, 22], [5, -48, 26], [35, -42, 20]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(j.schnee ? '#e4ecf4' : '#5d8a4a', 1), x, -2, zz, false); h.scale.y = .35; szene.add(h); });
    szene.add(H.kopie('rock_moss_set_01', .6, -1.9, hoehe(-1.9, 2.6), 2.6, 1)); szene.add(H.kopie('rock_moss_set_01', .45, 2.9, hoehe(2.9, 4.9), 4.9, 2));
    if(!j.schnee) [[-2.6, 6.6], [3.0, 6.8], [-1.6, 7.6], [4.6, 5.6]].forEach(([x, zz], i) => szene.add(H.kopie('fern_02', 2, x, hoehe(x, zz), zz, i)));
    const { ohne, kugel } = tierHilfen(H);
    /* Wind: Blätter fliegen, kleine Wellen auf dem See */
    const windTeile = [], bl = [j.schnee ? '#c8b890' : '#e08a2a', '#c85a2a', '#e8b83a'];
    for(let i = 0; i < 26; i++){ const b = kugel(.06, ohne(H.farbe(bl[i % 3], .8)), -3 + H.zufall() * 6, .6 + H.zufall() * 2.4, -1 + H.zufall() * 7, 1.4, .15, .9); b.rotation.set(H.zufall() * 3, H.zufall() * 3, H.zufall() * 3); b.userData.ab = H.zufall(); windTeile.push(b); szene.add(b); }
    for(let i = 0; i < 18; i++){ const x = -3 + H.zufall() * 6, zz = -4 + H.zufall() * 6; if(see(x, zz) > .95) continue; const w = ohne(H.netz(new T.TorusGeometry(.25, .018, 4, 12, Math.PI * .7), H.farbe('#e4f2fa', .3), x, -.1, zz, false)); w.rotation.x = -Math.PI / 2; w.userData.ab = H.zufall(); windTeile.push(w); szene.add(w); }
    /* Wind von 0 (still) bis 1 (stürmisch): Schilf biegt sich, Blätter fliegen, Wellen */
    z.wind = v => { schilf.forEach(sh => { const b = sh.userData.basis; sh.rotation.z = b.rz - .45 * v; sh.position.x = b.x + b.h * .2 * v; }); windTeile.forEach(t => t.visible = t.userData.ab < v); };
    z.wind(o.wetter === 'wind' || o.wetter === 'sturm' ? (o.wetter === 'sturm' ? 1 : .7) : 0);
    /* Morgens: Nebelschleier über dem Wasser */
    if(o.zeit === 'morgen'){ const nc = document.createElement('canvas'); nc.width = 128; nc.height = 32; const nx = nc.getContext('2d'), ng = nx.createRadialGradient(64, 16, 2, 64, 16, 62); ng.addColorStop(0, 'rgba(255,255,255,.75)'); ng.addColorStop(1, 'rgba(255,255,255,0)'); nx.fillStyle = ng; nx.fillRect(0, 0, 128, 32);
      const nebel = new T.MeshBasicMaterial({ color: '#f4f6f8', map: new T.CanvasTexture(nc), transparent: true, opacity: .55, depthWrite: false });
      [[-.5, .15, -1.5, 9], [2.5, .3, -4, 8], [-3, .25, -5.5, 10]].forEach(([x, y, zz, b]) => { const n = new T.Mesh(new T.PlaneGeometry(b, 1.1), nebel); n.position.set(x, y + .3, zz); n.userData.ohneUmriss = true; n.userData.outlineParameters = { visible: false }; szene.add(n); }); }
    const P = (n, x, zz, y, dreh) => { z.plaetze[n] = { x, y: y === undefined ? hoehe(x, zz) : y, z: zz, dreh: dreh || 0 }; };
    P(1, 1.05, 2.6, .4, .3); P(2, .75, 1.0, .4, -.4); P(3, -1.0, 4.4, undefined, .3); P(4, .05, 4.7, undefined, .1); P(5, 1.5, 4.3, undefined, -.4);
    P(6, 1.9, 1.8, -.1, -.6); P(7, -.6, 1.2, -.1, .6); P(8, -.75, 5.5, undefined, .4); P(9, .85, 5.6, undefined, -.3); P(10, -1.3, 3.3, undefined, .5);
    return z; }
};

/* ===================== BÜHNE: SKIPISTE MIT HÜTTE ===================== */
BUEHNEN.skipiste = {
  titel: 'Skipiste mit Hütte, Lift und Bergen',
  plaetze: { 1: 'unten an der Piste, links', 2: 'unten an der Piste, rechts', 3: 'Piste Mitte links', 4: 'Piste Mitte rechts', 5: 'oben auf der Piste', 6: 'vor der Hütte', 7: 'beim Lift', 8: 'ganz oben', 9: 'vorn in der Mitte', 10: 'vorn links' },
  bauen(o){ o = Object.assign({}, o, { jahreszeit: 'winter' }); const { H, T, z } = neueBuehne('skipiste', o, { pos: [0, 1.75, 10.2], ziel: [0, 1.55, 0] }); const szene = z.szene;
    const hoehe = (x, zz) => { const hang = zz < 4 ? (4 - zz) * .32 : 0; const rand = Math.max(0, Math.abs(x) - 6) * .35; return hang + rand + Math.sin(x * .4) * .08; };
    z.hoehe = hoehe;
    szene.add(bodenFeld(H, 90, 140, hoehe, (x) => Math.abs(x) < 4.5 ? '#f6f9fc' : '#e4ecf4'));
    /* Berge mit Schneegipfeln, Felsbändern und Vorbergen */
    [[-34, -62, 30, 22, '#7e8aa0'], [-6, -72, 42, 30, '#8a96aa'], [22, -64, 32, 24, '#76849a'], [48, -58, 22, 20, '#8a94a6'], [-18, -48, 16, 16, '#9aa6b6'], [12, -46, 14, 15, '#a2acba']].forEach(([x, zz, h, r2, fb], i) => {
      const berg = H.netz(new T.ConeGeometry(r2, h, 9), H.farbe(fb, 1), x, h / 2 - 2, zz, false); berg.rotation.y = i * .7; szene.add(berg);
      const kappe = H.netz(new T.ConeGeometry(r2 * .46, h * .46, 9), H.farbe('#f8fbff', .9), x, h - 2 - h * .23 + .3, zz, false); kappe.rotation.y = i * .7; szene.add(kappe);
      const fels = H.netz(new T.ConeGeometry(r2 * .62, h * .16, 9, 1, true), H.farbe('#5e6a7e', 1), x, h * .55 - 2, zz, false); fels.rotation.y = i * .7 + .3; szene.add(fels); });
    /* verschneite Tannen am Pistenrand */
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    for(let i = 0; i < 34; i++){ const s = i % 2 ? 1 : -1, x = s * (7 + H.zufall() * 9), zz = 6 - i * .75 - H.zufall() * 2; szene.add(bTanne(H, x, zz, hoehe(x, zz), 4.5 + H.zufall() * 3.5, rinde, bm)); }
    /* Hütte aus Holzbalken mit Schneedach, Fenstern, Bank und Ski an der Wand */
    const huette = new T.Group(); huette.position.set(-3.1, hoehe(-3.1, -3.6), -3.6); huette.rotation.y = .3; szene.add(huette);
    const balkenA = H.farbe('#9a6236', .85), balkenB = H.farbe('#80502a', .85), dunkelH = H.farbe('#4a2c16', .8), abend = o.zeit === 'abend' || o.zeit === 'nacht';
    for(let i = 0; i < 9; i++) huette.add(H.netz(new T.BoxGeometry(3.5, .26, 2.9), i % 2 ? balkenA : balkenB, 0, .13 + i * .26, 0));
    [-1, 1].forEach(sx => [-1, 1].forEach(sz2 => huette.add(H.netz(new T.BoxGeometry(.22, 2.4, .22), dunkelH, sx * 1.75, 1.2, sz2 * 1.45))));
    [-1, 1].forEach(sd => { const d = H.netz(new T.BoxGeometry(4.3, .16, 2.25), dunkelH, 0, 2.95, sd * .78); d.rotation.x = sd * .62; huette.add(d);
      const sch = H.netz(new T.BoxGeometry(4.4, .2, 2.2), H.farbe('#f7fafd', .9), 0, 3.08, sd * .8); sch.rotation.x = sd * .62; huette.add(sch); });
    const giebel = new T.Shape(); giebel.moveTo(-1.75, 0); giebel.lineTo(1.75, 0); giebel.lineTo(0, 1.1); giebel.lineTo(-1.75, 0);
    [-1, 1].forEach(sd => huette.add(H.netz(new T.ShapeGeometry(giebel), balkenB, sd * 1.74, 2.34, 0).rotateY(sd * Math.PI / 2)));
    const licht = H.farbe('#ffe0a0', .4, { emissive: '#ffb850', emissiveIntensity: abend ? 1.3 : .25 }); licht.name = 'fenster';
    [-.95, .95].forEach(x => { const f = new T.Group(); f.position.set(x, 1.4, 1.47); huette.add(f);
      f.add(H.netz(new T.BoxGeometry(.8, .7, .04), licht, 0, 0, 0)); f.add(H.netz(new T.BoxGeometry(.92, .08, .08), H.farbe('#f4f0e8', .6), 0, .38, .02)); f.add(H.netz(new T.BoxGeometry(.92, .08, .08), H.farbe('#f4f0e8', .6), 0, -.38, .02));
      f.add(H.netz(new T.BoxGeometry(.06, .7, .06), H.farbe('#f4f0e8', .6), 0, 0, .03)); f.add(H.netz(new T.BoxGeometry(.8, .05, .06), H.farbe('#f4f0e8', .6), 0, 0, .03));
      f.add(H.netz(new T.BoxGeometry(.9, .14, .18), H.farbe('#f7fafd', .9), 0, -.45, .08));
      [-1, 1].forEach(sd => f.add(H.netz(new T.BoxGeometry(.26, .74, .05), H.farbe('#c83a2a', .8), sd * .58, 0, .02))); });
    huette.add(H.netz(new T.BoxGeometry(.9, 1.8, .08), dunkelH, 0, .9, 1.48)); huette.add(H.netz(new T.SphereGeometry(.05, 10, 8), H.farbe('#e8c040', .3, { metalness: .6 }), .3, .9, 1.54));
    huette.add(H.netz(new T.BoxGeometry(.6, 1.3, .6), H.farbe('#8a7a6a', .9), -1, 3.4, -.4)); huette.add(H.netz(new T.BoxGeometry(.7, .14, .7), H.farbe('#f7fafd', .9), -1, 4.1, -.4));
    const bank = new T.Group(); bank.position.set(1.0, 0, 1.85); huette.add(bank); bank.add(H.netz(new T.BoxGeometry(1.3, .08, .35), balkenA, 0, .45, 0)); [-.5, .5].forEach(x => bank.add(H.netz(new T.BoxGeometry(.08, .45, .3), dunkelH, x, .22, 0)));
    const skiW = dingSki(H); skiW.position.set(-1.45, 0, 1.6); skiW.rotation.y = .2; huette.add(skiW);
    /* Schlepplift: gelbe Masten mit Querträger, Seil und hängenden Bügeln */
    const mast = H.farbe('#e8b820', .5), metall = H.farbe('#5a5e64', .4, { metalness: .5 });
    const lp = [[3.2, 6], [3.2, 1], [3.2, -4], [3.2, -9], [3.2, -14]];
    lp.forEach(([x, zz]) => { const y = hoehe(x, zz); szene.add(H.netz(new T.CylinderGeometry(.11, .15, 3.4, 10), mast, x, y + 1.7, zz)); szene.add(H.netz(new T.BoxGeometry(1.4, .14, .14), mast, x, y + 3.3, zz));
      [-.55, .55].forEach(sd => szene.add(H.netz(new T.CylinderGeometry(.09, .09, .08, 12), metall, x + sd, y + 3.18, zz).rotateZ(Math.PI / 2))); });
    for(let i = 0; i < lp.length - 1; i++){ const a = lp[i], b = lp[i + 1], ya = hoehe(a[0], a[1]) + 3.1, yb = hoehe(b[0], b[1]) + 3.1, l = Math.hypot(b[1] - a[1], yb - ya);
      [-.55, .55].forEach((sd, k) => { const seil = H.netz(new T.CylinderGeometry(.018, .018, l, 4), metall, a[0] + sd, (ya + yb) / 2, (a[1] + b[1]) / 2, false); seil.rotation.x = Math.atan2(b[1] - a[1], yb - ya); szene.add(seil);
        if(k === 0) for(let q = .25; q < 1; q += .5){ const bz = a[1] + (b[1] - a[1]) * q, by = ya + (yb - ya) * q, bx = a[0] + sd;
          szene.add(H.netz(new T.CylinderGeometry(.015, .015, 1.6, 5), metall, bx, by - .8, bz)); const t2 = H.netz(new T.BoxGeometry(.6, .07, .07), mast, bx, by - 1.62, bz); szene.add(t2); } }); }
    /* Pistenfähnchen links weit hinten */
    for(let i = 3; i < 8; i++){ const x = -2.4, zz = 5 - i * 2.6, y = hoehe(x, zz); if(zz > -6.5) continue; szene.add(H.netz(new T.CylinderGeometry(.04, .04, 1.3, 6), H.farbe('#2a5ad8', .5), x, y + .65, zz));
      szene.add(H.netz(new T.BoxGeometry(.02, .25, .35), H.farbe('#2a5ad8', .5), x, y + 1.15, zz + .18)); }
    /* Vordergrund: Schneehügel, kleine Tannen, Spuren */
    const { kugel: kg, ohne: oh } = tierHilfen(H), weissS = H.farbe('#f4f8fc', .95);
    [[-2.3, 6.4, .9], [2.6, 6.8, 1.1], [-3.4, 4.6, 1.3], [3.6, 5.0, .8], [-.9, 7.6, .6]].forEach(([x, zz, r2]) => szene.add(kg(r2, weissS, x, hoehe(x, zz) - r2 * .55, zz, 1.4, .6, 1)));
    [[-2.9, 5.4, 1.4], [3.1, 4.3, 1.7], [-3.6, 2.4, 2.1]].forEach(([x, zz, h2]) => szene.add(bTanne(H, x, zz, hoehe(x, zz), h2, rinde, bm)));
    const spurM = oh(H.farbe('#c8d6e6', .9)); for(let q = 0; q < 40; q++){ const zz = 7 - q * .3, x = -.3 + Math.sin(q * .22) * 1.1; [-1, 1].forEach(sg => szene.add(H.netz(new T.BoxGeometry(.05, .01, .32), spurM, x + sg * .09, hoehe(x, zz) + .01, zz, false))); }
    const P = (n, x, zz, dreh) => { z.plaetze[n] = { x, y: hoehe(x, zz), z: zz, dreh: dreh || 0 }; };
    P(1, -1.0, 5.0, .3); P(2, 1.0, 5.1, -.3); P(3, -.6, 3.4, .2); P(4, 1.2, 3.0, -.2); P(5, .4, -.6, 0);
    P(6, -.7, -1.6, .3); P(7, 2.4, 2.4, -.5); P(8, -.4, -5.5, 0); P(9, 0, 5.6, 0); P(10, -1.4, 4.0, .4);
    return z; }
};

/* ===================== BÜHNE: WALDRAND MIT HAUS ===================== */
BUEHNEN.waldrand = {
  titel: 'Haus am Waldrand mit Garten, Weg und Wald',
  plaetze: { 1: 'auf dem Weg vorn', 2: 'neben dem Weg rechts', 3: 'Wiese links', 4: 'Wiese rechts', 5: 'neben dem Busch', 6: 'vor der Haustür', 7: 'vorn links', 8: 'vorn rechts', 9: 'auf dem Erdhügel', 10: 'am Waldrand rechts' },
  bauen(o){ const z = DREI.waldrand.bauen({ leer: true }); z.name = 'waldrand-b'; z.ziele = []; z.plaetze = {}; z.hoehe = () => 0;
    if(o.zeit === 'nacht'){ DREI.waldrand.nacht(z, 1); z.eule.visible = false; z.augen.visible = false; }
    if(o.zeit === 'abend'){ z.sonne.color.set('#ffb070'); z.sonne.position.set(10, 3.5, 4); z.belichtung = (TRICK ? 1 : .82) * .85; }
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .05, 5.6, .2); P(2, 1.0, 4.6, -.25); P(3, -2.0, 4.0, .3); P(4, 1.6, 2.9, -.3); P(5, -1.4, 1.0, .35);
    P(6, -1.1, -.2, 0); P(7, -1.3, 7.0, .4); P(8, .95, 6.6, -.4); P(9, -1.85, .2, 0, .2); P(10, 2.6, -1.6, -.5);
    return z; }
};

/* ===================== INNENRÄUME: gemeinsames Grundgerüst =====================
   innenRaum(H, z, o, r) baut Boden, Rückwand, Seitenwände, Decke, Fenster (Himmel je Tageszeit) und Deckenlampen.
   r = { b: Breite, t: Tiefe, h: Höhe, wand, sockel, boden: 'holz' | 'fliesen' | 'teppich' | 'stein', bodenFarbe, fenster: [{ x, y, b, h, seite: 'hinten' | 'links' | 'rechts', z }], lampen: [[x, z], ...] }
   Die Kamera steht in der offenen Vorderseite. Rückwand bei z = -t/2, Seitenwände bei x = +-b/2, vorn offen bis z = +9.
   Lampen und Fenster heißen 'fenster' bzw. 'himmel': die Lasche tag-nacht macht Fenster dunkel und Lampen hell. */
function bodenTex(H, art, farbe){ return H.leinwand(512, 512, (g, b, h) => { g.fillStyle = farbe; g.fillRect(0, 0, b, h);
  if(art === 'holz'){ for(let i = 0; i < 8; i++){ g.fillStyle = 'rgba(0,0,0,' + (.03 + (i % 3) * .03) + ')'; g.fillRect(0, i * h / 8, b, h / 8); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(0, i * h / 8, b, 2);
      const v = (i * 137) % 400; g.fillRect(v, i * h / 8, 2, h / 8); g.fillRect((v + 256) % 512, i * h / 8, 2, h / 8); } }
  if(art === 'fliesen'){ g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for(let i = 0; i <= 8; i++){ g.beginPath(); g.moveTo(i * b / 8, 0); g.lineTo(i * b / 8, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 8); g.lineTo(b, i * h / 8); g.stroke(); } }
  if(art === 'stein'){ for(let i = 0; i < 4; i++) for(let k = 0; k < 4; k++){ g.fillStyle = 'rgba(0,0,0,' + (((i + k) % 2) * .06) + ')'; g.fillRect(k * b / 4, i * h / 4, b / 4, h / 4); } g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 3;
    for(let i = 0; i <= 4; i++){ g.beginPath(); g.moveTo(i * b / 4, 0); g.lineTo(i * b / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(b, i * h / 4); g.stroke(); } }
  if(art === 'teppich'){ for(let i = 0; i < 3000; i++){ g.fillStyle = 'rgba(' + (H.zufall() < .5 ? '0,0,0,.05' : '255,255,255,.05') + ')'; g.fillRect(H.zufall() * b, H.zufall() * h, 3, 3); } } }); }
function innenRaum(H, z, o, r){ const T = H.T, s = z.szene, b = r.b || 10, t = r.t || 8, h = r.h || 3.4, vorn = 9, zeit = o.zeit || 'tag';
  const wandM = H.farbe(r.wand || '#f2e6cf', .95), sockelM = H.farbe(r.sockel || '#b98a5a', .8);
  const flaeche = (geo, mat, x, y, zz, rx, ry) => { const m = H.netz(geo, mat, x, y, zz, false); m.rotation.set(rx || 0, ry || 0, 0); s.add(m); return m; };
  const btex = bodenTex(H, r.boden || 'holz', r.bodenFarbe || '#c8925a'); btex.wrapS = btex.wrapT = T.RepeatWrapping; btex.repeat.set(b / 3, (t / 2 + vorn) / 3);
  flaeche(new T.PlaneGeometry(b, t / 2 + vorn), H.farbe('#ffffff', .85, { map: btex }), 0, 0, (vorn - t / 2) / 2, -Math.PI / 2);
  flaeche(new T.PlaneGeometry(b, h), wandM, 0, h / 2, -t / 2);
  flaeche(new T.PlaneGeometry(t / 2 + vorn, h), wandM, -b / 2, h / 2, (vorn - t / 2) / 2, 0, Math.PI / 2);
  flaeche(new T.PlaneGeometry(t / 2 + vorn, h), wandM, b / 2, h / 2, (vorn - t / 2) / 2, 0, -Math.PI / 2);
  const decke = flaeche(new T.PlaneGeometry(b, t / 2 + vorn), H.farbe(r.decke || '#fbf6ec', 1), 0, h, (vorn - t / 2) / 2, Math.PI / 2); decke.castShadow = false;
  /* Sockelleisten */
  s.add(H.netz(new T.BoxGeometry(b, .5, .04), sockelM, 0, .25, -t / 2 + .02, false));
  [-1, 1].forEach(sg => s.add(H.netz(new T.BoxGeometry(.04, .5, t / 2 + vorn), sockelM, sg * (b / 2 - .02), .25, (vorn - t / 2) / 2, false)));
  /* Fenster: Rahmen, Kreuz, Fensterbank, Himmel dahinter */
  const himmelTex = zeit === 'nacht' ? null : himmelVerlauf(T, zeit === 'abend' ? '#5a64a8' : '#5f9ae0', zeit === 'abend' ? '#f4a878' : '#d4ecfa');
  const himmelM = new T.MeshBasicMaterial({ color: zeit === 'nacht' ? '#18204a' : '#ffffff', map: himmelTex, toneMapped: false }); himmelM.name = 'himmel';
  const rahmenM = H.farbe(r.rahmen || '#ffffff', .6);
  (r.fenster || []).forEach(f => { const g = new T.Group(), fb = f.b || 1.6, fh = f.h || 1.4;
    g.add(H.netz(new T.PlaneGeometry(fb, fh), himmelM, 0, 0, .005, false));
    [[0, fh / 2, fb + .12, .1], [0, -fh / 2, fb + .12, .1]].forEach(([x, y, w, hh]) => g.add(H.netz(new T.BoxGeometry(w, hh, .1), rahmenM, x, y, .04, false)));
    [-fb / 2, fb / 2, 0].forEach(x => g.add(H.netz(new T.BoxGeometry(x ? .1 : .06, fh, x ? .1 : .06), rahmenM, x, 0, .04, false)));
    g.add(H.netz(new T.BoxGeometry(fb, .06, .06), rahmenM, 0, 0, .04, false));
    g.add(H.netz(new T.BoxGeometry(fb + .3, .06, .26), rahmenM, 0, -fh / 2 - .05, .12, false));
    const seite = f.seite || 'hinten';
    if(seite === 'hinten') g.position.set(f.x || 0, f.y || 1.8, -t / 2 + .01);
    else { g.position.set(seite === 'links' ? -b / 2 + .01 : b / 2 - .01, f.y || 1.8, f.z || 0); g.rotation.y = seite === 'links' ? Math.PI / 2 : -Math.PI / 2; }
    s.add(g); });
  /* Deckenlampen: leuchten am Abend und in der Nacht */
  const lampM = H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: zeit === 'abend' || zeit === 'nacht' ? 1.4 : .25 }); lampM.name = 'fenster';
  (r.lampen || [[0, -t / 4], [0, t / 4]]).forEach(([x, zz]) => { s.add(H.netz(new T.CylinderGeometry(.01, .01, .5, 6), H.farbe('#555', .5), x, h - .25, zz, false));
    const schirm = H.netz(new T.CylinderGeometry(.18, .42, .3, 20, 1, true), H.farbe(r.lampe || '#2f7a6a', .6, { side: T.DoubleSide }), x, h - .6, zz, false); s.add(schirm);
    s.add(H.netz(new T.SphereGeometry(.13, 16, 12), lampM, x, h - .72, zz, false)); });
  /* Licht: Sonne von vorn oben (Wände werfen keinen Schatten), weiches Innenlicht */
  z.sonne.position.set(4, 9, 10); z.sonne.intensity = zeit === 'nacht' ? .3 : zeit === 'abend' ? .8 : 1.1; z.sonne.shadow.camera.left = -8; z.sonne.shadow.camera.right = 8; z.sonne.shadow.camera.top = 8; z.sonne.shadow.camera.bottom = -8;
  z.hemi.color.set('#fff4e4'); z.hemi.groundColor.set('#8a7a6a'); z.hemi.intensity = zeit === 'nacht' ? .4 : .4; s.environment = null;
  if(zeit === 'abend' || zeit === 'nacht'){ const pl = new T.PointLight('#ffd8a0', zeit === 'nacht' ? 1.2 : .7, 14); pl.position.set(0, h - .9, 0); s.add(pl); }
  s.background = new T.Color(r.wand || '#f2e6cf'); s.fog = new T.Fog('#f2e6cf', 40, 140); if(zeit === 'nacht') z.belichtung = (TRICK ? 1 : .82) * .8;
  z.hoehe = () => 0; z.innen = { b, t, h }; return z; }

/* ---------- Möbel und Dinge für Innenräume (auch einzeln als TEILE nutzbar) ---------- */
const BUCHFARBEN = ['#c8402a', '#2a6ac8', '#3a9a4a', '#e0a020', '#8a4ab8', '#e06a8a', '#2a9a9a', '#d8762a', '#5a5aa8', '#b8302a'];
function moebelRegal(H, breite, hoehe, boeden, holz, buecher){ const T = H.T, g = new T.Group(), m = H.farbe(holz || '#a8703a', .8), tief = .38;
  g.add(H.netz(new T.BoxGeometry(breite, hoehe, .04), H.farbe('#8a5a2a', .9), 0, hoehe / 2, -tief / 2 + .02));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.05, hoehe, tief), m, sg * (breite / 2 - .025), hoehe / 2, 0)));
  for(let i = 0; i <= boeden; i++){ const y = .06 + i * (hoehe - .1) / boeden; g.add(H.netz(new T.BoxGeometry(breite, .04, tief), m, 0, y, 0));
    if(buecher !== false && i < boeden){ let x = -breite / 2 + .08; const fach = (hoehe - .1) / boeden - .06;
      while(x < breite / 2 - .1){ const bw = .04 + H.zufall() * .05, bh = fach * (.65 + H.zufall() * .3), schief = H.zufall() < .07;
        const bu = H.netz(new T.BoxGeometry(bw, bh, .24 + H.zufall() * .06), H.farbe(BUCHFARBEN[Math.floor(H.zufall() * BUCHFARBEN.length)], .7), x + bw / 2, y + .02 + bh / 2, .02);
        if(schief){ bu.rotation.z = -.25; bu.position.x += .03; } g.add(bu); x += bw + .006 + (H.zufall() < .06 ? .12 : 0); } } }
  return g; }
function moebelTisch(H, b, t, h, holz){ const T = H.T, g = new T.Group(), m = H.farbe(holz || '#c89a5a', .7), bein = H.farbe('#7a5a3a', .7);
  g.add(H.netz(new T.BoxGeometry(b, .05, t), m, 0, h, 0));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.BoxGeometry(.05, h, .05), bein, sx * (b / 2 - .06), h / 2, sz * (t / 2 - .06)))); return g; }
function moebelStuhl(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#3a7ac8', .6), bein = H.farbe('#8a9096', .4, { metalness: .5 });
  g.add(H.netz(new T.BoxGeometry(.38, .04, .36), m, 0, .42, 0)); g.add(H.netz(new T.BoxGeometry(.38, .3, .03), m, 0, .72, -.17));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.CylinderGeometry(.015, .015, .42, 6), bein, sx * .16, .21, sz * .15)));
  [-1, 1].forEach(sx => g.add(H.netz(new T.CylinderGeometry(.015, .015, .32, 6), bein, sx * .16, .58, -.17))); return g; }
function dingPflanze(H, gross){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), s = gross ? 1.6 : 1;
  g.add(H.netz(new T.CylinderGeometry(.16 * s, .12 * s, .26 * s, 16), H.farbe('#c8643a', .8), 0, .13 * s, 0));
  const blatt = H.farbe('#3f8a3a', .7); for(let i = 0; i < 7; i++){ const a = i / 7 * Math.PI * 2; g.add(kugel(.12 * s, blatt, Math.cos(a) * .1 * s, (.38 + (i % 3) * .1) * s, Math.sin(a) * .1 * s, 1, 1.4, .6)); }
  g.add(kugel(.13 * s, blatt, 0, .6 * s, 0)); return g; }
function dingBild(H, b, h, malen){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.BoxGeometry(b + .1, h + .1, .04), H.farbe('#b8862a', .5, { metalness: .3 }), 0, 0, 0, false));
  g.add(H.netz(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ map: H.leinwand(256, Math.round(256 * h / b), malen), toneMapped: false }), 0, 0, .025, false)); return g; }
function dingUhr(H){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.24, .24, .05, 28), H.farbe('#ffffff', .4), 0, 0, 0, false).rotateX(Math.PI / 2));
  g.add(H.netz(new T.TorusGeometry(.24, .025, 8, 28), H.farbe('#c8402a', .4), 0, 0, .02, false));
  [[0, .08, 0], [.06, 0, -1.2]].forEach(([x, y, r], i) => { const z2 = H.netz(new T.BoxGeometry(.02, i ? .14 : .19, .01), H.farbe('#222', .4), 0, 0, .035, false); z2.geometry.translate(0, (i ? .14 : .19) / 2, 0); z2.rotation.z = r; g.add(z2); });
  return g; }
function dingTeppich(H, b, t, farbe, muster){ const T = H.T, tex = H.leinwand(256, 256, (g, w, h) => { g.fillStyle = farbe; g.fillRect(0, 0, w, h); g.strokeStyle = muster || '#ffffff'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36); g.lineWidth = 4; g.strokeRect(36, 36, w - 72, h - 72); });
  const m = H.netz(new T.PlaneGeometry(b, t), H.farbe('#ffffff', 1, { map: tex }), 0, .012, 0, false); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; }

/* ===================== TEILE: Figuren, Tiere, Dinge ===================== */
/* Figuren: MakeHuman (Zeichentrick), Größe in Metern */
[['maedchen', 'jenna', 1.36, 'Mädchen, etwa 9 Jahre, rote Jacke'], ['junge', 'junge', 1.42, 'Junge, etwa 10 Jahre, grüne Jacke'], ['kleiner-junge', 'max', 1.17, 'kleiner Junge, etwa 6 Jahre, gelbes T-Shirt'],
 ['frau', 'mama', 1.66, 'Frau, gestreifte Bluse, Rock'], ['mann', 'mann', 1.8, 'Mann, blaues Hemd, Jeans']].forEach(([k, datei, h, text]) => { TEILE[k] = { art: 'figur', key: k, datei, hoehe: h, text }; });
TEILE.hase = { art: 'tier', text: 'Hase (im Winter weiß)', bauen: (H, c) => tierHase(H, c && (c.jahreszeit === 'winter' || c.ort === 'skipiste') ? '#f4f2ee' : null) };
TEILE.eule = { art: 'tier', text: 'Eule', bauen: H => tierEule(H) };
TEILE.maulwurf = { art: 'tier', text: 'Maulwurf', bauen: H => tierMaulwurf(H) };
TEILE.fisch = { art: 'tier', text: 'Fisch (springt aus dem Wasser)', bauen: H => tierFisch(H, '#c88a3a') };
TEILE.karpfen = { art: 'tier', text: 'großer Karpfen, springt aus dem Wasser', bauen: H => tierKarpfen(H) };
TEILE.ente = { art: 'tier', text: 'Ente', bauen: H => tierEnte(H) };
TEILE.angel = { art: 'ding', text: 'Angel', bauen: H => dingAngel(H) };
TEILE.angelstuhl = { art: 'ding', text: 'kleiner Klappstuhl', bauen: H => dingStuhl(H) };
TEILE.eimer = { art: 'ding', text: 'Eimer', bauen: H => dingEimer(H) };
TEILE.boot = { art: 'ding', text: 'Ruderboot', bauen: H => dingBoot(H) };
TEILE.ski = { art: 'ding', text: 'Paar Ski im Schnee', bauen: H => dingSki(H) };
TEILE.schneemann = { art: 'ding', text: 'Schneemann', bauen: H => dingSchneemann(H) };
TEILE.schlitten = { art: 'ding', text: 'Schlitten', bauen: H => dingSchlitten(H) };
TEILE.rucksack = { art: 'ding', text: 'Rucksack', bauen: H => dingRucksack(H) };

function tierFisch(H, farbe){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H), f = H.farbe(farbe, .5), bauch = H.farbe('#f0d8a0', .6);
  const k = new T.Group(); k.add(kugel(.16, f, 0, 0, 0, .6, 1, 1.6)); k.add(kugel(.11, bauch, 0, -.05, .03, .55, .6, 1.4));
  const schwanz = H.netz(new T.ConeGeometry(.12, .2, 4), f, 0, 0, -.3); schwanz.rotation.x = -Math.PI / 2; schwanz.scale.x = .3; k.add(schwanz);
  const flosse = H.netz(new T.ConeGeometry(.06, .13, 4), f, 0, .16, 0); flosse.scale.x = .3; k.add(flosse);
  [-1, 1].forEach(s => auge(k, s * .055, .05, .2, .035));
  k.add(kugel(.025, ohne(H.farbe('#d86a6a', .5)), 0, -.03, .255, 1.2, .6, .6));
  k.rotation.x = -.6; k.position.y = .38; g.add(k);
  const spritzer = ohne(H.farbe('#cfe8f6', .3)); for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; g.add(kugel(.04, spritzer, Math.cos(a) * .3, .03, Math.sin(a) * .3, 1, .6, 1)); }
  g.scale.setScalar(1.3); return g; }
function tierKarpfen(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H), f = H.farbe('#8a7a42', .45), dunkel = H.farbe('#5e5a32', .5), bauch = H.farbe('#e8d08a', .55), flosse = H.farbe('#a8603a', .6);
  const k = new T.Group(); g.add(k);
  k.add(kugel(.2, f, 0, 0, 0, .62, 1, 1.75)); k.add(kugel(.15, bauch, 0, -.07, .04, .56, .62, 1.5)); k.add(kugel(.14, dunkel, 0, .1, -.02, .5, .55, 1.5));
  for(let rr = 0; rr < 3; rr++) for(let q = 0; q < 6; q++){ const zz = .22 - q * .09, yy = .07 - rr * .065, rad = .2 * Math.sqrt(Math.max(.15, 1 - (zz / .35) * (zz / .35)));
    [-1, 1].forEach(sd => k.add(kugel(.03, H.farbe(rr === 0 ? '#7a6a36' : '#9a8a4a', .4), sd * rad * .6, yy, zz, .35, .8, 1))); }
  const sf = new T.Group(); sf.position.z = -.36; k.add(sf); [-1, 1].forEach(sd => { const l = kugel(.12, flosse, 0, sd * .08, -.08, .18, .5, 1.1); l.rotation.x = sd * .55; sf.add(l); });
  const rf = kugel(.12, flosse, 0, .19, -.02, .15, .6, 1.3); k.add(rf);
  [-1, 1].forEach(sd => { const bf = kugel(.06, flosse, sd * .12, -.1, .14, .2, .5, 1); bf.rotation.z = sd * .6; k.add(bf);
    auge(k, sd * .07, .05, .27, .035);
    const bart = ohne(H.netz(new T.CylinderGeometry(.006, .004, .09, 4), dunkel, sd * .04, -.06, .33)); bart.rotation.x = 1.1; k.add(bart); });
  k.add(kugel(.035, ohne(H.farbe('#c87a6a', .5)), 0, -.03, .345, 1.2, .8, .6));
  k.rotation.x = -.75; k.position.y = .55; k.scale.setScalar(1.4);
  const wasser = ohne(H.farbe('#d8eef8', .3));
  [.34, .52].forEach((rr, i) => { const ring = ohne(H.netz(new T.TorusGeometry(rr, .018, 6, 32), wasser, 0, .02 + i * .005, 0, false)); ring.rotation.x = Math.PI / 2; g.add(ring); });
  for(let i = 0; i < 9; i++){ const a = i / 9 * Math.PI * 2, h = .1 + (i % 3) * .08; g.add(kugel(.035, wasser, Math.cos(a) * .3, h, Math.sin(a) * .3, 1, 1.4, 1)); }
  return g; }
function tierEnte(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const braun = H.farbe('#8a6a48', .9), gruen = H.farbe('#2f7a4a', .6), orange = ohne(H.farbe('#f0962e', .5)), weiss = H.farbe('#f4f4f4', .8), blau = H.farbe('#3a5ab0', .6);
  g.add(kugel(.17, braun, 0, .1, 0, 1, .7, 1.4)); g.add(kugel(.1, gruen, 0, .32, .16)); g.add(kugel(.045, weiss, 0, .23, .17, 1.3, .3, .8));
  [-1, 1].forEach(sd => { g.add(kugel(.09, braun, sd * .12, .14, -.03, .5, .55, 1.2)); g.add(kugel(.03, blau, sd * .155, .15, -.08, .3, .5, 1)); });
  const schn = kugel(.05, orange, 0, .3, .27, 1.1, .45, 1.4); g.add(schn);
  [-1, 1].forEach(sd => auge(g, sd * .055, .35, .23, .022)); g.add(kugel(.06, braun, 0, .16, -.22, 1, .6, 1.2));
  const ring = ohne(H.netz(new T.TorusGeometry(.32, .014, 6, 28), H.farbe('#d8eef8', .3), 0, .02, 0, false)); ring.rotation.x = Math.PI / 2; g.add(ring);
  g.scale.setScalar(1.7); return g; }
function dingAngel(H){ const T = H.T, a = new T.Group(), g = new T.Group(); a.add(g); g.rotation.y = -1.1;
  const rute = H.netz(new T.CylinderGeometry(.012, .025, 2.6, 6), H.farbe('#2a2a2a', .4), 0, 1.25, -.5); rute.rotation.x = -.45; g.add(rute);
  g.add(H.netz(new T.CylinderGeometry(.045, .045, .05, 12), H.farbe('#b0b4b8', .3, { metalness: .6 }), .04, .45, .02));
  const schnur = H.netz(new T.CylinderGeometry(.004, .004, 2.1, 3), H.farbe('#eeeeee', .5), 0, 1.4, -1.65, false); schnur.rotation.x = .2; g.add(schnur);
  g.add(H.netz(new T.SphereGeometry(.05, 10, 8), H.farbe('#e0302a', .4), 0, .35, -1.9)); return a; }
function dingStuhl(H){ const T = H.T, g = new T.Group(), stoff = H.farbe('#2f6a9a', .8), rohr = H.farbe('#8a9096', .4, { metalness: .5 });
  const sitz = H.netz(new T.CylinderGeometry(.19, .19, .03, 3, 1, false), stoff, 0, .36, 0); sitz.rotation.y = Math.PI / 6; g.add(sitz);
  g.add(H.netz(new T.CylinderGeometry(.2, .2, .025, 3), H.farbe('#245478', .8), 0, .345, 0).rotateY(Math.PI / 6));
  [0, 1, 2].forEach(i => { const a = i / 3 * Math.PI * 2, b = H.netz(new T.CylinderGeometry(.013, .013, .42, 6), rohr, Math.sin(a) * .06, .18, Math.cos(a) * .06); b.rotation.set(Math.cos(a) * .35, 0, -Math.sin(a) * .35); g.add(b); });
  return g; }
function dingEimer(H){ const T = H.T, g = new T.Group(); const m = H.farbe('#3a7ac8', .5);
  const e = H.netz(new T.CylinderGeometry(.17, .13, .3, 18, 1, true), m, 0, .15, 0); e.material.side = T.DoubleSide; g.add(e);
  const boden = H.netz(new T.CircleGeometry(.13, 18), m, 0, .005, 0); boden.rotation.x = -Math.PI / 2; g.add(boden);
  g.add(H.netz(new T.CylinderGeometry(.15, .15, .02, 18), H.farbe('#4a8ab8', .2), 0, .25, 0));
  const henkel = H.netz(new T.TorusGeometry(.16, .008, 6, 16, Math.PI), H.farbe('#888', .4), 0, .3, 0); g.add(henkel); return g; }
function dingBoot(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#b0603a', .8), innen = H.farbe('#d8b080', .8);
  const rumpf = H.netz(new T.SphereGeometry(1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), holz, 0, .35, 0); rumpf.scale.set(.75, .4, 1.9); rumpf.material.side = T.DoubleSide; g.add(rumpf);
  g.add(H.netz(new T.BoxGeometry(1.3, .05, .3), innen, 0, .28, .3)); g.add(H.netz(new T.BoxGeometry(1.3, .05, .3), innen, 0, .28, -.6));
  [-1, 1].forEach(s => { const r = H.netz(new T.CylinderGeometry(.025, .025, 1.8, 6), H.farbe('#8a5a32', .8), s * .8, .35, 0); r.rotation.x = Math.PI / 2; r.rotation.z = s * .3; g.add(r); }); return g; }
function dingSki(H){ const T = H.T, g = new T.Group(), m = H.farbe('#d8302a', .35), w = H.farbe('#f4f4f4', .5), stock = H.farbe('#3a3a3a', .4, { metalness: .4 });
  [-1, 1].forEach(sd => { const sk = new T.Group(); sk.position.set(sd * .07, 0, 0); sk.rotation.x = -.2; g.add(sk);
    sk.add(H.netz(new T.BoxGeometry(.08, 1.05, .025), m, 0, .52, 0)); sk.add(H.netz(new T.BoxGeometry(.06, .3, .03), w, 0, .5, .005));
    const sp = H.netz(new T.BoxGeometry(.08, .12, .025), m, 0, 1.08, .03); sp.rotation.x = .5; sk.add(sp);
    const st = H.netz(new T.CylinderGeometry(.011, .011, 1.0, 6), stock, sd * .3, .5, .12); st.rotation.x = -.18; st.rotation.z = sd * -.06; g.add(st);
    g.add(H.netz(new T.TorusGeometry(.045, .008, 6, 14), stock, sd * .3, .1, .13).rotateX(Math.PI / 2)); });
  return g; }
function dingSchneemann(H){ const T = H.T, g = new T.Group(), { ohne, kugel } = tierHilfen(H), s = H.farbe('#f7fafd', .9), kohle = ohne(H.farbe('#1a1a1a', .5));
  g.add(kugel(.42, s, 0, .38, 0)); g.add(kugel(.3, s, 0, .98, 0)); g.add(kugel(.21, s, 0, 1.42, 0));
  const nase = H.netz(new T.ConeGeometry(.04, .22, 10), ohne(H.farbe('#f0782a', .5)), 0, 1.42, .3); nase.rotation.x = Math.PI / 2; g.add(nase);
  [-1, 1].forEach(a => g.add(kugel(.025, kohle, a * .07, 1.5, .19)));
  [.9, 1.05, 1.2].forEach(y => g.add(kugel(.03, kohle, 0, y, .28)));
  g.add(H.netz(new T.CylinderGeometry(.15, .15, .2, 16), H.farbe('#222', .5), 0, 1.66, 0)); g.add(H.netz(new T.CylinderGeometry(.22, .22, .02, 16), H.farbe('#222', .5), 0, 1.57, 0));
  [-1, 1].forEach(a => { const ast = H.netz(new T.CylinderGeometry(.015, .025, .6, 5), H.farbe('#5a3a1e', .9), a * .45, 1.1, 0); ast.rotation.z = a * -1.0; g.add(ast); }); return g; }
function dingSchlitten(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#c08a4a', .8), kufe = H.farbe('#7a4a2a', .8);
  g.add(H.netz(new T.BoxGeometry(.45, .05, 1.0), holz, 0, .3, 0));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.04, .04, 1.2), kufe, s * .2, .04, 0)); [-.35, .35].forEach(zz => g.add(H.netz(new T.BoxGeometry(.04, .26, .04), kufe, s * .2, .17, zz))); }); return g; }
function dingRucksack(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = H.farbe('#d8662a', .8), d = H.farbe('#a8481e', .8), gurt = H.farbe('#4a3220', .8), schnalle = H.farbe('#e8c040', .4, { metalness: .4 });
  g.add(kugel(.2, m, 0, .27, 0, 1, 1.3, .7));
  g.add(kugel(.19, d, 0, .43, .02, 1.02, .45, .78));
  g.add(kugel(.11, d, 0, .17, .12, 1, .8, .45));
  [-1, 1].forEach(sd => { g.add(kugel(.07, d, sd * .19, .22, 0, .5, 1, .8)); g.add(H.netz(new T.BoxGeometry(.035, .14, .02), gurt, sd * .07, .34, .15)); g.add(H.netz(new T.BoxGeometry(.04, .03, .03), schnalle, sd * .07, .27, .155));
    const tr = H.netz(new T.TorusGeometry(.13, .02, 6, 16, Math.PI), gurt, sd * .09, .3, -.14); tr.rotation.y = Math.PI / 2; tr.rotation.z = Math.PI / 2; g.add(tr); });
  g.add(H.netz(new T.TorusGeometry(.05, .012, 6, 14, Math.PI), gurt, 0, .5, -.02));
  return g; }

/* Figur aufstellen: Größe, Zeichentrick-Teile (Mütze, Schal, Ski) */
function figurTeil(H, d, t){ const T = H.T, quelle = DR.figuren[d.datei]; if(!quelle) return null;
  const f = quelle.clone(true), g = new T.Group(); g.add(f);
  const alt = []; f.traverse(k => { if(k.name === 'huelle') alt.push(k); }); alt.forEach(k => k.parent.remove(k)); f.updateMatrixWorld(true);
  const b = new T.Box3().setFromObject(f), s = d.hoehe / (b.max.y - b.min.y); f.scale.multiplyScalar(s); f.position.y = -b.min.y * s; g.updateMatrixWorld(true);
  f.traverse(k => { if(k.isMesh){ k.castShadow = true; k.receiveShadow = true; k.frustumCulled = false; if(k.material){ k.material.envMapIntensity = .55; if(k.material.transparent){ k.material.alphaTest = .45; k.material.transparent = false; k.material.depthWrite = true; } } } });
  /* Kopfmitte aus den obersten Punkten bestimmen */
  const v = new T.Vector3(), summe = new T.Vector3(); let n = 0; const grenze = d.hoehe * .93;
  f.traverse(k => { if(k.isMesh && /body/i.test(k.material.name || '')){ const p = k.geometry.attributes.position; for(let i = 0; i < p.count; i += 3){ v.fromBufferAttribute(p, i).applyMatrix4(k.matrixWorld); if(v.y > grenze){ summe.add(v); n++; } } } });
  const kopf = n ? summe.divideScalar(n) : new T.Vector3(0, d.hoehe * .93, 0), kr = d.hoehe * (d.hoehe < 1.5 ? .085 : .068);
  kopf.y = d.hoehe - kr * 1.05;
  if(t.kleidung === 'winter' || t.muetze){ const farbe = t.farbe || '#2a6ad0';
    const m = H.netz(new T.SphereGeometry(kr * 1.18, 24, 12, 0, Math.PI * 2, 0, Math.PI * .52), H.farbe(farbe, .9), kopf.x, kopf.y + kr * .12, kopf.z); g.add(m);
    const rand = H.netz(new T.TorusGeometry(kr * 1.1, kr * .18, 8, 24), H.farbe('#f4f4f4', .9), kopf.x, kopf.y + kr * .1, kopf.z); rand.rotation.x = Math.PI / 2; g.add(rand);
    g.add(H.netz(new T.SphereGeometry(kr * .32, 12, 10), H.farbe('#f4f4f4', .9), kopf.x, kopf.y + kr * 1.3, kopf.z));
    const schal = H.netz(new T.TorusGeometry(kr * .78, kr * .3, 8, 20), H.farbe(farbe, .9), kopf.x, kopf.y - kr * 1.35, kopf.z + kr * .1); schal.rotation.x = Math.PI / 2; g.add(schal); }
  if(t.ski){ const m = H.farbe('#d8302a', .4); [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.08, .03, 1.5), m, s * .12, .02, .15))); }
  return g; }

/* ===================== FIGUREN AUS FORMEN (Zeichentrick, wie die Tiere) =====================
   Grundwerte je Figurenart; im CONFIG überschreibbar: farbe (Jacke/Oberteil), hose, haar, haut,
   frisur (kurz, zoepfe, pferdeschwanz, lang, glatze), kleidung (winter), haltung, gesicht, ski, kurzarm, rock */
const FIG_ART = {
  maedchen: { h: 1.3, kind: true, haut: '#f3c9a4', haar: '#8a4a22', frisur: 'zoepfe', farbe: '#e0505a', hose: '#3d5a9a', schuh: '#6a3a2a' },
  junge: { h: 1.36, kind: true, haut: '#e9b98f', haar: '#5a3a1e', frisur: 'kurz', farbe: '#3aa05a', hose: '#34507a', schuh: '#3a2a20' },
  'kleiner-junge': { h: 1.1, kind: true, haut: '#f5cdaa', haar: '#d8a040', frisur: 'kurz', farbe: '#f0c030', hose: '#4a6ab0', schuh: '#c03a2a' },
  frau: { h: 1.66, haut: '#f0c4a0', haar: '#6a3a1a', frisur: 'lang', farbe: '#8a5ab8', hose: '#3a3a5a', schuh: '#3a2a20', rock: '#5a6ac8' },
  mann: { h: 1.78, haut: '#e2ae88', haar: '#3a2a1a', frisur: 'kurz', farbe: '#3a6ab0', hose: '#4a4a52', schuh: '#3a2a20' } };
/* Haltungen der Arme: je Seite { z: seitlich heben, x: nach vorn (negativ), ex: Ellbogen nach vorn/oben (negativ), ez: Ellbogen seitlich } */
const FIG_HALTUNG = {
  stehen: [{ z: .2, x: .04, ex: -.25 }, { z: .2, x: .04, ex: -.25 }],
  winken: [{ z: .12, x: .04, ex: -.2 }, { z: 2.55, x: .1, ez: .55 }],
  froh: [{ z: 2.35, x: -.2, ez: .3 }, { z: 2.35, x: -.2, ez: .3 }],
  aengstlich: [{ z: -.12, x: -.55, ex: -2.15 }, { z: -.12, x: -.55, ex: -2.15 }],
  zeigen: [{ z: .2, x: .04, ex: -.25 }, { z: 1.0, x: -.95, ex: -.05 }],
  hueften: [{ z: .75, x: .15, ez: -1.7 }, { z: .75, x: .15, ez: -1.7 }],
  angeln: [{ z: .05, x: -.75, ex: -.7 }, { z: .05, x: -.75, ex: -.7 }],
  sitzen: [{ z: .12, x: -.2, ex: -.6 }, { z: .12, x: -.2, ex: -.6 }],
  traurig: [{ z: .05, x: .1, ex: -.1 }, { z: .05, x: .1, ex: -.1 }],
  fahren: [{ z: .38, x: -.55, ex: -.55 }, { z: .38, x: -.55, ex: -.55 }],
  frieren: [{ z: -.3, x: -.5, ex: -1.75 }, { z: -.3, x: -.42, ex: -1.85 }] };
const FIG_GESICHT = { stehen: 'froh', winken: 'lachen', froh: 'lachen', aengstlich: 'angst', traurig: 'traurig', fahren: 'lachen', frieren: 'angst' };
function figurForm(H, art, t){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H), A = Object.assign({}, FIG_ART[art] || FIG_ART.junge);
  ['haut', 'haar', 'frisur', 'farbe', 'hose', 'schuh', 'rock'].forEach(k => { if(t[k]) A[k] = t[k]; });
  const h = A.h, kind = !!A.kind, winter = t.kleidung === 'winter', haltung = FIG_HALTUNG[t.haltung] ? t.haltung : (t.haelt === 'angel' ? 'angeln' : 'stehen');
  const gesicht = t.gesicht || FIG_GESICHT[haltung] || 'froh', sitzt = haltung === 'sitzen', faehrt = haltung === 'fahren';
  const haut = H.farbe(A.haut, .75), haar = H.farbe(A.haar, .7), jacke = H.farbe(A.farbe, winter ? .55 : .8), hose = H.farbe(winter ? (t.hose || '#2c3448') : A.hose, .8);
  const schuh = H.farbe(winter ? '#3a2a22' : A.schuh, .6), weissStoff = H.farbe('#f6f6f6', .9), dunkel = ohne(H.farbe('#3a2418', .6));
  /* Maße */
  const R = kind ? .135 * h : .1 * h, bL = kind ? .35 * h : .44 * h, rL = kind ? .29 * h : .3 * h, rb = (kind ? .118 : .118) * h * (winter ? 1.12 : 1);
  const br = (kind ? .045 : .038) * h * (winter ? 1.15 : 1), ar = (kind ? .036 : .03) * h * (winter ? 1.2 : 1), la = (kind ? .165 : .18) * h;
  const huefte = bL, halsY = bL + rL, kopfY = halsY + (kind ? .02 : .035) * h + R * .92;
  const glied = (r1, r2, l, mat) => { const q = new T.Group(); q.add(H.netz(new T.CylinderGeometry(r1, r2, l, 14), mat, 0, -l / 2, 0)); q.add(kugel(r1, mat, 0, 0, 0)); return q; };
  const koerper = new T.Group(); g.add(koerper);
  /* Beine mit Knie und Schuhen */
  const schuhH = br * 1.1, lb = (huefte - schuhH) / 2, bx = rb * .42, fuesse = [];
  [-1, 1].forEach(s => { const o = glied(br, br * .92, lb, hose); o.position.set(s * bx, huefte, 0); koerper.add(o);
    const u = glied(br * .92, br * .85, lb, hose); u.position.y = -lb; o.add(u);
    const fuss = kugel(br * 1.25, schuh, 0, -lb - schuhH * .35, br * .55, 1.05, .75, 1.75); u.add(fuss); fuesse.push(fuss);
    if(winter) u.add(H.netz(new T.CylinderGeometry(br * 1.12, br * 1.12, lb * .5, 14), schuh, 0, -lb * .78, 0));
    if(sitzt){ o.rotation.x = -1.45; u.rotation.x = t.sitz ? 1.45 : .12; }
    if(faehrt){ o.rotation.x = -.6; u.rotation.x = 1.0; fuss.rotation.x = -.4; } });
  /* Rumpf: Jacke oder Oberteil (Drehkörper) */
  const P = (x, y) => new T.Vector2(x, y), prof = [P(.001, -.02 * rL), P(rb * .86, -.02 * rL), P(rb * .95, .3 * rL), P(rb * .93, .6 * rL), P(rb, .84 * rL), P(rb * .78, .97 * rL), P(rb * .3, rL), P(.001, rL)];
  const rumpf = H.netz(new T.LatheGeometry(prof, 24), jacke, 0, huefte, 0); rumpf.scale.z = winter ? .82 : .72; koerper.add(rumpf);
  if(A.rock && !winter && !sitzt){ const rk = H.netz(new T.CylinderGeometry(rb * .9, rb * 1.45, bL * .5, 22), H.farbe(A.rock, .8), 0, huefte - bL * .22, 0); rk.scale.z = .8; koerper.add(rk); }
  if(winter){ koerper.add(ohne(H.netz(new T.BoxGeometry(.012 * h, rL * .82, .01 * h), H.farbe('#d8d8d8', .3, { metalness: .5 }), 0, huefte + rL * .45, rb * .83)));
    const bund = H.netz(new T.CylinderGeometry(rb * .95, rb * .92, rL * .1, 22), H.farbe(A.farbe, .5), 0, huefte + rL * .02, 0); bund.scale.z = .84; koerper.add(bund); }
  /* Hals und Kopf */
  koerper.add(H.netz(new T.CylinderGeometry(R * .32, R * .36, (kind ? .05 : .07) * h, 12), haut, 0, halsY + .01 * h, 0));
  const kopf = new T.Group(); kopf.position.set(0, kopfY, 0); koerper.add(kopf);
  kopf.add(kugel(R, haut, 0, 0, 0, 1, .97, .95));
  [-1, 1].forEach(s => { kopf.add(kugel(R * .17, haut, s * R * .97, -R * .05, 0, .55, 1, .8));
    auge(kopf, s * R * .36, R * .02, R * .8, R * .2);
    const braue = ohne(H.netz(new T.BoxGeometry(R * .26, R * .05, R * .06), H.farbe(A.haar, .6), s * R * .37, R * .3, R * .88));
    braue.rotation.z = gesicht === 'angst' || gesicht === 'traurig' ? -s * .38 : s * .12; kopf.add(braue);
    kopf.add(kugel(R * .14, ohne(H.farbe('#f29a98', .8)), s * R * .55, -R * .25, R * .75, 1, .62, .4)); });
  kopf.add(kugel(R * .1, haut, 0, -R * .1, R * .96, 1, .85, 1));
  const mundMat = ohne(H.farbe('#9a2a2a', .6));
  if(gesicht === 'angst' || gesicht === 'staunen') kopf.add(kugel(R * .09, mundMat, 0, -R * .4, R * .89, 1, 1.25, .5));
  else { const lachen = gesicht === 'lachen', bog = ohne(H.netz(new T.TorusGeometry(R * (lachen ? .22 : .18), R * .035, 6, 18, Math.PI), mundMat, 0, -R * (gesicht === 'traurig' ? .48 : .36), R * .9));
    if(gesicht !== 'traurig') bog.rotation.z = Math.PI; bog.rotation.x = -.25; kopf.add(bog);
    if(lachen){ const zahn = ohne(H.netz(new T.CircleGeometry(R * .2, 16, Math.PI, Math.PI), H.farbe('#ffffff', .5), 0, -R * .36, R * .905)); zahn.rotation.x = -.25; kopf.add(zahn); } }
  /* Haare */
  const kappe = (r, bis, start, laenge) => new T.SphereGeometry(r, 26, 16, start || 0, laenge || Math.PI * 2, 0, bis);
  if(A.frisur !== 'glatze'){
    const oben = H.netz(kappe(R * 1.07, Math.PI * .44), haar, 0, R * .02, -R * .02); oben.rotation.x = -.12; kopf.add(oben);
    kopf.add(H.netz(kappe(R * 1.06, Math.PI * (A.frisur === 'kurz' ? .6 : .75), Math.PI, Math.PI), haar, 0, 0, 0));
    if(!winter) [-.5, -.18, .16, .48].forEach((x, i) => kopf.add(kugel(R * .2, haar, x * R, R * (.66 + (i % 2) * .05), R * .72, 1.2, .75, .7)));
    if(A.frisur === 'zoepfe') [-1, 1].forEach(s => { kopf.add(kugel(R * .1, H.farbe(t.band || '#ff6a8a', .6), s * R * 1.02, -R * .2, -R * .25));
      kopf.add(kugel(R * .2, haar, s * R * 1.08, -R * .55, -R * .28, .85, 1.6, .85)); });
    if(A.frisur === 'pferdeschwanz'){ kopf.add(kugel(R * .1, H.farbe(t.band || '#ff6a8a', .6), 0, R * .25, -R * 1.02)); kopf.add(kugel(R * .24, haar, 0, -R * .2, -R * 1.12, .8, 1.7, .8)); }
    if(A.frisur === 'lang'){ kopf.add(kugel(R * .95, haar, 0, -R * .75, -R * .35, 1.08, 1.25, .55)); [-1, 1].forEach(s => kopf.add(kugel(R * .3, haar, s * R * .88, -R * .55, -R * .05, .6, 1.5, .8))); } }
  /* Wintermütze und Schal */
  if(winter || t.muetze){ const mf = t.muetze || A.farbe, mz = H.farbe(mf, .9);
    kopf.add(H.netz(kappe(R * 1.13, 1.22), mz, 0, R * .02, -R * .02));
    const rand = H.netz(new T.TorusGeometry(R * 1.05, R * .15, 10, 28), weissStoff, 0, R * .4, -R * .02); rand.rotation.x = Math.PI / 2 - .12; kopf.add(rand);
    kopf.add(kugel(R * .3, weissStoff, 0, R * 1.18, -R * .04)); }
  if(winter){ const sf = H.farbe(t.schal || '#f4f4f4', .9), schal = H.netz(new T.TorusGeometry(R * .48, R * .17, 10, 22), sf, 0, halsY + .005 * h, R * .03); schal.rotation.x = Math.PI / 2; schal.scale.y = .85; koerper.add(schal);
    const ende = H.netz(new T.BoxGeometry(R * .28, rL * .42, R * .1), sf, rb * .35, halsY - rL * .2, rb * .75); ende.rotation.z = .12; koerper.add(ende); }
  /* Arme mit Ellbogen und Händen (Fäustlinge im Winter) */
  const haltungArme = FIG_HALTUNG[haltung], haende = [];
  [-1, 1].forEach((s, i) => { const hw = haltungArme[i], schulter = new T.Group(); schulter.position.set(s * rb * .97, halsY - rL * .12, 0); koerper.add(schulter);
    const o = glied(ar, ar * .92, la, jacke); schulter.add(o); o.rotation.z = s * hw.z; o.rotation.x = hw.x || 0;
    const u = glied(ar * .92, ar * .85, la, t.kurzarm && !winter ? haut : jacke); u.position.y = -la; o.add(u); u.rotation.x = hw.ex || 0; u.rotation.z = s * (hw.ez || 0);
    if(t.kurzarm && !winter) o.add(kugel(ar * 1.1, jacke, 0, -la * .25, 0, 1, 1.4, 1));
    const hand = kugel(ar * 1.15, winter ? H.farbe(t.schal || '#e8e8e8', .9) : haut, 0, -la - ar * .9, 0); u.add(hand); haende.push(hand); });
  if(haltung === 'aengstlich' || haltung === 'traurig') kopf.rotation.x = .18; if(haltung === 'froh') kopf.rotation.x = -.12;
  kopf.rotation.y = (t.blick || 0) * .5;
  /* Sitzen: auf dem Boden oder Steg, Beine nach vorn */
  if(sitzt){ const sitzH = t.sitz ? lb + schuhH * .5 : br * 1.1; koerper.position.y = sitzH - huefte;
    if(t.sitz){ const stoffS = H.farbe(t.sitzfarbe || '#2f6a9a', .8), rohr = H.farbe('#8a9096', .4, { metalness: .5 }), sy = sitzH - br * .9;
      g.add(H.netz(new T.BoxGeometry(rb * 2.1, .025, rb * 1.7), stoffS, 0, sy, -rb * .3));
      [-1, 1].forEach(s => { [-1, 1].forEach(q => { const bein = H.netz(new T.CylinderGeometry(.012, .012, sy * 1.15, 6), rohr, s * rb * .95, sy / 2, -rb * .3); bein.rotation.x = q * .5; g.add(bein); }); }); } }
  if(faehrt){ koerper.position.y = -lb * .28; koerper.rotation.x = .12; }
  /* Ski unter den Füßen und Stöcke in den Händen */
  if(t.ski && !sitzt){ g.updateMatrixWorld(true); const skiM = H.farbe(t.skifarbe || '#e03a2a', .35), stock = H.farbe('#3a3a3a', .4, { metalness: .4 }), L = kind ? .95 : 1.55;
    [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(br * 1.7, .022, L), skiM, s * bx, .012, L * .08));
      const spitze = H.netz(new T.BoxGeometry(br * 1.7, .022, .12), skiM, s * bx, .035, L * .58 + .04); spitze.rotation.x = -.5; g.add(spitze); });
    koerper.position.y += .025;
    haende.forEach((hd, i) => { const a = new T.Vector3(); hd.getWorldPosition(a); g.worldToLocal(a); if(a.y > halsY - rL * .25) return; const s = i ? 1 : -1, b = new T.Vector3(a.x + s * .16, .02, a.z + (faehrt ? -.45 : .18));
      const l = a.distanceTo(b), st = H.netz(new T.CylinderGeometry(.012, .012, l, 6), stock, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.add(st);
      g.add(H.netz(new T.TorusGeometry(.04, .008, 6, 14), stock, b.x, .1, b.z).rotateX(Math.PI / 2)); }); }
  if(t.haelt){ g.updateMatrixWorld(true); const a = new T.Vector3(), b = new T.Vector3(); haende[0].getWorldPosition(a); haende[1].getWorldPosition(b); g.worldToLocal(a); g.worldToLocal(b);
    if(t.haelt === 'angel'){ const anLand = t._wasser === undefined, griff = a.clone().add(b).multiplyScalar(.5), spitze = griff.clone().add(anLand ? new T.Vector3(.35, 1.5, -.25) : new T.Vector3(0, 1.25, 1.9)), rute = H.farbe('#2a2a2a', .4);
      const l = griff.distanceTo(spitze), st = H.netz(new T.CylinderGeometry(.012, .028, l, 8), rute, (griff.x + spitze.x) / 2, (griff.y + spitze.y) / 2, (griff.z + spitze.z) / 2);
      st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), spitze.clone().sub(griff).normalize()); g.add(st);
      g.add(H.netz(new T.CylinderGeometry(.05, .05, .06, 14), H.farbe('#b0b4b8', .3, { metalness: .6 }), griff.x, griff.y - .03, griff.z + .2).rotateZ(Math.PI / 2));
      if(anLand){ g.add(H.netz(new T.CylinderGeometry(.004, .004, .35, 4), tierHilfen(H).ohne(H.farbe('#f4f4f4', .5)), spitze.x, spitze.y - .175, spitze.z, false)); g.add(kugel(.045, H.farbe('#e0302a', .4), spitze.x, spitze.y - .36, spitze.z)); }
      else { const wy = t._wasser, sl = spitze.y - wy, schnur = H.netz(new T.CylinderGeometry(.004, .004, sl, 4), tierHilfen(H).ohne(H.farbe('#f4f4f4', .5)), spitze.x, wy + sl / 2, spitze.z, false); g.add(schnur);
      const pose = new T.Group(); pose.position.set(spitze.x, wy + .03, spitze.z); g.add(pose); g.userData.pose = pose;
      pose.add(kugel(.055, H.farbe('#e0302a', .4), 0, .02, 0)); pose.add(kugel(.05, H.farbe('#ffffff', .4), 0, -.02, 0, 1, .6, 1));
      const ring = tierHilfen(H).ohne(H.netz(new T.TorusGeometry(.14, .01, 6, 24), H.farbe('#e8f4fa', .3), 0, -.03, 0, false)); ring.rotation.x = Math.PI / 2; pose.add(ring);
      }
      const zone = new T.Mesh(new T.CylinderGeometry(.3, .3, l, 8), new T.MeshBasicMaterial({ visible: false })); zone.position.copy(st.position); zone.quaternion.copy(st.quaternion); g.add(zone); }
    else if(TEILE[t.haelt] && TEILE[t.haelt].bauen){ const ding = TEILE[t.haelt].bauen(H, {}); ding.scale.multiplyScalar(.55); ding.position.set(b.x, b.y - .3, b.z + .05); g.add(ding); } }
  g.traverse(k => { if(k.isMesh && k.material && k.material.visible !== false){ k.castShadow = true; k.receiveShadow = true; } });
  return g; }

/* Kurze Bewegung nur als Antwort auf Antippen (keine Eigenbewegung) */
function huepfen(o){ const y0 = o.position.y, s0 = o.scale.x, t0 = performance.now();
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / 480); o.position.y = y0 + Math.sin(f * Math.PI) * .5; o.scale.setScalar(s0 * (.25 + .75 * Math.min(1, f * 1.7))); dreiZeichnen();
    if(f < 1) requestAnimationFrame(schritt); else { o.position.y = y0; o.scale.setScalar(s0); dreiZeichnen(); } }; schritt(); }
function wackeln(o){ if(o.userData.wackelt) return; o.userData.wackelt = true; const r0 = o.rotation.z, y0 = o.position.y, t0 = performance.now();
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / 420); o.rotation.z = r0 + Math.sin(f * Math.PI * 4) * .07 * (1 - f); o.position.y = y0 + Math.sin(f * Math.PI) * .08; dreiZeichnen();
    if(f < 1) requestAnimationFrame(schritt); else { o.rotation.z = r0; o.position.y = y0; o.userData.wackelt = false; dreiZeichnen(); } }; schritt(); }
/* ===================== ZUGLASCHEN (Mechaniken) =====================
   CONFIG je Seite: buehne.lasche = tag-nacht | fang | skifahrer | schnee | wind
   Die Lasche links am Bildrand ziehen (nach unten); am Ende gibt es einen Stern. */
const LASCHEN = { 'tag-nacht': 'Tag und Nacht', fang: 'Fisch an der Angel einholen (See, eine Figur mit haelt: angel)', skifahrer: 'Skifahrer den Hang hinunter (Skipiste)', schnee: 'Schneefall stärker werden lassen', wind: 'Wind stärker werden lassen (See)' };
function laschenIcon(art){ if(art === 'tag-nacht') return `<g class="licon">${sonneIcon}</g>`;
  if(art === 'schnee') return Li('M0 -14V14M-12 -7L12 7M-12 7L12 -7', '#7ab0e0', 4) + Li('M0 -14V14M-12 -7L12 7M-12 7L12 -7', O, 1.5);
  if(art === 'wind') return Li('M-14 -6H8A5 5 0 1 0 3 -11M-14 4H12A5 5 0 1 1 7 9', O, 3);
  if(art === 'fang') return P('M-12 0Q-2 -10 9 0Q-2 10 -12 0ZM9 0L15 -6L15 6Z', '#e8962e', O, 2);
  return Li('M0 -14V14M-6 8L0 14L6 8', O, 3); }
function buehneVorn(cfg){ if(!cfg.lasche || !LASCHEN[cfg.lasche]) return '';
  return `${R(24,80,14,330,'#5a4030',O,2,7)}<g class="lasche bedien">${G(31,112,1,laschenGriff(laschenIcon(cfg.lasche),58,100))}</g>`; }
function mechanikBauen(H, z, cfg){ const T = H.T, art = cfg.lasche; if(!art) return;
  if(art === 'tag-nacht'){ const s0 = z.sonne.intensity, h0 = z.hemi.intensity, b0 = z.belichtung, bg = z.szene.background, nachtBg = new T.Color('#0f1838'), f0 = z.szene.fog.color.clone(), fN = new T.Color('#141c3a'), c0 = z.sonne.color.clone(), cN = new T.Color('#9fb4ff');
    const sp = []; for(let i = 0; i < 400; i++){ const a = H.zufall() * Math.PI * 2, b = .12 + H.zufall() * 1.3; sp.push(Math.cos(a) * Math.cos(b) * 190, Math.sin(b) * 190, Math.sin(a) * Math.cos(b) * 190); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); const sterne = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false, toneMapped: false, transparent: true, opacity: 0 })); z.szene.add(sterne);
    const mond = H.netz(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: '#fff6d8', transparent: true, opacity: 0, fog: false, toneMapped: false }), -30, 46, -120, false); z.szene.add(mond);
    z.mechanik = v => { z.sonne.intensity = s0 * (1 - .8 * v); z.sonne.color.copy(c0).lerp(cN, v); z.hemi.intensity = h0 * (1 - .5 * v); z.belichtung = b0 * (1 - .42 * v);
      z.szene.background = v > .5 ? nachtBg : bg; z.szene.fog.color.copy(f0).lerp(fN, v); sterne.material.opacity = Math.max(0, v * 1.8 - .7); mond.material.opacity = Math.max(0, v * 1.8 - .6);
      (z.fenster || []).forEach(m => m.emissiveIntensity = .25 + 1.5 * Math.max(0, v - .3));
      (z.himmelM || []).forEach(m => { if(!m.userData.c0) m.userData.c0 = m.color.clone(); m.color.copy(m.userData.c0).lerp(new T.Color('#141a3a'), v); });
      if(z.trickLicht){ if(z.tl0 === undefined) z.tl0 = z.trickLicht.intensity; z.trickLicht.intensity = z.tl0 * (1 - .6 * v); } }; }
  if(art === 'wind' && z.wind){ const w0 = cfg.wetter === 'wind' ? .7 : 0; z.mechanik = v => z.wind(w0 + (1 - w0) * v); }
  if(art === 'schnee'){ const ps = [], cv = document.createElement('canvas'); cv.width = cv.height = 32; const cx = cv.getContext('2d'), gr0 = cx.createRadialGradient(16, 16, 2, 16, 16, 15); gr0.addColorStop(0, 'rgba(255,255,255,1)'); gr0.addColorStop(.6, 'rgba(255,255,255,.9)'); gr0.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr0; cx.fillRect(0, 0, 32, 32); const flocke = new T.CanvasTexture(cv);
    [[3200, .09], [900, .18]].forEach(([anz, gr]) => { const sp = []; for(let i = 0; i < anz; i++) sp.push(-12 + H.zufall() * 24, H.zufall() * 8, -8 + H.zufall() * 18);
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); const pt = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: gr, map: flocke, transparent: true, opacity: 0, depthWrite: false })); ps.push(pt); z.szene.add(pt); });
    const nah = z.szene.fog.near, fern = z.szene.fog.far; z.mechanik = v => { ps.forEach(pt => pt.material.opacity = .95 * v); z.szene.fog.near = nah * (1 - .6 * v); z.szene.fog.far = fern * (1 - .55 * v); }; }
  if(art === 'fang'){ const alle = Object.values(z.teile).filter(e => e.o.userData.pose), halter = alle.find(e => /junge|maedchen/.test(e.t.teil)) || alle[0]; if(!halter) return;
    const fisch = TEILE.karpfen.bauen(H, {}); fisch.scale.multiplyScalar(.7); fisch.traverse(k => { if(k.isMesh && k.geometry.type === 'TorusGeometry') k.visible = false; }); fisch.visible = false; z.szene.add(fisch);
    const p = new T.Vector3(); halter.o.updateMatrixWorld(true); halter.o.userData.pose.getWorldPosition(p); const wy = z.wasserY === undefined ? 0 : z.wasserY;
    z.mechanik = v => { fisch.visible = v > .04; fisch.position.set(p.x, wy - .9 + v * 1.2, p.z); fisch.rotation.set(0, v * 1.5, 0); halter.o.userData.pose.visible = v < .5; }; }
  if(art === 'skifahrer'){ const f = figurForm(H, 'junge', { kleidung: 'winter', farbe: '#8a3ad0', ski: true, haltung: 'fahren' }), hf = z.hoehe || (() => 0); z.szene.add(f);
    const weg = v => { const zz = -7 + v * 9, x = .25 + Math.sin(v * Math.PI * 2) * 1.3; return [x, zz]; };
    z.mechanik = v => { const [x, zz] = weg(v), [x2, z2] = weg(Math.min(1, v + .02)); f.position.set(x, hf(x, zz), zz); f.rotation.y = Math.atan2(x2 - x, z2 - zz) * .8; }; }
  if(z.mechanik) z.mechanik(0); }

/* Deckelbild: die erste Bühne des Buchs als Standbild */
function deckelDrei(rahmen, sz, cfg){ dreiStart().then(() => { if(!rahmen.isConnected) return;
  let z = DR.szenen[sz]; if(!z){ if(!DREI[sz]) DREI[sz] = buehneSzene(sz, cfg); z = DREI[sz].bauen(); if(TRICK) zeichentrick(z); DR.szenen[sz] = z; }
  const malen = () => { const r = DR.renderer, alt = r.getSize(new DR.T.Vector2()), k = z.kamera.clone(); k.aspect = 1; k.fov = 44; k.updateProjectionMatrix();
    r.setSize(640, 640, false); r.toneMappingExposure = z.belichtung !== undefined ? z.belichtung : 1; (DR.effekt || r).render(z.szene, k);
    const bild = r.domElement.toDataURL('image/jpeg', .85); if(alt.x > 2) r.setSize(alt.x, alt.y, false);
    rahmen.innerHTML = '<img alt="" src="' + bild + '" style="width:100%;height:100%;object-fit:cover;display:block">'; };
  malen(); setTimeout(malen, 900); }); }

/* ---------- Eine Seite aus der Bühnen-Angabe der KI ---------- */
function buehneSzene(sz, cfg){ return {
  bauen(){ const B = BUEHNEN[cfg.ort] || BUEHNEN.see, z = B.bauen(cfg), H = dreiHilfen(), T = H.T; z.name = sz; z.teile = {};
    const belegt = {};
    (cfg.teile || []).forEach((t, i) => { const d = TEILE[t.teil], pl = t.platz || t.versteckt, p = z.plaetze[pl]; if(!d || !p){ console.warn('Baukasten: unbekannt', t); return; }
      if(t.haelt === 'angel' && z.wasserY !== undefined && !t.anLand) t = Object.assign({}, t, { _wasser: z.wasserY - p.y });
      const o = d.art === 'figur' ? (t.echt ? figurTeil(H, d, t) : figurForm(H, d.key, t)) : d.bauen(H, cfg); if(!o) return;
      /* mehrere Teile auf einem Platz: nebeneinander stellen */
      const n = belegt[pl] || 0; belegt[pl] = n + 1; const zurMitte = p.x > 0 ? -1 : 1; const ab = n ? zurMitte * (n % 2 ? .6 : -.6) * Math.ceil(n / 2) : 0;
      const nx = p.x + Math.cos(p.dreh) * ab, nz = p.z - Math.sin(p.dreh) * ab, hf = z.hoehe || (() => 0);
      o.position.set(nx, p.y + hf(nx, nz) - hf(p.x, p.z), nz); o.rotation.y = p.dreh + (t.drehen || 0);
      if(d.art !== 'figur' && t.groesse) o.scale.multiplyScalar(t.groesse);
      const id = 't' + i; o.userData.id = id; z.ziele.push(o); z.szene.add(o);
      z.teile[id] = { o, t, sichtbar: !t.versteckt }; if(t.versteckt) o.visible = false;
      if(t.haltung === 'fahren' && t.ski){ const spur = tierHilfen(H).ohne(H.farbe('#c4d2e2', .9)); for(let q = 1; q < 22; q++){ const sz2 = nz - q * .22, sx2 = nx + Math.sin(q * .35) * .25 * q / 10;
        [-1, 1].forEach(sg => { const st = H.netz(new T.BoxGeometry(.06, .012, .24), spur, sx2 + sg * .08, hf(sx2, sz2) + .012, sz2, false); z.szene.add(st); }); } } });
    /* Kamera so weit heranfahren, dass alle Teile der Seite das Bild gut füllen (cfg.nah: false schaltet das ab) */
    if(cfg.nah !== false){ z.szene.updateMatrixWorld(true); const k = z.kamera, ziel = new T.Vector3(), ecken = [];
      k.getWorldDirection(ziel); Object.values(z.teile).forEach(e => { const fa = FIG_ART[e.t.teil], q = e.o.position, sk = e.o.scale.y; let b;
        if(fa){ const sitzt = e.t.haltung === 'sitzen' ? .72 : 1; b = new T.Box3(new T.Vector3(q.x - .3 * sk, q.y, q.z - .3 * sk), new T.Vector3(q.x + .3 * sk, q.y + fa.h * sk * sitzt * 1.04, q.z + .3 * sk)); } else b = new T.Box3().setFromObject(e.o); if(b.isEmpty()) return;
        [b.min.x, b.max.x].forEach(x => [b.min.y, b.max.y].forEach(y => [b.min.z, b.max.z].forEach(zz => { const v = new T.Vector3(x, y, zz); v.rand = fa ? 1 : 1.16; ecken.push(v); }))); });
      const passt = () => { k.updateMatrixWorld(true); return ecken.every(v => { const p = v.clone().project(k); return p.z < 1 && Math.abs(p.x) < .8 * v.rand && p.y < .78 * v.rand && p.y > -.9 * Math.min(1.08, v.rand); }); };
      /* erst seitlich mittig ausrichten (höchstens 1,2 m), dann heran- oder zurückfahren */
      if(ecken.length){ const rechts = new T.Vector3().setFromMatrixColumn(k.matrixWorld, 0); rechts.y = 0; rechts.normalize(); const mitte = new T.Vector3(); ecken.forEach(v => mitte.add(v)); mitte.multiplyScalar(1 / ecken.length); let weg = 0;
        for(let i = 0; i < 6; i++){ k.updateMatrixWorld(true); let lo = 9, hi = -9; ecken.forEach(v => { const p = v.clone().project(k); lo = Math.min(lo, p.x); hi = Math.max(hi, p.x); });
          const d = T.MathUtils.clamp((lo + hi) / 2 * k.position.distanceTo(mitte) * .35, -1.2 - weg, 1.2 - weg); weg += d; k.position.addScaledVector(rechts, d); } }
      if(ecken.length && !passt()){ let n = 0; while(n < 30 && !passt()){ k.position.addScaledVector(ziel, -.1); n++; } }
      else if(ecken.length){ let n = 0; while(n < 22){ k.position.addScaledVector(ziel, .1); if(!passt()){ k.position.addScaledVector(ziel, -.1); break; } n++; } k.updateMatrixWorld(true); } }
    mechanikBauen(H, z, cfg);
    /* Figuren schauen einander an (halb zur Kamera, damit das Gesicht sichtbar bleibt) */
    Object.values(z.teile).forEach(e => { if(!e.t.schaut) return; const ziel = Object.values(z.teile).find(v => v.t.name === e.t.schaut); if(!ziel) return;
      const w = Math.atan2(ziel.o.position.x - e.o.position.x, ziel.o.position.z - e.o.position.z); e.o.rotation.y = w * .35; });
    return z; },
  init(api, z){
    const griff = api.q('.lasche'); z.fenster = []; z.szene.traverse(o => { if(o.isMesh && o.material && o.material.name === 'fenster' && z.fenster.indexOf(o.material) < 0) z.fenster.push(o.material); }); z.himmelM = []; z.szene.traverse(o => { if(o.isMesh && o.material && o.material.name === 'himmel' && z.himmelM.indexOf(o.material) < 0) z.himmelM.push(o.material); });
    if(griff && z.mechanik) lasche(griff, { achse: 'y', von: 0, bis: 250, aendern(v){ z.mechanik(v); if(cfg.lasche === 'tag-nacht'){ const i = api.q('.licon'); if(i) i.innerHTML = v > .5 ? mondIcon : sonneIcon; } dreiZeichnen(); },
      fertig(v){ if(v > .9){ api.fund('lasche'); if(cfg.lasche === 'fang') api.blase(300, 770, 'Ein Karpfen! Gut gezogen!', 2400); } } });
    z.tippen = id => { const e = z.teile[id]; if(!e) return;
      /* Was hier versteckt war, kommt hervor */
      const platz = e.t.platz; let neu = null;
      Object.keys(z.teile).forEach(k => { const v = z.teile[k]; if(!v.sichtbar && v.t.versteckt === platz){ v.sichtbar = true; v.o.visible = true; neu = k; } });
      const zeigen = neu ? z.teile[neu] : e, k = neu || id;
      if(neu) huepfen(zeigen.o); else wackeln(e.o);
      TON.klappe(); if(zeigen.t.sagt){ const kopfVon = e2 => { const fa = FIG_ART[e2.t.teil], o = e2.o; if(fa){ const sitzt = e2.t.haltung === 'sitzen' ? .72 : 1; return dreiPunkt(z, o.position.clone().add(new DR.T.Vector3(0, fa.h * o.scale.y * sitzt * .9, 0))); }
        const b = new DR.T.Box3().setFromObject(o); return dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, b.max.y - (b.max.y - b.min.y) * .08, (b.min.z + b.max.z) / 2)); };
      const p = kopfVon(zeigen), andere = Object.values(z.teile).filter(e2 => e2 !== zeigen && e2.o.visible && FIG_ART[e2.t.teil]).map(e2 => { const q = kopfVon(e2); return { x: q.x, y: q.y, r: 60, w: 10 }; }).concat([{ x: 520, y: 40, r: 70, w: 10 }]);
      setTimeout(() => api.blase(p.x, p.y, zeigen.t.sagt, 2800, andere), neu ? 380 : 0); }
      if(zeigen.t.sagt) api.fund(k); if(neu && e.t.sagt && !e.gefunden){ e.gefunden = true; api.fund(id); }
      if(z.glitzern) setTimeout(z.glitzern, 60);
      dreiZeichnen(); };
    /* Glitzern: zeigt, wo es noch einen Stern gibt (Dinge mit Sprechblase, Verstecke, Lasche) */
    z.glitzern = null;
    if(api.gefunden){ const stern = (x, y, k) => `<g class="glitzer f-${k}" transform="translate(${Math.round(x)} ${Math.round(y)})"><path d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" fill="#ffc21a" stroke="#5a3a10" stroke-width="2.5" stroke-linejoin="round"/></g>`;
      z.glitzern = () => { const v = api.q('.vorn'); if(!v || !z.halter || !z.halter.isConnected || AKTIV !== z) return; v.querySelectorAll('.glitzer').forEach(g => g.remove()); let h = '';
        Object.keys(z.teile).forEach(k => { const e = z.teile[k]; if(!e.o.visible) return;
          const versteckt = Object.values(z.teile).some(v2 => !v2.sichtbar && v2.t.versteckt === e.t.platz);
          if(!versteckt && !(e.t.sagt && !api.gefunden(k))) return;
          const b = new DR.T.Box3().setFromObject(e.o); if(b.isEmpty()) return; const fa = FIG_ART[e.t.teil];
          const oben = fa ? e.o.position.y + fa.h * e.o.scale.y * (e.t.haltung === 'sitzen' ? .72 : 1) : b.max.y;
          const p = dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, oben, (b.min.z + b.max.z) / 2));
          if(p.x < 10 || p.x > 590 || p.y < 10 || p.y > 790) return; h += stern(p.x + 26, Math.max(30, p.y - 6), k); });
        if(griff && z.mechanik && !api.gefunden('lasche')) h += stern(64, 70, 'lasche');
        v.insertAdjacentHTML('afterbegin', h); };
      setTimeout(z.glitzern, 160); }
  } }; }
function buehneFunde(cfg){ return (cfg.teile || []).filter(t => t.sagt && TEILE[t.teil]).length + (cfg.lasche && LASCHEN[cfg.lasche] ? 1 : 0); }

/* ===================== BÜHNE: BIBLIOTHEK =====================
   Große Kinder-Bücherei: hohe Regale an Rück- und Seitenwänden, Ausleihtheke mit Computer und Stempel,
   Leseecke mit rundem Teppich, Sitzsäcken und Kissen, Lesetreppe, Bücherwagen, Bilderbuch-Kiste, Globus, Leiter. */
function bibLampenStoff(H, farbe){ const m = H.farbe(farbe || '#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: .25 }); m.name = 'fenster'; return m; }
function bibBuecherwagen(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#3a8ad8', .6), dunkel = H.farbe('#2a5a9a', .6), rad = H.farbe('#333333', .5), chrom = H.farbe('#c8c8c8', .3, { metalness: .6 });
  [.18, .58].forEach(y => g.add(H.netz(new T.BoxGeometry(.9, .04, .42), holz, 0, y, 0)));
  [-1, 1].forEach(sx => g.add(H.netz(new T.BoxGeometry(.04, .78, .42), dunkel, sx * .45, .45, 0)));
  g.add(H.netz(new T.BoxGeometry(.9, .14, .04), dunkel, 0, .66, .19)); g.add(H.netz(new T.BoxGeometry(.9, .14, .04), dunkel, 0, .26, .19));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const r = H.netz(new T.CylinderGeometry(.06, .06, .04, 14), rad, sx * .38, .06, sz * .15); r.rotation.x = Math.PI / 2; r.rotation.z = Math.PI / 2; g.add(r); });
  const griff = H.netz(new T.CylinderGeometry(.018, .018, .5, 8), chrom, .52, .86, 0); griff.rotation.x = Math.PI / 2; g.add(griff);
  [-1, 1].forEach(sz => g.add(H.netz(new T.CylinderGeometry(.015, .015, .14, 6), chrom, .49, .8, sz * .2)));
  [.2, .6].forEach((y, k) => { let x = -.4; let i = k * 3; while(x < .4){ const bw = .05 + H.zufall() * .04, bh = .2 + H.zufall() * .1; const bu = H.netz(new T.BoxGeometry(bw, bh, .3), H.farbe(BUCHFARBEN[i % BUCHFARBEN.length], .7), x + bw / 2, y + .02 + bh / 2, -.02); if(H.zufall() < .15) bu.rotation.z = -.2; g.add(bu); x += bw + .008; i++; } });
  return g; }
function bibSitzsack(H, farbe){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = H.farbe(farbe || '#e8742a', .95);
  g.add(kugel(.42, m, 0, .26, 0, 1.05, .62, 1.05)); g.add(kugel(.3, m, 0, .5, -.16, 1.1, .9, .7)); g.add(kugel(.2, H.farbe('#ffffff', .9, { color: new T.Color(farbe || '#e8742a').lerp(new T.Color('#ffffff'), .3) }), 0, .46, .1, 1.2, .3, 1));
  return g; }
function bibKissen(H, farbe, muster){ const T = H.T, g = new T.Group(), tex = H.leinwand(128, 128, (c, b, h) => { c.fillStyle = farbe || '#e06a8a'; c.fillRect(0, 0, b, h); c.fillStyle = muster || '#ffe36a';
    c.beginPath(); for(let i = 0; i < 10; i++){ const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 20 : 46; c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; [[16, 16], [112, 16], [16, 112], [112, 112]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill(); }); });
  const { kugel } = tierHilfen(H); const k = kugel(.25, H.farbe('#ffffff', .95, { map: tex }), 0, .1, 0, 1, .38, 1); g.add(k);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(kugel(.05, H.farbe(farbe || '#e06a8a', .95), sx * .2, .1, sz * .2, 1, .6, 1))); return g; }
function bibStempel(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  g.add(H.netz(new T.BoxGeometry(.34, .04, .24), H.farbe('#2a4a8a', .6), .12, .02, 0)); g.add(H.netz(new T.BoxGeometry(.3, .015, .2), H.farbe('#4a2a8a', .9), .12, .045, 0));
  const s = new T.Group(); s.position.set(-.16, 0, .02); s.rotation.z = .12; g.add(s);
  s.add(H.netz(new T.BoxGeometry(.18, .04, .12), H.farbe('#4a2a8a', .7), 0, .02, 0)); s.add(H.netz(new T.BoxGeometry(.16, .05, .1), H.farbe('#c8a070', .7), 0, .065, 0));
  s.add(H.netz(new T.CylinderGeometry(.03, .04, .16, 12), H.farbe('#d8302a', .5), 0, .17, 0)); s.add(kugel(.07, H.farbe('#d8302a', .4), 0, .29, 0));
  const blatt = H.netz(new T.BoxGeometry(.2, .006, .26), H.farbe('#fffaf0', .9), .02, .003, .26); blatt.rotation.y = .2; g.add(blatt);
  const abdruck = H.netz(new T.CylinderGeometry(.045, .045, .004, 18), H.farbe('#4a2a8a', .8), .03, .008, .24); g.add(abdruck); return g; }
function bibAusweis(H){ const T = H.T, g = new T.Group(), tex = H.leinwand(256, 160, (c, b, h) => { c.fillStyle = '#ffe36a'; c.fillRect(0, 0, b, h); c.fillStyle = '#3a8ad8'; c.fillRect(0, 0, b, 34);
    c.fillStyle = '#ffffff'; c.fillRect(18, 48, 80, 96); c.fillStyle = '#f2c8a0'; c.beginPath(); c.arc(58, 88, 24, 0, Math.PI * 2); c.fill(); c.fillStyle = '#7a4a2a'; c.beginPath(); c.arc(58, 80, 25, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = '#3a9a4a'; c.fillRect(30, 118, 56, 26); c.fillStyle = '#222'; c.beginPath(); c.arc(50, 90, 3, 0, Math.PI * 2); c.arc(66, 90, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#c8402a'; for(let i = 0; i < 4; i++) c.fillRect(116, 58 + i * 22, 110 - i * 16, 9);
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(30, 17, 10, 0, Math.PI * 2); c.fill(); c.fillStyle = '#c8402a'; c.fillRect(46, 12, 60, 10); });
  const halter = H.farbe('#8a5a2a', .7); g.add(H.netz(new T.BoxGeometry(.3, .04, .14), halter, 0, .02, 0));
  const karte = new T.Group(); karte.position.set(0, .04, -.02); karte.rotation.x = -.25; g.add(karte);
  karte.add(H.netz(new T.BoxGeometry(.38, .24, .012), H.farbe('#ffe36a', .6), 0, .12, 0));
  karte.add(H.netz(new T.PlaneGeometry(.37, .23), new T.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, .12, .007, false));
  karte.add(H.netz(new T.CylinderGeometry(.012, .012, .02, 10), H.farbe('#c8c8c8', .3, { metalness: .6 }), .15, .21, .01).rotateX(Math.PI / 2)); return g; }
function bibLeselampe(H){ const T = H.T, g = new T.Group(), metall = H.farbe('#2a8a7a', .4, { metalness: .3 });
  g.add(H.netz(new T.CylinderGeometry(.2, .22, .04, 24), metall, 0, .02, 0)); g.add(H.netz(new T.CylinderGeometry(.02, .02, 1.3, 8), metall, 0, .67, 0));
  const arm = H.netz(new T.CylinderGeometry(.018, .018, .4, 8), metall, .14, 1.38, 0); arm.rotation.z = -1.0; g.add(arm);
  const schirm = H.netz(new T.CylinderGeometry(.1, .24, .26, 24, 1, true), H.farbe('#ffd030', .6, { side: T.DoubleSide }), .32, 1.42, 0); schirm.rotation.z = -.35; g.add(schirm);
  g.add(H.netz(new T.SphereGeometry(.08, 14, 10), bibLampenStoff(H), .34, 1.35, 0, false)); return g; }
function bibBilderbuchKiste(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#e0a020', .7), rand = H.farbe('#c8402a', .6);
  g.add(H.netz(new T.BoxGeometry(.8, .06, .5), holz, 0, .1, 0));
  [-1, 1].forEach(sg => { g.add(H.netz(new T.BoxGeometry(.8, .34, .04), holz, 0, .24, sg * .23)); g.add(H.netz(new T.BoxGeometry(.04, .34, .5), holz, sg * .38, .24, 0)); });
  g.add(H.netz(new T.BoxGeometry(.84, .05, .05), rand, 0, .42, .24)); g.add(H.netz(new T.BoxGeometry(.84, .05, .05), rand, 0, .42, -.24));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const r = H.netz(new T.CylinderGeometry(.04, .04, .03, 12), H.farbe('#333', .5), sx * .32, .04, sz * .18); r.rotation.z = Math.PI / 2; g.add(r); });
  const bilder = [(c, b, h) => { c.fillStyle = '#3a9ad8'; c.fillRect(0, 0, b, h); c.fillStyle = '#ffd030'; c.beginPath(); c.arc(b * .7, h * .3, 22, 0, Math.PI * 2); c.fill(); c.fillStyle = '#5ab84a'; c.fillRect(0, h * .7, b, h * .3); },
    (c, b, h) => { c.fillStyle = '#ffe0a0'; c.fillRect(0, 0, b, h); c.fillStyle = '#e8742a'; c.beginPath(); c.arc(b / 2, h * .55, 40, 0, Math.PI * 2); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.arc(b * .42, h * .5, 5, 0, Math.PI * 2); c.arc(b * .58, h * .5, 5, 0, Math.PI * 2); c.fill(); },
    (c, b, h) => { c.fillStyle = '#1a2a6a'; c.fillRect(0, 0, b, h); c.fillStyle = '#fff6a0'; c.beginPath(); c.arc(b * .35, h * .35, 26, 0, Math.PI * 2); c.fill(); c.fillStyle = '#1a2a6a'; c.beginPath(); c.arc(b * .45, h * .3, 22, 0, Math.PI * 2); c.fill(); c.fillStyle = '#ffffff'; [[90, 30], [100, 110], [40, 120]].forEach(([x, y]) => c.fillRect(x, y, 5, 5)); },
    (c, b, h) => { c.fillStyle = '#f4a0c0'; c.fillRect(0, 0, b, h); c.fillStyle = '#c8402a'; c.fillRect(b * .3, h * .45, b * .4, h * .3); c.fillStyle = '#5a3a2a'; c.beginPath(); c.moveTo(b * .25, h * .47); c.lineTo(b / 2, h * .22); c.lineTo(b * .75, h * .47); c.fill(); }];
  bilder.forEach((malen, i) => { const b = new T.Group(); b.position.set(-.27 + i * .18, .12, -.12 + (i % 2) * .1); b.rotation.x = -.35; b.rotation.y = (i - 1.5) * .12; g.add(b);
    b.add(H.netz(new T.BoxGeometry(.22, .3, .03), H.farbe(BUCHFARBEN[i * 2], .7), 0, .15, 0)); b.add(H.netz(new T.PlaneGeometry(.2, .28), new T.MeshBasicMaterial({ map: H.leinwand(128, 168, malen), toneMapped: false }), 0, .15, .016, false)); });
  return g; }
function bibLeiter(H, hoehe){ const T = H.T, g = new T.Group(), h = hoehe || 1.1, holz = H.farbe('#b0703a', .7);
  [-1, 1].forEach(sx => { const h1 = H.netz(new T.BoxGeometry(.05, h, .05), holz, sx * .22, h / 2, .14); h1.rotation.x = -.14; g.add(h1); const h2 = H.netz(new T.BoxGeometry(.05, h, .05), holz, sx * .22, h / 2, -.14); h2.rotation.x = .14; g.add(h2); });
  const stufen = Math.round(h / .3); for(let i = 1; i <= stufen; i++){ const y = i * h / (stufen + .4), tf = (1 - y / h) * .14 + .02; g.add(H.netz(new T.BoxGeometry(.5, .04, tf * 2 + .1), H.farbe('#d8a060', .7), 0, y, tf * .3)); }
  g.add(H.netz(new T.BoxGeometry(.52, .05, .22), H.farbe('#3a9a4a', .6), 0, h - .02, 0)); return g; }
function bibAnlehnLeiter(H, laenge){ const T = H.T, g = new T.Group(), holz = H.farbe('#b0703a', .7);
  [-1, 1].forEach(sx => g.add(H.netz(new T.BoxGeometry(.05, laenge, .05), holz, sx * .2, laenge / 2, 0)));
  for(let y = .3; y < laenge - .1; y += .32) g.add(H.netz(new T.CylinderGeometry(.018, .018, .4, 8), holz, 0, y, 0).rotateZ(Math.PI / 2));
  [-1, 1].forEach(sx => { const r = H.netz(new T.CylinderGeometry(.04, .04, .03, 12), H.farbe('#333', .5), sx * .2, .04, 0); r.rotation.z = Math.PI / 2; g.add(r); }); return g; }
function bibRundTeppich(H, r, farbe, ring){ const T = H.T, tex = H.leinwand(256, 256, (c, b, h) => { c.fillStyle = farbe; c.fillRect(0, 0, b, h);
    [[110, ring], [80, '#ffffff'], [55, ring], [30, '#ffe36a']].forEach(([rr, f]) => { c.strokeStyle = f; c.lineWidth = 10; c.beginPath(); c.arc(128, 128, rr, 0, Math.PI * 2); c.stroke(); }); });
  const m = H.netz(new T.CircleGeometry(r, 40), H.farbe('#ffffff', 1, { map: tex }), 0, .014, 0, false); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; }
function bibPoster(H, art){ return (c, b, h) => { c.fillStyle = ['#bfe4f8', '#fff0c0', '#d8f0c8', '#1a2a6a'][art]; c.fillRect(0, 0, b, h);
  if(art === 0){ c.fillStyle = '#3a6ac8'; c.beginPath(); c.ellipse(b * .45, h * .55, b * .3, h * .17, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(b * .72, h * .55); c.lineTo(b * .92, h * .4); c.lineTo(b * .92, h * .7); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(b * .3, h * .5, 7, 0, Math.PI * 2); c.fill(); c.fillStyle = '#8ac8f0'; [[.4, .3], [.45, .22], [.5, .3]].forEach(([x, y]) => { c.beginPath(); c.arc(b * x, h * y, 9, 0, Math.PI * 2); c.fill(); }); }
  if(art === 1){ c.fillStyle = '#7a4a2a'; c.fillRect(b * .44, h * .5, b * .12, h * .38); c.fillStyle = '#3a9a4a'; [[.5, .35, .26], [.32, .45, .17], [.68, .45, .17]].forEach(([x, y, r]) => { c.beginPath(); c.arc(b * x, h * y, b * r, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = '#d8302a'; [[.42, .3], [.6, .4], [.36, .5], [.55, .22]].forEach(([x, y]) => { c.beginPath(); c.arc(b * x, h * y, 8, 0, Math.PI * 2); c.fill(); }); }
  if(art === 2){ c.fillStyle = '#e06a8a'; for(let i = 0; i < 5; i++){ c.beginPath(); c.arc(b / 2 + Math.cos(i * 1.256) * 30, h * .4 + Math.sin(i * 1.256) * 30, 24, 0, Math.PI * 2); c.fill(); } c.fillStyle = '#ffd030'; c.beginPath(); c.arc(b / 2, h * .4, 20, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#3a9a4a'; c.lineWidth = 8; c.beginPath(); c.moveTo(b / 2, h * .5); c.lineTo(b / 2, h * .95); c.stroke(); }
  if(art === 3){ c.fillStyle = '#ffffff'; for(let i = 0; i < 30; i++) c.fillRect(H.zufall() * b, H.zufall() * h, 3, 3); c.fillStyle = '#e8e8e8'; c.beginPath(); c.ellipse(b / 2, h * .45, 26, 70, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#d8302a'; c.beginPath(); c.moveTo(b / 2 - 26, h * .55); c.lineTo(b / 2 - 50, h * .72); c.lineTo(b / 2 - 20, h * .66); c.fill(); c.beginPath(); c.moveTo(b / 2 + 26, h * .55); c.lineTo(b / 2 + 50, h * .72); c.lineTo(b / 2 + 20, h * .66); c.fill();
    c.fillStyle = '#3a8ad8'; c.beginPath(); c.arc(b / 2, h * .4, 12, 0, Math.PI * 2); c.fill(); c.fillStyle = '#ffa020'; c.beginPath(); c.moveTo(b / 2 - 14, h * .76); c.lineTo(b / 2, h * .9); c.lineTo(b / 2 + 14, h * .76); c.fill(); } }; }
function bibTheke(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const front = H.leinwand(512, 256, (c, b, h) => { c.fillStyle = '#3a9a9a'; c.fillRect(0, 0, b, h); for(let i = 0; i < 7; i++){ c.fillStyle = BUCHFARBEN[i]; c.fillRect(40 + i * 64, 60 + (i % 3) * 10, 44, 150 - (i % 3) * 10); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(46 + i * 64, 90, 32, 6); } });
  g.add(H.netz(new T.BoxGeometry(2.0, .92, .6), H.farbe('#2f8a8a', .7), 0, .46, 0));
  g.add(H.netz(new T.PlaneGeometry(1.9, .8), H.farbe('#ffffff', .8, { map: front }), 0, .46, .305, false));
  g.add(H.netz(new T.BoxGeometry(2.14, .06, .74), H.farbe('#e2c08a', .6), 0, .95, .02));
  /* Computer: Bildschirm, Tastatur, Maus */
  const bild = H.leinwand(256, 160, (c, b, h) => { c.fillStyle = '#d8ecfa'; c.fillRect(0, 0, b, h); for(let i = 0; i < 6; i++){ c.fillStyle = BUCHFARBEN[i]; c.fillRect(20 + i * 36, 30, 26, 60); } c.fillStyle = '#3a8ad8'; c.fillRect(20, 110, 216, 24); });
  const pc = new T.Group(); pc.position.set(-.55, .98, -.08); pc.rotation.y = .35; g.add(pc);
  pc.add(H.netz(new T.BoxGeometry(.18, .02, .14), H.farbe('#555', .4), 0, .01, 0)); pc.add(H.netz(new T.BoxGeometry(.05, .22, .04), H.farbe('#555', .4), 0, .12, -.02));
  pc.add(H.netz(new T.BoxGeometry(.56, .36, .04), H.farbe('#333', .4), 0, .38, 0)); pc.add(H.netz(new T.PlaneGeometry(.5, .3), new T.MeshBasicMaterial({ map: bild, toneMapped: false }), 0, .38, .021, false));
  pc.add(H.netz(new T.BoxGeometry(.44, .02, .14), H.farbe('#e8e8e8', .5), 0, .01, .26)); pc.add(kugel(.035, H.farbe('#e8e8e8', .5), .32, .02, .28, 1, .5, 1.4));
  /* Stempel, Bücherstapel, Stiftebecher, Klingel */
  const st = bibStempel(H); st.position.set(.15, .98, .12); st.scale.setScalar(.7); g.add(st);
  [0, 1, 2, 3].forEach(i => { const b = H.netz(new T.BoxGeometry(.3, .07, .22), H.farbe(BUCHFARBEN[(i * 3 + 1) % 10], .7), .7, 1.015 + i * .07, -.05); b.rotation.y = (i % 2) * .25 - .1; g.add(b); });
  g.add(H.netz(new T.CylinderGeometry(.05, .045, .12, 14), H.farbe('#e8742a', .6), .4, 1.04, -.2));
  ['#d8302a', '#2a6ac8', '#3a9a4a'].forEach((f, i) => { const s2 = H.netz(new T.CylinderGeometry(.008, .008, .18, 6), H.farbe(f, .6), .38 + i * .02, 1.12, -.2); s2.rotation.z = (i - 1) * .2; g.add(s2); });
  g.add(H.netz(new T.CylinderGeometry(.06, .06, .02, 16), H.farbe('#333', .5), -.05, .99, .22)); g.add(H.netz(new T.SphereGeometry(.05, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe('#e8c040', .3, { metalness: .6 }), -.05, 1.0, .22));
  return g; }
function bibBilderRegal(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#e0a020', .7);
  g.add(H.netz(new T.BoxGeometry(1.7, 1.0, .04), H.farbe('#c8862a', .8), 0, .5, -.16));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.05, 1.0, .36), holz, sg * .83, .5, 0)));
  [.05, .5, .97].forEach(y => g.add(H.netz(new T.BoxGeometry(1.7, .04, .36), holz, 0, y, 0)));
  [.1, .55].forEach((y, k) => { for(let i = 0; i < 4; i++){ const b = new T.Group(); b.position.set(-.6 + i * .4, y, .02); b.rotation.x = -.18; g.add(b);
    b.add(H.netz(new T.BoxGeometry(.3, .36, .03), H.farbe(BUCHFARBEN[(i + k * 4) % 10], .7), 0, .19, 0));
    b.add(H.netz(new T.PlaneGeometry(.26, .3), new T.MeshBasicMaterial({ map: H.leinwand(128, 148, bibPoster(H, (i + k) % 4)), toneMapped: false }), 0, .2, .016, false));
    g.add(H.netz(new T.BoxGeometry(.32, .05, .03), holz, -.6 + i * .4, y + .04, .16)); } });
  return g; }
function bibWimpel(H, breite){ const T = H.T, g = new T.Group(), n = Math.round(breite / .3);
  for(let i = 0; i < n; i++){ const x = -breite / 2 + (i + .5) * breite / n, y = -Math.sin((i + .5) / n * Math.PI) * .25;
    const s = new T.Shape(); s.moveTo(-.11, 0); s.lineTo(.11, 0); s.lineTo(0, -.24); s.lineTo(-.11, 0);
    g.add(H.netz(new T.ShapeGeometry(s), H.farbe(BUCHFARBEN[i % BUCHFARBEN.length], .8, { side: T.DoubleSide }), x, y, 0, false)); }
  return g; }
function bibTreppe(H){ const T = H.T, g = new T.Group(), farben = ['#e8742a', '#e0a020', '#3a9a4a'];
  for(let i = 0; i < 3; i++){ g.add(H.netz(new T.BoxGeometry(2.0, .24 * (i + 1), .45), H.farbe('#d8a868', .7), 0, .12 * (i + 1), -i * .45));
    g.add(H.netz(new T.BoxGeometry(2.0, .03, .45), H.farbe(farben[i], .9), 0, .24 * (i + 1) + .015, -i * .45)); }
  return g; }
BUEHNEN.bibliothek = {
  titel: 'Große Kinder-Bücherei mit hohen Regalen, Ausleihtheke, Leseecke und Lesetreppe',
  plaetze: { 1: 'vor dem Bilderbuch-Regal unter dem Fenster', 2: 'hinter der Ausleihtheke', 3: 'Mitte vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'in der Leseecke auf dem runden Teppich', 7: 'vor der Ausleihtheke', 8: 'auf der Ausleihtheke (nur für Dinge)', 9: 'neben dem Bücherwagen', 10: 'vor der Lesetreppe' },
  bauen(o){ const { H, T, z } = neueBuehne('bibliothek', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene, { kugel } = tierHilfen(H);
    innenRaum(H, z, o, { b: 9.4, t: 8, h: 3.6, wand: '#f6e4c4', sockel: '#5a8ac8', boden: 'holz', bodenFarbe: '#d8a868', lampe: '#e8742a', lampen: [[-2.2, -1.6], [2.2, -1.6], [-2.2, 2.2], [2.2, 2.2]],
      fenster: [{ seite: 'hinten', x: 0, y: 2.25, b: 1.5, h: 1.5 }, { seite: 'links', z: 1.9, y: 1.9, b: 1.6, h: 1.4 }, { seite: 'rechts', z: 2.2, y: 1.9, b: 1.6, h: 1.4 }] });
    const W = 4.7, R = -4;
    /* hohe Regale an der Rückwand, links und rechts vom Fenster */
    [[-3.55, 2.2], [-1.62, 1.5], [1.62, 1.5], [3.55, 2.2]].forEach(([x, br], i) => { const rg = moebelRegal(H, br, 2.9, 6, ['#c88a4a', '#d89a5a', '#d89a5a', '#c88a4a'][i]); rg.position.set(x, 0, R + .2); s.add(rg);
      rg.add(H.netz(new T.BoxGeometry(br + .1, .1, .44), H.farbe('#5a8ac8', .6), 0, 2.95, 0)); });
    /* Regale an den Seitenwänden */
    [[-1, -2.5], [-1, -.5], [1, -1.1]].forEach(([sg, zz]) => { const rg = moebelRegal(H, 1.8, 2.6, 5, '#d89a5a'); rg.position.set(sg * (W - .2), 0, zz); rg.rotation.y = -sg * Math.PI / 2; s.add(rg);
      rg.add(H.netz(new T.BoxGeometry(1.9, .1, .44), H.farbe('#5a8ac8', .6), 0, 2.65, 0)); });
    /* Pflanzen und Globus oben auf den Regalen */
    [[-3.9, 3.0], [3.2, 3.0], [-1.9, 3.0]].forEach(([x, y]) => { const p = dingPflanze(H); p.position.set(x, y, R + .2); p.scale.setScalar(.7); s.add(p); });
    const hang = new T.Group(); hang.position.set(W - .2, 2.7, -1.6); s.add(hang); for(let i = 0; i < 6; i++) hang.add(kugel(.1, H.farbe('#3f8a3a', .7), -.05 - (i % 2) * .06, -i * .1, (i % 3) * .1, 1, 1.3, .7));
    hang.add(H.netz(new T.CylinderGeometry(.14, .1, .18, 14), H.farbe('#c8643a', .8), 0, .06, 0));
    /* Bilderbuch-Regal unter dem Fenster, darauf Globus und Blumentopf */
    const br = bibBilderRegal(H); br.position.set(0, 0, R + .2); s.add(br);
    const gl = dingGlobus(H); gl.position.set(.5, 1.0, R + .22); gl.scale.setScalar(1.1); s.add(gl);
    const bt = dingPflanze(H); bt.position.set(-.55, 1.0, R + .22); bt.scale.setScalar(.8); s.add(bt);
    /* Anlehnleiter am linken Rückwand-Regal */
    const al = bibAnlehnLeiter(H, 2.8); al.position.set(-1.2, 0, R + .85); al.rotation.x = -.22; s.add(al);
    /* Wimpelkette über dem Fenster, Uhr */
    const wi = bibWimpel(H, 6.6); wi.position.set(0, 3.35, R + .05); s.add(wi);
    const uhr = dingUhr(H); uhr.position.set(0, 3.25, R + .03); uhr.scale.setScalar(.8); s.add(uhr);
    /* Ausleihtheke links mit Stuhl dahinter und Rückgabe-Kiste */
    const th = bibTheke(H); th.position.set(-2.3, 0, -.9); s.add(th);
    const stu = moebelStuhl(H, '#e06a8a'); stu.position.set(-2.9, 0, -1.6); s.add(stu);
    const rk = new T.Group(); rk.position.set(-3.65, 0, -.4); s.add(rk);
    rk.add(H.netz(new T.BoxGeometry(.6, .5, .45), H.farbe('#3a7ac8', .6), 0, .25, 0)); rk.add(H.netz(new T.BoxGeometry(.5, .04, .08), H.farbe('#1a3a6a', .6), 0, .45, .2));
    [0, 1].forEach(i => rk.add(H.netz(new T.BoxGeometry(.3, .06, .22), H.farbe(BUCHFARBEN[i + 4], .7), (i - .5) * .1, .53 + i * .06, 0)));
    /* Leseecke rechts: runder Teppich, Sitzsäcke, Kissen, Leselampe */
    const tp = bibRundTeppich(H, 1.35, '#5ab0d8', '#e06a8a'); tp.position.set(2.6, 0, .5); s.add(tp);
    const ss1 = bibSitzsack(H, '#e8742a'); ss1.position.set(3.55, 0, -.1); ss1.rotation.y = -.9; s.add(ss1);
    const ss2 = bibSitzsack(H, '#8a4ab8'); ss2.position.set(1.65, 0, 1.25); ss2.rotation.y = .6; s.add(ss2);
    [['#e06a8a', '#ffe36a', 3.35, 1.4], ['#3a9a4a', '#ffffff', 1.9, -.2], ['#ffd030', '#e8742a', 3.0, 1.75]].forEach(([f, m, x, zz], i) => { const k = bibKissen(H, f, m); k.position.set(x, 0, zz); k.rotation.y = i; s.add(k); });
    const ll = bibLeselampe(H); ll.position.set(4.15, 0, .9); ll.rotation.y = Math.PI; s.add(ll);
    const ob = dingBuch(H, '#2a6ac8', true); ob.position.set(2.2, .02, .9); ob.rotation.y = .4; ob.scale.setScalar(1.3); s.add(ob);
    /* Lesetreppe rechts hinten mit Kissen und Büchern */
    const tr = bibTreppe(H); tr.position.set(3.4, 0, -2.2); s.add(tr);
    [[2.9, .53, -2.67, '#e06a8a', '#ffffff'], [3.9, .77, -3.12, '#3a7ac8', '#ffe36a']].forEach(([x, y, zz, f, m]) => { const k = bibKissen(H, f, m); k.position.set(x, y - .03, zz); k.scale.setScalar(.8); s.add(k); });
    [0, 1].forEach(i => { const b = dingBuch(H, BUCHFARBEN[i + 2]); b.position.set(3.5 + i * .3, .27, -2.2); b.rotation.y = i * .5; s.add(b); });
    /* Bücherwagen und Bilderbuch-Kiste */
    const bw = bibBuecherwagen(H); bw.position.set(-3.55, 0, 1.75); bw.rotation.y = 1.3; s.add(bw);
    const bk = bibBilderbuchKiste(H); bk.position.set(1.35, 0, -1.95); bk.rotation.y = -.2; s.add(bk);
    /* Poster ohne Schrift an den Seitenwänden und oben an der Rückwand */
    [[-1, .6, 0], [1, .5, 3]].forEach(([sg, zz, art]) => { const p = dingBild(H, .8, 1.0, bibPoster(H, art)); p.position.set(sg * (W - .02), 1.7, zz); p.rotation.y = -sg * Math.PI / 2; s.add(p); });
    [[-2.6, 1], [2.6, 2]].forEach(([x, art]) => { const p = dingBild(H, .5, .5, bibPoster(H, art)); p.position.set(x, 3.25, R + .02); s.add(p); });
    /* runder Kindertisch mit Hockern und Bilderbüchern in der Mitte */
    const kt = new T.Group(); kt.position.set(.05, 0, -.7); s.add(kt);
    kt.add(H.netz(new T.CylinderGeometry(.55, .55, .05, 28), H.farbe('#ffd030', .6), 0, .52, 0)); kt.add(H.netz(new T.CylinderGeometry(.06, .1, .5, 12), H.farbe('#e8742a', .6), 0, .25, 0));
    [['#3a9a4a', 0], ['#e06a8a', 2.1], ['#3a7ac8', 4.2]].forEach(([f, a]) => { kt.add(H.netz(new T.CylinderGeometry(.17, .15, .3, 18), H.farbe(f, .6), Math.sin(a) * .8, .15, Math.cos(a) * .8)); });
    const kb = dingBuch(H, '#d8302a', true); kb.position.set(-.1, .55, .1); kb.rotation.y = .5; kt.add(kb);
    const kb2 = dingBuch(H, '#2a9a9a'); kb2.position.set(.25, .55, -.15); kb2.rotation.y = -.3; kt.add(kb2);
    /* große Pflanze links vorn, Kübel rechts hinten */
    const pf = dingPflanze(H, true); pf.position.set(-4.05, 0, .55); s.add(pf);
    const pf2 = dingPflanze(H, true); pf2.position.set(-.95, 0, R + .45); pf2.scale.setScalar(.75); s.add(pf2);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .1, -2.7, 0); P(2, -2.2, -1.75, .2); P(3, 0, 3.4, 0); P(4, -1.15, 4.4, .3); P(5, 1.15, 4.4, -.3);
    P(6, 2.6, .55, -.4); P(7, -2.2, .05, .3); P(8, -1.65, -.85, .2, .98); P(9, -.45, 1.75, .2); P(10, 2.9, -1.35, -.3);
    return z; }
};
TEILE['bibliothek-buecherwagen'] = { art: 'ding', text: 'Bücherwagen mit Rädern, voller Bücher', bauen: H => bibBuecherwagen(H) };
TEILE.sitzsack = { art: 'ding', text: 'dicker Sitzsack', bauen: H => bibSitzsack(H, '#3a9a4a') };
TEILE.lesekissen = { art: 'ding', text: 'Lesekissen mit Stern', bauen: H => { const g = bibKissen(H, '#e06a8a', '#ffe36a'); g.scale.setScalar(1.2); return g; } };
TEILE.stempel = { art: 'ding', text: 'Stempel mit Stempelkissen', bauen: H => { const g = bibStempel(H); g.scale.setScalar(1.6); return g; } };
TEILE.bibliotheksausweis = { art: 'ding', text: 'Bibliotheksausweis mit Foto', bauen: H => bibAusweis(H) };
TEILE.leselampe = { art: 'ding', text: 'Stehlampe zum Lesen (leuchtet nachts)', bauen: H => bibLeselampe(H) };
TEILE['bilderbuch-kiste'] = { art: 'ding', text: 'Kiste mit Bilderbüchern auf Rollen', bauen: H => bibBilderbuchKiste(H) };
TEILE.leiter = { art: 'ding', text: 'kleine Bücherei-Trittleiter', bauen: H => bibLeiter(H, 1.1) };

/* ===================== BÜHNE: KINDERZIMMER =====================
   Gemütliches Kinderzimmer: Bett, Nachttisch mit Wecker, Fenster mit Vorhängen, Kleiderschrank, Schreibtisch,
   Bücherregal, Spielzeugkiste, runder Teppich mit Bauklötzen, Girlande und Hängelampe. Hilfen mit Präfix kz. */
function kzSterneTex(H, grund, stern){ return H.leinwand(256, 256, (g, b, h) => { g.fillStyle = grund; g.fillRect(0, 0, b, h);
  for(let i = 0; i < 14; i++){ const x = (i * 71) % b, y = (i * 113) % h, r = 9 + (i % 3) * 4; g.fillStyle = i % 4 ? stern : '#ffffff'; g.beginPath();
    for(let k = 0; k < 10; k++){ const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); } }); }
function kzStern(g, x, y, r){ g.beginPath(); for(let k = 0; k < 10; k++){ const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }
function kzPoster(g, b, h){ g.fillStyle = '#1f2f6a'; g.fillRect(0, 0, b, h); g.fillStyle = '#ffe36a'; for(let i = 0; i < 12; i++) kzStern(g, (i * 53) % b, (i * 97) % (h * .6), 4 + (i % 3) * 2);
  g.fillStyle = '#f4f4f4'; g.beginPath(); g.ellipse(b * .5, h * .5, b * .14, h * .26, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e0402a'; g.beginPath(); g.moveTo(b * .36, h * .3); g.lineTo(b * .5, h * .14); g.lineTo(b * .64, h * .3); g.fill();
  g.beginPath(); g.moveTo(b * .36, h * .62); g.lineTo(b * .26, h * .8); g.lineTo(b * .4, h * .72); g.fill(); g.beginPath(); g.moveTo(b * .64, h * .62); g.lineTo(b * .74, h * .8); g.lineTo(b * .6, h * .72); g.fill();
  g.fillStyle = '#3a9ae0'; g.beginPath(); g.arc(b * .5, h * .44, b * .07, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffa030'; g.beginPath(); g.moveTo(b * .42, h * .76); g.lineTo(b * .5, h * .95); g.lineTo(b * .58, h * .76); g.fill(); }
function kzRegenbogen(g, b, h){ g.fillStyle = '#fffdf4'; g.fillRect(0, 0, b, h); ['#e0402a', '#f08a2a', '#f4cf3a', '#5ab84a', '#3a8ad8', '#8a4ab8'].forEach((c, i) => {
    g.strokeStyle = c; g.lineWidth = h * .07; g.beginPath(); g.arc(b * .5, h * .85, b * .42 - i * h * .07, Math.PI, 0); g.stroke(); });
  g.fillStyle = '#ffffff'; [[.15, .82], [.85, .82]].forEach(([x, y]) => { g.beginPath(); g.arc(b * x, h * y, h * .1, 0, Math.PI * 2); g.arc(b * x + h * .1, h * y + h * .03, h * .08, 0, Math.PI * 2); g.fill(); }); }
function kzKatzeBild(g, b, h){ g.fillStyle = '#ffe9c4'; g.fillRect(0, 0, b, h); g.fillStyle = '#7ec850'; g.fillRect(0, h * .78, b, h * .22);
  g.fillStyle = '#f08a2a'; g.beginPath(); g.ellipse(b * .5, h * .62, b * .22, h * .18, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(b * .5, h * .36, b * .15, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(b * .37, h * .3); g.lineTo(b * .4, h * .14); g.lineTo(b * .47, h * .24); g.fill(); g.beginPath(); g.moveTo(b * .63, h * .3); g.lineTo(b * .6, h * .14); g.lineTo(b * .53, h * .24); g.fill();
  g.fillStyle = '#222'; g.beginPath(); g.arc(b * .45, h * .35, 4, 0, Math.PI * 2); g.arc(b * .55, h * .35, 4, 0, Math.PI * 2); g.fill(); }
/* Gemalte Stoffe: Lambert statt Standard, damit der Zeichentrick-Look das Muster nicht zu einer Farbe glättet */
function kzStoff(H, tex){ return new H.T.MeshLambertMaterial({ map: tex }); }
/* Bauklotz mit Buchstabe */
function kzKlotz(H, farbe, zeichen, gr){ const T = H.T, s = gr || .14, tex = H.leinwand(128, 128, (g, b, h) => { g.fillStyle = farbe; g.fillRect(0, 0, b, h);
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 8; g.strokeRect(4, 4, b - 8, h - 8); g.fillStyle = '#ffffff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.fillText(zeichen, b / 2, h * .78); });
  return H.netz(new T.BoxGeometry(s, s, s), kzStoff(H, tex), 0, s / 2, 0); }
function kzTurm(H){ const T = H.T, g = new T.Group(); const L = [['#e0402a', 'A'], ['#3a8ad8', 'B'], ['#f4b82a', 'C'], ['#4aa84a', '1'], ['#8a4ab8', '2']];
  L.forEach(([f, c], i) => { const k = kzKlotz(H, f, c, .15); k.position.y = i * .15 + .075; k.rotation.y = (i % 2 ? .25 : -.15); g.add(k); });
  const dach = H.netz(new T.ConeGeometry(.12, .16, 4), H.farbe('#e06a8a', .55), 0, 5 * .15 + .08, 0); dach.rotation.y = Math.PI / 4; g.add(dach);
  const l1 = kzKlotz(H, '#3a9a9a', 'D', .15); l1.position.set(.26, .075, .08); l1.rotation.y = .6; g.add(l1);
  const l2 = kzKlotz(H, '#f08a2a', '3', .15); l2.position.set(-.22, .075, .14); l2.rotation.y = -.4; g.add(l2); return g; }
function kzTeddy(H, fellFarbe){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const fell = H.farbe(fellFarbe || '#b07a42', .95), hell = H.farbe('#ecd0a4', .95), nase = ohne(H.farbe('#2a1a12', .3)), rot = H.farbe('#d8302a', .5);
  g.add(kugel(.15, fell, 0, .17, 0, 1, 1.05, .9)); g.add(kugel(.1, hell, 0, .16, .08, .9, 1, .6));
  [-1, 1].forEach(s => { g.add(kugel(.065, fell, s * .09, .06, .12, .9, .8, 1.4)); g.add(kugel(.04, hell, s * .09, .06, .2, 1, 1, .4));
    const arm = kugel(.05, fell, s * .15, .2, .04, .9, 1.6, .9); arm.rotation.z = s * .5; g.add(arm);
    g.add(kugel(.045, fell, s * .085, .47, -.01, 1, 1, .6)); g.add(kugel(.025, hell, s * .085, .47, .015, 1, 1, .4));
    auge(g, s * .042, .4, .085, .022); });
  g.add(kugel(.11, fell, 0, .37, 0)); g.add(kugel(.05, hell, 0, .35, .09, 1.1, .8, .8)); g.add(kugel(.018, nase, 0, .365, .135, 1.3, 1, 1));
  [-1, 1].forEach(s => g.add(kugel(.035, rot, s * .04, .27, .1, 1, .7, .6))); g.add(kugel(.018, rot, 0, .27, .115));
  return g; }
function kzBall(H){ const T = H.T, tex = H.leinwand(256, 128, (g, b, h) => { const f = ['#e0402a', '#ffffff', '#3a8ad8', '#ffffff', '#f4cf3a', '#ffffff'];
    f.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * b / 6, 0, b / 6 + 1, h); }); g.fillStyle = '#4aa84a'; g.fillRect(0, h * .44, b, h * .12); });
  const g = new T.Group(); g.add(H.netz(new T.SphereGeometry(.18, 32, 22), kzStoff(H, tex), 0, .18, 0)); return g; }
function kzKiste(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const tex = H.leinwand(256, 160, (x, b, h) => { x.fillStyle = '#3a8ad8'; x.fillRect(0, 0, b, h); x.fillStyle = '#ffe36a'; for(let i = 0; i < 9; i++) kzStern(x, 20 + (i * 61) % (b - 30), 20 + (i * 43) % (h - 30), 10);
    x.fillStyle = '#ffffff'; x.font = 'bold 34px sans-serif'; x.textAlign = 'center'; x.fillText('SPIELZEUG', b / 2, h * .62); });
  const m = kzStoff(H, tex), holz = H.farbe('#2a6ab8', .7), kante = H.farbe('#f4cf3a', .5);
  g.add(H.netz(new T.BoxGeometry(.72, .42, .44), [holz, holz, holz, holz, m, m], 0, .21, 0));
  g.add(H.netz(new T.BoxGeometry(.74, .04, .46), kante, 0, .41, 0));
  const deckel = new T.Group(); deckel.position.set(0, .43, -.22); deckel.rotation.x = -1.15; g.add(deckel);
  deckel.add(H.netz(new T.BoxGeometry(.74, .04, .46), H.farbe('#e0402a', .6), 0, 0, .23));
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.06, .06, .3), H.farbe('#f4cf3a', .5), s * .38, .3, 0)));
  /* Spielzeug schaut heraus */
  const k1 = kzKlotz(H, '#4aa84a', 'A', .12); k1.position.set(-.18, .36, .05); k1.rotation.set(.3, .5, .2); g.add(k1);
  const k2 = kzKlotz(H, '#f08a2a', 'Z', .12); k2.position.set(.02, .34, .1); k2.rotation.set(-.2, .2, .5); g.add(k2);
  g.add(kugel(.09, H.farbe('#e06a8a', .4), .2, .43, -.02));
  const stab = H.netz(new T.CylinderGeometry(.015, .015, .4, 8), H.farbe('#f4cf3a', .5), -.05, .5, -.1); stab.rotation.z = .5; g.add(stab);
  g.add(kugel(.04, H.farbe('#e0402a', .4), -.15, .67, -.1)); return g; }
function kzWecker(H){ const T = H.T, g = new T.Group(), rot = H.farbe('#d8302a', .35, { metalness: .2 }), gold = H.farbe('#e8c040', .3, { metalness: .6 });
  const tex = H.leinwand(128, 128, (x, b, h) => { x.fillStyle = '#fffbea'; x.fillRect(0, 0, b, h); x.fillStyle = '#2a2a2a'; x.font = 'bold 20px sans-serif'; x.textAlign = 'center';
    for(let i = 1; i <= 12; i++){ const a = i * Math.PI / 6 - Math.PI / 2; x.fillText(String(i), b / 2 + Math.cos(a) * 48, h / 2 + Math.sin(a) * 48 + 7); }
    x.strokeStyle = '#2a2a2a'; x.lineCap = 'round'; x.lineWidth = 6; x.beginPath(); x.moveTo(b / 2, h / 2); x.lineTo(b / 2, h / 2 - 30); x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(b / 2, h / 2); x.lineTo(b / 2 + 32, h / 2 + 6); x.stroke(); x.fillStyle = '#d8302a'; x.beginPath(); x.arc(b / 2, h / 2, 6, 0, Math.PI * 2); x.fill(); });
  const k = H.netz(new T.CylinderGeometry(.14, .14, .09, 32), rot, 0, .19, 0); k.rotation.x = Math.PI / 2; g.add(k);
  g.add(H.netz(new T.CircleGeometry(.12, 32), new T.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, .19, .047, false));
  const ring = H.netz(new T.TorusGeometry(.125, .012, 8, 32), gold, 0, .19, .046, false); g.add(ring);
  [-1, 1].forEach(s => { const gl = H.netz(new T.SphereGeometry(.065, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), gold, s * .09, .32, 0); gl.rotation.z = s * -.45; g.add(gl);
    const fuss = H.netz(new T.CylinderGeometry(.018, .025, .07, 10), gold, s * .08, .035, 0); fuss.rotation.z = s * .35; g.add(fuss); });
  g.add(H.netz(new T.CylinderGeometry(.01, .01, .14, 6), gold, 0, .37, 0)); g.add(H.netz(new T.SphereGeometry(.025, 12, 8), gold, 0, .44, 0));
  return g; }
function kzHase(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const fell = H.farbe('#f6ece8', .95), rosa = H.farbe('#f4a8c0', .8), rosaO = ohne(H.farbe('#e87aa0', .6)), schal = H.farbe('#3a9ae0', .7);
  g.add(kugel(.14, fell, 0, .15, 0, 1, 1.05, .9)); g.add(kugel(.09, rosa, 0, .15, .08, .85, .95, .5));
  [-1, 1].forEach(s => { g.add(kugel(.06, fell, s * .085, .05, .12, .9, .7, 1.5));
    const arm = kugel(.045, fell, s * .13, .19, .05, .9, 1.5, .9); arm.rotation.z = s * .4; g.add(arm);
    const ohr = new T.Group(); ohr.position.set(s * .05, .42, 0); ohr.rotation.z = s * -.18 + (s > 0 ? -.35 : 0); g.add(ohr);
    ohr.add(kugel(.045, fell, 0, .13, 0, 1, 3, .5)); ohr.add(kugel(.03, rosa, 0, .13, .015, 1, 2.6, .35));
    auge(g, s * .04, .36, .085, .022); g.add(kugel(.03, rosa, s * .065, .32, .07, 1, .6, .4)); });
  g.add(kugel(.1, fell, 0, .34, 0, 1, .95, .95)); g.add(kugel(.02, rosaO, 0, .33, .1, 1.2, .9, 1));
  const tuch = H.netz(new T.TorusGeometry(.075, .022, 8, 24), schal, 0, .25, 0); tuch.rotation.x = Math.PI / 2; g.add(tuch);
  g.add(kugel(.03, schal, .05, .22, .08, 1, 1.4, .6));
  g.scale.setScalar(1.1); return g; }
function kzPuppe(H){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H);
  const haut = H.farbe('#f4cfae', .7), haar = H.farbe('#f0b030', .8), kleid = H.farbe('#e06a8a', .7), weiss = H.farbe('#ffffff', .7), schuh = H.farbe('#c8302a', .5);
  [-1, 1].forEach(s => { g.add(H.netz(new T.CylinderGeometry(.022, .022, .14, 10), haut, s * .04, .08, 0)); g.add(kugel(.03, schuh, s * .04, .02, .015, 1, .7, 1.4)); });
  const tex = H.leinwand(64, 64, (x, b, h) => { x.fillStyle = '#e06a8a'; x.fillRect(0, 0, b, h); x.fillStyle = '#ffffff'; for(let i = 0; i < 12; i++){ x.beginPath(); x.arc((i * 23) % b, (i * 37) % h, 4, 0, Math.PI * 2); x.fill(); } });
  g.add(H.netz(new T.CylinderGeometry(.06, .15, .2, 24), kzStoff(H, tex), 0, .24, 0));
  g.add(H.netz(new T.CylinderGeometry(.151, .152, .025, 24), weiss, 0, .145, 0));
  g.add(H.netz(new T.CylinderGeometry(.055, .065, .1, 16), kleid, 0, .38, 0));
  [-1, 1].forEach(s => { const arm = H.netz(new T.CylinderGeometry(.02, .02, .15, 10), haut, s * .08, .35, .01); arm.rotation.z = s * .5; g.add(arm); g.add(kugel(.025, haut, s * .115, .29, .02)); });
  g.add(kugel(.085, haut, 0, .5, 0));
  g.add(H.netz(new T.SphereGeometry(.092, 24, 14, 0, Math.PI * 2, 0, Math.PI * .55), haar, 0, .52, -.012));
  [-1, 1].forEach(s => { g.add(kugel(.04, haar, s * .1, .47, -.01, .8, 1.6, .8)); g.add(kugel(.02, H.farbe('#3a8ad8', .5), s * .09, .52, 0));
    auge(g, s * .032, .51, .075, .02); g.add(kugel(.018, ohne(H.farbe('#f4a0a0', .7)), s * .05, .48, .075, 1, .7, .4)); });
  const mund = ohne(H.netz(new T.TorusGeometry(.018, .005, 6, 14, Math.PI), H.farbe('#c8302a', .5), 0, .47, .082)); mund.rotation.z = Math.PI; g.add(mund);
  g.scale.setScalar(1.05); return g; }
function kzAuto(H){ const T = H.T, g = new T.Group(), rot = H.farbe('#d8302a', .3, { metalness: .2 }), glas = H.farbe('#a8dcf4', .15), schwarz = H.farbe('#222', .7), grau = H.farbe('#d0d0d0', .3, { metalness: .6 });
  g.add(H.netz(new T.BoxGeometry(.46, .1, .22), rot, 0, .1, 0));
  g.add(H.netz(new T.BoxGeometry(.24, .1, .2), rot, -.03, .2, 0));
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.2, .07, .005), glas, -.03, .205, s * .101, false)));
  g.add(H.netz(new T.BoxGeometry(.005, .07, .17), glas, .091, .205, 0, false));
  [[.15, .1], [-.15, .1], [.15, -.1], [-.15, -.1]].forEach(([x, zz]) => { const r = H.netz(new T.CylinderGeometry(.055, .055, .04, 20), schwarz, x, .055, zz); r.rotation.x = Math.PI / 2; g.add(r);
    const n = H.netz(new T.CylinderGeometry(.025, .025, .045, 12), grau, x, .055, zz); n.rotation.x = Math.PI / 2; g.add(n); });
  [-1, 1].forEach(s => g.add(H.netz(new T.SphereGeometry(.022, 12, 8), H.farbe('#ffe36a', .3, { emissive: '#ffd040', emissiveIntensity: .4 }), .23, .11, s * .07)));
  g.add(H.netz(new T.BoxGeometry(.02, .03, .2), grau, -.235, .08, 0));
  const nr = H.leinwand(64, 64, (x, b, h) => { x.fillStyle = '#ffffff'; x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.fill(); x.fillStyle = '#222'; x.font = 'bold 40px sans-serif'; x.textAlign = 'center'; x.fillText('7', 32, 46); });
  [-1, 1].forEach(s => { const sch = H.netz(new T.CircleGeometry(.04, 20), new T.MeshBasicMaterial({ map: nr, toneMapped: false }), .08, .1, s * .111, false); if(s < 0) sch.rotation.y = Math.PI; g.add(sch); });
  g.scale.setScalar(1.25); return g; }
/* Leuchtende Lampe: Material heißt 'fenster', damit die Lasche tag-nacht sie hell macht */
function kzLicht(H, farbe){ const m = H.farbe('#fff6d8', .4, { emissive: farbe || '#ffd890', emissiveIntensity: .25 }); m.name = 'fenster'; return m; }
function kzTischlampe(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#3a9a9a', .5);
  g.add(H.netz(new T.CylinderGeometry(.09, .1, .03, 20), m, 0, .015, 0));
  const arm = H.netz(new T.CylinderGeometry(.012, .012, .36, 8), m, 0, .19, 0); arm.rotation.z = .2; g.add(arm);
  g.add(H.netz(new T.ConeGeometry(.11, .14, 20, 1, true), H.farbe(farbe || '#3a9a9a', .5, { side: T.DoubleSide }), -.06, .39, 0));
  g.add(H.netz(new T.SphereGeometry(.045, 12, 10), kzLicht(H), -.06, .34, 0, false)); return g; }
function kzNachtlampe(H){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.06, .08, .14, 16), H.farbe('#f4cf3a', .5), 0, .07, 0));
  g.add(H.netz(new T.CylinderGeometry(.09, .13, .16, 20, 1, true), H.farbe('#fff0c8', .8, { side: T.DoubleSide, emissive: '#ffcf70', emissiveIntensity: .1 }), 0, .24, 0));
  g.add(H.netz(new T.SphereGeometry(.05, 12, 10), kzLicht(H, '#ffb860'), 0, .2, 0, false)); return g; }
function kzVorhang(H, farbe, hoehe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe, .95);
  for(let i = 0; i < 4; i++){ const f = H.netz(new T.CylinderGeometry(.06, .08, hoehe, 12), m, i * .1, -hoehe / 2, (i % 2) * .03); g.add(f); }
  g.add(H.netz(new T.TorusGeometry(.12, .02, 6, 16), H.farbe('#f4cf3a', .5), .15, -hoehe * .55, .06)); return g; }
BUEHNEN.kinderzimmer = {
  titel: 'Gemütliches Kinderzimmer mit Bett, Schreibtisch, Spielzeugkiste und Teppich',
  plaetze: { 1: 'auf dem Teppich in der Mitte', 2: 'neben der Spielzeugkiste', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'am Fenster',
    7: 'am Schreibtisch', 8: 'beim Kleiderschrank', 9: 'auf dem Bett (nur für Dinge und Tiere)', 10: 'vorn rechts neben dem Teppich' },
  bauen(o){ const { H, T, z } = neueBuehne('kinderzimmer', o, { pos: [0, 1.65, 8.2], ziel: [0, 1.1, 0] }); const s = z.szene, { kugel } = tierHilfen(H);
    innenRaum(H, z, o, { b: 7, t: 7, h: 3.2, wand: '#d6ecf4', sockel: '#ffffff', boden: 'holz', bodenFarbe: '#d8a868', lampen: [[0, .2]], lampe: '#f08a2a', rahmen: '#ffffff',
      fenster: [{ seite: 'hinten', x: -.2, y: 1.75, b: 1.3, h: 1.3 }] });
    /* Tapete mit bunten Punkten auf Rückwand und Seitenwänden (über der Sockelleiste) */
    const tap = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#a8d4ec'; g.fillRect(0, 0, b, h); for(let i = 0; i < 16; i++){ g.fillStyle = ['#ffffff', '#f4c84a', '#f490b0'][i % 3]; g.beginPath(); g.arc((i % 4) * 64 + 32 + ((i >> 2) % 2) * 32, (i >> 2) * 64 + 32, 7, 0, Math.PI * 2); g.fill(); } });
    tap.wrapS = tap.wrapT = T.RepeatWrapping; tap.repeat.set(5, 2.2); const tapM = kzStoff(H, tap);
    s.add(H.netz(new T.PlaneGeometry(7, 2.7), tapM, 0, 1.85, -3.497, false));
    const tapS = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#a8d4ec'; g.fillRect(0, 0, b, h); for(let i = 0; i < 16; i++){ g.fillStyle = ['#ffffff', '#f4c84a', '#f490b0'][i % 3]; g.beginPath(); g.arc((i % 4) * 64 + 32 + ((i >> 2) % 2) * 32, (i >> 2) * 64 + 32, 7, 0, Math.PI * 2); g.fill(); } });
    tapS.wrapS = tapS.wrapT = T.RepeatWrapping; tapS.repeat.set(9, 2.2); const tapSM = kzStoff(H, tapS);
    [-1, 1].forEach(sg => { const w = H.netz(new T.PlaneGeometry(12.5, 2.7), tapSM, sg * 3.495, 1.85, 2.75, false); w.rotation.y = -sg * Math.PI / 2; s.add(w); });
    /* Vorhänge und Stange am Fenster */
    s.add(H.netz(new T.CylinderGeometry(.025, .025, 2.1, 8), H.farbe('#f4cf3a', .4, { metalness: .4 }), -.2, 2.55, -3.38, false).rotateZ(Math.PI / 2));
    const vl = kzVorhang(H, '#e86a6a', 1.9); vl.position.set(-1.3, 2.55, -3.36); s.add(vl);
    const vr = kzVorhang(H, '#e86a6a', 1.9); vr.position.set(.6, 2.55, -3.36); s.add(vr);
    /* Bett hinten links: Kopfteil an der linken Wand, Kissen, Sternen-Bettdecke */
    const bett = new T.Group(); bett.position.set(-2.45, 0, -2.92); s.add(bett); const holz = H.farbe('#f0c078', .7);
    bett.add(H.netz(new T.BoxGeometry(2.05, .26, 1.15), holz, 0, .2, 0));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => bett.add(H.netz(new T.BoxGeometry(.08, .1, .08), holz, sx * .98, .05, sz * .52)));
    bett.add(H.netz(new T.BoxGeometry(1.95, .16, 1.08), H.farbe('#fbf6ee', .8), 0, .4, 0));
    bett.add(H.netz(new T.BoxGeometry(.08, .95, 1.2), holz, -1.04, .55, 0));
    const bogen = H.netz(new T.CylinderGeometry(.6, .6, .08, 32, 1, false, 0, Math.PI), holz, -1.04, 1.02, 0); bogen.rotation.z = Math.PI / 2; bett.add(bogen);
    bett.add(H.netz(new T.BoxGeometry(.08, .62, 1.2), holz, 1.04, .38, 0));
    [-1, 1].forEach(sz => bett.add(kugel(.05, H.farbe('#e0402a', .5), 1.04, .72, sz * .58)));
    bett.add(kugel(.3, H.farbe('#ffffff', .9), -.68, .58, 0, .85, .4, 1.45));
    const deckeTex = kzSterneTex(H, '#3a7ac8', '#ffe36a'); deckeTex.wrapS = deckeTex.wrapT = T.RepeatWrapping; deckeTex.repeat.set(2, 2); const deckeM = kzStoff(H, deckeTex);
    bett.add(H.netz(new T.BoxGeometry(1.4, .12, 1.12), deckeM, .25, .53, 0));
    bett.add(H.netz(new T.BoxGeometry(.22, .13, 1.13), H.farbe('#ffffff', .9), -.4, .54, 0));
    bett.add(H.netz(new T.BoxGeometry(1.4, .32, .02), deckeM, .25, .4, .58));
    /* Bilder über dem Bett an der Rückwand */
    [[kzRegenbogen, -2.85, 1.75, .6, .42], [kzKatzeBild, -2.05, 1.9, .42, .5]].forEach(([mal, x, y, b, h]) => { const bi = dingBild(H, b, h, mal); bi.position.set(x, y, -3.47); bi.rotation.z = x < -2.5 ? .04 : -.05; s.add(bi); });
    /* Nachttisch am Kopfende mit Wecker und Nachtlampe */
    const nt = new T.Group(); nt.position.set(-3.18, 0, -1.95); nt.rotation.y = Math.PI / 2; s.add(nt);
    nt.add(H.netz(new T.BoxGeometry(.5, .52, .42), H.farbe('#ffffff', .7), 0, .26, 0));
    nt.add(H.netz(new T.BoxGeometry(.44, .18, .02), H.farbe('#7ec850', .6), 0, .36, .21)); nt.add(H.netz(new T.BoxGeometry(.44, .18, .02), H.farbe('#f4cf3a', .6), 0, .14, .21));
    [.36, .14].forEach(y => nt.add(kugel(.025, H.farbe('#e0402a', .4), 0, y, .23)));
    const wk = kzWecker(H); wk.scale.setScalar(.55); wk.position.set(-.1, .52, .05); wk.rotation.y = -.9; nt.add(wk);
    const nl = kzNachtlampe(H); nl.position.set(.12, .52, -.05); nt.add(nl);
    /* Bücherregal an der Rückwand, oben Pflanze und Teddy, darüber Poster mit Rakete */
    const rg = moebelRegal(H, 1.0, 1.4, 3, '#ffffff'); rg.position.set(1.15, 0, -3.3); s.add(rg);
    const rt = kzTeddy(H); rt.scale.setScalar(.65); rt.position.set(1.4, 1.42, -3.28); rt.rotation.y = -.2; s.add(rt);
    const rp = dingPflanze(H); rp.scale.setScalar(.8); rp.position.set(.85, 1.42, -3.3); s.add(rp);
    const po = dingBild(H, .5, .7, kzPoster); po.position.set(1.15, 2.25, -3.47); s.add(po);
    /* Kleiderschrank rechts hinten mit Herz-Griffen, oben Hutschachtel und Koffer */
    const sch = new T.Group(); sch.position.set(2.7, 0, -3.17); s.add(sch);
    sch.add(H.netz(new T.BoxGeometry(1.4, 2.2, .62), H.farbe('#f4f0e6', .7), 0, 1.12, 0)); sch.add(H.netz(new T.BoxGeometry(1.46, .08, .66), H.farbe('#8ac0e0', .6), 0, 2.24, 0));
    [-1, 1].forEach(sx => { sch.add(H.netz(new T.BoxGeometry(.6, 1.5, .02), H.farbe(sx < 0 ? '#8ac0e0' : '#f4a8c0', .7), sx * .33, 1.3, .315));
      sch.add(kugel(.04, H.farbe('#e0402a', .4), sx * .08, 1.2, .34)); });
    sch.add(H.netz(new T.BoxGeometry(1.3, .3, .02), H.farbe('#f4cf3a', .6), 0, .3, .315)); sch.add(kugel(.035, H.farbe('#3a7ac8', .4), 0, .3, .34));
    sch.add(H.netz(new T.CylinderGeometry(.2, .2, .2, 20), H.farbe('#e06a8a', .6), -.35, 2.38, 0)); sch.add(H.netz(new T.BoxGeometry(.5, .16, .36), H.farbe('#c8762a', .7), .3, 2.36, 0));
    /* Schreibtisch an der rechten Wand mit Lampe, Stiftebecher, Heften; Stuhl davor */
    const st = moebelTisch(H, 1.3, .62, .72, '#f0c078'); st.position.set(3.15, 0, -1.55); st.rotation.y = Math.PI / 2; s.add(st);
    st.add(H.netz(new T.BoxGeometry(.38, .5, .56), H.farbe('#7ec850', .6), .42, .45, 0));
    const tl = kzTischlampe(H, '#3a9a9a'); tl.position.set(.45, .745, -.1); tl.rotation.y = .4; st.add(tl);
    st.add(H.netz(new T.CylinderGeometry(.05, .045, .12, 14), H.farbe('#e0402a', .5), -.48, .805, -.1));
    ['#3a8ad8', '#f4cf3a', '#4aa84a'].forEach((c, i) => { const sf = H.netz(new T.CylinderGeometry(.008, .008, .18, 6), H.farbe(c, .5), -.48 + (i - 1) * .02, .88, -.1 + (i % 2) * .02); sf.rotation.z = (i - 1) * .2; st.add(sf); });
    [0, 1].forEach(i => { const he = H.netz(new T.BoxGeometry(.3, .015, .22), H.farbe(BUCHFARBEN[i * 4 + 1], .8), -.05 + i * .05, .755 + i * .016, .02); he.rotation.y = i * .25; st.add(he); });
    const stu = moebelStuhl(H, '#e0402a'); stu.position.set(2.55, 0, -1.45); stu.rotation.y = Math.PI / 2 + .35; s.add(stu);
    /* Wandregal über dem Schreibtisch mit Spielzeug, darüber Pinnwand */
    const wr = new T.Group(); wr.position.set(3.35, 1.55, -1.55); wr.rotation.y = -Math.PI / 2; s.add(wr);
    wr.add(H.netz(new T.BoxGeometry(1.2, .04, .26), H.farbe('#ffffff', .6), 0, 0, 0));
    const wt = kzHase(H); wt.scale.setScalar(.6); wt.position.set(-.35, .02, 0); wr.add(wt);
    const wa = kzAuto(H); wa.scale.setScalar(.7); wa.position.set(.12, .02, 0); wr.add(wa);
    wr.add(kugel(.08, H.farbe('#f4cf3a', .4), .45, .1, 0));
    const pw = new T.Group(); pw.position.set(3.48, 2.3, -1.55); pw.rotation.y = -Math.PI / 2; s.add(pw);
    pw.add(H.netz(new T.BoxGeometry(1.1, .5, .03), H.farbe('#c89a62', .95), 0, 0, 0, false));
    [['#ffffff', -.3], ['#fff2a0', .05], ['#cfeaff', .35]].forEach(([c, x], i) => { const z2 = H.netz(new T.PlaneGeometry(.26, .32), H.farbe(c, .9), x, (i % 2) * .04, .02, false); z2.rotation.z = (i - 1) * .08; pw.add(z2);
      pw.add(kugel(.015, H.farbe('#e0402a', .4), x, .14, .03)); });
    /* Spielzeugkiste links, Sitzsack davor */
    const ki = kzKiste(H); ki.position.set(-2.35, 0, -.6); ki.rotation.y = Math.PI / 2 - .35; s.add(ki);
    s.add(kugel(.38, H.farbe('#8a4ab8', .9), -2.3, .26, 1.0, 1, .68, 1));
    /* runder Teppich mit Bauklötzen, Ball und Spielzeugauto */
    const tpx = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#d8a868'; g.fillRect(0, 0, b, h); ['#f4cf3a', '#7ec850', '#3a9ae0', '#e86a8a', '#fff4d8'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(b / 2, h / 2, b / 2 - 2 - i * 24, 0, Math.PI * 2); g.fill(); }); });
    const tp = H.netz(new T.CircleGeometry(1.45, 48), kzStoff(H, tpx), .1, .014, .5, false); tp.rotation.x = -Math.PI / 2; tp.castShadow = false; s.add(tp);
    [['#e0402a', 'A', -.8, .0, .3], ['#3a8ad8', 'B', -.62, .12, -.5], ['#4aa84a', 'C', -.95, .3, 1.1], ['#f4cf3a', '4', -.5, -.25, .7]].forEach(([f, c, x, zz, r]) => { const k = kzKlotz(H, f, c, .15); k.position.set(x, 0, zz); k.rotation.y = r; s.add(k); });
    const k5 = kzKlotz(H, '#8a4ab8', 'D', .15); k5.position.set(-.72, .15, .07); k5.rotation.y = .6; s.add(k5);
    const ba = kzBall(H); ba.position.set(1.0, 0, -.6); s.add(ba);
    const au = kzAuto(H); au.position.set(-.3, 0, 1.6); au.rotation.y = .5; s.add(au);
    s.add(kugel(.26, H.farbe('#f4cf3a', .9), 1.3, .1, 1.75, 1.2, .38, 1));
    /* Tür an der rechten Wand vorn, Garderobe mit Mütze und Schal, Topfpflanze */
    const tu = new T.Group(); tu.position.set(3.47, 0, 1.4); tu.rotation.y = -Math.PI / 2; s.add(tu);
    tu.add(H.netz(new T.BoxGeometry(1.0, 2.15, .06), H.farbe('#f4a8c0', .7), 0, 1.075, 0, false)); tu.add(H.netz(new T.BoxGeometry(1.14, 2.25, .03), H.farbe('#ffffff', .6), 0, 1.125, -.02, false));
    tu.add(H.netz(new T.BoxGeometry(.16, .04, .06), H.farbe('#c8c8c8', .3, { metalness: .6 }), .36, 1.05, .06, false));
    tu.add(H.netz(new T.CylinderGeometry(.16, .16, .02, 24), H.farbe('#f4cf3a', .5), 0, 1.65, .04, false).rotateX(Math.PI / 2));
    tu.add(kugel(.06, H.farbe('#e0402a', .4), 0, 1.65, .06, 1, 1, .4));
    const ga = new T.Group(); ga.position.set(3.46, 1.55, .3); ga.rotation.y = -Math.PI / 2; s.add(ga);
    ga.add(H.netz(new T.BoxGeometry(.7, .1, .04), H.farbe('#f0c078', .7), 0, 0, 0));
    [-.22, 0, .22].forEach(x => ga.add(kugel(.035, H.farbe('#e0402a', .4), x, 0, .05)));
    ga.add(H.netz(new T.BoxGeometry(.12, .7, .03), H.farbe('#4aa84a', .8), -.22, -.36, .07));
    ga.add(H.netz(new T.SphereGeometry(.13, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe('#3a7ac8', .9), .22, -.02, .1)); ga.add(kugel(.05, H.farbe('#ffffff', .9), .22, .12, .1));
    const pf = dingPflanze(H, true); pf.position.set(3.05, 0, -.45); s.add(pf);
    /* Girlande mit bunten Wimpeln an der Rückwand */
    const wim = ['#e0402a', '#f4cf3a', '#4aa84a', '#3a8ad8', '#8a4ab8', '#e86a8a'];
    for(let i = 0; i < 15; i++){ const t = i / 14, x = -3.2 + t * 6.4, y = 3.0 - Math.sin(t * Math.PI * 2) * .08 - Math.sin(t * Math.PI) * .12;
      const w = H.netz(new T.ConeGeometry(.12, .24, 3), H.farbe(wim[i % 6], .7), x, y - .14, -3.44, false); w.rotation.z = Math.PI; w.scale.z = .15; s.add(w); }
    s.add(H.netz(new T.BoxGeometry(6.5, .015, .015), H.farbe('#ffffff', .7), 0, 2.94, -3.44, false));
    /* Leuchtsterne an der Decke */
    const sterne = kzLicht(H, '#ffe36a'); sterne.color.set('#ffe36a'); const sf = new T.Shape(); for(let k = 0; k < 10; k++){ const a = k * Math.PI / 5, rr = k % 2 ? .07 : .16; if(k) sf.lineTo(Math.sin(a) * rr, Math.cos(a) * rr); else sf.moveTo(0, rr); }
    const sGeo = new T.ShapeGeometry(sf); for(let i = 0; i < 9; i++){ const st2 = H.netz(sGeo, sterne, -2.6 + (i * 1.7) % 5.2, 3.18, -2.8 + (i * 1.3) % 5.2, false); st2.rotation.x = Math.PI / 2; st2.rotation.z = i; s.add(st2); }
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .2, .7, 0); P(2, -1.45, -.2, .4); P(3, 0, 3.7, 0); P(4, -.9, 4.6, .25); P(5, .9, 4.6, -.25);
    P(6, -.2, -2.55, .1); P(7, 2.0, -.55, -.5); P(8, 2.0, -2.3, -.3); P(9, -2.35, -2.95, .4, .6); P(10, 1.4, 3.0, -.3);
    return z; }
};
TEILE.teddy = { art: 'ding', text: 'Teddybär mit roter Schleife', bauen: H => { const g = kzTeddy(H); g.scale.setScalar(1.1); return g; } };
TEILE.ball = { art: 'ding', text: 'bunter Ball', bauen: H => kzBall(H) };
TEILE['bauklotz-turm'] = { art: 'ding', text: 'Turm aus bunten Bauklötzen', bauen: H => kzTurm(H) };
TEILE.spielzeugkiste = { art: 'ding', text: 'Spielzeugkiste mit offenem Deckel', bauen: H => kzKiste(H) };
TEILE.wecker = { art: 'ding', text: 'roter Wecker mit Glocken', bauen: H => kzWecker(H) };
TEILE['kuscheltier-hase'] = { art: 'ding', text: 'Kuscheltier-Hase mit blauem Halstuch', bauen: H => kzHase(H) };
TEILE.puppe = { art: 'ding', text: 'Puppe mit blonden Zöpfen und rosa Kleid', bauen: H => kzPuppe(H) };
TEILE.spielzeugauto = { art: 'ding', text: 'rotes Spielzeugauto', bauen: H => kzAuto(H) };

/* ===================== BÜHNE: KLASSENZIMMER =====================
   Vorbild für alle Innen-Bühnen: innenRaum() für den Raum, dann Möbel, dann 10 Plätze. */
function tafelTex(H){ return H.leinwand(512, 256, (g, b, h) => { g.fillStyle = '#2f5a45'; g.fillRect(0, 0, b, h);
  for(let i = 0; i < 400; i++){ g.fillStyle = 'rgba(255,255,255,.025)'; g.fillRect(H.zufall() * b, H.zufall() * h, 14, 3); }
  g.fillStyle = '#f4f4ee'; g.font = 'bold 44px sans-serif'; g.fillText('A a  B b  C c', 30, 70); g.font = 'bold 40px sans-serif'; g.fillText('3 + 4 = 7', 40, 150);
  g.strokeStyle = '#ffe36a'; g.lineWidth = 5; g.beginPath(); g.arc(400, 140, 34, 0, Math.PI * 2); g.stroke();
  for(let i = 0; i < 8; i++){ const a = i * Math.PI / 4; g.beginPath(); g.moveTo(400 + Math.cos(a) * 44, 140 + Math.sin(a) * 44); g.lineTo(400 + Math.cos(a) * 62, 140 + Math.sin(a) * 62); g.stroke(); }
  g.strokeStyle = '#f4a0c0'; g.beginPath(); g.moveTo(40, 210); g.bezierCurveTo(120, 180, 200, 240, 300, 205); g.stroke(); }); }
function kinderBild(H, f1, f2){ return (g, b, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, b, h); g.fillStyle = '#7ec850'; g.fillRect(0, h * .72, b, h * .28);
  g.fillStyle = f1; g.fillRect(b * .25, h * .42, b * .35, h * .3); g.fillStyle = f2; g.beginPath(); g.moveTo(b * .2, h * .44); g.lineTo(b * .425, h * .22); g.lineTo(b * .65, h * .44); g.fill();
  g.fillStyle = '#ffd030'; g.beginPath(); g.arc(b * .82, h * .18, h * .1, 0, Math.PI * 2); g.fill(); }; }
BUEHNEN.klassenzimmer = {
  titel: 'Klassenzimmer mit Tafel, Pulten, Fenstern und Leseecke',
  plaetze: { 1: 'vor der Tafel', 2: 'am Lehrerpult', 3: 'im Gang vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'am Fenster', 7: 'in der Leseecke', 8: 'am Bücherregal', 9: 'an der Tür', 10: 'im Gang zwischen den Tischen' },
  bauen(o){ const { H, T, z } = neueBuehne('klassenzimmer', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene;
    innenRaum(H, z, o, { b: 10, t: 8, h: 3.4, wand: '#f4ead2', sockel: '#6a9a8a', boden: 'holz', bodenFarbe: '#c99a62', lampen: [[-2, -1.5], [2, -1.5], [-2, 2.5], [2, 2.5]],
      fenster: [{ seite: 'links', z: -1.6, y: 1.9, b: 1.8, h: 1.5 }, { seite: 'links', z: 1.6, y: 1.9, b: 1.8, h: 1.5 }] });
    /* Tafel mit Kreideablage, darüber ABC-Leiste und Uhr */
    const tafel = new T.Group(); tafel.position.set(0, 1.75, -3.97); s.add(tafel);
    tafel.add(H.netz(new T.BoxGeometry(3.6, 1.5, .06), H.farbe('#8a6a3a', .7), 0, 0, 0, false));
    tafel.add(H.netz(new T.PlaneGeometry(3.4, 1.32), new T.MeshBasicMaterial({ map: tafelTex(H), toneMapped: false }), 0, 0, .035, false));
    tafel.add(H.netz(new T.BoxGeometry(3.4, .05, .14), H.farbe('#8a6a3a', .7), 0, -.72, .08, false));
    ['#ffffff', '#ffe36a', '#f4a0c0'].forEach((c, i) => tafel.add(H.netz(new T.CylinderGeometry(.015, .015, .09, 6), H.farbe(c, .8), -1.2 + i * .14, -.68, .1, false).rotateZ(Math.PI / 2)));
    const abc = H.leinwand(1024, 64, (g, b, h) => { g.fillStyle = '#fff6dc'; g.fillRect(0, 0, b, h); const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; g.font = 'bold 40px sans-serif';
      for(let i = 0; i < 26; i++){ g.fillStyle = BUCHFARBEN[i % BUCHFARBEN.length]; g.fillText(L[i], 10 + i * 39, 46); } });
    s.add(H.netz(new T.PlaneGeometry(7.2, .45), new T.MeshBasicMaterial({ map: abc, toneMapped: false }), 0, 2.95, -3.98, false));
    const uhr = dingUhr(H); uhr.position.set(2.9, 2.5, -3.95); s.add(uhr);
    /* Lehrerpult mit Globus, Bücherstapel und Apfel */
    const pult = moebelTisch(H, 1.5, .75, .78, '#a86a3a'); pult.position.set(-2.7, 0, -2.6); s.add(pult);
    pult.add(H.netz(new T.BoxGeometry(1.4, .6, .04), H.farbe('#8a5a2a', .8), 0, .45, .34));
    const gl = dingGlobus(H); gl.position.set(-.4, .8, -.05); gl.scale.setScalar(.8); pult.add(gl);
    [0, 1, 2].forEach(i => pult.add(H.netz(new T.BoxGeometry(.32, .06, .24), H.farbe(BUCHFARBEN[i * 3], .7), .3, .83 + i * .06, 0)));
    pult.add(tierHilfen(H).kugel(.06, H.farbe('#d8302a', .4), .62, .84, .15));
    const lst = moebelStuhl(H, '#6a4a2a'); lst.position.set(-2.7, 0, -3.35); s.add(lst);
    /* Schülertische in zwei Reihen links und rechts, mit Stühlen, Heften und Federmäppchen */
    const tischFarben = ['#3a7ac8', '#e0a020', '#3a9a4a', '#c8402a'];
    [[-2.5, -.6], [2.5, -.6], [-2.5, 1.5], [2.5, 1.5]].forEach(([x, zz], i) => { const ti = moebelTisch(H, 1.5, .62, .66, '#e2c08a'); ti.position.set(x, 0, zz); s.add(ti);
      [-.38, .38].forEach((dx, k) => { const st = moebelStuhl(H, tischFarben[(i + k) % 4]); st.position.set(x + dx, 0, zz + .55); st.rotation.y = Math.PI; s.add(st);
        const heft = H.netz(new T.BoxGeometry(.24, .012, .32), H.farbe(BUCHFARBEN[(i * 2 + k) % 10], .8), x + dx, .675, zz + .05); heft.rotation.y = (k - .5) * .3; s.add(heft);
        s.add(H.netz(new T.BoxGeometry(.2, .05, .07), H.farbe(tischFarben[(i + k + 1) % 4], .6), x + dx + .02, .69, zz - .18)); });
      const ranzen = dingRanzen(H, tischFarben[(i + 2) % 4]); ranzen.position.set(x + (x < 0 ? -.85 : .85), 0, zz + .1); ranzen.rotation.y = x < 0 ? .4 : -.4; s.add(ranzen); });
    /* Leseecke rechts: Regal, Teppich, Sitzsack, Pflanze */
    const regal = moebelRegal(H, 1.8, 1.6, 3, '#c88a4a'); regal.position.set(4.78, 0, -2.4); regal.rotation.y = -Math.PI / 2; s.add(regal);
    const tp = dingTeppich(H, 2.4, 2.2, '#e06a5a', '#ffe0a0'); tp.position.set(3.6, 0, .2); s.add(tp);
    const sack = tierHilfen(H).kugel(.42, H.farbe('#3a9a9a', .9), 4.1, .3, 1.0, 1, .7, 1); s.add(sack);
    const pf = dingPflanze(H, true); pf.position.set(-4.4, 0, -3.4); s.add(pf);
    const pf2 = dingPflanze(H); pf2.position.set(-4.75, 1.08, 0); s.add(pf2);
    /* Pinnwand mit Kinderbildern an der rechten Wand, Tür rechts hinten */
    const pinn = new T.Group(); pinn.position.set(4.97, 1.8, 1.8); pinn.rotation.y = -Math.PI / 2; s.add(pinn);
    pinn.add(H.netz(new T.BoxGeometry(2.2, 1.1, .04), H.farbe('#c89a62', .95), 0, 0, 0, false));
    [['#e06a5a', '#3a7ac8'], ['#e0a020', '#c8402a'], ['#8a4ab8', '#3a9a4a'], ['#3a9a9a', '#e06a8a']].forEach((f, i) => { const bi = dingBild(H, .42, .32, kinderBild(H, f[0], f[1])); bi.position.set(-.75 + i * .5, (i % 2) * .2 - .08, .04); bi.rotation.z = (i % 2 ? .06 : -.05); pinn.add(bi); });
    const tuer = new T.Group(); tuer.position.set(4.97, 0, -1.2); tuer.rotation.y = -Math.PI / 2; s.add(tuer);
    tuer.add(H.netz(new T.BoxGeometry(1.1, 2.2, .06), H.farbe('#b07a42', .7), 0, 1.1, 0, false)); tuer.add(H.netz(new T.BoxGeometry(1.24, 2.3, .03), H.farbe('#ffffff', .6), 0, 1.15, -.02, false));
    tuer.add(H.netz(new T.BoxGeometry(.16, .04, .06), H.farbe('#c8c8c8', .3, { metalness: .6 }), .4, 1.05, .06, false));
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, 1.1, -2.9, -.2); P(2, -2.0, -2.0, .3); P(3, .2, 3.6, 0); P(4, -1.5, 4.8, .3); P(5, 1.5, 4.8, -.3);
    P(6, -4.0, .5, .7); P(7, 3.4, .5, -.4); P(8, 3.6, -2.4, -.5); P(9, 4.0, -.4, -.8); P(10, -.7, .6, .2);
    return z; }
};
function dingGlobus(H){ const T = H.T, g = new T.Group(), tex = H.leinwand(256, 128, (x, b, h) => { x.fillStyle = '#3a8ad8'; x.fillRect(0, 0, b, h); x.fillStyle = '#6ab84a';
    [[40, 40, 30, 22], [90, 70, 18, 30], [150, 35, 36, 20], [170, 80, 20, 16], [215, 60, 16, 26]].forEach(([a, c, d, e]) => { x.beginPath(); x.ellipse(a, c, d, e, 0, 0, Math.PI * 2); x.fill(); }); });
  g.add(H.netz(new T.CylinderGeometry(.12, .15, .04, 20), H.farbe('#3a3a3a', .4), 0, .02, 0));
  g.add(H.netz(new T.CylinderGeometry(.015, .015, .2, 6), H.farbe('#b8862a', .4, { metalness: .5 }), 0, .12, 0));
  const k = H.netz(new T.SphereGeometry(.2, 28, 20), H.farbe('#ffffff', .5, { map: tex }), 0, .38, 0); k.rotation.z = .4; g.add(k);
  const r = H.netz(new T.TorusGeometry(.23, .01, 6, 32, Math.PI), H.farbe('#b8862a', .4, { metalness: .5 }), 0, .38, 0); r.rotation.z = .4 + Math.PI / 2; g.add(r); return g; }
function dingRanzen(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#3a7ac8', .6), hell = H.farbe('#ffe36a', .5);
  g.add(H.netz(new T.BoxGeometry(.36, .4, .18), m, 0, .22, 0)); g.add(H.netz(new T.BoxGeometry(.36, .26, .04), m, 0, .3, .1));
  g.add(H.netz(new T.BoxGeometry(.3, .04, .045), hell, 0, .2, .12)); g.add(H.netz(new T.BoxGeometry(.08, .08, .05), hell, 0, .3, .13));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.05, .35, .03), H.farbe('#333', .7), sg * .12, .24, -.1))); return g; }
function dingBuch(H, farbe, offen){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#c8402a', .6), seiten = H.farbe('#fffaf0', .9);
  if(offen){ [-1, 1].forEach(sg => { const h2 = H.netz(new T.BoxGeometry(.22, .025, .3), m, sg * .11, .012, 0); h2.rotation.z = sg * -.08; g.add(h2); const p2 = H.netz(new T.BoxGeometry(.2, .02, .28), seiten, sg * .105, .03, 0); p2.rotation.z = sg * -.08; g.add(p2); }); return g; }
  g.add(H.netz(new T.BoxGeometry(.22, .05, .3), m, 0, .025, 0)); g.add(H.netz(new T.BoxGeometry(.2, .04, .29), seiten, .012, .025, 0)); return g; }
TEILE.schulranzen = { art: 'ding', text: 'Schulranzen', bauen: H => dingRanzen(H, '#c8402a') };
TEILE.globus = { art: 'ding', text: 'Globus', bauen: H => { const g = dingGlobus(H); g.scale.setScalar(1.4); return g; } };
TEILE.buch = { art: 'ding', text: 'aufgeschlagenes Buch', bauen: H => { const g = dingBuch(H, '#2a6ac8', true); g.scale.setScalar(1.6); return g; } };
TEILE.buecherstapel = { art: 'ding', text: 'Stapel Bücher', bauen: H => { const g = new H.T.Group(); for(let i = 0; i < 5; i++){ const b = dingBuch(H, BUCHFARBEN[i * 2]); b.position.y = i * .05; b.rotation.y = (i % 2) * .3 - .15; g.add(b); } g.scale.setScalar(1.4); return g; } };
TEILE.pflanze = { art: 'ding', text: 'Topfpflanze', bauen: H => dingPflanze(H, true) };
TEILE.stuhl = { art: 'ding', text: 'Stuhl', bauen: H => moebelStuhl(H, '#3a7ac8') };

/* ===================== BÜHNE: KÜCHE =====================
   Familienküche mit Fliesenboden: Küchenzeile an der Rückwand (Kühlschrank, Herd mit Backofen, Spüle unter dem Fenster),
   Anrichte mit Gläserregal, Esstisch mit Tischdecke und Hängelampe. Hilfsfunktionen beginnen mit kue. */
function kueKaro(H, f1, f2, n){ return H.leinwand(256, 256, (g, b, h) => { g.fillStyle = f1; g.fillRect(0, 0, b, h); g.fillStyle = f2;
  for(let i = 0; i < n; i++) for(let k = 0; k < n; k++){ if((i + k) % 2) g.fillRect(i * b / n, k * h / n, b / n, h / n); }
  g.globalAlpha = .35; for(let i = 0; i < n; i++){ g.fillRect(i * b / n + b / n / 3, 0, b / n / 3, h); } g.globalAlpha = 1; }); }
/* Viele Quadrate als EIN Netz (im Zeichentrick-Stil gehen Texturen verloren, Geometrie bleibt):
   art 'boden': q = [x0, z0, x1, z1] in Höhe y; art 'wand': q = [x0, y0, x1, y1] in Tiefe y (zeigt nach +z) */
function kueFelder(H, liste, art, y, mat){ const T = H.T, p = [];
  liste.forEach(([a, b, c, d]) => { if(art === 'boden') p.push(a, y, b, a, y, d, c, y, d, a, y, b, c, y, d, c, y, b); else p.push(a, b, y, c, b, y, c, d, y, a, b, y, c, d, y, a, d, y); });
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.computeVertexNormals();
  const m = H.netz(geo, mat, 0, 0, 0, false); m.castShadow = false; return tierHilfen(H).ohne(m); }
function kueKinderBild(H){ return (g, b, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h); g.fillStyle = '#7ec850'; g.fillRect(0, h * .75, b, h * .25);
  g.fillStyle = '#ffd030'; g.beginPath(); g.arc(b * .78, h * .2, h * .12, 0, Math.PI * 2); g.fill();
  [['#e0505a', .25], ['#3a7ac8', .55]].forEach(([c, x]) => { g.fillStyle = c; g.fillRect(b * x - 8, h * .45, 16, h * .3); g.fillStyle = '#f3c9a4'; g.beginPath(); g.arc(b * x, h * .38, 16, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = '#e04a8a'; g.beginPath(); g.arc(b * .4, h * .12, 12, 0, Math.PI * 2); g.fill(); }; }
function kueKalender(H){ return (g, b, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h); g.fillStyle = '#e05a4a'; g.fillRect(0, 0, b, h * .18);
  g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.fillText('MAI', b * .36, h * .13);
  g.fillStyle = '#7ec850'; g.beginPath(); g.arc(b * .5, h * .34, h * .1, 0, Math.PI * 2); g.fill(); g.fillStyle = '#ffd030'; g.beginPath(); g.arc(b * .5, h * .34, h * .04, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#999'; g.lineWidth = 2; for(let i = 0; i < 7; i++) for(let k = 0; k < 5; k++){ g.strokeRect(10 + i * (b - 20) / 7, h * .5 + k * h * .095, (b - 20) / 7, h * .095); }
  g.fillStyle = '#e04a8a'; g.beginPath(); g.arc(10 + 3.5 * (b - 20) / 7, h * .5 + 2.5 * h * .095, 9, 0, Math.PI * 2); g.fill(); }; }
/* Schrank mit Türen: Breite w, Höhe hh, Tiefe d, Front zeigt nach +z */
function kueSchrank(H, w, hh, d, farbe, tueren, sockel){ const T = H.T, g = new T.Group(), korpus = H.farbe('#f4efe6', .7), front = H.farbe(farbe, .55), griff = H.farbe('#c8ccd2', .3, { metalness: .6 });
  const unten = sockel ? .1 : 0; g.add(H.netz(new T.BoxGeometry(w, hh - unten, d), korpus, 0, unten + (hh - unten) / 2, 0));
  if(sockel) g.add(H.netz(new T.BoxGeometry(w - .02, unten, d - .06), H.farbe('#5a4a3a', .8), 0, unten / 2, -.03));
  const tw = w / tueren; for(let i = 0; i < tueren; i++){ const x = -w / 2 + tw * (i + .5);
    g.add(H.netz(new T.BoxGeometry(tw - .03, hh - unten - .04, .025), front, x, unten + (hh - unten) / 2, d / 2 + .012));
    g.add(H.netz(new T.BoxGeometry(.025, .14, .03), griff, x + (i % 2 ? -1 : 1) * (tw / 2 - .08), sockel ? hh - .16 : .12, d / 2 + .035)); }
  return g; }
function kueTopf(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#d8402a', .35), innen = H.farbe('#3a3a3a', .5), dunkel = H.farbe('#2a2a2a', .5);
  g.add(H.netz(new T.CylinderGeometry(.16, .15, .18, 28), m, 0, .09, 0));
  g.add(H.netz(new T.CylinderGeometry(.168, .168, .02, 28), m, 0, .19, 0));
  g.add(H.netz(new T.CylinderGeometry(.04, .03, .04, 12), dunkel, 0, .22, 0)); g.add(H.netz(new T.SphereGeometry(.035, 12, 8), dunkel, 0, .245, 0));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.07, .025, .05), innen, sg * .19, .15, 0))); return g; }
function kuePfanne(H){ const T = H.T, g = new T.Group(), m = H.farbe('#2e2e34', .4);
  g.add(H.netz(new T.CylinderGeometry(.15, .13, .04, 28), m, 0, .02, 0)); g.add(H.netz(new T.CylinderGeometry(.13, .13, .005, 28), H.farbe('#4a4a52', .3), 0, .041, 0));
  const st = H.netz(new T.BoxGeometry(.26, .025, .04), H.farbe('#7a4a2a', .7), .27, .04, 0); st.rotation.z = .12; g.add(st); return g; }
function kueKessel(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = H.farbe('#e0502a', .3), schwarz = H.farbe('#2a2a2a', .5);
  g.add(H.netz(new T.CylinderGeometry(.1, .1, .02, 20), schwarz, 0, .01, 0));
  g.add(H.netz(new T.CylinderGeometry(.075, .11, .2, 24), m, 0, .12, 0)); g.add(kugel(.075, m, 0, .22, 0, 1, .4, 1));
  const tu = H.netz(new T.ConeGeometry(.025, .12, 10), m, .12, .17, 0); tu.rotation.z = -1.0; g.add(tu);
  const hg = H.netz(new T.TorusGeometry(.07, .014, 8, 16, Math.PI), schwarz, -.06, .16, 0); hg.rotation.z = Math.PI / 2; g.add(hg);
  g.add(kugel(.02, schwarz, 0, .26, 0)); return g; }
function kueApfel(H, farbe){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  g.add(kugel(.1, H.farbe(farbe || '#d8302a', .35), 0, .095, 0, 1, .92, 1));
  g.add(H.netz(new T.CylinderGeometry(.006, .008, .05, 6), H.farbe('#5a3a1a', .8), 0, .2, 0));
  const bl = kugel(.03, H.farbe('#4aa03a', .6), .03, .2, 0, 1.4, .25, .7); bl.rotation.z = .5; g.add(bl); return g; }
function kueBanane(H){ const T = H.T, g = new T.Group(), b = H.netz(new T.TorusGeometry(.11, .025, 8, 18, 2.1), H.farbe('#f2d030', .5), 0, 0, 0); b.scale.z = 1.2; g.add(b);
  g.add(H.netz(new T.SphereGeometry(.013, 8, 6), H.farbe('#4a3a1a', .8), .11, 0, 0)); return g; }
function kueObstschale(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const sch = H.netz(new T.SphereGeometry(.2, 28, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), H.farbe('#3a8ad0', .4, { side: T.DoubleSide }), 0, .2, 0); sch.scale.y = .55; g.add(sch);
  g.add(H.netz(new T.CylinderGeometry(.08, .1, .03, 20), H.farbe('#3a8ad0', .4), 0, .015, 0));
  g.add(H.netz(new T.TorusGeometry(.2, .012, 8, 32), H.farbe('#ffffff', .4), 0, .2, 0).rotateX(Math.PI / 2));
  [['#d8302a', -.08, .04], ['#8ac83a', .07, -.06], ['#d8302a', .06, .08]].forEach(([c, x, zz]) => { const a = kueApfel(H, c); a.scale.setScalar(.75); a.position.set(x, .12, zz); g.add(a); });
  [[-.05, -.08], [.1, .02]].forEach(([x, zz]) => g.add(kugel(.065, H.farbe('#f28a1e', .6), x, .16, zz)));
  const ba = kueBanane(H); ba.position.set(-.02, .23, -.02); ba.rotation.set(-1.2, .4, .3); g.add(ba);
  for(let i = 0; i < 7; i++) g.add(kugel(.026, H.farbe('#7a3a9a', .4), -.13 + (i % 3) * .035, .2 + Math.floor(i / 3) * .03, .06 + (i % 2) * .03));
  return g; }
function kueBrot(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), kruste = H.farbe('#c8843a', .8), dunkel = H.farbe('#8a5020', .8);
  g.add(H.netz(new T.BoxGeometry(.46, .03, .3), H.farbe('#d8a868', .7), 0, .015, 0));
  g.add(kugel(.12, kruste, 0, .1, 0, 1.6, .8, 1));
  [-.08, 0, .08].forEach(x => { const s = H.netz(new T.BoxGeometry(.018, .01, .13), dunkel, x, .19, 0); s.rotation.y = .5; g.add(s); });
  const sch = H.netz(new T.CylinderGeometry(.08, .08, .02, 20), H.farbe('#f4e2b8', .9), .27, .08, 0); sch.rotation.z = Math.PI / 2 - .2; g.add(sch);
  return g; }
function kueBrotkorb(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), flecht = H.farbe('#c89a5a', .9);
  g.add(H.netz(new T.CylinderGeometry(.2, .15, .1, 20, 1, true), H.farbe('#c89a5a', .9, { side: T.DoubleSide }), 0, .05, 0)); g.add(H.netz(new T.CylinderGeometry(.15, .15, .01, 20), flecht, 0, .005, 0));
  g.add(H.netz(new T.TorusGeometry(.2, .014, 6, 24), H.farbe('#a8783a', .9), 0, .1, 0).rotateX(Math.PI / 2));
  g.add(H.netz(new T.PlaneGeometry(.32, .32), H.farbe('#e05a4a', .9, { side: T.DoubleSide }), 0, .09, 0).rotateX(-Math.PI / 2 + .3));
  [[-.06, .02], [.06, -.03], [0, .07]].forEach(([x, zz]) => g.add(kugel(.06, H.farbe('#d8943e', .8), x, .12, zz, 1.2, .8, 1))); return g; }
function kueTeller(H, essen){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), weiss = H.farbe('#ffffff', .3);
  g.add(H.netz(new T.CylinderGeometry(.15, .1, .02, 28), weiss, 0, .01, 0)); g.add(H.netz(new T.TorusGeometry(.14, .012, 6, 28), H.farbe('#5aa8d8', .4), 0, .022, 0).rotateX(Math.PI / 2));
  if(essen){ [[-.05, -.03], [-.07, .04], [-.01, .01]].forEach(([x, zz]) => g.add(kugel(.035, H.farbe('#f2d070', .7), x, .045, zz, 1.2, .8, 1)));
    for(let i = 0; i < 5; i++){ const c = H.netz(new T.CylinderGeometry(.018, .018, .012, 12), H.farbe('#f07a1e', .5), .05 + (i % 2) * .03, .03, -.07 + i * .025); c.rotation.z = .3; g.add(c); }
    for(let i = 0; i < 9; i++) g.add(kugel(.011, H.farbe('#4ab83a', .5), .02 + (i % 3) * .022, .03, .05 + Math.floor(i / 3) * .02));
    g.add(H.netz(new T.CylinderGeometry(.008, .01, .04, 6), H.farbe('#7ab84a', .6), .09, .04, .07)); g.add(kugel(.03, H.farbe('#2e8a3a', .8), .09, .07, .07)); }
  return g; }
function kueKuchen(H){ const T = H.T, g = new T.Group(), { ohne, kugel } = tierHilfen(H);
  g.add(H.netz(new T.CylinderGeometry(.24, .24, .015, 32), H.farbe('#ffffff', .3), 0, .1, 0)); g.add(H.netz(new T.CylinderGeometry(.04, .1, .1, 16), H.farbe('#ffffff', .3), 0, .05, 0));
  g.add(H.netz(new T.CylinderGeometry(.19, .19, .14, 32), H.farbe('#a8642e', .8), 0, .18, 0));
  g.add(H.netz(new T.CylinderGeometry(.195, .195, .015, 32), H.farbe('#f6d8e0', .6), 0, .2, 0));
  g.add(H.netz(new T.CylinderGeometry(.198, .198, .035, 32), H.farbe('#fbe6ec', .6), 0, .265, 0));
  for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2; g.add(kugel(.028, H.farbe('#e0283a', .4), Math.cos(a) * .15, .3, Math.sin(a) * .15, 1, 1.1, 1)); }
  [-.05, .05, 0].forEach((x, i) => { g.add(H.netz(new T.CylinderGeometry(.008, .008, .09, 8), H.farbe(['#3a8ad0', '#f2c14e', '#7ec850'][i], .5), x, .33, i === 2 ? .05 : -.02));
    g.add(ohne(kugel(.014, H.leuchtend('#ffb030'), x, .385, i === 2 ? .05 : -.02, 1, 1.6, 1))); });
  return g; }
function kueMilch(H){ const T = H.T, g = new T.Group(), tex = H.leinwand(128, 256, (x, b, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h); x.fillStyle = '#3a7ac8'; x.fillRect(0, 0, b, h * .3);
    x.fillStyle = '#ffffff'; x.font = 'bold 30px sans-serif'; x.fillText('MILCH', 12, 50); x.fillStyle = '#222';
    [[30, 120, 18], [90, 150, 14], [50, 200, 16], [100, 220, 10]].forEach(([a, c, r]) => { x.beginPath(); x.ellipse(a, c, r, r * .7, .3, 0, Math.PI * 2); x.fill(); });
    x.fillStyle = '#7ec850'; x.fillRect(0, h * .9, b, h * .1); });
  const m = new T.MeshBasicMaterial({ map: tex, toneMapped: false }), w = H.farbe('#ffffff', .6);
  g.add(H.netz(new T.BoxGeometry(.13, .24, .13), [w, w, w, w, m, m], 0, .12, 0));
  const dg = new T.CylinderGeometry(.092, .092, .13, 3); dg.rotateZ(Math.PI / 2); dg.rotateX(-Math.PI / 2); const dach = H.netz(dg, H.farbe('#3a7ac8', .6), 0, .286, 0); dach.scale.set(1, .8, .82); g.add(dach);
  g.add(H.netz(new T.BoxGeometry(.13, .05, .012), H.farbe('#3a7ac8', .6), 0, .37, 0));
  g.add(H.netz(new T.CylinderGeometry(.018, .018, .02, 12), H.farbe('#f2c14e', .5), .03, .3, .03)); return g; }
function kueSchuessel(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const sch = H.netz(new T.SphereGeometry(.2, 28, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), H.farbe('#7ec8a8', .4, { side: T.DoubleSide }), 0, .2, 0); sch.scale.y = .75; g.add(sch);
  g.add(H.netz(new T.CylinderGeometry(.08, .1, .03, 20), H.farbe('#7ec8a8', .4), 0, .015, 0));
  g.add(H.netz(new T.TorusGeometry(.2, .012, 8, 32), H.farbe('#ffffff', .4), 0, .2, 0).rotateX(Math.PI / 2));
  g.add(kugel(.17, H.farbe('#f6e2a8', .8), 0, .14, 0, 1, .35, 1));
  const st = H.netz(new T.CylinderGeometry(.012, .012, .4, 8), H.farbe('#c8945a', .7), .06, .3, 0); st.rotation.z = -.5; g.add(st);
  g.add(kugel(.035, H.farbe('#c8945a', .7), -.02, .16, 0, 1, .4, 1.3)); return g; }
function kueGlas(H, inhalt, deckel, hoch){ const T = H.T, g = new T.Group(), h = hoch || .18;
  g.add(H.netz(new T.CylinderGeometry(.06, .06, h * .7, 16), H.farbe(inhalt, .8), 0, h * .35, 0, false));
  g.add(H.netz(new T.CylinderGeometry(.068, .068, h, 16), H.farbe('#dff2fa', .1, { transparent: true, opacity: .35 }), 0, h / 2, 0, false));
  g.add(H.netz(new T.CylinderGeometry(.072, .072, .03, 16), H.farbe(deckel, .5), 0, h + .015, 0, false)); return g; }
function kueBlume(H, farbe){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  g.add(H.netz(new T.CylinderGeometry(.07, .05, .12, 14), H.farbe('#c8643a', .8), 0, .06, 0));
  g.add(H.netz(new T.CylinderGeometry(.006, .006, .18, 6), H.farbe('#3a8a3a', .7), 0, .2, 0));
  [-1, 1].forEach(sg => g.add(kugel(.03, H.farbe('#4aa03a', .7), sg * .035, .17, 0, 1.3, .5, .7)));
  for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; g.add(kugel(.03, H.farbe(farbe, .6), Math.cos(a) * .04, .3, Math.sin(a) * .04, 1, .6, 1)); }
  g.add(kugel(.022, H.farbe('#ffd030', .5), 0, .31, 0)); return g; }

BUEHNEN.kueche = {
  titel: 'Familienküche mit Herd, Spüle, Kühlschrank und Esstisch',
  plaetze: { 1: 'an der Spüle', 2: 'am Herd', 3: 'mitten in der Küche vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'am Kühlschrank', 7: 'vor dem Esstisch', 8: 'auf dem Esstisch (nur für Dinge)', 9: 'an der Anrichte mit den Gläsern', 10: 'zwischen Herd und Esstisch' },
  bauen(o){ const { H, T, z } = neueBuehne('kueche', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene, { kugel, ohne } = tierHilfen(H);
    innenRaum(H, z, o, { b: 8, t: 8, h: 3.4, wand: '#fbe9bf', sockel: '#d98a62', boden: 'fliesen', bodenFarbe: '#f8ecd6', lampen: [[-1.2, -2.3]], lampe: '#e05a4a',
      fenster: [{ seite: 'hinten', x: 0, y: 1.95, b: 1.3, h: 1.0 }, { seite: 'rechts', z: -1.4, y: 1.9, b: 1.4, h: 1.2 }] });
    const nacht = o.zeit === 'abend' || o.zeit === 'nacht';
    /* Fliesenboden im Schachbrett-Muster über dem Grundboden */
    const kach = []; for(let i = 0; i < 16; i++) for(let k = 0; k < 26; k++){ if((i + k) % 2) kach.push([-4 + i * .5, -4 + k * .5, -3.5 + i * .5, -3.5 + k * .5]); }
    s.add(kueFelder(H, kach, 'boden', .004, H.farbe('#e08a5e', .7)));
    const holz = H.farbe('#d9b27a', .6), stahl = H.farbe('#c8ccd2', .25, { metalness: .6 }), schwarz = H.farbe('#26262c', .3);
    /* Kühlschrank links mit Magneten und Kinderbild */
    const kue = new T.Group(); kue.position.set(-3.55, 0, -3.66); s.add(kue);
    kue.add(H.netz(new T.BoxGeometry(.9, 1.95, .68), H.farbe('#eef4f6', .4), 0, .975, 0));
    kue.add(H.netz(new T.BoxGeometry(.86, .01, .01), H.farbe('#a8b0b8', .5), 0, 1.35, .345));
    [[1.6, .3], [.75, .7]].forEach(([y, l]) => kue.add(H.netz(new T.BoxGeometry(.035, l, .04), stahl, .36, y, .37)));
    const kbi = dingBild(H, .36, .28, kueKinderBild(H)); kbi.position.set(-.08, .95, .35); kbi.rotation.z = .05; kue.add(kbi);
    [['#e05a4a', -.25, 1.6], ['#3a8ad0', .05, 1.68], ['#f2c14e', .15, 1.5], ['#7ec850', -.15, 1.2], ['#e04a8a', .1, 1.15]].forEach(([c, x, y]) => kue.add(H.netz(new T.CylinderGeometry(.03, .03, .02, 12), H.farbe(c, .4), x, y, .35, false).rotateX(Math.PI / 2)));
    /* Unterschränke mit Arbeitsplatte, Herd mit Backofen, Spüle */
    const front = '#5fb8a6';
    [[-2.85, .5, 1], [-1.275, 1.25, 2], [0, 1.3, 2], [1.05, .8, 1]].forEach(([x, w, n]) => { const sk = kueSchrank(H, w, .9, .6, front, n, true); sk.position.set(x, 0, -3.69); s.add(sk); });
    s.add(H.netz(new T.BoxGeometry(4.59, .04, .66), holz, -.825, .92, -3.68));
    /* Backofen */
    const ofen = new T.Group(); ofen.position.set(-2.25, 0, -3.69); s.add(ofen);
    ofen.add(H.netz(new T.BoxGeometry(.7, .9, .6), H.farbe('#f4efe6', .7), 0, .45, 0));
    ofen.add(H.netz(new T.BoxGeometry(.66, .68, .03), H.farbe('#dcdfe4', .3, { metalness: .4 }), 0, .44, .31));
    const ofenLicht = H.farbe('#3a2a20', .3, { emissive: '#ff9a40', emissiveIntensity: nacht ? .5 : .15 });
    ofen.add(H.netz(new T.PlaneGeometry(.48, .3), ofenLicht, 0, .38, .33, false));
    ofen.add(H.netz(new T.CylinderGeometry(.015, .015, .52, 8), stahl, 0, .7, .37).rotateZ(Math.PI / 2));
    [-.24, -.12, .12, .24].forEach(x => ofen.add(H.netz(new T.CylinderGeometry(.025, .025, .03, 12), schwarz, x, .83, .33).rotateX(Math.PI / 2)));
    ofen.add(H.netz(new T.BoxGeometry(.12, .04, .01), H.farbe('#7ae0a0', .3, { emissive: '#3ac870', emissiveIntensity: .6 }), 0, .83, .33, false));
    /* Geschirrtuch am Backofengriff */
    const tuch = new T.Group(); tuch.position.set(.1, .52, .39); tuch.rotation.x = -.05; ofen.add(tuch);
    tuch.add(H.netz(new T.BoxGeometry(.26, .4, .012), H.farbe('#ffffff', .9), 0, 0, 0)); [-.12, -.08, .1].forEach(y => tuch.add(H.netz(new T.BoxGeometry(.262, .025, .016), H.farbe('#e05a4a', .8), 0, y, 0, false)));
    /* Kochfeld mit Topf und Pfanne */
    s.add(H.netz(new T.BoxGeometry(.62, .012, .52), schwarz, -2.25, .946, -3.7));
    [[-.15, -.13], [.15, -.13], [-.15, .13], [.15, .13]].forEach(([x, zz]) => s.add(H.netz(new T.CylinderGeometry(.09, .09, .004, 20), H.farbe('#5a2a26', .5), -2.25 + x, .954, -3.7 + zz, false)));
    const tp = kueTopf(H, '#e05a4a'); tp.scale.setScalar(.75); tp.position.set(-2.4, .955, -3.83); s.add(tp);
    const pf = kuePfanne(H); pf.position.set(-2.1, .955, -3.57); pf.rotation.y = -.6; s.add(pf);
    /* Spüle mit Wasserhahn */
    s.add(H.netz(new T.BoxGeometry(.9, .012, .48), stahl, 0, .945, -3.68)); s.add(H.netz(new T.BoxGeometry(.74, .012, .36), H.farbe('#8a9096', .3, { metalness: .5 }), 0, .952, -3.66, false));
    s.add(H.netz(new T.CylinderGeometry(.022, .028, .3, 10), stahl, 0, 1.09, -3.93));
    const bog = H.netz(new T.TorusGeometry(.1, .018, 8, 16, Math.PI), stahl, 0, 1.24, -3.83); bog.rotation.y = Math.PI / 2; s.add(bog);
    s.add(H.netz(new T.CylinderGeometry(.018, .022, .06, 10), stahl, 0, 1.21, -3.73));
    /* Abtropfgestell mit Tellern, Wasserkocher, Kochlöffel-Topf, Schneidebrett */
    const ab = new T.Group(); ab.position.set(.85, .94, -3.72); s.add(ab);
    ab.add(H.netz(new T.BoxGeometry(.4, .03, .3), H.farbe('#d8dce0', .4), 0, .015, 0));
    [0, 1, 2, 3].forEach(i => ab.add(H.netz(new T.CylinderGeometry(.12, .12, .015, 24), H.farbe(i % 2 ? '#ffffff' : '#f2c14e', .3), -.12 + i * .08, .14, 0).rotateZ(Math.PI / 2)));
    const ke = kueKessel(H); ke.position.set(1.28, .94, -3.75); ke.rotation.y = -.5; s.add(ke);
    const krug = new T.Group(); krug.position.set(-1.7, .94, -3.82); s.add(krug);
    krug.add(H.netz(new T.CylinderGeometry(.07, .06, .18, 14), H.farbe('#3a8ad0', .5), 0, .09, 0));
    [[-.03, .2], [.02, -.15], [.03, .05]].forEach(([x, r]) => { const k = new T.Group(); k.position.set(x, .12, 0); k.rotation.z = r; krug.add(k);
      k.add(H.netz(new T.CylinderGeometry(.01, .01, .3, 6), H.farbe('#c8945a', .7), 0, .15, 0)); k.add(kugel(.03, H.farbe('#c8945a', .7), 0, .31, 0, 1, 1.3, .5)); });
    const brett = H.netz(new T.BoxGeometry(.42, .025, .28), H.farbe('#c8945a', .7), -1.0, .955, -3.65); brett.rotation.y = .15; s.add(brett);
    s.add(kugel(.05, H.farbe('#e0283a', .4), -1.08, .99, -3.63)); s.add(kugel(.05, H.farbe('#e0283a', .4), -.95, .99, -3.68));
    /* Fliesenspiegel, Dunstabzug, Hängeschränke mit Kochlöffel-Leiste */
    s.add(H.netz(new T.PlaneGeometry(4.55, .46), H.farbe('#eef6fa', .4), -.825, 1.17, -3.995, false));
    const fl = [[], []]; for(let i = 0; i < 30; i++) for(let k = 0; k < 3; k++){ const x = -3.08 + i * .152, y = .955 + k * .148; fl[(i + k) % 2].push([x + .008, y + .008, x + .144, y + .14]); }
    s.add(kueFelder(H, fl[0].filter((q, i) => i % 3 === 0), 'wand', -3.99, H.farbe('#5aa8d8', .4))); s.add(kueFelder(H, fl[1].filter((q, i) => i % 4 === 1), 'wand', -3.99, H.farbe('#f2c14e', .4)));
    s.add(H.netz(new T.BoxGeometry(.72, .14, .5), H.farbe('#dcdfe4', .3, { metalness: .4 }), -2.25, 1.75, -3.75));
    s.add(H.netz(new T.BoxGeometry(.3, 1.6, .26), H.farbe('#dcdfe4', .3, { metalness: .4 }), -2.25, 2.6, -3.87));
    [[-2.85, .5], [-1.32, .95], [1.1, .7]].forEach(([x, w]) => { const hs = kueSchrank(H, w, .75, .35, '#f2c14e', w > .8 ? 2 : 1, false); hs.position.set(x, 1.55, -3.825); s.add(hs); });
    s.add(H.netz(new T.CylinderGeometry(.01, .01, .8, 6), stahl, -1.32, 1.47, -3.92).rotateZ(Math.PI / 2));
    [['#e05a4a', -1.55], ['#3a8ad0', -1.32], ['#7ec850', -1.1]].forEach(([c, x], i) => { const lo = new T.Group(); lo.position.set(x, 1.47, -3.9); s.add(lo);
      lo.add(H.netz(new T.CylinderGeometry(.008, .008, .26, 6), H.farbe(c, .5), 0, -.13, 0)); lo.add(i === 1 ? kugel(.045, H.farbe(c, .5), 0, -.29, 0, 1, .6, 1) : kugel(.03, H.farbe(c, .5), 0, -.28, 0, 1, 1.4, .5)); });
    /* Fenster über der Spüle: Gardinen, Stange und drei Blumentöpfe */
    s.add(H.netz(new T.CylinderGeometry(.012, .012, 1.9, 8), stahl, 0, 2.55, -3.94).rotateZ(Math.PI / 2));
    const gard = H.farbe('#8cc8ec', .9, { side: T.DoubleSide });
    [-1, 1].forEach(sg => { const ga = H.netz(new T.BoxGeometry(.34, 1.15, .02), gard, sg * .82, 1.98, -3.93); s.add(ga); });
    [['#e04a8a', -.42], ['#f2c14e', 0], ['#e05a4a', .42]].forEach(([c, x]) => { const bl = kueBlume(H, c); bl.position.set(x, 1.37, -3.86); s.add(bl); });
    /* Anrichte rechts mit Radio, Keksdose und Kochbüchern, darüber Regal mit Gläsern, Uhr und Kalender */
    const an = kueSchrank(H, 1.7, .85, .45, '#e8935a', 3, true); an.position.set(2.8, 0, -3.77); s.add(an);
    s.add(H.netz(new T.BoxGeometry(1.74, .04, .5), holz, 2.8, .87, -3.76));
    const radio = new T.Group(); radio.position.set(2.2, .89, -3.8); s.add(radio);
    radio.add(H.netz(new T.BoxGeometry(.4, .24, .16), H.farbe('#3a8ad0', .5), 0, .12, 0)); radio.add(H.netz(new T.CylinderGeometry(.07, .07, .01, 20), H.farbe('#f4efe6', .7), -.08, .12, .081).rotateX(Math.PI / 2));
    radio.add(H.netz(new T.BoxGeometry(.12, .06, .01), H.farbe('#f2c14e', .4), .1, .15, .081)); radio.add(H.netz(new T.CylinderGeometry(.005, .005, .35, 6), stahl, .14, .38, -.04).rotateZ(-.4));
    const dose = kueGlas(H, '#c8843a', '#e05a4a', .26); dose.scale.set(1.5, 1, 1.5); dose.position.set(2.9, .89, -3.8); s.add(dose);
    [0, 1, 2].forEach(i => s.add(H.netz(new T.BoxGeometry(.06, .3 - i * .03, .22), H.farbe(BUCHFARBEN[i * 2 + 1], .7), 3.25 + i * .07, .89 + (.3 - i * .03) / 2, -3.82)));
    const obst2 = kueApfel(H, '#8ac83a'); obst2.position.set(3.5, .89, -3.65); s.add(obst2);
    [1.55, 2.02].forEach((y, r) => { s.add(H.netz(new T.BoxGeometry(1.8, .04, .24), holz, 2.95, y, -3.88));
      [-1, 1].forEach(sg => s.add(H.netz(new T.BoxGeometry(.04, .14, .2), holz, 2.95 + sg * .8, y - .08, -3.89)));
      const inh = r ? ['#f2d070', '#c8402a', '#ffffff', '#7a4a2a', '#f28a1e', '#3a9a4a'] : ['#ffffff', '#e8c070', '#a85a2a', '#f2d070', '#8a3a2a', '#c8d850'];
      inh.forEach((c, i) => { const gl = kueGlas(H, c, BUCHFARBEN[(i + r * 3) % 10], .16 + (i % 3) * .03); gl.position.set(2.3 + i * .26, y + .02, -3.88); s.add(gl); }); });
    const uhr = dingUhr(H); uhr.position.set(2.95, 2.75, -3.95); s.add(uhr);
    const kal = dingBild(H, .4, .56, kueKalender(H)); kal.position.set(3.72, 2.62, -3.96); s.add(kal);
    const pfl = dingPflanze(H, true); pfl.position.set(3.68, 0, -3.5); s.add(pfl);
    /* Mülleimer zwischen Spüle und Anrichte */
    s.add(H.netz(new T.CylinderGeometry(.14, .13, .5, 20), stahl, 1.71, .25, -3.7)); s.add(H.netz(new T.CylinderGeometry(.145, .145, .04, 20), H.farbe('#7ec850', .5), 1.71, .52, -3.7));
    /* Teppich vor der Spüle */
    const mat = dingTeppich(H, 1.0, .55, '#3a8ad0', '#f2c14e'); mat.position.set(0, .006, -3.0); s.add(mat);
    /* Esstisch mit Tischdecke, vier Stühlen, Obstschale, Brotkorb, Tellern, Krug und Gläsern */
    const tx = 1.3, tz = -.1;
    const tep = dingTeppich(H, 3.0, 2.4, '#e8a33a', '#ffffff'); tep.position.set(tx, .008, tz); s.add(tep);
    const tisch = moebelTisch(H, 1.8, 1.0, .76, '#c8925a'); tisch.position.set(tx, 0, tz); s.add(tisch);
    const decke = H.farbe('#ffffff', .9), karo = H.farbe('#5a9ad8', .9), dk = [];
    s.add(H.netz(new T.BoxGeometry(1.9, .01, 1.1), decke, tx, .79, tz));
    for(let i = 0; i < 19; i++) for(let k = 0; k < 11; k++){ if((i + k) % 2) dk.push([tx - .95 + i * .1, tz - .55 + k * .1, tx - .85 + i * .1, tz - .45 + k * .1]); }
    s.add(kueFelder(H, dk, 'boden', .7965, karo));
    [-1, 1].forEach(sg => { s.add(H.netz(new T.BoxGeometry(1.9, .2, .01), karo, tx, .69, tz + sg * .55)); s.add(H.netz(new T.BoxGeometry(.01, .2, 1.1), karo, tx + sg * .95, .69, tz)); });
    [[tx - .45, tz - .85, 0, '#e05a4a'], [tx + .45, tz - .85, 0, '#f2c14e'], [tx - 1.25, tz, Math.PI / 2, '#3a8ad0']].forEach(([x, zz, r, c]) => { const st = moebelStuhl(H, c); st.position.set(x, 0, zz); st.rotation.y = r; s.add(st); });
    const st4 = moebelStuhl(H, '#7ec850'); st4.position.set(3.7, 0, -1.6); st4.rotation.y = -Math.PI / 2 - .3; s.add(st4);
    const os = kueObstschale(H); os.position.set(tx + .25, .795, tz - .22); s.add(os);
    const bk = kueBrotkorb(H); bk.position.set(tx - .3, .795, tz - .28); s.add(bk);
    [[tx - .68, tz], [tx + .68, tz]].forEach(([x, zz]) => { const te = kueTeller(H, false); te.position.set(x, .795, zz); s.add(te); });
    s.add(H.netz(new T.CylinderGeometry(.07, .08, .24, 16), H.farbe('#bfe4f4', .1, { transparent: true, opacity: .55 }), tx + .62, .915, tz + .3));
    s.add(H.netz(new T.CylinderGeometry(.06, .07, .16, 16), H.farbe('#9ad0ec', .3), tx + .62, .88, tz + .3, false));
    [[tx + .62, tz - .25], [tx - .62, tz + .25]].forEach(([x, zz]) => s.add(H.netz(new T.CylinderGeometry(.04, .035, .11, 12), H.farbe('#dff2fa', .1, { transparent: true, opacity: .5 }), x, .85, zz)));
    /* Hängelampe über dem Tisch: leuchtet abends und nachts */
    const lampM = H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: nacht ? 1.4 : .25 }); lampM.name = 'fenster';
    s.add(H.netz(new T.CylinderGeometry(.01, .01, 1.1, 6), H.farbe('#444', .5), tx, 2.85, tz, false));
    s.add(H.netz(new T.SphereGeometry(.38, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe('#e05a4a', .5, { side: T.DoubleSide }), tx, 2.08, tz, false));
    s.add(H.netz(new T.TorusGeometry(.38, .02, 8, 32), H.farbe('#ffffff', .5), tx, 2.08, tz, false).rotateX(Math.PI / 2));
    s.add(H.netz(new T.SphereGeometry(.13, 16, 12), lampM, tx, 2.06, tz, false));
    if(nacht){ const pl = new T.PointLight('#ffd8a0', .8, 6); pl.position.set(tx, 1.8, tz); s.add(pl); }
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .3, -2.75, -.1); P(2, -2.1, -2.75, .2); P(3, .2, 3.6, 0); P(4, -1.15, 4.4, .3); P(5, 1.15, 4.4, -.3);
    P(6, -2.9, -2.4, .4); P(7, 1.3, 1.05, -.2); P(8, 1.15, .12, 0, .8); P(9, 3.3, -2.25, -.5); P(10, -1.2, .4, .2);
    return z; }
};
TEILE.kuchen = { art: 'ding', text: 'Geburtstagskuchen mit Erdbeeren und Kerzen', bauen: H => { const g = kueKuchen(H); g.scale.setScalar(1.15); return g; } };
TEILE.topf = { art: 'ding', text: 'roter Kochtopf mit Deckel', bauen: H => { const g = kueTopf(H, '#e05a4a'); g.scale.setScalar(1.4); return g; } };
TEILE.obstschale = { art: 'ding', text: 'Obstschale mit Äpfeln, Orangen, Banane und Trauben', bauen: H => { const g = kueObstschale(H); g.scale.setScalar(1.3); return g; } };
TEILE.milch = { art: 'ding', text: 'Milchtüte', bauen: H => { const g = kueMilch(H); g.scale.setScalar(1.4); return g; } };
TEILE.brot = { art: 'ding', text: 'Brotlaib auf einem Brett', bauen: H => { const g = kueBrot(H); g.scale.setScalar(1.1); return g; } };
TEILE['teller-mit-essen'] = { art: 'ding', text: 'Teller mit Kartoffeln, Möhren, Erbsen und Brokkoli', bauen: H => { const g = kueTeller(H, true); g.scale.setScalar(1.4); return g; } };
TEILE.schuessel = { art: 'ding', text: 'Rührschüssel mit Teig und Kochlöffel', bauen: H => { const g = kueSchuessel(H); g.scale.setScalar(1.1); return g; } };
TEILE.apfel = { art: 'ding', text: 'großer roter Apfel', bauen: H => { const g = kueApfel(H, '#d8302a'); g.scale.setScalar(1.6); return g; } };

/* ===================== BÜHNE: MUSEUM =====================
   Ruhiger Museumssaal mit Steinboden und hohen Wänden: Dinosaurier-Skelett auf einem Podest mit Absperrkordeln,
   Gemälde in Goldrahmen, Glasvitrinen, Ritterrüstung, Mumie im Sarkophag, Statue, Büste, Bank, Infotafeln ohne Text, Oberlicht. */
function musGold(H){ return H.farbe('#d8a838', .35, { metalness: .45 }); }
function musMarmor(H){ return H.farbe('#f1ece2', .55); }
function musSchimmer(H){ return tierHilfen(H).ohne(H.farbe('#cfe8f4', .1, { transparent: true, opacity: .2, depthWrite: false })); }
/* Knochen zwischen zwei Punkten: Stab mit dicken Enden */
function musKnochen(H, m, a, b, r){ const T = H.T, g = new T.Group(), A = new T.Vector3(a[0], a[1], a[2]), B = new T.Vector3(b[0], b[1], b[2]), d = B.clone().sub(A), l = d.length();
  const st = H.netz(new T.CylinderGeometry(r, r, l, 10), m, 0, 0, 0); st.position.copy(A.clone().add(B).multiplyScalar(.5)); st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(st);
  [A, B].forEach(p => { const k = H.netz(new T.SphereGeometry(r * 1.55, 12, 10), m, p.x, p.y, p.z); g.add(k); }); return g; }
/* Freundliches Langhals-Dinosaurier-Skelett (etwa 4,4 m lang, 3 m hoch), Mitte der Füße bei 0 */
function musDino(H, ohneStangen){ const T = H.T, g = new T.Group(), m = H.farbe('#f1e4c2', .65), dunkel = H.farbe('#c8b088', .7), metall = H.farbe('#5a5e66', .4, { metalness: .5 });
  const kurve = new T.CatmullRomCurve3([[-2.5, .5], [-1.9, .95], [-1.2, 1.45], [-.5, 1.78], [.2, 1.88], [.8, 1.82], [1.2, 2.15], [1.45, 2.6], [1.62, 3.0]].map(p => new T.Vector3(p[0], p[1], 0)));
  /* Wirbelsäule: Kugeln mit kleinen Dornen */
  const N = 48; for(let i = 0; i <= N; i++){ const t = i / N, p = kurve.getPoint(t), r = t < .5 ? .05 + t * .24 : .17 - (t - .5) * .18;
    g.add(H.netz(new T.SphereGeometry(r, 12, 10), m, p.x, p.y, 0));
    if(i % 2 === 0 && t > .12 && t < .78) g.add(H.netz(new T.BoxGeometry(.05, r * 1.2, .05), m, p.x, p.y + r * 1.2, 0)); }
  /* Rippen: Bögen unter dem Rücken, unten offen */
  for(let i = 0; i < 7; i++){ const x = -.35 + i * .18, R = .42 - Math.abs(i - 3) * .05, ys = 1.8 + (i - 3) * .01, q = new T.Group(); q.position.set(x, ys - R * .95, 0); q.rotation.y = Math.PI / 2;
    const bog = H.netz(new T.TorusGeometry(R, .032, 6, 24, Math.PI * 1.45), m, 0, 0, 0); bog.rotation.z = -Math.PI * .225; q.add(bog); q.scale.set(.8, 1, 1); g.add(q); }
  /* Becken und Schulterblätter */
  g.add(tierHilfen(H).kugel(.26, m, -.55, 1.6, 0, 1, .8, 1.3)); [-1, 1].forEach(s => g.add(tierHilfen(H).kugel(.14, m, .78, 1.6, s * .3, 1.2, 1.5, .4)));
  /* Beine aus Knochen, Füße mit Zehen */
  [[-.55, .32, -.35, -.6], [.78, .3, .66, .8]].forEach(([x, zz, knie, fuss]) => [-1, 1].forEach(s => {
    g.add(musKnochen(H, m, [x, 1.5, s * zz], [knie, .82, s * (zz + .04)], .065)); g.add(musKnochen(H, m, [knie, .82, s * (zz + .04)], [fuss, .14, s * (zz + .04)], .055));
    g.add(tierHilfen(H).kugel(.12, m, fuss + .05, .07, s * (zz + .04), 1.4, .5, 1.1));
    [-1, 0, 1].forEach(k => g.add(tierHilfen(H).kugel(.04, m, fuss + .2, .04, s * (zz + .04) + k * .07))); }));
  /* Kopf: runder Schädel mit Unterkiefer und sanfter Augenmulde, freundliches Lächeln */
  const kopf = new T.Group(); kopf.position.set(1.72, 3.04, 0); kopf.rotation.z = -.15; g.add(kopf);
  kopf.add(tierHilfen(H).kugel(.2, m, .12, 0, 0, 1.55, .78, .85)); kopf.add(tierHilfen(H).kugel(.17, m, .14, -.12, 0, 1.4, .32, .7));
  [-1, 1].forEach(s => { kopf.add(tierHilfen(H).kugel(.055, dunkel, .02, .06, s * .14, 1, 1, .35)); kopf.add(tierHilfen(H).kugel(.022, dunkel, .4, .03, s * .07)); });
  const mund = tierHilfen(H).ohne(H.netz(new T.TorusGeometry(.09, .01, 6, 14, Math.PI), dunkel, .3, -.07, .16)); mund.rotation.z = Math.PI; kopf.add(mund);
  /* Haltestangen */
  if(!ohneStangen) [[-.55, 1.45], [.75, 1.45], [1.35, 2.35]].forEach(([x, y]) => g.add(H.netz(new T.CylinderGeometry(.02, .02, y, 6), metall, x, y / 2, 0)));
  return g; }
/* Glasvitrine mit Fundstück: inhalt = 'krug' | 'muenzen' | 'steine' | 'fossil' */
function musVitrine(H, inhalt){ const T = H.T, g = new T.Group(), holz = H.farbe('#7a4a2a', .7), gold = musGold(H), { kugel } = tierHilfen(H);
  g.add(H.netz(new T.BoxGeometry(.72, .82, .56), holz, 0, .41, 0)); g.add(H.netz(new T.BoxGeometry(.78, .05, .62), H.farbe('#5a321a', .7), 0, .84, 0));
  g.add(H.netz(new T.BoxGeometry(.6, .5, .02), H.farbe('#8a5a32', .7), 0, .43, .285));
  g.add(H.netz(new T.BoxGeometry(.68, .02, .52), H.farbe('#2a4a7a', .9), 0, .875, 0));
  const glas = H.netz(new T.BoxGeometry(.7, .56, .54), musSchimmer(H), 0, 1.15, 0, false); g.add(glas);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.BoxGeometry(.025, .56, .025), gold, sx * .345, 1.15, sz * .265)));
  g.add(H.netz(new T.BoxGeometry(.74, .04, .58), gold, 0, 1.44, 0));
  const y = .885;
  if(inhalt === 'krug'){ const prof = [[0, 0], [.07, 0], [.1, .05], [.13, .14], [.12, .22], [.07, .3], [.055, .34], [.075, .37], [.06, .38]].map(p => new T.Vector2(p[0], p[1]));
    g.add(H.netz(new T.LatheGeometry(prof, 22), H.farbe('#c8643a', .8), 0, y, 0)); [[.1, .118, '#3a2418'], [.16, .132, '#f0d8a0'], [.22, .122, '#3a2418']].forEach(([yy, r, f]) => { const ri = H.netz(new T.TorusGeometry(r, .01, 6, 24), H.farbe(f, .7), 0, y + yy, 0); ri.rotation.x = Math.PI / 2; g.add(ri); });
    [-1, 1].forEach(s => { const he = H.netz(new T.TorusGeometry(.05, .012, 6, 12, Math.PI), H.farbe('#c8643a', .8), s * .09, y + .29, 0); he.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(he); });
    const sch = H.netz(new T.CylinderGeometry(.09, .07, .05, 18), H.farbe('#b8583a', .8), .2, y + .025, .1); g.add(sch); }
  if(inhalt === 'muenzen'){ g.add(H.netz(new T.BoxGeometry(.5, .06, .34), H.farbe('#a82a3a', .9), 0, y + .03, 0));
    [[-.16, -.08], [-.05, -.1], [.07, -.07], [.18, -.09], [-.12, .06], [.02, .06], [.15, .07]].forEach(([x, zz], i) => g.add(H.netz(new T.CylinderGeometry(.05, .05, .014, 20), H.farbe(i % 3 === 2 ? '#c0c4c8' : '#e0b040', .3, { metalness: .5 }), x, y + .067, zz)));
    [-.1, .1].forEach(x => { const m2 = H.netz(new T.CylinderGeometry(.07, .07, .016, 22), musGold(H), x, y + .16, -.06); m2.rotation.x = Math.PI / 2 - .3; g.add(m2); }); }
  if(inhalt === 'steine'){ [['#8a4ab8', -.17, .1], ['#3aa06a', 0, .12], ['#3a8ad8', .17, .09], ['#e08a2a', -.08, .07], ['#e06a8a', .1, .06]].forEach(([f, x, r], i) => {
      const st = H.netz(i % 2 ? new T.DodecahedronGeometry(r, 0) : new T.OctahedronGeometry(r, 0), H.farbe(f, .3), x, y + r * .8, (i % 2 ? .08 : -.06)); st.rotation.set(i, i * .7, 0); st.scale.y = i % 2 ? .8 : 1.4; g.add(st); });
    g.add(kugel(.06, H.farbe('#9a9a92', .9), .22, y + .04, .14, 1.3, .7, 1)); }
  if(inhalt === 'fossil'){ const f = musFossilScheibe(H, .17); f.position.set(0, y + .19, 0); f.rotation.x = -.2; g.add(f); }
  return g; }
function musAmmonitTex(H){ return H.leinwand(256, 256, (c, b, h) => { c.fillStyle = '#b8a888'; c.fillRect(0, 0, b, h);
  for(let i = 0; i < 300; i++){ c.fillStyle = 'rgba(0,0,0,' + (H.zufall() * .08) + ')'; c.fillRect(H.zufall() * b, H.zufall() * h, 4, 4); }
  c.fillStyle = '#d8c49a'; c.beginPath(); c.arc(128, 128, 100, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#8a6a42'; c.lineWidth = 7; c.beginPath(); for(let a = 0; a < Math.PI * 7; a += .05){ const r = 4 + a * 4.4; const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r; if(a === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
  c.lineWidth = 3; for(let a = 1; a < Math.PI * 7; a += .32){ const r = 4 + a * 4.4; c.beginPath(); c.moveTo(128 + Math.cos(a) * (r - 8), 128 + Math.sin(a) * (r - 8)); c.lineTo(128 + Math.cos(a) * (r + 10), 128 + Math.sin(a) * (r + 10)); c.stroke(); } }); }
/* runde Steinscheibe mit Ammonit, Vorderseite zeigt nach vorn (+z) */
function musFossilScheibe(H, r){ const T = H.T, stein = H.farbe('#a89878', .95), s = H.netz(new T.CylinderGeometry(r, r * 1.05, r * .3, 28), stein, 0, 0, 0); s.rotation.x = Math.PI / 2; const g = new T.Group(); g.add(s);
  g.add(H.netz(new T.CircleGeometry(r * .97, 32), new T.MeshBasicMaterial({ map: musAmmonitTex(H), color: '#e8e0d0', toneMapped: false }), 0, 0, r * .151, false)); return g; }
function musFossil(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#6a4428', .7);
  g.add(H.netz(new T.BoxGeometry(.5, .06, .32), holz, 0, .03, 0)); g.add(H.netz(new T.BoxGeometry(.06, .3, .06), holz, 0, .2, -.06));
  const f = musFossilScheibe(H, .28); f.position.set(0, .38, 0); f.rotation.x = -.18; g.add(f); return g; }
/* Gemälde in Goldrahmen mit Zierleiste */
function musGemaelde(H, b, h, malen){ const T = H.T, g = new T.Group(), gold = musGold(H);
  g.add(H.netz(new T.BoxGeometry(b + .26, h + .26, .07), gold, 0, 0, 0, false)); g.add(H.netz(new T.BoxGeometry(b + .1, h + .1, .09), H.farbe('#a87a22', .4, { metalness: .4 }), 0, 0, .01, false));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => g.add(H.netz(new T.SphereGeometry(.045, 10, 8), gold, sx * (b / 2 + .13), sy * (h / 2 + .13), .04, false)));
  g.add(H.netz(new T.PlaneGeometry(b, h), new T.MeshBasicMaterial({ map: H.leinwand(256, Math.round(256 * h / b), malen), toneMapped: false }), 0, 0, .06, false)); return g; }
function musMalLandschaft(c, b, h){ const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#6aa8e8'); v.addColorStop(1, '#d8ecf8'); c.fillStyle = v; c.fillRect(0, 0, b, h);
  c.fillStyle = '#ffd040'; c.beginPath(); c.arc(b * .78, h * .22, h * .1, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#5aa84a'; c.beginPath(); c.moveTo(0, h * .7); c.quadraticCurveTo(b * .3, h * .45, b * .6, h * .68); c.quadraticCurveTo(b * .8, h * .55, b, h * .62); c.lineTo(b, h); c.lineTo(0, h); c.fill();
  c.fillStyle = '#3a8a3a'; c.beginPath(); c.moveTo(0, h * .85); c.quadraticCurveTo(b * .5, h * .7, b, h * .86); c.lineTo(b, h); c.lineTo(0, h); c.fill();
  c.fillStyle = '#7a4a2a'; c.fillRect(b * .2, h * .52, b * .03, h * .18); c.fillStyle = '#2f7a2f'; c.beginPath(); c.arc(b * .215, h * .5, h * .09, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ffffff'; [[.4, .2], [.5, .25]].forEach(([x, y]) => { c.beginPath(); c.ellipse(b * x, h * y, b * .08, h * .04, 0, 0, Math.PI * 2); c.fill(); }); }
function musMalBlumen(c, b, h){ c.fillStyle = '#2a4a6a'; c.fillRect(0, 0, b, h); c.fillStyle = '#c8843a'; c.fillRect(0, h * .8, b, h * .2);
  c.fillStyle = '#e8e0c8'; c.beginPath(); c.moveTo(b * .38, h * .82); c.lineTo(b * .62, h * .82); c.lineTo(b * .66, h * .55); c.lineTo(b * .34, h * .55); c.fill();
  c.strokeStyle = '#3a8a3a'; c.lineWidth = 4; [[.3, .25], [.5, .15], [.7, .28], [.42, .35], [.6, .38]].forEach(([x, y]) => { c.beginPath(); c.moveTo(b * .5, h * .56); c.lineTo(b * x, h * y); c.stroke(); });
  [[.3, .25], [.5, .15], [.7, .28], [.42, .35], [.6, .38]].forEach(([x, y]) => { c.fillStyle = '#ffc820'; for(let k = 0; k < 10; k++){ const a = k / 10 * Math.PI * 2; c.beginPath(); c.ellipse(b * x + Math.cos(a) * b * .05, h * y + Math.sin(a) * b * .05, b * .035, b * .018, a, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = '#7a4a1a'; c.beginPath(); c.arc(b * x, h * y, b * .035, 0, Math.PI * 2); c.fill(); }); }
function musMalMeer(c, b, h){ c.fillStyle = '#f8c890'; c.fillRect(0, 0, b, h * .55); c.fillStyle = '#ff9a5a'; c.beginPath(); c.arc(b * .5, h * .55, h * .16, Math.PI, 0); c.fill();
  c.fillStyle = '#2a6ab8'; c.fillRect(0, h * .55, b, h * .45); c.strokeStyle = '#8ac8f0'; c.lineWidth = 3; for(let i = 0; i < 6; i++){ c.beginPath(); c.moveTo(b * .1 + i * 20, h * (.65 + i * .05)); c.lineTo(b * .3 + i * 30, h * (.65 + i * .05)); c.stroke(); }
  c.fillStyle = '#8a4a2a'; c.beginPath(); c.moveTo(b * .2, h * .6); c.lineTo(b * .42, h * .6); c.lineTo(b * .38, h * .66); c.lineTo(b * .24, h * .66); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(b * .31, h * .3); c.lineTo(b * .31, h * .58); c.lineTo(b * .41, h * .58); c.fill(); }
function musMalPortrait(c, b, h){ c.fillStyle = '#3a6a4a'; c.fillRect(0, 0, b, h); c.fillStyle = '#c8402a'; c.beginPath(); c.ellipse(b * .5, h * .92, b * .38, h * .3, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#f0c4a0'; c.beginPath(); c.ellipse(b * .5, h * .42, b * .2, h * .2, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = '#6a3a1a'; c.beginPath(); c.ellipse(b * .5, h * .32, b * .24, h * .14, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#e0a020'; c.beginPath(); c.ellipse(b * .5, h * .24, b * .34, h * .05, 0, 0, Math.PI * 2); c.fill(); c.fillRect(b * .34, h * .12, b * .32, h * .12);
  c.fillStyle = '#2a1a10'; [-1, 1].forEach(s => { c.beginPath(); c.arc(b * (.5 + s * .08), h * .42, b * .02, 0, Math.PI * 2); c.fill(); });
  c.strokeStyle = '#a83a3a'; c.lineWidth = 3; c.beginPath(); c.arc(b * .5, h * .48, b * .06, .2, Math.PI - .2); c.stroke(); }
function musMalSterne(c, b, h){ c.fillStyle = '#1a2a6a'; c.fillRect(0, 0, b, h); c.strokeStyle = '#6a8ae8'; c.lineWidth = 6;
  for(let i = 0; i < 4; i++){ c.beginPath(); c.arc(b * (.2 + i * .22), h * (.35 + (i % 2) * .1), b * .09, 0, Math.PI * 1.6); c.stroke(); }
  c.fillStyle = '#ffe070'; [[.15, .15], [.4, .1], [.7, .2], [.85, .12], [.55, .3]].forEach(([x, y]) => { c.beginPath(); c.arc(b * x, h * y, b * .035, 0, Math.PI * 2); c.fill(); });
  c.beginPath(); c.arc(b * .82, h * .32, b * .08, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2a3a2a'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * .72); c.quadraticCurveTo(b * .5, h * .6, b, h * .75); c.lineTo(b, h); c.fill(); }
/* Staffelei mit Gemälde (als einzelnes Teil) */
function musStaffelei(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#8a5a2a', .7);
  [-1, 1].forEach(s => { const b = H.netz(new T.BoxGeometry(.05, 1.75, .05), holz, s * .32, .86, 0); b.rotation.z = s * -.12; b.rotation.x = -.08; g.add(b); });
  const hin = H.netz(new T.BoxGeometry(.05, 1.7, .05), holz, 0, .82, -.32); hin.rotation.x = .22; g.add(hin);
  g.add(H.netz(new T.BoxGeometry(.8, .05, .12), holz, 0, .72, .08));
  const bi = musGemaelde(H, .6, .7, musMalBlumen); bi.position.set(0, 1.14, .05); bi.rotation.x = -.08; g.add(bi); return g; }
/* Ritterrüstung auf Sockel, ohne Waffe, mit rotem Federbusch */
function musRuestung(H){ const T = H.T, g = new T.Group(), { kugel, ohne } = tierHilfen(H), st = H.farbe('#c4ccd8', .28, { metalness: .35 }), dk = H.farbe('#8a94a2', .35, { metalness: .35 }), gold = musGold(H);
  g.add(H.netz(new T.BoxGeometry(.7, .14, .5), H.farbe('#6a4428', .7), 0, .07, 0));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.12, .07, .22), dk, s * .12, .18, .04)); g.add(H.netz(new T.CylinderGeometry(.065, .055, .4, 12), st, s * .12, .42, 0));
    g.add(kugel(.075, dk, s * .12, .64, .01)); g.add(H.netz(new T.CylinderGeometry(.075, .065, .36, 12), st, s * .12, .84, 0)); });
  g.add(H.netz(new T.CylinderGeometry(.19, .23, .2, 16), st, 0, 1.06, 0)); g.add(H.netz(new T.CylinderGeometry(.2, .2, .04, 16), gold, 0, 1.17, 0));
  const brust = kugel(.24, st, 0, 1.38, .0, 1, 1.15, .75); g.add(brust); g.add(H.netz(new T.BoxGeometry(.03, .34, .04), gold, 0, 1.4, .17));
  [-1, 1].forEach(s => { g.add(kugel(.11, dk, s * .25, 1.58, 0, 1.1, .8, 1)); const a = H.netz(new T.CylinderGeometry(.05, .045, .5, 10), st, s * .28, 1.3, .02); a.rotation.z = s * .1; g.add(a);
    g.add(kugel(.065, dk, s * .31, 1.03, .04, 1, 1.1, .9)); });
  g.add(H.netz(new T.CylinderGeometry(.06, .08, .08, 12), dk, 0, 1.64, 0));
  g.add(kugel(.15, st, 0, 1.8, 0, 1, 1.12, 1.05)); g.add(H.netz(new T.CylinderGeometry(.15, .13, .1, 16), st, 0, 1.7, 0));
  g.add(ohne(H.netz(new T.BoxGeometry(.2, .025, .04), H.farbe('#2a2e36', .6), 0, 1.81, .14)));
  g.add(H.netz(new T.BoxGeometry(.02, .22, .03), gold, 0, 1.85, .15));
  const busch = H.farbe('#d8303a', .8); [0, 1, 2].forEach(i => g.add(kugel(.07, busch, -.02 - i * .06, 2.0 + i * .02 - i * i * .015, -.04 - i * .04, 1, 1.4, .8)));
  return g; }
/* Mumie im offenen Sarkophag: freundliches Gesicht, Deckel lehnt daneben */
function musMumie(H){ const T = H.T, g = new T.Group(), { kugel, ohne, auge } = tierHilfen(H), sarko = H.farbe('#e0b040', .5), blau = H.farbe('#2a5ab8', .6), gold = musGold(H), binde = H.farbe('#eadcbc', .85), streif = H.farbe('#c8b48a', .85);
  const kasten = new T.Group(); g.add(kasten);
  kasten.add(H.netz(new T.BoxGeometry(.78, 1.5, .1), sarko, 0, .82, -.2)); kasten.add(H.netz(new T.CylinderGeometry(.39, .39, .1, 24, 1, false, Math.PI / 2, Math.PI), sarko, 0, 1.57, -.2).rotateX(Math.PI / 2));
  [-1, 1].forEach(s => kasten.add(H.netz(new T.BoxGeometry(.08, 1.5, .34), gold, s * .37, .82, -.05)));
  kasten.add(H.netz(new T.BoxGeometry(.82, .08, .36), gold, 0, .06, -.05)); kasten.add(H.netz(new T.BoxGeometry(.66, 1.4, .02), H.farbe('#3a4a8a', .9), 0, .86, -.14)); [.4, .7, 1.0, 1.3].forEach(y => [-1, 1].forEach(sg => kasten.add(H.netz(new T.BoxGeometry(.09, .06, .35), blau, sg * .37, y, -.05))));
  /* Mumie */
  const mu = new T.Group(); mu.position.set(0, .1, -.02); g.add(mu);
  mu.add(H.netz(new T.CylinderGeometry(.17, .13, 1.0, 16), binde, 0, .55, 0)); mu.add(kugel(.2, binde, 0, 1.12, 0, 1, 1.05, .8));
  [-1, 1].forEach(s => { const a = H.netz(new T.CylinderGeometry(.05, .045, .55, 10), binde, s * .21, 1.02, .03); a.rotation.z = s * .15; mu.add(a); });
  const kopf = new T.Group(); kopf.position.set(0, 1.42, .02); mu.add(kopf); kopf.add(kugel(.15, binde, 0, 0, 0, 1, 1.05, .95));
  kopf.add(ohne(H.netz(new T.BoxGeometry(.24, .07, .04), H.farbe('#f6d8b8', .7), 0, .02, .12)));
  [-1, 1].forEach(s => auge(kopf, s * .05, .025, .14, .035)); const m = ohne(H.netz(new T.TorusGeometry(.04, .009, 6, 14, Math.PI), H.farbe('#8a3a2a', .6), 0, -.06, .145)); m.rotation.z = Math.PI; kopf.add(m);
  [-1, 1].forEach(s => kopf.add(kugel(.025, ohne(H.farbe('#f2a0a0', .8)), s * .08, -.04, .13, 1, .6, .4)));
  for(let i = 0; i < 9; i++){ const ri = H.netz(new T.TorusGeometry(.135 + i * .0042, .012, 6, 20), streif, 0, .1 + i * .11, 0); ri.rotation.set(Math.PI / 2 + (i % 2 ? .18 : -.18), 0, 0); ri.scale.set(1, 1, 1); mu.add(ri); }
  [-.06, .02].forEach((y, i) => { const ri = H.netz(new T.TorusGeometry(.148, .01, 6, 20), streif, 0, y, 0); ri.rotation.x = Math.PI / 2 + (i ? .3 : -.2); kopf.add(ri); });
  const lose = H.netz(new T.BoxGeometry(.04, .3, .01), binde, .16, .78, .14); lose.rotation.z = .3; mu.add(lose);
  /* Deckel mit freundlichem Gesicht */
  const deckel = new T.Group(); deckel.position.set(.62, 0, -.05); deckel.rotation.set(-.08, -.5, -.08); g.add(deckel);
  deckel.add(H.netz(new T.BoxGeometry(.66, 1.6, .08), sarko, 0, .82, 0)); [.3, .5, .7, .9].forEach(y => deckel.add(H.netz(new T.BoxGeometry(.62, .07, .02), blau, 0, y, .045))); deckel.add(H.netz(new T.BoxGeometry(.62, .05, .02), H.farbe('#c8402a', .6), 0, 1.06, .045));
  deckel.add(kugel(.17, H.farbe('#e8b84a', .4, { metalness: .3 }), 0, 1.38, .05, 1, 1.15, .4)); deckel.add(H.netz(new T.BoxGeometry(.4, .24, .04), H.farbe('#2a5ab8', .6), 0, 1.3, .03));
  [-1, 1].forEach(s => { deckel.add(ohne(kugel(.03, H.farbe('#1a1a2a', .4), s * .06, 1.42, .11, 1.3, .8, .4))); });
  const m2 = ohne(H.netz(new T.TorusGeometry(.04, .008, 6, 12, Math.PI), H.farbe('#a83a2a', .6), 0, 1.33, .115)); m2.rotation.z = Math.PI; deckel.add(m2);
  return g; }
/* Statue: Mädchen mit Ball auf hohem Marmorsockel */
function musStatue(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = musMarmor(H), so = H.farbe('#d8d0c2', .6);
  g.add(H.netz(new T.BoxGeometry(.62, .1, .62), so, 0, .05, 0)); g.add(H.netz(new T.BoxGeometry(.5, .72, .5), m, 0, .46, 0)); g.add(H.netz(new T.BoxGeometry(.62, .08, .62), so, 0, .86, 0));
  const y = .9, P = (x, yy) => new T.Vector2(x, yy);
  g.add(H.netz(new T.LatheGeometry([P(.001, 0), P(.2, 0), P(.17, .3), P(.12, .5), P(.13, .68), P(.08, .74), P(.001, .76)], 20), m, 0, y, 0));
  g.add(H.netz(new T.CylinderGeometry(.04, .045, .06, 10), m, 0, y + .77, 0)); g.add(kugel(.11, m, 0, y + .9, 0, 1, 1.08, 1)); g.add(kugel(.06, m, 0, y + .96, -.09));
  const arm = H.netz(new T.CylinderGeometry(.035, .03, .34, 10), m, .16, y + .82, 0); arm.rotation.z = -.5; g.add(arm); g.add(kugel(.09, m, .26, y + 1.04, 0));
  const arm2 = H.netz(new T.CylinderGeometry(.035, .03, .36, 10), m, -.14, y + .5, .02); arm2.rotation.z = .2; g.add(arm2); return g; }
/* Büste auf Säule */
function musBueste(H){ const T = H.T, g = new T.Group(), { kugel, ohne } = tierHilfen(H), m = musMarmor(H), so = H.farbe('#d8d0c2', .6);
  g.add(H.netz(new T.CylinderGeometry(.24, .26, .08, 20), so, 0, .04, 0)); g.add(H.netz(new T.CylinderGeometry(.17, .19, 1.0, 20), m, 0, .58, 0)); g.add(H.netz(new T.BoxGeometry(.42, .07, .42), so, 0, 1.11, 0));
  g.add(kugel(.2, m, 0, 1.24, 0, 1.25, .55, .7)); g.add(H.netz(new T.CylinderGeometry(.05, .06, .1, 10), m, 0, 1.36, 0)); g.add(kugel(.12, m, 0, 1.5, 0, 1, 1.1, 1));
  for(let i = 0; i < 9; i++){ const a = i / 9 * Math.PI * 1.4 - Math.PI * .2; g.add(kugel(.04, m, Math.cos(a) * .1, 1.56 + Math.sin(a) * .05, -Math.abs(Math.sin(a)) * .06 - .02)); }
  const mu = ohne(H.netz(new T.TorusGeometry(.03, .006, 6, 12, Math.PI), H.farbe('#a8a090', .6), 0, 1.46, .11)); mu.rotation.z = Math.PI; g.add(mu); return g; }
/* große Goldmünze auf rotem Kissen und Sockel */
function musMuenze(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = musMarmor(H), gold = musGold(H);
  const tex = H.leinwand(256, 256, (c, b, h) => { c.fillStyle = '#e0a830'; c.fillRect(0, 0, b, h); c.strokeStyle = '#8a5a10'; c.lineWidth = 8; c.beginPath(); c.arc(128, 128, 110, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 3; for(let i = 0; i < 36; i++){ const a = i / 36 * Math.PI * 2; c.beginPath(); c.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); c.lineTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); c.stroke(); }
    c.fillStyle = '#9a6a14'; c.beginPath(); c.moveTo(70, 150); c.lineTo(70, 90); c.lineTo(98, 120); c.lineTo(128, 80); c.lineTo(158, 120); c.lineTo(186, 90); c.lineTo(186, 150); c.fill(); c.fillRect(70, 158, 116, 16); });
  g.add(H.netz(new T.BoxGeometry(.4, .7, .4), m, 0, .35, 0)); g.add(H.netz(new T.BoxGeometry(.46, .06, .46), H.farbe('#d8d0c2', .6), 0, .72, 0));
  g.add(kugel(.2, H.farbe('#a82a3a', .9), 0, .79, 0, 1, .3, 1));
  const mz = H.netz(new T.CylinderGeometry(.19, .19, .04, 32), gold, 0, 1.02, 0); mz.rotation.x = Math.PI / 2 - .15; g.add(mz);
  const bild = H.netz(new T.CircleGeometry(.185, 32), new T.MeshBasicMaterial({ map: tex, color: '#f4ecd8', toneMapped: false }), 0, 1.02, 0, false); bild.rotation.x = -.15; bild.translateZ(.021); g.add(bild); const rand = H.netz(new T.TorusGeometry(.19, .018, 8, 32), H.farbe('#a8781a', .35, { metalness: .4 }), 0, 1.02, 0); rand.rotation.x = -.15; g.add(rand);
  [[-.12, .08], [.12, .1], [.02, .14]].forEach(([x, zz]) => g.add(H.netz(new T.CylinderGeometry(.045, .045, .012, 18), gold, x, .82, zz)));
  g.add(H.netz(new T.BoxGeometry(.12, .06, .06), gold, 0, .84, -.04)); return g; }
/* Absperrkordel zwischen Pfosten */
function musKordel(H, s, punkte){ const T = H.T, gold = musGold(H), rot = H.farbe('#b8202a', .8);
  punkte.forEach(([x, zz]) => { s.add(H.netz(new T.CylinderGeometry(.14, .16, .04, 18), gold, x, .02, zz)); s.add(H.netz(new T.CylinderGeometry(.025, .025, .9, 8), gold, x, .47, zz)); s.add(H.netz(new T.SphereGeometry(.055, 12, 10), gold, x, .94, zz)); });
  for(let i = 0; i < punkte.length - 1; i++){ const [x1, z1] = punkte[i], [x2, z2] = punkte[i + 1];
    const k = new T.QuadraticBezierCurve3(new T.Vector3(x1, .86, z1), new T.Vector3((x1 + x2) / 2, .5, (z1 + z2) / 2), new T.Vector3(x2, .86, z2)); s.add(H.netz(new T.TubeGeometry(k, 16, .025, 6), rot, 0, 0, 0)); } }
/* Bank mit gepolstertem Sitz */
function musBank(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#6a4428', .7), polster = H.farbe('#2a5a8a', .85);
  g.add(H.netz(new T.BoxGeometry(1.5, .1, .46), polster, 0, .44, 0)); g.add(H.netz(new T.BoxGeometry(1.56, .05, .5), holz, 0, .37, 0));
  [-1, 1].forEach(s => [-1, 1].forEach(t => g.add(H.netz(new T.BoxGeometry(.07, .36, .07), holz, s * .7, .18, t * .18)))); g.add(H.netz(new T.BoxGeometry(1.4, .04, .04), holz, 0, .12, 0)); return g; }
/* Infotafel ohne Text: schräges Pult mit Bild */
function musInfotafel(H, malen, farbe){ const T = H.T, g = new T.Group(), fuss = H.farbe('#3a3e46', .5, { metalness: .3 });
  g.add(H.netz(new T.CylinderGeometry(.14, .16, .03, 16), fuss, 0, .015, 0)); g.add(H.netz(new T.CylinderGeometry(.03, .03, .9, 8), fuss, 0, .45, 0));
  const pult = new T.Group(); pult.position.set(0, .95, 0); pult.rotation.x = -.7; g.add(pult);
  pult.add(H.netz(new T.BoxGeometry(.62, .46, .04), H.farbe(farbe || '#2a5a8a', .6), 0, 0, 0));
  pult.add(H.netz(new T.PlaneGeometry(.54, .38), new T.MeshBasicMaterial({ map: H.leinwand(256, 180, malen), toneMapped: false }), 0, 0, .021, false)); return g; }
function musTafelDino(c, b, h){ c.fillStyle = '#fff6dc'; c.fillRect(0, 0, b, h); c.fillStyle = '#3a9a4a'; c.beginPath(); c.ellipse(b * .45, h * .6, b * .2, h * .16, 0, 0, Math.PI * 2); c.fill();
  c.lineWidth = 16; c.strokeStyle = '#3a9a4a'; c.lineCap = 'round'; c.beginPath(); c.moveTo(b * .58, h * .55); c.quadraticCurveTo(b * .72, h * .4, b * .74, h * .18); c.stroke(); c.beginPath(); c.moveTo(b * .28, h * .62); c.quadraticCurveTo(b * .12, h * .7, b * .06, h * .58); c.stroke();
  [.33, .42, .5, .58].forEach(x => c.fillRect(b * x, h * .7, 10, h * .2)); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(b * .755, h * .16, 4, 0, Math.PI * 2); c.fill(); c.fillStyle = '#e0a020'; c.fillRect(0, h * .92, b, h * .08); }
function musTafelKrug(c, b, h){ c.fillStyle = '#fff6dc'; c.fillRect(0, 0, b, h); c.fillStyle = '#c8643a'; c.beginPath(); c.moveTo(b * .42, h * .15); c.lineTo(b * .58, h * .15); c.quadraticCurveTo(b * .78, h * .5, b * .6, h * .85); c.lineTo(b * .4, h * .85); c.quadraticCurveTo(b * .22, h * .5, b * .42, h * .15); c.fill();
  c.fillStyle = '#3a2418'; c.fillRect(b * .33, h * .45, b * .34, 6); c.fillStyle = '#8a4ab8'; c.fillRect(0, h * .92, b, h * .08); }
function musTafelMumie(c, b, h){ c.fillStyle = '#fff6dc'; c.fillRect(0, 0, b, h); c.fillStyle = '#e0b040'; c.beginPath(); c.moveTo(b * .1, h * .85); c.lineTo(b * .3, h * .2); c.lineTo(b * .5, h * .85); c.fill();
  c.beginPath(); c.moveTo(b * .45, h * .85); c.lineTo(b * .62, h * .35); c.lineTo(b * .8, h * .85); c.fill(); c.fillStyle = '#ffd040'; c.beginPath(); c.arc(b * .82, h * .2, 16, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2a5ab8'; c.fillRect(0, h * .92, b, h * .08); }
/* Säule an der Wand (Pilaster) */
function musSaeule(H, h){ const T = H.T, g = new T.Group(), m = musMarmor(H), so = H.farbe('#d8ccb8', .6);
  g.add(H.netz(new T.BoxGeometry(.5, .2, .3), so, 0, .1, 0)); g.add(H.netz(new T.CylinderGeometry(.18, .2, h - .4, 20, 1, false, -Math.PI / 2, Math.PI), m, 0, h / 2, 0)); g.add(H.netz(new T.BoxGeometry(.5, .2, .3), so, 0, h - .1, 0)); return g; }
/* Wandlampe: leuchtet nachts (Material 'fenster') */
function musWandlampe(H, lampM){ const T = H.T, g = new T.Group(), gold = musGold(H);
  g.add(H.netz(new T.BoxGeometry(.08, .16, .04), gold, 0, 0, .02, false)); g.add(H.netz(new T.CylinderGeometry(.015, .015, .2, 6), gold, 0, .02, .1, false).rotateX(Math.PI / 2));
  g.add(H.netz(new T.CylinderGeometry(.07, .12, .14, 16, 1, true), H.farbe('#f4e8c8', .6, { side: T.DoubleSide }), 0, .1, .2, false)); g.add(H.netz(new T.SphereGeometry(.06, 12, 10), lampM, 0, .07, .2, false)); return g; }

BUEHNEN.museum = {
  titel: 'Museumssaal mit Dinosaurier-Skelett, Gemälden, Vitrinen, Ritterrüstung und Mumie',
  plaetze: { 1: 'vor dem Dinosaurier', 2: 'bei der Mumie', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'bei der Ritterrüstung', 7: 'an den Vitrinen links', 8: 'an der Bank', 9: 'bei der Statue', 10: 'mitten im Saal' },
  bauen(o){ const { H, T, z } = neueBuehne('museum', o, { pos: [0, 1.75, 8.8], ziel: [0, 1.3, 0] }); const s = z.szene, zeit = o.zeit || 'tag', h = 3.9;
    innenRaum(H, z, o, { b: 10, t: 8, h, wand: '#5f8a86', sockel: '#4a3a30', decke: '#efe6d4', boden: 'stein', bodenFarbe: '#bba98e', lampe: '#3a3a3a', rahmen: '#f4efe6', lampen: [[-3, -.9], [3, -.9]],
      fenster: [{ seite: 'hinten', x: -3.75, y: 2.95, b: 1.0, h: 1.0 }, { seite: 'hinten', x: 3.75, y: 2.95, b: 1.0, h: 1.0 }, { seite: 'links', z: .6, y: 2.4, b: 1.6, h: 1.8 }, { seite: 'rechts', z: .6, y: 2.4, b: 1.6, h: 1.8 }] });
    const lampM = H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: zeit === 'abend' || zeit === 'nacht' ? 1.4 : .25 }); lampM.name = 'fenster';
    /* Oberlicht in der Decke: Himmel scheint herein, nachts dunkel */
    const himmelM = new T.MeshBasicMaterial({ color: zeit === 'nacht' ? '#18204a' : '#ffffff', map: zeit === 'nacht' ? null : himmelVerlauf(T, zeit === 'abend' ? '#5a64a8' : '#5f9ae0', zeit === 'abend' ? '#f4a878' : '#d4ecfa'), toneMapped: false }); himmelM.name = 'himmel';
    const ober = H.netz(new T.PlaneGeometry(3.2, 2.2), himmelM, 0, h - .01, -1.6, false); ober.rotation.x = Math.PI / 2; s.add(ober);
    const rahmenM = H.farbe('#f4efe6', .6); [[0, -2.7, 3.4, .14], [0, -.5, 3.4, .14], [0, -1.6, .08, 2.2]].forEach(([x, zz, bb, tt]) => s.add(H.netz(new T.BoxGeometry(bb, .1, tt), rahmenM, x, h - .06, zz, false)));
    [-1.7, 1.7].forEach(x => s.add(H.netz(new T.BoxGeometry(.14, .1, 2.34), rahmenM, x, h - .06, -1.6, false)));
    /* Zierleiste oben an den Wänden, Säulen an der Rückwand */
    s.add(H.netz(new T.BoxGeometry(10, .14, .1), H.farbe('#e8d8b0', .6), 0, h - .3, -3.96, false));
    [-2.6, 2.6].forEach(x => { const sa = musSaeule(H, h); sa.position.set(x, 0, -3.88); s.add(sa); });
    /* Podest mit Dinosaurier, davor Absperrkordeln */
    s.add(H.netz(new T.BoxGeometry(4.8, .2, 1.9), H.farbe('#8a7a66', .8), -.2, .1, -2.55)); s.add(H.netz(new T.BoxGeometry(4.9, .04, 2.0), H.farbe('#6a5a48', .7), -.2, .21, -2.55));
    const dino = musDino(H); dino.position.set(-.35, .23, -2.6); dino.rotation.y = .08; s.add(dino);
    musKordel(H, s, [[-2.7, -1.25], [-1.25, -1.25], [.2, -1.25], [1.65, -1.25], [2.1, -1.7]]);
    /* Gemälde an der Rückwand und an den Seitenwänden */
    [[-1.3, 2.75, 1.5, .85, musMalLandschaft], [1.7, 1.75, .7, .85, musMalPortrait], [-3.75, 1.5, .8, .6, musMalMeer], [3.75, 1.5, .8, .6, musMalSterne]].forEach(([x, y, b, hh, f]) => { const bi = musGemaelde(H, b, hh, f); bi.position.set(x, y, -3.96); s.add(bi); });
    [[-1, -1.6, musMalBlumen], [1, -1.6, musMalLandschaft], [-1, 2.6, musMalSterne], [1, 2.6, musMalMeer]].forEach(([sg, zz, f]) => { const bi = musGemaelde(H, 1.0, .75, f); bi.position.set(sg * 4.96, 1.55, zz); bi.rotation.y = -sg * Math.PI / 2; s.add(bi); });
    /* Wandlampen über den kleinen Gemälden */
    [-3.75, 3.75, -1.3].forEach((x, i) => { const wl = musWandlampe(H, lampM); wl.position.set(x, i < 2 ? 2.1 : 3.4, -3.98); s.add(wl); });
    /* Mumie links hinten, Ritterrüstung rechts hinten */
    const mu = musMumie(H); mu.position.set(-3.85, 0, -3.35); mu.rotation.y = .35; s.add(mu);
    const ru = musRuestung(H); ru.position.set(3.65, 0, -3.3); ru.rotation.y = -.35; s.add(ru);
    /* Vitrinen links, Büste und Vitrine rechts */
    [['krug', -3.3, -.9], ['steine', -3.3, .25], ['muenzen', 3.3, .3]].forEach(([inh, x, zz]) => { const v = musVitrine(H, inh); v.position.set(x, 0, zz); v.rotation.y = x < 0 ? .5 : -.5; s.add(v); });
    const bu = musBueste(H); bu.position.set(3.2, 0, -1.0); bu.rotation.y = -.4; s.add(bu);
    /* Infotafeln ohne Text */
    [[musTafelDino, '#3a9a4a', 2.55, -1.35, -.5], [musTafelMumie, '#2a5ab8', -2.9, -2.1, .6], [musTafelKrug, '#8a4ab8', -2.4, -.35, .7]].forEach(([f, fa, x, zz, r]) => { const t2 = musInfotafel(H, f, fa); t2.position.set(x, 0, zz); t2.rotation.y = r; s.add(t2); });
    /* vorn: Statue links, Bank rechts, Fossil-Scheibe, Pflanzen, langer Läufer */
    const st = musStatue(H); st.position.set(-2.7, 0, 2.4); st.rotation.y = .4; s.add(st);
    const ba = musBank(H); ba.position.set(2.75, 0, 2.3); ba.rotation.y = -Math.PI / 2 + .25; s.add(ba);
    const fo = musFossil(H); fo.position.set(2.9, 0, 1.15); fo.rotation.y = -.6; fo.scale.setScalar(1.2); s.add(fo);
    [[-4.4, -3.6], [4.4, -1.9], [-3.9, 3.6], [3.9, 3.8]].forEach(([x, zz]) => { const pf = dingPflanze(H, true); pf.position.set(x, 0, zz); s.add(pf); });
    const tp = dingTeppich(H, 1.6, 9, '#a8302a', '#e8c060'); tp.position.set(0, 0, 3.4); s.add(tp);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .5, -.6, -.15); P(2, -2.75, -1.45, .5); P(3, 0, 3.4, 0); P(4, -1.0, 4.3, .3); P(5, 1.0, 4.3, -.3);
    P(6, 2.75, -2.15, -.5); P(7, -1.9, .4, .5); P(8, 1.55, 2.2, -.4); P(9, -1.5, 3.0, .3); P(10, -.5, 1.5, .1);
    return z; }
};
TEILE['dino-skelett-klein'] = { art: 'ding', text: 'kleines Dinosaurier-Skelett auf einem Holzsockel', bauen: H => { const g = new H.T.Group(); g.add(H.netz(new H.T.BoxGeometry(1.5, .1, .5), H.farbe('#6a4428', .7), 0, .05, 0)); const d = musDino(H, true); d.scale.setScalar(.3); d.position.set(-.1, .1, 0); g.add(d); return g; } };
TEILE.vitrine = { art: 'ding', text: 'Glasvitrine mit einem alten Krug', bauen: H => musVitrine(H, 'krug') };
TEILE.gemaelde = { art: 'ding', text: 'Gemälde im Goldrahmen auf einer Staffelei', bauen: H => musStaffelei(H) };
TEILE.mumie = { art: 'ding', text: 'freundliche Mumie im offenen Sarkophag', bauen: H => musMumie(H) };
TEILE.ritterruestung = { art: 'ding', text: 'Ritterrüstung mit rotem Federbusch (ohne Waffe)', bauen: H => musRuestung(H) };
TEILE.fossil = { art: 'ding', text: 'Steinscheibe mit versteinerter Ammonit-Schnecke', bauen: H => musFossil(H) };
TEILE.muenze = { art: 'ding', text: 'große Goldmünze auf rotem Kissen', bauen: H => musMuenze(H) };
TEILE.statue = { art: 'ding', text: 'Marmorstatue: Mädchen mit Ball auf einem Sockel', bauen: H => musStatue(H) };

/* ===================== BÜHNE: SPORTPLATZ =====================
   Fußballplatz draußen: Rasen mit weißen Linien, großes Tor mit Netz, Ballfangzaun, Spielerbank, Flutlichtmasten, Vereinsheim, Bäume.
   Alle Hilfsfunktionen dieser Datei beginnen mit spl. */
/* Rasen mit gemähten Streifen und Linien. Feld: x von -7 bis 7, z von -5.5 (Torlinie) bis 8.5 */
function splRasen(H, j){ const hell = j.schnee ? '#eef3f8' : '#5f9e3c', dunkel = j.schnee ? '#e2e9f2' : '#538f33';
  return H.leinwand(1024, 1024, (g, b, h) => { const px = x => (x + 7) / 14 * b, pz = zz => (zz + 5.5) / 14 * h;
    for(let i = 0; i < 10; i++){ g.fillStyle = i % 2 ? hell : dunkel; g.fillRect(0, i * h / 10, b, h / 10 + 1); }
    g.strokeStyle = j.schnee ? 'rgba(255,255,255,.35)' : '#f6f6f0'; g.lineWidth = 7;
    const linie = (x1, z1, x2, z2) => { g.beginPath(); g.moveTo(px(x1), pz(z1)); g.lineTo(px(x2), pz(z2)); g.stroke(); };
    linie(-6.9, -5.5, 6.9, -5.5); linie(-6.9, -5.5, -6.9, 8.5); linie(6.9, -5.5, 6.9, 8.5);
    linie(-3.6, -5.5, -3.6, -1.5); linie(3.6, -5.5, 3.6, -1.5); linie(-3.6, -1.5, 3.6, -1.5);
    linie(-1.7, -5.5, -1.7, -4.4); linie(1.7, -5.5, 1.7, -4.4); linie(-1.7, -4.4, 1.7, -4.4);
    g.beginPath(); g.arc(px(0), pz(-1.5), 1.25 / 14 * b, 0, Math.PI); g.stroke();
    g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(px(0), pz(-2.6), 9, 0, Math.PI * 2); g.fill();
    linie(-6.9, 7.6, 6.9, 7.6); }); }
/* Tor mit Netz: steht auf der Torlinie, Öffnung zeigt nach vorn (+z) */
function splTor(H, breite, hoehe){ const T = H.T, g = new T.Group(), weiss = H.farbe('#fafafa', .35), r = .06 * Math.max(.5, hoehe / 2);
  [-1, 1].forEach(s => g.add(H.netz(new T.CylinderGeometry(r, r, hoehe, 12), weiss, s * breite / 2, hoehe / 2, 0)));
  const latte = H.netz(new T.CylinderGeometry(r, r, breite + r * 2, 12), weiss, 0, hoehe, 0); latte.rotation.z = Math.PI / 2; g.add(latte);
  const tief = hoehe * .55, metall = H.farbe('#9aa2aa', .4, { metalness: .5 });
  [-1, 1].forEach(s => { const st = H.netz(new T.CylinderGeometry(r * .5, r * .5, Math.hypot(tief, hoehe), 8), metall, s * breite / 2, hoehe / 2, -tief / 2); st.rotation.x = -Math.atan2(tief, hoehe); g.add(st); });
  const netzTex = H.leinwand(128, 128, (c, b, h) => { c.clearRect(0, 0, b, h); c.strokeStyle = '#ffffff'; c.lineWidth = 3; for(let i = 0; i <= 8; i++){ c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 16); c.lineTo(b, i * 16); c.stroke(); } });
  netzTex.wrapS = netzTex.wrapT = T.RepeatWrapping; netzTex.repeat.set(breite * 2.2, hoehe * 2.2);
  const nm = new T.MeshStandardMaterial({ map: netzTex, transparent: true, alphaTest: .3, side: T.DoubleSide, roughness: .9 }); nm.userData.ohneUmriss = true;
  const hinten = H.netz(new T.PlaneGeometry(breite, Math.hypot(tief, hoehe)), nm, 0, hoehe / 2, -tief / 2, false); hinten.rotation.x = -Math.atan2(tief, hoehe); g.add(hinten);
  [-1, 1].forEach(s => { const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, hoehe, 0, 0, 0, -tief], 3)); sg.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 0, 1, 1, 0], 2)); sg.computeVertexNormals();
    const seite = new T.Mesh(sg, nm); seite.position.x = s * breite / 2; g.add(seite); });
  return g; }
function splBank(H){ const T = H.T, g = new T.Group(), rahmen = H.farbe('#8a9096', .4, { metalness: .5 }), sitz = H.farbe('#2a6ac8', .5);
  for(let i = 0; i < 4; i++) g.add(H.netz(new T.BoxGeometry(.42, .08, .42), sitz, -.69 + i * .46, .45, 0));
  for(let i = 0; i < 4; i++) g.add(H.netz(new T.BoxGeometry(.42, .4, .06), sitz, -.69 + i * .46, .7, -.2));
  g.add(H.netz(new T.BoxGeometry(2, .05, .05), rahmen, 0, .4, 0));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.06, 1.7, .06), rahmen, s * 1.05, .85, -.45)); g.add(H.netz(new T.BoxGeometry(.06, .45, .06), rahmen, s * .95, .22, 0)); });
  const dach = new T.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .45, roughness: .2, side: T.DoubleSide }); dach.userData.ohneUmriss = true;
  const d = H.netz(new T.BoxGeometry(2.3, .04, 1.1), dach, 0, 1.72, -.05, false); d.rotation.x = .12; g.add(d);
  const w = H.netz(new T.BoxGeometry(2.3, 1.3, .04), dach, 0, 1.05, -.5, false); g.add(w);
  return g; }
function splMast(H, hoehe){ const T = H.T, g = new T.Group(), metall = H.farbe('#a4acb4', .4, { metalness: .5 });
  g.add(H.netz(new T.CylinderGeometry(.09, .14, hoehe, 10), metall, 0, hoehe / 2, 0));
  const lampe = H.farbe('#f4f0dc', .4, { emissive: new T.Color('#fff4c0'), emissiveIntensity: .25 }); lampe.name = 'fenster';
  const kopf = new T.Group(); kopf.position.y = hoehe;
  kopf.add(H.netz(new T.BoxGeometry(1.4, .9, .2), H.farbe('#5a6068', .5), 0, .3, 0));
  for(let i = 0; i < 3; i++) for(let k = 0; k < 2; k++) kopf.add(H.netz(new T.BoxGeometry(.36, .3, .05), lampe, -.44 + i * .44, .1 + k * .4, .12, false));
  kopf.rotation.x = .35; g.add(kopf); return g; }
function splHeim(H){ const T = H.T, g = new T.Group(), wand = H.farbe('#f0e2c4', .85), dach = H.farbe('#b8452e', .8);
  g.add(H.netz(new T.BoxGeometry(5, 2.6, 3.2), wand, 0, 1.3, 0));
  const d = H.netz(new T.CylinderGeometry(.01, 2.9, 1.3, 4, 1), dach, 0, 3.25, 0); d.rotation.y = Math.PI / 4; d.scale.set(1.25, 1, .85); g.add(d);
  const glas = H.farbe('#8ac0dc', .2, { emissive: new T.Color('#ffc26a'), emissiveIntensity: 0 }); glas.name = 'fenster';
  [-1.6, 0, 1.6].forEach(x => g.add(H.netz(new T.BoxGeometry(.9, .8, .05), glas, x, 1.6, 1.61, false)));
  g.add(H.netz(new T.BoxGeometry(.9, 1.7, .05), H.farbe('#6a4a2a', .8), -.8, .85, 1.62, false));
  const fahne = H.netz(new T.CylinderGeometry(.04, .04, 4.6, 8), H.farbe('#d8d8d8', .4, { metalness: .4 }), 2.9, 2.3, 1.2); g.add(fahne);
  g.add(H.netz(new T.BoxGeometry(.04, .7, 1.1), H.farbe('#2a8a4a', .7), 2.9, 4.2, 1.75, false));
  return g; }
function splZaun(H, breite, hoehe){ const T = H.T, g = new T.Group(), metall = H.farbe('#7a8a7a', .5, { metalness: .3 });
  const n = Math.round(breite / 3); for(let i = 0; i <= n; i++) g.add(H.netz(new T.CylinderGeometry(.05, .05, hoehe, 8), metall, -breite / 2 + i * breite / n, hoehe / 2, 0));
  const t = H.leinwand(64, 64, (c, b, h) => { c.clearRect(0, 0, b, h); c.strokeStyle = '#3a4a3a'; c.lineWidth = 2; for(let i = -1; i <= 4; i++){ c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16 + 32, h); c.stroke(); c.beginPath(); c.moveTo(i * 16 + 32, 0); c.lineTo(i * 16, h); c.stroke(); } });
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(breite * 2, hoehe * 2);
  const m = new T.MeshStandardMaterial({ map: t, transparent: true, alphaTest: .3, side: T.DoubleSide, roughness: .8 }); m.userData.ohneUmriss = true;
  g.add(H.netz(new T.PlaneGeometry(breite, hoehe), m, 0, hoehe / 2, 0, false)); return g; }

BUEHNEN.sportplatz = {
  titel: 'Sportplatz mit Fußballtor, Rasen, Spielerbank und Flutlicht',
  plaetze: { 1: 'im Tor', 2: 'im Strafraum links', 3: 'im Strafraum rechts', 4: 'Spielfeld Mitte links', 5: 'Spielfeld Mitte rechts', 6: 'an der Spielerbank', 7: 'am Spielfeldrand rechts', 8: 'vorn links', 9: 'vorn rechts', 10: 'auf dem Elfmeterpunkt' },
  bauen(o){ const { H, T, z } = neueBuehne('sportplatz', o, { pos: [0, 1.75, 9.4], ziel: [0, .9, -1] }); const szene = z.szene, j = jz(o);
    z.hoehe = () => 0;
    szene.add(bodenFeld(H, 90, 60, (x, zz) => (Math.abs(x) < 9 && zz > -9 && zz < 12) ? 0 : Math.min(.6, Math.max(0, (Math.max(Math.abs(x) - 9, -9 - zz, zz - 12)) * .05)), () => H.zufall() < .5 ? j.gras : j.gras2));
    const rasenM = H.farbe('#ffffff', .95, { map: splRasen(H, j) }); rasenM.userData.bildBehalten = true;
    const rasen = H.netz(new T.PlaneGeometry(14, 14), rasenM, 0, .015, 1.5, false); rasen.rotation.x = -Math.PI / 2; szene.add(rasen);
    /* Großes Tor hinten in der Mitte */
    const tor = splTor(H, 4.6, 1.95); tor.position.set(0, 0, -5.5); szene.add(tor);
    /* Ballfangzaun hinter dem Tor, Bäume und Hügel dahinter */
    const zaun = splZaun(H, 22, 3.2); zaun.position.set(0, 0, -8.4); szene.add(zaun);
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    for(let i = 0; i < 20; i++){ const x = -22 + i * 2.3 + H.zufall(), zz = -11 - H.zufall() * 5; szene.add(i % 3 === 1 ? bTanne(H, x, zz, 0, 7 + H.zufall() * 4, rinde, bm) : bBaum(H, x, zz, 0, 6 + H.zufall() * 3, rinde, bm)); }
    [[-30, -40, 22], [8, -46, 26], [36, -40, 20]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(j.schnee ? '#e4ecf4' : '#5d8a4a', 1), x, -2, zz, false); h.scale.y = .35; szene.add(h); });
    /* Spielerbank links, Vereinsheim rechts hinten, Flutlicht in den Ecken */
    const bank = splBank(H); bank.position.set(-4.4, 0, -1.9); bank.rotation.y = Math.PI / 2 - .25; szene.add(bank);
    const heim = splHeim(H); heim.position.set(8.4, 0, -6.6); heim.rotation.y = -.45; szene.add(heim);
    [[-8.2, -6.4], [8.2, -3.2], [-8.6, 5.5]].forEach(([x, zz]) => { const m = splMast(H, 9); m.position.set(x, 0, zz); m.rotation.y = Math.atan2(-x, -zz - 1); szene.add(m); });
    /* Eckfahnen */
    [[-6.9, -5.5], [6.9, -5.5]].forEach(([x, zz]) => { szene.add(H.netz(new T.CylinderGeometry(.025, .025, 1.3, 6), H.farbe('#f0f0f0', .4), x, .65, zz)); szene.add(H.netz(new T.BoxGeometry(.03, .3, .4), H.farbe('#e8d020', .6), x, 1.15, zz + .2, false)); });
    /* Büsche am Rand vorn */
    if(!j.schnee) [[-6.5, 6.6], [6.2, 6.0], [-5.6, 7.8]].forEach(([x, zz], i) => szene.add(H.kopie('fern_02', 2.2, x, 0, zz, i)));
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, 0, -4.9, 0); P(2, -1.7, -3.1, .3); P(3, 1.7, -3.1, -.3); P(4, -.8, .2, .2); P(5, .8, .2, -.2);
    P(6, -2.6, -1.6, .6); P(7, 2.6, -1.3, -.6); P(8, -1.5, 3.6, .3); P(9, 1.5, 3.6, -.3); P(10, 0, -2.6, 0);
    return z; }
};
TEILE.fussballtor = { art: 'ding', text: 'kleines Fußballtor mit Netz', bauen: H => splTor(H, 1.6, .9) };
TEILE.fussball = { art: 'ding', text: 'Fußball (schwarz-weiß)', bauen: H => { const T = H.T, g = new T.Group(), t = H.leinwand(256, 128, (c, b, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, b, h); c.fillStyle = '#1a1a1a';
    for(let i = 0; i < 6; i++) for(let k = 0; k < 3; k++){ const x = (i + (k % 2) * .5) * b / 6, y = (k + .5) * h / 3; c.beginPath(); for(let e = 0; e < 5; e++){ const a = e / 5 * Math.PI * 2 - Math.PI / 2; c.lineTo(x + Math.cos(a) * 11, y + Math.sin(a) * 11); } c.closePath(); c.fill(); } });
  const m = H.farbe('#ffffff', .5, { map: t }); m.userData.bildBehalten = true; g.add(H.netz(new T.SphereGeometry(.13, 24, 16), m, 0, .13, 0)); return g; } };

/* ===================== BÜHNE: SUPERMARKT =====================
   Heller Supermarkt: Warenregal, Kühlregal, Obst- und Gemüsestand, Kasse mit Band, Dosen-Pyramide, Eingangstür.
   Alle Hilfsfunktionen dieser Datei beginnen mit smk. */
const SMK_FARBEN = ['#e04a3a', '#3a7ad8', '#f0b020', '#3aa85a', '#8a5ac8', '#f07a2a', '#2ab0b0', '#e86aa0', '#c8302a', '#6a9a2a'];
/* Gemeinsame Stoffe, Formen und gemalte Etiketten (ohne Schrift) */
function smkStoffe(H){ if(H._smk) return H._smk; const T = H.T, S = { tex: {}, mat: {} };
  S.metall = H.farbe('#c4cad0', .35, { metalness: .6 }); S.dunkel = H.farbe('#34383e', .5); S.weiss = H.farbe('#f6f6f2', .6);
  S.holz = H.farbe('#dcaa66', .8); S.holzD = H.farbe('#b7834a', .8);
  S.kugel = new T.SphereGeometry(1, 14, 10);
  S.etikett = (farbe, art) => { const k = art + farbe; if(S.tex[k]) return S.tex[k];
    const z2 = SMK_FARBEN[(Math.max(0, SMK_FARBEN.indexOf(farbe)) + 3) % SMK_FARBEN.length];
    S.tex[k] = H.leinwand(art === 'pack' ? 64 : 128, art === 'pack' ? 96 : 64, (g, b, h) => { g.fillStyle = farbe; g.fillRect(0, 0, b, h); g.fillStyle = '#ffffff';
      if(art === 'pack'){ g.fillRect(0, h * .3, b, h * .38); g.fillStyle = z2; g.beginPath(); g.arc(b * .5, h * .49, h * .14, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(b * .15, h * .8, b * .7, h * .06); g.fillRect(b * .3, h * .1, b * .4, h * .08); }
      else { g.beginPath(); g.moveTo(0, h * .3); g.bezierCurveTo(b * .3, h * .15, b * .6, h * .45, b, h * .3); g.lineTo(b, h * .72); g.bezierCurveTo(b * .6, h * .87, b * .3, h * .57, 0, h * .72); g.fill();
        g.fillStyle = z2; [.25, .75].forEach(p => { g.beginPath(); g.arc(b * p, h * .5, h * .14, 0, Math.PI * 2); g.fill(); }); } });
    return S.tex[k]; };
  S.stoff = (farbe, art) => { const k = (art || 'x') + farbe; if(!S.mat[k]) S.mat[k] = art ? H.farbe('#ffffff', .55, { map: S.etikett(farbe, art) }) : H.farbe(farbe, .55); return S.mat[k]; };
  S.gitter = (farbe, dick) => { const k = 'g' + farbe + (dick || 6); if(!S.tex[k]) S.tex[k] = H.leinwand(128, 128, (g, b, h) => { g.clearRect(0, 0, b, h); g.strokeStyle = farbe; g.lineWidth = dick || 6;
      for(let i = 0; i <= 8; i++){ g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(b, i * 16); g.stroke(); } });
    return new T.MeshStandardMaterial({ map: S.tex[k], transparent: true, alphaTest: .4, side: T.DoubleSide, roughness: .4, metalness: .3 }); };
  S.geo = { pack: new T.BoxGeometry(.13, .22, .07), packV: new T.PlaneGeometry(.12, .2), dose: new T.CylinderGeometry(.045, .045, .11, 14), deckel: new T.CylinderGeometry(.045, .045, .01, 14),
    flasche: new T.CylinderGeometry(.04, .04, .17, 12), band: new T.CylinderGeometry(.041, .041, .07, 12), schulter: new T.CylinderGeometry(.015, .04, .05, 12), hals: new T.CylinderGeometry(.015, .015, .04, 8),
    kappe: new T.CylinderGeometry(.018, .018, .025, 8), glas: new T.CylinderGeometry(.045, .045, .09, 14), glasD: new T.CylinderGeometry(.048, .048, .022, 14) };
  H._smk = S; return S; }
/* Eine Ware fürs Regal, steht auf y = 0 */
function smkWare(H, S, art, farbe){ const T = H.T, g = new T.Group(), G = S.geo, f = S.stoff(farbe), z2 = S.stoff(SMK_FARBEN[(Math.max(0, SMK_FARBEN.indexOf(farbe)) + 5) % SMK_FARBEN.length]);
  if(art === 'pack'){ g.add(H.netz(G.pack, f, 0, .11, 0)); g.add(H.netz(G.packV, S.stoff(farbe, 'pack'), 0, .11, .036, false)); }
  else if(art === 'dose'){ g.add(H.netz(G.dose, S.stoff(farbe, 'dose'), 0, .055, 0)); g.add(H.netz(G.deckel, S.metall, 0, .113, 0, false)); }
  else if(art === 'flasche'){ g.add(H.netz(G.flasche, f, 0, .085, 0)); g.add(H.netz(G.band, S.stoff(farbe, 'dose'), 0, .09, 0, false)); g.add(H.netz(G.schulter, f, 0, .195, 0, false)); g.add(H.netz(G.hals, f, 0, .235, 0, false)); g.add(H.netz(G.kappe, z2, 0, .265, 0, false)); }
  else if(art === 'glas'){ g.add(H.netz(G.glas, S.stoff(farbe, 'dose'), 0, .045, 0)); g.add(H.netz(G.glasD, z2, 0, .1, 0, false)); }
  else if(art === 'tuete'){ const t = H.netz(S.kugel, S.stoff(farbe, 'pack'), 0, .12, 0); t.scale.set(.085, .12, .04); g.add(t); }
  return g; }
/* Preisleiste: graue Leiste mit gelben Preisschildern ohne Schrift */
function smkPreisleiste(H, breite){ const T = H.T, tex = H.leinwand(256, 32, (g, b, h) => { g.fillStyle = '#dfe3e6'; g.fillRect(0, 0, b, h);
    [20, 150].forEach(x => { g.fillStyle = '#ffe23a'; g.fillRect(x, 3, 84, 26); g.fillStyle = '#d8302a'; g.fillRect(x + 50, 7, 28, 18); g.fillStyle = '#555'; g.fillRect(x + 6, 9, 36, 4); g.fillRect(x + 6, 18, 24, 4); }); });
  tex.wrapS = T.RepeatWrapping; tex.repeat.set(Math.max(1, Math.round(breite / .7)), 1); return H.farbe('#ffffff', .6, { map: tex }); }
/* Wandregal mit Waren, Ebenen von unten nach oben mit den Sorten aus der Liste */
function smkRegal(H, S, breite, hoehe, sorten, rueckFarbe){ const T = H.T, g = new T.Group(), tief = .5, rahmen = H.farbe('#e8ecef', .5), ebenen = sorten.length, leiste = smkPreisleiste(H, breite);
  g.add(H.netz(new T.BoxGeometry(breite, hoehe, .04), H.farbe(rueckFarbe || '#3a9a6a', .7), 0, hoehe / 2, -tief / 2 + .02));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.06, hoehe, tief), rahmen, sg * (breite / 2 - .03), hoehe / 2, 0)));
  g.add(H.netz(new T.BoxGeometry(breite, .12, tief), H.farbe('#5a6068', .6), 0, .06, 0));
  g.add(H.netz(new T.BoxGeometry(breite + .04, .06, tief + .04), rahmen, 0, hoehe + .03, 0));
  const breiten = { pack: .15, dose: .1, flasche: .1, glas: .105, tuete: .19 };
  for(let i = 0; i < ebenen; i++){ const y = .12 + i * (hoehe - .16) / ebenen, art = sorten[i], w = breiten[art] || .15;
    if(i > 0) g.add(H.netz(new T.BoxGeometry(breite - .1, .03, tief - .04), rahmen, 0, y, 0));
    g.add(H.netz(new T.BoxGeometry(breite - .1, .05, .015), leiste, 0, y - .01, tief / 2 - .01, false));
    let x = -breite / 2 + .1 + w / 2, k = 0, f = SMK_FARBEN[(i * 3) % SMK_FARBEN.length];
    while(x < breite / 2 - .08 - w / 2){ if(k % 4 === 0) f = SMK_FARBEN[Math.floor(H.zufall() * SMK_FARBEN.length)];
      const wa = smkWare(H, S, art, f); wa.position.set(x, y + .015, .08); g.add(wa); x += w; k++; if(k % 4 === 0) x += .03; } }
  return g; }
/* Obst und Gemüse, Mittelpunkt in 0 */
function smkFrucht(H, S, art){ const T = H.T, zf = H.zufall(), g = new T.Group();
  const K = (r, farbe, x, y, zz, sx, sy, sz) => { const m = H.netz(S.kugel, S.stoff(farbe), x, y, zz); m.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); g.add(m); return m; };
  if(art === 'apfel'){ K(.045, zf < .6 ? '#d8302a' : (zf < .85 ? '#8ac03a' : '#f0c030'), 0, 0, 0, 1, .9, 1); g.add(H.netz(new T.CylinderGeometry(.004, .004, .025, 4), S.stoff('#6a4a2a'), 0, .045, 0, false)); }
  else if(art === 'orange') K(.046, '#f28a1a', 0, 0, 0);
  else if(art === 'zitrone') K(.038, '#f4d830', 0, 0, 0, 1.35, 1, 1);
  else if(art === 'tomate'){ K(.042, '#e0301e', 0, 0, 0, 1, .85, 1); g.add(H.netz(new T.ConeGeometry(.02, .015, 5), S.stoff('#3a8a2a'), 0, .04, 0, false)); }
  else if(art === 'kartoffel') K(.045, '#c09a5a', 0, 0, 0, 1.3, .8, 1);
  else if(art === 'paprika'){ K(.05, ['#d82a1a', '#f0c020', '#3a9a2a'][Math.floor(zf * 3)], 0, 0, 0, 1, 1.1, 1); g.add(H.netz(new T.CylinderGeometry(.006, .008, .03, 5), S.stoff('#3a7a2a'), 0, .06, 0, false)); }
  else if(art === 'salat'){ K(.075, '#7ac040', 0, 0, 0, 1, .8, 1); K(.055, '#b8e070', 0, .03, 0, 1, .8, 1); }
  else if(art === 'brokkoli'){ g.add(H.netz(new T.CylinderGeometry(.018, .022, .07, 6), S.stoff('#8ab860'), 0, -.02, 0)); [[0, .04, 0], [.035, .03, 0], [-.035, .03, 0], [0, .03, .035], [0, .03, -.035]].forEach(([x, y, zz]) => K(.032, '#2f7a2a', x, y, zz)); }
  else if(art === 'moehre'){ const m = H.netz(new T.ConeGeometry(.03, .19, 8), S.stoff('#f27a14'), 0, 0, 0); m.rotation.z = Math.PI / 2; g.add(m); const kr = H.netz(new T.ConeGeometry(.02, .07, 5), S.stoff('#4a9a2a'), .125, 0, 0, false); kr.rotation.z = -Math.PI / 2; g.add(kr); }
  else if(art === 'gurke'){ const m = H.netz(new T.CylinderGeometry(.028, .028, .2, 10), S.stoff('#3a7a2a'), 0, 0, 0); m.rotation.z = Math.PI / 2; g.add(m); [-1, 1].forEach(sg => K(.028, '#3a7a2a', sg * .1, 0, 0)); }
  else if(art === 'banane'){ for(let i = 0; i < 3; i++){ const b = H.netz(new T.TorusGeometry(.1, .021, 6, 12, 1.5), S.stoff('#f4d22a'), 0, -.06, (i - 1) * .035); b.rotation.z = .8; g.add(b); } g.add(H.netz(new T.CylinderGeometry(.012, .012, .04, 5), S.stoff('#6a5a2a'), .02, .04, 0, false)); }
  else if(art === 'traube'){ const fa = zf < .5 ? '#7a3a8a' : '#a8c84a'; [[0, 0, 0], [.03, .01, 0], [-.03, .01, 0], [0, .01, .03], [0, .01, -.03], [.02, .04, .02], [-.02, .04, -.02], [.02, .04, -.02], [-.02, .04, .02], [0, -.03, 0]].forEach(([x, y, zz]) => K(.021, fa, x, y, zz)); }
  return g; }
/* Holzkiste mit Obst oder Gemüse, Boden auf y = 0 */
function smkKiste(H, S, inhalt, b, t){ const T = H.T, g = new T.Group(); b = b || .5; t = t || .36;
  g.add(H.netz(new T.BoxGeometry(b, .02, t), S.holzD, 0, .01, 0));
  [-1, 1].forEach(sg => { [.055, .145].forEach(y => g.add(H.netz(new T.BoxGeometry(b, .07, .015), S.holz, 0, y, sg * (t / 2 - .008)))); g.add(H.netz(new T.BoxGeometry(.02, .19, t), S.holz, sg * (b / 2 - .01), .095, 0)); });
  const ab = { salat: [.15, .15], brokkoli: [.12, .12], banane: [.2, .1], traube: [.12, .12], moehre: [.22, .07], gurke: [.24, .065] }[inhalt] || [.095, .095];
  const nx = Math.max(1, Math.floor((b - .04) / ab[0])), nz = Math.max(1, Math.floor((t - .04) / ab[1]));
  for(let lage = 0; lage < 2; lage++) for(let i = 0; i < nx - lage; i++) for(let k = 0; k < nz - lage; k++){ if(lage && (nx < 2 || nz < 2)) continue;
    const f = smkFrucht(H, S, inhalt); f.position.set((i - (nx - lage - 1) / 2) * ab[0] + (H.zufall() - .5) * .012, (inhalt === 'moehre' || inhalt === 'gurke' ? .11 : .075) + lage * (inhalt === 'moehre' || inhalt === 'gurke' ? .045 : .06), (k - (nz - lage - 1) / 2) * ab[1] + (H.zufall() - .5) * .012);
    f.rotation.y = (inhalt !== 'moehre' && inhalt !== 'gurke' && inhalt !== 'banane') ? H.zufall() * 6 : (H.zufall() - .5) * .3; g.add(f); }
  return g; }
/* Offener Kasten aus fünf Flächen (für Wagen, Korb, Tüte) */
function smkKasten(H, b, h, t, mat, boden){ const T = H.T, g = new T.Group();
  const fl = (w, hh, x, y, zz, rx, ry) => { const m = H.netz(new T.PlaneGeometry(w, hh), mat, x, y, zz); m.rotation.set(rx || 0, ry || 0, 0); g.add(m); };
  fl(b, h, 0, h / 2, t / 2); fl(b, h, 0, h / 2, -t / 2); fl(t, h, b / 2, h / 2, 0, 0, Math.PI / 2); fl(t, h, -b / 2, h / 2, 0, 0, Math.PI / 2);
  const bo = H.netz(new T.PlaneGeometry(b, t), boden || mat, 0, .005, 0); bo.rotation.x = -Math.PI / 2; g.add(bo); return g; }
/* Einkaufswagen: Griff hinten (-z), Fahrtrichtung +z */
function smkWagen(H, S, voll){ const T = H.T, g = new T.Group(), gm = S.gitter('#8e98a2', 5), m = S.metall, rot = H.farbe('#d8302a', .45);
  [[-.19, -.3], [.19, -.3], [-.17, .34], [.17, .34]].forEach(([x, zz]) => { const r = H.netz(new T.CylinderGeometry(.055, .055, .035, 14), S.dunkel, x, .055, zz); r.rotation.z = Math.PI / 2; g.add(r);
    g.add(H.netz(new T.BoxGeometry(.03, .06, .05), m, x, .12, zz)); g.add(H.netz(new T.CylinderGeometry(.012, .012, .4, 6), m, x, .34, zz)); });
  g.add(H.netz(new T.BoxGeometry(.42, .02, .7), m, 0, .15, 0));
  const ab = H.netz(new T.PlaneGeometry(.38, .6), gm, 0, .17, 0); ab.rotation.x = -Math.PI / 2; g.add(ab);
  const korb = smkKasten(H, .52, .4, .8, gm); korb.position.set(0, .54, .02); g.add(korb);
  [[0, .94, .42, .54, .02, .02], [0, .94, -.38, .54, .02, .02], [.26, .94, .02, .02, .02, .82], [-.26, .94, .02, .02, .02, .82]].forEach(([x, y, zz, w, hh, t]) => g.add(H.netz(new T.BoxGeometry(w, hh, t), m, x, y, zz)));
  [-1, 1].forEach(sg => { const st = H.netz(new T.CylinderGeometry(.012, .012, .2, 6), m, sg * .24, 1.0, -.45); st.rotation.x = .9; g.add(st); });
  const griff = H.netz(new T.CylinderGeometry(.025, .025, .56, 12), rot, 0, 1.06, -.53); griff.rotation.z = Math.PI / 2; g.add(griff);
  g.add(H.netz(new T.BoxGeometry(.3, .07, .02), rot, 0, .86, -.39, false));
  if(voll){ const w1 = smkMilch(H, S); w1.scale.setScalar(.9); w1.position.set(-.12, .55, .15); g.add(w1);
    const w2 = smkWare(H, S, 'pack', '#f0b020'); w2.scale.setScalar(1.3); w2.position.set(.1, .55, .05); w2.rotation.y = .3; g.add(w2);
    const w3 = smkWare(H, S, 'flasche', '#3aa85a'); w3.scale.setScalar(1.4); w3.position.set(.14, .55, .26); g.add(w3);
    [[-.1, -.1], [-.02, -.18], [-.15, -.22]].forEach(([x, zz]) => { const a = smkFrucht(H, S, 'apfel'); a.position.set(x, .6, zz); g.add(a); });
    const ba = smkFrucht(H, S, 'banane'); ba.position.set(.08, .64, -.2); ba.rotation.y = 1.2; g.add(ba);
    const ch = smkWare(H, S, 'tuete', '#e04a3a'); ch.position.set(-.05, .58, .3); ch.rotation.set(-.4, .2, 0); g.add(ch); }
  return g; }
/* Einkaufskorb aus Kunststoff mit zwei Henkeln */
function smkKorb(H, S, farbe, voll){ const T = H.T, g = new T.Group(), gm = S.gitter(farbe, 9), voll2 = H.farbe(farbe, .5);
  const k = smkKasten(H, .44, .24, .32, gm, voll2); g.add(k);
  [[0, .24, .16, .44, .03, .02], [0, .24, -.16, .44, .03, .02], [.22, .24, 0, .02, .03, .32], [-.22, .24, 0, .02, .03, .32]].forEach(([x, y, zz, w, hh, t]) => g.add(H.netz(new T.BoxGeometry(w, hh, t), voll2, x, y, zz)));
  [-1, 1].forEach(sg => { const he = H.netz(new T.TorusGeometry(.17, .013, 6, 18, Math.PI), S.dunkel, 0, .25, sg * .1); he.rotation.x = sg * .35; g.add(he); });
  if(voll){ const mi = smkMilch(H, S); mi.position.set(-.1, .01, 0); g.add(mi); const a = smkFrucht(H, S, 'apfel'); a.position.set(.08, .06, .06); g.add(a);
    const d = smkWare(H, S, 'dose', '#3a7ad8'); d.position.set(.1, .01, -.07); g.add(d); }
  return g; }
/* Milchpackung mit Giebel, Boden auf y = 0 */
function smkMilch(H, S){ const T = H.T, g = new T.Group(), tex = S.tex.milch || (S.tex.milch = H.leinwand(128, 256, (c, b, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, b, h);
    c.fillStyle = '#2a7ad8'; c.beginPath(); c.moveTo(0, h * .62); c.bezierCurveTo(b * .3, h * .52, b * .7, h * .72, b, h * .6); c.lineTo(b, h); c.lineTo(0, h); c.fill();
    c.fillStyle = '#1a1a1a'; [[30, 50, 16, 11], [88, 80, 13, 17], [50, 120, 10, 8]].forEach(([x, y, rx, ry]) => { c.beginPath(); c.ellipse(x, y, rx, ry, .4, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(b * .5, h * .7); c.bezierCurveTo(b * .7, h * .82, b * .62, h * .9, b * .5, h * .9); c.bezierCurveTo(b * .38, h * .9, b * .3, h * .82, b * .5, h * .7); c.fill(); }));
  const m = H.farbe('#ffffff', .6, { map: tex });
  g.add(H.netz(new T.BoxGeometry(.1, .2, .1), m, 0, .1, 0));
  const dach = H.netz(new T.BoxGeometry(.1, .0707, .0707), H.farbe('#f4f4f4', .6), 0, .2, 0); dach.rotation.x = Math.PI / 4; g.add(dach);
  g.add(H.netz(new T.BoxGeometry(.1, .025, .01), H.farbe('#f4f4f4', .6), 0, .245, 0));
  g.add(H.netz(new T.CylinderGeometry(.016, .016, .02, 10), H.farbe('#2a7ad8', .4), .025, .225, .025, false)); return g; }
/* Papiertüte mit Baguette, Lauch und Apfel */
function smkTuete(H, S){ const T = H.T, g = new T.Group(), tex = H.leinwand(128, 160, (c, b, h) => { c.fillStyle = '#c99a62'; c.fillRect(0, 0, b, h); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, b, 10); c.fillRect(0, h - 12, b, 12);
    c.fillStyle = '#3a9a4a'; c.beginPath(); c.ellipse(b * .5, h * .5, 22, 12, -.6, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#2a6a32'; c.lineWidth = 3; c.beginPath(); c.moveTo(b * .38, h * .6); c.lineTo(b * .62, h * .4); c.stroke(); });
  const p = H.farbe('#ffffff', .95, { map: tex, side: T.DoubleSide });
  g.add(smkKasten(H, .3, .36, .18, p));
  const bg = H.netz(new T.CylinderGeometry(.035, .035, .52, 10), S.stoff('#d8a050'), -.06, .4, -.03); bg.rotation.z = .25; g.add(bg);
  [-1, 1].forEach(sg => { const e = H.netz(S.kugel, S.stoff('#d8a050'), -.06 - Math.sin(.25) * sg * .26, .4 + Math.cos(.25) * sg * .26, -.03); e.scale.setScalar(.035); g.add(e); });
  const l1 = H.netz(new T.CylinderGeometry(.026, .026, .22, 10), S.stoff('#f2f0e0'), .08, .3, .02); l1.rotation.z = -.2; g.add(l1);
  const l2 = H.netz(new T.CylinderGeometry(.03, .026, .26, 10), S.stoff('#4a9a3a'), .08 + Math.sin(.2) * .24, .3 + Math.cos(.2) * .24, .02); l2.rotation.z = -.2; g.add(l2);
  const a = smkFrucht(H, S, 'apfel'); a.position.set(.04, .36, .05); g.add(a); const o2 = smkFrucht(H, S, 'orange'); o2.position.set(-.08, .35, .05); g.add(o2); return g; }
/* Gemüse-Haufen: Brokkoli, Möhren, Tomate, Gurke, Paprika */
function smkGemuese(H, S){ const T = H.T, g = new T.Group();
  const add = (art, x, y, zz, ry) => { const f = smkFrucht(H, S, art); f.position.set(x, y, zz); f.rotation.y = ry || 0; g.add(f); return f; };
  add('brokkoli', -.06, .05, -.04); add('moehre', .06, .025, .05, .4); add('moehre', .07, .025, .1, .2); add('moehre', .04, .06, .07, .5);
  add('tomate', -.1, .036, .08); add('tomate', -.04, .036, .1); add('gurke', .02, .03, -.07, -.3); add('paprika', .12, .05, -.03);
  g.scale.setScalar(1.8); return g; }
/* Obst- und Gemüsestand: zwei Stufen mit schräg gestellten Kisten, Schildern und Waage */
function smkStand(H, S){ const T = H.T, g = new T.Group(), gruen = H.farbe('#3a9a5a', .7), dunkel = H.farbe('#2a7a46', .7);
  g.add(H.netz(new T.BoxGeometry(1.7, .5, .45), gruen, 0, .25, .22)); g.add(H.netz(new T.BoxGeometry(1.7, .78, .45), dunkel, 0, .39, -.24));
  g.add(H.netz(new T.BoxGeometry(1.74, .04, .95), S.holz, 0, .02, 0));
  const schild = H.leinwand(64, 48, (c, b, h) => { c.fillStyle = '#2a2a2a'; c.fillRect(0, 0, b, h); c.strokeStyle = '#d8b060'; c.lineWidth = 6; c.strokeRect(0, 0, b, h); c.fillStyle = '#ffe23a'; c.fillRect(10, 16, 28, 8); c.fillStyle = '#ffffff'; c.fillRect(10, 28, 40, 6); });
  const sm = H.farbe('#ffffff', .8, { map: schild });
  [['apfel', -.56, .5, .25], ['banane', 0, .5, .25], ['orange', .56, .5, .25], ['salat', -.56, .78, -.22], ['moehre', 0, .78, -.22], ['tomate', .56, .78, -.22]].forEach(([art, x, y, zz]) => {
    const k = smkKiste(H, S, art, .52, .4); k.position.set(x, y, zz); k.rotation.x = .28; g.add(k);
    const st = new T.Group(); st.position.set(x + .16, y + .2, zz + .22); st.add(H.netz(new T.CylinderGeometry(.006, .006, .14, 4), S.dunkel, 0, -.03, 0, false));
    st.add(H.netz(new T.BoxGeometry(.14, .1, .01), sm, 0, .07, 0, false)); g.add(st); });
  /* Waage und Tütenrolle */
  const w = new T.Group(); w.position.set(.98, 0, .2); g.add(w); w.add(H.netz(new T.BoxGeometry(.3, .8, .3), H.farbe('#f2f2f2', .5), 0, .4, 0));
  w.add(H.netz(new T.BoxGeometry(.28, .04, .26), S.metall, 0, .84, 0)); w.add(H.netz(new T.BoxGeometry(.04, .3, .04), S.metall, 0, .98, -.12));
  w.add(H.netz(new T.BoxGeometry(.2, .12, .04), S.dunkel, 0, 1.14, -.12)); w.add(H.netz(new T.PlaneGeometry(.16, .07), H.leuchtend('#7af08a'), 0, 1.14, -.098, false));
  const ro = H.netz(new T.CylinderGeometry(.06, .06, .22, 14), H.farbe('#e8f4ff', .4), -.98, .95, -.3); ro.rotation.z = Math.PI / 2; g.add(ro);
  g.add(H.netz(new T.BoxGeometry(.02, .3, .02), S.metall, -.98, .8, -.38)); return g; }
/* Kasse: Band läuft entlang z, Kundinnen und Kunden stehen bei -x, Kassenplatz bei +x */
function smkKasse(H, S){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H), weiss = H.farbe('#f4f6f8', .5), blau = H.farbe('#2a6ad0', .55);
  g.add(H.netz(new T.BoxGeometry(.62, .84, 2.0), weiss, 0, .42, 0));
  g.add(H.netz(new T.BoxGeometry(.01, .3, 1.9), blau, -.315, .55, 0, false)); g.add(H.netz(new T.BoxGeometry(.01, .08, 1.9), H.farbe('#f0b020', .5), -.315, .32, 0, false));
  g.add(H.netz(new T.BoxGeometry(.64, .08, 2.0), S.dunkel, 0, .04, 0));
  const bt = H.leinwand(32, 128, (c, b, h) => { c.fillStyle = '#2a2a2e'; c.fillRect(0, 0, b, h); c.fillStyle = '#3a3a40'; for(let i = 0; i < 8; i++) c.fillRect(0, i * 16, b, 7); }); bt.wrapT = T.RepeatWrapping; bt.repeat.set(1, 6);
  g.add(H.netz(new T.BoxGeometry(.44, .03, 1.25), H.farbe('#ffffff', .7, { map: bt }), -.05, .855, -.3));
  [-.93, .33].forEach(zz => { const w = H.netz(new T.CylinderGeometry(.03, .03, .44, 10), S.metall, -.05, .85, zz); w.rotation.z = Math.PI / 2; g.add(w); });
  g.add(H.netz(new T.BoxGeometry(.4, .01, .2), ohne(H.farbe('#1a2a3a', .1, { metalness: .4 })), -.05, .845, .48, false)); g.add(H.netz(new T.BoxGeometry(.3, .012, .02), H.leuchtend('#ff3a2a'), -.05, .85, .48, false));
  g.add(H.netz(new T.BoxGeometry(.5, .02, .38), S.metall, -.05, .8, .78)); g.add(H.netz(new T.BoxGeometry(.5, .06, .02), S.metall, -.05, .82, .97));
  const tr = H.netz(new T.BoxGeometry(.04, .04, .34), H.farbe('#e04a3a', .4), -.05, .89, -.35); tr.rotation.set(0, Math.PI / 2, Math.PI / 4); tr.scale.set(1, 1, 1.2); g.add(tr);
  /* Bildschirm zur Kundschaft, Kartenleser, Kassenlade, Stuhl */
  const bild = H.leinwand(256, 180, (c, b, h) => { c.fillStyle = '#1e3a5a'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a6ad0'; c.fillRect(0, 0, b, 26);
    for(let i = 0; i < 4; i++){ c.fillStyle = '#ffffff'; c.fillRect(16, 42 + i * 24, 110 - i * 14, 9); c.fillStyle = '#ffe23a'; c.fillRect(196, 42 + i * 24, 40, 9); }
    c.fillStyle = '#3ac86a'; c.fillRect(16, 142, b - 32, 26); c.fillStyle = '#e04a3a'; c.beginPath(); c.arc(170, 82, 18, 0, Math.PI * 2); c.fill(); c.fillStyle = '#3a8a2a'; c.fillRect(168, 58, 4, 8); });
  const sch = new T.Group(); sch.position.set(.18, 0, .5); sch.rotation.y = -.5; g.add(sch);
  sch.add(H.netz(new T.CylinderGeometry(.02, .02, .45, 8), S.dunkel, 0, 1.06, 0)); sch.add(H.netz(new T.BoxGeometry(.05, .26, .36), S.dunkel, 0, 1.38, 0));
  const sf = H.netz(new T.PlaneGeometry(.32, .22), new T.MeshBasicMaterial({ map: bild, toneMapped: false }), -.026, 1.38, 0, false); sf.rotation.y = -Math.PI / 2; sch.add(sf);
  const kt = new T.Group(); kt.position.set(-.26, .86, .62); g.add(kt); kt.add(H.netz(new T.CylinderGeometry(.015, .015, .12, 6), S.dunkel, 0, .06, 0));
  const ke = H.netz(new T.BoxGeometry(.09, .03, .16), S.dunkel, 0, .14, 0); ke.rotation.z = .5; kt.add(ke); const kd = H.netz(new T.PlaneGeometry(.06, .05), H.leuchtend('#8ad0ff'), -.02, .158, -.03, false); kd.rotation.set(-Math.PI / 2, 0, 0); kd.rotation.y = -.5; kt.add(kd);
  g.add(H.netz(new T.BoxGeometry(.3, .14, .4), H.farbe('#5a6068', .5), .2, .91, .05));
  const st = moebelStuhl(H, '#2a6ad0'); st.position.set(.62, 0, .3); st.rotation.y = -Math.PI / 2; g.add(st);
  /* Süßigkeiten-Regal am Anfang des Bandes */
  const su = new T.Group(); su.position.set(-.45, 0, -1.15); su.rotation.y = -Math.PI / 2; g.add(su);
  su.add(H.netz(new T.BoxGeometry(.6, 1.1, .25), H.farbe('#e8ecef', .5), 0, .55, -.05));
  for(let i = 0; i < 4; i++) for(let k = 0; k < 5; k++){ const fa = SMK_FARBEN[(i * 5 + k * 3) % SMK_FARBEN.length]; const s2 = H.netz(new T.BoxGeometry(.09, .12, .04), S.stoff(fa), -.22 + k * .11, .2 + i * .24, .1); s2.rotation.x = -.2; su.add(s2);
    su.add(H.netz(new T.PlaneGeometry(.08, .11), S.stoff(fa, 'pack'), -.22 + k * .11, .2 + i * .24, .121, false).rotateX(-.2)); }
  /* Waren auf dem Band */
  const mi = smkMilch(H, S); mi.position.set(-.05, .87, -.1); g.add(mi);
  const ap = smkFrucht(H, S, 'apfel'); ap.position.set(-.12, .91, .1); g.add(ap); const ap2 = smkFrucht(H, S, 'apfel'); ap2.position.set(-.02, .91, .14); g.add(ap2);
  const dz = smkWare(H, S, 'pack', '#8a5ac8'); dz.position.set(0, .87, -.6); dz.rotation.y = .4; g.add(dz);
  /* Kassenlampe */
  g.add(H.netz(new T.CylinderGeometry(.025, .025, 1.3, 8), S.metall, .25, 1.49, -.9)); g.add(H.netz(new T.CylinderGeometry(.14, .14, .08, 20), H.farbe('#2a6ad0', .5), .25, 2.18, -.9));
  const lm = H.farbe('#ffffff', .4, { emissive: '#7af08a', emissiveIntensity: .8 }); g.add(H.netz(new T.CylinderGeometry(.12, .12, .09, 20), lm, .25, 2.18, -.9, false)); return g; }
/* Dosen-Pyramide auf rundem Podest mit Angebots-Stern (ohne Schrift) */
function smkPyramide(H, S){ const T = H.T, g = new T.Group(), r = .07, dosM = S.stoff('#e04a3a', 'dose'), geo = new T.CylinderGeometry(r, r, .14, 14), dg = new T.CylinderGeometry(r, r, .01, 14);
  g.add(H.netz(new T.CylinderGeometry(.55, .58, .14, 28), H.farbe('#f0b020', .5), 0, .07, 0));
  for(let l = 0; l < 4; l++){ const n = 4 - l; for(let i = 0; i < n; i++) for(let k = 0; k < n; k++){ const x = (i - (n - 1) / 2) * r * 2.02, zz = (k - (n - 1) / 2) * r * 2.02, y = .14 + l * .15;
    const d = H.netz(geo, dosM, x, y + .07, zz); d.rotation.y = i + k; g.add(d); g.add(H.netz(dg, S.metall, x, y + .145, zz, false)); } }
  const stern = H.leinwand(128, 128, (c, b, h) => { c.fillStyle = '#ffe23a'; c.beginPath(); for(let i = 0; i < 24; i++){ const a = i / 24 * Math.PI * 2, rr = i % 2 ? 44 : 62; c.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); } c.fill();
    c.fillStyle = '#e04a3a'; c.beginPath(); c.arc(64, 64, 30, 0, Math.PI * 2); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(64, 64, 14, 0, Math.PI * 2); c.fill(); });
  g.add(H.netz(new T.CylinderGeometry(.015, .015, 1.0, 6), S.metall, .45, .6, -.3));
  g.add(H.netz(new T.PlaneGeometry(.5, .5), new T.MeshBasicMaterial({ map: stern, transparent: true, alphaTest: .4, side: T.DoubleSide, toneMapped: false }), .45, 1.25, -.3, false)); return g; }
/* Stapel Getränkekisten mit Flaschenhälsen */
function smkGetraenke(H, S, farben){ const T = H.T, g = new T.Group(), hals = new T.CylinderGeometry(.018, .018, .08, 8);
  farben.forEach((fa, i) => { const y = i * .3, m = H.farbe(fa, .5); g.add(H.netz(new T.BoxGeometry(.42, .28, .32), m, 0, y + .14, 0));
    g.add(H.netz(new T.BoxGeometry(.16, .05, .01), H.farbe('#1a1a1a', .5), 0, y + .2, .162, false));
    if(i === farben.length - 1) for(let a = 0; a < 4; a++) for(let b = 0; b < 3; b++){ g.add(H.netz(hals, H.farbe('#3a8a4a', .2), -.15 + a * .1, y + .31, -.1 + b * .1)); g.add(H.netz(S.geo.kappe, S.stoff(fa), -.15 + a * .1, y + .36, -.1 + b * .1, false)); } });
  return g; }
/* Kühlregal mit Glastüren, heller Rückwand und Milchprodukten */
function smkKuehl(H, S, breite){ const T = H.T, g = new T.Group(), hoehe = 2.2, tief = .7, korpus = H.farbe('#f2f4f6', .4), { ohne } = tierHilfen(H);
  g.add(H.netz(new T.BoxGeometry(breite, .25, tief), H.farbe('#4a5a6a', .5), 0, .125, 0));
  const blende = H.leinwand(512, 64, (c, b, h) => { c.fillStyle = '#2a7ad0'; c.fillRect(0, 0, b, h); c.strokeStyle = '#ffffff'; c.lineWidth = 5;
    [70, 256, 442].forEach(x => { for(let i = 0; i < 3; i++){ const a = i * Math.PI / 3; c.beginPath(); c.moveTo(x - Math.cos(a) * 22, 32 - Math.sin(a) * 22); c.lineTo(x + Math.cos(a) * 22, 32 + Math.sin(a) * 22); c.stroke(); } });
    c.fillStyle = '#ffffff'; [160, 350].forEach(x => { c.fillRect(x - 10, 18, 20, 30); c.beginPath(); c.moveTo(x - 10, 18); c.lineTo(x, 8); c.lineTo(x + 10, 18); c.fill(); }); });
  g.add(H.netz(new T.BoxGeometry(breite, .32, tief + .04), H.farbe('#ffffff', .5, { map: blende }), 0, hoehe + .16, .02));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.06, hoehe, tief), korpus, sg * (breite / 2 - .03), hoehe / 2, 0)));
  g.add(H.netz(new T.PlaneGeometry(breite - .12, hoehe - .25), H.leuchtend('#a8d4f0'), 0, .25 + (hoehe - .25) / 2, -tief / 2 + .03, false));
  const glasB = ohne(H.farbe('#cfe8f8', .15, { transparent: true, opacity: .14, depthWrite: false }));
  for(let i = 0; i < 5; i++){ const y = .27 + i * .38; if(i) g.add(H.netz(new T.BoxGeometry(breite - .12, .02, tief - .1), glasB, 0, y, -.02, false));
    let x = -breite / 2 + .14, k = 0;
    while(x < breite / 2 - .14){ const z0 = -.05, sorte = i % 3;
      if(sorte === 0){ const mi = smkMilch(H, S); mi.scale.setScalar(.7); mi.position.set(x, y + .01, z0); g.add(mi); x += .09; }
      else if(sorte === 1){ const fa = SMK_FARBEN[(k >> 2) % SMK_FARBEN.length]; g.add(H.netz(new T.CylinderGeometry(.035, .03, .07, 12), S.weiss, x, y + .045, z0)); g.add(H.netz(new T.CylinderGeometry(.037, .037, .008, 12), S.stoff(fa), x, y + .083, z0, false)); x += .08; }
      else { const ka = H.netz(new T.BoxGeometry(.14, .08, .12), S.stoff(k % 3 ? '#f4d24a' : '#f0e8c0'), x + .03, y + .05, z0); g.add(ka); x += .17; }
      k++; } }
  const tueren = Math.max(1, Math.round(breite / .75)), tb = (breite - .08) / tueren, rahmen = H.farbe('#b8c0c8', .35, { metalness: .5 });
  for(let i = 0; i < tueren; i++){ const x = -breite / 2 + .04 + tb * (i + .5), t = new T.Group(); t.position.set(x, .25, tief / 2 + .01); g.add(t); const th = hoehe - .27;
    [[0, th - .02, tb, .04], [0, .02, tb, .04]].forEach(([xx, y, w, h2]) => t.add(H.netz(new T.BoxGeometry(w, h2, .04), rahmen, xx, y, 0, false)));
    [-1, 1].forEach(sg => t.add(H.netz(new T.BoxGeometry(.04, th, .04), rahmen, sg * (tb / 2 - .02), th / 2, 0, false)));
    t.add(H.netz(new T.PlaneGeometry(tb - .06, th - .06), glasB, 0, th / 2, 0, false)); t.add(H.netz(new T.BoxGeometry(.03, .6, .04), S.metall, tb / 2 - .1, th / 2, .04, false)); }
  return g; }
/* Hängeschild mit gemaltem Bild (ohne Schrift) */
function smkSchild(H, malen, hoch){ const T = H.T, g = new T.Group(), tex = H.leinwand(256, 128, malen), m = new T.MeshBasicMaterial({ map: tex, toneMapped: false, side: T.DoubleSide });
  g.add(H.netz(new T.BoxGeometry(.94, .5, .03), H.farbe('#ffffff', .5), 0, 0, 0, false)); g.add(H.netz(new T.PlaneGeometry(.9, .46), m, 0, 0, .017, false));
  [-1, 1].forEach(sg => g.add(H.netz(new T.CylinderGeometry(.004, .004, hoch, 4), smkStoffe(H).metall, sg * .38, .25 + hoch / 2, 0, false))); return g; }
/* Blick nach draußen durch die Glastür: Himmel, Häuser, Büsche (wird nachts dunkel) */
function smkDraussen(H, zeit){ const T = H.T, tex = H.leinwand(256, 320, (c, b, h) => { const v = c.createLinearGradient(0, 0, 0, h * .7); v.addColorStop(0, zeit === 'abend' ? '#5a64a8' : '#6aa8e8'); v.addColorStop(1, zeit === 'abend' ? '#f4a878' : '#d8eefa'); c.fillStyle = v; c.fillRect(0, 0, b, h);
    c.fillStyle = '#ffffff'; [[60, 60], [190, 40]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 18, 0, Math.PI * 2); c.arc(x + 20, y - 6, 22, 0, Math.PI * 2); c.arc(x + 42, y, 16, 0, Math.PI * 2); c.fill(); });
    [['#e8a070', 0, 120, 90, 110], ['#f2d48a', 110, 140, 80, 90], ['#a8c4e0', 196, 110, 70, 120]].forEach(([fa, x, y, w, hh]) => { c.fillStyle = fa; c.fillRect(x, y, w, hh); c.fillStyle = '#c8503a'; c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + w / 2, y - 34); c.lineTo(x + w + 6, y); c.fill();
      c.fillStyle = '#fff6c8'; c.fillRect(x + 14, y + 20, 18, 22); c.fillRect(x + w - 32, y + 20, 18, 22); });
    c.fillStyle = '#9a9a9a'; c.fillRect(0, h * .78, b, h * .22); c.fillStyle = '#4a9a3a'; for(let i = 0; i < 9; i++){ c.beginPath(); c.arc(i * 32 + 10, h * .78, 20, 0, Math.PI * 2); c.fill(); } });
  const m = new T.MeshBasicMaterial({ map: tex, toneMapped: false, color: zeit === 'nacht' ? '#30365a' : '#ffffff' }); m.name = 'himmel'; return m; }
/* Glas-Schiebetür mit Rahmen, Vordach und Fußmatte; Mittelpunkt unten an der Wand */
function smkTuer(H, S, zeit){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H), rahmen = H.farbe('#9aa4ae', .35, { metalness: .5 }), b = 1.7, h = 2.4;
  g.add(H.netz(new T.PlaneGeometry(b, h), smkDraussen(H, zeit), 0, h / 2, .005, false));
  [[0, h, b + .16, .12], [0, .03, b + .16, .06]].forEach(([x, y, w, hh]) => g.add(H.netz(new T.BoxGeometry(w, hh, .14), rahmen, x, y, .06, false)));
  [-1, 1].forEach(sg => g.add(H.netz(new T.BoxGeometry(.1, h, .14), rahmen, sg * (b / 2 + .03), h / 2, .06, false)));
  const glas = ohne(H.farbe('#d8f0ff', .1, { transparent: true, opacity: .22 }));
  [[-.5, .12], [.5, .18]].forEach(([x, zz]) => { const f = new T.Group(); f.position.set(x, 0, zz); g.add(f); f.add(H.netz(new T.PlaneGeometry(.86, h - .12), glas, 0, h / 2, 0, false));
    [-1, 1].forEach(sg => f.add(H.netz(new T.BoxGeometry(.05, h - .1, .05), rahmen, sg * .43, h / 2, 0, false))); f.add(H.netz(new T.BoxGeometry(.86, .05, .05), rahmen, 0, h - .07, 0, false)); f.add(H.netz(new T.BoxGeometry(.86, .05, .05), rahmen, 0, .08, 0, false)); });
  g.add(H.netz(new T.BoxGeometry(b + .5, .14, .5), H.farbe('#2f8a5a', .6), 0, h + .14, .2));
  g.add(H.netz(new T.BoxGeometry(.3, .14, .03), H.leuchtend('#7af08a'), 0, h + .14, .46, false));
  const mt = H.leinwand(128, 64, (c, bb, hh) => { c.fillStyle = '#3a3f46'; c.fillRect(0, 0, bb, hh); c.fillStyle = '#4a5058'; for(let i = 0; i < 12; i++) c.fillRect(i * 11 + 3, 6, 5, hh - 12); });
  const matte = H.netz(new T.PlaneGeometry(1.6, .9), H.farbe('#ffffff', 1, { map: mt }), 0, .011, .6, false); matte.rotation.x = -Math.PI / 2; matte.castShadow = false; g.add(matte); return g; }
/* Gemalter Pfeil oder Streifen auf dem Boden */
function smkBoden(H, b, t, malen, x, zz, dreh){ const T = H.T, m = H.netz(new T.PlaneGeometry(b, t), new T.MeshStandardMaterial({ map: H.leinwand(128, 128, malen), transparent: true, alphaTest: .3, roughness: .8 }), x, .013, zz, false);
  m.rotation.set(-Math.PI / 2, 0, dreh || 0); m.castShadow = false; return m; }
BUEHNEN.supermarkt = {
  titel: 'Heller Supermarkt mit Warenregal, Obst- und Gemüsestand, Kühlregal und Kasse',
  plaetze: { 1: 'vorn in der Mitte', 2: 'vorn links', 3: 'vorn rechts', 4: 'im Gang vorn', 5: 'am Obst- und Gemüsestand', 6: 'an der Kasse', 7: 'vor dem Kühlregal', 8: 'vor dem Warenregal', 9: 'am Eingang', 10: 'mitten im Laden bei der Dosen-Pyramide' },
  bauen(o){ const { H, T, z } = neueBuehne('supermarkt', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene, S = smkStoffe(H), zeit = o.zeit || 'tag';
    innenRaum(H, z, o, { b: 11, t: 9, h: 3.6, wand: '#a8d8c0', sockel: '#2f8a5a', boden: 'fliesen', bodenFarbe: '#7f8c88', decke: '#fbfbf8', rahmen: '#a8b2ba', lampen: [],
      fenster: [{ seite: 'hinten', x: -.2, y: 2.95, b: 3.8, h: .55 }] });
    /* farbiges Band an der Rückwand */
    s.add(H.netz(new T.PlaneGeometry(11, .16), H.farbe('#f0b020', .8), 0, 2.4, -4.49, false)); s.add(H.netz(new T.PlaneGeometry(11, .1), H.farbe('#2f8a5a', .8), 0, 2.26, -4.49, false));
    /* Leuchtstoffröhren an der Decke: leuchten nachts hell */
    const roehre = H.farbe('#ffffff', .3, { emissive: '#eef8ff', emissiveIntensity: zeit === 'tag' ? .25 : 1.4 }); roehre.name = 'fenster';
    const tg = new T.CylinderGeometry(.035, .035, 1.2, 10);
    [-3.4, -1.4].forEach(zz => [-2.6, 0, 2.6].forEach(x => { s.add(H.netz(new T.BoxGeometry(1.3, .03, .2), H.farbe('#eef0f2', .5), x, 3.3, zz, false));
      [-1, 1].forEach(sg => { s.add(H.netz(new T.CylinderGeometry(.004, .004, .3, 4), S.metall, x + sg * .55, 3.45, zz, false)); const r = H.netz(tg, roehre, x, 3.25, zz + sg * .06, false); r.rotation.z = Math.PI / 2; s.add(r); }); }));
    /* Eingang links hinten: Glastür, Korbstapel, Pflanze, Uhr */
    const tuer = smkTuer(H, S, zeit); tuer.position.set(-3.35, 0, -4.49); s.add(tuer);
    for(let i = 0; i < 5; i++){ const k = smkKorb(H, S, i % 2 ? '#2a6ad0' : '#d8302a'); k.position.set(-4.65, i * .07, -4.18); k.scale.setScalar(.95); s.add(k); }
    const pf = dingPflanze(H, true); pf.position.set(-5.15, 0, -4.15); s.add(pf);
    const uhr = dingUhr(H); uhr.position.set(-3.35, 3.2, -4.45); s.add(uhr);
    /* großes Warenregal an der Rückwand */
    const regal = smkRegal(H, S, 4.2, 2.05, ['flasche', 'dose', 'pack', 'glas', 'tuete'], '#3a9a6a'); regal.position.set(-.2, 0, -4.2); s.add(regal);
    /* Kühlregal rechts hinten, Bild darüber */
    const kuehl = smkKuehl(H, S, 3.0); kuehl.position.set(3.75, 0, -4.1); s.add(kuehl);
    const poster = dingBild(H, 1.3, .55, (c, b, h) => { c.fillStyle = '#fff3d6'; c.fillRect(0, 0, b, h); [['#e0302a', .18], ['#f28a1a', .4], ['#f4d22a', .62], ['#3a9a2a', .84]].forEach(([fa, p]) => { c.fillStyle = fa; c.beginPath(); c.arc(b * p, h * .55, h * .28, 0, Math.PI * 2); c.fill(); });
      c.fillStyle = '#3a8a2a'; [.18, .4].forEach(p => c.fillRect(b * p - 2, h * .18, 5, h * .12)); });
    poster.position.set(3.75, 3.0, -4.46); s.add(poster);
    /* Obst- und Gemüsestand links */
    const stand = smkStand(H, S); stand.position.set(-3.3, 0, -.6); s.add(stand);
    /* Kasse rechts vorn */
    const kasse = smkKasse(H, S); kasse.position.set(2.35, 0, .5); s.add(kasse);
    /* Dosen-Pyramide in der Mitte hinten */
    const py = smkPyramide(H, S); py.position.set(.7, 0, -2.2); py.scale.setScalar(1.2); s.add(py);
    /* Getränkekisten links vorn, Einkaufswagen beim Eingang */
    const gk = smkGetraenke(H, S, ['#2a6ad0', '#2a6ad0', '#e04a3a']); gk.position.set(-2.95, 0, 1.65); gk.rotation.y = .3; s.add(gk);
    const gk2 = smkGetraenke(H, S, ['#f0b020', '#3aa85a']); gk2.position.set(-3.4, 0, 1.25); gk2.rotation.y = -.2; s.add(gk2);
    [[-4.8, -2.0, .3], [-4.95, -2.8, .3]].forEach(([x, zz, r]) => { const w = smkWagen(H, S); w.position.set(x, 0, zz); w.rotation.y = r; s.add(w); });
    /* Hängeschilder mit Bildern */
    const sObst = smkSchild(H, (c, b, h) => { c.fillStyle = '#3a9a5a'; c.fillRect(0, 0, b, h); c.fillStyle = '#e0302a'; c.beginPath(); c.arc(90, 68, 34, 0, Math.PI * 2); c.fill(); c.fillStyle = '#2f6a2a'; c.fillRect(88, 22, 5, 16);
      c.fillStyle = '#7ac040'; c.beginPath(); c.ellipse(108, 28, 14, 7, -.5, 0, Math.PI * 2); c.fill(); c.fillStyle = '#f07a1a'; c.beginPath(); c.moveTo(150, 34); c.lineTo(190, 34); c.lineTo(172, 112); c.fill(); c.fillStyle = '#4a9a2a'; c.fillRect(160, 16, 6, 20); c.fillRect(172, 14, 6, 22); }, .35);
    sObst.position.set(-3.0, 2.95, -.6); s.add(sObst);
    const sKuehl = smkSchild(H, (c, b, h) => { c.fillStyle = '#2a7ad0'; c.fillRect(0, 0, b, h); c.fillStyle = '#ffffff'; c.fillRect(70, 40, 40, 64); c.beginPath(); c.moveTo(70, 40); c.lineTo(90, 18); c.lineTo(110, 40); c.fill();
      c.fillStyle = '#f4d24a'; c.beginPath(); c.moveTo(140, 100); c.lineTo(200, 100); c.lineTo(200, 56); c.fill(); c.fillStyle = '#e0b020'; [[176, 86], [190, 74]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); }); }, .35);
    sKuehl.position.set(3.75, 2.95, -2.9); s.add(sKuehl);
    const sKasse = smkSchild(H, (c, b, h) => { c.fillStyle = '#f0b020'; c.fillRect(0, 0, b, h); c.strokeStyle = '#2a2a2a'; c.lineWidth = 7; c.beginPath(); c.moveTo(70, 34); c.lineTo(88, 34); c.lineTo(104, 86); c.lineTo(170, 86); c.lineTo(184, 46); c.lineTo(96, 46); c.stroke();
      c.fillStyle = '#2a2a2a'; [[110, 102], [160, 102]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill(); }); }, .35);
    sKasse.position.set(2.0, 2.95, .5); sKasse.rotation.y = -.3; s.add(sKasse);
    /* Bodenmarkierung: grüne Pfeile, gelbe Wartelinie, Fußspuren vor der Kasse */
    const pfeil = (c, b, h) => { c.fillStyle = '#3aa85a'; c.beginPath(); c.moveTo(64, 8); c.lineTo(112, 60); c.lineTo(82, 60); c.lineTo(82, 120); c.lineTo(46, 120); c.lineTo(46, 60); c.lineTo(16, 60); c.fill(); };
    s.add(smkBoden(H, .6, .6, pfeil, .3, 2.0)); s.add(smkBoden(H, .6, .6, pfeil, -1.2, -2.0, .5));
    s.add(smkBoden(H, 1.1, .12, (c, b, h) => { c.fillStyle = '#f0c020'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a2a2a'; for(let i = 0; i < 8; i++) c.fillRect(i * 16, 0, 8, h); }, 1.45, 1.95));
    s.add(smkBoden(H, .5, .5, (c, b, h) => { c.fillStyle = '#2a6ad0'; [[40, 40], [86, 60]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 14, 30, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x, y + 44, 12, 0, Math.PI * 2); c.fill(); }); }, 1.45, 2.4));
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, 0, 4.0, 0); P(2, -1.0, 4.6, .3); P(3, 1.0, 4.6, -.3); P(4, -.8, 3.0, .2); P(5, -1.9, .2, .5);
    P(6, 1.5, 1.6, -.5); P(7, 1.9, -3.2, -.3); P(8, -1.0, -3.2, .2); P(9, -2.0, -3.1, .4); P(10, -.2, -1.0, 0);
    return z; }
};
TEILE.einkaufswagen = { art: 'ding', text: 'Einkaufswagen mit Einkäufen', bauen: H => smkWagen(H, smkStoffe(H), true) };
TEILE.einkaufskorb = { art: 'ding', text: 'roter Einkaufskorb mit Milch, Apfel und Dose', bauen: H => { const g = smkKorb(H, smkStoffe(H), '#d8302a', true); g.scale.setScalar(1.2); return g; } };
TEILE.obstkiste = { art: 'ding', text: 'Holzkiste voller Äpfel', bauen: H => { const g = smkKiste(H, smkStoffe(H), 'apfel'); g.scale.setScalar(1.2); return g; } };
TEILE.gemuesekiste = { art: 'ding', text: 'Holzkiste voller Möhren', bauen: H => { const g = smkKiste(H, smkStoffe(H), 'moehre'); g.scale.setScalar(1.2); return g; } };
TEILE.kasse = { art: 'ding', text: 'Supermarkt-Kasse mit Band und Bildschirm', bauen: H => smkKasse(H, smkStoffe(H)) };
TEILE.tuete = { art: 'ding', text: 'Papiertüte mit Brot, Lauch und Obst', bauen: H => { const g = smkTuete(H, smkStoffe(H)); g.scale.setScalar(1.3); return g; } };
TEILE.milchpackung = { art: 'ding', text: 'große Milchpackung', bauen: H => { const g = smkMilch(H, smkStoffe(H)); g.scale.setScalar(1.8); return g; } };
TEILE.gemuese = { art: 'ding', text: 'Gemüse: Brokkoli, Möhren, Tomaten, Gurke, Paprika', bauen: H => smkGemuese(H, smkStoffe(H)) };

if(C.stil===`papier`||C.stil===`gemalt`) document.getElementById(`stildefs`).insertAdjacentHTML(`beforeend`, STILDEFS);

/* ---------- Szenen: je 5 Papier-Ebenen (hinten bis vorn) + Bedienteile vorn ---------- */
const SZENEN = {};

SZENEN.waldrand = {
  funde:11,
  ebenen(){ if(C.stil===`papier`) return waldrandPapier(); if(C.stil===`gemalt`) return waldrandGemalt();
    let sterne=''; for(let i=0;i<26;i++){ const x=(i*137+31)%570+15, y=(i*89+17)%300+20; sterne+=Ci(x,y,i%3?1.8:2.8,'#fff'); }
    return [
    `<g class="tg"><rect class="himmel" x="-80" y="-80" width="760" height="1000" fill="#9ad6f2"/><g class="sonne">${Ci(130,120,46,'#ffd34d','#f0a020',4)}</g>
      <path class="huegel" d="M-80 470Q150 390 300 440T680 420V940H-80Z" fill="#8cc56f" stroke="${O}" stroke-width="3"/></g>
      <g class="sterne" opacity="0">${sterne}</g><g class="mond" opacity="0">${P('M420 0A46 46 0 1 0 420 92A34 34 0 1 1 420 0Z','#fff3b0','#e0c860',3)}</g>`,
    `<g class="tg">${boden(560,'#7dba5e')}${tanne(395,570,.95,'#2f6b3a')}${laubbaum(520,556,120,62,'#3f8a3a')}${tanne(590,580,1.05,'#285c33')}${tanne(462,590,.75,'#336f3d')}${tanne(25,575,.8,'#2f6b3a')}
      ${Li('M478 432H560',O,9)}${Li('M478 432H560','#7a5230',5)}</g>
      <g class="augen" opacity="0">${E(440,540,5,4,'#ffe86a')+E(456,540,5,4,'#ffe86a')+E(548,500,4,3,'#ffe86a')+E(561,500,4,3,'#ffe86a')}</g>
      <g transform="translate(520 400)"><g class="eule erscheint">${eule()}</g></g>`,
    `<g class="tg">${boden(640,'#6fae4f','#4f8a35')}${P('M168 640Q196 700 236 940H372Q262 700 214 640Z','#e3c48a',O,2.5)}
      ${R(40,450,200,190,'#f1dcae',O,3)}${P('M24 460L140 356L256 460Z','#c0463a',O,3)}${R(190,376,26,50,'#8a5a3a',O,3)}
      <g transform="translate(203 356)"><g class="rauchwolke">${rauch()}</g></g>
      ${R(166,540,48,100,'#3a2618',O,3)}<g transform="translate(190 640) scale(.52)">${MAMA}</g>
      <g class="tuer klappe" style="transform-origin:0% 50%">${R(166,540,48,100,'#8a5a3a',O,3,4)}${Ci(204,592,3.5,'#f5d33a')}${R(174,552,32,30,'none','#6a4026',2,3)}</g>
      ${R(62,486,74,62,'#bfe3f5',O,3)}<g class="teddy">${Ci(99,530,11,'#b5793a',O,2)+Ci(91,520,4,'#b5793a',O,1.5)+Ci(107,520,4,'#b5793a',O,1.5)+Ci(96,528,1.5,O)+Ci(102,528,1.5,O)}</g>
      <g class="vorhangL klappe" style="transform-origin:0% 50%">${R(62,486,37,62,'#e85d75',O,2.5)}${Li('M74 490V544M86 490V544','#c94a62',2)}</g>
      <g class="vorhangR klappe" style="transform-origin:100% 50%">${R(99,486,37,62,'#e85d75',O,2.5)}${Li('M112 490V544M124 490V544','#c94a62',2)}</g>
      ${Li('M99 486V548M62 517H136',O,3)}
      <g class="brief">${G(268,575,1,briefkasten())}<g transform="translate(268 545)"><g class="briefchen erscheint">${R(-16,-12,32,22,'#fff',O,2)}${Li('M-16 -12L0 0L16 -12',O,1.5)}</g></g></g></g>
      <g class="fensterlicht" opacity="0" pointer-events="none">${E(99,517,90,70,'url(#glanz)')}${R(62,486,74,62,'#ffe27a',O,3)}${Li('M99 486V548M62 517H136',O,3)}</g>
      ${funk(190,600,'tuer')}${funk(99,505,'fenster')}${funk(268,530,'brief')}${funk(203,360,'rauch')}`,
    `<g class="tg">${boden(690,'#68a84a','#4f8a35')}${P('M250 940Q262 800 246 694Q280 684 310 692Q330 800 370 940Z','#e3c48a',O,2.5)}
      ${G(70,702,1,busch(110,'#3f8a3a'),' class="hasenbusch"')}<g transform="translate(150 706)"><g class="hase erscheint">${hase()}</g></g>
      <g class="jenna" transform="translate(335 702) scale(1.15)">${JENNA}</g><g class="max" transform="translate(428 710) scale(.92)">${MAX}</g></g>
      ${funk(70,616,'hase')}`,
    `<g class="tg">${boden(745,'#5f9a40','#3f7a2a')}${G(-14,760,1.3,farn(1))}${G(616,764,1.3,farn(1))}
      <g class="pilze">${G(480,748,1.2,pilz('#e74c3c'))}${G(512,754,.9,pilz('#e08a3a'))}</g>
      <g transform="translate(150 742)"><g class="maulwurf erscheint">${maulwurf()}</g></g><g class="huegelchen">${G(150,748,1.2,erdhuegel())}</g></g>
      ${funk(150,700,'maulwurf')}${funk(495,690,'pilze')}`];
  },
  vorn(){ return `${R(24,80,14,330,'#5a4030',O,2,7)}<g class="lasche bedien">${G(31,112,1,laschenGriff(`<g class="licon">${sonneIcon}</g>`+Li('M0 -38V-26M-5 -33L0 -38L5 -33M0 38V26M-5 33L0 38L5 33',O,3),58,100))}</g>`; },
  init(a){
    const q=a.q; let t=0;
    lasche(q('.lasche'), {achse:'y', von:0, bis:250, aendern(v){ t=v; a.nacht(v);
      q('.himmel').setAttribute('fill', mix('#9ad6f2','#1a2350',v)); const nh=q('.nachthimmel'); if(nh) nh.setAttribute('opacity',v*.92); q('.sonne').setAttribute('transform',`translate(0 ${v*420})`);
      q('.mond').setAttribute('transform',`translate(0 ${170-v*110})`); q('.mond').setAttribute('opacity',klemm(v*1.6-.3,0,1)); q('.sterne').setAttribute('opacity',klemm(v*1.5-.4,0,1));
      q('.fensterlicht').setAttribute('opacity',klemm(v*2-.6,0,1)); q('.augen').setAttribute('opacity',klemm(v*3-2,0,1));
      q('.eule').classList.toggle('da', v>.6); q('.licon').innerHTML = v>.5?mondIcon:sonneIcon; },
      fertig(v){ if(v>.9) a.fund('nacht'); } });
    const winkt=(k,x,y,txt,id)=>tippe(q(k),()=>{ nochmal(q(k),'winkt'); a.blase(x,y,txt); a.fund(id); });
    winkt('.jenna',330,500,'Ich bin Jenna.','jenna'); winkt('.max',440,550,'Ich bin Max.','max');
    tippe(q('.eule'),()=>{ if(t<.6) return; TON.eule(); a.blase(520,330,'Huhu!'); a.fund('eule'); });
    tippe(q('.tuer'),()=>{ if(klappeAuf(q('.tuer'),'scaleX(-.25)')){ setTimeout(()=>a.blase(190,500,'Hallo, ihr zwei!'),300); a.fund('tuer'); } });
    tippe(q('.vorhangL'),()=>{ const auf=klappeAuf(q('.vorhangL'),'scaleX(.25)'); klappeAuf(q('.vorhangR'),'scaleX(.25)'); if(auf) a.fund('fenster'); });
    tippe(q('.vorhangR'),()=>{ const auf=klappeAuf(q('.vorhangR'),'scaleX(.25)'); klappeAuf(q('.vorhangL'),'scaleX(.25)'); if(auf) a.fund('fenster'); });
    tippe(q('.brief'),()=>{ const b=q('.briefchen'); b.classList.add('da'); nochmal(b,'hopsen'); TON.klappe(); a.blase(268,480,'Post für Jenna!'); a.fund('brief'); });
    tippe(q('.rauchwolke'),()=>{ nochmal(q('.rauch'),'steigt'); rauschen(.5,500,.15); a.fund('rauch'); });
    tippe(q('.hasenbusch'),()=>{ const h=q('.hase'); h.classList.add('da'); nochmal(h,'hopsen'); TON.rascheln(); a.fund('hase'); });
    tippe(q('.hase'),()=>nochmal(q('.hase'),'hopsen'));
    tippe(q('.huegelchen'),()=>{ q('.maulwurf').classList.add('da'); TON.rascheln(); a.blase(150,700,'Wer stört?'); a.fund('maulwurf'); });
    tippe(q('.pilze'),()=>{ nochmal(q('.pilze'),'hopsen'); ton(500,900,.12,'sine',.15); a.fund('pilze'); });
  },
  zaehlt:['nacht','jenna','max','tuer','fenster','hase','maulwurf','eule']
};

SZENEN.fruehling = {
  funde:7,
  ebenen(){
    const krone=(x,y)=>Ci(x,y,78,'#7ccf5a',O,3)+Ci(x-62,y+30,54,'#7ccf5a',O,3)+Ci(x+62,y+26,56,'#7ccf5a',O,3)+Ci(x,y+30,60,'#7ccf5a')+Ci(x-30,y-20,10,'#f6b6cf')+Ci(x+34,y+4,9,'#f6b6cf')+Ci(x-8,y+40,8,'#fff');
    const vs=(x,y,f,d)=>`<g transform="translate(${x} ${y})"><g class="erscheint vogel" style="transition-delay:${d}s"><g class="wippen">${vogel(f)}</g></g></g>`;
    let blumen=''; [[120,742,0],[175,770,1],[225,746,0],[380,746,1],[425,772,0],[470,744,1],[150,790,0],[450,795,1]].forEach(([x,y,b])=>{ blumen+=`<g transform="translate(${x} ${y}) scale(1.6)"><g class="blume" style="transform:scale(0)">${b?veilchen():schneegloeckchen()}</g></g>`; });
    let falter=''; ['#f2b630','#e85d75','#7bb8f0','#f2b630'].forEach((f,i)=>{ falter+=`<g transform="translate(${i<2?70:530} 620)"><g class="falter erscheint f${i}" style="transition-delay:${i*.08}s"><g class="flattern">${falterBild(f)}</g></g></g>`; });
    return [
    `<rect x="-80" y="-80" width="760" height="1000" fill="#c4ecff"/><g transform="translate(-10 50)"><g class="sonne"><g class="strahlen" style="transform-box:view-box;transform-origin:480px 120px">${Li('M480 30V0M480 210V240M390 120H360M570 120H600M416 56L396 36M544 184L564 204M416 184L396 204M544 56L564 36','#f0b020',6)}</g>${Ci(480,120,44,'#ffe066','#f0b020',4)}</g>
     </g><g transform="translate(-40 50)"><g class="wolke">${E(470,132,78,34,'#fff',O,3)}${E(430,110,44,36,'#fff',O,3)}${E(500,100,52,42,'#fff',O,3)}${E(470,138,74,28,'#fff')}${E(470,112,40,30,'#fff')}</g></g>
     <path d="M-80 470Q170 420 330 460T680 450V940H-80Z" fill="#a6dc7e" stroke="${O}" stroke-width="3"/>${funk(430,150,'wolke')}`,
    `${boden(560,'#93cf6c')}${tanne(40,560,.55,'#5aa04a')}${tanne(560,555,.6,'#5aa04a')}${laubbaum(150,560,70,36,'#8ad46a')}${laubbaum(460,565,60,32,'#8ad46a')}`,
    `${boden(640,'#86c860','#5aa03a')}${R(86,360,30,282,'#7a5230',O,3)}${R(286,330,34,312,'#7a5230',O,3)}${R(486,370,30,272,'#7a5230',O,3)}
     ${E(303,470,16,22,'#2a1808',O,3)}<g transform="translate(303 482) scale(1.35)"><g class="erscheint kuckuck">${kuckuck()}</g></g>
     <g class="tuer klappe" style="transform-origin:0% 50%">${R(285,444,36,52,'#9a6a40',O,3,8)}${Ci(312,470,3,O)}${Li('M291 454Q296 470 291 486',O,1.5)}</g>
     <g class="krone1">${krone(100,300)}</g><g class="krone2">${krone(303,270)}</g><g class="krone3">${krone(500,310)}</g>
     ${vs(70,270,'#e85d4a',0)}${vs(135,320,'#3a8ad8',.15)}${vs(270,235,'#f2b630',.05)}${vs(345,295,'#e85d4a',.2)}${vs(450,280,'#3a8ad8',.1)}
     <g class="nest">${G(545,352,1,`<g class="kueken">${G(-14,-6,1,kueken())}${G(4,-9,1,kueken())}${G(20,-5,1,kueken())}</g>`+nest())}</g>
     ${funk(303,430,'kuckuck')}${funk(150,220,'voegel')}${funk(545,320,'nest')}`,
    `${boden(690,'#79c055','#4f9a35')}<g transform="translate(390 694)"><g class="kaeferweg" style="transform:translateX(0)">${G(-20,-8,1,kaefer())}${G(18,-4,.8,kaefer())}</g></g>
     <g class="stein klappe" style="transform-origin:100% 100%">${G(390,700,1.4,stein())}</g>${funk(380,640,'stein')}`,
    `${boden(740,'#6cb24a','#468a2e')}${blumen}${falter}${G(40,770,1,busch(150,'#5aa848','#f6b6cf'),' class="busch1"')}${G(560,772,1,busch(150,'#5aa848','#fff'),' class="busch2"')}${funk(50,640,'falter')}`];
  },
  vorn(){ return `${R(293,690,14,100,'#5a4030',O,2,7)}<g class="lasche bedien">${G(300,760,1,laschenGriff(Li('M0 -14V14M-6 -8L0 -14L6 -8',O,3),64,78))}</g>`; },
  init(a){
    const q=a.q, qa=a.qa;
    const voegel=()=>{ qa('.vogel').forEach(v=>v.classList.add('da')); TON.zwitschern(); a.fund('voegel'); };
    ['.krone1','.krone2','.krone3'].forEach(k=>tippe(q(k),voegel));
    tippe(q('.tuer'),()=>{ if(klappeAuf(q('.tuer'),'scaleX(-.3)')){ setTimeout(()=>{ q('.kuckuck').classList.add('da'); TON.kuckuck(); a.blase(330,430,'Kuckuck!'); a.fund('kuckuck'); },350); } else q('.kuckuck').classList.remove('da'); });
    tippe(q('.kuckuck'),()=>{ TON.kuckuck(); a.blase(330,430,'Kuckuck!'); });
    tippe(q('.nest'),()=>{ nochmal(q('.kueken'),'hopsen'); for(let i=0;i<4;i++) ton(2600,3000,.06,'sine',.08,i*.12); a.blase(545,300,'Piep piep!'); a.fund('nest'); });
    tippe(q('.stein'),()=>{ if(klappeAuf(q('.stein'),'rotate(70deg)')){ setTimeout(()=>q('.kaeferweg').style.transform='translateX(-60px)',300); a.fund('stein'); } else q('.kaeferweg').style.transform=''; });
    const flieg=()=>{ qa('.falter').forEach(f=>f.classList.add('da','fliegt')); TON.rascheln(); a.fund('falter'); };
    tippe(q('.busch1'),flieg); tippe(q('.busch2'),flieg);
    const bl=qa('.blume'); bl.forEach(b=>{ b.style.transformBox='fill-box'; b.style.transformOrigin='50% 100%'; });
    lasche(q('.lasche'), {achse:'y', von:0, bis:-80, aendern(v){ bl.forEach((b,i)=>{ b.style.transform=`scale(${klemm(v*1.6-i*.07,0,1)})`; }); }, fertig(v){ if(v>.9) a.fund('blumen'); } });
    ziehbar(q('.wolke'), {x:470, y:120, ziel(x){ return Math.abs(x-470)>150; }, angekommen(){ q('.wolke').style.pointerEvents='none'; nochmal(q('.strahlen'),'leuchten'); a.blase(480,260,'Die Sonne scheint!'); a.fund('wolke'); } });
  },
  zaehlt:['voegel','kuckuck','blumen','nest','stein','falter','wolke']
};

SZENEN.wildschweine = {
  funde:5,
  ebenen(){ let staemme=''; [[30,18],[150,14],[250,12],[560,20],[470,16]].forEach(([x,w])=>{ staemme+=R(x,-80,w,620,'#4a3420',O,2); });
    return [
    `<rect x="-80" y="-80" width="760" height="1000" fill="#2f5a36"/>${staemme}${Ci(60,40,100,'#2a6a3a')}${Ci(260,10,120,'#347a44')}${Ci(480,40,130,'#2a6a3a')}
     ${P('M60 -80L150 540H110Z','rgba(255,250,200,.16)')}${P('M400 -80L310 540H280Z','rgba(255,250,200,.13)')}<path d="M-80 500Q300 470 680 500V940H-80Z" fill="#456f34" stroke="${O}" stroke-width="3"/>`,
    `${boden(580,'#4f8a3a','#3a7a2a')}${P('M240 940Q270 700 285 574H325Q340 700 380 940Z','#cfae78',O,3)}${R(100,380,22,210,'#5a3c22',O,2.5)}${R(480,360,26,230,'#5a3c22',O,2.5)}${Ci(110,370,46,'#3a7a3a',O,3)}${Ci(493,350,54,'#3a7a3a',O,3)}`,
    `${boden(676,'#4a8436','#3a7a2a')}<g transform="translate(470 690) scale(1.2)"><g class="bache">${wildschwein(1,true)}</g></g>
     <g transform="translate(370 700) scale(1.05)"><g class="fr fr1">${frischling()}</g></g><g transform="translate(565 712) scale(.95)"><g class="fr fr2">${frischling()}</g></g>`,
    `${boden(715,'#468032','#336f26')}${P('M150 940Q200 800 236 712H364Q400 800 450 940Z','#d6b680',O,3)}
     <g class="busch klappe" style="transform-origin:50% 100%">${G(470,716,1,busch(230,'#3f8a3a','#c0392b'))}</g>
     <g class="kinderlauf"><g class="kinder"><g transform="translate(170 734) scale(1.05)">${JENNA}</g><g transform="translate(242 746) scale(.85)">${MAX}</g></g></g>
     <g transform="translate(310 718)"><g class="verirrt">${frischling()}</g></g>
     ${funk(470,540,'busch')}${funk(310,665,'frischling')}`,
    `${boden(760,'#3f7a2c','#2f6a22')}${G(-40,780,1.4,farn(1))}${G(640,786,1.4,farn(1))}
     
     <g transform="translate(196 750)"><g class="igel erscheint">${igel()}</g></g>
     <g class="stamm">${R(-30,712,180,46,'#7a5230',O,3,20)}${E(148,735,15,22,'#2a1808',O,3)}${Li('M0 724H120M10 744H130','#5a3a1c',2.5)}</g>
     <g class="pilze">${G(50,716,1,pilz('#e74c3c'))}${G(80,718,.75,pilz('#e74c3c'))}${G(26,718,.65,pilz('#e08a3a'))}</g>
     ${funk(150,690,'igel')}${funk(55,650,'pilze')}`];
  },
  vorn(){ return `${R(60,774,400,14,'#5a4030',O,2,7)}<g class="lasche bedien">${G(420,781,1,laschenGriff(Li('M14 0H-14M-8 -6L-14 0L-8 6',O,3)+Li('M18 -10v20',O,2),90,56))}</g>`; },
  init(a){
    const q=a.q, qa=a.qa;
    let busch=false, weg=0, heim=false;
    const stimmung=()=>{ q('.bache').innerHTML = wildschwein(1, !(busch && weg>.85 && heim)); };
    tippe(q('.busch'),()=>{ busch=klappeAuf(q('.busch'),'scaleY(.2)'); TON.rascheln();
      if(busch){ a.fund('busch'); setTimeout(()=>{ TON.grunzen(); if(!(weg>.85 && heim)) a.blase(400,600,'Grrrr!'); },500); } stimmung(); });
    qa('.fr').forEach(f=>{ f.style.transformBox='fill-box'; tippe(f,()=>{ if(!busch) return; nochmal(f,'hopsen'); TON.grunzen(); }); });
    ziehbar(q('.verirrt'), {x:310, y:718, darf:()=>busch, ziel(x,y){ return x>390 && y<760; },
      angekommen(){ heim=true; const v=q('.verirrt'); v.style.transition='transform .5s'; v.setAttribute('transform','translate(110 -16)'); TON.grunzen(); a.blase(470,600,'Da bist du ja!'); a.fund('frischling'); stimmung(); } });
    tippe(q('.verirrt'),()=>{ if(!busch){ TON.grunzen(); a.blase(310,640,'Wo ist Mama?'); } });
    let pssst=false;
    lasche(q('.lasche'), {achse:'x', von:0, bis:-320, aendern(v){ weg=v; q('.kinderlauf').setAttribute('transform',`translate(${-v*330} 0)`);
        q('.kinder').classList.add('schleichen'); if(v>.1 && !pssst){ pssst=true; a.blase(200,540,'Pssst!',1500); } },
      fertig(v){ q('.kinder').classList.remove('schleichen'); pssst=false; if(v>.85) a.fund('schleichen'); stimmung(); } });
    tippe(q('.stamm'),()=>{ q('.igel').classList.add('da'); TON.rascheln(); a.blase(200,660,'Schnuff!'); a.fund('igel'); });
    tippe(q('.pilze'),()=>{ nochmal(q('.pilze'),'hopsen'); ton(500,900,.12,'sine',.15); a.fund('pilze'); });
  },
  zaehlt:['busch','schleichen','frischling','igel','pilze']
};

SZENEN.herbst = {
  funde:7,
  ebenen(){
    const krone=(k,x,y,r)=>`<g class="kr ${k}">`+Ci(x,y,r,'#5fae4a',O,3)+Ci(x-r*.75,y+r*.35,r*.7,'#5fae4a',O,3)+Ci(x+r*.75,y+r*.3,r*.72,'#5fae4a',O,3)+Ci(x,y+r*.4,r*.75,'#5fae4a')+'</g>';
    let laub=''; for(let i=0;i<30;i++){ const x=-95+(i*37)%190, y=-12-((i*23)%70)*(1-Math.abs(x)/110), f=['#d23b2b','#e39b2d','#b5651d','#f2c230'][i%4]; laub+=`<g transform="translate(${x} ${y}) rotate(${i*41}) scale(1.7)"><g class="lb flieg">${blatt(f)}</g></g>`; }
    let fall=''; for(let i=0;i<16;i++){ const x=20+(i*43)%560, f=['#d23b2b','#e39b2d','#b5651d','#f2c230'][i%4]; fall+=`<g transform="translate(${x} ${100+(i*37)%200}) scale(1.4)"><g class="fall" style="animation-duration:${5+(i%5)}s;animation-delay:${-(i*.7)}s">${blatt(f)}</g></g>`; }
    const vs=(x,y,f)=>`<g transform="translate(${x} ${y})"><g class="wippen">${vogel(f)}</g></g>`;
    const nuesse=[[290,700,'nuss'],[370,700,'eichel'],[450,698,'nuss']].map(([x,y,n],i)=>`<g class="futter futter${i}"><g transform="translate(${x} ${y}) scale(1.5)">${Ci(0,0,20,'rgba(0,0,0,0)')}${n==='nuss'?nuss():eichel()}</g></g>`).join('');
    return [
    `<rect class="himmel" x="-80" y="-80" width="760" height="1000" fill="#cdeaf8"/><path class="huegel" d="M-80 470Q170 430 330 460T680 450V940H-80Z" fill="#9bcf72" stroke="${O}" stroke-width="3"/>`,
    `<g class="gruen1">${boden(590,'#8cc566')}</g>${R(96,350,28,250,'#6e4a2a',O,3)}${R(286,330,30,270,'#8a8a80',O,3)}${R(486,360,28,240,'#6e4a2a',O,3)}
     ${E(110,470,10,15,'#2a1808',O,2.5)}<g class="vorrat erscheint" style="transform-origin:50% 50%">${G(110,420,1,R(-34,-28,68,52,'#e8d4a0',O,3,10)+G(-14,-6,1,nuss())+G(10,-10,1,eichel())+G(0,10,1,nuss()))}</g>
     ${krone('eiche',110,280,78)}${krone('buche',300,250,82)}${krone('ahorn',500,290,74)}
     <g class="voegel">${vs(80,250,'#e85d4a')}${vs(330,225,'#3a8ad8')}${vs(470,260,'#f2b630')}</g>${funk(110,470,'versteck')}`,
    `<g class="fallend" opacity="0">${fall}</g>`,
    `${boden(690,'#7cc35a','#4f8a35')}<g transform="translate(170 704) scale(1.3)"><g class="hoernchen erscheint">${eichhoernchen()}</g></g>
     <g transform="translate(170 708)"><g class="laubhaufen" style="transform-box:fill-box;transform-origin:50% 100%;transform:scale(0)">${E(0,-34,115,52,'rgba(0,0,0,0)')}${laub}</g></g>${nuesse}`,
    `${boden(745,'#6cb24a','#468a2e')}${G(-20,770,1,busch(170,'#4f8a3a','#c0392b'))}${G(620,776,1,busch(160,'#4f8a3a','#c0392b'))}`];
  },
  vorn(){ let speichen=''; for(let i=0;i<12;i++){ const w=i*30*Math.PI/180; speichen+=Li(`M300 1000L${300+Math.cos(w)*270} ${1000+Math.sin(w)*270}`,'#e6d6b0',2); }
    return `<g class="scheibe bedien">${Ci(300,1000,270,'#fff6dc',O,4)}${Ci(300,1000,250,'none','#e0c98e',3)}${speichen}
      ${G(300,772,2,Ci(0,0,7,'#f5d33a')+[0,72,144,216,288].map(a=>E(Math.cos(a*Math.PI/180)*11,Math.sin(a*Math.PI/180)*11,7,6,'#f6b6cf',O,1.5)).join('')+Ci(0,0,6,'#f5d33a',O,1.5))}
      ${G(300,1228,1,`<g transform="rotate(180)">${G(0,0,2.6,blatt('#d23b2b'))}</g>`)}
      ${G(300-228*Math.cos(Math.PI/4),1000-228*Math.sin(Math.PI/4),1,`<g transform="rotate(-45)">${G(0,0,1.8,sonneIcon)}</g>`)}
      ${G(300+228*Math.cos(Math.PI/4),1000-228*Math.sin(Math.PI/4),1,`<g transform="rotate(45)">${G(0,0,2,blatt('#f2c230'))}</g>`)}</g>
      ${P('M284 714L316 714L300 740Z','#c0392b',O,3)}`; },
  init(a){
    const q=a.q, qa=a.qa;
    const ziel={eiche:'#b5651d', buche:'#e39b2d', ahorn:'#d23b2b'}; let t=0, raus=false, gefuttert=0;
    drehscheibe(q('.scheibe'), 300, 1000, v=>{ t=v;
      for(const k in ziel) qa(`.${k} circle`).forEach(c=>c.setAttribute('fill', mix('#5fae4a',ziel[k],v)));
      q('.voegel').setAttribute('opacity', klemm(1-v*2,0,1)); q('.fallend').setAttribute('opacity', klemm(v*2-.6,0,1));
      q('.huegel').setAttribute('fill', mix('#9bcf72','#c4a860',v)); q('.gruen1 path').setAttribute('fill', mix('#8cc566','#b8a456',v)); q('.himmel').setAttribute('fill', mix('#cdeaf8','#e8e0d0',v));
      if(!raus) q('.laubhaufen').style.transform=`scale(${klemm(v*1.8-.5,0,1)})`;
      if(v>.95) a.fund('herbst'); });
    tippe(q('.laubhaufen'),()=>{ if(t<.6 || raus) return; raus=true; TON.rascheln();
      qa('.lb').forEach((b,i)=>{ const w=(i*67)%360*Math.PI/180; b.style.transform=`translate(${Math.cos(w)*180}px,${Math.sin(w)*120-60}px) rotate(${i*50}deg)`; b.style.opacity='0'; });
      setTimeout(()=>{ q('.hoernchen').classList.add('da'); a.blase(170,560,'Hast du Nüsse für mich?'); a.fund('eichhoernchen'); },300); });
    tippe(q('.hoernchen'),()=>nochmal(q('.hoernchen'),'hopsen'));
    qa('.futter').forEach((f,i)=>{ const b=f.firstElementChild.getAttribute('transform').split('(')[1].split(')')[0].split(' ');
      ziehbar(f, {x:+b[0], y:+b[1], darf:()=>raus, ziel(x,y){ return Math.hypot(x-170,y-680)<110; },
        angekommen(){ f.style.display='none'; gefuttert++; nochmal(q('.hoernchen'),'hopsen'); TON.stern();
          if(gefuttert===3){ a.blase(170,560,'Danke! Das reicht für den Winter.',2600); a.fund('nuesse'); } else a.blase(170,560,'Lecker! Noch mehr?'); } });
      tippe(f,()=>{ if(!raus) a.blase(+b[0],+b[1]-60,'Wer frisst Nüsse?'); }); });
    tippe(q('.eiche'),()=>{ a.blase(110,190,'Eiche'); a.fund('eiche'); }); tippe(q('.buche'),()=>{ a.blase(300,160,'Buche'); a.fund('buche'); }); tippe(q('.ahorn'),()=>{ a.blase(500,200,'Ahorn'); a.fund('ahorn'); });
    tippe(q('.f-versteck'),()=>{});
    const loch=q('.vorrat').previousElementSibling; tippe(loch,()=>{ q('.vorrat').classList.add('da'); TON.klappe(); a.blase(110,360,'Ein Vorrat!'); a.fund('versteck'); });
    tippe(q('.vorrat'),()=>q('.vorrat').classList.remove('da'));
  },
  zaehlt:['herbst','eichhoernchen','nuesse','versteck','eiche','buche','ahorn']
};

SZENEN.ende = {
  funde:0,
  ebenen(){ let fall=''; for(let i=0;i<16;i++){ const x=30+(i*41)%550, f=['#d23b2b','#e39b2d','#b5651d','#f2c230','#7ccf5a'][i%5]; fall+=`<g transform="translate(${x} ${60+(i*37)%200}) scale(1.3)"><g class="fall" style="animation-duration:${5+(i%5)}s;animation-delay:${-(i*.6)}s">${blatt(f)}</g></g>`; }
    return [
    `<rect x="-80" y="-80" width="760" height="1000" fill="#ffe9b8"/><path d="M-80 470Q170 420 330 460T680 450V940H-80Z" fill="#a6dc7e" stroke="${O}" stroke-width="3"/>`,
    `${boden(580,'#93cf6c')}${tanne(70,580,.8,'#3f8a3a')}${laubbaum(520,580,140,70,'#e39b2d')}<g transform="translate(470 450)">${kuckuck()}</g>`,
    `${fall}`,
    `${boden(700,'#7cc35a','#4f9a35')}<g class="immerwinken" transform="translate(240 730) scale(1.2)">${JENNA}</g><g class="immerwinken" transform="translate(350 742) scale(.95)">${MAX}</g><g transform="translate(470 736) scale(1.2)">${eichhoernchen()}</g><g transform="translate(140 706) scale(1.2)">${frischling()}</g>`,
    `${boden(750,'#6cb24a','#468a2e')}${G(-20,770,1.3,farn(1))}${G(620,776,1.3,farn(1))}${G(440,758,1,pilz('#e74c3c'))}`];
  },
  vorn(){ return ''; }, init(){}, zaehlt:[]
};

const DECKELBILD = `<svg viewBox="0 0 600 600"><rect width="600" height="600" fill="#9ad6f2"/>${Ci(470,120,50,'#ffd34d','#f0a020',4)}
  <path d="M0 330Q150 270 300 320T600 300V600H0Z" fill="#8cc56f" stroke="${O}" stroke-width="3"/>${tanne(90,420,.9,'#2f6b3a')}${laubbaum(500,430,120,66,'#e39b2d')}${tanne(390,410,.8,'#336f3d')}
  <path d="M0 450Q300 430 600 450V600H0Z" fill="#6fae4f" stroke="${O}" stroke-width="3"/>
  <g transform="translate(250 560) scale(1.05)">${JENNA}</g><g transform="translate(340 570) scale(.85)">${MAX}</g><g transform="translate(470 560)">${eichhoernchen()}</g></svg>`;

/* ---------- Seiten bauen ---------- */
function zaehlerText(sz){ const n=SZENEN[sz].funde, f=(funde[sz]||new Set()).size; return `★ ${f} von ${n}`; }
function bauRechts(el, sp){
  el.innerHTML=''; el.className='seite rechts';
  if(sp.typ==='deckel'){ const erste=SP.find(s=>s.buehne); el.innerHTML=`<div class="deckel"><h1>${esc(C.titel)}</h1><div class="unter">${esc(C.untertitel)}</div><div class="rahmen">${erste?'':DECKELBILD}</div><div class="quelle">${esc(C.quelle||'')}</div></div>`; el.classList.add('statisch');
    if(erste && typeof deckelDrei!=='undefined'){ if(!SZENEN[erste.szene]){ SZENEN[erste.szene]={ funde:buehneFunde(erste.buehne), ebenen(){ return []; }, vorn(){ return buehneVorn(erste.buehne); } }; DREI[erste.szene]=buehneSzene(erste.szene, erste.buehne); } deckelDrei(el.querySelector('.rahmen'), erste.szene, erste.buehne); }
    return; }
  if(sp.typ==='lesen' || sp.typ==='ende'){
    const sz = sp.typ==='ende' ? (sp.szene||'ende') : sp.szene;
    /* Baukasten: Bühne mit Teilen, nur in 3D */
    if(sp.buehne && !SZENEN[sz] && typeof buehneSzene!=='undefined'){ SZENEN[sz]={ funde:buehneFunde(sp.buehne), ebenen(){ return []; }, vorn(){ return buehneVorn(sp.buehne); } }; DREI[sz]=buehneSzene(sz, sp.buehne); }
    const S=SZENEN[sz], Z=[0,70,150,230,310], PER=1100;
    const eb=S.ebenen().map((inhalt,i)=>`<div class="ebene${i?'':' wand'}" style="--z:${Z[i]}px;--k:${((PER-Z[i])/PER).toFixed(4)};--d:${(i*.09).toFixed(2)}s"><div class="klapp"><svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${inhalt}</svg></div></div>`).join('');
    const D3 = (C.stil===`3d`||C.stil===`trick`||sp.buehne) && typeof DREI!=='undefined' && DREI[sz];
    if(D3) el.innerHTML=`<div class="bild"><div class="drei">${SCHNAPP[sz]?`<img class="schnapp" alt="" src="${SCHNAPP[sz]}">`:`<div class="laden">Das Bild wird geladen ...</div>`}</div><svg class="vorn" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${S.vorn()}<g class="oben"></g></svg>${S.funde&&sp.typ!=='ende'?`<div class="zaehler">${zaehlerText(sz)}</div>`:''}${S.funde&&sp.typ==='lesen'&&!STERNHINWEIS&&el===R_?(STERNHINWEIS=true,'<div class="tippbanner sternhinweis">Tippe auf alles, was glitzert. So sammelst du Sterne!</div>'):''}</div>`;
    else el.innerHTML=`<div class="bild"><div class="kipp"><div class="welt">${eb}</div></div>${(C.stil===`papier`||C.stil===`gemalt`)&&sz===`waldrand`?`<div class="koernung ${C.stil}" style="background-image:url(${kornBild(C.stil)})"></div>`:``}<svg class="vorn" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${S.vorn()}<g class="oben"></g></svg>${S.funde?`<div class="zaehler">${zaehlerText(sz)}</div>`:''}</div>`;
    const bild=el.querySelector('.bild'); if(el===R_) BILD=bild;
    const api={ gefunden:id=>(funde[sz]||new Set()).has(id), q:s=>bild.querySelector(s), qa:s=>bild.querySelectorAll(s), blase:(x,y,t,d,k)=>zeigeBlase(bild.querySelector('.vorn'),x,y,t,d,k),
      nacht:v=>{ const m=document.getElementById('nachtmatrix'); m.setAttribute('values',`${1-.62*v} 0 0 0 0  0 ${1-.58*v} 0 0 0  0 0 ${1-.38*v} 0 ${.06*v}  0 0 0 1 0`);
        bild.querySelectorAll('.tg').forEach(g=>{ if(v>.01) g.setAttribute('filter','url(#nacht)'); else g.removeAttribute('filter'); }); },
      fund:id=>{ bild.querySelectorAll('.f-'+id).forEach(f=>f.remove()); const m=funde[sz]||(funde[sz]=new Set()); if(m.has(id)) return; m.add(id); TON.stern(); const z=el.querySelector('.zaehler'); if(z){ z.textContent=zaehlerText(sz); z.classList.remove('neu'); void z.offsetWidth; z.classList.add('neu'); } } };
    if(D3){ if(el===R_) dreiSeite(bild, sz, api); return; }
    S.init(api);
    (funde[sz]||[]).forEach(id=>bild.querySelectorAll('.f-'+id).forEach(f=>f.remove()));
    kippen(bild);
    return;
  }
  const tippOffen = sp.typ==='siegel' && !offen[SP.indexOf(sp)] && sp.aufgaben.some((a,ai)=>a.typ==='bildtippen' && !(GESCHAFFT[SP.indexOf(sp)]||new Set()).has(ai));
  if(sp.typ==='siegel' && sp.lesen && !sp.buehne){ el.innerHTML=`<div class="fragenbild">${offen[SP.indexOf(sp)]?'<div class="gross">🌟</div><div>Alles richtig!</div>':'<div class="gross">📖</div><div>Beantworte links die Fragen zur Seite.</div>'}</div>`; return; }
  if(sp.typ==='siegel' && (tippOffen || sp.lesen) && sp.buehne && typeof buehneSzene!=='undefined'){
    const sz=sp.szene; if(!SZENEN[sz]){ SZENEN[sz]={ funde:buehneFunde(sp.buehne), ebenen(){ return []; }, vorn(){ return buehneVorn(sp.buehne); } }; DREI[sz]=buehneSzene(sz, sp.buehne); }
    el.innerHTML=`<div class="bild"><div class="drei">${SCHNAPP[sz]?`<img class="schnapp" alt="" src="${SCHNAPP[sz]}">`:`<div class="laden">Das Bild wird geladen ...</div>`}</div><svg class="vorn" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><g class="oben"></g></svg>${tippOffen?'<div class="tippbanner">Tippe hier im Bild.</div>':''}</div>`;
    const bild=el.querySelector('.bild'); if(el===R_){ BILD=bild; dreiSeite(bild, sz, { q:s=>bild.querySelector(s), qa:s=>bild.querySelectorAll(s), blase:(x,y,t,d,k)=>zeigeBlase(bild.querySelector('.vorn'),x,y,t,d,k), nacht(){}, fund(){} }); }
    return; }
  if(sp.typ==='siegel'){
    const auf = offen[SP.indexOf(sp)];
    el.innerHTML=`<div class="bild"><svg viewBox="0 0 600 800">
      <rect width="600" height="800" fill="#f3ead2"/>${Li('M40 120H560M40 680H560','#e0d2b0',3)}
      <g class="siegelhaelfte bandL">${R(0,360,300,80,'#3f7f4a',O,3)}</g><g class="siegelhaelfte bandR">${R(300,360,300,80,'#3f7f4a',O,3)}</g>
      <g class="siegelhaelfte s1">${P('M300 300A100 100 0 0 0 300 500L290 450L310 410L292 370L308 330Z','#b0352a',O,4)}${G(262,400,2.2,blatt('#e07a6a'))}</g>
      <g class="siegelhaelfte s2">${P('M300 300A100 100 0 0 1 300 500L290 450L310 410L292 370L308 330Z','#b0352a',O,4)}${Ci(300,400,72,'none','#8a2418',3)}</g>
      <g class="siegelhaelfte ganz">${Ci(300,400,100,'#b0352a',O,4)}${Ci(300,400,72,'none','#8a2418',3)}${G(278,400,2.6,blatt('#e07a6a'))}</g>
      ${T(300,580,auf?'Offen!':'Versiegelt',34,'#8a7458')}</svg></div>`;
    if(auf) siegelBrechen(el,true);
  }
}
function kippen(bild){
  const k=bild.querySelector('.kipp'); let st=null;
  bild.addEventListener('pointerdown',e=>{ if(dreht || e.target.closest('.bedien')) return; st={x:e.clientX,y:e.clientY}; k.classList.add('zieht'); try{ bild.setPointerCapture(e.pointerId); }catch(x){} });
  bild.addEventListener('pointermove',e=>{ if(!st) return; const ry=klemm((e.clientX-st.x)*.07,-17,17), rx=klemm(-(e.clientY-st.y)*.05,-10,10); k.style.transform=`rotateY(${ry}deg) rotateX(${rx}deg)`; });
  const los=()=>{ if(!st) return; st=null; k.classList.remove('zieht'); k.style.transform=''; };
  bild.addEventListener('pointerup',los); bild.addEventListener('pointercancel',los);
}
function siegelBrechen(el, sofort){
  const q=s=>el.querySelector(s); if(!q('.s1')) return;
  const set=(s,tr)=>{ const g=q(s); if(sofort) g.style.transition='none'; g.style.transform=tr; g.style.opacity='0'; };
  const g0=q('.ganz'); g0.style.transition='none'; g0.style.opacity='0'; set('.s1','translate(-140px,260px) rotate(-60deg)'); set('.s2','translate(150px,280px) rotate(70deg)'); set('.bandL','translateX(-320px)'); set('.bandR','translateX(320px)');
}
function wortHtml(text){ let out='', i=0; text.split(' ').forEach((w,k)=>{ if(k) { out+=' '; i++; } out+=`<span class="wort" data-a="${i}" data-e="${i+w.length}">${silben?silbenHtml(w):esc(w)}</span>`; i+=w.length; }); return out; }
function bauLinks(el, sp){
  el.innerHTML=''; el.className='seite links';
  if(sp.typ==='deckel'){ el.classList.add('leer'); return; }
  if(sp.typ==='lesen'){
    el.innerHTML=`<div class="text"><div class="kopf"><div class="titel">${esc(C.titel)}</div>${C.vorlesen!==false?'<button class="knopf vor" aria-label="Vorlesen">🔊</button>':''}<button class="knopf silb${silben?' an':''}">Silben</button></div>
      <div class="lesetext">${wortHtml(sp.text)}</div><div class="fuss">Seite ${sp.seite}</div></div>`;
    const lt=el.querySelector('.lesetext');
    const markiere=i=>{ lt.querySelectorAll('.wort').forEach(w=>w.classList.toggle('jetzt', i>=+w.dataset.a && i<+w.dataset.e)); };
    const vb=el.querySelector('.vor');
    if(vb) vb.onclick=()=>{ if(vb.classList.contains('an')){ stumm(); vb.classList.remove('an'); markiere(-1); return; } vb.classList.add('an'); sprich(sp.text, markiere, ()=>{ vb.classList.remove('an'); markiere(-1); }); };
    lt.querySelectorAll('.wort').forEach(w=>w.onclick=()=>{ const t=w.textContent; let s=t; while(s && '.,!?;:'.includes(s.slice(-1))) s=s.slice(0,-1); markiere(+w.dataset.a); sprich(s,null,()=>markiere(-1)); });
    el.querySelector('.silb').onclick=()=>{ silben=!silben; bauLinks(el,sp); };
    const st=STELLEN[SP.indexOf(sp)]; let erste=null;
    (st||[]).forEach(t=>{ const a=sp.text.indexOf(t); if(a<0) return; lt.querySelectorAll('.wort').forEach(w=>{ if(+w.dataset.a<a+t.length && +w.dataset.e>a){ w.classList.add('stelle'); if(!erste) erste=w; } }); });
    if(erste) setTimeout(()=>{ lt.scrollTop=Math.max(0, erste.offsetTop-lt.clientHeight/3); },60);
    return;
  }
  if(sp.typ==='siegel') return bauSiegel(el, sp);
  if(sp.typ==='ende'){
    let f=0, n=0; const imBuch=new Set(SP.map(s=>s.szene).filter(Boolean)); imBuch.forEach(k=>{ if(!SZENEN[k]) return; n+=SZENEN[k].funde; f+=(funde[k]||new Set()).size; });
    el.innerHTML=`<div class="urkunde"><div class="gross">📖</div><h2>Super gelesen!</h2><p>Du hast das Buch <b>${esc(C.titel)}</b> bis zum Ende gelesen.</p><p>${SP.some(s=>s.lesen)?'Du hast alle Fragen richtig beantwortet.':`Du hast alle ${SIEGELZAHL} Siegel geöffnet.`}</p><p>Im Buch hast du ${f} von ${n} Sternen entdeckt.</p>${f<n?'<p style="font-size:19px">Blättere zurück und suche die anderen Sterne!</p>':''}</div>`;
  }
}

/* ---------- Siegel: Fragen ---------- */
function lueckenTeile(satz){ const t=String(satz).split('['), teile=[{text:t[0]}], woerter=[];
  t.slice(1).forEach(x=>{ const k=x.split(']'); woerter.push(k[0].split('|')); teile.push({luecke:woerter.length-1}); teile.push({text:k.slice(1).join(']')}); });
  return {teile, woerter}; }
function teilName(t){ return t.name || (TEILE[t.teil] ? TEILE[t.teil].text : t.teil); }
function bauSiegel(el, sp){
  const idx=SP.indexOf(sp), geloest=offen[idx], fertig=GESCHAFFT[idx]||(GESCHAFFT[idx]=new Set());
  BILDTIPP=null;
  const titel=sp.lesen ? `Fragen zu Seite ${sp.lesen.seite}` : `Siegel ${sp.nr} von ${SIEGELZAHL}`;
  let h=`<div class="text"><div class="kopf"><div class="titel">${titel}</div>${C.vorlesen!==false?'<button class="knopf vor" aria-label="Vorlesen">🔊</button>':''}</div><div class="fragen">`;
  const zustand=[];
  const chips=l=>`<div class="vorrat">${mischen(l).map(b=>`<span class="chip">${esc(b)}</span>`).join('')}</div>`;
  sp.aufgaben.forEach((a,ai)=>{
    const ok=geloest || fertig.has(ai);
    h+=`<div class="aufgabe${ok?' geschafft':''}" data-ai="${ai}"><h3>${esc(a.frage)}</h3><div class="inhalt">`;
    zustand.push(null);
    if(a.typ==='wahrfalsch'){ zustand[ai]=a.aussagen.map(()=>null);
      a.aussagen.forEach((s,si)=>{ h+=`<div class="zeile"><span class="satz">${esc(s.satz)}</span><button class="wahl" data-si="${si}" data-w="1">richtig</button><button class="wahl" data-si="${si}" data-w="0">falsch</button></div>`; }); }
    if(a.typ==='auswahl'){ mischen(a.optionen.map((o,i)=>i)).forEach(i=>{ h+=`<button class="option" data-i="${i}">${esc(a.optionen[i])}</button>`; }); }
    if(a.typ==='gruppen'){ const alle=[]; a.gruppen.forEach(g=>g.begriffe.forEach(b=>alle.push(b)));
      h+=chips(alle)+`<div class="koerbe">${a.gruppen.map((g,gi)=>`<div class="korb ablage" data-gi="${gi}"><div class="name">${esc(g.name)}</div></div>`).join('')}</div>`; }
    if(a.typ==='zuordnen'){ h+=chips(a.paare.map(p=>p.rechts))+a.paare.map((p,pi)=>`<div class="paar"><span class="li">${esc(p.links)}</span><div class="ablage eins" data-pi="${pi}"></div></div>`).join(''); }
    if(a.typ==='reihenfolge'){ h+=chips(a.schritte)+a.schritte.map((x,pi)=>`<div class="schritt"><span class="nr">${pi+1}</span><div class="ablage eins" data-pi="${pi}"></div></div>`).join(''); }
    if(a.typ==='luecke'){ const L=lueckenTeile(a.satz);
      h+=`<div class="lueckensatz">${L.teile.map(t=>t.luecke!==undefined?`<span class="ablage eins luecke" data-pi="${t.luecke}"></span>`:esc(t.text)).join('')}</div>`+chips(L.woerter.map(w=>w[0]).concat(a.extra||[])); }
    if(a.typ==='bildtippen'){ h+=`<button class="bildwahl">Tippe rechts im Bild.</button>`; }
    h+='</div></div>';
  });
  const weiterText = sp.lesen ? weiterZu(idx) : 'Siegel ist offen';
  h+=`</div><div class="meldung">${geloest&&sp.lesen?'<b>Alles richtig! Super gelesen.</b>':''}</div><button class="knopf pruefen${geloest&&sp.lesen?' weiter':''}">${geloest?weiterText:(sp.lesen?'Prüfen':'Siegel öffnen')}</button></div>`;
  el.innerHTML=h;
  const vb=el.querySelector('.vor'); if(vb) vb.onclick=()=>{ sprich(sp.aufgaben.filter((a,ai)=>!fertig.has(ai)).map(a=>a.frage+' '+(a.aussagen?a.aussagen.map(s=>s.satz).join(' '):'')+(a.optionen?a.optionen.join(' '):'')).join(' ')); };
  let aktiv=null;
  el.querySelectorAll('.aufgabe').forEach(box=>{ const ai=+box.dataset.ai, a=sp.aufgaben[ai];
    box.querySelectorAll('.wahl').forEach(b=>b.onclick=()=>{ const si=+b.dataset.si; zustand[ai][si]=b.dataset.w==='1'; box.querySelectorAll(`.wahl[data-si="${si}"]`).forEach(x=>x.classList.toggle('an',x===b)); });
    box.querySelectorAll('.option').forEach(b=>b.onclick=()=>{ zustand[ai]=+b.dataset.i; box.querySelectorAll('.option').forEach(x=>x.classList.toggle('an',x===b)); });
    if(box.querySelector('.chip')) sortieren(box);
    const bw=box.querySelector('.bildwahl');
    if(bw && !box.classList.contains('geschafft')){ const machAktiv=()=>{ el.querySelectorAll('.bildwahl').forEach(x=>x.classList.toggle('aktiv',x===bw)); aktiv=ai; }; bw.onclick=machAktiv; if(aktiv===null) machAktiv(); }
  });
  if(aktiv!==null) BILDTIPP=(t,o)=>{ if(!t || aktiv===null) return; zustand[aktiv]=t; TON.klappe(); if(o && typeof wackeln!=='undefined') wackeln(o);
    const bw=el.querySelector(`.aufgabe[data-ai="${aktiv}"] .bildwahl`); if(bw) bw.textContent='Du hast getippt: '+teilName(t); };
  el.querySelector('.pruefen').onclick=()=>{ if(offen[idx]){ if(sp.lesen) blaettern(1); return; } pruefen(el, sp, zustand); };
}
function weiterZu(idx){ const n=SP.slice(idx+1).find(s=>s.typ==='lesen'); return n ? `Weiter zu Seite ${n.seite}` : 'Weiter zum Ende'; }
function sortieren(box){
  let gewaehlt=null;
  const waehle=c=>{ box.querySelectorAll('.chip').forEach(x=>x.classList.toggle('an',x===c)); gewaehlt=c; };
  const ablegen=(c,ziel)=>{ if(ziel.classList.contains('eins')){ const alt=ziel.querySelector('.chip'); if(alt && alt!==c) box.querySelector('.vorrat').appendChild(alt); } ziel.appendChild(c); waehle(null); };
  box.querySelectorAll('.ablage,.vorrat').forEach(z=>z.addEventListener('click',e=>{ if(gewaehlt && !e.target.closest('.chip')) ablegen(gewaehlt,z); }));
  box.querySelectorAll('.chip').forEach(c=>{
    let start=null, geist=null;
    c.addEventListener('pointerdown',e=>{ e.preventDefault(); start={x:e.clientX,y:e.clientY}; try{c.setPointerCapture(e.pointerId);}catch(x){} });
    c.addEventListener('pointermove',e=>{ if(!start) return; const dx=e.clientX-start.x, dy=e.clientY-start.y;
      if(!geist && Math.hypot(dx,dy)>8){ const r=c.getBoundingClientRect(); geist=c.cloneNode(true); geist.classList.add('schwebt'); geist.style.left=r.left+'px'; geist.style.top=r.top+'px'; geist.style.width=r.width+'px'; document.body.appendChild(geist); c.style.opacity='.3'; geist._r=r; }
      if(geist){ geist.style.left=(geist._r.left+dx)+'px'; geist.style.top=(geist._r.top+dy)+'px'; } });
    const los=e=>{ if(!start) return; start=null;
      if(geist){ geist.remove(); geist=null; c.style.opacity=''; const z=document.elementFromPoint(e.clientX,e.clientY); const ziel=z && z.closest('.ablage,.vorrat'); if(ziel && box.contains(ziel)) ablegen(c,ziel); }
      else { if(gewaehlt===c) waehle(null); else waehle(c); } };
    c.addEventListener('pointerup',los); c.addEventListener('pointercancel',e=>{ if(geist){ geist.remove(); geist=null; c.style.opacity=''; } start=null; });
  });
}
function pruefen(el, sp, zustand){
  const idx=SP.indexOf(sp), fertig=GESCHAFFT[idx]||(GESCHAFFT[idx]=new Set());
  const tipps=[], falsch=[], neu=[], stellen=[]; let fehlt=false;
  const stelleDazu=x=>{ [].concat(x||[]).forEach(t=>{ if(t && !stellen.includes(t)) stellen.push(t); }); };
  const gleich=(x,y)=>String(x).trim().toLowerCase()===String(y).trim().toLowerCase();
  sp.aufgaben.forEach((a,ai)=>{ if(fertig.has(ai)) return; const box=el.querySelector(`.aufgabe[data-ai="${ai}"]`); let leer=false, f=false; const tp=[], st=[];
    if(a.typ==='wahrfalsch'){ a.aussagen.forEach((s,si)=>{ const z=zustand[ai][si]; if(z===null) leer=true; else if(z!==s.richtig){ f=true; if(s.hinweis) tp.push(s.hinweis); if(s.stelle) st.push(s.stelle); } }); }
    if(a.typ==='auswahl'){ const z=zustand[ai]; if(z===null) leer=true; else if(z!==0) f=true; }
    if(a.typ==='gruppen'){ if(box.querySelector('.vorrat .chip')) leer=true;
      else a.gruppen.forEach((g,gi)=>{ const drin=[...box.querySelectorAll(`.korb[data-gi="${gi}"] .chip`)].map(c=>c.textContent); if(drin.length!==g.begriffe.length || drin.some(b=>!g.begriffe.includes(b))){ f=true; if(g.hinweis) tp.push(g.hinweis); if(g.stelle) st.push(g.stelle); } }); }
    if(a.typ==='zuordnen' || a.typ==='reihenfolge' || a.typ==='luecke'){
      const soll = a.typ==='zuordnen' ? a.paare.map(p=>[p.rechts]) : a.typ==='reihenfolge' ? a.schritte.map(x=>[x]) : lueckenTeile(a.satz).woerter;
      box.querySelectorAll('.ablage.eins').forEach(ab=>{ const c=ab.querySelector('.chip'); if(!c){ leer=true; return; } if(!soll[+ab.dataset.pi].some(w=>gleich(w,c.textContent))) f=true; }); }
    if(a.typ==='bildtippen'){ const t=zustand[ai]; if(!t) leer=true; else if(!(gleich(t.name||'',a.richtig) || gleich(t.teil,a.richtig))) f=true; }
    if(leer) fehlt=true; else if(f){ falsch.push(ai); stelleDazu(st.length?st:a.stelle); if(a.hinweis) tp.push(a.hinweis); tp.forEach(x=>{ if(!tipps.includes(x)) tipps.push(x); }); } else neu.push(ai);
  });
  const m=el.querySelector('.meldung'), k=el.querySelector('.pruefen');
  const wackel=()=>{ k.classList.remove('wackeln'); void k.offsetWidth; k.classList.add('wackeln'); };
  if(fehlt){ m.innerHTML='Beantworte zuerst alle Fragen.'; wackel(); return; }
  neu.forEach(ai=>{ fertig.add(ai); const b=el.querySelector(`.aufgabe[data-ai="${ai}"]`); if(b) b.classList.add('geschafft'); });
  if(falsch.length){ TON.falsch();
    m.innerHTML='<b>'+(neu.length?'Einiges stimmt schon. ':'')+'Das stimmt noch nicht.</b>'+tipps.map(t=>`<div class="tipp">${esc(t)}</div>`).join('');
    if(sp.lesen){ const li=SP.indexOf(sp.lesen); STELLEN[li]=stellen;
      m.innerHTML+='<div>Lies die Seite noch einmal. Die wichtigen Stellen sind blau markiert.</div><button class="knopf nochmal">Seite noch einmal lesen</button>';
      k.style.display='none'; m.querySelector('.nochmal').onclick=()=>{ const r=li-pos; if(r<0) blaettern(r); };
      setTimeout(()=>{ const f=el.querySelector('.fragen'); if(f) f.scrollTop=f.scrollHeight; },30); }
    else wackel();
    return; }
  offen[idx]=true; if(sp.lesen) STELLEN[SP.indexOf(sp.lesen)]=null; BILDTIPP=null;
  TON.richtig();
  if(sp.lesen){ const tb=R_.querySelector('.tippbanner'); if(tb) tb.remove(); m.innerHTML='<b>Alles richtig! Super gelesen.</b>'; k.textContent=weiterZu(idx); k.classList.add('weiter'); k.classList.remove('wackeln'); void k.offsetWidth; k.classList.add('wackeln'); navZeigen(); if(!sp.buehne) bauRechts(R_, sp); return; }
  m.innerHTML='<b>Richtig! Das Siegel bricht auf.</b>'; k.textContent='Siegel ist offen';
  setTimeout(()=>{ TON.siegel(); siegelBrechen(R_); }, 500);
  setTimeout(()=>{ navZeigen(); blaettern(1); }, 1900);
}

/* ---------- Umblättern ---------- */
function navZeigen(){
  const sp=SP[pos];
  $('#zurueck').classList.toggle('aus', pos===0 || dreht);
  $('#weiter').classList.toggle('aus', dreht || pos===0 || pos===SP.length-1 || (sp.typ==='siegel' && !offen[pos]));
  $('#oeffnen').classList.toggle('aus', pos!==0 || dreht);
}
function blaettern(r){
  const neu=pos+r; if(dreht || neu<0 || neu>=SP.length) return;
  stumm(); BILDTIPP=null; dreht=true; navZeigen(); TON.blaettern();
  const blatt=document.createElement('div'); blatt.className='blatt'+(r<0?' rueck':'');
  const vorne=document.createElement('div'), hinten=document.createElement('div');
  if(r>0){
    vorne.className='vorne rechts statisch'; vorne.innerHTML=R_.innerHTML; hinten.className='hinten';
    bauLinks(hinten, SP[neu]); hinten.className='hinten links';
    bauRechts(R_, SP[neu]);
  } else {
    vorne.className='vorne links'; vorne.innerHTML=L_.classList.contains('leer')?'':L_.innerHTML; hinten.className='hinten';
    bauRechts(hinten, SP[neu]); hinten.className='hinten rechts statisch';
    bauLinks(L_, SP[neu]);
  }
  blatt.appendChild(vorne); blatt.appendChild(hinten); BUCH.appendChild(blatt);
  if(r>0) setTimeout(()=>R_.classList.add('auf'),120);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ blatt.style.transform = r>0?'rotateY(-180deg)':'rotateY(180deg)'; }));
  setTimeout(()=>{
    pos=neu;
    if(r>0) bauLinks(L_, SP[pos]); else { bauRechts(R_, SP[pos]); R_.classList.add('statisch'); }
    blatt.remove(); dreht=false; navZeigen();
  }, 900);
}
$('#weiter').onclick=()=>blaettern(1);
$('#zurueck').onclick=()=>blaettern(-1);
$('#oeffnen').onclick=()=>{ ac(); blaettern(1); };
document.title=C.titel;
bauLinks(L_, SP[0]); bauRechts(R_, SP[0]); navZeigen();
window.__klappbuch={ SP, gehe(n){ pos=n; bauLinks(L_,SP[n]); bauRechts(R_,SP[n]); R_.classList.add('auf'); navZeigen(); }, offen };
})();
