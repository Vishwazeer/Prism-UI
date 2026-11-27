import * as RTooltip from '@radix-ui/react-tooltip';
import type { ReactElement, ReactNode } from 'react';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /** Tooltip text. Keep it to a short phrase; never put interactive content here. */
  content: ReactNode;
  /** The element that triggers the tooltip. Must be focusable (a button, a link). */
  children: ReactElement;
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  /** Delay before showing on hover, in ms. Keyboard focus shows it immediately. */
  delay?: number;
  /** Keyboard shortcut shown after the text in mono, e.g. "⌘K". */
  shortcut?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A short label on hover and keyboard focus. Escape hides it. Each Tooltip carries its own
 * provider, so it works without app-level setup; wrap many in `TooltipProvider` to share delays.
 */
export function Tooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  delay = 400,
  shortcut,
  open,
  onOpenChange,
}: TooltipProps) {
  return (
    <RTooltip.Provider delayDuration={delay} skipDelayDuration={300}>
      <RTooltip.Root open={open} onOpenChange={onOpenChange}>
        <RTooltip.Trigger asChild>{children}</RTooltip.Trigger>
        <RTooltip.Portal>
          <RTooltip.Content side={side} align={align} sideOffset={6} className={styles.content}>
            {content}
            {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
          </RTooltip.Content>
        </RTooltip.Portal>
      </RTooltip.Root>
    </RTooltip.Provider>
  );
}

/** Shares hover delay between tooltips so moving along a toolbar feels instant. */
export const TooltipProvider = RTooltip.Provider;
