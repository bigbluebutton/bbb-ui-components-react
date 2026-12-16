import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BQMzJM_j.js";import{t as r}from"./jsx-runtime-BfpoynUU.js";import{i,n as a,r as o,t as s}from"./styled-components.browser.esm-Bwd9h8q2.js";import{B as c,z as l}from"./palette-k-hNuN4G.js";import{a as u,i as d,n as f,t as p}from"./tooltip-Dux1Q2kj.js";var m,h,g,_;function v(){return(v=e((()=>{m={SMALL:`small`,MEDIUM:`medium`,LARGE:`large`},h=Object.values(m),g=m.MEDIUM,_=[`#7b1fa2`,`#6a1b9a`,`#4a148c`,`#5e35b1`,`#512da8`,`#4527a0`,`#311b92`,`#3949ab`,`#303f9f`,`#283593`,`#1a237e`,`#1976d2`,`#1565c0`,`#0d47a1`,`#0277bd`,`#01579b`]})))()}var y,b,x,S,C;function w(){return(w=e((()=>{a(),c(),v(),y={[m.SMALL]:{dimension:`1.625rem`,fontSize:`0.625rem`,fontWeight:`600`},[m.MEDIUM]:{dimension:`3rem`,fontSize:`1.125rem`,fontWeight:`500`},[m.LARGE]:{dimension:`6rem`,fontSize:`2.75rem`,fontWeight:`400`}},b=e=>i`
  0% { box-shadow: 0 0 0 0 ${e}; }
  100% { box-shadow: 0 0 0 4px transparent; }
`,x=o`
  ${({$isTalking:e,$color:t})=>e&&o`
    animation: ${b(t)} 1s infinite ease-in;
  `}
`,S=s.div`
  width: ${({$size:e})=>y[e].dimension};
  height: ${({$size:e})=>y[e].dimension};
  border-radius: ${({$isModerator:e})=>e?`20%`:`50%`};
  flex-shrink: 0;
  background: ${({$color:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({$size:e})=>y[e].fontSize};
  font-weight: ${({$size:e})=>y[e].fontWeight};
  color: ${l};
  text-transform: uppercase;
  ${x}
`,C=s.img`
  width: ${({$size:e})=>y[e].dimension};
  height: ${({$size:e})=>y[e].dimension};
  border-radius: ${({$isModerator:e})=>e?`20%`:`50%`};
  flex-shrink: 0;
  object-fit: cover;
  border: 2px solid ${({$color:e})=>e};
  ${x}
`})))()}function T(e){let t=e.trim().split(/\s+/).filter(Boolean);return t.length===0?``:t.length===1?t[0].slice(0,2).toUpperCase():`${t[0][0]}${t[t.length-1][0]}`.toUpperCase()}function E(e){let t=e.split(``).reduce((e,t)=>e+t.charCodeAt(0),0);return _[t%_.length]}function D({name:e,avatarUrl:t,color:n,size:r=g,isModerator:i=!1,isYou:a=!1,isTalking:o=!1,disableTooltip:s=!1}){let[c,l]=(0,O.useState)(!1),u=n||(a?`var(--color-user-you, #19237C)`:E(e));(0,O.useEffect)(()=>{l(!1)},[t]);let f=t&&!c?O.createElement(C,{src:t,alt:e,$size:r,$color:u,$isModerator:i,$isTalking:o,onError:()=>l(!0)}):O.createElement(S,{$size:r,$color:u,$isModerator:i,$isTalking:o},T(e));return s?f:O.createElement(d,{content:e,placement:`top`,plugins:p},f)}var O;function k(){return(k=e((()=>{O=t(n()),u(),f(),w(),v(),c()})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{A=t(n()),k(),v(),j=r(),M={title:`Components/Display/BBBAvatar`,id:`bbbavatar`,component:D,tags:[`autodocs`],argTypes:{name:{control:`text`,description:`Full name of the user; used to render initials and to derive a deterministic fallback color.`},avatarUrl:{control:`text`,description:`URL of the user's avatar image. Falls back to initials when omitted or if the image fails to load.`},color:{control:`color`,description:`Background color behind the initials (and border color on the image).`},size:{control:`select`,options:h,description:`Size variant of the avatar.`,table:{defaultValue:{summary:`${g}`}}},isModerator:{control:`boolean`,description:`Renders a rounded-square shape instead of a circle, matching BBB's moderator avatar treatment.`,table:{defaultValue:{summary:`false`}}},isYou:{control:`boolean`,description:'Marks this avatar as belonging to the current user, applying BBB\'s "you" color in place of the fallback/computed color. Ignored when `color` is set.',table:{defaultValue:{summary:`false`}}},isTalking:{control:`boolean`,description:`Shows a pulsing ring around the avatar, in its own color, matching BBB's talking indicator.`,table:{defaultValue:{summary:`false`}}},disableTooltip:{control:`boolean`,description:"Disables the tooltip that shows the full `name` on hover.",table:{defaultValue:{summary:`false`}}}}},N={render:e=>(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,j.jsx)(D,{...e,name:`Arthur Kaminski`}),(0,j.jsx)(D,{...e,name:`Arthur Kaminski`,avatarUrl:`https://i.pravatar.cc/150?img=60`})]})},P={render:e=>(0,j.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`flex-end`},children:h.map(t=>(0,A.createElement)(D,{...e,key:t,name:`Arthur Kaminski`,size:t}))})},F={render:e=>(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,j.jsx)(D,{...e,name:`Arthur Kaminski`}),(0,j.jsx)(D,{...e,name:`Arthur Kaminski`,isModerator:!0})]})},I={render:e=>(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,j.jsx)(D,{...e,name:`Arthur Kaminski`}),(0,j.jsx)(D,{...e,name:`Beatriz Nunes`}),(0,j.jsx)(D,{...e,name:`Carlos Eduardo`}),(0,j.jsx)(D,{...e,name:`Diana Prince`}),(0,j.jsx)(D,{...e,name:`Fernanda Lima`}),(0,j.jsx)(D,{...e,name:`Gustavo Rocha`}),(0,j.jsx)(D,{...e,name:`Isabela Torres`}),(0,j.jsx)(D,{...e,name:`Arthur Kaminski`,color:`#0F70D7`}),(0,j.jsx)(D,{...e,name:`Beatriz Nunes`,color:`#2DD36F`}),(0,j.jsx)(D,{...e,name:`Arthur Kaminski`,isYou:!0})]})},L={render:e=>(0,j.jsxs)(`div`,{style:{display:`flex`,gap:`2rem`,alignItems:`center`},children:[(0,j.jsx)(D,{...e,name:`Arthur Kaminski`}),(0,j.jsx)(D,{...e,name:`Arthur Kaminski`,isTalking:!0})]})},R=[`Default`,`Sizes`,`Types`,`Colors`,`Talking`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" avatarUrl="https://i.pravatar.cc/150?img=60" />
    </div>
  ),
}`,...N.parameters?.docs?.source},description:{story:`Falls back to initials when no image is given, next to an avatar rendering a provided image.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
      {AVATAR_SIZE_VALUES.map((size) => (
        <BBBAvatar {...args} key={size} name="Arthur Kaminski" size={size} />
      ))}
    </div>
  ),
}`,...P.parameters?.docs?.source},description:{story:`All size variants rendered side by side.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isModerator />
    </div>
  ),
}`,...F.parameters?.docs?.source},description:{story:`The default circular shape next to the rounded-square shape used for moderators.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Beatriz Nunes" />
      <BBBAvatar {...args} name="Carlos Eduardo" />
      <BBBAvatar {...args} name="Diana Prince" />
      <BBBAvatar {...args} name="Fernanda Lima" />
      <BBBAvatar {...args} name="Gustavo Rocha" />
      <BBBAvatar {...args} name="Isabela Torres" />
      <BBBAvatar {...args} name="Arthur Kaminski" color="#0F70D7" />
      <BBBAvatar {...args} name="Beatriz Nunes" color="#2DD36F" />
      <BBBAvatar {...args} name="Arthur Kaminski" isYou />
    </div>
  ),
}`,...I.parameters?.docs?.source},description:{story:`Different names deriving different colors from the deterministic fallback, next to an explicit custom color override.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isTalking />
    </div>
  ),
}`,...L.parameters?.docs?.source},description:{story:`Not talking next to the pulsing ring shown while the user is speaking.`,...L.parameters?.docs?.description}}}})))()}z();export{I as Colors,N as Default,P as Sizes,L as Talking,F as Types,R as __namedExportsOrder,M as default};