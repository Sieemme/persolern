'use strict';
/* Skizzen für PersoLern (Personalbeschaffung, Stellenanzeige, Bewerbungsmappe, Nutzwertanalyse).
   Alle Farben kommen aus CSS-Klassen (.art …), damit Hell/Dunkel automatisch passt.
   Art.svg(name, o) → SVG-String */
const Art = (() => {
  const f = n => Math.round(n * 10) / 10;
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;');
  const svg = (w, h, inner, cls = '') => `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
  const T = (x, y, s, cls = '', a = 'middle') => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" class="${cls}">${esc(s)}</text>`;
  const ah = (x, y, ang, cls = 'ahd', L = 8, W = 4.2) => {
    const c = Math.cos(ang), s = Math.sin(ang), bx = x - c * L, by = y - s * L;
    return `<path class="${cls}" d="M${f(x)},${f(y)}L${f(bx - s * W)},${f(by + c * W)}L${f(bx + s * W)},${f(by - c * W)}Z"/>`;
  };
  const arrow = (x1, y1, x2, y2, cls = 'ln', hcls = 'ahd', L = 8) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return `<path class="${cls}" d="M${f(x1)},${f(y1)}L${f(x2 - Math.cos(a) * L * 0.7)},${f(y2 - Math.sin(a) * L * 0.7)}"/>` + ah(x2, y2, a, hcls, L, L * 0.5);
  };
  const box = (x, y, w, h, cls = 'bx', r = 8) => `<rect class="${cls}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}"/>`;
  const lines = (x, y, w, n, gap = 9, cls = 'tln') => [...Array(n)].map((_, i) => `<path class="${cls}" d="M${f(x)},${f(y + i * gap)}H${f(x + w * (i % 3 === 2 ? .62 : i % 2 ? .86 : 1))}"/>`).join('');
  const person = (x, y, c, s = 1) => `<g class="${c}"><circle class="solid" cx="${f(x)}" cy="${f(y)}" r="${f(6 * s)}"/><path class="solid" d="M${f(x - 10 * s)},${f(y + 19 * s)}a${f(10 * s)},${f(10 * s)} 0 0 1 ${f(20 * s)},0Z"/></g>`;
  const glass = (x, y, r = 18) => `<circle class="lens2" cx="${f(x)}" cy="${f(y)}" r="${r}"/><path class="handle" d="M${f(x + r * .72)},${f(y + r * .72)}L${f(x + r * 1.55)},${f(y + r * 1.55)}"/>`;
  const D = {};

  // ── Roter Faden: Bedarf → Anzeige → Bewerbung → Auswahl → Zusage ──
  D.ueber = () => {
    const st = [['📋', 'Bedarf'], ['📢', 'Anzeige'], ['📁', 'Bewerbung'], ['⚖️', 'Auswahl'], ['🤝', 'Zusage']], xs = [34, 97, 160, 223, 286], y = 50;
    let s = `<path class="thread" d="M10,${y + 14}C22,${y + 30} 28,${y + 30} ${xs[0]},${y}${xs.slice(1).map((x, i) => `S${x - 32},${y + (i % 2 ? -30 : 30)} ${x},${y}`).join('')}S305,${y + 28} 314,${y + 10}"/>`;
    st.forEach(([e, l], i) => {
      s += `<g class="c${[3, 4, 6, 5, 1][i]}"><circle class="soft" cx="${xs[i]}" cy="${y}" r="22"/></g>` + T(xs[i], y + 6.5, e, 't16');
      s += T(xs[i], y + 40, l, 'tb t10');
    });
    s += T(160, 116, 'Personalbedarf → Beschaffung → Bewerbung → Auswahl', 't9 tm');
    return svg(320, 124, s);
  };

  // ── Personalbeschaffung: intern (im Haus) oder extern (vom Arbeitsmarkt) ──
  D.besch = () => {
    let s = '<path class="bx" d="M96,54L150,22L204,54V132H96Z"/><path class="ln1" d="M96,93H204"/>';
    s += person(124, 104, 'c3', .8) + person(176, 104, 'c3', .8) + person(124, 64, 'c3', .8) + person(176, 64, 'c3', .8);
    s += `<path class="lnp" d="M136,108C150,96 150,82 164,72"/>` + ah(166, 70, -0.8, 'ahp', 7, 3.5);
    s += T(150, 146, 'intern', 'tb t11 tp');
    s += person(258, 76, 'c4') + person(282, 86, 'c4', .85) + person(236, 90, 'c4', .85);
    s += arrow(230, 118, 206, 118, 'lnk', 'ahk', 9);
    s += T(258, 146, 'extern', 'tb t11 tk');
    s += T(40, 70, 'Versetzung,', 't9 tm') + T(40, 82, 'Beförderung …', 't9 tm');
    s += T(262, 40, 'Arbeitsmarkt', 't9 tm');
    return svg(304, 154, s);
  };

  // ── Stellenanzeige mit den 5 Bausteinen ──
  D.anz = () => {
    const B = [['Wir sind …', 'c3'], ['Ihre Aufgaben', 'c4'], ['Ihr Profil', 'c6'], ['Wir bieten', 'c5'], ['Ihre Bewerbung', 'c1']];
    let s = box(24, 4, 172, 176, 'bx', 10) + '<rect class="hdr" x="24" y="4" width="172" height="24" rx="10"/><rect class="hdr" x="24" y="16" width="172" height="12"/>' + T(110, 21, 'STELLENANZEIGE', 'tb t9');
    B.forEach(([l, c], i) => {
      const y = 34 + i * 29;
      s += `<g class="${c}"><rect class="soft" x="32" y="${y}" width="156" height="24" rx="6"/></g>` + T(40, y + 16, l, 'tb t9', 'start');
      s += `<path class="tln" d="M118,${y + 9}H180M118,${y + 16}H164"/>`;
    });
    return svg(220, 184, s);
  };

  // ── Zwischen den Zeilen lesen ──
  D.zeilen = () => {
    let s = box(12, 12, 220, 42, 'bx', 10) + T(122, 38, '„… wir erwarten hohe Belastbarkeit …“', 't10');
    s += glass(170, 32, 20);
    s += arrow(110, 58, 110, 82);
    s += box(36, 86, 206, 34, 'bxh', 10) + T(139, 107, 'heißt oft: viel Stress, Überstunden', 'tb t10');
    return svg(254, 128, s);
  };

  // ── Bewerbungsmappe: Anschreiben lose obendrauf ──
  D.mappe = () => {
    let s = '<g class="c4"><path class="soft" d="M60,40a6,6 0 0 1 6,-6h44l8,-8h90a6,6 0 0 1 6,6v122a6,6 0 0 1 -6,6h-142a6,6 0 0 1 -6,-6Z"/></g>';
    [['Zeugnisse', 132, 44], ['Lebenslauf', 124, 52], ['Deckblatt', 116, 60]].forEach(([l, x, y], i) => {
      s += box(x, y, 78, 90, 'bx', 4) + T(x + 39, y + 15, l, 'tb t9');
      if (i === 2) s += '<g class="c4"><rect class="solid" x="141" y="84" width="28" height="34" rx="3"/></g><circle class="dotw" cx="155" cy="96" r="6"/><path class="dotw" d="M145,118a10,9 0 0 1 20,0Z"/>' + lines(130, 128, 50, 2, 8);
    });
    s += '<g transform="rotate(-7 52 104)">' + box(10, 54, 84, 104, 'bx', 4) + T(52, 72, 'Anschreiben', 'tb t9') + lines(20, 84, 64, 7, 9) + '<path class="clip" d="M44,62V44a5,5 0 0 1 10,0v22a3,3 0 0 1 -6,0V48"/></g>';
    s += T(150, 176, 'Anschreiben lose obendrauf', 't9 tm');
    return svg(230, 182, s);
  };

  // ── Fehler im Anschreiben → Tipp ──
  D.fehler = () => {
    let s = box(16, 8, 120, 138, 'bx', 6) + lines(28, 26, 96, 3, 10);
    s += '<path class="tln" d="M28,64H124"/><path class="wavy" d="M28,70q4,-4 8,0t8,0t8,0t8,0t8,0t8,0t8,0t8,0t8,0t8,0t8,0t8,0"/>';
    s += lines(28, 88, 96, 5, 10);
    s += `<g class="c1"><circle class="solid" cx="150" cy="66" r="13"/></g><path class="icw" d="M145,61l10,10M155,61l-10,10"/>`;
    s += arrow(150, 82, 150, 100);
    s += `<g class="c5"><rect class="soft" x="140" y="104" width="78" height="38" rx="10"/></g>` + T(179, 120, 'Tipp:', 'tb t9') + T(179, 133, 'konkret werden', 't9');
    return svg(226, 152, s);
  };

  // ── Tabellarischer Lebenslauf ──
  D.lebenslauf = (o) => {
    let s = box(26, 6, 148, 172, 'bx', 6) + T(38, 28, 'Lebenslauf', 'tb t13', 'start');
    s += '<g class="c4"><rect class="soft" x="132" y="14" width="32" height="40" rx="3"/></g><circle class="dotc" cx="148" cy="28" r="6.5"/><path class="dotc" d="M137,53a11,10 0 0 1 22,0Z"/>';
    s += T(38, 46, 'Persönliche Daten', 'tb t8 tm', 'start');
    ['seit 2022', '2019–22', '2016–19', '2010–16', 'Sprachen'].forEach((y, i) => {
      const yy = 70 + i * 17;
      s += T(38, yy, y, 't8 tm', 'start') + `<path class="tln" d="M84,${yy - 3}H${i % 2 ? 148 : 162}"/>`;
    });
    s += '<path class="sig" d="M100,160c6,-12 10,-12 12,-2s6,4 10,-6 6,2 10,4 8,-6 16,-2"/>' + T(38, 162, 'Ort, Datum', 't8 tm', 'start');
    if (o.doc) s += `<g class="c1"><circle class="solid" cx="170" cy="150" r="20"/></g><path class="icw" d="M170,140v20M160,150h20" style="stroke-width:4"/>`;
    return svg(200, 184, s);
  };
  D.cvdoc = () => D.lebenslauf({ doc: true });

  // ── Scoring-Tabelle (Nutzwertanalyse) ──
  D.nwa = () => {
    const cx = [12, 98, 140, 196], cw = [86, 42, 56, 56];
    const rows = [['Kriterium', 'Gew.', 'Anna', 'Ben'], ['Fachwissen', '40', '4 · 160', '3 · 120'], ['Teamfähigkeit', '35', '3 · 105', '5 · 175'], ['Englisch', '25', '5 · 125', '2 · 50']];
    let s = '';
    rows.forEach((r, i) => {
      const y = 8 + i * 24;
      r.forEach((v, j) => {
        s += `<rect class="${i === 0 ? 'hdrc' : 'bx'}" x="${cx[j]}" y="${y}" width="${cw[j]}" height="24" rx="0"/>`;
        s += T(j ? cx[j] + cw[j] / 2 : cx[j] + 6, y + 16, v, `${i === 0 ? 'tb ' : ''}t9`, j ? 'middle' : 'start');
      });
    });
    const y = 8 + 4 * 24 + 4;
    s += box(12, y, 86, 26, 'bx2', 0) + T(18, y + 17, 'Summe', 'tb t10', 'start') + box(98, y, 42, 26, 'bx2', 0) + T(119, y + 17, '100', 'tb t10');
    s += box(140, y, 56, 26, 'bxh', 0) + T(168, y + 17, '390', 'tb t11') + box(196, y, 56, 26, 'bx2', 0) + T(224, y + 17, '345', 'tb t11 tm');
    s += T(168, y + 42, '🏆 höchste Summe', 't9 tb');
    return svg(264, 150, s);
  };

  // ── Fall CTE: Laura, Markus, Kevin ──
  D.fall = () => {
    const P = [['L', 'Laura', 405, 'c5'], ['M', 'Markus', 280, 'c4'], ['K', 'Kevin', 90, 'c1']], base = 130;
    let s = `<path class="ln1" d="M14,${base}H256"/>`;
    P.forEach(([i, n, v, c], k) => {
      const x = 50 + k * 85, h = v / 405 * 66;
      s += `<g class="${c}"><circle class="solid" cx="${x}" cy="24" r="16"/><rect class="soft" x="${x - 20}" y="${f(base - h)}" width="40" height="${f(h)}" rx="4"/></g>` + T(x, 29.5, i, 'tw tb t14');
      s += T(x, base - h - 5, v, 'tb t11') + T(x, base + 14, n, 't10');
    });
    return svg(270, 150, s);
  };

  // ── Fehler-Detektiv (Scoring) ──
  D.detektiv = () => {
    let s = '';
    const V = [['25', '3', '75'], ['40', '4', '160'], ['35', '2', '80']];
    V.forEach((r, i) => r.forEach((v, j) => {
      const x = 14 + j * 40, y = 14 + i * 26;
      s += box(x, y, 40, 26, i === 2 && j === 2 ? 'bxh' : 'bx', 0) + T(x + 20, y + 17, v, `t10${i === 2 && j === 2 ? ' tb tbad' : ''}`);
    }));
    s += box(14, 92, 120, 26, 'bx2', 0) + T(74, 109, 'Σ 315 ?', 'tb t10');
    s += '<circle class="xring" cx="114" cy="79" r="17"/>';
    s += glass(150, 54, 22);
    return svg(200, 130, s);
  };

  // ── Gewichtungs-Labor ──
  D.labor = () => {
    let s = '';
    [[34, 70], [62, 30], [90, 92]].forEach(([y, k], i) => {
      s += `<path class="slt" d="M16,${y}H112"/><path class="sltf" d="M16,${y}H${16 + k}"/><circle class="knob" cx="${16 + k}" cy="${y}" r="7"/>`;
    });
    [[150, 70, 'c5'], [178, 46, 'c4'], [206, 26, 'c1']].forEach(([x, h, c]) => { s += `<g class="${c}"><rect class="soft" x="${x}" y="${108 - h}" width="22" height="${h}" rx="4"/></g>`; });
    s += '<path class="ln1" d="M142,108H236"/>' + T(122, 128, 'Gewichtung ändern → Ergebnis ändert sich', 't9 tm');
    return svg(244, 134, s);
  };

  // ── Anschreiben prüfen (Detektiv) ──
  D.brief = () => {
    let s = '<g class="c4"><path class="soft" d="M14,40L84,6L154,40V118H14Z"/></g>' + box(30, 24, 108, 80, 'bx', 4) + lines(40, 42, 88, 6, 9);
    s += '<path class="wavy" d="M40,64q4,-4 8,0t8,0t8,0t8,0t8,0t8,0t8,0"/>';
    s += '<path class="bx" d="M14,40L84,84L154,40V118H14Z" style="fill:var(--card2)"/>';
    s += glass(150, 74, 20);
    return svg(196, 126, s);
  };

  // ── Anzeigen-Baukasten ──
  D.baukasten = () => {
    const B = [['Wir sind', 'c3'], ['Aufgaben', 'c4'], ['Profil', 'c6'], ['Wir bieten', 'c5']];
    let s = '';
    B.forEach(([l, c], i) => { const y = 118 - i * 26; s += `<g class="${c}"><rect class="soft" x="${30 + (i % 2) * 6}" y="${y}" width="110" height="22" rx="5"/></g>` + T(85 + (i % 2) * 6, y + 15, l, 'tb t9'); });
    s += `<g transform="rotate(-10 176 30)"><g class="c1"><rect class="soft" x="130" y="18" width="96" height="22" rx="5"/></g>${T(178, 33, 'Bewerbung', 'tb t9')}</g>`;
    s += arrow(160, 48, 132, 54, 'ln', 'ahd', 7);
    return svg(236, 146, s);
  };

  // ── Bewerberauswahl: Trichter von vielen Bewerbern bis zur Zusage ──
  D.auswahl = () => {
    const L = [['📁', 'Unterlagen · Scoring-Tabelle', 'c4'], ['🗣️', 'Vorstellungsgespräch', 'c3'], ['📝', 'Fragebogen · Test', 'c6'], ['👔', 'Assessmentcenter', 'c5']];
    let s = '';
    [40, 70, 100, 130, 160, 190, 220].forEach((x, i) => { s += person(x, 8 + (i % 2) * 4, 'c2', .55); });
    L.forEach(([e, l, c], i) => {
      const y = 30 + i * 26, w = 236 - i * 40, x = 130 - w / 2;
      s += `<g class="${c}"><rect class="soft" x="${x}" y="${y}" width="${w}" height="22" rx="7"/></g>` + T(130, y + 15, `${e} ${l}`, 'tb t9');
    });
    s += arrow(130, 133, 130, 145) + person(130, 152, 'c1', .6) + T(144, 166, 'Zusage', 'tb t9', 'start');
    return svg(260, 172, s);
  };

  // ── Vorstellungsgespräch: Personaler und Bewerber am Tisch ──
  D.gespraech = () => {
    let s = person(64, 62, 'c4') + person(176, 62, 'c3') + '<path class="ln2" d="M36,86H204"/>';
    s += box(18, 8, 96, 32, 'bx', 12) + '<path class="bx" d="M52,39L58,50L66,39Z"/>' + T(66, 28, 'Erzählen Sie …', 't9');
    s += box(128, 8, 96, 32, 'bxh', 12) + '<path class="bxh" d="M170,39L176,50L184,39Z"/>' + T(176, 28, 'Meine Frage: …', 'tb t9');
    s += T(64, 104, 'Personaler', 't9 tm') + T(176, 104, 'Bewerber', 't9 tm');
    return svg(240, 112, s);
  };

  // ── Assessmentcenter: Gruppe am Tisch, Präsentation am Flipchart ──
  D.ac = () => {
    let s = '<ellipse class="bx2" cx="92" cy="80" rx="66" ry="14"/>';
    [[42, 56, 'c4'], [74, 48, 'c3'], [110, 48, 'c6'], [142, 56, 'c5']].forEach(([x, y, c]) => { s += person(x, y, c, .8); });
    s += box(178, 22, 58, 46, 'bx', 4) + '<path class="ln" d="M186,58L198,46L210,52L228,32"/><path class="ln1" d="M192,68L186,90M222,68L228,90"/>';
    s += person(166, 70, 'c1', .7);
    s += T(207, 16, 'Präsentation', 't9 tm') + T(92, 112, 'Gruppendiskussion · Rollenspiel', 't9 tm');
    return svg(244, 120, s);
  };

  // ── Darf man das fragen? ──
  D.fragen = () => {
    let s = box(12, 10, 124, 56, 'bx', 14) + '<path class="bx" d="M40,64L32,82L58,64Z"/>' + '<path d="M41,63H57" style="stroke:var(--card);stroke-width:2.4"/>' + T(74, 43, 'Sind Sie …?', 'tb t13');
    s += `<g class="c5"><circle class="solid" cx="164" cy="30" r="15"/></g><path class="icw" d="M157,30l5,5 9,-10"/>`;
    s += `<g class="c1"><circle class="solid" cx="164" cy="74" r="15"/></g><path class="icw" d="M158,68l12,12M170,68l-12,12"/>`;
    return svg(192, 96, s);
  };

  // ── Einstellungstest: Zahlenreihe und Stoppuhr ──
  D.etest = () => {
    let s = T(100, 18, 'Zahlenreihe', 't9 tm');
    ['2', '4', '8', '16', '?'].forEach((v, i) => { const x = 8 + i * 38, q = v === '?'; s += box(x, 28, 32, 32, q ? 'bxh' : 'bx', 7) + T(x + 16, 49, v, `tb t13${q ? ' qt' : ''}`); });
    s += '<circle class="ring" cx="100" cy="84" r="12"/><path class="ln2" d="M100,84V77M100,84l5,3M96,69h8"/>';
    return svg(200, 104, s);
  };

  // ── Spiele ──
  D.kreuz = () => {
    const W = [['STELLE', 1], ['ZEUGNIS', 1], ['MAPPE', 1], ['FIRMA', 3]], cs = 20, x0 = 70;
    let s = '';
    W.forEach(([w, k], r) => {
      [...w].forEach((ch, j) => {
        const x = x0 + (j - k) * cs, y = 6 + r * (cs + 3), sol = j === k;
        s += `<rect class="${sol ? 'bxh' : 'bx'}" x="${x}" y="${y}" width="${cs}" height="${cs}" rx="3"/>` + T(x + cs / 2, y + 14.5, ch, `tb t11${sol ? '' : ' tm'}`);
      });
    });
    return svg(214, 100, s);
  };
  D.pruefung = () => {
    let s = box(40, 8, 84, 104, 'bx', 8) + '<path class="ln" d="M52,30H110M52,44H110M52,58H96M52,72H110M52,86H90"/>';
    s += '<g class="c5"><circle class="solid" cx="124" cy="92" r="18"/></g><path class="icw" d="M115,92l6,6 11,-12"/>';
    return svg(160, 120, s);
  };
  D.memo = () => {
    let s = '<g transform="rotate(-8 60 60)">' + box(22, 20, 70, 86, 'bx2', 10) + T(57, 70, '?', 'tb t20 tm') + '</g>';
    s += '<g transform="rotate(7 120 60)"><g class="c3"><rect class="soft" x="86" y="18" width="70" height="86" rx="10"/></g>' + T(121, 66, 'AGG', 'tb t14') + '</g>';
    return svg(180, 124, s);
  };
  D.abk = () => {
    let s = '';
    [['AGG', 10, 12, 'c3'], ['NWA', 76, 12, 'c4'], ['HR', 10, 56, 'c5'], ['CV', 76, 56, 'c1']].forEach(([t, x, y, c]) => {
      s += `<g class="${c}"><rect class="soft" x="${x}" y="${y}" width="58" height="34" rx="9"/></g>` + T(x + 29, y + 22, t, 'tb t13');
    });
    return svg(144, 100, s);
  };

  return { svg: (name, o) => (D[name] ? D[name](o || {}) : ''), names: () => Object.keys(D) };
})();
