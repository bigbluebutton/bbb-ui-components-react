// Geometry of the keyboard focus ring (docs/decisions/0003-keyboard-focus-indicator.md).
// Internal: not exported from the package entry.

// Width of the focus outline.
export const focusRingWidth = '2px';

// Gap between a control and its focus outline. List items use its negative to inset it.
export const focusRingOffset = '2px';

// How far the ring reaches outside a control: a container that clips its overflow has
// to leave this much room around a focusable child.
export const focusRingReach = `calc(${focusRingWidth} + ${focusRingOffset})`;
