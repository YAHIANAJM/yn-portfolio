import ScrollReveal from "./ScrollReveal";
import { skillGroups, languages } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-deep-navy text-paper-white">
      <ScrollReveal>
        <span className="text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold block mb-2" style={label}>
          TOOLKIT
        </span>
      </ScrollReveal>
      <ScrollReveal delay={50}>
        <h2
          className="text-[48px] md:text-[64px] leading-[1.1] tracking-[0.05em] uppercase"
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          SKILLS &amp; STACK
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-gutter mt-10 md:mt-14">
        {skillGroups.map((g, i) => (
          <ScrollReveal key={g.title} delay={i * 50}>
            <div className="h-full border border-warm-gold/20 p-6 md:p-8 hover:border-cherry-glow transition-colors duration-500">
              <h3 className="text-[26px] md:text-[30px] text-warm-gold uppercase mb-4" style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}>
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="bg-paper-white/5 border border-paper-white/10 text-paper-white/85 px-3 py-1.5 text-[12px] md:text-[13px] font-bold"
                    style={label}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={100}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-10 text-paper-white/70" style={label}>
          <span className="tracking-[0.2em] uppercase text-[11px] font-bold text-warm-gold">LANGUAGES</span>
          {languages.map((l, i) => (
            <span key={l} className="text-[14px]">
              {l}
              {i < languages.length - 1 && <span className="text-warm-gold/60 ml-4">·</span>}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
