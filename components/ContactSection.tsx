import ScrollReveal from "./ScrollReveal";
import { profile } from "@/lib/content";

const label = { fontFamily: "var(--font-dm-sans)" } as const;
const linkCls =
  "flex items-center gap-2 text-paper-white/70 hover:text-warm-gold transition-all duration-300 tracking-[0.2em] uppercase text-[11px] font-bold";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 md:py-section-gap px-6 md:px-margin-desktop bg-dark-cherry text-paper-white"
    >
      <ScrollReveal className="flex flex-col items-center text-center">
        <span className="text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold mb-4" style={label}>
          OPEN TO REMOTE ROLES · CONTRACTS · COLLABORATIONS
        </span>
        <h2
          className="text-[56px] sm:text-[72px] md:text-[120px] leading-none tracking-[-0.02em] mb-6 md:mb-stack-md"
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          LET&apos;S WORK TOGETHER
        </h2>
        <p className="text-[16px] md:text-[18px] leading-[1.6] text-paper-white/75 max-w-xl mb-8 md:mb-stack-lg" style={label}>
          Hiring, or have a project in mind? Send me a message and I&apos;ll get back to you.
        </p>

        <a
          href={`mailto:${profile.email}`}
          data-cursor-hover
          className="text-[22px] sm:text-[32px] md:text-[56px] leading-tight hover:text-warm-gold transition-colors duration-300 break-all md:break-normal uppercase"
          style={{ fontFamily: "var(--font-bebas)" }}
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap justify-center gap-4 mt-8 md:mt-10">
          <a
            href={`mailto:${profile.email}`}
            data-cursor-hover
            className="bg-paper-white text-dark-cherry hover:bg-warm-gold hover:text-paper-white tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
            style={label}
          >
            Send an email
          </a>
          <a
            href={profile.cv}
            download
            data-cursor-hover
            className="border border-paper-white/50 hover:border-warm-gold hover:text-warm-gold tracking-[0.2em] uppercase text-[12px] font-bold px-8 py-4 transition-colors duration-300"
            style={label}
          >
            Download CV
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls} style={label} data-cursor-hover>
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LINKEDIN
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkCls} style={label} data-cursor-hover>
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GITHUB
          </a>
          <a href={profile.agencySite} target="_blank" rel="noopener noreferrer" className={linkCls} style={label} data-cursor-hover>
            TECHERMANOS.ORG
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
