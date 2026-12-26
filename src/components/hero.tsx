"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Content } from "@/content/vi";
import { site } from "@/lib/site";
import { GlassH } from "./glass-h";
import { buttonGlass, buttonSolid, OutLink } from "./ui";

export function Hero({ t }: { t: Content["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  /* Khi cuộn, chữ H lùi lại chậm hơn phần chữ */
  const y = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 150]);

  return (
    <section ref={ref} className="hero gutter relative flex flex-col justify-end overflow-hidden pb-16">
      <motion.div className="hero-stage absolute aspect-square" style={{ y }} aria-hidden="true">
        <GlassH />
      </motion.div>
      <p className="hero-tag glass absolute rounded-[28px] bg-glass-tag px-6 py-4 leading-[1.4]">
        <strong className="block font-[550]">{t.status}</strong>
        <span className="text-base text-ink-soft">{t.school}</span>
      </p>
      <div className="shell pointer-events-none relative">
        <h1 className="-ml-[0.05em] text-[clamp(64px,10.4vw,150px)] leading-[1.08] font-medium tracking-[-0.055em]">
          Hưng
          <br />
          Nguyễn
        </h1>
        <p className="hero-text mt-[26px] text-[clamp(19px,1.6vw,22px)] leading-normal text-muted">{t.text}</p>
        <div className="pointer-events-auto mt-8 flex w-fit flex-wrap gap-2.5">
          <a href="#projects" className={buttonSolid}>
            {t.work}
          </a>
          <OutLink href={site.cv} className={buttonGlass}>
            {t.cv}
          </OutLink>
        </div>
      </div>
    </section>
  );
}
