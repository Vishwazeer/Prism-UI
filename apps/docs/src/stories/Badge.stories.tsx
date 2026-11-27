import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@prism-ui/react';

const meta = {
  title: 'Display/Badge',
  component: Badge,
  args: { children: 'Protected', tone: 'success', dot: true },
  parameters: {
    docs: {
      description: {
        component:
          'A status or category label set in mono. Tone carries meaning, so the text must say the same thing on its own.',
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const tones = [
  ['neutral', 'Paused'],
  ['accent', 'New'],
  ['success', 'Protected'],
  ['info', 'Running'],
  ['warning', 'Degraded'],
  ['danger', 'Failed'],
] as const;

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        {tones.map(([t, l]) => (
          <Badge key={t} tone={t}>
            {l}
          </Badge>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {tones.map(([t, l]) => (
          <Badge key={t} tone={t} dot>
            {l}
          </Badge>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {tones.map(([t, l]) => (
          <Badge key={t} tone={t} dot appearance="outline">
            {l}
          </Badge>
        ))}
      </div>
    </div>
  ),
};
