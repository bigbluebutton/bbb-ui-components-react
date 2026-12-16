import{n as e,r as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-GGCfkFQ4.js";import{t as r}from"./jsx-runtime-CuTQGZJK.js";import{a as i,c as a,i as o,n as s,o as c,r as l,s as u,t as d}from"./component-DxU_VePP.js";import{l as f,w as p}from"./md-Buvd_oeJ.js";import{n as m,t as h}from"./component-CLlexEQ_.js";var g=t({Default:()=>y,WithRightAlignedButtonHeader:()=>x,WithTooltip:()=>b,__namedExportsOrder:()=>S,default:()=>v}),_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s(),a(),p(),m(),_=r(),v={title:`Components/Display/BBBAccordion`,id:`bbbaccordion`,component:d,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`The text to be displayed in the accordion header.`},tooltipLabel:{control:`text`,description:`Optional label for a tooltip that appears when hovering the header.`,table:{defaultValue:{summary:`''`}}},tooltipPlacement:{control:`select`,options:u,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${c}`}}},ariaLabel:{control:`text`,description:`Accessible name for the expand button.`},ariaLabelledBy:{control:`text`,description:`ID of the element that labels the expand button.`},ariaDescribedBy:{control:`text`,description:`ID of the element that describes the expand button.`},buttonHeader:{control:!1,description:`Optional React node rendered inside the button header.`},buttonHeaderPosition:{control:`select`,options:o,description:"Position of `buttonHeader` within the header row.",table:{defaultValue:{summary:`${i}`}}},children:{control:!1,description:`Content shown when the accordion is expanded.`}}},y={args:{title:`Accordion Title`,children:(0,_.jsx)(`div`,{style:{padding:`1rem`},children:(0,_.jsx)(h,{children:`Accordion content goes here.`})})}},b={args:{title:`With Tooltip`,tooltipLabel:`Helpful info`,tooltipPlacement:c,children:(0,_.jsx)(`div`,{style:{padding:`1rem`},children:(0,_.jsx)(h,{children:`Content with tooltip.`})})}},x={args:{title:`Right-aligned Button Header`,buttonHeader:(0,_.jsx)(f,{"aria-label":`Edit`}),buttonHeaderPosition:l.RIGHT,children:(0,_.jsx)(`div`,{style:{padding:`1rem`},children:(0,_.jsx)(h,{children:`Accordion content goes here.`})})}},S=[`Default`,`WithTooltip`,`WithRightAlignedButtonHeader`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Accordion Title',
    children: (
      <div style={{ padding: '1rem' }}>
        <Typography>Accordion content goes here.</Typography>
      </div>
    ),
  },
}`,...y.parameters?.docs?.source},description:{story:`Basic accordion with a title and simple content, expanded/collapsed via the header.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'With Tooltip',
    tooltipLabel: 'Helpful info',
    tooltipPlacement: DEFAULT_TOOLTIP_PLACEMENT,
    children: (
      <div style={{ padding: '1rem' }}>
        <Typography>Content with tooltip.</Typography>
      </div>
    ),
  },
}`,...b.parameters?.docs?.source},description:{story:"Shows the header tooltip enabled via `tooltipLabel` and `tooltipPlacement`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Right-aligned Button Header',
    buttonHeader: <MdEdit aria-label="Edit" />,
    buttonHeaderPosition: BUTTON_HEADER_POSITIONS.RIGHT,
    children: (
      <div style={{ padding: '1rem' }}>
        <Typography>Accordion content goes here.</Typography>
      </div>
    ),
  },
}`,...x.parameters?.docs?.source},description:{story:'Shows `buttonHeaderPosition="right"` pushing the button header to the far edge of the header row.',...x.parameters?.docs?.description}}}})))()}export{g as n,C as r,y as t};