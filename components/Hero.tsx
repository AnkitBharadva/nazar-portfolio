"use client";

import { Fragment } from "react";
import Link from "next/link";
import type { Profile } from "@/lib/types";
import MojDemo from "./MojDemo";
import NazarBattu from "./NazarBattu";

/** Split the name into per-letter spans for the load reveal. Each word
    sits on its own line (the name is stacked, poster-style) and never
    breaks mid-word; the last word — the surname — is set in italic,
    like an editorial masthead. A real space still separates the words
    in the markup, so the H1's text content stays "Ankit Bharadva". The
    H1 carries the full name as its aria-label and the word spans are
    aria-hidden, so screen readers hear one name instead of thirteen
    letters. Letters stagger 40ms apart, continuing across the line
    break; the whole name is done in ~1s, then static. */
function NameLetters({ name }: { name: string }) {
  let index = 0;
  const words = name.split(" ");
  return (
    <>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span
            aria-hidden="true"
            className={wi === words.length - 1 && words.length > 1 ? "name-word italic" : "name-word"}
          >
            {[...word].map((ch) => {
              const delay = index * 40;
              index += 1;
              return (
                <span
                  key={`${wi}-${index}`}
                  className="name-letter"
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

export default function Hero({
  profile,
  stats,
  swingKey,
  admin,
  onEditProfile,
}: {
  profile: Profile;
  stats: { label: string; value: string }[];
  swingKey: number;
  admin: boolean;
  onEditProfile: () => void;
}) {

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[auto_minmax(0,5fr)_minmax(0,4fr)] lg:gap-14">
        {/* Battu rail, leftmost: the battu hangs from a short rod at the
            page's left edge, with the name and intro in the middle column
            and the Moj demo panel on the right. The rail is desktop-only;
            on mobile the hero is the text, then the panel below it. */}
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="h-px w-32 bg-ink" />
          <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2">
            <div className="battu-bob">
              <NazarBattu swingKey={swingKey} caption={false} />
            </div>
          </div>
        </div>

        {/* Text column — name, tagline, actions, intro, interests, stats. */}
        <div>
          {/* Dateline: the location with a diamond marker, in the theme's
              gold — the hero is the cover, so it carries no section
              number (numbering starts at 02 — The work below). Without
              a location the old numbered kicker returns. */}
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold" data-reveal>
            {profile.location ? (
              <>
                <span aria-hidden="true">◇</span> {profile.location}
              </>
            ) : (
              "01 — About"
            )}
          </p>
            <div data-rule className="mt-4 h-px w-full bg-ink/70" aria-hidden="true" />
            <div className="mt-3">
              <h1
                aria-label={profile.name}
                className="min-w-0 font-display text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl xl:text-8xl"
              >
                <NameLetters name={profile.name} />
              </h1>
            </div>
            {profile.tagline ? (
              <p
                data-split="load"
                className="mt-8 font-sans text-2xl font-bold leading-snug tracking-[-0.01em] sm:text-3xl"
              >
                {profile.tagline}
              </p>
            ) : null}

            {/* The two actions sit directly under the tagline, so the
                first screen is about Ankit and the choice is immediate —
                on mobile they land well before the Moj demo, no
                scrolling through the interaction to reach them.
                Explore is the primary (filled); Résumé is the secondary
                (bordered). GitHub lives in Connect, the footer and the
                Repo #00 block, so it left this row. */}
            <div
              className="fade-up mt-7 flex flex-wrap gap-3"
              style={{ animationDelay: "220ms" }}
            >
              <a
                href="#projects"
                data-magnetic
                className="inline-block border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-deep"
              >
                Explore my work
              </a>
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-magnetic
                  className="inline-block border border-ink px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Résumé
                </a>
              ) : (
                <Link
                  href="/resume"
                  data-magnetic
                  className="inline-block border border-ink px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Résumé
                </Link>
              )}
              {admin && (
                <button
                  type="button"
                  onClick={onEditProfile}
                  className="border border-dashed border-accent px-5 py-2.5 text-sm font-medium text-accent"
                >
                  Edit about
                </button>
              )}
            </div>

            <p
              className="fade-up mt-7 max-w-xl leading-relaxed text-ink-soft"
              style={{ animationDelay: "340ms" }}
            >
              {profile.bio}
            </p>

            <ul
              className="fade-up mt-6 flex flex-wrap gap-2"
              style={{ animationDelay: "460ms" }}
              aria-label="Interests"
            >
              {profile.interests.map((interest) => (
                <li
                  key={interest}
                  className="border border-hairline bg-white px-2.5 py-1 font-mono text-xs text-ink-soft"
                >
                  {interest}
                </li>
              ))}
            </ul>

            {/* At-a-glance stats — derived from the data, shown here only */}
            <dl
              className="fade-up mt-10 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4"
              style={{ animationDelay: "580ms" }}
            >
              {stats.map((s) => (
                <div key={s.label} className="bg-white px-4 py-3">
                  <dd className="font-display text-2xl font-semibold" data-count>{s.value}</dd>
                  <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
        </div>

        {/* Demo column — the Try Moj panel stands where the portrait
            used to be; the portrait was removed entirely at Ankit's
            request (Dec 2026). On mobile the panel stacks below the
            intro text. */}
        <div className="w-full lg:justify-self-end">
          <MojDemo />
        </div>
      </div>
    </section>
  );
}
