import { useMutation, useQuery } from '@tanstack/react-query';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MdAdd, MdArrowDownward, MdArrowUpward, MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';
import { api } from '../../api/client';
import { queries, queryClient } from '../../api/queries';
import type { Course, Question } from '../../api/types';
import { Modal } from '../../components/Modal';
import { Loaded } from '../../components/Status';
import { exportExcel } from '../../lib/excel';
import {
  type DraftQuestion,
  move,
  newAnswer,
  newQuestion,
  toDraft,
  toRequest,
} from '../../lib/questions';

interface ListButtonsProps {
  name: string;
  isFirst: boolean;
  isLast: boolean;
  isOnly?: boolean;
  onMove: (by: -1 | 1) => void;
  onDelete: () => void;
}

function ListButtons({ name, isFirst, isLast, isOnly, onMove, onDelete }: ListButtonsProps) {
  const { t } = useTranslation();
  const button = 'rounded p-1.5 enabled:hover:bg-primary-200 disabled:opacity-30';
  return (
    <div className="flex shrink-0">
      <button
        type="button"
        className={button}
        aria-label={`${t('moveUp')}: ${name}`}
        disabled={isFirst}
        onClick={() => onMove(-1)}
      >
        <MdArrowUpward size={18} />
      </button>
      <button
        type="button"
        className={button}
        aria-label={`${t('moveDown')}: ${name}`}
        disabled={isLast}
        onClick={() => onMove(1)}
      >
        <MdArrowDownward size={18} />
      </button>
      <button
        type="button"
        className={button}
        aria-label={`${t('delete')}: ${name}`}
        disabled={isOnly}
        onClick={onDelete}
      >
        <MdDelete size={18} />
      </button>
    </div>
  );
}

interface EditorProps {
  question: DraftQuestion;
  number: number;
  isLast: boolean;
  onChange: (question: DraftQuestion) => void;
  onMove: (by: -1 | 1) => void;
  onDelete: () => void;
}

function QuestionEditor({ question, number, isLast, onChange, onMove, onDelete }: EditorProps) {
  const { t } = useTranslation();
  const name = `${t('question')} ${number}`;
  const { answers } = question;
  const setAnswer = (index: number, changes: { title?: string; score?: string }) =>
    onChange({
      ...question,
      answers: answers.map((item, i) => (i === index ? { ...item, ...changes } : item)),
    });
  return (
    <fieldset className="card space-y-3">
      <div className="flex items-center justify-between">
        <legend className="font-semibold">{name}</legend>
        <ListButtons
          name={name}
          isFirst={number === 1}
          isLast={isLast}
          onMove={onMove}
          onDelete={onDelete}
        />
      </div>
      <textarea
        required
        rows={2}
        maxLength={1000}
        className="field"
        aria-label={name}
        value={question.title}
        onChange={(event) => onChange({ ...question, title: event.target.value })}
      />
      {answers.map((answer, index) => {
        const answerName = `${name}, ${t('answer')} ${index + 1}`;
        return (
          <div key={answer.key} className="flex items-center gap-2 pl-4">
            <input
              required
              maxLength={1000}
              className="field"
              aria-label={answerName}
              placeholder={t('answer')}
              value={answer.title}
              onChange={(event) => setAnswer(index, { title: event.target.value })}
            />
            <input
              required
              type="number"
              min={0}
              max={5}
              step="any"
              className="field w-24 shrink-0"
              aria-label={`${answerName}, ${t('score')}`}
              placeholder={t('score')}
              value={answer.score}
              onChange={(event) => setAnswer(index, { score: event.target.value })}
            />
            <ListButtons
              name={answerName}
              isFirst={index === 0}
              isLast={index === answers.length - 1}
              isOnly={answers.length === 1}
              onMove={(by) => onChange({ ...question, answers: move(answers, index, by) })}
              onDelete={() =>
                onChange({ ...question, answers: answers.filter((_, i) => i !== index) })
              }
            />
          </div>
        );
      })}
      <button
        type="button"
        className="btn btn-secondary ml-4"
        onClick={() => onChange({ ...question, answers: [...answers, newAnswer()] })}
      >
        <MdAdd aria-hidden /> {t('addAnswer')}
      </button>
    </fieldset>
  );
}

interface FormProps {
  course: Course;
  initial: Question[];
  formId: string;
  onSaved: () => void;
}

function QuestionsForm({ course, initial, formId, onSaved }: FormProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(() => toDraft(initial));
  const save = useMutation({
    mutationFn: () => api.put('question/course', toRequest(draft), { course_id: course.id }),
    onSuccess: async () => {
      await queryClient.invalidateQueries(queries.courseQuestions(course.id));
      toast.success(t('success'));
      onSaved();
    },
    onError: (error) => toast.error(error.message),
  });
  const onExport = () =>
    exportExcel(
      `questions-${course.courseId}`,
      [
        { header: t('question'), value: (row) => row.question },
        { header: t('answer'), value: (row) => row.title },
        { header: t('score'), value: (row) => Number(row.score) },
      ],
      draft.flatMap((question) =>
        question.answers.map((answer) => ({ question: question.title, ...answer }))
      )
    ).catch(() => toast.error(t('fail')));

  return (
    <form
      id={formId}
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!save.isPending) save.mutate();
      }}
    >
      <p>{t('questionsNote')}</p>
      {draft.map((question, index) => (
        <QuestionEditor
          key={question.key}
          question={question}
          number={index + 1}
          isLast={index === draft.length - 1}
          onChange={(next) => setDraft(draft.map((item, i) => (i === index ? next : item)))}
          onMove={(by) => setDraft(move(draft, index, by))}
          onDelete={() => setDraft(draft.filter((_, i) => i !== index))}
        />
      ))}
      <div className="flex gap-2">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setDraft([...draft, newQuestion()])}
        >
          <MdAdd aria-hidden /> {t('addQuestion')}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => void onExport()}>
          Excel
        </button>
      </div>
    </form>
  );
}

/** Edit the questionnaire students fill in for one course. */
export function QuestionsDialog({ course, onClose }: { course: Course; onClose: () => void }) {
  const { t } = useTranslation();
  const formId = useId();
  const questions = useQuery(queries.courseQuestions(course.id));
  return (
    <Modal
      title={`${t('questionnaire')}: ${course.name}`}
      onClose={onClose}
      actions={
        questions.data && (
          <button form={formId} className="btn btn-primary">
            {t('save')}
          </button>
        )
      }
    >
      <Loaded query={questions}>
        {(data) => (
          <QuestionsForm
            course={course}
            initial={data.question}
            formId={formId}
            onSaved={onClose}
          />
        )}
      </Loaded>
    </Modal>
  );
}
