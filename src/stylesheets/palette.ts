// Neutral colors
export const colorNeutral1 = 'var(--color-neutral-1, #616C80)';
export const colorNeutral2 = 'var(--color-neutral-2, #717C91)';
export const colorNeutral3 = 'var(--color-neutral-3, #B0BDC9)';
export const colorNeutral4 = 'var(--color-neutral-4, #DCE4EC)';
export const colorLightGray = 'var(--color-light-gray, #F4F6FA)';
export const colorGray = 'var(--color-gray, #4E5A66)';
export const colorDarkGray = 'var(--color-dark-gray, #393C48)';
const colorWhite_base = 'var(--color-neutral-white, #FFFFFF)';
// Mapped to core css vars
export const colorWhite = `var(--color-white, ${colorWhite_base})`;

// Brand colors
// Last-resort fallbacks mirror bigbluebutton-html5's palette so that a client
// which doesn't override --color-primary renders library components with the
// same brand color as its own (non-library) components.
const colorBrand1_base = 'var(--color-brand-1, #0F70D7)';
const colorBrandLight_base = 'var(--color-brand-light, #E5EFFB)';
export const colorBrand1 = `var(--color-primary, ${colorBrand1_base})`;
export const colorBrand2 = `var(--color-brand-2, ${colorBrand1_base})`;
export const colorBrand3 = `var(--color-brand-3, ${colorBrand1_base})`;
// Mapped to core css vars
export const colorBrandLight = `var(--color-blue-aux, ${colorBrandLight_base})`;
export const colorBrandAux = `var(--color-brand-aux, var(--color-hover-light, ${colorBrandLight_base}))`;


// Semantic colors
const colorError_base = 'var(--color-error, #DF2721)';
const colorErrorDark_base = 'var(--color-error-dark, #AE1010)';
export const colorSuccess = 'var(--color-success, #2DD36F)';
export const colorWarning = 'var(--color-warning, #F59240)';
// Darker shades of the two above, for fills that carry white text or icons - motivation: BBBToast
// warning and success which lack of contrast for displaying white icons
export const colorSuccessDark = 'var(--color-success-dark, #209B51)';
export const colorWarningDark = 'var(--color-warning-dark, #D8680B)';
// Mapped to core css vars
export const colorError = `var(--color-danger, ${colorError_base})`;
export const colorErrorDark = `var(--color-danger-dark, ${colorErrorDark_base})`;


// Background colors
export const colorBackgroundWhite = `var(--color-background-white, ${colorWhite})`;
export const colorBackgroundLight = `var(--color-background-light, ${colorLightGray})`;
export const colorBackgroundBlue = `var(--color-background-blue, ${colorBrandLight_base})`;


// Border colors
// Outline of fields and controls: neutral2 keeps it at 3:1 or more against white and light gray (WCAG 1.4.11).
const colorBorderDefault_base = `var(--color-border-default, ${colorNeutral2})`;
// Decorative borders such as dividers: exempt from WCAG 1.4.11, so they stay lighter than controls.
const colorBorderSubtle_base = `var(--color-border-subtle, ${colorNeutral3})`;
export const colorBorderSelected = `var(--color-border-selected, ${colorBrand1})`;
export const colorBorderError = `var(--color-border-error, ${colorError_base})`;
// Mapped to core css vars
export const colorBorderDefault = `var(--default-border, ${colorBorderDefault_base})`;
export const colorBorderSubtle = `var(--default-border, ${colorBorderSubtle_base})`;
export const colorBorderFocusRing = 'var(--color-border-focus-ring, rgba(29, 101, 212, 0.15))';


// Text colors
export const colorTextDefault = `var(--color-text-default, ${colorDarkGray})`;
export const colorTextSecondary = `var(--color-text-secondary, ${colorNeutral1})`;
/** @deprecated Use colorTextSecondary. */
export const colorTextLight = colorTextSecondary;

//Icon colors
export const colorIconDefault = `var(--color-icon-default, ${colorNeutral2})`;
export const colorIconBlue = `var(--color-icon-blue, ${colorBrand1_base})`;
export const colorIconWhite = `var(--color-icon-white, ${colorWhite})`;
export const colorIconDefaultDark = 'var(--color-icon-default-dark, rgba(255, 255, 255, 0.35))';

//Hover colors
export const colorHoverDark = 'var(--color-hover-dark, #0C57A7)';
export const colorHoverLight = 'var(--color-hover-light, #D4E5FA)';
export const colorHoverNeutral = `var(--color-hover-neutral, ${colorNeutral4})`;

//Overlay colors
export const colorOverlay = 'var(--color-overlay, rgba(0, 0, 0, 0.75))';

//Shadow colors
export const colorShadowDefault = 'var(--color-shadow-default, rgb(0 35 11 / 20%))';

// User colors
export const colorUserYou = 'var(--color-user-you, #19237C)';
