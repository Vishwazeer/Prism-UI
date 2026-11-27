import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';

describe('Button', () => {
  it('renders a non-submitting button and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save policy</Button>);
    const btn = screen.getByRole('button', { name: 'Save policy' });
    expect(btn).toHaveAttribute('type', 'button');
    expect(ref.current).toBe(btn);
  });

  it('activates with Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Run backup</Button>);
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('stays focusable but inert while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Restore
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Restore' });
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as a link with asChild', () => {
    render(
      <Button asChild variant="primary">
        <a href="/jobs">Open jobs</a>
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Open jobs' });
    expect(link).toHaveAttribute('data-variant', 'primary');
    expect(link).not.toHaveAttribute('type');
  });

  it('has no axe violations across variants', async () => {
    const { container } = render(
      <div>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Delete</Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('IconButton', () => {
  it('uses the label as its accessible name', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<IconButton label="Close panel" icon={<svg />} onClick={onClick} />);
    await user.click(screen.getByRole('button', { name: 'Close panel' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<IconButton label="Refresh" icon={<svg />} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
