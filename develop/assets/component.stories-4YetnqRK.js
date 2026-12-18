import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{t as i}from"./jsx-runtime-szGcXQUq.js";import{n as a,r as o,t as s}from"./styled-components.browser.esm-CKnlYk7D.js";import{$ as c,D as l,O as u,Y as d,ct as f,f as p,h as m,p as h,u as g}from"./palette-RWDLIcej.js";import{a as _,r as v}from"./typography-BwjaDuXK.js";import{c as y,o as b,r as x,t as S}from"./sizing-D5Zn_27N.js";import{n as C,t as w}from"./component-BLdMR_-y.js";var T,E,D,O,k;function A(){return(A=e((()=>{a(),f(),x(),_(),T=s.div`
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
  height: 2.5rem;
  padding: ${y} ${b};
  gap: ${y};
  border-radius: ${S};
  border: 1px solid ${g};
  background-color: transparent;
  box-sizing: border-box;
  cursor: text;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus-within {
    border-color: ${h};
    box-shadow: 0 0 0 3px ${p};
  }

  ${({$disabled:e})=>e&&o`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}
`,E=s.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${u};
  width: 1rem;
  height: 1rem;
`,D=s.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: ${d};
  font-size: ${v};
  line-height: 1.5;
  padding: 0;

  &::placeholder {
    color: ${c};
  }

  &:disabled {
    cursor: not-allowed;
  }

  &::-webkit-search-decoration,
  &::-webkit-search-cancel-button,
  &::-webkit-search-results-button,
  &::-webkit-search-results-decoration {
    -webkit-appearance: none;
    appearance: none;
    display: none;
  }

  [dir='rtl'] & {
    text-align: right;
  }
`,O=s.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  color: ${m};
`,k=s.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 1rem;
  height: 1rem;
  color: ${u};
  line-height: 1;
  transition: color 0.1s ease;

  &:hover {
    color: ${l};
  }

  &:focus-visible {
    outline: 2px solid ${h};
    outline-offset: 2px;
    border-radius: 2px;
  }
`})))()}function j({placeholder:e,value:t,onChange:n,onSearch:r,onClear:i,debounce:a=500,isLoading:o=!1,disabled:s=!1,autoFocus:c=!1,inputRef:l,"aria-label":u}){let d=t!==void 0,[f,p]=(0,M.useState)(``),m=(0,M.useRef)(null),h=l??m,g=d?t??``:f,_=g.length>0;(0,M.useEffect)(()=>{if(d||!r)return;let e=setTimeout(()=>{r(f)},a);return()=>clearTimeout(e)},[f,a,r,d]),(0,M.useEffect)(()=>{c&&h.current&&h.current.focus()},[c,h]);let v=(0,M.useCallback)(e=>{let t=e.target.value;d?n?.(t):p(t)},[d,n]),y=(0,M.useCallback)(()=>{i?i():d?n?.(``):(p(``),r?.(``)),h.current?.focus()},[i,d,n,r,h]),b=(0,M.useCallback)(e=>{e.target===e.currentTarget&&h.current?.focus()},[h]);return M.createElement(T,{$disabled:s,onClick:b},M.createElement(E,{"aria-hidden":`true`},M.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,focusable:`false`},M.createElement(`circle`,{cx:`11`,cy:`11`,r:`8`}),M.createElement(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`}))),M.createElement(D,{ref:h,type:`search`,role:`searchbox`,placeholder:e,value:g,onChange:v,disabled:s,"aria-label":u??e}),o&&_&&M.createElement(O,null,M.createElement(w,{size:16,strokeWidth:3})),!o&&_&&M.createElement(k,{type:`button`,onClick:y,"aria-label":`Clear search`,tabIndex:0},M.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,focusable:`false`,"aria-hidden":`true`},M.createElement(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),M.createElement(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`}))))}var M;function N(){return(N=e((()=>{M=t(r()),C(),A()})))()}var P=n({Controlled:()=>V,Default:()=>R,Disabled:()=>H,WithFastDebounce:()=>U,WithLoading:()=>z,__namedExportsOrder:()=>W,default:()=>L}),F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{F=t(r()),N(),I=i(),L={title:`Components/Form/BBBSearch`,id:`bbbsearch`,component:j,tags:[`autodocs`],argTypes:{placeholder:{control:`text`,description:`Placeholder text displayed inside the input.`},debounce:{control:{type:`number`,min:0,max:2e3,step:100},description:"Debounce delay in milliseconds applied to `onSearch`."},isLoading:{control:`boolean`,description:`Shows a spinner and hides the clear button when true.`},disabled:{control:`boolean`,description:`Disables the input.`},autoFocus:{control:`boolean`,description:`Focuses the input on mount.`}}},R={args:{placeholder:`Search participants...`,debounce:500,onSearch:e=>console.log(`onSearch:`,e)}},z={args:{placeholder:`Search messages...`,isLoading:!0,value:`hello`}},B=e=>{let[t,n]=(0,F.useState)(``);return(0,I.jsx)(j,{...e,value:t,onChange:n,onClear:()=>n(``),placeholder:`Filter results...`})},V={render:e=>(0,I.jsx)(B,{...e})},H={args:{placeholder:`Search disabled...`,disabled:!0}},U={args:{placeholder:`Search (100ms debounce)...`,debounce:100,onSearch:e=>console.log(`onSearch:`,e)}},W=[`Default`,`WithLoading`,`Controlled`,`Disabled`,`WithFastDebounce`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search participants...',
    debounce: 500,
    onSearch: (term: string) => console.log('onSearch:', term),
  },
}`,...R.parameters?.docs?.source},description:{story:`Basic uncontrolled usage — simplest way to use BBBSearch.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search messages...',
    isLoading: true,
    value: 'hello',
  },
}`,...z.parameters?.docs?.source},description:{story:`Shows the loading spinner while a search is in progress.`,...z.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledSearch {...args} />,
}`,...V.parameters?.docs?.source},description:{story:`Controlled mode — parent manages the value.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search disabled...',
    disabled: true,
  },
}`,...H.parameters?.docs?.source},description:{story:`Disabled state.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search (100ms debounce)...',
    debounce: 100,
    onSearch: (term: string) => console.log('onSearch:', term),
  },
}`,...U.parameters?.docs?.source},description:{story:`Fast debounce for instant-search scenarios.`,...U.parameters?.docs?.description}}}})))()}export{P as n,G as r,R as t};