import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../internal/cx';
import { ChevronLeftIcon, ChevronRightIcon } from '../../internal/icons';
import styles from './Pagination.module.css';

export type PageToken = number | 'ellipsis-start' | 'ellipsis-end';

/**
 * Computes the visible page buttons: always the first and last page, `siblings` pages either
 * side of the current one, and an ellipsis where pages are skipped. Pure, so it is unit-tested.
 */
export function getPageRange(page: number, pageCount: number, siblings = 1): PageToken[] {
  const total = siblings * 2 + 5; // first, last, current, two ellipses
  if (pageCount <= total) return Array.from({ length: pageCount }, (_, i) => i + 1);

  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, pageCount);
  const showLeftDots = left > 3;
  const showRightDots = right < pageCount - 2;

  if (!showLeftDots && showRightDots) {
    const count = 3 + siblings * 2;
    return [...Array.from({ length: count }, (_, i) => i + 1), 'ellipsis-end', pageCount];
  }
  if (showLeftDots && !showRightDots) {
    const count = 3 + siblings * 2;
    return [1, 'ellipsis-start', ...Array.from({ length: count }, (_, i) => pageCount - count + i + 1)];
  }
  return [
    1,
    'ellipsis-start',
    ...Array.from({ length: right - left + 1 }, (_, i) => left + i),
    'ellipsis-end',
    pageCount,
  ];
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page, 1-based. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown either side of the current page. */
  siblings?: number;
  /** Optional summary such as "1–25 of 1,204", shown on the left in mono. */
  summary?: string;
}

/** Page-by-page navigation for tables and lists. The current page has `aria-current="page"`. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { page, pageCount, onPageChange, siblings = 1, summary, className, ...rest },
  ref,
) {
  const range = getPageRange(page, Math.max(1, pageCount), siblings);
  const go = (p: number) => {
    const next = Math.min(Math.max(1, p), pageCount);
    if (next !== page) onPageChange(next);
  };

  return (
    <nav ref={ref} aria-label="Pagination" className={cx(styles.nav, className)} {...rest}>
      {summary && <span className={styles.summary}>{summary}</span>}
      <ul className={styles.list}>
        <li>
          <button
            type="button"
            className={styles.step}
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>
        </li>
        {range.map((token) =>
          typeof token === 'number' ? (
            <li key={token}>
              <button
                type="button"
                className={styles.page}
                aria-current={token === page ? 'page' : undefined}
                aria-label={`Page ${token}`}
                onClick={() => go(token)}
              >
                {token}
              </button>
            </li>
          ) : (
            <li key={token} className={styles.ellipsis} aria-hidden>
              …
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className={styles.step}
            onClick={() => go(page + 1)}
            disabled={page >= pageCount}
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </li>
      </ul>
    </nav>
  );
});
