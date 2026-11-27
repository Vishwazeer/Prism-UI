import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe';
import { Button } from '../Button/Button';
import { CommandPalette, scoreCommand, type Command } from '../CommandPalette/CommandPalette';
import { Drawer } from '../Drawer/Drawer';
import { Modal, ModalClose } from '../Modal/Modal';
import { ToastProvider, useToast } from '../Toast/Toast';
import { Tooltip } from '../Tooltip/Tooltip';

describe('Modal', () => {
  it('opens from its trigger, traps focus, closes on Escape and restores focus', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        trigger={<Button>Delete snapshot</Button>}
        title="Delete snapshot?"
        description="This removes the copy from all regions."
        footer={
          <>
            <ModalClose asChild>
              <Button>Cancel</Button>
            </ModalClose>
            <Button variant="danger">Delete</Button>
          </>
        }
      />,
    );
    const trigger = screen.getByRole('button', { name: 'Delete snapshot' });
    await user.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Delete snapshot?' });
    expect(dialog).toHaveAccessibleDescription('This removes the copy from all regions.');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('has no axe violations when open', async () => {
    render(<Modal open title="Rename policy" description="Names show in reports." />);
    const dialog = await screen.findByRole('dialog');
    expect(await axe(dialog)).toHaveNoViolations();
  });
});

describe('Drawer', () => {
  it('renders a named dialog with a close button', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="vm-prod-042">
        Details
      </Drawer>,
    );
    expect(await screen.findByRole('dialog', { name: 'vm-prod-042' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('has no axe violations', async () => {
    render(
      <Drawer open title="Job detail" description="Started 09:42">
        Body
      </Drawer>,
    );
    expect(await axe(await screen.findByRole('dialog'))).toHaveNoViolations();
  });
});

describe('Toast', () => {
  function Trigger() {
    const { toast } = useToast();
    return (
      <Button onClick={() => toast({ title: 'Backup finished', description: '1.2 TB in 14 min', tone: 'success' })}>
        Notify
      </Button>
    );
  }

  it('shows a toast in a labelled region', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Notify' }));
    expect(await screen.findByText('Backup finished')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Notifications/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    await waitFor(() => expect(screen.queryByText('Backup finished')).not.toBeInTheDocument());
  });

  it('throws a clear error outside the provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});

describe('Tooltip', () => {
  it('shows on keyboard focus and hides on Escape', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Refresh data" delay={0}>
        <button type="button" aria-label="Refresh">
          R
        </button>
      </Tooltip>,
    );
    await user.tab();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Refresh data');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  });
});

describe('CommandPalette', () => {
  const run = vi.fn();
  const commands: Command[] = [
    { id: 'jobs', label: 'Go to jobs', group: 'Navigate', onSelect: () => run('jobs') },
    { id: 'policies', label: 'Go to policies', group: 'Navigate', onSelect: () => run('policies') },
    {
      id: 'backup',
      label: 'Start backup',
      group: 'Actions',
      keywords: ['snapshot'],
      onSelect: () => run('backup'),
    },
    { id: 'theme', label: 'Toggle theme', group: 'Actions', onSelect: () => run('theme') },
  ];

  function Harness() {
    const [open, setOpen] = useState(true);
    return <CommandPalette open={open} onOpenChange={setOpen} commands={commands} />;
  }

  it('scores label prefix above keyword matches', () => {
    expect(scoreCommand(commands[2]!, 'start')).toBe(3);
    expect(scoreCommand(commands[2]!, 'snapshot')).toBe(1);
    expect(scoreCommand(commands[2]!, 'restore')).toBe(0);
  });

  it('filters, moves with arrows and runs with Enter', async () => {
    run.mockClear();
    const user = userEvent.setup();
    render(<Harness />);
    const input = await screen.findByRole('combobox', { name: 'Command palette' });
    expect(input).toHaveFocus();
    expect(screen.getAllByRole('option')).toHaveLength(4);
    await user.keyboard('go to');
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(run).toHaveBeenCalledWith('policies');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('finds commands by keyword and groups options', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await screen.findByRole('dialog');
    expect(screen.getByRole('group', { name: 'Navigate' })).toBeInTheDocument();
    await user.keyboard('snapshot');
    expect(screen.getByRole('option', { name: 'Start backup' })).toHaveAttribute('aria-selected', 'true');
  });

  it('has no axe violations', async () => {
    render(<Harness />);
    const dialog = await screen.findByRole('dialog');
    await act(async () => {});
    expect(await axe(dialog)).toHaveNoViolations();
  });
});
