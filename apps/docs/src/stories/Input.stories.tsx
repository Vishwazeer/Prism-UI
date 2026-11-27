import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@prism-ui/react';
import { SearchIcon } from './icons';

const meta = {
  title: 'Forms/Input',
  component: Input,
  args: { label: 'Cluster name', placeholder: 'prod-east', hint: 'Lowercase letters, digits and dashes.' },
  argTypes: { leading: { control: false }, trailing: { control: false } },
  decorators: [(S) => <div style={{ width: 340 }}><S /></div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithError: Story = {
  args: { defaultValue: 'Prod East', error: 'Use lowercase letters, digits and dashes only.' },
};

export const Required: Story = { args: { required: true, hint: undefined } };

export const Adornments: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <Input label="Search workloads" hideLabel placeholder="Search workloads" leading={<SearchIcon />} />
      <Input label="Retention" type="number" defaultValue={30} trailing="days" />
      <Input label="Quota" defaultValue="2.5" trailing="TB" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <Input label="Small" size="sm" placeholder="28px" />
      <Input label="Medium" size="md" placeholder="36px" />
      <Input label="Large" size="lg" placeholder="44px" />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true, defaultValue: 'prod-east' } };
