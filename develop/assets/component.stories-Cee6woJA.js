import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-CwOybxFR.js";import{t as i}from"./jsx-runtime-szGcXQUq.js";import{i as a,n as o,r as s,t as c}from"./styled-components.browser.esm-CKnlYk7D.js";import{ct as l,ot as u}from"./palette-RWDLIcej.js";import{a as d,i as f,n as p,t as m}from"./tooltip-Df2D5IX7.js";var h,g,_,v;function y(){return(y=e((()=>{h={SMALL:`small`,MEDIUM:`medium`,LARGE:`large`},g=Object.values(h),_=h.MEDIUM,v=[`#7b1fa2`,`#6a1b9a`,`#4a148c`,`#5e35b1`,`#512da8`,`#4527a0`,`#311b92`,`#3949ab`,`#303f9f`,`#283593`,`#1a237e`,`#1976d2`,`#1565c0`,`#0d47a1`,`#0277bd`,`#01579b`]})))()}var b,x,S,C,w;function T(){return(T=e((()=>{o(),l(),y(),b={[h.SMALL]:{dimension:`1.625rem`,fontSize:`0.625rem`,fontWeight:`600`},[h.MEDIUM]:{dimension:`3rem`,fontSize:`1.125rem`,fontWeight:`500`},[h.LARGE]:{dimension:`6rem`,fontSize:`2.75rem`,fontWeight:`400`}},x=e=>a`
  0% { box-shadow: 0 0 0 0 ${e}; }
  100% { box-shadow: 0 0 0 4px transparent; }
`,S=s`
  ${({$isTalking:e,$color:t})=>e&&s`
    animation: ${x(t)} 1s infinite ease-in;
  `}
`,C=c.div`
  width: ${({$size:e})=>b[e].dimension};
  height: ${({$size:e})=>b[e].dimension};
  border-radius: ${({$isModerator:e})=>e?`20%`:`50%`};
  flex-shrink: 0;
  background: ${({$color:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({$size:e})=>b[e].fontSize};
  font-weight: ${({$size:e})=>b[e].fontWeight};
  color: ${u};
  text-transform: uppercase;
  ${S}
`,w=c.img`
  width: ${({$size:e})=>b[e].dimension};
  height: ${({$size:e})=>b[e].dimension};
  border-radius: ${({$isModerator:e})=>e?`20%`:`50%`};
  flex-shrink: 0;
  object-fit: cover;
  border: 2px solid ${({$color:e})=>e};
  ${S}
`})))()}function E(e){let t=e.trim().split(/\s+/).filter(Boolean);return t.length===0?``:t.length===1?t[0].slice(0,2).toUpperCase():`${t[0][0]}${t[t.length-1][0]}`.toUpperCase()}function D(e){let t=e.split(``).reduce((e,t)=>e+t.charCodeAt(0),0);return v[t%v.length]}function O({name:e,avatarUrl:t,color:n,size:r=_,isModerator:i=!1,isYou:a=!1,isTalking:o=!1,disableTooltip:s=!1}){let[c,l]=(0,k.useState)(!1),u=n||(a?`var(--color-user-you, #19237C)`:D(e));(0,k.useEffect)(()=>{l(!1)},[t]);let d=t&&!c?k.createElement(w,{src:t,alt:e,$size:r,$color:u,$isModerator:i,$isTalking:o,onError:()=>l(!0)}):k.createElement(C,{$size:r,$color:u,$isModerator:i,$isTalking:o},E(e));return s?d:k.createElement(f,{content:e,placement:`top`,plugins:m},d)}var k;function A(){return(A=e((()=>{k=t(r()),d(),p(),T(),y(),l()})))()}var j=n({Colors:()=>R,Default:()=>F,Sizes:()=>I,Talking:()=>z,Types:()=>L,__namedExportsOrder:()=>B,default:()=>P}),M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{M=t(r()),A(),y(),N=i(),P={title:`Components/Display/BBBAvatar`,id:`bbbavatar`,component:O,tags:[`autodocs`],argTypes:{name:{control:`text`,description:`Full name of the user; used to render initials and to derive a deterministic fallback color.`},avatarUrl:{control:`text`,description:`URL of the user's avatar image. Falls back to initials when omitted or if the image fails to load.`},color:{control:`color`,description:`Background color behind the initials (and border color on the image).`},size:{control:`select`,options:g,description:`Size variant of the avatar.`,table:{defaultValue:{summary:`${_}`}}},isModerator:{control:`boolean`,description:`Renders a rounded-square shape instead of a circle, matching BBB's moderator avatar treatment.`,table:{defaultValue:{summary:`false`}}},isYou:{control:`boolean`,description:'Marks this avatar as belonging to the current user, applying BBB\'s "you" color in place of the fallback/computed color. Ignored when `color` is set.',table:{defaultValue:{summary:`false`}}},isTalking:{control:`boolean`,description:`Shows a pulsing ring around the avatar, in its own color, matching BBB's talking indicator.`,table:{defaultValue:{summary:`false`}}},disableTooltip:{control:`boolean`,description:"Disables the tooltip that shows the full `name` on hover.",table:{defaultValue:{summary:`false`}}}}},F={render:e=>(0,N.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,N.jsx)(O,{...e,name:`Arthur Kaminski`}),(0,N.jsx)(O,{...e,name:`Arthur Kaminski`,avatarUrl:`https://i.pravatar.cc/150?img=60`})]})},I={render:e=>(0,N.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`flex-end`},children:g.map(t=>(0,M.createElement)(O,{...e,key:t,name:`Arthur Kaminski`,size:t}))})},L={render:e=>(0,N.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,N.jsx)(O,{...e,name:`Arthur Kaminski`}),(0,N.jsx)(O,{...e,name:`Arthur Kaminski`,isModerator:!0})]})},R={render:e=>(0,N.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,N.jsx)(O,{...e,name:`Arthur Kaminski`}),(0,N.jsx)(O,{...e,name:`Beatriz Nunes`}),(0,N.jsx)(O,{...e,name:`Carlos Eduardo`}),(0,N.jsx)(O,{...e,name:`Diana Prince`}),(0,N.jsx)(O,{...e,name:`Fernanda Lima`}),(0,N.jsx)(O,{...e,name:`Gustavo Rocha`}),(0,N.jsx)(O,{...e,name:`Isabela Torres`}),(0,N.jsx)(O,{...e,name:`Arthur Kaminski`,color:`#0F70D7`}),(0,N.jsx)(O,{...e,name:`Beatriz Nunes`,color:`#2DD36F`}),(0,N.jsx)(O,{...e,name:`Arthur Kaminski`,isYou:!0})]})},z={render:e=>(0,N.jsxs)(`div`,{style:{display:`flex`,gap:`2rem`,alignItems:`center`},children:[(0,N.jsx)(O,{...e,name:`Arthur Kaminski`}),(0,N.jsx)(O,{...e,name:`Arthur Kaminski`,isTalking:!0})]})},B=[`Default`,`Sizes`,`Types`,`Colors`,`Talking`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" avatarUrl="https://i.pravatar.cc/150?img=60" />
    </div>
  ),
}`,...F.parameters?.docs?.source},description:{story:`Falls back to initials when no image is given, next to an avatar rendering a provided image.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
      {AVATAR_SIZE_VALUES.map((size) => (
        <BBBAvatar {...args} key={size} name="Arthur Kaminski" size={size} />
      ))}
    </div>
  ),
}`,...I.parameters?.docs?.source},description:{story:`All size variants rendered side by side.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isModerator />
    </div>
  ),
}`,...L.parameters?.docs?.source},description:{story:`The default circular shape next to the rounded-square shape used for moderators.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source},description:{story:`Different names deriving different colors from the deterministic fallback, next to an explicit custom color override.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isTalking />
    </div>
  ),
}`,...z.parameters?.docs?.source},description:{story:`Not talking next to the pulsing ring shown while the user is speaking.`,...z.parameters?.docs?.description}}}})))()}export{V as i,L as n,j as r,F as t};