import type { Metadata, Viewport } from "next";
import { site } from "./site";

/* vi và en là đường dẫn của cùng một trang ở hai ngôn ngữ */
export function pageMetadata({ lang, title, description, vi = "/", en = "/en" }: { lang: string; title: string; description: string; vi?: string; en?: string }): Metadata {
  const path = lang === "vi" ? vi : en;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: path, languages: { vi, en, "x-default": vi } },
    openGraph: { type: "website", url: path, title, description, siteName: site.name, locale: lang === "vi" ? "vi_VN" : "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hưng Nguyễn, Software Developer" }] },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#f4faff" };
