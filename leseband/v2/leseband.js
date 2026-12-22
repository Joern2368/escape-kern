/* Leseband-Textwerkstatt: Engine. Liest CONFIG (vom Assistenten geschrieben) und baut daraus
   die Blätter für eine Leseband-Woche: Lehrkraft, Texte je Stufe, Chorlesen, Aufwärmwörter,
   Vorlesetheater, Fragen. Zahlen (Wörter, Satzlängen, LIX) und Regelprüfung rechnet die Engine
   selbst aus dem Text aus, nicht die KI. Kein Backslash, keine Zeilenkommentare. */
(function(){
'use strict';
/* Die Datei, wie sie geöffnet wurde: Grundlage für „Mit Stimme speichern“ */
const QUELLE = '<!doctype html>' + String.fromCharCode(10) + document.documentElement.outerHTML;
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
const aufwaermen = Array.isArray(C.aufwaermen) ? C.aufwaermen.map(String).filter(Boolean).map(ieHeilen) : [];
/* Häufiger Trennfehler der KI: ge·fri·ert statt ge·friert, fri·e·ren statt frie·ren (Fe·ri·en, Spa·ni·er bleiben) */
function ieHeilen(w){ return w.split('i·ert').join('iert').split('i·er·t').join('ier·t').split('i·e·ren').join('ie·ren'); }

/* ---------- Silben (wie in der Escape-Engine) ---------- */
const PUNKT = '·';
const VOK = 'aeiouäöüy', DIPH = ['ei','ai','au','eu','äu','ie','ey','ay'];
const ONSET = ['schl','schr','schw','str','spr','spl','sch','ch','ck','ph','qu','bl','br','dr','fl','fr','gl','gr','kl','kr','pl','pr','tr','zw','th'];
const istLaut = c => !!c && (c === 'ß' || c.toLowerCase() !== c.toUpperCase());
/* Von Hand getrennte Aufwärmwörter gelten auch in allen Texten (Bie·nen·stock statt Bie·nens·tock) */
const GELERNT = {};
aufwaermen.forEach(e => e.split(' ').forEach(x => { const t = [...x].filter(c => c === PUNKT || istLaut(c)).join('').split(PUNKT).filter(Boolean);
  if(t.length > 1) GELERNT[t.join('').toLowerCase()] = t.map(s => s.length); }));
function gelernt(w){ const l = w.toLowerCase(); let n = GELERNT[l];
  /* Endung nur aus Mitlauten (Bienenstocks): gehört zur letzten Silbe */
  for(let k = 1; !n && k <= 2 && l.length - k > 3; k++) if([...l.slice(-k)].every(c => VOK.indexOf(c) < 0)) n = GELERNT[l.slice(0, -k)];
  if(!n) return null;
  let a = 0; return n.map((len, i) => { const s = i === n.length - 1 ? w.slice(a) : w.slice(a, a + len); a += len; return s; }); }
/* Vorsilbe vor st und sp abtrennen: ent·ste·hen, Zu·stand, Bei·spiel (nicht ents·te·hen). Bei be, ge und er nur sichere Wortanfänge (bes·te, ges·tern, ers·te bleiben) */
const VORSILBEN = ['zurück', 'unter', 'über', 'nach', 'ent', 'ver', 'zer', 'auf', 'aus', 'ein', 'vor', 'bei', 'hin', 'mit', 'ab', 'an', 'um', 'zu'];
const KURZVOR = ['besteh', 'bestand', 'bestimm', 'bestell', 'bestätig', 'bestraf', 'bestreu', 'bestaun', 'besprech', 'besproch', 'bespiel', 'gestell', 'gestalt', 'gestand', 'gestieg', 'gestoh', 'gestorb', 'gestreu', 'gestrich', 'gestreich', 'gestreif', 'gespiel', 'gespann', 'gespräch', 'gesproch', 'gesprung', 'gespens', 'gespei', 'gespür', 'erstaun', 'erstell', 'erspar'];
function vorsilbe(w){ const l = w.toLowerCase();
  if(KURZVOR.some(x => l.indexOf(x) === 0)) return 2;
  const v = VORSILBEN.find(x => l.indexOf(x + 'st') === 0 || l.indexOf(x + 'sp') === 0);
  return v && [...l.slice(v.length)].some(c => VOK.indexOf(c) >= 0) ? v.length : 0; }
function silbenWort(w){
  if(w.indexOf(PUNKT) >= 0) return w.split(PUNKT).filter(Boolean);
  const g = gelernt(w); if(g) return g;
  const v = vorsilbe(w); if(v) return silbenWort(w.slice(0, v)).concat(silbenWort(w.slice(v)));
  return silbenAuto(w); }
function silbenAuto(w){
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
  if(bilder.length && !da.every(s => C[s.key].length === bilder.length)) p.push({ ok: false, t: 'Klappbuch und Bilderbuchkino: Es gibt ' + bilder.length + ' Bilder. Die Knöpfe erscheinen nur bei Stufen mit genauso vielen Absätzen.' });
  const g = LAENGE[klasse];
  if(g) p.push({ ok: m2.woerter >= g[0] * .85 && m2.woerter <= g[1] * 1.15, t: mitte.name + ' hat ' + m2.woerter + ' Wörter. Vorschlag für Klasse ' + klasse + ': ' + g[0] + ' bis ' + g[1] + ' Wörter, damit der Text in einer Lesezeit mehrmals gelesen werden kann.' });
  return p;
}

/* ---------- Methoden und Wochenplan ---------- */
const METHODE = {
  chor: ['Chorlesen', 'Die Lehrkraft liest vor und gibt das Tempo vor. Alle lesen laut und gemeinsam mit. Beim zweiten und dritten Mal liest die Lehrkraft leiser, die Klasse trägt das Lesen. Wer noch unsicher ist, liest im Schutz der Gruppe mit.'],
  tandem: ['Lautlese-Tandem', 'Ein Kind, das sicherer liest (Trainerin oder Trainer), und ein Kind, das noch übt (Sportlerin oder Sportler), lesen denselben Text gleichzeitig halblaut. Verliest sich das übende Kind, zeigt das andere auf das Wort, und beide lesen den Satz noch einmal. Gibt das übende Kind ein Zeichen (Tippen auf den Tisch), liest es allein weiter. Der Text wird 3 bis 4 Mal gelesen, jedes Mal mit einem eigenen Ziel: zuerst den Text kennenlernen, dann genau, dann flüssig, dann betont lesen. Die Ziele stehen auch auf den Karten für Kinder.'],
  wuerfel: ['Würfellesen', 'Gruppen mit 3 oder 4 Kindern, jede Gruppe mit ihrer Stufe. Ein Würfel zeigt Ich, Du oder Wir. Ich: Ich lese vor. Du: Ich bestimme, wer vorliest. Wir: Alle lesen gemeinsam halblaut. Die anderen lesen mit dem Finger mit. Wichtig ist die Wiederholung: Gelesen wird jedes Mal vom Anfang bis zum Ende des neuen Absatzes. In Runde 1 ist das Absatz 1, in Runde 2 sind es Absatz 1 und 2 und so weiter. Zum Schluss lesen alle gemeinsam den ganzen Text. Den Würfel gibt es im Menü Lesezeit und zum Ausschneiden auf dem Blatt Karten für Kinder.'],
  theater: ['Vorlesetheater', 'Der Text ist auf Rollen verteilt. Zuerst liest jedes Kind das ganze Stück einmal leise, schwierige Wörter werden geklärt. Dann überlegt die Gruppe selbst, welche Stellen sie mit Stimme, Tempo, Lautstärke und Pausen gestalten will und warum. Sie liest das Stück laut, sagt sich, was gut klang, tauscht die Rollen und liest noch einmal. Am Ende trägt sie vor. Auswendig lernen und Kostüme sind nicht nötig. Die Rollen sind verschieden lang: Auch wer noch langsam liest, bekommt eine Rolle, die er schaffen kann.'],
  echo: ['Echolesen', 'Die Lehrkraft liest ein kurzes Stück vor, bis zur nächsten Pause. Die Klasse oder Gruppe spricht es sofort nach, im selben Tempo und mit derselben Betonung. So geht es Satz für Satz durch den Text. Beim nächsten Durchgang werden die Stücke länger, danach folgt Chorlesen. Gut als Einstieg und für Kinder, die gerade Deutsch lernen: Sie hören jedes Wort richtig, bevor sie es selbst sprechen.' + (C.betonung ? ' Die Striche auf dem Blatt Chorlesen zeigen, wo ein Stück endet.' : '')],
  hoerbuch: ['Lesen mit Hörbuch', 'Die Kinder hören den Text und lesen still mit, das gesprochene Wort ist farbig markiert. Danach lesen sie denselben Absatz halblaut nach. Am iPad: das Blatt der eigenen Stufe öffnen, Kopfhörer aufsetzen, auf Vorlesen tippen. Das Tempo lässt sich einstellen (langsam, mittel, normal); mit langsam beginnen. Tippt man auf ein Wort, beginnt das Vorlesen bei diesem Satz. Ohne Geräte für alle geht es auch über Tafel oder Lautsprecher mit der ganzen Klasse. Die Stimme ist die Computerstimme des Geräts, kein gesprochenes Hörbuch: Aussprache und Betonung sind nicht immer perfekt. Dafür hat jede Stufe ihr eigenes Hörbuch. Natürlicher klingt die eigene Stimme: Auf einem Textblatt den Pfeil neben Vorlesen antippen, dann Einsprechen, den markierten Satz vorlesen und auf Weiter tippen (am Mac auch mit der Leertaste), bis der Text fertig ist. Danach auf Mit Stimme speichern tippen, damit Ihre Aufnahme erhalten bleibt. Mit Lehrkraft, Datei für Kinder entsteht die Datei für die Kinder-iPads, Ihre Stimme ist mit drin (zum Beispiel per AirDrop). Jede Stufe wird für sich eingesprochen; Chorlesen nutzt die Aufnahme von ●●.'],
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
    const t = [pAufwaermen(d)];
    if(d === 2 && hat('theater')){ t.push([METHODE[v][0] + ', ein Durchgang', 10]); t.push(['Vorlesetheater: Stimme und Pausen planen, üben, Rollen tauschen', 13]); }
    else if(v === 'tandem') t.push([d === 2 ? 'Lautlese-Tandem: Das übende Kind liest immer öfter allein' : 'Lautlese-Tandem: erst genau, dann flüssig, dann betont lesen', 21]);
    else if(v === 'wuerfel') t.push(['Würfellesen: gemischte Gruppen, alle mit demselben Text', 21]);
    else if(v === 'hoerbuch') t.push(['Lesen mit Hörbuch: still, dann halblaut, dann betont mitlesen', 21]);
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
/* Silbenschrift ist auf allen Kinderblättern an, außer der Code sagt ausdrücklich false (ältere Dateien) */
const ST = { blatt: 'lehrkraft', groesse: 1, silben: {}, betonung: true, rolle: '' };
da.map(s => s.key).concat(['chor', 'theater', 'fragen']).forEach(k => { ST.silben[k] = C.silbenschrift !== false; });
ST.silben.aufwaermen = true;
try{ const q = new URLSearchParams(location.search).get('blatt'); if(q) ST.blatt = q; }catch(e){}
const GRUNDPT = klasse <= 2 ? 19 : klasse <= 4 ? 16 : klasse <= 6 ? 14 : 13;
const pt = st => (GRUNDPT + (st && st.nr === 1 ? 2 : 0)) * ST.groesse;

/* ---------- Text mit Zeilennummern und Wortzahl ---------- */
function wortHtml(w, mitSilben, mitBetonung){
  let h = mitSilben ? silbenHtml(w.t) : esc(w.t);
  if(mitBetonung && w.fett) h = '<b>' + h + '</b>';
  if(mitBetonung && w.pause) h += '<span class="pause' + (mitSilben ? ' ps' : '') + '"> ' + '|'.repeat(w.pause) + '</span>';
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
  h += '<p class="klein">Ein Vorschlag. Viele Schulen bleiben über Wochen beim selben Verfahren, damit es zur Routine wird. Wer welche Stufe liest: Beim Chorlesen lesen alle ' + mitte.name + '. Im Tandem lesen beide Kinder dieselbe Stufe, passend zum übenden Kind. Beim Würfellesen hat jede Gruppe eine gemeinsame Stufe.</p>';
  if(aufwaermen.length) h += '<h2>Aufwärmwörter</h2><p class="aufw-liste">' + aufwaermen.map(w => esc(silbenWort(w).join(PUNKT))).join(' &nbsp; ') + '</p>';
  if(fragen.length) h += '<h2>Lösungen zu den Fragen</h2><ol class="loesung">' + fragen.map(f => '<li>' + esc(f.frage) + ' <i>' + esc(f.antwort || '') + '</i></li>').join('') + '</ol>';
  h += '<h2 class="neueseite">So geht es</h2>' + verfahren.concat(['minute']).filter((v, i, a) => METHODE[v] && a.indexOf(v) === i).map(v => '<p><b>' + METHODE[v][0] + ':</b> ' + METHODE[v][1] + '</p>').join('');
  h += lzLehrkraft();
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
  const strich = n => '<b class="pause' + (ST.silben.chor ? ' ps' : '') + '">' + '|'.repeat(n) + '</b>';
  let h = kopf(betonung ? 'Chorlesen' + (!ST.betonung ? '' : ' · ' + strich(1) + ' kurze Pause · ' + strich(2) + ' lange Pause · fett = betonen') : 'Leseband · ' + st.name, st);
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
    return '<div class="sz' + (an ? '' : ' aus') + '"><span class="wer" style="background:' + farbe(r) + '">' + esc(r) + '</span><span class="was"' + (an ? ' style="background:' + farbe(r) + '"' : '') + '>' + zerlegen(z[1]).map(w => wortHtml(w, an && ST.silben.theater, false)).join(' ') + '</span></div>'; }).join('') + '</div>';
  return h;
}
function blattFragen(){
  return kopf('Fragen zum Text') + '<ol class="fragen" style="font-size:' + pt(mitte) + 'pt">' + fragen.map(f => '<li>' + (ST.silben.fragen ? silbenHtml(String(f.frage)) : esc(f.frage)) + '<div class="linie"></div><div class="linie"></div></li>').join('') + '</ol>';
}
function blattHtml(b){ if(PB[b.id]) return PB[b.id]();
  if(b.id === 'lehrkraft') return blattLehrkraft();
  if(b.stufe) return blattText(b.stufe, false);
  if(b.id === 'chor') return blattText(mitte, true);
  if(b.id === 'aufwaermen') return blattAufwaermen();
  if(b.id === 'theater') return blattTheater();
  if(b.id === 'fragen') return blattFragen();
  if(b.id === 'karten') return blattKarten();
  if(b.id === 'lesepass') return blattLesepass();
  return '';
}

/* ---------- Lesen mit Hörbuch: Gerätestimme liest Satz für Satz, das Wort wird markiert ---------- */
const HOER = { geht: false, audio: null, an: false, tempo: 0, satz: [], si: 0, uhr: 0, grenzen: false, lauf: 0 };
const TEMPI = [['langsam', .7], ['mittel', .85], ['normal', 1]];
/* eigene Aufnahmen nur leicht verlangsamen, sonst klingt die Stimme gezogen */
const TON_TEMPO = [.8, .9, 1];
/* In der App html-klick liest die App selbst vor; nur so gibt es dort Premium-Stimmen wie Petra */
function bruecke(){ const b = window.htmlKlickSprache; return (b && b.version >= 1 && typeof b.sprechen === 'function') ? b : null; }
function besteStimme(){ const SPASS = ['eddy', 'flo', 'grandma', 'grandpa', 'oma', 'opa', 'reed', 'rocko', 'sandy', 'shelley', 'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'good news', 'jester', 'organ', 'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'junior', 'ralph', 'kathy', 'fred'];
  const GUT = ['petra', 'anna', 'helena', 'marlene', 'vicki', 'markus', 'yannick', 'viktor', 'martin']; let beste = null, bp = -1;
  speechSynthesis.getVoices().forEach(v => { const l = (v.lang || '').toLowerCase().split('_').join('-'); if(l.indexOf('de') !== 0) return;
    const n = (v.name || '').toLowerCase(), u = (v.voiceURI || '').toLowerCase(); if(u.indexOf('eloquence') >= 0 || u.indexOf('novelty') >= 0 || SPASS.some(x => n.indexOf(x) === 0)) return;
    let pk = 0; if(u.indexOf('premium') >= 0 || n.indexOf('premium') >= 0) pk += 100; else if(u.indexOf('enhanced') >= 0 || n.indexOf('erweitert') >= 0 || n.indexOf('enhanced') >= 0) pk += 50;
    const g = GUT.findIndex(x => n.indexOf(x) === 0); if(g >= 0) pk += 20 - g; if(l === 'de-de') pk += 5; if(v.localService) pk += 1; if(pk > bp){ bp = pk; beste = v; } });
  /* Safari zeigt Webseiten nur die einfachen Stimmen (Anna). Ohne genannte Stimme nimmt das Gerät die in den Einstellungen gewählte, z. B. Petra Premium */
  return bp < 50 && (navigator.vendor || '').indexOf('Apple') === 0 ? null : beste; }
function hoerFeld(){ return FK.an ? FK.feld : document.querySelector('#b-' + ST.blatt + ' .textfeld'); }
function hoerMarke(gi, satz){ const f = hoerFeld(); if(!f) return;
  f.querySelectorAll('.lesen-w,.lesen-s').forEach(e => e.classList.remove('lesen-w', 'lesen-s'));
  if(satz) satz.forEach(w => { const e = f.querySelector('[data-w="' + w.gi + '"]'); if(e) e.classList.add('lesen-s'); });
  if(gi !== null){ const e = f.querySelector('[data-w="' + gi + '"]'); if(e){ e.classList.add('lesen-w'); if(FK.an) fokusZuWort(gi); else if(e.scrollIntoViewIfNeeded) e.scrollIntoViewIfNeeded(); } } }
function hoerSaetze(woerter){ const out = []; let s = [];
  woerter.forEach((w, i) => { s.push(w); const n = woerter[i + 1]; if(satzEnde(w) || !n || n.abs !== w.abs){ out.push(s); s = []; } });
  return out; }
function hoerStopp(){ setTimeout(pHoerStand, 0); HOER.an = false; HOER.lauf++; clearTimeout(HOER.uhr); if('speechSynthesis' in window) speechSynthesis.cancel();
  if(HOER.audio){ try{ HOER.audio.pause(); }catch(e){} HOER.audio = null; } const b = bruecke(); if(b){ try{ b.stopp(); }catch(e){} } hoerMarke(null, null); const k = document.getElementById('lb-hoer'); if(k){ k.textContent = 'Vorlesen'; k.classList.remove('an'); } fokusKnopf(); }
function hoerStart(abWort){ const f = hoerFeld(); if(!f || !f._woerter) return;
  hoerStopp();
  HOER.satz = hoerSaetze(f._woerter); HOER.si = 0;
  if(abWort !== undefined){ const k = HOER.satz.findIndex(s => s.some(w => w.gi === abWort)); if(k >= 0) HOER.si = k; }
  HOER.an = true; const kn = $('#lb-hoer'); kn.textContent = 'Stopp'; kn.classList.add('an'); fokusKnopf();
  const lauf = HOER.lauf; setTimeout(() => hoerSatz(lauf), 60); }
/* lauf: jede neue Runde (Start, Stopp, Wort antippen) bekommt eine Nummer; Meldungen alter Runden werden übergangen */
function hoerSatz(lauf){ if(!HOER.an || lauf !== HOER.lauf) return;
  const satz = HOER.satz[HOER.si]; if(!satz){ PH.ende = true; hoerStopp(); return; }
  let text = '', ab = [];
  satz.forEach(w => { ab.push(text.length); text += w.t + ' '; });
  const alt = () => lauf !== HOER.lauf;
  /* 1. eigene Aufnahme, 2. Vorlesen der App html-klick, 3. Stimme des Browsers */
  const tk = tonKey(ST.blatt), ton = tk && TON[tk] && TON[tk].length === HOER.satz.length ? TON[tk][HOER.si] : null;
  if(ton){ hoerTon(ton, satz, lauf); return; }
  const br = bruecke();
  if(br){ hoerMarke(satz[0].gi, satz);
    try{ br.sprechen(text.trim(), { sprache: 'de-DE', tempo: TEMPI[HOER.tempo][1],
      beiWort: start => { if(alt() || !HOER.an) return; let k = 0; ab.forEach((a, i) => { if(a <= start) k = i; }); hoerMarke(satz[k].gi, satz); },
      ende: grund => { if(alt() || !HOER.an) return; if(grund === 'fertig') hoerWeiter(lauf, satz, false); else if(grund === 'fehler') hoerStopp(); } }); return; }catch(e){} }
  if(!('speechSynthesis' in window)){ hoerStopp(); return; }
  const u = new SpeechSynthesisUtterance(text.trim()), st = besteStimme();
  if(st){ u.voice = st; u.lang = st.lang; } else u.lang = 'de-DE';
  u.rate = TEMPI[HOER.tempo][1];
  hoerMarke(satz[0].gi, satz);
  let gesehen = false, gestartet = false;
  u.onboundary = e => { if(alt()) return; if(e.name && e.name !== 'word') return; gesehen = true; HOER.grenzen = true; clearTimeout(HOER.uhr);
    let k = 0; ab.forEach((a, i) => { if(a <= e.charIndex) k = i; }); hoerMarke(satz[k].gi, satz); };
  u.onstart = () => { if(alt()) return; gestartet = true; if(HOER.grenzen) return;
    /* ohne Wortgrenzen vom Gerät: Wörter nach geschätzter Sprechdauer weiterschalten */
    let i = 0; const schritt = () => { if(!HOER.an || alt() || gesehen || i >= satz.length) return; hoerMarke(satz[i].gi, satz);
      const ms = (satz[i].t.length * 62 + 120) / TEMPI[HOER.tempo][1]; i++; HOER.uhr = setTimeout(schritt, ms); }; schritt(); };
  u.onend = () => { if(!HOER.an || alt()) return; clearTimeout(HOER.uhr);
    /* Gerät spricht nicht (keine Stimme, Ton gesperrt): anhalten statt durch den Text zu springen */
    if(!gestartet){ hoerStopp(); $('#lb-hoer').textContent = 'Vorlesen geht hier nicht'; fokusKnopf(); return; } hoerWeiter(lauf, satz, false); };
  u.onerror = e => { if(!alt() && HOER.an && e.error !== 'interrupted' && e.error !== 'canceled') hoerStopp(); };
  speechSynthesis.speak(u); }
function hoerWeiter(lauf, satz, eigen){ const neu = HOER.satz[HOER.si + 1], abs = neu && neu[0].abs !== satz[0].abs;
  HOER.si++; HOER.uhr = setTimeout(() => hoerSatz(lauf), eigen ? (abs ? 450 : 120) : (abs ? 700 : 250)); }
/* Aufnahme abspielen; das Wort wird nach Anteil der Buchstaben an der Sprechdauer weitergeschaltet */
function hoerTon(url, satz, lauf){
  const a = HOER.audio = new Audio(url); a.playbackRate = TON_TEMPO[HOER.tempo];
  try{ a.preservesPitch = true; a.webkitPreservesPitch = true; }catch(e){}
  hoerMarke(satz[0].gi, satz);
  const anteil = []; let summe = 0; satz.forEach(w => { anteil.push(summe); summe += w.t.length + 2; });
  const takt = setInterval(() => { if(lauf !== HOER.lauf){ clearInterval(takt); return; }
    const d = isFinite(a.duration) && a.duration > 0 ? a.duration : summe * .065;
    const p = Math.max(0, (a.currentTime - .2) / Math.max(.3, d - .5)) * summe; let k = 0; anteil.forEach((x, i) => { if(x <= p) k = i; }); hoerMarke(satz[k].gi, satz); }, 90);
  a.onended = () => { clearInterval(takt); if(!HOER.an || lauf !== HOER.lauf) return; hoerWeiter(lauf, satz, true); };
  a.onerror = () => { clearInterval(takt); if(lauf === HOER.lauf) hoerStopp(); };
  const z = a.play(); if(z && z.catch) z.catch(() => { clearInterval(takt); if(lauf === HOER.lauf) hoerStopp(); }); }

/* ---------- Selbst einsprechen: eigene Stimme Satz für Satz, wird in einer neuen Datei mitgespeichert ---------- */
const TON = {};
try{ const t = window.LB_TON; if(t && typeof t === 'object') Object.keys(t).forEach(k => { if(t[k] && Array.isArray(t[k].s)) TON[k] = t[k].s.slice(); }); }catch(e){}
const AUF = { an: false, laeuft: false, key: '', satz: [], si: 0, strom: null, rec: null, neu: false, text: '' };
const kannAufnehmen = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function tonKey(id){ const b = BLAETTER.find(x => x.id === id); return !b ? '' : b.stufe ? b.stufe.key : id === 'chor' ? mitte.key : ''; }
const tonDa = () => Object.keys(TON).some(k => TON[k] && TON[k].some(Boolean));
/* Zwischenspeicher im Gerät, damit Aufnahmen bis zum Speichern nicht verloren gehen */
function satzZahl(key){ const alle = []; (C[key] || []).forEach((a, ai) => zerlegen(a).forEach(x => { x.abs = ai; alle.push(x); })); return hoerSaetze(alle).length; }
const idbName = key => (C.titel || 'Lesetext') + '|' + key + '|' + satzZahl(key) + '|' + String((C[key] || [''])[0]).slice(0, 60);
function idb(){ return new Promise((ok, nein) => { try{ const q = indexedDB.open('leseband-ton', 1); q.onupgradeneeded = () => q.result.createObjectStore('ton'); q.onsuccess = () => ok(q.result); q.onerror = () => nein(q.error); }catch(e){ nein(e); } }); }
function idbSchreiben(key){ idb().then(db => { const tx = db.transaction('ton', 'readwrite'); tx.objectStore('ton').put({ s: TON[key], neu: true }, idbName(key)); }).catch(() => {}); }
function idbLesen(){ return idb().then(db => Promise.all(da.map(st => new Promise(ok => { const q = db.transaction('ton').objectStore('ton').get(idbName(st.key));
  q.onsuccess = () => { const v = q.result; if(v && Array.isArray(v.s) && v.s.length === satzZahl(st.key) && JSON.stringify(v.s) !== JSON.stringify(TON[st.key] || null)){ TON[st.key] = v.s; AUF.neu = true; } ok(); }; q.onerror = () => ok(); })))).catch(() => {}); }
function aufLeiste(){ let el = $('#lb-auf'); document.body.classList.toggle('aufnahme', AUF.an); if(!AUF.an){ if(el) el.remove(); return; }
  if(!el){ el = document.createElement('div'); el.id = 'lb-auf'; el.className = 'aufleiste'; document.body.appendChild(el); }
  const n = AUF.satz.length, fertig = (TON[AUF.key] || []).filter(Boolean).length, ende = AUF.si >= n;
  el.innerHTML = '<span class="stand">' + (AUF.laeuft ? '<span class="rot"></span>' : '') + (ende ? 'Alle Sätze sind dran gewesen' : 'Satz ' + (AUF.si + 1) + ' von ' + n) + ' · ' + fertig + ' aufgenommen</span>'
    + (ende ? '' : AUF.laeuft ? '<button data-a="weiter" class="gross">Weiter</button><button data-a="neu">Satz neu</button><button data-a="pause">Pause</button>' : '<button data-a="start" class="gross">Aufnehmen</button>')
    + (!AUF.laeuft && !ende && TON[AUF.key] && TON[AUF.key][AUF.si] ? '<button data-a="hoeren">Anhören</button>' : '')
    + (tonDa() && !AUF.laeuft ? '<button data-a="sichern">Mit Stimme speichern</button>' : '') + '<button data-a="fertig">Fertig</button>'
    + '<div class="info">' + esc(AUF.text || (AUF.laeuft ? 'Lies den gelben Satz vor, dann tippe auf Weiter (am Mac auch Leertaste). Verlesen? Satz neu.' : 'Tippe auf ein Wort, um einen Satz neu aufzunehmen.')) + '</div>';
  el.querySelectorAll('button').forEach(k => k.onclick = () => ({ start: aufSatzStart, weiter: aufWeiter, neu: aufSatzNeu, pause: aufPause, hoeren: aufHoeren, sichern: tonSichern, fertig: () => { aufAus(); zeigen(ST.blatt); } })[k.dataset.a]()); }
function aufMarke(){ const s = AUF.satz[AUF.si]; hoerMarke(null, s || null); if(s){ const e = document.querySelector('#b-' + ST.blatt + ' [data-w="' + s[0].gi + '"]'); if(e && e.scrollIntoViewIfNeeded) e.scrollIntoViewIfNeeded(); } }
function recNeu(){ const typ = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
  const r = new MediaRecorder(AUF.strom, typ ? { mimeType: typ, audioBitsPerSecond: 48000 } : undefined); r._teile = [];
  r.ondataavailable = e => { if(e.data && e.data.size) r._teile.push(e.data); }; r.start(); return r; }
function recWeg(r){ if(!r) return; r.onstop = null; try{ r.stop(); }catch(e){} }
function recFertig(r, si, key){ r.onstop = () => { if(!r._teile.some(b => b.size > 200)){ AUF.text = 'Die Aufnahme von Satz ' + (si + 1) + ' ist leer. Bitte das Mikrofon prüfen und den Satz neu aufnehmen.'; if(AUF.an) aufLeiste(); return; } const fr = new FileReader();
    fr.onload = () => { if(!TON[key]) return; TON[key][si] = fr.result; AUF.neu = true; idbSchreiben(key); if(AUF.an) aufLeiste(); knoepfe(); }; fr.readAsDataURL(new Blob(r._teile, { type: r.mimeType || 'audio/mp4' })); };
  try{ r.stop(); }catch(e){} }
async function aufAn(){ hoerStopp(); const key = tonKey(ST.blatt), f = hoerFeld(); if(!key || !f || !f._woerter) return;
  try{ if(!AUF.strom || !AUF.strom.active) AUF.strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch(e){ alert('Das Mikrofon ist nicht freigegeben. Bitte in den Einstellungen des Geräts erlauben, dass diese App oder dieser Browser das Mikrofon benutzt.'); return; }
  AUF.an = true; AUF.laeuft = false; AUF.key = key; AUF.text = ''; AUF.satz = hoerSaetze(f._woerter);
  if(!TON[key] || TON[key].length !== AUF.satz.length) TON[key] = AUF.satz.map(() => null);
  AUF.si = Math.max(0, TON[key].findIndex(x => !x)); if(TON[key].every(Boolean)) AUF.si = 0;
  $('#lb-einspr').classList.add('an'); aufMarke(); aufLeiste(); }
function aufAus(){ recWeg(AUF.laeuft ? AUF.rec : null); AUF.rec = null; AUF.laeuft = false; AUF.an = false;
  if(AUF.strom){ AUF.strom.getTracks().forEach(t => t.stop()); AUF.strom = null; } hoerMarke(null, null); aufLeiste(); }
function aufSatzStart(){ if(AUF.si >= AUF.satz.length) AUF.si = 0; AUF.rec = recNeu(); AUF.laeuft = true; AUF.text = ''; aufMarke(); aufLeiste(); }
/* Weiter: der nächste Satz wird sofort aufgenommen, der alte erst nach einem kurzen Nachlauf beendet, damit das letzte Wort nicht abgeschnitten wird */
function aufWeiter(){ if(!AUF.laeuft){ aufSatzStart(); return; } const r = AUF.rec, si = AUF.si, key = AUF.key;
  AUF.si++; if(AUF.si < AUF.satz.length){ AUF.rec = recNeu(); aufMarke(); } else { AUF.rec = null; AUF.laeuft = false; hoerMarke(null, null); AUF.text = 'Fertig! Hör dir den Text mit Vorlesen an und speichere ihn dann mit Mit Stimme speichern.'; }
  setTimeout(() => recFertig(r, si, key), 300); aufLeiste(); }
function aufSatzNeu(){ recWeg(AUF.rec); AUF.rec = recNeu(); AUF.laeuft = true; aufLeiste(); }
function aufPause(){ recWeg(AUF.rec); AUF.rec = null; AUF.laeuft = false; aufLeiste(); }
function aufWaehle(gi){ const k = AUF.satz.findIndex(s => s.some(w => w.gi === gi)); if(k < 0) return; if(AUF.laeuft){ recWeg(AUF.rec); AUF.rec = null; AUF.laeuft = false; } AUF.si = k; AUF.text = ''; aufMarke(); aufLeiste(); }
function aufHoeren(){ const t = TON[AUF.key] && TON[AUF.key][AUF.si]; if(!t) return; const a = new Audio(t); a.play().catch(() => {}); }
function tonSichern(){ if(AUF.laeuft) aufPause();
  const daten = {}; Object.keys(TON).forEach(k => { if(TON[k] && TON[k].some(Boolean)) daten[k] = { s: TON[k] }; });
  let q = QUELLE; const A = '<!--LB-TON-->', E = '<!--/LB-TON-->', a = q.indexOf(A), e = q.indexOf(E);
  if(a >= 0 && e > a) q = q.slice(0, a) + q.slice(e + E.length);
  const block = A + '<script>window.LB_TON=' + JSON.stringify(daten) + ';</' + 'script>' + E, i = q.indexOf('<body>');
  q = i >= 0 ? q.slice(0, i + 6) + block + q.slice(i + 6) : q.split('</head>').join(block + '</head>');
  const name = dateiName() + ' mit Stimme.html'; dateiSichern(q, name);
  AUF.neu = false; AUF.text = 'Gespeichert als „' + name + '“. Für die Kinder: Lehrkraft, dann Datei für Kinder.'; if(AUF.an) aufLeiste(); knoepfe(); }

/* ---------- Zeilenfokus: Vollbild, nur eine Zeile (oder ein Wort) ist hell, der Rest liegt im Dunkeln ---------- */
const FK = { an: false, art: 'zeile', feld: null, woerter: [], reihen: [], i: 0 };
const fokusGeht = id => { const b = BLAETTER.find(x => x.id === id); return !!(b && !b.extra && (b.stufe || id === 'chor' || id === 'aufwaermen')); };
const fokusKey = () => tonKey(ST.blatt) && ST.blatt !== 'chor' ? tonKey(ST.blatt) : ST.blatt;
function fokusWort(w){ const an = ST.silben[fokusKey()];
  return '<span class="w" data-w="' + w.gi + '">' + (w.silben ? (an ? silbenHtml(w.silben) : esc(w.t)) : wortHtml(w, an, ST.blatt === 'chor' && ST.betonung)) + '</span>'; }
/* Ist die Seite trotzdem vergrößert (zwei Finger), stellt das kurze Begrenzen auf Faktor 1 sie wieder auf normale Größe */
function zoomNormal(){ const m = document.querySelector('meta[name=viewport]'), v = window.visualViewport; if(!m || !v || v.scale < 1.02) return;
  const alt = m.getAttribute('content'); m.setAttribute('content', alt + ',maximum-scale=1'); setTimeout(() => m.setAttribute('content', alt), 350); }
function fokusAn(){
  zoomNormal();
  hoerStopp(); if(AUF.an) aufAus();
  if(ST.blatt === 'aufwaermen') FK.woerter = aufwaermen.map((w, i) => ({ t: ohnePunkte(w), silben: silbenWort(w).join(PUNKT), gi: i, abs: 0, pause: 0 }));
  else { const f = document.querySelector('#b-' + ST.blatt + ' .textfeld'); if(!f || !f._woerter) return; FK.woerter = f._woerter; }
  const el = document.createElement('div'); el.id = 'lb-fokus'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Zeilenfokus');
  el.innerHTML = '<div class="fk-buehne"><div class="fk-text"></div></div><div class="fk-band"></div>'
    + '<div class="fk-leiste"><span class="fk-wahl"><button data-f="zeile">Zeile für Zeile</button><button data-f="wort">Wort für Wort</button></span><button data-f="silben">Silben</button><button data-f="hoer">Vorlesen</button><button data-f="klein" aria-label="Schrift kleiner">A−</button><button data-f="gross" aria-label="Schrift größer">A+</button><button class="lb-voll">Vollbild</button><button data-f="zu">Schließen</button></div>'
    + '<button class="fk-pfeil fk-hoch" data-f="hoch" aria-label="Zurück"><svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg></button><button class="fk-pfeil fk-runter" data-f="runter" aria-label="Weiter"><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></button>';
  document.body.appendChild(el); document.body.classList.add('fokus'); vollKnoepfe();
  FK.an = true; FK.i = 0; FK.feld = el.querySelector('.fk-text'); FK.feld._woerter = FK.woerter;
  const tun = { zeile: () => { FK.art = 'zeile'; fokusSetzen(); }, wort: () => { FK.art = 'wort'; fokusSetzen(); },
    silben: () => { const k = fokusKey(); ST.silben[k] = !ST.silben[k]; fokusSetzen(); },
    klein: () => { ST.groesse = Math.max(.7, Math.round((ST.groesse - .1) * 10) / 10); fokusSetzen(); },
    gross: () => { ST.groesse = Math.min(1.8, Math.round((ST.groesse + .1) * 10) / 10); fokusSetzen(); },
    hoer: () => { if(HOER.an) hoerStopp(); else hoerStart(FK.i ? FK.reihen[FK.i][0].gi : undefined); },
    hoch: () => fokusGeh(-1), runter: () => fokusGeh(1), zu: fokusAus };
  el.querySelectorAll('[data-f]').forEach(k => k.onclick = () => { if(['zeile', 'wort', 'silben'].indexOf(k.dataset.f) >= 0) hoerStopp(); tun[k.dataset.f](); });
  /* Wischen: nach oben weiter, nach unten zurück; Tippen auf eine Stelle springt dorthin */
  const b = el.querySelector('.fk-buehne'); let y0 = null, gewischt = false;
  b.addEventListener('pointerdown', e => { y0 = e.clientY; gewischt = false; });
  b.addEventListener('pointerup', e => { if(y0 === null) return; const d = e.clientY - y0; y0 = null; if(Math.abs(d) > 35){ gewischt = true; fokusGeh(d < 0 ? 1 : -1); } });
  b.addEventListener('pointercancel', () => { y0 = null; });
  b.onclick = e => { if(gewischt) return; const w = e.target.closest('.w'), r = e.target.closest('.fk-r'); if(!r) return;
    if(HOER.an && w){ hoerStart(+w.dataset.w); return; } FK.i = +r.dataset.r; fokusStelle(); };
  let radZeit = 0;
  b.addEventListener('wheel', e => { e.preventDefault(); if(Math.abs(e.deltaY) < 4 || Date.now() - radZeit < 260) return; radZeit = Date.now(); fokusGeh(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  fokusSetzen(); }
/* Reihen bilden: im Wort-Modus ein Wort je Reihe, sonst so viele Wörter, wie in die Breite passen */
function fokusSetzen(){
  if(!FK.an) return;
  const f = FK.feld, erst = FK.reihen.length && FK.reihen[FK.i] ? FK.reihen[FK.i][0].gi : 0, wort = FK.art === 'wort' || ST.blatt === 'aufwaermen';
  const px = Math.round(Math.max(24, wort ? Math.min(76, innerWidth * .085, innerHeight * .13) : Math.min(46, innerWidth * .052, innerHeight * .09)) * ST.groesse);
  f.style.transition = 'none'; f.style.fontSize = px + 'px'; f.classList.toggle('fk-wort', wort);
  const reihen = [];
  if(wort) FK.woerter.forEach(w => { if(!zaehlt(w) && reihen.length) reihen[reihen.length - 1].push(w); else reihen.push([w]); });
  else { let abs = -1, oben = null;
    f.innerHTML = '<div class="fk-mess">' + FK.woerter.map((w, i) => (i && w.abs !== FK.woerter[i - 1].abs ? '<br>' : '') + fokusWort(w)).join(' ') + '</div>';
    f.querySelectorAll('.w').forEach((s, i) => { const w = FK.woerter[i], t = s.offsetTop; if(oben === null || w.abs !== abs || Math.abs(t - oben) > px * .5){ reihen.push([]); oben = t; abs = w.abs; } reihen[reihen.length - 1].push(w); }); }
  FK.reihen = reihen;
  f.innerHTML = reihen.map((r, i) => '<div class="fk-r' + (i && r[0].abs !== reihen[i - 1][0].abs ? ' fk-abs' : '') + '" data-r="' + i + '"><span class="fk-i">' + r.map(fokusWort).join(' ') + '</span></div>').join('');
  /* sehr lange Wörter: Schrift dieser Reihe verkleinern, bis sie passt */
  f.querySelectorAll('.fk-i').forEach(s => { const platz = s.parentNode.clientWidth; if(s.offsetWidth > platz) s.style.fontSize = Math.floor(px * platz / s.offsetWidth * .98) + 'px'; });
  FK.i = Math.max(0, reihen.findIndex(r => r.some(w => w.gi === erst)));
  fokusStelle(); void f.offsetHeight; f.style.transition = ''; fokusKnopf(); }
function fokusStelle(){ const r = FK.feld.children[FK.i], el = $('#lb-fokus'); if(!r) return;
  const h = r.offsetHeight, mitte = Math.round(innerHeight * .48), band = Math.round(h * 1.12);
  FK.feld.style.transform = 'translateY(' + (mitte - r.offsetTop - h / 2) + 'px)';
  const b = el.querySelector('.fk-band'); b.style.top = (mitte - band / 2) + 'px'; b.style.height = band + 'px';
  el.querySelector('.fk-hoch').style.top = (mitte - band / 2 - 76) + 'px'; el.querySelector('.fk-runter').style.top = (mitte + band / 2 + 16) + 'px';
  el.querySelector('.fk-hoch').disabled = FK.i === 0; el.querySelector('.fk-runter').disabled = FK.i === FK.reihen.length - 1; }
function fokusGeh(d){ hoerStopp(); const n = Math.max(0, Math.min(FK.reihen.length - 1, FK.i + d)); if(n !== FK.i){ FK.i = n; fokusStelle(); } }
function fokusZuWort(gi){ const k = FK.reihen.findIndex(r => r.some(w => w.gi === gi)); if(k >= 0 && k !== FK.i){ FK.i = k; fokusStelle(); } }
function fokusKnopf(){ const el = document.getElementById('lb-fokus'); if(!el) return; const k = n => el.querySelector('[data-f="' + n + '"]');
  k('zeile').classList.toggle('an', FK.art === 'zeile'); k('wort').classList.toggle('an', FK.art === 'wort'); k('silben').classList.toggle('an', !!ST.silben[fokusKey()]);
  el.querySelector('.fk-wahl').style.display = ST.blatt === 'aufwaermen' ? 'none' : '';
  k('hoer').style.display = HOER.geht && ST.blatt !== 'aufwaermen' ? '' : 'none'; k('hoer').textContent = $('#lb-hoer').textContent; k('hoer').classList.toggle('an', HOER.an); }
function fokusAus(){ zoomNormal(); hoerStopp(); FK.an = false; FK.feld = null; FK.reihen = []; const el = $('#lb-fokus'); if(el) el.remove(); document.body.classList.remove('fokus'); zeigen(ST.blatt); }
document.addEventListener('keydown', e => { if(!FK.an) return; const aufKnopf = e.target.closest && e.target.closest('button');
  if(e.key === 'Escape') fokusAus();
  else if(['ArrowDown', 'ArrowRight', 'PageDown'].indexOf(e.key) >= 0 || (e.key === ' ' && !aufKnopf)){ e.preventDefault(); fokusGeh(1); }
  else if(['ArrowUp', 'ArrowLeft', 'PageUp'].indexOf(e.key) >= 0){ e.preventDefault(); fokusGeh(-1); } });
window.addEventListener('resize', () => { if(FK.an) fokusSetzen(); });

/* ---------- Bücher: aus einer Stufe ein Klappbuch oder ein Bilderbuchkino machen ----------
   bilder im CONFIG: je Absatz eine Szene { buehne, nah, film }, für alle Stufen dieselbe. Aussehen der Personen einmal in personen.
   Die Bücher laufen in einem eigenen Rahmen mit ihrer Engine aus dem Netz, das Leseband bleibt dahinter offen. */
const BUCH = {
  klapp: { name: 'Klappbuch', ort: 'klappbuch/v1/', css: 'klappbuch.css', js: 'klappbuch.js', unter: 'Ein Klappbuch zum Lesen und Entdecken' },
  kino: { name: 'Bilderbuchkino', ort: 'bilderbuchkino/v1/', css: 'kino.css', js: 'kino.js', unter: 'Ein Bilderbuchkino zum gemeinsamen Lesen' } };
/* window.LB_NETZ: nur zum Prüfen mit einem lokalen Server */
const netz = () => window.LB_NETZ || 'https:' + '/'.repeat(2) + 'joern2368.github.io/escape-kern/';
const bilder = Array.isArray(C.bilder) ? C.bilder.filter(b => b && b.buehne) : [];
const buchGeht = st => !!st && bilder.length > 0 && C[st.key].length === bilder.length;
/* Lange Absätze werden am Satzende auf mehrere Seiten verteilt: Im Kino soll wenig Text stehen, im Klappbuch soll niemand scrollen */
function buchTeilen(woerter, hoechstens){
  if(woerter.length <= hoechstens) return [woerter];
  let best = -1; woerter.forEach((w, i) => { if(i < woerter.length - 1 && satzEnde(w) && (best < 0 || Math.abs(i + 1 - woerter.length / 2) < Math.abs(best - woerter.length / 2))) best = i + 1; });
  return best < 0 ? [woerter] : buchTeilen(woerter.slice(0, best), hoechstens).concat(buchTeilen(woerter.slice(best), hoechstens)); }
function buchInhalt(art, st){
  const leute = {}; (Array.isArray(C.personen) ? C.personen : []).forEach(p => { leute[p.name] = p; });
  const seiten = [];
  C[st.key].forEach((absatz, i) => { const b = bilder[i];
    const szene = Object.assign({}, b.buehne, { teile: (b.buehne.teile || []).map(t => Object.assign({}, leute[t.name] || {}, t)) });
    buchTeilen(zerlegen(absatz), art === 'kino' ? 26 : 40).forEach((w, k) => {
      const s = { seite: seiten.length + 1, buehne: JSON.parse(JSON.stringify(szene)), text: w.map(x => x.t).join(' ') };
      if(art === 'kino'){ const film = k ? (k === 1 ? b.film2 : null) : b.film, nah = k ? (k === 1 ? b.nah2 : null) : b.nah; if(film) s.film = film; if(nah) s.nah = nah; }
      seiten.push(s); }); });
  /* Wörter, die das Buch sonst anders trennen würde als das Leseband */
  const silben = {}; seiten.forEach(s => { let w = ''; [...s.text + ' '].forEach(c => { if(istLaut(c)){ w += c; return; } if(w){ const t = silbenWort(w); if(t.join(PUNKT) !== silbenAuto(w).join(PUNKT)) silben[w.toLowerCase()] = t.map(x => x.length); } w = ''; }); });
  return { titel: C.titel || 'Lesetext', untertitel: BUCH[art].unter, stil: 'popup', silbenschrift: !!ST.silben[st.key], silben: silben, ablauf: seiten }; }
function buchHtml(art, st){
  const B = BUCH[art], a = '<scr' + 'ipt', z = '</scr' + 'ipt>';
  return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="htmlklick-kategorie" content="buch"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><title>' + esc(C.titel || 'Lesetext') + '</title>'
    + a + '>function zeigeFehler(t){var d=document.createElement("div");d.style.cssText="position:fixed;left:0;right:0;top:0;z-index:999;background:#a8321f;color:#fff;padding:16px;font:17px sans-serif;line-height:1.4";d.textContent=t;(document.body||document.documentElement).appendChild(d)}'
    + 'function laden(){zeigeFehler("Die Buchdateien konnten nicht geladen werden. Bitte das Internet prüfen und das Buch noch einmal öffnen.")}'
    + 'try{if(window.parent!==window&&window.parent.htmlKlickSprache)window.htmlKlickSprache=window.parent.htmlKlickSprache}catch(e){}' + z
    + '<link rel="stylesheet" href="' + netz() + B.ort + B.css + '" onerror="laden()"></head><body>'
    + a + '>const CONFIG = ' + JSON.stringify(buchInhalt(art, st)).split('<').join('') + ';' + z
    + a + ' src="' + netz() + B.ort + B.js + '" onerror="laden()">' + z + '</body></html>'; }
function buchAuf(art){
  const b = BLAETTER.find(x => x.id === ST.blatt), st = b && b.stufe; if(!buchGeht(st)) return;
  hoerStopp(); if(AUF.an) aufAus(); knoepfe();
  const html = buchHtml(art, st), el = document.createElement('div'); el.id = 'lb-buch';
  el.innerHTML = '<div class="bu-leiste"><button data-u="zu">Zurück zum Leseband</button><span>' + BUCH[art].name + ' ' + st.zeichen + '</span><span class="bu-rechts">' + (art === 'klapp' ? '<button class="lb-voll">Vollbild</button>' : '') + '<button data-u="sichern">Als Datei speichern</button></span></div><div class="bu-warte">Die Bilder werden geladen …</div>';
  const f = document.createElement('iframe'); f.title = BUCH[art].name; f.setAttribute('allow', 'fullscreen; autoplay'); f.setAttribute('allowfullscreen', '');
  f.onload = () => { const w = el.querySelector('.bu-warte'); if(w) w.remove(); };
  f.srcdoc = html; el.appendChild(f); document.body.appendChild(el); vollKnoepfe(); document.body.classList.add('fokus');
  el.querySelector('[data-u=zu]').onclick = () => { const br = bruecke(); if(br){ try{ br.stopp(); }catch(e){} } if('speechSynthesis' in window) speechSynthesis.cancel(); el.remove(); document.body.classList.remove('fokus'); };
  el.querySelector('[data-u=sichern]').onclick = () => dateiSichern(html, dateiName() + ' ' + BUCH[art].name + '.html'); }
const dateiName = () => String(C.titel || 'Leseband').split('/').join(' ').split(':').join(' ').trim();
function dateiSichern(html, name){ const url = URL.createObjectURL(new Blob([html], { type: 'text/html' })), l = document.createElement('a');
  l.href = url; l.download = name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 120000); }

/* ---------- Aufbau ---------- */
document.title = (C.titel ? C.titel + ' · ' : '') + (window.LB_KINDER ? 'Leseband für Kinder' : 'Leseband Lehrkraft');
/* ---------- Hilfen für die Lesezeit: Uhr, Würfel, Karten, Lesepass, Tandems ---------- */
BLAETTER.push({ id: 'karten', knopf: 'Karten für Kinder', extra: true });
BLAETTER.push({ id: 'lesepass', knopf: 'Lesepass', extra: true });
ST.silben.karten = ST.silben.lesepass = C.silbenschrift !== false;
try{ const q = new URLSearchParams(location.search).get('blatt'); if(BLAETTER.some(b => b.id === q)) ST.blatt = q; }catch(e){}

/* Kurze Abläufe für die Kinder, je Verfahren */
const TANDEM_ZIELE = ['Jedes Mal ein Ziel', [['1. Mal', 'Lest in Ruhe. Lernt den Text kennen.'], ['2. Mal', 'Lest genau. Jedes Wort stimmt.'], ['3. Mal', 'Lest flüssig. Bleibt nicht stecken.'], ['4. Mal', 'Lest betont. So hört man gern zu.']]];
const LZ_KARTEN = {
  tandem: [
    ['Tandem: Trainerkind', '#cfe6ff', ['Gib das Startzeichen: 1, 2, 3, los!', 'Lest zusammen halblaut. Lies so schnell wie dein Partnerkind.', 'Zeige mit dem Finger, wo ihr gerade lest.', 'Dein Partnerkind liest ein Wort falsch? Warte kurz. Vielleicht merkt es den Fehler selbst.', 'Sonst sage: Stopp! Zeige auf das Wort und lies es richtig vor. Lest dann den ganzen Satz noch einmal.', 'Dein Partnerkind tippt auf den Tisch? Dann liest es allein. Zeige weiter mit dem Finger mit.', 'Sage deinem Partnerkind, was schon gut klappt.'], TANDEM_ZIELE],
    ['Tandem: Sportlerkind', '#fde2a8', ['Lies zusammen mit deinem Trainerkind halblaut.', 'Du merkst einen Fehler? Lies das Wort noch einmal richtig.', 'Dein Trainerkind sagt Stopp? Hör dir das Wort an und sprich es nach. Lest dann den ganzen Satz noch einmal.', 'Du fühlst dich sicher? Tippe auf den Tisch. Dann liest du allein weiter.', 'Sprecht nach dem ersten Lesen über den Text. Kennt ihr alle Wörter?'], TANDEM_ZIELE]],
  wuerfel: [['Würfellesen', '#d7f0d2', ['Würfelt der Reihe nach.', 'Der Würfel zeigt ICH? Dann liest du vor.', 'Der Würfel zeigt DU? Dann suchst du ein Kind aus. Es liest vor.', 'Der Würfel zeigt WIR? Dann lest ihr alle zusammen halblaut.', 'Runde 1: Lest Absatz 1.', 'Runde 2: Fangt wieder oben an. Lest Absatz 1 und 2.', 'Runde 3: Lest Absatz 1, 2 und 3. So geht es weiter.', 'Alle anderen lesen leise mit dem Finger mit und helfen.', 'Zum Schluss lest ihr alle zusammen den ganzen Text.']]],
  chor: [['Chorlesen', '#e3dcff', ['Lege den Finger unter das erste Wort.', 'Hör gut zu. Lies mit den Augen mit.', 'Achte auf das Startzeichen.', 'Lies zusammen mit allen halblaut. Bleib im gleichen Tempo.', 'Ein Strich: Mache eine kurze Pause. Zwei Striche: Mache eine lange Pause.', 'Du hast ein Wort verpasst? Steig beim nächsten Wort wieder ein.']]],
  echo: [['Echolesen', '#d2f1ee', ['Hör gut zu. Zeige mit dem Finger mit.', 'Sprich das Stück sofort nach.', 'Sprich genauso schnell und mit der gleichen Betonung.']]],
  hoerbuch: [['Lesen mit Hörbuch', '#f7d3e3', ['Setze die Kopfhörer auf.', 'Tippe auf Vorlesen.', 'Hör zu und lies mit den Augen mit.', 'Halte nach einem Absatz an.', 'Lies den Absatz selbst halblaut.', 'Zu schnell? Stelle das Tempo langsamer.']]],
  theater: [['Vorlesetheater', '#ffd9c7', ['Lies das ganze Stück einmal leise. Frage nach Wörtern, die du nicht kennst.', 'Verteilt die Rollen.', 'Überlegt zusammen: Wie fühlt sich deine Figur? Wo sprichst du laut, wo leise? Wo sprichst du schnell, wo langsam? Wo machst du eine Pause?', 'Lest das Stück laut mit verteilten Rollen.', 'Sagt euch: Was klang schon gut? Was wollt ihr anders lesen?', 'Tauscht die Rollen. Lest das Stück noch einmal.', 'Plant euren Auftritt: Wer liest welche Rolle? Wo steht ihr? Wer gibt das Startzeichen?', 'Lest das Stück den anderen vor.']]]
};
const lzText = (t, id) => ST.silben[id] ? silbenHtml(t) : esc(t);
const LZ_SEITEN = [['ICH', '#cfe6ff'], ['DU', '#fde2a8'], ['WIR', '#d7f0d2']];
/* Würfel zum Ausschneiden: Kreuznetz mit Klebelaschen, Seitenlänge 42 mm */
function lzNetz(){
  const a = 42, r = 12, feld = [[1, 0, 0], [0, 1, 1], [1, 1, 2], [2, 1, 0], [3, 1, 1], [1, 2, 2]];
  const lasche = (x, y, dx, dy, nx, ny) => '<path d="M' + x + ' ' + y + 'L' + (x + dx * .15 + nx * r) + ' ' + (y + dy * .15 + ny * r) + 'L' + (x + dx * .85 + nx * r) + ' ' + (y + dy * .85 + ny * r) + 'L' + (x + dx) + ' ' + (y + dy) + '" fill="#f4f0e6" stroke="#8a8073" stroke-width=".4"/>';
  const X = 3, Y = 3;
  let s = '<svg class="lz-netz" viewBox="0 0 ' + (4 * a + r + 6) + ' ' + (3 * a + 6) + '" style="width:' + ((4 * a + r + 6) * .95).toFixed(0) + 'mm">';
  s += lasche(X, Y + a, a, 0, 0, -1) + lasche(X + 2 * a, Y + a, a, 0, 0, -1) + lasche(X, Y + 2 * a, a, 0, 0, 1) + lasche(X + 2 * a, Y + 2 * a, a, 0, 0, 1) + lasche(X + 4 * a, Y + a, 0, a, 1, 0) + lasche(X + 3 * a, Y + a, a, 0, 0, -1) + lasche(X + 3 * a, Y + 2 * a, a, 0, 0, 1);
  feld.forEach(f => { const w = LZ_SEITEN[f[2]], x = X + f[0] * a, y = Y + f[1] * a;
    s += '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + a + '" fill="' + w[1] + '" stroke="#2e2118" stroke-width=".5"/><text x="' + (x + a / 2) + '" y="' + (y + a / 2 + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#2e2118">' + w[0] + '</text>'; });
  return s + '</svg>';
}
function blattKarten(){
  const reihe = ['tandem', 'wuerfel', 'chor', 'echo', 'hoerbuch', 'theater'].filter(hat);
  let h = '<div class="kopf"><div><div class="titel">So geht es</div><div class="unter">Karten für Kinder zum Ausschneiden, für die Tafel oder den Gruppentisch</div></div></div>';
  h += reihe.map(v => LZ_KARTEN[v].map(k => '<div class="lz-karte" style="border-color:' + k[1] + '"><h3 style="background:' + k[1] + '">' + lzText(k[0], 'karten') + '</h3><ol>' + k[2].map(z => '<li>' + lzText(z, 'karten') + '</li>').join('') + '</ol>' + (k[3] ? '<div class="lz-ziele" style="background:' + k[1] + '"><b>' + lzText(k[3][0], 'karten') + '</b>' + k[3][1].map(z => '<div><b>' + lzText(z[0], 'karten') + '</b><span>' + lzText(z[1], 'karten') + '</span></div>').join('') + '</div>' : '') + '</div>').join('')).join('');
  if(hat('wuerfel')) h += '<div class="lz-bogen neueseite"><h2>Würfel zum Ausschneiden</h2><p>Am besten auf festes Papier drucken. Außen ausschneiden, an allen Linien falten, an den hellen Laschen kleben.</p>' + lzNetz() + '</div>';
  return h;
}
const lzGesicht = art => '<svg class="lz-ges" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="8.5" cy="9.5" r=".9" class="voll"/><circle cx="15.5" cy="9.5" r=".9" class="voll"/><path d="' + ['M7.5 14.5Q12 19 16.5 14.5', 'M8 15.5H16', 'M7.5 17Q12 12.5 16.5 17'][art] + '"/></svg>';
function blattLesepass(){
  const t = x => lzText(x, 'lesepass');
  let h = '<div class="kopf"><div><div class="titel">' + t('Mein Lesepass') + '</div></div><div class="lz-name">Name: ____________________ &nbsp; Klasse: ______</div></div>';
  h += '<table class="lz-pass"><thead><tr><th style="width:20mm">' + t('Datum') + '</th><th>' + t('Das habe ich gelesen') + '</th><th style="width:40mm">' + t('So oft habe ich den Text gelesen') + '</th><th style="width:40mm">' + t('So gut ging es heute') + '</th></tr></thead><tbody>';
  for(let i = 0; i < 10; i++) h += '<tr><td></td><td>' + (i === 0 ? titel : '') + '</td><td class="mitte">' + '<span class="lz-kreis"></span>'.repeat(5) + '</td><td class="mitte">' + [0, 1, 2].map(lzGesicht).join('') + '</td></tr>';
  return h + '</tbody></table><p class="klein">' + t('Male für jedes Lesen einen Kreis aus. Kreise das passende Gesicht ein.') + '</p>';
}
/* Zusatz auf dem Blatt für die Lehrkraft */
function lzLehrkraft(){
  let h = '';
  if(hat('tandem')) h += '<h2 class="neueseite">Tandems bilden</h2><ol><li>Schreiben Sie die Klasse nach Lesestärke untereinander, zum Beispiel nach dem Ergebnis der Lesediagnose Ihrer Schule. Diese Liste bleibt bei Ihnen.</li><li>Teilen Sie die Liste in der Mitte und legen Sie beide Hälften nebeneinander.</li><li>Wer nebeneinandersteht, liest zusammen. Bei 24 Kindern liest also Kind 1 mit Kind 13, Kind 2 mit Kind 14. So ist der Abstand weder zu groß noch zu klein. Prüfen Sie, ob sich die beiden verstehen.</li></ol><p><b>Ein Kind fehlt oder die Zahl ist ungerade:</b> Lesen Sie zu dritt. Erst lesen alle drei zusammen, danach wechseln sich die beiden Kinder mit der gleichen Rolle ab. Bilden Sie die Tandems nach einigen Wochen neu.</p>';
  return h + '<p><b>Bitte nicht reihum lesen lassen, ohne dass vorher geübt wurde.</b> Dabei liest jedes Kind nur kurz, und wer unsicher ist, wird vor allen bloßgestellt. Besser ist es, wenn alle gleichzeitig halblaut lesen.</p>'
    + '<p class="klein">Nach den Handreichungen zum Leseband aus Berlin und Rheinland-Pfalz, den Unterlagen der Grundschule Kirchdorf in Hamburg und dem Material zum Bremer Leseband (Landesinstitut für Schule).</p>';
}

/* ---------- Lesezeit-Uhr ---------- */
const LZ = { offen: false, klein: false, laeuft: false, fertig: false, tag: 0, i: 0, rest: 0, voll: 1, begonnen: false, ende: 0, takt: 0, ton: true, ctx: null, wach: null };
const LZ_TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
const lzPlan = () => plan()[LZ.tag];
const lzRest = () => LZ.laeuft ? Math.max(0, LZ.ende - Date.now()) : LZ.rest;
const lzZeit = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const lzMinuten = () => Math.ceil((lzRest() + lzPlan().slice(LZ.i + 1).reduce((a, x) => a + x[1] * 60000, 0)) / 60000);
function lzTonAn(){ try{ if(!LZ.ctx) LZ.ctx = new (window.AudioContext || window.webkitAudioContext)(); if(LZ.ctx.state !== 'running') LZ.ctx.resume(); }catch(e){} }
/* Gong aus mehreren Schwingungen, die verschieden schnell ausklingen; leise = Zeichen für den nächsten Schritt */
function lzGong(leise){ if(!LZ.ton) return; lzTonAn(); const c = LZ.ctx; if(!c) return;
  const t = c.currentTime + .03, laut = leise ? .16 : .42, g0 = leise ? 392 : 174;
  [[1, 1, 4.5], [2.01, .5, 3.2], [2.74, .32, 2.4], [4.1, .16, 1.5], [5.4, .09, .9]].forEach(p => { const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = g0 * p[0]; const d = p[2] * (leise ? .45 : 1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut * p[1], t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05); }); }
function lzWach(an){ try{ if(an && navigator.wakeLock) navigator.wakeLock.request('screen').then(w => { if(LZ.laeuft) LZ.wach = w; else w.release(); }).catch(() => {}); else if(LZ.wach){ LZ.wach.release(); LZ.wach = null; } }catch(e){} }
/* Welches Blatt und welche Karte gehören zu diesem Schritt? */
function lzZiel(text){ const pz = pZiel(text); if(pz) return pz; const t = text.toLowerCase(), da2 = id => BLAETTER.some(b => b.id === id) ? id : mitte.key;
  if(t.indexOf('aufwärm') === 0) return da2('aufwaermen'); if(t.indexOf('vorlesetheater') === 0) return da2('theater'); if(t.indexOf('fragen') === 0) return da2('fragen');
  if(t.indexOf('chorlesen') === 0 || t.indexOf('echolesen') === 0 || t.indexOf('die lehrkraft liest') === 0) return da2('chor'); return mitte.key; }
const lzWuerfelt = t => false;
const lzMitKarte = t => ['Chorlesen', 'Echolesen', 'Lautlese-Tandem', 'Würfellesen', 'Lesen mit Hörbuch', 'Vorlesetheater'].some(x => t.indexOf(x) === 0);
function lzStellen(i){ LZ.i = i; LZ.rest = LZ.voll = lzPlan()[i][1] * 60000; if(LZ.laeuft) LZ.ende = Date.now() + LZ.rest; }
/* Zeit für den laufenden Schritt ändern: eine Minute mehr oder weniger, höchstens 60 Minuten; weniger geht nur, solange mehr als eine Minute übrig ist */
function lzMinute(d){ const neu = lzRest() + d * 60000; if(neu <= 0 || neu > 3600000) return; LZ.rest = neu; LZ.voll = Math.max(60000, LZ.voll + d * 60000, neu); if(LZ.laeuft) LZ.ende = Date.now() + neu; lzUhr(); }
function lzWeiter(vonSelbst){ const p = lzPlan(); if(LZ.i + 1 < p.length){ lzStellen(LZ.i + 1); if(vonSelbst) lzGong(true); } else { LZ.laeuft = false; LZ.fertig = true; LZ.rest = 0; clearInterval(LZ.takt); lzWach(false); lzGong(false); } lzMalen(); }
function lzTakt(){ if(!LZ.laeuft) return; if(LZ.ende - Date.now() <= 0) lzWeiter(true); else lzUhr(); }
function lzStart(){ if(LZ.fertig){ LZ.fertig = LZ.begonnen = false; lzStellen(0); }
  const erste = LZ.i === 0 && !LZ.begonnen; LZ.begonnen = true; LZ.laeuft = true; LZ.ende = Date.now() + LZ.rest; clearInterval(LZ.takt); LZ.takt = setInterval(lzTakt, 250); lzTonAn(); lzWach(true); if(erste) lzGong(false); lzMalen(); }
function lzPause(){ LZ.rest = lzRest(); LZ.laeuft = false; clearInterval(LZ.takt); lzWach(false); lzMalen(); }
function lzZu(){ LZ.laeuft = false; LZ.offen = false; LZ.klein = false; clearInterval(LZ.takt); lzWach(false); lzMalen(); }
function lzAuf(){ hoerStopp(); if(AUF.an) aufAus(); lzWuerfelZu();
  if(!LZ.offen){ const d = new Date().getDay(); LZ.tag = d >= 1 && d <= 5 ? d - 1 : 0; LZ.fertig = LZ.begonnen = false; LZ.offen = true; lzStellen(0); } LZ.klein = false; lzMalen(); }
function lzUhr(){ document.querySelectorAll('.lz-uhr').forEach(e => { e.textContent = lzZeit(lzRest()); });
  const r = document.querySelector('#lb-lz .lz-rest'); if(r) r.textContent = 'Noch ' + lzMinuten() + ' Min. Lesezeit';
  const b = document.querySelector('#lb-lz .lz-balken i'); if(b) b.style.width = Math.min(100, 100 * (1 - lzRest() / LZ.voll)) + '%';
  const m = document.querySelector('#lb-lz [data-l=minus]'), pl = document.querySelector('#lb-lz [data-l=plus]'); if(m){ m.disabled = lzRest() <= 60000; pl.disabled = lzRest() > 3540000; } }
function lzMalen(){
  let el = $('#lb-lz'); document.body.classList.toggle('lz-offen', LZ.offen && !LZ.klein);
  if(!LZ.offen){ if(el) el.remove(); lzOrt(); return; }
  if(!el){ el = document.createElement('div'); el.id = 'lb-lz'; document.body.appendChild(el); }
  el.className = LZ.klein ? 'klein' : ''; const p = lzPlan(), s = p[LZ.i];
  if(LZ.klein){ el.innerHTML = '<button data-l="gross"><b class="lz-uhr"></b><span>' + esc(LZ.fertig ? 'Die Lesezeit ist zu Ende.' : s[0].split(':')[0]) + '</span></button>'; }
  else el.innerHTML = '<div class="lz-kopf"><div class="lz-tage">' + LZ_TAGE.map((t, i) => '<button data-tag="' + i + '" class="' + (i === LZ.tag ? 'an' : '') + '">' + t + '</button>').join('') + '</div><div class="lz-re"><button data-l="ton" class="' + (LZ.ton ? 'an' : '') + '">Gong ' + (LZ.ton ? 'an' : 'aus') + '</button><button data-l="zu">Schließen</button></div></div>'
    + '<div class="lz-mitte">' + (LZ.fertig
      ? '<div class="lz-schritt">Geschafft!</div><div class="lz-danach">Die Lesezeit ist zu Ende. Füllt jetzt euren Lesepass aus.</div><div class="lz-knoepfe"><button data-l="start" class="haupt">Noch einmal von vorn</button></div>'
      : '<div class="lz-schritt">' + esc(s[0]) + '</div><div class="lz-reihe"><button data-l="minus" aria-label="Eine Minute weniger">− 1 Min.</button><div class="lz-uhr gross"></div><button data-l="plus" aria-label="Eine Minute mehr">+ 1 Min.</button></div><div class="lz-balken"><i></i></div><div class="lz-rest"></div>'
        + '<div class="lz-knoepfe"><button data-l="zurueck"' + (LZ.i ? '' : ' disabled') + '>Zurück</button><button data-l="' + (LZ.laeuft ? 'pause' : 'start') + '" class="haupt">' + (LZ.laeuft ? 'Pause' : 'Start') + '</button><button data-l="weiter">Weiter</button></div>'
        + '<div class="lz-knoepfe zwei"><button data-l="neu">Zeit neu starten</button><button data-l="blatt">Blatt zeigen</button>' + (lzMitKarte(s[0]) ? '<button data-l="karte">So geht es</button>' : '') + (lzWuerfelt(s[0]) ? '<button data-l="wuerfel">Würfel</button>' : '') + '</div>') + '</div>'
    + '<ol class="lz-liste">' + p.map((x, i) => '<li class="' + (LZ.fertig || i < LZ.i ? 'war' : i === LZ.i ? 'ist' : '') + '"><button data-schritt="' + i + '"><span>' + x[1] + ' Min.</span>' + esc(x[0]) + '</button></li>').join('') + '</ol>';
  const tun = { minus: () => lzMinute(-1), plus: () => lzMinute(1), neu: () => { lzStellen(LZ.i); lzMalen(); }, gross: () => { LZ.klein = false; lzMalen(); }, zu: lzZu, start: lzStart, pause: lzPause, weiter: () => { lzTonAn(); lzWeiter(false); }, zurueck: () => { lzStellen(LZ.i - 1); lzMalen(); }, ton: () => { LZ.ton = !LZ.ton; lzMalen(); if(LZ.ton) lzGong(true); },
    blatt: () => { LZ.klein = true; lzMalen(); zeigen(lzZiel(s[0])); window.scrollTo(0, 0); }, karte: () => { LZ.klein = true; lzMalen(); zeigen('karten'); lzKarteSuchen(s[0]); }, wuerfel: () => { LZ.klein = true; lzMalen(); lzWuerfelAuf(); } };
  el.querySelectorAll('[data-l]').forEach(k => { k.onclick = tun[k.dataset.l]; });
  el.querySelectorAll('[data-tag]').forEach(k => { k.onclick = () => { if(LZ.laeuft) lzPause(); LZ.tag = +k.dataset.tag; LZ.fertig = LZ.begonnen = false; lzStellen(0); lzMalen(); }; });
  el.querySelectorAll('[data-schritt]').forEach(k => { k.onclick = () => { LZ.fertig = false; lzStellen(+k.dataset.schritt); lzMalen(); }; });
  if(!LZ.fertig) lzUhr(); else if(LZ.klein) el.querySelector('.lz-uhr').textContent = 'Fertig';
  lzOrt();
}
/* Kleine Uhr nie über dem Text: am freien Rand links neben dem Blatt, ohne Rand als Streifen ganz unten */
function lzOrt(){ const el = $('#lb-lz'), an = !!el && LZ.klein; if(el){ el.style.top = el.style.width = ''; el.classList.remove('streifen'); }
  const rand = (document.documentElement.clientWidth - 794 * (parseFloat($('.blaetter').style.zoom) || 1)) / 2, streifen = an && rand < 165;
  document.body.classList.toggle('lz-streifen', streifen); if(!an) return;
  if(streifen) el.classList.add('streifen'); else { el.style.top = (LEISTE.offsetHeight + 14) + 'px'; el.style.width = Math.min(230, Math.floor(rand) - 24) + 'px'; } }
function lzKarteSuchen(t){ const name = t.indexOf('Lautlese-Tandem') === 0 ? 'Tandem' : t.split(',')[0].split(':')[0].split(' Satz')[0].split(' mit längeren')[0].split(' in Gruppen')[0];
  const k = Array.from(document.querySelectorAll('.lz-karte h3')).find(x => x.textContent.indexOf(name) === 0); if(k) window.scrollTo(0, k.getBoundingClientRect().top + window.scrollY - 90); }

/* ---------- Ich-Du-Wir-Würfel ---------- */
const LW = { runde: 0, seite: -1, rollt: false };
const LW_TEXT = ['Du liest vor.', 'Suche ein Kind aus. Es liest vor.', 'Lest alle zusammen halblaut.'];
function lzWuerfelZu(){ const e = $('#lb-wuerfel'); if(e) e.remove(); LW.rollt = false; }
function lzWuerfelAuf(){ hoerStopp(); if(AUF.an) aufAus(); lzWuerfelZu(); LW.runde = 0; LW.seite = -1; const e = document.createElement('div'); e.id = 'lb-wuerfel'; document.body.appendChild(e); lwMalen(); }
function lwMalen(){ const e = $('#lb-wuerfel'); if(!e) return; const n = C[mitte.key].length, w = LW.seite < 0 ? null : LZ_SEITEN[LW.seite], schluss = LW.runde > n;
  const auftrag = LW.runde === 1 ? 'Lest Absatz 1.' : LW.runde === 2 ? 'Fangt oben an. Lest Absatz 1 und 2.' : LW.runde === n ? 'Fangt oben an. Lest bis zum Ende.' : 'Fangt oben an. Lest Absatz 1 bis ' + LW.runde + '.';
  e.innerHTML = '<div class="lw-kopf"><button data-w="neu">Von vorn</button><button data-w="zu">Schließen</button></div><div class="lw-mitte">'
    + (schluss ? '<div class="lw-wer">Zum Schluss</div><div class="lw-was">Lest alle zusammen den ganzen Text.</div><button class="lw-los" data-w="neu">Neues Spiel</button>'
      : '<button class="lw-wuerfel' + (LW.rollt ? ' rollt' : '') + '" data-w="los" aria-label="Würfeln" style="background:' + (w ? w[1] : '#fffdf6') + '">' + (w ? w[0] : '?') + '</button><div class="lw-wer">' + (LW.rollt ? ' ' : w ? LW_TEXT[LW.seite] : 'Das erste Kind würfelt.') + '</div><div class="lw-was">' + (LW.rollt || !w ? ' ' : auftrag) + '</div>'
        + '<button class="lw-los" data-w="los"' + (LW.rollt ? ' disabled' : '') + '>' + (!w ? 'Würfeln' : LW.runde < n || LW.rollt ? 'Nächstes Kind würfelt' : 'Alles gelesen') + '</button>') + '</div>'
    + '<div class="lw-punkte" aria-label="Runde ' + LW.runde + ' von ' + n + '">' + C[mitte.key].map((x, i) => '<span class="' + (i < LW.runde ? 'an' : '') + '">' + (i + 1) + '</span>').join('') + '</div>';
  e.querySelectorAll('[data-w]').forEach(k => { k.onclick = { neu: () => { if(LW.rollt) return; LW.runde = 0; LW.seite = -1; lwMalen(); }, zu: lzWuerfelZu, los: lwLos }[k.dataset.w]; }); }
function lwLos(){ if(LW.rollt) return; LW.runde++; if(LW.runde > C[mitte.key].length){ lwMalen(); return; }
  LW.rollt = true; let n = 0; const dreh = () => { if(!LW.rollt || !$('#lb-wuerfel')) return; n++; LW.seite = n < 8 ? (LW.seite + 1) % 3 : Math.floor(Math.random() * 3); if(n >= 8) LW.rollt = false; lwMalen(); if(LW.rollt) setTimeout(dreh, 50 + n * 14); }; dreh(); }

const LZ_MENUE = menueHtml0 => menueHtml0('lesezeit', 'uhr', 'Lesezeit', '<button id="lb-lzstart" class="i-uhr">Lesezeit starten</button><button id="lb-lzwuerfel" class="i-wuerfel">Ich-Du-Wir-Würfel</button><button id="lb-lzkarten" class="i-karten">Karten für Kinder</button><button id="lb-lzpass" class="i-pass">Lesepass</button><button data-p="zu:p-rueck" class="i-karten">Rückschau</button>');
function lzAnschliessen(){
  ['resize', 'fullscreenchange', 'webkitfullscreenchange'].forEach(n => window.addEventListener(n, () => setTimeout(lzOrt, 60), true));
  $('#lb-lzstart').onclick = lzAuf; $('#lb-lzwuerfel').onclick = () => { zeigen('p-wuerfel'); window.scrollTo(0, 0); };
  $('#lb-lzkarten').onclick = () => { zeigen('karten'); window.scrollTo(0, 0); }; $('#lb-lzpass').onclick = () => { zeigen('lesepass'); window.scrollTo(0, 0); };
  document.addEventListener('keydown', e => { if(e.key !== 'Escape') return; if($('#lb-wuerfel')) lzWuerfelZu(); else if(LZ.offen && !LZ.klein){ LZ.klein = true; lzMalen(); } });
}
/* Zusätzliche Blätter der Fassung mit Kinderdatei: Hörbuch in 3 Runden, Würfellesen, Blitzlesen, Treppen, Artikel,
   Rückschau, Stufenwahl, Protokoll. Ideen aus dem Material zum Bremer Leseband. bauen_leseband.py setzt die Datei
   vor kinderdatei.js in die Engine ein, sie nutzt deren Silben, Vorlesen und Blätter.
   CONFIG: artikel: ['der Bie·nen·stock, die Bie·nen·stö·cke', ...], worttreppen: ['Stock, Bie·nen·stock', ...],
   satztreppen: ['Die Biene | fliegt | zu den Blüten.', ...] */
const pListe = x => Array.isArray(x) ? x.map(String).filter(Boolean) : [];
const pTeilen = (t, z) => t.split(z).map(x => x.trim()).filter(Boolean);
const PX = {
  treppeWort: pListe(C.worttreppen).map(t => pTeilen(t, ',')), treppeSatz: pListe(C.satztreppen).map(t => pTeilen(t, '|')),
  artikel: pListe(C.artikel).map(t => { const [ez, mz] = pTeilen(t, ','), i = ez.indexOf(' '); return [ez.slice(0, i), ez.slice(i + 1), mz ? mz.slice(mz.indexOf(' ') + 1) : '']; }) };
const PK_HOER = ['Lesen mit Hörbuch', '#f7d3e3', ['Setze die Kopfhörer auf. Lege den Finger unter das erste Wort.', 'Zähle: 3, 2, 1. Dann beginnt die Stimme.', 'Beim ersten Mal: Hör zu und lies still mit.', 'Beim zweiten Mal: Lies halblaut mit. Bleib bei der Stimme.', 'Beim dritten Mal: Lies noch einmal halblaut mit. Sprich so wie die Stimme.', 'Du hast ein Wort verpasst? Steig beim nächsten Wort wieder ein.', 'Behalte die Kopfhörer auf, bis der Text zu Ende ist.']];
const PK_WUERFEL = ['Würfellesen', '#d7f0d2', ['Lies den ganzen Text einmal still.', 'Klärt zusammen schwierige Wörter.', 'Würfelt der Reihe nach. ICH: Du liest vor. DU: Du suchst ein Kind aus. Es liest vor. WIR: Ihr lest alle zusammen halblaut.', 'In der ersten Runde ist Abschnitt 1 dran.', 'Danach gilt immer: Wiederhole zuerst den vorigen Abschnitt. Lies dann den neuen.', 'Alle anderen lesen leise mit dem Finger mit und helfen.', 'Zum Schluss lest ihr alle zusammen halblaut den ganzen Text.']];
const PL = [
  ['p-hoer', 'Hörbuch'], ['p-wuerfel', 'Würfellesen'], ['p-blitz', 'Blitzlesen'], ['p-treppe', 'Treppen'], ['p-artikel', 'Artikel'], ['p-rueck', 'Rückschau'], ['p-stufe', 'Stufenwahl'], ['p-prot', 'Protokoll'] ];
PL.forEach(x => { BLAETTER.push({ id: x[0], knopf: x[1], extra: true }); ST.silben[x[0]] = true; });
const pBlatt = id => BLAETTER.find(b => b.id === id);
pBlatt('p-hoer').stufe = mitte;
const pS = t => ST.silben.proto === false ? esc(ohnePunkte(t)) : silbenHtml(t);
const pKnopf = (was, text, an, zusatz) => '<button data-p="' + was + '" class="' + (an ? 'an ' : '') + (zusatz || '') + '">' + text + '</button>';
const pStufen = (akt, was) => '<span class="p-gruppe">' + da.map(s => pKnopf(was + ':' + s.key, s.zeichen, s.key === akt.key)).join('') + '</span>';
/* Ein Wort oder einen Satz einmal vorsprechen */
function pSag(t){ hoerStopp(); const text = ohnePunkte(t), b = bruecke();
  if(b){ try{ b.sprechen(text, { sprache: 'de-DE', tempo: .75, beiWort: () => {}, ende: () => {} }); return; }catch(e){} }
  if(!('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(text), st = besteStimme(); if(st){ u.voice = st; u.lang = st.lang; } else u.lang = 'de-DE'; u.rate = .75; speechSynthesis.speak(u); }

const PB = {};

/* ---------- 1 Hörbuch in drei Runden ---------- */
const PH = { runde: 0, laeuft: false, ende: false, zahl: 0, lauf: 0, text: '' };
const PH_R = [['Hör zu', 'Lies still mit. Zeige mit dem Finger mit.'], ['Lies mit', 'Lies halblaut mit. Bleib bei der Stimme.'], ['Lies betont mit', 'Lies noch einmal halblaut mit. Sprich so wie die Stimme.']];
PB['p-hoer'] = () => { const s = pBlatt('p-hoer').stufe, r = Math.min(PH.runde, 2), fertig = PH.runde > 2;
  return kopf('Lesen mit Hörbuch · ' + s.name, s)
    + '<div class="p-steuer nurschirm"><div class="p-zeile">' + PH_R.map((x, i) => pKnopf('hrunde:' + i, (i + 1) + '. ' + x[0], !fertig && i === r, i < PH.runde ? 'war' : '')).join('') + '<span class="p-luft"></span>' + '</div>'
    + '<div class="p-auftrag" id="ph-text">' + (PH.text || (fertig ? 'Geschafft! Du hast den Text drei Mal gelesen.' : PH_R[r][1])) + '</div>'
    + '<div class="p-zeile mitte">' + pKnopf('hstart', PH.laeuft ? 'Stopp' : fertig ? 'Noch einmal von vorn' : 'Runde ' + (r + 1) + ' starten', false, 'haupt') + pKnopf('htempo', 'Tempo: ' + TEMPI[HOER.tempo][0]) + '</div></div>'
    + '<div class="textfeld" data-stufe="' + s.key + '"' + (r === 2 && s === mitte && C.betonung ? ' data-betonung="1"' : '') + '></div>'; };
function pHoerNeu(){ if(ST.blatt === 'p-hoer') zeigen('p-hoer'); }
function pZaehlen(lauf){ let e = $('#p-zahl'); if(e) e.remove(); if(lauf !== PH.lauf || ST.blatt !== 'p-hoer') return;
  if(PH.zahl <= 0){ hoerStart(); return; }
  e = document.createElement('div'); e.id = 'p-zahl'; e.textContent = PH.zahl; document.body.appendChild(e); PH.zahl--; setTimeout(() => pZaehlen(lauf), 900); }
function pHoerStart(){ if(PH.laeuft){ PH.laeuft = false; PH.lauf++; const e = $('#p-zahl'); if(e) e.remove(); pHoerNeu(); return; }
  if(PH.runde > 2) PH.runde = 0; PH.text = ''; pHoerNeu(); PH.laeuft = true; PH.ende = false; PH.zahl = 3; PH.lauf++;
  document.querySelector('#b-p-hoer [data-p=hstart]').textContent = 'Stopp';
  /* Safari erlaubt Sprache nach dem Zählen nur, wenn schon beim Tippen gesprochen wurde */
  if(!bruecke() && 'speechSynthesis' in window){ const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
  const f = $('#b-p-hoer .p-steuer'); window.scrollTo({ top: f.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  pZaehlen(PH.lauf); }
/* Die Engine ruft das nach jedem Anhalten auf */
function pHoerStand(){ if(!PH.laeuft || HOER.an || PH.zahl > 0 || $('#p-zahl')) return;
  if($('#lb-hoer').textContent === 'Vorlesen geht hier nicht') PH.text = 'Dieses Gerät kann hier nicht vorlesen.';
  else if(PH.ende) PH.runde++;
  PH.laeuft = PH.ende = false; pHoerNeu(); }

/* ---------- 2 Würfellesen ---------- */
const PW = { stufe: mitte, kinder: 4, art: 'vorig', runde: 0, seite: -1, rollt: false };
/* Text in so viele Abschnitte teilen, wie Kinder in der Gruppe sind; geteilt wird nur am Satzende */
function pwTeile(){ const abs = C[PW.stufe.key]; if(abs.length === PW.kinder) return abs.map(a => zerlegen(a).map(w => w.t).join(' '));
  const saetze = messen(abs).saetzeListe.map(s => s.map(w => w.t).join(' ')), n = s => s.split(' ').length, alle = saetze.reduce((a, s) => a + n(s), 0), out = Array.from({ length: PW.kinder }, () => []); let summe = 0;
  saetze.forEach(s => { out[Math.min(PW.kinder - 1, Math.floor((summe + n(s) / 2) / alle * PW.kinder))].push(s); summe += n(s); });
  return out.map(x => x.join(' ')); }
/* Auftrag passend zu ICH (du), DU (das ausgesuchte Kind) und WIR (ihr) */
const pwSatz = (seite, erster, einer) => { const blau = einer ? 'den blauen Abschnitt' : 'die blauen Abschnitte';
  if(erster) return ['Lies den gelben Abschnitt.', 'Das Kind liest den gelben Abschnitt.', 'Lest den gelben Abschnitt.'][seite];
  return ['Wiederhole zuerst ' + blau + '. Lies dann den gelben.', 'Das Kind wiederholt zuerst ' + blau + '. Dann liest es den gelben.', 'Wiederholt zuerst ' + blau + '. Lest dann den gelben.'][seite]; };
PB['p-wuerfel'] = () => { const t = pwTeile(), n = t.length, r = PW.runde, schluss = r > n, w = PW.seite < 0 || !r ? null : LZ_SEITEN[PW.seite], alt = PW.art === 'vorig';
  const wdh = i => !schluss && !PW.rollt && r > 1 && (alt ? i === r - 2 : i < r - 1), neu = i => !schluss && !PW.rollt && r > 0 && i === r - 1;
  const was = !r ? 'Lest den Text erst einmal still. Klärt schwierige Wörter. Dann würfelt das erste Kind.' : schluss ? 'Lest alle zusammen halblaut den ganzen Text.' : PW.rollt ? ' ' : pwSatz(PW.seite, r === 1, alt || r === 2);
  const wer = !r ? 'Los geht es' : schluss ? 'Zum Schluss' : PW.rollt ? ' ' : LW_TEXT[PW.seite];
  return kopf('Würfellesen · ' + PW.stufe.name, PW.stufe)
    + '<div class="p-steuer nurschirm"><div class="p-zeile">' + (window.LB_KINDER ? '' : '<span class="p-gruppe">' + pKnopf('wart:vorig', 'Vorigen Abschnitt wiederholen', alt) + pKnopf('wart:vorn', 'Von vorn', !alt) + '</span>') + '<span class="p-luft"></span><span class="p-gruppe">' + [3, 4, 5].map(k => pKnopf('wkinder:' + k, k + (k === PW.kinder ? ' Kinder' : ''), k === PW.kinder)).join('') + '</span>' + '</div>'
    + '<div class="p-wurf"><button data-p="wlos" class="p-wuerfel' + (PW.rollt ? ' rollt' : '') + '" style="background:' + (w ? w[1] : '#fffdf6') + '">' + (schluss ? 'WIR' : w ? w[0] : '?') + '</button><div><div class="p-wer">' + wer + '</div><div class="p-was">' + was + '</div>' + pKnopf('wlos', !r ? 'Würfeln' : schluss ? 'Neues Spiel' : r < n ? 'Nächstes Kind würfelt' : 'Alles gelesen', false, 'haupt') + '</div></div></div>'
    + '<div class="p-text" style="font-size:' + (pt(PW.stufe) * .95) + 'pt">' + t.map((x, i) => '<div class="p-abs' + (neu(i) ? ' neu' : wdh(i) ? ' wdh' : schluss ? ' alle' : '') + '"><span class="p-nr">' + (i + 1) + '</span><span>' + pS(x) + '</span></div>').join('') + '</div>'; };
function pwLos(){ if(PW.rollt) return; const n = pwTeile().length; if(PW.runde > n){ PW.runde = 0; PW.seite = -1; pMal(); return; }
  PW.runde++; if(PW.runde > n){ pMal(); return; } PW.rollt = true; let k = 0;
  const dreh = () => { k++; PW.seite = k < 7 ? (PW.seite + 1) % 3 : Math.floor(Math.random() * 3); if(k >= 7) PW.rollt = false; if(ST.blatt !== 'p-wuerfel'){ PW.rollt = false; return; } pMal(); if(PW.rollt) setTimeout(dreh, 60 + k * 14); }; dreh(); const f = $('#b-p-wuerfel .p-steuer'); window.scrollTo({ top: f.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' }); }

/* ---------- 3 Blitzlesen ---------- */
const PZ = { liste: [], phase: 'bereit', ende: 0, takt: 0, falsch: {}, erg: [], dauer: 60 };
function pzMischen(){ const out = []; for(let r = 0; r < 10; r++){ let m; do{ m = aufwaermen.slice().sort(() => Math.random() - .5); } while(out.length && m.length > 1 && m[0] === out[out.length - 1]); m.forEach(x => out.push(x)); } PZ.liste = out.slice(0, 100); }
const pzRest = () => Math.max(0, Math.ceil((PZ.ende - Date.now()) / 1000));
PB['p-blitz'] = () => { if(!PZ.liste.length) pzMischen(); const e = PZ.erg, d = e.length > 1 ? e[1].n - e[0].n : 0, oft = PZ.phase === 'fertig' ? e[e.length - 1].falsch : [];
  const text = PZ.phase === 'bereit' ? 'Lies die Wörter von links nach rechts, so weit du kommst. Dein Partnerkind tippt auf Wörter, die nicht stimmen.' : PZ.phase === 'laeuft' ? 'Lies!' : PZ.phase === 'letztes' ? 'Die Zeit ist um. Tippe auf das letzte Wort, das du gelesen hast.'
    : e.length < 2 ? e[0].n + ' Wörter richtig! Lest die gelben Wörter noch einmal in Ruhe. Dann kommt die 2. Runde.' : d > 0 ? 'Toll! ' + d + (d === 1 ? ' Wort' : ' Wörter') + ' mehr als beim 1. Mal.' : d === 0 ? 'Genauso viele Wörter wie beim 1. Mal.' : 'Heute war die 1. Runde deine beste. Gut geübt!';
  return kopf('Blitzlesen · Wie viele Wörter lese ich in 1 Minute?')
    + '<div class="p-steuer fest nurschirm"><div class="p-zeile"><span class="p-uhr" id="pz-uhr">' + (PZ.phase === 'laeuft' ? pzRest() : PZ.phase === 'letztes' ? 0 : PZ.dauer) + '</span><div class="p-auftrag links">' + text + (oft.length ? '<div class="p-ueben">' + oft.map(x => '<button data-p="sag:' + esc(x) + '">' + pS(x) + '</button>').join('') + '</div>' : '') + '</div></div>'
    + '<div class="p-zeile">' + (PZ.phase === 'bereit' ? pKnopf('zstart', '1. Runde starten', false, 'haupt') : PZ.phase === 'fertig' ? (e.length < 2 ? pKnopf('zstart', '2. Runde starten', false, 'haupt') : pKnopf('zneu', 'Neue Liste', false, 'haupt')) : PZ.phase === 'laeuft' ? pKnopf('zab', 'Abbrechen') : '')
    + e.map((x, i) => '<span class="p-erg">' + (i + 1) + '. Mal: <b>' + x.n + '</b></span>').join('') + '</div></div>'
    + '<div class="p-blitz">' + PZ.liste.map((w, i) => '<button data-p="zwort:' + i + '" class="' + (PZ.falsch[i] ? 'falsch' : '') + '">' + pS(w) + '</button>' + (i % 4 === 3 ? '<i>' + (i + 1) + '</i>' : '')).join('') + '</div><div class="minute">1. Mal: ______ Wörter &nbsp;&nbsp; 2. Mal: ______ Wörter</div>'; };
function pzStart(){ PZ.phase = 'laeuft'; PZ.falsch = {}; PZ.ende = Date.now() + PZ.dauer * 1000; clearInterval(PZ.takt); pMal();
  PZ.takt = setInterval(() => { if(ST.blatt !== 'p-blitz' || PZ.phase !== 'laeuft'){ clearInterval(PZ.takt); if(PZ.phase === 'laeuft') PZ.phase = PZ.erg.length ? 'fertig' : 'bereit'; return; }
    const u = $('#pz-uhr'); if(u) u.textContent = pzRest(); if(pzRest() <= 0){ clearInterval(PZ.takt); PZ.phase = 'letztes'; lzGong(true); pMal(); } }, 200); lzTonAn(); }
function pzWort(i){ if(PZ.phase === 'laeuft'){ PZ.falsch[i] = !PZ.falsch[i]; const b = document.querySelector('#b-p-blitz [data-p="zwort:' + i + '"]'); b.classList.toggle('falsch', PZ.falsch[i]); return; }
  if(PZ.phase !== 'letztes'){ pSag(PZ.liste[i]); return; }
  const f = Object.keys(PZ.falsch).filter(k => PZ.falsch[k] && +k <= i); PZ.erg.push({ n: i + 1 - f.length, falsch: f.map(k => PZ.liste[k]).filter((x, k, a) => a.indexOf(x) === k) }); PZ.phase = 'fertig'; pMal(); window.scrollTo(0, 0); }

/* ---------- 4 Treppen ---------- */
const PT = { satz: false, n: 0 };
const ptReihen = satz => satz ? PX.treppeSatz.map(r => r.map((x, i) => r.slice(0, i + 1))) : PX.treppeWort.map(r => r.map(x => [x]));
const ptBild = (satz, n) => { let nr = 0; return '<div class="p-treppen' + (satz ? ' satz' : '') + '">' + ptReihen(satz).map(r => '<div class="p-treppe">' + r.map((x, i) => { nr++; const zu = n && nr > n; return '<button data-p="sag:' + esc(x.join(' ')) + '" class="' + (zu ? 'zu' : nr === n ? 'neu' : '') + '">' + x.map((s, k) => satz && k === i && i ? '<u>' + pS(s) + '</u>' : pS(s)).join(' ') + '</button>'; }).join('') + '</div>').join('') + '</div>'; };
PB['p-treppe'] = () => { const alle = ptReihen(PT.satz).reduce((a, r) => a + r.length, 0);
  return kopf('Treppen: Wörter und Sätze wachsen auf jeder Stufe')
    + '<div class="p-steuer fest nurschirm"><div class="p-zeile"><span class="p-gruppe">' + pKnopf('tart:0', 'Wörter', !PT.satz) + pKnopf('tart:1', 'Sätze', PT.satz) + '</span><span class="p-luft"></span>' + pKnopf('talle', 'Alles zeigen', !PT.n) + pKnopf('tnext', !PT.n ? 'Stufe für Stufe' : PT.n < alle ? 'Nächste Stufe' : 'Von vorn', false, 'haupt') + '</div><div class="p-klein">Eine Stufe antippen: Das Gerät liest sie vor.</div></div>'
    + ptBild(PT.satz, PT.n) + '<div class="nurdruck">' + ptBild(!PT.satz, 0) + '</div>'; };

/* ---------- 5 Artikel ---------- */
const PA = { raten: false, auf: {} };
PB['p-artikel'] = () => kopf('Aufwärmwörter mit Artikel und Mehrzahl')
  + '<div class="p-steuer nurschirm"><div class="p-zeile">' + pKnopf('araten', PA.raten ? 'Artikel zeigen' : 'Artikel verdecken und raten', PA.raten) + '<span class="p-klein">Ein Wort antippen: Das Gerät liest es mit Artikel vor.</span></div></div>'
  + '<table class="p-art"><tbody>' + PX.artikel.map((x, i) => { const zu = PA.raten && !PA.auf[i]; return '<tr><td><button data-p="aauf:' + i + '" class="p-a ' + (zu ? 'zu' : x[0]) + '">' + (zu ? '?' : x[0]) + '</button></td><td><button data-p="asag:' + i + '">' + pS(x[1]) + '</button></td><td class="mz">' + (x[2] ? '<button data-p="sag:die ' + x[2] + '">die ' + pS(x[2]) + '</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table>';

/* ---------- 6 Rückschau ---------- */
const PR = {};
PB['p-rueck'] = () => { const f = (k, i, inh) => '<button data-p="rkreis:' + k + '-' + i + '" class="' + (PR[k] === i ? 'an' : '') + '">' + inh + '</button>', stern = '<svg class="p-stern" viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
  const zeile = (k, t) => '<tr><td>' + pS(t) + '</td><td>' + [0, 1, 2].map(i => f(k, i, lzGesicht(i))).join('') + '</td></tr>';
  const sterne = (k, t) => '<tr><td>' + pS(t) + '</td><td>' + [0, 1, 2].map(i => '<button data-p="rkreis:' + k + '-' + i + '" class="st' + (PR[k] >= i ? ' an' : '') + '">' + stern + '</button>').join('') + '</td></tr>';
  return kopf('Meine Rückschau &nbsp; Datum: ______________')
    + '<div class="p-kasten"><h3 style="background:#fde2a8">' + pS('So habe ich heute gelesen') + '</h3><table class="p-rueck"><tbody>' + zeile('a', 'Ich habe laut und deutlich gelesen.') + zeile('b', 'Ich habe Pausen gemacht.') + zeile('c', 'Ich habe Fehler selbst gemerkt.') + zeile('d', 'Ich habe den Text verstanden.') + '</tbody></table>'
    + '<div class="p-wahl">' + pS('Der Text war für mich') + ' ' + ['leicht', 'genau richtig', 'schwer'].map((x, i) => f('e', i, pS(x))).join('') + '</div><div class="p-linie">' + pS('Weil:') + '</div></div>'
    + (!hat('tandem') ? '' : '<div class="p-kasten"><h3 style="background:#cfe6ff">' + pS('So gut war unser Tandem') + '</h3><table class="p-rueck"><tbody>' + sterne('f', 'Wir haben im gleichen Tempo gelesen.') + sterne('g', 'Wir haben uns freundlich geholfen.') + sterne('h', 'Wir haben gesagt, was gut klappt.') + sterne('i', 'Wir sind beim Text geblieben.') + '</tbody></table><div class="p-linie">' + pS('Das üben wir morgen:') + '</div></div>'); };

/* ---------- 7 Stufenwahl ---------- */
const PV = { stufe: mitte, falsch: {}, letztes: -1, setzen: false };
PB['p-stufe'] = () => { let gi = 0; const abs = C[PV.stufe.key].map(a => zerlegen(a).map(w => ({ t: w.t, i: zaehlt(w) ? gi++ : -1 }))), n = PV.letztes < 0 ? gi : PV.letztes + 1, f = Object.keys(PV.falsch).filter(k => PV.falsch[k] && +k < n).length, q = Math.floor(100 * (n - f) / n), nr = da.indexOf(PV.stufe);
  const beg = PV.letztes >= 0 || f > 0, stufe = q < 90 ? 0 : q < 96 ? 1 : 2;
  const rat = ['Noch zu schwer zum selbstständigen Lesen. ' + (nr > 0 ? 'Versuchen Sie ' + da[nr - 1].name + '.' : 'Lesen Sie diesen Text zuerst gemeinsam: Echolesen oder Chorlesen.'), 'Passt gut zum Üben mit Hilfe: Tandem, Chorlesen oder Hörbuch.', 'Das Kind liest diesen Text sicher allein. ' + (nr < da.length - 1 ? da[nr + 1].name + ' wäre einen Versuch wert.' : 'Hier darf es um Betonung und Ausdruck gehen.')];
  return kopf('Welche Stufe passt? · Für die Lehrkraft')
    + '<div class="p-steuer fest nurschirm"><div class="p-zeile">' + pStufen(PV.stufe, 'vstufe') + pKnopf('vende', PV.setzen ? 'Jetzt letztes Wort antippen' : 'Letztes Wort festlegen', PV.setzen) + pKnopf('vneu', 'Neues Kind') + '</div>'
    + '<div class="p-urteil u' + (beg ? stufe : 9) + '">' + (beg ? '<b>' + q + ' % richtig</b><span>' + (n - f) + ' von ' + n + ' Wörtern. ' + rat[stufe] + (n < 50 ? ' Lassen Sie das Kind noch etwas weiterlesen, 50 Wörter sollten es mindestens sein.' : '') + '</span>' : '<span>Das Kind liest laut vor. Tippen Sie auf jedes Wort, das nicht stimmt. Hört es vorher auf, legen Sie das letzte Wort fest.</span>') + '</div></div>'
    + '<div class="p-text p-tipp" style="font-size:' + pt(PV.stufe) + 'pt">' + abs.map(a => '<p>' + a.map(w => w.i < 0 ? esc(w.t) : '<button data-p="vwort:' + w.i + '" class="' + (PV.falsch[w.i] && w.i < n ? 'falsch' : '') + (w.i >= n ? ' weg' : '') + (w.i === PV.letztes ? ' letztes' : '') + '">' + esc(w.t) + '</button>').join(' ') + '</p>').join('') + '</div>'
    + '<table class="p-werte"><tbody><tr><th>unter 90 %</th><td>zu schwer, leichtere Stufe oder gemeinsam lesen</td></tr><tr><th>90 bis 95 %</th><td>gut zum Üben mit Hilfe</td></tr><tr><th>ab 96 %</th><td>liest das Kind allein</td></tr></tbody></table><p class="klein">Das ist eine Orientierung für die Auswahl des Textes. Es ersetzt nicht die Lesediagnose der Schule.</p>'; };

/* ---------- 8 Protokoll ---------- */
PB['p-prot'] = () => { const tag = plan().map(t => t.slice().sort((a, b) => b[1] - a[1])[0][0].split(':')[0].split(',')[0].split(' Satz')[0]);
  return kopf('Leseband-Protokoll')
    + '<div class="p-felder">Klasse: __________ &nbsp;&nbsp; Kalenderwoche: ________ &nbsp;&nbsp; Uhrzeit: ____________</div><table class="p-prot"><thead><tr><th style="width:24mm">Tag</th><th style="width:38mm">Verfahren</th><th style="width:26mm">Gelesen bis Zeile</th><th>Das lief gut, das ist noch offen</th><th style="width:17mm">Kürzel</th></tr></thead><tbody>'
    + LZ_TAGE.map((t, i) => '<tr><td><b>' + t + '</b></td><td>' + esc(tag[i]) + '</td><td></td><td></td><td></td></tr>').join('') + '</tbody></table>'
    + '<div class="p-merk"><b>Für die Vertretung</b><ol><li>Die Lesezeit dauert ' + minuten + ' Minuten. Der Ablauf steht im Wochenplan.</li><li>Die Kinder kennen das Verfahren. Eine Karte mit dem Ablauf liegt bei den Texten.</li><li>Tragen Sie am Ende ein, bis wohin die Klasse gekommen ist.</li></ol><div class="p-linie">Hier liegen Texte und Karten:</div><div class="p-linie">Wer liest mit wem? Die Liste liegt:</div></div>'; };

/* ---------- Bedienung ---------- */
/* Neu zeichnen, ohne dass die Seite springt */
function pMal(){ const y = window.scrollY; zeigen(ST.blatt); if(Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); }
const PTUN = {
  zu: x => { zeigen(x); window.scrollTo(0, 0); }, sag: x => pSag(x),
  hrunde: x => { PH.laeuft = false; PH.lauf++; PH.runde = +x; PH.text = ''; pMal(); }, hstart: pHoerStart, htempo: () => { $('#lb-tempo').click(); const k = document.querySelector('[data-p=htempo]'); if(k) k.textContent = 'Tempo: ' + TEMPI[HOER.tempo][0]; },
  wart: x => { PW.art = x; pWuerfelKarte(); PW.runde = 0; PW.seite = -1; pMal(); }, wkinder: x => { PW.kinder = +x; PW.runde = 0; PW.seite = -1; pMal(); }, wlos: pwLos,
  zstart: pzStart, zab: () => { clearInterval(PZ.takt); PZ.phase = PZ.erg.length ? 'fertig' : 'bereit'; PZ.falsch = {}; pMal(); }, zneu: () => { PZ.erg = []; PZ.falsch = {}; PZ.phase = 'bereit'; pzMischen(); pMal(); }, zwort: x => pzWort(+x),
  tart: x => { PT.satz = x === '1'; PT.n = 0; pMal(); }, talle: () => { PT.n = 0; pMal(); }, tnext: () => { const alle = (PT.satz ? PX.treppeSatz : PX.treppeWort).reduce((a, r) => a + r.length, 0); PT.n = PT.n >= alle ? 1 : PT.n + 1; pMal(); const e = document.querySelector('.p-treppen .neu'); if(e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
  araten: () => { PA.raten = !PA.raten; PA.auf = {}; pMal(); }, aauf: x => { if(PA.raten && !PA.auf[x]){ PA.auf[x] = true; pMal(); } pSag(PX.artikel[x][0] + ' ' + PX.artikel[x][1]); }, asag: x => { if(PA.raten && !PA.auf[x]) pSag(PX.artikel[x][1]); else pSag(PX.artikel[x][0] + ' ' + PX.artikel[x][1]); },
  rkreis: x => { const t = x.split('-'); PR[t[0]] = PR[t[0]] === +t[1] ? undefined : +t[1]; pMal(); },
  vstufe: x => { PV.stufe = da.find(s => s.key === x); PV.falsch = {}; PV.letztes = -1; PV.setzen = false; pMal(); }, vende: () => { PV.setzen = !PV.setzen; pMal(); }, vneu: () => { PV.falsch = {}; PV.letztes = -1; PV.setzen = false; pMal(); },
  vwort: x => { if(PV.setzen){ PV.letztes = +x; PV.setzen = false; } else PV.falsch[x] = !PV.falsch[x]; pMal(); } };
document.addEventListener('click', e => { const k = e.target.closest('[data-p]'); if(!k) return; const s = k.dataset.p, i = s.indexOf(':'); PTUN[i < 0 ? s : s.slice(0, i)](i < 0 ? '' : s.slice(i + 1)); });
/* Der Assistent schreibt eine Datei, daraus entsteht per Knopf die Datei für Kinder. Läuft hinter blaetter.js.
   window.LB_KINDER steht nur in der Kinderdatei. */
const KIND = window.LB_KINDER || null;
const PG = {
  lehrkraft: [['lehrkraft', 'Wochenplan'], ['p-stufe', 'Stufenwahl'], ['p-prot', 'Protokoll']],
  aufwaermen: [['aufwaermen', 'Wörter']].concat(PX.artikel.length ? [['p-artikel', 'Artikel']] : [], PX.treppeWort.length || PX.treppeSatz.length ? [['p-treppe', 'Treppen']] : [], aufwaermen.length > 3 ? [['p-blitz', 'Blitzlesen']] : []) };
/* Blätter, die es in dieser Datei nicht gibt, ganz weglassen */
const pWeg = id => { const i = BLAETTER.findIndex(b => b.id === id); if(i >= 0) BLAETTER.splice(i, 1); };
if(!PX.artikel.length) pWeg('p-artikel'); if(!PX.treppeWort.length && !PX.treppeSatz.length) pWeg('p-treppe');
if(KIND) ['lehrkraft', 'p-stufe', 'p-prot'].forEach(pWeg);
/* unter = steht in der zweiten Zeile, wird aber bei Alle Blätter mitgedruckt */
['p-artikel', 'p-treppe', 'p-prot'].forEach(id => { const b = pBlatt(id); if(b){ b.extra = false; b.unter = true; } });
if(KIND && KIND.wuerfel) PW.art = KIND.wuerfel;
const P_TEXT = ['p-hoer', 'p-wuerfel'];
/* Zu welchem Knopf der Leiste gehört ein Blatt? */
function pGruppe(id){ if(P_TEXT.indexOf(id) >= 0) return pBlatt('p-hoer').stufe.key; const g = Object.keys(PG).find(k => PG[k].some(x => x[0] === id)); return g || id; }
/* Wer beim Hörbuch oder Würfellesen eine andere Stufe antippt, bleibt dort */
function pReiter(id){ const st = da.find(s => s.key === id); if(st) pStufeSetzen(st); zeigen(st && P_TEXT.indexOf(ST.blatt) >= 0 ? ST.blatt : id); }
function pStufeSetzen(st){ if(pBlatt('p-hoer').stufe === st) return; pBlatt('p-hoer').stufe = st; PW.stufe = st; PH.laeuft = false; PH.lauf++; PH.runde = 0; PH.text = ''; PW.runde = 0; PW.seite = -1; }
function pLeiste(){ document.body.classList.add('zwei'); document.body.classList.toggle('kinder', !!KIND); const n = document.createElement('nav'); n.className = 'p-leiste unter'; $('.leiste').after(n);
  try{ const q = new URLSearchParams(location.search).get('blatt'); if(q && pBlatt(q)) ST.blatt = q; }catch(e){} }
function pStand(id){ if(id !== 'p-hoer' && PH.laeuft){ PH.laeuft = false; PH.lauf++; } const z = $('#p-zahl'); if(z && id !== 'p-hoer') z.remove();
  const st = da.find(s => s.key === id); if(st) pStufeSetzen(st);
  const text = st || P_TEXT.indexOf(id) >= 0, akt = text ? pBlatt('p-hoer').stufe.key : '', g = PG[pGruppe(id)];
  const liste = text ? [[akt, 'Text']].concat(hat('hoerbuch') ? [['p-hoer', 'Hörbuch in 3 Runden']] : [], hat('wuerfel') || id === 'p-wuerfel' ? [['p-wuerfel', 'Würfellesen']] : []) : g && g.length > 1 ? g : [];
  const n = $('.p-leiste'); n.style.display = liste.length > 1 ? '' : 'none';
  n.innerHTML = liste.map(x => '<button data-p="zu:' + x[0] + '" class="' + (x[0] === id ? 'an' : '') + '">' + x[1] + '</button>').join('') + (!KIND && pGruppe(id) === 'lehrkraft' ? '<button data-p="kind" class="p-kind">Datei für Kinder</button>' : '');
  document.documentElement.style.setProperty('--lh', ($('.leiste').offsetHeight || 62) + 'px'); }

/* Karten, Anleitungen und Wochenplan passend zu den neuen Abläufen */
LZ_KARTEN.hoerbuch = [PK_HOER]; const PK_VORN = LZ_KARTEN.wuerfel;
function pWuerfelKarte(){ LZ_KARTEN.wuerfel = PW.art === 'vorig' ? [PK_WUERFEL] : PK_VORN; }
pWuerfelKarte();
/* Aufwärmen am 2. bis 4. Tag im Wochenplan: jeden Tag anders, je nachdem, was im CONFIG steht */
function pAufwaermen(d){ const a = PG.aufwaermen.map(x => x[0]), t = [a.indexOf('p-artikel') >= 0 ? 'Aufwärmwörter mit Artikel' : '', a.indexOf('p-treppe') >= 0 ? 'Wörter und Sätze auf Treppen' : '', a.indexOf('p-blitz') >= 0 ? 'Blitzlesen, zwei Runden' : ''][d]; return t ? [t, 3] : ['Aufwärmwörter', 2]; }
METHODE.wuerfel[1] = 'Gruppen mit 3 bis 5 Kindern, am besten gemischt: zum Beispiel 2 Kinder, die schon sicher lesen, und 2, die noch üben. Alle haben denselben Text. Er ist in so viele Abschnitte geteilt, wie Kinder in der Gruppe sind. Zuerst lesen alle still und klären schwierige Wörter. Dann wird gewürfelt. Ich: Ich lese vor. Du: Ich bestimme, wer vorliest. Wir: Alle lesen gemeinsam halblaut. Vor jedem neuen Abschnitt wird der vorige wiederholt. Zum Schluss lesen alle halblaut den ganzen Text. Üben Kinder mit ähnlichem Lesestand zusammen, passt auch die Einstellung Von vorn: Dann beginnt jede Runde am Textanfang.';
METHODE.hoerbuch[1] = METHODE.hoerbuch[1].split('Danach lesen sie denselben Absatz halblaut nach.').join('In der zweiten Runde lesen sie gleichzeitig mit der Stimme halblaut mit, in der dritten noch einmal und achten auf die Betonung.').split('auf Vorlesen tippen.').join('auf Hörbuch in 3 Runden tippen.');
/* Welches Blatt gehört zu einem Schritt der Lesezeit? */
function pZiel(t){ const gibt = id => !!pBlatt(id); if(t.indexOf('mit Artikel') > 0 && gibt('p-artikel')) return 'p-artikel'; if(t.indexOf('Treppen') > 0 && gibt('p-treppe')) return 'p-treppe'; if(t.indexOf('Blitzlesen') === 0 && gibt('p-blitz')) return 'p-blitz';
  if(t.indexOf('Kurzer Abschluss') === 0) return 'p-rueck'; if(t.indexOf('Würfellesen') === 0) return 'p-wuerfel'; if(t.indexOf('Lesen mit Hörbuch') === 0) return 'p-hoer'; return ''; }

/* ---------- Datei für Kinder ---------- */
/* Antworten aus dem CONFIG entfernen: nach jedem Feld antwort den Text zwischen den Anführungszeichen löschen */
function ohneAntworten(q){ const a = q.indexOf('const CONFIG'), e = q.indexOf('</' + 'script>', a); if(a < 0 || e < 0) return q;
  let c = q.slice(a, e), i = 0; const feld = 'antwort';
  while((i = c.indexOf(feld, i)) >= 0){ let k = i + feld.length; if(c[k] === '"' || c[k] === "'") k++; while(c[k] === ' ') k++;
    if(c[k] !== ':'){ i = k; continue; } k++; while(c[k] === ' ' || c.charCodeAt(k) === 10) k++;
    const z = c[k], ende = c.indexOf(z, k + 1); if(ende < 0 || '`"'.indexOf(z) < 0 && z !== "'"){ i = k; continue; }
    c = c.slice(0, k + 1) + c.slice(ende); i = k + 2; }
  return q.slice(0, a) + c + q.slice(e); }
function kinderHtml(){ const schnitt = (q, A, E) => { const a = q.indexOf(A), e = q.indexOf(E); return a >= 0 && e > a ? q.slice(0, a) + q.slice(e + E.length) : q; };
  let q = schnitt(QUELLE, '<!--LB-TON-->', '<!--/LB-TON-->'); q = ohneAntworten(q);
  const daten = {}; Object.keys(TON).forEach(k => { if(TON[k] && TON[k].some(Boolean)) daten[k] = { s: TON[k] }; });
  const zu = '</' + 'script>', block = '<script>window.LB_KINDER=' + JSON.stringify({ wuerfel: PW.art }) + ';' + zu + (Object.keys(daten).length ? '<!--LB-TON--><script>window.LB_TON=' + JSON.stringify(daten) + ';' + zu + '<!--/LB-TON-->' : ''), i = q.indexOf('<body>');
  return q.slice(0, i + 6) + block + q.slice(i + 6); }
const kindName = () => dateiName() + ' für Kinder.html';
function kindFenster(){ hoerStopp(); const alt = $('#p-kd'); if(alt) alt.remove(); const el = document.createElement('div'); el.id = 'p-kd'; const st = da.filter(s => TON[s.key] && TON[s.key].some(Boolean)).map(s => s.zeichen);
  el.innerHTML = '<div class="kd"><h2>Datei für Kinder</h2><p>Aus dieser Datei entsteht eine zweite nur für die Kinder.</p><div class="kd-zwei"><div><b>Das ist drin</b><ul><li>alle Texte, Aufwärmwörter' + (theater.length ? ', Theater' : '') + (fragen.length ? ', Fragen' : '') + '</li><li>Vorlesen' + (hat('hoerbuch') ? ', Hörbuch' : '') + ', Zeilenfokus, Würfel, Karten</li><li>' + (st.length ? 'Ihre Stimme bei ' + st.join(' und ') : 'die Stimme des Geräts, Sie haben noch nichts eingesprochen') + '</li></ul></div><div><b>Das bleibt bei Ihnen</b><ul><li>Lösungen zu den Fragen</li><li>Wochenplan, Stufenwahl, Protokoll</li><li>Uhr, Einsprechen, Drucken</li></ul></div></div>'
    + '<p class="kd-info">Ändern Sie später den Text oder sprechen Sie etwas ein, speichern Sie die Kinderdatei bitte neu.</p><div class="p-zeile"><button data-k="sichern" class="haupt">Speichern</button><button data-k="sehen">Ansehen</button><span class="p-luft"></span><button data-k="zu">Schließen</button></div></div>';
  document.body.appendChild(el); el.onclick = e => { if(e.target === el) el.remove(); };
  el.querySelector('[data-k=zu]').onclick = () => el.remove();
  el.querySelector('[data-k=sichern]').onclick = () => { dateiSichern(kinderHtml(), kindName()); el.querySelector('.kd-info').textContent = 'Gespeichert als „' + kindName() + '“. Diese Datei an die Kinder geben, zum Beispiel per AirDrop.'; };
  el.querySelector('[data-k=sehen]').onclick = () => { el.remove(); kindSehen(); }; }
/* Vorschau wie beim Klappbuch: die fertige Kinderdatei in einem Rahmen über der Seite */
function kindSehen(){ const el = document.createElement('div'); el.id = 'lb-buch'; el.innerHTML = '<div class="bu-leiste"><button data-u="zu">Zurück zur Lehrkraft-Datei</button><span>So sehen es die Kinder</span><span class="bu-rechts"><button data-u="sichern">Speichern</button></span></div>';
  const html = kinderHtml(), f = document.createElement('iframe'); f.title = 'Datei für Kinder'; f.setAttribute('allow', 'autoplay'); f.srcdoc = html; el.appendChild(f); document.body.appendChild(el); document.body.classList.add('fokus');
  el.querySelector('[data-u=zu]').onclick = () => { const b = bruecke(); if(b){ try{ b.stopp(); }catch(e){} } if('speechSynthesis' in window) speechSynthesis.cancel(); el.remove(); document.body.classList.remove('fokus'); };
  el.querySelector('[data-u=sichern]').onclick = () => dateiSichern(html, kindName()); }
PTUN.kind = kindFenster;

const wurzel = document.createElement('div');
wurzel.id = 'leseband';
/* Menüleiste: links die Blätter (Textstufen als eine Gruppe), rechts die Werkzeuge; Seltenes steckt in Klappmenüs */
const KURZNAME = { lehrkraft: 'Lehrkraft', aufwaermen: 'Aufwärmen', chor: 'Chor', theater: 'Theater' };
const reiterKnopf = b => '<button data-blatt="' + b.id + '" title="' + b.knopf + '" aria-label="' + b.knopf + '">' + (b.stufe ? b.stufe.zeichen : KURZNAME[b.id] || b.knopf) + '</button>';
const reiterHtml = () => { const st = BLAETTER.filter(b => b.stufe && !b.extra); return BLAETTER.map(b => b.extra || b.unter ? '' : !b.stufe ? reiterKnopf(b) : b === st[0] ? '<span class="gruppe"><span class="gr-name">Text</span>' + st.map(reiterKnopf).join('') + '</span>' : '').join(''); };
const menueHtml = (id, zeichen, text, inhalt) => '<div class="mn" id="lb-m-' + id + '"><button class="mn-knopf i-' + zeichen + '" aria-expanded="false"><span>' + text + '</span></button><div class="mn-feld">' + inhalt + '</div></div>';
wurzel.innerHTML = '<nav class="leiste"><div class="reiter">' + reiterHtml() + '</div><div class="werkzeug"><div class="wz">'
  + '<div class="mn split" id="lb-m-ton"><button id="lb-hoer" class="i-ton" title="Text vorlesen">Vorlesen</button><button class="mn-knopf" aria-expanded="false" title="Tempo und Einsprechen" aria-label="Tempo und Einsprechen"></button><div class="mn-feld"><button id="lb-tempo" class="i-tempo" data-offen="1" title="Tempo des Vorlesens">Tempo: langsam</button><button id="lb-einspr" class="i-mikro" title="Den Text selbst Satz für Satz einsprechen">Einsprechen</button><button id="lb-sichern" class="i-sichern" title="Neue Datei mit den eigenen Aufnahmen speichern">Mit Stimme speichern</button></div></div><button id="lb-zfokus" class="i-fokus" title="Nur eine Zeile oder ein Wort hell zeigen">Zeilenfokus</button></div><div class="wz rechts">'
  + LZ_MENUE(menueHtml)
  + menueHtml('ansicht', 'ansicht', 'Ansicht', '<button id="lb-silben" class="i-silben" data-offen="1" title="Silbenschrift ein- und ausschalten">Silben</button><button id="lb-beton" class="i-beton" data-offen="1" title="Betonungszeichen ein- und ausschalten">Betonung</button><div class="mn-zeile"><span>Schrift</span><button id="lb-klein" data-offen="1" title="Schrift kleiner">A−</button><button id="lb-gross" data-offen="1" title="Schrift größer">A+</button></div><button class="lb-voll i-voll" title="Ganzer Bildschirm">Vollbild</button>')
  + menueHtml('buch', 'buch', 'Buch', '<button id="lb-klapp" class="i-buch" title="Aus diesem Text ein Klappbuch machen">Klappbuch</button><button id="lb-kino" class="i-film" title="Aus diesem Text ein Bilderbuchkino machen">Bilderbuchkino</button>')
  + menueHtml('druck', 'druck', 'Drucken', '<button id="lb-druck" class="i-druck">Dieses Blatt</button><button id="lb-alles" class="i-alle">Alle Blätter</button>')
  + '</div></div></nav>'
  + '<main class="blaetter">' + BLAETTER.slice().sort((a, b) => (b.extra ? 1 : 0) - (a.extra ? 1 : 0)).map(b => '<section class="blatt' + (b.extra ? ' extra' : '') + '" id="b-' + b.id + '"></section>').join('') + '</main>';
document.body.appendChild(wurzel); pLeiste(); if(!pBlatt(ST.blatt)) ST.blatt = pBlatt('aufwaermen') ? 'aufwaermen' : mitte.key;

function textfelderSetzen(blatt){
  blatt.querySelectorAll('.textfeld').forEach(f => {
    const st = STUFEN.find(s => s.key === f.dataset.stufe), bet = !!f.dataset.betonung;
    zeilenSetzen(f, C[st.key], { pt: bet ? pt(st) * 1.25 : pt(st), silben: ST.silben[bet ? 'chor' : st.key], betonung: bet && ST.betonung, zahlen: !bet });
  });
}
function zeichnen(id){
  const b = BLAETTER.find(x => x.id === id), el = $('#b-' + id);
  el.innerHTML = blattHtml(b);
  textfelderSetzen(el);
  el.querySelectorAll('.rolle').forEach(k => k.onclick = () => { ST.rolle = ST.rolle === k.dataset.rolle ? '' : k.dataset.rolle; zeichnen('theater'); });
}
function zeigen(id){
  hoerStopp(); if(AUF.an) aufAus();
  ST.blatt = id; pStand(id);
  document.querySelectorAll('.blatt').forEach(e => e.classList.toggle('sichtbar', e.id === 'b-' + id));
  document.querySelectorAll('.reiter button').forEach(k => k.classList.toggle('an', k.dataset.blatt === pGruppe(id)));
  const sk = $('#lb-silben'), b = BLAETTER.find(x => x.id === id), silbenGeht = id !== 'lehrkraft', bk = $('#lb-beton');
  sk.style.display = silbenGeht ? '' : 'none';
  bk.style.display = id === 'chor' ? '' : 'none';
  bk.classList.toggle('an', ST.betonung);
  $('#lb-klapp').style.display = $('#lb-kino').style.display = buchGeht(b.stufe) ? '' : 'none';
  $('#lb-zfokus').style.display = fokusGeht(id) ? '' : 'none';
  sk.classList.toggle('an', silbenGeht && !!ST.silben[b.stufe ? b.stufe.key : id]);
  zeichnen(id);
  knoepfe();
  if(HOER.geht && (b.stufe || id === 'chor')) $('#b-' + id).querySelectorAll('.w').forEach(sp => sp.onclick = () => AUF.an ? aufWaehle(+sp.dataset.w) : hoerStart(+sp.dataset.w));
  massstab();
}
function knoepfe(){ const b = BLAETTER.find(x => x.id === ST.blatt), text = !!(b && b.id !== 'p-hoer' && (b.stufe || b.id === 'chor'));
  HOER.geht = hat('hoerbuch') && (('speechSynthesis' in window) || !!bruecke() || tonDa());
  $('#lb-hoer').style.display = $('#lb-tempo').style.display = HOER.geht && text ? '' : 'none';
  $('#lb-einspr').style.display = hat('hoerbuch') && kannAufnehmen && text ? '' : 'none';
  $('#lb-einspr').classList.toggle('an', AUF.an);
  const s = $('#lb-sichern'); s.style.display = hat('hoerbuch') && tonDa() && (AUF.neu || AUF.an) ? '' : 'none'; s.classList.toggle('an', AUF.neu); menueStand(); }
function alleZeichnen(){ BLAETTER.forEach(b => zeichnen(b.id)); }
/* Vollbild: Leseband, Zeilenfokus und Klappbuch nutzen denselben Knopf. Er fehlt, wo das Gerät kein Vollbild erlaubt (z. B. App html-klick) */
const VDOK = document.documentElement, vollAn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const vollGeht = () => !!((VDOK.requestFullscreen || VDOK.webkitRequestFullscreen) && (document.fullscreenEnabled || document.webkitFullscreenEnabled));
function vollKnoepfe(){ document.querySelectorAll('.lb-voll').forEach(k => { k.style.display = vollGeht() ? '' : 'none'; k.title = vollAn() ? 'Vollbild beenden' : 'Ganzer Bildschirm'; k.textContent = vollAn() && !k.closest('.leiste') ? 'Vollbild beenden' : 'Vollbild'; k.classList.toggle('an', vollAn()); k.onclick = vollbild; }); }
function vollbild(){ const p = vollAn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (VDOK.requestFullscreen || VDOK.webkitRequestFullscreen).call(VDOK); if(p && p.catch) p.catch(() => {}); }
['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, () => { vollKnoepfe(); massstab(); }));
/* Das Blatt ist so breit wie A4. Auf schmalen Bildschirmen wird es verkleinert, im Vollbild vergrößert, die Zeilen bleiben gleich. */
function massstab(){
  const el = $('.blaetter'), voll = 794 + 40, w = window.innerWidth;
  el.style.zoom = w < voll ? String(Math.max(.4, w / voll)) : vollAn() ? String(Math.min(1.8, w / voll)) : '1';
}
/* ---------- Menüleiste ---------- */
const LEISTE = $('.leiste'), MENUES = Array.from(document.querySelectorAll('.mn')), menueKnopf = m => m.querySelector('.mn-knopf');
const menueZu = () => MENUES.forEach(m => { m.classList.remove('auf'); menueKnopf(m).setAttribute('aria-expanded', 'false'); });
/* Menüs ohne nutzbaren Inhalt verschwinden; wartet eine Aufnahme aufs Speichern, leuchtet der Menüknopf */
function menueStand(){ document.querySelectorAll('.mn').forEach(m => { m.style.display = Array.from(m.lastChild.children).some(e => e.style.display !== 'none') ? '' : 'none'; });
  const s = $('#lb-sichern'); document.querySelector('#lb-m-ton .mn-knopf').classList.toggle('an', s.style.display !== 'none' && s.classList.contains('an')); }
MENUES.forEach(m => { const feld = m.lastChild;
  menueKnopf(m).onclick = () => { const auf = !m.classList.contains('auf'); menueZu(); if(!auf) return;
    m.classList.add('auf'); menueKnopf(m).setAttribute('aria-expanded', 'true'); feld.style.left = '0px';
    const zuweit = feld.getBoundingClientRect().right - (document.documentElement.clientWidth - 8); if(zuweit > 0) feld.style.left = -Math.round(zuweit) + 'px'; };
  feld.addEventListener('click', e => { const b = e.target.closest('button'); if(b && !b.dataset.offen) menueZu(); }); });
document.addEventListener('click', e => { if(!e.target.closest('.mn')) menueZu(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') menueZu(); });
/* Passt alles in eine Zeile? (Bremer iPads: 1180 Pixel quer) Gemessen wird mit allen Knöpfen, die auf irgendeinem Blatt vorkommen, damit die Leiste beim Blättern nicht springt.
   z1 Symbole und Wörter, z2 kleinere Schrift, z3 ohne Symbole, z4 enger, z5 Fokus statt Zeilenfokus, z0 zwei Zeilen */
const EINZEILIG = ['z1', 'z2', 'z3', 'z4', 'z4 z5', 'z4 z5 z6', 'z4 z5 z6 z7'];
let leisteBreite = 0;
function leistePassen(){
  const platz = document.documentElement.clientWidth, h = $('#lb-hoer'), bm = $('#lb-m-buch'), text = h.textContent;
  const immer = [$('#lb-zfokus')].concat(hat('hoerbuch') ? [h, $('#lb-m-ton')] : [], BLAETTER.some(b => buchGeht(b.stufe)) ? [bm] : []), alt = immer.map(e => e.style.display);
  const stufe = z => { LEISTE.className = 'leiste ' + z; $('#lb-zfokus').textContent = z.indexOf('z5') >= 0 ? 'Fokus' : 'Zeilenfokus'; };
  leisteBreite = platz; immer.forEach(e => { e.style.display = ''; }); h.textContent = 'Vorlesen';
  const gut = EINZEILIG.find(z => { stufe(z + ' mess'); return Math.ceil(LEISTE.getBoundingClientRect().width) + 10 <= platz; });
  stufe(gut || 'z0'); immer.forEach((e, i) => { e.style.display = alt[i]; }); h.textContent = text;
}
window.addEventListener('resize', () => { if(document.documentElement.clientWidth !== leisteBreite){ menueZu(); leistePassen(); } });
document.querySelectorAll('.reiter button').forEach(k => k.onclick = () => pReiter(k.dataset.blatt));
vollKnoepfe();
leistePassen();
lzAnschliessen();
$('#lb-hoer').onclick = () => { if(AUF.an) aufAus(); if(HOER.an) hoerStopp(); else hoerStart(); knoepfe(); };
$('#lb-einspr').onclick = () => { if(AUF.an){ aufAus(); knoepfe(); } else aufAn(); };
$('#lb-sichern').onclick = tonSichern;
document.addEventListener('keydown', e => { if(!AUF.an || e.target.closest('input,textarea')) return; if(e.key === ' ' || e.key === 'ArrowRight'){ e.preventDefault(); aufWeiter(); } });
idbLesen().then(() => { knoepfe(); });
$('#lb-tempo').onclick = () => { HOER.tempo = (HOER.tempo + 1) % TEMPI.length; $('#lb-tempo').textContent = 'Tempo: ' + TEMPI[HOER.tempo][0]; if(HOER.an){ const f = HOER.satz[HOER.si]; hoerStart(f ? f[0].gi : undefined); } };
if('speechSynthesis' in window && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => {});
$('#lb-silben').onclick = () => { if(ST.blatt !== 'p-hoer' && PB[ST.blatt]){ ST.silben.proto = ST.silben.proto === false; PL.forEach(x => { ST.silben[x[0]] = ST.silben.proto; }); zeigen(ST.blatt); return; } const b = BLAETTER.find(x => x.id === ST.blatt), k = b.stufe ? b.stufe.key : b.id; ST.silben[k] = !ST.silben[k]; zeigen(ST.blatt); };
$('#lb-beton').onclick = () => { ST.betonung = !ST.betonung; zeigen(ST.blatt); };
$('#lb-klapp').onclick = () => buchAuf('klapp');
$('#lb-kino').onclick = () => buchAuf('kino');
$('#lb-zfokus').onclick = fokusAn;
$('#lb-klein').onclick = () => { ST.groesse = Math.max(.7, Math.round((ST.groesse - .1) * 10) / 10); zeigen(ST.blatt); };
$('#lb-gross').onclick = () => { ST.groesse = Math.min(1.8, Math.round((ST.groesse + .1) * 10) / 10); zeigen(ST.blatt); };
/* Drucken: In der App HTML-Klick bewirkt window.print() nichts. Sie zeigt aber jedes von der Seite geöffnete Fenster mit einem eigenen Knopf Drucken an.
   Darum kommen die Blätter dort fertig gesetzt in ein zweites Fenster. */
const inApp = () => !!bruecke() || (String(navigator.vendor).indexOf('Apple') === 0 && navigator.maxTouchPoints > 0 && navigator.userAgent.indexOf('Safari') < 0);
function druckHtml(alle){
  const stil = Array.from(document.querySelectorAll('link[rel=stylesheet]')).map(l => '<link rel="stylesheet" href="' + l.href + '">').join('') + Array.from(document.querySelectorAll('head style')).map(s => s.outerHTML).join('');
  const blaetter = Array.from(document.querySelectorAll(alle ? '.blatt:not(.extra)' : '.blatt.sichtbar')).map(b => { const k = b.cloneNode(true); k.classList.add('sichtbar'); k.querySelectorAll('details').forEach(d => { d.setAttribute('open', ''); }); return k.outerHTML; }).join('');
  return '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=834"><title>' + esc(dateiName()) + '</title>' + stil
    + '</head><body class="druckfenster' + (alle ? ' alles' : '') + '"><div class="druckhinweis nurschirm">Zum Drucken oben links auf Drucken tippen.</div><div id="leseband"><main class="blaetter">' + blaetter + '</main></div></body></html>'; }
function drucken(alle){
  if(!inApp()){ window.print(); return; }
  const url = URL.createObjectURL(new Blob([druckHtml(alle)], { type: 'text/html' }));
  if(!window.open(url, '_blank')) alert('In dieser App lässt sich nicht drucken. Bitte die Datei in Safari oder am Computer öffnen.');
  setTimeout(() => URL.revokeObjectURL(url), 600000); }
$('#lb-druck').onclick = () => { hoerStopp(); if(AUF.an){ aufAus(); knoepfe(); } document.body.classList.remove('alles'); drucken(false); };
$('#lb-alles').onclick = () => { hoerStopp(); if(AUF.an) aufAus(); alleZeichnen(); knoepfe(); if(inApp()){ drucken(true); return; } document.body.classList.add('alles'); drucken(true); setTimeout(() => document.body.classList.remove('alles'), 1000); };
window.addEventListener('resize', massstab);
window.addEventListener('afterprint', () => document.body.classList.remove('alles'));
window.addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => { d.open = true; }));

const fertig = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
fertig.then(() => { leistePassen(); alleZeichnen(); zeigen(ST.blatt);
  try{ if(new URLSearchParams(location.search).get('druck') === 'alles') document.body.classList.add('alles'); }catch(e){} });
zeigen(ST.blatt);

/* Für Prüfungen im Browser */
window.__leseband = { PZ: PZ, PH: PH, PW: PW, HOER: HOER, TON: TON, kinderHtml: kinderHtml, pZeigen: zeigen, lzZiel: lzZiel, LZ: LZ, LW: LW, lzTakt: lzTakt, silben: w => silbenWort(w).join(PUNKT), messen: k => MESS[k], pruefen: pruefen, plan: plan, zerlegen: zerlegen };

/* Vorschaubild für die App HTML-Klick (Name fest mit der App abgesprochen): Deckblatt 600 x 800 */
window.htmlKlickVorschau = async function(){
  try{ await fertig; }catch(e){}
  const W = 600, H = 800, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), schrift = "'Grundschrift','Andika','Trebuchet MS',Arial,sans-serif";
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#2f6b3a'; g.fillRect(0, 0, W, 150);
  g.fillStyle = '#ffe9a8'; g.font = '700 40px ' + schrift; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(KIND ? 'Leseband für Kinder' : 'Leseband Lehrkraft', W / 2, 55);
  g.font = '400 26px ' + schrift; g.fillText('Klasse ' + klasse + ' · ' + da.map(s => s.zeichen).join('  '), W / 2, 105);
  const zeilen = (t, px, breite) => { g.font = '700 ' + px + 'px ' + schrift; const w = String(t).split(' '), z = []; let l = '';
    w.forEach(x => { const n = l ? l + ' ' + x : x; if(g.measureText(n).width > breite && l){ z.push(l); l = x; } else l = n; }); if(l) z.push(l); return z; };
  let px = 52, z = zeilen(C.titel || 'Lesetext', px, W - 80); while(z.length > 3 && px > 30){ px -= 4; z = zeilen(C.titel || 'Lesetext', px, W - 80); }
  g.fillStyle = '#2e2118'; let y = 200; z.forEach(l => { g.font = '700 ' + px + 'px ' + schrift; g.fillText(l, W / 2, y); y += px * 1.2; });
  g.textAlign = 'left'; g.font = '400 22px ' + schrift; g.fillStyle = '#5a4a3a'; y += 20;
  const probe = zeilen(zerlegen(C[mitte.key].join(' ')).map(w => w.t).join(' '), 22, W - 120);
  probe.slice(0, 12).forEach((l, i) => { g.font = '400 22px ' + schrift; g.fillStyle = '#9a8f80'; g.fillText(String(i + 1), 28, y); g.fillStyle = '#5a4a3a'; g.fillText(l, 64, y); y += 36; });
  return { bild: c.toDataURL('image/jpeg', .86), titel: String(C.titel || '') + (KIND ? ' (Kinder)' : ' (Lehrkraft)'), art: 'leseband', kategorie: 'buch' };
};
})();
