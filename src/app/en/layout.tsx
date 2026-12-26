import type { ReactNode } from "react";
import { RootDocument } from "@/components/root-document";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(en);

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument t={en}>{children}</RootDocument>;
}
