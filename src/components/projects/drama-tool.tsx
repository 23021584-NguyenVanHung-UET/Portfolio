"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/vi";
import { fill } from "@/lib/fill";
import { buttonSolid, Scene } from "../ui";

type Status = "done" | "edited" | "stale" | "running";

const COUNT = 6;
const RUN_MS = 650;
const after = (edited: number): Status[] => Array.from({ length: COUNT }, (_, i) => (i < edited ? "done" : i === edited ? "edited" : "stale"));

const look: Record<Status, string> = {
  done: "bg-step-done",
  edited: "bg-step-edited text-step-edited-ink",
  stale: "bg-step-stale",
  running: "bg-step-done",
};

export function DramaTool({ t, href }: { t: Content["projects"]["drama"]; href: string }) {
  const [steps, setSteps] = useState<Status[]>(() => after(2));
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const edited = steps.indexOf("edited");
  const running = steps.includes("running");

  const edit = (index: number) => {
    clearTimeout(timer.current);
    setSteps(after(index));
  };

  /* Chạy lại lần lượt từ bước ngay sau bước vừa sửa */
  const rerun = (index: number) => {
    setSteps(Array.from({ length: COUNT }, (_, i) => (i < index ? "done" : i === index ? "running" : "stale")));
    timer.current = setTimeout(() => {
      if (index + 1 < COUNT) rerun(index + 1);
      else setSteps(Array.from({ length: COUNT }, () => "done"));
    }, RUN_MS);
  };

  let help = t.allDone;
  if (running) help = t.running;
  else if (edited === COUNT - 1) help = fill(t.last, { step: t.steps[edited] });
  else if (edited >= 0) help = fill(t.changed, { step: t.steps[edited] });

  return (
    <article className="mb-[88px]">
      <Scene className="flex min-h-[680px] flex-col justify-between gap-16 bg-scene bg-rings p-[clamp(16px,3vw,40px)]">
        <dl className="grid gap-2.5 min-[861px]:grid-cols-3">
          {t.metrics.map(({ value, text }) => (
            <div key={value} className="glass relative flex flex-col-reverse justify-end gap-2 rounded-[32px] bg-glass-panel px-6 py-6">
              <dt className="max-w-[22em] text-base text-ink-soft">{text}</dt>
              <dd className="text-[clamp(40px,4.2vw,60px)] leading-none font-normal tracking-[-0.05em]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-2.5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
          {t.steps.map((name, index) => {
            const status = steps[index];
            return (
              <button
                key={name}
                type="button"
                data-status={status}
                onClick={() => edit(index)}
                className={`glass press relative flex min-h-[150px] flex-col justify-between gap-4 rounded-[28px] p-5 text-left leading-[1.3] ${look[status]}`}
              >
                <strong className="text-xl font-[550] tracking-[-0.02em]">{name}</strong>
                <span className="text-base">{t.status[status]}</span>
                {status === "running" && <span aria-hidden="true" className="run-bar" style={{ animationDuration: `${RUN_MS}ms` }} />}
              </button>
            );
          })}
        </div>
        <div className="glass relative flex min-h-16 flex-wrap items-center justify-between gap-x-10 gap-y-2.5 rounded-[32px] bg-glass-bar py-2 pr-2 pl-6">
          <p aria-live="polite" className="my-1.5 flex-[1_1_260px]">
            {help}
          </p>
          {edited >= 0 && edited < COUNT - 1 && (
            <button type="button" onClick={() => rerun(edited + 1)} className="press h-12 rounded-full bg-button px-6 font-[550] whitespace-nowrap text-button-ink">
              {t.rerun}
            </button>
          )}
        </div>
        </div>
      </Scene>
      <div className="mt-7 flex flex-wrap items-start justify-between gap-x-[72px] gap-y-6">
        <div className="flex-[1_1_420px]">
          <h3 className="text-[clamp(28px,3vw,42px)] leading-[1.2] font-[550] tracking-[-0.035em]">{t.name}</h3>
          <p className="mt-1 mb-3 font-medium">{t.org}</p>
          <p className="max-w-[40em] text-lg leading-[1.55] text-muted">{t.text}</p>
          <p className="mt-3 max-w-[40em] text-ink-soft">{t.stack}</p>
        </div>
        <Link href={href} className={buttonSolid}>
          {t.more}
        </Link>
      </div>
    </article>
  );
}
