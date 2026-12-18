import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CJrDa8kh.js";import{O as r,T as i,Y as a,ct as o,dt as s,h as c,i as l,ut as u}from"./palette-B6I95Ael.js";import{o as d,r as f}from"./typography-CnH_ZbR8.js";import{c as p,l as m,n as h,o as g,r as _}from"./sizing-D5Zn_27N.js";import{g as v,s as y,w as b}from"./md-BqdkjJcg.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{s(),o(),d(),_(),x=u.div`
  display: flex;
  flex-direction: column;
  gap: ${p};
  padding: ${g};
  background-color: ${l};
`,S=u.div`
  display: flex;
  flex-direction: row;
  gap: ${m};
`,C=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,w=u.div`
  color: ${c};
  display: flex;
  align-items: center;
`,T=u.label`
  color: ${a};
  font-size: ${f}
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`,E=u.button`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${r};
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  aspect-ratio: 1;

  &&:hover,
  &&:active {
    background-color: ${i};
  }
      
  &&:focus {
    outline: 2px solid ${c};
  }
`,D=u.label`
  color: ${a};
  font-size: ${f};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  border-radius: ${h};
`})))()}function k({title:e,label:t,icon:n=A.createElement(v,{fontSize:`1rem`}),open:r,onRequestClose:i,hideCloseButton:a=!1,children:o,...s}){let c=r!==void 0,[l,u]=(0,A.useState)(!0),d=c?r:l,f=()=>{c||u(!1),i?.()};if(!d)return null;let p=A.createElement(D,null,t,o);return A.createElement(x,{role:`status`,"aria-live":`polite`,"aria-atomic":`true`,"aria-label":e||t,...s},A.createElement(C,null,A.createElement(S,null,A.createElement(w,{"aria-hidden":`true`},n),e&&A.createElement(T,null,e),!e&&p),!a&&A.createElement(E,{type:`button`,"aria-label":`Close`,onClick:f},A.createElement(y,{fontSize:`1rem`}))),e&&p)}var A;function j(){return(j=e((()=>{A=t(n()),O(),b()})))()}export{j as n,k as t};