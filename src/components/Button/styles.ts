import styled, { css } from 'styled-components';
import {
  CSS_COLOR_PROPERTIES,
  CSS_COLOR_PROPERTIES_DISABLED,
  CSS_COLOR_PROPERTIES_PRESSED,
  CSS_SIZE_PROPERTIES,
  DEFAULT_COLOR,
  DEFAULT_SIZE,
  DEFAULT_VARIANT,
  VARIANTS,
  LAYOUTS,
  LABEL_OVERFLOWS,
} from './constants';
import {
  StyledHelperIconContainer, StyledButtonProps,
  StyledButtonWrapperProps,
  StyledLabelProps,
} from './type';
import {
  borderRadiusDefault,
  borderRadiusSmall,
  spacingSmall,
} from '../../stylesheets/sizing';
import { colorBorderDefault, colorTextDefault } from '../../stylesheets/palette';
import { fontSizeSmall } from '../../stylesheets/typography';
import { focusRingOffset, focusRingWidth } from '../../stylesheets/focus';

const {
  color: disabledColor,
  background: disabledBackground,
  border: disabledBorder,
  outline: disabledOutline,
} = CSS_COLOR_PROPERTIES_DISABLED;

// A disabled button with a tooltip is `aria-disabled` instead of natively disabled. It gets the
// same disabled look, but keeps pointer events so the tooltip opens on hover and the
// not-allowed cursor shows.
const commonButtonStyles = css<StyledButtonProps>`
  cursor: pointer;
  user-select: none;
  font-weight: 600;
  line-height: normal;
  text-align: center;
  white-space: nowrap;
  text-transform: none;
  position: relative;
  transition: opacity 0.2s ease-in-out;

  ${({ $size }) => {
    const safeSize = $size ?? DEFAULT_SIZE;
    return `padding: ${(CSS_SIZE_PROPERTIES[safeSize] ?? CSS_SIZE_PROPERTIES[DEFAULT_SIZE]).padding};`;
  }}

  ${({ $color, $variant }) => {
    const safeColor = $color || DEFAULT_COLOR;
    const safeVariant = $variant || DEFAULT_VARIANT;
    const {
      color: contentColor,
      iconColor,
      background,
      border,
      hoverColor,
      hoverBackground,
      hoverBorder,
      outline,
    } = CSS_COLOR_PROPERTIES[safeVariant][safeColor];

    return css`
      & span {
        color: ${contentColor};
      }
      ${iconColor ? `color: ${iconColor}` : `color: ${contentColor}`};
      ${background && `background-color: ${background};`}
      ${border ? `border: 1px solid ${border};` : 'border: 1px solid transparent;'}

      &&:not(:disabled):not([aria-disabled='true']) {
        &:hover:not(:has(> [data-is-aux-icon]:hover)),
        &:active {
          color: ${hoverColor};
          ${hoverBackground && `background-color: ${hoverBackground};`}
          ${hoverBorder ? `border: 1px solid ${hoverBorder};` : 'border: 1px solid transparent;'}
        }
      }
      /* Keyboard focus only. The offset leaves a page-colored gap between the ring and the
         button, so the ring stays visible on filled variants whose fill is the ring color. */
      &&:focus-visible {
        outline: ${focusRingWidth} solid ${outline};
        outline-offset: ${focusRingOffset};
      }
    `;
  }}

  ${({ $variant }) =>
    $variant === VARIANTS.SUBTLE &&
    `
    text-decoration: underline;
  `}

  ${({ $pressed, $color }) => {
    if (!$pressed) return null;
    const { color, background, border } = CSS_COLOR_PROPERTIES_PRESSED[$color || DEFAULT_COLOR];

    return css`
      & span {
        color: ${color};
      }
      color: ${color};
      background-color: ${background};
      border: 1px solid ${border};

      &&:not(:disabled):not([aria-disabled='true']) {
        &:hover:not(:has(> [data-is-aux-icon]:hover)),
        &:active {
          color: ${color};
          background-color: ${background};
          border: 1px solid ${border};
        }
      }
    `;
  }}

  ${({ $pressed }) => ($pressed ? css`
    &:disabled,
    &[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: 0.5;
    }
  ` : css`
    &:disabled,
    &[aria-disabled='true'] {
      cursor: not-allowed;
      & span {
        color: ${disabledColor};
      }
      color: ${disabledColor};
      ${disabledBackground ? `background-color: ${disabledBackground}` : 'background-color: transparent'};
      border: ${disabledBorder ? `1px solid ${disabledBorder}` : '1px solid transparent'};
    }
  `)}
  &:disabled {
    pointer-events: none;
  }
  &&[aria-disabled='true']:focus-visible {
    outline-color: ${disabledOutline};
  }
`;

const stackedLayoutStyles = css`
  width: 4.5rem;
  height: 4.5rem;
  border-radius: ${borderRadiusDefault} !important;
  border: 1px solid ${colorBorderDefault} !important;
  padding: ${spacingSmall} !important;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

// Shared by `circle` and `squared`: both are icon-only, fixed-box layouts that
// must render at the same width/height for a given `size` — they differ only
// in border-radius (round vs. slightly rounded square).
const iconOnlyBoxStyles = css<StyledButtonProps>`
  ${({ $size }) => {
    const safeSize = $size ?? DEFAULT_SIZE;
    const { iconBoxSize } = CSS_SIZE_PROPERTIES[safeSize] ?? CSS_SIZE_PROPERTIES[DEFAULT_SIZE];
    return `width: ${iconBoxSize}; height: ${iconBoxSize};`;
  }}
  aspect-ratio: 1;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const circleLayoutStyles = css<StyledButtonProps>`
  ${iconOnlyBoxStyles}
  border-radius: 50%;
`;

const squaredLayoutStyles = css<StyledButtonProps>`
  ${iconOnlyBoxStyles}
  border-radius: ${borderRadiusSmall};
`;

const defaultLayoutStyles = css<StyledButtonProps>`
  display: ${({ $fullWidth }) => ($fullWidth ? 'flex' : 'inline-flex')};
  ${({ $fullWidth }) => $fullWidth && 'width: 100%;'}
  ${({ $labelOverflow }) => {
    switch ($labelOverflow) {
      case LABEL_OVERFLOWS.WRAP:
        return `
          white-space: normal;
          overflow-wrap: anywhere;
        `;
      case LABEL_OVERFLOWS.ELLIPSIS:
        return `
          min-width: 0;
          max-width: 100%;
        `;
      default:
        return null;
    }
  }}
  justify-content: center;
  align-items: center;
  gap: ${spacingSmall};
  border-radius: ${borderRadiusDefault};
`;

export const ButtonWrapper = styled.div<StyledButtonWrapperProps>`
  ${({ $layout }) => $layout === LAYOUTS.STACKED && `
    width: 5rem;
    display: flex;
    flex-direction: column;
    gap: ${spacingSmall};
    align-items: center;
  `}
`;

export const Button = styled.button<StyledButtonProps>`
  ${commonButtonStyles}

  ${({ $layout }) => {
    switch ($layout) {
      case LAYOUTS.STACKED:
        return stackedLayoutStyles;
      case LAYOUTS.CIRCLE:
        return circleLayoutStyles;
      case LAYOUTS.SQUARED:
        return squaredLayoutStyles;
      default:
        return defaultLayoutStyles;
    }
  }}
`;

export const HelperIconContainer = styled.div<StyledHelperIconContainer>`
  ${({ $hover, $variant, $color }) => {
    if (!$hover) return null;

    return css`
      &&:hover,
      &&:active {
        ${CSS_COLOR_PROPERTIES[$variant][$color].hoverBackground &&
        `background-color: ${CSS_COLOR_PROPERTIES[$variant][$color].hoverBackground};`}
      }

      &&:focus {
        outline: 1px solid ${CSS_COLOR_PROPERTIES[$variant][$color].outline};
      }
    `;
  }}
  border-radius: 50%;
  padding: 0.2rem;
  position: absolute;
  top: 0.1rem;
  right: 0.1rem;
  & svg {
    font-size: 1.25rem;
  }
`;

export const HelperIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;

  > i {
    font-size: 2rem;
  }
`;

export const FeedbackContent = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacingSmall};
`;

export const Label = styled.span<StyledLabelProps>`
  ${({ $truncate }) => $truncate && `
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `}
`;

export const ButtonText = styled.div`
  color: ${colorTextDefault};
  font-size: ${fontSizeSmall};
  width: 100%;
  text-align: center;
  line-height: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;
