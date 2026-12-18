import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-BY5vccqM.js";import{i as r,r as i}from"./react-DEtLa2h7.js";import{t as a}from"./jsx-runtime-CwKNI32s.js";import{n as o,t as s}from"./tokens-DU8unZBc.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Foundation/Spacing`,id:`spacing`}),`
`,(0,u.jsx)(t.h1,{id:`spacing`,children:`Spacing`}),`
`,(0,u.jsx)(t.p,{children:`Use a spacing token for the space around and between elements, instead of a fixed value.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-jsx`,children:`import { spacingMedium } from '@bigbluebutton/bbb-ui-components-react';

const Card = styled.div\`
  padding: \${spacingMedium};
\`;
`})}),`
`,(0,u.jsx)(t.p,{children:`Unlike colors, a host page cannot override spacing. Pixel values assume the browser's default text size.`}),`
`,`
`,(0,u.jsx)(s,{kind:`spacing`,caption:`Spacing`,rows:[{name:`spacingNone`,value:`0px`,purpose:`No space.`,figma:[`spacing/0`]},{name:`spacingXSmall`,value:`0.25rem (4px)`,purpose:`Minimum space, such as between a short icon and its text, or the vertical padding of pills and tooltips.`,figma:[`spacing/xsmall`]},{name:`spacingSmall`,value:`0.5rem (8px)`,purpose:`Between related items, such as list items, menu items and icons in a group.`,figma:[`spacing/small`]},{name:`spacingSmallMedium`,value:`0.75rem (12px)`,purpose:`Between a title and its content inside a section.`,figma:[`spacing/small-medium`]},{name:`spacingMedium`,value:`1rem (16px)`,purpose:`Padding of medium components, such as fields and cards, and the default space between elements.`,figma:[`spacing/medium`]},{name:`spacingMediumLarge`,value:`1.25rem (20px)`,purpose:`Occasional use. Prefer spacingMedium or spacingLarge.`,figma:[`spacing/medium-large`]},{name:`spacingLarge`,value:`1.5rem (24px)`,purpose:`Padding of panels and modals, and the space between sections.`,figma:[`spacing/large`]},{name:`spacingXLarge`,value:`2rem (32px)`,purpose:`Between large groups.`,figma:[`spacing/xlarge`]},{name:`spacingXXLarge`,value:`3rem (48px)`,purpose:`Between page blocks.`,figma:[`spacing/xxlarge`]}]}),`
`,`
`,(0,u.jsx)(t.h2,{id:`padding`,children:`Padding`}),`
`,(0,u.jsx)(t.p,{children:`Use these for what you build yourself. The library's components set their own padding, so don't change it.`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Panel:`}),` `,(0,u.jsx)(t.code,{children:`spacingLarge`}),` on all sides.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Card:`}),` `,(0,u.jsx)(t.code,{children:`spacingMedium`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Actions bar:`}),` `,(0,u.jsx)(t.code,{children:`spacingMedium`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Menu item:`}),` no vertical padding, and `,(0,u.jsx)(t.code,{children:`spacingMedium`}),` (compact) or `,(0,u.jsx)(t.code,{children:`spacingLarge`}),` (large) at the sides.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Tooltip:`}),` `,(0,u.jsx)(t.code,{children:`spacingXSmall`}),` vertical, `,(0,u.jsx)(t.code,{children:`spacingSmall`}),` at the sides.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Badge:`}),` no vertical padding, `,(0,u.jsx)(t.code,{children:`spacingSmallMedium`}),` at the sides.`]}),`
`]}),`
`,(0,u.jsx)(t.p,{children:`The larger the surface, the larger its padding. Use the same padding on all sides unless the element is listed above with different ones, and the same padding every time an element is repeated.`}),`
`,(0,u.jsx)(t.h2,{id:`gaps`,children:`Gaps`}),`
`,(0,u.jsx)(t.p,{children:`The gap shows how closely things are related: the less related, the larger the gap. Don't use one gap for items and for the groups they belong to, because people can no longer see the groups.`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Short icon and its text:`}),` `,(0,u.jsx)(t.code,{children:`spacingXSmall`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Items of one list or group, such as options:`}),` `,(0,u.jsx)(t.code,{children:`spacingSmall`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Section title and its content:`}),` `,(0,u.jsx)(t.code,{children:`spacingSmallMedium`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Buttons in an actions bar or a modal footer:`}),` `,(0,u.jsx)(t.code,{children:`spacingMedium`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Buttons in a side panel's footer:`}),` use `,(0,u.jsx)(t.a,{href:`./?path=/docs/bbbbuttongroup--docs`,children:`BBBButtonGroup`}),` with the `,(0,u.jsx)(t.code,{children:`footer`}),` prop. It sets its own gaps and adds the divider above the buttons.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Groups, and panels side by side:`}),` `,(0,u.jsx)(t.code,{children:`spacingMedium`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Sections inside a panel or modal:`}),` `,(0,u.jsx)(t.code,{children:`spacingLarge`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Page blocks:`}),` `,(0,u.jsx)(t.code,{children:`spacingXXLarge`}),`.`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[`When nothing here fits, use `,(0,u.jsx)(t.code,{children:`spacingMedium`}),`. When two values fit, prefer a multiple of 8px.`]})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};