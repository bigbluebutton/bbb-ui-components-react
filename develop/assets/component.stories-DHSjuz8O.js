import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{n,t as r}from"./runtime-OZwOKVCd.js";import{h as i}from"./iframe-D9Vu_2h9.js";import{t as a}from"./jsx-runtime-zJFeQcx1.js";import{n as o,t as s}from"./styled-components.browser.esm-5_bV0LbN.js";import{S as c,t as l,w as u}from"./md-BUFnr_oZ.js";import{b as d,h as f,n as p,s as m,t as h,v as g,y as _}from"./component-CcO3sB-b.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./component-7_KSAkNB.js";var w;function T(){return(T=e((()=>{d(),w=g.SECONDARY})))()}var E;function D(){return(D=e((()=>{o(),E=s.div`
  width: 100%;
`})))()}function O(e){let{options:t,value:n=null,onChange:r,ariaLabel:i,ariaLabelledBy:a,stack:o=S,stackBelow:s=y,disabled:c=!1,size:l=m,variant:u=w,id:d,dataTest:f,className:p}=e;return k.createElement(E,{id:d,className:p,role:`group`,"aria-label":i,"aria-labelledby":a,"data-test":f},k.createElement(C,{stack:o,stackBelow:s},t.map(e=>{let t=e.value===n;return k.createElement(h,{key:e.value,label:e.label,iconStart:e.iconStart,dataTest:e.dataTest,variant:u,size:l,pressed:t,disabled:c||!!e.disabled,fullWidth:!0,onClick:()=>{t||r(e.value)}})})))}var k;function A(){return(A=e((()=>{k=t(i()),p(),b(),d(),x(),T(),D()})))()}function j(e){let{value:t,onChange:n}=e,[r,i]=(0,M.useState)(t);return(0,N.jsx)(O,{...e,value:r,onChange:e=>{i(e),n(e)}})}var M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{r(),M=t(i()),u(),A(),T(),x(),d(),N=a(),n(),{fn:P}=__STORYBOOK_MODULE_TEST__,F=[{value:`timer`,label:`Timer`,iconStart:(0,N.jsx)(l,{size:`1.25rem`})},{value:`stopwatch`,label:`Stopwatch`,iconStart:(0,N.jsx)(c,{size:`1.25rem`})}],I=[{value:`tf`,label:`True / False`},{value:`a4`,label:`A / B / C / D`},{value:`yna`,label:`Yes / No / Abstention`},{value:`response`,label:`User response`}],L={title:`Components/Form/BBBSegmentedControl`,id:`bbbsegmentedcontrol`,component:O,tags:[`autodocs`],argTypes:{options:{control:`object`,description:"Options rendered as buttons, in order. Each option has a `value`, a `label`, and optionally `iconStart`, `disabled` and `dataTest`."},value:{control:`text`,description:"Value of the selected option; `null` or a value missing from `options` leaves every option unselected.",table:{defaultValue:{summary:`null`}}},onChange:{control:!1,description:`Called with the picked option's value; not called when the already selected option is clicked.`},ariaLabel:{control:`text`,description:"Accessible name for the group; provide this or `ariaLabelledBy`."},ariaLabelledBy:{control:`text`,description:"Id of the element that labels the group; provide this or `ariaLabel`."},stack:{control:`select`,options:v,description:`When the options leave their single row of equal-width buttons for a stack of full-width ones; see BBBButtonGroup's \`stack\`. Allowed values: ${v.join(`, `)}.`,table:{defaultValue:{summary:S}}},stackBelow:{control:`text`,description:'Group width, as a CSS length, below which `stack="width"` stacks the options.',table:{defaultValue:{summary:y}}},disabled:{control:`boolean`,description:`Disables every option; the selected one keeps a faded pressed fill, so the current choice stays visible.`,table:{defaultValue:{summary:`false`}}},size:{control:`select`,options:f,description:`Size of the option buttons. Allowed values: ${f.join(`, `)}.`,table:{defaultValue:{summary:m}}},variant:{control:`select`,options:_,description:`Button variant of the unselected options; the selected one shows BBButton's pressed fill. Allowed values: ${_.join(`, `)}.`,table:{defaultValue:{summary:w}}},id:{control:`text`,description:"HTML `id` for the group element."},dataTest:{control:`text`,description:"Value for the group's `data-test` attribute."},className:{control:!1,description:"Class name forwarded to the group element, so `styled(BBBSegmentedControl)` works."}},args:{onChange:P()},decorators:[e=>(0,N.jsx)(`div`,{style:{width:`20rem`},children:(0,N.jsx)(e,{})})],render:e=>(0,N.jsx)(j,{...e})},R={args:{ariaLabel:`Timer mode`,options:F,value:`timer`}},z={args:{ariaLabel:`Response type`,stack:`always`,options:I,value:null}},B={args:{ariaLabel:`Timer mode`,options:F,value:`timer`,disabled:!0}},V={name:`Disabled Option`,args:{ariaLabel:`Response type`,stack:`always`,options:I.map(e=>e.value===`response`?{...e,disabled:!0}:e),value:`tf`}},H=[`Default`,`Stacked`,`Disabled`,`DisabledOption`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ariaLabel: 'Timer mode',
    options: TIMER_OPTIONS,
    value: 'timer',
  },
}`,...R.parameters?.docs?.source},description:{story:`Two options side by side, like the timer panel's Timer/Stopwatch switch; clicking an option selects it.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ariaLabel: 'Response type',
    stack: 'always',
    options: RESPONSE_TYPE_OPTIONS,
    value: null,
  },
}`,...z.parameters?.docs?.source},description:{story:`Options always stacked at full width with nothing selected yet, like the poll panel's response types.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ariaLabel: 'Timer mode',
    options: TIMER_OPTIONS,
    value: 'timer',
    disabled: true,
  },
}`,...B.parameters?.docs?.source},description:{story:`The whole group disabled, as when the timer is running; the selected option stays visible.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Disabled Option',
  args: {
    ariaLabel: 'Response type',
    stack: 'always',
    options: RESPONSE_TYPE_OPTIONS.map((option) => (
      option.value === 'response' ? { ...option, disabled: true } : option
    )),
    value: 'tf',
  },
}`,...V.parameters?.docs?.source},description:{story:`A single option disabled while the others stay selectable.`,...V.parameters?.docs?.description}}}})))()}U();export{R as Default,B as Disabled,V as DisabledOption,z as Stacked,H as __namedExportsOrder,L as default};