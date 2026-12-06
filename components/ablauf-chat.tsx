"use client";

import { useEffect, useRef } from "react";

/* Animiertes Handy im Abschnitt "So läuft es ab": ein Beispiel-Chat vom Unfallfoto
   bis zur Auszahlung. Reine Illustration, daher für Screenreader und Suchmaschinen
   nur mit einer Beschreibung versehen. Skript (ca. 90 KB gzip) und Stylesheet werden
   erst geladen, wenn der Abschnitt in die Nähe des sichtbaren Bereichs kommt,
   damit die Ladezeit der Seite nicht leidet. */
export default function AblaufChat() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/redesign/ablauf-chat.css";
      document.head.appendChild(css);
      const js = document.createElement("script");
      js.src = "/redesign/ablauf-chat.js";
      js.async = true;
      document.body.appendChild(js);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      className="m-0 w-full max-w-[420px] mx-auto"
      role="img"
      aria-label="Beispiel: Chat mit dem Gutachter vom Unfallfoto bis zur Auszahlung durch die Versicherung"
    >
      {/* Platzhalter in der Höhe der Animation, damit beim Nachladen nichts springt */}
      <div ref={ref} id="ablauf-demo" className="min-h-[580px] min-[420px]:min-h-[620px]" />
    </figure>
  );
}
