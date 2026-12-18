import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{t as i}from"./jsx-runtime-szGcXQUq.js";import{n as a,r as o,t as s}from"./styled-components.browser.esm-CKnlYk7D.js";import{ct as c,ot as l}from"./palette-RWDLIcej.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{a(),u=`40px`,d=`14px`,f=`rgba(0, 0, 0, .2)`,p=e=>[{image:`linear-gradient(${e} 30%, transparent)`,position:`0 0`,size:`100% ${u}`,attachment:`local`},{image:`linear-gradient(transparent, ${e} 70%)`,position:`0 100%`,size:`100% ${u}`,attachment:`local`},{image:`radial-gradient(farthest-side at 50% 0, ${f}, transparent)`,position:`0 0`,size:`100% ${d}`,attachment:`scroll`},{image:`radial-gradient(farthest-side at 50% 100%, ${f}, transparent)`,position:`0 100%`,size:`100% ${d}`,attachment:`scroll`}],m=e=>[{image:`linear-gradient(to right, ${e} 30%, transparent)`,position:`0 0`,size:`${u} 100%`,attachment:`local`},{image:`linear-gradient(to right, transparent, ${e} 70%)`,position:`100% 0`,size:`${u} 100%`,attachment:`local`},{image:`radial-gradient(farthest-side at 0 50%, ${f}, transparent)`,position:`0 0`,size:`${d} 100%`,attachment:`scroll`},{image:`radial-gradient(farthest-side at 100% 50%, ${f}, transparent)`,position:`100% 0`,size:`${d} 100%`,attachment:`scroll`}],h=({$verticalScroll:e,$horizontalScroll:t,$fadeEdges:n,$fadeColor:r})=>{if(!n||!r)return``;let i=[...e?p(r):[],...t?m(r):[]];return i.length?o`
    background-image: ${i.map(e=>e.image).join(`, `)};
    background-position: ${i.map(e=>e.position).join(`, `)};
    background-size: ${i.map(e=>e.size).join(`, `)};
    background-attachment: ${i.map(e=>e.attachment).join(`, `)};
    background-repeat: no-repeat;
    background-color: transparent;
  `:``},g=s.div`
  overflow-y: ${({$verticalScroll:e})=>e?`auto`:`hidden`};
  overflow-x: ${({$horizontalScroll:e})=>e?`auto`:`hidden`};
  ${({$maxHeight:e})=>e&&o`max-height: ${e};`}
  ${({$maxWidth:e})=>e&&o`max-width: ${e};`}
  ${({$paddingTop:e})=>e&&o`padding-top: ${e};`}
  ${({$paddingRight:e})=>e&&o`padding-right: ${e};`}
  ${({$paddingBottom:e})=>e&&o`padding-bottom: ${e};`}
  ${({$paddingLeft:e})=>e&&o`padding-left: ${e};`}
  ${h}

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
`})))()}function v({children:e,verticalScroll:t=!0,horizontalScroll:n=!1,maxHeight:r,maxWidth:i,fadeEdges:a=!0,fadeColor:o,paddingTop:s,paddingRight:c,paddingBottom:l,paddingLeft:u}){let d=t||n;return y.createElement(g,{$verticalScroll:t,$horizontalScroll:n,$maxHeight:r,$maxWidth:i,$fadeEdges:a,$fadeColor:o,$paddingTop:s,$paddingRight:c,$paddingBottom:l,$paddingLeft:u,tabIndex:d?0:void 0},e)}var y;function b(){return(b=e((()=>{y=t(r()),_()})))()}var x=n({Default:()=>O,Horizontal:()=>j,NoFade:()=>A,WithEdgePadding:()=>k,__namedExportsOrder:()=>M,default:()=>C}),S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{r(),b(),c(),S=i(),C={title:`Components/Display/BBBScrollArea`,id:`bbbscrollarea`,component:v,tags:[`autodocs`],argTypes:{children:{control:!1,description:`Scrollable content.`},verticalScroll:{control:`boolean`,description:`Enables vertical scrolling.`,table:{defaultValue:{summary:`true`}}},horizontalScroll:{control:`boolean`,description:`Enables horizontal scrolling.`,table:{defaultValue:{summary:`false`}}},maxHeight:{control:`text`,description:`Caps the content height; scrolling kicks in past this value.`},maxWidth:{control:`text`,description:`Caps the content width; scrolling kicks in past this value.`},fadeEdges:{control:`boolean`,description:`Fades the scrollable edges with a color mask + shadow, matching the chat's scroll style.`,table:{defaultValue:{summary:`true`}}},fadeColor:{control:`color`,description:`Background color the fade blends into. Required in practice when fadeEdges is true.`},paddingTop:{control:`text`,description:`Space reserved above the content, before the scrollable area's top edge.`},paddingRight:{control:`text`,description:`Space reserved to the right of the content, before the scrollable area's right edge.`},paddingBottom:{control:`text`,description:`Space reserved below the content, before the scrollable area's bottom edge.`},paddingLeft:{control:`text`,description:`Space reserved to the left of the content, before the scrollable area's left edge.`}}},w=Array.from({length:20},(e,t)=>`Message ${t+1}`),T=Array.from({length:12},(e,t)=>`Card ${t+1}`),E=()=>(0,S.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:w.map(e=>(0,S.jsx)(`div`,{style:{padding:`0.5rem 0.75rem`,background:`#F4F6FA`,borderRadius:`0.5rem`},children:e},e))}),D=()=>(0,S.jsx)(`div`,{style:{display:`flex`,gap:`0.5rem`,width:`max-content`},children:T.map(e=>(0,S.jsx)(`div`,{style:{padding:`1rem`,background:`#F4F6FA`,borderRadius:`0.5rem`,minWidth:`120px`,textAlign:`center`},children:e},e))}),O={args:{maxHeight:`250px`,fadeColor:l,children:(0,S.jsx)(E,{})}},k={args:{maxHeight:`250px`,fadeColor:l,paddingTop:`1rem`,paddingBottom:`1rem`,children:(0,S.jsx)(E,{})}},A={args:{maxHeight:`250px`,fadeEdges:!1,children:(0,S.jsx)(E,{})}},j={args:{verticalScroll:!1,horizontalScroll:!0,maxWidth:`400px`,fadeColor:l,children:(0,S.jsx)(D,{})}},M=[`Default`,`WithEdgePadding`,`NoFade`,`Horizontal`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeColor: colorWhite,
    children: <VerticalList />,
  },
}`,...O.parameters?.docs?.source},description:{story:`Default vertical scroll area with the chat-style scrollbar and top/bottom edge fade.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeColor: colorWhite,
    paddingTop: '1rem',
    paddingBottom: '1rem',
    children: <VerticalList />,
  },
}`,...k.parameters?.docs?.source},description:{story:`Vertical list with top/bottom padding, so the first and last items do not touch the edges.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: '250px',
    fadeEdges: false,
    children: <VerticalList />,
  },
}`,...A.parameters?.docs?.source},description:{story:"Same vertical list with `fadeEdges` off — only the scrollbar styling remains.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    verticalScroll: false,
    horizontalScroll: true,
    maxWidth: '400px',
    fadeColor: colorWhite,
    children: <HorizontalList />,
  },
}`,...j.parameters?.docs?.source},description:{story:`Horizontal scroll area with left/right edge fade instead of top/bottom.`,...j.parameters?.docs?.description}}}})))()}export{x as n,N as r,O as t};