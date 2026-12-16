import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-Cfz0SJyb.js";import{i,r as a}from"./react-BdcWf5Bd.js";import{t as o}from"./jsx-runtime-xQS8f_2Q.js";import{n as s,r as c,t as l}from"./component.stories-ym8dfS0f.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbscrollarea-guidelines`,children:`BBBScrollArea guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBScrollArea when one part of the page scrolls by itself, such as a chat, a list or a side panel.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`The whole page can scroll: let it.`}),`
`,(0,f.jsxs)(t.li,{children:[`The content is in a modal: `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbmodal--docs`,children:`BBBModal`}),` already scrolls its body.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Content:`}),` whatever scrolls.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Scrollbar:`}),` thin and rounded. Known gap: this style is not applied in Firefox.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Edge fade:`}),` optional, where there is more content to scroll to. It is drawn behind the content.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Edge padding:`}),` optional space between the content and the edges.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-scroll-area`,children:`Choose a scroll area`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Direction:`}),` scroll one way only where possible. Vertical is the default.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Limit:`}),` set `,(0,f.jsx)(t.code,{children:`maxHeight`}),` or `,(0,f.jsx)(t.code,{children:`maxWidth`}),`, unless the container already limits it.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Fade:`}),` keep it when the cut-off content is not obvious. Set `,(0,f.jsx)(t.code,{children:`fadeColor`}),` to the background color, because without it there is no fade. Items with their own background cover it, so it only shows in the gaps between them.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Padding:`}),` add it when the first and last items should not touch the edge. It scrolls with the content, so it does not keep the other items clear of the fade.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`It can be focused, so that people can scroll it with the keyboard. Known gap: this is true even when there is nothing to scroll.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: it has no role or name, and neither can be set. Put a heading before it.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};