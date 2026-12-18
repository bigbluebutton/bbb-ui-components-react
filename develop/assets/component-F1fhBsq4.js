import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-CJrDa8kh.js";import{$ as r,C as i,O as a,P as o,S as s,T as c,Y as l,ct as u,d,dt as f,ft as p,h as m,i as h,j as g,l as _,n as ee,ot as v,p as y,u as te,ut as b,v as x,w as S,x as C}from"./palette-B6I95Ael.js";import{i as w,o as T}from"./typography-CnH_ZbR8.js";import{c as E,f as D,l as O,n as ne,o as re,r as ie,t as k,u as A}from"./sizing-D5Zn_27N.js";import{o as ae,w as oe,x as se}from"./md-BqdkjJcg.js";import{a as j,i as ce,n as M,t as le}from"./tooltip-DgDCS-Wu.js";var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,ue,de,fe,pe,me,he,J,ge,_e,Y;function X(){return(X=e((()=>{u(),ie(),N={PRIMARY:`primary`,SECONDARY:`secondary`,TERTIARY:`tertiary`,SUBTLE:`subtle`},P=Object.values(N),F=P[0],I={DEFAULT:`default`,DANGER:`danger`,NEUTRAL:`neutral`},L=Object.values(I),R=L[0],z={MEDIUM:`md`,SMALL:`sm`},B=Object.values(z),V=B[0],H={DEFAULT:`default`,STACKED:`stacked`,CIRCLE:`circle`,SQUARED:`squared`},U=Object.values(H),W=U[0],G={NOWRAP:`nowrap`,WRAP:`wrap`,ELLIPSIS:`ellipsis`},K=Object.values(G),q=G.NOWRAP,ue={TOP:`top`,BOTTOM:`bottom`,LEFT:`left`,RIGHT:`right`},de=Object.values(ue),fe=ue.TOP,pe={BUTTON:`button`,SUBMIT:`submit`,RESET:`reset`},me=Object.values(pe),he=pe.BUTTON,J={primary:{default:{color:v,background:m,border:m,hoverColor:v,hoverBackground:S,hoverBorder:S,outline:m},danger:{color:v,background:C,border:d,hoverColor:v,hoverBackground:s,hoverBorder:d,outline:C},neutral:{color:i,background:v,border:!1,hoverColor:i,hoverBackground:x,hoverBorder:!1,outline:m}},secondary:{default:{color:m,background:_,border:y,hoverColor:S,hoverBackground:_,hoverBorder:S,outline:m},danger:{color:C,background:_,border:d,hoverColor:s,hoverBackground:_,hoverBorder:s,outline:C},neutral:{color:i,background:v,border:!1,hoverColor:i,hoverBackground:x,hoverBorder:!1,outline:m}},tertiary:{default:{color:m,background:ee,border:!1,hoverColor:S,hoverBackground:c,hoverBorder:!1,outline:m},danger:{color:v,background:s,border:!1,hoverColor:v,hoverBackground:C,hoverBorder:!1,outline:s},neutral:{color:i,background:v,border:!1,hoverColor:i,hoverBackground:x,hoverBorder:!1,outline:m}},subtle:{default:{color:r,iconColor:a,background:`transparent`,border:!1,hoverColor:r,hoverBackground:g,hoverBorder:!1,outline:a},danger:{color:C,background:!1,border:!1,hoverColor:s,hoverBackground:g,hoverBorder:!1,outline:C},neutral:{color:i,background:`transparent`,border:!1,hoverColor:i,hoverBackground:g,hoverBorder:!1,outline:a}}},ge={color:o,background:h,border:!1,outline:o},_e={default:{color:v,background:S,border:S},danger:{color:v,background:s,border:s},neutral:{color:v,background:S,border:S}},Y={sm:{padding:`${E} ${O}`,iconBoxSize:A},md:{padding:re,iconBoxSize:D}}})))()}var ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,Z,ke,Ae,je,Q,Me,Ne;function Pe(){return(Pe=e((()=>{f(),X(),ie(),u(),T(),{color:ve,background:ye,border:be,outline:xe}=ge,Se=p`
  cursor: pointer;
  user-select: none;
  font-weight: 600;
  line-height: normal;
  text-align: center;
  white-space: nowrap;
  text-transform: none;
  position: relative;
  transition: opacity 0.2s ease-in-out;

  ${({$size:e})=>`padding: ${(Y[e??V]??Y[V]).padding};`}

  ${({$color:e,$variant:t})=>{let n=e||R,{color:r,iconColor:i,background:a,border:o,hoverColor:s,hoverBackground:c,hoverBorder:l,outline:u}=J[t||F][n];return p`
      & span {
        color: ${r};
      }
      ${i?`color: ${i}`:`color: ${r}`};
      ${a&&`background-color: ${a};`}
      ${o?`border: 1px solid ${o};`:`border: 1px solid transparent;`}

      &&:not(:disabled):not([aria-disabled='true']) {
        &:hover:not(:has(> [data-is-aux-icon]:hover)),
        &:active {
          color: ${s};
          ${c&&`background-color: ${c};`}
          ${l?`border: 1px solid ${l};`:`border: 1px solid transparent;`}
        }
      }
      &&:focus {
        border: 1px solid transparent;
        outline: 2px solid ${u};
      }
    `}}

  ${({$variant:e})=>e===N.SUBTLE&&`
    text-decoration: underline;
  `}

  ${({$pressed:e,$color:t})=>{if(!e)return null;let{color:n,background:r,border:i}=_e[t||R];return p`
      & span {
        color: ${n};
      }
      color: ${n};
      background-color: ${r};
      border: 1px solid ${i};

      &&:not(:disabled):not([aria-disabled='true']) {
        &:hover:not(:has(> [data-is-aux-icon]:hover)),
        &:active {
          color: ${n};
          background-color: ${r};
          border: 1px solid ${i};
        }
      }
    `}}

  ${({$pressed:e})=>e?p`
    &:disabled,
    &[aria-disabled='true'] {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `:p`
    &:disabled,
    &[aria-disabled='true'] {
      cursor: not-allowed;
      & span {
        color: ${ve};
      }
      color: ${ve};
      ${ye?`background-color: ${ye}`:`background-color: transparent`};
      border: ${be?`1px solid ${be}`:`1px solid transparent`};
    }
  `}
  &:disabled {
    pointer-events: none;
  }
  &&[aria-disabled='true']:focus {
    outline: 2px solid ${xe};
  }
`,Ce=p`
  width: 4.5rem;
  height: 4.5rem;
  border-radius: ${k} !important;
  border: 1px solid ${te} !important;
  padding: ${E} !important;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,we=p`
  ${({$size:e})=>{let{iconBoxSize:t}=Y[e??V]??Y[V];return`width: ${t}; height: ${t};`}}
  aspect-ratio: 1;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`,Te=p`
  ${we}
  border-radius: 50%;
`,Ee=p`
  ${we}
  border-radius: ${ne};
`,De=p`
  display: ${({$fullWidth:e})=>e?`flex`:`inline-flex`};
  ${({$fullWidth:e})=>e&&`width: 100%;`}
  ${({$labelOverflow:e})=>{switch(e){case G.WRAP:return`
          white-space: normal;
          overflow-wrap: anywhere;
        `;case G.ELLIPSIS:return`
          min-width: 0;
          max-width: 100%;
        `;default:return null}}}
  justify-content: center;
  align-items: center;
  gap: ${E};
  border-radius: ${k};
`,Oe=b.div`
  ${({$layout:e})=>e===H.STACKED&&`
    width: 5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: center;
  `}
`,Z=b.button`
  ${Se}

  ${({$layout:e})=>{switch(e){case H.STACKED:return Ce;case H.CIRCLE:return Te;case H.SQUARED:return Ee;default:return De}}}
`,ke=b.div`
  ${({$hover:e,$variant:t,$color:n})=>e?p`
      &&:hover,
      &&:active {
        ${J[t][n].hoverBackground&&`background-color: ${J[t][n].hoverBackground};`}
      }

      &&:focus {
        outline: 1px solid ${J[t][n].outline};
      }
    `:null}
  border-radius: 50%;
  padding: 0.2rem;
  position: absolute;
  top: 0.1rem;
  right: 0.1rem;
  & svg {
    font-size: 1.25rem;
  }
`,Ae=b.div`
  display: flex;
  align-items: center;
  justify-content: center;
`,je=b.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;

  > i {
    font-size: 2rem;
  }
`,Q=b.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${E};
`,Me=b.span`
  ${({$truncate:e})=>e&&`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `}
`,Ne=b.div`
  color: ${l};
  font-size: ${w};
  width: 100%;
  text-align: center;
  line-height: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`})))()}function Fe(e){let{id:t=``,dataTest:n,label:r,tooltipLabel:i,tooltipPlacement:a=fe,onClick:o,onKeyDown:s,ariaLabel:c=``,ariaLabelledBy:l=``,ariaDescribedBy:u=``,color:d=R,variant:f=F,size:p=V,layout:m=W,type:h=he,disabled:g=!1,pressed:_,children:ee,showFeedback:v=!1,feedbackContent:y=$.createElement(ae,{fontSize:`small`}),feedbackDuration:te=2e3,className:b}=e,x=m===H.DEFAULT&&`labelOverflow`in e&&e.labelOverflow||q,S=x===G.ELLIPSIS,C=(0,$.useRef)(null),[w,T]=(0,$.useState)(!1);(0,$.useEffect)(()=>()=>{C.current&&clearTimeout(C.current)},[]);let E=!!(g&&i),D=(0,$.useCallback)(e=>{E?e.preventDefault():(o(e),v&&(T(!0),C.current&&clearTimeout(C.current),C.current=setTimeout(()=>T(!1),te)))},[E,o,v,te]),O=(0,$.useRef)(null),ne=(0,$.useRef)(null),re=(0,$.useRef)(null),[ie,k]=(0,$.useState)(!1);(0,$.useEffect)(()=>{let e=re.current;if(!S||!e||typeof ResizeObserver>`u`){k(!1);return}let t=new ResizeObserver(()=>{k(e.scrollWidth>e.clientWidth)});return t.observe(e),()=>t.disconnect()},[S,r,w]);let A={},oe=(0,$.useId)(),j=`${t||oe}-label`,M=`${t||oe}-tooltip`,N=m===H.STACKED||m===H.DEFAULT&&(!!r||w),P=!!(l||c||r||m===H.DEFAULT&&ee),I=!(!i||P);A[`aria-label`]=c||r,l?A[`aria-labelledby`]=l:I?A[`aria-labelledby`]=M:N&&(A[`aria-labelledby`]=j);let L=[u,i&&!I&&M].filter(Boolean).join(` `);L&&(A[`aria-describedby`]=L),_!==void 0&&(A[`aria-pressed`]=_);let z={disabled:g&&!E,"aria-disabled":E||void 0},B=i&&$.createElement(`span`,{id:M,hidden:!0},i),U=(()=>{if(e.layout===H.CIRCLE||e.layout===H.SQUARED){let{icon:r}=e,i=n||`button-${t||`default`}`;return $.createElement(Z,{ref:O,id:t,className:b,type:h,"data-test":i,onClick:D,onKeyDown:s,...A,$color:d,$variant:f,$size:p,$layout:m,$pressed:_,...z},w?$.createElement(Q,{role:`status`,"aria-live":`polite`},y):r,B)}if(e.layout===H.STACKED){let{icon:i,helperIcon:a=$.createElement(se,{fontSize:`small`}),hideHelperIcon:o=!1,helperOnClick:c=null}=e,l=n||`${H.STACKED}-button-${t||r||`default`}`;return $.createElement(Oe,{ref:ne,className:b,"data-test":l,$layout:m},$.createElement(Z,{id:t,type:h,onClick:D,onKeyDown:s,...A,$color:d,$variant:f,$size:p,$layout:m,$pressed:_,...z},!o&&$.createElement(ke,{...c&&{"data-is-aux-icon":!0},...c&&{"aria-label":A[`aria-label`]+` helper`},...c&&{role:`button`},$hover:c!==null&&!g,$color:d,$variant:f,onClick:e=>{c&&!g&&(c(e),e.preventDefault(),e.stopPropagation())}},$.createElement(Ae,null,a)),w?$.createElement(je,null,$.createElement(Q,{role:`status`,"aria-live":`polite`},y)):i&&$.createElement(je,null,i),B),$.createElement(Ne,{id:j},r))}let{iconStart:i,iconEnd:a,fullWidth:o=!1}=e,c=n||`button-${t||r||`default`}`;return $.createElement(Z,{ref:O,id:t,className:b,type:h,"data-test":c,onClick:D,onKeyDown:s,...A,$color:d,$variant:f,$size:p,$layout:m,$fullWidth:o,$labelOverflow:x,$pressed:_,...z},w?$.createElement(Q,{id:j,role:`status`,"aria-live":`polite`},y):$.createElement($.Fragment,null,i&&i,r&&$.createElement(Me,{id:j,ref:re,$truncate:S},r),ee,a&&a),B)})(),K=!i&&S&&!!r;return $.createElement($.Fragment,null,U,(i||K)&&$.createElement(ce,{reference:m===H.STACKED?ne:O,content:i||r,placement:a,plugins:le,disabled:K&&!ie,trigger:`mouseenter focusin`,aria:{content:null}}))}var $;function Ie(){return(Ie=e((()=>{$=t(n()),oe(),X(),Pe(),j(),M()})))()}export{me as _,q as a,X as b,fe as c,K as d,H as f,de as g,B as h,R as i,he as l,z as m,Ie as n,W as o,U as p,L as r,V as s,Fe as t,F as u,N as v,P as y};