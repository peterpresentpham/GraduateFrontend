import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  cloneElement,
  useId,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { BiHide, BiShow } from 'react-icons/bi';

interface FieldProps {
  label: ReactNode;
  error?: string | false;
  className?: string;
  children: ReactElement<ComponentProps<'input'>>;
}

/** A label, a control and its error message, connected for screen readers. */
export function Field({ label, error, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1 text-sm text-negative">
          {error}
        </p>
      )}
    </div>
  );
}

export const TextInput = (props: ComponentProps<'input'>) => <input className="field" {...props} />;

export function PasswordInput(props: ComponentProps<'input'>) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={visible ? 'text' : 'password'} className="field pr-11" />
      <button
        type="button"
        className="absolute inset-y-0 right-0 px-3"
        aria-label={t(visible ? 'hidePassword' : 'showPassword')}
        onClick={() => setVisible(!visible)}
      >
        {visible ? <BiShow size={20} /> : <BiHide size={20} />}
      </button>
    </div>
  );
}

export const isStrongPassword = (value: string) =>
  value.length >= 8 && /\d/.test(value) && /\p{L}/u.test(value);
