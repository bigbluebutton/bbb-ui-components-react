# BBBSelect

The `BBBSelect` component is a customizable select input that wraps the Material-UI Select component, providing additional styling and features.

![Demo](assets/example.gif)

## Usage Example

### Basic Select

```jsx
import { BBBSelect } from 'bbb-ui-components-react';
import MenuItem from '@mui/material/MenuItem';

<BBBSelect title="Choose an option" defaultValue="">
  <MenuItem value="">
    <em>None</em>
  </MenuItem>
  <MenuItem value={10}>Ten</MenuItem>
  <MenuItem value={20}>Twenty</MenuItem>
  <MenuItem value={30}>Thirty</MenuItem>
</BBBSelect>
```

### Select with Icon

```jsx
import { BBBSelect } from 'bbb-ui-components-react';
import MenuItem from '@mui/material/MenuItem';
import { MdFilterList } from 'react-icons/md';

<BBBSelect title="Filter by" icon={<MdFilterList />} defaultValue={10}>
  <MenuItem value={10}>Option A</MenuItem>
  <MenuItem value={20}>Option B</MenuItem>
</BBBSelect>
```

## Testing

`dataTest` lands on the root element, and the element users interact with gets the same value suffixed with `-input`: the `<select>` in `native` mode, or the combobox otherwise.

```js
// native
await page.locator('[data-test="camera-quality-input"]').selectOption('high');
// default (MUI menu)
await page.locator('[data-test="guest-policy-input"]').click();
```

## Props

| Property      | Type                                   | Default | Description                                                                    |
| ------------- | -------------------------------------- | ------- | ------------------------------------------------------------------------------ |
| `title`       | `string`                               | `null`  | The text to be displayed as the label for the select input.                    |
| `icon`        | `React.ReactNode`                      | `null`  | An optional icon to be displayed inside the select wrapper.                    |
| `size`        | `'small' \| 'medium'`                  | `'medium'` | The height of the select: `'medium'` (3.5rem) or `'small'` (2rem, for toolbars and compact rows). |
| `ariaLabel`   | `string`                               |         | The accessible name for the select input, used when a visible title is not present. |
| `id`          | `string`                               | auto    | The `id` of the select (the `<select>` in `native` mode); auto-generated when omitted. |
| `labelId`     | `string`                               | auto    | The `id` of the element that labels the select; defaults to the title's id when `title` is set. |
| `dataTest`    | `string`                               |         | The `data-test` attribute for the root; the `<select>` (in `native` mode) or the combobox gets `${dataTest}-input`. |
| `children`    | `React.ReactNode`                      |         | The option elements (`MenuItem`) to be rendered inside the select.             |
| `...props`    | `MuiSelectProps`                       |         | Any other props from Material-UI's Select will be passed down.                 |
