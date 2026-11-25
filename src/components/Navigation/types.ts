import React from 'react';

export interface StyledIconWrapper {
  $isCustomIcon: boolean;
}

export interface NavigationProps {
  /** Text label displayed inside the navigation button. */
  label: string;

  /** Click handler fired when the navigation button is activated. */
  onClick: React.MouseEventHandler<HTMLButtonElement>;

  /** Keyboard keydown handler for the navigation button. */
  onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;

  /** Optional custom icon node. If omitted, a default icon is displayed. */
  icon?: React.ReactNode;

  /** Optional extra content (e.g., an icon or a count) rendered at the end of the button; not for buttons or links, since the whole component is a button. */
  children?: React.ReactNode;

  /** Accessible name for the navigation button. */
  ariaLabel?: string;

  /** ID of the element that labels the navigation button. */
  ariaLabelledBy?: string;

  /** ID of the element that describes the navigation button. */
  ariaDescribedBy?: string;

  /** Test id used for automated tests. */
  dataTest?: string;
}

