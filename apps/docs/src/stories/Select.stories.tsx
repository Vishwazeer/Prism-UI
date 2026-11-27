import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '@prism-ui/react';
import { useState } from 'react';

const frequency = [
  { value: '15m', label: 'Every 15 minutes' },
  { value: '1h', label: 'Hourly' },
  { value: '1d', label: 'Daily' },
  { value: '1w', label: 'Weekly' },
  { value: 'cont', label: 'Continuous (enterprise)', disabled: true },
];

const meta = {
  title: 'Forms/Select',
  component: Select,
  args: { label: 'Backup frequency', options: frequency, placeholder: 'Choose a frequency' },
  decorators: [(S) => <div style={{ width: 300, minHeight: 280 }}><S /></div>],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'For short, known lists. Arrow keys, typeahead, Home/End and Escape work out of the box. Use `Combobox` when the list is long or needs search.',
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithValue: Story = { args: { defaultValue: '1h', hint: 'Applies to every workload in the policy.' } };

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState('1d');
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Select {...args} value={value} onValueChange={setValue} />
        <code style={{ color: 'var(--text-muted)', fontSize: 12 }}>value: {value}</code>
      </div>
    );
  },
};

export const WithError: Story = { args: { error: 'Pick how often copies are taken.' } };

export const Disabled: Story = { args: { disabled: true, defaultValue: '1w' } };
