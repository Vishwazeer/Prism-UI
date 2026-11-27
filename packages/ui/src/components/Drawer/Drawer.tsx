import * as Dialog from '@radix-ui/react-dialog';
import { forwardRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CloseIcon } from '../../internal/icons';
import styles from './Drawer.module.css';

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the drawer (rendered with `asChild`). */
  trigger?: ReactNode;
  /** Drawer title; names the dialog for screen readers. */
  title: ReactNode;
  description?: ReactNode;
  /** Sticky actions row at the bottom. */
  footer?: ReactNode;
  /** Edge the drawer slides from. */
  side?: 'right' | 'left';
  /** sm 360px, md 480px, lg 640px. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: ReactNode;
}

/**
 * A side panel for detail views and longer forms that keep the page visible behind them
 * (e.g. inspecting one row of a table). Same focus rules as `Modal`.
 */
export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  {
    open,
    defaultOpen,
    onOpenChange,
    trigger,
    title,
    description,
    footer,
    side = 'right',
    size = 'md',
    className,
    children,
  },
  ref,
) {
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          ref={ref}
          className={cx(styles.panel, styles[side], styles[size], className)}
          {...(description ? {} : { 'aria-describedby': undefined })}
        >
          <header className={styles.header}>
            <div className={styles.heading}>
              <Dialog.Title className={styles.title}>{title}</Dialog.Title>
              {description && (
                <Dialog.Description className={styles.description}>{description}</Dialog.Description>
              )}
            </div>
            <Dialog.Close className={styles.close} aria-label="Close">
              <CloseIcon />
            </Dialog.Close>
          </header>
          <div className={styles.body}>{children}</div>
          {footer && <footer className={styles.footer}>{footer}</footer>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
});

export const DrawerClose = Dialog.Close;
