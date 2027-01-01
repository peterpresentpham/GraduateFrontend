import { useTranslation } from 'react-i18next';
import {
  AiFillEdit,
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlineHistory,
} from 'react-icons/ai';
import { MdFiberNew } from 'react-icons/md';
import type { PublicationStatus } from '../api/types';

const STYLES = {
  ok_publication: { icon: AiOutlineCheckCircle, color: 'text-positive' },
  new_publication: { icon: MdFiberNew, color: 'text-primary-700' },
  edit_publication: { icon: AiFillEdit, color: 'text-primary-700' },
  pending_publication: { icon: AiOutlineHistory, color: 'text-primary-700' },
  inaccuracy_publication: { icon: AiOutlineCloseCircle, color: 'text-negative' },
};

export function PublicationStatusLabel({ status }: { status: PublicationStatus }) {
  const { t } = useTranslation();
  const { icon: Icon, color } = STYLES[status];
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon size={20} aria-hidden className={`shrink-0 ${color}`} />
      {t(status)}
    </span>
  );
}
