import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '@prism-ui/react';

const meta = {
  title: 'Forms/Textarea',
  component: Textarea,
  args: {
    label: 'Reason for restore',
    placeholder: 'What happened and which copy you are restoring from',
    hint: 'Saved to the audit log with your name.',
  },
  decorators: [(S) => <div style={{ width: 420 }}><S /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithCounter: Story = { args: { maxLength: 280, showCount: true } };

export const WithError: Story = { args: { error: 'Add a reason so the audit log is complete.' } };

export const Fixed: Story = { name: 'Not resizable', args: { resizable: false, rows: 3 } };

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Restored from the 09:00 snapshot after the failed deploy.' },
};
