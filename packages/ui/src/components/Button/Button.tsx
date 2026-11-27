import { Slot, Slottable } from '@radix-ui/react-slot';
import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { Spinner } from '../Spinner/Spinner';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. Use one `primary` per view; `danger` only for destructive actions. */
  variant?: ButtonVariant;
  /** Control height: sm 28px, md 36px, lg 44px (touch-safe). */
  size?: ButtonSize;
  /** Shows a spinner, sets `aria-busy` and blocks clicks while keeping the label for screen readers. */
  loading?: boolean;
  /** Icon rendered before the label. */
  leadingIcon?: ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: ReactNode;
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /** Render the child element (e.g. a router `<a>`) with button styles instead of a `<button>`. */
  asChild?: boolean;
}

/**
 * The primary action control. Renders a native `<button type="button">` by default so it
 * never submits a form by accident; pass `type="submit"` explicitly when it should.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading = false,
    leadingIcon,
    trailingIcon,
    fullWidth,
    asChild,
    className,
    disabled,
    children,
    type,
    onClick,
    ...rest
  },
  ref,
) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? 'button')}
      className={cx(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.full,
        loading && styles.loading,
        className,
      )}
      disabled={asChild ? undefined : disabled}
      aria-disabled={disabled || loading || undefined}
      aria-busy={loading || undefined}
      data-variant={variant}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        if (loading || disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {loading ? (
        <span className={styles.icon}>
          <Spinner size="sm" label="" />
        </span>
      ) : (
        leadingIcon && <span className={styles.icon}>{leadingIcon}</span>
      )}
      <Slottable>{children}</Slottable>
      {trailingIcon && <span className={styles.icon}>{trailingIcon}</span>}
    </Comp>
  );
});
