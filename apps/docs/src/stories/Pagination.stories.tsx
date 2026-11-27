import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from '@prism-ui/react';
import { useState } from 'react';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  args: { page: 4, pageCount: 20, onPageChange: () => {} },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [page, setPage] = useState(args.page);
    const per = 25;
    const total = args.pageCount * per - 7;
    const from = (page - 1) * per + 1;
    const to = Math.min(page * per, total);
    return (
      <div style={{ width: 640 }}>
        <Pagination
          {...args}
          page={page}
          onPageChange={setPage}
          summary={`${from}–${to} of ${total.toLocaleString()}`}
        />
      </div>
    );
  },
};

export const FewPages: Story = { args: { page: 2, pageCount: 4 } };

export const FirstPage: Story = { args: { page: 1, pageCount: 48 } };

export const LastPage: Story = { args: { page: 48, pageCount: 48 } };

export const WideSiblings: Story = { args: { page: 24, pageCount: 48, siblings: 2 } };
