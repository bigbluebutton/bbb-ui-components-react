import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,o as n}from"./blocks-u5L8SZde.js";import{i as r,r as i}from"./react-wvKSMLl3.js";import{t as a}from"./jsx-runtime-BfjTRUTj.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Introduction`}),`
`,(0,c.jsx)(t.h1,{id:`bigbluebutton-design-system`,children:`BigBlueButton Design System`}),`
`,(0,c.jsxs)(t.p,{children:[`The design system is the shared foundation for designing and building `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bigbluebutton`,rel:`nofollow`,children:`BigBlueButton`}),`. It brings together design tokens, components, and guidelines on how to use them, to help keep every screen consistent and accessible.`]}),`
`,(0,c.jsx)(t.p,{children:`Designers and developers work from the same source: the BigBlueButton client already uses many of the components here.`}),`
`,(0,c.jsx)(t.h2,{id:`find-a-component`,children:`Find a component`}),`
`,(0,c.jsx)(t.p,{children:`The sidebar has two sections:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Foundation:`}),` the basics that components build on, such as color, spacing and type.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Components:`}),` grouped by purpose.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Action:`}),` start an action.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Form:`}),` enter or choose something.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Display:`}),` show or organize content.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Feedback:`}),` tell people what is happening.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Navigation:`}),` move between views.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Overlay:`}),` show content on top of the page.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Open a component to see:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Guidelines:`}),` when to use it, what to avoid and why. Available for `,(0,c.jsx)(t.a,{href:`?path=/docs/bbbutton--guidelines`,children:`BBButton`}),` so far.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Docs:`}),` its props, with examples.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Stories:`}),` each state on its own. Change the props in the Controls panel.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`install`,children:`Install`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm install @bigbluebutton/bbb-ui-components-react
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The library also needs React and a few other packages in your project. See `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bbb-ui-components-react#peer-dependencies`,rel:`nofollow`,children:`peer dependencies`}),` for the list.`]}),`
`,(0,c.jsx)(t.h2,{id:`use-a-component`,children:`Use a component`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-jsx`,children:`import { BBButton } from '@bigbluebutton/bbb-ui-components-react';

function SaveButton({ onSave }) {
  return <BBButton label="Save changes" onClick={onSave} />;
}
`})}),`
`,(0,c.jsx)(t.p,{children:`To load only one component, import it from its own path, which uses its name without the prefix:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-jsx`,children:`import { BBButton } from '@bigbluebutton/bbb-ui-components-react/Button';
`})}),`
`,(0,c.jsxs)(t.p,{children:[`To match your own brand, override the colors with `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bbb-ui-components-react#color-customization-with-css-variables`,rel:`nofollow`,children:`CSS variables`}),`. To use the same colors in your own styles, import the `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bbb-ui-components-react#importing-color-tokens-in-js`,rel:`nofollow`,children:`color tokens`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`propose-a-change`,children:`Propose a change`}),`
`,(0,c.jsx)(t.p,{children:`Every change enters through a pull request, from designers and developers alike.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Read first:`}),` the `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bbb-ui-components-react/tree/develop/docs/decisions`,rel:`nofollow`,children:`design decisions`}),` explain why things are the way they are.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Report a problem or ask for something new:`}),` `,(0,c.jsx)(t.a,{href:`https://github.com/bigbluebutton/bbb-ui-components-react/issues`,rel:`nofollow`,children:`open an issue`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),i(),t()})))()}l();export{s as default};