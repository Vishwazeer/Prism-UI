import * as Dialog from '@radix-ui/react-dialog';
import { forwardRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CloseIcon } from '../../internal/icons';
import styles from './Modal.module.css';

export interface ModalProps {
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the modal (rendered via Radix `asChild`, so pass a Button). */
  trigger?: ReactNode;
  /** Dialog title. Required: it names the dialog for screen readers. */
  title: ReactNode;
  /** One line under the title explaining what the dialog is for. */
  description?: ReactNode;
  /** Actions row, right-aligned. Put the primary action last. */
  footer?: ReactNode;
  /** sm 400px, md 520px, lg 720px. */
  size?: 'sm' | 'md' | 'lg';
  /** Hide the corner close button (Escape and footer actions still close). */
  hideClose?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A blocking dialog for a short, focused task or a confirmation. Focus is trapped
 * inside, Escape closes, and focus returns to the trigger on close.
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(function Modal(
  {
    open,
    defaultOpen,
    onOpenChange,
    trigger,
    title,
    description,
    footer,
    size = 'md',
    hideClose,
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
          className={cx(styles.content, styles[size], className)}
          /* Radix warns when a dialog has no description; opt out explicitly when there is none. */
          {...(description ? {} : { 'aria-describedby': undefined })}
        >
          <header className={styles.header}>
            <Dialog.Title className={styles.title}>{title}</Dialog.Title>
            {description && (
              <Dialog.Description className={styles.description}>{description}</Dialog.Description>
            )}
          </header>
          {children && <div className={styles.body}>{children}</div>}
          {footer && <footer className={styles.footer}>{footer}</footer>}
          {!hideClose && (
            <Dialog.Close className={styles.close} aria-label="Close">
              <CloseIcon />
            </Dialog.Close>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
});

/** Wrap a footer button to make it close the modal: `<ModalClose asChild><Button>Cancel</Button></ModalClose>`. */
export const ModalClose = Dialog.Close;
