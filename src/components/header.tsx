"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/vi";
import { sections, site, type SectionId } from "@/lib/site";
import { setTheme, useTheme } from "@/lib/use-theme";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;
const tool = "inline-flex h-[46px] min-w-11 items-center justify-center rounded-full px-2.5 font-medium transition-colors hover:text-accent";

/* home: trang chủ của ngôn ngữ hiện tại. other: trang này ở ngôn ngữ kia. */
export function Header({ t, home, other, onHome = false }: { t: Content["nav"]; home: string; other: string; onHome?: boolean }) {
  const to = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  const theme = useTheme();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <header ref={header} className="sticky top-4 z-20 mx-[clamp(12px,3vw,40px)] mt-4 mb-[-76px] h-[60px]">
        <nav aria-label={t.label} className="glass relative mx-auto flex h-[60px] max-w-[960px] items-center justify-between gap-1 rounded-full bg-glass-nav pr-[7px] pl-5 text-base min-[861px]:gap-3 min-[861px]:pl-6">
          <a href={onHome ? "#top" : home} className="inline-flex min-h-11 items-center text-[17px] font-semibold whitespace-nowrap">
            {site.name}
          </a>

          <div className="hidden min-[861px]:flex">
            {sections.map((id) => (
              <a
                key={id}
                href={to(id)}
                aria-current={active === id ? "true" : undefined}
                className={`relative inline-flex min-h-[46px] items-center px-3 transition-colors hover:text-ink min-[1100px]:px-4 ${active === id ? "text-ink" : "text-muted"}`}
              >
                {active === id && <motion.span layoutId="nav-active" className="absolute inset-x-0 inset-y-[3px] rounded-full bg-tile shadow-[inset_0_0_0_1px_var(--line)] dark:shadow-none" />}
                <span className="relative">{t[id]}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center">
            <a href={onHome && active ? `${other}#${active}` : other} lang={t.otherLang.toLowerCase()} aria-label={t.otherLangLabel} className={tool}>
              {t.otherLang}
            </a>
            <button type="button" className={tool} aria-label={theme === "dark" ? t.toLight : t.toDark} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              <MoonIcon />
              <SunIcon />
            </button>
            <button ref={toggle} type="button" className={`${tool} min-[861px]:hidden`} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
              {open ? t.close : t.menu}
            </button>
            <a href={to("contact")} className="press ml-1.5 hidden h-[46px] items-center rounded-full bg-button px-[22px] font-[550] whitespace-nowrap text-button-ink min-[861px]:inline-flex">
              {t.contact}
            </a>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="menu"
              className="glass absolute inset-x-0 top-[70px] flex origin-top flex-col rounded-[28px] bg-glass-menu p-2.5 text-[19px] min-[861px]:hidden"
              initial={{ opacity: 0, scaleY: 0.86, y: -10 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.92, y: -8, transition: { duration: 0.14 } }}
            >
              {[...sections, "contact" as const].map((id) => (
                <a key={id} href={to(id)} className="px-4 py-3" onClick={() => setOpen(false)}>
                  {t[id]}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}

/* Mục đang nằm giữa màn hình */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="dark:hidden">
      <path d="M16.8 12.1A7.2 7.2 0 0 1 7.9 3.2a7.2 7.2 0 1 0 8.9 8.9Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="hidden dark:block">
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 1.8v1.7M10 16.5v1.7M1.8 10h1.7M16.5 10h1.7M4.2 4.2l1.2 1.2M14.6 14.6l1.2 1.2M4.2 15.8l1.2-1.2M14.6 5.4l1.2-1.2" />
    </svg>
  );
}
