"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_IMG =
  "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?q=80&w=2400&auto=format&fit=crop";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.25, 0.25]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const metaOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [1, 0, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* backdrop */}
        <motion.div style={{ scale: imgScale, opacity: imgOpacity }} className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Sculptural white facade with flowing balconies"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
        </motion.div>

        {/* title block */}
        <motion.div
          style={{ y: titleY }}
          className="absolute inset-0 flex flex-col items-start justify-end px-5 pb-28 md:px-10 md:pb-24"
        >
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.5em] text-bronze md:mb-6">
            Architect — Prishtina, Kosovo
          </p>
          <h1 className="font-display text-[clamp(3.2rem,12vw,11rem)] font-light leading-[0.9] tracking-tight text-paper">
            Drin
            <span className="text-stroke"> Sallova</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/70 md:mt-8 md:max-w-lg md:text-base">
            Buildings are stories told in concrete, glass and light. Scroll — and let one
            apartment take itself apart for you, layer by layer.
          </p>
        </motion.div>

        {/* right meta column */}
        <motion.div
          style={{ opacity: metaOpacity }}
          className="absolute right-5 bottom-28 hidden flex-col items-end gap-2 text-right md:right-10 md:flex"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-mist">Selected works</p>
          <p className="font-display text-5xl font-light text-paper">12&#8217;&mdash;26&#8217;</p>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          style={{ opacity: metaOpacity }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-mist">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute left-0 top-0 h-4 w-px bg-bronze"
              animate={{ y: [-16, 48] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
