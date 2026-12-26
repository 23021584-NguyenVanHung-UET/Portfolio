import { DramaToolPage } from "@/components/projects/drama-tool-page";
import { dramatool } from "@/content/dramatool";
import { vi } from "@/content/vi";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...dramatool.vi, vi: "/projects/dramatool", en: "/en/projects/dramatool" });

export default function Page() {
  return <DramaToolPage t={dramatool.vi} nav={vi.nav} />;
}
