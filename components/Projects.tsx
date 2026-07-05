"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Project = {
  index: string;
  title: string;
  type: string;
  place: string;
  year: string;
  img: string;
  alt: string;
};

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Villa Gërmia",
    type: "Private residence",
    place: "Prishtina",
    year: "2025",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
    alt: "Modern white villa with pool at dusk",
  },
  {
    index: "02",
    title: "Sharr Retreat",
    type: "Hospitality",
    place: "Prevallë",
    year: "2024",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2400&auto=format&fit=crop",
    alt: "Illuminated villa with cantilevered volumes at night",
  },
  {
    index: "03",
    title: "Forum Dukagjini",
    type: "Cultural / public",
    place: "Pejë",
    year: "2023",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2400&auto=format&fit=crop",
    alt: "Rhythmic stone facade of a public building",
  },
  {
    index: "04",
    title: "Atelier 17",
    type: "Adaptive re-use",
    place: "Prizren",
    year: "2022",
    img: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=80&w=2400&auto=format&fit=crop",
    alt: "Low-angle view of a glass and concrete structure",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="sticky top-0 h-screen overflow-hidden">
      <motion.div className="absolute inset-[-10%]" style={{ y: imgY }}>
        <img src={project.img} alt={project.alt} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/40" />

      <span className="absolute right-5 top-24 font-display text-[clamp(4rem,14vw,10rem)] font-light leading-none text-stroke md:right-10">
        {project.index}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 px-5 pb-12 md:flex-row md:items-end md:justify-between md:px-10 md:pb-16">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-bronze">
            {project.type}
          </p>
          <h3 className="font-display text-5xl font-light text-paper md:text-7xl">
            {project.title}
          </h3>
        </div>
        <dl className="flex gap-10 border-t border-line pt-4 text-[11px] uppercase tracking-[0.3em] text-paper/60 md:border-t-0 md:pt-0 md:text-right">
          <div>
            <dt className="mb-1 text-paper/35">Location</dt>
            <dd>{project.place}</dd>
          </div>
          <div>
            <dt className="mb-1 text-paper/35">Year</dt>
            <dd>{project.year}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative">
      <div className="flex items-end justify-between px-5 pb-10 pt-24 md:px-10 md:pb-16 md:pt-32">
        <h2 className="font-display text-5xl font-light leading-none md:text-8xl">
          Selected
          <br />
          <span className="italic text-bronze">works</span>
        </h2>
        <p className="hidden max-w-xs text-sm leading-relaxed text-mist md:block">
          Four projects, four answers to the same question — how should a place feel when
          you finally arrive?
        </p>
      </div>

      {PROJECTS.map((p) => (
        <ProjectCard key={p.index} project={p} />
      ))}
    </section>
  );
}
