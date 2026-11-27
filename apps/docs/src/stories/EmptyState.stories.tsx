import type { Meta, StoryObj } from '@storybook/react';
import { Button, EmptyState } from '@prism-ui/react';
import { SearchIcon, ShieldIcon } from './icons';

const meta = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  args: {
    icon: <ShieldIcon />,
    title: 'No policies yet',
    description: 'A policy sets how often workloads are copied and how long copies are kept.',
    action: <Button variant="primary">Create policy</Button>,
  },
  argTypes: { icon: { control: false }, action: { control: false } },
  decorators: [(S) => <div style={{ width: 560 }}><S /></div>],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstRun: Story = {};

export const NoResults: Story = {
  args: {
    icon: <SearchIcon />,
    title: 'No workloads match "billing-db"',
    description: 'Check the spelling or clear the region filter.',
    action: <Button>Clear filters</Button>,
  },
};

export const Compact: Story = {
  args: { size: 'compact', icon: undefined, title: 'No alerts in the last 24 hours', description: undefined, action: undefined },
};
