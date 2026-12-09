import { COLOR_VALUES } from './constants';

export type SpinnerColor = typeof COLOR_VALUES[number];

export interface StyledWrapperProps {
  $size: number | string;
}

export interface StyledSvgProps {
  $animate: boolean;
}

export interface StyledPathProps {
  $animate: boolean;
  $strokeWidth: number;
  $color: SpinnerColor;
}

export interface SpinnerProps {
  /** Width/height of the spinner (number in px or CSS string, e.g. '2rem'). @default 48 */
  size?: number | string;

  /** Thickness of the spinner stroke. @default 4 */
  strokeWidth?: number;

  /** When false, disables the rotation animation. @default true */
  animate?: boolean;

  /** Stroke color: the theme's primary color, or the parent's text color (`currentColor`), e.g. inside a button. @default 'primary' */
  color?: SpinnerColor;

  /** Accessible name announced by screen readers; pass a translated string. @default 'Loading' */
  ariaLabel?: string;

  /** Value for the `data-test` attribute on the root element. */
  dataTest?: string;
}
