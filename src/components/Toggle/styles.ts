import { Switch } from '@mui/material';
import { styled as materialStyled } from '@mui/material/styles';
import styled, { css } from 'styled-components';
import {
  colorBrand1, colorIconDefault, colorTextDefault, colorTextSecondary, colorWhite,
  colorShadowDefault, colorIconDefaultDark, colorNeutral3,
} from '../../stylesheets/palette';
import { TEXT_POSITIONS } from './constants';
import { StyledTextProps, StyledTextWrapperProps, StyledToggleWrapperProps } from './types';
import { fontSizeBig, fontSizeDefault } from '../../stylesheets/typography';
import { spacingMedium, spacingSmall } from '../../stylesheets/sizing';
import { getGridTemplateAreas, getTextAlignment, isStacked } from './utils';

// Beside the text, a grid rather than a flex row keeps the switch centered on the label
// however many lines it wraps to, while the helper text sits below the label.
export const ToggleWrapper = styled.div<StyledToggleWrapperProps>`
  ${(props) => {
    if (isStacked(props.$textPosition)) {
      return css`
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: ${spacingMedium};
      `;
    }
    return css`
      display: grid;
      grid-template-areas: ${getGridTemplateAreas(props)};
      column-gap: ${spacingMedium};
      row-gap: ${spacingSmall};
      align-items: center;
      justify-content: ${props.$textPosition === TEXT_POSITIONS.LEFT ? 'end' : 'start'};
      ${getTextAlignment(props)}
    `;
  }};
  ${({ $fullWidth }) => $fullWidth && css`
    width: 100%;
    justify-content: space-between;
  `}
`;

// The focus outline goes here, sized to the switch, instead of on the switch root, whose
// disabled opacity would fade it. MUI never sets `Mui-focusVisible` while disabled, so a
// focusable disabled input (one with a tooltip) is matched through `:focus-visible`.
export const ToggleSwitchWrapper = styled.div`
  grid-area: switch;
  display: flex;
  width: fit-content;
  height: fit-content;
  border-radius: 0.6rem;

  &:has(.Mui-focusVisible), &:has(.Mui-disabled input:focus-visible) {
    outline: 2px solid ${colorBrand1};
    outline-offset: 2px;
  }
`;

// Beside the switch, the label and the helper text are placed on the parent's grid.
export const TextWrapper = styled.div<StyledTextWrapperProps>`
  ${({ $textPosition }) => {
    if (!isStacked($textPosition)) return css`display: contents;`;
    return css`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${spacingSmall};
      order: ${$textPosition === TEXT_POSITIONS.TOP ? -1 : 1};
    `;
  }};
`;

export const Title = styled.label<StyledTextProps>`
  grid-area: label;
  color: ${({ $disabled }) => ($disabled ? colorNeutral3 : colorTextDefault)};
  font-size: ${fontSizeBig};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
`;

export const HelperText = styled.label<StyledTextProps>`
  grid-area: helper;
  color: ${({ $disabled }) => ($disabled ? colorNeutral3 : colorTextSecondary)};
  font-size: ${fontSizeDefault};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
`;

// A disabled switch fades as a whole, so the track and the thumb keep their enabled colors
// instead of MUI's disabled track opacity and thumb colors.
export const MaterialToggle = materialStyled(Switch)(({ theme }) => ({
  width: '2.3rem',
  height: '1.2rem',
  padding: 0,
  display: 'flex',
  '&:has(.Mui-disabled)': {
    opacity: 0.4,
  },
  '& .MuiSwitch-switchBase': {
    padding: '0.3rem',
    '&:hover, &.Mui-checked:hover': {
      backgroundColor: 'transparent',
    },
    '&.Mui-checked': {
      transform: 'translateX(1.1rem)',
      color: colorWhite,
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: colorBrand1,
        ...theme.applyStyles('dark', {
          backgroundColor: colorBrand1,
        }),
      },
    },
    '&.Mui-disabled, &.Mui-checked.Mui-disabled': {
      color: colorWhite,
      '& + .MuiSwitch-track': {
        opacity: 1,
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: `0 2px 4px 0 ${colorShadowDefault}`,
    width: '0.6rem',
    height: '0.6rem',
    borderRadius: '0.5rem',
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: '0.6rem',
    opacity: 1,
    backgroundColor: colorIconDefault,
    boxSizing: 'border-box',
    ...theme.applyStyles('dark', {
      backgroundColor: colorIconDefaultDark,
    }),
  },
}));
