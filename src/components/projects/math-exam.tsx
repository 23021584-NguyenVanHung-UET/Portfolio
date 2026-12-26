"use client";

import { motion, type MotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "motion/react";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import type { Content } from "@/content/vi";
import { site } from "@/lib/site";
import { OutLink, ProjectName, Scene, textLink } from "../ui";

type Text = Content["projects"]["exam"];

const LENS = 200;
const FORMULAS: ReactNode[] = [
  <>
    ∫<sub className="leading-none">0</sub>
    <sup className="leading-none">1</sup> x² dx
  </>,
  "x² − 5x + 6 = 0",
  "y = sin x + cos x",
];

function Sheet({ t }: { t: Text }) {
  return (
    <div className="flex flex-col gap-[26px] px-[clamp(20px,3.4vw,48px)] py-10 text-[clamp(21px,2vw,29px)] leading-[1.45] tracking-[-0.02em]">
      {t.questions.map(({ label, text }, index) => (
        <div key={label}>
          <span className="block text-paper-muted">{label}</span>
          {text} {FORMULAS[index]}
        </div>
      ))}
    </div>
  );
}

/* Bản sao của đề thi ở tỉ lệ khác, đặt sao cho điểm dưới tâm kính nằm đúng tâm kính */
function Copy({ t, x, y, zoom, width }: { t: Text; x: MotionValue<number>; y: MotionValue<number>; zoom: number; width: number }) {
  const left = useTransform(x, (value) => LENS / 2 - value * zoom);
  const top = useTransform(y, (value) => LENS / 2 - value * zoom);
  return (
    <motion.div className="absolute top-0 left-0 origin-top-left" style={{ x: left, y: top, scale: zoom, width }}>
      <Sheet t={t} />
    </motion.div>
  );
}

export function MathExam({ t }: { t: Text }) {
  const box = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [question, setQuestion] = useState(1);
  const x = useSpring(0, { stiffness: 260, damping: 30 });
  const y = useSpring(0, { stiffness: 260, damping: 30 });
  const lensX = useTransform(x, (value) => value - LENS / 2);
  const lensY = useTransform(y, (value) => value - LENS / 2);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const place = () => {
      const row = sheet.current?.firstElementChild?.children[1] as HTMLElement | undefined;
      if (!row) return;
      setWidth(element.clientWidth);
      x.jump(Math.min(element.clientWidth * 0.52, element.clientWidth - LENS / 2 - 12));
      y.jump(row.offsetTop + row.offsetHeight * 0.62);
    };
    const observer = new ResizeObserver(place);
    observer.observe(element);
    document.fonts?.ready.then(place);
    return () => observer.disconnect();
  }, [x, y]);

  useMotionValueEvent(y, "change", (value) => {
    const rows = [...(sheet.current?.firstElementChild?.children ?? [])] as HTMLElement[];
    const index = rows.findLastIndex((row) => value > row.offsetTop - 8);
    setQuestion(Math.max(0, index));
  });

  const aim = (event: PointerEvent) => {
    const area = event.currentTarget.getBoundingClientRect();
    const to = { x: event.clientX - area.left, y: event.clientY - area.top };
    if (calm) {
      x.jump(to.x);
      y.jump(to.y);
    } else {
      x.set(to.x);
      y.set(to.y);
    }
  };

  return (
    <article className="mb-[72px] min-w-0 flex-[1_1_100%] min-[861px]:flex-[7_1_0]">
      <Scene
        ref={box}
        className="h-[480px] cursor-none touch-pan-y bg-paper text-paper-ink"
        onPointerDown={aim}
        onPointerMove={(event) => (event.pointerType === "mouse" || event.buttons > 0) && aim(event)}
      >
        <div ref={sheet}>
          <Sheet t={t} />
        </div>
        {/* Rìa kính thu nhỏ hình, giữa kính phóng to */}
        <motion.div
          aria-hidden="true"
          style={{ x: lensX, y: lensY, width: LENS, height: LENS }}
          className={`pointer-events-none absolute top-0 left-0 overflow-hidden rounded-full bg-paper shadow-[0_26px_50px_-16px_rgb(20_70_120/0.45),0_2px_8px_rgb(20_70_120/0.14)] ${width ? "" : "invisible"}`}
        >
          <Copy t={t} x={x} y={y} zoom={0.72} width={width} />
          <div className="absolute inset-0 bg-paper-lens [mask-image:radial-gradient(circle,#000_60%,transparent_68%)]">
            <Copy t={t} x={x} y={y} zoom={1.4} width={width} />
          </div>
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_20%,rgb(255_255_255/0.75),rgb(255_255_255/0)_30%)] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.9),inset_7px_7px_14px_-6px_var(--lens-edge-a),inset_-8px_-8px_16px_-6px_var(--lens-edge-b),inset_0_0_26px_rgb(60_165_240/0.2)]" />
        </motion.div>
        <p aria-live="polite" className="absolute bottom-5 left-5 rounded-3xl bg-white/80 px-5 py-3 font-medium">
          {t.questions[question].status}
        </p>
      </Scene>
      <div className="mt-6">
        <ProjectName>{t.name}</ProjectName>
        <p className="max-w-[36em] text-muted">{t.text}</p>
        <OutLink href={site.mathExam} className={textLink}>
          {t.source}
        </OutLink>
      </div>
    </article>
  );
}
