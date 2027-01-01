import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatDate = (value: string) => {
  const date = dayjs(value);
  return date.isValid() ? date.format('DD/MM/YYYY') : value;
};

export const timeAgo = (value: string, language: string) => {
  const date = dayjs(value);
  return date.isValid() ? date.locale(language).fromNow() : '';
};
