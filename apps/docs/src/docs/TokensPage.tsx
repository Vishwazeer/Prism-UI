import { control, fontSize, motion, radius, space, themes, type ThemeColors } from '@prism-ui/tokens';
import { useState } from 'react';
import { Button } from '@prism-ui/react';
import styles from './TokensPage.module.css';

const groups: { title: string; note: string; roles: (keyof ThemeColors)[] }[] = [
  {
    title: 'Surfaces',
    note: 'Four steps from sunken wells to raised panels. Most screens use bg and bg-raised only.',
    roles: ['bg-sunken', 'bg', 'bg-raised', 'surface', 'surface-hover'],
  },
  {
    title: 'Lines and text',
    note: 'Hairlines are 1px. Faint text is for metadata only, never for anything a user must read to act.',
    roles: ['border', 'border-strong', 'text', 'text-muted', 'text-faint'],
  },
  {
    title: 'Accent',
    note: 'System blue is the family accent: the primary action, focus rings, the selected state.',
    roles: ['accent', 'accent-strong', 'accent-soft', 'on-accent'],
  },
  {
    title: 'Liquid Glass',
    note: 'Translucent surface, hairline border, specular top-edge highlight and ambient depth for floating controls.',
    roles: ['glass-bg', 'glass-border', 'glass-highlight', 'glass-shadow'],
  },
  {
    title: 'Status',
    note: 'Each status has a soft fill for badges and row highlights. Pair colour with a word, never colour alone.',
    roles: ['success', 'success-soft', 'warning', 'warning-soft', 'danger', 'danger-soft', 'info', 'info-soft'],
  },
];

function Swatch({ role }: { role: keyof ThemeColors }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`var(--${role})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };
  const isShadowToken = role === 'glass-highlight' || role === 'glass-shadow';
  return (
    <button type="button" className={styles.swatch} onClick={copy} title={`Copy var(--${role})`}>
      <span
        className={styles.chip}
        style={{
          background: isShadowToken ? 'var(--glass-bg)' : `var(--${role})`,
          boxShadow: isShadowToken ? `var(--${role})` : undefined,
        }}
      >
        {copied && <span className={styles.copied}>Copied</span>}
      </span>
      <code className={styles.name}>--{role}</code>
      <span className={styles.values}>
        <span>dark {themes.dark[role]}</span>
        <span>light {themes.light[role]}</span>
      </span>
    </button>
  );
}

function MotionDemo() {
  const [on, setOn] = useState(false);
  return (
    <div className={styles.motion}>
      {(['dur-fast', 'dur', 'dur-slow'] as const).map((d) => (
        <div key={d} className={styles.motionRow}>
          <code className={styles.name}>--{d}</code>
          <span className={styles.values}>{motion[d]}</span>
          <span className={styles.track}>
            <span
              className={styles.puck}
              style={{
                transform: on ? 'translateX(calc(100% * 9))' : 'none',
                transitionDuration: `var(--${d})`,
              }}
            />
          </span>
        </div>
      ))}
      <Button size="sm" onClick={() => setOn((v) => !v)}>
        Play transitions
      </Button>
    </div>
  );
}

export function TokensPage() {
  return (
    <div className={styles.page}>
      <p className={styles.kicker}>Foundations</p>
      <h1 className={styles.title}>Tokens</h1>
      <p className={styles.lede}>
        One TypeScript file in <code>@prism-ui/tokens</code> generates <code>tokens.css</code> and a typed{' '}
        <code>vars</code> object. Switch the theme in the toolbar: every swatch below is a live CSS variable.
      </p>

      {groups.map((g) => (
        <section key={g.title} className={styles.section}>
          <h2 className={styles.h2}>{g.title}</h2>
          <p className={styles.note}>{g.note}</p>
          <div className={styles.grid}>
            {g.roles.map((r) => (
              <Swatch key={r} role={r} />
            ))}
          </div>
        </section>
      ))}

      <section className={styles.section}>
        <h2 className={styles.h2}>Space</h2>
        <p className={styles.note}>A 4px base. Components use 4, 8, 12, 16 and 24 for nearly everything.</p>
        <div className={styles.scale}>
          {Object.entries(space)
            .filter(([k]) => k !== 'px' && k !== '0')
            .map(([k, v]) => (
              <div key={k} className={styles.scaleRow}>
                <code className={styles.name}>--space-{k}</code>
                <span className={styles.values}>{v}</span>
                <span className={styles.bar} style={{ width: `var(--space-${k})` }} />
              </div>
            ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Type</h2>
        <p className={styles.note}>
          SF Pro / system sans for interface text, JetBrains Mono for numbers, ids, labels and code. Dense screens set body copy at 14px.
        </p>
        <div className={styles.typeList}>
          {Object.entries(fontSize)
            .reverse()
            .map(([k, v]) => (
              <div key={k} className={styles.typeRow}>
                <code className={styles.name}>--text-{k}</code>
                <span className={styles.values}>{v}</span>
                <span className={styles.sample} style={{ fontSize: `var(--text-${k})` }}>
                  Restore points for vm-prod-042
                </span>
              </div>
            ))}
          <div className={styles.typeRow}>
            <code className={styles.name}>--font-mono</code>
            <span className={styles.values}>13px</span>
            <span className={styles.sample} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>
              wl-0217 1.24 TB 03:42:10 UTC
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Radius, elevation and control height</h2>
        <div className={styles.shapes}>
          {Object.entries(radius).map(([k, v]) => (
            <div key={k} className={styles.shape}>
              <span
                className={styles.shapeBox}
                style={{ borderRadius: k === 'DEFAULT' ? 'var(--radius)' : `var(--radius-${k})` }}
              />
              <code className={styles.name}>{k === 'DEFAULT' ? '--radius' : `--radius-${k}`}</code>
              <span className={styles.values}>{v}</span>
            </div>
          ))}
          {(['shadow-1', 'shadow-2'] as const).map((s) => (
            <div key={s} className={styles.shape}>
              <span className={styles.shapeBox} style={{ boxShadow: `var(--${s})`, background: 'var(--bg-raised)' }} />
              <code className={styles.name}>--{s}</code>
              <span className={styles.values}>{s === 'shadow-1' ? 'resting' : 'floating'}</span>
            </div>
          ))}
          {Object.entries(control).map(([k, v]) => (
            <div key={k} className={styles.shape}>
              <span className={styles.controlBox} style={{ height: `var(--control-${k})` }} />
              <code className={styles.name}>--control-{k}</code>
              <span className={styles.values}>{v}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Motion</h2>
        <p className={styles.note}>
          Short and eased out: <code>{motion.ease}</code>. Under reduced motion every duration becomes 0ms.
        </p>
        <MotionDemo />
      </section>
    </div>
  );
}
