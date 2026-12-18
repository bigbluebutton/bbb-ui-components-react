import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-DZRRXYzX.js";import{i as r,r as i}from"./react-DTqPevTX.js";import{t as a}from"./jsx-runtime-CizlbKnx.js";import{c as o,n as s,o as c,r as l}from"./tokens-DWR9yiyB.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{title:`Foundation/Spacing`,id:`spacing`}),`
`,(0,f.jsx)(t.h1,{id:`spacing`,children:`Spacing`}),`
`,(0,f.jsx)(t.p,{children:`Use a spacing token for the space around and between elements, instead of a fixed value.`}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-jsx`,children:`import { spacingMedium } from '@bigbluebutton/bbb-ui-components-react';

const Card = styled.div\`
  padding: \${spacingMedium};
\`;
`})}),`
`,(0,f.jsx)(t.h2,{id:`how-spacing-works`,children:`How spacing works`}),`
`,(0,f.jsxs)(t.ol,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`The scale`}),` is one set of sizes, as tokens. Spacing has no semantic or component tokens, as color has.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`The rules`}),` give each size its role: the padding inside an element, and the gap between two.`]}),`
`]}),`
`,(0,f.jsx)(t.p,{children:`In this panel, the more closely two parts are related, the smaller the gap between them.`}),`
`,(0,f.jsx)(s,{padding:`spacingLarge`,steps:[{part:`Section title`,gap:`spacingSmallMedium`},{part:`Option`,gap:`spacingSmall`},{part:`Another option`,gap:`spacingLarge`},{part:`Next section title`}]}),`
`,(0,f.jsx)(t.p,{children:`Choose a size by where it goes, not by how it looks:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Space inside an element:`}),` see `,(0,f.jsx)(t.a,{href:`#padding`,children:`Padding`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Space between elements:`}),` see `,(0,f.jsx)(t.a,{href:`#gaps`,children:`Gaps`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Nothing there fits:`}),` use `,(0,f.jsx)(t.code,{children:`spacingMedium`}),`. When two sizes fit, prefer a multiple of 8px.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`scale`,children:`Scale`}),`
`,(0,f.jsx)(t.p,{children:`Look a size up here after you have found it in the rules. The names are as in code, with the one in Figma beside each.`}),`
`,`
`,(0,f.jsx)(c,{kind:`spacing`,caption:`Spacing`,rows:[{name:`spacingNone`,value:`0px`,purpose:`No space.`,figma:[`spacing/0`]},{name:`spacingXSmall`,value:`0.25rem (4px)`,purpose:`Minimum space, such as between a short icon and its text, or the vertical padding of pills and tooltips.`,figma:[`spacing/xsmall`]},{name:`spacingSmall`,value:`0.5rem (8px)`,purpose:`Between related items, such as list items, menu items and icons in a group.`,figma:[`spacing/small`]},{name:`spacingSmallMedium`,value:`0.75rem (12px)`,purpose:`Between a title and its content inside a section.`,figma:[`spacing/small-medium`]},{name:`spacingMedium`,value:`1rem (16px)`,purpose:`Padding of medium components, such as fields and cards, and the default space between elements.`,figma:[`spacing/medium`]},{name:`spacingMediumLarge`,value:`1.25rem (20px)`,purpose:`Occasional use. Prefer spacingMedium or spacingLarge.`,figma:[`spacing/medium-large`]},{name:`spacingLarge`,value:`1.5rem (24px)`,purpose:`Padding of panels and modals, and the space between sections.`,figma:[`spacing/large`]},{name:`spacingXLarge`,value:`2rem (32px)`,purpose:`Between large groups.`,figma:[`spacing/xlarge`]},{name:`spacingXXLarge`,value:`3rem (48px)`,purpose:`Between page blocks.`,figma:[`spacing/xxlarge`]}]}),`
`,`
`,(0,f.jsx)(t.h2,{id:`padding`,children:`Padding`}),`
`,(0,f.jsx)(t.p,{children:`Use these for what you build yourself. The library's components set their own padding, so don't change it.`}),`
`,(0,f.jsx)(l,{kind:`padding`,caption:`Padding`,rows:[{use:`Panel`,token:`spacingLarge`},{use:`Card`,token:`spacingMedium`},{use:`Actions bar`,token:`spacingMedium`},{use:`Menu item, compact`,vertical:`spacingNone`,sides:`spacingMedium`},{use:`Menu item, large`,vertical:`spacingNone`,sides:`spacingLarge`},{use:`Tooltip`,vertical:`spacingXSmall`,sides:`spacingSmall`},{use:`Badge`,vertical:`spacingNone`,sides:`spacingSmallMedium`}]}),`
`,(0,f.jsx)(t.p,{children:`The larger the surface, the larger its padding. Use the same padding on all sides unless the element is listed above with different ones, and the same padding every time an element is repeated.`}),`
`,(0,f.jsx)(t.h2,{id:`gaps`,children:`Gaps`}),`
`,(0,f.jsx)(t.p,{children:`The gap shows how closely things are related: the less related, the larger the gap. Don't use one gap for items and for the groups they belong to, because people can no longer see the groups.`}),`
`,(0,f.jsx)(l,{kind:`gap`,caption:`Gaps`,rows:[{use:`Short icon and its text`,token:`spacingXSmall`},{use:`Items of one list or group, such as options`,token:`spacingSmall`},{use:`Section title and its content`,token:`spacingSmallMedium`},{use:`Buttons in an actions bar or a modal footer`,token:`spacingMedium`},{use:`Groups, and panels side by side`,token:`spacingMedium`},{use:`Sections inside a panel or modal`,token:`spacingLarge`},{use:`Page blocks`,token:`spacingXXLarge`}]}),`
`,(0,f.jsxs)(t.p,{children:[`For buttons in a side panel's footer, use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbbuttongroup--docs`,children:`BBBButtonGroup`}),` with the `,(0,f.jsx)(t.code,{children:`footer`}),` prop. It sets its own gaps and adds the divider above the buttons.`]}),`
`,(0,f.jsx)(t.h2,{id:`theming`,children:`Theming`}),`
`,(0,f.jsx)(t.p,{children:`Unlike colors, a host page cannot override spacing. Pixel values assume the browser's default text size.`})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),o()})))()}p();export{d as default};