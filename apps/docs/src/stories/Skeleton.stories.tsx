import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@prism-ui/react';

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  args: { width: 240 },
  parameters: {
    docs: {
      description: {
        component:
          'Holds the exact space of loading content so nothing jumps when it arrives. Hidden from assistive tech: put `aria-busy` on the loading container.',
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 320 }}>
      <Skeleton shape="text" width="60%" />
      <Skeleton shape="rect" height={80} />
      <Skeleton shape="circle" width={40} />
    </div>
  ),
};

export const Paragraph: Story = { args: { lines: 4, width: undefined }, decorators: [(S) => <div style={{ width: 360 }}><S /></div>] };

export const CardLoading: Story = {
  name: 'Card while loading',
  render: () => (
    <div
      aria-busy="true"
      aria-label="Loading workload"
      style={{
        width: 340,
        padding: 20,
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-raised)',
        display: 'grid',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton shape="circle" width={32} />
        <div style={{ flex: 1 }}>
          <Skeleton width="55%" />
          <Skeleton width="35%" />
        </div>
      </div>
      <Skeleton shape="rect" height={72} />
      <Skeleton lines={2} />
    </div>
  ),
};
