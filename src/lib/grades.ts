export const LETTERS = ['F', 'D', 'D+', 'C', 'C+', 'B', 'B+', 'A', 'A+'] as const;
export type Letter = (typeof LETTERS)[number];

/** Lowest score of each letter, in the order of `LETTERS`. */
const BOUNDS = [0, 4, 5, 5.5, 6.5, 7, 8, 8.5, 9.5];

export function letterGrade(score: number | null): Letter | null {
  if (score === null) return null;
  const index = BOUNDS.findLastIndex((bound) => score >= bound);
  return LETTERS[Math.max(index, 0)]!;
}

export function letterDistribution(scores: readonly (number | null)[]) {
  const letters = scores.map(letterGrade);
  return LETTERS.map((letter) => ({
    label: letter,
    value: letters.filter((item) => item === letter).length,
  }));
}
