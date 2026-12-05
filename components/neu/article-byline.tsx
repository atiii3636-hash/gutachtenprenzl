import Link from "next/link";

// Autorenzeile unter der Artikel-H1: die Person statt der Organisation, dazu ein
// vollständiges Datum. Das Gegenstück im Schema ist ARTICLE_AUTHOR in lib/seo.ts,
// dort hängt auch der Befähigungsnachweis an der Person (layout.tsx).
// `modified` bekommt das dateModified aus dem Article-Schema der Seite, damit
// sichtbares und maschinenlesbares Datum nie auseinanderlaufen.
export default function ArticleByline({ modified }: { modified: string }) {
  const [y, m, d] = modified.split("-");
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-white/60 text-[13px]">
      <span>Von</span>
      <Link href="/ueber-uns" className="text-white/85 hover:text-white transition-colors font-semibold">
        Atakan Arslan
      </Link>
      <span>· Kfz-Sachverständiger in Berlin · Stand:</span>
      <time dateTime={modified}>{`${d}.${m}.${y}`}</time>
    </div>
  );
}
