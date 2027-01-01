import type { ClassStudent } from '../api/types';

export type ScoreField = 'processScore' | 'finalScore';
export type ScoreDraft = Record<string, Partial<Record<ScoreField, string>>>;

export const isValidScore = (text: string) => {
  if (text.trim() === '') return true;
  const value = Number(text);
  return Number.isFinite(value) && value >= 0 && value <= 10;
};

/** The scores that differ from what is saved, in the form the API expects. An empty text clears. */
export function changedScores(students: readonly ClassStudent[], draft: ScoreDraft) {
  return students.flatMap((student) => {
    const changes: Partial<Record<ScoreField, number | null>> = {};
    for (const [field, text] of Object.entries(draft[student.id] ?? {}) as [ScoreField, string][]) {
      const value = text.trim() === '' ? null : Number(text);
      if (value !== student[field]) changes[field] = value;
    }
    return Object.keys(changes).length ? [{ id: student.id, ...changes }] : [];
  });
}

/**
 * Turn an imported sheet into score changes. Students are matched by student number only;
 * `headers` maps the texts of the header row to what the column contains.
 */
export function importScores(
  rows: readonly unknown[][],
  students: readonly ClassStudent[],
  headers: Record<string, 'student_id' | ScoreField>
) {
  const columns = (rows[0] ?? []).map((cell) => headers[String(cell ?? '').trim()]);
  const idColumn = columns.indexOf('student_id');
  if (idColumn < 0) return null;
  const byNumber = new Map(students.map((student) => [student.student_id, student]));
  const draft: ScoreDraft = {};
  let unknown = 0;
  for (const row of rows.slice(1)) {
    const student = byNumber.get(String(row[idColumn] ?? '').trim());
    if (!student) {
      unknown += 1;
      continue;
    }
    columns.forEach((column, index) => {
      if (column !== 'processScore' && column !== 'finalScore') return;
      const cell = row[index];
      // An empty cell leaves the saved score alone.
      if (cell !== null && cell !== undefined) {
        (draft[student.id] ??= {})[column] = String(cell);
      }
    });
  }
  return { draft, unknown };
}
