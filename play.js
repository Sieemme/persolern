'use strict';
/* Bewerbungs-Spiele (Reiter „Spiele“)
   · Anschreiben-Detektiv: Welcher Fehler vom Infoblatt steckt im Satz? (Sätze u. a. aus den CTE-Anschreiben)
   · Lebenslauf-Doktor: In einem Lebenslauf stecken Fehler – antippen und behandeln
   · Anzeigen-Baukasten: Schnipsel den 5 Bausteinen zuordnen, danach den AGG-Stolperstein finden */

// ───────────── Anschreiben-Detektiv ─────────────
let det = null;
function detView(arg) {
  if (arg === 'run') return det ? detDraw() : location.replace('#/detektiv');
  det = null;
  const d = S.det;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/spiele'">${ico('back')}</button><h2>Anschreiben-Detektiv</h2></div>
  <div class="card nt-hero" style="text-align:center"><div class="artbox" style="max-width:230px;margin:0 auto">${Art.svg('brief')}</div>
    <p style="margin:12px 0 0"><b>10 Sätze</b> aus Anschreiben und Lebensläufen – einige direkt aus den drei Bewerbungen bei der CTE. Welcher <b>Fehler vom Infoblatt</b> steckt drin? Oder ist der Satz <b>gut so</b>?</p>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${d.n}</b><span>Runden</span></div><div class="stat"><b>${d.best}/10</b><span>Bestwert</span></div><div class="stat"><b>${d.ok}</b><span>richtig gesamt</span></div></div></div>
  <button class="btn primary big block" id="dets" style="margin-top:14px">🕵️ Ermittlung starten</button>
  <button class="btn ghost block" id="detn" style="margin-top:8px">${ico('book')} Spickzettel: Fehler &amp; Tipps</button>`;
  $('#dets').onclick = detStart;
  $('#detn').onclick = () => go('#/note/fehler');
}
function detStart() {
  const okOnes = shuffle(DET.filter(x => x[2] === 'ok')).slice(0, R(2, 3));
  const bad = shuffle(DET.filter(x => x[2] !== 'ok')).slice(0, 10 - okOnes.length);
  det = { items: shuffle([...okOnes, ...bad]), i: 0, ok: 0, xp: 0, streak: 0, wrong: [] };
  go('#/detektiv/run');
}
function detDraw() {
  if (det.i >= det.items.length) return detResult();
  $('#app').classList.add('focus');
  const [txt, src, key, why] = det.items[det.i];
  const right = Array.isArray(key) ? key : [key];
  if (!det.opts) {
    const shownRight = pick(right), others = shuffle(Object.keys(FEHLER).filter(k => !right.includes(k)));
    det.opts = shuffle(shownRight === 'ok' ? others.slice(0, 3) : [shownRight, ...others.slice(0, 2)]).concat('ok');
  }
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="detx">${ico('x')}</button><div class="bar"><i style="width:${det.i / det.items.length * 100}%"></i></div><div class="cnt">${det.i + 1}/${det.items.length}</div></div>
    <div class="dscore"><span class="pts">🕵️ ${det.ok} richtig</span><span>${det.streak >= 2 ? `🔥 ${det.streak} in Folge` : ''}</span></div>
    <div class="qcard"><div class="letter"><div class="lsrc">${src}</div><div class="ltxt">„${txt}“</div></div>
      <div class="q" style="margin-top:14px">Welcher Fehler steckt drin?</div>
      <div class="opts" id="dopts">${det.opts.map((k, j) => `<button class="opt" data-k="${k}"><span class="lt">${'ABCD'[j]}</span><span>${k === 'ok' ? '✓ Gut so – kein Fehler' : FEHLER[k].n}</span></button>`).join('')}</div></div>
    <div class="actions" id="deta"></div>`;
  $('#detx').onclick = () => modal('Ermittlung beenden?', 'Die bisher gelösten Sätze bleiben gezählt.', [['Weiter', 'btn', null], ['Beenden', 'btn bad', () => { det.items = det.items.slice(0, det.i); detResult(); }]]);
  const box = $('#dopts');
  box.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || box.classList.contains('locked')) return;
    const k = b.dataset.k, ok = right.includes(k);
    box.classList.add('locked');
    box.querySelectorAll('.opt').forEach(o => o.classList.add(right.includes(o.dataset.k) ? 'ok' : o === b ? 'no' : 'dim'));
    if (ok) { det.ok++; det.streak++; S.det.ok++; } else { det.streak = 0; det.wrong.push(det.items[det.i]); }
    $('.dscore').innerHTML = `<span class="pts">🕵️ ${det.ok} richtig</span><span>${det.streak >= 2 ? `🔥 ${det.streak} in Folge` : ''}</span>`;
    const xp = ok ? 6 + (det.streak >= 3 ? 2 : 0) : 1; det.xp += xp; addXP(xp); flyXP('+' + xp); logAnswer(ok); save(); vib(ok ? 12 : [30, 40, 30]);
    const tipK = right.find(x => x !== 'ok');
    $('#deta').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="h">${ok ? pick(['Fall gelöst! 🕵️', 'Richtig erkannt! ✅', 'Scharf beobachtet! 🔎']) : 'Leider daneben'}</b>
      <div>${right[0] === 'ok' ? '<b>Gut so</b> – ' : `<b>${right.map(x => FEHLER[x].n).join('</b> bzw. <b>')}</b> – `}${why}</div>
      ${tipK ? `<div class="sol">💡 Tipp vom Infoblatt: <b>${FEHLER[tipK].tip}</b></div>` : ''}</div>
      <button class="btn primary big block" id="detnx">${det.i + 1 < det.items.length ? 'Nächster Satz' : 'Ergebnis ansehen'}</button>`;
    $('#detnx').onclick = () => { det.i++; det.opts = null; detDraw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    setTimeout(() => $('#detnx') && $('#detnx').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };
}
function detResult() {
  const n = det.items.length, pct = n ? Math.round(det.ok / n * 100) : 0;
  if (!det.saved) { det.saved = true; if (n) { S.det.n++; if (n === 10) S.det.best = Math.max(S.det.best, det.ok); } save(); }
  $('#app').classList.remove('focus');
  view().innerHTML = `<div class="result"><div class="big-emoji">${pct >= 90 ? '🏆' : pct >= 70 ? '🕵️' : '🔎'}</div><h2>${pct >= 90 ? 'Meisterdetektiv:in!' : pct >= 70 ? 'Gute Spürnase!' : n ? 'Weiter ermitteln!' : 'Ermittlung beendet'}</h2><div class="muted">Anschreiben-Detektiv</div>
    ${ring(pct, 'richtig', 150)}
    <div class="statgrid"><div class="stat"><b>${det.ok}/${n}</b><span>richtig</span></div><div class="stat"><b>+${det.xp}</b><span>XP</span></div><div class="stat"><b>${S.det.best}/10</b><span>Bestwert</span></div></div>
    <div class="stack" style="margin-top:18px"><button class="btn primary big block" id="detag">Neue Runde</button><button class="btn ghost block" id="deth">Zurück zu den Spielen</button></div>
    ${det.wrong.length ? `<div class="wrongs"><div class="sec-title">Zum Nachlesen</div>${det.wrong.map(([t, , k, w]) => { const r = Array.isArray(k) ? k : [k]; return `<div class="wrong"><div class="wq">„${t}“</div><div class="wa">${r[0] === 'ok' ? 'Gut so' : r.map(x => FEHLER[x].n).join(' bzw. ')} – ${w}</div></div>`; }).join('')}</div>` : ''}</div>`;
  if (pct >= 80 && n) confetti();
  $('#detag').onclick = detStart;
  $('#deth').onclick = () => { det = null; go('#/spiele'); };
  checkBadges();
}

// ───────────── Lebenslauf-Doktor ─────────────
let cvd = null;
const CV_GROUPS = ['schule', 'privat', 'job', 'kennt', 'form'];
function cvBuild(errs) {
  const E = new Set(errs), L = [];
  const sec = t => L.push({ sec: t });
  const line = (k, v, err) => L.push({ k, v, err });
  sec('Persönliche Daten');
  line('Name', 'Jonas Berger');
  line('Anschrift', 'Lindenweg 4, 86150 Augsburg');
  line('Kontakt', '0151 2345678 · jonas.berger@beispiel.de');
  line('Geburtsdatum', '14.03.2001 in Augsburg');
  if (E.has('gesund')) line('Gesundheit', 'kerngesund, keine Allergien, Nichtraucher', 'gesund');
  if (E.has('vermoegen')) line('Vermögen', 'Eigentumswohnung (abbezahlt), Bausparvertrag', 'vermoegen');
  if (E.has('religion')) line('Konfession', 'evangelisch', 'religion');
  if (E.has('partei')) line('Politik', 'Mitglied einer Partei, Ortsverband Augsburg-Ost', 'partei');
  sec('Schulbildung');
  if (E.has('grundschule')) line('2007 – 2011', 'Grundschule Augsburg-Hochzoll', 'grundschule');
  line('2011 – 2017', E.has('schulzeit') ? 'Realschule Augsburg, Mittlere Reife · Lieblingsfächer Sport und Werken, Klassensprecher in der 7. Klasse, Abschlussfahrt nach Berlin' : 'Realschule Augsburg, Mittlere Reife', E.has('schulzeit') ? 'schulzeit' : null);
  sec('Berufserfahrung');
  const jobs = [
    ['09/2017 – 02/2021', '<b>Ausbildung zum Industriemechaniker</b>, Kraus Metallbau GmbH, Augsburg · Abschluss: gut', null],
    ['03/2021 – 02/2022', '<b>Industriemechaniker</b>, Kraus Metallbau GmbH · Montage von Baugruppen, Prüfen nach Zeichnung', E.has('chrono') ? 'chrono' : null],
    [E.has('luecke') ? '03/2022 – 02/2024' : '03/2022 – 08/2025', E.has('unkonkret') ? '<b>Servicetechniker</b>, Seitz Fördertechnik GmbH · diverse Tätigkeiten im technischen Bereich' : '<b>Servicetechniker</b>, Seitz Fördertechnik GmbH · Inbetriebnahme und Wartung von Förderanlagen beim Kunden, Fehlersuche an Hydraulik und Steuerung', E.has('luecke') ? 'luecke' : E.has('chrono') ? 'chrono' : E.has('unkonkret') ? 'unkonkret' : null],
  ];
  if (E.has('chrono')) [jobs[1], jobs[2]] = [jobs[2], jobs[1]];
  jobs.forEach(j => line(...j));
  sec('Weiterbildung');
  line('seit 09/2025', '<b>Fachschule für Maschinenbautechnik</b> (Vollzeit), Abschluss staatlich geprüfter Techniker voraussichtlich 07/2027', E.has('luecke') ? 'luecke' : null);
  sec('Kenntnisse & Engagement');
  line('Sprachen', E.has('sprache') ? 'Englisch perfekt – besser als die meisten Muttersprachler' : 'Englisch gut (B2), Deutsch Muttersprache', E.has('sprache') ? 'sprache' : null);
  line('EDV', 'SolidWorks (Grundkenntnisse), MS Office, SAP');
  line('Führerschein', 'Klasse B');
  line('Ehrenamt', E.has('betriebsrat') ? 'seit 2021 aktives Mitglied im Betriebsrat der Seitz Fördertechnik GmbH' : 'seit 2015 Freiwillige Feuerwehr Augsburg-Hochzoll', E.has('betriebsrat') ? 'betriebsrat' : null);
  line('Hobbys', E.has('hobby') ? 'Partys feiern, Computerspiele bis tief in die Nacht' : 'Mountainbiken, 3D-Druck', E.has('hobby') ? 'hobby' : null);
  return L;
}
function cvView(arg) {
  if (arg === 'run') return cvd ? cvDraw() : location.replace('#/cvdoc');
  cvd = null;
  const c = S.cvd;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/spiele'">${ico('back')}</button><h2>Lebenslauf-Doktor</h2></div>
  <div class="card nt-hero" style="text-align:center"><div class="artbox" style="max-width:200px;margin:0 auto">${Art.svg('cvdoc')}</div>
    <p style="margin:12px 0 0">Jonas Berger bewirbt sich als <b>Techniker Maschinenbau</b>. In seinem Lebenslauf stecken <b>4–5 Fehler</b> – Angaben, die nicht hineingehören, Lücken, Unordnung oder Formfehler. <b>Tippe die kranken Stellen an</b> und stell die Diagnose.</p>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${c.n}</b><span>Patienten</span></div><div class="stat"><b>${c.perfect}</b><span>fehlerfrei</span></div><div class="stat"><b>${c.found}</b><span>Fehler gefunden</span></div></div></div>
  <button class="btn primary big block" id="cvs" style="margin-top:14px">🩺 Sprechstunde starten</button>
  <button class="btn ghost block" id="cvn" style="margin-top:8px">${ico('book')} Spickzettel: Lebenslauf</button>`;
  $('#cvs').onclick = cvStart;
  $('#cvn').onclick = () => go('#/note/lebenslauf');
}
function cvStart() {
  const groups = shuffle(CV_GROUPS).slice(0, pick([4, 4, 5]));
  const errs = groups.map(g => pick(Object.keys(CVERR).filter(k => CVERR[k].g === g)));
  cvd = { errs, lines: cvBuild(errs), sel: new Set(), checked: false };
  go('#/cvdoc/run');
}
function cvDraw() {
  $('#app').classList.add('focus');
  const E = new Set(cvd.errs), errOf = id => (id === 'foto' ? (E.has('foto') ? 'foto' : null) : id === 'sig' ? (E.has('unterschrift') ? 'unterschrift' : null) : cvd.lines[id].err);
  const cls = id => {
    const s = cvd.sel.has(String(id)), e = errOf(id);
    if (!cvd.checked) return s ? ' sel' : '';
    return e ? (cvd.errs.some(k => k === e && cvFound(k)) ? ' hit' : ' miss') : s ? ' false' : '';
  };
  const foto = E.has('foto') ? '<span class="cvph sel-bad">🏖️<small>Urlaubs-Selfie</small></span>' : '<span class="cvph">👔<small>Bewerbungsfoto</small></span>';
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="cvx">${ico('x')}</button><h2 class="grow" style="font-size:1.05rem">Lebenslauf-Doktor</h2></div>
    <div class="dscore"><span class="pts">🩺 ${cvd.errs.length} Fehler versteckt</span><span class="muted" style="font-size:.85rem" id="cvcnt">${cvd.sel.size} angetippt</span></div>
    <div class="cvdoc" id="cvdoc">
      <div class="cvhead"><div><div class="cvt">Lebenslauf</div><div class="muted" style="font-size:.8rem">Bewerbung als Techniker Maschinenbau</div></div><button class="cvl cvfoto${cls('foto')}" data-i="foto">${foto}</button></div>
      ${cvd.lines.map((l, i) => l.sec ? `<div class="cvsec">${l.sec}</div>` : `<button class="cvl${cls(i)}" data-i="${i}"><span class="cvk">${l.k}</span><span class="cvv">${l.v}</span></button>`).join('')}
      <button class="cvl cvsig${cls('sig')}" data-i="sig">${E.has('unterschrift') ? '<span class="muted">(hier endet der Lebenslauf)</span>' : '<span>Augsburg, 13.12.2026</span><span class="sigw">Jonas Berger</span>'}</button>
    </div>
    <div class="actions" id="cva"></div>`;
  $('#cvx').onclick = () => modal('Sprechstunde beenden?', 'Dieser Lebenslauf wird nicht gewertet.', [['Weiter', 'btn', null], ['Beenden', 'btn bad', () => { cvd = null; go('#/cvdoc'); }]]);
  const act = $('#cva');
  if (!cvd.checked) {
    $('#cvdoc').onclick = e => {
      const b = e.target.closest('.cvl'); if (!b) return;
      const k = b.dataset.i; cvd.sel.has(k) ? cvd.sel.delete(k) : cvd.sel.add(k);
      b.classList.toggle('sel', cvd.sel.has(k)); vib(5); $('#cvcnt').textContent = `${cvd.sel.size} angetippt`;
    };
    act.innerHTML = `<button class="btn primary big block" id="cvchk">Diagnose stellen</button><p class="muted" style="text-align:center;font-size:.8rem;margin:8px 0 0">Auch das Foto und das Ende des Lebenslaufs kannst du antippen.</p>`;
    $('#cvchk').onclick = cvCheck;
    return;
  }
  const hits = cvd.errs.filter(cvFound).length, falseN = cvFalse();
  const perfect = hits === cvd.errs.length && !falseN;
  act.innerHTML = `<div class="fb ${perfect ? 'ok' : 'no'}"><b class="h">${perfect ? 'Alle Fehler gefunden – Patient geheilt! 🩺' : `${hits} von ${cvd.errs.length} gefunden${falseN ? ` · ${falseN} × falscher Alarm` : ''}`}</b>
    <ul class="nferr">${cvd.errs.map(k => `<li class="${cvFound(k) ? 'ok' : 'no'}">${cvFound(k) ? '✓' : '✗'} <b>${CVERR[k].n}:</b> ${CVERR[k].why}</li>`).join('')}</ul>
    <div class="legendfx"><span class="hit">gefunden</span><span class="miss">übersehen</span><span class="false">falscher Alarm</span></div></div>
    <button class="btn primary big block" id="cvnx">Nächster Patient</button><button class="btn ghost block" id="cvb" style="margin-top:8px">Zurück zu den Spielen</button>`;
  $('#cvnx').onclick = cvStart;
  $('#cvb').onclick = () => { cvd = null; go('#/spiele'); };
}
function cvFound(k) {
  if (k === 'foto') return cvd.sel.has('foto');
  if (k === 'unterschrift') return cvd.sel.has('sig');
  return cvd.lines.some((l, i) => l.err === k && cvd.sel.has(String(i)));
}
function cvFalse() {
  return [...cvd.sel].filter(id => id === 'foto' ? !cvd.errs.includes('foto') : id === 'sig' ? !cvd.errs.includes('unterschrift') : !cvd.lines[+id].err).length;
}
function cvCheck() {
  if (!cvd.sel.size) { toast('Tippe zuerst die Stellen an, die du für falsch hältst', 2200); return; }
  const hits = cvd.errs.filter(cvFound).length, falseN = cvFalse(), perfect = hits === cvd.errs.length && !falseN;
  cvd.checked = true;
  S.cvd.n++; S.cvd.found += hits; if (perfect) S.cvd.perfect++;
  const xp = Math.max(1, hits * 6 - falseN * 3 + (perfect ? 8 : 0)); addXP(xp); flyXP('+' + xp);
  cvd.errs.forEach(k => logAnswer(cvFound(k)));
  save(); vib(perfect ? 16 : [30, 40, 30]);
  if (perfect) confetti();
  cvDraw();
  setTimeout(() => { const b = $('#cvnx'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
  checkBadges();
}

// ───────────── Anzeigen-Baukasten ─────────────
let bk = null;
function bkView(arg) {
  if (arg === 'run') return bk ? bkDraw() : location.replace('#/baukasten');
  bk = null;
  const b = S.bk, doneN = ADS.filter(a => b.done[a.id]).length;
  view().innerHTML = `<div class="top"><button class="iconbtn" onclick="location.hash='#/spiele'">${ico('back')}</button><h2>Anzeigen-Baukasten</h2></div>
  <div class="card nt-hero" style="text-align:center"><div class="artbox" style="max-width:230px;margin:0 auto">${Art.svg('baukasten')}</div>
    <p style="margin:12px 0 0">Eine Stellenanzeige liegt in <b>Schnipseln</b> auf dem Tisch. Ordne jeden Schnipsel einem der <b>5 Bausteine</b> zu – danach suchst du den <b>AGG-Stolperstein</b> (falls es einen gibt).</p>
    <div class="bklegend">${BLOCKS.map(x => `<span><b>${x.e}</b> ${x.n}</span>`).join('')}</div>
    <div class="statgrid" style="margin-top:14px"><div class="stat"><b>${b.n}</b><span>gebaut</span></div><div class="stat"><b>${b.perfect}</b><span>fehlerfrei</span></div><div class="stat"><b>${doneN}/${ADS.length}</b><span>Anzeigen</span></div></div></div>
  <div class="tlist" style="margin-top:14px">${ADS.map(a => `<button class="titem" data-ad="${a.id}"><div class="thumb emo">${b.done[a.id] ? '✅' : '📰'}</div><div class="grow"><b>${a.job}</b><div class="meta" style="margin:2px 0 0">${a.firma}${a.note ? ` · ${a.note}` : ''}</div></div><span class="go">${ico('play')}</span></button>`).join('')}</div>`;
  view().querySelectorAll('[data-ad]').forEach(x => x.onclick = () => bkStart(x.dataset.ad));
}
function bkStart(id) {
  const ad = ADS.find(a => a.id === id) || pick(ADS);
  bk = { ad, order: shuffle(ad.s.map((_, i) => i)), as: {}, checked: false, phase: 'sort', xp: 0 };
  go('#/baukasten/run');
}
function bkDraw() {
  $('#app').classList.add('focus');
  const { ad } = bk, n = ad.s.length, done = Object.keys(bk.as).length;
  const rowCls = i => !bk.checked ? '' : bk.as[i] === ad.s[i][1] ? ' ok' : ' no';
  view().innerHTML = `<div class="sbar"><button class="iconbtn" id="bkx">${ico('x')}</button><div class="bar"><i style="width:${bk.phase === 'sort' ? done / n * 70 : 85}%"></i></div><div class="cnt">${bk.phase === 'sort' ? `${done}/${n}` : 'AGG'}</div></div>
    <div class="card autext"><b>${ad.job}</b><div class="muted" style="font-size:.84rem">${ad.firma}</div></div>
    ${bk.phase === 'sort' ? `<div class="bklegend" style="margin:10px 0">${BLOCKS.map(x => `<span><b>${x.e}</b> ${x.n}</span>`).join('')}</div>
    <div class="bkrows" id="bkrows">${bk.order.map(i => `<div class="bkrow${rowCls(i)}"><div class="bks">${ad.s[i][0]}</div><div class="bkb" data-i="${i}">${BLOCKS.map((x, j) => `<button data-j="${j}" class="${bk.as[i] === j ? 'on' : ''}${bk.checked && ad.s[i][1] === j ? ' right' : ''}" aria-label="${x.n}">${x.e}</button>`).join('')}</div>${bk.checked && bk.as[i] !== ad.s[i][1] ? `<div class="bkfix">→ gehört zu <b>${BLOCKS[ad.s[i][1]].e} ${BLOCKS[ad.s[i][1]].n}</b></div>` : ''}</div>`).join('')}</div>` : bkAd()}
    <div class="actions" id="bka"></div>`;
  $('#bkx').onclick = () => modal('Baukasten verlassen?', 'Diese Anzeige wird nicht gewertet.', [['Weiterbauen', 'btn', null], ['Verlassen', 'btn bad', () => { bk = null; go('#/baukasten'); }]]);
  const act = $('#bka');
  if (bk.phase === 'sort' && !bk.checked) {
    $('#bkrows').onclick = e => {
      const b = e.target.closest('button[data-j]'); if (!b) return;
      const i = +b.parentNode.dataset.i, j = +b.dataset.j;
      bk.as[i] = j; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); vib(5);
      const d = Object.keys(bk.as).length; $('.sbar .cnt').textContent = `${d}/${n}`; $('.sbar .bar i').style.width = d / n * 70 + '%';
      $('#bkchk').disabled = d < n;
    };
    act.innerHTML = `<button class="btn primary big block" id="bkchk"${done < n ? ' disabled' : ''}>Prüfen</button>`;
    $('#bkchk').onclick = bkCheck;
    return;
  }
  if (bk.phase === 'sort') {
    const right = ad.s.filter((s, i) => bk.as[i] === s[1]).length;
    act.innerHTML = `<div class="fb ${right === n ? 'ok' : 'no'}"><b class="h">${right === n ? 'Alles am richtigen Platz! 🧱' : `${right} von ${n} richtig`}</b>${right === n ? '' : '<div>Die richtige Zuordnung steht jetzt bei den falschen Schnipseln.</div>'}</div>
      <button class="btn primary big block" id="bkn">Weiter: fertige Anzeige &amp; AGG-Check</button>`;
    $('#bkn').onclick = () => { bk.phase = 'agg'; bkDraw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    return;
  }
  // AGG-Check
  if (!bk.aggOpts) {
    const others = shuffle(ad.s.map((_, i) => i).filter(i => i !== ad.agg)).slice(0, ad.agg >= 0 ? 2 : 3);
    bk.aggOpts = shuffle(ad.agg >= 0 ? [ad.agg, ...others] : others).concat(-1);
  }
  act.innerHTML = `<div class="card"><div class="q" style="margin:0 0 10px">Welche Formulierung verstößt gegen das <b>AGG</b> (Allgemeines Gleichbehandlungsgesetz)?</div><div class="opts" id="bko">${bk.aggOpts.map((i, j) => `<button class="opt" data-i="${i}"><span class="lt">${'ABCD'[j]}</span><span>${i < 0 ? 'Keine – die Anzeige ist in Ordnung' : `„${ad.s[i][0]}“`}</span></button>`).join('')}</div></div><div id="bkr"></div>`;
  const box = $('#bko');
  box.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || box.classList.contains('locked')) return;
    const i = +b.dataset.i, ok = i === ad.agg;
    box.classList.add('locked');
    box.querySelectorAll('.opt').forEach(o => o.classList.add(+o.dataset.i === ad.agg ? 'ok' : o === b ? 'no' : 'dim'));
    bk.aggOk = ok; logAnswer(ok); vib(ok ? 14 : [30, 40, 30]);
    if (ok) { bk.xp += 10; addXP(10); flyXP('+10'); }
    const right = ad.s.filter((s, k) => bk.as[k] === s[1]).length, perfect = right === ad.s.length && ok;
    S.bk.n++; if (perfect) S.bk.perfect++; S.bk.done[ad.id] = Date.now(); save();
    $('#bkr').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="h">${ok ? 'Richtig! ⚖️' : 'Nicht ganz'}</b><div>${ad.agg >= 0 ? ad.why : 'Hier ist alles neutral formuliert: <b>(m/w/d)</b> im Titel, keine Altersangaben, keine Herkunft. So soll es sein.'}</div></div>
      <div class="statgrid" style="margin:12px 0"><div class="stat"><b>${right}/${ad.s.length}</b><span>Schnipsel richtig</span></div><div class="stat"><b>${ok ? '✓' : '✗'}</b><span>AGG-Check</span></div><div class="stat"><b>+${bk.xp}</b><span>XP</span></div></div>
      <button class="btn primary big block" id="bknx">Nächste Anzeige</button><button class="btn ghost block" id="bkb" style="margin-top:8px">Zurück zum Baukasten</button>`;
    if (perfect) confetti();
    const next = ADS.find(a => !S.bk.done[a.id]) || pick(ADS.filter(a => a.id !== ad.id));
    $('#bknx').onclick = () => bkStart(next.id);
    $('#bkb').onclick = () => { bk = null; go('#/baukasten'); };
    setTimeout(() => $('#bknx') && $('#bknx').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    checkBadges();
  };
}
function bkAd() {
  const { ad } = bk;
  return `<div class="adbox" style="margin-top:12px"><div class="ad-h">${ad.job}</div>
    ${BLOCKS.map((b, j) => `<p><span class="ad-b b${j + 1}">${b.e} ${b.n}</span> ${j === 0 ? `<b>${ad.firma}</b> – ` : ''}${ad.s.filter(s => s[1] === j).map(s => s[0]).join(' · ')}</p>`).join('')}</div>`;
}
function bkCheck() {
  const { ad } = bk, n = ad.s.length;
  if (Object.keys(bk.as).length < n) return;
  const right = ad.s.filter((s, i) => bk.as[i] === s[1]).length;
  bk.checked = true;
  const xp = right * 2; bk.xp += xp; addXP(xp); flyXP('+' + xp);
  ad.s.forEach((s, i) => logAnswer(bk.as[i] === s[1]));
  save(); vib(right === n ? 16 : [30, 40, 30]);
  bkDraw();
  setTimeout(() => { const b = $('#bkn'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
}
