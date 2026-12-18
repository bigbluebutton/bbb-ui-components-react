import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-DZRRXYzX.js";import{i as r,r as i}from"./react-DTqPevTX.js";import{t as a}from"./jsx-runtime-CizlbKnx.js";import{a as o,c as s,o as c,s as l}from"./tokens-DWR9yiyB.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(n,{title:`Foundation/Type`,id:`type`}),`
`,(0,f.jsx)(t.h1,{id:`type`,children:`Type`}),`
`,(0,f.jsxs)(t.p,{children:[`Use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtypography--docs`,children:`BBBTypography`}),` for text, instead of setting its size and weight.`]}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-jsx`,children:`import { BBBTypography } from '@bigbluebutton/bbb-ui-components-react';

<BBBTypography variant="header">Participants</BBBTypography>
`})}),`
`,(0,f.jsx)(t.h2,{id:`how-type-works`,children:`How type works`}),`
`,(0,f.jsxs)(t.ol,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Tokens`}),` are single values: a family, a size or a weight. They are for code inside the library, and are not exported.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Text styles`}),` combine a size and a weight, and give them a role, such as panel titles.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Components`}),` apply a style for you. BBBTypography has a variant for each style it supports, and other components, such as BBButton, style their own text.`]}),`
`]}),`
`,(0,f.jsx)(t.p,{children:`In this example, two tokens make the style for panel titles.`}),`
`,(0,f.jsx)(l,{tokens:[`fontSizeDefault`,`fontWeightHard`],style:`Heading/Panel, in uppercase`,variant:`header`}),`
`,(0,f.jsx)(t.p,{children:`Choose a style by what the text is for, not by its size:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`Start with the `,(0,f.jsx)(t.code,{children:`default`}),` variant.`]}),`
`,(0,f.jsx)(t.li,{children:`Use a variant as it is. Don't adjust its size or weight.`}),`
`,(0,f.jsx)(t.li,{children:`Never use a token, or copy its value, in a product screen.`}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`tokens`,children:`Tokens`}),`
`,(0,f.jsx)(t.h3,{id:`family`,children:`Family`}),`
`,`
`,(0,f.jsx)(c,{kind:`fontFamily`,caption:`Font family`,rows:[{name:`fontFamily`,value:`"Nunito Sans", sans-serif`,purpose:`All interface text.`,figma:[`font/family`]}]}),`
`,`
`,(0,f.jsx)(t.p,{children:`The components do not set the font. They take it from the app, except for some fields.`}),`
`,(0,f.jsx)(t.h3,{id:`size`,children:`Size`}),`
`,`
`,(0,f.jsx)(c,{kind:`fontSize`,caption:`Font size`,rows:[{name:`fontSizeXSmall`,value:`0.75rem (12px)`,purpose:`Minimum supporting text and small labels. Nothing smaller.`,figma:[`font/size/xsmall`]},{name:`fontSizeSmall`,value:`0.875rem (14px)`,purpose:`Labels, descriptions and secondary text.`,figma:[`font/size/small`]},{name:`fontSizeDefault`,value:`1rem (16px)`,purpose:`Default text, panel titles and buttons.`,figma:[`font/size/default`]},{name:`fontSizeBig`,value:`1.125rem (18px)`,purpose:`Used by BBBToggle, BBBSlider and BBBToast. Elsewhere prefer fontSizeDefault.`,figma:[`font/size/big`]},{name:`fontSizeLarge`,value:`1.25rem (20px)`,purpose:`Live only in Figma. Large menus and captions over video.`,figma:[`font/size/large`]},{name:`fontSizeXLarge`,value:`1.5rem (24px)`,purpose:`Live only in Figma. Highlight titles, such as in empty states.`,figma:[`font/size/xlarge`]},{name:`fontSizeDisplay`,value:`2rem (32px)`,purpose:`Live only in Figma. Large numbers, such as timers. Not for text.`,figma:[`font/size/display`]}]}),`
`,`
`,(0,f.jsx)(t.h3,{id:`weight`,children:`Weight`}),`
`,`
`,(0,f.jsx)(c,{kind:`fontWeight`,caption:`Font weight`,rows:[{name:`fontWeightLight`,value:`400`,purpose:`Running text.`,figma:[`font/weight/regular`]},{name:`fontWeightDefault`,value:`600`,purpose:`Buttons, section titles and labels.`,figma:[`font/weight/semibold`]},{name:`fontWeightHard`,value:`700`,purpose:`Panel titles and selected items. Not for emphasis inside running text.`,figma:[`font/weight/bold`]}]}),`
`,`
`,(0,f.jsx)(t.h2,{id:`text-styles`,children:`Text styles`}),`
`,(0,f.jsx)(t.p,{children:`The line height is automatic.`}),`
`,(0,f.jsx)(t.h3,{id:`in-bbbtypography`,children:`In BBBTypography`}),`
`,(0,f.jsx)(o,{caption:`Text styles in BBBTypography`,rows:[{variant:`default`,size:`fontSizeDefault`,weight:`fontWeightLight`,use:`Default text, list and navigation items.`,name:`Body/Default`},{variant:`selected`,size:`fontSizeDefault`,weight:`fontWeightHard`,use:`Active items and card titles.`,name:`Body/Selected`},{variant:`text2`,size:`fontSizeSmall`,weight:`fontWeightLight`,use:`Labels, descriptions and chat messages. In the secondary text color.`,name:`Body/Text 2`},{variant:`text3`,size:`fontSizeXSmall`,weight:`fontWeightLight`,use:`Times and marks. In the secondary text color.`,name:`Body/Text 3`},{variant:`header`,size:`fontSizeDefault`,weight:`fontWeightHard`,use:`Panel and modal headers. In uppercase.`,name:`Heading/Panel`},{variant:`button`,size:`fontSizeDefault`,weight:`fontWeightDefault`,use:`Buttons and tabs.`,name:`Label/Button`}]}),`
`,(0,f.jsx)(t.h3,{id:`only-in-figma`,children:`Only in Figma`}),`
`,(0,f.jsx)(t.p,{children:`These have no variant yet, so don't choose them for a product screen.`}),`
`,(0,f.jsx)(o,{caption:`Text styles only in Figma`,rows:[{size:`fontSizeDefault`,weight:`fontWeightDefault`,use:`Groups inside panels and modals.`,name:`Heading/Section`},{size:`fontSizeXSmall`,weight:`fontWeightDefault`,use:`Names on video tiles, small badges and counters.`,name:`Label/Small`},{size:`fontSizeDisplay`,weight:`fontWeightDefault`,use:`Live only. Timers and durations, numbers only.`,name:`Heading/Display`},{size:`fontSizeXLarge`,weight:`fontWeightHard`,use:`Live only. Empty states and highlight titles, one per screen.`,name:`Heading/Highlight`},{size:`fontSizeLarge`,weight:`fontWeightLight`,use:`Live only. Large menus and captions over video.`,name:`Body/Large`}]}),`
`,(0,f.jsx)(t.h2,{id:`theming`,children:`Theming`}),`
`,(0,f.jsx)(t.p,{children:`A host page sets the font, and cannot override sizes or weights. Pixel values assume the browser's default text size.`})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),s()})))()}p();export{d as default};