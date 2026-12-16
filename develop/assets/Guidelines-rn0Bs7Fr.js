import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-C9mtiM5z.js";import{i,r as a}from"./react-BRVyPj3v.js";import{t as o}from"./jsx-runtime-DjN5wE6J.js";import{i as s,n as c,r as l,t as u}from"./component.stories-DqnkntiA.js";function d(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{of:l,name:`Guidelines`}),`
`,(0,p.jsx)(t.h1,{id:`bbbavatar-guidelines`,children:`BBBAvatar guidelines`}),`
`,(0,p.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,p.jsx)(t.p,{children:`Use BBBAvatar to show who a person is, for example in a list of people or next to a message.`}),`
`,(0,p.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsx)(t.li,{children:`The picture is not of a person: use an icon or an image.`}),`
`,(0,p.jsxs)(t.li,{children:[`The person can click it: put it inside a button or a link, because the avatar has no action. Give the button or link the person's name, for example with `,(0,p.jsx)(t.code,{children:`aria-label`}),`, because initials alone name it "AK".`]}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Picture:`}),` the person's image, or their initials when there is none or it fails to load.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Shape:`}),` a circle, or a rounded square for moderators.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Color:`}),` behind the initials, or around the image.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Talking ring:`}),` optional, in the same color.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Tooltip:`}),` the full name, on hover.`]}),`
`]}),`
`,(0,p.jsx)(n,{of:u}),`
`,(0,p.jsx)(t.h2,{id:`choose-an-avatar`,children:`Choose an avatar`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Size:`}),` use `,(0,p.jsx)(t.code,{children:`small`}),` in dense lists, `,(0,p.jsx)(t.code,{children:`medium`}),` in most places and `,(0,p.jsx)(t.code,{children:`large`}),` when the person is the focus.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Color:`}),` leave it out when the app has no color for the person. The avatar then picks one from the name, so it stays the same. Use `,(0,p.jsx)(t.code,{children:`isYou`}),` for the current person. It has no effect when `,(0,p.jsx)(t.code,{children:`color`}),` is set.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Custom color:`}),` make it dark enough, because the initials are always white.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Shape:`}),` use `,(0,p.jsx)(t.code,{children:`isModerator`}),` only for moderators, because the shape is how people recognize them.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.strong,{children:`Tooltip:`}),` turn it off with `,(0,p.jsx)(t.code,{children:`disableTooltip`}),` when the full name is already next to the avatar.`]}),`
`]}),`
`,(0,p.jsx)(n,{of:c}),`
`,(0,p.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsx)(t.li,{children:`Show the name next to the avatar whenever there is room. Initials alone may match several people.`}),`
`,(0,p.jsx)(t.li,{children:`Say in text that a person is a moderator or is talking. The avatar shows both only visually.`}),`
`,(0,p.jsx)(t.li,{children:`An image is announced with the name. Known gap: this cannot be turned off, so a name next to the image is read twice.`}),`
`,(0,p.jsx)(t.li,{children:`Known gap: initials are announced as letters only.`}),`
`,(0,p.jsx)(t.li,{children:`Known gap: the tooltip appears on hover only, so it cannot be reached by keyboard.`}),`
`,(0,p.jsx)(t.li,{children:`Known gap: the talking ring does not follow the person's reduced motion setting.`}),`
`]})]})}function f(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),a(),t(),s()})))()}m();export{f as default};