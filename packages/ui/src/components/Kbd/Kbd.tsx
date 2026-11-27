import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import styles from './Kbd.module.css';

export type KbdProps = HTMLAttributes<HTMLElement>;

/** A keyboard key, e.g. `<Kbd>⌘</Kbd><Kbd>K</Kbd>`. */
export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd({ className, ...rest }, ref) {
  return <kbd ref={ref} className={cx(styles.kbd, className)} {...rest} />;
});
