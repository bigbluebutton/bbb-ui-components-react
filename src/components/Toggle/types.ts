import { SwitchProps } from '@mui/material';
import { SIZE_VALUES, TEXT_POSITIONS_VALUES, TOOLTIP_PLACEMENT_VALUES } from './constants';

export type LayoutType = typeof TEXT_POSITIONS_VALUES[number];

type TooltipPlacement = typeof TOOLTIP_PLACEMENT_VALUES[number];

export type ToggleSize = typeof SIZE_VALUES[number];

export type LabelPlacement = 'top' | 'bottom' | 'start' | 'end';

export interface StyledToggleWrapperProps {
  $textPosition: LayoutType;
  $fullWidth: boolean;
  $hasLabel: boolean;
  $hasHelperText: boolean;
}

export interface StyledSwitchProps {
  $size: ToggleSize;
}

export interface StyledTextWrapperProps {
  $textPosition: LayoutType;
}

export interface StyledTextProps {
  $disabled?: boolean;
}

export interface ToggleProps extends Omit<SwitchProps, 'inputProps' | 'size'> {
  /** Main label text displayed next to the toggle. */
  label?: string;

  /** Helper text displayed below the label. */
  helperText?: string;

  /** Position of the label/helper text relative to the toggle. @default 'right' */
  textPosition?: LayoutType;

  /** Size of the switch: 'medium' (2.3rem x 1.2rem) or 'small' (1.5rem x 0.875rem, for compact rows and panels). @default 'medium' */
  size?: ToggleSize;

  /** Stretches the row to its container, putting the text and the switch at opposite ends; only used with `textPosition` 'left' or 'right'. @default false */
  fullWidth?: boolean;

  /** Value for the `data-test` attribute on the root; the switch input gets `${dataTest}-input`. */
  dataTest?: string;

  /** Accessible name for the toggle. */
  ariaLabel?: string;

  /** ID of the element that labels the toggle; ignored when `ariaLabel` is set, and falls back to the rendered label's id when omitted. */
  ariaLabelledBy?: string;

  /** ID of the element that describes the toggle; falls back to the rendered helper text's id when omitted. */
  ariaDescribedBy?: string;

  /** Text shown in a tooltip on hover and keyboard focus; when set, a disabled toggle stays focusable (`aria-disabled`) so the tooltip can be reached. */
  tooltipLabel?: string;

  /** Placement of the tooltip when `tooltipLabel` is provided. @default 'top' */
  tooltipPlacement?: TooltipPlacement;
};
