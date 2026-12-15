# BBBSpinner

A loading spinner component for indicating background activity or loading states.

![Demo](assets/example.gif)

## Usage Example

```jsx
import { BBBSpinner } from 'bbb-ui-components-react';

<BBBSpinner />
<BBBSpinner size={32} />
<BBBSpinner size="2rem" />
<BBBSpinner strokeWidth={2} />
<BBBSpinner animate={false} />
<BBBSpinner color="inherit" />
<BBBSpinner ariaLabel={intl.formatMessage(messages.loading)} dataTest="chatLoader" />
```

## Props

| Prop         | Type             | Default | Description                                              |
|--------------|------------------|---------|----------------------------------------------------------|
| `size`       | number \| string | 48      | The width and height of the spinner (px or CSS string).  |
| `strokeWidth`| number           | 4       | The thickness of the spinner stroke.                     |
| `animate`   | boolean          | true   | If false, disables the animation.                         |
| `color`      | 'primary' \| 'inherit' | 'primary' | Stroke color: the theme's primary color, or the parent's text color (`currentColor`), e.g. inside a button. |
| `ariaLabel`  | string           | 'Loading' | Accessible name announced by screen readers; pass a translated string. |
| `dataTest`   | string           | -       | Value for the `data-test` attribute on the root element. |

## Accessibility

- Uses `role="progressbar"` and `aria-busy` for accessibility.
- The accessible name comes from `ariaLabel`, which defaults to the English "Loading"; translated apps should pass their own string.
- The SVG itself is `aria-hidden`; only the wrapper is announced.

