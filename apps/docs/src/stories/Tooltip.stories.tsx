import type { Meta, StoryObj } from '@storybook/react';
import { Button, IconButton, Tooltip } from '@prism-ui/react';
import { RefreshIcon } from './icons';

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  args: {
    content: 'Refresh data',
    children: <IconButton label="Refresh" icon={<RefreshIcon />} variant="secondary" />,
  },
  argTypes: { children: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          'Shows on hover after a short delay and on keyboard focus at once; Escape hides it. Short phrases only, never interactive content.',
      },
    },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithShortcut: Story = { args: { content: 'Search', shortcut: '⌘K' } };

export const Sides: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, padding: 48 }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side} content={`Placed ${side}`} side={side}>
          <Button size="sm">{side}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const AlwaysOpen: Story = { args: { open: true, content: 'Last copy 12 min ago' } };
