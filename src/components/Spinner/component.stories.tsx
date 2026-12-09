import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import BBBSpinner from './component';
import { COLOR_VALUES, DEFAULT_ARIA_LABEL, DEFAULT_COLOR } from './constants';
import { colorBrand1, colorWhite } from '../../stylesheets/palette';

const meta = {
  title: 'BBBSpinner',
  component: BBBSpinner,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'text',
      description: "Width/height of the spinner (number in px or CSS string, e.g. '2rem').",
    },
    strokeWidth: {
      control: 'number',
      description: 'Thickness of the spinner stroke.',
    },
    animate: {
      control: 'boolean',
      description: 'When false, disables the rotation animation.',
      table: { defaultValue: { summary: 'true' } },
    },
    color: {
      control: 'radio',
      options: COLOR_VALUES,
      description: "Stroke color: the theme's primary color, or the parent's text color (`currentColor`), e.g. inside a button.",
      table: { defaultValue: { summary: DEFAULT_COLOR } },
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible name announced by screen readers; pass a translated string.',
      table: { defaultValue: { summary: DEFAULT_ARIA_LABEL } },
    },
    dataTest: {
      control: 'text',
      description: 'Value for the `data-test` attribute on the root element.',
    },
  },
} satisfies Meta<typeof BBBSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders the spinner with its default size, stroke width, and animation. */
export const Default: Story = {};

/** Renders the spinner at a smaller size by overriding the `size` prop. */
export const Small: Story = { args: { size: 24 } };

/** Follows the parent's text color with `color="inherit"`, as inside a colored button. */
export const InheritColor: Story = {
  args: { size: 24, color: 'inherit' },
  decorators: [
    (StoryComponent) => (
      <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '0.5rem', background: colorBrand1, color: colorWhite }}>
        <StoryComponent />
      </div>
    ),
  ],
};
