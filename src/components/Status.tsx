import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface QueryLike<T> {
  data: T | undefined;
  error: Error | null;
  refetch: () => unknown;
}

interface Props<T> {
  query: QueryLike<T>;
  children: (data: T) => ReactNode;
}

/** Shows the data of a query, or what is happening instead. */
export function Loaded<T>({ query, children }: Props<T>) {
  const { t } = useTranslation();
  if (query.data !== undefined) return children(query.data);
  if (query.error) {
    return (
      <div role="alert" className="card space-y-3 text-center">
        <p>{query.error.message}</p>
        <button type="button" className="btn btn-secondary" onClick={() => query.refetch()}>
          {t('retry')}
        </button>
      </div>
    );
  }
  return <output className="block p-6 text-center text-primary-700">{t('loading')}…</output>;
}
