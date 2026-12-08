import React, { JSX, useId } from 'react';
import { MdExpandMore } from 'react-icons/md';
import { SelectProps } from './types';
import * as Styled from './styles';

/**
 * A customizable Select component.
 *
 * This component provides a styled wrapper around the Material-UI Select and additional styling,
 * such as a title and an optional icon.
 *
 */
function Select({
  title = null,
  icon = null,
  children,
  ariaLabel,
  id,
  labelId: providedLabelId,
  ...props
}: SelectProps): JSX.Element {
  const generatedId = useId();
  const selectId = id ?? `select-${generatedId}`;
  const titleId = title ? `select-label-${generatedId}` : undefined;
  // A consumer's labelId points at its own label; the title is still rendered and keeps its id.
  const labelId = providedLabelId ?? titleId;

  return (
    <Styled.SelectContainer>
      {title && <Styled.Title id={titleId} htmlFor={selectId}>{title}</Styled.Title>}
      <Styled.SelectWrapper>
        {icon && (
          <Styled.SelectorIcon>
            {icon}
          </Styled.SelectorIcon>
        )}
        <Styled.Selector
          {...props}
          id={selectId}
          labelId={labelId}
          aria-label={ariaLabel}
          IconComponent={MdExpandMore}
        >
          {children}
        </Styled.Selector>
      </Styled.SelectWrapper>
    </Styled.SelectContainer>
  );
}

export default Select;
