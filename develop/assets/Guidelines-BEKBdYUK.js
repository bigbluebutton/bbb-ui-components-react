import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-BY5vccqM.js";import{i,r as a}from"./react-DEtLa2h7.js";import{t as o}from"./jsx-runtime-CwKNI32s.js";import{i as s,n as c,r as l,t as u}from"./component.stories-2m7dJnyS.js";function d(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{of:l,name:`Guidelines`}),`
`,(0,p.jsx)(t.h1,{id:`bbbtextinput-guidelines`,children:`BBBTextInput guidelines`}),`
`,(0,p.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,p.jsx)(t.p,{children:`Use BBBTextInput for a short answer on one line in a form, such as a name or an email.`}),`
`,(0,p.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[`The answer may need several lines: use `,(0,p.jsx)(t.a,{href:`./?path=/docs/bbbtextareainput--docs`,children:`BBBTextAreaInput`}),`.`]}),`
`,(0,p.jsxs)(t.li,{children:[`The text is sent from the field itself: use `,(0,p.jsx)(t.a,{href:`./?path=/docs/bbbinput--docs`,children:`BBBInput`}),`.`]}),`
`,(0,p.jsxs)(t.li,{children:[`The text filters or finds something: use `,(0,p.jsx)(t.a,{href:`./?path=/docs/bbbsearch--docs`,children:`BBBSearch`}),`.`]}),`
`,(0,p.jsxs)(t.li,{children:[`People pick from known options: use `,(0,p.jsx)(t.a,{href:`./?path=/docs/bbbselect--docs`,children:`BBBSelect`}),`.`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Label:`}),` optional, above the field.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Field:`}),` one line, with an optional placeholder.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Helper text:`}),` optional, below the field. It is also where errors appear.`]}),`
`]}),`
`,(0,p.jsx)(n,{of:c}),`
`,(0,p.jsx)(t.h2,{id:`choose-the-content`,children:`Choose the content`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Label:`}),` always add one, and name what to enter.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Placeholder:`}),` use it for an example only. It disappears when people type.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Errors:`}),` set `,(0,p.jsx)(t.code,{children:`error`}),`, and say how to fix the problem in `,(0,p.jsx)(t.code,{children:`helperText`}),`.`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`set-and-read-the-text`,children:`Set and read the text`}),`
`,(0,p.jsx)(t.p,{children:`These work too, although the props list leaves them out:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`value`}),` and `,(0,p.jsx)(t.code,{children:`onChange`}),`: for text that the app keeps. The new text is in `,(0,p.jsx)(t.code,{children:`event.target.value`}),`.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`defaultValue`}),`: the text at first, when the app does not keep it.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`placeholder`}),`, `,(0,p.jsx)(t.code,{children:`disabled`}),`, `,(0,p.jsx)(t.code,{children:`type`}),` (such as `,(0,p.jsx)(t.code,{children:`email`}),`), `,(0,p.jsx)(t.code,{children:`id`}),`, `,(0,p.jsx)(t.code,{children:`name`}),` and `,(0,p.jsx)(t.code,{children:`inputRef`}),`.`]}),`
`]}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[`Known gap: the label is not connected to the field, so also pass a name with `,(0,p.jsx)(t.code,{children:`slotProps`}),`, for example `,(0,p.jsx)(t.code,{children:`slotProps={{ htmlInput: { 'aria-label': 'Name' } }}`}),`.`]}),`
`,(0,p.jsx)(t.li,{children:`Known gap: the helper text and the error state are not connected to the field, so they are not announced with it.`}),`
`,(0,p.jsx)(t.li,{children:`Known gap: the red border is hidden while the field has focus, so always add helper text to an error.`}),`
`]})]})}function f(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),a(),t(),s()})))()}m();export{f as default};