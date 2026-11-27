import { forwardRef, useState, type ChangeEvent, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import { Field, useFieldIds } from '../Field/Field';
import styles from './Textarea.module.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  hideLabel?: boolean;
  /** Shows a live "used / max" counter when `maxLength` is set. */
  showCount?: boolean;
  /** Allow vertical resize. Defaults to true. */
  resizable?: boolean;
  fieldClassName?: string;
}

/** Multi-line text input with label, hint, error and an optional character counter. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    hint,
    error,
    hideLabel,
    showCount,
    resizable = true,
    id,
    className,
    fieldClassName,
    required,
    maxLength,
    onChange,
    rows = 4,
    ...rest
  },
  ref,
) {
  const ids = useFieldIds(id, hint, error);
  const initial = String(rest.value ?? rest.defaultValue ?? '').length;
  const [count, setCount] = useState(initial);
  const length = rest.value !== undefined ? String(rest.value).length : count;

  return (
    <Field
      label={label}
      htmlFor={ids.controlId}
      hint={hint}
      error={error}
      hintId={ids.hintId}
      errorId={ids.errorId}
      required={required}
      hideLabel={hideLabel}
      className={fieldClassName}
    >
      <div className={styles.wrap}>
        <textarea
          ref={ref}
          id={ids.controlId}
          rows={rows}
          maxLength={maxLength}
          required={required}
          className={cx(styles.textarea, !resizable && styles.fixed, error && styles.invalid, className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          {...rest}
        />
        {showCount && maxLength !== undefined && (
          <span className={styles.count} aria-hidden>
            {length}/{maxLength}
          </span>
        )}
      </div>
    </Field>
  );
});
