import {
  Badge,
  Button,
  DataTable,
  Input,
  Kbd,
  Pagination,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
  type DataTableColumn,
} from '@prism-ui/react';
import { themes } from '@prism-ui/tokens';
import { useEffect, useState, type ReactNode } from 'react';
import { ago, formatGb, statusLabel, statusTone, workloads, type Workload } from '../fixtures';
import styles from './Landing.module.css';
import { Code, DocLink, PrismMark } from './parts';

const SearchGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <circle cx="7" cy="7" r="4.25" />
    <path d="M10.25 10.25 13 13" strokeLinecap="round" />
  </svg>
);

const SunGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <circle cx="8" cy="8" r="3" />
    <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
  </svg>
);

const MoonGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.5 5.5 0 1 0 7.3 7.3Z" strokeLinejoin="round" />
  </svg>
);

const CheckGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CopyGlyph = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
  </svg>
);

const columns: DataTableColumn<Workload>[] = [
  { id: 'name', header: 'Workload', cell: (r) => <span className={styles.wlName}>{r.name}</span>, sortValue: (r) => r.name },
  { id: 'region', header: 'Region', cell: (r) => r.region, mono: true },
  { id: 'size', header: 'Size', cell: (r) => formatGb(r.sizeGb), sortValue: (r) => r.sizeGb, align: 'end', mono: true },
  { id: 'last', header: 'Last copy', cell: (r) => ago(r.lastBackup), sortValue: (r) => -r.lastBackup.getTime(), mono: true },
  {
    id: 'status',
    header: 'Status',
    cell: (r) => (
      <Badge tone={statusTone[r.status]} dot>
        {statusLabel[r.status]}
      </Badge>
    ),
    sortValue: (r) => r.status,
  },
];

/** Interactive Prism Refraction hero visual — pure CSS/SVG, zero runtime deps. */
function PrismHeroStage() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.stageGlow} />
      <div className={styles.stageGrid} />
      <svg className={styles.prismSvg} viewBox="0 0 360 280" fill="none">
        <defs>
          <linearGradient id="beam-in" x1="0" y1="150" x2="145" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--text)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--text)" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="ray-teal" x1="205" y1="130" x2="355" y2="85" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-blue" x1="210" y1="136" x2="355" y2="142" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--info)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--info)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-green" x1="215" y1="142" x2="355" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--success)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--success)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="prism-face" x1="180" y1="52" x2="180" y2="224" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Incoming white beam */}
        <path d="M8 158 L143 132" stroke="url(#beam-in)" strokeWidth="2.5" strokeLinecap="round" className={styles.beamFlow} />

        {/* Internal refraction */}
        <path d="M143 132 L212 135" stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.55" />

        {/* Outgoing refracted spectrum */}
        <path d="M210 130 L352 78" stroke="url(#ray-teal)" strokeWidth="2.5" strokeLinecap="round" className={styles.ray1} />
        <path d="M212 136 L356 140" stroke="url(#ray-blue)" strokeWidth="2" strokeLinecap="round" className={styles.ray2} />
        <path d="M214 142 L352 204" stroke="url(#ray-green)" strokeWidth="2" strokeLinecap="round" className={styles.ray3} />

        {/* Geometric Prism Triangle */}
        <path
          d="M180 54 L256 218 H104 Z"
          fill="url(#prism-face)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M180 54 L192 218"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeOpacity="0.25"
        />
      </svg>

      <div className={`${styles.floatChip} ${styles.chipTop}`}>
        <span className={styles.chipDot} style={{ background: 'var(--accent)' }} />
        <code>--accent</code>
      </div>
      <div className={`${styles.floatChip} ${styles.chipMid}`}>
        <span className={styles.chipDot} style={{ background: 'var(--info)' }} />
        <code>Radix + ARIA</code>
      </div>
      <div className={`${styles.floatChip} ${styles.chipBot}`}>
        <span className={styles.chipDot} style={{ background: 'var(--success)' }} />
        <code>24 primitives</code>
      </div>
    </div>
  );
}

/** A working slice of a product screen, assembled only from Prism components. */
function Specimen() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('all');
  const [density, setDensity] = useState<'compact' | 'comfortable'>('compact');
  const [page, setPage] = useState(1);
  const { toast } = useToast();

  const rows = workloads
    .filter((w) => {
      const matchesQuery = w.name.toLowerCase().includes(query.trim().toLowerCase());
      const matchesRegion =
        region === 'all' ||
        (region === 'us' && w.region.startsWith('us-')) ||
        (region === 'eu' && w.region.startsWith('eu-'));
      return matchesQuery && matchesRegion;
    })
    .slice(0, 5);

  return (
    <section id="specimen" className={styles.specimenShell} aria-label="Interactive component specimen">
      <div className={styles.windowChrome}>
        <div className={styles.windowDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className={styles.windowTitle}>prism-specimen.tsx — live @prism-ui/react</span>
        <div className={styles.windowControls}>
          <button
            type="button"
            className={styles.densityBtn}
            onClick={() => setDensity((d) => (d === 'compact' ? 'comfortable' : 'compact'))}
          >
            Density: <strong>{density}</strong>
          </button>
        </div>
      </div>

      <div className={styles.specimen}>
        <div className={styles.toolbar}>
          <Input
            label="Search workloads"
            hideLabel
            placeholder="Search workloads"
            leading={<SearchGlyph />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            fieldClassName={styles.search}
          />
          <Select
            label="Region"
            hideLabel
            value={region}
            onValueChange={setRegion}
            options={[
              { value: 'all', label: 'All regions' },
              { value: 'us', label: 'United States' },
              { value: 'eu', label: 'Europe' },
            ]}
            className={styles.region}
          />
          <Button
            variant="primary"
            onClick={() =>
              toast({
                title: 'Snapshot queued',
                description: `${rows.length} visible workloads scheduled for immutable backup.`,
                tone: 'success',
              })
            }
          >
            Run backup
          </Button>
        </div>
        <Tabs defaultValue="all">
          <TabsList aria-label="Workload status">
            <TabsTrigger value="all" count={workloads.length}>
              All
            </TabsTrigger>
            <TabsTrigger value="attention" count={4}>
              Needs attention
            </TabsTrigger>
            <TabsTrigger value="paused">Paused</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <DataTable
              caption="Protected workloads"
              columns={columns}
              rows={rows}
              getRowId={(r) => r.id}
              selectable
              defaultSelectedIds={['wl-0217']}
              density={density}
            />
          </TabsContent>
          <TabsContent value="attention">
            <DataTable
              caption="Workloads that need attention"
              columns={columns}
              rows={workloads.filter((w) => w.status === 'failed' || w.status === 'degraded')}
              getRowId={(r) => r.id}
              density={density}
            />
          </TabsContent>
          <TabsContent value="paused">
            <p className={styles.quiet}>Nothing is paused. Paused workloads keep their last copy.</p>
          </TabsContent>
        </Tabs>
        <div className={styles.specimenFoot}>
          <Switch label="Immutable copies" defaultChecked />
          <Pagination page={page} pageCount={12} onPageChange={setPage} />
        </div>
      </div>
    </section>
  );
}

const principles = [
  {
    tag: '01 / TOKENS',
    title: 'Tokens, never hex',
    body: 'Every colour, space and duration is a CSS variable from one TypeScript file. A lint step fails the build if a component stylesheet holds a raw colour.',
    demo: (
      <div className={styles.bentoDemo}>
        <code className={styles.tokenPill}>--accent</code>
        <span className={styles.arrow}>→</span>
        <code className={styles.tokenPill}>var(--bg-raised)</code>
      </div>
    ),
  },
  {
    tag: '02 / A11Y',
    title: 'Keyboard before mouse',
    body: 'Each component is driven by Tab, arrows, Enter and Escape first, with a focus ring you can always see. Radix supplies the behaviour; tests hold it in place.',
    demo: (
      <div className={styles.bentoDemo}>
        <Kbd>Tab</Kbd>
        <Kbd>⌘K</Kbd>
        <Kbd>Esc</Kbd>
      </div>
    ),
  },
  {
    tag: '03 / SIGNAL',
    title: 'Quiet until it matters',
    body: 'Hairlines, translucent glass layers and one system blue accent. Colour is spent on state: failed is red, running is cyan, and nothing else competes with them.',
    demo: (
      <div className={styles.bentoDemo}>
        <Badge tone="success" dot>Healthy</Badge>
        <Badge tone="warning" dot>Degraded</Badge>
        <Badge tone="danger" dot>Failed</Badge>
      </div>
    ),
  },
  {
    tag: '04 / QUALITY',
    title: 'Tested like product code',
    body: 'Vitest and Testing Library cover rendering and keyboard paths; axe runs on every component. Storybook checks contrast against the real tokens.',
    demo: (
      <div className={styles.bentoDemo}>
        <Badge tone="accent">58 unit tests</Badge>
        <Badge appearance="outline">axe-core 0 violations</Badge>
      </div>
    ),
  },
];

const swatchRoles = ['bg', 'surface', 'border-strong', 'text', 'text-muted', 'accent', 'success', 'warning', 'danger', 'info'] as const;

type ComponentItem = {
  name: string;
  id: string;
  group: string;
  preview: () => ReactNode;
};

const catalog: ComponentItem[] = [
  { group: 'Actions', name: 'Button', id: 'actions-button', preview: () => <Button size="sm" variant="primary">Run</Button> },
  { group: 'Actions', name: 'IconButton', id: 'actions-iconbutton', preview: () => <Button size="sm">⌘K</Button> },
  { group: 'Forms', name: 'Input', id: 'forms-input', preview: () => <span className={styles.miniInput}>vm-prod-01</span> },
  { group: 'Forms', name: 'Textarea', id: 'forms-textarea', preview: () => <span className={styles.miniTextarea}>Audit note…</span> },
  { group: 'Forms', name: 'Select', id: 'forms-select', preview: () => <span className={styles.miniSelect}>us-east-1 ▾</span> },
  { group: 'Forms', name: 'Combobox', id: 'forms-combobox', preview: () => <span className={styles.miniSelect}>Filter… ▾</span> },
  { group: 'Forms', name: 'Checkbox', id: 'forms-checkbox', preview: () => <span className={styles.miniCheck}>✓ Verified</span> },
  { group: 'Forms', name: 'Switch', id: 'forms-switch', preview: () => <span className={styles.miniSwitch}><span /></span> },
  { group: 'Forms', name: 'RadioGroup', id: 'forms-radiogroup', preview: () => <span className={styles.miniRadio}><i /> Snapshot</span> },
  { group: 'Navigation', name: 'Tabs', id: 'navigation-tabs', preview: () => <span className={styles.miniTabs}><em className={styles.miniTabActive}>All</em><em>Alerts</em></span> },
  { group: 'Navigation', name: 'Breadcrumbs', id: 'navigation-breadcrumbs', preview: () => <span className={styles.miniMono}>Root / Vault</span> },
  { group: 'Navigation', name: 'Pagination', id: 'navigation-pagination', preview: () => <span className={styles.miniMono}>‹ 1 2 3 ›</span> },
  { group: 'Navigation', name: 'CommandPalette', id: 'navigation-commandpalette', preview: () => <Kbd>⌘K</Kbd> },
  { group: 'Overlays', name: 'Modal', id: 'overlays-modal', preview: () => <span className={styles.miniBox}>Dialog</span> },
  { group: 'Overlays', name: 'Drawer', id: 'overlays-drawer', preview: () => <span className={styles.miniDrawer}><span /></span> },
  { group: 'Overlays', name: 'Toast', id: 'overlays-toast', preview: () => <Badge tone="success" dot>Saved</Badge> },
  { group: 'Overlays', name: 'Tooltip', id: 'overlays-tooltip', preview: () => <span className={styles.miniTip}>Hint</span> },
  { group: 'Feedback', name: 'Skeleton', id: 'feedback-skeleton', preview: () => <Skeleton width={64} height={10} /> },
  { group: 'Feedback', name: 'Spinner', id: 'feedback-spinner', preview: () => <Spinner size="sm" /> },
  { group: 'Feedback', name: 'EmptyState', id: 'feedback-emptystate', preview: () => <span className={styles.miniMono}>0 items</span> },
  { group: 'Display', name: 'Badge', id: 'display-badge', preview: () => <Badge tone="accent" dot>Active</Badge> },
  { group: 'Display', name: 'Card', id: 'display-card', preview: () => <span className={styles.miniBox}>Surface</span> },
  { group: 'Display', name: 'Kbd', id: 'display-kbd', preview: () => <Kbd>Esc</Kbd> },
  { group: 'Data', name: 'DataTable', id: 'data-datatable', preview: () => <span className={styles.miniMono}>4 cols · sort</span> },
];

const groups = ['All', 'Actions', 'Forms', 'Navigation', 'Overlays', 'Feedback', 'Display', 'Data'] as const;
const componentCount = catalog.length;

const install = `pnpm add @prism-ui/react @prism-ui/tokens`;

const usage = `// app entry
import '@prism-ui/tokens/tokens.css';
import '@prism-ui/react/styles.css';

import { Button, ToastProvider } from '@prism-ui/react';

document.documentElement.dataset.theme = 'dark'; // or 'light'

export function App() {
  return (
    <ToastProvider>
      <Button variant="primary">Run backup</Button>
    </ToastProvider>
  );
}`;

export function Landing() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<string>('All');

  useEffect(() => {
    const sync = () => {
      const current = document.documentElement.dataset.theme;
      if (current === 'light' || current === 'dark') setTheme(current);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const ch = (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__?: { emit: (e: string, d: unknown) => void } })
      .__STORYBOOK_ADDONS_CHANNEL__;
    ch?.emit('updateGlobals', { globals: { theme: next } });
  };

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText(install);
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const copyToken = async (role: string) => {
    try {
      await navigator.clipboard.writeText(`var(--${role})`);
      setCopiedToken(role);
      setTimeout(() => setCopiedToken(null), 1400);
    } catch {
      /* ignore */
    }
  };

  const filteredCatalog = activeGroup === 'All' ? catalog : catalog.filter((c) => c.group === activeGroup);

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <span className={styles.brand}>
          <PrismMark size={24} />
          <span className={styles.brandName}>Prism UI</span>
          <Badge appearance="outline">v0.1.0</Badge>
        </span>

        <nav className={styles.navPills} aria-label="Page sections">
          <a href="#specimen">Specimen</a>
          <a href="#principles">Principles</a>
          <a href="#palette">Tokens</a>
          <a href="#index">Components</a>
        </nav>

        <span className={styles.topLinks}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunGlyph /> : <MoonGlyph />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a className={styles.topLink} href="https://github.com/Vishwazeer/prism-ui" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </span>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.kickerPill}>
            <span className={styles.pulseDot} aria-hidden="true" />
            <span>Design system · {componentCount} accessible primitives</span>
          </div>
          <h1 id="hero-title" className={styles.title}>
            One set of bricks. Every screen in the family.
          </h1>
          <p className={styles.lede}>
            Prism UI is the shared React layer behind Sentinel, Pulse, Atlas and Rewind: {componentCount} accessible
            components on Radix primitives, styled only through design tokens, with dark and light themes from a
            single attribute.
          </p>
          <div className={styles.heroActions}>
            <Button variant="primary" asChild>
              <a href="./?path=/docs/actions-button--docs" target="_top">
                Browse components
              </a>
            </Button>
            <Button asChild>
              <a href="./?path=/docs/foundations-tokens--docs" target="_top">
                View tokens
              </a>
            </Button>
          </div>
          <button type="button" className={styles.installPill} onClick={copyInstall}>
            <span className={styles.installPrompt}>$</span>
            <code>{install}</code>
            <span className={styles.installCopy}>
              {copiedInstall ? <CheckGlyph /> : <CopyGlyph />}
              <span>{copiedInstall ? 'Copied' : 'Copy'}</span>
            </span>
          </button>
        </div>

        <PrismHeroStage />
      </section>

      <Specimen />

      <section id="principles" className={styles.section} aria-labelledby="principles-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.sectionKicker}>Architecture</p>
            <h2 id="principles-heading" className={styles.h2}>
              How the bricks are made
            </h2>
          </div>
        </div>
        <div className={styles.bento}>
          {principles.map((p) => (
            <article key={p.title} className={styles.bentoCard}>
              <span className={styles.bentoTag}>{p.tag}</span>
              <h3 className={styles.h3}>{p.title}</h3>
              <p>{p.body}</p>
              {p.demo}
            </article>
          ))}
        </div>
      </section>

      <section id="palette" className={styles.section} aria-labelledby="palette-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.sectionKicker}>Token Studio</p>
            <h2 id="palette-heading" className={styles.h2}>
              Ten colour roles, two themes
            </h2>
          </div>
          <div className={styles.sectionActions}>
            <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
              {theme === 'dark' ? <SunGlyph /> : <MoonGlyph />}
              <span>Preview {theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <DocLink id="foundations-tokens">Every token</DocLink>
          </div>
        </div>
        <div className={styles.swatches}>
          {swatchRoles.map((role) => (
            <button
              key={role}
              type="button"
              className={styles.swatch}
              onClick={() => copyToken(role)}
              title={`Copy var(--${role})`}
            >
              <span className={styles.chip} style={{ background: `var(--${role})` }}>
                {copiedToken === role && <span className={styles.copiedBadge}>Copied</span>}
              </span>
              <span className={styles.swatchName}>--{role}</span>
              <span className={styles.swatchHex}>
                {theme === 'dark' ? themes.dark[role] : themes.light[role]}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section id="consume" className={styles.section} aria-labelledby="consume-heading">
        <p className={styles.sectionKicker}>Integration</p>
        <h2 id="consume-heading" className={styles.h2}>
          Using it in an app
        </h2>
        <div className={styles.consume}>
          <div className={styles.steps}>
            <p>
              Install both packages, import the two stylesheets once, and set <code>data-theme</code> on the root
              element. Components read the same CSS variables, so switching theme is a single attribute change with
              no re-render.
            </p>
            <p>
              Fonts follow the system SF Pro / sans-serif stack for interface text and JetBrains Mono for code and
              telemetry. The stylesheet is marked as a side effect, and every component carries{' '}
              <code>"use client"</code> so it drops into a Next.js App Router tree.
            </p>
          </div>
          <Code lang="tsx">{usage}</Code>
        </div>
      </section>

      <section id="index" className={styles.section} aria-labelledby="index-heading">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.sectionKicker}>Catalog</p>
            <h2 id="index-heading" className={styles.h2}>
              {componentCount} Components
            </h2>
          </div>
          <div className={styles.filterPills} role="tablist" aria-label="Filter components by category">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={activeGroup === g}
                className={activeGroup === g ? styles.filterPillActive : styles.filterPill}
                onClick={() => setActiveGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.catalogGrid}>
          {filteredCatalog.map((item) => (
            <a
              key={item.id}
              className={styles.catalogCard}
              href={`./?path=/docs/${item.id}--docs`}
              target="_top"
            >
              <div className={styles.catalogPreview} aria-hidden="true">
                {item.preview()}
              </div>
              <div className={styles.catalogMeta}>
                <span className={styles.catalogName}>{item.name}</span>
                <span className={styles.catalogGroup}>{item.group}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Built by Vishwajeet</span>
        <span>React 19, TypeScript, Radix, CSS Modules</span>
      </footer>
    </div>
  );
}
