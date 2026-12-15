import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-Dkeu5JWE.js";import{t as r}from"./jsx-runtime-CxdFlDuW.js";import{i as ee,n as i,r as a,t as o}from"./styled-components.browser.esm-BOSDndjP.js";import{A as s,B as c,F as te,M as l,N as ne,R as re,c as u,m as ie,r as d,z as f}from"./palette-k-hNuN4G.js";import{a as p,i as m,n as ae,r as oe,t as se}from"./typography-D7k23diy.js";import{c as ce,l as le,n as h,r as ue,s as g}from"./sizing-q7P9L2P4.js";import{C as _,a as v,d as de,g as y,h as fe,i as b,s as pe,w as x}from"./md-CAI3UYeS.js";import{n as S,t as C}from"./component-D8K6jn2i.js";import{n as me,t as he}from"./component-DptRIV5e.js";var w,T,ge,_e,ve,ye,be,xe,E;function D(){return(D=e((()=>{x(),c(),w={DEFAULT:`default`,INFO:`info`,SUCCESS:`success`,WARNING:`warning`,ERROR:`error`},T=Object.values(w),ge=w.DEFAULT,_e=5e3,ve=`Close`,ye=`a[href], button, input, select, textarea, summary, label, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])`,be=`70vh`,xe={default:y,info:fe,success:v,warning:_,error:de},E={default:{background:u,glyph:f},info:{background:u,glyph:f},success:{background:l,glyph:f},warning:{background:re,glyph:f},error:{background:ie,glyph:f}}})))()}var O,k,A,Se,j,M,Ce,we,Te,Ee,De,Oe,ke,Ae,je,N,Me,Ne;function P(){return(P=e((()=>{i(),c(),ue(),p(),D(),O=a`
  img,
  svg,
  video {
    max-width: 100%;
  }
`,k=a`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,A=o.button`
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  line-height: inherit;
  text-align: start;
  cursor: inherit;

  &:focus {
    outline: none;
  }

  ${({$visuallyHidden:e})=>e&&k}
`,Se=o.div`
  position: relative;
  display: flex;
  /* Fills the slot it is given even when that slot is a flex container, as toast engines'
     wrappers usually are, so every toast in a stack has the same width. */
  width: 100%;
  flex-direction: row;
  align-items: stretch;
  gap: ${le};
  padding: ${g};
  background-color: ${d};
  border-radius: ${h};
  box-shadow: 0 2px 8px ${s};
  overflow-wrap: break-word;
  /* So maxHeight caps the whole card, padding included, rather than just its content box. */
  box-sizing: border-box;
  max-height: ${({$maxHeight:e})=>e};
  cursor: ${({$disablePointer:e})=>e?`auto`:`pointer`};

  &:has(${A}:focus-visible) {
    outline: 2px solid ${u};
  }
`,j=`2.375rem`,M=`2px`,Ce=o.div`
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
`,we=o.div`
  display: flex;
  align-items: center;
  min-height: ${j};
`,Te=o.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  gap: ${ce};

  /* min-height lets this flex child shrink below its content so the overflow can scroll. */
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  /* As a scroll container this clips whatever overflows it, including the focus ring of
     the close button, which spans the full height of the title row. The padding leaves
     room for the ring and the negative margin cancels it out of the layout. */
  padding: ${M};
  margin: -${M};
`,Ee=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  min-height: ${j};
  gap: ${ce};
`,De=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 50%;
  aspect-ratio: 1;
  width: ${({$small:e})=>e?`1.5rem`:`2rem`};
  font-size: ${({$small:e})=>e?m:se};
  background-color: ${({$variant:e})=>E[e].background};
  color: ${({$variant:e})=>E[e].glyph};
`,Oe=o.div`
  flex: 1;
  min-width: 0;
  color: ${ne};
  font-size: ${({$small:e})=>e?oe:ae};
  font-weight: ${`400`};
  line-height: normal;

  ${O}
`,ke=o.div`
  color: ${te};
  font-size: ${({$small:e})=>e?m:oe};
  font-weight: ${`400`};
  line-height: normal;

  ${O}
`,Ae=o.div`
  display: flex;
  justify-content: flex-end;
`,je=o.div`
  display: flex;
  flex-shrink: 0;
  margin-inline-start: auto;
`,N=ee`
  from {
    transform: scaleX(1);
  }

  to {
    transform: scaleX(0);
  }
`,Me=o.div`
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 0.25rem;
  overflow: hidden;
  border-end-start-radius: ${h};
  border-end-end-radius: ${h};
`,Ne=o.div`
  height: 100%;
  background-color: ${({$variant:e})=>E[e].background};
  transform-origin: left;
  animation: ${N} ${({$duration:e})=>e}ms linear forwards;
  animation-play-state: ${({$paused:e})=>e?`paused`:`running`};

  [dir='rtl'] & {
    transform-origin: right;
  }
`})))()}function F({message:e,variant:t=ge,icon:n,content:r,showSeparator:ee=!0,small:i=!1,disablePointer:a,onClick:o,clickAriaLabel:s,actionLabel:c,onActionClick:te,autoClose:l=_e,paused:ne=!1,hideProgressBar:re=!1,hideCloseButton:u=!1,closeButtonAriaLabel:ie=ve,onRequestClose:d,maxHeight:f=be,dataTest:p,messageDataTest:m,closeButtonDataTest:ae,actionButtonDataTest:oe,onMouseEnter:se,onMouseLeave:ce,onFocus:le,onBlur:h,...ue}){let g=(e,t)=>e??(p?`${p}-${t}`:void 0),_={message:g(m,`message`),closeButton:g(ae,`close-button`),actionButton:g(oe,`action-button`)},v=(0,I.useRef)(d);(0,I.useEffect)(()=>{v.current=d},[d]);let[de,y]=(0,I.useState)(!1),[fe,b]=(0,I.useState)(!1),x=ne||de||fe,S=(0,I.useRef)(l===!1?0:l);(0,I.useEffect)(()=>{l!==!1&&(S.current=l)},[l]),(0,I.useEffect)(()=>{if(l===!1||x)return;let e=Date.now(),t=S.current,n=setTimeout(()=>v.current?.(),t);return()=>{clearTimeout(n),S.current=Math.max(0,t-(Date.now()-e))}},[l,x]);let me=e=>{y(!0),se?.(e)},T=e=>{y(!1),ce?.(e)},E=e=>{b(!0),le?.(e)},D=e=>{e.currentTarget.contains(e.relatedTarget)||b(!1),h?.(e)},O=t===w.WARNING||t===w.ERROR,k=(0,I.useId)(),j=(0,I.useRef)(null),M=e=>{if(!o)return;let t=e.target.closest(ye);t&&t!==j.current&&e.currentTarget.contains(t)||o(e)},N=e=>{e.stopPropagation(),d?.()},P=e=>{e.stopPropagation(),te?.(e)},F=()=>{if(n===!1)return null;let e=xe[t];return I.createElement(Ce,null,I.createElement(we,null,I.createElement(De,{$variant:t,$small:i,"aria-hidden":`true`},n??I.createElement(e,null))))};return I.createElement(Se,{role:O?`alert`:`status`,"aria-live":O?`assertive`:`polite`,"aria-atomic":`true`,...ue,$disablePointer:a??!o,$maxHeight:f,onClick:o?M:void 0,onMouseEnter:me,onMouseLeave:T,onFocus:E,onBlur:D,...p?{"data-test":p}:{}},F(),o&&!e&&I.createElement(A,{ref:j,type:`button`,$visuallyHidden:!0,"aria-label":s,"aria-labelledby":s?void 0:k}),I.createElement(Te,null,(e||!u)&&I.createElement(Ee,null,e&&I.createElement(Oe,{$small:i,..._.message?{"data-test":_.message}:{}},o?I.createElement(A,{ref:j,type:`button`,$visuallyHidden:!1,"aria-label":s},e):e),!u&&I.createElement(je,null,I.createElement(C,{layout:`squared`,variant:`subtle`,size:`sm`,icon:I.createElement(pe,{size:`1.25rem`}),ariaLabel:ie,onClick:N,..._.closeButton?{dataTest:_.closeButton}:{}}))),r&&I.createElement(I.Fragment,null,ee&&e&&I.createElement(he,null),I.createElement(ke,{id:o?k:void 0,$small:i},r)),c&&I.createElement(Ae,null,I.createElement(C,{label:c,variant:`tertiary`,size:`sm`,onClick:P,..._.actionButton?{dataTest:_.actionButton}:{}}))),l!==!1&&!re&&I.createElement(Me,{"aria-hidden":`true`},I.createElement(Ne,{key:l,$variant:t,$duration:l,$paused:x})))}var I;function Pe(){return(Pe=e((()=>{I=t(n()),x(),P(),me(),S(),D()})))()}var L,R,Fe,Ie,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,Le;function Re(){return(Re=e((()=>{L=t(n()),x(),Pe(),S(),D(),R=r(),Fe={title:`Components/Feedback/BBBToast`,id:`bbbtoast`,component:F,tags:[`autodocs`],argTypes:{message:{control:`text`,description:`Title of the notification, rendered on its own line; usually plain text, but takes a node for inline i18n markup.`},variant:{control:`select`,options:T,description:`Visual variant driving the default icon and the icon badge color.`},icon:{control:!1,description:`Custom icon replacing the one matched to variant, or false to hide the icon badge entirely.`},content:{control:!1,description:`Description or secondary content (text, links, action buttons) rendered below the title, sharing its left edge.`},showSeparator:{control:`boolean`,description:`Shows the divider between the title and content; only rendered when both are present.`},small:{control:`boolean`,description:`Compact variant for space-constrained placements.`},disablePointer:{control:`boolean`,description:`Keeps the default cursor instead of showing a pointer one, so the toast doesn't read as clickable; defaults to false when onClick is set and true otherwise.`},onClick:{control:!1,description:`Click handler for the whole toast (e.g. open a related chat or panel); exposed to assistive technology as a button wrapping message.`},clickAriaLabel:{control:`text`,description:`Accessible name for the onClick action, overriding the message text; needed when onClick is set without a message, else the content text is used.`},actionLabel:{control:`text`,description:`Label for an optional action button rendered below the content.`},onActionClick:{control:!1,description:`Handler for the action button; only used when actionLabel is set.`},autoClose:{control:`number`,description:`Auto-dismiss delay in milliseconds, paused while the toast is hovered or focused, or false to persist until dismissed manually.`},paused:{control:`boolean`,description:"Pauses the `autoClose` countdown from outside, on top of the card's own pause on hover and focus (e.g. while a toast engine's stack is hovered)."},hideProgressBar:{control:`boolean`,description:"Hides the bar at the bottom of the card that counts down `autoClose`; never shown when `autoClose` is `false`."},hideCloseButton:{control:`boolean`,description:`Hides the close (X) button, for toasts that shouldn't be manually dismissed.`},closeButtonAriaLabel:{control:`text`,description:`Accessible name for the close button; pass a translated string in localized apps.`},onRequestClose:{control:!1,description:`Callback fired when the toast is dismissed, by the close button or by autoClose.`},maxHeight:{control:`text`,description:`Caps the card's height, scrolling its body past that point; any CSS length.`},dataTest:{control:`text`,description:`Value for the data-test attribute on the container; also the base for the derived test ids below.`},messageDataTest:{control:`text`,description:"Test identifier applied to the message. Defaults to `${dataTest}-message` when dataTest is set."},closeButtonDataTest:{control:`text`,description:"Test identifier applied to the close button. Defaults to `${dataTest}-close-button` when dataTest is set."},actionButtonDataTest:{control:`text`,description:"Test identifier applied to the action button. Defaults to `${dataTest}-action-button` when dataTest is set."}},decorators:[e=>(0,R.jsx)(`div`,{style:{maxWidth:`20rem`,fontFamily:`'Source Sans Pro', Arial, sans-serif`},children:(0,R.jsx)(e,{})})]},Ie=e=>{let[t,n]=(0,L.useState)(!0);return(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`,alignItems:`flex-start`},children:[!t&&(0,R.jsx)(C,{label:`Show toast again`,onClick:()=>n(!0)}),t&&(0,R.jsx)(F,{...e,onRequestClose:()=>n(!1)})]})},z={args:{message:`You are muted`}},B={args:{message:`Recording started`,content:`This session is being recorded and will be available after the meeting ends.`}},V={args:{message:`Notification`},render:e=>(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.75rem`},children:T.map(t=>(0,L.createElement)(F,{...e,key:t,variant:t,message:`This is a ${t} notification`}))})},H={args:{message:`New message from Arthur`,content:`Are we still on for the 3pm call?`,small:!0}},U={args:{message:`Start recording?`,content:`Participants will be notified that the session is being recorded.`,icon:!1}},W={args:{message:`Presenter changed`,content:`Arthur is now presenting.`,icon:(0,R.jsx)(b,{})}},G={args:{message:`Connection unstable`,content:`Your audio may be affected.`,variant:`warning`,showSeparator:!1}},K={args:{message:`Screenshare failed`,content:`Your browser blocked the screen sharing request.`,variant:`error`,actionLabel:`Learn more`,onActionClick:()=>window.alert(`Action clicked`)}},q={args:{message:`Reload required`,content:`Inspect the DOM to see the derived data-test attributes.`,actionLabel:`Reload`,onActionClick:()=>{},dataTest:`notificationBanner`,actionButtonDataTest:`notificationBannerReloadButton`}},J={args:{content:`presentation.pdf — upload complete`}},Y={args:{message:`Uploading presentations`,maxHeight:`12rem`,autoClose:!1,content:(0,R.jsx)(R.Fragment,{children:Array.from({length:12},(e,t)=>(0,R.jsx)(`p`,{style:{margin:`0 0 0.5rem`},children:`slide-deck-${t+1}.pdf — processing`},t))})}},X={args:{message:`New message in Public Chat`,content:`Click to open the chat panel.`,variant:`info`,small:!0,onClick:()=>window.alert(`Toast clicked`)}},Z={args:{message:`You are listening to a breakout room`,variant:`info`,autoClose:!1,hideCloseButton:!0}},Q={args:{message:`Start recording?`,icon:!1,autoClose:!1,showSeparator:!1,content:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`p`,{style:{margin:0},children:[`Participants will be notified. See the`,` `,(0,R.jsx)(`a`,{href:`https://docs.bigbluebutton.org`,target:`_blank`,rel:`noreferrer`,children:`recording docs`}),` `,`for details.`]}),(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,marginTop:`0.75rem`},children:[(0,R.jsx)(C,{label:`Cancel`,variant:`secondary`,size:`sm`,onClick:()=>{}}),(0,R.jsx)(C,{label:`Start`,variant:`primary`,size:`sm`,onClick:()=>{}})]})]})}},$={args:{message:`This toast asks to be closed after 4 seconds`,content:`Its owner is what actually removes it.`,autoClose:4e3},render:e=>(0,R.jsx)(Ie,{...e})},Le=[`Default`,`WithContent`,`Variants`,`Small`,`WithoutIcon`,`CustomIcon`,`WithoutSeparator`,`WithAction`,`WithDataTest`,`WithoutMessage`,`ScrollingContent`,`Clickable`,`Persistent`,`RichContent`,`Dismissible`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'You are muted',
  },
}`,...z.parameters?.docs?.source},description:{story:`Basic toast with only a message, the default variant and its matching icon.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Recording started',
    content: 'This session is being recorded and will be available after the meeting ends.',
  },
}`,...B.parameters?.docs?.source},description:{story:"Toast with secondary `content` below the message, separated by the default divider.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Notification',
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {TOAST_VARIANT_VALUES.map((variant) => (
        <BBBToast
          {...args}
          key={variant}
          variant={variant}
          message={\`This is a \${variant} notification\`}
        />
      ))}
    </div>
  ),
}`,...V.parameters?.docs?.source},description:{story:"Every `variant`, showing the icon and badge color each one applies.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'New message from Arthur',
    content: 'Are we still on for the 3pm call?',
    small: true,
  },
}`,...H.parameters?.docs?.source},description:{story:"The compact `small` variant, for space-constrained placements like chat push alerts.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Start recording?',
    content: 'Participants will be notified that the session is being recorded.',
    icon: false,
  },
}`,...U.parameters?.docs?.source},description:{story:"Toast with `icon={false}`, dropping the badge for messages that carry their own visual.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Presenter changed',
    content: 'Arthur is now presenting.',
    icon: <MdCampaign />,
  },
}`,...W.parameters?.docs?.source},description:{story:"Toast with a custom `icon` node replacing the one matched to `variant`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Connection unstable',
    content: 'Your audio may be affected.',
    variant: 'warning',
    showSeparator: false,
  },
}`,...G.parameters?.docs?.source},description:{story:"Toast with `showSeparator={false}`, for content that reads as one block with the message.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Screenshare failed',
    content: 'Your browser blocked the screen sharing request.',
    variant: 'error',
    actionLabel: 'Learn more',
    onActionClick: () => window.alert('Action clicked'),
  },
}`,...K.parameters?.docs?.source},description:{story:"Toast with an action button, rendered from `actionLabel` and wired to `onActionClick`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Reload required',
    content: 'Inspect the DOM to see the derived data-test attributes.',
    actionLabel: 'Reload',
    onActionClick: () => {},
    dataTest: 'notificationBanner',
    actionButtonDataTest: 'notificationBannerReloadButton',
  },
}`,...q.parameters?.docs?.source},description:{story:"Test identifiers: `dataTest` seeds the container and derives the message, close and action ids.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    content: 'presentation.pdf — upload complete',
  },
}`,...J.parameters?.docs?.source},description:{story:"Titleless card: with no `message`, the content carries the notification on its own.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Uploading presentations',
    maxHeight: '12rem',
    autoClose: false,
    content: (
      <>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} style={{ margin: '0 0 0.5rem' }}>{\`slide-deck-\${i + 1}.pdf — processing\`}</p>
        ))}
      </>
    ),
  },
}`,...Y.parameters?.docs?.source},description:{story:"Tall content scrolls inside the card instead of being clipped, capped by `maxHeight`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'New message in Public Chat',
    content: 'Click to open the chat panel.',
    variant: 'info',
    small: true,
    onClick: () => window.alert('Toast clicked'),
  },
}`,...X.parameters?.docs?.source},description:{story:"Clickable toast: `onClick` on the whole card, announced as a button and shown with a pointer cursor.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'You are listening to a breakout room',
    variant: 'info',
    autoClose: false,
    hideCloseButton: true,
  },
}`,...Z.parameters?.docs?.source},description:{story:"Toast with `autoClose={false}` and `hideCloseButton`, persisting until its owner removes it.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'Start recording?',
    icon: false,
    autoClose: false,
    showSeparator: false,
    content: (
      <>
        <p style={{ margin: 0 }}>
          Participants will be notified. See the{' '}
          <a href="https://docs.bigbluebutton.org" target="_blank" rel="noreferrer">
            recording docs
          </a>{' '}
          for details.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
          <BBButton label="Cancel" variant="secondary" size="sm" onClick={() => {}} />
          <BBButton label="Start" variant="primary" size="sm" onClick={() => {}} />
        </div>
      </>
    ),
  },
}`,...Q.parameters?.docs?.source},description:{story:"Rich `content` (links, buttons, inline media), as in BBB's two-button confirmation toasts.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    message: 'This toast asks to be closed after 4 seconds',
    content: 'Its owner is what actually removes it.',
    autoClose: 4000,
  },
  render: (args) => <DismissibleToastStory {...args} />,
}`,...$.parameters?.docs?.source},description:{story:"Dismissal in practice: the close button and the `autoClose` timer (paused on hover) both ask the owner to remove the card.",...$.parameters?.docs?.description}}}})))()}Re();export{X as Clickable,W as CustomIcon,z as Default,$ as Dismissible,Z as Persistent,Q as RichContent,Y as ScrollingContent,H as Small,V as Variants,K as WithAction,B as WithContent,q as WithDataTest,U as WithoutIcon,J as WithoutMessage,G as WithoutSeparator,Le as __namedExportsOrder,Fe as default};