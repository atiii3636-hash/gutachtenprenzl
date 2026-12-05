// Single Source of Truth für die FAQ der Startseite.
// Wird verwendet von:
//   - components/neu/faq-neu.tsx (sichtbare FAQ auf der Startseite)
//   - app/page.tsx (JSON-LD FAQPage-Schema)
//
// WICHTIG: Sichtbare FAQ und Schema-FAQ müssen exakt übereinstimmen, sonst
// wertet Google die Strukturdaten ab. Beides kommt aus dieser Liste.
//
// Stand 05.12.2026: Fragen neu ausgewählt nach dem, was Google unter
// „Ähnliche Fragen“ und in der Autovervollständigung für „Kfz Gutachter Berlin“,
// „Kfz Gutachten Prenzlauer Berg“, „Gutachter nach Unfall“ usw. zeigt.
// Antworten in der Ich-Form von Atakan Arslan, ohne Suchbegriff-Wiederholungen.
// Die Kategorie-Tabs in faq-neu.tsx leiten sich aus Stichwörtern der Frage ab
// (kostet/zahlt → KOSTEN, nähe/prenzlauer/wochenende → VOR-ORT,
// versicherung → VERSICHERUNG, sonst ABLAUF).

export type Faq = {
  q: string;
  a: string;
};

export const faqs: Faq[] = [
  {
    q: "Was kostet ein Kfz-Gutachten in Berlin?",
    a: "Wenn Sie den Unfall nicht verschuldet haben, in der Regel nichts. Mein Honorar gehört dann zum Schaden, und den muss die Haftpflichtversicherung des Verursachers ersetzen. Ich rechne direkt mit ihr ab, Sie gehen nicht in Vorkasse. Anders sieht es aus, wenn Sie selbst schuld sind oder das Gutachten privat brauchen, etwa als Wertgutachten. Dann zahlen Sie es selbst, je nach Schadenhöhe ungefähr 250 bis 1.250 €. Den genauen Preis sage ich Ihnen vorher am Telefon, nicht erst mit der Rechnung.",
  },
  {
    q: "Wer zahlt den Gutachter bei Teilschuld?",
    a: "Bei einer Teilschuld wird alles nach der Haftungsquote geteilt, auch mein Honorar. Haftet der Unfallgegner zu 70 Prozent, zahlt seine Versicherung 70 Prozent der Gutachterkosten, den Rest tragen Sie. Das sage ich jedem vorher ganz offen, denn bei kleinen Schäden mit unklarer Schuldfrage lohnt sich ein volles Gutachten manchmal nicht. Dann bespreche ich lieber mit Ihnen, ob ein Kurzgutachten reicht.",
  },
  {
    q: "Wer zahlt den Gutachter, wenn die Versicherung nicht zahlt?",
    a: "Das muss man ehrlich sagen: Den Auftrag erteilen Sie, nicht die Versicherung. Zahlt die Versicherung gar nicht oder kürzt sie das Honorar, bleibt der Betrag rechtlich erst einmal beim Auftraggeber. In der Praxis passiert das bei klarer Haftung selten. Wenn eine Versicherung trotzdem kürzt, schreibe ich eine Stellungnahme. Reicht das nicht, ist es Zeit für einen Anwalt für Verkehrsrecht, dessen Kosten bei unverschuldetem Unfall ebenfalls der Verursacher trägt.",
  },
  {
    q: "Was ist besser: Gutachter oder Kostenvoranschlag von der Werkstatt?",
    a: "Ein Kostenvoranschlag sagt nur, was die Reparatur kostet. Er enthält keine Wertminderung, keinen Wiederbeschaffungswert und keine Aussage zum Nutzungsausfall. Genau diese Posten fehlen später in der Abrechnung, und niemand fordert sie für Sie ein. Bei kleinen Schäden unter rund 750 € ist der Kostenvoranschlag trotzdem richtig, weil die Versicherung dort kein Gutachten bezahlen muss. Darüber würde ich immer zum Gutachten raten.",
  },
  {
    q: "Wann lohnt sich ein Gutachter nach einem Unfall und wann nicht?",
    a: "Er lohnt sich fast immer, wenn Sie unschuldig sind und der Schaden über der Bagatellgrenze von rund 750 € liegt. Ob das so ist, sieht man von außen oft nicht: Hinter einer kleinen Delle am Stoßfänger sitzen häufig gebrochene Halter oder ein verschobener Parksensor. Nicht lohnen tut er sich bei einem reinen Kratzer, bei dem die Reparatur klar unter der Grenze bleibt, oder bei einem selbst verschuldeten Schaden ohne Vollkasko. Schicken Sie mir im Zweifel ein paar Fotos per WhatsApp, dann sage ich es Ihnen kostenlos.",
  },
  {
    q: "Kann ich meinen Gutachter nach dem Unfall selbst aussuchen?",
    a: "Ja. Als Geschädigter haben Sie die freie Wahl, das hat der Bundesgerichtshof mehrfach bestätigt. Die gegnerische Versicherung darf Ihnen einen Gutachter empfehlen, aber nicht vorschreiben. Sie müssen ihn auch nicht ins Auto lassen, bevor Ihr eigenes Gutachten fertig ist. Melden Sie der Versicherung einfach, dass ein unabhängiges Gutachten in Auftrag gegeben ist.",
  },
  {
    q: "Darf die Versicherung einen eigenen Gutachter schicken?",
    a: "Schicken darf sie ihn, Sie müssen ihn aber nicht akzeptieren. Der Gutachter der Versicherung wird von der Versicherung bezahlt, und die möchte möglichst wenig auszahlen. Das ist kein Vorwurf, sondern einfach ihre Rolle. Meine Rolle ist die andere: Ich arbeite für Sie. Wenn der Versicherungsgutachter schon da war, ist das kein Problem. Ein eigenes Gutachten können Sie trotzdem jederzeit beauftragen, solange das Auto noch nicht repariert ist.",
  },
  {
    q: "Wie lange habe ich nach einem Unfall Zeit für ein Gutachten?",
    a: "Eine feste Frist gibt es nicht, aber warten sollten Sie trotzdem nicht. Der Schaden muss im Originalzustand begutachtet werden, also bevor etwas repariert, poliert oder weggeworfen wird. Je länger das Auto im Alltag weiterfährt, desto leichter behauptet die Versicherung, ein Kratzer sei später dazugekommen. Ich empfehle, mich in den ersten Tagen nach dem Unfall anzurufen. Meistens kann ich noch am selben oder am nächsten Tag vorbeikommen.",
  },
  {
    q: "Wie lange dauert ein Kfz-Gutachten?",
    a: "Die Besichtigung selbst dauert meist 30 bis 60 Minuten. Ich fotografiere jeden Schaden, messe nach, wo es nötig ist, und schaue auch unter die Verkleidungen, soweit das ohne Werkstatt geht. Das fertige Gutachten bekommen Sie in der Regel innerhalb von 24 Stunden nach dem Termin als PDF. Wenn Ersatzteilpreise beim Hersteller erst angefragt werden müssen, kann es einen Tag länger dauern. Das sage ich Ihnen dann direkt.",
  },
  {
    q: "Wie lange dauert es nach dem Gutachten, bis die Versicherung zahlt?",
    a: "Die Versicherung darf den Schaden prüfen. Üblich und von Gerichten akzeptiert sind dafür etwa vier bis sechs Wochen ab dem Zeitpunkt, an dem alle Unterlagen vorliegen. Viele zahlen schneller, manche lassen sich bewusst Zeit. Ich schicke das Gutachten direkt an die Versicherung, damit die Frist so früh wie möglich beginnt. Wenn nach der Frist nichts passiert, hilft meist ein Anwalt für Verkehrsrecht, und auch der kostet Sie bei unverschuldetem Unfall nichts.",
  },
  {
    q: "Was steht in einem Kfz-Gutachten?",
    a: "Im Gutachten stehen der Schadenhergang, eine vollständige Fotodokumentation und die Reparaturkosten mit Ersatzteilen, Arbeitszeit und Lack. Dazu kommen die Wertminderung, die Reparaturdauer und der Nutzungsausfall pro Tag. Bei schweren Schäden ermittle ich außerdem den Wiederbeschaffungswert und den Restwert, damit klar ist, ob ein Totalschaden vorliegt. Das alles muss nachvollziehbar sein, damit die Versicherung es nicht einfach wegdiskutieren kann.",
  },
  {
    q: "Sind Kfz-Gutachter und Kfz-Sachverständiger das Gleiche?",
    a: "Im Alltag ja, beide Wörter meinen dasselbe. Keiner der beiden Begriffe ist gesetzlich geschützt, deshalb lohnt sich ein Blick auf die Qualifikation. Geschützt ist nur der öffentlich bestellte und vereidigte Sachverständige, den die IHK bestellt. Ich bin vom TÜV Rheinland als Kfz-Sachverständiger zertifiziert, die Zertifikat-ID 0217466029 können Sie selbst nachprüfen. Dazu habe ich einen Master in Fahrzeugtechnik von der TU Berlin, und seit der Gründung 2023 habe ich über 1.000 Gutachten erstellt.",
  },
  {
    q: "Welche Unterlagen brauche ich für ein Kfz-Gutachten?",
    a: "Für den Termin reicht der Fahrzeugschein, also die Zulassungsbescheinigung Teil I. Hilfreich sind außerdem die Daten des Unfallgegners mit Kennzeichen und Versicherung, eine Vorgangsnummer der Polizei, falls sie da war, und Fotos von der Unfallstelle. Wenn Ihnen etwas davon fehlt, ist das kein Grund, den Termin zu verschieben. Die Versicherung des Gegners lässt sich meist auch über das Kennzeichen ermitteln.",
  },
  {
    q: "Darf ich mit dem beschädigten Auto weiterfahren oder es schon reparieren lassen?",
    a: "Weiterfahren dürfen Sie, solange das Auto verkehrssicher ist. Bei kaputten Lichtern, Spiegeln oder wenn etwas schleift, lassen Sie es bitte stehen, dann komme ich zu Ihnen. Mit der Reparatur warten Sie bitte, bis ich den Schaden aufgenommen habe. Was einmal repariert ist, kann niemand mehr nachweisen, und genau dann fehlen später Posten in der Abrechnung.",
  },
  {
    q: "Was ist der Unterschied zwischen Schadengutachten und Wertgutachten?",
    a: "Ein Schadengutachten brauchen Sie nach einem Unfall. Es zeigt, was kaputt ist, was die Reparatur kostet und was Ihnen darüber hinaus zusteht. Ein Wertgutachten hat mit einem Unfall nichts zu tun. Es hält fest, was ein Fahrzeug heute wert ist, zum Beispiel vor einem Verkauf, für eine Erbschaft, bei einem Oldtimer oder wenn die Versicherung einen Nachweis verlangt. Beides erstelle ich, das Wertgutachten zahlen Sie allerdings selbst.",
  },
  {
    q: "Wo finde ich einen Kfz-Gutachter in Prenzlauer Berg?",
    a: "Mein Büro ist in der Prenzlauer Allee 88, 10405 Berlin, ein paar Minuten vom S-Bahnhof Prenzlauer Allee. Ein zweites Büro habe ich in der Brückenstraße 6 in Schöneweide. Zu mir ins Büro müssen Sie aber nicht kommen: Meistens fahre ich zu Ihnen, nach Hause, zur Werkstatt oder zum Arbeitsplatz. Einen Termin machen Sie am einfachsten telefonisch unter 0155 60003661 oder per WhatsApp.",
  },
  {
    q: "Kommen Sie auch in meine Nähe, wenn ich nicht in Pankow wohne?",
    a: "Ja, ich bin in ganz Berlin unterwegs und auch im angrenzenden Brandenburg. Pankow mit Prenzlauer Berg und Weißensee ist mein Heimatbezirk, dort bin ich am schnellsten. In die anderen Bezirke fahre ich genauso, von Spandau bis Köpenick. Das Auto muss dafür nicht fahrbereit sein und auch nicht abgeschleppt werden. Ich komme dahin, wo es steht.",
  },
  {
    q: "Erreiche ich Sie auch abends oder am Wochenende?",
    a: "Ja. Unfälle passieren nicht nur zu Bürozeiten, deshalb bin ich auch abends, samstags und sonntags erreichbar. Wenn ich gerade bei einer Besichtigung bin, rufe ich zurück oder antworte auf WhatsApp. Termine am Wochenende sind ebenfalls möglich. Gerade nach einem Unfall am Freitagabend ist das praktisch, weil Sie dann nicht bis Montag mit dem kaputten Auto warten müssen.",
  },
  {
    q: "Was kostet ein Gutachten nach einem Parkschaden oder bei Fahrerflucht?",
    a: "Ist der Verursacher bekannt, zum Beispiel weil er einen Zettel hinterlassen hat oder die Polizei ihn ermittelt, zahlt seine Haftpflichtversicherung das Gutachten wie bei jedem anderen Unfall. Bleibt er unbekannt, springt meist nur Ihre Vollkasko ein, die Teilkasko in der Regel nicht. Dann zählt Ihre Selbstbeteiligung, und ob sich ein Gutachten rechnet, klären wir vorher gemeinsam. Zeigen Sie eine Fahrerflucht auf jeden Fall bei der Polizei an.",
  },
  {
    q: "Wie läuft die Bewertung bei einem Totalschaden ab?",
    a: "Ich ermittle drei Werte: was Ihr Auto vor dem Unfall wert war (Wiederbeschaffungswert), was es im beschädigten Zustand noch bringt (Restwert) und was die Reparatur kosten würde. Liegen die Reparaturkosten über dem Wiederbeschaffungswert, spricht man von einem wirtschaftlichen Totalschaden. Bis 130 Prozent kann sich eine Reparatur trotzdem lohnen, wenn Sie das Auto behalten möchten. Verkaufen Sie das Fahrzeug bitte nicht, bevor das Gutachten da ist.",
  },
];
