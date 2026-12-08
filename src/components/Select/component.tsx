import React, { JSX, useId } from 'react';
import { MdExpandMore } from 'react-icons/md';
import { SelectProps } from './types';
import * as Styled from './styles';
import { DEFAULT_SIZE } from './constants';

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
  size = DEFAULT_SIZE,
  id,
  labelId: providedLabelId,
  dataTest,
  native,
  inputProps,
  SelectDisplayProps,
  ...props
}: SelectProps): JSX.Element {
  const generatedId = useId();
  const selectId = id ?? `select-${generatedId}`;
  const titleId = title ? `select-label-${generatedId}` : undefined;
  // A consumer's labelId points at its own label; the title is still rendered and keeps its id.
  const labelId = providedLabelId ?? titleId;
  // The `-input` attribute goes on the element users interact with: the <select> in native
  // mode, the combobox otherwise.
  const interactiveDataTest = dataTest ? { 'data-test': `${dataTest}-input` } : {};
  // MUI reads aria-label from inputProps and puts it on the combobox (or the native <select>);
  // on the Select itself it would land on the wrapper div and leave the control unnamed.
  const ariaLabelProps = ariaLabel ? { 'aria-label': ariaLabel } : {};

  return (
    <Styled.SelectContainer data-test={dataTest}>
      {title && <Styled.Title id={titleId} htmlFor={selectId}>{title}</Styled.Title>}
      <Styled.SelectWrapper $size={size}>
        {icon && (
          <Styled.SelectorIcon>
            {icon}
          </Styled.SelectorIcon>
        )}
        <Styled.Selector
          {...props}
          native={native}
          inputProps={{ ...(native ? interactiveDataTest : {}), ...ariaLabelProps, ...inputProps }}
          SelectDisplayProps={native ? SelectDisplayProps : { ...interactiveDataTest, ...SelectDisplayProps }}
          id={selectId}
          labelId={labelId}
          IconComponent={MdExpandMore}
        >
          {children}
        </Styled.Selector>
      </Styled.SelectWrapper>
    </Styled.SelectContainer>
  );
}

export default Select;
