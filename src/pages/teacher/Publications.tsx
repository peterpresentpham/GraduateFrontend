import { useMutation, useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../../api/client';
import { queries, queryClient } from '../../api/queries';
import type { Publication, PublicationStatus } from '../../api/types';
import { BarChart } from '../../components/charts/BarChart';
import { DataTable, type TableColumn } from '../../components/DataTable';
import { Modal } from '../../components/Modal';
import { Page } from '../../components/Page';
import { PublicationDetails } from '../../components/PublicationDetails';
import { PublicationStatusLabel } from '../../components/PublicationStatusLabel';
import { Loaded } from '../../components/Status';
import { formatDate } from '../../lib/dates';
import { PublicationDialog } from './PublicationDialog';

const STATUSES: PublicationStatus[] = [
  'ok_publication',
  'new_publication',
  'edit_publication',
  'pending_publication',
  'inaccuracy_publication',
];
/** While others are deciding about a publication it cannot be changed. */
const isSettled = ({ status }: Publication) =>
  status === 'ok_publication' || status === 'inaccuracy_publication';

type Dialog = { kind: 'create' } | { kind: 'edit' | 'delete'; item: Publication };

export default function Publications() {
  const { t } = useTranslation();
  const publications = useQuery(queries.publications());
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = publications.data?.find((item) => item.id === selectedId);

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`publication/${id}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries(queries.publications());
      setDialog(null);
      toast.success(t('deleteSuccess'));
    },
    onError: (error) => toast.error(error.message),
  });

  const columns = useMemo<TableColumn<Publication>[]>(() => {
    const yesNo = (value: boolean) => t(value ? 'true' : 'false');
    return [
      { key: 'title', header: t('title'), value: (item) => item.title },
      {
        key: 'authors',
        header: t('authors'),
        value: (item) => item.authors.map((author) => author.name).join(', '),
        exportOnly: true,
      },
      {
        key: 'otherAuthors',
        header: t('otherAuthor'),
        value: (item) => String(item.otherAuthors),
        exportOnly: true,
      },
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
        key: 'main_author',
        header: t('mainAuthor'),
        value: (item) => yesNo(item.main_author),
        exportOnly: true,
      },
      {
        key: 'first_author',
        header: t('firstAuthor'),
        value: (item) => yesNo(item.first_author),
        exportOnly: true,
      },
      {
        key: 'corresponding_author',
        header: t('correspondingAuthor'),
        value: (item) => yesNo(item.corresponding_author),
        exportOnly: true,
      },
      { key: 'weight', header: t('weight'), value: (item) => item.weight, exportOnly: true },
      { key: 'ability', header: t('ability'), value: (item) => item.ability, exportOnly: true },
      { key: 'knc', header: t('knc'), value: (item) => item.knc ?? null, exportOnly: true },
      {
        key: 'status',
        header: t('status'),
        value: (item) => t(item.status),
        cell: (item) => <PublicationStatusLabel status={item.status} />,
      },
    ];
  }, [t]);

  return (
    <Page title={t('publication')}>
      <Loaded query={publications}>
        {(items) => (
          <>
            <BarChart
              title={t('publicationByStatus')}
              labelName={t('status')}
              data={STATUSES.map((status) => ({
                label: t(status),
                value: items.filter((item) => item.status === status).length,
              }))}
              series={[{ key: 'value', name: t('publication') }]}
            />
            <DataTable
              label={t('publication')}
              rows={items}
              rowKey={(item) => item.id}
              columns={columns}
              initialSort={{ key: 'issuedDate', descending: true }}
              exportName="publications"
              selectedKey={selectedId}
              onSelect={(item) => setSelectedId(item.id)}
              toolbar={
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setDialog({ kind: 'create' })}
                >
                  {t('addPublication')}
                </button>
              }
            />
          </>
        )}
      </Loaded>
      {selected && (
        <div className="card space-y-4">
          <PublicationDetails item={selected} />
          {isSettled(selected) ? (
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDialog({ kind: 'edit', item: selected })}
              >
                {t('edit')}
              </button>
              <button
                type="button"
                className="btn btn-negative"
                onClick={() => setDialog({ kind: 'delete', item: selected })}
              >
                {t('delete')}
              </button>
            </div>
          ) : (
            <p>{t('loadingMessage')}</p>
          )}
        </div>
      )}
      {dialog?.kind === 'create' && <PublicationDialog onClose={() => setDialog(null)} />}
      {dialog?.kind === 'edit' && (
        <PublicationDialog item={dialog.item} onClose={() => setDialog(null)} />
      )}
      {dialog?.kind === 'delete' && (
        <Modal
          size="small"
          title={t('deletePublication')}
          onClose={() => setDialog(null)}
          actions={
            <button
              type="button"
              className="btn btn-primary"
              disabled={remove.isPending}
              onClick={() => remove.mutate(dialog.item.id)}
            >
              {t('delete')}
            </button>
          }
        >
          {dialog.item.title}
        </Modal>
      )}
    </Page>
  );
}
