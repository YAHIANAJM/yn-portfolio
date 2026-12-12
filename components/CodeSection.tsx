"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { featuredProjects, moreProjects, profile, type Project } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {tags.map((t) => (
        <span
          key={t}
          className="border border-deep-navy/15 text-deep-navy/70 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-bold"
          style={label}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function FeaturedCard({ project, delay }: { project: Project; delay: number }) {
  const [current, setCurrent] = useState(0);
  const images = project.images ?? [];

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setCurrent((p) => (p + 1) % images.length), 3000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <ScrollReveal delay={delay}>
      <article className="group h-full flex flex-col">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          aria-label={`Open ${project.title}`}
          className="block aspect-video overflow-hidden relative border border-warm-gold/20 mb-6"
        >
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${project.title} screenshot ${i + 1}`}
              fill
              className={`object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ))}
          <div className="absolute inset-0 bg-deep-navy/0 group-hover:bg-deep-navy/45 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100 z-10">
            <span
              className="tracking-[0.2em] uppercase text-[12px] font-bold text-paper-white border border-paper-white px-6 py-2"
              style={label}
            >
              Visit live site ↗
            </span>
          </div>
        </a>

        <p className="text-dark-cherry tracking-[0.2em] uppercase text-[11px] font-bold mb-1" style={label}>
          {project.kind}
        </p>
        <h3 className="text-[36px] leading-[1.1] text-deep-navy uppercase" style={{ fontFamily: "var(--font-bebas)" }}>
          {project.title}
        </h3>
        <p className="text-[15px] leading-[1.65] text-on-surface-variant mt-2" style={label}>
          {project.desc}
        </p>
        <Tags tags={project.tags} />
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-hover
          className="mt-auto pt-5 inline-block text-deep-navy hover:text-dark-cherry tracking-[0.18em] uppercase text-[11px] font-bold transition-colors"
          style={label}
        >
          Visit live site ↗
        </a>
      </article>
    </ScrollReveal>
  );
}

function MoreCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <ScrollReveal delay={delay}>
      <article className="h-full border border-warm-gold/25 bg-vintage-cream/50 p-6 md:p-8">
        <p className="text-dark-cherry tracking-[0.2em] uppercase text-[11px] font-bold mb-1" style={label}>
          {project.kind}
        </p>
        <h3 className="text-[30px] leading-[1.1] text-deep-navy uppercase" style={{ fontFamily: "var(--font-bebas)" }}>
          {project.title}
        </h3>
        <p className="text-[15px] leading-[1.65] text-on-surface-variant mt-2" style={label}>
          {project.desc}
        </p>
        <Tags tags={project.tags} />
      </article>
    </ScrollReveal>
  );
}

export default function CodeSection() {
  return (
    <section id="code" className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-paper-white">
      <ScrollReveal>
        <span className="text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold block mb-2" style={label}>
          SELECTED WORK
        </span>
      </ScrollReveal>
      <ScrollReveal delay={50}>
        <h2
          className="text-[48px] md:text-[64px] leading-[1.1] tracking-[0.05em] text-deep-navy uppercase"
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          PROJECTS
        </h2>
        <p className="text-[16px] md:text-[18px] leading-[1.6] text-on-surface-variant max-w-2xl mt-3" style={label}>
          Websites and web apps I&apos;ve designed and built, from client sites that are live today to
          platforms I&apos;m still developing.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-12 md:mt-16">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.title} project={p} delay={i * 100} />
        ))}
      </div>

      <ScrollReveal delay={50}>
        <div className="flex items-center gap-6 mt-20 mb-8">
          <span className="text-dark-cherry tracking-[0.2em] uppercase text-[11px] font-bold" style={label}>
            ALSO BUILT
          </span>
          <div className="flex-1 h-px bg-warm-gold/30" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-gutter">
        {moreProjects.map((p, i) => (
          <MoreCard key={p.title} project={p} delay={i * 100} />
        ))}
      </div>

      <ScrollReveal delay={100}>
        <div className="flex justify-center mt-16">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex items-center gap-3 bg-deep-navy text-paper-white px-10 py-4 hover:bg-dark-cherry transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span className="tracking-[0.2em] uppercase text-[12px] font-bold" style={label}>
              More on GitHub
            </span>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
