import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NavbarNeu from "@/components/navbar-neu";
import FooterNeu from "@/components/footer-neu";
import JsonLd from "@/components/neu/json-ld";
import { breadcrumbLd } from "@/lib/seo";
import CookieSettingsLink from "@/components/cookie-settings-link";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von Kfz Gutachten Prenzl, Kfz-Sachverständiger in Berlin.",
  alternates: { canonical: "https://gutachtenprenzl.de/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavbarNeu />
      <JsonLd data={breadcrumbLd([{ name: "Datenschutzerklärung", path: "/datenschutz" }])} />
      {/* Header – pt-28 schafft Platz unter der festen Navigationsleiste */}
      <div className="bg-[#050507] pt-28 pb-10 px-5">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-[13px] transition-colors mb-6"
          >
            <ArrowLeft size={14} />
            Zurück zur Startseite
          </Link>
          <h1 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-tight">
            Datenschutzerklärung
          </h1>
          <p className="text-white/40 text-[14px] mt-2">Stand: November 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-5 py-14 space-y-10 text-[15px] text-gray-700 leading-relaxed">

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">1. Verantwortlicher</h2>
          <p>Verantwortlicher im Sinne der DSGVO ist:</p>
          <div className="mt-3 p-4 bg-gray-50 rounded-xl text-[14px] space-y-1">
            <p className="font-bold text-[#080D14]">Atakan Arslan</p>
            <p>Kfz Sachverständiger</p>
            <p>Prenzlauer Allee 88</p>
            <p>10405 Berlin, Deutschland</p>
            <p>Telefon: <a href="tel:+4915560003661" className="text-[#E11D2F] hover:underline">+49 155 60003661</a></p>
            <p>E-Mail: <a href="mailto:info@gutachtenprenzl.de" className="text-[#E11D2F] hover:underline">info@gutachtenprenzl.de</a></p>
          </div>
        </section>

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">2. Kontaktformular / Schadensmeldung</h2>
          <p>Wenn Sie unser Online-Formular nutzen, erheben wir folgende Daten:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-[14px]">
            <li>Vor- und Nachname</li>
            <li>Telefonnummer</li>
            <li>Art des Unfalls (Haftpflicht oder Kasko)</li>
            <li>Unfallort und Unfalldatum (optional)</li>
            <li>Beschreibung des Schadens (optional)</li>
            <li>Fotos des Fahrzeugschadens (optional)</li>
          </ul>
          <p className="mt-3">
            Diese Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nach Abschluss der Bearbeitung innerhalb von 3 Monaten gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
          </p>
          <p className="mt-3">
            Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) sowie — soweit Sie Ihre Einwilligung erteilt haben — Art. 6 Abs. 1 lit. a DSGVO.
          </p>
        </section>

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">3. Drittdienste</h2>

          <h3 className="font-bold text-[#080D14] mb-2">Google Ads &amp; Google Tag Manager (nur mit Einwilligung)</h3>
          <p className="text-[14px]">
            Zur Erfolgsmessung unserer Werbeanzeigen nutzen wir <strong>Google Ads</strong> und den <strong>Google Tag Manager</strong> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Erfasst wird dabei, ob ein Besuch über eine Anzeige zustande kam und ob anschließend eine Kontaktaufnahme erfolgte – etwa ein Anruf, ein WhatsApp-Klick oder eine Formularanfrage (sogenanntes Conversion-Tracking). Diese Dienste werden <strong>erst nach Ihrer aktiven Einwilligung</strong> über den Cookie-Hinweis aktiviert. Ohne Einwilligung werden die Google-Skripte nicht geladen, es werden keine Marketing-Cookies gesetzt und keine Daten an Google übermittelt. Zusätzlich setzen wir den <strong>Google Consent Mode v2</strong> ein, der die Einwilligung an Google weitergibt. Eine Datenübermittlung in die USA (Google LLC) kann erfolgen; Grundlage sind die EU-Standardvertragsklauseln (Art. 46 DSGVO) sowie das EU-US Data Privacy Framework. Rechtsgrundlage: <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> und <strong>§ 25 Abs. 1 TDDDG</strong> (Einwilligung). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über den Link „Cookie-Einstellungen“ unten auf jeder Seite widerrufen.{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung Google</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">OpenAI Ads Measurement Pixel (nur mit Einwilligung)</h3>
          <p className="text-[14px]">
            Wir schalten auch Anzeigen in ChatGPT. Zur Erfolgsmessung dieser Anzeigen nutzen wir das <strong>Measurement Pixel von OpenAI Ads</strong>. Anbieter für Nutzer im Europäischen Wirtschaftsraum ist die <strong>OpenAI Ireland Limited</strong>, 1st Floor, The Liffey Trust Centre, 117-126 Sheriff Street Upper, Dublin 1, D01 YC43, Irland.
          </p>
          <p className="text-[14px] mt-2">
            Das Pixel wird <strong>erst nach Ihrer aktiven Einwilligung</strong> über den Cookie-Hinweis geladen. Ohne Einwilligung wird keine Verbindung zu OpenAI hergestellt. Nach Ihrer Einwilligung werden verarbeitet:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-[14px]">
            <li>eine Kennung aus dem Anzeigenklick in ChatGPT (sofern Sie über eine Anzeige kommen),</li>
            <li>die aufgerufenen Seiten unserer Website und der Zeitpunkt,</li>
            <li>ob Sie Kontakt aufnehmen – Klick auf „Anrufen“, Klick auf WhatsApp oder Absenden des Schadenformulars (nur die Art der Kontaktaufnahme, keine Inhalte, Namen oder Telefonnummern),</li>
            <li>technische Verbindungsdaten wie IP-Adresse und Browserangaben, die beim Laden des Skripts und Senden der Messdaten anfallen.</li>
          </ul>
          <p className="text-[14px] mt-2">
            Dafür setzt das Pixel zwei Cookies auf unserer Domain: <code>__oppref</code> (speichert die Kennung aus dem Anzeigenklick, Laufzeit 30 Tage) und <code>__obref</code> (zufällige Browser-Kennung für unsere Website, Laufzeit 365 Tage). Wir übermitteln die Ereignisse mit dem Hinweis, dass sie nicht für personalisierte Werbung genutzt werden sollen.
          </p>
          <p className="text-[14px] mt-2">
            Für die Erhebung und Übermittlung der Daten auf unserer Website sind wir verantwortlich. Für die weitere Verarbeitung ist OpenAI eigenständig verantwortlich; OpenAI kann die Daten nach seinen Bedingungen auch zur Bereitstellung, Messung und Verbesserung seiner Dienste nutzen. Eine Übermittlung an Unternehmen der OpenAI-Gruppe in den USA ist möglich; OpenAI sichert solche Übermittlungen nach eigenen Angaben über einen gültigen Übermittlungsmechanismus ab (z. B. EU-Standardvertragsklauseln, Art. 46 DSGVO). Rechtsgrundlage: <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> und <strong>§ 25 Abs. 1 TDDDG</strong> (Einwilligung). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ widerrufen; dabei werden die genannten Cookies gelöscht.{" "}
            <a href="https://openai.com/policies/eu-privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung OpenAI</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">E-Mail-Versand (Resend)</h3>
          <p className="text-[14px]">
            Für den Versand von E-Mails nutzen wir <strong>Resend</strong> (Resend Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA). Die über das Kontaktformular übermittelten Daten (insbesondere Name und Telefonnummer sowie Ihre optionalen Angaben) werden zur E-Mail-Zustellung an Resend weitergeleitet. Die Übermittlung in die USA erfolgt auf Basis der EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Mit Resend besteht ein Auftragsverarbeitungsvertrag gemäß Art. 28 DSGVO.{" "}
            <a href="https://resend.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung Resend</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">Hosting (Vercel)</h3>
          <p className="text-[14px]">
            Diese Website wird gehostet bei <strong>Vercel Inc.</strong> (340 Pine Street, Suite 900, San Francisco, CA 94104, USA). Beim Aufruf der Website werden technisch notwendige Verbindungsdaten (IP-Adresse, Browsertyp, Uhrzeit) in Server-Logs erfasst und nach kurzer Zeit automatisch gelöscht. Die Übermittlung in die USA erfolgt auf Basis der EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Websitebetrieb).{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung Vercel</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">Google Maps</h3>
          <p className="text-[14px]">
            Auf mehreren Seiten (z. B. Startseite, Kontakt, Standorte, Bezirks- und Leistungsseiten) können Sie einen Kartenausschnitt von Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) anzeigen. Die Karte wird erst nach Ihrem Klick auf „Karte laden“ eingebunden. Dabei wird Ihre IP-Adresse an Google übertragen, und Google kann Cookies setzen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Ihr Klick). Mehr in der{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung von Google</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">YouTube-Videos</h3>
          <p className="text-[14px]">
            Einzelne Seiten zeigen Videos von YouTube im erweiterten Datenschutzmodus (youtube-nocookie.com; Google Ireland Limited, Dublin, Irland). Ein Video wird erst nach Ihrem Klick auf „Abspielen“ geladen. Dabei wird Ihre IP-Adresse an YouTube übertragen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Ihr Klick). Mehr in der{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung von Google</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">Sprachauswahl (Google Übersetzer)</h3>
          <p className="text-[14px]">
            Wenn Sie über die Sprachauswahl in der Navigation Türkisch, Englisch oder Russisch wählen, laden wir den Website-Übersetzer von Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Dabei wird Ihre IP-Adresse an Google übertragen und die Seitentexte werden zur Übersetzung an Google gesendet. Ohne Ihre Auswahl wird nichts von Google geladen. Zusätzlich setzen wir ein Cookie (<code>googtrans</code>), das Ihre gewählte Sprache speichert. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Ihre aktive Auswahl). Die Übersetzung erfolgt maschinell und kann Fehler enthalten; maßgeblich ist die deutsche Fassung.{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung Google</a>.
          </p>

          <h3 className="font-bold text-[#080D14] mt-5 mb-2">WhatsApp</h3>
          <p className="text-[14px]">
            Auf unserer Website befindet sich ein Link zu WhatsApp (Meta Platforms Ireland Ltd., 4 Grand Canal Square, Dublin 2, Irland). Wenn Sie auf diesen Link klicken, wird die WhatsApp-App geöffnet und eine Verbindung zu den Servern von Meta hergestellt. Meta kann dabei Daten über Ihr Gerät und Ihr Nutzungsverhalten erfassen. Wir haben keinen Einfluss auf die Datenverarbeitung durch Meta.{" "}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">Datenschutzerklärung WhatsApp</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">4. Cookies und lokaler Speicher</h2>
          <p>
            Diese Website speichert Ihre Entscheidung im Cookie-Hinweis im lokalen Speicher Ihres Browsers (localStorage). Das ist technisch erforderlich, damit der Hinweis nicht bei jedem Seitenaufruf erneut erscheint (§ 25 Abs. 2 Nr. 2 TDDDG). Werbe-Cookies werden nur nach Ihrer Einwilligung gesetzt. Über den Link „Cookie-Einstellungen“ unten auf jeder Seite können Sie Ihre Auswahl jederzeit ändern oder widerrufen; bei einem Widerruf werden die Werbe-Cookies gelöscht.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-[13px] border border-gray-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 font-bold text-[#080D14]">Eintrag</th>
                  <th className="text-left px-4 py-3 font-bold text-[#080D14]">Zweck</th>
                  <th className="text-left px-4 py-3 font-bold text-[#080D14]">Speicherdauer</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-[12px]">cookie-consent</td>
                  <td className="px-4 py-3">Speichert Ihre Einwilligung bzw. Ablehnung zum Marketing-Tracking (localStorage, technisch notwendig)</td>
                  <td className="px-4 py-3">Bis zur Löschung oder Änderung</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-[12px]">_gcl_au u. a.</td>
                  <td className="px-4 py-3">Google Ads / Tag Manager: Zuordnung von Anzeigenklicks zu Kontaktaufnahmen (nur mit Einwilligung)</td>
                  <td className="px-4 py-3">bis zu 90 Tage</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-[12px]">__oppref</td>
                  <td className="px-4 py-3">OpenAI Ads: Kennung aus dem Anzeigenklick in ChatGPT (nur mit Einwilligung)</td>
                  <td className="px-4 py-3">30 Tage</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-[12px]">__obref</td>
                  <td className="px-4 py-3">OpenAI Ads: zufällige Browser-Kennung für diese Website (nur mit Einwilligung)</td>
                  <td className="px-4 py-3">365 Tage</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            <CookieSettingsLink className="inline-flex items-center px-4 py-2 rounded-xl border border-gray-300 text-[#080D14] font-semibold text-[14px] hover:border-[#E11D2F] hover:text-[#E11D2F] transition-colors" />
          </p>
        </section>

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">5. Ihre Rechte</h2>
          <p>Sie haben gemäß DSGVO folgende Rechte gegenüber uns als Verantwortlichem:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-[14px]">
            <li><strong>Auskunftsrecht</strong> (Art. 15 DSGVO)</li>
            <li><strong>Berichtigungsrecht</strong> (Art. 16 DSGVO)</li>
            <li><strong>Löschungsrecht</strong> (Art. 17 DSGVO)</li>
            <li><strong>Einschränkungsrecht</strong> (Art. 18 DSGVO)</li>
            <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
            <li><strong>Widerspruchsrecht</strong> (Art. 21 DSGVO)</li>
            <li><strong>Widerruf der Einwilligung</strong> (Art. 7 Abs. 3 DSGVO) — jederzeit mit Wirkung für die Zukunft</li>
          </ul>
          <p className="mt-3">
            Anfragen richten Sie bitte an:{" "}
            <a href="mailto:info@gutachtenprenzl.de" className="text-[#E11D2F] hover:underline">info@gutachtenprenzl.de</a>
          </p>
          <p className="mt-3">
            Sie haben außerdem das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren:<br />
            <strong>Berliner Beauftragte für Datenschutz und Informationsfreiheit</strong><br />
            Friedrichstr. 219, 10969 Berlin —{" "}
            <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer" className="text-[#E11D2F] hover:underline">datenschutz-berlin.de</a>
          </p>
        </section>

        <section>
          <h2 className="font-display font-black text-xl text-[#080D14] uppercase mb-3">6. Datensicherheit</h2>
          <p>
            Diese Website nutzt HTTPS-Verschlüsselung (TLS) für die sichere Übertragung aller Daten zwischen Ihrem Browser und unseren Servern.
          </p>
        </section>

        <div className="pt-4 border-t border-gray-100">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#E11D2F] hover:text-[#B91C1C] font-semibold text-[14px] transition-colors"
          >
            <ArrowLeft size={14} />
            Zurück zur Startseite
          </Link>
        </div>
      </div>

      <FooterNeu />
    </div>
  );
}
