import { useMutation, useQuery } from '@tanstack/react-query';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../../api/client';
import { queries, queryClient } from '../../api/queries';
import type { Questionnaire, StudentClass } from '../../api/types';
import { Modal } from '../../components/Modal';
import { Loaded } from '../../components/Status';

interface FormProps {
  item: StudentClass;
  initial: Questionnaire;
  formId: string;
  onSaved: () => void;
}

function RatingForm({ item, initial, formId, onSaved }: FormProps) {
  const { t } = useTranslation();
  const [feedback, setFeedback] = useState(initial.feedback);
  const [answers, setAnswers] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      initial.question.flatMap((question) => {
        const selected = question.answers.find((answer) => answer.selected);
        return selected ? [[question.id!, selected.id!]] : [];
      })
    )
  );
  const save = useMutation({
    mutationFn: () =>
      api.post(
        'answer/student',
        {
          answers_object_list: Object.entries(answers).map(([question_id, answer_id]) => ({
            question_id,
            answer_id,
          })),
          feedback,
        },
        { class_manage_id: item.manageId }
      ),
    onSuccess: async () => {
      toast.success(t('success'));
      await queryClient.invalidateQueries(queries.studentAnswers(item));
      onSaved();
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <form
      id={formId}
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (!save.isPending) save.mutate();
      }}
    >
      {initial.question.map((question, index) => (
        <fieldset key={question.id} className="space-y-2">
          <legend className="mb-2 font-semibold whitespace-pre-line">
            {`${t('question')} ${index + 1}: ${question.title.trim()}`}
          </legend>
          {question.answers.map((answer) => (
            <label key={answer.id} className="flex items-start gap-3">
              <input
                type="radio"
                required
                className="mt-0.5 size-5 shrink-0"
                name={question.id}
                checked={answers[question.id!] === answer.id}
                onChange={() => setAnswers({ ...answers, [question.id!]: answer.id! })}
              />
              {answer.title}
            </label>
          ))}
        </fieldset>
      ))}
      <label className="block">
        <span className="mb-2 block font-semibold">{t('yourFeedback')}</span>
        <textarea
          className="field"
          rows={4}
          maxLength={5000}
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
        />
      </label>
    </form>
  );
}

export function RatingDialog({ item, onClose }: { item: StudentClass; onClose: () => void }) {
  const { t } = useTranslation();
  const formId = useId();
  const questionnaire = useQuery(queries.studentAnswers(item));
  return (
    <Modal
      title={`${item.name} / ${item.teacherName}`}
      onClose={onClose}
      actions={
        questionnaire.data && (
          <button form={formId} className="btn btn-primary">
            {t(questionnaire.data.isSaved ? 'edit' : 'send')}
          </button>
        )
      }
    >
      <Loaded query={questionnaire}>
        {(data) => <RatingForm item={item} initial={data} formId={formId} onSaved={onClose} />}
      </Loaded>
    </Modal>
  );
}
