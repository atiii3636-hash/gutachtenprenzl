import { MetadataRoute } from "next";
import lastmodMap from "@/lib/lastmod.json";
import { faelleSortiert } from "@/lib/faelle";

// lastmod kommt aus lib/lastmod.json: je Seite das Datum ihres letzten Commits,
// erzeugt von scripts/gen-lastmod.mjs. Frueher stand hier `new Date()` zur
// Build-Zeit — dann trugen alle URLs denselben Zeitstempel und meldeten bei
// jedem Deploy "gerade eben geaendert". Google stellte daraufhin alles neu in
// die Crawl-Warteschlange (23 Seiten hingen am 21.08.2026 in "Gefunden — zurzeit
// nicht indexiert"). Echte Daten je Seite loesen genau das.
// Nach inhaltlichen Aenderungen: node scripts/gen-lastmod.mjs
const lastmod: Record<string, string> = lastmodMap;

// Ohne bekanntes Datum lieber kein lastmod als ein erfundenes.
function mod(path: string) {
  const d = lastmod[path === "" ? "/" : path];
  return d ? { lastModified: d } : {};
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gutachtenprenzl.de";

  const districtPages = [
    "/kfz-sachverstaendiger-berlin-mitte",
    "/kfz-sachverstaendiger-berlin-charlottenburg",
    "/kfz-sachverstaendiger-berlin-friedrichshain",
    "/kfz-sachverstaendiger-berlin-kreuzberg",
    "/kfz-sachverstaendiger-berlin-neukoelln",
    "/kfz-sachverstaendiger-berlin-schoeneberg",
    "/kfz-sachverstaendiger-berlin-tempelhof",
    "/kfz-sachverstaendiger-berlin-steglitz",
    "/kfz-sachverstaendiger-berlin-spandau",
    "/kfz-sachverstaendiger-berlin-reinickendorf",
    "/kfz-sachverstaendiger-berlin-marzahn",
    "/kfz-sachverstaendiger-berlin-koepenick",
    "/kfz-sachverstaendiger-berlin-pankow",
    "/kfz-sachverstaendiger-berlin-prenzlauer-berg",
    // Lichtenberg lief bis 21.08.2026 auf /kfz-gutachter-lichtenberg (301 steht).
    "/kfz-sachverstaendiger-berlin-lichtenberg",
    // Neu 21.08.2026: Bezirke mit Nachfrage in der Search Console, aber ohne Zielseite.
    "/kfz-sachverstaendiger-berlin-hellersdorf",
    "/kfz-sachverstaendiger-berlin-treptow",
    "/kfz-sachverstaendiger-berlin-schoeneweide",
    "/kfz-sachverstaendiger-berlin-zehlendorf",
    "/kfz-sachverstaendiger-berlin-weissensee",
    "/unfallgutachten-berlin",
    "/heckauffahrunfall-berlin",
    "/parkschaden-gutachten-berlin",
    "/totalschaden-gutachten-berlin",
    "/kosten-kfz-gutachten-berlin",
    "/eigener-gutachter-oder-versicherungsgutachter",
    "/nutzungsausfall-tabelle-berlin",
  ];

  const blogPages = [
    "/blog",
    "/blog/was-tun-nach-unfall-berlin",
    "/blog/zuverlaessigen-kfz-gutachter-finden",
    "/blog/achsvermessung-nach-unfall",
    "/blog/elektroauto-unfall-hochvoltsystem",
  ];

  // Seiten aus dem Redesign vom 20.08.2026. Bestehende URLs bleiben unverändert,
  // diese kommen zusätzlich dazu.
  const neueSeiten = [
    "/leistungen",
    "/wertgutachten",
    "/wertminderung",
    "/restwertermittlung",
    "/standorte",
    "/flotten-partner",
    "/partner-werden",
    "/ratgeber",
    "/130-prozent-regelung",
    "/fiktive-abrechnung",
    "/kurzgutachten-berlin",
  ];

  // Videoseite vom 25.09.2026: die YouTube-Shorts, eingebettet mit
  // VideoObject-Auszeichnung. Steht auch in der Sitemap, damit Google die
  // Sammlung findet und nicht nur die einzelnen Themenseiten.
  const videoSeiten = ["/videos"];

  // Ausbau 18.09.2026: Landingpage, zentrale FAQ, Fahrzeugklassen- und
  // Spezialgutachten-Seiten sowie die neuen Ratgeber-Artikel.
  const ausbau2026 = [
    "/kfz-gutachten-berlin",
    "/faq",
    "/motorradgutachten-berlin",
    "/wohnmobil-gutachten-berlin",
    "/lkw-gutachten-berlin",
    "/oldtimer-gutachten-berlin",
    "/leasinggutachten-berlin",
    "/kaskogutachten-berlin",
    "/beweissicherungsgutachten-berlin",
    "/versicherung-kuerzt-gutachten",
    "/vorschaden-altschaden-gutachten",
    "/werkstattbindung-versicherung",
    "/mietwagen-nach-unfall",
    "/bagatellschaden-grenze",
    "/wiederbeschaffungswert-berechnen",
    "/kostenvoranschlag-oder-gutachten",
    // Neu 06.12.2026: Ratgeber zu Kosten, Dauer und Ablauf.
    "/wer-zahlt-kfz-gutachter",
    "/wie-lange-dauert-unfallgutachten",
    "/ablauf-unfallbegutachtung-vor-ort",
  ];

  return [
    {
      url: baseUrl,
      ...mod("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/ueber-uns`,
      ...mod("/ueber-uns"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/qualifikationen`,
      ...mod("/qualifikationen"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kontakt`,
      ...mod("/kontakt"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...districtPages.map((path) => ({
      url: `${baseUrl}${path}`,
      ...mod(path),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...blogPages.map((path) => ({
      url: `${baseUrl}${path}`,
      ...mod(path),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...neueSeiten.map((path) => ({
      url: `${baseUrl}${path}`,
      ...mod(path),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...ausbau2026.map((path) => ({
      url: `${baseUrl}${path}`,
      ...mod(path),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),

    ...videoSeiten.map((path) => ({
      url: `${baseUrl}${path}`,
      ...mod(path),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    // Fallarchiv: waechst woechentlich, deshalb aus lib/faelle.ts statt von Hand.
    // lastmod ist hier das Veroeffentlichungsdatum des Falls — ein echtes Datum,
    // das sich nach dem Eintrag nicht mehr aendert, also kein erneutes Crawling
    // ausloest (siehe Kommentar oben zu lastmod).
    {
      url: `${baseUrl}/faelle`,
      ...(faelleSortiert[0] ? { lastModified: faelleSortiert[0].veroeffentlicht } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...faelleSortiert.map((f) => ({
      url: `${baseUrl}/faelle/${f.slug}`,
      lastModified: f.veroeffentlicht,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/impressum`,
      ...mod("/impressum"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/datenschutz`,
      ...mod("/datenschutz"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
