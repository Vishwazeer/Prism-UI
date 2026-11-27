import * as RCheckbox from '@radix-ui/react-checkbox';
import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CheckIcon, MinusIcon } from '../../internal/icons';
import styles from './Checkbox.module.css';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<typeof RCheckbox.Root>, 'children'> {
  /** Visible label. Omit only when the checkbox is labelled another way (pass `aria-label`). */
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** `true`, `false` or `'indeterminate'` (e.g. a "select all" with some rows selected). */
  checked?: CheckedState;
  onCheckedChange?: (checked: CheckedState) => void;
}

/** A two- or three-state checkbox. Space toggles it. */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, description, id, className, ...rest },
  ref,
) {
  const auto = useId();
  const controlId = id ?? `prism-cb-${auto.replace(/:/g, '')}`;
  const descId = description ? `${controlId}-desc` : undefined;

  const box = (
    <RCheckbox.Root
      ref={ref}
      id={controlId}
      className={cx(styles.box, !label && className)}
      aria-describedby={descId}
      {...rest}
    >
      <RCheckbox.Indicator className={styles.indicator}>
        {rest.checked === 'indeterminate' ? <MinusIcon size={12} /> : <CheckIcon size={12} />}
      </RCheckbox.Indicator>
    </RCheckbox.Root>
  );

  if (!label) return box;

  return (
    <div className={cx(styles.row, className)} data-disabled={rest.disabled ? '' : undefined}>
      {box}
      <div className={styles.text}>
        <label htmlFor={controlId} className={styles.label}>
          {label}
        </label>
        {description && (
          <p id={descId} className={styles.description}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
});
