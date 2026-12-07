import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BWFNyNOg.js";import{F as r,M as i,N as a,P as o,c as s,j as c}from"./palette-ns-bFYXM.js";var l,u,d,f,p;function m(){return(m=e((()=>{a(),c(),l=r`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,u=r`
  0%   { stroke-dasharray: 1, 200; stroke-dashoffset: 0; }
  50%  { stroke-dasharray: 100, 200; stroke-dashoffset: -15; }
  100% { stroke-dasharray: 100, 200; stroke-dashoffset: -125; }
`,d=i.div`
  width: ${({$size:e})=>typeof e==`number`?`${e}px`:e};
  height: ${({$size:e})=>typeof e==`number`?`${e}px`:e};
  display: inline-grid;
  place-items: center;
  overflow: hidden;
`,f=i.svg`
  width: 100%;
  height: 100%;
  transform-origin: center;
  overflow: visible;
  ${({$animate:e})=>e&&o`
      animation: ${l} 1.4s linear infinite;
    `}
`,p=i.circle`
  fill: none;
  stroke: ${s};
  stroke-width: ${({$strokeWidth:e})=>e}px;
  stroke-linecap: round;
  ${({$animate:e})=>e&&o`
      animation: ${u} 1.4s ease-in-out infinite;
    `}

  ${({$animate:e})=>!e&&o`
      stroke-dasharray: 94.2 31.4;
      stroke-dashoffset: 0;
    `}
`})))()}var h,g;function _(){return(_=e((()=>{h=t(n()),m(),g=({size:e=48,strokeWidth:t=4,animate:n=!0})=>h.createElement(d,{$size:e,role:`progressbar`,"aria-label":`Loading`,"aria-busy":n},h.createElement(f,{viewBox:`0 0 50 50`,$animate:n,focusable:`false`,"aria-hidden":`true`},h.createElement(p,{className:`path`,cx:`25`,cy:`25`,r:`20`,$animate:n,$strokeWidth:t})))})))()}export{_ as n,g as t};