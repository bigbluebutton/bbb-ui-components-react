import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-C9mtiM5z.js";import{i as r,r as i}from"./react-BRVyPj3v.js";import{t as a}from"./jsx-runtime-DjN5wE6J.js";import{n as o,t as s}from"./component.stories-CFg2qtEg.js";function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{of:s,name:`Guidelines`}),`
`,(0,u.jsx)(t.h1,{id:`bbbtextareainput-guidelines`,children:`BBBTextAreaInput guidelines`}),`
`,(0,u.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,u.jsx)(t.p,{children:`Use BBBTextAreaInput for an answer that may need several lines in a form.`}),`
`,(0,u.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`The answer fits on one line: use `,(0,u.jsx)(t.a,{href:`./?path=/docs/bbbtextinput--docs`,children:`BBBTextInput`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[`The text is sent from the field itself, such as a chat message: use `,(0,u.jsx)(t.a,{href:`./?path=/docs/bbbinput--docs`,children:`BBBInput`}),`.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,u.jsx)(t.p,{children:`A single part: the field, with an optional placeholder. It has no label, helper text or error state of its own.`}),`
`,(0,u.jsx)(t.h2,{id:`choose-the-settings`,children:`Choose the settings`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Rows:`}),` show about as many as the expected answer needs. The field stops at about ten, even with a higher number.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Length:`}),` it stops at 250 characters unless you change `,(0,u.jsx)(t.code,{children:`maxLength`}),`. Say so near the field.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Focus:`}),` it takes the focus as soon as it appears. Turn off `,(0,u.jsx)(t.code,{children:`autoFocus`}),` unless it is the only thing to do.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`Add a visible label in the app and connect it with `,(0,u.jsx)(t.code,{children:`id`}),`, or pass `,(0,u.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[`Show errors next to the field, and connect them with `,(0,u.jsx)(t.code,{children:`aria-invalid`}),` and `,(0,u.jsx)(t.code,{children:`aria-describedby`}),`.`]}),`
`,(0,u.jsx)(t.li,{children:`Known gap: the limit is not shown or announced.`}),`
`,(0,u.jsx)(t.li,{children:`Known gap: the field does not grow, and text past its visible rows is hidden with no scrollbar.`}),`
`]})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),i(),t(),o()})))()}d();export{l as default};