import { RefObject, useCallback, useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'iframe',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]',
].join(', ');

// A dialog keeps focus inside itself, so candidates outside it would be unreachable.
const DIALOG_SELECTOR = 'dialog, [role="dialog"], [role="alertdialog"], [aria-modal="true"]';

const isTabbable = (element: HTMLElement): boolean => (
  element.tabIndex >= 0
  && !element.matches(':disabled')
  && element.getClientRects().length > 0
  && getComputedStyle(element).visibility !== 'hidden'
  && !element.closest('[inert]')
);

/**
 * Lists where focus should go once `container` is removed (WCAG 2.4.3): the tabbable
 * elements after it in document order, then the ones before it, nearest first. The search
 * stays inside `container`'s dialog when it is in one.
 */
function findFocusTargetsOutside(container: HTMLElement): HTMLElement[] {
  const scope = container.closest(DIALOG_SELECTOR) ?? document;
  const outside = Array.from(scope.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    .filter((element) => !container.contains(element) && isTabbable(element));
  const follows = (element: HTMLElement) => Boolean(
    container.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
  );
  return [
    ...outside.filter(follows),
    ...outside.filter((element) => !follows(element)).reverse(),
  ];
}

/** Focuses the first of `targets` that is still connected and actually takes focus. */
function focusFirst(targets: HTMLElement[]): void {
  targets.some((target) => {
    if (!target.isConnected) return false;
    target.focus();
    return document.activeElement === target;
  });
}

/**
 * Keeps focus from falling to <body> when a component removes itself together with the
 * focused element, e.g. a hint closed from its own close button.
 *
 * Call the returned `capture` when a close is requested: it saves where focus should go
 * while `containerRef` is still in the page. Once the container is gone (`isOpen` turned
 * false, or the component unmounted) and focus did land on <body>, focus moves there. Focus
 * the consumer moved elsewhere is left alone, and a close the parent declines (the container
 * is still in the page on the next task) forgets the saved targets.
 */
export function useRestoreFocusOnRemoval(
  containerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
): () => void {
  const targetsRef = useRef<HTMLElement[]>([]);

  useEffect(() => () => {
    if (document.activeElement === document.body) focusFirst(targetsRef.current);
    targetsRef.current = [];
  }, [isOpen]);

  return useCallback(() => {
    const container = containerRef.current;
    if (!container?.contains(document.activeElement)) return;
    targetsRef.current = findFocusTargetsOutside(container);
    setTimeout(() => {
      if (containerRef.current?.isConnected) targetsRef.current = [];
    });
  }, [containerRef]);
}
