import type { ReactNode } from 'react';

export type DetailItem = [label: string, value: ReactNode];

/** A list of labels and values. */
export function Details({ items, columns = 1 }: { items: DetailItem[]; columns?: 1 | 2 }) {
  return (
    <dl className={`grid gap-x-8 gap-y-3 ${columns === 2 ? 'md:grid-cols-2' : ''}`}>
      {items.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[minmax(8rem,2fr)_5fr] gap-3">
          <dt className="font-semibold">{label}</dt>
          <dd className="min-w-0 break-words">{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  );
}

export const ExternalLink = ({ url }: { url: string }) =>
  url ? (
    <a href={url} target="_blank" rel="noreferrer" className="link break-all">
      {url}
    </a>
  ) : (
    '—'
  );
