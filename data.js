'use strict';
/* Lerninhalte – PersoLern · Personal & Bewerbung (Betriebswirtschaft, Bereich Leistungserstellung)
   Quellen: Nutzwertanalyse „Bewerberauswahl“ (Unterrichtsblatt mit Lösung), Infoblatt „Die Bewerbungsmappe“,
   drei Anschreiben an die CTE Entwicklungen GmbH, die Präsentation „Bewerber auswählen und einstellen“
   und die Mitschrift „Scoring-Tabelle“ mit dem Prüfungsstoff:
     Stellenanzeige komplett · „zwischen den Zeilen lesen“ · Personalbeschaffung intern/extern · Präsentation Bewerber · (Reflexion nicht)
   GRUNDSATZ: Verstehen statt auswendig lernen. In der Prüfung zählt die Idee, nicht der genaue Fachbegriff –
   also keine Wortlaut- oder Begriff-Eintipp-Karten, keine Detailfragen zu Papierfarbe & Co.
   Kartentypen: say (in eigenen Worten erklären; pts = Kernpunkte zum Abhaken) · flash · mc (o, c) · tf (c)
     · match (pairs) · cat (cats, items) · multi (items: [Text, richtig?])
   Keine Reihenfolge-Karten, keine Paragrafen, nichts, was man ohne Wissen beantworten kann.
   WICHTIG: Karten-IDs sind die Fortschritts-Schlüssel – nie umbenennen. */

const TOPICS = [
  { id: 'ueber', name: 'Der Überblick: Wie man eine Stelle besetzt', art: 'ueber', desc: 'Der rote Faden vom Personalbedarf bis zur Entscheidung · fachliche und persönliche Stärken · fair bleiben',
    kern: ['Eine Stelle besetzen heißt: Bedarf erkennen → passende Leute suchen → Bewerbungen vergleichen → kennenlernen → begründet entscheiden.', 'Gesucht wird, wer zu den Anforderungen der Stelle passt – fachlich (Hard Skills) und persönlich (Soft Skills).', 'Die Auswahl muss fair sein: Niemand darf wegen Alter, Geschlecht, Herkunft o. Ä. benachteiligt werden (AGG).'] },
  { id: 'besch', name: 'Personalbeschaffung: intern oder extern?', art: 'besch', stoff: 1, desc: 'Aus dem eigenen Betrieb oder von außen – Vor- und Nachteile und wann was passt',
    kern: ['Intern = jemand aus dem eigenen Betrieb übernimmt die Stelle. Extern = jemand Neues kommt von außen.', 'Intern ist günstig, schnell und sicher (man kennt die Person) – bringt aber wenig Neues, und die alte Stelle wird frei.', 'Extern bringt große Auswahl und frische Ideen – kostet aber mehr Zeit und Geld, und die Person ist noch unbekannt.'] },
  { id: 'anz', name: 'Die Stellenanzeige', art: 'anz', stoff: 1, desc: 'Was hineingehört · was unbedingt nötig ist und was nur ein Plus · fair formulieren',
    kern: ['Die Anzeige wirbt für die Stelle und filtert zugleich: Die Richtigen sollen sich angesprochen fühlen.', 'Sie sagt: wer wir sind, was du machst, was du mitbringen musst, was wir bieten und wie du dich bewirbst.', 'Sie zeigt, was unbedingt nötig ist und was nur ein Plus ist – und ist fair formuliert: (m/w/d), keine Altersgrenze.'] },
  { id: 'zeilen', name: 'Zwischen den Zeilen lesen', art: 'zeilen', stoff: 1, desc: 'Was Formulierungen in Anzeigen und Anschreiben wirklich verraten · typische Schwächen im Anschreiben',
    kern: ['Nicht nur lesen, was dasteht – sondern was damit gemeint ist und was fehlt.', 'In Anzeigen: „belastbar“ heißt oft viel Arbeit, „idealerweise“ heißt: kein Muss.', 'In Anschreiben: Wird etwas mit Beispielen belegt oder nur behauptet? Passt es zur Stelle oder ist es 08/15?'] },
  { id: 'mappe', name: 'Die Bewerbung: Mappe & Lebenslauf', art: 'mappe', stoff: 1, desc: 'Der erste Eindruck · was hineingehört · der Lebenslauf: übersichtlich, lückenlos, ehrlich',
    kern: ['Die Bewerbung ist der erste Eindruck – ordentlich, vollständig und auf genau diese Stelle zugeschnitten.', 'Überzeugen soll der Inhalt, nicht ein auffälliges Layout. Zeugnisse nur als Kopie.', 'Der Lebenslauf ist übersichtlich, lückenlos und ehrlich – Privates ohne Bezug zur Stelle gehört nicht hinein.'] },
  { id: 'auswahl', name: 'Bewerberauswahl: die Methoden', art: 'auswahl', stoff: 1, desc: 'Unterlagen, Vorstellungsgespräch, Fragebogen, Tests, Assessmentcenter – was zeigt was?',
    kern: ['Jede Methode zeigt etwas anderes – zusammen ergeben sie ein vollständiges Bild.', 'Die Unterlagen zeigen das Fachliche, das Gespräch die Person: Auftreten, Soft Skills, passt sie ins Team?', 'Gefragt werden darf nur, was mit der Stelle zu tun hat. Aufwendige Verfahren (Assessmentcenter) lohnen sich vor allem bei Führungskräften.'] },
  { id: 'nwa', name: 'Die Scoring-Tabelle', art: 'nwa', stoff: 1, desc: 'Kriterien, Gewichtung, Punkte – rechnen, begründen und die Grenzen kennen',
    kern: ['Die Scoring-Tabelle vergleicht Bewerber nach festen Kriterien – mit Punkten statt Bauchgefühl.', 'Kriterien nach Wichtigkeit gewichten (zusammen 100 %), Punkte vergeben, Gewichtung × Punkte, addieren – die höchste Summe passt am besten.', 'Sie macht die Entscheidung vergleichbar und begründbar – ganz objektiv ist sie aber nie, und sie kostet Zeit.'] },
  { id: 'fall', name: 'Fall CTE: Bewerber vergleichen & präsentieren', art: 'fall', stoff: 1, desc: 'Laura, Markus und Kevin – analysieren, bewerten und die Empfehlung begründen',
    kern: ['Laura passt am besten: passende Ausbildung, vier Jahre Konstruktionserfahrung, konkretes Anschreiben.', 'Markus hat die Ausbildung, bleibt aber vage (Floskeln, nur Grundkenntnisse in CAD). Kevin fehlt die technische Qualifikation.', 'Eine Empfehlung präsentiert man mit Begründung: Was verlangt die Stelle – wer erfüllt es am besten – wo ist die Bewertung subjektiv?'] },
];

// Prüfungsstoff laut Mitschrift (Startseite) – auch die Bereiche für die „Prüfung auf Papier“
const STOFF = [
  { id: 'scoring', e: '⚖️', t: 'Scoring-Tabelle', sub: 'rechnen, begründen, Grenzen kennen', topics: ['nwa'] },
  { id: 'auswahl', e: '🧩', t: 'Bewerberauswahl', sub: 'Gespräch, Fragebogen, Tests, Assessmentcenter', topics: ['auswahl'] },
  { id: 'anz', e: '📰', t: 'Stellenanzeige', sub: 'was hineingehört, Muss und Kann, fair formulieren', topics: ['anz'] },
  { id: 'zeilen', e: '🔍', t: 'Zwischen den Zeilen lesen', sub: 'Anzeigen und Anschreiben entschlüsseln', topics: ['zeilen'] },
  { id: 'besch', e: '🏢', t: 'Personalbeschaffung intern / extern', sub: 'Vor- und Nachteile, wann was passt', topics: ['besch'] },
  { id: 'praes', e: '🎤', t: 'Bewerber präsentieren', sub: 'Bewerbung, Lebenslauf, Fall CTE', topics: ['mappe', 'fall'] },
];

const CARDS = [
  // ───────────── Der Überblick ─────────────
  { id: 'u1', topic: 'ueber', t: 'say', art: 'ueber', q: 'Wie läuft die Besetzung einer Stelle im Großen und Ganzen ab? Beschreibe den roten Faden.', pts: ['Bedarf erkennen: Wer fehlt – und warum? (z. B. Rente, mehr Aufträge)', 'Passende Leute suchen – im eigenen Betrieb oder von außen, z. B. mit einer Stellenanzeige', 'Bewerbungen sichten, zwischen den Zeilen lesen und die Besten vergleichen (Scoring-Tabelle)', 'Die Besten kennenlernen (Gespräch, evtl. Test) und begründet entscheiden'] },
  { id: 'u5', topic: 'ueber', t: 'say', q: 'Was ist der Unterschied zwischen <b>Hard Skills</b> und <b>Soft Skills</b>? Nenne je ein Beispiel.', pts: ['Hard Skills = fachliches Können, das man lernen und nachweisen kann (z. B. CAD, Englisch, Berufserfahrung)', 'Soft Skills = persönliche Stärken im Umgang mit Arbeit und Menschen (z. B. Teamfähigkeit, Motivation)', 'Hard Skills sieht man in den Unterlagen – Soft Skills zeigen sich eher im Gespräch'] },
  { id: 'u6', topic: 'ueber', t: 'cat', q: 'Fachliches Können (Hard Skill) oder persönliche Stärke (Soft Skill)?', cats: ['Hard Skill', 'Soft Skill'], items: [['CAD-Erfahrung', 0], ['Englischkenntnisse', 0], ['Staplerschein', 0], ['Teamfähigkeit', 1], ['Motivation', 1], ['Pünktlichkeit', 1], ['Berufserfahrung als Konstrukteur', 0], ['Kommunikationsfähigkeit', 1]] },
  { id: 'u7', topic: 'ueber', t: 'mc', q: 'Worum geht es beim <b>AGG</b> (Gleichbehandlungsgesetz) bei der Bewerberauswahl im Kern?', o: ['Niemand darf wegen Alter, Geschlecht, Herkunft o. Ä. benachteiligt werden', 'Jeder Bewerber hat Anspruch darauf, zu einem Gespräch eingeladen zu werden', 'Freie Stellen müssen immer zuerst im eigenen Betrieb ausgeschrieben werden', 'Alle Bewerber müssen genau dasselbe Gehalt angeboten bekommen'], c: 0 },
  { id: 'u9', topic: 'ueber', t: 'mc', q: 'Was ist der Unterschied zwischen <b>Vorauswahl</b> und <b>Endauswahl</b>?', o: ['Vorauswahl: Unterlagen grob sichten · Endauswahl: die Besten genau vergleichen', 'Vorauswahl: alle internen Bewerber prüfen · Endauswahl: alle externen Bewerber einladen', 'Vorauswahl macht der Betriebsrat, die Endauswahl die Personalabteilung', 'Vorauswahl: Vorstellungsgespräch · Endauswahl: erst dann die Unterlagen lesen'], c: 0 },
  { id: 'u13', topic: 'ueber', t: 'mc', q: 'Woher nimmt man sinnvollerweise die <b>Kriterien</b>, nach denen man Bewerber vergleicht?', o: ['aus dem, was die Stelle verlangt (Anforderungen der Anzeige)', 'aus dem Lebenslauf des Bewerbers, der einem am besten gefällt', 'aus der Selbstdarstellung des Unternehmens („Wir sind …“)', 'aus den Leistungen, die das Unternehmen den Bewerbern bietet'], c: 0, x: 'Was die Stelle verlangt (fachlich und persönlich), wird später verglichen – so passt die Auswahl zur Stelle.' },
  { id: 'u14', topic: 'ueber', t: 'mc', q: 'Warum lohnt sich eine <b>sorgfältige</b> Bewerberauswahl überhaupt?', o: ['Eine Fehlbesetzung ist teuer: neue Suche, neue Einarbeitung, Frust im Team', 'Weil das Gesetz für jede Stelle mindestens drei Bewerber vorschreibt', 'Weil sonst der Betriebsrat jede Einstellung verbieten darf', 'Damit möglichst viele Bewerber zum Gespräch eingeladen werden'], c: 0 },
  { id: 'u17', topic: 'ueber', t: 'mc', q: 'Ein Chef stellt nur nach <b>Bauchgefühl</b> ein. Was ist das Problem?', o: ['Es ist kaum begründbar und schnell unfair – feste Kriterien fehlen', 'Bauchgefühl ist bei Einstellungen ausdrücklich gesetzlich verboten', 'Er muss dann für jede Stelle ein Assessmentcenter durchführen', 'Gar keins – das Bauchgefühl liegt bei Bewerbern fast immer richtig'], c: 0 },

  // ───────────── Personalbeschaffung intern / extern ─────────────
  { id: 'b1', topic: 'besch', t: 'say', art: 'besch', q: 'Was ist der Unterschied zwischen <b>interner</b> und <b>externer</b> Personalbeschaffung? Nenne je ein Beispiel.', pts: ['intern: Die Stelle wird mit jemandem aus dem eigenen Betrieb besetzt – z. B. Versetzung, Beförderung, Ausschreibung im Haus', 'extern: Jemand Neues kommt von außen, vom Arbeitsmarkt – z. B. Stellenanzeige, Arbeitsagentur, Personalberater'] },
  { id: 'b16', topic: 'besch', t: 'say', q: 'Nenne je zwei <b>Vor- und Nachteile</b> der internen und der externen Beschaffung.', pts: ['intern +: günstig und schnell, man kennt die Person (wenig Risiko), kurze Einarbeitung, Aufstiegschancen motivieren', 'intern −: kleine Auswahl, kaum neue Ideen („Betriebsblindheit“), die alte Stelle wird frei', 'extern +: große Auswahl, neue Ideen und neues Wissen von außen', 'extern −: teurer und langsamer, die Person ist unbekannt (Risiko), längere Einarbeitung'], x: 'Pro Feld reichen ein, zwei Punkte – wichtig ist, dass du sie kurz begründest.' },
  { id: 'b20', topic: 'besch', t: 'say', q: '<b>Wann</b> ist interne, wann externe Beschaffung sinnvoller? Begründe.', pts: ['intern, wenn es im Haus geeignete Leute gibt und es schnell und günstig gehen soll', 'extern, wenn neues Wissen gebraucht wird oder intern niemand passt', 'bei einem kurzen Engpass: lieber Überstunden oder Zeitarbeit als eine feste Einstellung'] },
  { id: 'b2', topic: 'besch', t: 'cat', q: 'Aus dem eigenen Betrieb (intern) oder von außen (extern)?', cats: ['intern', 'extern'], items: [['Ausschreibung im Intranet oder am Schwarzen Brett', 0], ['Versetzung aus einer anderen Abteilung', 0], ['Übernahme eines eigenen Auszubildenden', 0], ['Stellenanzeige in einer Online-Jobbörse', 1], ['Agentur für Arbeit', 1], ['Personalberater / Headhunter', 1]] },
  { id: 'b3', topic: 'besch', t: 'cat', q: 'Intern oder extern? Achtung, hier wird’s kniffliger.', cats: ['intern', 'extern'], items: [['Überstunden der Belegschaft', 0], ['Beförderung zum Teamleiter', 0], ['„Mitarbeiter werben Mitarbeiter“', 1], ['Zeitarbeit (Leute einer anderen Firma)', 1], ['Stand auf einer Jobmesse', 1], ['Weiterbildung eines Mitarbeiters für die neue Aufgabe', 0]], x: '„Mitarbeiter werben Mitarbeiter“ ist <b>extern</b>: Der Tipp kommt zwar von innen, aber der neue Kollege kommt von außen.' },
  { id: 'b4', topic: 'besch', t: 'cat', q: 'Vorteil oder Nachteil der <b>internen</b> Beschaffung?', cats: ['Vorteil', 'Nachteil'], items: [['geringe Kosten (keine Anzeigen, kein Berater)', 0], ['Person ist bekannt → geringes Risiko', 0], ['kurze Einarbeitung, kennt Betrieb und Abläufe', 0], ['Aufstiegschancen motivieren die Belegschaft', 0], ['kleine Auswahl', 1], ['wenig neue Ideen', 1], ['die alte Stelle wird frei → die Lücke verschiebt sich nur', 1], ['Neid unter den Kollegen', 1]] },
  { id: 'b5', topic: 'besch', t: 'cat', q: 'Vorteil oder Nachteil der <b>externen</b> Beschaffung?', cats: ['Vorteil', 'Nachteil'], items: [['große Auswahl an Bewerbern', 0], ['neue Ideen und Wissen von außen', 0], ['der Bedarf wird wirklich gedeckt (keine neue Lücke)', 0], ['hohe Kosten (Anzeigen, Personalberater)', 1], ['dauert meist länger', 1], ['Person unbekannt → höheres Risiko', 1], ['längere Einarbeitung', 1], ['Frust bei Mitarbeitern, die auf den Aufstieg gehofft haben', 1]] },
  { id: 'b6', topic: 'besch', t: 'mc', q: 'Ein Mitarbeiter wird intern auf die freie Stelle versetzt. Warum ist das Problem damit oft <b>noch nicht</b> gelöst?', o: ['Seine bisherige Stelle wird frei – die Lücke verschiebt sich nur', 'Interne Bewerber dürfen erst nach einem Jahr die Stelle wechseln', 'Der Betriebsrat muss jeder Versetzung grundsätzlich widersprechen', 'Interne brauchen immer eine längere Einarbeitung als Externe'], c: 0 },
  { id: 'b7', topic: 'besch', t: 'tf', q: 'Bei der internen Beschaffung ist das Risiko, die falsche Person einzustellen, meist geringer als bei der externen.', c: true, x: 'Man kennt Leistung und Verhalten des Mitarbeiters schon – bei Externen hat man nur Unterlagen und ein Gespräch.' },
  { id: 'b8', topic: 'besch', t: 'mc', q: 'Ein Team arbeitet seit Jahren gleich, neue Leute kommen nur aus dem eigenen Haus. Welche Gefahr besteht?', o: ['Man sieht eigene Schwächen nicht mehr, neue Ideen fehlen', 'Die Lohnkosten steigen automatisch jedes Jahr deutlich an', 'Die Mitarbeiter dürfen danach nicht mehr befördert werden', 'Der Betrieb muss ab dann alle Stellen extern ausschreiben'], c: 0, x: 'Das nennt man <b>Betriebsblindheit</b> – ein typischer Nachteil, wenn man nur intern besetzt.' },
  { id: 'b10', topic: 'besch', t: 'mc', q: 'Die CTE braucht <b>schnell und günstig</b> einen Teamleiter. Im Team arbeitet seit sechs Jahren ein erfahrener Techniker, der gern führen möchte. Was spricht hier für <b>intern</b>?', o: ['schnell, günstig, man kennt ihn – und es motiviert andere', 'große Auswahl an Bewerbern und viele neue Ideen von außen', 'seine alte Stelle muss danach nicht nachbesetzt werden', 'unter den Kollegen kann es dann keinen Neid mehr geben'], c: 0 },
  { id: 'b11', topic: 'besch', t: 'mc', q: 'Die CTE will in ein <b>neues Geschäftsfeld</b> (Medizintechnik) einsteigen – im Haus hat niemand Erfahrung damit. Was passt besser?', o: ['extern – das neue Wissen gibt es nur von außen', 'intern – die Mitarbeiter kennen den Betrieb bereits', 'intern – bei neuen Geschäftsfeldern ist das vorgeschrieben', 'extern – weil externe Beschaffung immer billiger ist'], c: 0 },
  { id: 'b12', topic: 'besch', t: 'mc', q: 'Für <b>acht Wochen</b> gibt es einen Auftragsberg. Was ist am sinnvollsten?', o: ['Überstunden oder Zeitarbeit', 'eine feste Einstellung über einen Headhunter', 'die Beförderung eines Mitarbeiters', 'auf Initiativbewerbungen warten'], c: 0, x: 'Für einen kurzen Engpass lohnt sich keine teure, langwierige Dauerlösung.' },
  { id: 'b14', topic: 'besch', t: 'mc', q: 'Ein Kollege wird zum Chef seiner bisherigen Teamkollegen befördert. Welches Problem kann auftreten?', o: ['Neid im Team – manche akzeptieren ihn nicht als Chef', 'Er muss den Betrieb erst ganz neu kennenlernen', 'Das Unternehmen zahlt hohe Kosten für Anzeigen', 'Er bringt zu viele neue Ideen von außen mit'], c: 0 },
  { id: 'b15', topic: 'besch', t: 'multi', q: 'Welche Kosten entstehen typischerweise <b>nur</b> bei <b>externer</b> Beschaffung?', items: [['Kosten für Stellenanzeigen', true], ['Honorar für einen Personalberater', true], ['längere Einarbeitung eines Betriebsfremden', true], ['Zuschläge für Überstunden der eigenen Leute', false], ['Nachbesetzung der Stelle, die durch eine Versetzung frei wird', false]] },
  { id: 'b17', topic: 'besch', t: 'tf', q: 'Wer sich intern bewirbt und nicht genommen wird, kann enttäuscht und weniger motiviert sein.', c: true, x: 'Intern konkurrieren Kollegen um eine Stelle – wer leer ausgeht, ist oft frustriert.' },

  // ───────────── Die Stellenanzeige ─────────────
  { id: 'a1', topic: 'anz', t: 'say', art: 'anz', q: 'Was gehört in eine vollständige <b>Stellenanzeige</b>?', pts: ['wer das Unternehmen ist (Branche, Größe, Standort)', 'was man auf der Stelle macht (Aufgaben)', 'was man mitbringen soll – unbedingt nötig oder nur ein Plus', 'was das Unternehmen bietet (Gehalt, Urlaub, Weiterbildung …)', 'wie, bis wann und bei wem man sich bewirbt'], x: 'Die Überschriften heißen in jeder Anzeige etwas anders („Wir sind …“, „Ihr Profil“ …) – wichtig ist, dass du die fünf Teile kennst.' },
  { id: 'a17', topic: 'anz', t: 'say', q: 'Wozu dient eine Stellenanzeige – für das <b>Unternehmen</b> und für den <b>Bewerber</b>?', pts: ['Unternehmen: die passenden Leute ansprechen und sich als guter Arbeitgeber zeigen', 'zugleich ein Filter: Wer nicht passt, bewirbt sich erst gar nicht', 'Bewerber: sieht, was ihn erwartet und was verlangt wird – und kann sein Anschreiben genau darauf ausrichten'] },
  { id: 'a16', topic: 'anz', t: 'say', q: 'Woran erkennt man eine <b>gute</b> Stellenanzeige?', pts: ['Alle wichtigen Infos sind drin: Unternehmen, Aufgaben, Anforderungen, Angebot, Kontakt', 'Man erkennt, was unbedingt nötig ist und was nur ein Plus ist', 'Sie ist fair formuliert: (m/w/d), keine Altersgrenze, nichts zur Herkunft', 'Man weiß, wie, bis wann und bei wem man sich bewirbt'] },
  { id: 'a2', topic: 'anz', t: 'cat', q: 'In welchen Teil der Anzeige gehört der Satz?', cats: ['Wir sind', 'Aufgaben', 'Profil'], items: [['mittelständisches Familienunternehmen mit 250 Mitarbeitern im Sondermaschinenbau', 0], ['Kunden aus der Automobil- und Lebensmittelindustrie, Standorte in Augsburg und Shanghai', 0], ['Konstruktion von Baugruppen mit 3D-CAD', 1], ['Abstimmung mit Fertigung und Vertrieb', 1], ['abgeschlossene Weiterbildung zum staatlich geprüften Techniker Maschinenbau', 2], ['Erfahrung mit SolidWorks oder Creo', 2]] },
  { id: 'a3', topic: 'anz', t: 'cat', q: 'Und wohin gehören diese Sätze?', cats: ['Profil', 'Wir bieten', 'Bewerbung'], items: [['gute Englischkenntnisse in Wort und Schrift', 0], ['selbstständige, strukturierte Arbeitsweise', 0], ['30 Tage Urlaub und flexible Arbeitszeiten', 1], ['betriebliche Altersvorsorge und Weiterbildungsbudget', 1], ['Bitte senden Sie Ihre Unterlagen bis zum 15.01. an …', 2], ['Ihre Ansprechpartnerin: Frau Weiß, Personalabteilung', 2]] },
  { id: 'a4', topic: 'anz', t: 'cat', q: 'Ist das eine <b>Aufgabe</b> (was man tut) oder eine <b>Anforderung</b> (was man mitbringt)?', cats: ['Aufgabe', 'Anforderung'], items: [['Erstellung technischer Zeichnungen und Dokumentationen', 0], ['sicherer Umgang mit 3D-CAD', 1], ['Betreuung von Kundenprojekten von der Idee bis zur Serie', 0], ['Reisebereitschaft (ca. 20 %)', 1], ['Mitarbeit an der Weiterentwicklung unserer Produkte', 0], ['Kommunikationsstärke und Teamgeist', 1]] },
  { id: 'a5', topic: 'anz', t: 'mc', q: 'Was ist der Unterschied zwischen <b>Muss-</b> und <b>Kann-Anforderungen</b>?', o: ['Muss = unbedingt nötig · Kann = wünschenswert, ein Plus', 'Muss = steht später im Arbeitsvertrag · Kann = nur in der Anzeige', 'Muss = Hard Skills · Kann = Soft Skills', 'Muss = gilt für externe · Kann = gilt für interne Bewerber'], c: 0 },
  { id: 'a6', topic: 'anz', t: 'cat', q: 'Muss oder Kann? Achte auf die Signalwörter!', cats: ['Muss', 'Kann'], items: [['Voraussetzung ist ein Führerschein der Klasse B', 0], ['Sie verfügen über eine abgeschlossene Ausbildung …', 0], ['zwingend erforderlich: Schweißerprüfung', 0], ['idealerweise Erfahrung mit SAP', 1], ['Python-Kenntnisse sind von Vorteil', 1], ['wünschenswert: erste Führungserfahrung', 1]] },
  { id: 'a8', topic: 'anz', t: 'mc', q: 'Warum stellt sich das Unternehmen in der Anzeige überhaupt selbst vor („Wir sind …“)?', o: ['Es wirbt für sich als Arbeitgeber und spricht die Richtigen an', 'Weil jede Anzeige laut Gesetz eine lange Selbstdarstellung braucht', 'Damit Bewerber den Text wörtlich ins Anschreiben übernehmen können', 'Damit die Bewerber die Adresse für die Bewerbung finden'], c: 0 },
  { id: 'a9', topic: 'anz', t: 'multi', q: 'Welche Formulierungen sind <b>unfair</b>, weil sie bestimmte Menschen benachteiligen (AGG)?', items: [['Techniker (m) bis 30 Jahre gesucht', true], ['junges, dynamisches Team sucht Verstärkung', true], ['Muttersprache Deutsch', true], ['Techniker (m/w/d) für die Konstruktion', false], ['abgeschlossene Weiterbildung zum staatlich geprüften Techniker', false], ['sehr gute Englischkenntnisse in Wort und Schrift', false]], x: '„jung“ und Altersgrenzen benachteiligen wegen des <b>Alters</b>, „Muttersprache“ wegen der <b>Herkunft</b> – besser: „sehr gute Deutschkenntnisse“.' },
  { id: 'a10', topic: 'anz', t: 'multi', q: 'Vor Benachteiligung wegen welcher Merkmale schützt das <b>AGG</b>?', items: [['Geschlecht', true], ['Alter', true], ['Herkunft', true], ['Religion', true], ['Behinderung', true], ['fehlende Berufserfahrung', false], ['schlechte Schulnoten', false]], x: 'Dazu kommen Weltanschauung und sexuelle Identität. Fachliche Dinge wie Erfahrung oder Noten darf man natürlich bewerten.' },
  { id: 'a11', topic: 'anz', t: 'mc', q: 'Die Anforderungen aus der Anzeige braucht man später noch einmal. <b>Wofür?</b>', o: ['als Kriterien, nach denen man die Bewerber vergleicht', 'als Vorlage für den Arbeitsvertrag des neuen Mitarbeiters', 'als Text für die nächste Anzeige auf einer anderen Jobbörse', 'als Fragen für den Fragebogen am ersten Arbeitstag'], c: 0, x: 'Was die Anzeige verlangt, wird in der Scoring-Tabelle bewertet.' },
  { id: 'a13', topic: 'anz', t: 'mc', q: 'Wie nutzt ein Bewerber die Stellenanzeige am besten für sein <b>Anschreiben</b>?', o: ['Er geht auf die Anforderungen ein und belegt sie mit Beispielen', 'Er übernimmt die Selbstdarstellung des Unternehmens wörtlich', 'Er zählt vor allem die Leistungen auf, die er vom Unternehmen erwartet', 'Gar nicht – ein gutes Anschreiben passt auf jede Anzeige'], c: 0, x: 'Genau das erwartet der Personaler: Man hat verstanden, was die Stelle verlangt, und zeigt, dass man es mitbringt.' },
  { id: 'a15', topic: 'anz', t: 'tf', q: 'Wer eine Kann-Anforderung nicht erfüllt, sollte sich gar nicht erst bewerben.', c: false, x: 'Kann-Anforderungen („idealerweise“, „von Vorteil“) sind Pluspunkte – keine Ausschlussgründe.' },
  { id: 'a18', topic: 'anz', t: 'mc', q: 'Eine Anzeige zählt zwölf Muss-Anforderungen auf und sagt nichts dazu, was das Unternehmen bietet. Was ist die wahrscheinliche <b>Folge</b>?', o: ['Wenige Bewerbungen – viele gute Leute fühlen sich nicht angesprochen', 'Besonders viele Bewerbungen, weil die Stelle anspruchsvoll wirkt', 'Die Anzeige ist ungültig und muss neu geschrieben werden', 'Es dürfen sich nur noch Mitarbeiter aus dem Betrieb bewerben'], c: 0 },

  // ───────────── Zwischen den Zeilen lesen ─────────────
  { id: 'z20', topic: 'zeilen', t: 'say', art: 'zeilen', q: 'Was bedeutet „<b>zwischen den Zeilen lesen</b>“ – und warum macht man das?', pts: ['Nicht nur lesen, was dasteht, sondern was damit gemeint ist – und was fehlt', 'Formulierungen verraten oft mehr, als der Schreiber sagen wollte', 'Personaler lesen so Bewerbungen, Bewerber lesen so Stellenanzeigen'] },
  { id: 'z14', topic: 'zeilen', t: 'say', q: 'Worauf achtest du, wenn du eine Bewerbung „zwischen den Zeilen“ liest? Nenne drei Punkte.', pts: ['Wird etwas mit Beispielen belegt – oder nur behauptet?', 'Einschränkende Wörter wie „Grundkenntnisse“, „grundsätzlich“, „obwohl“, „könnte“', 'Passt das Anschreiben wirklich zu dieser Stelle – oder ist es 08/15?', 'Was fehlt? Geforderte Kenntnisse gar nicht erwähnt, Lücken im Lebenslauf'] },
  { id: 'f24', topic: 'zeilen', t: 'say', art: 'fehler', q: 'Was macht ein <b>gutes Anschreiben</b> aus?', pts: ['Es geht genau auf die Stelle und ihre Anforderungen ein', 'Konkrete Beispiele statt leerer Schlagworte', 'Es zeigt, was einen besonders macht (eigenes Profil)', 'Positiv und klar formuliert – beschreiben, ohne sich selbst zu loben'] },
  { id: 'f16', topic: 'zeilen', t: 'say', q: 'Was ist schwach an „Ich bin teamfähig, zuverlässig und motiviert“ – und wie macht man es besser?', pts: ['Das sind nur Schlagworte, die jeder schreibt – nichts davon ist belegt', 'Besser: an einem konkreten Beispiel zeigen, wo man das bewiesen hat („Im Projekt X habe ich …“)'] },
  { id: 'f17', topic: 'zeilen', t: 'say', q: 'Warum sollte man im Anschreiben nicht schreiben, was man <b>nicht</b> kann oder hat?', pts: ['Man lenkt den Blick selbst auf seine Schwächen', 'Verneinungen sind umständlich – der Leser muss erst „übersetzen“, was gemeint ist', 'Besser: positiv und konkret sagen, was man kann'] },
  { id: 'z1', topic: 'zeilen', t: 'match', q: 'Stellenanzeige entschlüsselt: Was steckt oft hinter der Formulierung?', pairs: [['belastbar, stressresistent', 'viel Arbeit, Zeitdruck'], ['flache Hierarchien', 'viel Eigenverantwortung, wenige Aufstiegsposten'], ['leistungsgerechte Vergütung', 'Gehalt ist Verhandlungssache'], ['ab sofort', 'Stelle soll schnell besetzt werden']] },
  { id: 'z2', topic: 'zeilen', t: 'match', q: 'Und was bedeuten diese Formulierungen meist?', pairs: [['Reisebereitschaft', 'regelmäßig bei Kunden oder auf Montage'], ['selbstständiges Arbeiten', 'wenig Anleitung, man organisiert sich selbst'], ['hohe Flexibilität', 'wechselnde Zeiten oder Orte, evtl. Überstunden'], ['abwechslungsreiches Aufgabengebiet', 'viele verschiedene Aufgaben – Allrounder gefragt']] },
  { id: 'z3', topic: 'zeilen', t: 'mc', q: 'In der Anzeige steht: „Kenntnisse in Python sind <b>idealerweise</b> vorhanden.“ Was liest man daraus?', o: ['Nur ein Plus – bewerben lohnt sich auch ohne Python', 'Muss – ohne Python gibt es sofort eine Absage', 'Python wird im Unternehmen kaum genutzt', 'Python lernt man in den ersten Wochen sowieso'], c: 0 },
  { id: 'z4', topic: 'zeilen', t: 'mc', q: '„Wir sind ein <b>junges, dynamisches Team</b>.“ Was kann zwischen den Zeilen stehen?', o: ['wenig erfahrene Kollegen – und Ältere fühlen sich ausgeschlossen', 'Das Team bekommt besonders hohe Gehälter und viele Zusatzleistungen', 'Es gibt feste Arbeitszeiten, Überstunden sind dort die Ausnahme', 'Das Unternehmen sucht gezielt Berufserfahrene über 50 Jahre'], c: 0 },
  { id: 'z5', topic: 'zeilen', t: 'mc', q: 'Markus Hoffmann schreibt: „Außerdem habe ich <b>Grundkenntnisse</b> in der CAD-Konstruktion.“ Was liest der Personalchef heraus?', o: ['wenig Praxis mit CAD – für eine Konstruktionsstelle eher schwach', 'er ist eigentlich CAD-Experte und will nur bescheiden wirken', 'er hat eine CAD-Prüfung mit Zertifikat abgelegt', 'er möchte in Zukunft nicht mehr konstruieren'], c: 0 },
  { id: 'z6', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „<b>Obwohl</b> ich bislang <b>keine unmittelbaren Erfahrungen</b> in der technischen Konstruktion sammeln konnte …“ – was ist das Problem?', o: ['Er lenkt den Blick selbst auf das, was ihm fehlt', 'Er lobt sich selbst viel zu sehr', 'Er erklärt eine Lücke im Lebenslauf nicht', 'Er übertreibt seine Erfahrung in der Konstruktion'], c: 0, x: 'Keiner will lesen, was man nicht kann – besser positiv sagen, was man mitbringt.' },
  { id: 'z7', topic: 'zeilen', t: 'mc', q: 'Kevin Müller: „… bin ich <b>grundsätzlich bereit</b>, mich mit neuen Themengebieten auseinanderzusetzen.“ Was schwingt mit?', o: ['„grundsätzlich“ klingt nach Vorbehalt statt Begeisterung', 'besonders hohe Lernbereitschaft, Neugier und viel Ehrgeiz', 'er hat sich schon oft und gern in neue Themen eingearbeitet', 'er stellt damit eine Gehaltsforderung'], c: 0 },
  { id: 'z11', topic: 'zeilen', t: 'mc', q: 'Markus Hoffmann: „Ich bin zuverlässig, arbeite gerne im Team und bin bereit, mich in neue Aufgabenbereiche einzuarbeiten.“ Was denkt der Personalchef?', o: ['Nur behauptet – kein einziges Beispiel als Beleg', 'Endlich konkrete Beispiele aus seiner Teamarbeit', 'Er ist für die Stelle eindeutig überqualifiziert', 'Er hat eine Lücke im Lebenslauf'], c: 0 },
  { id: 'z15', topic: 'zeilen', t: 'tf', q: 'Eine Formulierung wie „belastbar“ in der Anzeige ist immer ein Warnsignal – solche Stellen sollte man meiden.', c: false, x: 'Es ist ein <b>Hinweis</b>, kein Urteil: Man weiß, worauf man sich einstellt und was man im Gespräch nachfragen sollte.' },
  { id: 'z16', topic: 'zeilen', t: 'mc', q: 'Die Anzeige verspricht eine „<b>attraktive Vergütung</b>“. Was weiß man danach über das Gehalt?', o: ['eigentlich nichts Konkretes – es ist Verhandlungssache', 'es liegt deutlich über dem Durchschnitt der Branche', 'es ist genau der Tariflohn', 'es gibt zusätzlich einen Dienstwagen'], c: 0 },
  { id: 'f11', topic: 'zeilen', t: 'mc', q: 'Woran erkennt ein Personaler ein Anschreiben „<b>aus der Schublade</b>“ – und was ist besser?', o: ['Es passt auf jede Stelle – besser: auf die Stelle zuschneiden', 'Es ist zu lang – besser: höchstens fünf kurze Sätze pro Seite schreiben', 'Es ist handschriftlich – besser: immer am PC schreiben', 'Es hat kein Foto – besser: ein Foto aufs Anschreiben kleben'], c: 0 },
  { id: 'f18', topic: 'zeilen', t: 'mc', q: 'Welcher Satz sagt am <b>klarsten</b>, was der Bewerber kann?', o: ['In meiner Ausbildung habe ich Vorrichtungen mit SolidWorks konstruiert.', 'Ich habe nicht wenig Erfahrung mit CAD.', 'CAD ist für mich eigentlich kein Problem, das habe ich schon öfter gemacht.', 'Ich bin im Konstruieren nicht unerfahren.'], c: 0 },
  { id: 'f19', topic: 'zeilen', t: 'mc', q: 'Welcher Satz <b>beschreibt</b>, statt sich selbst zu loben?', o: ['Ich habe die Dokumentation für drei Serienprojekte erstellt.', 'Ich bin ein hervorragender, sehr erfahrener Konstrukteur mit Leidenschaft.', 'Meine Fähigkeiten sind weit überdurchschnittlich.', 'Ich bin der ideale Kandidat für Ihre Stelle.'], c: 0, x: 'Ob jemand hervorragend ist, entscheidet der Personalchef – der Bewerber liefert die Fakten dazu.' },
  { id: 'f21', topic: 'zeilen', t: 'tf', q: 'Schwächen nicht von sich aus zu erwähnen heißt: Man darf im Lebenslauf Zeiten erfinden, um Probleme zu verbergen.', c: false, x: 'Weglassen ist nicht lügen. Der Lebenslauf muss <b>ehrlich</b> und <b>lückenlos</b> sein – man muss nur nicht mehr sagen, als gefragt ist.' },
  { id: 'f22', topic: 'zeilen', t: 'mc', q: 'Ein Anschreiben ist so allgemein, dass es von jedem stammen könnte. Was sucht der Personaler stattdessen?', o: ['Besonderheiten – was macht genau diesen Bewerber aus?', 'eine möglichst lange Liste von Hobbys und Interessen aus der Freizeit', 'ein besonders buntes, kreatives Layout', 'möglichst viele Soft Skills hintereinander'], c: 0, x: 'Was ist dein Spezialgebiet? Was kannst du, was andere nicht können? Genau das gehört nach vorn.' },

  // ───────────── Die Bewerbung: Mappe & Lebenslauf ─────────────
  { id: 'm17', topic: 'mappe', t: 'say', art: 'mappe', q: 'Warum ist die äußere Form der Bewerbung so wichtig?', pts: ['Sie ist der erste Eindruck – oft entscheidet der in wenigen Sekunden', 'Ordentlich und vollständig zeigt: Ich arbeite sorgfältig und meine es ernst', 'Personaler haben wenig Zeit – eine übersichtliche Bewerbung wird eher gelesen'] },
  { id: 'm1', topic: 'mappe', t: 'say', q: 'Was gehört in eine <b>vollständige Bewerbung</b> – und wie ordnet man es?', pts: ['Anschreiben – liegt lose obendrauf, es ist der Brief an die Firma', 'in der Mappe: Deckblatt, Lebenslauf, dann die Zeugnisse – die neuesten und wichtigsten zuerst', 'Zeugnisse nur als Kopie, nie im Original', 'Extras wie Zertifikate oder ein Führungszeugnis nur, wenn die Anzeige sie verlangt'] },
  { id: 'l1', topic: 'mappe', t: 'say', art: 'lebenslauf', q: 'Worauf kommt es beim <b>Lebenslauf</b> an?', pts: ['übersichtlich als Tabelle – schnell zu lesen', 'vollständig und ohne Lücken – Pausen kurz erklären', 'ehrlich – nichts erfinden oder beschönigen', 'zeitlich geordnet; was für die Stelle wichtig ist, steht im Vordergrund', 'am Ende Ort, Datum und Unterschrift'] },
  { id: 'l5', topic: 'mappe', t: 'say', q: 'Was gehört <b>inhaltlich</b> in einen Lebenslauf?', pts: ['persönliche Daten und Kontakt', 'Schule (kurz) sowie Ausbildung und Abschlüsse', 'Berufserfahrung mit den wichtigsten Aufgaben', 'Kenntnisse wie Sprachen, EDV, Weiterbildungen – Hobbys nur, wenn sie zur Stelle passen'] },
  { id: 'm4', topic: 'mappe', t: 'tf', q: 'In die Mappe gehören die <b>Original-Zeugnisse</b> – so sieht der Arbeitgeber, dass sie echt sind.', c: false, x: 'Immer nur Kopien schicken – die Originale braucht man selbst noch, und Unterlagen gehen auch mal verloren.' },
  { id: 'm6', topic: 'mappe', t: 'mc', q: 'Warum sind <b>Videos oder QR-Codes</b> in der Bewerbung meist keine gute Idee?', o: ['Sie kosten Zeit – und werden oft gar nicht angesehen', 'Sie sind nach dem Gleichbehandlungsgesetz nicht erlaubt', 'Sie machen die ganze Bewerbung formal ungültig', 'Personalabteilungen dürfen grundsätzlich keine Links öffnen'], c: 0 },
  { id: 'm10', topic: 'mappe', t: 'mc', q: 'Worauf kommt es beim <b>Bewerbungsfoto</b> an?', o: ['professionell und freundlich – es soll sympathisch wirken', 'möglichst locker, z. B. ein Urlaubsfoto – das wirkt natürlicher', 'egal, wie es aussieht – Hauptsache, es ist überhaupt eins dabei', 'möglichst klein und unauffällig, damit es nicht ablenkt'], c: 0 },
  { id: 'm15', topic: 'mappe', t: 'cat', q: 'Lose obendrauf, in die Mappe – oder gar nicht mitschicken?', cats: ['obendrauf', 'in die Mappe', 'weglassen'], items: [['Anschreiben', 0], ['Deckblatt', 1], ['Lebenslauf', 1], ['Kopie des Technikerzeugnisses', 1], ['Grundschulzeugnis', 2], ['Original-Arbeitszeugnis', 2], ['ärztliche Bescheinigung über den Gesundheitszustand', 2]] },
  { id: 'm16', topic: 'mappe', t: 'tf', q: 'Ein besonders auffälliges, buntes Layout ist der beste Weg, sich von anderen abzuheben.', c: false, x: 'Abheben ja – aber durch den <b>Inhalt</b>, nicht durch ein buntes Layout.' },
  { id: 'l2', topic: 'mappe', t: 'mc', q: 'Warum schreibt man den Lebenslauf meist als <b>Tabelle</b>?', o: ['Er ist übersichtlich und schnell zu lesen', 'Weil es gesetzlich so vorgeschrieben ist', 'Weil man Lücken darin besser verstecken kann', 'Weil er dann die Zeugnisse ersetzen kann'], c: 0 },
  { id: 'l7', topic: 'mappe', t: 'tf', q: 'Die Schulzeit sollte im Lebenslauf ausführlich beschrieben werden.', c: false, x: 'Schule eher <b>knapp</b> – interessant ist vor allem, was für die Stelle zählt: Ausbildung, Erfahrung, Kenntnisse.' },
  { id: 'l8', topic: 'mappe', t: 'mc', q: 'Wann gehören <b>Hobbys</b> in den Lebenslauf?', o: ['wenn sie zur Stelle passen oder etwas Positives zeigen', 'immer – sie zeigen die Persönlichkeit', 'nie – Hobbys sind reine Privatsache', 'nur bei der Bewerbung um einen Ausbildungsplatz'], c: 0 },
  { id: 'l9', topic: 'mappe', t: 'multi', q: 'Was hat im Lebenslauf eines Technikers <b>nichts verloren</b>?', items: [['Grundschulbesuch', true], ['Gesundheitszustand („kerngesund“)', true], ['Vermögensverhältnisse', true], ['Sprachkenntnisse', false], ['Weiterbildung zum staatlich geprüften Techniker', false], ['CAD-Kenntnisse', false]] },
  { id: 'l10', topic: 'mappe', t: 'mc', q: 'Zwischen Ausbildung und Technikerschule fehlen 14 Monate. Was ist richtig?', o: ['kurz und ehrlich erklären, was in der Zeit war', 'die Daten so verschieben, dass es keinem auffällt', 'im Lebenslauf alle Jahreszahlen ganz weglassen', 'die Zeit überspringen – das merkt sowieso niemand'], c: 0, x: 'Eine unerklärte Lücke wirkt, als hätte man etwas zu verbergen. Eine kurz erklärte Pause (Auslandsjahr, Pflege, Weiterbildung) schadet dagegen kaum.' },
  { id: 'l11', topic: 'mappe', t: 'mc', q: 'Wie beschreibt man <b>bisherige Stellen</b> im Lebenslauf am besten?', o: ['in Stichpunkten mit den wichtigsten konkreten Aufgaben', 'nur mit Firmenname und Jahreszahl', 'als ausführlichen Fließtext über mehrere Absätze', 'nur die Tätigkeiten, die einem Spaß gemacht haben'], c: 0 },
  { id: 'f15', topic: 'mappe', t: 'cat', q: 'Privates: komplett weglassen – oder nur bei einem <b>passenden</b> Arbeitgeber angeben?', cats: ['weglassen', 'nur bei passendem Arbeitgeber'], items: [['Vermögensverhältnisse', 0], ['Gesundheitszustand', 0], ['Grundschulbesuch', 0], ['Glaubensrichtung', 1], ['politische Einstellung', 1], ['Mitgliedschaft in einer Gewerkschaft', 1]], x: 'Glaube, Politik, Gewerkschaft sind nur wichtig, wenn man sich genau dort bewirbt (z. B. bei einer Kirche oder Partei).' },

  // ───────────── Bewerberauswahl: die Methoden ─────────────
  { id: 'w1', topic: 'auswahl', t: 'say', art: 'auswahl', q: 'Mit welchen <b>Methoden</b> kann ein Betrieb Bewerber auswählen?', pts: ['Bewerbungsunterlagen auswerten, z. B. mit der Scoring-Tabelle', 'Vorstellungsgespräch', 'Fragebogen (gleiches Formular für alle)', 'Tests – z. B. logisches Denken oder Persönlichkeit', 'Assessmentcenter – vor allem für Führungskräfte'], x: 'Wenn du drei, vier davon nennst und sagst, was sie jeweils zeigen, bist du auf der sicheren Seite.' },
  { id: 'w5', topic: 'auswahl', t: 'say', art: 'gespraech', q: 'Wozu dient das <b>Vorstellungsgespräch</b>?', pts: ['Der Betrieb lernt die Person kennen und vervollständigt das Bild aus den Unterlagen', 'Man sieht, was auf Papier nicht steht: Auftreten, Ausdruck, Soft Skills – passt die Person ins Team?', 'Der Bewerber kann selbst Fragen stellen und den Betrieb kennenlernen', 'Gefragt werden darf nur, was mit der Stelle zu tun hat (AGG)'] },
  { id: 'w23', topic: 'auswahl', t: 'say', art: 'fragen', q: 'Welche Fragen darf ein Arbeitgeber im Gespräch oder im Fragebogen stellen – und welche nicht?', pts: ['Erlaubt ist, was für die Stelle wichtig ist: Ausbildung, Erfahrung, Eintrittstermin, Gehaltswunsch', 'Tabu ist Privates, das nichts mit der Arbeit zu tun hat: Schwangerschaft, Familienplanung, Religion, Partei', 'Grund: Niemand soll benachteiligt werden (AGG)'], x: 'Üben: <b>🗣️ Darf man das fragen?</b> im Reiter Spiele.' },
  { id: 'w17', topic: 'auswahl', t: 'say', art: 'ac', q: 'Was ist ein <b>Assessmentcenter</b> – und wofür setzt man es ein?', pts: ['mehrere Übungen, oft mit mehreren Bewerbern gleichzeitig: Gruppendiskussion, Rollenspiel, Präsentation, Interview', 'Man sieht, wie sich jemand in der Gruppe und unter Druck verhält – Stärken und Schwächen', 'aufwendig und teuer – deshalb vor allem für Führungskräfte'] },
  { id: 'w2', topic: 'auswahl', t: 'match', q: 'Was zeigt welche Methode vor allem?', pairs: [['Bewerbungsunterlagen', 'Ausbildung, Erfahrung, Werdegang'], ['Vorstellungsgespräch', 'Auftreten und Soft Skills – das Gesamtbild'], ['Einstellungstest', 'logisches Denken, Konzentration'], ['Assessmentcenter', 'Verhalten in der Gruppe und unter Stress']] },
  { id: 'w24', topic: 'auswahl', t: 'mc', q: 'Warum nutzen Betriebe oft <b>mehrere</b> Auswahlmethoden nacheinander?', o: ['Jede Methode zeigt etwas anderes – zusammen ergibt sich ein ganzes Bild', 'Weil das Gesetz bei jeder Stellenbesetzung mindestens drei Methoden verlangt', 'Damit möglichst viele Bewerber am Ende eine Zusage bekommen', 'Weil Unterlagen allein grundsätzlich gefälscht sein könnten'], c: 0 },
  { id: 'w3', topic: 'auswahl', t: 'cat', q: 'Gehört das <b>immer</b> zur vollständigen Bewerbung – oder nur, wenn die Anzeige es <b>verlangt</b>?', cats: ['immer', 'nur wenn verlangt'], items: [['Anschreiben', 0], ['Lebenslauf', 0], ['Foto', 0], ['Zeugniskopien', 0], ['Zertifikate über Kurse', 1], ['Praktikumsbescheinigungen', 1], ['polizeiliches Führungszeugnis', 1]] },
  { id: 'w7', topic: 'auswahl', t: 'mc', q: 'Was heißt: Die <b>Einladung</b> zum Vorstellungsgespräch ist schon eine <b>erste Vorentscheidung</b>?', o: ['Die Unterlagen haben überzeugt – man ist in der engeren Wahl', 'Wer eingeladen wird, hat die Stelle praktisch sicher', 'Die Einladung ist bereits ein Vorvertrag mit dem Betrieb', 'Im Gespräch wird nur noch über das Gehalt verhandelt'], c: 0 },
  { id: 'w8', topic: 'auswahl', t: 'mc', q: 'Die CTE will wissen, wie <b>offen</b> und <b>selbstbewusst</b> Laura und Markus auftreten. Welche Methode verrät das am ehesten?', o: ['das Vorstellungsgespräch', 'die Zeugniskopien', 'das Führungszeugnis', 'die Scoring-Tabelle aus den Unterlagen'], c: 0, x: 'Persönliches wie Auftreten, Ausstrahlung oder Körpersprache zeigt sich erst im Gespräch.' },
  { id: 'w9', topic: 'auswahl', t: 'tf', q: 'Im Vorstellungsgespräch darf der Arbeitgeber alles fragen, was ihn über den Bewerber interessiert.', c: false, x: 'Gefragt werden darf nur, was mit der Stelle zu tun hat – Schwangerschaft, Religion oder Familienplanung sind tabu (AGG).' },
  { id: 'w10', topic: 'auswahl', t: 'mc', q: 'Wozu nutzt ein Betrieb einen <b>Personalfragebogen</b>?', o: ['Alle füllen dasselbe Formular aus – die Angaben werden vergleichbar', 'Er ist ein Test für logisches Denken mit Zahlenreihen', 'Darin stehen die Fragen, die der Bewerber im Gespräch stellt', 'Kollegen bewerten darauf den Bewerber nach dem Probetag'], c: 0 },
  { id: 'w11', topic: 'auswahl', t: 'tf', q: 'Wer im Fragebogen auf eine <b>erlaubte</b> Frage bewusst falsch antwortet, kann später seinen Arbeitsvertrag verlieren.', c: true, x: 'Falsche Angaben auf erlaubte Fragen können den Vertrag kippen (Anfechtung). Der Fragebogen kommt in die Personalakte.' },
  { id: 'w12', topic: 'auswahl', t: 'cat', q: 'Fragebogen oder Gespräch in einem Industriebetrieb: Darf der Arbeitgeber das fragen?', cats: ['erlaubt', 'tabu'], items: [['Wann können Sie anfangen?', 0], ['Sind Sie in ungekündigter Stellung?', 0], ['Welchen Gehaltswunsch haben Sie?', 0], ['Waren Sie schon einmal bei uns beschäftigt?', 0], ['Sind Sie schwanger?', 1], ['Welcher Religion gehören Sie an?', 1], ['Planen Sie in nächster Zeit Kinder?', 1], ['Sind Sie Mitglied einer Gewerkschaft?', 1]], x: 'Faustregel: Erlaubt ist, was für die <b>Stelle</b> wichtig ist. Privates, das das AGG schützt, ist tabu.' },
  { id: 'w13', topic: 'auswahl', t: 'mc', q: 'Nach <b>Vorstrafen</b> darf der Arbeitgeber …', o: ['nur fragen, wenn sie für die Stelle wichtig sind', 'immer fragen – das geht jeden Arbeitgeber etwas an', 'nie fragen – das ist ausnahmslos verboten', 'nur fragen, wenn der Bewerber älter als 25 ist'], c: 0, x: 'Beispiel: Verkehrsdelikte bei einem Berufskraftfahrer, Diebstahl bei einer Kassiererin. Für einen Konstrukteur spielt das meist keine Rolle.' },
  { id: 'w14', topic: 'auswahl', t: 'mc', q: 'Eine Bewerberin wird im Gespräch gefragt, ob sie <b>schwanger</b> ist. Was darf sie tun?', o: ['die Unwahrheit sagen – ohne Folgen für den Vertrag', 'nur wahrheitsgemäß antworten, sonst ist der Vertrag ungültig', 'nur schweigen – jede falsche Antwort hat Folgen', 'nur das Gespräch abbrechen und sich beschweren'], c: 0, x: 'Auf eine <b>unerlaubte</b> Frage darf man falsch antworten, ohne dass das Folgen hat. Nur bei erlaubten Fragen muss man die Wahrheit sagen.' },
  { id: 'w15', topic: 'auswahl', t: 'mc', q: 'Was prüft ein <b>Einstellungstest</b> mit Zahlenreihen und „Was passt nicht in die Reihe?“', o: ['logisches Denken unter Zeitdruck', 'Fachwissen in der Konstruktion und im CAD', 'Rechtschreibung im Anschreiben', 'Auftreten und Körpersprache'], c: 0, x: 'Daneben gibt es Persönlichkeitstests. Zum Ausprobieren: <b>🔢 Einstellungstest</b> im Reiter Spiele.' },
  { id: 'w16', topic: 'auswahl', t: 'mc', q: 'In der CTE-Tabelle zählt <b>logisches Denken</b> 25 % – aus den Unterlagen sieht man es aber kaum. Wie findet man es am ehesten heraus?', o: ['mit einem Einstellungstest', 'mit dem Foto', 'mit den Zeugniskopien', 'mit dem Führungszeugnis'], c: 0 },
  { id: 'w19', topic: 'auswahl', t: 'mc', q: 'Für welche Stelle setzt ein Betrieb am ehesten ein <b>Assessmentcenter</b> ein?', o: ['Teamleitung Konstruktion', 'Aushilfe im Lager für die Sommerferien', 'Ausbildung zum Industriemechaniker', 'Reinigungskraft im Bürogebäude'], c: 0, x: 'Ein Assessmentcenter ist aufwendig und teuer – das lohnt sich vor allem bei Führungskräften.' },
  { id: 'w22', topic: 'auswahl', t: 'mc', q: 'Die CTE sucht einen Techniker (keine Führungskraft). Welches Vorgehen ist <b>angemessen</b>?', o: ['Unterlagen mit der Scoring-Tabelle, dann Gespräche – evtl. ein Test', 'ein zweitägiges Assessmentcenter mit Rollenspielen für alle 80 Bewerber', 'nur nach dem Foto in der Bewerbung entscheiden', 'nur den Fragebogen auswerten, ganz ohne Gespräch'], c: 0 },

  // ───────────── Die Scoring-Tabelle ─────────────
  { id: 'n1', topic: 'nwa', t: 'say', art: 'nwa', q: 'Wie funktioniert eine <b>Scoring-Tabelle</b>? Beschreibe die Schritte.', pts: ['Kriterien festlegen – aus dem, was die Stelle verlangt (fachlich und persönlich)', 'Jedes Kriterium nach Wichtigkeit gewichten – zusammen 100 %', 'Jeden Bewerber pro Kriterium mit Punkten bewerten (z. B. 1 bis 5)', 'Gewichtung × Punkte rechnen und addieren – die höchste Summe passt am besten'] },
  { id: 'n7', topic: 'nwa', t: 'say', q: 'Warum ist die Scoring-Tabelle <b>sinnvoll</b>?', pts: ['Alle Bewerber werden nach denselben Kriterien bewertet – einheitlich und fairer', 'Auch „weiche“ Eigenschaften wie Motivation werden durch Punkte vergleichbar', 'Man hat Argumente und kann die Entscheidung begründen', 'Man sieht direkt, wer insgesamt vorne liegt'] },
  { id: 'n8', topic: 'nwa', t: 'say', q: 'Wo liegen die <b>Grenzen</b> der Scoring-Tabelle?', pts: ['Ganz objektiv ist sie nie – Kriterien, Gewichtung und Punkte legen Menschen fest', 'Manches sieht man in den Unterlagen gar nicht (z. B. Pünktlichkeit)', 'Sie kostet Zeit – deshalb eher für die Endauswahl der Besten', 'Sie ersetzt nicht das Gespräch – bei knappen Ergebnissen genauer hinschauen'] },
  { id: 'n18', topic: 'nwa', t: 'match', q: 'Die Spalten der Scoring-Tabelle – was steht wo?', pairs: [['Kriterium', 'z. B. CAD-Erfahrung, Motivation'], ['Gewichtung in %', 'wie wichtig das Kriterium ist'], ['Punkte', 'wie gut der Bewerber es erfüllt (1–5)'], ['Ergebnis', 'Gewichtung × Punkte']] },
  { id: 'n3', topic: 'nwa', t: 'mc', q: 'Auf dem Unterrichtsblatt stehen die Gewichtungen 5 + 25 + 20 + 10 + 15 + 10 + 25. Was stimmt?', o: ['Das sind 110 % – zusammen müssten es genau 100 % sein', 'Das sind genau 100 % – alles passt', 'Das sind 120 % – mehr ist erlaubt, wenn alle gleich behandelt werden', 'Die Gewichtungen müssen zusammen 500 ergeben'], c: 0, x: 'In der Summenzeile steht 100 – nachrechnen lohnt sich! Im Reiter <b>⚖️ Scoring</b> kannst du die Gewichtung im Labor korrigieren.' },
  { id: 'n4', topic: 'nwa', t: 'mc', q: 'Welche <b>Punkteskala</b> gilt auf dem Unterrichtsblatt?', o: ['1 bis 5 – je besser, desto mehr Punkte', '1 bis 6 wie Schulnoten – 1 ist am besten', '0 bis 10 – 10 ist am besten', '1 bis 5 – 1 ist am besten'], c: 0 },
  { id: 'n5', topic: 'nwa', t: 'mc', q: 'Gewichtung <b>25 %</b>, Bewertung <b>4 Punkte</b>. Wie lautet das Ergebnis?', o: ['100', '29', '6,25', '21'], c: 0, x: 'Ergebnis = Gewichtung × Punkte = 25 × 4 = 100.' },
  { id: 'n6', topic: 'nwa', t: 'mc', q: 'Gewichtungen zusammen 100, Punkte 1–5: Welche <b>Summe</b> ist höchstens möglich?', o: ['500', '100', '5', '1.000'], c: 0, x: 'Überall 5 Punkte: 100 × 5 = 500. Laura erreicht mit 405 also 81 % des Maximums.' },
  { id: 'n15', topic: 'nwa', t: 'mc', q: 'Bewerber A: Kriterium 1 mit 40 % und 3 Punkten, Kriterium 2 mit 60 % und 5 Punkten. Summe?', o: ['420', '8', '240', '480'], c: 0, x: '40 × 3 = 120 und 60 × 5 = 300 → Summe 420.' },
  { id: 'n19', topic: 'nwa', t: 'mc', q: 'Ergebnis <b>60</b> bei einer Gewichtung von <b>15 %</b>. Wie viele Punkte hat der Bewerber bekommen?', o: ['4', '45', '75', '9'], c: 0, x: 'Rückwärts: 60 : 15 = 4 Punkte.' },
  { id: 'n9', topic: 'nwa', t: 'mc', q: 'Warum ist die Scoring-Tabelle <b>nie ganz objektiv</b>?', o: ['Kriterien, Gewichtung und Punkte legen Menschen fest', 'Weil dabei mit Prozentzahlen gerechnet wird', 'Weil das Gesetz eine Auswahl nach Punkten verbietet', 'Weil man höchstens drei Bewerber vergleichen kann'], c: 0 },
  { id: 'n10', topic: 'nwa', t: 'mc', q: 'Warum nimmt man die Scoring-Tabelle eher für die <b>Endauswahl</b> – und nicht für alle 80 Bewerbungen?', o: ['Zu aufwendig – erst grob sortieren, dann die Besten vergleichen', 'Bei vielen Bewerbern liefert sie automatisch falsche Ergebnisse', 'Weil der Betriebsrat das so verlangt', 'Weil sie nur mit drei Kriterien funktioniert'], c: 0 },
  { id: 'n11', topic: 'nwa', t: 'cat', q: 'Kriterien aus der Unterrichts-Tabelle: Hard Skill oder Soft Skill?', cats: ['Hard Skill', 'Soft Skill'], items: [['Konstrukteur (Erfahrung im Konstruieren)', 0], ['CAD-Erfahrung', 0], ['Englisch', 0], ['Berufserfahrung', 0], ['Motivation', 1], ['Pünktlichkeit', 1]] },
  { id: 'n12', topic: 'nwa', t: 'mc', q: 'In der Unterrichts-Tabelle bekommen <b>alle drei</b> Bewerber bei Pünktlichkeit 0 Punkte. Was lernt man daraus?', o: ['In den Unterlagen sieht man Pünktlichkeit gar nicht', 'Alle drei Bewerber kommen offenbar regelmäßig zu spät', 'Pünktlichkeit ist das wichtigste Kriterium', 'Pünktlichkeit darf man gar nicht bewerten'], c: 0, x: 'Ein Kriterium, in dem alle gleich abschneiden, ändert nichts an der Reihenfolge. 0 liegt außerdem außerhalb der Skala 1–5.' },
  { id: 'n13', topic: 'nwa', t: 'mc', q: 'Wie gewichtet man die Kriterien <b>sinnvoll</b>?', o: ['je wichtiger für die Stelle, desto höher die Gewichtung', 'alle Kriterien immer genau gleich hoch', 'Soft Skills immer höher als Hard Skills', 'dort hoch, wo der Lieblingsbewerber am besten ist'], c: 0 },
  { id: 'n14', topic: 'nwa', t: 'tf', q: 'Bei der Scoring-Tabelle gewinnt immer der Bewerber, der in den meisten Kriterien vorne liegt.', c: false, x: 'Es zählt die <b>gewichtete Summe</b>: Wer in wenigen, aber wichtigen Kriterien glänzt, kann gewinnen.' },
  { id: 'n17', topic: 'nwa', t: 'mc', q: 'Zwei Bewerber liegen fast gleichauf (395 und 400). Was ist sinnvoll?', o: ['genauer hinschauen und im Gespräch vergleichen', 'immer den mit 400 nehmen – Zahlen lügen nicht', 'beide ablehnen und die Stelle neu ausschreiben', 'die Gewichtung ändern, bis der Sympathischere vorne liegt'], c: 0 },
  { id: 'n23', topic: 'nwa', t: 'multi', q: 'Welche Kriterien passen für einen <b>Techniker im Maschinenbau</b>?', items: [['räumliches Vorstellungsvermögen', true], ['gute Englischkenntnisse', true], ['Reisebereitschaft', true], ['CAD-Kenntnisse', true], ['Buchhaltungskenntnisse', false], ['Familienstand', false]], x: 'Der Familienstand hat mit der Stelle nichts zu tun – und wäre nach dem AGG heikel.' },

  // ───────────── Fall CTE ─────────────
  { id: 'c16', topic: 'fall', t: 'say', art: 'fall', q: 'Begründe, warum <b>Laura Schneider</b> die beste Wahl ist.', pts: ['passende Ausbildung (Produktdesignerin + Technikerin) und vier Jahre Erfahrung in der Konstruktion', 'Ihr Anschreiben ist konkret und geht auf die Firma ein', 'In der Scoring-Tabelle liegt sie klar vorn – gerade bei den wichtigen Kriterien (Erfahrung, Konstruktion, CAD)', 'kleine Schwäche: Soft Skills nur aufgezählt – das klärt man im Gespräch'] },
  { id: 'c17', topic: 'fall', t: 'say', q: 'Warum passen <b>Markus Hoffmann</b> und <b>Kevin Müller</b> weniger gut?', pts: ['Markus hat die passende Ausbildung, bleibt aber vage: nur Grundkenntnisse in CAD, viele Floskeln, 08/15-Einstieg', 'Kevin fehlt die technische Ausbildung und Erfahrung – er geht an der Stelle vorbei', 'Kevin nennt selbst, was ihm fehlt, und lobt sich gleichzeitig zu sehr'] },
  { id: 'c14', topic: 'fall', t: 'say', q: 'Wie <b>präsentierst</b> du deine Entscheidung für einen Bewerber?', pts: ['kurz die Stelle und worauf es ankommt', 'die Bewerber kurz vorstellen – Stärken und Schwächen', 'das Ergebnis der Scoring-Tabelle zeigen und die wichtigsten Kriterien erklären', 'klare Empfehlung mit Begründung – und ehrlich sagen, wo die Bewertung subjektiv war'] },
  { id: 'c1', topic: 'fall', t: 'match', q: 'Wer bringt welche Ausbildung mit?', pairs: [['Laura Schneider', 'Technische Produktdesignerin + Technikerin Maschinenbau'], ['Markus Hoffmann', 'Industriemechaniker + Techniker Maschinenbau'], ['Kevin Müller', 'Kaufmann für Büromanagement']] },
  { id: 'c3', topic: 'fall', t: 'mc', q: 'Warum passt Kevin Müller <b>nicht</b> auf die Stelle?', o: ['Ihm fehlt die technische Ausbildung', 'Er wäre mit seiner Berufserfahrung überqualifiziert', 'Sein Anschreiben ist viel zu kurz', 'Er hat keine Anlagen beigelegt'], c: 0 },
  { id: 'c4', topic: 'fall', t: 'multi', q: 'Was macht Laura Schneiders Anschreiben <b>stark</b>?', items: [['konkrete Aufgaben (3D-CAD-Modelle, Baugruppen)', true], ['echter Bezug zum Unternehmen und seinen Kunden', true], ['vier Jahre passende Berufserfahrung', true], ['sie denkt die Fertigung mit', true], ['sie verzichtet ganz auf persönliche Stärken', false], ['sie verschweigt ihre Ausbildung', false]] },
  { id: 'c5', topic: 'fall', t: 'multi', q: 'Welche Schwächen hat Markus Hoffmanns Anschreiben?', items: [['Standard-Einstieg „hiermit bewerbe ich mich“ – wirkt wie 08/15', true], ['unkonkret: „Erfahrungen im technischen Bereich“', true], ['Schlagworte ohne Beleg: zuverlässig, Team, bereit …', true], ['allgemeiner Firmenbezug („interessante Projekte“)', true], ['er nennt gar keine Ausbildung', false], ['er erwähnt keinerlei CAD-Kenntnisse', false]] },
  { id: 'c6', topic: 'fall', t: 'multi', q: 'Was ist an Kevin Müllers Anschreiben schwach?', items: [['Er betont Wirtschaft – die Stelle verlangt Technik', true], ['Er nennt selbst, was ihm fehlt („keine unmittelbaren Erfahrungen“)', true], ['Er lobt sich zu sehr („bereichern könnte“)', true], ['Er hat eine unerklärte Lücke im Lebenslauf', false], ['Er schreibt ausführlich über seine Hobbys', false]] },
  { id: 'c7', topic: 'fall', t: 'mc', q: 'Scoring-Tabelle: Laura 405, Markus 280, Kevin 90. Wie trägst du die Empfehlung <b>am überzeugendsten</b> vor?', o: ['Empfehlung nennen und mit den wichtigsten Kriterien begründen', 'nur die drei Punktzahlen vorlesen – die sprechen für sich', 'nur das Bauchgefühl schildern und die Tabelle weglassen', 'alle Kriterien einzeln vorlesen, ohne eine Empfehlung'], c: 0 },
  { id: 'c10', topic: 'fall', t: 'mc', q: 'Laura und Markus sind beide Techniker Maschinenbau. Was unterscheidet sie für <b>diese</b> Stelle am stärksten?', o: ['Laura hat echte CAD-Praxis, Markus nur Grundkenntnisse', 'Markus hat die höhere Ausbildung, weil er Industriemechaniker ist', 'Laura hat noch keine Berufserfahrung', 'Markus nennt viel mehr Fachbegriffe'], c: 0 },
  { id: 'c11', topic: 'fall', t: 'tf', q: 'Kevin bewirbt sich „als Techniker“, hat aber gar keine Technikerausbildung.', c: true },
  { id: 'c13', topic: 'fall', t: 'mc', q: 'Was ist an <b>Lauras</b> Anschreiben trotzdem noch verbesserungswürdig?', o: ['Auch sie zählt Soft Skills nur auf, ohne Beleg', 'Sie geht gar nicht auf das Unternehmen ein', 'Sie hat eine unerklärte Lücke von einem Jahr im Lebenslauf', 'Sie schreibt, was sie nicht kann'], c: 0 },
  { id: 'c15', topic: 'fall', t: 'mc', q: 'Markus könnte Laura in der Unterrichts-Tabelle auch mit einer ganz anderen Gewichtung <b>nie</b> überholen. Warum?', o: ['Laura ist in jedem Kriterium mindestens so gut wie Markus', 'Weil Laura ihre Bewerbung zuerst abgeschickt hat', 'Weil die Gewichtung für Technikerstellen fest vorgeschrieben ist', 'Weil Markus bei Pünktlichkeit 0 Punkte hat'], c: 0, x: 'Probier es im <b>⚗️ Gewichtungs-Labor</b> aus!' },
];

// Blitzrunde: Aussagen aus Paaren (richtige Paarung / vertauschte Paarung)
const FACTS = [
  { tpl: (a, b) => `<b>${a}</b> ist <b>${b}</b> Personalbeschaffung.`, pairs: [['Versetzung', 'interne'], ['Beförderung', 'interne'], ['Übernahme eines Azubis', 'interne'], ['Überstunden', 'interne'], ['Personalberater', 'externe'], ['Online-Jobbörse', 'externe'], ['Agentur für Arbeit', 'externe'], ['„Mitarbeiter werben Mitarbeiter“', 'externe'], ['Zeitarbeit', 'externe']] },
  { tpl: (a, b) => `„${a}“ – das Problem: <b>${b}</b>`, pairs: [['Ich bin teamfähig und motiviert.', 'nur behauptet, nicht belegt'], ['Ich bin im CAD nicht unerfahren.', 'umständliche Verneinung'], ['Ich bin der beste Konstrukteur, den Sie finden.', 'Eigenlob statt Beschreibung'], ['Hiermit bewerbe ich mich auf die ausgeschriebene Stelle.', 'passt auf jede Firma (08/15)'], ['Obwohl ich keine Erfahrung habe …', 'lenkt den Blick auf Schwächen']] },
  { tpl: (a, b) => `„${a}“ steht im Teil <b>${b}</b>.`, pairs: [['mittelständisches Familienunternehmen', 'Wir sind'], ['Konstruktion von Baugruppen', 'Ihre Aufgaben'], ['abgeschlossene Technikerweiterbildung', 'Ihr Profil'], ['30 Tage Urlaub', 'Wir bieten'], ['Bewerbung bis 15.01. an Frau Weiß', 'Ihre Bewerbung']] },
  { tpl: (a, b) => `<b>${a}</b> ist ein ${b}.`, pairs: [['CAD-Erfahrung', 'Hard Skill'], ['Motivation', 'Soft Skill'], ['Englischkenntnisse', 'Hard Skill'], ['Teamfähigkeit', 'Soft Skill'], ['Zuverlässigkeit', 'Soft Skill'], ['Berufserfahrung', 'Hard Skill']] },
  { tpl: (a, b) => `„${a}“ in der Anzeige heißt meist: <b>${b}</b>`, pairs: [['belastbar', 'viel Arbeit'], ['flache Hierarchien', 'wenige Aufstiegsposten'], ['idealerweise', 'nur ein Plus, kein Muss'], ['leistungsgerechte Vergütung', 'Gehalt ist Verhandlungssache'], ['Reisebereitschaft', 'oft beim Kunden unterwegs']] },
  { tpl: (a, b) => `Das <b>${a}</b> zeigt vor allem: ${b}.`, pairs: [['Vorstellungsgespräch', 'Auftreten und Soft Skills'], ['Assessmentcenter', 'Verhalten in der Gruppe und unter Druck'], ['Einstellungstest', 'logisches Denken'], ['Bewerbungsschreiben', 'wie gut jemand auf die Stelle eingeht']] },
  { tpl: (a, b) => `Die Frage „${a}“ ist im Vorstellungsgespräch <b>${b}</b>.`, pairs: [['Wann können Sie anfangen?', 'erlaubt'], ['Welchen Gehaltswunsch haben Sie?', 'erlaubt'], ['Sind Sie schwanger?', 'tabu'], ['Welcher Religion gehören Sie an?', 'tabu'], ['Planen Sie Kinder?', 'tabu']] },
];

const TIPS = [
  'In der Prüfung zählt die <b>Idee</b>: Lieber drei klare Stichpunkte mit Begründung als ein auswendig gelernter Satz.',
  'Jede Antwort wird stärker mit einem <b>„weil …“</b> und einem kurzen <b>Beispiel</b>.',
  'Scoring-Tabelle: <b>Gewichtung × Punkte</b>, alles addieren – und die Gewichtungen ergeben zusammen <b>100 %</b>.',
  'Auf dem Unterrichtsblatt ergeben die Gewichtungen <b>110 %</b> statt 100 %. Nachrechnen lohnt sich!',
  'Intern = aus dem eigenen Betrieb, extern = von außen. Intern ist günstig und sicher, extern bringt <b>neue Ideen</b>.',
  'Eine interne Versetzung löst den Bedarf oft nicht ganz: Die <b>Lücke verschiebt sich</b> nur auf die alte Stelle.',
  '„<b>idealerweise</b>“, „von Vorteil“ = nur ein Plus, kein Muss. Bewerben lohnt sich trotzdem!',
  '„junges, dynamisches Team“ klingt nett – schließt aber Ältere aus und ist deshalb <b>unfair</b> (AGG).',
  '<b>Beschreiben statt loben:</b> „Ich habe drei Serienprojekte dokumentiert“ überzeugt mehr als „Ich bin ein hervorragender Konstrukteur“.',
  'Schlagworte wie „teamfähig“ schreibt jeder – ein <b>konkretes Beispiel</b> macht den Unterschied.',
  'Ganz objektiv ist die Scoring-Tabelle nie: Kriterien, Gewichtung und Punkte legen <b>Menschen</b> fest.',
  'Jede Auswahlmethode zeigt etwas anderes: die Unterlagen das <b>Fachliche</b>, das Gespräch die <b>Person</b>.',
  'Ein Assessmentcenter ist aufwendig – das lohnt sich vor allem bei <b>Führungskräften</b>.',
  'Gefragt werden darf, was für die <b>Stelle</b> wichtig ist. Schwangerschaft, Religion oder Partei sind tabu.',
  'Laura ist in jedem Kriterium mindestens so gut wie Markus – deshalb kann <b>keine Gewichtung</b> die Reihenfolge der beiden umdrehen.',
  'Laut Mitschrift ist die <b>Reflexion</b> nicht Prüfungsstoff.',
];

// Memory: [Wort, Idee dahinter, Erklärung]
const ABK = [
  ['AGG', 'niemand darf benachteiligt werden', 'Nicht wegen Geschlecht, Alter, Herkunft, Religion, Behinderung o. Ä.'],
  ['(m/w/d)', 'spricht alle Geschlechter an', 'Gehört in die Stellenbezeichnung – fair nach dem AGG.'],
  ['Scoring-Tabelle', 'Bewerber mit Punkten vergleichen', 'Kriterien gewichten, Punkte vergeben, Gewichtung × Punkte, Summe bilden.'],
  ['Hard Skills', 'fachliches Können', 'Erlernbar und nachweisbar – z. B. CAD, Englisch, Berufserfahrung.'],
  ['Soft Skills', 'persönliche Stärken', 'z. B. Teamfähigkeit, Motivation – zeigen sich eher im Gespräch.'],
  ['Anforderungen', 'was man mitbringen soll', 'Daraus werden später die Kriterien der Scoring-Tabelle.'],
  ['Muss-Anforderung', 'unbedingt nötig', 'Signalwörter: Voraussetzung, zwingend, Sie verfügen über …'],
  ['Kann-Anforderung', 'nur ein Plus', 'Signalwörter: idealerweise, von Vorteil, wünschenswert.'],
  ['intern', 'aus dem eigenen Betrieb', 'Versetzung, Beförderung – günstig, schnell, die Person ist bekannt.'],
  ['extern', 'von außen, vom Arbeitsmarkt', 'Stellenanzeige, Arbeitsagentur – große Auswahl, neue Ideen.'],
  ['Betriebs­blindheit', 'eigene Schwächen nicht mehr sehen', 'Typischer Nachteil, wenn man nur intern besetzt.'],
  ['Zeitarbeit', 'Arbeitskräfte ausleihen', 'Für kurze Engpässe – extern und flexibel.'],
  ['Leerfloskel', 'Schlagwort ohne Beleg', '„teamfähig, motiviert“ – besser mit einem Beispiel zeigen.'],
  ['Lücke im Lebenslauf', 'unerklärte Zeit', 'Wirkt, als wolle man etwas verbergen – kurz erklären!'],
  ['Gewichtung', 'wie wichtig ein Kriterium ist', 'Alle Gewichtungen zusammen ergeben 100 %.'],
  ['Assessment­center', 'Übungen in der Gruppe', 'Rollenspiel, Diskussion, Präsentation – vor allem für Führungskräfte.'],
  ['Vorstellungs­gespräch', 'die Person kennenlernen', 'Zeigt Auftreten und Soft Skills – der Bewerber darf auch fragen.'],
  ['Personal­fragebogen', 'gleiches Formular für alle', 'Macht Angaben vergleichbar – falsche Antworten auf erlaubte Fragen haben Folgen.'],
];

const ex = s => `<div class="ex">💡 ${s}</div>`;   // Erklärung / Beispiel
const nl = s => `<div class="nl">🚫 ${s}</div>`;   // laut Mitschrift nicht prüfungsrelevant
// „Das musst du verstanden haben“ – die Kernideen eines Themas (aus TOPICS)
const kern = id => `<div class="kern"><ul>${TOPICS.find(t => t.id === id).kern.map(k => `<li>${k}</li>`).join('')}</ul></div>`;
// Musterantwort: So könnte es in der Prüfung auf dem Blatt stehen
const mu = (q, a) => `<div class="muster"><div class="mq">✍️ So bringst du es aufs Blatt</div><div class="mfq">${q}</div><div class="mfa">${a}</div></div>`;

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
    id: 'bedarf', e: '🏢', t: 'Wer fehlt – und woher nehmen?', sub: 'Personalbedarf · intern oder extern',
    slides: () => [
      `${Art.svg('besch')}<p>Alles beginnt mit einer Lücke: Jemand geht in Rente, die Aufträge steigen, ein neues Projekt startet – der Betrieb braucht <b>Personal</b>.</p><p>Erste Frage: <b>Woher nehmen?</b> Aus dem <b>eigenen Betrieb</b> (intern – Versetzung, Beförderung) oder <b>von außen</b> (extern – Stellenanzeige, Arbeitsagentur, Personalberater)?</p>`,
      `<p><b>Intern</b> ist günstig und schnell, man kennt die Person, und sie kennt den Betrieb. Aber: kleine Auswahl, wenig neue Ideen – und ihre alte Stelle wird frei.</p><p><b>Extern</b> bringt große Auswahl und frischen Wind. Aber: teurer, dauert länger, und man kennt die Person noch nicht.</p><p>👉 Es gibt kein „immer besser“ – es kommt auf die Situation an.</p>`,
    ],
    qs: [
      { q: 'Ein Betrieb braucht Wissen in einem ganz neuen Bereich, das im Haus niemand hat. Was passt eher?', o: ['von außen suchen (extern)', 'im eigenen Betrieb suchen (intern)', 'einen Kollegen befördern', 'Überstunden für alle anordnen'], c: 0 },
      { q: 'Typischer Nachteil, wenn man immer nur intern besetzt?', o: ['kaum neue Ideen von außen', 'sehr hohe Kosten für Anzeigen', 'die Person ist völlig unbekannt', 'eine besonders lange Einarbeitung'], c: 0 },
    ],
  },
  {
    id: 'anzeige', e: '📰', t: 'Die Stellenanzeige', sub: 'Werbung und Filter · Muss und Kann · fair bleiben',
    slides: () => [
      `${Art.svg('anz')}<p>Die Stellenanzeige ist <b>Werbung und Filter</b> zugleich: Die Richtigen sollen sich angesprochen fühlen – wer nicht passt, bewirbt sich gar nicht erst.</p><p>Darum sagt sie: <b>wer wir sind</b>, <b>was du machst</b>, <b>was du mitbringen musst</b>, <b>was wir bieten</b> und <b>wie du dich bewirbst</b>.</p>`,
      `<p>Bei den Anforderungen gibt es <b>Muss</b> („Voraussetzung ist …“) und <b>Kann</b> („idealerweise“, „von Vorteil“) – ein Kann ist nur ein Plus.</p><p>Und die Anzeige muss <b>fair</b> sein: (m/w/d), keine Altersgrenze, kein „junges Team“, nichts zur Herkunft.</p>`,
    ],
    qs: [
      { q: '„Erfahrung mit SAP ist von Vorteil.“ Was heißt das?', o: ['ein Plus – bewerben lohnt sich auch ohne SAP', 'ohne SAP-Kenntnisse gibt es sofort eine Absage', 'die Stelle ist nur für SAP-Berater', 'SAP wird im Betrieb kaum genutzt'], c: 0 },
      { q: 'Warum ist „Verstärkung für unser junges Team gesucht“ problematisch?', o: ['Es schreckt Ältere ab und benachteiligt sie', 'Es verrät zu viel über das Gehalt', 'Es ist zu kurz für eine Anzeige', 'Junge Teams sind in Anzeigen gar nicht erlaubt'], c: 0 },
    ],
  },
  {
    id: 'mappe', e: '📁', t: 'Die Bewerbung', sub: 'Erster Eindruck · Mappe · Lebenslauf',
    slides: () => [
      `${Art.svg('mappe')}<p>Die Bewerbung ist der <b>erste Eindruck</b> – oft entscheidet der in Sekunden. Sie soll ordentlich, vollständig und auf genau diese Stelle zugeschnitten sein.</p><p>Das <b>Anschreiben</b> liegt obendrauf, in der Mappe folgen <b>Lebenslauf</b> und <b>Zeugnisse</b> (nur Kopien). Überzeugen soll der <b>Inhalt</b>, nicht ein buntes Layout.</p>`,
      `${Art.svg('lebenslauf')}<p>Der <b>Lebenslauf</b> ist übersichtlich (Tabelle), <b>lückenlos</b> und <b>ehrlich</b>. Was für die Stelle wichtig ist, steht im Vordergrund – Privates wie Gesundheit oder Vermögen gehört nicht hinein.</p>`,
    ],
    qs: [
      { q: 'Warum schickt man von den Zeugnissen nur Kopien?', o: ['Die Originale braucht man selbst noch', 'Kopien sehen ordentlicher aus', 'Originale darf kein Betrieb annehmen', 'Kopien lassen sich besser beschriften'], c: 0 },
      { q: 'Im Lebenslauf fehlen 14 Monate. Was ist richtig?', o: ['kurz und ehrlich erklären, was war', 'die Daten etwas nach hinten verschieben', 'alle Jahreszahlen weglassen', 'nichts tun – das fällt nicht auf'], c: 0 },
    ],
  },
  {
    id: 'zeilen', e: '🔍', t: 'Zwischen den Zeilen lesen', sub: 'Was Anzeigen und Anschreiben wirklich verraten',
    slides: () => [
      `${Art.svg('zeilen')}<p><b>Zwischen den Zeilen lesen</b> heißt: nicht nur lesen, was dasteht, sondern was damit gemeint ist – und was fehlt.</p><p>In der <b>Anzeige</b>: „belastbar“ = viel Arbeit, „flache Hierarchien“ = wenige Aufstiegsposten, „attraktive Vergütung“ = Gehalt noch offen.</p>`,
      `<p>Im <b>Anschreiben</b> fragt sich der Personaler: Wird etwas <b>belegt</b> oder nur <b>behauptet</b>? „Ich bin teamfähig“ schreibt jeder – ein Beispiel überzeugt.</p><p>Warnsignale: einschränkende Wörter („Grundkenntnisse“, „grundsätzlich“, „obwohl“), Sätze, die auf jede Firma passen, und Eigenlob („Ich bin der Beste“).</p>`,
    ],
    qs: [
      { q: '„Ich bin zuverlässig, teamfähig und motiviert.“ – was ist das Problem?', o: ['nur behauptet – kein Beispiel als Beleg', 'der Satz ist zu lang', 'Soft Skills gehören nicht ins Anschreiben', 'er verrät eine Lücke im Lebenslauf'], c: 0 },
      { q: '„Grundkenntnisse in CAD“ – was liest der Personaler heraus?', o: ['wenig Praxis mit CAD', 'ein echter CAD-Experte', 'ein CAD-Zertifikat liegt vor', 'er will kein CAD mehr machen'], c: 0 },
    ],
  },
  {
    id: 'scoring', e: '⚖️', t: 'Die Scoring-Tabelle', sub: 'Punkte statt Bauchgefühl',
    slides: () => [
      `${Art.svg('nwa')}<p>Für die <b>Endauswahl</b> vergleicht man die besten Bewerber mit der <b>Scoring-Tabelle</b> – mit Punkten statt Bauchgefühl.</p><p>So geht’s: <b>Kriterien</b> aus den Anforderungen festlegen → nach Wichtigkeit <b>gewichten</b> (zusammen 100 %) → <b>Punkte</b> vergeben (1–5) → <b>Gewichtung × Punkte</b> → addieren. Die höchste Summe passt am besten.</p>`,
      `<p><b>Gut daran:</b> Alle werden gleich bewertet, auch Weiches wie Motivation wird vergleichbar, und man kann die Entscheidung begründen.</p><p><b>Aber:</b> Ganz objektiv ist sie nie – Kriterien, Gewichtung und Punkte legen Menschen fest. Und sie kostet Zeit.</p>`,
    ],
    qs: [
      { q: 'Gewichtung 20 %, Bewertung 4 Punkte – Ergebnis?', o: ['80', '24', '5', '16'], c: 0 },
      { q: 'Warum ist die Scoring-Tabelle nie ganz objektiv?', o: ['Menschen legen Kriterien und Punkte fest', 'Weil man dabei mit Prozenten rechnen muss', 'Weil nur drei Bewerber hineinpassen', 'Weil das Gesetz Punkte verbietet'], c: 0 },
    ],
  },
  {
    id: 'auswahl', e: '🧩', t: 'Gespräch, Test & Co.', sub: 'Welche Methode zeigt was?',
    slides: () => [
      `${Art.svg('auswahl')}<p>Die Unterlagen zeigen das <b>Fachliche</b>. Wer überzeugt, wird eingeladen – im <b>Vorstellungsgespräch</b> lernt man die <b>Person</b> kennen: Auftreten, Soft Skills, passt sie ins Team? Und der Bewerber kann selbst Fragen stellen.</p><p>Gefragt werden darf nur, was mit der <b>Stelle</b> zu tun hat – Schwangerschaft, Religion oder Partei sind tabu.</p>`,
      `${Art.svg('ac')}<p>Weitere Methoden: ein <b>Fragebogen</b> (gleiches Formular für alle), <b>Tests</b> (z. B. logisches Denken) und das <b>Assessmentcenter</b> mit Gruppenübungen und Rollenspielen – aufwendig, deshalb vor allem für Führungskräfte.</p><p>👉 Jede Methode zeigt etwas anderes – zusammen ergibt sich das ganze Bild.</p>`,
    ],
    qs: [
      { q: 'Wofür setzt man ein Assessmentcenter vor allem ein?', o: ['für Führungskräfte', 'für Aushilfen in den Ferien', 'für alle Azubis eines Jahrgangs', 'nur für interne Versetzungen'], c: 0 },
      { q: 'Welche Frage ist im Vorstellungsgespräch tabu?', o: ['Planen Sie Kinder?', 'Wann können Sie anfangen?', 'Welche CAD-Programme kennen Sie?', 'Welchen Gehaltswunsch haben Sie?'], c: 0 },
    ],
  },
  {
    id: 'praes', e: '🎤', t: 'Entscheiden & präsentieren', sub: 'Fall CTE: Laura, Markus, Kevin',
    slides: () => [
      `${Art.svg('fall')}<p><b>Fall CTE:</b> Drei Bewerbungen auf eine Technikerstelle in der Konstruktion.</p><p><b>Laura</b> – passende Ausbildung, vier Jahre Konstruktion, konkretes Anschreiben. <b>Markus</b> – Techniker, aber vage und nur Grundkenntnisse in CAD. <b>Kevin</b> – Kaufmann, ohne technische Ausbildung.</p>`,
      `<p>Scoring-Tabelle im Unterricht: <b>Laura 405</b> · <b>Markus 280</b> · <b>Kevin 90</b>.</p><p>In der Präsentation: Was verlangt die Stelle? Wer erfüllt es am besten? → <b>Empfehlung mit Begründung</b> – und ehrlich sagen, wo die Bewertung subjektiv ist.</p>`,
    ],
    qs: [
      { q: 'Wer passt in der Unterrichts-Tabelle am besten?', o: ['Laura Schneider', 'Markus Hoffmann', 'Kevin Müller', 'alle gleich'], c: 0 },
      { q: 'Was fehlt Kevin Müller für die Stelle vor allem?', o: ['die technische Ausbildung', 'Motivation', 'Englischkenntnisse', 'ein ordentliches Bewerbungsfoto'], c: 0 },
    ],
  },
];

// ───────────── Spickzettel: Idee → das Wichtigste → Musterantwort ─────────────
const NOTES = [
  {
    id: 'ueber', title: 'Der Überblick', art: 'ueber', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Eine Stelle zu besetzen ist ein Weg in wenigen Schritten. Wer den Weg kennt, kann jedes Detail einordnen.</p>
    <figure>${Art.svg('ueber')}</figure>
    ${kern('ueber')}
    <h3>Der Weg in Schritten</h3>
    <ol><li><b>Bedarf erkennen</b> – wer fehlt, und warum? (Rente, mehr Aufträge, neues Projekt)</li><li><b>Suchen</b> – im eigenen Betrieb oder von außen, z. B. mit einer Stellenanzeige</li><li><b>Bewerbungen sichten</b> – Anschreiben, Lebenslauf, Zeugnisse; zwischen den Zeilen lesen</li><li><b>Die Besten vergleichen</b> – mit der Scoring-Tabelle</li><li><b>Kennenlernen</b> – Vorstellungsgespräch, evtl. Test oder Assessmentcenter</li><li><b>Entscheiden</b> und die Empfehlung begründet präsentieren</li></ol>
    <h3>Wichtige Wörter – kurz erklärt</h3>
    <table class="tbl"><tr><th>Wort</th><th>Die Idee dahinter</th></tr>
    <tr><td><b>Hard Skills</b></td><td>fachliches Können – lernbar, nachweisbar (CAD, Englisch, Erfahrung)</td></tr>
    <tr><td><b>Soft Skills</b></td><td>persönliche Stärken (Teamfähigkeit, Motivation) – zeigen sich eher im Gespräch</td></tr>
    <tr><td><b>Anforderungen</b></td><td>was der Bewerber mitbringen soll – daraus werden die Kriterien für den Vergleich</td></tr>
    <tr><td><b>AGG</b></td><td>Gleichbehandlung: niemand darf wegen Geschlecht, Alter, Herkunft, Religion, Behinderung o. Ä. benachteiligt werden</td></tr>
    <tr><td><b>(m/w/d)</b></td><td>die Anzeige spricht alle Geschlechter an</td></tr></table>
    <h3>So schreibst du in der Prüfung</h3>
    <ul><li>Kurze Sätze oder Stichpunkte reichen – die Lehrerin achtet auf die <b>Idee</b>, nicht auf den genauen Fachbegriff.</li><li>Jeden Punkt kurz <b>begründen</b> („…, weil …“).</li><li>Ein <b>Beispiel</b> macht jede Antwort stärker – gern aus dem Fall CTE.</li></ul>
    ${mu('Beschreibe kurz, wie ein Betrieb eine freie Stelle besetzt.', 'Zuerst merkt der Betrieb, dass jemand fehlt, z. B. weil ein Mitarbeiter in Rente geht. Dann sucht er intern oder extern, z. B. mit einer Stellenanzeige. Die Bewerbungen werden gesichtet, und die besten vergleicht man mit einer Scoring-Tabelle. Mit ihnen führt man Gespräche und entscheidet dann begründet.')}
    <h3>Was kommt dran? (laut Mitschrift)</h3>
    <ul><li>Scoring-Tabelle</li><li>Bewerberauswahl: die Methoden (Präsentation)</li><li>Stellenanzeige</li><li>„Zwischen den Zeilen lesen“</li><li>Personalbeschaffung intern / extern</li><li>Präsentation Bewerber</li></ul>
    ${nl('Laut Mitschrift <b>nicht</b> Prüfungsstoff: die <b>Reflexion</b>.')}`,
  },
  {
    id: 'besch', title: 'Personalbeschaffung intern / extern', art: 'besch', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Woher kommt die neue Person – aus dem eigenen Betrieb oder von außen? Beides hat Vor- und Nachteile, es kommt auf die Lage an.</p>
    <figure>${Art.svg('besch')}</figure>
    ${kern('besch')}
    <h3>Wege</h3>
    <table class="tbl"><tr><th>intern (aus dem Betrieb)</th><th>extern (von außen)</th></tr>
    <tr><td>Ausschreibung im Haus (Intranet, Schwarzes Brett)</td><td>Stellenanzeige (Jobbörse, Website, Social Media)</td></tr>
    <tr><td>Versetzung, Beförderung</td><td>Agentur für Arbeit</td></tr>
    <tr><td>Azubis übernehmen</td><td>Personalberater / Headhunter</td></tr>
    <tr><td>Überstunden, Weiterbildung</td><td>Zeitarbeit, Jobmessen, „Mitarbeiter werben Mitarbeiter“</td></tr></table>
    <h3>Vor- und Nachteile</h3>
    <table class="tbl"><tr><th></th><th>intern</th><th>extern</th></tr>
    <tr><td><b>+</b></td><td>günstig, schnell · Person bekannt → wenig Risiko · kurze Einarbeitung · Aufstiegschancen motivieren</td><td>große Auswahl · neue Ideen und neues Wissen · der Bedarf ist wirklich gedeckt</td></tr>
    <tr><td><b>−</b></td><td>kleine Auswahl · wenig neue Ideen („Betriebsblindheit“) · alte Stelle wird frei · Neid im Team</td><td>teurer, dauert länger · Person unbekannt → Risiko · längere Einarbeitung · Frust bei internen Kandidaten</td></tr></table>
    <h3>Wann passt was?</h3>
    <ul><li><b>intern</b>: Es gibt geeignete Leute im Haus, es muss schnell und günstig gehen, man will Aufstiegschancen bieten.</li><li><b>extern</b>: Neues Wissen wird gebraucht (z. B. neues Geschäftsfeld), intern passt niemand, man will frischen Wind.</li><li><b>kurzer Engpass</b>: lieber Überstunden oder Zeitarbeit als eine teure Dauerlösung.</li></ul>
    ${ex('Kniffelig: „Mitarbeiter werben Mitarbeiter“ ist <b>extern</b> – der Tipp kommt von innen, der neue Kollege von außen.')}
    ${mu('Vergleiche interne und externe Personalbeschaffung.', 'Intern wird die Stelle mit jemandem aus dem eigenen Betrieb besetzt, z. B. durch eine Versetzung. Das ist günstig und schnell, und man kennt die Person schon. Dafür ist die Auswahl klein, es kommen kaum neue Ideen, und die alte Stelle wird frei. Extern kommt jemand von außen, z. B. über eine Stellenanzeige. Das bringt große Auswahl und neue Ideen, kostet aber mehr Zeit und Geld, und die Person ist noch unbekannt.')}`,
  },
  {
    id: 'anz', title: 'Die Stellenanzeige', art: 'anz', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Die Anzeige ist Werbung und Filter zugleich – sie soll die Richtigen anziehen und klar sagen, was erwartet wird.</p>
    <figure>${Art.svg('anz')}</figure>
    ${kern('anz')}
    <h3>Die fünf Teile</h3>
    <table class="tbl"><tr><th>Teil</th><th>Worum es geht</th></tr>
    <tr><td><b>① Wir sind …</b></td><td>Das Unternehmen stellt sich vor – Branche, Größe, Standort – und zeigt sich als guter Arbeitgeber.</td></tr>
    <tr><td><b>② Ihre Aufgaben</b></td><td>Was man auf der Stelle macht. Mit (m/w/d) in der Stellenbezeichnung.</td></tr>
    <tr><td><b>③ Ihr Profil</b></td><td>Was man mitbringen soll: Ausbildung, Erfahrung, Kenntnisse, persönliche Stärken – Muss und Kann.</td></tr>
    <tr><td><b>④ Wir bieten …</b></td><td>Gehalt, Urlaub, Arbeitszeit, Weiterbildung, Extras.</td></tr>
    <tr><td><b>⑤ Ihre Bewerbung</b></td><td>Wie, bis wann und bei wem man sich bewirbt.</td></tr></table>
    <h3>Muss oder Kann?</h3>
    <table class="tbl"><tr><th>Muss = unbedingt nötig</th><th>Kann = nur ein Plus</th></tr><tr><td>„Voraussetzung ist …“ · „zwingend“ · „Sie verfügen über …“</td><td>„idealerweise“ · „von Vorteil“ · „wünschenswert“</td></tr></table>
    <h3>Fair formulieren (AGG)</h3>
    <ul><li><b>(m/w/d)</b> in der Stellenbezeichnung</li><li><b>keine</b> Altersgrenzen und kein „junges Team“ – das schließt Ältere aus</li><li><b>kein</b> „Muttersprachler“ – besser „sehr gute Deutschkenntnisse“</li></ul>
    <h3>Beispiel: So könnte die Anzeige der CTE ausgesehen haben</h3>
    <div class="adbox">
      <div class="ad-h">Techniker (m/w/d) Maschinenbau &amp; Konstruktion</div>
      <p><span class="ad-b b1">Wir sind</span> Die CTE Entwicklungen GmbH in Augsburg entwickelt kundenspezifische Produkte für Industrieunternehmen – national und international.</p>
      <p><span class="ad-b b2">Ihre Aufgaben</span> Konstruktion von Bauteilen und Baugruppen mit 3D-CAD · technische Zeichnungen · Abstimmung mit Kunden und Fertigung</p>
      <p><span class="ad-b b3">Ihr Profil</span> staatlich geprüfte/r Techniker/in Maschinenbau · Erfahrung in der Konstruktion · sicherer Umgang mit 3D-CAD · gute Englischkenntnisse · logisches Denken und Motivation</p>
      <p><span class="ad-b b4">Wir bieten</span> spannende Projekte · flexible Arbeitszeiten · Weiterbildung</p>
      <p><span class="ad-b b5">Ihre Bewerbung</span> Bitte senden Sie Ihre vollständigen Unterlagen an unsere Personalabteilung.</p>
    </div>
    ${ex('Die Original-Anzeige liegt nicht vor – dieses Beispiel ist aus den Anschreiben und den Kriterien der Scoring-Tabelle nachgebaut. Üben: <b>🧱 Anzeigen-Baukasten</b> im Reiter Spiele.')}
    ${mu('Was gehört in eine gute Stellenanzeige?', 'Eine gute Anzeige stellt kurz das Unternehmen vor und beschreibt die Aufgaben. Dann sagt sie, was der Bewerber mitbringen muss und was nur ein Plus ist, und was das Unternehmen bietet, z. B. Gehalt und Urlaub. Am Ende steht, wie und bis wann man sich bewirbt. Wichtig ist außerdem, dass sie fair formuliert ist: (m/w/d) und keine Altersgrenze.')}`,
  },
  {
    id: 'zeilen', title: 'Zwischen den Zeilen lesen', art: 'zeilen', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Nicht nur lesen, was dasteht – sondern was damit gemeint ist und was fehlt. Personaler lesen so Bewerbungen, Bewerber lesen so Anzeigen.</p>
    <figure>${Art.svg('zeilen')}</figure>
    ${kern('zeilen')}
    <h3>In der Stellenanzeige</h3>
    <table class="tbl"><tr><th>steht da</th><th>heißt oft</th></tr>
    <tr><td>belastbar, stressresistent</td><td>viel Arbeit, Zeitdruck</td></tr>
    <tr><td>hohe Flexibilität</td><td>wechselnde Zeiten/Orte, evtl. Überstunden</td></tr>
    <tr><td>flache Hierarchien</td><td>viel Eigenverantwortung, wenige Aufstiegsposten</td></tr>
    <tr><td>attraktive Vergütung</td><td>Gehalt offen – Verhandlungssache</td></tr>
    <tr><td>junges, dynamisches Team</td><td>wenig erfahrene Kollegen – und unfair gegenüber Älteren</td></tr>
    <tr><td>Reisebereitschaft</td><td>regelmäßig beim Kunden / auf Montage</td></tr>
    <tr><td>idealerweise, von Vorteil</td><td>nur ein Plus – trotzdem bewerben!</td></tr></table>
    ${ex('Das sind <b>Hinweise</b>, keine Urteile – man weiß, worauf man sich einstellt und was man im Gespräch nachfragt.')}
    <h3>Im Anschreiben: typische Schwächen – und was besser ist</h3>
    <table class="tbl"><tr><th>Problem</th><th>Beispiel</th><th>besser</th></tr>
    <tr><td>nur behauptet, nicht belegt</td><td>„Ich bin teamfähig und motiviert.“</td><td>ein konkretes Beispiel nennen</td></tr>
    <tr><td>geht an der Stelle vorbei</td><td>Kevin betont Wirtschaft – gesucht ist Technik</td><td>auf die Anforderungen der Anzeige eingehen</td></tr>
    <tr><td>passt auf jede Firma (08/15)</td><td>„Hiermit bewerbe ich mich …“</td><td>auf genau diese Firma und Stelle zuschneiden</td></tr>
    <tr><td>kein eigenes Profil</td><td>„Ich interessiere mich für Technik.“</td><td>zeigen, was einen besonders macht</td></tr>
    <tr><td>macht sich selbst schlecht</td><td>„Obwohl ich keine Erfahrung habe …“</td><td>positiv sagen, was man kann</td></tr>
    <tr><td>umständliche Verneinung</td><td>„im CAD nicht unerfahren“</td><td>klar: „seit drei Jahren mit SolidWorks“</td></tr>
    <tr><td>Eigenlob</td><td>„Ich bin der beste Konstrukteur.“</td><td>beschreiben, was man gemacht hat</td></tr>
    <tr><td>zu ungenau</td><td>„Erfahrungen im technischen Bereich“</td><td>konkrete Aufgaben nennen</td></tr>
    <tr><td>ohne Nachweis</td><td>Prüfung erwähnt, Zertifikat fehlt</td><td>mit Zeugnis belegen</td></tr></table>
    <h3>Prüffragen beim Lesen</h3>
    <ul><li>Wird etwas <b>belegt</b> oder nur <b>behauptet</b>?</li><li>Einschränkende Wörter: „Grundkenntnisse“, „grundsätzlich“, „obwohl“, „könnte“</li><li>Bezug zur Stelle – oder 08/15?</li><li>Was <b>fehlt</b>? (geforderte Kenntnisse, Lücken im Lebenslauf)</li></ul>
    ${ex('Üben: <b>🕵️ Anschreiben-Detektiv</b> im Reiter Spiele – mit echten Sätzen aus den CTE-Anschreiben.')}
    ${mu('Was bedeutet „zwischen den Zeilen lesen“? Erkläre mit einem Beispiel.', 'Man liest nicht nur, was dasteht, sondern achtet darauf, was gemeint ist und was fehlt. Schreibt ein Bewerber z. B. „Grundkenntnisse in CAD“, hat er wahrscheinlich wenig Praxis. Steht in einer Anzeige „belastbar“, muss man mit viel Arbeit und Zeitdruck rechnen.')}`,
  },
  {
    id: 'mappe', title: 'Die Bewerbung: Mappe & Lebenslauf', art: 'mappe', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Die Bewerbung ist die erste Arbeitsprobe – sie zeigt, wie sorgfältig jemand arbeitet und ob er sich wirklich für die Stelle interessiert.</p>
    <figure>${Art.svg('mappe')}</figure>
    ${kern('mappe')}
    <h3>Was gehört hinein?</h3>
    <ul><li><b>Anschreiben</b> – liegt lose obendrauf, es ist der Brief an die Firma</li><li>in der Mappe: <b>Deckblatt</b>, <b>Lebenslauf</b>, dann die <b>Zeugnisse</b> – die neuesten und wichtigsten zuerst</li><li>Zeugnisse nur als <b>Kopie</b> – die Originale behält man</li><li>Extras (Zertifikate, Führungszeugnis) nur, wenn die Anzeige sie verlangt</li></ul>
    <h3>Worauf es ankommt</h3>
    <ul><li><b>ordentlich</b> und <b>vollständig</b> – Personaler haben wenig Zeit</li><li>abheben durch den <b>Inhalt</b>, nicht durch ein buntes Layout oder Videos</li><li>Foto: <b>professionell</b>, freundlich, passend angezogen – es soll sympathisch wirken</li></ul>
    <h3>Der Lebenslauf</h3>
    <figure>${Art.svg('lebenslauf')}</figure>
    <ul><li><b>übersichtlich</b> als Tabelle – schnell zu lesen</li><li><b>lückenlos</b> – Pausen kurz erklären</li><li><b>ehrlich</b> – nichts erfinden</li><li>zeitlich geordnet; was für die Stelle wichtig ist, steht im Vordergrund</li><li>Inhalt: persönliche Daten · Schule (kurz) · Ausbildung · Berufserfahrung mit Aufgaben · Kenntnisse · Hobbys nur, wenn sie passen</li><li>am Ende Ort, Datum, Unterschrift</li></ul>
    <h3>Was nicht hineingehört</h3>
    <table class="tbl"><tr><td>Gesundheit, Vermögen, Grundschule</td><td>weglassen – hat mit der Stelle nichts zu tun</td></tr>
    <tr><td>Glaube, Partei, Gewerkschaft</td><td>nur, wenn man sich genau dort bewirbt (z. B. bei einer Kirche)</td></tr></table>
    ${ex('Üben: <b>🩺 Lebenslauf-Doktor</b> im Reiter Spiele – finde die Fehler in einem Lebenslauf.')}
    ${mu('Worauf sollte man beim Lebenslauf achten?', 'Der Lebenslauf sollte übersichtlich als Tabelle aufgebaut sein, damit der Personaler schnell das Wichtige findet. Er muss ehrlich und lückenlos sein – eine Pause erklärt man kurz, sonst wirkt es, als wolle man etwas verbergen. Was für die Stelle wichtig ist, gehört in den Vordergrund, Privates wie Gesundheit lässt man weg. Am Ende stehen Ort, Datum und Unterschrift.')}`,
  },
  {
    id: 'auswahl', title: 'Bewerberauswahl: die Methoden', art: 'auswahl', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Jede Methode zeigt etwas anderes – zusammen ergibt sich ein vollständiges Bild vom Bewerber.</p>
    <figure>${Art.svg('auswahl')}</figure>
    ${kern('auswahl')}
    <h3>Die Methoden im Überblick</h3>
    <table class="tbl"><tr><th>Methode</th><th>zeigt vor allem</th><th>Aufwand</th></tr>
    <tr><td>Unterlagen + Scoring-Tabelle</td><td>Ausbildung, Erfahrung, Werdegang</td><td>gering</td></tr>
    <tr><td>Vorstellungsgespräch</td><td>Auftreten, Soft Skills, das Gesamtbild</td><td>mittel</td></tr>
    <tr><td>Fragebogen</td><td>gleiche Angaben von allen – vergleichbar</td><td>gering</td></tr>
    <tr><td>Einstellungstest</td><td>logisches Denken, Persönlichkeit</td><td>mittel</td></tr>
    <tr><td>Assessmentcenter</td><td>Verhalten in der Gruppe und unter Stress</td><td>hoch</td></tr></table>
    <h3>Vorstellungsgespräch</h3>
    <figure>${Art.svg('gespraech')}</figure>
    <ul><li>Wer eingeladen wird, hat mit den Unterlagen schon überzeugt – das ist eine <b>erste Vorentscheidung</b>.</li><li>Der Betrieb <b>vervollständigt das Bild</b>: Wie tritt die Person auf, wie spricht sie, passt sie ins Team?</li><li>Der Bewerber kann <b>selbst Fragen stellen</b> und den Betrieb kennenlernen.</li><li>Gefragt werden darf nur, was mit der Stelle zu tun hat (AGG).</li></ul>
    <h3>Fragebogen</h3>
    <p>Ein Formular, das alle gleich ausfüllen (Person, Werdegang, Gehaltswunsch, Eintrittstermin …) – so werden die Angaben vergleichbar. Wer auf eine <b>erlaubte</b> Frage bewusst falsch antwortet, riskiert später seinen Vertrag.</p>
    <h3>Darf man das fragen?</h3>
    <table class="tbl"><tr><th>✅ erlaubt</th><th>🚫 tabu</th></tr>
    <tr><td>Ausbildung, Kenntnisse, Erfahrung · Eintrittstermin · Gehaltswunsch · Krankheiten, die genau <i>diese</i> Arbeit verhindern · Vorstrafen, <i>wenn</i> sie für die Stelle wichtig sind</td><td>Schwangerschaft und Familienplanung · Religion · Partei und Gewerkschaft · Herkunft · allgemeine Krankheiten · Vermögen</td></tr></table>
    ${ex('Faustregel: Erlaubt ist, was für die <b>Stelle</b> wichtig ist. Auf eine <b>unerlaubte</b> Frage darf man sogar falsch antworten, ohne dass das Folgen hat. Üben: <b>🗣️ Darf man das fragen?</b> im Reiter Spiele.')}
    <h3>Einstellungstests</h3>
    <p>Prüfen z. B. logisches Denken – etwa Zahlenreihen fortsetzen oder „Was passt nicht in die Reihe?“ – meist unter Zeitdruck. Dazu gibt es Persönlichkeitstests.</p>
    <h3>Assessmentcenter</h3>
    <figure>${Art.svg('ac')}</figure>
    <ul><li>mehrere Übungen, oft mit mehreren Bewerbern: Interview, Gruppendiskussion, Rollenspiel, Präsentation</li><li>zeigt Stärken, Schwächen und das Verhalten unter Druck</li><li>aufwendig und teuer → vor allem für <b>Führungskräfte</b></li></ul>
    ${mu('Beschreibe zwei Methoden der Bewerberauswahl und was sie zeigen.', 'Im Vorstellungsgespräch lernt der Betrieb den Bewerber persönlich kennen. Man sieht, wie er auftritt und ob er ins Team passt – das steht in keiner Bewerbung. Ein Assessmentcenter besteht aus mehreren Übungen wie Gruppendiskussion oder Rollenspiel. Es zeigt, wie sich jemand in der Gruppe und unter Druck verhält, ist aber aufwendig und wird deshalb vor allem bei Führungskräften eingesetzt.')}`,
  },
  {
    id: 'nwa', title: 'Die Scoring-Tabelle', art: 'nwa', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Bewerber mit Punkten statt Bauchgefühl vergleichen – so wird die Entscheidung nachvollziehbar.</p>
    <figure>${Art.svg('nwa')}</figure>
    ${kern('nwa')}
    <h3>So geht’s</h3>
    <ol><li><b>Kriterien</b> festlegen – aus dem, was die Stelle verlangt (fachlich und persönlich)</li><li><b>gewichten</b> – je wichtiger, desto mehr Prozent; zusammen genau 100 %</li><li><b>Punkte</b> vergeben – je Bewerber und Kriterium, z. B. 1 bis 5 (je besser, desto mehr)</li><li><b>Ergebnis</b> = Gewichtung × Punkte</li><li><b>addieren</b> – die höchste Summe passt am besten</li></ol>
    <div class="formula">Ergebnis = Gewichtung (%) × Punkte &nbsp;·&nbsp; Höchstwert = 100 × 5 = 500</div>
    <h3>Gut daran – und die Grenzen</h3>
    <table class="tbl"><tr><th>👍 sinnvoll, weil …</th><th>⚠️ Grenzen</th></tr>
    <tr><td>alle nach denselben Kriterien bewertet werden · auch Weiches (Motivation) vergleichbar wird · man die Entscheidung begründen kann · man direkt sieht, wer vorne liegt</td><td>nie ganz objektiv – Menschen legen Kriterien, Gewichtung und Punkte fest · manches sieht man in Unterlagen nicht · kostet Zeit → eher für die Endauswahl · ersetzt nicht das Gespräch</td></tr></table>
    <h3>Die Lösung aus dem Unterricht</h3>
    ${cteTable()}
    ${ex('<b>Nachgerechnet:</b> Die Gewichtungen ergeben <b>110 %</b>, nicht 100 %. Und 0 Punkte liegen eigentlich außerhalb der Skala 1–5 – im Unterricht steht 0 wohl für „aus der Bewerbung nicht erkennbar“. Die Rechnungen selbst stimmen: 405 · 280 · 90.')}
    ${mu('Erkläre Nutzen und Grenzen der Scoring-Tabelle.', 'Mit der Scoring-Tabelle werden alle Bewerber nach denselben Kriterien bewertet. Auch Eigenschaften wie Motivation werden so mit Punkten vergleichbar, und man kann die Entscheidung begründen. Ganz objektiv ist sie aber nicht, weil Menschen die Kriterien, die Gewichtung und die Punkte festlegen. Außerdem kostet sie Zeit, deshalb nutzt man sie vor allem für die Endauswahl.')}
    ${ex('Rechnen, Fehler finden und mit der Gewichtung spielen: Reiter <b>⚖️ Scoring</b>.')}`,
  },
  {
    id: 'fall', title: 'Fall CTE: Bewerber vergleichen', art: 'fall', html: () => `
    <p class="lead">💡 <b>Die Idee:</b> Drei Bewerbungen, eine Stelle – vergleichen, entscheiden und die Empfehlung begründen.</p>
    <p class="muted" style="margin-top:-4px">Stelle: Techniker/in Maschinenbau &amp; Konstruktion · CTE Entwicklungen GmbH, Augsburg</p>
    <figure>${Art.svg('fall')}</figure>
    ${kern('fall')}
    <div class="pcard good"><b>Laura Schneider</b> <span class="pts">405 Punkte</span>
      <p>Technische Produktdesignerin → Technikerin Maschinenbau · vier Jahre Konstruktion: 3D-CAD-Modelle, Baugruppen, technische Zeichnungen</p>
      <p><b>+</b> konkret, passende Erfahrung, echter Bezug zur Firma, denkt die Fertigung mit · <b>−</b> Soft Skills nur aufgezählt</p></div>
    <div class="pcard mid"><b>Markus Hoffmann</b> <span class="pts">280 Punkte</span>
      <p>Industriemechaniker → Techniker Maschinenbau · „Erfahrungen im technischen Bereich“ · nur Grundkenntnisse in CAD</p>
      <p><b>−</b> 08/15-Einstieg, unkonkret, Schlagworte ohne Beleg, allgemeiner Firmenbezug</p></div>
    <div class="pcard bad"><b>Kevin Müller</b> <span class="pts">90 Punkte</span>
      <p>Kaufmann für Büromanagement · Verwaltung, Angebote, Rechnungen · keine technische Ausbildung</p>
      <p><b>−</b> geht an der Stelle vorbei (betont Wirtschaft), nennt selbst, was ihm fehlt, Eigenlob („bereichern könnte“) · <b>+</b> motiviert, gut organisiert</p></div>
    <h3>Die Scoring-Tabelle aus dem Unterricht</h3>
    ${cteTable()}
    <h3>Die Empfehlung präsentieren</h3>
    <ul><li><b>Ausgangslage:</b> Stelle und worauf es ankommt</li><li><b>Bewerber kurz vorstellen:</b> Stärken und Schwächen</li><li><b>Kriterien und Gewichtung</b> kurz begründen</li><li><b>Ergebnis</b> der Scoring-Tabelle zeigen</li><li><b>Empfehlung</b> mit Begründung – und ehrlich sagen, wo die Bewertung subjektiv war</li></ul>
    ${mu('Welchen Bewerber empfiehlst du der CTE? Begründe.', 'Ich empfehle Laura Schneider. Sie hat genau die passende Ausbildung und vier Jahre Erfahrung in der Konstruktion, und ihr Anschreiben ist konkret und auf die Firma zugeschnitten. In der Scoring-Tabelle liegt sie mit 405 Punkten klar vorn, vor allem bei den wichtigen Kriterien Erfahrung, Konstruktion und CAD. Markus bleibt im Anschreiben vage, und Kevin fehlt die technische Ausbildung.')}
    ${ex('Laura ist in <b>jedem</b> Kriterium mindestens so gut wie Markus und Kevin – deshalb gewinnt sie bei <b>jeder</b> Gewichtung. Probier’s im Gewichtungs-Labor aus!')}`,
  },
];

const TOPIC_NOTE = { ueber: 'ueber', besch: 'besch', anz: 'anz', zeilen: 'zeilen', mappe: 'mappe', auswahl: 'auswahl', nwa: 'nwa', fall: 'fall' };
