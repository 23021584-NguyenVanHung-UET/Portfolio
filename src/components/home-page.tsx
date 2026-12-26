import type { ReactNode } from "react";
import type { Content } from "@/content/vi";
import { site } from "@/lib/site";
import { CopyEmail } from "./copy-email";
import { Header } from "./header";
import { Hero } from "./hero";
import { DramaTool } from "./projects/drama-tool";
import { MathExam } from "./projects/math-exam";
import { ScoreExplorer } from "./projects/score-explorer";
import { SmartShop } from "./projects/smart-shop";
import { OutLink, Scene } from "./ui";

export function HomePage({ t }: { t: Content }) {
  const vi = t.lang === "vi";
  return (
    <>
      <Header t={t.nav} home={vi ? "/" : "/en"} other={vi ? "/en" : "/"} onHome />
      <main id="main">
        <Hero t={t.hero} />

        <section id="projects" className="gutter pt-[110px]">
          <div className="shell">
            <h2 className="mb-11 text-[clamp(36px,4.2vw,60px)] leading-[1.12] font-medium tracking-[-0.045em] text-balance">{t.projects.title}</h2>
            <DramaTool t={t.projects.drama} href={vi ? "/projects/dramatool" : "/en/projects/dramatool"} />
            <ScoreExplorer t={t.projects.score} how={t.projects.how} />
            <div className="flex flex-wrap gap-x-6">
              <SmartShop t={t.projects.shop} />
              <MathExam t={t.projects.exam} />
            </div>
          </div>
        </section>

        <section id="about" className="gutter pt-[78px]">
          <div className="shell">
            <Statement lines={t.about.title} />
            <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-14 gap-y-5 text-lg leading-[1.55] text-muted">
              {t.about.text.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </section>

        <Row id="experience" title={t.experience.title} className="pt-[130px]">
          <div className="flex flex-col gap-14">
            {t.experience.jobs.map(({ role, meta, items }) => (
              <article key={role}>
                <h3 className="text-2xl leading-[1.3] font-[550] tracking-[-0.025em]">{role}</h3>
                <p className="mt-1.5 mb-[22px] text-muted">{meta}</p>
                <ul className="flex max-w-[42em] list-disc flex-col gap-3 pl-[18px] text-lg leading-[1.55] text-ink-soft">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Row>

        <Row id="skills" title={t.skills.title} className="pt-[100px] pb-[130px]">
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-12 gap-y-8">
            {t.skills.groups.map(({ name, items }) => (
              <div key={name}>
                <dt className="font-[550]">{name}</dt>
                <dd className="mt-1 text-muted">{items}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </main>

      <Contact t={t.contact} />
    </>
  );
}

function Statement({ lines }: { lines: string[] }) {
  return (
    <h2 className="text-[clamp(38px,5.6vw,80px)] leading-[1.12] font-medium tracking-[-0.05em]">
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h2>
  );
}

function Row({ id, title, className, children }: { id: string; title: string; className: string; children: ReactNode }) {
  return (
    <section id={id} className={`gutter ${className}`}>
      <div className="shell flex flex-wrap gap-x-14 gap-y-7 border-t border-line pt-9">
        <h2 className="flex-[1_1_280px] text-[clamp(28px,2.8vw,40px)] leading-[1.15] font-medium tracking-[-0.04em]">{title}</h2>
        <div className="flex-[2.1_1_320px]">{children}</div>
      </div>
    </section>
  );
}

function Contact({ t }: { t: Content["contact"] }) {
  const tile = "press flex min-h-[82px] flex-col justify-center rounded-[26px] bg-tile px-5 py-[15px]";
  return (
    <footer id="contact" className="px-[clamp(12px,5vw,72px)] pb-8">
      <Scene className="shell flex min-h-[640px] flex-col justify-between gap-16 bg-scene bg-silk px-[clamp(16px,4.4vw,64px)] py-[clamp(28px,4.4vw,64px)]">
        <div>
          <Statement lines={t.title} />
          <p className="mt-5 max-w-[30em] text-[19px] leading-[1.55]">{t.text}</p>
        </div>
        <div className="glass relative rounded-[36px] bg-glass-panel p-2.5">
          <div className="flex flex-wrap items-center gap-3 pt-2 pr-1.5 pb-4 pl-[18px]">
            <a href={`mailto:${site.email}`} className="inline-flex min-h-[54px] flex-[1_1_240px] items-center text-[clamp(20px,2.6vw,36px)] font-medium tracking-[-0.03em]">
              {site.email}
            </a>
            <CopyEmail copy={t.copy} copied={t.copied} />
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-2">
            <a href={site.phoneHref} className={tile}>
              <Pair label={t.phone} value={site.phone} />
            </a>
            <OutLink href={site.github} className={tile}>
              <Pair label="GitHub" value={site.githubName} />
            </OutLink>
            <OutLink href={site.facebook} className={tile}>
              <Pair label="Facebook" value={site.name} />
            </OutLink>
          </div>
        </div>
      </Scene>
      <p className="shell mt-7 text-base text-muted">© 2026 {site.name}</p>
    </footer>
  );
}

function Pair({ label, value }: { label: string; value: string }) {
  return (
    <>
      <span className="text-[15px] text-ink-soft">{label}</span>
      <strong className="font-[550]">{value}</strong>
    </>
  );
}
