import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from '@prism-ui/react';
import { useState } from 'react';
import { regions, workloads } from '../fixtures';

const meta = {
  title: 'Forms/Combobox',
  component: Combobox,
  args: { label: 'Target region', options: regions, placeholder: 'Search regions' },
  decorators: [(S) => <div style={{ width: 340, minHeight: 320 }}><S /></div>],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A filterable list following the WAI-ARIA combobox pattern. ArrowDown opens and moves, Enter picks, Escape closes and then clears. Disabled options are skipped.',
      },
    },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Preselected: Story = { args: { defaultValue: 'eu-west-1' } };

export const ManyOptions: Story = {
  name: 'Searching many workloads',
  args: {
    label: 'Workload',
    placeholder: 'Type a name or id',
    options: workloads.map((w) => ({ value: w.id, label: w.name, meta: w.id })),
    hint: 'Matches names and ids.',
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string | null>('ap-south-1');
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Combobox {...args} value={value} onValueChange={setValue} />
        <code style={{ color: 'var(--text-muted)', fontSize: 12 }}>value: {value ?? 'null'}</code>
      </div>
    );
  },
};

export const WithError: Story = { args: { error: 'Choose where the copy is stored.' } };

export const Disabled: Story = { args: { disabled: true, defaultValue: 'us-east-1' } };
