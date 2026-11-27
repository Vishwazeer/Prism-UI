import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup } from '@prism-ui/react';

const options = [
  { value: 'latest', label: 'Latest clean copy', description: 'Newest snapshot with no anomaly flags.' },
  { value: 'point', label: 'Point in time', description: 'Pick an exact snapshot from the timeline.' },
  { value: 'file', label: 'Single files', description: 'Browse a snapshot and restore selected files.' },
  { value: 'export', label: 'Export to bucket', description: 'Available on enterprise plans.', disabled: true },
];

const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  args: { label: 'Restore from', options, defaultValue: 'latest' },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Horizontal: Story = {
  args: {
    label: 'Retention',
    orientation: 'horizontal',
    defaultValue: '30',
    options: [
      { value: '7', label: '7 days' },
      { value: '30', label: '30 days' },
      { value: '90', label: '90 days' },
      { value: '365', label: '1 year' },
    ],
  },
};

export const WithHint: Story = { args: { hint: 'You can change this before the restore starts.' } };

export const Disabled: Story = { args: { disabled: true } };
