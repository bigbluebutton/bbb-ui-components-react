import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CF9i_PEx.js";import{t as r}from"./jsx-runtime-BC4d_IfC.js";import{n as i,r as a,t as o}from"./styled-components.browser.esm-B8-RLOVu.js";import{B as s,F as c,N as l,b as u,c as d,i as f,o as p,s as m,x as h}from"./palette-k-hNuN4G.js";import{a as g,r as _}from"./typography-D7k23diy.js";import{c as v,o as y,r as b,t as x}from"./sizing-q7P9L2P4.js";import{n as S,t as C}from"./component-B1hx2UqC.js";var w,T,E,D,O;function k(){return(k=e((()=>{i(),s(),b(),g(),w=o.div`
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
  height: 2.5rem;
  padding: ${v} ${y};
  gap: ${v};
  border-radius: ${x};
  border: 1px solid ${f};
  background-color: transparent;
  box-sizing: border-box;
  cursor: text;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus-within {
    border-color: ${m};
    box-shadow: 0 0 0 3px ${p};
  }

  ${({$disabled:e})=>e&&a`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}
`,T=o.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${h};
  width: 1rem;
  height: 1rem;
`,E=o.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: ${l};
  font-size: ${_};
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
`,D=o.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  color: ${d};
`,O=o.button`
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
  color: ${h};
  line-height: 1;
  transition: color 0.1s ease;

  &:hover {
    color: ${u};
  }

  &:focus-visible {
    outline: 2px solid ${m};
    outline-offset: 2px;
    border-radius: 2px;
  }
`})))()}function A({placeholder:e,value:t,onChange:n,onSearch:r,onClear:i,debounce:a=500,isLoading:o=!1,disabled:s=!1,autoFocus:c=!1,inputRef:l,"aria-label":u}){let d=t!==void 0,[f,p]=(0,j.useState)(``),m=(0,j.useRef)(null),h=l??m,g=d?t??``:f,_=g.length>0;(0,j.useEffect)(()=>{if(d||!r)return;let e=setTimeout(()=>{r(f)},a);return()=>clearTimeout(e)},[f,a,r,d]),(0,j.useEffect)(()=>{c&&h.current&&h.current.focus()},[c,h]);let v=(0,j.useCallback)(e=>{let t=e.target.value;d?n?.(t):p(t)},[d,n]),y=(0,j.useCallback)(()=>{i?i():d?n?.(``):(p(``),r?.(``)),h.current?.focus()},[i,d,n,r,h]),b=(0,j.useCallback)(e=>{e.target===e.currentTarget&&h.current?.focus()},[h]);return j.createElement(w,{$disabled:s,onClick:b},j.createElement(T,{"aria-hidden":`true`},j.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,focusable:`false`},j.createElement(`circle`,{cx:`11`,cy:`11`,r:`8`}),j.createElement(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`}))),j.createElement(E,{ref:h,type:`search`,role:`searchbox`,placeholder:e,value:g,onChange:v,disabled:s,"aria-label":u??e}),o&&_&&j.createElement(D,null,j.createElement(C,{size:16,strokeWidth:3})),!o&&_&&j.createElement(O,{type:`button`,onClick:y,"aria-label":`Clear search`,tabIndex:0},j.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,focusable:`false`,"aria-hidden":`true`},j.createElement(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),j.createElement(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`}))))}var j;function M(){return(M=e((()=>{j=t(n()),S(),k()})))()}var N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{N=t(n()),M(),P=r(),F={title:`Components/Form/BBBSearch`,id:`bbbsearch`,component:A,tags:[`autodocs`],argTypes:{placeholder:{control:`text`,description:`Placeholder text displayed inside the input.`},debounce:{control:{type:`number`,min:0,max:2e3,step:100},description:"Debounce delay in milliseconds applied to `onSearch`."},isLoading:{control:`boolean`,description:`Shows a spinner and hides the clear button when true.`},disabled:{control:`boolean`,description:`Disables the input.`},autoFocus:{control:`boolean`,description:`Focuses the input on mount.`}}},I={args:{placeholder:`Search participants...`,debounce:500,onSearch:e=>console.log(`onSearch:`,e)}},L={args:{placeholder:`Search messages...`,isLoading:!0,value:`hello`}},R=e=>{let[t,n]=(0,N.useState)(``);return(0,P.jsx)(A,{...e,value:t,onChange:n,onClear:()=>n(``),placeholder:`Filter results...`})},z={render:e=>(0,P.jsx)(R,{...e})},B={args:{placeholder:`Search disabled...`,disabled:!0}},V={args:{placeholder:`Search (100ms debounce)...`,debounce:100,onSearch:e=>console.log(`onSearch:`,e)}},H=[`Default`,`WithLoading`,`Controlled`,`Disabled`,`WithFastDebounce`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search participants...',
    debounce: 500,
    onSearch: (term: string) => console.log('onSearch:', term),
  },
}`,...I.parameters?.docs?.source},description:{story:`Basic uncontrolled usage — simplest way to use BBBSearch.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search messages...',
    isLoading: true,
    value: 'hello',
  },
}`,...L.parameters?.docs?.source},description:{story:`Shows the loading spinner while a search is in progress.`,...L.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledSearch {...args} />,
}`,...z.parameters?.docs?.source},description:{story:`Controlled mode — parent manages the value.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search disabled...',
    disabled: true,
  },
}`,...B.parameters?.docs?.source},description:{story:`Disabled state.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search (100ms debounce)...',
    debounce: 100,
    onSearch: (term: string) => console.log('onSearch:', term),
  },
}`,...V.parameters?.docs?.source},description:{story:`Fast debounce for instant-search scenarios.`,...V.parameters?.docs?.description}}}})))()}U();export{z as Controlled,I as Default,B as Disabled,V as WithFastDebounce,L as WithLoading,H as __namedExportsOrder,F as default};