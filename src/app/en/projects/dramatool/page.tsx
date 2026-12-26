import { DramaToolPage } from "@/components/projects/drama-tool-page";
import { dramatool } from "@/content/dramatool";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...dramatool.en, vi: "/projects/dramatool", en: "/en/projects/dramatool" });

export default function Page() {
  return <DramaToolPage t={dramatool.en} nav={en.nav} />;
}
