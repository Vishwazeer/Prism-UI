import type { Meta, StoryObj } from '@storybook/react';
import { Button, ToastProvider, useToast } from '@prism-ui/react';

const meta = {
  title: 'Overlays/Toast',
  component: ToastProvider,
  parameters: {
    docs: {
      description: {
        component:
          'Mount `ToastProvider` once; call `useToast().toast({...})` anywhere below it. Toasts announce politely (errors assertively), pause on hover and focus, can be swiped away, and F8 jumps to them.',
      },
      story: { inline: false, iframeHeight: 360 },
    },
  },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function Triggers() {
  const { toast } = useToast();
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Button onClick={() => toast({ title: 'Backup finished', description: 'orders-postgres, 1.24 TB in 14 min', tone: 'success' })}>
        Success
      </Button>
      <Button onClick={() => toast({ title: 'Copy is running late', description: 'hr-files is 3 h behind its window', tone: 'warning' })}>
        Warning
      </Button>
      <Button
        onClick={() =>
          toast({
            title: 'Backup failed',
            description: 'billing-api-vm: the agent stopped responding',
            tone: 'danger',
            action: { label: 'Retry', altText: 'Retry from the Jobs page', onClick: () => toast({ title: 'Retry queued', tone: 'info' }) },
          })
        }
      >
        Error with action
      </Button>
      <Button onClick={() => toast({ title: 'Settings saved' })}>Neutral</Button>
    </div>
  );
}

export const Tones: Story = {
  args: { children: null },
  render: () => <Triggers />,
};
