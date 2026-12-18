import{n as e,r as t}from"./rolldown-runtime-BCiCTKAo.js";import{a as n,i as r,n as i,o as a,r as o,s,t as c}from"./component-B0z0R9mI.js";var l=t({Default:()=>d,Disabled:()=>h,DisabledWithTooltip:()=>_,Round:()=>f,WithHelperText:()=>p,WithHelperTextOnTheLeft:()=>m,WithTooltip:()=>g,__namedExportsOrder:()=>v,default:()=>u}),u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),s(),u={title:`Components/Form/BBBCheckbox`,id:`bbbcheckbox`,component:c,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Text label displayed next to the checkbox.`},layout:{control:`select`,options:n,description:`Position of the label relative to the checkbox.`,table:{defaultValue:{summary:`${o}`}}},helperText:{control:`text`,description:`Secondary text displayed below the label; it is also exposed as the checkbox's accessible description.`},round:{control:`boolean`,description:`When true, renders the checkbox as a round radio-style control.`},disabled:{control:`boolean`,description:`When true, disables the checkbox and dims its label.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled checkbox stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:a,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${r}`}}},ariaLabel:{control:`text`,description:`Accessible name for the checkbox.`},dataTest:{control:`text`,description:"`data-test` attribute on the underlying `<input>` element."}}},d={args:{label:`Checkbox label`}},f={args:{label:`Round Checkbox`,round:!0}},p={args:{label:`Mirror my webcam`,helperText:`Only you see the mirrored image`}},m={args:{label:`Mirror my webcam`,helperText:`Only you see the mirrored image`,layout:`left`}},h={args:{label:`Disabled Checkbox`,disabled:!0}},g={args:{label:`Checkbox with tooltip`,tooltipLabel:`Extra information about this option`}},_={args:{label:`Unavailable option`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},v=[`Default`,`Round`,`WithHelperText`,`WithHelperTextOnTheLeft`,`Disabled`,`WithTooltip`,`DisabledWithTooltip`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox label',
  },
}`,...d.parameters?.docs?.source},description:{story:`Basic checkbox with a label, using the default layout.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Round Checkbox',
    round: true,
  },
}`,...f.parameters?.docs?.source},description:{story:"Renders the checkbox as a round radio-style control via the `round` prop.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mirror my webcam',
    helperText: 'Only you see the mirrored image',
  },
}`,...p.parameters?.docs?.source},description:{story:"Adds secondary text below the label via `helperText`.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mirror my webcam',
    helperText: 'Only you see the mirrored image',
    layout: 'left',
  },
}`,...m.parameters?.docs?.source},description:{story:`Places the label and its helper text to the left of the checkbox.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled Checkbox',
    disabled: true,
  },
}`,...h.parameters?.docs?.source},description:{story:`Disabled checkbox: the box and the label are dimmed and the label shows a not-allowed cursor.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox with tooltip',
    tooltipLabel: 'Extra information about this option',
  },
}`,...g.parameters?.docs?.source},description:{story:"Shows a tooltip on hover and keyboard focus via `tooltipLabel`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Unavailable option',
    disabled: true,
    tooltipLabel: 'Only moderators can change this option',
  },
}`,..._.parameters?.docs?.source},description:{story:`Disabled checkbox that stays keyboard-focusable so its tooltip can explain why the option is unavailable.`,..._.parameters?.docs?.description}}}})))()}export{l as n,y as r,p as t};