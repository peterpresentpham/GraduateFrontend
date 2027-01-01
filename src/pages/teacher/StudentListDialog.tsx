import { useMutation, useQuery } from '@tanstack/react-query';
import { type ChangeEvent, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../../api/client';
import { queries, queryClient } from '../../api/queries';
import type { ClassDetail, ClassInfo, ClassStudent } from '../../api/types';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { Loaded } from '../../components/Status';
import { readExcel } from '../../lib/excel';
import {
  type ScoreDraft,
  type ScoreField,
  changedScores,
  importScores,
  isValidScore,
} from '../../lib/scores';

interface TableProps {
  detail: ClassDetail;
  draft: ScoreDraft;
  onDraft: (draft: ScoreDraft) => void;
}

function ScoreTable({ detail, draft, onDraft }: TableProps) {
  const { t } = useTranslation();

  const columns = useMemo<TableColumn<ClassStudent>[]>(() => {
    const score = (field: ScoreField): TableColumn<ClassStudent> => ({
      key: field,
      header: t(field),
      value: (student) => student[field],
      align: 'right',
      cell: detail.is_current
        ? (student) => {
            const text = draft[student.id]?.[field] ?? String(student[field] ?? '');
            return (
              <input
                className="field w-20 text-right"
                inputMode="decimal"
                aria-label={`${t(field)}: ${student.name}`}
                aria-invalid={!isValidScore(text)}
                value={text}
                onChange={(event) =>
                  onDraft({
                    ...draft,
                    [student.id]: {
                      ...draft[student.id],
                      // A decimal comma is what Vietnamese keyboards type.
                      [field]: event.target.value.replace(',', '.'),
                    },
                  })
                }
              />
            );
          }
        : undefined,
    });
    return [
      { key: 'student_id', header: t('studentId'), value: (student) => student.student_id },
      { key: 'name', header: t('name'), value: (student) => student.name },
      { key: 'className', header: t('class'), value: (student) => student.className },
      { key: 'course', header: t('_course'), value: (student) => student.course },
      { key: 'school', header: t('school'), value: (student) => student.school },
      score('processScore'),
      score('finalScore'),
    ];
  }, [detail.is_current, draft, onDraft, t]);

  const onImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const result = importScores(await readExcel(file), detail.students, {
        [t('studentId')]: 'student_id',
        [t('processScore')]: 'processScore',
        [t('finalScore')]: 'finalScore',
      });
      if (!result) {
        toast.error(t('importMissingColumn', { column: t('studentId') }));
        return;
      }
      onDraft(result.draft);
      const count = changedScores(detail.students, result.draft).length;
      toast.info(t('importResult', { count, unknown: result.unknown }));
    } catch {
      toast.error(t('importFailed'));
    }
  };

  return (
    <DataTable
      label={t('studentList')}
      rows={detail.students}
      rowKey={(student) => student.id}
      columns={columns}
      initialSort={{ key: 'student_id' }}
      exportName={`students-${detail.classId}`}
      toolbar={
        detail.is_current && (
          <label className="btn btn-secondary cursor-pointer focus-within:outline-2">
            {t('importExcel')}
            <input
              type="file"
              className="sr-only"
              accept=".xlsx"
              onChange={(event) => void onImport(event)}
            />
          </label>
        )
      }
    />
  );
}

/** The students of a class. Scores can be changed during the current semester. */
export function StudentListDialog({ item, onClose }: { item: ClassInfo; onClose: () => void }) {
  const { t } = useTranslation();
  const detail = useQuery(queries.classDetail(item.classMongoId));
  const [draft, setDraft] = useState<ScoreDraft>({});
  const changes = changedScores(detail.data?.students ?? [], draft);
  const isValid = Object.values(draft).every((fields) => Object.values(fields).every(isValidScore));

  const save = useMutation({
    mutationFn: () => api.put('class/teacher/score', changes, { class_id: item.classMongoId }),
    onSuccess: async () => {
      await queryClient.invalidateQueries(queries.classDetail(item.classMongoId));
      setDraft({});
      toast.success(t('updateScoreSuccess'));
    },
    onError: (error) => toast.error(error.message),
  });
  const close = () => {
    if (changes.length === 0 || window.confirm(t('discardChanges'))) onClose();
  };

  return (
    <Modal
      size="large"
      title={`${t('studentList')}: ${item.name}`}
      onClose={close}
      actions={
        changes.length > 0 && (
          <button
            type="button"
            className="btn btn-primary"
            disabled={!isValid || save.isPending}
            onClick={() => save.mutate()}
          >
            {t('saveChanges', { count: changes.length })}
          </button>
        )
      }
    >
      {!isValid && (
        <p role="alert" className="mb-3 text-negative">
          {t('scoreRange')}
        </p>
      )}
      <Loaded query={detail}>
        {(data) => <ScoreTable detail={data} draft={draft} onDraft={setDraft} />}
      </Loaded>
    </Modal>
  );
}
