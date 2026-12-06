import type { Metadata } from "next";
import RatgeberPageTemplate from "@/components/ratgeber-page-template";
import { getRatgeber } from "@/lib/ratgeber-content";
import { pageMetadata } from "@/lib/seo";

const content = getRatgeber("wie-lange-dauert-unfallgutachten");

export const metadata: Metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: "/wie-lange-dauert-unfallgutachten",
  keywords: content.keywords,
});

export default function Seite() {
  return <RatgeberPageTemplate content={content} />;
}
