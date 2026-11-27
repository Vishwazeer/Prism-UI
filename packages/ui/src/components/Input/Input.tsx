import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { Field, useFieldIds } from '../Field/Field';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label. */
  label: ReactNode;
  /** Help text shown under the field. */
  hint?: ReactNode;
  /** Error text. Sets `aria-invalid` and is linked with `aria-describedby`. */
  error?: ReactNode;
  /** Icon or text inside the left edge (e.g. a search icon). */
  leading?: ReactNode;
  /** Icon or text inside the right edge (e.g. a unit like "GB"). */
  trailing?: ReactNode;
  /** sm 28px, md 36px, lg 44px. */
  size?: 'sm' | 'md' | 'lg';
  /** Visually hide the label (it stays available to assistive tech). */
  hideLabel?: boolean;
  /** Class for the outer field wrapper. */
  fieldClassName?: string;
}

/** Single-line text input with a built-in label, hint and error. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    hint,
    error,
    leading,
    trailing,
    size = 'md',
    hideLabel,
    id,
    className,
    fieldClassName,
    required,
    ...rest
  },
  ref,
) {
  const ids = useFieldIds(id, hint, error);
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
      <div className={cx(styles.box, styles[size], error && styles.invalid, rest.disabled && styles.disabled)}>
        {leading && <span className={styles.adornment}>{leading}</span>}
        <input
          ref={ref}
          id={ids.controlId}
          className={cx(styles.input, className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          required={required}
          {...rest}
        />
        {trailing && <span className={styles.adornment}>{trailing}</span>}
      </div>
    </Field>
  );
});
