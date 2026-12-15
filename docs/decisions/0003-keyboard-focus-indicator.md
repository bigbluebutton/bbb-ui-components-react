# 0003. Keyboard focus indicator

- Status: Proposed
- Deciders: BigBlueButton design and development teams

## Context

People who use a keyboard need to see which control has focus (WCAG 2.2 SC 2.4.7), and the indicator needs 3:1 contrast against the colors next to it (SC 1.4.11). Each component drew its own: BBBCheckbox, BBBToggle and BBBSearch used a 2px outline 2px away from the control on `:focus-visible`, while BBButton drew its outline on `:focus` with no gap. On a filled button the ring was the color of the fill, so focus only made the button 2px bigger (1.00:1), and the ring also showed after a mouse click. BBBSelect's options only got MUI's light gray focus background (1.32:1 against the list). See issue #183.

## Decision

- Keyboard focus is a solid 2px outline in the control's accent color: `colorBrand1`, or the color of the variant, such as `colorError` for a danger button.
- It shows on `:focus-visible` (MUI's `Mui-focusVisible`), not on `:focus`, so a mouse click draws no ring.
- On a control, the outline sits 2px outside it (`outline-offset: 2px`). The gap shows the page between the ring and the control, so the ring stands out even when it has the control's own color.
- Inside a list, such as a menu option, the outline is inset (`outline-offset: -2px`), so it stays inside the list and needs no gap.
- The control's look at rest does not change.

## Alternatives

- Keep `:focus`: the ring also shows after a mouse click, which people read as a selected or stuck state, and browsers already separate the two cases.
- A darker background for the focused option: reaching 3:1 against white needs a dark fill, and the text on it would have to change color.
- A double ring (an inner white ring plus the outer color) with no gap: keeps the footprint, but is a second pattern next to the one checkboxes, toggles and search already use.

## Consequences

- New components follow this rule instead of styling focus their own way, and take the ring's width and offset from `src/stylesheets/focus.ts`.
- A container that clips its overflow (a scroll area, for example) has to leave `focusRingReach` (width plus offset) of room around a focusable child, as BBBToast's body does for its close button.
- The ring's contrast now depends on the surface around the control. The page colors of BigBlueButton pass in light mode (4.86:1 for `colorBrand1` and 4.72:1 for `colorError` on white); dark mode and colored surfaces have to be checked in the client.
- These do not follow the rule yet: BBButton's helper icon (1px on `:focus`), BBBNavigation (1px on `:focus`), BBBHint (2px on `:focus`, no offset), the BBBToast card (no offset), BBBCheckbox, BBBToggle and BBBSearch, which follow it with their own values instead of `focus.ts`, and BBBSelect's field, which shows focus with MUI's 2px border in `colorBorderSelected` instead of an offset ring.
