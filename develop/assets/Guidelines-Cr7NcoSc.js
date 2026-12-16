import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DrMX__3A.js";import{i,r as a}from"./react-BcYbuiSW.js";import{t as o}from"./jsx-runtime-CIksKEns.js";import{n as s,r as c,t as l}from"./component.stories-D5rN2JMA.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbnavigation-guidelines`,children:`BBBNavigation guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBNavigation to move to another view inside the app. The default arrow points back, so it suits returning to the previous view.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The person triggers an action, such as saving or sending: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbutton--docs`,children:`BBButton`}),`.`]}),`
`,(0,f.jsx)(t.li,{children:`The person opens a page or an external address: use a link.`}),`
`,(0,f.jsxs)(t.li,{children:[`The content opens in place: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbaccordion--docs`,children:`BBBAccordion`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icon:`}),` at the start, in the brand color. It is an arrow that points back, and flips in right-to-left languages. It can be replaced, but a replacement does not flip.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` where the person will go.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra content:`}),` optional, at the end.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-the-content`,children:`Choose the content`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` name the place, such as "Settings", and keep it short.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icon:`}),` keep the arrow for going back, also when the label names the place. Replace it in every other case. If the new icon points in a direction, flip it in the app for right-to-left languages.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra content:`}),` use it for something to look at, such as an icon or a count. Don't put buttons or links in it, because the whole component is a button.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsx)(t.li,{children:`The label names the button, together with any text in the icon or the extra content. A count is read as a bare number, such as "Messages 3".`}),`
`,(0,f.jsxs)(t.li,{children:[`Pass `,(0,f.jsx)(t.code,{children:`ariaLabel`}),` only when that is not enough, and start it with the label's words. It replaces all the text in the button, so include what the extra content says, such as "Messages, 3 unread".`]}),`
`,(0,f.jsx)(t.li,{children:`There is no selected state, so it does not show which view is open.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: inside a form it submits the form, because its type cannot be set.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};