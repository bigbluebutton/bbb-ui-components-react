import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CM61nX9u.js";import{A as r,D as i,E as a,M as o,N as s,c,i as l,j as u,l as d}from"./palette-WHAteEx1.js";import{r as f,t as p}from"./sizing-BtiHhsQi.js";var m;function h(){return(h=e((()=>{s(),u(),f(),m=o.textarea`
  flex: 1;
  background: ${r};
  background-clip: padding-box;
  margin: 0;
  color: ${a};
  padding: calc(.3rem* 2.5) calc(.75rem* 1.25);
  resize: none;
  -webkit-transition: none;
  transition: none;
  border-radius: ${p};
  font-size: 1rem;
  line-height: 1;
  min-height: 2.5rem;
  max-height: 10rem;
  border: 1px solid ${l};
  overflow-y: hidden;
  margin: 0.3em;

  &::placeholder {
    color: ${i};
  }

  &:focus {
    outline: ${c} solid 2px;
    box-shadow: 0 0 0 2px ${d} inset 0 0 0 1px ${c};
  }
`})))()}function g({placeholder:e=``,rows:t=1,maxLength:n=250,autoFocus:r=!0,inputRef:i=void 0,onChange:a,onKeyDown:o,...s}){let c=(0,_.useRef)(null);return(0,_.useEffect)(()=>{r&&c.current&&c.current.focus()},[r]),_.createElement(m,{...s,rows:t,maxLength:n,ref:e=>{c.current=e,typeof i==`function`?i(e):i&&`current`in i&&(i.current=e)},placeholder:e,onChange:a,onKeyDown:o})}var _;function v(){return(v=e((()=>{_=t(n()),h()})))()}var y,b,x,S;function C(){return(C=e((()=>{v(),y={title:`Components/Form/BBBTextAreaInput`,id:`bbbtextareainput`,component:g,tags:[`autodocs`],argTypes:{placeholder:{control:`text`,description:`Placeholder text shown when textarea is empty.`},rows:{control:`number`,description:`Initial number of visible text lines.`},maxLength:{control:`number`,description:`Maximum number of characters allowed.`},autoFocus:{control:`boolean`,description:`When true, the textarea is focused on mount.`},onChange:{control:!1,description:`Change event handler for the textarea.`},onKeyDown:{control:!1,description:`Keyboard event handler for the textarea.`}}},b={args:{placeholder:`Write something...`,rows:3}},x={args:{placeholder:`Max 100 chars`,maxLength:100}},S=[`Default`,`MaxLength`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { placeholder: 'Write something...', rows: 3 } }`,...b.parameters?.docs?.source},description:{story:`Renders the textarea with a custom placeholder and a taller initial row count.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { placeholder: 'Max 100 chars', maxLength: 100 } }`,...x.parameters?.docs?.source},description:{story:"Demonstrates capping input length via the `maxLength` prop.",...x.parameters?.docs?.description}}}})))()}C();export{b as Default,x as MaxLength,S as __namedExportsOrder,y as default};