import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Link target. The last item is the current page and is never a link. */
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /**
   * Render prop for links, so apps can use their router's `<Link>`. Apply the given
   * `className` to keep the focus ring and hover style. Defaults to a plain `<a>`.
   */
  renderLink?: (item: BreadcrumbItem, className: string) => ReactNode;
}

/** Shows where the current page sits in the hierarchy. The last item gets `aria-current="page"`. */
export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(function Breadcrumbs(
  { items, renderLink, className, 'aria-label': ariaLabel = 'Breadcrumb', ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label={ariaLabel} className={cx(styles.nav, className)} {...rest}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className={styles.item}>
              {last || !item.href ? (
                <span className={styles.current} aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              ) : renderLink ? (
                renderLink(item, styles.link ?? '')
              ) : (
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              )}
              {!last && (
                <span className={styles.sep} aria-hidden>
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
