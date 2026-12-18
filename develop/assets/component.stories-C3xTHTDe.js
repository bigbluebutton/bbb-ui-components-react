import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{n as r,t as i}from"./runtime-OZwOKVCd.js";import{h as ee}from"./iframe-CwOybxFR.js";import{t as te}from"./jsx-runtime-szGcXQUq.js";import{n as ne,t as a}from"./styled-components.browser.esm-CKnlYk7D.js";import{_ as re,c as ie,m as o,o as s,v as c,w as l,x as u,y as d}from"./md-DVMg14vT.js";import{_ as f,a as p,b as m,c as h,d as g,g as _,h as v,i as ae,l as oe,n as se,o as ce,p as y,r as b,s as le,t as x,u as ue,y as S}from"./component-tRdBDNLv.js";var de=n({AllSizes:()=>L,Circle:()=>P,Default:()=>D,Disabled:()=>z,DisabledWithTooltip:()=>B,FullWidth:()=>U,IconOnlySizes:()=>R,LabelOverflow:()=>G,Pressed:()=>V,PressedToggle:()=>H,Primary:()=>O,Secondary:()=>k,Squared:()=>F,Stacked:()=>M,StackedWithHelperClick:()=>N,StyledExtension:()=>J,Subtle:()=>j,Tertiary:()=>A,WithFeedback:()=>Z,WithIcon:()=>I,WithStartAndEndIcons:()=>X,WithTooltip:()=>Y,__namedExportsOrder:()=>Q,default:()=>E});function fe(e){let[t,n]=(0,C.useState)(!1);return(0,w.jsx)(x,{...e,layout:`circle`,pressed:t,ariaLabel:`Mute`,tooltipLabel:t?`Unmute`:`Mute`,icon:t?(0,w.jsx)(c,{size:`1.25rem`}):(0,w.jsx)(re,{size:`1.25rem`}),onClick:()=>n(e=>!e)})}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),C=t(ee()),ne(),se(),l(),m(),w=te(),r(),{fn:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Action/BBButton`,id:`bbbutton`,component:x,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Button text label. Visible in layouts that show a label (e.g. ${y.join(`, `)}).`,table:{defaultValue:{summary:`''`}}},tooltipLabel:{control:`text`,description:"Text shown in a tooltip on hover and keyboard focus; when set, a disabled button stays focusable (`aria-disabled`) so the tooltip can be reached.",table:{defaultValue:{summary:`''`}}},tooltipPlacement:{control:`select`,options:_,description:`Tooltip placement. Allowed values: ${_.join(`, `)}. Only used when \`tooltipLabel\` is provided.`,table:{defaultValue:{summary:`${h}`}}},color:{control:`select`,options:b,description:`Color theme for the button. Allowed values: ${b.join(`, `)}. Affects background/border/text colors depending on \`variant\`.`,table:{defaultValue:{summary:`${ae}`}}},variant:{control:`select`,options:S,description:`Visual variant of the button. Allowed values: ${S.join(`, `)} (changes emphasis and background/border styles).`,table:{defaultValue:{summary:`${ue}`}}},size:{control:`select`,options:v,description:`Button size. Allowed values: ${v.join(`, `)}. Note: size affects padding and, for \`circle\`/\`squared\` layouts, the overall box size (both render at the same size).`,table:{defaultValue:{summary:`${le}`}}},layout:{control:`select`,options:y,description:`Layout mode for the button. Allowed values: ${y.join(`, `)}. Some props are layout-specific (see icon, iconStart/iconEnd, helperIcon).`,table:{defaultValue:{summary:`${ce}`}}},type:{control:`select`,options:f,description:`Native \`type\` attribute of the underlying \`<button>\`. Allowed values: ${f.join(`, `)}. Defaults to \`button\` so it never submits an enclosing form unless \`submit\` is passed explicitly.`,table:{defaultValue:{summary:`${oe}`}}},disabled:{control:`boolean`,description:"Disables interaction and applies disabled visuals. Works across all layouts. With `tooltipLabel`, the button stays focusable and is announced through `aria-disabled` instead of the native `disabled` attribute.",table:{defaultValue:{summary:`false`}}},pressed:{control:`boolean`,description:"Makes the button a toggle: `true` or `false` renders `aria-pressed`, and `true` applies a selected fill, per `color`, that holds through hover and active and fades, rather than turning grey, when `disabled`. Leave it unset for a plain button.",table:{defaultValue:{summary:`undefined`}}},fullWidth:{control:`boolean`,description:`Makes the button fill the width of its container, keeping its content centered. Only used in the 'default' layout.`,table:{defaultValue:{summary:`false`}}},labelOverflow:{control:`select`,options:g,description:`What happens when the label doesn't fit the button's available width. Allowed values: ${g.join(`, `)}. \`nowrap\` keeps it on one line, widening the button or overflowing it, \`wrap\` breaks it onto more lines, \`ellipsis\` truncates it and shows the full label as a tooltip unless \`tooltipLabel\` is set. Has no visible effect while the label fits. Only used in the 'default' layout.`,table:{defaultValue:{summary:`${p}`}}},className:{control:!1,description:"Class name forwarded to the root element (the `<button>`, or the wrapper `<div>` in the 'stacked' layout), so `styled(BBButton)` works. Escape hatch while BBButton is being adopted; prefer native props and open an issue for recurring needs."},icon:{control:!1,description:"Main icon for the button. Commonly used for icon-only buttons (layouts 'circle' and 'squared') or in 'stacked' layout. When using a label, prefer `iconStart` or `iconEnd` in the 'default' layout.",table:{defaultValue:{summary:`null`}}},iconStart:{control:!1,description:`Icon displayed before the label (left side). Effective when a label is present (e.g. layout 'default').`,table:{defaultValue:{summary:`null`}}},iconEnd:{control:!1,description:`Icon displayed after the label (right side). Effective when a label is present (e.g. layout 'default').`,table:{defaultValue:{summary:`null`}}},helperIcon:{control:!1,description:"Auxiliary icon for secondary actions (e.g. menu or more options). Typically used with the 'stacked' layout alongside a main action; may be clickable via `helperOnClick`. Default: MdSettings.",table:{defaultValue:{summary:`MdSettings`}}},helperOnClick:{control:!1,description:"Click handler for the helper/auxiliary icon (`helperIcon`). Only relevant when in 'stacked' layout to trigger secondary actions.",table:{defaultValue:{summary:`null`}}},onClick:{control:!1,description:"Main click handler for the button. Called when the primary area is activated (click or Enter/Space). Works across all layouts; for 'stacked' layout this is the main action, separate from `helperOnClick`.",table:{defaultValue:{summary:`null`}}},onKeyDown:{control:!1,description:`Keyboard keydown event handler. Useful to handle custom keyboard interactions; receives the native keyboard event. Works across all layouts.`,table:{defaultValue:{summary:`null`}}},showFeedback:{control:`boolean`,description:"When `true`, temporarily shows `feedbackContent` in place of the button's own label/icon for `feedbackDuration` after `onClick` fires.",table:{defaultValue:{summary:`false`}}},feedbackContent:{control:!1,description:'Content rendered while the click feedback is visible (e.g. a checkmark icon and "Copied"). Only relevant when `showFeedback` is `true`.',table:{defaultValue:{summary:`<MdCheckCircle />`}}},feedbackDuration:{control:{type:`number`,min:0,step:100},description:"How long, in milliseconds, the click feedback stays visible. Only relevant when `showFeedback` is `true`.",table:{defaultValue:{summary:`2000`}}}},args:{onClick:T(),onKeyDown:T(),helperOnClick:T(),helperIcon:(0,w.jsx)(u,{fontSize:`small`})}},D={args:{label:`Button`}},O={name:`Primary`,args:{variant:`primary`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,label:`Primary ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},k={name:`Secondary`,args:{variant:`secondary`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,label:`Secondary ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},A={name:`Tertiary`,args:{variant:`tertiary`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,label:`Tertiary ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},j={name:`Subtle`,args:{variant:`subtle`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,label:`Subtle ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},M={name:`Stacked`,args:{variant:`primary`,layout:`stacked`,icon:(0,w.jsx)(o,{size:`1.5rem`})},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,label:`Stacked ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},N={name:`Stacked with Helper Click`,args:{layout:`stacked`,variant:`primary`,label:`Main Action`,icon:(0,w.jsx)(o,{size:`1.5rem`}),helperIcon:(0,w.jsx)(d,{fontSize:`small`}),helperOnClick:T(),onClick:T()}},P={name:`Circle`,args:{tooltipPlacement:`top`,variant:`primary`,layout:`circle`,icon:(0,w.jsx)(o,{size:`1.5rem`})},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,tooltipLabel:`Circle ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},F={name:`Squared`,args:{tooltipPlacement:`top`,variant:`primary`,layout:`squared`,icon:(0,w.jsx)(o,{size:`1.25rem`})},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:b.map(t=>(0,C.createElement)(x,{...e,key:t,color:t,tooltipLabel:`Squared ${t.charAt(0).toUpperCase()+t.slice(1)}`}))})},I={args:{label:`Like`,variant:`primary`,iconStart:(0,w.jsx)(o,{size:`1.5rem`})}},L={name:`All Sizes`,args:{variant:`primary`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:v.map(t=>(0,C.createElement)(x,{...e,key:t,size:t,label:`Size ${t.toUpperCase()}`}))})},R={name:`Icon-Only Layout Sizes`,args:{variant:`primary`},render:e=>(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:[(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:v.map(t=>(0,C.createElement)(x,{...e,key:`circle-${t}`,layout:`circle`,size:t,icon:(0,w.jsx)(o,{size:`1.25rem`}),ariaLabel:`Circle ${t}`,tooltipLabel:`Circle ${t}`}))}),(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:v.map(t=>(0,C.createElement)(x,{...e,key:`squared-${t}`,layout:`squared`,size:t,icon:(0,w.jsx)(o,{size:`1.25rem`}),ariaLabel:`Squared ${t}`,tooltipLabel:`Squared ${t}`}))})]})},z={args:{label:`Disabled Button`,variant:`primary`,disabled:!0}},B={args:{label:`Start`,variant:`primary`,disabled:!0,tooltipLabel:`Pick a response type first`}},V={args:{variant:`secondary`},argTypes:{pressed:{control:!1}},render:e=>(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[b.map(t=>(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,w.jsx)(x,{...e,color:t,pressed:!1,label:`${t} unpressed`}),(0,w.jsx)(x,{...e,color:t,pressed:!0,label:`${t} pressed`})]},t)),(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,w.jsx)(x,{...e,pressed:!1,disabled:!0,label:`disabled unpressed`}),(0,w.jsx)(x,{...e,pressed:!0,disabled:!0,label:`disabled pressed`})]})]})},H={name:`Pressed Toggle`,args:{variant:`secondary`},render:e=>(0,w.jsx)(fe,{...e})},U={args:{label:`Share`,fullWidth:!0},render:e=>(0,w.jsx)(`div`,{style:{width:`20rem`},children:(0,w.jsx)(x,{...e})})},W=a(x)`
  flex: 1 1 0;
`,G={name:`Label Overflow`,args:{variant:`secondary`,size:`sm`,label:`Call the moderator for help`},argTypes:{labelOverflow:{control:!1}},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:g.map(t=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`code`,{children:`labelOverflow="${t}"`}),(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`0.5rem`,width:`20rem`,marginTop:`0.5rem`},children:[(0,w.jsx)(W,{...e,labelOverflow:t,label:`Join room`}),(0,w.jsx)(W,{...e,labelOverflow:t}),(0,w.jsx)(W,{...e,labelOverflow:t,label:`Finish all breakout rooms`,color:`danger`})]})]},t))})},K=a(x)`
  min-width: 8.5rem;
`,q=a(x)`
  width: 10rem;
`,J={name:`Extended with styled()`,render:e=>(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,w.jsx)(K,{...e,label:`Yes`}),(0,w.jsx)(q,{...e,label:`A long translated label that wraps`,labelOverflow:`wrap`})]})},Y={name:`With Tooltip (All Placements)`,args:{label:`Hover me`,variant:`primary`},render:e=>(0,w.jsx)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`,padding:`4rem`},children:_.map(t=>(0,C.createElement)(x,{...e,key:t,tooltipPlacement:t,tooltipLabel:`Tooltip on the ${t}`}))})},X={name:`With Start and End Icons`,args:{variant:`primary`},render:e=>(0,w.jsxs)(`div`,{style:{display:`flex`,gap:`1rem`,alignItems:`center`},children:[(0,w.jsx)(x,{...e,label:`Icon Start`,layout:`default`,iconStart:(0,w.jsx)(o,{size:`1.5rem`})}),(0,w.jsx)(x,{...e,label:`Icon End`,layout:`default`,iconEnd:(0,w.jsx)(o,{size:`1.5rem`})}),(0,w.jsx)(x,{...e,label:`Both Icons`,layout:`default`,iconStart:(0,w.jsx)(o,{size:`1.5rem`}),iconEnd:(0,w.jsx)(o,{size:`1.5rem`})})]})},Z={name:`With Click Feedback`,args:{label:`Copy Link`,variant:`primary`,iconStart:(0,w.jsx)(ie,{size:`1.25rem`}),showFeedback:!0,feedbackContent:(0,w.jsxs)(`span`,{style:{display:`inline-flex`,alignItems:`center`,gap:`0.25rem`},children:[(0,w.jsx)(s,{}),` Copied`]})}},Q=[`Default`,`Primary`,`Secondary`,`Tertiary`,`Subtle`,`Stacked`,`StackedWithHelperClick`,`Circle`,`Squared`,`WithIcon`,`AllSizes`,`IconOnlySizes`,`Disabled`,`DisabledWithTooltip`,`Pressed`,`PressedToggle`,`FullWidth`,`LabelOverflow`,`StyledExtension`,`WithTooltip`,`WithStartAndEndIcons`,`WithFeedback`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Button',
  },
}`,...D.parameters?.docs?.source},description:{story:`Renders a single button driven entirely by the controls.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Primary',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={\`Primary \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...O.parameters?.docs?.source},description:{story:"Renders the `primary` variant across all available colors.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Secondary',
  args: {
    variant: 'secondary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={\`Secondary \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Renders the `secondary` variant across all available colors.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Tertiary',
  args: {
    variant: 'tertiary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={\`Tertiary \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Renders the `tertiary` variant across all available colors.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Subtle',
  args: {
    variant: 'subtle',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={\`Subtle \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...j.parameters?.docs?.source},description:{story:"Renders the `subtle` variant across all available colors.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Stacked',
  args: {
    variant: 'primary',
    layout: 'stacked',
    icon: <MdFavorite size="1.5rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          label={\`Stacked \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...M.parameters?.docs?.source},description:{story:"Renders the `stacked` layout with an icon and label across all available colors.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Stacked with Helper Click',
  args: {
    layout: 'stacked',
    variant: 'primary',
    label: 'Main Action',
    icon: <MdFavorite size="1.5rem" />,
    helperIcon: <MdMoreVert fontSize="small" />,
    helperOnClick: fn(),
    onClick: fn(),
  },
}`,...N.parameters?.docs?.source},description:{story:"Demonstrates the `stacked` layout with a clickable helper icon separate from the main action.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Circle',
  args: {
    tooltipPlacement: 'top',
    variant: 'primary',
    layout: 'circle',
    icon: <MdFavorite size="1.5rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          tooltipLabel={\`Circle \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...P.parameters?.docs?.source},description:{story:"Renders the icon-only `circle` layout across all available colors, each with a tooltip.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Squared',
  args: {
    tooltipPlacement: 'top',
    variant: 'primary',
    layout: 'squared',
    icon: <MdFavorite size="1.25rem" />,
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {COLOR_VALUES.map((color) => (
        <BBButton
          {...args}
          key={color}
          color={color}
          tooltipLabel={\`Squared \${color.charAt(0).toUpperCase() + color.slice(1)}\`}
        />
      ))}
    </div>
  ),
}`,...F.parameters?.docs?.source},description:{story:"Renders the icon-only `squared` layout across all available colors, each with a tooltip.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Like',
    variant: 'primary',
    iconStart: <MdFavorite size="1.5rem" />,
  },
}`,...I.parameters?.docs?.source},description:{story:"Shows a labeled button with a leading icon via `iconStart`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'All Sizes',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      {SIZE_VALUES.map((size) => (
        <BBButton
          {...args}
          key={size}
          size={size}
          label={\`Size \${size.toUpperCase()}\`}
        />
      ))}
    </div>
  ),
}`,...L.parameters?.docs?.source},description:{story:"Renders every available `size` value side by side.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Icon-Only Layout Sizes',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {SIZE_VALUES.map((size) => (
          <BBButton
            {...args}
            key={\`circle-\${size}\`}
            layout="circle"
            size={size}
            icon={<MdFavorite size="1.25rem" />}
            ariaLabel={\`Circle \${size}\`}
            tooltipLabel={\`Circle \${size}\`}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {SIZE_VALUES.map((size) => (
          <BBButton
            {...args}
            key={\`squared-\${size}\`}
            layout="squared"
            size={size}
            icon={<MdFavorite size="1.25rem" />}
            ariaLabel={\`Squared \${size}\`}
            tooltipLabel={\`Squared \${size}\`}
          />
        ))}
      </div>
    </div>
  ),
}`,...R.parameters?.docs?.source},description:{story:"Renders the icon-only `circle` and `squared` layouts across every available `size`, showing that both render at the same box size for a given `size`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled Button',
    variant: 'primary',
    disabled: true,
  },
}`,...z.parameters?.docs?.source},description:{story:`Shows the button in its disabled state.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Start',
    variant: 'primary',
    disabled: true,
    tooltipLabel: 'Pick a response type first',
  },
}`,...B.parameters?.docs?.source},description:{story:`Disabled button that stays keyboard-focusable so its tooltip can explain why it is unavailable.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
  },
  argTypes: {
    pressed: { control: false },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {COLOR_VALUES.map((color) => (
        <div key={color} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <BBButton {...args} color={color} pressed={false} label={\`\${color} unpressed\`} />
          <BBButton {...args} color={color} pressed label={\`\${color} pressed\`} />
        </div>
      ))}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <BBButton {...args} pressed={false} disabled label="disabled unpressed" />
        <BBButton {...args} pressed disabled label="disabled pressed" />
      </div>
    </div>
  ),
}`,...V.parameters?.docs?.source},description:{story:"Compares each `color` unpressed and pressed, showing that the pressed fill holds on hover, plus a disabled pair where the pressed fill fades instead of turning grey.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Pressed Toggle',
  args: {
    variant: 'secondary',
  },
  render: (args) => <MuteToggle {...args} />,
}`,...H.parameters?.docs?.source},description:{story:"A standalone toggle: clicking flips `pressed`, and screen readers announce the button as pressed or not pressed.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Share',
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <BBButton {...args} />
    </div>
  ),
}`,...U.parameters?.docs?.source},description:{story:"Shows a `fullWidth` button filling its container, with the label centered.",...U.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Label Overflow',
  args: {
    variant: 'secondary',
    size: 'sm',
    label: 'Call the moderator for help',
  },
  argTypes: {
    labelOverflow: { control: false },
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {LABEL_OVERFLOW_VALUES.map((labelOverflow) => (
        <div key={labelOverflow}>
          <code>{\`labelOverflow="\${labelOverflow}"\`}</code>
          <div style={{ display: 'flex', gap: '0.5rem', width: '20rem', marginTop: '0.5rem' }}>
            <RowActionButton {...args} labelOverflow={labelOverflow} label="Join room" />
            <RowActionButton {...args} labelOverflow={labelOverflow} />
            <RowActionButton {...args} labelOverflow={labelOverflow} label="Finish all breakout rooms" color="danger" />
          </div>
        </div>
      ))}
    </div>
  ),
}`,...G.parameters?.docs?.source},description:{story:"Compares every `labelOverflow` value in the same row of equal-width buttons, where the longer labels don't fit; with `ellipsis`, hovering or focusing a truncated button shows its full label.",...G.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Extended with styled()',
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <StyledFooterButton {...args} label="Yes" />
      <StyledFixedWidthButton {...args} label="A long translated label that wraps" labelOverflow="wrap" />
    </div>
  ),
}`,...J.parameters?.docs?.source},description:{story:"Customizes the button through `styled(BBButton)`: a minimum width for a short label, and a fixed width for a long label that wraps through `labelOverflow`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'With Tooltip (All Placements)',
  args: {
    label: 'Hover me',
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '4rem' }}>
      {TOOLTIP_PLACEMENT_VALUES.map((placement) => (
        <BBButton
          {...args}
          key={placement}
          tooltipPlacement={placement}
          tooltipLabel={\`Tooltip on the \${placement}\`}
        />
      ))}
    </div>
  ),
}`,...Y.parameters?.docs?.source},description:{story:"Renders the same button with a tooltip in each of the available `tooltipPlacement` positions.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'With Start and End Icons',
  args: {
    variant: 'primary',
  },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBButton
        {...args}
        label="Icon Start"
        layout="default"
        iconStart={<MdFavorite size="1.5rem" />}
      />
      <BBButton
        {...args}
        label="Icon End"
        layout="default"
        iconEnd={<MdFavorite size="1.5rem" />}
      />
      <BBButton
        {...args}
        label="Both Icons"
        layout="default"
        iconStart={<MdFavorite size="1.5rem" />}
        iconEnd={<MdFavorite size="1.5rem" />}
      />
    </div>
  ),
}`,...X.parameters?.docs?.source},description:{story:"Compares buttons using `iconStart`, `iconEnd`, and both together.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'With Click Feedback',
  args: {
    label: 'Copy Link',
    variant: 'primary',
    iconStart: <MdContentCopy size="1.25rem" />,
    showFeedback: true,
    feedbackContent: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
        <MdCheckCircle /> Copied
      </span>
    ),
  },
}`,...Z.parameters?.docs?.source},description:{story:`Shows a transient "Copied" feedback in place of the label after clicking.`,...Z.parameters?.docs?.description}}}})))()}export{G as a,k as c,A as d,Z as f,$ as h,R as i,M as l,de as m,z as n,V as o,X as p,B as r,O as s,L as t,j as u};