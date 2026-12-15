import React, { useState } from 'react';
import styled from 'styled-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import BBButton from './component';
import {
  MdFavorite, MdMoreVert, MdSettings, MdCheckCircle, MdContentCopy, MdMic, MdMicOff,
} from 'react-icons/md';
import {
  VARIANT_VALUES,
  SIZE_VALUES,
  LAYOUT_VALUES,
  TOOLTIP_PLACEMENT_VALUES,
  COLOR_VALUES,
  DEFAULT_TOOLTIP_PLACEMENT,
  DEFAULT_COLOR,
  DEFAULT_VARIANT,
  DEFAULT_SIZE,
  DEFAULT_LAYOUT,
  TYPE_VALUES,
  DEFAULT_TYPE,
  LABEL_OVERFLOW_VALUES,
  DEFAULT_LABEL_OVERFLOW,
} from './constants';

const meta = {
  title: 'BBButton',
  component: BBButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: `Button text label. Visible in layouts that show a label (e.g. ${LAYOUT_VALUES.join(', ')}).`,
      table: { defaultValue: { summary: "''" } },
    },
    tooltipLabel: {
      control: 'text',
      description: 'Text shown in a tooltip on hover and keyboard focus; when set, a disabled button stays focusable (`aria-disabled`) so the tooltip can be reached.',
      table: { defaultValue: { summary: "''" } },
    },
    tooltipPlacement: {
      control: 'select',
      options: TOOLTIP_PLACEMENT_VALUES,
      description: `Tooltip placement. Allowed values: ${TOOLTIP_PLACEMENT_VALUES.join(', ')}. Only used when \`tooltipLabel\` is provided.`,
      table: { defaultValue: { summary: `${DEFAULT_TOOLTIP_PLACEMENT}` } },
    },
    color: {
      control: 'select',
      options: COLOR_VALUES,
      description: `Color theme for the button. Allowed values: ${COLOR_VALUES.join(', ')}. Affects background/border/text colors depending on \`variant\`.`,
      table: { defaultValue: { summary: `${DEFAULT_COLOR}` } },
    },
    variant: {
      control: 'select',
      options: VARIANT_VALUES,
      description: `Visual variant of the button. Allowed values: ${VARIANT_VALUES.join(', ')} (changes emphasis and background/border styles).`,
      table: { defaultValue: { summary: `${DEFAULT_VARIANT}` } },
    },
    size: {
      control: 'select',
      options: SIZE_VALUES,
      description: `Button size. Allowed values: ${SIZE_VALUES.join(', ')}. Note: size affects padding and, for \`circle\`/\`squared\` layouts, the overall box size (both render at the same size).`,
      table: { defaultValue: { summary: `${DEFAULT_SIZE}` } },
    },
    layout: {
      control: 'select',
      options: LAYOUT_VALUES,
      description: `Layout mode for the button. Allowed values: ${LAYOUT_VALUES.join(', ')}. Some props are layout-specific (see icon, iconStart/iconEnd, helperIcon).`,
      table: { defaultValue: { summary: `${DEFAULT_LAYOUT}` } },
    },
    type: {
      control: 'select',
      options: TYPE_VALUES,
      description: `Native \`type\` attribute of the underlying \`<button>\`. Allowed values: ${TYPE_VALUES.join(', ')}. Defaults to \`button\` so it never submits an enclosing form unless \`submit\` is passed explicitly.`,
      table: { defaultValue: { summary: `${DEFAULT_TYPE}` } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables interaction and applies disabled visuals. Works across all layouts. With `tooltipLabel`, the button stays focusable and is announced through `aria-disabled` instead of the native `disabled` attribute.',
      table: { defaultValue: { summary: 'false' } },
    },
    pressed: {
      control: 'boolean',
      description: 'Makes the button a toggle: `true` or `false` renders `aria-pressed`, and `true` applies a selected fill, per `color`, that holds through hover and active and fades, rather than turning grey, when `disabled`. Leave it unset for a plain button.',
      table: { defaultValue: { summary: 'undefined' } },
    },
    fullWidth: {
      control: 'boolean',
      description: `Makes the button fill the width of its container, keeping its content centered. Only used in the 'default' layout.`,
      table: { defaultValue: { summary: 'false' } },
    },
    labelOverflow: {
      control: 'select',
      options: LABEL_OVERFLOW_VALUES,
      description: `What happens when the label doesn't fit the button's available width. Allowed values: ${LABEL_OVERFLOW_VALUES.join(', ')}. \`nowrap\` keeps it on one line, widening the button or overflowing it, \`wrap\` breaks it onto more lines, \`ellipsis\` truncates it and shows the full label as a tooltip unless \`tooltipLabel\` is set. Has no visible effect while the label fits. Only used in the 'default' layout.`,
      table: { defaultValue: { summary: `${DEFAULT_LABEL_OVERFLOW}` } },
    },
    className: {
      control: false,
      description: `Class name forwarded to the root element (the \`<button>\`, or the wrapper \`<div>\` in the 'stacked' layout), so \`styled(BBButton)\` works. Escape hatch while BBButton is being adopted; prefer native props and open an issue for recurring needs.`,
    },
    icon: {
      control: false,
      description: `Main icon for the button. Commonly used for icon-only buttons (layouts 'circle' and 'squared') or in 'stacked' layout. When using a label, prefer \`iconStart\` or \`iconEnd\` in the 'default' layout.`,
      table: { defaultValue: { summary: 'null' } },
    },
    iconStart: {
      control: false,
      description: `Icon displayed before the label (left side). Effective when a label is present (e.g. layout 'default').`,
      table: { defaultValue: { summary: 'null' } },
    },
    iconEnd: {
      control: false,
      description: `Icon displayed after the label (right side). Effective when a label is present (e.g. layout 'default').`,
      table: { defaultValue: { summary: 'null' } },
    },
    helperIcon: {
      control: false,
      description: `Auxiliary icon for secondary actions (e.g. menu or more options). Typically used with the 'stacked' layout alongside a main action; may be clickable via \`helperOnClick\`. Default: MdSettings.`,
      table: { defaultValue: { summary: 'MdSettings' } },
    },
    helperOnClick: {
      control: false,
      description: `Click handler for the helper/auxiliary icon (\`helperIcon\`), triggering a secondary action separate from \`onClick\`. Only relevant in the 'stacked' layout, where it makes the helper its own button, reachable with Tab and operable with Enter and Space.`,
      table: { defaultValue: { summary: 'null' } },
    },
    helperAriaLabel: {
      control: 'text',
      description: `Accessible name of the clickable helper, naming its action (e.g. "More options"); used only with \`helperOnClick\`. Defaults to the button's \`ariaLabel\` or \`label\` followed by "helper".`,
      table: { defaultValue: { summary: '`${ariaLabel || label} helper`' } },
    },
    onClick: {
      control: false,
      description: `Main click handler for the button. Called when the primary area is activated (click or Enter/Space). Works across all layouts; for 'stacked' layout this is the main action, separate from \`helperOnClick\`.`,
      table: { defaultValue: { summary: 'null' } },
    },
    onKeyDown: {
      control: false,
      description: `Keyboard keydown event handler. Useful to handle custom keyboard interactions; receives the native keyboard event. Works across all layouts.`,
      table: { defaultValue: { summary: 'null' } },
    },
    showFeedback: {
      control: 'boolean',
      description: 'When `true`, temporarily shows `feedbackContent` in place of the button\'s own label/icon for `feedbackDuration` after `onClick` fires.',
      table: { defaultValue: { summary: 'false' } },
    },
    feedbackContent: {
      control: false,
      description: 'Content rendered while the click feedback is visible (e.g. a checkmark icon and "Copied"). Only relevant when `showFeedback` is `true`.',
      table: { defaultValue: { summary: '<MdCheckCircle />' } },
    },
    feedbackDuration: {
      control: { type: 'number', min: 0, step: 100 },
      description: 'How long, in milliseconds, the click feedback stays visible. Only relevant when `showFeedback` is `true`.',
      table: { defaultValue: { summary: '2000' } },
    },
  },

  args: {
    onClick: fn(),
    onKeyDown: fn(),
    helperOnClick: fn(),
    helperIcon: <MdSettings fontSize="small" />,
  },
} satisfies Meta<typeof BBButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Renders a single button driven entirely by the controls. */
export const Default: Story = {
  args: {
    label: 'Button',
  },
};

/** Renders the `primary` variant across all available colors. */
export const Primary: Story = {
  name: 'Primary',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={`Primary ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Renders the `secondary` variant across all available colors. */
export const Secondary: Story = {
  name: 'Secondary',
  args: {
    variant: 'secondary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={`Secondary ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Renders the `tertiary` variant across all available colors. */
export const Tertiary: Story = {
  name: 'Tertiary',
  args: {
    variant: 'tertiary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={`Tertiary ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Renders the `subtle` variant across all available colors. */
export const Subtle: Story = {
  name: 'Subtle',
  args: {
    variant: 'subtle',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={`Subtle ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Renders the `stacked` layout with an icon and label across all available colors. */
export const Stacked: Story = {
  name: 'Stacked',
  args: {
    variant: 'primary',
    layout: 'stacked',
    icon: <MdFavorite size="1.5rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={`Stacked ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Demonstrates the `stacked` layout with a clickable helper icon separate from the main action. */
export const StackedWithHelperClick: Story = {
  name: 'Stacked with Helper Click',
  args: {
    layout: 'stacked',
    variant: 'primary',
    label: 'Main Action',
    icon: <MdFavorite size="1.5rem" />,
    helperIcon: <MdMoreVert fontSize="small" />,
    helperOnClick: fn(),
    helperAriaLabel: 'More options',
    onClick: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const mainButton = canvas.getByRole('button', { name: 'Main Action' });
    const helperButton = canvas.getByRole('button', { name: 'More options' });

    await userEvent.tab();
    await expect(mainButton).toHaveFocus();
    await userEvent.tab();
    await expect(helperButton).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.helperOnClick).toHaveBeenCalledTimes(2);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Renders the icon-only `circle` layout across all available colors, each with a tooltip. */
export const Circle: Story = {
  name: 'Circle',
  args: {
    tooltipPlacement: 'top',
    variant: 'primary',
    layout: 'circle',
    icon: <MdFavorite size="1.5rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          tooltipLabel={`Circle ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Renders the icon-only `squared` layout across all available colors, each with a tooltip. */
export const Squared: Story = {
  name: 'Squared',
  args: {
    tooltipPlacement: 'top',
    variant: 'primary',
    layout: 'squared',
    icon: <MdFavorite size="1.25rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          tooltipLabel={`Squared ${color.charAt(0).toUpperCase() + color.slice(1)}`}
        />
      ))}
    </div>
  ),
};

/** Shows a labeled button with a leading icon via `iconStart`. */
export const WithIcon: Story = {
  args: {
    label: 'Like',
    variant: 'primary',
    iconStart: <MdFavorite size="1.5rem" />,
  },
};

/** Renders every available `size` value side by side. */
export const AllSizes: Story = {
  name: 'All Sizes',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {SIZE_VALUES.map((size) => (
        <BBButton
          {...args}
          key={size}
          size={size}
          label={`Size ${size.toUpperCase()}`}
        />
      ))}
    </div>
  ),
};

/** Renders the icon-only `circle` and `squared` layouts across every available `size`, showing that both render at the same box size for a given `size`. */
export const IconOnlySizes: Story = {
  name: 'Icon-Only Layout Sizes',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {SIZE_VALUES.map((size) => (
          <BBButton
            {...args}
            key={`circle-${size}`}
            layout="circle"
            size={size}
            icon={<MdFavorite size="1.25rem" />}
            ariaLabel={`Circle ${size}`}
            tooltipLabel={`Circle ${size}`}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {SIZE_VALUES.map((size) => (
          <BBButton
            {...args}
            key={`squared-${size}`}
            layout="squared"
            size={size}
            icon={<MdFavorite size="1.25rem" />}
            ariaLabel={`Squared ${size}`}
            tooltipLabel={`Squared ${size}`}
          />
        ))}
      </div>
    </div>
  ),
};

/** Shows the button in its disabled state. */
export const Disabled: Story = {
  args: {
    label: 'Disabled Button',
    variant: 'primary',
    disabled: true,
  },
};

/** Disabled button that stays keyboard-focusable so its tooltip can explain why it is unavailable. */
export const DisabledWithTooltip: Story = {
  args: {
    label: 'Start',
    variant: 'primary',
    disabled: true,
    tooltipLabel: 'Pick a response type first',
  },
};

/** Compares each `color` unpressed and pressed, showing that the pressed fill holds on hover, plus a disabled pair where the pressed fill fades instead of turning grey. */
export const Pressed: Story = {
  args: {
    variant: 'secondary',
  },
  argTypes: {
    pressed: { control: false },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {COLOR_VALUES.map((color) => (
        <div key={color} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <BBButton {...args} color={color} pressed={false} label={`${color} unpressed`} />
          <BBButton {...args} color={color} pressed label={`${color} pressed`} />
        </div>
      ))}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <BBButton {...args} pressed={false} disabled label="disabled unpressed" />
        <BBButton {...args} pressed disabled label="disabled pressed" />
      </div>
    </div>
  ),
};

function MuteToggle(args: React.ComponentProps<typeof BBButton>) {
  const [muted, setMuted] = useState(false);

  return (
    <BBButton
      {...args}
      layout="circle"
      pressed={muted}
      ariaLabel="Mute"
      tooltipLabel={muted ? 'Unmute' : 'Mute'}
      icon={muted ? <MdMicOff size="1.25rem" /> : <MdMic size="1.25rem" />}
      onClick={() => setMuted((current) => !current)}
    />
  );
}

/** A standalone toggle: clicking flips `pressed`, and screen readers announce the button as pressed or not pressed. */
export const PressedToggle: Story = {
  name: 'Pressed Toggle',
  args: {
    variant: 'secondary',
  },
  render: (args) => <MuteToggle {...args} />,
};

/** Shows a `fullWidth` button filling its container, with the label centered. */
export const FullWidth: Story = {
  args: {
    label: 'Share',
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <BBButton {...args} />
    </div>
  ),
};

const RowActionButton = styled(BBButton)`
  flex: 1 1 0;
`;

/** Compares every `labelOverflow` value in the same row of equal-width buttons, where the longer labels don't fit; with `ellipsis`, hovering or focusing a truncated button shows its full label. */
export const LabelOverflow: Story = {
  name: 'Label Overflow',
  args: {
    variant: 'secondary',
    size: 'sm',
    label: 'Call the moderator for help',
  },
  argTypes: {
    labelOverflow: { control: false },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {LABEL_OVERFLOW_VALUES.map((labelOverflow) => (
        <div key={labelOverflow}>
          <code>{`labelOverflow="${labelOverflow}"`}</code>
          <div style={{ display: 'flex', gap: '0.5rem', width: '20rem', marginTop: '0.5rem' }}>
            <RowActionButton {...args} labelOverflow={labelOverflow} label="Join room" />
            <RowActionButton {...args} labelOverflow={labelOverflow} />
            <RowActionButton {...args} labelOverflow={labelOverflow} label="Finish all breakout rooms" color="danger" />
          </div>
        </div>
      ))}
    </div>
  ),
};

const StyledFooterButton = styled(BBButton)`
  min-width: 8.5rem;
`;

const StyledFixedWidthButton = styled(BBButton)`
  width: 10rem;
`;

/** Customizes the button through `styled(BBButton)`: a minimum width for a short label, and a fixed width for a long label that wraps through `labelOverflow`. */
export const StyledExtension: Story = {
  name: 'Extended with styled()',
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <StyledFooterButton {...args} label="Yes" />
      <StyledFixedWidthButton {...args} label="A long translated label that wraps" labelOverflow="wrap" />
    </div>
  ),
};

/** Renders the same button with a tooltip in each of the available `tooltipPlacement` positions. */
export const WithTooltip: Story = {
  name: 'With Tooltip (All Placements)',
  args: {
    label: 'Hover me',
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '4rem' }}>
      {TOOLTIP_PLACEMENT_VALUES.map((placement) => (
        <BBButton
          {...args}
          key={placement}
          tooltipPlacement={placement}
          tooltipLabel={`Tooltip on the ${placement}`}
        />
      ))}
    </div>
  ),
};

/** Compares buttons using `iconStart`, `iconEnd`, and both together. */
export const WithStartAndEndIcons: Story = {
  name: 'With Start and End Icons',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBButton
        {...args}
        label="Icon Start"
        layout="default"
        iconStart={<MdFavorite size="1.5rem" />}
      />
      <BBButton
        {...args}
        label="Icon End"
        layout="default"
        iconEnd={<MdFavorite size="1.5rem" />}
      />
      <BBButton
        {...args}
        label="Both Icons"
        layout="default"
        iconStart={<MdFavorite size="1.5rem" />}
        iconEnd={<MdFavorite size="1.5rem" />}
      />
    </div>
  ),
};

/** Shows a transient "Copied" feedback in place of the label after clicking. */
export const WithFeedback: Story = {
  name: 'With Click Feedback',
  args: {
    label: 'Copy Link',
    variant: 'primary',
    iconStart: <MdContentCopy size="1.25rem" />,
    showFeedback: true,
    feedbackContent: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
        <MdCheckCircle /> Copied
      </span>
    ),
  },
};
