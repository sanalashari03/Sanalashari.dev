/**
 * Genuine client reviews only — copied word-for-word from LinkedIn, Upwork or
 * another verifiable source. Never add invented or "sample" reviews.
 *
 * To add one: copy the exact text into `quote` (use "\n\n" between paragraphs),
 * fill in the reviewer's name and title as they appear on the source, and link
 * to where it can be verified.
 */
export interface Testimonial {
  quote: string;
  client: string;
  /** Reviewer's title/headline as shown on the source. */
  role?: string;
  /** What the work was, in English and Arabic. */
  project?: { en: string; ar: string };
  /** Relationship shown on LinkedIn, in English and Arabic. */
  relation?: { en: string; ar: string };
  /** ISO date of the review. */
  date?: string;
  rating?: number;
  source: "Upwork" | "LinkedIn" | "Direct";
  sourceUrl?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I engaged Sana for a complete website overhaul of one of the companies I work with.\n\nFrom the beginning she was professional, fast, and delivered on my expectations. I would happily & strongly recommend her to anyone seeking a strong digital presence.",
    client: "David Chalklen",
    role: "CMO & Growth Executive | Fractional Leadership | GTM, AI & Digital Transformation | Ex-Google, WPP, Publicis & Yahoo!",
    project: { en: "Complete website overhaul", ar: "إعادة بناء موقع إلكتروني بالكامل" },
    relation: { en: "Managed Sana directly", ar: "أشرف على عمل سناء مباشرةً" },
    date: "2026-10-28",
    source: "LinkedIn",
    sourceUrl: "https://www.linkedin.com/in/sana-lashari-135999330/details/recommendations/",
  },
];
