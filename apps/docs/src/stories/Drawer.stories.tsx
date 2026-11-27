import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Button, Drawer, DrawerClose, Select, Switch } from '@prism-ui/react';
import type { ReactNode } from 'react';
import { ago, formatGb, statusLabel, statusTone, workloads } from '../fixtures';

const meta = {
  title: 'Overlays/Drawer',
  component: Drawer,
  args: { title: 'vm-prod-042' },
  parameters: {
    docs: {
      description: {
        component:
          'A side panel for details and longer forms that keep the page in view. Same focus rules as Modal.',
      },
      story: { inline: false, iframeHeight: 560 },
    },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

const w = workloads[1]!;

const row = (k: string, v: ReactNode) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '120px 1fr',
      padding: '10px 0',
      borderBottom: '1px solid var(--border)',
      fontSize: 13,
    }}
  >
    <span style={{ color: 'var(--text-faint)' }}>{k}</span>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{v}</span>
  </div>
);

export const Detail: Story = {
  name: 'Row detail',
  render: () => (
    <Drawer
      trigger={<Button>Inspect {w.name}</Button>}
      title={w.name}
      description={`${w.kind} in ${w.region}`}
      footer={
        <>
          <DrawerClose asChild>
            <Button variant="ghost">Close</Button>
          </DrawerClose>
          <Button variant="primary">Restore</Button>
        </>
      }
    >
      {row('Id', w.id)}
      {row('Size', formatGb(w.sizeGb))}
      {row('Last copy', ago(w.lastBackup))}
      {row(
        'Status',
        <Badge tone={statusTone[w.status]} dot>
          {statusLabel[w.status]}
        </Badge>,
      )}
      {row('Policy', 'Gold tier, hourly')}
    </Drawer>
  ),
};

export const Settings: Story = {
  name: 'Form, from the left',
  render: () => (
    <Drawer
      side="left"
      size="sm"
      trigger={<Button>Edit policy</Button>}
      title="Gold tier"
      footer={
        <>
          <DrawerClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DrawerClose>
          <Button variant="primary">Save policy</Button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 20 }}>
        <Select
          label="Frequency"
          defaultValue="1h"
          options={[
            { value: '15m', label: 'Every 15 minutes' },
            { value: '1h', label: 'Hourly' },
            { value: '1d', label: 'Daily' },
          ]}
        />
        <Switch label="Immutable copies" description="Locked until retention ends." defaultChecked />
        <Switch label="Replicate to a second region" />
      </div>
    </Drawer>
  ),
};
