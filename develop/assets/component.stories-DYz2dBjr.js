import{n as e,o as t,r as n}from"./rolldown-runtime-BCiCTKAo.js";import{n as r,t as i}from"./runtime-OZwOKVCd.js";import{h as a}from"./iframe-BW3I2sPP.js";import{t as o}from"./jsx-runtime-DfMlpPsK.js";import{n as s,t as c}from"./component-ZBHwMqJI.js";var l=n({Controlled:()=>g,Default:()=>m,Disabled:()=>_,WithError:()=>h,__namedExportsOrder:()=>v,default:()=>p}),u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),u=t(a()),s(),d=o(),r(),{expect:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Form/BBBTextInput`,id:`bbbtextinput`,component:c,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Label displayed above the input.`},placeholder:{control:`text`,description:`Example shown while the field is empty.`},disabled:{control:`boolean`,description:`When true, the field cannot be used.`},helperText:{control:`text`,description:`Helper text shown below the input.`},error:{control:`boolean`,description:`When true, renders the input in an error state.`},value:{control:`text`,description:"The text in the field, when the app controls it. Use it together with `onChange`."},defaultValue:{control:!1,description:`The text in the field at first, when the app does not control it.`},onChange:{control:!1,description:"Called when the text changes. The new text is in `event.target.value`."},type:{control:`text`,description:"Type of the input element, such as `email` or `password`."},id:{control:!1,description:`Id of the input element.`},name:{control:!1,description:`Name of the field when a form is submitted.`},inputRef:{control:!1,description:`Ref to the input element.`}}},m={args:{label:`Name`,placeholder:`Your name`}},h={args:{label:`Email`,placeholder:`you@example.com`,error:!0,helperText:`Invalid email`}},g={render:function(){let[e,t]=(0,u.useState)(``);return(0,d.jsx)(c,{label:`Name`,placeholder:`Your name`,value:e,onChange:e=>t(e.target.value),slotProps:{htmlInput:{"aria-label":`Name`}}})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Name`});await t.type(n,`Ada`),await f(n).toHaveValue(`Ada`)}},_={args:{label:`Name`,value:`Ada`,disabled:!0,slotProps:{htmlInput:{"aria-label":`Name`}}},play:async({canvas:e})=>{await f(e.getByRole(`textbox`,{name:`Name`})).toBeDisabled()}},v=[`Default`,`WithError`,`Controlled`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { label: 'Name', placeholder: 'Your name' } }`,...m.parameters?.docs?.source},description:{story:`Basic text input with a label and placeholder, and no error state.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { label: 'Email', placeholder: 'you@example.com', error: true, helperText: 'Invalid email' } }`,...h.parameters?.docs?.source},description:{story:`Renders the input in an error state with helper text explaining the validation failure.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function ControlledTextInput() {
    const [name, setName] = useState('');
    return (
      <BBBTextInput
        label="Name"
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        slotProps={{ htmlInput: { 'aria-label': 'Name' } }}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Name' });
    await userEvent.type(field, 'Ada');
    await expect(field).toHaveValue('Ada');
  },
}`,...g.parameters?.docs?.source},description:{story:"The app keeps the text with `value` and `onChange`, and `event.target.value` is the new text.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { label: 'Name', value: 'Ada', disabled: true, slotProps: { htmlInput: { 'aria-label': 'Name' } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeDisabled();
  },
}`,..._.parameters?.docs?.source},description:{story:`The field cannot be used.`,..._.parameters?.docs?.description}}}})))()}export{y as i,h as n,l as r,g as t};