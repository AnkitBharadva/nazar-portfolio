/**
 * Shared 1200×630 link-preview card for the homepage and per-project OG
 * images. Pure presentational JSX — no imports beyond React — so it is
 * safe in both the edge runtime (homepage card) and the Node runtime
 * (per-project card).
 *
 * Two variants, both in the site's editorial system:
 * - "dark" (default): ink-dark background, paper text, restrained gold
 *   accent, and the evil-eye motif drawn from nested circles (gold rim,
 *   deep-blue iris, dark pupil, white glint). Used by per-project cards.
 * - "light": the formal card — paper background, ink serif name, a gold
 *   rule under the name, and no eye. Used by the homepage preview.
 * No custom fonts (ImageResponse cannot use next/font) and no external
 * images — system font stacks only.
 */

const INK = "#191714";
const PAPER = "#faf8f3";
const GOLD = "#b45309";
const IRIS = "#1e40af";
const PUPIL = "#0b0f1a";
const MUTED_DARK = "#a8a294";
const MUTED_LIGHT = "#6f695d";
const RULE_DARK = "#3d3a34";
const HAIRLINE = "#e3dccf";

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";
const MONO = "'Courier New', monospace";

function EvilEye({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: GOLD,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: size * 0.74,
          height: size * 0.74,
          borderRadius: "50%",
          background: IRIS,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: size * 0.38,
            height: size * 0.38,
            borderRadius: "50%",
            background: PUPIL,
            position: "relative",
            // Satori requires an explicit display on any div whose
            // children are not a plain string (the glint below).
            display: "flex",
          }}
        >
          <div
            style={{
              width: size * 0.12,
              height: size * 0.12,
              borderRadius: "50%",
              background: "#ffffff",
              position: "absolute",
              top: size * 0.05,
              left: size * 0.05,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function OgCard({
  eyebrow,
  title,
  subtitle,
  footer,
  variant = "dark",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
  variant?: "dark" | "light";
}) {
  if (variant === "light") {
    return (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: PAPER,
          color: INK,
          fontFamily: SANS,
          borderTop: `4px solid ${GOLD}`,
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 21,
            letterSpacing: 4,
            color: GOLD,
            textTransform: "uppercase",
            paddingTop: 8,
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 600,
            }}
          >
            {title}
          </div>
          <div
            style={{
              width: 120,
              height: 3,
              background: GOLD,
              marginTop: 28,
            }}
          />
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: MUTED_LIGHT,
              marginTop: 24,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            borderTop: `1px solid ${HAIRLINE}`,
            paddingTop: 22,
            fontFamily: MONO,
            fontSize: 20,
            letterSpacing: 2,
            color: MUTED_LIGHT,
          }}
        >
          {footer}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        background: INK,
        color: PAPER,
        fontFamily: SANS,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 21,
            letterSpacing: 4,
            color: GOLD,
            textTransform: "uppercase",
            paddingTop: 8,
          }}
        >
          {eyebrow}
        </div>
        <EvilEye size={120} />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 66,
            lineHeight: 1.05,
            fontWeight: 600,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 30,
            lineHeight: 1.35,
            color: MUTED_DARK,
            marginTop: 18,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div
        style={{
          borderTop: `1px solid ${RULE_DARK}`,
          paddingTop: 22,
          fontFamily: MONO,
          fontSize: 20,
          letterSpacing: 2,
          color: MUTED_DARK,
        }}
      >
        {footer}
      </div>
    </div>
  );
}
