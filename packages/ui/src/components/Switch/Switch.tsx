import * as RSwitch from '@radix-ui/react-switch';
import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<typeof RSwitch.Root>, 'children'> {
  /** Visible label. Name the setting, not the action ("Email alerts", not "Turn on email alerts"). */
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** Put the label before the switch (settings lists) instead of after it. */
  labelPosition?: 'start' | 'end';
}

/**
 * An on/off setting that applies immediately. Use `Checkbox` when the choice is
 * submitted later with a form.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, description, labelPosition = 'end', id, className, ...rest },
  ref,
) {
  const auto = useId();
  const controlId = id ?? `prism-sw-${auto.replace(/:/g, '')}`;
  const descId = description ? `${controlId}-desc` : undefined;

  const control = (
    <RSwitch.Root
      ref={ref}
      id={controlId}
      className={cx(styles.track, !label && className)}
      aria-describedby={descId}
      {...rest}
    >
      <RSwitch.Thumb className={styles.thumb} />
    </RSwitch.Root>
  );
  if (!label) return control;

  return (
    <div
      className={cx(styles.row, labelPosition === 'start' && styles.start, className)}
      data-disabled={rest.disabled ? '' : undefined}
    >
      {control}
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
