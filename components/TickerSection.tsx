import { tickerItems } from "@/lib/content";

export default function TickerSection() {
  return (
    <section className="py-4 md:py-6 bg-dark-cherry border-y border-cherry-glow/30 overflow-hidden">
      <div className="ticker-wrap">
        <div className="ticker">
          {[0, 1].map((n) => (
            <span
              key={n}
              className="mx-4 md:mx-8 inline-block"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(22px, 3.4vw, 38px)",
                lineHeight: "1.1",
                letterSpacing: "0.08em",
              }}
            >
              {tickerItems.map((word, i) => (
                <span key={i}>
                  <span className="text-paper-white">{word}</span>
                  <span className="text-warm-gold"> · </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
