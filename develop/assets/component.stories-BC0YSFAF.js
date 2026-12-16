import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BQMzJM_j.js";import{t as r}from"./jsx-runtime-BfpoynUU.js";import{n as i,r as a,t as o}from"./styled-components.browser.esm-Bwd9h8q2.js";import{A as s,B as c,D as l,F as u,N as d,S as f,c as p,x as m,z as h}from"./palette-k-hNuN4G.js";import{a as g,n as _,t as v}from"./typography-D7k23diy.js";import{c as y,o as b,r as ee}from"./sizing-q7P9L2P4.js";import{a as te,i as ne,n as x,t as re}from"./tooltip-Dux1Q2kj.js";import{$ as S,F as C,G as w,K as ie,Q as T,U as E,W as ae,Z as D,a as O,c as k,d as A,et as oe,f as j,i as se,l as M,n as ce,nt as le,o as N,r as ue,t as de,tt as fe,u as pe}from"./createSimplePaletteValueFilter-CBLzBoas.js";import{a as me,o as P}from"./useFormControl-jtdLkuEM.js";import{n as he,t as ge}from"./SwitchBase-Czh_Lpra.js";function _e(e){return S(`MuiSwitch`,e)}var F;function ve(){return(ve=e((()=>{T(),oe(),F=D(`MuiSwitch`,[`root`,`edgeStart`,`edgeEnd`,`switchBase`,`colorPrimary`,`colorSecondary`,`sizeSmall`,`sizeMedium`,`checked`,`disabled`,`input`,`thumb`,`track`])})))()}var ye,I,be,xe,Se,Ce,we,Te;function Ee(){return(Ee=e((()=>{ye=t(n()),le(),w(),pe(),ce(),he(),k(),O(),ue(),ve(),me(),I=r(),be=e=>{let{classes:t,edge:n,size:r,color:i,checked:a,disabled:o}=e,s={root:[`root`,n&&`edge${M(n)}`,`size${M(r)}`],switchBase:[`switchBase`,`color${M(i)}`,a&&`checked`,o&&`disabled`],thumb:[`thumb`],track:[`track`],input:[`input`]},c=C(s,_e,t);return{...t,...c}},xe=j(`span`,{name:`MuiSwitch`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.edge&&t[`edge${M(n.edge)}`],t[`size${M(n.size)}`]]}})({display:`inline-flex`,width:58,height:38,overflow:`hidden`,padding:12,boxSizing:`border-box`,position:`relative`,flexShrink:0,zIndex:0,verticalAlign:`middle`,"@media print":{colorAdjust:`exact`},variants:[{props:{edge:`start`},style:{marginLeft:-8}},{props:{edge:`end`},style:{marginRight:-8}},{props:{size:`small`},style:{width:40,height:24,padding:7,[`& .${F.thumb}`]:{width:16,height:16},[`& .${F.switchBase}`]:{padding:4,[`&.${F.checked}`]:{transform:`translateX(16px)`}}}}]}),Se=j(ge,{name:`MuiSwitch`,slot:`SwitchBase`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.switchBase,{[`& .${F.input}`]:t.input},n.color!=="default"&&t[`color${M(n.color)}`]]}})(N(({theme:e})=>({position:`absolute`,top:0,left:0,zIndex:1,color:e.vars?e.vars.palette.Switch.defaultColor:`${e.palette.mode===`light`?e.palette.common.white:e.palette.grey[300]}`,transition:e.transitions.create([`left`,`transform`],{duration:e.transitions.duration.shortest}),[`&.${F.checked}`]:{transform:`translateX(20px)`},[`&.${F.disabled}`]:{color:e.vars?e.vars.palette.Switch.defaultDisabledColor:`${e.palette.mode===`light`?e.palette.grey[100]:e.palette.grey[600]}`},[`&.${F.checked} + .${F.track}`]:{opacity:.5},[`&.${F.disabled} + .${F.track}`]:{opacity:e.vars?e.vars.opacity.switchTrackDisabled:`${e.palette.mode===`light`?.12:.2}`},[`& .${F.input}`]:{left:`-100%`,width:`300%`}})),N(({theme:e})=>({"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`:E(e.palette.action.active,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},variants:[...Object.entries(e.palette).filter(de([`light`])).map(([t])=>({props:{color:t},style:{[`&.${F.checked}`]:{color:(e.vars||e).palette[t].main,"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})`:E(e.palette[t].main,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},[`&.${F.disabled}`]:{color:e.vars?e.vars.palette.Switch[`${t}DisabledColor`]:`${e.palette.mode===`light`?ie(e.palette[t].main,.62):ae(e.palette[t].main,.55)}`}},[`&.${F.checked} + .${F.track}`]:{backgroundColor:(e.vars||e).palette[t].main}}}))]}))),Ce=j(`span`,{name:`MuiSwitch`,slot:`Track`,overridesResolver:(e,t)=>t.track})(N(({theme:e})=>({height:`100%`,width:`100%`,borderRadius:7,zIndex:-1,transition:e.transitions.create([`opacity`,`background-color`],{duration:e.transitions.duration.shortest}),backgroundColor:e.vars?e.vars.palette.common.onBackground:`${e.palette.mode===`light`?e.palette.common.black:e.palette.common.white}`,opacity:e.vars?e.vars.opacity.switchTrack:`${e.palette.mode===`light`?.38:.3}`}))),we=j(`span`,{name:`MuiSwitch`,slot:`Thumb`,overridesResolver:(e,t)=>t.thumb})(N(({theme:e})=>({boxShadow:(e.vars||e).shadows[1],backgroundColor:`currentColor`,width:20,height:20,borderRadius:`50%`}))),Te=ye.forwardRef(function(e,t){let n=se({props:e,name:`MuiSwitch`}),{className:r,color:i=`primary`,edge:a=!1,size:o=`medium`,sx:s,slots:c={},slotProps:l={},...u}=n,d={...n,color:i,edge:a,size:o},f=be(d),p={slots:c,slotProps:l},[m,h]=P(`root`,{className:fe(f.root,r),elementType:xe,externalForwardedProps:p,ownerState:d,additionalProps:{sx:s}}),[g,_]=P(`thumb`,{className:f.thumb,elementType:we,externalForwardedProps:p,ownerState:d}),v=(0,I.jsx)(g,{..._}),[y,b]=P(`track`,{className:f.track,elementType:Ce,externalForwardedProps:p,ownerState:d});return(0,I.jsxs)(m,{...h,children:[(0,I.jsx)(Se,{type:`checkbox`,icon:v,checkedIcon:v,ref:t,ownerState:d,...u,classes:{...f,root:f.switchBase},slots:{...c.switchBase&&{root:c.switchBase},...c.input&&{input:c.input}},slotProps:{...l.switchBase&&{root:typeof l.switchBase==`function`?l.switchBase(d):l.switchBase},...l.input&&{input:typeof l.input==`function`?l.input(d):l.input}}}),(0,I.jsx)(y,{...b})]})})})))()}var L,De,R,z,Oe,B;function V(){return(V=e((()=>{L={RIGHT:`right`,LEFT:`left`,TOP:`top`,BOTTOM:`bottom`},De=Object.values(L),R=De[0],z={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},Oe=Object.values(z),B=z.TOP})))()}var H,ke,Ae;function je(){return(je=e((()=>{i(),V(),H=e=>e===L.TOP||e===L.BOTTOM,ke=({$textPosition:e,$hasLabel:t,$hasHelperText:n})=>{let r=t||n?[[`switch`,t?`label`:`helper`]]:[[`switch`]];return t&&n&&r.push([`.`,`helper`]),(e===L.LEFT?r.map(e=>[...e].reverse()):r).map(e=>`"${e.join(` `)}"`).join(` `)},Ae=({$textPosition:e,$fullWidth:t})=>t&&e===L.RIGHT?a`
      justify-items: end;
      text-align: end;
    `:e===L.LEFT&&!t?a`justify-items: end;`:a`justify-items: start;`})))()}var Me,Ne,Pe,Fe,Ie,Le;function Re(){return(Re=e((()=>{Ee(),A(),i(),c(),V(),g(),ee(),je(),Me=o.div`
  ${e=>H(e.$textPosition)?a`
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: ${b};
      `:a`
      display: grid;
      grid-template-areas: ${ke(e)};
      column-gap: ${b};
      row-gap: ${y};
      align-items: center;
      justify-content: ${e.$textPosition===L.LEFT?`end`:`start`};
      ${Ae(e)}
    `};
  ${({$fullWidth:e})=>e&&a`
    width: 100%;
    justify-content: space-between;
  `}
`,Ne=o.div`
  grid-area: switch;
  display: flex;
  width: fit-content;
  height: fit-content;
  border-radius: 0.6rem;

  &:has(.Mui-focusVisible), &:has(.Mui-disabled input:focus-visible) {
    outline: 2px solid ${p};
    outline-offset: 2px;
  }
`,Pe=o.div`
  ${({$textPosition:e})=>H(e)?a`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${y};
      order: ${e===L.TOP?-1:1};
    `:a`display: contents;`};
`,Fe=o.label`
  grid-area: label;
  color: ${({$disabled:e})=>e?l:d};
  font-size: ${v};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Ie=o.label`
  grid-area: helper;
  color: ${({$disabled:e})=>e?l:u};
  font-size: ${_};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Le=j(Te)(({theme:e})=>({width:`2.3rem`,height:`1.2rem`,padding:0,display:`flex`,"&:has(.Mui-disabled)":{opacity:.4},"& .MuiSwitch-switchBase":{padding:`0.3rem`,"&:hover, &.Mui-checked:hover":{backgroundColor:`transparent`},"&.Mui-checked":{transform:`translateX(1.1rem)`,color:h,"& + .MuiSwitch-track":{opacity:1,backgroundColor:p,...e.applyStyles(`dark`,{backgroundColor:p})}},"&.Mui-disabled, &.Mui-checked.Mui-disabled":{color:h,"& + .MuiSwitch-track":{opacity:1}}},"& .MuiSwitch-thumb":{boxShadow:`0 2px 4px 0 ${s}`,width:`0.6rem`,height:`0.6rem`,borderRadius:`0.5rem`,transition:e.transitions.create([`width`],{duration:200})},"& .MuiSwitch-track":{borderRadius:`0.6rem`,opacity:1,backgroundColor:m,boxSizing:`border-box`,...e.applyStyles(`dark`,{backgroundColor:f})}}))})))()}function ze({label:e,helperText:t,textPosition:n=R,fullWidth:r=!1,disabled:i,onChange:a,ariaLabel:o,ariaLabelledBy:s,ariaDescribedBy:c,id:l,slotProps:u,tooltipLabel:d,tooltipPlacement:f=B,...p}){let m=(0,U.useId)(),h=(0,U.useRef)(null),g=(0,U.useRef)(null),_=(0,U.useRef)(null),v=(0,U.useRef)(null),[y,b]=(0,U.useState)([]),ee=()=>_.current?.querySelector(`.${F.root}`)??null;(0,U.useEffect)(()=>{d&&b([h.current,g.current,ee()].filter(W))},[d,e,t]);let te=()=>{let e=[h.current,g.current].filter(W),t=e.length>0?e:[ee()].filter(W);return t.length>0?He(t):new DOMRect},x=l??m,S=e?`${x}-label`:void 0,C=t?`${x}-helper`:void 0,w=d?`${x}-tooltip`:void 0,ie=r&&(n===L.LEFT||n===L.RIGHT),T=o?void 0:s||S,E=!!o||!!T,ae=!(!d||E||t),D={role:`switch`,"aria-label":o,"aria-labelledby":ae?w:T,"aria-describedby":[c||(E?C:void 0),!ae&&w].filter(Boolean).join(` `)||void 0},O=!!(i&&d),k=O?{disabled:!1,"aria-disabled":!0,name:void 0,required:!1}:{},{input:A,...oe}=u??{},j=typeof A==`function`?e=>({...D,...A(e),...k}):{...D,...A,...k};return U.createElement(U.Fragment,null,U.createElement(Me,{ref:v,$textPosition:n,$fullWidth:ie,$hasLabel:!!e,$hasHelperText:!!t},(e||t)&&U.createElement(Pe,{$textPosition:n},e&&U.createElement(Fe,{ref:h,id:S,htmlFor:x,$disabled:i},e),t&&U.createElement(Ie,{ref:g,id:C,htmlFor:x,$disabled:i},t)),U.createElement(Ne,{ref:_},U.createElement(Le,{...p,id:x,disabled:i,...O&&{onClick:Be},onChange:a,slotProps:{...oe,input:j}})),d&&U.createElement(`span`,{id:w,hidden:!0},d)),d&&U.createElement(ne,{reference:v,content:d,placement:f,trigger:`mouseenter focusin`,triggerTarget:y.length>0?y:null,getReferenceClientRect:te,delay:Ve,aria:{content:null},plugins:re}))}var U,Be,Ve,W,He;function Ue(){return(Ue=e((()=>{U=t(n()),ve(),Re(),V(),te(),x(),Be=e=>e.preventDefault(),Ve=[0,100],W=e=>e!==null,He=e=>{let t=e.map(e=>e.getBoundingClientRect()),n=Math.min(...t.map(e=>e.left)),r=Math.min(...t.map(e=>e.top)),i=Math.max(...t.map(e=>e.right)),a=Math.max(...t.map(e=>e.bottom));return new DOMRect(n,r,i-n,a-r)}})))()}var G,We,K,q,J,Y,X,Z,Q,$,Ge;function Ke(){return(Ke=e((()=>{n(),Ue(),V(),G=r(),We={title:`Components/Form/BBBToggle`,id:`bbbtoggle`,component:ze,tags:[`autodocs`],argTypes:{textPosition:{control:`select`,options:De,description:`Position of label/helper relative to the toggle.`,table:{defaultValue:{summary:`${R}`}}},fullWidth:{control:`boolean`,description:`Stretches the row to its container, putting the text and the switch at opposite ends. Only used with textPosition 'left' or 'right'.`,table:{defaultValue:{summary:`false`}}},label:{control:`text`,description:`Main label text displayed next to the toggle.`},helperText:{control:`text`,description:`Helper text displayed below the label.`},ariaLabel:{control:`text`,description:`Accessible name for the toggle.`},disabled:{control:`boolean`,description:`Disables the toggle and dims its label and helper text when true.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled toggle stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:Oe,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${B}`}}},onChange:{control:!1,description:`Change handler fired when toggle state changes.`}}},K={args:{label:`Enable feature`}},q={args:{label:`Enable`,helperText:`Recommended`,textPosition:`right`}},J={args:{label:`Join muted`,helperText:`Joining users are muted by default`,textPosition:`left`,fullWidth:!0},render:e=>(0,G.jsx)(`div`,{style:{width:`24rem`},children:(0,G.jsx)(ze,{...e})})},Y={...J,args:{...J.args,textPosition:`right`}},X={args:{label:`Enable`,helperText:`Recommended`,disabled:!0}},Z={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,defaultChecked:!0}},Q={args:{label:`Enable`,tooltipLabel:`Extra information about this option`}},$={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},Ge=[`Default`,`WithHelper`,`FullWidth`,`FullWidthTextRight`,`Disabled`,`DisabledChecked`,`WithTooltip`,`DisabledWithTooltip`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable feature' } }`,...K.parameters?.docs?.source},description:{story:`Basic toggle with only a main label.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable', helperText: 'Recommended', textPosition: 'right' } }`,...q.parameters?.docs?.source},description:{story:`Adds helper text below the label, with the label/helper positioned to the right of the toggle.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Disabled toggle that stays keyboard-focusable so its tooltip can explain why the option is unavailable.`,...$.parameters?.docs?.description}}}})))()}Ke();export{K as Default,X as Disabled,Z as DisabledChecked,$ as DisabledWithTooltip,J as FullWidth,Y as FullWidthTextRight,q as WithHelper,Q as WithTooltip,Ge as __namedExportsOrder,We as default};