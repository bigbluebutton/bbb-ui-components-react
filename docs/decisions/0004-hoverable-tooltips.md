# 0004. Tooltips stay open while the pointer is over them

- Status: Accepted
- Deciders: BigBlueButton development team

## Context

WCAG 2.2 SC 1.4.13 (Content on Hover or Focus) requires content shown on hover to be hoverable: the pointer can move onto it without it disappearing. People using a screen magnifier move the pointer onto a tooltip to read it. The library's Tippy tooltips (BBButton, BBBToggle, BBBCheckbox, BBBAccordion, BBBAvatar) closed as soon as the pointer left the trigger. In BigBlueButton they include the "Close" button of every modal.

## Decision

- Every tooltip in the library spreads one of two presets from `src/utils/tooltip.ts`, `TOOLTIP_PROPS` or `SILENT_TOOLTIP_PROPS`. Both set Tippy's `interactive`, with an `interactiveBorder` of 8px of slack around the tooltip, and keep the Escape plugin.
- `appendTo` stays `document.body`. With `interactive`, Tippy would otherwise append the tooltip to the trigger's parent, where an `overflow: hidden` ancestor such as a modal can clip it.
- Both presets set `aria` explicitly, with `expanded: false`. With `interactive`, Tippy's `'auto'` defaults would drop `aria-describedby` from the trigger and add `aria-expanded`, so a screen reader would lose the description and announce the trigger as collapsed or expanded. `TOOLTIP_PROPS` lets Tippy describe the trigger (`content: 'describedby'`: BBBAccordion, BBBAvatar). `SILENT_TOOLTIP_PROPS` adds nothing (`content: null`) for triggers that already name or describe themselves with the tooltip text (BBButton, BBBToggle, BBBCheckbox).

## Alternatives

- A shared `Tooltip` component wrapping Tippy: the same behaviour with a larger refactor of five components, and BBButton, BBBToggle and BBBCheckbox position the tooltip beside the trigger (`reference`) rather than wrapping it.
- `tippy.setDefaultProps`: a global default would also change the Tippy tooltips of the application that uses the library.
- `appendTo: 'parent'`, Tippy's default with `interactive`: keeps the tooltip next to the trigger in the tab order, which only matters for focusable content. Tooltip content here is text only, and the parent can clip it.

## Consequences

- A new tooltip spreads one of the two presets and sets no `aria` of its own.
- The tooltip stays visible a little longer when the pointer leaves towards it (within the 8px slack); moving away or pressing Escape still closes it.
