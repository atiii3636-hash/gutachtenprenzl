import Image from "next/image";
import GutachtenRechnung from "@/components/gutachten-rechnung";

/* Startseite, Abschnitt direkt nach dem Hero: zuerst ein echter Fall vorgerechnet
   (BMW 118i, Werkstatt-Angebot gegen Gutachten), darunter weitere begutachtete Autos.
   Kennzeichen sind auf allen Fotos abgedeckt. */

const autos = [
  { src: "/redesign/auto-tiguan.webp", alt: "Weißer VW Tiguan, Kennzeichen abgedeckt", name: "VW Tiguan", ort: "Mitte", cls: "col-span-2 sm:row-span-2", pos: "object-center" },
  { src: "/redesign/auto-audi-suv.webp", alt: "Grauer Audi SUV, Kennzeichen abgedeckt", name: "Audi SUV", ort: "Lichtenberg", cls: "col-span-2", pos: "object-[50%_60%]" },
  { src: "/redesign/auto-tesla.webp", alt: "Weißer Tesla mit Heckschaden links, Kennzeichen abgedeckt", name: "Tesla", ort: "Heckschaden", cls: "", pos: "object-center" },
  { src: "/redesign/auto-bmw-cabrio.webp", alt: "BMW 3er Cabrio, Kennzeichen abgedeckt", name: "BMW 3er Cabrio", ort: "Treptow", cls: "", pos: "object-center" },
];

export default function FallbeispieleSection() {
  return (
    <section id="fallbeispiele" className="px-5 py-20 md:py-24 border-t border-fg/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 lg:gap-16 items-center">
          <div data-reveal>
            <span className="inline-block font-display font-bold text-brand bg-[#E11D2F]/10 text-[13px] px-3.5 py-1.5 rounded-full mb-4">
              Gutachten oder Werkstatt-Angebot?
            </span>
            <h2 className="font-display font-black tracking-tight text-[clamp(26px,4.2vw,42px)] leading-[1.08] mb-4">
              Was Ihnen wirklich zusteht.
            </h2>
            <p className="text-fg/75 text-[16.5px] leading-relaxed max-w-lg">
              Ein Kostenvoranschlag zeigt nur die Reparatur. Mein Gutachten weist alles aus, was die Versicherung zahlen muss.
            </p>
            <ul className="mt-6 grid gap-3">
              {["Reparaturkosten nach Herstellervorgaben", "Wertminderung, auch bei jungen Gebrauchten", "Nutzungsausfall oder Mietwagen"].map((t, i) => (
                <li key={t} className="flex items-start gap-3 text-[16px]">
                  <b className="flex-none w-[30px] h-[30px] rounded-full bg-[#E11D2F]/10 text-brand grid place-items-center text-[13.5px]">{i + 1}</b>
                  <span className="pt-0.5">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <GutachtenRechnung />
          </div>
        </div>
        <div className="text-center mt-20 md:mt-24" data-reveal>
          <span className="inline-block font-display font-bold text-brand bg-[#E11D2F]/10 text-[13px] px-3.5 py-1.5 rounded-full mb-4">
            Aus meinen Gutachten
          </span>
        </div>
        <h2
          className="font-display font-black tracking-tight text-center text-[clamp(26px,4.5vw,44px)] leading-[1.08] mb-4"
          data-reveal
        >
          Vom Kratzer bis zum Totalschaden.
        </h2>
        <p className="text-fg/75 text-[16px] text-center max-w-xl mx-auto mb-10 leading-relaxed" data-reveal>
          Ein paar Autos, die ich in den letzten Monaten begutachtet habe. Kennzeichen sind abgedeckt.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[170px] sm:auto-rows-[230px] gap-3 sm:gap-4" data-reveal>
          {autos.map((a) => (
            <figure key={a.src} className={`relative rounded-3xl overflow-hidden bg-secondary shadow-[var(--sh)] ${a.cls}`}>
              <Image src={a.src} alt={a.alt} fill sizes="(max-width: 640px) 100vw, 50vw" quality={70} className={`object-cover ${a.pos}`} />
              <figcaption className="absolute left-3 bottom-3 max-w-[calc(100%-24px)] px-3.5 py-2 rounded-2xl bg-white/95 on-light shadow-[0_6px_18px_rgba(0,0,0,0.14)]">
                <b className="block font-display text-[15px] tracking-tight leading-tight">{a.name}</b>
                <span className="text-[13px] text-fg/60">{a.ort}</span>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
