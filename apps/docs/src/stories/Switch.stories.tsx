import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from '@prism-ui/react';

const meta = {
  title: 'Forms/Switch',
  component: Switch,
  args: { label: 'Immutable copies' },
  parameters: {
    docs: {
      description: {
        component: 'For settings that apply at once. Use `Checkbox` when the choice is saved later with a form.',
      },
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled" disabled />
      <Switch label="Disabled, on" disabled defaultChecked />
    </div>
  ),
};

export const SettingsList: Story = {
  name: 'Settings list (label first)',
  render: () => (
    <div style={{ width: 420, display: 'grid', gap: 0 }}>
      {[
        ['Immutable copies', 'Copies cannot be changed or deleted until retention ends.', true],
        ['Anomaly detection', 'Flags unusual change rates between snapshots.', true],
        ['Weekend window', 'Run full backups only on Saturday and Sunday.', false],
      ].map(([label, desc, on]) => (
        <div key={String(label)} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
          <Switch
            label={String(label)}
            description={String(desc)}
            defaultChecked={Boolean(on)}
            labelPosition="start"
          />
        </div>
      ))}
    </div>
  ),
};
