import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-BM4qez4i.js";import{i,r as a}from"./react-sn7-Buhb.js";import{t as o}from"./jsx-runtime-DaQajvJJ.js";import{n as s,r as c,t as l}from"./component.stories-XXCY6URz.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbtextinput-guidelines`,children:`BBBTextInput guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBTextInput for a short answer on one line in a form, such as a name or an email.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The answer may need several lines: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextareainput--docs`,children:`BBBTextAreaInput`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The text is sent from the field itself: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbinput--docs`,children:`BBBInput`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The text filters or finds something: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbsearch--docs`,children:`BBBSearch`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`People pick from known options: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbselect--docs`,children:`BBBSelect`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` optional, above the field.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Field:`}),` one line, with an optional placeholder.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Helper text:`}),` optional, below the field. It is also where errors appear.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-the-content`,children:`Choose the content`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` always add one, and name what to enter.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Placeholder:`}),` use it for an example only. It disappears when people type.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Errors:`}),` set `,(0,f.jsx)(t.code,{children:`error`}),`, and say how to fix the problem in `,(0,f.jsx)(t.code,{children:`helperText`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`Known gap: the label is not connected to the field, so also pass a name with `,(0,f.jsx)(t.code,{children:`slotProps`}),`, for example `,(0,f.jsx)(t.code,{children:`slotProps={{ htmlInput: { 'aria-label': 'Name' } }}`}),`.`]}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the helper text and the error state are not connected to the field, so they are not announced with it.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the red border is hidden while the field has focus, so always add helper text to an error.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};