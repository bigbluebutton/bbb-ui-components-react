import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BWFNyNOg.js";import{E as r,M as i,N as a,c as o,g as s,j as c,n as l,v as u}from"./palette-ns-bFYXM.js";import{a as d,n as f}from"./typography-DF_59QEU.js";import{a as p,c as m,n as h,r as g,s as _}from"./sizing-DUQDcnK7.js";import{g as v,s as y,w as b}from"./md-JD61STAU.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{a(),c(),d(),g(),x=i.div`
  display: flex;
  flex-direction: column;
  gap: ${_};
  padding: ${p};
  background-color: ${l};
`,S=i.div`
  display: flex;
  flex-direction: row;
  gap: ${m};
`,C=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,w=i.div`
  color: ${o};
  display: flex;
  align-items: center;
`,T=i.label`
  color: ${r};
  font-size: ${f}
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`,E=i.button`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${u};
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  aspect-ratio: 1;

  &&:hover,
  &&:active {
    background-color: ${s};
  }
      
  &&:focus {
    outline: 2px solid ${o};
  }
`,D=i.label`
  color: ${r};
  font-size: ${f};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  border-radius: ${h};
`})))()}function k({title:e,label:t,icon:n=A.createElement(v,{fontSize:`1rem`}),open:r,onRequestClose:i,hideCloseButton:a=!1,children:o,...s}){let c=r!==void 0,[l,u]=(0,A.useState)(!0),d=c?r:l,f=()=>{c||u(!1),i?.()};if(!d)return null;let p=A.createElement(D,null,t,o);return A.createElement(x,{role:`status`,"aria-live":`polite`,"aria-atomic":`true`,"aria-label":e||t,...s},A.createElement(C,null,A.createElement(S,null,A.createElement(w,{"aria-hidden":`true`},n),e&&A.createElement(T,null,e),!e&&p),!a&&A.createElement(E,{type:`button`,"aria-label":`Close`,onClick:f},A.createElement(y,{fontSize:`1rem`}))),e&&p)}var A;function j(){return(j=e((()=>{A=t(n()),O(),b()})))()}export{j as n,k as t};