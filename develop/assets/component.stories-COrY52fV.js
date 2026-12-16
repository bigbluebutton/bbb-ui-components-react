import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./component-DPObbo4_.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),o(),c={title:`Components/Form/BBBCheckbox`,id:`bbbcheckbox`,component:s,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Text label displayed next to the checkbox.`},layout:{control:`select`,options:t,description:`Position of the label relative to the checkbox.`,table:{defaultValue:{summary:`${a}`}}},helperText:{control:`text`,description:`Secondary text displayed below the label; it is also exposed as the checkbox's accessible description.`},round:{control:`boolean`,description:`When true, renders the checkbox as a round radio-style control.`},disabled:{control:`boolean`,description:`When true, disables the checkbox and dims its label.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled checkbox stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:i,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${n}`}}},ariaLabel:{control:`text`,description:`Accessible name for the checkbox.`},dataTest:{control:`text`,description:"`data-test` attribute on the underlying `<input>` element."}}},l={args:{label:`Checkbox label`}},u={args:{label:`Round Checkbox`,round:!0}},d={args:{label:`Mirror my webcam`,helperText:`Only you see the mirrored image`}},f={args:{label:`Mirror my webcam`,helperText:`Only you see the mirrored image`,layout:`left`}},p={args:{label:`Disabled Checkbox`,disabled:!0}},m={args:{label:`Checkbox with tooltip`,tooltipLabel:`Extra information about this option`}},h={args:{label:`Unavailable option`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},g=[`Default`,`Round`,`WithHelperText`,`WithHelperTextOnTheLeft`,`Disabled`,`WithTooltip`,`DisabledWithTooltip`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox label',
  },
}`,...l.parameters?.docs?.source},description:{story:`Basic checkbox with a label, using the default layout.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Round Checkbox',
    round: true,
  },
}`,...u.parameters?.docs?.source},description:{story:"Renders the checkbox as a round radio-style control via the `round` prop.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mirror my webcam',
    helperText: 'Only you see the mirrored image',
  },
}`,...d.parameters?.docs?.source},description:{story:"Adds secondary text below the label via `helperText`.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mirror my webcam',
    helperText: 'Only you see the mirrored image',
    layout: 'left',
  },
}`,...f.parameters?.docs?.source},description:{story:`Places the label and its helper text to the left of the checkbox.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled Checkbox',
    disabled: true,
  },
}`,...p.parameters?.docs?.source},description:{story:`Disabled checkbox: the box and the label are dimmed and the label shows a not-allowed cursor.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox with tooltip',
    tooltipLabel: 'Extra information about this option',
  },
}`,...m.parameters?.docs?.source},description:{story:"Shows a tooltip on hover and keyboard focus via `tooltipLabel`.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Unavailable option',
    disabled: true,
    tooltipLabel: 'Only moderators can change this option',
  },
}`,...h.parameters?.docs?.source},description:{story:`Disabled checkbox that stays keyboard-focusable so its tooltip can explain why the option is unavailable.`,...h.parameters?.docs?.description}}}})))()}_();export{l as Default,p as Disabled,h as DisabledWithTooltip,u as Round,d as WithHelperText,f as WithHelperTextOnTheLeft,m as WithTooltip,g as __namedExportsOrder,c as default};