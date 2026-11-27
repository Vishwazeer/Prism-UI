import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe';
import { Badge } from '../Badge/Badge';
import { Card, CardBody, CardFooter, CardHeader } from '../Card/Card';
import { DataTable, type DataTableColumn } from '../DataTable/DataTable';
import { EmptyState } from '../EmptyState/EmptyState';
import { Kbd } from '../Kbd/Kbd';
import { Skeleton } from '../Skeleton/Skeleton';
import { Spinner } from '../Spinner/Spinner';

describe('Badge, Kbd, Card, EmptyState', () => {
  it('render their content with no axe violations', async () => {
    const { container } = render(
      <main>
        <Badge tone="success" dot>
          Healthy
        </Badge>
        <Badge tone="danger" appearance="outline">
          Failed
        </Badge>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <Card>
          <CardHeader title="Protected workloads" description="Across 3 regions" level={2} />
          <CardBody>1,204</CardBody>
          <CardFooter>
            <button type="button">View all</button>
          </CardFooter>
        </Card>
        <EmptyState
          title="No snapshots in this range"
          description="Widen the date range or start a backup."
          level={2}
        />
      </main>,
    );
    expect(screen.getByText('Healthy')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Protected workloads' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'No snapshots in this range' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Skeleton and Spinner', () => {
  it('hides skeletons from assistive tech', () => {
    const { container } = render(<Skeleton lines={3} />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('announces the spinner label', () => {
    render(<Spinner label="Loading jobs" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading jobs');
  });

  it('can render a silent spinner', () => {
    render(<Spinner label="" />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

interface Job {
  id: string;
  name: string;
  size: number;
  status: 'ok' | 'failed';
}

const jobs: Job[] = [
  { id: 'j1', name: 'vm-prod-042', size: 320, status: 'ok' },
  { id: 'j2', name: 'db-orders', size: 1200, status: 'failed' },
  { id: 'j3', name: 'files-hr', size: 45, status: 'ok' },
];

const columns: DataTableColumn<Job>[] = [
  { id: 'name', header: 'Workload', cell: (r) => r.name, sortValue: (r) => r.name },
  { id: 'size', header: 'Size (GB)', cell: (r) => r.size, sortValue: (r) => r.size, align: 'end', mono: true },
  { id: 'status', header: 'Status', cell: (r) => r.status },
];

const bodyNames = () =>
  within(screen.getAllByRole('rowgroup')[1]!)
    .getAllByRole('row')
    .map((row) => within(row).getAllByRole('cell')[0]!.textContent);

describe('DataTable', () => {
  it('sorts by clicking a header and reflects it in aria-sort', async () => {
    const user = userEvent.setup();
    render(<DataTable caption="Backup jobs" columns={columns} rows={jobs} getRowId={(r) => r.id} />);
    const header = screen.getByRole('columnheader', { name: /Size/ });
    expect(header).toHaveAttribute('aria-sort', 'none');
    await user.click(screen.getByRole('button', { name: /Size/ }));
    expect(header).toHaveAttribute('aria-sort', 'ascending');
    expect(bodyNames()).toEqual(['files-hr', 'vm-prod-042', 'db-orders']);
    await user.click(screen.getByRole('button', { name: /Size/ }));
    expect(header).toHaveAttribute('aria-sort', 'descending');
    expect(bodyNames()[0]).toBe('db-orders');
    await user.click(screen.getByRole('button', { name: /Size/ }));
    expect(header).toHaveAttribute('aria-sort', 'none');
  });

  it('sorts from the keyboard', async () => {
    const user = userEvent.setup();
    render(<DataTable caption="Backup jobs" columns={columns} rows={jobs} getRowId={(r) => r.id} />);
    screen.getByRole('button', { name: /Workload/ }).focus();
    await user.keyboard('{Enter}');
    expect(bodyNames()).toEqual(['db-orders', 'files-hr', 'vm-prod-042']);
  });

  it('selects rows and supports select-all with an indeterminate state', async () => {
    const user = userEvent.setup();
    const onSel = vi.fn();
    render(
      <DataTable
        caption="Backup jobs"
        columns={columns}
        rows={jobs}
        getRowId={(r) => r.id}
        selectable
        onSelectionChange={onSel}
      />,
    );
    const all = screen.getByRole('checkbox', { name: 'Select all rows' });
    await user.click(screen.getByRole('checkbox', { name: 'Select row j2' }));
    expect(onSel).toHaveBeenLastCalledWith(['j2']);
    expect(all).toHaveAttribute('aria-checked', 'mixed');
    await user.click(all);
    expect(onSel).toHaveBeenLastCalledWith(expect.arrayContaining(['j1', 'j2', 'j3']));
    expect(all).toHaveAttribute('aria-checked', 'true');
    await user.click(all);
    expect(onSel).toHaveBeenLastCalledWith([]);
  });

  it('makes a fixed-height table a focusable, named region', () => {
    render(
      <DataTable caption="Backup jobs" columns={columns} rows={jobs} getRowId={(r) => r.id} maxHeight={200} />,
    );
    const region = screen.getByRole('region', { name: 'Backup jobs' });
    expect(region).toHaveAttribute('tabindex', '0');
  });

  it('shows the empty state and loading skeleton', () => {
    const { rerender } = render(
      <DataTable
        caption="Backup jobs"
        columns={columns}
        rows={[]}
        getRowId={(r) => r.id}
        emptyState={<span>No jobs yet</span>}
      />,
    );
    expect(screen.getByText('No jobs yet')).toBeInTheDocument();
    rerender(<DataTable caption="Backup jobs" columns={columns} rows={[]} getRowId={(r) => r.id} loading />);
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true');
  });

  it('has no axe violations with selection and sticky header', async () => {
    const { container } = render(
      <DataTable
        caption="Backup jobs"
        columns={columns}
        rows={jobs}
        getRowId={(r) => r.id}
        selectable
        defaultSelectedIds={['j1']}
        maxHeight={240}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
