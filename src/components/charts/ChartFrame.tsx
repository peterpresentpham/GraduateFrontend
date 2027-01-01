import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  title: string;
  isEmpty: boolean;
  /** The same numbers as text, for screen readers and anyone who prefers them. */
  table: { headers: string[]; rows: (string | number)[][] };
  children: ReactNode;
}

export const AXIS = {
  tick: { fill: 'var(--primary-700)', fontSize: 13 },
  stroke: 'var(--primary-300)',
  tickLine: false,
};
export const GRID = { stroke: 'var(--primary-200)', vertical: false };
export const TOOLTIP = {
  contentStyle: {
    background: 'var(--primary-50)',
    border: '1px solid var(--primary-300)',
    borderRadius: 6,
  },
  labelStyle: { color: 'var(--primary-900)', fontWeight: 600 },
  itemStyle: { color: 'var(--primary-900)' },
  cursor: { fill: 'var(--primary-200)', opacity: 0.6 },
};

export function ChartFrame({ title, isEmpty, table, children }: Props) {
  const { t } = useTranslation();
  return (
    <figure className="card min-w-0">
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      {isEmpty ? (
        <p className="py-10 text-center text-primary-700">{t('noData')}</p>
      ) : (
        <>
          {children}
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer text-primary-700">{t('showNumbers')}</summary>
            <div className="overflow-x-auto">
              <table className="mt-2 w-full">
                <thead>
                  <tr>
                    {table.headers.map((header) => (
                      <th key={header} scope="col" className="px-2 py-1 text-left">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-primary-300">
                      {row.map((cell, index) => (
                        <td key={table.headers[index]} className="px-2 py-1">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </figure>
  );
}
