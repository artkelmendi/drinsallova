"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoD from "./LogoD";

const LINKS = [
  { label: "Anatomy", href: "#anatomy" },
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-ink/70 backdrop-blur-md border-b border-line" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
          <a href="#top" className="flex items-center gap-3" aria-label="Drin Sallova — home">
            <LogoD className="h-9 w-8 text-paper transition-colors duration-300 hover:text-bronze" />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.4em] text-paper sm:block">
              Drin&nbsp;Sallova
            </span>
          </a>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-sweep text-[11px] font-medium uppercase tracking-[0.3em] text-paper/80 transition-colors duration-200 hover:text-paper"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="border border-bronze/60 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze transition-colors duration-300 hover:bg-bronze hover:text-ink"
            >
              Start a project
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[7px] md:hidden"
          >
            <span className="h-px w-7 bg-paper" />
            <span className="h-px w-7 bg-paper" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-16 items-center justify-between px-5">
              <LogoD className="h-9 w-8 text-bronze" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 cursor-pointer items-center justify-center"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-5 font-display text-4xl font-light text-paper"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.5 }}
                >
                  <span className="mr-4 text-sm text-bronze">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <p className="px-8 pb-10 text-[11px] uppercase tracking-[0.3em] text-mist">
              Prishtina · Kosovo — studio@drinsallova.com
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
