import { type ReactNode, useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { MdClose } from 'react-icons/md';

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
  actions?: ReactNode;
  size?: 'small' | 'medium' | 'large';
}

const WIDTHS = { small: 'max-w-md', medium: 'max-w-3xl', large: 'max-w-6xl' };

/** A modal dialog. Render it to open it; the browser handles focus, Escape and the backdrop. */
export function Modal({ title, onClose, children, actions, size = 'medium' }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`m-auto max-h-[90vh] w-[calc(100vw-2rem)] ${WIDTHS[size]} flex-col rounded-lg bg-primary-50 p-6 text-primary-900 backdrop:bg-black/50 open:flex`}
    >
      <header className="flex items-start justify-between gap-4">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        <button type="button" onClick={onClose} aria-label={t('close')} className="p-1">
          <MdClose size={20} />
        </button>
      </header>
      <div className="my-5 min-h-0 flex-1 overflow-y-auto">{children}</div>
      <footer className="flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          {t('close')}
        </button>
        {actions}
      </footer>
    </dialog>
  );
}
