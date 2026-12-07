import { ImageResponse } from "next/og";
import OgCard from "@/components/OgCard";

export const alt = "Ankit Bharadva — Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Homepage link-preview card (1200×630). Static — no data reads — so it
 * is prerendered at build time. Served automatically at /opengraph-image
 * and picked up as the og:image / twitter:image for the homepage.
 * Uses the light, formal OgCard variant: paper, ink serif name, gold
 * rule, no evil eye — the preview is the first thing a recruiter sees.
 */
export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        variant="light"
        eyebrow="Portfolio"
        title="Ankit Bharadva"
        subtitle="Applied machine learning, local LLMs, and computer vision."
        footer="COMPUTER ENGINEERING · GUJARAT TECHNOLOGICAL UNIVERSITY · AHMEDABAD, INDIA"
      />
    ),
    { width: 1200, height: 630 },
  );
}
