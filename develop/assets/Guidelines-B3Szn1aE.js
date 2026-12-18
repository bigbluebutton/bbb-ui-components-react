import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DZRRXYzX.js";import{i,r as a}from"./react-DTqPevTX.js";import{t as o}from"./jsx-runtime-CizlbKnx.js";import{n as s,r as c,t as l}from"./component.stories-CiMSV8Pc.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbsearch-guidelines`,children:`BBBSearch guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBSearch to find or filter something as people type, such as a list of participants.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The text is saved or sent: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextinput--docs`,children:`BBBTextInput`}),` or `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbinput--docs`,children:`BBBInput`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`People pick from a short list: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbselect--docs`,children:`BBBSelect`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Search icon:`}),` at the start.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Field:`}),` one line, with a placeholder.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Clear button:`}),` shows when there is text.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Spinner:`}),` replaces the clear button while results load.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-search`,children:`Choose a search`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Placeholder:`}),` say what is searched, such as "Search participants".`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Delay:`}),` it waits half a second after the last key. Shorten `,(0,f.jsx)(t.code,{children:`debounce`}),` when results are already in the app, and keep it when they come from a server.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Loading:`}),` set `,(0,f.jsx)(t.code,{children:`isLoading`}),` when results take time.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Controlled:`}),` when the app sets `,(0,f.jsx)(t.code,{children:`value`}),`, it must run the search itself, because `,(0,f.jsx)(t.code,{children:`onSearch`}),` is not called.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Clearing:`}),` `,(0,f.jsx)(t.code,{children:`onClear`}),` replaces what the clear button does. Pass it only when the app sets `,(0,f.jsx)(t.code,{children:`value`}),`, and empty the value there. Otherwise the text stays in the field.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The placeholder names the field, unless you pass `,(0,f.jsx)(t.code,{children:`aria-label`}),`. There is no visible label.`]}),`
`,(0,f.jsx)(t.li,{children:`Announce how many results were found. The field does not.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the clear button's name is always "Clear search", in English, and cannot be translated.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};