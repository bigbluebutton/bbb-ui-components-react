import React, { JSX, useId, useState, useRef } from 'react';
import { AccordionProps } from './types';
import * as Styled from './styles';
import { MdExpandMore } from 'react-icons/md';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { TOOLTIP_PLUGINS } from '../../utils/tooltip';
import { DEFAULT_TOOLTIP_PLACEMENT, DEFAULT_BUTTON_HEADER_POSITION } from './constants';

/**
 * A customizable Accordion component that allows expanding and collapsing content.
 *
 * This component provides a clickable header to toggle the visibility of its children content
 * with a smooth animation. It also supports an optional tooltip on the header.
 *
 */
function Accordion({
  title,
  tooltipLabel = undefined,
  tooltipPlacement = DEFAULT_TOOLTIP_PLACEMENT,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  buttonHeader = null,
  buttonHeaderPosition = DEFAULT_BUTTON_HEADER_POSITION,
  children,
}: AccordionProps): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentId = useId();

  const expandButton = (
    <Styled.ExpandButton
      onClick={() => setIsExpanded((current) => !current)}
      aria-expanded={isExpanded}
      aria-controls={contentId}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
    >
      <Styled.ButtonContent>
        <Styled.ExpandIcon $expanded={isExpanded}>
          <MdExpandMore />
        </Styled.ExpandIcon>
        <Styled.TitleText>{title}</Styled.TitleText>
        <Styled.ButtonHeaderWrapper $position={buttonHeaderPosition}>
          {buttonHeader}
        </Styled.ButtonHeaderWrapper>
      </Styled.ButtonContent>
    </Styled.ExpandButton>
  );

  return (
    <>
      {tooltipLabel ? (
        <Tippy content={tooltipLabel} placement={tooltipPlacement} plugins={TOOLTIP_PLUGINS}>
          {expandButton}
        </Tippy>
      ) : (
        expandButton
      )}
      <Styled.AccordionContent
        id={contentId}
        ref={contentRef}
        $expanded={isExpanded}
        $scrollHeight={contentRef.current?.scrollHeight || 0}
      >
        {children}
      </Styled.AccordionContent>
    </>
  );
}

export default Accordion;
