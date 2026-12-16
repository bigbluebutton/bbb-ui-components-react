import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-BQMzJM_j.js";import{t as i}from"./jsx-runtime-BfpoynUU.js";import{n as a,t as o}from"./component-CeGCkWgV.js";import{n as s,t as c}from"./component-DTP3HVba.js";var l=n({Controlled:()=>g,Default:()=>m,Uncontrolled:()=>h,WithoutCloseButton:()=>_,__namedExportsOrder:()=>v,default:()=>f}),u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{u=t(r()),s(),a(),d=i(),f={title:`Components/Feedback/BBBHint`,id:`bbbhint`,component:c,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Main text content of the hint.`},title:{control:`text`,description:`Optional title shown in the header; when set, label renders as a separate line below instead of inline.`},icon:{control:!1,description:`Optional icon node displayed next to the title or label.`},open:{control:`boolean`,description:`Whether the hint is visible. Omit to let the hint manage its own visibility, closing itself when the close button is clicked; pass a boolean to control visibility externally.`},onRequestClose:{control:!1,description:`Callback fired when the close button is clicked, in both controlled and uncontrolled mode.`},hideCloseButton:{control:`boolean`,description:`Hides the close (X) button, for hints that shouldn't be manually dismissed.`},children:{control:!1,description:`Optional additional content rendered under the label.`}}},p=e=>{let[t,n]=(0,u.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`,alignItems:`flex-start`},children:[(0,d.jsx)(o,{label:`Reopen hint`,onClick:()=>n(!0)}),(0,d.jsx)(c,{...e,open:t,onRequestClose:()=>n(!1)})]})},m={args:{label:`Helpful hint`}},h={args:{title:`Uncontrolled`,label:`This hint manages its own visibility and closes itself when the close button is clicked.`}},g={args:{title:`Controlled`,label:`This hint's visibility is controlled externally via the open prop.`},render:e=>(0,d.jsx)(p,{...e})},_={args:{title:`No close button`,label:`This hint cannot be manually dismissed.`,hideCloseButton:!0}},v=[`Default`,`Uncontrolled`,`Controlled`,`WithoutCloseButton`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Helpful hint',
  },
}`,...m.parameters?.docs?.source},description:{story:`Basic hint rendering with only a label and the default info icon.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Uncontrolled',
    label: 'This hint manages its own visibility and closes itself when the close button is clicked.',
  },
}`,...h.parameters?.docs?.source},description:{story:"Uncontrolled hint (no `open` prop): it manages its own visibility and closes itself when dismissed.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Controlled',
    label: "This hint's visibility is controlled externally via the open prop.",
  },
  render: (args) => <ControlledHintStory {...args} />,
}`,...g.parameters?.docs?.source},description:{story:"Controlled hint: visibility is driven by the `open` prop, so the parent decides when it reappears.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'No close button',
    label: 'This hint cannot be manually dismissed.',
    hideCloseButton: true,
  },
}`,..._.parameters?.docs?.source},description:{story:"Hint with `hideCloseButton`: no close (X) button, for hints that shouldn't be manually dismissed.",..._.parameters?.docs?.description}}}})))()}export{l as n,y as r,h as t};