import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-D9Vu_2h9.js";import{n as r,r as i,t as a}from"./styled-components.browser.esm-5_bV0LbN.js";import{B as o,c as s}from"./palette-k-hNuN4G.js";import{n as c,o as l,r as u}from"./sizing-q7P9L2P4.js";import{f as d,w as f}from"./md-BUFnr_oZ.js";import{n as p,t as m}from"./component-Bjs56kSI.js";var h,g,_;function v(){return(v=e((()=>{r(),u(),o(),h=a.button`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  cursor: pointer;
  margin: 1px; /* Adds margin to prevent outline from being cropped */
  border-radius: ${c};

  &:focus {
    outline: 1px solid ${s};
  }
`,g=a.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${l};
`,_=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${s};

  ${({$isCustomIcon:e})=>!e&&i`
    transform: rotate(90deg);
    [dir="rtl"] & {
      transform: rotate(-90deg);
    }
  `}
`})))()}function y({label:e,onClick:t,onKeyDown:n,icon:r,children:i,ariaLabel:a,ariaLabelledBy:o,ariaDescribedBy:s,dataTest:c}){let l=!!r,u=r||b.createElement(d,{size:`1.5rem`});return b.createElement(h,{onClick:t,onKeyDown:n,"aria-label":a,"aria-labelledby":o,"aria-describedby":s,"data-test":c},b.createElement(g,null,b.createElement(_,{$isCustomIcon:l},u),b.createElement(m,{variant:`default`},e)),i)}var b;function x(){return(x=e((()=>{b=t(n()),v(),f(),p()})))()}var S,C,w;function T(){return(T=e((()=>{x(),S={title:`Components/Navigation/BBBNavigation`,id:`bbbnavigation`,component:y,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Text label displayed inside the navigation button.`},onClick:{control:!1,description:`Click handler fired when the navigation button is activated.`},onKeyDown:{control:!1,description:`Keyboard keydown handler for the navigation button.`},icon:{control:!1,description:`Optional custom icon node. If omitted a default icon is displayed.`},children:{control:!1,description:`Optional children (e.g., sub-menus) rendered within the button.`},ariaLabel:{control:`text`,description:`Accessible name for the navigation button.`},ariaLabelledBy:{control:`text`,description:`ID of the element that labels the navigation button.`},ariaDescribedBy:{control:`text`,description:`ID of the element that describes the navigation button.`},dataTest:{control:`text`,description:`Test id used for automated tests.`}}},C={args:{label:`Navigate`,onClick:()=>{}}},w=[`Default`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Navigate',
    onClick: () => {},
  },
}`,...C.parameters?.docs?.source},description:{story:`Renders a basic navigation button with a label, default icon, and a click handler.`,...C.parameters?.docs?.description}}}})))()}T();export{C as Default,w as __namedExportsOrder,S as default};