import * as Dialog from '@radix-ui/react-dialog';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { SearchIcon } from '../../internal/icons';
import { Kbd } from '../Kbd/Kbd';
import styles from './CommandPalette.module.css';

export interface Command {
  id: string;
  label: string;
  /** Heading the command is listed under. Groups keep the order they first appear in. */
  group?: string;
  /** Extra words that should match (synonyms, ids). Not shown. */
  keywords?: string[];
  /** Keys shown on the right, e.g. `['G', 'B']`. Display only; bind them yourself. */
  shortcut?: string[];
  icon?: ReactNode;
  disabled?: boolean;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: Command[];
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
  /** Dialog name for screen readers. */
  title?: string;
}

/**
 * Scores a command against the query. Every word must appear in the label, group or keywords;
 * label prefix matches rank first, then word-start matches, then anywhere.
 */
export function scoreCommand(cmd: Command, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const label = cmd.label.toLowerCase();
  const hay = `${label} ${(cmd.group ?? '').toLowerCase()} ${(cmd.keywords ?? []).join(' ').toLowerCase()}`;
  const words = q.split(/\s+/);
  if (!words.every((w) => hay.includes(w))) return 0;
  if (label.startsWith(q)) return 3;
  if (label.split(/\s+/).some((w) => w.startsWith(words[0]!))) return 2;
  return 1;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const highlight = (label: string, query: string) => {
  const q = query.trim();
  if (!q) return label;
  const i = label.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return label;
  return (
    <>
      {label.slice(0, i)}
      <mark className={styles.mark}>{label.slice(i, i + q.length)}</mark>
      {label.slice(i + q.length)}
    </>
  );
};

/**
 * A keyboard-first launcher: type to filter, ArrowUp/ArrowDown to move, Enter to run,
 * Escape to close. Pair with `useCommandPaletteShortcut` to open it on Ctrl/⌘+K.
 */
export function CommandPalette({
  open,
  onOpenChange,
  commands,
  placeholder = 'Type a command or search…',
  emptyMessage = 'No commands match.',
  title = 'Command palette',
}: CommandPaletteProps) {
  const base = `prism-cmd-${useId().replace(/:/g, '')}`;
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
    }
  }, [open]);

  const results = useMemo(() => {
    const scored = commands
      .map((c, index) => ({ c, index, score: scoreCommand(c, query) }))
      .filter((r) => r.score > 0);
    if (query.trim()) scored.sort((a, b) => b.score - a.score || a.index - b.index);
    // Keep groups together, in first-seen order.
    const order: string[] = [];
    for (const r of scored) {
      const g = r.c.group ?? '';
      if (!order.includes(g)) order.push(g);
    }
    return order.flatMap((g) => scored.filter((r) => (r.c.group ?? '') === g).map((r) => r.c));
  }, [commands, query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [active]);

  const run = (cmd: Command | undefined) => {
    if (!cmd || cmd.disabled) return;
    onOpenChange(false);
    cmd.onSelect();
  };

  const move = (delta: number) => {
    if (!results.length) return;
    setActive((a) => (a + delta + results.length) % results.length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      move(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActive(Math.max(0, results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    }
  };

  const listId = `${base}-list`;
  const activeId = results[active] ? `${base}-opt-${active}` : undefined;
  const groups: { name: string; items: { cmd: Command; i: number }[] }[] = [];
  results.forEach((cmd, i) => {
    const name = cmd.group ?? '';
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.items.push({ cmd, i });
    else groups.push({ name, items: [{ cmd, i }] });
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content} aria-describedby={undefined}>
          <Dialog.Title className={styles.srOnly}>{title}</Dialog.Title>
          <div className={styles.search}>
            <SearchIcon className={styles.searchIcon} />
            <input
              className={styles.input}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              aria-label={title}
              placeholder={placeholder}
              value={query}
              autoFocus
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
            />
            <Kbd>Esc</Kbd>
          </div>
          <div ref={listRef} id={listId} role="listbox" aria-label="Commands" className={styles.list}>
            {results.length === 0 && (
              <div className={styles.empty} role="presentation">
                {emptyMessage}
              </div>
            )}
            {groups.map(({ name, items }) => (
              <div
                key={name || '__ungrouped'}
                role="group"
                aria-labelledby={name ? `${base}-g-${slug(name)}` : undefined}
              >
                {name && (
                  <div id={`${base}-g-${slug(name)}`} className={styles.group}>
                    {name}
                  </div>
                )}
                {items.map(({ cmd, i }) => (
                  /* Options never take focus: the input keeps it and points here via aria-activedescendant. */
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
                  <div
                    key={cmd.id}
                    id={`${base}-opt-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={i === active}
                    aria-disabled={cmd.disabled || undefined}
                    className={styles.option}
                    onMouseMove={() => i !== active && setActive(i)}
                    onClick={() => run(cmd)}
                  >
                    {cmd.icon && (
                      <span className={styles.icon} aria-hidden>
                        {cmd.icon}
                      </span>
                    )}
                    <span className={styles.label}>{highlight(cmd.label, query)}</span>
                    {cmd.shortcut && (
                      <span className={styles.shortcut} aria-hidden>
                        {cmd.shortcut.map((k) => (
                          <Kbd key={k}>{k}</Kbd>
                        ))}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className={styles.footer} aria-hidden>
            <span>
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> move
            </span>
            <span>
              <Kbd>↵</Kbd> run
            </span>
            <span className={styles.count}>
              {results.length} of {commands.length}
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Toggles the palette on Ctrl+K / ⌘+K anywhere on the page. */
export function useCommandPaletteShortcut(setOpen: (fn: (open: boolean) => boolean) => void, key = 'k') {
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === key) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen, key]);
}
