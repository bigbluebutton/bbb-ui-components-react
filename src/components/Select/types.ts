import * as React from 'react';
import { SelectProps as MuiSelectProps } from '@mui/material/Select';
import { SIZE_VALUES } from './constants';

export type SelectSize = typeof SIZE_VALUES[number];

export interface StyledSelectorProps {
  $size: SelectSize;
}

export type SelectProps = MuiSelectProps & {
  /** Label text displayed above the select input. @default null */
  title?: string;

  /** Optional icon rendered inside the select wrapper. @default null */
  icon?: React.ReactNode;

  /** Height of the select: 'medium' (3.5rem) or 'small' (2rem, for toolbars and compact rows). @default 'medium' */
  size?: SelectSize;

  /** Value for the `data-test` attribute on the root; the `<select>` (in `native` mode) or the combobox gets `${dataTest}-input`. */
  dataTest?: string;

  /** Accessible name for the select when a visible title is not present. */
  ariaLabel?: string;

  /** Option elements rendered inside the select. */
  children: React.ReactNode;
};
