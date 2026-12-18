import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-xxT4Y07K.js";import{i,r as a}from"./react-BNlqH6DV.js";import{t as o}from"./jsx-runtime-DfMlpPsK.js";import{n as s,r as c,t as l}from"./component.stories-DbiFhmDW.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbtoast-guidelines`,children:`BBBToast guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBToast for a short message about something that just happened, such as a recording starting or a screen share failing. It appears on top of the page and is usually temporary.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The message belongs next to the content it explains: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbhint--docs`,children:`BBBHint`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The person must respond before going on: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbmodal--docs`,children:`BBBModal`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The message is about a single field: show it with that field, for example with the error state of `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextinput--docs`,children:`BBBTextInput`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icon:`}),` a round badge that shows the kind of message.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` what happened, in a few words.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Close button:`}),` on the same line as the title.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Separator:`}),` a line between the title and the content.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Content:`}),` details, links or buttons below the title.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Action button:`}),` one button below the content.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Progress bar:`}),` the time left, along the bottom edge.`]}),`
`]}),`
`,(0,f.jsx)(t.p,{children:`Every part is optional, but always include a title or content.`}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-toast`,children:`Choose a toast`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Variant:`}),` choose it by what the message reports. `,(0,f.jsx)(t.code,{children:`default`}),` and `,(0,f.jsx)(t.code,{children:`info`}),` share a color, so only their icons differ.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`How long it stays:`}),` use `,(0,f.jsx)(t.code,{children:`autoClose`}),` when missing the message does no harm. Turn it off when the person needs to see the message or act on it, and keep the close button unless the app decides when the toast goes away.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Removing it:`}),` the toast never removes itself. The close button and `,(0,f.jsx)(t.code,{children:`autoClose`}),` only call `,(0,f.jsx)(t.code,{children:`onRequestClose`}),`, so the app has to remove the toast there.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Size:`}),` use `,(0,f.jsx)(t.code,{children:`small`}),` where space is limited, such as chat alerts.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.code,{children:`warning`}),` and `,(0,f.jsx)(t.code,{children:`error`}),` are announced right away, which can interrupt what is being read. The other variants wait.`]}),`
`,(0,f.jsx)(t.li,{children:`The icon is not announced, so say what happened in the text, such as "Screenshare failed".`}),`
`,(0,f.jsx)(t.li,{children:`The default label of the close button is in English, so always pass a translated one.`}),`
`,(0,f.jsxs)(t.li,{children:[`When the toast is shown inside a container that is already announced, as in the BigBlueButton client, pass `,(0,f.jsx)(t.code,{children:`role="none"`}),` and `,(0,f.jsx)(t.code,{children:`aria-live="off"`}),`, so the message is not announced twice.`]}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};