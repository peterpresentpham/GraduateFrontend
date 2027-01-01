import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import type { ClassInfo } from '../../api/types';
import { Modal } from '../../components/Modal';
import { Loaded } from '../../components/Status';
import { timeAgo } from '../../lib/dates';
import { QuestionScoreChart, StudentScoreChart } from './StatisticCharts';

/** How students rated one class. Comments are anonymous. */
export function ClassStatisticDialog({ item, onClose }: { item: ClassInfo; onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const statistic = useQuery(queries.classStatistic(item.classMongoId));
  const feedback = useQuery(queries.classFeedback(item.classMongoId));
  return (
    <Modal title={`${item.name} (${item.classId})`} onClose={onClose}>
      <div className="space-y-5">
        <Loaded query={statistic}>
          {({ student, answer }) => (
            <>
              <StudentScoreChart scores={student} />
              <QuestionScoreChart questions={answer} />
            </>
          )}
        </Loaded>
        <section className="card">
          <h3 className="mb-3 font-semibold">{t('feedback')}</h3>
          <Loaded query={feedback}>
            {(comments) =>
              comments.length === 0 ? (
                <p>{t('noData')}</p>
              ) : (
                <ul className="divide-y divide-primary-300">
                  {comments.map(({ feedback: text, update_at }, index) => (
                    // Comments have no id, and the list is only ever shown as a whole.
                    <li key={index} className="py-2">
                      <p className="whitespace-pre-line">{text}</p>
                      <p className="text-sm text-primary-700">
                        {timeAgo(update_at, i18n.language)}
                      </p>
                    </li>
                  ))}
                </ul>
              )
            }
          </Loaded>
        </section>
      </div>
    </Modal>
  );
}
