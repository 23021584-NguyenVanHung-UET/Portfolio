import Link from "next/link";
import { Header } from "@/components/header";
import { buttonSolid } from "@/components/ui";
import { vi } from "@/content/vi";

export default function NotFound() {
  return (
    <>
    <Header t={vi.nav} home="/" other="/en" />
    <main id="main" className="gutter flex min-h-[80vh] flex-col items-start justify-center gap-6 pt-28">
      <h1 className="text-[clamp(38px,5.6vw,80px)] leading-[1.12] font-medium tracking-[-0.05em]">Trang này không tồn tại</h1>
      <p className="text-lg text-muted">Đường dẫn có thể đã đổi hoặc bị gõ sai. This page does not exist.</p>
      <Link href="/" className={buttonSolid}>
        Về trang chủ
      </Link>
    </main>
    </>
  );
}
