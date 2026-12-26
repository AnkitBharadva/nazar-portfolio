/**
 * Public showcase material per project — demo video + sample data,
 * keyed by project id (same pattern as lib/screenshots.ts, so the
 * admin-editable project data stays untouched).
 *
 * Social Sherlock (added Dec 26, 2026 at Ankit's word): his own demo
 * video and public sample-dataset folder. Both were already public;
 * showcasing them exposes nothing new. The SIH26 limited-details
 * note on the case study stays as it is.
 */
export interface ProjectShowcase {
  /** YouTube video id for the privacy-enhanced embed. */
  videoId?: string;
  /** Canonical watch URL, for card links. */
  videoUrl?: string;
  /** Public sample-data folder URL. */
  sampleDataUrl?: string;
  /** One line under the embed: what the visitor is looking at. */
  caption?: string;
}

export const SHOWCASE: Record<string, ProjectShowcase> = {
  "social-sherlock": {
    videoId: "26eTCYryGT8",
    videoUrl: "https://youtu.be/26eTCYryGT8",
    sampleDataUrl:
      "https://drive.google.com/drive/folders/1QcrQ5uWwSLti0mV2v_EdvHpcDgv_QuRz",
    caption:
      "Demo run of the platform, and a public sample of the scraped data — Facebook, Instagram, Telegram and X.",
  },
};
