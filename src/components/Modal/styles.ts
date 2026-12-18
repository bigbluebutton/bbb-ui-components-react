import styled from 'styled-components';
import ReactModal, { Styles } from 'react-modal';
import * as React from 'react';
import { spacingLarge, spacingMedium, spacingSmallMedium, borderRadiusDefault } from '../../stylesheets/sizing';
import { colorBackgroundWhite, colorOverlay } from '../../stylesheets/palette';
import { BBBTypography } from '../Typography';
import { StyledModalBodyProps, StyledModalFooterProps } from './types';

export const modalStyles: Styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colorOverlay,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    position: 'relative',
    top: 'auto',
    left: 'auto',
    right: 'auto',
    bottom: 'auto',
    borderRadius: borderRadiusDefault,
    overflow: 'hidden',
    WebkitOverflowScrolling: 'touch',
    outline: 'none',
    padding: '0px',
    minWidth: '300px',
    maxWidth: '90vw',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column' as React.CSSProperties['flexDirection'],
  },
};

export const ModalHeader = styled.div`
  padding: ${spacingLarge} ${spacingLarge} ${spacingSmallMedium};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${spacingMedium};
`;

export const ModalTitle = styled(BBBTypography)`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const ModalScrollArea = styled.div<StyledModalBodyProps>`
  flex-grow: 1;
  overflow-y: ${({ $allowScroll }) => $allowScroll ? 'auto' : 'hidden'};
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
`;

export const ModalBodyContent = styled.div`
  flex-grow: 1;
  padding: 0 ${spacingLarge};
  margin: ${spacingSmallMedium} 0 ${spacingSmallMedium};
`;

export const ModalFooter = styled.div<StyledModalFooterProps>`
  padding: ${spacingSmallMedium} ${spacingLarge} ${spacingLarge};
  display: flex;
  justify-content: flex-end;
  gap: ${spacingMedium};
  
  ${({ $stickyFooter }) =>
    $stickyFooter &&
    `
      position: sticky;
      bottom: 0;
      background-color: ${colorBackgroundWhite};
    `}
`;

// Background lives in a class instead of the inline `style` so the BBB dark theme and consumers can override it.
export const Modal = styled(ReactModal)`
  background: ${colorBackgroundWhite};
`;
