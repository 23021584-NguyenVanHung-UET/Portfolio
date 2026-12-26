import type { ComponentProps, ReactNode } from "react";

const buttonBase = "inline-flex h-[54px] items-center justify-center rounded-full px-7 font-[550] whitespace-nowrap press";
export const buttonSolid = `${buttonBase} bg-button text-button-ink`;
export const buttonGlass = `${buttonBase} glass relative bg-glass-ghost text-ink`;

export function OutLink({ children, className = "", ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener" className={className} {...props}>
      {children}
    </a>
  );
}

export const textLink =
  "inline-flex min-h-12 items-center underline decoration-underline underline-offset-[6px] transition-colors hover:text-accent";

/* Khung hình của từng dự án, tự đặt màu nền và ảnh nền khi dùng */
export function Scene({ className = "", children, ...props }: ComponentProps<"div">) {
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-cover bg-center ${className}`} {...props}>
      {children}
    </div>
  );
}

export function ProjectName({ children }: { children: ReactNode }) {
  return <h3 className="mb-1.5 text-2xl leading-[1.3] font-[550] tracking-[-0.025em]">{children}</h3>;
}

export function HowBuilt({ label, items }: { label: string; items: string[] }) {
  return (
    <details className="group flex-[1_1_320px]">
      <summary className="flex min-h-12 items-center justify-between border-b border-line">
        {label}
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="text-icon transition-transform duration-300 ease-spring group-open:rotate-45">
          <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </summary>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-[18px] text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
