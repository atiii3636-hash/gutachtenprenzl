import Image from "next/image";

/* Hero: unter dem Google-Balken links das ProvenExpert-Siegel, rechts das
   TÜV-Rheinland-Prüfzeichen als ganzes Bild. Zusammen so breit wie der Google-Balken. */

const PE_URL =
  "https://www.provenexpert.com/kfz-gutachten-prenzl/?utm_source=Widget&utm_medium=Widget&utm_campaign=Widget";

export default function SiegelHero() {
  const hoehe = "h-[76px] sm:h-[88px]";
  const rahmen = "shrink-0 rounded-md overflow-hidden bg-white shadow-sm shadow-black/15 ring-1 ring-black/5";
  return (
    <div className="mb-12 lg:mb-0 flex items-center justify-center gap-3">
      <a
        href={PE_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Kundenbewertungen & Erfahrungen zu Kfz Gutachten Prenzl. Mehr Infos anzeigen."
        className={`${hoehe} aspect-square ${rahmen} transition-transform hover:-translate-y-0.5`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- eigene Route, Bild ändert sich stündlich */}
        <img
          src="/siegel/provenexpert"
          alt="Erfahrungen & Bewertungen zu Kfz Gutachten Prenzl"
          width={180}
          height={180}
          className="h-full w-full"
          loading="lazy"
        />
      </a>
      <span className={`${hoehe} ${rahmen}`} title="TÜV Rheinland Prüfzeichen ID 0217466029, gültig bis 18.12.2028">
        <Image
          src="/tuev-zertifikat.png"
          alt="TÜV Rheinland zertifiziert, Prüfzeichen ID 0217466029, gültig bis 18.12.2028"
          width={600}
          height={221}
          className="h-full w-auto"
        />
      </span>
    </div>
  );
}
