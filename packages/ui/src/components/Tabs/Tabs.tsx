import * as RTabs from '@radix-ui/react-tabs';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './Tabs.module.css';

export type TabsProps = ComponentPropsWithoutRef<typeof RTabs.Root>;

/**
 * Switches between views that share one place on the page. Arrow keys move between
 * tabs (automatic activation); Tab moves into the panel.
 *
 * @example
 * <Tabs defaultValue="jobs">
 *   <TabsList aria-label="Backups">
 *     <TabsTrigger value="jobs">Jobs</TabsTrigger>
 *     <TabsTrigger value="policies">Policies</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="jobs">…</TabsContent>
 * </Tabs>
 */
export const Tabs = forwardRef<ElementRef<typeof RTabs.Root>, TabsProps>(function Tabs(
  { className, ...rest },
  ref,
) {
  return <RTabs.Root ref={ref} className={cx(styles.root, className)} {...rest} />;
});

export interface TabsListProps extends ComponentPropsWithoutRef<typeof RTabs.List> {
  /** `line` sits on a hairline under the tabs; `pill` is a segmented control for toolbars. */
  variant?: 'line' | 'pill';
}

export const TabsList = forwardRef<ElementRef<typeof RTabs.List>, TabsListProps>(function TabsList(
  { className, variant = 'line', ...rest },
  ref,
) {
  return <RTabs.List ref={ref} className={cx(styles.list, styles[variant], className)} {...rest} />;
});

export interface TabsTriggerProps extends ComponentPropsWithoutRef<typeof RTabs.Trigger> {
  /** Optional count shown after the label in mono (e.g. open alerts). */
  count?: ReactNode;
}

export const TabsTrigger = forwardRef<ElementRef<typeof RTabs.Trigger>, TabsTriggerProps>(
  function TabsTrigger({ className, count, children, ...rest }, ref) {
    return (
      <RTabs.Trigger ref={ref} className={cx(styles.trigger, className)} {...rest}>
        {children}
        {count !== undefined && <span className={styles.count}>{count}</span>}
      </RTabs.Trigger>
    );
  },
);

export const TabsContent = forwardRef<
  ElementRef<typeof RTabs.Content>,
  ComponentPropsWithoutRef<typeof RTabs.Content>
>(function TabsContent({ className, ...rest }, ref) {
  return <RTabs.Content ref={ref} className={cx(styles.content, className)} {...rest} />;
});
