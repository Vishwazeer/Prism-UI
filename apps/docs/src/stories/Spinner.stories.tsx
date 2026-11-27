import type { Meta, StoryObj } from '@storybook/react';
import { Button, Spinner } from '@prism-ui/react';

const meta = {
  title: 'Feedback/Spinner',
  component: Spinner,
  args: { size: 'md', label: 'Loading jobs' },
  parameters: {
    docs: {
      description: {
        component:
          'For short waits inside a control. For panels and pages use `Skeleton`. The label is announced through `role="status"`; pass an empty label when the parent already announces it.',
      },
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center', color: 'var(--text-muted)' }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <span style={{ color: 'var(--accent)' }}>
        <Spinner size="lg" label="Syncing" />
      </span>
    </div>
  ),
};

export const InButton: Story = {
  name: 'Inside a button',
  render: () => (
    <Button variant="primary" loading>
      Starting restore
    </Button>
  ),
};
