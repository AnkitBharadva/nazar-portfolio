import EvilEye from "./EvilEye";

export default function Footer({ github }: { github: string }) {
  return (
    <footer className="border-t-2 border-ink">
      {/* One slow mono line, editorial not circus. Decorative, so it
          is hidden from assistive tech; the real sign-off is below. */}
      <div className="overflow-hidden border-b border-hairline py-2.5" aria-hidden="true">
        <div className="footer-marquee flex w-max whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          {[0, 1].map((half) => (
            <span key={half} className="pr-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i}>
                  Built by the guy who ships. <span className="text-gold">◇</span>{" "}
                  Nazar is real, bro. <span className="text-gold">◇</span>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-8 sm:px-8">
        <p className="flex items-center gap-2.5 text-sm text-ink-soft">
          <EvilEye size={26} follow />
          <span>
            Origin:{" "}
            <a
              href="https://github.com/AnkitBharadva/AnkitBharadva"
              target="_blank"
              rel="noreferrer"
              className="text-accent underline underline-offset-2"
            >
              repo #00
            </a>{" "}
            ·{" "}
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline underline-offset-2"
            >
              github.com/AnkitBharadva
            </a>
          </span>
        </p>
        {/* The sign-off that used to close the concept strip; the strip
            is the Field Notes preview now, so it lives here. */}
        <p className="font-display text-base font-medium text-ink sm:ml-auto">
          Built by the guy who ships.
        </p>
      </div>
    </footer>
  );
}
