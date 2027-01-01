import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { Research } from '../../api/types';
import { BarChart } from '../../components/charts/BarChart';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Details } from '../../components/Details';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { summarizeTeacherEvaluation } from '../../lib/evaluation';
import { round } from '../../lib/math';

type Row = ReturnType<typeof summarizeTeacherEvaluation>;

const NO_ROWS: Row[] = [];

export default function Evaluation() {
  const { t } = useTranslation();
  const query = useQuery({
    ...queries.teacherEvaluations(),
    select: (items) => items.map(summarizeTeacherEvaluation),
  });
  const rows = query.data ?? NO_ROWS;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = rows.find((item) => item.semester_id === selectedId);

  const columns = useMemo<TableColumn<Row>[]>(
    () => [
      { key: 'semester', header: t('semester'), value: (item) => item.semester_title },
      { key: 'workResult', header: t('workResult'), value: (r) => r.workResult, align: 'right' },
      { key: 'attitude', header: t('attitude'), value: (item) => item.attitude, align: 'right' },
      { key: 'total', header: t('total'), value: (item) => item.total, align: 'right' },
    ],
    [t]
  );
  const researchColumns = useMemo<TableColumn<Research>[]>(
    () => [
      { key: 'title', header: t('title'), value: (item) => item.title },
      { key: 'knc', header: t('knc'), value: (item) => item.knc, align: 'right' },
    ],
    [t]
  );
  const chartRows = rows.toSorted((a, b) => a.semester_title.localeCompare(b.semester_title));

  return (
    <Page title={t('evaluate')}>
      <Loaded query={query}>
        {() => (
          <>
            <BarChart
              title={t('evaluationChart')}
              labelName={t('semester')}
              data={chartRows.map((item) => ({
                label: item.semester_title,
                workResult: item.workResult,
                attitude: item.attitude,
              }))}
              series={[
                { key: 'workResult', name: t('workResult') },
                { key: 'attitude', name: t('attitude') },
              ]}
              domain={[0, 20]}
            />
            <DataTable
              label={t('evaluate')}
              rows={rows}
              rowKey={(item) => item.semester_id}
              columns={columns}
              initialSort={{ key: 'semester', descending: true }}
              exportName="evaluation"
              selectedKey={selectedId}
              onSelect={(item) => setSelectedId(item.semester_id)}
            />
          </>
        )}
      </Loaded>
      {selected && (
        <div className="card space-y-5">
          <h2 className="text-lg font-semibold">{`${t('semester')} ${selected.semester_title}`}</h2>
          <Details
            columns={2}
            items={[
              [t('conscientious'), `${round(selected.result_student * 2)} / 10`],
              [t('compliance'), `${selected.compliance} / 10`],
              [t('cooperate'), `${selected.cooperate} / 10`],
              [t('serve'), `${selected.serve} / 10`],
              [t('course_apartment'), `${selected.course_apartment} / 10`],
              [t('result_student'), `${selected.result_student} / 5`],
              [t('research'), selected.research],
            ]}
          />
          {selected.research_raw.length > 0 && (
            <DataTable
              key={selected.semester_id}
              label={t('research')}
              rows={selected.research_raw}
              rowKey={(item) => item.title}
              columns={researchColumns}
            />
          )}
        </div>
      )}
    </Page>
  );
}
