import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{n as i,t as a}from"./styled-components.browser.esm-CKnlYk7D.js";import{$ as o,Y as s,ct as c,g as l,h as u,ot as d,u as f}from"./palette-RWDLIcej.js";import{r as p,t as m}from"./sizing-D5Zn_27N.js";var h;function g(){return(g=e((()=>{i(),c(),p(),h=a.textarea`
  flex: 1;
  background: ${d};
  background-clip: padding-box;
  margin: 0;
  color: ${s};
  padding: calc(.3rem* 2.5) calc(.75rem* 1.25);
  resize: none;
  -webkit-transition: none;
  transition: none;
  border-radius: ${m};
  font-size: 1rem;
  line-height: 1;
  min-height: 2.5rem;
  max-height: 10rem;
  border: 1px solid ${f};
  overflow-y: hidden;
  margin: 0.3em;

  &::placeholder {
    color: ${o};
  }

  &:focus {
    outline: ${u} solid 2px;
    box-shadow: 0 0 0 2px ${l} inset 0 0 0 1px ${u};
  }
`})))()}function _({placeholder:e=``,rows:t=1,maxLength:n=250,autoFocus:r=!0,inputRef:i=void 0,onChange:a,onKeyDown:o,...s}){let c=(0,v.useRef)(null);return(0,v.useEffect)(()=>{r&&c.current&&c.current.focus()},[r]),v.createElement(h,{...s,rows:t,maxLength:n,ref:e=>{c.current=e,typeof i==`function`?i(e):i&&`current`in i&&(i.current=e)},placeholder:e,onChange:a,onKeyDown:o})}var v;function y(){return(y=e((()=>{v=t(r()),g()})))()}var b=n({Default:()=>S,MaxLength:()=>C,__namedExportsOrder:()=>w,default:()=>x}),x,S,C,w;function T(){return(T=e((()=>{y(),x={title:`Components/Form/BBBTextAreaInput`,id:`bbbtextareainput`,component:_,tags:[`autodocs`],argTypes:{value:{control:`text`,description:"The text in the field, when the app controls it. Use it together with `onChange`."},defaultValue:{control:!1,description:`The text in the field at first, when the app does not control it.`},disabled:{control:`boolean`,description:`When true, the field cannot be used.`},id:{control:!1,description:`Id of the textarea element, to connect a label to it.`},name:{control:!1,description:`Name of the field when a form is submitted.`},placeholder:{control:`text`,description:`Placeholder text shown when textarea is empty.`},rows:{control:`number`,description:`Initial number of visible text lines.`},maxLength:{control:`number`,description:`Maximum number of characters allowed.`},autoFocus:{control:`boolean`,description:`When true, the textarea is focused on mount.`},onChange:{control:!1,description:`Change event handler for the textarea.`},onKeyDown:{control:!1,description:`Keyboard event handler for the textarea.`}}},S={args:{placeholder:`Write something...`,rows:3}},C={args:{placeholder:`Max 100 chars`,maxLength:100}},w=[`Default`,`MaxLength`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { placeholder: 'Write something...', rows: 3 } }`,...S.parameters?.docs?.source},description:{story:`Renders the textarea with a custom placeholder and a taller initial row count.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { placeholder: 'Max 100 chars', maxLength: 100 } }`,...C.parameters?.docs?.source},description:{story:"Demonstrates capping input length via the `maxLength` prop.",...C.parameters?.docs?.description}}}})))()}export{T as n,b as t};