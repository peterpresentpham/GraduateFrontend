import type { Question } from '../api/types';

export interface DraftAnswer {
  key: string;
  id?: string;
  title: string;
  score: string;
}

export interface DraftQuestion {
  key: string;
  id?: string;
  type?: string;
  title: string;
  answers: DraftAnswer[];
}

const newKey = () => crypto.randomUUID();

export const newAnswer = (): DraftAnswer => ({ key: newKey(), title: '', score: '' });
export const newQuestion = (): DraftQuestion => ({
  key: newKey(),
  title: '',
  answers: [newAnswer()],
});

export const toDraft = (questions: readonly Question[]): DraftQuestion[] =>
  questions.map((question) => ({
    ...question,
    key: newKey(),
    answers: question.answers.map(({ id, title, score }) => ({
      key: newKey(),
      id,
      title,
      score: String(score),
    })),
  }));

/** The API replaces the whole questionnaire: what is missing is deleted, and the order is kept. */
export const toRequest = (draft: readonly DraftQuestion[]) => ({
  data: draft.map(({ id, type, title, answers }) => ({
    id,
    type,
    title,
    answers: answers.map((answer) => ({
      id: answer.id,
      title: answer.title,
      score: Number(answer.score),
    })),
  })),
});

/** The list with the item at `index` moved one place up (-1) or down (1). */
export function move<T>(items: readonly T[], index: number, by: -1 | 1): T[] {
  const target = index + by;
  if (target < 0 || target >= items.length) return [...items];
  const result = [...items];
  [result[index], result[target]] = [result[target]!, result[index]!];
  return result;
}
