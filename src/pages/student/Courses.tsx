import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { SemesterRecord, StudentClass } from '../../api/types';
import { BarChart } from '../../components/charts/BarChart';
import { LineChart } from '../../components/charts/LineChart';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Details } from '../../components/Details';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { letterDistribution, letterGrade } from '../../lib/grades';
import { RatingDialog } from './RatingDialog';

/** The current semester's classes can be rated, except after failing the final exam. */
const canRate = (item: StudentClass) =>
  item.is_current && (item.finalScore === null || item.finalScore >= 4);

function StudyCharts({ classes, records }: { classes: StudentClass[]; records: SemesterRecord[] }) {
  const { t } = useTranslation();
  const [semester, setSemester] = useState('');
  const semesters = [...new Set(classes.map((item) => item.semester))].toSorted().toReversed();
  const shown = semester ? classes.filter((item) => item.semester === semester) : classes;
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <LineChart
        title={t('studyChart')}
        labelName={t('semester')}
        data={records.map(({ semester: label, gpa, cpa }) => ({ label, gpa, cpa }))}
        series={[
          { key: 'gpa', name: 'GPA' },
          { key: 'cpa', name: 'CPA' },
        ]}
        domain={[0, 4]}
      />
      <div className="space-y-2">
        <BarChart
          title={t('gradeChart')}
          labelName={t('courseScore')}
          data={letterDistribution(shown.map((item) => item.courseScore))}
          series={[{ key: 'value', name: t('courses') }]}
        />
        <select
          className="field w-auto"
          aria-label={t('semester')}
          value={semester}
          onChange={(event) => setSemester(event.target.value)}
        >
          <option value="">{t('allSemesters')}</option>
          {semesters.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function Courses() {
  const { t } = useTranslation();
  const classes = useQuery(queries.studentClasses());
  const profile = useQuery(queries.profile());
  const [selected, setSelected] = useState<StudentClass | null>(null);
  const [isRating, setRating] = useState(false);

  const columns = useMemo<TableColumn<StudentClass>[]>(
    () => [
      { key: 'semester', header: t('semester'), value: (item) => item.semester },
      { key: 'name', header: t('nameCourse'), value: (item) => item.name },
      { key: 'courseId', header: t('courseId'), value: (item) => item.courseId },
      { key: 'classId', header: t('classId'), value: (item) => item.classId },
      { key: 'tc', header: t('tc'), value: (item) => item.tc, align: 'right' },
      {
        key: 'courseScore',
        header: t('courseScore'),
        value: (item) => item.courseScore,
        cell: (item) => letterGrade(item.courseScore),
        align: 'center',
      },
    ],
    [t]
  );

  return (
    <Page title={t('courses')}>
      <Loaded query={classes}>
        {(items) => (
          <>
            <StudyCharts
              classes={items}
              records={profile.data?.profile.education_information?.semesters ?? []}
            />
            <DataTable
              label={t('courses')}
              rows={items}
              rowKey={(item) => item.manageId}
              columns={columns}
              initialSort={{ key: 'semester', descending: true }}
              exportName="courses"
              selectedKey={selected?.manageId}
              onSelect={setSelected}
            />
          </>
        )}
      </Loaded>
      {selected && (
        <div className="card space-y-4">
          <Details
            columns={2}
            items={[
              [t('nameCourse'), selected.name],
              [t('teacherName'), selected.teacherName],
              [t('courseId'), selected.courseId],
              [t('classId'), selected.classId],
              [t('tc'), selected.tc],
              [t('scoreWeight'), selected.weight],
              [t('processScore'), selected.processScore],
              [t('finalScore'), selected.finalScore],
              [t('courseScore'), selected.courseScore],
            ]}
          />
          {canRate(selected) && (
            <button type="button" className="btn btn-primary" onClick={() => setRating(true)}>
              {t('rate')}
            </button>
          )}
        </div>
      )}
      {selected && isRating && <RatingDialog item={selected} onClose={() => setRating(false)} />}
    </Page>
  );
}
