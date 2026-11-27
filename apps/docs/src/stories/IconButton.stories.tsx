import type { Meta, StoryObj } from '@storybook/react';
import { IconButton, Tooltip } from '@prism-ui/react';
import { DotsIcon, GearIcon, RefreshIcon, TrashIcon } from './icons';

const meta = {
  title: 'Actions/IconButton',
  component: IconButton,
  args: { label: 'Refresh', icon: <RefreshIcon />, variant: 'ghost', size: 'md' },
  argTypes: { icon: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          '`label` is required and becomes the accessible name. Pair with `Tooltip` so sighted users get the same words.',
      },
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <IconButton label="More actions" icon={<DotsIcon />} variant="ghost" />
      <IconButton label="Settings" icon={<GearIcon />} variant="secondary" />
      <IconButton label="Refresh" icon={<RefreshIcon />} variant="primary" />
      <IconButton label="Delete" icon={<TrashIcon />} disabled />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <IconButton size="sm" label="Refresh" icon={<RefreshIcon />} variant="secondary" />
      <IconButton size="md" label="Refresh" icon={<RefreshIcon />} variant="secondary" />
      <IconButton size="lg" label="Refresh" icon={<RefreshIcon />} variant="secondary" />
    </div>
  ),
};

export const Toolbar: Story = {
  name: 'In a toolbar with tooltips',
  render: () => (
    <div style={{ display: 'flex', gap: 2, padding: 4, border: '1px solid var(--border)', borderRadius: 8 }}>
      <Tooltip content="Refresh" shortcut="R">
        <IconButton label="Refresh" icon={<RefreshIcon />} />
      </Tooltip>
      <Tooltip content="Settings">
        <IconButton label="Settings" icon={<GearIcon />} />
      </Tooltip>
      <Tooltip content="More actions">
        <IconButton label="More actions" icon={<DotsIcon />} />
      </Tooltip>
    </div>
  ),
};
