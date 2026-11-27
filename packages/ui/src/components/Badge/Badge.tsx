import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Meaning, not decoration: `danger` for failed, `warning` for degraded, `success` for healthy. */
  tone?: BadgeTone;
  /** Show a status dot before the text. The text must still carry the meaning on its own. */
  dot?: boolean;
  /** `soft` (tinted fill) or `outline` (hairline only, for dense tables). */
  appearance?: 'soft' | 'outline';
}

/** A short status or category label set in mono. Not interactive. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', dot, appearance = 'soft', className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(styles.badge, styles[tone], styles[appearance], className)}
      {...rest}
    >
      {dot && <span className={styles.dot} aria-hidden />}
      {children}
    </span>
  );
});
