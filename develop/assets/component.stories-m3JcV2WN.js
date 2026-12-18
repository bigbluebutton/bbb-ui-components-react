import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{t as i}from"./jsx-runtime-szGcXQUq.js";import{n as a,r as o,t as s}from"./styled-components.browser.esm-CKnlYk7D.js";import{$ as c,Y as l,ct as u,f as d,p as f,u as p}from"./palette-RWDLIcej.js";import{a as m,r as h}from"./typography-BwjaDuXK.js";import{c as g,o as _,r as v,t as y}from"./sizing-D5Zn_27N.js";import{b,o as x,u as S,w as C}from"./md-DVMg14vT.js";import{b as w,f as ee,m as te,n as T,t as E,u as D,y as O}from"./component-tRdBDNLv.js";var k,A,j,M,N;function P(){return(P=e((()=>{a(),u(),v(),m(),k=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: ${g};
`,A=s.label`
  color: ${l};
  font-size: ${h};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`,j=s.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${g} ${_};
  gap: ${g};
  border-radius: ${y};
  border: 1px solid ${p};
  background-color: transparent;
  box-sizing: border-box;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus-within {
    border-color: ${f};
    box-shadow: 0 0 0 3px ${d};
  }

  ${({$error:e})=>e&&o`
      border-color: ${`var(--color-border-error, var(--color-error, #DF2721))`};
    `}

  ${({$disabled:e})=>e&&o`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}
`,M=s.textarea`
  flex: 1;
  min-width: 0;
  resize: none;
  border: none;
  outline: none;
  background: transparent;
  color: ${l};
  font-family: inherit;
  font-size: ${h};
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
`,N=s.div`
  color: ${l};
  font-size: ${h};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  padding: 0 ${_};

  ${({$success:e})=>e&&o`
      color: ${`var(--color-success, #2DD36F)`};
    `}

  ${({$error:e})=>e&&o`
      color: ${`var(--color-danger, var(--color-error, #DF2721))`};
    `}
`})))()}function F({label:e,placeholder:t,value:n,onChange:r,onSubmit:i,buttonIcon:a,buttonLabel:o,buttonAriaLabel:s,buttonVariant:c=`primary`,dataTest:l,buttonDataTest:u,beforeButton:d,afterButton:f,submitOnEnter:p=!0,showSentFeedback:m=!1,sentFeedbackContent:h=`Message sent`,sentFeedbackDuration:g=2e3,disabled:_=!1,error:v=!1,helperText:y,minRows:b=1,maxRows:x=3,maxLength:S,autoFocus:C=!1,inputRef:w,id:T,"aria-label":D,"aria-describedby":O}){let P=n!==void 0,[F,L]=(0,I.useState)(``),R=P?n??``:F,z=(0,I.useId)(),B=T??z,V=(0,I.useRef)(null),H=(0,I.useRef)(null),[U,W]=(0,I.useState)(!1),G=(0,I.useCallback)(e=>{V.current=e,typeof w==`function`?w(e):w&&`current`in w&&(w.current=e)},[w]);(0,I.useEffect)(()=>{let e=V.current;if(!e)return;e.style.height=`auto`;let t=window.getComputedStyle(e),n=parseFloat(t.lineHeight)||20,r=[t.paddingTop,t.paddingBottom,t.borderTopWidth,t.borderBottomWidth].reduce((e,t)=>e+(parseFloat(t)||0),0),i=n*b+r,a=n*x+r,o=Math.min(Math.max(e.scrollHeight,i),a);e.style.height=`${o}px`,e.style.overflowY=e.scrollHeight>a?`auto`:`hidden`},[R,b,x]),(0,I.useEffect)(()=>()=>{H.current&&clearTimeout(H.current)},[]),(0,I.useEffect)(()=>{C&&V.current&&V.current.focus()},[C]);let K=(0,I.useCallback)(e=>{let t=e.target.value;P?r?.(t):L(t)},[P,r]),q=(0,I.useCallback)(()=>{if(_)return;let e=R.trim();e&&(i(e),P||L(``),V.current?.focus(),m&&(W(!0),H.current&&clearTimeout(H.current),H.current=setTimeout(()=>W(!1),g)))},[_,R,i,P,m,g]),J=(0,I.useCallback)(e=>{e.key===`Enter`&&!e.shiftKey&&p&&(e.preventDefault(),q())},[p,q]),Y=!!y||U,X=Y?`${B}-helper`:void 0,Z=[O,X].filter(Boolean).join(` `)||void 0,Q=o?I.createElement(E,{onClick:q,disabled:_,size:te.SMALL,variant:c,dataTest:u,label:o,ariaLabel:s,iconStart:a}):I.createElement(E,{layout:ee.SQUARED,onClick:q,disabled:_,variant:c,dataTest:u,icon:a,ariaLabel:s});return I.createElement(k,null,e&&I.createElement(A,{htmlFor:B},e),I.createElement(j,{$disabled:_,$error:v},I.createElement(M,{ref:G,id:B,rows:b,placeholder:t,value:R,onChange:K,onKeyDown:J,disabled:_,maxLength:S,"data-test":l,"aria-label":D,"aria-describedby":Z}),d,Q,f),Y&&I.createElement(N,{id:X,$success:U,$error:!U&&v,role:U?`status`:void 0,"aria-live":U?`polite`:void 0},U?h:y))}var I;function L(){return(L=e((()=>{I=t(r()),T(),w(),P()})))()}var R=n({Controlled:()=>J,Default:()=>U,Disabled:()=>$,ErrorState:()=>Q,SubmitOnEnterDisabled:()=>Z,WithBeforeButton:()=>K,WithButtonLabel:()=>W,WithButtonVariant:()=>G,WithCustomSentFeedbackContent:()=>X,WithSentFeedback:()=>Y,__namedExportsOrder:()=>ne,default:()=>H}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ne;function re(){return(re=e((()=>{z=t(r()),C(),w(),L(),B=i(),V={display:`flex`,alignItems:`center`,justifyContent:`center`,width:`1.5rem`,height:`1.5rem`,padding:0,border:`none`,background:`transparent`,cursor:`pointer`},H={title:`Components/Form/BBBInput`,id:`bbbinput`,component:F,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Label displayed above the field.`},placeholder:{control:`text`,description:`Placeholder text displayed when the field is empty.`},buttonLabel:{control:`text`,description:`Text label rendered by the action button.`},buttonVariant:{control:`select`,options:O,description:`Visual variant of the action button. Allowed values: ${O.join(`, `)}.`,table:{defaultValue:{summary:`${D}`}}},dataTest:{control:`text`,description:"`data-test` attribute on the underlying `<textarea>` element."},buttonDataTest:{control:`text`,description:"`data-test` attribute on the action button."},submitOnEnter:{control:`boolean`,description:`When true, Enter submits (Shift+Enter inserts a newline).`},showSentFeedback:{control:`boolean`,description:`Shows a transient "sent" feedback after a successful submit.`},disabled:{control:`boolean`,description:`Disables the field and the action button.`},error:{control:`boolean`,description:`Puts the field in an error state.`},helperText:{control:`text`,description:`Helper text displayed below the field.`},minRows:{control:{type:`number`,min:1,max:5,step:1},description:`Minimum number of visible rows.`},maxRows:{control:{type:`number`,min:1,max:10,step:1},description:`Maximum number of rows before the field scrolls internally.`}}},U={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,dataTest:`message-input`,buttonDataTest:`send-message-button`,onSubmit:e=>console.log(`onSubmit:`,e)}},W={args:{label:`Message to guests`,placeholder:`Write something...`,buttonLabel:`Send`,onSubmit:e=>console.log(`onSubmit:`,e)}},G={args:{label:`Message to guests`,placeholder:`Write something...`,buttonLabel:`Send`,buttonVariant:`secondary`,onSubmit:e=>console.log(`onSubmit:`,e)}},K={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,beforeButton:(0,B.jsx)(`button`,{type:`button`,"aria-label":`Insert emoji`,style:V,onClick:()=>console.log(`open emoji picker`),children:(0,B.jsx)(S,{})}),onSubmit:e=>console.log(`onSubmit:`,e)}},q=e=>{let[t,n]=(0,z.useState)(``);return(0,B.jsx)(F,{...e,value:t,onChange:n,onSubmit:e=>{console.log(`onSubmit:`,e),n(``)}})},J={render:e=>(0,B.jsx)(q,{...e}),args:{label:`Message to rooms`,placeholder:`Message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`}},Y={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,showSentFeedback:!0,onSubmit:e=>console.log(`onSubmit:`,e)}},X={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,showSentFeedback:!0,sentFeedbackContent:(0,B.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},children:[(0,B.jsx)(x,{}),` Delivered to all participants`]}),onSubmit:e=>console.log(`onSubmit:`,e)}},Z={args:{label:`Message`,placeholder:`Press Enter for a new line...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,submitOnEnter:!1,onSubmit:e=>console.log(`onSubmit:`,e)}},Q={args:{label:`Message`,placeholder:`Type your message...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,error:!0,helperText:`Message could not be sent. Try again.`,onSubmit:e=>console.log(`onSubmit:`,e)}},$={args:{label:`Message`,placeholder:`Message disabled...`,buttonIcon:(0,B.jsx)(b,{}),buttonAriaLabel:`Send message`,disabled:!0,onSubmit:e=>console.log(`onSubmit:`,e)}},ne=[`Default`,`WithButtonLabel`,`WithButtonVariant`,`WithBeforeButton`,`Controlled`,`WithSentFeedback`,`WithCustomSentFeedbackContent`,`SubmitOnEnterDisabled`,`ErrorState`,`Disabled`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    dataTest: 'message-input',
    buttonDataTest: 'send-message-button',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...U.parameters?.docs?.source},description:{story:`Basic uncontrolled usage — icon-only action button.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message to guests',
    placeholder: 'Write something...',
    buttonLabel: 'Send',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...W.parameters?.docs?.source},description:{story:`Action button rendered with a text label instead of an icon.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message to guests',
    placeholder: 'Write something...',
    buttonLabel: 'Send',
    buttonVariant: 'secondary',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...G.parameters?.docs?.source},description:{story:"The action button's variant defaults to `primary`, but any `Button` variant can be used.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:"`beforeButton`/`afterButton` let extra actions (e.g. an emoji picker trigger) sit next to the submit button.",...K.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledInput {...args} />,
  args: {
    label: 'Message to rooms',
    placeholder: 'Message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
  },
}`,...J.parameters?.docs?.source},description:{story:`Controlled mode — parent manages the value.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    showSentFeedback: true,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...Y.parameters?.docs?.source},description:{story:`Shows a transient "Message sent" feedback below the field after submitting.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:"`sentFeedbackContent` accepts any node, not just plain text.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Press Enter for a new line...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    submitOnEnter: false,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...Z.parameters?.docs?.source},description:{story:`Enter always inserts a newline; only the button submits.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Type your message...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    error: true,
    helperText: 'Message could not be sent. Try again.',
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...Q.parameters?.docs?.source},description:{story:`Error state, with helper text.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Message',
    placeholder: 'Message disabled...',
    buttonIcon: <MdSend />,
    buttonAriaLabel: 'Send message',
    disabled: true,
    onSubmit: (value: string) => console.log('onSubmit:', value),
  },
}`,...$.parameters?.docs?.source},description:{story:`Disabled state.`,...$.parameters?.docs?.description}}}})))()}export{R as n,re as r,U as t};