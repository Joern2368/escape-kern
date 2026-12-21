/* Leseband-Textwerkstatt: Engine. Liest CONFIG (vom Assistenten geschrieben) und baut daraus
   die Blätter für eine Leseband-Woche: Lehrkraft, Texte je Stufe, Chorlesen, Aufwärmwörter,
   Vorlesetheater, Fragen. Zahlen (Wörter, Satzlängen, LIX) und Regelprüfung rechnet die Engine
   selbst aus dem Text aus, nicht die KI. Kein Backslash, keine Zeilenkommentare. */
(function(){
'use strict';
const C = (typeof CONFIG !== 'undefined') ? CONFIG : {};
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
const fehler = t => { if(typeof zeigeFehler === 'function') zeigeFehler(t); else alert(t); };

/* ---------- Stufen ---------- */
const STUFEN = [
  { key: 'stufe1', nr: 1, zeichen: '●', name: 'Stufe ●', grenze: 8 },
  { key: 'stufe2', nr: 2, zeichen: '●●', name: 'Stufe ●●', grenze: 12 },
  { key: 'stufe3', nr: 3, zeichen: '●●●', name: 'Stufe ●●●', grenze: 0 } ];
const da = STUFEN.filter(s => Array.isArray(C[s.key]) && C[s.key].length);
if(!da.length){ fehler('Im Code fehlen die Texte (stufe1, stufe2 oder stufe3). Bitte den Assistenten bitten, den Code noch einmal vollständig auszugeben.'); return; }
const mitte = da.find(s => s.nr === 2) || da[0];
const klasse = Math.max(1, Math.min(10, parseInt(C.klasse, 10) || 4));
if(klasse <= 2){ STUFEN[0].grenze = 6; STUFEN[1].grenze = 8; }
const minuten = Math.max(10, Math.min(45, parseInt(C.minuten, 10) || 20));
const verfahren = (Array.isArray(C.verfahren) && C.verfahren.length ? C.verfahren : ['chor', 'tandem']).map(v => String(v).toLowerCase());
const hat = v => verfahren.indexOf(v) >= 0;
const theater = Array.isArray(C.theater) ? C.theater.filter(z => Array.isArray(z) && z.length >= 2) : [];
const fragen = Array.isArray(C.fragen) ? C.fragen.filter(f => f && f.frage) : [];
const aufwaermen = Array.isArray(C.aufwaermen) ? C.aufwaermen.map(String).filter(Boolean) : [];

/* ---------- Silben (wie in der Escape-Engine) ---------- */
const PUNKT = '·';
const VOK = 'aeiouäöüy', DIPH = ['ei','ai','au','eu','äu','ie','ey','ay'];
const ONSET = ['schl','schr','schw','str','spr','spl','sch','ch','ck','ph','qu','bl','br','dr','fl','fr','gl','gr','kl','kr','pl','pr','tr','zw','th'];
const istLaut = c => !!c && (c === 'ß' || c.toLowerCase() !== c.toUpperCase());
function silbenWort(w){
  if(w.indexOf(PUNKT) >= 0) return w.split(PUNKT).filter(Boolean);
  const l = w.toLowerCase(), kerne = [];
  let i = 0;
  while(i < l.length){
    if(VOK.indexOf(l[i]) >= 0 && !(l[i] === 'u' && l[i-1] === 'q')){
      let j = i + 1;
      if(DIPH.indexOf(l.slice(i, i+2)) >= 0 || (l[i+1] === l[i] && 'aeo'.indexOf(l[i]) >= 0)) j = i + 2;
      kerne.push([i, j]); i = j;
    } else i++;
  }
  if(kerne.length < 2) return [w];
  const out = []; let start = 0;
  for(let k = 0; k < kerne.length - 1; k++){
    const a = kerne[k][1], b = kerne[k+1][0], kons = l.slice(a, b);
    let on = kons.slice(-1);
    ONSET.forEach(o => { if(kons.endsWith(o) && o.length > on.length) on = o; });
    const cut = b - on.length;
    if(cut > start){ out.push(w.slice(start, cut)); start = cut; }
  }
  out.push(w.slice(start)); return out;
}
/* Ein Wort (mit Satzzeichen) in farbige Silben; Satzzeichen bleiben schwarz */
function silbenHtml(text){
  let out = '', wort = '';
  const fertig = () => { if(!wort) return; silbenWort(wort).forEach((s, k) => { out += '<span class="' + (k % 2 ? 'sr' : 'sb') + '">' + esc(s) + '</span>'; }); wort = ''; };
  [...text].forEach((c, i, z) => { if(istLaut(c) || (c === PUNKT && istLaut(z[i-1]) && istLaut(z[i+1]))) wort += c; else { fertig(); out += esc(c); } });
  fertig(); return out;
}
const ohnePunkte = s => { const t = [...String(s)]; return t.filter((c, i) => !(c === PUNKT && istLaut(t[i-1]) && istLaut(t[i+1]))).join(''); };

/* ---------- Text in Wörter zerlegen ----------
   Betonungszeichen im Text: | kurze Pause, || lange Pause, *Wort* betonen.
   Sie erscheinen nur auf dem Chor-Blatt. */
function zerlegen(absatz){
  const roh = String(absatz).split(' ').filter(Boolean), out = [];
  let fett = false;
  roh.forEach(stueck => {
    let s = stueck, pause = 0;
    while(s.endsWith('|')){ pause++; s = s.slice(0, -1); }
    while(s.startsWith('|')){ if(out.length) out[out.length-1].pause = Math.max(out[out.length-1].pause, 1); s = s.slice(1); }
    if(!s){ if(out.length) out[out.length-1].pause = Math.max(out[out.length-1].pause, pause); return; }
    /* Sterne dürfen auch vor Satzzeichen stehen: *Bienenvolk*. */
    const sterne = s.split('*').length - 1, anf = s.startsWith('*'), end = sterne > (anf ? 1 : 0);
    s = s.split('*').join('').split('|').join('');
    if(anf) fett = true;
    out.push({ t: ohnePunkte(s), roh: s, fett: fett, pause: Math.min(pause, 2) });
    if(end) fett = false;
  });
  return out;
}
const zaehlt = w => [...w.t].some(c => istLaut(c) || (c >= '0' && c <= '9'));
const buchstaben = w => [...w.t].filter(istLaut).length;
const ABK = ['z.', 'b.', 'z.b.', 'usw.', 'ca.', 'bzw.', 'nr.', 'dr.', 'd.', 'h.', 'd.h.', 'u.', 'a.', 'u.a.', 'etc.', 'vgl.', 'evtl.', 'max.', 'min.', 'std.', 'km.', 'm.'];
function satzEnde(w){
  let t = w.t;
  const ZU = '»«")' + String.fromCharCode(39, 8220, 8221, 8216, 8217, 8249, 8250); /* auch typografische Anführungszeichen am Ende wörtlicher Rede */
  while(t && ZU.indexOf(t.slice(-1)) >= 0) t = t.slice(0, -1);
  if(!t) return false;
  const z = t.slice(-1);
  if('!?…'.indexOf(z) >= 0) return true;
  if(z !== '.') return false;
  if(ABK.indexOf(t.toLowerCase()) >= 0) return false;
  const vor = t.slice(0, -1);
  if(vor && [...vor].every(c => c >= '0' && c <= '9')) return false; /* 3. Klasse */
  return true;
}

/* ---------- Messwerte und Regelprüfung ---------- */
function messen(absaetze){
  const woerter = [], saetze = []; let satz = [];
  absaetze.forEach(a => { zerlegen(a).forEach(w => { if(!zaehlt(w)) return; woerter.push(w); satz.push(w); if(satzEnde(w)){ saetze.push(satz); satz = []; } });
    if(satz.length){ saetze.push(satz); satz = []; } });
  const n = woerter.length, ns = saetze.length || 1;
  const lang = woerter.filter(w => buchstaben(w) > 6).length;
  const laengen = saetze.map(s => s.length);
  return { woerter: n, saetze: saetze.length, schnitt: n / ns, laengster: laengen.length ? Math.max.apply(null, laengen) : 0,
    langAnteil: n ? lang / n : 0, lix: n ? n / ns + 100 * lang / n : 0, saetzeListe: saetze, absaetze: absaetze.length };
}
const MESS = {}; da.forEach(s => { MESS[s.key] = messen(C[s.key]); });
const LAENGE = { 1: [40, 70], 2: [70, 120], 3: [120, 180], 4: [150, 220], 5: [200, 300], 6: [200, 300], 7: [250, 400], 8: [250, 400], 9: [250, 400], 10: [250, 400] };
function pruefen(){
  const p = [];
  da.forEach(s => {
    const m = MESS[s.key];
    if(s.grenze){
      const zu = m.saetzeListe.filter(x => x.length > s.grenze);
      if(!zu.length) p.push({ ok: true, t: s.name + ': Alle Sätze haben höchstens etwa ' + s.grenze + ' Wörter.' });
      else p.push({ ok: false, t: s.name + ': ' + zu.length + (zu.length === 1 ? ' Satz ist' : ' Sätze sind') + ' länger als etwa ' + s.grenze + ' Wörter, z. B. „' + zu.slice(0, 2).map(x => x.slice(0, 5).map(w => w.t).join(' ') + ' …“ (' + x.length + ' Wörter)').join(', „') });
    }
  });
  const m2 = MESS[mitte.key];
  if(MESS.stufe1 && mitte.key === 'stufe2'){ const q = MESS.stufe1.woerter / m2.woerter;
    p.push({ ok: q >= .55 && q <= .8, t: 'Stufe ● ist ' + Math.round(q * 100) + ' % so lang wie Stufe ●● (Ziel: etwa 70 %).' }); }
  if(MESS.stufe3 && mitte.key === 'stufe2'){ const q = MESS.stufe3.woerter / m2.woerter;
    p.push({ ok: q >= 1.05 && q <= 1.35, t: 'Stufe ●●● ist ' + Math.round(q * 100) + ' % so lang wie Stufe ●● (Ziel: etwa 120 %).' }); }
  const abs = da.map(s => MESS[s.key].absaetze);
  if(da.length > 1) p.push({ ok: abs.every(a => a === abs[0]), t: abs.every(a => a === abs[0]) ? 'Alle Stufen haben gleich viele Absätze (' + abs[0] + '). Jeder Absatz handelt in allen Stufen vom Gleichen.' : 'Die Stufen haben verschieden viele Absätze (' + abs.join(', ') + '). Sie sollten gleich aufgebaut sein.' });
  const g = LAENGE[klasse];
  if(g) p.push({ ok: m2.woerter >= g[0] * .85 && m2.woerter <= g[1] * 1.15, t: mitte.name + ' hat ' + m2.woerter + ' Wörter. Vorschlag für Klasse ' + klasse + ': ' + g[0] + ' bis ' + g[1] + ' Wörter, damit der Text in einer Lesezeit mehrmals gelesen werden kann.' });
  return p;
}

/* ---------- Methoden und Wochenplan ---------- */
const METHODE = {
  chor: ['Chorlesen', 'Die Lehrkraft liest vor und gibt das Tempo vor. Alle lesen laut und gemeinsam mit. Beim zweiten und dritten Mal liest die Lehrkraft leiser, die Klasse trägt das Lesen. Wer noch unsicher ist, liest im Schutz der Gruppe mit.'],
  tandem: ['Lautlese-Tandem', 'Ein Kind, das sicherer liest (Trainerin oder Trainer), und ein Kind, das noch übt (Sportlerin oder Sportler), lesen denselben Text gleichzeitig halblaut. Verliest sich das übende Kind, zeigt das andere auf das Wort, und beide lesen den Satz noch einmal. Gibt das übende Kind ein Zeichen (Tippen auf den Tisch), liest es allein weiter. Der Text wird mehrmals gelesen.'],
  wuerfel: ['Würfellesen', 'Gruppen mit 3 oder 4 Kindern, jede Gruppe mit ihrer Stufe. Ein Würfel zeigt Ich, Du oder Wir. Ich: Ich lese den nächsten Absatz. Du: Ich bestimme, wer liest. Wir: Alle lesen gemeinsam. Dann würfelt das nächste Kind.'],
  theater: ['Vorlesetheater', 'Der Text ist auf Rollen verteilt. Die Gruppe übt ihre Rollen mehrmals laut, mit Betonung und passender Stimme, und trägt am Ende vor. Die Rollen sind verschieden lang: Auch wer noch langsam liest, bekommt eine Rolle, die er schaffen kann.'],
  echo: ['Echolesen', 'Die Lehrkraft liest ein kurzes Stück vor, bis zur nächsten Pause. Die Klasse oder Gruppe spricht es sofort nach, im selben Tempo und mit derselben Betonung. So geht es Satz für Satz durch den Text. Beim nächsten Durchgang werden die Stücke länger, danach folgt Chorlesen. Gut als Einstieg und für Kinder, die gerade Deutsch lernen: Sie hören jedes Wort richtig, bevor sie es selbst sprechen.' + (C.betonung ? ' Die Striche auf dem Blatt Chorlesen zeigen, wo ein Stück endet.' : '')],
  hoerbuch: ['Lesen mit Hörbuch', 'Die Kinder hören den Text und lesen still mit, das gesprochene Wort ist farbig markiert. Danach lesen sie denselben Absatz halblaut nach. Am iPad: das Blatt der eigenen Stufe öffnen, Kopfhörer aufsetzen, auf Vorlesen tippen. Das Tempo lässt sich einstellen (langsam, mittel, normal); mit langsam beginnen. Tippt man auf ein Wort, beginnt das Vorlesen bei diesem Satz. Ohne Geräte für alle geht es auch über Tafel oder Lautsprecher mit der ganzen Klasse. Die Stimme ist die Computerstimme des Geräts, kein gesprochenes Hörbuch: Aussprache und Betonung sind nicht immer perfekt. Dafür hat jede Stufe ihr eigenes Hörbuch.'],
  minute: ['Ein-Minuten-Lesen', 'Ein Kind liest eine Minute lang halblaut vor, das Partnerkind schaut auf die Uhr. An der Zahl am rechten Rand sieht man, wie viele Wörter es geschafft hat. Das Kind trägt die Zahl unten auf seinem Blatt ein: am Montag nach dem ersten Üben, am Freitag noch einmal. So sieht es selbst, wie viel flüssiger es geworden ist, und vergleicht nur mit sich selbst. Das ist kein Test und ersetzt nicht die Lesediagnose der Schule.'] };
function plan(){
  const ueben = ['tandem', 'wuerfel', 'hoerbuch', 'echo', 'chor'].filter(hat);
  if(!ueben.length) ueben.push('chor');
  const tage = [];
  const t1 = [['Aufwärmwörter im Chor lesen', 3], [hat('hoerbuch') ? 'Lesen mit Hörbuch: den Text hören und still mitlesen' : 'Die Lehrkraft liest den Text vor', 3]];
  if(hat('echo')) t1.push([hat('chor') ? 'Echolesen Satz für Satz, dann Chorlesen' : 'Echolesen Satz für Satz, zweimal', 7]);
  else if(hat('chor')) t1.push(['Chorlesen, zweimal', 7]);
  t1.push(['Schwierige Wörter und Inhalt besprechen', 4]);
  const erstes = ueben.find(v => v !== 'chor' && v !== 'echo');
  t1.push([erstes === 'hoerbuch' ? 'Lesen mit Hörbuch: Geräte und Kopfhörer verteilen, erster Durchgang' : erstes ? METHODE[erstes][0] + ': Gruppen oder Paare finden, erster Durchgang' : hat('echo') && !hat('chor') ? 'Echolesen mit längeren Stücken' : 'Chorlesen, dritter Durchgang', 4]);
  t1.push(['Ein-Minuten-Lesen: Wie viele Wörter schaffe ich am Anfang?', 4]);
  tage.push(t1);
  const mitte3 = [];
  for(let d = 0; d < 3; d++){ const v = ueben[d % ueben.length]; mitte3.push(v); }
  mitte3.forEach((v, d) => {
    const t = [['Aufwärmwörter', 2]];
    if(d === 2 && hat('theater')){ t.push([METHODE[v][0] + ', ein Durchgang', 10]); t.push(['Vorlesetheater: Rollen verteilen und üben', 13]); }
    else if(v === 'tandem') t.push([d === 2 ? 'Lautlese-Tandem: Das übende Kind liest immer öfter allein' : 'Lautlese-Tandem, drei Durchgänge', 21]);
    else if(v === 'wuerfel') t.push(['Würfellesen in Gruppen nach Stufen', 21]);
    else if(v === 'hoerbuch') t.push(['Lesen mit Hörbuch: hören, mitlesen, jeden Absatz halblaut nachlesen', 21]);
    else if(v === 'echo') t.push(['Echolesen mit längeren Stücken, dann im Chor', 21]);
    else t.push(['Chorlesen, dann Absatz für Absatz in Gruppen', 21]);
    t.push(['Kurzer Abschluss: Was ging heute schon flüssiger?', 2]);
    tage.push(t);
  });
  const t5 = [];
  if(hat('theater')) t5.push(['Vorlesetheater: noch einmal üben und vortragen', 13]);
  else t5.push(['Lieblingsabsatz vortragen (freiwillig, nach dem Üben)', 13]);
  t5.push(['Ein-Minuten-Lesen: Wie viele Wörter schaffe ich jetzt? Mit Montag vergleichen', 5]);
  t5.push([fragen.length ? 'Fragen zum Text beantworten' : 'Gespräch über den Text', 7]);
  tage.push(t5);
  /* auf die Minuten des Lesebands umrechnen */
  return tage.map(t => { const sum = t.reduce((a, x) => a + x[1], 0); let rest = minuten;
    return t.map((x, i) => { const m = i === t.length - 1 ? rest : Math.max(1, Math.round(x[1] * minuten / sum)); rest -= m; return [x[0], Math.max(1, m)]; }); });
}

/* ---------- Quellen (fest in der Engine, nicht von der KI) ---------- */
const GRUND = [
  ['Lautleseverfahren und wiederholtes Lesen', 'Rosebrock und Nix; Gailberger (Leseband); BiSS-Lesetraining Hamburg'],
  ['Zusammenhänge stehen ausdrücklich im Text (weil, deshalb, dann)', 'Kinder mit wenig Vorwissen verstehen solche Texte besser (McNamara u. a. 1996).'],
  ['Fast nur bekannte Wörter, neue Wörter vorher üben', 'Je mehr Wörter bekannt sind, desto besser das Verstehen (Laufer 1989; Hu und Nation 2000; Schmitt u. a. 2011).'],
  ['Erklären statt nur kürzen', 'Erklärende Texte helfen fast so gut wie vereinfachte und lassen mehr Sprache zum Lernen (Yano, Long und Ross 1994).'],
  ['Einfache, aber natürliche Sprache statt Leichter Sprache', 'Wer Deutsch lernt, braucht reichhaltige Sprache (Bock und Pappert 2023).'],
  ['Drei Stufen mit gleichem Inhalt', 'Die oberste Stufe führt an die Schulsprache heran (durchgängige Sprachbildung, Gogolin und Lange 2011).'] ];
const LIT = [
  'Bock, B. M. und Pappert, S. (2023): Leichte Sprache, Einfache Sprache, verständliche Sprache. Tübingen: Narr.',
  'Gailberger, S. (2011): Lesen durch Hören. Leseförderung in der Sek. I mit Hörbüchern und neuen Lesestrategien. Weinheim: Beltz.',
  'Gogolin, I. und Lange, I. (2011): Bildungssprache und Durchgängige Sprachbildung. In: Fürstenau, S. und Gomolla, M. (Hrsg.): Migration und schulischer Wandel: Mehrsprachigkeit. Wiesbaden: VS, S. 107–127.',
  'Hu, M. und Nation, P. (2000): Unknown vocabulary density and reading comprehension. Reading in a Foreign Language 13 (1), S. 403–430.',
  'Laufer, B. (1989): What percentage of text-lexis is essential for comprehension? In: Lauren, C. und Nordman, M. (Hrsg.): Special Language. Clevedon: Multilingual Matters, S. 316–323.',
  'McNamara, D. S., Kintsch, E., Songer, N. B. und Kintsch, W. (1996): Are good texts always better? Cognition and Instruction 14 (1), S. 1–43.',
  'Rosebrock, C. und Nix, D.: Grundlagen der Lesedidaktik und der systematischen schulischen Leseförderung. Baltmannsweiler: Schneider Hohengehren (mehrere Auflagen seit 2008).',
  'Schmitt, N., Jiang, X. und Grabe, W. (2011): The percentage of words known in a text and reading comprehension. The Modern Language Journal 95 (1), S. 26–43.',
  'Yano, Y., Long, M. H. und Ross, S. (1994): The effects of simplified and elaborated texts on foreign language reading comprehension. Language Learning 44 (2), S. 189–219.' ];

/* ---------- Zustand ---------- */
const ST = { blatt: 'lehrkraft', groesse: 1, silben: {}, rolle: '' };
da.forEach(s => { ST.silben[s.key] = !!C.silbenschrift; });
ST.silben.aufwaermen = true;
try{ const q = new URLSearchParams(location.search).get('blatt'); if(q) ST.blatt = q; }catch(e){}
const GRUNDPT = klasse <= 2 ? 19 : klasse <= 4 ? 16 : klasse <= 6 ? 14 : 13;
const pt = st => (GRUNDPT + (st && st.nr === 1 ? 2 : 0)) * ST.groesse;

/* ---------- Text mit Zeilennummern und Wortzahl ---------- */
function wortHtml(w, mitSilben, mitBetonung){
  let h = mitSilben ? silbenHtml(w.t) : esc(w.t);
  if(mitBetonung && w.fett) h = '<b>' + h + '</b>';
  if(mitBetonung && w.pause) h += '<span class="pause"> ' + '/'.repeat(w.pause) + '</span>';
  return h;
}
/* Zeilen werden einmal gemessen und dann fest gesetzt, damit Bildschirm und Druck gleich zählen */
function zeilenSetzen(ziel, absaetze, opt){
  ziel.innerHTML = '';
  /* Gemessen wird immer außerhalb des Blatts in fester Breite, auch wenn das Blatt gerade unsichtbar ist (Alles drucken).
     Textbreite A4 ohne Ränder = 180 mm, abzüglich Zeilennummer (9 mm), Wortzahl (12 mm) und Abstände; etwas Luft für den Druck */
  const mess = document.createElement('div');
  mess.className = 'messen';
  mess.style.fontSize = opt.pt + 'pt';
  mess.style.width = Math.floor((180 - 25) * 3.7795 * .97) + 'px';
  document.body.appendChild(mess);
  let nr = 0, summe = 0, html = '', gi = 0;
  const alle = [];
  absaetze.forEach((a, ai) => {
    const w = zerlegen(a);
    w.forEach(x => { x.gi = gi++; x.abs = ai; alle.push(x); });
    mess.innerHTML = w.map((x, i) => '<span data-i="' + i + '">' + wortHtml(x, opt.silben, opt.betonung) + '</span>').join(' ');
    const zeilen = []; let oben = null;
    [...mess.children].forEach(sp => { const t = sp.offsetTop; if(oben === null || Math.abs(t - oben) > 3){ zeilen.push([]); oben = t; } zeilen[zeilen.length-1].push(w[+sp.dataset.i]); });
    if(ai > 0) html += '<div class="z luecke"></div>';
    zeilen.forEach(z => { nr++; summe += z.filter(zaehlt).length;
      html += '<div class="z"><span class="nr">' + nr + '</span><span class="tx">' + z.map(x => '<span class="w" data-w="' + x.gi + '">' + wortHtml(x, opt.silben, opt.betonung) + '</span>').join(' ') + '</span><span class="wz">' + (opt.zahlen ? summe : '') + '</span></div>'; });
  });
  mess.remove();
  ziel._woerter = alle;
  ziel.innerHTML = '<div class="zeilen" style="font-size:' + opt.pt + 'pt">' + html + '</div>';
  return summe;
}

/* ---------- Blätter ---------- */
const titel = esc(C.titel || 'Lesetext');
const kopf = (unter, st) => '<div class="kopf"><div><div class="titel">' + titel + '</div><div class="unter">' + unter + '</div></div>' + (st ? '<div class="symbol" aria-label="' + st.name + '">' + st.zeichen + '</div>' : '') + '</div>';
const BLAETTER = [];
BLAETTER.push({ id: 'lehrkraft', knopf: 'Für die Lehrkraft' });
da.forEach(s => BLAETTER.push({ id: s.key, knopf: 'Text ' + s.zeichen, stufe: s }));
if(aufwaermen.length) BLAETTER.push({ id: 'aufwaermen', knopf: 'Aufwärmwörter' });
if(C.betonung) BLAETTER.push({ id: 'chor', knopf: 'Chorlesen' });
if(theater.length) BLAETTER.push({ id: 'theater', knopf: 'Vorlesetheater' });
if(fragen.length) BLAETTER.push({ id: 'fragen', knopf: 'Fragen' });
if(!BLAETTER.some(b => b.id === ST.blatt)) ST.blatt = 'lehrkraft';

function blattLehrkraft(){
  const tage = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
  const art = C.art === 'geschichte' ? 'Geschichte' : 'Sachtext';
  let h = kopf('Leseband · Klasse ' + klasse + ' · ' + art + ' · ' + minuten + ' Minuten am Tag' + (C.quelle ? ' · ' + esc(C.quelle) : ''));
  h += '<h2>Wochenplan</h2><table class="plan"><tbody>' + plan().map((t, i) => '<tr><th>' + tage[i] + '</th><td>' + t.map(x => '<div><span class="min">' + x[1] + ' Min.</span> ' + esc(x[0]) + '</div>').join('') + '</td></tr>').join('') + '</tbody></table>';
  h += '<p class="klein">Ein Vorschlag. Viele Schulen bleiben über Wochen beim selben Verfahren, damit es zur Routine wird. Wer welche Stufe liest: Beim Chorlesen lesen alle ' + mitte.name + '. Im Tandem lesen beide Kinder dieselbe Stufe, passend zum übenden Kind. Beim Würfellesen hat jede Gruppe ihre Stufe.</p>';
  if(aufwaermen.length) h += '<h2>Aufwärmwörter</h2><p class="aufw-liste">' + aufwaermen.map(w => esc(silbenWort(w).join(PUNKT))).join(' &nbsp; ') + '</p>';
  if(fragen.length) h += '<h2>Lösungen zu den Fragen</h2><ol>' + fragen.map(f => '<li>' + esc(f.frage) + '<br><i>' + esc(f.antwort || '') + '</i></li>').join('') + '</ol>';
  h += '<h2 class="neueseite">So geht es</h2>' + verfahren.concat(['minute']).filter((v, i, a) => METHODE[v] && a.indexOf(v) === i).map(v => '<p><b>' + METHODE[v][0] + ':</b> ' + METHODE[v][1] + '</p>').join('');
  h += '<h2 class="neueseite">Der Text in Zahlen</h2><p class="klein">Diese Werte rechnet das Blatt selbst aus dem Text aus.</p><table class="zahlen"><thead><tr><th></th>' + da.map(s => '<th>' + s.zeichen + '</th>').join('') + '</tr></thead><tbody>'
    + [['Wörter', m => m.woerter], ['Sätze', m => m.saetze], ['Wörter pro Satz (Durchschnitt)', m => m.schnitt.toFixed(1).replace('.', ',')], ['Längster Satz (Wörter)', m => m.laengster], ['Lange Wörter (mehr als 6 Buchstaben)', m => Math.round(m.langAnteil * 100) + ' %'], ['Lesbarkeitsindex LIX', m => Math.round(m.lix)]]
      .map(r => '<tr><th>' + r[0] + '</th>' + da.map(s => '<td>' + r[1](MESS[s.key]) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  h += '<p class="klein">LIX = Wörter pro Satz + Anteil langer Wörter in Prozent. Grobe Einordnung: unter 30 sehr leicht, 30 bis 40 leicht, 40 bis 50 mittel, über 50 schwer. Der LIX misst nur die Länge von Sätzen und Wörtern, nicht, ob der Inhalt verständlich ist.</p>';
  h += '<h2>Prüfung der Regeln</h2><ul class="pruef">' + pruefen().map(p => '<li class="' + (p.ok ? 'ok' : 'nein') + '">' + esc(p.t) + '</li>').join('') + '</ul>';
  h += '<div class="grundlage"><h2>So ist dieser Text entstanden</h2><p>Eine KI hat den Text nach festen Regeln geschrieben. Die Regeln stützen sich auf die Forschung zu Leseflüssigkeit und zu verständlichen Texten für Kinder, die Deutsch als Zweitsprache lernen:</p><ul>'
    + GRUND.map(g => '<li><b>' + g[0] + '.</b> ' + g[1] + '</li>').join('') + '</ul>'
    + '<p><b>Bitte beachten:</b> Die Stufen sind innerhalb Ihrer Klasse abgestuft, sie sind kein genormter Test. Die Regeln orientieren sich an der Forschung, der Text selbst wurde nicht wissenschaftlich erprobt. Bitte lesen Sie ihn vor dem Einsatz, besonders die Fakten. Eine KI kann Fehler machen.</p>'
    + '<details><summary>Literatur</summary><ul class="lit">' + LIT.map(l => '<li>' + esc(l) + '</li>').join('') + '</ul></details></div>';
  return h;
}
function blattText(st, betonung){
  let h = kopf(betonung ? 'Chorlesen · / kurze Pause · ' + '/'.repeat(2) + ' lange Pause · fett = betonen' : 'Leseband · ' + st.name, st);
  h += '<div class="textfeld" data-stufe="' + st.key + '"' + (betonung ? ' data-betonung="1"' : '') + '></div>';
  if(!betonung) h += '<div class="minute">Ein-Minuten-Lesen: So viele Wörter schaffe ich in 1 Minute: &nbsp; Montag ______ &nbsp; Freitag ______</div>';
  return h;
}
function blattAufwaermen(){
  return kopf('Aufwärmwörter: erst in Silben, dann als ganzes Wort lesen') + '<div class="aufw">' + aufwaermen.map(w => '<div class="aw">' + (ST.silben.aufwaermen ? silbenHtml(silbenWort(w).join(PUNKT)) : esc(ohnePunkte(w))) + '</div>').join('') + '</div>';
}
const FARBEN = ['#fde2a8', '#cfe6ff', '#d7f0d2', '#f7d3e3', '#e3dcff', '#ffd9c7', '#d2f1ee', '#eee7c9'];
function blattTheater(){
  const rollen = [], wz = {};
  theater.forEach(z => { const r = String(z[0]); if(rollen.indexOf(r) < 0){ rollen.push(r); wz[r] = 0; } wz[r] += zerlegen(z[1]).filter(zaehlt).length; });
  const sortiert = rollen.slice().sort((a, b) => wz[b] - wz[a]);
  const art = r => { const i = sortiert.indexOf(r), n = sortiert.length; return i < n / 3 ? 'viel Text' : i < 2 * n / 3 ? 'mittel' : 'wenig Text'; };
  const farbe = r => FARBEN[rollen.indexOf(r) % FARBEN.length];
  let h = kopf('Vorlesetheater · ' + rollen.length + ' Rollen');
  h += '<div class="rollen">' + rollen.map(r => '<button class="rolle' + (ST.rolle === r ? ' an' : '') + '" data-rolle="' + esc(r) + '" style="background:' + farbe(r) + '">' + esc(r) + '<small>' + art(r) + '</small></button>').join('') + '</div>';
  h += '<p class="klein nurschirm">Tippe auf eine Rolle: Dann ist nur ihr Text farbig.</p>';
  h += '<div class="skript" style="font-size:' + pt(mitte) + 'pt">' + theater.map(z => { const r = String(z[0]), an = !ST.rolle || ST.rolle === r;
    return '<div class="sz' + (an ? '' : ' aus') + '"><span class="wer" style="background:' + farbe(r) + '">' + esc(r) + '</span><span class="was"' + (an ? ' style="background:' + farbe(r) + '"' : '') + '>' + zerlegen(z[1]).map(w => esc(w.t)).join(' ') + '</span></div>'; }).join('') + '</div>';
  return h;
}
function blattFragen(){
  return kopf('Fragen zum Text') + '<ol class="fragen" style="font-size:' + pt(mitte) + 'pt">' + fragen.map(f => '<li>' + esc(f.frage) + '<div class="linie"></div><div class="linie"></div></li>').join('') + '</ol>';
}
function blattHtml(b){
  if(b.id === 'lehrkraft') return blattLehrkraft();
  if(b.stufe) return blattText(b.stufe, false);
  if(b.id === 'chor') return blattText(mitte, true);
  if(b.id === 'aufwaermen') return blattAufwaermen();
  if(b.id === 'theater') return blattTheater();
  if(b.id === 'fragen') return blattFragen();
  return '';
}

/* ---------- Lesen mit Hörbuch: Gerätestimme liest Satz für Satz, das Wort wird markiert ---------- */
const HOER = { geht: hat('hoerbuch') && ('speechSynthesis' in window), an: false, tempo: 0, satz: [], si: 0, uhr: 0, grenzen: false, lauf: 0 };
const TEMPI = [['langsam', .7], ['mittel', .85], ['normal', 1]];
function besteStimme(){ const SPASS = ['eddy', 'flo', 'grandma', 'grandpa', 'oma', 'opa', 'reed', 'rocko', 'sandy', 'shelley', 'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'good news', 'jester', 'organ', 'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'junior', 'ralph', 'kathy', 'fred'];
  const GUT = ['petra', 'anna', 'helena', 'marlene', 'vicki', 'markus', 'yannick', 'viktor', 'martin']; let beste = null, bp = -1;
  speechSynthesis.getVoices().forEach(v => { const l = (v.lang || '').toLowerCase().split('_').join('-'); if(l.indexOf('de') !== 0) return;
    const n = (v.name || '').toLowerCase(), u = (v.voiceURI || '').toLowerCase(); if(u.indexOf('eloquence') >= 0 || u.indexOf('novelty') >= 0 || SPASS.some(x => n.indexOf(x) === 0)) return;
    let pk = 0; if(u.indexOf('premium') >= 0 || n.indexOf('premium') >= 0) pk += 100; else if(u.indexOf('enhanced') >= 0 || n.indexOf('erweitert') >= 0 || n.indexOf('enhanced') >= 0) pk += 50;
    const g = GUT.findIndex(x => n.indexOf(x) === 0); if(g >= 0) pk += 20 - g; if(l === 'de-de') pk += 5; if(v.localService) pk += 1; if(pk > bp){ bp = pk; beste = v; } });
  return beste; }
function hoerFeld(){ return document.querySelector('#b-' + ST.blatt + ' .textfeld'); }
function hoerMarke(gi, satz){ const f = hoerFeld(); if(!f) return;
  f.querySelectorAll('.lesen-w,.lesen-s').forEach(e => e.classList.remove('lesen-w', 'lesen-s'));
  if(satz) satz.forEach(w => { const e = f.querySelector('[data-w="' + w.gi + '"]'); if(e) e.classList.add('lesen-s'); });
  if(gi !== null){ const e = f.querySelector('[data-w="' + gi + '"]'); if(e){ e.classList.add('lesen-w'); if(e.scrollIntoViewIfNeeded) e.scrollIntoViewIfNeeded(); } } }
function hoerSaetze(woerter){ const out = []; let s = [];
  woerter.forEach((w, i) => { s.push(w); const n = woerter[i + 1]; if(satzEnde(w) || !n || n.abs !== w.abs){ out.push(s); s = []; } });
  return out; }
function hoerStopp(){ HOER.an = false; HOER.lauf++; clearTimeout(HOER.uhr); if('speechSynthesis' in window) speechSynthesis.cancel(); hoerMarke(null, null); const k = document.getElementById('lb-hoer'); if(k){ k.textContent = 'Vorlesen'; k.classList.remove('an'); } }
function hoerStart(abWort){ const f = hoerFeld(); if(!f || !f._woerter) return;
  HOER.lauf++; speechSynthesis.cancel(); clearTimeout(HOER.uhr);
  HOER.satz = hoerSaetze(f._woerter); HOER.si = 0;
  if(abWort !== undefined){ const k = HOER.satz.findIndex(s => s.some(w => w.gi === abWort)); if(k >= 0) HOER.si = k; }
  HOER.an = true; const kn = $('#lb-hoer'); kn.textContent = 'Stopp'; kn.classList.add('an');
  const lauf = HOER.lauf; setTimeout(() => hoerSatz(lauf), 60); }
/* lauf: jede neue Runde (Start, Stopp, Wort antippen) bekommt eine Nummer; Meldungen alter Runden werden übergangen */
function hoerSatz(lauf){ if(!HOER.an || lauf !== HOER.lauf) return;
  const satz = HOER.satz[HOER.si]; if(!satz){ hoerStopp(); return; }
  let text = '', ab = [];
  satz.forEach(w => { ab.push(text.length); text += w.t + ' '; });
  const u = new SpeechSynthesisUtterance(text.trim()), st = besteStimme();
  if(st){ u.voice = st; u.lang = st.lang; } else u.lang = 'de-DE';
  u.rate = TEMPI[HOER.tempo][1];
  hoerMarke(satz[0].gi, satz);
  let gesehen = false, gestartet = false;
  const alt = () => lauf !== HOER.lauf;
  u.onboundary = e => { if(alt()) return; if(e.name && e.name !== 'word') return; gesehen = true; HOER.grenzen = true; clearTimeout(HOER.uhr);
    let k = 0; ab.forEach((a, i) => { if(a <= e.charIndex) k = i; }); hoerMarke(satz[k].gi, satz); };
  u.onstart = () => { if(alt()) return; gestartet = true; if(HOER.grenzen) return;
    /* ohne Wortgrenzen vom Gerät: Wörter nach geschätzter Sprechdauer weiterschalten */
    let i = 0; const schritt = () => { if(!HOER.an || alt() || gesehen || i >= satz.length) return; hoerMarke(satz[i].gi, satz);
      const ms = (satz[i].t.length * 62 + 120) / TEMPI[HOER.tempo][1]; i++; HOER.uhr = setTimeout(schritt, ms); }; schritt(); };
  u.onend = () => { if(!HOER.an || alt()) return; clearTimeout(HOER.uhr);
    /* Gerät spricht nicht (keine Stimme, Ton gesperrt): anhalten statt durch den Text zu springen */
    if(!gestartet){ hoerStopp(); $('#lb-hoer').textContent = 'Vorlesen geht hier nicht'; return; } const neu = HOER.satz[HOER.si + 1], abs = neu && neu[0].abs !== satz[0].abs;
    HOER.si++; HOER.uhr = setTimeout(() => hoerSatz(lauf), abs ? 700 : 250); };
  u.onerror = e => { if(!alt() && HOER.an && e.error !== 'interrupted' && e.error !== 'canceled') hoerStopp(); };
  speechSynthesis.speak(u); }

/* ---------- Aufbau ---------- */
document.title = C.titel ? C.titel + ' · Leseband' : 'Leseband';
const wurzel = document.createElement('div');
wurzel.id = 'leseband';
wurzel.innerHTML = '<nav class="leiste"><div class="reiter">' + BLAETTER.map(b => '<button data-blatt="' + b.id + '">' + b.knopf + '</button>').join('') + '</div>'
  + '<div class="werkzeug"><button id="lb-hoer" title="Text vorlesen">Vorlesen</button><button id="lb-tempo" title="Tempo des Vorlesens">Tempo: langsam</button><button id="lb-silben" title="Silbenschrift">Silben</button><button id="lb-klein" title="Schrift kleiner">A−</button><button id="lb-gross" title="Schrift größer">A+</button><button id="lb-druck">Drucken</button><button id="lb-alles">Alles drucken</button></div></nav>'
  + '<main class="blaetter">' + BLAETTER.map(b => '<section class="blatt" id="b-' + b.id + '"></section>').join('') + '</main>';
document.body.appendChild(wurzel);

function textfelderSetzen(blatt){
  blatt.querySelectorAll('.textfeld').forEach(f => {
    const st = STUFEN.find(s => s.key === f.dataset.stufe), bet = !!f.dataset.betonung;
    zeilenSetzen(f, C[st.key], { pt: bet ? pt(st) * 1.25 : pt(st), silben: !bet && ST.silben[st.key], betonung: bet, zahlen: !bet });
  });
}
function zeichnen(id){
  const b = BLAETTER.find(x => x.id === id), el = $('#b-' + id);
  el.innerHTML = blattHtml(b);
  textfelderSetzen(el);
  el.querySelectorAll('.rolle').forEach(k => k.onclick = () => { ST.rolle = ST.rolle === k.dataset.rolle ? '' : k.dataset.rolle; zeichnen('theater'); });
}
function zeigen(id){
  hoerStopp();
  ST.blatt = id;
  document.querySelectorAll('.blatt').forEach(e => e.classList.toggle('sichtbar', e.id === 'b-' + id));
  document.querySelectorAll('.reiter button').forEach(k => k.classList.toggle('an', k.dataset.blatt === id));
  const sk = $('#lb-silben'), b = BLAETTER.find(x => x.id === id), silbenGeht = !!(b.stufe || id === 'aufwaermen');
  sk.style.visibility = silbenGeht ? 'visible' : 'hidden';
  sk.classList.toggle('an', silbenGeht && !!ST.silben[b.stufe ? b.stufe.key : id]);
  zeichnen(id);
  const hoerGeht = HOER.geht && !!(b.stufe || id === 'chor');
  $('#lb-hoer').style.display = $('#lb-tempo').style.display = hoerGeht ? '' : 'none';
  if(hoerGeht) $('#b-' + id).querySelectorAll('.w').forEach(sp => sp.onclick = () => hoerStart(+sp.dataset.w));
  massstab();
}
function alleZeichnen(){ BLAETTER.forEach(b => zeichnen(b.id)); }
/* Das Blatt ist so breit wie A4. Auf schmalen Bildschirmen wird es verkleinert, die Zeilen bleiben gleich. */
function massstab(){
  const el = $('.blaetter'), voll = 794 + 40, w = window.innerWidth;
  el.style.zoom = w < voll ? String(Math.max(.4, w / voll)) : '1';
}
document.querySelectorAll('.reiter button').forEach(k => k.onclick = () => zeigen(k.dataset.blatt));
$('#lb-hoer').onclick = () => { if(HOER.an) hoerStopp(); else hoerStart(); };
$('#lb-tempo').onclick = () => { HOER.tempo = (HOER.tempo + 1) % TEMPI.length; $('#lb-tempo').textContent = 'Tempo: ' + TEMPI[HOER.tempo][0]; if(HOER.an){ const f = HOER.satz[HOER.si]; hoerStart(f ? f[0].gi : undefined); } };
if('speechSynthesis' in window && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => {});
$('#lb-silben').onclick = () => { const b = BLAETTER.find(x => x.id === ST.blatt), k = b.stufe ? b.stufe.key : b.id; ST.silben[k] = !ST.silben[k]; zeigen(ST.blatt); };
$('#lb-klein').onclick = () => { ST.groesse = Math.max(.7, Math.round((ST.groesse - .1) * 10) / 10); zeigen(ST.blatt); };
$('#lb-gross').onclick = () => { ST.groesse = Math.min(1.8, Math.round((ST.groesse + .1) * 10) / 10); zeigen(ST.blatt); };
$('#lb-druck').onclick = () => { hoerStopp(); document.body.classList.remove('alles'); window.print(); };
$('#lb-alles').onclick = () => { alleZeichnen(); document.body.classList.add('alles'); window.print(); setTimeout(() => document.body.classList.remove('alles'), 1000); };
window.addEventListener('resize', massstab);
window.addEventListener('afterprint', () => document.body.classList.remove('alles'));
window.addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => { d.open = true; }));

const fertig = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
fertig.then(() => { alleZeichnen(); zeigen(ST.blatt);
  try{ if(new URLSearchParams(location.search).get('druck') === 'alles') document.body.classList.add('alles'); }catch(e){} });
zeigen(ST.blatt);

/* Für Prüfungen im Browser */
window.__leseband = { messen: k => MESS[k], pruefen: pruefen, plan: plan, zerlegen: zerlegen };

/* Vorschaubild für die App HTML-Klick (Name fest mit der App abgesprochen): Deckblatt 600 x 800 */
window.htmlKlickVorschau = async function(){
  try{ await fertig; }catch(e){}
  const W = 600, H = 800, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), schrift = "'Grundschrift','Andika','Trebuchet MS',Arial,sans-serif";
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#2f6b3a'; g.fillRect(0, 0, W, 150);
  g.fillStyle = '#ffe9a8'; g.font = '700 40px ' + schrift; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Leseband', W / 2, 55);
  g.font = '400 26px ' + schrift; g.fillText('Klasse ' + klasse + ' · ' + da.map(s => s.zeichen).join('  '), W / 2, 105);
  const zeilen = (t, px, breite) => { g.font = '700 ' + px + 'px ' + schrift; const w = String(t).split(' '), z = []; let l = '';
    w.forEach(x => { const n = l ? l + ' ' + x : x; if(g.measureText(n).width > breite && l){ z.push(l); l = x; } else l = n; }); if(l) z.push(l); return z; };
  let px = 52, z = zeilen(C.titel || 'Lesetext', px, W - 80); while(z.length > 3 && px > 30){ px -= 4; z = zeilen(C.titel || 'Lesetext', px, W - 80); }
  g.fillStyle = '#2e2118'; let y = 200; z.forEach(l => { g.font = '700 ' + px + 'px ' + schrift; g.fillText(l, W / 2, y); y += px * 1.2; });
  g.textAlign = 'left'; g.font = '400 22px ' + schrift; g.fillStyle = '#5a4a3a'; y += 20;
  const probe = zeilen(zerlegen(C[mitte.key].join(' ')).map(w => w.t).join(' '), 22, W - 120);
  probe.slice(0, 12).forEach((l, i) => { g.font = '400 22px ' + schrift; g.fillStyle = '#9a8f80'; g.fillText(String(i + 1), 28, y); g.fillStyle = '#5a4a3a'; g.fillText(l, 64, y); y += 36; });
  return { bild: c.toDataURL('image/jpeg', .86), titel: String(C.titel || ''), art: 'leseband', kategorie: 'buch' };
};
})();
