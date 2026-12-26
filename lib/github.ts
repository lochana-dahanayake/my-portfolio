/* Live GitHub figures for the About stat strip, read from the owner's own
   profile cards rather than computed here.

   github.com/lochana-dahanayake/lochana-dahanayake runs scripts/build-cards.mjs
   every 5 hours (GitHub Actions) and commits SVG cards to assets/. Reading
   their text gives exactly the numbers his profile shows — including his
   language method (each repo gets an equal vote, HTML/CSS/shell are ignored,
   Jupyter counts as Python) — with two plain file fetches: no token, no API
   rate limit, no second implementation to drift out of step.

   Called from app/page.tsx on the server, which revalidates every 6 hours (ISR),
   so visitors never hit GitHub. If a card can't be read or parsed — e.g. the
   card script changes its layout — everything falls back to the snapshot below
   rather than showing a partial number. */

export const GITHUB_USER = 'lochana-dahanayake';
const CARDS = `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_USER}/HEAD/assets`;
const REVALIDATE_SECONDS = 60 * 60 * 6;

export interface LanguageShare {
  name: string;
  /** Share across all repositories (private included), 0–100, as the profile card shows it. */
  percent: number;
}

export interface GitHubStats {
  publicRepos: number;
  /** All-time contributions, as on the profile's stats card. */
  contributions: number;
  languages: LanguageShare[];
  /** false when these are the snapshot, not a live read. */
  live: boolean;
}

/* Read off the profile cards on 2026-12-27. Shown only if a live read fails. */
export const GITHUB_SNAPSHOT: GitHubStats = {
  publicRepos: 30,
  contributions: 1625,
  languages: [
    { name: 'JavaScript', percent: 33.6 },
    { name: 'TypeScript', percent: 31.9 },
    { name: 'Java', percent: 18.8 },
    { name: 'Python', percent: 11.8 },
    { name: 'C#', percent: 3.6 },
    { name: 'Dart', percent: 0.4 },
  ],
  live: false,
};

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Every <text> node's content, in document order. */
async function cardTexts(file: string): Promise<string[]> {
  const res = await fetch(`${CARDS}/${file}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`${file} -> ${res.status}`);
  const svg = await res.text();
  return [...svg.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map((m) => decode(m[1]).trim());
}

/** The number in the text node right after `label` (searching from `section`, if given). */
function valueAfter(texts: string[], label: string, section?: string): number {
  const from = section ? texts.indexOf(section) : 0;
  const i = from >= 0 ? texts.indexOf(label, from) : -1;
  const n = i >= 0 ? Number(texts[i + 1]?.replace(/,/g, '')) : NaN;
  if (!Number.isFinite(n)) throw new Error(`no number after "${label}"`);
  return n;
}

function parseLanguages(texts: string[]): LanguageShare[] {
  const out: LanguageShare[] = [];
  texts.forEach((t, i) => {
    const m = t.match(/^(\d+(?:\.\d+)?)%$/);
    if (m && i > 0) out.push({ name: texts[i - 1], percent: Number(m[1]) });
  });
  const total = out.reduce((s, l) => s + l.percent, 0);
  // The card lists the top languages plus "Other", so it should sum to ~100.
  if (out.length === 0 || total < 90 || total > 101) throw new Error(`languages sum to ${total}`);
  return out;
}

export async function getGitHubStats(): Promise<GitHubStats> {
  try {
    const [languages, stats] = await Promise.all([
      cardTexts('languages-dark.svg'),
      cardTexts('stats-dark.svg'),
    ]);
    return {
      languages: parseLanguages(languages),
      // The stats card has "All time" and "Last 12 months" blocks; take All time.
      contributions: valueAfter(stats, 'Contributions', 'All time'),
      publicRepos: valueAfter(stats, 'Public repos'),
      live: true,
    };
  } catch (err) {
    console.warn('[github stats] using snapshot:', (err as Error).message);
    return GITHUB_SNAPSHOT;
  }
}
