import type { Meta, StoryObj } from '@storybook/react';
import {
  Button,
  CommandPalette,
  Kbd,
  useCommandPaletteShortcut,
  useToast,
  type Command,
} from '@prism-ui/react';
import { useState } from 'react';
import { ClockIcon, DatabaseIcon, GearIcon, PlayIcon, RefreshIcon, SearchIcon, ShieldIcon } from './icons';

const meta = {
  title: 'Navigation/CommandPalette',
  component: CommandPalette,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A keyboard launcher. Type to filter (labels and hidden keywords), ArrowUp/ArrowDown to move, Enter to run, Escape to close. `useCommandPaletteShortcut` binds Ctrl/⌘+K.',
      },
      story: { inline: false, iframeHeight: 520 },
    },
  },
} satisfies Meta<typeof CommandPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ startOpen = false }: { startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const { toast } = useToast();
  useCommandPaletteShortcut(setOpen);
  const say = (title: string) => () => toast({ title });

  const commands: Command[] = [
    { id: 'jobs', group: 'Go to', label: 'Jobs', icon: <ClockIcon />, shortcut: ['G', 'J'], onSelect: say('Opened Jobs') },
    { id: 'policies', group: 'Go to', label: 'Policies', icon: <ShieldIcon />, shortcut: ['G', 'P'], onSelect: say('Opened Policies') },
    { id: 'workloads', group: 'Go to', label: 'Workloads', icon: <DatabaseIcon />, keywords: ['vm', 'database', 'assets'], onSelect: say('Opened Workloads') },
    { id: 'settings', group: 'Go to', label: 'Settings', icon: <GearIcon />, onSelect: say('Opened Settings') },
    { id: 'backup', group: 'Actions', label: 'Start a backup now', icon: <PlayIcon />, keywords: ['snapshot', 'run'], onSelect: say('Backup queued') },
    { id: 'restore', group: 'Actions', label: 'Restore a workload', icon: <RefreshIcon />, keywords: ['recover', 'rollback'], onSelect: say('Restore wizard opened') },
    { id: 'search', group: 'Actions', label: 'Search snapshots by file name', icon: <SearchIcon />, keywords: ['find'], onSelect: say('Search opened') },
    { id: 'legacy', group: 'Actions', label: 'Export to tape', disabled: true, onSelect: () => {} },
  ];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button onClick={() => setOpen(true)}>Open command palette</Button>
      <span style={{ color: 'var(--text-faint)', fontSize: 12 }}>
        or press <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </span>
      <CommandPalette open={open} onOpenChange={setOpen} commands={commands} />
    </div>
  );
}

export const Default: Story = {
  args: { open: false, onOpenChange: () => {}, commands: [] },
  render: () => <Demo />,
};

export const Open: Story = {
  args: { open: true, onOpenChange: () => {}, commands: [] },
  render: () => <Demo startOpen />,
};
