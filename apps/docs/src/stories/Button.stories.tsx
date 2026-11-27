import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@prism-ui/react';
import { ArrowRightIcon, PlayIcon, TrashIcon } from './icons';

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Run backup', variant: 'secondary', size: 'md' },
  argTypes: {
    leadingIcon: { control: false },
    trailingIcon: { control: false },
    asChild: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The main action control. One `primary` per view; `danger` only for destructive actions. Defaults to `type="button"` so it never submits a form by accident.',
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="primary">Run backup</Button>
      <Button variant="secondary">Edit policy</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete snapshot</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large, touch-safe</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button variant="primary" leadingIcon={<PlayIcon />}>
        Start restore
      </Button>
      <Button trailingIcon={<ArrowRightIcon />}>Open job</Button>
      <Button variant="danger" leadingIcon={<TrashIcon />}>
        Delete
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="primary" loading>
        Saving
      </Button>
      <Button loading>Checking</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
};

export const AsLink: Story = {
  name: 'As a link (asChild)',
  render: () => (
    <Button asChild variant="secondary" trailingIcon={<ArrowRightIcon />}>
      <a href="#jobs">View all jobs</a>
    </Button>
  ),
};

export const FullWidth: Story = {
  args: { fullWidth: true, variant: 'primary', children: 'Continue' },
  decorators: [(S) => <div style={{ width: 320 }}><S /></div>],
};
