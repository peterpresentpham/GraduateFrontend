import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { AdminPublication } from '../../api/types';
import { BarChart } from '../../components/charts/BarChart';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Details, ExternalLink } from '../../components/Details';
import { Page } from '../../components/Page';
import { Loaded } from '../../components/Status';
import { formatDate } from '../../lib/dates';
import { round, sum } from '../../lib/math';

/** One row per author: the same publication appears under each of its teachers. */
const keyOf = (item: AdminPublication) => `${item.id}-${item.teacher_id}`;
const totalWork = (rows: readonly AdminPublication[]) => round(sum(rows.map((item) => item.knc)));

export default function Publications() {
  const { t } = useTranslation();
  const publications = useQuery(queries.adminPublications());
  const [selected, setSelected] = useState<AdminPublication | null>(null);
  const yesNo = (value: boolean) => t(value ? 'true' : 'false');

  const columns = useMemo<TableColumn<AdminPublication>[]>(() => {
    const flag = (value: boolean) => t(value ? 'true' : 'false');
    return [
      { key: 'teacher', header: t('teacher'), value: (item) => item.teacher },
      { key: 'title', header: t('title'), value: (item) => item.title },
      { key: 'authors', header: t('authors'), value: (item) => item.authors, exportOnly: true },
      {
        key: 'conference',
        header: t('conference'),
        value: (item) => item.conference,
        exportOnly: true,
      },
      {
        key: 'issuedDate',
        header: t('issuedDate'),
        value: (item) => item.issuedDate,
        cell: (item) => formatDate(item.issuedDate),
      },
      { key: 'url', header: 'Link', value: (item) => item.url, exportOnly: true },
      { key: 'typePublish', header: t('typePublish'), value: (item) => item.typePublish.title },
      {
        key: 'numberOfPage',
        header: t('numberOfPage'),
        value: (item) => item.numberOfPage,
        align: 'right',
      },
      {
        key: 'benefit',
        header: t('benefit'),
        value: (item) => item.benefit,
        cell: (item) => item.benefit.toLocaleString(),
        align: 'right',
      },
      {
        key: 'first_author',
        header: t('firstAuthor'),
        value: (item) => flag(item.first_author),
        exportOnly: true,
      },
      {
        key: 'corresponding_author',
        header: t('correspondingAuthor'),
        value: (item) => flag(item.corresponding_author),
        exportOnly: true,
      },
      { key: 'weight', header: t('weight'), value: (item) => item.weight, exportOnly: true },
      { key: 'ability', header: t('ability'), value: (item) => item.ability, exportOnly: true },
      { key: 'knc', header: t('knc'), value: (item) => item.knc, align: 'right' },
    ];
  }, [t]);

  return (
    <Page title={t('publicationList')}>
      <Loaded query={publications}>
        {(rows) => {
          const ofTeacher = rows.filter((item) => item.teacher_id === selected?.teacher_id);
          return (
            <>
              <DataTable
                label={t('publicationList')}
                rows={rows}
                rowKey={keyOf}
                columns={columns}
                initialSort={{ key: 'issuedDate', descending: true }}
                exportName="publications"
                selectedKey={selected && keyOf(selected)}
                onSelect={setSelected}
                groupBy="teacher"
                groupSummary={(items) =>
                  `${t('rowCount', { count: items.length })}, ${t('knc')}: ${totalWork(items)}`
                }
              />
              {selected && (
                <div className="grid items-start gap-5 xl:grid-cols-2">
                  <div className="card">
                    <Details
                      items={[
                        [t('teacher'), selected.teacher],
                        [t('title'), selected.title],
                        ['Link', <ExternalLink key="url" url={selected.url} />],
                        [t('authors'), selected.authors],
                        [t('conference'), selected.conference],
                        [t('typePublish'), selected.typePublish.title],
                        [t('firstAuthor'), yesNo(selected.first_author)],
                        [t('correspondingAuthor'), yesNo(selected.corresponding_author)],
                        [t('numberOfPage'), selected.numberOfPage],
                        [t('benefit'), selected.benefit.toLocaleString()],
                        [t('weight'), selected.weight],
                        [t('ability'), selected.ability],
                        [t('knc'), selected.knc],
                      ]}
                    />
                  </div>
                  <BarChart
                    title={`${t('knc')}: ${selected.teacher}`}
                    labelName={t('title')}
                    data={ofTeacher.map((item, index) => ({
                      label: String(index + 1),
                      hint: item.title,
                      value: item.knc,
                    }))}
                    series={[{ key: 'value', name: t('knc') }]}
                    domain={[0, Math.max(1, ...ofTeacher.map((item) => Math.ceil(item.knc)))]}
                  />
                </div>
              )}
            </>
          );
        }}
      </Loaded>
    </Page>
  );
}
