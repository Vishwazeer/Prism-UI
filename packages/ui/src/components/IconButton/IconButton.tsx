import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './IconButton.module.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name. Required: an icon alone does not tell a screen reader what the button does. */
  label: string;
  /** The icon to render (16px works best). */
  icon: ReactNode;
  variant?: 'secondary' | 'ghost' | 'primary';
  /** sm 28px, md 36px, lg 44px (touch-safe). */
  size?: 'sm' | 'md' | 'lg';
}

/** A square button that carries only an icon. Always pair it with `Tooltip` for sighted users. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, variant = 'ghost', size = 'md', className, type, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-label={label}
      className={cx(styles.iconButton, styles[variant], styles[size], className)}
      {...rest}
    >
      {icon}
    </button>
  );
});
