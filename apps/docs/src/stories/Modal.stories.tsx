import type { Meta, StoryObj } from '@storybook/react';
import { Button, Input, Modal, ModalClose, useToast } from '@prism-ui/react';
import { useState } from 'react';

const meta = {
  title: 'Overlays/Modal',
  component: Modal,
  args: { title: 'Delete snapshot?' },
  parameters: {
    docs: {
      description: {
        component:
          'Blocks the page for one short decision or task. Focus is trapped inside, Escape closes, and focus returns to the trigger.',
      },
      story: { inline: false, iframeHeight: 420 },
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Confirm: Story = {
  name: 'Destructive confirm',
  render: () => (
    <Modal
      size="sm"
      trigger={<Button variant="danger">Delete snapshot</Button>}
      title="Delete snapshot?"
      description="The 09:00 copy of vm-prod-042 is removed from all regions. This cannot be undone."
      footer={
        <>
          <ModalClose asChild>
            <Button variant="ghost">Keep snapshot</Button>
          </ModalClose>
          <ModalClose asChild>
            <Button variant="danger">Delete snapshot</Button>
          </ModalClose>
        </>
      }
    />
  ),
};

export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('Gold tier');
    const { toast } = useToast();
    return (
      <Modal
        open={open}
        onOpenChange={setOpen}
        trigger={<Button>Rename policy</Button>}
        title="Rename policy"
        description="The new name shows in reports and alerts."
        footer={
          <>
            <ModalClose asChild>
              <Button variant="ghost">Cancel</Button>
            </ModalClose>
            <Button
              variant="primary"
              disabled={!name.trim()}
              onClick={() => {
                setOpen(false);
                toast({ title: 'Policy renamed', description: name, tone: 'success' });
              }}
            >
              Save name
            </Button>
          </>
        }
      >
        <Input
          label="Policy name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={name.trim() ? undefined : 'Enter a name.'}
          autoFocus
        />
      </Modal>
    );
  },
};

export const Large: Story = {
  render: () => (
    <Modal
      size="lg"
      trigger={<Button>View restore plan</Button>}
      title="Restore plan for orders-postgres"
      description="Review the steps before the restore starts."
      footer={
        <>
          <ModalClose asChild>
            <Button variant="ghost">Close</Button>
          </ModalClose>
          <Button variant="primary">Start restore</Button>
        </>
      }
    >
      <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--text-muted)', display: 'grid', gap: 8 }}>
        <li>Isolate the target host from the network.</li>
        <li>Mount the 03:42 UTC snapshot read-only and scan it for known indicators.</li>
        <li>Restore to a new volume in eu-west-1.</li>
        <li>Switch traffic once health checks pass for ten minutes.</li>
      </ol>
    </Modal>
  ),
};
