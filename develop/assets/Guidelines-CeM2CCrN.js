import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-C1IZE_jQ.js";import{i,r as a}from"./react-CHGocTGm.js";import{t as o}from"./jsx-runtime-BC4d_IfC.js";import{n as s,r as c,t as l}from"./component.stories-CmCMcYIX.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbspinner-guidelines`,children:`BBBSpinner guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBSpinner while something is loading or being processed and there is no way to show how far along it is.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The result is ready or has failed: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoast--docs`,children:`BBBToast`}),`, or show a message in place.`]}),`
`,(0,f.jsxs)(t.li,{children:[`A button needs to confirm a click: use the click feedback of `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbutton--docs`,children:`BBButton`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`A search is loading: `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbsearch--docs`,children:`BBBSearch`}),` has its own loading state.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsx)(t.p,{children:`A single part: an arc that rotates, in the brand color. It has no label.`}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-spinner`,children:`Choose a spinner`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Size:`}),` keep the default for a page or panel that is loading, and use a smaller one next to text or a button.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` add visible text next to it when the wait is long or the reason is not clear.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Place:`}),` put it where the result will appear, and remove it when the work ends.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`It is exposed as a progress bar named "Loading", with no value.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the name is always in English and cannot be translated.`}),`
`,(0,f.jsxs)(t.li,{children:[`Known gap: the animation does not follow the person's reduced motion setting. Set `,(0,f.jsx)(t.code,{children:`animate={false}`}),` in the app when that setting is on. That also sets `,(0,f.jsx)(t.code,{children:`aria-busy`}),` to `,(0,f.jsx)(t.code,{children:`false`}),`, so add visible text that says what is loading.`]}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};