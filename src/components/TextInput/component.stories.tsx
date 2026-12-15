import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import BBBTextInput from './component';

const meta = {
  title: 'BBBTextInput',
  component: BBBTextInput,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label displayed above the input; it names the input.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the input when true.',
    },
    helperText: {
      control: 'text',
      description: 'Helper text shown below the input, announced as its description.',
    },
    error: {
      control: 'boolean',
      description: 'When true, renders the input in an error state and marks it as invalid.',
    },
  },
} satisfies Meta<typeof BBBTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Basic text input with a label and placeholder, and no error state. */
export const Default: Story = {
  args: { label: 'Name', placeholder: 'Your name' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
  },
};

/** Renders helper text below the input, announced as the input's description. */
export const WithHelperText: Story = {
  args: { label: 'Username', placeholder: 'Enter your username', helperText: 'Letters and numbers only' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Username' });
    await expect(input).toHaveAccessibleDescription('Letters and numbers only');
    await expect(input).toBeValid();
  },
};

/** Renders the input in an error state with helper text explaining the validation failure. */
export const WithError: Story = {
  args: { label: 'Email', placeholder: 'you@example.com', error: true, helperText: 'Invalid email' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await expect(input).toHaveAccessibleDescription('Invalid email');
    await expect(input).toBeInvalid();
  },
};
