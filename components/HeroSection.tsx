import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { profile, heroStack } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-deep-navy text-paper-white overflow-hidden flex items-center"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 50% at 85% 20%, rgba(168,38,74,0.22), transparent 70%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(200,169,126,0.10), transparent 70%)",
      }}
    >
      <div className="w-full px-6 md:px-margin-desktop pt-40 pb-28 md:pt-36 md:pb-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-gutter items-center">
        {/* Text */}
        <ScrollReveal className="md:col-span-7">
          <div
            className="inline-flex items-center gap-3 border border-warm-gold/30 rounded-full px-4 py-2 mb-8"
            style={label}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="tracking-[0.18em] uppercase text-[11px] font-bold text-paper-white/90">
              Open to remote opportunities
            </span>
          </div>

          <p
            className="text-warm-gold tracking-[0.22em] uppercase text-[12px] md:text-[13px] font-bold mb-3"
            style={label}
          >
            {profile.role} · {profile.location}
          </p>

          <h1
            className="text-[64px] sm:text-[88px] md:text-[128px] leading-[0.95] tracking-[-0.02em] uppercase"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            <span style={{ color: "#A8264A" }}>YA</span>HIA NAJM
          </h1>

          <p
            className="text-[22px] md:text-[32px] leading-[1.3] text-paper-white/90 mt-5 max-w-2xl italic"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            I build fast, polished web products end to end, from the interface to the API.
          </p>

          <p
            className="text-[15px] md:text-[17px] leading-[1.7] text-paper-white/65 mt-5 max-w-xl"
            style={label}
          >
            Software engineer at Tython and co-founder of the TecHermanos web agency. I work with
            React, Next.js, Node.js and Laravel, and I&apos;m going deeper into AI and automation.
          </p>

          <div className="flex flex-wrap gap-2 mt-7">
            {heroStack.map((s) => (
              <span
                key={s}
                className="border border-paper-white/15 text-paper-white/80 px-3 py-1 text-[11px] tracking-[0.14em] uppercase font-bold"
                style={label}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-10">
            <a
              href="#code"
              data-cursor-hover
              className="bg-cherry-glow hover:bg-dark-cherry text-paper-white tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
              style={label}
            >
              View my work
            </a>
            <a
              href={profile.cv}
              download
              data-cursor-hover
              className="border border-paper-white/40 hover:border-warm-gold hover:text-warm-gold text-paper-white tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
              style={label}
            >
              Download CV
            </a>
            <a
              href="#contact"
              data-cursor-hover
              className="text-paper-white/70 hover:text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold py-4 transition-colors duration-300"
              style={label}
            >
              Get in touch →
            </a>
          </div>
        </ScrollReveal>

        {/* Portrait */}
        <ScrollReveal className="md:col-span-5" delay={150}>
          <div className="relative max-w-[260px] sm:max-w-sm md:max-w-none mx-auto md:ml-auto md:mr-0 md:w-[88%]">
            <div className="absolute -inset-3 border border-warm-gold/30 translate-x-3 translate-y-3 pointer-events-none" />
            <div className="relative aspect-[4/5] overflow-hidden bg-vintage-cream/10">
              <Image
                src="/outfits/outfit-4.jpg"
                alt="Portrait of Yahia Najm"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 70vw, 36vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 via-transparent to-transparent" />
              <div className="absolute left-4 right-4 bottom-4" style={label}>
                <p className="tracking-[0.2em] uppercase text-[10px] font-bold text-warm-gold">Now</p>
                <p className="text-[14px] md:text-[15px] font-bold text-paper-white">
                  Software Engineer at Tython
                </p>
                <p className="text-[12px] text-paper-white/70">Co-founder, TecHermanos</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll hint */}
      <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce z-20">
        <span
          className="text-paper-white/40 tracking-[0.2em] uppercase text-[9px]"
          style={label}
        >
          SCROLL
        </span>
        <div className="w-px h-6 bg-warm-gold/40" />
      </div>
    </section>
  );
}
