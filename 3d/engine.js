
/* ===== SPIEL-ENGINE (wird immer unverändert übernommen) ===== */
(function(){
const C = CONFIG;
const SZ = SZENARIEN[C.szenario] || SZENARIEN[Object.keys(SZENARIEN)[0]];
const du = C.anrede === 'du';
const einfach = (typeof C.einfacheSprache === 'boolean') ? C.einfacheSprache : parseInt(C.klasse,10) <= 6;
const E = einfach ? (SZ.einfach || {}) : {};
const T = Object.assign({}, SZ.texte, du ? (SZ.texteDu || {}) : {}, E.texte || {}, du ? (E.texteDu || {}) : {});
const SZNAME = E.name || SZ.name, SYMNAMEN = E.symbolNamen || SZ.symbolNamen;
const wortspeicher = (typeof C.wortspeicher === 'boolean') ? C.wortspeicher : parseInt(C.klasse,10) <= 6;
const symbolModus = (typeof C.symbolModus === 'boolean') ? C.symbolModus : true;
const mitTimer = C.timerMinuten > 0;
const W = du ? {
  auftrag: 'Untersuche die Gegenstände im Raum – tippe sie an!',
  bereit: 'Du hast alle Ziffern gefunden! Tippe auf den Ausgang und öffne das Zahlenschloss.',
  alleTeile: 'Bitte beantworte zuerst alle Teile der Aufgabe.',
  merken: 'Merke sie dir gut!',
  lesen: 'Lies die Aufgabe noch einmal ganz genau – Wort für Wort.',
  nameFrage: 'Wie heißt du?', namePlatz: 'Dein Name', figurFrage: 'Wähle deine Figur:', keinRaetsel: 'Das ist kein Rätsel. Hier kannst du etwas lernen.', erstPruefen: 'Tipp: Prüfe zuerst deine Antworten. Dann bekommst du Hinweise zu den falschen Antworten.', nichts: 'Hier ist nichts versteckt. Suche weiter!', erstRaetsel: 'Der Ausgang ist verschlossen. Löse zuerst die Rätsel in diesem Raum.', genug: 'Du hast genug Ziffern gefunden! Tippe auf den Ausgang und öffne das Zahlenschloss.', radFrei: 'Ein Rätsel ist noch offen. Das Rad mit dem ? brauchst du nicht.',
  gefunden: 'Du hast etwas gefunden:',
  anl: ['Tippe auf den Boden, dann läuft deine Figur dorthin. Tippe auf Gegenstände und löse die Aufgaben. Nicht überall ist ein Rätsel versteckt.', 'Für jede gelöste Aufgabe bekommst du eine Ziffer', 'Hast du alle Ziffern, tippe auf den Ausgang und stelle das Zahlenschloss ein.', 'Kommst du nicht weiter? Nutze den Hinweis-Knopf', 'Die gefundenen Ziffern siehst du oben in der Leiste.']
} : {
  auftrag: 'Untersucht die Gegenstände im Raum – tippt sie an!',
  bereit: 'Ihr habt alle Ziffern gefunden! Tippt auf den Ausgang und öffnet das Zahlenschloss.',
  alleTeile: 'Bitte beantwortet zuerst alle Teile der Aufgabe.',
  merken: 'Merkt sie euch gut!',
  lesen: 'Lest die Aufgabe noch einmal ganz genau – Wort für Wort.',
  nameFrage: 'Wie heißt ihr?', namePlatz: 'Name oder Teamname', figurFrage: 'Wählt eure Figur:', keinRaetsel: 'Das ist kein Rätsel. Hier könnt ihr etwas lernen.', erstPruefen: 'Tipp: Prüft zuerst eure Antworten. Dann bekommt ihr Hinweise zu den falschen Antworten.', nichts: 'Hier ist nichts versteckt. Sucht weiter!', erstRaetsel: 'Der Ausgang ist verschlossen. Löst zuerst die Rätsel in diesem Raum.', genug: 'Ihr habt genug Ziffern gefunden! Tippt auf den Ausgang und öffnet das Zahlenschloss.', radFrei: 'Ein Rätsel ist noch offen. Das Rad mit dem ? braucht ihr nicht.',
  gefunden: 'Ihr habt etwas gefunden:',
  anl: ['Tippt auf den Boden, dann läuft eure Figur dorthin. Tippt auf Gegenstände und löst die Aufgaben. Nicht überall ist ein Rätsel versteckt.', 'Für jede gelöste Aufgabe bekommt ihr eine Ziffer', 'Habt ihr alle Ziffern, tippt auf den Ausgang und stellt das Zahlenschloss ein.', 'Kommt ihr nicht weiter? Nutzt den Hinweis-Knopf', 'Die gefundenen Ziffern seht ihr oben in der Leiste.']
};
/* Einfache Sprache: überall Zahl statt Ziffer, wie in den einfachen Szenario-Texten */
const zw = s => einfach ? String(s).split('Ziffern').join('Zahlen').split('Ziffer').join('Zahl') : s;
Object.keys(W).forEach(k=>{ W[k] = Array.isArray(W[k]) ? W[k].map(zw) : zw(W[k]); });
const app = document.getElementById('app');
const st = { raum:0, name:'', figur:0, pos:{x:500,y:588,r:1}, laeuft:false, geloest:new Set(), neu:-1, hinweise:0, hinweisSet:new Set(), fehler:{}, start:0, rest:(C.timerMinuten||0)*60, tid:null, zeitUm:false };
let beimSchliessen = null;
st.karten = []; st.kartenSet = new Set();

/* ---------- Hilfsfunktionen ---------- */
const PUNKT = '·';
/* Der Punkt trennt nur zwischen zwei Buchstaben Silben (Ru·der); frei stehend ist er ein Malpunkt (3 · 6) und bleibt */
const istLaut = c => !!c && (c==='ß' || c.toLowerCase()!==c.toUpperCase());
const silbenPunkt = (t,i) => t[i]===PUNKT && istLaut(t[i-1]) && istLaut(t[i+1]);
const ohnePunkte = s => { const t=[...String(s)]; return t.filter((c,i)=>!silbenPunkt(t,i)).join(''); };
const esc = s => String(s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
const fuell = s => String(s).split('{titel}').join(C.titel).split('{klasse}').join(C.klasse);
const sym = id => `<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#sym-${id}" width="40" height="40"/></svg>`;
const norm = s => { let t=ohnePunkte(s).toLowerCase().split('ß').join('ss').trim().split(' ').filter(Boolean).join(' ');
  for(const c of '/:,.=+-%') t=t.split(' '+c).join(c).split(c+' ').join(c);
  t=t.split(',').join('.'); while(t && '.!?'.includes(t.slice(-1))) t=t.slice(0,-1); return t; };
/* Antwort gleich? Bei Wortantworten ohne Ziffern sind Leerzeichen und Bindestriche egal (water colours = watercolours = water-colours). Zahlen bleiben genau (1 1/2 ist nicht 11/2) */
const gleich = (a,b) => { const k=x=>{ const t=norm(x); return /[0-9]/.test(t) ? t : t.split(' ').join('').split('-').join(''); }; return k(a)===k(b); };
const teile = text => { const out=[]; let rest=String(text);
  while(true){ const a=rest.indexOf('['), b=rest.indexOf(']',a); if(a<0||b<0){ out.push(rest); return out; } out.push(rest.slice(0,a), rest.slice(a+1,b)); rest=rest.slice(b+1); } };
const mischen = a => { const b=[...a]; for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; };
const mischenAnders = a => { if(a.length<2) return [...a]; let b; do { b=mischen(a); } while(b.every((x,i)=>x===a[i])); return b; };
const fmt = s => { s=Math.abs(Math.round(s)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); };

/* ---------- Silbenschrift ---------- */
const VOK = 'aeiouäöüy', DIPH = ['ei','ai','au','eu','äu','ie','ey','ay'];
const ONSET = ['schl','schr','schw','str','spr','spl','sch','ch','ck','ph','qu','bl','br','dr','fl','fr','gl','gr','kl','kr','pl','pr','tr','zw','th'];
function silbenWort(w){
  if(w.includes(PUNKT)) return w.split(PUNKT).filter(Boolean);
  const l=w.toLowerCase(), kerne=[];
  let i=0;
  while(i<l.length){
    if(VOK.includes(l[i]) && !(l[i]==='u' && l[i-1]==='q')){
      let j=i+1;
      if(DIPH.includes(l.slice(i,i+2)) || (l[i+1]===l[i] && 'aeo'.includes(l[i]))) j=i+2;
      kerne.push([i,j]); i=j;
    } else i++;
  }
  if(kerne.length<2) return [w];
  const out=[]; let start=0;
  for(let k=0;k<kerne.length-1;k++){
    const a=kerne[k][1], b=kerne[k+1][0], kons=l.slice(a,b);
    let on=kons.slice(-1);
    for(const o of ONSET) if(kons.endsWith(o) && o.length>on.length) on=o;
    const cut=b-on.length;
    if(cut>start){ out.push(w.slice(start,cut)); start=cut; }
  }
  out.push(w.slice(start)); return out;
}
const istBuchstabe = (c,t,i) => t ? (silbenPunkt(t,i) || istLaut(c)) : istLaut(c);
function silbenHtml(text){
  let out='', wort='';
  const fertig=()=>{ if(!wort) return; silbenWort(wort).forEach((s,k)=>{ out+=`<span class="${k%2?'sr':'sb'}">${s}</span>`; }); wort=''; };
  const z=[...text]; z.forEach((c,i)=>{ if(istBuchstabe(c,z,i)) wort+=c; else { fertig(); out+= c==='<'?'&lt;':(c==='&'?'&amp;':c); } });
  fertig(); return out;
}
function aufbereiten(wurzel){
  if(!wurzel || wurzel.nodeType!==1) return;
  const gang=document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT), knoten=[];
  while(gang.nextNode()) knoten.push(gang.currentNode);
  knoten.forEach(n=>{
    const p=n.parentElement; if(!p || p.closest('svg,select,script,style,.sw,.sb,.sr')) return;
    const farbig = C.silbenschrift && p.closest('.story,.modal') && !p.closest('.btn,.wf,.zahl,.x,.vor');
    if(farbig && n.nodeValue.trim()){ const sp=document.createElement('span'); sp.className='sw'; sp.innerHTML=silbenHtml(n.nodeValue); p.replaceChild(sp,n); }
    else if(n.nodeValue.includes(PUNKT)){ const o=ohnePunkte(n.nodeValue); if(o!==n.nodeValue) n.nodeValue=o; } /* nur bei Änderung setzen, sonst Endlosschleife mit dem MutationObserver */
  });
}
new MutationObserver(liste=>liste.forEach(m=>{
  if(m.type==='characterData') aufbereiten(m.target.parentElement);
  else m.addedNodes.forEach(n=>aufbereiten(n.nodeType===3?n.parentElement:n));
})).observe(document.body,{childList:true,subtree:true,characterData:true});

/* ---------- Vorlesen ---------- */
const BRUCH = {2:'Halbe',3:'Drittel',4:'Viertel',5:'Fünftel',6:'Sechstel',7:'Siebtel',8:'Achtel',9:'Neuntel',10:'Zehntel',12:'Zwölftel',100:'Hundertstel'};
function sprechbar(t){
  return ohnePunkte(t).split(' '+PUNKT+' ').join(' mal ').split(' ').map(w=>{
    let ende=''; while(w && '.,!?;:)'.includes(w.slice(-1))){ ende=w.slice(-1)+ende; w=w.slice(0,-1); }
    const i=w.indexOf('/');
    if(i>0){ const a=w.slice(0,i), b=w.slice(i+1), nb=parseInt(b,10);
      if(String(parseInt(a,10))===a && String(nb)===b && BRUCH[nb]) w = (a==='1'&&nb===2) ? 'ein halb' : a+' '+BRUCH[nb]; }
    return w+ende;
  }).join(' ').split('_').join(' ');
}
/* Vorlese-Stimme: Premium/Erweitert zuerst, natürliche Stimmen vor Spaßstimmen */
function besteStimme(){ if(!('speechSynthesis' in window)) return null; const SPASS=['eddy','flo','grandma','grandpa','oma','opa','reed','rocko','sandy','shelley','albert','bad news','bahh','bells','boing','bubbles','cellos','good news','jester','organ','superstar','trinoids','whisper','wobble','zarvox','junior','ralph','kathy','fred']; const GUT=['petra','anna','helena','marlene','vicki','markus','yannick','viktor','martin']; let beste=null, bp=-1; speechSynthesis.getVoices().forEach(v=>{ const l=(v.lang||'').toLowerCase().split('_').join('-'); if(l.indexOf('de')!==0) return; const n=(v.name||'').toLowerCase(), u=(v.voiceURI||'').toLowerCase(); if(u.indexOf('eloquence')>=0 || u.indexOf('novelty')>=0 || SPASS.some(s=>n.indexOf(s)===0)) return; let p=0; if(u.indexOf('premium')>=0 || n.indexOf('premium')>=0) p+=100; else if(u.indexOf('enhanced')>=0 || n.indexOf('erweitert')>=0 || n.indexOf('enhanced')>=0) p+=50; const g=GUT.findIndex(x=>n.indexOf(x)===0); if(g>=0) p+=20-g; if(l==='de-de') p+=5; if(v.localService) p+=1; if(p>bp){ bp=p; beste=v; } }); return beste; }
/* Vorlese-Bruecke der App html-klick (Version 1): liest mit der besten iPad-Stimme (z. B. Petra Premium), sonst Web Speech */
let brueckeNr=0, brueckeSpricht=false;
function vorleseBruecke(){ const b=window.htmlKlickSprache; return (b && b.version>=1 && typeof b.sprechen==='function') ? b : null; }
function stummAlles(){ const b=vorleseBruecke(); if(b){ try{ b.stopp(); }catch(e){} } brueckeSpricht=false; if('speechSynthesis' in window) speechSynthesis.cancel(); }
function sprichtGerade(){ return brueckeSpricht || ('speechSynthesis' in window && speechSynthesis.speaking); }
function sprich(text){
  const b=vorleseBruecke();
  if(b){ try{ if('speechSynthesis' in window) speechSynthesis.cancel(); const n=++brueckeNr; brueckeSpricht=true; b.sprechen(sprechbar(text), { sprache:'de-DE', tempo:0.9, ende:function(){ if(n===brueckeNr) brueckeSpricht=false; } }); return; }catch(e){ brueckeSpricht=false; } }
  if(!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(sprechbar(text)); u.lang='de-DE'; u.rate=0.9;
  const v=besteStimme(); if(v) u.voice=v;
  speechSynthesis.speak(u);
}
/* Vorlesen: sprechender Kopf, damit es nicht wie der Ton-Knopf (🔊/🔇) oben aussieht */
const vorKnopf = () => C.vorlesen ? '<button class="vor" title="Vorlesen" aria-label="Vorlesen">🗣️</button>' : '';
const nurText = html => { const d=document.createElement('div'); d.innerHTML=html; return d.textContent; };

/* ---------- Fenster ---------- */
function modal(inhalt, opt={}){
  schliesse();
  const bg=document.createElement('div'); bg.className='modal-bg';
  bg.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${inhalt}</div>`;
  document.body.appendChild(bg);
  beimSchliessen = opt.danach || null;
  if(opt.schliessbar!==false) bg.addEventListener('click',e=>{ if(e.target===bg) schliesse(); });
  bg.querySelectorAll('.x').forEach(b=>b.onclick=schliesse);
  const v=bg.querySelector('.vor'); if(v && opt.vorlesen) v.onclick=()=>sprich(opt.vorlesen());
  return bg.querySelector('.modal');
}
function schliesse(){
  stummAlles();
  const offen=document.querySelectorAll('.modal-bg'); if(!offen.length) return;
  offen.forEach(m=>m.remove());
  const f=beimSchliessen; beimSchliessen=null; if(f) f();
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape') schliesse(); });
function meldung(titel,text,knopf,danach){
  const m=modal(`<div class="mkopf"><h2>${titel}</h2>${vorKnopf()}</div><p>${text}</p><div class="aktionen mitte"><button class="btn ok">${knopf||'Weiter'}</button></div>`,{danach, vorlesen:()=>nurText(titel+'. '+text)});
  const b=m.querySelector('.ok'); b.onclick=schliesse; b.focus();
}
function wackeln(el){ el.classList.remove('wackeln'); void el.offsetWidth; el.classList.add('wackeln'); }

/* ---------- Töne (Web Audio, ohne Dateien) ---------- */
const TON = { an:true, ctx:null,
  init(){ try{ if(!this.ctx){ const A=window.AudioContext||window.webkitAudioContext; if(A) this.ctx=new A(); } if(this.ctx && this.ctx.state==='suspended') this.ctx.resume(); }catch(e){} },
  note(f,d,typ,v,verz,f2){ if(!this.an||!this.ctx) return; try{ const c=this.ctx, t=c.currentTime+(verz||0), o=c.createOscillator(), g=c.createGain();
    o.type=typ||'sine'; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v||0.12,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+d+0.03); }catch(e){} },
  spiele(n){ const N=(...a)=>this.note(...a);
    if(n==='klick') N(620,.07,'triangle',.1,0,420);
    else if(n==='tick') N(1500,.035,'square',.04);
    else if(n==='richtig') [523,659,784,1047].forEach((f,k)=>N(f,.28,'triangle',.13,k*.09));
    else if(n==='falsch'){ N(200,.18,'sawtooth',.08,0,140); N(150,.22,'sawtooth',.08,.16,100); }
    else if(n==='karte'){ N(500,.25,'sine',.1,0,1100); N(1320,.2,'triangle',.07,.2); }
    else if(n==='auf'){ N(180,.1,'square',.1); N(330,.12,'square',.09,.12); [523,659,784,1047,1319].forEach((f,k)=>N(f,.3,'triangle',.12,.3+k*.08)); }
    else if(n==='tuer') N(90,1,'sawtooth',.09,0,200);
    else if(n==='flug') N(400,.5,'sine',.07,0,1200); }
};
document.addEventListener('pointerdown',()=>TON.init(),{once:true});
/* Feier bei gelöstem Rätsel: zufällig einer von 5 Effekten, nie zweimal derselbe hintereinander */
let letzteFeier=-1;
function konfetti(cx,cy){
  if(ruhig) return;
  let n; do { n=Math.floor(Math.random()*5); } while(n===letzteFeier); letzteFeier=n;
  const F=['#e8413a','#f4c430','#3aa0e8','#5ac85a','#e86ab8','#ffffff'], R=(a,b)=>a+Math.random()*(b-a);
  const box=(x,y)=>{ const k=document.createElement('div'); k.className='konf'; k.style.left=x+'px'; k.style.top=y+'px'; document.body.appendChild(k); setTimeout(()=>k.remove(),2600); return k; };
  const teil=(k,klasse,vars,farbe,text)=>{ const i=document.createElement(klasse==='fall'?'b':'i'); if(klasse!=='fall'&&klasse!=='funke') i.style.animationDelay=R(0,.15).toFixed(2)+'s';
    if(klasse==='funke') i.className='funke'; if(farbe) i.style.background=farbe; if(text) i.textContent=text;
    for(const key in vars) i.style.setProperty('--'+key,vars[key]); k.appendChild(i); return i; };
  if(n===0){ /* Konfetti */
    const k=box(cx,cy);
    for(let j=0;j<46;j++){ const a=R(0,6.283), v=R(120,380); teil(k,'k',{dx:(Math.cos(a)*v).toFixed(0)+'px',up:R(-240,-60).toFixed(0)+'px',dy:(Math.sin(a)*v*.5+220).toFixed(0)+'px',r:R(-450,450).toFixed(0)+'deg'},F[j%6]); }
  } else if(n===1){ /* Feuerwerk: drei Kugeln */
    for(let b=0;b<3;b++){ const k=box(innerWidth*R(.2,.8), innerHeight*R(.2,.55)), c=F[Math.floor(R(0,5))]; k.style.animationDelay=(b*.3)+'s';
      for(let j=0;j<20;j++){ const a=j/20*6.283, v=R(70,130); const i=teil(k,'funke',{dx:(Math.cos(a)*v).toFixed(0)+'px',dy:(Math.sin(a)*v).toFixed(0)+'px'},c); i.style.animationDelay=(b*.3)+'s'; } }
  } else if(n===2){ /* Sternenregen */
    const k=box(0,0);
    for(let j=0;j<26;j++){ const i=teil(k,'fall',{dx:R(-40,40).toFixed(0)+'px',r:R(-180,180).toFixed(0)+'deg'},null,['⭐','✨','🌟'][j%3]); i.style.left=R(2,96)+'vw'; i.style.animationDelay=R(0,.9).toFixed(2)+'s'; i.style.animationDuration=R(1.4,2.2).toFixed(2)+'s'; }
  } else if(n===3){ /* Luftballons steigen auf */
    const k=box(0,0);
    for(let j=0;j<12;j++){ const i=teil(k,'fall',{dx:R(-60,60).toFixed(0)+'px',r:R(-25,25).toFixed(0)+'deg'},null,'🎈'); i.className='steig'; i.style.left=R(4,92)+'vw'; i.style.animationDelay=R(0,.8).toFixed(2)+'s'; i.style.animationDuration=R(1.8,2.4).toFixed(2)+'s'; }
  } else { /* Fontänen aus beiden unteren Ecken */
    [[0,1],[innerWidth,-1]].forEach(([x,r])=>{ const k=box(x,innerHeight);
      for(let j=0;j<34;j++) teil(k,'k',{dx:(r*R(80,520)).toFixed(0)+'px',up:R(-620,-260).toFixed(0)+'px',dy:R(60,160).toFixed(0)+'px',r:R(-600,600).toFixed(0)+'deg'},F[j%6]); });
  }
}
/* Etwas fliegt von einem Punkt zu einem Element auf dem Bildschirm */
function fliege(html, klasse, von, zielEl, danach){
  if(ruhig || !zielEl){ danach && danach(); return; }
  const z=zielEl.getBoundingClientRect(), d=document.createElement('div'); d.className=klasse; d.innerHTML=html; document.body.appendChild(d);
  const b=d.getBoundingClientRect(); d.style.left=(von.x-b.width/2)+'px'; d.style.top=(von.y-b.height/2)+'px'; d.getBoundingClientRect();
  d.style.transform='translate('+(z.left+z.width/2-von.x)+'px,'+(z.top+z.height/2-von.y)+'px) scale(.15)'; d.style.opacity='.2';
  setTimeout(()=>{ d.remove(); danach && danach(); },880);
}
/* Gegenstand hüpft kurz, dann geht das Fenster auf */
function antippen(sel, f){
  const el=app.querySelector(sel+' .innen'); TON.spiele('klick');
  if(el && !ruhig){ el.classList.add('pop'); setTimeout(f,300); } else f();
}

/* ---------- Rätseltypen ---------- */
const TYPEN = {
  auswahl: {
    html: r => { r._o = mischen(r.optionen.map((_,k)=>k)); return `<div class="optionen">${r._o.map(k=>`<button class="opt" data-k="${k}">${r.optionen[k]}</button>`).join('')}</div>`; },
    ohneKnopf: true,
    binden: (m,r,pruefen) => m.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ m.dataset.wahl=b.dataset.k; pruefen(); }),
    pruefe: (m,r) => { const k=+m.dataset.wahl, ok = k===(r.richtig ?? 0); return ok; },
    lesen: r => r._o.map((k,n)=>`Antwort ${n+1}: ${r.optionen[k]}`+('.!?'.indexOf(String(r.optionen[k]).trim().slice(-1))>=0?'':'.')).join(' '),
    loesung: r => r.optionen[r.richtig ?? 0]
  },
  eingabe: {
    html: () => `<input class="ein" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort …" style="width:100%">`,
    binden: (m,r,pruefen) => { const i=m.querySelector('.ein'); i.addEventListener('keydown',e=>{ if(e.key==='Enter') pruefen(); }); i.addEventListener('input',()=>i.classList.remove('falsch')); },
    pruefe: (m,r) => { const i=m.querySelector('.ein'); if(!i.value.trim()) return null; const ok=[].concat(r.antworten||r.antwort).some(a=>gleich(a,i.value)); return ok; },
    lesen: () => '',
    loesung: r => [].concat(r.antworten||r.antwort)[0]
  },
  wahrfalsch: {
    html: r => r.aussagen.map((a,k)=>`<div class="zeile" data-k="${k}"><span>${a.text}</span><span class="wf"><button data-w="1">Wahr</button><button data-w="0">Falsch</button></span></div>`).join(''),
    binden: m => m.querySelectorAll('.zeile').forEach(z=>z.querySelectorAll('button').forEach(b=>b.onclick=()=>{ z.querySelectorAll('button').forEach(x=>x.classList.toggle('an',x===b)); z.dataset.w=b.dataset.w; z.classList.remove('falsch'); })),
    pruefe: (m,r) => { const z=[...m.querySelectorAll('.zeile')]; if(z.some(x=>x.dataset.w===undefined)) return null; let ok=true; z.forEach((x,k)=>{ if((x.dataset.w==='1')!==!!r.aussagen[k].wahr){ ok=false; m._falsch.push(k); } }); return ok; },
    lesen: r => r.aussagen.map((a,k)=>`Satz ${k+1}: ${a.text}`).join(' '),
    loesung: r => r.aussagen.map(a=>`${a.text} → ${a.wahr?'wahr':'falsch'}`).join(' | ')
  },
  luecke: {
    woerter: r => mischen(teile(r.text).filter((_,k)=>k%2).map(x=>ohnePunkte(x).split('|')[0]).concat((r.extraWoerter||[]).map(ohnePunkte))),
    html: r => { r._w = wortspeicher ? TYPEN.luecke.woerter(r) : [];
      return `<div class="luecke">${teile(r.text).map((t,k)=>{ if(k%2===0) return t; const l=Math.max(...ohnePunkte(t).split('|').map(x=>x.length)); return `<input class="ein" data-a="${esc(ohnePunkte(t))}" size="${Math.max(5,l+1)}" autocomplete="off" autocapitalize="off" spellcheck="false"${wortspeicher?' readonly':''}>`; }).join('')}</div>`
        + (wortspeicher ? `<div class="wortspeicher">${r._w.map(w=>`<button class="wort" type="button">${esc(w)}</button>`).join('')}</div>` : ''); },
    binden: (m,r,pruefen) => {
      const f=[...m.querySelectorAll('.ein')]; f.forEach(i=>i.addEventListener('input',()=>i.classList.remove('falsch')));
      if(!wortspeicher){ f.forEach((i,k)=>i.addEventListener('keydown',e=>{ if(e.key==='Enter'){ if(f[k+1]) f[k+1].focus(); else pruefen(); } })); return; }
      let ziel=null;
      const markiere=i=>{ f.forEach(x=>x.classList.toggle('ziel',x===i)); ziel=i; };
      const leere=i=>{ if(i._chip){ i._chip.disabled=false; i._chip=null; } i.value=''; i.classList.remove('falsch'); };
      f.forEach(i=>i.addEventListener('click',()=>{ if(i.value) leere(i); markiere(i); }));
      m.querySelectorAll('.wort').forEach(b=>b.onclick=()=>{
        const i=(ziel && !ziel.value) ? ziel : f.find(x=>!x.value); if(!i) return;
        i.value=b.textContent; i._chip=b; b.disabled=true; i.classList.remove('falsch');
        markiere(f.find(x=>!x.value) || null);
      });
      markiere(f[0]);
    },
    pruefe: m => { const f=[...m.querySelectorAll('.ein')]; if(f.some(i=>!i.value.trim())) return null; let ok=true; f.forEach((i,k)=>{ if(!i.dataset.a.split('|').some(a=>gleich(a,i.value))){ ok=false; m._falsch.push(k); } }); return ok; },
    lesen: r => teile(r.text).map((t,k)=>k%2?' Lücke ':t).join('') + (r._w && r._w.length ? ' Zur Auswahl stehen diese Wörter: '+r._w.join(', ')+'.' : ''),
    teil: r => r.hinweise, teilName: 'Lücke',
    loesung: r => teile(r.text).filter((_,k)=>k%2).map(x=>ohnePunkte(x).split('|')[0]).join(', ')
  },
  zuordnen: {
    html: r => { r._r=mischen(r.paare.map((_,k)=>k)); return r.paare.map((p,k)=>`<div class="zeile"><span><b>${p[0]}</b></span><select data-k="${k}"><option value="">– bitte wählen –</option>${r._r.map(j=>`<option value="${j}">${esc(ohnePunkte(r.paare[j][1]))}</option>`).join('')}</select></div>`).join(''); },
    binden: m => m.querySelectorAll('select').forEach(s=>s.onchange=()=>s.classList.remove('falsch')),
    pruefe: (m,r) => { const s=[...m.querySelectorAll('select')]; if(s.some(x=>x.value==='')) return null; let ok=true; s.forEach((x,k)=>{ if(ohnePunkte(r.paare[x.value][1])!==ohnePunkte(r.paare[k][1])){ ok=false; m._falsch.push(k); } }); return ok; },
    lesen: r => 'Zuordnen: '+r.paare.map(p=>p[0]).join(', ')+'. Zur Auswahl: '+r._r.map(j=>r.paare[j][1]).join(', ')+'.',
    teil: r => r.hinweise || r.paare.map(p=>p[2]), teilName: 'Zeile',
    loesung: r => r.paare.map(p=>`${p[0]} → ${p[1]}`).join(' | ')
  },
  reihenfolge: {
    html: r => { r._ord = mischenAnders(r.elemente.map((_,k)=>k)); return `<ul class="reihe"></ul>`; },
    binden: (m,r) => {
      const ul=m.querySelector('.reihe');
      const zeichne=()=>{ ul.innerHTML=r._ord.map((k,p)=>`<li><b>${p+1}.</b><span>${r.elemente[k]}</span><button data-p="${p}" data-d="-1" ${p===0?'disabled':''} aria-label="nach oben">▲</button><button data-p="${p}" data-d="1" ${p===r._ord.length-1?'disabled':''} aria-label="nach unten">▼</button></li>`).join('');
        ul.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const p=+b.dataset.p, q=p+(+b.dataset.d); [r._ord[p],r._ord[q]]=[r._ord[q],r._ord[p]]; zeichne(); }); };
      zeichne();
    },
    pruefe: (m,r) => r._ord.every((k,p)=>k===p),
    lesen: r => r._ord.map((k,p)=>`${p+1}. ${r.elemente[k]}`).join('. '),
    loesung: r => r.elemente.join(' → ')
  },
  buchstaben: {
    html: r => { const w=[...ohnePunkte(r.wort).split(' ').join('')]; let b, n=0; do { b=mischen(w); } while(b.join('')===w.join('') && ++n<30);
      r._b=b.map(c=>c==='ß'?c:c.toUpperCase());
      const woerter=ohnePunkte(r.wort).split(' ').filter(x=>x); r._n=woerter.length;
      return `<div class="felder">${woerter.map(x=>`<span class="wgr">${[...x].map(()=>'<button class="feld" type="button"></button>').join('')}</span>`).join('')}</div><div class="wortspeicher salat">${r._b.map(c=>`<button class="wort" type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`; },
    binden: m => { const f=[...m.querySelectorAll('.feld')];
      m.querySelectorAll('.salat .wort').forEach(x=>x.onclick=()=>{ const z=f.find(y=>!y._b); if(!z) return; z.textContent=x.dataset.c; z._b=x; x.disabled=true; });
      f.forEach(z=>z.onclick=()=>{ if(!z._b) return; z._b.disabled=false; z._b=null; z.textContent=''; }); },
    pruefe: (m,r) => { const f=[...m.querySelectorAll('.feld')]; if(f.some(z=>!z._b)) return null; return norm(f.map(z=>z._b.dataset.c).join(''))===norm(ohnePunkte(r.wort).split(' ').join('')); },
    lesen: r => (r._n>1?'Gesucht sind '+r._n+' Wörter. ':'')+'Buchstaben: '+r._b.join(', ')+'.',
    loesung: r => r.wort
  },
  gruppen: {
    html: r => { r._e=mischen([].concat(...r.gruppen.map((g,k)=>g.begriffe.map(t=>[t,k]))));
      return `<div class="wortspeicher pool">${r._e.map((e,j)=>`<button class="wort" type="button" data-j="${j}">${e[0]}</button>`).join('')}</div><div class="koerbe">${r.gruppen.map((g,k)=>`<div class="korb" data-k="${k}"><b>${g.name}</b><div class="inhalt"></div></div>`).join('')}</div>`; },
    binden: m => { const pool=m.querySelector('.pool'); let sel=null;
      const waehle=b=>{ if(sel) sel.classList.remove('ziel'); sel=b||null; if(sel) sel.classList.add('ziel'); };
      m.querySelectorAll('.pool .wort').forEach(b=>b.onclick=e=>{ e.stopPropagation(); if(b.parentNode===pool) waehle(sel===b?null:b); else { pool.appendChild(b); waehle(b); } });
      m.querySelectorAll('.korb').forEach(k=>k.onclick=()=>{ if(!sel) return; k.querySelector('.inhalt').appendChild(sel); waehle(pool.querySelector('.wort')); });
      waehle(pool.querySelector('.wort')); },
    pruefe: (m,r) => { if(m.querySelector('.pool .wort')) return null; let ok=true; m.querySelectorAll('.korb').forEach((x,k)=>{ if([...x.querySelectorAll('.wort')].some(b=>r._e[b.dataset.j][1]!==k)){ ok=false; m._falsch.push(k); } }); return ok; },
    teil: r => r.gruppen.map(g=>g.hinweis), teilTitel: (r,k) => r.gruppen[k].name,
    lesen: r => 'Sortiere in diese Gruppen: '+r.gruppen.map(g=>g.name).join(', ')+'. Begriffe: '+r._e.map(e=>e[0]).join(', ')+'.',
    loesung: r => r.gruppen.map(g=>g.name+': '+g.begriffe.join(', ')).join(' | ')
  },
  /* Fehler finden: [falsch|richtig] im Text, die Kinder tippen die falschen Wörter an */
  fehler: {
    leer: () => du ? 'Tippe zuerst die falschen Wörter an.' : 'Tippt zuerst die falschen Wörter an.',
    zahl: r => { const n=teile(r.text).filter((_,k)=>k%2).length; return (n===1 ? 'Im Text ist 1 Wort falsch. ' : `Im Text sind ${n} Wörter falsch. `) + (du ? (n===1?'Tippe es an.':'Tippe sie an.') : (n===1?'Tippt es an.':'Tippt sie an.')); },
    html: r => { let n=0; const knopf=(w,f)=>`<button class="fw" type="button"${f===undefined?'':` data-f="${f}"`}>${w}</button>`;
      return `<div class="fzahl">${TYPEN.fehler.zahl(r)}</div><div class="fehlertext">${teile(r.text).map((t,k)=>k%2 ? knopf(ohnePunkte(t).split('|')[0], n++)
        : t.split(' ').map(w=>[...w].some(c=>istLaut(c)||'0123456789'.indexOf(c)>=0) ? knopf(w) : w).join(' ')).join('')}</div>`; },
    binden: m => m.querySelectorAll('.fw').forEach(b=>b.onclick=()=>{ b.classList.toggle('an'); TON.spiele('klick'); m.querySelector('.feedback').textContent=''; }),
    pruefe: m => { const b=[...m.querySelectorAll('.fw')]; if(!b.some(x=>x.classList.contains('an'))) return null;
      let ok=true; b.forEach(x=>{ const f=x.dataset.f; if(f!==undefined && !x.classList.contains('an')){ ok=false; m._falsch.push(+f); } if(f===undefined && x.classList.contains('an')) ok=false; }); return ok; },
    lesen: r => teile(r.text).map((t,k)=>k%2 ? ohnePunkte(t).split('|')[0] : t).join('') + ' ' + TYPEN.fehler.zahl(r),
    nachher: r => 'So ist es richtig: ' + teile(r.text).map((t,k)=>k%2 ? '<span class="richtig">'+(ohnePunkte(t).split('|')[1]||'')+'</span>' : t).join(''),
    teil: r => r.hinweise, teilName: 'Fehler',
    loesung: r => teile(r.text).filter((_,k)=>k%2).map(x=>ohnePunkte(x).split('|').join(' → ')).join(' | ')
  },
  /* Paare finden (Memory): Karten umdrehen, zusammengehörende Paare bleiben offen */
  memory: {
    html: r => { r._k = mischen([].concat(...r.paare.map((p,k)=>[[p[0],k],[p[1],k]])));
      return `<div class="fzahl">Finde ${r.paare.length} Paare.</div><div class="memory${r._k.length>8?' viele':''}">${r._k.map((c,j)=>`<button class="mk" type="button" data-j="${j}"><span>${c[0]}</span></button>`).join('')}</div>`; },
    ohneKnopf: true,
    binden: (m,r,pruefen) => { let offen=[], sperre=false; const b=[...m.querySelectorAll('.mk')];
      b.forEach(x=>x.onclick=()=>{
        if(sperre || x.classList.contains('auf')) return;
        x.classList.add('auf'); TON.spiele('karte'); if(C.vorlesen) sprich(nurText(r._k[x.dataset.j][0]));
        offen.push(x); if(offen.length<2) return;
        const a=offen[0], c=offen[1]; offen=[];
        if(r._k[a.dataset.j][1]===r._k[c.dataset.j][1]){ a.classList.add('paar'); c.classList.add('paar'); if(b.every(y=>y.classList.contains('paar'))) setTimeout(pruefen,900); }
        else { sperre=true; setTimeout(()=>{ a.classList.remove('auf'); c.classList.remove('auf'); sperre=false; }, C.vorlesen?2600:1500); }
      }); },
    pruefe: m => [...m.querySelectorAll('.mk')].every(y=>y.classList.contains('paar')),
    lesen: r => 'Finde die '+r.paare.length+' Paare, die zusammengehören. Tippe zwei Karten an.',
    loesung: r => r.paare.map(p=>`${p[0]} ↔ ${p[1]}`).join(' | ')
  }
};


/* ---------- Spielfigur ---------- */
/* ---------- Weihnachtsfiguren (nur mit CONFIG.weihnachtskarte: Weihnachts-Assistent) ----------
   Gleicher Aufbau wie FIGUREN der Engine (haut, haar, hemd = Mantel, art = Frisur), dazu weih, muetze und bart.
   bauen_escape3d.py setzt diese Datei vor FIGUREN in die Engine; figurSvg() und figur3d() zeichnen Mütze, Bart und Gürtel dazu. */
const WEIHFIGUREN = [
  { name:'Weihnachtsmann', haut:'#f1c7a0', haar:'#e6e6e6', hemd:'#c62828', art:'kurz', weih:true, muetze:'#c62828', bart:'#f4f4f4' },
  { name:'Weihnachtsfrau mit Zopf', haut:'#e8b48a', haar:'#a0522d', hemd:'#c62828', art:'zopf', weih:true, muetze:'#c62828' },
  { name:'Weihnachtsmann mit Brille', haut:'#8d5a3b', haar:'#dcdcdc', hemd:'#2e7d4f', art:'brille', weih:true, muetze:'#2e7d4f', bart:'#f4f4f4' },
  { name:'Weihnachtsfrau mit Locken', haut:'#6b432c', haar:'#1d1410', hemd:'#8e2440', art:'locken', weih:true, muetze:'#8e2440' },
  { name:'Weihnachtsmann im blauen Mantel', haut:'#c98e62', haar:'#d0d0d0', hemd:'#2f5fa8', art:'kurz', weih:true, muetze:'#2f5fa8', bart:'#f4f4f4' },
  { name:'Weihnachtsfrau mit Pferdeschwanz', haut:'#f4d2b4', haar:'#d9a441', hemd:'#d84343', art:'schwanz', weih:true, muetze:'#d84343', extra:'#2e7d4f' },
  { name:'Junger Weihnachtsmann', haut:'#b9825a', haar:'#4a2e18', hemd:'#1f5e3a', art:'kurz', weih:true, muetze:'#c62828', bart:'#5a3a1e' },
  { name:'Weihnachtsfrau mit Brille', haut:'#e9bf98', haar:'#c8c8c8', hemd:'#b0263a', art:'brille', weih:true, muetze:'#b0263a' }
];
/* Gürtel und weißer Saum am Mantel (über dem Mantel, unter den Armen) */
function weihGuertel(f){
  return `<path d="M-18 -56L18 -56L18 -50L-18 -50Z" fill="#fff"/><rect x="-17.5" y="-74" width="35" height="6" fill="#2a2a2a"/><rect x="2" y="-75.5" width="8" height="9" rx="1.5" fill="none" stroke="#e8c040" stroke-width="2.2"/>`;
}
/* Bart und Zipfelmütze (ganz oben auf dem Kopf) */
function weihKopf(f){
  const bart = f.bart ? `<path d="M-12 -111Q-14 -88 3 -84Q19 -88 18 -111Q11 -103 3 -104Q-5 -103 -12 -111Z" fill="${f.bart}"/><path d="M1 -109Q7 -114 14 -110Q8 -106 1 -109Z" fill="${f.bart}"/>` : '';
  return bart + `<path d="M-17 -122Q-13 -147 7 -147Q24 -146 31 -127L18 -122Z" fill="${f.muetze}"/><path d="M-17 -122Q-13 -147 7 -147Q24 -146 31 -127L24 -125Q19 -140 6 -140Q-6 -139 -9 -122Z" fill="#000" opacity=".12"/><rect x="-20" y="-127" width="41" height="9" rx="4.5" fill="#fff"/><circle cx="31" cy="-126" r="5.5" fill="#fff"/>`;
}

const FIGUREN = C.weihnachtskarte ? WEIHFIGUREN : [
  { name:'Forscherin mit Zopf', haut:'#f1c7a0', haar:'#6b3a1a', hemd:'#2f7d6b', art:'zopf' },
  { name:'Forscher mit Hut', haut:'#c98e62', haar:'#2a1a10', hemd:'#c0562b', art:'hut' },
  { name:'Kind mit Locken', haut:'#8d5a3b', haar:'#1d1410', hemd:'#3a6fb0', art:'locken' },
  { name:'Kind mit Kopftuch', haut:'#e8b48a', haar:'#a33b6b', hemd:'#7a4ab0', art:'tuch' },
  { name:'Kind mit Mütze', haut:'#e9bf98', haar:'#5a3a1e', hemd:'#d9a82b', art:'muetze', extra:'#c0392b' },
  { name:'Kind mit Brille', haut:'#b9825a', haar:'#2a1a10', hemd:'#d0486a', art:'brille' },
  { name:'Kind mit Dutt', haut:'#f4d2b4', haar:'#3a2214', hemd:'#e08a2b', art:'dutt' },
  { name:'Kind mit Pferdeschwanz', haut:'#7a4a30', haar:'#d9a441', hemd:'#3aa17a', art:'schwanz', extra:'#e0457b' }
];
function figurSvg(n){
  const f=FIGUREN[n]||FIGUREN[0];
  const bein=(x,k)=>`<g class="bein ${k}"><rect x="${x}" y="-50" width="9" height="47" rx="4" fill="#3b4a6b"/><ellipse cx="${x+6}" cy="-3" rx="9" ry="5" fill="#2a1a10"/></g>`;
  let kopf='';
  if(f.art==='tuch') kopf=`<path d="M-19 -112Q-21 -140 0 -140Q21 -140 19 -112Q19 -95 8 -93L-14 -93Q-21 -99 -19 -112Z" fill="${f.haar}"/><ellipse cx="4" cy="-115" rx="11" ry="13" fill="${f.haut}"/>`;
  else {
    kopf=`<circle cx="0" cy="-115" r="17" fill="${f.haut}"/>`;
    if(f.art==='zopf') kopf+=`<path d="M-15 -122Q-30 -116 -27 -98" stroke="${f.haar}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-17 -116Q-17 -136 0 -134Q16 -134 17 -119Q8 -127 -5 -125Q-12 -122 -17 -116Z" fill="${f.haar}"/>`;
    if(f.art==='hut') kopf+=`<path d="M-17 -112Q-18 -126 -6 -128L-2 -127Q-12 -122 -12 -110Z" fill="${f.haar}"/><ellipse cx="0" cy="-128" rx="27" ry="5" fill="#c9a26a"/><path d="M-15 -128Q-14 -147 0 -147Q14 -147 15 -128Z" fill="#c9a26a"/><rect x="-15" y="-134" width="30" height="5" fill="#7a5a32"/>`;
    if(f.art==='locken') kopf+=[[-14,-122],[-8,-131],[1,-134],[10,-131],[-17,-112],[15,-124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${f.haar}"/>`).join('');
    const kurz=`<path d="M-17 -116Q-17 -136 0 -134Q16 -134 17 -119Q8 -127 -5 -125Q-12 -122 -17 -116Z" fill="${f.haar}"/>`;
    if(f.art==='muetze') kopf+=`<path d="M-17 -112Q-18 -123 -8 -125L-3 -124Q-12 -119 -12 -110Z" fill="${f.haar}"/><path d="M-17 -118Q-17 -139 0 -139Q17 -139 17 -118Z" fill="${f.extra}"/><path d="M6 -120Q24 -121 29 -115L6 -115Z" fill="${f.extra}"/><circle cx="0" cy="-139" r="3" fill="#fff"/>`;
    if(f.art==='brille') kopf+=kurz+`<circle cx="8" cy="-117" r="6.5" fill="rgba(255,255,255,.35)" stroke="#222" stroke-width="2"/><path d="M1.5 -117L-8 -119" stroke="#222" stroke-width="2" stroke-linecap="round"/>`;
    if(f.art==='dutt') kopf+=kurz+`<circle cx="-5" cy="-141" r="10" fill="${f.haar}"/><path d="M-12 -135Q-5 -131 2 -135" stroke="#e8c07a" stroke-width="3" fill="none"/>`;
    if(f.art==='schwanz') kopf+=kurz+`<path d="M-14 -127Q-40 -138 -33 -110" stroke="${f.haar}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-15" cy="-126" r="4" fill="${f.extra}"/>`;
  }
  return `<ellipse cx="0" cy="-1" rx="27" ry="7" fill="rgba(0,0,0,.3)"/><g class="koerper">${bein(-11,'b1')}${bein(2,'b2')}<rect x="-30" y="-95" width="15" height="36" rx="5" fill="#8a5a2a"/><path d="M-18 -50L-16 -96Q0 -103 16 -96L18 -50Z" fill="${f.hemd}"/>${f.weih?weihGuertel(f):''}<g class="arm arm2"><rect x="-4" y="-93" width="9" height="38" rx="4" fill="${f.hemd}"/><rect x="-4" y="-93" width="9" height="38" rx="4" fill="#000" opacity=".3"/><circle cx="0.5" cy="-54" r="5" fill="${f.haut}"/><circle cx="0.5" cy="-54" r="5" fill="#000" opacity=".15"/></g><g class="arm"><rect x="-4" y="-93" width="9" height="38" rx="4" fill="${f.hemd}"/><circle cx="0.5" cy="-54" r="5" fill="${f.haut}"/></g><rect x="-5" y="-103" width="10" height="8" fill="${f.haut}"/>${kopf}<circle class="auge" cx="8" cy="-117" r="2.2" fill="#222"/><path d="M5 -108Q9 -106 12 -109" stroke="#222" stroke-width="1.6" fill="none" stroke-linecap="round"/>${f.weih?weihKopf(f):''}</g>`;
}
const BODEN_Y = 470, FIG_S = 1.15, TEMPO = 300;
const ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const welt = () => SZ.welt || { w:1000, h:600 };
const tiefe = y => { const H=welt().h; return 0.78 + Math.max(0,y-BODEN_Y)/Math.max(1,H-BODEN_Y)*0.42; };
const begrenze = (x,y) => { const w=welt(); return [Math.max(40,Math.min(w.w-40,x)), Math.max(BODEN_Y+22,Math.min(w.h-14,y))]; };
const kamera = (x,y) => { const w=welt(); return { x:Math.max(0,Math.min(w.w-1000,x-500)), y:Math.max(0,Math.min(w.h-600,y-520)) }; };
const figTrans = p => `translate(${p.x}px,${p.y}px) scale(${(tiefe(p.y)*FIG_S).toFixed(3)})`;
const kamTrans = c => `translate(${-c.x}px,${-c.y}px)`;
const vornTrans = c => `translate(${(-c.x*1.3).toFixed(1)}px,0px)`;
const lichtTrans = () => `translate(${st.pos.x-st.cam.x}px,${st.pos.y-st.cam.y-90}px)`;
function figurHtml(){
  const p=st.pos;
  return `<g class="figurpos" data-z="${p.y}" style="transform:${figTrans(p)}"><g class="richtung" style="transform:scaleX(${p.r||1})">${figurSvg(st.figur)}</g>${st.name?`<text x="0" y="-160" text-anchor="middle" font-size="18" font-weight="700" fill="#fff3cf" stroke="#2a1a08" stroke-width="4" paint-order="stroke" font-family="Andika,Arial,sans-serif">${esc(st.name)}</text>`:''}</g>`;
}
function sortiere(){
  const t=app.querySelector('.tiefe'); if(!t) return;
  [...t.children].sort((a,b)=>(+a.dataset.z)-(+b.dataset.z)).forEach(n=>t.appendChild(n));
}
function laufe(x, y, danach){
  if(st.laeuft) return;
  const g=app.querySelector('.figurpos'), w=app.querySelector('.welt'); if(!g){ danach&&danach(); return; }
  [x,y]=begrenze(x,y);
  const dx=x-st.pos.x, dy=y-st.pos.y, weg=Math.sqrt(dx*dx+dy*dy);
  if(Math.abs(dx)>4) st.pos.r = dx<0 ? -1 : 1;
  g.querySelector('.richtung').style.transform=`scaleX(${st.pos.r||1})`;
  const dauer = ruhig ? 0 : Math.min(2.6, weg/TEMPO);
  const nachVorn = y>st.pos.y;
  st.pos.x=x; st.pos.y=y; st.cam=kamera(x,y);
  if(nachVorn){ g.dataset.z=y; sortiere(); g.getBoundingClientRect(); }
  const v=app.querySelector('.vorn'), li=app.querySelector('.licht');
  const trans=s=>{ g.style.transition=s; [w,v,li].forEach(e=>{ if(e) e.style.transition=s; }); };
  const setz=()=>{ g.style.transform=figTrans(st.pos); if(w) w.style.transform=kamTrans(st.cam); if(v) v.style.transform=vornTrans(st.cam); if(li) li.style.transform=lichtTrans(); };
  const fertig=()=>{ g.classList.remove('laeuft'); trans(''); g.dataset.z=y; sortiere(); st.laeuft=false; danach&&danach(); };
  if(dauer<0.05){ setz(); fertig(); return; }
  st.laeuft=true; g.classList.add('laeuft');
  trans(`transform ${dauer}s linear`); setz();
  setTimeout(fertig, dauer*1000+60);
}
const objUrsprung = o => { const s=(o.wand||o.boden===undefined)?1:tiefe(o.boden); return { s, y:(o.wand||o.boden===undefined)?o.y:o.boden-(o.fuss||0)*s }; };
function standplatz(o){
  if(o.wand || o.boden===undefined) return [o.x, BODEN_Y+45];
  const s=tiefe(o.boden), seite = st.pos.x < o.x ? -1 : 1;
  return [o.x + seite*(o.fx ?? 70)*s, o.boden+18];
}
function belegung(r=st.raum){
  const def=raumDef(r), alle=[...(def.objekte||[]), ...(def.infoObjekte||[])], nR=(def.objekte||[]).length;
  const rolle=alle.map(()=>null), rae=liste(r), inf=C.raeume[r].infos||[];
  const setze=(liste,typ,bevorzugt)=>{
    liste.forEach((x,k)=>{ const o=(x.ort|0)-1; if(o>=0 && o<alle.length && !rolle[o]) rolle[o]={typ,k}; });
    liste.forEach((x,k)=>{ if(rolle.some(y=>y&&y.typ===typ&&y.k===k)) return;
      const reihe=bevorzugt(); const f=reihe.find(j=>!rolle[j]); if(f!==undefined) rolle[f]={typ,k}; });
  };
  const idx=alle.map((_,j)=>j);
  setze(rae,'r',()=>idx);
  setze(inf,'i',()=>idx.slice(nR).concat(idx.slice(0,nR)));
  return { alle, rolle, slotR:k=>rolle.findIndex(y=>y&&y.typ==='r'&&y.k===k), slotI:k=>rolle.findIndex(y=>y&&y.typ==='i'&&y.k===k) };
}
function objR(i){ const b=belegung(); return b.alle[b.slotR(i)]; }
function objI(k){ const b=belegung(); return b.alle[b.slotI(k)]; }
function zumGegenstand(i){ const [x,y]=standplatz(objR(i)); laufe(x, y, ()=>oeffneRaetsel(i)); }
function zurInfo(k){ const [x,y]=standplatz(objI(k)); laufe(x, y, ()=>zeigeInfo(k)); }
function zurLeere(j){ const [x,y]=standplatz(belegung().alle[j]); laufe(x, y, ()=>meldeKurz(W.nichts)); }
function meldeKurz(text){
  const sz=app.querySelector('.szene'); if(!sz) return;
  let t=sz.querySelector('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; sz.appendChild(t); }
  t.textContent=text; t.classList.add('an'); clearTimeout(t._z); t._z=setTimeout(()=>t.classList.remove('an'),2200);
}
function zurTuer(){
  const offen=noetig()-st.geloest.size;
  laufe(raumDef().tuerX||500, BODEN_Y+30, ()=>{ if(offen>0) meldeKurz(W.erstRaetsel+' '+(offen===1?'Noch 1 Rätsel ist offen.':'Noch '+offen+' Rätsel sind offen.')); else oeffneSchloss(); });
}
document.addEventListener('keydown',e=>{
  const richt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!richt || !app.querySelector('.welt') || document.querySelector('.modal-bg')) return;
  e.preventDefault(); laufe(st.pos.x+richt[0]*70, st.pos.y+richt[1]*45);
});
function zeigeInfo(k){ antippen(`.obj[data-info="${k}"]`, ()=>infoFenster(k)); }
const kartenZahl = () => `🃏 ${st.karten.length}/${C.raeume.reduce((s,r)=>s+(r.infos||[]).length,0)}`;
/* Karten in der Reihenfolge der Mappe: nach Raum, im Raum nach Fund */
const mappeListe = () => C.raeume.flatMap((R,r)=>st.karten.filter(x=>x.raum===r));
function zeigeMappe(ton,zuletzt){
  if(ton!==false) TON.spiele('klick');
  const liste=mappeListe();
  const teil = liste.length ? `<p class="center gkhinweis">👆 ${du?'Tippe eine Karte an. Dann siehst du sie groß.':'Tippt eine Karte an. Dann seht ihr sie groß.'}</p>` + C.raeume.map((R,r)=>{ const ks=liste.map((x,i)=>({x,i})).filter(o=>o.x.raum===r); if(!ks.length) return '';
      return `<h3 class="mr">${R.name||raumDef(r).titel}</h3><div class="mappe-raster">${ks.map(o=>`<button type="button" class="sk" data-k="${o.i}"><span class="skt">${o.x.titel}</span><span class="skp">${o.x.text}</span><span class="gkzoom" aria-hidden="true">🔍</span></button>`).join('')}</div>`; }).join('')
    : `<p class="center">${du?'Du hast noch keine Karten. Tippe Gegenstände an, an denen kein Rätsel liegt: Dort findest du Wissenskarten.':'Ihr habt noch keine Karten. Tippt Gegenstände an, an denen kein Rätsel liegt: Dort findet ihr Wissenskarten.'}</p>`;
  const m=modal(`<div class="mkopf"><h2>🃏 ${du?'Deine':'Eure'} Wissensmappe</h2><button class="x" aria-label="Schließen">×</button></div>${teil}<div class="aktionen mitte"><button class="btn ok">Zurück zum Spiel</button></div>`);
  m.querySelector('.ok').onclick=schliesse;
  m.querySelectorAll('.sk').forEach(b=>b.onclick=()=>grosseKarte(+b.dataset.k));
  const alt=zuletzt==null?null:m.querySelector(`.sk[data-k="${zuletzt}"]`);
  if(alt){ alt.focus({preventScroll:true}); alt.scrollIntoView({block:'center'}); }
}
/* Eine Wissenskarte groß zeigen, mit Blättern */
function grosseKarte(i,knopf){
  const liste=mappeListe(), n=liste.length; if(!n) return;
  i=(i+n)%n; const x=liste[i];
  TON.spiele('klick');
  const raum=C.raeume[x.raum]||{}, rname=raum.name||raumDef(x.raum).titel;
  const m=modal(`<div class="mkopf"><h2>🃏 Wissenskarte ${i+1} von ${n}</h2>${vorKnopf()}<button class="x" aria-label="Schließen">×</button></div>
    <div class="gk"><div class="gkraum">${rname}</div><h3>${x.titel}</h3><p>${x.text}</p></div>
    <div class="aktionen mitte gkknoepfe">${n>1?'<button class="btn zweit gkzur" aria-label="Vorige Karte">◀</button>':''}<button class="btn ok">Zur Mappe</button>${n>1?'<button class="btn zweit gkvor" aria-label="Nächste Karte">▶</button>':''}</div>`,
    { vorlesen: ()=>nurText(x.titel+'. '+x.text) });
  m.dataset.gk=i;
  m.querySelector('.ok').onclick=()=>zeigeMappe(false,i);
  const z=m.querySelector('.gkzur'), v=m.querySelector('.gkvor');
  if(z) z.onclick=()=>grosseKarte(i-1,'gkzur');
  if(v) v.onclick=()=>grosseKarte(i+1,'gkvor');
  (m.querySelector('.'+(knopf||'ok'))||m.querySelector('.ok')).focus();
}
document.addEventListener('keydown',e=>{
  const m=document.querySelector('.modal[data-gk]'); if(!m || e.repeat || (e.key!=='ArrowLeft' && e.key!=='ArrowRight')) return;
  e.preventDefault(); grosseKarte(+m.dataset.gk + (e.key==='ArrowRight'?1:-1));
});
function zeigeKarte(){
  TON.spiele('klick');
  const n=C.raeume.length;
  const orte=C.raeume.map((R,r)=>{ const z=r<st.raum?'fertig':r===st.raum?'hier':'offen';
    return `<div class="ort ${z}"><div class="punkt">${z==='fertig'?'✓':z==='hier'?'📍':r+1}</div><div class="oname">${R.name||raumDef(r).titel}</div></div>`; }).join('')+`<div class="ort ziel"><div class="punkt">🚪</div><div class="oname">Ausgang</div></div>`;
  const m=modal(`<div class="mkopf"><h2>🗺️ Karte</h2><button class="x" aria-label="Schließen">×</button></div><p class="center">${du?'Hier bist du gerade: der Ort mit dem Stecknadel-Zeichen. So geht der Weg weiter.':'Hier seid ihr gerade: der Ort mit dem Stecknadel-Zeichen. So geht der Weg weiter.'}</p><div class="weg" style="grid-template-columns:repeat(${n+1},1fr)">${orte}</div><div class="aktionen mitte"><button class="btn ok">Zurück zum Spiel</button></div>`);
  m.querySelector('.ok').onclick=schliesse;
}
function infoFenster(k){
  const o=objI(k), inf=(C.raeume[st.raum].infos||[])[k]||{}, kk=st.raum+'-'+k, neuKarte=!st.kartenSet.has(kk);
  if(neuKarte){ st.kartenSet.add(kk); st.karten.push({ raum:st.raum, titel:inf.titel||o.name, text:inf.text||'' }); speichere(); }
  const bild = inf.bild ? `<figure class="lernbild"><img src="${esc(ohnePunkte(inf.bild))}" alt="${esc(ohnePunkte(inf.titel||o.name))}" referrerpolicy="no-referrer" onerror="this.parentNode.remove()">${inf.quelle?`<figcaption>${inf.quelle}</figcaption>`:''}</figure>` : '';
  const m=modal(`<div class="mkopf"><h2>${o.name}</h2>${vorKnopf()}<button class="x" aria-label="Schließen">×</button></div>
    <div class="keinraetsel">💡 ${W.keinRaetsel}</div>${neuKarte?`<div class="neukarte">🃏 ${du?'Neue Wissenskarte! Sie liegt jetzt in deiner Mappe.':'Neue Wissenskarte! Sie liegt jetzt in eurer Mappe.'}</div>`:''}${inf.titel?`<h3>${inf.titel}</h3>`:''}${bild}<p>${inf.text||''}</p>
    <div class="aktionen mitte"><button class="btn ok">Weiter erkunden</button></div>`, { vorlesen: ()=>nurText((inf.titel?inf.titel+'. ':'')+(inf.text||'')),
      danach: neuKarte ? ()=>{ TON.spiele('karte'); const mp=app.querySelector('.mappe');
        fliege(`<div>🃏<br>${inf.titel||o.name}</div>`, 'karte', { x:innerWidth/2, y:innerHeight/2 }, mp, ()=>{ if(mp){ mp.textContent=kartenZahl(); mp.classList.remove('bump'); void mp.offsetWidth; mp.classList.add('bump'); } }); } : null });
  const b=m.querySelector('.ok'); b.onclick=schliesse; b.focus();
}

/* ---------- Startseite ---------- */
function raumDef(r=st.raum){
  const n=r % SZ.raeume.length, d=SZ.raeume[n], e=(E.raeume||[])[n];
  if(!e) return d;
  const misch=(a,b)=>(a||[]).map((o,k)=>Object.assign({}, o, (b||[])[k] || {}));
  return Object.assign({}, d, { titel: e.titel || d.titel, intro: e.intro || d.intro, introDu: e.introDu || (e.intro ? null : d.introDu),
    objekte: misch(d.objekte, e.objekte), infoObjekte: misch(d.infoObjekte, e.infoObjekte) });
}
/* Code fuer jedes Schloss wird bei jedem Spielstart neu ausgelost: verschiedene Ziffern, Stellen gemischt */
const LOS = {};
function los(r,n){
  if(!LOS[r] || LOS[r].z.length!==n) LOS[r] = { z: mischen([0,1,2,3,4,5,6,7,8,9]).slice(0,n), s: mischenAnders([...Array(n)].map((_,k)=>k+1)) };
  return LOS[r];
}
function liste(r=st.raum){
  const max = raumDef(r).objekte.length, rae=(C.raeume[r].raetsel||[]).slice(0,max), l=los(r,rae.length);
  return rae.map((x,i)=>({ ...x, i,
    symbol: SZ.symbole[i % SZ.symbole.length], symbolName: SYMNAMEN[i % SZ.symbole.length],
    stelle: l.s[i], ziffer: l.z[i] }));
}
/* Wie viele Rätsel müssen gelöst sein, bevor das Schloss geht? alleRaetsel: false = eins weniger */
function noetig(){ const n=liste().length; return C.alleRaetsel===false ? Math.max(1,n-1) : n; }
function start(){
  document.title = C.spielname ? ohnePunkte(C.spielname) : 'Escape Room – '+ohnePunkte(C.titel);
  const anzahl = C.raeume.reduce((s,r,i)=>s+liste(i).length,0);
  const story = fuell(C.einleitung||T.einleitung);
  app.innerHTML = `<div class="start">${SZ.emblem}
    <div class="szname">${SZNAME}</div>
    <h1>${C.spielname||C.titel}</h1>${C.untertitel?`<div class="unter">${C.untertitel}</div>`:''}
    <div class="chips">${C.fach?`<span class="chip">${C.fach}</span>`:''}<span class="chip">${isNaN(parseInt(C.klasse,10))?C.klasse:"Klasse "+C.klasse}</span><span class="chip">${C.raeume.length} ${C.raeume.length===1?'Raum':'Räume'}</span><span class="chip">${anzahl} Rätsel</span><span class="chip">${mitTimer?C.timerMinuten+' Minuten':'ohne Zeitlimit'}</span></div>
    <div class="story">${vorKnopf()}${story}</div>
    <div class="namelabel">${W.figurFrage}</div>
    <div class="figwahl">${FIGUREN.map((f,k)=>`<button class="fig${k===st.figur?' an':''}" data-k="${k}" aria-label="${f.name}" title="${f.name}"><svg viewBox="-45 -152 90 160" aria-hidden="true">${figurSvg(k)}</svg></button>`).join('')}</div>
    ${staendeHtml()}
    <label class="namelabel" for="name">${W.nameFrage}</label>
    <input class="namefeld" id="name" type="text" maxlength="40" autocomplete="off" placeholder="${W.namePlatz}"><br>
    <button class="btn gross" id="los">${T.startKnopf}</button></div>`;
  const v=app.querySelector('.story .vor'); if(v) v.onclick=()=>sprich(nurText(story));
  app.querySelectorAll('.fig').forEach(b=>b.onclick=()=>{ st.figur=+b.dataset.k; app.querySelectorAll('.fig').forEach(x=>x.classList.toggle('an',x===b)); });
  const beginne = () => { st.start=Date.now(); if(mitTimer) st.tid=setInterval(tick,1000); zeigeRaum(true); };
  const weiter = name => {
    const s=SPEICHER.lies().staende[name];
    try { if(!s) throw 0; ladeStand(s); } catch(e) { loescheStand(name); st.name=name; return beginne(); }
    TON.init(); TON.spiele('klick'); if(mitTimer) st.tid=setInterval(tick,1000); zeigeRaum(false);
  };
  app.querySelectorAll('.stand .weiter').forEach(b=>b.onclick=()=>weiter(b.dataset.n));
  app.querySelectorAll('.stand .loesch').forEach(b=>b.onclick=()=>{ loescheStand(b.dataset.n); start(); });
  document.getElementById('los').onclick = () => {
    TON.init(); TON.spiele('klick'); st.name = document.getElementById('name').value.trim();
    const alt = SPEICHER.lies().staende[st.name];
    if(!alt) return beginne();
    const m=modal(`<div class="mkopf"><h2>${'Spielstand gefunden'}</h2></div><p>${st.name?esc(st.name)+': ':''}Es gibt schon einen gespeicherten Spielstand (Raum ${(alt.raum|0)+1} von ${C.raeume.length}).</p><div class="aktionen mitte"><button class="btn weiterspielen">Weiterspielen</button><button class="btn zweit neuanfang">Neu anfangen</button></div>`,{ schliessbar:false });
    m.querySelector('.weiterspielen').onclick=()=>{ const n=st.name; schliesse(); weiter(n); };
    m.querySelector('.neuanfang').onclick=()=>{ schliesse(); loescheStand(st.name); beginne(); };
  };
}

/* ---------- Raum ---------- */
function zeigeRaum(neu){
  const def=raumDef(), rl=liste(), R=C.raeume[st.raum], infos=R.infos||[];
  if(neu){ const [x,y]=begrenze(def.tuerX||500, BODEN_Y+60); st.pos={ x, y, r:1 }; }
  st.cam=kamera(st.pos.x, st.pos.y);
  const alle = st.geloest.size>=noetig();
  let wand='', tief=[], marken='';
  const lege = (o, html) => { const u=objUrsprung(o), tr=`translate(${o.x} ${u.y})${u.s!==1?` scale(${u.s.toFixed(3)})`:''}`;
    if(o.wand || o.boden===undefined) wand += html(tr); else tief.push({ z:o.boden, html:html(tr) }); };
  const bel=belegung();
  bel.alle.forEach((o,j)=>{ const ro=bel.rolle[j];
    if(ro && ro.typ==='r'){ const i=ro.k, r=rl[i], g=st.geloest.has(i);
      const glitz = g ? '' : `<g class="glitz" style="animation-delay:${(Math.random()*2.6).toFixed(2)}s"><path transform="translate(${o.bx||0} ${(o.by??-60)-16})" d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#fff6b0" stroke="#e8b830" stroke-width="1.5"/></g>`;
      lege(o, tr=>`<g class="obj${g?' geloest':''}" data-i="${i}" data-z="${o.boden||0}" tabindex="0" role="button" aria-label="${esc(o.name)}" transform="${tr}"><g class="innen">${o.zeichne()}</g>${glitz}</g>`);
      if(g){ const u=objUrsprung(o); marken += `<g transform="translate(${o.x+(o.bx||0)*u.s} ${u.y+(o.by??-60)*u.s})"><g class="badge${st.neu===i?' neu':''}">${badge(r)}</g></g>`; } }
    else lege(o, tr=>`<g class="obj ${ro?'info':'leer'}" ${ro?`data-info="${ro.k}"`:`data-leer="${j}"`} data-z="${o.boden||0}" tabindex="0" role="button" aria-label="${esc(o.name)}" transform="${tr}"><g class="innen">${o.zeichne()}</g></g>`); });
  tief.push({ z:st.pos.y, html:figurHtml() });
  tief.sort((a,b)=>a.z-b.z);
  const frischI=st.neu; st.neu=-1;
  const nr=st.raum % SZ.raeume.length;
  const fund = rl.filter(r=>st.geloest.has(r.i)).map(r=>`<span class="f" data-i="${r.i}" title="${symbolModus?r.symbolName:'Stelle '+r.stelle}">${symbolModus?sym(r.symbol):`<small>${r.stelle}.</small>`}${r.ziffer}</span>`).join('') || `<span class="leer">Noch keine ${zw('Ziffern')} gefunden</span>`;
  const raumName = R.name || def.titel;
  app.innerHTML = `<div class="hud"><div class="raum">Raum ${st.raum+1} von ${C.raeume.length}: ${raumName}<span class="punkte">${C.raeume.map((_,k)=>k<st.raum?'●':k===st.raum?'◉':'○').join('')}</span></div>
     <div class="fund">${fund}</div>
     <div class="hudrechts">${st.name?`<span class="namechip">${esc(st.name)}</span>`:''}${mitTimer?'<div class="timer"></div>':''}<button class="btn zweit wegkarte" title="Karte">🗺️</button><button class="btn zweit mappe" title="Wissensmappe">${kartenZahl()}</button><button class="btn zweit hilfe ton" title="Ton an oder aus">${TON.an?'🔊':'🔇'}</button><button class="btn zweit hilfe hb" title="Spielanleitung">?</button></div></div>
    <div class="auftrag">${alle?(st.geloest.size<rl.length?W.genug:W.bereit):`${W.auftrag} &nbsp;<b>Gelöst: ${st.geloest.size} von ${rl.length}</b>`}</div>
    <div class="szene"><svg viewBox="0 0 1000 600" role="img" aria-label="${esc(ohnePunkte(raumName))}"><g class="welt" style="transform:${kamTrans(st.cam)}">${def.hintergrund()}<g class="amb">${SZ.ambiente?SZ.ambiente(nr):''}</g>${SZ.tuer(rl.length,alle,def)}${wand}<g class="tiefe">${tief.map(t=>t.html).join('')}</g>${marken}</g>${lichtHtml(def)}<g class="vorn amb" style="transform:${vornTrans(st.cam)}">${SZ.vordergrund?SZ.vordergrund(nr):''}</g>${SZ.vignette||''}</svg></div>`;
  zeichneTimer();
  const svg=app.querySelector('.szene svg');
  svg.addEventListener('click',e=>{
    if(e.target.closest('.obj,.tuer')) return;
    const r=svg.getBoundingClientRect(), bx=svg.clientLeft||0, by=svg.clientTop||0, bw=svg.clientWidth||r.width, bh=svg.clientHeight||r.height;
    laufe((e.clientX-r.left-bx)/bw*1000 + st.cam.x, (e.clientY-r.top-by)/bh*600 + st.cam.y);
  });
  app.querySelectorAll('.obj').forEach(g=>{
    const f = g.dataset.info!==undefined ? ()=>zurInfo(+g.dataset.info) : (g.dataset.leer!==undefined ? ()=>zurLeere(+g.dataset.leer) : ()=>zumGegenstand(+g.dataset.i));
    g.addEventListener('click',f); g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); f(); } }); });
  const t=app.querySelector('.tuer'); t.addEventListener('click',zurTuer); t.addEventListener('keydown',e=>{ if(e.key==='Enter') zurTuer(); });
  app.querySelector('.hb').onclick = anleitung; app.querySelector('.mappe').onclick = zeigeMappe; app.querySelector('.wegkarte').onclick = zeigeKarte;
  app.querySelector('.ton').onclick = e => { TON.an=!TON.an; e.currentTarget.textContent=TON.an?'🔊':'🔇'; TON.spiele('klick'); };
  if(frischI>=0){
    const rr=app.querySelector('.richtung'); if(rr && !ruhig){ rr.classList.add('jubel'); setTimeout(()=>rr.classList.remove('jubel'),2200); }
    const ch=app.querySelector(`.fund .f[data-i="${frischI}"]`), sz=app.querySelector('.szene').getBoundingClientRect();
    if(ch){ ch.style.visibility='hidden'; TON.spiele('flug'); fliege(`<div>${rl[frischI].ziffer}</div>`, 'zflug', { x:sz.left+sz.width/2, y:sz.top+sz.height/2 }, ch, ()=>{ ch.style.visibility=''; ch.classList.add('pulst'); }); }
  }
  if(neu) meldung(raumName, fuell(R.text || (du && def.introDu) || def.intro), 'Los geht&rsquo;s');
  speichere();
}
function lichtHtml(def){
  const L=def.licht; if(!L) return '';
  const f=L.farbe||'#000', d=L.dunkel||.5, x=st.pos.x-st.cam.x, y=st.pos.y-st.cam.y-90;
  return (L.ton?`<rect class="tont" width="1000" height="600" fill="${L.ton}" opacity="${L.a||.15}"/>`:'')
    + (L.spot?`<defs><radialGradient id="lichtG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${L.r||330}"><stop offset="0" stop-color="${f}" stop-opacity="0"/><stop offset=".55" stop-color="${f}" stop-opacity="${(d*.3).toFixed(2)}"/><stop offset="1" stop-color="${f}" stop-opacity="${d}"/></radialGradient></defs><g class="licht" style="transform:translate(${x}px,${y}px)"><rect x="-1700" y="-1700" width="3400" height="3400" fill="url(#lichtG)"/></g>`:'');
}
function badge(r){
  const z=`font-family="Andika,Arial,sans-serif" font-weight="700" fill="#2a1a08" text-anchor="middle"`;
  return `<rect x="-40" y="-23" width="80" height="46" rx="9" fill="#f4e2b0" stroke="#8a6420" stroke-width="3"/>` + (symbolModus
    ? `<use href="#sym-${r.symbol}" x="-37" y="-18" width="36" height="36" color="#1f3f55"/><text x="18" y="12" font-size="32" ${z}>${r.ziffer}</text>`
    : `<text x="0" y="7" font-size="28" ${z}>${r.ziffer}</text><text x="0" y="19" font-size="10" ${z}>Stelle ${r.stelle}</text>`);
}
function anleitung(){
  const a=W.anl;
  meldung('So funktioniert es', `<b>1.</b> ${a[0]}<br><b>2.</b> ${a[1]}${symbolModus?' mit einem Zeichen':' und die passende Stelle'}.<br><b>3.</b> ${a[2]}<br><b>4.</b> ${a[3]}${mitTimer&&C.hinweisStrafeSekunden>0?` (kostet ${C.hinweisStrafeSekunden} Sekunden)`:''}.<br><br>${a[4]}`, 'Verstanden');
}

/* ---------- Rätsel ---------- */
function oeffneRaetsel(i){
  if(st.geloest.has(i)) return raetselFenster(i);
  antippen(`.obj[data-i="${i}"]`, ()=>raetselFenster(i));
}
function raetselFenster(i){
  const r=liste()[i], o=objR(i);
  if(st.geloest.has(i)) return zeigeFund(r,o,false);
  const typ=TYPEN[r.typ]; if(!typ){ meldung('Fehler',`Unbekannter Rätseltyp: ${esc(r.typ)}`); return; }
  const key=st.raum+'-'+i;
  const koerper=typ.html(r);
  const m=modal(`<div class="mkopf"><h2>${o.name}</h2>${vorKnopf()}<button class="x" aria-label="Schließen">×</button></div>
    <div class="frage">${r.frage||''}</div><div class="koerper">${koerper}</div>
    <div class="feedback" aria-live="polite"></div>
    <div class="aktionen">${typ.ohneKnopf?'':'<button class="btn pruefen">Prüfen</button>'}<button class="btn zweit hinweis">Hinweis</button></div>
    <div class="hinweistext" hidden></div>`, { vorlesen: ()=>nurText((r.frage||'')+' '+typ.lesen(r)) });
  const fb=m.querySelector('.feedback'), hb=m.querySelector('.hinweis');
  const pruefen=()=>{
    m._falsch=[]; const erg=typ.pruefe(m,r); m._geprueft=true;
    if(erg===null){ fb.className='feedback bad'; fb.textContent=typ.leer ? typ.leer() : W.alleTeile; return; }
    if(erg){ st.geloest.add(i); st.neu=i; zeigeFund(r,o,true); return; }
    st.fehler[key]=(st.fehler[key]||0)+1;
    fb.className='feedback bad'; fb.textContent=T.falsch[(st.fehler[key]-1)%T.falsch.length]; wackeln(m); TON.spiele('falsch');
    if(st.fehler[key]>=2) hb.classList.add('puls');
  };
  typ.binden && typ.binden(m,r,pruefen);
  const pb=m.querySelector('.pruefen'); if(pb) pb.onclick=pruefen;
  hb.onclick=()=>{
    const ht=m.querySelector('.hinweistext'); hb.classList.remove('puls');
    let extra='';
    if(!st.hinweisSet.has(key)){ st.hinweisSet.add(key); st.hinweise++; if(mitTimer&&C.hinweisStrafeSekunden>0){ st.rest-=C.hinweisStrafeSekunden; zeichneTimer(); extra=` <small>(−${C.hinweisStrafeSekunden} Sek.)</small>`; } }
    let h=r.hinweis||W.lesen;
    const th=typ.teil ? typ.teil(r) : null;
    if(th && m._falsch && m._falsch.length){ const t=m._falsch.filter(k=>th[k]).map(k=>`<br><b>${typ.teilTitel?typ.teilTitel(r,k):typ.teilName+' '+(k+1)}:</b> ${th[k]}`); if(t.length) h=t.join(''); }
    else if(th && th.some(Boolean) && !m._geprueft) h=(r.hinweis?r.hinweis+'<br>':'')+W.erstPruefen;
    ht.innerHTML=`${vorKnopf()}<b>${T.hinweisGeber}</b> ${h}${extra}`; ht.hidden=false;
    const vk=ht.querySelector('.vor'); if(vk) vk.onclick=()=>sprich(nurText(h));
    speichere();
  };
}
function zeigeFund(r,o,frisch){
  const tn=TYPEN[r.typ], nachher=(frisch && tn && tn.nachher) ? tn.nachher(r) : '';
  const satz = symbolModus ? `Das Zeichen <b>${r.symbolName}</b> steht für die ${zw('Ziffer')} <b>${r.ziffer}</b>. ${W.merken}` : `Die ${zw('Ziffer')} <b>${r.ziffer}</b> gehört an die <b>${r.stelle}. Stelle</b> des Schlosses. ${W.merken}`;
  const m=modal(`<div class="mkopf"><h2>${frisch?T.richtig:o.name}</h2>${vorKnopf()}${frisch?'':'<button class="x" aria-label="Schließen">×</button>'}</div>
    ${nachher?`<div class="erklaerung">${nachher}</div>`:''}${frisch&&r.erklaerung?`<div class="erklaerung">${r.erklaerung}</div>`:''}
    <p class="center">${o.fund||W.gefunden}</p>
    <div class="tafel">${symbolModus?sym(r.symbol):''}<div><span class="z">${r.ziffer}</span>${symbolModus?'':`<small>Stelle ${r.stelle}</small>`}</div></div>
    <p class="center">${satz}</p>
    <div class="aktionen mitte"><button class="btn ok">Weiter</button></div>`, { danach: frisch ? ()=>zeigeRaum() : null, vorlesen: ()=>nurText((nachher?nachher+' ':'')+(frisch&&r.erklaerung?r.erklaerung+' ':'')+satz) });
  const b=m.querySelector('.ok'); b.onclick=schliesse; b.focus();
  if(frisch){ const q=m.querySelector('.tafel').getBoundingClientRect(); konfetti(q.left+q.width/2, q.top+q.height/2); TON.spiele('richtig'); }
}

/* ---------- Schloss ---------- */
function oeffneSchloss(){
  const sortiert=[...liste()].sort((a,b)=>a.stelle-b.stelle), werte=sortiert.map(()=>0);
  const text = symbolModus ? T.schlossSymbol : T.schlossStelle;
  const frei = sortiert.some(r=>!st.geloest.has(r.i));
  /* Die gefundenen Zeichen und Zahlen stehen auch im Fenster (in der Reihenfolge der Leiste, nicht der Räder) */
  const funde = liste().filter(r=>st.geloest.has(r.i));
  const fundHtml = funde.length ? `<div class="schlossfunde"><span class="sfk">${du?'Deine':'Eure'} Funde:</span><div class="fund">${funde.map(r=>`<span class="f" title="${symbolModus?r.symbolName:'Stelle '+r.stelle}">${symbolModus?sym(r.symbol):`<small>${r.stelle}.</small>`}${r.ziffer}</span>`).join('')}</div></div>` : '';
  const fundText = funde.length ? ' '+(du?'Deine':'Eure')+' Funde: '+funde.map(r=>(symbolModus?r.symbolName:r.stelle+'. Stelle')+' '+r.ziffer).join(', ')+'.' : '';
  const m=modal(`<div class="mkopf"><h2>${T.schlossTitel}</h2>${vorKnopf()}<button class="x" aria-label="Schließen">×</button></div>
    <p>${text}${frei?' '+W.radFrei:''}</p>
    ${fundHtml}
    <div class="buegel"><svg viewBox="0 0 70 62" aria-hidden="true"><path class="bg" d="M16 30V20A19 19 0 0 1 54 20V30" fill="none" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/><rect class="kasten" x="8" y="30" width="54" height="30" rx="6" fill="#d8a73a" stroke="#6b4a1c" stroke-width="3"/><circle cx="35" cy="42" r="4" fill="#3a2610"/><rect x="33" y="44" width="4" height="9" fill="#3a2610"/></svg></div>
    <div class="schloss">${sortiert.map((r,k)=>{ const f=!st.geloest.has(r.i); return `<div class="rad${f?' frei':''}" data-k="${k}"><div class="sy" title="${symbolModus?r.symbolName:''}">${symbolModus?sym(r.symbol):(k+1)+'.'}</div><button class="hoch" aria-label="Ziffer erhöhen"${f?' disabled':''}>▲</button><div class="zahl">${f?'?':0}</div><button class="runter" aria-label="Ziffer verringern"${f?' disabled':''}>▼</button></div>`; }).join('')}</div>
    <div class="feedback" aria-live="polite"></div>
    <div class="aktionen mitte"><button class="btn oeffnen">Schloss öffnen</button></div>`, { vorlesen: ()=>nurText(text+(frei?' '+W.radFrei:''))+fundText });
  m.querySelectorAll('.rad:not(.frei)').forEach(rad=>{ const k=+rad.dataset.k, z=rad.querySelector('.zahl');
    const setze=d=>{ werte[k]=(werte[k]+d+10)%10; z.textContent=werte[k]; z.classList.remove('roll','ab'); void z.offsetWidth; z.classList.add('roll'); if(d<0) z.classList.add('ab'); TON.spiele('tick'); };
    rad.querySelector('.hoch').onclick=()=>setze(1); rad.querySelector('.runter').onclick=()=>setze(-1); z.onclick=()=>setze(1);
    rad.addEventListener('wheel',e=>{ e.preventDefault(); setze(e.deltaY<0?1:-1); },{passive:false}); });
  m.querySelector('.oeffnen').onclick=()=>{
    const bg=m.querySelector('.buegel');
    if(sortiert.every((r,k)=>!st.geloest.has(r.i)||werte[k]===+r.ziffer)){ bg.classList.add('offen'); TON.spiele('auf'); m.querySelector('.oeffnen').disabled=true; setTimeout(()=>{ schliesse(); tuerAuf(); }, ruhig?0:1400); }
    else { const fb=m.querySelector('.feedback'); fb.className='feedback bad'; fb.textContent=T.schlossFalsch; wackeln(m); TON.spiele('falsch'); bg.classList.remove('nein'); void bg.offsetWidth; bg.classList.add('nein'); }
  };
}
function tuerAuf(){
  const t=app.querySelector('.tuer'); t.classList.remove('bereit'); t.classList.add('offen'); TON.spiele('tuer');
  const sv=app.querySelector('.szene svg'), von=st.raum;
  if(sv && !ruhig) setTimeout(()=>{ sv.style.transformOrigin=(((raumDef().tuerX||500)-st.cam.x)/10)+'% 55%'; sv.style.transition='transform 1.3s ease-in'; sv.style.transform='scale(1.8)'; },900);
  const g=app.querySelector('.figurpos');
  if(g && !ruhig) setTimeout(()=>{ g.classList.add('laeuft'); const tx=raumDef().tuerX||500; g.style.transition='transform 1s linear, opacity 1s ease-in'; g.style.transform=`translate(${tx}px,${BODEN_Y}px) scale(${(tiefe(BODEN_Y)*FIG_S*.75).toFixed(3)})`; g.style.opacity='0'; },900);
  setTimeout(()=>blende(()=>{ st.raum++; st.geloest=new Set(); if(st.raum>=C.raeume.length) ende(); else zeigeRaum(true); }, von),1900);
}
function reiseHtml(von,nach){
  let r=''; for(let k=0;k<C.raeume.length;k++){ if(k>0) r+=`<div class="lin${k<=von?' da':''}">${k===nach?'<i></i>':''}</div>`; r+=`<div class="pkt${k<=von?' da':''}${k===nach?' neu':''}">${k+1}</div>`; }
  return `<div class="reise"><div class="fg laeuft"><svg viewBox="-45 -152 90 160" aria-hidden="true">${figurSvg(st.figur)}</svg></div><div class="route">${r}</div><h2>Raum ${nach+1}: ${C.raeume[nach].name||raumDef(nach).titel}</h2></div>`;
}
function blende(mitte, von){
  let b=document.querySelector('.blende'); if(!b){ b=document.createElement('div'); b.className='blende'; document.body.appendChild(b); }
  const reise = von!==undefined && von+1<C.raeume.length && !ruhig;
  b.innerHTML = reise ? reiseHtml(von,von+1) : '';
  b.classList.add('an'); setTimeout(()=>{ mitte(); window.scrollTo(0,0); b.classList.remove('an'); setTimeout(()=>{ b.innerHTML=''; },800); }, reise ? 2300 : 750);
}

/* ---------- Zeit ---------- */
function tick(){ st.rest--; zeichneTimer(); if(st.rest%5===0) speichere(); if(st.rest<=0&&!st.zeitUm){ st.zeitUm=true; meldung(T.zeitUmTitel,T.zeitUm,'Weiterspielen'); } }
function zeichneTimer(){ const el=app.querySelector('.timer'); if(!el) return;
  if(st.rest>0){ el.textContent='⏳ '+fmt(st.rest); el.className='timer'+(st.rest<=300?' knapp':''); }
  else { el.textContent='+'+fmt(-st.rest); el.className='timer um'; } }

/* ---------- Ende ---------- */
function ende(){
  st.fertig=true; loescheStand(st.name);
  clearInterval(st.tid); const dauer=(Date.now()-st.start)/1000;
  const text=fuell(C.abschluss||T.abschluss);
  app.innerHTML=`<div class="szene"><svg viewBox="0 0 1000 600" role="img" aria-label="Ausgang">${SZ.ausgang()}<g transform="translate(500 575) scale(1.5)"><g class="jubel">${figurSvg(st.figur)}</g></g></svg></div>
   <div class="start"><h1>${st.name?'Geschafft, '+esc(st.name)+'!':T.geschafft}</h1><div class="story">${vorKnopf()}${text}</div>
   <div class="chips"><span class="chip">Benötigte Zeit: ${fmt(dauer)} min</span><span class="chip">Hinweise genutzt: ${st.hinweise}</span>${sammelChip()}${mitTimer?`<span class="chip">${st.rest>=0?'In der Zeit geschafft!':'Zeit überschritten um '+fmt(-st.rest)+' min'}</span>`:''}</div>
   <button class="btn" onclick="location.reload()">Noch einmal spielen</button></div>`;
  const v=app.querySelector('.story .vor'); if(v) v.onclick=()=>sprich(nurText(text));
}

/* ---------- Spielstand merken (nur auf diesem Gerät, pro Spiel und Name) ---------- */
const SPEICHER = (() => {
  const hash = s => { let h=5381; for(let i=0;i<s.length;i++) h=((h*33)^s.charCodeAt(i))>>>0; return h.toString(36); };
  const key = 'escape-' + hash(JSON.stringify(C) + '|' + (SZ.name||''));
  const leer = () => ({ staende:{} });
  const lies = () => { try { const t=localStorage.getItem(key), o=t?JSON.parse(t):null; return (o && typeof o==='object' && o.staende && typeof o.staende==='object') ? o : leer(); } catch(e) { return leer(); } };
  const schreibe = o => { try { localStorage.setItem(key, JSON.stringify(o)); } catch(e) {} };
  return { lies, schreibe };
})();
function speichere(){
  if(!st.start || st.fertig) return;
  const o=SPEICHER.lies();
  o.staende[st.name||''] = { name:st.name, figur:st.figur, raum:st.raum, pos:{ x:st.pos.x, y:st.pos.y, r:st.pos.r }, geloest:[...st.geloest], hinweise:st.hinweise, hinweisSet:[...st.hinweisSet],
    fehler:st.fehler, rest:st.rest, zeitUm:!!st.zeitUm, gespielt:Math.round((Date.now()-st.start)/1000), karten:st.karten, kartenSet:[...st.kartenSet], sammel:st.sammel, los:LOS, zeit:Date.now() };
  SPEICHER.schreibe(o);
}
function loescheStand(name){ const o=SPEICHER.lies(); delete o.staende[name||'']; SPEICHER.schreibe(o); }
function ladeStand(s){
  const raum=s.raum|0, n=C.raeume.length;
  if(raum<0 || raum>=n || !s.los || !Array.isArray(s.geloest) || !s.pos) throw 0;
  st.name=s.name||''; st.figur=Math.max(0,Math.min(FIGUREN.length-1,s.figur|0)); st.raum=raum; st.pos={ x:+s.pos.x, y:+s.pos.y, r:s.pos.r||1 };
  st.geloest=new Set(s.geloest); st.hinweise=s.hinweise|0; st.hinweisSet=new Set(s.hinweisSet||[]); st.fehler=s.fehler||{};
  st.rest=typeof s.rest==='number' ? s.rest : st.rest; st.zeitUm=!!s.zeitUm; st.sammel=s.sammel||{}; st.karten=s.karten||[]; st.kartenSet=new Set(s.kartenSet||[]);
  for(const k in LOS) delete LOS[k];
  for(const k in s.los) LOS[k]=s.los[k];
  st.start=Date.now()-(s.gespielt||0)*1000; st.neu=-1;
}
function staendeHtml(){
  const o=SPEICHER.lies(), namen=Object.keys(o.staende).filter(k=>o.staende[k] && typeof o.staende[k].raum==='number').sort((a,b)=>(o.staende[b].zeit||0)-(o.staende[a].zeit||0)).slice(0,6);
  if(!namen.length) return '';
  return `<div class="namelabel">Gespeicherte Spiele:</div><div class="staende">${namen.map(k=>`<div class="stand"><button class="btn weiter" data-n="${esc(k)}">&#9654; Weiterspielen${k?': '+esc(k):''} (Raum ${o.staende[k].raum+1} von ${C.raeume.length})</button><button class="btn zweit loesch" data-n="${esc(k)}" aria-label="Spielstand löschen" title="Spielstand löschen">&times;</button></div>`).join('')}</div>`;
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden) speichere(); });
window.addEventListener('pagehide',speichere);

/* Vorschaubild für die App HTML-Klick (feste Absprache, Name nicht ändern, 11.12.2026): window.htmlKlickVorschau() zeichnet den ersten Raum
   (Mitte der Welt, etwas über dem Boden, damit die Tür oben ganz drauf ist, mit Tür und Gegenständen, ohne Figur und ohne Glitzern) mit einem Band und dem Spielnamen, als { bild (JPEG 1000 x 600), titel, art, kategorie } */
window.htmlKlickVorschau = () => new Promise(fertig => { try{
  const def=raumDef(0), rl=liste(0), w=welt(), cam={ x:Math.max(0,(w.w-1000)/2), y:Math.max(0,(w.h-600)*.45) }, bel=belegung(0); let wand='', tief=[];
  bel.alle.forEach(o=>{ const u=objUrsprung(o), tr=`translate(${o.x} ${u.y})${u.s!==1?` scale(${u.s.toFixed(3)})`:''}`, h=`<g transform="${tr}">${o.zeichne()}</g>`; if(o.wand || o.boden===undefined) wand+=h; else tief.push({ z:o.boden, h }); });
  tief.sort((a,b)=>a.z-b.z);
  const defs=[...document.querySelectorAll('symbol,linearGradient,radialGradient,filter,pattern,clipPath,mask,marker')].filter(e=>!e.closest('.szene')).map(e=>e.outerHTML).join('');
  const L=def.licht, ton=L&&L.ton?`<rect width="1000" height="600" fill="${L.ton}" opacity="${L.a||.15}"/>`:'';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1000" height="600" viewBox="0 0 1000 600"><defs>${defs}</defs><rect width="1000" height="600" fill="#000"/><g transform="translate(${-cam.x} ${-cam.y})">${def.hintergrund()}<g>${SZ.ambiente?SZ.ambiente(0):''}</g>${SZ.tuer(rl.length,false,def)}${wand}${tief.map(t=>t.h).join('')}</g>${ton}<g transform="translate(${(-cam.x*1.3).toFixed(1)} 0)">${SZ.vordergrund?SZ.vordergrund(0):''}</g>${SZ.vignette||''}</svg>`;
  const bild=new Image(); bild.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=1000; c.height=600; const g=c.getContext('2d'); g.drawImage(bild,0,0,1000,600);
      const t=String(C.spielname||SZNAME||''); let px=52; const f=p=>`700 ${p}px Andika,'Trebuchet MS',Arial,sans-serif`; g.font=f(px); while(px>24 && g.measureText(t).width>920){ px-=2; g.font=f(px); }
      const bh=px*1.9; g.fillStyle='rgba(20,30,50,.66)'; g.fillRect(0,600-bh,1000,bh); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,500,600-bh/2+2);
      fertig({ bild:c.toDataURL('image/jpeg',.86), titel:t, art:'escape', kategorie:'lernspiel' }); }catch(e){ fertig(null); } };
  bild.onerror=()=>fertig(null);
  bild.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}catch(e){ fertig(null); } });

/* ===================================================================
   3D-RAUMANSICHT für den Escape Room.
   Wird beim Bauen ans Ende der Escape-Engine gesetzt (im selben Block).
   Die Funktionen zeigeRaum, laufe und tuerAuf ersetzen die 2D-Fassungen
   (die letzte Deklaration gewinnt). Alles andere (Rätsel, Schloss,
   Wissensmappe, Spielstand) kommt unverändert aus der Escape-Engine.
   =================================================================== */
const R3 = RAEUME3D[C.szenario];
const D3 = { renderer:null, scene:null, camera:null, raum:-1, yaw:0, pitch:.62, dist:15, zoom:1, figur:null, objekte:[], pfad:[], danach:null,
  taste:{}, t:0, anim:[], waende:[], hindernisse:[], tuer:null, schilder:[], gelaufen:0, uhr:null };

/* ---------- Spielfigur (Merkmale wie in der Figurenwahl) ---------- */
function figur3d(n){
  const f=FIGUREN[n]||FIGUREN[0], g=new THREE.Group(), z=s=>parseInt(s.slice(1),16);
  const haut=z(f.haut), haar=z(f.haar), hemd=z(f.hemd), extra=f.extra?z(f.extra):0xc0392b;
  const koerper=gruppe(g,0,0,0), glied=(x,y,c,l,r)=>{ const a=gruppe(koerper,x,y,0); walze(a,r,l,c,0,-l/2,0); return a; };
  const beinL=glied(-.15,.62,0x3b4a6b,.52,.11), beinR=glied(.15,.62,0x3b4a6b,.52,.11);
  [beinL,beinR].forEach(b=>ball(b,.13,0x2a1a10,0,-.54,.06,1,.65,1.5));
  rohr(koerper,.24,.34,.68,hemd,0,.94,0);
  box(koerper,.42,.46,.2,0x8a5a2a,0,.98,-.33);
  const armL=glied(-.34,1.2,hemd,.5,.08), armR=glied(.34,1.2,hemd,.5,.08);
  [armL,armR].forEach(a=>ball(a,.09,haut,0,-.55,0));
  armL.rotation.z=-.18; armR.rotation.z=.18;
  const kopf=gruppe(koerper,0,1.62,0);
  ball(kopf,.34,haut,0,0,0);
  [-.12,.12].forEach(x=>ball(kopf,.045,0x20140e,x,.02,.31));
  const mund=ring(kopf,.1,.018,0x8a3a30,0,-.09,.31,Math.PI); mund.rotation.z=Math.PI;
  const haube=(c,gr,hoch)=>{ const m=new THREE.Mesh(new THREE.SphereGeometry(gr,18,12,0,Math.PI*2,0,Math.PI*.5),mat(c)); m.position.set(0,hoch,-.02); m.rotation.x=-.28; m.castShadow=true; kopf.add(m); return m; };
  if(f.art==='tuch'){ const m=new THREE.Mesh(new THREE.SphereGeometry(.39,20,14,Math.PI*.78,Math.PI*1.44,0,Math.PI*.82),mat(haar,{side:THREE.DoubleSide})); m.position.y=.02; kopf.add(m); haube(haar,.385,.05); rohr(kopf,.2,.34,.3,haar,0,-.36,-.06); }
  else if(f.art==='locken'){ for(let k=0;k<26;k++){ const a=k*2.4, h=.12+.25*((k%5)/5); ball(kopf,.12,haar,Math.cos(a)*.3*(1-h),h+.06,Math.sin(a)*.3*(1-h)-.06); } }
  else if(f.art==='muetze'){ haube(extra,.37,.08); box(kopf,.34,.05,.22,extra,0,.17,.34); ball(kopf,.06,0xffffff,0,.46,-.1); }
  else if(f.art==='hut'){ haube(haar,.355,.03); walze(kopf,.52,.05,0xc9a26a,0,.22,0); walze(kopf,.28,.26,0xc9a26a,0,.37,0); walze(kopf,.29,.07,0x7a5a32,0,.28,0); }
  else { haube(haar,.37,.03); ball(kopf,.3,haar,0,-.02,-.12,1.05,1,.85); }
  if(f.art==='zopf'){ for(let k=0;k<4;k++) ball(kopf,.11-k*.012,haar,-.22-k*.03,-.12-k*.14,-.2); }
  if(f.art==='dutt'){ ball(kopf,.17,haar,0,.4,-.1); const r=ring(kopf,.11,.03,0xe8c07a,0,.3,-.09); r.rotation.x=Math.PI/2; }
  if(f.art==='schwanz'){ ball(kopf,.08,extra,0,.2,-.34); for(let k=0;k<4;k++) ball(kopf,.14-k*.018,haar,0,.14-k*.14,-.45-k*.02); }
  if(f.art==='brille'){ [-.12,.12].forEach(x=>ring(kopf,.095,.018,0x222222,x,.02,.34)); box(kopf,.06,.02,.02,0x222222,0,.03,.35); }
  /* Weihnachtsfiguren: Zipfelmütze, Bart, Gürtel und weißer Saum */
  if(f.weih){
    const weiss=0xffffff, rand=ring(kopf,.31,.07,weiss,0,.2,-.02); rand.rotation.x=Math.PI/2;
    const zipfel=kegel(kopf,.3,.52,z(f.muetze),0,.46,-.08); zipfel.rotation.x=-.45;
    ball(kopf,.085,weiss,0,.7,-.2);
    if(f.bart){ const b=z(f.bart); ball(kopf,.26,b,0,-.21,.15,1.05,1.05,.78); [-.08,.08].forEach(x=>ball(kopf,.1,b,x,-.07,.3,1.2,.55,.6)); }
    rohr(koerper,.31,.32,.07,0x2a2a2a,0,.82,0); box(koerper,.12,.1,.04,0xe8c040,0,.82,.31);
    rohr(koerper,.35,.355,.07,weiss,0,.64,0);
  }
  const sch=new THREE.Mesh(new THREE.CircleGeometry(.45,20),basis(0x000000,{transparent:true,opacity:.28,depthWrite:false})); sch.rotation.x=-Math.PI/2; sch.position.y=.04; g.add(sch);
  g.userData={koerper,beinL,beinR,armL,armR};
  return g;
}

function ziffernSprite(r){
  const c=document.createElement('canvas'); c.width=200; c.height=116; const t=new THREE.CanvasTexture(c); t.minFilter=THREE.LinearFilter;
  const mal=img=>{ const g=c.getContext('2d'); g.clearRect(0,0,200,116); g.fillStyle='#f4e2b0'; g.strokeStyle='#8a6420'; g.lineWidth=7; g.fillRect(4,4,192,108); g.strokeRect(4,4,192,108);
    g.fillStyle='#2a1a08'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 76px Andika, Arial, sans-serif';
    if(symbolModus){ if(img) g.drawImage(img,12,16,84,84); g.fillText(r.ziffer,146,62); } else { g.fillText(r.ziffer,100,48); g.font='700 24px Andika, Arial, sans-serif'; g.fillText('Stelle '+r.stelle,100,96); }
    t.needsUpdate=true; };
  mal();
  const sym0=document.getElementById('sym-'+r.symbol);
  if(symbolModus && sym0){ const img=new Image(); img.onload=()=>mal(img); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="-20 -20 40 40" color="#1f3f55">'+sym0.innerHTML+'</svg>'); }
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true})); s.scale.set(1.2,.7,1); s.renderOrder=21; return s;
}

/* ---------- Aufbau ---------- */
/* Speicher der alten Szene freigeben (gemeinsame Grundformen und Materialien bleiben) */
function raeumeAuf(){
  if(!D3.scene) return; const fest=Object.values(GEO), mats=Object.values(MAT);
  D3.scene.traverse(o=>{ if(o.geometry && fest.indexOf(o.geometry)<0) o.geometry.dispose(); [].concat(o.material||[]).forEach(m=>{ if(mats.indexOf(m)<0){ if(m.map) m.map.dispose(); m.dispose(); } }); if(o.isLight && o.shadow && o.shadow.map) o.shadow.map.dispose(); });
  D3.scene=null;
}
/* Mauern nach oben ins Dunkle verlängern, damit über dem Raum keine schwarze Kante steht */
function obenAbschliessen(farben){
  const F=farben||['18,13,18','34,28,36','62,52,56'];
  const M=D3.masse, t=bild(4,128,(g)=>{ const v=g.createLinearGradient(0,0,0,128); v.addColorStop(0,'rgba('+F[0]+',0)'); v.addColorStop(.35,'rgba('+F[1]+',.85)'); v.addColorStop(1,'rgba('+F[2]+',1)'); g.fillStyle=v; g.fillRect(0,0,4,128); });
  D3.waende.forEach(w=>{ const quer=w.seite==='hinten'?M.b+1:M.t; const m=new THREE.Mesh(new THREE.PlaneGeometry(quer,7),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
    if(w.seite==='hinten') m.position.set(0,9.7,-M.t/2-.3); else { const v=w.seite==='links'?-1:1; m.position.set(v*(M.b/2+.3),9.7,0); m.rotation.y=-v*Math.PI/2; }
    w.g.add(m); });
}
function starte3d(){
  if(D3.renderer) return true;
  let r;
  try{ r=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}); }
  catch(e){ app.innerHTML='<div class="start"><p>Dieses Gerät kann den 3D-Raum leider nicht anzeigen.</p></div>'; return false; }
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)); r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFShadowMap;
  r.domElement.className='dreid';
  D3.renderer=r; D3.camera=new THREE.PerspectiveCamera(46,16/9,.3,120); D3.uhr=new THREE.Clock();
  bindeEingabe(r.domElement);
  requestAnimationFrame(bildschleife);
  window.addEventListener('resize',groesse);
  return true;
}
/* Zeichenfläche immer so groß wie ihr Rahmen (im Raum: der ganze Bildschirm) */
function groesse(){
  const el=app.querySelector('.szene3d'); if(!el||!D3.renderer) return;
  if(D3.finale) el.style.height=Math.round(Math.max(260,Math.min(el.clientWidth*.75,innerHeight*.43)))+'px';
  const w=el.clientWidth||innerWidth, h=el.clientHeight||innerHeight;
  if(D3.gross===w+'x'+h) return; D3.gross=w+'x'+h;
  D3.renderer.setSize(w,h,false);
  D3.camera.aspect=w/h; D3.camera.fov=w/h<1.1?60:50; D3.camera.updateProjectionMatrix();
}
function baueRaum(n){
  const def=R3[n % R3.length]||R3[0];
  raeumeAuf();
  D3.scene=new THREE.Scene(); D3.raum=n; D3.anim=[]; D3.waende=[]; D3.verdeckt=[]; D3.gitter=null; D3.hindernisse=[]; D3.objekte=[]; D3.pfad=[]; D3.danach=null; D3.rutsch=null; saat=7+n;
  D3.yaw=0; D3.pitch=.55; D3.zoom=1;
  D3.masse={ b:def.breite, t:def.tiefe };
  const k={ scene:D3.scene, anim:D3.anim, figur:()=>D3.figur,
    kreis:(x,z,r)=>D3.hindernisse.push({x,z,r}), kasten:(x,z,b,t)=>D3.hindernisse.push({x,z,hb:b/2,ht:t/2}),
    verdecker:(g,x,z,r)=>{ const m=[]; g.traverse(o=>{ if((o.isMesh || o.isSprite) && o.material.visible){ o.material=o.material.clone(); o.material.userData={ tief:o.material.depthWrite, durch:o.material.transparent, deckung:o.material.opacity }; m.push(o.material); } }); D3.verdeckt.push({x,z,r,m,a:1}); },
    wand:(seite)=>{ const g=gruppe(D3.scene,0,0,0); D3.waende.push({g,seite}); return g; } };
  const erg=def.baue(k);
  if(erg && erg.pitch) D3.pitch=erg.pitch; /* eigener Startblick eines Raums (z. B. flacher für mehr Himmel) */
  D3.tuer=erg.tuer; D3.start=erg.start;
  if(def.himmel!==undefined) D3.scene.background=new THREE.Color(def.himmel); else obenAbschliessen(def.oben);
  const namen=raumDef(n), alle=[...(namen.objekte||[]),...(namen.infoObjekte||[])];
  def.gegenstaende.forEach((d,j)=>{
    const par=d.wand?D3.waende.find(w=>w.seite===d.wand).g:D3.scene;
    const g=gruppe(par,d.x,d.y||0,d.z); g.rotation.y=d.dreh||0; d.baue(g,k); verschmelze(g);
    if(d.r) k.kreis(d.x,d.z,d.r); if(d.kasten) k.kasten(d.x,d.z,d.kasten[0],d.kasten[1]);
    const treffer=new THREE.Mesh(GEO.box,basis(0,{visible:false})); treffer.scale.set(d.treffer[0],d.treffer[1],d.treffer[2]); treffer.position.set(0,d.treffer[1]/2+(d.trefferY||0),0); treffer.userData.obj=j; g.add(treffer);
    const oben=(d.y||0)+(d.trefferY||0)+d.treffer[1];
    const schild=textSprite(ohnePunkte((alle[j]||{}).name||'')); schild.position.set(d.x,oben+.45,d.z); schild.visible=false; D3.scene.add(schild);
    D3.objekte.push({d,g,treffer,schild,oben,ziffer:null});
  });
  D3.figur=figur3d(st.figur); D3.scene.add(D3.figur);
  baueSteine(def,n);
}

/* ---------- Edelsteine: 1 je Raum (jeder Raum eine Farbe), freiwillig, zählt nicht für den Code ---------- */
const STEINFARBEN=[0xe5243b,0x2f7fe8,0x14b860,0xffc21a,0xb24ae0], STEINZAHL=1;
function baueSteine(def,n){
  D3.steine=[]; D3.steinNah=null; st.sammel=st.sammel||{};
  let s=st.sammel[n];
  if(!s || s.orte.length!==STEINZAHL || s.orte.some(i=>!def.verstecke[i])) s=st.sammel[n]={ orte:mischen(def.verstecke.map((_,i)=>i)).slice(0,STEINZAHL), funde:[] };
  s.orte.forEach((ort,i)=>{
    const [x,z]=def.verstecke[ort], f=STEINFARBEN[(n+i)%STEINFARBEN.length], g=gruppe(D3.scene,x,0,z);
    const k=new THREE.Mesh(new THREE.OctahedronGeometry(.27),new THREE.MeshPhongMaterial({color:f,emissive:f,emissiveIntensity:.35,shininess:90,flatShading:true})); k.position.y=.5; k.scale.y=1.3; k.castShadow=true; g.add(k);
    const sc=schein(g,'rgba(255,255,255,.4)',0,.5,0,.9);
    const treffer=new THREE.Mesh(GEO.box,basis(0,{visible:false})); treffer.scale.set(.9,1,.9); treffer.position.y=.5; g.add(treffer);
    const st1={n:i,x,z,g,k,sc,treffer,da:s.funde.indexOf(i)<0}; treffer.userData.stein=st1; g.visible=st1.da; D3.steine.push(st1);
  });
}
const steineGefunden=()=>Object.values(st.sammel||{}).reduce((a,s)=>a+Math.min(STEINZAHL,s.funde.length),0);
const steinText=()=>{ const s=(st.sammel||{})[st.raum]; return '💎 '+(s?s.funde.length:0)+'/'+STEINZAHL; };
const sammelChip=()=>`<span class="chip">💎 Edelsteine gefunden: ${steineGefunden()} von ${C.raeume.length*STEINZAHL}</span>`;
function steinNehmen(s){
  if(!s.da) return; s.da=false; s.g.visible=false; D3.steinNah=null; st.sammel[st.raum].funde.push(s.n); TON.spiele('karte'); speichere();
  const el=app.querySelector('.steinzahl'); if(el) el.textContent=steinText();
  meldeKurz(du?'Du hast den Edelstein in diesem Raum gefunden!':'Ihr habt den Edelstein in diesem Raum gefunden!');
}
function steineBewegen(){
  const f=D3.figur.position; let nah=null, best=1.8;
  D3.steine.forEach(s=>{ if(!s.da) return; s.k.rotation.y=D3.t*1.6+s.n; s.k.position.y=.5+Math.sin(D3.t*2.4+s.n)*.07; const g=.8+Math.sin(D3.t*3+s.n*2)*.18; s.sc.scale.set(g,g,1);
    const d=Math.hypot(f.x-s.x,f.z-s.z); if(d<best && sichtlinie([f.x,f.z],[s.x,s.z])){ best=d; nah=s; } });
  D3.steinNah=nah; const b=app.querySelector('.steinknopf'); if(b) b.hidden=!nah;
}

/* ---------- Urkunde am Ende (wie in den 3D-Welten) ---------- */
function urkundeHtml(){
  const wer=st.name?esc(st.name):(du?'Rätsel-Profi':'Rätsel-Team');
  /* ohne Zeitwort nach dem Namen: passt für ein Kind, für &bdquo;ihr&ldquo; und für jeden Teamnamen */
  const text=C.urkundeText || ('für alle gemeisterten Räume im Escape Game zum Thema &bdquo;'+C.titel+'&ldquo; und den Weg nach draußen. '+(du?'Das hast du ganz toll gemacht!':'Das habt ihr ganz toll gemacht!'));
  const bilder=C.raeume.map((_,n)=>{ const s=(st.sammel||{})[n], da=s&&s.funde.length>0, f='#'+('000000'+STEINFARBEN[n%STEINFARBEN.length].toString(16)).slice(-6);
    return '<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1L19 14L10 27L1 14Z" fill="'+(da?f:'none')+'" stroke="'+(da?f:'#b8ad98')+'" stroke-width="1.5"'+(da?'':' stroke-dasharray="3 2"')+'/>'+(da?'<path d="M10 1L10 27L1 14Z" fill="#fff" opacity=".25"/>':'')+'</svg>'; }).join('');
  const da=steineGefunden(), alle=C.raeume.length*STEINZAHL, wir=du?'Du hast ':'Ihr habt ';
  const satz=!da ? '' : wir+(alle===1 ? 'den Edelstein' : da+' von '+alle+' Edelsteinen')+' gefunden.';
  return '<div class="urkunde"><div class="ur-rahmen"><div class="ur-stern">★ ★ ★</div><div class="ur-titel">URKUNDE</div><div class="ur-klein">'+(C.spielname||C.titel)+'</div><div class="ur-name">'+wer+'</div><div class="ur-text">'+text+'</div>'+(satz?'<div class="ur-steine">'+bilder+'</div><div class="ur-sammel">'+satz+'</div>':'')+'<div class="ur-fuss"><span>'+new Date().toLocaleDateString('de-DE')+'</span><span>'+SZNAME+'</span></div></div></div>';
}
/* Weihnachtskarte statt Urkunde (Assistent "Weihnachts-Escape-Game in 3D": CONFIG.weihnachtskarte = true) */
const KARTE=!!C.weihnachtskarte;
const KARTENTEXT='Danke für ein Jahr voller guter Ideen! Frohe Weihnachten, erholsame Feiertage und einen guten Start ins neue Jahr wünscht Ihnen';
const KARTENABSENDER='das Referat 10';
function karteHtml(){
  let flocken=''; for(let i=0;i<26;i++){ const x=(i*37)%100, d=(6+(i*7)%7), v=-((i*13)%11), g=8+(i*5)%10;
    flocken+='<i style="left:'+x+'%;animation-duration:'+d+'s;animation-delay:'+v+'s;font-size:'+g+'px">❄</i>'; }
  let lichter=''; const L=[[100,62],[86,92],[116,98],[74,128],[100,134],[128,124],[64,164],[92,170],[120,168],[140,158]];
  L.forEach((p,i)=>{ lichter+='<circle class="wk-licht" cx="'+p[0]+'" cy="'+p[1]+'" r="4.2" fill="'+['#ffd84a','#ff5a5a','#7fd3ff','#ffffff'][i%4]+'" style="animation-delay:'+(-(i*.37)).toFixed(2)+'s"/>'; });
  const baum='<svg class="wk-baum" viewBox="0 0 200 230" aria-hidden="true">'
    +'<rect x="88" y="190" width="24" height="26" rx="3" fill="#7a4a24"/>'
    +'<path d="M100 30L150 96H128L166 146H140L180 196H20L60 146H34L72 96H50Z" fill="#1f7a47"/>'
    +'<path d="M100 30L150 96H128L166 146H140L180 196H100Z" fill="#000" opacity=".14"/>'
    +'<path d="M60 108Q100 126 140 104M48 158Q100 182 154 152" fill="none" stroke="#f3d27a" stroke-width="2.5" opacity=".9"/>'
    +lichter
    +'<path class="wk-stern" d="M100 6L106 22L123 22L109 32L114 48L100 38L86 48L91 32L77 22L94 22Z" fill="#ffd84a"/>'
    +'<rect x="38" y="200" width="30" height="22" rx="2" fill="#c8323c"/><rect x="51" y="200" width="5" height="22" fill="#f3d27a"/>'
    +'<rect x="132" y="204" width="28" height="18" rx="2" fill="#2f6fd0"/><rect x="144" y="204" width="5" height="18" fill="#fff"/></svg>';
  const fuer=st.name?'<div class="wk-fuer">Für '+esc(st.name)+'</div>':'';
  return '<div class="urkunde wkarte"><div class="wk-schnee">'+flocken+'</div><div class="wk-rahmen">'+fuer
    +'<div class="wk-titel">Frohe Weihnachten!</div>'+baum
    +'<div class="wk-text">'+KARTENTEXT+'</div><div class="wk-von">'+KARTENABSENDER+'</div>'
    +'<div class="wk-fuss">'+new Date().getFullYear()+' · '+esc(C.spielname||C.titel)+'</div></div></div>';
}
function karte(){
  D3.urkundeGezeigt=true;
  const m=modal(vorKnopf()+karteHtml()+'<div class="aktionen mitte"><button class="btn urgrossknopf">Karte groß zeigen</button><button class="btn zweit urzu">Weiter feiern</button></div>',
    { vorlesen:()=>'Frohe Weihnachten! '+KARTENTEXT+' '+KARTENABSENDER+'.' });
  m.classList.add('urfenster','wkfenster'); m.querySelector('.urzu').onclick=schliesse; m.querySelector('.urgrossknopf').onclick=urkundeGross;
}
function urkunde(){
  if(KARTE) return karte();
  D3.urkundeGezeigt=true;
  const m=modal(vorKnopf()+urkundeHtml()+'<div class="aktionen mitte"><button class="btn urgrossknopf">Urkunde groß zeigen</button><button class="btn zweit urzu">Weiter feiern</button></div>',
    { vorlesen:()=>{ const q=document.querySelector('.urfenster .urkunde'); return Array.from(q.querySelectorAll('.ur-titel,.ur-klein,.ur-name,.ur-text,.ur-sammel')).map(e=>e.textContent).join('. '); } });
  m.classList.add('urfenster'); m.querySelector('.urzu').onclick=schliesse; m.querySelector('.urgrossknopf').onclick=urkundeGross;
}
/* nur die Urkunde auf ruhigem Hintergrund (für das Bildschirmfoto der Kinder); Tippen führt zurück */
function urkundeGross(){
  const q=document.querySelector('.urfenster .urkunde'); if(!q) return;
  const o=document.createElement('div'); o.id='urgross'; if(KARTE) o.className='wkgross';
  const c=q.cloneNode(true); c.classList.add('urgrossk'); o.appendChild(c);
  const h=document.createElement('div'); h.className='urhinweis'; h.textContent=du?'Mache jetzt dein Bildschirmfoto. Tippe danach irgendwo, um zurückzugehen.':'Macht jetzt euer Bildschirmfoto. Tippt danach irgendwo, um zurückzugehen.'; o.appendChild(h);
  document.body.appendChild(o);
  const passe=()=>{ c.style.transform='scale('+Math.min(innerWidth*.94/c.offsetWidth, innerHeight*.84/c.offsetHeight)+')'; };
  passe(); window.addEventListener('resize',passe);
  setTimeout(()=>{ h.style.opacity='0'; },4500); o.onclick=()=>{ window.removeEventListener('resize',passe); o.remove(); };
}
/* auf der Endseite: Knopf zur Urkunde. Nach dem Schlussbild öffnet sie sich von selbst, aber erst, wenn kein Fenster offen ist und nicht mehr vorgelesen wird */
function urkundeAnbieten(){
  const start=app.querySelector('.start'); if(!start) return;
  const b=document.createElement('button'); b.className='btn urknopf'; b.textContent=KARTE?'🎄 Weihnachtskarte':'🏆 Urkunde'; b.onclick=urkunde;
  start.insertBefore(b,start.lastElementChild);
  D3.urkundeGezeigt=false;
  const oeffne=()=>{ if(D3.urkundeGezeigt || !b.isConnected) return;
    if(document.querySelector('.modal-bg') || sprichtGerade()){ setTimeout(oeffne,1000); return; }
    urkunde(); };
  setTimeout(oeffne,KARTE?900:9000); /* Weihnachtskarte gleich zu Beginn des Schlussbilds */
}

/* ---------- Wege (um Gegenstände herum) ---------- */
const ZELLE=.4, RADIUS=.42;
function frei(x,z){
  const M=D3.masse;
  if(Math.abs(x)>M.b/2-.6 || Math.abs(z)>M.t/2-.6) return false;
  return !D3.hindernisse.some(h=> h.r!==undefined ? Math.hypot(x-h.x,z-h.z)<h.r+RADIUS : (Math.abs(x-h.x)<h.hb+RADIUS && Math.abs(z-h.z)<h.ht+RADIUS));
}
function sichtlinie(a,b){ const d=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.ceil(d/.15); for(let i=1;i<=n;i++){ if(!frei(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n)) return false; } return true; }
function suchePfad(von,nach){
  const M=D3.masse, nx=Math.floor(M.b/ZELLE)+1, nz=Math.floor(M.t/ZELLE)+1;
  const P=(i,j)=>[i*ZELLE-M.b/2, j*ZELLE-M.t/2], id=(i,j)=>j*nx+i;
  if(!D3.gitter){ D3.gitter=new Uint8Array(nx*nz); for(let j=0;j<nz;j++) for(let i=0;i<nx;i++){ const q=P(i,j); D3.gitter[id(i,j)]=frei(q[0],q[1])?1:0; } }
  const ij=p=>[Math.max(0,Math.min(nx-1,Math.round((p[0]+M.b/2)/ZELLE))), Math.max(0,Math.min(nz-1,Math.round((p[1]+M.t/2)/ZELLE)))];
  const s=ij(von), start=id(s[0],s[1]), weg=new Int32Array(nx*nz).fill(-1), dist=new Float64Array(nx*nz).fill(1e9), offen=[start];
  dist[start]=0; weg[start]=start; let best=start, bestD=Math.hypot(von[0]-nach[0],von[1]-nach[1]);
  while(offen.length){
    let m=0; for(let k=1;k<offen.length;k++) if(dist[offen[k]]<dist[offen[m]]) m=k;
    const c=offen.splice(m,1)[0], ci=c%nx, cj=(c-ci)/nx, p=P(ci,cj), dz=Math.hypot(p[0]-nach[0],p[1]-nach[1]);
    if(dz<bestD){ bestD=dz; best=c; }
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const i=ci+di, j=cj+dj; if(i<0||j<0||i>=nx||j>=nz) continue;
      if(!D3.gitter[id(i,j)]) continue;
      const nd=dist[c]+Math.hypot(di,dj), z=id(i,j);
      if(nd<dist[z]){ if(dist[z]===1e9) offen.push(z); dist[z]=nd; weg[z]=c; }
    }
  }
  let r=[], c=best; while(c!==start){ r.unshift(P(c%nx,(c-c%nx)/nx)); c=weg[c]; }
  if(frei(nach[0],nach[1])) r.push(nach);
  const glatt=[]; let a=von;
  for(let k=0;k<r.length;k++){ if(k===r.length-1 || !sichtlinie(a,r[k+1])){ glatt.push(r[k]); a=r[k]; } }
  return glatt;
}
/* Ersetzt die 2D-Fassung: x und z sind Raum-Koordinaten */
function laufe(x,z,danach){
  if(st.laeuft || !D3.figur) return;
  const von=[D3.figur.position.x, D3.figur.position.z];
  D3.pfad=suchePfad(von,[x,z]); D3.danach=danach||null;
  if(!D3.pfad.length){ D3.danach=null; danach&&danach(); }
}
function gehZuObjekt(j,danach){ const d=D3.objekte[j].d; laufe(d.steh[0], d.steh[1], ()=>{ D3.figur.rotation.y=Math.atan2(d.x-D3.figur.position.x, d.z-D3.figur.position.z); danach(); }); }
function tippObjekt(j){
  const ro=belegung().rolle[j]; TON.spiele('klick');
  gehZuObjekt(j, ()=>{ if(!ro) meldeKurz(W.nichts); else if(ro.typ==='r') raetselFenster(ro.k); else infoFenster(ro.k); });
}
function zurTuer(){
  const offen=noetig()-st.geloest.size, p=D3.tuer.steh;
  laufe(p[0],p[1],()=>{ if(offen>0) meldeKurz(W.erstRaetsel+' '+(offen===1?'Noch 1 Rätsel ist offen.':'Noch '+offen+' Rätsel sind offen.')); else oeffneSchloss(); });
}

/* ---------- Eingabe: tippen = laufen, wischen = drehen, zwei Finger = näher/weiter ---------- */
const TIPPWEG=22, DREHMAX=1.1, ZMIN=.65, ZMAX=1.65;
function bindeEingabe(cv){
  const zeiger={}; let bew=0, abstand=0;
  const strahl=new THREE.Raycaster();
  cv.addEventListener('pointerdown',e=>{ cv.setPointerCapture(e.pointerId); if(e.isPrimary) Object.keys(zeiger).forEach(id=>delete zeiger[id]); zeiger[e.pointerId]={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY}; if(Object.keys(zeiger).length===1) bew=0; else bew=99; abstand=0; });
  cv.addEventListener('pointermove',e=>{
    const p=zeiger[e.pointerId]; if(!p) return;
    const dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY; bew=Math.max(bew,Math.hypot(p.x-p.sx,p.y-p.sy));
    const alle=Object.values(zeiger);
    if(alle.length>1){ const a=Math.hypot(alle[0].x-alle[1].x,alle[0].y-alle[1].y); if(abstand) D3.zoom=Math.max(ZMIN,Math.min(ZMAX,D3.zoom*abstand/a)); abstand=a; return; }
    if(bew>TIPPWEG){ D3.yaw=Math.max(-DREHMAX,Math.min(DREHMAX,D3.yaw-dx*.006)); D3.pitch=Math.max(.3,Math.min(1.1,D3.pitch+dy*.004)); }
  });
  const weg=e=>{ delete zeiger[e.pointerId]; abstand=0; };
  cv.addEventListener('pointercancel',weg); cv.addEventListener('lostpointercapture',weg);
  cv.addEventListener('pointerup',e=>{
    const war=zeiger[e.pointerId]; weg(e); if(!war || bew>TIPPWEG || st.laeuft || document.querySelector('.modal-bg')) return;
    const r=cv.getBoundingClientRect();
    strahl.setFromCamera({x:(e.clientX-r.left)/r.width*2-1, y:-((e.clientY-r.top)/r.height)*2+1}, D3.camera);
    const sichtbar=o=>{ for(let x=o;x;x=x.parent) if(x!==o && !x.visible) return false; return true; };
    const ziele=D3.objekte.map(o=>o.treffer).filter(sichtbar); if(sichtbar(D3.tuer.treffer)) ziele.push(D3.tuer.treffer); D3.steine.forEach(s=>{ if(s.da) ziele.push(s.treffer); });
    D3.objekte.forEach((o,j)=>[o.schild,o.ziffer].forEach(x=>{ if(x&&x.visible){ x.userData.obj=j; ziele.push(x); } }));
    if(D3.tuer.schild.visible){ D3.tuer.schild.userData.tuer=1; ziele.push(D3.tuer.schild); }
    const hit=strahl.intersectObjects(ziele,false)[0];
    if(hit){ const s=hit.object.userData.stein; if(s){ laufe(s.x,s.z,()=>steinNehmen(s)); return; } if(hit.object===D3.tuer.treffer || hit.object.userData.tuer) zurTuer(); else tippObjekt(hit.object.userData.obj); return; }
    const boden=new THREE.Vector3();
    if(strahl.ray.intersectPlane(new THREE.Plane(V(0,1,0),0),boden)) laufe(boden.x,boden.z);
  });
  cv.addEventListener('wheel',e=>{ e.preventDefault(); D3.zoom=Math.max(ZMIN,Math.min(ZMAX,D3.zoom*(1+e.deltaY*.001))); },{passive:false});
}
/* Pfeiltasten: laufen relativ zur Blickrichtung; Leertaste oder Eingabe: nächsten Gegenstand untersuchen */
window.addEventListener('keydown',e=>{
  if(!app.querySelector('.szene3d') || document.querySelector('.modal-bg')) return;
  const richt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(richt){ e.preventDefault(); e.stopImmediatePropagation(); D3.taste[e.key]=richt; D3.pfad=[]; D3.danach=null; return; }
  if((e.key===' '||e.key==='Enter') && !e.target.closest('button,input,select')){ e.preventDefault(); if(D3.steinNah){ steinNehmen(D3.steinNah); return; } if(D3.nah===-1) zurTuer(); else if(D3.nah>=0) tippObjekt(D3.nah); }
},true);
window.addEventListener('keyup',e=>{ delete D3.taste[e.key]; });
window.addEventListener('blur',()=>{ D3.taste={}; });

function kameraSetzen(dt){
  const f=D3.figur;
  /* Kamera folgt der Figur; weit herausgezoomt rückt der Blick zur Raummitte */
  const M=D3.masse, hoch=D3.camera.aspect<1.1;
  const dist=(hoch?14.5:13)*D3.zoom, mitte=Math.max(0,Math.min(1,(D3.zoom-1.15)/.5))*.6;
  const grenz=(v,m)=>Math.max(-m,Math.min(m,v));
  const zx=grenz(f.position.x,M.b/2-(hoch?4.5:7.5))*(1-mitte), zz=grenz(f.position.z-1,M.t/2-(hoch?8.8:6.5))*(1-mitte);
  if(!D3.blickZ) D3.blickZ=V(zx,1.1,zz);
  /* Ausgang mit eigenem Blick (blick: pitch, zoom, hoehe): beim Öffnen stellt sich die Kamera weich darauf ein */
  const B=D3.tuer && D3.tuer.offen && D3.tuer.blick;
  if(B){ const m=Math.min(1,dt*5); D3.yaw+=(0-D3.yaw)*m; D3.pitch+=((B.pitch||.55)-D3.pitch)*m; D3.zoom+=((B.zoom||1)-D3.zoom)*m; }
  D3.blickZ.lerp(V(zx,1.1,zz),1-Math.pow(.02,dt));
  if(B && B.hoehe) D3.blickZ.y=1.1+Math.max(0,f.position.y)*B.hoehe;
  /* die Figur bleibt immer im Bild: Abstand zum Blickpunkt begrenzen (quer zur Kamera und in der Tiefe) */
  { const s=Math.sin(D3.yaw), co=Math.cos(D3.yaw), dx=D3.blickZ.x-f.position.x, dz=D3.blickZ.z-f.position.z;
    const quer=.62*dist*Math.tan(D3.camera.fov*Math.PI/360)*D3.camera.aspect;
    const q=grenz(dx*co-dz*s,quer), t=Math.max(-2.4*D3.zoom,Math.min(4.2*D3.zoom,dx*s+dz*co));
    D3.blickZ.x=f.position.x+q*co+t*s; D3.blickZ.z=f.position.z-q*s+t*co; }
  const winkel=Math.min(1.25,D3.pitch+mitte*.3), cp=Math.cos(winkel), sp=Math.sin(winkel);
  D3.camera.position.set(D3.blickZ.x+Math.sin(D3.yaw)*cp*dist, D3.blickZ.y+sp*dist, D3.blickZ.z+Math.cos(D3.yaw)*cp*dist);
  D3.camera.lookAt(D3.blickZ);
}

/* ---------- Ausgang mit Rutsche: ist die Figur am Einstieg (durch), rutscht sie sitzend und immer schneller an den Punkten entlang ---------- */
function rutschen(dt){
  const f=D3.figur, T=D3.tuer, u=f.userData;
  if(!D3.rutsch){ if(D3.pfad.length || Math.hypot(f.position.x-T.durch[0], f.position.z-T.durch[1])>=.1) return; D3.yaw=0; D3.pitch=.55; D3.zoom=1; /* Standardblick, damit die Figur beim Rutschen sichtbar bleibt */ D3.rutsch={ u:0, weg:[V(T.durch[0],0,T.durch[1])].concat(T.rutsch.map(p=>V(p[0],p[1],p[2]))) }; }
  const R=D3.rutsch, P=R.weg; R.u=Math.min(1,R.u+dt/T.rutschDauer);
  const L=P.slice(1).map((p,i)=>p.distanceTo(P[i])); let s=Math.pow(R.u,1.6)*L.reduce((a,b)=>a+b,0), i=0;
  while(i<L.length-1 && s>L[i]){ s-=L[i]; i++; }
  f.position.lerpVectors(P[i],P[i+1],L[i]?Math.min(1,s/L[i]):1);
  const dx=P[i+1].x-P[i].x, dz=P[i+1].z-P[i].z; if(Math.hypot(dx,dz)>.01) f.rotation.y=Math.atan2(dx,dz);
  u.beinL.rotation.x=u.beinR.rotation.x=-1.45; u.armL.rotation.x=u.armR.rotation.x=-2.6; u.koerper.position.y=-.45;
}

/* ---------- Bildschleife ---------- */
function bildschleife(){
  requestAnimationFrame(bildschleife);
  const dt=Math.min(.05,D3.uhr.getDelta()); D3.t+=dt;
  if(!D3.scene || !app.querySelector('.szene3d')) return;
  groesse();
  if(D3.finale){ D3.finale(D3.t,dt); D3.renderer.render(D3.scene,D3.camera); return; }
  const f=D3.figur, u=f.userData, frage=!!document.querySelector('.modal-bg');
  let geht=false;
  const tasten=Object.values(D3.taste);
  if(tasten.length && !frage && !st.laeuft){
    let dx=0,dz=0; tasten.forEach(t=>{ dx+=t[0]; dz+=t[1]; }); const l=Math.hypot(dx,dz);
    if(l){ const c=Math.cos(D3.yaw), s=Math.sin(D3.yaw), wx=(dx*c+dz*s)/l, wz=(-dx*s+dz*c)/l, v=6*dt;
      if(frei(f.position.x+wx*v,f.position.z)) { f.position.x+=wx*v; geht=true; }
      if(frei(f.position.x,f.position.z+wz*v)) { f.position.z+=wz*v; geht=true; }
      f.rotation.y=Math.atan2(wx,wz); }
  } else if(D3.pfad.length && !frage){
    const z=D3.pfad[0], dx=z[0]-f.position.x, dz=z[1]-f.position.z, d=Math.hypot(dx,dz), v=(ruhig?30:6.8)*dt;
    if(d<=v){ f.position.x=z[0]; f.position.z=z[1]; D3.pfad.shift(); if(!D3.pfad.length){ const fn=D3.danach; D3.danach=null; fn&&fn(); } }
    else { f.position.x+=dx/d*v; f.position.z+=dz/d*v; f.rotation.y=Math.atan2(dx,dz); }
    geht=true;
  }
  if(D3.tuer && D3.tuer.offen && D3.tuer.tief && Math.hypot(f.position.x-D3.tuer.durch[0], f.position.z-D3.tuer.durch[1])<.1) f.position.y=Math.max(-2.2,f.position.y-dt*2.4);
  if(D3.tuer && D3.tuer.offen && D3.tuer.hoch && Math.hypot(f.position.x-D3.tuer.durch[0], f.position.z-D3.tuer.durch[1])<.1) f.position.y=Math.min(D3.tuer.hoch,f.position.y+dt*3);
  D3.gelaufen = geht ? D3.gelaufen+dt*11 : 0;
  const s=Math.sin(D3.gelaufen);
  u.beinL.rotation.x=geht?s*.7:0; u.beinR.rotation.x=geht?-s*.7:0; u.armL.rotation.x=geht?-s*.6:0; u.armR.rotation.x=geht?s*.6:0;
  u.koerper.position.y=geht?Math.abs(Math.cos(D3.gelaufen))*.07:Math.sin(D3.t*2)*.012;
  if(D3.tuer && D3.tuer.offen && D3.tuer.rutsch) rutschen(dt);
  st.pos.x=f.position.x; st.pos.y=f.position.z;

  /* Nähe: Namensschild zeigen */
  let nah=null, best=2.4;
  D3.objekte.forEach((o,j)=>{ const d=Math.hypot(f.position.x-o.d.steh[0], f.position.z-o.d.steh[1]); if(d<best){ best=d; nah=j; } });
  if(D3.tuer && Math.hypot(f.position.x-D3.tuer.steh[0], f.position.z-D3.tuer.steh[1])<best) nah=-1;
  D3.nah=nah;
  D3.objekte.forEach((o,j)=>{ const da=!o.d.wand||o.g.parent.visible; o.schild.visible=(j===nah)&&da; if(o.ziffer) o.ziffer.visible=da; });
  if(D3.tuer.schild) D3.tuer.schild.visible=(nah===-1 && !D3.tuer.offen);
  steineBewegen();

  D3.anim.forEach(fn=>fn(D3.t,dt));

  kameraSetzen(dt);
  /* Wände zwischen Kamera und Raum ausblenden */
  const c=D3.camera.position, M=D3.masse;
  D3.waende.forEach(w=>{ w.g.visible = !((w.seite==='hinten' && c.z<-M.t/2+.2) || (w.seite==='links' && c.x<-M.b/2+.2) || (w.seite==='rechts' && c.x>M.b/2-.2)); });
  /* Säulen und Gitter vor der Figur durchsichtig machen */
  D3.verdeckt.forEach(v=>{ const ax=c.x-f.position.x, az=c.z-f.position.z, l2=ax*ax+az*az, u=((v.x-f.position.x)*ax+(v.z-f.position.z)*az)/l2;
    const weg=(u>.02 && u<1.05 && Math.hypot(f.position.x+ax*u-v.x, f.position.z+az*u-v.z)<v.r+.8) || Math.hypot(c.x-v.x,c.z-v.z)<v.r+5.5, ziel=weg?.2:1;
    if(v.a!==ziel){ v.a+=(ziel-v.a)*Math.min(1,dt*9); if(Math.abs(v.a-ziel)<.02) v.a=ziel; v.m.forEach(m=>{ const weg=v.a<1, u=m.userData, t=weg||u.durch; if(m.transparent!==t){ m.transparent=t; m.needsUpdate=true; } m.opacity=u.deckung*v.a; m.depthWrite=!weg && u.tief; }); } });
  D3.renderer.render(D3.scene,D3.camera);
}

/* ---------- Schlussbild in 3D (ersetzt das flache Bild der Endseite) ---------- */
function finale3d(){
  urkundeAnbieten();
  const sz=app.querySelector('.szene'), def=FINALE3D[C.szenario]; if(!sz || !def || !D3.renderer) return;
  raeumeAuf(); D3.waende=[]; D3.scene=new THREE.Scene(); D3.t=0;
  const k={ scene:D3.scene, anim:[] };
  D3.finale=def(k,D3.camera,figur3d(st.figur)); document.body.classList.remove('voll'); D3.gross='';
  sz.className='szene szene3d'; sz.innerHTML=''; sz.appendChild(D3.renderer.domElement); groesse();
}

/* ---------- Raum zeigen (ersetzt die 2D-Fassung) ---------- */
function zeigeRaum(neu){
  if(!starte3d()) return;
  const def=raumDef(), rl=liste(), R=C.raeume[st.raum];
  if(D3.raum!==st.raum || !D3.scene){
    baueRaum(st.raum); D3.blickZ=null;
    let x=D3.start[0], z=D3.start[1];
    if(!neu && frei(st.pos.x,st.pos.y)){ x=st.pos.x; z=st.pos.y; }
    D3.figur.position.set(x,0,z); D3.figur.rotation.y=Math.PI; st.pos={x,y:z,r:1};
  }
  const alle=st.geloest.size>=noetig();
  const frischI=st.neu; st.neu=-1;
  const bel=belegung();
  D3.objekte.forEach((o,j)=>{ const ro=bel.rolle[j], i=ro&&ro.typ==='r'?ro.k:-1;
    if(i>=0 && st.geloest.has(i) && !o.ziffer){ o.ziffer=ziffernSprite(rl[i]); o.ziffer.position.set(o.d.x,o.oben+.4,o.d.z); D3.scene.add(o.ziffer); }
    o.schild.position.y=o.oben+(o.ziffer?1.15:.45);
  });
  D3.tuer.bereit=alle;
  const fund = rl.filter(r=>st.geloest.has(r.i)).map(r=>`<span class="f" data-i="${r.i}" title="${symbolModus?r.symbolName:'Stelle '+r.stelle}">${symbolModus?sym(r.symbol):`<small>${r.stelle}.</small>`}${r.ziffer}</span>`).join('') || `<span class="leer">Noch keine ${zw('Ziffern')} gefunden</span>`;
  const raumName = R.name || def.titel;
  const cv=D3.renderer.domElement;
  app.innerHTML = `<div class="hud"><div class="raum">Raum ${st.raum+1} von ${C.raeume.length}: ${raumName}<span class="punkte">${C.raeume.map((_,k)=>k<st.raum?'●':k===st.raum?'◉':'○').join('')}</span></div>
     <div class="fund">${fund}</div>
     <div class="hudrechts">${st.name?`<span class="namechip">${esc(st.name)}</span>`:''}${mitTimer?'<div class="timer"></div>':''}<span class="steinzahl" title="Gefundene Edelsteine">${steinText()}</span><button class="btn zweit wegkarte" title="Karte">🗺️</button><button class="btn zweit mappe" title="Wissensmappe">${kartenZahl()}</button><button class="btn zweit hilfe ton" title="Ton an oder aus">${TON.an?'🔊':'🔇'}</button><button class="btn zweit hilfe hb" title="Spielanleitung">?</button></div></div>
    <div class="auftrag">${alle?(st.geloest.size<rl.length?W.genug:W.bereit):`${W.auftrag} &nbsp;<b>Gelöst: ${st.geloest.size} von ${rl.length}</b>`}</div>
    <div class="szene szene3d"><div class="drehhilfe">↔ Wischen: umschauen &nbsp;·&nbsp; Zwei Finger: näher oder weiter weg</div><button class="btn steinknopf" hidden>💎 Aufheben</button></div>`;
  app.querySelector('.steinknopf').onclick=()=>{ if(D3.steinNah) steinNehmen(D3.steinNah); };
  app.querySelector('.szene3d').prepend(cv); document.body.classList.add('voll'); window.scrollTo(0,0); D3.gross='';
  groesse(); zeichneTimer();
  app.querySelector('.hb').onclick = anleitung; app.querySelector('.mappe').onclick = zeigeMappe; app.querySelector('.wegkarte').onclick = zeigeKarte;
  app.querySelector('.ton').onclick = e => { TON.an=!TON.an; e.currentTarget.textContent=TON.an?'🔊':'🔇'; TON.spiele('klick'); };
  if(frischI>=0){
    const ch=app.querySelector(`.fund .f[data-i="${frischI}"]`), sz=app.querySelector('.szene').getBoundingClientRect();
    if(ch){ ch.style.visibility='hidden'; TON.spiele('flug'); fliege(`<div>${rl[frischI].ziffer}</div>`, 'zflug', { x:sz.left+sz.width/2, y:sz.top+sz.height/2 }, ch, ()=>{ ch.style.visibility=''; ch.classList.add('pulst'); }); }
  }
  if(neu) meldung(raumName, fuell(R.text || (du && def.introDu) || def.intro), 'Los geht&rsquo;s');
  speichere();
}
function tuerAuf(){
  const von=st.raum, p=D3.tuer.durch;
  D3.tuer.offen=true; D3.tuer.bereit=false; TON.spiele('tuer'); st.laeuft=true;
  setTimeout(()=>{ D3.pfad=[[D3.tuer.steh[0],D3.tuer.steh[1]],p]; D3.danach=null; }, ruhig?0:(D3.tuer.losNach||1.1)*1000); /* manche Räume bauen D3.tuer selbst: dann gelten die Standardzeiten */
  setTimeout(()=>blende(()=>{ st.laeuft=false; st.raum++; st.geloest=new Set(); D3.raum=-1; if(st.raum>=C.raeume.length){ ende(); finale3d(); } else zeigeRaum(true); }, von), ruhig?100:Math.round(((D3.tuer.losNach||1.1)+1.3+(D3.tuer.warte||0))*1000)+(D3.tuer.rutsch?D3.tuer.rutschDauer*1000:0));
}
/* Prüfhilfe: ?pruefung an die Adresse hängen */
if(location.search.indexOf('pruefung')>=0) window.__d3={ D3, st, urkunde, ende, finale3d, zeigeRaum, sprung:n=>{ schliesse(); st.raum=n; st.geloest=new Set(); D3.raum=-1; zeigeRaum(false); }, tuerAuf, schliesse, kameraSetzen, steinNehmen, tippObjekt, zurTuer, frei, suchePfad, liste, belegung };

/* Vorschaubild für die App HTML-Klick (feste Absprache, Name nicht ändern, 11.12.2026): ersetzt die 2D-Fassung aus der Engine.
   Baut den ersten Raum, stellt die Figur an den Start und fotografiert ihn mit der Spielkamera (etwas weiter weg), dazu ein Band mit dem Spielnamen.
   Wird nur von HTML-Klick beim unsichtbaren Laden aufgerufen; beim Spielen baut zeigeRaum den Raum ohnehin selbst. */
function vorschau3d(){ return new Promise(fertig => { try{
  if(!starte3d()){ fertig(null); return; }
  const W=1000, H=600, r=D3.renderer, pr=r.getPixelRatio();
  baueRaum(st.raum||0); D3.blickZ=null; D3.figur.position.set(D3.start[0],0,D3.start[1]); D3.figur.rotation.y=Math.PI;
  D3.zoom=1.3; D3.camera.aspect=W/H; D3.camera.fov=50; D3.camera.updateProjectionMatrix(); kameraSetzen(1); kameraSetzen(1);
  r.setPixelRatio(1); r.setSize(W,H,false); r.render(D3.scene,D3.camera);
  const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); g.drawImage(r.domElement,0,0,W,H);
  r.setPixelRatio(pr); D3.gross=''; D3.zoom=1;
  const t=String(C.spielname||SZNAME||''); let px=52; const f=p=>'700 '+p+'px Andika,Trebuchet MS,Arial,sans-serif'; g.font=f(px); while(px>24 && g.measureText(t).width>920){ px-=2; g.font=f(px); }
  const bh=px*1.9; g.fillStyle='rgba(20,30,50,.66)'; g.fillRect(0,H-bh,W,bh); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,W/2,H-bh/2+2);
  fertig({ bild:c.toDataURL('image/jpeg',.86), titel:t, art:'escape3d', kategorie:'lernspiel' });
}catch(e){ fertig(null); } }); }
window.htmlKlickVorschau = vorschau3d;

/* ===================================================================
   RÄTSEL ZUM ANFASSEN (Nahansicht am 3D-Rätseltisch).
   bauen_escape3d.py setzt diese Datei direkt hinter raum3d.js (gilt für
   alle Szenarien in 3D). Ersetzt das Rätselfenster für: auswahl,
   reihenfolge, wahrfalsch, buchstaben, gruppen, zuordnen. Alle anderen
   Typen öffnen wie bisher das Fenster. Bedienung nur per Antippen.
   Vier Typen haben zwei Spielweisen; die Engine wechselt sie im Spiel ab.
   Notschalter im CONFIG: anfassen: false (dann überall das Fenster).
   Prüfhilfe: ?pruefung zeigt im Tisch den Knopf zum Wechseln der Spielweise.
   =================================================================== */
const ANF = { aktiv:false, scene:null, cam:null, licht:[], teile:[], plaetze:[], wahl:null, flug:[], t:0, wackel:0, rein:0, el:null };
const ANF_TYPEN = { auswahl:1, reihenfolge:1, wahrfalsch:1, buchstaben:1, gruppen:1, zuordnen:1 };
/* Zweite Spielweise je Typ. Gleiche Typen im Spiel wechseln sich ab; womit es beginnt, lost jeder Spielstart neu aus */
const ANF_NEU = { reihenfolge:'leine', wahrfalsch:'waage', zuordnen:'memory', buchstaben:'drehschloss' };
const ANF_WAHL = {}, ANF_VERSATZ = {};
Object.keys(ANF_NEU).forEach(k=>{ ANF_VERSATZ[k]=Math.random()<.5?0:1; });
function anfSpielweise(r,i){
  const key=st.raum+'-'+i; if(ANF_WAHL[key]) return ANF_WAHL[key]==='alt'?'alt':ANF_NEU[r.typ];
  let n=0; for(let k=0;k<st.raum;k++) n+=liste(k).filter(x=>x.typ===r.typ).length;
  n+=liste().slice(0,i).filter(x=>x.typ===r.typ).length;
  return (n+ANF_VERSATZ[r.typ])%2===0 ? ANF_NEU[r.typ] : 'alt';
}
const ANF_PRUEF = location.search.indexOf('pruefung')>=0;

/* ---------- Stil (einmal einsetzen) ---------- */
(function(){
  const s=document.createElement('style');
  s.textContent=[
    '.anf{position:fixed;inset:0;z-index:15;touch-action:none;-webkit-user-select:none;user-select:none}',
    '.anf .akopf{position:absolute;left:50%;transform:translateX(-50%);top:max(10px,env(safe-area-inset-top));width:min(860px,calc(100% - 130px));background:var(--ag,rgba(250,240,215,.96));border:3px solid var(--ap,#8a6420);border-radius:16px;padding:10px 14px;box-shadow:0 6px 24px rgba(0,0,0,.45);color:var(--at,#2a1a08)}',
    '.anf .akopf h2{margin:0 0 4px;font-size:1.2em;display:flex;align-items:center;gap:8px}',
    '.anf .akopf h2 span{flex:1}',
    '.anf .afrage{font-size:1.15em;line-height:1.3;font-weight:700;-webkit-text-stroke:.3px currentColor}',
    '.anf .atipp{font-size:.9em;color:var(--aw,#6a4a20);margin-top:4px}',
    '.anf .afb{min-height:0;font-size:1.1em;font-weight:700;color:#a8321f;margin-top:4px}',
    '.anf .afb:empty{display:none}',
    '.anf .ahin{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 72px);width:min(720px,calc(100% - 40px));background:var(--ah,#fff7d6);border:3px solid var(--ap,#8a6420);border-radius:14px;padding:8px 12px;font-size:1em;color:var(--at,#2a1a08);box-shadow:0 4px 16px rgba(0,0,0,.4)}',
    '.anf .aknopf{border:0;border-radius:12px;font:inherit;font-weight:700;cursor:pointer}',
    '.anf .awechsel{background:#fff;border:2px solid var(--ap,#8a6420);color:var(--aw,#5a3a10);height:40px;padding:0 10px;font-size:15px}',
    '.anf .azu{background:var(--ap,#8a6420);color:#fff;width:40px;height:40px;font-size:24px;line-height:1}',
    '.anf .avor{background:#fff;border:2px solid var(--ap,#8a6420);width:40px;height:40px;font-size:20px}',
    '.anf .ahzu{float:right;font-size:24px;line-height:20px;padding:0 0 4px 10px;cursor:pointer}',
    '@media (orientation:portrait){.anf .akopf{top:calc(max(10px,env(safe-area-inset-top)) + 48px)}}',
    '.anf .ahinweis{background:#fff;border:2px solid var(--ap,#8a6420);color:var(--aw,#5a3a10);padding:8px 16px;font-size:1em}',
    '.anf .ahinweis.puls{animation:anfpuls 1s infinite}',
    '.anf .afuss{position:absolute;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));display:flex;gap:12px}',
    '.anf .apruefen{background:#2f8a3a;color:#fff;padding:14px 34px;font-size:1.15em;box-shadow:0 5px 0 #1d5a25}',
    '.anf .apruefen:active{transform:translateY(3px);box-shadow:0 2px 0 #1d5a25}',
    '.anf .ablende{position:absolute;inset:0;background:#000;pointer-events:none;transition:opacity .35s}',
    '@keyframes anfpuls{50%{transform:scale(1.08);background:#ffe9a0}}',
    'body.anf-an .hud,body.anf-an .auftrag,body.anf-an .drehhilfe,body.anf-an .steinknopf{visibility:hidden}'
  ].join('');
  document.head.appendChild(s);
})();

/* ---------- Zeichenhilfen ---------- */
/* Text in Zeilen umbrechen, die höchstens breit Pixel lang sind. Der Text darf Silbenpunkte enthalten
   (gemessen wird ohne Punkte). Ein zu langes Einzelwort wird an Silbengrenzen mit Bindestrich getrennt. */
function anfZeilen(g,text,breit){
  const mass=x=>g.measureText(ohnePunkte(x)).width, z=[]; let a='';
  String(text).split(' ').forEach(x=>{
    const v=a?a+' '+x:x; if(mass(v)<=breit){ a=v; return; }
    if(a){ z.push(a); a=''; }
    if(mass(x)<=breit){ a=x; return; }
    let st=''; silbenWort(x).forEach(sb=>{ if(st && mass(st+sb+'-')>breit){ z.push(st+'-'); st=sb; } else st+=(st?PUNKT:'')+sb; }); a=st;
  });
  if(a) z.push(a); return z;
}
/* Holzbild mit Maserung und Text (für Oberseite und Vorderseite eines Klotzes) */
function anfHolzBild(text,pw,ph,opt){
  opt=opt||{};
  return bild(pw,ph,(g,w,h)=>{
    const K=ANF.W.klotz, maser=opt.maser!==undefined?opt.maser:K.maser;
    g.fillStyle=opt.grund||K.grund; g.fillRect(0,0,w,h);
    if(maser){ g.globalAlpha=.13; g.strokeStyle=maser; g.lineWidth=2;
      for(let k=0;k<8;k++){ const y=h*(k+.5)/8+Math.sin(k*3.1)*4; g.beginPath(); g.moveTo(0,y); g.bezierCurveTo(w*.3,y+6,w*.6,y-6,w,y+3); g.stroke(); } }
    g.globalAlpha=1; g.strokeStyle=opt.rand||K.rand; g.lineWidth=8; g.strokeRect(4,4,w-8,h-8);
    if(!maser){ g.globalAlpha=.35; g.lineWidth=2; g.strokeRect(14,14,w-28,h-28); g.globalAlpha=1; }
    if(!text) return;
    const rand=Math.max(16,Math.round(w*.07)), mass=x=>g.measureText(ohnePunkte(x)).width;
    let gr=opt.gross||52; g.fillStyle=opt.tinte||K.tinte; g.textAlign='center'; g.textBaseline='middle';
    /* Lieber etwas kleiner schreiben als ein Wort trennen (bis auf gut die Hälfte der Größe, nicht unter 30 Pixel) */
    const ohneTrennBis=Math.max(30,Math.round(gr*.55));
    let z; do { g.font='700 '+gr+'px Andika, Arial, sans-serif'; z=anfZeilen(g,text,w-rand*2); gr-=2; } while((z.length*gr*1.2>h-24 || z.some(x=>mass(x)>w-rand*2+6) || (gr>=ohneTrennBis && z.some(x=>x.slice(-1)==='-'))) && gr>14);
    gr+=2; const lh=gr*1.18, silben=C.silbenschrift && !opt.ohneSilben && ohnePunkte(text).length>1;
    z.forEach((x,k)=>{ const y=h/2+(k-(z.length-1)/2)*lh+2;
      if(!silben){ g.fillText(ohnePunkte(x),w/2,y); return; }
      /* Silbenschrift: Silben abwechselnd blau und rot, wie im Fenster (Silbenpunkte der Lehrkraft zählen) */
      const teile=[]; let wort='', n=0;
      const fertig=()=>{ if(!wort) return; silbenWort(wort).forEach(sb=>{ teile.push([ohnePunkte(sb),n%2]); n++; }); wort=''; };
      const xz=[...x]; xz.forEach((c,i)=>{ if(istBuchstabe(c,xz,i)) wort+=c; else { fertig(); n=0; teile.push([c,-1]); } }); fertig();
      let px=w/2-mass(x)/2; g.textAlign='left';
      teile.forEach(tl=>{ g.fillStyle=tl[1]<0?(opt.tinte||K.tinte):(tl[1]?'#d0161b':'#1748c9'); g.fillText(tl[0],px,y); px+=g.measureText(tl[0]).width; });
      g.textAlign='center'; });
  });
}
/* Klotz: Text oben (nur bei Würfeln auch vorne), Seiten aus Holz. b, h, t in Raum-Einheiten */
function anfKlotz(text,b,h,t,opt){
  const pro=128, oben=anfHolzBild(text,Math.round(b*pro),Math.round(t*pro),opt), vorn=anfHolzBild(h<.8?'':text,Math.round(b*pro),Math.max(64,Math.round(h*pro)),Object.assign({},opt,{gross:(opt&&opt.gross||52)*.8}));
  [oben,vorn].forEach(x=>{ x.minFilter=THREE.LinearFilter; });
  const seite=mat(opt&&opt.seite||ANF.W.klotz.seite), mO=new THREE.MeshLambertMaterial({map:oben}), mV=new THREE.MeshLambertMaterial({map:vorn});
  const m=new THREE.Mesh(new THREE.BoxGeometry(b,h,t),[seite,seite,mO,seite,mV,seite]);
  m.castShadow=!opt||!opt.ohneSchatten; m.receiveShadow=true;
  const g=new THREE.Group(); g.add(m); m.position.y=h/2; g.userData.koerper=m; g.userData.mats=[mO,mV];
  return g;
}
/* Textbreite eines Begriffs in Raum-Einheiten schätzen (für die Klotzgröße) */
function anfBreite(text,min,max){
  const c=document.createElement('canvas').getContext('2d'); c.font='700 52px Andika, Arial, sans-serif';
  return Math.max(min,Math.min(max,c.measureText(ohnePunkte(text)).width/128*1.05+.5));
}

/* ---------- Bühne: gemeinsamer Rahmen (Licht, Schatten), Kulisse aus der Tischwelt ---------- */
function anfBuehne(breit,tief){
  const W=ANF.W, sc=new THREE.Scene(); sc.background=new THREE.Color(W.hg); sc.fog=new THREE.Fog(W.hg,22,40);
  ANF.licht=[];
  sc.add(new THREE.HemisphereLight(W.himmel[0],W.himmel[1],W.himmel[2]));
  const sonne=new THREE.DirectionalLight(W.sonne[0],W.sonne[1]); sonne.position.set(-4,14,9); sonne.castShadow=true;
  sonne.shadow.mapSize.set(1024,1024); const sk=sonne.shadow.camera; sk.left=-breit*.7; sk.right=breit*.7; sk.top=tief; sk.bottom=-tief; sk.near=2; sk.far=40; sonne.shadow.bias=-.0015; sc.add(sonne);
  W.kulisse(sc,breit,tief);
  return sc;
}
/* ---------- Plätze (Kisten, Felder, Sockel, Pfosten) ---------- */
function anfKiste(sc,x,z,b,t,name,farbe){
  const W=ANF.W, g=gruppe(sc,x,0,z), h=.75, d=.09, c=W.kiste.wand;
  box(g,b,.08,t,W.kiste.boden,0,.04,0);
  box(g,b,h,d,c,0,h/2,-t/2); box(g,b,h*.55,d,c,0,h*.275,t/2); box(g,d,h,t,c,-b/2,h/2,0); box(g,d,h,t,c,b/2,h/2,0);
  [-1,1].forEach(v=>box(g,.06,h+.02,.06,W.kiste.ecke,v*(b/2-.06),h/2,t/2+.04));
  /* Schild hinten hoch, damit man es über den Klötzen lesen kann */
  const sb=Math.min(b-.3,Math.max(2.2,anfBreite(name,1.6,b-.3)));
  const schild=anfKlotz(name,sb,.14,.95,{grund:farbe||W.schild.grund,rand:W.schild.rand,gross:64});
  schild.rotation.x=.55; schild.position.set(0,h+.5,-t/2-.15); g.add(schild);
  [-1,1].forEach(v=>box(g,.07,.75,.07,W.kiste.boden,v*(sb/2-.25),h+.25,-t/2-.12));
  const leucht=anfLeucht(g,b+.3,t+.3); return {g,leucht,b,t,x,z};
}
function anfLeucht(g,b,t){
  const l=new THREE.Mesh(new THREE.PlaneGeometry(b,t),new THREE.MeshBasicMaterial({map:leuchtBild(ANF.W.leucht),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));
  l.rotation.x=-Math.PI/2; l.position.y=.03; g.add(l); return l;
}
function anfFeld(sc,x,z,b,t,text){
  const g=gruppe(sc,x,0,z), F=ANF.W.feld, sm=mat(F.seite);
  const pl=new THREE.Mesh(new THREE.BoxGeometry(b,.06,t),[sm,sm,new THREE.MeshLambertMaterial({map:anfHolzBild(text||'',Math.round(b*100),Math.round(t*100),{grund:F.grund,rand:F.rand,tinte:F.tinte,gross:60})}),sm,sm,sm]);
  pl.position.y=.03; pl.receiveShadow=true; g.add(pl);
  return {g,leucht:anfLeucht(g,b+.3,t+.3),b,t,x,z};
}

/* Silbenschrift in HTML-Text (Kopf und Hinweis des Tisches), wie aufbereiten() im Fenster */
function anfSilben(wurzel){
  if(!wurzel) return; const gang=document.createTreeWalker(wurzel,NodeFilter.SHOW_TEXT), kn=[];
  while(gang.nextNode()) kn.push(gang.currentNode);
  kn.forEach(n=>{ const p=n.parentElement; if(!p || p.closest('.sw,button') || !n.nodeValue.trim()) return; const sp=document.createElement('span'); sp.className='sw'; sp.innerHTML=silbenHtml(n.nodeValue); p.replaceChild(sp,n); });
}

/* ---------- Öffnen ---------- */
raetselFenster = (function(alt){ return function(i){
  const r=liste()[i];
  if(st.geloest.has(i) || !r || !ANF_TYPEN[r.typ] || !D3.renderer || C.anfassen===false) return alt(i);
  anfOeffnen(i);
}; })(raetselFenster);

function anfOeffnen(i){
  const r=liste()[i], o=objR(i), hoch=innerWidth<innerHeight*1.05;
  ANF.nr=(ANF.nr||0)+1; ANF.r=r; ANF.i=i; ANF.o=o; ANF.key=st.raum+'-'+i; ANF.v=ANF_NEU[r.typ] ? anfSpielweise(r,i) : 'alt'; ANF.offen=[]; ANF.sperre=false; ANF.waage=null; ANF.teile=[]; ANF.plaetze=[]; ANF.wahl=null; ANF.flug=[]; ANF.geprueft=false; ANF.falsch=[]; ANF.fertig=false;
  const breit=hoch?9:13, tief=hoch?9.5:7.2;
  ANF.breit=breit; ANF.tief=tief; ANF.hoch=hoch; ANF.W=anfWelt();
  ANF.scene=anfBuehne(breit,tief);
  ANF.cam=new THREE.PerspectiveCamera(hoch?44:38,1,.3,80);
  anfAufbau(r,breit,tief);
  ANF.box=anfInhaltBox();
  /* Renderer umleiten: solange der Tisch offen ist, zeigt er die Bühne */
  const rd=D3.renderer;
  if(!rd.__anf){ const zeichne=rd.render.bind(rd); rd.render=(s,c)=>{ if(ANF.aktiv && ANF.scene){ anfBild(); zeichne(ANF.scene,ANF.cam); } else zeichne(s,c); }; rd.__anf=1; }
  /* Oberfläche */
  const tipp={ auswahl:'Tippe die richtige Antwort an. Sie springt auf den Sockel.',
    reihenfolge:'Tippe die Klötze in der richtigen Reihenfolge an. Antippen auf dem Feld legt ihn zurück.',
    buchstaben:'Tippe die Buchstaben in der richtigen Reihenfolge an. Antippen auf dem Feld legt ihn zurück.',
    gruppen:'Tippe zuerst ein Wort an. Tippe dann an, wohin es gehört.',
    wahrfalsch:'Tippe zuerst einen Satz an. Tippe dann &bdquo;Wahr&ldquo; oder &bdquo;Falsch&ldquo; an.',
    zuordnen:'Tippe ein Schild an und dann den passenden Pfosten.',
    leine:'Tippe die Zettel in der richtigen Reihenfolge an. Sie hängen sich an die Leine. Antippen an der Leine nimmt ihn wieder ab.',
    waage:'Tippe eine Tafel an und dann die Waagschale &bdquo;Wahr&ldquo; oder &bdquo;Falsch&ldquo;.',
    memory:'Decke immer zwei Karten auf. Finde zu jedem gelben Begriff die passende helle Karte.',
    drehschloss:'Tippe auf einen Ring. Dann dreht er sich weiter. Stelle das gesuchte Wort ein.' }[ANF.v==='alt'?r.typ:ANF.v];
  const ihr=x=>[['Tippe','Tippt'],['Decke','Deckt'],['Finde','Findet'],['Stelle','Stellt']].reduce((a,w)=>a.split(w[0]).join(w[1]),x);
  const el=document.createElement('div'); el.className='anf';
  el.innerHTML='<div class="modal-bg anf-sperre" style="display:none"></div><div class="ablende" style="opacity:1"></div>'
    +'<div class="akopf"><h2><span>'+o.name+'</span>'+(ANF_NEU[r.typ]&&ANF_PRUEF?'<button class="aknopf awechsel" title="Andere Spielweise">⇄ '+(ANF.v==='alt'?'neu':'alt')+'</button>':'')+(C.vorlesen?'<button class="aknopf avor" aria-label="Vorlesen">🗣️</button>':'')+'<button class="aknopf azu" aria-label="Schließen">×</button></h2>'
    +'<div class="afrage">'+(r.frage||'')+'</div><div class="atipp">'+(du?tipp:ihr(tipp))+'</div><div class="afb" aria-live="polite"></div></div><div class="ahin" hidden></div>'
    +'<div class="afuss"><button class="aknopf ahinweis">Hinweis</button>'+(r.typ==='auswahl'||ANF.v==='memory'?'':'<button class="aknopf apruefen">Prüfen</button>')+'</div>';
  if(ANF.W.panel) Object.keys(ANF.W.panel).forEach(k=>el.style.setProperty(k,ANF.W.panel[k]));
  document.body.appendChild(el); document.body.classList.add('anf-an'); ANF.el=el;
  if(C.silbenschrift) ['.afrage','.atipp'].forEach(q=>anfSilben(el.querySelector(q)));
  el.querySelector('.azu').onclick=anfZu;
  const wk=el.querySelector('.awechsel'); if(wk) wk.onclick=()=>{ ANF_WAHL[ANF.key]=ANF.v==='alt'?'neu':'alt'; anfZu(); anfOeffnen(i); };
  const v=el.querySelector('.avor'); if(v) v.onclick=()=>sprich(nurText((r.frage||'')+' '+anfLesen(r)));
  const p=el.querySelector('.apruefen'); if(p) p.onclick=anfPruefen;
  el.querySelector('.ahinweis').onclick=anfHinweis;
  ['.akopf','.afuss','.ahin'].forEach(s=>{ const x=el.querySelector(s); ['pointerdown','pointerup'].forEach(t=>x.addEventListener(t,e=>e.stopPropagation())); });
  el.addEventListener('pointerup',anfTipp);
  ANF.aktiv=true; ANF.t=0; ANF.letzt=0; ANF.rein=0; ANF.wackel=0;
  requestAnimationFrame(()=>{ const b=el.querySelector('.ablende'); if(b) b.style.opacity='0'; });
  TON.spiele('flug');
}
function anfZu(){
  if(!ANF.aktiv) return;
  stummAlles();
  ANF.aktiv=false; if(ANF.el) ANF.el.remove(); ANF.el=null; document.body.classList.remove('anf-an');
  if(ANF.scene){ ANF.scene.traverse(x=>{ if(x.geometry && Object.values(GEO).indexOf(x.geometry)<0) x.geometry.dispose(); [].concat(x.material||[]).forEach(m=>{ if(Object.values(MAT).indexOf(m)<0){ if(m.map) m.map.dispose(); m.dispose(); } }); if(x.isLight && x.shadow && x.shadow.map) x.shadow.map.dispose(); }); }
  ANF.scene=null; ANF.teile=[]; ANF.plaetze=[];
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && ANF.aktiv) anfZu(); });

/* ---------- Aufbau je Rätseltyp ---------- */
/* Vorrat: Klötze vorne auf dem Tisch in Reihen verteilen */
function anfVorrat(liste,breit,zVorn,zHinten){
  const tiefe=Math.max(...liste.map(t=>t.t)); let sc=1, reihen;
  for(;;){ const luecke=.35*sc; reihen=[]; let akt=[], b=0;
    liste.forEach(t=>{ const w=t.b*sc; if(akt.length && b+luecke+w>breit-.8){ reihen.push({akt,b}); akt=[]; b=0; } b+=(akt.length?luecke:0)+w; akt.push(t); });
    if(akt.length) reihen.push({akt,b});
    const n=reihen.length; if(n<2 || (zVorn-zHinten)/(n-1)>=tiefe*sc+.12 || sc<=.6) break; sc-=.05; }
  const n=reihen.length, luecke=.35*sc;
  reihen.forEach((rh,j)=>{ let x=-rh.b/2; const z=n===1?(zVorn+zHinten)/2:zHinten+(zVorn-zHinten)*j/(n-1);
    rh.akt.forEach(t=>{ x+=t.b*sc/2; t.heim=V(x,0,z); x+=t.b*sc/2+luecke; t.s=sc; t.g.scale.setScalar(sc); }); });
  return tiefe;
}
function anfNeuerKlotz(text,daten,opt){
  opt=opt||{};
  const b=opt.b||anfBreite(text,1.3,opt.max||3.9), h=opt.h||.42, t=opt.t||.95;
  const g=anfKlotz(text,b,h,t,opt); ANF.scene.add(g);
  const teil={g,b,t,h,text:ohnePunkte(text),roh:text,daten,platz:null,heim:null,ziel:null};
  g.userData.anfTeil=teil; ANF.teile.push(teil); return teil;
}
function anfAufbau(r,breit,tief){
  const S=ANF.scene, W=ANF.W, hinten=-tief/2+1.5, vorn=tief/2-.75;
  if(ANF.v!=='alt'){ anfAufbauNeu(r,breit,tief,hinten,vorn); return; }
  if(r.typ==='gruppen' || r.typ==='wahrfalsch'){
    let gr, teile;
    if(r.typ==='gruppen'){ gr=r.gruppen.map(g=>({name:g.name})); teile=mischen([].concat(...r.gruppen.map((g,k)=>g.begriffe.map(x=>[x,k])))); }
    else { gr=[{name:'✔ Wahr',farbe:'#cfeec0'},{name:'✘ Falsch',farbe:'#f6c8c0'}]; teile=mischen(r.aussagen.map((a,k)=>[a.text,a.wahr?0:1,k])); }
    const n=gr.length, kb=Math.min(4.2,(breit-.6)/n-.35), kt=ANF.hoch?3.1:2.9;
    gr.forEach((x,k)=>{ const pl=anfKiste(S,(k-(n-1)/2)*(kb+.35),hinten+.15,kb,kt,x.name,x.farbe); pl.k=k; pl.art='kiste'; pl.inhalt=[]; ANF.plaetze.push(pl); });
    teile.forEach(e=>{ const lang=r.typ==='wahrfalsch'; const tl=anfNeuerKlotz(e[0],{gruppe:e[1],k:e[2]},lang?{b:Math.min(breit/2-.6,4.6),t:1.25,h:.22,gross:46,grund:W.tafel}:{}); });
    anfVorrat(ANF.teile,breit,vorn,hinten+kt/2+1.3);
  } else if(r.typ==='reihenfolge' || r.typ==='buchstaben'){
    let felder, teile, gruppen=[];
    if(r.typ==='reihenfolge'){ teile=mischenAnders(r.elemente.map((_,k)=>k)).map(k=>[r.elemente[k],k]); felder=r.elemente.length; }
    else { const w=ohnePunkte(r.wort).split(' ').filter(Boolean); gruppen=w.map(x=>[...x].length); const alle=[...w.join('')]; let b, n=0; do { b=mischen(alle.map((c,k)=>[c,k])); } while(b.map(x=>x[0]).join('')===alle.join('') && ++n<30);
      teile=b.map(x=>[x[0]==='ß'?x[0]:x[0].toUpperCase(),x[1]]); felder=alle.length; }
    const wuerfel=r.typ==='buchstaben';
    const ws=wuerfel?Math.max(.72,Math.min(1,(breit-.6)/(Math.max(...gruppen)*1.17))):1;
    teile.forEach(e=>anfNeuerKlotz(e[0],{k:e[1]},wuerfel?{b:.9*ws,t:.9*ws,h:.9*ws,gross:90}:{max:(breit-.6)/Math.min(felder,4)-.45}));
    const fb=wuerfel?1.05*ws:Math.max(...ANF.teile.map(t=>t.b))+.2, ft=wuerfel?1.05*ws:1.15;
    /* Felder in Reihen; bei Buchstaben jedes Wort für sich mit Abstand */
    const proReihe=Math.max(1,Math.floor((breit-.6)/(fb+.25)));
    let pos=[];
    if(wuerfel){ let reihe=[], rb=0, rs=[]; const pro=Math.max(1,Math.floor((breit-.4)/(fb+.12))), stuecke=[]; gruppen.forEach(n=>{ while(n>pro){ stuecke.push(pro); n-=pro; } stuecke.push(n); }); stuecke.forEach(n=>{ const w=n*(fb+.12); if(reihe.length && rb+.8+w>breit-.4){ rs.push({reihe,rb}); reihe=[]; rb=0; } rb+=(reihe.length?.8:0)+w; reihe.push(n); }); rs.push({reihe,rb});
      rs.forEach((rr,j)=>{ let x=-rr.rb/2; rr.reihe.forEach((n,q)=>{ if(q) x+=.8; for(let s=0;s<n;s++){ pos.push([x+(fb+.12)/2,hinten+j*(ft+.35)]); x+=fb+.12; } }); }); }
    else { for(let k=0;k<felder;k++){ const j=Math.floor(k/proReihe), inR=Math.min(proReihe,felder-j*proReihe), q=k%proReihe; pos.push([(q-(inR-1)/2)*(fb+.25),hinten+j*(ft+.35)]); } }
    pos.forEach((p,k)=>{ const pl=anfFeld(S,p[0],p[1],fb,ft,wuerfel?'':(k+1)+'.'); pl.art='feld'; pl.k=k; pl.inhalt=[]; ANF.plaetze.push(pl); });
    const zH=Math.max(...pos.map(p=>p[1]))+ft/2+1.1; anfVorrat(ANF.teile,breit,vorn,Math.min(vorn,zH));
  } else if(r.typ==='auswahl'){
    const g=gruppe(S,0,0,hinten+.5); box(g,2.6,.3,1.9,W.sockel[0],0,.15,0); box(g,2.3,.4,1.6,W.sockel[1],0,.5,0); box(g,2.45,.08,1.75,W.akzent,0,.74,0); [-1,1].forEach(v=>ball(g,.14,W.akzentHell,v*1.0,.85,.7));
    const pl={g,leucht:anfLeucht(g,3,3),b:2.2,t:2.2,x:0,z:hinten+.5,art:'sockel',k:0,inhalt:[],oben:.78}; ANF.plaetze.push(pl);
    mischen(r.optionen.map((_,k)=>k)).forEach(k=>anfNeuerKlotz(r.optionen[k],{k},{max:breit/2-.6}));
    anfVorrat(ANF.teile,breit,vorn,hinten+2.6);
  } else if(r.typ==='zuordnen'){
    const n=r.paare.length, pb=Math.min(3.4,(breit-.4)/n-.3);
    r.paare.forEach((p,k)=>{ const x=(k-(n-1)/2)*(pb+.3), g=gruppe(S,x,0,hinten);
      walze(g,.09,2.2,W.pfosten,0,1.1,-.35); box(g,pb,.12,.5,W.dunkel,0,.06,-.35);
      const s=anfKlotz(p[0],pb,.14,.95,{grund:W.schild.grund,rand:W.schild.rand,gross:60}); s.rotation.x=.55; s.position.set(0,1.75,-.25); g.add(s);
      const pl={g,leucht:anfLeucht(g,pb+.3,2.2),b:pb,t:1.8,x,z:hinten,art:'pfosten',k,inhalt:[]}; pl.leucht.position.z=.3; ANF.plaetze.push(pl);
      box(g,pb-.3,.04,1,W.ablage,0,.02,.45); });
    mischen(r.paare.map((_,k)=>k)).forEach(k=>anfNeuerKlotz(r.paare[k][1],{k,rechts:ohnePunkte(r.paare[k][1])},{max:pb,b:pb-.2,t:1.05,gross:46}));
    anfVorrat(ANF.teile,breit,vorn,hinten+2.2);
  }
  ANF.teile.forEach(t=>{ t.g.position.copy(t.heim); t.g.position.y=3+Math.random()*2; t.ziel={p:t.heim.clone(),t0:-Math.random()*.25,d:.55,von:t.g.position.clone(),hops:0}; });
  ANF.flug=ANF.teile.slice();
  if(['gruppen','wahrfalsch','zuordnen'].indexOf(r.typ)>=0) anfWaehle(ANF.teile[0]);
}

/* Raum, den Plätze und Klötze einnehmen (ohne Kulisse): danach richtet sich der Bildausschnitt */
function anfInhaltBox(){
  ANF.scene.updateMatrixWorld(true); const b=new THREE.Box3();
  ANF.plaetze.forEach(pl=>{ if(pl.g) b.expandByObject(pl.g); });
  ANF.teile.forEach(t=>{ const p=t.heim||t.g.position, s=t.s||1; b.expandByPoint(V(p.x-t.b*s/2,0,p.z-t.t*s/2)); b.expandByPoint(V(p.x+t.b*s/2,t.h*s+.6,p.z+t.t*s/2)); });
  return b.isEmpty()?null:b;
}
/* Höhe des Inhalts auf dem Bildschirm (Pixel oben und unten) */
function anfInhaltPixel(h){
  const b=ANF.box; let o=1e9, u=-1e9;
  for(let k=0;k<8;k++){ const v=V(k&1?b.max.x:b.min.x,k&2?b.max.y:b.min.y,k&4?b.max.z:b.min.z).project(ANF.cam); const y=(1-v.y)/2*h; o=Math.min(o,y); u=Math.max(u,y); }
  return [o,u];
}

/* ---------- Bewegen ---------- */
function anfFliege(t,p,d){ t.ziel={p:p.clone(),t0:0,d:d||.42,von:t.g.position.clone(),hops:1}; if(ANF.flug.indexOf(t)<0) ANF.flug.push(t); }
/* Raster in einer Kiste: Klötze so weit verkleinern, dass alle nebeneinander Platz haben */
function anfRaster(pl){
  const n=Math.max(1,pl.inhalt.length), b=Math.max(...pl.inhalt.map(t=>t.b),1), t=Math.max(...pl.inhalt.map(x=>x.t),.9);
  let s=.85, sp, rh; for(;;){ sp=Math.max(1,Math.floor((pl.b-.25)/(b*s+.1))); rh=Math.max(1,Math.floor((pl.t-.3)/(t*s+.08))); if(sp*rh>=n || s<=.5) break; s-=.05; }
  return {s,sp,rh,dx:b*s+.1,dz:t*s+.08};
}
/* Stelle eines Klotzes in einem Platz */
function anfStelle(pl,j,t){
  if(pl.art==='kiste'){ const R=anfRaster(pl), q=j%R.sp, rr=Math.floor(j/R.sp)%R.rh, lage=Math.floor(j/(R.sp*R.rh)), ns=Math.min(R.sp,pl.inhalt.length-Math.floor(j/R.sp)*R.sp)||1;
    return V(pl.x+(q-(ns-1)/2)*R.dx, .12+lage*.3, pl.z+(rr-(Math.min(R.rh,Math.ceil(pl.inhalt.length/R.sp))-1)/2)*R.dz); }
  if(pl.art==='sockel') return V(pl.x,pl.oben,pl.z);
  if(pl.art==='pfosten') return V(pl.x,.05,pl.z+.45);
  if(pl.art==='schale'){ const n=pl.inhalt.length, dz=n>1?Math.min(t.t*t.g.scale.z+.06,2.6/(n-1)):0; return V(pl.g.position.x,pl.g.position.y+.14+j*.06,pl.g.position.z-(n-1)*dz/2+j*dz); }
  if(pl.art==='leine') return V(pl.x,pl.y-t.t/2*Math.sin(1.05)-.3,pl.z);
  return V(pl.x,.06,pl.z);
}
function anfOrdne(pl){ const s=pl.art==='kiste'?anfRaster(pl).s:pl.art==='schale'?(ANF.hoch?.72:.82):1; pl.inhalt.forEach((t,j)=>{ t.g.scale.set(s,s,s); anfFliege(t,anfStelle(pl,j,t),.3); }); }
function anfLegeIn(t,pl){
  if(t.platz){ const alt=t.platz; alt.inhalt.splice(alt.inhalt.indexOf(t),1); t.platz=null; anfOrdne(alt); }
  if(pl.art!=='kiste' && pl.art!=='schale' && pl.inhalt.length){ const weg=pl.inhalt[0]; pl.inhalt=[]; weg.platz=null; weg.g.scale.setScalar(weg.s||1); anfFliege(weg,weg.heim); }
  pl.inhalt.push(t); t.platz=pl; if(pl.art==='kiste'||pl.art==='schale') anfOrdne(pl); else t.g.scale.set(1,1,1); anfFliege(t,anfStelle(pl,pl.inhalt.length-1,t),.42);
  TON.note(300,.08,'triangle',.12,.4,160);
  anfMeldung('');
}
function anfZurueck(t){ if(!t.platz) return; const pl=t.platz; pl.inhalt.splice(pl.inhalt.indexOf(t),1); t.platz=null; t.g.scale.setScalar(t.s||1); if(pl.art==='kiste'||pl.art==='schale') anfOrdne(pl); anfFliege(t,t.heim); TON.note(420,.06,'triangle',.08,0,260); }
function anfWaehle(t){ ANF.wahl=t||null; }
function anfFrei(){ return ANF.teile.filter(t=>!t.platz); }

/* ---------- Antippen ---------- */
function anfTipp(e){
  if(!ANF.aktiv || ANF.fertig) return;
  const cv=D3.renderer.domElement, rc=cv.getBoundingClientRect(), strahl=new THREE.Raycaster();
  strahl.setFromCamera({x:(e.clientX-rc.left)/rc.width*2-1, y:-((e.clientY-rc.top)/rc.height)*2+1}, ANF.cam);
  const hit=strahl.intersectObjects(ANF.scene.children,true);
  let teil=null, platz=null;
  for(const h of hit){ for(let o=h.object;o;o=o.parent){ if(o.userData.anfTeil){ teil=o.userData.anfTeil; break; } const pl=ANF.plaetze.find(p=>p.g===o); if(pl){ platz=pl; break; } } if(teil||platz) break; }
  const typ=ANF.r.typ, sofort=(typ==='reihenfolge'||typ==='buchstaben'||typ==='auswahl');
  if(ANF.v==='memory'){ if(teil) anfMemory(teil); return; }
  if(ANF.v==='drehschloss'){ if(platz) anfDrehe(platz); return; }
  if(teil){
    TON.spiele('klick');
    if(sofort){
      if(teil.platz){ anfZurueck(teil); return; }
      const pl=typ==='auswahl'?ANF.plaetze[0]:ANF.plaetze.find(p=>!p.inhalt.length); if(!pl) return;
      anfLegeIn(teil,pl);
      if(typ==='auswahl'){ const nr=ANF.nr; setTimeout(()=>{ if(ANF.nr===nr) anfPruefen(true); },520); }
      return;
    }
    if(teil.platz){ anfZurueck(teil); anfWaehle(teil); return; }
    anfWaehle(ANF.wahl===teil?null:teil); return;
  }
  if(platz && !sofort){
    if(!ANF.wahl){ const was=typ==='zuordnen'?'ein Schild':typ==='wahrfalsch'?'eine Tafel':'einen Klotz'; anfMeldung((du?'Tippe':'Tippt')+' zuerst '+was+' an.',true); return; }
    anfLegeIn(ANF.wahl,platz); anfWaehle(anfFrei()[0]); return;
  }
}

/* ---------- Prüfen und Hinweise (wie im Fenster: Fehler werden nicht markiert) ---------- */
function anfMeldung(t,leise){ const f=ANF.el&&ANF.el.querySelector('.afb'); if(f) f.textContent=t; }
function anfPruefen(auto){
  if(!ANF.aktiv || ANF.fertig || (auto!==true && performance.now()-(ANF.zuletzt||0)<600)) return;
  ANF.zuletzt=performance.now();
  const r=ANF.r, typ=r.typ; ANF.falsch=[];
  if(anfFrei().length && typ!=='auswahl'){ anfMeldung(W.alleTeile); TON.spiele('klick'); return; }
  let ok=true;
  if(typ==='auswahl'){ const t=ANF.plaetze[0].inhalt[0]; if(!t){ anfMeldung(W.alleTeile); return; } ok=t.daten.k===(r.richtig ?? 0); if(!ok){ const nr=ANF.nr; setTimeout(()=>{ if(ANF.nr===nr && t.platz) anfZurueck(t); },700); } }
  else if(typ==='gruppen'){ ANF.plaetze.forEach(pl=>{ if(pl.inhalt.some(t=>t.daten.gruppe!==pl.k)){ ok=false; ANF.falsch.push(pl.k); } }); }
  else if(typ==='wahrfalsch'){ ANF.teile.forEach(t=>{ if(t.platz.k!==t.daten.gruppe){ ok=false; ANF.falsch.push(t.daten.k); } }); ANF.falsch.sort(); }
  else if(typ==='reihenfolge'){ ok=ANF.plaetze.every(pl=>pl.inhalt[0].daten.k===pl.k); }
  else if(typ==='buchstaben' && ANF.v==='drehschloss'){ ok=norm(ANF.plaetze.map(pl=>pl.buchst[pl.idx]).join(''))===norm(ohnePunkte(r.wort).split(' ').join('')); }
  else if(typ==='buchstaben'){ ok=norm(ANF.plaetze.map(pl=>pl.inhalt[0].text).join(''))===norm(ohnePunkte(r.wort).split(' ').join('')); }
  else if(typ==='zuordnen'){ ANF.plaetze.forEach(pl=>{ if(pl.inhalt[0].daten.rechts!==ohnePunkte(r.paare[pl.k][1])){ ok=false; ANF.falsch.push(pl.k); } }); }
  ANF.geprueft=true;
  if(ok){ anfGeschafft(); return; }
  st.fehler[ANF.key]=(st.fehler[ANF.key]||0)+1;
  anfMeldung(T.falsch[(st.fehler[ANF.key]-1)%T.falsch.length]); TON.spiele('falsch'); ANF.wackel=.6;
  if(st.fehler[ANF.key]>=2) ANF.el.querySelector('.ahinweis').classList.add('puls');
}
function anfTeilHinweise(r){
  if(r.typ==='wahrfalsch') return r.aussagen.map(a=>a.hinweis);
  if(r.typ==='gruppen') return r.gruppen.map(g=>g.hinweis);
  if(r.typ==='zuordnen') return r.hinweise || r.paare.map(p=>p[2]);
  return null;
}
function anfHinweis(){
  const r=ANF.r, key=ANF.key, hb=ANF.el.querySelector('.ahinweis'), ht=ANF.el.querySelector('.ahin'); hb.classList.remove('puls');
  let extra='';
  if(!st.hinweisSet.has(key)){ st.hinweisSet.add(key); st.hinweise++; if(mitTimer&&C.hinweisStrafeSekunden>0){ st.rest-=C.hinweisStrafeSekunden; zeichneTimer(); extra=' <small>(−'+C.hinweisStrafeSekunden+' Sek.)</small>'; } }
  let h=r.hinweis||W.lesen; const th=anfTeilHinweise(r);
  const anfang=x=>{ const w=ohnePunkte(x).split(' '); return w.length>5?w.slice(0,5).join(' ')+' &hellip;':w.join(' '); };
  if(ANF.v==='memory'){ const k=th?r.paare.findIndex((p,j)=>th[j] && !ANF.teile.some(t=>t.gefunden && t.daten.paar===j)):-1; if(k>=0) h=(r.hinweis?r.hinweis+'<br>':'')+'<b>'+ohnePunkte(r.paare[k][0])+':</b> '+th[k]; }
  else if(th && ANF.falsch.length){ const t=ANF.falsch.filter(k=>th[k]).map(k=>'<br><b>'+(r.typ==='gruppen'?ohnePunkte(r.gruppen[k].name):r.typ==='wahrfalsch'?anfang(r.aussagen[k].text):ohnePunkte(r.paare[k][0]))+':</b> '+th[k]); if(t.length) h=t.join(''); }
  else if(th && th.some(Boolean) && !ANF.geprueft) h=(r.hinweis?r.hinweis+'<br>':'')+W.erstPruefen;
  ht.innerHTML='<span class="ahzu">×</span><b>'+T.hinweisGeber+'</b> '+h+extra; ht.hidden=false; ht.onclick=()=>{ ht.hidden=true; }; if(C.silbenschrift) anfSilben(ht);
  if(C.vorlesen) sprich(nurText(h));
  speichere();
}
function anfGeschafft(){
  /* Kein Erfolgston hier: das Ziffern-Fenster (zeigeFund) spielt ihn gleich danach */
  ANF.fertig=true; ANF.fertigT=ANF.t; anfMeldung('');
  ANF.teile.forEach((t,k)=>{ t.huepf=.15+k*.07; });
  ANF.plaetze.forEach(pl=>{ if(pl.leucht) pl.leucht.material.opacity=0; });
  const r=ANF.r, o=ANF.o, i=ANF.i;
  const nr=ANF.nr;
  setTimeout(()=>{ if(ANF.nr!==nr) return; const b=ANF.el&&ANF.el.querySelector('.ablende'); if(b) b.style.opacity='1'; },1150);
  setTimeout(()=>{ anfZu(); st.geloest.add(i); st.neu=i; zeigeFund(r,o,true); },1500);
}
function anfLesen(r){
  const zeig=()=>ANF.teile.map(t=>t.text).join(', ');
  if(r.typ==='auswahl') return 'Antworten: '+zeig()+'.';
  if(r.typ==='reihenfolge') return (ANF.v==='leine'?'Zettel: ':'Klötze: ')+ANF.teile.map(t=>t.text).join(', ')+'.';
  if(r.typ==='buchstaben' && ANF.v==='drehschloss') return (du?'Drehe':'Dreht')+' die Ringe, bis das Wort dasteht. Es hat '+ANF.plaetze.length+' Buchstaben.';
  if(r.typ==='zuordnen' && ANF.v==='memory') return 'Begriffe: '+r.paare.map(p=>ohnePunkte(p[0])).join(', ')+'.';
  if(r.typ==='buchstaben') return 'Buchstaben: '+ANF.teile.map(t=>t.text).join(', ')+'.';
  if(r.typ==='gruppen') return 'Kisten: '+r.gruppen.map(g=>ohnePunkte(g.name)).join(', ')+'. Klötze: '+ANF.teile.map(t=>t.text).join(', ')+'.';
  if(r.typ==='wahrfalsch') return 'Sätze: '+ANF.teile.map(t=>t.text).join(' ');
  if(r.typ==='zuordnen') return 'Pfosten: '+r.paare.map(p=>ohnePunkte(p[0])).join(', ')+'. Schilder: '+zeig()+'.';
  return '';
}


/* =================== Zweite Spielweisen =================== */
function anfAufbauNeu(r,breit,tief,hinten,vorn){
  const S=ANF.scene, W=ANF.W;
  if(ANF.v==='waage'){
    /* Balkenwaage: Säule, Balken, zwei Schalen an Schnüren */
    const L=ANF.hoch?2.3:3.5, H=2.7, sr=ANF.hoch?1.15:1.5, z0=hinten-.1;
    const fuss=gruppe(S,0,0,z0); box(fuss,1.6,.25,1.2,W.dunkel,0,.12,0); walze(fuss,.16,H,W.mittel,0,H/2,0); ball(fuss,.24,W.akzent,0,H+.05,0);
    const balken=gruppe(S,0,H,z0); box(balken,L*2+.4,.18,.22,W.mittel,0,0,0); [-1,1].forEach(v=>ball(balken,.14,W.akzent,v*L,0,0));
    const zeiger=box(balken,.07,.9,.07,W.akzent,0,-.45,.14);
    const sch=[{name:'✔ Wahr',farbe:'#cfeec0'},{name:'✘ Falsch',farbe:'#f6c8c0'}].map((x,k)=>{
      const g=gruppe(S,(k?1:-1)*L,H-1.7,z0);
      rohr(g,sr,sr*.8,.22,W.schale,0,.0,0); const innen=new THREE.Mesh(new THREE.CircleGeometry(sr*.92,28),mat(W.schaleInnen)); innen.rotation.x=-Math.PI/2; innen.position.y=.12; g.add(innen);
      [0,Math.PI,-Math.PI/2].forEach(a=>strich(g,[Math.cos(a)*sr*.95,.1,Math.sin(a)*sr*.95],[0,1.7,0],.02,W.schnur));
      const s=anfKlotz(x.name,1.9,.12,.75,{grund:x.farbe,rand:W.schild.rand,gross:62}); s.rotation.x=.9; s.position.set(0,-.45,sr+.35); g.add(s);
      const pl={g,leucht:anfLeucht(g,sr*2.3,sr*2.3),b:sr*2,t:sr*2,x:g.position.x,z:z0,art:'schale',k,inhalt:[]}; pl.leucht.position.y=.15; ANF.plaetze.push(pl); return pl; });
    ANF.waage={balken,sch,L,H,z0,w:0};
    mischen(r.aussagen.map((a,k)=>[a.text,a.wahr?0:1,k])).forEach(x=>anfNeuerKlotz(x[0],{gruppe:x[1],k:x[2]},{b:ANF.hoch?3.2:3.6,t:1.35,h:.22,gross:50,grund:W.tafel}));
    anfVorrat(ANF.teile,breit,vorn,hinten+3.0);
  } else if(ANF.v==='leine'){
    /* Wäscheleine zwischen zwei Pfosten, Zettel hängen an Klammern */
    const teile=mischenAnders(r.elemente.map((_,k)=>k)).map(k=>[r.elemente[k],k]);
    teile.forEach(x=>anfNeuerKlotz(x[0],{k:x[1]},{max:breit/Math.min(teile.length,4)-.6,h:.12,t:1.15,grund:W.zettel.grund,rand:W.zettel.rand}));
    const n=teile.length, fb=Math.max(...ANF.teile.map(t=>t.b))+.25, proLeine=Math.max(1,Math.floor((breit-1.2)/fb)), leinen=Math.ceil(n/proLeine);
    for(let j=0;j<leinen;j++){
      const y=2.1-j*1.25, z=hinten-.3+j*1.4, lb=breit-.4;
      [-1,1].forEach(v=>{ walze(S,.1,y+.3,W.pfosten,v*lb/2,(y+.3)/2,z); ball(S,.13,W.pfosten,v*lb/2,y+.32,z); });
      strich(S,[-lb/2,y,z],[lb/2,y,z],.025,W.leine);
      const inR=Math.min(proLeine,n-j*proLeine);
      for(let q=0;q<inR;q++){ const k=j*proLeine+q, x=(q-(inR-1)/2)*fb;
        const kl=gruppe(S,x,y,z); box(kl,.08,.32,.1,W.klammer,0,-.05,.04);
        const nr=anfKlotz((k+1)+'.',.8,.06,.55,{grund:W.feld.grund,rand:W.feld.rand,tinte:W.feld.tinte,gross:100,ohneSilben:1}); nr.rotation.x=.9; nr.position.set(0,.5,0); kl.add(nr);
        ANF.plaetze.push({g:kl,leucht:null,b:fb,t:1,x,y,z:z+.02,art:'leine',k,inhalt:[]}); }
    }
    anfVorrat(ANF.teile,breit,vorn,Math.min(vorn,hinten+1.2+leinen*1.4));
  } else if(ANF.v==='memory'){
    /* Memory: Begriffe (gelb) und Erklärungen (hell) verdeckt, je zwei aufdecken */
    const karten=mischen([].concat(...r.paare.map((p,k)=>[[p[0],k,0],[p[1],k,1]])));
    const n=karten.length, sp=ANF.hoch?3:Math.min(4,Math.ceil(n/2)+ (n>6?1:0)), reihen=Math.ceil(n/sp);
    const kb=Math.min(2.9,(breit-.6)/sp-.3), kt=Math.min(1.75,(tief-1.2)/reihen-.3);
    karten.forEach((x,j)=>{
      const g=new THREE.Group(); S.add(g);
      const K=W.karte, rueck=anfHolzBild('?',256,Math.round(256*kt/kb),{grund:K.rueck,rand:K.rand,tinte:K.tinte,gross:120});
      const vorn=anfHolzBild(x[0],Math.round(kb*128),Math.round(kt*128),{grund:x[2]?K.erkl:K.begriff,rand:x[2]?K.erklRand:K.begriffRand,gross:50});
      [rueck,vorn].forEach(tx=>{ tx.minFilter=THREE.LinearFilter; }); vorn.center.set(.5,.5); vorn.rotation=Math.PI;
      const seite=mat(K.seite), mR=new THREE.MeshLambertMaterial({map:rueck}), mV=new THREE.MeshLambertMaterial({map:vorn});
      const m=new THREE.Mesh(new THREE.BoxGeometry(kb,.1,kt),[seite,seite,mR,mV,seite,seite]); m.castShadow=true; m.receiveShadow=true; g.add(m); m.position.y=.05;
      g.userData.koerper=m; g.userData.mats=[mR,mV];
      const q=j%sp, rr=Math.floor(j/sp), inR=Math.min(sp,n-rr*sp);
      const teil={g,b:kb,t:kt,h:.1,text:ohnePunkte(x[0]),daten:{paar:x[1],seite:x[2],k:j},platz:null,heim:V((q-(inR-1)/2)*(kb+.3),0,(rr-(reihen-1)/2)*(kt+.3)+.3),ziel:null,memory:true,auf:false,gefunden:false};
      g.userData.anfTeil=teil; ANF.teile.push(teil); });
  } else if(ANF.v==='drehschloss'){
    /* Drehschloss: je Buchstabe ein Ring mit allen Buchstaben des Wortes */
    const woerter=ohnePunkte(r.wort).split(' ').filter(Boolean), gross=c=>c==='ß'?c:c.toUpperCase();
    const alle=[...woerter.join('')].map(gross), satz=[...new Set(alle)];
    const anzahl=alle.length+(woerter.length-1)*.5, rb=Math.min(1.0,(breit-1.4)/anzahl), L=satz.length, rad=Math.max(.55,L*.62/(2*Math.PI));
    const y=rad+.35, z=hinten+1.2;
    let x=-(anzahl*rb)/2+rb/2; const xs=[];
    woerter.forEach((w,wi)=>{ if(wi) x+=rb*.5; [...w].forEach(()=>{ xs.push(x); x+=rb; }); });
    const rahmen=gruppe(S,0,0,z); box(rahmen,anzahl*rb+.8,.3,rad*2+.4,W.dunkel,0,.15,0);
    [-1,1].forEach(v=>{ box(rahmen,.3,y+rad*.6,rad*1.6,W.mittel,v*(anzahl*rb/2+.25),(y+rad*.6)/2,0); });
    walze(rahmen,.08,anzahl*rb+.5,W.akzent,0,y,0).rotation.z=Math.PI/2;
    const blick=.57;
    alle.forEach((ziel,k)=>{
      const g=gruppe(S,xs[k],y,z), mix=mischen(satz.slice());
      mix.forEach((c,j)=>{ const a=j*2*Math.PI/L, pl=anfKlotz(c,rb*.86,.1,Math.min(.75,2*Math.PI*rad/L*.92),{grund:W.klotz.grund,rand:W.klotz.rand,gross:96,ohneSchatten:1});
        pl.rotation.x=a; pl.position.set(0,Math.cos(a)*rad-.05,Math.sin(a)*rad); g.add(pl); });
      const kern=new THREE.Mesh(new THREE.CylinderGeometry(rad*.9,rad*.9,rb*.8,Math.max(8,L)),mat(W.dunkel)); kern.rotation.z=Math.PI/2; g.add(kern);
      let start; do { start=Math.floor(Math.random()*L); } while(L>1 && mix[start]===ziel);
      const pl={g,leucht:null,x:xs[k],z,art:'ring',k,inhalt:[],buchst:mix,idx:start,L,rot:blick-start*2*Math.PI/L};
      g.rotation.x=pl.rot; ANF.plaetze.push(pl); });
  }
  ANF.teile.forEach(t=>{ t.g.position.copy(t.heim); t.g.position.y=3+Math.random()*2; t.ziel={p:t.heim.clone(),t0:-Math.random()*.25,d:.55,von:t.g.position.clone(),hops:0}; });
  ANF.flug=ANF.teile.slice();
  if(ANF.v==='waage') anfWaehle(ANF.teile[0]);
}
/* Memory: Karte aufdecken, Paare prüfen */
function anfMemory(t){
  if(ANF.sperre || t.auf || t.gefunden || t.ziel) return;
  t.auf=true; ANF.offen.push(t); TON.note(520,.08,'triangle',.1,0,700);
  if(ANF.offen.length<2) return;
  const a=ANF.offen[0], b=ANF.offen[1], nr=ANF.nr; ANF.sperre=true;
  setTimeout(()=>{
    if(!ANF.aktiv || ANF.nr!==nr) return;
    const beg=a.daten.seite?b:a, erk=a.daten.seite?a:b, paar=ANF.r.paare.some(p=>ohnePunkte(p[0])===beg.text && ohnePunkte(p[1])===erk.text);
    if(a.daten.seite!==b.daten.seite && paar){
      a.gefunden=b.gefunden=true; if(!ANF.teile.every(x=>x.gefunden)){ TON.note(784,.2,'triangle',.12); TON.note(1047,.25,'triangle',.12,.1); }
      ANF.offen=[]; ANF.sperre=false;
      if(ANF.teile.every(x=>x.gefunden)){ ANF.geprueft=true; anfGeschafft(); }
    } else {
      setTimeout(()=>{ if(!ANF.aktiv || ANF.nr!==nr) return; a.auf=b.auf=false; ANF.offen=[]; ANF.sperre=false; },900);
    }
  },550);
}
/* Drehschloss: Ring eine Stelle weiterdrehen */
function anfDrehe(pl){
  if(pl.art!=='ring') return;
  pl.idx=(pl.idx+1)%pl.L; pl.rot-=2*Math.PI/pl.L; TON.spiele('tick'); TON.note(300,.05,'square',.05); anfMeldung('');
}
/* Jedes Bild: Waage neigen, Karten drehen, Ringe drehen */
function anfBildNeu(dt,t){
  const W8=ANF.waage;
  if(W8){ const ziel=ANF.fertig?0:Math.max(-.22,Math.min(.22,(W8.sch[0].inhalt.length-W8.sch[1].inhalt.length)*.08));
    W8.w+=(ziel-W8.w)*Math.min(1,dt*3); W8.balken.rotation.z=W8.w+(ANF.fertig?Math.sin(t*6)*.02*Math.max(0,1-(t-ANF.fertigT)):0);
    W8.sch.forEach((pl,k)=>{ const v=k?1:-1; pl.g.position.set(v*W8.L*Math.cos(W8.w), W8.H+v*W8.L*Math.sin(W8.w)-1.7, W8.z0); pl.x=pl.g.position.x; }); }
  ANF.teile.forEach(x=>{ if(!x.memory) return;
    const zr=x.auf||x.gefunden?Math.PI:0; x.g.rotation.z+=(zr-x.g.rotation.z)*Math.min(1,dt*9);
    if(!x.ziel){ const hub=Math.sin(Math.abs(x.g.rotation.z)/Math.PI*Math.PI)*.8; x.g.position.set(x.heim.x,hub+(x.gefunden?.02:0),x.heim.z); }
    const gl=x.gefunden?.12+Math.sin(t*4)*.05:0; x.g.userData.mats[1].emissive.setRGB(gl*.6,gl,gl*.3); });
  ANF.plaetze.forEach(pl=>{ if(pl.art==='ring') pl.g.rotation.x+=(pl.rot-pl.g.rotation.x)*Math.min(1,dt*12); });
}

/* ---------- Jedes Bild: Kamera, Flüge, Auswahl, Fackeln ---------- */
function anfBild(){
  const jetzt=performance.now()/1000, dt=Math.min(.05,ANF.letzt?jetzt-ANF.letzt:1/60); ANF.letzt=jetzt; ANF.t+=dt; const t=ANF.t;
  /* Kamera: Größe anpassen, beim Öffnen von oben heranfahren */
  const cv=D3.renderer.domElement, w=cv.clientWidth||innerWidth, h=cv.clientHeight||innerHeight, a=w/h;
  ANF.cam.aspect=a;
  const halb=Math.tan(ANF.cam.fov*Math.PI/360), passt=Math.max((ANF.breit/2+.9)/(halb*a), (ANF.tief/2+1.2)/halb*.95);
  ANF.rein=Math.min(1,ANF.rein+dt/.9); const e=1-Math.pow(1-ANF.rein,3);
  const abst=passt*(1.22+(1-e)*.6), wi=1.0-(1-e)*.35;
  const zz=ANF.wackel>0?Math.sin(t*55)*ANF.wackel*.12:0; ANF.wackel=Math.max(0,ANF.wackel-dt);
  /* Der Blick zielt etwas vor die Tischmitte, damit oben Platz für die Frage bleibt */
  const ziel=V(zz,0,ANF.hoch?-.9:-.85);
  const stelle=d=>{ ANF.cam.position.set(ziel.x,Math.sin(wi)*d,ziel.z+Math.cos(wi)*d); ANF.cam.lookAt(ziel); ANF.cam.clearViewOffset(); ANF.cam.updateProjectionMatrix(); };
  stelle(abst);
  /* Der Inhalt (mit den Schildern der Kisten) soll zwischen Fragefenster und Knöpfen liegen, nicht dahinter */
  const kopf=ANF.el&&ANF.el.querySelector('.akopf'), fuss=ANF.el&&ANF.el.querySelector('.afuss');
  if(ANF.box && kopf && fuss){
    const oben0=cv.getBoundingClientRect().top, frO=kopf.getBoundingClientRect().bottom-oben0+10, frU=fuss.getBoundingClientRect().top-oben0-8;
    let p=anfInhaltPixel(h);
    if(frU-frO>80 && p[1]-p[0]>frU-frO){ stelle(abst*(p[1]-p[0])/(frU-frO)*1.03); p=anfInhaltPixel(h); }
    const dy=(frO+frU)/2-(p[0]+p[1])/2;
    if(Math.abs(dy)>1){ ANF.cam.setViewOffset(w,h,0,-dy,w,h); ANF.cam.updateProjectionMatrix(); }
  }
  /* Flüge im Bogen */
  ANF.flug=ANF.flug.filter(x=>{ const z=x.ziel; if(!z) return false; z.t0+=dt; const u=Math.max(0,Math.min(1,z.t0/z.d)), s=u*u*(3-2*u);
    x.g.position.lerpVectors(z.von,z.p,s); x.g.position.y+=Math.sin(u*Math.PI)*(z.hops?1.1:0);
    if(u>=1){ x.ziel=null; return false; } return true; });
  /* ausgewählter Klotz schwebt und leuchtet, Plätze leuchten */
  ANF.teile.forEach(x=>{ const gew=x===ANF.wahl && !x.platz;
    if(!x.ziel && !x.memory){ if(x.platz){ const p=anfStelle(x.platz,x.platz.inhalt.indexOf(x),x); x.g.position.lerp(p,Math.min(1,dt*14)); } else { const soll=gew?.55+Math.sin(t*5)*.08:0; x.g.position.y+=(soll-x.g.position.y)*Math.min(1,dt*12); } }
    const hang=x.platz&&x.platz.art==='leine'; x.g.rotation.x+=((hang?1.05:0)-x.g.rotation.x)*Math.min(1,dt*10); x.g.rotation.z=hang?Math.sin(t*1.7+x.daten.k)*.05:(x.memory?x.g.rotation.z:0);
    if(x.huepf!==undefined){ x.huepf-=dt; if(x.huepf<0 && x.huepf>-.5) x.g.position.y+=Math.sin(-x.huepf*Math.PI*2)*.06; }
    x.g.rotation.y=gew?Math.sin(t*3)*.08:0;
    if(!x.memory) x.g.userData.mats.forEach(m=>m.emissive.setRGB(gew?.22:0,gew?.16:0,0)); });
  const zeigt=!ANF.fertig && ANF.v!=='leine' && (ANF.wahl && !ANF.wahl.platz || ['reihenfolge','buchstaben','auswahl'].indexOf(ANF.r.typ)>=0);
  ANF.plaetze.forEach(pl=>{ const frei=pl.art==='kiste'||pl.art==='pfosten'||pl.art==='schale'||!pl.inhalt.length; if(pl.leucht) pl.leucht.material.opacity=zeigt&&frei?.35+Math.sin(t*4)*.2:0; });
  anfBildNeu(dt,t);
  ANF.licht.forEach(f=>f(t));
}

/* Prüfhilfe für den Browser-Test: ?pruefung */
if(location.search.indexOf('pruefung')>=0) window.__anf={ ANF, ANF_WAHL, anfOeffnen, anfPruefen, anfZu, anfLegeIn, anfZurueck, anfMemory, anfDrehe };

/* ===================================================================
   TISCHWELTEN: Aussehen des Rätseltisches (anfassen3d.js) je Szenario.
   bauen_escape3d.py setzt diese Datei direkt hinter anfassen3d.js.
   Jede Welt: Farben für Klötze, Schilder, Felder, Kisten, Waage, Leine,
   Memory, Drehschloss, Fragetafel (panel) und eine Kulisse-Funktion
   (Wand, Boden, Fenster, Deko, Tisch, Lichter). Zuordnung Szenario zu
   Welt in ANF_WELT_VON; ohne Eintrag gilt die Burg. CONFIG.tischwelt
   überschreibt (nur zum Testen). Sichtbar ist von der Wand nur das Band
   von etwa y -2 bis 1 hinter dem Tisch (quer); Fenster deshalb bei y -0.1.
   =================================================================== */
/* Neue Welt aus einer alten: einzelne Werte und Unter-Objekte ändern */
function anfStil(b,a){ const n=Object.assign({},b); Object.keys(a).forEach(k=>{ const x=a[k]; n[k]=(x && typeof x==='object' && !Array.isArray(x) && b[k] && typeof b[k]==='object') ? Object.assign({},b[k],x) : x; }); return n; }
/* ---------- Farben der Welten ---------- */
const ANF_WELTEN = {
  burg:{ hg:0x1c130d, himmel:[0xfff0d8,0x3a2a1a,.55], sonne:[0xfff2dc,.75], kulisse:anfBurg, panel:null,
    klotz:{grund:'#e9cf9c',rand:'#9a6a2a',tinte:'#3a2410',seite:0xc9a064,maser:'#7a4a1a'},
    schild:{grund:'#f6e6b8',rand:'#6a4220'}, tafel:'#f3e2bd', zettel:{grund:'#fbf3dc',rand:'#c8b080'},
    feld:{grund:'#8d8377',rand:'#5a5048',tinte:'#efe6d0',seite:0x6a6058},
    karte:{rueck:'#8a3a2f',rand:'#d9a830',tinte:'#f2d27a',seite:0xd9c9a0,begriff:'#f6d77a',begriffRand:'#9a6a2a',erkl:'#fbf3dc',erklRand:'#c8b080'},
    kiste:{wand:0x5e3c1e,boden:0x3e2812,ecke:0x4a2a10},
    dunkel:0x5a3a1e, mittel:0x7a5228, akzent:0xd9a830, akzentHell:0xe8c040, schale:0xc9a040, schaleInnen:0x9a7a30, schnur:0x3a2a1a,
    sockel:[0x7d7367,0x9d9387], pfosten:0x6a4220, ablage:0x8d8377, leine:0xe8e0c8, klammer:0xc08a4a, leucht:'rgba(255,230,120,1)' },
  technik:{ hg:0x070d18, himmel:[0xd8ecff,0x14202e,.62], sonne:[0xeaf4ff,.7], kulisse:anfTechnik,
    panel:{'--ag':'rgba(234,245,252,.97)','--ap':'#2a86b4','--at':'#0f2a44','--aw':'#2a5a7a','--ah':'#eef8ff'},
    klotz:{grund:'#e4f1fa',rand:'#2a9cc8',tinte:'#0f2a44',seite:0x9fb6c8,maser:null},
    schild:{grund:'#fff1b8',rand:'#2a6f98'}, tafel:'#eaf3f9', zettel:{grund:'#f7fbfe',rand:'#9ab8cc'},
    feld:{grund:'#1f3a52',rand:'#2bb5d8',tinte:'#bfeeff',seite:0x24384c},
    karte:{rueck:'#1c3d6e',rand:'#40d0f0',tinte:'#9fe8ff',seite:0x9fb6c8,begriff:'#f6d77a',begriffRand:'#b08a20',erkl:'#eef6fb',erklRand:'#9ab8cc'},
    kiste:{wand:0x4a5c72,boden:0x1c2532,ecke:0x40d0f0},
    dunkel:0x2a3646, mittel:0x5a6e84, akzent:0x40d0f0, akzentHell:0x9ff0ff, schale:0x8aa0b8, schaleInnen:0x34465a, schnur:0x9ab0c4,
    sockel:[0x34465a,0x5a6e84], pfosten:0x5a6e84, ablage:0x34465a, leine:0x40d0f0, klammer:0xb8c8d8, leucht:'rgba(120,230,255,1)' }
};
ANF_WELTEN.antike=anfStil(ANF_WELTEN.burg,{ hg:0x1a1208, himmel:[0xfff0d0,0x4a3a20,.6], sonne:[0xfff0d0,.75], kulisse:anfAntike,
  panel:{'--ag':'rgba(250,240,212,.97)','--ap':'#a0782a','--at':'#3a2a10','--aw':'#7a5a20','--ah':'#fff6d8'},
  klotz:{grund:'#efdcae',rand:'#a8803a',tinte:'#3a2a10',seite:0xcdb07a,maser:null}, schild:{grund:'#f6ebc8',rand:'#2f5a8a'}, tafel:'#f4e6c0', zettel:{grund:'#f6ecd0',rand:'#c0a060'},
  feld:{grund:'#8a7250',rand:'#5a4a30',tinte:'#f4e6c0',seite:0x7a6448}, karte:{rueck:'#24508a',rand:'#d9a830',tinte:'#f2d27a'},
  kiste:{wand:0xa88a5c,boden:0x6a5638,ecke:0xd9a830}, dunkel:0x7a6448, mittel:0xb09468, schnur:0x5a4a30,
  sockel:[0xa89070,0xc8b08a], pfosten:0xa08660, ablage:0x8a7250, leine:0xd8c8a0, klammer:0x8a6a40, leucht:'rgba(255,220,120,1)' });
ANF_WELTEN.schiff=anfStil(ANF_WELTEN.burg,{ hg:0x120c08, himmel:[0xffe8c8,0x2a1e14,.5], sonne:[0xfff0d8,.72], kulisse:anfSchiff,
  panel:{'--ap':'#6a4422','--aw':'#5a3a1a'},
  klotz:{grund:'#ecd6a4',rand:'#7a4a22',tinte:'#2a1a0a',seite:0xb08a5a,maser:'#6a3a1a'}, schild:{grund:'#f3e4bc',rand:'#4a2a12'},
  feld:{grund:'#5a4a3a',rand:'#3a2a1a',tinte:'#f0e0c0',seite:0x4a3a2a}, karte:{rueck:'#1f4a6a',rand:'#c9a040'},
  kiste:{wand:0x6a4426,boden:0x3a2414,ecke:0x2a2a2a}, akzent:0xb8862a, dunkel:0x4a2e18, mittel:0x6a4428, ablage:0x5a4a3a, sockel:[0x5a4a3a,0x7a6a58] });
ANF_WELTEN.wasser=anfStil(ANF_WELTEN.technik,{ hg:0x04121c, himmel:[0xbfeaff,0x0a2030,.62], sonne:[0xd8f4ff,.66], kulisse:anfWasser,
  panel:{'--ag':'rgba(230,248,250,.97)','--ap':'#1f8a9a','--at':'#0a2a34','--aw':'#2a6a74','--ah':'#e8fbfc'},
  klotz:{grund:'#e6f7f6',rand:'#22a3a8',tinte:'#0a2a34',seite:0x9cc8c8}, schild:{grund:'#ffe9a8',rand:'#1f6a7a'}, tafel:'#e8f6f6', zettel:{grund:'#f6fcfc',rand:'#8ac0c4'},
  feld:{grund:'#1a4a5a',rand:'#3ad0d8',tinte:'#c8faff',seite:0x1a3a48}, karte:{rueck:'#0f5a6a',rand:'#ffd070',tinte:'#bff6ff'},
  kiste:{wand:0x3a6a7a,boden:0x1a3440,ecke:0xffc850}, dunkel:0x24485a, mittel:0x4a7e8e, akzent:0xffc850, akzentHell:0xffe08a, schale:0x7ab0bc, schaleInnen:0x2a5462, schnur:0x9ac8d0,
  sockel:[0x2a5462,0x4a7e8e], pfosten:0x4a7e8e, ablage:0x2a5462, leine:0xffc850, klammer:0xb8d8dc, leucht:'rgba(120,255,240,1)' });
ANF_WELTEN.hof=anfStil(ANF_WELTEN.burg,{ hg:0x1a140c, himmel:[0xfff4dc,0x3a3020,.5], sonne:[0xfff6e0,.68], kulisse:anfHof, brett:'#8a4a30', bodenArt:'stroh', blick:'wiese', deko:'heu', kette:false, tischHolz:'#a06a38',
  panel:{'--ag':'rgba(250,244,222,.97)','--ap':'#6a8a2a','--at':'#2a2a10','--aw':'#5a6a20','--ah':'#fbf8e0'},
  klotz:{grund:'#f0dcb0',rand:'#8a6a30',tinte:'#3a2a10',seite:0xcfae78,maser:'#8a5a2a'}, schild:{grund:'#fbf0c8',rand:'#5a7a20'}, tafel:'#f6e8c4',
  feld:{grund:'#7a8a50',rand:'#4a5a28',tinte:'#f6f0d0',seite:0x5a6a38}, karte:{rueck:'#4a7a2a',rand:'#e8c040',tinte:'#f6e08a'},
  kiste:{wand:0x9a6a3a,boden:0x5a3a1e,ecke:0x6a4a2a}, dunkel:0x6a4a2a, mittel:0x9a7044, akzent:0xc9a040, akzentHell:0xe8c860, schale:0xb08a4a, schaleInnen:0x8a6a30, schnur:0x5a4a2a,
  sockel:[0x8a7a5a,0xa8987a], pfosten:0x8a6038, ablage:0x7a8a50, leucht:'rgba(255,240,140,1)' });
ANF_WELTEN.huette=anfStil(ANF_WELTEN.hof,{ brett:'#8a6440', bodenArt:'dielen', blick:'wald', deko:'holz' });
ANF_WELTEN.berg=anfStil(ANF_WELTEN.hof,{ brett:'#7a5a3a', bodenArt:'dielen', blick:'berge', deko:'holz',
  panel:{'--ap':'#3a6a9a','--aw':'#3a5a7a'}, schild:{rand:'#3a6a9a'}, karte:{rueck:'#3a6a9a'} });
ANF_WELTEN.winter=anfStil(ANF_WELTEN.hof,{ hg:0x0c1020, tischHolz:'#8a5a34', brett:'#7a5434', bodenArt:'dielen', blick:'schnee', deko:'tannen', kette:true,
  panel:{'--ag':'rgba(253,246,236,.97)','--ap':'#a83a2a','--at':'#2a1410','--aw':'#7a3a2a','--ah':'#fff6ee'},
  schild:{grund:'#fff4d8',rand:'#a83a2a'}, karte:{rueck:'#a8322a',rand:'#e8c040'}, feld:{grund:'#2a5a3a',rand:'#1a3a24',seite:0x1a3a24}, ablage:0x2a5a3a, kiste:{wand:0x8a3a2a,boden:0x4a1e14,ecke:0xe8c040} });
ANF_WELTEN.stube=anfStil(ANF_WELTEN.burg,{ hg:0x140e0a, himmel:[0xfff0d8,0x3a2a1a,.55], sonne:[0xfff2dc,.72], kulisse:anfStube, hell:false,
  panel:{'--ag':'rgba(248,242,230,.97)','--ap':'#7a3a2a','--at':'#2a1a10','--aw':'#6a4a3a','--ah':'#fdf6ea'},
  klotz:{grund:'#f2e6cc',rand:'#7a4a2a',tinte:'#2a1a10',seite:0xc8b08a,maser:null}, schild:{grund:'#fff4d0',rand:'#7a3a2a'}, tafel:'#f8f0dc', zettel:{grund:'#fffbe8',rand:'#c8b890'},
  feld:{grund:'#3a5a4a',rand:'#24382c',tinte:'#f0f6e8',seite:0x2a4034}, karte:{rueck:'#7a2a2a',rand:'#d9b050',tinte:'#f6dc8a'},
  kiste:{wand:0x6a4228,boden:0x3a2414,ecke:0xb8902a}, dunkel:0x4a2e1c, mittel:0x7a5236, sockel:[0x5a3a24,0x7a5236], pfosten:0x5a3a24, ablage:0x3a5a4a });
ANF_WELTEN.amt=anfStil(ANF_WELTEN.stube,{ hg:0x1a1e24, himmel:[0xffffff,0x4a5058,.5], sonne:[0xffffff,.6], hell:true,
  panel:{'--ag':'rgba(246,249,252,.97)','--ap':'#3a6aa8','--at':'#14243a','--aw':'#3a5272','--ah':'#f2f7fd'},
  klotz:{grund:'#ffffff',rand:'#3a78c0',tinte:'#14243a',seite:0xc8d4e0}, schild:{grund:'#ffe9a0',rand:'#2a5a98'}, tafel:'#f4f8fc', zettel:{grund:'#fffdf0',rand:'#b8c4d0'},
  feld:{grund:'#3a5a8a',rand:'#24406a',tinte:'#eef4ff',seite:0x2a4470}, karte:{rueck:'#2a5a98',rand:'#ffd060',tinte:'#fff0b0'},
  kiste:{wand:0x5a7a9a,boden:0x34485e,ecke:0xffc040}, dunkel:0x4a5a6c, mittel:0x8a9aac, akzent:0xffc040, akzentHell:0xffe080, schale:0xa8b4c0, schaleInnen:0x6a7a8a, schnur:0x5a6a7a,
  sockel:[0x8a9aac,0xb0bcc8], pfosten:0x8a9aac, ablage:0x3a5a8a, leine:0xe04a3a, klammer:0xffc040, leucht:'rgba(140,200,255,1)' });
ANF_WELTEN.zirkus=anfStil(ANF_WELTEN.burg,{ hg:0x1a0a10, himmel:[0xffe8f0,0x3a1a2a,.6], sonne:[0xfff0e0,.72], kulisse:anfZirkus,
  panel:{'--ag':'rgba(255,246,236,.97)','--ap':'#c0283a','--at':'#2a0a14','--aw':'#8a2a3a','--ah':'#fff4ea'},
  klotz:{grund:'#fff6e0',rand:'#c0283a',tinte:'#2a0a14',seite:0xe8c890,maser:null}, schild:{grund:'#ffe070',rand:'#8a1a2a'}, tafel:'#fff2dc', zettel:{grund:'#fffaf0',rand:'#e0b080'},
  feld:{grund:'#2a4a9a',rand:'#ffd040',tinte:'#fff4d0',seite:0x1a3070}, karte:{rueck:'#c0283a',rand:'#ffd040',tinte:'#ffe890'},
  kiste:{wand:0xc0283a,boden:0x6a1420,ecke:0xffd040}, dunkel:0x8a1a2a, mittel:0xc0283a, akzent:0xffd040, akzentHell:0xfff080, schale:0xffd040, schaleInnen:0xc09a20, schnur:0x8a1a2a,
  sockel:[0x2a4a9a,0x3a64c0], pfosten:0xc0283a, ablage:0x2a4a9a, leine:0xffd040, klammer:0x3a64c0 });
ANF_WELTEN.bloecke=anfStil(ANF_WELTEN.burg,{ hg:0x9ad4ff, himmel:[0xffffff,0x6a8a5a,.55], sonne:[0xffffff,.66], kulisse:anfBloecke,
  panel:{'--ag':'rgba(255,255,255,.97)','--ap':'#2a8a3a','--at':'#1a2a1a','--aw':'#3a6a3a','--ah':'#f4fff2'},
  klotz:{grund:'#fff4c0',rand:'#e0902a',tinte:'#2a1a0a',seite:0xf0c060,maser:null}, schild:{grund:'#ffffff',rand:'#2a7ad0'}, tafel:'#fffbe6', zettel:{grund:'#ffffff',rand:'#a0c8e8'},
  feld:{grund:'#3aa04a',rand:'#2a7a34',tinte:'#ffffff',seite:0x2a7a34}, karte:{rueck:'#2a7ad0',rand:'#ffd040',tinte:'#ffffff'},
  kiste:{wand:0xe04a3a,boden:0x9a2a20,ecke:0xffd040}, dunkel:0x2a7ad0, mittel:0x3aa04a, akzent:0xffd040, akzentHell:0xfff080, schale:0xe04a3a, schaleInnen:0x9a2a20, schnur:0x5a5a5a,
  sockel:[0x2a7ad0,0x4a9ae8], pfosten:0x3aa04a, ablage:0x3aa04a, leine:0xffffff, klammer:0xe04a3a, leucht:'rgba(255,255,160,1)' });
ANF_WELTEN.maerchen=anfStil(ANF_WELTEN.burg,{ hg:0x1a1030, himmel:[0xfff0ff,0x3a2a4a,.5], sonne:[0xfff4f0,.64], kulisse:anfMaerchen,
  panel:{'--ag':'rgba(253,246,240,.97)','--ap':'#8a4aa0','--at':'#2a1a30','--aw':'#6a4a7a','--ah':'#fdf4ff'},
  klotz:{grund:'#fbf0dc',rand:'#b06aa0',tinte:'#2a1a30',seite:0xe0c8b0,maser:null}, schild:{grund:'#fff0c0',rand:'#7a3a90'}, tafel:'#fbf2e4', zettel:{grund:'#fffaf2',rand:'#d8b8d0'},
  feld:{grund:'#5a3a7a',rand:'#e8c060',tinte:'#fff0d0',seite:0x4a2e66}, karte:{rueck:'#5a3a8a',rand:'#e8c060',tinte:'#ffe890'},
  kiste:{wand:0x8a5aa0,boden:0x4a2e5a,ecke:0xe8c060}, dunkel:0x5a3a7a, mittel:0x8a6aa8, akzent:0xe8c060, akzentHell:0xfff0a0, schale:0xe8c060, schaleInnen:0xb08a30, schnur:0x6a4a7a,
  sockel:[0x8a6aa8,0xb08ac8], pfosten:0x8a6aa8, ablage:0x5a3a7a, leine:0xf0d8f0, klammer:0xe8c060, leucht:'rgba(255,220,255,1)' });
/* Welches Szenario bekommt welchen Tisch (ohne Eintrag: Burg) */
const ANF_WELT_VON = { burg:'burg', mittelalterstadt:'burg', raumschiff:'technik', flughafen:'amt', zeitreise:'technik',
  grabkammer:'antike', museum:'antike', piratenschiff:'schiff', wikingerdorf:'schiff', unterwasser:'wasser',
  bauernhof:'hof', pferdehof:'hof', zoo:'hof', jahreszeiten:'hof', wald:'huette', maerchenwald:'huette', bergexpedition:'berg', weihnachten:'winter',
  bibliothek:'stube', detektiv:'stube', polizei:'amt', bahnhof:'amt', feuerwache:'amt', supermarkt:'amt', krankenhaus:'amt',
  zirkus:'zirkus', kloetzchenwelt:'bloecke', maerchenbuch:'maerchen' };
function anfWelt(){ return ANF_WELTEN[C.tischwelt] || ANF_WELTEN[ANF_WELT_VON[C.szenario]] || ANF_WELTEN.burg; }
ANF.W = anfWelt();

/* Burgnische: Steinwand, Fahnen, Fackeln, Holztisch, Kerzen */
function anfBurg(sc,breit,tief){
  const stein=bild(512,256,(g,w,h)=>{ g.fillStyle='#5d5249'; g.fillRect(0,0,w,h);
    for(let r=0;r<6;r++) for(let c=0;c<6;c++){ const x=c*w/5-(r%2)*w/10, y=r*h/6, v=78+Math.round(zufall()*30); g.fillStyle='rgb('+v+','+(v-8)+','+(v-16)+')'; g.fillRect(x+3,y+3,w/5-6,h/6-6); } });
  stein.wrapS=stein.wrapT=THREE.RepeatWrapping; stein.repeat.set(3,2);
  const wand=new THREE.Mesh(new THREE.PlaneGeometry(breit+16,14),new THREE.MeshLambertMaterial({map:stein})); wand.position.set(0,4,-tief/2-2.2); wand.receiveShadow=true; sc.add(wand);
  const bodenB=stein.clone(); bodenB.needsUpdate=true; bodenB.repeat.set(5,3);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(breit+16,tief+16),new THREE.MeshLambertMaterial({map:bodenB,color:0x9a8a7a})); boden.rotation.x=-Math.PI/2; boden.position.y=-2.6; boden.receiveShadow=true; sc.add(boden);
  /* Fahnen an der Wand */
  [-1,1].forEach(v=>{ const f=gruppe(sc,v*(breit/2-1.2),.35,-tief/2-2.1); box(f,1.6,2.6,.06,v<0?0x2f5aa8:0xa8322f,0,0,0); box(f,1.8,.12,.12,0x6a4a20,0,1.36,0);
    const z=new THREE.Mesh(new THREE.CircleGeometry(.42,20),mat(0xe8c040)); z.position.set(0,.2,.05); f.add(z); });
  /* Fenster mit Blick auf Wiesen und Berge */
  anfFenster(sc,breit,tief,ANF_BLICK.berge,0x4a3220,{b:breit-5.2,kreuz:true});
  /* Fackeln mit flackerndem Licht */
  [-1,1].forEach(v=>{ const x=v*(breit/2+1.2), f=gruppe(sc,x,-.6,-tief/2-1.9); walze(f,.08,.9,0x5a3a1a,0,0,0); rohr(f,.22,.12,.3,0x3a3a3a,0,.5,0);
    const fl=schein(f,'rgba(255,170,60,1)',0,.95,0,1.6), p=new THREE.PointLight(0xffa040,.9,14,1.6), s=v*1.7; p.position.set(0,1.2,.6); f.add(p);
    ANF.licht.push(t=>{ const k=.8+Math.sin(t*9+s)*.12+Math.sin(t*23+s*3)*.08; p.intensity=k; fl.scale.set(1.5*k,1.5*k,1); }); });
  /* Tisch */
  const holz=anfHolzBild('',512,256,{grund:'#a8743c',rand:'#a8743c'}); holz.wrapS=holz.wrapT=THREE.RepeatWrapping; holz.repeat.set(3,2);
  const platte=new THREE.Mesh(new THREE.BoxGeometry(breit+.8,.4,tief+.6),[mat(0x7a4f24),mat(0x7a4f24),new THREE.MeshLambertMaterial({map:holz}),mat(0x7a4f24),mat(0x8a5a2a),mat(0x7a4f24)]);
  platte.position.y=-.2; platte.receiveShadow=true; platte.castShadow=true; sc.add(platte);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(e=>box(sc,.45,2.3,.45,0x6a4220,e[0]*(breit/2-.3),-1.55,e[1]*(tief/2-.2)));
  /* Kerzen auf dem Tisch (hinten links und rechts) */
  [-1,1].forEach(v=>{ const k=gruppe(sc,v*(breit/2-.15),0,-tief/2+.15); walze(k,.16,.05,0xb08a3a,0,.03,0); walze(k,.09,.5,0xf4ecd8,0,.3,0); schein(k,'rgba(255,200,90,1)',0,.66,0,.5); });
}
/* Raumschiff-Labor: Wand aus Metallplatten, Fenster ins All, Leuchtstreifen, Steuerpult als Tisch */
function anfTechnik(sc,breit,tief){
  const zw=-tief/2-2.2;
  const platten=bild(512,256,(g,w,h)=>{ g.fillStyle='#0c141f'; g.fillRect(0,0,w,h);
    for(let r=0;r<2;r++) for(let c=0;c<4;c++){ const x=c*w/4+4, y=r*h/2+4, pw=w/4-8, ph=h/2-8, v=g.createLinearGradient(0,y,0,y+ph); v.addColorStop(0,'#2c3b4f'); v.addColorStop(1,'#1f2b3b'); g.fillStyle=v; g.fillRect(x,y,pw,ph);
      g.fillStyle='#55697f'; [[8,8],[pw-8,8],[8,ph-8],[pw-8,ph-8]].forEach(q=>{ g.beginPath(); g.arc(x+q[0],y+q[1],3,0,7); g.fill(); });
      g.strokeStyle='rgba(120,170,210,.25)'; g.lineWidth=2; g.strokeRect(x+18,y+18,pw-36,ph-36); } });
  platten.wrapS=platten.wrapT=THREE.RepeatWrapping; platten.repeat.set(4,2);
  const wand=new THREE.Mesh(new THREE.PlaneGeometry(breit+16,14),new THREE.MeshLambertMaterial({map:platten})); wand.position.set(0,4,zw); wand.receiveShadow=true; sc.add(wand);
  const gitter=bild(256,256,(g,w,h)=>{ g.fillStyle='#141c27'; g.fillRect(0,0,w,h); g.strokeStyle='#27374a'; g.lineWidth=3; for(let k=0;k<=4;k++){ g.beginPath(); g.moveTo(k*w/4,0); g.lineTo(k*w/4,h); g.stroke(); g.beginPath(); g.moveTo(0,k*h/4); g.lineTo(w,k*h/4); g.stroke(); } });
  gitter.wrapS=gitter.wrapT=THREE.RepeatWrapping; gitter.repeat.set(8,6);
  const boden=new THREE.Mesh(new THREE.PlaneGeometry(breit+16,tief+16),new THREE.MeshLambertMaterial({map:gitter})); boden.rotation.x=-Math.PI/2; boden.position.y=-2.6; boden.receiveShadow=true; sc.add(boden);
  /* Fenster ins All mit Sternen und Planet */
  const all=bild(512,200,(g,w,h)=>{ const v=g.createLinearGradient(0,0,w,h); v.addColorStop(0,'#05081a'); v.addColorStop(1,'#141a44'); g.fillStyle=v; g.fillRect(0,0,w,h);
    for(let k=0;k<140;k++){ g.fillStyle='rgba(255,255,255,'+(.3+zufall()*.7)+')'; const r=zufall()<.1?1.8:1; g.fillRect(zufall()*w,zufall()*h,r,r); }
    const p=g.createRadialGradient(w*.78,h*.62,4,w*.8,h*.68,70); p.addColorStop(0,'#ffcf8a'); p.addColorStop(.6,'#d8743a'); p.addColorStop(1,'#5a2a2a'); g.fillStyle=p; g.beginPath(); g.arc(w*.8,h*.68,62,0,7); g.fill();
    g.strokeStyle='rgba(255,220,170,.7)'; g.lineWidth=3; g.beginPath(); g.ellipse(w*.8,h*.68,100,18,-.25,0,7); g.stroke();
    g.fillStyle='#cfd8e8'; g.beginPath(); g.arc(w*.22,h*.3,14,0,7); g.fill(); });
  const fb=Math.min(8,breit-3), fh=2.2, fy=-.1;
  const fenster=new THREE.Mesh(new THREE.PlaneGeometry(fb,fh),new THREE.MeshBasicMaterial({map:all})); fenster.position.set(0,fy,zw+.06); sc.add(fenster);
  box(sc,fb+.5,.3,.3,0x3a4a5e,0,fy+fh/2+.1,zw+.1); box(sc,fb+.5,.3,.3,0x3a4a5e,0,fy-fh/2-.1,zw+.1);
  [-1,1].forEach(v=>box(sc,.3,fh+.5,.3,0x3a4a5e,v*(fb/2+.1),fy,zw+.1));
  /* Leuchtstreifen an der Wand */
  const cyan=basis(0x55dcff);
  [-1.6,1.5].forEach(y=>box(sc,breit+16,.07,.04,cyan,0,y,zw+.05));
  /* Schaltschränke links und rechts mit blinkenden Lämpchen und Lichtschein */
  const lampen=[];
  [-1,1].forEach(v=>{ const x=v*(breit/2+1.3), g=gruppe(sc,x,0,zw+.6);
    box(g,1.5,6.2,1,0x2a3646,0,1.1,0); box(g,1.2,1.6,.05,0x101822,0,2.6,.52);
    for(let r=0;r<4;r++) for(let c=0;c<3;c++){ const m=basis([0x55dcff,0x7dff9a,0xffc857][(r+c+(v>0?1:0))%3]); const l=box(g,.18,.12,.04,m,(c-1)*.35,2.05+r*.38,.56); lampen.push({l,s:zufall()*6}); }
    const p=new THREE.PointLight(0x55c8ff,.7,13,1.6); p.position.set(0,3.6,1.4); g.add(p); const sh=schein(g,'rgba(90,210,255,1)',0,3.6,.7,2.2), s=v*1.3;
    ANF.licht.push(t=>{ const k=.75+Math.sin(t*1.4+s)*.15; p.intensity=k; sh.scale.set(2.2*k,2.2*k,1); }); });
  ANF.licht.push(t=>lampen.forEach(q=>{ q.l.visible=Math.sin(t*(1.3+q.s*.3)+q.s*7)>-.55; }));
  /* Steuerpult als Tisch */
  const pult=bild(512,256,(g,w,h)=>{ g.fillStyle='#2b3848'; g.fillRect(0,0,w,h); g.strokeStyle='rgba(120,170,210,.14)'; g.lineWidth=1;
    for(let k=1;k<16;k++){ g.beginPath(); g.moveTo(k*w/16,0); g.lineTo(k*w/16,h); g.stroke(); } for(let k=1;k<8;k++){ g.beginPath(); g.moveTo(0,k*h/8); g.lineTo(w,k*h/8); g.stroke(); } });
  pult.wrapS=pult.wrapT=THREE.RepeatWrapping; pult.repeat.set(2,1.5);
  const seite=mat(0x1c2633);
  const platte=new THREE.Mesh(new THREE.BoxGeometry(breit+.8,.4,tief+.6),[seite,seite,new THREE.MeshLambertMaterial({map:pult}),seite,mat(0x243040),seite]);
  platte.position.y=-.2; platte.receiveShadow=true; platte.castShadow=true; sc.add(platte);
  box(sc,breit+.84,.06,.06,cyan,0,-.12,tief/2+.31); [-1,1].forEach(v=>box(sc,.06,.06,tief+.64,cyan,v*(breit/2+.41),-.12,0));
  [-1,1].forEach(v=>{ box(sc,1.4,2.3,tief-1.2,0x1c2633,v*(breit/2-1.3),-1.55,0); box(sc,1.1,.06,.06,cyan,v*(breit/2-1.3),-1.2,tief/2-.58); });
  /* Lichtsäulen hinten links und rechts auf dem Pult */
  [-1,1].forEach(v=>{ const k=gruppe(sc,v*(breit/2-.15),0,-tief/2+.15); walze(k,.2,.12,0x5a6e84,0,.06,0); walze(k,.12,.04,cyan,0,.14,0); schein(k,'rgba(90,220,255,1)',0,.45,0,.8); });
}

/* ---------- Bausteine für Kulissen ---------- */
const anfZW = tief => -tief/2-2.2;
function anfTon(f,v){ const n=parseInt(f.slice(1),16), c=[n>>16,(n>>8)&255,n&255].map(x=>Math.max(0,Math.min(255,Math.round(x*(1+v))))); return 'rgb('+c.join(',')+')'; }
function anfMuster(w,h,mal,rx,ry){ const t=bild(w,h,mal); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rx,ry); return t; }
function anfFlaeche(sc,tex,w,h,x,y,z,liegend,farbe){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:tex,color:farbe||0xffffff})); m.position.set(x,y,z); if(liegend) m.rotation.x=-Math.PI/2; m.receiveShadow=true; sc.add(m); return m; }
function anfRaum(sc,breit,tief,wand,boden,bodenFarbe){ anfFlaeche(sc,wand,breit+16,14,0,4,anfZW(tief)); anfFlaeche(sc,boden,breit+16,tief+16,0,-2.6,0,true,bodenFarbe); }
function anfTisch(sc,breit,tief,oben,kante,front,bein,block){
  const k=mat(kante), p=new THREE.Mesh(new THREE.BoxGeometry(breit+.8,.4,tief+.6),[k,k,new THREE.MeshLambertMaterial({map:oben}),k,mat(front),k]);
  p.position.y=-.2; p.receiveShadow=true; p.castShadow=true; sc.add(p);
  if(block) [-1,1].forEach(v=>box(sc,1.4,2.3,tief-1.2,bein,v*(breit/2-1.3),-1.55,0));
  else [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(e=>box(sc,.45,2.3,.45,bein,e[0]*(breit/2-.3),-1.55,e[1]*(tief/2-.2)));
}
function anfHolzTisch(sc,breit,tief,farbe,kante,bein,maser){ const t=anfHolzBild('',512,256,{grund:farbe,rand:farbe,maser:maser||'#5a3010'}); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,2); anfTisch(sc,breit,tief,t,kante,kante,bein); }
/* Fenster (oder Bild) in der Wand; rund = Bullauge */
function anfFenster(sc,breit,tief,mal,rahmen,opt){
  opt=opt||{}; const zw=anfZW(tief), fy=-.1;
  if(opt.rund){ const r=opt.r||1.2, m=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshBasicMaterial({map:bild(256,256,mal)})); m.position.set(opt.x||0,fy,zw+.06); sc.add(m); ring(sc,r+.05,.16,rahmen,opt.x||0,fy,zw+.1); return m; }
  const fb=opt.b||Math.min(8,breit-3), fh=2.2, m=new THREE.Mesh(new THREE.PlaneGeometry(fb,fh),new THREE.MeshBasicMaterial({map:bild(512,200,mal)})); m.position.set(0,fy,zw+.06); sc.add(m);
  box(sc,fb+.5,.3,.3,rahmen,0,fy+fh/2+.1,zw+.1); box(sc,fb+.5,.3,.3,rahmen,0,fy-fh/2-.1,zw+.1); [-1,1].forEach(v=>box(sc,.3,fh+.5,.3,rahmen,v*(fb/2+.1),fy,zw+.1));
  if(opt.kreuz){ box(sc,.14,fh,.16,rahmen,0,fy,zw+.12); box(sc,fb,.14,.16,rahmen,0,fy,zw+.12); }
  return m;
}
/* Flamme mit flackerndem Licht (licht = Farbe des Lichts oder 0) */
function anfFlamme(par,x,y,z,farbe,licht,gr,s){
  const fl=schein(par,farbe,x,y,z,gr); let p=null;
  if(licht){ p=new THREE.PointLight(licht,.9,14,1.6); p.position.set(x,y+.2,z+.6); par.add(p); }
  ANF.licht.push(t=>{ const k=.8+Math.sin(t*9+s)*.12+Math.sin(t*23+s*3)*.08; if(p) p.intensity=k; fl.scale.set(gr*k,gr*k,1); });
}
/* Ruhiges Licht, das langsam atmet */
function anfLampe(par,x,y,z,farbe,licht,gr,s){
  const fl=schein(par,farbe,x,y,z,gr), p=new THREE.PointLight(licht,.8,14,1.6); p.position.set(x,y,z+.6); par.add(p);
  ANF.licht.push(t=>{ const k=.85+Math.sin(t*1.3+s)*.1; p.intensity=k*.9; fl.scale.set(gr*k,gr*k,1); });
}
/* Lichterkette in Bögen vor der Wand */
function anfKette(sc,breit,tief,y,farben){
  const zw=anfZW(tief)+.25, L=breit+8, n=Math.round(L/.55), ms=farben.map(c=>basis(c)), kg=[]; let vor=null;
  for(let k=0;k<=n;k++){ const u=k/n, x=-L/2+u*L, yy=y-.4*Math.abs(Math.sin(u*Math.PI*4)), p=[x,yy,zw];
    if(vor) strich(sc,vor,p,.015,0x2a2a2a); vor=p; const b=ball(sc,.085,ms[k%ms.length],x,yy-.1,zw); b.castShadow=false; kg.push(b); }
  ANF.licht.push(t=>kg.forEach((b,k)=>{ b.visible=Math.sin(t*2.2+(k%3)*2.1)>-.6; }));
}
/* Kleine Ecken-Deko hinten links und rechts auf dem Tisch */
function anfEcken(sc,breit,tief,bau){ [-1,1].forEach(v=>bau(gruppe(sc,v*(breit/2-.15),0,-tief/2+.15),v)); }
const anfKreis=(g,x,y,r,f)=>{ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
const anfVieleck=(g,f,p)=>{ g.fillStyle=f; g.beginPath(); g.moveTo(p[0],p[1]); for(let k=2;k<p.length;k+=2) g.lineTo(p[k],p[k+1]); g.closePath(); g.fill(); };
function anfVerlauf(g,w,h,a,b){ const v=g.createLinearGradient(0,0,0,h); v.addColorStop(0,a); v.addColorStop(1,b); g.fillStyle=v; g.fillRect(0,0,w,h); }
function anfSterne(g,w,h,n,bis){ for(let k=0;k<n;k++){ g.fillStyle='rgba(255,255,240,'+(.4+zufall()*.6)+')'; const r=zufall()<.12?2:1.2; g.fillRect(zufall()*w,zufall()*h*(bis||1),r,r); } }
function anfBaum(g,x,y,s,f){ g.fillStyle='#5a3a20'; g.fillRect(x-3*s,y-14*s,6*s,14*s); anfVieleck(g,f,[x-16*s,y-10*s,x+16*s,y-10*s,x,y-44*s]); anfVieleck(g,f,[x-12*s,y-26*s,x+12*s,y-26*s,x,y-56*s]); }

/* ---------- Ausblicke für Fenster ---------- */
const ANF_BLICK = {
  wiese:(g,w,h)=>{ anfVerlauf(g,w,h,'#7cc0ee','#dff3ff'); anfKreis(g,w*.12,h*.25,22,'#ffe680');
    [[.35,.2],[.6,.15],[.85,.28]].forEach(c=>{ anfKreis(g,w*c[0],h*c[1],14,'#fff'); anfKreis(g,w*c[0]+16,h*c[1]+3,11,'#fff'); anfKreis(g,w*c[0]-15,h*c[1]+4,10,'#fff'); });
    g.fillStyle='#78b84a'; g.beginPath(); g.ellipse(w*.3,h*1.05,w*.45,h*.45,0,0,7); g.fill(); g.fillStyle='#5aa03a'; g.beginPath(); g.ellipse(w*.8,h*1.1,w*.4,h*.5,0,0,7); g.fill();
    g.fillStyle='#4a3a2a'; g.fillRect(w*.7,h*.45,8,40); anfKreis(g,w*.7+4,h*.4,26,'#3e8a34');
    g.strokeStyle='#8a6a40'; g.lineWidth=4; g.beginPath(); g.moveTo(0,h*.86); g.lineTo(w,h*.82); g.stroke(); for(let x=10;x<w;x+=40){ g.beginPath(); g.moveTo(x,h*.94); g.lineTo(x,h*.78); g.stroke(); } },
  wald:(g,w,h)=>{ anfVerlauf(g,w,h,'#8ccaf0','#e6f6ff'); anfKreis(g,w*.85,h*.2,18,'#fff2a0'); g.fillStyle='#5a9a42'; g.fillRect(0,h*.8,w,h*.2);
    for(let k=0;k<16;k++){ const x=zufall()*w, s=.8+zufall()*.9; anfBaum(g,x,h*(.86+zufall()*.1),s,['#2e6a34','#3a7a3a','#24582c'][k%3]); } },
  berge:(g,w,h)=>{ anfVerlauf(g,w,h,'#6ab0e8','#dff0ff');
    [[.0,.95,.22,.18,.5,.95],[.3,.95,.55,.08,.85,.95],[.6,.95,.82,.22,1.05,.95]].forEach((b,k)=>{ anfVieleck(g,['#7a8aa0','#6a7a92','#8696ac'][k],[w*b[0],h*b[1],w*b[2],h*b[3],w*b[4],h*b[5]]);
      const sx=w*b[2], sy=h*b[3]; anfVieleck(g,'#ffffff',[sx-28,sy+30,sx,sy,sx+28,sy+30,sx+10,sy+24,sx,sy+34,sx-12,sy+24]); });
    g.fillStyle='#6aa84a'; g.fillRect(0,h*.88,w,h*.12); },
  schnee:(g,w,h)=>{ anfVerlauf(g,w,h,'#18264e','#3a4a86'); anfSterne(g,w,h,90,.6); anfKreis(g,w*.85,h*.2,16,'#f4f0d0');
    g.fillStyle='#e8eef8'; g.beginPath(); g.ellipse(w*.3,h*1.05,w*.5,h*.4,0,0,7); g.fill(); g.fillStyle='#dfe8f4'; g.beginPath(); g.ellipse(w*.85,h*1.1,w*.35,h*.45,0,0,7); g.fill();
    [[.22,.68],[.36,.72],[.62,.74]].forEach(p=>{ const x=w*p[0], y=h*p[1]; g.fillStyle='#7a4a3a'; g.fillRect(x-20,y-24,40,24); anfVieleck(g,'#f4f8ff',[x-26,y-22,x+26,y-22,x,y-46]); g.fillStyle='#ffd860'; g.fillRect(x-8,y-16,8,8); });
    for(let k=0;k<70;k++) anfKreis(g,zufall()*w,zufall()*h,1.6,'rgba(255,255,255,.85)'); },
  stadt:(g,w,h,tag)=>{ if(tag) anfVerlauf(g,w,h,'#7ab8e8','#e4f2ff'); else { anfVerlauf(g,w,h,'#2a2450','#e88a5a'); anfSterne(g,w,h,30,.4); }
    let x=0; while(x<w){ const b=40+zufall()*50, hh=h*(.35+zufall()*.4); g.fillStyle=tag?['#c8b8a8','#a8b8c8','#d8c0a0','#b0a8b8'][Math.floor(zufall()*4)]:['#3a3050','#2e2a44','#463a58'][Math.floor(zufall()*3)]; g.fillRect(x,h-hh,b-4,hh);
      for(let yy=h-hh+10;yy<h-14;yy+=18) for(let xx=x+8;xx<x+b-14;xx+=14){ g.fillStyle=tag?'#dfeefa':(zufall()<.6?'#ffd870':'#4a4060'); g.fillRect(xx,yy,7,9); }
      x+=b; } },
  meer:(g,w,h)=>{ anfVerlauf(g,w,h,'#7cc4f0','#e2f4ff'); anfKreis(g,w*.75,h*.25,w*.08,'#ffe680'); g.fillStyle='#2a6a9a'; g.fillRect(0,h*.55,w,h*.45);
    g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=3; for(let k=0;k<12;k++){ const x=zufall()*w, y=h*(.6+zufall()*.35); g.beginPath(); g.arc(x,y,10,Math.PI*1.1,Math.PI*1.9); g.stroke(); }
    g.fillStyle='#c8a860'; g.beginPath(); g.ellipse(w*.25,h*.56,w*.12,h*.04,0,0,7); g.fill(); g.fillStyle='#4a3a2a'; g.fillRect(w*.25,h*.36,4,h*.2); anfKreis(g,w*.25+2,h*.36,12,'#3a8a3a'); },
  fische:(g,w,h)=>{ anfVerlauf(g,w,h,'#0e6a98','#032a4a'); g.fillStyle='rgba(255,255,255,.07)'; for(let k=0;k<4;k++){ const x=w*(.1+k*.25); anfVieleck(g,'rgba(255,255,255,.07)',[x,0,x+30,0,x+70,h,x+20,h]); }
    g.strokeStyle='#2a8a4a'; g.lineWidth=5; for(let k=0;k<9;k++){ const x=zufall()*w; g.beginPath(); g.moveTo(x,h); for(let y=h;y>h*.55;y-=8) g.lineTo(x+Math.sin(y*.08+k)*6,y); g.stroke(); }
    for(let k=0;k<9;k++){ const x=20+zufall()*(w-40), y=20+zufall()*(h*.7), f=['#ffa030','#ffd040','#ff6a5a','#6ad0ff','#c8a0ff'][k%5], r=8+zufall()*8, d=k%2?1:-1;
      g.fillStyle=f; g.beginPath(); g.ellipse(x,y,r*1.5,r,0,0,7); g.fill(); anfVieleck(g,f,[x-d*r*1.3,y,x-d*r*2.4,y-r*.8,x-d*r*2.4,y+r*.8]); anfKreis(g,x+d*r*.8,y-r*.2,2.2,'#102030'); }
    for(let k=0;k<25;k++){ g.strokeStyle='rgba(220,250,255,.6)'; g.lineWidth=1.5; g.beginPath(); g.arc(zufall()*w,zufall()*h,2+zufall()*3,0,7); g.stroke(); } },
  nacht:(g,w,h)=>{ anfVerlauf(g,w,h,'#1e1648','#6a4a8a'); anfSterne(g,w,h,80,.7); anfKreis(g,w*.18,h*.25,18,'#fff4c8'); anfKreis(g,w*.18+8,h*.25-4,16,'#2a2058');
    g.fillStyle='#2a2a4a'; g.beginPath(); g.ellipse(w*.65,h*1.1,w*.45,h*.45,0,0,7); g.fill();
    const x=w*.65, y=h*.72; g.fillStyle='#3a3460'; g.fillRect(x-50,y-40,100,40); [[-50,24],[36,24],[-12,26]].forEach(t=>{ g.fillRect(x+t[0],y-40-t[1]*2,t[1]-8,t[1]*2); anfVieleck(g,'#5a3a7a',[x+t[0]-4,y-40-t[1]*2,x+t[0]+t[1]-4,y-40-t[1]*2,x+t[0]+(t[1]-8)/2,y-40-t[1]*3]); });
    g.fillStyle='#ffd870'; [[-40,-56],[42,-56],[-4,-68],[-20,-24],[16,-24]].forEach(p=>g.fillRect(x+p[0],y+p[1],6,9)); },
  wueste:(g,w,h)=>{ anfVerlauf(g,w,h,'#f0c890','#fff0d0'); anfKreis(g,w*.8,h*.28,24,'#fff4b0');
    anfVieleck(g,'#d8a860',[w*.2,h*.8,w*.36,h*.3,w*.52,h*.8]); anfVieleck(g,'#c09050',[w*.36,h*.3,w*.52,h*.8,w*.42,h*.8]);
    g.fillStyle='#e8c080'; g.beginPath(); g.ellipse(w*.5,h*1.1,w*.7,h*.4,0,0,7); g.fill(); g.fillStyle='#3a8aa8'; g.fillRect(0,h*.88,w,h*.06);
    g.fillStyle='#4a6a2a'; for(let k=0;k<10;k++) g.fillRect(zufall()*w,h*.82,3,h*.08); }
};

/* ---------- Kulissen ---------- */
/* Grabkammer, Museum: Sandsteinwand, Wandbild, Säulen mit Feuerschalen, Steintisch */
function anfAntike(sc,breit,tief){
  const zw=anfZW(tief), quader=(fa,rx,ry)=>anfMuster(512,256,(g,w,h)=>{ g.fillStyle='#7a5e38'; g.fillRect(0,0,w,h);
    for(let r=0;r<4;r++) for(let c=0;c<5;c++){ const x=c*w/4-(r%2)*w/8, y=r*h/4, v=zufall()*.14-.07; g.fillStyle=anfTon(fa,v); g.fillRect(x+3,y+3,w/4-6,h/4-6); } },rx,ry);
  anfRaum(sc,breit,tief,quader('#c9a66c',4,4),quader('#b89a68',6,5),0xb8a888);
  /* Fries über dem Wandbild */
  const fries=anfMuster(256,64,(g,w,h)=>{ g.fillStyle='#d8b878'; g.fillRect(0,0,w,h); g.fillStyle='#2f5a8a'; g.fillRect(0,0,w,10); g.fillRect(0,h-10,w,10);
    for(let k=0;k<8;k++){ anfVieleck(g,k%2?'#b8482a':'#2f8a7a',[k*32,h-12,k*32+16,14,k*32+32,h-12]); anfKreis(g,k*32+16,h/2+6,5,'#e8c040'); } },(breit+16)/2.2,1);
  anfFlaeche(sc,fries,breit+16,.6,0,1.45,zw+.04);
  /* Wandbild statt Fenster: Fluss, Schilf, Sonne, Boot */
  anfFenster(sc,breit,tief,(g,w,h)=>{ g.fillStyle='#ead2a0'; g.fillRect(0,0,w,h); anfKreis(g,w*.5,h*.25,24,'#d8902a');
    g.strokeStyle='#d8902a'; g.lineWidth=3; for(let k=0;k<10;k++){ const a=k*Math.PI/9+Math.PI; g.beginPath(); g.moveTo(w*.5+Math.cos(a)*30,h*.25+Math.sin(a)*30); g.lineTo(w*.5+Math.cos(a)*44,h*.25+Math.sin(a)*44); g.stroke(); }
    g.fillStyle='#3a7ab0'; g.fillRect(0,h*.7,w,h*.3); g.strokeStyle='#e8f0f8'; g.lineWidth=2; for(let k=0;k<14;k++){ const x=k*40+10; g.beginPath(); g.moveTo(x,h*.82); g.lineTo(x+12,h*.78); g.lineTo(x+24,h*.82); g.stroke(); }
    g.strokeStyle='#3a8a3a'; g.lineWidth=3; for(let k=0;k<22;k++){ const x=k<11?k*9:w-(k-11)*9; g.beginPath(); g.moveTo(x,h*.75); g.lineTo(x+4,h*.38); g.stroke(); anfKreis(g,x+4,h*.38,4,'#5aa04a'); }
    g.fillStyle='#8a5a2a'; g.beginPath(); g.moveTo(w*.36,h*.66); g.quadraticCurveTo(w*.5,h*.8,w*.64,h*.66); g.fill(); g.fillStyle='#f4ead0'; anfVieleck(g,'#f4ead0',[w*.5,h*.64,w*.5,h*.38,w*.58,h*.6]); g.fillStyle='#6a4a2a'; g.fillRect(w*.495,h*.36,3,h*.3);
    g.strokeStyle='#2f5a8a'; g.lineWidth=8; g.strokeRect(4,4,w-8,h-8); },0x2f5a8a);
  /* Säulen mit Farbringen und Feuerschalen */
  [-1,1].forEach(v=>{ const g=gruppe(sc,v*(breit/2+1.4),0,zw+.7); walze(g,.5,9,0xd2b07c,0,1.9,0); [-1.6,0,1.2].forEach((y,k)=>rohr(g,.53,.53,.16,k===1?0x2f5a8a:0xd9a830,0,y,0));
    const f=gruppe(sc,v*(breit/2+1.4),0,zw+1.6); walze(f,.1,1.6,0x6a5030,0,-1.8,0); rohr(f,.5,.25,.35,0x9a7030,0,-.85,0); anfFlamme(f,0,-.45,0,'rgba(255,160,50,1)',0xffa040,1.7,v*1.7); });
  /* Tisch aus Stein */
  anfTisch(sc,breit,tief,quader('#b4925e',6,4),0x8a7050,0x9a8060,0x8a7050,true);
  anfEcken(sc,breit,tief,(g,v)=>{ rohr(g,.22,.12,.14,0x9a7030,0,.07,0); anfFlamme(g,0,.32,0,'rgba(255,190,80,1)',0,.55,v); });
}
/* Piratenschiff, Wikingerdorf: Planken, Bullauge mit Meer, Fässer, Laternen */
function anfSchiff(sc,breit,tief){
  const zw=anfZW(tief), planken=(fa,rx,ry)=>anfMuster(256,256,(g,w,h)=>{ const n=6; for(let k=0;k<n;k++){ g.fillStyle=anfTon(fa,zufall()*.24-.12); g.fillRect(0,k*h/n,w,h/n); g.fillStyle='rgba(0,0,0,.5)'; g.fillRect(0,k*h/n,w,3);
      const x=(k*97)%w; g.fillRect(x,k*h/n,3,h/n); anfKreis(g,x+8,k*h/n+10,2.5,'#2a2420'); anfKreis(g,x-6,k*h/n+10,2.5,'#2a2420'); }
    g.globalAlpha=.12; g.strokeStyle='#000'; for(let k=0;k<40;k++){ const a=zufall()*w, b=zufall()*h; g.beginPath(); g.moveTo(a,b); g.lineTo(a+50,b+zufall()*2); g.stroke(); } g.globalAlpha=1; },rx,ry);
  anfRaum(sc,breit,tief,planken('#6e4628',4,6),planken('#7a5232',6,5),0xb0a090);
  /* Bullaugen */
  [-3.2,0,3.2].forEach((x,k)=>anfFenster(sc,breit,tief,ANF_BLICK.meer,0xb8862a,{rund:true,r:k===1?1.15:.85,x}));
  /* Fässer und Laternen an der Seite */
  [-1,1].forEach(v=>{ const x=v*(breit/2+1.5), g=gruppe(sc,x,0,zw+1.2);
    [[0,-1.9],[0,-.5]].forEach(p=>{ rohr(g,.62,.62,1.35,0x7a4a26,0,p[1],0); [-.45,.45].forEach(d=>rohr(g,.64,.64,.08,0x2a2a2a,0,p[1]+d,0)); });
    const l=gruppe(sc,x-v*.3,1.6,zw+1.9); strich(l,[0,.4,0],[0,5,0],.03,0x6a5a40); box(l,.5,.08,.5,0x2a2a2a,0,.4,0); box(l,.5,.08,.5,0x2a2a2a,0,-.4,0); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(e=>box(l,.05,.8,.05,0x2a2a2a,e[0]*.22,0,e[1]*.22));
    anfFlamme(l,0,0,0,'rgba(255,170,60,1)',0xffa040,1.2,v*1.5); });
  /* Tisch aus dunklen Planken, Kerzen in Glas */
  anfHolzTisch(sc,breit,tief,'#7a5030',0x5a3a20,0x4a2e18,'#3a2010');
  anfEcken(sc,breit,tief,(g,v)=>{ walze(g,.16,.05,0x2a2a2a,0,.03,0); walze(g,.08,.4,0xf4ecd8,0,.25,0); rohr(g,.18,.18,.6,new THREE.MeshLambertMaterial({color:0xe8f4ff,transparent:true,opacity:.25}),0,.33,0); anfFlamme(g,0,.55,0,'rgba(255,200,90,1)',0,.5,v); });
}
/* Unterwasserstation: Platten, Bullaugen mit Fischen, Rohre, aufsteigende Blasen */
function anfWasser(sc,breit,tief){
  const zw=anfZW(tief), platten=anfMuster(512,256,(g,w,h)=>{ g.fillStyle='#08202a'; g.fillRect(0,0,w,h);
    for(let r=0;r<2;r++) for(let c=0;c<4;c++){ const x=c*w/4+4, y=r*h/2+4, pw=w/4-8, ph=h/2-8, v=g.createLinearGradient(0,y,0,y+ph); v.addColorStop(0,'#2a5462'); v.addColorStop(1,'#1c3c48'); g.fillStyle=v; g.fillRect(x,y,pw,ph);
      g.fillStyle='#6a9aa4'; [[8,8],[pw-8,8],[8,ph-8],[pw-8,ph-8]].forEach(q=>anfKreis(g,x+q[0],y+q[1],3,'#6a9aa4')); } },4,2);
  const gitter=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#10262e'; g.fillRect(0,0,w,h); g.strokeStyle='#24464f'; g.lineWidth=3; for(let k=0;k<=4;k++){ g.beginPath(); g.moveTo(k*w/4,0); g.lineTo(k*w/4,h); g.stroke(); g.beginPath(); g.moveTo(0,k*h/4); g.lineTo(w,k*h/4); g.stroke(); } },8,6);
  anfRaum(sc,breit,tief,platten,gitter);
  [-3.3,0,3.3].forEach((x,k)=>anfFenster(sc,breit,tief,ANF_BLICK.fische,0xffc850,{rund:true,r:k===1?1.25:.85,x}));
  /* Blasen vor den Bullaugen */
  const blasen=[]; for(let k=0;k<14;k++){ const b=schein(sc,'rgba(200,250,255,1)',(zufall()-.5)*8,-1.6+zufall()*3,zw+.4,.18+zufall()*.14); blasen.push({b,v:.3+zufall()*.4,x:b.position.x}); }
  ANF.licht.push(t=>blasen.forEach((q,k)=>{ q.b.position.y=-1.6+((t*q.v+k*.37)%1)*3.2; q.b.position.x=q.x+Math.sin(t*2+k)*.08; }));
  /* Rohre mit Ventilrad und Lampe */
  [-1,1].forEach(v=>{ const g=gruppe(sc,v*(breit/2+1.3),0,zw+.5); [-.35,.35].forEach(d=>walze(g,.18,9,0x4a7e8e,d,1.9,0)); ring(g,.4,.06,0xffc850,0,0,.3); box(g,.08,.8,.08,0xffc850,0,0,.3);
    anfLampe(g,0,2.2,.4,'rgba(90,230,240,1)',0x55d8e8,2,v*1.3); });
  /* Pult */
  const pult=anfMuster(512,256,(g,w,h)=>{ g.fillStyle='#24485a'; g.fillRect(0,0,w,h); g.strokeStyle='rgba(140,220,230,.14)'; for(let k=1;k<16;k++){ g.beginPath(); g.moveTo(k*w/16,0); g.lineTo(k*w/16,h); g.stroke(); } for(let k=1;k<8;k++){ g.beginPath(); g.moveTo(0,k*h/8); g.lineTo(w,k*h/8); g.stroke(); } },2,1.5);
  anfTisch(sc,breit,tief,pult,0x16303a,0x1c3c48,0x16303a,true);
  const cyan=basis(0x3ad0d8); box(sc,breit+.84,.06,.06,cyan,0,-.12,tief/2+.31); [-1,1].forEach(v=>box(sc,.06,.06,tief+.64,cyan,v*(breit/2+.41),-.12,0));
  anfEcken(sc,breit,tief,(g,v)=>{ walze(g,.2,.12,0x4a7e8e,0,.06,0); schein(g,'rgba(90,240,230,1)',0,.4,0,.7); });
}
/* Bauernhof, Pferdehof, Zoo, Jahreszeiten (hof); Wald, Märchenwald (huette); Berge (berg); Weihnachten (winter) */
function anfHof(sc,breit,tief){
  const W=ANF.W, zw=anfZW(tief);
  const bretter=anfMuster(256,256,(g,w,h)=>{ const n=6; for(let k=0;k<n;k++){ g.fillStyle=anfTon(W.brett,zufall()*.24-.12); g.fillRect(k*w/n,0,w/n,h); g.fillStyle='rgba(0,0,0,.45)'; g.fillRect(k*w/n,0,3,h); anfKreis(g,k*w/n+20,zufall()*h,4,'rgba(0,0,0,.25)'); }
    g.globalAlpha=.13; g.strokeStyle='#000'; for(let k=0;k<30;k++){ const a=zufall()*w, b=zufall()*h; g.beginPath(); g.moveTo(a,b); g.lineTo(a+zufall()*2,b+50); g.stroke(); } g.globalAlpha=1; },8,2);
  const boden=W.bodenArt==='stroh' ? anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#8a7444'; g.fillRect(0,0,w,h); for(let k=0;k<260;k++){ g.strokeStyle=['#b8984a','#d8b860','#6a5630'][k%3]; g.lineWidth=2; const a=zufall()*w, b=zufall()*h, l=8+zufall()*14, r=zufall()*3; g.beginPath(); g.moveTo(a,b); g.lineTo(a+Math.cos(r)*l,b+Math.sin(r)*l); g.stroke(); } },6,5)
    : anfMuster(256,256,(g,w,h)=>{ for(let k=0;k<5;k++){ g.fillStyle=anfTon('#8a6440',zufall()*.2-.1); g.fillRect(0,k*h/5,w,h/5); g.fillStyle='rgba(0,0,0,.4)'; g.fillRect(0,k*h/5,w,2); } },6,6);
  anfRaum(sc,breit,tief,bretter,boden,0xc8b8a0);
  box(sc,breit+16,.35,.25,0x4a2e1a,0,-1.5,zw+.12);
  anfFenster(sc,breit,tief,ANF_BLICK[W.blick],0x5a3a20,{kreuz:true});
  if(W.kette) anfKette(sc,breit,tief,1.3,[0xffd040,0xff5a40,0x60d060,0x60a0ff]);
  [-1,1].forEach(v=>{ const x=v*(breit/2+1.5), g=gruppe(sc,x,0,zw+1.3);
    if(W.deko==='heu'){ const heu=new THREE.MeshLambertMaterial({map:anfMuster(128,128,(q,w,h)=>{ q.fillStyle='#d4b450'; q.fillRect(0,0,w,h); for(let k=0;k<160;k++){ q.strokeStyle=['#b8962a','#f0d478','#a88a30'][k%3]; q.lineWidth=2; const a=zufall()*w, b=zufall()*h; q.beginPath(); q.moveTo(a,b); q.lineTo(a+zufall()*16-8,b+zufall()*6); q.stroke(); } },1,1)});
      heu.color.setHex(0xc8b490); box(g,1.7,1.1,1.2,heu,0,-2.05,0); box(g,1.7,1.1,1.2,heu,0,-.95,0); box(g,1.7,1.1,1.2,heu,-v*1.2,-2.05,.9); }
    else if(W.deko==='holz'){ for(let r=0;r<5;r++) for(let c=0;c<4-(r>2?1:0);c++){ const s=walze(g,.2,1.3,[0x8a5a30,0x7a4e2a,0x9a6a3a][(r+c)%3],(c-1.5)*.42+(r%2)*.2,-2.38+r*.38,0); s.rotation.x=Math.PI/2; } }
    else { [[0,-2.6,1],[-v*1.1,-2.6,.7]].forEach(b=>{ const t=gruppe(g,b[0],b[1],0), s=b[2]; walze(t,.12*s,.5*s,0x5a3a20,0,.25*s,0); [[1.1,1.1,.5],[.85,1,1.1],[.6,.9,1.6]].forEach(e=>kegel(t,e[0]*s,e[1]*s,0x2a6a3a,0,(e[2]+.3)*s,0)); ball(t,.12*s,0xe8c040,0,2.65*s,0);
      [[.5,.9],[-.4,1.3],[.3,1.75],[-.55,.8]].forEach(p=>ball(t,.08*s,0xd03a2a,p[0]*s,p[1]*s,.45*s)); }); }
    /* Laterne am Pfosten */
    const l=gruppe(sc,x-v*.2,0,zw+2.2); walze(l,.07,4,0x4a2e1a,0,-.6,0); box(l,.5,.06,.5,0x2a2a2a,0,1.85,0); box(l,.4,.5,.4,new THREE.MeshLambertMaterial({color:0xfff0c0,transparent:true,opacity:.35}),0,1.55,0); anfFlamme(l,0,1.55,0,'rgba(255,190,80,1)',0xffb050,1.1,v*1.6); });
  anfHolzTisch(sc,breit,tief,W.tischHolz,0x8a5a2a,0x7a4a22,'#7a4a1a');
  anfEcken(sc,breit,tief,(g,v)=>{ if(W.blick==='schnee'){ walze(g,.16,.05,0xb08a3a,0,.03,0); walze(g,.09,.5,0xd83a2a,0,.3,0); anfFlamme(g,0,.66,0,'rgba(255,200,90,1)',0,.5,v); }
    else { rohr(g,.2,.15,.36,0xb8603a,0,.18,0); ball(g,.22,0x4a9a3a,0,.45,0); [0,2.1,4.2].forEach(a=>ball(g,.07,[0xffd040,0xff6a8a,0xffffff][Math.round(a/2.1)],Math.cos(a)*.16,.6,Math.sin(a)*.16)); } });
}
/* Bibliothek, Detektiv (stube, warm und dunkel); Polizei, Bahnhof, Feuerwache, Supermarkt, Krankenhaus (amt, hell) */
function anfStube(sc,breit,tief){
  const W=ANF.W, hell=W.hell, zw=anfZW(tief);
  const wand=anfMuster(256,256,(g,w,h)=>{ g.fillStyle=hell?'#e2e8ee':'#6a3a2e'; g.fillRect(0,0,w,h);
    if(hell){ g.strokeStyle='#cfd8e0'; g.lineWidth=2; for(let k=0;k<=4;k++){ g.beginPath(); g.moveTo(k*w/4,0); g.lineTo(k*w/4,h); g.stroke(); g.beginPath(); g.moveTo(0,k*h/4); g.lineTo(w,k*h/4); g.stroke(); } }
    else { for(let r=0;r<6;r++) for(let c=0;c<6;c++) anfKreis(g,c*w/6+(r%2)*w/12+10,r*h/6+20,4,'#9a6a3a'); g.fillStyle='rgba(0,0,0,.12)'; for(let k=0;k<6;k++) g.fillRect(k*w/6+w/12-1,0,2,h); } },6,3);
  const boden=hell ? anfMuster(256,256,(g,w,h)=>{ for(let r=0;r<4;r++) for(let c=0;c<4;c++){ g.fillStyle=(r+c)%2?'#c8ced6':'#e6eaee'; g.fillRect(c*w/4,r*h/4,w/4,h/4); } },8,7)
    : anfHolzBild('',256,256,{grund:'#6a4428',rand:'#3a2414',maser:'#2a1408'});
  if(!hell){ boden.wrapS=boden.wrapT=THREE.RepeatWrapping; boden.repeat.set(8,7); }
  anfRaum(sc,breit,tief,wand,boden);
  box(sc,breit+16,1.6,.2,hell?0xb8c4d0:0x4a2e1c,0,-1.9,zw+.1); box(sc,breit+16,.12,.28,hell?0x9aa8b6:0x3a2414,0,-1.1,zw+.14);
  anfFenster(sc,breit,tief,(g,w,h)=>ANF_BLICK.stadt(g,w,h,hell),hell?0xe8eef4:0x3a2414,{kreuz:!hell});
  [-1,1].forEach(v=>{ const x=v*(breit/2+1.5), g=gruppe(sc,x,0,zw+.9), rf=hell?0x8a9aac:0x4a2e1c;
    box(g,2.2,6.4,.8,rf,0,.6,-.1); const farben=hell?[0x2a5a98,0xd03a2a,0xf0c030,0x3a9a4a,0xf4f4f4]:[0x8a2a2a,0x2a5a3a,0x2a3a6a,0xb08a3a,0x5a3a6a,0x7a4a2a];
    for(let r=0;r<5;r++){ const y=-2.5+r*1.25; box(g,2.1,.08,.75,rf,0,y,0); let bx=-.95; while(bx<.9){ const bb=hell?.22:.12+zufall()*.12, bh=hell?.95:.7+zufall()*.35; box(g,bb-.02,bh,.55,farben[Math.floor(zufall()*farben.length)],bx+bb/2,y+.04+bh/2,.05); bx+=bb; } }
    const l=gruppe(sc,x-v*1.6,0,zw+1.9); walze(l,.05,4.4,0x2a2a2a,0,-.4,0); rohr(l,.25,.5,.5,hell?0xf4f4f4:0x2a5a3a,0,1.9,0,18,true);
    anfLampe(l,0,1.7,0,hell?'rgba(230,240,255,1)':'rgba(255,210,130,1)',hell?0xf0f6ff:0xffc870,1.3,v); });
  anfHolzTisch(sc,breit,tief,hell?'#7e94ac':'#7a4a2a',hell?0x5a6a7e:0x5a3420,hell?0x4a5a6c:0x4a2a18,hell?'#4a5a70':'#3a1a08');
  anfEcken(sc,breit,tief,(g,v)=>{ if(v<0){ rohr(g,.16,.16,.36,hell?0x3a6aa8:0x2a2a2a,0,.18,0); [[-.05,.06,0xd03a2a],[.05,-.03,0x2a5a98],[0,0,0xf0c030]].forEach(p=>{ const s=walze(g,.025,.5,p[2],p[0],.4,p[1]); s.rotation.z=p[0]*2; }); }
    else { box(g,.5,.1,.4,hell?0xf4f4f4:0xe8dcc0,0,.05,0); box(g,.5,.1,.4,hell?0xd8e4f0:0xd8c8a0,0,.15,.02); box(g,.5,.1,.4,hell?0xf4f4f4:0xe8dcc0,0,.25,-.01); } });
}
/* Zirkus: Zeltbahnen, Lichterkette, Sterne-Emblem, Podeste, Manege-Tisch */
function anfZirkus(sc,breit,tief){
  const zw=anfZW(tief);
  const zelt=anfMuster(256,256,(g,w,h)=>{ for(let k=0;k<4;k++){ const v=g.createLinearGradient(k*w/4,0,(k+1)*w/4,0); const f=k%2?'#f6ead6':'#c8283a'; v.addColorStop(0,anfTon(f,-.18)); v.addColorStop(.5,f); v.addColorStop(1,anfTon(f,-.18)); g.fillStyle=v; g.fillRect(k*w/4,0,w/4,h); } },7,1);
  const sand=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#c89a5a'; g.fillRect(0,0,w,h); for(let k=0;k<400;k++){ g.fillStyle=['#a87a40','#e0b878','#b88a4a'][k%3]; g.fillRect(zufall()*w,zufall()*h,3,2); } },6,5);
  anfRaum(sc,breit,tief,zelt,sand);
  anfFenster(sc,breit,tief,(g,w,h)=>{ anfVerlauf(g,w,h,'#d8283a','#8a1424'); for(let k=0;k<5;k++){ const a=Math.PI*(1.15+k*.175), x=w/2+Math.cos(a)*92, y=h/2+20+Math.sin(a)*92; anfStern(g,x,y,13,'#ffe070'); } anfStern(g,w/2,h/2+18,46,'#ffd040'); anfKreis(g,w/2,h/2+18,12,'#fff4c0'); },0xd9a830,{rund:true,r:1.15});
  anfKette(sc,breit,tief,1.2,[0xffd040,0xff4a5a,0x5ad0ff,0x7aff7a,0xff9a30]);
  [-1,1].forEach(v=>{ const g=gruppe(sc,v*(breit/2+1.6),0,zw+1.6); rohr(g,.9,.9,1.4,0xc0283a,0,-1.9,0); rohr(g,.92,.92,.12,0xffd040,0,-1.25,0); rohr(g,.92,.92,.12,0xffd040,0,-2.5,0); rohr(g,.9,.9,.06,0x2a4a9a,0,-1.17,0);
    const b=ball(g,.55,v<0?0xffd040:0x3a64c0,0,-.6,0); rohr(g,.56,.56,.14,v<0?0xc0283a:0xffffff,0,-.6,0);
    anfLampe(g,0,1.6,.4,'rgba(255,230,160,1)',0xffe0a0,2,v*1.7); ANF.licht.push(t=>{ b.rotation.y=t*.8*v; }); });
  const samt=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#b01e30'; g.fillRect(0,0,w,h); g.fillStyle='rgba(255,210,80,.18)'; for(let r=0;r<4;r++) for(let c=0;c<4;c++) anfStern(g,c*w/4+w/8,r*h/4+h/8,8,'rgba(255,210,80,.25)'); },3,2);
  anfTisch(sc,breit,tief,samt,0xd9a830,0xb01e30,0x8a1a2a,true);
  anfEcken(sc,breit,tief,(g,v)=>{ kegel(g,.22,.5,v<0?0x3a64c0:0xffd040,0,.25,0); ball(g,.08,0xffffff,0,.55,0); });
}
function anfStern(g,x,y,r,f){ const p=[]; for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, q=k%2?r*.45:r; p.push(x+Math.cos(a)*q,y+Math.sin(a)*q); } anfVieleck(g,f,p); }
/* Klötzchenwelt: Wand aus bunten Bauklötzen, Klotztürme, Klötzchenbaum, Tisch aus Fliesen */
function anfBloecke(sc,breit,tief){
  const zw=anfZW(tief), fa=['#e04a3a','#ffd040','#2a7ad0','#3aa04a','#ff9a30','#9a5ad0'];
  const wand=anfMuster(256,256,(g,w,h)=>{ for(let r=0;r<4;r++){ let x=-(r%2)*32; while(x<w){ const b=64; g.fillStyle=fa[Math.floor(zufall()*fa.length)]; g.fillRect(x+2,r*64+2,b-4,60); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(x+2,r*64+2,b-4,8); g.fillStyle='rgba(0,0,0,.15)'; g.fillRect(x+2,r*64+54,b-4,8); x+=b; } } },5,3);
  const platte=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#4ab04a'; g.fillRect(0,0,w,h); for(let k=0;k<60;k++) anfKreis(g,zufall()*w,zufall()*h,3+zufall()*5,['#3e9a3e','#5ac05a'][k%2]); },4,4);
  anfRaum(sc,breit,tief,wand,platte);
  [-1,1].forEach(v=>{ const g=gruppe(sc,v*(breit/2+1.6),0,zw+1.4);
    for(let k=0;k<7;k++){ const c=parseInt(fa[(k+(v>0?3:0))%fa.length].slice(1),16); box(g,1,.7,1,c,(k%2)*.12-.06,-2.25+k*.7,0); }
    const b=gruppe(sc,v*(breit/2+1.6)-v*1.6,0,zw+2.4); walze(b,.18,2.4,0x8a5a30,0,-1.4,0); ball(b,.95,0x3aa04a,0,.5,0); ball(b,.6,0x4ac05a,.35,1.1,.2); });
  const fl=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#4a86c0'; g.fillRect(0,0,w,h); for(let r=0;r<4;r++) for(let c=0;c<4;c++){ g.fillStyle=(r+c)%2?'#5f9fd8':'#6eaee4'; g.fillRect(c*w/4+2,r*h/4+2,w/4-4,h/4-4); } },3,2);
  anfTisch(sc,breit,tief,fl,0xffd040,0xe04a3a,0x2a7ad0,true);
  anfEcken(sc,breit,tief,(g,v)=>{ box(g,.4,.4,.4,v<0?0xe04a3a:0x2a7ad0,0,.2,0); box(g,.3,.3,.3,0xffd040,0,.55,0); });
}
/* Märchenbuch: Sternentapete, Fenster mit Schloss bei Nacht, Bücherstapel, Glitzer, Buch als Tisch */
function anfMaerchen(sc,breit,tief){
  const zw=anfZW(tief);
  const tapete=anfMuster(256,256,(g,w,h)=>{ g.fillStyle='#4a3570'; g.fillRect(0,0,w,h); for(let r=0;r<4;r++) for(let c=0;c<4;c++) anfStern(g,c*w/4+(r%2)*w/8+16,r*h/4+24,7,'rgba(240,200,90,.7)'); },6,3);
  const boden=anfHolzBild('',256,256,{grund:'#5a3a3a',rand:'#3a2020',maser:'#2a1010'}); boden.wrapS=boden.wrapT=THREE.RepeatWrapping; boden.repeat.set(8,7);
  anfRaum(sc,breit,tief,tapete,boden);
  anfFenster(sc,breit,tief,ANF_BLICK.nacht,0x8a6aa8,{kreuz:true});
  const glitzer=[];
  [-1,1].forEach(v=>{ const g=gruppe(sc,v*(breit/2+1.5),0,zw+1.4);
    [[0xa83a5a,1.9,.5],[0x3a6aa8,1.7,.45],[0x4a8a4a,1.8,.5],[0xd8a030,1.5,.4]].forEach((b,k)=>{ const y=-2.6+k*.48+.24; const bk=box(g,b[1],.44,1.3,b[0],0,y,0); bk.rotation.y=(k%2?.12:-.1)*v; const s=box(g,b[1]-.12,.36,1.22,0xf4ead0,.06,y,0); s.rotation.y=bk.rotation.y; });
    for(let k=0;k<5;k++) glitzer.push({s:schein(g,'rgba(255,230,150,1)',(zufall()-.5)*1.6,-.6+zufall()*2.2,.4,.4),p:zufall()*6});
    anfLampe(g,0,1.2,.6,'rgba(230,180,255,1)',0xe0b0ff,1.8,v); });
  ANF.licht.push(t=>glitzer.forEach(q=>{ const k=Math.max(0,Math.sin(t*2.5+q.p)); q.s.scale.set(.5*k,.5*k,1); }));
  const seiten=anfMuster(512,256,(g,w,h)=>{ g.fillStyle='#c8ae84'; g.fillRect(0,0,w,h); const v=g.createLinearGradient(w/2-40,0,w/2+40,0); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(.5,'rgba(90,60,30,.35)'); v.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=v; g.fillRect(w/2-40,0,80,h);
    g.strokeStyle='rgba(120,90,60,.12)'; g.lineWidth=2; for(let y=30;y<h-20;y+=18){ g.beginPath(); g.moveTo(30,y); g.lineTo(w/2-50,y); g.moveTo(w/2+50,y); g.lineTo(w-30,y); g.stroke(); } },1,1);
  anfTisch(sc,breit,tief,seiten,0x7a3a90,0xd8c8a8,0x5a3a7a,true);
  anfEcken(sc,breit,tief,(g,v)=>{ walze(g,.16,.05,0xe8c060,0,.03,0); walze(g,.09,.5,0xf4e0f0,0,.3,0); anfFlamme(g,0,.66,0,'rgba(255,210,140,1)',0,.5,v); });
}

start();
})();
