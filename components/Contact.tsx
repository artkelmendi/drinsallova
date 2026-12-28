"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LogoD from "./LogoD";
import DevartLine from "./DevartLine";

const IMG_BG =
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2400&auto=format&fit=crop";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const imgOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.13]);
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden">
      <motion.div className="absolute inset-0" style={{ opacity: imgOpacity }}>
        <img src={IMG_BG} alt="" aria-hidden className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      </motion.div>

      <motion.div
        style={{ y }}
        className="relative mx-auto flex min-h-[90vh] max-w-[1600px] flex-col justify-center px-5 py-28 md:px-10"
      >
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.5em] text-bronze">
          Next project
        </p>
        <h2 className="max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-light leading-[1.02]">
          Let&#8217;s draw the first
          <span className="italic text-bronze"> line </span>
          together.
        </h2>

        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-center md:gap-14">
          <a
            href="mailto:studio@drinsallova.com"
            className="link-sweep w-fit text-lg tracking-wide text-paper md:text-2xl"
          >
            studio@drinsallova.com
          </a>
          <a
            href="tel:+38344000000"
            className="link-sweep w-fit text-lg tracking-wide text-paper/70 md:text-2xl"
          >
            +383 44 000 000
          </a>
        </div>
      </motion.div>

      <footer className="relative border-t border-line">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-4">
            <LogoD className="h-10 w-9 text-bronze" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-paper">
                Drin Sallova
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-mist">
                Architecture studio — Prishtina, Kosovo
              </p>
            </div>
          </div>

          <div className="flex gap-8 text-[11px] uppercase tracking-[0.3em] text-paper/60">
            <a href="#" className="link-sweep transition-colors duration-200 hover:text-paper">Instagram</a>
            <a href="#" className="link-sweep transition-colors duration-200 hover:text-paper">Behance</a>
            <a href="#" className="link-sweep transition-colors duration-200 hover:text-paper">LinkedIn</a>
          </div>

          <p className="text-[10px] uppercase tracking-[0.25em] text-mist">
            © 2026 Drin Sallova. All rights reserved.
          </p>
        </div>
        <div className="mx-auto max-w-[1600px] px-5 pb-8 text-[13px] text-paper md:px-10"><DevartLine heart="#c9a35f" /></div>
      </footer>
    </section>
  );
}
