import type { Metadata, Viewport } from "next";
import { Karla, Plus_Jakarta_Sans } from "next/font/google";
import GoogleTags from "@/components/google-tags";
import "./globals.css";
import CookieBanner from "@/components/cookie-banner";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import ConversionTracking from "@/components/conversion-tracking";
import OpenAIPixel from "@/components/openai-pixel";
import ScrollReveal from "@/components/scroll-reveal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  // Statusleiste und Browserleisten auf dem Handy in der Seitenfarbe statt durchscheinend
  themeColor: "#f8f6f3",
};

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-saira",
  weight: ["500", "600", "700", "800"],
});

const siteUrl = "https://gutachtenprenzl.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Unfallgutachten Berlin – in 24 Std., bei Fremdverschulden meist 0 €",
    template: "%s | Kfz Gutachten Prenzl",
  },
  description:
    "Unfall gehabt? Gutachten in 24h, bei Fremdverschulden trägt meist die Gegenseite die Kosten. Sachverständiger TÜV-zertifiziert, alle Berliner Bezirke. ☎ 0155 60003661",
  keywords: [
    "Kfz Sachverständiger Berlin",
    "Unfallgutachten Berlin",
    "Kfz Gutachter Berlin",
    "Kfz Sachverständiger Prenzlauer Berg",
    "TÜV zertifizierter Sachverständiger Berlin",
    "Gutachter nach Unfall Berlin",
    "Schadengutachten Berlin",
    "Kfz Gutachten Berlin",
    "Unfallschaden Gutachten Berlin",
    "Sachverständiger Haftpflichtschaden Berlin",
    "Gutachten Prenzl",
  ],
  authors: [{ name: "Kfz Gutachten Prenzl", url: siteUrl }],
  creator: "Kfz Gutachten Prenzl",
  publisher: "Kfz Gutachten Prenzl",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "Kfz Gutachten Prenzl",
    title: "Unfallgutachten Berlin – in 24 Std., bei Fremdverschulden meist 0 €",
    description:
      "Unfall gehabt? Gutachten in 24h, bei Fremdverschulden trägt meist die Gegenseite die Kosten. Sachverständiger TÜV-zertifiziert, alle Berliner Bezirke.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kfz Gutachten Prenzl – Kfz Sachverständiger Berlin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unfallgutachten Berlin – in 24 Std., bei Fremdverschulden meist 0 €",
    description:
      "Unfall gehabt? Gutachten in 24h, bei Fremdverschulden trägt meist die Gegenseite die Kosten. Sachverständiger TÜV-zertifiziert.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // WebSite-Knoten (GEO-Audit 06.12.2026): nennt die Marke für die ganze Domain
    // und verweist auf das LocalBusiness als Herausgeber.
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Kfz Gutachten Prenzl",
      alternateName: "Gutachten Prenzl",
      inLanguage: "de-DE",
      publisher: { "@id": siteUrl },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Atakan Arslan",
      alternateName: "Atakan Arslan – Kfz Gutachten Prenzl",
      jobTitle: "TÜV Rheinland zertifizierter Kfz Sachverständiger",
      description:
        "TÜV Rheinland zertifizierter Kfz Sachverständiger in Berlin. Spezialisiert auf Unfallgutachten, Schadensregulierung und Fahrzeugbewertung. Tätig in allen Berliner Bezirken.",
      url: `${siteUrl}/ueber-uns`,
      telephone: "+4915560003661",
      email: "info@gutachtenprenzl.de",
      worksFor: { "@id": siteUrl },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Technische Universität Berlin" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Prenzlauer Allee 88",
        addressLocality: "Berlin",
        postalCode: "10405",
        addressCountry: "DE",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Master Fahrzeugtechnik",
          credentialCategory: "degree",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "Technische Universität Berlin",
            url: "https://www.tu.berlin",
          },
        },
        {
        "@type": "EducationalOccupationalCredential",
        name: "TÜV Rheinland Zertifikat Kfz Sachverständiger",
        credentialCategory: "certification",
        recognizedBy: {
          "@type": "Organization",
          name: "TÜV Rheinland",
          url: "https://www.tuv.com",
        },
        identifier: "0217466029",
        validUntil: "2028-12-18",
        },
      ],
      knowsAbout: [
        "Unfallgutachten",
        "Kfz-Schadensregulierung",
        "Fahrzeugbewertung",
        "Haftpflichtschäden",
        "Totalschadenbewertung",
        "Parkschaden",
        "Versicherungsrecht Kfz",
      ],
      sameAs: [
        // LinkedIn-Profil von Atakan (vom Inhaber bestätigt 06.12.2026).
        "https://de.linkedin.com/in/atakan-arslan-579697192",
        "https://www.instagram.com/gutachtenprenzl/",
        "https://www.tiktok.com/@gutachtenprenzl",
        "https://www.youtube.com/@gutachtenprenzl",
        "https://www.google.com/maps/place/?q=place_id:ChIJ6WBvNC7A_yQR59KBPvyK9UY",
      ],
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      foundingDate: "2023",
      "@id": siteUrl,
      // Muss exakt dem Google-Business-Profile-Namen entsprechen, damit Google
      // Website und Maps-Eintrag derselben Entität zuordnet.
      name: "Kfz Gutachten Prenzl",
      alternateName: "Gutachten Prenzl",
      description:
        "TÜV-zertifizierter Kfz Sachverständiger in Berlin. Unfallgutachten in 24 Stunden, in der Regel kostenlos bei unverschuldetem Unfall. Alle Berliner Bezirke.",
      url: siteUrl,
      telephone: "+4915560003661",
      email: "info@gutachtenprenzl.de",
      // Entity-Verknüpfung: KI-Systeme sollen "Gutachten Prenzl" und
      // "Atakan Arslan" als dieselbe Einheit erkennen.
      founder: { "@id": `${siteUrl}/#person` },
      employee: { "@id": `${siteUrl}/#person` },
      knowsLanguage: ["de", "tr", "en"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+4915560003661",
        contactType: "Customer Service",
        availableLanguage: ["German"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      },
      image: `${siteUrl}/logos/logo-full.png`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logos/logo-512.png`,
        width: 512,
        height: 512,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Prenzlauer Allee 88",
        addressLocality: "Berlin",
        addressRegion: "Berlin",
        postalCode: "10405",
        addressCountry: "DE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 52.5376,
        longitude: 13.4155,
      },
      hasMap:
        "https://www.google.com/maps/place/?q=place_id:ChIJ6WBvNC7A_yQR59KBPvyK9UY",
      vatID: "DE815908789",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday","Tuesday","Wednesday","Thursday",
          "Friday","Saturday","Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      priceRange: "In der Regel kostenlos bei Fremdverschulden",
      currenciesAccepted: "EUR",
      paymentAccepted: "Rechnung, Überweisung",
      areaServed: [
        { "@type": "City", name: "Berlin" },
        // Das Büro liegt im Bezirk Pankow (Ortsteil Prenzlauer Berg).
        { "@type": "AdministrativeArea", name: "Bezirk Pankow" },
        { "@type": "AdministrativeArea", name: "Prenzlauer Berg" },
        { "@type": "AdministrativeArea", name: "Brandenburg" },
      ],
      // Nur Profile, die geprüft live sind und dem Büro gehören (06.12.2026).
      sameAs: [
        "https://www.google.com/maps/place/?q=place_id:ChIJ6WBvNC7A_yQR59KBPvyK9UY",
        "https://www.instagram.com/gutachtenprenzl/",
        "https://www.tiktok.com/@gutachtenprenzl",
        "https://www.youtube.com/@gutachtenprenzl",
        "https://www.provenexpert.com/kfz-gutachten-prenzl/",
        "https://de.trustpilot.com/review/gutachtenprenzl.de",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Kfz Gutachten Leistungen Berlin",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Unfallgutachten Berlin", url: `${siteUrl}/unfallgutachten-berlin` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Heckauffahrunfall Gutachten Berlin", url: `${siteUrl}/heckauffahrunfall-berlin` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Parkschaden Gutachten Berlin", url: `${siteUrl}/parkschaden-gutachten-berlin` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Totalschaden Gutachten Berlin", url: `${siteUrl}/totalschaden-gutachten-berlin` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Schadensregulierung Berlin" } },
          // Ergänzt 06.12.2026: Wert- und Kurzgutachten fehlten im Katalog.
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wertgutachten und Fahrzeugbewertung Berlin", url: `${siteUrl}/wertgutachten` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wertminderung berechnen", url: `${siteUrl}/wertminderung` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kurzgutachten Berlin", url: `${siteUrl}/kurzgutachten-berlin` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Restwertermittlung", url: `${siteUrl}/restwertermittlung` } },
        ],
      },
      // Bewusst kein aggregateRating und kein review: Google spielt für selbst
      // ausgezeichnete LocalBusiness-Bewertungen keine Sterne aus, und Bewertungen
      // von Google ins eigene Markup zu übernehmen widerspricht den Richtlinien.
      // Die fest eingetragene Bewertungszahl veraltet außerdem. (SEO-Auftrag
      // 03.11.2026, A8; der Block vom 20.09.2026 ist damit zurückgenommen.)
      // Die sichtbaren Bewertungsabschnitte auf den Seiten bleiben unverändert.
    },
    // Zweites Büro. Eigener Knoten mit eigener @id, der Hauptknoten bleibt
    // unverändert. Daten wie im Google-Profil "KFZ Gutachten Schöneweide".
    // Bewusst ohne geo (Koordinaten liegen nicht belegt vor), ohne
    // openingHoursSpecification (für dieses Büro nirgends belegt), ohne
    // aggregateRating und review.
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      foundingDate: "2023",
      "@id": `${siteUrl}/#standort-schoeneweide`,
      name: "Kfz Gutachten Prenzl",
      url: `${siteUrl}/kfz-sachverstaendiger-berlin-schoeneweide`,
      telephone: "+4915560003661",
      email: "info@gutachtenprenzl.de",
      image: `${siteUrl}/logos/logo-full.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Brückenstraße 6",
        addressLocality: "Berlin",
        addressRegion: "Berlin",
        postalCode: "12439",
        addressCountry: "DE",
      },
      hasMap:
        "https://www.google.com/maps/search/?api=1&query=Br%C3%BCckenstra%C3%9Fe%206%2C%2012439%20Berlin",
      branchOf: { "@id": siteUrl },
      parentOrganization: { "@id": siteUrl },
      areaServed: [
        "Niederschöneweide",
        "Oberschöneweide",
        "Johannisthal",
        "Adlershof",
      ].map((name) => ({ "@type": "AdministrativeArea", name })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        {/* Google Consent Mode v2 – MUSS als erstes Skript laufen, vor GTM & gtag.
            Standard: alle Marketing-/Analyse-Signale verweigert bis zur aktiven Einwilligung.
            Bereits erteilte Einwilligung (wiederkehrende Besucher) wird sofort angewandt. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${karla.variable} ${jakarta.variable} font-sans antialiased noise`}>
        {children}
        <FloatingWhatsApp />
        <ConversionTracking />
        <CookieBanner />
        <GoogleTags />
        <OpenAIPixel />
        {/* Einblenden der [data-reveal]-Elemente. Als Client-Komponente, weil sie
            bei jedem Seitenwechsel neu greifen muss: Next.js wechselt Seiten ohne
            Neuladen, ein einmalig laufendes Skript würde Folgeseiten unsichtbar lassen. */}
        <ScrollReveal />
      </body>
    </html>
  );
}
