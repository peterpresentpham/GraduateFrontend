import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { summarizeAdminEvaluation } from '../../lib/evaluation';

type Row = ReturnType<typeof summarizeAdminEvaluation>;

export default function Evaluations() {
  const { t } = useTranslation();
  const semesters = useQuery(queries.semesters());
  const [semester, setSemester] = useState('current');
  const evaluations = useQuery({
    ...queries.adminEvaluations(semester),
    select: (items) => items.map(summarizeAdminEvaluation),
  });

  const columns = useMemo<TableColumn<Row>[]>(() => {
    const score = (
      key: 'course' | 'research' | 'serve' | 'conscientious' | 'compliance' | 'cooperate',
      group: string
    ): TableColumn<Row> => ({
      key,
      header: `${group}: ${t(key)}`,
      value: (item) => item[key],
      align: 'right',
    });
    return [
      { key: 'teacher', header: t('teacher'), value: (item) => item.teacher_name },
      { key: 'semester', header: t('semester'), value: (item) => item.semester_title },
      score('course', t('workResult')),
      score('research', t('workResult')),
      score('serve', t('workResult')),
      score('conscientious', t('attitude')),
      score('compliance', t('attitude')),
      score('cooperate', t('attitude')),
    ];
  }, [t]);

  return (
    <Page title={t('evaluateTeachers')}>
      <label className="flex items-center gap-3">
        {t('semester')}
        <select
          className="field w-auto"
          value={semester}
          onChange={(event) => setSemester(event.target.value)}
        >
          {/* The current semester is asked for by name, before the list has arrived. */}
          {!semesters.data && <option value="current">…</option>}
          {semesters.data?.map(({ id, title, is_current }) => (
            <option key={id} value={is_current ? 'current' : title}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <Loaded query={evaluations}>
        {(rows) => (
          <DataTable
            label={t('evaluateTeachers')}
            rows={rows}
            rowKey={(item) => item.teacher_id}
            columns={columns}
            initialSort={{ key: 'teacher' }}
            exportName="evaluations"
          />
        )}
      </Loaded>
    </Page>
  );
}
