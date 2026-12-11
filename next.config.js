/** @type {import('next').NextConfig} */
const nextConfig = {
  // Bilder: AVIF + WebP automatisch, bessere Komprimierung
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000, // 1 Jahr Cache für optimierte Bilder
    deviceSizes: [390, 640, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 128, 256],
  },

  // HTTP-Caching-Header für statische Assets
  // Nur in Produktion — im Dev-Modus würden die immutable-Header alte JS-Chunks
  // im Browser einfrieren (Hydration-Crashes, unsichtbare Änderungen).
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        // Sicherheits-Header für alle Seiten (HSTS setzt Vercel selbst). Die Seite nutzt
        // weder Kamera noch Mikrofon, Standort oder Zahlungs-API, deshalb sind sie gesperrt.
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      {
        source: '/(.*\\.(?:jpg|jpeg|png|gif|svg|ico|webp|avif))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(.*\\.(?:js|css|woff|woff2|ttf|otf))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // Kompression aktivieren
  compress: true,

  // Prüfungstrainer als statische Seite unter /trainer (public/trainer/index.html)
  async rewrites() {
    return [{ source: '/trainer', destination: '/trainer/index.html' }];
  },

  // 301-Weiterleitungen für alte URLs (von Google noch gecrawlt → 404)
  // Next.js entfernt nachgestellte Slashes automatisch, daher genügt die Variante ohne Slash.
  async redirects() {
    return [
      // Kurzlink für Bewertungsanfragen (WhatsApp, Rechnung, QR-Code). Temporär statt 301,
      // damit Browser das Ziel nicht cachen, falls Google den Bewertungslink einmal ändert.
      // Seite zusammengelegt: Inhalt lebt auf der Startseite und /ueber-uns.
      { source: '/kfz-sachverstaendiger-berlin', destination: '/', permanent: true },
      // Hauptseite fürs Unfallgutachten ist /unfallgutachten-berlin (Sichtbarkeits-Check 12/2026)
      { source: '/schadengutachten', destination: '/unfallgutachten-berlin', permanent: true },
      {
        source: '/bewerten',
        destination: 'https://g.page/r/CefSgT78ivVGEAE/review',
        permanent: false,
      },
      // --- SEO-Auftrag 03.11.2026, A9: altes URL-Muster /kfz-gutachter-<bezirk> ---
      // Eine Regel für alle Bezirke, für die es eine Seite gibt. Next.js entfernt
      // nachgestellte Slashes selbst, ein Slash am Ende landet also auf derselben
      // Regel. Unbekannte Slugs (z. B. /kfz-gutachter-berlin, /kfz-gutachter-xyz)
      // greifen hier nicht und liefern weiter 404 bzw. ihre eigene Regel unten.
      // Neuer Bezirk in lib/bezirk-content.ts: Slug hier ergänzen.
      {
        source:
          '/kfz-gutachter-:bezirk(mitte|charlottenburg|friedrichshain|kreuzberg|neukoelln|schoeneberg|tempelhof|steglitz|spandau|reinickendorf|marzahn|koepenick|pankow|lichtenberg|hellersdorf|treptow|schoeneweide|zehlendorf|weissensee)',
        destination: '/kfz-sachverstaendiger-berlin-:bezirk',
        permanent: true,
      },
      // Prenzlauer Berg liegt seit 11.12.2026 unter der kurzen Adresse (Wunsch von Atakan).
      {
        source: '/kfz-sachverstaendiger-berlin-prenzlauer-berg',
        destination: '/kfz-gutachter-prenzlauer-berg',
        permanent: true,
      },
      // Sonderfall: Treptow-Köpenick hat keine eigene Seite, die Nachfrage liegt
      // bei Köpenick (beide URLs waren am 02.08.2026 noch im Index und lieferten 404).
      {
        source: '/kfz-gutachter-treptow-koepenick',
        destination: '/kfz-sachverstaendiger-berlin-koepenick',
        permanent: true,
      },
      // --- SEO-Auftrag 03.11.2026, A2: doppelte Themen zusammengelegt ---
      // Inhalte sind in die Zielseiten eingearbeitet, die Blog-Seiten entfallen.
      {
        source: '/blog/recht-auf-eigenen-gutachter',
        destination: '/eigener-gutachter-oder-versicherungsgutachter',
        permanent: true,
      },
      {
        source: '/blog/parkschaden-was-tun',
        destination: '/parkschaden-gutachten-berlin',
        permanent: true,
      },
      // Alter Vergleichsartikel, liefert seit dem Umbau 404 und hatte noch
      // Impressionen in der GSC (Auswertung 03.12.2026).
      {
        source: '/eigener-gutachter-versicherungsvergleich',
        destination: '/eigener-gutachter-oder-versicherungsgutachter',
        permanent: true,
      },
      {
        source: '/kfz-gutachten-nach-unfall',
        destination: '/unfallgutachten-berlin',
        permanent: true,
      },

      // --- SEO-Audit 21.08.2026, angepasst 18.09.2026 ---
      // /kfz-gutachter-berlin war von keiner Seite intern verlinkt und
      // konkurrierte mit der Startseite um "kfz gutachter berlin" (1.940
      // Impressionen), deshalb zunächst auf die Startseite zusammengelegt.
      // Seit es /kfz-gutachten-berlin gibt, ist das die passendere Zielseite:
      // gleiche Suchintention, und die Startseite muss nicht mehr für einen
      // Begriff mitranken, für den es jetzt eine eigene Seite gibt.
      {
        source: '/kfz-gutachter-berlin',
        destination: '/kfz-gutachten-berlin',
        permanent: true,
      },

      // Die Design-Vorschau lag unter /neu/* auf der Live-Domain — ohne noindex
      // und ohne Disallow, Google konnte sie also crawlen. Seit dem Umzug auf die
      // echten URLs (20.08.2026) liefern alle /neu-Adressen 404.
      // /neu selbst braucht eine eigene Regel: über :path* mit null Segmenten
      // baut Next einen leeren Location-Header und die Weiterleitung läuft ins
      // Nichts (lokal geprüft). Exakte Regel steht daher zuerst.
      {
        source: '/neu',
        destination: '/',
        permanent: true,
      },
      {
        source: '/neu/:path*',
        destination: '/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
