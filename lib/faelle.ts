import type { Praxisfall } from "./bezirk-content";

/**
 * Das Fallarchiv unter /faelle.
 *
 * Gefüllt wird diese Datei vom Skill `wochenfall` (.claude/skills/wochenfall),
 * der wöchentlich die neuen Auftragsordner in iCloud durchgeht. Von Hand
 * ergänzen geht genauso, das Format ist dasselbe.
 *
 * Die inhaltlichen Regeln stehen in PRAXISFAELLE-VORLAGE.md und gelten hier
 * unverändert: nur echte Fälle, nur echte Zahlen, anonymisiert. Ein erfundener
 * Fall ist nach UWG irreführende Werbung — lieber eine Woche ohne Eintrag.
 */
export interface Fall extends Praxisfall {
  /** URL-Segment unter /faelle/. Sprechend, ohne Jahreszahl im Slug. */
  slug: string;
  /** H1 und Linktext. Beschreibt den Fall, nicht die Leistung. */
  titel: string;
  /**
   * Title-Tag, Muster "<Schaden> am <Modell> in <Ortsteil> – Gutachten-Fall",
   * höchstens 60 Zeichen. Ortsteil nur, wenn er im Falltext steht. Ohne Angabe
   * gilt `titel`. Die H1 bleibt immer `titel`.
   */
  seoTitel?: string;
  /** Ein bis zwei Sätze für Übersicht und Meta-Description. */
  teaser: string;
  /**
   * ISO-Datum der Veröffentlichung. Steuert die Reihenfolge im Archiv und
   * das datePublished im Schema. Nicht das Unfalldatum — das steht in `monat`.
   */
  veroeffentlicht: string;
  /**
   * Interne Auftragsnummer, z. B. "GA-2609-016". Erscheint nirgends auf der
   * Website. Sie ist die Gedächtnisstütze des Skills: Was hier steht, wurde
   * schon verarbeitet und wird nicht ein zweites Mal aufgegriffen.
   */
  quelle: string;
  /** Slug der passenden Bezirksseite, für die Verlinkung. Optional. */
  bezirkSlug?: string;
  /** Anzeigename des Bezirks, z. B. "Pankow". */
  bezirk?: string;
  /**
   * Die betroffenen Bauteile und die jeweilige Maßnahme, aus der Kalkulation
   * des Gutachtens: "Fahrertür — Ersatz", "Abstandssensor — Ausbau und
   * Kalibrierung".
   *
   * Steht hier als eigene Liste und nicht nur im Fließtext, weil genau diese
   * Begriffe gesucht werden. Wer "Querträger verzogen Kosten" oder
   * "Abstandssensor nach Unfall kalibrieren" eingibt, landet über solche
   * Zeilen — der Fließtext allein deckt das nicht ab, weil er erzählt statt
   * zu benennen. Für KI-Systeme ist eine Liste zudem leichter zitierbar.
   *
   * Nur Bauteile, die in der Kalkulation stehen. Nichts ergänzen, was
   * plausibel klingt.
   */
  bauteile?: string[];
  /** Weiterführende Links auf der Fallseite, z. B. ein passender Ratgeberartikel. */
  weiterfuehrend?: { href: string; label: string }[];
}

export const faelle: Fall[] = [
  {
    slug: "seitenschaden-audi-a7-prenzlauer-berg",
    seoTitel: "Audi A7 mit 246.000 km: Reparatur statt Totalschaden",
    titel: "246.000 Kilometer, und trotzdem kein Totalschaden",
    teaser:
      "Audi A7 in Prenzlauer Berg, links beim Spurwechsel erwischt. 7.905,19 Euro Reparaturkosten bei 12.200 Euro Fahrzeugwert: warum hier repariert wird.",
    veroeffentlicht: "2026-12-05",
    quelle: "GA-2612-002",
    bezirkSlug: "kfz-sachverstaendiger-berlin-prenzlauer-berg",
    bezirk: "Prenzlauer Berg",
    monat: "November 2026",
    ort: "Schönfließer Straße Ecke Bornholmer Straße, Prenzlauer Berg",
    fahrzeug: "Audi A7 Sportback 3.0 TDI quattro, Erstzulassung 2011, rund 246.000 km",
    unfallart: "Spurwechsel-Kollision links",
    bauteile: [
      "Tür hinten links mit Türgriff und Türdichtung — Ersatz",
      "Tür vorn links — Ausbeulen und Lackierung",
      "Seitenschweller links, hinteres Teilstück (Unterholm) mit Einstiegsverkleidung — Ersatz",
      "Seitenwand hinten links — Lackierung",
      "Reifen Hinterachse, beide Seiten — Ersatz",
      "Fahrzeug auf der Bodenrichtanlage, Achsvermessung — erforderlich",
    ],
    schadenbild: [
      "Bei einem Auto mit 246.000 Kilometern denken viele sofort: Das lohnt sich nicht mehr. Hier hatte ein anderer Wagen war an der Ecke Schönfließer und Bornholmer Straße beim Spurwechsel in seine Spur gezogen und hatte die komplette linke Seite gestreift.",
      "Von weitem sieht man fast nichts, das schwarze Blech schluckt viel. Aus der Nähe ist die hintere Tür eingedrückt und muss mit Griff und Dichtung neu. Die vordere Tür lässt sich ausbeulen. Was viele übersehen: Unten am Schweller ist das hintere Teilstück vom Unterholm beschädigt. Das ist Blech der Karosserie, keine Plastikleiste, und wird ersetzt. Weil auch das Hinterrad was abbekommen hat, kommt der Wagen auf die Richtbank und zur Achsvermessung. Die Hinterreifen werden paarweise getauscht, dafür ziehe ich 154 Euro neu für alt ab.",
      "Unterm Strich: 7.905,19 Euro netto Reparatur gegen 12.200 Euro Wiederbeschaffungswert. Das sind 77 Prozent, also ein klarer Reparaturschaden. Einen Vorschaden vorn aus 2024 habe ich mir genau angesehen. Er war ordentlich repariert, die Fahrzeughistorie und die letzte Hauptuntersuchung ohne Mängel haben das bestätigt. Er drückt den Fahrzeugwert etwas, mehr nicht. Eine Wertminderung gibt es bei diesem Alter und dieser Laufleistung nicht.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "7.905,19 €" },
      { label: "Reparaturkosten brutto", wert: "9.407,18 €" },
      { label: "Abzug neu für alt (Reifen)", wert: "154,00 €" },
      { label: "Schadenhöhe netto", wert: "7.751,19 €" },
      { label: "Merkantiler Minderwert", wert: "keiner" },
      { label: "Wiederbeschaffungswert", wert: "12.200,00 €" },
      { label: "Restwert", wert: "4.560,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "77 %" },
      { label: "Reparaturdauer", wert: "ca. 4 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe J)", wert: "59,00 €" },
    ],
    fazit:
      "Viele Kilometer heißen nicht automatisch Totalschaden. Es zählt nur, was die Reparatur im Verhältnis zum Fahrzeugwert kostet. Wer bei einem älteren Auto vorschnell auf Totalschaden abrechnet, verschenkt oft Geld.",
    bilder: [
      { src: "/faelle/seitenschaden-audi-a7-prenzlauer-berg-0.jpg", alt: "Schwarzer Audi A7 Sportback von hinten links nach Seitenschaden in Prenzlauer Berg, Kennzeichen abgedeckt" },
      { src: "/faelle/seitenschaden-audi-a7-prenzlauer-berg-1.jpg", alt: "Eingedrückte und zerkratzte hintere Tür links am Audi A7 Sportback" },
      { src: "/faelle/seitenschaden-audi-a7-prenzlauer-berg-2.jpg", alt: "Kratzer und Verformung an Türkante und Seitenwand hinten links über dem Radlauf, Audi A7" },
    ],
  },
  {
    slug: "seitenschaden-bmw-118i-wilmersdorf",
    seoTitel: "BMW 118i Seitenschaden in Wilmersdorf: zwei neue Türen",
    titel: "Zwei Türen, bei denen Ausbeulen nicht mehr reicht",
    teaser:
      "BMW 118i in Wilmersdorf, die rechte Seite von einem Abbieger gestreift. 8.786,05 Euro Reparaturkosten netto, und mehr als zwei Drittel davon sind Arbeit und Lack.",
    veroeffentlicht: "2026-12-05",
    quelle: "GA-2611-024",
    bezirkSlug: "kfz-sachverstaendiger-berlin-charlottenburg",
    bezirk: "Charlottenburg-Wilmersdorf",
    monat: "November 2026",
    ort: "Brandenburgische Straße, Wilmersdorf",
    fahrzeug: "BMW 118i Sport Line, Erstzulassung 2020, rund 65.000 km",
    unfallart: "Seitliche Kollision mit einem Abbieger",
    bauteile: [
      "Tür vorn rechts mit Türgriff, Scharnieren und Schließbügel — Ersatz",
      "Tür hinten rechts mit Scharnieren und Schließbügel — Ersatz",
      "Seitenwand hinten rechts — Instandsetzung und Lackierung",
      "Schwellerverkleidung rechts — Ersatz",
      "Felge hinten rechts — Ersatz",
      "Reifen hinten rechts — Ersatz aus Sicherheitsgründen",
      "Vermessung der Karosserie und Achsvermessung — erforderlich",
      "Fehlerspeicher auslesen vor der Reparatur",
    ],
    schadenbild: [
      "Auf der Brandenburgischen Straße wollte der Unfallgegner aus der rechten Spur nach links abbiegen und hat dabei den BMW auf ganzer Länge mitgenommen. Auf dem Foto sieht man es gut: Kratzer von der Vordertür bis zum Hinterrad, dazu Dellen in beiden Türen.",
      "Bei so einem Bild hofft man auf Ausbeulen und Lackieren. Das reicht hier nicht. Beide Türen sind stark verformt, die hintere ist zusätzlich verzogen und hat an der Kante Material verloren. Beide kommen neu, mit Scharnieren und Schließbügeln. Die Felge hinten rechts ist hin, und den Reifen daneben tauscht man aus Sicherheitsgründen gleich mit. Weil das Hinterrad im Schadenbereich lag, gehört eine Achsvermessung dazu, vorher wird die Karosserie vermessen.",
      "Interessant ist die Verteilung der 8.786,05 Euro: Teile kosten nur 2.321,03 Euro. Arbeitslohn mit 3.230,37 Euro und Lack mit 2.979,77 Euro machen den Großteil aus. Das Auto hatte schon vor dem Kauf einen reparierten Schaden an derselben Seitenwand, der Kaufvertrag vom BMW-Händler lag vor. Das habe ich beim Fahrzeugwert und bei der Wertminderung berücksichtigt. Die fällt mit 179 Euro deshalb klein aus.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "8.786,05 €" },
      { label: "Reparaturkosten brutto", wert: "10.455,40 €" },
      { label: "Merkantiler Minderwert", wert: "179,00 €" },
      { label: "Schadenhöhe netto", wert: "8.965,05 €" },
      { label: "Wiederbeschaffungswert", wert: "17.025,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "62 %" },
      { label: "Reparaturdauer", wert: "ca. 3 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe E)", wert: "43,00 €" },
    ],
    fazit:
      "Lange Kratzer über zwei Türen sind selten nur Lackarbeit. Ob eine Tür noch zu retten ist, sieht man an Verzug und Kanten, und das sollte ein unabhängiger Gutachter prüfen, bevor die Versicherung den Schaden kleinrechnet.",
    bilder: [
      { src: "/faelle/seitenschaden-bmw-118i-wilmersdorf-0.jpg", alt: "Grauer BMW 118i von rechts mit eingedrückten und zerkratzten Türen nach Unfall in Wilmersdorf" },
      { src: "/faelle/seitenschaden-bmw-118i-wilmersdorf-1.jpg", alt: "Verformte und zerkratzte Türen rechts am BMW 118i, Nahaufnahme" },
      { src: "/faelle/seitenschaden-bmw-118i-wilmersdorf-2.jpg", alt: "Kratzer an Seitenwand, Radlauf und Schwellerverkleidung hinten rechts, BMW 1er" },
    ],
  },
  {
    slug: "auffahrunfall-hyundai-i10-spandau",
    seoTitel: "Auffahrunfall Hyundai i10 in Spandau: 612 € Wertminderung",
    titel: "Nur ein Riss im Stoßfänger? Dahinter sah es anders aus",
    teaser:
      "Hyundai i10 in Spandau, beim Abbiegen von hinten angefahren. 4.857,34 Euro Reparaturkosten netto und 612 Euro Wertminderung für einen fast neuen Kleinwagen.",
    veroeffentlicht: "2026-12-05",
    quelle: "GA-2612-001",
    bezirkSlug: "kfz-sachverstaendiger-berlin-spandau",
    bezirk: "Spandau",
    monat: "November 2026",
    ort: "Wasserwerkstraße, Spandau",
    fahrzeug: "Hyundai i10 Trend, Erstzulassung 2021, rund 19.000 km",
    unfallart: "Auffahrunfall beim Abbiegen",
    bauteile: [
      "Stoßfängerverkleidung hinten mit unterer Abdeckung — Ersatz und Lackierung",
      "Stoßfängerverstärkung hinten (Träger hinter dem Stoßfänger) mit Haltern — Ersatz",
      "Einparksensor hinten Mitte — Ersatz und Lackierung",
      "Heckabschlussblech — Instandsetzung und Lackierung",
      "Heckklappenschloss mit Schließöse — Ersatz",
      "Heckklappe — Lackierung",
      "Karosserievermessung auf der Richtbank — erforderlich",
      "Fehlerspeicher auslesen vor der Reparatur",
    ],
    schadenbild: [
      "Klassischer Fall: Der i10 biegt in der Wasserwerkstraße rechts ab, hält für einen Radfahrer, und der Hintermann fährt drauf. Auf dem ersten Foto sieht der Wagen fast heil aus. Man sieht nur einen Riss quer durch die hintere Stoßfängerverkleidung. Die meisten denken da an einen neuen Stoßfänger und fertig.",
      "Ich habe trotzdem genauer hingeschaut. Die Verstärkung hinter dem Stoßfänger ist samt Haltern kaputt, der Parksensor in der Mitte saß genau im Anstoß. Das Heckabschlussblech, also das Blech zwischen Kofferraumboden und Stoßfänger, ist deutlich eingedrückt. Das sieht man erst, wenn man die Klappe aufmacht und von innen schaut. Dazu kommt das Heckklappenschloss mit Schließöse. Vor der Reparatur muss der Wagen auf die Richtbank, damit nichts Verzogenes übersehen wird.",
      "Die Lackmessung lag rundum zwischen 72 und 87 Mikrometern, also überall Originallack. Für einen Wagen mit gerade 19.000 Kilometern ist so ein Unfall beim späteren Verkauf ein echter Nachteil. Deshalb stehen 612 Euro Wertminderung im Gutachten. Ein alter Kratzer am Stoßfänger wäre bei der Reparatur gleich mit verschwunden, dafür habe ich 150 Euro abgezogen. Teuerster Posten ist übrigens nicht ein Ersatzteil, sondern der Lack mit 1.953,00 Euro.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "4.857,34 €" },
      { label: "Reparaturkosten brutto", wert: "5.780,23 €" },
      { label: "Merkantiler Minderwert", wert: "612,00 €" },
      { label: "Abzug Wertverbesserung", wert: "150,00 €" },
      { label: "Schadenhöhe netto", wert: "5.319,34 €" },
      { label: "Wiederbeschaffungswert", wert: "13.900,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "46 %" },
      { label: "Reparaturdauer", wert: "ca. 2 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe B)", wert: "27,00 €" },
    ],
    fazit:
      "Nach einem Auffahrunfall lohnt der Blick hinter den Stoßfänger, auch beim Kleinwagen. Und wer ein fast neues Auto fährt, sollte die Wertminderung nicht verschenken. Bei einem Kostenvoranschlag taucht sie gar nicht erst auf.",
    bilder: [
      { src: "/faelle/auffahrunfall-hyundai-i10-spandau-0.jpg", alt: "Blauer Hyundai i10 von hinten rechts nach Auffahrunfall in Spandau, Kennzeichen abgedeckt" },
      { src: "/faelle/auffahrunfall-hyundai-i10-spandau-1.jpg", alt: "Riss in der hinteren Stoßfängerverkleidung unterhalb der Heckklappe, Hyundai i10" },
      { src: "/faelle/auffahrunfall-hyundai-i10-spandau-4.jpg", alt: "Eingedrücktes Heckabschlussblech von innen bei geöffnetem Kofferraum, Hyundai i10" },
      { src: "/faelle/auffahrunfall-hyundai-i10-spandau-2.jpg", alt: "Einparksensor in der hinteren Stoßfängerverkleidung im Anstoßbereich, Hyundai i10" },
    ],
  },
  {
    slug: "achsschaden-mercedes-c-300-t-a10",
    seoTitel: "Achsschaden am Mercedes C 300 T – Gutachten-Fall",
    titel: "Zwei Drittel der Kosten stecken nicht im Blech",
    teaser:
      "Mercedes C 300 T d, auf der A10 hinten links gerammt: 24.944,41 Euro Reparaturkosten, davon nur 7.331,91 Euro für Teile. Der Rest ist Arbeit und Lack.",
    veroeffentlicht: "2026-10-14",
    quelle: "GA-2603-004",
    monat: "März 2026",
    ort: "Autobahn A10",
    fahrzeug: "Mercedes-Benz C 300 T d, Erstzulassung 2023, rund 81.000 km",
    unfallart: "Spurwechsel-Kollision hinten links",
    bauteile: [
      "Seitenwand hinten links — Ersatz, geklebt",
      "Tür hinten links mit Scharnieren und Halter — Ersatz",
      "Stoßfängerverkleidung hinten mit PDC-Sensor — Ersatz",
      "Radträger hinten links — Ersatz",
      "Radlager mit Achsflansch hinten links — Ersatz",
      "Spurstange, Federlenker, Sturz-, Zug- und Schubstrebe hinten links — Ersatz",
      "Stoßdämpfer und Hinterfedern, beide Seiten — Ersatz",
      "Felge hinten links — Ersatz",
      "Reifen hinten, beide Seiten — Ersatz",
      "Seitenschweller links — Ersatz",
      "Achsvermessung vor und nach der Reparatur, Karosserievermessung",
    ],
    schadenbild: [
      "Auf den Fotos sieht man eine tiefe Kratzspur über die hintere linke Tür, den Seitenschweller und die Seitenwand. Nach einem Spurwechsel auf der Autobahn ist das ein typisches Bild, und viele würden es für Lackarbeit halten. Tatsächlich ist die Seitenwand im Bereich des Kniestücks strukturell verformt, die Spaltmaße zu Tür und Stoßfänger stimmen nicht mehr, und die Tür ist verzogen, samt Scharnieren und Halterungen.",
      "Weniger auffällig ist das Fahrwerk. Das Hinterrad steht sichtbar schief. Der Radträger besteht aus Grauguss, und bei dieser Anstoßenergie lassen sich Mikrorisse nicht ausschließen. Das Gutachten setzt ihn deshalb zusammen mit allen radgeometrierelevanten Teilen an: Radlager mit Achsflansch, Spurstange, Federlenker, Sturz-, Zug- und Schubstrebe. Feder und Stoßdämpfer werden aus Sicherheitsgründen auf beiden Seiten getauscht. Vor und nach der Reparatur ist eine Achsvermessung nötig, dazu eine Karosserievermessung und das Auslesen des Fehlerspeichers.",
      "Wie sich die Kosten verteilen, zeigt die Kalkulation. Ersatzteile machen 7.331,91 Euro aus, Arbeitslöhne 12.882,10 Euro und die Lackierung 4.471,90 Euro. Die Karosseriearbeit allein summiert sich auf rund 30 Stunden. Mit 77 Prozent vom Wiederbeschaffungswert bleibt es ein Reparaturschaden. Wegen Vorschäden an der rechten Seitenwand und am vorderen Stoßfänger wurden vom Marktwert 700 Euro abgezogen, der Wiederbeschaffungswert liegt bei 36.200 Euro. Dazu kommt ein merkantiler Minderwert von 2.444,00 Euro. Das Gutachten empfiehlt eine Notreparatur, um die Fahrbereitschaft wiederherzustellen.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "24.944,41 €" },
      { label: "Reparaturkosten brutto", wert: "29.683,85 €" },
      { label: "Merkantiler Minderwert", wert: "2.444,00 €" },
      { label: "Schadenhöhe netto", wert: "27.388,41 €" },
      { label: "Schadenhöhe brutto", wert: "32.127,85 €" },
      { label: "Wiederbeschaffungswert", wert: "36.200,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "77 %" },
      { label: "Restwert inkl. MwSt.", wert: "26.130,00 €" },
      { label: "Reparaturdauer", wert: "ca. 9 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe J)", wert: "79,00 €" },
    ],
    fazit:
      "Wer nur auf die Teilepreise schaut, unterschätzt diesen Schaden um mehr als die Hälfte. Arbeitszeit, Lack und Achsbauteile machen den Unterschied.",
    bilder: [
      { src: "/faelle/achsschaden-mercedes-c-300-t-a10-1.jpg", alt: "Tiefe Kratzer und Verformung an der Tür hinten links des Mercedes C 300 T d" },
      { src: "/faelle/achsschaden-mercedes-c-300-t-a10-2.jpg", alt: "Eingedrückte Seitenwand am Radlauf hinten links mit Reifen, Mercedes C-Klasse T-Modell" },
      { src: "/faelle/achsschaden-mercedes-c-300-t-a10-3.jpg", alt: "Kratzspuren an Tür und Seitenschweller links, Mercedes C 300 T d" },
    ],
  },
  {
    slug: "totalschaden-audi-a3-prenzlauer-berg",
    seoTitel: "Totalschaden am Audi A3 in Prenzlauer Berg – Gutachten-Fall",
    titel: "Ein zehn Jahre alter A3 und 135 Prozent Reparaturkosten",
    teaser:
      "Audi A3 Limousine, rechte Seite aufgerissen: 15.257,94 Euro Reparaturkosten gegen 11.302,52 Euro Wiederbeschaffungswert. Warum aus 135 Prozent ein Totalschaden wird.",
    veroeffentlicht: "2026-10-08",
    quelle: "GA-2609-004",
    bezirkSlug: "kfz-sachverstaendiger-berlin-prenzlauer-berg",
    bezirk: "Prenzlauer Berg",
    monat: "September 2026",
    ort: "Lychener Straße, Prenzlauer Berg",
    fahrzeug: "Audi A3 Limousine S line, Erstzulassung 2016, rund 203.000 km",
    unfallart: "Seitlicher Anstoß rechts",
    bauteile: [
      "Kotflügel vorn rechts — Ersatz",
      "Tür vorn rechts — Ersatz",
      "Tür hinten rechts — Ersatz",
      "Stoßfängerverkleidung vorn rechts — Ersatz",
      "Scheinwerfer vorn rechts — Ersatz",
      "Felge vorn rechts und hinten rechts — Ersatz",
      "Reifen vorn und hinten, achsweise — Ersatz",
      "Querlenker vorn rechts — Ersatz (vorsorglich kalkuliert)",
      "Achsvermessung und Karosserievermessung — erforderlich",
    ],
    schadenbild: [
      "Die rechte Seite ist über die ganze Länge beschädigt: Kotflügel, beide Türen und der Stoßfänger sind deformiert, dejustiert und zerkratzt und werden erneuert, die Seitenwand hinten rechts am Kniestück wird instand gesetzt. Das Türschloss vorn rechts ist funktionsunfähig, der Scheinwerfer zerkratzt und komplett zu ersetzen. Schon das summiert sich.",
      "Dazu kommt, was am Rad passiert ist. Beide rechten Felgen sind verschrammt und werden ersetzt, der Reifen vorn rechts sitzt unmittelbar im Schadenbereich und muss aus Sicherheitsgründen runter. Weil Reifen achsweise getauscht werden, kommen die linken dazu. Und dann der Querlenker vorn rechts: Ein struktureller Schaden lässt sich bei dieser Anstoßintensität nicht ausschließen. Er steht deshalb vorsorglich in der Kalkulation, die endgültige Bestätigung gibt es erst bei der Zerlegung. Achs- und Karosserievermessung kommen vor der Reparatur.",
      "Zusammen ergibt das Reparaturkosten von 15.257,94 Euro netto gegen einen Wiederbeschaffungswert von 11.302,52 Euro netto, also 135 Prozent. Bei einem Fahrzeug von 2016 mit gut 200.000 Kilometern trägt sich diese Rechnung nicht mehr. Das Gutachten stuft den Fall als Totalschaden ein und empfiehlt die Reparatur mit Rücksicht auf Kosten, Reparaturrisiko, Nebenkosten und Restwerterlös nicht.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "15.257,94 €" },
      { label: "Reparaturkosten brutto", wert: "18.156,95 €" },
      { label: "Neu-für-alt-Abzug netto", wert: "−191,00 €" },
      { label: "Wiederbeschaffungswert brutto", wert: "13.450,00 €" },
      { label: "Wiederbeschaffungswert netto", wert: "11.302,52 €" },
      { label: "Restwert", wert: "5.011,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "135 %" },
      { label: "Reparaturdauer (wenn repariert)", wert: "ca. 4 Arbeitstage" },
    ],
    fazit:
      "Totalschaden. Für die Abrechnung zählen Wiederbeschaffungswert und Restwert, nicht die Reparaturkosten. Der Restwert von 5.011 Euro ist deshalb keine Kleinigkeit, sondern ein Posten, der den Auszahlungsbetrag mitbestimmt.",
    bilder: [
      { src: "/faelle/totalschaden-audi-a3-prenzlauer-berg-1.jpg", alt: "Verschrammte Speichen und Radnabenkappe der Felge vorn rechts am Audi A3" },
      { src: "/faelle/totalschaden-audi-a3-prenzlauer-berg-2.jpg", alt: "Abgeschürfte Felge vorn rechts mit Blick auf Bremsscheibe, Audi A3" },
      { src: "/faelle/totalschaden-audi-a3-prenzlauer-berg-3.jpg", alt: "Aufgeschürfte Reifenflanke und Felgenhorn am Audi A3, Nahaufnahme" },
      { src: "/faelle/totalschaden-audi-a3-prenzlauer-berg-4.jpg", alt: "Reifenflanke mit Schleifspuren neben der beschädigten Felge, Audi A3" },
    ],
  },
  {
    slug: "seitenwand-audi-s6-avant-kreuzberg",
    seoTitel: "Seitenwandschaden am Audi S6 in Kreuzberg – Gutachten-Fall",
    titel: "Eine Seitenwand, die alle vier Reifen kostet",
    teaser:
      "Audi S6 Avant, hinten rechts gerammt: 19.255,44 Euro netto Reparaturkosten, 1.157 Euro Wertminderung. Warum bei Allradantrieb auch die Reifen vorn mit auf die Rechnung kommen.",
    veroeffentlicht: "2026-10-08",
    quelle: "GA-2608-012",
    bezirkSlug: "kfz-sachverstaendiger-berlin-kreuzberg",
    bezirk: "Kreuzberg",
    monat: "August 2026",
    ort: "Zossener Straße, Kreuzberg",
    fahrzeug: "Audi S6 Avant 3.0 TDI quattro, Erstzulassung 2019, rund 116.000 km",
    unfallart: "Anstoß hinten rechts",
    bauteile: [
      "Seitenwand hinten rechts — Ersatz",
      "Stoßfängerverkleidung hinten rechts — Ersatz",
      "Tankklappe — Ersatz",
      "Heckleuchte hinten rechts — Ersatz",
      "PDC-Sensor hinten rechts — Ersatz",
      "Radhausschale hinten rechts — Ersatz",
      "Unterbodenverkleidung hinten rechts — Ersatz",
      "Rad-Reifen-Kombination hinten rechts — Ersatz",
      "Alle vier Reifen — Ersatz (Allradantrieb, Herstellervorgabe)",
      "Achsvermessung und Karosserievermessung — erforderlich",
    ],
    schadenbild: [
      "Die Seitenwand hinten rechts ist gerissen, verformt und verschoben, die Stoßfängerverkleidung großflächig zerschrammt, die Tankklappe verbogen. Das sieht man sofort, und es erklärt schon einen großen Teil der Rechnung. Dazu kommen Auspuffblende, Heckleuchte und Türgriff, die jeweils erneuert werden müssen.",
      "Nicht sichtbar sind die Folgeschäden in der Tiefe: Die Radhausschale ist innen gerissen, das Führungsteil des Stoßfängers verformt, die Unterbodenverkleidung beschädigt. Der PDC-Sensor hinten rechts sitzt direkt im Anstoßbereich, seine zuverlässige Funktion ist nicht mehr gewährleistet. Und die Rad-Reifen-Kombination hinten rechts ist stark beschädigt, die Felge abgeschürft. Beim quattro kommt eine Herstellervorgabe ins Spiel: Weicht die Profiltiefe an einer Achse um mehr als 3 mm von der anderen ab, sind wegen des Allradantriebs alle vier Reifen zu erneuern. Wegen der Anstoßintensität am Rad sind außerdem Achs- und Karosserievermessung erforderlich.",
      "Die Reparaturkosten liegen bei 64 Prozent des Wiederbeschaffungswerts, der Wagen ist also noch ein Reparaturschaden. Die Reparatur dauert voraussichtlich sieben Arbeitstage. Dazu kommt eine merkantile Wertminderung von 1.157 Euro, die auch eine fachgerechte Reparatur nicht beseitigt. Der Restwert wurde mit 15.590 Euro ermittelt, er zeigt, was das Fahrzeug unrepariert noch wert wäre.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "19.255,44 €" },
      { label: "Neu-für-alt-Abzug netto", wert: "−170,80 €" },
      { label: "Merkantiler Minderwert", wert: "1.157,00 €" },
      { label: "Schadenhöhe netto", wert: "20.241,64 €" },
      { label: "Schadenhöhe brutto", wert: "23.867,72 €" },
      { label: "Wiederbeschaffungswert", wert: "37.850,00 €" },
      { label: "Restwert", wert: "15.590,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "64 %" },
      { label: "Reparaturdauer", wert: "ca. 7 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe J)", wert: "79,00 €" },
    ],
    fazit:
      "Reparatur statt Totalschaden. Wer nur Seitenwand und Stoßfänger sieht, rechnet zu niedrig: Reifen, Sensorik und die Wertminderung machen den Unterschied.",
    bilder: [
      { src: "/faelle/seitenwand-audi-s6-avant-kreuzberg-1.jpg", alt: "Gerissene und verformte Seitenwand hinten rechts am Audi S6 Avant über dem Radlauf" },
      { src: "/faelle/seitenwand-audi-s6-avant-kreuzberg-2.jpg", alt: "Beschädigte Tankklappe mit Diesel- und AdBlue-Verschluss am Audi S6 Avant" },
      { src: "/faelle/seitenwand-audi-s6-avant-kreuzberg-3.jpg", alt: "Abgeschürfte Felge hinten rechts am Audi S6 Avant, Nahaufnahme" },
      { src: "/faelle/seitenwand-audi-s6-avant-kreuzberg-4.jpg", alt: "Hinterrad rechts mit Kratzspuren an Radlauf und Seitenwand, Audi S6 Avant" },
    ],
  },
  {
    slug: "achsschaden-tesla-model-y-mitte",
    weiterfuehrend: [
      { href: "/blog/elektroauto-unfall-hochvoltsystem", label: "Elektroauto nach dem Unfall: Hochvoltsystem prüfen" },
    ],
    seoTitel: "Achsschaden am Tesla Model Y in Mitte – Gutachten-Fall",
    titel: "Ein Kratzer an der Tür, ein Schaden an der Hinterachse",
    teaser:
      "Tesla Model Y, hinten rechts angefahren. Außen Kratzer und eine Radlaufverbreiterung, innen Querlenker, Achsschenkel und Spurstangenstrebe. Die Achsvermessung brachte es ans Licht.",
    veroeffentlicht: "2026-10-08",
    quelle: "GA-2609-026",
    bezirkSlug: "kfz-sachverstaendiger-berlin-mitte",
    bezirk: "Mitte",
    monat: "August 2026",
    ort: "Spandauer Straße, Mitte",
    fahrzeug: "Tesla Model Y, Erstzulassung 2023, rund 55.000 km",
    unfallart: "Anstoß hinten rechts",
    bauteile: [
      "Tür hinten rechts — Instandsetzung",
      "Seitenschwellerverkleidung rechts — Ersatz",
      "Radlaufverbreiterung hinten rechts — Ersatz",
      "Rad-Reifen-Kombination hinten rechts (Reifen und Felge) — Ersatz",
      "Reifen hinten links — Ersatz, achsweise",
      "Querlenker hinten unten rechts — Ersatz",
      "Achsschenkel mit Radlagergehäuse hinten rechts — Ersatz",
      "Spurstangenstrebe hinten rechts — Ersatz",
      "Achsvermessung — durchgeführt",
      "Hochvoltsystem — Prüfung auf verdeckte Schäden",
    ],
    schadenbild: [
      "Von außen sieht der Wagen nach einem Kratzer aus. Die Tür hinten rechts ist verschrammt und an mehreren Stellen verformt, die Seitenschwellerverkleidung beschädigt, die Radlaufverbreiterung beschädigt. Wer nur hinsieht, rechnet mit Lack und ein paar Kunststoffteilen. Im Gutachten steht deshalb zuerst die Tür zur Instandsetzung, daneben Ersatz für Schwellerverkleidung und Radlaufverbreiterung.",
      "Der eigentliche Befund kam aus der Achsvermessung. Wegen der Anstoßintensität in diesem Bereich wurde die Achse gemessen, und die Werte belegen eine beschädigte Achsgeometrie. Querlenker hinten unten, Achsschenkel mit Radlagergehäuse und Spurstangenstrebe auf der rechten Seite müssen deshalb erneuert werden. Es lässt sich nicht gewährleisten, dass diese Teile unbeschädigt sind, und an einer Achse nimmt man dieses Risiko nicht in Kauf. Reifen und Felge hinten rechts sind ebenfalls hin, der linke Reifen wird achsweise mitgetauscht.",
      "Beim Tesla kommt noch das Hochvoltsystem dazu. Ein Anstoß in dieser Gegend kann verdeckte Schäden daran nicht ausschließen, also sieht das Gutachten eine Prüfung vor und kalkuliert die Vorbereitung des Hochvolt-Arbeitsplatzes mit. Trotzdem bleibt der Fall mit 23 Prozent des Wiederbeschaffungswerts klar im Bereich der Reparatur. Zur Schadenhöhe gehört hier zusätzlich ein merkantiler Minderwert von 486 Euro, den die Reparatur nicht beseitigt.",
    ],
    ergebnis: [
      { label: "Reparaturkosten netto", wert: "6.040,34 €" },
      { label: "Reparaturkosten brutto", wert: "7.188,00 €" },
      { label: "Neu-für-alt-Abzug netto", wert: "−225,88 €" },
      { label: "Merkantiler Minderwert", wert: "486,00 €" },
      { label: "Schadenhöhe netto", wert: "6.300,46 €" },
      { label: "Schadenhöhe brutto", wert: "7.405,20 €" },
      { label: "Wiederbeschaffungswert", wert: "33.150,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "23 %" },
      { label: "Reparaturdauer", wert: "ca. 2 Arbeitstage" },
      { label: "Nutzungsausfall pro Tag (Gruppe G)", wert: "59,00 €" },
    ],
    fazit:
      "Ohne Achsvermessung wäre der Schaden bei Tür, Schwellerverkleidung und Radlauf stehen geblieben. Mit ihr kommen die Achsbauteile und die Wertminderung dazu, und der Schaden wird vollständig erfasst.",
    bilder: [
      { src: "/faelle/achsschaden-tesla-model-y-mitte-1.jpg", alt: "Beschädigte Seitenschwellerverkleidung und Radlaufverbreiterung hinten rechts am Tesla Model Y" },
      { src: "/faelle/achsschaden-tesla-model-y-mitte-2.jpg", alt: "Kratzspuren an Radlaufverbreiterung und Seitenwand hinten rechts, Tesla Model Y" },
      { src: "/faelle/achsschaden-tesla-model-y-mitte-3.jpg", alt: "Verformte Radlaufverbreiterung hinten rechts, Nahaufnahme" },
      { src: "/faelle/achsschaden-tesla-model-y-mitte-4.jpg", alt: "Schleifspuren im Lack oberhalb der Radlaufverbreiterung am Tesla Model Y" },
    ],
  },
  {
    slug: "totalschaden-vw-polo-karow",
    seoTitel: "Totalschaden am VW Polo in Karow – Gutachten-Fall",
    titel: "Eine Tür, die den Wagen zum Totalschaden macht",
    teaser:
      "Ein 24 Jahre alter VW Polo in Karow, angestoßen an der Fahrertür. 2.557 Euro Reparaturkosten gegen 1.700 Euro Fahrzeugwert — warum daraus ein wirtschaftlicher Totalschaden wird.",
    veroeffentlicht: "2026-06-30",
    quelle: "bezirksseite-pankow",
    bezirkSlug: "kfz-sachverstaendiger-berlin-pankow",
    bezirk: "Pankow",
    monat: "Juni 2026",
    ort: "Schwanebecker Chaussee, Karow",
    fahrzeug: "VW Polo, Erstzulassung 2002, rund 274.000 km",
    unfallart: "Anstoß an der Fahrertür",
    // Nur, was im Text des Falls belegt ist. Eine Lackposition wäre plausibel,
    // steht hier aber nicht, also kommt sie auch nicht rein.
    bauteile: [
      "Fahrertür — Ersatz statt Instandsetzung",
      "Zierleiste Fahrertür — Ersatz",
    ],
    schadenbild: [
      "Ein Fall aus dem Norden des Bezirks, dort wo die Schwanebecker Chaussee Richtung Brandenburg führt. Betroffen war die Fahrertür: stark verformt, mit einer tiefen Einkerbung. Ersatz statt Instandsetzung, weil eine Einkerbung dieser Tiefe sich nicht mehr fachgerecht ausbeulen lässt.",
      "Dazu die beschädigte Zierleiste. Unspektakulär, aber bei einem Fahrzeug dieses Alters ein Teil, das oft nicht mehr neu lieferbar ist und dann über Gebrauchtteile beschafft werden muss.",
      "Entscheidend war hier das Verhältnis: 2.557 Euro Reparaturkosten gegen 1.700 Euro Wiederbeschaffungswert, also ein Wiederherstellungsaufwand von 150 Prozent. Bei einem 24 Jahre alten Fahrzeug kippt eine einzelne Tür den ganzen Fall in den Totalschadenbereich.",
    ],
    ergebnis: [
      { label: "Reparaturkosten brutto", wert: "2.556,74 €" },
      { label: "Schadenhöhe brutto", wert: "2.437,74 €" },
      { label: "Wiederbeschaffungswert", wert: "1.700,00 €" },
      { label: "Restwert", wert: "40,00 €" },
      { label: "Wiederherstellungsaufwand zum Fahrzeugwert", wert: "150 %" },
      { label: "Reparaturdauer", wert: "2 Arbeitstage" },
    ],
    fazit:
      "Über der 130-Prozent-Grenze. Eine Reparatur auf Kosten der Gegenseite war damit nicht durchsetzbar, abgerechnet wurde über Wiederbeschaffungswert minus Restwert.",
    bilder: [
      { src: "/faelle/pankow-1.jpg", alt: "Grüner VW Polo auf einem Parkplatz in Karow, Kennzeichen abgedeckt" },
      { src: "/faelle/pankow-2.jpg", alt: "Verformung der Fahrertür mit Einkerbung unterhalb der Zierleiste" },
      { src: "/faelle/pankow-3.jpg", alt: "Fahrertür des VW Polo mit tiefer Einkerbung, Nahaufnahme" },
      { src: "/faelle/pankow-4.jpg", alt: "Schadensbereich an der Fahrertür über die Zierleiste hinweg" },
    ],
  },
];

/** Neueste zuerst. Reihenfolge im Archiv und in der Sitemap. */
export const faelleSortiert = [...faelle].sort((a, b) =>
  b.veroeffentlicht.localeCompare(a.veroeffentlicht),
);

export function fallBySlug(slug: string) {
  return faelle.find((f) => f.slug === slug);
}
