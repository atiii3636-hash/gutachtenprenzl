import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Check, Shield, AlertTriangle, ChevronRight, MapPin, Car, Gauge, FileText } from "lucide-react";
import StandortKarte from "@/components/standort-karte";
import NavbarNeu from "@/components/navbar-neu";
import FooterNeu from "@/components/footer-neu";
import VideoBlock from "@/components/video-block";
import FaqListe from "@/components/neu/faq-liste";
import type { BezirkContent } from "@/lib/bezirk-content";
import { faelle } from "@/lib/faelle";
import { bezirkContent } from "@/lib/bezirk-content";
import { WHATSAPP_URL, PHONE_DISPLAY, REVIEW_COUNT } from "@/lib/contact";
import DamageFormSection from "@/components/damage-form-section";
import { serviceLd, SCHONEWEIDE_ID } from "@/lib/seo";

interface Props {
  content: BezirkContent;
}

/* Kapitelmarke wie auf der Startseite: Nummer in Rot, Label gesperrt. */
function Kapitel({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4" data-reveal>
      <span className="font-display font-black text-brand text-[15px]">{num}</span>
      <span className="text-[11px] font-bold tracking-[0.3em] text-fg/65 uppercase">{label}</span>
    </div>
  );
}

export default function BezirkPageTemplate({ content }: Props) {
  const { standort, name, nameShort, intro, localText, subdistricts, hotspots, distanceMin, faqs, neighborSlugs, slug, deepDive, h1Ort, praxisfall, deepDiveH2, abschnitte, verweise, kurzantwort } = content;

  // "Kfz Gutachter <Ort>" statt "Kfz Sachverständiger <Ort>": Beide Begriffe
  // meinen dasselbe, gesucht wird aber fast doppelt so oft nach "Gutachter".
  const ort = h1Ort ?? nameShort;
  const bueroKurz = standort?.kurz ?? "Prenzlauer Allee";
  const bueroAdresse = standort?.adresse ?? "Prenzlauer Allee 88, 10405 Berlin";
  const hauptkeyword = `Kfz Gutachter ${ort}`;

  // Kapitelnummern laufen in der Reihenfolge, in der die Abschnitte
  // tatsächlich gerendert werden. Fehlt ein optionaler Abschnitt (z. B. der
  // Praxisfall), entsteht so keine Lücke.
  let kapitelZaehler = 0;
  const nr = () => String(++kapitelZaehler).padStart(2, "0");

  // Fälle aus dem Fallarchiv, die zu diesem Bezirk gehören (SEO A10: Fall und
  // Bezirksseite verlinken sich gegenseitig, der Rückweg steht auf der Fallseite).
  const bezirkFaelle = faelle.filter((f) => f.bezirkSlug === slug);

  const neighbors = neighborSlugs
    .map((s) => bezirkContent.find((b) => b.slug === s))
    .filter((b): b is BezirkContent => b !== undefined);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gutachtenprenzl.de" },
      { "@type": "ListItem", position: 2, name: "Standorte", item: "https://gutachtenprenzl.de/standorte" },
      { "@type": "ListItem", position: 3, name: hauptkeyword, item: `https://gutachtenprenzl.de/${slug}` },
    ],
  };

  // Service-Schema je Bezirk: sagt Google, dass diese Seite genau dieses
  // Einsatzgebiet bedient, statt pauschal ganz Berlin wie die Leistungsseiten.
  // Die Ortsteile kommen mit rein, sie sind die eigentlichen Suchbegriffe.
  const serviceJsonLd = serviceLd({
    name: `Kfz-Gutachten ${name}`,
    description: `Unabhängiger Kfz-Sachverständiger für ${name}: Unfallgutachten, Wertgutachten und Schadensbewertung vor Ort.`,
    path: `/${slug}`,
    serviceType: "Kfz-Schadengutachten",
    // Bezirke mit eigenem Büro (Schöneweide) nennen dieses als Anbieter.
    providerId: standort ? SCHONEWEIDE_ID : undefined,
    areaServed: [
      { "@type": "AdministrativeArea", name },
      ...subdistricts.map((o) => ({ "@type": "AdministrativeArea", name: o })),
    ],
  });

  // Kurz gehalten: Der Ablauf ist auf allen Bezirksseiten gleich und steht
  // ausführlich auf /unfallgutachten-berlin. Eigener Text je Bezirk steht weiter oben.
  const schritte = [
    { t: "Sie rufen an", d: "Wir sagen Ihnen am Telefon, ob sich ein Gutachten lohnt." },
    {
      t: `Wir kommen zu Ihnen nach ${nameShort}`,
      d: `Vom Büro ${bueroKurz} aus rund ${distanceMin} Minuten, z. B. nach ${subdistricts.slice(0, 3).join(", ")}.`,
    },
    { t: "Gutachten am nächsten Werktag", d: "Digital, auf Wunsch auch gedruckt." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <div className="min-h-screen bg-page text-fg">
        <NavbarNeu />

        {/* Breadcrumb – pt-24 schafft Platz unter der festen Navigationsleiste */}
        <nav className="px-5 pt-24 pb-2" aria-label="Breadcrumb">
          <div className="max-w-6xl mx-auto">
            <ol className="flex items-center flex-wrap gap-1 text-[12px] text-fg/55" itemScope itemType="https://schema.org/BreadcrumbList">
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link href="/" className="hover:text-fg/90 transition-colors" itemProp="item"><span itemProp="name">Startseite</span></Link>
                <meta itemProp="position" content="1" />
              </li>
              <li><ChevronRight size={10} className="mx-1 text-fg/15" /></li>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link href="/standorte" className="hover:text-fg/90 transition-colors" itemProp="item"><span itemProp="name">Standorte</span></Link>
                <meta itemProp="position" content="2" />
              </li>
              <li><ChevronRight size={10} className="mx-1 text-fg/15" /></li>
              <li className="text-fg/80" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <span itemProp="name">{name}</span>
                <meta itemProp="position" content="3" />
              </li>
            </ol>
          </div>
        </nav>

        {/* ============ HERO ============ */}
        <section className="relative px-5 pt-6 pb-12 md:pt-14 md:pb-20 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 hero-fade-bottom opacity-[0.5]">
              <Image
                src="/hero-accident.jpg"
                alt={`Unfallschaden an einem Fahrzeug, Kfz-Gutachter ${ort}`}
                fill
                priority
                sizes="100vw"
                quality={70}
                /* scale-110 kaschiert den transparenten Saum, den der Blur an den Kanten erzeugt */
                className="object-cover object-center blur-[4px] scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-page/45" />
            <div className="absolute inset-0 bg-gradient-to-b from-page via-transparent to-page" />
          </div>
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[320px] bg-[#E11D2F]/8 rounded-full blur-[150px] pointer-events-none" />

          <div className="relative w-full max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 mb-6 animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] on-dark" />
              <span className="text-[10px] tracking-[0.2em] sm:text-[11px] sm:tracking-[0.3em] font-bold text-fg/80 uppercase">
                Antwort in 30 Minuten
              </span>
            </div>

            <h1
              className="font-display font-black tracking-tight leading-[1.05] text-[clamp(34px,6.4vw,62px)] mb-6 animate-fade-up"
              style={{ animationDelay: "70ms" }}
            >
              {hauptkeyword}{" "}
              <span className="block text-brand font-extrabold text-[0.42em] leading-[1.3] mt-4">
                Unabhängiger Unfallgutachter vor Ort
              </span>
            </h1>

            <p
              className="text-fg/80 text-[16px] md:text-[17px] leading-relaxed max-w-xl mx-auto mb-8 animate-fade-up"
              style={{ animationDelay: "140ms" }}
            >
              {intro}
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up"
              style={{ animationDelay: "210ms" }}
            >
              <a
                href="tel:+4915560003661"
                className="inline-flex items-center justify-center gap-2.5 bg-[#E11D2F] on-dark hover:bg-[#C11527] text-fg font-bold text-[16px] px-8 py-4 rounded-lg shadow-[0_10px_40px_rgba(225,29,47,0.32)] transition-all hover:-translate-y-0.5"
              >
                <Phone size={17} />
                Jetzt anrufen
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-surface hover:bg-fg/[0.12] border border-fg/15 text-fg font-bold text-[16px] px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5"
              >
                <MessageCircle size={17} className="text-ok" />
                Kostenlos beraten lassen
              </a>
            </div>

            {/* Für Anzeigen-Klicks: Nummer und Adresse sichtbar, dritter Weg (Formular) auf derselben Seite */}
            <p className="mt-5 text-[14.5px] leading-relaxed text-fg/75 animate-fade-up" style={{ animationDelay: "280ms" }}>
              {PHONE_DISPLAY} · Büro {bueroAdresse}
              <br />
              <a href="#schaden" className="text-fg/90 underline underline-offset-4 hover:text-fg">
                oder Schaden online melden (2 Minuten)
              </a>
            </p>
          </div>
        </section>

        {/* Kurzantwort: ein Absatz, der die Seite auf den Punkt bringt */}
        {kurzantwort && (
          <section className="px-5 pb-10">
            <div className="max-w-3xl mx-auto bg-surface border border-fg/12 rounded-2xl p-6 md:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-fg/60 mb-3">Kurz gesagt</p>
              <p className="text-fg/85 text-[15.5px] leading-relaxed">
                {kurzantwort.replace("{bewertungen}", String(REVIEW_COUNT))}
              </p>
            </div>
          </section>
        )}

        {/* Kennzahlen */}
        <section className="border-y border-fg/8 bg-surface">
          <div className="max-w-5xl mx-auto px-5 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
              {[
                ["24 h", "bis zum Gutachten"],
                ["0 €", "i. d. R. bei Fremdverschulden"],
                ["TÜV", "zertifiziert"],
                ["5,0 ★", `${REVIEW_COUNT} Google-Bewertungen`],
              ].map(([val, label], i) => (
                <div
                  key={label}
                  data-reveal
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className="text-center md:border-l md:border-fg/8 md:first:border-l-0 md:px-6"
                >
                  <div className="font-display font-black text-fg text-[clamp(26px,4vw,38px)] leading-none mb-1.5">{val}</div>
                  <div className="text-[14.5px] text-fg/65 font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ DER BEZIRK (eigener Text zuerst) ============ */}
        <section className="px-5 py-20 md:py-24 border-t border-fg/10">
          <div className="max-w-3xl mx-auto">
            <Kapitel num={nr()} label="Der Bezirk" />
            <h2 className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-12" data-reveal>
              {hauptkeyword}: der Bezirk aus Gutachtersicht
            </h2>

            <div data-reveal>
              {localText.map((para, i) => (
                <p key={i} className="text-fg/80 text-[15.5px] leading-relaxed mb-4">{para}</p>
              ))}
              {verweise?.map((v) => (
                <p key={v.href} className="text-fg/80 text-[15.5px] leading-relaxed mb-4">
                  {v.text}{" "}
                  <Link href={v.href} className="text-fg underline underline-offset-4 hover:text-fg/90">
                    {v.linkLabel}
                  </Link>
                  {v.nach}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-fg/8" data-reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-fg/60 mb-4 flex items-center gap-2">
                <MapPin size={12} className="text-brand" />
                Auch in diesen Ortsteilen vor Ort
              </p>
              <div className="flex flex-wrap gap-2">
                {subdistricts.map((sub) => (
                  <span
                    key={sub}
                    className="text-[14.5px] font-medium text-fg/85 bg-surface border border-fg/10 px-3 py-1.5 rounded-lg"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Vertiefung: nur auf den Bezirken gepflegt, auf denen wir um die Top 3 spielen. */}
            {deepDive && deepDive.length > 0 && (
              <div className="mt-14 pt-10 border-t border-fg/8 space-y-12">
                {deepDiveH2 && (
                  <h2 className="font-display font-black tracking-tight text-[clamp(22px,3.4vw,32px)] leading-[1.15]" data-reveal>
                    {deepDiveH2}
                  </h2>
                )}
                {deepDive.map((block) => (
                  <div key={block.h} data-reveal>
                    <h3 className="font-display font-black tracking-tight text-[clamp(19px,2.6vw,26px)] leading-[1.2] mb-4">
                      {block.h}
                    </h3>
                    {block.p.map((para, i) => (
                      <p key={i} className="text-fg/80 text-[15.5px] leading-relaxed mb-4">{para}</p>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* Zusätzliche Abschnitte je Bezirk (z. B. Ortsteile, Wedding/Gesundbrunnen) */}
            {abschnitte?.map((a) => (
              <div key={a.h2} className="mt-14 pt-10 border-t border-fg/8" data-reveal>
                <h2 className="font-display font-black tracking-tight text-[clamp(22px,3.4vw,32px)] leading-[1.15] mb-5">
                  {a.h2}
                </h2>
                {a.p?.map((para, i) => (
                  <p key={i} className="text-fg/80 text-[15.5px] leading-relaxed mb-4">{para}</p>
                ))}
                {a.items && (
                  <div className="space-y-7 mt-6">
                    {a.items.map((it) => (
                      <div key={it.h}>
                        <h3 className="font-display font-bold text-[19px] leading-snug mb-2">{it.h}</h3>
                        <p className="text-fg/80 text-[15.5px] leading-relaxed">
                          {it.p}
                          {it.link && (
                            <>
                              {" "}{it.linkVor}
                              <Link href={it.link.href} className="text-fg underline underline-offset-4 hover:text-fg/90">
                                {it.link.label}
                              </Link>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ============ UNFALLSCHWERPUNKTE ============ */}
        <section className="px-5 py-20 md:py-24 border-t border-fg/10">
          <div className="max-w-5xl mx-auto">
            <Kapitel num={nr()} label="Vor Ort" />
            <h2 className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-4" data-reveal>
              Unfallschwerpunkte in {name}
            </h2>
            <p className="text-fg/75 text-[16px] text-center max-w-xl mx-auto mb-14 leading-relaxed" data-reveal>
              Orte mit erhöhtem Unfallrisiko. Wir kennen sie alle.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {hotspots.map((h, i) => (
                <div
                  key={h.location}
                  className="bg-surface border border-fg/12 rounded-xl p-6 hover:border-[#E11D2F]/30 transition-colors"
                  data-reveal
                  style={{ transitionDelay: `${(i % 3) * 80}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#E11D2F]/10 flex items-center justify-center mb-4">
                    <AlertTriangle size={18} className="text-brand" />
                  </div>
                  <h3 className="font-display font-bold text-[15.5px] leading-snug mb-2">{h.location}</h3>
                  <p className="text-fg/75 text-[14.5px] leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ PRAXISFALL ============
            Erscheint nur, wenn in lib/bezirk-content.ts ein echter Fall
            hinterlegt ist. Ohne Fall bleibt der Abschnitt weg — der Ablauf
            weiter unten erklärt den Vorgang ohnehin. Lieber eine Seite ohne
            Beispiel als mit einem erfundenen. */}
        {praxisfall && (
          <section className="px-5 py-20 md:py-24 border-t border-fg/10">
            <div className="max-w-3xl mx-auto">
              <Kapitel num={nr()} label="Aus der Praxis" />
              <h2 className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-4" data-reveal>
                Ein Fall aus {nameShort}
              </h2>
              <p className="text-fg/75 text-[16px] text-center max-w-xl mx-auto mb-12 leading-relaxed" data-reveal>
                Ein echter, anonymisierter Schadenfall aus unserer Arbeit im Bezirk.
              </p>

              <div className="bg-surface border border-fg/12 rounded-2xl overflow-hidden" data-reveal>
                {/* Erstes Bild groß (die Totale), die Detailaufnahmen darunter als
                    Reihe. So sieht man erst das Fahrzeug und dann den Schaden. */}
                {praxisfall.bilder && praxisfall.bilder.length > 0 && (
                  <div>
                    <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                      <Image
                        src={praxisfall.bilder[0].src}
                        alt={praxisfall.bilder[0].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover"
                      />
                    </div>
                    {praxisfall.bilder.length > 1 && (
                      <div className="grid grid-cols-3 gap-px bg-surface">
                        {praxisfall.bilder.slice(1).map((b) => (
                          <div key={b.src} className="relative aspect-[4/3] bg-page">
                            <Image
                              src={b.src}
                              alt={b.alt}
                              fill
                              sizes="(max-width: 768px) 33vw, 250px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="p-6 md:p-8">
                  <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-7 pb-7 border-b border-fg/8">
                    {[
                      ["Zeitraum", praxisfall.monat],
                      ["Ort", praxisfall.ort],
                      ["Fahrzeug", praxisfall.fahrzeug],
                      ["Unfallart", praxisfall.unfallart],
                    ].map(([label, wert]) => (
                      <div key={label}>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-fg/60 mb-1">{label}</dt>
                        <dd className="text-fg/90 text-[15.5px]">{wert}</dd>
                      </div>
                    ))}
                  </dl>

                  {praxisfall.schadenbild.map((para, i) => (
                    <p key={i} className="text-fg/80 text-[15px] leading-relaxed mb-4">{para}</p>
                  ))}

                  <div className="mt-7 pt-7 border-t border-fg/8">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-fg/60 mb-4">
                      Ergebnis im Gutachten
                    </p>
                    <dl className="space-y-2.5">
                      {praxisfall.ergebnis.map(({ label, wert }) => (
                        <div key={label} className="flex items-baseline justify-between gap-4 border-b border-fg/5 pb-2.5">
                          <dt className="text-fg/80 text-[15px]">{label}</dt>
                          <dd className="font-display font-bold text-fg text-[15px] whitespace-nowrap">{wert}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {praxisfall.fazit && (
                    <p className="text-fg/75 text-[15px] leading-relaxed mt-6 italic">{praxisfall.fazit}</p>
                  )}

                  <p className="text-fg/50 text-[12px] leading-relaxed mt-6">
                    Eigene Aufnahmen aus dem Gutachten. Anonymisiert: Kennzeichen sind abgedeckt,
                    Name und Hausnummer bewusst nicht angegeben.
                  </p>

                  {/* Verweis ins Fallarchiv. Steht hier und nicht nur im Footer,
                      damit jede Bezirksseite auf /faelle zeigt — das Archiv
                      waechst woechentlich und braucht interne Links. */}
                  <p className="text-fg/70 text-[15px] leading-relaxed mt-5 pt-5 border-t border-fg/8">
                    <Link href="/faelle" className="text-fg/90 underline underline-offset-4 hover:text-fg">
                      Weitere Fälle aus unserer Arbeit
                    </Link>{" "}
                    — anonymisierte Schadenfälle aus ganz Berlin mit den Zahlen aus dem Gutachten.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Fälle aus dem Fallarchiv zu diesem Bezirk */}
        {bezirkFaelle.length > 0 && (
          <section className="px-5 py-14 border-t border-fg/10">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display font-black tracking-tight text-[clamp(22px,3.4vw,32px)] leading-[1.15] mb-6" data-reveal>
                Weitere Fälle aus {nameShort} im Fallarchiv
              </h2>
              <div className="space-y-3" data-reveal>
                {bezirkFaelle.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/faelle/${f.slug}`}
                    className="block bg-surface border border-fg/12 rounded-xl px-5 py-4 hover:border-fg/20 transition-colors"
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-fg/55 mb-1.5">{f.monat} · {f.ort}</p>
                    <p className="font-display font-bold text-fg text-[16px] leading-snug mb-1.5">{f.titel}</p>
                    <p className="text-fg/75 text-[15px] leading-relaxed">{f.teaser}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ ABLAUF (kurz) ============ */}
        <section className="px-5 py-20 md:py-24 border-t border-fg/10">
          <div className="max-w-4xl mx-auto">
            <Kapitel num={nr()} label="Ablauf" />
            <h2 className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-4" data-reveal>
              So läuft es ab in {nameShort}
            </h2>
            <p className="text-fg/75 text-[16px] text-center max-w-xl mx-auto mb-10 leading-relaxed" data-reveal>
              Alle Schritte im Detail:{" "}
              <Link href="/unfallgutachten-berlin" className="text-fg underline underline-offset-4 hover:text-fg/90">
                Unfallgutachten in Berlin
              </Link>
              . Alle Leistungen für ganz Berlin finden Sie bei Ihrem{" "}
              {/* Link mit Suchbegriff zur Startseite (GSC 03.12.2026): Google zeigte für
                  "kfz gutachter berlin" zuletzt Bezirksseiten statt der Startseite. */}
              <Link href="/" className="text-fg underline underline-offset-4 hover:text-fg/90">
                Kfz-Gutachter Berlin
              </Link>
              .
            </p>

            <div className="relative">
              <span className="hidden sm:block absolute left-[27px] top-8 bottom-8 w-px bg-fg/10" aria-hidden="true" />
              <ol className="space-y-4">
                {schritte.map((s, i) => (
                  <li key={s.t} className="relative flex gap-5 sm:gap-6" data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                    <div className="hidden sm:flex w-14 h-14 rounded-full bg-page border border-[#E11D2F]/30 items-center justify-center flex-shrink-0 relative z-10">
                      <span className="font-display font-black text-brand text-[16px]">{i + 1}</span>
                    </div>
                    <div className="flex-1 bg-surface border border-fg/12 rounded-xl p-6 md:p-7 hover:border-fg/20 transition-colors">
                      <h3 className="font-display font-bold text-[18px] mb-2.5 flex items-center gap-3">
                        <span className="sm:hidden font-display font-black text-brand text-[18px]">{i + 1}</span>
                        {s.t}
                      </h3>
                      <p className="text-fg/80 text-[15.5px] leading-relaxed">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============ KOSTEN ============
            Früher vier Karten mit Text, der auf allen 22 Bezirksseiten gleich war.
            Die Details stehen auf den verlinkten Seiten. */}
        <section className="px-5 py-14 border-t border-fg/10">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <h2 className="font-display font-black tracking-tight text-[clamp(22px,3.4vw,32px)] leading-[1.15] mb-4">
              Wer zahlt das Gutachten?
            </h2>
            <p className="text-fg/75 text-[15.5px] leading-relaxed">
              Bei unverschuldetem Unfall die gegnerische Versicherung. Teilschuld, Kasko und die{" "}
              <Link href="/bagatellschaden-grenze" className="text-fg underline underline-offset-4">Bagatellgrenze</Link>{" "}
              erklären wir auf der Seite{" "}
              <Link href="/kosten-kfz-gutachten-berlin" className="text-fg underline underline-offset-4">Kosten Kfz-Gutachten Berlin</Link>.
            </p>
          </div>
        </section>

        {/* Weiterführende Seiten: bewusst wenige, damit die Bezirksseiten nicht zur Linkliste werden */}
        <section className="px-5 py-14 border-t border-fg/10">
          <div className="max-w-4xl mx-auto space-y-10">
            {[
              {
                titel: "Häufig gesucht",
                links: [
                  { href: "/unfallgutachten-berlin", label: "Unfallgutachten Berlin", icon: FileText },
                  { href: "/totalschaden-gutachten-berlin", label: "Totalschaden Gutachten", icon: Car },
                  { href: "/nutzungsausfall-tabelle-berlin", label: "Nutzungsausfall Tabelle 2026", icon: Gauge },
                  { href: "/versicherung-kuerzt-gutachten", label: "Versicherung kürzt das Gutachten", icon: AlertTriangle },
                  { href: "/eigener-gutachter-oder-versicherungsgutachter", label: "Eigener Gutachter oder Versicherung?", icon: Shield },
                  { href: "/faelle", label: "Fälle aus unserer Arbeit", icon: Check },
                ],
              },
            ].map(({ titel, links }) => (
              <div key={titel}>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-fg/60 mb-6 text-center" data-reveal>
                  {titel}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3" data-reveal>
                  {links.map(({ href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      className="group flex items-center gap-3 bg-surface border border-fg/12 hover:border-[#E11D2F]/40 hover:bg-fg/[0.05] rounded-xl px-4 py-4 transition-all hover:-translate-y-0.5"
                    >
                      <Icon size={16} className="text-brand flex-shrink-0" />
                      <span className="text-[15px] font-semibold text-fg/90 group-hover:text-fg transition-colors leading-snug">
                        {label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <StandortKarte bezirk={nameShort} minuten={distanceMin} variant="dark" />

        {/* ============ FAQ ============ */}
        <section className="px-5 py-20 md:py-24 border-t border-fg/10">
          <div className="max-w-3xl mx-auto">
            <Kapitel num={nr()} label="FAQ" />
            <h2 className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-12" data-reveal>
              Häufige Fragen aus {nameShort}
            </h2>
            <FaqListe faqs={faqs} />
          </div>
        </section>

        {/* Nachbarbezirke – interne Verlinkung */}
        {neighbors.length > 0 && (
          <section className="px-5 py-14 border-t border-fg/10">
            <div className="max-w-4xl mx-auto">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-fg/60 mb-6 text-center" data-reveal>
                Kfz Gutachter in benachbarten Bezirken
              </p>
              <div className="flex flex-wrap gap-2.5 justify-center" data-reveal>
                {neighbors.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/${n.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-fg/90 hover:text-fg bg-surface border border-fg/12 hover:border-[#E11D2F]/40 px-4 py-2.5 rounded-lg transition-all"
                  >
                    <MapPin size={12} className="text-fg/50 group-hover:text-brand transition-colors" />
                    {n.nameShort}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ ABSCHLUSS ============ */}
        <section className="relative px-5 py-20 md:py-24 border-t border-fg/10 overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E11D2F]/10 rounded-full blur-[150px] pointer-events-none" />
          <div className="relative max-w-2xl mx-auto text-center" data-reveal>
            <h2 className="font-display font-black tracking-tight text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-4">
              Unfall in {nameShort}? Melden Sie sich.
            </h2>
            <p className="text-fg/75 text-[16px] mb-8 leading-relaxed">
              Ein Anruf kostet nichts und verpflichtet zu nichts. Wir sind in rund {distanceMin} Minuten bei Ihnen.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+4915560003661"
                className="inline-flex items-center justify-center gap-2.5 bg-[#E11D2F] on-dark hover:bg-[#C11527] text-fg font-bold text-[16px] px-8 py-4 rounded-lg shadow-[0_10px_40px_rgba(225,29,47,0.35)] transition-all hover:-translate-y-0.5"
              >
                <Phone size={17} />
                Jetzt anrufen
              </a>
              <Link
                href="#schaden"
                className="inline-flex items-center justify-center gap-2.5 bg-surface hover:bg-fg/[0.12] border border-fg/15 text-fg font-bold text-[16px] px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5"
              >
                Schaden online melden
              </Link>
            </div>
          </div>
        </section>

        {/* Das Meldeformular direkt auf der Seite: Anzeigen-Besucher müssen nicht zur Startseite wechseln */}
        <DamageFormSection />

        <VideoBlock slug={slug} />

        <FooterNeu />
      </div>
    </>
  );
}
