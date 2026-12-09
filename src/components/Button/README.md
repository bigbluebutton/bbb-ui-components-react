# BBButton

The `BBButton` component is a versatile button that supports multiple layouts and styles. It can be rendered as a standard inline button, a circular icon button, a compact squared icon button, or a stacked button with an icon and a label.

![Demo](assets/example.png)

## Usage Examples

### Standard Button

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

<BBButton label="Click Here" onClick={() => (console.log('clicked'))}/>
```

### Standard Button with Icon Before or After the label

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { MdSettings } from 'react-icons/md';

<BBButton label="Click Here" iconStart={<MdSettings />} onClick={() => (console.log('clicked'))}/>
<BBButton label="Click Here" iconEnd={<MdSettings />} onClick={() => (console.log('clicked'))}/>
```

### Circular Button

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { MdFavorite } from 'react-icons/md';

<BBButton layout="circle" icon={<MdFavorite />} tooltipLabel="Favorite" onClick={() => (console.log('clicked'))}/>
```

### Squared Button

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { MdSend } from 'react-icons/md';

<BBButton layout="squared" icon={<MdSend />} ariaLabel="Send" onClick={() => (console.log('clicked'))}/>
```

### Stacked Button

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { MdPlayArrow } from 'react-icons/md';

<BBButton layout="stacked" icon={<MdPlayArrow size={30} />} label="Settings" onClick={() => (console.log('clicked'))}/>
```

### Submit Button

`BBButton` renders `type="button"` by default, so it never submits an enclosing `<form>`. Pass `type="submit"` to opt in:

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

<form onSubmit={handleSubmit}>
  <BBButton type="submit" label="Save" onClick={() => (console.log('clicked'))}/>
</form>
```

### Disabled Button with Tooltip

Useful to explain why a button is disabled. The tooltip shows on hover and keyboard focus, and its text is also exposed to screen readers as the button's description; when there is no `label`, `ariaLabel`, `ariaLabelledBy` or `children` (an icon-only button), it names the button instead.

A disabled button with a `tooltipLabel` stays in the tab order so keyboard users can reach the tooltip: it gets `aria-disabled="true"` instead of the native `disabled` attribute, keeps the disabled look, and ignores clicks, Enter and Space, without submitting its form when `type="submit"`. Without a `tooltipLabel`, a disabled button is natively disabled.

```jsx
import { BBButton } from 'bbb-ui-components-react';

<BBButton label="Start" disabled tooltipLabel="Pick a response type first" onClick={() => (console.log('clicked'))}/>
```

### Full-width Button

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

<BBButton label="Share" fullWidth onClick={() => (console.log('clicked'))}/>
```

### Toggle Button

Set `pressed` to make the button a toggle. It renders `aria-pressed`, and while `true` the button keeps a selected fill through hover and press. Leave it unset for a plain button. For a set of options where exactly one is selected, use [`BBBSegmentedControl`](../SegmentedControl/README.md).

```jsx
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';
import { MdMic, MdMicOff } from 'react-icons/md';

const [muted, setMuted] = useState(false);

<BBButton
  layout="circle"
  ariaLabel="Mute"
  pressed={muted}
  icon={muted ? <MdMicOff /> : <MdMic />}
  onClick={() => setMuted(!muted)}
/>
```

### Long Labels

`labelOverflow` sets what happens when the label doesn't fit the button's available width, for example a `fullWidth` button in a narrow container or a row of equal-width buttons. It has no visible effect while the label fits.

- `nowrap` (default): the label stays on one line. The button grows to fit it, or the label overflows when the button can't grow.
- `wrap`: the label breaks onto more lines, making the button taller.
- `ellipsis`: the label is truncated with an ellipsis, and the button can shrink below its label's width as a flex item. While truncated, hovering or focusing the button shows the full label in a tooltip, unless `tooltipLabel` is set.

```jsx
import styled from 'styled-components';
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

const RoomActionButton = styled(BBButton)`
  flex: 1 1 10rem;
`;

<BBButton label="Take presenter role" fullWidth labelOverflow="wrap" onClick={() => (console.log('clicked'))}/>
<RoomActionButton label="Call the moderator for help" labelOverflow="ellipsis" onClick={() => (console.log('clicked'))}/>
```

### Extending with `styled()`

`className` is forwarded to the root element (the `<button>`, or the wrapper `<div>` in the `stacked` layout), so `BBButton` can be extended with `styled()`. This is an escape hatch while `BBButton` is being adopted: prefer native props such as `fullWidth`, and open an issue for any override you find yourself repeating, so it can become a prop.

```jsx
import styled from 'styled-components';
import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

const FooterButton = styled(BBButton)`
  min-width: 8.5rem;
`;
```

## Props

| Property           | Type                                                              | Default           | Description                                                              |
| ------------------ | ----------------------------------------------------------------- | ----------------- | ---------------------------------------------------------------------- |
| `id`               | `string`                                                          | `''`              | The unique identifier for the button.                                  |
| `dataTest`         | `string`                                                          |                   | The 'data-test' attribute for testing purposes.                        |
| `label`            | `string`                                                          |                   | The text to be displayed on the button.                                |
| `tooltipLabel`     | `string`                                                          |                   | Text shown in a tooltip on hover and keyboard focus. When set, a disabled button stays focusable (`aria-disabled`) so the tooltip can be reached. |
| `tooltipPlacement` | `keyof typeof TOOLTIP_PLACEMENTS`                                 | `'top'`           | The placement of the tooltip.                                          |
| `onClick`          | `() => void`                                                      |                   | The function to be called when the button is clicked.                  |
| `onKeyDown`        | `(event: React.KeyboardEvent<HTMLButtonElement>) => void`         |                   | The function to be called when a key is pressed.                       |
| `ariaLabel`        | `string`                                                          | `''`              | The ARIA label for accessibility.                                      |
| `ariaLabelledBy`   | `string`                                                          | `''`              | The ARIA `aria-labelledby` for accessibility.                          |
| `ariaDescribedBy`  | `string`                                                          | `''`              | The ARIA `aria-describedby` for accessibility.                         |
| `color`            | `keyof typeof COLORS`                                             | `'primary'`       | The color of the button.                                               |
| `variant`          | `keyof typeof VARIANTS`                                           | `'primary'`       | The variant of the button.                                             |
| `size`             | `keyof typeof SIZES`                                              | `'medium'`        | The size of the button.                                                |
| `layout`           | `keyof typeof LAYOUTS`                                            | `'default'`       | The layout of the button.                                              |
| `type`             | `'button' \| 'submit' \| 'reset'`                                 | `'button'`        | The native `type` attribute of the `<button>`. Defaults to `'button'` so it never submits an enclosing form unless `'submit'` is passed explicitly. |
| `disabled`         | `boolean`                                                         | `false`           | If `true`, the button will be disabled. With a `tooltipLabel`, it uses `aria-disabled` instead of the native `disabled` attribute, so it stays focusable. |
| `pressed`          | `boolean`                                                         |                   | Makes the button a toggle: `true` or `false` renders `aria-pressed`, and `true` applies a selected fill, per `color`, that holds through hover and active and fades, rather than turning grey, when `disabled`. Leave it unset for a plain button. |
| `fullWidth`        | `boolean`                                                         | `false`           | If `true`, the button fills the width of its container, keeping its content centered. Used for 'default' layout. |
| `labelOverflow`    | `'nowrap' \| 'wrap' \| 'ellipsis'`                                | `'nowrap'`        | What happens when the label doesn't fit the button's available width: `nowrap` keeps it on one line, widening the button or overflowing it, `wrap` breaks it onto more lines, `ellipsis` truncates it and shows the full label as a tooltip unless `tooltipLabel` is set. Used for 'default' layout. |
| `className`        | `string`                                                          |                   | Class name forwarded to the root element (the `<button>`, or the wrapper `<div>` in the 'stacked' layout), so `styled(BBButton)` works. Escape hatch while BBButton is being adopted; prefer native props and open an issue for recurring needs. |
| `children`         | `React.ReactNode`                                                 |                   | The content of the button, typically used for the 'default' layout.    |
| `icon`             | `React.ReactNode`                                                 |                   | The icon to be displayed. Used for 'circle', 'squared' and 'stacked' layouts. |
| `iconStart`        | `React.ReactNode`                                                 |                   | The icon to be displayed at the start of the button. Used for 'default' layout.|
| `iconEnd`          | `React.ReactNode`                                                 |                   | The icon to be displayed at the end of the button. Used for 'default' layout. |
| `helperIcon`       | `React.ReactNode`                                                 |                   | The auxiliary icon to be displayed. Used for 'stacked' layout.         |
| `hideHelperIcon`   | `boolean`                                                         | `false`           | If `true`, the auxiliary icon will be hidden. Used for 'stacked' layout.|
| `helperOnClick`    | `(event: React.MouseEvent<HTMLDivElement \| HTMLButtonElement>) => void` |                   | The function to be called when the auxiliary icon is activated (click, Enter or Space). Makes the helper its own button, reachable with Tab. Used for 'stacked' layout. |
| `helperAriaLabel`  | `string`                                                          | `` `${ariaLabel \|\| label} helper` `` | Accessible name of the clickable helper, naming its action (e.g. "More options"). Used only with `helperOnClick`. |
| `showFeedback`     | `boolean`                                                         | `false`           | If `true`, temporarily shows `feedbackContent` in place of the button's own label/icon for `feedbackDuration` after `onClick` fires. |
| `feedbackContent`  | `React.ReactNode`                                                 | `<MdCheckCircle />` | Content rendered while the click feedback is visible (e.g. a checkmark icon and "Copied"). |
| `feedbackDuration` | `number`                                                          | `2000`            | How long, in milliseconds, the click feedback stays visible.           |
