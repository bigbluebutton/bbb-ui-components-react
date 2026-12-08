import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';
import BBBSelect from './component';
import MenuItem from '@mui/material/MenuItem';
import { SIZE_VALUES, DEFAULT_SIZE } from './constants';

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
    size: {
      control: 'radio',
      options: SIZE_VALUES,
      description: "Height of the select: 'medium' (3.5rem) or 'small' (2rem, for toolbars and compact rows).",
      table: { defaultValue: { summary: DEFAULT_SIZE } },
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible name for the select when a visible title is not present.',
    },
    id: {
      control: 'text',
      description: 'The `id` of the select (the `<select>` in `native` mode); auto-generated when omitted.',
    },
    labelId: {
      control: 'text',
      description: "The `id` of the element that labels the select; defaults to the title's id when `title` is set.",
    },
    dataTest: {
      control: 'text',
      description: 'Value for the data-test attribute on the root; the `<select>` (in `native` mode) or the combobox gets `${dataTest}-input`.',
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
    children: (
      <>
        <MenuItem value="1">Option 1</MenuItem>
        <MenuItem value="2">Option 2</MenuItem>
      </>
    ),
  },
};

/** Small select for toolbars and compact rows. */
export const Small: Story = {
  args: {
    size: 'small',
    ariaLabel: 'Choose an option',
    defaultValue: '1',
    children: null,
  },
  // The options are built here: MenuItem children passed through args are dropped.
  render: (args) => (
    <BBBSelect {...args}>
      <MenuItem value="1">Option 1</MenuItem>
      <MenuItem value="2">Option 2</MenuItem>
    </BBBSelect>
  ),
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Choose an option' });
    await userEvent.click(select);
    // The menu is rendered in a portal, outside the story's canvas.
    await userEvent.click(await screen.findByRole('option', { name: 'Option 2' }));
    await expect(select).toHaveTextContent('Option 2');
  },
};

/** Native select (`native`): a real `<select>` with `<option>` children, for long lists and mobile pickers. */
export const Native: Story = {
  args: {
    native: true,
    size: 'small',
    ariaLabel: 'Choose an option',
    defaultValue: '2',
    children: (
      <>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Choose an option' });
    await expect(select).toHaveValue('2');
    await userEvent.selectOptions(select, '1');
    await expect(select).toHaveValue('1');
  },
};
