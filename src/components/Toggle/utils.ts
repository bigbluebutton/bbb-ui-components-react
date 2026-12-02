import { css } from 'styled-components';
import { TEXT_POSITIONS } from './constants';
import { LayoutType, StyledToggleWrapperProps } from './types';

export const isStacked = (textPosition: LayoutType) => (
  textPosition === TEXT_POSITIONS.TOP || textPosition === TEXT_POSITIONS.BOTTOM
);

export const getGridTemplateAreas = ({ $textPosition, $hasLabel, $hasHelperText }: StyledToggleWrapperProps) => {
  const textArea = $hasLabel ? 'label' : 'helper';
  const rows = $hasLabel || $hasHelperText ? [['switch', textArea]] : [['switch']];
  if ($hasLabel && $hasHelperText) rows.push(['.', 'helper']);
  const orderedRows = $textPosition === TEXT_POSITIONS.LEFT ? rows.map((row) => [...row].reverse()) : rows;
  return orderedRows.map((row) => `"${row.join(' ')}"`).join(' ');
};

// A full-width row aligns the text to the container's edge; otherwise it hugs the switch.
export const getTextAlignment = ({ $textPosition, $fullWidth }: StyledToggleWrapperProps) => {
  if ($fullWidth && $textPosition === TEXT_POSITIONS.RIGHT) {
    return css`
      justify-items: end;
      text-align: end;
    `;
  }
  if ($textPosition === TEXT_POSITIONS.LEFT && !$fullWidth) return css`justify-items: end;`;
  return css`justify-items: start;`;
};
