"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import FloorPlan from "./FloorPlan";

const STAGES = [
  {
    n: "01",
    title: "The Shell",
    text: "Every project begins as a silhouette against the sky — mass, rhythm, restraint.",
  },
  {
    n: "02",
    title: "The Light",
    text: "Peel the facade away and the real material appears: daylight, framed and choreographed.",
  },
  {
    n: "03",
    title: "The Plan",
    text: "Underneath it all, a single drawing decides how life will move through the rooms.",
  },
  {
    n: "04",
    title: "The Detail",
    text: "And in the end, architecture survives in the details — where structure becomes sculpture.",
  },
];

const IMG_EXTERIOR =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2400&auto=format&fit=crop";
const IMG_INTERIOR =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2400&auto=format&fit=crop";
const IMG_DETAIL =
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=2400&auto=format&fit=crop";

export default function Anatomy() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // each following layer wipes up over the previous one
  const interiorClip = useTransform(
    scrollYProgress,
    [0.16, 0.32, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const planClip = useTransform(
    scrollYProgress,
    [0.4, 0.54, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const detailClip = useTransform(
    scrollYProgress,
    [0.8, 0.93, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );

  const interiorScale = useTransform(scrollYProgress, [0.16, 0.36, 1], [1.12, 1, 1]);
  const detailScale = useTransform(scrollYProgress, [0.8, 0.97, 1], [1.12, 1, 1]);
  const exteriorScale = useTransform(scrollYProgress, [0, 0.32, 1], [1, 1.08, 1.08]);

  const planProgress = useTransform(scrollYProgress, [0.46, 0.82, 1], [0, 1, 1]);
  const barHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const s = v < 0.24 ? 0 : v < 0.47 ? 1 : v < 0.86 ? 2 : 3;
    setStage(s);
  });

  const current = STAGES[stage];

  return (
    <section ref={ref} id="anatomy" className="relative h-[520vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* layer 1 — exterior */}
        <motion.div className="absolute inset-0" style={{ scale: exteriorScale }}>
          <img
            src={IMG_EXTERIOR}
            alt="Residence exterior at dusk"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/35" />
        </motion.div>

        {/* layer 2 — interior */}
        <motion.div className="absolute inset-0" style={{ clipPath: interiorClip }}>
          <motion.div className="absolute inset-0" style={{ scale: interiorScale }}>
            <img
              src={IMG_INTERIOR}
              alt="Light-filled living interior"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/30" />
          </motion.div>
        </motion.div>

        {/* layer 3 — the plan */}
        <motion.div
          className="absolute inset-0 bg-ink-2"
          style={{ clipPath: planClip }}
        >
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(236,232,224,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(236,232,224,0.6) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="flex h-full w-full items-center justify-center p-6 pt-20 md:p-16">
            <FloorPlan
              progress={planProgress}
              className="max-h-full w-full max-w-4xl text-paper"
            />
          </div>
        </motion.div>

        {/* layer 4 — the detail */}
        <motion.div className="absolute inset-0" style={{ clipPath: detailClip }}>
          <motion.div className="absolute inset-0" style={{ scale: detailScale }}>
            <img
              src={IMG_DETAIL}
              alt="Sculptural spiral structure detail"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/35" />
          </motion.div>
        </motion.div>

        {/* caption rail */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-5 pb-8 pt-24 md:px-10 md:pb-10">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-xl">
              <motion.div
                key={current.n}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.5em] text-bronze">
                  Anatomy of a home — {current.n} / 04
                </p>
                <h2 className="font-display text-4xl font-light text-paper md:text-6xl">
                  {current.title}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70 md:text-base">
                  {current.text}
                </p>
              </motion.div>
            </div>

            {/* stage index, desktop */}
            <div className="hidden shrink-0 items-center gap-6 md:flex">
              <ol className="flex flex-col gap-3 text-right">
                {STAGES.map((s, i) => (
                  <li
                    key={s.n}
                    className={`text-[11px] uppercase tracking-[0.3em] transition-colors duration-300 ${
                      i === stage ? "text-bronze" : "text-paper/35"
                    }`}
                  >
                    {s.n} — {s.title}
                  </li>
                ))}
              </ol>
              <div className="relative h-28 w-px bg-line">
                <motion.div
                  className="absolute left-0 top-0 w-px bg-bronze"
                  style={{ height: barHeight }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
