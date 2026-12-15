import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./runtime-OZwOKVCd.js";import{h as r}from"./iframe-CM61nX9u.js";import{t as i}from"./jsx-runtime-DOlOQ3ND.js";import{n as a,t as o}from"./component-BPlXw10s.js";import{a as s,i as c,n as l,o as u,t as d}from"./component-dZMUITEY.js";function f({width:e,children:t}){return(0,p.jsxs)(`div`,{style:{...h,width:e},children:[(0,p.jsx)(`code`,{style:{fontSize:`0.75rem`},children:e}),t]})}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),r(),l(),a(),u(),p=i(),t(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={resize:`horizontal`,overflow:`auto`,border:`1px dashed #ccc`,padding:`1rem`,boxSizing:`border-box`},g={title:`Components/Action/BBBButtonGroup`,id:`bbbbuttongroup`,component:d,tags:[`autodocs`],argTypes:{children:{control:!1,description:"Buttons to lay out, usually `BBButton`s; each one becomes a slot of the group."},stack:{control:`select`,options:s,description:`When the buttons leave their single row of equal-width buttons for a stack of full-width ones: \`never\`, \`always\`, \`width\` once the group is narrower than \`stackBelow\`, or \`overflow\` once any button no longer fits its share of the row. Allowed values: ${s.join(`, `)}.`,table:{defaultValue:{summary:"'never', or 'width' when `footer` is set"}}},stackBelow:{control:`text`,description:'Group width, as a CSS length, below which `stack="width"` stacks the buttons.',table:{defaultValue:{summary:c}}},footer:{control:`boolean`,description:`Renders a divider above the buttons, for the footer of a side panel.`,table:{defaultValue:{summary:`false`}}},id:{control:`text`,description:"HTML `id` for the group element."},dataTest:{control:`text`,description:"Value for the group's `data-test` attribute."},className:{control:!1,description:"Class name forwarded to the group element, so `styled(BBBButtonGroup)` works."}},args:{children:[(0,p.jsx)(o,{variant:`secondary`,label:`Cancel`,onClick:m()},`cancel`),(0,p.jsx)(o,{label:`Start poll`,onClick:m()},`start`)]},render:e=>(0,p.jsx)(f,{width:`24rem`,children:(0,p.jsx)(d,{...e})})},_={},v={args:{footer:!0,children:[(0,p.jsx)(o,{variant:`secondary`,label:`Send message`,onClick:m()},`message`),(0,p.jsx)(o,{color:`danger`,label:`Finish`,onClick:m()},`finish`)]},render:e=>(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`1.5rem`,alignItems:`flex-start`},children:[(0,p.jsx)(f,{width:`24rem`,children:(0,p.jsx)(d,{...e})}),(0,p.jsx)(f,{width:`18rem`,children:(0,p.jsx)(d,{...e})})]})},y={name:`Stack on Overflow`,args:{stack:`overflow`},render:e=>(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`1.5rem`,alignItems:`flex-start`},children:[(0,p.jsx)(f,{width:`18rem`,children:(0,p.jsx)(d,{...e})}),(0,p.jsx)(f,{width:`18rem`,children:(0,p.jsxs)(d,{...e,children:[(0,p.jsx)(o,{variant:`secondary`,label:`Cancel`,onClick:m()}),(0,p.jsx)(o,{label:`Finish all breakout rooms`,onClick:m()})]})})]})},b={name:`Always Stacked`,args:{stack:`always`}},x=[`Default`,`Footer`,`StackOnOverflow`,`AlwaysStacked`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`Two buttons sharing one row at equal width; drag the panel's corner to resize it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    footer: true,
    children: [
      <BBButton key="message" variant="secondary" label="Send message" onClick={fn()} />,
      <BBButton key="finish" color="danger" label="Finish" onClick={fn()} />,
    ],
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      <Panel width="24rem">
        <BBBButtonGroup {...args} />
      </Panel>
      <Panel width="18rem">
        <BBBButtonGroup {...args} />
      </Panel>
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:"A side panel footer: a divider above the buttons, which stack once the panel is narrower than `stackBelow`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Stack on Overflow',
  args: {
    stack: 'overflow',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
      <Panel width="18rem">
        <BBBButtonGroup {...args} />
      </Panel>
      <Panel width="18rem">
        <BBBButtonGroup {...args}>
          <BBButton variant="secondary" label="Cancel" onClick={fn()} />
          <BBButton label="Finish all breakout rooms" onClick={fn()} />
        </BBBButtonGroup>
      </Panel>
    </div>
  ),
}`,...y.parameters?.docs?.source},description:{story:'`stack="overflow"` stacks the buttons only when a label doesn\'t fit its share of the row, whatever the panel width.',...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Always Stacked',
  args: {
    stack: 'always',
  },
}`,...b.parameters?.docs?.source},description:{story:'`stack="always"` keeps the buttons stacked at full width.',...b.parameters?.docs?.description}}}})))()}S();export{b as AlwaysStacked,_ as Default,v as Footer,y as StackOnOverflow,x as __namedExportsOrder,g as default};