import styled from 'styled-components';
import { borderRadiusSmall, spacingMedium, spacingSmall } from '../../stylesheets/sizing';
import Select from '@mui/material/Select';
import { colorBorderDefault, colorBorderSelected, colorBrand1, colorDarkGray } from '../../stylesheets/palette';
import { fontSizeSmall } from '../../stylesheets/typography';
import { SIZES } from './constants';
import { StyledSelectorProps } from './types';

export const SelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: ${spacingSmall};
  justify-content: start;
  align-items: center;
`;

// The size is set here rather than on the select: MUI's Select has an overloaded type that a
// styled-components prop generic would collapse.
export const SelectWrapper = styled.div<StyledSelectorProps>`
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: ${spacingMedium}; 
  padding: 1px;
  width: 100%;

  ${({ $size }) => $size === SIZES.SMALL && `
    & > .MuiInputBase-root {
      height: 2rem;
      font-size: ${fontSizeSmall};
    }

    & > .MuiInputBase-root .MuiInputBase-input {
      padding-top: 0;
      padding-bottom: 0;
      padding-left: ${spacingSmall};
    }
  `}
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

  &.Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: ${colorBorderSelected};
  }

`;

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
