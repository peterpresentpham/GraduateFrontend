import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../api/client';
import { queries, queryClient } from '../api/queries';
import type { Notification, NotificationStatus } from '../api/types';
import { Avatar } from '../components/Avatar';
import { Page } from '../components/Page';
import { PublicationDetails, PublicationDiff } from '../components/PublicationDetails';
import { Loaded } from '../components/Status';
import { timeAgo } from '../lib/dates';
import { useSession } from '../lib/session';

const STATUSES: NotificationStatus[] = [
  'new_notification',
  'success_notification',
  'fail_notification',
  'complete_notification',
];
const TYPE_TEXT = {
  new_publication: 'newPublicationNotification',
  edit_publication: 'editPublicationNotification',
};

function NotificationPanel({ item }: { item: Notification }) {
  const { t, i18n } = useTranslation();
  const isAdmin = useSession()?.role === 'admin';
  const detail = useQuery(queries.notificationDetail(item.id));

  const decide = useMutation({
    mutationFn: (decision: NotificationStatus) =>
      api.put(
        `notification/${isAdmin ? 'process-admin' : 'process'}/${item.id}`,
        {},
        { notification_status: decision }
      ),
    onSuccess: () => toast.success(t('success')),
    onError: (error) => toast.error(error.message),
    // Also after an error: somebody else may have decided in the meantime.
    onSettled: () => queryClient.invalidateQueries(),
  });

  return (
    <article className="card space-y-5">
      <header>
        <h2 className="text-lg font-semibold">{t(TYPE_TEXT[item.type])}</h2>
        <p className="text-primary-700">
          {item.username}, {timeAgo(item.create_at, i18n.language)}
        </p>
      </header>
      <Loaded query={detail}>
        {(data) =>
          'origin' in data ? <PublicationDiff {...data} /> : <PublicationDetails item={data} />
        }
      </Loaded>
      {item.status === 'new_notification' ? (
        <div className="flex gap-3">
          <button
            type="button"
            className="btn btn-positive"
            disabled={decide.isPending}
            onClick={() => decide.mutate('success_notification')}
          >
            {t('accuracy')}
          </button>
          <button
            type="button"
            className="btn btn-negative"
            disabled={decide.isPending}
            onClick={() => decide.mutate('fail_notification')}
          >
            {t('inaccuracy')}
          </button>
        </div>
      ) : (
        <p className="font-medium">{t(item.status)}</p>
      )}
    </article>
  );
}

export default function Announcements() {
  const { t, i18n } = useTranslation();
  const notifications = useQuery(queries.notifications());
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <Page title={t('announcements')}>
      <Loaded query={notifications}>
        {(items) => {
          if (items.length === 0) return <p className="card text-center">{t('noData')}</p>;
          const ordered = STATUSES.flatMap((status) =>
            items.filter((item) => item.status === status)
          );
          const selected = items.find((item) => item.id === selectedId) ?? ordered[0]!;
          return (
            <div className="grid items-start gap-5 lg:grid-cols-[20rem_minmax(0,1fr)]">
              <div className="card max-h-[70vh] space-y-4 overflow-y-auto">
                {STATUSES.map((status) => {
                  const group = items.filter((item) => item.status === status);
                  if (group.length === 0) return null;
                  return (
                    <section key={status}>
                      <h2 className="mb-1 font-semibold">{`${t(status)} (${group.length})`}</h2>
                      <ul>
                        {group.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              aria-current={item.id === selected.id}
                              onClick={() => setSelectedId(item.id)}
                              className={`flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-primary-200 ${item.id === selected.id ? 'bg-primary-200' : ''}`}
                            >
                              <Avatar
                                url={item.avatar_url}
                                name={item.username}
                                className="size-10 shrink-0 rounded-full"
                              />
                              <span className="min-w-0">
                                <b className="block truncate">{item.username}</b>
                                <span className="text-sm text-primary-700">
                                  {timeAgo(item.create_at, i18n.language)}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
              <NotificationPanel key={selected.id} item={selected} />
            </div>
          );
        }}
      </Loaded>
    </Page>
  );
}
