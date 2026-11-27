import * as RToast from '@radix-ui/react-toast';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CloseIcon } from '../../internal/icons';
import styles from './Toast.module.css';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** Milliseconds before auto-dismiss. Defaults to 5000; errors default to 8000. */
  duration?: number;
  /** One follow-up action. `altText` tells screen-reader users how to reach it another way. */
  action?: { label: string; altText: string; onClick: () => void };
}

interface ToastItem extends ToastOptions {
  id: number;
  open: boolean;
}

interface ToastContextValue {
  /** Shows a toast and returns its id. */
  toast: (options: ToastOptions) => number;
  /** Closes a toast early. */
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  /** Label for the region landmark announced to screen readers. */
  label?: string;
  /** Maximum toasts on screen; older ones are dropped. */
  limit?: number;
}

let nextId = 1;

/**
 * Mount once near the root. Renders a polite live region in the bottom-right corner
 * (F8 moves focus to it). Use `useToast()` anywhere below to show a toast.
 */
export function ToastProvider({ children, label = 'Notifications', limit = 3 }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setItems((list) => list.map((t) => (t.id === id ? { ...t, open: false } : t)));
    // Remove after the exit transition.
    setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 250);
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = nextId++;
      setItems((list) => [...list, { ...options, id, open: true }].slice(-limit));
      return id;
    },
    [limit],
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      <RToast.Provider swipeDirection="right" label={label}>
        {children}
        {items.map((t) => {
          const tone = t.tone ?? 'neutral';
          return (
            <RToast.Root
              key={t.id}
              open={t.open}
              onOpenChange={(open) => !open && dismiss(t.id)}
              duration={t.duration ?? (tone === 'danger' ? 8000 : 5000)}
              type={tone === 'danger' ? 'foreground' : 'background'}
              className={cx(styles.toast, styles[tone])}
            >
              <span className={styles.bar} aria-hidden />
              <div className={styles.text}>
                <RToast.Title className={styles.title}>{t.title}</RToast.Title>
                {t.description && (
                  <RToast.Description className={styles.description}>{t.description}</RToast.Description>
                )}
              </div>
              {t.action && (
                <RToast.Action altText={t.action.altText} asChild>
                  <button type="button" className={styles.action} onClick={t.action.onClick}>
                    {t.action.label}
                  </button>
                </RToast.Action>
              )}
              <RToast.Close className={styles.close} aria-label="Dismiss notification">
                <CloseIcon size={14} />
              </RToast.Close>
            </RToast.Root>
          );
        })}
        <RToast.Viewport className={styles.viewport} />
      </RToast.Provider>
    </ToastContext.Provider>
  );
}

/** Returns `{ toast, dismiss }`. Must be called under `ToastProvider`. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>.');
  return ctx;
}
