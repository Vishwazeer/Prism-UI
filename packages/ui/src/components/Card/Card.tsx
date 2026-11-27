import { Slot } from '@radix-ui/react-slot';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Lifts 2px on hover. Only use when the whole card is a link or button (pass `asChild`). */
  interactive?: boolean;
  /** `raised` sits on the page; `sunken` groups content inside another surface. */
  surface?: 'raised' | 'sunken';
  /** Inner padding: none, sm 16px, md 20px, lg 24px. */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Render the child element (e.g. `<a>`) as the card. */
  asChild?: boolean;
}

/** A bordered surface that groups one subject. Compose with `CardHeader`, `CardBody`, `CardFooter`. */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { interactive, surface = 'raised', padding = 'md', asChild, className, ...rest },
  ref,
) {
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      ref={ref}
      className={cx(
        styles.card,
        styles[surface],
        styles[`pad-${padding}`],
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    />
  );
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned slot for a badge, menu or small action. */
  actions?: ReactNode;
  /** Heading level for the title, to keep the page outline correct. */
  level?: 2 | 3 | 4;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { title, description, actions, level = 3, className, ...rest },
  ref,
) {
  const H = `h${level}` as const;
  return (
    <div ref={ref} className={cx(styles.header, className)} {...rest}>
      <div className={styles.heading}>
        <H className={styles.title}>{title}</H>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
});

export const CardBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function CardBody(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx(styles.body, className)} {...rest} />;
});

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function CardFooter({ className, ...rest }, ref) {
    return <div ref={ref} className={cx(styles.footer, className)} {...rest} />;
  },
);
