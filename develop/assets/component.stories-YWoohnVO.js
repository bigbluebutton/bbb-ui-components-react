import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{h as r}from"./iframe-Bum7Z29w.js";import{n as i,r as a,t as o}from"./styled-components.browser.esm-CEFQDpxn.js";import{ct as s,h as c}from"./palette-RWDLIcej.js";import{n as l,o as u,r as d}from"./sizing-D5Zn_27N.js";import{f,w as p}from"./md-COgD-slS.js";import{n as m,t as h}from"./component-BKCKNOvY.js";var g,_,v;function y(){return(y=e((()=>{i(),d(),s(),g=o.button`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  cursor: pointer;
  margin: 1px; /* Adds margin to prevent outline from being cropped */
  border-radius: ${l};

  &:focus {
    outline: 1px solid ${c};
  }
`,_=o.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${u};
`,v=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${c};

  ${({$isCustomIcon:e})=>!e&&a`
    transform: rotate(90deg);
    [dir="rtl"] & {
      transform: rotate(-90deg);
    }
  `}
`})))()}function b({label:e,onClick:t,onKeyDown:n,icon:r,children:i,ariaLabel:a,ariaLabelledBy:o,ariaDescribedBy:s,dataTest:c}){let l=!!r,u=r||x.createElement(f,{size:`1.5rem`});return x.createElement(g,{onClick:t,onKeyDown:n,"aria-label":a,"aria-labelledby":o,"aria-describedby":s,"data-test":c},x.createElement(_,null,x.createElement(v,{$isCustomIcon:l},u),x.createElement(h,{variant:`default`},e)),i)}var x;function S(){return(S=e((()=>{x=t(r()),y(),p(),m()})))()}var C=n({Default:()=>T,__namedExportsOrder:()=>E,default:()=>w}),w,T,E;function D(){return(D=e((()=>{S(),w={title:`Components/Navigation/BBBNavigation`,id:`bbbnavigation`,component:b,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Text label displayed inside the navigation button.`},onClick:{control:!1,description:`Click handler fired when the navigation button is activated.`},onKeyDown:{control:!1,description:`Keyboard keydown handler for the navigation button.`},icon:{control:!1,description:`Optional custom icon node. If omitted a default icon is displayed.`},children:{control:!1,description:`Optional extra content (e.g., an icon or a count) rendered at the end of the button; not for buttons or links, since the whole component is a button.`},ariaLabel:{control:`text`,description:`Accessible name for the navigation button.`},ariaLabelledBy:{control:`text`,description:`ID of the element that labels the navigation button.`},ariaDescribedBy:{control:`text`,description:`ID of the element that describes the navigation button.`},dataTest:{control:`text`,description:`Test id used for automated tests.`}}},T={args:{label:`Settings`,onClick:()=>{}}},E=[`Default`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Settings',
    onClick: () => {},
  },
}`,...T.parameters?.docs?.source},description:{story:`Renders a basic navigation button with a label, default icon, and a click handler.`,...T.parameters?.docs?.description}}}})))()}export{C as n,D as r,T as t};