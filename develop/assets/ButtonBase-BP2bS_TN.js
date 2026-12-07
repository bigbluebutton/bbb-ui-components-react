import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-BWFNyNOg.js";import{t as r}from"./jsx-runtime-s0ubC6-o.js";import{$ as i,B as a,F as o,Q as s,Z as c,c as l,et as u,f as d,ht as f,i as p,nt as m,r as h,tt as g,vt as _,z as v}from"./createSimplePaletteValueFilter-C4pVXf67.js";import{_ as y,b as ee,c as b,d as x,l as S,m as te,p as ne,s as C,u as re,v as ie,y as ae}from"./useFormControl-NSfjadwC.js";import{n as oe}from"./isFocusVisible-B4yKpSyb.js";var w;function T(){return(T=e((()=>{v(),w=a})))()}function E(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function D(e,t){var n=function(e){return t&&(0,j.isValidElement)(e)?t(e):e},r=Object.create(null);return e&&j.Children.map(e,function(e){return e}).forEach(function(e){r[e.key]=n(e)}),r}function se(e,t){e||={},t||={};function n(n){return n in t?t[n]:e[n]}var r=Object.create(null),i=[];for(var a in e)a in t?i.length&&(r[a]=i,i=[]):i.push(a);var o,s={};for(var c in t){if(r[c])for(o=0;o<r[c].length;o++){var l=r[c][o];s[r[c][o]]=n(l)}s[c]=n(c)}for(o=0;o<i.length;o++)s[i[o]]=n(i[o]);return s}function O(e,t,n){return n[t]==null?e.props[t]:n[t]}function k(e,t){return D(e.children,function(n){return(0,j.cloneElement)(n,{onExited:t.bind(null,n),in:!0,appear:O(n,`appear`,e),enter:O(n,`enter`,e),exit:O(n,`exit`,e)})})}function A(e,t,n){var r=D(e.children),i=se(t,r);return Object.keys(i).forEach(function(a){var o=i[a];if((0,j.isValidElement)(o)){var s=a in t,c=a in r,l=t[a],u=(0,j.isValidElement)(l)&&!l.props.in;c&&(!s||u)?i[a]=(0,j.cloneElement)(o,{onExited:n.bind(null,o),in:!0,exit:O(o,`exit`,e),enter:O(o,`enter`,e)}):!c&&s&&!u?i[a]=(0,j.cloneElement)(o,{in:!1}):c&&s&&(0,j.isValidElement)(l)&&(i[a]=(0,j.cloneElement)(o,{onExited:n.bind(null,o),in:l.props.in,exit:O(o,`exit`,e),enter:O(o,`enter`,e)}))}}),i}var j;function ce(){return(ce=e((()=>{j=n()})))()}var M,N,P,F;function I(){return(I=e((()=>{re(),M=t(n()),b(),ce(),N=Object.values||function(e){return Object.keys(e).map(function(t){return e[t]})},P={component:`div`,childFactory:function(e){return e}},F=function(e){S(t,e);function t(t,n){var r=e.call(this,t,n)||this;return r.state={contextValue:{isMounting:!0},handleExited:r.handleExited.bind(E(r)),firstRender:!0},r}var n=t.prototype;return n.componentDidMount=function(){this.mounted=!0,this.setState({contextValue:{isMounting:!1}})},n.componentWillUnmount=function(){this.mounted=!1},t.getDerivedStateFromProps=function(e,t){var n=t.children,r=t.handleExited;return{children:t.firstRender?k(e,r):A(e,n,r),firstRender:!1}},n.handleExited=function(e,t){var n=D(this.props.children);e.key in n||(e.props.onExited&&e.props.onExited(t),this.mounted&&this.setState(function(t){var n=_({},t.children);return delete n[e.key],{children:n}}))},n.render=function(){var e=this.props,t=e.component,n=e.childFactory,r=x(e,[`component`,`childFactory`]),i=this.state.contextValue,a=N(this.state.children).map(n);return delete r.appear,delete r.enter,delete r.exit,t===null?M.createElement(C.Provider,{value:i},a):M.createElement(C.Provider,{value:i},M.createElement(t,r,a))},t}(M.Component),F.propTypes={},F.defaultProps=P})))()}function le(){return R.use()}function ue(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var L,R;function z(){return(z=e((()=>{L=t(n()),ae(),R=class e{static create(){return new e}static use(){let t=ee(e.create).current,[n,r]=L.useState(!1);return t.shouldMount=n,t.setShouldMount=r,L.useEffect(t.mountEffect,[n]),t}constructor(){this.ref={current:null},this.mounted=null,this.didMount=!1,this.shouldMount=!1,this.setShouldMount=null}mount(){return this.mounted||(this.mounted=ue(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&this.ref.current!==null&&(this.didMount=!0,this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}}})))()}function de(e){let{className:t,classes:n,pulsate:r=!1,rippleX:i,rippleY:a,rippleSize:o,in:s,onExited:c,timeout:l}=e,[u,d]=B.useState(!1),f=g(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),p={width:o,height:o,top:-(o/2)+a,left:-(o/2)+i},m=g(n.child,u&&n.childLeaving,r&&n.childPulsate);return!s&&!u&&d(!0),B.useEffect(()=>{if(!s&&c!=null){let e=setTimeout(c,l);return()=>{clearTimeout(e)}}},[c,s,l]),(0,V.jsx)(`span`,{className:f,style:p,children:(0,V.jsx)(`span`,{className:m})})}var B,V;function H(){return(H=e((()=>{B=t(n()),m(),V=r()})))()}var U;function W(){return(W=e((()=>{s(),U=c(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`])})))()}var G,K,q,J,Y,X,fe,pe,me;function he(){return(he=e((()=>{G=t(n()),I(),m(),y(),l(),h(),H(),W(),K=r(),q=550,J=f`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,Y=f`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,X=f`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`,fe=d(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),pe=d(de,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${U.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${J};
    animation-duration: ${q}ms;
    animation-timing-function: ${({theme:e})=>e.transitions.easing.easeInOut};
  }

  &.${U.ripplePulsate} {
    animation-duration: ${({theme:e})=>e.transitions.duration.shorter}ms;
  }

  & .${U.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${U.childLeaving} {
    opacity: 0;
    animation-name: ${Y};
    animation-duration: ${q}ms;
    animation-timing-function: ${({theme:e})=>e.transitions.easing.easeInOut};
  }

  & .${U.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${X};
    animation-duration: 2500ms;
    animation-timing-function: ${({theme:e})=>e.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`,me=G.forwardRef(function(e,t){let{center:n=!1,classes:r={},className:i,...a}=p({props:e,name:`MuiTouchRipple`}),[o,s]=G.useState([]),c=G.useRef(0),l=G.useRef(null);G.useEffect(()=>{l.current&&=(l.current(),null)},[o]);let u=G.useRef(!1),d=ie(),f=G.useRef(null),m=G.useRef(null),h=G.useCallback(e=>{let{pulsate:t,rippleX:n,rippleY:i,rippleSize:a,cb:o}=e;s(e=>[...e,(0,K.jsx)(pe,{classes:{ripple:g(r.ripple,U.ripple),rippleVisible:g(r.rippleVisible,U.rippleVisible),ripplePulsate:g(r.ripplePulsate,U.ripplePulsate),child:g(r.child,U.child),childLeaving:g(r.childLeaving,U.childLeaving),childPulsate:g(r.childPulsate,U.childPulsate)},timeout:q,pulsate:t,rippleX:n,rippleY:i,rippleSize:a},c.current)]),c.current+=1,l.current=o},[r]),_=G.useCallback((e={},t={},r=()=>{})=>{let{pulsate:i=!1,center:a=n||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&u.current){u.current=!1;return}e?.type===`touchstart`&&(u.current=!0);let s=o?null:m.current,c=s?s.getBoundingClientRect():{width:0,height:0,left:0,top:0},l,p,g;if(a||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)l=Math.round(c.width/2),p=Math.round(c.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;l=Math.round(t-c.left),p=Math.round(n-c.top)}if(a)g=Math.sqrt((2*c.width**2+c.height**2)/3),g%2==0&&(g+=1);else{let e=Math.max(Math.abs((s?s.clientWidth:0)-l),l)*2+2,t=Math.max(Math.abs((s?s.clientHeight:0)-p),p)*2+2;g=Math.sqrt(e**2+t**2)}e?.touches?f.current===null&&(f.current=()=>{h({pulsate:i,rippleX:l,rippleY:p,rippleSize:g,cb:r})},d.start(80,()=>{f.current&&=(f.current(),null)})):h({pulsate:i,rippleX:l,rippleY:p,rippleSize:g,cb:r})},[n,h,d]),v=G.useCallback(()=>{_({},{pulsate:!0})},[_]),y=G.useCallback((e,t)=>{d.clear(),e?.type===`touchend`&&f.current?(f.current(),f.current=null,d.start(0,()=>{y(e,t)})):(f.current=null,s(e=>e.length>0?e.slice(1):e),l.current=t)},[d]);return G.useImperativeHandle(t,()=>({pulsate:v,start:_,stop:y}),[v,_,y]),(0,K.jsx)(fe,{className:g(U.root,r.root,i),ref:m,...a,children:(0,K.jsx)(F,{component:null,exit:!0,children:o})})})})))()}function ge(e){return i(`MuiButtonBase`,e)}var _e;function ve(){return(ve=e((()=>{s(),u(),_e=c(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`])})))()}function Z(e,t,n,r=!1){return w(i=>(n&&n(i),r||e[t](i),!0))}var Q,$,ye,be,xe;function Se(){return(Se=e((()=>{Q=t(n()),m(),l(),h(),ne(),T(),z(),he(),ve(),$=r(),ye=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,classes:i}=e,a=o({root:[`root`,t&&`disabled`,n&&`focusVisible`]},ge,i);return n&&r&&(a.root+=` ${r}`),a},be=d(`button`,{name:`MuiButtonBase`,slot:`Root`,overridesResolver:(e,t)=>t.root})({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${_e.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`}}),xe=Q.forwardRef(function(e,t){let n=p({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:i=!1,children:a,className:o,component:s=`button`,disabled:c=!1,disableRipple:l=!1,disableTouchRipple:u=!1,focusRipple:d=!1,focusVisibleClassName:f,LinkComponent:m=`a`,onBlur:h,onClick:_,onContextMenu:v,onDragLeave:y,onFocus:ee,onFocusVisible:b,onKeyDown:x,onKeyUp:S,onMouseDown:ne,onMouseLeave:C,onMouseUp:re,onTouchEnd:ie,onTouchMove:ae,onTouchStart:T,tabIndex:E=0,TouchRippleProps:D,touchRippleRef:se,type:O,...k}=n,A=Q.useRef(null),j=le(),ce=te(j.ref,se),[M,N]=Q.useState(!1);c&&M&&N(!1),Q.useImperativeHandle(r,()=>({focusVisible:()=>{N(!0),A.current.focus()}}),[]);let P=j.shouldMount&&!l&&!c;Q.useEffect(()=>{M&&d&&!l&&j.pulsate()},[l,d,M,j]);let F=Z(j,`start`,ne,u),I=Z(j,`stop`,v,u),ue=Z(j,`stop`,y,u),L=Z(j,`stop`,re,u),R=Z(j,`stop`,e=>{M&&e.preventDefault(),C&&C(e)},u),z=Z(j,`start`,T,u),de=Z(j,`stop`,ie,u),B=Z(j,`stop`,ae,u),V=Z(j,`stop`,e=>{oe(e.target)||N(!1),h&&h(e)},!1),H=w(e=>{A.current||=e.currentTarget,oe(e.target)&&(N(!0),b&&b(e)),ee&&ee(e)}),U=()=>{let e=A.current;return s&&s!==`button`&&!(e.tagName===`A`&&e.href)},W=w(e=>{d&&!e.repeat&&M&&e.key===` `&&j.stop(e,()=>{j.start(e)}),e.target===e.currentTarget&&U()&&e.key===` `&&e.preventDefault(),x&&x(e),e.target===e.currentTarget&&U()&&e.key===`Enter`&&!c&&(e.preventDefault(),_&&_(e))}),G=w(e=>{d&&e.key===` `&&M&&!e.defaultPrevented&&j.stop(e,()=>{j.pulsate(e)}),S&&S(e),_&&e.target===e.currentTarget&&U()&&e.key===` `&&!e.defaultPrevented&&_(e)}),K=s;K===`button`&&(k.href||k.to)&&(K=m);let q={};K===`button`?(q.type=O===void 0?`button`:O,q.disabled=c):(!k.href&&!k.to&&(q.role=`button`),c&&(q[`aria-disabled`]=c));let J=te(t,A),Y={...n,centerRipple:i,component:s,disabled:c,disableRipple:l,disableTouchRipple:u,focusRipple:d,tabIndex:E,focusVisible:M},X=ye(Y);return(0,$.jsxs)(be,{as:K,className:g(X.root,o),ownerState:Y,onBlur:V,onClick:_,onContextMenu:I,onFocus:H,onKeyDown:W,onKeyUp:G,onMouseDown:F,onMouseLeave:R,onMouseUp:L,onDragLeave:ue,onTouchEnd:de,onTouchMove:B,onTouchStart:z,ref:J,tabIndex:c?-1:E,type:O,...q,...k,children:[a,P?(0,$.jsx)(me,{ref:ce,center:i,...D}):null]})})})))()}export{Se as n,xe as t};