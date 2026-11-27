import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import styles from './Spinner.module.css';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** sm 14px, md 18px, lg 24px. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Text announced to screen readers. Pass an empty string when the spinner sits inside
   * a control that already announces its busy state (e.g. a loading Button).
   */
  label?: string;
}

const px = { sm: 14, md: 18, lg: 24 } as const;

/**
 * An indeterminate progress indicator for short waits inside a control.
 * For page or panel loading, prefer `Skeleton` so the layout does not jump.
 */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = 'md', label = 'Loading', className, ...rest },
  ref,
) {
  const s = px[size];
  const announced = label !== '';
  return (
    <span
      ref={ref}
      role={announced ? 'status' : undefined}
      aria-hidden={announced ? undefined : true}
      className={cx(styles.spinner, className)}
      {...rest}
    >
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden focusable={false}>
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
        <path
          d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      {announced && <span className={styles.label}>{label}</span>}
    </span>
  );
});
