import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../internal/cx';
import { CheckIcon, ChevronDownIcon } from '../../internal/icons';
import { Field, useFieldIds } from '../Field/Field';
import styles from './Combobox.module.css';

export interface ComboboxOption {
  value: string;
  /** Text shown and matched against the query. */
  label: string;
  /** Secondary text shown in a muted mono face (e.g. a region or an id). */
  meta?: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  label: ReactNode;
  options: ComboboxOption[];
  /** Controlled selected value (`null` for none). */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  /** Shown when the query matches nothing. */
  emptyMessage?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  hideLabel?: boolean;
  id?: string;
  className?: string;
  /** Custom matcher. Defaults to a case-insensitive "contains" on label and meta. */
  filter?: (option: ComboboxOption, query: string) => boolean;
}

const defaultFilter = (o: ComboboxOption, q: string) => {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return o.label.toLowerCase().includes(needle) || (o.meta?.toLowerCase().includes(needle) ?? false);
};

/**
 * A text input that filters a list of options (WAI-ARIA combobox, list autocomplete).
 * Keys: ArrowDown/ArrowUp move, Enter picks, Escape closes then clears, Alt+ArrowDown opens.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  {
    label,
    options,
    value: valueProp,
    defaultValue = null,
    onValueChange,
    placeholder,
    emptyMessage = 'No matches',
    hint,
    error,
    disabled,
    required,
    hideLabel,
    id,
    className,
    filter = defaultFilter,
  },
  ref,
) {
  const ids = useFieldIds(id, hint, error);
  const listId = `${ids.controlId}-listbox`;
  const isControlled = valueProp !== undefined;
  const [inner, setInner] = useState<string | null>(defaultValue);
  const value = isControlled ? valueProp : inner;
  const selected = options.find((o) => o.value === value) ?? null;

  const [query, setQuery] = useState(selected?.label ?? '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [typed, setTyped] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  // Keep the text in sync when the value changes from outside.
  useEffect(() => {
    if (!open) setQuery(selected?.label ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.label]);

  const results = useMemo(
    () => (typed ? options.filter((o) => filter(o, query)) : options),
    [options, filter, query, typed],
  );

  useEffect(() => {
    if (!open || active < 0) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]);

  const commit = (opt: ComboboxOption | null) => {
    if (opt?.disabled) return;
    if (!isControlled) setInner(opt?.value ?? null);
    onValueChange?.(opt?.value ?? null);
    setQuery(opt?.label ?? '');
    setTyped(false);
    setOpen(false);
    setActive(-1);
  };

  const openList = () => {
    if (disabled) return;
    setOpen(true);
    const idx = results.findIndex((o) => o.value === value);
    setActive(idx);
  };

  const move = (delta: 1 | -1) => {
    if (!results.length) return;
    let next = active;
    for (let i = 0; i < results.length; i++) {
      next = (next + delta + results.length) % results.length;
      if (!results[next]?.disabled) break;
    }
    setActive(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList();
        else if (!e.altKey) move(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (open) move(-1);
        break;
      case 'Enter':
        if (open && active >= 0 && results[active]) {
          e.preventDefault();
          commit(results[active]);
        }
        break;
      case 'Escape':
        if (open) {
          e.preventDefault();
          setOpen(false);
          setQuery(selected?.label ?? '');
          setTyped(false);
        } else if (query) {
          e.preventDefault();
          commit(null);
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  const activeId = open && active >= 0 && results[active] ? `${listId}-opt-${active}` : undefined;

  return (
    <Field
      label={label}
      htmlFor={ids.controlId}
      labelId={ids.labelId}
      hint={hint}
      error={error}
      hintId={ids.hintId}
      errorId={ids.errorId}
      required={required}
      hideLabel={hideLabel}
      className={className}
    >
      <div className={styles.root}>
        <div className={cx(styles.box, error && styles.invalid, disabled && styles.disabled)}>
          <input
            ref={ref}
            id={ids.controlId}
            role="combobox"
            type="text"
            autoComplete="off"
            className={styles.input}
            value={query}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-invalid={error ? true : undefined}
            aria-describedby={ids.describedBy}
            onChange={(e) => {
              setQuery(e.target.value);
              setTyped(true);
              setOpen(true);
              setActive(0);
            }}
            onClick={() => (open ? setOpen(false) : openList())}
            onKeyDown={onKeyDown}
            onBlur={() => {
              setOpen(false);
              setTyped(false);
              setQuery(selected?.label ?? '');
            }}
          />
          <span className={styles.chevron} aria-hidden>
            <ChevronDownIcon />
          </span>
        </div>
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={ids.labelId}
          className={styles.list}
          hidden={!open}
          onMouseDown={(e) => e.preventDefault()}
        >
          {results.length === 0 ? (
            <li className={styles.empty} role="presentation">
              {emptyMessage}
            </li>
          ) : (
            results.map((o, i) => (
              /* Options never take focus: the input keeps it and points here via aria-activedescendant. */
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
              <li
                key={o.value}
                id={`${listId}-opt-${i}`}
                data-index={i}
                role="option"
                aria-selected={o.value === value}
                aria-disabled={o.disabled || undefined}
                data-active={i === active || undefined}
                className={styles.option}
                onClick={() => commit(o)}
                onMouseMove={() => i !== active && setActive(i)}
              >
                <span className={styles.optionLabel}>{o.label}</span>
                {o.meta && <span className={styles.meta}>{o.meta}</span>}
                {o.value === value && (
                  <span className={styles.check}>
                    <CheckIcon size={14} />
                  </span>
                )}
              </li>
            ))
          )}
        </ul>
      </div>
    </Field>
  );
});
