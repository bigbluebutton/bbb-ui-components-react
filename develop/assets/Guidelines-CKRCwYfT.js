import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-Va6KE_G3.js";import{i,r as a}from"./react-C7M3P5Z5.js";import{t as o}from"./jsx-runtime-DG705zeS.js";import{n as s,r as c,t as l}from"./component.stories-D0BUeOAR.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbslider-guidelines`,children:`BBBSlider guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBSlider to let people pick a value in a range when seeing the effect matters more than the exact number, such as a volume.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The exact value matters: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextinput--docs`,children:`BBBTextInput`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The options have no natural order: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbselect--docs`,children:`BBBSelect`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`It only turns on or off: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtoggle--docs`,children:`BBBToggle`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` optional, above the track.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Helper text:`}),` optional, below the label.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Track and thumb:`}),` the range and the current value. It is always horizontal, with one thumb.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icons:`}),` optional, at each end of the track.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Marks:`}),` optional points on the track, with or without dots.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Value label:`}),` the current value, near the thumb.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-a-slider`,children:`Choose a slider`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` name the value being changed.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Marks:`}),` use them to name the ends of the range or points in it. They do not limit the value. When only the marked values matter, set `,(0,f.jsx)(t.code,{children:`step={null}`}),`, so that the thumb stops only there.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Icons:`}),` use them to show what each end means, such as quiet and loud.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Value label:`}),` it shows while the thumb is in use. Keep it on when people compare values, and format it with its unit.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Saving:`}),` use `,(0,f.jsx)(t.code,{children:`onChangeCommitted`}),` for updates that are slow, so they run once at the end.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The label names the slider, and the helper text describes it. Without a label, pass `,(0,f.jsx)(t.code,{children:`ariaLabel`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The value is announced as a plain number. When the value label is formatted or the marks have names, pass `,(0,f.jsx)(t.code,{children:`getAriaValueText`}),`, so that people hear the same thing, such as "70 percent".`]}),`
`,(0,f.jsx)(t.li,{children:`The icons are not announced, so don't let them be the only explanation.`}),`
`,(0,f.jsx)(t.li,{children:`The direction follows the page, so it works in right-to-left languages.`}),`
`,(0,f.jsxs)(t.li,{children:[`Known gap: the animations do not follow the person's reduced motion setting. Set `,(0,f.jsx)(t.code,{children:`animate={false}`}),` in the app when that setting is on.`]}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};