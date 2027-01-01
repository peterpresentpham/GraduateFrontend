import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { Course } from '../../api/types';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { QuestionsDialog } from './QuestionsDialog';

export default function Courses() {
  const { t } = useTranslation();
  const courses = useQuery(queries.courses());
  const [editing, setEditing] = useState<Course | null>(null);
  const columns = useMemo<TableColumn<Course>[]>(
    () => [
      { key: 'name', header: t('nameCourse'), value: (item) => item.name },
      { key: 'courseId', header: t('courseId'), value: (item) => item.courseId },
      { key: 'weight', header: t('scoreWeight'), value: (item) => item.weight },
      { key: 'tc', header: t('tc'), value: (item) => item.tc, align: 'right' },
      { key: 'program', header: t('program'), value: (item) => item.program },
      {
        key: 'questions',
        header: t('questionnaire'),
        value: () => null,
        screenOnly: true,
        cell: (item) => (
          <button
            type="button"
            className="btn btn-secondary"
            aria-label={`${t('edit')}: ${item.name}`}
            onClick={() => setEditing(item)}
          >
            {t('edit')}
          </button>
        ),
      },
    ],
    [t]
  );
  return (
    <Page title={t('courses')}>
      <Loaded query={courses}>
        {(rows) => (
          <DataTable
            label={t('courses')}
            rows={rows}
            rowKey={(item) => item.id}
            columns={columns}
            initialSort={{ key: 'name' }}
            exportName="courses"
          />
        )}
      </Loaded>
      {editing && <QuestionsDialog course={editing} onClose={() => setEditing(null)} />}
    </Page>
  );
}
