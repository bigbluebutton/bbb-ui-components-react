import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-DiT-4ePa.js";import{i as r,r as i}from"./react-C_lGxlHX.js";import{t as a}from"./jsx-runtime-szGcXQUq.js";import{i as o,r as s}from"./tokens-Bs75kLCy.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Foundation/Radius`,id:`radius`}),`
`,(0,u.jsx)(t.h1,{id:`radius`,children:`Radius`}),`
`,(0,u.jsx)(t.p,{children:`Use a radius token to round the corners of an element, instead of a fixed value.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-jsx`,children:`import { borderRadiusSmall } from '@bigbluebutton/bbb-ui-components-react';

const Card = styled.div\`
  border-radius: \${borderRadiusSmall};
\`;
`})}),`
`,(0,u.jsx)(t.p,{children:`Unlike colors, a host page cannot override the radius. Pixel values assume the browser's default text size.`}),`
`,`
`,(0,u.jsx)(s,{kind:`radius`,caption:`Border radius`,rows:[{name:`borderRadiusNone`,value:`0px`,purpose:`No rounding, for items that fill the full width of a rounded container, such as menu items.`,figma:[`radius/none`]},{name:`borderRadiusSmall`,value:`0.5rem (8px)`,purpose:`Elements up to about 40px, such as list items, tooltips and square icon buttons.`,figma:[`radius/small`]},{name:`borderRadiusDefault`,value:`1rem (16px)`,purpose:`Medium controls and containers, about 40 to 600px, such as buttons, fields, cards and modals.`,figma:[`radius/default`]},{name:`borderRadiusLarge`,value:`1.5rem (24px)`,purpose:`Live only in Figma. Large containers where borderRadiusDefault feels small. Use sparingly.`,figma:[`radius/large`]},{name:`borderRadiusXLarge`,value:`3rem (48px)`,purpose:`Containers as tall as the screen, such as a sidebar.`,figma:[`radius/xlarge`]},{name:`borderRadiusFull`,value:`9999px`,purpose:`Circles and pills, such as avatars, badges and circular buttons. Use it instead of half the size.`,figma:[`radius/full`]}]}),`
`,`
`,(0,u.jsx)(t.h2,{id:`choose-a-radius`,children:`Choose a radius`}),`
`,(0,u.jsx)(t.p,{children:`The larger the surface, the larger its radius.`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Up to about 40px tall:`}),` `,(0,u.jsx)(t.code,{children:`borderRadiusSmall`}),`, or `,(0,u.jsx)(t.code,{children:`borderRadiusFull`}),` if it is circular.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`About 40 to 600px:`}),` `,(0,u.jsx)(t.code,{children:`borderRadiusDefault`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`As tall as the screen:`}),` `,(0,u.jsx)(t.code,{children:`borderRadiusXLarge`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`One element inside another:`}),` the inner radius is the outer one minus the padding between them. For example, a menu with `,(0,u.jsx)(t.code,{children:`borderRadiusSmall`}),` has items with `,(0,u.jsx)(t.code,{children:`borderRadiusNone`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A ring around an element:`}),` the radius of the element plus the thickness of the ring.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:`Don't use values outside the scale, such as 4, 10 or 12px, or a radius meant for a larger surface.`}),`
`,(0,u.jsx)(t.p,{children:`Some components do not follow these rules yet.`})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};