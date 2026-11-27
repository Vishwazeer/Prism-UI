import * as RRadio from '@radix-ui/react-radio-group';
import { forwardRef, useId, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './RadioGroup.module.css';

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Group label, rendered as the visible name of the radiogroup. */
  label: ReactNode;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: 'vertical' | 'horizontal';
  /** Help or error text under the group. */
  hint?: ReactNode;
  className?: string;
}

/**
 * One choice from a small, visible set. Arrow keys move and select; Tab leaves the group.
 */
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  {
    label,
    options,
    value,
    defaultValue,
    onValueChange,
    name,
    disabled,
    required,
    orientation = 'vertical',
    hint,
    className,
  },
  ref,
) {
  const base = `prism-rg-${useId().replace(/:/g, '')}`;
  return (
    <div className={cx(styles.group, className)}>
      <span id={`${base}-label`} className={styles.legend}>
        {label}
      </span>
      <RRadio.Root
        ref={ref}
        aria-labelledby={`${base}-label`}
        aria-describedby={hint ? `${base}-hint` : undefined}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        name={name}
        disabled={disabled}
        required={required}
        orientation={orientation}
        className={cx(styles.items, orientation === 'horizontal' && styles.horizontal)}
      >
        {options.map((o) => {
          const id = `${base}-${o.value}`;
          return (
            <div key={o.value} className={styles.row} data-disabled={o.disabled || disabled ? '' : undefined}>
              <RRadio.Item
                id={id}
                value={o.value}
                disabled={o.disabled}
                className={styles.radio}
                aria-describedby={o.description ? `${id}-desc` : undefined}
              >
                <RRadio.Indicator className={styles.dot} />
              </RRadio.Item>
              <div className={styles.text}>
                <label htmlFor={id} className={styles.label}>
                  {o.label}
                </label>
                {o.description && (
                  <p id={`${id}-desc`} className={styles.description}>
                    {o.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </RRadio.Root>
      {hint && (
        <p id={`${base}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
});
