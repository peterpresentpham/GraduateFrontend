import { describe, expect, it } from 'vitest';
import type {
  AdminEvaluation,
  ClassStatistic,
  ClassStudent,
  TeacherEvaluation,
} from '../api/types';
import { summarizeAdminEvaluation, summarizeTeacherEvaluation } from './evaluation';
import { letterDistribution, letterGrade } from './grades';
import { move, toDraft, toRequest } from './questions';
import { changedScores, importScores, isValidScore } from './scores';
import { averageByQuestion, scoreDistribution } from './statistics';

describe('grades', () => {
  it.each([
    [null, null],
    [0, 'F'],
    [3.9, 'F'],
    [4, 'D'],
    [4.9, 'D'],
    [5, 'D+'],
    [5.5, 'C'],
    [6.5, 'C+'],
    [7, 'B'],
    [8, 'B+'],
    [8.5, 'A'],
    [9.4, 'A'],
    [9.5, 'A+'],
    [10, 'A+'],
  ])('%s is %s', (score, letter) => expect(letterGrade(score)).toBe(letter));

  it('counts letters and leaves out missing scores', () => {
    const counts = letterDistribution([9, 9, 3, null]).filter((item) => item.value > 0);
    expect(counts).toEqual([
      { label: 'F', value: 1 },
      { label: 'A', value: 2 },
    ]);
  });
});

describe('statistics', () => {
  it('puts boundaries in the upper range and 5 in the last', () => {
    const counts = scoreDistribution([1, 1.9, 2, 3, 4, 5]).map((item) => item.value);
    expect(counts).toEqual([2, 1, 1, 2]);
  });

  it('averages per question without changing its input', () => {
    const classes = [
      { answer_statistic: [{ count: 1, title: 'A', score: 2 }] },
      { answer_statistic: [] },
      {
        answer_statistic: [
          { count: 1, title: 'B', score: 5 },
          { count: 2, title: 'A', score: 4 },
        ],
      },
    ] as unknown as ClassStatistic[];
    const copy = structuredClone(classes);
    const expected = [
      { count: 1, title: 'A', score: 3 },
      { count: 2, title: 'B', score: 5 },
    ];
    expect(averageByQuestion(classes)).toEqual(expected);
    expect(averageByQuestion(classes)).toEqual(expected);
    expect(classes).toEqual(copy);
  });
});

describe('evaluation', () => {
  it('combines the scores a teacher sees', () => {
    const item = {
      compliance: 8,
      cooperate: 9,
      serve: 7,
      course_apartment: 10,
      result_student: 4,
      research_raw: [{ knc: 0.5 }, { knc: 0.25 }],
    } as TeacherEvaluation;
    expect(summarizeTeacherEvaluation(item)).toMatchObject({
      course: 8.6,
      compliance: 8,
      research: 0.75,
      workResult: 5.45,
      attitude: 7,
      total: 12.45,
    });
  });

  it("counts half of the department's score when no student answered", () => {
    const item = { course_apartment: 9, course_student: 0, research_raw: [{ knc: 0.3 }] };
    expect(summarizeAdminEvaluation(item as AdminEvaluation)).toMatchObject({
      course: 4.5,
      research: 3,
    });
    const missing = { course_apartment: null, course_student: null, research_raw: [] };
    expect(summarizeAdminEvaluation(missing as unknown as AdminEvaluation).course).toBeNull();
  });
});

describe('scores', () => {
  const students = [
    { id: 'a', student_id: '001', processScore: 5, finalScore: null },
    { id: 'b', student_id: '002', processScore: null, finalScore: 7 },
  ] as ClassStudent[];
  const headers = { MSSV: 'student_id', QT: 'processScore', CK: 'finalScore' } as const;

  it.each([
    ['', true],
    ['7.5', true],
    ['10', true],
    ['10.1', false],
    ['-1', false],
    ['abc', false],
  ])('validates %s', (text, valid) => expect(isValidScore(text)).toBe(valid));

  it('sends only what changed', () => {
    const draft = { a: { processScore: '5', finalScore: '8.5' }, b: { finalScore: '' } };
    expect(changedScores(students, draft)).toEqual([
      { id: 'a', finalScore: 8.5 },
      { id: 'b', finalScore: null },
    ]);
  });

  it('imports by column name, skipping empty cells and unknown students', () => {
    const rows = [
      ['Tên', 'MSSV', 'QT', 'CK'],
      ['An', '001', null, 9],
      ['Bình', '002', 6.5, null],
      ['Lạ', '999', 1, 1],
    ];
    expect(importScores(rows, students, headers)).toEqual({
      draft: { a: { finalScore: '9' }, b: { processScore: '6.5' } },
      unknown: 1,
    });
    expect(importScores([['Tên', 'QT']], students, headers)).toBeNull();
  });
});

describe('questions', () => {
  it('round-trips a questionnaire and keeps the order of edits', () => {
    const questions = [
      { id: '1', title: 'A', type: 'none', answers: [{ id: 'x', title: 'Có', score: 5 }] },
      { id: '2', title: 'B', type: 'none', answers: [{ id: 'y', title: 'Không', score: 1 }] },
    ];
    expect(toRequest(toDraft(questions))).toEqual({ data: questions });
    expect(toRequest(move(toDraft(questions), 1, -1)).data.map((item) => item.id)).toEqual([
      '2',
      '1',
    ]);
    expect(move([1, 2], 0, -1)).toEqual([1, 2]);
  });
});
