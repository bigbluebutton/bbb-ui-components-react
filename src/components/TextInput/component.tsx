import React, { JSX, useId } from 'react';
import type { TextFieldOwnerState } from '@mui/material';
import { TextInputProps } from './types';
import * as Styled from './styles';

/**
 * A customizable text input component.
 *
 * This component provides a styled, single-line text input field that supports
 * icons, custom validation, and all standard input attributes.
 *
 */
function TextInput({
  label,
  helperText,
  error,
  placeholder,
  id,
  slotProps,
  ...props
}: TextInputProps): JSX.Element {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;

  // The helper text is rendered outside MUI's TextField, so link it to the input ourselves,
  // keeping the consumer's input slot props (or the legacy `InputProps`) and their `aria-describedby`.
  const { input: consumerInputSlotProps = props.InputProps, ...otherSlotProps } = slotProps ?? {};
  const withHelper = (consumerProps?: { 'aria-describedby'?: string }) => ({
    ...consumerProps,
    'aria-describedby': [consumerProps?.['aria-describedby'], helperId].filter(Boolean).join(' ') || undefined,
  });
  const inputSlotProps = typeof consumerInputSlotProps === 'function'
    ? (ownerState: TextFieldOwnerState) => withHelper(consumerInputSlotProps(ownerState))
    : withHelper(consumerInputSlotProps);

  return (
    <Styled.Container>
      {label && <Styled.Label htmlFor={fieldId}>{label}</Styled.Label>}
      <Styled.StyledTextField
        {...props}
        id={fieldId}
        error={error}
        $error={error}
        placeholder={placeholder}
        slotProps={helperId ? { ...otherSlotProps, input: inputSlotProps } : slotProps}
      />
      {helperText && <Styled.HelperText id={helperId} $error={error}>{helperText}</Styled.HelperText>}
    </Styled.Container>
  );
}

export default TextInput;
