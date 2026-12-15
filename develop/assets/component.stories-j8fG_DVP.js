import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CM61nX9u.js";import{t as r}from"./jsx-runtime-DOlOQ3ND.js";import{A as i,C as a,D as o,E as s,M as c,N as l,P as u,c as d,j as f,v as p,x as m,y as h}from"./palette-WHAteEx1.js";import{a as g,n as _,t as v}from"./typography-C384gr0N.js";import{a as y,r as b,s as x}from"./sizing-BtiHhsQi.js";import{a as ee,i as te,n as S,t as ne}from"./tooltip-CX3HGd8T.js";import{$ as C,F as w,G as T,K as re,Q as E,U as D,W as O,Z as k,a as ie,c as A,d as j,et as ae,f as M,i as oe,l as N,n as se,nt as ce,o as P,r as le,t as ue,tt as de,u as fe}from"./createSimplePaletteValueFilter-De2gJ0yi.js";import{a as pe,o as F}from"./useFormControl-84sIrAA4.js";import{n as me,t as he}from"./SwitchBase-DQHQhw3O.js";function ge(e){return C(`MuiSwitch`,e)}var I;function L(){return(L=e((()=>{E(),ae(),I=k(`MuiSwitch`,[`root`,`edgeStart`,`edgeEnd`,`switchBase`,`colorPrimary`,`colorSecondary`,`sizeSmall`,`sizeMedium`,`checked`,`disabled`,`input`,`thumb`,`track`])})))()}var _e,R,ve,ye,be,xe,Se,Ce;function we(){return(we=e((()=>{_e=t(n()),ce(),T(),fe(),se(),me(),A(),ie(),le(),L(),pe(),R=r(),ve=e=>{let{classes:t,edge:n,size:r,color:i,checked:a,disabled:o}=e,s={root:[`root`,n&&`edge${N(n)}`,`size${N(r)}`],switchBase:[`switchBase`,`color${N(i)}`,a&&`checked`,o&&`disabled`],thumb:[`thumb`],track:[`track`],input:[`input`]},c=w(s,ge,t);return{...t,...c}},ye=M(`span`,{name:`MuiSwitch`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.edge&&t[`edge${N(n.edge)}`],t[`size${N(n.size)}`]]}})({display:`inline-flex`,width:58,height:38,overflow:`hidden`,padding:12,boxSizing:`border-box`,position:`relative`,flexShrink:0,zIndex:0,verticalAlign:`middle`,"@media print":{colorAdjust:`exact`},variants:[{props:{edge:`start`},style:{marginLeft:-8}},{props:{edge:`end`},style:{marginRight:-8}},{props:{size:`small`},style:{width:40,height:24,padding:7,[`& .${I.thumb}`]:{width:16,height:16},[`& .${I.switchBase}`]:{padding:4,[`&.${I.checked}`]:{transform:`translateX(16px)`}}}}]}),be=M(he,{name:`MuiSwitch`,slot:`SwitchBase`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.switchBase,{[`& .${I.input}`]:t.input},n.color!=="default"&&t[`color${N(n.color)}`]]}})(P(({theme:e})=>({position:`absolute`,top:0,left:0,zIndex:1,color:e.vars?e.vars.palette.Switch.defaultColor:`${e.palette.mode===`light`?e.palette.common.white:e.palette.grey[300]}`,transition:e.transitions.create([`left`,`transform`],{duration:e.transitions.duration.shortest}),[`&.${I.checked}`]:{transform:`translateX(20px)`},[`&.${I.disabled}`]:{color:e.vars?e.vars.palette.Switch.defaultDisabledColor:`${e.palette.mode===`light`?e.palette.grey[100]:e.palette.grey[600]}`},[`&.${I.checked} + .${I.track}`]:{opacity:.5},[`&.${I.disabled} + .${I.track}`]:{opacity:e.vars?e.vars.opacity.switchTrackDisabled:`${e.palette.mode===`light`?.12:.2}`},[`& .${I.input}`]:{left:`-100%`,width:`300%`}})),P(({theme:e})=>({"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette.action.active,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},variants:[...Object.entries(e.palette).filter(ue([`light`])).map(([t])=>({props:{color:t},style:{[`&.${I.checked}`]:{color:(e.vars||e).palette[t].main,"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette[t].main,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},[`&.${I.disabled}`]:{color:e.vars?e.vars.palette.Switch[`${t}DisabledColor`]:`${e.palette.mode===`light`?re(e.palette[t].main,.62):O(e.palette[t].main,.55)}`}},[`&.${I.checked} + .${I.track}`]:{backgroundColor:(e.vars||e).palette[t].main}}}))]}))),xe=M(`span`,{name:`MuiSwitch`,slot:`Track`,overridesResolver:(e,t)=>t.track})(P(({theme:e})=>({height:`100%`,width:`100%`,borderRadius:7,zIndex:-1,transition:e.transitions.create([`opacity`,`background-color`],{duration:e.transitions.duration.shortest}),backgroundColor:e.vars?e.vars.palette.common.onBackground:`${e.palette.mode===`light`?e.palette.common.black:e.palette.common.white}`,opacity:e.vars?e.vars.opacity.switchTrack:`${e.palette.mode===`light`?.38:.3}`}))),Se=M(`span`,{name:`MuiSwitch`,slot:`Thumb`,overridesResolver:(e,t)=>t.thumb})(P(({theme:e})=>({boxShadow:(e.vars||e).shadows[1],backgroundColor:`currentColor`,width:20,height:20,borderRadius:`50%`}))),Ce=_e.forwardRef(function(e,t){let n=oe({props:e,name:`MuiSwitch`}),{className:r,color:i=`primary`,edge:a=!1,size:o=`medium`,sx:s,slots:c={},slotProps:l={},...u}=n,d={...n,color:i,edge:a,size:o},f=ve(d),p={slots:c,slotProps:l},[m,h]=F(`root`,{className:de(f.root,r),elementType:ye,externalForwardedProps:p,ownerState:d,additionalProps:{sx:s}}),[g,_]=F(`thumb`,{className:f.thumb,elementType:Se,externalForwardedProps:p,ownerState:d}),v=(0,R.jsx)(g,{..._}),[y,b]=F(`track`,{className:f.track,elementType:xe,externalForwardedProps:p,ownerState:d});return(0,R.jsxs)(m,{...h,children:[(0,R.jsx)(be,{type:`checkbox`,icon:v,checkedIcon:v,ref:t,ownerState:d,...u,classes:{...f,root:f.switchBase},slots:{...c.switchBase&&{root:c.switchBase},...c.input&&{input:c.input}},slotProps:{...l.switchBase&&{root:typeof l.switchBase==`function`?l.switchBase(d):l.switchBase},...l.input&&{input:typeof l.input==`function`?l.input(d):l.input}}}),(0,R.jsx)(y,{...b})]})})})))()}var z,Te,Ee,De,Oe,B;function V(){return(V=e((()=>{z={RIGHT:`right`,LEFT:`left`,TOP:`top`,BOTTOM:`bottom`},Te=Object.values(z),Ee=Te[0],De={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},Oe=Object.values(De),B=De.TOP})))()}var H,ke,Ae;function je(){return(je=e((()=>{l(),V(),H=e=>e===z.TOP||e===z.BOTTOM,ke=({$textPosition:e,$hasLabel:t,$hasHelperText:n})=>{let r=t||n?[[`switch`,t?`label`:`helper`]]:[[`switch`]];return t&&n&&r.push([`.`,`helper`]),(e===z.LEFT?r.map(e=>[...e].reverse()):r).map(e=>`"${e.join(` `)}"`).join(` `)},Ae=({$textPosition:e,$fullWidth:t})=>t&&e===z.RIGHT?u`
      justify-items: end;
      text-align: end;
    `:e===z.LEFT&&!t?u`justify-items: end;`:u`justify-items: start;`})))()}var Me,Ne,Pe,Fe,Ie,Le;function Re(){return(Re=e((()=>{we(),j(),l(),f(),V(),g(),b(),je(),Me=c.div`
  ${e=>H(e.$textPosition)?u`
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: ${y};
      `:u`
      display: grid;
      grid-template-areas: ${ke(e)};
      column-gap: ${y};
      row-gap: ${x};
      align-items: center;
      justify-content: ${e.$textPosition===z.LEFT?`end`:`start`};
      ${Ae(e)}
    `};
  ${({$fullWidth:e})=>e&&u`
    width: 100%;
    justify-content: space-between;
  `}
`,Ne=c.div`
  grid-area: switch;
  display: flex;
  width: fit-content;
  height: fit-content;
  border-radius: 0.6rem;

  &:has(.Mui-focusVisible), &:has(.Mui-disabled input:focus-visible) {
    outline: 2px solid ${d};
    outline-offset: 2px;
  }
`,Pe=c.div`
  ${({$textPosition:e})=>H(e)?u`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${x};
      order: ${e===z.TOP?-1:1};
    `:u`display: contents;`};
`,Fe=c.label`
  grid-area: label;
  color: ${({$disabled:e})=>e?m:s};
  font-size: ${v};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Ie=c.label`
  grid-area: helper;
  color: ${({$disabled:e})=>e?m:o};
  font-size: ${_};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Le=M(Ce)(({theme:e})=>({width:`2.3rem`,height:`1.2rem`,padding:0,display:`flex`,"&:has(.Mui-disabled)":{opacity:.4},"& .MuiSwitch-switchBase":{padding:`0.3rem`,"&:hover, &.Mui-checked:hover":{backgroundColor:`transparent`},"&.Mui-checked":{transform:`translateX(1.1rem)`,color:i,"& + .MuiSwitch-track":{opacity:1,backgroundColor:d,...e.applyStyles(`dark`,{backgroundColor:d})}},"&.Mui-disabled, &.Mui-checked.Mui-disabled":{color:i,"& + .MuiSwitch-track":{opacity:1}}},"& .MuiSwitch-thumb":{boxShadow:`0 2px 4px 0 ${a}`,width:`0.6rem`,height:`0.6rem`,borderRadius:`0.5rem`,transition:e.transitions.create([`width`],{duration:200})},"& .MuiSwitch-track":{borderRadius:`0.6rem`,opacity:1,backgroundColor:p,boxSizing:`border-box`,...e.applyStyles(`dark`,{backgroundColor:h})}}))})))()}function ze({label:e,helperText:t,textPosition:n=Ee,fullWidth:r=!1,disabled:i,onChange:a,ariaLabel:o,ariaLabelledBy:s,ariaDescribedBy:c,id:l,slotProps:u,tooltipLabel:d,tooltipPlacement:f=B,...p}){let m=(0,U.useId)(),h=(0,U.useRef)(null),g=(0,U.useRef)(null),_=(0,U.useRef)(null),v=(0,U.useRef)(null),[y,b]=(0,U.useState)([]),x=()=>_.current?.querySelector(`.${I.root}`)??null;(0,U.useEffect)(()=>{d&&b([h.current,g.current,x()].filter(W))},[d,e,t]);let ee=()=>{let e=[h.current,g.current].filter(W),t=e.length>0?e:[x()].filter(W);return t.length>0?He(t):new DOMRect},S=l??m,C=e?`${S}-label`:void 0,w=t?`${S}-helper`:void 0,T=d?`${S}-tooltip`:void 0,re=r&&(n===z.LEFT||n===z.RIGHT),E=o?void 0:s||C,D=!!o||!!E,O=!(!d||D||t),k={role:`switch`,"aria-label":o,"aria-labelledby":O?T:E,"aria-describedby":[c||(D?w:void 0),!O&&T].filter(Boolean).join(` `)||void 0},ie=!!(i&&d),A=ie?{disabled:!1,"aria-disabled":!0,name:void 0,required:!1}:{},{input:j,...ae}=u??{},M=typeof j==`function`?e=>({...k,...j(e),...A}):{...k,...j,...A};return U.createElement(U.Fragment,null,U.createElement(Me,{ref:v,$textPosition:n,$fullWidth:re,$hasLabel:!!e,$hasHelperText:!!t},(e||t)&&U.createElement(Pe,{$textPosition:n},e&&U.createElement(Fe,{ref:h,id:C,htmlFor:S,$disabled:i},e),t&&U.createElement(Ie,{ref:g,id:w,htmlFor:S,$disabled:i},t)),U.createElement(Ne,{ref:_},U.createElement(Le,{...p,id:S,disabled:i,...ie&&{onClick:Be},onChange:a,slotProps:{...ae,input:M}})),d&&U.createElement(`span`,{id:T,hidden:!0},d)),d&&U.createElement(te,{reference:v,content:d,placement:f,trigger:`mouseenter focusin`,triggerTarget:y.length>0?y:null,getReferenceClientRect:ee,delay:Ve,aria:{content:null},plugins:ne}))}var U,Be,Ve,W,He;function Ue(){return(Ue=e((()=>{U=t(n()),L(),Re(),V(),ee(),S(),Be=e=>e.preventDefault(),Ve=[0,100],W=e=>e!==null,He=e=>{let t=e.map(e=>e.getBoundingClientRect()),n=Math.min(...t.map(e=>e.left)),r=Math.min(...t.map(e=>e.top)),i=Math.max(...t.map(e=>e.right)),a=Math.max(...t.map(e=>e.bottom));return new DOMRect(n,r,i-n,a-r)}})))()}var G,We,K,q,J,Y,X,Z,Q,$,Ge;function Ke(){return(Ke=e((()=>{n(),Ue(),V(),G=r(),We={title:`Components/Form/BBBToggle`,id:`bbbtoggle`,component:ze,tags:[`autodocs`],argTypes:{textPosition:{control:`select`,options:Te,description:`Position of label/helper relative to the toggle.`,table:{defaultValue:{summary:`${Ee}`}}},fullWidth:{control:`boolean`,description:`Stretches the row to its container, putting the text and the switch at opposite ends. Only used with textPosition 'left' or 'right'.`,table:{defaultValue:{summary:`false`}}},label:{control:`text`,description:`Main label text displayed next to the toggle.`},helperText:{control:`text`,description:`Helper text displayed below the label.`},ariaLabel:{control:`text`,description:`Accessible name for the toggle.`},disabled:{control:`boolean`,description:`Disables the toggle and dims its label and helper text when true.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled toggle stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:Oe,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${B}`}}},onChange:{control:!1,description:`Change handler fired when toggle state changes.`}}},K={args:{label:`Enable feature`}},q={args:{label:`Enable`,helperText:`Recommended`,textPosition:`right`}},J={args:{label:`Join muted`,helperText:`Joining users are muted by default`,textPosition:`left`,fullWidth:!0},render:e=>(0,G.jsx)(`div`,{style:{width:`24rem`},children:(0,G.jsx)(ze,{...e})})},Y={...J,args:{...J.args,textPosition:`right`}},X={args:{label:`Enable`,helperText:`Recommended`,disabled:!0}},Z={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,defaultChecked:!0}},Q={args:{label:`Enable`,tooltipLabel:`Extra information about this option`}},$={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},Ge=[`Default`,`WithHelper`,`FullWidth`,`FullWidthTextRight`,`Disabled`,`DisabledChecked`,`WithTooltip`,`DisabledWithTooltip`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable feature' } }`,...K.parameters?.docs?.source},description:{story:`Basic toggle with only a main label.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable', helperText: 'Recommended', textPosition: 'right' } }`,...q.parameters?.docs?.source},description:{story:`Adds helper text below the label, with the label/helper positioned to the right of the toggle.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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