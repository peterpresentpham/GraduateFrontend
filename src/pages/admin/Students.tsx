import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { StudentSummary } from '../../api/types';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';

export default function Students() {
  const { t } = useTranslation();
  const students = useQuery(queries.students());
  const columns = useMemo<TableColumn<StudentSummary>[]>(
    () => [
      { key: 'student_id', header: t('studentId'), value: (item) => item.student_id },
      { key: 'name', header: t('name'), value: (item) => item.name },
      { key: 'gender', header: t('gender'), value: (item) => t(item.gender) },
      { key: 'email', header: t('email'), value: (item) => item.email },
      { key: 'class', header: t('class'), value: (item) => item.class },
      { key: 'course', header: t('_course'), value: (item) => item.course },
    ],
    [t]
  );
  return (
    <Page title={t('aboutStudent')}>
      <Loaded query={students}>
        {(rows) => (
          <DataTable
            label={t('aboutStudent')}
            rows={rows}
            rowKey={(item) => item.id}
            columns={columns}
            initialSort={{ key: 'student_id' }}
            exportName="students"
          />
        )}
      </Loaded>
    </Page>
  );
}
