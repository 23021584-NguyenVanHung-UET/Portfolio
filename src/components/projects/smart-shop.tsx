"use client";

import { motion, MotionConfig } from "motion/react";
import { useState } from "react";
import type { Content } from "@/content/vi";
import { site } from "@/lib/site";
import { OutLink, ProjectName, Scene, textLink } from "../ui";

export function SmartShop({ t }: { t: Content["projects"]["shop"] }) {
  const [step, setStep] = useState(1);

  return (
    <article className="mb-[72px] min-w-0 flex-[1_1_100%] min-[861px]:flex-[5_1_0]">
      <Scene className="flex h-[480px] flex-col justify-center gap-[22px] bg-scene bg-water p-6 text-paper-ink">
        <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 380, damping: 26 }}>
          <div
            role="group"
            aria-label={t.flow}
            className="glass relative grid h-16 grid-cols-3 rounded-full bg-white/30 p-1.5 shadow-[inset_0_1px_1px_#fff,inset_0_-6px_14px_rgb(90_175_230/0.2),0_24px_44px_-18px_rgb(30_110_170/0.36)]"
          >
            {t.steps.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={index === step} onClick={() => setStep(index)} className="relative rounded-full text-base font-[550] whitespace-nowrap">
                {index === step && (
                  <motion.span
                    layoutId="auth-thumb"
                    className="absolute inset-0 rounded-full bg-white/90 shadow-[inset_0_-3px_8px_rgb(90_175_230/0.24),0_6px_16px_-4px_rgb(30_110_170/0.34)]"
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            ))}
          </div>
        </MotionConfig>
        <p aria-live="polite" className="mx-auto min-h-[78px] max-w-[21em] text-center leading-normal font-[450]">
          {t.steps[step].text}
        </p>
      </Scene>
      <div className="mt-6">
        <ProjectName>{t.name}</ProjectName>
        <p className="max-w-[36em] text-muted">{t.text}</p>
        <OutLink href={site.smartShop} className={textLink}>
          {t.source}
        </OutLink>
      </div>
    </article>
  );
}
