import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe';
import { Checkbox } from '../Checkbox/Checkbox';
import { Combobox } from '../Combobox/Combobox';
import { Input } from '../Input/Input';
import { RadioGroup } from '../RadioGroup/RadioGroup';
import { Select } from '../Select/Select';
import { Switch } from '../Switch/Switch';
import { Textarea } from '../Textarea/Textarea';

const regions = [
  { value: 'use1', label: 'US East', meta: 'us-east-1' },
  { value: 'euw1', label: 'EU West', meta: 'eu-west-1' },
  { value: 'aps1', label: 'Asia Pacific', meta: 'ap-south-1' },
  { value: 'old', label: 'Legacy DC', disabled: true },
];

describe('Input', () => {
  it('ties label, hint and error to the control', () => {
    render(<Input label="Cluster name" hint="Lowercase, no spaces" error="Name is taken" />);
    const input = screen.getByLabelText('Cluster name');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Name is taken');
    expect(screen.getByRole('alert')).toHaveTextContent('Name is taken');
  });

  it('accepts typing', async () => {
    const user = userEvent.setup();
    render(<Input label="Search" />);
    await user.type(screen.getByLabelText('Search'), 'vm-042');
    expect(screen.getByLabelText('Search')).toHaveValue('vm-042');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <Input label="Name" hint="Shown on reports" />
        <Input label="Retention" error="Must be at least 7 days" trailing="days" />
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Textarea', () => {
  it('counts characters when showCount is set', async () => {
    const user = userEvent.setup();
    render(<Textarea label="Note" maxLength={40} showCount />);
    await user.type(screen.getByLabelText('Note'), 'hello');
    expect(screen.getByText('5/40')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Textarea label="Reason" hint="Kept in the audit log" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Checkbox', () => {
  it('toggles with Space and reports the new state', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Checkbox label="Encrypt snapshots" onCheckedChange={onChange} />);
    const box = screen.getByRole('checkbox', { name: 'Encrypt snapshots' });
    box.focus();
    await user.keyboard(' ');
    expect(onChange).toHaveBeenCalledWith(true);
    expect(box).toHaveAttribute('aria-checked', 'true');
  });

  it('exposes the indeterminate state as aria-checked="mixed"', () => {
    render(<Checkbox aria-label="Select all" checked="indeterminate" />);
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'mixed');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <Checkbox label="Notify owners" description="Emails go to the workload owner" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Switch', () => {
  it('toggles with Space and Enter', async () => {
    const user = userEvent.setup();
    render(<Switch label="Immutable copies" />);
    const sw = screen.getByRole('switch', { name: 'Immutable copies' });
    sw.focus();
    await user.keyboard(' ');
    expect(sw).toHaveAttribute('aria-checked', 'true');
    await user.keyboard('{Enter}');
    expect(sw).toHaveAttribute('aria-checked', 'false');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Switch label="Auto-retry" description="Up to three times" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('RadioGroup', () => {
  const options = [
    { value: 'hourly', label: 'Hourly' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
  ];

  it('is a labelled radiogroup and arrow keys move the selection', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <RadioGroup label="Frequency" options={options} defaultValue="hourly" onValueChange={onChange} />,
    );
    expect(screen.getByRole('radiogroup', { name: 'Frequency' })).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Hourly' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Daily' })).toHaveFocus();
    // Radix selects on arrow focus in browsers; Space selects explicitly everywhere.
    await user.keyboard(' ');
    expect(onChange).toHaveBeenLastCalledWith('daily');
    expect(screen.getByRole('radio', { name: 'Daily' })).toBeChecked();
  });

  it('has no axe violations', async () => {
    const { container } = render(<RadioGroup label="Frequency" options={options} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Select', () => {
  it('opens from the keyboard and selects an option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Select label="Region" options={regions} onValueChange={onChange} />);
    const trigger = screen.getByRole('combobox', { name: 'Region' });
    trigger.focus();
    await user.keyboard('{Enter}');
    const option = await screen.findByRole('option', { name: 'EU West' });
    await user.click(option);
    expect(onChange).toHaveBeenCalledWith('euw1');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Select label="Region" options={regions} hint="Where copies live" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Combobox', () => {
  function Controlled() {
    const [value, setValue] = useState<string | null>(null);
    return (
      <>
        <Combobox label="Region" options={regions} value={value} onValueChange={setValue} />
        <output data-testid="value">{value ?? 'none'}</output>
      </>
    );
  }

  it('filters as you type and picks with Enter', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole('combobox', { name: 'Region' });
    await user.type(input, 'eu');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    expect(screen.getByTestId('value')).toHaveTextContent('euw1');
    expect(input).toHaveValue('EU West');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('moves the active option with arrows, skipping disabled ones', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole('combobox');
    input.focus();
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    const active = input.getAttribute('aria-activedescendant');
    expect(active).toBeTruthy();
    expect(document.getElementById(active!)).not.toHaveAttribute('aria-disabled');
  });

  it('closes on Escape, then clears on a second Escape', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'asia');
    await user.keyboard('{Enter}');
    expect(screen.getByTestId('value')).toHaveTextContent('aps1');
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Escape}');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard('{Escape}');
    expect(screen.getByTestId('value')).toHaveTextContent('none');
  });

  it('shows the empty message', async () => {
    const user = userEvent.setup();
    render(<Combobox label="Region" options={regions} emptyMessage="No region matches" />);
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.getByText('No region matches')).toBeInTheDocument();
  });

  it('has no axe violations while open', async () => {
    const user = userEvent.setup();
    const { container } = render(<Combobox label="Region" options={regions} />);
    await user.click(screen.getByRole('combobox'));
    expect(await axe(container)).toHaveNoViolations();
  });
});
