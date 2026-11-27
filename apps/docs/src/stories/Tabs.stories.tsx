import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@prism-ui/react';
import type { ComponentType } from 'react';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent } as Record<string, ComponentType<any>>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Arrow keys move between tabs and activate them; Home and End jump to the ends; Tab moves into the panel.',
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const panel = (text: string) => <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>{text}</p>;

export const Line: Story = {
  render: () => (
    <Tabs defaultValue="jobs" style={{ width: 560 }}>
      <TabsList aria-label="Backups">
        <TabsTrigger value="jobs" count={128}>
          Jobs
        </TabsTrigger>
        <TabsTrigger value="policies" count={9}>
          Policies
        </TabsTrigger>
        <TabsTrigger value="alerts" count={3}>
          Alerts
        </TabsTrigger>
        <TabsTrigger value="audit" disabled>
          Audit log
        </TabsTrigger>
      </TabsList>
      <TabsContent value="jobs">{panel('128 jobs ran in the last 24 hours.')}</TabsContent>
      <TabsContent value="policies">{panel('9 policies cover 1,204 workloads.')}</TabsContent>
      <TabsContent value="alerts">{panel('3 alerts need a decision.')}</TabsContent>
      <TabsContent value="audit">{panel('Audit log')}</TabsContent>
    </Tabs>
  ),
};

export const Pill: Story = {
  name: 'Pill (segmented)',
  render: () => (
    <Tabs defaultValue="24h">
      <TabsList variant="pill" aria-label="Time range">
        <TabsTrigger value="1h">1h</TabsTrigger>
        <TabsTrigger value="24h">24h</TabsTrigger>
        <TabsTrigger value="7d">7d</TabsTrigger>
        <TabsTrigger value="30d">30d</TabsTrigger>
      </TabsList>
      <TabsContent value="1h">{panel('Last hour')}</TabsContent>
      <TabsContent value="24h">{panel('Last 24 hours')}</TabsContent>
      <TabsContent value="7d">{panel('Last 7 days')}</TabsContent>
      <TabsContent value="30d">{panel('Last 30 days')}</TabsContent>
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="general" orientation="vertical" style={{ gap: 32 }}>
      <TabsList aria-label="Settings" style={{ flexDirection: 'column', borderBottom: 0, gap: 0 }}>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="retention">Retention</TabsTrigger>
        <TabsTrigger value="alerts">Alerts</TabsTrigger>
      </TabsList>
      <TabsContent value="general" style={{ paddingTop: 10 }}>{panel('General settings')}</TabsContent>
      <TabsContent value="retention" style={{ paddingTop: 10 }}>{panel('Retention settings')}</TabsContent>
      <TabsContent value="alerts" style={{ paddingTop: 10 }}>{panel('Alert routing')}</TabsContent>
    </Tabs>
  ),
};
