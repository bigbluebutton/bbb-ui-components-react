import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-DNWXzi2k.js";import{n as r,t as i}from"./styled-components.browser.esm-BFeHIgJg.js";import{B as a,J as o,Y as s,m as c,r as l}from"./palette-Cm9WmX6O.js";import{a as u,n as d}from"./typography-D7k23diy.js";import{c as f,o as p,r as m,t as h}from"./sizing-BlNAKaGC.js";import{p as g,w as _}from"./md-DeC5duhz.js";import{a as v,i as y,n as b,t as x}from"./tooltip-DqRDw0Wi.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{r(),s(),u(),m(),S=i.button`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: ${f};
  background-color: transparent;
  border-radius: ${h};

  &:hover {
    background: ${l};
  }
`,C=i.div`
  display: flex;
  align-items: center;
  width: 100%;
  padding: ${f};
  border-radius: ${h};
  gap: ${p};
`,w=i.div`
  width: 1.375rem;
  height: 1.375rem;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: ${({$expanded:e})=>e?`rotate(180deg)`:`rotate(0deg)`};
  transition: all 0.3s ease;
  border-radius: 50%;
  background-color: ${c};

  svg {
    color: ${o};
    font-size: 1.25rem;
    transition: transform 0.3s ease;
  }

  &:hover {
    filter: brightness(0.9);
  }
`,T=i.span`
  display: flex;
  align-items: center;
  margin-left: ${({$position:e})=>e===`right`?`auto`:`0`};
`,E=i.span`
  font-size: ${d};
  font-weight: 400;
  color: ${a};
  overflow: hidden;
  text-overflow: ellipsis;
`,D=i.div`
  max-height: ${({$expanded:e,$scrollHeight:t})=>e?`${t}px`:`0`};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
  padding: 0px 1rem;
`})))()}var k,A,j,M,N,P;function F(){return(F=e((()=>{k={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},A=Object.values(k),j=k.TOP,M={LEFT:`left`,RIGHT:`right`},N=Object.values(M),P=M.LEFT})))()}function I({title:e,tooltipLabel:t=void 0,tooltipPlacement:n=j,ariaLabel:r,ariaLabelledBy:i,ariaDescribedBy:a,buttonHeader:o=null,buttonHeaderPosition:s=P,children:c}){let[l,u]=(0,L.useState)(!1),d=(0,L.useRef)(null),f=L.createElement(S,{onClick:()=>u(e=>!e),"aria-label":r,"aria-labelledby":i,"aria-describedby":a},L.createElement(C,null,L.createElement(w,{$expanded:l},L.createElement(g,null)),L.createElement(E,null,e),L.createElement(T,{$position:s},o)));return L.createElement(L.Fragment,null,t?L.createElement(y,{content:t,placement:n,plugins:x},f):f,L.createElement(D,{ref:d,$expanded:l,$scrollHeight:d.current?.scrollHeight||0},c))}var L;function R(){return(R=e((()=>{L=t(n()),O(),_(),v(),b(),F()})))()}export{P as a,F as c,N as i,R as n,j as o,M as r,A as s,I as t};