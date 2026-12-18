import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DZRRXYzX.js";import{i,r as a}from"./react-DTqPevTX.js";import{t as o}from"./jsx-runtime-CizlbKnx.js";import{n as s,r as c,t as l}from"./component.stories-IvJTHL0M.js";function u(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{of:s,name:`Guidelines`}),`
`,(0,f.jsx)(t.h1,{id:`bbbinput-guidelines`,children:`BBBInput guidelines`}),`
`,(0,f.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,f.jsx)(t.p,{children:`Use BBBInput for a message that people write and send in one place, such as a chat message. It has its own send button, and grows as they type.`}),`
`,(0,f.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The field is part of a form: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextinput--docs`,children:`BBBTextInput`}),` for one line, or `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbtextareainput--docs`,children:`BBBTextAreaInput`}),` for more.`]}),`
`,(0,f.jsxs)(t.li,{children:[`The text filters or finds something: use `,(0,f.jsx)(t.a,{href:`./?path=/docs/bbbsearch--docs`,children:`BBBSearch`}),`.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`structure`,children:`Structure`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Label:`}),` optional, above the field.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Field:`}),` grows with the text, up to three rows by default.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Action button:`}),` at the end of the field, with an icon, a label or both.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Extra content:`}),` optional, before or after the button.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Helper text:`}),` optional, below the field. It is also where errors and the sent message appear.`]}),`
`]}),`
`,(0,f.jsx)(n,{of:l}),`
`,(0,f.jsx)(t.h2,{id:`choose-an-input`,children:`Choose an input`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Button:`}),` use an icon alone for a familiar action such as sending, and a label when the action is not obvious.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Enter key:`}),` it sends by default, and Shift with Enter adds a line. Turn off `,(0,f.jsx)(t.code,{children:`submitOnEnter`}),` when people write longer text.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Sent message:`}),` turn on `,(0,f.jsx)(t.code,{children:`showSentFeedback`}),` when the result is not visible on screen. It appears as soon as the text is sent, so don't use it for something that can fail later.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Errors:`}),` set `,(0,f.jsx)(t.code,{children:`error`}),`, and say what to do in `,(0,f.jsx)(t.code,{children:`helperText`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Controlled:`}),` when the app sets `,(0,f.jsx)(t.code,{children:`value`}),`, it must clear the field after sending, because the component does not.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[`The label names the field. Without a label, pass `,(0,f.jsx)(t.code,{children:`aria-label`}),`.`]}),`
`,(0,f.jsxs)(t.li,{children:[`Pass `,(0,f.jsx)(t.code,{children:`buttonAriaLabel`}),` when the button has only an icon.`]}),`
`,(0,f.jsxs)(t.li,{children:[`Pass a translated `,(0,f.jsx)(t.code,{children:`sentFeedbackContent`}),`. The default is in English.`]}),`
`,(0,f.jsx)(t.li,{children:`Known gap: the error state is shown by color only, and the red border is hidden while the field has focus, so always add helper text.`}),`
`,(0,f.jsx)(t.li,{children:`Known gap: Enter may send the text while a person is still choosing characters, for example in Japanese.`}),`
`]})]})}function d(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),a(),t(),c()})))()}p();export{d as default};