import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-B49P7DFA.js";import{i as r,r as i}from"./react-Dja6GLRk.js";import{t as a}from"./jsx-runtime-D6rvIMen.js";import{c as o,i as s,l as c,s as l,t as u}from"./tokens-D1PDeQgG.js";function d(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...r(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(n,{title:`Foundation/Color`,id:`color`}),`
`,(0,p.jsx)(t.h1,{id:`color`,children:`Color`}),`
`,(0,p.jsx)(t.p,{children:`Use a color token instead of a fixed value, so that a change to the token, or a host page's theme, reaches every screen.`}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-jsx`,children:`import { colors } from '@bigbluebutton/bbb-ui-components-react/colors';

const Card = styled.div\`
  color: \${colors.text.default};
  background: \${colors.background.white};
\`;
`})}),`
`,(0,p.jsx)(t.p,{children:`To change a color in a host page, set one of its CSS variables. The samples below show the colors in use now. The default value applies when none of the variables is set.`}),`
`,Object.keys(o).map(e=>(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h2`,{id:e,children:e[0].toUpperCase()+e.slice(1)}),(0,p.jsx)(u,{group:e})]},e)),`
`,(0,p.jsx)(t.h2,{id:`other`,children:`Other`}),`
`,(0,p.jsxs)(t.p,{children:[`These colors are not in the `,(0,p.jsx)(t.code,{children:`colors`}),` object. Import them by name from `,(0,p.jsx)(t.code,{children:`@bigbluebutton/bbb-ui-components-react`}),`.`]}),`
`,(0,p.jsx)(s,{})]})}function f(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=a(),i(),t(),c(),l()})))()}m();export{f as default};