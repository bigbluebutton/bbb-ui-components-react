import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{c as t,n,o as r}from"./blocks-DNDvaZCx.js";import{i,r as a}from"./react-flidCGR7.js";import{t as o}from"./jsx-runtime-Dpqj0vv4.js";import{a as s,c,d as l,f as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./component.stories-DXf5Mzda.js";function S(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(r,{of:m,name:`Guidelines`}),`
`,(0,w.jsx)(t.h1,{id:`bbbutton-guidelines`,children:`BBButton guidelines`}),`
`,(0,w.jsx)(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,(0,w.jsx)(t.p,{children:`Use BBButton when a person triggers an action, such as sending, saving, joining or closing.`}),`
`,(0,w.jsx)(t.p,{children:`Use something else when:`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[`The person turns a setting on or off: use `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbtoggle--docs`,children:`BBBToggle`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[`The person selects an option in a list or form: use `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbcheckbox--docs`,children:`BBBCheckbox`}),` or `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbselect--docs`,children:`BBBSelect`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[`The person picks exactly one of a few options that are all visible, such as Timer or Stopwatch: use `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbsegmentedcontrol--docs`,children:`BBBSegmentedControl`}),`.`]}),`
`,(0,w.jsx)(t.li,{children:`The person opens a page or an external address: use a link.`}),`
`,(0,w.jsxs)(t.li,{children:[`The person moves to another view inside the app: use `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbnavigation--docs`,children:`BBBNavigation`}),`.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`choose-a-button`,children:`Choose a button`}),`
`,(0,w.jsx)(t.p,{children:`Answer these in order. Each answer sets one prop, and the default is right unless a question says otherwise.`}),`
`,(0,w.jsxs)(t.ol,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`How important is the action in this view?`}),` The main one is `,(0,w.jsx)(t.code,{children:`primary`}),`, an alternative is `,(0,w.jsx)(t.code,{children:`secondary`}),`, a lower-emphasis one with a tinted fill is `,(0,w.jsx)(t.code,{children:`tertiary`}),`, and one that should stay out of the way is `,(0,w.jsx)(t.code,{children:`subtle`}),`. This sets `,(0,w.jsx)(t.code,{children:`variant`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`What does it do to the person's work?`}),` Use `,(0,w.jsx)(t.code,{children:`danger`}),` if it removes or ends something, and `,(0,w.jsx)(t.code,{children:`neutral`}),` if it should carry no brand color. Otherwise keep `,(0,w.jsx)(t.code,{children:`default`}),`. This sets `,(0,w.jsx)(t.code,{children:`color`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Is there room for a label?`}),` Keep the `,(0,w.jsx)(t.code,{children:`default`}),` layout if there is. Use `,(0,w.jsx)(t.code,{children:`circle`}),` or `,(0,w.jsx)(t.code,{children:`squared`}),` for a familiar icon in a tight space, and `,(0,w.jsx)(t.code,{children:`stacked`}),` for an icon with a label below it. This sets `,(0,w.jsx)(t.code,{children:`layout`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`How dense is the area around it?`}),` Keep `,(0,w.jsx)(t.code,{children:`md`}),`, or use `,(0,w.jsx)(t.code,{children:`sm`}),` in dense areas such as rows and toolbars. This sets `,(0,w.jsx)(t.code,{children:`size`}),`.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`combine-buttons`,children:`Combine buttons`}),`
`,(0,w.jsxs)(t.p,{children:[`Lay out buttons that appear together with `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbbuttongroup--docs`,children:`BBBButtonGroup`}),`, which keeps them the same width and can stack them when space runs out. Set its `,(0,w.jsx)(t.code,{children:`footer`}),` prop in the footer of a side panel.`]}),`
`,(0,w.jsx)(t.p,{children:`Choose their variants by how the actions relate:`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Primary and secondary:`}),` for decisions and forms, such as Save and Cancel.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Primary and subtle:`}),` when one action is optional, such as Continue and Skip step.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Secondary and subtle:`}),` when no action is dominant, such as Cancel and View details.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Danger and secondary:`}),` always when there is risk, such as Delete account and Cancel. Use `,(0,w.jsx)(t.code,{children:`primary`}),` with `,(0,w.jsx)(t.code,{children:`danger`}),` for the risky action, and `,(0,w.jsx)(t.code,{children:`secondary`}),` with `,(0,w.jsx)(t.code,{children:`default`}),` for the way out.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Subtle and subtle danger:`}),` to keep lists clean, such as Edit and Delete.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Primary, secondary and subtle:`}),` when there are more than two actions, such as Save, Cancel and View details.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`variants`,children:`Variants`}),`
`,(0,w.jsxs)(t.p,{children:[`Variant sets how much attention a button asks for. Pick it by importance, not by looks. When every button is `,(0,w.jsx)(t.code,{children:`primary`}),`, none of them stands out.`]}),`
`,(0,w.jsx)(t.h3,{id:`primary`,children:`Primary`}),`
`,(0,w.jsx)(t.p,{children:`A solid fill. Use it for the most important action in that context, and make it clearly indicate the next step. Use only one per screen or section, because several compete with each other. Don't use it for secondary or optional actions.`}),`
`,(0,w.jsx)(n,{of:y}),`
`,(0,w.jsx)(t.h3,{id:`secondary`,children:`Secondary`}),`
`,(0,w.jsxs)(t.p,{children:[`An outline on a white background. Use it for an alternative to the main action, such as Cancel, Back or Save draft. It supports other choices without competing with `,(0,w.jsx)(t.code,{children:`primary`}),`, and should never draw more attention than it.`]}),`
`,(0,w.jsx)(n,{of:c}),`
`,(0,w.jsx)(t.h3,{id:`tertiary`,children:`Tertiary`}),`
`,(0,w.jsxs)(t.p,{children:[`A light tint with no outline. `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbtoast--docs`,children:`BBBToast`}),` uses it, in the `,(0,w.jsx)(t.code,{children:`sm`}),` size, for its action button. The tint does not mean that the button is on: use `,(0,w.jsx)(t.code,{children:`pressed`}),` for that (see States). Avoid it with `,(0,w.jsx)(t.code,{children:`danger`}),` (see Colors).`]}),`
`,(0,w.jsx)(n,{of:l}),`
`,(0,w.jsx)(t.h3,{id:`subtle`,children:`Subtle`}),`
`,(0,w.jsx)(t.p,{children:`Underlined text with no fill or outline until hover. Use it for low-priority actions that must be available without drawing attention, in dense interfaces or where there are many actions. Don't use it for important or critical actions. It looks like a link, so use it for actions and a real link to open a page.`}),`
`,(0,w.jsx)(n,{of:x}),`
`,(0,w.jsx)(t.h2,{id:`colors`,children:`Colors`}),`
`,(0,w.jsxs)(t.p,{children:[`Color says what kind of action it is. It works together with `,(0,w.jsx)(t.code,{children:`variant`}),`, which says how important the action is.`]}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`default`}),`: the brand color, except in `,(0,w.jsx)(t.code,{children:`subtle`}),`, where it is gray. Use it for most actions.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`danger`}),`: red. Use it when the action removes or ends something, because it tells people to pause before they click. Say what will happen in the label too, since some people cannot see the color. Choose the variant by how critical the action is:`,`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`primary`}),`: the main destructive action, such as deleting permanently. Ask for confirmation when needed, and use it sparingly so it keeps its impact.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`secondary`}),`: a destructive action that is not the main one, in dialogs or lists. Don't use it in place of `,(0,w.jsx)(t.code,{children:`primary`}),` when the action is critical.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`subtle`}),`: a low-priority destructive action, such as deleting an item in a list or table. Don't use it for a critical action without a confirmation.`]}),`
`]}),`
`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`neutral`}),`: gray text with no brand color. Use it for controls that should blend into their surroundings. It has no outline, so use it where its position or icon makes clear that it can be clicked.`]}),`
`]}),`
`,(0,w.jsx)(t.p,{children:`Two combinations need care:`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`neutral`}),` looks the same in `,(0,w.jsx)(t.code,{children:`primary`}),`, `,(0,w.jsx)(t.code,{children:`secondary`}),` and `,(0,w.jsx)(t.code,{children:`tertiary`}),`. Choose `,(0,w.jsx)(t.code,{children:`primary`}),` or `,(0,w.jsx)(t.code,{children:`subtle`}),`, and don't use `,(0,w.jsx)(t.code,{children:`variant`}),` to rank neutral buttons against each other.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`tertiary`}),` with `,(0,w.jsx)(t.code,{children:`danger`}),` uses placeholder colors that have not been designed. Use `,(0,w.jsx)(t.code,{children:`primary`}),`, `,(0,w.jsx)(t.code,{children:`secondary`}),` or `,(0,w.jsx)(t.code,{children:`subtle`}),` with `,(0,w.jsx)(t.code,{children:`danger`}),` instead.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`states`,children:`States`}),`
`,(0,w.jsxs)(t.p,{children:[`The button handles these states itself, except `,(0,w.jsx)(t.code,{children:`pressed`}),`, `,(0,w.jsx)(t.code,{children:`disabled`}),` and `,(0,w.jsx)(t.code,{children:`showFeedback`}),`, which you set. There is no loading state.`]}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Default:`}),` ready to use.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Hover and active:`}),` the fill, outline or text color changes to show that the button responds. Both look the same.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Focus:`}),` a 2px ring in the button's color shows where the keyboard is. It also appears after a click. Never remove it with `,(0,w.jsx)(t.code,{children:`className`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Pressed:`}),` set `,(0,w.jsx)(t.code,{children:`pressed`}),` to `,(0,w.jsx)(t.code,{children:`true`}),` or `,(0,w.jsx)(t.code,{children:`false`}),` to make the button a toggle, for an action that stays on until it is clicked again, such as Mute. While it is on, the button keeps a solid fill that depends on `,(0,w.jsx)(t.code,{children:`color`}),` and not on `,(0,w.jsx)(t.code,{children:`variant`}),`. Leave `,(0,w.jsx)(t.code,{children:`pressed`}),` unset on every other button.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Disabled:`}),` the button turns gray and ignores clicks. Every variant and color gets the same fill, so danger no longer looks like danger. A button that is on fades instead, so people can still see that it is on. Use it when the action is known but not available yet, and explain why in `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),`: the button then stays reachable by hover and keyboard, and the reason is announced. Without a `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),`, it cannot be hovered or focused. When the action will never apply, leave the button out.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.strong,{children:`Click feedback:`}),` replaces the label or icon after a click, for two seconds unless you change `,(0,w.jsx)(t.code,{children:`feedbackDuration`}),`. Use it when the result is not visible on screen, such as copying a link. It appears as soon as the button is clicked, so don't use it for an action that can fail later.`]}),`
`]}),`
`,(0,w.jsx)(n,{of:g}),`
`,(0,w.jsx)(n,{of:h}),`
`,(0,w.jsx)(n,{of:v}),`
`,(0,w.jsx)(n,{of:u}),`
`,(0,w.jsxs)(t.p,{children:[`For work that takes time, show progress next to the button with `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbspinner--docs`,children:`BBBSpinner`}),`. For a setting, use `,(0,w.jsx)(t.a,{href:`./?path=/docs/bbbtoggle--docs`,children:`BBBToggle`}),` instead of `,(0,w.jsx)(t.code,{children:`pressed`}),`.`]}),`
`,(0,w.jsx)(t.h2,{id:`layouts`,children:`Layouts`}),`
`,(0,w.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,w.jsxs)(t.p,{children:[`A label, with optional icons before or after it. Use it unless space or the surrounding pattern calls for another, because a label is clearer than an icon alone. Put an icon that shows the action's meaning in `,(0,w.jsx)(t.code,{children:`iconStart`}),`. Use `,(0,w.jsx)(t.code,{children:`iconEnd`}),` for one that shows what comes next, such as an arrow.`]}),`
`,(0,w.jsx)(n,{of:_}),`
`,(0,w.jsx)(t.h3,{id:`circle-and-squared`,children:`Circle and squared`}),`
`,(0,w.jsxs)(t.p,{children:[`An icon with no visible label, for familiar actions in tight spaces. Both are the same size, so match the shape of the controls around them and don't mix the two in one group. Add a `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),` so people can check the meaning. It also names the button for screen readers when nothing else does (see Accessibility).`]}),`
`,(0,w.jsx)(n,{of:f}),`
`,(0,w.jsx)(t.h3,{id:`stacked`,children:`Stacked`}),`
`,(0,w.jsxs)(t.p,{children:[`An icon in a fixed box with the label below it, for a short row of large, equal actions. The label is cut off after two lines, so keep it to one or two words. Only the box can be clicked, not the label. `,(0,w.jsx)(t.code,{children:`helperIcon`}),` can offer a second action, with limits (see Don't).`]}),`
`,(0,w.jsx)(n,{of:p}),`
`,(0,w.jsx)(t.h2,{id:`sizes-and-width`,children:`Sizes and width`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`md`}),`: the default. Use it for most buttons, and for anything people may tap.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`sm`}),`: less padding and, for icon-only buttons, a smaller box. Use it in dense areas, where space matters more than a large target.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`stacked`}),` has one size and ignores `,(0,w.jsx)(t.code,{children:`size`}),`.`]}),`
`,(0,w.jsx)(t.li,{children:`Keep one size within a group.`}),`
`]}),`
`,(0,w.jsx)(n,{of:b}),`
`,(0,w.jsxs)(t.p,{children:[`Use `,(0,w.jsx)(t.code,{children:`fullWidth`}),` in narrow containers, such as a side panel. When a label may not fit, for example once translated, use `,(0,w.jsx)(t.code,{children:`labelOverflow="wrap"`}),` to keep all of it visible. Use `,(0,w.jsx)(t.code,{children:`labelOverflow="ellipsis"`}),` only when the height must not change. It shows the full label in a tooltip.`]}),`
`,(0,w.jsx)(n,{of:s}),`
`,(0,w.jsx)(t.h2,{id:`do`,children:`Do`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[`Use only one `,(0,w.jsx)(t.code,{children:`primary`}),` button per screen or section, including dialogs.`]}),`
`,(0,w.jsx)(t.li,{children:`Start the label with a verb that names the result, such as "Save changes".`}),`
`,(0,w.jsxs)(t.li,{children:[`Use `,(0,w.jsx)(t.code,{children:`color="danger"`}),` for actions that remove or end something.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Set `,(0,w.jsx)(t.code,{children:`type="submit"`}),` on the button that submits a form.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Set `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),` on a disabled button to say why it is not available.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Set `,(0,w.jsx)(t.code,{children:`hideHelperIcon`}),` on a `,(0,w.jsx)(t.code,{children:`stacked`}),` button that has no second action. The helper icon shows by default.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Use `,(0,w.jsx)(t.code,{children:`fullWidth`}),` and `,(0,w.jsx)(t.code,{children:`labelOverflow`}),` before overriding styles with `,(0,w.jsx)(t.code,{children:`className`}),`.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`dont`,children:`Don't`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[`Don't use `,(0,w.jsx)(t.code,{children:`variant="tertiary"`}),` with `,(0,w.jsx)(t.code,{children:`color="danger"`}),`. Its colors are placeholders and have not been designed.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Don't rely on `,(0,w.jsx)(t.code,{children:`variant`}),` to separate `,(0,w.jsx)(t.code,{children:`neutral`}),` buttons. `,(0,w.jsx)(t.code,{children:`primary`}),`, `,(0,w.jsx)(t.code,{children:`secondary`}),` and `,(0,w.jsx)(t.code,{children:`tertiary`}),` look the same in that color.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Don't use `,(0,w.jsx)(t.code,{children:`helperOnClick`}),` for an action available nowhere else. The helper icon cannot be reached by keyboard.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[`Always pass `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),` or `,(0,w.jsx)(t.code,{children:`ariaLabel`}),` to `,(0,w.jsx)(t.code,{children:`circle`}),` and `,(0,w.jsx)(t.code,{children:`squared`}),` buttons, because they have no visible label. `,(0,w.jsx)(t.code,{children:`tooltipLabel`}),` names the button when it has no `,(0,w.jsx)(t.code,{children:`ariaLabel`}),`, `,(0,w.jsx)(t.code,{children:`ariaLabelledBy`}),` or `,(0,w.jsx)(t.code,{children:`label`}),`. Otherwise it is announced as a description.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Set `,(0,w.jsx)(t.code,{children:`pressed`}),` to `,(0,w.jsx)(t.code,{children:`false`}),`, not unset, while a toggle is off, so it is still announced as a toggle.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Don't pass `,(0,w.jsx)(t.code,{children:`ariaLabel`}),` to replace a visible label. The visible label is what is announced.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Use `,(0,w.jsx)(t.code,{children:`ariaLabelledBy`}),` to name the button from another element, and `,(0,w.jsx)(t.code,{children:`ariaDescribedBy`}),` to add a description.`]}),`
`,(0,w.jsxs)(t.li,{children:[`Click feedback (`,(0,w.jsx)(t.code,{children:`showFeedback`}),`) is announced as a status message. Include text in `,(0,w.jsx)(t.code,{children:`feedbackContent`}),`, because an icon alone announces nothing useful.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`decisions`,children:`Decisions`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsxs)(t.strong,{children:[`The button type defaults to `,(0,w.jsx)(t.code,{children:`button`}),`.`]}),` A button inside a form must not submit it by accident. Rejected: the browser default of `,(0,w.jsx)(t.code,{children:`submit`}),`, because it submits the enclosing form.`]}),`
`]})]})}function C(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=o(),a(),t(),d()})))()}T();export{C as default};