/**
 * Genuine customer reviews ONLY.
 *
 * Copy reviews word-for-word from the Google Business Profile or Facebook page,
 * with the reviewer's public display name, star rating, and a link to the source.
 * Never edit, combine, or invent review text.
 *
 * When this list is empty, the Reviews section shows the verified rating summary
 * and sends visitors to the original reviews instead of displaying quotes.
 */
export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: "Google" | "Facebook";
  url: string;
  /** Optional, as shown on the source, e.g. "March 2026". */
  date?: string;
};

export const reviews: Review[] = [];
