import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import BBBHint from './component';
import { BBButton } from '../Button';

const meta = {
  title: 'BBBHint',
  component: BBBHint,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Main text content of the hint.',
    },
    title: {
      control: 'text',
      description: 'Optional title shown in the header; when set, label renders as a separate line below instead of inline.',
    },
    icon: {
      control: false,
      description: 'Optional icon node displayed next to the title or label.',
    },
    open: {
      control: 'boolean',
      description: 'Whether the hint is visible. Omit to let the hint manage its own visibility, closing itself when the close button is clicked; pass a boolean to control visibility externally.',
    },
    onRequestClose: {
      control: false,
      description: 'Callback fired when the close button is clicked, in both controlled and uncontrolled mode.',
    },
    hideCloseButton: {
      control: 'boolean',
      description: "Hides the close (X) button, for hints that shouldn't be manually dismissed.",
    },
    children: {
      control: false,
      description: 'Optional additional content rendered under the label.',
    },
  },
} satisfies Meta<typeof BBBHint>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Wrapper component so hooks can be used inside Storybook's render function,
 * demonstrating the `open` prop driving visibility from outside the hint.
 */
const ControlledHintStory: React.FC<React.ComponentProps<typeof BBBHint>> = (args) => {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
      <BBButton label="Reopen hint" onClick={() => setOpen(true)} />
      <BBBHint
        {...args}
        open={open}
        onRequestClose={() => setOpen(false)}
      />
    </div>
  );
};

/** Basic hint rendering with only a label and the default info icon. */
export const Default: Story = {
  args: {
    label: 'Helpful hint',
  },
};

/** Uncontrolled hint (no `open` prop): it closes itself when dismissed, moving focus to the next focusable element. */
export const Uncontrolled: Story = {
  args: {
    title: 'Uncontrolled',
    label: 'This hint manages its own visibility and closes itself when the close button is clicked.',
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
      <BBBHint {...args} />
      <BBButton label="Next action" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Next action' })).toHaveFocus();
  },
};

/** Controlled hint: visibility is driven by the `open` prop; closing it with nothing after it moves focus back to the previous focusable element. */
export const Controlled: Story = {
  args: {
    title: 'Controlled',
    label: "This hint's visibility is controlled externally via the open prop.",
  },
  render: (args) => <ControlledHintStory {...args} />,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Close' }).focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Reopen hint' })).toHaveFocus();
  },
};

/** Controlled hint whose parent keeps it open: closing is only a request, so the hint stays and focus stays on Close. */
export const ControlledKeptOpen: Story = {
  args: {
    title: 'Controlled, kept open',
    label: 'The parent ignores the close request, so this hint stays visible.',
    open: true,
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
      <BBBHint {...args} />
      <BBButton label="Next action" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const close = canvas.getByRole('button', { name: 'Close' });
    close.focus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('status')).toBeInTheDocument();
    await expect(close).toHaveFocus();
  },
};

/** Hint with `hideCloseButton`: no close (X) button, for hints that shouldn't be manually dismissed. */
export const WithoutCloseButton: Story = {
  args: {
    title: 'No close button',
    label: 'This hint cannot be manually dismissed.',
    hideCloseButton: true,
  },
};
