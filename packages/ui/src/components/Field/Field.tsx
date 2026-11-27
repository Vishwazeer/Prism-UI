import { useId, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './Field.module.css';

export interface FieldIds {
  controlId: string;
  labelId: string;
  hintId: string | undefined;
  errorId: string | undefined;
  /** Value for the control's `aria-describedby`. */
  describedBy: string | undefined;
}

/** Generates stable ids that tie a control to its label, hint and error text. */
export function useFieldIds(id: string | undefined, hint?: ReactNode, error?: ReactNode): FieldIds {
  const auto = useId();
  const controlId = id ?? `prism-${auto.replace(/:/g, '')}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return { controlId, labelId: `${controlId}-label`, hintId, errorId, describedBy };
}

export interface FieldProps {
  /** Visible label. Required for every form control; placeholder text is not a label. */
  label: ReactNode;
  /** The id of the control the label points at. */
  htmlFor: string;
  /** Short help text under the control. */
  hint?: ReactNode;
  /** Error message. When present it replaces the hint visually and is announced. */
  error?: ReactNode;
  labelId?: string;
  hintId?: string;
  errorId?: string;
  /** Appends a quiet "Required" marker to the label. */
  required?: boolean;
  /** Hide the label visually but keep it for assistive tech. Use sparingly (e.g. search in a toolbar). */
  hideLabel?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Layout shell for one form control: label above, control, then hint or error below.
 * `Input`, `Textarea`, `Select` and `Combobox` render it for you; use it directly for custom controls.
 */
export function Field({
  label,
  htmlFor,
  labelId,
  hint,
  error,
  hintId,
  errorId,
  required,
  hideLabel,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cx(styles.field, className)} data-invalid={error ? '' : undefined}>
      <label id={labelId} htmlFor={htmlFor} className={cx(styles.label, hideLabel && styles.srOnly)}>
        {label}
        {required && <span className={styles.required}> Required</span>}
      </label>
      {children}
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
