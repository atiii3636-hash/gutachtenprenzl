"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MinusCircle } from "lucide-react";

/* Rechenbeispiel mit gerundeten Werten (Foto: BMW 118i aus Wilmersdorf) als Rechenblatt mit
   Umschalter: Was steht im Werkstatt-Angebot, was im Gutachten. Die Zahlen sind bewusst NICHT
   die des echten Falls (lib/faelle.ts) und werden auf der Seite als Beispiel gekennzeichnet,
   damit sie nicht als echte Fallzahlen gelesen werden. */

const posten: { name: string; wert: number | null; imAngebot: boolean }[] = [
  { name: "Reparaturkosten", wert: 8200, imAngebot: true },
  { name: "Verdeckte Schäden und Vermessung", wert: 640, imAngebot: false },
  { name: "Wertminderung", wert: 650, imAngebot: false },
  { name: "Nutzungsausfall, 4 Tage", wert: 172, imAngebot: false },
  { name: "Kostenpauschale", wert: 25, imAngebot: false },
];
const angebot = posten.reduce((s, p) => s + (p.imAngebot && p.wert ? p.wert : 0), 0);

const eur = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

export default function GutachtenRechnung() {
  const [gutachten, setGutachten] = useState(true);
  const summe = posten.reduce((s, p) => s + ((gutachten || p.imAngebot) && p.wert ? p.wert : 0), 0);

  return (
    <figure className="bg-white on-light rounded-[26px] shadow-[var(--sh)] overflow-hidden m-0" aria-labelledby="rechnung-titel">
      <div className="relative aspect-[16/10] bg-secondary">
        <Image
          src="/redesign/fall-bmw-118i.webp"
          alt="Grauer BMW 118i von rechts mit eingedrückten und zerkratzten Türen nach einem Unfall in Wilmersdorf"
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          quality={72}
          className="object-cover object-[50%_60%]"
        />
        <span className="absolute left-3 bottom-3 px-3 py-1.5 rounded-full bg-white/95 text-[13px] font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.14)]">
          Beide Türen rechts und Felge hinten: Ersatz
        </span>
      </div>
      <div className="px-6 pt-5 pb-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 id="rechnung-titel" className="font-display font-bold text-[16.5px] tracking-tight">
            Rechenbeispiel BMW 118i
          </h3>
          <Image src="/logos/logo-full-dark.png" alt="" width={453} height={98} className="h-[18px] w-auto" />
        </div>

        <div className="relative grid grid-cols-2 bg-[#f2f2f5] rounded-[10px] p-0.5" role="radiogroup" aria-label="Abrechnung nach">
          <i
            aria-hidden="true"
            className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.16)] transition-transform duration-300 ${gutachten ? "translate-x-full" : ""}`}
          />
          {[
            { label: "Werkstatt-Angebot", v: false },
            { label: "Gutachten", v: true },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              role="radio"
              aria-checked={gutachten === b.v}
              onClick={() => setGutachten(b.v)}
              className="relative z-10 min-h-[40px] text-[14px] font-bold rounded-lg"
            >
              {b.label}
            </button>
          ))}
        </div>

        <ul className="mt-3" aria-live="polite">
          {posten.map((p) => {
            const an = gutachten || p.imAngebot;
            return (
              <li
                key={p.name}
                className={`grid grid-cols-[22px_minmax(0,1fr)_auto] gap-2.5 items-center py-2.5 border-b border-[#e5e5ea] text-[15.5px] ${an ? "" : "text-[#86868b]"}`}
              >
                {an ? (
                  <CheckCircle2 size={20} className="text-ok" aria-label="enthalten" />
                ) : (
                  <MinusCircle size={20} aria-label="nicht enthalten" />
                )}
                <span>{p.name}</span>
                <span className={`tabular-nums whitespace-nowrap text-right ${an ? "font-bold" : "font-medium"}`}>
                  {an ? (p.wert === null ? "wird berechnet" : eur(p.wert)) : "fehlt"}
                </span>
              </li>
            );
          })}
          {gutachten && (
            <li className="grid grid-cols-[22px_minmax(0,1fr)_auto] gap-2.5 items-center py-2.5 text-[15.5px]">
              <CheckCircle2 size={20} className="text-ok" aria-label="enthalten" />
              <span>Gutachterhonorar für Sie</span>
              <span className="tabular-nums font-bold">0 €</span>
            </li>
          )}
        </ul>

        <div className="flex justify-between items-baseline gap-3 mt-1 pt-3 border-t-2 border-ink">
          <span>Ausgewiesen</span>
          <b className="font-display text-[27px] tracking-tight tabular-nums whitespace-nowrap">
            {eur(summe)}
          </b>
        </div>
        {gutachten && (
          <p className="mt-2 text-[15px] font-semibold text-ok">{eur(summe - angebot)} mehr als im Werkstatt-Angebot</p>
        )}
        <p className="text-[13px] text-fg/60 mt-2.5 leading-snug">
          Rechenbeispiel mit gerundeten Werten. Welche Posten Ihnen zustehen und in welcher Höhe, hängt vom Einzelfall ab.{" "}
          <Link href="/faelle/seitenschaden-bmw-118i-wilmersdorf" className="underline underline-offset-2 hover:text-brand">
            Echten BMW-Fall lesen
          </Link>
        </p>
      </div>
    </figure>
  );
}
