import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-DNDvaZCx.js";import{i as r,r as i}from"./react-flidCGR7.js";import{t as a}from"./jsx-runtime-Dpqj0vv4.js";import{n as o,t as s}from"./tokens-DR1GbFBk.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Foundation/Color`,id:`color`}),`
`,(0,u.jsx)(t.h1,{id:`color`,children:`Color`}),`
`,(0,u.jsx)(t.p,{children:`Use a color token instead of a fixed value, so that a change to the token, or a host page's theme, reaches every screen.`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-jsx`,children:`import { colors } from '@bigbluebutton/bbb-ui-components-react/colors';

const Card = styled.div\`
  color: \${colors.text.default};
  background: \${colors.background.white};
\`;
`})}),`
`,(0,u.jsx)(t.p,{children:`To change a color in a host page, set one of its CSS variables. The samples below show the colors in use now. The default value applies when none of the variables is set.`}),`
`,`
`,(0,u.jsx)(t.h2,{id:`background`,children:`Background`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Background colors`,rows:[{name:`colors.background.blue`,value:`#E5EFFB`,cssVars:[`--color-background-blue`,`--color-brand-light`]},{name:`colors.background.light`,value:`#F4F6FA`,cssVars:[`--color-background-light`,`--color-light-gray`]},{name:`colors.background.white`,value:`#FFFFFF`,cssVars:[`--color-background-white`,`--color-white`,`--color-neutral-white`]}]}),`
`,(0,u.jsx)(t.h2,{id:`border`,children:`Border`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Border colors`,rows:[{name:`colors.border.default`,value:`#B0BDC9`,cssVars:[`--default-border`,`--color-border-default`,`--color-neutral-3`]},{name:`colors.border.error`,value:`#DF2721`,cssVars:[`--color-border-error`,`--color-error`]},{name:`colors.border.focusRing`,value:`rgba(29, 101, 212, 0.15)`,cssVars:[`--color-border-focus-ring`]},{name:`colors.border.selected`,value:`#0F70D7`,cssVars:[`--color-border-selected`,`--color-primary`,`--color-brand-1`]}]}),`
`,(0,u.jsx)(t.h2,{id:`brand`,children:`Brand`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Brand colors`,rows:[{name:`colors.brand.brand1`,value:`#0F70D7`,cssVars:[`--color-primary`,`--color-brand-1`]},{name:`colors.brand.brand2`,value:`#0F70D7`,cssVars:[`--color-brand-2`,`--color-brand-1`]},{name:`colors.brand.brand3`,value:`#0F70D7`,cssVars:[`--color-brand-3`,`--color-brand-1`]},{name:`colors.brand.aux`,value:`#E5EFFB`,cssVars:[`--color-brand-aux`,`--color-hover-light`,`--color-brand-light`]},{name:`colors.brand.light`,value:`#E5EFFB`,cssVars:[`--color-blue-aux`,`--color-brand-light`]}]}),`
`,(0,u.jsx)(t.h2,{id:`neutral`,children:`Neutral`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Neutral colors`,rows:[{name:`colors.neutral.darkGray`,value:`#393C48`,cssVars:[`--color-dark-gray`]},{name:`colors.neutral.gray`,value:`#4E5A66`,cssVars:[`--color-gray`]},{name:`colors.neutral.lightGray`,value:`#F4F6FA`,cssVars:[`--color-light-gray`]},{name:`colors.neutral.neutral1`,value:`#616C80`,cssVars:[`--color-neutral-1`]},{name:`colors.neutral.neutral2`,value:`#717C91`,cssVars:[`--color-neutral-2`]},{name:`colors.neutral.neutral3`,value:`#B0BDC9`,cssVars:[`--color-neutral-3`]},{name:`colors.neutral.neutral4`,value:`#DCE4EC`,cssVars:[`--color-neutral-4`]},{name:`colors.neutral.white`,value:`#FFFFFF`,cssVars:[`--color-white`,`--color-neutral-white`]}]}),`
`,(0,u.jsx)(t.h2,{id:`semantic`,children:`Semantic`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Semantic colors`,rows:[{name:`colors.semantic.error`,value:`#DF2721`,cssVars:[`--color-danger`,`--color-error`]},{name:`colors.semantic.errorDark`,value:`#AE1010`,cssVars:[`--color-danger-dark`,`--color-error-dark`]},{name:`colors.semantic.success`,value:`#2DD36F`,cssVars:[`--color-success`]},{name:`colors.semantic.warning`,value:`#F59240`,cssVars:[`--color-warning`]}]}),`
`,(0,u.jsx)(t.h2,{id:`hover`,children:`Hover`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Hover colors`,rows:[{name:`colors.hover.dark`,value:`#0C57A7`,cssVars:[`--color-hover-dark`]},{name:`colors.hover.light`,value:`#D4E5FA`,cssVars:[`--color-hover-light`]},{name:`colors.hover.neutral`,value:`#DCE4EC`,cssVars:[`--color-hover-neutral`,`--color-neutral-4`]}]}),`
`,(0,u.jsx)(t.h2,{id:`icon`,children:`Icon`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Icon colors`,rows:[{name:`colors.icon.blue`,value:`#0F70D7`,cssVars:[`--color-icon-blue`,`--color-brand-1`]},{name:`colors.icon.default`,value:`#717C91`,cssVars:[`--color-icon-default`,`--color-neutral-2`]},{name:`colors.icon.defaultDark`,value:`rgba(255, 255, 255, 0.35)`,cssVars:[`--color-icon-default-dark`]},{name:`colors.icon.white`,value:`#FFFFFF`,cssVars:[`--color-icon-white`,`--color-white`,`--color-neutral-white`]}]}),`
`,(0,u.jsx)(t.h2,{id:`overlay`,children:`Overlay`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Overlay colors`,rows:[{name:`colors.overlay.default`,value:`rgba(0, 0, 0, 0.75)`,cssVars:[`--color-overlay`]}]}),`
`,(0,u.jsx)(t.h2,{id:`shadow`,children:`Shadow`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Shadow colors`,rows:[{name:`colors.shadow.default`,value:`rgba(0, 35, 11, 0.2)`,cssVars:[`--color-shadow-default`]}]}),`
`,(0,u.jsx)(t.h2,{id:`text`,children:`Text`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`Text colors`,rows:[{name:`colors.text.default`,value:`#393C48`,cssVars:[`--color-text-default`,`--color-dark-gray`]},{name:`colors.text.secondary`,value:`#616C80`,cssVars:[`--color-text-secondary`,`--color-neutral-1`]},{name:`colors.text.light`,value:`#616C80`,cssVars:[`--color-text-secondary`,`--color-neutral-1`],deprecation:`Deprecated. Use colors.text.secondary.`}]}),`
`,(0,u.jsx)(t.h2,{id:`user`,children:`User`}),`
`,(0,u.jsx)(s,{kind:`color`,caption:`User colors`,rows:[{name:`colors.user.you`,value:`#19237C`,cssVars:[`--color-user-you`]}]}),`
`,`
`,(0,u.jsx)(t.h2,{id:`other`,children:`Other`}),`
`,(0,u.jsxs)(t.p,{children:[`These colors are not in the `,(0,u.jsx)(t.code,{children:`colors`}),` object. Import them by name from `,(0,u.jsx)(t.code,{children:`@bigbluebutton/bbb-ui-components-react`}),`.`]}),`
`,`
`,(0,u.jsx)(s,{kind:`color`,caption:`Other colors`,rows:[{name:`colorSuccessDark`,value:`#209B51`,cssVars:[`--color-success-dark`]},{name:`colorWarningDark`,value:`#D8680B`,cssVars:[`--color-warning-dark`]}]}),`
`]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};