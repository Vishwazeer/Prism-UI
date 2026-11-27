import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from '@prism-ui/react';

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  args: {
    items: [
      { label: 'Clusters', href: '#clusters' },
      { label: 'prod-east', href: '#prod-east' },
      { label: 'vm-prod-042', href: '#vm' },
      { label: 'Snapshots' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Short: Story = { args: { items: [{ label: 'Policies', href: '#p' }, { label: 'Gold tier' }] } };

export const CustomLink: Story = {
  name: 'With a router link',
  args: {
    renderLink: (item, className) => (
      <a className={className} href={item.href} data-router-link="">
        {item.label}
      </a>
    ),
  },
};
