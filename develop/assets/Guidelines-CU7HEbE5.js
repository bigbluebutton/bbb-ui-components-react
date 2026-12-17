import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-BM4qez4i.js";import{i,r as a}from"./react-sn7-Buhb.js";import{t as o}from"./jsx-runtime-DaQajvJJ.js";import{n as s,r as c,t as l}from"./component.stories-CZu-up3j.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbaccordion-guidelines`,children:`BBBAccordion guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBAccordion to hide content that only some people need, such as advanced options, and let them open it in place.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`Most people need the content: show it.`}),`
`,(0,f.jsxs)(t.li,{children:[`The person must respond before going on: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbmodal--docs`,children:`BBBModal`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The content is another view: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbnavigation--docs`,children:`BBBNavigation`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Header:`}),` a button that opens and closes the content.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Arrow:`}),` at the start of the header. It turns over when the content is open.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` what is inside.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra header content:`}),` optional, after the title.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Content:`}),` shown below the header when open.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-the-content`,children:`Choose the content`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Title:`}),` name what is inside, such as "Advanced options", rather than "More".`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra header content:`}),` use it for something to look at, such as an icon. Don't put buttons or links in it, because the whole header is a button.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Position of the extra content:`}),` it sits next to the title. `,(0,f.jsx)(t.code,{children:`buttonHeaderPosition="right"`}),` moves it to the far end only when the header is stretched, as in a grid or a flex column.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Tooltip:`}),` use it to add to the title, not to replace it.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Important content:`}),` keep it out. The accordion always starts closed, and the app cannot open it.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Content that changes:`}),` avoid content that grows while the accordion is open, such as another accordion or text that loads later. Known gap: the height is set on opening, so the part that does not fit is cut off.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`The title names the header, together with any text in the extra content, including the label of an icon.`}),`
`,(0,f.jsxs)(t.li,{children:[`Pass `,(0,f.jsx)(t.code,{children:`ariaLabel`}),` only when that is not enough, and start it with the title. It replaces all the text in the header, so include what the extra content says.`]}),`
`,(0,f.jsx)(t.li,{children:`Known gap: whether it is open or closed is not announced.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: closed content can still be reached by keyboard and screen readers.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: inside a form the header submits the form.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};