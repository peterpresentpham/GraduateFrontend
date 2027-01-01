import { useTranslation } from 'react-i18next';
import type { PublicationVersion } from '../api/types';
import { formatDate } from '../lib/dates';
import { Details, type DetailItem, ExternalLink } from './Details';

function useRows() {
  const { t, i18n } = useTranslation();
  return (item: PublicationVersion) => [
    { label: t('title'), text: item.title },
    { label: t('authors'), text: item.authors.map((author) => author.name).join(', ') },
    { label: t('otherAuthor'), text: String(item.otherAuthors) },
    { label: t('conference'), text: item.conference },
    { label: t('issuedDate'), text: formatDate(item.issuedDate) },
    { label: 'Link', text: item.url, isLink: true },
    { label: t('numberOfPage'), text: String(item.numberOfPage) },
    { label: t('typePublish'), text: item.typePublish.title },
    { label: t('benefit'), text: item.benefit.toLocaleString(i18n.language) },
  ];
}

export function PublicationDetails({ item }: { item: PublicationVersion }) {
  const rows = useRows()(item);
  return (
    <Details
      items={rows.map(({ label, text, isLink }): DetailItem => [
        label,
        isLink ? <ExternalLink url={text} /> : text || '—',
      ])}
    />
  );
}

/** What an edit changes: unchanged fields once, changed ones as old and new. */
export function PublicationDiff({
  origin,
  edit,
}: {
  origin: PublicationVersion;
  edit: PublicationVersion;
}) {
  const toRows = useRows();
  const edited = toRows(edit);
  return (
    <Details
      items={toRows(origin).map(({ label, text, isLink }, index): DetailItem => {
        const next = edited[index]!.text;
        const show = (value: string) => (isLink ? <ExternalLink url={value} /> : value || '—');
        if (next === text) return [label, show(text)];
        return [
          label,
          <>
            <del className="block text-negative">− {show(text)}</del>
            <ins className="block text-positive no-underline">+ {show(next)}</ins>
          </>,
        ];
      })}
    />
  );
}
