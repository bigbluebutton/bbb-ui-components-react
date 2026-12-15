import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{h as t}from"./iframe-B3_V0LRR.js";import{t as n}from"./jsx-runtime-CqYsftRs.js";import{a as r,c as i,i as a,n as o,o as s,r as c,s as l,t as u}from"./component-CIEx-G55.js";import{l as d,w as f}from"./md-DyXVKDyO.js";import{n as p,t as m}from"./component-1091GhQS.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{t(),o(),i(),f(),p(),h=n(),g={title:`Components/Display/BBBAccordion`,id:`bbbaccordion`,component:u,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`The text to be displayed in the accordion header.`},tooltipLabel:{control:`text`,description:`Optional label for a tooltip that appears when hovering the header.`,table:{defaultValue:{summary:`''`}}},tooltipPlacement:{control:`select`,options:l,description:"Placement of the tooltip when `tooltipLabel` is provided.",table:{defaultValue:{summary:`${s}`}}},ariaLabel:{control:`text`,description:`Accessible name for the expand button.`},ariaLabelledBy:{control:`text`,description:`ID of the element that labels the expand button.`},ariaDescribedBy:{control:`text`,description:`ID of the element that describes the expand button.`},buttonHeader:{control:!1,description:`Optional React node rendered inside the button header.`},buttonHeaderPosition:{control:`select`,options:a,description:"Position of `buttonHeader` within the header row.",table:{defaultValue:{summary:`${r}`}}},children:{control:!1,description:`Content shown when the accordion is expanded.`}}},_={args:{title:`Accordion Title`,children:(0,h.jsx)(`div`,{style:{padding:`1rem`},children:(0,h.jsx)(m,{children:`Accordion content goes here.`})})}},v={args:{title:`With Tooltip`,tooltipLabel:`Helpful info`,tooltipPlacement:s,children:(0,h.jsx)(`div`,{style:{padding:`1rem`},children:(0,h.jsx)(m,{children:`Content with tooltip.`})})}},y={args:{title:`Right-aligned Button Header`,buttonHeader:(0,h.jsx)(d,{"aria-label":`Edit`}),buttonHeaderPosition:c.RIGHT,children:(0,h.jsx)(`div`,{style:{padding:`1rem`},children:(0,h.jsx)(m,{children:`Accordion content goes here.`})})}},b=[`Default`,`WithTooltip`,`WithRightAlignedButtonHeader`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Accordion Title',
    children: (
      <div style={{ padding: '1rem' }}>
        <Typography>Accordion content goes here.</Typography>
      </div>
    ),
  },
}`,..._.parameters?.docs?.source},description:{story:`Basic accordion with a title and simple content, expanded/collapsed via the header.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:"Shows the header tooltip enabled via `tooltipLabel` and `tooltipPlacement`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:'Shows `buttonHeaderPosition="right"` pushing the button header to the far edge of the header row.',...y.parameters?.docs?.description}}}})))()}x();export{_ as Default,y as WithRightAlignedButtonHeader,v as WithTooltip,b as __namedExportsOrder,g as default};