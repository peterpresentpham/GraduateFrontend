import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { TeacherSummary } from '../../api/types';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';

export default function Teachers() {
  const { t } = useTranslation();
  const teachers = useQuery(queries.teachers());
  const columns = useMemo<TableColumn<TeacherSummary>[]>(
    () => [
      { key: 'name', header: t('name'), value: (item) => item.name },
      { key: 'gender', header: t('gender'), value: (item) => t(item.gender) },
      { key: 'email', header: t('email'), value: (item) => item.email },
      { key: 'degree', header: t('degree'), value: (item) => item.degree },
    ],
    [t]
  );
  return (
    <Page title={t('teacherInfo')}>
      <Loaded query={teachers}>
        {(rows) => (
          <DataTable
            label={t('teacherInfo')}
            rows={rows}
            rowKey={(item) => item.id}
            columns={columns}
            initialSort={{ key: 'name' }}
            exportName="teachers"
          />
        )}
      </Loaded>
    </Page>
  );
}
