import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Button, DataTable, EmptyState, Pagination, type DataTableColumn } from '@prism-ui/react';
import { useState } from 'react';
import { ago, formatGb, statusLabel, statusTone, workloads, type Workload } from '../fixtures';

const columns: DataTableColumn<Workload>[] = [
  { id: 'name', header: 'Workload', cell: (r) => <span style={{ fontWeight: 500 }}>{r.name}</span>, sortValue: (r) => r.name },
  { id: 'kind', header: 'Type', cell: (r) => r.kind, sortValue: (r) => r.kind },
  { id: 'region', header: 'Region', cell: (r) => r.region, mono: true, sortValue: (r) => r.region },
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
    sortValue: (r) => ['failed', 'degraded', 'running', 'protected'].indexOf(r.status),
  },
];

const meta = {
  title: 'Data/DataTable',
  component: DataTable,
  args: {
    caption: 'Protected workloads',
    columns: columns as DataTableColumn<unknown>[],
    rows: workloads,
    getRowId: (r: unknown) => (r as Workload).id,
  },
  argTypes: { columns: { control: false }, rows: { control: false }, getRowId: { control: false } },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Sortable columns (click, Enter or Space on a header cycles ascending, descending, off and sets `aria-sort`), row selection with an indeterminate select-all, a sticky header when `maxHeight` is set, skeleton loading and an empty state. Generic over the row type.',
      },
    },
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sortable: Story = { args: { defaultSort: { columnId: 'status', direction: 'asc' } } };

export const Selectable: Story = {
  render: (args) => {
    const [ids, setIds] = useState<string[]>(['wl-0217']);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 28 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
            {ids.length} selected
          </span>
          <Button size="sm" disabled={!ids.length}>
            Back up selected
          </Button>
        </div>
        <DataTable {...args} selectable selectedIds={ids} onSelectionChange={setIds} />
      </div>
    );
  },
};

export const StickyHeader: Story = {
  name: 'Sticky header (scrolls)',
  args: { maxHeight: 280, density: 'compact', rows: [...workloads, ...workloads.map((w) => ({ ...w, id: `${w.id}-b`, name: `${w.name}-dr` }))] },
};

export const Compact: Story = { args: { density: 'compact' } };

export const Loading: Story = { args: { loading: true, selectable: true } };

export const Empty: Story = {
  args: {
    rows: [],
    emptyState: (
      <EmptyState
        size="compact"
        title="No workloads match these filters"
        description="Clear the region filter to see all 1,204 workloads."
        action={<Button size="sm">Clear filters</Button>}
      />
    ),
  },
};

export const Paginated: Story = {
  render: (args) => {
    const [page, setPage] = useState(1);
    const per = 5;
    const rows = workloads.slice((page - 1) * per, page * per);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <DataTable {...args} rows={rows} />
        <Pagination
          page={page}
          pageCount={Math.ceil(workloads.length / per)}
          onPageChange={setPage}
          summary={`${(page - 1) * per + 1}–${Math.min(page * per, workloads.length)} of ${workloads.length}`}
        />
      </div>
    );
  },
};
