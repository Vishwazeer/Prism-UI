import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox, type CheckedState } from '@prism-ui/react';
import { useState } from 'react';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  args: { label: 'Encrypt snapshots at rest' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" checked="indeterminate" />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
    </div>
  ),
};

export const WithDescription: Story = {
  args: {
    label: 'Notify workload owners',
    description: 'Owners get an email when a backup fails twice in a row.',
    defaultChecked: true,
  },
};

export const SelectAll: Story = {
  name: 'Select all (indeterminate)',
  render: () => {
    const items = ['vm-prod-042', 'orders-postgres', 'hr-files'];
    const [picked, setPicked] = useState<string[]>(['orders-postgres']);
    const all: CheckedState =
      picked.length === 0 ? false : picked.length === items.length ? true : 'indeterminate';
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Checkbox
          label="All workloads"
          checked={all}
          onCheckedChange={() => setPicked(all === true ? [] : items)}
        />
        <div style={{ display: 'grid', gap: 10, paddingLeft: 28 }}>
          {items.map((i) => (
            <Checkbox
              key={i}
              label={i}
              checked={picked.includes(i)}
              onCheckedChange={(c) => setPicked((p) => (c ? [...p, i] : p.filter((x) => x !== i)))}
            />
          ))}
        </div>
      </div>
    );
  },
};
