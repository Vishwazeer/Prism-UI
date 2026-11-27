import { IconButton, Tooltip } from '@prism-ui/react';
import { useState, type ReactNode } from 'react';
import styles from './parts.module.css';

/** The Prism mark: one beam enters, three leave. Inherits colour from `currentColor` and `--accent`. */
export function PrismMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden className={styles.mark}>
      <path d="M16 4.5 27.5 26h-23z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M1.5 17.5 10.2 15.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M10.2 15.6 21.9 15"
        stroke="var(--accent)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity=".45"
      />
      <path
        d="m21.9 15 8.6-3.6M21.9 15h8.6M21.9 15l8.6 3.6"
        stroke="var(--accent)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
  </svg>
);

/** A code block with a copy button. `lang` is shown in mono at the top left. */
export function Code({ children, lang }: { children: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the text is still selectable */
    }
  };
  return (
    <div className={styles.code}>
      <div className={styles.codeBar}>
        <span>{lang}</span>
        <Tooltip content={copied ? 'Copied' : 'Copy to clipboard'}>
          <IconButton size="sm" label="Copy code" icon={<CopyIcon />} onClick={copy} />
        </Tooltip>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

/** Link to another Storybook page from inside a docs page (escapes the preview iframe). */
export function DocLink({ id, children }: { id: string; children: ReactNode }) {
  return (
    <a className={styles.docLink} href={`./?path=/docs/${id}--docs`} target="_top">
      {children}
    </a>
  );
}
