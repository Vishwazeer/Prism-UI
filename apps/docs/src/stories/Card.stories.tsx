import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, IconButton } from '@prism-ui/react';
import { DotsIcon } from './icons';

const meta = {
  title: 'Display/Card',
  component: Card,
  subcomponents: { CardHeader, CardBody, CardFooter },
  parameters: {
    docs: {
      description: {
        component:
          'A bordered surface for one subject. `interactive` lifts 2px on hover and is only for cards that are themselves a link (use `asChild`).',
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const stat = (n: string, unit: string) => (
  <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 28, letterSpacing: '-0.02em' }}>
    {n}
    <span style={{ fontSize: 13, color: 'var(--text-faint)', marginLeft: 6 }}>{unit}</span>
  </p>
);

export const Default: Story = {
  render: () => (
    <Card style={{ width: 360 }}>
      <CardHeader
        title="Protected workloads"
        description="Across 5 regions"
        actions={<IconButton size="sm" label="More actions" icon={<DotsIcon />} />}
      />
      <CardBody>{stat('1,204', 'of 1,231')}</CardBody>
      <CardFooter>
        <Button size="sm" variant="ghost">
          View gaps
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive: Story = {
  name: 'Interactive (link)',
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      {[
        ['Gold tier', 'Hourly, 90 days', '412'],
        ['Silver tier', 'Daily, 30 days', '688'],
      ].map(([t, d, n]) => (
        <Card key={t} interactive asChild style={{ width: 240 }}>
          <a href={`#${t}`}>
            <CardHeader title={t} description={d} actions={<Badge tone="success">Active</Badge>} />
            <CardBody>{stat(n!, 'workloads')}</CardBody>
          </a>
        </Card>
      ))}
    </div>
  ),
};

export const Sunken: Story = {
  render: () => (
    <Card surface="sunken" padding="sm" style={{ width: 360 }}>
      <CardBody style={{ color: 'var(--text-muted)', fontSize: 13 }}>
        Sunken cards group content inside another surface, like settings within a drawer.
      </CardBody>
    </Card>
  ),
};
