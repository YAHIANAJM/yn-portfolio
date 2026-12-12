import ScrollReveal from "./ScrollReveal";
import { profile, services } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;

export default function AgencySection() {
  return (
    <section
      id="agency"
      className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-black text-paper-white overflow-hidden relative"
    >
      <div
        className="absolute -right-10 md:-right-20 top-1/2 -translate-y-1/2 text-[100px] md:text-[200px] leading-none text-paper-white/5 pointer-events-none select-none hidden sm:block"
        style={{ fontFamily: "var(--font-bebas)" }}
        aria-hidden
      >
        AGENCY
      </div>

      <div className="max-w-4xl relative z-10">
        <ScrollReveal>
          <span className="text-warm-gold tracking-[0.2em] uppercase text-[11px] md:text-[12px] font-bold block mb-2" style={label}>
            CO-FOUNDER · WEB AGENCY
          </span>
        </ScrollReveal>
        <ScrollReveal delay={50}>
          <h2
            className="text-[56px] sm:text-[72px] md:text-[120px] leading-none tracking-[-0.02em] mb-4 md:mb-stack-md"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            TECHERMANOS
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <p
            className="text-[18px] md:text-[28px] leading-[1.4] text-paper-white/80 italic mb-8 md:mb-stack-lg"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            A web agency born in Casablanca. We design and build websites and web apps for
            businesses that want to look sharp online and actually convert visitors into customers.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-gutter">
            {services.map((s) => (
              <div key={s.title} className="border-l-2 border-cherry-glow pl-4 md:pl-stack-md py-2">
                <h3 className="text-warm-gold tracking-[0.2em] uppercase text-[11px] md:text-[12px] font-bold mb-2" style={label}>
                  {s.title}
                </h3>
                <p className="text-[14px] md:text-[16px] leading-[1.6] text-paper-white/60" style={label}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href={profile.agencySite}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="border border-paper-white/40 hover:border-warm-gold hover:text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
              style={label}
            >
              techermanos.org ↗
            </a>
            <a
              href={profile.agencySiteAlt}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="text-paper-white/60 hover:text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold py-4 transition-colors duration-300"
              style={label}
            >
              devhermanos.me ↗
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
