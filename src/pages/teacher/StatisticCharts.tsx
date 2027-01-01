import { useTranslation } from 'react-i18next';
import type { QuestionScore } from '../../api/types';
import { BarChart } from '../../components/charts/BarChart';
import { scoreDistribution } from '../../lib/statistics';

export const StudentScoreChart = ({ scores }: { scores: number[] }) => {
  const { t } = useTranslation();
  return (
    <BarChart
      title={`${t('studentCategory')} (${t('rateCount', { count: scores.length })})`}
      labelName={t('score')}
      data={scoreDistribution(scores).map(({ key, value }, index) => ({
        label: `${index + 1}–${index + 2}`,
        hint: t(key),
        value,
      }))}
      series={[{ key: 'value', name: t('totalRate') }]}
    />
  );
};

export const QuestionScoreChart = ({ questions }: { questions: QuestionScore[] }) => {
  const { t } = useTranslation();
  return (
    <BarChart
      title={t('answerCategory')}
      labelName={t('question')}
      data={questions.map(({ count, title, score }) => ({
        label: `${t('question')} ${count}`,
        hint: title.trim(),
        value: score,
      }))}
      series={[{ key: 'value', name: t('score') }]}
      domain={[0, 5]}
    />
  );
};
