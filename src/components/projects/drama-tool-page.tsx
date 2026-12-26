import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudy } from "@/content/dramatool";
import type { Content } from "@/content/vi";
import { site } from "@/lib/site";
import { Header } from "../header";
import { buttonSolid, Scene, textLink } from "../ui";

const h2 = "text-[clamp(28px,3.2vw,46px)] leading-[1.15] font-medium tracking-[-0.04em] text-balance";
const node = "glass relative rounded-[28px] bg-glass-panel px-6 py-5";

export function DramaToolPage({ t, nav }: { t: CaseStudy; nav: Content["nav"] }) {
  const vi = t.lang === "vi";
  const home = vi ? "/" : "/en";

  return (
    <>
      <Header t={nav} home={home} other={vi ? "/en/projects/dramatool" : "/projects/dramatool"} />
      <main id="main" className="gutter pt-[150px] pb-20">
        <div className="shell flex flex-col gap-[clamp(88px,10vw,140px)]">
          <header>
            <Link href={`${home}#projects`} className={textLink}>
              {t.back}
            </Link>
            <h1 className="mt-3 -ml-[0.04em] text-[clamp(44px,8.4vw,124px)] leading-[1.05] font-medium tracking-[-0.055em]">DramaTool Server</h1>
            <p className="mt-7 max-w-[34em] text-[clamp(19px,1.7vw,24px)] leading-normal text-muted">{t.lead}</p>
            <dl className="mt-12 grid gap-x-14 gap-y-7 border-t border-line pt-7 min-[861px]:grid-cols-3">
              {t.facts.map(({ name, text }) => (
                <div key={name}>
                  <dt className="font-[550]">{name}</dt>
                  <dd className="mt-1 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </header>

          <Split title={t.problem.title} text={t.problem.text} />

          <section>
            <h2 className={h2}>{t.architecture.title}</h2>
            <p className="mt-4 mb-9 max-w-[42em] text-lg leading-[1.55] text-muted">{t.architecture.text}</p>
            <Architecture t={t.architecture} />
          </section>

          <section>
            <h2 className={h2}>{t.pipeline.title}</h2>
            <p className="mt-4 mb-9 max-w-[42em] text-lg leading-[1.55] text-muted">{t.pipeline.text}</p>
            <ol className="grid gap-x-14 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3">
              {t.pipeline.steps.map(({ name, text }, index) => (
                <li key={name} className="flex gap-5 border-t border-line py-6">
                  <span className="w-7 flex-none text-2xl leading-[1.3] text-icon tabular-nums">{index + 1}</span>
                  <div>
                    <h3 className="text-xl leading-[1.3] font-[550] tracking-[-0.02em]">{name}</h3>
                    <p className="mt-1.5 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <Split title={t.state.title} text={t.state.text}>
            <Scene className="mt-9 bg-paper bg-water p-[clamp(16px,2.4vw,28px)] text-paper-ink">
              <ol className="flex flex-col gap-2">
                {t.state.flow.map(({ name, text }) => (
                  <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-6 rounded-[22px] bg-white/70 px-5 py-3.5">
                    <strong className="font-[550]">{name}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 rounded-[22px] bg-paper-ink px-5 py-3.5 text-white">
                <strong className="font-[550]">{t.state.stale.name}</strong>
                <span>{t.state.stale.text}</span>
              </p>
            </Scene>
          </Split>

          <Split title={t.prompts.title} text={t.prompts.text}>
            {t.prompts.bars.map((group) => (
              <Bars key={group.name} {...group} />
            ))}
          </Split>

          <Split title={t.measure.title} text={t.measure.text}>
            <Bars rows={t.measure.rows} />
            <Numbers items={t.measure.runs} />
          </Split>

          <Split title={t.load.title} text={t.load.text}>
            {t.load.bars.map((group) => (
              <Bars key={group.name} {...group} />
            ))}
          </Split>

          <Split title={t.money.title}>
            <ul className="flex list-disc flex-col gap-4 pl-[18px] text-lg leading-[1.55] text-ink-soft">
              {t.money.text.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </Split>

          <Split title={t.quality.title} text={[t.quality.text]}>
            <Numbers items={t.quality.numbers} />
          </Split>

          <Scene className="flex flex-col items-start gap-6 bg-scene bg-silk px-[clamp(20px,4.4vw,64px)] py-[clamp(36px,5vw,72px)]">
            <h2 className={h2}>{t.closing.title}</h2>
            <p className="max-w-[34em] text-[19px] leading-[1.55]">{t.closing.text}</p>
            <a href={`mailto:${site.email}`} className="text-[clamp(20px,2.4vw,32px)] font-medium tracking-[-0.03em]">
              {site.email}
            </a>
            <Link href={`${home}#contact`} className={buttonSolid}>
              {t.closing.action}
            </Link>
          </Scene>
        </div>
      </main>
    </>
  );
}

function Split({ title, text = [], children }: { title: string; text?: string[]; children?: ReactNode }) {
  return (
    <section className="flex flex-wrap gap-x-14 gap-y-7 border-t border-line pt-9">
      <h2 className={`flex-[1_1_300px] ${h2}`}>{title}</h2>
      <div className="min-w-0 flex-[1.7_1_340px]">
        <div className="flex flex-col gap-4 text-lg leading-[1.6] text-muted">
          {text.map((paragraph) => (
            <p key={paragraph} className="max-w-[42em]">
              {paragraph}
            </p>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

function Bars({ name, rows }: { name?: string; rows: { label: string; value: string; share: number }[] }) {
  return (
    <figure className="mt-9">
      {name && <figcaption className="mb-3 font-[550]">{name}</figcaption>}
      <dl className="flex flex-col gap-3">
        {rows.map(({ label, value, share }, index) => (
          <div key={label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4">
              <dt className="text-muted">{label}</dt>
              <dd className="text-xl font-[550] tracking-[-0.02em] tabular-nums">{value}</dd>
            </div>
            <div aria-hidden="true" className={`h-3 min-w-3 rounded-full ${index ? "bg-button" : "bg-line"}`} style={{ width: `${share}%` }} />
          </div>
        ))}
      </dl>
    </figure>
  );
}

function Numbers({ items }: { items: { value: string; text: string }[] }) {
  return (
    <dl className="mt-10 grid gap-x-10 gap-y-7 min-[600px]:grid-cols-3">
      {items.map(({ value, text }) => (
        <div key={text} className="flex flex-col-reverse justify-end gap-2">
          <dt className="text-muted">{text}</dt>
          <dd className="text-[clamp(34px,3.4vw,48px)] leading-none font-normal tracking-[-0.045em]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Architecture({ t }: { t: CaseStudy["architecture"] }) {
  return (
    <Scene className="bg-scene bg-beams p-[clamp(16px,4vw,56px)]">
      <div className="grid gap-x-4 min-[700px]:grid-cols-2">
        {t.clients.map(({ name, text, link }) => (
          <div key={name} className="flex flex-col">
            <div className={`${node} flex-1`}>
              <h3 className="text-xl font-[550] tracking-[-0.02em]">{name}</h3>
              <p className="text-ink-soft">{text}</p>
            </div>
            <Wire label={link} />
          </div>
        ))}
      </div>
      <div className="glass relative rounded-[36px] bg-glass-panel p-[clamp(12px,1.6vw,20px)]">
        <h3 className="px-3 pt-2 pb-4 text-[clamp(24px,2.4vw,32px)] font-[550] tracking-[-0.03em]">{t.server}</h3>
        <dl className="grid gap-2 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-4">
          {t.layers.map(({ name, text }) => (
            <div key={name} className="rounded-[22px] bg-tile px-5 py-4">
              <dt className="text-lg font-[550]">{name}</dt>
              <dd className="mt-1 text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Wire />
      <div className="grid gap-4 min-[700px]:grid-cols-3">
        {t.stores.map(({ name, text }) => (
          <div key={name} className={node}>
            <h3 className="text-xl font-[550] tracking-[-0.02em]">{name}</h3>
            <p className="text-ink-soft">{text}</p>
          </div>
        ))}
      </div>
    </Scene>
  );
}

/* Đường nối giữa hai tầng của sơ đồ */
function Wire({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center">
      <span aria-hidden="true" className="h-5 w-0.5 bg-ink" />
      {label && <span className="rounded-full bg-ink px-4 py-1.5 text-[15px] font-medium text-bg">{label}</span>}
      {label && <span aria-hidden="true" className="h-5 w-0.5 bg-ink" />}
    </div>
  );
}
