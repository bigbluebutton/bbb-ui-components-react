import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CM61nX9u.js";import{t as r}from"./jsx-runtime-DOlOQ3ND.js";import{n as i,t as a}from"./component-BPlXw10s.js";import{n as o,t as s}from"./component-DqT2GmiB.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{c=t(n()),o(),i(),l=r(),u={title:`Components/Feedback/BBBHint`,id:`bbbhint`,component:s,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Main text content of the hint.`},title:{control:`text`,description:`Optional title shown in the header; when set, label renders as a separate line below instead of inline.`},icon:{control:!1,description:`Optional icon node displayed next to the title or label.`},open:{control:`boolean`,description:`Whether the hint is visible. Omit to let the hint manage its own visibility, closing itself when the close button is clicked; pass a boolean to control visibility externally.`},onRequestClose:{control:!1,description:`Callback fired when the close button is clicked, in both controlled and uncontrolled mode.`},hideCloseButton:{control:`boolean`,description:`Hides the close (X) button, for hints that shouldn't be manually dismissed.`},children:{control:!1,description:`Optional additional content rendered under the label.`}}},d=e=>{let[t,n]=(0,c.useState)(!0);return(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`,alignItems:`flex-start`},children:[(0,l.jsx)(a,{label:`Reopen hint`,onClick:()=>n(!0)}),(0,l.jsx)(s,{...e,open:t,onRequestClose:()=>n(!1)})]})},f={args:{label:`Helpful hint`}},p={args:{title:`Uncontrolled`,label:`This hint manages its own visibility and closes itself when the close button is clicked.`}},m={args:{title:`Controlled`,label:`This hint's visibility is controlled externally via the open prop.`},render:e=>(0,l.jsx)(d,{...e})},h={args:{title:`No close button`,label:`This hint cannot be manually dismissed.`,hideCloseButton:!0}},g=[`Default`,`Uncontrolled`,`Controlled`,`WithoutCloseButton`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Helpful hint',
  },
}`,...f.parameters?.docs?.source},description:{story:`Basic hint rendering with only a label and the default info icon.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Uncontrolled',
    label: 'This hint manages its own visibility and closes itself when the close button is clicked.',
  },
}`,...p.parameters?.docs?.source},description:{story:"Uncontrolled hint (no `open` prop): it manages its own visibility and closes itself when dismissed.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Controlled',
    label: "This hint's visibility is controlled externally via the open prop.",
  },
  render: (args) => <ControlledHintStory {...args} />,
}`,...m.parameters?.docs?.source},description:{story:"Controlled hint: visibility is driven by the `open` prop, so the parent decides when it reappears.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No close button',
    label: 'This hint cannot be manually dismissed.',
    hideCloseButton: true,
  },
}`,...h.parameters?.docs?.source},description:{story:"Hint with `hideCloseButton`: no close (X) button, for hints that shouldn't be manually dismissed.",...h.parameters?.docs?.description}}}})))()}_();export{m as Controlled,f as Default,p as Uncontrolled,h as WithoutCloseButton,g as __namedExportsOrder,u as default};