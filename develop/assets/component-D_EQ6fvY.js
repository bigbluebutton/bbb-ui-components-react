import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-D1Vg2a4H.js";import{n as r,t as i}from"./styled-components.browser.esm-Dsqh6vCM.js";import{B as a,D as o,Y as s,m as c,r as l,w as u}from"./palette-Cm9WmX6O.js";import{a as d,n as f}from"./typography-D7k23diy.js";import{c as p,l as m,n as h,o as g,r as _}from"./sizing-q7P9L2P4.js";import{g as v,s as y,w as b}from"./md-CUL_dGbD.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),s(),d(),_(),x=i.div`
  display: flex;
  flex-direction: column;
  gap: ${p};
  padding: ${g};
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
  color: ${c};
  display: flex;
  align-items: center;
`,T=i.label`
  color: ${a};
  font-size: ${f}
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`,E=i.button`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${o};
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  aspect-ratio: 1;

  &&:hover,
  &&:active {
    background-color: ${u};
  }
      
  &&:focus {
    outline: 2px solid ${c};
  }
`,D=i.label`
  color: ${a};
  font-size: ${f};
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  border-radius: ${h};
`})))()}function k({title:e,label:t,icon:n=A.createElement(v,{fontSize:`1rem`}),open:r,onRequestClose:i,hideCloseButton:a=!1,children:o,...s}){let c=r!==void 0,[l,u]=(0,A.useState)(!0),d=c?r:l,f=()=>{c||u(!1),i?.()};if(!d)return null;let p=A.createElement(D,null,t,o);return A.createElement(x,{role:`status`,"aria-live":`polite`,"aria-atomic":`true`,"aria-label":e||t,...s},A.createElement(C,null,A.createElement(S,null,A.createElement(w,{"aria-hidden":`true`},n),e&&A.createElement(T,null,e),!e&&p),!a&&A.createElement(E,{type:`button`,"aria-label":`Close`,onClick:f},A.createElement(y,{fontSize:`1rem`}))),e&&p)}var A;function j(){return(j=e((()=>{A=t(n()),O(),b()})))()}export{j as n,k as t};