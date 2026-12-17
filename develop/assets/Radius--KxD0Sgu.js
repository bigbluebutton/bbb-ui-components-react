import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-BM4qez4i.js";import{i as r,r as i}from"./react-sn7-Buhb.js";import{t as a}from"./jsx-runtime-DaQajvJJ.js";import{n as o,t as s}from"./tokens-CG9WDsNQ.js";function c(e){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Foundation/Radius`,id:`radius`}),`
`,(0,u.jsx)(t.h1,{id:`radius`,children:`Radius`}),`
`,(0,u.jsx)(t.p,{children:`Use a radius token to round the corners of an element, instead of a fixed value.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-jsx`,children:`import { borderRadiusSmall } from '@bigbluebutton/bbb-ui-components-react';

const Card = styled.div\`
  border-radius: \${borderRadiusSmall};
\`;
`})}),`
`,(0,u.jsx)(t.p,{children:`Unlike colors, a host page cannot override the radius. Pixel values assume the browser's default text size.`}),`
`,`
`,(0,u.jsx)(s,{kind:`radius`,caption:`Border radius`,rows:[{name:`borderRadiusSmall`,value:`0.5rem (8px)`,purpose:`Elements up to about 40px, such as list items, tooltips and square icon buttons.`,figma:[`radius/small`]},{name:`borderRadiusDefault`,value:`1rem (16px)`,purpose:`Medium controls and containers, about 40 to 600px, such as buttons, fields, cards and modals.`,figma:[`radius/default`]},{name:`borderRadiusXLarge`,value:`3rem (48px)`,purpose:`Containers as tall as the screen, such as a sidebar.`,figma:[`radius/xlarge`]},{name:`borderRadiusFull`,value:`9999px`,purpose:`Circles and pills, such as avatars, badges and circular buttons. Use it instead of half the size.`,figma:[`radius/full`]}]}),`
`]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};