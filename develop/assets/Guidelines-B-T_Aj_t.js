import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DZRRXYzX.js";import{i,r as a}from"./react-DTqPevTX.js";import{t as o}from"./jsx-runtime-CizlbKnx.js";import{n as s,r as c,t as l}from"./component.stories-3S0Zn3Rd.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbmodal-guidelines`,children:`BBBModal guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBModal when the person must make a decision or finish a short task before going on. It covers the page, so use it sparingly.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The message only reports what just happened: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoast--docs`,children:`BBBToast`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The message explains something in the page: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbhint--docs`,children:`BBBHint`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The extra content can open in place: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbaccordion--docs`,children:`BBBAccordion`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Overlay:`}),` covers the page behind the modal.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` what the modal is about, at the top.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Close button:`}),` on the same line as the title.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Body:`}),` the content. It scrolls when it is too tall.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Footer:`}),` the actions. It stays in view while the body scrolls.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Dividers:`}),` optional lines between the title, body and footer.`]}),`
`]}),`
`,(0,f.jsx)(t.p,{children:`Open the modal below to see each part.`}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-modal`,children:`Choose a modal`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Footer:`}),` put the actions here, with one `,(0,f.jsx)(t.code,{children:`primary`}),` button. Set `,(0,f.jsx)(t.code,{children:`noFooter`}),` when there are none, because an empty footer still takes up space.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Ways to close:`}),` Escape and clicking outside are both off by default. Turn on Escape unless the person must choose an action. Turn on clicking outside only when nothing they entered can be lost. Escape and the close button can discard it too, so when there are unsaved changes, ask for confirmation in `,(0,f.jsx)(t.code,{children:`onRequestClose`}),` before closing.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`No close button:`}),` remove it only when the person must choose an action, and make sure the footer has a way out.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Dividers:`}),` add them when the body scrolls and its edges are hard to see.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`Always pass `,(0,f.jsx)(t.code,{children:`contentLabel`}),`. The title is not used as the name of the dialog.`]}),`
`,(0,f.jsxs)(t.li,{children:[`Pass `,(0,f.jsx)(t.code,{children:`appElement`}),`, so that screen readers ignore the page behind the modal.`]}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the close button's name is always "close", in English, and cannot be translated.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};