import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './EmptyState.module.css';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** A 20-24px line icon that hints at the missing content. */
  icon?: ReactNode;
  /** What is empty, in plain words ("No backups in this range"). */
  title: ReactNode;
  /** What to do next. One sentence. */
  description?: ReactNode;
  /** The one action that fills the space (e.g. a Button). */
  action?: ReactNode;
  /** Heading level for the title. */
  level?: 2 | 3 | 4;
  /** `compact` for table bodies and side panels. */
  size?: 'compact' | 'default';
}

/** Explains why a region is empty and offers the next step. Never just "No data". */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { icon, title, description, action, level = 3, size = 'default', className, ...rest },
  ref,
) {
  const H = `h${level}` as const;
  return (
    <div ref={ref} className={cx(styles.empty, styles[size], className)} {...rest}>
      {icon && (
        <div className={styles.icon} aria-hidden>
          {icon}
        </div>
      )}
      <H className={styles.title}>{title}</H>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
});
