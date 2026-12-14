'use strict';
/* Spiele-Daten für PersoLern
   Kreuz  – Kreuzworträtsel mit Lösungswort
   FEHLER / DET – Anschreiben-Detektiv: Welcher Fehler vom Infoblatt steckt im Satz?
   CVERR  – Lebenslauf-Doktor: mögliche Fehler im Lebenslauf
   ADS    – Anzeigen-Baukasten: Schnipsel den 5 Bausteinen zuordnen (+ AGG-Stolperstein)
   FRAGEN – Darf man das fragen? Zulässige und unzulässige Fragen in Fragebogen und Vorstellungsgespräch
   ETEST  – Einstellungstest: die Zahlenreihen vom Testblatt der Präsentation (mit Lösung und Regel)
   Alle Personen und Firmen außer dem Fall CTE sind erfunden. */

const Kreuz = (() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // [Lösung, Hinweis] – Umlaute als ein Buchstabe, ß als SS
  const POOL = [
    ['PERSONALBEDARF', 'Wie viele Arbeitskräfte zusätzlich gebraucht werden'],
    ['BESCHAFFUNG', 'Personal…: Mitarbeiter von innen oder außen gewinnen'],
    ['ANFORDERUNGEN', 'Was der Bewerber mitbringen soll (…profil)'],
    ['AUFGABEN', 'Was man auf der Stelle tut – Baustein „Ihre …“'],
    ['STELLENANZEIGE', 'Hat fünf Bausteine: Wir sind, Aufgaben, Profil, Wir bieten, Bewerbung'],
    ['INTERN', 'Beschaffung mit Mitarbeitern aus dem eigenen Haus'],
    ['EXTERN', 'Beschaffung vom Arbeitsmarkt'],
    ['VERSETZUNG', 'Interner Weg: Wechsel in eine andere Abteilung'],
    ['BEFÖRDERUNG', 'Interner Weg: Aufstieg auf eine höhere Stelle'],
    ['BETRIEBSBLINDHEIT', 'Nachteil intern: Fehler im eigenen Betrieb nicht mehr sehen'],
    ['HEADHUNTER', 'Externer Vermittler für Fach- und Führungskräfte'],
    ['ZEITARBEIT', 'Arbeitskräfte von einer anderen Firma ausleihen'],
    ['MEHRARBEIT', 'Interne Lösung ohne Stellenwechsel: Überstunden'],
    ['KENNZIFFER', 'Damit die Bewerbung der richtigen Stelle zugeordnet wird'],
    ['KANNANFORDERUNG', '„idealerweise“, „von Vorteil“ – keine Pflicht'],
    ['GLEICHBEHANDLUNG', 'Das G in der Mitte von AGG'],
    ['DIVERS', 'Das d in (m/w/d)'],
    ['DECKBLATT', 'Erste Seite in der Mappe'],
    ['FRAGEBOGEN', 'Personal…: einheitliches Formular, das jeder Bewerber ausfüllt'],
    ['ROLLENSPIEL', 'Übung im Assessmentcenter, z. B. ein Verkaufsgespräch'],
    ['LICHTBILD', 'Gehört laut Präsentation zur vollständigen Bewerbung (Foto)'],
    ['VORENTSCHEIDUNG', 'Die Einladung zum Gespräch gilt als erste …'],
    ['FÜHRUNGSKRAFT', 'Für sie setzt man vor allem ein Assessmentcenter ein'],
    ['ANSCHREIBEN', 'Liegt lose obendrauf, nicht in der Mappe'],
    ['BÜROKLAMMER', 'Damit wird das Anschreiben oben festgesteckt'],
    ['LEBENSLAUF', 'Kommt direkt nach dem Deckblatt'],
    ['KOPIEN', 'So verschickt man Zeugnisse – nie als Original'],
    ['AKTUALITÄT', 'Zeugnisse sortiert nach … und Relevanz'],
    ['RELEVANZ', 'Zeugnisse sortiert nach Aktualität und …'],
    ['LAYOUT', 'Abheben lieber über den Inhalt als über das …'],
    ['TABELLARISCH', 'So ist der Lebenslauf üblicherweise aufgebaut'],
    ['LÜCKENLOS', 'Lebenslauf: wahrheitsgetreu und …'],
    ['WAHRHEITSGETREU', 'Lebenslauf: … und lückenlos'],
    ['UNTERSCHRIFT', 'Damit endet der Lebenslauf (nach Ort und Datum)'],
    ['CHRONOLOGISCH', 'Reihenfolge der Daten im Lebenslauf'],
    ['MIMIK', 'Analysieren Personalentscheider am Foto (neben Aussehen)'],
    ['SYMPATHIE', 'Soll das Bewerbungsfoto auslösen'],
    ['PASSBILD', 'Das Bewerbungsfoto ist etwas größer als ein …'],
    ['LEERFLOSKELN', 'Fehler: bloßes Aufzählen von Schlagworten'],
    ['UNIKATE', 'Tipp: Nur … verschicken'],
    ['PROFILLOSIGKEIT', 'Fehler: zu allgemeines Anschreiben'],
    ['SCHUBLADE', 'Vorgefertigte Anschreiben aus der …'],
    ['VORAUSSETZUNGEN', 'Tipp: Auf … eingehen'],
    ['GEWICHTUNG', 'Muss in der Scoring-Tabelle zusammen 100 % ergeben'],
    ['BEWERTUNG', 'Punkte 1 bis 5 in der Scoring-Tabelle'],
    ['NUTZWERTANALYSE', 'Anderer Name für die Scoring-Tabelle'],
    ['OBJEKTIVITÄT', 'Absolute … ist bei der Scoring-Tabelle nicht möglich'],
    ['ZEITAUFWAND', 'Nachteil der Scoring-Tabelle laut Mitschrift'],
    ['ENDAUSWAHL', 'Dafür ist die Scoring-Tabelle sinnvoll'],
    ['VERGLEICH', 'Scoring-Tabelle ermöglicht einen direkten …'],
    ['KRITERIEN', 'Hard und Soft Skills in der Scoring-Tabelle'],
    ['MOTIVATION', 'Soft Skill: Laura und Kevin bekommen hier 5 Punkte'],
    ['PÜNKTLICHKEIT', 'Kriterium, bei dem alle drei Bewerber 0 Punkte bekamen'],
    ['BERUFSERFAHRUNG', 'Hier holt Laura gegenüber Markus 50 Punkte Vorsprung'],
    ['KONSTRUKTEUR', 'Kriterium mit 20 % Gewichtung in der Unterrichts-NWA'],
    ['INITIATIV', '…bewerbung: ohne ausgeschriebene Stelle'],
    ['ARBEITSZEUGNIS', 'Beurteilt Leistung und Verhalten beim Ausscheiden'],
    ['ZERTIFIKAT', 'Nachweis einer Weiterbildung'],
    ['MECHANIKER', 'Industrie… – Ausbildung von Markus Hoffmann'],
    ['PRODUKTDESIGNERIN', 'Technische … – Ausbildung von Laura Schneider'],
    ['BÜROMANAGEMENT', 'Kevin Müller ist Kaufmann für …'],
    ['GRUNDKENNTNISSE', 'So beschreibt Markus seine CAD-Erfahrung'],
    ['VERHANDLUNGSSACHE', 'Was „leistungsgerechte Vergütung“ meist heißt'],
  ];
  const SOLS = ['MAPPE', 'PROFIL', 'SCORING', 'ZEUGNIS', 'STELLE', 'PUNKTE', 'TALENT', 'KARRIERE', 'BEWERBER', 'ANZEIGE', 'SKILLS', 'FOTO'];
  const norm = s => String(s).toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z]/g, '');

  function tryBuild(sol) {
    const used = new Set(), rows = [];
    for (const ch of sol) {
      const cand = POOL.filter(([w]) => !used.has(w) && w.includes(ch) && !norm(w).includes(sol) && !sol.includes(norm(w)));
      if (!cand.length) return null;
      const [w, clue] = pick(cand), pos = [...w].map((c, i) => (c === ch ? i : -1)).filter(i => i >= 0);
      used.add(w); rows.push({ w, clue, k: pick(pos) });
    }
    const L = Math.max(...rows.map(r => r.k)), Rt = Math.max(...rows.map(r => r.w.length - 1 - r.k));
    return { sol, rows, L, width: L + 1 + Rt };
  }
  function build(sol) {
    sol = sol || pick(SOLS);
    let best = null;
    for (let i = 0; i < 80; i++) { const b = tryBuild(sol); if (b && (!best || b.width < best.width)) best = b; }
    return best;
  }
  return { build, norm, SOLS, POOL };
})();

// ───────────── Anschreiben-Detektiv ─────────────
const FEHLER = {
  anf: { n: 'Anforderungen nicht erkannt', tip: 'Auf Voraussetzungen eingehen' },
  profil: { n: 'Profillosigkeit', tip: 'Von der Masse abheben' },
  ehrlich: { n: 'Kontraproduktive Ehrlichkeit', tip: 'Negatives verschweigen' },
  floskel: { n: 'Leerfloskeln', tip: 'Worte mit Inhalt füllen' },
  negativ: { n: 'Nicht- und Negativformulierungen', tip: 'Deutlich und konkret' },
  selbst: { n: 'Übertriebene positive Selbstbewertung', tip: 'Beschreiben statt bewerten' },
  schublade: { n: 'Vorgefertigtes Anschreiben aus der Schublade', tip: 'Nur Unikate verschicken' },
  luecke: { n: 'Lücken in der Biografie', tip: 'Pausen schlüssig erklären' },
  konkret: { n: 'Zu wenig konkrete Angaben über die Tätigkeiten', tip: 'Positionen stichpunktartig umreißen' },
  beleg: { n: 'Keine Belege für angeführte Tätigkeiten', tip: 'Alle Angaben durch Zeugnisse belegen' },
  privat: { n: 'Überflüssige persönliche Angaben', tip: 'Weglassen' },
};
// [Satz, Quelle, richtiger Fehler (oder 'ok'; Array = mehrere richtig), Erklärung]
const DET = [
  ['Hiermit bewerbe ich mich um eine Stelle als Techniker im Maschinenbau bei Ihrem Unternehmen.', 'Markus Hoffmann · Einstieg', 'schublade', 'Der Standard-Einstieg passt auf jede Firma – kein Bezug zur CTE, wirkt wie aus der Schublade.'],
  ['Ihre Unternehmensbeschreibung hat mein Interesse geweckt, da Sie in verschiedenen Bereichen der Technik tätig sind und interessante Projekte durchführen.', 'Markus Hoffmann', ['profil', 'schublade'], 'So allgemein, dass es auf jedes Technikunternehmen passt – kein klares Profil, kein konkreter Bezug.'],
  ['Während meiner Ausbildung und meiner bisherigen beruflichen Tätigkeit konnte ich bereits Erfahrungen im technischen Bereich sammeln.', 'Markus Hoffmann', 'konkret', 'Welche Erfahrungen? Wo? Woran? Besser: Positionen und Aufgaben konkret nennen.'],
  ['Ich bin zuverlässig, arbeite gerne im Team und bin bereit, mich in neue Aufgabenbereiche einzuarbeiten.', 'Markus Hoffmann', 'floskel', 'Eigenschaften werden nur aufgezählt, nicht mit Erfahrungen belegt.'],
  ['Aufgrund meiner bisherigen beruflichen Erfahrungen bin ich davon überzeugt, dass ich Ihr Unternehmen mit meinen persönlichen Fähigkeiten bereichern könnte.', 'Kevin Müller', 'selbst', 'Sich selbst so hoch einzustufen ist Sache des Personalchefs – Egozentrik ist im Anschreiben fehl am Platz.'],
  ['Besonders hervorheben möchte ich meine ausgeprägte Organisationsfähigkeit und mein Interesse an wirtschaftlichen Zusammenhängen.', 'Kevin Müller · Stelle in der Konstruktion', 'anf', 'Für eine Technikerstelle in der Konstruktion zählt Technik – er geht an den Anforderungen vorbei.'],
  ['Obwohl ich bislang keine unmittelbaren Erfahrungen in der technischen Konstruktion sammeln konnte, bin ich grundsätzlich bereit, mich einzuarbeiten.', 'Kevin Müller', ['ehrlich', 'negativ'], 'Er nennt selbst, was ihm fehlt – das setzt ihn in ein ungünstiges Licht. Zugleich eine Negativformulierung.'],
  ['Ich sehe in der ausgeschriebenen Position eine interessante Möglichkeit, mich beruflich neu zu orientieren.', 'Kevin Müller', ['anf', 'ehrlich'], 'Die Stelle wirkt wie ein Ausprobieren – statt zu zeigen, warum er genau für diese Stelle passt.'],
  ['Zu meinen Aufgaben gehörten insbesondere die Erstellung von 3D-CAD-Modellen, die Konstruktion von Baugruppen sowie die Anfertigung technischer Zeichnungen.', 'Laura Schneider', 'ok', 'Konkret, mit Fachvokabular und genau passend zur Stelle – so füllt man Worte mit Inhalt.'],
  ['An Ihrem Unternehmen reizt mich insbesondere die Zusammenarbeit mit Kunden aus unterschiedlichen Industriezweigen.', 'Laura Schneider', 'ok', 'Echter Bezug zur CTE – kein 08/15-Satz.'],
  ['Dabei ist es mir wichtig, nicht nur eine konstruktive Lösung zu entwickeln, sondern auch deren praktische Umsetzbarkeit in der Fertigung zu berücksichtigen.', 'Laura Schneider', 'ok', 'Zeigt ein klares Profil: Sie denkt die Fertigung mit – das hebt sie von der Masse ab.'],
  ['Ich bin teamfähig, flexibel, belastbar, kommunikativ und hoch motiviert.', 'Anschreiben', 'floskel', 'Fünf Schlagworte, kein einziger Beleg.'],
  ['Ich bin im Umgang mit CAD-Programmen nicht unerfahren.', 'Anschreiben', 'negativ', 'Doppelte Verneinung – der Leser muss erst übersetzen. Besser: „Ich konstruiere seit drei Jahren mit SolidWorks.“'],
  ['Fehler passieren mir bei technischen Zeichnungen eigentlich nicht so oft.', 'Anschreiben', 'negativ', 'Keiner will lesen, was (nicht so oft) schiefgeht – positiv und konkret formulieren.'],
  ['Englisch ist für mich kein großes Problem.', 'Anschreiben', 'negativ', 'Klingt nach Problem. Besser: Niveau nennen, z. B. „Englisch verhandlungssicher (C1)“.'],
  ['Ich bin mit Abstand der beste Konstrukteur, den Sie für diese Stelle finden werden.', 'Anschreiben', 'selbst', 'Übertrieben und nicht überprüfbar – beschreiben statt bewerten.'],
  ['Meine Fähigkeiten im Konstruieren sind herausragend und weit überdurchschnittlich.', 'Anschreiben', 'selbst', 'Bewertung statt Beschreibung – woran sieht man das?'],
  ['Bewerbung als [Stelle] bei der Firma [Firmenname]', 'Betreffzeile', 'schublade', 'Platzhalter vergessen – deutlicher kann man ein Vorlagen-Anschreiben nicht verraten.'],
  ['Sehr geehrte Damen und Herren, hiermit bewerbe ich mich auf die bei Ihnen ausgeschriebene Stelle.', 'Anschreiben · Einstieg', 'schublade', 'Austauschbarer Einstieg ohne Stelle, Firma oder Bezug.'],
  ['Meinen letzten Job habe ich verloren, weil ich mich mit meinem Chef ständig gestritten habe.', 'Anschreiben', 'ehrlich', 'Setzt einen in ein ungünstiges Licht – Negatives verschweigen (aber nicht lügen).'],
  ['Ehrlich gesagt war ich in der Schule eher faul, aber das hat sich inzwischen geändert.', 'Anschreiben', 'ehrlich', 'Unnötige Selbstkritik – sagen Sie nicht mehr, als erwünscht wird.'],
  ['Ich interessiere mich für Technik und möchte gern in einem guten Unternehmen arbeiten.', 'Anschreiben', 'profil', 'Passt auf jeden Bewerber und jede Firma – kein Spezialgebiet, kein Profil.'],
  ['Für die Stelle als CNC-Programmierer bringe ich vor allem meine Erfahrung im Verkauf und in der Kundenberatung mit.', 'Anschreiben', 'anf', 'Die verlangten Kenntnisse (CNC, Programmierung) kommen gar nicht vor.'],
  ['Lebenslauf: 09/2016 – 07/2019 Ausbildung · 03/2021 – heute Technikerschule', 'Lebenslauf', 'luecke', 'Zwischen 07/2019 und 03/2021 fehlen 20 Monate – ein „weißer Fleck“.'],
  ['Lebenslauf: 2020 – 2024 diverse Tätigkeiten in einem Industrieunternehmen', 'Lebenslauf', 'konkret', 'Welche Position, welche Aufgaben? Stichpunktartig umreißen.'],
  ['Im Anschreiben: „zwei Jahre Projektleitung bei der Meier GmbH“ – bei den Anlagen liegt dazu kein Arbeitszeugnis.', 'Anschreiben + Anlagen', 'beleg', 'Angaben müssen durch Zeugnisse belegt werden – notfalls so konkret wie möglich umschreiben.'],
  ['„Ich habe die Schweißerprüfung abgelegt.“ – Anlagen: Lebenslauf, Schulzeugnis.', 'Anschreiben + Anlagen', 'beleg', 'Das Prüfungszertifikat fehlt – der Beleg gehört als Kopie dazu.'],
  ['Persönliches: kerngesund, Nichtraucher, Eigentumswohnung abbezahlt.', 'Lebenslauf', 'privat', 'Gesundheit und Vermögen sind „komplett uninteressant“ → weglassen.'],
  ['1996 – 2000 Grundschule Nördlingen', 'Lebenslauf', 'privat', 'Grundschulbesuch interessiert niemanden → weglassen.'],
  ['Konfession: römisch-katholisch (Bewerbung bei einem Maschinenbauunternehmen)', 'Lebenslauf', 'privat', 'Glaubensrichtung nur angeben, wenn man sich z. B. bei einer Kirche bewirbt.'],
  ['Engagement: seit 2021 aktives Mitglied im Betriebsrat', 'Lebenslauf', 'privat', 'Laut Infoblatt kann das kontraproduktiv sein – im Betriebsrat Aktive könnten als Unruhestifter interpretiert werden.'],
  ['Meine Teamfähigkeit habe ich als Leiter eines vierköpfigen Projektteams beim Umbau einer Montagelinie gezeigt.', 'Anschreiben', 'ok', 'Soft Skill mit konkretem Beleg – genau so füllt man Worte mit Inhalt.'],
  ['Nach der Ausbildung war ich sechs Monate in Kanada, habe auf einer Farm gearbeitet und mein Englisch auf C1-Niveau verbessert.', 'Anschreiben', 'ok', 'Eine Pause, schlüssig erklärt – das schadet nicht, sondern zeigt Initiative.'],
  ['Ihre Anzeige fordert Erfahrung mit 3D-CAD: In meinem Praxisprojekt habe ich eine Spannvorrichtung mit Creo konstruiert und bis zur Fertigung begleitet.', 'Anschreiben', 'ok', 'Geht direkt auf die Voraussetzung der Anzeige ein und belegt sie.'],
  ['Als Industriemechaniker habe ich drei Jahre lang Sondermaschinen montiert und beim Kunden in Betrieb genommen.', 'Anschreiben', 'ok', 'Konkrete Position, konkrete Aufgaben – passt.'],
  ['Ich würde mich sehr freuen, wenn Sie mir vielleicht die Chance geben könnten, mich eventuell persönlich vorzustellen.', 'Anschreiben · Schluss', ['negativ', 'floskel'], 'Lauter Weichmacher (würde, vielleicht, könnten, eventuell) – unsicher statt deutlich und konkret.'],
];

// ───────────── Lebenslauf-Doktor ─────────────
// Fehler, die in den Lebenslauf eingebaut werden können. g = Gruppe (pro Runde je höchstens einer aus einer Gruppe)
const CVERR = {
  grundschule: { g: 'schule', n: 'Grundschulbesuch', why: 'Grundschulbesuch ist laut Infoblatt „komplett uninteressant“ → weglassen.' },
  schulzeit: { g: 'schule', n: 'Schulzeit zu ausführlich', why: 'Schulische Ausbildung „eher knapp“ – Lieblingsfächer und Klassenfahrt interessieren nicht.' },
  gesund: { g: 'privat', n: 'Gesundheitszustand', why: 'Gesundheitszustand ist „komplett uninteressant“ → weglassen.' },
  vermoegen: { g: 'privat', n: 'Vermögensverhältnisse', why: 'Vermögensverhältnisse sind „komplett uninteressant“ → weglassen.' },
  religion: { g: 'privat', n: 'Glaubensrichtung', why: 'Glaubensrichtung nur angeben, wenn man sich bei einer entsprechenden Institution bewirbt (z. B. Kirche).' },
  partei: { g: 'privat', n: 'Politische Orientierung', why: 'Politische Orientierung nur bei entsprechenden Institutionen (z. B. Parteien) angeben.' },
  betriebsrat: { g: 'privat', n: 'Heikles Ehrenamt', why: 'Laut Infoblatt kontraproduktiv: Im Betriebsrat Aktive könnten als Unruhestifter interpretiert werden.' },
  luecke: { g: 'job', n: 'Lücke im Lebenslauf', why: 'Zwischen 02/2024 und der Technikerschule ab 09/2025 fehlen 18 Monate – ein „weißer Fleck“ suggeriert, man habe etwas zu verbergen. Lückenlos bzw. Pausen schlüssig erklären!' },
  chrono: { g: 'job', n: 'Nicht chronologisch', why: 'Die Stelle ab 03/2022 steht vor der ab 03/2021 – alle Daten in chronologischer Reihenfolge!' },
  unkonkret: { g: 'job', n: 'Unkonkrete Tätigkeit', why: '„diverse Tätigkeiten im technischen Bereich“ sagt nichts – die Position stichpunktartig mit Aufgaben umreißen.' },
  sprache: { g: 'kennt', n: 'Übertriebene Selbstbewertung', why: '„perfekt, besser als Muttersprachler“ ist übertrieben – beschreiben statt bewerten: Niveau (B2/C1) oder Zertifikat nennen.' },
  hobby: { g: 'kennt', n: 'Ungünstige Hobbys', why: 'Hobbys nur, wenn relevant – und nichts, was in ein ungünstiges Licht setzt.' },
  unterschrift: { g: 'form', n: 'Ort, Datum, Unterschrift fehlen', why: 'Der Lebenslauf endet mit Ort, aktuellem Datum und persönlicher Unterschrift.' },
  foto: { g: 'form', n: 'Unpassendes Foto', why: 'Das Foto soll professionell aufgenommen sein, mit anlassbezogener, gepflegter Kleidung – kein Urlaubs-Selfie.' },
};

// ───────────── Anzeigen-Baukasten ─────────────
const BLOCKS = [
  { k: 'sind', e: '🏢', n: 'Wir sind', long: 'Unternehmensdarstellung' },
  { k: 'aufg', e: '🛠️', n: 'Aufgaben', long: 'Stellenbeschreibung' },
  { k: 'prof', e: '🎓', n: 'Profil', long: 'Anforderungsprofil' },
  { k: 'biet', e: '🎁', n: 'Wir bieten', long: 'Leistungen' },
  { k: 'bew', e: '✉️', n: 'Bewerbung', long: 'Bewerbungshinweise' },
];
// s: [Schnipsel, Baustein-Index] · agg: Index des AGG-Stolpersteins (oder -1) · why: Erklärung dazu
const ADS = [
  {
    id: 'cte', job: 'Techniker (m/w/d) Maschinenbau & Konstruktion', firma: 'CTE Entwicklungen GmbH, Augsburg', note: 'rekonstruiert aus dem Fall CTE',
    s: [['entwickelt innovative, kundenspezifische Produkte für namhafte Industrieunternehmen – national und international', 0], ['technische Kompetenz, abwechslungsreiche Projekte und eine werteorientierte Unternehmenskultur', 0], ['Konstruktion von Bauteilen und Baugruppen mit 3D-CAD', 1], ['Erstellung technischer Zeichnungen und Dokumentationen', 1], ['staatlich geprüfte/r Techniker/in Maschinenbau mit Berufserfahrung in der Konstruktion', 2], ['gute Englischkenntnisse, logisches Denken und Motivation', 2], ['flexible Arbeitszeiten und gezielte Weiterbildung', 3], ['spannende Projekte für Kunden aus vielen Industriezweigen', 3], ['vollständige Unterlagen bitte an unsere Personalabteilung', 4], ['Fragen beantwortet Ihnen gern Frau Lang, Telefon 0821 …', 4]],
    agg: -1,
  },
  {
    id: 'stadtwerke', job: 'Elektroniker (m/w/d) für Betriebstechnik', firma: 'Stadtwerke Riesbach GmbH',
    s: [['kommunaler Versorger für Strom, Wasser und Wärme mit rund 400 Beschäftigten', 0], ['seit über 100 Jahren verlässlicher Partner für 60.000 Kundinnen und Kunden', 0], ['Wartung und Instandsetzung unserer Umspannwerke', 1], ['Teilnahme an der Rufbereitschaft', 1], ['abgeschlossene Ausbildung als Elektroniker/in für Betriebstechnik', 2], ['Sie sind zwischen 25 und 35 Jahre alt und belastbar', 2], ['Bezahlung nach Tarifvertrag (TVöD) plus Rufbereitschaftszulage', 3], ['sicherer Arbeitsplatz und betriebliche Altersvorsorge', 3], ['Bewerbung bitte bis 31.01. über unser Online-Portal', 4], ['bitte Kennziffer ET-2027-04 angeben', 4]],
    agg: 5, why: 'Eine Altersspanne benachteiligt Bewerber wegen ihres <b>Alters</b> – verboten nach dem AGG.',
  },
  {
    id: 'landtechnik', job: 'Industriekaufmann/-frau (m/w/d) im Einkauf', firma: 'Huber Landtechnik GmbH',
    s: [['familiengeführter Hersteller von Erntemaschinen, Exportanteil 70 %', 0], ['Standorte in Bayern, Polen und Brasilien', 0], ['Verhandlung mit Lieferanten aus dem In- und Ausland', 1], ['Bestellabwicklung und Terminverfolgung in SAP', 1], ['abgeschlossene kaufmännische Ausbildung, idealerweise erste Erfahrung im Einkauf', 2], ['Deutsch als Muttersprache und verhandlungssicheres Englisch', 2], ['Gleitzeit mit der Möglichkeit zum mobilen Arbeiten', 3], ['Zuschuss zum Deutschlandticket und Kantine', 3], ['Ihre Unterlagen mit Gehaltsvorstellung und frühestem Eintrittstermin', 4], ['Ansprechpartner: Herr Wolf, Personalabteilung', 4]],
    agg: 5, why: '„Muttersprache“ benachteiligt wegen der <b>ethnischen Herkunft</b> – besser: „sehr gute Deutschkenntnisse“.',
  },
  {
    id: 'alpentec', job: 'Mechatroniker (m/w/d) im Kundendienst', firma: 'Alpentec Service GmbH',
    s: [['Spezialist für Seilbahn- und Fördertechnik im Alpenraum', 0], ['Verstärkung für unser junges, dynamisches Team', 0], ['Fehlersuche und Reparatur direkt beim Kunden', 1], ['Durchführung von Wartungen nach Serviceplan', 1], ['Kenntnisse in Hydraulik und Pneumatik', 2], ['Reisebereitschaft und Führerschein Klasse B', 2], ['Firmenwagen, auch zur privaten Nutzung', 3], ['Auslösung und Zuschläge bei Montageeinsätzen', 3], ['Bewerbung gern auch per WhatsApp oder E-Mail', 4], ['Rückfragen gern an Frau Egger, Telefon 08821 …', 4]],
    agg: 1, why: '„junges Team“ deutet an, dass Ältere unerwünscht sind – Benachteiligung wegen des <b>Alters</b>.',
  },
  {
    id: 'produktdesign', job: 'Technische/r Produktdesigner/in (m/w/d)', firma: 'Kessler Anlagenbau GmbH',
    s: [['Hersteller von Abfüllanlagen für die Getränkeindustrie mit 650 Mitarbeitenden', 0], ['Teil einer internationalen Unternehmensgruppe', 0], ['Erstellung von 3D-Modellen und Fertigungszeichnungen', 1], ['Pflege der Stücklisten im ERP-System', 1], ['Ausbildung zum/zur Technischen Produktdesigner/in', 2], ['sicherer Umgang mit SolidWorks – Erfahrung mit PDM von Vorteil', 2], ['30 Tage Urlaub und eine 35-Stunden-Woche', 3], ['eigene Akademie mit Weiterbildungsangeboten', 3], ['Bitte bewerben Sie sich unter Angabe der Kennziffer TPD-12', 4], ['Bewerbungsschluss ist der 28.02.', 4]],
    agg: -1,
  },
];

// ───────────── Darf man das fragen? ─────────────
// [Frage, Stelle, zulässig?, Erklärung] – Faustregel: erlaubt ist, was für die Stelle wichtig ist; was das AGG schützt oder Privatsache ist, ist tabu
const FRAGEN_STD = 'Techniker/in Konstruktion · Industriebetrieb';
const FRAGEN = [
  ['Wann können Sie die Arbeit frühestens aufnehmen?', FRAGEN_STD, true, 'Der Eintrittstermin ist für die Planung wichtig – er steht auch im Fragebogen der Präsentation.'],
  ['Sind Sie zurzeit in ungekündigter Stellung?', FRAGEN_STD, true, 'Wichtig für Kündigungsfrist und Eintrittstermin – steht so im Fragebogen der Präsentation.'],
  ['Welche Gehaltsvorstellung haben Sie?', FRAGEN_STD, true, 'Der Gehaltswunsch darf gefragt werden (Fragebogen: „Gehaltswunsch?“).'],
  ['Waren Sie schon einmal bei uns beschäftigt – z. B. als Aushilfe oder Praktikant?', FRAGEN_STD, true, 'Steht im Fragebogen der Präsentation – wichtig u. a. für befristete Verträge.'],
  ['Leiden Sie an einer Krankheit, die Ihre Arbeitsfähigkeit für genau diese Stelle einschränkt oder andere gefährdet?', FRAGEN_STD, true, 'Zulässig, weil die Frage auf die Stelle bezogen ist – so steht sie auch im Fragebogen.'],
  ['Wären Sie mit einer ärztlichen Eignungsuntersuchung einverstanden?', FRAGEN_STD, true, 'Die Bereitschaft dazu darf abgefragt werden – steht so im Fragebogen der Präsentation.'],
  ['Mit welchen 3D-CAD-Programmen haben Sie schon konstruiert?', FRAGEN_STD, true, 'Eine fachliche Frage zur Stelle – immer zulässig.'],
  ['Sind Sie bereit, mehrmals im Monat zu Kunden zu reisen?', FRAGEN_STD, true, 'Reisebereitschaft ist ein mögliches Auswahlkriterium (Präsentation) – wenn die Stelle es verlangt, darf man fragen.'],
  ['Unterliegen Sie einem Wettbewerbsverbot Ihres bisherigen Arbeitgebers?', FRAGEN_STD, true, 'Das betrifft direkt die neue Tätigkeit – zulässig.'],
  ['Sind Sie wegen Verkehrsdelikten vorbestraft?', 'Berufskraftfahrer/in · Spedition', true, 'Nach Vorstrafen darf nur gefragt werden, wenn sie für die Stelle wichtig sind – bei Berufskraftfahrern sind Verkehrsdelikte das.'],
  ['Sind Sie wegen Diebstahl oder Betrug vorbestraft?', 'Kassierer/in · Bank', true, 'Wer mit fremdem Geld umgeht, muss vertrauenswürdig sein – Vermögensdelikte sind hier für die Stelle wichtig.'],
  ['Haben Sie einen gültigen Führerschein der Klasse B?', 'Servicetechniker/in im Außendienst mit Firmenwagen', true, 'Für diese Stelle braucht man den Führerschein – also darf man fragen.'],
  ['Sind Sie schwanger?', FRAGEN_STD, false, 'Unzulässig – sie würde Frauen wegen ihres Geschlechts benachteiligen (AGG).'],
  ['Planen Sie in nächster Zeit Kinder?', FRAGEN_STD, false, 'Familienplanung ist Privatsache – und benachteiligt vor allem Frauen (AGG).'],
  ['Welcher Religion gehören Sie an?', FRAGEN_STD, false, 'Religion ist durch das AGG geschützt – nur bei kirchlichen Arbeitgebern kann das anders sein.'],
  ['Sind Sie Mitglied einer Gewerkschaft?', FRAGEN_STD, false, 'Unzulässig – niemand darf wegen einer Gewerkschaftsmitgliedschaft benachteiligt werden.'],
  ['Welche Partei wählen Sie?', FRAGEN_STD, false, 'Die politische Einstellung ist Privatsache – außer man bewirbt sich z. B. bei einer Partei.'],
  ['Welche Krankheiten hatten Sie in den letzten fünf Jahren?', FRAGEN_STD, false, 'Zu allgemein – erlaubt sind nur Fragen nach Krankheiten, die die Arbeit auf dieser Stelle einschränken.'],
  ['Wollen Sie demnächst heiraten?', FRAGEN_STD, false, 'Heiratspläne sind Privatsache und haben mit der Eignung nichts zu tun.'],
  ['Aus welchem Land stammt Ihre Familie?', FRAGEN_STD, false, 'Die ethnische Herkunft ist durch das AGG geschützt.'],
  ['Wie alt sind Sie – passen Sie überhaupt in unser junges Team?', FRAGEN_STD, false, 'Benachteiligung wegen des Alters – nach dem AGG verboten.'],
  ['Sind Sie wegen zu schnellen Fahrens vorbestraft?', 'Konstrukteur/in im Büro', false, 'Hat mit der Stelle nichts zu tun – nach Vorstrafen darf nur gefragt werden, wenn sie für die Stelle wichtig sind.'],
  ['Haben Sie Schulden oder laufende Kredite?', FRAGEN_STD, false, 'Vermögensverhältnisse gehen den Arbeitgeber nichts an – außer bei Stellen mit Geld und besonderem Vertrauen.'],
  ['Sind Sie als schwerbehindert anerkannt?', FRAGEN_STD, false, 'Die Anmerkung im Fragebogen der Präsentation sagt: Zulässigkeit strittig – wohl unzulässig (Benachteiligung wegen Behinderung).'],
];

// ───────────── Einstellungstest: Testblatt aus der Präsentation ─────────────
// [Zahlenreihe, nächste Zahl, Regel]
const ETEST = [
  [[2, 4, 6, 8, 10], 12, '+2'],
  [[5, 3, 1, -1, -3], -5, '−2'],
  [[1, 2, 4, 8, 16], 32, '·2'],
  [[8, 4, 6, 3, 5], 2.5, ':2 und +2 im Wechsel'],
  [[243, 81, 27, 9, 3], 1, ':3'],
  [[0.2, 1, 5, 25, 125], 625, '·5'],
  [[20, 18, 36, 33, 99], 95, '−2, ·2, −3, ·3, −4'],
  [[12, 13, 11, 14, 10], 15, '+1, −2, +3, −4, +5'],
  [[1, 2, 6, 24, 120], 720, '·2, ·3, ·4, ·5, ·6'],
  [[30, 60, 20, 80, 16], 96, '·2, :3, ·4, :5, ·6'],
  [[3, 3, 5, 15, 19], 95, '·1, +2, ·3, +4, ·5'],
  [[23, 20, 24, 19, 25], 18, '−3, +4, −5, +6, −7'],
  [[300, 150, 152, 76, 78], 39, ':2 und +2 im Wechsel'],
  [[4, 5, 7, 10, 14], 19, '+1, +2, +3, +4, +5'],
  [[8, 13, 20, 29, 40], 53, '+5, +7, +9, +11, +13'],
  [[55, 11, 110, 33, 220], 99, 'zwei Reihen im Wechsel: 55 → 110 → 220 (·2) und 11 → 33 → 99 (·3)'],
  [[24, 98, 37, 24, 98], 37, 'die Gruppe 24 · 98 · 37 wiederholt sich'],
  [[24, 21, 63, 60, 180], 177, '−3 und ·3 im Wechsel'],
  [[1, 2, 3, 5, 7, 11, 13], 17, 'Primzahlen (vorne mit der 1)'],
  [[27, 23, 46, 43, 86], 84, '−4, ·2, −3, ·2, −2'],
];
// Aufgabe 2 vom Testblatt: „Was passt nicht in die Reihe?“ – Kästchen als [oben links, oben rechts, unten links, unten rechts]
const ETEST_L = { boxes: [['C', 'D', 'F', 'E'], ['G', 'H', 'J', 'I'], ['K', 'L', 'N', 'M'], ['O', 'P', 'Q', 'R'], ['S', 'T', 'V', 'U']], odd: 3, why: 'In (d) stehen die Buchstaben zeilenweise (O P / Q R) – in allen anderen Kästchen laufen sie im Uhrzeigersinn.' };
