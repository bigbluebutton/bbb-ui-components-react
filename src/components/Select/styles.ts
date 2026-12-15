import styled from 'styled-components';
import { borderRadiusSmall, spacingMedium, spacingSmall } from '../../stylesheets/sizing';
import Select from '@mui/material/Select';
import type { SxProps, Theme } from '@mui/material/styles';
import { colorBorderDefault, colorBorderSelected, colorBrand1, colorDarkGray } from '../../stylesheets/palette';
import { fontSizeSmall } from '../../stylesheets/typography';
import { focusRingOffset, focusRingWidth } from '../../stylesheets/focus';

export const SelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: ${spacingSmall};
  justify-content: start;
  align-items: center;
`;

export const SelectWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: ${spacingMedium}; 
  padding: 1px;
  width: 100%;
`;

export const Selector = styled(Select)`
  height: 3.5rem;
  flex: 1;
  border-radius: ${borderRadiusSmall} !important;
  overflow: hidden;
  width: 100%;

  & .MuiOutlinedInput-notchedOutline {
    border-color: ${colorBorderDefault};
  }

  &:hover .MuiOutlinedInput-notchedOutline {
    border-color: ${colorBorderSelected};
  }

  /* MUI's focused border rule is as specific as this one and can be injected after it (it is
     in BigBlueButton), so the class is doubled. Error keeps MUI's error color. */
  &&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline {
    border-color: ${colorBorderSelected};
  }
`;

// The menu renders in a portal, outside Selector, so this style reaches it through
// `MenuProps.sx`. The inset outline marks the keyboard-focused option on any background.
export const menuSx = {
  '& .MuiMenuItem-root.Mui-focusVisible': {
    outline: `${focusRingWidth} solid ${colorBrand1}`,
    outlineOffset: `calc(-1 * ${focusRingOffset})`,
  },
} satisfies SxProps<Theme>;

export const Title = styled.label`
  align-self: flex-start;
  color: ${colorDarkGray};
  font-size: ${fontSizeSmall};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const SelectorIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${colorBrand1};
`;
