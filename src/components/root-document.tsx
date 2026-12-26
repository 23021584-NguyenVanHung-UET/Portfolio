import "@/app/globals.css";
import type { ReactNode } from "react";
import type { Content } from "@/content/vi";
import { themeScript } from "@/lib/theme-script";

export function RootDocument({ t, children }: { t: Content; children: ReactNode }) {
  return (
    <html lang={t.lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body id="top">
        <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/geist-vietnamese.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a href="#main" className="fixed -top-20 left-4 z-40 rounded-3xl bg-button px-5 py-3 text-button-ink focus:top-4">
          {t.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
