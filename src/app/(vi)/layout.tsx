import type { ReactNode } from "react";
import { RootDocument } from "@/components/root-document";
import { vi } from "@/content/vi";
import { pageMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(vi);

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument t={vi}>{children}</RootDocument>;
}
