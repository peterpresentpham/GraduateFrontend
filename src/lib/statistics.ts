import type { ClassStatistic, QuestionScore } from '../api/types';
import { average, round } from './math';

const RANGES = ['oneTwo', 'twoThree', 'threeFour', 'fourFive'] as const;

/** Count the average scores students gave (1 to 5) per one-point range; 5 belongs to the last. */
export const scoreDistribution = (scores: readonly number[]) =>
  RANGES.map((key, index) => ({
    key,
    value: scores.filter((score) => Math.min(Math.max(Math.floor(score), 1), 4) === index + 1)
      .length,
  }));

/** Average score per question over several classes, matched by the text of the question. */
export function averageByQuestion(classes: readonly ClassStatistic[]): QuestionScore[] {
  const scores = new Map<string, number[]>();
  for (const { title, score } of classes.flatMap((item) => item.answer_statistic)) {
    scores.set(title, [...(scores.get(title) ?? []), score]);
  }
  return [...scores].map(([title, values], index) => ({
    count: index + 1,
    title,
    score: round(average(values)),
  }));
}
