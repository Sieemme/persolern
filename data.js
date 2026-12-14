'use strict';
/* Lerninhalte – PersoLern · Personal & Bewerbung (Betriebswirtschaft, Bereich Leistungserstellung)
   Quellen: Nutzwertanalyse „Bewerberauswahl“ (Unterrichtsblatt mit Lösung), Infoblatt „Die Bewerbungsmappe“
   (äußere Form, Fehler & Tipps, Deckblatt, Foto, Lebenslauf), drei Anschreiben an die CTE Entwicklungen GmbH
   die Präsentation „Bewerber auswählen und einstellen“ (Bewerberauswahl Maschinenbau: Auswahlmethoden, vollständige
   Bewerbung, Nutzen der Scoring-Tabelle, Vorstellungsgespräch, Fragebogen, Einstellungstests, Assessmentcenter)
   und die Mitschrift „Scoring-Tabelle“ mit dem Prüfungsstoff:
     Stellenanzeige komplett · „zwischen den Zeilen lesen“ · Personalbeschaffung intern/extern · Präsentation Bewerber · (Reflexion nicht)
   Zu Stellenanzeige und Personalbeschaffung gibt es kein Blatt → Inhalte nach dem üblichen BWL-Schulstoff.
     [[Begriff]]             = Fachbegriff/Schlüsselwort (wird markiert; bei „Wortlaut“-Karten automatisch geprüft)
     [[Anzeige|Alternative]] = Schlüsselwort mit erlaubter anderer Schreibweise
     z: 1 = Ergänzung über den Stoff hinaus (nur sichtbar, wenn im Profil eingeschaltet; nie in der Prüfung)
   Kartentypen: say (Wortlaut) · type (Fachbegriff eintippen; ans = Gruppen von Schreibweisen) · flash · mc (o, c) · tf (c)
     · cloze (___, o, c) · match (pairs) · cat (cats, items) · multi (items: [Text, richtig?])
   Keine Reihenfolge-Karten, keine Paragrafen, nichts, was man ohne Wissen beantworten kann.
   WICHTIG: Karten-IDs sind die Fortschritts-Schlüssel – nie umbenennen. */

const TOPICS = [
  { id: 'ueber', name: 'Der Überblick: Begriffe & roter Faden', art: 'ueber', desc: 'Personalbedarf → Beschaffung → Anzeige → Bewerbung → Auswahl · Hard & Soft Skills · AGG' },
  { id: 'besch', name: 'Personalbeschaffung: intern oder extern?', art: 'besch', stoff: 1, desc: 'Beschaffungswege, Vor- und Nachteile – und wann was besser passt' },
  { id: 'anz', name: 'Die Stellenanzeige komplett', art: 'anz', stoff: 1, desc: 'Die 5 Bausteine · Anforderungsprofil · Muss- und Kann-Anforderungen · AGG' },
  { id: 'zeilen', name: 'Zwischen den Zeilen lesen', art: 'zeilen', stoff: 1, desc: 'Was Formulierungen in Stellenanzeigen und Anschreiben wirklich verraten' },
  { id: 'mappe', name: 'Die Bewerbungsmappe', art: 'mappe', stoff: 1, desc: 'Äußere Form · Anschreiben lose obendrauf · Deckblatt · Foto · Kopien statt Originale' },
  { id: 'fehler', name: 'Fehler & Tipps im Anschreiben', art: 'fehler', stoff: 1, desc: 'Die typischen Fehler vom Infoblatt – und wie man es besser macht' },
  { id: 'lebenslauf', name: 'Der Lebenslauf', art: 'lebenslauf', stoff: 1, desc: 'tabellarisch, wahrheitsgetreu, lückenlos · Inhalte · Ort, Datum, Unterschrift' },
  { id: 'auswahl', name: 'Bewerberauswahl: die Methoden', art: 'auswahl', stoff: 1, desc: 'Unterlagen auswerten · Vorstellungsgespräch · Fragebogen · Einstellungstests · Assessmentcenter' },
  { id: 'nwa', name: 'Nutzwertanalyse (Scoring-Tabelle)', art: 'nwa', stoff: 1, desc: 'Kriterien, Gewichtung, Punkte 1–5 · Ergebnis = Gewichtung · Bewertung · Grenzen' },
  { id: 'fall', name: 'Fall CTE: drei Bewerber im Vergleich', art: 'fall', stoff: 1, desc: 'Laura Schneider, Markus Hoffmann, Kevin Müller – analysieren, bewerten, präsentieren' },
];

// Prüfungsstoff laut Mitschrift (Startseite)
const STOFF = [
  { id: 'scoring', e: '⚖️', t: 'Scoring-Tabelle', sub: 'Nutzwertanalyse rechnen und beurteilen', topics: ['nwa'] },
  { id: 'auswahl', e: '🧩', t: 'Bewerberauswahl: die Methoden', sub: 'Präsentation: Gespräch, Fragebogen, Tests, Assessmentcenter', topics: ['auswahl'] },
  { id: 'anz', e: '📰', t: 'Stellenanzeige komplett', sub: '5 Bausteine, Muss/Kann, AGG', topics: ['anz'] },
  { id: 'zeilen', e: '🔍', t: 'Zwischen den Zeilen lesen', sub: 'Anzeigen und Anschreiben entschlüsseln', topics: ['zeilen'] },
  { id: 'besch', e: '🏢', t: 'Personalbeschaffung intern / extern', sub: 'Wege, Vor- und Nachteile', topics: ['besch'] },
  { id: 'praes', e: '🎤', t: 'Präsentation Bewerber', sub: 'Mappe, Anschreiben, Lebenslauf, Fall CTE', topics: ['mappe', 'fehler', 'lebenslauf', 'fall'] },
];

const CARDS = [
  // ───────────── Überblick: Begriffe & roter Faden ─────────────
  { id: 'u1', topic: 'ueber', t: 'flash', q: 'Der rote Faden: Wie läuft eine Stellenbesetzung im Großen und Ganzen ab?', a: '[[Personalbedarf]] erkennen → [[Personalbeschaffung]] (intern oder extern, z. B. mit einer [[Stellenanzeige]]) → Bewerbungen kommen an ([[Bewerbungsmappe]]: Anschreiben, Lebenslauf, Zeugnisse) → [[Vorauswahl]]: Unterlagen prüfen, [[zwischen den Zeilen lesen]] → [[Endauswahl]] mit der [[Scoring-Tabelle]] (Nutzwertanalyse) → [[Vorstellungsgespräch]] (evtl. Fragebogen, Einstellungstest, Assessmentcenter) → Entscheidung.', art: 'ueber' },
  { id: 'u2', topic: 'ueber', t: 'type', q: 'Wie heißt der Vorgang, bei dem ein Unternehmen benötigte Mitarbeiter <b>von innen oder von außen</b> gewinnt?', ans: [['Personalbeschaffung']] },
  { id: 'u3', topic: 'ueber', t: 'type', q: 'Wie heißt die Liste aller Anforderungen, die ein Bewerber für eine Stelle mitbringen soll – Ausbildung, Kenntnisse, persönliche Eigenschaften?', ans: [['Anforderungsprofil']] },
  { id: 'u4', topic: 'ueber', t: 'type', q: 'Das Gegenstück zum Anforderungsprofil beschreibt die <b>Stelle selbst</b>: Aufgaben, Verantwortung, Einordnung im Betrieb. Wie heißt sie?', ans: [['Stellenbeschreibung']] },
  { id: 'u5', topic: 'ueber', t: 'say', q: 'Was sind <b>Hard Skills</b>, was sind <b>Soft Skills</b>?', a: 'Hard Skills sind [[fachliche Fähigkeiten|fachliche Kenntnisse]], die man [[erlernen]] und [[nachweisen]] kann (Zeugnisse, Zertifikate) – z. B. CAD, Englisch, Berufserfahrung. Soft Skills sind [[persönliche]] und [[soziale]] Fähigkeiten – z. B. Teamfähigkeit, Motivation, Zuverlässigkeit.' },
  { id: 'u6', topic: 'ueber', t: 'cat', q: 'Hard Skill oder Soft Skill?', cats: ['Hard Skill', 'Soft Skill'], items: [['CAD-Erfahrung', 0], ['Englischkenntnisse', 0], ['Staplerschein', 0], ['Teamfähigkeit', 1], ['Motivation', 1], ['Pünktlichkeit', 1], ['Berufserfahrung als Konstrukteur', 0], ['Kommunikationsfähigkeit', 1]] },
  { id: 'u7', topic: 'ueber', t: 'type', q: 'Wofür steht die Abkürzung <b>AGG</b>?', ans: [['Allgemeines Gleichbehandlungsgesetz']] },
  { id: 'u8', topic: 'ueber', t: 'type', q: 'Wie nennt die Mitschrift die Nutzwertanalyse bei der Bewerberauswahl?', ans: [['Scoring-Tabelle', 'Scoringtabelle', 'Scoring Tabelle', 'Scoring-Modell']] },
  { id: 'u9', topic: 'ueber', t: 'mc', q: 'Was ist der Unterschied zwischen <b>Vorauswahl</b> und <b>Endauswahl</b>?', o: ['Vorauswahl: Unterlagen grob sichten · Endauswahl: die Besten genau vergleichen (Scoring-Tabelle)', 'Vorauswahl: alle internen Bewerber prüfen · Endauswahl: alle externen Bewerber zum Gespräch einladen', 'Vorauswahl macht der Betriebsrat, die Endauswahl die Personalabteilung', 'Vorauswahl: Vorstellungsgespräch · Endauswahl: Unterlagen lesen'], c: 0 },
  { id: 'u10', topic: 'ueber', t: 'mc', q: 'Was ist eine <b>Initiativbewerbung</b>?', o: ['eine Bewerbung ohne ausgeschriebene Stelle – aus eigenem Antrieb', 'eine Bewerbung auf eine innerbetriebliche Stellenausschreibung', 'die allererste Bewerbung direkt nach der Ausbildung', 'eine Bewerbung, die eine Personalberatung für einen einreicht'], c: 0 },
  { id: 'u11', topic: 'ueber', t: 'type', q: 'Wie heißt die Zahl an Arbeitskräften, die ein Unternehmen zusätzlich braucht – z. B. weil jemand in Rente geht oder die Aufträge steigen?', ans: [['Personalbedarf']] },
  { id: 'u12', topic: 'ueber', t: 'type', q: 'Welches Dokument stellt der Arbeitgeber beim Ausscheiden über Leistung und Verhalten aus – und es gehört (als Kopie) in die Bewerbungsmappe?', ans: [['Arbeitszeugnis']] },
  { id: 'u13', topic: 'ueber', t: 'mc', q: 'Woraus macht man die <b>Kriterien</b> für die Scoring-Tabelle sinnvollerweise?', o: ['aus dem Anforderungsprofil der Stelle', 'aus dem Lebenslauf des Bewerbers, der am besten gefällt', 'aus der Unternehmensdarstellung („Wir sind …“)', 'aus den Leistungen, die das Unternehmen bietet'], c: 0, x: 'Was in der Anzeige gefordert wird (Hard und Soft Skills), wird in der Scoring-Tabelle bewertet – so passt die Auswahl zur Stelle.' },

  // ───────────── Personalbeschaffung intern / extern ─────────────
  { id: 'b1', topic: 'besch', t: 'say', q: 'Was ist <b>interne</b>, was ist <b>externe</b> Personalbeschaffung?', a: 'Intern: Die Stelle wird mit [[Mitarbeitern aus dem eigenen Unternehmen]] besetzt (z. B. [[Versetzung]], [[Beförderung]], innerbetriebliche Stellenausschreibung). Extern: Die Stelle wird mit Personal [[vom Arbeitsmarkt]], also [[von außen]], besetzt (z. B. [[Stellenanzeige]], [[Agentur für Arbeit]], [[Personalberater]]).' },
  { id: 'b2', topic: 'besch', t: 'cat', q: 'Interner oder externer Beschaffungsweg?', cats: ['intern', 'extern'], items: [['innerbetriebliche Stellenausschreibung (Intranet, Schwarzes Brett)', 0], ['Versetzung aus einer anderen Abteilung', 0], ['Übernahme eines eigenen Auszubildenden', 0], ['Stellenanzeige in einer Online-Jobbörse', 1], ['Agentur für Arbeit', 1], ['Personalberater / Headhunter', 1]] },
  { id: 'b3', topic: 'besch', t: 'cat', q: 'Intern oder extern? Achtung, hier wird’s kniffliger.', cats: ['intern', 'extern'], items: [['Mehrarbeit / Überstunden der Belegschaft', 0], ['Beförderung zum Teamleiter', 0], ['„Mitarbeiter werben Mitarbeiter“', 1], ['Zeitarbeit / Personalleasing', 1], ['Stand auf einer Job- und Karrieremesse', 1], ['Weiterbildung eines Mitarbeiters für die neue Aufgabe', 0]], x: '„Mitarbeiter werben Mitarbeiter“ ist <b>extern</b>: Der Tipp kommt zwar von innen, aber der neue Kollege kommt vom Arbeitsmarkt. Zeitarbeitskräfte kommen von einer anderen Firma → extern.' },
  { id: 'b4', topic: 'besch', t: 'cat', q: 'Vorteil oder Nachteil der <b>internen</b> Beschaffung?', cats: ['Vorteil', 'Nachteil'], items: [['geringe Kosten (keine Anzeigen, kein Berater)', 0], ['Bewerber ist bekannt → geringes Risiko einer Fehlbesetzung', 0], ['kurze Einarbeitung, kennt Betrieb und Abläufe', 0], ['Aufstiegschancen motivieren die Belegschaft', 0], ['kleine Auswahl', 1], ['Betriebsblindheit – wenig neue Ideen', 1], ['die alte Stelle wird frei → die Lücke verschiebt sich nur', 1], ['Neid und Rivalität unter den Kollegen', 1]] },
  { id: 'b5', topic: 'besch', t: 'cat', q: 'Vorteil oder Nachteil der <b>externen</b> Beschaffung?', cats: ['Vorteil', 'Nachteil'], items: [['große Auswahl an Bewerbern', 0], ['neue Ideen und Know-how von außen', 0], ['der Personalbedarf wird wirklich gedeckt (keine neue Lücke)', 0], ['hohe Kosten (Anzeigen, Personalberater)', 1], ['dauert meist länger', 1], ['Bewerber unbekannt → höheres Risiko einer Fehlbesetzung', 1], ['längere Einarbeitung', 1], ['Frust bei Mitarbeitern, die auf den Aufstieg gehofft haben', 1]] },
  { id: 'b6', topic: 'besch', t: 'mc', q: 'Ein Mitarbeiter wird intern auf die freie Stelle versetzt. Warum ist der Personalbedarf damit oft <b>noch nicht</b> gelöst?', o: ['Seine bisherige Stelle wird frei – die Lücke verschiebt sich nur', 'Interne Bewerber dürfen erst nach einem Jahr die Stelle wechseln', 'Der Betriebsrat muss jeder Versetzung widersprechen', 'Interne Bewerber brauchen grundsätzlich eine längere Einarbeitung als externe Bewerber'], c: 0 },
  { id: 'b7', topic: 'besch', t: 'tf', q: 'Bei der internen Beschaffung ist das Risiko einer Fehlbesetzung meist geringer als bei der externen.', c: true, x: 'Man kennt Leistung und Verhalten des Mitarbeiters schon – bei Externen verlässt man sich auf Unterlagen und ein Gespräch.' },
  { id: 'b8', topic: 'besch', t: 'mc', q: 'Was meint der Begriff <b>Betriebsblindheit</b>?', o: ['Man sieht eigene Fehler nicht mehr, weil man alles „schon immer so“ macht', 'Ein Mitarbeiter kennt die anderen Abteilungen seines Betriebs nicht', 'Der Betrieb achtet zu wenig auf Arbeitssicherheit', 'Bewerber dürfen den Betrieb vor dem Vorstellungsgespräch nicht von innen besichtigen'], c: 0 },
  { id: 'b9', topic: 'besch', t: 'type', q: 'Wie nennt man externe Vermittler, die gezielt Fach- und Führungskräfte suchen und abwerben?', ans: [['Headhunter', 'Personalberater', 'Personalvermittler', 'Personalberatung']] },
  { id: 'b10', topic: 'besch', t: 'mc', q: 'Die CTE braucht <b>schnell und günstig</b> einen Teamleiter Konstruktion. Im Team arbeitet seit sechs Jahren ein erfahrener Techniker mit Führungswunsch. Was spricht hier am meisten für <b>intern</b>?', o: ['schnell, günstig, man kennt ihn, kurze Einarbeitung – und es motiviert die anderen', 'große Auswahl an Bewerbern und neue Ideen von außen – ohne jede Betriebsblindheit', 'seine alte Stelle muss danach nicht nachbesetzt werden', 'unter den Kollegen kann es keinen Neid geben'], c: 0 },
  { id: 'b11', topic: 'besch', t: 'mc', q: 'Die CTE will in ein <b>neues Geschäftsfeld</b> (Medizintechnik) einsteigen – im Haus hat niemand Erfahrung damit. Welche Beschaffung passt besser?', o: ['extern – das neue Know-how gibt es nur von außen', 'intern – die Mitarbeiter kennen den Betrieb bereits', 'intern – bei neuen Geschäftsfeldern ist das vorgeschrieben', 'extern – weil externe Beschaffung immer billiger ist'], c: 0 },
  { id: 'b12', topic: 'besch', t: 'mc', q: 'Für <b>acht Wochen</b> gibt es einen Auftragsberg. Was ist am sinnvollsten?', o: ['Mehrarbeit (Überstunden) oder Zeitarbeit', 'eine unbefristete Einstellung über einen Headhunter', 'die Beförderung eines Mitarbeiters', 'Initiativbewerbungen abwarten'], c: 0, x: 'Für einen kurzen Engpass lohnt sich keine teure, langwierige Dauerlösung.' },
  { id: 'b13', topic: 'besch', t: 'type', q: 'Wie nennt man es, wenn ein Unternehmen Arbeitskräfte von einer anderen Firma „ausleiht“?', ans: [['Zeitarbeit', 'Personalleasing', 'Arbeitnehmerüberlassung', 'Leiharbeit']] },
  { id: 'b14', topic: 'besch', t: 'mc', q: 'Ein Kollege wird zum Vorgesetzten seiner bisherigen Teamkollegen befördert. Welches Problem kann auftreten?', o: ['Akzeptanzprobleme und Neid im Team', 'Er muss den Betrieb erst kennenlernen', 'Das Unternehmen zahlt hohe Anzeigenkosten', 'Er bringt zu viele neue Ideen von außen mit'], c: 0 },
  { id: 'b15', topic: 'besch', t: 'multi', q: 'Welche Kosten fallen typischerweise <b>nur</b> bei <b>externer</b> Beschaffung an?', items: [['Anzeigenkosten (Jobbörse, Zeitung)', true], ['Honorar für einen Personalberater', true], ['längere Einarbeitung eines Betriebsfremden', true], ['Zuschläge für Überstunden der eigenen Leute', false], ['Nachbesetzung der Stelle, die durch eine Versetzung frei wird', false]] },
  { id: 'b16', topic: 'besch', t: 'flash', q: 'Intern oder extern? Nenne je zwei Vor- und Nachteile.', a: '<b>Intern +</b> [[günstig]] und schnell, Bewerber [[bekannt]] (geringes Risiko), kurze Einarbeitung, [[Motivation]] durch Aufstiegschancen · <b>Intern −</b> [[kleine Auswahl]], [[Betriebsblindheit]], Lücke verschiebt sich, Neid.<br><b>Extern +</b> [[große Auswahl]], [[neue Ideen]], Bedarf wirklich gedeckt · <b>Extern −</b> [[teuer]], dauert länger, [[Risiko Fehlbesetzung]], lange Einarbeitung, Frust bei internen Aufstiegskandidaten.' },
  { id: 'b17', topic: 'besch', t: 'tf', q: 'Abgelehnte <b>interne</b> Bewerber können enttäuscht und demotiviert sein.', c: true, x: 'Bei intern konkurrieren Kollegen um eine Stelle – wer leer ausgeht, ist oft frustriert. Bei extern sind es die, deren Aufstieg „blockiert“ wurde.' },
  { id: 'b18', topic: 'besch', t: 'tf', q: 'Der Betriebsrat kann verlangen, dass freie Stellen zuerst innerbetrieblich ausgeschrieben werden.', c: true, z: 1 },
  { id: 'b19', topic: 'besch', t: 'cat', q: 'Interne Beschaffung <b>mit</b> oder <b>ohne</b> Personalbewegung (wechselt jemand die Stelle)?', cats: ['mit Bewegung', 'ohne Bewegung'], items: [['Versetzung', 0], ['Beförderung', 0], ['Mehrarbeit / Überstunden', 1], ['Urlaubsverschiebung', 1], ['Qualifizierung am bisherigen Arbeitsplatz', 1]], z: 1 },

  // ───────────── Die Stellenanzeige komplett ─────────────
  { id: 'a1', topic: 'anz', t: 'say', q: 'Aus welchen <b>5 Bausteinen</b> besteht eine vollständige Stellenanzeige?', a: '[[Unternehmensdarstellung]] („Wir sind …“) · [[Aufgaben]] / Stellenbeschreibung („Wir suchen …“, Ihre Aufgaben) · [[Anforderungsprofil]] („Wir erwarten …“, Ihr Profil) · [[Leistungen]] des Unternehmens („Wir bieten …“) · [[Bewerbungshinweise|Kontakt]] („Ihre Bewerbung …“: Ansprechpartner, Frist, Unterlagen)', art: 'anz' },
  { id: 'a2', topic: 'anz', t: 'cat', q: 'In welchen Baustein der Anzeige gehört der Satz?', cats: ['Wir sind', 'Aufgaben', 'Profil'], items: [['mittelständisches Familienunternehmen mit 250 Mitarbeitern im Sondermaschinenbau', 0], ['Kunden aus der Automobil- und Lebensmittelindustrie, Standorte in Augsburg und Shanghai', 0], ['Konstruktion von Baugruppen mit 3D-CAD', 1], ['Abstimmung mit Fertigung und Vertrieb', 1], ['abgeschlossene Weiterbildung zum staatlich geprüften Techniker Maschinenbau', 2], ['Erfahrung mit SolidWorks oder Creo', 2]] },
  { id: 'a3', topic: 'anz', t: 'cat', q: 'Und wohin gehören diese Sätze?', cats: ['Profil', 'Wir bieten', 'Bewerbung'], items: [['gute Englischkenntnisse in Wort und Schrift', 0], ['selbstständige, strukturierte Arbeitsweise', 0], ['30 Tage Urlaub und flexible Arbeitszeiten', 1], ['betriebliche Altersvorsorge und Weiterbildungsbudget', 1], ['Bitte senden Sie Ihre Unterlagen unter Angabe der Kennziffer 24-117 bis zum 15.01.', 2], ['Ihre Ansprechpartnerin: Frau Weiß, Personalabteilung', 2]] },
  { id: 'a4', topic: 'anz', t: 'cat', q: 'Gehört das zu den <b>Aufgaben</b> (was man tut) oder zum <b>Profil</b> (was man mitbringt)?', cats: ['Aufgaben', 'Profil'], items: [['Erstellung technischer Zeichnungen und Dokumentationen', 0], ['sicherer Umgang mit 3D-CAD', 1], ['Betreuung von Kundenprojekten von der Idee bis zur Serie', 0], ['Reisebereitschaft (ca. 20 %)', 1], ['Mitarbeit an der Weiterentwicklung unserer Produkte', 0], ['Kommunikationsstärke und Teamgeist', 1]] },
  { id: 'a5', topic: 'anz', t: 'mc', q: 'Was ist der Unterschied zwischen <b>Muss-</b> und <b>Kann-Anforderungen</b>?', o: ['Muss = unbedingt nötig, sonst Absage · Kann = wünschenswert, bringt Pluspunkte', 'Muss = steht später im Arbeitsvertrag · Kann = steht nur in der Stellenanzeige', 'Muss = Hard Skills · Kann = Soft Skills', 'Muss = gilt für externe · Kann = gilt für interne Bewerber'], c: 0 },
  { id: 'a6', topic: 'anz', t: 'cat', q: 'Muss- oder Kann-Anforderung? Achte auf die Signalwörter!', cats: ['Muss', 'Kann'], items: [['Voraussetzung ist ein Führerschein der Klasse B', 0], ['Sie verfügen über eine abgeschlossene Ausbildung …', 0], ['zwingend erforderlich: Schweißerprüfung', 0], ['idealerweise Erfahrung mit SAP', 1], ['Python-Kenntnisse sind von Vorteil', 1], ['wünschenswert: erste Führungserfahrung', 1]] },
  { id: 'a7', topic: 'anz', t: 'multi', q: 'Was gehört in den Baustein <b>„Ihre Bewerbung“</b>?', items: [['Ansprechpartner mit Kontaktdaten', true], ['Bewerbungsfrist', true], ['gewünschte Unterlagen und Bewerbungsweg (E-Mail, Portal)', true], ['Kennziffer bzw. Referenznummer', true], ['Branche, Größe und Standorte des Unternehmens', false], ['Urlaubstage und Zusatzleistungen', false]] },
  { id: 'a8', topic: 'anz', t: 'mc', q: 'Warum stellt sich das Unternehmen in der Anzeige überhaupt selbst vor („Wir sind …“)?', o: ['Es will sich als attraktiver Arbeitgeber zeigen und die passenden Bewerber ansprechen', 'Weil das AGG jedem Unternehmen eine ausführliche Selbstdarstellung in der Anzeige vorschreibt', 'Damit Bewerber den Text wörtlich ins Anschreiben übernehmen', 'Damit die Bewerber die Kennziffer finden'], c: 0 },
  { id: 'a9', topic: 'anz', t: 'multi', q: 'Welche Formulierungen sind nach dem <b>AGG</b> problematisch?', items: [['Techniker (m) bis 30 Jahre gesucht', true], ['junges, dynamisches Team sucht Verstärkung', true], ['Muttersprache Deutsch', true], ['Techniker (m/w/d) für die Konstruktion', false], ['abgeschlossene Weiterbildung zum staatlich geprüften Techniker', false], ['sehr gute Englischkenntnisse in Wort und Schrift', false]], x: '„jung“ und Altersgrenzen benachteiligen wegen des <b>Alters</b>, „Muttersprache“ wegen der <b>Herkunft</b> – besser: „sehr gute Deutschkenntnisse“.' },
  { id: 'a10', topic: 'anz', t: 'multi', q: 'Vor Benachteiligung wegen welcher Merkmale schützt das <b>AGG</b>?', items: [['Geschlecht', true], ['Alter', true], ['ethnische Herkunft', true], ['Religion oder Weltanschauung', true], ['Behinderung', true], ['sexuelle Identität', true], ['fehlende Berufserfahrung', false], ['schlechte Schulnoten', false]] },
  { id: 'a11', topic: 'anz', t: 'mc', q: 'Was ist ein <b>Anforderungsprofil</b> – und wozu braucht man es später noch?', o: ['die geforderten Qualifikationen und Eigenschaften – daraus werden die Scoring-Kriterien', 'die Liste aller Aufgaben und Tätigkeiten, die man auf der ausgeschriebenen Stelle erledigt', 'die Liste der Leistungen, die das Unternehmen bietet', 'die Zusammenfassung der eingegangenen Bewerbungen'], c: 0 },
  { id: 'a12', topic: 'anz', t: 'mc', q: 'Wozu dient eine <b>Kennziffer</b> in der Stellenanzeige?', o: ['Die Personalabteilung kann jede Bewerbung der richtigen Stelle zuordnen', 'Sie nennt die Gehaltsstufe der Stelle', 'Sie zeigt, wie viele Bewerbungen schon eingegangen sind', 'Sie ist die Steuernummer des Unternehmens'], c: 0 },
  { id: 'a13', topic: 'anz', t: 'mc', q: 'Wie nutzt ein Bewerber die Stellenanzeige am besten für sein <b>Anschreiben</b>?', o: ['Er geht gezielt auf die geforderten Anforderungen ein und belegt sie mit eigenen Erfahrungen', 'Er übernimmt die Unternehmensdarstellung wörtlich', 'Er zählt vor allem die Leistungen auf, die er erwartet', 'Gar nicht – ein wirklich gutes Anschreiben passt ohne Änderungen auf jede beliebige Anzeige'], c: 0, x: 'Infoblatt: „Anforderungen nicht erkannt“ → Tipp „Auf Voraussetzungen eingehen“.' },
  { id: 'a14', topic: 'anz', t: 'type', q: 'Wie heißt eine Anzeige, in der der Name des Unternehmens <b>nicht</b> genannt wird (Bewerbungen laufen z. B. über einen Personalberater)?', ans: [['Chiffreanzeige', 'Chiffre-Anzeige', 'anonyme Stellenanzeige']], z: 1 },
  { id: 'a15', topic: 'anz', t: 'tf', q: 'Wer eine Kann-Anforderung nicht erfüllt, sollte sich gar nicht erst bewerben.', c: false, x: 'Kann-Anforderungen („idealerweise“, „von Vorteil“, „wünschenswert“) sind Pluspunkte – keine Ausschlusskriterien.' },
  { id: 'a16', topic: 'anz', t: 'flash', q: 'Woran erkennt man eine <b>gute, vollständige</b> Stellenanzeige?', a: 'Alle [[5 Bausteine]] sind da (Wir sind · Aufgaben · Profil · Wir bieten · Bewerbung), die Stelle ist klar bezeichnet [[(m/w/d)]], [[Muss- und Kann-Anforderungen]] sind erkennbar, die Formulierungen sind [[AGG-konform]] (kein Alter, kein Geschlecht, keine Herkunft) und man weiß, [[wie, bis wann und bei wem]] man sich bewirbt.' },

  // ───────────── Zwischen den Zeilen lesen ─────────────
  { id: 'z1', topic: 'zeilen', t: 'match', q: 'Stellenanzeige entschlüsselt: Was steckt oft hinter der Formulierung?', pairs: [['belastbar, stressresistent', 'hohes Arbeitspensum, Zeitdruck'], ['flache Hierarchien', 'viel Eigenverantwortung, wenige Aufstiegsposten'], ['leistungsgerechte Vergütung', 'Gehalt ist Verhandlungssache'], ['ab sofort', 'Stelle soll schnell besetzt werden']] },
  { id: 'z2', topic: 'zeilen', t: 'match', q: 'Und was bedeuten diese Formulierungen meist?', pairs: [['Reisebereitschaft', 'regelmäßig bei Kunden oder auf Montage'], ['selbstständiges Arbeiten', 'wenig Anleitung, man organisiert sich selbst'], ['hohe Flexibilität', 'wechselnde Zeiten oder Orte, evtl. Überstunden'], ['abwechslungsreiches Aufgabengebiet', 'viele verschiedene Aufgaben – Allrounder gefragt']] },
  { id: 'z3', topic: 'zeilen', t: 'mc', q: 'In der Anzeige steht: „Kenntnisse in Python sind <b>idealerweise</b> vorhanden.“ Was liest man daraus?', o: ['Kann-Anforderung – bewerben lohnt sich auch ohne Python', 'Muss-Anforderung – ohne Python sofort Absage', 'Python ist im Unternehmen verboten', 'Python lernt man in den ersten Wochen sowieso'], c: 0 },
  { id: 'z4', topic: 'zeilen', t: 'mc', q: '„Wir sind ein <b>junges, dynamisches Team</b>.“ Was kann zwischen den Zeilen stehen?', o: ['eher unerfahrene Kollegen, evtl. hohe Fluktuation – und nach dem AGG heikel', 'Das Team bekommt besonders hohe Gehälter', 'Es gibt feste Arbeitszeiten ohne Überstunden', 'Das Unternehmen sucht ausdrücklich Berufserfahrene über 50 Jahre für das Team'], c: 0 },
  { id: 'z5', topic: 'zeilen', t: 'mc', q: 'Markus Hoffmann schreibt: „Außerdem habe ich <b>Grundkenntnisse</b> in der CAD-Konstruktion.“ Was liest der Personalchef zwischen den Zeilen?', o: ['wenig praktische CAD-Erfahrung – für eine Konstruktionsstelle eher schwach', 'er ist eigentlich CAD-Experte, möchte im Anschreiben aber bescheiden wirken', 'er hat eine CAD-Zertifizierung abgelegt', 'er möchte künftig nicht mehr konstruieren'], c: 0 },
  { id: 'z6', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „<b>Obwohl</b> ich bislang <b>keine unmittelbaren Erfahrungen</b> in der technischen Konstruktion sammeln konnte …“ – welcher Fehler vom Infoblatt?', o: ['kontraproduktive Ehrlichkeit – er nennt selbst, was ihm fehlt', 'Leerfloskeln', 'Lücken in der Biografie', 'übertriebene positive Selbstbewertung – er stellt sich besser dar, als er ist'], c: 0, x: 'Zugleich eine <b>Negativformulierung</b>: Keiner will wissen, was man nicht kann.' },
  { id: 'z7', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „… bin ich <b>grundsätzlich bereit</b>, mich mit neuen Themengebieten auseinanderzusetzen.“ Was schwingt mit?', o: ['„grundsätzlich“ schränkt ein – klingt nach Vorbehalt statt nach Begeisterung', 'besonders hohe Lernbereitschaft', 'er zeigt, dass er sich bereits selbstständig in viele neue Themen eingearbeitet hat', 'er stellt eine Gehaltsforderung'], c: 0 },
  { id: 'z8', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „Ich sehe in der Position eine interessante Möglichkeit, mich <b>beruflich neu zu orientieren</b>.“ Wie wirkt das?', o: ['Die Stelle wirkt wie ein Ausprobieren – nicht wie ein gezielter Wunsch', 'Er ist besonders erfahren in der Konstruktion', 'Er will langfristig Führungskraft werden und sieht die Stelle als Sprungbrett dafür', 'Er bringt neue Ideen aus der Konstruktion mit'], c: 0 },
  { id: 'z9', topic: 'zeilen', t: 'mc', q: 'Markus Hoffmann: „Ihre Unternehmensbeschreibung hat mein Interesse geweckt, da Sie in <b>verschiedenen Bereichen der Technik</b> tätig sind und <b>interessante Projekte</b> durchführen.“ Was ist das Problem?', o: ['allgemein und austauschbar – passt auf jede Firma (wirkt wie 08/15)', 'er lobt das Unternehmen zu sehr und wirkt dadurch unterwürfig und unglaubwürdig', 'er nennt zu viele Fachbegriffe', 'er verschweigt seine Ausbildung'], c: 0 },
  { id: 'z10', topic: 'zeilen', t: 'mc', q: 'Laura Schneider: „Zu meinen Aufgaben gehörten insbesondere die Erstellung von <b>3D-CAD-Modellen</b>, die <b>Konstruktion von Baugruppen</b> sowie die Anfertigung technischer Zeichnungen.“ Was liest man heraus?', o: ['konkrete, passende Erfahrung mit Fachvokabular – Worte mit Inhalt gefüllt', 'eine Leerfloskel ohne Aussage', 'übertriebene Selbstbewertung', 'eine Lücke im Lebenslauf'], c: 0 },
  { id: 'z11', topic: 'zeilen', t: 'mc', q: 'Markus Hoffmann: „Ich bin zuverlässig, arbeite gerne im Team und bin bereit, mich in neue Aufgabenbereiche einzuarbeiten.“ Was denkt der Personalchef?', o: ['Leerfloskeln – die Eigenschaften werden nur behauptet, nicht belegt', 'Endlich mal konkrete Beispiele dafür, was er im Team schon geleistet hat', 'Er ist überqualifiziert', 'Er hat Lücken im Lebenslauf'], c: 0 },
  { id: 'z12', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „… bin ich davon überzeugt, dass ich Ihr Unternehmen mit meinen persönlichen Fähigkeiten … <b>bereichern könnte</b>.“ Welcher Fehler steckt drin?', o: ['übertriebene positive Selbstbewertung – das einzustufen ist Sache des Chefs', 'zu wenig konkrete Angaben über die bisherigen Tätigkeiten', 'Lücken in der Biografie', 'vorgefertigtes Anschreiben aus der Schublade – es passt auf jede beliebige Stelle'], c: 0 },
  { id: 'z13', topic: 'zeilen', t: 'mc', q: 'Kevin Müller hebt sein „<b>Interesse an wirtschaftlichen Zusammenhängen</b>“ hervor – für eine Stelle in der Konstruktion. Welcher Fehler vom Infoblatt?', o: ['Anforderungen nicht erkannt – die Stelle verlangt Technik, nicht Wirtschaft', 'Leerfloskeln', 'Nicht- und Negativformulierungen', 'überflüssige persönliche Angaben, zum Beispiel zu Hobbys, Familie und Gesundheit'], c: 0 },
  { id: 'z14', topic: 'zeilen', t: 'flash', q: 'Worauf achtet man beim <b>Zwischen-den-Zeilen-Lesen</b> einer Bewerbung?', a: 'Was wird [[konkret belegt]], was nur [[behauptet]]? Einschränkende Wörter ([[„Grundkenntnisse“]], „grundsätzlich“, „obwohl“), [[Konjunktiv]] („würde“, „könnte“), [[Lücken]] und Ungereimtheiten im Lebenslauf, [[Bezug zur Stelle]] (individuell oder 08/15?) – und was [[fehlt]] (geforderte Kenntnisse gar nicht erwähnt).' },
  { id: 'z15', topic: 'zeilen', t: 'tf', q: 'Eine Formulierung wie „belastbar“ in der Anzeige ist immer ein Warnsignal – solche Stellen sollte man meiden.', c: false, x: 'Sie ist ein <b>Hinweis</b>, kein Urteil: Man weiß, worauf man sich einstellt und was man im Vorstellungsgespräch nachfragen sollte.' },
  { id: 'z16', topic: 'zeilen', t: 'mc', q: 'Die Anzeige verspricht eine „<b>attraktive Vergütung</b>“. Was weiß man danach über das Gehalt?', o: ['eigentlich nichts Konkretes – es ist Verhandlungssache', 'es liegt deutlich über dem Tarif – das Unternehmen zahlt überdurchschnittlich', 'es ist genau der Tariflohn', 'es wird zusätzlich ein Dienstwagen gestellt'], c: 0 },
  { id: 'z17', topic: 'zeilen', t: 'match', q: 'Arbeitszeugnis entschlüsselt: Welche Note steckt dahinter?', pairs: [['„stets zu unserer vollsten Zufriedenheit“', 'sehr gut'], ['„stets zu unserer vollen Zufriedenheit“', 'gut'], ['„zu unserer vollen Zufriedenheit“', 'befriedigend'], ['„zu unserer Zufriedenheit“', 'ausreichend']], z: 1 },
  { id: 'z18', topic: 'zeilen', t: 'mc', q: 'Im Zeugnis steht: „Er hat sich <b>bemüht</b>, die ihm übertragenen Aufgaben zu erledigen.“ Was heißt das?', o: ['Er wollte, hat es aber nicht geschafft – eine schlechte Bewertung', 'Er war besonders fleißig – eine sehr gute Bewertung', 'Er hat immer mehr gemacht als verlangt', 'Er war oft krank'], c: 0, z: 1 },
  { id: 'z19', topic: 'zeilen', t: 'tf', q: 'Arbeitszeugnisse müssen wohlwollend formuliert sein – deshalb verstecken sich Kritikpunkte oft in harmlos klingenden Sätzen.', c: true, z: 1 },

  // ───────────── Die Bewerbungsmappe ─────────────
  { id: 'm1', topic: 'mappe', t: 'say', q: 'Wohin gehört das <b>Anschreiben</b> – und wie wird es befestigt?', a: 'Das Anschreiben gehört [[nicht in die Mappe]], sondern wird [[lose obendrauf]] gelegt bzw. mit einer [[Büroklammer]] oben festgesteckt.', art: 'mappe' },
  { id: 'm2', topic: 'mappe', t: 'mc', q: 'Was ist die <b>erste Seite in der Mappe</b>?', o: ['das Deckblatt', 'das Anschreiben', 'der Lebenslauf', 'das aktuellste Zeugnis'], c: 0, x: 'Das Anschreiben liegt lose obendrauf. In der Mappe: Deckblatt, gefolgt vom Lebenslauf, danach Zeugnisse und Zertifikate.' },
  { id: 'm3', topic: 'mappe', t: 'say', q: 'Wie werden <b>Zeugnisse und Zertifikate</b> in der Mappe sortiert?', a: 'Nach der Rangfolge der [[Aktualität]] und der [[Relevanz]].' },
  { id: 'm4', topic: 'mappe', t: 'tf', q: 'In die Mappe gehören die <b>Original-Zeugnisse</b> – so sieht der Arbeitgeber, dass sie echt sind.', c: false, x: 'Abgesehen von Anschreiben und Lebenslauf <b>niemals Original-Unterlagen</b> verschicken, sondern neue Kopien.' },
  { id: 'm5', topic: 'mappe', t: 'multi', q: 'Welche Unterlagen schickt man im <b>Original</b> (nicht als Kopie)?', items: [['Anschreiben', true], ['Lebenslauf', true], ['Ausbildungszeugnis', false], ['Arbeitszeugnis', false], ['Weiterbildungszertifikat', false]] },
  { id: 'm6', topic: 'mappe', t: 'mc', q: 'Warum rät das Infoblatt von <b>Videos oder QR-Codes</b> in der Bewerbung ab?', o: ['Sie kosten den Personalentscheider mehr Zeit – und werden oft gar nicht bewertet', 'Sie sind nach dem AGG nicht erlaubt', 'Sie lassen sich nicht ausdrucken und machen die ganze Bewerbung dadurch formal ungültig', 'Personalabteilungen dürfen grundsätzlich keine Links öffnen'], c: 0 },
  { id: 'm7', topic: 'mappe', t: 'say', q: 'Womit soll man sich von anderen Bewerbern abheben – und womit eher nicht?', a: 'Lieber über den [[Inhalt]] und nicht so sehr über das [[Layout]] einer Bewerbung.' },
  { id: 'm8', topic: 'mappe', t: 'say', q: 'Was gehört auf das <b>Deckblatt</b>?', a: '[[Name]] und [[Adresse]] mit [[Telefonnummer]] bzw. [[E-Mail]] – und die [[Stelle]], für die man sich bewirbt (Foto möglich).' },
  { id: 'm9', topic: 'mappe', t: 'mc', q: 'Wozu dient das <b>Deckblatt</b> laut Infoblatt?', o: ['Es gibt dem Personalverantwortlichen einen ersten Eindruck von der Bewerbung', 'Es ersetzt das Anschreiben', 'Es fasst alle Zeugnisnoten aus Schule, Ausbildung und Beruf auf einer Seite zusammen', 'Es ist für jede Bewerbung gesetzlich vorgeschrieben'], c: 0 },
  { id: 'm10', topic: 'mappe', t: 'multi', q: 'Was gilt für das <b>Bewerbungsfoto</b> laut Infoblatt?', items: [['etwas größer als ein Passbild', true], ['professionell aufgenommen, qualitativ hochwertig', true], ['soll möglichst Sympathie auslösen – Freundlichkeit ausstrahlen', true], ['Kleidung anlassbezogen und gepflegt', true], ['ein lockeres Urlaubs-Selfie wirkt am natürlichsten', false], ['so klein wie möglich, damit es nicht ablenkt', false]] },
  { id: 'm11', topic: 'mappe', t: 'mc', q: 'Wo kann das Foto platziert werden?', o: ['oben rechts auf dem Lebenslauf – oder mit Namen und Adresse auf dem Deckblatt', 'unten links auf dem Anschreiben', 'auf der Rückseite der Mappe', 'auf jedes einzelne Zeugnis geklebt, damit man alle Unterlagen eindeutig zuordnen kann'], c: 0 },
  { id: 'm12', topic: 'mappe', t: 'say', q: 'Was analysieren Personalentscheider an Ihrem <b>Foto</b>?', a: 'Ihr [[Aussehen]] und Ihre [[Mimik]], die [[Kleidung]] sowie die [[Qualität]] und das [[Format]] des Bildes.' },
  { id: 'm13', topic: 'mappe', t: 'mc', q: 'Welches Papier verlangt das Infoblatt für die Bewerbung?', o: ['sauberes weißes Papier mit einwandfreiem Ausdruck', 'farbiges Papier, damit man auffällt', 'Recyclingpapier, um Umweltbewusstsein zu zeigen', 'egal – Hauptsache, der Inhalt stimmt'], c: 0 },
  { id: 'm14', topic: 'mappe', t: 'say', q: 'Wie soll das <b>Anschreiben</b> formal gestaltet sein?', a: '[[Klar gliedern]] ([[Absätze]]) und auf [[angemessene Ränder]] achten.' },
  { id: 'm15', topic: 'mappe', t: 'cat', q: 'Lose obendrauf, in die Mappe – oder gar nicht mitschicken?', cats: ['obendrauf', 'in die Mappe', 'weglassen'], items: [['Anschreiben', 0], ['Deckblatt', 1], ['Lebenslauf', 1], ['Kopie des Technikerzeugnisses', 1], ['Grundschulzeugnis', 2], ['Original-Arbeitszeugnis', 2], ['ärztliche Bescheinigung über den Gesundheitszustand', 2]] },
  { id: 'm16', topic: 'mappe', t: 'tf', q: 'Ein besonders auffälliges, buntes Layout ist laut Infoblatt der beste Weg, sich von anderen abzuheben.', c: false, x: 'Abheben ja – aber „lieber über den Inhalt und nicht so sehr über das Layout“.' },

  // ───────────── Fehler & Tipps im Anschreiben ─────────────
  { id: 'f1', topic: 'fehler', t: 'match', q: 'Fehler → Tipp (Infoblatt)', art: 'fehler', pairs: [['Anforderungen nicht erkannt', 'Auf Voraussetzungen eingehen'], ['Profillosigkeit', 'Von der Masse abheben'], ['Leerfloskeln', 'Worte mit Inhalt füllen'], ['Übertriebene positive Selbstbewertung', 'Beschreiben statt bewerten']] },
  { id: 'f2', topic: 'fehler', t: 'match', q: 'Fehler → Tipp (Infoblatt)', pairs: [['Kontraproduktive Ehrlichkeit', 'Negatives verschweigen'], ['Nicht- und Negativformulierungen', 'Deutlich und konkret'], ['Vorgefertigte Anschreiben aus der Schublade', 'Nur Unikate verschicken'], ['Lücken in der Biografie', 'Pausen schlüssig erklären']] },
  { id: 'f3', topic: 'fehler', t: 'match', q: 'Fehler → Tipp (Infoblatt)', pairs: [['Zu wenig konkrete Angaben über die bisherigen Tätigkeiten', 'Positionen stichpunktartig umreißen'], ['Keine Belege für angeführte Tätigkeiten', 'Alle Angaben durch Zeugnisse belegen'], ['Vermögen, Gesundheit, Grundschulbesuch', 'Weglassen'], ['Glaube, Politik, Gewerkschaft', 'nur bei passender Institution angeben']] },
  { id: 'f4', topic: 'fehler', t: 'type', q: 'Fehler: <b>Profillosigkeit</b>. Wie heißt der Tipp auf dem Infoblatt?', ans: [['Von der Masse abheben', 'Sich von der Masse abheben']] },
  { id: 'f5', topic: 'fehler', t: 'type', q: 'Fehler: <b>Übertriebene positive Selbstbewertung</b>. Wie heißt der Tipp?', ans: [['Beschreiben statt bewerten']] },
  { id: 'f6', topic: 'fehler', t: 'type', q: 'Fehler: <b>Vorgefertigte Anschreiben aus der Schublade ziehen</b>. Wie heißt der Tipp?', ans: [['Nur Unikate verschicken', 'Unikate verschicken']] },
  { id: 'f7', topic: 'fehler', t: 'type', q: 'Fehler: <b>Nicht- und Negativformulierungen</b>. Wie heißt der Tipp?', ans: [['Deutlich und konkret']] },
  { id: 'f8', topic: 'fehler', t: 'type', q: 'Fehler: <b>Leerfloskeln</b>. Wie heißt der Tipp?', ans: [['Worte mit Inhalt füllen']] },
  { id: 'f9', topic: 'fehler', t: 'type', q: 'Andersherum: Der Tipp heißt <b>„Negatives verschweigen“</b>. Welcher Fehler steckt dahinter?', ans: [['Kontraproduktive Ehrlichkeit']] },
  { id: 'f10', topic: 'fehler', t: 'type', q: 'Der Tipp heißt <b>„Auf Voraussetzungen eingehen“</b>. Welcher Fehler steckt dahinter?', ans: [['Anforderungen nicht erkannt']] },
  { id: 'f11', topic: 'fehler', t: 'mc', q: 'Woran merken Personalchefs ein Anschreiben „aus der Schublade“ – und was hilft?', o: ['Es passt auf jede Stelle – besser: jedes Exemplar individuell auf die Stelle zuschneiden', 'Es ist zu lang – besser: höchstens fünf Sätze', 'Es ist handschriftlich – besser: immer am PC schreiben', 'Es hat kein Foto – besser: immer ein aktuelles Bewerbungsfoto oben aufs Anschreiben kleben'], c: 0 },
  { id: 'f12', topic: 'fehler', t: 'mc', q: 'Ein längerer Zeitraum ohne Angaben im Lebenslauf – ein „weißer Fleck“. Was suggeriert er laut Infoblatt?', o: ['dass man etwas zu verbergen hat', 'dass man besonders bescheiden ist', 'dass man im Ausland war', 'nichts – solche Lücken fallen niemandem auf'], c: 0 },
  { id: 'f13', topic: 'fehler', t: 'tf', q: 'Wer eine Zeit lang beschäftigungslos war, kann das mit außerberuflicher Weiterbildung kaschieren – das schützt aber nicht vor Nachfragen im Vorstellungsgespräch.', c: true },
  { id: 'f14', topic: 'fehler', t: 'mc', q: 'Warum können bestimmte <b>ehrenamtliche Aktivitäten</b> (z. B. im Betriebsrat aktiv, Frauenbeauftragte) laut Infoblatt kontraproduktiv sein?', o: ['Sie könnten als Unruhestifter im Unternehmen interpretiert werden', 'Ehrenämter zählen bei Personalentscheidern grundsätzlich nicht als Erfahrung', 'Sie dürfen nach dem AGG nicht erwähnt werden', 'Sie machen den Lebenslauf zu lang'], c: 0 },
  { id: 'f15', topic: 'fehler', t: 'cat', q: 'Komplett weglassen – oder nur bei einer passenden Institution angeben?', cats: ['weglassen', 'nur bei passender Institution'], items: [['Vermögensverhältnisse', 0], ['Gesundheitszustand', 0], ['Grundschulbesuch', 0], ['Glaubensrichtung', 1], ['politische Orientierung', 1], ['Gewerkschaftszugehörigkeit', 1]], x: 'Glaube, Politik, Gewerkschaft: nur wichtig, wenn man sich bei entsprechenden Institutionen bewirbt (z. B. Kirchen, Parteien).' },
  { id: 'f16', topic: 'fehler', t: 'say', q: 'Was sagt das Infoblatt zu <b>Leerfloskeln</b> – und wie macht man es besser?', a: 'Das bloße [[Aufzählen von Floskeln]] und Schlagworten hebt Sie nicht von anderen ab. Besser: [[Fähigkeiten beschreiben und erklären|Fähigkeiten beschreiben]] – [[wobei]] haben Sie [[welche Erfahrungen]] gesammelt? Wie haben Sie sich [[weiterentwickelt]]?' },
  { id: 'f17', topic: 'fehler', t: 'say', q: 'Was sagt das Infoblatt zu <b>Nicht- und Negativformulierungen</b>?', a: 'Keiner will wissen, was Sie [[nicht können]]. Negativformulierungen [[verwirren den Leser]], er muss erst [[übersetzen]], was gemeint ist. Besser: [[klar formulierte, positive Selbstbeschreibungen|positive Selbstbeschreibungen]] – erklären, was Sie können.' },
  { id: 'f18', topic: 'fehler', t: 'mc', q: 'Welcher Satz setzt den Tipp <b>„Deutlich und konkret“</b> am besten um?', o: ['In meiner Ausbildung habe ich Vorrichtungen mit SolidWorks konstruiert.', 'Ich habe nicht wenig Erfahrung mit CAD.', 'CAD ist für mich eigentlich kein Problem, das habe ich schon öfter gemacht.', 'Ich bin im Konstruieren nicht unerfahren.'], c: 0 },
  { id: 'f19', topic: 'fehler', t: 'mc', q: 'Welcher Satz setzt <b>„Beschreiben statt bewerten“</b> um?', o: ['Ich habe die Fertigungsdokumentation für drei Serienprojekte erstellt.', 'Ich bin ein hervorragender Konstrukteur.', 'Meine Fähigkeiten sind weit überdurchschnittlich.', 'Ich bin der ideale Kandidat für Ihre Stelle.'], c: 0 },
  { id: 'f20', topic: 'fehler', t: 'mc', q: 'Was empfiehlt das Infoblatt bei <b>Karriereknicken oder Pausen</b>?', o: ['Sie schaden nicht, wenn man nachvollziehbar erklärt, warum', 'Die Daten im Lebenslauf so anpassen, dass es keiner merkt', 'Sie nur im Vorstellungsgespräch erwähnen', 'Den Lebenslauf ganz ohne Jahreszahlen schreiben, damit Lücken nicht auffallen'], c: 0, x: 'Infoblatt: Karriereknicke oder Pausen schaden nicht, wenn man sie schlüssig erklären kann – es muss nachvollziehbar sein, warum.' },
  { id: 'f21', topic: 'fehler', t: 'tf', q: '„Negatives verschweigen“ heißt: Im Lebenslauf darf man Zeiten erfinden, um Probleme zu verbergen.', c: false, x: 'Verschweigen ≠ lügen. Der Lebenslauf muss <b>wahrheitsgetreu</b> und <b>lückenlos</b> sein – man muss nur nicht mehr sagen, als erwünscht wird.' },
  { id: 'f22', topic: 'fehler', t: 'mc', q: 'Profillosigkeit: Wonach sucht der Personalchef stattdessen?', o: ['nach Besonderheiten und einem klaren Profil des Bewerbers', 'nach möglichst vielen Hobbys', 'nach einem besonders kreativen Layout', 'nach einer langen Liste von Soft Skills'], c: 0, x: 'Tipp: Was ist Ihr Spezialgebiet? Was können Sie, was andere nicht können? Stellen Sie Ihre besonderen Fähigkeiten oder Erfahrungen in den Vordergrund.' },
  { id: 'f23', topic: 'fehler', t: 'mc', q: 'Was empfiehlt das Infoblatt, wenn man <b>keine Belege</b> (Zeugnisse) für eine Tätigkeit hat?', o: ['so konkret wie möglich umschreiben', 'die Tätigkeit einfach weglassen', 'ein Zeugnis selbst formulieren', 'die Tätigkeit nur mündlich erwähnen'], c: 0, x: 'Infoblatt: „Alle Angaben durch Zeugnisse etc. belegen. Notfalls so konkret wie möglich umschreiben.“' },

  // ───────────── Der Lebenslauf ─────────────
  { id: 'l1', topic: 'lebenslauf', t: 'say', q: 'Was ist beim <b>Lebenslauf</b> zu beachten? (Infoblatt)', a: '[[tabellarisch]] (übersichtlich, kostet wenig Zeit beim Lesen) · informiert über den [[beruflichen Werdegang]] und die [[persönlichen Lebensumstände]] ([[ganzheitliches Bild]]) · [[gleiches Papier]] wie das Bewerbungsschreiben · Angaben [[wahrheitsgetreu]] und [[lückenlos]] · endet mit [[Ort]], aktuellem [[Datum]] und persönlicher [[Unterschrift]]', art: 'lebenslauf' },
  { id: 'l2', topic: 'lebenslauf', t: 'mc', q: 'Warum ist ein <b>tabellarischer</b> Lebenslauf üblich?', o: ['Er ist übersichtlich, nennt alle wichtigen Fakten und kostet wenig Zeit beim Lesen', 'Er ist gesetzlich vorgeschrieben', 'Man kann Lücken im beruflichen Werdegang darin besser verstecken als in einem Fließtext', 'Er ersetzt die Zeugnisse'], c: 0 },
  { id: 'l3', topic: 'lebenslauf', t: 'cloze', q: 'Der Arbeitgeber möchte durch den Lebenslauf ein ___ Bild der Person bekommen.', o: ['ganzheitliches', 'rein fachliches', 'neutrales', 'objektives'], c: 0 },
  { id: 'l4', topic: 'lebenslauf', t: 'multi', q: 'Womit wird der Lebenslauf <b>beendet</b>?', items: [['Ort', true], ['aktuelles Datum', true], ['persönliche Unterschrift', true], ['Foto', false], ['Hobbys', false], ['Gehaltswunsch', false]] },
  { id: 'l5', topic: 'lebenslauf', t: 'say', q: 'Welche <b>Inhalte</b> gehören in den Lebenslauf? (Infoblatt)', a: '[[Adresse]] (wenn nicht schon auf dem Deckblatt) · [[persönliche Angaben]] (was man angeben möchte) · [[schulische Ausbildung]] und Abschluss – eher knapp · [[Berufsausbildung]] und (angestrebter) Abschluss · [[berufliche Tätigkeiten]] · [[Sprachkenntnisse]] · [[besondere Fähigkeiten]] (Weiterbildungen) / Hobbys (wenn relevant)' },
  { id: 'l6', topic: 'lebenslauf', t: 'multi', q: 'Was ist bei der <b>inhaltlichen Gestaltung</b> des Lebenslaufs wichtig?', items: [['alle Daten in chronologischer Reihenfolge', true], ['keine (wichtigen) Angaben fehlen – keine Lücken', true], ['für den angestrebten Beruf wichtige Angaben hervorheben', true], ['möglichst viele Hobbys aufzählen', false], ['die Schulzeit ausführlich beschreiben', false]] },
  { id: 'l7', topic: 'lebenslauf', t: 'tf', q: 'Die schulische Ausbildung sollte im Lebenslauf ausführlich beschrieben werden.', c: false, x: 'Infoblatt: Schulische Ausbildung und Abschluss – <b>eher knapp</b>.' },
  { id: 'l8', topic: 'lebenslauf', t: 'mc', q: 'Wann gehören <b>Hobbys</b> in den Lebenslauf?', o: ['wenn sie relevant sind', 'immer – sie zeigen die Persönlichkeit', 'nie', 'nur in der Ausbildungsbewerbung'], c: 0 },
  { id: 'l9', topic: 'lebenslauf', t: 'multi', q: 'Was hat im Lebenslauf eines Technikers <b>nichts verloren</b>?', items: [['Grundschulbesuch', true], ['Gesundheitszustand („kerngesund“)', true], ['Vermögensverhältnisse', true], ['Sprachkenntnisse', false], ['Weiterbildung zum staatlich geprüften Techniker', false], ['CAD-Kenntnisse', false]] },
  { id: 'l10', topic: 'lebenslauf', t: 'mc', q: 'Zwischen Ausbildung und Technikerschule fehlen 14 Monate. Was ist richtig?', o: ['schlüssig erklären, was in der Zeit war (z. B. Auslandsaufenthalt, Weiterbildung)', 'die Daten im Lebenslauf ein wenig verschieben, damit es keinem Personaler auffällt', 'die Jahreszahlen ganz weglassen', 'die Zeit einfach überspringen – das fällt nicht auf'], c: 0 },
  { id: 'l11', topic: 'lebenslauf', t: 'mc', q: 'Wie beschreibt man <b>berufliche Tätigkeiten</b> im Lebenslauf am besten?', o: ['die bisherigen Positionen stichpunktartig umreißen – mit konkreten Aufgaben', 'nur Firmenname und Jahreszahl', 'als ausführlichen Fließtext', 'nur die Tätigkeiten, die Spaß gemacht haben'], c: 0 },
  { id: 'l12', topic: 'lebenslauf', t: 'tf', q: 'Der Lebenslauf wird auf dem gleichen Papier gedruckt wie das Bewerbungsschreiben.', c: true },
  { id: 'l13', topic: 'lebenslauf', t: 'mc', q: 'Was soll das <b>Bewerbungsfoto</b> laut Lebenslauf-Blatt vermitteln?', o: ['einen optischen Eindruck – gepflegte, anlassbezogene Kleidung und Freundlichkeit', 'möglichst viel Persönlichkeit – deshalb am besten ein lockeres Freizeit- oder Urlaubsfoto', 'einen neutralen Ausweis-Eindruck ohne Lächeln', 'gar nichts – es ist reine Formsache'], c: 0 },

  // ───────────── Bewerberauswahl: die Methoden (Präsentation „Bewerber auswählen und einstellen“) ─────────────
  { id: 'w1', topic: 'auswahl', t: 'say', q: 'Mit welchen <b>Methoden</b> wählt man Bewerber aus? (Präsentation)', a: '[[Auswertung der Bewerbungsunterlagen|Bewerbungsunterlagen auswerten]] (Scoring-Tabelle) · [[Vorstellungs- und Auswahlgespräch|Vorstellungsgespräch]] · [[Fragebogen]] · [[Einstellungstests]] (Persönlichkeitstests) · [[Assessmentcenter]] (Führungskräfte)', art: 'auswahl' },
  { id: 'w2', topic: 'auswahl', t: 'match', q: 'Welche Auswahlmethode ist das?', pairs: [['Vorstellungsgespräch', 'Gesamtbild vervollständigen – der Bewerber kann selbst Fragen stellen'], ['Personalfragebogen', 'einheitliches Formular: Personalien, persönliche Verhältnisse, Sonstiges'], ['Einstellungstest', 'Zahlenreihen, „Was passt nicht in die Reihe?“, Persönlichkeitstest'], ['Assessmentcenter', 'Gruppendiskussion, Rollenspiel, Präsentation – für Führungskräfte']] },
  { id: 'w3', topic: 'auswahl', t: 'cat', q: 'Gehört das <b>immer</b> zur vollständigen Bewerbung – oder nur, wenn es in der Stellenanzeige <b>angefordert</b> wird?', cats: ['immer', 'nur wenn angefordert'], items: [['Bewerbungsschreiben', 0], ['Lebenslauf', 0], ['Lichtbild', 0], ['Zeugniskopien', 0], ['Zertifikate über Schulungen oder Kurse', 1], ['Praktikumsbescheinigungen', 1], ['polizeiliches Führungszeugnis', 1]], x: 'Präsentation: <b>Besondere Unterlagen</b> – wenn in der Stellenanzeige angefordert. Die Zeugniskopien kommen in eine logische Reihenfolge.' },
  { id: 'w4', topic: 'auswahl', t: 'mc', q: 'Wann legt man ein <b>polizeiliches Führungszeugnis</b> bei?', o: ['wenn es in der Stellenanzeige angefordert wird', 'immer – es gehört zu jeder vollständigen Bewerbung', 'nie – das darf ein Arbeitgeber nicht verlangen', 'nur bei einer internen Bewerbung'], c: 0, x: 'Es zählt zu den <b>besonderen Unterlagen</b> – wie Zertifikate und Praktikumsbescheinigungen: nur, wenn die Anzeige sie verlangt.' },
  { id: 'w5', topic: 'auswahl', t: 'say', q: '<b>Vorstellungsgespräch</b>: Was bedeutet die Einladung – und welche zwei Aufgaben erfüllt das Gespräch? (Präsentation)', a: 'Die Einladung gilt als [[erste Vorentscheidung]]. Das Gespräch erfüllt zwei Aufgaben: die [[Vollendung des Gesamtbildes]] über den Bewerber – und der Bewerber hat die Möglichkeit, [[Fragen zu stellen|Fragen stellen]]. Bei der Fragestellung ist das [[AGG]] zu beachten.', art: 'gespraech' },
  { id: 'w6', topic: 'auswahl', t: 'cat', q: 'Was zeigt sich im Vorstellungsgespräch? Persönliche oder äußere Eigenschaft? (Präsentation)', cats: ['persönliche Eigenschaft', 'äußere Eigenschaft'], items: [['Kontaktfähigkeit', 0], ['Selbstbewusstsein', 0], ['Energie', 0], ['Aussehen', 1], ['Benehmen', 1], ['Körpersprache', 1]] },
  { id: 'w7', topic: 'auswahl', t: 'mc', q: 'Was heißt: „Die <b>Einladung</b> zum Vorstellungsgespräch gilt als <b>erste Vorentscheidung</b>“?', o: ['Man ist nach den Unterlagen in der engeren Wahl', 'Wer eingeladen wird, hat die Stelle praktisch sicher', 'Die Einladung ist bereits ein Vorvertrag mit dem Betrieb', 'Im Gespräch wird nur noch über das Gehalt verhandelt'], c: 0 },
  { id: 'w8', topic: 'auswahl', t: 'mc', q: 'Die CTE will wissen, wie <b>kontaktfähig</b> und <b>selbstbewusst</b> Laura und Markus auftreten. Welche Methode verrät das am ehesten?', o: ['das Vorstellungsgespräch', 'die Zeugniskopien', 'das polizeiliche Führungszeugnis', 'die Scoring-Tabelle aus den Unterlagen'], c: 0, x: 'Das Gespräch vervollständigt das <b>Gesamtbild</b> – persönliche Eigenschaften wie Kontaktfähigkeit, Selbstbewusstsein oder Körpersprache zeigen sich erst dort.' },
  { id: 'w9', topic: 'auswahl', t: 'tf', q: 'Im Vorstellungsgespräch darf der Arbeitgeber alles fragen, was ihn über den Bewerber interessiert.', c: false, x: 'Bei der Fragestellung ist das <b>AGG</b> zu beachten (Präsentation) – Fragen z. B. nach Schwangerschaft, Religion oder Familienplanung sind tabu.' },
  { id: 'w10', topic: 'auswahl', t: 'mc', q: 'Was ist ein <b>Personalfragebogen</b>?', o: ['ein Formular des Betriebs, das jeder Bewerber gleich ausfüllt', 'ein Test für logisches Denken mit Zahlenreihen', 'die Liste der Fragen, die der Bewerber im Gespräch stellt', 'ein Bogen, auf dem Kollegen den Bewerber nach dem Probetag bewerten'], c: 0, x: 'Im Beispiel der Präsentation: Personalien, persönliche Verhältnisse, berufliche Beschäftigung, Sonstiges (Gehaltswunsch, Eintrittstermin …) – am Ende Datum und Unterschrift.' },
  { id: 'w11', topic: 'auswahl', t: 'tf', q: 'Wer im Personalfragebogen eine <b>zulässige</b> Frage falsch beantwortet, riskiert, dass der Arbeitsvertrag angefochten wird.', c: true, x: 'So steht es am Ende des Fragebogens: Unrichtige Angaben können zur <b>Anfechtung des Arbeitsvertrages</b> führen. Bei einer Einstellung kommt der Fragebogen in die <b>Personalakte</b>.' },
  { id: 'w12', topic: 'auswahl', t: 'cat', q: 'Fragebogen oder Vorstellungsgespräch in einem Industriebetrieb: Darf der Arbeitgeber das fragen?', cats: ['zulässig', 'unzulässig'], items: [['Wann können Sie die Arbeit aufnehmen?', 0], ['Sind Sie in ungekündigter Stellung?', 0], ['Welchen Gehaltswunsch haben Sie?', 0], ['Waren Sie schon einmal bei uns beschäftigt?', 0], ['Sind Sie schwanger?', 1], ['Welcher Religion gehören Sie an?', 1], ['Planen Sie in nächster Zeit Kinder?', 1], ['Sind Sie Mitglied einer Gewerkschaft?', 1]], x: 'Faustregel: Erlaubt ist, was für die <b>Stelle</b> wichtig ist. Was das <b>AGG</b> schützt oder reine Privatsache ist, ist tabu. Üben: <b>🗣️ Darf man das fragen?</b> im Reiter Spiele.' },
  { id: 'w13', topic: 'auswahl', t: 'mc', q: 'Nach <b>Vorstrafen</b> darf der Arbeitgeber …', o: ['nur fragen, wenn sie für die Stelle wichtig sind', 'immer fragen – Vorstrafen gehen jeden Arbeitgeber etwas an', 'nie fragen – das verbietet das AGG ausnahmslos', 'nur fragen, wenn der Bewerber älter als 25 Jahre ist'], c: 0, x: 'Beispiel: Verkehrsdelikte bei einem Berufskraftfahrer, Diebstahl oder Betrug bei einer Kassiererin. Auch die Anmerkungen im Fragebogen der Präsentation zeigen: Nicht jede Frage nach Vorstrafen ist zulässig.' },
  { id: 'w14', topic: 'auswahl', t: 'mc', z: 1, q: 'Im Gespräch wird eine Bewerberin gefragt, ob sie <b>schwanger</b> ist. Was darf sie tun?', o: ['die Unwahrheit sagen – ohne Folgen für den Arbeitsvertrag', 'nur wahrheitsgemäß antworten, sonst ist der Vertrag später nichtig', 'nur schweigen – eine falsche Antwort führt zur Anfechtung', 'nur das Gespräch abbrechen und sich beim Betriebsrat beschweren'], c: 0, x: 'Man spricht vom <b>„Recht zur Lüge“</b>: Auf eine unzulässige Frage darf man falsch antworten. Eine Anfechtung droht nur bei falschen Antworten auf <b>zulässige</b> Fragen.' },
  { id: 'w15', topic: 'auswahl', t: 'mc', q: 'Was prüft ein <b>Einstellungstest</b> wie im Beispiel der Präsentation (Zahlenreihen vervollständigen, „Was passt nicht in die Reihe?“)?', o: ['logisches Denken – meist unter Zeitdruck', 'Fachwissen in der Konstruktion', 'Rechtschreibung und Ausdruck im Anschreiben', 'Auftreten und Körpersprache'], c: 0, x: 'Daneben gibt es <b>Persönlichkeitstests</b> (Präsentation). Selbst ausprobieren: <b>🔢 Einstellungstest</b> im Reiter Spiele.' },
  { id: 'w16', topic: 'auswahl', t: 'mc', q: 'In der CTE-Tabelle hat <b>logisches Denken</b> 25 % – aus den Unterlagen ist es aber schwer zu erkennen. Welche Methode misst es am ehesten?', o: ['ein Einstellungstest', 'das Lichtbild', 'die Zeugniskopien in logischer Reihenfolge', 'ein polizeiliches Führungszeugnis'], c: 0 },
  { id: 'w17', topic: 'auswahl', t: 'say', q: '<b>Assessmentcenter</b>: Einsatzbereich, Inhalte und Ziele des Arbeitgebers (Präsentation)', a: 'Einsatzbereich: [[gehobene Stellenbesetzung]] ([[Führungskraft]]). Inhalte: [[strukturierte Interviews]], [[Gruppendiskussionen]], [[Rollenspiele]] (Verkaufsgespräche), [[Präsentationsaufgaben]]. Ziele: [[Stärken]], [[Schwächen]] und [[Charaktereigenschaften]] erkennen, das Verhalten in [[Stresssituationen]] testen.', art: 'ac' },
  { id: 'w18', topic: 'auswahl', t: 'multi', q: 'Was gehört laut Präsentation zu einem <b>Assessmentcenter</b>?', items: [['strukturierte Interviews', true], ['Gruppendiskussionen', true], ['Rollenspiele (z. B. Verkaufsgespräche)', true], ['Präsentationsaufgaben', true], ['Probearbeit an der Fräsmaschine', false], ['Nachreichen des Führungszeugnisses', false]] },
  { id: 'w19', topic: 'auswahl', t: 'mc', q: 'Für welche Stelle setzt ein Betrieb am ehesten ein <b>Assessmentcenter</b> ein?', o: ['Teamleitung Konstruktion', 'Aushilfe im Lager für die Sommerferien', 'Ausbildung zum Industriemechaniker', 'Reinigungskraft im Bürogebäude'], c: 0, x: 'Ein Assessmentcenter ist aufwendig und teuer – es lohnt sich für die <b>gehobene Stellenbesetzung</b> (Führungskräfte).' },
  { id: 'w20', topic: 'auswahl', t: 'type', q: 'Wie heißt das Formular, in dem der Bewerber vorgegebene Fragen zu Personalien, persönlichen Verhältnissen und Gehaltswunsch beantwortet?', ans: [['Personalfragebogen', 'Fragebogen', 'Bewerberfragebogen']] },
  { id: 'w21', topic: 'auswahl', t: 'type', q: 'Welche Auswahlmethode mit Gruppendiskussionen, Rollenspielen und Präsentationsaufgaben setzt man vor allem bei <b>Führungskräften</b> ein?', ans: [['Assessmentcenter', 'Assessment-Center', 'Assessment Center', 'AC']] },
  { id: 'w22', topic: 'auswahl', t: 'mc', q: 'Die CTE sucht einen Techniker (keine Führungskraft). Welches Vorgehen ist <b>angemessen</b>?', o: ['Unterlagen per Scoring-Tabelle, dann Gespräche – evtl. ein Test', 'ein zweitägiges Assessmentcenter mit Rollenspielen für alle 80 Bewerber', 'nur nach dem Lichtbild in der Bewerbung entscheiden', 'nur den Personalfragebogen auswerten, ganz ohne Gespräch'], c: 0 },

  // ───────────── Nutzwertanalyse (Scoring-Tabelle) ─────────────
  { id: 'n1', topic: 'nwa', t: 'say', q: 'Wie funktioniert die <b>Nutzwertanalyse</b> zur Bewerberauswahl? (kurz)', a: 'Man legt [[Auswahlkriterien]] fest ([[Hard Skills]] und [[Soft Skills]]), [[gewichtet]] sie in Prozent ([[Summe 100]] %), vergibt für jeden Bewerber [[Bewertungspunkte]] von [[1 bis 5]], rechnet [[Gewichtung · Bewertung]] = Ergebnis und bildet die [[Summe]]. Die [[höchste Summe]] zeigt den am besten geeigneten Bewerber.', art: 'nwa' },
  { id: 'n2', topic: 'nwa', t: 'type', q: 'Die Spalte „Ergebnis“ ist das Produkt aus …? (zwei Begriffe)', ans: [['Gewichtung'], ['Bewertung', 'Bewertungspunkte', 'Punkte']] },
  { id: 'n3', topic: 'nwa', t: 'mc', q: 'Auf dem Unterrichtsblatt stehen die Gewichtungen 5 + 25 + 20 + 10 + 15 + 10 + 25. Was stimmt?', o: ['Das sind 110 % – die Gewichtungen müssen zusammen genau 100 % ergeben', 'Das sind genau 100 % – passt', 'Das sind 120 % – mehr als 100 % sind erlaubt, wenn alle Bewerber gleich behandelt werden', 'Die Gewichtungen müssen zusammen 500 ergeben'], c: 0, x: 'In der Summenzeile ist 100 vorgedruckt – nachrechnen lohnt sich! Im Reiter <b>⚖️ Scoring</b> kannst du die Gewichtung im Labor korrigieren.' },
  { id: 'n4', topic: 'nwa', t: 'mc', q: 'Welche <b>Punkteskala</b> gilt auf dem Blatt?', o: ['1 bis 5 – je besser, desto mehr Punkte (max. 5)', '1 bis 6 wie Schulnoten – 1 ist am besten', '0 bis 10 – 10 ist am besten', '1 bis 5 – 1 ist am besten'], c: 0 },
  { id: 'n5', topic: 'nwa', t: 'mc', q: 'Gewichtung <b>25 %</b>, Bewertung <b>4 Punkte</b>. Wie lautet das Ergebnis?', o: ['100', '29', '6,25', '21'], c: 0, x: 'Ergebnis = Gewichtung · Bewertung = 25 · 4 = 100.' },
  { id: 'n6', topic: 'nwa', t: 'mc', q: 'Gewichtungen zusammen 100, Skala 1–5: Welche <b>Summe</b> ist höchstens möglich?', o: ['500', '100', '5', '1.000'], c: 0, x: 'Überall 5 Punkte: 100 · 5 = 500. Laura Schneider erreicht mit 405 also 81 % des Maximums.' },
  { id: 'n7', topic: 'nwa', t: 'say', q: 'Warum ist die Scoring-Tabelle <b>sinnvoll für die Endauswahl</b>? (Mitschrift)', a: '[[Möglichkeit der einheitlichen Bewertung|einheitliche Bewertung]] · [[Argumente für Entscheidungen]] · [[direkter Vergleich]]' },
  { id: 'n8', topic: 'nwa', t: 'say', q: 'Welche <b>Probleme</b> hat die Scoring-Tabelle? (Mitschrift)', a: '[[Absolute Objektivität nicht möglich]] · die [[Auswahl der Kriterien]] (Hard Skills, Soft Skills) · die [[Bewertung der Kriterien]] (1–5) · der [[Zeitaufwand]]' },
  { id: 'n9', topic: 'nwa', t: 'mc', q: 'Warum ist bei der Nutzwertanalyse <b>absolute Objektivität nicht möglich</b>?', o: ['Kriterien, Gewichtung und Punkte legen Menschen fest – das bleibt immer subjektiv', 'Weil mit Prozentzahlen gerechnet wird', 'Weil das AGG eine rein objektive Auswahl nach Punkten im Bewerbungsverfahren verbietet', 'Weil man höchstens drei Bewerber vergleichen kann'], c: 0 },
  { id: 'n10', topic: 'nwa', t: 'mc', q: 'Warum nimmt man die Nutzwertanalyse eher für die <b>Endauswahl</b> – und nicht für alle 80 Bewerbungen?', o: ['wegen des Zeitaufwands – erst grob vorsortieren, dann die Besten genau vergleichen', 'weil sie bei sehr vielen Bewerbern und Kriterien automatisch falsche Ergebnisse liefert', 'weil der Betriebsrat das verlangt', 'weil sie nur mit drei Kriterien funktioniert'], c: 0 },
  { id: 'n11', topic: 'nwa', t: 'cat', q: 'Kriterien aus der Unterrichts-NWA: Hard Skill oder Soft Skill?', cats: ['Hard Skill', 'Soft Skill'], items: [['Konstrukteur (Erfahrung im Konstruieren)', 0], ['CAD-Erfahrung', 0], ['Englisch', 0], ['Berufserfahrung', 0], ['Motivation', 1], ['Pünktlichkeit', 1]] },
  { id: 'n12', topic: 'nwa', t: 'mc', q: 'In der Unterrichts-NWA bekommen <b>alle drei</b> Bewerber bei Pünktlichkeit 0 Punkte. Was lernt man daraus?', o: ['Pünktlichkeit ist aus den Unterlagen nicht erkennbar – das Kriterium trennt nicht', 'Alle drei Bewerber sind unpünktlich', 'Pünktlichkeit ist das wichtigste Kriterium', 'Pünktlichkeit darf man nach dem AGG im Bewerbungsverfahren grundsätzlich nicht bewerten'], c: 0, x: 'Ein Kriterium, in dem alle gleich abschneiden, ändert nichts an der Reihenfolge. Außerdem liegt 0 eigentlich außerhalb der Skala 1–5.' },
  { id: 'n13', topic: 'nwa', t: 'mc', q: 'Wie gewichtet man die Kriterien <b>sinnvoll</b>?', o: ['je wichtiger für die Stelle (laut Anforderungsprofil), desto höher die Gewichtung', 'alle Kriterien immer gleich hoch', 'Soft Skills immer höher als Hard Skills', 'das Kriterium, in dem der eigene Lieblingsbewerber am meisten glänzt, am höchsten gewichten'], c: 0 },
  { id: 'n14', topic: 'nwa', t: 'tf', q: 'Bei der Nutzwertanalyse gewinnt immer der Bewerber, der in den meisten Kriterien vorne liegt.', c: false, x: 'Es zählt die <b>gewichtete Summe</b>: Wer in wenigen, aber hoch gewichteten Kriterien glänzt, kann gewinnen.' },
  { id: 'n15', topic: 'nwa', t: 'mc', q: 'Bewerber A: Kriterium 1 mit 40 % und 3 Punkten, Kriterium 2 mit 60 % und 5 Punkten. Summe?', o: ['420', '8', '240', '480'], c: 0, x: '40 · 3 = 120 und 60 · 5 = 300 → Summe 420.' },
  { id: 'n16', topic: 'nwa', t: 'type', q: 'Wie heißt das Ergebnis in der Summenzeile mit einem Fachbegriff?', ans: [['Gesamtnutzwert', 'Nutzwert', 'Gesamtnutzen']] },
  { id: 'n17', topic: 'nwa', t: 'mc', q: 'Zwei Bewerber liegen fast gleichauf (395 und 400). Was ist sinnvoll?', o: ['nicht blind übernehmen – Kriterien und Gewichtung prüfen, im Gespräch genauer vergleichen', 'immer den mit 400 nehmen – Zahlen lügen nicht', 'beide ablehnen', 'so lange an der Gewichtung drehen, bis der sympathischere der beiden Bewerber wieder vorne liegt'], c: 0 },
  { id: 'n18', topic: 'nwa', t: 'match', q: 'Die Spalten der Scoring-Tabelle – was steht wo?', pairs: [['Auswahlkriterium', 'z. B. CAD-Erfahrung, Motivation'], ['Gewichtung in %', 'wie wichtig das Kriterium ist'], ['Bewertungspunkte', 'wie gut der Bewerber es erfüllt (1–5)'], ['Ergebnis', 'Gewichtung · Bewertung']] },
  { id: 'n19', topic: 'nwa', t: 'mc', q: 'Ergebnis <b>60</b> bei einer Gewichtung von <b>15 %</b>. Wie viele Punkte hat der Bewerber bekommen?', o: ['4', '45', '75', '9'], c: 0, x: 'Rückwärts: 60 : 15 = 4 Punkte.' },
  { id: 'n20', topic: 'nwa', t: 'say', q: 'Was ist der <b>Nutzen der Scoring-Tabelle</b>? (Präsentation)', a: 'Methode zur [[Entscheidungsfindung]] durch [[Punktebewertung]] von [[qualitativen]] und [[subjektiven]] Fakten, um diese [[vergleichbar]] zu machen.', art: 'nwa' },
  { id: 'n21', topic: 'nwa', t: 'cloze', q: 'Die Scoring-Tabelle bewertet ___ und subjektive Fakten mit Punkten, um sie vergleichbar zu machen.', o: ['qualitative', 'quantitative', 'gesetzliche', 'finanzielle'], c: 0, x: 'Qualitativ = Eigenschaften, die man nicht direkt messen kann (Motivation, logisches Denken). Durch die Punkte werden sie vergleichbar.' },
  { id: 'n22', topic: 'nwa', t: 'type', q: 'Mögliche Auswahlkriterien für einen <b>Techniker im Maschinenbau</b> (Präsentation): gute Englischkenntnisse, Reisebereitschaft, CAD-Kenntnisse – und welche Fähigkeit braucht man, um sich Bauteile dreidimensional vorzustellen?', ans: [['räumliches Vorstellungsvermögen', 'Vorstellungsvermögen', 'Raumvorstellung']] },
  { id: 'n23', topic: 'nwa', t: 'multi', q: 'Welche <b>möglichen Auswahlkriterien</b> für einen Techniker im Maschinenbau nennt die Präsentation?', items: [['räumliches Vorstellungsvermögen', true], ['gute Englischkenntnisse', true], ['Reisebereitschaft', true], ['CAD-Kenntnisse', true], ['Buchhaltungskenntnisse', false], ['Familienstand', false]], x: 'Der Familienstand ist kein sachliches Kriterium – und mit Blick auf das AGG heikel.' },

  // ───────────── Fall CTE: drei Bewerber ─────────────
  { id: 'c1', topic: 'fall', t: 'match', q: 'Wer hat welche Ausbildung?', art: 'fall', pairs: [['Laura Schneider', 'Technische Produktdesignerin + Technikerin Maschinenbau'], ['Markus Hoffmann', 'Industriemechaniker + Techniker Maschinenbau'], ['Kevin Müller', 'Kaufmann für Büromanagement']] },
  { id: 'c2', topic: 'fall', t: 'cat', q: 'Aus welchem Anschreiben stammt das?', cats: ['Laura', 'Markus', 'Kevin'], items: [['„hiermit bewerbe ich mich um eine Stelle …“', 1], ['3D-CAD-Modelle, Baugruppen, technische Zeichnungen', 0], ['„Obwohl ich bislang keine unmittelbaren Erfahrungen …“', 2], ['praktische Umsetzbarkeit in der Fertigung', 0], ['„Grundkenntnisse in der CAD-Konstruktion“', 1], ['Angebote und Rechnungen erstellt', 2]] },
  { id: 'c3', topic: 'fall', t: 'mc', q: 'Warum passt Kevin Müller <b>nicht</b> auf die Stelle?', o: ['Ihm fehlt die technische Qualifikation – keine Technikerausbildung, keine Konstruktion', 'Er wäre überqualifiziert – für eine Technikerstelle hat er schon zu viel kaufmännische Berufserfahrung', 'Sein Anschreiben ist zu kurz', 'Er nennt keine Anlagen'], c: 0 },
  { id: 'c4', topic: 'fall', t: 'multi', q: 'Was macht Laura Schneiders Anschreiben <b>stark</b>?', items: [['konkrete Aufgaben mit Fachvokabular (3D-CAD, Baugruppen)', true], ['Bezug zum Unternehmen (kundenspezifische Produktentwicklungen, Kunden aus verschiedenen Industriezweigen)', true], ['vier Jahre passende Berufserfahrung', true], ['denkt die Fertigung mit (praktische Umsetzbarkeit)', true], ['sie verzichtet ganz auf persönliche Stärken', false], ['sie verschweigt ihre Ausbildung', false]] },
  { id: 'c5', topic: 'fall', t: 'multi', q: 'Welche Schwächen hat Markus Hoffmanns Anschreiben?', items: [['Standard-Einstieg „hiermit bewerbe ich mich“ – wirkt wie 08/15', true], ['unkonkret: „Erfahrungen im technischen Bereich“', true], ['Leerfloskeln: zuverlässig, Team, bereit …', true], ['allgemeiner Unternehmensbezug („interessante Projekte“)', true], ['er nennt gar keine Ausbildung', false], ['er erwähnt keinerlei CAD-Kenntnisse', false]] },
  { id: 'c6', topic: 'fall', t: 'multi', q: 'Welche Fehler vom Infoblatt stecken in Kevin Müllers Anschreiben?', items: [['Anforderungen nicht erkannt', true], ['Kontraproduktive Ehrlichkeit („keine unmittelbaren Erfahrungen“)', true], ['Übertriebene Selbstbewertung („bereichern könnte“)', true], ['Lücken in der Biografie', false], ['Keine Belege – er legt gar keine Anlagen bei', false]] },
  { id: 'c7', topic: 'fall', t: 'mc', q: 'Unterrichts-NWA: Laura 405, Markus 280, Kevin 90. Wie trägst du die Empfehlung in der Präsentation am überzeugendsten vor?', o: ['Empfehlung nennen und mit den hoch gewichteten Kriterien begründen (405 von 500 Punkten)', 'nur die Punktzahlen der drei Bewerber vorlesen – die Zahlen sprechen schließlich für sich selbst', 'nur das Bauchgefühl schildern und die Tabelle weglassen', 'alle Kriterien einzeln vorlesen, ohne eine Empfehlung zu geben'], c: 0 },
  { id: 'c8', topic: 'fall', t: 'mc', q: 'In welchen Kriterien liegt <b>Kevin</b> in der Unterrichts-NWA gleichauf mit Laura?', o: ['Englisch und Motivation', 'CAD-Erfahrung und Konstrukteur', 'Berufserfahrung und logisches Denken', 'in keinem Kriterium'], c: 0, x: 'Englisch je 4 Punkte, Motivation je 5 Punkte. In allen anderen Kriterien liegt Laura vorn.' },
  { id: 'c9', topic: 'fall', t: 'mc', q: 'Welches Kriterium bringt Laura gegenüber Markus den <b>größten Vorsprung</b>?', o: ['Berufserfahrung (100 zu 50)', 'Motivation (50 zu 20)', 'Konstrukteur (80 zu 60)', 'CAD-Erfahrung (60 zu 45)'], c: 0 },
  { id: 'c10', topic: 'fall', t: 'mc', q: 'Laura und Markus sind beide staatlich geprüfte Techniker Maschinenbau. Was unterscheidet sie für <b>diese</b> Stelle am stärksten?', o: ['Laura hat konkrete Konstruktions- und CAD-Praxis, Markus nur Grundkenntnisse', 'Markus hat die höhere Ausbildung, weil Industriemechaniker plus Techniker mehr zählt', 'Laura hat keine Berufserfahrung', 'Markus nennt viel mehr Fachbegriffe'], c: 0 },
  { id: 'c11', topic: 'fall', t: 'tf', q: 'Kevin bewirbt sich „als Techniker“, hat aber gar keine Technikerausbildung.', c: true },
  { id: 'c12', topic: 'fall', t: 'mc', q: 'Was verraten Markus Hoffmanns <b>Anlagen</b> („Lebenslauf, Zeugnisse“) im Vergleich zu Lauras?', o: ['Sie sind unspezifisch – Laura nennt ihre Zeugnisse genau', 'Er hat deutlich mehr Unterlagen beigelegt, als in der Anzeige verlangt waren', 'Er hat keinen Lebenslauf beigelegt', 'Nichts – Anlagen sind unwichtig'], c: 0, x: 'Laura listet genau auf: Ausbildungs-, Weiterbildungs- und Arbeitszeugnisse – Markus nur „Lebenslauf, Zeugnisse“.' },
  { id: 'c13', topic: 'fall', t: 'mc', q: 'Was ist an <b>Lauras</b> Anschreiben trotzdem noch verbesserungswürdig?', o: ['Auch sie zählt Soft Skills nur auf („selbstständig, teamfähig …“) – ohne Beispiel', 'Sie geht in ihrem Anschreiben gar nicht auf das Unternehmen und seine Kunden ein', 'Sie hat eine Lücke in der Biografie', 'Sie verwendet Negativformulierungen'], c: 0 },
  { id: 'c14', topic: 'fall', t: 'flash', q: 'Präsentation der Bewerberauswahl: Was gehört hinein?', a: 'Die [[Ausgangslage]] (Stelle und Anforderungen aus der Anzeige) · die [[Bewerber kurz vorgestellt]] (Ausbildung, Erfahrung, Stärken und Schwächen) · [[Kriterien und Gewichtung]] begründen · das [[Ergebnis der Scoring-Tabelle]] · die [[Empfehlung]] mit Argumenten – und ehrlich sagen, wo die Bewertung [[subjektiv]] war.' },
  { id: 'c15', topic: 'fall', t: 'mc', q: 'Markus würde Laura in der Unterrichts-NWA auch mit einer ganz anderen Gewichtung <b>nie</b> überholen. Warum?', o: ['Laura ist in jedem Kriterium mindestens so gut wie Markus – egal wie man gewichtet', 'Weil Laura die Bewerbung zuerst abgeschickt hat', 'Weil die Gewichtung der Kriterien für Technikerstellen gesetzlich fest vorgeschrieben ist', 'Weil Markus bei Pünktlichkeit 0 Punkte hat'], c: 0, x: 'Probier es im <b>⚖️ Gewichtungs-Labor</b> aus!' },
];

// Blitzrunde: Aussagen aus Paaren (richtige Paarung / vertauschte Paarung)
const FACTS = [
  { tpl: (a, b) => `<b>${a}</b> ist ein Weg der <b>${b}</b> Personalbeschaffung.`, pairs: [['Versetzung', 'internen'], ['Beförderung', 'internen'], ['Übernahme eines Azubis', 'internen'], ['Mehrarbeit', 'internen'], ['Personalberater', 'externen'], ['Online-Jobbörse', 'externen'], ['Agentur für Arbeit', 'externen'], ['„Mitarbeiter werben Mitarbeiter“', 'externen'], ['Zeitarbeit', 'externen']] },
  { tpl: (a, b) => `Fehler „${a}“ → Tipp: <b>${b}</b>`, pairs: [['Anforderungen nicht erkannt', 'Auf Voraussetzungen eingehen'], ['Profillosigkeit', 'Von der Masse abheben'], ['Kontraproduktive Ehrlichkeit', 'Negatives verschweigen'], ['Leerfloskeln', 'Worte mit Inhalt füllen'], ['Negativformulierungen', 'Deutlich und konkret'], ['Übertriebene Selbstbewertung', 'Beschreiben statt bewerten'], ['Anschreiben aus der Schublade', 'Nur Unikate verschicken']] },
  { tpl: (a, b) => `„${a}“ steht im Baustein <b>${b}</b>.`, pairs: [['mittelständisches Familienunternehmen', 'Wir sind'], ['Konstruktion von Baugruppen', 'Ihre Aufgaben'], ['abgeschlossene Technikerweiterbildung', 'Ihr Profil'], ['30 Tage Urlaub', 'Wir bieten'], ['Kennziffer 24-117', 'Ihre Bewerbung']] },
  { tpl: (a, b) => `<b>${a}</b> ist ein ${b}.`, pairs: [['CAD-Erfahrung', 'Hard Skill'], ['Motivation', 'Soft Skill'], ['Englischkenntnisse', 'Hard Skill'], ['Teamfähigkeit', 'Soft Skill'], ['Zuverlässigkeit', 'Soft Skill'], ['Berufserfahrung', 'Hard Skill']] },
  { tpl: (a, b) => `„${a}“ in der Anzeige heißt meist: <b>${b}</b>`, pairs: [['belastbar', 'hohes Arbeitspensum'], ['flache Hierarchien', 'wenige Aufstiegsposten'], ['idealerweise', 'Kann-Anforderung'], ['leistungsgerechte Vergütung', 'Gehalt ist Verhandlungssache'], ['Reisebereitschaft', 'oft beim Kunden unterwegs']] },
  { tpl: (a, b) => `Bewerbungsmappe: <b>${a}</b> → ${b}`, pairs: [['Anschreiben', 'lose obendrauf'], ['Deckblatt', 'erste Seite in der Mappe'], ['Zeugnisse', 'als Kopie, nach Aktualität und Relevanz'], ['Lebenslauf', 'direkt nach dem Deckblatt']] },
  { tpl: (a, b) => `<b>${a}</b> gehört zur Auswahlmethode <b>${b}</b>.`, pairs: [['Gruppendiskussion', 'Assessmentcenter'], ['Rollenspiel (Verkaufsgespräch)', 'Assessmentcenter'], ['Zahlenreihen vervollständigen', 'Einstellungstest'], ['Gehaltswunsch und Eintrittstermin eintragen', 'Personalfragebogen'], ['eigene Fragen des Bewerbers', 'Vorstellungsgespräch']] },
  { tpl: (a, b) => `Die Frage „${a}“ ist im Vorstellungsgespräch <b>${b}</b>.`, pairs: [['Wann können Sie anfangen?', 'zulässig'], ['Welchen Gehaltswunsch haben Sie?', 'zulässig'], ['Sind Sie schwanger?', 'unzulässig'], ['Welcher Religion gehören Sie an?', 'unzulässig'], ['Planen Sie Kinder?', 'unzulässig']] },
  { tpl: (a, b) => `Unterrichts-NWA: <b>${a}</b> erreicht ${b} Punkte.`, pairs: [['Laura Schneider', '405'], ['Markus Hoffmann', '280'], ['Kevin Müller', '90']] },
];

const TIPS = [
  'Die Scoring-Tabelle rechnet <b>Ergebnis = Gewichtung · Bewertung</b> – und die Gewichtungen müssen zusammen <b>100 %</b> ergeben.',
  'Auf dem Unterrichtsblatt ergeben die Gewichtungen <b>110 %</b> statt 100 %. Nachrechnen lohnt sich – auch in der Prüfung!',
  'Höchstmöglich sind bei Skala 1–5 genau <b>500 Punkte</b>. Laura Schneider schafft 405 = <b>81 %</b>.',
  'Das <b>Anschreiben</b> gehört <b>nicht</b> in die Mappe, sondern lose obendrauf. Erste Seite <i>in</i> der Mappe: das <b>Deckblatt</b>.',
  'Abgesehen von Anschreiben und Lebenslauf <b>nie Originale</b> verschicken – immer neue Kopien.',
  '„Mitarbeiter werben Mitarbeiter“ ist <b>externe</b> Beschaffung – der neue Kollege kommt ja von außen.',
  'Interne Versetzung löst den Personalbedarf oft nicht: Die <b>Lücke verschiebt sich</b> nur auf die alte Stelle.',
  '„<b>idealerweise</b>“, „von Vorteil“, „wünschenswert“ = <b>Kann-Anforderung</b>. Bewerben lohnt sich trotzdem!',
  '„junges, dynamisches Team“ klingt nett – ist nach dem <b>AGG</b> aber heikel (Alter).',
  '<b>Beschreiben statt bewerten:</b> „Ich habe drei Serienprojekte dokumentiert“ wirkt stärker als „Ich bin ein hervorragender Konstrukteur“.',
  'Der Lebenslauf endet mit <b>Ort, aktuellem Datum und persönlicher Unterschrift</b>.',
  'Absolute Objektivität gibt es bei der Scoring-Tabelle nicht: Kriterien, Gewichtung und Punkte setzen <b>Menschen</b> fest.',
  'Laura ist in jedem Kriterium mindestens so gut wie Markus – deshalb kann <b>keine Gewichtung</b> die Reihenfolge der beiden umdrehen.',
  'Die Einladung zum <b>Vorstellungsgespräch</b> gilt als <b>erste Vorentscheidung</b> – die Unterlagen haben überzeugt.',
  'Ein <b>Assessmentcenter</b> ist aufwendig – man setzt es vor allem bei der <b>gehobenen Stellenbesetzung</b> (Führungskräfte) ein.',
  'Nutzen der Scoring-Tabelle: <b>qualitative und subjektive Fakten</b> durch Punkte <b>vergleichbar</b> machen.',
  'Besondere Unterlagen wie das <b>Führungszeugnis</b> legt man nur bei, wenn die Stellenanzeige sie <b>anfordert</b>.',
  'Laut Mitschrift ist die <b>Reflexion</b> nicht Prüfungsstoff – dafür alles rund um Anzeige, Beschaffung, Bewerbung und Scoring.',
];

// Begriffe-Memory: [Begriff, Bedeutung, Erklärung]
const ABK = [
  ['AGG', 'Allgemeines Gleichbehandlungs­gesetz', 'Schützt vor Benachteiligung wegen Geschlecht, Alter, Herkunft, Religion, Behinderung, sexueller Identität.'],
  ['(m/w/d)', 'männlich / weiblich / divers', 'Spricht in der Stellenanzeige alle Geschlechter an – AGG-konform.'],
  ['NWA', 'Nutzwert­analyse', 'Kriterien gewichten, Punkte vergeben, Gewichtung · Bewertung, Summe bilden.'],
  ['Scoring', 'Punkte-Bewertung', 'So nennt die Mitschrift die Nutzwertanalyse: Scoring-Tabelle.'],
  ['Hard Skills', 'fachliche Fähigkeiten', 'Erlernbar und nachweisbar – z. B. CAD, Englisch, Berufserfahrung.'],
  ['Soft Skills', 'persönliche Fähigkeiten', 'Persönliche und soziale Stärken – z. B. Teamfähigkeit, Motivation.'],
  ['Anforderungs­profil', 'was der Bewerber mitbringen soll', 'Daraus werden die Kriterien der Scoring-Tabelle.'],
  ['Stellen­beschreibung', 'was man auf der Stelle tut', 'Aufgaben, Verantwortung, Einordnung im Betrieb.'],
  ['Kann-Anforderung', 'wünschenswert', 'Signalwörter: idealerweise, von Vorteil, wünschenswert.'],
  ['Muss-Anforderung', 'unbedingt nötig', 'Signalwörter: Voraussetzung, zwingend, Sie verfügen über …'],
  ['Betriebs­blindheit', 'Fehler im eigenen Betrieb nicht mehr sehen', 'Typischer Nachteil der internen Beschaffung.'],
  ['Headhunter', 'Personal­berater', 'Externer Vermittler für Fach- und Führungskräfte – teuer, aber gezielt.'],
  ['Zeitarbeit', 'Personal­leasing', 'Arbeitskräfte von einer anderen Firma „ausleihen“ – extern, kurzfristig.'],
  ['Initiativ­bewerbung', 'ohne Stellenanzeige', 'Bewerbung aus eigenem Antrieb, obwohl keine Stelle ausgeschrieben ist.'],
  ['„weißer Fleck“', 'Lücke im Lebenslauf', 'Suggeriert, dass man etwas zu verbergen hat – schlüssig erklären!'],
  ['AC', 'Assessment­center', 'Interviews, Gruppendiskussion, Rollenspiel, Präsentation – vor allem für Führungskräfte.'],
  ['Personal­fragebogen', 'einheitliches Formular des Betriebs', 'Personalien, persönliche Verhältnisse, Gehaltswunsch – falsche Angaben → Anfechtung möglich.'],
  ['Kennziffer', 'Referenz­nummer der Stelle', 'Damit die Personalabteilung die Bewerbung richtig zuordnet.'],
];

const ms = s => `<div class="ms">${s}</div>`;      // Wortlaut aus den Unterlagen / der Mitschrift
const ex = s => `<div class="ex">💡 ${s}</div>`;   // Erklärung / Ergänzung
const nl = s => `<div class="nl">🚫 ${s}</div>`;   // laut Mitschrift nicht prüfungsrelevant

// Die Unterrichts-NWA (Scoring-Tabelle „Bewerberauswahl“ mit Lösung) – wird auch im Scoring-Reiter benutzt
const CTE = {
  stelle: 'Techniker/in Maschinenbau & Konstruktion',
  firma: 'CTE Entwicklungen GmbH',
  names: ['Laura Schneider', 'Markus Hoffmann', 'Kevin Müller'],
  short: ['Laura', 'Markus', 'Kevin'],
  crit: [
    { n: 'Pünktlichkeit', w: 5, p: [0, 0, 0], s: 1 },
    { n: 'Logisches Denken', w: 25, p: [3, 3, 0], s: 1 },
    { n: 'Konstrukteur', w: 20, p: [4, 3, 0], s: 0 },
    { n: 'Englisch', w: 10, p: [4, 3, 4], s: 0 },
    { n: 'CAD-Erfahrung', w: 15, p: [4, 3, 0], s: 0 },
    { n: 'Motivation', w: 10, p: [5, 2, 5], s: 1 },
    { n: 'Berufserfahrung', w: 25, p: [4, 2, 0], s: 0 },
  ],
};
const cteTable = () => {
  const sums = [0, 1, 2].map(k => CTE.crit.reduce((a, c) => a + c.w * c.p[k], 0));
  return `<div class="tblwrap"><table class="tbl nwa-tbl"><tr><th>Kriterium</th><th>Gew. %</th>${CTE.short.map(n => `<th>${n}<br><small>Pkt · Erg.</small></th>`).join('')}</tr>
  ${CTE.crit.map(c => `<tr><td>${c.n}</td><td class="num">${c.w}</td>${c.p.map(p => `<td class="num">${p} · <b>${c.w * p}</b></td>`).join('')}</tr>`).join('')}
  <tr class="sum"><td><b>Summe</b></td><td class="num warnc">${CTE.crit.reduce((a, c) => a + c.w, 0)}</td>${sums.map(s => `<td class="num"><b>[[${s}]]</b></td>`).join('')}</tr></table></div>`;
};

// ───────────── Der rote Faden: erst das große Ganze ─────────────
const FADEN = [
  {
    id: 'bedarf', e: '🏢', t: 'Wer fehlt – und woher nehmen?', sub: 'Personalbedarf · Beschaffung intern oder extern',
    slides: () => [
      `${Art.svg('besch')}<p>Alles beginnt mit dem <b>Personalbedarf</b>: Jemand geht in Rente, die Aufträge steigen, ein neues Geschäftsfeld startet.</p><p>Dann die Frage der <b>Personalbeschaffung</b>: <b>intern</b> (Mitarbeiter aus dem eigenen Haus – Versetzung, Beförderung, innerbetriebliche Ausschreibung) oder <b>extern</b> (vom Arbeitsmarkt – Stellenanzeige, Agentur für Arbeit, Personalberater)?</p>`,
      `<p><b>Intern</b> ist günstig und schnell, man kennt die Person, die Einarbeitung ist kurz – aber die Auswahl ist klein, es droht <b>Betriebsblindheit</b> und die alte Stelle wird frei.</p><p><b>Extern</b> bringt große Auswahl und <b>neue Ideen</b> – kostet aber mehr, dauert länger und der Bewerber ist unbekannt (Risiko einer Fehlbesetzung).</p>`,
    ],
    qs: [
      { q: 'Welcher Weg ist externe Personalbeschaffung?', o: ['Stellenanzeige in einer Online-Jobbörse', 'Versetzung eines Mitarbeiters aus einer anderen Abteilung', 'Beförderung zum Teamleiter', 'Übernahme eines eigenen Azubis'], c: 0 },
      { q: 'Typischer Nachteil der internen Beschaffung?', o: ['Betriebsblindheit – wenig neue Ideen', 'hohe Anzeigenkosten', 'Bewerber ist völlig unbekannt', 'sehr lange Einarbeitung, weil er den Betrieb nicht kennt'], c: 0 },
    ],
  },
  {
    id: 'anzeige', e: '📰', t: 'Die Stellenanzeige', sub: '5 Bausteine · Muss und Kann · AGG',
    slides: () => [
      `${Art.svg('anz')}<p>Eine vollständige Anzeige hat <b>5 Bausteine</b>: <b>Wir sind …</b> (Unternehmen) · <b>Ihre Aufgaben</b> (Stellenbeschreibung) · <b>Ihr Profil</b> (Anforderungsprofil) · <b>Wir bieten …</b> (Leistungen) · <b>Ihre Bewerbung</b> (Ansprechpartner, Frist, Unterlagen).</p>`,
      `<p>Im Profil unterscheidet man <b>Muss-Anforderungen</b> („Voraussetzung ist …“) und <b>Kann-Anforderungen</b> („idealerweise“, „von Vorteil“).</p><p>Und: Die Anzeige muss <b>AGG-konform</b> sein – <b>(m/w/d)</b>, keine Altersgrenzen, kein „junges Team“, keine „Muttersprache“.</p>`,
    ],
    qs: [
      { q: 'In welchen Baustein gehört „30 Tage Urlaub, betriebliche Altersvorsorge“?', o: ['Wir bieten', 'Ihr Profil', 'Wir sind', 'Ihre Aufgaben'], c: 0 },
      { q: '„Kenntnisse in SAP sind von Vorteil“ ist eine …', o: ['Kann-Anforderung', 'Muss-Anforderung', 'Aufgabe', 'Leistung des Unternehmens'], c: 0 },
    ],
  },
  {
    id: 'mappe', e: '📁', t: 'Die Bewerbung', sub: 'Mappe · Anschreiben · Deckblatt · Lebenslauf · Zeugnisse',
    slides: () => [
      `${Art.svg('mappe')}<p>Das <b>Anschreiben</b> liegt <b>lose obendrauf</b> (oder mit Büroklammer). In der Mappe: <b>Deckblatt</b>, gefolgt vom <b>Lebenslauf</b>, danach <b>Zeugnisse und Zertifikate</b> – sortiert nach <b>Aktualität und Relevanz</b>.</p><p>Außer Anschreiben und Lebenslauf <b>nie Originale</b> schicken – immer Kopien.</p>`,
      `${Art.svg('lebenslauf')}<p>Der <b>Lebenslauf</b> ist <b>tabellarisch</b>, <b>wahrheitsgetreu</b> und <b>lückenlos</b>, chronologisch – und endet mit <b>Ort, Datum und Unterschrift</b>. Abheben soll man sich über den <b>Inhalt</b>, nicht über das Layout.</p>`,
    ],
    qs: [
      { q: 'Wohin gehört das Anschreiben?', o: ['lose obendrauf, nicht in die Mappe', 'als erste Seite in die Mappe', 'hinter den Lebenslauf', 'ganz nach hinten zu den Zeugnissen'], c: 0 },
      { q: 'Welche Unterlagen schickt man im Original?', o: ['nur Anschreiben und Lebenslauf', 'alle Zeugnisse', 'nur das wichtigste Arbeitszeugnis', 'gar keine – alles als Kopie, auch Anschreiben und Lebenslauf'], c: 0 },
    ],
  },
  {
    id: 'zeilen', e: '🔍', t: 'Zwischen den Zeilen lesen', sub: 'Fehler & Tipps · was Formulierungen verraten',
    slides: () => [
      `${Art.svg('zeilen')}<p>In der <b>Vorauswahl</b> liest die Personalabteilung die Bewerbungen genau – auch das, was <b>zwischen den Zeilen</b> steht: Wird etwas <b>belegt</b> oder nur <b>behauptet</b>? Wo wird eingeschränkt („Grundkenntnisse“, „grundsätzlich“, „obwohl“)?</p>`,
      `<p>Das Infoblatt nennt typische <b>Fehler</b> – mit dem passenden <b>Tipp</b>: Anforderungen nicht erkannt → <b>auf Voraussetzungen eingehen</b> · Leerfloskeln → <b>Worte mit Inhalt füllen</b> · übertriebene Selbstbewertung → <b>beschreiben statt bewerten</b> · Anschreiben aus der Schublade → <b>nur Unikate verschicken</b> …</p><p>Genauso kann der Bewerber die <b>Anzeige</b> entschlüsseln: „belastbar“ = viel Arbeit, „flache Hierarchien“ = wenig Aufstiegsposten.</p>`,
    ],
    qs: [
      { q: '„Ich bin zuverlässig, teamfähig und motiviert.“ – welcher Fehler?', o: ['Leerfloskeln', 'Lücken in der Biografie', 'kontraproduktive Ehrlichkeit', 'Anforderungen nicht erkannt'], c: 0 },
      { q: 'Tipp zu „Übertriebene positive Selbstbewertung“?', o: ['Beschreiben statt bewerten', 'Negatives verschweigen', 'Nur Unikate verschicken', 'Von der Masse abheben'], c: 0 },
    ],
  },
  {
    id: 'scoring', e: '⚖️', t: 'Die Scoring-Tabelle', sub: 'Nutzwertanalyse für die Endauswahl',
    slides: () => [
      `${Art.svg('nwa')}<p>Für die <b>Endauswahl</b> vergleicht man die besten Bewerber mit der <b>Nutzwertanalyse</b> (Scoring-Tabelle): <b>Kriterien</b> festlegen (Hard und Soft Skills), <b>gewichten</b> (zusammen <b>100 %</b>), <b>Punkte 1–5</b> vergeben, <b>Ergebnis = Gewichtung · Bewertung</b>, Summe bilden.</p>`,
      `<p><b>Sinnvoll</b>, weil: einheitliche Bewertung · Argumente für Entscheidungen · direkter Vergleich.</p><p><b>Aber:</b> Absolute Objektivität ist nicht möglich – Auswahl der Kriterien, Bewertung und Gewichtung sind Ermessenssache. Und sie kostet <b>Zeit</b>.</p>`,
    ],
    qs: [
      { q: 'Gewichtung 20 %, Bewertung 4 Punkte – Ergebnis?', o: ['80', '24', '5', '16'], c: 0 },
      { q: 'Warum ist absolute Objektivität nicht möglich?', o: ['Menschen legen Kriterien, Gewichtung und Punkte fest', 'Weil man mit Prozenten rechnet', 'Weil höchstens drei Bewerber in eine Tabelle hineinpassen', 'Weil das AGG es verbietet'], c: 0 },
    ],
  },
  {
    id: 'auswahl', e: '🧩', t: 'Gespräch, Test & Co.', sub: 'Vorstellungsgespräch · Fragebogen · Einstellungstest · Assessmentcenter',
    slides: () => [
      `${Art.svg('auswahl')}<p>Die Scoring-Tabelle wertet die <b>Bewerbungsunterlagen</b> aus. Wer überzeugt, wird eingeladen – die Einladung zum <b>Vorstellungsgespräch</b> gilt als <b>erste Vorentscheidung</b>.</p><p>Das Gespräch <b>vollendet das Gesamtbild</b> (Kontaktfähigkeit, Selbstbewusstsein, Aussehen, Körpersprache) – und der Bewerber kann <b>eigene Fragen</b> stellen. Gefragt wird <b>AGG-konform</b>.</p>`,
      `${Art.svg('ac')}<p>Weitere Methoden: der <b>Personalfragebogen</b> (einheitliches Formular – falsche Angaben auf zulässige Fragen können zur Anfechtung des Vertrags führen), <b>Einstellungstests</b> (z. B. Zahlenreihen, Persönlichkeitstests) und das <b>Assessmentcenter</b> für Führungskräfte: Interviews, Gruppendiskussionen, Rollenspiele, Präsentationen – auch unter Stress.</p>`,
    ],
    qs: [
      { q: 'Wofür setzt man ein Assessmentcenter vor allem ein?', o: ['für Führungskräfte', 'für Aushilfen in den Ferien', 'für alle Auszubildenden eines Jahrgangs', 'nur für interne Versetzungen'], c: 0 },
      { q: 'Welche Frage ist im Vorstellungsgespräch unzulässig?', o: ['Planen Sie Kinder?', 'Wann können Sie anfangen?', 'Welche CAD-Programme kennen Sie?', 'Welchen Gehaltswunsch haben Sie?'], c: 0 },
    ],
  },
  {
    id: 'praes', e: '🎤', t: 'Entscheiden & präsentieren', sub: 'Fall CTE: Laura, Markus, Kevin',
    slides: () => [
      `${Art.svg('fall')}<p><b>Fall CTE:</b> Drei Bewerbungen auf eine Technikerstelle in Maschinenbau und Konstruktion.</p><p><b>Laura Schneider</b> – Technikerin mit vier Jahren Konstruktionspraxis, konkret und mit Unternehmensbezug. <b>Markus Hoffmann</b> – Techniker, aber nur Grundkenntnisse in CAD und viele Floskeln. <b>Kevin Müller</b> – Kaufmann für Büromanagement ohne technische Ausbildung.</p>`,
      `<p>Ergebnis der Scoring-Tabelle im Unterricht: <b>Laura 405</b> · <b>Markus 280</b> · <b>Kevin 90</b>.</p><p>In der Präsentation: Empfehlung nennen und <b>mit den hoch gewichteten Kriterien begründen</b> (Berufserfahrung, Konstruktion, CAD) – und sagen, wo die Bewertung subjektiv ist.</p>`,
    ],
    qs: [
      { q: 'Wer hat in der Unterrichts-NWA am meisten Punkte?', o: ['Laura Schneider', 'Markus Hoffmann', 'Kevin Müller', 'alle gleich'], c: 0 },
      { q: 'Was fehlt Kevin Müller für die Stelle vor allem?', o: ['die technische Qualifikation', 'Motivation', 'Englischkenntnisse', 'vollständige Anlagen zu seiner Bewerbung'], c: 0 },
    ],
  },
];

// ───────────── Spickzettel ─────────────
const NOTES = [
  {
    id: 'ueber', title: 'Überblick: Begriffe & roter Faden', art: 'ueber', html: () => `
    <p class="lead">Erst das große Ganze – dann die Details.</p>
    <figure>${Art.svg('ueber')}</figure>
    <ol><li><b>Personalbedarf</b> erkennen (Rente, Wachstum, neues Geschäftsfeld)</li><li><b>Personalbeschaffung</b>: intern oder extern – z. B. mit einer <b>Stellenanzeige</b></li><li>Bewerbungen gehen ein: <b>Bewerbungsmappe</b> mit Anschreiben, Deckblatt, Lebenslauf, Zeugnissen</li><li><b>Vorauswahl</b>: Unterlagen prüfen, zwischen den Zeilen lesen, Ungeeignete aussortieren</li><li><b>Endauswahl</b> mit der <b>Scoring-Tabelle</b> (Nutzwertanalyse)</li><li><b>Vorstellungsgespräch</b> – evtl. Fragebogen, Einstellungstest, Assessmentcenter → Entscheidung → Präsentation der Empfehlung</li></ol>
    <h3>Begriffe</h3>
    <table class="tbl"><tr><th>Begriff</th><th>Bedeutung</th></tr>
    <tr><td><b>Personalbedarf</b></td><td>wie viele (und welche) Arbeitskräfte zusätzlich gebraucht werden</td></tr>
    <tr><td><b>Personalbeschaffung</b></td><td>benötigte Mitarbeiter von [[innen]] oder [[außen]] gewinnen</td></tr>
    <tr><td><b>Stellenbeschreibung</b></td><td>was man auf der Stelle [[tut]] (Aufgaben, Verantwortung)</td></tr>
    <tr><td><b>Anforderungsprofil</b></td><td>was der Bewerber [[mitbringen]] soll (Ausbildung, Kenntnisse, Eigenschaften)</td></tr>
    <tr><td><b>Hard Skills</b></td><td>[[fachliche]] Fähigkeiten – erlernbar, nachweisbar (CAD, Englisch, Berufserfahrung)</td></tr>
    <tr><td><b>Soft Skills</b></td><td>[[persönliche]] und soziale Fähigkeiten (Teamfähigkeit, Motivation, Zuverlässigkeit)</td></tr>
    <tr><td><b>AGG</b></td><td>[[Allgemeines Gleichbehandlungsgesetz]] – keine Benachteiligung wegen Geschlecht, Alter, Herkunft, Religion, Behinderung, sexueller Identität</td></tr>
    <tr><td><b>(m/w/d)</b></td><td>männlich / weiblich / divers</td></tr>
    <tr><td><b>Scoring-Tabelle</b></td><td>= [[Nutzwertanalyse]]: Kriterien gewichten, Punkte vergeben, Summe vergleichen</td></tr>
    <tr><td><b>Initiativbewerbung</b></td><td>Bewerbung [[ohne ausgeschriebene Stelle]]</td></tr></table>
    <h3>Prüfungsstoff laut Mitschrift</h3>
    <ul><li>Scoring-Tabelle (Nutzwertanalyse)</li><li>Bewerberauswahl: die Methoden (Präsentation)</li><li>Stellenanzeige komplett</li><li>„Zwischen den Zeilen lesen“</li><li>Personalbeschaffung intern / extern</li><li>Präsentation Bewerber</li></ul>
    ${nl('Laut Mitschrift <b>nicht</b> Prüfungsstoff: die <b>Reflexion</b>.')}`,
  },
  {
    id: 'besch', title: 'Personalbeschaffung intern / extern', art: 'besch', html: () => `
    <p class="lead">Woher kommt der neue Mitarbeiter – aus dem eigenen Haus oder vom Arbeitsmarkt?</p>
    <figure>${Art.svg('besch')}</figure>
    <table class="tbl"><tr><th>intern</th><th>extern</th></tr>
    <tr><td>innerbetriebliche [[Stellenausschreibung]] (Intranet, Schwarzes Brett)</td><td>[[Stellenanzeige]] (Jobbörse, Website, Zeitung, Social Media)</td></tr>
    <tr><td>[[Versetzung]], [[Beförderung]]</td><td>[[Agentur für Arbeit]]</td></tr>
    <tr><td>Übernahme von [[Auszubildenden]]</td><td>[[Personalberater]] / Headhunter</td></tr>
    <tr><td>[[Mehrarbeit]] / Überstunden</td><td>[[Zeitarbeit]] / Personalleasing</td></tr>
    <tr><td>Weiterbildung / Personalentwicklung</td><td>Messen, Initiativbewerbungen, „Mitarbeiter werben Mitarbeiter“</td></tr></table>
    <h3>Vor- und Nachteile</h3>
    <table class="tbl"><tr><th></th><th>intern</th><th>extern</th></tr>
    <tr><td><b>+</b></td><td>[[günstig]], schnell · Bewerber [[bekannt]] → geringes Risiko · kurze Einarbeitung · [[Motivation]] durch Aufstiegschancen</td><td>[[große Auswahl]] · [[neue Ideen]], Know-how von außen · Bedarf wirklich gedeckt</td></tr>
    <tr><td><b>−</b></td><td>[[kleine Auswahl]] · [[Betriebsblindheit]] · alte Stelle wird frei (Lücke verschiebt sich) · Neid, Rivalität, Akzeptanzprobleme</td><td>[[teuer]] (Anzeigen, Berater) · dauert länger · Bewerber unbekannt → [[Risiko Fehlbesetzung]] · lange Einarbeitung · Frust bei internen Aufstiegskandidaten</td></tr></table>
    <h3>Wann passt was?</h3>
    <ul><li><b>intern</b>: Es gibt geeignete Leute im Haus, es muss schnell und günstig gehen, Betriebskenntnis ist wichtig, man will Aufstiegschancen bieten.</li><li><b>extern</b>: Neues Know-how wird gebraucht (z. B. neues Geschäftsfeld), intern gibt es niemanden Passenden, man will frischen Wind.</li><li><b>kurzfristiger Engpass</b>: Mehrarbeit oder Zeitarbeit statt teurer Dauerlösung.</li></ul>
    ${ex('Kniffelig: „Mitarbeiter werben Mitarbeiter“ ist <b>extern</b> – der Tipp kommt von innen, der neue Kollege von außen.')}`,
  },
  {
    id: 'anz', title: 'Die Stellenanzeige komplett', art: 'anz', html: () => `
    <p class="lead">Fünf Bausteine – so ist (fast) jede Stellenanzeige aufgebaut.</p>
    <table class="tbl"><tr><th>Baustein</th><th>Inhalt</th></tr>
    <tr><td><b>① Wir sind …</b><br><small>Unternehmensdarstellung</small></td><td>Branche, Größe, Standort, Produkte, Kunden, Werte – das Unternehmen stellt sich als [[attraktiver Arbeitgeber]] vor</td></tr>
    <tr><td><b>② Wir suchen … / Ihre Aufgaben</b><br><small>Stellenbeschreibung</small></td><td>Stellenbezeichnung [[(m/w/d)]], Eintrittstermin, [[Aufgaben]] und Verantwortung</td></tr>
    <tr><td><b>③ Ihr Profil / Wir erwarten …</b><br><small>Anforderungsprofil</small></td><td>Ausbildung, Berufserfahrung, Kenntnisse, persönliche Eigenschaften – [[Muss]] und [[Kann]]</td></tr>
    <tr><td><b>④ Wir bieten …</b><br><small>Leistungen</small></td><td>Gehalt, Urlaub, Arbeitszeit, Weiterbildung, Altersvorsorge, Benefits</td></tr>
    <tr><td><b>⑤ Ihre Bewerbung</b><br><small>Bewerbungshinweise</small></td><td>[[Ansprechpartner]], [[Frist]], gewünschte Unterlagen, Bewerbungsweg, [[Kennziffer]]</td></tr></table>
    <h3>Muss oder Kann?</h3>
    <table class="tbl"><tr><th>Muss</th><th>Kann</th></tr><tr><td>Voraussetzung ist … · zwingend · Sie verfügen über … · wir setzen voraus</td><td>[[idealerweise]] · [[von Vorteil]] · [[wünschenswert]] · gerne auch</td></tr></table>
    <h3>AGG-konform formulieren</h3>
    <ul><li>Stellenbezeichnung mit <b>(m/w/d)</b></li><li><b>keine</b> Altersgrenzen und kein „junges Team“ (Alter)</li><li><b>kein</b> „Muttersprachler“ – besser „sehr gute Deutschkenntnisse“ (Herkunft)</li><li>geschützt: [[Geschlecht]], [[Alter]], [[ethnische Herkunft]], [[Religion]]/Weltanschauung, [[Behinderung]], [[sexuelle Identität]]</li></ul>
    <h3>Beispiel: So könnte die Anzeige der CTE ausgesehen haben</h3>
    <div class="adbox">
      <div class="ad-h">Techniker (m/w/d) Maschinenbau &amp; Konstruktion</div>
      <p><span class="ad-b b1">Wir sind</span> Die CTE Entwicklungen GmbH in Augsburg entwickelt innovative, kundenspezifische Produkte für namhafte Industrieunternehmen – national und international. Uns verbinden technische Kompetenz, abwechslungsreiche Projekte und eine werteorientierte Unternehmenskultur.</p>
      <p><span class="ad-b b2">Ihre Aufgaben</span> Konstruktion von Bauteilen und Baugruppen mit 3D-CAD · technische Zeichnungen und Dokumentationen · Abstimmung mit Kunden und Fertigung</p>
      <p><span class="ad-b b3">Ihr Profil</span> staatlich geprüfte/r Techniker/in Maschinenbau · Berufserfahrung in der Konstruktion · sicherer Umgang mit 3D-CAD · gute Englischkenntnisse · logisches Denken und Motivation</p>
      <p><span class="ad-b b4">Wir bieten</span> spannende Projekte für Kunden aus vielen Industriezweigen · flexible Arbeitszeiten · Weiterbildung</p>
      <p><span class="ad-b b5">Ihre Bewerbung</span> Bitte senden Sie Ihre vollständigen Unterlagen an unsere Personalabteilung.</p>
    </div>
    ${ex('Die Original-Anzeige liegt nicht vor – dieses Beispiel ist aus den Anschreiben und den Kriterien der Scoring-Tabelle rekonstruiert. Üben: <b>🧱 Anzeigen-Baukasten</b> im Reiter Spiele.')}`,
  },
  {
    id: 'zeilen', title: 'Zwischen den Zeilen lesen', art: 'zeilen', html: () => `
    <p class="lead">Personaler lesen Anschreiben genau – und Bewerber sollten Anzeigen genauso genau lesen.</p>
    <h3>In der Stellenanzeige</h3>
    <table class="tbl"><tr><th>steht da</th><th>heißt oft</th></tr>
    <tr><td>belastbar, stressresistent</td><td>hohes [[Arbeitspensum]], Zeitdruck</td></tr>
    <tr><td>hohe Flexibilität</td><td>wechselnde Zeiten/Orte, evtl. Überstunden</td></tr>
    <tr><td>flache Hierarchien</td><td>viel Eigenverantwortung, wenige [[Aufstiegsposten]]</td></tr>
    <tr><td>leistungsgerechte / attraktive Vergütung</td><td>Gehalt offen – [[Verhandlungssache]]</td></tr>
    <tr><td>junges, dynamisches Team</td><td>wenig erfahrene Kollegen, evtl. hohe Fluktuation – und [[AGG-heikel]]</td></tr>
    <tr><td>selbstständiges Arbeiten</td><td>wenig Anleitung und Einarbeitung</td></tr>
    <tr><td>Reisebereitschaft</td><td>regelmäßig beim Kunden / auf Montage</td></tr>
    <tr><td>abwechslungsreiches Aufgabengebiet</td><td>viele verschiedene Aufgaben – Allrounder</td></tr>
    <tr><td>ab sofort</td><td>soll schnell besetzt werden</td></tr>
    <tr><td>idealerweise, von Vorteil</td><td>[[Kann-Anforderung]] – trotzdem bewerben!</td></tr></table>
    ${ex('Das sind <b>Hinweise</b>, keine Urteile – man weiß, worauf man sich einstellt und was man im Gespräch nachfragt.')}
    <h3>Im Anschreiben (Fall CTE)</h3>
    <table class="tbl"><tr><th>Formulierung</th><th>liest der Personaler</th></tr>
    <tr><td>„Grundkenntnisse in der CAD-Konstruktion“ (Markus)</td><td>[[wenig Praxis]] – für Konstruktion schwach</td></tr>
    <tr><td>„Erfahrungen im technischen Bereich sammeln“ (Markus)</td><td>[[unkonkret]] – welche Erfahrungen?</td></tr>
    <tr><td>„zuverlässig, gerne im Team, bereit …“ (Markus)</td><td>[[Leerfloskeln]] – nur behauptet</td></tr>
    <tr><td>„Obwohl ich bislang keine unmittelbaren Erfahrungen …“ (Kevin)</td><td>[[kontraproduktive Ehrlichkeit]], Negativformulierung</td></tr>
    <tr><td>„grundsätzlich bereit“ (Kevin)</td><td>Vorbehalt statt Begeisterung</td></tr>
    <tr><td>„beruflich neu orientieren“ (Kevin)</td><td>Ausprobieren – nicht genau diese Stelle</td></tr>
    <tr><td>„… bereichern könnte“ (Kevin)</td><td>[[übertriebene Selbstbewertung]]</td></tr>
    <tr><td>„3D-CAD-Modelle, Baugruppen, technische Zeichnungen“ (Laura)</td><td>konkret, Fachvokabular – [[Worte mit Inhalt]]</td></tr></table>
    <h3>Prüffragen beim Lesen</h3>
    <ul><li>Wird etwas <b>belegt</b> oder nur <b>behauptet</b>?</li><li>Einschränkende Wörter: „Grundkenntnisse“, „grundsätzlich“, „obwohl“, „eigentlich“</li><li>Konjunktiv: „würde“, „könnte“</li><li>Bezug zur Stelle – individuell oder 08/15?</li><li>Was <b>fehlt</b>? (geforderte Kenntnisse gar nicht erwähnt, Lücken im Lebenslauf)</li></ul>
    <h3>Ergänzung: Arbeitszeugnis-Code</h3>
    <table class="tbl"><tr><th>Formulierung</th><th>Note</th></tr>
    <tr><td>stets zu unserer vollsten Zufriedenheit</td><td>sehr gut</td></tr><tr><td>stets zu unserer vollen Zufriedenheit</td><td>gut</td></tr>
    <tr><td>zu unserer vollen Zufriedenheit</td><td>befriedigend</td></tr><tr><td>zu unserer Zufriedenheit</td><td>ausreichend</td></tr>
    <tr><td>hat sich bemüht …</td><td>mangelhaft</td></tr></table>`,
  },
  {
    id: 'mappe', title: 'Die Bewerbungsmappe', art: 'mappe', html: () => `
    <p class="lead">Infoblatt „Die Bewerbungsmappe“ – 1. Die äußere Form</p>
    <figure>${Art.svg('mappe')}</figure>
    ${ms('<ul><li>Nur [[sauberes weißes Papier]] verwenden und auf einen [[einwandfreien Ausdruck]] achten.</li><li>[[Videos oder QR-Codes]] mögen zwar kreativ sein, kosten den Personalentscheider aber [[mehr Zeit]] und werden deshalb häufig [[gar nicht in die Bewertung]] mit einbezogen.</li><li>Abheben lieber über den [[Inhalt]] und nicht so sehr über das [[Layout]].</li><li>Das Anschreiben gehört [[nicht in die Mappe]], sondern wird [[lose obendrauf]] gelegt bzw. mit einer [[Büroklammer]] oben festgesteckt. Anschreiben klar gliedern ([[Absätze]]) und auf [[angemessene Ränder]] achten.</li><li>Die erste Seite in der Mappe ist das [[Deckblatt]], gefolgt vom [[Lebenslauf]].</li><li>Danach folgen [[Zeugnisse und Zertifikate]], sortiert nach der Rangfolge der [[Aktualität]] und der [[Relevanz]].</li><li>Abgesehen von Anschreiben und Lebenslauf [[niemals Original-Unterlagen]] verschicken, sondern [[neue Kopien]].</li></ul>')}
    <h3>Deckblatt</h3>
    ${ms('<p>Das Deckblatt gibt dem Personalverantwortlichen einen [[ersten Eindruck]] von Ihrer Bewerbung. Neben dem [[Namen]] und der [[Adresse]] mit [[Telefonnummer]] bzw. [[E-Mail]] sollten Sie auch die [[Stelle]] nennen, für die Sie sich bewerben.</p>')}
    <h3>Foto</h3>
    ${ms('<p>Ihr Foto sollte möglichst [[Sympathie]] auslösen. Personalentscheider analysieren Ihr [[Aussehen]] und Ihre [[Mimik]], die [[Kleidung]] sowie die [[Qualität]] und das [[Format]] des Bildes. Etwas [[größer als ein Passbild]], [[professionell aufgenommen]]. Oben rechts auf den Lebenslauf oder – mit Namen und Adresse – auf das Deckblatt.</p>')}`,
  },
  {
    id: 'fehler', title: 'Fehler & Tipps für Bewerbungen', art: 'fehler', html: () => `
    <p class="lead">Infoblatt „Die Bewerbungsmappe“ – 2. Fehler und Tipps für Bewerbungen</p>
    <table class="tbl"><tr><th>Fehler</th><th>Tipp</th></tr>
    <tr><td><b>Anforderungen nicht erkannt</b><br><small>Man muss auf die Anforderungen des Unternehmens eingehen.</small></td><td><b>[[Auf Voraussetzungen eingehen]]</b><br><small>Verlangte Kenntnisse ins Anschreiben einbauen, eigene Erfahrungen auf dem Gebiet einbauen.</small></td></tr>
    <tr><td><b>Profillosigkeit</b><br><small>Zu allgemeines Anschreiben – gesucht werden Besonderheiten und ein klares Profil.</small></td><td><b>[[Von der Masse abheben]]</b><br><small>Was ist Ihr Spezialgebiet? Was können Sie, was andere nicht können?</small></td></tr>
    <tr><td><b>Kontraproduktive Ehrlichkeit</b><br><small>Nichts erwähnen, was Sie in ein ungünstiges Licht setzt.</small></td><td><b>[[Negatives verschweigen]]</b><br><small>Nicht mehr sagen, als erwünscht wird.</small></td></tr>
    <tr><td><b>Leerfloskeln</b><br><small>Bloßes Aufzählen von Floskeln und Schlagworten hebt nicht ab.</small></td><td><b>[[Worte mit Inhalt füllen]]</b><br><small>Fähigkeiten beschreiben und erklären: Wobei welche Erfahrungen? Wie weiterentwickelt?</small></td></tr>
    <tr><td><b>Nicht- und Negativformulierungen</b><br><small>Keiner will wissen, was Sie nicht können; der Leser muss erst übersetzen.</small></td><td><b>[[Deutlich und konkret]]</b><br><small>Klar formulierte, positive Selbstbeschreibungen.</small></td></tr>
    <tr><td><b>Übertriebene positive Selbstbewertung</b><br><small>Egozentrik ist fehl am Platz – einstufen ist Sache des Personalchefs.</small></td><td><b>[[Beschreiben statt bewerten]]</b><br><small>Genaue Fähigkeiten und bisherige Aufgaben beschreiben.</small></td></tr>
    <tr><td><b>Vorgefertigte Anschreiben aus der Schublade</b><br><small>Personalchefs merken sofort ein 08/15-Schreiben.</small></td><td><b>[[Nur Unikate verschicken]]</b><br><small>Individuell auf die Stelle zuschneiden, z. B. mit branchenspezifischem Fachvokabular.</small></td></tr>
    <tr><td><b>Lücken in der Biografie</b><br><small>Ein „weißer Fleck“ suggeriert, dass man etwas zu verbergen hat.</small></td><td><b>[[Pausen schlüssig erklären]]</b><br><small>Karriereknicke schaden nicht, wenn nachvollziehbar. Kaschieren mit Weiterbildung schützt nicht vor Nachfragen!</small></td></tr>
    <tr><td><b>Zu wenig konkrete Angaben</b> über die bisherigen Tätigkeiten</td><td><b>[[Positionen stichpunktartig umreißen]]</b></td></tr>
    <tr><td><b>Keine Belege</b> für angeführte Tätigkeiten</td><td><b>[[Alle Angaben durch Zeugnisse belegen]]</b> – notfalls so konkret wie möglich umschreiben</td></tr></table>
    <h3>Überflüssige oder ungeschickte persönliche Angaben</h3>
    <table class="tbl"><tr><td>Vermögensverhältnisse, Gesundheitszustand, Grundschulbesuch</td><td>[[Weglassen]] – komplett uninteressant</td></tr>
    <tr><td>Glaubensrichtung, politische oder gewerkschaftliche Orientierung</td><td>nur wichtig bei [[entsprechenden Institutionen]] (z. B. Kirchen, Parteien)</td></tr>
    <tr><td>gewisse ehrenamtliche Aktivitäten</td><td>können kontraproduktiv sein: Frauenbeauftragte oder im Betriebsrat Aktive könnten als [[Unruhestifter]] interpretiert werden</td></tr></table>
    ${ex('Üben: <b>🕵️ Anschreiben-Detektiv</b> im Reiter Spiele – echte Sätze aus den CTE-Anschreiben und mehr.')}`,
  },
  {
    id: 'lebenslauf', title: 'Der Lebenslauf', art: 'lebenslauf', html: () => `
    <p class="lead">„Der Lebenslauf gehört zu jeder vollständigen Bewerbung dazu!“</p>
    <figure>${Art.svg('lebenslauf')}</figure>
    <h3>Was ist dabei zu beachten?</h3>
    ${ms('<ul><li>Üblich ist ein [[tabellarischer]] Lebenslauf. Er ist [[übersichtlich]], nennt alle wichtigen Fakten und kostet [[wenig Zeit beim Lesen]].</li><li>Er informiert über den [[beruflichen Werdegang]] und über die [[persönlichen Lebensumstände]]; der Arbeitgeber möchte ein [[ganzheitliches Bild]] der Person bekommen.</li><li>Das [[gleiche Papier]] wie für das Bewerbungsschreiben benutzen.</li><li>Die Angaben müssen [[wahrheitsgetreu]] und [[lückenlos]] sein.</li><li>Er wird mit dem [[Ort]], dem [[aktuellen Datum]] und der [[persönlichen Unterschrift]] beendet.</li></ul>')}
    <h3>Inhalte</h3>
    ${ms('<ul><li>[[Adresse]] (wenn noch nicht im Deckblatt angegeben)</li><li>[[Persönliche Angaben]] (was man angeben möchte)</li><li>[[Schulische Ausbildung]] und Abschluss – [[eher knapp]]</li><li>[[Berufsausbildung]] und (angestrebter) Abschluss</li><li>[[Berufliche Tätigkeiten]]</li><li>[[Sprachkenntnisse]]</li><li>[[Besondere Fähigkeiten]] (Weiterbildungen) / Hobbys ([[wenn relevant]])</li></ul>')}
    <h3>Wichtig bei der inhaltlichen Gestaltung</h3>
    ${ms('<ul><li>Alle Daten in [[chronologischer Reihenfolge]].</li><li>Es dürfen keine (wichtigen) Angaben fehlen – der Lebenslauf darf [[keine Lücken]] zeigen.</li><li>Angaben, die für den angestrebten Beruf wichtig sind, können [[hervorgehoben]] werden.</li></ul>')}
    <h3>Das Bewerbungsfoto</h3>
    ${ms('<ul><li>Es soll einen [[optischen Eindruck]] vermitteln: Frisur ansprechend, Kleidung [[anlassbezogen]] und gepflegt, Ausstrahlung von [[Freundlichkeit]].</li><li>[[Qualitativ hochwertig]].</li><li>Platzierung (wenn nicht auf dem Deckblatt) [[rechts oben]] auf dem Lebenslauf – kann aber individuell variiert werden.</li></ul>')}
    ${ex('Üben: <b>🩺 Lebenslauf-Doktor</b> im Reiter Spiele – finde die Fehler in einem Lebenslauf.')}`,
  },
  {
    id: 'auswahl', title: 'Bewerberauswahl: die Methoden', art: 'auswahl', html: () => `
    <p class="lead">Präsentation „Bewerber auswählen und einstellen“</p>
    <figure>${Art.svg('auswahl')}</figure>
    <h3>Bewerberauswahl – Methoden</h3>
    ${ms('<ul><li>[[Auswertung der Bewerbungsunterlagen]] ([[Scoring-Tabelle]])</li><li>[[Vorstellungs- und Auswahlgespräch]]</li><li>[[Fragebogen]]</li><li>[[Einstellungstests]] ([[Persönlichkeitstests]])</li><li>[[Assessmentcenter]] ([[Führungskräfte]])</li></ul>')}
    <h3>Auswertung der Bewerbungsunterlagen</h3>
    <table class="tbl"><tr><th>Vollständige Bewerbung</th><th>Besondere Unterlagen</th></tr>
    <tr><td>[[Bewerbungsschreiben]]<br>[[Lebenslauf]]<br>[[Lichtbild]]<br>[[Zeugniskopien]] (logische Reihenfolge)</td><td><small>wenn in der Stellenanzeige [[angefordert]]:</small><br>Zertifikate über Schulungen oder Kurse<br>Praktikumsbescheinigungen<br>[[polizeiliches Führungszeugnis]]</td></tr></table>
    ${ms('<p><b>Nutzen der Scoring-Tabelle:</b> Methode zur [[Entscheidungsfindung]] durch [[Punktebewertung]] von [[qualitativen]] und [[subjektiven]] Fakten, um diese [[vergleichbar]] zu machen.</p><p><b>Mögliche Auswahlkriterien – Techniker im Maschinenbau:</b> [[räumliches Vorstellungsvermögen]] · gute [[Englischkenntnisse]] · [[Reisebereitschaft]] · [[CAD-Kenntnisse]] · …</p>')}
    ${ex('Bewertet wird mit Punkten von 1 bis 5 – je besser, desto mehr Punkte (max. 5). Mehr dazu im Spickzettel <b>Nutzwertanalyse</b>.')}
    <h3>Vorstellungsgespräch</h3>
    <figure>${Art.svg('gespraech')}</figure>
    ${ms('<ul><li>Die Einladung gilt als [[erste Vorentscheidung]].</li><li>Es erfüllt zwei Aufgaben:<ul><li>[[Vollendung des Gesamtbildes]] über den Bewerber – z. B. Informationen über [[persönliche Eigenschaften]] (Kontaktfähigkeit, Selbstbewusstsein, Energie …) oder [[äußere Eigenschaften]] (Aussehen und Benehmen, Körpersprache …)</li><li>Der Bewerber hat die Möglichkeit, [[Fragen zu stellen]].</li></ul></li><li>Beachtung des [[Allgemeinen Gleichbehandlungsgesetzes]] (AGG) bei der Fragestellung.</li></ul>')}
    <h3>Fragebogen (Personalfragebogen)</h3>
    <p>Ein einheitliches Formular des Betriebs – im Beispiel der Präsentation mit diesen Teilen:</p>
    <table class="tbl"><tr><td><b>Personalien</b></td><td>Name, Geburtsdatum, Anschrift, Telefon, Familienstand …</td></tr>
    <tr><td><b>Persönliche Verhältnisse</b></td><td>Schwerbehinderung, Krankheiten, die die Arbeitsfähigkeit für <i>dieses</i> Arbeitsverhältnis einschränken, Bereitschaft zur ärztlichen Eignungsuntersuchung</td></tr>
    <tr><td><b>Berufliche Beschäftigung</b></td><td>frühere Beschäftigungen · schon einmal im Unternehmen beschäftigt? · in ungekündigter Stellung?</td></tr>
    <tr><td><b>Sonstiges</b></td><td>Gehaltswunsch · Vorstrafen · Lohnpfändungen · frühester Eintrittstermin</td></tr></table>
    ${ms('<p>Am Ende versichert der Bewerber, alles [[vollständig und wahrheitsgemäß]] angegeben zu haben. [[Unrichtige Angaben]] können zur [[Anfechtung des Arbeitsvertrages]] führen; im Falle einer Einstellung kommt der Fragebogen in die [[Personalakte]].</p>')}
    ${ex('Die Anmerkungen im Beispiel-Fragebogen zeigen: Nicht jede Frage ist erlaubt. Die Frage nach einer Schwerbehinderung ist <b>strittig (wohl unzulässig)</b>, Fragen nach Vorstrafen oder Ermittlungsverfahren sind nur eingeschränkt zulässig.')}
    <h3>Darf man das fragen?</h3>
    <table class="tbl"><tr><th>✅ zulässig</th><th>🚫 unzulässig</th></tr>
    <tr><td>Ausbildung, Kenntnisse, Berufserfahrung · frühester Eintrittstermin · ungekündigte Stellung · Gehaltswunsch · Krankheiten, die <i>diese</i> Arbeit einschränken · Vorstrafen, <i>wenn</i> sie für die Stelle wichtig sind</td><td>[[Schwangerschaft]] und Familienplanung · [[Religion]] (außer z. B. bei der Kirche) · [[Partei]] und [[Gewerkschaft]] · Herkunft · allgemeine Krankheitsgeschichte · Vermögen (außer bei Stellen mit Geld und Vertrauen)</td></tr></table>
    ${ex('Faustregel: Gefragt werden darf, was für die <b>Stelle</b> wichtig ist. Auf eine <b>unzulässige</b> Frage darf der Bewerber sogar falsch antworten („Recht zur Lüge“) – ohne dass der Vertrag deshalb angefochten werden kann. Üben: <b>🗣️ Darf man das fragen?</b> im Reiter Spiele.')}
    <h3>Einstellungstests</h3>
    <p>Prüfen z. B. [[logisches Denken]] und Konzentration – meist unter [[Zeitdruck]]; dazu kommen [[Persönlichkeitstests]]. Aus dem Beispiel der Präsentation:</p>
    <table class="tbl"><tr><th>Zahlenreihe</th><th>nächste Zahl</th><th>Regel</th></tr>
    <tr><td>243 · 81 · 27 · 9 · 3</td><td>[[1]]</td><td>: 3</td></tr>
    <tr><td>8 · 13 · 20 · 29 · 40</td><td>[[53]]</td><td>+5, +7, +9, +11, +13</td></tr>
    <tr><td>20 · 18 · 36 · 33 · 99</td><td>[[95]]</td><td>−2, ·2, −3, ·3, −4</td></tr>
    <tr><td>55 · 11 · 110 · 33 · 220</td><td>[[99]]</td><td>zwei Reihen: ·2 und&nbsp;·3</td></tr></table>
    <p>Außerdem: „Was passt nicht in die Reihe?“ – mit Buchstaben oder Figuren.</p>
    ${ex('Selbst ausprobieren: <b>🔢 Einstellungstest</b> im Reiter Spiele – mit allen Zahlenreihen aus der Präsentation.')}
    <h3>Assessmentcenter</h3>
    <figure>${Art.svg('ac')}</figure>
    ${ms('<p><b>Einsatzbereich:</b> [[gehobene Stellenbesetzung]] ([[Führungskraft]])</p><p><b>Inhalte:</b> [[strukturierte Interviews]] · [[Gruppendiskussionen]] · [[Rollenspiele]] (Verkaufsgespräche) · [[Präsentationsaufgaben]]</p><p><b>Ziele des Arbeitgebers:</b> [[Stärken/Schwächen/Charaktereigenschaften]] erkennen · Testen des Bewerberverhaltens bei [[Stresssituationen]]</p>')}
    <h3>Methoden im Vergleich</h3>
    <table class="tbl"><tr><th>Methode</th><th>zeigt vor allem</th><th>Aufwand</th></tr>
    <tr><td>Unterlagen + Scoring-Tabelle</td><td>Hard Skills, Werdegang</td><td>gering</td></tr>
    <tr><td>Vorstellungsgespräch</td><td>Auftreten, Soft Skills, Gesamtbild</td><td>mittel</td></tr>
    <tr><td>Fragebogen</td><td>einheitliche Angaben zur Person</td><td>gering</td></tr>
    <tr><td>Einstellungstest</td><td>logisches Denken, Persönlichkeit</td><td>mittel</td></tr>
    <tr><td>Assessmentcenter</td><td>Verhalten in der Gruppe und unter Stress</td><td>hoch</td></tr></table>`,
  },
  {
    id: 'nwa', title: 'Nutzwertanalyse (Scoring-Tabelle)', art: 'nwa', html: () => `
    <p class="lead">Nutzwertanalyse – Bewerberauswahl</p>
    <figure>${Art.svg('nwa')}</figure>
    ${ms('<p><b>Nutzen der Scoring-Tabelle</b> (Präsentation): Methode zur [[Entscheidungsfindung]] durch [[Punktebewertung]] von [[qualitativen]] und [[subjektiven]] Fakten, um diese [[vergleichbar]] zu machen.</p>')}
    <h3>So geht’s</h3>
    <ol><li><b>Auswahlkriterien</b> festlegen – aus dem Anforderungsprofil: [[Hard Skills]] und [[Soft Skills]]</li><li><b>Gewichtung</b> in % – zusammen genau [[100 %]]</li><li><b>Bewertungspunkte</b> je Bewerber: [[1 bis 5]] – je besser, desto mehr Punkte (max. 5)</li><li><b>Ergebnis</b> = [[Gewichtung · Bewertung]]</li><li><b>Summe</b> je Bewerber (Gesamtnutzwert) – die [[höchste Summe]] gewinnt</li></ol>
    <div class="formula">Ergebnis = Gewichtung (%) · Bewertungspunkte &nbsp;·&nbsp; Höchstwert = 100 · 5 = 500</div>
    <h3>Die Lösung aus dem Unterricht</h3>
    ${cteTable()}
    ${ex('<b>Achtung, nachgerechnet:</b> Die Gewichtungen ergeben <b>110 %</b>, nicht 100 % (in der Summenzeile ist 100 vorgedruckt). Und 0 Punkte liegen eigentlich außerhalb der Skala 1–5 – im Unterricht steht 0 wohl für „aus der Bewerbung nicht erkennbar“. Die Rechnungen selbst stimmen: 405 · 280 · 90.')}
    <h3>Mitschrift: Scoring-Tabelle</h3>
    ${ms('<p><b>Kriterien:</b></p><ul><li>[[absolute Objektivität nicht möglich]]</li><li>[[Auswahl der Kriterien]]? → Hard Skills · Soft Skills</li><li>[[Bewertung der Kriterien]] 1–5</li><li>[[Zeitaufwand]]</li></ul><p><b>Sinnvoll für Endauswahl:</b></p><ul><li>→ [[Möglichkeit der einheitlichen Bewertung]]</li><li>→ [[Argumente für Entscheidungen]]</li><li>→ [[Direkter Vergleich]]</li></ul>')}
    ${ex('Rechnen, Fehler finden und mit der Gewichtung spielen: Reiter <b>⚖️ Scoring</b>.')}`,
  },
  {
    id: 'fall', title: 'Fall CTE: drei Bewerber', art: 'fall', html: () => `
    <p class="lead">Stelle: Techniker/in im Bereich Maschinenbau und Konstruktion · CTE Entwicklungen GmbH, Augsburg</p>
    <figure>${Art.svg('fall')}</figure>
    <div class="pcard good"><b>Laura Schneider</b> <span class="pts">405 Punkte</span>
      <p>Ausbildung zur [[Technischen Produktdesignerin]] → Weiterbildung zur staatlich geprüften [[Technikerin Maschinenbau]] · [[4 Jahre]] in einem mittelständischen Maschinenbauunternehmen: [[3D-CAD-Modelle]], Konstruktion von [[Baugruppen]], technische Zeichnungen und Dokumentationen</p>
      <p><b>+</b> konkret, Fachvokabular, Bezug zum Unternehmen (kundenspezifische Produktentwicklungen, Kunden aus unterschiedlichen Industriezweigen), denkt die [[Fertigung]] mit, Anlagen genau benannt · <b>−</b> Soft Skills nur aufgezählt (selbstständig, teamfähig, strukturiert)</p></div>
    <div class="pcard mid"><b>Markus Hoffmann</b> <span class="pts">280 Punkte</span>
      <p>Ausbildung zum [[Industriemechaniker]] → staatlich geprüfter [[Techniker Maschinenbau]] · „Erfahrungen im technischen Bereich“ · [[Grundkenntnisse]] in CAD, kann technische Zeichnungen lesen und erstellen</p>
      <p><b>−</b> Standard-Einstieg „hiermit bewerbe ich mich“ (Schublade), unkonkret, [[Leerfloskeln]] (zuverlässig, Team, bereit …), allgemeiner Unternehmensbezug („interessante Projekte“), Anlagen nur „Lebenslauf, Zeugnisse“</p></div>
    <div class="pcard bad"><b>Kevin Müller</b> <span class="pts">90 Punkte</span>
      <p>Ausbildung zum [[Kaufmann für Büromanagement]] · Verwaltung: Kundenanfragen, Geschäftsabläufe koordinieren, Angebote und Rechnungen · [[keine Technikerausbildung]]</p>
      <p><b>−</b> [[Anforderungen nicht erkannt]] (Technikerstelle, betont „wirtschaftliche Zusammenhänge“), [[kontraproduktive Ehrlichkeit]] („keine unmittelbaren Erfahrungen“), [[übertriebene Selbstbewertung]] („bereichern könnte“), „grundsätzlich bereit“, „beruflich neu orientieren“ · <b>+</b> Motivation, Organisationsfähigkeit</p></div>
    <h3>Die Scoring-Tabelle aus dem Unterricht</h3>
    ${cteTable()}
    <h3>Präsentation der Empfehlung</h3>
    <ul><li><b>Ausgangslage:</b> Stelle und Anforderungen</li><li><b>Bewerber kurz vorstellen:</b> Ausbildung, Erfahrung, Stärken/Schwächen</li><li><b>Kriterien und Gewichtung begründen</b> (warum Berufserfahrung und logisches Denken je 25 %?)</li><li><b>Ergebnis</b> der Scoring-Tabelle zeigen</li><li><b>Empfehlung</b>: Laura Schneider – sie erfüllt die hoch gewichteten Kriterien (Berufserfahrung, Konstruktion, CAD) am besten: 405 von 500 Punkten</li><li>ehrlich sagen, wo die Bewertung <b>subjektiv</b> ist</li></ul>
    ${ex('Laura ist in <b>jedem</b> Kriterium mindestens so gut wie Markus und Kevin – deshalb gewinnt sie bei <b>jeder</b> Gewichtung. Probier’s im Gewichtungs-Labor aus!')}`,
  },
];

const TOPIC_NOTE = { ueber: 'ueber', besch: 'besch', anz: 'anz', zeilen: 'zeilen', mappe: 'mappe', fehler: 'fehler', lebenslauf: 'lebenslauf', auswahl: 'auswahl', nwa: 'nwa', fall: 'fall' };
