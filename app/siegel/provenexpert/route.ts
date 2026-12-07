/* ProvenExpert-Bewertungssiegel über den eigenen Server ausliefern.
   So lädt der Browser der Besucher nichts von provenexpert.com (keine IP-Übertragung
   an Dritte, kein Cookie-Hinweis nötig). Das Bild wird stündlich neu geholt,
   damit Bewertungszahl und Note aktuell bleiben. */

// Dynamisch, damit der Build nicht vom Fremdserver abhängt; das CDN cacht per Cache-Control.
export const dynamic = "force-dynamic";

const QUELLE =
  "https://images.provenexpert.com/39/7e/54a80aa8036749c03c897428312f/widget_square_180_de_0.png";

export async function GET() {
  let res: Response;
  try {
    res = await fetch(QUELLE, { next: { revalidate: 3600 } });
  } catch {
    return new Response(null, { status: 502 });
  }
  if (!res.ok) return new Response(null, { status: 502 });
  return new Response(await res.arrayBuffer(), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
