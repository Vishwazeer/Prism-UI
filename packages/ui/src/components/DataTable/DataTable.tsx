import {
  forwardRef,
  useMemo,
  useState,
  type CSSProperties,
  type ForwardedRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx';
import { SortIcon } from '../../internal/icons';
import { Checkbox } from '../Checkbox/Checkbox';
import { Skeleton } from '../Skeleton/Skeleton';
import styles from './DataTable.module.css';

export type SortDirection = 'asc' | 'desc';
export interface SortState {
  columnId: string;
  direction: SortDirection;
}

export interface DataTableColumn<T> {
  /** Stable id, used for sort state. */
  id: string;
  /** Header content. Keep it short; it is also the sort button's name. */
  header: string;
  /** Renders the cell. */
  cell: (row: T) => ReactNode;
  /** Value used for sorting. Providing it makes the column sortable. */
  sortValue?: (row: T) => string | number | Date | null | undefined;
  /** Right-align numbers so digits line up. */
  align?: 'start' | 'end' | 'center';
  /** Set numeric cells in the mono face with tabular figures. */
  mono?: boolean;
  /** CSS width for the column, e.g. `120` or `'20%'`. */
  width?: number | string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  /** Unique, stable id per row. Used for React keys and selection. */
  getRowId: (row: T) => string;
  /** Describes the table for screen readers. Shown visually only when `showCaption` is set. */
  caption: string;
  showCaption?: boolean;

  /** Adds a checkbox column with a select-all header (supports indeterminate). */
  selectable?: boolean;
  /** Controlled selection. */
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;

  /** Controlled sort. */
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  /** Skip client-side sorting (the server already sorted `rows`). */
  manualSort?: boolean;

  /** Fixes the height and keeps the header pinned while the body scrolls. */
  maxHeight?: number | string;
  /** Row density: compact 32px, comfortable 44px. */
  density?: 'compact' | 'comfortable';
  /** Shows skeleton rows in place of data. */
  loading?: boolean;
  loadingRows?: number;
  /** Rendered in the body when there are no rows. */
  emptyState?: ReactNode;
  className?: string;
}

const compare = (a: unknown, b: unknown): number => {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
};

const nextSort = (current: SortState | null, columnId: string): SortState | null => {
  if (!current || current.columnId !== columnId) return { columnId, direction: 'asc' };
  if (current.direction === 'asc') return { columnId, direction: 'desc' };
  return null;
};

function DataTableInner<T>(
  {
    columns,
    rows,
    getRowId,
    caption,
    showCaption,
    selectable,
    selectedIds,
    defaultSelectedIds = [],
    onSelectionChange,
    sort: sortProp,
    defaultSort = null,
    onSortChange,
    manualSort,
    maxHeight,
    density = 'comfortable',
    loading,
    loadingRows = 5,
    emptyState,
    className,
  }: DataTableProps<T>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const [innerSort, setInnerSort] = useState<SortState | null>(defaultSort);
  const sort = sortProp !== undefined ? sortProp : innerSort;
  const [innerSel, setInnerSel] = useState<string[]>(defaultSelectedIds);
  const selected = useMemo(() => new Set(selectedIds ?? innerSel), [selectedIds, innerSel]);

  const sorted = useMemo(() => {
    if (!sort || manualSort) return rows;
    const col = columns.find((c) => c.id === sort.columnId);
    if (!col?.sortValue) return rows;
    const factor = sort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => factor * compare(col.sortValue!(a), col.sortValue!(b)));
  }, [rows, columns, sort, manualSort]);

  const setSort = (columnId: string) => {
    const next = nextSort(sort, columnId);
    if (sortProp === undefined) setInnerSort(next);
    onSortChange?.(next);
  };

  const setSelection = (ids: string[]) => {
    if (selectedIds === undefined) setInnerSel(ids);
    onSelectionChange?.(ids);
  };

  const allIds = sorted.map(getRowId);
  const selectedCount = allIds.filter((id) => selected.has(id)).length;
  const headerState =
    selectedCount === 0 ? false : selectedCount === allIds.length ? true : ('indeterminate' as const);

  const toggleRow = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelection([...next]);
  };

  const toggleAll = () => {
    if (headerState === true) setSelection([...selected].filter((id) => !allIds.includes(id)));
    else setSelection([...new Set([...selected, ...allIds])]);
  };

  const colCount = columns.length + (selectable ? 1 : 0);
  const scrollStyle: CSSProperties | undefined =
    maxHeight !== undefined
      ? { maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }
      : undefined;

  return (
    <div
      ref={ref}
      className={cx(styles.frame, styles[density], className)}
      style={scrollStyle}
      /* A scrollable region must be reachable by keyboard. */
      tabIndex={maxHeight !== undefined ? 0 : undefined}
      role={maxHeight !== undefined ? 'region' : undefined}
      aria-label={maxHeight !== undefined ? caption : undefined}
    >
      <table className={styles.table} aria-busy={loading || undefined}>
        <caption className={showCaption ? styles.caption : styles.srOnly}>{caption}</caption>
        <colgroup>
          {selectable && <col style={{ width: 44 }} />}
          {columns.map((c) => (
            <col key={c.id} style={c.width !== undefined ? { width: c.width } : undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className={cx(styles.th, styles.select)}>
                <Checkbox
                  aria-label="Select all rows"
                  checked={headerState}
                  onCheckedChange={toggleAll}
                  disabled={loading || allIds.length === 0}
                />
              </th>
            )}
            {columns.map((c) => {
              const sortable = Boolean(c.sortValue);
              const active = sort?.columnId === c.id ? sort.direction : false;
              return (
                <th
                  key={c.id}
                  scope="col"
                  className={cx(styles.th, c.align && styles[c.align])}
                  aria-sort={
                    sortable
                      ? active === 'asc'
                        ? 'ascending'
                        : active === 'desc'
                          ? 'descending'
                          : 'none'
                      : undefined
                  }
                >
                  {sortable ? (
                    <button
                      type="button"
                      className={cx(styles.sortButton, active && styles.sorted)}
                      onClick={() => setSort(c.id)}
                    >
                      {c.header}
                      <SortIcon sort={active} size={14} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: loadingRows }, (_, i) => (
              <tr key={`sk-${i}`} className={styles.tr}>
                {Array.from({ length: colCount }, (_, j) => (
                  <td key={j} className={styles.td}>
                    <Skeleton width={j === 0 && selectable ? 16 : `${50 + ((i * 7 + j * 13) % 40)}%`} />
                  </td>
                ))}
              </tr>
            ))
          ) : sorted.length === 0 ? (
            <tr>
              <td colSpan={colCount} className={styles.emptyCell}>
                {emptyState ?? 'No rows'}
              </td>
            </tr>
          ) : (
            sorted.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.has(id);
              return (
                <tr
                  key={id}
                  className={styles.tr}
                  aria-selected={selectable ? isSelected : undefined}
                  data-selected={isSelected || undefined}
                >
                  {selectable && (
                    <td className={cx(styles.td, styles.select)}>
                      <Checkbox
                        aria-label={`Select row ${id}`}
                        checked={isSelected}
                        onCheckedChange={() => toggleRow(id)}
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td
                      key={c.id}
                      className={cx(styles.td, c.align && styles[c.align], c.mono && styles.mono)}
                    >
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A data table with sortable columns (click or Enter/Space on a header), row selection with
 * select-all, a sticky header when `maxHeight` is set, skeleton loading and an empty state.
 * Generic over the row type: `<DataTable<Backup> … />`.
 */
export const DataTable = forwardRef(DataTableInner) as <T>(
  props: DataTableProps<T> & { ref?: ForwardedRef<HTMLDivElement> },
) => ReactElement;
