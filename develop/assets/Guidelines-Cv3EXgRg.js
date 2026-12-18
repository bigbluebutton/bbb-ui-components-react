import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DZRRXYzX.js";import{i,r as a}from"./react-DTqPevTX.js";import{t as o}from"./jsx-runtime-CizlbKnx.js";import{n as s,r as c,t as l}from"./component.stories-D9PU2g18.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbselect-guidelines`,children:`BBBSelect guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBSelect to let people pick one option from a list that would take too much space if it were always open.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`There are two options, on and off: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoggle--docs`,children:`BBBToggle`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`There are a few options, and room to show them all: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbsegmentedcontrol--docs`,children:`BBBSegmentedControl`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`People pick any number of options: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbcheckbox--docs`,children:`BBBCheckbox`}),` for each.`]}),`
`,(0,f.jsxs)(t.li,{children:[`People look for something in a long list: show the list in the page, with `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbsearch--docs`,children:`BBBSearch`}),` above it.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` optional, above the field.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icon:`}),` optional, before the field.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Field:`}),` shows the selected option and an arrow.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Options:`}),` a list that opens below the field.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-the-content`,children:`Choose the content`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` name what is being chosen, such as "Language". Keep it visible wherever there is room.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Options:`}),` keep them short, and put them in an order people expect, such as alphabetical.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Starting value:`}),` set one when there is a sensible choice. Without one the field is empty. To show a prompt such as "Choose a language", add it as an option with an empty value, start with that value and set `,(0,f.jsx)(t.code,{children:`displayEmpty`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`The title names the field.`}),`
`,(0,f.jsxs)(t.li,{children:[`Known gap: without a title, `,(0,f.jsx)(t.code,{children:`ariaLabel`}),` does not name the field. Pass `,(0,f.jsx)(t.code,{children:`inputProps={{ 'aria-label': 'Language' }}`}),` instead.`]}),`
`,(0,f.jsx)(t.li,{children:`Known gap: there is no helper text, so show errors and instructions next to it.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: in right-to-left languages the arrow stays on the right.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};