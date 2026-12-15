import type { TippyProps } from '@tippyjs/react';
import type { Plugin } from 'tippy.js';

// WCAG 1.4.13 requires a tooltip to be dismissible without moving the pointer or focus.
export const hideOnEsc: Plugin = {
  name: 'hideOnEsc',
  defaultValue: true,
  fn({ hide }) {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide();
    };
    const stopListening = () => document.removeEventListener('keydown', onKeyDown, true);

    return {
      onShow() {
        document.addEventListener('keydown', onKeyDown, true);
      },
      onHide: stopListening,
      onDestroy: stopListening,
    };
  },
};

// Shared by every tooltip in the library; see docs/decisions/0004-hoverable-tooltips.md.
// - `interactive` keeps the tooltip open while the pointer is over it (WCAG 1.4.13 hoverable).
// - `appendTo` stays on <body>: with `interactive`, Tippy would otherwise append to the
//   trigger's parent, where an `overflow: hidden` ancestor (e.g. a modal) could clip it.
const HOVERABLE_TOOLTIP_PROPS: TippyProps = {
  plugins: [hideOnEsc],
  interactive: true,
  interactiveBorder: 8,
  appendTo: () => document.body,
};

// Each preset sets `aria` explicitly because `interactive` changes Tippy's 'auto' defaults:
// it would drop aria-describedby and add aria-expanded to the trigger.

/** For a tooltip whose text Tippy exposes as the trigger's description (aria-describedby). */
export const TOOLTIP_PROPS: TippyProps = {
  ...HOVERABLE_TOOLTIP_PROPS,
  aria: { content: 'describedby', expanded: false },
};

/** For a trigger that already names or describes itself with the tooltip text, so Tippy adds no aria. */
export const SILENT_TOOLTIP_PROPS: TippyProps = {
  ...HOVERABLE_TOOLTIP_PROPS,
  aria: { content: null, expanded: false },
};
