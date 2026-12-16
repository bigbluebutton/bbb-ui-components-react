import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BQMzJM_j.js";import{t as r}from"./jsx-runtime-BfpoynUU.js";import{n as i,r as a,t as o}from"./styled-components.browser.esm-Bwd9h8q2.js";import{B as s,z as c}from"./palette-k-hNuN4G.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),l=`40px`,u=`14px`,d=`rgba(0, 0, 0, .2)`,f=e=>[{image:`linear-gradient(${e} 30%, transparent)`,position:`0 0`,size:`100% ${l}`,attachment:`local`},{image:`linear-gradient(transparent, ${e} 70%)`,position:`0 100%`,size:`100% ${l}`,attachment:`local`},{image:`radial-gradient(farthest-side at 50% 0, ${d}, transparent)`,position:`0 0`,size:`100% ${u}`,attachment:`scroll`},{image:`radial-gradient(farthest-side at 50% 100%, ${d}, transparent)`,position:`0 100%`,size:`100% ${u}`,attachment:`scroll`}],p=e=>[{image:`linear-gradient(to right, ${e} 30%, transparent)`,position:`0 0`,size:`${l} 100%`,attachment:`local`},{image:`linear-gradient(to right, transparent, ${e} 70%)`,position:`100% 0`,size:`${l} 100%`,attachment:`local`},{image:`radial-gradient(farthest-side at 0 50%, ${d}, transparent)`,position:`0 0`,size:`${u} 100%`,attachment:`scroll`},{image:`radial-gradient(farthest-side at 100% 50%, ${d}, transparent)`,position:`100% 0`,size:`${u} 100%`,attachment:`scroll`}],m=({$verticalScroll:e,$horizontalScroll:t,$fadeEdges:n,$fadeColor:r})=>{if(!n||!r)return``;let i=[...e?f(r):[],...t?p(r):[]];return i.length?a`
    background-image: ${i.map(e=>e.image).join(`, `)};
    background-position: ${i.map(e=>e.position).join(`, `)};
    background-size: ${i.map(e=>e.size).join(`, `)};
    background-attachment: ${i.map(e=>e.attachment).join(`, `)};
    background-repeat: no-repeat;
    background-color: transparent;
  `:``},h=o.div`
  overflow-y: ${({$verticalScroll:e})=>e?`auto`:`hidden`};
  overflow-x: ${({$horizontalScroll:e})=>e?`auto`:`hidden`};
  ${({$maxHeight:e})=>e&&a`max-height: ${e};`}
  ${({$maxWidth:e})=>e&&a`max-width: ${e};`}
  ${({$paddingTop:e})=>e&&a`padding-top: ${e};`}
  ${({$paddingRight:e})=>e&&a`padding-right: ${e};`}
  ${({$paddingBottom:e})=>e&&a`padding-bottom: ${e};`}
  ${({$paddingLeft:e})=>e&&a`padding-left: ${e};`}
  ${m}

  &::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }
  &::-webkit-scrollbar-button {
    width: 0;
    height: 0;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, .25);
    border: none;
    border-radius: 50px;
  }
  &::-webkit-scrollbar-thumb:hover { background: rgba(0, 0, 0, .5); }
  &::-webkit-scrollbar-thumb:active { background: rgba(0, 0, 0, .25); }
  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, .25);
    border: none;
    border-radius: 50px;
  }
  &::-webkit-scrollbar-track:hover { background: rgba(0, 0, 0, .25); }
  &::-webkit-scrollbar-track:active { background: rgba(0, 0, 0, .25); }
  &::-webkit-scrollbar-corner { background: 0 0; }
`})))()}function _({children:e,verticalScroll:t=!0,horizontalScroll:n=!1,maxHeight:r,maxWidth:i,fadeEdges:a=!0,fadeColor:o,paddingTop:s,paddingRight:c,paddingBottom:l,paddingLeft:u}){let d=t||n;return v.createElement(h,{$verticalScroll:t,$horizontalScroll:n,$maxHeight:r,$maxWidth:i,$fadeEdges:a,$fadeColor:o,$paddingTop:s,$paddingRight:c,$paddingBottom:l,$paddingLeft:u,tabIndex:d?0:void 0},e)}var v;function y(){return(y=e((()=>{v=t(n()),g()})))()}var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),y(),s(),b=r(),x={title:`Components/Display/BBBScrollArea`,id:`bbbscrollarea`,component:_,tags:[`autodocs`],argTypes:{children:{control:!1,description:`Scrollable content.`},verticalScroll:{control:`boolean`,description:`Enables vertical scrolling.`,table:{defaultValue:{summary:`true`}}},horizontalScroll:{control:`boolean`,description:`Enables horizontal scrolling.`,table:{defaultValue:{summary:`false`}}},maxHeight:{control:`text`,description:`Caps the content height; scrolling kicks in past this value.`},maxWidth:{control:`text`,description:`Caps the content width; scrolling kicks in past this value.`},fadeEdges:{control:`boolean`,description:`Fades the scrollable edges with a color mask + shadow, matching the chat's scroll style.`,table:{defaultValue:{summary:`true`}}},fadeColor:{control:`color`,description:`Background color the fade blends into. Required in practice when fadeEdges is true.`},paddingTop:{control:`text`,description:`Space reserved above the content, before the scrollable area's top edge.`},paddingRight:{control:`text`,description:`Space reserved to the right of the content, before the scrollable area's right edge.`},paddingBottom:{control:`text`,description:`Space reserved below the content, before the scrollable area's bottom edge.`},paddingLeft:{control:`text`,description:`Space reserved to the left of the content, before the scrollable area's left edge.`}}},S=Array.from({length:20},(e,t)=>`Message ${t+1}`),C=Array.from({length:12},(e,t)=>`Card ${t+1}`),w=()=>(0,b.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:S.map(e=>(0,b.jsx)(`div`,{style:{padding:`0.5rem 0.75rem`,background:`#F4F6FA`,borderRadius:`0.5rem`},children:e},e))}),T=()=>(0,b.jsx)(`div`,{style:{display:`flex`,gap:`0.5rem`,width:`max-content`},children:C.map(e=>(0,b.jsx)(`div`,{style:{padding:`1rem`,background:`#F4F6FA`,borderRadius:`0.5rem`,minWidth:`120px`,textAlign:`center`},children:e},e))}),E={args:{maxHeight:`250px`,fadeColor:c,children:(0,b.jsx)(w,{})}},D={args:{maxHeight:`250px`,fadeColor:c,paddingTop:`1rem`,paddingBottom:`1rem`,children:(0,b.jsx)(w,{})}},O={args:{maxHeight:`250px`,fadeEdges:!1,children:(0,b.jsx)(w,{})}},k={args:{verticalScroll:!1,horizontalScroll:!0,maxWidth:`400px`,fadeColor:c,children:(0,b.jsx)(T,{})}},A=[`Default`,`WithEdgePadding`,`NoFade`,`Horizontal`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeColor: colorWhite,
    children: <VerticalList />,
  },
}`,...E.parameters?.docs?.source},description:{story:`Default vertical scroll area with the chat-style scrollbar and top/bottom edge fade.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeColor: colorWhite,
    paddingTop: '1rem',
    paddingBottom: '1rem',
    children: <VerticalList />,
  },
}`,...D.parameters?.docs?.source},description:{story:`Vertical list with top/bottom padding, so the fade blends over empty space instead of the first/last item.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeEdges: false,
    children: <VerticalList />,
  },
}`,...O.parameters?.docs?.source},description:{story:"Same vertical list with `fadeEdges` off — only the scrollbar styling remains.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    verticalScroll: false,
    horizontalScroll: true,
    maxWidth: '400px',
    fadeColor: colorWhite,
    children: <HorizontalList />,
  },
}`,...k.parameters?.docs?.source},description:{story:`Horizontal scroll area with left/right edge fade instead of top/bottom.`,...k.parameters?.docs?.description}}}})))()}j();export{E as Default,k as Horizontal,O as NoFade,D as WithEdgePadding,A as __namedExportsOrder,x as default};