import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BW3I2sPP.js";import{n as r,r as i,t as a}from"./styled-components.browser.esm-BmiyuX2N.js";import{l as o,r as s}from"./sizing-D5Zn_27N.js";import{n as c,t as l}from"./component-KWQqcRcU.js";var u,d,f,p,m;function h(){return(h=e((()=>{u={NEVER:`never`,ALWAYS:`always`,WIDTH:`width`,OVERFLOW:`overflow`},d=Object.values(u),f=u.NEVER,p=u.WIDTH,m=`20.75rem`})))()}var g,_,v,y,b;function x(){return(x=e((()=>{r(),s(),g=a.div`
  display: flex;
  flex-direction: column;
  gap: ${o};
  width: 100%;
`,_=i`
  flex-direction: row;

  & > * {
    flex: 1 1 0;
  }
`,v=i`
  flex-direction: column;

  & > * {
    flex: 0 0 auto;
  }
`,y=i`
  flex-wrap: wrap;

  & > * {
    flex: 1 1 calc((${({$stackBelow:e})=>e} - 100%) * 999);
  }
`,b=a.div`
  display: flex;
  gap: ${o};
  width: 100%;

  ${({$layout:e})=>{switch(e){case`column`:return v;case`stackBelow`:return y;default:return _}}}

  &[data-measuring] {
    flex-direction: row;
    flex-wrap: nowrap;
  }

  &[data-measuring] > * {
    flex: 0 0 auto;
    width: max-content;
  }
`})))()}function S(e){e.setAttribute(`data-measuring`,``);let t=Array.from(e.children).map(e=>e.getBoundingClientRect().width),n=parseFloat(getComputedStyle(e).columnGap)||0,r=e.getBoundingClientRect().width;return e.removeAttribute(`data-measuring`),t.length<2?!1:Math.max(...t)*t.length+n*(t.length-1)>r+.5}function C(e){let{children:t,footer:n=!1,stack:r=n?p:f,stackBelow:i=m,id:a,dataTest:o,className:s}=e,c=(0,w.useRef)(null),[d,h]=(0,w.useState)(!1);(0,w.useLayoutEffect)(()=>{let e=c.current;if(r!==u.OVERFLOW||!e){h(!1);return}let t=()=>h(S(e));if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);n.observe(e);let i=new MutationObserver(t);return i.observe(e,{subtree:!0,childList:!0,characterData:!0}),()=>{n.disconnect(),i.disconnect()}},[r]);let _=(()=>{switch(r){case u.ALWAYS:return`column`;case u.WIDTH:return`stackBelow`;case u.OVERFLOW:return d?`column`:`row`;default:return`row`}})();return w.createElement(g,{id:a,className:s,"data-test":o},n&&w.createElement(l,null),w.createElement(b,{ref:c,$layout:_,$stackBelow:i},t))}var w;function T(){return(T=e((()=>{w=t(n()),c(),h(),x()})))()}export{d as a,m as i,T as n,h as o,f as r,C as t};