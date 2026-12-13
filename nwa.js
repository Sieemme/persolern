'use strict';
/* Reiter „Scoring“ – die Nutzwertanalyse (Scoring-Tabelle) zum Rechnen und Ausprobieren
   · Scoring-Aufgabe: Ergebnis = Gewichtung · Bewertung und Summe für drei Bewerber, dann Entscheidung (auch die Unterrichts-NWA)
   · Fehler-Detektiv: Auf dem ausgefüllten Blatt stecken Fehler (Gewichtung ≠ 100 %, falsch multipliziert, falsch addiert, Punkte außerhalb 1–5, falsche Empfehlung)
   · Scoring-Sprint: 10 schnelle Rechnungen
   · Gewichtungs-Labor: Punkte der CTE-Bewerber fest, Gewichtung per Schieberegler – mit Missionen
   · Eigene Scoring-Tabelle: für eigene Entscheidungen (z. B. Jobangebote vergleichen) */

const NJOBS = [
  { stelle: 'Techniker/in Konstruktion', firma: 'Brenner Maschinenbau GmbH', crit: [['CAD-Erfahrung', 0], ['Berufserfahrung', 0], ['Englisch', 0], ['Fertigungskenntnisse', 0], ['Teamfähigkeit', 1], ['Motivation', 1], ['Logisches Denken', 1], ['Selbstständigkeit', 1]] },
  { stelle: 'Elektroniker/in Betriebstechnik', firma: 'Stadtwerke Riesbach', crit: [['SPS-Kenntnisse', 0], ['Fachausbildung', 0], ['Führerschein B', 0], ['Berufserfahrung', 0], ['Zuverlässigkeit', 1], ['Belastbarkeit', 1], ['Teamfähigkeit', 1]] },
  { stelle: 'Industriekaufmann/-frau Einkauf', firma: 'Huber Landtechnik GmbH', crit: [['SAP-Kenntnisse', 0], ['Englisch', 0], ['Excel-Kenntnisse', 0], ['Einkaufserfahrung', 0], ['Verhandlungsgeschick', 1], ['Kommunikation', 1], ['Organisationstalent', 1]] },
  { stelle: 'Mechatroniker/in Kundendienst', firma: 'Alpentec Service GmbH', crit: [['Fehleranalyse', 0], ['Hydraulik', 0], ['Englisch', 0], ['Berufserfahrung', 0], ['Reisebereitschaft', 1], ['Kundenorientierung', 1], ['Selbstständigkeit', 1]] },
  { stelle: 'Teamleiter/in Montage', firma: 'Kessler Anlagenbau GmbH', crit: [['Führungserfahrung', 0], ['Technikerabschluss', 0], ['Planungskompetenz', 0], ['Berufserfahrung', 0], ['Durchsetzungsvermögen', 1], ['Kommunikation', 1], ['Konfliktfähigkeit', 1]] },
  { stelle: 'Technische/r Produktdesigner/in', firma: 'Seitz Fördertechnik GmbH', crit: [['3D-CAD', 0], ['Normenkenntnis', 0], ['Berufserfahrung', 0], ['Englisch', 0], ['Sorgfalt', 1], ['Teamfähigkeit', 1], ['Lernbereitschaft', 1]] },
];
const NNAMES = ['Anna Wendt', 'Lukas Bauer', 'Sophie Wagner', 'Felix Hofmann', 'Lena Schuster', 'Jonas Brandl', 'Mia Kraus', 'David Lehner', 'Sarah Öztürk', 'Tim Fischer', 'Julia Meier', 'Elias Yilmaz', 'Hannah Berger', 'Noah Huber', 'Emily Novak', 'Ben Schmid', 'Clara Roth', 'Paul Winter'];

const nwSum = (t, k) => t.crit.reduce((a, c) => a + c.w * c.p[k], 0);
const nwWsum = t => t.crit.reduce((a, c) => a + c.w, 0);
// k Gewichtungen in 5er-Schritten (je 5 bis 40 %), zusammen 100
function nwWeights(k) {
  const w = Array(k).fill(5); let rest = 100 - 5 * k;
  while (rest > 0) { const i = R(0, k - 1); if (w[i] < 40) { w[i] += 5; rest -= 5; } }
  return w;
}
function nwTask() {
  const job = pick(NJOBS), k = pick([4, 5, 5, 6]);
  let crit;
  do { crit = shuffle(job.crit).slice(0, k); } while (!crit.some(c => c[1]) || crit.filter(c => !c[1]).length < 2);
  const w = nwWeights(k), names = shuffle(NNAMES).slice(0, 3);
  let p = null;
  for (let tries = 0; tries < 300; tries++) {
    p = crit.map(() => [R(1, 5), R(1, 5), R(1, 5)]);
    const t = { crit: crit.map((c, i) => ({ w: w[i], p: p[i] })) };
    const s = [0, 1, 2].map(j => nwSum(t, j)).sort((a, b) => b - a);
    if (s[0] - s[1] >= 10 && s[1] !== s[2]) break;
  }
  return { stelle: job.stelle, firma: job.firma, names, short: names.map(n => n.split(' ')[0]), crit: crit.map((c, i) => ({ n: c[0], s: c[1], w: w[i], p: p[i] })) };
}
const cteTask = () => ({ cte: true, stelle: CTE.stelle, firma: CTE.firma, names: CTE.names, short: CTE.short, crit: CTE.crit.map(c => ({ ...c, p: [...c.p] })) });
const nwParse = v => { const s = String(v).trim().replace(/\s|%/g, '').replace(',', '.'); return s === '' ? NaN : Number(s); };
const deN = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Blitzrunde: Aussagen zum Rechnen
function nwaStatement() {
  if (Math.random() < .3) {
    const ws = nwWeights(R(4, 5)), t = Math.random() < .5;
    if (!t) { const i = R(0, ws.length - 1); ws[i] += pick([5, 10]); }
    return { s: `Gewichtungen ${ws.join(' + ')} → zusammen <b>100 %</b>`, c: t, fix: `${ws.join(' + ')} = ${ws.reduce((a, b) => a + b, 0)} %` };
  }
  const w = R(1, 8) * 5, p = R(1, 5), t = Math.random() < .5, right = w * p;
  let sv = right;
  if (!t) { const alts = [right + w, right - w, w + p, right + 10, right - 5].filter(v => v > 0 && v !== right); sv = pick(alts); }
  return { s: `Gewichtung ${w} % · ${p} Punkte → Ergebnis <b>${sv}</b>`, c: sv === right, fix: `${w} · ${p} = ${right}` };
}

// ───────────── Hub ─────────────
function scoringView() {
  const a = S.nwa, f = S.nfx, sp = S.nsp, labN = LAB_M.filter(m => S.lab[m.id]).length;
  view().innerHTML = `<div class="top"><h2>Scoring-Tabelle</h2></div>
  <div class="card rx-hero"><div class="row" style="align-items:flex-start"><div class="grow"><b style="font-size:1.08rem">Nutzwertanalyse rechnen</b><div class="muted" style="font-size:.85rem;margin-top:2px">Kriterien gewichten, Punkte vergeben, multiplizieren, addieren – und am Ende begründet entscheiden.</div></div><div class="rx-big">${a.n}</div></div>
    <div class="formula">Ergebnis = Gewichtung (%) · Bewertungspunkte</div>
    <div class="nfacts"><span><b>100 %</b>Summe der Gewichtungen</span><span><b>1 – 5</b>Punkte (5 = am besten)</span><span><b>500</b>höchste Summe</span></div>
    <button class="btn primary big block" id="nwgo" style="margin-top:12px">🧮 Neue Scoring-Aufgabe</button></div>

  <div class="sec-title">Rechnen wie in der Prüfung</div>
  <div class="tlist">
    <button class="titem" data-go="#/naufg"><div class="thumb">${Art.svg('nwa')}</div><div class="grow"><b>Scoring-Aufgabe</b><div class="meta" style="margin:2px 0 0">Drei Bewerber, Ergebnis und Summe ausrechnen, dann entscheiden. Immer neue Zahlen${a.n ? ` · ${a.n} gerechnet, ${a.perfect} fehlerfrei` : ''}</div></div><span class="go">${ico('play')}</span></button>
    <button class="titem" data-go="#/nfix"><div class="thumb">${Art.svg('detektiv')}</div><div class="grow"><b>Fehler-Detektiv</b><div class="meta" style="margin:2px 0 0">Ein ausgefülltes Blatt – aber jemand hat sich vertan. Finde die Fehler${f.n ? ` · ${f.n} geprüft, ${f.perfect} fehlerfrei` : ''}</div></div><span class="go">${ico('play')}</span></button>
    <button class="titem" data-go="#/nsprint"><div class="thumb emo">⚡</div><div class="grow"><b>Scoring-Sprint</b><div class="meta" style="margin:2px 0 0">10 schnelle Rechnungen: Ergebnis, Punkte rückwärts, fehlende Gewichtung, Prozent vom Höchstwert${sp.n ? ` · Bestwert ${sp.best}/10` : ''}</div></div><span class="go">${ico('play')}</span></button>
  </div>

  <div class="sec-title">Aus dem Unterricht</div>
  <div class="tlist">
    <button class="titem" id="nwcte"><div class="thumb">${Art.svg('fall')}</div><div class="grow"><b>Bewerberauswahl CTE nachrechnen</b><div class="meta" style="margin:2px 0 0">Laura, Markus, Kevin – die Scoring-Tabelle aus dem Unterricht${S.fixd.cte ? ' · ✅ gerechnet' : ''}</div></div><span class="go">${ico('play')}</span></button>
    <button class="titem" id="nwctef"><div class="thumb emo">🔎</div><div class="grow"><b>Das Unterrichtsblatt prüfen</b><div class="meta" style="margin:2px 0 0">Auf dem Lösungsblatt steckt ein Fehler – findest du ihn?${S.fixd.ctef ? ' · ✅ gefunden' : ''}</div></div><span class="go">${ico('play')}</span></button>
  </div>

  <div class="sec-title">Ausprobieren</div>
  <div class="tlist">
    <button class="titem" data-go="#/labor"><div class="thumb">${Art.svg('labor')}</div><div class="grow"><b>Gewichtungs-Labor</b><div class="meta" style="margin:2px 0 0">Dreh an der Gewichtung und sieh live, wer gewinnt – warum absolute Objektivität nicht möglich ist · ${labN}/${LAB_M.length} Missionen</div></div><span class="go">${ico('play')}</span></button>
    <button class="titem" data-go="#/eigene"><div class="thumb emo">📝</div><div class="grow"><b>Eigene Scoring-Tabelle</b><div class="meta" style="margin:2px 0 0">Für deine eigenen Entscheidungen – z. B. welches Jobangebot passt besser?</div></div><span class="go">${ico('play')}</span></button>
  </div>
  <button class="btn ghost block" style="margin-top:14px" id="nwn">${ico('book')} Spickzettel Nutzwertanalyse</button>`;
  view().querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  $('#nwgo').onclick = () => naStart();
  $('#nwcte').onclick = () => naStart('cte');
  $('#nwctef').onclick = () => nfStart('cte');
  $('#nwn').onclick = () => go('#/note/nwa');
}

// ───────────── Scoring-Aufgabe ─────────────
let na = null;
function naufgView(arg) {
  if (arg === 'run') return na ? naDraw() : location.replace('#/naufg');
  na = null;
  const a = S.nwa;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/scoring'">${ico('back')}</button><h2>Scoring-Aufgabe</h2></div>
  <div class="card nt-hero" style="text-align:center"><div class="artbox" style="max-width:280px;margin:0 auto">${Art.svg('nwa')}</div>
    <p style="margin:12px 0 0">Drei Bewerber sind in der <b>Endauswahl</b>. Du rechnest Bewerber für Bewerber das <b>Ergebnis</b> (Gewichtung · Bewertung) und die <b>Summe</b> aus – dann entscheidest du, wer die Stelle bekommt.</p>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${a.n}</b><span>gerechnet</span></div><div class="stat"><b>${a.perfect}</b><span>fehlerfrei</span></div><div class="stat"><b>${a.cells ? Math.round(a.ok / a.cells * 100) : 0} %</b><span>richtige Felder</span></div></div></div>
  <button class="btn primary big block" id="nas" style="margin-top:14px">🧮 Neue Aufgabe</button>
  <button class="btn block" id="nac" style="margin-top:8px">🏫 Unterrichts-NWA (CTE) nachrechnen</button>`;
  $('#nas').onclick = () => naStart();
  $('#nac').onclick = () => naStart('cte');
}
function naStart(fixed) {
  na = { t: fixed === 'cte' ? cteTask() : nwTask(), fixed, step: 0, vals: [{}, {}, {}], res: [{}, {}, {}], checked: false, wrong: 0, cells: 0, hints: 0, xp: 0, start: Date.now() };
  go('#/naufg/run');
}
function ntable(t, cell, sumCell, opts = {}) {
  return `<div class="tblwrap"><table class="ntab"><tr><th>Kriterium</th><th>Gew.<br><small>%</small></th>${t.short.map((n, k) => `<th class="${opts.on === k ? 'on' : ''}">${n}<br><small>Pkt · Erg.</small></th>`).join('')}</tr>
  ${t.crit.map((c, i) => `<tr><td class="cn">${c.n}</td><td class="num">${opts.wcell ? opts.wcell(i) : c.w}</td>${[0, 1, 2].map(k => `<td class="nc${opts.on === k ? ' on' : ''}">${cell(i, k)}</td>`).join('')}</tr>`).join('')}
  <tr class="sum"><td class="cn"><b>Summe</b></td><td class="num">${opts.wsum != null ? opts.wsum : nwWsum(t)}</td>${[0, 1, 2].map(k => `<td class="nc${opts.on === k ? ' on' : ''}">${sumCell(k)}</td>`).join('')}</tr></table></div>`;
}
function naDraw() {
  if (na.step > 3) return naResult();
  $('#app').classList.add('focus');
  const t = na.t, step = na.step;
  const shownCell = (k, i, val, right) => {
    const r = na.res[k][i];
    return r === false ? `<span class="ee no"><s>${val === '' || isNaN(val) ? '–' : val}</s> ${right}</span>` : `<span class="ee${r ? ' ok' : ''}">${right}</span>`;
  };
  const cell = (i, k) => {
    const c = t.crit[i], p = c.p[k];
    if (k < step || (k === step && na.checked)) return `<span class="pp">${p} ·</span>${shownCell(k, i, na.vals[k][i], c.w * p)}`;
    if (k === step && step < 3) return `<span class="pp">${p} ·</span><input class="ninp" data-i="${i}" inputmode="numeric" autocomplete="off" enterkeyhint="next" value="${na.vals[k][i] != null ? escH(na.vals[k][i]) : ''}" aria-label="Ergebnis ${c.n}">`;
    return `<span class="pp">${p}</span>`;
  };
  const sumCell = k => {
    if (k < step || (k === step && na.checked)) return shownCell(k, 's', na.vals[k].s, nwSum(t, k));
    if (k === step && step < 3) return `<input class="ninp sum" data-i="s" inputmode="numeric" autocomplete="off" enterkeyhint="done" value="${na.vals[k].s != null ? escH(na.vals[k].s) : ''}" aria-label="Summe">`;
    return '';
  };
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="nax">${ico('x')}</button><div class="bar"><i style="width:${step / 4 * 100}%"></i></div><div class="cnt">${Math.min(step + 1, 4)}/4</div></div>
    <div class="austeps">${t.short.map((n, k) => `<span class="${k < step ? 'done' : k === step ? 'on' : ''}">${k < step ? '✓ ' : ''}${n}</span>`).join('')}<span class="${step === 3 ? 'on' : ''}">Entscheidung</span></div>
    <details class="card autext"${step === 0 ? ' open' : ''}><summary><b>${t.cte ? 'Unterrichts-NWA' : 'Aufgabe'}:</b> ${t.stelle}</summary>
      <p><b>${t.firma}</b> sucht eine/n <b>${t.stelle}</b>. In der Endauswahl: ${t.names.join(', ')}. Die Personalabteilung hat die Kriterien gewichtet und die Bewerber mit 1–5 Punkten bewertet.</p>
      <p>${step < 3 ? `Berechne für <b>${t.names[step]}</b> jedes Ergebnis (<b>Gewichtung · Bewertung</b>) und die Summe.` : 'Alle Summen stehen – wer bekommt die Stelle?'}</p>
      ${t.cte ? '<p class="muted" style="font-size:.85rem">0 Punkte stehen so auf dem Unterrichtsblatt (aus der Bewerbung nicht erkennbar).</p>' : ''}</details>
    <div class="qcard" style="padding:12px 10px">${ntable(t, cell, sumCell, { on: step < 3 ? step : -1 })}</div>
    <div class="actions" id="naa"></div>`;
  $('#nax').onclick = () => modal('Aufgabe abbrechen?', 'Diese Aufgabe wird nicht gewertet.', [['Weiterrechnen', 'btn', null], ['Abbrechen', 'btn bad', () => { na = null; go('#/naufg'); }]]);
  const act = $('#naa');
  if (step === 3) return naDecide(act);
  if (na.checked) {
    const nWrong = Object.values(na.res[step]).filter(v => v === false).length;
    act.innerHTML = `<div class="fb ${nWrong ? 'no' : 'ok'}"><b class="h">${nWrong ? `${nWrong} Feld${nWrong === 1 ? '' : 'er'} falsch` : pick(['Alles richtig! ✅', 'Sauber gerechnet! 💪', 'Volltreffer! 🎯'])}</b>${nWrong ? '<div>Die richtigen Werte stehen jetzt in der Tabelle (durchgestrichen = deine Eingabe).</div>' : ''}<div class="sol">📝 Summe ${t.short[step]}: ${t.crit.map(c => c.w * c.p[step]).join(' + ')} = <b>${nwSum(t, step)}</b></div></div>
      <button class="btn primary big block" id="nanx">${step < 2 ? `Weiter mit ${t.short[step + 1]}` : 'Zur Entscheidung'}</button>`;
    $('#nanx').onclick = () => { na.step++; na.checked = false; naDraw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    return;
  }
  act.innerHTML = `<button class="btn primary big block" id="nachk">Prüfen</button><button class="btn block" id="nahint" style="margin-top:8px">💡 Tipp</button>`;
  const inputs = [...view().querySelectorAll('.ninp')];
  inputs.forEach((inp, j) => {
    inp.addEventListener('input', () => { na.vals[step][inp.dataset.i] = inp.value; });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (j + 1 < inputs.length) inputs[j + 1].focus(); else naCheck(); } });
  });
  const first = inputs.find(i => !i.value) || inputs[0];
  if (first && step > 0) first.focus({ preventScroll: true });
  $('#nachk').onclick = naCheck;
  $('#nahint').onclick = () => {
    na.hints++;
    const i = t.crit.findIndex((c, j) => nwParse(na.vals[step][j]) !== c.w * c.p[step]);
    if (i < 0) toast(`💡 Summe = alle Ergebnisse von ${t.short[step]} zusammenzählen`, 3200);
    else { const c = t.crit[i]; toast(`💡 ${c.n}: Gewichtung · Punkte = ${c.w} · ${c.p[step]}`, 3200); }
  };
}
function naCheck() {
  const t = na.t, step = na.step, v = na.vals[step];
  const empty = t.crit.filter((c, i) => (v[i] == null || String(v[i]).trim() === '')).length + (v.s == null || String(v.s).trim() === '' ? 1 : 0);
  if (empty === t.crit.length + 1) { toast('Erst rechnen, dann prüfen 🙂', 1600); const f = view().querySelector('.ninp'); if (f) f.focus(); return; }
  let wrong = 0;
  t.crit.forEach((c, i) => { const ok = nwParse(v[i]) === c.w * c.p[step]; na.res[step][i] = ok; if (!ok) wrong++; });
  const okS = nwParse(v.s) === nwSum(t, step); na.res[step].s = okS; if (!okS) wrong++;
  const n = t.crit.length + 1;
  na.cells += n; na.wrong += wrong;
  const xp = (n - wrong) * 2; na.xp += xp; addXP(xp); flyXP('+' + xp);
  for (let k = 0; k < n; k++) logAnswer(k >= wrong);
  vib(wrong ? [30, 40, 30] : 14);
  na.checked = true; naDraw();
  setTimeout(() => { const b = $('#nanx'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
}
function naDecide(act) {
  const t = na.t, sums = [0, 1, 2].map(k => nwSum(t, k)), best = sums.indexOf(Math.max(...sums));
  act.innerHTML = `<div class="card"><div class="q" style="margin:0 0 10px">Wer bekommt die Stelle?</div><div class="opts">${t.names.map((n, k) => `<button class="opt" data-k="${k}"><span class="lt">${'ABC'[k]}</span><span>${n}</span></button>`).join('')}</div></div><div id="nadec"></div>`;
  const box = act.querySelector('.opts');
  box.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || box.classList.contains('locked')) return;
    const k = +b.dataset.k, ok = k === best;
    box.classList.add('locked');
    box.querySelectorAll('.opt').forEach(o => o.classList.add(+o.dataset.k === best ? 'ok' : o === b ? 'no' : 'dim'));
    na.winOk = ok; logAnswer(ok); vib(ok ? 14 : [30, 40, 30]);
    if (ok) { na.xp += 10; addXP(10); flyXP('+10'); }
    const order = [0, 1, 2].sort((a, b2) => sums[b2] - sums[a]);
    $('#nadec').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="h">${ok ? 'Richtig entschieden! ✅' : 'Nicht ganz'}</b><div>Höchste Summe: <b>${t.names[best]}</b> mit ${sums[best]} von 500 Punkten (${Math.round(sums[best] / 5)} %).</div><div class="sol">🏁 Rangfolge: ${order.map((k, j) => `${j + 1}. ${t.short[k]} (${sums[k]})`).join(' · ')}</div></div>
      <button class="btn primary big block" id="nares">Auswertung</button>`;
    $('#nares').onclick = () => { na.step = 4; naResult(); };
    setTimeout(() => $('#nares') && $('#nares').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };
}
function naResult() {
  const ok = na.cells - na.wrong, pct = na.cells ? Math.round(ok / na.cells * 100) : 0, perfect = !na.wrong && !na.hints && na.winOk;
  if (!na.saved) {
    na.saved = true;
    S.nwa.n++; S.nwa.cells += na.cells; S.nwa.ok += ok; if (perfect) S.nwa.perfect++;
    if (na.fixed === 'cte') S.fixd.cte = Date.now();
    save();
  }
  $('#app').classList.remove('focus');
  view().innerHTML = `<div class="result"><div class="big-emoji">${perfect ? '🏆' : pct >= 80 ? '🧮' : '📐'}</div><h2>${perfect ? 'Fehlerfrei gerechnet!' : pct >= 80 ? 'Stark gerechnet!' : 'Weiter üben – das wird!'}</h2><div class="muted">${na.t.cte ? 'Unterrichts-NWA · CTE' : na.t.stelle}</div>
    ${ring(pct, 'richtig', 150)}
    <div class="statgrid"><div class="stat"><b>${ok}/${na.cells}</b><span>Felder richtig</span></div><div class="stat"><b>${na.winOk ? '✓' : '✗'}</b><span>Entscheidung</span></div><div class="stat"><b>+${na.xp}</b><span>XP</span></div></div>
    ${na.t.cte ? `<div class="ex" style="text-align:left;margin-top:16px">💡 <b>Nachgerechnet:</b> Die Gewichtungen auf dem Unterrichtsblatt ergeben <b>${nwWsum(na.t)} %</b> – richtig wären 100 %. An der Reihenfolge ändert das hier nichts, aber in der Prüfung gibt es dafür Abzug. Prüf es im <b>Fehler-Detektiv</b> oder korrigiere es im <b>Gewichtungs-Labor</b>.</div>` : ''}
    <div class="stack" style="margin-top:18px"><button class="btn primary big block" id="nrn">Neue Aufgabe</button>${na.t.cte ? '<button class="btn block" id="nrf">🔎 Unterrichtsblatt prüfen</button>' : '<button class="btn block" id="nrf">🔎 Fehler-Detektiv</button>'}<button class="btn ghost block" id="nrh">Zurück zum Scoring</button></div></div>`;
  if (pct >= 80) confetti();
  const wasCte = na.t.cte;
  $('#nrn').onclick = () => naStart();
  $('#nrf').onclick = () => nfStart(wasCte ? 'cte' : undefined);
  $('#nrh').onclick = () => { na = null; go('#/scoring'); };
  checkBadges();
}

// ───────────── Fehler-Detektiv ─────────────
let nf = null;
function nfixView(arg) {
  if (arg === 'run') return nf ? nfDraw() : location.replace('#/nfix');
  nf = null;
  const f = S.nfx;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/scoring'">${ico('back')}</button><h2>Fehler-Detektiv</h2></div>
  <div class="card nt-hero" style="text-align:center"><div class="artbox" style="max-width:240px;margin:0 auto">${Art.svg('detektiv')}</div>
    <p style="margin:12px 0 0">Eine fertig ausgefüllte Scoring-Tabelle – aber jemand hat sich vertan. <b>Tippe alle Felder an, die falsch sind</b>, dann prüfen.</p>
    <ul class="rules" style="text-align:left"><li>Ergeben die Gewichtungen 100 %? (sonst: die Summe der Gewichtung antippen)</li><li>Stimmt jedes Ergebnis = Gewichtung · Punkte?</li><li>Stimmen die Summen?</li><li>Liegen alle Punkte zwischen 1 und 5?</li><li>Passt die Empfehlung zur höchsten Summe?</li></ul>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${f.n}</b><span>Blätter geprüft</span></div><div class="stat"><b>${f.perfect}</b><span>fehlerfrei</span></div><div class="stat"><b>${f.found}</b><span>Fehler gefunden</span></div></div></div>
  <button class="btn primary big block" id="nfs" style="margin-top:14px">🔎 Blatt prüfen</button>
  <button class="btn block" id="nfc" style="margin-top:8px">🏫 Das Unterrichtsblatt prüfen</button>`;
  $('#nfs').onclick = () => nfStart();
  $('#nfc').onclick = () => nfStart('cte');
}
function nfBuild(fixed) {
  if (fixed === 'cte') {
    const t = cteTask(), d = { w: t.crit.map(c => c.w), p: t.crit.map(c => [...c.p]) };
    d.e = d.p.map((pp, i) => pp.map(p => d.w[i] * p)); d.s = [0, 1, 2].map(k => d.e.reduce((a, r) => a + r[k], 0));
    const hints = []; d.p.forEach((pp, i) => pp.forEach((p, k) => { if (p === 0) hints.push(`p-${i}-${k}`); }));
    return { t, d, rec: 0, errs: [{ key: 'wsum', msg: `Die Gewichtungen ergeben <b>${d.w.reduce((a, b) => a + b, 0)} %</b> statt 100 % (${d.w.join(' + ')}). In der Summenzeile ist 100 nur vorgedruckt.` }], hints, cte: true };
  }
  for (let tries = 0; tries < 50; tries++) {
    const t = nwTask(), n = t.crit.length;
    const d = { w: t.crit.map(c => c.w), p: t.crit.map(c => [...c.p]) };
    let types = shuffle(['wsum', 'mult', 'sum', 'scale', 'rank']);
    if (types.indexOf('sum') < types.indexOf('rank')) types = types.filter(x => x !== 'rank'); else types = types.filter(x => x !== 'sum');
    types = types.slice(0, pick([1, 2, 2, 3]));
    const errs = [];
    if (types.includes('wsum')) {
      const i = R(0, n - 1), dlt = d.w[i] > 15 && Math.random() < .4 ? -5 : pick([5, 10]); d.w[i] += dlt;
      errs.push({ key: 'wsum', msg: `Die Gewichtungen ergeben <b>${d.w.reduce((a, b) => a + b, 0)} %</b> statt 100 % (${d.w.join(' + ')}).` });
    }
    let sc = null;
    if (types.includes('scale')) {
      sc = [R(0, n - 1), R(0, 2)]; const v = pick([0, 6]); d.p[sc[0]][sc[1]] = v;
      errs.push({ key: `p-${sc[0]}-${sc[1]}`, msg: `${t.short[sc[1]]}: <b>${v} Punkte</b> bei „${t.crit[sc[0]].n}“ – die Skala geht nur von 1 bis 5.` });
    }
    d.e = d.p.map((pp, i) => pp.map(p => d.w[i] * p));
    if (types.includes('mult')) {
      let i, k; do { i = R(0, n - 1); k = R(0, 2); } while (sc && sc[0] === i && sc[1] === k);
      const right = d.e[i][k], w = d.w[i], p = d.p[i][k];
      const alts = [right + w, right - w, w + p, right + 10, right - 10].filter(v => v > 0 && v !== right);
      d.e[i][k] = pick(alts);
      errs.push({ key: `e-${i}-${k}`, msg: `${t.short[k]}, „${t.crit[i].n}“: ${w} · ${p} = <b>${right}</b>, nicht ${d.e[i][k]}.` });
    }
    d.s = [0, 1, 2].map(k => d.e.reduce((a, r) => a + r[k], 0));
    if (types.includes('sum')) {
      const k = R(0, 2), right = d.s[k]; d.s[k] += pick([10, 20, 25, 50, -10, -20, -25]);
      errs.push({ key: `s-${k}`, msg: `${t.short[k]}: Die Ergebnisse ergeben zusammen <b>${right}</b>, nicht ${d.s[k]}.` });
    }
    const mx = Math.max(...d.s), top = d.s.indexOf(mx);
    if (d.s.filter(s => s === mx).length > 1) continue;
    let rec = top;
    if (types.includes('rank')) {
      rec = pick([0, 1, 2].filter(k => k !== top));
      errs.push({ key: 'rank', msg: `Die höchste Summe hat <b>${t.names[top]}</b> (${d.s[top]}) – nicht ${t.names[rec]}.` });
    }
    return { t, d, rec, errs, hints: [] };
  }
  return nfBuild();
}
function nfStart(fixed) { nf = { ...nfBuild(fixed), fixed, sel: new Set(), checked: false }; go('#/nfix/run'); }
function nfDraw() {
  $('#app').classList.add('focus');
  const { t, d } = nf, targets = new Set(nf.errs.map(e => e.key)), hints = new Set(nf.hints);
  const cls = key => {
    const s = nf.sel.has(key);
    if (!nf.checked) return s ? ' sel' : '';
    if (targets.has(key)) return s ? ' hit' : ' miss';
    if (hints.has(key)) return ' hint';
    return s ? ' false' : ' done';
  };
  const fx = (key, val, extra = '') => `<button class="fxc${cls(key)}${extra}" data-k="${key}">${val}</button>`;
  const cell = (i, k) => `${fx(`p-${i}-${k}`, d.p[i][k], ' fp')}<span class="dot">·</span>${fx(`e-${i}-${k}`, d.e[i][k], ' fe')}`;
  const sumCell = k => fx(`s-${k}`, d.s[k], ' fe');
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="nfx">${ico('x')}</button><h2 class="grow" style="font-size:1.05rem">Fehler-Detektiv</h2></div>
    <div class="dscore"><span class="pts">🔎 ${nf.errs.length} Fehler versteckt</span><span class="muted" style="font-size:.85rem">${nf.sel.size} angetippt</span></div>
    <div class="card autext" style="margin-bottom:10px"><b>${t.firma}</b> · ${t.stelle}${nf.cte ? '<div class="muted" style="font-size:.84rem;margin-top:4px">Das Lösungsblatt aus dem Unterricht – genau so ausgefüllt.</div>' : ''}</div>
    <div class="qcard nfwrap" style="padding:12px 10px">${ntable(t, cell, sumCell, { wcell: i => fx(`w-${i}`, d.w[i]), wsum: fx('wsum', 100) })}
      <div class="nrec">Empfehlung der Personalabteilung: ${fx('rank', t.names[nf.rec], ' fr')}</div></div>
    <div class="actions" id="nfa"></div>`;
  $('#nfx').onclick = () => modal('Prüfung abbrechen?', 'Dieses Blatt wird nicht gewertet.', [['Weiter prüfen', 'btn', null], ['Abbrechen', 'btn bad', () => { nf = null; go('#/nfix'); }]]);
  const act = $('#nfa');
  if (!nf.checked) {
    view().querySelector('.nfwrap').onclick = e => {
      const b = e.target.closest('.fxc'); if (!b) return;
      const k = b.dataset.k; nf.sel.has(k) ? nf.sel.delete(k) : nf.sel.add(k);
      b.classList.toggle('sel', nf.sel.has(k)); vib(5);
      $('.dscore .muted').textContent = `${nf.sel.size} angetippt`;
    };
    act.innerHTML = `<button class="btn primary big block" id="nfchk">Prüfen</button><p class="muted" style="text-align:center;font-size:.8rem;margin:8px 0 0">Tippe ein Feld nochmal an, um die Markierung zu entfernen.</p>`;
    $('#nfchk').onclick = nfCheck;
    return;
  }
  const hits = nf.errs.filter(e => nf.sel.has(e.key)).length, falseN = [...nf.sel].filter(k => !targets.has(k) && !hints.has(k)).length;
  act.innerHTML = `<div class="fb ${hits === nf.errs.length && !falseN ? 'ok' : 'no'}"><b class="h">${hits === nf.errs.length && !falseN ? 'Alle Fehler gefunden! 🕵️' : `${hits} von ${nf.errs.length} gefunden${falseN ? ` · ${falseN} × falscher Alarm` : ''}`}</b>
    <ul class="nferr">${nf.errs.map(e => `<li class="${nf.sel.has(e.key) ? 'ok' : 'no'}">${nf.sel.has(e.key) ? '✓' : '✗'} ${e.msg}</li>`).join('')}</ul>
    ${nf.cte ? '<div class="sol">💡 Hinweis (gelb): 0 Punkte liegen eigentlich außerhalb der Skala 1–5. Im Unterricht stehen sie für „aus der Bewerbung nicht erkennbar“ – deshalb zählen sie hier nicht als Fehler.</div>' : ''}
    <div class="legendfx"><span class="hit">gefunden</span><span class="miss">übersehen</span><span class="false">falscher Alarm</span></div></div>
    <button class="btn primary big block" id="nfn">Nächstes Blatt</button><button class="btn ghost block" id="nfb" style="margin-top:8px">Zurück zum Scoring</button>`;
  $('#nfn').onclick = () => nfStart();
  $('#nfb').onclick = () => { nf = null; go('#/scoring'); };
}
function nfCheck() {
  if (!nf.sel.size) { toast('Tippe zuerst die Felder an, die du für falsch hältst', 2200); return; }
  const targets = new Set(nf.errs.map(e => e.key)), hints = new Set(nf.hints);
  const hits = nf.errs.filter(e => nf.sel.has(e.key)).length, falseN = [...nf.sel].filter(k => !targets.has(k) && !hints.has(k)).length;
  const perfect = hits === nf.errs.length && !falseN;
  nf.checked = true;
  S.nfx.n++; S.nfx.found += hits; if (perfect) S.nfx.perfect++;
  if (nf.cte && hits) S.fixd.ctef = Date.now();
  const xp = Math.max(1, hits * 8 - falseN * 3 + (perfect ? 6 : 0)); addXP(xp); flyXP('+' + xp);
  nf.errs.forEach(e => logAnswer(nf.sel.has(e.key)));
  save(); vib(perfect ? 16 : [30, 40, 30]);
  if (perfect) confetti();
  nfDraw();
  setTimeout(() => { const b = $('#nfn'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
  checkBadges();
}

// ───────────── Scoring-Sprint ─────────────
let ns = null;
function nsTask() {
  const kind = pick(['prod', 'prod', 'back', 'miss', 'sum', 'pct', 'plus']);
  const w = R(1, 8) * 5, p = R(1, 5);
  switch (kind) {
    case 'prod': return { q: `Gewichtung <b>${w} %</b>, Bewertung <b>${p} Punkte</b>. Wie lautet das Ergebnis?`, ans: w * p, unit: '', sol: `${w} · ${p} = ${w * p}` };
    case 'back': return { q: `Ergebnis <b>${w * p}</b> bei einer Gewichtung von <b>${w} %</b>. Wie viele Punkte hat der Bewerber bekommen?`, ans: p, unit: 'Punkte', sol: `${w * p} : ${w} = ${p}` };
    case 'miss': { const ws = nwWeights(R(4, 5)), last = ws.pop(); return { q: `Gewichtungen: <b>${ws.join(' %, ')} %</b> und ein weiteres Kriterium. Wie groß muss dessen Gewichtung sein?`, ans: last, unit: '%', sol: `100 − (${ws.join(' + ')}) = ${last} %` }; }
    case 'sum': { const ws = nwWeights(3), ps = ws.map(() => R(1, 5)), s = ws.reduce((a, x, i) => a + x * ps[i], 0); return { q: `Ein Bewerber: <b>${ws.map((x, i) => `${x} % × ${ps[i]}`).join(' · ')}</b> (Gewichtung × Punkte). Wie hoch ist seine Summe?`, ans: s, unit: '', sol: `${ws.map((x, i) => `${x} · ${ps[i]}`).join(' + ')} = ${ws.map((x, i) => x * ps[i]).join(' + ')} = ${s}` }; }
    case 'pct': { const s = R(20, 100) * 5; return { q: `Summe <b>${s}</b> bei höchstens 500 möglichen Punkten. Wie viel Prozent des Höchstwerts sind das?`, ans: s / 5, unit: '%', sol: `${s} : 500 · 100 = ${String(s / 5).replace('.', ',')} %` }; }
    default: { const p1 = R(1, 4), p2 = R(p1 + 1, 5); return { q: `Ein Bewerber hat bei einem Kriterium mit <b>${w} %</b> nur <b>${p1} Punkte</b>. Um wie viel steigt seine Summe, wenn er dort <b>${p2} Punkte</b> bekommt?`, ans: w * (p2 - p1), unit: 'Punkte', sol: `${w} · (${p2} − ${p1}) = ${w * (p2 - p1)}` }; }
  }
}
function nsprintView(arg) {
  if (arg === 'run') return ns ? nsDraw() : location.replace('#/nsprint');
  ns = null;
  const s = S.nsp;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/scoring'">${ico('back')}</button><h2>Scoring-Sprint</h2></div>
  <div class="card nt-hero" style="text-align:center"><div style="font-size:2.6rem">⚡</div>
    <p style="margin:6px 0 0"><b>10 kurze Rechnungen</b> rund um die Scoring-Tabelle: Ergebnis, Punkte rückwärts, fehlende Gewichtung, Summe, Prozent vom Höchstwert. Danach siehst du den Rechenweg.</p>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${s.n}</b><span>Runden</span></div><div class="stat"><b>${s.best}/10</b><span>Bestwert</span></div><div class="stat"><b>${s.ok}</b><span>richtig gesamt</span></div></div></div>
  <button class="btn primary big block" id="nss" style="margin-top:14px">⚡ Los geht’s</button>`;
  $('#nss').onclick = nsStart;
}
function nsStart() { ns = { tasks: [...Array(10)].map(nsTask), i: 0, ok: 0, xp: 0, streak: 0, wrong: [] }; go('#/nsprint/run'); }
function nsDraw() {
  if (ns.i >= ns.tasks.length) return nsResult();
  $('#app').classList.add('focus');
  const t = ns.tasks[ns.i];
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="nsx">${ico('x')}</button><div class="bar"><i style="width:${ns.i / ns.tasks.length * 100}%"></i></div><div class="cnt">${ns.i + 1}/${ns.tasks.length}</div></div>
    <div class="dscore"><span class="pts">⚡ ${ns.ok} richtig</span><span>${ns.streak >= 2 ? `🔥 ${ns.streak} in Folge` : ''}</span></div>
    <div class="qcard"><div class="q">${t.q}</div>
      <form class="tin num" id="nsf"><input class="tinp" id="nsi" inputmode="decimal" autocomplete="off" placeholder="Ergebnis" enterkeyhint="done">${t.unit ? `<span class="post">${t.unit}</span>` : ''}</form></div>
    <div class="actions" id="nsa"><button class="btn primary big block" id="nsc">Prüfen</button></div>`;
  $('#nsx').onclick = () => modal('Sprint beenden?', 'Die bisher gelösten Aufgaben bleiben gezählt.', [['Weiterrechnen', 'btn', null], ['Beenden', 'btn bad', () => { ns.tasks = ns.tasks.slice(0, ns.i); nsResult(); }]]);
  const inp = $('#nsi'); inp.focus({ preventScroll: true });
  let done = false;
  const chk = () => {
    if (done) return;
    const v = nwParse(inp.value);
    if (isNaN(v)) { inp.focus(); toast('Bitte eine Zahl eingeben', 1500); return; }
    done = true;
    const ok = Math.abs(v - t.ans) < 0.51;
    inp.disabled = true; inp.classList.add(ok ? 'ok' : 'no');
    if (ok) { ns.ok++; ns.streak++; S.nsp.ok++; } else { ns.streak = 0; ns.wrong.push(t); }
    $('.dscore').innerHTML = `<span class="pts">⚡ ${ns.ok} richtig</span><span>${ns.streak >= 2 ? `🔥 ${ns.streak} in Folge` : ''}</span>`;
    const xp = ok ? 5 + (ns.streak >= 3 ? 2 : 0) : 1; ns.xp += xp; addXP(xp); flyXP('+' + xp); logAnswer(ok); save(); vib(ok ? 12 : [30, 40, 30]);
    $('#nsa').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="h">${ok ? pick(['Richtig! ✅', 'Stimmt! 🎯', 'Sauber! 💪']) : 'Leider falsch'}</b>${ok ? '' : `<div>Richtig: <b>${String(t.ans).replace('.', ',')}${t.unit ? ' ' + t.unit : ''}</b></div>`}<div class="sol">📝 ${t.sol}</div></div><button class="btn primary big block" id="nsn">${ns.i + 1 < ns.tasks.length ? 'Nächste Aufgabe' : 'Ergebnis ansehen'}</button>`;
    $('#nsn').onclick = () => { ns.i++; nsDraw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    setTimeout(() => $('#nsn') && $('#nsn').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };
  $('#nsc').onclick = chk;
  $('#nsf').onsubmit = e => { e.preventDefault(); chk(); };
}
function nsResult() {
  const n = ns.tasks.length, pct = n ? Math.round(ns.ok / n * 100) : 0;
  if (!ns.saved) { ns.saved = true; if (n) { S.nsp.n++; if (n === 10) S.nsp.best = Math.max(S.nsp.best, ns.ok); } save(); }
  $('#app').classList.remove('focus');
  view().innerHTML = `<div class="result"><div class="big-emoji">${pct >= 90 ? '🏆' : pct >= 70 ? '⚡' : '📐'}</div><h2>${pct >= 90 ? 'Rechenprofi!' : pct >= 70 ? 'Stark gerechnet!' : n ? 'Weiter üben – das wird!' : 'Runde beendet'}</h2><div class="muted">Scoring-Sprint</div>
    ${ring(pct, 'richtig', 150)}
    <div class="statgrid"><div class="stat"><b>${ns.ok}/${n}</b><span>richtig</span></div><div class="stat"><b>+${ns.xp}</b><span>XP</span></div><div class="stat"><b>${S.nsp.best}/10</b><span>Bestwert</span></div></div>
    <div class="stack" style="margin-top:18px"><button class="btn primary big block" id="nsa2">Neue Runde</button><button class="btn ghost block" id="nsh">Zurück zum Scoring</button></div>
    ${ns.wrong.length ? `<div class="wrongs"><div class="sec-title">Rechenwege zum Nachlesen</div>${ns.wrong.map(t => `<div class="wrong"><div class="wq">${strip(t.q)}</div><div class="wa">${t.sol}</div></div>`).join('')}</div>` : ''}</div>`;
  if (pct >= 80 && n) confetti();
  $('#nsa2').onclick = nsStart;
  $('#nsh').onclick = () => { ns = null; go('#/scoring'); };
  checkBadges();
}

// ───────────── Gewichtungs-Labor ─────────────
const LAB_M = [
  { id: 'fix', e: '🔧', t: 'Bring die Gewichtung auf genau 100 %', d: 'Auf dem Unterrichtsblatt sind es 110 %.', ok: (w, s) => w === 100 },
  { id: 'kevin', e: '🔀', t: 'Bring Kevin vor Markus (mit 100 %)', d: 'Welche Kriterien müsstest du dafür hoch gewichten?', ok: (w, s) => w === 100 && s[2] > s[1] },
  { id: 'tie', e: '🤝', t: 'Gleichstand zwischen Laura und Kevin (mit 100 %)', d: 'Tipp: In welchen Kriterien sind die beiden gleich gut?', ok: (w, s) => w === 100 && s[0] === s[2] },
  { id: 'imp', e: '🧩', t: 'Bring Markus vor Laura', d: 'Probier es – und wenn du glaubst, es geht nicht: Auflösung.', manual: true },
];
const labW = () => (Array.isArray(S.lab.w) && S.lab.w.length === CTE.crit.length ? S.lab.w : (S.lab.w = CTE.crit.map(c => c.w)));
const labSums = w => [0, 1, 2].map(k => CTE.crit.reduce((a, c, i) => a + w[i] * c.p[k], 0));
function laborView() {
  const w = labW();
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/scoring'">${ico('back')}</button><h2>Gewichtungs-Labor</h2></div>
  <p class="muted" style="font-size:.86rem;margin:0 4px 10px">Die Punkte der drei Bewerber stammen aus der <b>Unterrichts-NWA</b> und bleiben fest. Du bestimmst nur die <b>Gewichtung</b> – und siehst sofort, wer vorne liegt.</p>
  <div class="card lab-res" id="labres"></div>
  <div class="card lab-sl">${CTE.crit.map((c, i) => `<div class="slrow"><div class="slh"><b>${c.n}</b><span class="chip-s ${c.s ? 'soft' : 'hard'}">${c.s ? 'Soft' : 'Hard'}</span><span class="slp">L ${c.p[0]} · M ${c.p[1]} · K ${c.p[2]}</span><span class="slv" id="slv${i}">${w[i]} %</span></div><input type="range" min="0" max="50" step="5" value="${w[i]}" data-i="${i}" aria-label="Gewichtung ${c.n}"></div>`).join('')}
    <div class="btngrid" style="margin-top:12px"><button class="btn" id="labreset">↩︎ Wie im Unterricht</button><button class="btn" id="labnorm">⚖️ Auf 100 % bringen</button></div></div>
  <div class="sec-title">Missionen</div>
  <div class="card lab-m" id="labm"></div>
  <div class="sec-title">Was lernt man daraus?</div>
  <div class="card"><ul class="rules"><li>Die <b>Gewichtung</b> entscheidet mit, wer vorne liegt – und die legen Menschen fest. Deshalb: <b>absolute Objektivität nicht möglich</b>.</li><li>Wer in <b>jedem</b> Kriterium mindestens so gut ist wie ein anderer, gewinnt bei <b>jeder</b> Gewichtung (Laura gegenüber Markus und Kevin).</li><li>Ein Kriterium, in dem <b>alle gleich</b> abschneiden (Pünktlichkeit: alle 0), ändert an der Reihenfolge nichts – es kostet nur Gewicht.</li><li>Darum Kriterien und Gewichtung aus dem <b>Anforderungsprofil</b> ableiten und in der Präsentation <b>begründen</b>.</li></ul></div>`;
  const upd = () => labUpdate();
  view().querySelectorAll('input[type=range]').forEach(r => {
    r.addEventListener('input', () => { const i = +r.dataset.i; labW()[i] = +r.value; $('#slv' + i).textContent = r.value + ' %'; upd(); });
    r.addEventListener('change', () => save());
  });
  $('#labreset').onclick = () => { S.lab.w = CTE.crit.map(c => c.w); save(); laborView(); };
  $('#labnorm').onclick = () => {
    const cur = labW(), tot = cur.reduce((a, b) => a + b, 0);
    let nw = tot ? cur.map(x => Math.round(x / tot * 100 / 5) * 5) : cur.map(() => 15);
    let diff = 100 - nw.reduce((a, b) => a + b, 0), guard = 0;
    while (diff !== 0 && guard++ < 40) { const i = diff > 0 ? nw.indexOf(Math.max(...nw)) : nw.indexOf(Math.max(...nw)); nw[i] += diff > 0 ? 5 : -5; diff += diff > 0 ? -5 : 5; }
    S.lab.w = nw.map(x => Math.max(0, Math.min(50, x))); save(); laborView(); toast('⚖️ Verhältnisse beibehalten, Summe = 100 %');
  };
  labUpdate(true);
}
function labUpdate(first) {
  const w = labW(), ws = w.reduce((a, b) => a + b, 0), s = labSums(w), order = [0, 1, 2].sort((a, b) => s[b] - s[a]);
  const medal = k => { const r = order.indexOf(k); return s[k] === s[order[0]] ? '🥇' : r === 1 || s[k] === s[order[1]] ? '🥈' : '🥉'; };
  const mx = Math.max(500, ...s);
  $('#labres').innerHTML = `<div class="labsum ${ws === 100 ? 'ok' : 'no'}">Summe der Gewichtungen: <b>${ws} %</b> ${ws === 100 ? '✓' : `– ${ws > 100 ? 'zu viel' : 'zu wenig'}, muss 100 % sein`}</div>
    ${[0, 1, 2].map(k => `<div class="labbar"><span class="ln">${medal(k)} ${CTE.short[k]}</span><span class="lb"><i class="k${k}" style="width:${s[k] / mx * 100}%"></i></span><b>${s[k]}</b></div>`).join('')}`;
  let fresh = null;
  LAB_M.forEach(m => { if (!m.manual && !S.lab[m.id] && m.ok(ws, s)) { S.lab[m.id] = Date.now(); fresh = m; } });
  if (fresh) { addXP(15); save(); vib(18); toast(`🎉 Mission geschafft: ${fresh.e} ${fresh.t}`, 3200); if (LAB_M.every(m => S.lab[m.id])) confetti(); checkBadges(); }
  if (first || fresh) labMissions();
}
function labMissions() {
  $('#labm').innerHTML = LAB_M.map(m => `<div class="labmi${S.lab[m.id] ? ' done' : ''}"><span class="lme">${S.lab[m.id] ? '✅' : m.e}</span><div class="grow"><b>${m.t}</b><div class="muted" style="font-size:.82rem">${m.d}</div>${m.manual ? `<button class="btn ghost" id="labimp" style="margin-top:6px;padding:6px 12px;min-height:0">${S.lab.imp ? 'Auflösung nochmal ansehen' : 'Geht nicht? Auflösung zeigen'}</button>` : ''}</div></div>`).join('');
  $('#labimp').onclick = () => {
    const first = !S.lab.imp;
    if (first) { S.lab.imp = Date.now(); addXP(10); save(); }
    modal('Richtig – das geht nicht! 🧩', 'Laura hat in <b>jedem</b> Kriterium mindestens so viele Punkte wie Markus (Pünktlichkeit 0 = 0, logisches Denken 3 = 3, sonst ist Laura vorn). Egal wie du gewichtest – ihre Summe ist nie kleiner. Mit der Gewichtung kann man also viel verschieben, aber nicht alles.', [['Verstanden', 'btn primary', () => { labMissions(); checkBadges(); }]]);
  };
}

// ───────────── Eigene Scoring-Tabelle ─────────────
const ownDefault = () => ({ t: 'Welches Jobangebot passt besser?', c: [{ n: 'Gehalt', w: 30 }, { n: 'Entfernung', w: 20 }, { n: 'Weiterbildung', w: 20 }, { n: 'Arbeitsklima', w: 30 }], o: ['Angebot A', 'Angebot B'], p: [[3, 4], [5, 2], [2, 4], [4, 3]] });
const own = () => (S.own && Array.isArray(S.own.c) ? S.own : (S.own = ownDefault()));
function eigeneView() {
  const o = own();
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/scoring'">${ico('back')}</button><h2>Eigene Scoring-Tabelle</h2></div>
  <p class="muted" style="font-size:.86rem;margin:0 4px 10px">Für deine eigenen Entscheidungen – wird nur auf diesem Gerät gespeichert.</p>
  <div class="card"><input class="owninp ot" id="ot" value="${escH(o.t)}" aria-label="Titel" maxlength="60"></div>
  <div class="card own-res" id="ownres" style="margin-top:12px"></div>
  <div class="sec-title">Kriterien &amp; Gewichtung</div>
  <div class="card">${o.c.map((c, i) => `<div class="ownrow"><input class="owninp" data-cn="${i}" value="${escH(c.n)}" maxlength="30" aria-label="Kriterium"><input class="owninp ow" data-cw="${i}" value="${c.w}" inputmode="numeric" aria-label="Gewichtung"><span class="muted">%</span>${o.c.length > 2 ? `<button class="iconbtn sm" data-cdel="${i}" aria-label="entfernen">${ico('x')}</button>` : ''}</div>`).join('')}
    ${o.c.length < 8 ? '<button class="btn ghost block" id="cadd" style="margin-top:8px">＋ Kriterium</button>' : ''}</div>
  <div class="sec-title">Möglichkeiten bewerten (1 – 5 Punkte)</div>
  ${o.o.map((name, k) => `<div class="card ownopt"><div class="ownrow"><input class="owninp on" data-on="${k}" value="${escH(name)}" maxlength="30" aria-label="Name">${o.o.length > 2 ? `<button class="iconbtn sm" data-odel="${k}" aria-label="entfernen">${ico('x')}</button>` : ''}</div>
    ${o.c.map((c, i) => `<div class="ownpts"><span>${escH(c.n)}</span><div class="seg5" data-pi="${i}" data-pk="${k}">${[1, 2, 3, 4, 5].map(v => `<button data-v="${v}" class="${o.p[i][k] === v ? 'on' : ''}">${v}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
  <div class="btngrid" style="margin-top:12px">${o.o.length < 4 ? '<button class="btn" id="oadd">＋ Möglichkeit</button>' : '<span></span>'}<button class="btn ghost" id="oreset" style="color:var(--bad)">Neu anfangen</button></div>`;
  const rerender = () => { const y = window.scrollY; save(); eigeneView(); window.scrollTo(0, y); };
  $('#ot').oninput = e => { o.t = e.target.value; save(); };
  view().querySelectorAll('[data-cn]').forEach(el => el.oninput = () => { o.c[+el.dataset.cn].n = el.value; save(); ownRes(); });
  view().querySelectorAll('[data-cn]').forEach(el => el.onchange = rerender);
  view().querySelectorAll('[data-cw]').forEach(el => el.oninput = () => { const v = parseInt(el.value, 10); o.c[+el.dataset.cw].w = isNaN(v) ? 0 : Math.max(0, Math.min(100, v)); save(); ownRes(); });
  view().querySelectorAll('[data-on]').forEach(el => el.oninput = () => { o.o[+el.dataset.on] = el.value; save(); ownRes(); });
  view().querySelectorAll('[data-cdel]').forEach(b => b.onclick = () => { const i = +b.dataset.cdel; o.c.splice(i, 1); o.p.splice(i, 1); rerender(); });
  view().querySelectorAll('[data-odel]').forEach(b => b.onclick = () => { const k = +b.dataset.odel; o.o.splice(k, 1); o.p.forEach(r => r.splice(k, 1)); rerender(); });
  view().querySelectorAll('.seg5').forEach(sg => sg.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +sg.dataset.pi, k = +sg.dataset.pk; o.p[i][k] = +b.dataset.v; sg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); vib(5); save(); ownRes(); });
  const ca = $('#cadd'); if (ca) ca.onclick = () => { o.c.push({ n: 'Neues Kriterium', w: 0 }); o.p.push(o.o.map(() => 3)); rerender(); };
  const oa = $('#oadd'); if (oa) oa.onclick = () => { o.o.push(`Möglichkeit ${'ABCD'[o.o.length]}`); o.p.forEach(r => r.push(3)); rerender(); };
  $('#oreset').onclick = () => modal('Neu anfangen?', 'Deine eigene Tabelle wird auf das Beispiel zurückgesetzt.', [['Abbrechen', 'btn', null], ['Zurücksetzen', 'btn bad', () => { S.own = ownDefault(); save(); eigeneView(); }]]);
  ownRes();
}
function ownRes() {
  const o = own(), ws = o.c.reduce((a, c) => a + (c.w || 0), 0), s = o.o.map((_, k) => o.c.reduce((a, c, i) => a + (c.w || 0) * o.p[i][k], 0));
  const mx = Math.max(...s, 1), best = s.indexOf(Math.max(...s)), tie = s.filter(v => v === s[best]).length > 1;
  $('#ownres').innerHTML = `<div class="labsum ${ws === 100 ? 'ok' : 'no'}">Summe der Gewichtungen: <b>${ws} %</b> ${ws === 100 ? '✓' : '– sollte 100 % sein'}</div>
    ${o.o.map((n, k) => `<div class="labbar"><span class="ln">${!tie && k === best ? '🥇 ' : ''}${escH(n) || '–'}</span><span class="lb"><i class="k${k % 3}" style="width:${s[k] / mx * 100}%"></i></span><b>${s[k]}</b></div>`).join('')}
    <div class="muted" style="font-size:.8rem;margin-top:6px">${ws === 100 ? `Höchstwert: 500 · ${tie ? 'Gleichstand – schau dir die Kriterien genauer an.' : `Vorne: ${escH(o.o[best])} (${Math.round(s[best] / 5)} % des Höchstwerts)`}` : 'Erst wenn die Gewichtungen 100 % ergeben, sind die Summen vergleichbar mit dem Blatt.'}</div>`;
}
