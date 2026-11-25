import type { Meta, StoryObj } from '@storybook/react-vite';
import BBBNavigation from './component';

const meta = {
  title: 'Components/Navigation/BBBNavigation',
  id: 'bbbnavigation',
  component: BBBNavigation,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Text label displayed inside the navigation button.',
    },
    onClick: {
      control: false,
      description: 'Click handler fired when the navigation button is activated.',
    },
    onKeyDown: {
      control: false,
      description: 'Keyboard keydown handler for the navigation button.',
    },
    icon: {
      control: false,
      description: 'Optional custom icon node. If omitted a default icon is displayed.',
    },
    children: {
      control: false,
      description: 'Optional extra content (e.g., an icon or a count) rendered at the end of the button; not for buttons or links, since the whole component is a button.',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible name for the navigation button.',
    },
    ariaLabelledBy: {
      control: 'text',
      description: 'ID of the element that labels the navigation button.',
    },
    ariaDescribedBy: {
      control: 'text',
      description: 'ID of the element that describes the navigation button.',
    },
    dataTest: {
      control: 'text',
      description: 'Test id used for automated tests.',
    },
  },
} satisfies Meta<typeof BBBNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders a basic navigation button with a label, default icon, and a click handler. */
export const Default: Story = {
  args: {
    label: 'Settings',
    onClick: () => {},
  },
};
