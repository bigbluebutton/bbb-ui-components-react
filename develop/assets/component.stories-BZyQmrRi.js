import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-DWw8h1u-.js";import{t as i}from"./jsx-runtime-BY_O7lRr.js";import{n as a,r as o,t as s}from"./styled-components.browser.esm-D8LOQJYz.js";import{B as c,D as l,I as u,J as d,N as f,O as p,W as ee,Y as m,m as h}from"./palette-Cm9WmX6O.js";import{a as g,n as _,t as v}from"./typography-D7k23diy.js";import{c as y,o as b,r as te}from"./sizing-q7P9L2P4.js";import{a as x,i as ne,n as S,t as re}from"./tooltip-Bp9qXSRM.js";import{$ as C,F as w,G as ie,K as T,Q as E,U as D,W as O,Z as ae,a as oe,c as k,d as se,et as ce,f as A,i as le,l as j,n as ue,nt as de,o as M,r as fe,t as pe,tt as me,u as he}from"./createSimplePaletteValueFilter-BrRBDC5-.js";import{a as ge,o as N}from"./useFormControl-BYKYxrVz.js";import{n as _e,t as ve}from"./SwitchBase-qV71pah5.js";function ye(e){return C(`MuiSwitch`,e)}var P;function F(){return(F=e((()=>{E(),ce(),P=ae(`MuiSwitch`,[`root`,`edgeStart`,`edgeEnd`,`switchBase`,`colorPrimary`,`colorSecondary`,`sizeSmall`,`sizeMedium`,`checked`,`disabled`,`input`,`thumb`,`track`])})))()}var be,I,xe,Se,Ce,we,Te,Ee;function De(){return(De=e((()=>{be=t(r()),de(),ie(),he(),ue(),_e(),k(),oe(),fe(),F(),ge(),I=i(),xe=e=>{let{classes:t,edge:n,size:r,color:i,checked:a,disabled:o}=e,s={root:[`root`,n&&`edge${j(n)}`,`size${j(r)}`],switchBase:[`switchBase`,`color${j(i)}`,a&&`checked`,o&&`disabled`],thumb:[`thumb`],track:[`track`],input:[`input`]},c=w(s,ye,t);return{...t,...c}},Se=A(`span`,{name:`MuiSwitch`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.edge&&t[`edge${j(n.edge)}`],t[`size${j(n.size)}`]]}})({display:`inline-flex`,width:58,height:38,overflow:`hidden`,padding:12,boxSizing:`border-box`,position:`relative`,flexShrink:0,zIndex:0,verticalAlign:`middle`,"@media print":{colorAdjust:`exact`},variants:[{props:{edge:`start`},style:{marginLeft:-8}},{props:{edge:`end`},style:{marginRight:-8}},{props:{size:`small`},style:{width:40,height:24,padding:7,[`& .${P.thumb}`]:{width:16,height:16},[`& .${P.switchBase}`]:{padding:4,[`&.${P.checked}`]:{transform:`translateX(16px)`}}}}]}),Ce=A(ve,{name:`MuiSwitch`,slot:`SwitchBase`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.switchBase,{[`& .${P.input}`]:t.input},n.color!=="default"&&t[`color${j(n.color)}`]]}})(M(({theme:e})=>({position:`absolute`,top:0,left:0,zIndex:1,color:e.vars?e.vars.palette.Switch.defaultColor:`${e.palette.mode===`light`?e.palette.common.white:e.palette.grey[300]}`,transition:e.transitions.create([`left`,`transform`],{duration:e.transitions.duration.shortest}),[`&.${P.checked}`]:{transform:`translateX(20px)`},[`&.${P.disabled}`]:{color:e.vars?e.vars.palette.Switch.defaultDisabledColor:`${e.palette.mode===`light`?e.palette.grey[100]:e.palette.grey[600]}`},[`&.${P.checked} + .${P.track}`]:{opacity:.5},[`&.${P.disabled} + .${P.track}`]:{opacity:e.vars?e.vars.opacity.switchTrackDisabled:`${e.palette.mode===`light`?.12:.2}`},[`& .${P.input}`]:{left:`-100%`,width:`300%`}})),M(({theme:e})=>({"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette.action.active,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},variants:[...Object.entries(e.palette).filter(pe([`light`])).map(([t])=>({props:{color:t},style:{[`&.${P.checked}`]:{color:(e.vars||e).palette[t].main,"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette[t].main,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},[`&.${P.disabled}`]:{color:e.vars?e.vars.palette.Switch[`${t}DisabledColor`]:`${e.palette.mode===`light`?T(e.palette[t].main,.62):O(e.palette[t].main,.55)}`}},[`&.${P.checked} + .${P.track}`]:{backgroundColor:(e.vars||e).palette[t].main}}}))]}))),we=A(`span`,{name:`MuiSwitch`,slot:`Track`,overridesResolver:(e,t)=>t.track})(M(({theme:e})=>({height:`100%`,width:`100%`,borderRadius:7,zIndex:-1,transition:e.transitions.create([`opacity`,`background-color`],{duration:e.transitions.duration.shortest}),backgroundColor:e.vars?e.vars.palette.common.onBackground:`${e.palette.mode===`light`?e.palette.common.black:e.palette.common.white}`,opacity:e.vars?e.vars.opacity.switchTrack:`${e.palette.mode===`light`?.38:.3}`}))),Te=A(`span`,{name:`MuiSwitch`,slot:`Thumb`,overridesResolver:(e,t)=>t.thumb})(M(({theme:e})=>({boxShadow:(e.vars||e).shadows[1],backgroundColor:`currentColor`,width:20,height:20,borderRadius:`50%`}))),Ee=be.forwardRef(function(e,t){let n=le({props:e,name:`MuiSwitch`}),{className:r,color:i=`primary`,edge:a=!1,size:o=`medium`,sx:s,slots:c={},slotProps:l={},...u}=n,d={...n,color:i,edge:a,size:o},f=xe(d),p={slots:c,slotProps:l},[ee,m]=N(`root`,{className:me(f.root,r),elementType:Se,externalForwardedProps:p,ownerState:d,additionalProps:{sx:s}}),[h,g]=N(`thumb`,{className:f.thumb,elementType:Te,externalForwardedProps:p,ownerState:d}),_=(0,I.jsx)(h,{...g}),[v,y]=N(`track`,{className:f.track,elementType:we,externalForwardedProps:p,ownerState:d});return(0,I.jsxs)(ee,{...m,children:[(0,I.jsx)(Ce,{type:`checkbox`,icon:_,checkedIcon:_,ref:t,ownerState:d,...u,classes:{...f,root:f.switchBase},slots:{...c.switchBase&&{root:c.switchBase},...c.input&&{input:c.input}},slotProps:{...l.switchBase&&{root:typeof l.switchBase==`function`?l.switchBase(d):l.switchBase},...l.input&&{input:typeof l.input==`function`?l.input(d):l.input}}}),(0,I.jsx)(v,{...y})]})})})))()}var L,R,z,B,Oe,ke;function V(){return(V=e((()=>{L={RIGHT:`right`,LEFT:`left`,TOP:`top`,BOTTOM:`bottom`},R=Object.values(L),z=R[0],B={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},Oe=Object.values(B),ke=B.TOP})))()}var H,Ae,je;function Me(){return(Me=e((()=>{a(),V(),H=e=>e===L.TOP||e===L.BOTTOM,Ae=({$textPosition:e,$hasLabel:t,$hasHelperText:n})=>{let r=t||n?[[`switch`,t?`label`:`helper`]]:[[`switch`]];return t&&n&&r.push([`.`,`helper`]),(e===L.LEFT?r.map(e=>[...e].reverse()):r).map(e=>`"${e.join(` `)}"`).join(` `)},je=({$textPosition:e,$fullWidth:t})=>t&&e===L.RIGHT?o`
      justify-items: end;
      text-align: end;
    `:e===L.LEFT&&!t?o`justify-items: end;`:o`justify-items: start;`})))()}var Ne,Pe,Fe,Ie,Le,Re;function ze(){return(ze=e((()=>{De(),se(),a(),m(),V(),g(),te(),Me(),Ne=s.div`
  ${e=>H(e.$textPosition)?o`
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: ${b};
      `:o`
      display: grid;
      grid-template-areas: ${Ae(e)};
      column-gap: ${b};
      row-gap: ${y};
      align-items: center;
      justify-content: ${e.$textPosition===L.LEFT?`end`:`start`};
      ${je(e)}
    `};
  ${({$fullWidth:e})=>e&&o`
    width: 100%;
    justify-content: space-between;
  `}
`,Pe=s.div`
  grid-area: switch;
  display: flex;
  width: fit-content;
  height: fit-content;
  border-radius: 0.6rem;

  &:has(.Mui-focusVisible), &:has(.Mui-disabled input:focus-visible) {
    outline: 2px solid ${h};
    outline-offset: 2px;
  }
`,Fe=s.div`
  ${({$textPosition:e})=>H(e)?o`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${y};
      order: ${e===L.TOP?-1:1};
    `:o`display: contents;`};
`,Ie=s.label`
  grid-area: label;
  color: ${({$disabled:e})=>e?f:c};
  font-size: ${v};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Le=s.label`
  grid-area: helper;
  color: ${({$disabled:e})=>e?f:ee};
  font-size: ${_};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Re=A(Ee)(({theme:e})=>({width:`2.3rem`,height:`1.2rem`,padding:0,display:`flex`,"&:has(.Mui-disabled)":{opacity:.4},"& .MuiSwitch-switchBase":{padding:`0.3rem`,"&:hover, &.Mui-checked:hover":{backgroundColor:`transparent`},"&.Mui-checked":{transform:`translateX(1.1rem)`,color:d,"& + .MuiSwitch-track":{opacity:1,backgroundColor:h,...e.applyStyles(`dark`,{backgroundColor:h})}},"&.Mui-disabled, &.Mui-checked.Mui-disabled":{color:d,"& + .MuiSwitch-track":{opacity:1}}},"& .MuiSwitch-thumb":{boxShadow:`0 2px 4px 0 ${u}`,width:`0.6rem`,height:`0.6rem`,borderRadius:`0.5rem`,transition:e.transitions.create([`width`],{duration:200})},"& .MuiSwitch-track":{borderRadius:`0.6rem`,opacity:1,backgroundColor:l,boxSizing:`border-box`,...e.applyStyles(`dark`,{backgroundColor:p})}}))})))()}function Be({label:e,helperText:t,textPosition:n=z,fullWidth:r=!1,disabled:i,onChange:a,ariaLabel:o,ariaLabelledBy:s,ariaDescribedBy:c,id:l,slotProps:u,tooltipLabel:d,tooltipPlacement:f=ke,...p}){let ee=(0,U.useId)(),m=(0,U.useRef)(null),h=(0,U.useRef)(null),g=(0,U.useRef)(null),_=(0,U.useRef)(null),[v,y]=(0,U.useState)([]),b=()=>g.current?.querySelector(`.${P.root}`)??null;(0,U.useEffect)(()=>{d&&y([m.current,h.current,b()].filter(W))},[d,e,t]);let te=()=>{let e=[m.current,h.current].filter(W),t=e.length>0?e:[b()].filter(W);return t.length>0?Ue(t):new DOMRect},x=l??ee,S=e?`${x}-label`:void 0,C=t?`${x}-helper`:void 0,w=d?`${x}-tooltip`:void 0,ie=r&&(n===L.LEFT||n===L.RIGHT),T=o?void 0:s||S,E=!!o||!!T,D=!(!d||E||t),O={role:`switch`,"aria-label":o,"aria-labelledby":D?w:T,"aria-describedby":[c||(E?C:void 0),!D&&w].filter(Boolean).join(` `)||void 0},ae=!!(i&&d),oe=ae?{disabled:!1,"aria-disabled":!0,name:void 0,required:!1}:{},{input:k,...se}=u??{},ce=typeof k==`function`?e=>({...O,...k(e),...oe}):{...O,...k,...oe};return U.createElement(U.Fragment,null,U.createElement(Ne,{ref:_,$textPosition:n,$fullWidth:ie,$hasLabel:!!e,$hasHelperText:!!t},(e||t)&&U.createElement(Fe,{$textPosition:n},e&&U.createElement(Ie,{ref:m,id:S,htmlFor:x,$disabled:i},e),t&&U.createElement(Le,{ref:h,id:C,htmlFor:x,$disabled:i},t)),U.createElement(Pe,{ref:g},U.createElement(Re,{...p,id:x,disabled:i,...ae&&{onClick:Ve},onChange:a,slotProps:{...se,input:ce}})),d&&U.createElement(`span`,{id:w,hidden:!0},d)),d&&U.createElement(ne,{reference:_,content:d,placement:f,trigger:`mouseenter focusin`,triggerTarget:v.length>0?v:null,getReferenceClientRect:te,delay:He,aria:{content:null},plugins:re}))}var U,Ve,He,W,Ue;function We(){return(We=e((()=>{U=t(r()),F(),ze(),V(),x(),S(),Ve=e=>e.preventDefault(),He=[0,100],W=e=>e!==null,Ue=e=>{let t=e.map(e=>e.getBoundingClientRect()),n=Math.min(...t.map(e=>e.left)),r=Math.min(...t.map(e=>e.top)),i=Math.max(...t.map(e=>e.right)),a=Math.max(...t.map(e=>e.bottom));return new DOMRect(n,r,i-n,a-r)}})))()}var Ge=n({Default:()=>K,Disabled:()=>X,DisabledChecked:()=>Z,DisabledWithTooltip:()=>$,FullWidth:()=>J,FullWidthTextRight:()=>Y,WithHelper:()=>q,WithTooltip:()=>Q,__namedExportsOrder:()=>qe,default:()=>Ke}),G,Ke,K,q,J,Y,X,Z,Q,$,qe;function Je(){return(Je=e((()=>{r(),We(),V(),G=i(),Ke={title:`Components/Form/BBBToggle`,id:`bbbtoggle`,component:Be,tags:[`autodocs`],argTypes:{textPosition:{control:`select`,options:R,description:`Position of label/helper relative to the toggle.`,table:{defaultValue:{summary:`${z}`}}},fullWidth:{control:`boolean`,description:`Stretches the row to its container, putting the text and the switch at opposite ends. Only used with textPosition 'left' or 'right'.`,table:{defaultValue:{summary:`false`}}},label:{control:`text`,description:`Main label text displayed next to the toggle.`},helperText:{control:`text`,description:`Helper text displayed below the label.`},ariaLabel:{control:`text`,description:`Accessible name for the toggle.`},disabled:{control:`boolean`,description:`Disables the toggle and dims its label and helper text when true.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled toggle stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:Oe,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${ke}`}}},onChange:{control:!1,description:`Change handler fired when toggle state changes.`}}},K={args:{label:`Enable feature`}},q={args:{label:`Enable`,helperText:`Recommended`,textPosition:`right`}},J={args:{label:`Join muted`,helperText:`Joining users are muted by default`,textPosition:`left`,fullWidth:!0},render:e=>(0,G.jsx)(`div`,{style:{width:`24rem`},children:(0,G.jsx)(Be,{...e})})},Y={...J,args:{...J.args,textPosition:`right`}},X={args:{label:`Enable`,helperText:`Recommended`,disabled:!0}},Z={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,defaultChecked:!0}},Q={args:{label:`Enable`,tooltipLabel:`Extra information about this option`}},$={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},qe=[`Default`,`WithHelper`,`FullWidth`,`FullWidthTextRight`,`Disabled`,`DisabledChecked`,`WithTooltip`,`DisabledWithTooltip`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable feature' } }`,...K.parameters?.docs?.source},description:{story:`Basic toggle with only a main label.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable', helperText: 'Recommended', textPosition: 'right' } }`,...q.parameters?.docs?.source},description:{story:`Adds helper text below the label, with the label/helper positioned to the right of the toggle.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Join muted',
    helperText: 'Joining users are muted by default',
    textPosition: 'left',
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: '24rem' }}>
      <BBBToggle {...args} />
    </div>
  ),
}`,...J.parameters?.docs?.source},description:{story:"Shows a `fullWidth` toggle in a settings row: label and helper text at the start, switch at the end.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...FullWidth,
  args: { ...FullWidth.args, textPosition: 'right' },
}`,...Y.parameters?.docs?.source},description:{story:"Shows a `fullWidth` toggle with the text on the right: switch at the start, label and helper text at the end.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable',
    helperText: 'Recommended',
    disabled: true,
  },
}`,...X.parameters?.docs?.source},description:{story:`Disabled toggle: the switch, label and helper text are dimmed and the text shows a not-allowed cursor.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable',
    helperText: 'Recommended',
    disabled: true,
    defaultChecked: true,
  },
}`,...Z.parameters?.docs?.source},description:{story:`Disabled toggle in the on state: the checked track is dimmed like the unchecked one.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable',
    tooltipLabel: 'Extra information about this option',
  },
}`,...Q.parameters?.docs?.source},description:{story:"Shows a tooltip on hover and keyboard focus via `tooltipLabel`.",...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Enable',
    helperText: 'Recommended',
    disabled: true,
    tooltipLabel: 'Only moderators can change this option',
  },
}`,...$.parameters?.docs?.source},description:{story:`Disabled toggle that stays keyboard-focusable so its tooltip can explain why the option is unavailable.`,...$.parameters?.docs?.description}}}})))()}export{Ge as n,Je as r,q as t};