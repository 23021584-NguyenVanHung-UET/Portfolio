"use client";

import { useState } from "react";
import type { Content } from "@/content/vi";
import { fill } from "@/lib/fill";
import { site } from "@/lib/site";
import { HowBuilt, OutLink, ProjectName, Scene } from "../ui";

type Text = Content["projects"]["score"];

function hint(t: Text, value: string) {
  const province = Number(value.slice(0, 2));
  if (!value) return t.hint;
  if (value.length >= 2 && (province < 1 || province > 34)) return t.badProvince;
  if (value.length === 7) return t.missingOne;
  if (value.length < 8) return fill(t.missing, { n: 8 - value.length });
  return fill(t.valid, { province: value.slice(0, 2), serial: value.slice(2) });
}

export function ScoreExplorer({ t, how }: { t: Text; how: string }) {
  const [value, setValue] = useState("");

  return (
    <article className="mb-[72px]">
      <Scene className="flex min-h-[580px] flex-wrap content-center items-stretch justify-center gap-4 bg-scene bg-beams px-[clamp(16px,4vw,56px)] py-8">
        <div className="glass relative min-w-0 flex-[0_1_560px] rounded-[36px] bg-glass-panel px-7 pt-[30px] pb-7">
          <p className="mb-5 text-[clamp(22px,2.1vw,28px)] leading-tight font-[550] tracking-[-0.025em]">{t.lookup}</p>
          <label htmlFor="sbd" className="mb-2 block text-ink-soft">
            {t.field}
          </label>
          <div className="flex flex-wrap gap-2.5">
            <input
              id="sbd"
              value={value}
              onChange={(event) => setValue(event.target.value.replace(/\D/g, "").slice(0, 8))}
              inputMode="numeric"
              autoComplete="off"
              placeholder={t.placeholder}
              aria-describedby="sbd-hint"
              className="h-[58px] min-w-0 flex-[1_1_200px] rounded-full border border-field-line bg-field px-6 text-xl tracking-[0.04em] tabular-nums placeholder:text-placeholder"
            />
            <OutLink href={site.scoreExplorer} className="press inline-flex h-[58px] items-center rounded-full bg-button px-7 font-[550] whitespace-nowrap text-button-ink">
              {t.open}
            </OutLink>
          </div>
          <p id="sbd-hint" aria-live="polite" className="mt-4 min-h-[26px] text-ink-soft">
            {hint(t, value)}
          </p>
        </div>
        <div className="glass relative flex min-h-[180px] flex-[0_1_560px] flex-col justify-between gap-5 rounded-[36px] bg-glass-panel p-7 min-[861px]:flex-[0_1_250px]">
          <strong className="text-[56px] leading-none font-normal tracking-[-0.05em]">{t.count}</strong>
          <span className="text-ink-soft">{t.countText}</span>
        </div>
      </Scene>
      <div className="mt-6 flex flex-wrap gap-x-[72px] gap-y-4">
        <div className="flex-[1_1_320px]">
          <ProjectName>{t.name}</ProjectName>
          <p className="max-w-[36em] text-muted">{t.text}</p>
        </div>
        <HowBuilt label={how} items={t.how} />
      </div>
    </article>
  );
}
