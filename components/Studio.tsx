"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PORTRAIT =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop";
const SIDE_IMGS = [
  {
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1800&auto=format&fit=crop",
    alt: "White concrete building against blue sky",
    caption: "Form follows light, not fashion",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1800&auto=format&fit=crop",
    alt: "Minimal interior with warm wood and daylight",
    caption: "Interiors that age like material, not trend",
  },
  {
    src: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?q=80&w=1800&auto=format&fit=crop",
    alt: "Geometric facade detail",
    caption: "The detail is the signature",
  },
];

const STATS = [
  { value: "38", label: "Built projects" },
  { value: "12", label: "Years of practice" },
  { value: "6", label: "Design awards" },
  { value: "3", label: "Countries" },
];

export default function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="studio" ref={ref} className="relative">
      {/* sticky manifesto + scrolling images */}
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-10 md:py-32">
        <div className="md:sticky md:top-28 md:h-fit">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.5em] text-bronze">
            The studio
          </p>
          <h2 className="font-display text-4xl font-light leading-[1.05] md:text-6xl">
            One architect.
            <br />
            One line of thought,
            <br />
            <span className="italic text-bronze">from city to hinge.</span>
          </h2>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-paper/70 md:text-base">
            Drin Sallova leads a deliberately small practice in Prishtina. No departments,
            no hand-offs — the person who sketches the massing is the same one who details
            the staircase. That continuity is what clients feel, even when they can&#8217;t
            name it.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70 md:text-base">
            The work moves between private houses, hospitality and cultural buildings,
            always with the same obsession: light you can schedule your day around.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-10 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-5xl font-light text-paper">{s.value}</dd>
                <dt className="mt-2 text-[11px] uppercase tracking-[0.25em] text-mist">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-10 md:gap-16">
          <figure className="relative overflow-hidden">
            <motion.img
              src={PORTRAIT}
              alt="Hands drafting over a blueprint on the studio desk"
              className="aspect-[3/4] w-full scale-110 object-cover"
              style={{ y: portraitY, objectPosition: "50% 30%" }}
            />
            <figcaption className="absolute bottom-0 left-0 bg-ink/80 px-5 py-3 text-[11px] uppercase tracking-[0.3em] text-paper/80 backdrop-blur-sm">
              At the desk — Studio Sallova, Prishtina
            </figcaption>
          </figure>

          {SIDE_IMGS.map((img) => (
            <figure key={img.src} className="group">
              <div className="overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-3 text-[11px] uppercase tracking-[0.3em] text-mist">
                <span className="h-px w-8 shrink-0 bg-bronze" />
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
