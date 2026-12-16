import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-C9mtiM5z.js";import{i,r as a}from"./react-BRVyPj3v.js";import{t as o}from"./jsx-runtime-DjN5wE6J.js";import{n as s,r as c,t as l}from"./component.stories-CU0O_4xd.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbhint-guidelines`,children:`BBBHint guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBHint for a tip or short explanation that sits in the page, next to the content it is about.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`Something just happened and the message is temporary: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoast--docs`,children:`BBBToast`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The person must respond before going on: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbmodal--docs`,children:`BBBModal`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The message reports a problem or a warning: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoast--docs`,children:`BBBToast`}),` with the `,(0,f.jsx)(t.code,{children:`warning`}),` or `,(0,f.jsx)(t.code,{children:`error`}),` variant. BBBHint has a single style, so it does not look more urgent.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icon:`}),` an information icon at the start. It can be replaced.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` optional, in bold.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` the hint itself, and the only required part. It sits next to the icon, or below the title when there is one.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra content:`}),` optional, after the label.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Close button:`}),` at the end of the first line.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-hint`,children:`Choose a hint`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` leave it out when the label is one short line. Add it when the label needs a heading.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Closing:`}),` keep the close button when the hint is only useful once. Remove it when the hint must stay in view.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Showing it again:`}),` once closed, the hint stays hidden until it is mounted again, even if its text changes. To remember that it was closed or to show it again, set `,(0,f.jsx)(t.code,{children:`open`}),` and update it in `,(0,f.jsx)(t.code,{children:`onRequestClose`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`The hint is a polite status message, so it does not interrupt what is being read.`}),`
`,(0,f.jsx)(t.li,{children:`Put everything important in the title and label. The icon is not announced.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the close button's name is always "Close", in English, and cannot be translated.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};