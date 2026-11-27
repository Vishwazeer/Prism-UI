import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe';
import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs';
import { Pagination, getPageRange } from '../Pagination/Pagination';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../Tabs/Tabs';

describe('Tabs', () => {
  const ui = (
    <Tabs defaultValue="jobs">
      <TabsList aria-label="Backups">
        <TabsTrigger value="jobs" count={12}>
          Jobs
        </TabsTrigger>
        <TabsTrigger value="policies">Policies</TabsTrigger>
        <TabsTrigger value="audit" disabled>
          Audit
        </TabsTrigger>
      </TabsList>
      <TabsContent value="jobs">Jobs panel</TabsContent>
      <TabsContent value="policies">Policies panel</TabsContent>
      <TabsContent value="audit">Audit panel</TabsContent>
    </Tabs>
  );

  it('moves between tabs with arrow keys and shows the matching panel', async () => {
    const user = userEvent.setup();
    render(ui);
    await user.tab();
    expect(screen.getByRole('tab', { name: /Jobs/ })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    const policies = screen.getByRole('tab', { name: 'Policies' });
    expect(policies).toHaveFocus();
    expect(policies).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Policies panel');
  });

  it('has no axe violations', async () => {
    const { container } = render(ui);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Breadcrumbs', () => {
  const items = [
    { label: 'Clusters', href: '/clusters' },
    { label: 'prod-east', href: '/clusters/prod-east' },
    { label: 'Snapshots' },
  ];

  it('marks the last item as the current page', () => {
    render(<Breadcrumbs items={items} />);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(nav).getAllByRole('link')).toHaveLength(2);
    expect(within(nav).getByText('Snapshots')).toHaveAttribute('aria-current', 'page');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Breadcrumbs items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Pagination', () => {
  it('computes page ranges with ellipses', () => {
    expect(getPageRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(getPageRange(1, 20)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 20]);
    expect(getPageRange(10, 20)).toEqual([1, 'ellipsis-start', 9, 10, 11, 'ellipsis-end', 20]);
    expect(getPageRange(20, 20)).toEqual([1, 'ellipsis-start', 16, 17, 18, 19, 20]);
  });

  it('marks the current page and navigates', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Pagination page={1} pageCount={20} onPageChange={onChange} summary="1–25 of 500" />);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onChange).toHaveBeenLastCalledWith(2);
    await user.click(screen.getByRole('button', { name: 'Page 20' }));
    expect(onChange).toHaveBeenLastCalledWith(20);
  });

  it('has no axe violations', async () => {
    const { container } = render(<Pagination page={4} pageCount={9} onPageChange={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
