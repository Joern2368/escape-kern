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
      const f = new T.Color().setRGB(r / n / 255, gr / n / 255, bl / n / 255); const hsl = {}; f.getHSL(hsl); f.setHSL(hsl.h, Math.min(1, hsl.s * 1.35 + .05), Math.min(.8, Math.max(.3, hsl.l * 1.08)));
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
      if(!t){ if(z.himmelTipp && !BILDTIPP) z.himmelTipp(bildPunkt(e)); return; } let o = t.object; while(!o.userData.id) o = o.parent;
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
  frieren: [{ z: -.3, x: -.5, ex: -1.75 }, { z: -.3, x: -.42, ex: -1.85 }],
  zaubern: [{ z: .2, x: .04, ex: -.25 }, { z: .35, x: -2.25, ex: .1 }],
  tanzen: [{ z: 1.35, x: -.1, ez: .65 }, { z: 2.7, x: .1, ez: .7 }],
  fliegen: [{ z: 1.4, x: .1, ex: -.1 }, { z: 1.4, x: .1, ex: -.1 }],
  helfen: [{ z: .2, x: .04, ex: -.25 }, { z: .3, x: -1.15, ex: -.35 }] };
/* Zusätze je Figurenart (Kostüme, Flügel, Hüte); werden in quellen/buehnen/00-figuren.js eingetragen */
const FIG_ZUSATZ = {};
const FIG_GESICHT = { zaubern: 'froh', tanzen: 'lachen', fliegen: 'lachen', helfen: 'froh', stehen: 'froh', winken: 'lachen', froh: 'lachen', aengstlich: 'angst', traurig: 'traurig', fahren: 'lachen', frieren: 'angst' };
function figurForm(H, art, t){ const T = H.T, g = new T.Group(), { ohne, kugel, auge } = tierHilfen(H), A = Object.assign({}, FIG_ART[art] || FIG_ART.junge);
  if(A.t) t = Object.assign({}, A.t, t);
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
  const schuhH = br * 1.1, lb = (huefte - schuhH) / 2, bx = rb * .42, fuesse = [], beine = [];
  [-1, 1].forEach(s => { const o = glied(br, br * .92, lb, hose); o.position.set(s * bx, huefte, 0); koerper.add(o); beine.push(o);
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
    kopf.add(kugel(R * .14, ohne(H.farbe('#f29a98', .8)), s * R * .55, -R * .25, R * .75, 1, .62, .4)); });
  kopf.add(kugel(R * .1, haut, 0, -R * .1, R * .96, 1, .85, 1));
  const mundMat = ohne(H.farbe('#9a2a2a', .6));
  /* Brauen und Mund als eigene Gruppe, damit eine Lasche das Gesicht wechseln kann (gefuehl, einschlafen) */
  const gesichtTeile = gs => { const gg = new T.Group();
    [-1, 1].forEach(s => { const braue = ohne(H.netz(new T.BoxGeometry(R * .26, R * .05, R * .06), H.farbe(A.haar, .6), s * R * .37, R * (gs === 'staunen' ? .38 : .3), R * .88));
      braue.rotation.z = gs === 'angst' || gs === 'traurig' ? -s * .38 : s * .12; gg.add(braue);
      if(gs === 'schlafen'){ gg.add(kugel(R * .235, haut, s * R * .36, R * .02, R * .8));
        const lid = ohne(H.netz(new T.TorusGeometry(R * .13, R * .028, 6, 14, Math.PI), H.farbe('#3a2418', .6), s * R * .36, R * .0, R * 1.03)); lid.rotation.z = Math.PI; gg.add(lid); } });
    if(gs === 'angst' || gs === 'staunen') gg.add(kugel(R * .09, mundMat, 0, -R * .4, R * .89, 1, 1.25, .5));
    else { const lachen = gs === 'lachen', bog = ohne(H.netz(new T.TorusGeometry(R * (lachen ? .22 : gs === 'schlafen' ? .1 : .18), R * .035, 6, 18, Math.PI), mundMat, 0, -R * (gs === 'traurig' ? .48 : .36), R * .9));
      if(gs !== 'traurig') bog.rotation.z = Math.PI; bog.rotation.x = -.25; gg.add(bog);
      if(lachen){ const zahn = ohne(H.netz(new T.CircleGeometry(R * .2, 16, Math.PI, Math.PI), H.farbe('#ffffff', .5), 0, -R * .36, R * .905)); zahn.rotation.x = -.25; gg.add(zahn); } }
    return gg; };
  const gesichtG = gesichtTeile(gesicht); kopf.add(gesichtG); g.userData.gesichtG = gesichtG; g.userData.gesichtTeile = gesichtTeile; g.userData.figKopf = kopf;
  if(gesicht !== 'lachen'){ const frohG = gesichtTeile('lachen'); frohG.visible = false; kopf.add(frohG); g.userData.frohG = frohG; } g.userData.figH = h;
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
  const haltungArme = FIG_HALTUNG[haltung], haende = [], arme = []; g.userData.arme = arme;
  [-1, 1].forEach((s, i) => { const hw = haltungArme[i], schulter = new T.Group(); schulter.position.set(s * rb * .97, halsY - rL * .12, 0); koerper.add(schulter);
    const o = glied(ar, ar * .92, la, jacke); schulter.add(o); o.rotation.z = s * hw.z; o.rotation.x = hw.x || 0;
    const u = glied(ar * .92, ar * .85, la, t.kurzarm && !winter ? haut : jacke); u.position.y = -la; o.add(u); u.rotation.x = hw.ex || 0; u.rotation.z = s * (hw.ez || 0);
    if(t.kurzarm && !winter) o.add(kugel(ar * 1.1, jacke, 0, -la * .25, 0, 1, 1.4, 1));
    const hand = kugel(ar * 1.15, winter ? H.farbe(t.schal || '#e8e8e8', .9) : haut, 0, -la - ar * .9, 0); u.add(hand); haende.push(hand);
    arme.push({ o, u, s, z0: o.rotation.z, x0: o.rotation.x, ex0: u.rotation.x, ez0: u.rotation.z }); });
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
  if(haltung === 'fliegen' && !sitzt){ koerper.position.y += h * .22; beine.forEach(b => { b.rotation.x = .35; }); }
  if(FIG_ZUSATZ[art]) FIG_ZUSATZ[art](H, { g, koerper, kopf, R, h, kind, halsY, kopfY, huefte, rb, rL, la, br, lb, A, t, haende, beine, fuesse, winter, sitzt, haltung, gesicht, jacke, haar, haut, kugel, ohne, auge });
  g.traverse(k => { if(k.isMesh && k.material && k.material.visible !== false){ k.castShadow = true; k.receiveShadow = true; } });
  return g; }

/* Kurze Bewegung nur als Antwort auf Antippen (keine Eigenbewegung) */
function huepfen(o){ const y0 = o.position.y, s0 = o.scale.x, t0 = performance.now();
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / 480); o.position.y = y0 + Math.sin(f * Math.PI) * .5; o.scale.setScalar(s0 * (.25 + .75 * Math.min(1, f * 1.7))); dreiZeichnen();
    if(f < 1) requestAnimationFrame(schritt); else { o.position.y = y0; o.scale.setScalar(s0); dreiZeichnen(); } }; schritt(); }
function wackeln(o){ if(o.userData.wackelt) return; o.userData.wackelt = true; const r0 = o.rotation.z, y0 = o.position.y, t0 = performance.now();
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / 420); o.rotation.z = r0 + Math.sin(f * Math.PI * 4) * .07 * (1 - f); o.position.y = y0 + Math.sin(f * Math.PI) * .08; dreiZeichnen();
    if(f < 1) requestAnimationFrame(schritt); else { o.rotation.z = r0; o.position.y = y0; o.userData.wackelt = false; dreiZeichnen(); } }; schritt(); }
/* Antippen spielt die eigene Bewegung eines Teils: Tiere einmal hin und zurück, Dinge schalten um (an/aus, auf/zu) */
function aktionZustand(o){ let t = ''; const r = x => Math.round(x * 100); o.traverse(c => { t += (c.visible ? 1 : 0) + ',' + r(c.position.x) + ',' + r(c.position.y) + ',' + r(c.position.z) + ',' + r(c.scale.x) + ',' + r(c.scale.y) + ',' + r(c.rotation.x) + ',' + r(c.rotation.z) + ';'; const m = c.material; if(m && !Array.isArray(m)) t += r(m.opacity) + ',' + (m.emissiveIntensity !== undefined ? r(m.emissiveIntensity) : '') + ',' + (m.color ? m.color.getHex() : '') + ';'; }); return t; }
function aktionSpielen(o, ding){ const ud = o.userData; if(ud.spielt) return;
  /* Grundzustand einmal ermitteln: Steht das Ding schon auf an/offen, schaltet das erste Antippen aus */
  if(ding && ud.aktWert === undefined){ const vorher = aktionZustand(o); ud.aktion(1); ud.aktWert = aktionZustand(o) === vorher ? 1 : 0; ud.aktion(ud.aktWert); }
  ud.spielt = true; const von = ud.aktWert || 0, nach = ding ? (von > .5 ? 0 : 1) : 1, t0 = performance.now(), dauer = ding ? 700 : 2000;
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / dauer); let v;
    if(ding) v = von + (nach - von) * (.5 - Math.cos(f * Math.PI) / 2); else v = f < .35 ? .5 - Math.cos(f / .35 * Math.PI) / 2 : f < .65 ? 1 : .5 + Math.cos((f - .65) / .35 * Math.PI) / 2;
    ud.aktion(v); ud.aktWert = v; dreiZeichnen(); if(f < 1) requestAnimationFrame(schritt); else { ud.aktion(ding ? nach : 0); ud.aktWert = ding ? nach : 0; ud.spielt = false; dreiZeichnen(); } }; schritt(); }
/* Comic-Wörter beim Antippen (Tierlaute und Geräusche) */
const LAUTE = { hund: 'Wuff!', katze: 'Miau!', pferd: 'Wiiieher!', pony: 'Wiiieher!', kuh: 'Muuuh!', schwein: 'Grunz!', huhn: 'Gack, gack!', schaf: 'Määäh!', ziege: 'Meck, meck!', kaninchen: 'Schnupper!', wellensittich: 'Tschilp!', vogel: 'Piep, piep!', igel: 'Schnüff!', wildschwein: 'Grunz!', eichhoernchen: 'Knabber!', frosch: 'Quak!', maikaefer: 'Brumm!', marienkaefer: 'Summ!', schmetterling: 'Flatter!', biene: 'Summ, summ!', fliege: 'Bsssss!',
  elefant: 'Töröö!', loewe: 'Roaar!', affe: 'Uh, uh, ah!', faultier: 'Gääähn ...', pinguin: 'Watschel!', kamel: 'Mampf!', baer: 'Brumm!', gorilla: 'Bumm, bumm!', krokodil: 'Schnapp!', delfin: 'Ki-ki-ki!', hai: 'Platsch!', hammerhai: 'Platsch!', wal: 'Pfffft!', qualle: 'Blubb!', krebs: 'Klapper!', seepferdchen: 'Blubb!', tintenfisch: 'Blubb!', robbe: 'Klatsch!', moewe: 'Kriäh!', storch: 'Klapper!', papagei: 'Krah!', nilpferd: 'Hmpf!', zebra: 'Schnaub!', giraffe: 'Mampf!', fuchs: 'Schnüff!', reh: 'Huch!', schildkroete: 'Gähn ...', schnecke: 'Huch!',
  fackel: 'Fump!', lagerfeuer: 'Knister!', kaminofen: 'Knister!', schatztruhe: 'Knarr!', schaukel: 'Wusch!', foehn: 'Brrrrr!', polizeiauto: 'Tatütata!', bus: 'Zisch!', kleinbus: 'Zisch!', flasche: 'Plopp!', taschenlampe: 'Klick!', auto: 'Tüt, tüt!', fahrrad: 'Kling, kling!', kinderfahrrad: 'Kling, kling!', traktor: 'Tuck, tuck!', bahnhofsuhr: 'Tick, tack!', schiff: 'Tuuut!', lastwagen: 'Brumm!', kutsche: 'Klapp, klapp!', brunnen: 'Plätscher!', zauberstab: 'Simsalabim!' };
/* Wetter auf Fingertipp: Tippen in den leeren Himmel (nur draußen) zeigt kurz Regen, Sonne, Regenbogen, Schnee oder eine Sternschnuppe */
function wetterTipp(api, cfg, x, y, nr){ const v = api.q('.vorn'); if(!v) return; const ns = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(ns, n); Object.keys(a).forEach(k => e.setAttribute(k, a[k])); return e; };
  const zeit = cfg.zeit || 'tag', folge = zeit === 'nacht' ? ['sternschnuppe'] : cfg.jahreszeit === 'winter' || cfg.wetter === 'schnee' ? ['schnee', 'sonne'] : ['regen', 'sonne', 'regenbogen'];
  const art = folge[nr % folge.length], g = el('g', { class: 'wettertipp' }); g.style.pointerEvents = 'none'; v.insertBefore(g, v.querySelector('.oben')); const teile = [];
  const wort = { regen: 'Plitsch, platsch!', sonne: 'Sonnenschein!', regenbogen: 'Ein Regenbogen!', schnee: 'Schnee!', sternschnuppe: 'Eine Sternschnuppe!' }[art];
  if(art === 'regen'){ g.appendChild(el('ellipse', { cx: x, cy: Math.max(60, y - 40), rx: 120, ry: 45, fill: '#8a96a2', opacity: .85 })); g.appendChild(el('ellipse', { cx: x - 70, cy: Math.max(60, y - 20), rx: 80, ry: 35, fill: '#9aa6b2', opacity: .85 }));
    for(let i = 0; i < 70; i++){ const l = el('line', { stroke: '#5aa0e0', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 }); g.appendChild(l); teile.push({ l, x: x - 170 + Math.random() * 340, y0: Math.max(60, y - 20) + Math.random() * 40, s: 500 + Math.random() * 300, d: Math.random() }); } }
  if(art === 'schnee') for(let i = 0; i < 80; i++){ const c = el('circle', { r: 4 + Math.random() * 5, fill: '#ffffff', stroke: '#c8d8e8', 'stroke-width': 1 }); g.appendChild(c); teile.push({ c, x: Math.random() * 600, y0: -20 - Math.random() * 200, s: 150 + Math.random() * 120, w: Math.random() * 6 }); }
  if(art === 'sonne'){ const s = el('g', {}); for(let i = 0; i < 12; i++){ const a = i * Math.PI / 6; s.appendChild(el('line', { x1: Math.cos(a) * 62, y1: Math.sin(a) * 62, x2: Math.cos(a) * 95, y2: Math.sin(a) * 95, stroke: '#ffb020', 'stroke-width': 10, 'stroke-linecap': 'round' })); }
    s.appendChild(el('circle', { r: 50, fill: '#ffd23a', stroke: '#ffb020', 'stroke-width': 6 })); g.appendChild(s); teile.push({ s }); }
  if(art === 'regenbogen'){ ['#e8433a', '#f39a2a', '#f7d33a', '#5cb85c', '#3a8ee0', '#8a5ad0'].forEach((f, i) => { const r = 240 - i * 14; g.appendChild(el('path', { d: 'M' + (300 - r) + ' 400A' + r + ' ' + r + ' 0 0 1 ' + (300 + r) + ' 400', fill: 'none', stroke: f, 'stroke-width': 15, opacity: .75 })); }); }
  if(art === 'sternschnuppe'){ const s = el('g', {}); s.appendChild(el('line', { x1: 0, y1: 0, x2: 110, y2: -45, stroke: '#fff6c8', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .7 }));
    s.appendChild(el('path', { d: 'M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z', fill: '#fff2a0' })); g.appendChild(s); teile.push({ s }); }
  comicWort(api, x, Math.min(y + 90, 600), wort);
  const t0 = performance.now(), dauer = art === 'sternschnuppe' ? 1600 : 2800;
  const schritt = () => { const t = performance.now() - t0, f = Math.min(1, t / dauer), deck = f < .12 ? f / .12 : f > .8 ? (1 - f) / .2 : 1;
    g.style.opacity = String(deck);
    teile.forEach(p => { if(p.l){ const yy = p.y0 + 40 + ((t / 1000 * p.s + p.d * 400) % 420); p.l.setAttribute('x1', p.x); p.l.setAttribute('y1', yy); p.l.setAttribute('x2', p.x - 4); p.l.setAttribute('y2', yy + 22); }
      if(p.c){ p.c.setAttribute('cx', p.x + Math.sin(t / 400 + p.w) * 14); p.c.setAttribute('cy', p.y0 + t / 1000 * p.s); }
      if(p.s && art === 'sonne') p.s.setAttribute('transform', 'translate(' + x + ' ' + Math.max(110, y) + ') rotate(' + (t / 30) + ') scale(' + (f < .15 ? f / .15 : 1) + ')');
      if(p.s && art === 'sternschnuppe') p.s.setAttribute('transform', 'translate(' + (520 - f * 460) + ' ' + (60 + f * 190) + ')'); });
    if(f < 1) requestAnimationFrame(schritt); else g.remove(); };
  schritt(); }
/* Geräusch-Bilder: beim Antippen steigen kleine Symbole auf (Note, Zzz, Dampf, Herz, Blasen, Funkeln) */
const SYMBOL_VON = {};
[['note', 'vogel wellensittich papagei moewe storch wecker bahnhofsuhr'],
 ['zzz', 'faultier eule etagenbett hundekorb sitzsack lesekissen sofa schnecke'],
 ['dampf', 'kakaobecher topf kuchen torte brot brote brezel broetchenkorb kaminofen lagerfeuer fackel misthaufen foehn bus kleinbus auto lastwagen traktor polizeiauto'],
 ['herz', 'hund katze kaninchen pony pferd schaf ziege kuh schwein teddy puppe robbe delfin pinguin igel reh blumenstrauss sonnenblume blumentopf vase kinderwagen'],
 ['blase', 'fisch karpfen wal hai hammerhai qualle krebs seepferdchen tintenfisch schildkroete muschel seestern koralle frosch brunnen wassertrog giesskanne flasche'],
 ['funkeln', 'zauberstab krone schatztruhe goldklumpen edelsteine muenze geldstueck spiegel vitrine statue fee hexe zauberer engel flaschengeist']
].forEach(([art, teile]) => teile.split(' ').forEach(t => { SYMBOL_VON[t] = art; }));
function geraeuschSymbol(api, x, y, art){ const v = api.q('.vorn'); if(!v || !art) return; const ns = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(ns, n); Object.keys(a).forEach(k => e.setAttribute(k, a[k])); return e; };
  const g = el('g', { class: 'geraeusch' }); g.style.pointerEvents = 'none'; v.insertBefore(g, v.querySelector('.oben'));
  const form = i => { const s = el('g', {});
    if(art === 'note'){ s.appendChild(el('path', { d: i % 2 ? 'M-10 10a8 6 -20 1 0 0.1 0M-2 8V-22L14 -16V2a8 6 -20 1 0 0.1 0V-10L-2 -15' : 'M-6 10a8 6 -20 1 0 0.1 0M2 8V-22Q12 -16 12 -6Q12 -12 2 -14', fill: i % 2 ? '#4a3a8a' : 'none', stroke: '#4a3a8a', 'stroke-width': 4, 'stroke-linejoin': 'round' })); }
    if(art === 'zzz'){ const t = el('text', { 'text-anchor': 'middle', 'font-size': 26 + i * 8, 'font-weight': 800, fill: '#5a7ad0', stroke: '#ffffff', 'stroke-width': 3, 'paint-order': 'stroke' }); t.textContent = 'Z'; s.appendChild(t); }
    if(art === 'dampf') s.appendChild(el('path', { d: 'M0 14Q-9 6 0 0Q9 -6 0 -14Q-8 -20 0 -26', fill: 'none', stroke: '#ffffff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .85 }));
    if(art === 'herz') s.appendChild(el('path', { d: 'M0 12C-16 0 -18 -10 -10 -14C-5 -16 -1 -12 0 -8C1 -12 5 -16 10 -14C18 -10 16 0 0 12Z', fill: '#e8435a', stroke: '#ffffff', 'stroke-width': 3 }));
    if(art === 'blase'){ s.appendChild(el('circle', { r: 8 + i * 3, fill: 'rgba(200,235,255,.35)', stroke: '#7ac0ec', 'stroke-width': 3 })); s.appendChild(el('circle', { cx: -3, cy: -3, r: 2.5, fill: '#ffffff' })); }
    if(art === 'funkeln') s.appendChild(el('path', { d: 'M0 -16Q2 -2 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z', fill: '#ffe066', stroke: '#e8a020', 'stroke-width': 2 }));
    g.appendChild(s); return s; };
  const teile = [0, 1, 2].map(i => ({ s: form(i), dx: (i - 1) * 36, start: i * 260, w: Math.random() * 6 }));
  const t0 = performance.now(), dauer = 1500;
  const schritt = () => { const t = performance.now() - t0; let fertig = true;
    teile.forEach(p => { const f = (t - p.start) / dauer; if(f < 1) fertig = false; if(f < 0){ p.s.style.opacity = '0'; return; } const ff = Math.min(1, f), sk = ff < .2 ? ff / .2 : 1;
      p.s.setAttribute('transform', 'translate(' + (x + p.dx + Math.sin(ff * 6 + p.w) * 10) + ' ' + (y - 10 - ff * 100) + ') scale(' + (sk * 1.5).toFixed(3) + ')'); p.s.style.opacity = String(ff > .6 ? 1 - (ff - .6) / .4 : 1); });
    if(!fertig) requestAnimationFrame(schritt); else g.remove(); };
  schritt(); }
function comicWort(api, x, y, wort){ const v = api.q('.vorn'); if(!v) return; const ns = 'http://www.w3.org/2000/svg', g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'comicwort'); g.style.pointerEvents = 'none';
  const halb = Math.min(260, wort.length * 14 + 20); x = Math.max(halb + 10, Math.min(590 - halb, x)); y = Math.max(140, Math.min(720, y));
  ['#4a2a10', '#ffd23a'].forEach((farbe, i) => { const t = document.createElementNS(ns, 'text'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '50'); t.setAttribute('font-weight', '800'); t.setAttribute('fill', farbe); if(!i){ t.setAttribute('stroke', farbe); t.setAttribute('stroke-width', '10'); t.setAttribute('stroke-linejoin', 'round'); } t.textContent = wort; g.appendChild(t); });
  v.appendChild(g); const t0 = performance.now();
  const schritt = () => { const f = Math.min(1, (performance.now() - t0) / 1500), sk = f < .15 ? .3 + f / .15 * .9 : f < .25 ? 1.2 - (f - .15) / .1 * .2 : 1;
    g.setAttribute('transform', 'translate(' + x + ' ' + (y - f * 60) + ') rotate(-8) scale(' + sk.toFixed(3) + ')'); g.style.opacity = f > .7 ? String(1 - (f - .7) / .3) : '1';
    if(f < 1) requestAnimationFrame(schritt); else g.remove(); }; schritt(); }
/* Gesten der Figuren beim Antippen: Arme, Körper und ein frohes Gesicht, danach zurück in die alte Haltung */
const FIG_GESTE = { polizistin: 'stopp', polizist: 'stopp', kontrolleur: 'stopp', busfahrerin: 'winken', lehrerin: 'winken', verkaeuferin: 'winken', friseurin: 'winken', baecker: 'verbeugen', tierpflegerin: 'winken',
  prinzessin: 'drehen', prinz: 'verbeugen', koenig: 'verbeugen', koenigin: 'verbeugen', raeuber: 'jubeln', fee: 'schweben', engel: 'schweben', meerjungfrau: 'winken', zwergin: 'jubeln', zwerg: 'jubeln', minotaurus: 'jubeln',
  flaschengeist: 'zaubern', teufelchen: 'jubeln', hexe: 'zaubern', zauberer: 'zaubern', steinzeitmensch: 'jubeln', baby: 'jubeln', oma: 'winken', opa: 'verbeugen' };
const FIG_WORT = { polizistin: 'Stopp!', polizist: 'Stopp!', kontrolleur: 'Fahrkarten, bitte!', busfahrerin: 'Einsteigen!', lehrerin: 'Prima!', verkaeuferin: 'Hallo!', friseurin: 'Schnipp, schnapp!', baecker: 'Frisches Brot!', tierpflegerin: 'Futterzeit!',
  prinzessin: 'Hallo!', prinz: 'Willkommen!', koenig: 'Willkommen!', koenigin: 'Willkommen!', raeuber: 'Hoho!', fee: 'Pling!', engel: 'Pling!', meerjungfrau: 'Platsch!', zwergin: 'Hallo!', zwerg: 'Hallo!', minotaurus: 'Muuh?',
  flaschengeist: 'Wusch!', teufelchen: 'Hihi!', hexe: 'Simsalabim!', zauberer: 'Simsalabim!', steinzeitmensch: 'Uga!', baby: 'Dada!', oma: 'Hallo!', opa: 'Hallo!', junge: 'Juhu!', maedchen: 'Juhu!', mann: 'Hallo!', frau: 'Hallo!' };
const GESTE_POSE = { winken: [null, { z: 2.55, x: .1, ez: .55 }], jubeln: [{ z: 2.35, x: -.2, ez: .3 }, { z: 2.35, x: -.2, ez: .3 }], stopp: [null, { z: .35, x: -1.45, ex: -.25 }],
  zaubern: [null, { z: .35, x: -2.25, ex: .1 }], verbeugen: [{ z: .25, x: -.5, ex: -1.2 }, { z: .25, x: .3, ex: -.3 }], drehen: [{ z: 1.35, x: -.1, ez: .65 }, { z: 1.35, x: -.1, ez: .65 }], schweben: [{ z: 1.4, x: .1, ex: -.1 }, { z: 1.4, x: .1, ex: -.1 }] };
function figurIn(o){ let f = null; o.traverse(q => { if(!f && q.userData.arme) f = q; }); return f; }
function figurGeste(e, nr){ const f = figurIn(e.o); if(!f || f.userData.geste) return false; const ud = f.userData, art = e.t.teil;
  const sitzt = e.t.haltung === 'sitzen' || e.t.haltung === 'fahren';
  let geste = FIG_GESTE[art] || ['winken', 'jubeln', 'drehen'][nr % 3]; if(sitzt && (geste === 'jubeln' || geste === 'drehen' || geste === 'schweben' || geste === 'verbeugen')) geste = 'winken';
  const pose = GESTE_POSE[geste], kopf = ud.figKopf, koerper = kopf ? kopf.parent : null, alt = ud.arme.map(a => ({ z: a.o.rotation.z, x: a.o.rotation.x, ex: a.u.rotation.x, ez: a.u.rotation.z }));
  const p0 = f.position.y, r0 = f.rotation.y, k0 = koerper ? koerper.rotation.x : 0, froh = ud.frohG, normal = ud.gesichtG, frohZeigen = froh && normal && normal.visible;
  ud.geste = true; const t0 = performance.now(), dauer = geste === 'drehen' ? 1300 : 1500;
  const schritt = () => { const f1 = Math.min(1, (performance.now() - t0) / dauer), w = f1 < .2 ? .5 - Math.cos(f1 / .2 * Math.PI) / 2 : f1 < .8 ? 1 : .5 + Math.cos((f1 - .8) / .2 * Math.PI) / 2;
    ud.arme.forEach((a, i) => { const p = pose[i], b = alt[i]; if(!p) return; const zz = a.s * p.z + (geste === 'winken' && i === 1 ? Math.sin(f1 * Math.PI * 8) * .3 * w : 0);
      a.o.rotation.z = b.z + (zz - b.z) * w; a.o.rotation.x = b.x + ((p.x || 0) - b.x) * w; a.u.rotation.x = b.ex + ((p.ex || 0) - b.ex) * w; a.u.rotation.z = b.ez + (a.s * (p.ez || 0) - b.ez) * w; });
    if(geste === 'jubeln') f.position.y = p0 + Math.abs(Math.sin(f1 * Math.PI * 3)) * .18 * w;
    if(geste === 'schweben') f.position.y = p0 + Math.sin(f1 * Math.PI) * .35;
    if(geste === 'drehen') f.rotation.y = r0 + (.5 - Math.cos(f1 * Math.PI) / 2) * Math.PI * 2;
    if(geste === 'verbeugen' && koerper) koerper.rotation.x = k0 + .45 * w;
    if(frohZeigen){ froh.visible = w > .3; normal.visible = !froh.visible; }
    dreiZeichnen();
    if(f1 < 1) requestAnimationFrame(schritt); else { ud.arme.forEach((a, i) => { a.o.rotation.z = alt[i].z; a.o.rotation.x = alt[i].x; a.u.rotation.x = alt[i].ex; a.u.rotation.z = alt[i].ez; });
      f.position.y = p0; f.rotation.y = r0; if(koerper) koerper.rotation.x = k0; if(frohZeigen){ froh.visible = false; normal.visible = true; } ud.geste = false; dreiZeichnen(); } };
  schritt(); return true; }
/* ===================== ZUGLASCHEN (Mechaniken) =====================
   CONFIG je Seite: buehne.lasche = tag-nacht | fang | skifahrer | schnee | wind
   Die Lasche links am Bildrand ziehen (nach unten); am Ende gibt es einen Stern. */
const LASCHEN = { 'tag-nacht': 'Tag und Nacht', licht: 'Licht geht an (drinnen, vorher dunkel)', regen: 'Regen wird stärker', sturm: 'Sturm mit Regen zieht auf',
  kommen: 'ziel kommt von der Seite herein', ankommen: 'ziel (Fahrzeug oder Figur) fährt herein und hält an', abfahren: 'ziel (Fahrzeug oder Figur) fährt schnell aus dem Bild', umarmen: 'ziel läuft zu mit (Name) und beide umarmen sich, ein Herz erscheint', gefuehl: 'Gesicht von ziel wechselt zu wird (lachen, froh, traurig, angst, staunen), die Arme machen mit', einschlafen: 'ziel schläft ein (Augen zu, Zzz, Licht gedämpft)', aufwachen: 'ziel wacht auf (Augen auf, Licht heller)', abend: 'Die Sonne geht unter, der Himmel wird rot', morgen: 'Die Sonne geht auf (vom roten Morgenhimmel zum Tag)', spaeter: 'Eine Uhr im Bild dreht sich weiter: es wird später', weggehen: 'ziel geht zur Seite weg', auftauchen: 'ziel taucht auf (wird sichtbar)', unsichtbar: 'ziel wird unsichtbar', zaubern: 'ziel wird mit Glitzer herbeigezaubert',
  fliegen: 'ziel fliegt hoch', springen: 'ziel springt', tanzen: 'ziel dreht sich im Tanz', wachsen: 'ziel wächst', schrumpfen: 'ziel wird klein', fallen: 'ziel fällt von oben herunter', rollen: 'ziel rollt weg', reifen: 'ziel reift (von grün zu bunt)', ort: 'Die eigene Bewegung der Bühne (steht bei der Bühne unter aktion)', aktion: 'Die eigene Bewegung eines Teils (ziel: Name oder teil; steht beim Teil unter aktion)', tuer: 'Eine Tür der Bühne geht auf', fang: 'Fisch an der Angel einholen (See, eine Figur mit haelt: angel)', skifahrer: 'Skifahrer den Hang hinunter (Skipiste)', schnee: 'Schneefall stärker werden lassen', wind: 'Wind stärker werden lassen (See)' };
function laschenIcon(art){ if(art === 'tag-nacht') return `<g class="licon">${sonneIcon}</g>`;
  if(art === 'schnee') return Li('M0 -14V14M-12 -7L12 7M-12 7L12 -7', '#7ab0e0', 4) + Li('M0 -14V14M-12 -7L12 7M-12 7L12 -7', O, 1.5);
  if(art === 'wind') return Li('M-14 -6H8A5 5 0 1 0 3 -11M-14 4H12A5 5 0 1 1 7 9', O, 3);
  if(art === 'fang') return P('M-12 0Q-2 -10 9 0Q-2 10 -12 0ZM9 0L15 -6L15 6Z', '#e8962e', O, 2);
  if(art === 'regen' || art === 'sturm') return P('M-6 -14Q-12 -4 -6 0Q0 -4 -6 -14ZM6 -2Q0 8 6 12Q12 8 6 -2Z', '#5aa0e0', O, 2);
  if(art === 'umarmen') return P('M0 12L-12 0A6.5 6.5 0 0 1 0 -9A6.5 6.5 0 0 1 12 0Z', '#ff5a7a', O, 2);
  if(art === 'abfahren' || art === 'ankommen') return P('M-14 5V-9H5L12 -2V5Z', '#f0c030', O, 2) + `<circle cx="-8" cy="7" r="3.5" fill="${O}"/><circle cx="6" cy="7" r="3.5" fill="${O}"/>`;
  if(art === 'gefuehl') return `<circle r="13" fill="#ffd23a" stroke="${O}" stroke-width="2"/><circle cx="-4.5" cy="-3" r="1.8" fill="${O}"/><circle cx="4.5" cy="-3" r="1.8" fill="${O}"/>` + Li('M-6 4Q0 10 6 4', O, 2);
  if(art === 'einschlafen' || art === 'aufwachen') return P('M3 -13A12 12 0 1 0 13 4A9 9 0 0 1 3 -13Z', '#ffe680', O, 2);
  if(art === 'abend' || art === 'morgen') return P('M-11 5A11 11 0 0 1 11 5Z', '#ff9a40', O, 2) + Li('M-15 5H15M0 -12V-9M-11 -7L-9 -5M11 -7L9 -5', O, 2.5);
  if(art === 'spaeter') return `<circle r="13" fill="#fffaf0" stroke="${O}" stroke-width="2.5"/>` + Li('M0 0V-8M0 0L6 3', O, 2.5);
  if(art === 'kommen' || art === 'weggehen' || art === 'auftauchen' || art === 'unsichtbar') return `<circle cx="-3" cy="-9" r="5" fill="#ffe0b0" stroke="${O}" stroke-width="2"/>` + P('M-10 14V4Q-10 -2 -3 -2Q4 -2 4 4V14Z', '#7ab0e0', O, 2) + (art === 'kommen' || art === 'weggehen' ? Li(art === 'kommen' ? 'M15 -2L8 4L15 10' : 'M8 -2L15 4L8 10', O, 2.5) : '');
  if(art === 'zaubern') return P('M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z', '#ffd23a', O, 2);
  if(art === 'licht') return P('M0 -14A9 9 0 0 1 5 3V8H-5V3A9 9 0 0 1 0 -14ZM-4 11H4', '#ffe680', O, 2);
  return Li('M0 -14V14M-6 8L0 14L6 8', O, 3); }
function buehneVorn(cfg){ if(!cfg.lasche || !LASCHEN[cfg.lasche]) return '';
  const uhr = cfg.lasche === 'spaeter' ? `<g class="uhrzeit" transform="translate(498 205) scale(1.25)"><circle r="46" fill="#fffaf0" stroke="${O}" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 -38V-31" stroke="${O}" stroke-width="${i % 3 ? 2.5 : 5}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}<g class="uz-h" transform="rotate(60)"><path d="M0 4V-22" stroke="${O}" stroke-width="7" stroke-linecap="round"/></g><g class="uz-m"><path d="M0 5V-33" stroke="${O}" stroke-width="4.5" stroke-linecap="round"/></g><circle r="5" fill="${O}"/></g>` : '';
  return `${uhr}${R(24,80,14,330,'#5a4030',O,2,7)}<g class="lasche bedien">${G(31,112,1,laschenGriff(laschenIcon(cfg.lasche),58,100))}</g>`; }
function laschenZiel(z, cfg){ const n = String(cfg.ziel || '').toLowerCase(); const alle = Object.values(z.teile || {});
  return alle.find(e => String(e.t.name || '').toLowerCase() === n) || alle.find(e => String(e.t.teil || '').toLowerCase() === n) || null; }
function mechanikBauen(H, z, cfg){ const T = H.T, art = cfg.lasche; if(!art) return;
  if(art === 'ort' && z.aktion) z.mechanik = v => z.aktion(v);
  if(art === 'aktion'){ const e = laschenZiel(z, cfg) || Object.values(z.teile || {}).find(e2 => e2.o.userData.aktion); if(e && e.o.userData.aktion){ z.laschenObj = e.o; z.mechanik = v => e.o.userData.aktion(v); } }
  if(art === 'tuer' && z.tueren && z.tueren.length){ const t = z.tueren[0], r0 = t.o.rotation.y; z.mechanik = v => { t.o.rotation.y = r0 + (t.auf || -1.6) * v; }; }
  if(art === 'tag-nacht'){ const s0 = z.sonne.intensity, h0 = z.hemi.intensity, b0 = z.belichtung, bg = z.szene.background, nachtBg = new T.Color('#0f1838'), f0 = z.szene.fog.color.clone(), fN = new T.Color('#141c3a'), c0 = z.sonne.color.clone(), cN = new T.Color('#9fb4ff');
    const sp = []; for(let i = 0; i < 400; i++){ const a = H.zufall() * Math.PI * 2, b = .12 + H.zufall() * 1.3; sp.push(Math.cos(a) * Math.cos(b) * 190, Math.sin(b) * 190, Math.sin(a) * Math.cos(b) * 190); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); const sterne = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, fog: false, toneMapped: false, transparent: true, opacity: 0 })); z.szene.add(sterne);
    const mond = H.netz(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: '#fff6d8', transparent: true, opacity: 0, fog: false, toneMapped: false }), -30, 46, -120, false); z.szene.add(mond);
    z.mechanik = v => { z.sonne.intensity = s0 * (1 - .8 * v); z.sonne.color.copy(c0).lerp(cN, v); z.hemi.intensity = h0 * (1 - .5 * v); z.belichtung = b0 * (1 - .42 * v);
      z.szene.background = v > .5 ? nachtBg : bg; z.szene.fog.color.copy(f0).lerp(fN, v); sterne.material.opacity = Math.max(0, v * 1.8 - .7); mond.material.opacity = Math.max(0, v * 1.8 - .6);
      (z.fenster || []).forEach(m => { if(m.userData.e0 === undefined) m.userData.e0 = m.emissiveIntensity; m.emissiveIntensity = Math.max(m.userData.e0, .25 + 1.5 * Math.max(0, v - .3)); });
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
  /* ---- Neue Laschen: umarmen, abend/morgen, gefuehl, einschlafen/aufwachen, spaeter ---- */
  const glattN = (a, b2, x) => { const t2 = Math.min(1, Math.max(0, (x - a) / (b2 - a))); return t2 * t2 * (3 - 2 * t2); };
  const figurVon = o => { let f = null; o.traverse(q => { if(!f && q.userData.arme) f = q; }); return f; };
  const armPose = (f, pose, v) => { if(!f || !pose) return; f.userData.arme.forEach((a, i) => { const p = pose[i];
    a.o.rotation.z = a.z0 + (a.s * p.z - a.z0) * v; a.o.rotation.x = a.x0 + ((p.x || 0) - a.x0) * v; a.u.rotation.x = a.ex0 + ((p.ex || 0) - a.ex0) * v; a.u.rotation.z = a.ez0 + (a.s * (p.ez || 0) - a.ez0) * v; }); };
  const bildchen = (zeichnen, gr) => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; zeichnen(cv.getContext('2d'));
    const sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false }));
    sp.scale.setScalar(gr); sp.renderOrder = 10; sp.userData.outlineParameters = { visible: false }; sp.material.userData.outlineParameters = { visible: false }; z.szene.add(sp); return sp; };
  const lichtFaktor = (f, farbe, v) => { /* dämpft das Licht; Ausgangswerte beim ersten Aufruf merken (Zeichentrick-Licht kommt erst nach dem Bauen) */
    if(z.sonne){ if(z.sonne.userData.i0 === undefined){ z.sonne.userData.i0 = z.sonne.intensity; z.sonne.userData.c0 = z.sonne.color.clone(); } z.sonne.intensity = z.sonne.userData.i0 * (1 - f * v); if(farbe) z.sonne.color.copy(z.sonne.userData.c0).lerp(farbe, v); }
    if(z.hemi){ if(z.hemi.userData.i0 === undefined) z.hemi.userData.i0 = z.hemi.intensity; z.hemi.intensity = z.hemi.userData.i0 * (1 - f * .8 * v); }
    if(z.trickLicht){ const tl = z.trickLicht; if(tl.userData.i0 === undefined){ tl.userData.i0 = tl.intensity; tl.userData.c0 = tl.color.clone(); } tl.intensity = tl.userData.i0 * (1 - f * .8 * v); if(farbe) tl.color.copy(tl.userData.c0).lerp(farbe, v * .5); }
    if(z.belichtung !== undefined){ if(z.belichtung0 === undefined) z.belichtung0 = z.belichtung; z.belichtung = z.belichtung0 * (1 - f * .55 * v); } };
  if(art === 'umarmen'){ const alle = Object.values(z.teile || {}), A = laschenZiel(z, cfg) || alle.find(e => FIG_ART[e.t.teil]); if(!A) return;
    const mn = String(cfg.mit || '').toLowerCase(), andere = alle.filter(e => e !== A && FIG_ART[e.t.teil]);
    const B = andere.find(e => String(e.t.name || '').toLowerCase() === mn || String(e.t.teil).toLowerCase() === mn) || andere.sort((x, y) => x.o.position.distanceTo(A.o.position) - y.o.position.distanceTo(A.o.position))[0]; if(!B) return;
    /* beide treffen sich in der Mitte, auf der vorderen Linie, seitlich zur Kamera (dann sieht man beide Gesichter im Profil) */
    const pa = A.o.position.clone(), pb = B.o.position.clone(), ra = A.o.rotation.y, rbW = B.o.rotation.y, k0 = z.kamera; k0.updateMatrixWorld(true);
    const quer = new T.Vector3().setFromMatrixColumn(k0.matrixWorld, 0); quer.y = 0; quer.normalize(); const vor = new T.Vector3().setFromMatrixColumn(k0.matrixWorld, 2); vor.y = 0; vor.normalize();
    const seiteA = pa.clone().sub(pb).dot(quer) >= 0 ? 1 : -1, mitte = pa.clone().add(pb).multiplyScalar(.5), vorne = Math.max(pa.dot(vor), pb.dot(vor));
    mitte.addScaledVector(vor, vorne - mitte.dot(vor));
    const ziel = mitte.clone().addScaledVector(quer, seiteA * .17), zielB = mitte.clone().addScaledVector(quer, -seiteA * .17);
    const wa = Math.atan2(-seiteA * quer.x, -seiteA * quer.z), wb = wa + Math.PI, fa = figurVon(A.o), fb = figurVon(B.o);
    const dreh = (von, nach, x) => { let dd = nach - von; while(dd > Math.PI) dd -= Math.PI * 2; while(dd < -Math.PI) dd += Math.PI * 2; return von + dd * x; };
    const pose = [{ z: .55, x: -1.3, ex: -.35, ez: -.9 }, { z: .55, x: -1.3, ex: -.35, ez: -.9 }];
    const hoch = Math.max(fa ? fa.userData.figH : 1.4, fb ? fb.userData.figH : 1.4);
    const herz = bildchen(c => { c.fillStyle = '#ff5a7a'; c.strokeStyle = '#5a1a2a'; c.lineWidth = 7; c.beginPath(); c.moveTo(64, 112); c.bezierCurveTo(10, 72, 8, 30, 38, 22); c.bezierCurveTo(54, 18, 62, 30, 64, 40); c.bezierCurveTo(66, 30, 74, 18, 90, 22); c.bezierCurveTo(120, 30, 118, 72, 64, 112); c.closePath(); c.fill(); c.stroke(); }, .5);
    z.mechanik = v => { const g1 = glattN(0, .7, v), g2 = glattN(.55, .9, v), g3 = glattN(.85, 1, v);
      A.o.position.lerpVectors(pa, ziel, g1); A.o.position.y = pa.y + Math.abs(Math.sin(g1 * Math.PI * 6)) * .05 * (1 - g2);
      B.o.position.lerpVectors(pb, zielB, glattN(.2, .7, v)); A.o.rotation.y = dreh(ra, wa, glattN(0, .25, v)); B.o.rotation.y = dreh(rbW, wb, glattN(.2, .6, v)); armPose(fa, pose, g2); armPose(fb, pose, g2);
      herz.position.copy(A.o.position).lerp(B.o.position, .5); herz.position.y = pa.y + hoch * 1.12 + g3 * .15; herz.material.opacity = g3; herz.scale.setScalar(.05 + .45 * g3); };
    return; }
  if(art === 'abend' || art === 'morgen'){ const bg = z.szene.background, rot = new T.Color('#f29a5a'), f0 = z.szene.fog ? z.szene.fog.color.clone() : null, sonneA = new T.Color('#ff8a40'), warm = new T.Color('#ffb070');
    z.mechanik = v0 => { const v = art === 'morgen' ? 1 - v0 : v0; lichtFaktor(.5, sonneA, v);
      if(bg && bg.isColor) z.szene.background = bg.clone().lerp(rot, v); else z.szene.background = v > .35 ? rot.clone().lerp(new T.Color('#b0607a'), v - .35) : bg;
      if(f0) z.szene.fog.color.copy(f0).lerp(warm, v);
      (z.himmelM || []).forEach(m => { if(!m.color) return; if(!m.userData.hc0) m.userData.hc0 = m.color.clone(); m.color.copy(m.userData.hc0).lerp(rot, v * .85); }); };
    return; }
  if(art === 'gefuehl' || art === 'einschlafen' || art === 'aufwachen'){ const alle = Object.values(z.teile || {}), e = laschenZiel(z, cfg) || alle.find(x => FIG_ART[x.t.teil]), f = e && figurVon(e.o); if(!f) return;
    const schlaf = art !== 'gefuehl', wird = cfg.wird || 'lachen', neu = f.userData.gesichtTeile(schlaf ? 'schlafen' : wird), alt = f.userData.gesichtG, kopf = f.userData.figKopf, kr = kopf.rotation.clone();
    neu.visible = false; kopf.add(neu);
    const posen = { lachen: 'froh', froh: 'winken', traurig: 'traurig', angst: 'aengstlich', staunen: 'froh' }, pose = schlaf ? null : FIG_HALTUNG[posen[wird]];
    const zzz = schlaf ? bildchen(c => { c.font = 'bold 54px sans-serif'; c.lineWidth = 8; c.strokeStyle = '#2a2a5a'; c.fillStyle = '#ffffff'; [['Z', 18, 110], ['z', 62, 74], ['z', 92, 44]].forEach(q => { c.strokeText(q[0], q[1], q[2]); c.fillText(q[0], q[1], q[2]); }); }, .55) : null;
    z.mechanik = v0 => { const v = art === 'aufwachen' ? 1 - v0 : v0, an = v > .5; neu.visible = an; alt.visible = !an;
      kopf.rotation.x = kr.x + Math.sin(v0 * Math.PI) * .12 + (schlaf ? .2 * glattN(.3, 1, v) : 0); kopf.rotation.z = kr.z + (schlaf ? .3 * glattN(.3, 1, v) : 0);
      if(pose) armPose(f, pose, glattN(.4, 1, v));
      if(schlaf){ lichtFaktor(.45, null, v); const w = new T.Vector3(); kopf.getWorldPosition(w); zzz.position.set(w.x + .25, w.y + .3 + v * .15, w.z); zzz.material.opacity = glattN(.6, 1, v); } };
    return; }
  if(art === 'spaeter'){ const uhr = () => z.halter && z.halter.parentNode ? z.halter.parentNode.querySelector('.uhrzeit') : null;
    z.mechanik = v => { const u = uhr(); if(!u) return; u.querySelector('.uz-m').setAttribute('transform', 'rotate(' + Math.round(v * 720) + ')'); u.querySelector('.uz-h').setAttribute('transform', 'rotate(' + Math.round(60 + v * 60) + ')'); };
    return; }
  /* Bewegungen eines Teils (cfg.ziel = Name oder Teil): kommen, weggehen, auftauchen, unsichtbar, zaubern, fliegen, springen, tanzen, wachsen, schrumpfen, fallen, rollen, reifen */
  const zielArten = ['abfahren', 'ankommen', 'kommen', 'weggehen', 'auftauchen', 'unsichtbar', 'zaubern', 'fliegen', 'springen', 'tanzen', 'wachsen', 'schrumpfen', 'fallen', 'rollen', 'reifen'];
  if(zielArten.indexOf(art) >= 0){ const alle = Object.values(z.teile || {}), e = laschenZiel(z, cfg) || alle[alle.length - 1]; if(!e) return;
    const o = e.o, p0 = o.position.clone(), s0 = o.scale.clone(), r0 = o.rotation.clone(), k = z.kamera; k.updateMatrixWorld(true);
    const rechts = new T.Vector3().setFromMatrixColumn(k.matrixWorld, 0); rechts.y = 0; rechts.normalize(); const seite = p0.x >= 0 ? 1 : -1;
    const b0 = new T.Box3().setFromObject(o), groesse = b0.isEmpty() ? 1 : Math.max(.3, b0.max.y - b0.min.y), weit = b0.isEmpty() ? 4.5 : Math.max(4.5, Math.max(b0.max.x - b0.min.x, b0.max.z - b0.min.z) + 3.5);
    /* eigene Stoffe je Netz (Zeichentrick teilt Stoffe), Ausgangswerte merken */
    const eigen = f => o.traverse(q => { if(!q.isMesh || !q.material || Array.isArray(q.material) || q.material.visible === false) return;
      if(q.material.userData.kbEigen !== q.uuid){ const m = q.material.clone(), ol = q.material.userData.outlineParameters, u = q.userData;
        /* Ausgangswerte am Netz merken: der Zeichentrick tauscht die Stoffe später aus und übernähme sonst eine schon ausgeblendete Deckkraft */
        if(u.kbOp0 === undefined){ u.kbOp0 = m.opacity; u.kbTr0 = m.transparent; u.kbOl0 = !(ol && ol.visible === false); u.kbC0 = m.color ? m.color.toArray() : null; }
        m.userData.kbEigen = q.uuid; m.userData.op0 = u.kbOp0; m.userData.tr0 = u.kbTr0; m.userData.ol0 = u.kbOl0; m.userData.c0 = u.kbC0; q.material = m; if(u.cs0 === undefined) u.cs0 = q.castShadow; }
      f(q.material, q); });
    const blenden = a => { o.visible = a > .02; eigen((m, q) => { m.transparent = a < .999 || m.userData.tr0; m.opacity = m.userData.op0 * a; m.depthWrite = a > .5;
      m.userData.outlineParameters = { visible: m.userData.ol0 && a > .9 }; q.castShadow = q.userData.cs0 && a > .5; }); };
    const glatt = (a, b2, x) => { const t2 = Math.min(1, Math.max(0, (x - a) / (b2 - a))); return t2 * t2 * (3 - 2 * t2); };
    let funken = null;
    if(art === 'zaubern'){ const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'); cx.fillStyle = '#ffe680'; cx.beginPath();
      for(let i = 0; i < 10; i++){ const w = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? 9 : 30; cx.lineTo(32 + Math.cos(w) * rr, 32 + Math.sin(w) * rr); } cx.closePath(); cx.fill();
      const n = 70, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(new Array(n * 3).fill(0), 3));
      funken = new T.Points(geo, new T.PointsMaterial({ color: '#ffffff', size: .22, map: new T.CanvasTexture(cv), transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
      funken.userData.outlineParameters = { visible: false }; funken.material.userData.outlineParameters = { visible: false }; z.szene.add(funken); funken.userData.n = n; }
    z.mechanik = v => { o.position.copy(p0); o.scale.copy(s0); o.rotation.copy(r0);
      if(art === 'abfahren') o.position.addScaledVector(rechts, seite * v * v * Math.max(10, weit + 2));
      if(art === 'ankommen') o.position.addScaledVector(rechts, seite * (1 - v) * (1 - v) * Math.max(10, weit + 2));
      if(art === 'kommen') o.position.addScaledVector(rechts, seite * (1 - v) * weit).y += Math.abs(Math.sin(v * Math.PI * 7)) * .06 * (1 - v);
      if(art === 'weggehen') o.position.addScaledVector(rechts, seite * v * weit).y += Math.abs(Math.sin(v * Math.PI * 7)) * .06 * v;
      if(art === 'auftauchen'){ blenden(glatt(0, .85, v)); o.scale.copy(s0).multiplyScalar(.7 + .3 * glatt(0, 1, v)); }
      if(art === 'unsichtbar') blenden(1 - glatt(.1, 1, v) * .94);
      if(art === 'fliegen'){ o.position.y += glatt(0, 1, v) * 2.2; o.position.addScaledVector(rechts, Math.sin(v * Math.PI * 2) * .4); o.rotation.z = r0.z + Math.sin(v * Math.PI * 3) * .12; }
      if(art === 'springen') o.position.y += Math.abs(Math.sin(v * Math.PI * 3)) * groesse * .45;
      if(art === 'tanzen'){ o.rotation.y = r0.y + v * Math.PI * 4; o.position.y += Math.abs(Math.sin(v * Math.PI * 6)) * .12; }
      if(art === 'wachsen') o.scale.copy(s0).multiplyScalar(.2 + .8 * v);
      if(art === 'schrumpfen') o.scale.copy(s0).multiplyScalar(1 - .78 * v);
      if(art === 'fallen'){ o.position.y += (1 - v) * (1 - v) * 3.4; o.rotation.z = r0.z + (1 - v) * 4; }
      if(art === 'rollen'){ o.position.addScaledVector(rechts, -seite * v * 2.6); o.rotation.z = r0.z + seite * v * 7; }
      if(art === 'reifen'){ const hsl = {}, c = new T.Color(); eigen(m => { if(!m.userData.c0 || !m.color) return; c.fromArray(m.userData.c0); c.getHSL(hsl); if(hsl.s < .3) return;
        const gr = new T.Color().setHSL(.27, Math.min(.7, hsl.s), Math.min(.5, Math.max(.25, hsl.l))); m.color.copy(gr).lerp(c, glatt(0, 1, v)); }); }
      if(art === 'zaubern'){ const a = glatt(.35, .8, v); o.visible = a > .01; o.scale.copy(s0).multiplyScalar(Math.max(.001, a)); if(a > .01 && a < .999) o.rotation.y = r0.y + (1 - a) * 3;
        const mitte = new T.Vector3(p0.x, p0.y + groesse * .5, p0.z), pa = funken.geometry.attributes.position, n = funken.userData.n;
        for(let i = 0; i < n; i++){ const f = i / n, w = f * Math.PI * 12 + v * 9, rr = (.25 + .55 * Math.sin(f * Math.PI)) * Math.max(.6, groesse * .6) * (1.4 - v * .6);
          pa.setXYZ(i, mitte.x + Math.cos(w) * rr, p0.y + f * groesse * 1.2 + v * .3, mitte.z + Math.sin(w) * rr); }
        pa.needsUpdate = true; funken.material.opacity = Math.sin(Math.min(1, v * 1.15) * Math.PI) * .95; funken.visible = funken.material.opacity > .01; } }; }
  /* Licht geht an (vorher dunkel) */
  if(art === 'licht'){ const s0 = z.sonne.intensity, h0 = z.hemi.intensity, b0 = z.belichtung === undefined ? 1 : z.belichtung;
    z.mechanik = v => { const a = .1 + .9 * v; z.sonne.intensity = s0 * a; z.hemi.intensity = h0 * a; z.belichtung = b0 * (.3 + .7 * v);
      (z.fenster || []).forEach(m => m.emissiveIntensity = .1 + 1.4 * v); if(z.trickLicht){ if(z.tl0 === undefined) z.tl0 = z.trickLicht.intensity; z.trickLicht.intensity = z.tl0 * (.12 + .88 * v); } }; }
  /* Regen oder Sturm (Sturm: schräger Regen, dunkler, Wind falls die Bühne ihn kann) */
  if(art === 'regen' || art === 'sturm'){ const sturm = art === 'sturm', n = 1600, pos = [], schr = sturm ? .22 : .03;
    for(let i = 0; i < n; i++){ const x = -11 + H.zufall() * 22, y = H.zufall() * 9, zz = -9 + H.zufall() * 20; pos.push(x, y, zz, x - schr, y - .38, zz); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    const linien = new T.LineSegments(geo, new T.LineBasicMaterial({ color: '#c4d8f0', transparent: true, opacity: 0, depthWrite: false }));
    linien.material.userData.outlineParameters = { visible: false }; z.szene.add(linien);
    const s0 = z.sonne.intensity, b0 = z.belichtung === undefined ? 1 : z.belichtung, nah = z.szene.fog ? z.szene.fog.near : 0, fern = z.szene.fog ? z.szene.fog.far : 0, w0 = cfg.wetter === 'wind' ? .6 : 0;
    z.mechanik = v => { linien.material.opacity = .75 * v; linien.visible = v > .01; linien.position.y = -v * 1.5;
      z.sonne.intensity = s0 * (1 - (sturm ? .6 : .4) * v); z.belichtung = b0 * (1 - (sturm ? .3 : .18) * v);
      if(z.szene.fog){ z.szene.fog.near = nah * (1 - .5 * v); z.szene.fog.far = fern * (1 - .4 * v); }
      if(sturm && z.wind) z.wind(w0 + (1 - w0) * v); }; }
  /* Lasche passt nicht zur Bühne (z. B. tuer ohne Tür): Tag und Nacht statt einer toten Lasche */
  if(!z.mechanik && art !== 'tag-nacht'){ mechanikBauen(H, z, Object.assign({}, cfg, { lasche: 'tag-nacht' })); return; }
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
      /* Sitzplätze (Beschreibung enthält sitzen): Figuren sitzen dort immer */
      if(d.art === 'figur' && /sitzen/.test(String((B.plaetze || {})[pl] || '')) && t.haltung !== 'sitzen') t = Object.assign({}, t, { haltung: 'sitzen' });
      if(t.haelt === 'angel' && z.wasserY !== undefined && !t.anLand) t = Object.assign({}, t, { _wasser: z.wasserY - p.y });
      const o = d.art === 'figur' ? (t.echt && d.datei ? figurTeil(H, d, t) : figurForm(H, d.key, t)) : d.bauen(H, cfg); if(!o) return;
      /* mehrere Teile auf einem Platz: nebeneinander stellen */
      const n = belegt[pl] || 0; belegt[pl] = n + 1; const zurMitte = p.x > 0 ? -1 : 1; const ab = n ? zurMitte * (n % 2 ? .6 : -.6) * Math.ceil(n / 2) : 0;
      const nx = p.x + Math.cos(p.dreh) * ab, nz = p.z - Math.sin(p.dreh) * ab, hf = z.hoehe || (() => 0);
      o.position.set(nx, p.y + hf(nx, nz) - hf(p.x, p.z), nz); o.rotation.y = p.dreh + (t.drehen || 0);
      if(d.art !== 'figur' && t.groesse) o.scale.multiplyScalar(t.groesse);
      const id = 't' + i; o.userData.id = id; z.ziele.push(o); z.szene.add(o);
      z.teile[id] = { o, t, sichtbar: !t.versteckt }; if(t.versteckt) o.visible = false;
      if(t.haltung === 'fahren' && t.ski){ const spur = tierHilfen(H).ohne(H.farbe('#c4d2e2', .9)); for(let q = 1; q < 22; q++){ const sz2 = nz - q * .22, sx2 = nx + Math.sin(q * .35) * .25 * q / 10;
        [-1, 1].forEach(sg => { const st = H.netz(new T.BoxGeometry(.06, .012, .24), spur, sx2 + sg * .08, hf(sx2, sz2) + .012, sz2, false); z.szene.add(st); }); } } });
    /* auf: Teil steht oben auf einem anderen (Name oder Teil), hoch: Meter über dem Boden */
    Object.values(z.teile).forEach(e => { if(e.t.auf){ const n = String(e.t.auf).toLowerCase(), ziel = Object.values(z.teile).find(v => v !== e && (String(v.t.name || '').toLowerCase() === n || String(v.t.teil).toLowerCase() === n));
        if(ziel){ z.szene.updateMatrixWorld(true); const b = new T.Box3().setFromObject(ziel.o); e.o.position.set((b.min.x + b.max.x) / 2, b.max.y - .04, (b.min.z + b.max.z) / 2); } }
      if(e.t.hoch) e.o.position.y += Number(e.t.hoch) || 0; });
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
    /* Reiter fest mit dem Teil darunter verbinden, damit sie mitfliegen (erst nach der Kamera, die Weltlagen braucht) */
    z.szene.updateMatrixWorld(true); Object.values(z.teile).forEach(e => { if(!e.t.auf) return; const n = String(e.t.auf).toLowerCase(), ziel = Object.values(z.teile).find(v => v !== e && (String(v.t.name || '').toLowerCase() === n || String(v.t.teil).toLowerCase() === n)); if(ziel) ziel.o.attach(e.o); });
    mechanikBauen(H, z, cfg); if(!z.mechanik && cfg.lasche && cfg.lasche !== 'tag-nacht') mechanikBauen(H, z, Object.assign({}, cfg, { lasche: 'tag-nacht' }));
    if(cfg.umgekehrt && z.mechanik){ const vorwaerts = z.mechanik; z.mechanik = v => vorwaerts(1 - v); }
    /* Figuren schauen einander an (halb zur Kamera, damit das Gesicht sichtbar bleibt) */
    Object.values(z.teile).forEach(e => { if(!e.t.schaut) return; const ziel = Object.values(z.teile).find(v => v.t.name === e.t.schaut); if(!ziel) return;
      const w = Math.atan2(ziel.o.position.x - e.o.position.x, ziel.o.position.z - e.o.position.z); e.o.rotation.y = w * .35; });
    return z; },
  init(api, z){
    let wetterNr = 0, wetterBis = 0; z.himmelTipp = p => { if(z.innen || p.y > 420 || performance.now() < wetterBis) return; wetterBis = performance.now() + 1200; wetterTipp(api, cfg, p.x, p.y, wetterNr++); };
    const griff = api.q('.lasche'); if(z.mechanik) z.mechanik(!griff && ['kommen', 'ankommen', 'auftauchen', 'zaubern'].indexOf(cfg.lasche) >= 0 ? 1 : 0); /* Fragenseite ohne Lasche: alle Figuren im Bild */ z.fenster = []; z.szene.traverse(o => { if(o.isMesh && o.material && o.material.name === 'fenster' && z.fenster.indexOf(o.material) < 0) z.fenster.push(o.material); }); z.himmelM = []; z.szene.traverse(o => { if(o.isMesh && o.material && o.material.name === 'himmel' && z.himmelM.indexOf(o.material) < 0) z.himmelM.push(o.material); });
    if(griff && z.mechanik) lasche(griff, { achse: 'y', von: 0, bis: 250, aendern(v){ z.mechanik(v); if(cfg.lasche === 'tag-nacht'){ const i = api.q('.licon'); if(i) i.innerHTML = v > .5 ? mondIcon : sonneIcon; } dreiZeichnen(); },
      fertig(v){ if(v > .9){ api.fund('lasche'); if(cfg.lasche === 'fang') api.blase(300, 770, 'Ein Karpfen! Gut gezogen!', 2400); } } });
    /* nur zum Prüfen: ?lasche=0.6 zeigt die Lasche halb gezogen */
    { const tl = String(location.search || '').split('lasche=')[1]; if(tl && z.mechanik) z.mechanik(parseFloat(tl) || 0); }
    z.tippen = id => { const e = z.teile[id]; if(!e) return;
      /* Was hier versteckt war, kommt hervor */
      const platz = e.t.platz; let neu = null;
      Object.keys(z.teile).forEach(k => { const v = z.teile[k]; if(!v.sichtbar && v.t.versteckt === platz){ v.sichtbar = true; v.o.visible = true; neu = k; } });
      const zeigen = neu ? z.teile[neu] : e, k = neu || id;
      const lz = cfg.ziel ? laschenZiel(z, cfg) : null, gesperrt = e.o === z.laschenObj || (lz && lz === e);
      e.tipps = (e.tipps || 0) + 1;
      if(neu) huepfen(zeigen.o); else if(FIG_ART[e.t.teil] && !gesperrt && figurGeste(e, e.tipps - 1)); else if(e.o.userData.aktion && !gesperrt) aktionSpielen(e.o, (TEILE[e.t.teil] || {}).art === 'ding'); else wackeln(e.o);
      const laut = LAUTE[zeigen.t.teil] || FIG_WORT[zeigen.t.teil]; if(laut){ const b = new DR.T.Box3().setFromObject(zeigen.o), q = dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2)); setTimeout(() => comicWort(api, q.x, q.y + 20, laut), neu ? 380 : 120); }
      { const sa = zeigen.t.haltung === 'schlafen' ? 'zzz' : SYMBOL_VON[zeigen.t.teil]; if(sa){ const b = new DR.T.Box3().setFromObject(zeigen.o), q = dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, b.max.y, (b.min.z + b.max.z) / 2)); setTimeout(() => geraeuschSymbol(api, q.x, q.y, sa), neu ? 380 : 100); } }
      TON.klappe(); if(zeigen.t.sagt){ const kopfVon = e2 => { const fa = FIG_ART[e2.t.teil], o = e2.o; if(fa){ const sitzt = e2.t.haltung === 'sitzen' ? .72 : 1; return dreiPunkt(z, o.getWorldPosition(new DR.T.Vector3()).add(new DR.T.Vector3(0, fa.h * o.scale.y * sitzt * .9, 0))); }
        const b = new DR.T.Box3().setFromObject(o); return dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, b.max.y - (b.max.y - b.min.y) * .08, (b.min.z + b.max.z) / 2)); };
      const p = kopfVon(zeigen), andere = Object.values(z.teile).filter(e2 => e2 !== zeigen && e2.o.visible && FIG_ART[e2.t.teil]).map(e2 => { const q = kopfVon(e2); return { x: q.x, y: q.y, r: 60, w: 10 }; }).concat([{ x: 520, y: 40, r: 70, w: 10 }]);
      setTimeout(() => api.blase(p.x, p.y, zeigen.t.sagt, 2800, andere), neu ? 380 : 0); }
      /* passenden Satz im Text markieren: Name, Wort aus dem CONFIG, Teil-Name und erstes Hauptwort der Beschreibung */
      if(typeof satzZeigen === 'function'){ const tz = zeigen.t, d = TEILE[tz.teil] || {}, haupt = (String(d.text || '').match(/[A-ZÄÖÜ][a-zäöüß]+/) || [])[0], teilWort = String(tz.teil || '').split('ae').join('ä').split('oe').join('ö').split('ue').join('ü');
        const dazu = { mann: ['Vater', 'Papa'], frau: ['Mutter', 'Mama'], oma: ['Großmutter'], opa: ['Großvater'], maedchen: ['Mädchen'], junge: ['Junge'] }[tz.teil] || [];
        satzZeigen([tz.name, tz.wort, teilWort, haupt].concat(dazu), (e.tipps || 1) - 1); }
      if(zeigen.t.sagt) api.fund(k); if(neu && e.t.sagt && !e.gefunden){ e.gefunden = true; api.fund(id); }
      if(z.glitzern) setTimeout(z.glitzern, 60);
      dreiZeichnen(); };
    /* Glitzern: zeigt, wo es noch einen Stern gibt (Dinge mit Sprechblase, Verstecke, Lasche) */
    z.glitzern = null;
    if(api.gefunden && typeof CONFIG !== 'undefined' && CONFIG.glitzern){ const stern = (x, y, k) => `<g class="glitzer f-${k}" transform="translate(${Math.round(x)} ${Math.round(y)})"><path d="M0 -22L5 -5L22 0L5 5L0 22L-5 5L-22 0L-5 -5Z" fill="#ffc21a" stroke="#5a3a10" stroke-width="2.5" stroke-linejoin="round"/></g>`;
      z.glitzern = () => { const v = api.q('.vorn'); if(!v || !z.halter || !z.halter.isConnected || AKTIV !== z) return; v.querySelectorAll('.glitzer').forEach(g => g.remove()); let h = '';
        Object.keys(z.teile).forEach(k => { const e = z.teile[k]; if(!e.o.visible) return;
          const versteckt = Object.values(z.teile).some(v2 => !v2.sichtbar && v2.t.versteckt === e.t.platz);
          if(!versteckt && !(e.t.sagt && !api.gefunden(k))) return;
          const b = new DR.T.Box3().setFromObject(e.o); if(b.isEmpty()) return; const fa = FIG_ART[e.t.teil];
          const oben = fa ? e.o.getWorldPosition(new DR.T.Vector3()).y + fa.h * e.o.scale.y * (e.t.haltung === 'sitzen' ? .72 : 1) : b.max.y;
          const p = dreiPunkt(z, new DR.T.Vector3((b.min.x + b.max.x) / 2, oben, (b.min.z + b.max.z) / 2));
          if(p.x < 10 || p.x > 590 || p.y < 10 || p.y > 790) return; h += stern(p.x + 26, Math.max(30, p.y - 6), k); });
        if(griff && z.mechanik && !api.gefunden('lasche')) h += stern(64, 70, 'lasche');
        v.insertAdjacentHTML('afterbegin', h); };
      setTimeout(z.glitzern, 160); }
  } }; }
function buehneFunde(cfg){ return (cfg.teile || []).filter(t => t.sagt && TEILE[t.teil]).length + (cfg.lasche && LASCHEN[cfg.lasche] ? 1 : 0); }

/* ===================== Weitere Figuren (aus Formen gebaut) =====================
   Jede Art: Eintrag in FIG_ART (Maße, Farben, Vorgaben t), Zusatz in FIG_ZUSATZ (Hüte, Kleider, Flügel …)
   und ein Teil in TEILE (art: figur). Kürzel der Helfer: fg */
function fgGold(H){ return H.farbe('#f2c230', .3, { metalness: .55 }); }
function fgDunkel(H){ return H.farbe('#2a2a30', .5); }
/* langes Kleid oder Gewand bis zum Boden */
function fgKleid(H, z, farbe, saum){ if(z.sitzt) return; const T = H.T, oben = z.huefte + z.rL * .45, m = H.farbe(farbe, .8);
  const k = H.netz(new T.CylinderGeometry(z.rb * .88, z.rb * 1.75, oben - .02, 26), m, 0, oben / 2 + .01, 0); k.scale.z = .82; z.koerper.add(k);
  if(saum){ const s = H.netz(new T.TorusGeometry(z.rb * 1.72, z.rb * .09, 8, 30), H.farbe(saum, .7), 0, .05, 0); s.rotation.x = Math.PI / 2; s.scale.y = .82; z.koerper.add(s); }
  z.beine.forEach(b => { b.visible = false; }); return k; }
/* kurzer Rock oder Kittel über der Hüfte */
function fgKittel(H, z, farbe){ const T = H.T, k = H.netz(new T.CylinderGeometry(z.rb * .9, z.rb * 1.3, z.lb * .9, 22), H.farbe(farbe, .85), 0, z.huefte - z.lb * .3, 0); k.scale.z = .82; z.koerper.add(k); return k; }
/* Umhang hinten von den Schultern bis fast zum Boden */
function fgUmhang(H, z, farbe, kragen){ const T = H.T, hoch = z.halsY * .97;
  const u = H.netz(new T.CylinderGeometry(z.rb * 1.02, z.rb * 1.8, hoch, 24, 1, true, Math.PI * .5, Math.PI), H.farbe(farbe, .8, { side: T.DoubleSide }), 0, z.halsY - hoch / 2 + .01, -.01);
  u.scale.z = .85; z.koerper.add(u);
  if(kragen){ const kr = H.netz(new T.TorusGeometry(z.rb * .72, z.rb * .2, 10, 24), H.farbe(kragen, .95), 0, z.halsY, 0); kr.rotation.x = Math.PI / 2; kr.scale.y = .8; z.koerper.add(kr); } return u; }
/* Schürze vorn */
function fgSchuerze(H, z, farbe){ const T = H.T, m = H.farbe(farbe, .85), vz = z.rb * .76;
  z.koerper.add(H.netz(new T.BoxGeometry(z.rb * 1.25, z.lb * 1.15, .012), m, 0, z.huefte - z.lb * .45, vz));
  z.koerper.add(H.netz(new T.BoxGeometry(z.rb * .85, z.rL * .55, .012), m, 0, z.huefte + z.rL * .35, vz));
  z.koerper.add(H.netz(new T.BoxGeometry(z.rb * 1.9, z.rL * .07, z.rb * 1.5), m, 0, z.huefte + .01, 0)); }
/* Brille */
function fgBrille(H, z){ const T = H.T, R = z.R, m = z.ohne(H.farbe('#3a2a2a', .4));
  [-1, 1].forEach(s => z.kopf.add(H.netz(new T.TorusGeometry(R * .2, R * .03, 6, 20), m, s * R * .36, R * .02, R * .99)));
  z.kopf.add(H.netz(new T.BoxGeometry(R * .3, R * .04, R * .04), m, 0, R * .06, R * 1.0)); }
/* Bart: kurz (rund ums Kinn), lang (spitz nach unten) oder nur Schnurrbart */
function fgBart(H, z, farbe, art){ const T = H.T, R = z.R, m = H.farbe(farbe, .9);
  if(art !== 'schnurr'){ if(art === 'lang'){ const b = H.netz(new T.ConeGeometry(R * .72, R * 2.0, 18), m, 0, -R * 1.45, R * .5); b.rotation.x = Math.PI + .18; z.kopf.add(b); }
    z.kopf.add(z.kugel(R * .62, m, 0, -R * .72, R * .42, 1.25, 1.0, .8)); }
  [-1, 1].forEach(s => { const sb = z.kugel(R * .15, m, s * R * .17, -R * .25, R * .93, 1.6, .62, .62); sb.rotation.z = s * .3; z.kopf.add(sb); }); }
/* Spitzhut (Hexe, Zauberer, Zwerg) mit Krempe */
function fgSpitzhut(H, z, mat, krempe, band){ const T = H.T, R = z.R;
  if(krempe){ z.kopf.add(H.netz(new T.CylinderGeometry(R * 1.75, R * 1.75, R * .07, 30), mat, 0, R * .58, 0)); }
  const kegel = H.netz(new T.ConeGeometry(R * .98, R * 2.5, 24), mat, 0, R * 1.82, -R * .05); kegel.rotation.x = -.12; kegel.rotation.z = .1; z.kopf.add(kegel);
  if(band) z.kopf.add(H.netz(new T.CylinderGeometry(R * .95, R * .99, R * .22, 24, 1, true), H.farbe(band, .7, { side: T.DoubleSide }), 0, R * .72, 0)); return kegel; }
/* Krone */
function fgKrone(H, z, gross){ const T = H.T, R = z.R * (gross ? 1 : .8), m = fgGold(H), y = z.R * .95, k = new T.Group(); k.position.y = y;
  k.add(H.netz(new T.CylinderGeometry(R * .66, R * .6, R * .34, 20, 1, true), H.farbe('#f2c230', .3, { metalness: .55, side: T.DoubleSide }), 0, 0, 0));
  for(let i = 0; i < 6; i++){ const w = i / 6 * Math.PI * 2; k.add(H.netz(new T.ConeGeometry(R * .14, R * .32, 8), m, Math.sin(w) * R * .63, R * .32, Math.cos(w) * R * .63));
    if(i % 2 === 0) k.add(z.kugel(R * .08, H.farbe(i ? '#3a7ae0' : '#e0304a', .3), Math.sin(w) * R * .66, 0, Math.cos(w) * R * .66)); }
  z.kopf.add(k); return k; }
/* Schirmmütze (Polizei, Kontrolle, Bus) */
function fgSchirmmuetze(H, z, farbe, band){ const T = H.T, R = z.R, m = H.farbe(farbe, .6);
  z.kopf.add(H.netz(new T.CylinderGeometry(R * 1.12, R * 1.02, R * .42, 24), m, 0, R * .74, -R * .03));
  if(band) z.kopf.add(H.netz(new T.CylinderGeometry(R * 1.04, R * 1.04, R * .12, 24, 1, true), H.farbe(band, .6, { side: T.DoubleSide }), 0, R * .6, -R * .03));
  const schirm = H.netz(new T.CylinderGeometry(R * .72, R * .72, R * .05, 20, 1, false, -Math.PI / 2, Math.PI), fgDunkel(H), 0, R * .56, R * .55); schirm.rotation.x = .15; z.kopf.add(schirm);
  z.kopf.add(z.kugel(R * .12, fgGold(H), 0, R * .78, R * 1.12, 1, 1, .4)); }
/* Flügel: durchsichtig (Fee) oder weiß gefiedert (Engel) */
function fgFluegel(H, z, farbe, durch, gross){ const T = H.T, y = z.huefte + z.rL * .7, m = H.farbe(farbe, .5, durch ? { transparent: true, opacity: .6, side: T.DoubleSide } : {});
  if(durch) m.userData.ohneUmriss = true; const s0 = gross ? z.h * .3 : z.h * .32;
  [-1, 1].forEach(s => { const f = new T.Group(); f.position.set(s * z.rb * .3, y, -z.rb * .65); f.rotation.y = s * -.45; z.koerper.add(f);
    const a = z.kugel(1, m, s * s0 * .75, s0 * .35, 0, s0 * .8, s0 * .55, .02); a.rotation.z = s * .5; f.add(a);
    const b = z.kugel(1, m, s * s0 * .55, -s0 * .25, 0, s0 * .5, s0 * .35, .02); b.rotation.z = s * -.4; f.add(b);
    if(!durch) [0, 1, 2].forEach(i => { const fe = z.kugel(1, H.farbe('#e8eef6', .6), s * s0 * (1.05 + i * .12), s0 * (.15 - i * .2), .01, s0 * .3, s0 * .1, .02); fe.rotation.z = s * (.1 - i * .35); f.add(fe); }); }); }
/* Hörner (Teufelchen klein, Minotaurus groß) */
function fgHoerner(H, z, farbe, gross){ const T = H.T, R = z.R, m = H.farbe(farbe, .5);
  [-1, 1].forEach(s => { const l = gross ? R * 1.05 : R * .42, k = H.netz(new T.ConeGeometry(gross ? R * .2 : R * .13, l, 12), m, s * R * (gross ? 1.15 : .42), R * (gross ? .62 : .95), 0);
    k.rotation.z = -s * (gross ? 1.0 : .35); z.kopf.add(k);
    if(gross){ const sp = H.netz(new T.ConeGeometry(R * .1, R * .45, 10), m, s * R * 1.62, R * 1.05, 0); sp.rotation.z = s * .25; z.kopf.add(sp); } }); }
/* Beine weg (Meerjungfrau, Flaschengeist) */
function fgOhneBeine(z){ z.beine.forEach(b => { if(b.parent) b.parent.remove(b); }); }
/* Streifen-Stoff für Oberteile */
function fgStreifen(H, a, b){ const tex = H.leinwand(64, 64, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for(let y = 0; y < h; y += 16) g.fillRect(0, y, w, 8); }); return tex; }

/* ---------- Arten ---------- */
Object.assign(FIG_ART, {
  oma: { h: 1.6, haut: '#f2c8a8', haar: '#dcdce2', frisur: 'kurz', farbe: '#b04a7a', hose: '#5a4a6a', schuh: '#5a3a2a', rock: '#6a5a8a' },
  opa: { h: 1.72, haut: '#e8b894', haar: '#e2e2e6', frisur: 'kurz', farbe: '#8a6a4a', hose: '#5a5a62', schuh: '#3a2a20' },
  polizistin: { h: 1.68, haut: '#f0c4a0', haar: '#3a2416', frisur: 'pferdeschwanz', farbe: '#2a4a8a', hose: '#1e2e5a', schuh: '#1a1a1e', t: { band: '#2a4a8a' } },
  polizist: { h: 1.8, haut: '#c98a60', haar: '#2a1a10', frisur: 'kurz', farbe: '#2a4a8a', hose: '#1e2e5a', schuh: '#1a1a1e' },
  verkaeuferin: { h: 1.64, haut: '#f2c8a4', haar: '#7a4a22', frisur: 'pferdeschwanz', farbe: '#f4f0ea', hose: '#3a3a5a', schuh: '#3a2a20', t: { kurzarm: true } },
  friseurin: { h: 1.66, haut: '#e8b48c', haar: '#b03a7a', frisur: 'lang', farbe: '#2a2a30', hose: '#3a3a44', schuh: '#1a1a1e', t: { kurzarm: true } },
  baecker: { h: 1.76, haut: '#eab894', haar: '#4a2a1a', frisur: 'kurz', farbe: '#f6f4f0', hose: '#8a8a92', schuh: '#3a2a20' },
  kontrolleur: { h: 1.76, haut: '#e2ae88', haar: '#3a2a1a', frisur: 'kurz', farbe: '#3a4a6a', hose: '#2e3446', schuh: '#1a1a1e' },
  busfahrerin: { h: 1.68, haut: '#c98a60', haar: '#1e1410', frisur: 'pferdeschwanz', farbe: '#8ab4e0', hose: '#2e3446', schuh: '#1a1a1e', t: { kurzarm: true } },
  lehrerin: { h: 1.68, haut: '#f0c4a0', haar: '#a0522d', frisur: 'lang', farbe: '#2a9a8a', hose: '#3a3a5a', schuh: '#3a2a20', rock: '#3a5a8a' },
  tierpflegerin: { h: 1.66, haut: '#e8b48c', haar: '#d8a040', frisur: 'zoepfe', farbe: '#5a7a3a', hose: '#5a7a3a', schuh: '#4a3a2a', t: { band: '#5a7a3a' } },
  prinzessin: { h: 1.5, haut: '#f3c9a4', haar: '#f0c050', frisur: 'lang', farbe: '#f08ac0', hose: '#f08ac0', schuh: '#e05a9a' },
  prinz: { h: 1.7, haut: '#e9b98f', haar: '#5a3a1e', frisur: 'kurz', farbe: '#3a5ab0', hose: '#f2f2f2', schuh: '#3a2a20' },
  koenig: { h: 1.78, haut: '#ecbc96', haar: '#9a9aa2', frisur: 'kurz', farbe: '#a02a3a', hose: '#a02a3a', schuh: '#3a2a20' },
  koenigin: { h: 1.7, haut: '#f0c4a0', haar: '#5a2a1a', frisur: 'lang', farbe: '#6a2a9a', hose: '#6a2a9a', schuh: '#3a2a20' },
  raeuber: { h: 1.8, haut: '#d89a70', haar: '#2a1a10', frisur: 'kurz', farbe: '#f2f2f2', hose: '#5a3a2a', schuh: '#2a1a14' },
  fee: { h: .42, kind: true, haut: '#f6d2b0', haar: '#f8d040', frisur: 'lang', farbe: '#9ae0f0', hose: '#9ae0f0', schuh: '#e07ab8', rock: '#c8a0f0', t: { kurzarm: true } },
  engel: { h: 1.45, kind: true, haut: '#f6d2b0', haar: '#f8e080', frisur: 'lang', farbe: '#ffffff', hose: '#ffffff', schuh: '#f0e6c8' },
  meerjungfrau: { h: 1.45, haut: '#f3c9a4', haar: '#d04a3a', frisur: 'lang', farbe: '#f08aa0', hose: '#2ab0a0', schuh: '#2ab0a0', t: { kurzarm: true } },
  zwergin: { h: 1.0, kind: true, haut: '#f0c4a0', haar: '#c05a2a', frisur: 'zoepfe', farbe: '#3a7a3a', hose: '#6a4a2a', schuh: '#3a2a20', t: { band: '#e0b030' } },
  zwerg: { h: 1.0, kind: true, haut: '#ecbc96', haar: '#8a5a3a', frisur: 'kurz', farbe: '#3a5ab0', hose: '#6a4a2a', schuh: '#3a2a20' },
  minotaurus: { h: 1.95, haut: '#a8744a', haar: '#5a3a22', frisur: 'glatze', farbe: '#6a8a4a', hose: '#5a3a2a', schuh: '#3a2418' },
  flaschengeist: { h: 1.7, haut: '#7ab4f0', haar: '#2a2a6a', frisur: 'glatze', farbe: '#c03a8a', hose: '#7ab4f0', schuh: '#7ab4f0' },
  teufelchen: { h: 1.1, kind: true, haut: '#ec5a4a', haar: '#5a1a1a', frisur: 'kurz', farbe: '#b02424', hose: '#7a1414', schuh: '#3a1010', t: { gesicht: 'lachen' } },
  hexe: { h: 1.65, haut: '#f0c8a0', haar: '#5a2a7a', frisur: 'lang', farbe: '#5a2a8a', hose: '#3a1a5a', schuh: '#2a1a2a' },
  zauberer: { h: 1.8, haut: '#ecbc96', haar: '#e6e6ee', frisur: 'kurz', farbe: '#2a3a9a', hose: '#2a3a9a', schuh: '#3a2a20' },
  steinzeitmensch: { h: 1.66, haut: '#d8a070', haar: '#4a2a14', frisur: 'lang', farbe: '#9a6a3a', hose: '#d8a070', schuh: '#7a5030', rock: '#9a6a3a', t: { kurzarm: true } },
  baby: { h: .62, kind: true, haut: '#f8d4b4', haar: '#e8c070', frisur: 'kurz', farbe: '#f6e08a', hose: '#f6e08a', schuh: '#f4f4f4', t: { haltung: 'sitzen' } } });

Object.assign(FIG_ZUSATZ, {
  oma: (H, z) => { z.kopf.add(z.kugel(z.R * .42, z.haar, 0, z.R * .55, -z.R * .75)); fgBrille(H, z); },
  opa: (H, z) => { fgBrille(H, z); fgBart(H, z, '#e2e2e6', 'schnurr'); },
  polizistin: (H, z) => { fgSchirmmuetze(H, z, '#1e2e5a', '#f2f2f2'); const T = H.T;
    const st = H.netz(new T.CylinderGeometry(z.rb * .96, z.rb * .97, z.rL * .1, 22, 1, true), H.farbe('#e8f040', .5, { side: T.DoubleSide }), 0, z.huefte + z.rL * .55, 0); st.scale.z = .76; z.koerper.add(st); },
  polizist: (H, z) => { FIG_ZUSATZ.polizistin(H, z); },
  verkaeuferin: (H, z) => fgSchuerze(H, z, '#e86a8a'),
  friseurin: (H, z) => { fgSchuerze(H, z, '#3a3a40'); z.koerper.add(z.kugel(z.R * .14, H.farbe('#d0d4da', .3, { metalness: .5 }), z.rb * .35, z.huefte + z.rL * .35, z.rb * .82)); },
  baecker: (H, z) => { const T = H.T, R = z.R, w = H.farbe('#ffffff', .9); fgSchuerze(H, z, '#ffffff');
    z.kopf.add(H.netz(new T.CylinderGeometry(R * .86, R * .9, R * .7, 22), w, 0, R * .95, 0)); z.kopf.add(z.kugel(R * .98, w, 0, R * 1.42, 0, 1, .55, 1)); },
  kontrolleur: (H, z) => { fgSchirmmuetze(H, z, '#3a4a6a', '#c03a3a'); },
  busfahrerin: (H, z) => { fgSchirmmuetze(H, z, '#2e3446'); },
  lehrerin: (H, z) => fgBrille(H, z),
  tierpflegerin: (H, z) => { const T = H.T, R = z.R, m = H.farbe('#d8c08a', .9);
    z.kopf.add(H.netz(new T.CylinderGeometry(R * 1.6, R * 1.6, R * .06, 26), m, 0, R * .55, 0)); z.kopf.add(H.netz(new T.SphereGeometry(R * 1.08, 20, 12, 0, Math.PI * 2, 0, Math.PI * .45), m, 0, R * .3, 0)); },
  prinzessin: (H, z) => { fgKleid(H, z, '#f08ac0', '#ffffff'); fgKrone(H, z, false); },
  prinz: (H, z) => { fgKrone(H, z, false); fgUmhang(H, z, '#2a3a8a'); },
  koenig: (H, z) => { fgKleid(H, z, '#a02a3a', '#f4f4f4'); fgUmhang(H, z, '#c0303a', '#f8f8f8'); fgKrone(H, z, true); fgBart(H, z, '#9a9aa2', 'kurz'); },
  koenigin: (H, z) => { fgKleid(H, z, '#6a2a9a', '#f2c230'); fgUmhang(H, z, '#8a3ac0', '#f8f8f8'); fgKrone(H, z, true); },
  raeuber: (H, z) => { const T = H.T, R = z.R, tex = fgStreifen(H, '#f2f2f2', '#2a2a30'); z.jacke.map = tex; z.jacke.color.set('#ffffff'); z.jacke.userData.bildBehalten = true; z.jacke.needsUpdate = true;
    const hm = H.farbe('#2a2a30', .7); z.kopf.add(H.netz(new T.CylinderGeometry(R * 1.7, R * 1.7, R * .08, 26), hm, 0, R * .6, 0)); z.kopf.add(H.netz(new T.CylinderGeometry(R * .85, R * 1.0, R * .7, 22), hm, 0, R * .95, 0));
    const feder = z.kugel(R * .2, H.farbe('#e0402a', .7), R * .8, R * 1.25, -R * .2, .5, 2.4, .5); feder.rotation.z = -.5; z.kopf.add(feder);
    fgBart(H, z, '#2a1a10', 'schnurr'); },
  fee: (H, z) => { fgFluegel(H, z, '#c8f0ff', true); z.kopf.add(z.kugel(z.R * .14, H.farbe('#ff9ad8', .4, { emissive: '#ff6ab8', emissiveIntensity: .5 }), z.R * .55, z.R * .75, z.R * .4)); },
  engel: (H, z) => { fgKleid(H, z, '#ffffff', '#f2d27a'); fgFluegel(H, z, '#ffffff', false, true); const T = H.T;
    const ring = H.netz(new T.TorusGeometry(z.R * .7, z.R * .07, 10, 30), H.farbe('#ffd84a', .3, { emissive: '#ffc020', emissiveIntensity: .8 }), 0, z.R * 1.5, 0); ring.rotation.x = Math.PI / 2 - .2; z.kopf.add(ring); },
  meerjungfrau: (H, z) => { if(z.sitzt) return; fgOhneBeine(z); const T = H.T, m = H.farbe('#2ab0a0', .45, { metalness: .2 }), hu = z.huefte;
    [[1, 0, 0], [.88, .3, .02], [.72, .55, .06], [.55, .76, .1], [.4, .92, .14]].forEach(([r, f, zz]) => z.koerper.add(z.kugel(z.rb * r, m, 0, hu * (1 - f), zz * z.h, 1, 1.45, .8)));
    [-1, 1].forEach(s => { const fl = z.kugel(z.rb * .7, H.farbe('#3ac8b8', .45), s * z.rb * .55, .06, .2 * z.h, 1.3, .25, .8); fl.rotation.y = s * .6; z.koerper.add(fl); });
    [-1, 1].forEach(s => z.koerper.add(z.kugel(z.rb * .28, H.farbe('#f4a0c8', .4), s * z.rb * .42, z.huefte + z.rL * .68, z.rb * .66, 1, 1, .5))); },
  zwergin: (H, z) => { const T = H.T, R = z.R, gelb = H.farbe('#f2c230', .5);
    z.kopf.add(H.netz(new T.SphereGeometry(R * 1.13, 22, 12, 0, Math.PI * 2, 0, Math.PI * .48), gelb, 0, R * .08, 0));
    const rand = H.netz(new T.TorusGeometry(R * 1.12, R * .07, 8, 26), gelb, 0, R * .12, 0); rand.rotation.x = Math.PI / 2; z.kopf.add(rand);
    const lm = H.farbe('#fff4c0', .3, { emissive: '#ffe080', emissiveIntensity: 1.2 }); lm.name = 'fenster'; const lampe = H.netz(new T.CylinderGeometry(R * .2, R * .2, R * .2, 14), lm, 0, R * .62, R * 1.02); lampe.rotation.x = Math.PI / 2; z.kopf.add(lampe); },
  zwerg: (H, z) => { const m = H.farbe('#d03a2a', .8), k = fgSpitzhut(H, z, m, false); k.rotation.x = -.45; fgBart(H, z, '#f2f2f2', 'lang'); },
  minotaurus: (H, z) => { const R = z.R, fell = H.farbe('#7a4a2a', .9); fgHoerner(H, z, '#f2e8d0', true);
    z.kopf.add(z.kugel(R * .55, H.farbe('#e8b8a0', .7), 0, -R * .42, R * .7, 1.2, .82, .75));
    [-1, 1].forEach(s => { z.kopf.add(z.kugel(R * .08, z.ohne(H.farbe('#5a2a2a', .5)), s * R * .2, -R * .38, R * 1.08)); const o = z.kugel(R * .3, z.haut, s * R * 1.08, R * .25, 0, 1.4, .55, .7); o.rotation.z = s * -.3; z.kopf.add(o); });
    z.kopf.add(z.kugel(R * .3, fell, 0, R * .95, R * .1, 1.4, .6, 1)); fgKittel(H, z, '#6a8a4a'); },
  flaschengeist: (H, z) => { fgOhneBeine(z); const T = H.T, m = H.farbe('#9ac8f8', .5), hu = z.huefte;
    [[1.35, .88, 0, 0], [1.15, .66, .06, .04], [.92, .45, -.05, .08], [.7, .27, .07, .12], [.48, .12, 0, .15]].forEach(([r, f, x, zz]) => z.koerper.add(z.kugel(z.rb * r, m, x * z.h, hu * f, zz * z.h, 1, .75, .9)));
    const spitz = H.netz(new T.ConeGeometry(z.rb * .45, hu * .25, 14), m, 0, .06, .17 * z.h); spitz.rotation.z = 1.3; z.koerper.add(spitz);
    const gurt = H.netz(new T.CylinderGeometry(z.rb * .97, z.rb * .95, z.rL * .16, 22), H.farbe('#f2c230', .4), 0, hu + z.rL * .05, 0); gurt.scale.z = .76; z.koerper.add(gurt);
    z.kopf.add(z.kugel(z.R * .3, z.haar, 0, z.R * 1.0, -z.R * .1)); const zopf = z.kugel(z.R * .18, z.haar, 0, z.R * 1.35, -z.R * .45, 1, 2.2, 1); zopf.rotation.x = -.8; z.kopf.add(zopf);
    [-1, 1].forEach(s => z.kopf.add(H.netz(new T.TorusGeometry(z.R * .14, z.R * .03, 6, 14), fgGold(H), s * z.R * 1.0, -z.R * .3, 0))); },
  teufelchen: (H, z) => { fgHoerner(H, z, '#f2e8d0', false); const T = H.T, m = H.farbe('#b02424', .6), hu = z.huefte, rb = z.rb;
    const kurve = new T.CatmullRomCurve3([new T.Vector3(0, hu * .95, -rb * .5), new T.Vector3(0, hu * .55, -rb * 1.6), new T.Vector3(rb * .6, hu * .3, -rb * 2.3), new T.Vector3(rb * .9, hu * .6, -rb * 2.9)]);
    z.koerper.add(H.netz(new T.TubeGeometry(kurve, 20, rb * .08, 8), m, 0, 0, 0));
    const spitze = H.netz(new T.ConeGeometry(rb * .25, rb * .5, 4), m, rb * .95, hu * .68, -rb * 3.0); spitze.rotation.x = -.6; z.koerper.add(spitze); },
  hexe: (H, z) => { fgKleid(H, z, '#3a1a5a'); fgUmhang(H, z, '#2a1a3a'); fgSpitzhut(H, z, H.farbe('#3a1a5a', .8), true, '#8a4ac0'); },
  zauberer: (H, z) => { const tex = H.leinwand(256, 256, (g, w, h) => { g.fillStyle = '#2a3a9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a';
      for(let i = 0; i < 14; i++){ const x = (i * 71) % w, y = (i * 43 + 20) % h, r = 10 + (i % 3) * 4; g.beginPath(); for(let k = 0; k < 10; k++){ const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); } });
    const m = H.farbe('#ffffff', .8, { map: tex }); m.userData.bildBehalten = true;
    fgKleid(H, z, '#2a3a9a', '#ffd84a'); fgSpitzhut(H, z, m, true); fgBart(H, z, '#f2f2f6', 'lang'); },
  steinzeitmensch: (H, z) => { const k = fgKittel(H, z, '#9a6a3a'); k.scale.y = 1.15; },
  baby: (H, z) => { z.kopf.add(z.kugel(z.R * .25, z.haar, 0, z.R * 1.0, z.R * .2, 1, .6, 1)); } });

[['oma', 'Oma mit grauem Dutt und Brille'], ['opa', 'Opa mit Brille und Schnurrbart'], ['polizistin', 'Polizistin in Uniform mit Mütze'], ['polizist', 'Polizist in Uniform mit Mütze'],
 ['verkaeuferin', 'Verkäuferin mit Schürze'], ['friseurin', 'Friseurin mit schwarzer Schürze'], ['baecker', 'Bäcker mit Kochmütze und Schürze'], ['kontrolleur', 'Kontrolleur mit Schirmmütze (Bahn oder Bus)'],
 ['busfahrerin', 'Busfahrerin mit Mütze'], ['lehrerin', 'Lehrerin mit Brille'], ['tierpflegerin', 'Tierpflegerin mit Sonnenhut'], ['prinzessin', 'Prinzessin mit Krone und langem Kleid'],
 ['prinz', 'Prinz mit Krone und Umhang'], ['koenig', 'König mit Krone, Bart und Umhang'], ['koenigin', 'Königin mit Krone und Umhang'], ['raeuber', 'Räuber mit Hut und Ringelhemd (ohne Waffe)'],
 ['fee', 'winzige Fee mit Flügeln (passt auf einen Käfer, mit auf)'], ['engel', 'Engel mit Flügeln und Heiligenschein'], ['meerjungfrau', 'Meerjungfrau mit Fischschwanz'], ['zwergin', 'Zwergin mit Grubenhelm und Lampe'],
 ['zwerg', 'Zwerg mit Zipfelmütze und langem Bart'], ['minotaurus', 'freundlicher Minotaurus (Mensch mit Stierkopf)'], ['flaschengeist', 'blauer Flaschengeist, schwebt'], ['teufelchen', 'freches kleines Teufelchen'],
 ['hexe', 'Hexe mit Spitzhut und Umhang'], ['zauberer', 'Zauberer mit Sternenhut und langem Bart'], ['steinzeitmensch', 'Steinzeitmensch im Fellkittel'], ['baby', 'Baby (sitzt)']]
  .forEach(([k, text]) => { TEILE[k] = { art: 'figur', key: k, hoehe: FIG_ART[k].h, text }; });

/* ---------- Tiere aus Haus, Hof, Garten, Wiese und Wald (Kürzel thf) ----------
   Gleicher Stil wie tierHase/tierEule: Kugeln, Zylinder, Kegel, große Augen mit Glanzpunkt.
   Jedes Tier steht auf y = 0 und schaut nach +z. Formen und Stoffe werden wiederverwendet (Leistung). */
const THF_GEO = new WeakMap(), THF_STOFF = new WeakMap();
function thfH(H){ const T = H.T;
  let G = THF_GEO.get(T);
  if(!G){ G = { kug: new T.SphereGeometry(1, 18, 14), keg: new T.ConeGeometry(1, 1, 12), zyl: {},
      dl: new T.SphereGeometry(1, 16, 9, -Math.PI / 2, Math.PI, 0, Math.PI / 2), dr: new T.SphereGeometry(1, 16, 9, Math.PI / 2, Math.PI, 0, Math.PI / 2), stachel: thfStacheln(T) };
    THF_GEO.set(T, G); }
  let M = THF_STOFF.get(H); if(!M){ M = {}; THF_STOFF.set(H, M); }
  const ohneU = m => { m.userData.ohneUmriss = true; m.userData.outlineParameters = { visible: false }; return m; };
  const st = (c, r) => { const rr = r === undefined ? .85 : r, k = c + '_' + rr; return M[k] || (M[k] = H.farbe(c, rr)); };
  const oh = (c, r) => { const rr = r === undefined ? .5 : r, k = 'o' + c + '_' + rr; return M[k] || (M[k] = ohneU(H.farbe(c, rr))); };
  const durch = (c, o) => { const k = 'd' + c + '_' + o; return M[k] || (M[k] = ohneU(H.farbe(c, .3, { transparent: true, opacity: o, depthWrite: false, side: T.DoubleSide }))); };
  const glanz = M.glanz || (M.glanz = ohneU(H.leuchtend('#ffffff')));
  const gr = (p, x, y, z) => { const g = new T.Group(); g.position.set(x || 0, y || 0, z || 0); if(p) p.add(g); return g; };
  const ku = (p, r, mat, x, y, z, sx, sy, sz) => { const m = H.netz(G.kug, mat, x, y, z); m.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); p.add(m); return m; };
  const zy = (p, ro, ru, h, mat, x, y, z) => { const q = Math.round(ro / ru * 10) / 10, k = 'z' + q;
    const geo = G.zyl[k] || (G.zyl[k] = new T.CylinderGeometry(q, 1, 1, 12)); const m = H.netz(geo, mat, x, y, z); m.scale.set(ru, h, ru); p.add(m); return m; };
  const ke = (p, r, h, mat, x, y, z) => { const m = H.netz(G.keg, mat, x, y, z); m.scale.set(r, h, r); p.add(m); return m; };
  /* Stab von Punkt a nach Punkt b (für Beine, Hälse, Fühler) */
  const stab = (p, a, b, r, mat, ru) => { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length();
    const m = zy(p, r, ru || r, l, mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), d.normalize()); return m; };
  /* Auge: Augapfel, Pupille, Glanzpunkt (schaut nach +z) */
  const au = (p, x, y, z, r, iris) => { ku(p, r, iris || oh('#ffffff', .4), x, y, z, 1, 1, .62); ku(p, r * .58, oh('#16110d', .25), x, y, z + r * .38, 1, 1, .5); ku(p, r * .2, glanz, x + r * .22, y + r * .26, z + r * .62); };
  /* Lächeln als halber Ring */
  const mund = (p, x, y, z, r, mat) => { const k = 'mund'; const geo = G[k] || (G[k] = new T.TorusGeometry(1, .12, 6, 14, Math.PI)); const m = H.netz(geo, mat || oh('#5a2a22', .6), x, y, z, false); m.scale.setScalar(r); m.rotation.z = Math.PI; p.add(m); return m; };
  const bild = (b, h, malen) => { const t = H.leinwand(b, h, malen), m = new T.MeshStandardMaterial({ map: t, roughness: .85 }); m.userData.bildBehalten = true; return m; };
  return { T, G, st, oh, durch, gr, ku, zy, ke, stab, au, mund, bild };
}
/* Stacheln für den Igel: halbe Ikosaeder-Kugel, auf jeder Fläche eine Spitze (ein einziges Netz) */
function thfStacheln(T){ const ik = new T.IcosahedronGeometry(1, 1), p = ik.attributes.position, pos = [], a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), m = new T.Vector3();
  for(let i = 0; i < p.count; i += 3){ a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); m.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    if(m.y < -.25) continue; const s = m.clone().normalize().multiplyScalar(1.5);
    [[a, b], [b, c], [c, a]].forEach(([u, w]) => pos.push(u.x, u.y, u.z, w.x, w.y, w.z, s.x, s.y, s.z)); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); return geo; }

/* Vierbeiner-Grundgerüst: Körper (Ellipsoid), vier Beine mit Drehpunkt an der Hüfte, Hals und Kopf-Gruppe.
   o: bw, bh, bl (halbe Breite, Höhe, Länge), by (Körpermitte), fell, bein, huf, br (Beindicke), hals [dy, dz, r], dreh */
function thfVier(H, o){ const P = thfH(H), { T, gr, ku, zy, stab } = P, g = new T.Group(), k = gr(g);
  k.rotation.y = o.dreh === undefined ? .6 : o.dreh;
  const rumpf = gr(k, 0, o.by, 0); ku(rumpf, 1, o.fell, 0, 0, 0, o.bw, o.bh, o.bl);
  const hy = o.by - o.bh * .45, beine = [];
  [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sz]) => { const b = gr(k, sx * o.bw * .58, hy, sz * o.bl * .6);
    zy(b, o.br, o.br * .8, hy, o.bein || o.fell, 0, -hy / 2, 0);
    if(o.keule) ku(b, o.br * 1.75, o.halsFell || o.fell, 0, -o.br * 1.2, sz * o.br * .2, 1, 2.2, 1.3);
    if(o.huf) zy(b, o.br * .85, o.br * 1.0, o.br * 1.2, o.huf, 0, -hy + o.br * .6, 0);
    else ku(b, o.br * 1.05, o.pfote || o.bein || o.fell, 0, -hy + o.br * .5, o.br * .35, 1, .7, 1.4);
    beine.push(b); });
  const hals = gr(k, 0, o.by + o.bh * .35, o.bl * .78), h = o.hals;
  if(h[2]) stab(hals, [0, -o.bh * .3, -o.bl * .1], [0, h[0], h[1]], h[2], o.halsFell || o.fell, h[3]);
  const kopf = gr(hals, 0, h[0], h[1]); kopf.rotation.y = -k.rotation.y * .55;
  const schwanz = gr(k, 0, o.by + o.bh * .3, -o.bl * .95);
  return Object.assign({ g, k, rumpf, beine, hals, kopf, schwanz }, P); }

/* ---------- Hund ---------- */
function thfHund(H){ const V = thfVier(H, { bw: .12, bh: .13, bl: .25, by: .36, br: .04, fell: H.farbe('#c08a4e', .9), hals: [.13, .07, .065], pfote: H.farbe('#f2e6d2', .9) }), { ku, ke, au, mund, oh, st, stab, gr, T } = V;
  const fell = V.rumpf.children[0].material, hell = st('#f2e6d2', .9), dunkel = st('#6e4626', .9);
  ku(V.rumpf, .1, hell, 0, -.03, .17, .9, 1, .6);
  const kp = V.kopf; ku(kp, .12, fell, 0, 0, 0, 1, .95, 1);
  ku(kp, .07, hell, 0, -.035, .09, 1, .78, 1.15); ku(kp, .03, oh('#1e1612', .3), 0, -.005, .165, 1.2, .9, 1);
  ku(kp, .025, oh('#f08a9a', .5), 0, -.085, .125, 1, .5, 1);
  mund(kp, 0, -.055, .147, .028);
  [-1, 1].forEach(s => { au(kp, s * .048, .04, .095, .028);
    const ohr = gr(kp, s * .1, .07, -.01); ohr.rotation.z = s * .35; ku(ohr, .055, dunkel, 0, -.06, 0, .5, 1.45, .95); });
  ku(V.rumpf, .08, dunkel, .05, .09, -.06, 1, .6, 1.3);
  const halsband = H.netz(new T.TorusGeometry(.075, .014, 6, 18), st('#d8302a', .5), 0, .04, .03); halsband.rotation.x = 1.2; V.hals.add(halsband);
  stab(V.schwanz, [0, 0, 0], [0, .16, -.08], .022, fell, .012); V.schwanz.rotation.x = -.15;
  const vr = V.beine[0];
  V.g.userData.aktion = v => { V.schwanz.rotation.z = Math.sin(v * Math.PI * 7) * .7 * Math.min(1, v * 5); vr.rotation.x = -1.1 * v; kp.rotation.z = .25 * v; };
  return V.g; }

/* ---------- Katze (rot getigert) ---------- */
function thfKatze(H){ const P = thfH(H), streifen = P.bild(256, 128, (c, b, h) => { c.fillStyle = '#e8963e'; c.fillRect(0, 0, b, h); c.fillStyle = '#b8601e'; for(let i = 0; i < 10; i++){ const x = i * b / 10; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 10, h * .5); c.lineTo(x, h); c.lineTo(x + 7, h); c.lineTo(x + 17, h * .5); c.lineTo(x + 7, 0); c.fill(); } });
  const fell = P.st('#e8963e', .9), V = thfVier(H, { bw: .08, bh: .085, bl: .17, by: .2, br: .024, fell: streifen, bein: fell, hals: [.075, .05, .05, .04], halsFell: fell, pfote: P.st('#f6eee2', .9) }), { ku, ke, au, oh, st, stab, gr } = V;
  const hell = st('#f6eee2', .9), rosa = oh('#f29aa8', .5);
  ku(V.rumpf, .06, hell, 0, -.02, .12, .9, 1, .6);
  const kp = V.kopf; ku(kp, .085, fell, 0, 0, 0, 1.12, .95, 1);
  [-1, 1].forEach(s => { ku(kp, .03, hell, s * .022, -.03, .07, 1, .8, .8);
    au(kp, s * .036, .018, .07, .026, oh('#9ad44a', .4));
    const o2 = ke(kp, .035, .07, fell, s * .055, .075, -.005); o2.rotation.z = s * -.3; const i2 = ke(kp, .02, .045, rosa, s * .054, .07, .012); i2.rotation.z = s * -.3;
    [.0, -.014].forEach(dy => stab(kp, [s * .04, -.03 + dy, .085], [s * .12, -.02 + dy * 2, .09], .0025, oh('#ffffff', .5))); });
  ku(kp, .012, rosa, 0, -.012, .087, 1.2, .8, .8);
  const s1 = gr(V.schwanz); stab(s1, [0, 0, 0], [0, .07, -.12], .018, fell); const s2 = gr(s1, 0, .07, -.12); stab(s2, [0, 0, 0], [0, .12, -.02], .018, fell); ku(s2, .02, st('#b8601e', .9), 0, .12, -.02);
  s1.rotation.x = .35; s2.rotation.x = .5;
  const r0 = V.rumpf.position.y;
  V.g.userData.aktion = v => { V.rumpf.position.y = r0 + .045 * v; V.rumpf.scale.y = 1 + .3 * v; s1.rotation.x = .35 + .75 * v; s2.rotation.x = .5 + .3 * v; kp.rotation.x = .25 * v; V.hals.position.y = r0 + .085 * .35 + .02 * v; };
  return V.g; }

/* ---------- Pferd und Pony ---------- */
function thfPferd(H, pony){ const P = thfH(H), fell = P.st(pony ? '#7a4e34' : '#9a5a32', .85), maehne = P.st(pony ? '#f4e2b8' : '#2e1e16', .9), hell = P.st(pony ? '#fbf3e2' : '#d8b896', .85);
  const V = thfVier(H, pony ? { bw: .29, bh: .36, bl: .62, by: .98, br: .1, keule: 1, fell, huf: P.st('#4a3a30', .6), hals: [.28, .3, .19, .14], dreh: .7 }
    : { bw: .27, bh: .34, bl: .72, by: 1.1, br: .075, keule: 1, fell, huf: P.st('#3a2a22', .6), hals: [.4, .36, .19, .13], dreh: .7 }), { ku, ke, au, oh, st, stab, gr, mund, T } = V;
  const kp = V.kopf; kp.rotation.x = .35; kp.scale.setScalar(pony ? 1.3 : 1.2);
  ku(kp, .13, fell, 0, .02, .06, 1, 1, 1.4); ku(kp, .11, hell, 0, -.06, .24, .95, .82, 1);
  [-1, 1].forEach(s => { ku(kp, .018, oh('#2a1a14', .4), s * .045, -.05, .345, 1, 1.3, .5); au(kp, s * .085, .07, .12, .038);
    const ohr = ke(kp, .035, .12, fell, s * .06, .17, -.02); ohr.rotation.z = s * -.2; });
  mund(kp, 0, -.1, .31, .04);
  ku(kp, .07, maehne, 0, .14, .07, .9, .5, 1.1);
  if(pony) ku(V.rumpf, .5, hell, .1, .05, -.1, .45, .4, .5);
  /* Mähne: Kugeln am Hals entlang */
  const h0 = [0, -.1, -.07], h1 = [0, V.kopf.position.y, V.kopf.position.z], dl = Math.hypot(h1[1] - h0[1], h1[2] - h0[2]), ny = (h1[2] - h0[2]) / dl, nz = -(h1[1] - h0[1]) / dl;
  for(let i = 0; i < 5; i++){ const t = .1 + i / 5, r = (pony ? .17 : .16) * (1 - t * .3); ku(V.hals, pony ? .075 : .065, maehne, 0, h0[1] + (h1[1] - h0[1]) * t + ny * r, h0[2] + (h1[2] - h0[2]) * t + nz * r, .6, 1, 1.1); }
  const sw = gr(V.schwanz); ku(sw, .09, maehne, 0, -.3, -.06, .75, 3.2, .85); ku(sw, .07, maehne, 0, .02, -.02, .8, .9, 1); sw.rotation.x = .25;
  const hy = V.hals.rotation.x;
  if(pony) V.g.scale.setScalar(.68);
  const vr = V.beine[0];
  V.g.userData.aktion = pony ? (v => { kp.rotation.z = Math.sin(v * Math.PI * 4) * .35 * Math.sin(v * Math.PI); V.hals.rotation.x = .3 * Math.sin(v * Math.PI * 2) * Math.sin(v * Math.PI); vr.rotation.x = -.9 * Math.sin(v * Math.PI); sw.rotation.z = Math.sin(v * Math.PI * 3) * .5; })
    : (v => { V.hals.rotation.x = hy - .45 * v; kp.rotation.x = .35 - .25 * v; vr.rotation.x = -.7 * v; sw.rotation.z = Math.sin(v * Math.PI * 3) * .4; });
  return V.g; }

/* ---------- Kuh ---------- */
function thfKuh(H){ const P = thfH(H), flecken = P.bild(256, 128, (c, b, h) => { c.fillStyle = '#fbf8f2'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a2220';
    [[30, 40, 26, 18], [95, 70, 30, 22], [160, 35, 22, 20], [215, 80, 28, 20], [60, 100, 20, 14], [130, 105, 18, 12], [245, 30, 14, 16], [5, 75, 14, 18]].forEach(([x, y, rx, ry]) => { c.beginPath(); c.ellipse(x, y, rx, ry, .4, 0, 7); c.fill(); }); });
  const weiss = P.st('#fbf8f2', .85), V = thfVier(H, { bw: .34, bh: .37, bl: .78, by: .95, br: .085, keule: 1, fell: flecken, bein: weiss, huf: P.st('#3a2e28', .6), hals: [.12, .2, .2, .16], halsFell: weiss, dreh: .65 }), { ku, ke, zy, au, oh, st, stab, gr, mund } = V;
  const rosa = st('#f2a8a8', .6), horn = st('#efe4c4', .5), schwarz = st('#2a2220', .8);
  const kp = V.kopf; kp.rotation.x = .15;
  ku(kp, .17, weiss, 0, .02, 0, .95, 1, 1.15); ku(kp, .1, schwarz, .06, .09, .02, 1, .8, 1);
  ku(kp, .13, rosa, 0, -.1, .16, 1.15, .82, .85);
  [-1, 1].forEach(s => { ku(kp, .022, oh('#9a5a5a', .5), s * .05, -.09, .27, 1, 1.2, .5); au(kp, s * .075, .06, .14, .042);
    const hn = ke(kp, .035, .12, horn, s * .12, .17, -.02); hn.rotation.z = s * -.8;
    const ohr = ku(kp, .09, s > 0 ? schwarz : weiss, s * .19, .07, -.03, 1, .45, .6); ohr.rotation.z = s * -.3; });
  mund(kp, 0, -.15, .26, .045);
  ku(V.rumpf, .13, rosa, 0, -.3, -.4, 1, .75, 1);
  [-1, 1].forEach(s => zy(V.rumpf, .018, .022, .07, rosa, s * .05, -.4, -.4));
  ke(V.hals, .055, .08, st('#e8b830', .3), 0, -.12, .25);
  const sw = gr(V.schwanz); stab(sw, [0, 0, 0], [0, -.65, -.05], .018, weiss); ku(sw, .045, schwarz, 0, -.68, -.05, .8, 1.5, .8);
  const hy = V.hals.rotation.x;
  V.g.userData.aktion = v => { V.hals.rotation.x = hy - .4 * v; kp.rotation.x = .15 - .2 * v; sw.rotation.z = Math.sin(v * Math.PI * 4) * .5; };
  return V.g; }

/* ---------- Schwein ---------- */
function thfSchwein(H){ const P = thfH(H), rosa = P.st('#f4a6b0', .75), V = thfVier(H, { bw: .22, bh: .21, bl: .4, by: .36, br: .055, fell: rosa, huf: P.st('#c06a78', .6), hals: [.04, .08, 0] }), { ku, ke, au, oh, st, zy, gr, mund, T } = V;
  const dunkel = st('#e0808e', .7), kp = V.kopf;
  ku(kp, .16, rosa, 0, 0, 0, 1, .95, .95);
  const nase = zy(kp, .06, .065, .08, dunkel, 0, -.03, .16); nase.rotation.x = Math.PI / 2;
  [-1, 1].forEach(s => { ku(kp, .014, oh('#8a3a4a', .5), s * .022, -.03, .2, 1, 1.3, .4); au(kp, s * .065, .055, .12, .035);
    const ohr = ke(kp, .055, .09, rosa, s * .09, .14, .03); ohr.rotation.x = .9; ohr.rotation.z = s * -.4;
    ku(kp, .03, oh('#f47a8a', .7), s * .1, -.03, .12, 1, .6, .4); });
  mund(kp, 0, -.09, .14, .035);
  const ring = H.netz(new T.TorusGeometry(.04, .012, 6, 16, Math.PI * 1.7), rosa, 0, 0, -.03); ring.rotation.y = Math.PI / 2; V.schwanz.add(ring);
  ku(V.rumpf, .06, st('#9a7a5a', .95), .12, -.05, -.15, 1, .6, 1.4);
  V.g.userData.aktion = v => { V.hals.rotation.x = -.3 * v; nase.scale.y = .08 * (1 + .25 * Math.abs(Math.sin(v * Math.PI * 4))); V.schwanz.rotation.z = v * Math.PI * 4; };
  return V.g; }

/* ---------- Schaf ---------- */
function thfSchaf(H){ const P = thfH(H), wolle = P.st('#f6f3ea', .95), V = thfVier(H, { bw: .24, bh: .23, bl: .36, by: .55, br: .032, fell: wolle, bein: P.st('#3a3232', .8), hals: [.13, .12, .085], dreh: .55 }), { ku, ke, au, oh, st, gr, mund } = V;
  const gesicht = st('#3a3232', .8);
  [[.18, .14, .15], [-.18, .14, .15], [.2, .12, -.15], [-.2, .12, -.15], [0, .2, 0], [0, .17, .24], [0, .17, -.26], [.22, -.05, 0], [-.22, -.05, 0]].forEach(([x, y, z]) => ku(V.rumpf, .14, wolle, x, y, z));
  const kp = V.kopf; ku(kp, .1, gesicht, 0, -.01, .02, .9, 1, 1.3); ku(kp, .085, wolle, 0, .08, -.01, 1.1, .7, 1);
  const ohren = [-1, 1].map(s => { au(kp, s * .048, .03, .1, .03); const o2 = gr(kp, s * .08, .03, -.01); ku(o2, .045, gesicht, s * .04, 0, 0, 1.3, .45, .7); return o2; });
  mund(kp, 0, -.06, .135, .022, oh('#c8b8b8', .6));
  ku(V.schwanz, .06, wolle, 0, 0, 0);
  const hy = V.hals.rotation.x;
  V.g.userData.aktion = v => { V.hals.rotation.x = hy - .3 * v; ohren.forEach((o2, i) => { o2.rotation.z = (i ? -1 : 1) * Math.sin(v * Math.PI * 6) * .5; }); };
  return V.g; }

/* ---------- Ziege ---------- */
function thfZiege(H){ const P = thfH(H), fell = P.st('#f2ece0', .9), V = thfVier(H, { bw: .17, bh: .19, bl: .34, by: .5, br: .034, keule: 1, fell, bein: P.st('#c8a478', .9), huf: P.st('#3a2e28', .6), hals: [.2, .1, .075, .06] }), { ku, ke, au, oh, st, stab, gr, mund } = V;
  const braun = st('#c8a478', .9), horn = st('#a89070', .6), kp = V.kopf;
  ku(kp, .09, fell, 0, 0, .02, .85, 1, 1.35); ku(kp, .06, braun, 0, -.03, .1, .85, .8, .9);
  [-1, 1].forEach(s => { au(kp, s * .045, .035, .085, .03, oh('#e8c860', .4)); ku(kp, .012, oh('#4a3a30', .5), s * .02, -.03, .155, 1, 1, .5);
    const h2 = ke(kp, .022, .13, horn, s * .035, .12, -.05); h2.rotation.x = -.7;
    const ohr = ku(kp, .05, fell, s * .1, .03, -.02, 1.2, .4, .6); ohr.rotation.z = s * .3; });
  const bart = ke(kp, .025, .09, st('#e8e0d0', .9), 0, -.12, .07); bart.rotation.x = Math.PI;
  mund(kp, 0, -.06, .14, .02);
  const sw = ke(V.schwanz, .025, .08, fell, 0, .03, 0); sw.rotation.x = -.4;
  V.g.userData.aktion = v => { const s = Math.sin(v * Math.PI); V.k.position.y = .3 * s; V.beine[0].rotation.x = V.beine[1].rotation.x = -.8 * s; V.beine[2].rotation.x = V.beine[3].rotation.x = .7 * s; V.hals.rotation.x = -.2 * s; };
  return V.g; }

/* ---------- Reh ---------- */
function thfReh(H){ const P = thfH(H), fell = P.st('#b4723c', .9), V = thfVier(H, { bw: .15, bh: .19, bl: .38, by: .55, br: .028, keule: 1, fell, huf: P.st('#2e221c', .6), hals: [.22, .14, .075, .055], dreh: .7 }), { ku, ke, au, oh, st, gr, mund } = V;
  const hell = st('#f4e8d6', .9), kp = V.kopf;
  ku(kp, .085, fell, 0, 0, .02, .85, .95, 1.35); ku(kp, .05, hell, 0, -.04, .08, .9, .7, 1); ku(kp, .02, oh('#1e1612', .3), 0, -.02, .14, 1.2, 1, .8);
  ku(V.rumpf, .07, hell, 0, -.02, -.33, 1.2, 1.2, .5); ku(V.hals, .055, hell, 0, .1, .1, 1, 1.2, .7);
  const ohren = [-1, 1].map(s => { au(kp, s * .045, .03, .075, .032); const o2 = gr(kp, s * .05, .07, -.02); o2.rotation.z = s * -.7; ku(o2, .05, fell, 0, .05, 0, .6, 1.3, .35); ku(o2, .03, oh('#f0d0c0', .7), 0, .05, .014, .6, 1.2, .3); return o2; });
  mund(kp, 0, -.07, .12, .018);
  const hy = V.hals.rotation.x;
  V.g.userData.aktion = v => { V.hals.rotation.x = hy - .35 * v; ohren.forEach((o2, i) => { o2.rotation.z = (i ? 1 : -1) * (.7 - .55 * v); }); };
  return V.g; }

/* ---------- Fuchs ---------- */
function thfFuchs(H){ const P = thfH(H), fell = P.st('#e0702a', .85), V = thfVier(H, { bw: .1, bh: .1, bl: .23, by: .27, br: .022, fell, bein: P.st('#3a2620', .8), hals: [.08, .07, .05], dreh: .6 }), { ku, ke, au, oh, st, gr, mund } = V;
  const weiss = st('#fbf6ee', .9), schwarz = oh('#1e1612', .3), kp = V.kopf;
  ku(V.rumpf, .07, weiss, 0, -.02, .17, .9, 1, .5);
  ku(kp, .085, fell, 0, 0, 0, 1.1, .9, 1);
  const sn = ke(kp, .045, .12, fell, 0, -.02, .1); sn.rotation.x = Math.PI / 2; ku(kp, .04, weiss, 0, -.04, .09, .9, .6, 1.4); ku(kp, .015, schwarz, 0, -.02, .16);
  [-1, 1].forEach(s => { ku(kp, .04, weiss, s * .05, -.03, .04, 1, .8, .8); au(kp, s * .036, .025, .07, .026, oh('#f0b030', .4));
    const o2 = ke(kp, .038, .08, fell, s * .055, .09, -.01); o2.rotation.z = s * -.3; ke(kp, .016, .03, st('#2e1e16', .8), s * .068 , .14, -.01).rotation.z = s * -.3; });
  mund(kp, 0, -.06, .1, .02);
  const sw = gr(V.schwanz); sw.rotation.x = .7; ku(sw, .075, fell, 0, -.03, -.17, .8, .8, 2.1); ku(sw, .05, weiss, 0, -.03, -.32, .9, .9, 1.1);
  V.g.userData.aktion = v => { kp.rotation.z = .45 * v; sw.rotation.y = Math.sin(v * Math.PI * 4) * .5; };
  return V.g; }

/* ---------- Wildschwein (freundlich) ---------- */
function thfWildschwein(H){ const P = thfH(H), fell = P.st('#6e4e36', .95), V = thfVier(H, { bw: .2, bh: .24, bl: .45, by: .45, br: .055, keule: 1, fell, bein: P.st('#4a3426', .95), huf: P.st('#2a1e18', .6), hals: [.02, .12, 0] }), { ku, ke, au, oh, st, zy, gr, mund } = V;
  const dunkel = st('#4a3426', .95), kp = V.kopf;
  for(let i = 0; i < 5; i++){ const b = ke(V.rumpf, .05, .1, dunkel, 0, .22 - i * .01 + (i < 2 ? .02 : 0), .3 - i * .14); b.rotation.x = -.5; }
  ku(kp, .16, fell, 0, 0, .02, .9, .9, 1.25);
  const nase = zy(kp, .055, .07, .14, dunkel, 0, -.06, .2); nase.rotation.x = Math.PI / 2 + .3; ku(kp, .05, st('#c08a80', .6), 0, -.1, .265, 1, 1, .4);
  [-1, 1].forEach(s => { au(kp, s * .06, .06, .14, .034); const o2 = ke(kp, .045, .09, fell, s * .09, .15, 0); o2.rotation.z = s * -.4;
    const z2 = ke(kp, .01, .04, st('#f6efe0', .4), s * .05, -.07, .22); z2.rotation.z = s * -.6; });
  mund(kp, 0, -.12, .19, .03);
  const sw = gr(V.schwanz); V.stab(sw, [0, 0, 0], [0, -.15, -.04], .012, dunkel); ku(sw, .025, dunkel, 0, -.16, -.04, .8, 1.4, .8);
  V.g.userData.aktion = v => { V.hals.rotation.x = .45 * v + Math.sin(v * Math.PI * 6) * .08 * v; sw.rotation.z = Math.sin(v * Math.PI * 5) * .4; };
  return V.g; }

/* ---------- Huhn ---------- */
function thfHuhn(H){ const P = thfH(H), { T, ku, ke, au, oh, st, zy, stab, gr } = P, g = new T.Group(), k = gr(g); k.rotation.y = .4;
  const fell = st('#c87a3a', .9), dunkel = st('#8a4a22', .9), rot = st('#e0302a', .6), gelb = st('#f0b02a', .5);
  [-1, 1].forEach(s => { stab(k, [s * .04, .14, 0], [s * .04, .015, .01], .009, gelb); ku(k, .028, gelb, s * .04, .01, .03, 1, .35, 1.4); });
  const oben = gr(k, 0, .14, 0);
  ku(oben, .13, fell, 0, .07, 0, .85, .85, 1.1);
  [-1, 1].forEach(s => ku(oben, .08, dunkel, s * .1, .08, -.02, .35, .7, 1.1));
  [[.0, .2, -.12, -.6], [.03, .17, -.14, -.9], [-.03, .17, -.14, -.9]].forEach(([x, y, z, r]) => { const f = ku(oben, .06, dunkel, x, y, z, .35, 1.3, .6); f.rotation.x = r; });
  const kp = gr(oben, 0, .21, .1); ku(kp, .07, fell, 0, 0, 0);
  [0, 1, 2].forEach(i => ku(kp, .022, rot, 0, .075 - Math.abs(i - 1) * .008, .02 - i * .025));
  ku(kp, .018, rot, 0, -.05, .065, .7, 1.4, .7);
  const sch = ke(kp, .02, .05, gelb, 0, -.01, .085); sch.rotation.x = Math.PI / 2;
  [-1, 1].forEach(s => au(kp, s * .033, .018, .052, .022));
  const korn = st('#e8c050', .5); [[.06, .2], [-.04, .23], [.02, .26]].forEach(([x, z]) => ku(k, .009, korn, x, .006, z, 1, .6, 1));
  g.userData.aktion = v => { oben.rotation.x = 1.15 * Math.abs(Math.sin(v * Math.PI * 2)); kp.rotation.x = -.3 * Math.abs(Math.sin(v * Math.PI * 2)); };
  return g; }

/* ---------- Kaninchen (Hauskaninchen, grau-weiß) ---------- */
function thfKaninchen(H){ const P = thfH(H), { T, ku, au, oh, st, gr, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .35;
  const grau = st('#9a9490', .95), weiss = st('#f6f2ec', .95), rosa = oh('#f2a2b0', .6);
  [-1, 1].forEach(s => { ku(k, .07, grau, s * .07, .055, -.03, .7, .8, 1.2); ku(k, .03, weiss, s * .06, .015, .06, 1, .6, 1.6); });
  const oben = gr(k, 0, .03, -.05);
  ku(oben, .12, grau, 0, .09, .03, 1, .95, 1.15); ku(oben, .085, weiss, 0, .08, .12, .9, 1, .6);
  [-1, 1].forEach(s => ku(oben, .025, weiss, s * .04, .03, .19, 1, .8, 1.3));
  const kp = gr(oben, 0, .22, .1); ku(kp, .085, grau, 0, 0, 0, 1.05, 1, 1); ku(kp, .05, weiss, 0, -.03, .055, 1.1, .7, .7);
  const nase = ku(kp, .014, rosa, 0, -.005, .088, 1.3, 1, 1);
  [-1, 1].forEach(s => { au(kp, s * .038, .025, .065, .026); const o2 = gr(kp, s * .035, .07, -.01); o2.rotation.z = s * -.2; ku(o2, .03, grau, 0, .06, 0, 1, 2.3, .5); ku(o2, .019, rosa, 0, .06, .011, 1, 2.3, .4); });
  mund(kp, 0, -.04, .08, .015);
  ku(oben, .04, weiss, 0, .02, -.1);
  g.userData.aktion = v => { oben.rotation.x = -.55 * v; kp.rotation.x = .45 * v; nase.scale.set(.014 * 1.3 * (1 + .3 * Math.abs(Math.sin(v * 20))), .014, .014); };
  return g; }

/* ---------- Igel ---------- */
function thfIgel(H){ const P = thfH(H), { T, G, ku, au, oh, st, gr, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .55;
  const stachelM = st('#6a4a32', .9), hell = st('#e8d2b0', .9);
  const koerper = gr(k, 0, .07, 0);
  const sp = H.netz(G.stachel, stachelM, 0, 0, -.02); sp.scale.set(.13, .12, .16); koerper.add(sp);
  ku(koerper, .14, stachelM, 0, 0, -.02, .9, .82, 1.1);
  ku(koerper, .1, hell, 0, -.02, .06, 1, .7, 1.2);
  const gesicht = gr(koerper, 0, -.01, .13); ku(gesicht, .07, hell, 0, 0, 0, .85, .75, 1.2); ku(gesicht, .016, oh('#1e1612', .3), 0, .005, .085);
  [-1, 1].forEach(s => { au(gesicht, s * .03, .035, .045, .018); ku(k, .02, hell, s * .07, .012, .08, 1, .6, 1.3); });
  mund(gesicht, 0, -.025, .07, .014);
  g.userData.aktion = v => { gesicht.scale.setScalar(1 - .85 * v); gesicht.position.z = .13 - .07 * v; koerper.scale.set(1, 1 + .22 * v, 1 - .2 * v); koerper.position.y = .07 + .02 * v; };
  return g; }

/* ---------- Eichhörnchen mit Nuss ---------- */
function thfEichhoernchen(H){ const P = thfH(H), { T, ku, ke, au, oh, st, gr, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .3;
  const fell = st('#c0602a', .9), hell = st('#f4e2c8', .9), nussM = st('#9a6a3a', .7);
  ku(k, .085, fell, 0, .1, 0, 1, 1.25, .9); ku(k, .055, hell, 0, .1, .055, 1, 1.2, .5);
  [-1, 1].forEach(s => { ku(k, .05, fell, s * .06, .05, .01, .8, .8, 1.1); ku(k, .022, fell, s * .05, .01, .07, 1, .5, 1.6); });
  const kp = gr(k, 0, .235, .03); ku(kp, .068, fell, 0, 0, 0, 1, .95, 1); ku(kp, .035, hell, 0, -.025, .045, 1.2, .8, .8); ku(kp, .01, oh('#2a1a14', .3), 0, -.005, .07);
  [-1, 1].forEach(s => { au(kp, s * .03, .02, .05, .022); const o2 = ke(kp, .018, .05, fell, s * .04, .07, -.01); o2.rotation.z = s * -.25; ke(kp, .008, .03, st('#8a3a1a', .9), s * .05, .1, -.01).rotation.z = s * -.3; });
  mund(kp, 0, -.035, .06, .01);
  const nuss = gr(k, 0, .16, .085); ku(nuss, .022, nussM, 0, 0, 0, 1, 1.2, 1); ku(nuss, .023, st('#6a4422', .9), 0, .018, 0, 1, .5, 1);
  [-1, 1].forEach(s => ku(nuss, .016, fell, s * .022, -.005, -.005));
  const sw = gr(k, 0, .04, -.07);
  [[0, .06, -.07, .065], [0, .17, -.12, .08], [0, .29, -.1, .08], [0, .36, -.02, .06]].forEach(([x, y, z, r]) => ku(sw, r, fell, x, y, z, .7, 1, 1));
  g.userData.aktion = v => { const q = Math.min(1, v * 2); nuss.position.set(0, .16 + .045 * q, .085 + .02 * q); kp.rotation.x = .12 * q + Math.sin(v * Math.PI * 8) * .06 * q; sw.rotation.x = Math.sin(v * Math.PI * 4) * .2; };
  return g; }

/* ---------- Frosch ---------- */
function thfFrosch(H){ const P = thfH(H), { T, ku, au, oh, st, gr, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .2;
  const gruen = st('#5ab04a', .6), hell = st('#d8eaa0', .7), dunkel = st('#3a8a3a', .6);
  const hinten = [-1, 1].map(s => { const b = gr(k, s * .08, .05, -.04); ku(b, .055, gruen, 0, 0, 0, .7, .65, 1.3); ku(b, .035, dunkel, s * .01, -.04, .07, 1.1, .3, 1.5); return b; });
  ku(k, .11, gruen, 0, .09, 0, 1.1, .75, 1.05); ku(k, .085, hell, 0, .07, .04, 1, .7, 1);
  [-1, 1].forEach(s => { P.stab(k, [s * .06, .07, .07], [s * .07, .01, .1], .014, gruen); ku(k, .025, dunkel, s * .07, .008, .11, 1.2, .3, 1);
    ku(k, .045, gruen, s * .05, .165, .05); au(k, s * .05, .175, .08, .033); });
  mund(k, 0, .08, .112, .06, oh('#8a2a2a', .6));
  [[.04, .14, -.04], [-.05, .13, -.06]].forEach(([x, y, z]) => ku(k, .018, dunkel, x, y, z, 1, .4, 1));
  g.userData.aktion = v => { const s = Math.sin(v * Math.PI); k.position.y = .35 * s; hinten.forEach(b => { b.rotation.x = 1.1 * s; b.scale.z = 1 + .5 * s; }); };
  return g; }

/* ---------- Schnecke ---------- */
function thfSchnecke(H){ const P = thfH(H), { T, ku, au, oh, st, stab, gr, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .95;
  const haut = st('#c8b48a', .55), haus = st('#c8762e', .6), haus2 = st('#f0b45a', .6);
  const leib = gr(k, 0, 0, 0);
  ku(leib, .05, haut, 0, .03, .02, .9, .6, 3); const kopf = gr(leib, 0, .03, .12);
  stab(kopf, [0, 0, 0], [0, .07, .03], .03, haut); ku(kopf, .035, haut, 0, .08, .04);
  const fuehler = [-1, 1].map(s => { const f = gr(kopf, s * .015, .1, .04); stab(f, [0, 0, 0], [s * .02, .07, .01], .006, haut); au(f, s * .02, .075, .01, .016); return f; });
  mund(kopf, 0, .07, .075, .012);
  const geo1 = new T.TorusGeometry(.065, .045, 10, 20), geo2 = new T.TorusGeometry(.03, .022, 8, 16);
  const h1 = H.netz(geo1, haus, 0, .12, -.04); h1.rotation.y = Math.PI / 2; k.add(h1);
  const h2 = H.netz(geo2, haus2, .03, .13, -.035); h2.rotation.y = Math.PI / 2; k.add(h2);
  ku(k, .02, haus, .045, .135, -.035);
  g.scale.setScalar(1.3);
  g.userData.aktion = v => { leib.scale.z = 1 - .55 * v; leib.position.z = -.05 * v; kopf.scale.setScalar(1 - .9 * v); fuehler.forEach(f => f.scale.y = 1 - v); };
  return g; }

/* ---------- Käfer, groß gebaut (eine kleine Fee kann darauf reiten): Marienkäfer und Maikäfer ---------- */
function thfKaefer(H, mai){ const P = thfH(H), { T, G, ku, ke, au, oh, st, stab, gr, durch, mund } = P, g = new T.Group(), k = gr(g); k.rotation.y = .5;
  const decke = st(mai ? '#9a5a2a' : '#e0281e', .35), schwarz = st('#1e1a1a', .5), beinM = mai ? st('#6a3a1e', .6) : schwarz;
  const by = .11, a = .21, b = .17, c = .28;
  ku(k, 1, schwarz, 0, by, -.02, .19, .07, .27);
  if(mai){ const spitze = ke(k, .06, .12, schwarz, 0, by, -.32); spitze.rotation.x = -Math.PI / 2;
    for(let i = 0; i < 4; i++) [-1, 1].forEach(s => ku(k, .028, oh('#f6f2ea', .6), s * .17, by + .01, .12 - i * .08, .4, .7, 1)); }
  /* sechs Beine */
  [-1, 1].forEach(s => [.14, 0, -.14].forEach((z, i) => { stab(k, [s * .12, by, z], [s * .24, by * .55, z + (i - 1) * .06], .012, beinM); stab(k, [s * .24, by * .55, z + (i - 1) * .06], [s * .27, 0, z + (i - 1) * .09], .01, beinM); }));
  /* Halsschild und Kopf */
  ku(k, 1, schwarz, 0, by + .03, .24, .14, .1, .08);
  if(!mai) [-1, 1].forEach(s => ku(k, .035, oh('#ffffff', .5), s * .08, by + .08, .27, 1, .6, .8));
  const kp = gr(k, 0, by + .03, .32); ku(kp, .08, schwarz, 0, 0, 0, 1.05, .8, .8);
  [-1, 1].forEach(s => { au(kp, s * .04, .02, .05, .03);
    const f = gr(kp, s * .03, .05, .04); stab(f, [0, 0, 0], [s * .05, .1, .06], .006, beinM);
    if(mai) for(let i = 0; i < 5; i++){ const bl = ku(f, .03, beinM, s * (.05 + .005 * i), .1 + i * .008, .06 + (i - 2) * .012, .2, 1, .35); bl.rotation.z = s * (-.6 + i * .3); }
    else ku(f, .015, schwarz, s * .05, .1, .06); });
  mund(kp, 0, -.025, .062, .018, oh('#d8d0c8', .6));
  /* Flügeldecken: zwei halbe Kuppeln mit Drehpunkt an der Naht */
  const deckel = [-1, 1].map(s => { const d = gr(k, 0, by + b, -.02); const m = H.netz(s < 0 ? G.dl : G.dr, decke, 0, -b, 0); m.scale.set(a, b, c); d.add(m);
    if(!mai) [[.45, .7, .45], [.6, .45, -.2], [.35, .6, -.65], [.85, .3, .25]].forEach(([dx, dy, dz]) => { const n = new T.Vector3(dx, dy, dz).normalize(), q = new T.Vector3(n.x * a, n.y * b, n.z * c), nn = new T.Vector3(n.x / a, n.y / b, n.z / c).normalize();
      const fl = H.netz(G.kug, schwarz, s * q.x, q.y - b, q.z, false); fl.scale.set(.04, .04, .012); fl.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(s * nn.x, nn.y, nn.z)); d.add(fl); });
    if(mai) [.35, .7].forEach(t => { const r2 = H.netz(G.kug, st('#7a4420', .5), s * a * t, Math.sqrt(1 - t * t) * b * .98 - b, 0, false); r2.scale.set(.008, .012, c * .9 * Math.sqrt(1 - t * t)); d.add(r2); });
    return d; });
  if(!mai) ku(k, .02, schwarz, 0, by + b - .005, .2);
  const fluegel = [-1, 1].map(s => { const f = gr(k, s * .05, by + .14, -.05); f.visible = false; const m = ku(f, .14, durch('#e8f0f8', .55), s * .12, 0, -.12, 1, .06, 1.5); m.rotation.y = s * -.35; return f; });
  g.userData.aktion = v => { deckel.forEach((d, i) => { d.rotation.z = (i ? 1 : -1) * 1.1 * v; d.rotation.x = -.25 * v; }); fluegel.forEach((f, i) => { f.visible = v > .05; f.scale.setScalar(Math.max(.01, v)); f.rotation.z = (i ? 1 : -1) * (.3 + Math.sin(v * Math.PI * 8) * .25) * v; }); };
  return g; }

/* ---------- Schmetterling auf einer Blume ---------- */
function thfBlume(P, p, hoehe, farbe){ const { ku, stab, st } = P, gruen = st('#4a9a3a', .7);
  stab(p, [0, 0, 0], [0, hoehe, 0], .01, gruen); [-1, 1].forEach(s => { const b = ku(p, .05, gruen, s * .035, hoehe * .35, 0, .7, .2, .35); b.rotation.z = s * .5; });
  ku(p, .035, st('#f0c030', .6), 0, hoehe + .01, 0, 1, .6, 1);
  for(let i = 0; i < 6; i++){ const w = i / 6 * Math.PI * 2, bl = ku(p, .04, st(farbe, .7), Math.cos(w) * .05, hoehe, Math.sin(w) * .05, 1, .25, .55); bl.rotation.y = -w; } }
function thfSchmetterling(H){ const P = thfH(H), { T, ku, au, oh, st, stab, gr } = P, g = new T.Group();
  thfBlume(P, g, .42, '#f080b0');
  const sm = gr(g, 0, .5, .0); sm.rotation.x = -1.35;
  const koerper = st('#3a2a22', .7), fluegel = st('#f08a2a', .6), rand = st('#2a1e1a', .6);
  ku(sm, .018, koerper, 0, 0, 0, 1, 1, 4); const kp = gr(sm, 0, 0, .085); ku(kp, .024, koerper, 0, 0, 0);
  [-1, 1].forEach(s => { au(kp, s * .012, .012, .016, .009); const f = gr(kp, s * .008, .015, .01); stab(f, [0, 0, 0], [s * .03, .02, .07], .002, koerper); ku(f, .006, koerper, s * .03, .02, .07); });
  const fl = [-1, 1].map(s => { const f = gr(sm, s * .01, 0, 0);
    const v1 = ku(f, .1, fluegel, s * .095, 0, .04, 1, .05, .7); v1.rotation.y = s * .45;
    const h1 = ku(f, .075, fluegel, s * .07, -.002, -.05, 1, .05, .8); h1.rotation.y = s * -.4;
    ku(f, .026, oh('#3a6ad0', .5), s * .13, .006, .06, 1, .2, 1); ku(f, .012, oh('#ffffff', .5), s * .13, .008, .06, 1, .2, 1);
    ku(f, .02, rand, s * .17, .004, .09, 1, .2, 1); return f; });
  const ruhe = .45;
  fl.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * ruhe; });
  g.userData.aktion = v => { const w = ruhe + 1.0 * Math.abs(Math.sin(v * Math.PI * 4)); fl.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * w; }); sm.position.y = .5 + .3 * v; };
  return g; }

/* ---------- Biene (schwebt) ---------- */
function thfBiene(H){ const P = thfH(H), { T, G, ku, ke, au, oh, st, stab, gr, durch, mund } = P, g = new T.Group(), b = gr(g, 0, .5, 0); b.rotation.y = .5;
  const ring = P.bild(64, 128, (c, w, h) => { c.fillStyle = '#f6c21e'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1e16'; [.3, .5, .7, .88].forEach(t => c.fillRect(0, h * t, w, h * .1)); });
  const schwarz = st('#2a1e16', .6);
  const hl = H.netz(G.kug, ring, 0, 0, -.06); hl.scale.set(.055, .085, .055); hl.rotation.x = -Math.PI / 2; b.add(hl);
  ke(b, .015, .03, schwarz, 0, 0, -.15).rotation.x = -Math.PI / 2;
  ku(b, .042, st('#e0a030', .95), 0, .005, .025);
  const kp = gr(b, 0, .01, .075); ku(kp, .04, schwarz, 0, 0, 0, 1.05, 1, .9);
  [-1, 1].forEach(s => { au(kp, s * .018, .01, .028, .015); const f = gr(kp, s * .012, .03, .02); stab(f, [0, 0, 0], [s * .025, .045, .03], .003, schwarz); ku(f, .007, schwarz, s * .025, .045, .03);
    [.01, .03, .05].forEach(z => stab(b, [s * .02, -.025, z], [s * .045, -.07, z + .01], .004, schwarz)); });
  mund(kp, 0, -.012, .036, .01, oh('#c84a3a', .6));
  const fl = [-1, 1].map(s => { const f = gr(b, s * .02, .04, .02); const m = ku(f, .06, durch('#e8f4ff', .6), s * .055, .01, -.02, 1, .08, .55); m.rotation.y = s * .4; f.rotation.z = s * .35; return f; });
  g.userData.aktion = v => { const w = v * Math.PI * 2; b.position.set(.3 * Math.sin(w), .5 + .1 * Math.sin(w * 2), .25 * (1 - Math.cos(w))); b.rotation.y = .5 + w; fl.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * (.35 + .5 * Math.abs(Math.sin(v * 60))); }); };
  return g; }

/* ---------- Fliege (sitzt) ---------- */
function thfFliege(H){ const P = thfH(H), { T, ku, au, oh, st, stab, gr, durch } = P, g = new T.Group(), b = gr(g, 0, .055, 0); b.rotation.y = .6;
  const grau = st('#4a4a52', .5), dunkel = st('#2a2a30', .6), rot = oh('#c8281e', .3);
  ku(b, .05, grau, 0, 0, -.04, .9, .75, 1.3); ku(b, .038, dunkel, 0, .005, .03);
  const kp = gr(b, 0, .005, .07); ku(kp, .03, dunkel, 0, 0, 0);
  [-1, 1].forEach(s => { ku(kp, .026, rot, s * .025, .008, .01, .8, 1, .9); ku(kp, .009, oh('#ffffff', .3), s * .03, .018, .032);
    [.04, .02, -.01].forEach((z, i) => { stab(b, [s * .025, -.015, z], [s * .07, .0, z + (i - 1) * .03], .004, dunkel); stab(b, [s * .07, 0, z + (i - 1) * .03], [s * .085, -.055, z + (i - 1) * .045], .0035, dunkel); }); });
  const fl = [-1, 1].map(s => { const f = gr(b, s * .015, .03, .02); const m = ku(f, .07, durch('#dfe8f2', .55), s * .025, .005, -.06, .45, .06, 1); m.rotation.y = s * -.35; return f; });
  g.userData.aktion = v => { b.position.y = .055 + .35 * v; b.position.x = .1 * Math.sin(v * Math.PI * 3) * v; fl.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * .9 * v * Math.abs(Math.sin(v * 50)); f.rotation.y = (i ? 1 : -1) * .6 * v; }); };
  return g; }

/* ---------- Wellensittich auf einer Sitzstange ---------- */
function thfWellensittich(H){ const P = thfH(H), { T, ku, ke, au, oh, st, stab, zy, gr } = P, g = new T.Group();
  const holz = st('#a87a4a', .7); zy(g, .1, .1, .03, holz, 0, .015, 0); stab(g, [0, .03, 0], [0, .36, 0], .014, holz); stab(g, [-.13, .36, 0], [.13, .36, 0], .012, holz);
  const wellen = P.bild(128, 128, (c, w, h) => { c.fillStyle = '#7ac83a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1e2a12'; c.lineWidth = 5; for(let y = 10; y < h; y += 22){ c.beginPath(); for(let x = 0; x <= w; x += 16) c.arc(x + 8, y, 8, Math.PI, 0); c.stroke(); } });
  const kopfW = P.bild(128, 64, (c, w, h) => { c.fillStyle = '#f6e23a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1e2a12'; c.lineWidth = 3; for(let y = 8; y < h * .55; y += 9){ c.beginPath(); c.moveTo(0, y); for(let x = 0; x <= w * .35; x += 6) c.lineTo(x, y + (x % 12 ? 3 : 0)); c.stroke(); c.beginPath(); c.moveTo(w * .65, y); for(let x = w * .65; x <= w; x += 6) c.lineTo(x, y + (x % 12 ? 3 : 0)); c.stroke(); } });
  const v2 = gr(g, 0, .38, 0); v2.rotation.y = .25;
  const gruen = st('#6ac83a', .6), gelb = st('#f6e23a', .7);
  ku(v2, .055, gruen, 0, .08, .0, .95, 1.2, .9);
  [-1, 1].forEach(s => { const f = ku(v2, .01, st('#8a8a9a', .6), s * .02, .006, .02, 1, 1, 1.6); });
  const sw = ke(v2, .025, .16, st('#2a6aa0', .6), 0, -.01, -.07); sw.rotation.x = -2.6;
  const fl = [-1, 1].map(s => { const f = gr(v2, s * .045, .12, -.01); const m = H.netz(P.G.kug, wellen, 0, -.04, -.02); m.scale.set(.018, .055, .045); m.rotation.x = .3; f.add(m); return f; });
  const kp = gr(v2, 0, .17, .01); const km = H.netz(P.G.kug, kopfW, 0, 0, 0); km.scale.set(.045, .045, .045); km.rotation.y = Math.PI; kp.add(km);
  ku(kp, .035, gelb, 0, -.012, .022, 1, .9, .8);
  const sch = ke(kp, .012, .026, st('#e8d8b0', .5), 0, -.008, .052); sch.rotation.x = 2.2; ku(kp, .01, oh('#4a6ad8', .5), 0, .008, .046, 1.3, .8, 1);
  [-1, 1].forEach(s => { au(kp, s * .022, .012, .03, .012); ku(kp, .008, oh('#6a5ad0', .5), s * .028, -.02, .03); });
  const y0 = v2.position.y;
  g.userData.aktion = v => { fl.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * 1.3 * Math.abs(Math.sin(v * Math.PI * 4)); }); v2.position.y = y0 + .02 * Math.abs(Math.sin(v * Math.PI * 4)); kp.rotation.z = .3 * Math.sin(v * Math.PI * 2); };
  return g; }

/* ---------- Vogel (Amsel) ---------- */
function thfVogel(H){ const P = thfH(H), { T, ku, ke, au, oh, st, stab, gr } = P, g = new T.Group(), b = gr(g); b.rotation.y = .5;
  const schwarz = st('#26221e', .55), orange = st('#f09a1e', .45), beinM = st('#5a4232', .7);
  [-1, 1].forEach(s => { stab(b, [s * .025, .075, 0], [s * .025, .005, .015], .006, beinM); ku(b, .015, beinM, s * .025, .004, .03, 1, .3, 1.6); });
  const oben = gr(b, 0, .07, 0);
  ku(oben, .07, schwarz, 0, .04, -.01, .85, .85, 1.3);
  const sw = ku(oben, .05, schwarz, 0, .06, -.13, .5, .15, 1.5); sw.rotation.x = -.45;
  const fl = [-1, 1].map(s => { const f = gr(oben, s * .05, .075, .02); const m = ku(f, .055, schwarz, s * .005, -.02, -.04, .25, .6, 1.3); m.rotation.x = .3; return f; });
  const kp = gr(oben, 0, .115, .055); ku(kp, .045, schwarz, 0, 0, 0);
  const sch = ke(kp, .014, .045, orange, 0, -.005, .06); sch.rotation.x = Math.PI / 2;
  [-1, 1].forEach(s => { au(kp, s * .022, .012, .032, .017); ku(kp, .02, oh('#f0b030', .5), s * .022, .012, .028, 1, 1, .4); });
  g.userData.aktion = v => { const s = Math.abs(Math.sin(v * Math.PI * 4)); fl.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * 1.4 * s; }); oben.position.y = .07 + .06 * Math.sin(v * Math.PI); b.position.y = .06 * Math.sin(v * Math.PI); };
  return g; }

TEILE.hund = { art: 'tier', text: 'Hund mit rotem Halsband', aktion: 'Der Hund wedelt mit dem Schwanz und hebt eine Pfote', bauen: H => thfHund(H) };
TEILE.katze = { art: 'tier', text: 'Katze (rot getigert)', aktion: 'Die Katze macht einen Buckel und stellt den Schwanz hoch', bauen: H => thfKatze(H) };
TEILE.pferd = { art: 'tier', text: 'Pferd (braun, groß)', aktion: 'Das Pferd hebt den Kopf und scharrt mit dem Huf', bauen: H => thfPferd(H, false) };
TEILE.pony = { art: 'tier', text: 'Pony (braun, mit heller Mähne)', aktion: 'Das Pony schüttelt die Mähne und hebt einen Huf', bauen: H => thfPferd(H, true) };
TEILE.kuh = { art: 'tier', text: 'Kuh (schwarz-weiß gefleckt, mit Glocke)', aktion: 'Die Kuh hebt den Kopf, muht und schwingt den Schwanz', bauen: H => thfKuh(H) };
TEILE.schwein = { art: 'tier', text: 'Schwein (rosa, mit Ringelschwanz)', aktion: 'Das Schwein hebt den Rüssel und dreht den Ringelschwanz', bauen: H => thfSchwein(H) };
TEILE.huhn = { art: 'tier', text: 'Huhn (braun, mit rotem Kamm)', aktion: 'Das Huhn pickt Körner', bauen: H => thfHuhn(H) };
TEILE.schaf = { art: 'tier', text: 'Schaf mit dicker Wolle', aktion: 'Das Schaf hebt den Kopf und wackelt mit den Ohren', bauen: H => thfSchaf(H) };
TEILE.ziege = { art: 'tier', text: 'Ziege mit Bart und Hörnchen', aktion: 'Die Ziege macht einen Bocksprung', bauen: H => thfZiege(H) };
TEILE.kaninchen = { art: 'tier', text: 'Kaninchen (grau-weiß, Haustier)', aktion: 'Das Kaninchen macht Männchen und schnuppert', bauen: H => thfKaninchen(H) };
TEILE.wellensittich = { art: 'tier', text: 'Wellensittich auf einer Sitzstange', aktion: 'Der Wellensittich schlägt mit den Flügeln', bauen: H => thfWellensittich(H) };
TEILE.vogel = { art: 'tier', text: 'kleiner Vogel (Amsel)', aktion: 'Der Vogel schlägt mit den Flügeln und hüpft', bauen: H => thfVogel(H) };
TEILE.igel = { art: 'tier', text: 'Igel', aktion: 'Der Igel rollt sich zu einer Stachelkugel ein', bauen: H => thfIgel(H) };
TEILE.fuchs = { art: 'tier', text: 'Fuchs', aktion: 'Der Fuchs legt den Kopf schief und wedelt mit dem Schwanz', bauen: H => thfFuchs(H) };
TEILE.reh = { art: 'tier', text: 'Reh', aktion: 'Das Reh hebt den Kopf und stellt die Ohren auf', bauen: H => thfReh(H) };
TEILE.wildschwein = { art: 'tier', text: 'Wildschwein (freundlich)', aktion: 'Das Wildschwein wühlt mit dem Rüssel im Boden', bauen: H => thfWildschwein(H) };
TEILE.eichhoernchen = { art: 'tier', text: 'Eichhörnchen mit Nuss', aktion: 'Das Eichhörnchen knabbert an der Nuss', bauen: H => thfEichhoernchen(H) };
TEILE.frosch = { art: 'tier', text: 'Frosch', aktion: 'Der Frosch springt hoch', bauen: H => thfFrosch(H) };
TEILE.schnecke = { art: 'tier', text: 'Schnecke mit Haus', aktion: 'Die Schnecke zieht sich in ihr Haus zurück', bauen: H => thfSchnecke(H) };
TEILE.marienkaefer = { art: 'tier', text: 'Marienkäfer, groß gebaut (ca. 0,6 m lang, eine winzige Fee kann darauf reiten)', aktion: 'Der Marienkäfer klappt die Flügeldecken auf', bauen: H => thfKaefer(H, false) };
TEILE.maikaefer = { art: 'tier', text: 'Maikäfer, groß gebaut (ca. 0,6 m lang, eine winzige Fee kann darauf reiten)', aktion: 'Der Maikäfer klappt die Flügeldecken auf', bauen: H => thfKaefer(H, true) };
TEILE.schmetterling = { art: 'tier', text: 'Schmetterling auf einer Blume (gut sichtbar groß)', aktion: 'Der Schmetterling schlägt mit den Flügeln und fliegt auf', bauen: H => thfSchmetterling(H) };
TEILE.biene = { art: 'tier', text: 'Biene, fliegt (gut sichtbar groß)', aktion: 'Die Biene summt im Kreis', bauen: H => thfBiene(H) };
TEILE.fliege = { art: 'tier', text: 'Fliege (gut sichtbar groß)', aktion: 'Die Fliege fliegt brummend auf', bauen: H => thfFliege(H) };

/* ===================== TEILE: TIERE AUS ALLER WELT =====================
   Zoo-, Meeres- und Vogeltiere im Zeichentrick-Stil: aus Kugeln, Zylindern und Kegeln, große Augen, freundlich.
   Jedes Tier steht auf y = 0 und schaut nach +z; Wassertiere schweben mit der Körpermitte etwa 0,6 m über dem Boden.
   Jedes Tier hat eine eigene Bewegung für die Lasche (userData.aktion, v = 0 ist Ruhestellung).
   Geometrien und Stoffe werden je Szene nur einmal angelegt (twlH). Alle Hilfsfunktionen dieser Datei beginnen mit twl. */
function twlH(H){ if(H.twlCache) return H.twlCache; const T = H.T, geo = {}, st = {};
  const G = (k, f) => geo[k] || (geo[k] = f());
  const ohneU = m => { m.userData.ohneUmriss = true; m.userData.outlineParameters = { visible: false }; return m; };
  const F = (c, r) => { const k = 'f' + c + r; return st[k] || (st[k] = H.farbe(c, r === undefined ? .8 : r)); };
  const O = (c, r) => { const k = 'o' + c + r; return st[k] || (st[k] = ohneU(H.farbe(c, r === undefined ? .6 : r))); };
  const Bild = (k, malen) => st[k] || (st[k] = (() => { const m = H.farbe('#ffffff', .85, { map: H.leinwand(256, 256, malen) }); m.userData.bildBehalten = true; return m; })());
  const Y = new T.Vector3(0, 1, 0);
  /* P: Gruppe mit Drehpunkt; K: Kugel (Radius r, Streckung sx/sy/sz); S: Stab von Punkt a nach b; C: Kegel; A: Auge; M: Lächeln; Rohr: gebogener Schlauch */
  const P = (p, x, y, z) => { const q = new T.Group(); q.position.set(x || 0, y || 0, z || 0); p.add(q); return q; };
  const K = (p, r, m, x, y, z, sx, sy, sz) => { const n = H.netz(G('k', () => new T.SphereGeometry(1, 20, 14)), m, x, y, z); n.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); p.add(n); return n; };
  const Halb = (p, r, m, x, y, z, sx, sy, sz) => { const n = H.netz(G('h', () => new T.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2)), m, x, y, z); n.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); p.add(n); return n; };
  const S = (p, r1, r2, a, b, m) => { const q = Math.round(r2 / r1 * 20) / 20, A2 = new T.Vector3(a[0], a[1], a[2]), B2 = new T.Vector3(b[0], b[1], b[2]), d = B2.clone().sub(A2), l = d.length();
    const n = H.netz(G('z' + q, () => new T.CylinderGeometry(q, 1, 1, 12)), m); n.scale.set(r1, l, r1); n.position.copy(A2).add(B2).multiplyScalar(.5); n.quaternion.setFromUnitVectors(Y, d.normalize()); p.add(n); return n; };
  const C = (p, r, h, m, x, y, z, rx, sx) => { const n = H.netz(G('c', () => new T.ConeGeometry(1, 1, 12)), m, x, y, z); n.scale.set(r * (sx || 1), h, r); n.rotation.x = rx || 0; p.add(n); return n; };
  const weiss = O('#ffffff', .4), schwarz = O('#16110d', .25), glanz = ohneU(H.leuchtend('#ffffff'));
  const A = (p, x, y, z, r, iris) => { K(p, r, iris || weiss, x, y, z, 1, 1, .6); K(p, r * .58, schwarz, x, y, z + r * .36, 1, 1, .5); K(p, r * .2, glanz, x + r * .2, y + r * .24, z + r * .6); };
  const M = (p, r, m, x, y, z, bogen) => { const b = bogen || 2.2, n = H.netz(G('m' + b, () => new T.TorusGeometry(1, .2, 6, 14, b)), m, x, y, z, false); n.scale.setScalar(r); n.rotation.z = -Math.PI / 2 - b / 2; p.add(n); return n; };
  const Rohr = (p, k, punkte, r, m, x, y, z) => { const n = H.netz(G('r' + k, () => new T.TubeGeometry(new T.CatmullRomCurve3(punkte.map(q => new T.Vector3(q[0], q[1], q[2]))), 24, r, 8)), m, x, y, z); p.add(n); return n; };
  return (H.twlCache = { T, F, O, Bild, P, K, Halb, S, C, A, M, Rohr }); }
/* lange Tiere schräg stellen, damit man sie von der Seite erkennt (Kopf zeigt nach vorn rechts) */
function twlSchraeg(H, g, w){ const a = new H.T.Group(); g.rotation.y = w; a.add(g); a.userData.aktion = g.userData.aktion; return a; }

/* ---------- Savanne und Zoo ---------- */
function twlGiraffe(H){ const { T, F, Bild, P, K, S, A, M } = twlH(H), g = new T.Group();
  const fleck = Bild('giraffe', (c, w, h) => { c.fillStyle = '#f6dca0'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#c0702e'; c.lineWidth = 7; c.lineJoin = 'round'; const z = H.zufall;
    for(let i = 0; i < 6; i++) for(let j = 0; j < 6; j++){ const x = i * 43 + 6 + z() * 5, y = j * 43 + 6 + z() * 5, s = 28 + z() * 5;
      c.beginPath(); c.moveTo(x + 6, y); c.lineTo(x + s, y + z() * 5); c.lineTo(x + s - z() * 4, y + s); c.lineTo(x + z() * 5, y + s - 3); c.lineTo(x, y + 8); c.closePath(); c.fill(); c.stroke(); } });
  const schnauze = F('#ecca94', .85), huf = F('#4a3424', .6), horn = F('#8a6038', .8), dunkel = F('#4a3020', .6), maehne = F('#a85a26', .9);
  K(g, .45, fleck, 0, 2.05, 0, .95, 1, 1.9);
  [-1, 1].forEach(s => [.55, -.6].forEach(zz => { S(g, .085, .06, [s * .22, 1.85, zz], [s * .24, .1, zz + .04], fleck); K(g, .075, huf, s * .24, .06, zz + .05, 1, .8, 1.15); }));
  const hals = P(g, 0, 2.3, .62); S(hals, .17, .1, [0, 0, 0], [0, 1.6, .55], fleck); S(hals, .04, .03, [0, .2, -.08], [0, 1.49, .36], maehne);
  const kopf = P(hals, 0, 1.65, .6); K(kopf, .17, fleck, 0, 0, 0, 1, 1, 1.3); K(kopf, .13, schnauze, 0, -.06, .25, .9, .85, 1.1);
  [-1, 1].forEach(s => { A(kopf, s * .12, .06, .13, .06); K(kopf, .018, dunkel, s * .045, -.01, .37);
    const ohr = K(kopf, .06, schnauze, s * .17, .08, -.06, 1.5, .5, .8); ohr.rotation.z = s * .4;
    S(kopf, .028, .024, [s * .06, .12, -.05], [s * .08, .3, -.08], horn); K(kopf, .04, dunkel, s * .08, .31, -.08); });
  M(kopf, .05, dunkel, 0, -.12, .37);
  S(g, .025, .02, [0, 2.15, -.8], [0, 1.45, -1.0], fleck); K(g, .06, dunkel, 0, 1.4, -1.02, .8, 1.4, .8);
  g.userData.aktion = v => { hals.rotation.x = v * 1.15; kopf.rotation.x = -v * .7; };
  return g; }

function twlElefant(H){ const { T, F, O, P, K, S, A } = twlH(H), g = new T.Group(), grau = F('#7a8290', .9), rosa = O('#eaaab4', .7), zeh = F('#efe8dc', .6), dunkel = O('#4a4450', .6);
  K(g, .85, grau, 0, 1.65, -.15, 1, .95, 1.4);
  [-1, 1].forEach(s => [.5, -.85].forEach(zz => S(g, .27, .25, [s * .42, 1.4, zz], [s * .44, 0, zz], grau)));
  [-1, 1].forEach(s => [-1, 0, 1].forEach(i => K(g, .055, zeh, s * .44 + i * .11, .07, .5 + Math.sqrt(.0625 - i * i * .0121) - .01, 1, .8, .6)));
  const kopf = P(g, 0, 2.05, 1.0); K(kopf, .55, grau, 0, 0, 0, 1, .95, .95);
  const ohren = [-1, 1].map(s => { const o = P(kopf, s * .42, .02, -.08); K(o, .5, grau, s * .3, -.05, 0, 1, 1.15, .14); K(o, .38, rosa, s * .3, -.07, .05, 1, 1.15, .08); A(kopf, s * .22, .1, .46, .075);
    S(kopf, .05, .012, [s * .17, -.3, .4], [s * .22, -.42, .68], zeh); return o; });
  const ruhe = [-.2, -.05, -.1, -.35], hoch = [.35, .6, .7, .7], seg = []; let r = P(kopf, 0, -.18, .45);
  [.17, .14, .11, .085].forEach((rad, i) => { if(i) r = P(r, 0, -.33, 0); K(r, rad, grau, 0, 0, 0); S(r, rad, rad * .85, [0, 0, 0], [0, -.34, 0], grau); r.rotation.x = ruhe[i]; seg.push(r); });
  K(r, .075, dunkel, 0, -.34, 0, 1, .35, 1);
  S(g, .04, .03, [0, 1.9, -1.3], [0, 1.2, -1.45], grau); K(g, .06, dunkel, 0, 1.15, -1.47, .8, 1.4, .8);
  g.userData.aktion = v => { seg.forEach((q, i) => { q.rotation.x = ruhe[i] - v * hoch[i]; }); ohren.forEach((o, i) => { o.rotation.y = (i ? -1 : 1) * v * .45; }); kopf.rotation.x = -v * .15; };
  g.scale.setScalar(1.06); return g; }

function twlLoewe(H){ const { T, F, O, P, K, S, A, M } = twlH(H), g = new T.Group(), fell = F('#e6aa4a', .9), maehne = F('#a8562a', .95), hell = F('#f8e2b4', .9), nase = F('#5a3426', .5), rot = O('#8a2a36', .6);
  K(g, .32, fell, 0, .68, -.1, .95, .95, 2.0);
  [-1, 1].forEach(s => [.38, -.58].forEach(zz => { S(g, .09, .08, [s * .17, .6, zz], [s * .18, .06, zz], fell); K(g, .1, fell, s * .18, .06, zz + .04, 1, .6, 1.3); }));
  const kopf = P(g, 0, .98, .58); K(kopf, .36, maehne, 0, 0, -.08, 1, 1, .7);
  for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2; K(kopf, .12, maehne, Math.cos(a) * .34, Math.sin(a) * .34, -.06, 1, 1, .8); }
  K(kopf, .24, fell, 0, -.01, .1, 1, .95, .85);
  const lider = [-1, 1].map(s => { A(kopf, s * .09, .07, .27, .055); K(kopf, .085, hell, s * .055, -.09, .28, 1, .8, .8);
    K(kopf, .07, fell, s * .17, .19, .12, 1, 1, .5); const l = K(kopf, .06, fell, s * .09, .07, .275, 1, 1, .62); l.visible = false; return l; });
  K(kopf, .045, nase, 0, -.03, .34, 1.3, .8, .8);
  const maul = K(kopf, .075, rot, 0, -.17, .27, 1.1, .1, .7); maul.visible = false;
  const kiefer = P(kopf, 0, -.12, .2); K(kiefer, .07, hell, 0, -.04, .08, 1.1, .7, 1);
  S(g, .03, .025, [0, .8, -.7], [0, .35, -1.05], fell); K(g, .07, maehne, 0, .32, -1.08);
  g.userData.aktion = v => { kiefer.rotation.x = v * .6; kopf.rotation.x = -v * .3; maul.visible = v > .05; maul.scale.y = .075 * Math.max(.1, v) * 1.1; lider.forEach(l => { l.visible = v > .45; }); };
  g.scale.setScalar(1.1); return g; }

function twlZebra(H){ const { T, F, Bild, P, K, S, C, A, M } = twlH(H), g = new T.Group();
  const linien = quer => (c, w, h) => { c.fillStyle = '#f8f8f2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#202024'; c.lineWidth = 9; c.lineCap = 'round';
    for(let i = 0; i < 14; i++){ const a = i * w / 14 + 6; c.beginPath(); for(let t = 0; t <= w; t += 16){ const b = a + Math.sin(t / 30 + i) * 5; if(quer) c.lineTo(t, b); else c.lineTo(b, t); } c.stroke(); } };
  const sv = Bild('zebraS', linien(false)), sq = Bild('zebraQ', linien(true)), schwarz = F('#26262a', .6), maul = F('#3a3a40', .7), weiss = F('#f4f4f0', .8);
  K(g, .36, sv, 0, 1.0, -.05, 1, 1, 2.0);
  [-1, 1].forEach(s => [.45, -.6].forEach(zz => { S(g, .07, .055, [s * .16, .9, zz], [s * .17, .06, zz + .02], sq); K(g, .065, schwarz, s * .17, .05, zz + .03, 1, .8, 1.1); }));
  const hals = P(g, 0, 1.2, .5); S(hals, .15, .1, [0, 0, 0], [0, .6, .3], sq); S(hals, .045, .035, [0, .144, -.062], [0, .684, .208], sq);
  const kopf = P(hals, 0, .65, .35); kopf.rotation.x = .5; K(kopf, .14, sv, 0, 0, 0, 1, 1, 1.1); K(kopf, .12, sv, 0, -.02, .12, .95, .95, 1); K(kopf, .11, maul, 0, -.03, .24, .9, .85, 1.05);
  [-1, 1].forEach(s => { A(kopf, s * .1, .06, .09, .05); const o = C(kopf, .045, .17, weiss, s * .08, .17, -.03, -.5); o.rotation.z = -s * .3; K(kopf, .015, schwarz, s * .04, .0, .33); });
  M(kopf, .045, schwarz, 0, -.08, .33);
  const sw = P(g, 0, 1.15, -.76); S(sw, .025, .02, [0, 0, 0], [0, -.5, -.1], sq); K(sw, .06, schwarz, 0, -.55, -.11, .8, 1.5, .8);
  g.userData.aktion = v => { hals.rotation.x = -v * .4; kopf.rotation.x = .5 - v * .3; sw.rotation.z = Math.sin(v * Math.PI * 3) * .6; };
  return g; }

function twlNilpferd(H){ const { T, F, O, P, K, S, A } = twlH(H), g = new T.Group(), haut = F('#8e80a0', .7), rosa = F('#eaa6b2', .7), dunkel = O('#3a3044', .5), rot = O('#b04a5a', .6);
  K(g, .6, haut, 0, .75, -.15, 1.1, .92, 1.8);
  [-1, 1].forEach(s => [.55, -.85].forEach(zz => S(g, .2, .19, [s * .38, .55, zz], [s * .4, 0, zz], haut)));
  const kopf = P(g, 0, .95, .85); K(kopf, .4, haut, 0, 0, 0, 1.05, .85, 1);
  const ok = P(kopf, 0, -.08, .2); K(ok, .36, haut, 0, 0, .22, 1.25, .7, .8);
  const uk = P(kopf, 0, -.18, .2); K(uk, .32, haut, 0, -.08, .2, 1.2, .45, .85);
  const maul = K(kopf, .3, rot, 0, -.2, .42, 1.2, .2, .75); maul.visible = false;
  [-1, 1].forEach(s => { K(ok, .07, haut, s * .14, .2, .3); K(ok, .035, dunkel, s * .14, .25, .33, 1, .6, 1); K(ok, .1, rosa, s * .3, -.05, .35, 1, .7, .6);
    K(kopf, .1, haut, s * .2, .28, .08); A(kopf, s * .2, .31, .15, .07);
    K(kopf, .06, haut, s * .25, .36, -.1, .7, 1, .5); K(kopf, .035, rosa, s * .25, .36, -.075, .7, 1, .4); });
  K(g, .06, haut, 0, .9, -1.22, .8, 1.2, .8);
  g.userData.aktion = v => { ok.rotation.x = -v * .55; uk.rotation.x = v * .3; maul.visible = v > .05; maul.scale.y = .3 * Math.max(.1, v) * .9; };
  return g; }

function twlAffe(H){ const { T, F, P, K, S, A, M, Rohr } = twlH(H), g = new T.Group(), fell = F('#7a4a2a', .95), haut = F('#f2caa2', .8), bauch = F('#d8a878', .9), mund = F('#5a2a20', .6);
  K(g, .17, fell, 0, .15, -.03, 1.1, .8, 1); K(g, .2, fell, 0, .34, 0, 1, 1.25, .9); K(g, .15, bauch, 0, .32, .11, .9, 1.1, .6);
  [-1, 1].forEach(s => { S(g, .075, .065, [s * .12, .2, .02], [s * .15, .17, .26], fell); S(g, .065, .055, [s * .15, .17, .26], [s * .15, .04, .3], fell); K(g, .065, haut, s * .15, .03, .35, 1, .45, 1.4); });
  const kopf = P(g, 0, .7, .02); K(kopf, .18, fell); K(kopf, .13, haut, 0, -.02, .1, 1.1, 1, .7); K(kopf, .09, haut, 0, -.075, .16, 1.2, .8, .8);
  [-1, 1].forEach(s => { K(kopf, .075, fell, s * .19, .02, -.01, .5, 1, 1); K(kopf, .05, haut, s * .215, .02, .01, .4, 1, 1); A(kopf, s * .055, .04, .165, .045); K(kopf, .012, mund, s * .02, -.05, .23); });
  M(kopf, .05, mund, 0, -.085, .225);
  Rohr(g, 'affe', [[0, .2, -.15], [0, .08, -.4], [0, .2, -.62], [0, .5, -.65], [0, .62, -.5], [0, .55, -.38]], .028, fell);
  S(g, .055, .05, [-.18, .5, 0], [-.24, .17, .12], fell); K(g, .06, haut, -.24, .14, .14, 1, .8, 1);
  const arm = P(g, .18, .5, 0); S(arm, .055, .05, [0, 0, 0], [.06, -.33, .12], fell); K(arm, .06, haut, .065, -.37, .13, 1, .8, 1);
  g.userData.aktion = v => { arm.rotation.z = v * 2.5; arm.rotation.x = -Math.sin(v * Math.PI * 4) * .3 * v; kopf.rotation.z = -v * .2; };
  return g; }

function twlFaultier(H){ const { T, F, P, K, S, A, M } = twlH(H), g = new T.Group(), rinde = F('#7a5634', .95), blatt = F('#4a9a3e', .8), fell = F('#9a8668', .95), gesicht = F('#efe0c4', .9), dunkel = F('#4a3a28', .7), kralle = F('#3a2e24', .5);
  S(g, .1, .08, [-.85, 0, -.1], [-.85, 2.05, -.1], rinde); S(g, .065, .05, [-.85, 1.75, -.1], [.75, 1.88, -.1], rinde);
  K(g, .32, blatt, -.85, 2.1, -.1, 1.2, .8, 1); K(g, .26, blatt, .75, 1.92, -.1, 1.3, .7, 1); K(g, .2, blatt, .2, 1.95, -.2, 1.2, .6, 1);
  const faul = P(g, 0, 1.82, -.1);
  K(faul, .24, fell, 0, -.65, 0, .95, 1.3, .8); K(faul, .17, fell, 0, -.28, .04); K(faul, .13, gesicht, 0, -.3, .13, 1.15, .95, .55);
  [-1, 1].forEach(s => { S(faul, .055, .05, [s * .17, -.4, .02], [s * .12, -.02, 0], fell); K(faul, .04, kralle, s * .12, .03, .04, 1, .6, 1.2);
    const fl = K(faul, .045, dunkel, s * .055, -.28, .185, 1.5, .8, .45); fl.rotation.z = s * .35; A(faul, s * .055, -.275, .2, .028);
    S(faul, .065, .055, [s * .13, -.85, .05], [s * .2, -1.05, .18], fell); K(faul, .04, kralle, s * .21, -1.08, .2); });
  K(faul, .028, dunkel, 0, -.33, .2, 1.3, .9, .8); M(faul, .035, dunkel, 0, -.35, .19);
  g.userData.aktion = v => { faul.rotation.z = Math.sin(v * Math.PI * 2) * .25; };
  return g; }

function twlPinguin(H){ const { T, F, P, K, C, A } = twlH(H), g = new T.Group(), schwarz = F('#2a2e3a', .6), weiss = F('#f6f6f0', .7), gelb = F('#f6c23a', .6), orange = F('#f08a2a', .5);
  const kp = P(g);
  K(kp, .3, schwarz, 0, .42, 0, 1, 1.4, .95); K(kp, .27, weiss, 0, .4, .07, .92, 1.3, .85); K(kp, .2, schwarz, 0, .86, 0);
  C(kp, .045, .16, orange, 0, .84, .24, Math.PI / 2);
  const fl = [-1, 1].map(s => { K(kp, .07, gelb, s * .15, .82, .1, .55, 1.3, .8); A(kp, s * .075, .9, .165, .05); K(g, .08, orange, s * .1, .025, .12, 1, .3, 1.5);
    const f = P(kp, s * .28, .68, 0); K(f, .08, schwarz, 0, -.2, 0, .35, 2.4, .9); f.rotation.z = s * .18; return f; });
  g.userData.aktion = v => { kp.rotation.z = Math.sin(v * Math.PI * 4) * .14; fl.forEach((f, i) => { f.rotation.z = (i ? 1 : -1) * (.18 + Math.abs(Math.sin(v * Math.PI * 3)) * 1.0); }); };
  return g; }

function twlKamel(H){ const { T, F, O, P, K, S, A, M } = twlH(H), g = new T.Group(), fell = F('#c8955a', .95), hell = F('#e6c08a', .9), dunkel = O('#5a3a22', .6);
  K(g, .4, fell, 0, 1.35, -.05, 1, .9, 2.0); K(g, .28, fell, 0, 1.68, .3, .9, 1.05, 1); K(g, .28, fell, 0, 1.68, -.4, .9, 1.05, 1);
  [-1, 1].forEach(s => [.5, -.6].forEach(zz => { S(g, .08, .065, [s * .2, 1.2, zz], [s * .2, .55, zz + .02], fell); K(g, .075, hell, s * .2, .55, zz + .02);
    S(g, .065, .055, [s * .2, .55, zz + .02], [s * .2, .06, zz], fell); K(g, .1, hell, s * .2, .04, zz + .04, 1, .4, 1.3); }));
  const hals = P(g, 0, 1.45, .7); S(hals, .15, .12, [0, 0, 0], [0, -.05, .45], fell); K(hals, .12, fell, 0, -.05, .45); S(hals, .12, .1, [0, -.05, .45], [0, .5, .65], fell);
  const kopf = P(hals, 0, .55, .7); K(kopf, .15, fell, 0, 0, .03, 1, .9, 1.2); K(kopf, .11, hell, 0, -.04, .2, .95, .85, 1.1);
  const lippe = K(kopf, .07, hell, 0, -.11, .24, 1.1, .55, 1);
  [-1, 1].forEach(s => { A(kopf, s * .1, .06, .12, .05); K(kopf, .04, fell, s * .12, .12, -.06, 1, 1.4, .6); K(kopf, .015, dunkel, s * .04, -.01, .3); });
  M(kopf, .04, dunkel, 0, -.09, .3);
  S(g, .03, .02, [0, 1.45, -.82], [0, .95, -.92], fell); K(g, .05, dunkel, 0, .9, -.93, .8, 1.4, .8);
  g.userData.aktion = v => { hals.rotation.x = Math.sin(v * Math.PI * 2) * .3; lippe.position.y = -.11 - Math.abs(Math.sin(v * Math.PI * 5)) * .03; };
  return g; }

function twlBaer(H){ const { T, F, P, K, S, A, M } = twlH(H), g = new T.Group(), braun = F('#8a5a34', .95), hell = F('#d0a070', .9), nase = F('#2a1a12', .4), mund = F('#3a2418', .6);
  K(g, .36, braun, 0, .62, -.42, 1, .95, .95);
  [-1, 1].forEach(s => { S(g, .13, .12, [s * .22, .55, -.45], [s * .22, 0, -.42], braun); K(g, .13, braun, s * .22, .06, -.34, 1, .45, 1.35); });
  const oben = P(g, 0, .6, -.4); K(oben, .4, braun, 0, .08, .45, 1, .95, 1.5);
  const arme = [-1, 1].map(s => { const a = P(oben, s * .22, .02, .82); S(a, .13, .12, [0, 0, 0], [0, -.54, 0], braun); K(a, .13, braun, 0, -.56, .07, 1, .45, 1.35); return a; });
  const kopf = P(oben, 0, .25, 1.0); K(kopf, .27, braun); K(kopf, .13, hell, 0, -.07, .21, 1.1, .85, 1); K(kopf, .05, nase, 0, -.02, .33, 1.3, .9, .9);
  [-1, 1].forEach(s => { K(kopf, .09, braun, s * .19, .2, -.02, 1, 1, .6); K(kopf, .055, hell, s * .19, .2, .02, 1, 1, .4); A(kopf, s * .1, .08, .22, .05); });
  M(kopf, .05, mund, 0, -.13, .32);
  g.userData.aktion = v => { oben.rotation.x = -v * 1.25; kopf.rotation.x = v * 1.1; arme.forEach((a, i) => { a.rotation.x = v * .9; a.rotation.z = i ? Math.sin(v * Math.PI * 3) * .5 * v + v * .3 : 0; }); };
  return g; }

function twlGorilla(H){ const { T, F, P, K, S, A, M } = twlH(H), g = new T.Group(), fell = F('#34343c', .95), brust = F('#6a6a74', .9), gesicht = F('#4e4856', .8), mund = F('#1e1a22', .6);
  K(g, .45, fell, 0, .6, -.05, 1, 1.1, .85); K(g, .33, brust, 0, .66, .2, 1, 1, .45);
  [-1, 1].forEach(s => { S(g, .14, .12, [s * .22, .25, 0], [s * .28, .18, .35], fell); S(g, .12, .1, [s * .28, .18, .35], [s * .28, .07, .4], fell); K(g, .12, gesicht, s * .28, .05, .46, 1, .45, 1.3); });
  const kopf = P(g, 0, 1.2, .08); K(kopf, .25, fell, 0, .03, 0, 1, 1.05, .95); K(kopf, .15, fell, 0, .2, -.05, .9, 1, 1);
  K(kopf, .19, gesicht, 0, -.02, .13, 1.05, .95, .6); K(kopf, .15, gesicht, 0, .08, .17, 1.15, .35, .6); K(kopf, .12, gesicht, 0, -.1, .18, 1.1, .75, .7);
  [-1, 1].forEach(s => { A(kopf, s * .07, .02, .25, .045); K(kopf, .05, gesicht, s * .24, .02, 0, .5, 1, 1); K(kopf, .02, mund, s * .03, -.07, .26); });
  M(kopf, .06, mund, 0, -.14, .26);
  const arme = [-1, 1].map(s => { const a = P(g, s * .42, .92, 0); S(a, .14, .12, [0, 0, 0], [s * .05, -.45, .15], fell);
    const e = P(a, s * .05, -.45, .15); K(e, .12, fell); S(e, .12, .11, [0, 0, 0], [s * .01, -.33, .08], fell); K(e, .13, gesicht, s * .01, -.35, .1); return [a, e]; });
  g.userData.aktion = v => { arme.forEach(([a, e], i) => { const s = i ? 1 : -1, t = Math.sin(v * Math.PI * 6 + i * Math.PI) * .25 * v;
    a.rotation.x = -v * .9 + t; a.rotation.z = -s * v * .25; e.rotation.x = -v * 1.5; e.rotation.z = -s * v * .5; }); kopf.rotation.x = -v * .2; };
  return g; }

function twlKrokodil(H){ const { T, F, O, P, K, S, C, A } = twlH(H), g = new T.Group(), gruen = F('#5a9a48', .7), bauch = F('#d8e6a0', .8), dunkel = F('#3e7a34', .7), linie = O('#2a4a22', .6);
  K(g, .3, gruen, 0, .25, 0, 1.1, .7, 2.0); K(g, .27, bauch, 0, .2, .05, 1.05, .55, 1.85);
  for(let i = 0; i < 6; i++) C(g, .05, .1, dunkel, 0, .46, -.45 + i * .18);
  [-1, 1].forEach(s => [.4, -.4].forEach(zz => { S(g, .07, .06, [s * .25, .2, zz], [s * .42, .04, zz + .05], gruen); K(g, .08, gruen, s * .45, .03, zz + .1, 1.2, .4, 1.3); }));
  const kopf = P(g, 0, .25, .6); K(kopf, .22, gruen, 0, .03, .1, 1, .75, 1); K(kopf, .15, gruen, 0, -.02, .45, 1, .5, 1.8);
  [-1, 1].forEach(s => { K(kopf, .035, gruen, s * .05, .06, .66); K(kopf, .08, gruen, s * .1, .2, .05); A(kopf, s * .1, .22, .11, .06);
    S(kopf, .012, .012, [s * .17, -.02, .1], [s * .1, -.05, .66], linie); S(kopf, .012, .012, [s * .17, -.02, .1], [s * .19, .04, .02], linie); });
  const sw = P(g, 0, .25, -.55); S(sw, .2, .1, [0, 0, 0], [0, -.08, -.7], gruen);
  const sw2 = P(sw, 0, -.08, -.7); S(sw2, .1, .02, [0, 0, 0], [0, -.1, -.6], gruen);
  for(let i = 0; i < 3; i++) C(sw, .045, .09, dunkel, 0, .17 - i * .04, -.15 - i * .2);
  g.userData.aktion = v => { const w = Math.sin(v * Math.PI * 2); sw.rotation.y = w * .45; sw2.rotation.y = w * .5; kopf.rotation.x = -v * .25; };
  return twlSchraeg(H, g, .9); }

function twlSchildkroete(H, meer){ const { T, F, Bild, P, K, Halb, S, A, M } = twlH(H), g = new T.Group(), k = P(g, 0, meer ? .5 : 0, 0), haut = F(meer ? '#7ab08a' : '#8aa05a', .8), mund = F('#3a3a22', .6);
  const panzer = Bild('panzer', (c, w, h) => { c.fillStyle = '#5e4424'; c.fillRect(0, 0, w, h); c.fillStyle = '#a8803e';
    for(let j = 0; j < 4; j++) for(let i = 0; i < 6; i++){ const x = i * w / 6 + (j % 2) * w / 12 + 5, y = j * h / 4 + 6, b = w / 6 - 10, hh = h / 4 - 12; c.beginPath(); c.moveTo(x + b * .25, y); c.lineTo(x + b * .75, y); c.lineTo(x + b, y + hh / 2); c.lineTo(x + b * .75, y + hh); c.lineTo(x + b * .25, y + hh); c.lineTo(x, y + hh / 2); c.closePath(); c.fill(); }
    c.fillStyle = '#c8a058'; for(let j = 0; j < 4; j++) for(let i = 0; i < 6; i++){ c.beginPath(); c.arc(i * w / 6 + (j % 2) * w / 12 + w / 12, j * h / 4 + h / 8, 7, 0, Math.PI * 2); c.fill(); } });
  Halb(k, .42, panzer, 0, .12, 0, 1, meer ? .55 : .75, 1.2); K(k, .44, F('#5e4424', .8), 0, .12, 0, 1, .1, 1.23); K(k, .4, F('#e0cf8a', .8), 0, .1, 0, 1, .12, 1.18);
  const kopf = P(k, 0, .18, .5); S(kopf, .07, .07, [0, -.04, -.15], [0, 0, .05], haut); K(kopf, .11, haut, 0, .03, .1, 1, .9, 1.15);
  [-1, 1].forEach(s => A(kopf, s * .06, .07, .19, .035)); M(kopf, .035, mund, 0, -.01, .22);
  const beine = [];
  [-1, 1].forEach(s => [.32, -.32].forEach(zz => { if(meer){ const b = P(k, s * .36, .1, zz); K(b, .14, haut, s * .1, 0, 0, 1.6, .25, zz > 0 ? .8 : .6); b.userData.s = s; beine.push(b); }
    else { S(k, .08, .075, [s * .3, .15, zz], [s * .32, .02, zz * 1.05], haut); K(k, .085, haut, s * .32, .03, zz * 1.05, 1, .4, 1.1); } }));
  K(k, .04, haut, 0, .1, -.55, .8, .6, 1.3);
  if(meer) g.userData.aktion = v => { const w = Math.sin(v * Math.PI * 3); beine.forEach(b => { b.rotation.z = b.userData.s * w * .45; }); k.position.y = .5 + Math.sin(v * Math.PI) * .3; };
  else g.userData.aktion = v => { kopf.position.z = .5 - v * .32; kopf.position.y = .18 - v * .04; };
  return g; }

/* ---------- Meer ---------- */
function twlDelfin(H){ const { T, F, O, P, K, S, C, A } = twlH(H), g = new T.Group(), k = P(g, 0, .6, 0), blau = F('#5a88c0', .5), bauch = F('#e8eef4', .6), linie = O('#3a5a80', .6);
  K(k, .32, blau, 0, 0, 0, 1, 1, 3.0); K(k, .27, bauch, 0, -.13, .08, .95, .78, 2.8);
  K(k, .11, blau, 0, -.08, 1.0, 1, .8, 1.6); K(k, .09, bauch, 0, -.12, 1.0, 1, .6, 1.6);
  [-1, 1].forEach(s => { A(k, s * .17, .06, .8, .05); S(k, .012, .012, [s * .08, -.1, 1.12], [s * .16, -.07, .84], linie);
    const fl = K(k, .15, blau, s * .25, -.15, .4, 1.2, .25, .6); fl.rotation.z = s * .5; });
  C(k, .18, .4, blau, 0, .32, -.1, -.5, .25);
  S(k, .12, .07, [0, 0, -.7], [0, 0, -1.0], blau);
  const sw = P(k, 0, 0, -.98); [-1, 1].forEach(s => { const f = K(sw, .22, blau, s * .18, 0, -.12, 1.2, .15, .6); f.rotation.y = -s * .4; });
  g.userData.aktion = v => { k.position.y = .6 + Math.sin(Math.PI * v) * 1.3; k.position.z = Math.sin(Math.PI * v) * .3; k.rotation.x = -.9 * Math.sin(Math.PI * 2 * v); sw.rotation.x = Math.sin(v * Math.PI * 4) * .4; };
  return twlSchraeg(H, g, .9); }

function twlHai(H, hammer){ const { T, F, O, P, K, S, C, A, M } = twlH(H), g = new T.Group(), k = P(g, 0, .6, 0), grau = F(hammer ? '#64808c' : '#5e7690', .6), bauch = F('#f2f4f6', .7), dunkel = O('#3e4a5a', .6);
  K(k, .36, grau, 0, 0, 0, 1, .95, 3.4); K(k, .31, bauch, 0, -.12, .1, .95, .7, 3.1);
  if(hammer){ K(k, .2, grau, 0, .03, 1.12, 3.0, .35, .8); [-1, 1].forEach(s => A(k, s * .56, .05, 1.12, .07)); M(k, .1, dunkel, 0, -.06, 1.2); }
  else { [-1, 1].forEach(s => A(k, s * .23, .1, .85, .07)); M(k, .12, dunkel, 0, -.15, 1.04); }
  [-1, 1].forEach(s => { for(let i = 0; i < 3; i++) S(k, .012, .012, [s * .33, .1, .5 - i * .1], [s * .33, -.1, .5 - i * .1], dunkel);
    const fl = K(k, .3, grau, s * .35, -.2, .3, 1.3, .12, .55); fl.rotation.z = s * .4; fl.rotation.y = s * .3; });
  C(k, .28, .55, grau, 0, .45, -.05, -.55, .2);
  const sw = P(k, 0, 0, -1.1); S(sw, .13, .06, [0, 0, 0], [0, 0, -.4], grau);
  C(sw, .12, .6, grau, 0, .25, -.5, -.7, .2); C(sw, .1, .35, grau, 0, -.15, -.45, -2.42, .2);
  g.userData.aktion = v => { const w = Math.sin(v * Math.PI * 3); sw.rotation.y = w * .5; k.rotation.y = -w * .12 + (hammer ? v * .6 : 0); k.position.z = v * .6; };
  return twlSchraeg(H, g, .9); }

function twlWal(H){ const { T, F, O, Bild, P, K, S, A } = twlH(H), g = new T.Group(), k = P(g, 0, .8, 0), blau = F('#4a6a9a', .6), wasser = O('#cfe8f6', .3), dunkel = O('#1e2a3a', .5);
  const bauch = Bild('walbauch', (c, w, h) => { c.fillStyle = '#e6ecf2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b4c2d2'; c.lineWidth = 4; for(let y = 8; y < h; y += 18){ c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } });
  K(k, .8, blau, 0, 0, 0, 1, .95, 2.6); K(k, .68, bauch, 0, -.25, .35, 1, .6, 2.1);
  S(k, .4, .13, [0, 0, -1.7], [0, .3, -2.45], blau);
  const sw = P(k, 0, .3, -2.45); [-1, 1].forEach(s => { const f = K(sw, .55, blau, s * .45, 0, -.2, 1.1, .16, .55); f.rotation.y = s * .4; });
  [-1, 1].forEach(s => { A(k, s * .6, -.05, 1.33, .09); const f = K(k, .45, blau, s * .75, -.45, .9, 1, .12, .4); f.rotation.z = s * .6; });
  K(k, .05, dunkel, 0, .75, 1.0, 1.4, .5, 1);
  const fo = P(k, 0, .75, 1.0); S(fo, .05, .12, [0, 0, 0], [0, 1.0, 0], wasser); [0, 1, 2, 3].forEach(i => { const a = i / 4 * Math.PI * 2 + .4; K(fo, .12, wasser, Math.cos(a) * .2, .95, Math.sin(a) * .2); });
  fo.visible = false;
  g.userData.aktion = v => { fo.visible = v > .03; fo.scale.setScalar(Math.max(.01, v)); sw.rotation.x = Math.sin(v * Math.PI * 2) * .3; };
  return twlSchraeg(H, g, .9); }

function twlQualle(H){ const { T, F, O, P, K, Halb, A, M, Rohr } = twlH(H), g = new T.Group(), k = P(g), glocke = O('#e88ad0', .4), rand = O('#d070b8', .5), tent = O('#f4b0e2', .5), mund = O('#7a2a60', .5);
  const gl = P(k, 0, 1.0, 0); Halb(gl, .4, glocke, 0, 0, 0, 1, 1.12, 1); K(gl, .4, rand, 0, 0, 0, 1, .15, 1);
  [-1, 1].forEach(s => { A(gl, s * .12, .18, .33, .055); K(gl, .04, O('#f6a0c8', .5), s * .2, .08, .33, 1, .6, .5); }); M(gl, .06, mund, 0, .08, .38);
  [[.15, .3], [-.18, .28], [.05, .22]].forEach(([x, y]) => K(gl, .05, O('#f8c4ea', .4), x, y, .3, 1, 1, .4));
  const arme = []; for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2, t = P(k, Math.cos(a) * .28, .98, Math.sin(a) * .28); t.rotation.y = -a;
    Rohr(t, 'qualle', [[0, 0, 0], [.05, -.2, 0], [-.04, -.42, 0], [.05, -.62, 0], [0, -.82, 0]], .025, tent); arme.push(t); }
  g.userData.aktion = v => { const p = Math.abs(Math.sin(v * Math.PI * 3)); k.position.y = v * .7; gl.scale.set(1 + .12 * p, 1 - .15 * p, 1 + .12 * p); arme.forEach((t, i) => { t.rotation.z = Math.sin(v * Math.PI * 4 + i) * .15 * v; }); };
  return g; }

function twlKrebs(H){ const { T, F, O, P, K, S, A, M } = twlH(H), g = new T.Group(), k = P(g), rot = F('#e0482e', .6), hell = F('#f6a07a', .7), mund = O('#7a1e10', .5);
  K(k, .24, rot, 0, .2, 0, 1.3, .6, 1); K(k, .21, hell, 0, .17, .03, 1.25, .45, .9);
  [-1, 1].forEach(s => { S(k, .025, .02, [s * .08, .3, .12], [s * .1, .45, .16], rot); A(k, s * .1, .47, .18, .06);
    for(let i = 0; i < 3; i++){ const zz = .05 - i * .12; S(k, .025, .022, [s * .25, .18, zz], [s * .42, .28, zz - .03], rot); S(k, .022, .015, [s * .42, .28, zz - .03], [s * .52, 0, zz - .06], rot); } });
  M(k, .05, mund, 0, .2, .235);
  const scheren = [-1, 1].map(s => { const sch = P(k, s * .28, .24, .18); S(sch, .04, .035, [0, 0, 0], [s * .12, .08, .15], rot); K(sch, .09, rot, s * .16, .1, .28, .9, .6, 1.3);
    const pz = P(sch, s * .16, .15, .22); K(pz, .07, rot, 0, .02, .08, .8, .5, 1.3); pz.rotation.x = -.15; return [sch, pz]; });
  g.userData.aktion = v => { k.position.x = Math.sin(v * Math.PI) * .5; scheren.forEach(([sch, pz], i) => { sch.rotation.z = (i ? -1 : 1) * v * .5; pz.rotation.x = -.15 - Math.abs(Math.sin(v * Math.PI * 4)) * .6; }); };
  return g; }

function twlSeepferdchen(H){ const { T, F, O, P, K, S, C, A, Rohr } = twlH(H), g = new T.Group(), k = P(g, 0, .12, 0), gelb = F('#f2a23a', .6), hell = F('#f8d27a', .7), flosse = O('#f6c86a', .5);
  k.scale.setScalar(.85);
  [[.55, .05, .12], [.7, 0, .1], [.85, -.04, .085], [.42, .03, .09], [.32, -.02, .07]].forEach(([y, z, r]) => K(k, r, gelb, 0, y, z, 1, 1.1, 1));
  [[.58, .14, .07], [.45, .1, .055], [.7, .09, .055]].forEach(([y, z, r]) => K(k, r, hell, 0, y, z, 1, 1, .6));
  K(k, .1, gelb, 0, .97, .03, 1, .95, 1.2); S(k, .04, .035, [0, .95, .1], [0, .92, .28], gelb); K(k, .04, gelb, 0, .92, .29);
  [-1, 1].forEach(s => A(k, s * .07, 1.0, .08, .04));
  for(let i = 0; i < 3; i++) C(k, .025, .07, gelb, 0, 1.07 - i * .04, -.04 - i * .05, -.4);
  K(k, .08, flosse, 0, .55, -.1, .2, 1, .6);
  Rohr(k, 'seepferd', [[0, .28, -.03], [0, .18, 0], [0, .1, .08], [0, .05, 0], [0, .1, -.06], [0, .15, -.02]], .035, gelb);
  g.userData.aktion = v => { const w = Math.sin(v * Math.PI * 2); k.position.y = .12 + w * .15; k.rotation.z = w * .15; };
  return twlSchraeg(H, g, 1.1); }

function twlTintenfisch(H){ const { T, F, O, P, K, A, M, Rohr } = twlH(H), g = new T.Group(), lila = F('#d06aa8', .6), hell = F('#f6c0dc', .6), mund = O('#5a1a40', .5);
  K(g, .4, lila, 0, .85, -.05, 1, 1.2, 1); K(g, .32, lila, 0, .5, .05, 1.05, .8, 1);
  [-1, 1].forEach(s => { A(g, s * .13, .6, .32, .09); K(g, .05, O('#f490b8', .5), s * .22, .47, .3, 1, .6, .5); });
  M(g, .07, mund, 0, .42, .34);
  [[.15, 1.05, .33], [-.12, 1.15, .32], [.02, 1.28, .2]].forEach(([x, y, z]) => K(g, .05, hell, x, y, z, 1, 1, .4));
  const bogen = [[0, 0, 0], [0, -.2, .25], [0, -.33, .55], [0, -.34, .8], [0, -.26, .92], [0, -.2, .85]];
  for(let i = 0; i < 8; i++){ if(i === 2) continue; const a = i / 8 * Math.PI * 2 + .2; const t = P(g, 0, .4, 0); t.rotation.y = a; Rohr(t, 'tinte', bogen, .06, lila); }
  const wa = P(g, 0, .4, 0); wa.rotation.y = 1.6; const winkel = P(wa); Rohr(winkel, 'tinte', bogen, .06, lila);
  g.userData.aktion = v => { winkel.rotation.x = -v * 1.1 + Math.sin(v * Math.PI * 4) * .2 * v; };
  g.scale.setScalar(.85); return g; }

function twlRobbe(H){ const { T, F, O, P, K, S, A } = twlH(H), g = new T.Group(), grau = F('#8a96a2', .6), hell = F('#ccd4da', .7), fleck = F('#6a7682', .6), dunkel = O('#2a2a30', .4), bart = O('#f4f4f4', .5);
  K(g, .3, grau, 0, .25, -.35, 1, .8, 1.5); K(g, .28, grau, 0, .45, .15, 1, 1.2, 1); K(g, .2, hell, 0, .42, .3, .9, 1.1, .6);
  [[.18, .4, -.3], [-.15, .45, -.5], [.05, .5, -.1]].forEach(([x, y, z]) => K(g, .05, fleck, x, y, z, 1, .5, 1));
  const kopf = P(g, 0, .8, .3); K(kopf, .2, grau, 0, 0, 0, 1, .95, 1.05); K(kopf, .04, dunkel, 0, -.01, .225, 1.3, .9, .9);
  [-1, 1].forEach(s => { K(kopf, .07, hell, s * .045, -.06, .18, 1, .8, .8); A(kopf, s * .08, .06, .15, .06, dunkel);
    [.0, -.03].forEach(dy => S(kopf, .005, .004, [s * .08, -.05 + dy, .21], [s * .22, -.03 + dy * 2, .24], bart)); });
  const fl = [-1, 1].map(s => { const f = P(g, s * .22, .3, .25); K(f, .13, grau, s * .05, -.1, .06, .5, 1, 1.3); f.rotation.z = s * .3; return f; });
  [-1, 1].forEach(s => { const h = K(g, .15, grau, s * .1, .06, -.95, .5, .3, 1); h.rotation.y = s * .4; });
  g.userData.aktion = v => { const t = Math.abs(Math.sin(v * Math.PI * 4)); fl.forEach((f, i) => { const s = i ? 1 : -1; f.rotation.x = -v * .9; f.rotation.z = s * (.3 + v * .3) - s * t * .6 * v; }); kopf.rotation.x = -v * .3; };
  return g; }

/* ---------- Vögel ---------- */
function twlMoewe(H){ const { T, F, O, P, K, S, C, A } = twlH(H), g = new T.Group(), weiss = F('#f6f6f2', .7), grau = F('#a8b0b8', .7), schwarz = F('#2a2a2e', .6), gelb = F('#f2c83a', .5), beine = F('#e8a878', .6), rot = O('#e0402a', .5);
  K(g, .13, weiss, 0, .28, 0, 1, .95, 1.6); K(g, .09, weiss, 0, .42, .17); K(g, .07, grau, 0, .3, -.22, 1, .3, 1.3);
  C(g, .025, .1, gelb, 0, .41, .29, Math.PI / 2); K(g, .01, rot, 0, .397, .29);
  const fl = [-1, 1].map(s => { S(g, .015, .015, [s * .05, .2, 0], [s * .05, .02, .02], beine); K(g, .035, beine, s * .05, .012, .06, 1, .3, 1.6); A(g, s * .05, .45, .23, .025);
    const f = P(g, s * .11, .33, .02); f.rotation.order = 'ZYX'; K(f, .1, grau, s * .02, 0, -.08, .35, .7, 1.8); K(f, .05, schwarz, s * .02, .02, -.26, .3, .5, 1.2); return f; });
  g.userData.aktion = v => { fl.forEach((f, i) => { const s = i ? 1 : -1; f.rotation.y = -s * v * 1.3; f.rotation.z = s * v * (.5 + Math.abs(Math.sin(v * Math.PI * 3)) * .4); }); };
  g.scale.setScalar(1.15); return g; }

function twlStorch(H){ const { T, F, O, P, K, S, C, A } = twlH(H), g = new T.Group(), weiss = F('#f6f6f2', .7), schwarz = F('#26262a', .6), rot = F('#e04a2a', .5);
  K(g, .2, weiss, 0, .95, -.05, 1, .95, 1.6); [-1, 1].forEach(s => K(g, .17, schwarz, s * .1, .93, -.22, .5, .8, 1.4)); K(g, .08, weiss, 0, .95, -.38, 1, .5, 1.2);
  [-1, 1].forEach(s => { S(g, .025, .02, [s * .06, .8, 0], [s * .06, .03, .03], rot); K(g, .04, rot, s * .06, .015, .08, 1, .3, 1.6); });
  const hals = P(g, 0, 1.05, .2); S(hals, .07, .06, [0, 0, 0], [0, .32, .06], weiss); K(hals, .08, weiss, 0, .38, .07);
  [-1, 1].forEach(s => A(hals, s * .045, .41, .12, .025));
  const ob = P(hals, 0, .37, .13), ub = P(hals, 0, .35, .13); C(ob, .03, .32, rot, 0, 0, .16, Math.PI / 2); C(ub, .025, .3, rot, 0, 0, .15, Math.PI / 2);
  g.userData.aktion = v => { const auf = Math.abs(Math.sin(v * Math.PI * 5)) * .35 * Math.min(1, v * 4); hals.rotation.x = -v * .7; ob.rotation.x = -auf; ub.rotation.x = auf * .6; };
  g.scale.setScalar(.75); return g; }

function twlPapagei(H){ const { T, F, P, K, S, C, A } = twlH(H), g = new T.Group(), rot = F('#e0302a', .6), gelb = F('#f6c83a', .6), blau = F('#2a6ad0', .6), gruen = F('#3aa04a', .6), weiss = F('#f8f4ee', .7), schnabel = F('#4a4a52', .5), dunkel = F('#2a2a2a', .5), grau = F('#7a7a80', .6);
  K(g, .14, rot, 0, .4, 0, 1, 1.4, 1); K(g, .11, rot, 0, .66, .03);
  S(g, .05, .02, [0, .25, -.08], [0, .05, -.6], rot); S(g, .04, .015, [.03, .25, -.1], [.06, .08, -.55], blau);
  K(g, .06, schnabel, 0, .63, .14, .8, 1, 1); C(g, .03, .07, schnabel, 0, .58, .17, Math.PI); K(g, .04, dunkel, 0, .6, .12);
  const fl = [-1, 1].map(s => { K(g, .045, weiss, s * .06, .66, .09, .6, 1, .7); A(g, s * .065, .68, .11, .028);
    S(g, .02, .02, [s * .05, .24, .02], [s * .05, .02, .04], grau); K(g, .035, grau, s * .05, .015, .07, 1, .4, 1.4);
    const f = P(g, s * .13, .5, -.02); K(f, .09, gelb, s * .02, 0, 0, .35, 1, .8); K(f, .1, blau, s * .02, -.18, -.03, .35, 1.6, .8); K(f, .06, gruen, s * .03, .05, 0, .3, .8, .7); return f; });
  g.userData.aktion = v => { fl.forEach((f, i) => { const s = i ? 1 : -1; f.rotation.z = s * v * (1.2 + Math.abs(Math.sin(v * Math.PI * 4)) * .7); }); };
  return g; }

/* ---------- Einträge für den Baukasten ---------- */
TEILE.giraffe = { art: 'tier', text: 'Giraffe (4,5 m hoch)', aktion: 'Die Giraffe senkt den langen Hals', bauen: H => twlGiraffe(H) };
TEILE.elefant = { art: 'tier', text: 'Elefant (2,8 m hoch)', aktion: 'Der Elefant hebt den Rüssel und wackelt mit den Ohren', bauen: H => twlElefant(H) };
TEILE.loewe = { art: 'tier', text: 'Löwe mit Mähne, freundlich', aktion: 'Der Löwe gähnt', bauen: H => twlLoewe(H) };
TEILE.zebra = { art: 'tier', text: 'Zebra', aktion: 'Das Zebra wirft den Kopf hoch und wedelt mit dem Schweif', bauen: H => twlZebra(H) };
TEILE.nilpferd = { art: 'tier', text: 'Nilpferd', aktion: 'Das Nilpferd reißt das Maul weit auf', bauen: H => twlNilpferd(H) };
TEILE.affe = { art: 'tier', text: 'Affe, sitzt', aktion: 'Der Affe winkt mit dem Arm', bauen: H => twlAffe(H) };
TEILE.faultier = { art: 'tier', text: 'Faultier, hängt an einem Ast', aktion: 'Das Faultier schaukelt langsam am Ast', bauen: H => twlFaultier(H) };
TEILE.pinguin = { art: 'tier', text: 'Pinguin', aktion: 'Der Pinguin watschelt und schlägt mit den Flügeln', bauen: H => twlPinguin(H) };
TEILE.kamel = { art: 'tier', text: 'Kamel mit zwei Höckern', aktion: 'Das Kamel nickt und kaut', bauen: H => twlKamel(H) };
TEILE.baer = { art: 'tier', text: 'Braunbär, freundlich', aktion: 'Der Bär richtet sich auf und winkt', bauen: H => twlBaer(H) };
TEILE.gorilla = { art: 'tier', text: 'Gorilla, sitzt, freundlich', aktion: 'Der Gorilla trommelt auf die Brust', bauen: H => twlGorilla(H) };
TEILE.krokodil = { art: 'tier', text: 'Krokodil, freundlich, Maul zu', aktion: 'Das Krokodil schlägt mit dem Schwanz und hebt den Kopf', bauen: H => twlKrokodil(H) };
TEILE.schildkroete = { art: 'tier', text: 'Schildkröte (an Land; auf Meeres-Bühnen schwimmt eine Meeresschildkröte)', aktion: 'Die Schildkröte zieht den Kopf ein (im Meer: rudert mit den Flossen)',
  bauen: (H, c) => twlSchildkroete(H, /meer|unterwasser|riff|aquarium|tauch|ozean/.test(String((c && c.ort) || ''))) };
TEILE.delfin = { art: 'tier', text: 'Delfin (2 m, schwebt im Wasser)', aktion: 'Der Delfin springt im Bogen', bauen: H => twlDelfin(H) };
TEILE.hai = { art: 'tier', text: 'Hai, freundlich (2,5 m, schwebt im Wasser)', aktion: 'Der Hai schwimmt mit Schwanzschlag', bauen: H => twlHai(H, false) };
TEILE.hammerhai = { art: 'tier', text: 'Hammerhai, freundlich (schwebt im Wasser)', aktion: 'Der Hammerhai dreht sich mit Schwanzschlag', bauen: H => twlHai(H, true) };
TEILE.wal = { art: 'tier', text: 'kleiner Wal (4 m)', aktion: 'Der Wal bläst eine Wasserfontäne', bauen: H => twlWal(H) };
TEILE.qualle = { art: 'tier', text: 'Qualle (schwebt im Wasser)', aktion: 'Die Qualle pumpt und schwimmt nach oben', bauen: H => twlQualle(H) };
TEILE.krebs = { art: 'tier', text: 'Krebs (rot, mit Scheren)', aktion: 'Der Krebs klappert mit den Scheren und läuft seitwärts', bauen: H => twlKrebs(H) };
TEILE.seepferdchen = { art: 'tier', text: 'Seepferdchen (schwebt im Wasser)', aktion: 'Das Seepferdchen schwebt auf und ab', bauen: H => twlSeepferdchen(H) };
TEILE.tintenfisch = { art: 'tier', text: 'Tintenfisch (Krake), freundlich', aktion: 'Der Tintenfisch winkt mit einem Arm', bauen: H => twlTintenfisch(H) };
TEILE.robbe = { art: 'tier', text: 'Robbe (Seehund)', aktion: 'Die Robbe klatscht mit den Flossen', bauen: H => twlRobbe(H) };
TEILE.moewe = { art: 'tier', text: 'Möwe', aktion: 'Die Möwe breitet die Flügel aus', bauen: H => twlMoewe(H) };
TEILE.storch = { art: 'tier', text: 'Storch', aktion: 'Der Storch klappert mit dem Schnabel', bauen: H => twlStorch(H) };
TEILE.papagei = { art: 'tier', text: 'Papagei (bunter Ara)', aktion: 'Der Papagei schlägt mit den Flügeln', bauen: H => twlPapagei(H) };

/* ===================== BÜHNEN: GEBIRGE UND HÖHLE =====================
   gebirge: Fuß eines Gebirges mit Felswand, altem Stolleneingang (Holzrahmen), Lore auf Schienen, Pfad, Bäumen, Schneebergen dahinter.
   hoehle: Felsenhöhle (Labyrinth) mit drei Gängen, Fackeln, Goldadern, Tropfsteinen, Holzstützen, Höhlenmalerei und geritztem Pfeil.
   Alle Hilfsfunktionen und Konstanten dieser Datei beginnen mit brg. */

/* Weiches Rauschen aus Sinuswellen, Werte etwa von -1 bis 1 */
function brgRausch(a, b, s){ s = s || 0; return Math.sin(a * 1.7 + s) * Math.cos(b * 1.3 - s * .7) * .5 + Math.sin(a * .63 - b * 1.1 + s * 2.1) * .35 + Math.sin(a * 3.1 + b * 2.7 + s) * .15; }
function brgKlemm(v, a, b){ return Math.max(a, Math.min(b, v)); }
/* Geometrien werden einmal angelegt und immer wieder benutzt */
const BRG_GEO = {};
function brgGeo(k, mach){ if(!BRG_GEO[k]) BRG_GEO[k] = mach(); return BRG_GEO[k]; }
/* Kantiger Stein (Radius etwa 1), n = Form 0 bis 5 */
function brgSteinGeo(T, n){ return brgGeo('stein' + n, () => { const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + brgRausch(x * 2.2 + n, z * 2.2 - y + n * 1.3, n) * .26; p.setXYZ(i, x * f, y * f * .8, z * f); }
  g.computeVertexNormals(); return g; }); }
function brgFels(H, mat, n, x, y, z, sx, sy, sz, dreh){ const m = H.netz(brgSteinGeo(H.T, n % 6), mat, x, y, z); m.scale.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz); m.rotation.y = dreh || 0; return m; }
/* Verformtes Gitter mit Farben je Punkt: punkt(u, v) gibt [x, y, z], farbe(x, y, z, u, v) eine Farbe */
function brgFlaeche(H, nu, nv, punkt, farbe){ const T = H.T, pos = [], col = [], idx = [], c = new T.Color();
  for(let j = 0; j <= nv; j++) for(let i = 0; i <= nu; i++){ const u = i / nu, v = j / nv, p = punkt(u, v); pos.push(p[0], p[1], p[2]);
    c.set(farbe(p[0], p[1], p[2], u, v)); if(TRICK) c.convertSRGBToLinear(); const r = .93 + H.zufall() * .12; col.push(c.r * r, c.g * r, c.b * r); }
  for(let j = 0; j < nv; j++) for(let i = 0; i < nu; i++){ const a = j * (nu + 1) + i, b = a + 1, d = a + nu + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true, side: T.DoubleSide })); m.receiveShadow = true; return m; }
/* Versatz einer Felswand: Rauschen von 0 bis tief; in den Flecken [a0, a1, b0, b1, d] wird die Wand eben (Abstand d) */
function brgVersatz(a, b, s, tief, flecken){ let v = (brgRausch(a * .9, b * .9, s) + 1) * .5 * tief, k = 0, d = 0;
  (flecken || []).forEach(f => { const da = Math.max(f[0] - a, a - f[1], 0), db = Math.max(f[2] - b, b - f[3], 0), kk = brgKlemm(1 - Math.max(da, db) / .35, 0, 1); if(kk > k){ k = kk; d = f[4]; } });
  return v * (1 - k) + d * k; }

/* ---------- Stoffe ---------- */
function brgGoldStoff(H){ return H.farbe('#f2c230', .28, { metalness: .55, emissive: new H.T.Color('#8a5c00'), emissiveIntensity: .35 }); }
function brgFlammStoffe(H){ const { ohne } = tierHilfen(H); return { aussen: ohne(H.leuchtend('#ff7a1a')), innen: ohne(H.leuchtend('#ffd23a')), kern: ohne(H.leuchtend('#fff4c0')) }; }
function brgGlitzer(H){ return tierHilfen(H).ohne(H.leuchtend('#fff6c8')); }

/* ---------- Kleine Bausteine ---------- */
/* Flamme (zeigt nach oben, etwa 0,4 m hoch) */
function brgFlamme(H, st, s){ const T = H.T, g = new T.Group();
  const a = H.netz(brgGeo('flA', () => new T.ConeGeometry(.1, .36, 8)), st.aussen, 0, .2, 0, false); g.add(a);
  g.add(H.netz(brgGeo('flB', () => new T.SphereGeometry(.1, 10, 8)), st.aussen, 0, .06, 0, false));
  g.add(H.netz(brgGeo('flC', () => new T.ConeGeometry(.06, .24, 8)), st.innen, 0, .15, .02, false));
  g.add(H.netz(brgGeo('flD', () => new T.SphereGeometry(.035, 8, 6)), st.kern, 0, .06, .05, false));
  g.scale.setScalar(s || 1); return g; }
/* Glitzerpunkt (kleiner leuchtender Stern) */
function brgFunkel(H, m, x, y, z, s){ const f = H.netz(brgGeo('funkel', () => new H.T.OctahedronGeometry(.03, 0)), m, x, y, z, false); f.scale.set(s || 1, (s || 1) * 1.8, s || 1); return f; }
/* Wandfackel: Halter an der Wand (z = 0), Stiel schräg nach vorn, Flamme oben; userData.flamme und userData.licht */
function brgWandfackel(H, st){ const T = H.T, g = new T.Group(), metall = H.farbe('#3a3430', .5, { metalness: .4 }), holz = H.farbe('#7a4e2a', .85), kopf = H.farbe('#4a3020', .9);
  g.add(H.netz(new T.BoxGeometry(.1, .3, .05), metall, 0, 0, .025));
  const arm = new T.Group(); arm.position.set(0, -.12, .1); arm.rotation.x = .4; g.add(arm);
  arm.add(H.netz(new T.CylinderGeometry(.03, .025, .58, 8), holz, 0, .25, 0));
  const ring = H.netz(new T.TorusGeometry(.045, .012, 6, 12), metall, 0, .16, 0); ring.rotation.x = Math.PI / 2; arm.add(ring);
  arm.add(H.netz(new T.CylinderGeometry(.065, .045, .16, 10), kopf, 0, .55, 0));
  const fl = brgFlamme(H, st, .9); fl.position.y = .6; fl.rotation.x = -.4; arm.add(fl);
  const licht = new T.PointLight('#ffa850', 1.8, 8); licht.position.set(0, .5, .55); g.add(licht);
  g.userData.flamme = fl; g.userData.licht = licht; g.userData.stark = 1.8; return g; }
/* Busch aus Blätterkugeln (etwa 1,2 m breit und 1,3 m hoch) */
function brgBusch(H, m1, m2, schnee){ const T = H.T, g = new T.Group(), geo = brgGeo('busch', () => new T.SphereGeometry(1, 14, 10));
  [[0, .55, 0, .62, m1], [-.42, .4, .1, .46, m2], [.44, .42, .05, .48, m2], [-.16, .92, 0, .44, m1], [.24, .86, -.05, .42, m2], [0, .38, .3, .42, m1]].forEach(([x, y, z, r, m]) => {
    const k = H.netz(geo, m, x, y, z); k.scale.set(r, r * .9, r); g.add(k);
    if(schnee && y > .8){ const s = H.netz(geo, schnee, x, y + r * .45, z); s.scale.set(r * .8, r * .35, r * .8); g.add(s); } });
  return g; }
/* Holzrahmen eines Stollens: zwei Pfosten und ein Balken, Öffnung zeigt nach +z */
function brgRahmen(H, holz, b, h){ const T = H.T, g = new T.Group();
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.22, h, .22), holz, s * (b / 2 + .11), h / 2, 0));
    const st = H.netz(new T.BoxGeometry(.12, .55, .12), holz, s * (b / 2 - .12), h - .28, .02); st.rotation.z = s * .75; g.add(st); });
  g.add(H.netz(new T.BoxGeometry(b + .7, .26, .28), holz, 0, h + .1, 0)); return g; }
/* Dunkle Öffnung (Gang): rund = oben gewölbt */
function brgLoch(H, b, h, rund){ const T = H.T, s = new T.Shape();
  s.moveTo(-b / 2, 0); if(rund){ s.lineTo(-b / 2, h - b / 2); s.absarc(0, h - b / 2, b / 2, Math.PI, 0, true); } else { s.lineTo(-b / 2, h); s.lineTo(b / 2, h); } s.lineTo(b / 2, 0); s.lineTo(-b / 2, 0);
  const geo = new T.ShapeGeometry(s, 12), p = geo.attributes.position, uv = [];
  for(let i = 0; i < p.count; i++) uv.push((p.getX(i) + b / 2) / b, p.getY(i) / h); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  const tex = brgGeo('lochTex', () => H.leinwand(128, 128, (c, w, hh) => { const v = c.createRadialGradient(w / 2, hh * .45, 4, w / 2, hh * .45, w * .62); v.addColorStop(0, '#000000'); v.addColorStop(.6, '#0e0906'); v.addColorStop(1, '#2e2016'); c.fillStyle = v; c.fillRect(0, 0, w, hh); }));
  return H.netz(geo, new T.MeshBasicMaterial({ map: tex, color: '#ffffff' }), 0, 0, 0, false); }
/* Spitzhacke, an einen Stein gelehnt */
function brgHacke(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#a8743e', .8), eisen = H.farbe('#6a7078', .35, { metalness: .6 });
  g.add(brgFels(H, H.farbe('#8c8278', .95), 2, .34, .14, 0, .3, .26, .26));
  const stiel = new T.Group(); stiel.position.set(-.12, 0, 0); stiel.rotation.z = -.42; g.add(stiel);
  stiel.add(H.netz(new T.CylinderGeometry(.025, .03, .9, 8), holz, 0, .45, 0));
  stiel.add(H.netz(new T.BoxGeometry(.09, .1, .09), eisen, 0, .9, 0));
  [-1, 1].forEach(s => { const sp = H.netz(new T.ConeGeometry(s < 0 ? .04 : .045, .3, 6), eisen, s * .18, .87, 0); sp.rotation.z = s * (Math.PI / 2 + .25); if(s > 0) sp.scale.set(1, 1, .45); stiel.add(sp); });
  return g; }
/* Haufen Goldklumpen */
function brgGold(H, gross){ const T = H.T, g = new T.Group(), m = brgGoldStoff(H), gl = brgGlitzer(H), s = gross || 1;
  const lagen = [[6, .21, .06, .085], [4, .11, .15, .08], [1, 0, .24, .085]];
  let n = 0; lagen.forEach(([anz, r, y, gr]) => { for(let i = 0; i < anz; i++){ const a = i / anz * Math.PI * 2 + y * 9; g.add(brgFels(H, m, n++, Math.cos(a) * r * s, y * s, Math.sin(a) * r * s, gr * s * (.85 + (i % 3) * .12), gr * s * .85, gr * s, a)); } });
  [[.1, .2, .14], [-.14, .13, .16], [.02, .32, .04], [-.04, .1, .25], [.2, .08, .08]].forEach(([x, y, z]) => g.add(brgFunkel(H, gl, x * s, y * s, z * s, 1.1)));
  return g; }
/* Bunte Kristalle auf einem Stein */
function brgKristalle(H){ const T = H.T, g = new T.Group(), farben = ['#9a5ad8', '#4aa8e8', '#e85a8a', '#4ad8a0', '#f0d040', '#6a6ae8', '#e8884a'];
  g.add(brgFels(H, H.farbe('#7a6e64', .95), 4, 0, .08, 0, .36, .16, .3));
  const sau = brgGeo('krS', () => new T.CylinderGeometry(1, 1, 1, 6)), spitze = brgGeo('krT', () => new T.ConeGeometry(1, 1, 6));
  [[0, 0, 0, .07, .42], [-.15, .05, .8, .055, .3], [.16, 0, -.7, .06, .34], [-.05, .12, .5, .045, .24], [.08, -.12, -.3, .05, .28], [-.2, -.08, 1.0, .04, .2], [.22, .1, -1.1, .04, .2]].forEach(([x, z, k, r, h], i) => {
    const m = H.farbe(farben[i % farben.length], .15, { emissive: new T.Color(farben[i % farben.length]), emissiveIntensity: .3 }), kr = new T.Group();
    const a = H.netz(sau, m, 0, h / 2, 0); a.scale.set(r, h, r); kr.add(a); const b = H.netz(spitze, m, 0, h + r * 1.1, 0); b.scale.set(r, r * 2.2, r); kr.add(b);
    kr.position.set(x, .12, z); kr.rotation.set(z * 1.6, 0, -x * 2.2 + k * .15); g.add(kr); });
  const gl = brgGlitzer(H); [[0, .62, .05], [-.16, .45, .06], [.18, .5, .02]].forEach(([x, y, z]) => g.add(brgFunkel(H, gl, x, y, z, 1)));
  return g; }
/* Lore mit Gold (Länge entlang x, etwa 1,1 m lang und 0,85 m hoch) */
function brgLore(H, mitGold){ const T = H.T, g = new T.Group(), blech = H.farbe('#9a4a2a', .6, { metalness: .25 }), band = H.farbe('#4a4440', .45, { metalness: .5 }), rad = H.farbe('#2e2a28', .5, { metalness: .4 });
  const wanne = H.netz(new T.CylinderGeometry(.5, .38, .48, 4, 1, true), blech, 0, .56, 0); wanne.rotation.y = Math.PI / 4; wanne.scale.set(1.25, 1, .95); wanne.material.side = T.DoubleSide; g.add(wanne);
  g.add(H.netz(new T.BoxGeometry(.66, .04, .5), blech, 0, .33, 0));
  [-1, 1].forEach(s => { const r = H.netz(new T.BoxGeometry(.06, .5, .02), band, s * .27, .56, .3); r.rotation.x = .25; g.add(r); const r2 = H.netz(new T.BoxGeometry(.06, .5, .02), band, s * .27, .56, -.3); r2.rotation.x = -.25; g.add(r2); });
  const rand = H.netz(new T.TorusGeometry(.5, .025, 4, 4), band, 0, .8, 0); rand.rotation.set(Math.PI / 2, 0, Math.PI / 4); rand.scale.set(1.25, .95, 1); g.add(rand);
  g.add(H.netz(new T.BoxGeometry(.9, .07, .3), band, 0, .27, 0));
  const rg = brgGeo('loreRad', () => new T.CylinderGeometry(.14, .14, .06, 16));
  [-1, 1].forEach(sx => [-1, 1].forEach(sz => { const r = H.netz(rg, rad, sx * .32, .14, sz * .27); r.rotation.x = Math.PI / 2; g.add(r); }));
  [-1, 1].forEach(sz => { const a = H.netz(new T.CylinderGeometry(.025, .025, .76, 6), band, 0, .14, sz * .27); a.rotation.z = Math.PI / 2; g.add(a); });
  if(mitGold){ const m = brgGoldStoff(H), gl = brgGlitzer(H);
    [[-.2, .76, -.1, .11], [.05, .8, .08, .12], [.25, .76, -.06, .1], [-.05, .86, -.08, .1], [.15, .78, .16, .08], [-.28, .74, .14, .09], [.02, .74, -.2, .09]].forEach(([x, y, z, r], i) => g.add(brgFels(H, m, i, x, y, z, r, r * .85, r, i)));
    [[.0, .95, .05], [-.22, .86, .1], [.24, .87, -.02]].forEach(([x, y, z]) => g.add(brgFunkel(H, gl, x, y, z, 1.1))); }
  return g; }
/* Steinkreis mit Holz und Flammen; userData.flammen, userData.licht */
function brgLagerfeuer(H){ const T = H.T, g = new T.Group(), stein = H.farbe('#8a8078', .95), holz = H.farbe('#7a4a26', .85), st = brgFlammStoffe(H);
  for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2; g.add(brgFels(H, stein, i, Math.cos(a) * .42, .07, Math.sin(a) * .42, .11, .1, .1, a)); }
  const lg = brgGeo('scheit', () => new T.CylinderGeometry(.045, .05, .62, 8));
  [0, 1.3, 2.5, 3.7, 4.9].forEach((a, i) => { const s = H.netz(lg, holz, Math.cos(a) * .12, .18, Math.sin(a) * .12); s.rotation.set(Math.sin(a) * -.75, 0, Math.cos(a) * .75); if(i === 4){ s.position.set(0, .06, .1); s.rotation.set(0, .6, Math.PI / 2); } g.add(s); });
  const glut = H.netz(new T.CircleGeometry(.24, 16), st.aussen, 0, .02, 0, false); glut.rotation.x = -Math.PI / 2; g.add(glut);
  const flammen = new T.Group(); [[0, 0, 0, 1.7], [.14, .02, .06, 1.25], [-.14, -.03, .04, 1.3], [.03, .08, -.12, 1.15], [-.04, .04, .13, 1.05]].forEach(([x, y, z, s]) => { const f = brgFlamme(H, st, s); f.position.set(x, .08 + y, z); flammen.add(f); }); g.add(flammen);
  const licht = new T.PointLight('#ff9a40', 1.5, 7); licht.position.set(0, .7, .3); g.add(licht);
  g.userData.flammen = flammen; g.userData.glut = glut; g.userData.licht = licht;
  g.userData.aktion = v => { const a = brgKlemm(v * 1.25, 0, 1); flammen.visible = a > .02; flammen.scale.set(.3 + .7 * a, .2 + .8 * a, .3 + .7 * a); glut.visible = v > .01; licht.intensity = 1.5 * a; };
  return g; }
/* Standfackel: Stiel mit Füßen und Feuerkorb */
function brgStandfackel(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#7a4e2a', .85), metall = H.farbe('#3a3430', .5, { metalness: .4 }), st = brgFlammStoffe(H);
  g.add(H.netz(new T.CylinderGeometry(.035, .045, 1.45, 8), holz, 0, .72, 0));
  [0, 2.1, 4.2].forEach(a => { const b = H.netz(new T.CylinderGeometry(.025, .025, .42, 6), holz, Math.cos(a) * .12, .16, Math.sin(a) * .12); b.rotation.set(Math.sin(a) * .7, 0, -Math.cos(a) * .7); g.add(b); });
  const korb = H.netz(new T.CylinderGeometry(.12, .07, .16, 10, 1, true), metall, 0, 1.5, 0); korb.material.side = T.DoubleSide; g.add(korb);
  g.add(H.netz(new T.CylinderGeometry(.1, .1, .05, 10), H.farbe('#4a3020', .9), 0, 1.53, 0));
  const fl = brgFlamme(H, st, 1.7); fl.position.y = 1.55; g.add(fl);
  const licht = new T.PointLight('#ffa04a', 1.5, 7); licht.position.set(0, 1.85, .3); g.add(licht);
  g.userData.aktion = v => { const a = brgKlemm(v * 1.25, 0, 1); fl.visible = a > .02; fl.scale.set(.4 + .8 * a, .2 + 1 * a, .4 + .8 * a); licht.intensity = 1.5 * a; };
  return g; }
/* Bild an der Wand: Höhlenmalerei (Tiere, Handabdrücke) */
function brgMalerei(H){ return H.leinwand(512, 340, (g, b, h) => { g.clearRect(0, 0, b, h);
  const rot = '#a8401e', ocker = '#d08a32', kohle = '#3a2414';
  const tier = (x, y, s, f, hoerner) => { g.fillStyle = f; g.strokeStyle = f; g.lineWidth = 6 * s; g.lineCap = 'round';
    g.beginPath(); g.ellipse(x, y, 62 * s, 30 * s, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - 30 * s, y - 18 * s, 32 * s, 24 * s, -.2, 0, 7); g.fill();
    g.beginPath(); g.ellipse(x - 70 * s, y - 6 * s, 18 * s, 14 * s, .3, 0, 7); g.fill();
    [[-40, 0], [-22, 4], [30, 2], [48, -2]].forEach(([dx, w]) => { g.beginPath(); g.moveTo(x + dx * s, y + 18 * s); g.lineTo(x + (dx + w) * s, y + 56 * s); g.stroke(); });
    g.beginPath(); g.moveTo(x + 60 * s, y - 6 * s); g.quadraticCurveTo(x + 82 * s, y + 4 * s, x + 76 * s, y + 26 * s); g.stroke();
    if(hoerner === 'hirsch'){ g.lineWidth = 4 * s; [[-72, -16, -90, -60], [-66, -18, -60, -64]].forEach(([a, c, d, e]) => { g.beginPath(); g.moveTo(x + a * s, y + c * s); g.lineTo(x + d * s, y + e * s); g.stroke(); g.beginPath(); g.moveTo(x + (a + d) / 2 * s, y + (c + e) / 2 * s); g.lineTo(x + ((a + d) / 2 - 14) * s, y + ((c + e) / 2 - 10) * s); g.stroke(); }); }
    else { g.lineWidth = 5 * s; g.beginPath(); g.arc(x - 76 * s, y - 24 * s, 12 * s, Math.PI * .9, Math.PI * 1.9); g.stroke(); } };
  g.globalAlpha = .9; tier(170, 105, 1.3, rot, 'wisent'); tier(370, 205, 1.1, kohle, 'hirsch'); tier(150, 265, .95, ocker, 'pferd');
  const hand = (x, y, f, r) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = f; g.beginPath(); g.ellipse(0, 0, 20, 24, 0, 0, 7); g.fill();
    [[-18, -28, -.5], [-7, -38, -.15], [5, -40, .05], [16, -34, .3], [26, -6, 1.1]].forEach(([fx, fy, fr]) => { g.beginPath(); g.ellipse(fx, fy, 6, 15, fr, 0, 7); g.fill(); }); g.restore(); };
  hand(420, 70, rot, .2); hand(470, 110, ocker, -.15); hand(330, 290, rot, .1);
  g.fillStyle = ocker; for(let i = 0; i < 9; i++){ g.beginPath(); g.arc(270 + i * 22, 40 + Math.sin(i) * 8, 6, 0, 7); g.fill(); }
  g.globalAlpha = 1; }); }
/* Geritzter Pfeil (hell auf dunklem Fels), zeigt nach rechts */
function brgPfeil(H){ return H.leinwand(256, 128, (g, b, h) => { g.clearRect(0, 0, b, h); g.lineCap = 'round'; g.lineJoin = 'round';
  const zug = (f, w, d) => { g.strokeStyle = f; g.lineWidth = w; g.beginPath(); g.moveTo(24 + d, 66 + d); g.lineTo(200 + d, 60 + d); g.stroke(); g.beginPath(); g.moveTo(160 + d, 22 + d); g.lineTo(212 + d, 60 + d); g.lineTo(164 + d, 102 + d); g.stroke(); };
  zug('rgba(20,10,5,.7)', 16, 3); zug('#efe2c8', 11, 0); zug('rgba(255,255,255,.6)', 4, -2); }); }
/* Schild mit Schlägel und Eisen (Bergbau-Zeichen, ohne Schrift) */
function brgSchild(H){ return H.leinwand(256, 160, (g, b, h) => { g.fillStyle = '#b07a42'; g.fillRect(0, 0, b, h); g.fillStyle = 'rgba(60,30,10,.25)'; for(let i = 0; i < 4; i++) g.fillRect(0, i * h / 4, b, 3);
  g.strokeStyle = '#5a3418'; g.lineWidth = 8; g.strokeRect(4, 4, b - 8, h - 8);
  g.lineCap = 'round'; g.strokeStyle = '#2a1a10'; g.lineWidth = 12; g.beginPath(); g.moveTo(70, 135); g.lineTo(186, 30); g.stroke(); g.beginPath(); g.moveTo(186, 135); g.lineTo(70, 30); g.stroke();
  g.fillStyle = '#2a1a10'; g.save(); g.translate(186, 30); g.rotate(-.74); g.fillRect(-34, -14, 68, 28); g.restore(); g.save(); g.translate(70, 30); g.rotate(.74); g.beginPath(); g.moveTo(-40, 6); g.lineTo(0, -12); g.lineTo(40, 6); g.lineTo(0, 0); g.fill(); g.restore(); }); }
/* Berg mit Schneegipfel */
function brgBerg(H, x, z, r, h, fels, schnee, dreh, viel){ const T = H.T, g = new T.Group(), seg = 7;
  const k = H.netz(new T.ConeGeometry(r, h, seg, 3), fels, 0, h / 2, 0, false); g.add(k);
  const anteil = viel ? .55 : .34, c = H.netz(new T.ConeGeometry(r * anteil * 1.03, h * anteil, seg, 1), schnee, 0, h - h * anteil / 2 + .05, 0, false); g.add(c);
  g.position.set(x, -2, z); g.rotation.y = dreh; return g; }

/* ===================== BÜHNE: GEBIRGE ===================== */
BUEHNEN.gebirge = {
  titel: 'Am Fuß eines Gebirges: Felswand mit altem Höhleneingang, Lore auf Schienen, Pfad, Bäume und Schneeberge',
  plaetze: { 1: 'vor dem Höhleneingang', 2: 'neben der Lore', 3: 'auf dem Pfad', 4: 'bei den Felsbrocken links', 5: 'unter dem Baum rechts', 6: 'am Fuß der Felswand links', 7: 'vorn links', 8: 'vorn rechts', 9: 'Mitte vorn', 10: 'auf dem Felsabsatz rechts' },
  aktion: 'Die Büsche vor dem Höhleneingang gehen zur Seite',
  bauen(o){ const { H, T, z } = neueBuehne('gebirge', o, { pos: [0, 1.7, 9.6], ziel: [0, 1.45, -3] }); const szene = z.szene, j = jz(o), winter = !!j.schnee;
    const hoehe = (x, zz) => (zz < -1.5 ? (-1.5 - zz) * .14 : 0) + Math.max(0, Math.abs(x) - 5) * .12 + brgRausch(x * .3, zz * .3, 3) * .04;
    z.hoehe = hoehe; szene.fog.near = 40; szene.fog.far = 320;
    const geroell = winter ? '#e4eaf2' : '#a49480';
    szene.add(bodenFeld(H, 110, 80, hoehe, (x, zz) => zz < -4.4 && Math.abs(x) < 12 ? geroell : (H.zufall() < .5 ? j.gras : j.gras2)));
    /* Felswand mit Stolleneingang */
    const OX = -.7, ZW = -5.6, OY = hoehe(OX, ZW - .3) - .06;
    const oben = x => Math.max(2.4, 4.3 + brgRausch(x * .6, 0, 2) * .6 + (x < -2 ? (-2 - x) * .45 : 0) - (x > 3 ? (x - 3) * .28 : 0));
    const wandZ = x => ZW + Math.max(0, Math.abs(x) - 5) * .35;
    const wand = brgFlaeche(H, 70, 20, (u, v) => { const x = -17 + 34 * u, top = oben(x), y = -.9 + v * (top + .9);
      let zz = wandZ(x) - (brgRausch(x * .9, y * .9, 1) + 1) * .32 + Math.sin(y * 2.3) * .1 - Math.pow(v, 3) * 1.1;
      const k = brgKlemm((1.45 - Math.abs(x - OX)) / .5, 0, 1) * brgKlemm((OY + 2.9 - y) / .5, 0, 1); zz = zz * (1 - k) + (wandZ(x) - .4) * k; return [x, y, zz]; },
      (x, y, zz, u, v) => { const top = oben(x); if(y > top - .3) return winter ? '#f2f6fa' : '#6f8c42'; if(winter && v > .7 && Math.sin(y * 5 + x) > .3) return '#e8eef4';
        const band = Math.floor(y * 1.7 + brgRausch(x * .4, 0, 5)) % 3; return band === 0 ? '#6c6662' : band === 1 ? '#7a736e' : '#5e5955'; });
    szene.add(wand);
    const loch = brgLoch(H, 1.5, 2.3, false); loch.position.set(OX, OY, ZW - .37); szene.add(loch);
    const holz = H.farbe('#7a4e2a', .85), rahmen = brgRahmen(H, holz, 1.5, 2.35); rahmen.position.set(OX, OY, ZW - .25); szene.add(rahmen);
    const schildM = H.farbe('#ffffff', .8, { map: brgSchild(H) }); schildM.userData.bildBehalten = true;
    szene.add(H.netz(new T.BoxGeometry(.62, .4, .04), schildM, OX, OY + 2.78, ZW - .1));
    /* Laterne am Rahmen: leuchtet abends und nachts */
    const lat = new T.Group(), latM = H.farbe('#fff2c0', .4, { emissive: new T.Color('#ffc060'), emissiveIntensity: o.zeit === 'nacht' || o.zeit === 'abend' ? 1.6 : .25 }); latM.name = 'fenster';
    lat.add(H.netz(new T.BoxGeometry(.18, .24, .18), latM, 0, 0, 0)); lat.add(H.netz(new T.ConeGeometry(.15, .12, 4), H.farbe('#2e2a28', .5), 0, .18, 0)); lat.add(H.netz(new T.BoxGeometry(.2, .03, .2), H.farbe('#2e2a28', .5), 0, -.13, 0));
    lat.add(H.netz(new T.CylinderGeometry(.008, .008, .2, 4), H.farbe('#2e2a28', .5), 0, .32, 0));
    lat.position.set(OX + 1.05, OY + 1.95, ZW - .05); szene.add(lat);
    if(o.zeit === 'nacht' || o.zeit === 'abend'){ const pl = new T.PointLight('#ffc070', o.zeit === 'nacht' ? 1.2 : .6, 7); pl.position.set(OX + 1.05, OY + 1.8, ZW + .4); szene.add(pl); }
    /* Schienen aus dem Stollen heraus, Prellbock am Ende */
    const S = [OX, ZW - .3], E = [1.3, -.6], dx = E[0] - S[0], dz = E[1] - S[1], L = Math.hypot(dx, dz), px = dz / L, pz = -dx / L, rw = Math.atan2(dx, dz);
    const schwelle = H.farbe('#6a4a2e', .9), schiene = H.farbe('#5a5a60', .35, { metalness: .6 }), sg = new T.BoxGeometry(.86, .06, .16), N = 12, punkte = [];
    for(let i = 0; i <= N; i++){ const t = i / N, x = S[0] + dx * t, zz = S[1] + dz * t, y = hoehe(x, zz); punkte.push([x, y, zz]); const s = H.netz(sg, schwelle, x, y + .02, zz); s.rotation.y = rw; szene.add(s); }
    [-1, 1].forEach(sd => { for(let i = 0; i < N; i++){ const a = punkte[i], b = punkte[i + 1], ax = a[0] + px * sd * .3, az = a[2] + pz * sd * .3, bx = b[0] + px * sd * .3, bz = b[2] + pz * sd * .3;
      const l = Math.hypot(bx - ax, bz - az, b[1] - a[1]), r = H.netz(new T.BoxGeometry(.06, .07, l + .02), schiene, (ax + bx) / 2, (a[1] + b[1]) / 2 + .085, (az + bz) / 2); r.lookAt(bx, b[1] + .085, bz); szene.add(r); } });
    const pb = new T.Group(); pb.add(H.netz(new T.BoxGeometry(.9, .22, .14), H.farbe('#d8302a', .6), 0, .45, 0)); pb.add(H.netz(new T.BoxGeometry(.2, .22, .145), H.farbe('#f4f4f0', .6), 0, .45, 0));
    [-1, 1].forEach(s => pb.add(H.netz(new T.BoxGeometry(.12, .5, .12), schwelle, s * .3, .25, -.06))); pb.position.set(E[0] + dx / L * .2, hoehe(E[0], E[1]), E[1] + dz / L * .2); pb.rotation.y = rw; szene.add(pb);
    const lore = brgLore(H, true), lt = .6, lx = S[0] + dx * lt, lz = S[1] + dz * lt; lore.position.set(lx, hoehe(lx, lz) + .1, lz); lore.rotation.y = Math.atan2(-dz, dx); szene.add(lore);
    /* Pfad von vorn zum Eingang */
    const weg = t => [.3 - 1.25 * t + .75 * Math.sin(t * Math.PI), 10 - 14.6 * t], wp = [], wi = [], WN = 50;
    for(let i = 0; i <= WN; i++){ const t = i / WN, [x, zz] = weg(t), [x2, z2] = weg(Math.min(1, t + .01)), [x1, z1] = weg(Math.max(0, t - .01)), tx = x2 - x1, tz = z2 - z1, tl = Math.hypot(tx, tz), nx = tz / tl, nz = -tx / tl, br = .66 - t * .24 + Math.sin(t * 19) * .05;
      [-1, 1].forEach(s => { const qx = x + nx * br * s, qz = zz + nz * br * s; wp.push(qx, hoehe(qx, qz) + .035, qz); }); if(i < WN){ const a = i * 2; wi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3)); wg.setIndex(wi); wg.computeVertexNormals();
    const pfad = new T.Mesh(wg, H.farbe(winter ? '#9a8a72' : '#c9ad80', .95, { side: T.DoubleSide })); pfad.receiveShadow = true; szene.add(pfad);
    /* Felsen: am Fuß der Wand, links vorn, Felsabsatz rechts */
    const fels = H.farbe('#8c8278', .95, { flatShading: true }), felsD = H.farbe('#7a7068', .95, { flatShading: true }), schneeM = H.farbe('#f7fafd', .9);
    [[-4.2, -5.0, .9], [-3.4, -5.3, .6], [-2.0, -5.3, .45], [.9, -5.35, .4], [1.8, -5.2, .55], [4.4, -4.6, .8], [-5.6, -3.8, 1.1]].forEach(([x, zz, s], i) => szene.add(brgFels(H, i % 2 ? fels : felsD, i, x, hoehe(x, zz) + s * .25, zz, s, s * .8, s * .9, i)));
    [[-3.2, -.9, .62], [-3.8, .1, .38], [-2.9, .35, .24], [2.6, 2.1, .2], [-2.3, 2.6, .16], [3.4, -2.6, .3]].forEach(([x, zz, s], i) => { szene.add(brgFels(H, i % 2 ? felsD : fels, i + 2, x, hoehe(x, zz) + s * .3, zz, s, s * .85, s, i * 1.3));
      if(winter && s > .3) { const k = H.netz(brgGeo('busch', () => new T.SphereGeometry(1, 14, 10)), schneeM, x, hoehe(x, zz) + s * .95, zz); k.scale.set(s * .7, s * .22, s * .7); szene.add(k); } });
    const absatzH = .78, ab = H.netz(new T.CylinderGeometry(.95, 1.15, absatzH + .3, 7), fels, 3.1, hoehe(3.1, -4.4) + (absatzH - .3) / 2, -4.4); ab.rotation.y = .3; szene.add(ab);
    if(winter){ const sd = H.netz(new T.CylinderGeometry(.97, .97, .06, 7), schneeM, 3.1, hoehe(3.1, -4.4) + absatzH + .02, -4.4); sd.rotation.y = .3; szene.add(sd); }
    szene.add(brgFels(H, felsD, 5, 3.9, hoehe(3.9, -5.1) + .9, -5.1, .7, .9, .7));
    /* Büsche vor dem Eingang (Lasche: gehen zur Seite) */
    const lb = j.laub || ['#3f6a34', '#4a7a3a', '#3a6030', '#355a2c'], bm1 = H.farbe(lb[1], .85), bm2 = H.farbe(lb[3] || lb[0], .85);
    const bL = brgBusch(H, bm1, bm2, winter ? schneeM : null), bR = brgBusch(H, bm2, bm1, winter ? schneeM : null), bz = ZW + .45; szene.add(bL); szene.add(bR);
    /* Werkzeug und Eimer am Eingang */
    const hk = brgHacke(H); hk.position.set(OX - 1.25, hoehe(OX - 1.25, ZW + .5), ZW + .5); hk.rotation.y = .5; szene.add(hk);
    const ei = dingEimer(H); ei.position.set(OX + 1.25, hoehe(OX + 1.25, ZW + .55), ZW + .55); szene.add(ei);
    const kiste = H.netz(new T.BoxGeometry(.6, .45, .45), H.farbe('#a8743e', .85), OX + 1.95, hoehe(OX + 1.95, ZW + .4) + .22, ZW + .4); kiste.rotation.y = -.2; szene.add(kiste);
    /* Bäume am Hang und oben auf der Felswand */
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    [[4.8, -6.4, 7], [6.2, -4.6, 8], [7.8, -6.8, 9], [-6.4, -4.4, 8], [-7.6, -2.2, 7], [9.4, -3.2, 8]].forEach(([x, zz, h]) => szene.add(bTanne(H, x, zz, hoehe(x, zz), h, rinde, bm)));
    szene.add(bBaum(H, 3.1, -1.8, hoehe(3.1, -1.8), 4.6, rinde, bm)); szene.add(bBaum(H, -4.9, -2.6, hoehe(-4.9, -2.6), 5.2, rinde, bm));
    [[3.5, -7.2], [5.4, -7.6], [-3.6, -7.3], [-6.2, -7.8], [1.6, -7.4]].forEach(([x, zz], i) => szene.add(bTanne(H, x, zz, oben(x) - .5, 3.2 + i % 2, rinde, bm)));
    if(!winter){ [[-3.0, -4.6, 'shrub_03'], [2.5, -4.9, 'shrub_04'], [-1.9, -1.6, 'fern_02'], [2.2, .9, 'fern_02'], [-2.6, 1.6, 'shrub_04']].forEach(([x, zz, n], i) => szene.add(H.kopie(n, n === 'fern_02' ? 1.6 : 1.1, x, hoehe(x, zz), zz, i)));
      const bl = j.bluete ? ['#f4e04a', '#ffffff', '#e86aa8', '#8a6ae8'] : ['#f4e04a', '#ffffff', '#e8604a'], kg = brgGeo('bluete', () => new T.SphereGeometry(.05, 8, 6));
      for(let i = 0; i < 26; i++){ const x = -3.2 + H.zufall() * 6.4, zz = -1.2 + H.zufall() * 6.5; if(Math.abs(x - weg((10 - zz) / 14.6)[0]) < .8) continue; szene.add(H.netz(kg, H.farbe(bl[i % bl.length], .6), x, hoehe(x, zz) + .06, zz, false)); } }
    /* Hügel und Schneeberge dahinter */
    const huegel = H.farbe(winter ? '#e4ecf4' : '#5d8a4a', 1);
    [[-26, -36, 20], [14, -40, 24]].forEach(([x, zz, r]) => { const k = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), huegel, x, -2, zz, false); k.scale.y = .32; szene.add(k); });
    const bergM = H.farbe(o.zeit === 'nacht' ? '#5a6478' : '#7f8ca2', .9, { flatShading: true }), bergM2 = H.farbe(o.zeit === 'nacht' ? '#4e586c' : '#6d7a92', .9, { flatShading: true }), gipfel = H.farbe('#f6f9fc', .8, { flatShading: true });
    [[-58, -95, 34, 44, bergM], [-14, -120, 40, 56, bergM2], [26, -100, 32, 46, bergM], [62, -110, 36, 50, bergM2], [6, -80, 22, 30, bergM]].forEach(([x, zz, r, h, m], i) => szene.add(brgBerg(H, x, zz, r, h, m, gipfel, i * .7, winter)));
    /* Aktion: Büsche gehen zur Seite, der Eingang wird frei */
    z.aktion = v => { const e = v * v * (3 - 2 * v);
      bL.position.set(OX - .45 - 1.35 * e, hoehe(OX - .45 - 1.35 * e, bz) - .05, bz + .25 * e); bL.rotation.z = .12 * Math.sin(e * Math.PI); bL.scale.setScalar(1.05 - .15 * e);
      bR.position.set(OX + .45 + 1.45 * e, hoehe(OX + .45 + 1.45 * e, bz) - .05, bz + .25 * e); bR.rotation.z = -.12 * Math.sin(e * Math.PI); bR.scale.setScalar(1.05 - .15 * e); };
    z.aktion(o.lasche === 'ort' ? 0 : 1);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: (y || 0) + hoehe(x, zz), z: zz, dreh: dreh || 0 }; };
    P(1, -.95, -3.8, .1); P(2, 1.75, -3.0, -.3); P(3, .35, .9, 0); P(4, -2.5, -.6, .35); P(5, 2.45, -1.0, -.35);
    P(6, -2.7, -4.0, .3); P(7, -1.1, 3.5, .3); P(8, 1.1, 3.5, -.3); P(9, 0, 4.6, 0); P(10, 3.1, -4.4, -.35, absatzH);
    return z; }
};

/* ===================== BÜHNE: HÖHLE ===================== */
BUEHNEN.hoehle = {
  titel: 'Höhle wie ein Labyrinth: Felswände mit Gängen, Fackeln, Goldadern, Tropfsteinen, Holzstützen und Höhlenmalerei',
  plaetze: { 1: 'vor dem Gang geradeaus', 2: 'am linken Gang', 3: 'am rechten Gang bei der Goldader', 4: 'an der Höhlenmalerei', 5: 'bei den Tropfsteinen links', 6: 'an der Holzstütze rechts', 7: 'mitten in der Höhle', 8: 'vorn links', 9: 'vorn rechts', 10: 'Mitte vorn' },
  aktion: 'Die Fackeln gehen nacheinander an, die Höhle wird hell',
  bauen(o){ const { H, T, z } = neueBuehne('hoehle', o, { pos: [0, 1.6, 8.4], ziel: [0, 1.2, -3] }); const s = z.szene;
    const W = 3.3, Z0 = -6.2, VORN = 9.5, DECKE = 4.15;
    /* Licht: dunkel-warm, Sonne als weiches Licht von vorn (wie aus dem Eingang hinter dem Betrachter) */
    s.background = new T.Color('#140d08'); s.environment = null; s.fog = new T.Fog('#1c130c', 16, 42);
    z.sonne.position.set(3, 8, 13); z.sonne.color.set('#ffd8b0'); z.sonne.intensity = o.zeit === 'nacht' ? .35 : .6; Object.assign(z.sonne.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
    z.hemi.color.set('#ffd2a8'); z.hemi.groundColor.set('#4a3626'); z.hemi.intensity = .45;
    /* Boden aus Stein mit Geröll */
    const bt = H.leinwand(512, 512, (g, b, h) => { g.fillStyle = '#6e5c4a'; g.fillRect(0, 0, b, h);
      for(let i = 0; i < 260; i++){ g.fillStyle = H.zufall() < .5 ? 'rgba(40,26,14,.16)' : 'rgba(210,180,140,.12)'; g.beginPath(); g.ellipse(H.zufall() * b, H.zufall() * h, 10 + H.zufall() * 40, 6 + H.zufall() * 24, H.zufall() * 3, 0, 7); g.fill(); }
      for(let i = 0; i < 220; i++){ const x = H.zufall() * b, y = H.zufall() * h, r = 2 + H.zufall() * 6; g.fillStyle = 'rgba(30,20,12,.45)'; g.beginPath(); g.arc(x + 1.5, y + 1.5, r, 0, 7); g.fill(); g.fillStyle = H.zufall() < .5 ? '#9a8670' : '#857260'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
    bt.wrapS = bt.wrapT = T.RepeatWrapping; bt.repeat.set(2.2, 4.6); const bodenM = H.farbe('#ffffff', .95, { map: bt }); bodenM.userData.bildBehalten = true;
    const boden = H.netz(new T.PlaneGeometry(2 * W + 1.4, VORN - Z0 + .8), bodenM, 0, 0, (VORN + Z0) / 2, false); boden.rotation.x = -Math.PI / 2; s.add(boden);
    /* Felswände: Rückwand, links, rechts; Decke. Ebene Flecken für Gänge, Bilder und Fackeln */
    const wandFarbe = (a, y) => { const band = Math.floor(y * 1.9 + brgRausch(a * .5, 0, 7) * 1.4) % 3; return band === 0 ? '#6e5a48' : band === 1 ? '#7d6852' : '#5f4d3d'; };
    const fHinten = [[-.95, .95, -1, 2.55, .36], [-3.25, -1.35, 1.9, 3.35, .1], [1.75, 2.95, 1.2, 1.85, .1], [-1.3, -1.0, 1.6, 2.3, .14], [1.0, 1.3, 1.6, 2.3, .14]];
    const fLinks = [[-4.15, -2.65, -1, 2.2, .36], [-2.15, -1.65, 1.6, 2.3, .14], [-5.55, -5.05, 1.6, 2.3, .14]];
    const fRechts = [[-4.35, -2.85, -1, 2.3, .36], [-2.15, -1.65, 1.6, 2.3, .14]];
    const hintenZ = (x, y) => Z0 - brgVersatz(x, y, 1, .6, fHinten), linksX = (zz, y) => -W - brgVersatz(zz, y, 2, .55, fLinks), rechtsX = (zz, y) => W + brgVersatz(zz, y, 3, .55, fRechts);
    const deckeY = (x, zz) => DECKE + (brgRausch(x * .8, zz * .8, 4) + .4) * .32;
    s.add(brgFlaeche(H, 34, 22, (u, v) => { const x = -W - .8 + (2 * W + 1.6) * u, y = -.2 + v * 5; return [x, y, hintenZ(x, y)]; }, (x, y) => wandFarbe(x, y)));
    s.add(brgFlaeche(H, 40, 22, (u, v) => { const zz = Z0 - .8 + (VORN - Z0 + .8) * u, y = -.2 + v * 5; return [linksX(zz, y), y, zz]; }, (x, y, zz) => wandFarbe(zz, y)));
    s.add(brgFlaeche(H, 40, 22, (u, v) => { const zz = Z0 - .8 + (VORN - Z0 + .8) * u, y = -.2 + v * 5; return [rechtsX(zz, y), y, zz]; }, (x, y, zz) => wandFarbe(zz + 3, y)));
    const decke = brgFlaeche(H, 26, 34, (u, v) => { const x = -W - .8 + (2 * W + 1.6) * u, zz = Z0 - .8 + (VORN - Z0 + .8) * v; return [x, deckeY(x, zz), zz]; }, (x, y, zz) => brgRausch(x, zz, 6) > .3 ? '#4e3e30' : '#5a4838'); decke.castShadow = false; s.add(decke);
    /* Drei Gänge: dunkle Öffnungen, zwei mit Holzrahmen */
    const holz = H.farbe('#7a4e2a', .85), holzD = H.farbe('#5e3c20', .85);
    const gH = brgLoch(H, 1.5, 2.35, true); gH.position.set(0, 0, Z0 - .36 + .03); s.add(gH);
    const rH = brgRahmen(H, holz, 1.5, 2.3); rH.position.set(0, 0, Z0 - .2); s.add(rH);
    const gL = brgLoch(H, 1.3, 2.05, true); gL.position.set(-W - .36 + .03, 0, -3.4); gL.rotation.y = Math.PI / 2; s.add(gL);
    const gR = brgLoch(H, 1.3, 2.15, true); gR.position.set(W + .36 - .03, 0, -3.6); gR.rotation.y = -Math.PI / 2; s.add(gR);
    const rR = brgRahmen(H, holzD, 1.3, 2.1); rR.position.set(W + .22, 0, -3.6); rR.rotation.y = -Math.PI / 2; s.add(rR);
    /* Felsrand um den linken Gang */
    const felsM = H.farbe('#6a5644', .95, { flatShading: true }), felsH = H.farbe('#80694f', .95, { flatShading: true });
    [[-2.6, .3, .32], [-2.5, 1.2, .3], [-2.75, 1.9, .28], [-3.4, 2.25, .3], [-4.05, 1.9, .28], [-4.3, 1.1, .3], [-4.2, .3, .32]].forEach(([zz, y, r], i) => s.add(brgFels(H, i % 2 ? felsM : felsH, i, -W + .05, y, zz, r, r, r * .7, i)));
    /* Holzstützen quer durch die Höhle */
    [-1].forEach(zz => { [-1, 1].forEach(sd => s.add(H.netz(new T.BoxGeometry(.24, 3.7, .24), holz, sd * (W - .28), 1.85, zz)));
      s.add(H.netz(new T.BoxGeometry(2 * W, .28, .3), holz, 0, 3.62, zz)); [-1, 1].forEach(sd => { const st = H.netz(new T.BoxGeometry(.14, .8, .14), holz, sd * (W - .58), 3.3, zz); st.rotation.z = -sd * .7; s.add(st); }); });
    /* Höhlenmalerei an der Rückwand links, geritzter Pfeil rechts */
    const malM = new T.MeshStandardMaterial({ map: brgMalerei(H), alphaTest: .3, roughness: .95 }); malM.userData.bildBehalten = true;
    s.add(H.netz(new T.PlaneGeometry(1.95, 1.3), malM, -2.3, 2.62, Z0 - .1 + .03, false));
    const pfM = new T.MeshStandardMaterial({ map: brgPfeil(H), alphaTest: .3, roughness: .95 }); pfM.userData.bildBehalten = true;
    s.add(H.netz(new T.PlaneGeometry(1.1, .55), pfM, 2.35, 1.52, Z0 - .1 + .03, false));
    /* Goldadern mit Glitzern */
    const gold = brgGoldStoff(H), glitz = brgGlitzer(H);
    const ader = (pk, n) => { const kurve = new T.CatmullRomCurve3(pk.map(p => new T.Vector3(p[0], p[1], p[2]))); s.add(H.netz(new T.TubeGeometry(kurve, 28, .04, 5), gold, 0, 0, 0, false));
      for(let i = 0; i < n; i++){ const p = kurve.getPoint((i + .5) / n); s.add(brgFels(H, gold, i, p.x, p.y, p.z, .06 + (i % 3) * .015)); s.add(brgFunkel(H, glitz, p.x + (i % 2 ? .06 : -.05), p.y + .08, p.z, 1.1)); } };
    const aufH = (x, y) => [x, y, hintenZ(x, y) + .07], aufR = (zz, y) => [rechtsX(zz, y) - .07, y, zz], aufL = (zz, y) => [linksX(zz, y) + .07, y, zz];
    ader([aufH(1.55, 3.3), aufH(1.95, 2.95), aufH(2.3, 3.1), aufH(2.7, 2.6), aufH(3.1, 2.75)], 5);
    ader([aufH(2.0, 2.5), aufH(2.4, 2.25), aufH(2.9, 2.35)], 3);
    ader([aufR(-4.7, 1.0), aufR(-5.0, 1.5), aufR(-5.4, 1.35), aufR(-5.8, 1.9)], 4);
    ader([aufR(-2.6, 2.6), aufR(-2.3, 2.9), aufR(-1.9, 2.75)], 3);
    ader([aufL(-5.9, 2.7), aufL(-5.6, 3.0), aufL(-4.9, 2.85), aufL(-4.5, 3.2)], 4);
    /* Tropfsteine an der Decke und am Boden */
    const tropf = H.farbe('#b8a284', .8), tg = brgGeo('tropf', () => new T.ConeGeometry(.14, 1, 8));
    [[-2.6, -5.6, .8], [-1.6, -4.8, .5], [-.4, -5.2, .7], [.8, -4.4, .45], [1.9, -5.5, .9], [2.7, -4.2, .6], [-2.8, -2.4, .7], [2.8, -2.6, .55], [-1.9, -3.6, .4], [1.4, -2.8, .35], [-.9, -2.0, .5], [.3, -3.4, .6], [2.2, -1.6, .4], [-2.4, -1.3, .55], [-.2, -6.0, .5], [1.0, -1.8, .3]].forEach(([x, zz, l], i) => {
      const k = H.netz(tg, tropf, x, deckeY(x, zz) - l / 2 + .12, zz); k.rotation.x = Math.PI; k.scale.set(.8 + (i % 3) * .25, l, .8 + (i % 3) * .25); s.add(k); });
    [[-2.85, -1.7, .9, 1.2], [-2.45, -2.1, .55, .9], [-2.95, -.9, .5, .8], [-2.7, -5.5, .7, 1], [2.8, -5.6, .6, 1], [2.5, -5.0, .35, .7], [-2.0, -5.9, .4, .8], [1.25, -5.9, .45, .8]].forEach(([x, zz, l, r]) => {
      const k = H.netz(tg, tropf, x, l / 2, zz); k.scale.set(r * 1.6, l, r * 1.6); s.add(k); s.add(brgFels(H, tropf, 1, x, .05, zz, .22 * r, .12, .22 * r)); });
    /* Geröll an den Wänden, ein paar große Brocken */
    for(let i = 0; i < 44; i++){ const seite = i % 3, t = H.zufall(), r = .06 + H.zufall() * .17; let x, zz;
      if(seite === 0){ x = -W + .25 + H.zufall() * .35; zz = Z0 + .4 + t * 9; if(zz > -4.3 && zz < -2.5) continue; }
      else if(seite === 1){ x = W - .25 - H.zufall() * .35; zz = Z0 + .4 + t * 9; if(zz > -4.5 && zz < -2.7) continue; }
      else { x = -W + .4 + t * (2 * W - .8); zz = Z0 + .25 + H.zufall() * .35; if(Math.abs(x) < 1.1) continue; }
      s.add(brgFels(H, i % 2 ? felsM : felsH, i, x, r * .4, zz, r, r * .75, r, i)); }
    [[-2.75, .6, .55], [2.85, .9, .5], [2.75, -5.0, .4], [-2.9, 2.6, .6], [2.9, 2.8, .65]].forEach(([x, zz, r], i) => s.add(brgFels(H, i % 2 ? felsH : felsM, i + 2, x, r * .45, zz, r, r * .8, r * .9, i)));
    /* Dinge der Bergleute */
    const hk = brgHacke(H); hk.position.set(-2.55, 0, -4.9); hk.rotation.y = .9; s.add(hk);
    const kr = brgKristalle(H); kr.position.set(2.65, 0, -2.0); kr.rotation.y = -.8; s.add(kr);
    const gh = brgGold(H, .8); gh.position.set(.95, 0, -5.55); s.add(gh);
    const ki = H.netz(new T.BoxGeometry(.55, .4, .42), holz, -1.15, .2, -5.75); ki.rotation.y = .25; s.add(ki);
    /* Fackeln: links vorn, Rückwand links und rechts, rechts vorn, links hinten */
    const st = brgFlammStoffe(H), fackeln = [];
    const fackelAn = (x, y, zz, dreh) => { const f = brgWandfackel(H, st); f.position.set(x, y, zz); f.rotation.y = dreh; s.add(f); fackeln.push(f); };
    fackelAn(-1.15, 2.0, hintenZ(-1.15, 2.0) + .02, 0);
    fackelAn(linksX(-1.9, 2.0) + .02, 2.0, -1.9, Math.PI / 2);
    fackelAn(1.15, 2.0, hintenZ(1.15, 2.0) + .02, 0);
    fackelAn(rechtsX(-1.9, 2.0) - .02, 2.0, -1.9, -Math.PI / 2);
    fackelAn(linksX(-5.3, 2.0) + .02, 2.0, -5.3, Math.PI / 2);
    /* Aktion: Fackeln gehen nacheinander an, die Höhle wird hell */
    const s0 = z.sonne.intensity, h0 = z.hemi.intensity, b0 = z.belichtung !== undefined ? z.belichtung : 1, n = fackeln.length;
    z.aktion = v => { fackeln[0].userData.stark = 2.4; fackeln.forEach((f, i) => { const a = i === 0 ? 1 : brgKlemm((v - (i - 1) / (n - 1) * .8) / .2, 0, 1);
        f.userData.flamme.visible = a > .02; f.userData.flamme.scale.setScalar(.9 * (.3 + .7 * a)); f.userData.licht.intensity = f.userData.stark * a; });
      z.sonne.intensity = s0 * (.3 + .7 * v); z.hemi.intensity = h0 * (.55 + .45 * v); z.belichtung = b0 * (.7 + .3 * v); };
    z.aktion(o.lasche === 'ort' ? 0 : 1);
    z.hoehe = () => 0;
    const P = (k, x, zz, dreh) => { z.plaetze[k] = { x, y: 0, z: zz, dreh: dreh || 0 }; };
    P(1, 0, -4.6, 0); P(2, -2.2, -3.3, .45); P(3, 2.2, -3.2, -.45); P(4, -1.65, -5.2, .2); P(5, -1.8, -1.0, .3);
    P(6, 1.8, -1.0, -.3); P(7, 0, .5, 0); P(8, -1.05, 3.0, .3); P(9, 1.05, 3.0, -.3); P(10, 0, 4.4, 0);
    return z; }
};

/* ===================== TEILE ===================== */
TEILE.fackel = { art: 'ding', text: 'Standfackel mit Feuerkorb (Flamme kann angehen)', aktion: 'Die Flamme der Fackel geht an', bauen: H => brgStandfackel(H) };
TEILE.goldklumpen = { art: 'ding', text: 'Haufen glänzender Goldklumpen', bauen: H => brgGold(H, 1.2) };
TEILE.edelsteine = { art: 'ding', text: 'bunte Kristalle auf einem Stein', bauen: H => brgKristalle(H) };
TEILE.lagerfeuer = { art: 'ding', text: 'Lagerfeuer im Steinkreis (Feuer kann angehen)', aktion: 'Das Lagerfeuer fängt an zu brennen', bauen: H => brgLagerfeuer(H) };
TEILE.spitzhacke = { art: 'ding', text: 'Spitzhacke, an einen Stein gelehnt', bauen: H => brgHacke(H) };
TEILE.lore = { art: 'ding', text: 'kleine Lore (Grubenwagen) voller Gold', bauen: H => brgLore(H, true) };
TEILE.felsbrocken = { art: 'ding', text: 'großer Felsbrocken (im Winter mit Schnee)', bauen: (H, c) => { const T = H.T, g = new T.Group(), m = H.farbe('#8c8278', .95, { flatShading: true }), m2 = H.farbe('#7a7068', .95, { flatShading: true });
  g.add(brgFels(H, m, 3, 0, .42, 0, .72, .62, .62, .4)); g.add(brgFels(H, m2, 1, .62, .14, .22, .24, .22, .22)); g.add(brgFels(H, m2, 4, -.55, .1, .3, .16));
  const winter = c && c.jahreszeit === 'winter' && c.ort !== 'hoehle', k = H.netz(brgGeo('busch', () => new T.SphereGeometry(1, 14, 10)), H.farbe(winter ? '#f7fafd' : '#6a8a3a', .9), -.05, .86, -.05);
  k.scale.set(.42, .1, .38); if(winter || (c && c.ort !== 'hoehle')) g.add(k); return g; } };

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

/* ===================== BÜHNEN: FANTASIE =====================
   blumenwiese: Blumenwiese aus Sicht eines Käfers (riesige Halme und Blüten, Apfelbaumstamm am Rand).
   waldweg: breiter Waldweg durch Laubwald mit Kastanienbäumen, Tannen, Gebüsch, Pilzen und Baumstumpf.
   schlosshof: Innenhof eines Märchenschlosses mit Türmen, Tor, Brunnen, Treppe, Blumenbeeten und Laternen.
   Teile: kutsche, zauberstab, krone, schatztruhe, kastanien, fliegenpilz, brunnen, apfelbaum.
   Alle Hilfsfunktionen dieser Datei beginnen mit fan. */

/* ---------- allgemeine Helfer ---------- */
function fanBild(H, tex){ const m = new H.T.MeshStandardMaterial({ map: tex, alphaTest: .5, side: H.T.DoubleSide, roughness: .8 }); m.userData.bildBehalten = true; return m; }
function fanUV(geo, su, sv){ const uv = geo.attributes.uv; for(let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; }
function fanNeu(eltern, m){ eltern.add(m); return m; }
function fanKlemm(v){ return Math.max(0, Math.min(1, v)); }
/* Grashalm: schmal, spitz, nach vorn gebogen (Höhe 1, wird skaliert) */
function fanHalmGeo(T){ const g = new T.PlaneGeometry(1, 1, 1, 8), p = g.attributes.position;
  for(let i = 0; i < p.count; i++){ const y = p.getY(i) + .5; p.setXYZ(i, p.getX(i) * (1 - y * .94), y, y * y * .3); }
  g.computeVertexNormals(); return g; }
/* Blütenbilder: Gänseblümchen (weiß mit rosa Spitzen) und Löwenzahn (viele gelbe Zungen) */
function fanBluetenTex(H, art){ return H.leinwand(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.translate(128, 128);
  if(art === 'gaense'){ for(let i = 0; i < 26; i++){ c.save(); c.rotate(i / 26 * Math.PI * 2); const v = c.createLinearGradient(0, -30, 0, -124); v.addColorStop(0, '#ffffff'); v.addColorStop(.72, '#fdf8fa'); v.addColorStop(1, '#f07aa0');
      c.fillStyle = v; c.beginPath(); c.ellipse(0, -76, 11, 50, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = 'rgba(170,140,150,.55)'; c.lineWidth = 1.5; c.stroke(); c.restore(); }
    c.fillStyle = '#f6c21a'; c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.fill(); }
  else { for(let r = 0; r < 3; r++){ const n = 34 - r * 8, l = 120 - r * 32; for(let i = 0; i < n; i++){ c.save(); c.rotate((i + r * .5) / n * Math.PI * 2); c.fillStyle = ['#f7c814', '#ffd83a', '#eeae00'][(i + r) % 3];
      c.beginPath(); c.ellipse(0, -l / 2, 6.5, l / 2, 0, 0, Math.PI * 2); c.fill(); c.restore(); } } } }); }
/* Mauersteine (für Schloss und Brunnen) */
function fanSteinTex(H, farben, fuge){ const t = H.leinwand(256, 256, (c, b, h) => { c.fillStyle = fuge; c.fillRect(0, 0, b, h);
  for(let r = 0; r < 4; r++) for(let k = -1; k < 3; k++){ const x = k * 128 + (r % 2) * 64, y = r * 64; c.fillStyle = farben[Math.floor(H.zufall() * farben.length)]; c.fillRect(x + 4, y + 4, 120, 56); } });
  t.wrapS = t.wrapT = H.T.RepeatWrapping; return t; }
/* Herz-Blatt (Klee), Spitze-Blatt (Laub), gezacktes Löwenzahnblatt; Länge 1, zeigt nach +y */
function fanFormen(T){ const herz = new T.Shape(); herz.moveTo(0, 0); herz.bezierCurveTo(-.5, .2, -.6, .85, -.24, .96); herz.bezierCurveTo(-.1, 1, 0, .92, 0, .8); herz.bezierCurveTo(0, .92, .1, 1, .24, .96); herz.bezierCurveTo(.6, .85, .5, .2, 0, 0);
  const blatt = new T.Shape(); blatt.moveTo(0, 0); blatt.bezierCurveTo(-.4, .25, -.3, .75, 0, 1); blatt.bezierCurveTo(.3, .75, .4, .25, 0, 0);
  const zack = new T.Shape(); zack.moveTo(-.06, 0); for(let i = 1; i <= 5; i++){ const y = i * .19; zack.lineTo(-.2 - (5 - i) * .025, y - .12); zack.lineTo(-.07, y); } zack.lineTo(0, 1.05); for(let i = 5; i >= 1; i--){ const y = i * .19; zack.lineTo(.07, y); zack.lineTo(.2 + (5 - i) * .025, y - .12); } zack.lineTo(.06, 0);
  return { herz: new T.ShapeGeometry(herz, 10), blatt: new T.ShapeGeometry(blatt, 10), zack: new T.ShapeGeometry(zack) }; }
/* Fünfzackiger Stern als flaches Teil mit etwas Dicke */
function fanSternGeo(T, r, tiefe){ const s = new T.Shape(); for(let i = 0; i < 10; i++){ const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; if(i) s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const g = new T.ExtrudeGeometry(s, { depth: tiefe, bevelEnabled: true, bevelThickness: tiefe * .4, bevelSize: r * .06, bevelSegments: 1 }); g.translate(0, 0, -tiefe / 2); return g; }

/* ---------- Pflanzen der Blumenwiese (riesig, Maßstab eines Käfers) ---------- */
function fanWieseStoffe(H){ const T = H.T;
  return { stielG: new T.CylinderGeometry(.06, .09, 1, 10), stiel: H.farbe('#5a9a34', .7), scheibeG: new T.CircleGeometry(.55, 28), kugelG: new T.SphereGeometry(1, 18, 12),
    gaense: fanBild(H, fanBluetenTex(H, 'gaense')), loewen: fanBild(H, fanBluetenTex(H, 'loewen')), gelb: H.farbe('#f6c418', .6), kelch: H.farbe('#4f8a2e', .7),
    mohnG: new T.SphereGeometry(.5, 18, 12), mohn: H.farbe('#e2281e', .5, { side: T.DoubleSide }), mohnKern: H.farbe('#3c4a2a', .6), schwarz: H.farbe('#1e1a16', .6),
    blatt: H.farbe('#4e9a36', .7, { side: T.DoubleSide }), formen: fanFormen(T) }; }
function fanStiel(H, M, g, hoehe, dicke){ const st = H.netz(M.stielG, M.stiel, 0, hoehe / 2, 0); st.scale.set(dicke || 1, hoehe, dicke || 1); g.add(st); }
function fanGaensebluemchen(H, M, hoehe){ const T = H.T, g = new T.Group(); fanStiel(H, M, g, hoehe, .7);
  const kopf = new T.Group(); kopf.position.y = hoehe; kopf.rotation.x = .3; g.add(kopf);
  const k = H.netz(M.kugelG, M.kelch, 0, 0, -.06); k.scale.set(.16, .16, .1); kopf.add(k);
  const s = H.netz(M.scheibeG, M.gaense, 0, 0, 0); kopf.add(s);
  const m = H.netz(M.kugelG, M.gelb, 0, 0, .02); m.scale.set(.15, .15, .07); kopf.add(m);
  g.userData.bluete = s; return g; }
/* Mohn: vier große rote Blütenblätter um einen dunklen Kern; offen 0 (Knospe) bis 1 (ganz offen) */
function fanMohn(H, M, hoehe){ const T = H.T, g = new T.Group(); fanStiel(H, M, g, hoehe, .85);
  const kopf = new T.Group(); kopf.position.y = hoehe; kopf.rotation.x = .55; g.add(kopf); const blaetter = [];
  for(let i = 0; i < 4; i++){ const d = new T.Group(); d.rotation.y = i * Math.PI / 2 + .4; kopf.add(d); const kp = new T.Group(); d.add(kp);
    const b = H.netz(M.mohnG, M.mohn, 0, .44, 0); b.scale.set(1.05, 1, .2); kp.add(b); blaetter.push(kp); }
  const kern = H.netz(M.kugelG, M.mohnKern, 0, .12, 0); kern.scale.set(.17, .14, .17); kopf.add(kern);
  const ring = H.netz(new T.TorusGeometry(.2, .05, 6, 16), M.schwarz, 0, .1, 0); ring.rotation.x = Math.PI / 2; kopf.add(ring);
  g.userData.offen = v => blaetter.forEach(kp => kp.rotation.x = .12 + 1.05 * v); g.userData.offen(1); return g; }
function fanLoewenzahn(H, M, hoehe){ const T = H.T, g = new T.Group(); fanStiel(H, M, g, hoehe, .8);
  const kopf = new T.Group(); kopf.position.y = hoehe; kopf.rotation.x = .35; g.add(kopf);
  const k = H.netz(new T.ConeGeometry(.3, .4, 10), M.kelch, 0, 0, -.2); k.rotation.x = -Math.PI / 2; kopf.add(k);
  kopf.add(H.netz(new T.CircleGeometry(.62, 28), M.loewen, 0, 0, 0));
  const m = H.netz(M.kugelG, M.gelb, 0, 0, .02); m.scale.set(.32, .32, .16); kopf.add(m);
  for(let i = 0; i < 6; i++){ const b = H.netz(M.formen.zack, M.blatt, 0, .03, 0); b.scale.setScalar(1.2 + (i % 3) * .25); b.rotation.order = 'YXZ'; b.rotation.y = i * 1.05 + .3; b.rotation.x = -1.25; g.add(b); }
  return g; }
/* Pusteblume: Kugel aus Schirmchen; setze(v) lässt die Schirmchen davonfliegen */
function fanPusteblume(H, M, hoehe){ const T = H.T, g = new T.Group(); fanStiel(H, M, g, hoehe, .75);
  const kopf = new T.Group(); kopf.position.y = hoehe; g.add(kopf);
  fanNeu(kopf, H.netz(M.kugelG, H.farbe('#d8d0a8', .8), 0, 0, 0)).scale.setScalar(.12);
  const flaum = new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .45, depthWrite: false, roughness: .9 }); flaum.userData.ohneUmriss = true;
  const kugel = H.netz(new T.SphereGeometry(.55, 20, 14), flaum, 0, 0, 0, false); kopf.add(kugel);
  const weiss = tierHilfen(H).ohne(H.farbe('#ffffff', .6, { side: T.DoubleSide })), stielG = new T.CylinderGeometry(.008, .008, .42, 4), schirmG = new T.ConeGeometry(.11, .08, 8, 1, true), oben = new T.Vector3(0, 1, 0), samen = [], n = 46;
  for(let i = 0; i < n; i++){ const y = 1 - 2 * (i + .5) / n; if(y < -.6) continue; const r = Math.sqrt(1 - y * y), a = i * 2.39996, dir = new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
    const s = new T.Group(); s.quaternion.setFromUnitVectors(oben, dir); s.add(H.netz(stielG, weiss, 0, .21, 0, false)); const sch = H.netz(schirmG, weiss, 0, .44, 0, false); sch.rotation.x = Math.PI; s.add(sch);
    s.userData.dir = dir; s.userData.ab = H.zufall() * .55; s.userData.wink = H.zufall() * 6; samen.push(s); kopf.add(s); }
  g.userData.setze = v => { samen.forEach(s => { const t = fanKlemm((v - s.userData.ab) / .45), d = s.userData.dir;
      s.position.set(d.x * t * 1.2 + t * 3.4 + Math.sin(t * 5 + s.userData.wink) * .35 * t, d.y * t * 1.2 + t * t * 2.6, d.z * t * 1.2 + t * 1.1); });
    flaum.opacity = .45 * (1 - v); };
  return g; }
function fanKlee(H, M, hoehe, vier){ const T = H.T, g = new T.Group(); fanStiel(H, M, g, hoehe, .5); const n = vier ? 4 : 3, blaetter = [];
  for(let i = 0; i < n; i++){ const d = new T.Group(); d.position.y = hoehe; d.rotation.y = i * Math.PI * 2 / n + .5; g.add(d);
    const b = H.netz(M.formen.herz, M.blatt, 0, 0, 0); b.rotation.x = -Math.PI / 2 + .22; b.scale.setScalar(.8); d.add(b); blaetter.push(b); }
  return g; }
function fanTropfen(H, r){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H);
  const m = new T.MeshStandardMaterial({ color: '#d8f0ff', transparent: true, opacity: .55, roughness: .05, metalness: .1 }); m.userData.ohneUmriss = true;
  const k = H.netz(new T.SphereGeometry(r, 18, 12), m, 0, r * .85, 0, false); k.scale.y = .85; g.add(k);
  g.add(H.netz(new T.SphereGeometry(r * .22, 8, 6), ohne(H.leuchtend('#ffffff')), r * .35, r * 1.25, r * .55, false)); return g; }

BUEHNEN.blumenwiese = {
  titel: 'Blumenwiese aus Sicht eines Käfers: riesige Grashalme, Mohn, Gänseblümchen, Löwenzahn, Pusteblume, Klee und ein Apfelbaumstamm',
  plaetze: { 1: 'vor dem Apfelbaumstamm', 2: 'unter der großen Mohnblume', 3: 'bei der Pusteblume', 4: 'Wiese Mitte links', 5: 'Wiese Mitte rechts', 6: 'auf dem flachen Kieselstein', 7: 'neben dem Kleeblatt', 8: 'vorn links', 9: 'vorn rechts', 10: 'Mitte vorn beim Tautropfen' },
  aktion: 'Die Knospen öffnen sich und die Pusteblume verliert ihre Schirmchen',
  bauen(o){ const { H, T, z } = neueBuehne('blumenwiese', o, { pos: [0, 1.0, 10], ziel: [0, 2.3, 0] }); const szene = z.szene, j = jz(o), winter = !!j.schnee, herbst = o.jahreszeit === 'herbst';
    const hoehe = (x, zz) => .06 * Math.sin(x * .9 + 1) * Math.cos(zz * .7) + (zz < -16 ? Math.min(1.5, (-16 - zz) * .1) : 0);
    z.hoehe = hoehe;
    szene.add(bodenFeld(H, 90, 90, hoehe, () => H.zufall() < .5 ? j.gras : j.gras2));
    const PL = [[-1.4, -2.6], [.4, -3.9], [1.9, -2.6], [-1.1, .4], [.9, .3], [2.3, -.6], [-2.2, -.9], [-1.2, 3.6], [1.3, 3.6], [.1, 1.9]];
    const frei = (x, zz, a) => PL.every(([px, pz]) => Math.hypot(x - px, zz - pz) > (a || .9));
    const M = fanWieseStoffe(H), stell = (o2, x, zz, s) => { o2.position.set(x, hoehe(x, zz) - .03, zz); if(s) o2.scale.setScalar(s); szene.add(o2); return o2; };
    /* Grashalme: Wand hinten, Rahmen vorn an den Seiten, einzelne dazwischen, kurze Büschel am Boden */
    const grasF = winter ? ['#c4c79e', '#b4ba92', '#d2d2ae'] : herbst ? ['#9aa83e', '#b2a846', '#86983a'] : o.jahreszeit === 'fruehling' ? ['#6ab83a', '#80c84a', '#58a830'] : ['#4f9a30', '#64ac3a', '#3f8a28'];
    const halmM = grasF.map(f => H.farbe(f, .7, { side: T.DoubleSide })), halmG = fanHalmGeo(T);
    const halm = (x, zz, h, b) => { const m = H.netz(halmG, halmM[Math.floor(H.zufall() * 3)], x, hoehe(x, zz) - .05, zz); m.scale.set(b || .34 + H.zufall() * .16, h, h * (.5 + H.zufall() * .8)); m.rotation.y = H.zufall() * 6.3; szene.add(m); return m; };
    for(let i = 0; i < 70; i++) halm(-16 + i * .46 + H.zufall() * .3, -8.5 - H.zufall() * 7, 5 + H.zufall() * 4.5, .6 + H.zufall() * .3);
    for(let i = 0; i < 9; i++){ halm(-2.8 - H.zufall() * 1.6, .8 + H.zufall() * 4.5, 4 + H.zufall() * 3, .55); halm(2.8 + H.zufall() * 1.6, .8 + H.zufall() * 4.5, 4 + H.zufall() * 3, .55); }
    for(let i = 0; i < 40; i++){ const x = -4.5 + H.zufall() * 9, zz = -7.5 + H.zufall() * 9; if(frei(x, zz, 1.1)) halm(x, zz, 3 + H.zufall() * 2.8, .45 + H.zufall() * .2); }
    for(let i = 0; i < 60; i++){ const x = -4 + H.zufall() * 8, zz = -6 + H.zufall() * 8.5; if(frei(x, zz, .6)) halm(x, zz, .35 + H.zufall() * .6, .16); }
    /* Apfelbaumstamm links hinten mit Wurzeln und Moos */
    const rinde = new T.MeshStandardMaterial({ map: H.leinwand(256, 256, (c, b, h) => { c.fillStyle = '#80603f'; c.fillRect(0, 0, b, h); for(let i = 0; i < 26; i++){ const x = H.zufall() * b; c.strokeStyle = H.zufall() < .5 ? '#5a3e26' : '#9a7a54'; c.lineWidth = 3 + H.zufall() * 6; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 14, h * .3, x - 14, h * .7, x + 5, h); c.stroke(); } }), roughness: .9 }); rinde.userData.bildBehalten = true; rinde.map.wrapS = rinde.map.wrapT = T.RepeatWrapping; rinde.map.repeat.set(3, 4);
    szene.add(H.netz(new T.CylinderGeometry(1.7, 2.2, 22, 28), rinde, -4.9, 11, -4.8));
    [[-.2, 1.0], [.9, .6], [1.9, -.4], [-1.2, 1.2]].forEach(([a, l]) => { const w = H.netz(new T.ConeGeometry(.75, 3.2 + l, 10), rinde, -4.8 + Math.cos(a) * 2.2, .35, -4.8 + Math.sin(a) * 2.2); w.rotation.order = 'YXZ'; w.rotation.y = -a + Math.PI / 2; w.rotation.x = 1.38; szene.add(w); });
    const moos = H.netz(M.kugelG, H.farbe(winter ? '#e8eef4' : '#6a9a3a', .9), -3.1, .25, -3.6); moos.scale.set(.9, .35, .8); szene.add(moos);
    /* Riesiger Apfel neben dem Stamm */
    const apfel = new T.Group(), ak = H.netz(M.kugelG, H.farbe('#d8302a', .4), 0, .82, 0); ak.scale.set(.92, .85, .92); apfel.add(ak);
    fanNeu(apfel, H.netz(M.kugelG, H.farbe('#f0c040', .4), .45, 1.1, .55)).scale.set(.28, .2, .22);
    fanNeu(apfel, H.netz(new T.CylinderGeometry(.05, .07, .5, 8), H.farbe('#6a4a2a', .8), 0, 1.8, 0)).rotation.z = .3;
    const ab = H.netz(M.formen.blatt, M.blatt, .1, 1.9, 0); ab.scale.setScalar(.7); ab.rotation.set(-1, 0, -1); apfel.add(ab);
    stell(apfel, -2.3, -7.2, 1.3);
    /* Blumen: Mohn, Gänseblümchen, Löwenzahn, Pusteblume; einige Knospen öffnen sich bei der Aktion */
    const mohnKnospen = [], gaenseKnospen = [];
    stell(fanMohn(H, M, 3.7), 1.1, -5.2, 1.5); stell(fanMohn(H, M, 4.0), -2.0, -9.6, 1.5).rotation.y = .4;
    [[-3.4, -1.8, 3.4, 1.3], [2.3, -8, 4.0, 1.5]].forEach(([x, zz, h, s]) => mohnKnospen.push(stell(fanMohn(H, M, h), x, zz, s)));
    [[-.3, -1.6, 1.8], [-3.0, -3.6, 2.1], [1.9, -6.1, 2.0], [-.7, -7.0, 2.3], [3.6, -7.2, 2.1], [-3.3, 2.0, 1.7], [.2, -11, 2.6]].forEach(([x, zz, h]) => stell(fanGaensebluemchen(H, M, h), x, zz, 1.5).rotation.y = (H.zufall() - .5) * .6);
    [[2.9, 1.7, 1.5], [-.5, -4.7, 1.7]].forEach(([x, zz, h]) => gaenseKnospen.push(stell(fanGaensebluemchen(H, M, h), x, zz, 1.4).userData.bluete));
    stell(fanLoewenzahn(H, M, 2.9), 4.2, .2, 1.3).rotation.y = .8; stell(fanLoewenzahn(H, M, 3.4), -.6, -9.4, 1.5).rotation.y = -.3;
    const puste = stell(fanPusteblume(H, M, 4.0), 3.5, -3.8, 1.5);
    /* Klee (einer mit vier Blättern), Tautropfen, Kiesel */
    stell(fanKlee(H, M, .95), -2.9, .9, 1.5); stell(fanKlee(H, M, .8, true), 1.95, 2.45, 1.3); stell(fanKlee(H, M, 1.1), -.1, -6.1, 1.5);
    [[-2.4, 1.55, 1.1], [-3.5, 1.45, .6], [2.25, 1.1, 2.1], [-.1, 1.85, -5.5]].forEach(([x, y, zz]) => { const t = fanTropfen(H, .17); t.position.set(x, y, zz); szene.add(t); });
    stell(fanTropfen(H, .26), .85, 2.5);
    const steinM = ['#b0aaa0', '#c8b89c', '#9a968e'].map(f => H.farbe(f, .85)), schneeM = H.farbe('#f7fafd', .9);
    [[2.3, -.6, .95, .4, .8], [-2.1, 2.7, .38, .3, .32], [.9, -6.5, .5, .4, .45], [-3.5, -6.8, .62, .5, .55], [3.1, -9, .7, .55, .6], [-.6, 2.9, .2, .15, .18]].forEach(([x, zz, sx, sy, sz], i) => {
      const s = H.netz(M.kugelG, steinM[i % 3], x, hoehe(x, zz), zz); s.scale.set(sx, sy, sz); s.rotation.y = i; szene.add(s);
      if(winter){ const c = H.netz(M.kugelG, schneeM, x, hoehe(x, zz) + sy * .55, zz); c.scale.set(sx * .85, sy * .5, sz * .85); szene.add(c); } });
    /* Herbst: große gefallene Blätter; Nacht: Glühwürmchen */
    if(herbst) [[.5, -1.7, '#e0a020'], [-2.5, 1.9, '#c8542a'], [2.9, -4.6, '#d9822b'], [-1.1, -5.4, '#b8432a']].forEach(([x, zz, f], i) => { const b = H.netz(M.formen.blatt, H.farbe(f, .8, { side: T.DoubleSide }), x, hoehe(x, zz) + .04, zz); b.scale.set(1.1, 1.6, 1); b.rotation.set(-Math.PI / 2, 0, i * 1.7); szene.add(b); });
    if(o.zeit === 'nacht'){ const { ohne } = tierHilfen(H), gl = ohne(H.leuchtend('#e8ff8a')); for(let i = 0; i < 14; i++) szene.add(H.netz(new T.SphereGeometry(.05, 8, 6), gl, -3.5 + H.zufall() * 7, .6 + H.zufall() * 3, -6 + H.zufall() * 9, false)); }
    const P = (n, dreh, y) => { const [x, zz] = PL[n - 1]; z.plaetze[n] = { x, y: hoehe(x, zz) + (y || 0), z: zz, dreh: dreh || 0 }; };
    P(1, .3); P(2, .1); P(3, -.4); P(4, .2); P(5, -.2); P(6, -.3, .38); P(7, .4); P(8, .2); P(9, -.2); P(10, 0);
    z.aktion = v => { mohnKnospen.forEach(m => m.userData.offen(v)); gaenseKnospen.forEach(s => s.scale.setScalar(.3 + .7 * v)); puste.userData.setze(v); };
    z.aktion(0);
    return z; }
};

/* ---------- Waldweg ---------- */
function fanLaubTex(H, farben, dicht){ const t = H.leinwand(512, 512, (c) => { c.clearRect(0, 0, 512, 512);
  for(let i = 0; i < dicht; i++){ const x = H.zufall() * 512, y = H.zufall() * 512; c.save(); c.translate(x, y); c.rotate(H.zufall() * 6.3); c.fillStyle = farben[Math.floor(H.zufall() * farben.length)];
    c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(11, -4, 0, 16); c.quadraticCurveTo(-11, -4, 0, -16); c.fill(); c.strokeStyle = 'rgba(70,40,10,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, 15); c.stroke(); c.restore(); } });
  t.wrapS = t.wrapT = H.T.RepeatWrapping; return t; }
/* Kastanie: glänzend braun mit hellem Fleck */
function fanKastanie(H, S, x, y, zz, r){ const T = H.T, g = new T.Group(); g.position.set(x, y, zz);
  const k = H.netz(S.kugelG, S.braun, 0, r * .85, 0); k.scale.set(r, r * .85, r); g.add(k);
  const f = H.netz(S.kugelG, S.hell, 0, r * .55, r * .55); f.scale.set(r * .55, r * .4, r * .45); g.add(f); g.rotation.y = H.zufall() * 6.3; return g; }
function fanKastanienStoffe(H){ const T = H.T; return { kugelG: new T.SphereGeometry(1, 14, 10), braun: H.farbe('#6e3418', .25), hell: H.farbe('#d2b484', .7), schale: H.farbe('#8ab84a', .7, { side: T.DoubleSide }), stachelG: new T.ConeGeometry(.012, .05, 5) }; }
function fanFliegenpilz(H, s){ const T = H.T, g = new T.Group(), weiss = H.farbe('#f6f2e8', .7), rot = H.farbe('#d8241c', .45);
  g.add(H.netz(new T.CylinderGeometry(.045, .065, .26, 12), weiss, 0, .13, 0));
  const ring = H.netz(new T.CylinderGeometry(.05, .085, .05, 14, 1, true), weiss, 0, .2, 0); ring.material = H.farbe('#f6f2e8', .7, { side: T.DoubleSide }); g.add(ring);
  const hut = H.netz(new T.SphereGeometry(.17, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), rot, 0, .25, 0); hut.scale.y = .62; g.add(hut);
  fanNeu(g, H.netz(new T.CircleGeometry(.17, 20), weiss, 0, .252, 0, false)).rotation.x = Math.PI / 2;
  const punktG = new T.SphereGeometry(.024, 8, 6);
  for(let i = 0; i < 9; i++){ const a = i * 2.4, w = i === 0 ? 0 : .45 + (i % 3) * .3, dx = Math.sin(w) * Math.cos(a), dz = Math.sin(w) * Math.sin(a), dy = Math.cos(w);
    const p = H.netz(punktG, weiss, dx * .17, .25 + dy * .17 * .62, dz * .17, false); p.scale.set(1, .45, 1); p.lookAt(dx * 2, .25 + dy * 2, dz * 2); g.add(p); }
  g.scale.setScalar(s || 1); return g; }
function fanSteinpilz(H, s){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.06, .09, .2, 12), H.farbe('#efe2c4', .8), 0, .1, 0));
  const hut = H.netz(new T.SphereGeometry(.14, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe('#8a5428', .5), 0, .18, 0); hut.scale.y = .7; g.add(hut);
  g.scale.setScalar(s || 1); return g; }

BUEHNEN.waldweg = {
  titel: 'Breiter Waldweg durch den Laubwald mit Kastanienbäumen, Tannen, Gebüsch, Pilzen und Baumstumpf',
  plaetze: { 1: 'hinter dem Gebüsch vorn links (zum Verstecken)', 2: 'auf dem Weg, Mitte', 3: 'auf dem Weg, hinten (Platz für die Kutsche)', 4: 'am Wegrand links', 5: 'am Wegrand rechts', 6: 'am Baumstumpf', 7: 'bei den Pilzen', 8: 'vorn links', 9: 'vorn rechts', 10: 'unter dem Kastanienbaum' },
  aktion: 'Kastanien und Blätter fallen von den Bäumen',
  bauen(o){ const { H, T, z } = neueBuehne('waldweg', o, { pos: [0, 1.75, 10.4], ziel: [0, 1.25, -1] }); const szene = z.szene, j = jz(o), winter = !!j.schnee, herbst = o.jahreszeit === 'herbst';
    const mitteX = zz => .9 * Math.sin(-zz * .12);
    const hoehe = (x, zz) => { const d = Math.abs(x - mitteX(zz)); return d < 2.7 ? 0 : Math.min(1.4, (d - 2.7) * .13) + .07 * Math.sin(x * 1.3) * Math.cos(zz * 1.1); };
    z.hoehe = hoehe;
    const wegF = winter ? '#97a6ba' : '#b2925e', randF = winter ? '#c2ccda' : '#9a7a48', bodenF = winter ? [j.gras, j.gras2] : herbst ? ['#9a6a30', '#a8823a', '#8a7a38'] : ['#5e7e34', '#6a8a3a', '#7a7a3a'];
    szene.add(bodenFeld(H, 90, 140, hoehe, (x, zz) => { const d = Math.abs(x - mitteX(zz)); return d < 2.3 ? wegF : d < 2.9 ? randF : bodenF[Math.floor(H.zufall() * bodenF.length)]; }));
    /* Laub auf dem Weg (im Herbst dicht, sonst nur wenig, im Winter keins) */
    if(!winter){ const tex = fanLaubTex(H, herbst ? j.laub.concat(['#8a5a2a', '#a8742e']) : ['#8a6a3a', '#a8823e', '#6e7a3a'], herbst ? 170 : 28); tex.repeat.set(7, 12);
      const lm = new T.MeshStandardMaterial({ map: tex, alphaTest: .5, roughness: .9 }); lm.userData.bildBehalten = true;
      const decke = H.netz(new T.PlaneGeometry(16, 28), lm, 0, .02, -6, false); decke.rotation.x = -Math.PI / 2; szene.add(decke); }
    /* Bäume: zwei große Kastanienbäume vorn, dahinter Laubwald und Tannen */
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o), { ohne } = tierHilfen(H);
    const kastBaum = (x, zz, h) => { const b = bBaum(H, x, zz, hoehe(x, zz), h, rinde, bm); szene.add(b);
      if(o.jahreszeit === 'fruehling'){ const kerze = H.farbe('#fbf4ec', .7), kg = new T.ConeGeometry(.16, .5, 8); for(let i = 0; i < 26; i++){ const u = H.zufall() * 6.3, w = .3 + H.zufall() * 1.1, r = h * .3;
        szene.add(H.netz(kg, kerze, x + Math.cos(u) * Math.sin(w) * r, hoehe(x, zz) + h * .74 + Math.cos(w) * h * .26, zz + Math.sin(u) * Math.sin(w) * r, false)); } }
      return b; };
    kastBaum(-4.7, -3.9, 10); kastBaum(5.1, -1.4, 10.5); kastBaum(-5.2, -11, 9.5); kastBaum(5.4, -10.5, 9); kastBaum(-1.8, -22, 10); kastBaum(3.6, -19, 9.5);
    [[-8.2, -6.5, 12], [8.4, -5.5, 11], [-3.2, -17, 12], [7.5, -15, 12.5], [-8.5, -14, 11]].forEach(([x, zz, h]) => szene.add(bTanne(H, x, zz, hoehe(x, zz), h, rinde, bm)));
    for(let i = 0; i < 9; i++){ const x = -18 + i * 4.5 + H.zufall(), zz = -26 - H.zufall() * 6; szene.add(bBaum(H, x, zz, hoehe(x, zz), 8 + H.zufall() * 3, rinde, bm)); }
    [[-30, -50, 24], [6, -56, 28], [36, -48, 22]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(winter ? '#e4ecf4' : '#4e7a3c', 1), x, -2, zz, false); h.scale.y = .4; szene.add(h); });
    /* Dichtes Gebüsch vorn links (Versteck), kleinere Büsche rechts, Farn */
    const buschM = (winter ? ['#3f6a3a', '#4a7a42'] : herbst ? ['#5a7a2a', '#7a8a2e', '#a8862a', '#6a8a30'] : ['#3f7a2c', '#4f8a34', '#5e9a3c']).map(f => H.farbe(f, .85)), kg = new T.SphereGeometry(1, 16, 12), schneeM = H.farbe('#f7fafd', .9);
    const busch = (x, zz, b, h) => { const n = Math.round(b * 3.5) + 2; for(let i = 0; i < n; i++){ const t = i / (n - 1) - .5, bx = x + t * b + (H.zufall() - .5) * .3, bz = zz + (H.zufall() - .5) * .5, r = h * (.42 + H.zufall() * .2) * (1 - Math.abs(t) * .5);
        const k = H.netz(kg, buschM[i % buschM.length], bx, hoehe(bx, bz) + r * .8, bz); k.scale.set(r * 1.1, r, r); szene.add(k);
        if(winter){ const c = H.netz(kg, schneeM, bx, hoehe(bx, bz) + r * 1.35, bz); c.scale.set(r * .8, r * .4, r * .8); szene.add(c); } } };
    busch(-3.1, 3.3, 2.2, 1.3); busch(-4.2, 2.0, 1.6, 1.7); busch(3.6, 3.2, 1.4, 1.0); busch(4.4, -4.9, 2.2, 1.5); busch(-4.3, -7.6, 2.4, 1.6); busch(-4.6, -.4, 1.2, 1.1);
    if(!winter) [[3.3, 1.4], [-3.4, -.4], [3.8, -6.6], [-3.3, -8.6], [2.9, 4.6]].forEach(([x, zz], i) => szene.add(H.kopie('fern_02', 2.1, x, hoehe(x, zz), zz, i, herbst ? '#e0c080' : null)));
    /* Baumstumpf mit Fliegenpilzen, Pilzgruppe links, Steine, Äste */
    szene.add(H.kopie('tree_stump_01', 1.2, 3.9, hoehe(3.9, -3.8), -3.8, .6));
    if(!winter) [[3.2, -3.3, 1.3], [3.35, -3.1, .9], [4.6, -3.2, 1.1]].forEach(([x, zz, s]) => { const p = fanFliegenpilz(H, s); p.position.set(x, hoehe(x, zz), zz); szene.add(p); });
    [[-3.3, -6.1, 1.5], [-3.0, -6.4, 1.1], [-3.6, -5.6, 1.2]].forEach(([x, zz, s]) => { const p = fanFliegenpilz(H, s); p.position.set(x, hoehe(x, zz), zz); szene.add(p); });
    if(!winter) [[-2.2, -6.6, 1.4], [-3.9, -6.3, 1.2]].forEach(([x, zz, s]) => { const p = fanSteinpilz(H, s); p.position.set(x, hoehe(x, zz), zz); szene.add(p); });
    szene.add(H.kopie('rock_moss_set_01', .6, -3.4, hoehe(-3.4, .9), .9, 1)); szene.add(H.kopie('rock_moss_set_01', .5, 3.0, hoehe(3.0, -7.6), -7.6, 2));
    szene.add(H.kopie('dry_branches_medium_01', 2.0, 3.6, hoehe(3.6, -.2), -.2, .4));
    /* Kastanien am Boden (Herbst) */
    const S = fanKastanienStoffe(H);
    if(herbst) for(let i = 0; i < 34; i++){ const x = (H.zufall() < .5 ? -1 : 1) * (1.2 + H.zufall() * 3.4), zz = -6 + H.zufall() * 9; if(Math.abs(x) < 2 && zz > 3) continue; szene.add(fanKastanie(H, S, x, hoehe(x, zz), zz, .045)); }
    /* Aktion: Kastanien und Blätter fallen aus den Kronen der beiden vorderen Kastanienbäume */
    const fallend = [], blattF = j.laub || ['#a87a3a', '#8a6a3a'], blattG = fanFormen(T).blatt, blattM = blattF.slice(0, 3).map(f => ohne(H.farbe(f, .8, { side: T.DoubleSide })));
    [[-4.7, -3.9], [5.1, -1.4]].forEach(([bx, bz]) => { for(let i = 0; i < 26; i++){ const u = H.zufall() * 6.3, r = .5 + H.zufall() * 2.6, x0 = bx + Math.cos(u) * r * .9, z0 = bz + Math.sin(u) * r * .7 + .8, y0 = 5.5 + H.zufall() * 2.5;
      const x1 = x0 * .7 + (H.zufall() - .5) * 1.2, z1 = z0 + H.zufall() * 1.8, kast = i % 3 === 0;
      const o2 = kast ? fanKastanie(H, S, 0, 0, 0, .06) : H.netz(blattG, blattM[i % blattM.length], 0, 0, 0, false); if(!kast) o2.scale.set(.18, .28, 1);
      o2.visible = false; o2.userData.f = { x0, y0, z0, x1, z1, y1: hoehe(x1, z1) + (kast ? 0 : .03), ab: H.zufall() * .5, kast, w: H.zufall() * 6 }; fallend.push(o2); szene.add(o2); } });
    z.aktion = v => fallend.forEach(o2 => { const f = o2.userData.f, t = fanKlemm((v - f.ab) / (f.kast ? .3 : .5)); o2.visible = v > f.ab;
      if(f.kast){ o2.position.set(f.x0 + (f.x1 - f.x0) * t, f.y0 + (f.y1 - f.y0) * t * t, f.z0 + (f.z1 - f.z0) * t); }
      else { o2.position.set(f.x0 + (f.x1 - f.x0) * t + Math.sin(t * 9 + f.w) * .4 * (1 - t), f.y0 + (f.y1 - f.y0) * t, f.z0 + (f.z1 - f.z0) * t); o2.rotation.set(t < 1 ? f.w + t * 6 : -Math.PI / 2, t < 1 ? t * 4 : 0, f.w + t * 3); } });
    z.aktion(0);
    const P = (n, x, zz, dreh) => { z.plaetze[n] = { x, y: hoehe(x, zz), z: zz, dreh: dreh || 0 }; };
    P(1, -2.4, 2.3, .3); P(2, 0, .3, 0); P(3, .3, -4.6, 0); P(4, -2.1, -1.0, .3); P(5, 2.1, -.4, -.3); P(6, 3.0, -3.2, -.4); P(7, -2.4, -5.5, .3); P(8, -.9, 4.3, .2); P(9, 1.3, 4.3, -.2); P(10, -3.4, -2.8, .4);
    return z; }
};

/* ---------- Schlosshof ---------- */
function fanPflasterTex(H, schnee){ const t = H.leinwand(512, 512, (c, b, h) => { c.fillStyle = schnee ? '#d6dee8' : '#7e786c'; c.fillRect(0, 0, b, h);
  const farben = schnee ? ['#f6f8fb', '#eef2f7', '#e6ecf2'] : ['#c8bfae', '#b8ae9a', '#d6cebe', '#aaa292'];
  for(let r = 0; r < 9; r++) for(let k = -1; k < 9; k++){ const x = k * 64 + (r % 2) * 32 + (H.zufall() - .5) * 6, y = r * 64 + (H.zufall() - .5) * 6; c.fillStyle = farben[Math.floor(H.zufall() * farben.length)];
    c.beginPath(); c.ellipse(x, y, 28, 27, 0, 0, Math.PI * 2); c.fill(); } });
  t.wrapS = t.wrapT = H.T.RepeatWrapping; return t; }
/* Turm: runder Mauerturm mit spitzem Dach, schmalen Fenstern und Fahnenstange oben */
function fanTurm(H, S, r, h, dachF){ const T = H.T, g = new T.Group();
  g.add(H.netz(fanUV(new T.CylinderGeometry(r, r * 1.05, h, 24), r * 2.4, h / 2.5), S.stein, 0, h / 2, 0));
  g.add(H.netz(new T.CylinderGeometry(r * 1.12, r * 1.12, .35, 24), S.kante, 0, h - .1, 0));
  const dach = H.netz(new T.ConeGeometry(r * 1.3, r * 3.2, 24), H.farbe(dachF, .55), 0, h + r * 1.6, 0); g.add(dach);
  g.add(H.netz(new T.SphereGeometry(.12, 10, 8), S.gold, 0, h + r * 3.2 + .05, 0));
  [h * .45, h * .75].forEach((y, i) => { const f = H.netz(new T.BoxGeometry(.32, .7, .1), S.glas, 0, y, 0, false); const d = new T.Group(); d.rotation.y = i * .5 - .25; f.position.z = r + .01; d.add(f); g.add(d); });
  g.userData.spitze = h + r * 3.2 + .1; return g; }
/* Fahne mit Krone; als Gruppe mit Drehpunkt am Mast */
function fanFahne(H, S, b, h){ const T = H.T, g = new T.Group(), geo = new T.PlaneGeometry(b, h, 8, 1), p = geo.attributes.position;
  for(let i = 0; i < p.count; i++){ const x = p.getX(i) + b / 2; p.setZ(i, Math.sin(x / b * Math.PI * 1.6) * b * .12 * (x / b)); }
  geo.computeVertexNormals(); const m = H.netz(geo, S.fahne, b / 2, -h / 2, 0); g.add(m); return g; }
function fanFahnenTex(H){ return H.leinwand(256, 160, (c, b, h) => { c.fillStyle = '#d8283a'; c.fillRect(0, 0, b, h); c.fillStyle = '#f2c230'; c.fillRect(0, 0, b, 18); c.fillRect(0, h - 18, b, 18);
  c.beginPath(); c.moveTo(78, 108); c.lineTo(72, 52); c.lineTo(98, 78); c.lineTo(128, 42); c.lineTo(158, 78); c.lineTo(184, 52); c.lineTo(178, 108); c.closePath(); c.fill();
  [72, 128, 184].forEach(x => { c.beginPath(); c.arc(x, x === 128 ? 40 : 50, 8, 0, 7); c.fill(); }); }); }
function fanBogenForm(T, b, h){ const s = new T.Shape(); s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(b / 2, h - b / 2); s.absarc(0, h - b / 2, b / 2, 0, Math.PI, false); s.lineTo(-b / 2, 0); return s; }
function fanFenster(H, S, b, h){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.ShapeGeometry(fanBogenForm(T, b + .2, h + .1), 10), S.kante, 0, -.05, 0, false));
  g.add(H.netz(new T.ShapeGeometry(fanBogenForm(T, b, h), 10), S.glas, 0, 0, .02, false));
  g.add(H.netz(new T.BoxGeometry(.05, h - .1, .03), S.kante, 0, h / 2 - .05, .04, false)); g.add(H.netz(new T.BoxGeometry(b, .05, .03), S.kante, 0, h * .45, .04, false));
  return g; }
function fanLaterne(H, S){ const T = H.T, g = new T.Group(), schwarz = H.farbe('#2a2a30', .5, { metalness: .4 });
  g.add(H.netz(new T.CylinderGeometry(.06, .1, 2.6, 10), schwarz, 0, 1.3, 0)); g.add(H.netz(new T.CylinderGeometry(.2, .22, .2, 10), schwarz, 0, .1, 0));
  g.add(H.netz(new T.BoxGeometry(.34, .44, .34), S.licht, 0, 2.85, 0)); fanNeu(g, H.netz(new T.ConeGeometry(.3, .3, 4), schwarz, 0, 3.22, 0)).rotation.y = Math.PI / 4;
  g.add(H.netz(new T.BoxGeometry(.4, .05, .4), schwarz, 0, 2.62, 0)); return g; }
function fanBeet(H, S, b, t, winter){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.BoxGeometry(b, .4, t), S.kante, 0, .2, 0)); g.add(H.netz(new T.BoxGeometry(b - .2, .05, t - .2), H.farbe(winter ? '#f4f7fa' : '#5a3e24', .9), 0, .41, 0, false));
  if(winter) return g;
  const kg = new T.SphereGeometry(1, 12, 8), bl = ['#e8303a', '#f2c230', '#e86aa8', '#8a5ad8', '#ffffff'].map(f => H.farbe(f, .6)), gr = H.farbe('#3f8a32', .8);
  for(let i = 0; i < 16; i++){ const x = -b / 2 + .35 + (i % 8) * (b - .7) / 7, zz = (i < 8 ? -1 : 1) * t * .2;
    const bu = H.netz(kg, gr, x, .5, zz); bu.scale.set(.2, .16, .2); g.add(bu); const k = H.netz(kg, bl[(i * 3 + (i > 7 ? 1 : 0)) % 5], x, .68, zz); k.scale.setScalar(.1); g.add(k); }
  return g; }
function fanSchlossStoffe(H, winter, nacht){ const T = H.T, stein = new T.MeshStandardMaterial({ map: fanSteinTex(H, ['#efe2cc', '#e8d8be', '#f4e8d6', '#e2d2b8'], '#c8b496'), roughness: .9 }); stein.userData.bildBehalten = true;
  const glas = H.farbe('#5a7ab0', .2, { emissive: new T.Color('#ffc870'), emissiveIntensity: .25 }); glas.name = 'fenster';
  const licht = H.farbe('#fff0c0', .3, { emissive: new T.Color('#ffd27a'), emissiveIntensity: .25 }); licht.name = 'fenster';
  const fahne = fanBild(H, fanFahnenTex(H));
  if(nacht){ glas.emissiveIntensity = 1.3; licht.emissiveIntensity = 1.6; }
  return { stein, kante: H.farbe(winter ? '#f2f4f6' : '#f6eedf', .8), glas, licht, gold: H.farbe('#e8b830', .3, { metalness: .6 }), fahne, holz: H.farbe('#8a4a24', .7) }; }

BUEHNEN.schlosshof = {
  titel: 'Innenhof eines Märchenschlosses mit Türmen, großem Tor, Brunnen, Treppe, Blumenbeeten und Laternen',
  plaetze: { 1: 'oben auf der Schlosstreppe', 2: 'am großen Tor', 3: 'am Brunnen links', 4: 'am Brunnen rechts', 5: 'zwischen Brunnen und Treppe', 6: 'vor dem Blumenbeet links', 7: 'bei der Laterne rechts', 8: 'vorn links', 9: 'vorn rechts', 10: 'vor dem Brunnen' },
  tuer: 'Das große Schlosstor geht auf', aktion: 'Die Fahnen werden hochgezogen',
  bauen(o){ const { H, T, z } = neueBuehne('schlosshof', o, { pos: [0, 1.8, 11.6], ziel: [0, 2.5, -2] }); const szene = z.szene, j = jz(o), winter = !!j.schnee, S = fanSchlossStoffe(H, winter, o.zeit === 'nacht');
    z.hoehe = () => 0;
    /* Draußen: Wiese, Bäume und Hügel (durch das Tor und über der Mauer zu sehen) */
    szene.add(bodenFeld(H, 100, 50, (x, zz) => zz < -12 ? Math.min(2, (-12 - zz) * .05) : 0, () => H.zufall() < .5 ? j.gras : j.gras2));
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    for(let i = 0; i < 9; i++){ const x = -20 + i * 5 + H.zufall() * 2, zz = -16 - H.zufall() * 8; szene.add(i % 3 === 1 ? bTanne(H, x, zz, 0, 8 + H.zufall() * 3, rinde, bm) : bBaum(H, x, zz, 0, 7 + H.zufall() * 3, rinde, bm)); }
    [[-34, -50, 24], [4, -58, 30], [38, -48, 22]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(winter ? '#e4ecf4' : '#5d8a4a', 1), x, -2, zz, false); h.scale.y = .4; szene.add(h); });
    /* Pflaster im Hof */
    const pt = fanPflasterTex(H, winter); pt.repeat.set(9, 11); const pm = new T.MeshStandardMaterial({ map: pt, roughness: .9 }); pm.userData.bildBehalten = true;
    const pflaster = H.netz(new T.PlaneGeometry(20, 22), pm, 0, .01, 3, false); pflaster.rotation.x = -Math.PI / 2; szene.add(pflaster);
    /* Mauer hinten mit Zinnen und großem Rundbogen-Tor links */
    const wandTief = .9, wandH = 4.6, gx = -5.6, tb = 2.8, th = 3.8, zw = -8.6;
    const mauer = (x0, x1, tor) => { const s = new T.Shape(); s.moveTo(x0, 0); if(tor){ s.lineTo(gx - tb / 2, 0); s.lineTo(gx - tb / 2, th - tb / 2); s.absarc(gx, th - tb / 2, tb / 2, Math.PI, 0, true); s.lineTo(gx + tb / 2, 0); }
      s.lineTo(x1, 0); s.lineTo(x1, wandH); s.lineTo(x0, wandH); s.lineTo(x0, 0);
      const geo = fanUV(new T.ExtrudeGeometry(s, { depth: wandTief, bevelEnabled: false }), .4, .4), m = H.netz(geo, S.stein, 0, 0, zw - wandTief / 2); szene.add(m);
      for(let x = x0 + .3; x < x1 - .2; x += 1) szene.add(H.netz(new T.BoxGeometry(.55, .55, wandTief + .1), S.stein, x + .27, wandH + .27, zw));
      if(winter) szene.add(H.netz(new T.BoxGeometry(x1 - x0, .12, wandTief + .1), S.kante, (x0 + x1) / 2, wandH + .06, zw)); };
    mauer(-10, -3.4, true); mauer(3.4, 10, false);
    /* Torflügel aus Holz mit Eisenbändern; öffnen nach draußen */
    const torFluegel = s => { const g = new T.Group(), b = tb / 2 - .02;
        const form = new T.Shape(); form.moveTo(0, 0); form.lineTo(s * b, 0); form.lineTo(s * b, th - tb / 2); for(let i = 1; i <= 12; i++){ const a = i / 12 * Math.PI / 2; form.lineTo(s * b * Math.cos(a), th - tb / 2 + b * Math.sin(a)); } form.lineTo(0, 0);
        const geo = new T.ExtrudeGeometry(form, { depth: .12, bevelEnabled: false }); geo.translate(0, 0, -.06); g.add(H.netz(geo, S.holz, 0, 0, 0));
        const eisen = H.farbe('#3a3a40', .5, { metalness: .5 }); [.7, 2.0, 3.0].forEach(y => g.add(H.netz(new T.BoxGeometry(b * .9, .1, .16), eisen, s * b * .5, y, 0)));
        g.add(H.netz(new T.TorusGeometry(.12, .025, 6, 14), S.gold, s * b * .8, 1.6, .1)); return g; };
    const torL = torFluegel(1), torR = torFluegel(-1); torL.position.set(gx - tb / 2, 0, zw); torR.position.set(gx + tb / 2, 0, zw); szene.add(torL); szene.add(torR);
    const torDreh = { rotation: { _y: 0, get y(){ return this._y; }, set y(w){ this._y = w; torL.rotation.y = w; torR.rotation.y = -w; } } };
    z.tueren = [{ o: torDreh, auf: 1.45 }];
    /* Ecktürme an der Mauer */
    [[-10.2, 'blau'], [10.2, 'rot']].forEach(([x, f]) => { const t = fanTurm(H, S, 1.5, 7.5, f === 'blau' ? '#4a6ad0' : '#c83a4a'); t.position.set(x, 0, zw); szene.add(t); });
    /* Schloss: Haupthaus mit Satteldach, zwei Ecktürme, Mittelturm, Fenster, Tür oben an der Treppe */
    const sx = 0, front = -7.6, tief = 4.2, hausH = 6.6, breit = 6.8;
    szene.add(H.netz(fanUV(new T.BoxGeometry(breit, hausH, tief), breit / 2.5, hausH / 2.5), S.stein, sx, hausH / 2, front - tief / 2));
    szene.add(H.netz(new T.BoxGeometry(breit + .2, .3, tief + .2), S.kante, sx, hausH, front - tief / 2));
    const dachF = new T.Shape(); dachF.moveTo(-tief / 2 - .3, 0); dachF.lineTo(tief / 2 + .3, 0); dachF.lineTo(0, 2.6); dachF.lineTo(-tief / 2 - .3, 0);
    const dg = new T.ExtrudeGeometry(dachF, { depth: breit + .3, bevelEnabled: false }); dg.translate(0, 0, -(breit + .3) / 2); const dach = H.netz(dg, H.farbe('#4a6ad0', .55), sx, hausH + .15, front - tief / 2); dach.rotation.y = Math.PI / 2; szene.add(dach);
    [[-1, '#c83a4a'], [1, '#c83a4a']].forEach(([s, f]) => { const t = fanTurm(H, S, 1.05, 8.6, f); t.position.set(sx + s * breit / 2, 0, front - .2); szene.add(t); });
    const mt = fanTurm(H, S, 1.3, 9.2, '#4a6ad0'); mt.position.set(sx, 0, front - tief / 2 - .4); szene.add(mt);
    [[-1.9, 2.4], [1.9, 2.4], [-1.9, 4.4], [0, 4.4], [1.9, 4.4]].forEach(([x, y]) => { const f = fanFenster(H, S, .8, 1.3); f.position.set(sx + x, y, front + .01); szene.add(f); });
    /* Tür mit Bogen über der Treppe */
    const tuerG = new T.Group(); tuerG.position.set(sx, 1.1, front + .01); szene.add(tuerG);
    tuerG.add(H.netz(new T.ShapeGeometry(fanBogenForm(T, 2.0, 2.9), 12), S.kante, 0, 0, 0, false));
    tuerG.add(H.netz(new T.ShapeGeometry(fanBogenForm(T, 1.7, 2.7), 12), S.holz, 0, 0, .02, false));
    tuerG.add(H.netz(new T.BoxGeometry(.04, 2.4, .02), H.farbe('#5a2e14', .7), 0, 1.2, .04, false));
    [-.2, .2].forEach(x => tuerG.add(H.netz(new T.SphereGeometry(.06, 10, 8), S.gold, x, 1.2, .07)));
    /* Treppe mit rotem Teppich und Wangen */
    const stufeM = S.kante, teppich = H.farbe('#c8202e', .8);
    for(let k = 0; k < 5; k++){ const tz = k < 4 ? .42 : 1.0, zc = k < 4 ? -4.95 - k * .42 : -6.85 - .25, y = (k + 1) * .22;
      szene.add(H.netz(new T.BoxGeometry(3.8, y, tz), stufeM, sx, y / 2, zc)); szene.add(H.netz(new T.BoxGeometry(1.2, .02, tz + .01), teppich, sx, y + .01, zc, false)); }
    [-1, 1].forEach(s => { szene.add(H.netz(new T.BoxGeometry(.35, 1.5, 2.9), S.stein, sx + s * 2.05, .75, -6.2)); szene.add(H.netz(new T.SphereGeometry(.22, 14, 10), S.kante, sx + s * 2.05, 1.72, -4.9)); });
    /* Fahnenmasten links und rechts der Treppe, Fahnen auf den Türmen */
    const fahnen = [], mast = H.farbe('#e8e8e8', .4, { metalness: .4 });
    [-1, 1].forEach(s => { const x = sx + s * 2.9, zz = -4.6; szene.add(H.netz(new T.CylinderGeometry(.05, .07, 7.4, 10), mast, x, 3.7, zz)); szene.add(H.netz(new T.SphereGeometry(.1, 10, 8), S.gold, x, 7.45, zz));
      const f = fanFahne(H, S, 1.5, .95); f.position.set(x + .05, 1.6, zz); f.rotation.y = s > 0 ? Math.PI : 0; f.userData.y0 = 2.5; f.userData.y1 = 7.3; szene.add(f); fahnen.push(f); });
    [[sx, mt, front - tief / 2 - .4], [sx - breit / 2, null, front - .2], [sx + breit / 2, null, front - .2]].forEach(([x, t, zz], i) => { const top = i === 0 ? 9.2 + 1.3 * 3.2 + .1 : 8.6 + 1.05 * 3.2 + .1;
      szene.add(H.netz(new T.CylinderGeometry(.03, .03, 1.6, 6), mast, x, top + .8, zz)); const f = fanFahne(H, S, .8, .5); f.position.set(x + .03, top + .5, zz); f.userData.y0 = top + .5; f.userData.y1 = top + 1.58; szene.add(f); fahnen.push(f); });
    /* Brunnen in der Mitte (Wasser sprudelt leise) */
    const bx = 0, bz = -2.2, wasser = new T.MeshStandardMaterial({ color: winter ? '#c8dcea' : '#5aa8e0', roughness: .15, metalness: .1 });
    szene.add(H.netz(fanUV(new T.CylinderGeometry(1.6, 1.7, .6, 32, 1, true), 4, .3), S.stein, bx, .3, bz)); fanNeu(szene, H.netz(new T.TorusGeometry(1.62, .12, 8, 32), S.kante, bx, .62, bz)).rotation.x = Math.PI / 2;
    fanNeu(szene, H.netz(new T.CircleGeometry(1.55, 32), wasser, bx, .45, bz, false)).rotation.x = -Math.PI / 2;
    szene.add(H.netz(new T.CylinderGeometry(.18, .26, 1.4, 14), S.kante, bx, 1.1, bz)); szene.add(H.netz(new T.CylinderGeometry(.75, .3, .3, 24), S.kante, bx, 1.85, bz));
    szene.add(H.netz(new T.CylinderGeometry(.08, .12, .6, 10), S.kante, bx, 2.2, bz)); szene.add(H.netz(new T.SphereGeometry(.16, 14, 10), S.gold, bx, 2.55, bz));
    if(!winter){ const strahl = new T.MeshStandardMaterial({ color: '#bfe4fa', transparent: true, opacity: .5, roughness: .1, side: T.DoubleSide, depthWrite: false }); strahl.userData.ohneUmriss = true;
      szene.add(H.netz(new T.CylinderGeometry(.74, 1.1, 1.4, 24, 1, true), strahl, bx, 1.28, bz, false));
      fanNeu(szene, H.netz(new T.CircleGeometry(.68, 24), wasser, bx, 1.99, bz, false)).rotation.x = -Math.PI / 2; }
    /* Blumenbeete, Laternen, Kugelbäumchen in Kübeln */
    [[-3.9, -3.4], [3.9, -3.4]].forEach(([x, zz]) => { const b = fanBeet(H, S, 2.4, 1.5, winter); b.position.set(x, 0, zz); szene.add(b); });
    [[-3.9, .3], [3.9, .3], [-2.9, -6.0], [2.9, -6.0]].forEach(([x, zz]) => { const l = fanLaterne(H, S); l.position.set(x, 0, zz); if(zz < -5) l.scale.setScalar(.8); szene.add(l); });
    const kuebel = H.farbe('#c86a3a', .8), busch = H.farbe(winter ? '#e8eef2' : '#3f8a32', .8);
    [[-6.2, -6.4], [-2.4, -7.8], [6.4, -7.2]].forEach(([x, zz]) => { szene.add(H.netz(new T.CylinderGeometry(.35, .28, .6, 14), kuebel, x, .3, zz)); szene.add(H.netz(new T.CylinderGeometry(.05, .05, .6, 6), S.holz, x, .9, zz)); szene.add(H.netz(new T.SphereGeometry(.55, 16, 12), busch, x, 1.5, zz)); });
    z.aktion = v => fahnen.forEach(f => { const u = f.userData; f.position.y = u.y0 + (u.y1 - u.y0) * v; });
    z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .5, -6.9, 0, 1.1); P(2, -4.6, -6.6, .4); P(3, -2.2, -1.3, .3); P(4, 2.2, -1.3, -.3); P(5, -.9, -4.3, .1); P(6, -3.6, -1.9, .4); P(7, 3.2, .7, -.3); P(8, -1.3, 4.0, .2); P(9, 1.3, 4.0, -.2); P(10, 0, .6, 0);
    return z; }
};

/* ===================== TEILE ===================== */
function fanRad(H, S, r){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.TorusGeometry(r, r * .09, 8, 28), S.gold, 0, 0, 0));
  fanNeu(g, H.netz(new T.CylinderGeometry(r * .16, r * .16, r * .3, 12), S.gold, 0, 0, 0)).rotation.x = Math.PI / 2;
  for(let i = 0; i < 8; i++){ const sp = H.netz(new T.CylinderGeometry(r * .035, r * .035, r * 1.9, 6), S.gold, 0, 0, 0); sp.rotation.z = i * Math.PI / 8; g.add(sp); }
  return g; }
function fanWappenTex(H){ return H.leinwand(256, 256, (c) => { c.fillStyle = '#e8b830'; c.beginPath(); c.moveTo(28, 20); c.lineTo(228, 20); c.lineTo(228, 120); c.quadraticCurveTo(228, 210, 128, 246); c.quadraticCurveTo(28, 210, 28, 120); c.closePath(); c.fill();
  c.fillStyle = '#3a5ac8'; c.beginPath(); c.moveTo(44, 36); c.lineTo(212, 36); c.lineTo(212, 120); c.quadraticCurveTo(212, 196, 128, 228); c.quadraticCurveTo(44, 196, 44, 120); c.closePath(); c.fill();
  c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(70, 160); c.lineTo(62, 82); c.lineTo(98, 118); c.lineTo(128, 70); c.lineTo(158, 118); c.lineTo(194, 82); c.lineTo(186, 160); c.closePath(); c.fill(); c.fillRect(70, 166, 116, 18);
  [62, 128, 194].forEach(x => { c.beginPath(); c.arc(x, x === 128 ? 66 : 78, 10, 0, 7); c.fill(); }); }); }
function fanKutsche(H){ const T = H.T, g = new T.Group(), S = { gold: H.farbe('#e8b830', .3, { metalness: .6 }) }, weiss = H.farbe('#f6f2ee', .45), blau = H.farbe('#4a6ad0', .5), glas = H.farbe('#9ad0f0', .15, { emissive: new T.Color('#ffd27a'), emissiveIntensity: .2 }); glas.name = 'fenster';
  /* Kasten wie ein Ei, Fahrtrichtung +x; Tür mit Wappen zeigt nach vorn (+z) */
  const kasten = H.netz(new T.SphereGeometry(.85, 28, 18), weiss, 0, 1.55, 0); kasten.scale.set(1.25, 1.05, .9); g.add(kasten);
  const band = H.netz(new T.TorusGeometry(.86, .045, 8, 40), S.gold, 0, 1.55, 0); band.rotation.x = Math.PI / 2; band.scale.set(1.25, .9, 1); g.add(band);
  [-1, 1].forEach(s => { const f = H.netz(new T.CircleGeometry(.3, 24), glas, -.42, 1.82, s * .67, false); f.rotation.y = s > 0 ? -.35 : Math.PI + .35; g.add(f);
    const r = H.netz(new T.TorusGeometry(.31, .035, 6, 24), S.gold, -.42, 1.82, s * .67); r.rotation.y = f.rotation.y; g.add(r);
    const w = H.netz(new T.PlaneGeometry(.5, .5), fanBild(H, fanWappenTex(H)), .4, 1.35, s * .72, false); w.rotation.y = s > 0 ? .3 : Math.PI - .3; g.add(w); });
  /* Krone auf dem Dach */
  g.add(H.netz(new T.CylinderGeometry(.28, .24, .18, 18), S.gold, 0, 2.47, 0));
  for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; g.add(H.netz(new T.ConeGeometry(.06, .2, 8), S.gold, Math.cos(a) * .26, 2.65, Math.sin(a) * .26)); }
  g.add(H.netz(new T.SphereGeometry(.09, 10, 8), H.farbe('#d8283a', .3), 0, 2.62, 0));
  /* Fahrgestell, Räder, Achsen */
  g.add(H.netz(new T.BoxGeometry(2.8, .08, .14), S.gold, .25, .75, .45)); g.add(H.netz(new T.BoxGeometry(2.8, .08, .14), S.gold, .25, .75, -.45));
  [[-.85, .62], [1.05, .46]].forEach(([x, r]) => { [-1, 1].forEach(s => { const rad = fanRad(H, S, r); rad.position.set(x, r, s * .82); g.add(rad); });
    fanNeu(g, H.netz(new T.CylinderGeometry(.04, .04, 1.7, 8), S.gold, x, r, 0)).rotation.x = Math.PI / 2; });
  /* Kutschbock vorn mit Sitz und Lehne, Fußbrett, Laternen, Deichsel */
  g.add(H.netz(new T.BoxGeometry(.55, .5, 1.1), blau, 1.3, 1.05, 0)); g.add(H.netz(new T.BoxGeometry(.5, .12, 1.15), H.farbe('#c8283a', .8), 1.3, 1.36, 0));
  g.add(H.netz(new T.BoxGeometry(.1, .45, 1.1), blau, 1.05, 1.6, 0)); g.add(H.netz(new T.BoxGeometry(.4, .06, 1.0), blau, 1.75, .78, 0));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.16, .22, .16), glas, 1.05, 1.95, s * .5)); fanNeu(g, H.netz(new T.ConeGeometry(.13, .14, 4), S.gold, 1.05, 2.13, s * .5)).rotation.y = Math.PI / 4;
    const d = H.netz(new T.CylinderGeometry(.03, .03, 1.4, 6), S.gold, 2.2, .55, s * .35); d.rotation.z = Math.PI / 2 - .12; g.add(d); });
  g.add(H.netz(new T.BoxGeometry(.06, .06, .8), S.gold, 2.85, .48, 0));
  /* Trittstufe unter der Tür */
  g.add(H.netz(new T.BoxGeometry(.4, .05, .2), S.gold, .1, .55, .75));
  g.position.x = -.3; const aussen = new T.Group(); aussen.add(g); return aussen; }
function fanZauberstab(H){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H);
  const stern = H.farbe('#ffd84a', .3, { emissive: new T.Color('#ffc21a'), emissiveIntensity: .35 }); stern.name = 'fenster';
  g.add(H.netz(new T.CylinderGeometry(.16, .19, .08, 20), H.farbe('#a85ad8', .6), 0, .04, 0));
  const stab = new T.Group(); stab.position.y = .06; stab.rotation.z = .12; g.add(stab);
  stab.add(H.netz(new T.CylinderGeometry(.02, .026, .62, 10), H.farbe('#5a2a8a', .5), 0, .31, 0));
  stab.add(H.netz(new T.CylinderGeometry(.03, .03, .05, 10), H.farbe('#e8b830', .3, { metalness: .6 }), 0, .6, 0));
  stab.add(H.netz(fanSternGeo(T, .14, .04), stern, 0, .76, 0));
  const funke = ohne(H.leuchtend('#fff6b0')), fg = new T.OctahedronGeometry(.025);
  [[.18, .88, .02], [-.16, .72, .04], [.1, .58, -.03], [-.08, .97, .02], [.22, .7, 0]].forEach(([x, y, zz]) => stab.add(H.netz(fg, funke, x, y, zz, false)));
  return g; }
function fanKrone(H){ const T = H.T, g = new T.Group(), samt = H.farbe('#b8202a', .85), gold = H.farbe('#e8b830', .3, { metalness: .6, side: T.DoubleSide });
  const kissen = H.netz(new T.SphereGeometry(.3, 22, 14), samt, 0, .1, 0); kissen.scale.set(1, .34, 1); g.add(kissen);
  g.add(H.netz(new T.BoxGeometry(.46, .12, .46), samt, 0, .08, 0));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.add(H.netz(new T.SphereGeometry(.03, 8, 6), gold, a * .24, .1, b * .24)); g.add(H.netz(new T.ConeGeometry(.03, .08, 8), gold, a * .25, .04, b * .25)); });
  const k = new T.Group(); k.position.y = .18; g.add(k);
  k.add(H.netz(new T.CylinderGeometry(.14, .12, .1, 24, 1, true), gold, 0, .05, 0));
  for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; k.add(H.netz(new T.ConeGeometry(.035, .1, 8), gold, Math.cos(a) * .135, .14, Math.sin(a) * .135)); k.add(H.netz(new T.SphereGeometry(.018, 8, 6), H.farbe('#ffffff', .2), Math.cos(a) * .135, .2, Math.sin(a) * .135)); }
  ['#d8283a', '#2a6ac8', '#2a9a4a'].forEach((f, i) => { const a = Math.PI / 2 + (i - 1) * .8; k.add(H.netz(new T.SphereGeometry(.024, 10, 8), H.farbe(f, .2), Math.cos(a) * .14, .05, Math.sin(a) * .14)); });
  return g; }
function fanSchatztruhe(H){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H), holz = H.farbe('#8a5428', .75), gold = H.farbe('#e8b830', .3, { metalness: .6 });
  const b = .9, h = .45, t = .56;
  g.add(H.netz(new T.BoxGeometry(b, h, t), holz, 0, h / 2, 0));
  [-.3, .3].forEach(x => g.add(H.netz(new T.BoxGeometry(.07, h + .01, t + .02), gold, x, h / 2, 0)));
  g.add(H.netz(new T.BoxGeometry(.14, .16, .03), gold, 0, h - .1, t / 2 + .01));
  const schatz = H.farbe('#ffd23a', .3, { metalness: .5, emissive: new T.Color('#ffb81a'), emissiveIntensity: 0 });
  const haufen = H.netz(new T.SphereGeometry(.38, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), schatz, 0, h - .06, 0); haufen.scale.set(1.1, .55, .66); g.add(haufen);
  const mg = new T.CylinderGeometry(.045, .045, .012, 14); for(let i = 0; i < 7; i++){ const m = H.netz(mg, schatz, -.3 + i * .1, h + .1 + (i % 2) * .03, (i % 3 - 1) * .06); m.rotation.set(.5 * (i % 3), 0, .4 * (i % 2)); g.add(m); }
  ['#d8283a', '#2a6ac8', '#2a9a4a'].forEach((f, i) => g.add(H.netz(new T.OctahedronGeometry(.045), H.farbe(f, .2), -.15 + i * .15, h + .14, .05)));
  const deckel = new T.Group(); deckel.position.set(0, h, -t / 2); g.add(deckel);
  const dg = new T.CylinderGeometry(t / 2, t / 2, b, 20, 1, false, 0, Math.PI), d = H.netz(dg, holz, 0, 0, t / 2); d.rotation.z = Math.PI / 2; d.rotation.y = 0; deckel.add(d);
  const dk = new T.MeshStandardMaterial({ color: '#5a3418', side: T.DoubleSide, roughness: .8 }); const boden = H.netz(new T.PlaneGeometry(b, t), dk, 0, 0, t / 2, false); boden.rotation.x = -Math.PI / 2; deckel.add(boden);
  [-.3, .3].forEach(x => { const r = H.netz(new T.CylinderGeometry(t / 2 + .012, t / 2 + .012, .07, 20, 1, true, 0, Math.PI), H.farbe('#e8b830', .3, { metalness: .6, side: T.DoubleSide }), x, 0, t / 2); r.rotation.z = Math.PI / 2; deckel.add(r); });
  const funke = ohne(H.leuchtend('#fff6b0')), fg = new T.OctahedronGeometry(.035), funken = [];
  [[-.2, .75, .05], [.15, .85, 0], [.3, .68, .08], [-.05, .95, -.05], [.05, .7, .15]].forEach(([x, y, zz]) => { const f = H.netz(fg, funke, x, y, zz, false); f.visible = false; funken.push(f); g.add(f); });
  g.userData.aktion = v => { deckel.rotation.x = -1.9 * v; schatz.emissiveIntensity = .7 * v; funken.forEach((f, i) => f.visible = v > .45 + i * .08); };
  g.userData.aktion(0); return g; }
function fanKastanienHaufen(H){ const T = H.T, g = new T.Group(), S = fanKastanienStoffe(H);
  /* zwei gefingerte Kastanienblätter als Unterlage */
  const bg = fanFormen(T).blatt, bm = H.farbe('#c88a2a', .8, { side: T.DoubleSide });
  [[-.12, -.05, .3], [.16, .06, 2.4]].forEach(([x, zz, d]) => { for(let i = 0; i < 5; i++){ const b = H.netz(bg, bm, x, .005 + i * .002, zz, false); b.scale.set(.09, .26 - Math.abs(i - 2) * .05, 1); b.rotation.set(-Math.PI / 2, 0, d + (i - 2) * .45); g.add(b); } });
  [[0, 0, 0], [.08, 0, .02], [-.07, 0, .04], [.02, 0, -.07], [.04, .06, 0], [-.03, .06, .01], [.12, 0, -.06], [-.1, 0, -.05], [.0, .11, 0]].forEach(([x, y, zz]) => g.add(fanKastanie(H, S, x, y, zz, .042)));
  /* zwei aufgeplatzte grüne Schalen mit Stacheln */
  [[.2, .1, .5], [-.2, .12, 2]].forEach(([x, zz, d]) => { const s = new T.Group(); s.position.set(x, 0, zz); s.rotation.y = d; g.add(s);
    const sch = H.netz(new T.SphereGeometry(.07, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), S.schale, 0, .0, 0); sch.rotation.x = Math.PI; sch.position.y = .07; s.add(sch);
    for(let i = 0; i < 10; i++){ const a = i * 2.4, w = 1.7 + (i % 3) * .4, dx = Math.sin(w) * Math.cos(a), dy = Math.cos(w), dz = Math.sin(w) * Math.sin(a);
      const st = H.netz(S.stachelG, S.schale, dx * .07, .07 + dy * .07, dz * .07, false); st.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx, dy, dz)); s.add(st); }
    s.add(fanKastanie(H, S, 0, .04, 0, .042)); });
  return g; }
function fanBrunnen(H){ const T = H.T, g = new T.Group(), steinT = fanSteinTex(H, ['#b8b0a2', '#a8a092', '#c4bcae'], '#7a7266'); steinT.repeat.set(4, 1);
  const stein = new T.MeshStandardMaterial({ map: steinT, roughness: .9, side: T.DoubleSide }); stein.userData.bildBehalten = true;
  const holz = H.farbe('#7a4a24', .8), dach = H.farbe('#b8452e', .7);
  g.add(H.netz(new T.CylinderGeometry(.75, .8, .85, 24, 1, true), stein, 0, .425, 0));
  fanNeu(g, H.netz(new T.TorusGeometry(.76, .08, 8, 28), H.farbe('#9a9488', .8), 0, .86, 0)).rotation.x = Math.PI / 2;
  fanNeu(g, H.netz(new T.CircleGeometry(.7, 24), H.farbe('#2a5a7a', .2), 0, .55, 0, false)).rotation.x = -Math.PI / 2;
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.12, 1.5, .12), holz, s * .72, 1.55, 0)));
  [-1, 1].forEach(s => { const d = H.netz(new T.BoxGeometry(1.9, .06, .75), dach, 0, 2.45, s * .3); d.rotation.x = s * .7; g.add(d); });
  g.add(H.netz(new T.BoxGeometry(1.7, .1, .1), holz, 0, 2.28, 0));
  const welle = H.netz(new T.CylinderGeometry(.07, .07, 1.5, 10), holz, 0, 1.75, 0); welle.rotation.z = Math.PI / 2; g.add(welle);
  g.add(H.netz(new T.BoxGeometry(.05, .3, .05), holz, .86, 1.62, 0)); g.add(H.netz(new T.BoxGeometry(.2, .05, .05), holz, .92, 1.5, 0));
  g.add(H.netz(new T.CylinderGeometry(.012, .012, .7, 5), H.farbe('#d8c08a', .9), 0, 1.38, 0));
  g.add(H.netz(new T.CylinderGeometry(.13, .1, .2, 14), H.farbe('#8a5a2a', .7), 0, .95, 0));
  return g; }
function fanApfelbaum(H, cfg){ const T = H.T, g = new T.Group(), jzt = (cfg && cfg.jahreszeit) || 'sommer', rinde = H.farbe('#6a4a32', .9);
  if(jzt === 'winter'){ g.add(kahlBaum(H, 4.4, rinde)); return g; }
  g.add(H.netz(new T.CylinderGeometry(.16, .24, 2.2, 12), rinde, 0, 1.1, 0));
  [[-.5, .9], [.55, -.8], [.1, .2]].forEach(([a, b]) => { const ast = H.netz(new T.CylinderGeometry(.06, .1, 1.2, 8), rinde, a * .5, 2.3, 0); ast.rotation.z = -a; ast.rotation.x = b * .3; g.add(ast); });
  const laub = H.farbe(jzt === 'herbst' ? '#7a9a3a' : jzt === 'fruehling' ? '#7cc04a' : '#4f9236', .8), laub2 = H.farbe(jzt === 'herbst' ? '#c8a03a' : jzt === 'fruehling' ? '#90cc5a' : '#5ea43e', .8), kg = new T.SphereGeometry(1, 18, 12), krone = [];
  [[0, 3.3, 0, 1.35], [-.95, 2.95, .1, 1.0], [.95, 3.0, -.1, 1.05], [-.3, 3.05, .75, .95], [.4, 3.1, -.7, .95], [.2, 4.0, .1, .9]].forEach(([x, y, zz, r], i) => { const k = H.netz(kg, i % 2 ? laub2 : laub, x, y, zz); k.scale.setScalar(r); g.add(k); krone.push([x, y, zz, r]); });
  const frucht = jzt === 'fruehling' ? H.farbe('#fbe0ec', .6) : H.farbe('#d8302a', .35), fr = jzt === 'fruehling' ? .09 : .1, fg = new T.SphereGeometry(fr, 12, 8);
  for(let i = 0; i < 26; i++){ const [x, y, zz, r] = krone[i % krone.length], u = H.zufall() * 6.3, w = .5 + H.zufall() * 1.8; const p = H.netz(fg, frucht, x + Math.cos(u) * Math.sin(w) * r * .98, y + Math.cos(w) * r * .98, zz + Math.sin(u) * Math.sin(w) * r * .98); g.add(p); }
  if(jzt === 'herbst') [[.6, .5], [-.4, .7], [.2, -.6]].forEach(([x, zz]) => g.add(H.netz(fg, frucht, x, fr, zz)));
  return g; }

TEILE.kutsche = { art: 'ding', text: 'Märchenkutsche mit vier goldenen Rädern, Krone auf dem Dach, Wappen an der Tür und Kutschbock (ohne Pferde)', bauen: H => fanKutsche(H) };
TEILE.zauberstab = { art: 'ding', text: 'Zauberstab mit leuchtendem Stern (steht auf einem kleinen Sockel)', bauen: H => fanZauberstab(H) };
TEILE.krone = { art: 'ding', text: 'goldene Krone auf einem roten Kissen', bauen: H => fanKrone(H) };
TEILE.schatztruhe = { art: 'ding', text: 'Schatztruhe voller Gold', aktion: 'Der Deckel geht auf und das Gold glänzt', bauen: H => fanSchatztruhe(H) };
TEILE.kastanien = { art: 'ding', text: 'Häufchen Kastanien mit aufgeplatzten Schalen', bauen: H => fanKastanienHaufen(H) };
TEILE.fliegenpilz = { art: 'ding', text: 'Fliegenpilz (rot mit weißen Punkten)', bauen: H => fanFliegenpilz(H, 1.3) };
TEILE.brunnen = { art: 'ding', text: 'kleiner Steinbrunnen mit Dach, Kurbel und Eimer', bauen: H => fanBrunnen(H) };
TEILE.apfelbaum = { art: 'ding', text: 'Apfelbaum mit roten Äpfeln (im Frühling Blüten, im Winter kahl)', bauen: (H, cfg) => fanApfelbaum(H, cfg) };

/* ===================== BÜHNEN: ZOO UND SPIELPLATZ =====================
   Zwei Bühnen draußen (alle Jahreszeiten) und Teile für Freizeit-Geschichten.
   Alle Hilfsfunktionen dieser Datei beginnen mit frz. */

/* ---------- gemeinsame Helfer ---------- */
/* Holzbank mit Lehne, steht auf y = 0, Sitzfläche vorn (+z) */
function frzBank(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#b87a3e', .8), fuss = H.farbe('#4a5a4a', .5, { metalness: .3 });
  for(let i = 0; i < 3; i++) g.add(H.netz(new T.BoxGeometry(1.7, .05, .12), holz, 0, .44, .14 - i * .14));
  for(let i = 0; i < 2; i++){ const l = H.netz(new T.BoxGeometry(1.7, .1, .04), holz, 0, .62 + i * .16, -.24 - i * .02); l.rotation.x = -.15; g.add(l); }
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.06, .44, .45), fuss, s * .7, .22, 0)); g.add(H.netz(new T.BoxGeometry(.06, .5, .06), fuss, s * .7, .65, -.25)); });
  return g; }
/* Laterne: leuchtet abends und nachts (Material 'fenster') */
function frzLaterne(H, zeit){ const T = H.T, g = new T.Group(), pfahl = H.farbe('#2f4a3a', .5, { metalness: .4 });
  g.add(H.netz(new T.CylinderGeometry(.05, .08, 3, 10), pfahl, 0, 1.5, 0));
  g.add(H.netz(new T.CylinderGeometry(.14, .16, .12, 10), pfahl, 0, .06, 0));
  const glas = H.farbe('#fff4d0', .3, { emissive: new T.Color('#ffd27a'), emissiveIntensity: zeit === 'nacht' ? 1.4 : zeit === 'abend' ? .8 : .2 }); glas.name = 'fenster';
  g.add(H.netz(new T.CylinderGeometry(.17, .12, .38, 6), glas, 0, 3.18, 0, false));
  g.add(H.netz(new T.ConeGeometry(.26, .2, 6), pfahl, 0, 3.47, 0));
  g.add(H.netz(new T.SphereGeometry(.05, 8, 6), pfahl, 0, 3.6, 0));
  return g; }
function frzMuelleimer(H){ const T = H.T, g = new T.Group(), m = H.farbe('#2f7a3a', .6), dunkel = H.farbe('#1f4a26', .6);
  g.add(H.netz(new T.CylinderGeometry(.24, .21, .75, 14), m, 0, .45, 0));
  g.add(H.netz(new T.CylinderGeometry(.26, .26, .06, 14), dunkel, 0, .85, 0));
  g.add(H.netz(new T.CylinderGeometry(.04, .04, .9, 8), dunkel, 0, .45, -.3));
  return g; }
/* Hintergrund: Bäume und Hügel je Jahreszeit */
function frzHintergrund(H, szene, o, zVon, anzahl){ const T = H.T, j = jz(o), rinde = H.farbe('#7a5436', .9), bm = baumStoffeJZ(H, o);
  for(let i = 0; i < anzahl; i++){ const x = -20 + i * 40 / anzahl + H.zufall() * 1.5, zz = zVon - H.zufall() * 5; szene.add(i % 3 === 1 ? bTanne(H, x, zz, 0, 7 + H.zufall() * 4, rinde, bm) : bBaum(H, x, zz, 0, 6 + H.zufall() * 3, rinde, bm)); }
  [[-30, -42, 22], [6, -48, 26], [34, -42, 20]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(j.schnee ? '#e4ecf4' : '#5d8a4a', 1), x, -2, zz, false); h.scale.y = .35; szene.add(h); });
  return { rinde, bm }; }
/* flacher Fleck auf dem Boden (Sand, Weg, trockenes Gras) */
function frzFleck(H, b, t, farbe, x, zz, y, rund){ const T = H.T, m = H.netz(rund ? new T.CircleGeometry(.5, 32) : new T.PlaneGeometry(1, 1), H.farbe(farbe, .95), x, y || .015, zz, false);
  m.rotation.x = -Math.PI / 2; m.scale.set(b, t, 1); return m; }

/* ---------- Teile ---------- */
/* Schaukelgestell: Balken entlang x; plaetze = x-Stellen der Sitze; gibt Gruppe und Sitz-Gruppen (Drehpunkt am Balken) zurück */
function frzSchaukelBau(H, sitzeX, breite){ const T = H.T, g = new T.Group(), holz = H.farbe('#c88a4a', .8), dunkel = H.farbe('#8a5a2a', .8), hoehe = 2.3;
  const balken = H.netz(new T.CylinderGeometry(.08, .08, breite + .5, 12), holz, 0, hoehe, 0); balken.rotation.z = Math.PI / 2; g.add(balken);
  [-1, 1].forEach(s => [-1, 1].forEach(t => { const b = H.netz(new T.CylinderGeometry(.07, .08, 2.5, 10), holz, s * breite / 2 + s * .18, hoehe / 2, t * .42); b.rotation.x = t * -.36; b.rotation.z = s * .07; g.add(b); }));
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.08, .08, .7), dunkel, s * breite / 2 + s * .12, .7, 0)));
  const kette = H.farbe('#9aa2aa', .4, { metalness: .6 }), sitzM = H.farbe('#d8302a', .6), sitze = [], laenge = hoehe - .45;
  const kG = new T.CylinderGeometry(.015, .015, laenge, 6), sG = new T.BoxGeometry(.48, .05, .2);
  sitzeX.forEach((x, i) => { const s = new T.Group(); s.position.set(x, hoehe, 0);
    [-1, 1].forEach(q => s.add(H.netz(kG, kette, q * .21, -laenge / 2, 0)));
    s.add(H.netz(sG, i % 2 ? H.farbe('#2a6ac8', .6) : sitzM, 0, -laenge, 0));
    g.add(s); sitze.push(s); });
  g.userData.sitze = sitze; g.userData.laenge = laenge; g.userData.hoehe = hoehe; return g; }
function frzSchaukel(H){ const g = frzSchaukelBau(H, [0], .9), s = g.userData.sitze[0];
  g.userData.aktion = v => { s.rotation.x = .7 * Math.sin(v * Math.PI * 2.5); }; return g; }
/* Rutsche mit Leiter, Rutschbahn zeigt nach vorn (+z) */
function frzRutscheBau(H, hoch, lang){ const T = H.T, g = new T.Group(), bahn = H.farbe('#e8b020', .35), rand = H.farbe('#d8402a', .5), metall = H.farbe('#9aa2aa', .4, { metalness: .5 });
  const neig = Math.atan2(hoch - .35, lang), l = Math.hypot(hoch - .35, lang);
  const schraeg = new T.Group(); schraeg.position.set(0, hoch, 0); schraeg.rotation.x = neig; g.add(schraeg);
  schraeg.add(H.netz(new T.BoxGeometry(.6, .05, l), bahn, 0, 0, l / 2));
  [-1, 1].forEach(s => schraeg.add(H.netz(new T.BoxGeometry(.05, .2, l), rand, s * .32, .08, l / 2)));
  const aus = H.netz(new T.BoxGeometry(.6, .05, .5), bahn, 0, .35, lang + .25); g.add(aus);
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.05, .2, .5), rand, s * .32, .43, lang + .25)); g.add(H.netz(new T.CylinderGeometry(.03, .03, .35, 8), metall, s * .3, .17, lang + .4)); });
  return g; }
function frzRutsche(H){ const T = H.T, g = frzRutscheBau(H, 1.4, 2.2), metall = H.farbe('#3a7ac8', .4, { metalness: .3 }), stufe = H.farbe('#9aa2aa', .4, { metalness: .5 });
  g.add(H.netz(new T.BoxGeometry(.7, .06, .5), H.farbe('#e8b020', .35), 0, 1.4, -.25));
  [-1, 1].forEach(s => { const h = H.netz(new T.CylinderGeometry(.03, .03, 2.25, 8), metall, s * .34, 1.0, -.95); h.rotation.x = -.38; g.add(h);
    const b = H.netz(new T.CylinderGeometry(.03, .03, 1.45, 8), metall, s * .34, .72, -.02); g.add(b);
    const geland = H.netz(new T.CylinderGeometry(.025, .025, .6, 8), metall, s * .34, 1.7, -.3); g.add(geland); });
  for(let i = 1; i < 6; i++){ const st = H.netz(new T.CylinderGeometry(.025, .025, .68, 8), stufe, 0, i * .26, -1.4 + i * .2); st.rotation.z = Math.PI / 2; g.add(st); }
  return g; }
/* Sandkasten mit Holzrand, Sand, Eimerchen, Schaufel, Förmchen und Sandburg */
function frzSandkasten(H, gross){ const T = H.T, g = new T.Group(), b = gross || 1.8, holz = H.farbe('#c08a4a', .8), sand = H.farbe('#ecd49a', .95);
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(b + .24, .26, .12), holz, 0, .13, s * b / 2)); g.add(H.netz(new T.BoxGeometry(.12, .26, b), holz, s * b / 2, .13, 0)); });
  [-1, 1].forEach(s => [-1, 1].forEach(t => g.add(H.netz(new T.BoxGeometry(.3, .04, .3), holz, s * (b / 2 - .05), .27, t * (b / 2 - .05)))));
  const sf = H.netz(new T.BoxGeometry(b, .16, b), sand, 0, .08, 0, false); sf.receiveShadow = true; g.add(sf);
  const eimer = new T.Group(); eimer.add(H.netz(new T.CylinderGeometry(.11, .08, .18, 14), H.farbe('#2a8ad8', .5), 0, .09, 0)); const hk = H.netz(new T.TorusGeometry(.1, .008, 6, 16, Math.PI), H.farbe('#f4c020', .5), 0, .18, 0); eimer.add(hk);
  eimer.position.set(b * .3, .16, -b * .28); g.add(eimer);
  const schaufel = new T.Group(); schaufel.add(H.netz(new T.CylinderGeometry(.012, .012, .3, 6), H.farbe('#e8402a', .5), 0, 0, -.15)); schaufel.children[0].rotation.x = Math.PI / 2;
  schaufel.add(H.netz(new T.BoxGeometry(.1, .015, .1), H.farbe('#e8402a', .5), 0, 0, .04)); schaufel.position.set(b * .18, .17, -b * .05); schaufel.rotation.y = .7; g.add(schaufel);
  [['#f4c020', -.3, .28], ['#3aa84a', -.14, .34], ['#e8402a', .3, .3]].forEach(([f, x, zz]) => { const fo = H.netz(new T.CylinderGeometry(.06, .045, .06, 5), H.farbe(f, .5), x * b, .19, zz * b); g.add(fo); });
  const burg = new T.Group(), sb = H.farbe('#dcc088', .95); burg.add(H.netz(new T.CylinderGeometry(.16, .2, .2, 12), sb, 0, .1, 0)); burg.add(H.netz(new T.ConeGeometry(.11, .18, 12), sb, 0, .29, 0));
  [-1, 1].forEach(s => burg.add(H.netz(new T.CylinderGeometry(.07, .08, .14, 10), sb, s * .25, .07, .05)));
  burg.position.set(-b * .26, .16, -b * .26); g.add(burg);
  return g; }
/* Wippe entlang x */
function frzWippe(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#3a9a4a', .6), bock = H.farbe('#d8402a', .5), griff = H.farbe('#f4c020', .5);
  g.add(H.netz(new T.BoxGeometry(.28, .42, .4), bock, 0, .21, 0));
  const achse = H.netz(new T.CylinderGeometry(.05, .05, .5, 10), bock, 0, .42, 0); achse.rotation.x = Math.PI / 2; g.add(achse);
  const brett = new T.Group(); brett.position.y = .45; brett.rotation.z = .17; g.add(brett);
  brett.add(H.netz(new T.BoxGeometry(3, .07, .26), holz, 0, 0, 0));
  [-1, 1].forEach(s => { brett.add(H.netz(new T.BoxGeometry(.4, .06, .3), H.farbe('#2a6ac8', .6), s * 1.25, .06, 0));
    const gr = H.netz(new T.TorusGeometry(.13, .02, 6, 14, Math.PI), griff, s * 1.0, .04, 0); gr.rotation.y = Math.PI / 2; brett.add(gr); });
  [-1, 1].forEach(s => g.add(H.netz(new T.CylinderGeometry(.13, .13, .1, 12), H.farbe('#3a3a3a', .9), s * 1.28, .05, 0)));
  return g; }
/* Futterkorb für Giraffen: hoher Holzpfahl mit Gitterkorb voller Heu und kleinem Dach */
function frzFutterkorb(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#8a5a2a', .85), metall = H.farbe('#5a6068', .4, { metalness: .5 });
  g.add(H.netz(new T.CylinderGeometry(.11, .14, 3.9, 10), holz, 0, 1.95, 0));
  g.add(H.netz(new T.BoxGeometry(.08, .08, .6), metall, 0, 3.0, .3));
  const korb = new T.Group(); korb.position.set(0, 3.05, .55); g.add(korb);
  const gt = H.leinwand(128, 128, (c, b, h) => { c.clearRect(0, 0, b, h); c.strokeStyle = '#3a4048'; c.lineWidth = 6; for(let i = 0; i <= 4; i++){ c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(b, i * 32); c.stroke(); } });
  gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set(5, 2);
  const gm = new T.MeshStandardMaterial({ map: gt, transparent: true, alphaTest: .3, side: T.DoubleSide, roughness: .6 }); gm.userData.ohneUmriss = true;
  korb.add(H.netz(new T.CylinderGeometry(.48, .34, .62, 18, 1, true), gm, 0, 0, 0, false));
  [-.31, .31].forEach((y, i) => { const r = H.netz(new T.TorusGeometry(i ? .48 : .34, .025, 6, 24), metall, 0, y, 0); r.rotation.x = Math.PI / 2; korb.add(r); });
  const heu = H.farbe('#a8b04a', .95), heu2 = H.farbe('#c8b860', .95);
  const h1 = H.netz(new T.SphereGeometry(.44, 14, 10), heu, 0, .2, 0); h1.scale.y = .55; korb.add(h1);
  for(let i = 0; i < 7; i++){ const a = i / 7 * Math.PI * 2, st = H.netz(new T.ConeGeometry(.04, .32, 4), i % 2 ? heu : heu2, Math.cos(a) * .4, .1, Math.sin(a) * .4); st.rotation.z = Math.cos(a) * -1.2; st.rotation.x = Math.sin(a) * 1.2; korb.add(st); }
  korb.add(H.netz(new T.ConeGeometry(.66, .4, 8), H.farbe('#b8452e', .8), 0, 1.0, 0));
  korb.add(H.netz(new T.CylinderGeometry(.04, .04, .7, 6), holz, 0, .6, 0));
  return g; }
/* kleine Tierbilder für Schilder (ohne Schrift) */
function frzTierBild(c, art, x, y, s){ const kreis = (cx, cy, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x + cx * s, y + cy * s, r * s, 0, Math.PI * 2); c.fill(); };
  const oval = (cx, cy, rx, ry, f, w) => { c.fillStyle = f; c.beginPath(); c.ellipse(x + cx * s, y + cy * s, rx * s, ry * s, w || 0, 0, Math.PI * 2); c.fill(); };
  c.lineCap = 'round';
  if(art === 'giraffe'){ oval(4, 14, 14, 9, '#e8b03a'); c.strokeStyle = '#e8b03a'; c.lineWidth = 7 * s; c.beginPath(); c.moveTo(x + 12 * s, y + 10 * s); c.lineTo(x + 20 * s, y - 16 * s); c.stroke();
    oval(23, -18, 7, 4.5, '#e8b03a', -.3); [[-4, 12], [6, 16], [12, 8], [16, -4]].forEach(([a, b]) => kreis(a, b, 2.6, '#9a5a1a'));
    c.strokeStyle = '#e8b03a'; c.lineWidth = 3.5 * s; [-6, 0, 10, 15].forEach(a => { c.beginPath(); c.moveTo(x + a * s, y + 18 * s); c.lineTo(x + a * s, y + 30 * s); c.stroke(); }); kreis(25, -19, 1.2, '#2a1a10'); }
  if(art === 'loewe'){ kreis(0, 4, 17, '#b8621a'); kreis(0, 5, 11, '#f0b040'); kreis(-4, 2, 1.8, '#2a1a10'); kreis(4, 2, 1.8, '#2a1a10'); oval(0, 9, 3, 2, '#7a3a1a'); kreis(-9, -6, 3.5, '#f0b040'); kreis(9, -6, 3.5, '#f0b040'); }
  if(art === 'nilpferd'){ oval(0, 8, 18, 11, '#8a7aa0'); oval(14, 2, 10, 8, '#9a8ab0'); kreis(12, -5, 2.4, '#8a7aa0'); kreis(18, -5, 2.4, '#8a7aa0'); kreis(14, -1, 1.3, '#2a1a10'); kreis(21, 4, 1.1, '#4a3a5a');
    c.strokeStyle = '#4a86c8'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x - 22 * s, y + 16 * s); c.quadraticCurveTo(x - 10 * s, y + 12 * s, x, y + 16 * s); c.quadraticCurveTo(x + 12 * s, y + 20 * s, x + 26 * s, y + 15 * s); c.stroke(); }
  if(art === 'affe'){ kreis(0, 10, 11, '#8a5a2a'); kreis(0, -6, 10, '#8a5a2a'); kreis(-10, -7, 4, '#d8a878'); kreis(10, -7, 4, '#d8a878'); oval(0, -3, 6.5, 5.5, '#e8c098'); kreis(-3, -7, 1.4, '#2a1a10'); kreis(3, -7, 1.4, '#2a1a10');
    c.strokeStyle = '#8a5a2a'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x + 9 * s, y + 16 * s); c.quadraticCurveTo(x + 24 * s, y + 18 * s, x + 20 * s, y + 2 * s); c.stroke(); }
  if(art === 'eis'){ c.fillStyle = '#e0a860'; c.beginPath(); c.moveTo(x - 9 * s, y); c.lineTo(x + 9 * s, y); c.lineTo(x, y + 26 * s); c.closePath(); c.fill(); kreis(-4, -5, 7, '#f4a0b8'); kreis(5, -6, 7, '#fff0c8'); kreis(0, -14, 6.5, '#8a5a3a'); kreis(0, -22, 2.5, '#d8302a'); } }
/* Wegweiser: Holzpfahl mit Pfeilschildern, auf denen Tierbilder sind */
function frzWegweiser(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#9a6a3a', .85), brett = H.farbe('#7a4e26', .85);
  g.add(H.netz(new T.CylinderGeometry(.08, .1, 2.5, 10), holz, 0, 1.25, 0));
  g.add(H.netz(new T.ConeGeometry(.12, .16, 10), H.farbe('#b8452e', .8), 0, 2.58, 0));
  const pfeil = new T.Shape(); pfeil.moveTo(0, -.18); pfeil.lineTo(.62, -.18); pfeil.lineTo(.82, 0); pfeil.lineTo(.62, .18); pfeil.lineTo(0, .18); pfeil.lineTo(0, -.18);
  const pg = new T.ExtrudeGeometry(pfeil, { depth: .04, bevelEnabled: false });
  [['giraffe', 2.15, 1, '#fff2c8'], ['loewe', 1.72, -1, '#e8f4d8'], ['nilpferd', 1.29, 1, '#dceefa'], ['affe', .86, -1, '#fbe4cc']].forEach(([art, y, s, grund]) => {
    const tex = H.leinwand(256, 128, (c, b, h) => { c.clearRect(0, 0, b, h); c.fillStyle = grund; c.beginPath(); c.moveTo(4, 8); c.lineTo(190, 8); c.lineTo(250, 64); c.lineTo(190, 120); c.lineTo(4, 120); c.closePath(); c.fill();
      c.strokeStyle = '#7a4e26'; c.lineWidth = 6; c.stroke(); frzTierBild(c, art, 100, 64, 1.7); });
    const m = H.farbe('#ffffff', .8, { map: tex, transparent: true, alphaTest: .4, side: T.DoubleSide }); m.userData.bildBehalten = true;
    const t = new T.Group(); t.position.set(0, y, .02); t.rotation.y = s * .25; t.scale.x = s; g.add(t);
    t.add(H.netz(pg, brett, .08, 0, -.04));
    const bild = H.netz(new T.PlaneGeometry(.82, .41), m, .49, 0, .005, false); t.add(bild); });
  return g; }
/* kleiner Kiosk mit gestreifter Markise, Eis-Schild und Theke (Öffnung vorn +z) */
function frzKiosk(H, zeit){ const T = H.T, g = new T.Group(), wand = H.farbe('#f4e6c8', .85), holz = H.farbe('#3a8ac8', .6), dach = H.farbe('#d8402a', .7);
  g.add(H.netz(new T.BoxGeometry(2.2, .95, 1.6), holz, 0, .475, 0));
  g.add(H.netz(new T.BoxGeometry(2.2, .9, .12), wand, 0, 2.05, .74));
  g.add(H.netz(new T.BoxGeometry(.18, 1.25, 1.6), wand, -1.01, 1.57, 0)); g.add(H.netz(new T.BoxGeometry(.18, 1.25, 1.6), wand, 1.01, 1.57, 0));
  g.add(H.netz(new T.BoxGeometry(2.2, 1.25, .12), wand, 0, 1.57, -.74));
  const licht = H.farbe('#fff2d0', .6, { emissive: new T.Color('#ffd890'), emissiveIntensity: zeit === 'nacht' ? 1.2 : zeit === 'abend' ? .7 : .15 }); licht.name = 'fenster';
  g.add(H.netz(new T.BoxGeometry(1.84, 1.1, .02), licht, 0, 1.55, -.67, false));
  g.add(H.netz(new T.BoxGeometry(2.4, .07, .5), H.farbe('#f0f0f0', .5), 0, .98, .9));
  g.add(H.netz(new T.BoxGeometry(2.5, .16, 1.9), dach, 0, 2.58, 0));
  const streifen = H.leinwand(256, 128, (c, b, h) => { c.clearRect(0, 0, b, h); for(let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#ffffff' : '#d8302a'; c.fillRect(i * 32, 0, 32, 100);
    c.beginPath(); c.arc(i * 32 + 16, 100, 16, 0, Math.PI); c.fill(); } });
  const mm = H.farbe('#ffffff', .8, { map: streifen, transparent: true, alphaTest: .4, side: T.DoubleSide }); mm.userData.bildBehalten = true; mm.userData.ohneUmriss = true;
  const mk = H.netz(new T.PlaneGeometry(2.3, .8), mm, 0, 2.22, 1.04, false); mk.rotation.x = -.85; g.add(mk);
  const schild = H.leinwand(256, 256, (c, b, h) => { c.fillStyle = '#fff8e8'; c.beginPath(); c.arc(128, 128, 124, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#3a8ac8'; c.lineWidth = 12; c.stroke(); frzTierBild(c, 'eis', 128, 130, 3.6); });
  const sm = H.farbe('#ffffff', .7, { map: schild }); sm.userData.bildBehalten = true;
  const sch = H.netz(new T.CylinderGeometry(.38, .38, .05, 24), sm, 0, 3.08, .2); sch.rotation.x = Math.PI / 2; g.add(sch);
  g.add(H.netz(new T.BoxGeometry(.06, .3, .06), H.farbe('#5a6068', .5), 0, 2.75, .2));
  [['#f4a0b8', -.7], ['#fff0c8', -.5], ['#8a5a3a', .55], ['#7ac85a', .75]].forEach(([f, x]) => { g.add(H.netz(new T.CylinderGeometry(.07, .05, .16, 10), H.farbe('#e0a860', .7), x, 1.09, .85)); g.add(H.netz(new T.SphereGeometry(.075, 10, 8), H.farbe(f, .6), x, 1.2, .85)); });
  return g; }

TEILE.schaukel = { art: 'ding', text: 'Schaukel mit Holzgestell', aktion: 'Die Schaukel schwingt', bauen: H => frzSchaukel(H) };
TEILE.rutsche = { art: 'ding', text: 'Rutsche mit Leiter', bauen: H => frzRutsche(H) };
TEILE.sandkasten = { art: 'ding', text: 'Sandkasten mit Eimerchen, Schaufel und Sandburg', bauen: H => frzSandkasten(H, 1.6) };
TEILE.wippe = { art: 'ding', text: 'Wippe', bauen: H => frzWippe(H) };
TEILE.futterkorb = { art: 'ding', text: 'hoher Futterkorb mit Heu für Giraffen am Pfahl', bauen: H => frzFutterkorb(H) };
TEILE.wegweiser = { art: 'ding', text: 'Holz-Wegweiser mit Tierbildern', bauen: H => frzWegweiser(H) };
TEILE.kiosk = { art: 'ding', text: 'kleiner Eis-Kiosk mit gestreifter Markise', bauen: (H, c) => frzKiosk(H, c && c.zeit) };

/* ---------- Zoo-Bauten ---------- */
/* niedrige Mauer mit Holzgeländer entlang x */
function frzMauer(H, breite, schnee){ const T = H.T, g = new T.Group();
  const tex = H.leinwand(512, 64, (c, b, h) => { c.fillStyle = '#b8a88a'; c.fillRect(0, 0, b, h); c.strokeStyle = '#8a7a60'; c.lineWidth = 3;
    for(let r = 0; r < 2; r++){ c.beginPath(); c.moveTo(0, r * 32); c.lineTo(b, r * 32); c.stroke(); for(let i = 0; i < 9; i++){ const x = i * 64 + (r % 2) * 32; c.beginPath(); c.moveTo(x, r * 32); c.lineTo(x, r * 32 + 32); c.stroke(); } } });
  tex.wrapS = T.RepeatWrapping; tex.repeat.set(breite / 4, 1);
  const m = H.farbe('#ffffff', .9, { map: tex }); m.userData.bildBehalten = true;
  g.add(H.netz(new T.BoxGeometry(breite, .36, .35), m, 0, .18, 0));
  g.add(H.netz(new T.BoxGeometry(breite, .06, .42), H.farbe(schnee ? '#f4f8fc' : '#9a8a70', .8), 0, .39, 0));
  const holz = H.farbe('#8a5a2a', .85), pG = new T.CylinderGeometry(.035, .035, .4, 8), n = Math.round(breite / 1.8);
  for(let i = 0; i <= n; i++) g.add(H.netz(pG, holz, -breite / 2 + i * breite / n, .6, 0));
  [.78].forEach(y => { const r = H.netz(new T.CylinderGeometry(.03, .03, breite, 8), holz, 0, y, 0); r.rotation.z = Math.PI / 2; g.add(r); });
  return g; }
/* Gehegezaun aus Holzpfosten mit zwei Querlatten entlang z (Länge l) */
function frzGatter(H, l){ const T = H.T, g = new T.Group(), holz = H.farbe('#9a6a3a', .85), n = Math.max(2, Math.round(l / 1.8));
  const pG = new T.CylinderGeometry(.05, .06, 1.2, 8); for(let i = 0; i <= n; i++) g.add(H.netz(pG, holz, 0, .6, -l / 2 + i * l / n));
  [.5, 1.0].forEach(y => g.add(H.netz(new T.BoxGeometry(.05, .08, l), holz, 0, y, 0)));
  return g; }
/* Giraffenhaus: hohes Holzhaus mit großem Tor */
function frzGiraffenhaus(H, zeit, schnee){ const T = H.T, g = new T.Group(), wand = H.farbe('#c8945a', .85), dunkel = H.farbe('#8a5a2a', .85);
  g.add(H.netz(new T.BoxGeometry(4.2, 4.2, 3.4), wand, 0, 2.1, 0));
  for(let i = 0; i < 9; i++) g.add(H.netz(new T.BoxGeometry(.05, 4.2, .02), dunkel, -2 + i * .5, 2.1, 1.71, false));
  g.add(H.netz(new T.BoxGeometry(1.8, 3.4, .05), H.farbe('#3a2414', .9), 0, 1.7, 1.72, false));
  [-1, 1].forEach(s => { const t = H.netz(new T.BoxGeometry(.9, 3.4, .06), H.farbe('#b84a2e', .8), s * 1.3, 1.7, 1.9); t.rotation.y = s * -.5; g.add(t); });
  const d = H.netz(new T.CylinderGeometry(.01, 3.25, 1.5, 4, 1), H.farbe(schnee ? '#f4f8fc' : '#6a7a4a', .9), 0, 4.95, 0); d.rotation.y = Math.PI / 4; d.scale.set(1.0, 1, .82); g.add(d);
  const glas = H.farbe('#8ac0dc', .2, { emissive: new T.Color('#ffc26a'), emissiveIntensity: zeit === 'nacht' ? 1.2 : 0 }); glas.name = 'fenster';
  [-1.4, 1.4].forEach(x => g.add(H.netz(new T.CircleGeometry(.35, 16), glas, x, 3.7, 1.73, false)));
  return g; }
/* Kletterbaum: dicker Stamm mit Ästen, Plattform, Kletterseilen und Hängebrücke */
function frzKletterbaum(H, rinde){ const T = H.T, g = new T.Group(), holz = H.farbe('#b07a40', .85), seil = H.farbe('#d8c08a', .9);
  g.add(H.netz(new T.CylinderGeometry(.24, .38, 4.6, 12), rinde, 0, 2.3, 0));
  [[1.1, 3.4, .9, .9], [-1.0, 3.9, -.8, 1.0], [.3, 4.5, .5, .2]].forEach(([dx, y, rz, l]) => { const a = H.netz(new T.CylinderGeometry(.08, .15, 1.8 * l, 8), rinde, dx * .55, y, 0); a.rotation.z = -rz; g.add(a); });
  g.add(H.netz(new T.CylinderGeometry(.9, .9, .1, 10), holz, -.6, 2.15, .35));
  g.add(H.netz(new T.CylinderGeometry(.06, .06, 2.15, 8), holz, -1.2, 1.07, .8));
  const sG = new T.CylinderGeometry(.03, .03, 2.6, 6);
  [[.9, .3], [1.25, -.2], [-1.6, -.4]].forEach(([x, zz]) => { const s = H.netz(sG, seil, x, 3.2 - 1.3, zz); g.add(s); g.add(H.netz(new T.SphereGeometry(.07, 8, 6), seil, x, 3.2 - 2.6, zz)); });
  const pf = H.netz(new T.CylinderGeometry(.09, .11, 3.2, 8), holz, 2.6, 1.6, -.4); g.add(pf);
  const br = new T.Group(); br.position.set(.3, 2.15, -.05); br.rotation.y = -.17; g.add(br);
  for(let i = 0; i < 8; i++) br.add(H.netz(new T.BoxGeometry(.24, .04, .5), holz, .1 + i * .28, -Math.sin(i / 7 * Math.PI) * .25, 0));
  [-1, 1].forEach(s => { const r = H.netz(new T.CylinderGeometry(.02, .02, 2.3, 6), seil, 1.1, .45, s * .25); r.rotation.z = Math.PI / 2; br.add(r); });
  return g; }
/* Wasserbecken mit Steinrand (Wasser auf Höhe wy) */
function frzBecken(H, rx, rz, wy, eis){ const T = H.T, g = new T.Group();
  const w = H.netz(new T.CircleGeometry(1, 40), H.farbe(eis ? '#cfe4f2' : '#3a8ac8', eis ? .3 : .15, { metalness: .1 }), 0, wy, 0, false); w.rotation.x = -Math.PI / 2; w.scale.set(rx, rz, 1); g.add(w);
  const stein = [H.farbe('#9a9a92', .9), H.farbe('#8a8478', .9), H.farbe('#aaa49a', .9)], sGeo = new T.DodecahedronGeometry(.32, 0);
  for(let i = 0; i < 22; i++){ const a = i / 22 * Math.PI * 2, s = H.netz(sGeo, stein[i % 3], Math.cos(a) * (rx + .05), .12, Math.sin(a) * (rz + .05)); s.scale.set(1.1, .6 + (i % 3) * .12, .9); s.rotation.y = i; g.add(s); }
  const f = H.netz(new T.DodecahedronGeometry(.7, 0), stein[1], -rx * .55, .2, -rz * .7); f.scale.set(1.2, .8, 1); g.add(f);
  const f2 = H.netz(new T.DodecahedronGeometry(.45, 0), stein[2], -rx * .2, .15, -rz * .85); g.add(f2);
  return g; }
/* Löwenfelsen mit flacher Liegefläche oben (Höhe h) */
function frzFelsen(H, h){ const T = H.T, g = new T.Group(), m = H.farbe('#b08a5e', .9), m2 = H.farbe('#94744e', .9);
  const k = H.netz(new T.CylinderGeometry(1.05, 1.5, h, 8, 1), m, 0, h / 2, 0); k.rotation.y = .3; g.add(k);
  const r = H.netz(new T.CylinderGeometry(.75, 1.15, h + .7, 7, 1), m2, .7, (h + .7) / 2, -1.0); r.rotation.y = .9; g.add(r);
  [[-1.4, .3, .5, .5], [1.5, .5, .4, .45], [-.6, -1.2, .7, .55]].forEach(([x, zz, s, sy]) => { const b = H.netz(new T.DodecahedronGeometry(s, 0), m2, x, s * sy, zz); b.scale.y = sy * 1.6; g.add(b); });
  return g; }
/* hohes Gras (Büschel), im Winter weggelassen */
function frzGras(H, x, zz, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe, .9), cG = new T.ConeGeometry(.05, .6, 4);
  for(let i = 0; i < 6; i++){ const c = H.netz(cG, m, Math.cos(i) * .12, .28, Math.sin(i * 1.7) * .12); c.rotation.z = Math.cos(i * 2.1) * .35; c.rotation.x = Math.sin(i * 1.3) * .35; g.add(c); }
  g.position.set(x, 0, zz); return g; }

BUEHNEN.zoo = {
  titel: 'Zoo mit Besucherweg, Giraffengehege, Wasserbecken, Löwenfelsen und Kletterbaum',
  plaetze: { 1: 'vorn links auf dem Besucherweg', 2: 'vorn rechts auf dem Besucherweg', 3: 'Mitte vorn auf dem Besucherweg', 4: 'am Wegweiser', 5: 'vor dem Kiosk',
    6: 'im Giraffengehege vorn', 7: 'im Wasserbecken (Tier steht im Wasser)', 8: 'oben auf dem Löwenfelsen', 9: 'im Kletterbaum auf der Plattform', 10: 'im Giraffengehege unter dem Futterkorb' },
  aktion: 'Ein Lichtkegel wandert über die Gehege (Zooführung bei Nacht)',
  bauen(o){ const { H, T, z } = neueBuehne('zoo', o, { pos: [0, 2.9, 12.2], ziel: [0, .6, -1.6] }); const szene = z.szene, j = jz(o), zeit = o.zeit || 'tag', schnee = !!j.schnee;
    z.hoehe = () => 0;
    szene.add(bodenFeld(H, 90, 60, (x, zz) => (Math.abs(x) < 12 && zz > -13 && zz < 13) ? 0 : Math.min(.8, Math.max(0, (Math.max(Math.abs(x) - 12, -13 - zz, zz - 13)) * .06)), () => H.zufall() < .5 ? j.gras : j.gras2));
    /* Besucherweg mit Randsteinen */
    szene.add(frzFleck(H, 30, 4.6, schnee ? '#e2e8ee' : '#bfae8a', 0, 5.4, .02));
    const rand = H.farbe(schnee ? '#f0f4f8' : '#a8a49a', .8); [3.05, 7.75].forEach(zz => szene.add(H.netz(new T.BoxGeometry(30, .08, .14), rand, 0, .04, zz)));
    if(!schnee) for(let i = 0; i < 26; i++){ const p = H.netz(new T.CircleGeometry(.08 + H.zufall() * .06, 6), H.farbe('#a8987a', .9), -8 + H.zufall() * 16, .025, 3.4 + H.zufall() * 4, false); p.rotation.x = -Math.PI / 2; szene.add(p); }
    /* Gehege-Böden: Sand bei den Giraffen, trockenes Gras bei den Löwen */
    szene.add(frzFleck(H, 7.5, 9, schnee ? '#eef2f6' : '#e2c88e', -3.6, -3.6, .018, true));
    szene.add(frzFleck(H, 7, 8, schnee ? '#e8eef4' : '#b8a85a', 4.4, -3.8, .016, true));
    /* Mauer mit Geländer zwischen Weg und Gehegen, Gatter zwischen den Gehegen */
    const mauer = frzMauer(H, 26, schnee); mauer.position.set(0, 0, 2.55); szene.add(mauer);
    [[-1.25, -2.6, 9.5], [2.15, -2.8, 9.8]].forEach(([x, zz, l]) => { const ga = frzGatter(H, l); ga.position.set(x, 0, zz); szene.add(ga); });
    /* Bäume und Hügel hinten, Felswand rechts hinten */
    const { rinde } = frzHintergrund(H, szene, o, -11, 16);
    const fw = H.farbe('#8a7a66', .9); [[5.6, -8.6, 2.2, 1.4], [8.2, -7.6, 1.8, 1.6], [3.4, -9.4, 1.6, 1.2]].forEach(([x, zz, r, sy]) => { const f = H.netz(new T.DodecahedronGeometry(r, 0), fw, x, r * sy * .55, zz); f.scale.y = sy; f.rotation.y = x; szene.add(f); });
    /* Giraffengehege links: Haus, Futterkorb, Baum */
    const haus = frzGiraffenhaus(H, zeit, schnee); haus.position.set(-5.6, 0, -8.6); haus.rotation.y = .35; szene.add(haus);
    const korb = frzFutterkorb(H); korb.position.set(-4.0, 0, -5.3); korb.rotation.y = .5; szene.add(korb);
    const bm = baumStoffeJZ(H, o); szene.add(bBaum(H, -7.2, -4.2, 0, 7.5, rinde, bm));
    /* Wasserbecken in der Mitte, Löwenfelsen rechts, Kletterbaum hinten */
    const becken = frzBecken(H, 1.7, 1.15, .2, schnee); becken.position.set(.5, 0, -1.9); szene.add(becken);
    const fels = frzFelsen(H, 1.0); fels.position.set(3.5, 0, -3.6); szene.add(fels);
    const kb = frzKletterbaum(H, rinde); kb.position.set(.6, 0, -6.4); szene.add(kb);
    if(!schnee){ [[2.6, -1.4], [5.0, -2.0], [4.4, -5.4], [2.8, -5.8], [5.6, -4.6]].forEach(([x, zz]) => szene.add(frzGras(H, x, zz, j === JZ.herbst ? '#c8a050' : '#b8b860')));
      [[-6.4, -6.6], [-1.8, -7.8], [6.8, 1.0], [-6.8, 1.2]].forEach(([x, zz], i) => szene.add(H.kopie('shrub_03', 1.6, x, 0, zz, i))); }
    /* Besucherweg: Wegweiser, Kiosk, Bank, Laternen, Mülleimer */
    const ww = frzWegweiser(H); ww.position.set(-2.95, 0, 3.8); ww.rotation.y = .25; szene.add(ww);
    const ki = frzKiosk(H, zeit); ki.position.set(3.5, 0, 4.1); ki.rotation.y = -.6; szene.add(ki);
    const bank = frzBank(H); bank.position.set(.7, 0, 3.35); szene.add(bank);
    const mu = frzMuelleimer(H); mu.position.set(1.85, 0, 3.4); szene.add(mu);
    [[-4.3, 3.25], [5.4, 3.1]].forEach(([x, zz]) => { const l = frzLaterne(H, zeit); l.position.set(x, 0, zz); szene.add(l);
      if(zeit === 'nacht'){ const pl = new T.PointLight('#ffd8a0', 1.0, 9); pl.position.set(x, 3.0, zz + .3); szene.add(pl); } });
    /* Scheinwerfer für die Zooführung bei Nacht (rechts am Weg) */
    const mast = new T.Group(), dk = H.farbe('#3a4048', .5, { metalness: .4 }); mast.position.set(-4.4, 0, 2.95); szene.add(mast);
    mast.add(H.netz(new T.CylinderGeometry(.06, .09, 3.6, 10), dk, 0, 1.8, 0));
    const kopfQ = new T.Vector3(-4.4, 3.65, 2.95), kopf = H.netz(new T.CylinderGeometry(.16, .24, .4, 14), dk, 0, 3.65, 0); kopf.rotation.x = -1.0; mast.add(kopf);
    /* Lasche: Lichtkegel wandert vom Giraffengehege über das Wasserbecken zum Löwenfelsen und Kletterbaum */
    const spot = new T.SpotLight('#fff2c0', 0, 32, .26, .45, 1); spot.position.copy(kopfQ); szene.add(spot); szene.add(spot.target);
    const kegelM = new T.MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false }); kegelM.userData.outlineParameters = { visible: false };
    const kg = new T.ConeGeometry(1, 1, 24, 1, true); kg.translate(0, -.5, 0); kg.rotateX(-Math.PI / 2);
    const kegel = new T.Mesh(kg, kegelM); kegel.position.copy(kopfQ); kegel.visible = false; kegel.raycast = () => {}; szene.add(kegel);
    const fleckM = new T.MeshBasicMaterial({ color: '#fff4c8', transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }); fleckM.userData.outlineParameters = { visible: false };
    const fleck = new T.Mesh(new T.CircleGeometry(1, 28), fleckM); fleck.rotation.x = -Math.PI / 2; fleck.visible = false; fleck.raycast = () => {}; szene.add(fleck);
    const weg = [[-2.6, 0, -1.4], [-3.2, 0, -4.4], [.5, .22, -1.9], [3.3, 1.02, -3.5], [.2, 2.2, -6.0]];
    const nachts = zeit === 'nacht' ? 1 : zeit === 'abend' ? .6 : .3;
    z.aktion = v => { const an = Math.min(1, v / .08); kegel.visible = fleck.visible = v > .001;
      const s = Math.min(.9999, v) * (weg.length - 1), i = Math.floor(s), f = s - i, a = weg[i], b = weg[i + 1], p = new T.Vector3(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
      spot.target.position.copy(p); spot.intensity = 3.2 * an * (zeit === 'tag' ? .6 : 1);
      const d = kopfQ.distanceTo(p), r = d * Math.tan(.24); kegel.lookAt(p); kegel.scale.set(r, r, d); kegelM.opacity = .24 * an * nachts;
      fleck.position.set(p.x, p.y + .04, p.z); fleck.scale.set(r * 1.05, r * 1.05, 1); fleckM.opacity = .35 * an * nachts; };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.2, 5.9, .25); P(2, 1.0, 6.0, -.25); P(3, 0, 7.0, 0); P(4, -2.2, 4.7, .35); P(5, 2.2, 5.1, -.45);
    P(6, -1.9, -.8, .4); P(7, .6, -1.8, .2); P(8, 3.25, -3.45, -.4, 1.0); P(9, .0, -6.05, .2, 2.2); P(10, -3.5, -4.4, .5);
    return z; }
};

/* ---------- Spielplatz-Bauten ---------- */
/* Spielturm mit Plattform (Höhe 1,4 m), Dach, Leiter links, Kletterwand hinten und Rutsche nach vorn */
function frzSpielturm(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#c88a4a', .8), dach = H.farbe('#d8402a', .7), gelb = H.farbe('#f4c020', .6), b = 1.6, ph = 1.4, hoehe = 3.4;
  const pG = new T.BoxGeometry(.12, hoehe, .12); [-1, 1].forEach(s => [-1, 1].forEach(t => g.add(H.netz(pG, holz, s * b / 2, hoehe / 2, t * b / 2))));
  g.add(H.netz(new T.BoxGeometry(b + .1, .08, b + .1), holz, 0, ph, 0));
  const d = H.netz(new T.CylinderGeometry(.01, 1.45, .9, 4, 1), dach, 0, hoehe + .4, 0); d.rotation.y = Math.PI / 4; g.add(d);
  const fahne = H.netz(new T.BoxGeometry(.03, .3, .45), H.farbe('#2a8ad8', .6), 0, hoehe + 1.05, .22); g.add(fahne); g.add(H.netz(new T.CylinderGeometry(.02, .02, .5, 6), holz, 0, hoehe + .95, 0));
  const lG = new T.BoxGeometry(.05, .62, .05);
  for(let i = 0; i < 5; i++){ g.add(H.netz(lG, holz, -b / 2 + .16 + i * .32, ph + .35, -b / 2)); g.add(H.netz(lG, holz, b / 2, ph + .35, -b / 2 + .16 + i * .32)); }
  [[0, -b / 2, b, 0], [b / 2, 0, b, Math.PI / 2]].forEach(([x, zz, l, r]) => { const h = H.netz(new T.BoxGeometry(l, .07, .07), holz, x, ph + .68, zz); h.rotation.y = r; g.add(h); });
  /* vorn: Geländer links und rechts der Rutsche, links die Leiter-Öffnung */
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.5, .6, .05), gelb, s * .55, ph + .35, b / 2)); g.add(H.netz(new T.BoxGeometry(.05, .6, .5), gelb, -b / 2, ph + .35, s * .5)); });
  const leiter = new T.Group(); leiter.position.set(-b / 2 - .55, 0, 0); g.add(leiter);
  [-1, 1].forEach(s => { const h = H.netz(new T.BoxGeometry(.08, 1.75, .08), holz, 0, .8, s * .3); h.rotation.z = -.35; leiter.add(h); });
  for(let i = 1; i < 6; i++){ const st = H.netz(new T.BoxGeometry(.1, .05, .62), holz, .35 - i * .12 + .26, i * .26, 0); leiter.add(st); }
  const wand = H.netz(new T.BoxGeometry(b, 1.3, .06), H.farbe('#3a9a4a', .6), 0, .7, -b / 2 - .04); g.add(wand);
  [['#e8402a', -.4, .4], ['#f4c020', .3, .7], ['#2a8ad8', -.1, 1.0], ['#e86ab0', .5, .3], ['#f08a2a', -.55, 1.15]].forEach(([f, x, y]) => g.add(H.netz(new T.SphereGeometry(.07, 8, 6), H.farbe(f, .5), x, y, -b / 2 - .1)));
  const ru = frzRutscheBau(H, ph, 2.4); ru.position.set(0, 0, b / 2); g.add(ru);
  return g; }
/* Holzzaun mit Latten entlang x */
function frzLattenzaun(H, breite, schnee){ const T = H.T, g = new T.Group(), holz = H.farbe('#e8d4b0', .8), lG = new T.BoxGeometry(.12, 1.0, .03), n = Math.round(breite / .3);
  for(let i = 0; i <= n; i++) g.add(H.netz(lG, holz, -breite / 2 + i * breite / n, .5, 0));
  [.25, .75].forEach(y => g.add(H.netz(new T.BoxGeometry(breite, .08, .04), H.farbe('#c8b088', .8), 0, y, -.04)));
  if(schnee) g.add(H.netz(new T.BoxGeometry(breite, .05, .1), H.farbe('#f7fafd', .9), 0, 1.02, 0, false));
  return g; }
/* Schwengelpumpe mit Steinbecken */
function frzPumpe(H, eis){ const T = H.T, g = new T.Group(), m = H.farbe('#3a6a8a', .4, { metalness: .5 }), stein = H.farbe('#a8a49a', .9);
  g.add(H.netz(new T.CylinderGeometry(.42, .48, .3, 14), stein, 0, .15, .35));
  const w = H.netz(new T.CircleGeometry(.36, 16), H.farbe(eis ? '#dbeaf4' : '#4a96d8', .15), 0, .305, .35, false); w.rotation.x = -Math.PI / 2; g.add(w);
  g.add(H.netz(new T.CylinderGeometry(.09, .11, 1.1, 10), m, 0, .55, 0));
  g.add(H.netz(new T.SphereGeometry(.12, 10, 8), m, 0, 1.12, 0));
  const aus = H.netz(new T.CylinderGeometry(.035, .035, .3, 8), m, 0, .9, .15); aus.rotation.x = 1.3; g.add(aus);
  const hebel = H.netz(new T.CylinderGeometry(.025, .025, .7, 8), m, 0, 1.25, -.28); hebel.rotation.x = -1.1; g.add(hebel);
  if(!eis) g.add(H.netz(new T.CylinderGeometry(.018, .018, .55, 6), H.farbe('#8ac8f0', .1, { transparent: true, opacity: .7 }), 0, .6, .3, false));
  return g; }

BUEHNEN.spielplatz = {
  titel: 'Spielplatz mit Rutsche, Spielturm, Schaukeln, Sandkasten und Wippe',
  plaetze: { 1: 'vorn links auf der Wiese', 2: 'vorn rechts auf der Wiese', 3: 'Mitte vorn', 4: 'im Sandkasten', 5: 'vor der Wippe',
    6: 'vor den Schaukeln', 7: 'auf der linken Schaukel (Figuren sitzen)', 8: 'oben auf dem Spielturm', 9: 'unten an der Rutsche', 10: 'an der Wasserpumpe' },
  aktion: 'Die Schaukeln schwingen',
  bauen(o){ const { H, T, z } = neueBuehne('spielplatz', o, { pos: [0, 2.1, 11.6], ziel: [0, .8, -1] }); const szene = z.szene, j = jz(o), zeit = o.zeit || 'tag', schnee = !!j.schnee;
    z.hoehe = () => 0;
    szene.add(bodenFeld(H, 90, 60, (x, zz) => (Math.abs(x) < 12 && zz > -12 && zz < 13) ? 0 : Math.min(.8, Math.max(0, (Math.max(Math.abs(x) - 12, -12 - zz, zz - 13)) * .06)), () => H.zufall() < .5 ? j.gras : j.gras2));
    /* Fallschutz-Sand unter Spielturm und Schaukeln, Weg aus Kies */
    szene.add(frzFleck(H, 6, 7, schnee ? '#eef2f6' : '#e6d29c', -2.2, -2.4, .016, true));
    szene.add(frzFleck(H, 4.4, 3.4, schnee ? '#eef2f6' : '#e6d29c', 2.2, -3.0, .017, true));
    szene.add(frzFleck(H, 2.2, 14, schnee ? '#e4eaf0' : '#d6c8a8', 5.8, 1.5, .018));
    /* Zaun hinten, Bäume dahinter */
    const zaun = frzLattenzaun(H, 26, schnee); zaun.position.set(0, 0, -7.2); szene.add(zaun);
    const { rinde, bm } = frzHintergrund(H, szene, o, -9.5, 16);
    szene.add(bBaum(H, -5.6, -5.6, 0, 7, rinde, bm)); szene.add(bBaum(H, 5.8, -6.2, 0, 7.5, rinde, bm));
    if(!schnee) [[-4.4, -6.6], [3.6, -6.7], [-7.0, -1.0], [7.2, -2.4]].forEach(([x, zz], i) => szene.add(H.kopie('shrub_04', 1.5, x, 0, zz, i)));
    /* Spielgeräte */
    const turm = frzSpielturm(H); turm.position.set(-2.1, 0, -3.7); szene.add(turm);
    const sch = frzSchaukelBau(H, [-.65, .65], 2.1); sch.position.set(2.25, 0, -3.1); szene.add(sch);
    const sand = frzSandkasten(H, 2.2); sand.position.set(-2.7, 0, 2.5); szene.add(sand);
    const wippe = frzWippe(H); wippe.position.set(2.3, 0, .6); szene.add(wippe);
    const pumpe = frzPumpe(H, schnee); pumpe.position.set(-3.95, 0, -.2); pumpe.rotation.y = .6; szene.add(pumpe);
    const bank = frzBank(H); bank.position.set(.3, 0, -6.1); szene.add(bank);
    const mu = frzMuelleimer(H); mu.position.set(1.5, 0, -6.1); szene.add(mu);
    const lat = frzLaterne(H, zeit); lat.position.set(4.6, 0, -5.4); szene.add(lat);
    if(zeit === 'nacht'){ const pl = new T.PointLight('#ffd8a0', 1.1, 12); pl.position.set(4.6, 3.0, -5.0); szene.add(pl); }
    /* Lasche: Schaukeln schwingen; wer auf der linken Schaukel sitzt (Platz 7), schwingt mit */
    const sitze = sch.userData.sitze, L = sch.userData.laenge, by = sch.userData.hoehe, px = 2.25 - .65, pz = -3.1;
    z.aktion = v => { const a = .7 * Math.sin(v * Math.PI * 2.5); sitze[0].rotation.x = a; sitze[1].rotation.x = -.8 * a;
      Object.values(z.teile || {}).forEach(e => { if(e.t.platz !== 7 && e.t.versteckt !== 7) return; if(e.o.userData.frzY0 === undefined){ e.o.userData.frzY0 = e.o.position.y; e.o.userData.frzZ0 = e.o.position.z; }
        const r2 = by - e.o.userData.frzY0; e.o.position.y = by - r2 * Math.cos(a); e.o.position.z = e.o.userData.frzZ0 - r2 * Math.sin(a); e.o.rotation.x = a; }); };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.0, 6.2, .25); P(2, 1.3, 5.8, -.25); P(3, 0, 7.0, 0); P(4, -2.8, 2.6, .3, .16); P(5, 2.2, 1.9, -.3);
    P(6, 2.6, -1.3, -.3); P(7, px, -3.1, 0, by - L + .03); P(8, -2.1, -3.7, .2, 1.44); P(9, -2.1, .85, .1); P(10, -3.2, .7, .5);
    return z; }
};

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
    P(6, -3.3, .3, .7); P(7, 3.4, .5, -.4); P(8, 3.6, -2.4, -.5); P(9, 4.0, -.4, -.8); P(10, -.7, .6, .2);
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

/* ===================== BÜHNEN: DREI KLEINE LÄDEN =====================
   Bäckerei (warm, Theke mit Glasvitrine, Brotregal, Backofen, Café-Tischchen),
   Blumenladen (mintgrün, Blumeneimer, Bindetisch, Pflanzenregal),
   Friseur (türkis, Schachbrett-Boden, zwei Friseurstühle vor Spiegeln, Waschbecken, Wartebank).
   Alle Hilfsfunktionen beginnen mit lad. Geometrien und Stoffe werden je Bühne zwischengespeichert. */
function ladG(H, k, f){ const c = H.ladGeo || (H.ladGeo = {}); return c[k] || (c[k] = f()); }
function ladM(H, c, r, extra){ const m = H.ladMat || (H.ladMat = {}), k = c + '|' + r + '|' + (extra ? JSON.stringify(extra) : ''); return m[k] || (m[k] = H.farbe(c, r === undefined ? .7 : r, extra)); }
function ladBox(H, w, h, d, m, x, y, z){ const n = H.netz(ladG(H, 'box', () => new H.T.BoxGeometry(1, 1, 1)), m, x, y, z); n.scale.set(w, h, d); return n; }
function ladKug(H, r, m, x, y, z, sx, sy, sz){ const n = H.netz(ladG(H, 'kug', () => new H.T.SphereGeometry(1, 16, 12)), m, x, y, z); n.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); return n; }
function ladZyl(H, ro, ru, h, m, x, y, z, seg){ return H.netz(ladG(H, 'z' + ro + ',' + ru + ',' + h + ',' + (seg || 16), () => new H.T.CylinderGeometry(ro, ru, h, seg || 16)), m, x, y, z); }
function ladRing(H, r, d, bogen, m, x, y, z){ return H.netz(ladG(H, 't' + r + ',' + d + ',' + bogen, () => new H.T.TorusGeometry(r, d, 8, 20, bogen || Math.PI * 2)), m, x, y, z); }
function ladOhne(m){ m.userData.ohneUmriss = true; m.userData.outlineParameters = { visible: false }; return m; }
function ladGlas(H){ return H.ladGlasM || (H.ladGlasM = ladOhne(H.farbe('#d8f0fa', .05, { transparent: true, opacity: .22, depthWrite: false }))); }
/* Stern- oder Blütenform als flache Scheibe (Sonnenblume, Margerite) */
function ladStern(H, r1, r2, n){ return ladG(H, 's' + r1 + ',' + r2 + ',' + n, () => { const T = H.T, sh = new T.Shape();
  for(let i = 0; i <= n * 2; i++){ const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? r2 : r1; if(i === 0) sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); else sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  return new T.ShapeGeometry(sh); }); }
/* Viele Quadrate als EIN Netz (Boden-Muster) */
function ladFelder(H, liste, y, mat){ const T = H.T, p = [];
  liste.forEach(([a, b, c, d]) => p.push(a, y, b, a, y, d, c, y, d, a, y, b, c, y, d, c, y, b));
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.computeVertexNormals();
  const m = H.netz(geo, mat, 0, 0, 0, false); m.castShadow = false; return ladOhne(m); }
/* Blick nach draußen (Straße mit Häusern), für Schaufenster und Ladentür */
function ladStrasseM(H, zeit){ const T = H.T, nacht = zeit === 'nacht', abend = zeit === 'abend';
  const tex = H.leinwand(512, 512, (g, b, h) => { const v = g.createLinearGradient(0, 0, 0, h * .55);
    v.addColorStop(0, nacht ? '#141c44' : abend ? '#5a64a8' : '#5f9ae0'); v.addColorStop(1, nacht ? '#2a3466' : abend ? '#f4a878' : '#d4ecfa'); g.fillStyle = v; g.fillRect(0, 0, b, h);
    [['#e8a87a', 0, .24, .3], ['#9ac8a0', .26, .3, .2], ['#e8d07a', .58, .24, .34], ['#c8a0d8', .84, .2, .24]].forEach(([c, x, w, y]) => { g.fillStyle = c; g.fillRect(x * b, y * h, w * b, h * .64 - y * h);
      g.fillStyle = nacht || abend ? '#ffd870' : '#ffffff'; for(let i = 0; i < 2; i++) for(let k = 0; k < 3; k++){ if(y * h + 20 + k * 60 < h * .58) g.fillRect(x * b + 14 + i * w * b / 2, y * h + 20 + k * 60, w * b / 2 - 28, 34); } });
    g.fillStyle = '#5a9a4a'; g.beginPath(); g.arc(b * .5, h * .5, 46, 0, Math.PI * 2); g.fill(); g.fillStyle = '#7a5030'; g.fillRect(b * .5 - 7, h * .55, 14, h * .1);
    g.fillStyle = '#6a7078'; g.fillRect(0, h * .64, b, h * .14); g.fillStyle = '#f4f4f4'; for(let i = 0; i < 6; i++) g.fillRect(i * 96 + 10, h * .7, 50, 6);
    g.fillStyle = '#c8ccd0'; g.fillRect(0, h * .78, b, h * .22); g.strokeStyle = '#a8acb0'; g.lineWidth = 3; for(let i = 0; i < 9; i++){ g.beginPath(); g.moveTo(i * 64, h * .78); g.lineTo(i * 64 - 30, h); g.stroke(); } });
  const m = new T.MeshBasicMaterial({ map: tex, toneMapped: false }); m.name = 'himmel'; return m; }
/* Schaufenster in der Rückwand: Rahmen, Kreuz, Glas, Straße dahinter */
function ladSchaufenster(H, s, x, y, b, h, wz, rahmenFarbe, strM){ const T = H.T, g = new T.Group(); g.position.set(x, y, wz); s.add(g); const rm = ladM(H, rahmenFarbe, .6);
  g.add(H.netz(ladG(H, 'pl' + b + ',' + h, () => new T.PlaneGeometry(b, h)), strM, 0, 0, .004, false));
  g.add(ladBox(H, b + .16, .1, .1, rm, 0, h / 2 + .03, .05)); g.add(ladBox(H, b + .16, .1, .1, rm, 0, -h / 2 - .03, .05));
  [-1, 1].forEach(k => g.add(ladBox(H, .1, h + .16, .1, rm, k * (b / 2 + .03), 0, .05))); g.add(ladBox(H, .06, h, .06, rm, 0, 0, .05)); g.add(ladBox(H, b, .05, .06, rm, 0, h * .22, .05));
  g.add(ladBox(H, b - .02, h - .02, .01, ladGlas(H), 0, 0, .06)); return g; }
/* Ladentür in der Rückwand mit Glasfenster, Griff und (wahlweise) Glöckchen; gibt den Flügel zurück (Drehpunkt an der Angel) */
function ladTuer(H, s, x, wz, farbe, scharnier, strM, glocke){ const T = H.T, tw = .95, th = 2.15, sg = scharnier === 'rechts' ? 1 : -1, r = new T.Group(); r.position.set(x, 0, wz); s.add(r);
  r.add(H.netz(ladG(H, 'pl' + tw + ',' + th, () => new T.PlaneGeometry(tw, th)), strM, 0, th / 2, .004, false));
  r.add(ladBox(H, tw, .01, .3, ladM(H, '#8a8a8a', .8), 0, .005, .02));
  const zm = ladM(H, '#ffffff', .6); [-1, 1].forEach(k => r.add(ladBox(H, .08, th + .08, .1, zm, k * (tw / 2 + .04), (th + .08) / 2, .05))); r.add(ladBox(H, tw + .16, .08, .1, zm, 0, th + .04, .05));
  const f = new T.Group(); f.position.set(sg * tw / 2, 0, .05); r.add(f); const fm = ladM(H, farbe, .55), cx = -sg * tw / 2, met = ladM(H, '#d8b84a', .3, { metalness: .6 });
  f.add(ladBox(H, tw - .02, .95, .05, fm, cx, .5, 0)); [-1, 1].forEach(k => f.add(ladBox(H, .1, th - .97, .05, fm, cx + k * (tw / 2 - .06), (th + .97) / 2, 0)));
  f.add(ladBox(H, tw - .02, .1, .05, fm, cx, th - .05, 0)); f.add(ladBox(H, tw - .02, .08, .05, fm, cx, 1.0, 0)); f.add(ladBox(H, tw - .2, th - 1.16, .01, ladGlas(H), cx, (th + 1.04) / 2 - .02, 0));
  f.add(ladBox(H, .5, .06, .02, ladM(H, '#ffffff', .6), cx, .72, .03)); [.04, -.04].forEach(dz => f.add(ladBox(H, .05, .2, .04, met, -sg * (tw - .12), 1.0, dz * 1.4)));
  if(glocke){ const gl = new T.Group(); gl.position.set(-sg * tw * .7, th, .06); f.add(gl); gl.add(ladBox(H, .025, .025, .14, met, 0, .0, .07)); gl.add(ladZyl(H, .02, .055, .08, met, 0, -.05, .13)); gl.add(ladKug(H, .018, met, 0, -.1, .13)); }
  return f; }
function ladKasse(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe, .5), grau = ladM(H, '#3a3a40', .4);
  g.add(ladBox(H, .42, .12, .36, m, 0, .06, 0)); g.add(ladBox(H, .38, .03, .02, grau, 0, .06, .18)); g.add(ladBox(H, .3, .04, .2, ladM(H, '#e8e8e8', .5), 0, .14, .04));
  g.add(ladBox(H, .05, .14, .04, grau, 0, .19, -.12)); const sc = ladBox(H, .26, .16, .03, grau, 0, .32, -.12); sc.rotation.x = -.3; g.add(sc);
  const anz = ladBox(H, .22, .12, .01, ladM(H, '#7ae0a0', .3, { emissive: '#3ac870', emissiveIntensity: .5 }), 0, .32, -.1); anz.rotation.x = -.3; g.add(anz); return g; }

/* ---------- Bäckerei-Dinge ---------- */
function ladBrotLang(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe, .8), hell = ladM(H, '#f6dca6', .8);
  g.add(ladKug(H, .05, m, 0, .045, 0, 4.6, .9, 1)); [-.12, 0, .12].forEach(x => { const k = ladKug(H, .02, hell, x, .088, 0, 2.2, .3, .6); k.rotation.y = .5; g.add(k); }); return g; }
function ladBrotRund(H, farbe, r){ const T = H.T, g = new T.Group(), m = ladM(H, farbe, .85), hell = ladM(H, '#f6dca6', .8); r = r || .13;
  g.add(ladKug(H, r, m, 0, r * .55, 0, 1, .62, 1)); [.6, -.6].forEach(w => { const k = ladBox(H, r * 1.1, .012, .02, hell, 0, r * 1.15, 0); k.rotation.y = w; g.add(k); }); return g; }
function ladKastenbrot(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe, .85);
  g.add(ladBox(H, .26, .1, .13, m, 0, .05, 0)); g.add(ladKug(H, .065, m, 0, .1, 0, 2, .6, 1)); [-.06, .06].forEach(x => g.add(ladKug(H, .012, ladM(H, '#e8d8a8', .9), x, .14, 0))); return g; }
function ladBroetchen(H, farbe){ const T = H.T, g = new T.Group(); g.add(ladKug(H, .045, ladM(H, farbe || '#d89a4a', .8), 0, .028, 0, 1.2, .7, 1)); g.add(ladBox(H, .06, .008, .012, ladM(H, '#f6dca6', .8), 0, .058, 0)); return g; }
function ladBrezel(H, salz){ const T = H.T, g = new T.Group(), m = ladM(H, '#a85a22', .6);
  const u = ladRing(H, .1, .028, Math.PI, m, 0, .13, 0); u.rotation.z = Math.PI; g.add(u);
  [-1, 1].forEach(k => { const l = ladRing(H, .055, .024, Math.PI * 1.45, m, k * .05, .16, 0); l.rotation.z = k > 0 ? -.55 : Math.PI - Math.PI * 1.45 + .55; g.add(l);
    const arm = ladZyl(H, .02, .02, .15, m, k * .025, .085, .012, 8); arm.rotation.z = k * .75; g.add(arm); });
  if(salz !== false){ const w = ladM(H, '#ffffff', .6); [[-.11, .19], [-.07, .225], [-.03, .21], [.11, .19], [.07, .225], [.03, .21], [-.07, .01], [.07, .01]].forEach(([x, y]) => g.add(ladBox(H, .014, .014, .014, w, x, y, .026))); }
  return g; }
function ladKorb(H, r, farbe, inhalt){ const T = H.T, g = new T.Group(), m = ladM(H, farbe || '#c8924a', .9, { side: T.DoubleSide });
  g.add(H.netz(ladG(H, 'korb' + r, () => new T.CylinderGeometry(r, r * .8, r * .55, 18, 1, true)), m, 0, r * .275, 0)); g.add(ladZyl(H, r * .8, r * .8, .01, m, 0, .005, 0, 18));
  const rand = ladRing(H, r, .014, 0, ladM(H, '#a8723a', .9), 0, r * .55, 0); rand.rotation.x = Math.PI / 2; g.add(rand);
  if(inhalt !== false){ const n = Math.round(r * 40); for(let i = 0; i < n; i++){ const a = i * 2.4, rr = r * .62 * Math.sqrt((i + .5) / n), b = ladBroetchen(H, i % 3 ? '#d89a4a' : '#b8742e'); b.position.set(Math.cos(a) * rr, r * .4 + (1 - rr / r) * .04, Math.sin(a) * rr); b.rotation.y = a; g.add(b); } }
  return g; }
function ladTorte(H, teig, creme, oben){ const T = H.T, g = new T.Group(), tm = ladM(H, teig || '#f2d08a', .8), cm = ladM(H, creme || '#f6c8d8', .7), om = ladM(H, oben || '#ffffff', .6), rot = ladM(H, '#e0283a', .4);
  g.add(ladZyl(H, .17, .17, .012, ladM(H, '#ffffff', .4), 0, .006, 0, 24));
  g.add(ladZyl(H, .14, .14, .05, tm, 0, .037, 0, 24)); g.add(ladZyl(H, .142, .142, .02, cm, 0, .072, 0, 24)); g.add(ladZyl(H, .14, .14, .05, tm, 0, .107, 0, 24)); g.add(ladZyl(H, .145, .145, .025, om, 0, .144, 0, 24));
  for(let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2; g.add(ladKug(H, .022, rot, Math.cos(a) * .108, .17, Math.sin(a) * .108, 1, 1.25, 1)); g.add(ladKug(H, .019, om, Math.cos(a + .39) * .112, .163, Math.sin(a + .39) * .112)); }
  [[0, 0], [.04, .03], [-.035, .03]].forEach(([x, zz]) => g.add(ladKug(H, .024, rot, x, .175, zz, 1, 1.25, 1))); g.add(ladKug(H, .012, ladM(H, '#3a9a3a', .6), 0, .2, 0, 1.4, .4, .8));
  return g; }
function ladBlechkuchen(H, belag){ const T = H.T, g = new T.Group(); g.add(ladBox(H, .4, .01, .26, ladM(H, '#ffffff', .4), 0, .005, 0)); g.add(ladBox(H, .36, .05, .22, ladM(H, '#e8c07a', .8), 0, .035, 0));
  const bm = ladM(H, belag || '#7a3a8a', .6); for(let i = 0; i < 6; i++) for(let k = 0; k < 4; k++) g.add(ladKug(H, .022, bm, -.15 + i * .06, .062, -.08 + k * .053, 1, .5, 1.2)); return g; }
function ladTeilchen(H, art){ const T = H.T, g = new T.Group(), gold = ladM(H, '#d8963e', .7);
  if(art === 'schnecke'){ const r = ladRing(H, .032, .018, 0, gold, 0, .02, 0); r.rotation.x = Math.PI / 2; g.add(r); g.add(ladKug(H, .02, ladM(H, '#c07a32', .7), 0, .025, 0, 1, .6, 1)); g.add(ladKug(H, .04, ladM(H, '#ffffff', .5), 0, .03, 0, 1, .12, 1)); }
  else if(art === 'plunder'){ g.add(ladKug(H, .05, gold, 0, .015, 0, 1, .35, 1)); g.add(ladKug(H, .022, ladM(H, '#d8283a', .4), 0, .03, 0, 1, .5, 1)); }
  else if(art === 'muffin'){ g.add(ladZyl(H, .036, .028, .04, ladM(H, '#3a8ad0', .7), 0, .02, 0, 12)); g.add(ladKug(H, .04, ladM(H, '#6a3a1e', .7), 0, .045, 0, 1, .7, 1)); g.add(ladKug(H, .012, ladM(H, '#f4a0c0', .5), 0, .075, 0)); }
  else if(art === 'berliner'){ g.add(ladKug(H, .045, gold, 0, .03, 0, 1, .7, 1)); g.add(ladKug(H, .038, ladM(H, '#fff8f0', .9), 0, .05, 0, 1, .3, 1)); }
  else { const c = ladRing(H, .04, .02, Math.PI * 1.15, gold, 0, .02, 0); c.rotation.x = Math.PI / 2; g.add(c); }
  return g; }
function ladEtagere(H){ const T = H.T, g = new T.Group(), w = ladM(H, '#ffffff', .4), gold = ladM(H, '#d8b84a', .3, { metalness: .5 });
  g.add(ladZyl(H, .01, .01, .55, gold, 0, .275, 0, 8)); [[.2, .02], [.15, .22], [.1, .42]].forEach(([r, y], i) => { g.add(ladZyl(H, r, r * .9, .015, w, 0, y, 0, 20));
    const n = Math.round(r * 30); for(let k = 0; k < n; k++){ const a = k / n * Math.PI * 2, t = ladTeilchen(H, ['muffin', 'berliner', 'schnecke'][i]); t.position.set(Math.cos(a) * r * .65, y + .01, Math.sin(a) * r * .65); g.add(t); } });
  g.add(ladRing(H, .025, .006, 0, gold, 0, .58, 0)); return g; }
function ladBistroStuhl(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe, .5), met = ladM(H, '#3a3a40', .4, { metalness: .5 });
  g.add(ladZyl(H, .19, .19, .04, m, 0, .46, 0, 20)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const l = ladZyl(H, .012, .012, .46, met, a * .12, .23, b * .12, 6); l.rotation.set(b * .1, 0, -a * .1); g.add(l); });
  const bo = ladRing(H, .17, .015, Math.PI, met, 0, .62, -.16); g.add(bo); [-1, 1].forEach(k => g.add(ladZyl(H, .012, .012, .18, met, k * .17, .53, -.16, 6))); return g; }
function ladCafeTisch(H){ const T = H.T, g = new T.Group(), met = ladM(H, '#3a3a40', .4, { metalness: .5 });
  g.add(ladZyl(H, .36, .36, .03, ladM(H, '#fff6ea', .4), 0, .73, 0, 24)); g.add(ladZyl(H, .025, .025, .72, met, 0, .36, 0, 8)); g.add(ladZyl(H, .22, .24, .03, met, 0, .015, 0, 16));
  const tasse = new T.Group(); tasse.position.set(-.12, .745, .06); g.add(tasse); tasse.add(ladZyl(H, .07, .07, .01, ladM(H, '#ffffff', .4), 0, .005, 0, 16)); tasse.add(ladZyl(H, .04, .033, .07, ladM(H, '#e05a4a', .4), 0, .045, 0, 14));
  tasse.add(ladZyl(H, .036, .036, .005, ladM(H, '#6a3a1e', .5), 0, .078, 0, 14)); const henkel = ladRing(H, .022, .006, 0, ladM(H, '#e05a4a', .4), .05, .045, 0); g.add(henkel); henkel.position.add(tasse.position);
  const tel = new T.Group(); tel.position.set(.13, .745, -.04); g.add(tel); tel.add(ladZyl(H, .09, .09, .01, ladM(H, '#ffffff', .4), 0, .005, 0, 16));
  const st = H.netz(ladG(H, 'tortenstueck', () => new T.CylinderGeometry(.14, .14, .08, 8, 1, false, 0, .7)), ladM(H, '#f2d08a', .8), -.05, .05, -.04); tel.add(st);
  const deck = H.netz(ladG(H, 'tortendeck', () => new T.CylinderGeometry(.142, .142, .02, 8, 1, false, 0, .7)), ladM(H, '#f6c8d8', .7), -.05, .095, -.04); tel.add(deck); tel.add(ladKug(H, .018, ladM(H, '#e0283a', .4), .0, .115, .02));
  return g; }
function ladMehlsack(H){ const T = H.T, g = new T.Group(), m = ladM(H, '#e8dcbc', .95); g.add(ladBox(H, .34, .3, .2, m, 0, .15, 0)); g.add(ladKug(H, .17, m, 0, .3, 0, 1, .35, .6));
  g.add(ladZyl(H, .05, .03, .08, m, 0, .38, 0, 8)); g.add(ladRing(H, .035, .01, 0, ladM(H, '#a8723a', .8), 0, .36, 0).rotateX(Math.PI / 2)); g.add(ladKug(H, .04, m, 0, .44, 0, 1.4, .8, 1));
  [-1, 0, 1].forEach(k => { const a = ladKug(H, .02, ladM(H, '#c8a04a', .8), k * .035, .16 + Math.abs(k) * -.02, .102, .5, 2.2, .3); a.rotation.z = k * .5; g.add(a); }); return g; }
function ladOfen(H, s, x, wz){ const T = H.T, g = new T.Group(); g.position.set(x, 0, wz); s.add(g);
  const zt = H.leinwand(256, 256, (c, b, h) => { c.fillStyle = '#b8583a'; c.fillRect(0, 0, b, h); c.fillStyle = '#e8d0b0';
    for(let i = 0; i <= 8; i++){ c.fillRect(0, i * 32 - 2, b, 4); for(let k = 0; k < 4; k++) c.fillRect(k * 64 + (i % 2) * 32 - 2, i * 32, 4, 32); } });
  zt.wrapS = zt.wrapT = T.RepeatWrapping; zt.repeat.set(2, 2.6); const zm = H.farbe('#ffffff', .9, { map: zt }); zm.userData.bildBehalten = true;
  g.add(ladBox(H, 1.8, 2.55, .32, zm, 0, 1.275, .16)); g.add(ladBox(H, 1.95, .1, .4, ladM(H, '#8a5428', .8), 0, 2.6, .18));
  const stahl = ladM(H, '#c8ccd2', .25, { metalness: .6 }), dunkel = ladM(H, '#2a2420', .6);
  g.add(ladBox(H, 1.4, .53, .06, stahl, 0, .875, .35)); g.add(ladBox(H, 1.4, .53, .06, stahl, 0, 1.835, .35)); [-1, 1].forEach(k => g.add(ladBox(H, .1, .44, .06, stahl, k * .65, 1.35, .35)));
  const glut = H.farbe('#3a2a20', .5, { emissive: '#ff8a30', emissiveIntensity: .9 }); glut.name = 'fenster';
  [.875, 1.835].forEach(y => { g.add(ladBox(H, .9, .22, .01, glut, 0, y, .385)); g.add(ladZyl(H, .015, .015, 1.0, stahl, 0, y + .17, .41, 8).rotateZ(Math.PI / 2)); });
  /* Innenraum der mittleren Backkammer (hinter der Klappe) */
  g.add(ladBox(H, 1.2, .44, .02, H.farbe('#5a2a14', .5, { emissive: '#ff7a20', emissiveIntensity: .7 }), 0, 1.35, .1)); g.add(ladBox(H, 1.2, .02, .26, dunkel, 0, 1.135, .22)); g.add(ladBox(H, 1.2, .02, .26, dunkel, 0, 1.565, .22));
  [-1, 1].forEach(k => g.add(ladBox(H, .02, .44, .26, dunkel, k * .6, 1.35, .22)));
  const blech = new T.Group(); blech.position.set(0, 1.15, .23); g.add(blech); blech.add(ladBox(H, 1.0, .015, .26, ladM(H, '#5a5a60', .4, { metalness: .5 }), 0, 0, 0));
  for(let i = 0; i < 5; i++) for(let k = 0; k < 2; k++){ const b = ladBroetchen(H, '#e0a040'); b.position.set(-.4 + i * .2, .008, -.06 + k * .12); b.scale.setScalar(1.3); blech.add(b); }
  const klappe = new T.Group(); klappe.position.set(0, 1.13, .38); g.add(klappe); klappe.add(ladBox(H, 1.2, .44, .04, stahl, 0, .22, 0)); klappe.add(ladBox(H, .9, .22, .01, glut, 0, .21, .025));
  klappe.add(ladZyl(H, .015, .015, 1.0, stahl, 0, .39, .06, 8).rotateZ(Math.PI / 2)); [-1, 1].forEach(k => klappe.add(ladBox(H, .03, .03, .05, stahl, k * .45, .39, .035)));
  [-.45, -.35, .35, .45].forEach(xx => g.add(ladZyl(H, .03, .03, .03, dunkel, xx, 2.16, .38, 12).rotateX(Math.PI / 2))); g.add(ladBox(H, .2, .07, .01, ladM(H, '#ff9a5a', .3, { emissive: '#ff6a2a', emissiveIntensity: .6 }), 0, 2.16, .385));
  const dampfM = ladOhne(H.farbe('#ffffff', .9, { transparent: true, opacity: .6 })), dampf = [];
  for(let i = 0; i < 4; i++){ const d = ladKug(H, .09, dampfM, -.3 + i * .2, 1.3, .7); d.castShadow = false; d.visible = false; g.add(d); dampf.push(d); }
  return { klappe, blech, dampf }; }

BUEHNEN.baeckerei = {
  titel: 'Bäckerei mit Theke, Glasvitrine, Brotregal, Backofen und Café-Tischchen',
  plaetze: { 1: 'hinter der Theke', 2: 'vor der Glasvitrine', 3: 'mitten im Laden vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'an der Ladentür', 7: 'am Café-Tischchen', 8: 'auf der Theke (nur für Dinge)', 9: 'vor der Kasse', 10: 'mitten im Laden' },
  tuer: 'Die Ladentür mit dem Glöckchen geht auf', aktion: 'Der Backofen geht auf und ein Blech frischer Brötchen kommt heraus',
  bauen(o){ const { H, T, z } = neueBuehne('baeckerei', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene;
    innenRaum(H, z, o, { b: 9, t: 8, h: 3.3, wand: '#fbe3b8', sockel: '#c0603a', boden: 'stein', bodenFarbe: '#e9cfa6', lampen: [[-2.2, -1.0], [1.8, -.4]], lampe: '#e07a2a' });
    const strM = ladStrasseM(H, o.zeit), M = (c, r, e) => ladM(H, c, r, e);
    const fl = []; for(let i = 0; i < 15; i++) for(let k = 0; k < 22; k++){ if((i + k) % 2) fl.push([-4.5 + i * .6, -4 + k * .6, -3.9 + i * .6, -3.4 + k * .6]); }
    s.add(ladFelder(H, fl, .004, M('#c8784a', .75)));
    s.add(ladBox(H, 9, .12, .02, M('#c0603a', .7), 0, 2.78, -3.99));
    /* Brotregal an der Rückwand: lange, runde, helle und dunkle Brote, Brötchenkörbe, Brezeln */
    const rg = new T.Group(); rg.position.set(-2.65, 0, -3.77); s.add(rg); const holz = M('#c08040', .8), dholz = M('#8a5428', .8);
    rg.add(ladBox(H, 2.9, 2.6, .04, dholz, 0, 1.3, -.2)); [-1, 1].forEach(k => rg.add(ladBox(H, .06, 2.6, .44, holz, k * 1.42, 1.3, 0)));
    rg.add(ladBox(H, 2.9, .92, .44, holz, 0, .46, 0)); [-.95, 0, .95].forEach(xx => { rg.add(ladBox(H, .88, .34, .02, M('#d8a060', .8), xx, .62, .225)); rg.add(ladBox(H, .88, .34, .02, M('#d8a060', .8), xx, .23, .225)); rg.add(ladKug(H, .025, dholz, xx, .62, .24)); rg.add(ladKug(H, .025, dholz, xx, .23, .24)); });
    [1.0, 1.42, 1.84, 2.26, 2.62].forEach(y => rg.add(ladBox(H, 2.9, .04, .44, holz, 0, y, 0)));
    for(let i = 0; i < 5; i++){ const b = ladBrotLang(H, i % 2 ? '#a8642a' : '#e0a85a'); b.position.set(-1.1 + i * .55, 1.02, .02 - (i % 2) * .08); s.add(b); b.position.add(rg.position); }
    for(let i = 0; i < 6; i++){ const b = ladBrotRund(H, ['#d8a050', '#7a4422', '#c88a3e', '#5a3418', '#e0b060', '#8a5028'][i], .12); b.position.set(-1.15 + i * .46, 1.44, 0); b.position.add(rg.position); s.add(b); }
    [-.95, 0, .95].forEach((xx, i) => { const k = ladKorb(H, .19, i === 1 ? '#b8823a' : '#c8924a'); k.position.set(xx, 1.86, .02); k.position.add(rg.position); s.add(k); });
    [-.48, .48].forEach(xx => { const b = ladKastenbrot(H, '#6a3a1a'); b.position.set(xx, 1.86, 0); b.position.add(rg.position); s.add(b); });
    for(let i = 0; i < 6; i++){ const b = ladBrezel(H); b.position.set(-1.15 + i * .46, 2.28, 0); b.position.add(rg.position); s.add(b); }
    const schild = dingBild(H, 1.0, .5, (c, b, h) => { c.fillStyle = '#2f5a8a'; c.fillRect(0, 0, b, h); c.strokeStyle = '#f2c070'; c.lineWidth = 14; c.lineCap = 'round';
      c.beginPath(); c.arc(b * .5, h * .62, 40, .1 * Math.PI, .9 * Math.PI, true); c.stroke(); c.beginPath(); c.arc(b * .44, h * .42, 26, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.arc(b * .56, h * .42, 26, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#f2c070'; [.15, .85].forEach(x => { for(let i = 0; i < 5; i++){ c.beginPath(); c.ellipse(b * x + (i % 2 ? 8 : -8), h * .25 + i * 16, 6, 10, (i % 2 ? .5 : -.5), 0, Math.PI * 2); c.fill(); } c.fillRect(b * x - 2, h * .3, 4, h * .55); }); });
    schild.position.set(-2.65, 2.95, -3.93); s.add(schild);
    /* Theke: links Glasvitrine mit Torten und Teilchen, rechts Holztheke mit Kasse */
    const rot = M('#d8503a', .6), weiss = M('#fff6ea', .5), vx = -2.75, tz = -2.0;
    s.add(ladBox(H, 2.7, .92, .66, rot, vx, .46, tz)); s.add(ladBox(H, 2.7, .08, .02, weiss, vx, .7, tz + .335)); s.add(ladBox(H, 2.72, .04, .7, weiss, vx, .94, tz));
    s.add(ladBox(H, 2.66, .5, .62, ladGlas(H), vx, 1.21, tz)); [-1, 1].forEach(k => [-1, 1].forEach(q => s.add(ladBox(H, .03, .5, .03, M('#c8ccd2', .3, { metalness: .5 }), vx + k * 1.33, 1.21, tz + q * .31))));
    s.add(ladBox(H, 2.7, .03, .66, M('#c8ccd2', .3, { metalness: .5 }), vx, 1.475, tz)); s.add(ladBox(H, 2.6, .012, .56, ladGlas(H), vx, 1.2, tz - .02));
    [[-3.7, 'torte'], [-3.05, 'blech'], [-2.4, 'schoko'], [-1.8, 'torte2']].forEach(([xx, art]) => { const t = art === 'blech' ? ladBlechkuchen(H) : art === 'schoko' ? ladTorte(H, '#6a3a1e', '#a8642a', '#5a2a14') : art === 'torte2' ? ladTorte(H, '#f2d08a', '#ffe08a', '#fff2c0') : ladTorte(H); t.position.set(xx, .96, tz); t.scale.setScalar(art === 'blech' ? 1 : .95); s.add(t); });
    ['plunder', 'schnecke', 'muffin', 'berliner', 'croissant', 'plunder', 'muffin', 'schnecke', 'croissant', 'berliner', 'plunder', 'muffin', 'schnecke'].forEach((art, i) => { const t = ladTeilchen(H, art); t.position.set(-3.95 + i * .19, 1.21, tz + (i % 2 ? .1 : -.08)); t.scale.setScalar(1.1); s.add(t); });
    s.add(ladBox(H, 2.3, .92, .66, M('#e8a23a', .6), -.25, .46, tz)); s.add(ladBox(H, 2.3, .08, .02, weiss, -.25, .7, tz + .335)); s.add(ladBox(H, 2.34, .05, .72, M('#a86a32', .6), -.25, .945, tz));
    const kasse = ladKasse(H, '#2f7a6a'); kasse.position.set(.5, .97, tz - .05); kasse.rotation.y = Math.PI; s.add(kasse);
    const kk = ladKorb(H, .18); kk.position.set(-1.1, .97, tz); s.add(kk);
    const st = new T.Group(); st.position.set(.0, .97, tz - .1); s.add(st); st.add(ladZyl(H, .1, .1, .02, holz, 0, .01, 0)); st.add(ladZyl(H, .012, .012, .5, holz, 0, .25, 0, 8)); st.add(ladBox(H, .36, .02, .02, holz, 0, .48, 0));
    [-1, 1].forEach(k => { const b = ladBrezel(H); b.position.set(k * .14, .24, 0); st.add(b); });
    const tuete = new T.Group(); tuete.position.set(-.55, .97, tz - .2); s.add(tuete); [0, 1, 2].forEach(i => tuete.add(ladBox(H, .2, .02, .3, M('#e8d0a0', .9), 0, .01 + i * .02, 0)));
    /* Backofen hinter der Theke */
    const ofen = ladOfen(H, s, -.2, -4.0);
    [[-.55, .2], [.5, -.1]].forEach(([xx, r]) => { const ms = ladMehlsack(H); ms.position.set(-.2 + xx, 2.65, -3.84); ms.rotation.y = r; s.add(ms); });
    /* Ladentür mit Glöckchen, Fußmatte, Schaufenster mit Etagere und Brotkorb */
    const tuer = ladTuer(H, s, 1.5, -4.0, '#2f7a5a', 'rechts', strM, true); z.tueren = [{ o: tuer, auf: 1.3 }];
    const matte = dingTeppich(H, 1.0, .6, '#8a5428', '#e8a23a'); matte.position.set(1.5, 0, -3.5); s.add(matte);
    ladSchaufenster(H, s, 3.3, 1.55, 1.6, 1.5, -4.0, '#2f7a5a', strM);
    s.add(ladBox(H, 1.8, .72, .5, M('#2f7a5a', .6), 3.3, .36, -3.75)); s.add(ladBox(H, 1.84, .04, .54, weiss, 3.3, .74, -3.75));
    const et = ladEtagere(H); et.position.set(2.85, .76, -3.75); s.add(et);
    const kb = ladKorb(H, .2); kb.position.set(3.75, .76, -3.72); s.add(kb); const tt = ladTorte(H); tt.position.set(3.35, .76, -3.68); s.add(tt);
    const uhr = dingUhr(H); uhr.position.set(3.3, 2.75, -3.95); uhr.scale.setScalar(.8); s.add(uhr);
    /* Kreidetafel mit Tasse und Kuchen über der Tür */
    const tafel = dingBild(H, .9, .55, (c, b, h) => { c.fillStyle = '#2a3a32'; c.fillRect(0, 0, b, h); c.strokeStyle = '#ffffff'; c.lineWidth = 6;
      c.strokeRect(b * .12, h * .35, b * .22, h * .35); c.beginPath(); c.arc(b * .36, h * .52, 16, -1.4, 1.4); c.stroke(); c.beginPath(); c.moveTo(b * .2, h * .3); c.bezierCurveTo(b * .17, h * .2, b * .26, h * .15, b * .22, h * .06); c.stroke();
      c.fillStyle = '#f4c8d8'; c.beginPath(); c.moveTo(b * .55, h * .72); c.lineTo(b * .88, h * .72); c.lineTo(b * .88, h * .45); c.closePath(); c.fill(); c.fillStyle = '#e0283a'; c.beginPath(); c.arc(b * .84, h * .38, 12, 0, Math.PI * 2); c.fill(); });
    tafel.position.set(1.5, 2.65, -3.95); s.add(tafel);
    /* Café-Tischchen mit zwei Stühlen, Pflanze */
    const ct = ladCafeTisch(H); ct.position.set(2.6, 0, -1.2); s.add(ct);
    [[2.05, Math.PI / 2, '#e05a4a'], [3.15, -Math.PI / 2, '#2f7a6a']].forEach(([xx, r, c]) => { const bs = ladBistroStuhl(H, c); bs.position.set(xx, 0, -1.2); bs.rotation.y = r; s.add(bs); });
    const pf = dingPflanze(H, true); pf.position.set(4.1, 0, -2.6); s.add(pf);
    /* Bodenmatte vor der Theke */
    const tep = dingTeppich(H, 2.4, .8, '#c0603a', '#fbe3b8'); tep.position.set(-2.2, 0, -1.1); s.add(tep);
    z.aktion = v => { const a = Math.min(1, v / .35), w = Math.max(0, Math.min(1, (v - .3) / .45)); ofen.klappe.rotation.x = 1.5 * a; const e = w * w * (3 - 2 * w); ofen.blech.position.z = .23 + .82 * e; ofen.blech.position.y = 1.15 + .02 * a + .14 * Math.max(0, e - .5) * 2;
      ofen.dampf.forEach((d, i) => { const t = Math.max(0, Math.min(1, (v - .55 - i * .06) / .4)); d.visible = t > 0; d.position.set(-.3 + i * .2 + Math.sin(t * 5 + i) * .05, 1.45 + t * .6, 1.0); d.scale.setScalar(.07 * (.4 + t)); }); };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -2.5, -2.95, 0); P(2, -2.4, -1.2, .15); P(3, .2, 3.6, 0); P(4, -1.15, 4.4, .3); P(5, 1.15, 4.4, -.3);
    P(6, 1.3, -2.85, -.1); P(7, 2.6, -.45, -.3); P(8, -.45, tz, 0, .97); P(9, .35, -1.15, -.1); P(10, -.8, .9, .1);
    return z; }
};

/* ---------- Blumenladen-Dinge ---------- */
const LAD_BLUETEN = ['#e0283a', '#f4a0c0', '#ffd030', '#f28a1e', '#ffffff', '#8a4ab8', '#e04a8a', '#5a8ae0'];
/* eine Blume: Stiel von y = 0 bis l, Kopf oben; art: rose, tulpe, margerite, sonne, weiss, gras */
function ladBlume(H, art, farbe, l){ const T = H.T, g = new T.Group(), gruen = ladM(H, '#3f8a3a', .7); l = l || .5;
  if(art === 'gras'){ for(let i = 0; i < 3; i++){ const h = ladZyl(H, .003, .008, l * 1.2, ladM(H, '#8ab84a', .7), (i - 1) * .02, l * .6, 0, 4); h.rotation.z = (i - 1) * .25; g.add(h); } g.add(ladKug(H, .02, ladM(H, '#d8c890', .9), 0, l * 1.18, 0, .6, 2.2, .6)); return g; }
  g.add(ladZyl(H, .006, .006, l, gruen, 0, l / 2, 0, 5));
  const m = ladM(H, farbe, .6);
  if(art === 'rose'){ g.add(ladKug(H, .04, m, 0, l + .02, 0, 1, .85, 1)); g.add(ladKug(H, .025, ladM(H, '#3f8a3a', .7), .02, l * .6, 0, 1.6, .4, .8)); }
  else if(art === 'tulpe'){ g.add(ladZyl(H, .032, .02, .06, m, 0, l + .02, 0, 8)); g.add(ladKug(H, .024, m, 0, l - .01, 0)); g.add(ladKug(H, .03, gruen, .015, l * .3, 0, .5, 2.4, .5)); }
  else if(art === 'sonne' || art === 'margerite'){ const k = new T.Group(); k.position.set(0, l, 0); k.rotation.x = -.35; g.add(k); const gr = art === 'sonne' ? 1 : .45;
    k.add(H.netz(ladStern(H, .17 * gr, .1 * gr, art === 'sonne' ? 16 : 12), ladM(H, art === 'sonne' ? '#ffc820' : '#ffffff', .6, { side: T.DoubleSide }), 0, 0, 0));
    k.add(ladKug(H, .075 * gr, ladM(H, art === 'sonne' ? '#6a3a1a' : '#ffd030', .8), 0, 0, .01, 1, 1, .4));
    if(art === 'sonne'){ [-1, 1].forEach(sg => g.add(ladKug(H, .08, gruen, sg * .07, l * .55, 0, 1, .25, .6).rotateZ(sg * .5))); } }
  else { [[0, 0], [.03, .02], [-.03, .015], [.01, -.03], [-.02, -.02]].forEach(([x, zz]) => g.add(ladKug(H, .018, m, x, l + .01 + Math.abs(x) * .3, zz))); }
  return g; }
/* Eimer oder Vase mit Blumen; arten: Liste von Blumenarten */
function ladEimer(H, r, h, farbe, arten, farben, n, lang){ const T = H.T, g = new T.Group(); n = n || 7;
  g.add(ladZyl(H, r, r * .82, h, ladM(H, farbe, .35, { metalness: farbe === '#b8c0c8' ? .5 : 0 }), 0, h / 2, 0, 16)); const rand = ladRing(H, r, .01, 0, ladM(H, '#8a9096', .4, { metalness: .4 }), 0, h, 0); rand.rotation.x = Math.PI / 2; g.add(rand);
  for(let i = 0; i < n; i++){ const a = i * 2.4, rr = r * .6 * Math.sqrt((i + .5) / n), art = arten[i % arten.length], b = ladBlume(H, art, farben[i % farben.length], (lang || .45) * (.85 + (i % 3) * .12));
    b.position.set(Math.cos(a) * rr, h * .6, Math.sin(a) * rr); b.rotation.z = -Math.cos(a) * rr * 2.2; b.rotation.x = Math.sin(a) * rr * 2.2; g.add(b); }
  for(let i = 0; i < 3; i++){ const a = i * 2.1; g.add(ladKug(H, .05, ladM(H, '#4a9a3a', .7), Math.cos(a) * r * .8, h + .05, Math.sin(a) * r * .8, .6, 1.4, .4).rotateY(a)); }
  return g; }
/* Blumenstrauß in Papier; Blüten in Reihenfolge (für das Wachsen) in userData.blueten */
function ladStrauss(H, papier){ const T = H.T, g = new T.Group(), pm = ladM(H, papier || '#f4b8c8', .9, { side: T.DoubleSide });
  const tuete = H.netz(ladG(H, 'tuete', () => new T.ConeGeometry(.17, .42, 14, 1, true)), pm, 0, .25, 0); tuete.rotation.x = Math.PI; g.add(tuete);
  const innen = H.netz(ladG(H, 'tuete2', () => new T.ConeGeometry(.15, .38, 12, 1, true)), ladM(H, '#ffffff', .9, { side: T.DoubleSide }), .02, .28, .02); innen.rotation.x = Math.PI; innen.rotation.z = .12; g.add(innen);
  const band = ladRing(H, .055, .012, 0, ladM(H, '#e0283a', .5), 0, .14, 0); band.rotation.x = Math.PI / 2; g.add(band);
  [-1, 1].forEach(k => g.add(ladKug(H, .04, ladM(H, '#e0283a', .5), k * .045, .14, .06, 1, .6, .35).rotateZ(k * .5)));
  const bl = []; const arten = ['rose', 'margerite', 'tulpe', 'rose', 'weiss', 'tulpe', 'margerite', 'rose', 'sonne', 'weiss', 'tulpe', 'rose', 'gras', 'margerite', 'rose', 'gras'];
  arten.forEach((art, i) => { const a = i * 2.4, rr = .13 * Math.sqrt((i + .5) / arten.length), f = ['#e0283a', '#ffffff', '#ffd030', '#f4a0c0', '#ffffff', '#f28a1e', '#ffffff', '#e04a8a', '#ffc820', '#c8a0e8', '#e04a8a', '#ff6a4a', '', '#ffffff', '#f4a0c0', ''][i];
    const b = ladBlume(H, art, f, art === 'sonne' ? .3 : .26 + (i % 3) * .04); if(art === 'sonne') b.scale.setScalar(.6); b.position.set(Math.cos(a) * rr, .32, Math.sin(a) * rr); b.rotation.z = -Math.cos(a) * rr * 3; b.rotation.x = Math.sin(a) * rr * 3; g.add(b); bl.push(b); });
  for(let i = 0; i < 5; i++){ const a = i * 1.26; g.add(ladKug(H, .06, ladM(H, '#4a9a3a', .7), Math.cos(a) * .13, .47, Math.sin(a) * .13, .5, 1.4, .3).rotateY(-a)); }
  g.userData.blueten = bl; return g; }
function ladTopf(H, art, farbe, topfFarbe){ const T = H.T, g = new T.Group(), gruen = ladM(H, '#3f8a3a', .7);
  g.add(ladZyl(H, .1, .075, .17, ladM(H, topfFarbe || '#c8643a', .8), 0, .085, 0, 14)); g.add(ladZyl(H, .108, .108, .03, ladM(H, topfFarbe || '#c8643a', .8), 0, .165, 0, 14)); g.add(ladZyl(H, .095, .095, .01, ladM(H, '#5a3a22', .9), 0, .175, 0, 12));
  if(art === 'kaktus'){ g.add(ladKug(H, .05, ladM(H, '#4a9a5a', .7), 0, .28, 0, 1, 2.2, 1)); g.add(ladKug(H, .025, ladM(H, '#4a9a5a', .7), .06, .3, 0, 1, 1.8, 1)); g.add(ladKug(H, .02, ladM(H, farbe || '#f4a0c0', .5), 0, .395, 0)); return g; }
  if(art === 'haenge'){ for(let i = 0; i < 5; i++){ const a = i * 1.26; for(let k = 0; k < 4; k++) g.add(ladKug(H, .035, gruen, Math.cos(a) * (.1 + k * .015), .18 - k * .07, Math.sin(a) * (.1 + k * .015), 1, .7, 1)); } g.add(ladKug(H, .09, gruen, 0, .22, 0, 1, .6, 1)); return g; }
  for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; g.add(ladKug(H, .07, gruen, Math.cos(a) * .07, .25 + (i % 2) * .05, Math.sin(a) * .07, 1, .8, 1)); }
  g.add(ladKug(H, .08, gruen, 0, .32, 0));
  if(art === 'bluete'){ const m = ladM(H, farbe || '#e0283a', .5); for(let i = 0; i < 7; i++){ const a = i * 2.4, r = .03 + (i % 3) * .03; g.add(ladKug(H, .03, m, Math.cos(a) * r, .38 + (i % 2) * .03, Math.sin(a) * r + .02)); } }
  return g; }
function ladGiesskanne(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe || '#3a9a5a', .4);
  g.add(ladZyl(H, .1, .11, .22, m, 0, .11, 0, 18)); g.add(ladZyl(H, .1, .1, .01, m, 0, .225, 0, 18));
  const r = ladZyl(H, .014, .022, .34, m, 0, 0, 0, 8); r.position.set(0, .2, .2); r.rotation.x = .85; g.add(r);
  const kopf = ladZyl(H, .04, .015, .05, m, 0, .32, .33, 10); kopf.rotation.x = .85; g.add(kopf);
  const h = ladRing(H, .1, .015, Math.PI, m, 0, .2, -.02); h.rotation.y = Math.PI / 2; g.add(h); return g; }
function ladBindetisch(H){ const T = H.T, g = new T.Group(), holz = ladM(H, '#c8945a', .7);
  g.add(ladBox(H, 2.0, .06, .85, holz, 0, .9, 0)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(ladBox(H, .07, .87, .07, ladM(H, '#7a5a3a', .7), a * .93, .435, b * .38)));
  g.add(ladBox(H, 1.9, .03, .75, ladM(H, '#d8b07a', .8), 0, .25, 0));
  /* Papierrollen am linken Ende */
  [[.05, '#d8b07a'], [-.12, '#f4b8c8']].forEach(([dz, c], i) => { const rl = ladZyl(H, .07, .07, .7, ladM(H, c, .9), -.6, 1.12 + i * .17, -.3, 14); rl.rotation.z = Math.PI / 2; g.add(rl); });
  [-.97, -.23].forEach(xx => g.add(ladBox(H, .03, .45, .05, ladM(H, '#7a5a3a', .7), xx, 1.15, -.3)));
  g.add(ladBox(H, .7, .005, .5, ladM(H, '#d8b07a', .9), -.55, .935, .1));
  /* Bänder auf einer Stange */
  g.add(ladZyl(H, .008, .008, .7, ladM(H, '#8a9096', .4, { metalness: .5 }), .6, 1.05, -.36, 6).rotateZ(Math.PI / 2));
  ['#e0283a', '#ffd030', '#5a8ae0', '#e04a8a', '#3a9a5a'].forEach((c, i) => { const sp = ladZyl(H, .05, .05, .06, ladM(H, c, .5), .35 + i * .12, 1.05, -.36, 14); sp.rotation.z = Math.PI / 2; g.add(sp);
    if(i % 2 === 0) g.add(ladBox(H, .03, .15, .004, ladM(H, c, .5), .35 + i * .12, .98, -.31)); });
  /* abgeschnittene Stiele und Blätter */
  for(let i = 0; i < 7; i++){ const st = ladZyl(H, .006, .006, .14 + (i % 3) * .04, ladM(H, '#3f8a3a', .7), .1 + i * .06, .94, .25 - (i % 2) * .08, 5); st.rotation.z = Math.PI / 2; st.rotation.y = i * .4; g.add(st); }
  return g; }
function ladPflanzenregal(H, b){ const T = H.T, g = new T.Group(), holz = ladM(H, '#f4f0e6', .7);
  [-1, 1].forEach(k => g.add(ladBox(H, .05, 2.3, .4, holz, k * (b / 2 - .025), 1.15, 0))); [.08, .62, 1.16, 1.7, 2.24].forEach(y => g.add(ladBox(H, b, .04, .4, holz, 0, y, 0)));
  const arten = [['bluete', '#e0283a', '#c8643a'], ['gruen', '', '#3a7ac8'], ['kaktus', '#f4a0c0', '#e8d0a0'], ['bluete', '#ffd030', '#ffffff'], ['haenge', '', '#c8643a'], ['bluete', '#8a4ab8', '#e8a23a'], ['gruen', '', '#e05a9a'], ['bluete', '#ffffff', '#3a9a9a'], ['kaktus', '#ffd030', '#c8643a'], ['bluete', '#f4a0c0', '#c8643a'], ['haenge', '', '#ffffff'], ['bluete', '#f28a1e', '#5a8ae0']];
  let i = 0; [.1, .64, 1.18, 1.72].forEach(y => { const n = Math.floor((b - .2) / .34); for(let k = 0; k < n; k++){ const [art, f, tf] = arten[i % arten.length]; const t = ladTopf(H, art, f, tf); t.position.set(-b / 2 + .27 + k * (b - .34) / (n - 1 || 1), y + .02, 0); t.scale.setScalar(.9 + ((i * 7) % 3) * .08); g.add(t); i++; } });
  const gk = ladGiesskanne(H, '#e8a23a'); gk.position.set(-b / 2 + .35, 2.26, 0); gk.rotation.y = .6; gk.scale.setScalar(.85); g.add(gk);
  const tp = ladTopf(H, 'haenge', '', '#3a9a9a'); tp.position.set(b / 2 - .35, 2.26, 0); g.add(tp); return g; }
function ladKranz(H){ const T = H.T, g = new T.Group(), gruen = ladM(H, '#3f8a3a', .7); const r = ladRing(H, .3, .07, 0, gruen, 0, 0, 0); g.add(r);
  for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2; g.add(ladKug(H, .04, ladM(H, LAD_BLUETEN[i % 8], .5), Math.cos(a) * .3, Math.sin(a) * .3, .06)); }
  g.add(ladKug(H, .06, ladM(H, '#e0283a', .5), 0, -.3, .08, 1.4, .8, .5)); return g; }

BUEHNEN.blumenladen = {
  titel: 'Blumenladen mit Blumeneimern, Bindetisch, Pflanzenregal und Schaufenster',
  plaetze: { 1: 'hinter dem Bindetisch', 2: 'vor dem Bindetisch', 3: 'mitten im Laden vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'an der Ladentür', 7: 'an der Kasse', 8: 'auf dem Bindetisch (nur für Dinge)', 9: 'vor dem Pflanzenregal', 10: 'bei den Sonnenblumen' },
  tuer: 'Die Ladentür geht auf', aktion: 'Der Blumenstrauß auf dem Bindetisch wird immer größer',
  bauen(o){ const { H, T, z } = neueBuehne('blumenladen', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene, M = (c, r, e) => ladM(H, c, r, e);
    innenRaum(H, z, o, { b: 9, t: 8, h: 3.3, wand: '#d6efdc', sockel: '#4a9a6a', boden: 'holz', bodenFarbe: '#e0c496', lampen: [[-1.6, -1.2], [2.0, .2]], lampe: '#3a8a5a' });
    const strM = ladStrasseM(H, o.zeit);
    /* Streifen an der Rückwand */
    const streifen = []; for(let i = 0; i < 22; i++) if(i % 2) streifen.push([-4.5 + i * .41, 2.45, -4.5 + i * .41 + .41, 3.3]);
    streifen.forEach(([a, b, c, d]) => s.add(ladBox(H, c - a, d - b, .01, M('#b8e0c4', .9), (a + c) / 2, (b + d) / 2, -3.99)));
    /* Ladentür links hinten, Schaufenster mit Blumeneimern davor */
    const tuer = ladTuer(H, s, -3.4, -4.0, '#e8a23a', 'links', strM, true); z.tueren = [{ o: tuer, auf: -1.3 }];
    const matte = dingTeppich(H, 1.0, .6, '#3a8a5a', '#ffd030'); matte.position.set(-3.4, 0, -3.5); s.add(matte);
    ladSchaufenster(H, s, -1.35, 1.6, 2.0, 1.6, -4.0, '#ffffff', strM);
    [[-2.1, '#b8c0c8', ['tulpe'], ['#e0283a', '#ffd030', '#f4a0c0']], [-1.55, '#3a7ac8', ['rose'], ['#e0283a', '#e04a8a']], [-1.0, '#b8c0c8', ['margerite', 'weiss'], ['#ffffff']], [-.5, '#e8a23a', ['gras'], ['']]].forEach(([xx, f, a, fa], i) => {
      const e = ladEimer(H, .16, .36, f, a, fa, 8, .45); e.position.set(xx, 0, -3.65 + (i % 2) * .12); s.add(e); });
    const kr = ladKranz(H); kr.position.set(.55, 2.2, -3.94); s.add(kr);
    /* Pflanzenregal rechts an der Rückwand */
    const pr = ladPflanzenregal(H, 3.0); pr.position.set(2.65, 0, -3.78); s.add(pr);
    /* Kasse auf einer kleinen Theke links */
    s.add(ladBox(H, 1.3, .92, .6, M('#4a9a6a', .6), -2.7, .46, -1.65)); s.add(ladBox(H, 1.36, .05, .66, M('#f4f0e6', .6), -2.7, .945, -1.65));
    s.add(ladBox(H, 1.3, .1, .02, M('#ffd030', .6), -2.7, .7, -1.34));
    const kasse = ladKasse(H, '#e04a8a'); kasse.position.set(-3.0, .97, -1.7); kasse.rotation.y = Math.PI + .3; s.add(kasse);
    const vase = ladEimer(H, .07, .2, '#5a8ae0', ['rose', 'tulpe'], ['#f4a0c0', '#ffd030'], 5, .3); vase.position.set(-2.35, .97, -1.7); s.add(vase);
    /* Bindetisch in der Mitte mit dem wachsenden Strauß */
    const bt = ladBindetisch(H); bt.position.set(.7, 0, -1.4); s.add(bt);
    const strauss = ladStrauss(H, '#f4b8c8'); strauss.position.set(1.25, .93, -1.3); strauss.rotation.x = 0; s.add(strauss);
    const papier = ladStrauss(H, '#d8b07a'); papier.position.set(1.4, .93, -1.3); papier.visible = false; s.add(papier);
    /* Blumentreppe vorn links mit Eimern voller Blumen */
    const tr = new T.Group(); tr.position.set(-1.9, 0, 1.0); s.add(tr); const th = M('#a8703a', .8);
    [[0, .2, .45], [1, .45, .0], [2, .7, -.45]].forEach(([i, h, zz]) => tr.add(ladBox(H, 1.7, h, .45, th, 0, h / 2, zz)));
    [[-.55, .2, .45, '#b8c0c8', ['rose'], ['#e0283a']], [0, .2, .45, '#b8c0c8', ['tulpe'], ['#ffd030', '#f28a1e']], [.55, .2, .45, '#e8a23a', ['margerite'], ['#ffffff']],
     [-.55, .45, 0, '#3a9a9a', ['tulpe'], ['#f4a0c0', '#e04a8a']], [0, .45, 0, '#b8c0c8', ['weiss', 'rose'], ['#ffffff', '#f4a0c0']], [.55, .45, 0, '#5a8ae0', ['rose'], ['#ffd030']],
     [-.55, .7, -.45, '#b8c0c8', ['gras'], ['']], [0, .7, -.45, '#e04a8a', ['margerite', 'tulpe'], ['#ffffff', '#8a4ab8']], [.55, .7, -.45, '#b8c0c8', ['weiss'], ['#c8a0e8']]].forEach(([xx, y, zz, f, a, fa]) => {
      const e = ladEimer(H, .14, .28, f, a, fa, 7, .38); e.position.set(xx, y, zz); tr.add(e); });
    /* Sonnenblumen und Gräser rechts, Gießkanne */
    const so = ladEimer(H, .2, .45, '#3a7ac8', ['sonne'], ['#ffc820'], 5, .85); so.position.set(2.4, 0, .1); s.add(so);
    const gr = ladEimer(H, .14, .6, '#f4f0e6', ['gras'], [''], 9, .7); gr.position.set(2.9, 0, -.7); s.add(gr);
    const gk = ladGiesskanne(H, '#3a9a5a'); gk.position.set(2.35, 0, 1.0); gk.rotation.y = 1.2; gk.scale.setScalar(1.2); s.add(gk);
    /* Hängepflanzen an der Decke */
    [[-.2, -2.9], [3.3, -1.9]].forEach(([xx, zz]) => { s.add(ladZyl(H, .005, .005, .9, M('#8a6a4a', .8), xx, 2.85, zz, 4)); const hp = ladTopf(H, 'haenge', '', '#f4f0e6'); hp.position.set(xx, 2.3, zz); s.add(hp); });
    const tep = dingTeppich(H, 2.6, 1.0, '#4a9a6a', '#ffffff'); tep.position.set(.6, 0, -.2); s.add(tep);
    z.aktion = v => { const sk = .45 + .85 * v; strauss.scale.setScalar(sk); strauss.userData.blueten.forEach((b, i) => { b.visible = i < 6 + Math.round(v * 10); }); };
    z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, .5, -2.3, 0); P(2, .5, -.45, .1); P(3, .2, 3.6, 0); P(4, -1.2, 4.4, .3); P(5, 1.2, 4.4, -.3);
    P(6, -2.95, -2.95, .2); P(7, -2.5, -.85, .3); P(8, .35, -1.3, 0, .93); P(9, 2.5, -2.75, -.2); P(10, 1.7, .35, -.3);
    return z; }
};

/* ---------- Friseur-Dinge ---------- */
function ladFriseurstuhl(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe || '#2a2a30', .5), chrom = ladM(H, '#d8dce0', .2, { metalness: .7 });
  g.add(ladZyl(H, .28, .3, .04, chrom, 0, .02, 0, 24)); g.add(ladZyl(H, .05, .06, .32, chrom, 0, .2, 0, 12)); g.add(ladBox(H, .14, .03, .1, chrom, .18, .05, .2));
  g.add(ladBox(H, .5, .12, .48, m, 0, .44, 0)); g.add(ladKug(H, .25, m, 0, .5, 0, 1, .12, .95));
  g.add(ladBox(H, .5, .52, .12, m, 0, .78, -.22)); g.add(ladKug(H, .25, m, 0, 1.04, -.22, 1, .12, .24)); g.add(ladBox(H, .24, .14, .1, m, 0, 1.17, -.24));
  [-1, 1].forEach(k => { g.add(ladBox(H, .07, .06, .42, m, k * .29, .66, .02)); g.add(ladZyl(H, .015, .015, .18, chrom, k * .29, .55, .17, 8)); g.add(ladZyl(H, .015, .015, .18, chrom, k * .29, .55, -.15, 8)); });
  const fs = ladZyl(H, .015, .015, .36, chrom, 0, .22, .34, 8); fs.rotation.z = Math.PI / 2; g.add(fs); [-1, 1].forEach(k => { const a = ladZyl(H, .012, .012, .3, chrom, k * .17, .3, .22, 6); a.rotation.x = .8; g.add(a); });
  return g; }
function ladSpiegel(H, b, h, rahmen, birnen){ const T = H.T, g = new T.Group(), rm = ladM(H, rahmen || '#ffffff', .5);
  g.add(ladBox(H, b + .14, h + .14, .04, rm, 0, 0, 0)); g.add(ladBox(H, b, h, .01, ladM(H, '#8ab4cc', .25), 0, 0, .025));
  const gl = ladOhne(H.farbe('#ffffff', .2, { transparent: true, opacity: .55 })); [[-.15, .1, .1], [.1, .3, .05]].forEach(([x, y, w]) => { const st = ladBox(H, w, h * .7, .005, gl, x * b, y * h * .3, .033); st.rotation.z = -.5; g.add(st); });
  if(birnen){ const lm = H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: .5 }); lm.name = 'fenster'; const n = 5;
    for(let i = 0; i < n; i++){ const y = -h / 2 + .15 + i * (h - .3) / (n - 1); [-1, 1].forEach(k => g.add(ladKug(H, .035, lm, k * (b / 2 + .07), y, .04))); } }
  return g; }
function ladFoehn(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe || '#e04a8a', .4), d = ladM(H, '#2a2a30', .5);
  const k = ladZyl(H, .055, .055, .2, m, 0, 0, 0, 16); k.rotation.x = Math.PI / 2; g.add(k); const hi = ladZyl(H, .056, .056, .02, d, 0, 0, -.1, 16); hi.rotation.x = Math.PI / 2; g.add(hi);
  const du = ladZyl(H, .03, .045, .08, m, 0, 0, .14, 14); du.rotation.x = Math.PI / 2; g.add(du); g.add(ladZyl(H, .031, .031, .005, d, 0, 0, .181, 12).rotateX(Math.PI / 2));
  const gr = ladBox(H, .045, .18, .05, m, 0, -.11, -.02); gr.rotation.x = .2; g.add(gr); g.add(ladBox(H, .02, .03, .012, ladM(H, '#ffffff', .4), 0, -.06, .007));
  return g; }
function ladBuerste(H, farbe){ const T = H.T, g = new T.Group(), m = ladM(H, farbe || '#8a4ab8', .5), w = ladM(H, '#2a2a30', .6);
  g.add(ladBox(H, .03, .02, .14, m, 0, .012, .08)); const kp = ladKug(H, .045, m, 0, .015, -.04, 1, .3, 1.4); g.add(kp);
  for(let i = 0; i < 3; i++) for(let k = 0; k < 4; k++) g.add(ladZyl(H, .004, .004, .03, w, -.022 + i * .022, .035, -.09 + k * .033, 4));
  return g; }
function ladFlasche(H, farbe, h, spray){ const T = H.T, g = new T.Group(); g.add(ladZyl(H, .035, .035, h, ladM(H, farbe, .3), 0, h / 2, 0, 12));
  g.add(ladZyl(H, .02, .03, .03, ladM(H, '#ffffff', .4), 0, h + .015, 0, 10)); if(spray){ g.add(ladBox(H, .02, .04, .05, ladM(H, '#ffffff', .4), 0, h + .05, .015)); } return g; }
function ladWaschbecken(H){ const T = H.T, g = new T.Group(), sw = ladM(H, '#2a2a30', .5), w = ladM(H, '#f4f4f4', .3), chrom = ladM(H, '#d8dce0', .2, { metalness: .7 });
  g.add(ladBox(H, .8, .8, .5, sw, 0, .4, -.05)); const sch = H.netz(ladG(H, 'schale', () => new T.SphereGeometry(.28, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), ladM(H, '#f4f4f4', .3, { side: T.DoubleSide }), 0, .98, .05); sch.scale.set(1, .5, .8); g.add(sch);
  g.add(ladBox(H, .62, .02, .5, w, 0, .82, .05)); g.add(ladZyl(H, .015, .02, .25, chrom, 0, 1.08, -.18, 8)); const bo = ladRing(H, .07, .014, Math.PI, chrom, 0, 1.2, -.11); bo.rotation.y = Math.PI / 2; g.add(bo);
  /* Waschstuhl davor */
  const st = ladM(H, '#e04a8a', .5); g.add(ladBox(H, .5, .45, .5, st, 0, .225, .55)); g.add(ladBox(H, .5, .1, .5, st, 0, .5, .55)); const ru = ladBox(H, .5, .5, .1, st, 0, .78, .32); ru.rotation.x = -.35; g.add(ru);
  return g; }

BUEHNEN.friseur = {
  titel: 'Friseursalon mit zwei Friseurstühlen, Spiegeln, Waschbecken und Wartebank',
  plaetze: { 1: 'neben dem linken Friseurstuhl', 2: 'auf dem linken Friseurstuhl (Figuren sitzen)', 3: 'mitten im Salon vorn', 4: 'vorn links', 5: 'vorn rechts', 6: 'an der Tür', 7: 'auf der Wartebank (Figuren sitzen)', 8: 'am Waschbecken', 9: 'neben dem rechten Friseurstuhl', 10: 'mitten im Salon' },
  tuer: 'Die Tür geht auf', aktion: 'Der Föhn bläst warme Luft',
  bauen(o){ const { H, T, z } = neueBuehne('friseur', o, { pos: [0, 1.7, 8.6], ziel: [0, 1.15, 0] }); const s = z.szene, M = (c, r, e) => ladM(H, c, r, e);
    innenRaum(H, z, o, { b: 9.6, t: 8, h: 3.3, wand: '#cfe6ea', sockel: '#2a2a30', boden: 'fliesen', bodenFarbe: '#f4f4f0', lampen: [[-1.6, -1.4], [1.6, -1.4], [0, 1.6]], lampe: '#e05a9a' });
    const strM = ladStrasseM(H, o.zeit);
    /* Schachbrett-Boden */
    const fl = []; for(let i = 0; i < 20; i++) for(let k = 0; k < 26; k++){ if((i + k) % 2) fl.push([-4.8 + i * .5, -4 + k * .5, -4.3 + i * .5, -3.5 + k * .5]); }
    s.add(ladFelder(H, fl, .004, M('#8a7aaa', .6)));
    /* Rückwand: rosa Streifen hinter den Spiegeln */
    s.add(ladBox(H, 4.4, 2.2, .01, M('#f4c8dc', .9), -.75, 1.6, -3.99));
    /* Regal mit Flaschen links */
    const rg = new T.Group(); rg.position.set(-3.75, 0, -3.8); s.add(rg); const rh = M('#f4f4f0', .6);
    [-1, 1].forEach(k => rg.add(ladBox(H, .05, 2.2, .35, rh, k * .6, 1.1, 0))); [.05, .6, 1.15, 1.7, 2.2].forEach(y => rg.add(ladBox(H, 1.25, .04, .35, rh, 0, y, 0)));
    const ff = ['#e04a8a', '#5a8ae0', '#ffd030', '#3a9a9a', '#8a4ab8', '#f28a1e', '#ffffff', '#3a9a5a'];
    [.62, 1.17, 1.72].forEach((y, r) => { for(let i = 0; i < 7; i++){ const f = ladFlasche(H, ff[(i + r * 3) % 8], .16 + ((i + r) % 3) * .05, i % 3 === 1); f.position.set(-.48 + i * .16, y + .02, 0); rg.add(f); } });
    [0, 1, 2].forEach(i => rg.add(ladBox(H, .5, .08, .3, M(['#e04a8a', '#ffffff', '#5a8ae0'][i], .9), -.2, .11 + i * .08, 0)));
    const pf = dingPflanze(H, true); pf.position.set(.3, .07, 0); pf.scale.setScalar(.7); rg.add(pf);
    /* zwei Spiegelplätze mit Ablage, Stühlen und Friseurwagen */
    const stuehle = [];
    [[-1.9, '#2a2a30'], [.4, '#e04a8a']].forEach(([xx, c], i) => { const sp = ladSpiegel(H, 1.1, 1.5, '#ffffff', true); sp.position.set(xx, 1.75, -3.96); s.add(sp);
      s.add(ladBox(H, 1.3, .05, .32, M('#ffffff', .5), xx, .95, -3.82)); s.add(ladBox(H, 1.3, .12, .3, M('#2a2a30', .5), xx, .87, -3.83));
      [[-.45, 0], [-.3, 1], [.35, 2], [.48, 3]].forEach(([dx, k]) => { const f = ladFlasche(H, ff[(k + i * 2) % 8], .14 + (k % 2) * .06, k % 2 === 0); f.position.set(xx + dx, .975, -3.82); s.add(f); });
      const bu = ladBuerste(H, i ? '#5a8ae0' : '#8a4ab8'); bu.position.set(xx + .05, .975, -3.78); bu.rotation.y = 1.2; s.add(bu);
      const st = ladFriseurstuhl(H, c); st.position.set(xx, 0, -2.75); st.rotation.y = i ? -.25 : .25; s.add(st); stuehle.push(st); });
    /* Haare auf dem Boden unter dem linken Stuhl */
    for(let i = 0; i < 14; i++){ const h = ladBox(H, .1, .008, .012, M(i % 2 ? '#6a3a1e' : '#c8902a', .8), -1.9 + Math.cos(i * 2.3) * (.4 + (i % 4) * .08), .01, -2.55 + Math.sin(i * 2.3) * .35); h.rotation.y = i * 1.3; h.castShadow = false; s.add(h); }
    /* Friseurwagen zwischen den Stühlen */
    const wg = new T.Group(); wg.position.set(-.75, 0, -3.3); s.add(wg); const wm = M('#3a9a9a', .5);
    [.15, .45, .75].forEach(y => wg.add(ladBox(H, .4, .04, .32, wm, 0, y, 0))); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { wg.add(ladZyl(H, .012, .012, .75, M('#d8dce0', .2, { metalness: .7 }), a * .18, .45, b * .14, 6)); wg.add(ladKug(H, .03, M('#2a2a30', .5), a * .18, .03, b * .14)); });
    [['#e04a8a', -.1], ['#ffd030', 0], ['#5a8ae0', .1]].forEach(([c, x]) => { const w = ladZyl(H, .025, .025, .08, M(c, .5), x, .82, .05, 10); w.rotation.z = Math.PI / 2; wg.add(w); });
    const b2 = ladBuerste(H, '#e04a8a'); b2.position.set(.08, .77, -.06); wg.add(b2); const f2 = ladFlasche(H, '#3a9a9a', .15, true); f2.position.set(-.1, .47, 0); wg.add(f2);
    /* Föhn an der Wand (mit Halter und Kabel) zwischen den Spiegeln */
    const halter = new T.Group(); halter.position.set(-2.85, 1.55, -3.95); s.add(halter); halter.add(ladBox(H, .14, .2, .04, M('#2a2a30', .5), 0, 0, 0)); const hr = ladRing(H, .06, .012, 0, M('#2a2a30', .5), 0, .05, .08); hr.rotation.x = Math.PI / 2; halter.add(hr);
    const foehn = ladFoehn(H, '#ffd030'); foehn.scale.setScalar(1.3); const fg = new T.Group(); fg.position.set(-2.85, 1.6, -3.87); s.add(fg); fg.add(foehn); foehn.rotation.order = 'YXZ'; foehn.rotation.x = Math.PI / 2;
    for(let i = 0; i < 6; i++){ const kb = ladRing(H, .03, .006, 0, M('#2a2a30', .5), -2.85, 1.38 - i * .04, -3.9); kb.rotation.y = Math.PI / 2; s.add(kb); }
    /* Luftwirbel (für die Aktion) */
    const luftM = ladOhne(H.farbe('#7ac8f0', .9, { transparent: true, opacity: .85 })), luft = [];
    for(let i = 0; i < 7; i++){ const r = ladRing(H, .07, .02, Math.PI * 1.6, luftM, 0, 0, 0); r.castShadow = false; r.visible = false; s.add(r); luft.push(r); }
    const flusen = []; for(let i = 0; i < 10; i++){ const h = ladBox(H, .08, .01, .012, M(i % 2 ? '#6a3a1e' : '#c8902a', .8), 0, 0, 0); h.castShadow = false; h.visible = false; s.add(h); flusen.push(h); }
    /* Waschbecken rechts hinten mit Handtüchern darüber */
    const wb = ladWaschbecken(H); wb.position.set(2.35, 0, -3.65); s.add(wb);
    s.add(ladBox(H, 1.0, .04, .3, M('#ffffff', .5), 2.35, 2.05, -3.85)); ['#e04a8a', '#ffffff', '#3a9a9a', '#ffd030'].forEach((c, i) => s.add(ladBox(H, .36, .07, .26, M(c, .95), 2.15 + (i % 2) * .4, 2.11 + Math.floor(i / 2) * .07, -3.85)));
    const bild = dingBild(H, .7, .7, (c, b, h) => { c.fillStyle = '#fff6ea'; c.fillRect(0, 0, b, h); c.fillStyle = '#f3c9a4'; c.beginPath(); c.arc(b * .5, h * .56, 60, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c8602a'; for(let i = 0; i < 9; i++){ c.beginPath(); c.arc(b * .5 + Math.cos(Math.PI + i * Math.PI / 8) * 64, h * .52 + Math.sin(Math.PI + i * Math.PI / 8) * 64, 26, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = '#2a2a30'; c.beginPath(); c.arc(b * .43, h * .58, 7, 0, Math.PI * 2); c.arc(b * .57, h * .58, 7, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#d8402a'; c.lineWidth = 5; c.beginPath(); c.arc(b * .5, h * .64, 22, .3, Math.PI - .3); c.stroke(); });
    bild.position.set(1.9, 2.7, -3.95); s.add(bild); const uhr = dingUhr(H); uhr.position.set(-3.75, 2.8, -3.95); uhr.scale.setScalar(.8); s.add(uhr);
    /* Tür rechts hinten */
    const tuer = ladTuer(H, s, 3.85, -4.0, '#e04a8a', 'rechts', strM, false); z.tueren = [{ o: tuer, auf: 1.3 }];
    /* Wartebank links vorn mit Zeitschriften, Tischchen, Pflanze */
    const bank = new T.Group(); bank.position.set(-2.6, 0, -.5); s.add(bank); const bm = M('#3a9a9a', .6);
    bank.add(ladBox(H, 1.2, .06, .45, M('#f4f4f0', .5), 0, .36, 0)); bank.add(ladBox(H, 1.16, .09, .42, bm, 0, .43, 0)); bank.add(ladBox(H, 1.16, .34, .08, bm, 0, .64, -.2));
    [-1, 1].forEach(k => [-1, 1].forEach(q => bank.add(ladZyl(H, .02, .02, .34, M('#2a2a30', .5), k * .54, .17, q * .17, 6))));
    const ztM = ['#e04a8a', '#ffd030', '#5a8ae0'];
    const tisch = new T.Group(); tisch.position.set(-1.5, 0, -.45); s.add(tisch); tisch.add(ladZyl(H, .25, .25, .03, M('#f4f4f0', .4), 0, .45, 0, 20)); tisch.add(ladZyl(H, .02, .02, .45, M('#2a2a30', .5), 0, .225, 0, 8)); tisch.add(ladZyl(H, .16, .18, .02, M('#2a2a30', .5), 0, .01, 0, 16));
    ztM.forEach((c, i) => { const zs = ladBox(H, .2, .012, .27, M(c, .6), (i - 1) * .04, .472 + i * .013, (i % 2) * .03); zs.rotation.y = i * .35 - .3; tisch.add(zs); });
    const zs2 = ladBox(H, .2, .012, .27, M('#3a9a5a', .6), .38, .48, .05); zs2.rotation.y = .4; bank.add(zs2);
    const pf2 = dingPflanze(H, true); pf2.position.set(-4.25, 0, -2.9); s.add(pf2);
    const tep = dingTeppich(H, 1.8, .8, '#e04a8a', '#ffffff'); tep.position.set(-2.4, 0, .15); s.add(tep);
    /* Aktion: Föhn kommt aus dem Halter, zeigt auf den linken Stuhl und bläst Luftwirbel */
    const ziel = new T.Vector3(-1.95, 1.3, -2.75);
    z.aktion = v => { const a = Math.min(1, v / .3); fg.position.set(-2.85 + .15 * a, 1.6 - .05 * a, -3.87 + .75 * a); const d = ziel.clone().sub(fg.position);
      foehn.rotation.set(Math.PI / 2 * (1 - a), Math.atan2(d.x, d.z) * a, 0); foehn.rotation.x += -Math.atan2(d.y, Math.hypot(d.x, d.z)) * a;
      const nozzle = fg.position.clone(); luft.forEach((r, i) => { const t = ((v - .3) / .7 * 2.2 + i / 7) % 1, an = v > .3 && i < 1 + (v - .3) * 16; r.visible = an; if(!an) return;
        r.position.copy(nozzle).addScaledVector(d, .12 + t * .75); r.position.y += Math.sin(t * 6 + i) * .04; r.lookAt(fg.position); r.rotation.z = t * 4 + i; r.scale.setScalar(1 + t * 2.4); });
      flusen.forEach((h, i) => { const t = Math.max(0, Math.min(1, (v - .45) / .55)); h.visible = t > 0; const w = i * .63 + t * 5; h.position.set(ziel.x + Math.cos(w) * (.25 + t * .3), .02 + t * (.3 + (i % 4) * .2), ziel.z + .2 + Math.sin(w) * (.25 + t * .3)); h.rotation.set(w, w * .7, 0); }); };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.05, -2.45, -.2); P(2, -1.9, -2.72, .25, .42); P(3, .2, 3.6, 0); P(4, -1.15, 4.4, .3); P(5, 1.15, 4.4, -.3);
    P(6, 3.5, -2.75, -.4); P(7, -2.6, -.4, .2, .34); P(8, 1.75, -2.5, -.3); P(9, 1.25, -2.4, -.2); P(10, -.1, .4, 0);
    return z; }
};

/* ===================== TEILE: Bäckerei, Blumenladen, Friseur ===================== */
TEILE.torte = { art: 'ding', text: 'Torte mit Erdbeeren und Sahne', bauen: H => { const T = H.T, g = new T.Group(); g.add(ladZyl(H, .05, .09, .12, ladM(H, '#ffffff', .3), 0, .06, 0, 16)); const t = ladTorte(H); t.position.y = .12; g.add(t); g.scale.setScalar(1.6); return g; } };
TEILE.brezel = { art: 'ding', text: 'große Brezel auf einem Holzständer', bauen: H => { const T = H.T, g = new T.Group(), holz = ladM(H, '#a8703a', .8); g.add(ladBox(H, .2, .02, .1, holz, 0, .01, 0)); g.add(ladBox(H, .02, .12, .02, holz, 0, .07, -.02)); const b = ladBrezel(H); b.position.y = .03; g.add(b); g.scale.setScalar(2); return g; } };
TEILE.broetchenkorb = { art: 'ding', text: 'Korb mit frischen Brötchen', bauen: H => { const g = ladKorb(H, .2); g.scale.setScalar(1.5); return g; } };
TEILE.brote = { art: 'ding', text: 'Stapel aus drei verschiedenen Broten', bauen: H => { const T = H.T, g = new T.Group(); g.add(ladBox(H, .6, .03, .34, ladM(H, '#c8945a', .7), 0, .015, 0));
  const a = ladKastenbrot(H, '#6a3a1a'); a.position.set(-.12, .03, -.05); g.add(a); const b = ladBrotRund(H, '#d8a050', .12); b.position.set(.15, .03, .03); g.add(b); const c = ladBrotLang(H, '#e0a85a'); c.position.set(0, .14, .02); c.rotation.y = .3; g.add(c); g.scale.setScalar(1.6); return g; } };
TEILE.blumenstrauss = { art: 'ding', text: 'großer bunter Blumenstrauß in Papier', bauen: H => { const g = ladStrauss(H, '#f4b8c8'); g.scale.setScalar(1.3); return g; } };
TEILE.sonnenblume = { art: 'ding', text: 'eine große Sonnenblume im Topf', bauen: H => { const T = H.T, g = new T.Group(); g.add(ladZyl(H, .14, .11, .24, ladM(H, '#c8643a', .8), 0, .12, 0, 16)); g.add(ladZyl(H, .13, .13, .01, ladM(H, '#5a3a22', .9), 0, .24, 0, 14));
  const b = ladBlume(H, 'sonne', '#ffc820', 1.2); b.position.y = .24; b.scale.setScalar(1.25); g.add(b); return g; } };
TEILE.blumentopf = { art: 'ding', text: 'Topfpflanze mit roten Blüten', bauen: H => { const g = ladTopf(H, 'bluete', '#e0283a', '#3a7ac8'); g.scale.setScalar(1.6); return g; } };
TEILE.giesskanne = { art: 'ding', text: 'grüne Gießkanne', bauen: H => { const g = new H.T.Group(), k = ladGiesskanne(H, '#3a9a5a'); k.rotation.y = Math.PI / 2 - .3; g.add(k); g.scale.setScalar(1.4); return g; } };
TEILE.foehn = { art: 'ding', text: 'Föhn', aktion: 'Der Föhn bläst warme Luft', bauen: H => { const T = H.T, g = new T.Group(), f = ladFoehn(H, '#e04a8a'); f.position.y = .2; f.rotation.x = -.2; g.add(f); g.scale.setScalar(1.8);
  const lm = ladOhne(H.farbe('#7ac8f0', .9, { transparent: true, opacity: .85 })), ringe = []; for(let i = 0; i < 4; i++){ const r = ladRing(H, .05, .01, Math.PI * 1.6, lm, 0, 0, 0); r.castShadow = false; r.visible = false; g.add(r); ringe.push(r); }
  g.userData.aktion = v => { ringe.forEach((r, i) => { const t = (v * 2 + i / 4) % 1; r.visible = v > .05 && i < 1 + v * 6; r.position.set(0, .2 + .04 + t * .05, .2 + t * .45); r.rotation.z = t * 5 + i; r.scale.setScalar(.6 + t * 1.8); }); }; return g; } };
TEILE.haarbuerste = { art: 'ding', text: 'Haarbürste', bauen: H => { const g = ladBuerste(H, '#8a4ab8'); g.scale.setScalar(2.6); return g; } };
TEILE.friseurstuhl = { art: 'ding', text: 'Friseurstuhl', bauen: H => ladFriseurstuhl(H, '#e04a8a') };
TEILE.spiegel = { art: 'ding', text: 'großer Standspiegel', bauen: H => { const T = H.T, g = new T.Group(), sp = ladSpiegel(H, .6, 1.4, '#d8b84a', false); sp.position.y = .95; sp.rotation.x = -.08; g.add(sp);
  const fuss = ladM(H, '#d8b84a', .4, { metalness: .4 }); [-1, 1].forEach(k => { g.add(ladBox(H, .05, .05, .5, fuss, k * .3, .025, -.05)); g.add(ladBox(H, .04, .4, .04, fuss, k * .3, .2, -.12)); }); return g; } };

/* ===================== BÜHNEN: GARTEN UND BAUERNHOF =====================
   garten: Gemüsegarten hinter dem Haus (Beete mit Tomaten, Paprika, Gurken, Salat; Terrasse mit Tisch an der Hauswand,
   Gartenhaus, Holzzaun mit Gartentor, Hecke, Obstbaum, Kompost, Schlauch; dahinter der Waldrand).
   bauernhof: Hof mit roter Scheune (großes Tor), Wohnhaus, Traktor, Misthaufen, Heuballen, Hühnerstall, Wassertrog,
   Weide mit Holzzaun dahinter; im Winter ein großer Schneehaufen.
   Alle Hilfsfunktionen dieser Datei beginnen mit lnd. */

/* ---------- kleine Helfer ---------- */
function lndKugelGeo(H){ if(!H.lndKugel) H.lndKugel = new H.T.SphereGeometry(1, 14, 10); return H.lndKugel; }
function lndK(H, mat, r, x, y, z, sx, sy, sz){ const m = H.netz(lndKugelGeo(H), mat, x, y, z); m.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); return m; }
function lndBox(H, mat, b, h, t, x, y, z){ return H.netz(new H.T.BoxGeometry(b, h, t), mat, x, y, z); }
function lndStab(H, mat, r, a, b){ const T = H.T, v1 = new T.Vector3(a[0], a[1], a[2]), d = new T.Vector3(b[0], b[1], b[2]).sub(v1);
  const m = H.netz(new T.CylinderGeometry(r, r, d.length(), 8), mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; }
/* Stoffe einmal anlegen und wiederverwenden */
function lndStoffe(H){ if(!H.lndM){ const c = {}; H.lndM = (f, r) => { const k = f + '|' + (r === undefined ? .8 : r); return c[k] || (c[k] = H.farbe(f, r === undefined ? .8 : r)); }; } return H.lndM; }
function lndLeuchte(H, o, farbe){ const T = H.T, w = o.zeit === 'nacht' ? 1.5 : (o.zeit === 'abend' ? .6 : 0);
  const m = H.farbe(farbe || '#9cc8e4', .25, { emissive: new T.Color('#ffc66a'), emissiveIntensity: w }); m.name = 'fenster'; return m; }
/* Satteldach: First entlang z, Breite b, Tiefe t, Höhe h; steht auf y = 0 (auf die Wandoberkante setzen) */
function lndDach(H, b, t, h, mat, schnee){ const T = H.T, g = new T.Group(), hb = b / 2 + .3, L = Math.hypot(hb, h) + .12, a = Math.atan2(h, hb);
  [-1, 1].forEach(s => { const d = lndBox(H, mat, L, .14, t + .5, s * hb / 2, h / 2, 0); d.rotation.z = -s * a; g.add(d);
    if(schnee){ const w = lndBox(H, schnee, L * .97, .1, t + .44, s * hb / 2 + s * Math.sin(a) * .11, h / 2 + Math.cos(a) * .11, 0); w.rotation.z = -s * a; g.add(w); } });
  return g; }
function lndGiebel(H, b, h, t, mat){ const T = H.T, s = new T.Shape(); s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(0, h); s.lineTo(-b / 2, 0);
  const geo = new T.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); geo.translate(0, 0, -t / 2); return H.netz(geo, mat, 0, 0, 0); }
/* Fenster mit Rahmen und Sprossen, zeigt nach +z */
function lndFenster(H, glas, rahmen, b, h, laden){ const T = H.T, g = new T.Group();
  g.add(lndBox(H, rahmen, b + .14, h + .14, .05, 0, 0, 0)); g.add(lndBox(H, glas, b, h, .05, 0, 0, .02));
  g.add(lndBox(H, rahmen, .05, h, .07, 0, 0, .03)); g.add(lndBox(H, rahmen, b, .05, .07, 0, 0, .03));
  if(laden) [-1, 1].forEach(s => g.add(lndBox(H, laden, b * .5, h + .1, .04, s * (b * .75 + .1), 0, .02)));
  return g; }
/* Bretter-Textur (senkrechte Planken) */
function lndPlanken(H, grund, linie, n){ return H.leinwand(256, 256, (c, b, h) => { c.fillStyle = grund; c.fillRect(0, 0, b, h);
  for(let i = 0; i < n; i++){ c.fillStyle = 'rgba(0,0,0,' + (.03 + (i % 3) * .025) + ')'; c.fillRect(i * b / n, 0, b / n, h); c.fillStyle = linie; c.fillRect(i * b / n, 0, 3, h); } }); }

/* ---------- Bäume im Hintergrund (wenige Netze) ---------- */
function lndBaumFern(H, x, zz, h, j, M, tanne){ const T = H.T, g = new T.Group(); g.position.set(x, 0, zz); const stamm = M('#6a4a32', .9);
  if(tanne){ g.add(H.netz(new T.CylinderGeometry(.12, .2, h * .3, 8), stamm, 0, h * .15, 0)); const gruen = M('#2f5a2e', .85), weiss = j.schnee ? M('#f4f8fc', .9) : null;
    [0, 1, 2].forEach(i => { const r = h * (.3 - i * .075), hh = h * .42, y = h * (.18 + i * .22); g.add(H.netz(new T.ConeGeometry(r, hh, 10), gruen, 0, y + hh / 2, 0));
      if(weiss) g.add(H.netz(new T.ConeGeometry(r * .62, hh * .5, 10), weiss, 0, y + hh * .76, 0)); }); return g; }
  g.add(H.netz(new T.CylinderGeometry(.13, .22, h * .55, 8), stamm, 0, h * .275, 0));
  if(j.laub){ [[0, .7, 0, .3], [-.2, .58, .1, .24], [.22, .56, -.05, .25]].forEach(([dx, dy, dz, r], i) => g.add(lndK(H, M(j.laub[(i + Math.abs(Math.round(x))) % j.laub.length], .85), h * r, dx * h, dy * h, dz * h))); }
  else for(let i = 0; i < 5; i++){ const a = i * 1.26, ast = H.netz(new T.CylinderGeometry(.03, .07, h * .35, 5), stamm, Math.cos(a) * h * .08, h * .62, Math.sin(a) * h * .08); ast.rotation.z = Math.cos(a) * -.7; ast.rotation.x = Math.sin(a) * .7; g.add(ast); }
  return g; }
function lndHuegel(H, j, szene, liste){ const T = H.T; liste.forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(j.schnee ? '#e4ecf4' : '#6a9650', 1), x, -2, zz, false); h.scale.y = .32; szene.add(h); }); }

/* ---------- Gemüse ---------- */
/* Tomaten: von grün über orange nach rot; jede Tomate hat ihren Versatz (reift früher oder später) */
function lndReifen(T, liste, v){ if(!liste.lndFarben) liste.lndFarben = new Map();
  liste.forEach(m => { const mat = m.material; let f = liste.lndFarben.get(mat);
    if(!f){ const umr = c => { const k = new T.Color(c); if(mat.isMeshToonMaterial) k.multiplyScalar(1.12).convertSRGBToLinear(); return k; };
      f = { gruen: mat.color.clone(), orange: umr('#f0a030'), rot: umr('#e0301e') }; liste.lndFarben.set(mat, f); }
    const w = Math.min(1, Math.max(0, (v - m.userData.lndVersatz) / (1 - m.userData.lndVersatz)));
    if(w < .5) mat.color.copy(f.gruen).lerp(f.orange, w * 2); else mat.color.copy(f.orange).lerp(f.rot, w * 2 - 1); });
  liste.forEach(m => { const s = .85 + .15 * Math.min(1, v * 1.5); m.scale.setScalar(m.userData.lndR * s); }); }
/* Tomatenpflanze am Stab; liste sammelt die Tomaten (für die Aktion) */
function lndTomatenpflanze(H, liste, gross){ const T = H.T, g = new T.Group(), s = gross || 1, M = lndStoffe(H), blatt = M('#2f7a2a', .75), blatt2 = M('#4a9638', .75), stab = M('#a8804a', .85);
  g.add(lndBox(H, stab, .03, 1.45 * s, .03, .06, .72 * s, -.04));
  g.add(H.netz(new T.CylinderGeometry(.015, .022, 1.2 * s, 6), M('#4e8a30', .8), 0, .6 * s, 0));
  [[-.12, .24, .02, .15, .3], [.13, .34, -.03, .14, -.5], [-.15, .5, -.04, .14, .6], [.14, .62, .03, .13, -.2], [-.1, .76, .05, .13, .4], [.15, .9, -.02, .12, -.6], [-.12, 1.04, 0, .12, .2], [.1, 1.16, .04, .1, -.3], [-.03, 1.3, 0, .09, 0], [0, .42, -.12, .12, 1], [.02, .84, -.13, .11, -1]].forEach(([x, y, zz, r, d], i) => {
    const b = lndK(H, i % 3 ? blatt : blatt2, r * s, x * s, y * s, zz * s, 1.6, .5, 1); b.rotation.set(d * .5, d, x * 2.2); g.add(b);
    if(i < 8) g.add(lndStab(H, M('#4e8a30', .8), .012 * s, [0, (y - .06) * s, 0], [x * .8 * s, y * s, zz * .8 * s])); });
  /* Bindestellen am Stab */
  [.45, .85].forEach(y => g.add(H.netz(new T.TorusGeometry(.035, .008, 4, 10), M('#e8d8a0', .9), .045, y * s, -.03).rotateX(Math.PI / 2)));
  /* Tomaten in zwei Rispen; je Rispe ein eigener Stoff, damit eine Rispe früher reif wird */
  [[.16, .48, .16, 0], [-.15, .8, .15, .35], [.12, 1.0, .14, .6]].forEach(([x, y, zz, vs], k) => { const mat = H.farbe('#a8d048', .35);
    [[0, 0, 0], [.07, -.05, .02], [-.06, -.06, .03], [.01, -.11, .04]].forEach(([dx, dy, dz]) => { const r = .058 * s;
      const t = H.netz(lndKugelGeo(H), mat, (x + dx) * s, (y + dy) * s, (zz + dz) * s); t.scale.setScalar(r); t.userData.lndR = r; t.userData.lndVersatz = vs + (dx > 0 ? .08 : 0); liste.push(t); g.add(t); });
    g.add(lndK(H, M('#4e8a30', .8), .02 * s, x * s, (y + .05) * s, zz * s, 1, 2, 1)); });
  return g; }
function lndPaprika(H, M){ const T = H.T, g = new T.Group(); g.add(lndK(H, M('#3f8a34', .75), .22, 0, .3, 0, 1, .9, 1)); g.add(lndK(H, M('#55a040', .75), .16, .1, .45, -.05));
  [['#e0301e', .14, .22, .14], ['#f0c020', -.15, .2, .1], ['#e0301e', .02, .16, .2]].forEach(([f, x, y, zz]) => g.add(lndK(H, M(f, .35), .065, x, y, zz, 1, 1.4, 1))); return g; }
function lndGurken(H, M){ const T = H.T, g = new T.Group(), blatt = M('#3f8a34', .75), gurke = M('#3a7a2a', .5);
  for(let i = 0; i < 6; i++){ const a = i * 1.05; g.add(lndK(H, i % 2 ? blatt : M('#55a040', .75), .16, Math.cos(a) * .25, .1, Math.sin(a) * .2, 1.2, .45, 1)); }
  [[.18, .05, .22, .5], [-.2, .05, .16, -.4], [.02, .05, -.25, 1.2]].forEach(([x, y, zz, d]) => { const k = H.netz(new T.CylinderGeometry(.04, .04, .28, 8), gurke, x, y, zz); k.rotation.z = Math.PI / 2; k.rotation.y = d; g.add(k); });
  return g; }
function lndSalatkopf(H, M){ const T = H.T, g = new T.Group(); g.add(lndK(H, M('#9ad05a', .7), .14, 0, .09, 0, 1, .7, 1));
  for(let i = 0; i < 5; i++){ const a = i * 1.26; g.add(lndK(H, M('#7cbc48', .7), .1, Math.cos(a) * .11, .06, Math.sin(a) * .11, 1.2, .5, 1.2)); } return g; }
function lndKrautTopf(H, M, farbe){ const T = H.T, g = new T.Group(); g.add(H.netz(new T.CylinderGeometry(.13, .1, .22, 12), M('#c8643a', .85), 0, .11, 0));
  if(farbe) [[0, .3, 0], [.06, .26, .04], [-.06, .27, -.02]].forEach(([x, y, zz]) => g.add(lndK(H, M(farbe, .8), .09, x, y, zz, 1, 1.3, 1))); return g; }
/* Hochbeet mit Brettern und Erde */
function lndBeet(H, M, b, t, schnee){ const T = H.T, g = new T.Group(), holz = M('#9a6a3e', .85), erde = M('#5a3e28', 1);
  [-1, 1].forEach(s => { g.add(lndBox(H, holz, b, .3, .06, 0, .15, s * (t / 2 - .03))); g.add(lndBox(H, holz, .06, .3, t, s * (b / 2 - .03), .15, 0)); });
  g.add(lndBox(H, erde, b - .1, .24, t - .1, 0, .12, 0));
  if(schnee) g.add(lndK(H, schnee, 1, 0, .26, 0, b / 2 - .02, .12, t / 2 - .02));
  return g; }
/* Lattenzaun entlang x, Mitte bei x = 0, Latten zeigen nach +z */
function lndZaun(H, laenge, farbe){ const T = H.T, g = new T.Group(), M = lndStoffe(H), m = M(farbe || '#d8b07a', .8), dk = M('#8a6038', .85), w = .09, h = 1.0, s = new T.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - .07); s.lineTo(0, h); s.lineTo(-w / 2, h - .07); s.lineTo(-w / 2, 0);
  const latte = new T.ExtrudeGeometry(s, { depth: .025, bevelEnabled: false });
  const n = Math.max(2, Math.round(laenge / .17)); for(let i = 0; i < n; i++) g.add(H.netz(latte, m, -laenge / 2 + (i + .5) * laenge / n, 0, .03));
  [.28, .72].forEach(y => g.add(lndBox(H, dk, laenge, .07, .03, 0, y, 0)));
  const pf = Math.max(1, Math.round(laenge / 2)); for(let i = 0; i <= pf; i++) g.add(lndBox(H, dk, .08, 1.05, .08, -laenge / 2 + i * laenge / pf, .525, -.05));
  return g; }
/* Hecke entlang x */
function lndHecke(H, M, laenge, hoehe, schnee){ const T = H.T, g = new T.Group(), gruen = M('#3a7230', .85), hell = M('#4a8a3a', .85);
  g.add(lndBox(H, gruen, laenge, hoehe * .8, .9, 0, hoehe * .4, 0));
  const n = Math.max(2, Math.round(laenge / .7)); for(let i = 0; i < n; i++){ const x = -laenge / 2 + (i + .5) * laenge / n;
    g.add(lndK(H, i % 2 ? gruen : hell, .5, x, hoehe * .8, 0, 1, .55, 1)); g.add(lndK(H, i % 2 ? hell : gruen, .38, x + .2, hoehe * .45, .32, 1, 1, .5));
    if(schnee) g.add(lndK(H, schnee, .44, x, hoehe * .8 + .14, 0, 1, .3, .95)); }
  return g; }

/* ---------- Teile: Gartentisch, Gartenzaun, Salatschüssel, Schubkarre ---------- */
function lndGartenstuhl(H, holz, dunkel){ const T = H.T, g = new T.Group();
  g.add(lndBox(H, holz, .44, .05, .42, 0, .45, 0));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lndBox(H, dunkel, .05, sz < 0 ? .95 : .45, .05, sx * .19, sz < 0 ? .475 : .225, sz * .18)));
  [.6, .74, .88].forEach(y => g.add(lndBox(H, holz, .44, .08, .03, 0, y, -.19))); return g; }
function lndGartentisch(H){ const T = H.T, g = new T.Group(), holz = H.farbe('#c08a52', .7), dunkel = H.farbe('#7a5230', .8);
  g.add(H.netz(new T.CylinderGeometry(.5, .5, .05, 28), holz, 0, .73, 0));
  g.add(H.netz(new T.CylinderGeometry(.04, .05, .7, 10), dunkel, 0, .35, 0));
  [0, Math.PI / 2].forEach(a => { const f = lndBox(H, dunkel, .7, .05, .06, 0, .03, 0); f.rotation.y = a; g.add(f); });
  [-1, 1].forEach(s => { const st = lndGartenstuhl(H, holz, dunkel); st.position.set(s * .82, 0, 0); st.rotation.y = -s * Math.PI / 2; g.add(st); });
  return g; }
function lndSalatschuessel(H){ const T = H.T, g = new T.Group(), M = lndStoffe(H);
  const schale = H.netz(new T.SphereGeometry(.18, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), H.farbe('#f4f4f0', .3, { side: T.DoubleSide }), 0, .18, 0); g.add(schale);
  g.add(H.netz(new T.CylinderGeometry(.07, .08, .02, 16), M('#f4f4f0', .3), 0, .01, 0));
  g.add(H.netz(new T.CylinderGeometry(.17, .17, .015, 24), M('#6aa83a', .8), 0, .16, 0));
  [[0, .19, 0], [.08, .18, .05], [-.08, .18, -.04], [-.05, .18, .08], [.06, .18, -.08], [.1, .17, 0]].forEach(([x, y, zz], i) => g.add(lndK(H, M(i % 2 ? '#8cc850' : '#5a9a34', .7), .06, x, y, zz, 1.2, .5, 1)));
  [[.05, .22, .02], [-.07, .21, .05], [0, .21, -.08]].forEach(([x, y, zz]) => g.add(lndK(H, M('#e0301e', .35), .035, x, y, zz)));
  [[-.02, .22, .07], [.09, .21, -.04]].forEach(([x, y, zz]) => { const s = H.netz(new T.CylinderGeometry(.03, .03, .012, 12), M('#d8eca0', .6), x, y, zz); s.rotation.x = .5; g.add(s); });
  [[-.09, .21, -.06], [.03, .22, .1]].forEach(([x, y, zz]) => g.add(lndBox(H, M('#f0c020', .4), .06, .015, .02, x, y, zz)));
  return g; }
function lndSchubkarre(H){ const T = H.T, g = new T.Group(), wanne = H.farbe('#d8442e', .45, { side: T.DoubleSide }), rohr = H.farbe('#4a4e54', .4, { metalness: .5 }), reifen = H.farbe('#222222', .85), felge = H.farbe('#e8c030', .4);
  const w = H.netz(new T.CylinderGeometry(.42, .3, .32, 4, 1, true), wanne, 0, .62, 0); w.rotation.y = Math.PI / 4; const wg = new T.Group(); wg.add(w); wg.scale.set(1.25, 1, .85); g.add(wg);
  g.add(lndBox(H, wanne, .52, .02, .36, 0, .465, 0));
  const rad = H.netz(new T.CylinderGeometry(.2, .2, .09, 20), reifen, .66, .2, 0); rad.rotation.x = Math.PI / 2; g.add(rad);
  const fe = H.netz(new T.CylinderGeometry(.1, .1, .1, 14), felge, .66, .2, 0); fe.rotation.x = Math.PI / 2; g.add(fe);
  [-1, 1].forEach(s => { g.add(lndStab(H, rohr, .02, [.66, .2, s * .07], [.25, .44, s * .2])); g.add(lndStab(H, rohr, .02, [.25, .44, s * .2], [-.85, .74, s * .26]));
    g.add(lndStab(H, rohr, .02, [-.3, .5, s * .21], [-.36, 0, s * .23])); g.add(lndStab(H, reifen, .03, [-.72, .705, s * .255], [-.92, .76, s * .265])); });
  return g; }
/* ---------- Teile: Traktor, Heuballen, Misthaufen, Hühnerstall, Wassertrog ---------- */
function lndTraktor(H){ const T = H.T, g = new T.Group(), gruen = H.farbe('#3c9a3a', .45), dunkel = H.farbe('#2a6e2a', .5), gelb = H.farbe('#f0c020', .45), reifen = H.farbe('#262626', .85), grau = H.farbe('#7a8088', .4, { metalness: .5 }), weiss = H.farbe('#f4f4f0', .5);
  const licht = H.farbe('#fff6d0', .2, { emissive: new T.Color('#ffe9a0'), emissiveIntensity: .3 }); licht.name = 'fenster';
  const rad = (r, b, x, zz, stollen) => { const w = new T.Group(); w.position.set(x, r, zz);
    const rf = H.netz(new T.CylinderGeometry(r, r, b, 26), reifen, 0, 0, 0); rf.rotation.x = Math.PI / 2; w.add(rf);
    const fe = H.netz(new T.CylinderGeometry(r * .56, r * .56, b + .02, 20), gelb, 0, 0, 0); fe.rotation.x = Math.PI / 2; w.add(fe);
    const nb = H.netz(new T.CylinderGeometry(r * .18, r * .18, b + .06, 12), grau, 0, 0, 0); nb.rotation.x = Math.PI / 2; w.add(nb);
    if(stollen) for(let i = 0; i < 14; i++){ const a = i / 14 * Math.PI * 2, s = lndBox(H, reifen, .09, .07, b * .92, Math.cos(a) * r, Math.sin(a) * r, 0); s.rotation.z = a; w.add(s); }
    g.add(w); };
  [-1, 1].forEach(s => { rad(.72, .42, -.6, s * .66, true); rad(.4, .26, 1.05, s * .5, false);
    const kf = H.netz(new T.CylinderGeometry(.82, .82, .48, 20, 1, true, Math.PI / 2, Math.PI), H.farbe('#3c9a3a', .45, { side: T.DoubleSide }), -.6, .74, s * .66); kf.rotation.x = Math.PI / 2; g.add(kf);
    g.add(lndK(H, licht, .085, 1.6, 1.42, s * .24, .6, 1, 1));
    g.add(H.netz(new T.CylinderGeometry(.11, .11, .04, 14), weiss, 1.58, 1.42, s * .24).rotateZ(Math.PI / 2)); });
  g.add(lndBox(H, dunkel, 2.3, .42, .62, .3, .72, 0));
  g.add(lndBox(H, gruen, 1.3, .62, .72, .85, 1.2, 0));
  const nase = H.netz(new T.CylinderGeometry(.36, .36, .72, 18), gruen, 1.5, 1.2, 0); nase.rotation.x = Math.PI / 2; nase.scale.set(.5, 1, 1); g.add(nase);
  [1.05, 1.17, 1.29].forEach(y => g.add(lndBox(H, grau, .04, .05, .42, 1.69, y, 0)));
  g.add(lndBox(H, gruen, 1.05, .4, 1.14, -.55, 1.05, 0));
  g.add(lndBox(H, H.farbe('#30302e', .7), .42, .1, .46, -.72, 1.32, 0)); g.add(lndBox(H, H.farbe('#30302e', .7), .08, .42, .46, -.92, 1.55, 0));
  g.add(lndStab(H, grau, .025, [-.05, 1.25, 0], [-.3, 1.65, 0])); const lr = H.netz(new T.TorusGeometry(.16, .022, 6, 18), H.farbe('#30302e', .6), -.3, 1.66, 0); lr.rotation.y = Math.PI / 2; lr.rotation.x = .5; g.add(lr);
  [[-1.08, -1], [-1.08, 1], [-.04, -1], [-.04, 1]].forEach(([x, s]) => g.add(lndStab(H, dunkel, .035, [x, 1.25, s * .52], [x, 2.34, s * .52])));
  g.add(lndBox(H, weiss, 1.3, .1, 1.24, -.56, 2.38, 0));
  const glas = new T.MeshStandardMaterial({ color: '#cfe8f4', transparent: true, opacity: .35, roughness: .1, side: T.DoubleSide }); glas.userData.ohneUmriss = true;
  g.add(H.netz(new T.BoxGeometry(.02, 1.0, 1.0), glas, -.04, 1.8, 0, false)); g.add(H.netz(new T.BoxGeometry(.02, .8, 1.0), glas, -1.08, 1.85, 0, false));
  g.add(H.netz(new T.CylinderGeometry(.05, .05, .75, 10), grau, 1.2, 1.85, .24)); g.add(H.netz(new T.CylinderGeometry(.065, .05, .06, 10), grau, 1.2, 2.25, .24));
  g.add(lndBox(H, grau, .3, .14, .3, -1.3, .55, 0)); g.add(lndBox(H, grau, .3, .04, .18, -.12, .42, .45));
  return g; }
function lndHeuStoffe(H){ if(H.lndHeu) return H.lndHeu; const seite = H.farbe('#ffffff', .9, { map: H.leinwand(256, 128, (c, w, h) => { c.fillStyle = '#d8b656'; c.fillRect(0, 0, w, h);
    for(let i = 0; i < 70; i++){ c.strokeStyle = i % 2 ? 'rgba(140,100,30,.4)' : 'rgba(255,240,170,.5)'; c.lineWidth = 2; const y = H.zufall() * h; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + (H.zufall() - .5) * 8); c.stroke(); }
    c.fillStyle = 'rgba(240,240,235,.8)'; [.2, .5, .8].forEach(v => c.fillRect(0, v * h - 3, w, 6)); }) });
  const ende = H.farbe('#ffffff', .9, { map: H.leinwand(256, 256, (c, w, h) => { c.fillStyle = '#d6b252'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,85,25,.55)'; c.lineWidth = 3; c.beginPath();
    for(let t = 0; t < 40 * Math.PI; t += .1){ const r = t / (40 * Math.PI) * 124; c.lineTo(128 + Math.cos(t) * r, 128 + Math.sin(t) * r); } c.stroke(); }) });
  seite.userData.bildBehalten = true; ende.userData.bildBehalten = true; H.lndHeu = [seite, ende, ende]; return H.lndHeu; }
function lndHeuballen(H, schnee){ const T = H.T, g = new T.Group(), r = .65, b = 1.2;
  const m = H.netz(new T.CylinderGeometry(r, r, b, 30), lndHeuStoffe(H), 0, r, 0); m.rotation.z = Math.PI / 2; g.add(m);
  if(schnee) g.add(lndK(H, schnee, 1, 0, r * 1.62, 0, b * .48, .22, r * .55));
  return g; }
function lndMisthaufen(H, cfg){ const T = H.T, g = new T.Group(), M = lndStoffe(H), winter = cfg && cfg.jahreszeit === 'winter', mist = M('#6b4a2c', .95), mist2 = M('#7d5a34', .95), stroh = M('#e0c060', .8), beton = M('#a8a49c', .9);
  g.add(lndBox(H, beton, 2.8, .1, 2.0, 0, .05, 0)); g.add(lndBox(H, beton, 2.8, .6, .15, 0, .3, -.95)); g.add(lndBox(H, beton, .15, .6, 2.0, -1.35, .3, 0));
  g.add(lndK(H, mist, 1, 0, .1, -.1, 1.15, .75, .8)); g.add(lndK(H, mist2, .55, -.6, .2, .3, 1, .8, 1)); g.add(lndK(H, mist2, .5, .58, .2, .22, 1, .85, 1));
  for(let i = 0; i < 16; i++){ const u = H.zufall() * Math.PI * 2, w = H.zufall() * 1.25; const s = lndBox(H, stroh, .26, .022, .04, 1.12 * Math.sin(w) * Math.cos(u), .1 + .74 * Math.cos(w), -.1 + .78 * Math.sin(w) * Math.sin(u));
    s.rotation.set(H.zufall() * .6, H.zufall() * 6.3, H.zufall() * .6); g.add(s); }
  if(winter) g.add(lndK(H, M('#f7fafd', .9), 1, 0, .22, -.1, 1.04, .66, .72));
  return g; }
function lndHuehnerstall(H, cfg){ const T = H.T, g = new T.Group(), M = lndStoffe(H), holz = H.farbe('#ffffff', .8, { map: lndPlanken(H, '#d9a560', 'rgba(110,70,30,.6)', 8) }), dunkel = M('#8a5a32', .85), dach = M('#c0442e', .7), loch = M('#2a1e16', 1), winter = cfg && cfg.jahreszeit === 'winter';
  holz.userData.bildBehalten = true;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lndBox(H, dunkel, .08, .5, .08, sx * .5, .25, sz * .34)));
  g.add(lndBox(H, holz, 1.1, .75, .8, 0, .875, 0));
  const gi = lndGiebel(H, 1.1, .45, .8, holz); gi.position.y = 1.25; g.add(gi);
  const d = lndDach(H, 1.1, .8, .45, dach, winter ? M('#f7fafd', .9) : null); d.position.y = 1.25; g.add(d);
  g.add(lndBox(H, loch, .26, .34, .02, -.22, .75, .405)); g.add(lndBox(H, dunkel, .34, .04, .04, -.22, .94, .41));
  const fen = H.netz(new T.CylinderGeometry(.11, .11, .03, 16), lndLeuchte(H, cfg || {}, '#bfe0f0'), .22, 1.0, .41); fen.rotation.x = Math.PI / 2; g.add(fen);
  const rf = H.netz(new T.TorusGeometry(.12, .02, 6, 16), dunkel, .22, 1.0, .42); g.add(rf);
  const rampe = new T.Group(); rampe.position.set(-.22, .3, .75); rampe.rotation.x = Math.atan2(.6, .7); g.add(rampe);
  rampe.add(lndBox(H, dunkel, .3, .03, .94, 0, 0, 0)); for(let i = 0; i < 5; i++) rampe.add(lndBox(H, dunkel, .3, .03, .03, 0, .025, -.36 + i * .18));
  g.add(lndBox(H, holz, .32, .36, .62, .71, .86, 0)); const deckel = lndBox(H, dach, .4, .04, .7, .73, 1.07, 0); deckel.rotation.z = -.35; g.add(deckel);
  return g; }
function lndWassertrog(H, cfg){ const T = H.T, g = new T.Group(), blech = H.farbe('#9aa6ae', .35, { metalness: .6 }), winter = cfg && cfg.jahreszeit === 'winter', b = 1.6, t = .52;
  [-1, 1].forEach(s => { g.add(lndBox(H, blech, b, .48, .04, 0, .36, s * t / 2)); g.add(lndBox(H, blech, .04, .48, t, s * b / 2, .36, 0)); g.add(lndBox(H, H.farbe('#6a7078', .5, { metalness: .4 }), .1, .12, t + .12, s * .6, .06, 0));
    const rand = H.netz(new T.CylinderGeometry(.025, .025, b, 8), blech, 0, .6, s * t / 2); rand.rotation.z = Math.PI / 2; g.add(rand); });
  g.add(lndBox(H, blech, b, .04, t, 0, .13, 0));
  g.add(lndBox(H, H.farbe(winter ? '#dceef8' : '#4a9ad0', .1), b - .06, .02, t - .06, 0, .5, 0));
  return g; }

/* ---------- Gebäude ---------- */
function lndGartenhaus(H, M, o, schnee){ const T = H.T, g = new T.Group(), b = 2.3, t = 2.0, wh = 2.1;
  const wand = H.farbe('#ffffff', .8, { map: lndPlanken(H, '#5f8fb0', 'rgba(30,50,70,.55)', 10) }); wand.userData.bildBehalten = true;
  g.add(lndBox(H, wand, b, wh, t, 0, wh / 2, 0)); const gi = lndGiebel(H, b, .9, t, wand); gi.position.y = wh; g.add(gi);
  const d = lndDach(H, b, t, .9, M('#4a4a52', .8), schnee); d.position.y = wh; g.add(d);
  const weiss = M('#f4f4f0', .6); g.add(lndBox(H, weiss, .9, 1.8, .04, -.45, .9, t / 2 + .01)); g.add(lndBox(H, M('#3f6f90', .7), .78, 1.7, .05, -.45, .87, t / 2 + .02)); g.add(lndK(H, M('#e8c040', .3), .035, -.15, .9, t / 2 + .06));
  const f = lndFenster(H, lndLeuchte(H, o), weiss, .55, .5); f.position.set(.6, 1.35, t / 2 + .02); g.add(f);
  g.add(lndBox(H, M('#9a6a3e', .85), .7, .14, .18, .6, 1.0, t / 2 + .1));
  if(!schnee) [-.18, 0, .18].forEach((x, i) => g.add(lndK(H, M(['#e8506a', '#f0c020', '#ffffff'][i], .6), .07, .6 + x, 1.12, t / 2 + .12)));
  [-1, 1].forEach(s => g.add(lndBox(H, weiss, .08, wh, .08, s * (b / 2 - .02), wh / 2, t / 2)));
  return g; }
function lndKompost(H, M, schnee){ const T = H.T, g = new T.Group(), holz = M('#8a6038', .9);
  [-1, 1].forEach(s => { for(let i = 0; i < 4; i++){ g.add(lndBox(H, holz, 1.3, .14, .04, 0, .12 + i * .2, s * .55)); g.add(lndBox(H, holz, .04, .14, 1.1, s * .65, .12 + i * .2, 0)); } });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(lndBox(H, M('#6a4a2a', .9), .07, .9, .07, sx * .65, .45, sz * .55)));
  g.add(lndK(H, M('#5a3e28', 1), .6, 0, .55, 0, 1, .4, .85));
  if(schnee) g.add(lndK(H, schnee, .6, 0, .65, 0, 1.05, .3, .9));
  else [[.2, .74, .1, '#7cb848'], [-.25, .72, -.1, '#d88a30'], [0, .76, -.2, '#9ad05a']].forEach(([x, y, zz, f]) => g.add(lndK(H, M(f, .8), .1, x, y, zz, 1.2, .5, 1)));
  return g; }
function lndScheune(H, M, o, schnee){ const T = H.T, g = new T.Group(), b = 7.4, t = 6, wh = 3.8, rh = 2.6, tb = 3.4, th = 3.2;
  const tex = lndPlanken(H, '#b83a2c', 'rgba(60,10,5,.5)', 8); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(2, 1);
  const rot = H.farbe('#ffffff', .85, { map: tex }); rot.userData.bildBehalten = true; const weiss = M('#f6f2ea', .6);
  g.add(lndBox(H, rot, b, wh, .2, 0, wh / 2, -t / 2 + .1));
  [-1, 1].forEach(s => { g.add(lndBox(H, rot, .2, wh, t, s * (b / 2 - .1), wh / 2, 0)); const w = (b - tb) / 2; g.add(lndBox(H, rot, w, wh, .2, s * (tb / 2 + w / 2), wh / 2, t / 2 - .1));
    g.add(lndBox(H, weiss, .22, wh, .24, s * (b / 2 - .05), wh / 2, t / 2 - .05)); g.add(lndBox(H, weiss, .16, th, .26, s * (tb / 2 + .06), th / 2, t / 2 - .05));
    const f = lndFenster(H, lndLeuchte(H, o), weiss, .7, .6); f.position.set(s * (tb / 2 + w / 2 + .05), 2.25, t / 2 + .01); g.add(f); });
  g.add(lndBox(H, rot, tb, wh - th, .2, 0, th + (wh - th) / 2, t / 2 - .1)); g.add(lndBox(H, weiss, tb + .4, .2, .26, 0, th + .08, t / 2 - .05));
  const gi = lndGiebel(H, b, rh, t, rot); gi.position.y = wh; g.add(gi);
  const d = lndDach(H, b, t, rh, M('#4e545c', .7), schnee); d.position.y = wh; g.add(d);
  /* Heuluke im Giebel */
  g.add(lndBox(H, weiss, 1.2, 1.0, .06, 0, wh + .8, t / 2 + .02)); g.add(lndBox(H, M('#8a2a20', .8), 1.0, .8, .07, 0, wh + .8, t / 2 + .03));
  [1, -1].forEach(s => { const x = lndBox(H, weiss, 1.18, .07, .08, 0, wh + .8, t / 2 + .05); x.rotation.z = s * .68; g.add(x); });
  /* innen: Stroh, Strohballen, Raufe, Lampe */
  g.add(lndBox(H, M('#e2c060', .95), b - .4, .06, t - .4, 0, .03, 0)); g.add(lndBox(H, M('#7a5232', .9), b - .5, wh, .05, 0, wh / 2, -t / 2 + .23));
  const ballen = M('#e8c860', .9); [[-1.2, .25, -2.2], [-.15, .25, -2.2], [.9, .25, -2.2], [-.7, .7, -2.2], [.4, .7, -2.2], [2.4, .25, -1.2], [2.4, .7, -1.2]].forEach(([x, y, zz]) => g.add(lndBox(H, ballen, 1.0, .44, .5, x, y, zz)));
  [[.3, -.6, .5], [-1.4, .4, .45], [1.2, .9, .4]].forEach(([x, zz, r]) => g.add(lndK(H, M('#ecd070', .95), r, x, .05, zz, 1.5, .5, 1.2)));
  g.add(lndBox(H, M('#8a5a32', .85), 2.4, .08, .1, -.2, 1.9, -2.6)); for(let i = 0; i < 9; i++) g.add(lndBox(H, M('#8a5a32', .85), .05, .8, .05, -1.3 + i * .27, 1.5, -2.55));
  const lampe = H.farbe('#fff2c8', .3, { emissive: new T.Color('#ffd27a'), emissiveIntensity: o.zeit === 'nacht' ? 1.6 : .5 }); lampe.name = 'fenster';
  g.add(H.netz(new T.CylinderGeometry(.008, .008, .5, 4), M('#333333', .5), 0, wh - .25, -.5)); g.add(lndK(H, lampe, .12, 0, wh - .55, -.5));
  /* Torflügel: Drehpunkt an der Angel */
  const fluegel = s => { const f = new T.Group(); f.position.set(s * tb / 2, 0, t / 2 + .06); const w = tb / 2, cx = -s * w / 2;
    f.add(lndBox(H, rot, w - .04, th - .06, .1, cx, th / 2, 0));
    [[th - .1], [.12], [th / 2]].forEach(([y]) => f.add(lndBox(H, weiss, w - .04, .13, .13, cx, y, .01)));
    [w / 2 - .09, -(w / 2 - .09)].forEach(dx => f.add(lndBox(H, weiss, .13, th - .06, .13, cx + dx, th / 2, .01)));
    [[th * .25], [th * .75]].forEach(([y]) => { const l = Math.hypot(w - .3, th / 2 - .2), x = lndBox(H, weiss, l, .11, .12, cx, y, .015); x.rotation.z = s * Math.atan2(th / 2 - .2, w - .3) * (y > th / 2 ? -1 : 1); f.add(x); });
    f.add(lndBox(H, M('#333333', .4), .06, .3, .06, cx - s * (w / 2 - .25), th / 2, .1));
    g.add(f); return f; };
  const links = fluegel(-1), rechts = fluegel(1);
  return { g, links, rechts }; }
function lndWohnhaus(H, M, o, schnee){ const T = H.T, g = new T.Group(), b = 6, t = 5, wh = 5.0, rh = 2.6, wand = M('#f3ead8', .85), rahmen = M('#ffffff', .6), laden = M('#3f7a4a', .7);
  g.add(lndBox(H, wand, b, wh, t, 0, wh / 2, 0)); g.add(lndBox(H, M('#9a8a7a', .9), b + .04, .5, t + .04, 0, .25, 0));
  const gi = lndGiebel(H, b, rh, t, wand); gi.position.y = wh; g.add(gi);
  const d = lndDach(H, b, t, rh, M('#9a3e2e', .75), schnee); d.position.y = wh; g.add(d);
  g.add(lndBox(H, M('#8a3a2a', .8), .5, 1.6, .5, 1.4, wh + 1.6, -.6));
  const glas = lndLeuchte(H, o);
  [-1.9, 1.9].forEach(x => { const f = lndFenster(H, glas, rahmen, .8, 1.0, laden); f.position.set(x, 1.6, t / 2 + .02); g.add(f); g.add(lndBox(H, M('#9a6a3e', .85), .9, .16, .2, x, 1.0, t / 2 + .12));
    if(!schnee) [-.25, 0, .25].forEach((dx, i) => g.add(lndK(H, M(['#e0505a', '#f0c020', '#e8709a'][i], .6), .08, x + dx, 1.14, t / 2 + .14))); });
  [-1.9, 0, 1.9].forEach(x => { const f = lndFenster(H, glas, rahmen, .8, .9, laden); f.position.set(x, 3.7, t / 2 + .02); g.add(f); });
  g.add(lndBox(H, rahmen, 1.2, 2.2, .05, 0, 1.25, t / 2 + .01)); g.add(lndBox(H, M('#7a4a2a', .7), 1.0, 2.05, .06, 0, 1.2, t / 2 + .02)); g.add(lndK(H, M('#e8c040', .3), .04, .3, 1.2, t / 2 + .07));
  g.add(lndBox(H, M('#a09a90', .9), 1.6, .15, .8, 0, .075, t / 2 + .4)); g.add(lndBox(H, M('#a09a90', .9), 1.4, .15, .5, 0, .2, t / 2 + .25));
  const vd = lndBox(H, M('#9a3e2e', .75), 1.6, .08, .7, 0, 2.55, t / 2 + .3); vd.rotation.x = .3; g.add(vd);
  const lampe = H.farbe('#fff2c8', .3, { emissive: new T.Color('#ffd27a'), emissiveIntensity: o.zeit === 'tag' ? .1 : 1.5 }); lampe.name = 'fenster'; g.add(lndK(H, lampe, .1, .85, 2.2, t / 2 + .1));
  return g; }

/* ===================== BÜHNE: GEMÜSEGARTEN ===================== */
BUEHNEN.garten = {
  titel: 'Gemüsegarten hinter dem Haus mit Beeten, Terrasse, Gartenhaus und Gartentor zum Waldrand',
  plaetze: { 1: 'am Gartentisch auf der Terrasse', 2: 'vor der Terrassentür', 3: 'am Tomatenbeet', 4: 'vorn links', 5: 'vorn rechts', 6: 'auf dem Rasen vor den Beeten', 7: 'am Gartentor (zum Waldrand)', 8: 'vor dem Gartenhaus', 9: 'unter dem Obstbaum', 10: 'vor der Hecke' },
  tuer: 'Die Terrassentür geht auf', aktion: 'Die Tomaten werden reif (von grün nach rot)',
  bauen(o){ const { H, T, z } = neueBuehne('garten', o, { pos: [.35, 2.6, 10.2], ziel: [.2, .6, -1.5] }); const szene = z.szene, j = jz(o), M = lndStoffe(H), schnee = j.schnee ? M('#f7fafd', .9) : null;
    const terr = (x, zz) => x > -3.25 && x < -.9 && zz > -3.8 && zz < 1.8;
    z.hoehe = (x, zz) => terr(x, zz) ? .15 : 0;
    szene.add(bodenFeld(H, 100, 60, (x, zz) => zz < -14 ? Math.min(2.5, (-14 - zz) * .1) : 0, () => H.zufall() < .5 ? j.gras : j.gras2));
    /* Hauswand links mit Terrassentür, Fenstern, Lampe und Dachrand */
    const wand = M('#f1e4c8', .9), sockel = M('#9a8a7a', .9), weiss = M('#ffffff', .6), hx = -3.35, tz0 = -.55, tz1 = .85, th = 2.25, wh = 4.6;
    szene.add(lndBox(H, wand, .3, wh, tz0 + 12, hx, wh / 2, (tz0 - 12) / 2)); szene.add(lndBox(H, wand, .3, wh, 8 - tz1, hx, wh / 2, (tz1 + 8) / 2));
    szene.add(lndBox(H, wand, .3, wh - th, tz1 - tz0, hx, th + (wh - th) / 2, (tz0 + tz1) / 2));
    szene.add(lndBox(H, sockel, .34, .4, tz0 + 12, hx, .2, (tz0 - 12) / 2)); szene.add(lndBox(H, sockel, .34, .4, 8 - tz1, hx, .2, (tz1 + 8) / 2));
    const innen = H.farbe('#5a4636', .9, { emissive: new T.Color('#ffb860'), emissiveIntensity: o.zeit === 'nacht' ? 1.0 : (o.zeit === 'abend' ? .4 : 0) }); innen.name = 'fenster';
    szene.add(lndBox(H, innen, .05, th, tz1 - tz0, hx - .5, th / 2, (tz0 + tz1) / 2));
    [tz0 - .06, tz1 + .06].forEach(zz => szene.add(lndBox(H, weiss, .36, th + .1, .12, hx + .02, th / 2, zz))); szene.add(lndBox(H, weiss, .36, .12, tz1 - tz0 + .24, hx + .02, th + .04, (tz0 + tz1) / 2));
    const glasM = new T.MeshStandardMaterial({ color: '#bfe0f0', transparent: true, opacity: .4, roughness: .1, side: T.DoubleSide }); glasM.userData.ohneUmriss = true;
    const tuer = new T.Group(); tuer.position.set(hx + .17, 0, tz0 + .02); szene.add(tuer); const tl = tz1 - tz0 - .04;
    [[.06, th / 2, .05, th], [tl - .05, th / 2, .1, th], [tl / 2, th - .05, tl, .1], [tl / 2, .06, tl, .12], [tl / 2, th * .45, tl, .06]].forEach(([zz, y, l, h]) => tuer.add(lndBox(H, weiss, .06, h, l, 0, y, zz)));
    tuer.add(H.netz(new T.BoxGeometry(.02, th - .2, tl - .14), glasM, 0, th / 2, tl / 2, false)); tuer.add(lndBox(H, M('#b8bcc2', .3), .06, .04, .14, .05, 1.05, tl - .2));
    [[-4.3, 1.5, 1.1, 1.2], [3.8, 1.5, 1.1, 1.2], [-4.3, 3.6, .9, .9], [.15, 3.6, .9, .9], [3.8, 3.6, .9, .9]].forEach(([zz, y, b, h]) => { const f = lndFenster(H, lndLeuchte(H, o), weiss, b, h, M('#4a7a9a', .7)); f.position.set(hx + .16, y, zz); f.rotation.y = Math.PI / 2; szene.add(f); });
    const dachrand = lndBox(H, M('#a8432e', .8), 1.4, .16, 20, hx + .45, wh + .2, -2); dachrand.rotation.z = -.42; szene.add(dachrand);
    if(schnee){ const s2 = lndBox(H, schnee, 1.4, .1, 20, hx + .49, wh + .3, -2); s2.rotation.z = -.42; szene.add(s2); }
    const rinne = H.netz(new T.CylinderGeometry(.07, .07, 20, 10), M('#9aa2aa', .4), hx + 1.08, wh - .05, -2); rinne.rotation.x = Math.PI / 2; szene.add(rinne);
    szene.add(H.netz(new T.CylinderGeometry(.04, .04, wh, 8), M('#9aa2aa', .4), hx + .25, wh / 2, 6.5));
    const wl = H.farbe('#fff2c8', .3, { emissive: new T.Color('#ffd27a'), emissiveIntensity: o.zeit === 'tag' ? .1 : 1.5 }); wl.name = 'fenster';
    szene.add(lndBox(H, M('#3a3a3a', .5), .12, .3, .2, hx + .2, 2.45, tz1 + .5)); szene.add(lndK(H, wl, .09, hx + .28, 2.45, tz1 + .5));
    /* Terrasse aus Holz mit Gartentisch, Sonnenschirm und Kräutertöpfen */
    const deckM = H.farbe('#ffffff', .85, { map: bodenTex(H, 'holz', '#b8865a') }); deckM.userData.bildBehalten = true;
    szene.add(lndBox(H, deckM, 2.35, .15, 5.6, -2.075, .075, -1.0));
    if(schnee) szene.add(lndBox(H, schnee, 2.3, .04, 5.5, -2.075, .17, -1.0));
    const tisch = lndGartentisch(H); tisch.position.set(-2.15, .15, -2.4); tisch.rotation.y = Math.PI / 2; szene.add(tisch);
    if(!j.schnee){ szene.add(H.netz(new T.CylinderGeometry(.025, .025, 2.2, 8), M('#e8e8e4', .4), -2.15, 1.25, -2.4)); const schirm = H.netz(new T.ConeGeometry(1.15, .45, 12, 1, true), H.farbe('#e8604a', .7, { side: T.DoubleSide }), -2.15, 2.15, -2.4); szene.add(schirm);
      szene.add(lndK(H, M('#f4f4f0', .5), .05, -2.15, 2.4, -2.4)); }
    [[-1.15, 1.45, '#4a9a3a'], [-1.15, 1.05, '#6ab04a'], [-1.15, .65, '#3a8a5a'], [-1.2, -3.5, '#4a8a3a']].forEach(([x, zz, f], i) => { const tp = lndKrautTopf(H, M, j.schnee ? null : f); if(i === 3) tp.scale.setScalar(1.6); tp.position.set(x, .15, zz); szene.add(tp); });
    /* Schlauch an der Wand: Trommel und Schlingen im Gras */
    const sch = M('#3aa84a', .5); const tr = H.netz(new T.TorusGeometry(.22, .07, 8, 20), sch, hx + .4, .45, 2.9); tr.rotation.y = Math.PI / 2; szene.add(tr);
    szene.add(lndBox(H, M('#5a5e64', .5), .06, .7, .5, hx + .32, .35, 2.9));
    [[-2.3, 3.2, .35], [-2.0, 3.5, .28]].forEach(([x, zz, r]) => { const s = H.netz(new T.TorusGeometry(r, .022, 6, 24), sch, x, .03, zz); s.rotation.x = -Math.PI / 2; szene.add(s); });
    szene.add(lndStab(H, sch, .022, [hx + .4, .25, 2.9], [-2.65, .03, 3.2]));
    /* Beete: Tomaten hinten, Paprika und Gurken in der Mitte, Salat vorn */
    const tomaten = [], bx = 1.5;
    [[3.3, -.5, .9, 2.4], [bx, .3, 2.6, .9], [bx, 2.5, 2.6, .9]].forEach(([x, zz, b2, t2]) => { const b = lndBeet(H, M, b2, t2, schnee); b.position.set(x, 0, zz); szene.add(b); });
    if(!j.schnee){ const gr = j === JZ.fruehling ? .75 : 1;
      [-1.3, -.5, .3].forEach(zz => { const p = lndTomatenpflanze(H, tomaten, gr); p.position.set(3.3, .24, zz); p.rotation.y = -.5; szene.add(p); });
      [.6, 1.2].forEach(x => { const p = lndPaprika(H, M); p.position.set(x, .2, .3); p.scale.setScalar(gr); szene.add(p); });
      const gu = lndGurken(H, M); gu.position.set(2.2, .24, .3); gu.scale.setScalar(gr * 1.1); szene.add(gu);
      for(let i = 0; i < 4; i++) for(let k = 0; k < 2; k++){ const s = lndSalatkopf(H, M); s.position.set(.6 + i * .6, .22, 2.3 + k * .4); s.scale.setScalar(gr); szene.add(s); } }
    if(j === JZ.herbst || j === JZ.sommer){ const sk = lndSchubkarre(H); sk.position.set(.3, 0, -1.3); sk.rotation.y = 2.0; szene.add(sk); }
    const kanne = new T.Group(); kanne.add(H.netz(new T.CylinderGeometry(.14, .16, .3, 14), M('#3a8ac8', .45), 0, .15, 0)); kanne.add(lndStab(H, M('#3a8ac8', .45), .025, [.12, .1, 0], [.38, .34, 0])); const hk = H.netz(new T.TorusGeometry(.11, .02, 6, 12, Math.PI), M('#3a8ac8', .45), 0, .3, 0); kanne.add(hk);
    kanne.position.set(-.5, 0, .0); kanne.rotation.y = .4; szene.add(kanne);
    /* Hecke rechts, Zaun mit Gartentor hinten */
    const hecke = lndHecke(H, M, 12, 1.7, schnee); hecke.position.set(4.45, 0, -2.2); hecke.rotation.y = Math.PI / 2; szene.add(hecke);
    const zl = lndZaun(H, 3.5, '#d8b07a'); zl.position.set(-1.45, 0, -8); szene.add(zl);
    const zr = lndZaun(H, 3.3, '#d8b07a'); zr.position.set(3.15, 0, -8); szene.add(zr);
    [.28, 1.52].forEach(x => szene.add(lndBox(H, M('#8a6038', .85), .14, 1.25, .14, x, .625, -8.02)));
    const tor = new T.Group(); tor.position.set(.36, 0, -7.97); szene.add(tor); const tf = lndZaun(H, 1.08, '#e4c08a'); tf.position.x = .56; tor.add(tf);
    const dg = lndBox(H, M('#8a6038', .85), 1.15, .07, .03, .56, .5, 0); dg.rotation.z = .4; tor.add(dg);
    if(j.schnee) [[-1.45, 3.5], [3.15, 3.3]].forEach(([x, l]) => szene.add(lndBox(H, schnee, l, .06, .1, x, .74, -7.99)));
    /* Gartenhaus, Kompost, Obstbaum, Sonnenblumen */
    const gh = lndGartenhaus(H, M, o, schnee); gh.position.set(2.9, 0, -6.1); gh.rotation.y = -.35; szene.add(gh);
    const ko = lndKompost(H, M, schnee); ko.position.set(-2.3, 0, -6.9); ko.rotation.y = .2; szene.add(ko);
    const rinde = M('#7a5a3e', .9), bm = baumStoffeJZ(H, o); szene.add(bBaum(H, -1.1, -5.9, 0, 4.4, rinde, bm));
    const fr = j.bluete ? ['#fbe8f0', 28, .07] : (j === JZ.sommer ? ['#9ac83a', 14, .09] : (j === JZ.herbst ? ['#d83a2a', 18, .1] : null));
    if(fr){ const fm = M(fr[0], .5); for(let i = 0; i < fr[1]; i++){ const u = (i / fr[1]) * Math.PI * 2 + H.zufall() * .4, w = .5 + H.zufall() * 1.6, r = .92;
        szene.add(lndK(H, fm, fr[2], -1.1 + Math.cos(u) * Math.sin(w) * 1.32 * r, 3.26 + Math.cos(w) * 1.14 * r, -5.9 + Math.sin(u) * Math.sin(w) * 1.32 * r)); } }
    if(j === JZ.herbst) [[-.6, -5.2], [-1.5, -5.0], [-.9, -4.7]].forEach(([x, zz]) => szene.add(lndK(H, M('#d83a2a', .5), .1, x, .1, zz)));
    if(j === JZ.sommer || j === JZ.herbst) [-.35, 0, .32].forEach((x, i) => { const hh = 1.6 + i * .2; szene.add(H.netz(new T.CylinderGeometry(.025, .03, hh, 6), M('#4e8a30', .8), x, hh / 2, -7.6));
      const kopf = new T.Group(); kopf.position.set(x, hh, -7.55); kopf.rotation.x = -.3; szene.add(kopf); const bl = H.netz(new T.CylinderGeometry(.22, .22, .04, 14), M('#f6c21a', .6), 0, 0, 0); bl.rotation.x = Math.PI / 2; kopf.add(bl);
      const mi = H.netz(new T.CylinderGeometry(.11, .11, .06, 12), M('#6a4020', .9), 0, 0, .02); mi.rotation.x = Math.PI / 2; kopf.add(mi); });
    if(!j.schnee) [[-.6, 3.2], [3.0, -3.2], [2.95, 1.45], [-.4, -7.2], [2.0, -7.4]].forEach(([x, zz], i) => { for(let k = 0; k < 3; k++) szene.add(lndK(H, M(['#e8506a', '#f0c020', '#ffffff', '#a070d8'][(i + k) % 4], .6), .06, x + k * .14 - .14, .12, zz + (k % 2) * .1)); });
    /* Waldrand hinter dem Zaun */
    for(let i = 0; i < 16; i++){ const x = -14 + i * 2 + H.zufall() * .8, zz = -11 - H.zufall() * 6; szene.add(lndBaumFern(H, x, zz, 6 + H.zufall() * 4, j, M, i % 3 !== 1)); }
    if(!j.schnee) [[-3.2, -9.4], [5.6, -9.6], [-6.5, -10]].forEach(([x, zz], i) => szene.add(H.kopie('shrub_04', 1.6, x, 0, zz, i)));
    lndHuegel(H, j, szene, [[-30, -42, 22], [6, -48, 26], [34, -42, 20]]);
    z.aktion = v => lndReifen(T, tomaten, v);
    z.tueren = [{ o: tuer, auf: 1.5 }, { o: tor, auf: -1.4 }];
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.55, -1.5, .4, .15); P(2, -2.45, .4, .9, .15); P(3, 2.2, -1.0, -.6); P(4, -1.0, 4.9, .3); P(5, 1.6, 4.7, -.3);
    P(6, -.3, 1.4, .1); P(7, .9, -7.2, 0); P(8, 2.3, -4.6, -.2); P(9, -.9, -4.5, .2); P(10, 3.5, -4.6, -.5);
    return z; }
};

/* ===================== BÜHNE: BAUERNHOF ===================== */
BUEHNEN.bauernhof = {
  titel: 'Bauernhof mit roter Scheune, Wohnhaus, Traktor, Misthaufen und Weide',
  plaetze: { 1: 'vor dem Stalltor', 2: 'im Stall (zu sehen, wenn das Tor offen ist)', 3: 'am Hühnerstall', 4: 'vorn links', 5: 'vorn rechts', 6: 'auf dem Hofplatz', 7: 'am Misthaufen', 8: 'beim Traktor', 9: 'bei den Heuballen', 10: 'links vorn neben dem Misthaufen (im Winter am Schneehaufen)' },
  tuer: 'Ein Flügel des Stalltors geht auf', aktion: 'Das große Stalltor geht auf',
  bauen(o){ const { H, T, z } = neueBuehne('bauernhof', o, { pos: [0, 2.0, 10.6], ziel: [0, .9, -2] }); const szene = z.szene, j = jz(o), M = lndStoffe(H), schnee = j.schnee ? M('#f7fafd', .9) : null;
    z.hoehe = () => 0;
    szene.add(bodenFeld(H, 100, 60, (x, zz) => zz < -16 ? Math.min(3, (-16 - zz) * .12) : 0, () => H.zufall() < .5 ? j.gras : j.gras2));
    const hof = H.netz(new T.PlaneGeometry(15, 17), M(j.schnee ? '#eef2f6' : '#957650', .95), 0, .012, 3.5, false); hof.rotation.x = -Math.PI / 2; szene.add(hof);
    /* Scheune mit Tor, Wohnhaus */
    const sc = lndScheune(H, M, o, schnee); sc.g.position.set(-1.0, 0, -6.5); szene.add(sc.g);
    const wh = lndWohnhaus(H, M, o, schnee); wh.position.set(6.4, 0, -6.2); wh.rotation.y = -.5; szene.add(wh);
    /* Traktor, Misthaufen mit Schubkarre, Heuballen, Hühnerstall, Wassertrog */
    const tr = lndTraktor(H); tr.position.set(3.0, 0, -.2); tr.rotation.y = -.8; szene.add(tr);
    const mh = lndMisthaufen(H, o); mh.position.set(-2.9, 0, -.8); mh.rotation.y = .35; szene.add(mh);
    if(!j.schnee){ const sk = lndSchubkarre(H); sk.position.set(-3.3, 0, 1.0); sk.rotation.y = .6; szene.add(sk); }
    [[3.6, -4.3, 0], [4.0, -5.6, .3], [3.75, -4.95, .15, 1.25]].forEach(([x, zz, d, y]) => { const hb = lndHeuballen(H, schnee); hb.position.set(x, y || 0, zz); hb.rotation.y = d + Math.PI / 2; szene.add(hb); });
    const hs = lndHuehnerstall(H, o); hs.position.set(-4.0, 0, -3.0); hs.rotation.y = .5; szene.add(hs);
    const wt = lndWassertrog(H, o); wt.position.set(2.5, 0, -2.6); wt.rotation.y = .15; szene.add(wt);
    /* Milchkannen an der Scheune */
    [[-2.8, -3.3], [-2.45, -3.2]].forEach(([x, zz]) => { szene.add(H.netz(new T.CylinderGeometry(.16, .18, .5, 14), M('#c8ccd2', .3), x, .25, zz)); szene.add(H.netz(new T.CylinderGeometry(.08, .14, .14, 14), M('#c8ccd2', .3), x, .57, zz)); szene.add(H.netz(new T.CylinderGeometry(.09, .09, .05, 14), M('#c8ccd2', .3), x, .66, zz)); });
    /* Weide mit Holzzaun hinter dem Hof, Bäume, Hügel */
    const holz = M('#8a6038', .85);
    for(let i = 0; i <= 12; i++) szene.add(lndBox(H, holz, .14, 1.3, .14, -15 + i * 2.5, .65, -11));
    [.45, .8, 1.15].forEach(y => { const r = H.netz(new T.CylinderGeometry(.05, .05, 30, 8), holz, 0, y, -11); r.rotation.z = Math.PI / 2; szene.add(r); });
    if(schnee) { const r = H.netz(new T.CylinderGeometry(.06, .06, 30, 8), schnee, 0, 1.22, -11); r.rotation.z = Math.PI / 2; szene.add(r); }
    const rinde = M('#7a5a3e', .9), bm = baumStoffeJZ(H, o); szene.add(bBaum(H, -6.2, -5.4, 0, 6.5, rinde, bm));
    for(let i = 0; i < 14; i++){ const x = -18 + i * 2.8 + H.zufall(), zz = -17 - H.zufall() * 7; szene.add(lndBaumFern(H, x, zz, 6 + H.zufall() * 4, j, M, i % 4 === 1)); }
    if(!j.schnee) [[-5.5, -1.4], [5.2, -2.4], [-6, 2.5]].forEach(([x, zz], i) => szene.add(H.kopie('shrub_03', 1.6, x, 0, zz, i)));
    lndHuegel(H, j, szene, [[-32, -46, 24], [4, -52, 28], [36, -46, 22]]);
    /* Winter: großer Schneehaufen links vorn mit Schaufel */
    if(j.schnee){ szene.add(lndK(H, schnee, 1, -3.3, 0, 1.5, 1.25, .95, 1.05)); szene.add(lndK(H, schnee, .6, -2.5, 0, 2.2, 1, .8, 1)); szene.add(lndK(H, schnee, .5, -3.9, 0, 2.3, 1, .9, 1));
      const sf = new T.Group(); sf.add(lndStab(H, M('#9a6a3e', .8), .025, [0, .25, 0], [0, 1.3, -.2])); sf.add(lndBox(H, M('#e0402a', .5), .4, .04, .35, 0, .16, .12)); sf.position.set(-2.4, .5, 1.3); sf.rotation.set(-.3, .5, .2); szene.add(sf); }
    const L = sc.links, R = sc.rechts;
    z.tueren = [{ o: L, auf: -1.7 }, { o: R, auf: 1.7 }];
    z.aktion = v => { const e = v * v * (3 - 2 * v); L.rotation.y = -1.7 * e; R.rotation.y = 1.7 * e; };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.0, -2.5, 0); P(2, -1.0, -5.4, 0); P(3, -2.8, -2.2, .35); P(4, -1.2, 4.6, .3); P(5, 1.3, 4.5, -.3);
    P(6, .2, 1.4, 0); P(7, -1.4, -.2, .3); P(8, 1.7, 1.1, -.4); P(9, 1.2, -2.9, -.2); P(10, -2.0, 1.9, .3);
    return z; }
};

TEILE.traktor = { art: 'ding', text: 'grüner Traktor mit großen Hinterrädern', bauen: H => { const g = new H.T.Group(), t = lndTraktor(H); t.position.x = -.2; g.add(t); return g; } };
TEILE.schubkarre = { art: 'ding', text: 'rote Schubkarre', bauen: H => lndSchubkarre(H) };
TEILE.heuballen = { art: 'ding', text: 'runder Heuballen', bauen: (H, c) => lndHeuballen(H, c && c.jahreszeit === 'winter' ? lndStoffe(H)('#f7fafd', .9) : null) };
TEILE.tomatenpflanze = { art: 'ding', text: 'Tomatenpflanze am Stab', aktion: 'Die Tomaten werden rot', bauen: H => { const liste = [], g = lndTomatenpflanze(H, liste, 1), t = new H.T.Group();
  t.add(H.netz(new H.T.CylinderGeometry(.2, .16, .26, 16), H.farbe('#c8643a', .85), 0, .13, 0)); t.add(H.netz(new H.T.CylinderGeometry(.18, .18, .02, 16), H.farbe('#5a3e28', 1), 0, .25, 0)); g.position.y = .25; t.add(g);
  t.userData.aktion = v => lndReifen(H.T, liste, v); return t; } };
TEILE.salatschuessel = { art: 'ding', text: 'Schüssel mit buntem Salat', bauen: H => lndSalatschuessel(H) };
TEILE.gartentisch = { art: 'ding', text: 'runder Gartentisch mit zwei Stühlen', bauen: H => lndGartentisch(H) };
TEILE.gartenzaun = { art: 'ding', text: 'Stück Holzzaun (2 m)', bauen: H => lndZaun(H, 2, '#d8b07a') };
TEILE.misthaufen = { art: 'ding', text: 'Misthaufen mit Stroh', bauen: (H, c) => { const g = lndMisthaufen(H, c); g.scale.setScalar(.7); return g; } };
TEILE.huehnerstall = { art: 'ding', text: 'kleiner Hühnerstall mit Leiter', bauen: (H, c) => lndHuehnerstall(H, c) };
TEILE.wassertrog = { art: 'ding', text: 'Wassertrog aus Blech', bauen: (H, c) => lndWassertrog(H, c) };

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

/* ===================== BÜHNE: STRASSE =====================
   Stadtstraße mit Kreuzung: Fahrbahn mit Zebrastreifen, Fußgängerampel (Rot- und Grün-Männchen) und Autoampel,
   Bürgersteige mit Bordstein, Laternen, Häuserzeile mit Bäckerei, Hauseingang mit Treppe und Eisdiele,
   Bushaltestelle, Bäume, Blumenkübel und Fahrradständer. Alle Hilfsfunktionen dieser Datei beginnen mit str.
   Lage: Fahrbahn z von -3.8 bis 2.2 (läuft entlang x), Querstraße x von 4.5 bis 10.5, Hausfronten bei z = -7.6.
   Bürgersteige sind 12 cm hoch. */
const STR_HAUS_Z = -7.6, STR_BORD = .12;
function strHoehe(x, zz){ return ((zz > -3.8 && zz < 2.2) || (x > 4.5 && x < 10.5)) ? 0 : STR_BORD; }
/* Gemeinsame Stoffe und Formen (einmal je Hilfen-Satz) */
function strStoffe(H){ if(H._str) return H._str; const T = H.T, S = { geo: {} };
  S.weiss = H.farbe('#f4f4f0', .6); S.dunkel = H.farbe('#2e3236', .6); S.reifen = H.farbe('#26282c', .7); S.metall = H.farbe('#c4cad0', .3, { metalness: .6 });
  S.mast = H.farbe('#3c4a44', .5, { metalness: .3 }); S.glas = H.farbe('#9cc8e0', .15); S.schnee = H.farbe('#f7fafd', .9); S.gelb = H.farbe('#f0c020', .5);
  S.glasDurch = new T.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .4, roughness: .15, side: T.DoubleSide }); S.glasDurch.userData.ohneUmriss = true;
  S.kugel = new T.SphereGeometry(1, 16, 12); S.zyl = new T.CylinderGeometry(1, 1, 1, 14); S.box = new T.BoxGeometry(1, 1, 1);
  return (H._str = S); }
/* Stab von Punkt a nach Punkt b (für Fahrradrahmen und Gestänge) */
function strStab(H, mat, a, b, r){ const T = H.T, va = new T.Vector3(a[0], a[1], a[2]), vb = new T.Vector3(b[0], b[1], b[2]), d = vb.clone().sub(va), l = d.length();
  const m = H.netz(new T.CylinderGeometry(r, r, l, 8), mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m; }
function strKiste(H, mat, b, h, t, x, y, z){ const S = strStoffe(H), m = H.netz(S.box, mat, x, y, z); m.scale.set(b, h, t); return m; }
function strBall(H, mat, r, x, y, z, sx, sy, sz){ const S = strStoffe(H), m = H.netz(S.kugel, mat, x, y, z); m.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); return m; }

/* ---------- Gemalte Bilder (bleiben im Zeichentrick erhalten) ---------- */
function strBild(H, b, h, malen, extra){ const T = H.T, t = H.leinwand(b, h, malen), m = H.farbe('#ffffff', .5, Object.assign({ map: t }, extra || {})); m.userData.bildBehalten = true; return m; }
function strMaennchen(g, b, h, farbe, geht){ g.fillStyle = '#16181a'; g.fillRect(0, 0, b, h); g.fillStyle = farbe; g.strokeStyle = farbe; g.lineCap = 'round';
  g.beginPath(); g.arc(b * .5, h * .2, h * .08, 0, Math.PI * 2); g.fill(); g.lineWidth = b * .14;
  g.beginPath(); g.moveTo(b * .5, h * .34); g.lineTo(b * .5, h * .58); g.stroke(); g.lineWidth = b * .09;
  if(geht){ g.beginPath(); g.moveTo(b * .5, h * .58); g.lineTo(b * .32, h * .86); g.moveTo(b * .5, h * .58); g.lineTo(b * .66, h * .86); g.moveTo(b * .5, h * .38); g.lineTo(b * .3, h * .56); g.moveTo(b * .5, h * .38); g.lineTo(b * .7, h * .52); g.stroke(); }
  else { g.beginPath(); g.moveTo(b * .45, h * .58); g.lineTo(b * .45, h * .86); g.moveTo(b * .55, h * .58); g.lineTo(b * .55, h * .86); g.moveTo(b * .41, h * .36); g.lineTo(b * .36, h * .6); g.moveTo(b * .59, h * .36); g.lineTo(b * .64, h * .6); g.stroke(); } }
function strSchaufenster(H, art, an){ return strBild(H, 256, 160, (g, b, h) => { g.fillStyle = '#fff1d0'; g.fillRect(0, 0, b, h);
    g.fillStyle = '#c89a5a'; [.42, .78].forEach(y => g.fillRect(0, h * y, b, 6));
    if(art === 'eis'){ const f = ['#f4a0b8', '#7a4a2a', '#fff2a8', '#9ad86a', '#f6f0e0', '#e86a4a', '#8ac8f0', '#c88ad8'];
      for(let i = 0; i < 8; i++){ g.fillStyle = f[i]; g.fillRect(8 + i * 31, h * .62, 26, h * .16); g.beginPath(); g.arc(21 + i * 31, h * .62, 13, Math.PI, 0); g.fill(); }
      [[.2, '#f4a0b8'], [.5, '#fff2a8'], [.8, '#9ad86a']].forEach(([x, c]) => { g.fillStyle = '#d8a050'; g.beginPath(); g.moveTo(b * x - 14, h * .2); g.lineTo(b * x + 14, h * .2); g.lineTo(b * x, h * .41); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(b * x, h * .17, 15, 0, Math.PI * 2); g.fill(); }); }
    else { for(let i = 0; i < 5; i++){ g.fillStyle = i % 2 ? '#b8743a' : '#d0904a'; g.beginPath(); g.ellipse(28 + i * 50, h * .33, 22, 13, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(16 + i * 50, h * .3); g.lineTo(40 + i * 50, h * .3); g.stroke(); }
      g.strokeStyle = '#a8642a'; g.lineWidth = 7; for(let i = 0; i < 4; i++){ const x = 36 + i * 62, y = h * .66; g.beginPath(); g.arc(x - 9, y, 11, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x + 9, y, 11, 0, Math.PI * 2); g.stroke(); } }
    g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(0, 0, b, h); }, { emissive: '#ffffff', emissiveIntensity: an });
}
function strMarkise(H, f1, f2){ return strBild(H, 256, 64, (g, b, h) => { for(let i = 0; i < 8; i++){ g.fillStyle = i % 2 ? f2 : f1; g.fillRect(i * b / 8, 0, b / 8 + 1, h); } }); }
function strSchild(H, art){ return strBild(H, 256, 64, (g, b, h) => { g.fillStyle = art === 'eis' ? '#e85a8a' : '#8a5a2a'; g.fillRect(0, 0, b, h); g.fillStyle = '#fff6e0'; g.fillRect(6, 6, b - 12, h - 12);
    const x = b / 2; if(art === 'eis'){ g.fillStyle = '#d8a050'; g.beginPath(); g.moveTo(x - 12, 30); g.lineTo(x + 12, 30); g.lineTo(x, 58); g.fill(); g.fillStyle = '#f4a0b8'; g.beginPath(); g.arc(x - 6, 24, 10, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9ad86a'; g.beginPath(); g.arc(x + 6, 20, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e85a8a'; [-70, 70].forEach(d => { g.beginPath(); g.arc(x + d, 32, 9, 0, Math.PI * 2); g.fill(); }); }
    else { g.fillStyle = '#c8803a'; g.beginPath(); g.ellipse(x, 32, 30, 16, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 3; [-12, 0, 12].forEach(d => { g.beginPath(); g.moveTo(x + d - 5, 22); g.lineTo(x + d + 5, 42); g.stroke(); });
      g.strokeStyle = '#a8642a'; g.lineWidth = 6; [-75, 75].forEach(d => { g.beginPath(); g.arc(x + d - 7, 32, 9, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x + d + 7, 32, 9, 0, Math.PI * 2); g.stroke(); }); } }); }
function strPflaster(H, j){ const t = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = j.schnee ? '#e6ecf3' : '#a29c92'; g.fillRect(0, 0, b, h);
    g.strokeStyle = j.schnee ? 'rgba(160,175,195,.35)' : '#837d74'; g.lineWidth = 3; for(let i = 0; i <= 4; i++){ g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(b, i * 64); g.stroke(); }
    if(j.schnee){ g.fillStyle = 'rgba(170,180,195,.3)'; for(let i = 0; i < 6; i++){ g.beginPath(); g.ellipse(30 + i * 40, 60 + (i % 3) * 70, 16, 7, .4, 0, Math.PI * 2); g.fill(); } } });
  t.wrapS = t.wrapT = H.T.RepeatWrapping; return t; }
function strFassade(H, farbe){ const t = H.leinwand(128, 128, (g, b, h) => { g.fillStyle = farbe; g.fillRect(0, 0, b, h); g.fillStyle = '#5a7088';
    for(let i = 0; i < 2; i++) for(let k = 0; k < 2; k++) g.fillRect(18 + i * 64, 22 + k * 64, 28, 34); });
  t.wrapS = t.wrapT = H.T.RepeatWrapping; return t; }

/* ---------- Haus der Häuserzeile: Front zeigt nach +z, steht mit der Front auf z = 0 ----------
   r = { b, farbe, og (Obergeschosse), eg: 'normal' | 'tuer' | 'eis' | 'baecker', dach, schnee, zeit, kamin } */
function strHaus(H, r, z){ const T = H.T, S = strStoffe(H), g = new T.Group(), b = r.b, t = 8, egH = 3.1, ogH = 2.7, hoehe = egH + r.og * ogH;
  const wand = H.farbe(r.farbe, .85), sockel = H.farbe('#8a8078', .9), band = H.farbe('#f2ece0', .7), dach = H.farbe(r.dach || '#b8452e', .8);
  g.add(strKiste(H, wand, b, hoehe, t, 0, hoehe / 2, -t / 2)); g.add(strKiste(H, sockel, b + .02, .45, .1, 0, .22, .04));
  g.add(strKiste(H, band, b + .04, .14, .18, 0, egH, .07)); g.add(strKiste(H, band, b + .1, .2, .3, 0, hoehe, .1));
  /* Dach mit zwei Flächen, Giebel, Schnee im Winter */
  const neig = .55, lang = (t / 2 + .45) / Math.cos(neig), hoch = (t / 2) * Math.tan(neig);
  [-1, 1].forEach(sd => { const d = strKiste(H, dach, b + .3, .18, lang, 0, hoehe + hoch / 2, -t / 2 + sd * (t / 4 + .2)); d.rotation.x = sd * neig; g.add(d);
    if(r.schnee){ const s = strKiste(H, S.schnee, b + .34, .14, lang * .96, 0, hoehe + hoch / 2 + .14, -t / 2 + sd * (t / 4 + .2)); s.rotation.x = sd * neig; g.add(s); } });
  const gieb = new T.Shape(); gieb.moveTo(-t / 2, 0); gieb.lineTo(t / 2, 0); gieb.lineTo(0, hoch); gieb.lineTo(-t / 2, 0);
  [-1, 1].forEach(sd => { const m = H.netz(new T.ShapeGeometry(gieb), wand, sd * b / 2, hoehe, -t / 2); m.rotation.y = sd * Math.PI / 2; g.add(m); });
  if(r.kamin){ g.add(strKiste(H, H.farbe('#9a5a44', .9), .6, 1.6, .6, b * .25, hoehe + hoch * .7, -t / 2 - 1)); if(r.schnee) g.add(strKiste(H, S.schnee, .7, .14, .7, b * .25, hoehe + hoch * .7 + .85, -t / 2 - 1)); }
  /* Fenster der Obergeschosse */
  const n = Math.max(2, Math.floor(b / 1.45)), rahmen = S.weiss, kasten = H.farbe('#8a5a3a', .8), blumen = ['#e8405a', '#f0c030', '#e86ab8'];
  for(let k = 0; k < r.og; k++) for(let i = 0; i < n; i++){ const x = -b / 2 + b / n * (i + .5), y = egH + k * ogH + 1.35, an = H.zufall() < .65;
    g.add(strKiste(H, rahmen, .98, 1.32, .08, x, y, .02)); g.add(strKiste(H, an ? z.strFensterAn : z.strFensterAus, .8, 1.14, .06, x, y, .05));
    g.add(strKiste(H, rahmen, .06, 1.14, .1, x, y, .06)); g.add(strKiste(H, rahmen, 1.1, .08, .2, x, y - .68, .08));
    if((i + k + Math.round(b)) % 3 === 0){ g.add(strKiste(H, kasten, .86, .2, .2, x, y - .56, .2)); if(!r.schnee) for(let q = 0; q < 4; q++) g.add(strBall(H, H.farbe(blumen[(i + q) % 3], .7), .09, x - .3 + q * .2, y - .42, .22)); else g.add(strKiste(H, S.schnee, .9, .08, .22, x, y - .42, .2)); } }
  /* Erdgeschoss */
  const eg = r.eg || 'normal';
  if(eg === 'normal'){ for(let i = 0; i < n; i++){ const x = -b / 2 + b / n * (i + .5); g.add(strKiste(H, rahmen, .98, 1.32, .08, x, 1.7, .02)); g.add(strKiste(H, H.zufall() < .6 ? z.strFensterAn : z.strFensterAus, .8, 1.14, .06, x, 1.7, .05)); g.add(strKiste(H, rahmen, 1.1, .08, .2, x, 1.02, .08)); } }
  if(eg === 'eis' || eg === 'baecker'){ const fb = b - 1.9, fx = -b / 2 + .4 + fb / 2, dx = b / 2 - .75;
    g.add(strKiste(H, rahmen, fb + .16, 1.9, .08, fx, 1.55, .03)); g.add(strKiste(H, strSchaufenster(H, eg, z.strLeucht), fb, 1.74, .06, fx, 1.55, .06));
    g.children[g.children.length - 1].material.name = 'fenster';
    g.add(strKiste(H, rahmen, 1.1, 2.3, .08, dx, 1.15, .03)); g.add(strKiste(H, z.strFensterAn, .9, 2.1, .06, dx, 1.1, .06)); g.add(strKiste(H, S.metall, .05, .4, .08, dx - .3, 1.1, .12));
    const mk = eg === 'eis' ? strMarkise(H, '#f06a96', '#fff4f8') : strMarkise(H, '#2a8a5a', '#f4f0e0'), mb = b - .2;
    const ma = strKiste(H, mk, mb, .06, 1.5, 0, 2.95, .66); ma.rotation.x = .38; g.add(ma); g.add(strKiste(H, mk, mb, .26, .04, 0, 2.6, 1.37));
    if(r.schnee){ const ms = strKiste(H, S.schnee, mb, .08, 1.4, 0, 3.02, .66); ms.rotation.x = .38; g.add(ms); }
    g.add(strKiste(H, strSchild(H, eg), Math.min(3, b - .8), .62, .08, 0, egH + .55, .06)); }
  if(eg === 'tuer'){ const dx = r.tuerX || 0;
    for(let i = 0; i < n; i++){ const x = -b / 2 + b / n * (i + .5); if(Math.abs(x - dx) < 1) continue; g.add(strKiste(H, rahmen, .98, 1.32, .08, x, 1.7, .02)); g.add(strKiste(H, z.strFensterAn, .8, 1.14, .06, x, 1.7, .05)); g.add(strKiste(H, rahmen, 1.1, .08, .2, x, 1.02, .08)); }
    /* Treppe mit drei Stufen vor der Tür */
    const stein = H.farbe('#b8b0a4', .9); [[.28, 1.0], [.44, .7], [.6, .4]].forEach(([h, tf]) => g.add(strKiste(H, stein, 1.9, h, tf, dx, h / 2, tf / 2)));
    if(r.schnee) [[.28, 1.0], [.44, .7], [.6, .4]].forEach(([h, tf]) => g.add(strKiste(H, S.schnee, 1.7, .05, tf - .25, dx, h + .025, tf / 2 - .1)));
    g.add(strKiste(H, H.farbe('#e8dcc8', .8), 1.6, 2.7, .1, dx, 1.95, .05));
    g.add(strKiste(H, H.farbe('#3a2a20', .9), 1.15, 2.1, .02, dx, 1.65, .105));
    const tuer = new T.Group(); tuer.position.set(dx - .56, .6, .12); g.add(tuer);
    const holz = H.farbe(r.tuerFarbe || '#2a6a8a', .6); tuer.add(strKiste(H, holz, 1.12, 2.1, .08, .56, 1.05, 0));
    tuer.add(strKiste(H, z.strFensterAn, .5, .7, .1, .56, 1.55, 0)); tuer.add(strBall(H, S.gelb, .05, .95, 1.0, .06)); z.tueren.push({ o: tuer, auf: 1.5 });
    const lampe = H.farbe('#fff0c0', .3, { emissive: '#ffd27a', emissiveIntensity: z.strLeucht }); lampe.name = 'fenster';
    g.add(strBall(H, lampe, .14, dx, 3.0, .25)); g.add(strKiste(H, S.dunkel, .08, .08, .25, dx, 3.15, .12));
    /* Gitter des Lichtschachts neben der Treppe */
    const gitter = strBild(H, 64, 64, (c, w, h) => { c.fillStyle = '#2a2c30'; c.fillRect(0, 0, w, h); c.fillStyle = '#9aa2aa'; for(let i = 0; i < 8; i++) c.fillRect(i * 8 + 1, 0, 3, h); c.fillRect(0, 0, w, 4); c.fillRect(0, h - 4, w, 4); });
    g.add(strKiste(H, gitter, .8, .02, .55, dx + 1.5, STR_BORD + .005, .3)); }
  return g; }

/* ---------- Laterne ---------- */
function strLaterne(H, z, schnee){ const T = H.T, S = strStoffe(H), g = new T.Group(), dunkel = S.mast;
  g.add(H.netz(new T.CylinderGeometry(.16, .2, .5, 10), dunkel, 0, .25, 0)); g.add(H.netz(new T.CylinderGeometry(.06, .09, 3.6, 10), dunkel, 0, 2.1, 0));
  g.add(H.netz(new T.CylinderGeometry(.12, .08, .2, 4), dunkel, 0, 3.95, 0).rotateY(Math.PI / 4));
  const glas = H.netz(new T.CylinderGeometry(.24, .15, .5, 4), z.strLampe, 0, 4.3, 0); glas.rotation.y = Math.PI / 4; g.add(glas);
  const kappe = H.netz(new T.CylinderGeometry(.05, .34, .24, 4), dunkel, 0, 4.67, 0); kappe.rotation.y = Math.PI / 4; g.add(kappe);
  g.add(strBall(H, dunkel, .06, 0, 4.82, 0)); if(schnee) g.add(strBall(H, S.schnee, .26, 0, 4.72, 0, 1, .3, 1));
  return g; }
/* ---------- Ampeln: Lichter als Paare (an/aus), die Aktion schaltet nur sichtbar/unsichtbar ---------- */
function strFussAmpel(H, z, mitBild){ const T = H.T, S = strStoffe(H), g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.06, .07, 2.9, 10), S.metall, 0, 1.45, 0)); g.add(strKiste(H, S.dunkel, .42, .9, .26, 0, 2.55, 0));
  g.add(strKiste(H, S.gelb, .2, .3, .14, 0, 1.15, .1));
  if(mitBild){ [['#ff3a2a', false, 2.78, z.strRot], ['#3ae86a', true, 2.32, z.strGruen]].forEach(([f, geht, y, liste]) => {
      const tAn = H.leinwand(64, 64, (c, b, h) => strMaennchen(c, b, h, f, geht)), tAus = H.leinwand(64, 64, (c, b, h) => strMaennchen(c, b, h, geht ? '#1e4a2a' : '#4a1e1a', geht));
      const an = H.netz(new T.PlaneGeometry(.32, .36), new T.MeshBasicMaterial({ map: tAn, toneMapped: false }), 0, y, .14, false);
      const ausM = H.farbe('#ffffff', .6, { map: tAus }); ausM.userData.bildBehalten = true; const aus = H.netz(new T.PlaneGeometry(.32, .36), ausM, 0, y, .135, false);
      g.add(an); g.add(aus); g.add(strKiste(H, S.dunkel, .38, .04, .14, 0, y + .2, .19)); liste.push({ an, aus }); }); }
  return g; }
function strAutoAmpel(H, z){ const T = H.T, S = strStoffe(H), g = new T.Group();
  g.add(H.netz(new T.CylinderGeometry(.07, .08, 3.2, 10), S.metall, 0, 1.6, 0)); g.add(strKiste(H, S.dunkel, .4, 1.15, .3, 0, 3.55, 0));
  [['#ff3a2a', '#4a1a16', 3.92], ['#ffc21a', '#4a3a12', 3.55], ['#3ae86a', '#163a1e', 3.18]].forEach(([fa, fb, y], i) => {
    const an = H.netz(new T.CircleGeometry(.13, 20), H.leuchtend(fa), 0, y, .16, false), aus = H.netz(new T.CircleGeometry(.13, 20), H.farbe(fb, .4), 0, y, .155, false);
    g.add(an); g.add(aus); g.add(strKiste(H, S.dunkel, .3, .03, .12, 0, y + .15, .2)); z.strAuto.push({ an, aus }); });
  return g; }
function strLicht(paar, an){ paar.an.visible = an; paar.aus.visible = !an; }
/* ---------- Bushaltestelle mit Häuschen, Bank und Haltestellenschild ---------- */
function strHaltestelle(H, schnee){ const T = H.T, S = strStoffe(H), g = new T.Group(), rahmen = H.farbe('#5a6a7a', .4, { metalness: .4 });
  [[-1.5, -.7], [1.5, -.7], [-1.5, .6], [1.5, .6]].forEach(([x, zz]) => g.add(strKiste(H, rahmen, .08, 2.4, .08, x, 1.2, zz)));
  g.add(strKiste(H, rahmen, 3.3, .12, 1.6, 0, 2.45, -.05)); if(schnee) g.add(strKiste(H, S.schnee, 3.3, .12, 1.6, 0, 2.56, -.05));
  g.add(strKiste(H, S.glasDurch, 3.0, 2.0, .03, 0, 1.25, -.7)); [-1, 1].forEach(sd => g.add(strKiste(H, S.glasDurch, .03, 2.0, 1.2, sd * 1.5, 1.25, -.05)));
  const plakat = strBild(H, 128, 192, (c, b, h) => { c.fillStyle = '#7ec8f0'; c.fillRect(0, 0, b, h); c.fillStyle = '#7ec850'; c.fillRect(0, h * .7, b, h * .3); c.fillStyle = '#ffd030'; c.beginPath(); c.arc(b * .7, h * .25, 22, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f06a96'; c.beginPath(); c.arc(b * .35, h * .55, 26, 0, Math.PI * 2); c.fill(); c.fillStyle = '#d8a050'; c.beginPath(); c.moveTo(b * .35 - 20, h * .6); c.lineTo(b * .35 + 20, h * .6); c.lineTo(b * .35, h * .85); c.fill(); });
  g.add(strKiste(H, plakat, .9, 1.35, .04, 1.1, 1.35, -.68));
  const holz = H.farbe('#c88a4a', .8); g.add(strKiste(H, holz, 2.0, .07, .42, -.2, .48, -.42)); g.add(strKiste(H, holz, 2.0, .35, .05, -.2, .75, -.62));
  [-1, 1].forEach(sd => g.add(strKiste(H, rahmen, .06, .45, .4, -.2 + sd * .9, .23, -.42)));
  if(schnee) g.add(strKiste(H, S.schnee, 1.9, .06, .4, -.2, .54, -.42));
  /* Haltestellenschild: gelber Kreis mit grünem Rand und Bus-Bild */
  const sm = strBild(H, 128, 128, (c, b, h) => { c.fillStyle = '#2a8a4a'; c.beginPath(); c.arc(64, 64, 62, 0, Math.PI * 2); c.fill(); c.fillStyle = '#f6d21a'; c.beginPath(); c.arc(64, 64, 52, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2a8a4a'; c.fillRect(30, 40, 68, 40); c.fillStyle = '#f6d21a'; for(let i = 0; i < 3; i++) c.fillRect(36 + i * 20, 46, 15, 14); c.fillStyle = '#1a2a1a'; [44, 84].forEach(x => { c.beginPath(); c.arc(x, 82, 8, 0, Math.PI * 2); c.fill(); }); });
  g.add(H.netz(new T.CylinderGeometry(.05, .05, 2.8, 8), S.metall, 1.95, 1.4, .55)); const sch = H.netz(new T.CylinderGeometry(.34, .34, .04, 24), sm, 1.95, 2.6, .55); sch.rotation.x = Math.PI / 2; g.add(sch);
  return g; }
/* ---------- Eis-Tresen (Glacestand) vor der Eisdiele ---------- */
function strTresen(H, schnee){ const T = H.T, S = strStoffe(H), g = new T.Group(), front = strBild(H, 128, 64, (c, b, h) => { for(let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#fff4f8' : '#f06a96'; c.fillRect(i * 16, 0, 16, h); } });
  g.add(strKiste(H, front, 1.6, .95, .7, 0, .475, 0)); g.add(strKiste(H, S.weiss, 1.7, .06, .8, 0, .98, 0));
  const f = ['#f4a0b8', '#7a4a2a', '#fff2a8', '#9ad86a', '#e86a4a', '#8ac8f0'];
  f.forEach((c, i) => { const x = -.6 + (i % 3) * .6, zz = i < 3 ? -.15 : .17; g.add(strKiste(H, S.metall, .5, .06, .26, x, 1.02, zz)); g.add(strBall(H, H.farbe(c, .7), .16, x, 1.04, zz, 1.4, .45, .75)); });
  const glas = strKiste(H, S.glasDurch, 1.6, .03, .5, 0, 1.33, .05); glas.rotation.x = -.5; g.add(glas);
  /* kleiner Sonnenschirm */
  g.add(H.netz(new T.CylinderGeometry(.03, .03, 2.3, 8), S.metall, .7, 1.15, -.25)); const schirm = H.netz(new T.ConeGeometry(1.0, .4, 8), strMarkise(H, '#f06a96', '#fff4f8'), .7, 2.35, -.25); g.add(schirm);
  if(schnee) g.add(H.netz(new T.ConeGeometry(.9, .3, 8), S.schnee, .7, 2.45, -.25));
  return g; }
/* ---------- Fahrradständer mit Bügeln ---------- */
function strStaender(H, anz){ const T = H.T, S = strStoffe(H), g = new T.Group(), bogen = new T.TorusGeometry(.32, .025, 8, 18, Math.PI);
  for(let i = 0; i < anz; i++){ const x = (i - (anz - 1) / 2) * .62; g.add(H.netz(bogen, S.metall, x, .45, 0)); [-1, 1].forEach(sd => g.add(H.netz(new T.CylinderGeometry(.025, .025, .45, 8), S.metall, x + sd * .32, .225, 0))); }
  return g; }
/* ---------- Blumenkübel ---------- */
function strKuebel(H, o, j, gross){ const T = H.T, S = strStoffe(H), g = new T.Group(), s = gross ? 1.3 : 1;
  g.add(H.netz(new T.CylinderGeometry(.38 * s, .3 * s, .5 * s, 14), H.farbe('#c86a3a', .85), 0, .25 * s, 0)); g.add(H.netz(new T.CylinderGeometry(.4 * s, .4 * s, .06 * s, 14), H.farbe('#a8562e', .85), 0, .5 * s, 0));
  if(j.schnee){ g.add(strBall(H, S.schnee, .36 * s, 0, .52 * s, 0, 1, .4, 1)); const rinde = DR.stoff('rinde', [1, 2]); g.add(bTanne(H, 0, 0, .55 * s, 1.1 * s, rinde, baumStoffeJZ(H, o))); return g; }
  const laub = (j.laub || ['#4f8a34'])[1], gruen = H.farbe(laub, .8);
  for(let i = 0; i < 5; i++){ const a = i * 1.26; g.add(strBall(H, gruen, .2 * s, Math.cos(a) * .17 * s, .66 * s + (i % 2) * .08, Math.sin(a) * .17 * s)); }
  if(o.jahreszeit !== 'herbst'){ const fl = ['#e8405a', '#f0c030', '#e86ab8', '#f4f4f4']; for(let i = 0; i < 7; i++){ const a = i * .9; g.add(strBall(H, H.farbe(fl[i % 4], .7), .06 * s, Math.cos(a) * .26 * s, .78 * s + (i % 3) * .05, Math.sin(a) * .26 * s)); } }
  return g; }

/* ===================== TEILE: Fahrzeuge ===================== */
/* Auto: ca. 4 m lang, Vorderseite +z. art 'auto' (rot) oder 'polizei' (weiß-blau mit Blaulicht) */
function strAutoTeil(H, art, farbe, schnee){ const T = H.T, S = strStoffe(H), g = new T.Group(), polizei = art === 'polizei';
  const lack = H.farbe(polizei ? '#f4f6f8' : (farbe || '#d8302a'), .35, { metalness: .1 }), blau = H.farbe('#1e4aa8', .4), glas = H.farbe('#5a8ab0', .1, { metalness: .2 });
  g.add(strKiste(H, lack, 1.78, .62, 4.0, 0, .66, 0)); g.add(strKiste(H, lack, 1.7, .14, 3.7, 0, 1.0, -.05));
  g.add(strKiste(H, glas, 1.6, .46, 2.0, 0, 1.3, -.3)); g.add(strKiste(H, lack, 1.62, .1, 1.9, 0, 1.58, -.3));
  [-1, 1].forEach(sd => { g.add(strKiste(H, lack, .06, .48, .1, sd * .78, 1.3, .68)); g.add(strKiste(H, lack, .06, .48, .14, sd * .78, 1.3, -.3)); g.add(strKiste(H, lack, .06, .48, .1, sd * .78, 1.3, -1.28)); });
  const vorn = strKiste(H, glas, 1.5, .5, .06, 0, 1.28, .72); vorn.rotation.x = -.5; g.add(vorn);
  if(polizei){ [-1, 1].forEach(sd => { g.add(strKiste(H, blau, .02, .2, 3.6, sd * .9, .72, 0)); }); g.add(strKiste(H, blau, 1.6, .02, .9, 0, 1.075, 1.4)); }
  const rad = new T.CylinderGeometry(.34, .34, .26, 20), kappe = new T.CylinderGeometry(.17, .17, .28, 14);
  [[-1, 1.3], [1, 1.3], [-1, -1.3], [1, -1.3]].forEach(([sd, zz]) => { const r = H.netz(rad, S.reifen, sd * .8, .34, zz); r.rotation.z = Math.PI / 2; g.add(r); const k = H.netz(kappe, S.metall, sd * .8, .34, zz); k.rotation.z = Math.PI / 2; g.add(k);
    g.add(strKiste(H, S.dunkel, .1, .12, .9, sd * .86, .7, zz)); });
  g.add(strKiste(H, S.dunkel, 1.82, .2, .14, 0, .42, 2.0)); g.add(strKiste(H, S.dunkel, 1.82, .2, .14, 0, .42, -2.0));
  const licht = H.farbe('#fff6c8', .2, { emissive: '#fff0b0', emissiveIntensity: .5 }), rueck = H.farbe('#e8202a', .3, { emissive: '#c01010', emissiveIntensity: .3 });
  [-1, 1].forEach(sd => { const l = H.netz(new T.CylinderGeometry(.14, .14, .06, 16), licht, sd * .6, .75, 2.0); l.rotation.x = Math.PI / 2; g.add(l); g.add(strKiste(H, rueck, .32, .16, .04, sd * .66, .8, -2.01)); g.add(strKiste(H, lack, .06, .1, .18, sd * .86, 1.18, .55)); });
  g.add(strKiste(H, S.weiss, .5, .12, .03, 0, .5, 2.075));
  if(schnee && !polizei) g.add(strKiste(H, S.schnee, 1.5, .1, 1.7, 0, 1.68, -.3));
  if(polizei){ g.add(strKiste(H, S.dunkel, 1.1, .1, .32, 0, 1.68, -.2)); const paare = [];
    [-1, 1].forEach(sd => { const aus = strBall(H, H.farbe('#2a4a8a', .3), .17, sd * .3, 1.8, -.2, 1.4, .9, 1), an = H.netz(S.kugel, H.leuchtend('#3a9aff'), sd * .3, 1.8, -.2, false); an.scale.set(.27, .18, .2); an.visible = false; g.add(aus); g.add(an); paare.push({ an, aus }); });
    g.userData.aktion = v => { const k = Math.floor(v * 12) % 2, ein = v > .04; paare.forEach((p, i) => { const leuchtet = ein && (i === k || v > .97); p.an.visible = leuchtet; p.aus.visible = !leuchtet; }); }; }
  return g; }
function strLaster(H){ const T = H.T, S = strStoffe(H), g = new T.Group(), kab = H.farbe('#2a6ac8', .4, { metalness: .1 }), koffer = H.farbe('#f4f2ec', .7), streif = H.farbe('#f08a2a', .6), glas = H.farbe('#5a8ab0', .1);
  g.add(strKiste(H, S.dunkel, 1.9, .3, 6.6, 0, .75, -.2));
  g.add(strKiste(H, kab, 2.3, 1.9, 1.6, 0, 1.85, 2.55)); g.add(strKiste(H, kab, 2.3, .5, .3, 0, .95, 3.4));
  g.add(strKiste(H, glas, 2.1, .8, .06, 0, 2.3, 3.36)); [-1, 1].forEach(sd => g.add(strKiste(H, glas, .06, .7, .8, sd * 1.15, 2.3, 2.85)));
  g.add(strKiste(H, koffer, 2.4, 2.5, 4.7, 0, 2.15, -1.25)); [-1, 1].forEach(sd => g.add(strKiste(H, streif, .02, .4, 4.5, sd * 1.21, 1.6, -1.25))); g.add(strKiste(H, streif, 2.4, .4, .02, 0, 1.6, -3.61));
  const rad = new T.CylinderGeometry(.48, .48, .34, 20), kappe = new T.CylinderGeometry(.22, .22, .36, 14);
  [2.4, -1.6, -2.6].forEach(zz => [-1, 1].forEach(sd => { const r = H.netz(rad, S.reifen, sd * 1.0, .48, zz); r.rotation.z = Math.PI / 2; g.add(r); const k = H.netz(kappe, S.metall, sd * 1.0, .48, zz); k.rotation.z = Math.PI / 2; g.add(k); }));
  const licht = H.farbe('#fff6c8', .2, { emissive: '#fff0b0', emissiveIntensity: .5 });
  [-1, 1].forEach(sd => { const l = H.netz(new T.CylinderGeometry(.16, .16, .06, 16), licht, sd * .85, 1.05, 3.56); l.rotation.x = Math.PI / 2; g.add(l); g.add(strKiste(H, kab, .08, .3, .12, sd * 1.25, 2.3, 3.2)); });
  g.add(strKiste(H, S.metall, 1.4, .3, .04, 0, 1.4, 3.37));
  return g; }
/* Fahrrad: Seite zeigt nach +z, Vorderrad bei +x. g = Größe (1 = Erwachsene), kind: Stützräder */
function strRad(H, s, farbe, kind){ const T = H.T, S = strStoffe(H), g = new T.Group(), rahmen = H.farbe(farbe, .35, { metalness: .2 }), r = .34 * s;
  const reifen = new T.TorusGeometry(r, .035 * s, 8, 28), speiche = new T.CylinderGeometry(.006, .006, r * 2, 4);
  [-.55 * s, .55 * s].forEach(x => { g.add(H.netz(reifen, S.reifen, x, r, 0)); g.add(H.netz(new T.TorusGeometry(r * .9, .012, 6, 24), S.metall, x, r, 0));
    for(let i = 0; i < 3; i++){ const sp = H.netz(speiche, S.metall, x, r, 0); sp.rotation.z = i * Math.PI / 3; g.add(sp); }
    const nabe = H.netz(new T.CylinderGeometry(.03, .03, .08, 10), S.metall, x, r, 0); nabe.rotation.x = Math.PI / 2; g.add(nabe); });
  const P = (x, y) => [x * s, y * s, 0], hinten = P(-.55, .34), tret = P(-.05, .3), sattelR = P(-.2, .82), lenkR = P(.4, .86), vorn = P(.55, .34);
  g.add(strStab(H, rahmen, hinten, tret, .022 * s)); g.add(strStab(H, rahmen, hinten, sattelR, .02 * s)); g.add(strStab(H, rahmen, tret, sattelR, .026 * s));
  g.add(strStab(H, rahmen, tret, lenkR, .03 * s)); g.add(strStab(H, rahmen, sattelR, P(.36, .78), .026 * s)); g.add(strStab(H, rahmen, lenkR, vorn, .024 * s));
  g.add(strStab(H, S.metall, sattelR, P(-.24, .95), .016 * s)); g.add(strBall(H, S.dunkel, .1 * s, -.21 * s, .98 * s, 0, 1.3, .35, .7));
  g.add(strStab(H, S.metall, lenkR, P(.36, 1.02), .016 * s)); const lenker = H.netz(new T.CylinderGeometry(.014 * s, .014 * s, .5 * s, 8), S.metall, .34 * s, 1.02 * s, 0); lenker.rotation.x = Math.PI / 2; g.add(lenker);
  [-1, 1].forEach(sd => g.add(strStab(H, S.dunkel, P(.34, 1.02).map((v, i) => i === 2 ? sd * .2 * s : v), P(.3, 1.02).map((v, i) => i === 2 ? sd * .25 * s : v), .022 * s)));
  const kranz = H.netz(new T.CylinderGeometry(.09 * s, .09 * s, .02, 16), S.metall, tret[0], tret[1], .05); kranz.rotation.x = Math.PI / 2; g.add(kranz);
  g.add(strStab(H, S.metall, [tret[0], tret[1], .06], [tret[0] + .1 * s, tret[1] - .12 * s, .06], .012)); g.add(strKiste(H, S.dunkel, .1 * s, .025, .06 * s, tret[0] + .1 * s, tret[1] - .12 * s, .1));
  const schutz = new T.TorusGeometry(r * 1.08, .016 * s, 6, 16, Math.PI * .6); [-1, 1].forEach(sd => { const m = H.netz(schutz, rahmen, sd * .55 * s, r, 0); m.rotation.z = sd > 0 ? Math.PI * .2 : Math.PI * .2; g.add(m); });
  if(!kind){ g.add(strStab(H, S.metall, P(-.55, .34), P(-.55, .62), .012)); g.add(strKiste(H, S.dunkel, .4 * s, .03, .14, -.45 * s, .66 * s, 0)); const k = H.netz(new T.CylinderGeometry(.05, .05, .03, 12), S.gelb, .62 * s, .76 * s, 0); k.rotation.z = Math.PI / 2; g.add(k); }
  else { [-1, 1].forEach(sd => { g.add(strStab(H, S.metall, [hinten[0], hinten[1], 0], [hinten[0] - .02, .1, sd * .22], .012)); const sr = H.netz(new T.CylinderGeometry(.08, .08, .04, 14), S.weiss, hinten[0] - .02, .08, sd * .22); sr.rotation.x = Math.PI / 2; g.add(sr); });
    g.add(strBall(H, H.farbe('#f0c030', .5), .05, .4 * s, 1.08 * s, 0)); }
  return g; }
function strHelm(H){ const T = H.T, S = strStoffe(H), g = new T.Group(), schale = H.farbe('#2ab0d8', .35), dunkel = S.dunkel;
  const h = H.netz(new T.SphereGeometry(.15, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), schale, 0, .02, 0); h.scale.set(1, .95, 1.3); g.add(h);
  for(let i = -1; i <= 1; i++){ const l = strKiste(H, dunkel, .025, .03, .3, i * .06, .16 - Math.abs(i) * .02, 0); g.add(l); }
  const s = H.netz(new T.TorusGeometry(.15, .008, 6, 24, Math.PI), dunkel, 0, .02, 0); s.rotation.x = Math.PI; g.add(s);
  const schild = strKiste(H, H.farbe('#f0c030', .4), .2, .015, .07, 0, .08, .2); schild.rotation.x = .3; g.add(schild);
  return g; }
function strKinderwagen(H){ const T = H.T, S = strStoffe(H), g = new T.Group(), stoff = H.farbe('#2a4a8a', .8), hell = H.farbe('#f4f0e6', .7);
  const wanne = H.netz(new T.CylinderGeometry(.32, .32, .44, 20, 1, false, Math.PI / 2, Math.PI), stoff, 0, .62, 0); wanne.rotation.x = Math.PI / 2; wanne.scale.set(1.25, 1, 1); g.add(wanne);
  g.add(strKiste(H, hell, .8, .04, .42, 0, .62, 0));
  const dach = H.netz(new T.SphereGeometry(.24, 18, 10, 0, Math.PI, 0, Math.PI / 2), stoff, -.18, .63, 0); dach.rotation.y = Math.PI / 2; dach.scale.set(1, 1.25, 1.05); g.add(dach);
  g.add(H.netz(new T.TorusGeometry(.24, .012, 6, 20, Math.PI), hell, -.18, .63, 0).rotateY(Math.PI / 2));
  [-1, 1].forEach(sd => { g.add(strStab(H, S.metall, [-.3, .5, sd * .18], [-.65, 1.02, sd * .18], .015)); g.add(strStab(H, S.metall, [-.3, .45, sd * .18], [-.32, .16, sd * .18], .012)); g.add(strStab(H, S.metall, [.3, .45, sd * .18], [.32, .16, sd * .18], .012)); });
  const griff = H.netz(new T.CylinderGeometry(.025, .025, .44, 10), S.dunkel, -.65, 1.02, 0); griff.rotation.x = Math.PI / 2; g.add(griff);
  const rad = new T.TorusGeometry(.12, .03, 8, 20); [[-.32, -1], [-.32, 1], [.32, -1], [.32, 1]].forEach(([x, sd]) => { g.add(H.netz(rad, S.reifen, x, .15, sd * .22)); g.add(H.netz(new T.CylinderGeometry(.05, .05, .02, 12), S.metall, x, .15, sd * .23).rotateX(Math.PI / 2)); });
  g.add(strBall(H, H.farbe('#f0c030', .6), .04, .32, .7, .2));
  return g; }
function strTasche(H){ const T = H.T, S = strStoffe(H), g = new T.Group(), stoff = H.farbe('#5a9a5a', .9), henkel = H.farbe('#3a6a3a', .9);
  const k = new T.CylinderGeometry(.21, .19, .38, 4, 1); const b = H.netz(k, stoff, 0, .19, 0); b.rotation.y = Math.PI / 4; b.scale.set(1.15, 1, .5); g.add(b);
  g.add(strKiste(H, H.farbe('#f0c030', .8), .14, .14, .01, 0, .2, .085));
  [-1, 1].forEach(sd => { const h = H.netz(new T.TorusGeometry(.1, .012, 6, 16, Math.PI), henkel, sd * .06, .38, 0); h.rotation.y = Math.PI / 2; h.scale.set(1, 1.3, 1); g.add(h); });
  const weiss = H.farbe('#f0f4e8', .7), gruen = H.farbe('#4a9a3a', .7);
  const lauch = new T.Group(); lauch.position.set(.08, .25, 0); lauch.rotation.z = -.3; g.add(lauch);
  lauch.add(H.netz(new T.CylinderGeometry(.03, .032, .26, 10), weiss, 0, .1, 0)); lauch.add(H.netz(new T.CylinderGeometry(.034, .03, .14, 10), H.farbe('#9ac870', .7), 0, .3, 0));
  [-.3, .2, .5].forEach((w, i) => { const bl = H.netz(new T.ConeGeometry(.035, .24, 6), gruen, Math.sin(w) * .05, .45 + i * .01, 0); bl.rotation.z = w; lauch.add(bl); });
  const brot = strBall(H, H.farbe('#c8843a', .8), .045, -.08, .42, 0, 1, 3.6, 1); brot.rotation.z = .25; g.add(brot);
  g.add(strBall(H, H.farbe('#b8743a', .8), .08, -.02, .38, -.02, 1, .7, .8));
  return g; }
function strEisbecher(H){ const T = H.T, S = strStoffe(H), g = new T.Group(), glas = new T.MeshStandardMaterial({ color: '#d8eef8', transparent: true, opacity: .55, roughness: .1 }); glas.userData.ohneUmriss = true;
  g.add(H.netz(new T.CylinderGeometry(.06, .07, .015, 20), glas, 0, .008, 0)); g.add(H.netz(new T.CylinderGeometry(.012, .016, .09, 10), glas, 0, .06, 0));
  const schale = H.netz(new T.SphereGeometry(.1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glas, 0, .2, 0); schale.scale.set(1, .9, 1); g.add(schale);
  g.add(H.netz(new T.CylinderGeometry(.095, .07, .04, 20), H.farbe('#f4a0b8', .6), 0, .16, 0));
  [['#f4a0b8', -.045, 0], ['#7a4a2a', .045, .02], ['#fff2a8', 0, -.04]].forEach(([c, x, zz]) => g.add(strBall(H, H.farbe(c, .7), .055, x, .23, zz)));
  const sahne = H.farbe('#fbfaf4', .6); [[.06, .28], [.045, .32], [.028, .355]].forEach(([r, y]) => g.add(strBall(H, sahne, r, 0, y, .01)));
  g.add(H.netz(new T.ConeGeometry(.018, .05, 8), sahne, 0, .385, .01));
  g.add(strBall(H, H.farbe('#d8202a', .3), .02, .015, .4, .02)); g.add(strStab(H, H.farbe('#3a7a2a', .6), [.015, .415, .02], [.03, .45, .01], .003));
  const waffel = strKiste(H, H.farbe('#e0b060', .7), .02, .12, .07, .07, .3, -.02); waffel.rotation.z = -.4; g.add(waffel);
  const sauce = H.farbe('#5a2e1a', .4); [[-.03, .3], [.03, .29]].forEach(([x, y]) => g.add(strBall(H, sauce, .025, x, y, .045, 1, .5, .6)));
  return g; }
function strTuete(H){ const T = H.T, g = new T.Group(), waffel = strBild(H, 64, 64, (c, b, h) => { c.fillStyle = '#e0a858'; c.fillRect(0, 0, b, h); c.strokeStyle = '#a8702e'; c.lineWidth = 3; for(let i = -4; i < 8; i++){ c.beginPath(); c.moveTo(i * 12, 0); c.lineTo(i * 12 + 64, h); c.stroke(); c.beginPath(); c.moveTo(i * 12 + 64, 0); c.lineTo(i * 12, h); c.stroke(); } });
  const tuete = H.netz(new T.ConeGeometry(.05, .17, 16), waffel, 0, .085, 0); tuete.rotation.x = Math.PI; g.add(tuete);
  g.add(H.netz(new T.CylinderGeometry(.054, .05, .02, 16), H.farbe('#d8984a', .7), 0, .175, 0));
  g.add(strBall(H, H.farbe('#f4a0b8', .7), .052, 0, .21, 0)); g.add(strBall(H, H.farbe('#9ad86a', .7), .048, .005, .285, .005));
  g.add(strBall(H, H.farbe('#4a2a1a', .5), .008, .02, .3, .045)); g.add(strBall(H, H.farbe('#f0e04a', .5), .008, -.02, .23, .048));
  return g; }
function strMuenze(H){ const T = H.T, g = new T.Group(), silber = H.farbe('#e8edf2', .25, { metalness: .3 }), rand = H.farbe('#c8d0d8', .25, { metalness: .3 });
  g.add(H.netz(new T.CylinderGeometry(.07, .07, .014, 32), silber, 0, .007, 0));   g.add(H.netz(new T.CylinderGeometry(.045, .045, .006, 24), rand, 0, .016, 0)); g.rotation.z = .12;
  return g; }

BUEHNEN.strasse = {
  titel: 'Stadtstraße mit Kreuzung, Zebrastreifen, Ampel, Bushaltestelle und Eisdiele',
  plaetze: { 1: 'auf dem Zebrastreifen', 2: 'an der Ampel', 3: 'an der Bushaltestelle', 4: 'vor der Eisdiele', 5: 'auf der Treppe vor dem Haus', 6: 'auf der Straße (für Fahrzeuge)', 7: 'vorn links auf dem Bürgersteig', 8: 'vorn rechts auf dem Bürgersteig', 9: 'vorn in der Mitte auf dem Bürgersteig', 10: 'am Fahrradständer' },
  aktion: 'Die Ampel schaltet von Rot auf Grün', tuer: 'Die Haustür an der Treppe geht auf',
  bauen(o){ const { H, T, z } = neueBuehne('strasse', o, { pos: [0, 1.75, 12.2], ziel: [0, 1.35, -3] }); const szene = z.szene, j = jz(o), S = strStoffe(H);
    z.hoehe = strHoehe; z.tueren = []; z.strRot = []; z.strGruen = []; z.strAuto = [];
    const zeit = o.zeit || 'tag'; z.strLeucht = zeit === 'nacht' ? 1.3 : zeit === 'abend' ? .7 : .1;
    z.strFensterAn = H.farbe(zeit === 'tag' ? '#9cc8e0' : '#4a5a78', .15, { emissive: '#ffb040', emissiveIntensity: zeit === 'nacht' ? 1.0 : zeit === 'abend' ? .5 : 0 }); z.strFensterAn.name = 'fenster';
    z.strFensterAus = H.farbe(zeit === 'tag' ? '#86b4d0' : '#3a4a68', .15);
    z.strLampe = H.farbe('#fff4d0', .3, { emissive: '#ffe08a', emissiveIntensity: zeit === 'nacht' ? 1.6 : zeit === 'abend' ? 1 : .15 }); z.strLampe.name = 'fenster';
    /* Fahrbahn (Asphalt) überall, darauf Markierungen */
    const asphalt = H.netz(new T.PlaneGeometry(220, 220), H.farbe(o.wetter === 'regen' ? '#3a3e44' : '#4a4e55', .9), 0, 0, 0, false); asphalt.rotation.x = -Math.PI / 2; szene.add(asphalt);
    const markM = j.schnee ? H.farbe('#e8edf3', .8) : H.farbe('#f4f4ee', .7);
    for(let i = 0; i < 6; i++) szene.add(strKiste(H, markM, 3.0, .012, .5, 0, .006, -3.3 + i * 1.0));
    for(let x = -30; x < 30; x += 3){ if((x > -2.6 && x < 2) || (x > 3.5 && x < 11)) continue; szene.add(strKiste(H, markM, 1.6, .012, .12, x + .8, .006, -.8)); }
    [[7.5, -12], [7.5, -18], [7.5, -24], [7.5, -30], [7.5, 6], [7.5, 12]].forEach(([x, zz]) => szene.add(strKiste(H, markM, .12, .012, 1.6, x, .006, zz)));
    szene.add(strKiste(H, markM, .3, .012, 2.8, -2.0, .006, .7)); szene.add(strKiste(H, markM, .3, .012, 2.8, 2.0, .006, -2.3));
    /* Bürgersteige mit Pflaster und Bordstein */
    const pfl = strPflaster(H, j), steig = (x0, x1, z0, z1) => { const t = pfl.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0) / 1.6, (z1 - z0) / 1.6); const m = H.farbe('#ffffff', .9, { map: t }); m.userData.bildBehalten = true;
      const k = strKiste(H, m, x1 - x0, STR_BORD, z1 - z0, (x0 + x1) / 2, STR_BORD / 2, (z0 + z1) / 2); k.castShadow = false; szene.add(k); };
    steig(-60, 4.5, 2.2, 30); steig(10.5, 60, 2.2, 30); steig(-60, 4.5, -12, -3.8); steig(10.5, 60, -80, -3.8);
    const bord = H.farbe(j.schnee ? '#d8dee6' : '#a8a8a4', .8);
    [[-60, 4.5, 2.2], [10.5, 60, 2.2], [-60, 4.5, -3.8], [10.5, 60, -3.8]].forEach(([x0, x1, zz]) => szene.add(strKiste(H, bord, x1 - x0, .15, .16, (x0 + x1) / 2, .075, zz)));
    [[4.5, 2.2, 30], [10.5, 2.2, 30], [4.5, -12, -3.8], [10.5, -80, -3.8]].forEach(([x, z0, z1]) => szene.add(strKiste(H, bord, .16, .15, z1 - z0, x, .075, (z0 + z1) / 2)));
    if(j.schnee){ [[-14, 4.2, 2.45], [14, 40, 2.45], [-14, 4.2, -4.05], [12, 40, -4.05], [-14, 4.2, 1.95], [-14, 4.2, -3.55]].forEach(([x0, x1, zz]) => { for(let x = x0; x < x1; x += 1.3){ if(Math.abs(x) < 1.8) continue; szene.add(strBall(H, S.schnee, .5, x + .6, strHoehe(x + .6, zz), zz, 1.4, .3, .45)); } }); }
    /* Häuserzeile hinten (Bäckerei, Haus, Hauseingang mit Treppe, Eisdiele) und hinter der Querstraße */
    const reihe = [[-14.5, 4, '#a07ad0', 2, 'normal', '#7a4a3a'], [-10.5, 4.5, '#5aa0d8', 2, 'baecker', '#b8452e'], [-6, 4, '#eab840', 2, 'normal', '#8a3a2a'],
      [-2, 4, '#e47a6a', 3, 'tuer', '#6a4a4a'], [2, 4, '#5ec0a0', 2, 'eis', '#b8452e'], [12.75, 4.5, '#ec9a4a', 2, 'normal', '#7a4a3a'], [17.25, 4.5, '#8ab84a', 3, 'normal', '#b8452e']];
    reihe.forEach(([x, b, farbe, og, eg, dach], i) => { const hs = strHaus(H, { b, farbe, og, eg, dach, schnee: j.schnee, kamin: i % 2 === 0, tuerX: eg === 'tuer' ? .9 : 0, tuerFarbe: '#2a6a8a' }, z); hs.position.set(x, 0, STR_HAUS_Z); szene.add(hs); });
    /* Seitenwand des Eckhauses hinter der Querstraße mit Fenstern */
    for(let k = 0; k < 3; k++) for(let i = 0; i < 4; i++){ const zz = STR_HAUS_Z - 1 - i * 1.8, y = k === 0 ? 1.7 : 3.1 + (k - 1) * 2.7 + 1.35; szene.add(strKiste(H, S.weiss, .08, 1.32, .98, 10.5 - .02, y, zz)); szene.add(strKiste(H, H.zufall() < .6 ? z.strFensterAn : z.strFensterAus, .06, 1.14, .8, 10.5 - .05, y, zz)); }
    /* Hintergrund: Häuser an der Querstraße und dahinter (bemalte Blöcke) */
    [['#d8c0a0', 10.5, 22, -20, -44, 10], ['#c8a8b8', -30, 4.5, -22, -30, 14], ['#a8b8c8', 10.5, 30, -46, -54, 13], ['#e0c888', -6, 10.5, -46, -54, 12], ['#b8c8a0', -30, -6, -38, -46, 16]].forEach(([f, x0, x1, z0, z1, h]) => {
      const t = strFassade(H, f); t.repeat.set((x1 - x0) / 2.6, h / 2.6); const m = H.farbe('#ffffff', .9, { map: t }); m.userData.bildBehalten = true; szene.add(strKiste(H, m, x1 - x0, h, z0 - z1, (x0 + x1) / 2, h / 2, (z0 + z1) / 2));
      szene.add(strKiste(H, H.farbe(j.schnee ? '#f2f6fa' : '#8a5a4a', .9), x1 - x0 + .3, .3, z0 - z1 + .3, (x0 + x1) / 2, h + .15, (z0 + z1) / 2)); });
    /* Bäume am Bürgersteig */
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    [[-8.2, -4.7, 6.5], [13.5, -4.7, 7], [-6.5, 3.4, 6.5], [-12, 3.2, 6]].forEach(([x, zz, h]) => { szene.add(bBaum(H, x, zz, STR_BORD, h, rinde, bm)); szene.add(strKiste(H, H.farbe(j.schnee ? '#eef2f6' : '#6a5038', .95), 1.2, .02, 1.2, x, STR_BORD + .01, zz));
      if(j.schnee) for(let q = 0; q < 6; q++){ const a = q * 1.1 + .3; szene.add(strBall(H, S.schnee, .28, x + Math.cos(a) * 1.0, h * .62 + (q % 3) * .4, zz + Math.sin(a) * 1.0, 1.6, .45, 1.2)); } });
    /* Laternen */
    [[-3.8, 2.65], [3.9, 2.65], [-3.0, -4.25], [4.0, -4.35], [-12, -4.25], [14.8, -4.25]].forEach(([x, zz]) => { const l = strLaterne(H, z, j.schnee); l.position.set(x, STR_BORD, zz); szene.add(l); });
    if(zeit === 'nacht'){ [[-3.8, 2.65], [3.9, 2.65], [-3.0, -4.25], [4.0, -4.35]].forEach(([x, zz]) => { const pl = new T.PointLight('#ffc870', .45, 6, 2); pl.position.set(x, 3.9, zz); szene.add(pl); }); }
    /* Ampeln: Fußgängerampel auf beiden Seiten, Autoampel an der Ecke zur Querstraße */
    const fa1 = strFussAmpel(H, z, true); fa1.position.set(-1.7, STR_BORD, -4.15); szene.add(fa1);
    const fa2 = strFussAmpel(H, z, true); fa2.position.set(-2.2, STR_BORD, 2.45); szene.add(fa2);
    const aa = strAutoAmpel(H, z); aa.position.set(4.25, STR_BORD, -4.2); aa.rotation.y = .7; szene.add(aa);
    /* Bushaltestelle, Eis-Tresen mit Tischchen, Fahrradständer mit Fahrrad, Blumenkübel */
    const hs = strHaltestelle(H, j.schnee); hs.position.set(-5.1, STR_BORD, -6.4); szene.add(hs);
    const tr = strTresen(H, j.schnee); tr.position.set(3.0, STR_BORD, -6.75); szene.add(tr);
    const tisch = new T.Group(); tisch.position.set(1.3, STR_BORD, -6.7); szene.add(tisch); tisch.add(H.netz(new T.CylinderGeometry(.35, .35, .04, 18), S.weiss, 0, .74, 0)); tisch.add(H.netz(new T.CylinderGeometry(.03, .03, .74, 8), S.metall, 0, .37, 0));
    [-1, 1].forEach(sd => { const st = new T.Group(); st.position.set(sd * .55, 0, 0); tisch.add(st); st.add(strKiste(H, H.farbe('#f06a96', .5), .38, .04, .38, 0, .46, 0)); st.add(strKiste(H, H.farbe('#f06a96', .5), .04, .42, .38, sd * .19, .7, 0)); [-1, 1].forEach(a => [-1, 1].forEach(b2 => st.add(strKiste(H, S.metall, .03, .46, .03, a * .16, .23, b2 * .16)))); });
    if(!j.schnee){ const tb = strTuete(H); tb.scale.setScalar(1.2); tb.position.set(.1, .76, .05); tisch.add(tb); }
    const st = strStaender(H, 4); st.position.set(-2.8, STR_BORD, 3.4); szene.add(st);
    const radDeko = strRad(H, 1, '#2a8ad0'); radDeko.position.set(-3.7, STR_BORD, 3.4); szene.add(radDeko);
    [[-2.6, -7.15, false], [4.1, -7.15, false], [-6.9, -7.15, false]].forEach(([x, zz, gr]) => { const k = strKuebel(H, o, j, gr); k.position.set(x, STR_BORD, zz); szene.add(k); });
    /* geparktes blaues Auto in der Querstraße */
    const park = strAutoTeil(H, 'auto', '#3a7ad8', j.schnee); park.position.set(9.4, 0, -11); szene.add(park);
    /* Herbst: Blätter auf dem Bürgersteig */
    if(o.jahreszeit === 'herbst'){ const lb = ['#e08a2a', '#c85a2a', '#e8b83a'], blatt = new T.CircleGeometry(.08, 6); for(let i = 0; i < 40; i++){ const vorn = i % 2, x = -4 + H.zufall() * 8, zz = vorn ? 2.5 + H.zufall() * 6 : -4.1 - H.zufall() * 3.3; const b2 = H.netz(blatt, H.farbe(lb[i % 3], .8), x, STR_BORD + .01, zz, false); b2.rotation.x = -Math.PI / 2; szene.add(tierHilfen(H).ohne(b2)); } }
    /* Aktion: Ampel schaltet von Rot auf Grün (Autos bekommen Gelb und dann Rot) */
    z.aktion = v => { const gruen = v > .62; z.strRot.forEach(p => strLicht(p, !gruen)); z.strGruen.forEach(p => strLicht(p, gruen));
      strLicht(z.strAuto[2], v < .25); strLicht(z.strAuto[1], v >= .25 && v < .5); strLicht(z.strAuto[0], v >= .5); };
    z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y === undefined ? strHoehe(x, zz) : y, z: zz, dreh: dreh || 0 }; };
    P(1, 0, -.9, 0); P(2, -1.15, 3.0, .25); P(3, -4.3, -5.0, .3); P(4, 1.75, -5.3, -.2); P(5, -1.1, STR_HAUS_Z + .55, .1, .44);
    P(6, 3.6, -2.3, -Math.PI / 2); P(7, -1.3, 6.6, .3); P(8, 1.3, 6.6, -.3); P(9, 0, 5.2, 0); P(10, -1.9, 4.4, .35);
    return z; }
};
TEILE.auto = { art: 'ding', text: 'freundliches rotes Auto', bauen: (H, c) => strAutoTeil(H, 'auto', '#d8302a', c && c.jahreszeit === 'winter') };
TEILE.polizeiauto = { art: 'ding', text: 'Polizeiauto (weiß-blau) mit Blaulicht', aktion: 'Das Blaulicht blinkt', bauen: H => strAutoTeil(H, 'polizei') };
TEILE.lastwagen = { art: 'ding', text: 'Lastwagen mit blauem Führerhaus', bauen: H => strLaster(H) };
TEILE.fahrrad = { art: 'ding', text: 'Fahrrad für Erwachsene', bauen: H => strRad(H, 1, '#2a8a4a') };
TEILE.kinderfahrrad = { art: 'ding', text: 'Kinderfahrrad mit Stützrädern', bauen: H => strRad(H, .66, '#e8405a', true) };
TEILE.fahrradhelm = { art: 'ding', text: 'Fahrradhelm', bauen: H => { const g = strHelm(H); g.scale.setScalar(1.3); return g; } };
TEILE.kinderwagen = { art: 'ding', text: 'Kinderwagen', bauen: H => strKinderwagen(H) };
TEILE.einkaufstasche = { art: 'ding', text: 'volle Stofftasche mit Lauch und Brot', bauen: H => { const g = strTasche(H); g.scale.setScalar(1.3); return g; } };
TEILE.eisbecher = { art: 'ding', text: 'großer Eisbecher mit Kugeln und Sahne', bauen: H => { const g = strEisbecher(H); g.scale.setScalar(1.6); return g; } };
TEILE.eistuete = { art: 'ding', text: 'Eistüte mit zwei Kugeln', bauen: H => { const g = strTuete(H); g.scale.setScalar(1.7); return g; } };
TEILE.geldstueck = { art: 'ding', text: 'kleine silberne Münze', bauen: H => { const g = strMuenze(H); g.scale.setScalar(1.6); return g; } };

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

/* ===================== BÜHNEN: BAHNHOF UND BUS =====================
   Bahnhof (draußen): Bahnsteig mit Kante und gelber Linie, Gleis mit Schwellen, Bahnsteigdach, Bahnhofsuhr, Fahrkartenautomat,
   Anzeigetafel, Bank, Mülleimer, Lautsprecher, Bahnhofsgebäude und ein Regionalzug (Lasche: der Zug fährt ein).
   Bus (drinnen): Blick durch den Mittelgang nach vorn zum Fahrer, Sitze mit Stoffmuster, Haltestangen, Kinderwagenplatz,
   Mitteltür (Tür-Lasche) und Landschaft vor den Fenstern (Lasche: sie zieht vorbei).
   Alle Hilfsfunktionen dieser Datei beginnen mit vrk. */

/* Viele Kisten als EIN Netz: liste = [[breite, hoehe, tiefe, x, y, z, drehY, drehZ], ...] */
function vrkKisten(H, liste, mat, schatten){ const T = H.T, pos = [], nor = [];
  liste.forEach(([w, h, d, x, y, zz, ry, rz]) => { const g = new T.BoxGeometry(w, h, d).toNonIndexed(); if(rz) g.rotateZ(rz); if(ry) g.rotateY(ry); g.translate(x, y, zz);
    const p = g.attributes.position.array, n = g.attributes.normal.array; for(let i = 0; i < p.length; i++){ pos.push(p[i]); nor.push(n[i]); } g.dispose(); });
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  return H.netz(geo, mat, 0, 0, 0, schatten); }
function vrkRR(g, x, y, w, h, r){ g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function vrkBildMat(H, b, h, malen, basic){ const t = H.leinwand(b, h, malen); if(basic) return new H.T.MeshBasicMaterial({ map: t, toneMapped: false }); const m = H.farbe('#ffffff', .6, { map: t }); m.userData.bildBehalten = true; return m; }

/* ---------- Symbole (ohne Schrift) ---------- */
function vrkZugSymbol(g, x, y, s, farbe, grund){ g.fillStyle = farbe; vrkRR(g, x - s * .42, y - s * .5, s * .84, s * .82, s * .2); g.fill();
  g.fillStyle = grund; g.fillRect(x - s * .3, y - s * .38, s * .6, s * .26); g.beginPath(); g.arc(x - s * .2, y + s * .14, s * .07, 0, 7); g.arc(x + s * .2, y + s * .14, s * .07, 0, 7); g.fill();
  g.strokeStyle = farbe; g.lineWidth = s * .07; g.beginPath(); g.moveTo(x - s * .22, y + s * .32); g.lineTo(x - s * .36, y + s * .5); g.moveTo(x + s * .22, y + s * .32); g.lineTo(x + s * .36, y + s * .5); g.stroke(); }
function vrkBusSymbol(g, x, y, s, farbe, grund){ g.fillStyle = farbe; vrkRR(g, x - s * .5, y - s * .36, s, s * .62, s * .1); g.fill();
  g.fillStyle = grund; for(let i = 0; i < 3; i++) g.fillRect(x - s * .42 + i * s * .26, y - s * .28, s * .2, s * .2); g.fillRect(x + s * .36, y - s * .28, s * .08, s * .34);
  g.fillStyle = farbe; g.beginPath(); g.arc(x - s * .28, y + s * .27, s * .11, 0, 7); g.arc(x + s * .28, y + s * .27, s * .11, 0, 7); g.fill();
  g.fillStyle = grund; g.beginPath(); g.arc(x - s * .28, y + s * .27, s * .04, 0, 7); g.arc(x + s * .28, y + s * .27, s * .04, 0, 7); g.fill(); }
function vrkWagenSymbol(g, x, y, s, farbe){ g.strokeStyle = farbe; g.fillStyle = farbe; g.lineWidth = s * .08; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - s * .35, y - s * .05); g.arc(x, y - s * .05, s * .35, Math.PI, 0, true); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(x - s * .35, y - s * .05); g.lineTo(x - s * .48, y - s * .38); g.lineTo(x - s * .6, y - s * .38); g.stroke();
  g.beginPath(); g.arc(x - s * .25, y + s * .42, s * .1, 0, 7); g.arc(x + s * .25, y + s * .42, s * .1, 0, 7); g.fill(); }

/* ---------- Bahnhofsuhr: weißes Zifferblatt, Striche, Zeiger (10 nach 10), roter Sekundenzeiger ---------- */
function vrkUhr(H, r, zweiseitig){ const T = H.T, g = new T.Group(), weiss = H.farbe('#ffffff', .35), rand = H.farbe('#2a3440', .4), schwarz = H.farbe('#16181c', .4), rot = H.farbe('#d8302a', .4);
  g.add(H.netz(new T.CylinderGeometry(r, r, .1, 36), weiss, 0, 0, 0, false).rotateX(Math.PI / 2));
  g.add(H.netz(new T.CylinderGeometry(r * 1.08, r * 1.08, .07, 36), rand, 0, 0, 0, false).rotateX(Math.PI / 2));
  (zweiseitig ? [0, Math.PI] : [0]).forEach(dreh => { const f = new T.Group(); f.rotation.y = dreh; g.add(f);
    f.add(H.netz(new T.TorusGeometry(r, r * .07, 8, 36), rand, 0, 0, .05, false));
    const striche = []; for(let i = 0; i < 12; i++){ const a = i / 12 * Math.PI * 2, gross = i % 3 === 0, l = gross ? r * .24 : r * .14; striche.push([gross ? r * .08 : r * .05, l, .01, Math.sin(a) * (r * .86 - l / 2), Math.cos(a) * (r * .86 - l / 2), .055, 0, -a]); }
    f.add(vrkKisten(H, striche, schwarz, false));
    const zeiger = (l, b, w, mat, zz) => { const m = H.netz(new T.BoxGeometry(b, l, .012), mat, 0, 0, zz, false); m.geometry.translate(0, l / 2 - r * .1, 0); m.rotation.z = w; f.add(m); return m; };
    zeiger(r * .58, r * .1, Math.PI / 3, schwarz, .065); zeiger(r * .86, r * .07, -Math.PI / 3, schwarz, .075);
    zeiger(r * .72, r * .025, -3.7, rot, .085); const kelle = H.netz(new T.CylinderGeometry(r * .07, r * .07, .01, 16), rot, Math.sin(3.7) * r * .56, Math.cos(3.7) * r * .56, .086, false); kelle.rotation.x = Math.PI / 2; f.add(kelle);
    f.add(H.netz(new T.CylinderGeometry(r * .05, r * .05, .02, 12), rot, 0, 0, .09, false).rotateX(Math.PI / 2)); });
  return g; }
function vrkUhrMast(H){ const T = H.T, g = new T.Group(), m = H.farbe('#34485c', .45, { metalness: .4 });
  g.add(H.netz(new T.CylinderGeometry(.18, .22, .12, 16), m, 0, .06, 0));
  g.add(H.netz(new T.CylinderGeometry(.06, .08, 2.6, 12), m, 0, 1.3, 0));
  g.add(H.netz(new T.CylinderGeometry(.1, .06, .2, 12), m, 0, 2.62, 0));
  const u = vrkUhr(H, .38, true); u.position.y = 3.08; g.add(u);
  g.add(H.netz(new T.SphereGeometry(.07, 12, 8), m, 0, 3.53, 0)); return g; }

/* ---------- Fahrkartenautomat ---------- */
function vrkAutomat(H){ const T = H.T, g = new T.Group(), koerper = H.farbe('#2a7ac8', .45), front = H.farbe('#f2f4f6', .5), dunkel = H.farbe('#2a2e34', .5), gelb = H.farbe('#f2c230', .45);
  g.add(H.netz(new T.BoxGeometry(.95, .12, .6), dunkel, 0, .06, 0));
  g.add(H.netz(new T.BoxGeometry(.9, 1.7, .55), koerper, 0, .97, 0));
  g.add(H.netz(new T.BoxGeometry(1.0, .1, .68), koerper, 0, 1.86, .04));
  g.add(H.netz(new T.BoxGeometry(.76, 1.35, .03), front, 0, 1.0, .285, false));
  const schirm = vrkBildMat(H, 256, 192, (c, b, h) => { c.fillStyle = '#d8eefa'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a7ac8'; c.fillRect(0, 0, b, 30);
    vrkZugSymbol(c, 60, 100, 70, '#2a5a9a', '#d8eefa'); vrkBusSymbol(c, 150, 104, 64, '#2a5a9a', '#d8eefa');
    [['#3aa05a', 190], ['#e0a020', 150], ['#d8402a', 110]].forEach(([f, x], i) => { c.fillStyle = f; vrkRR(c, 20 + i * 76, 150, 64, 30, 8); c.fill(); });
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(212, 8); c.lineTo(232, 15); c.lineTo(212, 22); c.fill(); }, true);
  schirm.name = 'fenster'; g.add(H.netz(new T.PlaneGeometry(.5, .38), schirm, 0, 1.4, .302, false));
  g.add(H.netz(new T.BoxGeometry(.6, .48, .05), dunkel, 0, 1.4, .29, false));
  const tasten = []; for(let i = 0; i < 9; i++) tasten.push([.07, .05, .03, -.2 + (i % 3) * .09, 1.02 - Math.floor(i / 3) * .08, .3]);
  g.add(vrkKisten(H, tasten, H.farbe('#c8ccd2', .4), false));
  g.add(H.netz(new T.BoxGeometry(.14, .2, .04), gelb, .2, .97, .3, false));
  g.add(H.netz(new T.BoxGeometry(.06, .02, .03), dunkel, .2, 1.02, .325, false));
  g.add(H.netz(new T.BoxGeometry(.34, .14, .08), dunkel, 0, .55, .29, false));
  g.add(H.netz(new T.BoxGeometry(.26, .06, .02), gelb, 0, .67, .33, false));
  return g; }

/* ---------- Bank (Metallgestell, Holzlatten) ---------- */
function vrkBank(H, rahmen, holz){ const T = H.T, g = new T.Group(), r = H.farbe(rahmen || '#3a4a5a', .45, { metalness: .4 }), h = H.farbe(holz || '#c8843a', .75);
  const latten = []; for(let i = 0; i < 3; i++) latten.push([1.8, .04, .12, 0, .45, .16 - i * .15]);
  for(let i = 0; i < 3; i++) latten.push([1.8, .1, .03, 0, .62 + i * .13, -.24 - i * .025, 0, 0]);
  g.add(vrkKisten(H, latten, h));
  [-.78, .78].forEach(x => { g.add(H.netz(new T.BoxGeometry(.06, .45, .06), r, x, .22, .17)); g.add(H.netz(new T.BoxGeometry(.06, .9, .06), r, x, .45, -.26));
    g.add(H.netz(new T.BoxGeometry(.06, .05, .52), r, x, .42, -.04)); g.add(H.netz(new T.BoxGeometry(.06, .05, .46), r, x, .66, -.02)); });
  return g; }
function vrkMuell(H){ const T = H.T, g = new T.Group(), m = H.farbe('#e8962a', .45), d = H.farbe('#3a3e46', .5);
  g.add(H.netz(new T.CylinderGeometry(.21, .19, .72, 20), m, 0, .36, 0));
  g.add(H.netz(new T.CylinderGeometry(.225, .225, .1, 20), d, 0, .77, 0));
  const deckel = H.netz(new T.SphereGeometry(.22, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), d, 0, .82, 0); deckel.scale.y = .45; g.add(deckel);
  const loch = H.netz(new T.BoxGeometry(.2, .1, .02), H.farbe('#16181c', .6), 0, .84, .2, false); g.add(loch);
  g.add(H.netz(new T.BoxGeometry(.3, .06, .02), H.farbe('#ffffff', .5), 0, .45, .205, false));
  return g; }
function vrkLautsprecher(H){ const T = H.T, g = new T.Group(), m = H.farbe('#c8ccd2', .4, { metalness: .3 }), d = H.farbe('#3a3e46', .5);
  g.add(H.netz(new T.BoxGeometry(.06, .08, .3), d, 0, 0, 0));
  [-1, 1].forEach(s => { const k = H.netz(new T.CylinderGeometry(.05, .17, .32, 16, 1, true), H.farbe('#c8ccd2', .4, { metalness: .3, side: T.DoubleSide }), s * .2, 0, 0); k.rotation.z = -s * Math.PI / 2; g.add(k);
    g.add(H.netz(new T.SphereGeometry(.07, 12, 8), m, s * .06, 0, 0)); });
  return g; }
/* Anzeigetafel: zwei Seiten, nur Zeichen und Striche */
function vrkTafel(H){ const T = H.T, g = new T.Group(), rahmen = H.farbe('#1e2a44', .5);
  g.add(H.netz(new T.BoxGeometry(2.2, .72, .14), rahmen, 0, 0, 0));
  const bild = vrkBildMat(H, 512, 168, (c, b, h) => { c.fillStyle = '#0f1a3a'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a6ac8'; c.fillRect(0, 0, b, 18);
    vrkZugSymbol(c, 56, 92, 80, '#ffffff', '#0f1a3a');
    for(let i = 0; i < 3; i++){ const y = 40 + i * 42; c.fillStyle = '#f2c230'; [0, 1, 3, 4].forEach(k => c.fillRect(112 + k * 16, y, 12, 22)); c.fillRect(141, y + 4, 4, 4); c.fillRect(141, y + 14, 4, 4);
      c.fillStyle = '#ffffff'; vrkRR(c, 200, y + 2, 150 + (i * 53) % 120, 18, 6); c.fill(); c.fillStyle = i ? '#8ac0e8' : '#7ee07a'; c.beginPath(); c.moveTo(470, y); c.lineTo(492, y + 11); c.lineTo(470, y + 22); c.fill(); c.fillRect(440, y + 7, 30, 8); } }, true);
  bild.name = 'fenster';
  [1, -1].forEach(s => { const p = H.netz(new T.PlaneGeometry(2.08, .62), bild, 0, 0, s * .072, false); if(s < 0) p.rotation.y = Math.PI; g.add(p); });
  return g; }
function vrkPflaster(H){ return H.leinwand(256, 256, (g, b, h) => { const f = ['#b9b6ae', '#c4c1b8', '#aeaba3', '#bebbb2'];
  for(let i = 0; i < 4; i++) for(let k = 0; k < 4; k++){ g.fillStyle = f[(i * 3 + k * 2 + (i * k) % 3) % 4]; g.fillRect(i * 64, k * 64, 64, 64); }
  g.strokeStyle = '#8f8c85'; g.lineWidth = 3; for(let i = 0; i <= 4; i++){ g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(b, i * 64); g.stroke(); } }); }

/* ---------- Regionalzug: zwei Wagen, Nasen vorn und hinten, Türen auf der Bahnsteigseite (+z) ---------- */
function vrkZug(H, licht){ const T = H.T, zug = new T.Group(), tueren = [];
  const weiss = H.farbe('#f6f4ee', .45), rot = H.farbe('#d8402a', .5), gelb = H.farbe('#f2c230', .45), dach = H.farbe('#b8bec4', .5), dunkel = H.farbe('#2a2e34', .6), scheibe = H.farbe('#1e2a38', .2);
  const glas = H.farbe('#2a4660', .2, { emissive: new T.Color('#ffe2a0'), emissiveIntensity: licht || 0 }); glas.name = 'fenster';
  const innen = vrkBildMat(H, 128, 256, (c, b, h) => { c.fillStyle = '#f4ecd2'; c.fillRect(0, 0, b, h); c.fillStyle = '#8a929c'; c.fillRect(0, h * .8, b, h * .2);
    c.fillStyle = '#2a6ac8'; vrkRR(c, 70, 120, 50, 90, 10); c.fill(); c.fillStyle = '#f2c230'; c.fillRect(30, 0, 9, h * .8); c.fillStyle = '#fff6d8'; c.fillRect(0, 0, b, 12); }, true);
  const yU = -.2, yO = 3.5, hoch = yO - yU, ym = (yU + yO) / 2, zs = 1.45;
  const wagen = (x0, x1, fenster, tuerX) => { const L = x1 - x0, xm = (x0 + x1) / 2;
    zug.add(H.netz(new T.BoxGeometry(L, hoch, zs * 2), weiss, xm, ym, 0));
    zug.add(H.netz(new T.BoxGeometry(L, .7, zs * 2 + .03), rot, xm, yU + .35, 0));
    zug.add(H.netz(new T.BoxGeometry(L, .1, zs * 2 + .03), rot, xm, 1.08, 0));
    zug.add(H.netz(new T.BoxGeometry(L - .2, .22, zs * 2 - .3), dach, xm, yO + .11, 0));
    zug.add(H.netz(new T.BoxGeometry(L * .3, .3, 1.3), dach, xm - L * .2, yO + .35, 0));
    zug.add(vrkKisten(H, fenster.map(x => [1.5, .95, .04, x, 1.85, zs + .01]), glas, false));
    zug.add(vrkKisten(H, fenster.map(x => [1.6, .12, .05, x, 2.38, zs + .015]), dunkel, false));
    tuerX.forEach(x => { zug.add(H.netz(new T.PlaneGeometry(1.32, 2.15), innen, x, 1.07, zs + .012, false));
      zug.add(H.netz(new T.BoxGeometry(1.5, .1, .06), dunkel, x, 2.2, zs + .02, false));
      const blatt = s => { const b = new T.Group(); b.add(H.netz(new T.BoxGeometry(.66, 2.12, .05), gelb, 0, 1.07, 0, false)); b.add(H.netz(new T.BoxGeometry(.42, .85, .02), scheibe, 0, 1.55, .03, false));
        b.add(H.netz(new T.BoxGeometry(.04, .3, .03), dunkel, s * -.26, 1.0, .04, false)); b.position.set(x + s * .33, 0, zs + .04); zug.add(b); return b; };
      tueren.push({ x, l: blatt(-1), r: blatt(1) }); }); };
  wagen(-16, 0, [-4.6, -6.4, -8.2, -13.3, -15.0], [-2.6, -11]);
  wagen(-32.4, -16.4, [-17.4, -21.6, -23.4, -25.2, -27.0, -30.6], [-19.5, -28.5]);
  zug.add(H.netz(new T.BoxGeometry(.5, 3.0, 2.5), dunkel, -16.2, 1.5, 0));
  const nase = (x, r) => { const n = H.netz(new T.SphereGeometry(1, 28, 18, 0, Math.PI), weiss, x, ym, 0); n.rotation.y = r * Math.PI / 2; n.scale.set(zs, hoch / 2, 1.7); zug.add(n);
    const sch = H.netz(new T.SphereGeometry(1.01, 28, 10, 0, Math.PI, .32, .56), scheibe, x, ym, 0); sch.rotation.y = r * Math.PI / 2; sch.scale.set(zs, hoch / 2, 1.7); zug.add(sch);
    const rb = H.netz(new T.SphereGeometry(1.012, 28, 8, 0, Math.PI, 2.22, Math.PI - 2.22), rot, x, ym, 0); rb.rotation.y = r * Math.PI / 2; rb.scale.set(zs, hoch / 2, 1.7); zug.add(rb);
    [-.8, .8].forEach(q => zug.add(H.netz(new T.SphereGeometry(.12, 12, 8), H.leuchtend(r > 0 ? '#fff6d0' : '#ff5a4a'), x + r * 1.02, ym - 1.05, q, false))); };
  nase(0, 1); nase(-32.4, -1);
  /* Stromabnehmer auf dem Dach */
  const sa = H.farbe('#5a6068', .4, { metalness: .5 }), px = -8.5;
  zug.add(H.netz(new T.BoxGeometry(.9, .12, .9), sa, px, yO + .28, 0));
  const a1 = H.netz(new T.BoxGeometry(.05, .85, .05), sa, px - .18, yO + .66, 0); a1.rotation.z = .55; zug.add(a1);
  const a2 = H.netz(new T.BoxGeometry(.05, .8, .05), sa, px - .16, yO + 1.24, 0); a2.rotation.z = -.55; zug.add(a2);
  zug.add(H.netz(new T.BoxGeometry(.08, .05, 1.5), sa, px, yO + 1.43, 0));
  const oeffnen = k => tueren.forEach(t => { t.l.position.x = t.x - .33 - .64 * k; t.r.position.x = t.x + .33 + .64 * k; t.l.position.z = t.r.position.z = zs + .04 + .06 * Math.min(1, k * 4); });
  return { g: zug, oeffnen }; }

/* ---------- Bahnhofsgebäude: Vorderseite zeigt nach +z, Ursprung Mitte der Vorderkante ---------- */
function vrkGebaeude(H, j, licht){ const T = H.T, g = new T.Group(), wand = H.farbe('#ecc896', .85), sockel = H.farbe('#a8826a', .85), band = H.farbe('#c8643a', .8), dach = H.farbe(j.schnee ? '#f2f6fa' : '#a8432e', .8);
  const glas = H.farbe('#8ab4d0', .2, { emissive: new T.Color('#ffc26a'), emissiveIntensity: licht }); glas.name = 'fenster';
  const rahmen = H.farbe('#f8f2e4', .6);
  g.add(H.netz(new T.BoxGeometry(22, 7, 8), wand, 0, 3.5, -4));
  g.add(H.netz(new T.BoxGeometry(22.2, .8, 8.2), sockel, 0, .4, -4));
  g.add(H.netz(new T.BoxGeometry(22.4, .3, 8.4), band, 0, 7, -4));
  [-1, 1].forEach(s => { const d = H.netz(new T.BoxGeometry(22.6, .3, 4.9), dach, 0, 8.25, -4 + s * 2.05); d.rotation.x = s * .62; g.add(d); });
  g.add(H.netz(new T.BoxGeometry(7, 2.6, 8.6), wand, 0, 8.4, -4));
  g.add(H.netz(new T.BoxGeometry(7.2, .3, 8.8), band, 0, 9.7, -4));
  const giebel = new T.Shape(); giebel.moveTo(-3.8, 0); giebel.lineTo(3.8, 0); giebel.lineTo(0, 2.3); giebel.lineTo(-3.8, 0);
  const gm = H.netz(new T.ExtrudeGeometry(giebel, { depth: 8.8, bevelEnabled: false }), dach, 0, 9.85, -8.4); g.add(gm);
  const uhr = vrkUhr(H, .85, false); uhr.position.set(0, 8.5, .36); g.add(uhr);
  const bogen = new T.CircleGeometry(1, 16, 0, Math.PI);
  const fenster = (x, y, b, h) => { g.add(H.netz(new T.BoxGeometry(b, h, .06), glas, x, y + h / 2, .02, false)); const a = H.netz(bogen, glas, x, y + h, .052, false); a.scale.setScalar(b / 2); g.add(a);
    g.add(H.netz(new T.BoxGeometry(b + .3, .12, .2), rahmen, x, y - .06, .08, false)); g.add(H.netz(new T.BoxGeometry(.06, h, .04), rahmen, x, y + h / 2, .07, false)); };
  [-9.2, -7, -4.8, 4.8, 7, 9.2].forEach(x => { fenster(x, 1.3, 1.3, 2.0); fenster(x, 4.6, 1.0, 1.2); });
  fenster(0, 3.4, 2.6, 2.0);
  g.add(H.netz(new T.BoxGeometry(2.2, 2.6, .08), H.farbe('#6a3a22', .7), 0, 1.3, .04, false));
  g.add(H.netz(new T.BoxGeometry(.04, 2.5, .1), H.farbe('#e0b060', .4), 0, 1.3, .1, false));
  const vd = H.netz(new T.BoxGeometry(3.6, .14, 1.6), H.farbe('#2f6aa8', .5), 0, 2.95, .8); vd.rotation.x = .12; g.add(vd);
  return g; }
function vrkHaus(H, b, h, wandF, dachF, licht){ const T = H.T, g = new T.Group();
  g.add(H.netz(new T.BoxGeometry(b, h, 6), H.farbe(wandF, .85), 0, h / 2, 0));
  const d = H.netz(new T.CylinderGeometry(.01, b * .78, 2.2, 4, 1), H.farbe(dachF, .8), 0, h + 1.1, 0); d.rotation.y = Math.PI / 4; d.scale.set(1, 1, 6 / b); g.add(d);
  const glas = H.farbe('#8ab4d0', .2, { emissive: new T.Color('#ffc26a'), emissiveIntensity: licht }); glas.name = 'fenster';
  const f = []; for(let y = 1.4; y < h - .6; y += 2.4) for(let x = -b / 2 + 1.1; x < b / 2 - .6; x += 1.8) f.push([.9, 1.1, .05, x, y, 3.01]);
  g.add(vrkKisten(H, f, glas, false)); return g; }

BUEHNEN.bahnhof = {
  titel: 'Bahnhof mit Bahnsteig, Gleis, Regionalzug, Bahnhofsuhr und Fahrkartenautomat',
  plaetze: { 1: 'an der Bahnsteigkante (hinter der gelben Linie)', 2: 'an der Zugtür', 3: 'am Fahrkartenautomaten', 4: 'neben der Bank', 5: 'unter der Bahnhofsuhr', 6: 'mitten auf dem Bahnsteig', 7: 'an der Säule beim Mülleimer', 8: 'vorn links', 9: 'vorn rechts', 10: 'Mitte vorn' },
  aktion: 'Der Zug fährt ein und öffnet die Türen (ohne diese Lasche steht der Zug schon da)',
  bauen(o){ const { H, T, z } = neueBuehne('bahnhof', o, { pos: [0, 1.75, 10.8], ziel: [0, 1.1, -2] }); const s = z.szene, j = jz(o), zeit = o.zeit || 'tag';
    const licht = zeit === 'nacht' ? 1.5 : zeit === 'abend' ? .8 : 0, { ohne } = tierHilfen(H);
    z.hoehe = () => 0;
    /* Boden: hinten Wiese (Winter: Schnee), vorn der Bahnsteig, dazwischen das Gleisbett */
    s.add(bodenFeld(H, 120, 60, (x, zz) => (zz > -8 && zz < 16) ? -1.4 : 0, () => H.zufall() < .5 ? j.gras : j.gras2));
    const pfl = vrkPflaster(H); pfl.wrapS = pfl.wrapT = T.RepeatWrapping; pfl.repeat.set(60, 9);
    const bodenM = H.farbe(zeit === 'nacht' ? '#7c8094' : zeit === 'abend' ? '#f2dcc8' : '#ffffff', .9, { map: pfl }); bodenM.userData.bildBehalten = true;
    const steig = H.netz(new T.PlaneGeometry(120, 19), bodenM, 0, 0, 6.5, false); steig.rotation.x = -Math.PI / 2; s.add(steig);
    const beton = H.farbe('#a8a49c', .9);
    s.add(H.netz(new T.BoxGeometry(120, 1.0, .3), beton, 0, -.505, -2.85, false));
    s.add(H.netz(new T.BoxGeometry(120, .03, .3), H.farbe('#efeee8', .6), 0, .005, -2.85, false));
    s.add(H.netz(new T.BoxGeometry(120, .025, .14), H.farbe('#f4cc1a', .5), 0, .008, -2.2, false));
    /* Gleis: Schotter, Schwellen, Schienen */
    const kies = DR.stoff('kies', [40, 1.2], { color: j.schnee ? '#f0f4f8' : '#b8b0a4' });
    const bett = H.netz(new T.PlaneGeometry(120, 3.6), kies, 0, -1.0, -4.7, false); bett.rotation.x = -Math.PI / 2; s.add(bett);
    const schw = []; for(let x = -58; x <= 58; x += .65) schw.push([.26, .12, 2.6, x, -.95, -4.8]);
    s.add(vrkKisten(H, schw, H.farbe(j.schnee ? '#d8dce2' : '#8a8680', .9), false));
    const schiene = H.farbe('#9aa0a8', .3, { metalness: .6 });
    [-4.08, -5.52].forEach(zz => { s.add(H.netz(new T.BoxGeometry(120, .15, .08), schiene, 0, -.83, zz, false)); s.add(H.netz(new T.BoxGeometry(120, .03, .18), schiene, 0, -.89, zz, false)); });
    /* Stützmauer hinter dem Gleis mit Geländer */
    s.add(H.netz(new T.BoxGeometry(120, 1.0, 1.7), beton, 0, -.5, -7.35, false));
    const gel = H.farbe('#3a6a8a', .5, { metalness: .3 }), pf = [];
    for(let x = -40; x <= 40; x += 2) pf.push([.06, 1.0, .06, x, .5, -7.9]);
    pf.push([80, .06, .06, 0, 1.0, -7.9], [80, .05, .05, 0, .55, -7.9]); s.add(vrkKisten(H, pf, gel));
    /* Oberleitung mit Masten */
    const mastM = H.farbe('#7a8088', .5, { metalness: .4 }), draht = ohne(H.farbe('#2a2e34', .5));
    [-16, -5.5, 7.5, 19].forEach(x => { s.add(H.netz(new T.BoxGeometry(.22, 6.4, .22), mastM, x, 3.2, -7.6)); s.add(H.netz(new T.BoxGeometry(.08, .08, 3.1), mastM, x, 5.75, -6.1));
      s.add(H.netz(new T.CylinderGeometry(.01, .01, .75, 4), draht, x, 5.33, -4.8, false)); });
    [[4.95, .014], [5.7, .012]].forEach(([y, r]) => { const d = H.netz(new T.CylinderGeometry(r, r, 120, 4), draht, 0, y, -4.8, false); d.rotation.z = Math.PI / 2; s.add(d); });
    /* Signal am Ende des Bahnsteigs */
    const sig = new T.Group(); sig.position.set(6.8, 0, -6.35); s.add(sig);
    sig.add(H.netz(new T.CylinderGeometry(.06, .08, 3.2, 10), H.farbe('#e8e8e8', .5), 0, 1.6, 0));
    sig.add(H.netz(new T.BoxGeometry(.45, .9, .2), H.farbe('#1e2228', .5), 0, 3.3, 0));
    sig.add(H.netz(new T.SphereGeometry(.1, 12, 8), H.leuchtend('#3aff6a'), 0, 3.5, .11, false)); sig.add(H.netz(new T.SphereGeometry(.1, 12, 8), H.farbe('#5a1a1a', .4), 0, 3.15, .11, false));
    /* Bahnhofsgebäude, Häuser, Bäume, Hügel */
    const geb = vrkGebaeude(H, j, licht); geb.position.set(0, 0, -12.5); s.add(geb);
    const vor = H.netz(new T.PlaneGeometry(40, 4.4), bodenM, 0, .02, -10.3, false); vor.rotation.x = -Math.PI / 2; s.add(vor);
    [[-24, -26, 9, 10, '#e8d8b8', '#8a3a2a'], [-14, -30, 7, 13, '#c8dce8', '#5a4a6a'], [15, -29, 8, 11, '#f0c8a0', '#a8432e'], [26, -25, 8, 8, '#d8e8c0', '#7a4a3a'], [-33, -22, 6, 7, '#f4e4c8', '#a8432e']].forEach(([x, zz, b, h, w, d]) => {
      const ha = vrkHaus(H, b, h, w, j.schnee ? '#f2f6fa' : d, licht); ha.position.set(x, 0, zz); s.add(ha); });
    const rinde = DR.stoff('rinde', [1, 3]), bm = baumStoffeJZ(H, o);
    [[-14.5, -12], [-18.5, -15.5], [14.5, -12.5], [18.5, -16], [-23, -11], [23.5, -11.5], [-9, -24], [8, -23]].forEach(([x, zz], i) => s.add(i % 3 === 2 ? bTanne(H, x, zz, 0, 7 + H.zufall() * 2, rinde, bm) : bBaum(H, x, zz, 0, 5.5 + H.zufall() * 2.5, rinde, bm)));
    [[-40, -55, 26], [6, -62, 30], [42, -52, 24]].forEach(([x, zz, r]) => { const h = H.netz(new T.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe(j.schnee ? '#e4ecf4' : '#6d9a52', 1), x, -2, zz, false); h.scale.y = .35; s.add(h); });
    if(!j.schnee) [[-6.5, -10.2], [6.8, -10.4], [-11.5, -10.6]].forEach(([x, zz], i) => s.add(H.kopie('shrub_04', 1.6, x, 0, zz, i)));
    const lampeM = H.farbe('#fff6d8', .4, { emissive: new T.Color('#ffd890'), emissiveIntensity: Math.max(.25, licht) }); lampeM.name = 'fenster';
    [-9.5, 9.5].forEach(x => { s.add(H.netz(new T.CylinderGeometry(.06, .09, 4, 10), gel, x, 2, -9.2)); s.add(H.netz(new T.SphereGeometry(.22, 14, 10), lampeM, x, 4.15, -9.2, false)); });
    /* Bahnsteigdach auf Säulen mit Leuchtbändern */
    const dachUnten = H.farbe(zeit === 'nacht' ? '#6a6878' : '#ece6d8', .8), blau = H.farbe('#2f6aa8', .5);
    s.add(H.netz(new T.BoxGeometry(70, .2, 7.6), dachUnten, 0, 3.7, .8, false));
    s.add(H.netz(new T.BoxGeometry(70, .45, .12), blau, 0, 3.6, -3.0, false)); s.add(H.netz(new T.BoxGeometry(70, .45, .12), blau, 0, 3.6, 4.6, false));
    if(j.schnee) s.add(H.netz(new T.BoxGeometry(70, .12, 7.7), H.farbe('#f7fafd', .9), 0, 3.86, .8, false));
    [-21, -12, -2.9, 2.9, 12, 21].forEach(x => { s.add(H.netz(new T.CylinderGeometry(.11, .13, 3.6, 14), blau, x, 1.8, 2.0));
      [-1, 1].forEach(q => { const st = H.netz(new T.BoxGeometry(.08, .08, 1.9), blau, x, 3.25, 2.0 + q * .8); st.rotation.x = q * .5; s.add(st); }); });
    [-.6, 2.6].forEach(zz => s.add(H.netz(new T.BoxGeometry(60, .06, .2), lampeM, 0, 3.58, zz, false)));
    if(zeit !== 'tag'){ const pl = new T.PointLight('#ffd890', zeit === 'nacht' ? .7 : .4, 12); pl.position.set(0, 3.1, 1.2); s.add(pl); }
    if(zeit === 'nacht') z.belichtung *= .85;
    /* Bahnhofsuhr und Anzeigetafel hängen am Dach */
    const stange = H.farbe('#3a4a5a', .4, { metalness: .4 });
    const uhr = vrkUhr(H, .42, true); uhr.position.set(-.9, 2.95, -1.0); s.add(uhr); s.add(H.netz(new T.CylinderGeometry(.03, .03, .35, 8), stange, -.9, 3.45, -1.0));
    const tafel = vrkTafel(H); tafel.position.set(1.9, 2.8, -.3); s.add(tafel); [-.8, .8].forEach(dx => s.add(H.netz(new T.CylinderGeometry(.02, .02, .5, 6), stange, 1.9 + dx, 3.35, -.3)));
    /* Fahrkartenautomat, Bank, Mülleimer, Lautsprecher, Wegweiser */
    const aut = vrkAutomat(H); aut.position.set(2.75, 0, .2); aut.rotation.y = -.35; s.add(aut);
    const bank = vrkBank(H, '#2f6aa8', '#c8843a'); bank.position.set(-2.75, 0, .3); bank.rotation.y = .12; s.add(bank);
    const mu = vrkMuell(H); mu.position.set(-2.9, 0, 2.45); s.add(mu);
    const ls = vrkLautsprecher(H); ls.position.set(2.9, 2.85, 2.0); s.add(ls);
    const weg = vrkBildMat(H, 128, 128, (c, b, h) => { c.fillStyle = '#2a5aa8'; c.fillRect(0, 0, b, h); c.fillStyle = '#ffffff';
      for(let i = 0; i < 4; i++) c.fillRect(20 + i * 14, 92 - i * 14, 16, 14 + i * 14); c.beginPath(); c.moveTo(84, 30); c.lineTo(112, 50); c.lineTo(84, 70); c.fill(); c.fillRect(70, 44, 16, 12); });
    s.add(H.netz(new T.BoxGeometry(.5, .5, .04), blau, 2.9, 2.2, 2.13, false)); s.add(H.netz(new T.PlaneGeometry(.46, .46), weg, 2.9, 2.2, 2.152, false));
    /* Der Zug */
    const zug = vrkZug(H, licht); zug.g.position.set(3.4, 0, -4.8); s.add(zug.g);
    z.aktion = v => { const e = 1 - Math.pow(1 - Math.min(1, v / .85), 2); zug.g.position.x = -20 + 23.4 * e; zug.g.visible = v > .003; zug.oeffnen(Math.max(0, Math.min(1, (v - .85) / .15))); };
    z.aktion(o.lasche === 'ort' ? 0 : 1);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.6, -1.7, .2); P(2, .8, -1.75, -.1); P(3, 1.9, .95, -.45); P(4, -1.2, .9, .2); P(5, -.9, -.5, .1);
    P(6, .4, 1.4, 0); P(7, -2.15, 2.85, .35); P(8, -1.3, 4.6, .3); P(9, 1.3, 4.6, -.3); P(10, 0, 3.4, 0);
    return z; }
};

/* ===================== BUS VON INNEN ===================== */
function vrkHimmel(g, b, h, zeit){ const v = g.createLinearGradient(0, 0, 0, h);
  if(zeit === 'nacht'){ v.addColorStop(0, '#0b1230'); v.addColorStop(1, '#2a3462'); } else if(zeit === 'abend'){ v.addColorStop(0, '#5a64a8'); v.addColorStop(1, '#f4a878'); } else { v.addColorStop(0, '#5f9ae0'); v.addColorStop(1, '#d4ecfa'); }
  g.fillStyle = v; g.fillRect(0, 0, b, h); }
/* Gemalte Landschaft für die Seitenfenster: Häuser, Bäume, Gehweg, Straße (Kachel, wiederholbar) */
function vrkLandschaft(H, o){ const zeit = o.zeit || 'tag', j = jz(o), nacht = zeit === 'nacht', H2 = H;
  return H.leinwand(1024, 512, (g, b, h) => { vrkHimmel(g, b, 300, zeit); g.fillStyle = vrkHimmelUnten(zeit); g.fillRect(0, 290, b, 50);
    if(!nacht){ g.fillStyle = 'rgba(255,255,255,.85)'; [[160, 70], [560, 50], [860, 95]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 26, 0, 7); g.arc(x + 30, y - 12, 32, 0, 7); g.arc(x + 64, y, 24, 0, 7); g.fill(); }); }
    g.fillStyle = j.schnee ? '#e6eef6' : (o.jahreszeit === 'herbst' ? '#a8a058' : '#7aa850');
    g.beginPath(); g.moveTo(0, 300); for(let x = 0; x <= b; x += 32) g.lineTo(x, 262 + Math.sin(x / b * Math.PI * 4) * 22 + Math.sin(x / b * Math.PI * 10) * 8); g.lineTo(b, 340); g.lineTo(0, 340); g.fill();
    const fensterF = nacht ? '#ffd86a' : (zeit === 'abend' ? '#f8d090' : '#bfe0f4');
    [[40, 150, 170, '#f0c8a0', '#c8543a'], [300, 130, 140, '#c8dce8', '#5a6aa8'], [520, 170, 190, '#f4e4a8', '#a8432e'], [790, 140, 150, '#d8e8c0', '#8a4a3a']].forEach(([x, w, hh, wf, df]) => {
      const y0 = 340 - hh; g.fillStyle = wf; g.fillRect(x, y0, w, hh); g.fillStyle = j.schnee ? '#f6f8fb' : df; g.beginPath(); g.moveTo(x - 12, y0); g.lineTo(x + w / 2, y0 - 56); g.lineTo(x + w + 12, y0); g.fill();
      g.fillStyle = '#7a4a2a'; g.fillRect(x + w / 2 - 14, 296, 28, 44); });
    const baum = (x, s) => { g.fillStyle = '#7a5232'; g.fillRect(x - 5 * s, 340 - 70 * s, 10 * s, 70 * s);
      if(j.laub){ g.fillStyle = j.laub[1]; g.beginPath(); g.arc(x, 340 - 92 * s, 40 * s, 0, 7); g.arc(x - 26 * s, 340 - 70 * s, 28 * s, 0, 7); g.arc(x + 26 * s, 340 - 70 * s, 28 * s, 0, 7); g.fill();
        g.fillStyle = j.laub[3]; g.beginPath(); g.arc(x + 10 * s, 340 - 80 * s, 18 * s, 0, 7); g.fill(); if(j.bluete){ g.fillStyle = '#ffd0e0'; for(let i = 0; i < 8; i++){ g.beginPath(); g.arc(x - 30 * s + H2.zufall() * 60 * s, 340 - 110 * s + H2.zufall() * 50 * s, 4, 0, 7); g.fill(); } } }
      else { g.strokeStyle = '#7a5232'; g.lineWidth = 4 * s; [-1, 1].forEach(q => { g.beginPath(); g.moveTo(x, 340 - 60 * s); g.lineTo(x + q * 30 * s, 340 - 120 * s); g.stroke(); }); } };
    [240, 470, 735, 985].forEach((x, i) => baum(x, 1 + (i % 2) * .25));
    g.fillStyle = j.schnee ? '#f2f6fa' : '#6a9a40'; g.fillRect(0, 340, b, 18);
    g.fillStyle = '#b8b4ac'; g.fillRect(0, 358, b, 40); g.fillStyle = '#9a968e'; for(let x = 0; x < b; x += 48) g.fillRect(x, 358, 3, 40);
    g.fillStyle = '#5a5e66'; g.fillRect(0, 398, b, 114); g.fillStyle = '#f4f4ee'; for(let x = 20; x < b; x += 128) g.fillRect(x, 452, 64, 8);
    [120, 640].forEach(x => { g.fillStyle = '#4a5260'; g.fillRect(x, 230, 6, 130); g.fillRect(x, 230, 26, 6); });
    if(nacht){ g.fillStyle = 'rgba(8,14,52,.55)'; g.fillRect(0, 0, b, h); g.fillStyle = '#ffffff'; for(let i = 0; i < 50; i++) g.fillRect(H2.zufall() * b, H2.zufall() * 170, 2, 2); }
    g.fillStyle = fensterF; [[40, 150, 170], [300, 130, 140], [520, 170, 190], [790, 140, 150]].forEach(([x, w, hh]) => { for(let yy = 340 - hh + 18; yy < 300; yy += 46) for(let xx = x + 16; xx < x + w - 30; xx += 42) g.fillRect(xx, yy, 24, 28); });
    [120, 640].forEach(x => { g.fillStyle = nacht || zeit === 'abend' ? '#fff0a8' : '#e8e8e0'; g.beginPath(); g.arc(x + 26, 240, 9, 0, 7); g.fill(); }); }); }
function vrkHimmelUnten(zeit){ return zeit === 'nacht' ? '#2a3462' : zeit === 'abend' ? '#f4a878' : '#d4ecfa'; }
/* Blick durch die Frontscheibe: Straße läuft in die Ferne */
function vrkStrasse(H, o){ const zeit = o.zeit || 'tag', j = jz(o), nacht = zeit === 'nacht';
  return H.leinwand(512, 512, (g, b, h) => { vrkHimmel(g, b, 260, zeit); g.fillStyle = j.schnee ? '#e8eff6' : '#7aa850'; g.fillRect(0, 250, b, h - 250);
    g.fillStyle = '#b8b4ac'; g.beginPath(); g.moveTo(236, 250); g.lineTo(276, 250); g.lineTo(512, 512); g.lineTo(0, 512); g.fill();
    g.fillStyle = '#5a5e66'; g.beginPath(); g.moveTo(244, 250); g.lineTo(268, 250); g.lineTo(450, 512); g.lineTo(62, 512); g.fill();
    g.fillStyle = '#f4f4ee'; [[262, 6], [300, 10], [360, 16], [450, 24]].forEach(([y, w]) => { g.beginPath(); g.moveTo(256 - w * .12, y); g.lineTo(256 + w * .12, y); g.lineTo(256 + w * .2, y + w * 2); g.lineTo(256 - w * .2, y + w * 2); g.fill(); });
    const fensterF = nacht ? '#ffd86a' : '#bfe0f4', haeuser = [[20, 120, 150, '#f0c8a0'], [150, 70, 210, '#c8dce8'], [330, 60, 200, '#f4e4a8'], [400, 110, 140, '#d8e8c0']];
    haeuser.forEach(([x, w, y0, f]) => { g.fillStyle = f; g.fillRect(x, y0, w, 252 - y0); });
    if(nacht){ g.fillStyle = 'rgba(8,14,52,.55)'; g.fillRect(0, 0, b, h); }
    haeuser.forEach(([x, w, y0]) => { g.fillStyle = fensterF; for(let yy = y0 + 10; yy < 240; yy += 26) for(let xx = x + 8; xx < x + w - 14; xx += 22) g.fillRect(xx, yy, 12, 14); });
    g.fillStyle = '#3a3e46'; g.fillRect(300, 170, 5, 82); vrkRR(g, 292, 140, 22, 46, 6); g.fill();
    [['#d8302a', 150], ['#f2c230', 163], ['#3ac85a', 176]].forEach(([f, y], i) => { g.fillStyle = i === 2 ? f : 'rgba(80,80,80,1)'; g.beginPath(); g.arc(303, y, 5, 0, 7); g.fill(); }); }); }
function vrkStoffTex(H){ return H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#25356e'; g.fillRect(0, 0, b, h); const f = ['#f2c230', '#3ab0c8', '#e0505a', '#7ac850', '#ffffff'];
  for(let i = 0; i < 70; i++){ const x = H.zufall() * b, y = H.zufall() * h, s = 5 + H.zufall() * 9; g.fillStyle = f[i % f.length];
    if(i % 3 === 0){ g.beginPath(); g.arc(x, y, s * .6, 0, 7); g.fill(); } else if(i % 3 === 1){ g.save(); g.translate(x, y); g.rotate(H.zufall() * 3); g.fillRect(-s / 2, -s / 5, s, s / 2.5); g.restore(); }
    else { g.beginPath(); g.moveTo(x, y - s * .6); g.lineTo(x + s * .55, y + s * .4); g.lineTo(x - s * .55, y + s * .4); g.fill(); } } }); }
/* Doppelsitz, schaut nach -z (Lehne bei +z); M = gemeinsame Stoffe */
function vrkSitzpaar(H, M){ const T = H.T, g = new T.Group();
  g.add(H.netz(M.geo.fuss, M.schale, 0, .2, .02));
  g.add(H.netz(M.geo.sitz, M.stoff, 0, .45, 0));
  const l = H.netz(M.geo.lehne, M.stoff, 0, .8, .22); l.rotation.x = -.12; g.add(l);
  const sc = H.netz(M.geo.schale, M.schale, 0, .78, .27); sc.rotation.x = -.12; g.add(sc);
  const gr = H.netz(M.geo.griff, M.stange, 0, 1.12, .3); gr.rotation.z = Math.PI / 2; g.add(gr);
  return g; }

BUEHNEN.bus = {
  titel: 'Linienbus von innen: Mittelgang, Sitze, Haltestangen, Kinderwagenplatz und Fahrer vorn',
  plaetze: { 1: 'vorn beim Fahrer', 2: 'im Gang vorn', 3: 'im Gang in der Mitte', 4: 'auf dem Sitz rechts (Figuren sitzen)', 5: 'an der Tür', 6: 'am Kinderwagenplatz', 7: 'an der Haltestange', 8: 'vorn links', 9: 'vorn rechts', 10: 'Mitte vorn' },
  tuer: 'Die Mitteltür geht auf', aktion: 'Die Landschaft zieht an den Fenstern vorbei (der Bus fährt)',
  bauen(o){ const { H, T, z } = neueBuehne('bus', o, { pos: [0, 1.62, 7.6], ziel: [0, 1.1, -4] }); const s = z.szene, zeit = o.zeit || 'tag', { ohne } = tierHilfen(H);
    const B = 1.25, D = 2.35, zV = -6.3, zH = 10.5, L = zH - zV, zM = (zH + zV) / 2, licht = zeit === 'nacht' ? 1.4 : zeit === 'abend' ? .9 : .3;
    /* Licht wie in innenRaum(): Wände und Decke werfen keinen Schatten */
    z.sonne.position.set(4, 9, 10); z.sonne.intensity = zeit === 'nacht' ? .3 : zeit === 'abend' ? .8 : 1.1; Object.assign(z.sonne.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
    z.hemi.color.set('#fff4e4'); z.hemi.groundColor.set('#8a7a6a'); z.hemi.intensity = .45; s.environment = null;
    if(zeit !== 'tag'){ const pl = new T.PointLight('#ffe8c0', zeit === 'nacht' ? 1.3 : .7, 14); pl.position.set(0, 2.1, 0); s.add(pl); }
    s.background = new T.Color(vrkHimmelUnten(zeit)); s.fog = new T.Fog('#e8ecef', 40, 140); if(zeit === 'nacht') z.belichtung = (TRICK ? 1 : .82) * .8;
    z.hoehe = () => 0;
    const flaeche = (geo, mat, x, y, zz, rx, ry) => { const m = H.netz(geo, mat, x, y, zz, false); m.rotation.set(rx || 0, ry || 0, 0); s.add(m); return m; };
    /* Draußen: gemalte Landschaft links und rechts, Straße vorn */
    const tex = vrkLandschaft(H, o); tex.wrapS = T.RepeatWrapping; tex.repeat.set(3, 1); const tex2 = tex.clone(); tex2.needsUpdate = true; tex2.wrapS = T.RepeatWrapping; tex2.repeat.set(3, 1);
    const aussenL = new T.MeshBasicMaterial({ map: tex, toneMapped: false }), aussenR = new T.MeshBasicMaterial({ map: tex2, toneMapped: false }); aussenL.name = aussenR.name = 'himmel';
    flaeche(new T.PlaneGeometry(34, 7), aussenL, -3.4, 1.0, -2, 0, Math.PI / 2); flaeche(new T.PlaneGeometry(34, 7), aussenR, 3.4, 1.0, -2, 0, -Math.PI / 2);
    const vornM = new T.MeshBasicMaterial({ map: vrkStrasse(H, o), toneMapped: false }); vornM.name = 'himmel'; flaeche(new T.PlaneGeometry(9, 9), vornM, 0, .9, -10.5);
    flaeche(new T.PlaneGeometry(2.2, 34), H.farbe('#b8b4ac', .9), 2.4, -.35, -2, -Math.PI / 2);
    /* Boden, Decke, Wände */
    const bodenT = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#7a8694'; g.fillRect(0, 0, b, h); for(let i = 0; i < 900; i++){ g.fillStyle = H.zufall() < .5 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.12)'; g.fillRect(H.zufall() * b, H.zufall() * h, 3, 3); } });
    bodenT.wrapS = bodenT.wrapT = T.RepeatWrapping; bodenT.repeat.set(2, 10); const bodenM = H.farbe('#ffffff', .9, { map: bodenT }); bodenM.userData.bildBehalten = true;
    flaeche(new T.PlaneGeometry(B * 2, L), bodenM, 0, 0, zM, -Math.PI / 2);
    flaeche(new T.PlaneGeometry(B * 2, L), H.farbe('#dde3ea', 1), 0, D, zM, Math.PI / 2);
    const wandM = H.farbe('#e4e8ec', .8), wandD = H.farbe('#c8ced6', .8), sims = H.farbe('#9aa4b0', .6);
    const w = []; w.push([.06, .95, L, -B, .475, zM]); w.push([.06, .35, L, -B, 2.175, zM], [.06, .35, L, B, 2.175, zM]);
    [[zH, 2.55], [1.2, -4.6], [-5.75, zV]].forEach(([a, e]) => w.push([.06, .95, a - e, B, .475, (a + e) / 2]));
    s.add(vrkKisten(H, w, wandM, false));
    const pf = []; for(let zz = -4.6; zz <= 10; zz += 1.4){ pf.push([.1, 1.05, .1, -B + .02, 1.475, zz]); if(zz < -4.3 || zz > 2.6 || (zz > -4.4 && zz < 1.1)) pf.push([.1, 1.05, .1, B - .02, 1.475, zz]); }
    pf.push([.16, .05, L, -B + .06, .97, zM]); [[zH, 2.55], [1.2, -4.6]].forEach(([a, e]) => pf.push([.16, .05, a - e, B - .06, .97, (a + e) / 2]));
    pf.push([.1, 2.35, .1, B - .02, 1.175, 2.55], [.1, 2.35, .1, B - .02, 1.175, 1.15], [.1, 2.35, .1, B - .02, 1.175, -4.55], [.1, 2.35, .1, B - .02, 1.175, -5.8]);
    s.add(vrkKisten(H, pf, wandD, false));
    const glasM = new T.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .14, roughness: .1, side: T.DoubleSide }); glasM.userData.ohneUmriss = true;
    flaeche(new T.PlaneGeometry(L, 1.05), glasM, -B + .01, 1.475, zM, 0, Math.PI / 2);
    flaeche(new T.PlaneGeometry(B * 2, D), H.farbe('#e4e8ec', .8, { side: T.DoubleSide }), 0, D / 2, zH, 0, Math.PI);
    /* Leuchtbänder an der Decke, Werbestreifen mit Bildern */
    const lampM = H.farbe('#fff6e0', .4, { emissive: new T.Color('#ffe2a8'), emissiveIntensity: licht }); lampM.name = 'fenster';
    s.add(vrkKisten(H, [[.2, .04, L - 1.4, -.62, D - .03, zM + .3], [.2, .04, L - 1.4, .62, D - .03, zM + .3]], lampM, false));
    const werbung = [(g, b, h) => { g.fillStyle = '#fff3c8'; g.fillRect(0, 0, b, h); g.fillStyle = '#f2a020'; g.beginPath(); g.arc(60, 64, 40, 0, 7); g.fill(); g.fillStyle = '#3aa0d8'; g.fillRect(130, 80, 370, 48); g.fillStyle = '#ffffff'; for(let i = 0; i < 5; i++){ g.beginPath(); g.arc(170 + i * 70, 72, 18, Math.PI, 0); g.fill(); } },
      (g, b, h) => { g.fillStyle = '#e0f4e0'; g.fillRect(0, 0, b, h); g.fillStyle = '#3a9a4a'; for(let i = 0; i < 5; i++){ g.beginPath(); g.moveTo(40 + i * 100, 118); g.lineTo(80 + i * 100, 20); g.lineTo(120 + i * 100, 118); g.fill(); } },
      (g, b, h) => { g.fillStyle = '#fde4ee'; g.fillRect(0, 0, b, h); [['#e04a7a', 90], ['#f2c230', 250], ['#3a7ac8', 410]].forEach(([f, x]) => { g.fillStyle = f; g.beginPath(); g.arc(x, 60, 34, 0, 7); g.fill(); g.fillStyle = '#c8945a'; g.beginPath(); g.moveTo(x - 26, 80); g.lineTo(x + 26, 80); g.lineTo(x, 125); g.fill(); }); }].map(m => vrkBildMat(H, 512, 128, m));
    [[-1, -3.2, 0], [-1, -.4, 1], [-1, 3.6, 2], [1, -2.6, 2], [1, 4.2, 0]].forEach(([sg, zz, k]) => flaeche(new T.PlaneGeometry(1.2, .28), werbung[k], sg * (B - .035), 2.17, zz, 0, -sg * Math.PI / 2));
    /* Haltestangen (gelb) mit Stopp-Knöpfen, Deckenstangen mit Halteschlaufen */
    const gelb = H.farbe('#f2c230', .35), rotK = H.farbe('#e0302a', .35, { emissive: new T.Color('#ff3020'), emissiveIntensity: .25 }); rotK.name = 'fenster';
    const stangeG = new T.CylinderGeometry(.022, .022, D, 10), knopfG = new T.BoxGeometry(.09, .12, .09), punktG = new T.CylinderGeometry(.03, .03, .02, 12);
    [[-.38, -3.65], [.38, -3.65], [-.38, -2.05], [.38, -2.05], [-.38, -.55], [.38, -.55], [.95, 1.1], [.95, 2.65], [-1.0, 3.7], [1.0, 3.7], [-.78, .85], [.42, -4.5]].forEach(([x, zz], i) => {
      s.add(H.netz(stangeG, gelb, x, D / 2, zz)); if(i < 11){ s.add(H.netz(knopfG, gelb, x, 1.25, zz)); const k = H.netz(punktG, rotK, x, 1.25, zz + .05, false); k.rotation.x = Math.PI / 2; s.add(k); } });
    [-.4, .4].forEach(x => { const st = H.netz(new T.CylinderGeometry(.02, .02, L - 2.5, 8), gelb, x, 2.05, zM - .4, false); st.rotation.x = Math.PI / 2; s.add(st); });
    const schlaufeG = new T.TorusGeometry(.07, .014, 6, 16), riemenG = new T.BoxGeometry(.03, .16, .012), riemenM = H.farbe('#3a3e46', .6);
    for(let zz = -4.2; zz <= 5.2; zz += .62) [-.4, .4].forEach(x => { s.add(H.netz(riemenG, riemenM, x, 1.96, zz, false)); s.add(H.netz(schlaufeG, gelb, x, 1.81, zz, false)); });
    /* Sitze mit Stoffmuster */
    const stT = vrkStoffTex(H); stT.wrapS = stT.wrapT = T.RepeatWrapping; stT.repeat.set(2, 1);
    const M = { stoff: H.farbe('#ffffff', .85, { map: stT }), schale: H.farbe('#5a6470', .5), stange: H.farbe('#c8ccd2', .3, { metalness: .5 }),
      geo: { fuss: new T.BoxGeometry(.5, .4, .3), sitz: new T.BoxGeometry(.9, .12, .46), lehne: new T.BoxGeometry(.9, .58, .1), schale: new T.BoxGeometry(.92, .62, .04), griff: new T.CylinderGeometry(.02, .02, .8, 8) } };
    M.stoff.userData.bildBehalten = true;
    const sitz = (x, zz, dreh) => { const p = vrkSitzpaar(H, M); p.position.set(x, 0, zz); p.rotation.y = dreh || 0; s.add(p); return p; };
    [-4.05, -3.25, -2.45, -1.65, -.85].forEach(zz => { sitz(-.78, zz); sitz(.78, zz); });
    sitz(.78, .15, Math.PI);
    /* Kinderwagenplatz links: Anlehnpolster, Stange, Zeichen am Fenster und auf dem Boden */
    s.add(H.netz(new T.BoxGeometry(.1, .32, 1.5), H.farbe('#d8402a', .7), -B + .08, .82, 2.9));
    const qr = H.netz(new T.CylinderGeometry(.022, .022, 1.7, 8), gelb, -B + .14, 1.05, 2.9); qr.rotation.x = Math.PI / 2; s.add(qr);
    const kwSym = vrkBildMat(H, 128, 128, (c, b, h) => { c.fillStyle = '#2a5aa8'; vrkRR(c, 4, 4, 120, 120, 16); c.fill(); vrkWagenSymbol(c, 70, 60, 70, '#ffffff'); });
    flaeche(new T.PlaneGeometry(.42, .42), kwSym, -B + .015, 1.62, 2.7, 0, Math.PI / 2);
    const kwBoden = vrkBildMat(H, 256, 256, (c, b, h) => { c.fillStyle = '#3a6ac8'; c.fillRect(0, 0, b, h); c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.strokeRect(10, 10, b - 20, h - 20); vrkWagenSymbol(c, 136, 120, 140, '#ffffff'); });
    flaeche(new T.PlaneGeometry(.95, 1.2), kwBoden, -.72, .012, 2.9, -Math.PI / 2);
    /* Mitteltür rechts (geht nach außen auf), gelbe Kante am Boden, grüner Türknopf */
    s.add(H.netz(new T.BoxGeometry(.2, .015, 1.3), gelb, B - .12, .008, 1.85, false));
    s.add(H.netz(new T.BoxGeometry(.06, .22, 1.45), wandD, B - .02, D - .11, 1.85, false));
    const tuer = new T.Group(); tuer.position.set(B - .01, 0, 2.53); tuer.rotation.y = Math.PI / 2; s.add(tuer);
    const tr = H.farbe('#5a6470', .5);
    tuer.add(vrkKisten(H, [[1.28, .08, .06, .64, .06, 0], [1.28, .08, .06, .64, 2.0, 0], [.08, 2.0, .06, .04, 1.03, 0], [.08, 2.0, .06, 1.24, 1.03, 0], [1.28, .06, .06, .64, .95, 0]], tr));
    tuer.add(H.netz(new T.BoxGeometry(1.2, .86, .03), H.farbe('#3a6a9a', .6), .64, .52, 0, false)); tuer.add(H.netz(new T.PlaneGeometry(1.2, 1.04), glasM, .64, 1.48, 0, false));
    const tg = H.netz(new T.CylinderGeometry(.018, .018, .9, 8), gelb, .64, 1.0, -.08, false); tg.rotation.z = Math.PI / 2; tuer.add(tg);
    z.tueren = [{ o: tuer, auf: -1.45 }];
    const tk = H.netz(new T.CylinderGeometry(.04, .04, .03, 14), H.farbe('#3ac85a', .3, { emissive: new T.Color('#2ad84a'), emissiveIntensity: .3 }), .95, 1.25, 1.17, false); tk.rotation.x = Math.PI / 2; s.add(tk);
    /* Vorn: Armaturenbrett, Lenkrad, Fahrersitz, Trennscheibe, Vordertür, Anzeige über der Scheibe */
    const armM = H.farbe('#3a3e46', .6);
    s.add(H.netz(new T.BoxGeometry(B * 2, 1.0, .55), armM, 0, .5, zV + .27, false));
    s.add(H.netz(new T.BoxGeometry(B * 2, .3, .12), armM, 0, D - .15, zV + .06, false));
    [-1, 1].forEach(q => s.add(H.netz(new T.BoxGeometry(.12, 1.4, .12), armM, q * (B - .06), 1.65, zV + .06, false)));
    flaeche(new T.PlaneGeometry(B * 2, 1.4), glasM, 0, 1.65, zV + .02);
    const kn = []; ['#3ac85a', '#f2c230', '#e0302a', '#3ab0e8', '#ffffff'].forEach((f, i) => { const k = H.netz(new T.BoxGeometry(.06, .025, .05), H.farbe(f, .4, { emissive: new T.Color(f), emissiveIntensity: .3 }), -1.0 + i * .1, 1.015, zV + .38, false); kn.push(k); s.add(k); });
    const lenk = H.netz(new T.TorusGeometry(.24, .03, 8, 28), H.farbe('#1e2228', .5), -.68, 1.12, zV + .72); lenk.rotation.x = -1.15; s.add(lenk);
    const ls2 = H.netz(new T.CylinderGeometry(.04, .05, .5, 8), H.farbe('#1e2228', .5), -.68, .92, zV + .62); ls2.rotation.x = -.45; s.add(ls2);
    const fs = new T.Group(); fs.position.set(-.68, 0, zV + 1.35); s.add(fs); const fsM = H.farbe('#2a2e3a', .7);
    fs.add(H.netz(new T.CylinderGeometry(.1, .16, .4, 12), armM, 0, .2, 0)); fs.add(H.netz(new T.BoxGeometry(.52, .14, .5), fsM, 0, .48, 0)); fs.add(H.netz(new T.BoxGeometry(.52, .7, .12), fsM, 0, .9, .24)); fs.add(H.netz(new T.BoxGeometry(.3, .18, .1), fsM, 0, 1.36, .25));
    const tw = new T.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .3, roughness: .1, side: T.DoubleSide }); tw.userData.ohneUmriss = true;
    s.add(H.netz(new T.BoxGeometry(.9, .9, .03), tw, -.8, 1.45, zV + 1.6, false)); s.add(H.netz(new T.BoxGeometry(.9, .06, .2), wandD, -.8, 1.0, zV + 1.62, false));
    s.add(H.netz(new T.BoxGeometry(.04, 1.0, .04), wandD, -.35, 1.45, zV + 1.6, false));
    const kasse = H.netz(new T.BoxGeometry(.26, .22, .24), H.farbe('#8a929c', .5), -.48, 1.14, zV + 1.45); s.add(kasse);
    const anz = vrkBildMat(H, 512, 96, (c, b, h) => { c.fillStyle = '#10182e'; c.fillRect(0, 0, b, h); c.strokeStyle = '#f2a020'; c.lineWidth = 8; c.beginPath(); c.moveTo(30, 48); c.lineTo(480, 48); c.stroke();
      for(let i = 0; i < 6; i++){ c.fillStyle = i === 2 ? '#7ee07a' : '#f2a020'; c.beginPath(); c.arc(40 + i * 86, 48, i === 2 ? 17 : 12, 0, 7); c.fill(); } c.fillStyle = '#ffffff'; vrkBusSymbol(c, 212, 48, 26, '#10182e', '#ffffff'); }, true);
    anz.name = 'fenster'; s.add(H.netz(new T.BoxGeometry(1.5, .32, .1), armM, 0, D - .32, zV + .3, false)); flaeche(new T.PlaneGeometry(1.44, .27), anz, 0, D - .32, zV + .356);
    const vt = []; [-5.48, -4.9].forEach(zz => vt.push([.05, 2.05, .56, B - .01, 1.08, zz])); s.add(vrkKisten(H, vt, tw, false));
    s.add(vrkKisten(H, [[.07, 2.1, .06, B - .03, 1.08, -5.19], [.07, .06, 1.15, B - .03, 2.12, -5.19], [.07, .06, 1.15, B - .03, .05, -5.19]], tr, false));
    const entw = new T.Group(); entw.position.set(.42, 1.12, -4.45); s.add(entw); entw.add(H.netz(new T.BoxGeometry(.18, .24, .14), H.farbe('#e8862a', .45), 0, 0, 0)); entw.add(H.netz(new T.BoxGeometry(.1, .015, .02), H.farbe('#1e2228', .5), 0, .05, .075, false));
    /* Lasche: die Landschaft zieht vorbei */
    z.aktion = v => { tex.offset.x = v * 2.2; tex2.offset.x = -v * 2.2; };
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -.05, -4.8, .2); P(2, .25, -3.1, -.1); P(3, -.25, -1.35, .1); P(4, .75, .3, 0, .46); P(5, .92, 1.9, -.6);
    P(6, -.85, 2.75, .35); P(7, -.42, .6, .15); P(8, -.5, 4.5, .2); P(9, .5, 4.5, -.2); P(10, 0, 3.5, 0);
    return z; }
};

/* ===================== TEILE ===================== */
function vrkBusAussen(H, L, hoch, farbe, tuerX){ const T = H.T, g = new T.Group(), m = H.farbe(farbe, .45), dunkel = H.farbe('#2a2e34', .6), w2 = 1.25, tueren = [];
  const glas = H.farbe('#22384c', .15, { emissive: new T.Color('#ffe2a0'), emissiveIntensity: 0 }); glas.name = 'fenster';
  g.add(H.netz(new T.BoxGeometry(L, hoch - .35, w2 * 2), m, 0, .35 + (hoch - .35) / 2, 0));
  g.add(H.netz(new T.BoxGeometry(L + .04, .32, w2 * 2 + .04), dunkel, 0, .5, 0));
  g.add(H.netz(new T.BoxGeometry(L * .35, .28, 1.5), H.farbe('#e8eaec', .5), -L * .1, hoch + .14, 0));
  const fy = hoch - 1.0, fh = .95;
  [1, -1].forEach(sg => { g.add(H.netz(new T.BoxGeometry(L - 1.4, fh, .03), glas, -.35, fy, sg * (w2 + .01), false));
    const posten = []; for(let x = -L / 2 + .8; x < L / 2 - 1.2; x += 1.3) posten.push([.08, fh, .05, x, fy, sg * (w2 + .02)]); g.add(vrkKisten(H, posten, m, false)); });
  g.add(H.netz(new T.BoxGeometry(.04, 1.5, w2 * 2 - .2), glas, L / 2 + .01, hoch - 1.15, 0, false));
  g.add(H.netz(new T.BoxGeometry(.04, .8, w2 * 2 - .4), glas, -L / 2 - .01, hoch - .9, 0, false));
  const anz = H.netz(new T.BoxGeometry(.05, .22, 1.5), H.farbe('#1e2228', .5), L / 2 + .02, hoch - .18, 0, false); g.add(anz);
  const led = H.farbe('#ffa020', .4, { emissive: new T.Color('#ffa020'), emissiveIntensity: .8 }); g.add(vrkKisten(H, [[.02, .08, .5, L / 2 + .05, hoch - .18, -.35], [.02, .08, .3, L / 2 + .05, hoch - .18, .45]], led, false));
  [-.85, .85].forEach(q => { g.add(H.netz(new T.SphereGeometry(.11, 12, 8), H.leuchtend('#fff6d0'), L / 2 + .01, .85, q, false)); g.add(H.netz(new T.BoxGeometry(.06, .2, .14), H.leuchtend('#e8302a'), -L / 2 - .01, .9, q, false)); });
  g.add(H.netz(new T.BoxGeometry(.12, .2, w2 * 2 + .06), dunkel, L / 2 + .02, .45, 0));
  const sp = H.netz(new T.BoxGeometry(.06, .3, .12), dunkel, L / 2 + .15, hoch - .55, w2 + .25); g.add(sp); g.add(H.netz(new T.BoxGeometry(.3, .04, .04), dunkel, L / 2 + .05, hoch - .35, w2 + .12));
  const radG = new T.CylinderGeometry(.5, .5, .32, 20), nabeG = new T.CylinderGeometry(.24, .24, .34, 14), reifen = H.farbe('#1e2026', .8), nabe = H.farbe('#c8ccd2', .3, { metalness: .5 });
  [L / 2 - Math.min(1.5, L * .18), -L / 2 + Math.min(1.7, L * .2)].forEach(x => [1, -1].forEach(sg => { const r = H.netz(radG, reifen, x, .5, sg * (w2 - .12)); r.rotation.x = Math.PI / 2; g.add(r); const n = H.netz(nabeG, nabe, x, .5, sg * (w2 - .11)); n.rotation.x = Math.PI / 2; g.add(n); }));
  const th = hoch - .5, tg = new T.BoxGeometry(.6, th, .05), tgGlas = new T.BoxGeometry(.44, th * .62, .02), innen = H.farbe('#e8e2cc', .8);
  tuerX.forEach(x => { g.add(H.netz(new T.BoxGeometry(1.25, hoch - .45, .02), innen, x, (hoch - .45) / 2 + .3, w2 + .005, false));
    const blatt = q => { const b = new T.Group(); b.add(H.netz(tg, m, 0, th / 2 + .32, 0, false)); b.add(H.netz(tgGlas, glas, 0, th * .6 + .32, .03, false)); b.add(H.netz(new T.BoxGeometry(.03, th, .06), dunkel, -q * .29, th / 2 + .32, .01, false));
      b.position.set(x + q * .3, 0, w2 + .035); g.add(b); return b; };
    tueren.push({ x, l: blatt(-1), r: blatt(1) }); });
  g.userData.aktion = v => tueren.forEach(t => { t.l.position.x = t.x - .3 - .5 * v; t.r.position.x = t.x + .3 + .5 * v; t.l.position.z = t.r.position.z = w2 + .035 + .08 * Math.min(1, v * 3); });
  return g; }
function vrkFahrkarte(H){ const T = H.T, g = new T.Group(), karte = new T.Group(), b = .62, h = .32;
  const bild = vrkBildMat(H, 512, 264, (c, w, hh) => { c.fillStyle = '#fff4d8'; c.fillRect(0, 0, w, hh); c.fillStyle = '#d8402a'; c.fillRect(0, 0, w, 52);
    c.fillStyle = '#e8d8b0'; for(let y = 70; y < hh - 8; y += 20){ c.beginPath(); c.arc(16, y, 5, 0, 7); c.fill(); }
    vrkZugSymbol(c, 90, 140, 86, '#2a5aa8', '#fff4d8'); vrkBusSymbol(c, 90, 222, 50, '#3a9a4a', '#fff4d8');
    c.fillStyle = '#2a5aa8'; c.beginPath(); c.arc(170, 120, 14, 0, 7); c.fill(); c.beginPath(); c.arc(330, 120, 14, 0, 7); c.fill();
    c.strokeStyle = '#2a5aa8'; c.lineWidth = 8; c.beginPath(); c.moveTo(190, 120); c.lineTo(300, 120); c.stroke(); c.fillStyle = '#2a5aa8'; c.beginPath(); c.moveTo(296, 106); c.lineTo(316, 120); c.lineTo(296, 134); c.fill();
    c.fillStyle = '#9aa0a8'; [0, 1, 2].forEach(i => { vrkRR(c, 160, 170 + i * 26, 170 - i * 40, 12, 5); c.fill(); });
    c.fillStyle = '#1e2228'; for(let i = 0; i < 7; i++) for(let k = 0; k < 7; k++) if((i * 7 + k * 3 + i * k) % 5 < 3 || i % 6 === 0 || k % 6 === 0) c.fillRect(380 + i * 15, 120 + k * 15, 13, 13);
    c.fillStyle = '#ffffff'; c.beginPath(); for(let e = 0; e < 10; e++){ const a = e / 10 * Math.PI * 2 - Math.PI / 2, r = e % 2 ? 9 : 20; c.lineTo(450 + Math.cos(a) * r, 26 + Math.sin(a) * r); } c.closePath(); c.fill(); });
  karte.add(H.netz(new T.BoxGeometry(b, h, .01), H.farbe('#fff4d8', .6), 0, h / 2, 0));
  karte.add(H.netz(new T.PlaneGeometry(b - .006, h - .006), bild, 0, h / 2, .0056, false));
  karte.rotation.x = -.42; karte.position.z = .02; g.add(karte);
  const holz = H.farbe('#c8945a', .7); g.add(H.netz(new T.BoxGeometry(b * .8, .04, .07), holz, 0, .02, .05));
  const st = H.netz(new T.BoxGeometry(.04, .3, .02), holz, 0, .13, -.08); st.rotation.x = .5; g.add(st);
  return g; }
function vrkKoffer(H){ const T = H.T, g = new T.Group(), m = H.farbe('#2ab0b0', .45), d = H.farbe('#1e7a7e', .5), schwarz = H.farbe('#22262c', .5), metall = H.farbe('#c8ccd2', .3, { metalness: .5 });
  g.add(H.netz(new T.BoxGeometry(.44, .62, .26), m, 0, .37, 0));
  g.add(vrkKisten(H, [[.45, .03, .27, 0, .2, 0], [.45, .03, .27, 0, .37, 0], [.45, .03, .27, 0, .54, 0], [.03, .63, .27, 0, .37, 0]], d));
  [[-.17, .1], [.17, .1], [-.17, -.1], [.17, -.1]].forEach(([x, zz]) => g.add(H.netz(new T.SphereGeometry(.035, 10, 8), schwarz, x, .035, zz)));
  [-.12, .12].forEach(x => g.add(H.netz(new T.CylinderGeometry(.011, .011, .5, 8), metall, x, .9, -.1)));
  g.add(H.netz(new T.BoxGeometry(.3, .04, .04), schwarz, 0, 1.16, -.1));
  g.add(H.netz(new T.BoxGeometry(.16, .03, .04), schwarz, 0, .695, .02));
  const aufk = vrkBildMat(H, 128, 128, (c, b, h) => { c.fillStyle = '#f2c230'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.fillStyle = '#d8402a'; c.beginPath(); c.arc(64, 64, 30, 0, 7); c.fill(); });
  const k = H.netz(new T.CircleGeometry(.07, 20), aufk, -.1, .45, .131, false); g.add(k);
  return g; }
function vrkHaltestelle(H){ const T = H.T, g = new T.Group(), rahmen = H.farbe('#3a4a5a', .45, { metalness: .4 });
  const glas = new T.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .3, roughness: .1, side: T.DoubleSide }); glas.userData.ohneUmriss = true;
  /* Wartehäuschen: Rückwand und eine Seite aus Glas, Dach, Bank */
  const pf = []; [[-1.2, -.6], [1.2, -.6], [-1.2, .55], [1.2, .55]].forEach(([x, zz]) => pf.push([.07, 2.3, .07, x, 1.15, zz])); pf.push([2.5, .06, .06, 0, 2.3, -.6], [2.5, .06, .06, 0, .15, -.6]);
  g.add(vrkKisten(H, pf, rahmen));
  g.add(H.netz(new T.BoxGeometry(2.7, .1, 1.45), H.farbe('#e8eaec', .5), 0, 2.36, -.02));
  g.add(H.netz(new T.PlaneGeometry(2.4, 2.1), glas, 0, 1.2, -.6, false));
  const seite = H.netz(new T.PlaneGeometry(1.1, 2.1), glas, -1.2, 1.2, -.02, false); seite.rotation.y = Math.PI / 2; g.add(seite);
  const bild = vrkBildMat(H, 128, 256, (c, b, h) => { c.fillStyle = '#ffe9b0'; c.fillRect(0, 0, b, h); c.fillStyle = '#7ac850'; c.fillRect(0, 170, b, 86); c.fillStyle = '#f2a020'; c.beginPath(); c.arc(90, 60, 26, 0, 7); c.fill();
    c.fillStyle = '#e0505a'; c.fillRect(30, 120, 44, 60); c.fillStyle = '#a8432e'; c.beginPath(); c.moveTo(22, 122); c.lineTo(52, 92); c.lineTo(82, 122); c.fill(); }, true);
  bild.name = 'fenster'; g.add(H.netz(new T.BoxGeometry(.12, 1.7, 1.0), rahmen, 1.2, 1.15, -.02)); [1, -1].forEach(q => { const p = H.netz(new T.PlaneGeometry(.92, 1.6), bild, 1.2 + q * .065, 1.15, -.02, false); p.rotation.y = q * Math.PI / 2; g.add(p); });
  g.add(H.netz(new T.BoxGeometry(1.7, .06, .36), H.farbe('#c8843a', .7), -.1, .48, -.38)); [-.8, .6].forEach(x => g.add(H.netz(new T.BoxGeometry(.06, .46, .3), rahmen, x, .23, -.4)));
  /* Haltestellenschild mit Bus-Zeichen und Fahrplan-Kasten */
  const sx = 1.85; g.add(H.netz(new T.CylinderGeometry(.04, .05, 2.75, 10), H.farbe('#9aa0a8', .4, { metalness: .5 }), sx, 1.375, .3));
  const schild = vrkBildMat(H, 256, 256, (c, b, h) => { c.fillStyle = '#2a8a4a'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.fillStyle = '#f6d42a'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill(); vrkBusSymbol(c, 128, 132, 140, '#2a8a4a', '#f6d42a'); });
  g.add(H.netz(new T.CylinderGeometry(.3, .3, .04, 28), H.farbe('#2a8a4a', .5), sx, 2.5, .3).rotateX(Math.PI / 2));
  [1, -1].forEach(q => { const p = H.netz(new T.CircleGeometry(.29, 28), schild, sx, 2.5, .3 + q * .022, false); if(q < 0) p.rotation.y = Math.PI; g.add(p); });
  g.add(H.netz(new T.BoxGeometry(.4, .5, .06), H.farbe('#f4f4f0', .5), sx, 1.6, .35));
  const plan = vrkBildMat(H, 128, 160, (c, b, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, b, h); c.fillStyle = '#2a8a4a'; c.fillRect(0, 0, b, 22); c.fillStyle = '#9aa0a8'; for(let i = 0; i < 8; i++) c.fillRect(12, 34 + i * 15, 30 + (i * 37) % 70, 7); });
  g.add(H.netz(new T.PlaneGeometry(.36, .46), plan, sx, 1.6, .382, false));
  return g; }

TEILE.bus = { art: 'ding', text: 'gelber Linienbus, etwa 10 m lang (nur für weite Plätze hinten)', aktion: 'Die Bustüren gehen auf', bauen: H => vrkBusAussen(H, 10, 3.0, '#f2c230', [3.6, -.4]) };
TEILE.kleinbus = { art: 'ding', text: 'kleiner blauer Bus, etwa 5 m lang', aktion: 'Die Tür geht auf', bauen: H => vrkBusAussen(H, 5, 2.5, '#3a8ad0', [.2]) };
TEILE.fahrkarte = { art: 'ding', text: 'große Fahrkarte mit Zug-Zeichen, steht schräg auf einem Ständer', bauen: H => vrkFahrkarte(H) };
TEILE.fahrkartenautomat = { art: 'ding', text: 'blauer Fahrkartenautomat mit Bildschirm', bauen: H => vrkAutomat(H) };
TEILE.bahnhofsuhr = { art: 'ding', text: 'große Bahnhofsuhr auf einem Mast', bauen: H => vrkUhrMast(H) };
TEILE.parkbank = { art: 'ding', text: 'Parkbank aus Holz mit grünem Gestell', bauen: H => vrkBank(H, '#2f6a3a', '#c8843a') };
TEILE.reisekoffer = { art: 'ding', text: 'türkiser Rollkoffer mit Griff', bauen: H => vrkKoffer(H) };
TEILE.haltestelle = { art: 'ding', text: 'Bushaltestelle: Schild mit Bus-Zeichen und kleines Wartehäuschen mit Bank', bauen: H => vrkHaltestelle(H) };

/* ===================== BÜHNEN: MEERESGRUND UND STRAND =====================
   Meeresgrund: unter Wasser mit Sandboden, Felsen (einer mit Höhle, darin glitzert es), Korallen, Seegras, Lichtstrahlen, Fischen und Luftblasen.
   Strand: Sandstrand am Meer mit Wellen, Watt, Dünen mit Strandhafer, Steg, Buhne, Strandkorb, Sonnenschirm, Sandburg und Leuchtturm.
   Alle Hilfsfunktionen dieser Datei beginnen mit was. */

/* Farbverlauf von oben nach unten als schmale Leinwand: stufen = [[Stelle 0..1, Farbe], ...] */
function wasVerlauf(H, stufen){ return H.leinwand(4, 256, (g, b, h) => { const v = g.createLinearGradient(0, 0, 0, h); stufen.forEach(([s, c]) => v.addColorStop(s, c)); g.fillStyle = v; g.fillRect(0, 0, b, h); }); }
/* Felsform: Ecken werden nach ihrer Lage verschoben (gleiche Ecke, gleiche Verschiebung, darum keine Risse) */
function wasFelsGeo(T, r){ const geo = new T.IcosahedronGeometry(r, 1), p = geo.attributes.position;
  for(let i = 0; i < p.count; i++){ const x = p.getX(i), y = p.getY(i), zz = p.getZ(i), s = Math.sin(x * 12.9898 + y * 78.233 + zz * 37.719) * 43758.5453, k = .8 + (s - Math.floor(s)) * .35; p.setXYZ(i, x * k, y * k, zz * k); }
  geo.computeVertexNormals(); return geo; }
/* Netz mit Größe je Achse in eine Gruppe setzen */
function wasTeil(H, geo, mat, x, y, zz, sx, sy, sz, eltern, schatten){ const m = H.netz(geo, mat, x, y, zz, schatten); m.scale.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz); if(eltern) eltern.add(m); return m; }
/* Korallen-Stoff: leuchtet nachts etwas (Name fenster, damit die Tag-Nacht-Lasche ihn mitnimmt) */
function wasKorStoff(H, farbe, nacht){ const m = H.farbe(farbe, .6, { emissive: new H.T.Color(farbe), emissiveIntensity: nacht ? .55 : 0 }); m.name = 'fenster'; return m; }
function wasGeos(T){ return { zyl: new T.CylinderGeometry(.75, 1, 1, 7), kug: new T.SphereGeometry(1, 12, 8), kegel: new T.ConeGeometry(1, 1, 4) }; }

/* Ast-Koralle: Stamm, vier Äste, an jedem zweiten Ast ein kleiner Zweig; runde Spitzen */
function wasAstKoralle(H, mat, h, G){ const T = H.T, g = new T.Group();
  const zweig = (eltern, y, len, r, rx, rz) => { const p = new T.Group(); p.position.y = y; p.rotation.set(rx, 0, rz); wasTeil(H, G.zyl, mat, 0, len / 2, 0, r, len, r, p); wasTeil(H, G.kug, mat, 0, len, 0, r * .8, r * .8, r * .8, p); eltern.add(p); return p; };
  const stamm = zweig(g, 0, h * .32, h * .07, 0, 0);
  for(let i = 0; i < 4; i++){ const a = i / 4 * Math.PI * 2 + H.zufall(), w = .45 + H.zufall() * .4, ast = zweig(stamm, h * .3, h * (.38 + H.zufall() * .15), h * .05, Math.sin(a) * w, Math.cos(a) * w);
    if(i % 2 === 0) zweig(ast, h * .3, h * .28, h * .035, (H.zufall() - .5) * 1.2, (H.zufall() - .5) * 1.2); }
  return g; }
/* Hirnkoralle: halbe Kugel mit gewundenen Rillen */
function wasHirnKoralle(H, farbe, r, nacht){ const T = H.T, tex = H.leinwand(256, 128, (g, b, h) => { g.fillStyle = farbe; g.fillRect(0, 0, b, h); g.strokeStyle = 'rgba(70,25,30,.45)'; g.lineWidth = 4;
    for(let i = 0; i < 14; i++){ g.beginPath(); for(let x = 0; x <= b; x += 8){ const y = i * h / 14 + Math.sin(x * .09 + i * 1.7) * 5; if(x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); } });
  const m = H.farbe('#ffffff', .8, { map: tex, emissive: new T.Color(farbe), emissiveIntensity: nacht ? .45 : 0 }); m.userData.bildBehalten = true; m.name = 'fenster';
  const k = H.netz(new T.SphereGeometry(r, 24, 14), m, 0, r * .2, 0); k.scale.y = .72; return k; }
/* Fächerkoralle: flacher Halbkreis mit Gitter (durchsichtig zwischen den Ästen) */
function wasFaecher(H, farbe, r, nacht){ const T = H.T, g = new T.Group(), tex = H.leinwand(256, 256, (c, b, h) => { c.clearRect(0, 0, b, h); c.strokeStyle = farbe; c.lineCap = 'round';
    for(let i = 0; i < 13; i++){ const a = Math.PI * (.06 + i * .88 / 12); c.lineWidth = 7; c.beginPath(); c.moveTo(b / 2, h / 2); c.lineTo(b / 2 + Math.cos(a) * b * .49, h / 2 - Math.sin(a) * h * .49); c.stroke(); }
    c.lineWidth = 4; for(let k = 1; k < 8; k++){ c.beginPath(); c.arc(b / 2, h / 2, k * b / 16, Math.PI * 1.04, Math.PI * 1.96); c.stroke(); } });
  const m = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .4, side: T.DoubleSide, roughness: .8, emissive: new T.Color(farbe), emissiveIntensity: nacht ? .5 : 0 });
  m.userData.ohneUmriss = true; m.userData.bildBehalten = true; m.name = 'fenster';
  g.add(H.netz(new T.CircleGeometry(r, 24, 0, Math.PI), m, 0, .05, 0));
  g.add(H.netz(new T.CylinderGeometry(.03, .05, .12, 8), H.farbe(farbe, .7), 0, .05, 0)); return g; }
/* Röhrenkoralle: offene Röhren mit dunkler Öffnung */
function wasRoehren(H, farbe, nacht){ const T = H.T, g = new T.Group(), m = wasKorStoff(H, farbe, nacht), innen = H.farbe('#5a2a1a', .9), rohr = new T.CylinderGeometry(.07, .085, 1, 12, 1, true), loch = new T.CircleGeometry(.066, 12);
  m.side = T.DoubleSide;
  [[0, 0, .55], [.15, .05, .4], [-.13, .08, .46], [.05, -.14, .32], [-.07, -.11, .27], [.19, -.09, .22]].forEach(([x, zz, h]) => {
    wasTeil(H, rohr, m, x, h / 2, zz, 1, h, 1, g); const l = H.netz(loch, innen, x, h - .04, zz, false); l.rotation.x = -Math.PI / 2; g.add(l); });
  return g; }
/* Seestern: fünf Arme, flach, mit hellen Punkten */
function wasSeestern(H, farbe, r){ const T = H.T, g = new T.Group(), s = new T.Shape();
  for(let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r * .42 : r, x = Math.cos(a) * rr, y = Math.sin(a) * rr; if(i) s.lineTo(x, y); else s.moveTo(x, y); } s.closePath();
  const geo = new T.ExtrudeGeometry(s, { depth: r * .12, bevelEnabled: true, bevelThickness: r * .1, bevelSize: r * .12, bevelSegments: 2 }); geo.rotateX(-Math.PI / 2);
  g.add(H.netz(geo, H.farbe(farbe, .7), 0, r * .1, 0));
  const punkt = tierHilfen(H).ohne(H.farbe('#fff0d0', .6)), pg = new T.SphereGeometry(r * .055, 6, 4);
  for(let i = 0; i < 5; i++){ const a = i / 5 * Math.PI * 2 + Math.PI / 2; [.3, .58].forEach(f => g.add(H.netz(pg, punkt, Math.cos(a) * r * f, r * .32, -Math.sin(a) * r * f, false))); }
  g.add(H.netz(pg, punkt, 0, r * .33, 0, false)); return g; }
/* Muschelschale: flache Kuppel als Fächer mit Rippen (Gelenk in der Mitte, öffnet nach +z) */
function wasRippen(H, hell, dunkel){ const t = H.leinwand(256, 64, (c, b, h) => { for(let i = 0; i < 18; i++){ c.fillStyle = i % 2 ? dunkel : hell; c.fillRect(i * b / 18, 0, b / 18 + 1, h); } });
  const m = H.farbe('#ffffff', .55, { map: t, side: H.T.DoubleSide }); m.userData.bildBehalten = true; return m; }
function wasSchale(H, mat, r){ const T = H.T, k = H.netz(new T.SphereGeometry(r, 24, 8, -Math.PI * .1, Math.PI * 1.2, 0, Math.PI / 2), mat, 0, 0, 0); k.scale.set(1, .38, .9); return k; }
/* kleines Fischlein (schwimmt nach +x), optional mit weißen Streifen */
function wasFischlein(H, G, farbe, streifen){ const T = H.T, g = new T.Group(), { ohne } = tierHilfen(H), m = H.farbe(farbe, .5);
  wasTeil(H, G.kug, m, 0, 0, 0, .2, .12, .065, g);
  const s = wasTeil(H, G.kegel, m, -.24, 0, 0, .09, .1, .025, g); s.rotation.z = -Math.PI / 2;
  const f = wasTeil(H, G.kegel, m, -.02, .11, 0, .06, .08, .015, g); f.rotation.z = .5;
  if(streifen){ const w = ohne(H.farbe('#ffffff', .5)); [.06, -.08].forEach(x => wasTeil(H, G.kug, w, x, 0, 0, .026, .115, .068, g)); }
  const weiss = ohne(H.farbe('#ffffff', .4)), schwarz = ohne(H.farbe('#16110d', .3));
  [-1, 1].forEach(sg => { wasTeil(H, G.kug, weiss, .12, .025, sg * .045, .028, .028, .02, g, false); wasTeil(H, G.kug, schwarz, .128, .025, sg * .055, .015, .015, .012, g, false); });
  return g; }
/* gebogener Halm (Seegras/Tang), Fuß bei y = 0, Höhe 1 */
function wasHalm(T, breite){ const geo = new T.PlaneGeometry(breite, 1, 1, 6); geo.translate(0, .5, 0); const p = geo.attributes.position;
  for(let i = 0; i < p.count; i++){ const y = p.getY(i); p.setX(i, p.getX(i) * (1 - y * .55) + Math.sin(y * 2.4) * .07 * y); }
  geo.computeVertexNormals(); return geo; }

/* ---------- Teile ---------- */
function wasFlasche(H){ const T = H.T, g = new T.Group(), { ohne, kugel } = tierHilfen(H);
  const prof = [[0, 0], [.07, 0], [.078, .015], [.078, .21], [.07, .245], [.032, .29], [.026, .33], [.031, .345], [.027, .356]].map(([x, y]) => new T.Vector2(x, y));
  g.add(H.netz(new T.LatheGeometry(prof, 24), H.farbe('#2f9a52', .12, { transparent: true, opacity: .8, side: T.DoubleSide }), 0, 0, 0));
  g.add(kugel(.045, ohne(H.leuchtend('#c890ff')), 0, .1, 0));
  const korken = H.netz(new T.CylinderGeometry(.025, .021, .06, 12), H.farbe('#b88a5a', .9), 0, .37, 0); g.add(korken);
  /* lila Wirbel mit Rauchwolke und Funkeln: wächst aus dem Flaschenhals */
  const lila = ohne(H.farbe('#a868e8', .5, { emissive: new T.Color('#7a3ac8'), emissiveIntensity: .6, transparent: true, opacity: .8 })), rosa = ohne(H.farbe('#e0a8ff', .5, { emissive: new T.Color('#b070e8'), emissiveIntensity: .5, transparent: true, opacity: .7 }));
  const wirbel = new T.Group(); wirbel.position.y = .36; g.add(wirbel);
  [[lila, 0], [rosa, Math.PI]].forEach(([m, ab]) => { const pk = []; for(let i = 0; i <= 40; i++){ const t = i / 40, a = t * Math.PI * 6 + ab, r = .03 + t * .3; pk.push(new T.Vector3(Math.cos(a) * r, t * 1.45, Math.sin(a) * r)); }
    wirbel.add(H.netz(new T.TubeGeometry(new T.CatmullRomCurve3(pk), 120, ab ? .025 : .04, 6, false), m, 0, 0, 0, false)); });
  const rauch = ohne(H.farbe('#c8a0f0', .7, { emissive: new T.Color('#8a50c8'), emissiveIntensity: .4, transparent: true, opacity: .75 }));
  [[0, 1.55, 0, .22], [.2, 1.48, .05, .16], [-.2, 1.5, -.02, .17], [.08, 1.7, -.05, .15], [-.1, 1.4, .1, .13]].forEach(([x, y, zz, r]) => wirbel.add(kugel(r, rauch, x, y, zz)));
  const funke = ohne(H.leuchtend('#fff2a0')), fg = new T.OctahedronGeometry(.035);
  for(let i = 0; i < 9; i++){ const a = i * 2.2, r = .15 + (i % 3) * .12; wirbel.add(H.netz(fg, funke, Math.cos(a) * r, .3 + i * .15, Math.sin(a) * r, false)); }
  wirbel.visible = false;
  g.userData.aktion = v => { const t = Math.min(1, v * 1.4); korken.position.set(t * .32, (1 - t) * .37 + t * .025 + Math.sin(t * Math.PI) * .45, t * .05); korken.rotation.z = -t * Math.PI * 1.5;
    const s = Math.max(0, Math.min(1, (v - .15) / .85)); wirbel.visible = s > .01; wirbel.scale.set(.3 + .7 * s, Math.max(.01, s), .3 + .7 * s); wirbel.rotation.y = s * 3; };
  return g; }
function wasMuschel(H){ const T = H.T, g = new T.Group(), r = .3, m = wasRippen(H, '#ffd8c6', '#f2a68a');
  const unten = wasSchale(H, m, r); unten.rotation.z = Math.PI; unten.position.y = .38 * r; g.add(unten);
  const gelenk = new T.Group(); gelenk.position.set(0, .38 * r, 0); gelenk.rotation.x = -.85; g.add(gelenk); gelenk.add(wasSchale(H, m, r));
  g.add(H.netz(new T.BoxGeometry(.16, .05, .08), H.farbe('#f0b49a', .6), 0, .38 * r, -.03));
  g.add(H.netz(new T.SphereGeometry(.065, 20, 14), H.farbe('#fbf6f2', .12, { metalness: .1 }), 0, .38 * r + .03, .12)); return g; }
function wasKoralle(H, nacht){ const T = H.T, g = new T.Group(), G = wasGeos(T);
  g.add(wasTeil(H, wasFelsGeo(T, .3), H.farbe('#8a8098', .9), 0, .06, 0, 1.2, .5, 1));
  const a = wasAstKoralle(H, wasKorStoff(H, '#ff6a8a', nacht), .8, G); a.position.y = .12; g.add(a);
  const f = wasFaecher(H, '#c84ad8', .45, nacht); f.position.set(-.18, .08, -.2); f.rotation.y = .3; g.add(f);
  const r = wasRoehren(H, '#ffc23a', nacht); r.scale.setScalar(.6); r.position.set(.25, .08, .12); g.add(r); return g; }
function wasSandburg(H, winter){ const T = H.T, g = new T.Group(), sand = H.farbe(winter ? '#e2dccb' : '#e4c47e', .95), nass = H.farbe(winter ? '#c8c0aa' : '#cca86a', .95), zinne = new T.BoxGeometry(.045, .05, .045), dunkel = H.farbe('#6a4a2a', .9);
  const wg = new T.RingGeometry(.43, .52, 32), wm = H.netz(wg, H.farbe(winter ? '#b8d0dc' : '#5ab8d8', .15), 0, .006, 0, false); wm.rotation.x = -Math.PI / 2; g.add(wm);
  g.add(H.netz(new T.CylinderGeometry(.36, .42, .16, 22), nass, 0, .08, 0));
  const turm = (x, zz, r, h, y0) => { g.add(H.netz(new T.CylinderGeometry(r * .9, r, h, 16), sand, x, y0 + h / 2, zz)); for(let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; g.add(H.netz(zinne, sand, x + Math.cos(a) * r * .78, y0 + h + .022, zz + Math.sin(a) * r * .78)); } };
  turm(0, -.02, .15, .34, .16);
  [[.25, .1], [-.25, .1], [.2, -.2], [-.2, -.2]].forEach(([x, zz]) => turm(x, zz, .075, .2, .16));
  g.add(H.netz(new T.BoxGeometry(.4, .1, .05), sand, 0, .21, .14));
  g.add(H.netz(new T.BoxGeometry(.07, .11, .02), dunkel, 0, .215, .17, false));
  [[-.06, .36], [.06, .36]].forEach(([x, y]) => g.add(H.netz(new T.BoxGeometry(.035, .05, .02), dunkel, x, y, .125, false)));
  g.add(H.netz(new T.CylinderGeometry(.007, .007, .28, 6), H.farbe('#c8a070', .8), 0, .64, -.02));
  const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(.17, -.05); s.lineTo(0, -.1); s.closePath();
  g.add(H.netz(new T.ShapeGeometry(s), H.farbe('#e8302a', .7, { side: T.DoubleSide }), .007, .77, -.02, false));
  [['#ffd6e0', .3, .22], ['#ffffff', -.32, .18], ['#ffe0b0', .05, .38]].forEach(([c, x, zz]) => { const k = H.netz(new T.SphereGeometry(.025, 10, 6), H.farbe(c, .5), x, .16, zz); k.scale.y = .5; g.add(k); });
  return g; }
function wasSchirm(H, zu){ const T = H.T, g = new T.Group(), weiss = H.farbe('#f4f4f0', .5);
  g.add(H.netz(new T.CylinderGeometry(.18, .21, .06, 16), H.farbe('#7a7e86', .6), 0, .03, 0));
  g.add(H.netz(new T.CylinderGeometry(.022, .022, 2.25, 8), weiss, 0, 1.12, 0));
  const tex = H.leinwand(512, 32, (c, b, h) => { const f = ['#e8402a', '#ffffff', '#f4b81e', '#ffffff', '#2a8ad8', '#ffffff', '#3ab85a', '#ffffff']; for(let i = 0; i < 16; i++){ c.fillStyle = f[i % 8]; c.fillRect(i * b / 16, 0, b / 16 + 1, h); } });
  const stoff = H.farbe('#ffffff', .7, { map: tex, side: T.DoubleSide }); stoff.userData.bildBehalten = true;
  const dach = H.netz(new T.ConeGeometry(1.15, .42, 16, 1, true), stoff, 0, 2.06, 0); g.add(dach);
  if(zu){ dach.scale.set(.12, 2.6, .12); dach.position.y = 1.62; }
  else g.add(H.netz(new T.CylinderGeometry(1.15, 1.15, .07, 16, 1, true), stoff, 0, 1.82, 0));
  g.add(H.netz(new T.SphereGeometry(.045, 10, 8), weiss, 0, zu ? 2.2 : 2.29, 0)); return g; }
function wasStrandkorb(H){ const T = H.T, g = new T.Group(), korb = H.farbe('#e2c98e', .9, { side: T.DoubleSide }), rahmen = H.farbe('#f6f4ee', .6);
  const tex = H.leinwand(256, 256, (c, b, h) => { for(let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#ffffff' : '#2a6ad0'; c.fillRect(i * b / 8, 0, b / 8 + 1, h); } });
  const stoff = H.farbe('#ffffff', .8, { map: tex, side: T.DoubleSide }); stoff.userData.bildBehalten = true;
  g.add(H.netz(new T.BoxGeometry(1.25, .45, .82), korb, 0, .225, 0));
  g.add(H.netz(new T.BoxGeometry(1.29, .08, .86), rahmen, 0, .04, 0)); g.add(H.netz(new T.BoxGeometry(1.29, .06, .05), rahmen, 0, .44, .42));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.1, .82, .82), korb, s * .575, .86, 0));
    const kappe = H.netz(new T.CircleGeometry(.41, 16, 0, Math.PI), korb, s * .576, 1.27, 0); kappe.rotation.y = Math.PI / 2; g.add(kappe);
    g.add(H.netz(new T.BoxGeometry(.12, .84, .05), rahmen, s * .575, .86, .42));
    const bogen = H.netz(new T.TorusGeometry(.41, .028, 6, 18, Math.PI), rahmen, s * .6, 1.27, 0); bogen.rotation.y = Math.PI / 2; g.add(bogen);
    g.add(H.netz(new T.BoxGeometry(.48, .06, .4), korb, s * .3, .2, .6)); g.add(H.netz(new T.BoxGeometry(.5, .04, .04), rahmen, s * .3, .2, .8)); });
  g.add(H.netz(new T.BoxGeometry(1.25, .82, .1), korb, 0, .86, -.36));
  const haube = H.netz(new T.CylinderGeometry(.41, .41, 1.25, 18, 1, true, 0, Math.PI), korb, 0, 1.27, 0); haube.rotation.z = Math.PI / 2; g.add(haube);
  const futter = H.netz(new T.CylinderGeometry(.39, .39, 1.04, 18, 1, true, 0, Math.PI), stoff, 0, 1.27, 0, false); futter.rotation.z = Math.PI / 2; g.add(futter);
  g.add(H.netz(new T.BoxGeometry(1.29, .05, .05), rahmen, 0, 1.27, .41));
  g.add(H.netz(new T.BoxGeometry(1.02, .1, .62), stoff, 0, .5, .05)); g.add(H.netz(new T.BoxGeometry(1.02, .64, .08), stoff, 0, .86, -.27));
  return g; }
/* Rumpf: Kasten, vorn spitz, unten schmal (Kiel), Bug unten hochgezogen; Länge entlang x, Bug bei +x */
function wasRumpfGeo(T, l, b, h){ const geo = new T.BoxGeometry(l, h, b, 14, 2, 2), p = geo.attributes.position;
  for(let i = 0; i < p.count; i++){ let x = p.getX(i), y = p.getY(i), zz = p.getZ(i); const t = (x + l / 2) / l, f = t > .55 ? Math.sqrt(Math.max(0, 1 - (t - .55) / .45)) : 1;
    if(y < 0){ zz *= .55; if(t > .65) y += (t - .65) / .35 * h * .55; if(t < .08) y += (.08 - t) / .08 * h * .2; } p.setXYZ(i, x, y, zz * Math.max(.04, f)); }
  geo.computeVertexNormals(); return geo; }
function wasSchiff(H){ const T = H.T, g = new T.Group(), weiss = H.farbe('#fafafa', .5), holz = H.farbe('#c89a5a', .8), dunkel = H.farbe('#1e3a6a', .3);
  g.add(H.netz(wasRumpfGeo(T, 4, 1.5, .8), H.farbe('#2a7ad8', .45), 0, .4, 0));
  g.add(H.netz(wasRumpfGeo(T, 4.06, 1.56, .12), H.farbe('#f8d030', .5), 0, .84, 0));
  g.add(H.netz(wasRumpfGeo(T, 3.8, 1.36, .04), holz, 0, .91, 0, false));
  g.add(H.netz(new T.BoxGeometry(1.3, .45, .9), weiss, -.6, 1.15, 0)); g.add(H.netz(new T.BoxGeometry(1.42, .07, 1.0), H.farbe('#d8402a', .6), -.6, 1.4, 0));
  const bull = new T.CircleGeometry(.075, 14); [-1.0, -.6, -.2].forEach(x => [-1, 1].forEach(s => { const b = H.netz(bull, dunkel, x, 1.17, s * .452, false); if(s < 0) b.rotation.y = Math.PI; g.add(b); }));
  const mast = H.farbe('#8a5a32', .7); g.add(H.netz(new T.CylinderGeometry(.045, .06, 4.3, 10), mast, .35, 3.05, 0));
  const baum = H.netz(new T.CylinderGeometry(.035, .035, 1.95, 8), mast, -.6, 1.62, 0); baum.rotation.z = Math.PI / 2; g.add(baum);
  const bunt = H.leinwand(32, 256, (c, b, h) => { const f = ['#e83a3a', '#f4902a', '#f8d030', '#4ab84a', '#2a8ad8', '#8a4ad0']; for(let i = 0; i < 6; i++){ c.fillStyle = f[i]; c.fillRect(0, i * h / 6, b, h / 6 + 1); } });
  bunt.wrapS = bunt.wrapT = T.RepeatWrapping; bunt.repeat.set(1, 1 / 3.4);
  const segel = H.farbe('#ffffff', .8, { map: bunt, side: T.DoubleSide }); segel.userData.bildBehalten = true;
  const s1 = new T.Shape(); s1.moveTo(0, 0); s1.lineTo(-1.85, 0); s1.lineTo(0, 3.4); s1.closePath(); g.add(H.netz(new T.ShapeGeometry(s1), segel, .3, 1.68, 0));
  const s2 = new T.Shape(); s2.moveTo(0, 0); s2.lineTo(1.55, -.1); s2.lineTo(0, 3.0); s2.closePath(); g.add(H.netz(new T.ShapeGeometry(s2), H.farbe('#fafafa', .8, { side: T.DoubleSide }), .42, 1.05, 0));
  const s3 = new T.Shape(); s3.moveTo(0, 0); s3.lineTo(-.4, -.12); s3.lineTo(0, -.24); s3.closePath(); g.add(H.netz(new T.ShapeGeometry(s3), H.farbe('#3ab85a', .7, { side: T.DoubleSide }), .33, 5.15, 0, false));
  const ring = H.netz(new T.TorusGeometry(.13, .04, 8, 20), H.farbe('#e8402a', .5), -.1, 1.15, .47); g.add(ring);
  return g; }
function wasRing(H){ const T = H.T, g = new T.Group(), tex = H.leinwand(256, 32, (c, b, h) => { for(let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#ffffff' : '#e83a2a'; c.fillRect(i * b / 8, 0, b / 8 + 1, h); } });
  const m = H.farbe('#ffffff', .5, { map: tex }); m.userData.bildBehalten = true;
  const r = new T.Group(); r.position.y = .41; r.rotation.x = -.1; g.add(r);
  r.add(H.netz(new T.TorusGeometry(.3, .1, 14, 40), m, 0, 0, 0));
  const seil = H.farbe('#e8dcb8', .9); r.add(H.netz(new T.TorusGeometry(.405, .012, 6, 48), seil, 0, 0, 0, false));
  for(let i = 0; i < 4; i++){ const a = i / 4 * Math.PI * 2 + Math.PI / 4, k = H.netz(new T.BoxGeometry(.04, .14, .23), seil, Math.cos(a) * .32, Math.sin(a) * .32, 0, false); k.rotation.z = a; r.add(k); }
  return g; }

TEILE.flasche = { art: 'ding', text: 'grüne Glasflasche mit Korken', aktion: 'Der Korken springt heraus und ein lila Wirbel steigt auf', bauen: H => wasFlasche(H) };
TEILE.muschel = { art: 'ding', text: 'große offene Muschel mit Perle', bauen: H => wasMuschel(H) };
TEILE.seestern = { art: 'ding', text: 'Seestern (orange)', bauen: H => wasSeestern(H, '#ff7a2a', .25) };
TEILE.koralle = { art: 'ding', text: 'bunte Koralle auf einem Stein', bauen: (H, c) => wasKoralle(H, c && c.zeit === 'nacht') };
TEILE.sandburg = { art: 'ding', text: 'Sandburg mit Türmen und Fähnchen', bauen: (H, c) => wasSandburg(H, c && c.jahreszeit === 'winter') };
TEILE.sonnenschirm = { art: 'ding', text: 'bunter Sonnenschirm', bauen: H => wasSchirm(H, false) };
TEILE.strandkorb = { art: 'ding', text: 'Strandkorb mit blau-weißen Kissen', bauen: H => wasStrandkorb(H) };
TEILE.schiff = { art: 'ding', text: 'buntes Segelboot (4 m lang)', bauen: H => wasSchiff(H) };
TEILE.rettungsring = { art: 'ding', text: 'Rettungsring (rot-weiß)', bauen: H => wasRing(H) };

/* ===================== BÜHNE: MEERESGRUND ===================== */
BUEHNEN.meeresgrund = {
  titel: 'Meeresgrund unter Wasser mit Korallen, Felsenhöhle, Seegras und Lichtstrahlen',
  plaetze: { 1: 'vor der Felsenhöhle', 2: 'mitten im Wasser über dem Sand (schwebend)', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'über dem Korallenriff (schwebend)', 7: 'beim Seegras links', 8: 'bei den Korallen rechts', 9: 'hinten hoch im Wasser (schwebend)', 10: 'hinter dem kleinen Felsen' },
  aktion: 'Das Seegras wiegt sich und Luftblasen steigen auf',
  bauen(o){ const zeit = o.zeit || 'tag', nacht = zeit === 'nacht', abend = zeit === 'abend';
    const { H, T, z } = neueBuehne('meeresgrund', Object.assign({}, o, { wetter: null, jahreszeit: 'sommer' }), { pos: [0, 1.8, 9.4], ziel: [0, 1.0, -1] }); const szene = z.szene, { ohne } = tierHilfen(H), G = wasGeos(T);
    /* Sterne und Mond von draußen gibt es unter Wasser nicht */
    szene.children.slice().forEach(c => { if(!c.isLight) szene.remove(c); });
    /* Wasser statt Himmel: Kuppel mit Verlauf (oben hell, unten tief), Nebel in Wasserfarbe */
    const farben = nacht ? [[0, '#1d4a6a'], [.36, '#0e2c44'], [.47, '#071b2a'], [1, '#071b2a']] : abend ? [[0, '#9cc8c4'], [.36, '#2e7890'], [.47, '#25667e'], [1, '#25667e']] : [[0, '#b0f0f2'], [.34, '#48b6ca'], [.47, '#2a90aa'], [1, '#2a90aa']];
    const kuppelM = new T.MeshBasicMaterial({ map: wasVerlauf(H, farben), side: T.BackSide, fog: false }); kuppelM.name = 'himmel'; ohne(kuppelM);
    szene.add(new T.Mesh(new T.SphereGeometry(100, 32, 16), kuppelM));
    szene.background = new T.Color(nacht ? '#04101c' : '#1f7f9a'); szene.environment = null;
    szene.fog = new T.Fog(nacht ? '#071b2a' : abend ? '#25667e' : '#2a90aa', 5, nacht ? 28 : 34); if(TRICK) szene.fog.color.convertSRGBToLinear();
    z.sonne.color.set(nacht ? '#7a9cff' : '#e2f8ff'); z.sonne.intensity = nacht ? .45 : abend ? .9 : 1.15; z.sonne.position.set(2, 14, 5);
    z.hemi.color.set(nacht ? '#4a6aa8' : '#c4f4ff'); z.hemi.groundColor.set(nacht ? '#0a1a2a' : '#2a7a8a'); z.hemi.intensity = nacht ? .3 : .45;
    z.belichtung = (TRICK ? 1 : .85) * (nacht ? .62 : abend ? .88 : 1);
    /* Boden: flaches Sandtal, zu den Seiten steigt der Grund an */
    const hoehe = (x, zz) => { const a = Math.max(Math.abs(x) - 10, -12 - zz, zz - 11, 0); return Math.min(6, a * a * .04 + a * .1); };
    z.hoehe = hoehe;
    const nebelF = new T.Color(nacht ? '#071b2a' : abend ? '#25667e' : '#2a90aa'), sandF = new T.Color(), bodenF = new T.Color();
    szene.add(bodenFeld(H, 120, 70, hoehe, (x, zz) => { const a = Math.max(Math.abs(x) - 10, -12 - zz, zz - 11, 0); sandF.set(H.zufall() < .5 ? '#c8a86a' : '#bea062'); return '#' + bodenF.copy(sandF).lerp(nebelF, Math.min(1, a / 6)).getHexString(); }));
    const sandTex = H.leinwand(1024, 1024, (g, b, h) => { g.fillStyle = '#d8b878'; g.fillRect(0, 0, b, h); g.strokeStyle = 'rgba(140,100,45,.4)'; g.lineWidth = 5;
      for(let i = 0; i < 46; i++){ g.beginPath(); const y0 = i * h / 46 + 8; for(let x = 0; x <= b; x += 16){ const y = y0 + Math.sin(x * .02 + i) * 6 + Math.sin(x * .007 + i * 2) * 4; if(x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(255,250,215,.45)'; g.lineWidth = 3; for(let i = 0; i < 160; i++){ const x = H.zufall() * b, y = H.zufall() * h, r = 14 + H.zufall() * 22, a = H.zufall() * 6; g.beginPath(); g.arc(x, y, r, a, a + 1.6); g.stroke(); } });
    const sandM = H.farbe('#ffffff', .95, { map: sandTex }); sandM.userData.bildBehalten = true;
    const sand = H.netz(new T.PlaneGeometry(20, 23), sandM, 0, .012, -.5, false); sand.rotation.x = -Math.PI / 2; szene.add(sand);
    /* Lichtstrahlen von oben: durchsichtige Kegel, unten verblassend */
    const strahlM = new T.MeshBasicMaterial({ color: nacht ? '#8aa8ff' : '#effdff', map: wasVerlauf(H, [[0, 'rgba(255,255,255,.95)'], [.7, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]), transparent: true, opacity: nacht ? .07 : .2, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }); ohne(strahlM);
    const strahlG = new T.CylinderGeometry(.45, 1.5, 16, 16, 1, true);
    [[-4.2, -6], [-1.6, -8.5], [1.2, -5.5], [3.8, -7.5], [-3.2, -2.5], [5.4, -3], [.2, -12], [-6.5, -11]].forEach(([x, zz], i) => { const s = new T.Mesh(strahlG, strahlM); s.position.set(x, 8, zz); s.rotation.set(.08, 0, .2); s.scale.x = s.scale.z = .7 + (i % 3) * .25; s.renderOrder = 5; szene.add(s); });
    /* Felsen: große Felsenhöhle links hinten (darin glitzert es), hoher Fels rechts, kleiner Fels vorn rechts, Felsen im Hintergrund */
    const felsM = H.farbe('#8a8098', .9), felsM2 = H.farbe('#6f7f8c', .9), dunkel = ohne(H.farbe('#16222e', 1));
    const F = (r, m, x, y, zz, sx, sy, sz, eltern) => { const f = wasTeil(H, wasFelsGeo(T, r), m, x, y, zz, sx, sy, sz, eltern || szene); f.rotation.y = x * 2.3 + zz; return f; };
    const hoehle = new T.Group(); hoehle.position.set(-2.5, 0, -4.4); hoehle.rotation.y = .3; szene.add(hoehle);
    F(1, felsM, -1.45, .8, 0, .85, 1.25, 1, hoehle); F(1.1, felsM, 1.5, .9, -.1, .85, 1.35, 1, hoehle); F(1.3, felsM2, 0, 2.15, -.15, 1.45, .62, 1, hoehle); F(1.2, felsM, 0, .9, -1.2, 1.3, 1.15, .6, hoehle);
    wasTeil(H, G.kug, dunkel, 0, .55, -.55, .8, .75, .4, hoehle, false);
    const gold = ohne(H.leuchtend('#ffd84a')), hell = ohne(H.leuchtend('#fffbe0')), okt = new T.OctahedronGeometry(.1), muenzG = new T.CylinderGeometry(.06, .06, .015, 14), muenzM = H.farbe('#f0c040', .3, { metalness: .6, emissive: new T.Color('#ffb020'), emissiveIntensity: .35 });
    [[-.25, .18, -.25], [.2, .3, -.3], [0, .55, -.35], [-.15, .75, -.38], [.3, .62, -.3], [.05, .12, -.2]].forEach(([x, y, zz], i) => { const k = H.netz(okt, i % 2 ? gold : hell, x, y, zz, false); k.rotation.set(i, i * 2, 0); k.scale.set(.8, 1.4, .8); hoehle.add(k); });
    for(let i = 0; i < 9; i++){ const m = H.netz(muenzG, muenzM, -.2 + (i % 3) * .17 + (H.zufall() - .5) * .05, .01 + Math.floor(i / 3) * .016, -.3 + (H.zufall() - .5) * .12); m.rotation.z = (H.zufall() - .5) * .3; hoehle.add(m); }
    const stern4 = new T.Shape(); [[0, .14], [.03, .03], [.14, 0], [.03, -.03], [0, -.14], [-.03, -.03], [-.14, 0], [-.03, .03]].forEach(([x, y], i) => i ? stern4.lineTo(x, y) : stern4.moveTo(x, y)); stern4.closePath();
    const sternG = new T.ShapeGeometry(stern4); [[-.1, .42, -.1, 1.6], [.28, .22, -.05, 1.2], [.1, .85, -.15, 1.4], [-.35, .7, -.1, 1]].forEach(([x, y, zz, sk]) => { const st = H.netz(sternG, hell, x, y, zz, false); st.scale.setScalar(sk); hoehle.add(st); });
    F(1.6, felsM2, 3.7, 1.4, -5.6, 1, 1.5, .9); F(.5, felsM, .95, .1, 1.05, 1.15, .5, .9);
    F(2.4, felsM2, -6.5, 1.2, -9, 1.2, 1, 1); F(3, felsM, 6.8, 1.5, -11, 1, 1.1, 1); F(2.2, felsM2, -.5, .6, -14.5, 1.6, .9, 1); F(1.2, felsM, -5.3, .3, -2.6, 1, .6, 1); F(1, felsM2, 5.4, .3, -.2, 1, .7, 1);
    /* Seegras und Tang */
    const halmG = [wasHalm(T, .07), wasHalm(T, .17)], grasM = [H.farbe('#3e9a4a', .7, { side: T.DoubleSide }), H.farbe('#6cbc48', .7, { side: T.DoubleSide }), H.farbe('#8a8a2a', .7, { side: T.DoubleSide })].map(ohne), halme = [];
    const busch = (x, zz, n, h, tang) => { for(let i = 0; i < n; i++){ const m = H.netz(halmG[tang ? 1 : 0], grasM[tang ? 2 : i % 2], x + (H.zufall() - .5) * .5, 0, zz + (H.zufall() - .5) * .4); m.scale.y = h * (.6 + H.zufall() * .5); m.rotation.y = H.zufall() * 3; m.rotation.z = (H.zufall() - .5) * .3;
      m.userData.w = { rz: m.rotation.z, ph: H.zufall() * 6 }; halme.push(m); szene.add(m); } };
    busch(-2.8, .4, 8, 1.3); busch(-3.4, 1.9, 7, 1.0); busch(-3.7, -.2, 7, 1.5); busch(2.9, 2.6, 6, .8); busch(.3, -4.9, 6, 1.1); busch(-.6, -2.9, 5, .7);
    busch(-4.6, -2.8, 6, 3.4, true); busch(4.8, -2.3, 6, 3.0, true); busch(-1.4, -6.8, 5, 2.6, true); busch(1.9, -7.3, 5, 2.8, true); busch(-3.4, -5.6, 5, 2.4, true);
    /* Korallen: Riff rechts, einzelne links und hinten */
    const kor = c => wasKorStoff(H, c, nacht), setze = (o2, x, zz, dreh, y) => { o2.position.set(x, y || 0, zz); o2.rotation.y = dreh || 0; szene.add(o2); return o2; };
    setze(wasAstKoralle(H, kor('#ff6a8a'), .9, G), 2.1, -1.9); setze(wasAstKoralle(H, kor('#ff9a3a'), .7, G), 2.9, -1.1); setze(wasAstKoralle(H, kor('#ff4a6a'), .6, G), 1.6, -3.0);
    setze(wasHirnKoralle(H, '#c8a0e8', .45, nacht), 2.7, -2.7); setze(wasHirnKoralle(H, '#7ad0a0', .32, nacht), 2.3, .25); setze(wasHirnKoralle(H, '#f4a04a', .4, nacht), -.9, -3.7);
    setze(wasFaecher(H, '#c84ad8', .9, nacht), 3.4, -2.3, -.3); setze(wasFaecher(H, '#ff7a3a', 1.1, nacht), -4.0, -1.3, .35); setze(wasFaecher(H, '#ffd23a', .7, nacht), .9, -6.0, 0);
    setze(wasRoehren(H, '#ffd23a', nacht), 3.0, .9); setze(wasRoehren(H, '#ff8ad8', nacht), -1.95, 3.7); setze(wasRoehren(H, '#7ae0ff', nacht), -1.6, -4.2);
    const obenK = wasAstKoralle(H, kor('#ffb03a'), .5, G); obenK.position.set(.2, 2.45, -.1); hoehle.add(obenK);
    setze(wasAstKoralle(H, kor('#e85ad8'), .8, G), 4.2, -3.6); setze(wasAstKoralle(H, kor('#ff6a3a'), .7, G), -4.4, -1.0);
    /* Seesterne und Muscheln im Sand */
    setze(wasSeestern(H, '#ff7a2a', .22), .7, 3.9, .4, .012); setze(wasSeestern(H, '#e8402a', .18), -2.0, 3.4, 1.1, .012); setze(wasSeestern(H, '#f4c030', .17), .2, -2.2, 2, .012);
    const sch1 = wasRippen(H, '#fff0e0', '#f0c0a0'), sch2 = wasRippen(H, '#ffe0f0', '#e8a0c8');
    [[-.6, 4.3, .12, sch1], [1.8, 3.4, .1, sch2], [-1.1, 1.9, .09, sch1], [.3, -1.9, .1, sch2], [-.2, 2.5, .08, sch2]].forEach(([x, zz, r, m], i) => setze(wasSchale(H, m, r), x, zz, i * 1.3, .012));
    /* Fische: Schwarm gelb, Schwarm blau, zwei bunte mit Streifen */
    [[-3, 2.6, -6, '#f8d030', 5, false], [3, 3.3, -9, '#3a8ae8', 6, false], [2.9, 1.2, -.4, '#ff7a1a', 2, true], [-1.8, 2.3, -3.2, '#f0e020', 1, true]].forEach(([x, y, zz, c, n, st], k) => {
      for(let i = 0; i < n; i++){ const f = wasFischlein(H, G, c, st); f.position.set(x + (i % 3) * .5 - .5 + H.zufall() * .2, y + Math.floor(i / 3) * .35 + H.zufall() * .15, zz + (H.zufall() - .5) * .6); f.rotation.y = k % 2 ? Math.PI + .2 : -.2; f.scale.setScalar(st ? 1.1 : .9); szene.add(f); } });
    /* Luftblasen aus kleinen Quellen am Grund */
    const blasen = [], blaseM = ohne(H.farbe('#e8fbff', .05, { transparent: true, opacity: .5 }));
    [[-2.3, 1.5, -4.0], [2.6, .5, -1.4], [-.9, .1, -3.5], [1.4, .1, -5.6], [-3.0, .4, 1.4], [3.1, .4, .9]].forEach(([x, y, zz]) => { for(let i = 0; i < 7; i++){ const b = H.netz(G.kug, blaseM, x, y, zz, false); b.userData.b = { x, y, z: zz, p: i / 7, r: .025 + H.zufall() * .05, ph: H.zufall() * 6 }; blasen.push(b); szene.add(b); } });
    /* Nachts: kleine leuchtende Punkte im Wasser */
    if(nacht){ const sp = []; for(let i = 0; i < 140; i++) sp.push(-7 + H.zufall() * 14, .2 + H.zufall() * 4, -9 + H.zufall() * 13);
      const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); szene.add(new T.Points(sg, new T.PointsMaterial({ color: '#8af4ff', size: .06, transparent: true, opacity: .85, depthWrite: false }))); }
    /* Lasche: Seegras wiegt sich, Luftblasen steigen (v bestimmt Höhe und Schwung) */
    z.aktion = v => { halme.forEach(m => { const w = m.userData.w; m.rotation.z = w.rz + Math.sin(w.ph + v * 7) * .35 * v; m.rotation.x = Math.cos(w.ph + v * 5) * .15 * v; });
      blasen.forEach(b => { const d = b.userData.b, hoch = d.p * .9 + v * (1.2 + d.p * 3.2); b.position.set(d.x + Math.sin(d.ph + hoch * 3) * (.05 + .12 * v), d.y + hoch, d.z + Math.cos(d.ph + hoch * 2) * .05); b.scale.setScalar(d.r * (1 + hoch * .25)); }); };
    z.aktion(0);
    const P = (n, x, zz, y, dreh) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -1.2, -2.6, 0, .3); P(2, -.3, -.6, .5, .1); P(3, 0, 3.4, 0, 0); P(4, -1.3, 2.9, 0, .3); P(5, 1.4, 2.9, 0, -.3);
    P(6, 2.2, -1.7, .9, -.4); P(7, -1.9, .9, 0, .4); P(8, 1.9, 1.3, 0, -.4); P(9, .5, -4.2, 1.0, 0); P(10, 1.1, .1, 0, -.2);
    return z; }
};

/* ===================== BÜHNE: STRAND ===================== */
BUEHNEN.strand = {
  titel: 'Sandstrand am Meer mit Dünen, Steg, Strandkorb, Sonnenschirm und Leuchtturm',
  plaetze: { 1: 'am Strand vor dem Wasser', 2: 'auf dem Steg', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'vor dem Strandkorb', 7: 'unter dem Sonnenschirm', 8: 'bei der Sandburg', 9: 'auf der Düne rechts', 10: 'im Watt (bei Flut im Wasser)' },
  aktion: 'Die Flut kommt: das Wasser steigt den Strand hinauf',
  bauen(o){ const { H, T, z } = neueBuehne('strand', o, { pos: [0, 1.75, 9.4], ziel: [0, .85, -1] }); const szene = z.szene, j = jz(o), winter = !!j.schnee, zeit = o.zeit || 'tag', nacht = zeit === 'nacht', { ohne } = tierHilfen(H), G = wasGeos(T);
    /* Winter: kalt und grau */
    if(winter && zeit === 'tag' && !o.wetter){ szene.background = himmelVerlauf(T, '#8f9ba8', '#dde3e8'); szene.fog = new T.Fog('#cdd5dc', 25, 110); z.sonne.intensity = 1.1; z.sonne.color.set('#e8eef4'); z.hemi.intensity = .45; }
    /* Boden: Strand fällt zum Meer hin ab, Dünen an den Seiten */
    const duenen = [[-7.5, -.5, 1.7, 3], [-4.6, 5.6, .8, 2], [7.2, .8, 1.8, 3.4], [2.6, 1.5, .5, 1.25], [5.2, 5.8, .9, 2.2], [-9, 3, 1.3, 3]];
    const duene = (x, zz) => duenen.reduce((s, [dx, dz, h, r]) => s + h * Math.exp(-((x - dx) * (x - dx) + (zz - dz) * (zz - dz)) / (r * r)), 0);
    const strandY = zz => zz > 1 ? 0 : (zz - 1) * .08 - Math.max(0, -10 - zz) * .12;
    const hoehe = (x, zz) => strandY(zz) + duene(x, zz);
    z.hoehe = hoehe;
    const trocken = winter ? ['#aea590', '#a49b86'] : ['#e4c27c', '#dbb872'], nass = winter ? '#857c6c' : '#b08a58';
    szene.add(bodenFeld(H, 140, 160, hoehe, (x, zz) => { const d = duene(x, zz); if(winter && d > .4) return H.zufall() < .5 ? '#f6f9fc' : '#e8eef5'; if(!winter && d > .55) return H.zufall() < .5 ? '#e8ca88' : '#dec07e'; if(zz < -1.6) return nass; return H.zufall() < .5 ? trocken[0] : trocken[1]; }));
    /* Meer: große Fläche, vorn hell und flach, hinten tiefblau; Wellenkämme */
    const meer = new T.Group(); szene.add(meer);
    const wg = new T.PlaneGeometry(260, 220, 1, 60); wg.rotateX(-Math.PI / 2); wg.translate(0, 0, -108);
    const wp = wg.attributes.position, wf = [], c = new T.Color(), flach = new T.Color(winter ? '#7a9aa6' : '#5ccad2'), tief = new T.Color(winter ? '#3f5a6c' : '#1f78a8');
    for(let i = 0; i < wp.count; i++){ const t = Math.min(1, Math.max(0, (-wp.getZ(i) - 3) / 16)); c.copy(flach).lerp(tief, t).multiplyScalar(nacht ? .4 : zeit === 'abend' ? .85 : 1); if(TRICK) c.convertSRGBToLinear(); wf.push(c.r, c.g, c.b); }
    wg.setAttribute('color', new T.Float32BufferAttribute(wf, 3));
    const wasser = new T.Mesh(wg, new T.MeshStandardMaterial({ vertexColors: true, roughness: .2, metalness: .05 })); wasser.receiveShadow = true; meer.add(wasser);
    const schaumM = ohne(H.farbe(winter ? '#e8eef2' : '#ffffff', .6)), welleG = new T.BoxGeometry(1, .03, .12);
    for(let i = 0; i < 28; i++){ const w = H.netz(welleG, schaumM, -14 + H.zufall() * 28, .02, -7 - H.zufall() * 26, false); w.scale.x = 1 + H.zufall() * 3; meer.add(w); }
    /* Segelboote in der Ferne */
    const b1 = wasSchiff(H); b1.scale.setScalar(.6); b1.position.set(-8, -.15, -28); b1.rotation.y = .3; meer.add(b1);
    const b2 = wasSchiff(H); b2.scale.setScalar(.4); b2.position.set(10, -.1, -55); b2.rotation.y = Math.PI - .4; meer.add(b2);
    /* Schaumkante am Ufer: wandert mit dem Wasser */
    const kanteTex = H.leinwand(512, 64, (g, b, h) => { g.clearRect(0, 0, b, h); g.fillStyle = '#ffffff'; g.fillRect(0, h * .45, b, h * .55); for(let x = 0; x < b; x += 32){ g.beginPath(); g.arc(x + 16, h * .46, 16, Math.PI, 0); g.fill(); } });
    kanteTex.wrapS = T.RepeatWrapping; kanteTex.repeat.set(30, 1);
    const kanteM = new T.MeshStandardMaterial({ map: kanteTex, transparent: true, alphaTest: .3, roughness: .6, color: winter ? '#e8eef2' : '#ffffff' }); kanteM.userData.bildBehalten = true; ohne(kanteM);
    const kanten = [[-.15, .8], [-1.1, .45], [-2.4, .35]].map(([ab, breite]) => { const k = new T.Mesh(new T.PlaneGeometry(60, breite), kanteM); k.rotation.x = -Math.PI / 2; k.userData.ab = ab; szene.add(k); return k; });
    /* Pfützen im Watt (bei Flut unter Wasser) */
    const pfuetzeM = H.farbe(winter ? '#9ab4c0' : '#7cc8d8', .1), pg = new T.CircleGeometry(1, 20);
    [[-1.7, -2.4, .7, .35], [1.0, -3.3, .9, .4], [2.3, -2.2, .5, .3], [-.2, -4.2, .8, .3], [-2.1, -4.0, .6, .25]].forEach(([x, zz, a, b]) => { const p = H.netz(pg, pfuetzeM, x, hoehe(x, zz) + .02, zz, false); p.rotation.x = -Math.PI / 2; p.scale.set(a, b, 1); szene.add(p); });
    /* Steg links auf Holzpfählen, Buhne rechts */
    const holz = H.farbe('#a8784a', .85), holz2 = H.farbe('#94683e', .85), pfahl = H.farbe('#6e4a2e', .9), brettG = new T.BoxGeometry(1.3, .06, .26), pfahlG = new T.CylinderGeometry(.08, .08, 1, 8);
    for(let i = 0; i < 46; i++) szene.add(H.netz(brettG, i % 2 ? holz : holz2, -3.0, .48, -.2 - i * .3));
    for(let i = 0; i < 8; i++){ const zz = -.6 - i * 1.8; [-3.55, -2.45].forEach(x => { const unten = hoehe(x, zz) - .4; wasTeil(H, pfahlG, pfahl, x, (unten + .62) / 2, zz, 1, .62 - unten, 1, szene); }); }
    wasTeil(H, pfahlG, pfahl, -2.4, 1.05, -4.5, .9, 1.2, .9, szene);
    const ring = wasRing(H); ring.scale.setScalar(.7); ring.position.set(-2.32, .62, -4.42); ring.rotation.y = -.3; szene.add(ring);
    const laterneM = H.farbe('#fff2c0', .4, { emissive: new T.Color('#ffd070'), emissiveIntensity: nacht ? 1.6 : .15 }); laterneM.name = 'fenster';
    wasTeil(H, pfahlG, H.farbe('#3a3e46', .5), -2.4, 1.1, -.4, .35, 1.2, .35, szene); szene.add(H.netz(new T.BoxGeometry(.18, .24, .18), laterneM, -2.4, 1.8, -.4)); szene.add(H.netz(new T.ConeGeometry(.16, .12, 4), H.farbe('#3a3e46', .5), -2.4, 1.98, -.4));
    for(let i = 0; i < 30; i++){ const x = 3.3 + (i % 2) * .16, zz = -1.4 - i * .45, b = hoehe(x, zz); wasTeil(H, pfahlG, pfahl, x, b + .08, zz, .9, .66, .9, szene); }
    /* Dünen mit Strandhafer */
    const haferM = H.farbe(winter ? '#c8bc96' : o.jahreszeit === 'herbst' ? '#c0a85a' : '#9cb050', .8), haferG = new T.ConeGeometry(.018, 1, 4);
    [[-6.2, -.4], [-5.2, 1.2], [-6.6, 1.6], [-4.4, 5.2], [-4.9, 6.2], [3.15, 1.0], [6.4, .2], [5.9, 1.9], [7, -.8], [5, 5.4], [-8.5, 2.6], [-5.6, -1.8], [6.2, -1.9]].forEach(([x, zz]) => {
      for(let i = 0; i < 10; i++){ const sx = x + (H.zufall() - .5) * .8, sz = zz + (H.zufall() - .5) * .6, h = .5 + H.zufall() * .4, b = H.netz(haferG, haferM, sx, hoehe(sx, sz) + h / 2 - .03, sz); b.scale.y = h; b.rotation.set((H.zufall() - .5) * .5, 0, (H.zufall() - .5) * .6); szene.add(b); } });
    /* Strandkorb, Sonnenschirm mit Handtuch, Sandburg mit Eimer */
    const korb = wasStrandkorb(H); korb.position.set(2.65, hoehe(2.65, -.7), -.7); korb.rotation.y = -.35; szene.add(korb);
    const schirm = wasSchirm(H, winter); schirm.position.set(-1.95, hoehe(-1.95, .15) - .05, .15); schirm.rotation.z = .06; szene.add(schirm);
    if(!winter){ const tt = H.leinwand(128, 256, (g, b, h) => { const f = ['#f45a8a', '#ffd84a', '#5ac8e8']; for(let i = 0; i < 9; i++){ g.fillStyle = f[i % 3]; g.fillRect(0, i * h / 9, b, h / 9 + 1); } });
      const tm = H.farbe('#ffffff', .9, { map: tt }); tm.userData.bildBehalten = true; const tuch = H.netz(new T.PlaneGeometry(.8, 1.7), tm, -2.55, hoehe(-2.55, .9) + .025, .9, false); tuch.rotation.set(-Math.PI / 2, 0, .4); szene.add(tuch); }
    const burg = wasSandburg(H, winter); burg.position.set(-.35, hoehe(-.35, 1.35), 1.35); burg.rotation.y = .2; szene.add(burg);
    const eimer = dingEimer(H); eimer.scale.setScalar(.75); eimer.position.set(-1.0, hoehe(-1.0, 1.6), 1.6); szene.add(eimer);
    /* Muscheln und Seesterne im Sand */
    const sch1 = wasRippen(H, '#fff0e0', '#f0c0a0'), sch2 = wasRippen(H, '#ffe0f0', '#e8a0c8');
    [[.8, 3.9, .1, sch1], [-.6, 4.4, .08, sch2], [1.6, 2.1, .09, sch2], [-1.5, -2.7, .1, sch1], [1.3, -2.8, .08, sch2], [.2, 2.6, .07, sch1]].forEach(([x, zz, r, m], i) => { const s = wasSchale(H, m, r); s.position.set(x, hoehe(x, zz) + .01, zz); s.rotation.y = i * 1.4; szene.add(s); });
    [[.3, -2.6, '#ff7a2a', .15], [-1.9, 3.5, '#e8502a', .13]].forEach(([x, zz, f, r]) => { const s = wasSeestern(H, f, r); s.position.set(x, hoehe(x, zz) + .005, zz); s.rotation.y = x; szene.add(s); });
    /* Leuchtturm auf einer Landzunge in der Ferne */
    const landM = H.farbe(winter ? '#dfe6ec' : '#7a9a5a', .95); wasTeil(H, G.kug, landM, 26, -2.5, -78, 14, 4, 8, szene, false);
    const lt = new T.Group(); lt.position.set(22, 1.1, -72); szene.add(lt);
    const streifen = H.leinwand(64, 256, (g, b, h) => { for(let i = 0; i < 6; i++){ g.fillStyle = i % 2 ? '#ffffff' : '#d83a2a'; g.fillRect(0, i * h / 6, b, h / 6 + 1); } });
    const ltM = H.farbe('#ffffff', .7, { map: streifen }); ltM.userData.bildBehalten = true;
    lt.add(H.netz(new T.CylinderGeometry(.9, 1.35, 9, 20), ltM, 0, 4.5, 0));
    lt.add(H.netz(new T.CylinderGeometry(1.3, 1.3, .2, 20), H.farbe('#2a2e36', .6), 0, 9.1, 0));
    const lampeM = H.farbe('#fff4c8', .3, { emissive: new T.Color('#ffe9a0'), emissiveIntensity: nacht ? 1.8 : .2 }); lampeM.name = 'fenster';
    lt.add(H.netz(new T.CylinderGeometry(.72, .72, 1.2, 16), lampeM, 0, 9.8, 0)); lt.add(H.netz(new T.ConeGeometry(.95, .9, 16), H.farbe('#c8302a', .6), 0, 10.85, 0));
    const ltFels = H.farbe(winter ? '#c8ccd2' : '#7a7a82', .9); [[-2, -.3, 1.6], [1.8, .2, 1.3], [.4, -.4, 1.9]].forEach(([x, zz, r]) => wasTeil(H, wasFelsGeo(T, r), ltFels, x, -.3, zz + 1.2, 1, .6, 1, lt));
    if(nacht){ const kegelM = new T.MeshBasicMaterial({ color: '#ffe48a', transparent: true, opacity: .1, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false }); ohne(kegelM);
      const k = new T.Mesh(new T.ConeGeometry(2.4, 30, 16, 1, true), kegelM); k.rotation.z = -Math.PI / 2; k.position.set(-15, 9.8, 0); lt.add(k); }
    /* Möwen und Wolken (nicht nachts) */
    if(!nacht){ const moeweM = H.farbe('#454a54', .7), flG = new T.BoxGeometry(.5, .04, .14);
      [[-4, 6.5, -12], [-2.6, 7.2, -14], [3.2, 6, -10], [5, 7.5, -16], [.8, 8.4, -20]].forEach(([x, y, zz], i) => { const m = new T.Group(); m.position.set(x, y, zz); [-1, 1].forEach(s => { const f = H.netz(flG, moeweM, s * .23, 0, 0, false); f.rotation.z = s * (.35 + (i % 2) * .2); m.add(f); }); m.scale.setScalar(1.3); szene.add(m); });
      const wolkeM = H.farbe(winter ? '#c4cad2' : '#ffffff', .9, { fog: false }); ohne(wolkeM);
      [[-22, 22, -85], [12, 27, -95], [38, 20, -75]].forEach(([x, y, zz]) => [[0, 0, 6], [5, -1, 4.5], [-5, -1.2, 4], [2, 2.5, 4]].forEach(([dx, dy, r]) => wasTeil(H, G.kug, wolkeM, x + dx, y + dy, zz, r, r * .55, r * .6, szene, false))); }
    /* Lasche: Flut. v = 0 Ebbe (Watt mit Pfützen), v = 1 Flut (Wasser bis kurz vor Platz 1) */
    z.aktion = v => { const y = -.46 + .29 * v, ufer = 1 + y / .08; meer.position.y = y; kanten.forEach((k, i) => k.position.set(Math.sin(v * 9 + i * 2) * .4, y + .035 + i * .004, ufer + k.userData.ab)); };
    z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y === undefined ? hoehe(x, zz) : y, z: zz, dreh: dreh || 0 }; };
    P(1, .3, -.7, 0); P(2, -3.0, -3.0, .35, .51); P(3, 0, 3.4, 0); P(4, -1.3, 2.9, .3); P(5, 1.4, 2.9, -.3);
    P(6, 1.75, .35, -.4); P(7, -1.45, .55, .3); P(8, .5, 1.6, -.1); P(9, 2.25, 1.65, -.4); P(10, -.7, -3.4, .1);
    return z; }
};

/* ===================== BÜHNEN: WOHNZIMMER UND SCHLAFSAAL =====================
   Wohnzimmer: Sofa, Sessel, Couchtisch, Kaminofen mit Holzstapel, großes Fenster (Regen und Schnee auf der Scheibe),
   Wohnungstür mit Garderobe, Bücherregal, Stehlampe, Teppich, Pflanzen, Bilder, runder Esstisch mit Stühlen.
   Schlafsaal: Zimmer im Klassenlager mit zwei Etagenbetten, Koffern, Rucksäcken, Tisch, Schrank, Fenster mit Mond und Deckenlampe.
   Hilfsfunktionen beginnen mit whn. */
function whnStoff(H, tex){ return new H.T.MeshLambertMaterial({ map: tex }); }
function whnOhne(m){ m.userData.ohneUmriss = true; m.userData.outlineParameters = { visible: false }; return m; }
/* Material, das bei der Lasche heller wird: nach dem Zeichentrick-Umbau immer das aktuelle Material am Netz ändern */
function whnLeuchtStaerke(netze, wert){ netze.forEach(n => { const m = n.material; if(m && m.emissiveIntensity !== undefined) m.emissiveIntensity = wert; }); }
function whnKaro(H, f1, f2, n){ return H.leinwand(128, 128, (g, b, h) => { g.fillStyle = f1; g.fillRect(0, 0, b, h); g.fillStyle = f2; g.globalAlpha = .55;
  for(let i = 0; i < n; i++){ g.fillRect(i * b / n, 0, b / n / 2, h); g.fillRect(0, i * h / n, b, h / n / 2); } g.globalAlpha = 1; }); }

/* ---------- Sofa und Sessel ---------- */
function whnPolster(H, farbe, n, kissen){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = H.farbe(farbe, .95), dunkel = H.farbe('#5a3a22', .7);
  const w = .7 * n + .4; const c = new T.Color(farbe).multiplyScalar(1.12), hell = H.farbe('#' + c.getHexString(), .95);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.CylinderGeometry(.03, .025, .1, 8), dunkel, sx * (w / 2 - .08), .05, sz * .36)));
  g.add(H.netz(new T.BoxGeometry(w, .22, .9), m, 0, .2, 0));
  for(let i = 0; i < n; i++){ const x = -w / 2 + .2 + .35 + i * .7; g.add(H.netz(new T.BoxGeometry(.68, .15, .68), hell, x, .385, .08));
    const r = H.netz(new T.BoxGeometry(.64, .44, .14), hell, x, .66, -.24); r.rotation.x = -.14; g.add(r); }
  g.add(H.netz(new T.BoxGeometry(w - .36, .5, .2), m, 0, .6, -.35));
  [-1, 1].forEach(s => { g.add(H.netz(new T.BoxGeometry(.2, .4, .9), m, s * (w / 2 - .1), .45, 0));
    const rolle = H.netz(new T.CylinderGeometry(.1, .1, .9, 16), m, s * (w / 2 - .1), .65, 0); rolle.rotation.x = Math.PI / 2; g.add(rolle); });
  (kissen || []).forEach((k, i) => { const x = i === 0 ? -w / 2 + .45 : w / 2 - .45, ki = kugel(.17, H.farbe(k, .9), x, .6, -.12, 1.1, 1, .45); ki.rotation.z = i ? -.25 : .25; g.add(ki); });
  return g; }
function whnSofa(H, farbe){ return whnPolster(H, farbe || '#3a8a9a', 3, ['#f4cf3a', '#e86a5a']); }
function whnSessel(H, farbe){ const g = whnPolster(H, farbe || '#e0a030', 1, []); const { kugel } = tierHilfen(H);
  const decke = H.netz(new H.T.BoxGeometry(.5, .5, .04), whnStoff(H, whnKaro(H, '#c8402a', '#ffffff', 4)), .2, .62, -.33); decke.rotation.set(-.14, 0, .1); g.add(decke);
  g.add(kugel(.15, H.farbe('#3a7ac8', .9), -.15, .58, -.1, 1.1, 1, .45)); return g; }

/* ---------- Kaminofen mit Feuer ---------- */
function whnOfen(H, rohrH){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), eisen = H.farbe('#3a3e46', .55, { metalness: .3 }), dunkel = H.farbe('#24262c', .6), innen = H.farbe('#1a1214', .9);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.CylinderGeometry(.03, .04, .18, 8), dunkel, sx * .24, .09, sz * .18)));
  g.add(H.netz(new T.BoxGeometry(.64, .05, .5), dunkel, 0, .2, 0));
  g.add(H.netz(new T.BoxGeometry(.34, .14, .45), eisen, 0, .29, 0));
  g.add(H.netz(new T.BoxGeometry(.34, .26, .45), eisen, 0, .85, 0));
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.15, .76, .45), eisen, s * .245, .6, 0)));
  g.add(H.netz(new T.BoxGeometry(.34, .36, .1), innen, 0, .54, -.17));
  g.add(H.netz(new T.BoxGeometry(.34, .02, .35), innen, 0, .37, -.03));
  const gold = H.farbe('#d8a040', .3, { metalness: .6 });
  [[0, .73, .38, .03], [0, .355, .38, .03]].forEach(([x, y, b, h]) => g.add(H.netz(new T.BoxGeometry(b, h, .03), gold, x, y, .23)));
  [-1, 1].forEach(s => g.add(H.netz(new T.BoxGeometry(.03, .4, .03), gold, s * .18, .54, .23)));
  g.add(H.netz(new T.CylinderGeometry(.015, .015, .2, 8), gold, .27, .55, .25));
  g.add(H.netz(new T.BoxGeometry(.7, .04, .54), dunkel, 0, 1.0, 0));
  g.add(H.netz(new T.CylinderGeometry(.075, .075, rohrH || .8, 16), eisen, 0, 1.0 + (rohrH || .8) / 2, -.05));
  if(!rohrH) g.add(H.netz(new T.CylinderGeometry(.1, .09, .05, 16), dunkel, 0, 1.82, -.05));
  /* Holzscheite im Feuerraum */
  const holz = H.farbe('#7a4a2a', .9); [[-.07, .2], [.07, -.2]].forEach(([x, r]) => { const sch = H.netz(new T.CylinderGeometry(.035, .035, .26, 8), holz, x, .41, -.02); sch.rotation.set(0, r, Math.PI / 2); g.add(sch); });
  /* Flammen und Glut */
  const flammen = new T.Group(); flammen.position.set(0, .4, .02); g.add(flammen); const leucht = [];
  [['#f0400a', '#b02000', .075, .24, 0, 0], ['#ff8a1a', '#c04a00', .055, .19, -.07, .02], ['#ff8a1a', '#c04a00', .055, .17, .07, .02], ['#ffd040', '#b07a00', .035, .12, 0, .05]].forEach(([c, e, r, h, x, zz]) => {
    const f = H.netz(new T.ConeGeometry(r, h, 10), H.farbe(c, .5, { emissive: e, emissiveIntensity: 1 }), x, h / 2, zz, false); flammen.add(f); leucht.push(f); });
  const glut = []; for(let i = 0; i < 5; i++){ const k = kugel(.022, H.farbe('#ff6a2a', .6, { emissive: '#ff4a10', emissiveIntensity: .8 }), -.12 + i * .06, .385, .06 - (i % 2) * .05); g.add(k); glut.push(k); }
  const licht = new T.PointLight('#ff9a40', 0, 4.5); licht.position.set(0, .6, .45); g.add(licht);
  g.userData.feuer = v => { flammen.visible = v > .04; flammen.scale.set(.6 + .6 * v, .3 + 1.1 * v, .6 + .6 * v); whnLeuchtStaerke(leucht, .45 + .55 * v); whnLeuchtStaerke(glut, .4 + .6 * v); licht.intensity = 2.4 * v; };
  g.userData.feuer(0); return g; }
function whnHolzstapel(H, reihen, n){ const T = H.T, g = new T.Group(), rinde = H.farbe('#6a4428', .95), schnitt = H.farbe('#e0b878', .8), geo = new T.CylinderGeometry(.075, .075, .42, 10);
  for(let r = 0; r < reihen; r++) for(let i = 0; i < n - (r % 2); i++){ const s = new T.Mesh(geo, [rinde, schnitt, schnitt]); s.castShadow = true; s.receiveShadow = true;
    s.rotation.x = Math.PI / 2; s.position.set(-(n - 1) * .075 + i * .15 + (r % 2) * .075, .075 + r * .13, (H.zufall() - .5) * .04); g.add(s); }
  return g; }

/* ---------- Tür mit Flur dahinter (Drehpunkt an der Angel) ---------- */
function whnTuer(H, s, x, wz, farbe, flur){ const T = H.T, weiss = H.farbe('#ffffff', .6);
  const ftex = H.leinwand(128, 256, (g, b, h) => { g.fillStyle = flur || '#e8d8b8'; g.fillRect(0, 0, b, h); g.fillStyle = '#b89a6a'; g.fillRect(0, h * .78, b, h * .22);
    g.fillStyle = 'rgba(0,0,0,.12)'; for(let i = 0; i < 5; i++) g.fillRect(b * .55, h * .78 - i * 18, b * .45, 4); g.fillStyle = '#7a5a3a'; g.fillRect(b * .5, h * .35, 6, h * .43); });
  s.add(H.netz(new T.PlaneGeometry(.92, 2.08), whnStoff(H, ftex), x, 1.04, wz + .006, false));
  [-1, 1].forEach(sg => s.add(H.netz(new T.BoxGeometry(.08, 2.16, .08), weiss, x + sg * .5, 1.08, wz + .04, false)));
  s.add(H.netz(new T.BoxGeometry(1.08, .08, .08), weiss, x, 2.12, wz + .04, false));
  const tuer = new T.Group(); tuer.position.set(x - .46, 0, wz + .05); s.add(tuer); const m = H.farbe(farbe, .6), hell = H.farbe(farbe, .5);
  tuer.add(H.netz(new T.BoxGeometry(.92, 2.06, .05), m, .46, 1.03, 0));
  [[1.45, .7], [.55, .7]].forEach(([y, hh]) => tuer.add(H.netz(new T.BoxGeometry(.6, hh, .02), hell, .46, y, .03)));
  const metall = H.farbe('#c8ccd2', .3, { metalness: .6 }); tuer.add(H.netz(new T.BoxGeometry(.14, .03, .05), metall, .8, 1.0, .06)); tuer.add(H.netz(new T.CylinderGeometry(.02, .02, .03, 10), metall, .46, 1.6, .035).rotateX(Math.PI / 2));
  return tuer; }

/* ---------- Fenster: Regen, Schnee, Mond (vor dem Himmel, hinter dem Rahmen) ---------- */
function whnFensterWetter(H, s, o, x, y, b, h, wz){ const T = H.T, regen = o.wetter === 'regen' || o.wetter === 'sturm', schnee = o.wetter === 'schnee' || o.wetter === 'sturm', zeit = o.zeit || 'tag';
  if(regen || schnee) s.traverse(k => { if(k.isMesh && k.material && k.material.name === 'himmel'){ k.material.map = null; k.material.color.set(zeit === 'nacht' ? '#1c2238' : zeit === 'abend' ? '#5a6078' : (regen ? '#8e9aa8' : '#c4ccd8')); k.material.needsUpdate = true; } });
  const zz = wz + .02, zf = H.zufall;
  if(regen){ const m = whnOhne(new T.MeshBasicMaterial({ color: '#eef8ff', transparent: true, opacity: .8, depthWrite: false })), geo = new T.PlaneGeometry(.014, 1), tg = new T.CircleGeometry(.02, 8);
    for(let i = 0; i < 46; i++){ const l = .08 + zf() * .26, st = whnOhne(new T.Mesh(geo, m)); st.scale.y = l; st.position.set(x - b / 2 + .05 + zf() * (b - .1), y - h / 2 + l / 2 + .03 + zf() * (h - l - .06), zz); st.rotation.z = o.wetter === 'sturm' ? .55 : .04; s.add(st); }
    for(let i = 0; i < 34; i++){ const t = whnOhne(new T.Mesh(tg, m)); t.position.set(x - b / 2 + .04 + zf() * (b - .08), y - h / 2 + .04 + zf() * (h - .08), zz + .002); t.scale.y = 1.3; s.add(t); } }
  if(schnee){ const m = whnOhne(new T.MeshBasicMaterial({ color: '#ffffff' })), fg = new T.CircleGeometry(.024, 8);
    for(let i = 0; i < 60; i++){ const f = whnOhne(new T.Mesh(fg, m)); f.position.set(x - b / 2 + .03 + zf() * (b - .06), y - h / 2 + .03 + zf() * (h - .06), zz + .004); f.scale.setScalar(.6 + zf() * .9); s.add(f); }
    const wall = H.farbe('#ffffff', .9); for(let i = 0; i < 7; i++){ const k = H.netz(new T.SphereGeometry(.12, 12, 8), wall, x - b / 2 + .12 + i * (b - .24) / 6, y - h / 2 + .01, wz + .03, false); k.scale.set(1.4, .5, .15); s.add(k); } }
  if(zeit === 'nacht' && !regen && !schnee){ const mond = H.netz(new T.CircleGeometry(.14, 24), H.leuchtend('#fff3c0'), x + b * .28, y + h * .25, zz, false); s.add(mond);
    s.add(H.netz(new T.CircleGeometry(.12, 24), H.leuchtend('#18204a'), x + b * .28 + .07, y + h * .25 + .04, zz + .001, false));
    const sm = H.leuchtend('#ffffff'), sg = new T.CircleGeometry(.014, 6); for(let i = 0; i < 16; i++) s.add(H.netz(sg, sm, x - b / 2 + .05 + zf() * (b - .1), y - h / 2 + .05 + zf() * (h - .1), zz, false)); } }
function whnVorhang(H, farbe, hoehe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe, .95), geo = new T.CylinderGeometry(.06, .085, hoehe, 12);
  for(let i = 0; i < 4; i++) g.add(H.netz(geo, m, i * .1, -hoehe / 2, (i % 2) * .03)); return g; }

/* ---------- Bilder ---------- */
function whnBildBerge(g, b, h){ g.fillStyle = '#bfe4f8'; g.fillRect(0, 0, b, h); g.fillStyle = '#ffd040'; g.beginPath(); g.arc(b * .78, h * .25, h * .1, 0, Math.PI * 2); g.fill();
  [['#7a8ab0', .3, .25], ['#5a6a98', .68, .32]].forEach(([c, x, t]) => { g.fillStyle = c; g.beginPath(); g.moveTo(b * (x - .4), h * .8); g.lineTo(b * x, h * t); g.lineTo(b * (x + .4), h * .8); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(b * (x - .09), h * (t + .14)); g.lineTo(b * x, h * t); g.lineTo(b * (x + .09), h * (t + .14)); g.fill(); });
  g.fillStyle = '#6ab84a'; g.fillRect(0, h * .75, b, h * .25); }
function whnBildBlume(g, b, h){ g.fillStyle = '#fff4dc'; g.fillRect(0, 0, b, h); g.strokeStyle = '#3a8a3a'; g.lineWidth = 8; g.beginPath(); g.moveTo(b / 2, h * .95); g.lineTo(b / 2, h * .45); g.stroke();
  g.fillStyle = '#e8507a'; for(let i = 0; i < 6; i++){ const a = i * Math.PI / 3; g.beginPath(); g.arc(b / 2 + Math.cos(a) * b * .14, h * .35 + Math.sin(a) * b * .14, b * .1, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#f4c020'; g.beginPath(); g.arc(b / 2, h * .35, b * .09, 0, Math.PI * 2); g.fill(); }
function whnBildHaus(g, b, h){ g.fillStyle = '#ffffff'; g.fillRect(0, 0, b, h); g.fillStyle = '#7ec850'; g.fillRect(0, h * .78, b, h * .22);
  g.fillStyle = '#f4a040'; g.fillRect(b * .3, h * .45, b * .4, h * .33); g.fillStyle = '#d8402a'; g.beginPath(); g.moveTo(b * .24, h * .47); g.lineTo(b * .5, h * .22); g.lineTo(b * .76, h * .47); g.fill();
  g.fillStyle = '#3a7ac8'; g.fillRect(b * .44, h * .6, b * .12, h * .18); g.fillStyle = '#ffd030'; g.beginPath(); g.arc(b * .15, h * .15, h * .08, 0, Math.PI * 2); g.fill(); }

/* ---------- Möbel und Kleinkram ---------- */
function whnStuhl(H, farbe, polster){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#b07a42', .7);
  g.add(H.netz(new T.BoxGeometry(.42, .05, .42), m, 0, .45, 0)); if(polster) g.add(H.netz(new T.BoxGeometry(.38, .04, .38), H.farbe(polster, .9), 0, .49, .01));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => g.add(H.netz(new T.BoxGeometry(.04, .45, .04), m, sx * .18, .225, sz * .18)));
  [-1, 1].forEach(sx => g.add(H.netz(new T.BoxGeometry(.04, .48, .04), m, sx * .18, .69, -.19)));
  [.66, .84].forEach(y => g.add(H.netz(new T.BoxGeometry(.4, .07, .03), m, 0, y, -.19))); return g; }
function whnTischRund(H, r, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#c89058', .6);
  g.add(H.netz(new T.CylinderGeometry(r, r, .05, 32), m, 0, .745, 0)); g.add(H.netz(new T.CylinderGeometry(.06, .08, .72, 12), m, 0, .37, 0));
  g.add(H.netz(new T.CylinderGeometry(.3, .32, .04, 20), m, 0, .02, 0)); return g; }
function whnStehlampe(H, zeit){ const T = H.T, g = new T.Group(), messing = H.farbe('#c89a40', .35, { metalness: .5 });
  g.add(H.netz(new T.CylinderGeometry(.16, .18, .04, 20), messing, 0, .02, 0)); g.add(H.netz(new T.CylinderGeometry(.018, .018, 1.5, 8), messing, 0, .77, 0));
  g.add(H.netz(new T.CylinderGeometry(.18, .26, .32, 20, 1, true), H.farbe('#f4dca0', .9, { side: T.DoubleSide, emissive: '#ffcf70', emissiveIntensity: zeit === 'nacht' || zeit === 'abend' ? .35 : .05 }), 0, 1.6, 0));
  const lm = H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: zeit === 'abend' || zeit === 'nacht' ? 1.4 : .25 }); lm.name = 'fenster';
  g.add(H.netz(new T.SphereGeometry(.07, 12, 10), lm, 0, 1.52, 0, false)); return g; }
function whnJacke(H, farbe, kapuze){ const T = H.T, g = new T.Group(), m = H.farbe(farbe, .85), { kugel } = tierHilfen(H);
  g.add(H.netz(new T.CylinderGeometry(.13, .2, .7, 12), m, 0, -.42, 0)); g.children[0].scale.z = .45;
  [-1, 1].forEach(s => { const a = H.netz(new T.CylinderGeometry(.05, .055, .55, 8), m, s * .17, -.42, 0); a.rotation.z = s * .12; g.add(a); });
  if(kapuze) g.add(kugel(.11, m, 0, -.06, -.03, 1, .9, .7)); g.add(H.netz(new T.BoxGeometry(.02, .6, .01), H.farbe('#ffffff', .6), 0, -.45, .06)); return g; }

/* ---------- Teile ---------- */
function whnVase(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const prof = [[.001, 0], [.09, 0], [.13, .1], [.12, .22], [.07, .32], [.08, .36], [.001, .36]].map(([x, y]) => new T.Vector2(x, y));
  g.add(H.netz(new T.LatheGeometry(prof, 24), H.farbe('#3a7ac8', .3), 0, 0, 0)); g.add(H.netz(new T.TorusGeometry(.12, .012, 6, 24), H.farbe('#f4f4f4', .4), 0, .14, 0).rotateX(Math.PI / 2));
  const stiel = H.farbe('#3a8a3a', .7), blatt = H.farbe('#4aa84a', .7), mitte = H.farbe('#f4c020', .5), stg = new T.CylinderGeometry(.008, .008, 1, 6);
  const F = ['#e0402a', '#f4cf3a', '#e86aa0', '#8a4ab8', '#ffffff', '#f08a2a', '#3a8ad8', '#e0402a', '#f4cf3a'];
  F.forEach((c, i) => { const a = i / F.length * Math.PI * 2 + i * .3, w = i === 0 ? 0 : .12 + (i % 3) * .05, l = .25 + (i % 4) * .05;
    const kx = Math.sin(a) * w * l * 1.6, kz = Math.cos(a) * w * l * 1.6, ky = .34 + l;
    const st = H.netz(stg, stiel, kx / 2, .34 + l / 2, kz / 2); st.scale.y = Math.hypot(kx, l, kz); st.lookAt(kx * 1.5, .34 + l * 1.5, kz * 1.5); st.rotateX(Math.PI / 2); g.add(st);
    const fm = H.farbe(c, .7); for(let k = 0; k < 5; k++){ const b = k / 5 * Math.PI * 2; g.add(kugel(.03, fm, kx + Math.cos(b) * .032, ky, kz + Math.sin(b) * .032, 1, .5, 1)); }
    g.add(kugel(.022, mitte, kx, ky + .01, kz));
    if(i % 3 === 1) g.add(kugel(.03, blatt, kx * .6 + .02, .34 + l * .5, kz * .6, 1.6, .35, .8)); });
  return g; }
function whnBecher(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), m = H.farbe('#e0402a', .4), weiss = H.farbe('#ffffff', .5);
  g.add(H.netz(new T.CylinderGeometry(.055, .05, .11, 20), m, 0, .055, 0));
  g.add(H.netz(new T.CylinderGeometry(.048, .048, .005, 20), H.farbe('#6a3a1e', .5), 0, .1, 0, false));
  const henkel = H.netz(new T.TorusGeometry(.03, .01, 6, 14), m, .06, .055, 0); g.add(henkel);
  [-1, 1].forEach(s => g.add(kugel(.012, weiss, s * .025, .07, .052, 1, 1, .3))); g.add(kugel(.014, weiss, 0, .045, .054, 1, 1, .3));
  const dampf = whnOhne(new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .65, depthWrite: false }));
  [[0, .15, .025], [.015, .2, .02], [-.01, .25, .016]].forEach(([x, y, r]) => { const d = new T.Mesh(new T.SphereGeometry(r, 10, 8), dampf); d.position.set(x, y, 0); whnOhne(d); g.add(d); });
  g.scale.setScalar(1.6); return g; }
function whnHundekorb(H){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H);
  const tex = H.leinwand(256, 64, (x, b, h) => { x.fillStyle = '#c8904a'; x.fillRect(0, 0, b, h); x.fillStyle = '#9a6a32'; for(let i = 0; i < 16; i++) for(let k = 0; k < 4; k++) if((i + k) % 2) x.fillRect(i * 16, k * 16, 16, 16); });
  tex.wrapS = T.RepeatWrapping; tex.repeat.set(3, 1); const korb = whnStoff(H, tex); korb.side = T.DoubleSide;
  const wand = H.netz(new T.CylinderGeometry(.42, .36, .24, 28, 1, true), korb, 0, .12, 0); wand.scale.z = .75; g.add(wand);
  const boden = H.netz(new T.CylinderGeometry(.36, .36, .03, 28), H.farbe('#9a6a32', .9), 0, .015, 0); boden.scale.z = .75; g.add(boden);
  const rand = H.netz(new T.TorusGeometry(.42, .035, 8, 28), H.farbe('#b07a3a', .9), 0, .24, 0); rand.rotation.x = Math.PI / 2; rand.scale.y = .75; g.add(rand);
  g.add(kugel(.33, whnStoff(H, whnKaro(H, '#e0402a', '#ffffff', 4)), 0, .1, 0, 1, .22, .72));
  g.add(kugel(.08, H.farbe('#f4cf3a', .9), .18, .16, .1, 1, .5, 1)); return g; }
function whnKnochen(H){ const T = H.T, g = new T.Group(), m = H.farbe('#f4ead6', .7), { kugel } = tierHilfen(H);
  const st = H.netz(new T.CylinderGeometry(.035, .035, .3, 12), m, 0, .05, 0); st.rotation.z = Math.PI / 2; g.add(st);
  [-1, 1].forEach(sx => [-1, 1].forEach(sz => g.add(kugel(.05, m, sx * .16, .05, sz * .04)))); g.rotation.y = .3; const a = new T.Group(); a.add(g); return a; }
function whnSchirm(H){ const T = H.T, a = new T.Group(), g = new T.Group(); a.add(g); g.rotation.x = 1.01;
  const F = ['#e0402a', '#f4cf3a', '#3a8ad8', '#4aa84a', '#e86aa0', '#f08a2a', '#8a4ab8', '#2ab0c0'];
  F.forEach((c, i) => g.add(H.netz(new T.CylinderGeometry(0, .5, .22, 1, 1, true, i * Math.PI / 4, Math.PI / 4), H.farbe(c, .6, { side: T.DoubleSide }), 0, .89, 0)));
  const stab = H.farbe('#3a3a3a', .4, { metalness: .4 }); g.add(H.netz(new T.CylinderGeometry(.012, .012, 1.0, 6), stab, 0, .5, 0));
  g.add(H.netz(new T.SphereGeometry(.025, 8, 6), stab, 0, 1.02, 0));
  const griff = H.netz(new T.TorusGeometry(.05, .016, 6, 14, Math.PI), H.farbe('#8a4a22', .6), .05, .02, 0); griff.rotation.z = Math.PI; g.add(griff); return a; }
function whnStiefel(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#f4c020', .35), sohle = H.farbe('#3a3a3a', .8), { kugel } = tierHilfen(H);
  [[-.09, 0, 0], [.1, .05, -.25]].forEach(([x, zz, r]) => { const s = new T.Group(); s.position.set(x, 0, zz); s.rotation.y = r; g.add(s);
    s.add(H.netz(new T.CylinderGeometry(.065, .06, .26, 14), m, 0, .19, -.02)); s.add(H.netz(new T.CylinderGeometry(.068, .068, .025, 14), m, 0, .32, -.02));
    s.add(kugel(.07, m, 0, .065, .06, .9, .75, 1.5)); s.add(H.netz(new T.BoxGeometry(.13, .025, .27), sohle, 0, .012, .03)); });
  return g; }
function whnTaschenlampe(H){ const T = H.T, g = new T.Group(), m = H.farbe('#2a6ac8', .4), schwarz = H.farbe('#2a2a2a', .5);
  const k = new T.Group(); k.position.y = .055; g.add(k);
  const leib = H.netz(new T.CylinderGeometry(.035, .035, .2, 14), m, 0, 0, 0); leib.rotation.z = Math.PI / 2; k.add(leib);
  const kopf = H.netz(new T.CylinderGeometry(.055, .038, .08, 16), schwarz, .14, 0, 0); kopf.rotation.z = Math.PI / 2; k.add(kopf);
  const glas = H.netz(new T.CircleGeometry(.048, 16), H.farbe('#fffbe0', .3, { emissive: '#fff0a0', emissiveIntensity: .1 }), .181, 0, 0, false); glas.rotation.y = Math.PI / 2; k.add(glas);
  k.add(H.netz(new T.BoxGeometry(.03, .015, .02), H.farbe('#e0402a', .5), -.02, .038, 0));
  const kegelM = whnOhne(new T.MeshBasicMaterial({ color: '#fff4a8', transparent: true, opacity: .32, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
  const kegel = new T.Mesh(new T.ConeGeometry(.42, 1.5, 24, 1, true), kegelM); kegel.rotation.z = Math.PI / 2; kegel.position.set(.18 + .75, 0, 0); whnOhne(kegel); k.add(kegel);
  const licht = new T.PointLight('#fff0a0', 0, 3); licht.position.set(.5, .1, 0); k.add(licht);
  g.userData.aktion = v => { kegel.visible = v > .03; kegel.scale.set(1, .3 + .7 * v, .3 + .7 * v); kegel.position.x = .18 + .75 * (.3 + .7 * v); kegelM.opacity = .32 * Math.min(1, v * 2); whnLeuchtStaerke([glas], .1 + 1.6 * v); licht.intensity = 1.5 * v; };
  g.userData.aktion(0); return g; }
function whnEtagenbett(H, unten, oben){ const T = H.T, g = new T.Group(), { kugel } = tierHilfen(H), holz = H.farbe('#c8904a', .7), latte = H.farbe('#a8703a', .8), matratze = H.farbe('#f4f0e6', .9), weiss = H.farbe('#ffffff', .9);
  const pg = new T.BoxGeometry(.08, 2.05, .08); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { g.add(H.netz(pg, holz, sx * .96, 1.025, sz * .44)); g.add(kugel(.05, holz, sx * .96, 2.07, sz * .44)); });
  [[.25, .24], [1.55, 1.49]].forEach(([y, by], i) => { [-1, 1].forEach(sz => g.add(H.netz(new T.BoxGeometry(1.92, .13, .05), holz, 0, y, sz * .44)));
    [-1, 1].forEach(sx => g.add(H.netz(new T.BoxGeometry(.05, i ? .28 : .42, .82), holz, sx * .96, y + (i ? .2 : .14), 0)));
    g.add(H.netz(new T.BoxGeometry(1.86, .03, .84), latte, 0, by, 0));
    g.add(H.netz(new T.BoxGeometry(1.86, .14, .82), matratze, 0, by + .085, 0));
    const decke = i ? oben : unten, mt = whnStoff(H, whnKaro(H, decke[0], decke[1], 4));
    g.add(H.netz(new T.BoxGeometry(1.36, .06, .86), mt, .22, by + .18, 0)); g.add(H.netz(new T.BoxGeometry(1.36, .3, .02), mt, .22, by + .05, .44, false));
    g.add(kugel(.2, weiss, -.68, by + .24, 0, .8, .4, 1.5)); });
  g.add(H.netz(new T.BoxGeometry(1.92, .07, .05), holz, 0, 1.94, -.44));
  g.add(H.netz(new T.BoxGeometry(1.3, .07, .05), holz, -.31, 1.94, .44)); g.add(H.netz(new T.BoxGeometry(.05, .3, .05), holz, .32, 1.8, .44));
  [.5, .88].forEach(x => g.add(H.netz(new T.BoxGeometry(.05, 2.0, .05), holz, x, 1.0, .5)));
  [.4, .78, 1.16, 1.54, 1.88].forEach(y => g.add(H.netz(new T.BoxGeometry(.38, .04, .04), latte, .69, y, .5)));
  return g; }
function whnKoffer(H, farbe){ const T = H.T, g = new T.Group(), m = H.farbe(farbe || '#e0402a', .45), dunkel = H.farbe('#2a2a2a', .6), grau = H.farbe('#9aa0a8', .3, { metalness: .5 });
  g.add(H.netz(new T.BoxGeometry(.44, .6, .26), m, 0, .37, 0));
  [-.12, 0, .12].forEach(x => g.add(H.netz(new T.BoxGeometry(.035, .58, .02), m, x, .37, .135)));
  [-1, 1].forEach(s => { const r = H.netz(new T.CylinderGeometry(.035, .035, .04, 12), dunkel, s * .16, .035, -.08); r.rotation.z = Math.PI / 2; g.add(r);
    g.add(H.netz(new T.CylinderGeometry(.012, .012, .3, 6), grau, s * .1, .8, -.1)); });
  g.add(H.netz(new T.BoxGeometry(.24, .035, .04), dunkel, 0, .95, -.1));
  g.add(H.netz(new T.BoxGeometry(.14, .03, .04), dunkel, 0, .68, 0));
  [['#f4cf3a', -.1, .52, .06], ['#4aa84a', .11, .3, .05], ['#3a8ad8', -.06, .2, .045]].forEach(([c, x, y, r]) => g.add(H.netz(new T.CircleGeometry(r, 16), H.farbe(c, .6), x, y, .147, false)));
  return g; }

TEILE.sofa = { art: 'ding', text: 'großes blaugrünes Sofa mit Kissen', bauen: H => whnSofa(H) };
TEILE.sessel = { art: 'ding', text: 'gemütlicher gelber Sessel mit Decke', bauen: H => whnSessel(H) };
TEILE.vase = { art: 'ding', text: 'große Vase mit bunten Blumen', bauen: H => whnVase(H) };
TEILE.kakaobecher = { art: 'ding', text: 'dampfende Tasse Kakao', bauen: H => whnBecher(H) };
TEILE.hundekorb = { art: 'ding', text: 'Hundekorb mit Kissen', bauen: H => whnHundekorb(H) };
TEILE.knochen = { art: 'ding', text: 'großer Hundeknochen', bauen: H => whnKnochen(H) };
TEILE.regenschirm = { art: 'ding', text: 'offener bunter Regenschirm', bauen: H => whnSchirm(H) };
TEILE.gummistiefel = { art: 'ding', text: 'Paar gelbe Gummistiefel', bauen: H => whnStiefel(H) };
TEILE.taschenlampe = { art: 'ding', text: 'Taschenlampe', aktion: 'Die Taschenlampe geht an', bauen: H => whnTaschenlampe(H) };
TEILE.kaminofen = { art: 'ding', text: 'Kaminofen aus Eisen', aktion: 'Das Feuer im Ofen geht an', bauen: H => { const g = whnOfen(H); g.userData.aktion = v => g.userData.feuer(v); return g; } };
TEILE.etagenbett = { art: 'ding', text: 'Etagenbett aus Holz mit bunter Bettwäsche', bauen: H => whnEtagenbett(H, ['#3a8ad8', '#ffffff'], ['#e0402a', '#f4cf3a']) };
TEILE.koffer = { art: 'ding', text: 'roter Rollkoffer', bauen: H => whnKoffer(H) };

/* ===================== BÜHNE: WOHNZIMMER ===================== */
BUEHNEN.wohnzimmer = {
  titel: 'Gemütliches Wohnzimmer mit Sofa, Kaminofen, großem Fenster, Wohnungstür und Esstisch',
  plaetze: { 1: 'auf dem Teppich in der Mitte', 2: 'am Kaminofen', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'an der Wohnungstür',
    7: 'am Esstisch', 8: 'auf dem Esstisch (nur für Dinge)', 9: 'auf dem Sofa (Figuren sitzen)', 10: 'auf dem Couchtisch (nur für Dinge)' },
  aktion: 'Das Feuer im Ofen geht an und wird größer', tuer: 'Die Wohnungstür geht auf',
  bauen(o){ const { H, T, z } = neueBuehne('wohnzimmer', o, { pos: [0, 1.65, 8.4], ziel: [0, 1.1, 0] }); const s = z.szene, { kugel } = tierHilfen(H), zeit = o.zeit || 'tag';
    s.children.filter(k => k.isPoints).forEach(k => s.remove(k));
    innenRaum(H, z, o, { b: 7, t: 7, h: 3.1, wand: '#f4e2c4', sockel: '#ffffff', boden: 'holz', bodenFarbe: '#c89060', lampen: [[2.3, -.15]], lampe: '#d8783a', rahmen: '#ffffff',
      fenster: [{ seite: 'hinten', x: -1.2, y: 1.95, b: 2.0, h: 1.5 }] });
    /* Tapete mit Streifen */
    const tap = H.leinwand(256, 256, (g, b, h) => { g.fillStyle = '#f4dcb4'; g.fillRect(0, 0, b, h); g.fillStyle = '#ecc898'; for(let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 26, h);
      g.fillStyle = '#e8a87a'; for(let i = 0; i < 4; i++) for(let k = 0; k < 4; k++){ g.beginPath(); g.arc(i * 64 + 45, k * 64 + 32, 5, 0, Math.PI * 2); g.fill(); } });
    tap.wrapS = tap.wrapT = T.RepeatWrapping; tap.repeat.set(6, 2.2); s.add(H.netz(new T.PlaneGeometry(7, 2.6), whnStoff(H, tap), 0, 1.8, -3.497, false));
    const tapS = tap.clone(); tapS.needsUpdate = true; tapS.repeat.set(10, 2.2); const tsm = whnStoff(H, tapS);
    [-1, 1].forEach(sg => { const w = H.netz(new T.PlaneGeometry(12.5, 2.6), tsm, sg * 3.497, 1.8, 2.75, false); w.rotation.y = -sg * Math.PI / 2; s.add(w); });
    whnFensterWetter(H, s, o, -1.2, 1.95, 2.0, 1.5, -3.49);
    s.add(H.netz(new T.CylinderGeometry(.025, .025, 2.9, 8), H.farbe('#8a5a2a', .5), -1.2, 2.82, -3.38, false).rotateZ(Math.PI / 2));
    const vl = whnVorhang(H, '#c8402a', 2.1); vl.position.set(-2.62, 2.82, -3.34); s.add(vl); const vr = whnVorhang(H, '#c8402a', 2.1); vr.position.set(-.08, 2.82, -3.34); s.add(vr);
    [-1.8, -.6].forEach((x, i) => { const p = dingPflanze(H); p.scale.setScalar(.55); p.position.set(x, 1.18, -3.36); s.add(p); if(i) p.children[0].material = H.farbe('#3a8ad8', .7); });
    /* Sofa unter dem Fenster, Couchtisch, Teppich */
    const tp = dingTeppich(H, 3.4, 2.5, '#b8402a', '#f4cf3a'); tp.position.set(-.9, 0, -1.45); s.add(tp);
    const so = whnSofa(H); so.position.set(-1.2, 0, -2.98); s.add(so);
    const ct = new T.Group(); ct.position.set(-1.0, 0, -1.65); s.add(ct); const ctH = H.farbe('#a8703a', .6);
    ct.add(H.netz(new T.BoxGeometry(1.1, .05, .6), ctH, 0, .42, 0)); ct.add(H.netz(new T.BoxGeometry(1.0, .03, .5), ctH, 0, .12, 0));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => ct.add(H.netz(new T.BoxGeometry(.05, .42, .05), ctH, sx * .5, .21, sz * .25)));
    [['#2a6ac8', -.25, .15], ['#e0a020', -.25, .19]].forEach(([c, x, y], i) => { const b = H.netz(new T.BoxGeometry(.28, .04, .2), H.farbe(c, .7), x, .465 + i * .04, .05); b.rotation.y = i * .3; ct.add(b); });
    ct.add(H.netz(new T.BoxGeometry(.36, .05, .26), H.farbe('#4aa84a', .8), .2, .16, 0));
    const schale = H.netz(new T.SphereGeometry(.12, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), H.farbe('#f4f4f4', .4, { side: T.DoubleSide }), .3, .56, -.05); ct.add(schale);
    [['#e0402a', .26, -.04], ['#f4cf3a', .34, -.08], ['#4aa84a', .33, .0]].forEach(([c, x, zz]) => ct.add(kugel(.045, H.farbe(c, .5), x, .5, zz)));
    /* Kaminofen in der Ecke links hinten, Holzstapel, Bild */
    const ofen = whnOfen(H, 2.0); ofen.position.set(-2.85, 0, -3.12); s.add(ofen);
    s.add(H.netz(new T.BoxGeometry(1.0, .03, .9), H.farbe('#8a8a8a', .6), -2.85, .015, -3.05, false));
    const hs = whnHolzstapel(H, 4, 6); hs.position.set(-3.27, 0, -1.65); hs.rotation.y = Math.PI / 2; s.add(hs);
    const korb = H.netz(new T.CylinderGeometry(.2, .17, .25, 16), H.farbe('#b07a3a', .9), -2.55, .125, -1.95); s.add(korb);
    const bl = dingBild(H, .55, .42, whnBildBerge); bl.position.set(-3.47, 1.9, -2.0); bl.rotation.y = Math.PI / 2; s.add(bl);
    /* Sessel links */
    const se = whnSessel(H); se.position.set(-2.65, 0, .45); se.rotation.y = .75; s.add(se);
    const bt = moebelTisch(H, .4, .4, .55, '#a8703a'); bt.position.set(-3.1, 0, -.55); s.add(bt);
    const kerze = new T.Group(); kerze.position.set(-3.1, .575, -.55); s.add(kerze); kerze.add(H.netz(new T.BoxGeometry(.18, .26, .14), H.farbe('#2a6ac8', .7), 0, .13, 0)); kerze.add(H.netz(new T.BoxGeometry(.2, .03, .15), H.farbe('#e0402a', .7), 0, .28, 0));
    /* Stehlampe, Schirmständer, Wohnungstür mit Fußmatte und Uhr */
    const sl = whnStehlampe(H, zeit); sl.position.set(.05, 0, -3.12); s.add(sl);
    const sst = new T.Group(); sst.position.set(.58, 0, -3.18); s.add(sst); sst.add(H.netz(new T.CylinderGeometry(.14, .13, .45, 16), H.farbe('#3a9a9a', .5), 0, .225, 0));
    [['#8a4ab8', -.04, .1], ['#e86aa0', .05, -.12]].forEach(([c, x, r]) => { const sc = H.netz(new T.ConeGeometry(.05, .7, 8), H.farbe(c, .6), x, .6, 0); sc.rotation.set(0, 0, Math.PI + r); sst.add(sc); sst.add(H.netz(new T.TorusGeometry(.04, .012, 6, 12, Math.PI), H.farbe('#5a3a22', .6), x - Math.sin(r) * .4, .96, 0).rotateZ(r)); });
    const tuer = whnTuer(H, s, 1.35, -3.5, '#7a4a2a', '#e8dcc0'); z.tueren = [{ o: tuer, auf: -1.45 }];
    s.add(H.netz(new T.BoxGeometry(.8, .02, .5), H.farbe('#8a6a3a', .95), 1.35, .01, -3.0, false));
    const uhr = dingUhr(H); uhr.position.set(1.35, 2.6, -3.46); s.add(uhr);
    /* Garderobe neben der Tür mit Jacken, Mütze und Gummistiefeln */
    const ga = new T.Group(); ga.position.set(2.08, 1.8, -3.46); s.add(ga);
    ga.add(H.netz(new T.BoxGeometry(.62, .1, .04), H.farbe('#a8703a', .7), 0, 0, 0));
    [-.15, .15].forEach(x => ga.add(H.netz(new T.CylinderGeometry(.015, .015, .1, 6), H.farbe('#c8ccd2', .3, { metalness: .5 }), x, -.03, .06).rotateX(Math.PI / 2)));
    [['#f4c020', -.15, true], ['#2a6ac8', .15, true]].forEach(([c, x, k]) => { const j = whnJacke(H, c, k); j.position.set(x, -.03, .12); ga.add(j); });
    ga.add(H.netz(new T.SphereGeometry(.11, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), H.farbe('#c8402a', .8), 0, .05, .04)); ga.add(kugel(.04, H.farbe('#ffffff', .9), 0, .17, .04));
    const st = whnStiefel(H, '#f4c020'); st.position.set(2.2, 0, -3.18); st.rotation.y = -.3; s.add(st);
    const st2 = whnStiefel(H, '#e0402a'); st2.scale.setScalar(.75); st2.position.set(1.92, 0, -3.2); st2.rotation.y = .2; s.add(st2);
    /* Bücherregal in der Ecke rechts, Bilder, große Pflanze */
    const rg = moebelRegal(H, 1.1, 1.9, 4, '#a8703a'); rg.position.set(2.88, 0, -3.28); s.add(rg);
    [[whnBildBlume, 2.6, 2.45, .34, .44], [whnBildHaus, 3.12, 2.4, .5, .4]].forEach(([mal, x, y, b, h]) => { const bi = dingBild(H, b, h, mal); bi.position.set(x, y, -3.47); s.add(bi); });
    const gp = dingPflanze(H, true); gp.position.set(3.12, 0, -2.4); s.add(gp);
    /* runder Esstisch mit drei Stühlen, Tischdecke */
    const et = whnTischRund(H, .6); et.position.set(2.3, 0, -.15); s.add(et); const decke = whnStoff(H, whnKaro(H, '#ffffff', '#3a8ad8', 6));
    et.add(H.netz(new T.CylinderGeometry(.62, .62, .012, 32), decke, 0, .776, 0, false));
    et.add(H.netz(new T.CylinderGeometry(.6, .6, .2, 32, 1, true), decke, 0, .67, 0, false));
    [[0, -.85, 0], [.85, 0, -Math.PI / 2], [0, .85, Math.PI]].forEach(([x, zz, r]) => { const c = whnStuhl(H, '#b07a42', '#e0402a'); c.position.set(2.3 + x, 0, -.15 + zz); c.rotation.y = r; s.add(c); });
    /* Aktion: Feuer im Ofen wird größer */
    z.aktion = v => ofen.userData.feuer(.35 + .65 * v); z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -.35, -.75, 0); P(2, -1.95, -2.05, .45); P(3, 0, 3.6, 0); P(4, -1.0, 4.4, .25); P(5, 1.0, 4.4, -.25);
    P(6, 1.6, -2.45, -.15); P(7, 1.35, .3, -.35); P(8, 2.3, -.15, 0, .78); P(9, -1.15, -2.78, 0, .47); P(10, -1.0, -1.65, 0, .45);
    return z; }
};

/* ===================== BÜHNE: SCHLAFSAAL IM KLASSENLAGER ===================== */
BUEHNEN.schlafsaal = {
  titel: 'Zimmer im Klassenlager mit zwei Etagenbetten, Koffern, Tisch und Fenster',
  plaetze: { 1: 'auf dem unteren Bett links (Figuren sitzen)', 2: 'auf dem oberen Bett links (Figuren sitzen)', 3: 'vorn in der Mitte', 4: 'vorn links', 5: 'vorn rechts', 6: 'an der Tür',
    7: 'am Tisch', 8: 'neben den Koffern', 9: 'auf dem unteren Bett rechts (Figuren sitzen)', 10: 'auf dem oberen Bett rechts (Figuren sitzen)' },
  aktion: 'Das Licht geht an', tuer: 'Die Zimmertür geht auf',
  bauen(o){ const { H, T, z } = neueBuehne('schlafsaal', o, { pos: [0, 1.65, 8.4], ziel: [0, 1.15, 0] }); const s = z.szene, { kugel } = tierHilfen(H), zeit = o.zeit || 'tag', dunkel = zeit === 'nacht';
    s.children.filter(k => k.isPoints).forEach(k => s.remove(k));
    innenRaum(H, z, o, { b: 7, t: 7, h: 3.2, wand: '#dcecc8', sockel: '#a8703a', boden: 'holz', bodenFarbe: '#c8985a', lampen: [], rahmen: '#a8703a',
      fenster: [{ seite: 'hinten', x: -.55, y: 1.9, b: 1.1, h: 1.3 }] });
    /* Holzverkleidung unten an den Wänden */
    const brett = H.leinwand(256, 128, (g, b, h) => { g.fillStyle = '#d8a868'; g.fillRect(0, 0, b, h); g.fillStyle = 'rgba(90,50,20,.35)'; for(let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 3, h); });
    brett.wrapS = T.RepeatWrapping; brett.repeat.set(7, 1); s.add(H.netz(new T.PlaneGeometry(7, 1.0), whnStoff(H, brett), 0, .5, -3.497, false));
    const brettS = brett.clone(); brettS.needsUpdate = true; brettS.repeat.set(12, 1); const bsm = whnStoff(H, brettS);
    [-1, 1].forEach(sg => { const w = H.netz(new T.PlaneGeometry(12.5, 1.0), bsm, sg * 3.497, .5, 2.75, false); w.rotation.y = -sg * Math.PI / 2; s.add(w); });
    whnFensterWetter(H, s, o, -.55, 1.9, 1.1, 1.3, -3.49);
    s.add(H.netz(new T.CylinderGeometry(.02, .02, 1.7, 8), H.farbe('#8a5a2a', .5), -.55, 2.7, -3.38, false).rotateZ(Math.PI / 2));
    const vstoff = whnStoff(H, whnKaro(H, '#e0402a', '#ffffff', 4)); [-1.38, .12].forEach(x => { const v = new T.Group(); v.position.set(x, 2.7, -3.34); s.add(v); for(let i = 0; i < 3; i++) v.add(H.netz(new T.CylinderGeometry(.05, .07, 1.5, 10), vstoff, i * .09, -.75, (i % 2) * .03)); });
    /* zwei Etagenbetten an der Rückwand */
    const b1 = whnEtagenbett(H, ['#3a8ad8', '#ffffff'], ['#4aa84a', '#f4cf3a']); b1.position.set(-2.35, 0, -3.0); s.add(b1);
    const b2 = whnEtagenbett(H, ['#e86aa0', '#ffffff'], ['#f08a2a', '#e0402a']); b2.position.set(1.2, 0, -3.0); s.add(b2);
    const teddy = new T.Group(); teddy.position.set(-1.6, 1.82, -3.25); s.add(teddy); const fell = H.farbe('#b07a42', .95);
    teddy.add(kugel(.1, fell, 0, .1, 0)); teddy.add(kugel(.075, fell, 0, .25, .01)); [-1, 1].forEach(sg => { teddy.add(kugel(.03, fell, sg * .055, .32, 0)); tierHilfen(H).auge(teddy, sg * .028, .27, .07, .014); });
    const ki = kugel(.12, H.farbe('#f4cf3a', .9), .6, .55, -2.9, 1.2, .5, 1); s.add(ki);
    /* Tür rechts an der Rückwand, Handtücher am Haken */
    const tuer = whnTuer(H, s, 2.85, -3.5, '#3a7ac8', '#e8e0cc'); z.tueren = [{ o: tuer, auf: -1.45 }];
    const ha = new T.Group(); ha.position.set(3.47, 1.6, -2.3); ha.rotation.y = -Math.PI / 2; s.add(ha);
    ha.add(H.netz(new T.BoxGeometry(1.2, .08, .04), H.farbe('#a8703a', .7), 0, 0, 0));
    ['#e0402a', '#3a8ad8', '#4aa84a', '#f4cf3a'].forEach((c, i) => { const x = -.45 + i * .3; ha.add(H.netz(new T.BoxGeometry(.22, .5, .03), H.farbe(c, .95), x, -.27, .06)); ha.add(H.netz(new T.BoxGeometry(.22, .04, .035), H.farbe('#ffffff', .9), x, -.45, .065)); });
    /* Schrank links */
    const sch = new T.Group(); sch.position.set(-3.2, 0, -1.55); sch.rotation.y = Math.PI / 2; s.add(sch); const sh = H.farbe('#c8904a', .7);
    sch.add(H.netz(new T.BoxGeometry(1.0, 2.1, .55), sh, 0, 1.05, 0)); [-1, 1].forEach(sx => { sch.add(H.netz(new T.BoxGeometry(.46, 1.9, .02), H.farbe('#d8a868', .7), sx * .245, 1.08, .28)); sch.add(kugel(.03, H.farbe('#5a3a22', .5), sx * .05, 1.1, .3)); });
    const rs = dingRucksack(H); rs.position.set(0, 2.1, 0); rs.scale.setScalar(.8); sch.add(rs);
    /* Tisch mit Stühlen, Spielkarten, Bechern und Taschenlampe */
    const ti = moebelTisch(H, 1.2, .8, .74, '#c89a5a'); ti.position.set(1.9, 0, -.25); s.add(ti);
    [[-.75, 0, Math.PI / 2], [0, .62, Math.PI], [.75, 0, -Math.PI / 2]].forEach(([x, zz, r], i) => { const c = whnStuhl(H, ['#4aa84a', '#3a8ad8', '#e0402a'][i]); c.position.set(1.9 + x, 0, -.25 + zz); c.rotation.y = r; s.add(c); });
    const karten = H.farbe('#ffffff', .6); for(let i = 0; i < 5; i++){ const k = H.netz(new T.BoxGeometry(.08, .006, .12), i % 2 ? karten : H.farbe('#e0402a', .6), 1.7 + i * .06, .77, -.15 + (i % 2) * .03, false); k.rotation.y = i * .4; s.add(k); }
    ['#f4cf3a', '#3a8ad8'].forEach((c, i) => s.add(H.netz(new T.CylinderGeometry(.045, .04, .1, 14), H.farbe(c, .4), 2.15 + i * .18, .815, -.45 + i * .08)));
    const tl = whnTaschenlampe(H); tl.position.set(1.65, .765, -.45); tl.rotation.y = .4; tl.scale.setScalar(.9); s.add(tl);
    /* Koffer und Rucksäcke */
    const k1 = whnKoffer(H, '#4aa84a'); k1.position.set(-.45, 0, -2.35); k1.rotation.y = -.3; s.add(k1);
    const ko = new T.Group(); ko.position.set(-1.35, 0, -1.55); ko.rotation.y = .25; s.add(ko);
    ko.add(H.netz(new T.BoxGeometry(.7, .2, .48), H.farbe('#3a7ac8', .5), 0, .1, 0));
    const dk = H.netz(new T.BoxGeometry(.7, .06, .48), H.farbe('#3a7ac8', .5), 0, .44, -.26); dk.rotation.x = -1.35; ko.add(dk);
    [['#f4cf3a', -.18, .1], ['#e86aa0', .05, -.06], ['#4aa84a', .2, .08], ['#ffffff', -.05, .12]].forEach(([c, x, zz], i) => { const w = H.netz(new T.BoxGeometry(.26, .06, .2), H.farbe(c, .95), x, .21 + (i % 2) * .03, zz); w.rotation.y = i * .5; ko.add(w); });
    const r2 = dingRucksack(H); r2.position.set(-.3, 0, -1.2); r2.rotation.y = -.5; s.add(r2);
    const r3 = dingRucksack(H); r3.position.set(2.45, 0, -2.6); r3.rotation.y = -.8; r3.traverse(k => { if(k.isMesh && k.material.color && k.material.color.getHexString() === 'd8662a'){ k.material = k.material.clone(); k.material.color.set('#3a9a4a'); } }); s.add(r3);
    [-1, 1].forEach(sg => { const h = kugel(.06, H.farbe('#e86aa0', .9), -1.0 + sg * .08, .03, -.4, .9, .5, 1.7); h.rotation.y = sg * .2; s.add(h); });
    /* Teppich, Wimpelkette, Poster, Uhr */
    const tp = dingTeppich(H, 2.2, 1.4, '#3a9a9a', '#f4cf3a'); tp.position.set(-.6, 0, -.6); s.add(tp);
    const wim = ['#e0402a', '#f4cf3a', '#4aa84a', '#3a8ad8', '#8a4ab8', '#e86aa0'], wg = new T.ConeGeometry(.1, .2, 3);
    for(let i = 0; i < 17; i++){ const t = i / 16, x = -3.3 + t * 6.6, y = 3.05 - Math.sin(t * Math.PI * 2) * .07 - Math.sin(t * Math.PI) * .1; const w = H.netz(wg, H.farbe(wim[i % 6], .7), x, y - .12, -3.44, false); w.rotation.z = Math.PI; w.scale.z = .15; s.add(w); }
    const po = dingBild(H, .55, .4, whnBildBerge); po.position.set(-.55, 2.88, -3.47); po.scale.setScalar(.8); s.add(po);
    const uhr = dingUhr(H); uhr.position.set(2.85, 2.6, -3.46); uhr.scale.setScalar(.8); s.add(uhr);
    /* Deckenlampe: nachts aus, die Lasche schaltet sie an */
    const lampe = new T.Group(); lampe.position.set(.2, 3.2, -.6); s.add(lampe);
    lampe.add(H.netz(new T.CylinderGeometry(.01, .01, .45, 6), H.farbe('#555', .5), 0, -.225, 0, false));
    lampe.add(H.netz(new T.CylinderGeometry(.16, .4, .26, 20, 1, true), H.farbe('#e0a030', .6, { side: T.DoubleSide }), 0, -.55, 0, false));
    const birne = H.netz(new T.SphereGeometry(.12, 16, 12), H.farbe('#fff6d8', .4, { emissive: '#ffd890', emissiveIntensity: dunkel ? 0 : .3 }), 0, -.66, 0, false); lampe.add(birne);
    const licht = new T.PointLight('#ffd8a0', 0, 14); licht.position.set(.2, 2.3, -.6); s.add(licht);
    const innenLicht = s.children.filter(k => k.isPointLight && k !== licht); innenLicht.forEach(k => k.intensity = 0);
    if(dunkel){ z.hemi.intensity = .22; z.sonne.color.set('#a8b8ff'); z.sonne.intensity = .2; z.belichtung = (TRICK ? 1 : .82) * .52; }
    const hemi0 = z.hemi.intensity, sonne0 = z.sonne.intensity, bel0 = z.belichtung, sonneC = z.sonne.color.clone(), warm = new T.Color('#fff4e4');
    z.aktion = v => { whnLeuchtStaerke([birne], (dunkel ? 0 : .3) + 1.5 * v); licht.intensity = (dunkel ? 1.6 : .6) * v;
      z.hemi.intensity = hemi0 + (dunkel ? .3 : .1) * v; z.sonne.intensity = sonne0 + (dunkel ? .45 : 0) * v; z.sonne.color.copy(sonneC).lerp(warm, v);
      if(bel0 !== undefined) z.belichtung = bel0 * (1 + .25 * v);
      if(z.trickLicht){ if(z.whnTl0 === undefined) z.whnTl0 = z.trickLicht.intensity; z.trickLicht.intensity = z.whnTl0 * (1 + (dunkel ? .5 : .1) * v); } };
    z.aktion(0);
    const P = (n, x, zz, dreh, y) => { z.plaetze[n] = { x, y: y || 0, z: zz, dreh: dreh || 0 }; };
    P(1, -2.55, -3.05, 0, .46); P(2, -2.3, -3.12, 0, 1.76); P(3, 0, 3.6, 0); P(4, -1.0, 4.4, .25); P(5, 1.0, 4.4, -.25);
    P(6, 2.6, -1.75, -.3); P(7, 1.05, .55, -.4); P(8, -.75, -.75, .2); P(9, .95, -3.05, 0, .46); P(10, 1.2, -3.12, 0, 1.76);
    return z; }
};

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
/* Konfetti: nur wenn alle Sterne einer Seite gefunden sind */
function konfetti(bild){ const farben=['#e8433a','#f39a2a','#f7d33a','#5cb85c','#3a8ee0','#8a5ad0','#ff7ab0'], r=bild.getBoundingClientRect(), box=document.createElement('div');
  box.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:30'; bild.appendChild(box);
  for(let i=0;i<90;i++){ const k=document.createElement('div'), w=7+Math.random()*7, rund=Math.random()<.3;
    k.style.cssText=`position:absolute;left:${Math.random()*100}%;top:-20px;width:${w}px;height:${rund?w:w*1.6}px;background:${farben[i%farben.length]};border-radius:${rund?'50%':'2px'}`;
    box.appendChild(k); const dx=(Math.random()-.5)*120, dreh=(Math.random()-.5)*1440, dauer=1800+Math.random()*1400;
    k.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${dx}px,${r.height*.75}px) rotate(${dreh*.75}deg)`,opacity:1,offset:.8},{transform:`translate(${dx*1.2}px,${r.height+30}px) rotate(${dreh}deg)`,opacity:0}],{duration:dauer,delay:Math.random()*500,easing:'cubic-bezier(.3,.1,.6,1)',fill:'forwards'}); }
  setTimeout(()=>box.remove(),3600); }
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
    if(D3) el.innerHTML=`<div class="bild"><div class="drei">${SCHNAPP[sz]?`<img class="schnapp" alt="" src="${SCHNAPP[sz]}">`:`<div class="laden">Das Bild wird geladen ...</div>`}</div><svg class="vorn" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${S.vorn()}<g class="oben"></g></svg>${S.funde&&sp.typ!=='ende'?`<div class="zaehler">${zaehlerText(sz)}</div>`:''}${S.funde&&sp.typ==='lesen'&&!STERNHINWEIS&&el===R_?(STERNHINWEIS=true,'<div class="tippbanner sternhinweis">Tippe auf Figuren und Dinge. So sammelst du Sterne!</div>'):''}</div>`;
    else el.innerHTML=`<div class="bild"><div class="kipp"><div class="welt">${eb}</div></div>${(C.stil===`papier`||C.stil===`gemalt`)&&sz===`waldrand`?`<div class="koernung ${C.stil}" style="background-image:url(${kornBild(C.stil)})"></div>`:``}<svg class="vorn" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${S.vorn()}<g class="oben"></g></svg>${S.funde?`<div class="zaehler">${zaehlerText(sz)}</div>`:''}</div>`;
    const bild=el.querySelector('.bild'); if(el===R_) BILD=bild;
    const api={ gefunden:id=>(funde[sz]||new Set()).has(id), q:s=>bild.querySelector(s), qa:s=>bild.querySelectorAll(s), blase:(x,y,t,d,k)=>zeigeBlase(bild.querySelector('.vorn'),x,y,t,d,k),
      nacht:v=>{ const m=document.getElementById('nachtmatrix'); m.setAttribute('values',`${1-.62*v} 0 0 0 0  0 ${1-.58*v} 0 0 0  0 0 ${1-.38*v} 0 ${.06*v}  0 0 0 1 0`);
        bild.querySelectorAll('.tg').forEach(g=>{ if(v>.01) g.setAttribute('filter','url(#nacht)'); else g.removeAttribute('filter'); }); },
      fund:id=>{ bild.querySelectorAll('.f-'+id).forEach(f=>f.remove()); const m=funde[sz]||(funde[sz]=new Set()); if(m.has(id)) return; m.add(id); TON.stern(); const z=el.querySelector('.zaehler'); if(z){ z.textContent=zaehlerText(sz); z.classList.remove('neu'); void z.offsetWidth; z.classList.add('neu'); }
        if(m.size===SZENEN[sz].funde){ setTimeout(()=>{ konfetti(bild); TON.stern(); },400); setTimeout(()=>zeigeBlase(bild.querySelector('.vorn'),300,200,'Super! Du hast alle Sterne gefunden!',3000),2600); } } };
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
/* Antippen im Bild: den Satz im Text markieren, in dem das Teil vorkommt (bei jedem Antippen der nächste) */
function satzZeigen(begriffe, nr){ const lt = L_.querySelector('.lesetext'), text = lt && lt.kbText; if(!text) return false;
  const klein = w => { w = w.toLowerCase(); while(w && '.,!?;:„“"»«()'.includes(w.slice(-1))) w = w.slice(0, -1); while(w && '„“"»«('.includes(w[0])) w = w.slice(1); return w; };
  const such = begriffe.filter(b => b && b.length > 1).map(b => b.toLowerCase());
  const passt = w => such.some(t => w === t || w.startsWith(t) || (t.length >= 4 && w.endsWith(t)));
  const saetze = []; let a = 0;
  for(let i = 0; i < text.length; i++){ const c = text[i]; if(c !== '.' && c !== '!' && c !== '?') continue; let j = i + 1; while(j < text.length && '„“"»«'.includes(text[j])) j++;
    if(j >= text.length || text[j] === ' '){ saetze.push([a, j]); a = j + 1; i = j; } }
  if(a < text.length) saetze.push([a, text.length]);
  const treffer = saetze.filter(s => text.slice(s[0], s[1]).split(' ').some(w => passt(klein(w)))); if(!treffer.length){ lt.querySelectorAll('.wort.antipp').forEach(w => w.classList.remove('antipp')); return false; }
  const s = treffer[nr % treffer.length]; let erste = null;
  lt.querySelectorAll('.wort').forEach(w => { const an = +w.dataset.a >= s[0] && +w.dataset.e <= s[1]; w.classList.toggle('antipp', an); if(an && !erste) erste = w; });
  if(erste && (erste.offsetTop < lt.scrollTop || erste.offsetTop > lt.scrollTop + lt.clientHeight - 40)) lt.scrollTop = Math.max(0, erste.offsetTop - lt.clientHeight / 3);
  clearTimeout(satzZeigen.uhr); satzZeigen.uhr = setTimeout(() => lt.querySelectorAll('.wort.antipp').forEach(w => w.classList.remove('antipp')), 4000);
  return true; }
function wortHtml(text){ let out='', i=0; text.split(' ').forEach((w,k)=>{ if(k) { out+=' '; i++; } out+=`<span class="wort" data-a="${i}" data-e="${i+w.length}">${silben?silbenHtml(w):esc(w)}</span>`; i+=w.length; }); return out; }
function bauLinks(el, sp){
  el.innerHTML=''; el.className='seite links';
  if(sp.typ==='deckel'){ el.classList.add('leer'); return; }
  if(sp.typ==='lesen'){
    el.innerHTML=`<div class="text"><div class="kopf"><div class="titel">${esc(C.titel)}</div>${C.vorlesen!==false?'<button class="knopf vor" aria-label="Vorlesen">🔊</button>':''}<button class="knopf silb${silben?' an':''}">Silben</button></div>
      <div class="lesetext">${wortHtml(sp.text)}</div><div class="fuss">Seite ${sp.seite}</div></div>`;
    const lt=el.querySelector('.lesetext'); lt.kbText=sp.text;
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
/* Prüfhilfe: Datei.html?seite=3 schlägt gleich die 3. Lese-Seite auf (für Bildschirmfotos beim Bauen neuer Bühnen) */
{ const t=String(location.search||'').split('seite=')[1]; if(t){ const n=parseInt(t,10), i=SP.findIndex(x=>x.typ==='lesen' && x.seite===n); if(i>0) window.__klappbuch.gehe(i); } }
})();
