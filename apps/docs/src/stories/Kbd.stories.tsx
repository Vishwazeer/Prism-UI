import type { Meta, StoryObj } from '@storybook/react';
import { Kbd } from '@prism-ui/react';

const meta = {
  title: 'Display/Kbd',
  component: Kbd,
  args: { children: 'K' },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};

export const Combos: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10, color: 'var(--text-muted)', fontSize: 13 }}>
      <span>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd> open commands
      </span>
      <span>
        <Kbd>G</Kbd> then <Kbd>J</Kbd> go to Jobs
      </span>
      <span>
        <Kbd>Esc</Kbd> close
      </span>
    </div>
  ),
};
