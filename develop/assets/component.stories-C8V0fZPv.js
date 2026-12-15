import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-D9Vu_2h9.js";import{t as r}from"./jsx-runtime-zJFeQcx1.js";import{n as i,r as a,t as o}from"./styled-components.browser.esm-5_bV0LbN.js";import{B as s,F as c,N as l,i as u,o as d,s as f}from"./palette-k-hNuN4G.js";import{a as p,r as m}from"./typography-D7k23diy.js";import{c as h,o as g,r as _,t as v}from"./sizing-q7P9L2P4.js";import{b as y,o as b,u as x,w as S}from"./md-BUFnr_oZ.js";import{b as C,f as ee,m as te,n as w,t as T,u as E,y as D}from"./component-CcO3sB-b.js";var O,k,A,j,M;function N(){return(N=e((()=>{i(),s(),_(),p(),O=o.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: ${h};
`,k=o.label`
  color: ${l};
  font-size: ${m};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`,A=o.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${h} ${g};
  gap: ${h};
  border-radius: ${v};
  border: 1px solid ${u};
  background-color: transparent;
  box-sizing: border-box;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus-within {
    border-color: ${f};
    box-shadow: 0 0 0 3px ${d};
  }

  ${({$error:e})=>e&&a`
      border-color: ${`var(--color-border-error, var(--color-error, #DF2721))`};
    `}

  ${({$disabled:e})=>e&&a`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}
`,j=o.textarea`
  flex: 1;
  min-width: 0;
  resize: none;
  border: none;
  outline: none;
  background: transparent;
  color: ${l};
  font-family: inherit;
  font-size: ${m};
  line-height: 1.5;
  padding: 0;

  &::placeholder {
    color: ${c};
  }

  &:disabled {
    cursor: not-allowed;
  }

  [dir='rtl'] & {
    text-align: right;
  }
`,M=o.div`
  color: ${l};
  font-size: ${m};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  padding: 0 ${g};

  ${({$success:e})=>e&&a`
      color: ${`var(--color-success, #2DD36F)`};
    `}

  ${({$error:e})=>e&&a`
      color: ${`var(--color-danger, var(--color-error, #DF2721))`};
    `}
`})))()}function P({label:e,placeholder:t,value:n,onChange:r,onSubmit:i,buttonIcon:a,buttonLabel:o,buttonAriaLabel:s,buttonVariant:c=`primary`,dataTest:l,buttonDataTest:u,beforeButton:d,afterButton:f,submitOnEnter:p=!0,showSentFeedback:m=!1,sentFeedbackContent:h=`Message sent`,sentFeedbackDuration:g=2e3,disabled:_=!1,error:v=!1,helperText:y,minRows:b=1,maxRows:x=3,maxLength:S,autoFocus:C=!1,inputRef:w,id:E,"aria-label":D,"aria-describedby":N}){let P=n!==void 0,[I,L]=(0,F.useState)(``),R=P?n??``:I,z=(0,F.useId)(),B=E??z,V=(0,F.useRef)(null),H=(0,F.useRef)(null),[U,W]=(0,F.useState)(!1),G=(0,F.useCallback)(e=>{V.current=e,typeof w==`function`?w(e):w&&`current`in w&&(w.current=e)},[w]);(0,F.useEffect)(()=>{let e=V.current;if(!e)return;e.style.height=`auto`;let t=window.getComputedStyle(e),n=parseFloat(t.lineHeight)||20,r=[t.paddingTop,t.paddingBottom,t.borderTopWidth,t.borderBottomWidth].reduce((e,t)=>e+(parseFloat(t)||0),0),i=n*b+r,a=n*x+r,o=Math.min(Math.max(e.scrollHeight,i),a);e.style.height=`${o}px`,e.style.overflowY=e.scrollHeight>a?`auto`:`hidden`},[R,b,x]),(0,F.useEffect)(()=>()=>{H.current&&clearTimeout(H.current)},[]),(0,F.useEffect)(()=>{C&&V.current&&V.current.focus()},[C]);let K=(0,F.useCallback)(e=>{let t=e.target.value;P?r?.(t):L(t)},[P,r]),q=(0,F.useCallback)(()=>{if(_)return;let e=R.trim();e&&(i(e),P||L(``),V.current?.focus(),m&&(W(!0),H.current&&clearTimeout(H.current),H.current=setTimeout(()=>W(!1),g)))},[_,R,i,P,m,g]),J=(0,F.useCallback)(e=>{e.key===`Enter`&&!e.shiftKey&&p&&(e.preventDefault(),q())},[p,q]),Y=!!y||U,X=Y?`${B}-helper`:void 0,Z=[N,X].filter(Boolean).join(` `)||void 0,Q=o?F.createElement(T,{onClick:q,disabled:_,size:te.SMALL,variant:c,dataTest:u,label:o,ariaLabel:s,iconStart:a}):F.createElement(T,{layout:ee.SQUARED,onClick:q,disabled:_,variant:c,dataTest:u,icon:a,ariaLabel:s});return F.createElement(O,null,e&&F.createElement(k,{htmlFor:B},e),F.createElement(A,{$disabled:_,$error:v},F.createElement(j,{ref:G,id:B,rows:b,placeholder:t,value:R,onChange:K,onKeyDown:J,disabled:_,maxLength:S,"data-test":l,"aria-label":D,"aria-describedby":Z}),d,Q,f),Y&&F.createElement(M,{id:X,$success:U,$error:!U&&v,role:U?`status`:void 0,"aria-live":U?`polite`:void 0},U?h:y))}var F;function I(){return(I=e((()=>{F=t(n()),w(),C(),N()})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(n()),S(),C(),I(),R=r(),z={display:`flex`,alignItems:`center`,justifyContent:`center`,width:`1.5rem`,height:`1.5rem`,padding:0,border:`none`,background:`transparent`,cursor:`pointer`},B={title:`Components/Form/BBBInput`,id:`bbbinput`,component:P,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Label displayed above the field.`},placeholder:{control:`text`,description:`Placeholder text displayed when the field is empty.`},buttonLabel:{control:`text`,description:`Text label rendered by the action button.`},buttonVariant:{control:`select`,options:D,description:`Visual variant of the action button. Allowed values: ${D.join(`, `)}.`,table:{defaultValue:{summary:`${E}`}}},dataTest:{control:`text`,description:"`data-test` attribute on the underlying `<textarea>` element."},buttonDataTest:{control:`text`,description:"`data-test` attribute on the action button."},submitOnEnter:{control:`boolean`,description:`When true, Enter submits (Shift+Enter inserts a newline).`},showSentFeedback:{control:`boolean`,description:`Shows a transient "sent" feedback after a successful submit.`},disabled:{control:`boolean`,description:`Disables the field and the action button.`},error:{control:`boolean`,description:`Puts the field in an error state.`},helperText:{control:`text`,description:`Helper text displayed below the field.`},minRows:{control:{type:`number`,min:1,max:5,step:1},description:`Minimum number of visible rows.`},maxRows:{control:{type:`number`,min:1,max:10,step:1},description:`Maximum number of rows before the field scrolls internally.`}}},V={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,dataTest:`message-input`,buttonDataTest:`send-message-button`,onSubmit:e=>console.log(`onSubmit:`,e)}},H={args:{label:`Message to guests`,placeholder:`Write something...`,buttonLabel:`Send`,onSubmit:e=>console.log(`onSubmit:`,e)}},U={args:{label:`Message to guests`,placeholder:`Write something...`,buttonLabel:`Send`,buttonVariant:`secondary`,onSubmit:e=>console.log(`onSubmit:`,e)}},W={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,beforeButton:(0,R.jsx)(`button`,{type:`button`,"aria-label":`Insert emoji`,style:z,onClick:()=>console.log(`open emoji picker`),children:(0,R.jsx)(x,{})}),onSubmit:e=>console.log(`onSubmit:`,e)}},G=e=>{let[t,n]=(0,L.useState)(``);return(0,R.jsx)(P,{...e,value:t,onChange:n,onSubmit:e=>{console.log(`onSubmit:`,e),n(``)}})},K={render:e=>(0,R.jsx)(G,{...e}),args:{label:`Message to rooms`,placeholder:`Message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`}},q={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,showSentFeedback:!0,onSubmit:e=>console.log(`onSubmit:`,e)}},J={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,showSentFeedback:!0,sentFeedbackContent:(0,R.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},children:[(0,R.jsx)(b,{}),` Delivered to all participants`]}),onSubmit:e=>console.log(`onSubmit:`,e)}},Y={args:{label:`Message`,placeholder:`Press Enter for a new line...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,submitOnEnter:!1,onSubmit:e=>console.log(`onSubmit:`,e)}},X={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,error:!0,helperText:`Message could not be sent. Try again.`,onSubmit:e=>console.log(`onSubmit:`,e)}},Z={args:{label:`Message`,placeholder:`Message disabled...`,buttonIcon:(0,R.jsx)(y,{}),buttonAriaLabel:`Send message`,disabled:!0,onSubmit:e=>console.log(`onSubmit:`,e)}},Q=[`Default`,`WithButtonLabel`,`WithButtonVariant`,`WithBeforeButton`,`Controlled`,`WithSentFeedback`,`WithCustomSentFeedbackContent`,`SubmitOnEnterDisabled`,`ErrorState`,`Disabled`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    dataTest: 'message-input',
    buttonDataTest: 'send-message-button',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...V.parameters?.docs?.source},description:{story:`Basic uncontrolled usage — icon-only action button.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message to guests',
    placeholder: 'Write something...',
    buttonLabel: 'Send',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...H.parameters?.docs?.source},description:{story:`Action button rendered with a text label instead of an icon.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message to guests',
    placeholder: 'Write something...',
    buttonLabel: 'Send',
    buttonVariant: 'secondary',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...U.parameters?.docs?.source},description:{story:"The action button's variant defaults to `primary`, but any `Button` variant can be used.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    beforeButton: (
      <button
        type="button"
        aria-label="Insert emoji"
        style={plainIconButtonStyle}
        onClick={() => console.log('open emoji picker')}
      >
        <MdEmojiEmotions />
      </button>
    ),
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...W.parameters?.docs?.source},description:{story:"`beforeButton`/`afterButton` let extra actions (e.g. an emoji picker trigger) sit next to the submit button.",...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledInput {...args} />,
  args: {
    label: 'Message to rooms',
    placeholder: 'Message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
  },
}`,...K.parameters?.docs?.source},description:{story:`Controlled mode — parent manages the value.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    showSentFeedback: true,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...q.parameters?.docs?.source},description:{story:`Shows a transient "Message sent" feedback below the field after submitting.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    showSentFeedback: true,
    sentFeedbackContent: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
        <MdCheckCircle /> Delivered to all participants
      </span>
    ),
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...J.parameters?.docs?.source},description:{story:"`sentFeedbackContent` accepts any node, not just plain text.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Press Enter for a new line...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    submitOnEnter: false,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...Y.parameters?.docs?.source},description:{story:`Enter always inserts a newline; only the button submits.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    error: true,
    helperText: 'Message could not be sent. Try again.',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...X.parameters?.docs?.source},description:{story:`Error state, with helper text.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Message disabled...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    disabled: true,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...Z.parameters?.docs?.source},description:{story:`Disabled state.`,...Z.parameters?.docs?.description}}}})))()}$();export{K as Controlled,V as Default,Z as Disabled,X as ErrorState,Y as SubmitOnEnterDisabled,W as WithBeforeButton,H as WithButtonLabel,U as WithButtonVariant,J as WithCustomSentFeedbackContent,q as WithSentFeedback,Q as __namedExportsOrder,B as default};