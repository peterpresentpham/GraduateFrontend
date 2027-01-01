import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { ClassInfo, ClassStatistic } from '../../api/types';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { averageByQuestion } from '../../lib/statistics';
import { ClassStatisticDialog } from './ClassStatisticDialog';
import { QuestionScoreChart, StudentScoreChart } from './StatisticCharts';
import { StudentListDialog } from './StudentListDialog';

type Dialog = { kind: 'students' | 'statistic'; item: ClassInfo };

function SemesterClasses({ classes }: { classes: ClassStatistic[] }) {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const shown = classes.filter((item) => !hidden.has(item.class_info.classMongoId));
  const rows = useMemo(() => classes.map((item) => item.class_info), [classes]);

  const toggle = (id: string) => {
    const next = new Set(hidden);
    if (!next.delete(id)) next.add(id);
    setHidden(next);
  };
  const columns = useMemo<TableColumn<ClassInfo>[]>(
    () => [
      { key: 'name', header: t('nameCourse'), value: (item) => item.name },
      { key: 'courseId', header: t('courseId'), value: (item) => item.courseId },
      { key: 'classId', header: t('classId'), value: (item) => item.classId },
      { key: 'tc', header: t('tc'), value: (item) => item.tc, align: 'right' },
      { key: 'weight', header: t('scoreWeight'), value: (item) => item.weight },
      {
        key: 'actions',
        header: t('detail'),
        value: () => null,
        screenOnly: true,
        cell: (item) => (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setDialog({ kind: 'students', item })}
            >
              {t('studentList')}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setDialog({ kind: 'statistic', item })}
            >
              {t('statistic')}
            </button>
          </div>
        ),
      },
    ],
    [t]
  );

  return (
    <>
      {classes.length > 0 && (
        <fieldset className="flex flex-wrap gap-x-6 gap-y-2">
          <legend className="mb-1 text-sm font-medium">{t('includedCourses')}</legend>
          {classes.map(({ class_info: item }) => (
            <label key={item.classMongoId} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={!hidden.has(item.classMongoId)}
                onChange={() => toggle(item.classMongoId)}
              />
              {item.name}
            </label>
          ))}
        </fieldset>
      )}
      <div className="grid gap-5 xl:grid-cols-2">
        <StudentScoreChart scores={shown.flatMap((item) => item.student_statistic)} />
        <QuestionScoreChart questions={averageByQuestion(shown)} />
      </div>
      <DataTable
        label={t('courses')}
        rows={rows}
        rowKey={(item) => item.classMongoId}
        columns={columns}
        initialSort={{ key: 'name' }}
        exportName="courses"
      />
      {dialog?.kind === 'students' && (
        <StudentListDialog item={dialog.item} onClose={() => setDialog(null)} />
      )}
      {dialog?.kind === 'statistic' && (
        <ClassStatisticDialog item={dialog.item} onClose={() => setDialog(null)} />
      )}
    </>
  );
}

export default function Courses() {
  const { t } = useTranslation();
  const semesters = useQuery(queries.semesters());
  const [chosen, setChosen] = useState<string | null>(null);
  const current = semesters.data?.find((item) => item.is_current) ?? semesters.data?.[0];
  const semester = chosen ?? current?.title ?? '';
  const statistics = useQuery({
    ...queries.semesterStatistics(semester),
    enabled: semester !== '',
  });

  return (
    <Page title={t('courses')}>
      <Loaded query={semesters}>
        {(items) => (
          <>
            <label className="flex items-center gap-3">
              {t('semester')}
              <select
                className="field w-auto"
                value={semester}
                onChange={(event) => setChosen(event.target.value)}
              >
                {items.map((item) => (
                  <option key={item.id}>{item.title}</option>
                ))}
              </select>
            </label>
            <Loaded query={statistics}>
              {(classes) => <SemesterClasses key={semester} classes={classes} />}
            </Loaded>
          </>
        )}
      </Loaded>
    </Page>
  );
}
