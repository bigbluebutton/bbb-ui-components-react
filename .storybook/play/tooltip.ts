import { expect, screen, waitFor, type UserEventObject } from 'storybook/test';

// Longer than Tippy's default hide transition (250 ms) plus the longest hide delay a library
// tooltip sets (BBBToggle, 100 ms), so a tooltip that is closing is caught.
const HIDE_SETTLE_MS = 400;

const center = (element: Element) => {
  const { x, y, width, height } = element.getBoundingClientRect();
  return { clientX: x + width / 2, clientY: y + height / 2 };
};

/**
 * Asserts WCAG 1.4.13 for a library tooltip: hovering `trigger` shows it, moving the pointer
 * onto the tooltip keeps it open, and Escape closes it. The pointer moves with coordinates
 * because Tippy checks them, not only the event target, when the pointer leaves the trigger.
 */
export async function expectHoverableTooltip(trigger: Element, userEvent: UserEventObject) {
  await userEvent.pointer({ target: trigger, coords: center(trigger) });
  const tooltip = await screen.findByRole('tooltip');
  await waitFor(() => expect(tooltip).toHaveAttribute('data-state', 'visible'));

  await userEvent.pointer({ target: tooltip, coords: center(tooltip) });
  await new Promise((resolve) => { setTimeout(resolve, HIDE_SETTLE_MS); });
  await expect(tooltip).toHaveAttribute('data-state', 'visible');

  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(tooltip).toHaveAttribute('data-state', 'hidden'));
}
