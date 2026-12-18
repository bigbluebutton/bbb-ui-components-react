# 0009. Surfaces use the background tokens

- Status: Proposed
- Deciders: BigBlueButton design and development teams

## Context

`colorWhite` reads `--color-white`, which hosts also use for text and icons on a fill. The BigBlueButton 4.1 dark theme keeps it at `#FFFFFF` and gives surfaces `--color-background-white` instead. Components that painted a surface with `colorWhite` (BBBModal, BBBTextAreaInput, the neutral BBButton) stayed white in that theme while their text turned white.

## Decision

- A surface (a modal, a field, the fill of a neutral button) uses a `colors.background` token, never `colorWhite`.
- `colorWhite` is for content on a fill: labels and icons on brand, danger and pressed backgrounds.
- The BBBSlider value label is the inverse of the surface: a `colorTextDefault` chip with `colorBackgroundWhite` text.

## Alternatives

- A dark `--color-white` in the host's dark theme: it would also darken the labels on brand fills.
- A token for the modal only, considered in #94: the other surfaces would stay white.
- A slider value label that stays dark in both themes, like the tooltips: no token stays dark in both themes yet.

## Consequences

- A host themes every white library surface through `--color-background-white`.
- In a dark theme the slider value label is a light chip, unlike the tooltips. Revisit it once an inverse background token exists.
