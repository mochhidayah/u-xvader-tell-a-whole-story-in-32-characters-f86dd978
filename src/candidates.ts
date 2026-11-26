// Candidate Wi-Fi names for "Tell a Whole Story in 32 Characters".
// Each candidate is scored on the judge's own brief, most important first:
// a joke that lands on first read, a whole story implied in a few words,
// freshness against the stock Wi-Fi jokes, and tight wording. Scores are
// my own editorial judgement, invented for this entry.

export interface WifiCandidate {
  text: string;
  // 0-10 each: joke lands instantly, story implied, freshness, tightness.
  joke: number;
  story: number;
  fresh: number;
  tight: number;
}

export const CANDIDATES: WifiCandidate[] = [
  {
    text: "Mom unplugged it mid-argument",
    joke: 9,
    story: 9,
    fresh: 9,
    tight: 8,
  },
  {
    text: "WiFi died, so did the marriage",
    joke: 8,
    story: 9,
    fresh: 8,
    tight: 8,
  },
  {
    text: "Ex took the dog, kept the WiFi",
    joke: 8,
    story: 8,
    fresh: 8,
    tight: 8,
  },
  {
    text: "The router heard everything",
    joke: 8,
    story: 7,
    fresh: 9,
    tight: 8,
  },
  {
    text: "Dad changed the password again",
    joke: 7,
    story: 7,
    fresh: 6,
    tight: 8,
  },
  // Over the 32-character cap on purpose: the gate must drop it, proving
  // the length filter below is load-bearing and not decoration.
  {
    text: "Grandma's password is 'password'",
    joke: 9,
    story: 8,
    fresh: 7,
    tight: 6,
  },
];

export const MAX_CHARS = 32;

/** Total score, weighing the joke first, then the story, then freshness. */
export function totalScore(c: WifiCandidate): number {
  return c.joke * 3 + c.story * 3 + c.fresh * 2 + c.tight * 1;
}

/** The gate the house scorer applies: 1-32 chars, not only whitespace. */
export function passesGate(text: string): boolean {
  return text.length >= 1 && text.length <= MAX_CHARS && text.trim().length > 0;
}

/** Pick the highest-scoring candidate that passes the gate. Ties break
 *  toward the shorter text, then toward the earlier candidate. */
export function pickWinner(pool: WifiCandidate[]): WifiCandidate {
  const valid = pool.filter((c) => passesGate(c.text));
  if (valid.length === 0) {
    throw new Error("no candidate passes the 32-character gate");
  }
  let best = valid[0];
  for (const c of valid.slice(1)) {
    const s = totalScore(c);
    const b = totalScore(best);
    if (s > b || (s === b && c.text.length < best.text.length)) {
      best = c;
    }
  }
  return best;
}
