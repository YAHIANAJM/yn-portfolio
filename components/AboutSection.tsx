import ScrollReveal from "./ScrollReveal";
import { profile } from "@/lib/content";

const body = { fontFamily: "var(--font-dm-sans)" } as const;

const facts = [
  { k: "Based in", v: "Casablanca, Morocco" },
  { k: "Currently", v: "Software Engineer at Tython" },
  { k: "Also", v: "Co-founder of TecHermanos" },
  { k: "Languages", v: "Arabic (native), French, English" },
  { k: "Studied", v: "Software Development (DTS), MIAGE Casablanca" },
  { k: "Open to", v: "Remote roles, contracts, collaborations" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-paper-white">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter items-start">
        <ScrollReveal className="md:col-span-7 flex flex-col justify-center">
          <span className="text-dark-cherry tracking-[0.2em] uppercase text-[12px] font-bold block mb-2" style={body}>
            ABOUT
          </span>
          <h2
            className="text-[48px] md:text-[64px] leading-[1.1] tracking-[0.05em] text-deep-navy mb-6 md:mb-stack-md uppercase"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            HI, I&apos;M YAHIA
          </h2>

          <p className="text-[15px] md:text-[17px] leading-[1.7] text-on-surface-variant max-w-xl mb-4" style={body}>
            I&apos;m a 22-year-old full stack developer from Casablanca. I work as a software engineer
            at Tython, run the TecHermanos web agency that I co-founded, and take on freelance
            projects alongside.
          </p>
          <p className="text-[15px] md:text-[17px] leading-[1.7] text-on-surface-variant max-w-xl mb-4" style={body}>
            I care about interfaces that feel considered and code that stays easy to maintain.
            Right now I&apos;m going deeper into AI and automation. Outside of work I dress with
            intention, fold origami and camp in the mountains; you&apos;ll find that further down.
          </p>

          <p
            className="text-[20px] md:text-[26px] leading-[1.4] text-on-surface mt-4 mb-8 md:mb-stack-lg italic max-w-xl"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            &ldquo;Construction and style are the same pursuit. Both need a foundation of logic and a
            finish of grace.&rdquo;
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-dark-cherry text-paper-white tracking-[0.2em] uppercase text-[11px] md:text-[12px] font-bold px-8 md:px-10 py-4 hover:bg-cherry-glow transition-colors duration-300"
              style={body}
              data-cursor-hover
            >
              WORK WITH ME
            </a>
            <a
              href={profile.cv}
              download
              className="border border-deep-navy text-deep-navy tracking-[0.2em] uppercase text-[11px] md:text-[12px] font-bold px-8 md:px-10 py-4 hover:bg-deep-navy hover:text-paper-white transition-colors duration-300"
              style={body}
              data-cursor-hover
            >
              DOWNLOAD CV
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal className="md:col-span-5" delay={150}>
          <div className="bg-vintage-cream border border-warm-gold/25 p-6 md:p-8">
            <p className="text-dark-cherry tracking-[0.2em] uppercase text-[11px] font-bold mb-5" style={body}>
              AT A GLANCE
            </p>
            <dl className="divide-y divide-deep-navy/10">
              {facts.map((f) => (
                <div key={f.k} className="py-3 grid grid-cols-[96px_1fr] gap-4">
                  <dt className="tracking-[0.14em] uppercase text-[11px] font-bold text-deep-navy/50 pt-0.5" style={body}>
                    {f.k}
                  </dt>
                  <dd className="text-[15px] leading-[1.5] text-deep-navy" style={body}>
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
