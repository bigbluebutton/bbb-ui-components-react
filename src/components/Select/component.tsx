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
  MenuProps,
  ...props
}: SelectProps): JSX.Element {
  const id = useId();
  const selectId = `select-${id}`;
  const labelId = title ? `select-label-${id}` : undefined;
  // The library style goes first, so a consumer's `MenuProps.sx` can still override it.
  // `false` is MUI's "no style" entry for when the consumer passes no `sx`.
  const menuSx = [
    Styled.menuSx,
    ...(Array.isArray(MenuProps?.sx) ? MenuProps.sx : [MenuProps?.sx ?? false]),
  ];

  return (
    <Styled.SelectContainer>
      {title && <Styled.Title id={labelId} htmlFor={selectId}>{title}</Styled.Title>}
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
          MenuProps={{ ...MenuProps, sx: menuSx }}
        >
          {children}
        </Styled.Selector>
      </Styled.SelectWrapper>
    </Styled.SelectContainer>
  );
}

export default Select;
