// The daily digest written by the pipeline's rns_digest.py into src/data/announcements-today.json.
// The pipeline composes the posts (each within X's 280-character limit); the site
// only renders them. Only AngloEdge's own fields: no announcement text, no outbound links.
import raw from '../data/announcements-today.json';

export interface DigestItem {
  ticker: string;
  company: string;
  slug: string | null;
  score: number;
  headline: string;
  insight: string;
  category?: string;
  timestamp: string;
}

export interface Digest {
  date: string | null;
  generated_at: string | null;
  /** One or two sentences on what the day was about (also the thread's first post). */
  lead?: string | null;
  items: DigestItem[];
  posts: string[];
}

export const digest = raw as Digest;

/** Delimiter line between posts in /announcements/today.txt. Must match rns_digest.POST_DELIMITER. */
export const POST_DELIMITER = '---';
