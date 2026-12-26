import EvilEye from "./EvilEye";

export default function Footer({ github }: { github: string }) {
  return (
    <footer className="border-t-2 border-ink">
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
