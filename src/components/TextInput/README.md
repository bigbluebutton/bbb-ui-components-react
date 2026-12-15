# BBBTextInput

The `BBBTextInput` component provides a styled, single-line text input field that supports icons, custom validation, and all standard input attributes.

![Demo](assets/example.png)

## Usage Example

### Text Input with label and placeholder
```jsx
import { BBBTextInput } from 'bbb-ui-components-react';

<BBBTextInput label="Username" placeholder="Enter your username" />
```

### Text Input with label, placeholder and a helper text
```jsx
import { BBBTextInput } from 'bbb-ui-components-react';

<BBBTextInput label="Username" placeholder="Enter your username" helperText="Write here your username" />
```

### Text Input with label and placeholder and error state
```jsx
import { BBBTextInput } from 'bbb-ui-components-react';

<BBBTextInput error label="Username" placeholder="Enter your username" />
```

## Props

| Property      | Type                                              | Default | Description                                                              |
| ------------- | ------------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| `label`       | `string`                                          |         | Visible `<label>` linked to the input (its accessible name).             |
| `helperText`  | `string`                                          |         | Text displayed below the input, linked to it with `aria-describedby`.    |
| `error`       | `boolean`                                         |         | If `true`, shows the error state and sets `aria-invalid` on the input.   |
| `placeholder` | `string`                                          |         | The placeholder text to be displayed when the input is empty.          |
| `disabled`    | `boolean`                                         | `false` | If `true`, the input field will be disabled.                           |
| `inputRef`    | `React.Ref<HTMLInputElement>`                     |         | A ref to be forwarded to the underlying `input` element.               |
| `onChange`    | `(event: React.ChangeEvent<HTMLInputElement>) => void` |         | Callback fired when the value is changed.                              |
| `...props`    | `TextFieldProps`                                  |         | Any other props are passed down to Material-UI's `TextField`.            |
