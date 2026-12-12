import ScrollReveal from "./ScrollReveal";
import { experience, education, certifications, profile } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-vintage-cream">
      <ScrollReveal>
        <span className="text-dark-cherry tracking-[0.2em] uppercase text-[12px] font-bold block mb-2" style={label}>
          CAREER
        </span>
      </ScrollReveal>
      <ScrollReveal delay={50}>
        <h2
          className="text-[48px] md:text-[64px] leading-[1.1] tracking-[0.05em] text-deep-navy uppercase"
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          EXPERIENCE
        </h2>
      </ScrollReveal>

      <div className="mt-10 md:mt-14 border-t border-deep-navy/15">
        {experience.map((job, i) => (
          <ScrollReveal key={job.company + job.period} delay={i * 60}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-gutter py-8 md:py-10 border-b border-deep-navy/15">
              <div className="md:col-span-3">
                <p className="tracking-[0.18em] uppercase text-[12px] font-bold text-dark-cherry" style={label}>
                  {job.period}
                </p>
                <p className="text-[13px] text-on-surface-variant mt-1" style={label}>
                  {job.place}
                </p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-[32px] md:text-[40px] leading-[1.05] text-deep-navy uppercase" style={{ fontFamily: "var(--font-bebas)" }}>
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noopener noreferrer" data-cursor-hover className="hover:text-dark-cherry transition-colors">
                      {job.company} ↗
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="tracking-[0.14em] uppercase text-[12px] font-bold text-deep-navy/70 mt-1" style={label}>
                  {job.role}
                </p>
                <ul className="mt-4 space-y-2 max-w-3xl">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] md:text-[16px] leading-[1.6] text-on-surface-variant" style={label}>
                      <span className="mt-[10px] h-1.5 w-1.5 rounded-full bg-warm-gold shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {job.stack && (
                  <div className="flex flex-wrap gap-2 mt-5">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="bg-paper-white border border-deep-navy/10 text-deep-navy/75 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-bold"
                        style={label}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-gutter mt-16 md:mt-20">
        <ScrollReveal>
          <h3 className="text-[28px] text-deep-navy uppercase mb-5" style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}>
            EDUCATION
          </h3>
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.school}>
                <p className="text-[12px] tracking-[0.18em] uppercase font-bold text-dark-cherry" style={label}>{e.period}</p>
                <p className="text-[16px] font-bold text-deep-navy mt-1" style={label}>{e.school}</p>
                <p className="text-[14px] text-on-surface-variant" style={label}>{e.degree}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h3 className="text-[28px] text-deep-navy uppercase mb-5" style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.05em" }}>
            CERTIFICATIONS · 2025
          </h3>
          <ul className="space-y-2">
            {certifications.map((c) => (
              <li key={c} className="flex gap-3 text-[14px] md:text-[15px] text-on-surface-variant" style={label}>
                <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-warm-gold shrink-0" />
                {c}
              </li>
            ))}
          </ul>
          <a
            href={profile.cv}
            download
            data-cursor-hover
            className="inline-block mt-8 border border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-paper-white tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
            style={label}
          >
            Download full CV
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
