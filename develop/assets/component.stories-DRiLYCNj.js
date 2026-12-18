import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{t as i}from"./jsx-runtime-szGcXQUq.js";import{n as a,r as o,t as s}from"./styled-components.browser.esm-CKnlYk7D.js";import{$ as c,O as l,P as u,Y as d,ct as f,h as p,k as m,ot as h,z as g}from"./palette-RWDLIcej.js";import{a as _,n as v,t as y}from"./typography-BwjaDuXK.js";import{c as b,o as x,r as ee}from"./sizing-D5Zn_27N.js";import{a as S,i as te,n as ne,t as re}from"./tooltip-Df2D5IX7.js";import{$ as C,F as w,G as ie,K as T,Q as E,U as D,W as ae,Z as oe,a as se,c as O,d as ce,et as le,f as k,i as ue,l as A,n as de,nt as fe,o as j,r as pe,t as me,tt as he,u as ge}from"./createSimplePaletteValueFilter-B0ZXsp69.js";import{a as _e,o as M}from"./useFormControl-BUh8hbro.js";import{n as ve,t as ye}from"./SwitchBase-BW7zULe5.js";function be(e){return C(`MuiSwitch`,e)}var N;function P(){return(P=e((()=>{E(),le(),N=oe(`MuiSwitch`,[`root`,`edgeStart`,`edgeEnd`,`switchBase`,`colorPrimary`,`colorSecondary`,`sizeSmall`,`sizeMedium`,`checked`,`disabled`,`input`,`thumb`,`track`])})))()}var xe,F,Se,Ce,we,Te,Ee,De;function Oe(){return(Oe=e((()=>{xe=t(r()),fe(),ie(),ge(),de(),ve(),O(),se(),pe(),P(),_e(),F=i(),Se=e=>{let{classes:t,edge:n,size:r,color:i,checked:a,disabled:o}=e,s={root:[`root`,n&&`edge${A(n)}`,`size${A(r)}`],switchBase:[`switchBase`,`color${A(i)}`,a&&`checked`,o&&`disabled`],thumb:[`thumb`],track:[`track`],input:[`input`]},c=w(s,be,t);return{...t,...c}},Ce=k(`span`,{name:`MuiSwitch`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,n.edge&&t[`edge${A(n.edge)}`],t[`size${A(n.size)}`]]}})({display:`inline-flex`,width:58,height:38,overflow:`hidden`,padding:12,boxSizing:`border-box`,position:`relative`,flexShrink:0,zIndex:0,verticalAlign:`middle`,"@media print":{colorAdjust:`exact`},variants:[{props:{edge:`start`},style:{marginLeft:-8}},{props:{edge:`end`},style:{marginRight:-8}},{props:{size:`small`},style:{width:40,height:24,padding:7,[`& .${N.thumb}`]:{width:16,height:16},[`& .${N.switchBase}`]:{padding:4,[`&.${N.checked}`]:{transform:`translateX(16px)`}}}}]}),we=k(ye,{name:`MuiSwitch`,slot:`SwitchBase`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.switchBase,{[`& .${N.input}`]:t.input},n.color!=="default"&&t[`color${A(n.color)}`]]}})(j(({theme:e})=>({position:`absolute`,top:0,left:0,zIndex:1,color:e.vars?e.vars.palette.Switch.defaultColor:`${e.palette.mode===`light`?e.palette.common.white:e.palette.grey[300]}`,transition:e.transitions.create([`left`,`transform`],{duration:e.transitions.duration.shortest}),[`&.${N.checked}`]:{transform:`translateX(20px)`},[`&.${N.disabled}`]:{color:e.vars?e.vars.palette.Switch.defaultDisabledColor:`${e.palette.mode===`light`?e.palette.grey[100]:e.palette.grey[600]}`},[`&.${N.checked} + .${N.track}`]:{opacity:.5},[`&.${N.disabled} + .${N.track}`]:{opacity:e.vars?e.vars.opacity.switchTrackDisabled:`${e.palette.mode===`light`?.12:.2}`},[`& .${N.input}`]:{left:`-100%`,width:`300%`}})),j(({theme:e})=>({"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette.action.active,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},variants:[...Object.entries(e.palette).filter(me([`light`])).map(([t])=>({props:{color:t},style:{[`&.${N.checked}`]:{color:(e.vars||e).palette[t].main,"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})`:D(e.palette[t].main,e.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:`transparent`}},[`&.${N.disabled}`]:{color:e.vars?e.vars.palette.Switch[`${t}DisabledColor`]:`${e.palette.mode===`light`?T(e.palette[t].main,.62):ae(e.palette[t].main,.55)}`}},[`&.${N.checked} + .${N.track}`]:{backgroundColor:(e.vars||e).palette[t].main}}}))]}))),Te=k(`span`,{name:`MuiSwitch`,slot:`Track`,overridesResolver:(e,t)=>t.track})(j(({theme:e})=>({height:`100%`,width:`100%`,borderRadius:7,zIndex:-1,transition:e.transitions.create([`opacity`,`background-color`],{duration:e.transitions.duration.shortest}),backgroundColor:e.vars?e.vars.palette.common.onBackground:`${e.palette.mode===`light`?e.palette.common.black:e.palette.common.white}`,opacity:e.vars?e.vars.opacity.switchTrack:`${e.palette.mode===`light`?.38:.3}`}))),Ee=k(`span`,{name:`MuiSwitch`,slot:`Thumb`,overridesResolver:(e,t)=>t.thumb})(j(({theme:e})=>({boxShadow:(e.vars||e).shadows[1],backgroundColor:`currentColor`,width:20,height:20,borderRadius:`50%`}))),De=xe.forwardRef(function(e,t){let n=ue({props:e,name:`MuiSwitch`}),{className:r,color:i=`primary`,edge:a=!1,size:o=`medium`,sx:s,slots:c={},slotProps:l={},...u}=n,d={...n,color:i,edge:a,size:o},f=Se(d),p={slots:c,slotProps:l},[m,h]=M(`root`,{className:he(f.root,r),elementType:Ce,externalForwardedProps:p,ownerState:d,additionalProps:{sx:s}}),[g,_]=M(`thumb`,{className:f.thumb,elementType:Ee,externalForwardedProps:p,ownerState:d}),v=(0,F.jsx)(g,{..._}),[y,b]=M(`track`,{className:f.track,elementType:Te,externalForwardedProps:p,ownerState:d});return(0,F.jsxs)(m,{...h,children:[(0,F.jsx)(we,{type:`checkbox`,icon:v,checkedIcon:v,ref:t,ownerState:d,...u,classes:{...f,root:f.switchBase},slots:{...c.switchBase&&{root:c.switchBase},...c.input&&{input:c.input}},slotProps:{...l.switchBase&&{root:typeof l.switchBase==`function`?l.switchBase(d):l.switchBase},...l.input&&{input:typeof l.input==`function`?l.input(d):l.input}}}),(0,F.jsx)(y,{...b})]})})})))()}var I,L,R,z,ke,B;function V(){return(V=e((()=>{I={RIGHT:`right`,LEFT:`left`,TOP:`top`,BOTTOM:`bottom`},L=Object.values(I),R=L[0],z={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},ke=Object.values(z),B=z.TOP})))()}var H,Ae,je;function Me(){return(Me=e((()=>{a(),V(),H=e=>e===I.TOP||e===I.BOTTOM,Ae=({$textPosition:e,$hasLabel:t,$hasHelperText:n})=>{let r=t||n?[[`switch`,t?`label`:`helper`]]:[[`switch`]];return t&&n&&r.push([`.`,`helper`]),(e===I.LEFT?r.map(e=>[...e].reverse()):r).map(e=>`"${e.join(` `)}"`).join(` `)},je=({$textPosition:e,$fullWidth:t})=>t&&e===I.RIGHT?o`
      justify-items: end;
      text-align: end;
    `:e===I.LEFT&&!t?o`justify-items: end;`:o`justify-items: start;`})))()}var Ne,Pe,Fe,Ie,Le,Re;function ze(){return(ze=e((()=>{Oe(),ce(),a(),f(),V(),_(),ee(),Me(),Ne=s.div`
  ${e=>H(e.$textPosition)?o`
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: ${x};
      `:o`
      display: grid;
      grid-template-areas: ${Ae(e)};
      column-gap: ${x};
      row-gap: ${b};
      align-items: center;
      justify-content: ${e.$textPosition===I.LEFT?`end`:`start`};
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
    outline: 2px solid ${p};
    outline-offset: 2px;
  }
`,Fe=s.div`
  ${({$textPosition:e})=>H(e)?o`
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: ${b};
      order: ${e===I.TOP?-1:1};
    `:o`display: contents;`};
`,Ie=s.label`
  grid-area: label;
  color: ${({$disabled:e})=>e?u:d};
  font-size: ${y};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Le=s.label`
  grid-area: helper;
  color: ${({$disabled:e})=>e?u:c};
  font-size: ${v};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  cursor: ${({$disabled:e})=>e?`not-allowed`:`pointer`};
`,Re=k(De)(({theme:e})=>({width:`2.3rem`,height:`1.2rem`,padding:0,display:`flex`,"&:has(.Mui-disabled)":{opacity:.4},"& .MuiSwitch-switchBase":{padding:`0.3rem`,"&:hover, &.Mui-checked:hover":{backgroundColor:`transparent`},"&.Mui-checked":{transform:`translateX(1.1rem)`,color:h,"& + .MuiSwitch-track":{opacity:1,backgroundColor:p,...e.applyStyles(`dark`,{backgroundColor:p})}},"&.Mui-disabled, &.Mui-checked.Mui-disabled":{color:h,"& + .MuiSwitch-track":{opacity:1}}},"& .MuiSwitch-thumb":{boxShadow:`0 2px 4px 0 ${g}`,width:`0.6rem`,height:`0.6rem`,borderRadius:`0.5rem`,transition:e.transitions.create([`width`],{duration:200})},"& .MuiSwitch-track":{borderRadius:`0.6rem`,opacity:1,backgroundColor:l,boxSizing:`border-box`,...e.applyStyles(`dark`,{backgroundColor:m})}}))})))()}function Be({label:e,helperText:t,textPosition:n=R,fullWidth:r=!1,disabled:i,onChange:a,ariaLabel:o,ariaLabelledBy:s,ariaDescribedBy:c,id:l,slotProps:u,tooltipLabel:d,tooltipPlacement:f=B,...p}){let m=(0,U.useId)(),h=(0,U.useRef)(null),g=(0,U.useRef)(null),_=(0,U.useRef)(null),v=(0,U.useRef)(null),[y,b]=(0,U.useState)([]),x=()=>_.current?.querySelector(`.${N.root}`)??null;(0,U.useEffect)(()=>{d&&b([h.current,g.current,x()].filter(W))},[d,e,t]);let ee=()=>{let e=[h.current,g.current].filter(W),t=e.length>0?e:[x()].filter(W);return t.length>0?Ue(t):new DOMRect},S=l??m,ne=e?`${S}-label`:void 0,C=t?`${S}-helper`:void 0,w=d?`${S}-tooltip`:void 0,ie=r&&(n===I.LEFT||n===I.RIGHT),T=o?void 0:s||ne,E=!!o||!!T,D=!(!d||E||t),ae={role:`switch`,"aria-label":o,"aria-labelledby":D?w:T,"aria-describedby":[c||(E?C:void 0),!D&&w].filter(Boolean).join(` `)||void 0},oe=!!(i&&d),se=oe?{disabled:!1,"aria-disabled":!0,name:void 0,required:!1}:{},{input:O,...ce}=u??{},le=typeof O==`function`?e=>({...ae,...O(e),...se}):{...ae,...O,...se};return U.createElement(U.Fragment,null,U.createElement(Ne,{ref:v,$textPosition:n,$fullWidth:ie,$hasLabel:!!e,$hasHelperText:!!t},(e||t)&&U.createElement(Fe,{$textPosition:n},e&&U.createElement(Ie,{ref:h,id:ne,htmlFor:S,$disabled:i},e),t&&U.createElement(Le,{ref:g,id:C,htmlFor:S,$disabled:i},t)),U.createElement(Pe,{ref:_},U.createElement(Re,{...p,id:S,disabled:i,...oe&&{onClick:Ve},onChange:a,slotProps:{...ce,input:le}})),d&&U.createElement(`span`,{id:w,hidden:!0},d)),d&&U.createElement(te,{reference:v,content:d,placement:f,trigger:`mouseenter focusin`,triggerTarget:y.length>0?y:null,getReferenceClientRect:ee,delay:He,aria:{content:null},plugins:re}))}var U,Ve,He,W,Ue;function We(){return(We=e((()=>{U=t(r()),P(),ze(),V(),S(),ne(),Ve=e=>e.preventDefault(),He=[0,100],W=e=>e!==null,Ue=e=>{let t=e.map(e=>e.getBoundingClientRect()),n=Math.min(...t.map(e=>e.left)),r=Math.min(...t.map(e=>e.top)),i=Math.max(...t.map(e=>e.right)),a=Math.max(...t.map(e=>e.bottom));return new DOMRect(n,r,i-n,a-r)}})))()}var Ge=n({Default:()=>K,Disabled:()=>X,DisabledChecked:()=>Z,DisabledWithTooltip:()=>$,FullWidth:()=>J,FullWidthTextRight:()=>Y,WithHelper:()=>q,WithTooltip:()=>Q,__namedExportsOrder:()=>qe,default:()=>Ke}),G,Ke,K,q,J,Y,X,Z,Q,$,qe;function Je(){return(Je=e((()=>{r(),We(),V(),G=i(),Ke={title:`Components/Form/BBBToggle`,id:`bbbtoggle`,component:Be,tags:[`autodocs`],argTypes:{textPosition:{control:`select`,options:L,description:`Position of label/helper relative to the toggle.`,table:{defaultValue:{summary:`${R}`}}},fullWidth:{control:`boolean`,description:`Stretches the row to its container, putting the text and the switch at opposite ends. Only used with textPosition 'left' or 'right'.`,table:{defaultValue:{summary:`false`}}},label:{control:`text`,description:`Main label text displayed next to the toggle.`},helperText:{control:`text`,description:`Helper text displayed below the label.`},ariaLabel:{control:`text`,description:`Accessible name for the toggle.`},disabled:{control:`boolean`,description:`Disables the toggle and dims its label and helper text when true.`,table:{defaultValue:{summary:`false`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled toggle stays focusable (`aria-disabled`) so the tooltip can be reached."},tooltipPlacement:{control:`select`,options:ke,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${B}`}}},onChange:{control:!1,description:`Change handler fired when toggle state changes.`}}},K={args:{label:`Enable feature`}},q={args:{label:`Enable`,helperText:`Recommended`,textPosition:`right`}},J={args:{label:`Join muted`,helperText:`Joining users are muted by default`,textPosition:`left`,fullWidth:!0},render:e=>(0,G.jsx)(`div`,{style:{width:`24rem`},children:(0,G.jsx)(Be,{...e})})},Y={...J,args:{...J.args,textPosition:`right`}},X={args:{label:`Enable`,helperText:`Recommended`,disabled:!0}},Z={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,defaultChecked:!0}},Q={args:{label:`Enable`,tooltipLabel:`Extra information about this option`}},$={args:{label:`Enable`,helperText:`Recommended`,disabled:!0,tooltipLabel:`Only moderators can change this option`}},qe=[`Default`,`WithHelper`,`FullWidth`,`FullWidthTextRight`,`Disabled`,`DisabledChecked`,`WithTooltip`,`DisabledWithTooltip`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable feature' } }`,...K.parameters?.docs?.source},description:{story:`Basic toggle with only a main label.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ args: { label: 'Enable', helperText: 'Recommended', textPosition: 'right' } }`,...q.parameters?.docs?.source},description:{story:`Adds helper text below the label, with the label/helper positioned to the right of the toggle.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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