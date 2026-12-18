import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-xxT4Y07K.js";import{i as r,r as i}from"./react-BNlqH6DV.js";import{t as a}from"./jsx-runtime-DfMlpPsK.js";import{n as o,t as s}from"./tokens-BLLjctIZ.js";function c(e){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Foundation/Shadow`,id:`shadow`}),`
`,(0,u.jsx)(t.h1,{id:`shadow`,children:`Shadow`}),`
`,(0,u.jsx)(t.p,{children:`A shadow shows what sits above the page. The more an element covers, the stronger its shadow. Use a shadow token instead of a fixed value.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-jsx`,children:`import { shadowFloating } from '@bigbluebutton/bbb-ui-components-react';

const Menu = styled.div\`
  box-shadow: \${shadowFloating};
\`;
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsx)(t.li,{children:`Use one shadow per surface. The strongest belongs to the element on top.`}),`
`,(0,u.jsx)(t.li,{children:`Don't put a shadow on an element that is part of the page, such as a card in a list.`}),`
`,(0,u.jsx)(t.li,{children:`Don't make a shadow stronger on a dark background, where it is barely visible. Let the contrast of the surface separate it, with a border if needed.`}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`A host page can change the color of a shadow, but not its size. `,(0,u.jsx)(t.code,{children:`shadowWhiteboard`}),` is different: a host page sets the whole shadow with `,(0,u.jsx)(t.code,{children:`--shadow-whiteboard`}),`, so that it matches the whiteboard engine in use. The components do not all use these tokens yet.`]}),`
`,`
`,(0,u.jsx)(s,{kind:`shadow`,caption:`Shadow`,rows:[{name:`shadowSubtle`,value:`0 2px 4px 0 rgba(0, 35, 11, 0.2)`,purpose:`Small raised controls, such as a slider thumb or a send button.`,figma:[`Shadow/1 · Subtle`],cssVars:[`--color-shadow-default`]},{name:`shadowFloating`,value:`0 2px 12px 0 rgba(0, 35, 11, 0.2)`,purpose:`Menus, open lists and tooltips.`,figma:[`Shadow/2 · Floating`],cssVars:[`--color-shadow-default`]},{name:`shadowHighlight`,value:`0 4px 16px 0 rgba(0, 35, 11, 0.2)`,purpose:`Notifications over video.`,figma:[`Shadow/3 · Highlight`],cssVars:[`--color-shadow-default`]},{name:`shadowModal`,value:`4px 8px 8px 0 rgba(0, 0, 0, 0.2)`,purpose:`Modals and dialogs.`,figma:[`Shadow/4 · Modal`],cssVars:[`--color-shadow-strong`]},{name:`shadowWhiteboard`,value:`0 0 2px 0 rgba(0, 0, 0, 0.16), 0 2px 3px 0 rgba(0, 0, 0, 0.24), 0 2px 6px 0 rgba(0, 0, 0, 0.1), inset 0 0 0 1px #FFFFFF`,purpose:`Panels and buttons on the whiteboard, so that they match the whiteboard's own controls.`,figma:[`Shadow/Whiteboard (tldraw)`],cssVars:[`--shadow-whiteboard`]},{name:`shadowFocus`,value:`0 0 0 3px rgba(29, 101, 212, 0.15)`,purpose:`Ring around a focused field. Use it together with the colors.border.selected outline, never instead of it.`,figma:[`Focus/Ring`],cssVars:[`--color-border-focus-ring`]}]}),`
`]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};