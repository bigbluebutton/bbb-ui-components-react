import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import BBBSelect from './component';
import MenuItem from '@mui/material/MenuItem';
import { expect, screen } from 'storybook/test';

const meta = {
  title: 'BBBSelect',
  component: BBBSelect,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Label text displayed above the select input.',
    },
    icon: {
      control: false,
      description: 'Optional icon rendered inside the select wrapper.',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible name for the select when a visible title is not present.',
    },
    children: {
      control: false,
      description: 'Option elements rendered inside the select.',
    },
  },
} satisfies Meta<typeof BBBSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders a titled select populated with two selectable options. */
export const Default: Story = {
  args: {
    title: 'Choose an option',
    // MUI Select reads its options from its direct children, so they cannot sit in a Fragment.
    children: [
      <MenuItem key="1" value="1">Option 1</MenuItem>,
      <MenuItem key="2" value="2">Option 2</MenuItem>,
    ],
  },
};

/** Shows the select's border with keyboard focus, in the brand color the app sets through `--color-primary`. */
export const FocusedSelect: Story = {
  args: { ...Default.args },
  decorators: [
    (Story) => (
      <div style={{ '--color-primary': '#AA00AA' } as React.CSSProperties}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('combobox')).toHaveFocus();
    const border = canvasElement.querySelector('.MuiOutlinedInput-notchedOutline');
    await expect(border).toHaveStyle({ borderColor: 'rgb(170, 0, 170)' });
  },
};

/** Shows that a select in the error state keeps MUI's error color on its border when focused. */
export const FocusedErrorSelect: Story = {
  ...FocusedSelect,
  args: { ...Default.args, error: true },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('combobox')).toHaveFocus();
    const border = canvasElement.querySelector('.MuiOutlinedInput-notchedOutline');
    // MUI's error.main, not the brand color set by the decorator.
    await expect(border).toHaveStyle({ borderColor: 'rgb(211, 47, 47)' });
  },
};

/** Open list with keyboard focus on an option, outlined so it stands out from the other options. */
export const FocusedOption: Story = {
  args: {
    ...Default.args,
    defaultValue: '1',
  },
  play: async ({ userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    // The list renders in a portal, outside the story canvas.
    await screen.findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}');
    const option = screen.getByRole('option', { name: 'Option 2' });
    await expect(option).toHaveFocus();
    await expect(option).toHaveStyle({ outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '-2px' });
  },
};
