/* Microsoft Fluent UI Web Components. See fluent-ui.NOTICES.txt. */
(()=>{var T=Object.freeze({prefix:"fluent",shadowRootMode:"open",registry:globalThis.customElements});var Me={submit:"submit",reset:"reset",button:"button"};var oo=`${T.prefix}-button`;var ie=class{constructor(e,r,o=!1){this.evaluate=e,this.policy=r,this.isVolatile=o}};var F;(function(t){t[t.needsArrayObservation=1101]="needsArrayObservation",t[t.onlySetDOMPolicyOnce=1201]="onlySetDOMPolicyOnce",t[t.bindingInnerHTMLRequiresTrustedTypes=1202]="bindingInnerHTMLRequiresTrustedTypes",t[t.twoWayBindingRequiresObservables=1203]="twoWayBindingRequiresObservables",t[t.hostBindingWithoutHost=1204]="hostBindingWithoutHost",t[t.unsupportedBindingBehavior=1205]="unsupportedBindingBehavior",t[t.directCallToHTMLTagNotAllowed=1206]="directCallToHTMLTagNotAllowed",t[t.onlySetTemplatePolicyOnce=1207]="onlySetTemplatePolicyOnce",t[t.cannotSetTemplatePolicyAfterCompilation=1208]="cannotSetTemplatePolicyAfterCompilation",t[t.blockedByDOMPolicy=1209]="blockedByDOMPolicy",t[t.invalidHydrationAttributeMarker=1210]="invalidHydrationAttributeMarker",t[t.duplicateRenderInstruction=1211]="duplicateRenderInstruction",t[t.missingElementDefinition=1401]="missingElementDefinition",t[t.noRegistrationForContext=1501]="noRegistrationForContext",t[t.noFactoryForResolver=1502]="noFactoryForResolver",t[t.invalidResolverStrategy=1503]="invalidResolverStrategy",t[t.cannotAutoregisterDependency=1504]="cannotAutoregisterDependency",t[t.cannotResolveKey=1505]="cannotResolveKey",t[t.cannotConstructNativeFunction=1506]="cannotConstructNativeFunction",t[t.cannotJITRegisterNonConstructor=1507]="cannotJITRegisterNonConstructor",t[t.cannotJITRegisterIntrinsic=1508]="cannotJITRegisterIntrinsic",t[t.cannotJITRegisterInterface=1509]="cannotJITRegisterInterface",t[t.invalidResolver=1510]="invalidResolver",t[t.invalidKey=1511]="invalidKey",t[t.noDefaultResolver=1512]="noDefaultResolver",t[t.cyclicDependency=1513]="cyclicDependency",t[t.connectUpdateRequiresController=1514]="connectUpdateRequiresController"})(F||(F={}));var G=t=>typeof t=="function",I=t=>typeof t=="string",no=()=>{};var ci=Object.create(null),w={warn(t,e){},error(t,e){return new Error(`Error ${t}`)},addMessages(t){Object.assign(ci,t)}};var ao=Object.freeze([]);function Se(){let t=new Map;return Object.freeze({register(e){return t.has(e.type)?!1:(t.set(e.type,e),!0)},getByType(e){return t.get(e)},getForInstance(e){if(e!=null)return t.get(e.constructor)}})}function mt(){let t=new WeakMap;return function(e){let r=t.get(e);if(r===void 0){let o=Reflect.getPrototypeOf(e);for(;r===void 0&&o!==null;)r=t.get(o),o=Reflect.getPrototypeOf(o);r=r===void 0?[]:r.slice(0),t.set(e,r)}return r}}function D(t){t.prototype.toJSON=no}var vt=class extends ie{createObserver(){return this}bind(e){return this.evaluate(e.source,e.context)}};D(vt);function bt(t,e){return new vt(t,e)}var Be=class{constructor(e,r){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.subject=e,this.sub1=r}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){let r=this.spillover;if(r===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else r.indexOf(e)===-1&&r.push(e)}unsubscribe(e){let r=this.spillover;if(r===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}notify(e){let r=this.spillover,o=this.subject;if(r===void 0){let n=this.sub1,a=this.sub2;n!==void 0&&n.handleChange(o,e),a!==void 0&&a.handleChange(o,e)}else for(let n=0,a=r.length;n<a;++n)r[n].handleChange(o,e)}},ye=class{constructor(e){this.subscribers={},this.subjectSubscribers=null,this.subject=e}notify(e){var r,o;(r=this.subscribers[e])===null||r===void 0||r.notify(e),(o=this.subjectSubscribers)===null||o===void 0||o.notify(e)}subscribe(e,r){var o,n;let a;r?a=(o=this.subscribers[r])!==null&&o!==void 0?o:this.subscribers[r]=new Be(this.subject):a=(n=this.subjectSubscribers)!==null&&n!==void 0?n:this.subjectSubscribers=new Be(this.subject),a.subscribe(e)}unsubscribe(e,r){var o,n;r?(o=this.subscribers[r])===null||o===void 0||o.unsubscribe(e):(n=this.subjectSubscribers)===null||n===void 0||n.unsubscribe(e)}};var X=[],cr=[],li=globalThis.requestAnimationFrame,dr=!0;function di(){if(cr.length)throw cr.shift()}function ui(t){try{t.call()}catch(e){if(dr)cr.push(e),setTimeout(di,0);else throw X.length=0,e}}function lr(){let e=0;for(;e<X.length;)if(ui(X[e]),e++,e>1024){for(let r=0,o=X.length-e;r<o;r++)X[r]=X[r+e];X.length-=e,e=0}X.length=0}function io(t){X.push(t),X.length<2&&(dr?li(lr):lr())}var Z=Object.freeze({enqueue:io,next:()=>new Promise(io),process:lr,setMode:t=>dr=t});var se=Object.freeze({unknown:void 0,coupled:1}),f=(()=>{let t=Z.enqueue,e=/(:|&&|\|\||if|\?\.)/,r=new WeakMap,o,n=u=>{throw w.error(F.needsArrayObservation)};function a(u){var c;let g=(c=u.$fastController)!==null&&c!==void 0?c:r.get(u);return g===void 0&&(Array.isArray(u)?g=n(u):r.set(u,g=new ye(u))),g}let s=mt();class l{constructor(c){this.name=c,this.field=`_${c}`,this.callback=`${c}Changed`}getValue(c){return o!==void 0&&o.watch(c,this.name),c[this.field]}setValue(c,g){let v=this.field,x=c[v];if(x!==g){c[v]=g;let N=c[this.callback];G(N)&&N.call(c,x,g),a(c).notify(this.name)}}}class d extends Be{constructor(c,g,v=!1){super(c,g),this.expression=c,this.isVolatileBinding=v,this.needsRefresh=!0,this.needsQueue=!0,this.isAsync=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}setMode(c){this.isAsync=this.needsQueue=c}bind(c){let g=this.observe(c.source,c.context);return!c.isBound&&this.requiresUnbind(c)&&c.onUnbind(this),g}requiresUnbind(c){return c.sourceLifetime!==se.coupled||this.first!==this.last||this.first.propertySource!==c.source}unbind(c){this.dispose()}observe(c,g){this.needsRefresh&&this.last!==null&&this.dispose();let v=o;o=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;let x;try{x=this.expression(c,g)}finally{o=v}return x}disconnect(){this.dispose()}dispose(){if(this.last!==null){let c=this.first;for(;c!==void 0;)c.notifier.unsubscribe(this,c.propertyName),c=c.next;this.last=null,this.needsRefresh=this.needsQueue=this.isAsync}}watch(c,g){let v=this.last,x=a(c),N=v===null?this.first:{};if(N.propertySource=c,N.propertyName=g,N.notifier=x,x.subscribe(this,g),v!==null){if(!this.needsRefresh){let J;o=void 0,J=v.propertySource[v.propertyName],o=this,c===J&&(this.needsRefresh=!0)}v.next=N}this.last=N}handleChange(){this.needsQueue?(this.needsQueue=!1,t(this)):this.isAsync||this.call()}call(){this.last!==null&&(this.needsQueue=this.isAsync,this.notify(this))}*records(){let c=this.first;for(;c!==void 0;)yield c,c=c.next}}return D(d),Object.freeze({setArrayObserverFactory(u){n=u},getNotifier:a,track(u,c){o&&o.watch(u,c)},trackVolatile(){o&&(o.needsRefresh=!0)},notify(u,c){a(u).notify(c)},defineProperty(u,c){I(c)&&(c=new l(c)),s(u).push(c),Reflect.defineProperty(u,c.name,{enumerable:!0,get(){return c.getValue(this)},set(g){c.setValue(this,g)}})},getAccessors:s,binding(u,c,g=this.isVolatileBinding(u)){return new d(u,c,g)},isVolatileBinding(u){return e.test(u.toString())}})})();function ee(t,e){f.defineProperty(t,e)}var so=(()=>{let t=null;return{get(){return t},set(e){t=e}}})(),te=Object.freeze({default:{index:0,length:0,get event(){return te.getEvent()},eventDetail(){return this.event.detail},eventTarget(){return this.event.target}},getEvent(){return so.get()},setEvent(t){so.set(t)}});var ur=class extends ie{createObserver(e){return f.binding(this.evaluate,e,this.isVolatile)}};function xt(t,e,r=f.isVolatileBinding(t)){return new ur(t,e,r)}var B=Object.freeze({none:0,attribute:1,booleanAttribute:2,property:3,content:4,tokenList:5,event:6});var pi=/^[\u0000-\u0020\u007F]+|[\u0000-\u0020\u007F]+$/g,hi=/[\u0000-\u0020\u007F]+/g,gi=/^(?:javascript|vbscript|data):/;function pr(t){return t.replace(pi,"")}function fi(t){try{return decodeURIComponent(t)}catch{return t}}function mi(t){let e=pr(t);for(let r=0;r<3;++r){let o=fi(e);if(o===e)break;e=pr(o)}return e=e.replace(hi,"").toLowerCase(),gi.test(e)}function vi(t){let e=pr(t);return mi(e)?"":e}function re(t,e,r,o){return(n,a,s,...l)=>{s!=null&&(s=vi(`${s}`)),o(n,a,s,...l)}}function p(t,e,r,o){throw w.error(F.blockedByDOMPolicy,{aspectName:r,tagName:t??"text"})}var bi={"a.href":re,"area.href":re,"embed.src":p,"form.action":re,"frame.src":re,"iframe.src":re,"iframe.srcdoc":p,"link.href":p,"object.data":p,"script.src":p,"script.text":p},xi={"button.formaction":re,"input.formaction":re,"object.codebase":p},ki={"button.formAction":re,"input.formAction":re,"object.codeBase":p,"script.innerText":p,"script.textContent":p,"style.innerText":p,"style.textContent":p};function Si(t,e,r){var o;let n=e===B.attribute?xi:e===B.property?ki:void 0;if(n){let a=`${t}.${r}`;return(o=n[a])!==null&&o!==void 0?o:bi[a]}}var Bi={onabort:p,onauxclick:p,onbeforeinput:p,onbeforematch:p,onblur:p,oncancel:p,oncanplay:p,oncanplaythrough:p,onchange:p,onclick:p,onclose:p,oncontextlost:p,oncontextmenu:p,oncontextrestored:p,oncopy:p,oncuechange:p,oncut:p,ondblclick:p,ondrag:p,ondragend:p,ondragenter:p,ondragleave:p,ondragover:p,ondragstart:p,ondrop:p,ondurationchange:p,onemptied:p,onended:p,onerror:p,onfocus:p,onformdata:p,oninput:p,oninvalid:p,onkeydown:p,onkeypress:p,onkeyup:p,onload:p,onloadeddata:p,onloadedmetadata:p,onloadstart:p,onmousedown:p,onmouseenter:p,onmouseleave:p,onmousemove:p,onmouseout:p,onmouseover:p,onmouseup:p,onpaste:p,onpause:p,onplay:p,onplaying:p,onprogress:p,onratechange:p,onreset:p,onresize:p,onscroll:p,onsecuritypolicyviolation:p,onseeked:p,onseeking:p,onselect:p,onslotchange:p,onstalled:p,onsubmit:p,onsuspend:p,ontimeupdate:p,ontoggle:p,onvolumechange:p,onwaiting:p,onwebkitanimationend:p,onwebkitanimationiteration:p,onwebkitanimationstart:p,onwebkittransitionend:p,onwheel:p};function yi(t,e){if(t===B.property&&e==="innerHTML")return p;if(t===B.attribute||t===B.property||t===B.event)return Bi[e]}function co(t,e,r,o){var n;let a=(n=Si((t??"").toLowerCase(),e,r))!==null&&n!==void 0?n:yi(e,r);return a?a(t,e,r,o):o}var lo=t=>t,Ni=globalThis.trustedTypes?globalThis.trustedTypes.createPolicy("fast-html",{createHTML:lo}):{createHTML:lo},uo=Object.freeze({createHTML(t){return Ni.createHTML(t)},protect:co}),hr=uo,oe=Object.freeze({get policy(){return hr},setPolicy(t){if(hr!==uo)throw w.error(F.onlySetDOMPolicyOnce);hr=t},setAttribute(t,e,r){r==null?t.removeAttribute(e):t.setAttribute(e,r)},setBooleanAttribute(t,e,r){r?t.setAttribute(e,""):t.removeAttribute(e)}});var gr="boolean",po="reflect",Ne=Object.freeze({locate:mt()}),go={toView(t){return t?"":null},fromView(t){return!!t}};function ho(t){if(t==null)return null;let e=t*1;return isNaN(e)?null:e}var fr={toView(t){let e=ho(t);return e&&e.toString()},fromView:ho},Re=class t{constructor(e,r,o=r.toLowerCase(),n=po,a){this.guards=new Set,this.Owner=e,this.name=r,this.attribute=o,this.mode=n,this.converter=a,this.fieldName=`_${r}`,this.callbackName=`${r}Changed`,this.hasCallback=this.callbackName in e.prototype,n===gr&&a===void 0&&(this.converter=go)}setValue(e,r){let o=e[this.fieldName],n=this.converter;n!==void 0&&(r=n.fromView(r)),o!==r&&(e[this.fieldName]=r,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](o,r),e.$fastController.notify(this.name))}getValue(e){return f.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,r){this.guards.has(e)||(this.guards.add(e),this.mode===gr?this.setValue(e,r!==null):this.setValue(e,r),this.guards.delete(e))}tryReflectToAttribute(e){let r=this.mode,o=this.guards;o.has(e)||r==="fromView"||Z.enqueue(()=>{o.add(e);let n=e[this.fieldName];switch(r){case po:{let a=this.converter;oe.setAttribute(e,this.attribute,a!==void 0?a.toView(n):n);break}case gr:oe.setBooleanAttribute(e,this.attribute,n);break}o.delete(e)})}static collect(e,...r){let o=[];r.push(Ne.locate(e));for(let n=0,a=r.length;n<a;++n){let s=r[n];if(s!==void 0)for(let l=0,d=s.length;l<d;++l){let u=s[l];I(u)?o.push(new t(e,u)):o.push(new t(e,u.property,u.attribute,u.mode,u.converter))}}return o}};function y(t,e){let r;function o(n,a){arguments.length>1&&(r.property=a),Ne.locate(n.constructor).push(r)}if(arguments.length>1){r={},o(t,e);return}return r=t===void 0?{}:t,o}var mr;function fo(t){return t.reduce((e,r)=>(r instanceof E?e.push(...fo(r.styles)):e.push(r),e),[])}var E=class t{get strategy(){return this._strategy===null&&(mr||t.setDefaultStrategy(t.supportsAdoptedStyleSheets?Pi():wi()),this.withStrategy(mr)),this._strategy}constructor(e){this.styles=e,this.targets=new WeakSet,this._strategy=null}addStylesTo(e){this.strategy.addStylesTo(e),this.targets.add(e)}removeStylesFrom(e){this.strategy.removeStylesFrom(e),this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withStrategy(e){return this._strategy=new e(fo(this.styles)),this}static setDefaultStrategy(e){mr=e}static normalize(e){return e===void 0?void 0:Array.isArray(e)?new t(e):e instanceof t?e:new t([e])}};E.supportsAdoptedStyleSheets=Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype;function Pi(){let t=new Map;return class{constructor(r){this.sheets=r.map(o=>{if(o instanceof CSSStyleSheet)return o;let n=t.get(o);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(o),t.set(o,n)),n})}addStylesTo(r){let o=r;o.adoptedStyleSheets=[...o.adoptedStyleSheets,...this.sheets]}removeStylesFrom(r){let o=r;o.adoptedStyleSheets=o.adoptedStyleSheets.filter(n=>this.sheets.indexOf(n)===-1)}}}var Fi=0;function wi(){return class{constructor(e){this.styles=e,this.styleClass=`fast-${++Fi}`}addStylesTo(e){let r=e===document?document.body:e;for(let o=0;o<this.styles.length;o++){let n=document.createElement("style");n.innerHTML=this.styles[o],n.className=this.styleClass,r.append(n)}}removeStylesFrom(e){let r=e===document?document.body:e,o=r.querySelectorAll(`.${this.styleClass}`);for(let n=0,a=o.length;n<a;++n)r.removeChild(o[n])}}}var vr={define(t,e,r,o,n){o.define(t,e,r)}};var Ai={},mo=new WeakMap,br=Se(),kt=new WeakMap,vo=new WeakMap,Pe=Object.freeze({register(t){if(!br.register(t))return!1;let e=xo(t.registry);return Object.prototype.hasOwnProperty.call(e,t.name)||f.defineProperty(e,t.name),e[t.name]=t.type,!0},getByType:br.getByType,getForInstance:br.getForInstance,whenRegistered:Ti});function xo(t=customElements){if(t===customElements)return Ai;let e=mo.get(t);return e||(e={},mo.set(t,e)),e}function bo(t){return t===void 0?void 0:Pe.getByType(t)}function Ti(t,e=customElements){let r=xo(e);Object.prototype.hasOwnProperty.call(r,t)||f.defineProperty(r,t);let o=bo(r[t]);return o!==void 0?Promise.resolve(o):new Promise(n=>{let a=f.getNotifier(r),s={handleChange:()=>{let l=bo(r[t]);l!==void 0&&(a.unsubscribe(s,t),n(l))}};a.subscribe(s,t)})}function ko(t,e){if(vo.has(e))return!1;let r=kt.get(t),o=r===void 0;r===void 0&&(r=new Set,kt.set(t,r));let n=new WeakRef(e);return r.add(n),vo.set(e,n),o}function So(t,e){let r=kt.get(t);if(r!==void 0){kt.delete(t);for(let o of r){let n=o.deref();n!==void 0&&e(n)}}}var Bo={mode:"open"},yo={},No=new Set,Bt=new WeakMap,St=new WeakMap,pe=new WeakMap,Po=new WeakMap,Ci=new WeakMap;function Hi(t){return G(t)}function $i(t){return typeof t?.then=="function"}function Fo(t,e){if(St.delete(t),t.template===void 0&&e!==void 0&&(t.template=e),t.template!==void 0)return pe.delete(t),Bt.delete(t),t.template}function xr(t,e=t.registry,r){if(!r?.length)return;let o=t,n=Po.get(o);if(!n?.has(e)){n===void 0&&(n=new WeakSet,Po.set(o,n)),n.add(e);for(let a of r)a(t)}}function yt(t){var e;return(e=Ci.get(t))!==null&&e!==void 0?e:null}function kr(t){if(t.template!==void 0)return pe.delete(t),t.template;let e=St.get(t);if(e)return e;let r=Bt.get(t);if(!r)return;pe.delete(t);let o;try{o=r(t)}catch(n){throw pe.set(t,n),n}if($i(o)){let n=Promise.resolve(o).then(a=>Fo(t,a)).catch(a=>{throw St.delete(t),pe.set(t,a),a});return St.set(t,n),n}return Fo(t,o)}function Ii(t,e){let r=t;if(e===void 0){pe.delete(r);return}pe.set(r,e)}var _=class t{get isDefined(){return this.platformDefined}constructor(e,r=e.definition){var o;this.platformDefined=!1,I(r)&&(r={name:r}),this.type=e,this.name=r.name,this.registry=(o=r.registry)!==null&&o!==void 0?o:customElements,Hi(r.template)?Bt.set(this,r.template):this.template=r.template;let n=e.prototype,a=Re.collect(e,r.attributes),s=new Array(a.length),l={},d={};for(let u=0,c=a.length;u<c;++u){let g=a[u];s[u]=g.attribute,l[g.name]=g,d[g.attribute]=g,f.defineProperty(n,g)}Reflect.defineProperty(e,"observedAttributes",{value:s,enumerable:!0}),this.attributes=a,this.propertyLookup=l,this.attributeLookup=d,this.shadowOptions=r.shadowOptions===void 0?Bo:r.shadowOptions===null?void 0:Object.assign(Object.assign({},Bo),r.shadowOptions),this.elementOptions=r.elementOptions===void 0?yo:Object.assign(Object.assign({},yo),r.elementOptions),this.styles=E.normalize(r.styles),this.schema=r.schema,Pe.register(this)}define(e=this.registry,r){let o=this.type;if(!e.get(this.name)){if(xr(this,e,r),this.template===void 0&&Bt.has(this))return Promise.resolve().then(()=>kr(this)).then(a=>{if(a!==void 0&&!e.get(this.name)){let s=this.platformDefined;this.platformDefined=!0,vr.define(this.name,o,this.elementOptions,e,s)}}).catch(a=>{Ii(this,a),f.notify(this,"template")}),this;let n=this.platformDefined;this.platformDefined=!0,vr.define(this.name,o,this.elementOptions,e,n)}return this}static compose(e,r){let o=No.has(e)||Pe.getByType(e)?new t(class extends e{},r):new t(e,r);return Promise.resolve(o)}static registerBaseType(e){No.add(e)}};_.getByType=Pe.getByType;_.getForInstance=Pe.getForInstance;f.defineProperty(_.prototype,"template");var Li={bubbles:!0,composed:!0,cancelable:!0},Sr="isConnected",To=new WeakMap,Br=Symbol("fast-late-attribute-observer");function Nt(t){var e,r;return(r=(e=t.shadowRoot)!==null&&e!==void 0?e:To.get(t))!==null&&r!==void 0?r:null}var wo,M;(function(t){t[t.connecting=0]="connecting",t[t.connected=1]="connected",t[t.disconnecting=2]="disconnecting",t[t.disconnected=3]="disconnected"})(M||(M={}));var ce=class t{get isConnected(){return f.track(this,Sr),this.stage===M.connected}get context(){var e,r;return(r=(e=this.view)===null||e===void 0?void 0:e.context)!==null&&r!==void 0?r:te.default}get isBound(){var e,r;return(r=(e=this.view)===null||e===void 0?void 0:e.isBound)!==null&&r!==void 0?r:!1}get sourceLifetime(){var e;return(e=this.view)===null||e===void 0?void 0:e.sourceLifetime}get template(){var e;if(this._template===null){let r=this.definition;this.source.resolveTemplate?this._template=this.source.resolveTemplate():r.template&&(this._template=(e=r.template)!==null&&e!==void 0?e:null)}return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get shadowOptions(){return this._shadowRootOptions}set shadowOptions(e){if(this._shadowRootOptions===void 0&&e!==void 0){this._shadowRootOptions=e;let r=this.source.shadowRoot;r?this.hasExistingShadowRoot=!0:(r=this.source.attachShadow(e),e.mode==="closed"&&To.set(this.source,r))}}get mainStyles(){var e;if(this._mainStyles===null){let r=this.definition;this.source.resolveStyles?this._mainStyles=this.source.resolveStyles():r.styles&&(this._mainStyles=(e=r.styles)!==null&&e!==void 0?e:null)}return this._mainStyles}set mainStyles(e){this._mainStyles!==e&&(this._mainStyles!==null&&this.removeStyles(this._mainStyles),this._mainStyles=e,this.needsInitialization||this.addStyles(e))}constructor(e,r){this.boundObservables=null,this.needsInitialization=!0,this.hasExistingShadowRoot=!1,this.isPrerendered=new Promise(a=>{this._resolvePrerendered=a}),this.isHydrated=new Promise(a=>{this._resolveHydrated=a}),this._template=null,this.stage=M.disconnected,this.guardBehaviorConnection=!1,this.behaviors=null,this.behaviorsConnected=!1,this._mainStyles=null,this.$fastController=this,this.view=null,this._notifier=new ye(e),this.source=e,this.definition=r,this.shadowOptions=r.shadowOptions;let o=Reflect.getPrototypeOf(e),n=o===null?[]:f.getAccessors(o);if(n.length>0){let a=this.boundObservables=Object.create(null);for(let s=0,l=n.length;s<l;++s){let d=n[s].name,u=e[d];u!==void 0&&(delete e[d],a[d]=u)}Object.keys(a).length===0&&(this.boundObservables=null)}this.captureBoundObservables()}get subject(){return this._notifier.subject}notify(e){this._notifier.notify(e)}subscribe(e,r){this._notifier.subscribe(e,r)}unsubscribe(e,r){this._notifier.unsubscribe(e,r)}onUnbind(e){var r;(r=this.view)===null||r===void 0||r.onUnbind(e)}addBehavior(e){var r,o;let n=(r=this.behaviors)!==null&&r!==void 0?r:this.behaviors=new Map,a=(o=n.get(e))!==null&&o!==void 0?o:0;a===0?(n.set(e,1),e.addedCallback&&e.addedCallback(this),e.connectedCallback&&!this.guardBehaviorConnection&&(this.stage===M.connected||this.stage===M.connecting)&&e.connectedCallback(this)):n.set(e,a+1)}removeBehavior(e,r=!1){let o=this.behaviors;if(o===null)return;let n=o.get(e);n!==void 0&&(n===1||r?(o.delete(e),e.disconnectedCallback&&this.stage!==M.disconnected&&e.disconnectedCallback(this),e.removedCallback&&e.removedCallback(this)):o.set(e,n-1))}addStyles(e){var r;if(!e)return;let o=this.source;e instanceof HTMLElement?((r=Nt(o))!==null&&r!==void 0?r:this.source).append(e):e.isAttachedTo(o)||e.addStylesTo(o)}removeStyles(e){var r;if(!e)return;let o=this.source;e instanceof HTMLElement?((r=Nt(o))!==null&&r!==void 0?r:o).removeChild(e):e.isAttachedTo(o)&&e.removeStylesFrom(o)}connect(){this.stage===M.disconnected&&(this.stage=M.connecting,this.captureBoundObservables(),this.syncLateAttributes(),this.observeLateAttributes(),this.bindObservables(),this.connectBehaviors(),this.needsInitialization?(this.renderTemplate(this.template),this.addStyles(this.mainStyles),this.needsInitialization=!1):this.view!==null&&this.view.bind(this.source),this.stage=M.connected,f.notify(this,Sr))}bindObservables(){if(this.boundObservables!==null){let e=this.source,r=this.boundObservables,o=Object.keys(r);for(let n=0,a=o.length;n<a;++n){let s=o[n];e[s]=r[s]}this.boundObservables=null}}captureBoundObservables(){let e=this.source,r=Object.getOwnPropertyNames(e),o=a=>{let s=Reflect.getPrototypeOf(e);for(;s!==null;){let l=Reflect.getOwnPropertyDescriptor(s,a);if(l?.get||l?.set)return!0;s=Reflect.getPrototypeOf(s)}return!1},n=this.boundObservables;for(let a=0,s=r.length;a<s;++a){let d=r[a];if(!o(d))continue;let u=e[d];if(u===void 0){delete e[d];continue}delete e[d],(n??(n=this.boundObservables=Object.create(null)))[d]=u}}syncLateAttributes(){let e=yt(this.definition);if(e!==null)for(let r of Object.keys(e))this.source.hasAttribute(r)&&this.onAttributeChangedCallback(r,null,this.source.getAttribute(r))}observeLateAttributes(){let e=yt(this.definition);if(e===null)return;let r=this.source;r[Br]===void 0&&(r[Br]=new MutationObserver(o=>{let n=r.$fastController,a=yt(n.definition);if(a!==null)for(let s=0,l=o.length;s<l;++s){let d=o[s].attributeName;d===null||a[d]===void 0||n.onAttributeChangedCallback(d,null,r.getAttribute(d))}}),r[Br].observe(r,{attributes:!0,attributeFilter:Object.keys(e)}))}connectBehaviors(){if(this.behaviorsConnected===!1){let e=this.behaviors;if(e!==null){this.guardBehaviorConnection=!0;for(let r of e.keys())r.connectedCallback&&r.connectedCallback(this);this.guardBehaviorConnection=!1}this.behaviorsConnected=!0}}disconnectBehaviors(){if(this.behaviorsConnected===!0){let e=this.behaviors;if(e!==null)for(let r of e.keys())r.disconnectedCallback&&r.disconnectedCallback(this);this.behaviorsConnected=!1}}disconnect(){this.stage===M.connected&&(this.stage=M.disconnecting,f.notify(this,Sr),this.view!==null&&this.view.unbind(),this.disconnectBehaviors(),this.stage=M.disconnected)}onAttributeChangedCallback(e,r,o){let n=this.definition.attributeLookup[e];n!==void 0&&n.onAttributeChangedCallback(this.source,o)}emit(e,r,o){return this.stage===M.connected?this.source.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:r},Li),o))):!1}renderTemplate(e){var r;let o=this.source,n=(r=Nt(o))!==null&&r!==void 0?r:o;if(this.view!==null)this.view.dispose(),this.view=null;else if((!this.needsInitialization||this.hasExistingShadowRoot)&&(!this.hasExistingShadowRoot||!this.needsInitialization))for(let a=n.firstChild;a!==null;a=n.firstChild)n.removeChild(a);if(e){let a=this.hasExistingShadowRoot&&this.needsInitialization,s=!1;a&&t.hydrationHook&&(s=t.hydrationHook(this,e,o,n)),s||this.renderClientSide(e,o,n),this._resolvePrerendered(a),this._resolveHydrated(s)}else this.needsInitialization&&(this._resolvePrerendered(!1),this._resolveHydrated(!1))}renderClientSide(e,r,o){if(this.hasExistingShadowRoot){for(let n=o.firstChild;n!==null;n=o.firstChild)o.removeChild(n);this.hasExistingShadowRoot=!1}this.view=e.render(r,o,r),this.view.sourceLifetime=se.coupled}static forCustomElement(e,r=!1){let o=e.$fastController;if(o!==void 0&&!r)return o;let n=_.getForInstance(e);if(n===void 0)throw w.error(F.missingElementDefinition);if(n.template===void 0&&ko(n,e)){let a=f.getNotifier(n),s={handleChange:()=>{a.unsubscribe(s,"template"),So(n,l=>{let d=l;t.forCustomElement(d,!0),d.isConnected&&d.$fastController.connect()})}};a.subscribe(s,"template")}return e.$fastController=new wo(e,n)}static setStrategy(e){wo=e}static installHydrationHook(e){t.hydrationHook=e}};ce.hydrationHook=null;D(ce);ce.setStrategy(ce);function Pt(t){var e;return"adoptedStyleSheets"in t?t:(e=Nt(t))!==null&&e!==void 0?e:t.getRootNode()}var Ft=class t{constructor(e){let r=t.styleSheetCache;this.sheets=e.map(o=>{if(o instanceof CSSStyleSheet)return o;let n=r.get(o);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(o),r.set(o,n)),n})}addStylesTo(e){Co(Pt(e),this.sheets)}removeStylesFrom(e){Ho(Pt(e),this.sheets)}};Ft.styleSheetCache=new Map;var Oi=0,Di=()=>`fast-${++Oi}`;function Ao(t){return t===document?document.body:t}var yr=class{constructor(e){this.styles=e,this.styleClass=Di()}addStylesTo(e){e=Ao(Pt(e));let r=this.styles,o=this.styleClass;for(let n=0;n<r.length;n++){let a=document.createElement("style");a.innerHTML=r[n],a.className=o,e.append(a)}}removeStylesFrom(e){e=Ao(Pt(e));let r=e.querySelectorAll(`.${this.styleClass}`);for(let o=0,n=r.length;o<n;++o)e.removeChild(r[o])}},Co=(t,e)=>{t.adoptedStyleSheets=[...t.adoptedStyleSheets,...e]},Ho=(t,e)=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(r=>e.indexOf(r)===-1)};if(E.supportsAdoptedStyleSheets){try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),Co=(t,e)=>{t.adoptedStyleSheets.push(...e)},Ho=(t,e)=>{for(let r of e){let o=t.adoptedStyleSheets.indexOf(r);o!==-1&&t.adoptedStyleSheets.splice(o,1)}}}catch{}E.setDefaultStrategy(Ft)}else E.setDefaultStrategy(yr);function $o(t){let e=class extends t{constructor(){super(),ce.forCustomElement(this)}$emit(r,o,n){return this.$fastController.emit(r,o,n)}connectedCallback(){this.$fastController.connect()}disconnectedCallback(){this.$fastController.disconnect()}attributeChangedCallback(r,o,n){this.$fastController.onAttributeChangedCallback(r,o,n)}};return _.registerBaseType(e),e}function Ei(t){return typeof t?.then=="function"}function Mi(t,e,r){return Array.isArray(e)&&(r=e,e=void 0),(G(t)?_.compose(t,e):_.compose(this,t)).then(n=>{xr(n,n.registry,r);let a=kr(n);return Ei(a)?a.then(()=>n.define().type):n.define().type})}function Ri(t){return $o(t)}var ne=Object.assign($o(HTMLElement),{from:Ri,define:Mi});var Nr=Se(),Pr=Object.freeze({getForInstance:Nr.getForInstance,getByType:Nr.getByType,define(t){return Nr.register({type:t}),t}});function Io(t,e){let r=[],o="";for(let n=0,a=t.length-1;n<a;++n){o+=t[n];let s=e[n];Pr.getForInstance(s)!==void 0&&(s=s.createCSS()),s instanceof E||s instanceof CSSStyleSheet?(o.trim()!==""&&(r.push(o),o=""),r.push(s)):o+=s}return o+=t[t.length-1],o.trim()!==""&&r.push(o),r}var z=((t,...e)=>new E(Io(t,e))),wt=class{constructor(e){this.value=e.length===0?"":e.length===1?e[0]:new E(e)}createCSS(){return this.value}};Pr.define(wt);z.partial=(t,...e)=>new wt(Io(t,e));var Fr=`fast-${Math.random().toString(36).substring(2,8)}`,At=`${Fr}{`,_e=`}${Fr}`,_i=_e.length,zi=0,ze=()=>`${Fr}-${++zi}`,Tt=Object.freeze({interpolation:t=>`${At}${t}${_e}`,attribute:t=>`${ze()}="${At}${t}${_e}"`,comment:t=>`<!--${At}${t}${_e}-->`}),je=Object.freeze({parse(t,e){let r=t.split(At);if(r.length===1)return null;let o=[];for(let n=0,a=r.length;n<a;++n){let s=r[n],l=s.indexOf(_e),d;if(l===-1)d=s;else{let u=s.substring(0,l);o.push(e[u]),d=s.substring(l+_i)}d!==""&&o.push(d)}return o}});var wr=Se(),L=Object.freeze({getForInstance:wr.getForInstance,getByType:wr.getByType,define(t,e){return e=e||{},e.type=t,wr.register(e),t},assignAspect(t,e){if(!e){t.aspectType=B.content;return}switch(t.sourceAspect=e,e[0]){case":":t.targetAspect=e.substring(1),t.aspectType=t.targetAspect==="classList"?B.tokenList:B.property;break;case"?":t.targetAspect=e.substring(1),t.aspectType=B.booleanAttribute;break;case"@":t.targetAspect=e.substring(1),t.aspectType=B.event;break;default:t.targetAspect=e,t.aspectType=B.attribute;break}}});var he=class{constructor(e){this.options=e}createHTML(e){return Tt.attribute(e(this))}createBehavior(){return this}};D(he);var ji=t=>t.nodeType===1,Ar=t=>t?e=>e.nodeType===1&&e.matches(t):ji,Ve=class extends he{get id(){return this._id}set id(e){this._id=e,this._controllerProperty=`${e}-c`}bind(e){let r=e.targets[this.targetNodeId];r[this._controllerProperty]=e,this.updateTarget(e.source,this.computeNodes(r)),this.observe(r),e.onUnbind(this)}unbind(e){let r=e.targets[this.targetNodeId];this.updateTarget(e.source,ao),this.disconnect(r),r[this._controllerProperty]=null}getSource(e){return e[this._controllerProperty].source}updateTarget(e,r){e[this.options.property]=r}computeNodes(e){let r=this.getNodes(e);return"filter"in this.options&&(r=r.filter(this.options.filter)),r}};var Vi=Symbol(),Do=new WeakMap;function Wi(t){let e=Object.freeze(Object.assign(Object.assign({},t),{[Vi]:!0}));return Do.set(e,e),e}function Lo(t){return t.nodeType===Node.COMMENT_NODE}function Oo(t){let e=t.getAttribute("data-fe");if(e===null)return null;let r=e.trim();if(!/^\d+$/.test(r))throw w.error(F.invalidHydrationAttributeMarker,{value:e});let o=parseInt(r,10);if(o<1)throw w.error(F.invalidHydrationAttributeMarker,{value:e});return o}var Fe=Wi({attributeMarkerName:"data-fe",contentBindingStartMarker(){return"fe:b"},contentBindingEndMarker(){return"fe:/b"},repeatStartMarker(){return"fe:r"},repeatEndMarker(){return"fe:/r"},elementBoundaryStartMarker(){return"fe:e"},elementBoundaryEndMarker(){return"fe:/e"},parseAttributeBindingCount:Oo,resolveAttributeBindings(t,e,r){let o=Oo(t);return o!==null?{factoryIndices:Array.from({length:o},(a,s)=>e+s),nextFactoryPointer:e+o,cleanup:()=>t.removeAttribute("data-fe")}:null},resolveContentBinding(t,e,r){return t==="fe:b"?{factoryIndices:[e],nextFactoryPointer:e+1}:null},isContentBindingStartMarker(t){return t==="fe:b"},isContentBindingEndMarker(t){return t==="fe:/b"},isRepeatViewStartMarker(t){return t==="fe:r"},isRepeatViewEndMarker(t){return t==="fe:/r"},isElementBoundaryStartMarker(t){return Lo(t)&&t.data==="fe:e"},isElementBoundaryEndMarker(t){return Lo(t)&&t.data==="fe:/e"}}),Gi=Do.get(Fe);function Eo(){return Gi}var We=Symbol.for("fe-hydration");function Ct(t){return t[We]===We}var Mo="unknown",Ro="content following `<!--fe:b-->` content binding marker",_o="matching `<!--fe:/b-->` content binding close marker",zo="matching `<!--fe:/e-->` element boundary close marker";function jo(t,e){let r=e?`: ${e}`:"";return`Hydration mismatch in <${t}>${r}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`}function Tr(t){return`no more attribute bindings (template defines ${t})`}function Vo(t){return`no more content bindings (template defines ${t})`}function Wo(t,e){let r=(t??Mo).toLowerCase();return jo(r,e)}var Xi={formatBindingMismatch(t,e,r,o){return{message:Wo(o,void 0)}},formatStructuralError(t,e,r){return{message:Wo(e,r)}}},Ui=Xi;function Ht(){return Ui}function $t(t){var e;return t?(e=t.getRootNode().host)===null||e===void 0?void 0:e.nodeName:void 0}var Cr,Hr,ul=(Cr=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(customElements),"define"))===null||Cr===void 0?void 0:Cr.value,pl=(Hr=Object.getOwnPropertyDescriptor(Array.prototype,Symbol.iterator))===null||Hr===void 0?void 0:Hr.value,qi=new WeakMap;function Go(t){return qi.get(Object.getPrototypeOf(t))===!0}function It(t){return t.nodeType===8}function Ki(t){return t.nodeType===3}function Uo(t){return It(t)||Ki(t)?t.data.length:t.childNodes.length}var qo=133;function $r(t,e){let r=document.createRange();return r.setStart(t,0),r.setEnd(e,Uo(e)),r}function Xo(t,e,r=t){let o=$r(t,e),n=o.startContainer===t?document.createTreeWalker(o.commonAncestorContainer,qo):null,a=e.contains(r),s=!1;n!==null&&(n.currentNode=r);function l(d){if(n===null||!s&&d&&n.currentNode.contains(e))return null;let u=n.currentNode,c=d?n.nextSibling():n.nextNode();return s||!a||e.contains(c)?(c===e&&(a=!0),c):(n.currentNode=u,null)}return[l,()=>{if(n!==null&&!s&&(o.startContainer!==t||o.endContainer!==e||o.endOffset!==Uo(e)||n.currentNode!==t&&n.currentNode!==e&&!o.intersectsNode(n.currentNode))){let d=n.currentNode;n=document.createTreeWalker(n.root,n.whatToShow,{acceptNode:u=>o.comparePoint(u,0)===0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),n.currentNode=d,s=!0}}]}function Ko(t,e){let r=t.parentNode;if(r===null||r!==e.parentNode||t!==e&&!(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)){let[s,l]=Xo(t,e);return[s,l,()=>{}]}let o=t,n=null;function a(s=!1){if(n!==null)return n[0](s);if(s&&o===e)return null;let l=o;do if(s){if(l===e)return null;l=l.nextSibling}else{let d=l;for(l=l.firstChild;l===null;){if(d===e)return null;if(l=d.nextSibling,d=d.parentNode,d===r||d===null)break}}while(l!==null&&!(qo&1<<l.nodeType-1));return l!==null&&(o=l),l}return[a,()=>n?.[1](),()=>{n??(n=Xo(t,e,o))}]}var Ge=class extends Error{constructor(e,r,o,n,a){super(e),this.factories=r,this.node=o,this.expected=n,this.received=a}},Yo=Element.prototype.removeAttribute,Jo=Element.prototype.getAttribute,Yi=Element.prototype.hasAttribute;function Zo(t,e,r){let o=t;for(;o!==null;){let n=Object.getOwnPropertyDescriptor(o,e);if(n!==void 0)return n.value===r;o=Object.getPrototypeOf(o)}return!1}function Qo(t,e){return e?Yi.call(t,"is")||!Zo(t,"removeAttribute",Yo):t.localName.includes("-")||t.hasAttribute("is")||"attributeChangedCallback"in t||t.removeAttribute!==Yo}function we(t,e,r){let o=Ht().formatStructuralError(t,$t(t),r);throw new Ge(o.message,e,t,o.expected,o.received)}function en(t,e,r){var o;let[n,a,s]=Ko(t,e),l={},d={},u=Eo(),c=u===Fe;u!==Fe&&s();let g=Zi(r),v=g,x=t;for(;x!==null;){switch(x.nodeType){case Node.ELEMENT_NODE:{let N=x,J=c&&N.localName.includes("-"),ft=J&&Go(N);if((J?!Zo(N,"getAttribute",Jo):N.getAttribute!==Jo)&&s(),c){let De=Fe.parseAttributeBindingCount(N);if(De!==null){De>4294967295&&Fe.resolveAttributeBindings(N,v,g);for(let Ee=0;Ee<De;Ee++){let ro=r[v++];ro||we(x,r,Tr(r.length)),Xe(ro,x,l)}Qo(N,ft)&&s(),N.removeAttribute("data-fe"),a()}break}let Q=u.resolveAttributeBindings(N,v,g);if(Q!==null){v=Q.nextFactoryPointer;for(let De of Q.factoryIndices){let Ee=r[De];Ee||we(x,r,Tr(r.length)),Xe(Ee,x,l)}Qo(N,!1)&&s(),(o=Q.cleanup)===null||o===void 0||o.call(Q),a()}break}case 8:{let N=x.data;if(c?N==="fe:e":u.isElementBoundaryStartMarker(x))x.data="",Qi(n,r,x,u,c);else{let J;if(c){if(N!=="fe:b")break;J=v++}else{let Q=u.resolveContentBinding(N,v,g);if(Q===null)break;v=Q.nextFactoryPointer,J=Q.factoryIndices[0]}let ft=r[J];ft||we(x,r,Vo(r.length)),Ji(x,n,ft,r,l,d,u,c)}break}}x=n()}return{targets:l,boundaries:d}}function Ji(t,e,r,o,n,a,s,l){let d=e(!0);t.data="",d===null&&we(t,o,Ro);let u=d,c=0;for(;d!==null;){if(It(d)){if(l?d.data==="fe:b":s.isContentBindingStartMarker(d.data))c++;else if(l?d.data==="fe:/b":s.isContentBindingEndMarker(d.data)){if(c===0)break;c--}}d=e(!0)}d===null&&we(t,o,_o),d.data="",d!==u&&d.previousSibling!==null&&(a[r.targetNodeId]={first:u,last:d.previousSibling}),Xe(r,d,n)}function Qi(t,e,r,o,n){let a=0,s=t(!0);for(;s!==null;){if(It(s)){if(n?s.data==="fe:e":o.isElementBoundaryStartMarker(s))s.data="",a++;else if((n?s.data==="fe:/e":o.isElementBoundaryEndMarker(s))&&(s.data="",a--===0))return}s=t(!0)}we(r,e,zo)}function Zi(t){let e=0;for(;e<t.length&&t[e].targetNodeId==="h";)e++;return e}function Xe(t,e,r){let o=t.targetNodeId;if(o===void 0)throw new Error("Factory could not be target to the node");r[o]=e}function Ae(t,e){let r=t.parentNode,o=t,n;for(;o!==e;){if(n=o.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);r.removeChild(o),o=n}r.removeChild(e)}var Ue=class{constructor(){this.index=0,this.length=0}get event(){return te.getEvent()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}eventDetail(){return this.event.detail}eventTarget(){return this.event.target}},ge=class extends Ue{constructor(e,r,o){super(),this.fragment=e,this.factories=r,this.targets=o,this.behaviors=null,this.unbindables=[],this.source=null,this.isBound=!1,this.sourceLifetime=se.unknown,this._skipAttrUpdates=!1,this.isPrerendered=Promise.resolve(!1),this.isHydrated=Promise.resolve(!1),this.context=this,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let r=this.lastChild;if(e.previousSibling===r)return;let o=e.parentNode,n=this.firstChild,a;for(;n!==r;)a=n.nextSibling,o.insertBefore(n,e),n=a;o.insertBefore(r,e)}}remove(){let e=this.fragment,r=this.lastChild,o=this.firstChild,n;for(;o!==r;)n=o.nextSibling,e.appendChild(o),o=n;e.appendChild(r)}dispose(){Ae(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}bind(e,r=this){if(this.source===e&&this.context===r)return;let o=this.behaviors;if(o===null){this.source=e,this.context=r,this.behaviors=o=new Array(this.factories.length);let n=this.factories;for(let a=0,s=n.length;a<s;++a){let l=n[a].createBehavior();l.bind(this),o[a]=l}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=r;for(let n=0,a=o.length;n<a;++n)o[n].bind(this)}this.isBound=!0}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}evaluateUnbindables(){let e=this.unbindables;for(let r=0,o=e.length;r<o;++r)e[r].unbind(this);e.length=0}static disposeContiguousBatch(e){if(e.length!==0){Ae(e[0].firstChild,e[e.length-1].lastChild);for(let r=0,o=e.length;r<o;++r)e[r].unbind()}}};D(ge);f.defineProperty(ge.prototype,"index");f.defineProperty(ge.prototype,"length");var tn,fe={unhydrated:"unhydrated",hydrating:"hydrating",hydrated:"hydrated"},Ir=class extends Error{constructor(e,r,o,n,a,s){super(e),this.factory=r,this.fragment=o,this.templateString=n,this.expected=a,this.received=s}},Lr=class extends Ue{get hydrationStage(){return this._hydrationStage}get targets(){return this._targets}get bindingViewBoundaries(){return this._bindingViewBoundaries}constructor(e,r,o,n){super(),this.firstChild=e,this.lastChild=r,this.sourceTemplate=o,this.hostBindingTarget=n,this[tn]=We,this.context=this,this.source=null,this.isBound=!1,this.sourceLifetime=se.unknown,this.unbindables=[],this.fragment=null,this.behaviors=null,this._hydrationStage=fe.unhydrated,this._bindingViewBoundaries={},this._targets={},this.factories=o.compile().factories}insertBefore(e){if(this.fragment!==null)if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let r=this.lastChild;if(e.previousSibling===r)return;let o=e.parentNode,n=this.firstChild,a;for(;n!==r;)a=n.nextSibling,o.insertBefore(n,e),n=a;o.insertBefore(r,e)}}appendTo(e){this.fragment!==null&&e.appendChild(this.fragment)}remove(){let e=this.fragment||(this.fragment=document.createDocumentFragment()),r=this.lastChild,o=this.firstChild,n;for(;o!==r;){if(n=o.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${r.getRootNode().host.nodeName}".`);e.appendChild(o),o=n}e.appendChild(r)}bind(e,r=this){if(this.source===e&&this.context===r)return;this.hydrationStage!==fe.hydrated&&(this._hydrationStage=fe.hydrating);let o=this.behaviors;if(o===null){this.source=e,this.context=r;try{let{targets:a,boundaries:s}=en(this.firstChild,this.lastChild,this.factories);this._targets=a,this._bindingViewBoundaries=s}catch(a){if(a instanceof Ge){let s=this.sourceTemplate.html;typeof s!="string"&&(s=s.innerHTML),a.templateString=s}throw a}this.behaviors=o=new Array(this.factories.length);let n=this.factories;for(let a=0,s=n.length;a<s;++a){let l=n[a];if(l.targetNodeId==="h"&&this.hostBindingTarget&&Xe(l,this.hostBindingTarget,this._targets),l.targetNodeId in this.targets){let d=l.createBehavior();d.bind(this),o[a]=d}else{let d=this.sourceTemplate.html;typeof d!="string"&&(d=d.innerHTML);let u=$r(this.firstChild,this.lastChild).cloneContents(),c=Ht().formatBindingMismatch(l,this.firstChild,this.lastChild,$t(this.firstChild));throw new Ir(c.message,l,u,d,c.expected,c.received)}}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=r;for(let n=0,a=o.length;n<a;++n)o[n].bind(this)}this.isBound=!0,this._hydrationStage=fe.hydrated}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}dispose(){Ae(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}evaluateUnbindables(){let e=this.unbindables;for(let r=0,o=e.length;r<o;++r)e[r].unbind(this);e.length=0}};tn=We;D(Lr);function es(t){return t.create!==void 0}function rn(t,e){if(t.nodeType!==8){t.textContent=e;return}let r=t.$fastText;r!==void 0&&(r.textContent=e),e===""?r?.remove():(r===void 0&&(t.$fastText=r=document.createTextNode(e)),r.parentNode!==t.parentNode&&t.parentNode.insertBefore(r,t))}function ts(t,e,r,o){if(r==null&&(r=""),es(r)){rn(t,"");let n=t.$fastView;if(n===void 0)if(Ct(o)&&Ct(r)&&o.bindingViewBoundaries[this.targetNodeId]!==void 0&&o.hydrationStage!==fe.hydrated){let a=o.bindingViewBoundaries[this.targetNodeId];n=r.hydrate(a.first,a.last)}else n=r.create();else t.$fastTemplate!==r&&(n.isComposed&&(n.remove(),n.unbind()),n=r.create());n.isComposed?n.needsBindOnly&&(n.needsBindOnly=!1,n.bind(o.source,o.context)):(n.isComposed=!0,n.bind(o.source,o.context),n.insertBefore(t),t.$fastView=n,t.$fastTemplate=r)}else{let n=t.$fastView;if(n!==void 0&&n.isComposed&&(n.isComposed=!1,n.remove(),n.needsBindOnly?n.needsBindOnly=!1:n.unbind()),n===void 0&&Ct(o)&&o.hydrationStage!==fe.hydrated){let a=o.bindingViewBoundaries[this.targetNodeId];a!==void 0&&(t.nodeType===8&&a.first===a.last&&a.first.nodeType===3?t.$fastText=a.first:Ae(a.first,a.last),delete o.bindingViewBoundaries[this.targetNodeId])}rn(t,r)}}function rs(t,e,r){var o;let n=`${this.id}-t`,a=(o=t[n])!==null&&o!==void 0?o:t[n]={v:0,cv:Object.create(null)},s=a.cv,l=a.v,d=t[e];if(r!=null&&r.length){let u=r.split(/\s+/);for(let c=0,g=u.length;c<g;++c){let v=u[c];v!==""&&(s[v]=l,d.add(v))}}if(a.v=l+1,l!==0){l-=1;for(let u in s)s[u]===l&&d.remove(u)}}var os={[B.attribute]:oe.setAttribute,[B.booleanAttribute]:oe.setBooleanAttribute,[B.property]:(t,e,r)=>t[e]=r,[B.content]:ts,[B.tokenList]:rs,[B.event]:()=>{}},j=class{constructor(e){this.updateTarget=null,this.aspectType=B.content,this.dataBinding=e}createHTML(e){return Tt.interpolation(e(this))}createBehavior(){var e;if(this.updateTarget===null){let r=os[this.aspectType],o=(e=this.dataBinding.policy)!==null&&e!==void 0?e:this.policy;if(!r)throw w.error(F.unsupportedBindingBehavior);this.data=`${this.id}-d`,this.updateTarget=o.protect(this.targetTagName,this.aspectType,this.targetAspect,r)}return this}bind(e){var r;let o=e.targets[this.targetNodeId];switch(this.aspectType){case B.event:o[this.data]=e,o.addEventListener(this.targetAspect,this,this.dataBinding.options);break;case B.content:e.onUnbind(this);default:{let n=(r=o[this.data])!==null&&r!==void 0?r:o[this.data]=this.dataBinding.createObserver(this,this);n.target=o,n.controller=e;let a=n.bind(e);if(e._skipAttrUpdates&&(this.aspectType===B.attribute||this.aspectType===B.booleanAttribute))break;this.updateTarget(o,this.targetAspect,a,e);break}}}unbind(e){let o=e.targets[this.targetNodeId].$fastView;o!==void 0&&o.isComposed&&(o.unbind(),o.needsBindOnly=!0)}handleEvent(e){let r=e.currentTarget[this.data];if(r.isBound){te.setEvent(e);let o=this.dataBinding.evaluate(r.source,r.context);te.setEvent(null),o!==!0&&e.preventDefault()}}handleChange(e,r){let o=r.controller;if(!o.isBound)return;let n=r.target;this.updateTarget(n,this.targetAspect,r.bind(o),o)}};L.define(j,{aspected:!0});var sn=(t,e)=>`${t}.${e}`,on={},U={index:0,node:null};function nn(t){t.startsWith("fast-")||w.warn(F.hostBindingWithoutHost,{name:t})}var ns=new Proxy(document.createElement("div"),{get(t,e){nn(e);let r=Reflect.get(t,e);return G(r)?r.bind(t):r},set(t,e,r){return nn(e),Reflect.set(t,e,r)}}),Or=class{constructor(e,r,o){this.fragment=e,this.directives=r,this.policy=o,this.proto=null,this.nodeIds=new Set,this.descriptors={},this.factories=[]}addFactory(e,r,o,n,a){var s,l;this.nodeIds.has(o)||(this.nodeIds.add(o),this.addTargetDescriptor(r,o,n)),e.id=(s=e.id)!==null&&s!==void 0?s:ze(),e.targetNodeId=o,e.targetTagName=a,e.policy=(l=e.policy)!==null&&l!==void 0?l:this.policy,this.factories.push(e)}freeze(){return this.proto=Object.create(null,this.descriptors),this}addTargetDescriptor(e,r,o){let n=this.descriptors;if(r==="r"||r==="h"||n[r])return;if(!n[e]){let s=e.lastIndexOf("."),l=e.substring(0,s),d=parseInt(e.substring(s+1),10);this.addTargetDescriptor(l,e,d)}let a=on[r];if(!a){let s=`_${r}`;on[r]=a={get(){var l;return(l=this[s])!==null&&l!==void 0?l:this[s]=this[e].childNodes[o]}}}n[r]=a}createView(e){let r=this.fragment.cloneNode(!0),o=Object.create(this.proto);o.r=r,o.h=e??ns;for(let n of this.nodeIds)Reflect.get(o,n);return new ge(r,this.factories,o)}};function cn(t,e,r,o,n,a=!1){let s=r.attributes,l=t.directives;for(let d=0,u=s.length;d<u;++d){let c=s[d],g=c.value,v=je.parse(g,l),x=null;v===null?a&&(x=new j(bt(()=>g,t.policy)),L.assignAspect(x,c.name)):x=Lt.aggregate(v,t.policy),x!==null&&(r.removeAttributeNode(c),d--,u--,t.addFactory(x,e,o,n,r.tagName))}}function as(t,e,r,o,n){let a=je.parse(e.textContent,t.directives);if(a===null)return U.node=e.nextSibling,U.index=n+1,U;let s,l=s=e;for(let d=0,u=a.length;d<u;++d){let c=a[d];if(d!==0&&(n++,o=sn(r,n),s=l.parentNode.insertBefore(document.createTextNode(""),l.nextSibling)),I(c))s.textContent=c;else{if(L.assignAspect(c),c instanceof j){let g=document.createComment("");s.parentNode.replaceChild(g,s),s=g}else s.textContent=" ";t.addFactory(c,r,o,n,null)}l=s}return U.index=n+1,U.node=l.nextSibling,U}function ln(t,e,r){let o=0,n=e.firstChild;for(;n;){let a=is(t,r,n,o);n=a.node,o=a.index}}function is(t,e,r,o){let n=sn(e,o);switch(r.nodeType){case 1:cn(t,e,r,n,o),ln(t,r,n);break;case 3:return as(t,r,e,n,o);case 8:{let a=je.parse(r.data,t.directives);a!==null&&t.addFactory(Lt.aggregate(a),e,n,o,null);break}}return U.index=o+1,U.node=r.nextSibling,U}function ss(t,e){if(!t||t.nodeType!==8&&t.nodeType!==3)return!1;let r=je.parse(t.data,e);return r!==null&&(t.nodeType===8||!I(r[0]))}var an="TEMPLATE",Lt={compile(t,e,r=oe.policy){let o;if(I(t)){o=document.createElement(an),o.innerHTML=r.createHTML(t);let s=o.content.firstElementChild;s!==null&&s.tagName===an&&(o=s)}else o=t;!o.content.firstChild&&!o.content.lastChild&&o.content.appendChild(document.createComment(""));let n=document.adoptNode(o.content),a=new Or(n,e,r);return cn(a,"",o,"h",0,!0),(ss(n.firstChild,e)||n.childNodes.length===1&&Object.keys(e).length>0)&&n.insertBefore(document.createComment(""),n.firstChild),ln(a,n,"r"),U.node=null,a.freeze()},setDefaultStrategy(t){this.compile=t},aggregate(t,e=oe.policy){if(t.length===1)return t[0];let r,o=!1,n,a=t.length,s=t.map(u=>I(u)?()=>u:(r=u.sourceAspect||r,o=o||u.dataBinding.isVolatile,n=n||u.dataBinding.policy,u.dataBinding.evaluate)),l=(u,c)=>{let g="";for(let v=0;v<a;++v)g+=s[v](u,c);return g},d=new j(xt(l,n??e,o));return L.assignAspect(d,r),d}};var qe=class extends he{bind(e){e.source[this.options]=e.targets[this.targetNodeId]}};L.define(qe);var Te=t=>new qe(t);var cs=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,ls=Object.create(null),V=class{constructor(e,r=ls){this.html=e,this.factories=r}createHTML(e){let r=this.factories;for(let o in r)e(r[o]);return this.html}};V.empty=new V("");L.define(V);function ds(t,e,r,o=L.getForInstance(t)){if(o.aspected){let n=cs.exec(e);n!==null&&L.assignAspect(t,n[2])}return t.createHTML(r)}var Ke=class t{constructor(e,r={},o){this.policy=o,this.result=null,this.html=e,this.factories=r}compile(){return this.result===null&&(this.result=Lt.compile(this.html,this.factories,this.policy)),this.result}inline(){return new V(I(this.html)?this.html:this.html.innerHTML,this.factories)}withPolicy(e){if(this.result)throw w.error(F.cannotSetTemplatePolicyAfterCompilation);if(this.policy)throw w.error(F.onlySetTemplatePolicyOnce);return this.policy=e,this}render(e,r,o){let n=this.create(o);return n.bind(e),n.appendTo(r),n}create(e){return this.compile().createView(e)}static create(e,r,o){let n="",a=Object.create(null),s=l=>{var d;let u=(d=l.id)!==null&&d!==void 0?d:l.id=ze();return a[u]=l,u};for(let l=0,d=e.length-1;l<d;++l){let u=e[l],c=r[l],g;if(n+=u,G(c))c=new j(xt(c));else if(c instanceof ie)c=new j(c);else if(!(g=L.getForInstance(c))){let v=c;c=new j(bt(()=>v))}n+=ds(c,u,s,g)}return new t(n+e[e.length-1],a,o)}};D(Ke);var O=((t,...e)=>{if(Array.isArray(t)&&Array.isArray(t.raw))return Ke.create(t,e);throw w.error(F.directCallToHTMLTagNotAllowed)});O.partial=t=>new V(t);var dn="slotchange",Ye=class extends Ve{observe(e){e.addEventListener(dn,this)}disconnect(e){e.removeEventListener(dn,this)}getNodes(e){return e.assignedNodes(this.options)}handleEvent(e){let r=e.currentTarget;this.updateTarget(this.getSource(r),this.computeNodes(r))}};L.define(Ye);function Je(t){return I(t)&&(t={property:t}),new Ye(t)}var us=":host([hidden]){display:none}";function le(t){return`${us}:host{display:${t}}`}var Ot="var(--colorNeutralForeground1)",un="var(--colorNeutralForeground1Hover)",pn="var(--colorNeutralForeground1Pressed)";var Dr="var(--colorNeutralForeground2)",hn="var(--colorNeutralForeground2Hover)",gn="var(--colorNeutralForeground2Pressed)";var Er="var(--colorNeutralForeground2BrandHover)",Mr="var(--colorNeutralForeground2BrandPressed)";var fn="var(--colorNeutralForeground3)",mn="var(--colorNeutralForeground3Hover)",vn="var(--colorNeutralForeground3Pressed)";var me="var(--colorNeutralForegroundDisabled)";var Dt="var(--colorNeutralForegroundOnBrand)",bn="var(--colorNeutralForegroundInverted)",xn="var(--colorNeutralForegroundInvertedHover)",kn="var(--colorNeutralForegroundInvertedPressed)";var Sn="var(--colorNeutralBackground1)",Bn="var(--colorNeutralBackground1Hover)",yn="var(--colorNeutralBackground1Pressed)";var Nn="var(--colorSubtleBackground)",Pn="var(--colorSubtleBackgroundHover)",Fn="var(--colorSubtleBackgroundPressed)";var q="var(--colorTransparentBackground)",Rr="var(--colorTransparentBackgroundHover)",_r="var(--colorTransparentBackgroundPressed)";var Et="var(--colorNeutralBackgroundDisabled)";var wn="var(--colorBrandBackground)",An="var(--colorBrandBackgroundHover)",Tn="var(--colorBrandBackgroundPressed)";var zr="var(--colorCompoundBrandBackground)",jr="var(--colorCompoundBrandBackgroundHover)",Vr="var(--colorCompoundBrandBackgroundPressed)";var Cn="var(--colorNeutralStrokeAccessible)",Hn="var(--colorNeutralStrokeAccessibleHover)",$n="var(--colorNeutralStrokeAccessiblePressed)";var In="var(--colorNeutralStroke1)",Ln="var(--colorNeutralStroke1Hover)",On="var(--colorNeutralStroke1Pressed)";var Qe="var(--colorNeutralStrokeDisabled)";var Ce="var(--colorTransparentStroke)";var Dn="var(--colorStrokeFocus1)",ve="var(--colorStrokeFocus2)";var En="var(--borderRadiusNone)",Ze="var(--borderRadiusSmall)",Mt="var(--borderRadiusMedium)",Mn="var(--borderRadiusLarge)";var Rt="var(--borderRadiusCircular)",_t="var(--fontFamilyBase)";var zt="var(--fontSizeBase200)",et="var(--fontSizeBase300)",jt="var(--fontSizeBase400)",Rn="var(--fontSizeBase500)";var Vt="var(--fontWeightRegular)";var _n="var(--fontWeightSemibold)";var Wt="var(--lineHeightBase200)",tt="var(--lineHeightBase300)",Gt="var(--lineHeightBase400)",zn="var(--lineHeightBase500)";var jn="var(--shadow2)",Xt="var(--shadow4)";var Vn="var(--strokeWidthThin)",Ut="var(--strokeWidthThick)";var Wn="var(--spacingHorizontalXXS)",Gn="var(--spacingHorizontalXS)",Xn="var(--spacingHorizontalSNudge)",He="var(--spacingHorizontalS)",Wr="var(--spacingHorizontalMNudge)",be="var(--spacingHorizontalM)",Un="var(--spacingHorizontalL)";var qn="var(--durationFaster)";var Kn="var(--durationNormal)";var qt="var(--curveEasyEase)";var ps=z`
  ${le("inline-flex")}

  :host {
    --icon-spacing: ${Xn};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${Sn};
    color: ${Ot};
    border: ${Vn} solid ${In};
    padding: 0 ${be};
    min-width: 96px;
    border-radius: ${Mt};
    font-size: ${et};
    font-family: ${_t};
    font-weight: ${_n};
    line-height: ${tt};
    transition-duration: ${qn};
    transition-property: background, border, color;
    transition-timing-function: ${qt};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${Bn};
    color: ${un};
    border-color: ${Ln};
  }

  :host(:hover:active) {
    background-color: ${yn};
    border-color: ${On};
    color: ${pn};
    outline-style: none;
  }

  :host(:focus-visible) {
    border-color: ${Ce};
    outline: ${Ut} solid ${Ce};
    box-shadow: ${Xt}, 0 0 0 2px ${ve};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${Gn};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${He};
    border-radius: ${Ze};
    font-size: ${zt};
    line-height: ${Wt};
    font-weight: ${Vt};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${Mn};
    padding: 0 ${Un};
    font-size: ${jt};
    line-height: ${Gt};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']:focus-visible)) {
    border-radius: ${Rt};
  }

  :host(:is([shape='square'], [shape='square']:focus-visible)) {
    border-radius: ${En};
  }

  :host([appearance='primary']) {
    background-color: ${wn};
    color: ${Dt};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${An};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(:focus-visible)) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${Dt};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${Tn};
  }

  :host([appearance='primary']:focus-visible) {
    border-color: ${Dt};
    box-shadow: ${jn}, 0 0 0 2px ${ve};
  }

  :host([appearance='outline']) {
    background-color: ${q};
  }

  :host([appearance='outline']:hover) {
    background-color: ${Rr};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${_r};
  }

  :host([appearance='subtle']) {
    background-color: ${Nn};
    color: ${Dr};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${Pn};
    color: ${hn};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${Fn};
    color: ${gn};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${Er};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${Mr};
  }

  :host([appearance='transparent']) {
    background-color: ${q};
    color: ${Dr};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${Rr};
    color: ${Er};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${_r};
    color: ${Mr};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,Yn=z`
  ${ps}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${Et};
    border-color: ${Qe};
    color: ${me};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${q};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${q};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${q};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;function de(t){return t?typeof t=="string"?new V(t):"inline"in t?t.inline():t:V.empty}var $e=class{};function Jn(t){return O` <slot name="end" ${Te("end")}>${de(t.end)}</slot> `.inline()}function Kt(t){return O` <slot name="start" ${Te("start")}>${de(t.start)}</slot> `.inline()}function hs(t={}){return O`
    <template
      @click="${(e,r)=>e.clickHandler(r.event)}"
      @keypress="${(e,r)=>e.keypressHandler(r.event)}"
    >
      ${Kt(t)}
      <span class="content" part="content">
        <slot ${Je("defaultSlottedContent")}></slot>
      </span>
      ${Jn(t)}
    </template>
  `}var Qn=hs();var Zn={name:oo,registry:T.registry,styles:Yn,template:Qn};function Yt(t,...e){let r=Ne.locate(t);e.forEach(o=>{Object.getOwnPropertyNames(o.prototype).forEach(a=>{a!=="constructor"&&Object.defineProperty(t.prototype,a,Object.getOwnPropertyDescriptor(o.prototype,a))}),Ne.locate(o).forEach(a=>r.push(a))})}function k(t,e,r,o){var n=arguments.length,a=n<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,r):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(t,e,r,o);else for(var l=t.length-1;l>=0;l--)(s=t[l])&&(a=(n<3?s(a):n>3?s(e,r,a):s(e,r))||a);return n>3&&a&&Object.defineProperty(e,r,a),a}function Jt(t){let e=t.ownerDocument;t?.isConnected&&t?.hasAttribute("autofocus")&&t?.checkVisibility?.({contentVisibilityAuto:!0,visibilityProperty:!0})&&[null,t,e.body,e.documentElement].includes(e.activeElement)&&Z.enqueue(()=>{t.focus()})}var C=class extends ne{disabledChanged(){this.setTabIndex()}disabledFocusableChanged(e,r){this.elementInternals&&(this.elementInternals.ariaDisabled=`${!!r}`)}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}typeChanged(e,r){r!==Me.submit&&(this.formSubmissionFallbackControl?.remove(),this.shadowRoot?.querySelector('slot[name="internal"]')?.remove())}clickHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}return this.press(),!0}connectedCallback(){super.connectedCallback(),this.elementInternals.ariaDisabled=`${!!this.disabledFocusable}`,this.setTabIndex(),Jt(this)}constructor(){super(),this.disabledFocusable=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="button"}createAndInsertFormSubmissionFallbackControl(){let e=this.formSubmissionFallbackControlSlot??document.createElement("slot");e.setAttribute("name","internal"),this.shadowRoot?.appendChild(e),this.formSubmissionFallbackControlSlot=e;let r=this.formSubmissionFallbackControl??document.createElement("button");r.style.display="none",r.setAttribute("type","submit"),r.setAttribute("slot","internal"),this.formNoValidate&&r.toggleAttribute("formnovalidate",!0),this.elementInternals.form?.id&&r.setAttribute("form",this.elementInternals.form.id),this.name&&r.setAttribute("name",this.name),this.value&&r.setAttribute("value",this.value),this.formAction&&r.setAttribute("formaction",this.formAction??""),this.formEnctype&&r.setAttribute("formenctype",this.formEnctype??""),this.formMethod&&r.setAttribute("formmethod",this.formMethod??""),this.formTarget&&r.setAttribute("formtarget",this.formTarget??""),this.append(r),this.formSubmissionFallbackControl=r}formDisabledCallback(e){this.disabled=e}keypressHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}if(e.key==="Enter"||e.key===" "){this.click();return}return!0}press(){switch(this.type){case Me.reset:{this.resetForm();break}case Me.submit:{this.submitForm();break}}}resetForm(){this.elementInternals.form?.reset()}setTabIndex(){if(this.disabled){this.removeAttribute("tabindex");return}this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0}submitForm(){if(!(!this.elementInternals.form||this.disabled||this.type!==Me.submit)){if(!this.name&&!this.formAction&&!this.formEnctype&&!this.formAttribute&&!this.formMethod&&!this.formNoValidate&&!this.formTarget){this.elementInternals.form.requestSubmit();return}try{this.elementInternals.setFormValue(this.value??""),this.elementInternals.form.requestSubmit(this)}catch{this.createAndInsertFormSubmissionFallbackControl(),this.elementInternals.setFormValue(null),this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl)}}}};k([ee],C.prototype,"defaultSlottedContent",void 0);k([y({mode:"boolean"})],C.prototype,"disabled",void 0);k([y({attribute:"disabled-focusable",mode:"boolean"})],C.prototype,"disabledFocusable",void 0);k([y({attribute:"formaction"})],C.prototype,"formAction",void 0);k([y({attribute:"form"})],C.prototype,"formAttribute",void 0);k([y({attribute:"formenctype"})],C.prototype,"formEnctype",void 0);k([y({attribute:"formmethod"})],C.prototype,"formMethod",void 0);k([y({attribute:"formnovalidate",mode:"boolean"})],C.prototype,"formNoValidate",void 0);k([y({attribute:"formtarget"})],C.prototype,"formTarget",void 0);k([y],C.prototype,"name",void 0);k([y],C.prototype,"type",void 0);k([y],C.prototype,"value",void 0);var rt=class extends C{};Yt(rt,$e);rt.define(Zn);var ea=`${T.prefix}-switch`;var uu=CSS.supports("anchor-name: --a"),pu="anchor"in HTMLElement.prototype,Gr=CSS.supports("selector(:state(g))");var ta=new Map;function S(t){return ta.get(t)??ta.set(t,Gr?`:state(${t})`:`[state--${t}]`).get(t)}function Xr(t,e,r){if(!(!e||!t)){if(!Gr){t.shadowRoot.host.toggleAttribute(`state--${e}`,r);return}if(r??!t.states.has(e)){t.states.add(e);return}t.states.delete(e)}}var vu=S("active"),bu=S("bad-input"),H=S("checked"),xu=S("custom-error"),ku=S("description"),Su=S("disabled"),xe=":is([disabled], :disabled)",Bu=S("error"),yu=S("flip-block"),Nu=S("focus-visible"),Pu=S("has-message"),Fu=S("indeterminate"),wu=S("multiple"),Au=S("open"),Tu=S("pattern-mismatch"),Cu=S("placeholder-shown"),Hu=S("pressed"),$u=S("range-overflow"),Iu=S("range-underflow"),Lu=S("required"),Ou=S("selected"),Du=S("step-mismatch"),Eu=S("submenu"),Mu=S("too-long"),Ru=S("too-short"),_u=S("type-mismatch"),zu=S("user-invalid"),ju=S("valid"),Vu=S("value-missing");var ra=z`
  ${le("inline-flex")}

  :host {
    box-sizing: border-box;
    align-items: center;
    flex-direction: row;
    outline: none;
    user-select: none;
    contain: content;
    padding: 0 ${Wn};
    width: 40px;
    height: 20px;
    background-color: ${q};
    border: 1px solid ${Cn};
    border-radius: ${Rt};
  }

  :host(:enabled) {
    cursor: pointer;
  }

  :host(:hover) {
    background: none;
    border-color: ${Hn};
  }
  :host(:active) {
    border-color: ${$n};
  }
  :host(${xe}),
  :host([readonly]) {
    border: 1px solid ${Qe};
    background-color: none;
    pointer: default;
  }
  :host(${H}) {
    background: ${zr};
    border-color: ${zr};
  }
  :host(${H}:hover) {
    background: ${jr};
    border-color: ${jr};
  }
  :host(${H}:active) {
    background: ${Vr};
    border-color: ${Vr};
  }
  :host(${H}${xe}) {
    background: ${Et};
    border-color: ${Qe};
  }
  .checked-indicator {
    height: 14px;
    width: 14px;
    border-radius: 50%;
    margin-inline-start: 0;
    background-color: ${fn};
    transition-duration: ${Kn};
    transition-timing-function: ${qt};
    transition-property: margin-inline-start;
  }
  :host(${H}) .checked-indicator {
    background-color: ${bn};
    margin-inline-start: calc(100% - 14px);
  }
  :host(${H}:hover) .checked-indicator {
    background: ${xn};
  }
  :host(${H}:active) .checked-indicator {
    background: ${kn};
  }
  :host(:hover) .checked-indicator {
    background-color: ${mn};
  }
  :host(:active) .checked-indicator {
    background-color: ${vn};
  }
  :host(${xe}) .checked-indicator,
  :host([readonly]) .checked-indicator {
    background: ${me};
  }
  :host(${H}${xe}) .checked-indicator {
    background: ${me};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']):focus-visible) {
    border-color: ${Ce};
    outline: ${Ut} solid ${Ce};
    outline-offset: 1px;
    box-shadow: ${Xt}, 0 0 0 2px ${ve};
  }

  @media (forced-colors: active) {
    :host {
      border-color: InactiveBorder;
    }
    :host(${H}),
    :host(${H}:active),
    :host(${H}:hover) {
      background: Highlight;
      border-color: Highlight;
    }
    .checked-indicator,
    :host(:hover) .checked-indicator,
    :host(:active) .checked-indicator {
      background-color: CanvasText;
    }
    :host(${H}) .checked-indicator,
    :host(${H}:hover) .checked-indicator,
    :host(${H}:active) .checked-indicator {
      background-color: HighlightText;
    }
    :host(${xe}) .checked-indicator,
    :host(${H}${xe}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;function gs(t={}){return O`
    <template
      @click="${(e,r)=>e.clickHandler(r.event)}"
      @input="${(e,r)=>e.inputHandler(r.event)}"
      @keydown="${(e,r)=>e.keydownHandler(r.event)}"
      @keyup="${(e,r)=>e.keyupHandler(r.event)}"
    >
      <slot name="switch">${de(t.switch)}</slot>
    </template>
  `}var oa=gs({switch:'<span class="checked-indicator" part="checked-indicator"></span>'});var na={name:ea,registry:T.registry,styles:ra,template:oa};var W=class extends ne{constructor(){super(...arguments),this.initialValue="on",this._keydownPressed=!1,this.dirtyChecked=!1,this.elementInternals=this.attachInternals(),this._validationFallbackMessage="",this._value=this.initialValue}get checked(){return f.track(this,"checked"),!!this._checked}set checked(e){this._checked=e,this.setFormValue(e?this.value:null),this.setValidity(),this.setAriaChecked(),Xr(this.elementInternals,"checked",e),f.notify(this,"checked")}disabledChanged(e,r){this.disabled?this.removeAttribute("tabindex"):this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,this.elementInternals.ariaDisabled=this.disabled?"true":"false",Xr(this.elementInternals,"disabled",this.disabled)}disabledAttributeChanged(e,r){this.disabled=!!r}initialCheckedChanged(e,r){this.dirtyChecked||(this.checked=!!r)}initialValueChanged(e,r){this._value=r}requiredChanged(e,r){this.elementInternals&&(this.setValidity(),this.elementInternals.ariaRequired=this.required?"true":"false")}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get validationMessage(){if(this.elementInternals?.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="checkbox",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return f.track(this,"value"),this._value}set value(e){this._value=e,this.elementInternals&&(this.setFormValue(e),this.setValidity()),f.notify(this,"value")}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;this.dirtyChecked=!0;let r=this.checked;return this.toggleChecked(),r!==this.checked&&(this.$emit("change"),this.$emit("input")),!0}connectedCallback(){super.connectedCallback(),this.disabled=!!this.disabledAttribute,this.setAriaChecked(),this.setValidity(),Jt(this)}inputHandler(e){return this.setFormValue(this.value),this.setValidity(),!0}keydownHandler(e){if(e.key!==" ")return!0;this._keydownPressed=!0}keyupHandler(e){if(!this._keydownPressed||e.key!==" ")return!0;this._keydownPressed=!1,this.click()}formResetCallback(){this.checked=this.initialChecked??!1,this.dirtyChecked=!1,this.setValidity()}reportValidity(){return this.elementInternals.reportValidity()}setAriaChecked(e=this.checked){this.elementInternals&&(this.elementInternals.ariaChecked=e?"true":"false")}setFormValue(e,r){this.elementInternals?.setFormValue(e,e??r)}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.setValidity()}setValidity(e,r,o){if(this.elementInternals){if(this.disabled||!this.required){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({valueMissing:!!this.required&&!this.checked,...e},r??this.validationMessage,o)}}toggleChecked(e=!this.checked){this.checked=e}};k([ee],W.prototype,"disabled",void 0);k([y({attribute:"disabled",mode:"boolean"})],W.prototype,"disabledAttribute",void 0);k([y({attribute:"form"})],W.prototype,"formAttribute",void 0);k([y({attribute:"checked",mode:"boolean"})],W.prototype,"initialChecked",void 0);k([y({attribute:"value",mode:"fromView"})],W.prototype,"initialValue",void 0);k([y],W.prototype,"name",void 0);k([y({mode:"boolean"})],W.prototype,"required",void 0);var Qt=class extends W{constructor(){super(),this.elementInternals.role="switch"}};Qt.define(na);function aa(t){return e=>e?.nodeType!==Node.ELEMENT_NODE?!1:e.tagName.toLowerCase().endsWith(t)}function Zt(t,e="-accordion-item"){return aa(e)(t)}var ia=`${T.prefix}-accordion-item`;var sa=z`
  ${le("block")}

  :host {
    max-width: fit-content;
    contain: content;
    color: ${Ot};
  }

  .heading {
    height: 44px;
    display: grid;
    position: relative;
    padding-inline: ${be} ${Wr};
    border-radius: ${Mt};
    font-family: ${_t};
    font-size: ${et};
    font-weight: ${Vt};
    line-height: ${tt};
    grid-template-columns: auto auto 1fr auto;
  }

  .button {
    appearance: none;
    background: ${q};
    border: none;
    box-sizing: border-box;
    color: inherit;
    cursor: pointer;
    font: inherit;
    grid-column: auto / span 2;
    grid-row: 1;
    height: 44px;
    outline: none;
    padding: 0;
    text-align: start;
  }

  .button::before {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${Ze};
  }

  :where(.default-marker-collapsed, .default-marker-expanded),
  ::slotted(:is([slot='marker-collapsed'], [slot='marker-expanded'])) {
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    position: relative;
    height: 100%;
    padding-inline-end: ${He};
    grid-column: 1 / span 1;
    grid-row: 1;
  }

  .content {
    margin: 0 ${be};
  }

  ::slotted([slot='start']) {
    display: flex;
    justify-content: center;
    align-items: center;
    padding-right: ${He};
    grid-column: 2 / span 1;
    grid-row: 1;
  }

  button:focus-visible::after {
    content: '';
    position: absolute;
    inset: 0px;
    cursor: pointer;
    border-radius: ${Ze};
    outline: none;
    border: 2px solid ${Dn};
    box-shadow: inset 0 0 0 1px ${ve};
  }

  /* --- Disabled attr styles --- */

  :host([disabled]) .button {
    color: ${me};
  }

  :host([disabled]) svg {
    filter: invert(89%) sepia(0%) saturate(569%) hue-rotate(155deg) brightness(88%) contrast(87%);
  }

  /* --- Expanded attr styles --- */

  :host([expanded]) .content {
    display: block;
  }

  :host([expanded]) .default-marker-collapsed,
  :host([expanded]) ::slotted([slot='marker-collapsed']),
  :host(:not([expanded])) :is(.default-marker-expanded, .content),
  :host(:not([expanded])) ::slotted([slot='marker-expanded']) {
    display: none;
  }

  :host([expanded]) ::slotted([slot='marker-expanded']),
  :host(:not([expanded])) ::slotted([slot='marker-collapsed']) {
    display: flex;
  }

  /* --- Appearance attr styles --- */

  .heading {
    font-size: ${et};
    line-height: ${tt};
  }

  :host([size='small']) .heading {
    font-size: ${zt};
    line-height: ${Wt};
  }

  :host([size='large']) .heading {
    font-size: ${jt};
    line-height: ${Gt};
  }

  :host([size='extra-large']) .heading {
    font-size: ${Rn};
    line-height: ${zn};
  }

  /* --- marker-position attr styles --- */

  :host([marker-position='end']) ::slotted([slot='start']) {
    grid-column: 1 / span 1;
    color: currentColor;
  }

  :host([marker-position='end']) :is(.default-marker-collapsed, .default-marker-expanded) {
    grid-column: 3;
    padding-inline-start: ${He};
    padding-inline-end: 0;
  }

  :host([marker-position='end']) .button {
    grid-column: 2;
  }

  /* --- Block attr styles --- */

  :host([block]) {
    max-width: 100%;
  }

  :host([marker-position='end']) .heading {
    grid-template-columns: auto 1fr auto;
    padding-inline: ${be};
  }

  :host([marker-position='end']:has([slot='start'])) .heading {
    padding-inline: ${Wr} ${be};
  }
`;var fs=O.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-collapsed"
  aria-hidden="true"
>
  <path
    d="M7.73271 4.20694C8.03263 3.92125 8.50737 3.93279 8.79306 4.23271L13.7944 9.48318C14.0703 9.77285 14.0703 10.2281 13.7944 10.5178L8.79306 15.7682C8.50737 16.0681 8.03263 16.0797 7.73271 15.794C7.43279 15.5083 7.42125 15.0336 7.70694 14.7336L12.2155 10.0005L7.70694 5.26729C7.42125 4.96737 7.43279 4.49264 7.73271 4.20694Z"
    fill="currentColor"
  />
</svg>`),ms=O.partial(`<svg
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  class="default-marker-expanded"
  aria-hidden="true"
>
  <path
    d="M15.794 7.73271C16.0797 8.03263 16.0681 8.50737 15.7682 8.79306L10.5178 13.7944C10.2281 14.0703 9.77285 14.0703 9.48318 13.7944L4.23271 8.79306C3.93279 8.50737 3.92125 8.03263 4.20694 7.73271C4.49264 7.43279 4.96737 7.42125 5.26729 7.70694L10.0005 12.2155L14.7336 7.70694C15.0336 7.42125 15.5083 7.43279 15.794 7.73271Z"
    fill="currentColor"
  />
</svg>`);function vs(t={}){return O`
    <div class="heading" part="heading" role="heading" aria-level="${e=>e.headinglevel}">
      <button
        class="button"
        part="button"
        id="control"
        aria-controls="panel"
        aria-expanded="${e=>e.expanded}"
        ?disabled="${e=>e.disabled}"
        ${Te("expandbutton")}
      >
        <slot name="heading"></slot>
      </button>
      ${Kt(t)}
      <slot name="marker-expanded"> ${de(t.expandedIcon)} </slot>
      <slot name="marker-collapsed"> ${de(t.collapsedIcon)} </slot>
    </div>
    <div class="content" part="content" id="panel" role="region" aria-labelledby="control">
      <slot></slot>
    </div>
  `}var ca=vs({collapsedIcon:fs,expandedIcon:ms});var la={name:ia,registry:T.registry,styles:sa,template:ca};var ue=class extends ne{constructor(){super(...arguments),this.elementInternals=this.attachInternals(),this.headinglevel=2,this.expanded=!1,this.disabled=!1}};k([y({attribute:"heading-level",mode:"fromView",converter:fr})],ue.prototype,"headinglevel",void 0);k([y({mode:"boolean"})],ue.prototype,"expanded",void 0);k([y({mode:"boolean"})],ue.prototype,"disabled",void 0);k([ee],ue.prototype,"expandbutton",void 0);var ot=class extends ue{};Yt(ot,$e);ot.define(la);var er={single:"single",multi:"multi"},da=`${T.prefix}-accordion`;var ua=z`
  ${le("flex")}

  :host {
    flex-direction: column;
    width: 100%;
    contain: content;
  }
`;function bs(){return O`
    <template>
      <slot ${Je({property:"slottedAccordionItems",filter:Ar()})}></slot>
    </template>
  `}var pa=bs();var ha={name:da,registry:T.registry,styles:ua,template:pa};function ga(t,e){if("requestIdleCallback"in globalThis)return globalThis.requestIdleCallback(t,e);let r=Date.now();return setTimeout(()=>{t({didTimeout:e?.timeout?Date.now()-r>=e.timeout:!1,timeRemaining:()=>0})},e?.timeout??1)}function fa(t,e,r){let o=r?.shallow??!1,n=r?.timeout??50,a=r?.idleCallback??!1,s=`${o?":scope > ":""}:not(:defined)`,l=d=>{if(t.querySelector(s)===null||d&&d.timeRemaining()<=0){a?ga(e,{timeout:n}):e();return}ga(l,{timeout:n})};l()}var Ie=class extends ne{constructor(){super(...arguments),this._isAdjusting=!1,this.activeItemIndex=0,this.setItems=()=>{fa(this,()=>{if(!this.slottedAccordionItems?.length)return;let e=Array.from(this.children);if(this.removeItemListeners(e),e.forEach(r=>f.getNotifier(r).subscribe(this,"disabled")),this.accordionItems=e.filter(r=>!r.hasAttribute("disabled")),this.accordionItems.forEach((r,o)=>{r.addEventListener("click",this.expandedChangedHandler),f.getNotifier(r).subscribe(this,"expanded")}),this.isSingleExpandMode()){let r=this.findExpandedItem();this.setSingleExpandMode(r)}})},this.removeItemListeners=e=>{e.forEach((r,o)=>{f.getNotifier(r).unsubscribe(this,"disabled"),f.getNotifier(r).unsubscribe(this,"expanded"),r.removeEventListener("click",this.expandedChangedHandler)})},this.expandedChangedHandler=e=>{let r=e.target;Zt(r)&&(this.isSingleExpandMode()?this.setSingleExpandMode(r):(r.expanded=!r.expanded,this.activeItemIndex=this.accordionItems.indexOf(r)),this.$emit("change"))}}expandmodeChanged(e,r){if(!this.$fastController.isConnected)return;let o=this.findExpandedItem();if(o){if(r===er.single){this.setSingleExpandMode(o);return}o?.expandbutton?.removeAttribute("aria-disabled")}}slottedAccordionItemsChanged(e,r){this.setItems()}handleChange(e,r){r==="disabled"?this.setItems():r==="expanded"&&e.expanded&&this.isSingleExpandMode()&&!this._isAdjusting&&(this._isAdjusting=!0,this.setSingleExpandMode(e),this._isAdjusting=!1)}findExpandedItem(){return!this.accordionItems||this.accordionItems?.length===0?null:this.accordionItems.find(e=>Zt(e)&&e.expanded)??this.accordionItems[0]}isSingleExpandMode(){return this.expandmode===er.single}setSingleExpandMode(e){if(this.accordionItems.length===0)return;let r=Array.from(this.accordionItems);this.activeItemIndex=r.indexOf(e),r.forEach((o,n)=>{Zt(o)&&(this.activeItemIndex===n?(o.expanded=!0,o.expandbutton?.setAttribute("aria-disabled","true")):(o.expanded=!1,o.hasAttribute("disabled")||o.expandbutton?.removeAttribute("aria-disabled")))})}connectedCallback(){super.connectedCallback(),this.expandmode=this.expandmode||er.multi,this.setItems()}};k([y({attribute:"expand-mode"})],Ie.prototype,"expandmode",void 0);k([ee],Ie.prototype,"slottedAccordionItems",void 0);Ie.define(ha);var xs=0;function Ur(t="id-"){let e=`${t}${xs++}`;return document.getElementById(e)?Ur(t):e}var ks="adoptedStyleSheets"in document,Ss="CSSScopeRule"in window,qr=new Map,Kr=new Map,at=new Map,Yr=new Map,nt=new CSSStyleSheet;function va(t,e=document){if(!(!e||!Fs(e))){if(!ks||e instanceof HTMLElement&&!e.shadowRoot&&!Ss){let r=e===document?document.documentElement:e;Hs(t,r);return}[document,document.documentElement,document.body].includes(e)?ws(t):As(t,e)}}var Bs=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function ys(t){return Bs.test(t)?t:""}var Ns=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function Ps(t){return Ns.test(t)?"":t}function Jr(t){return qr.has(t)||qr.set(t,Object.keys(t).reduce((e,r)=>{let o=ys(r),n=Ps(t[r].toString());return o&&n?`${e}--${o}:${n};`:e},"")),qr.get(t)}function Fs(t){return[document,document.documentElement].includes(t)||t instanceof HTMLElement&&!!t.closest("body")}function ws(t){if(t===null){document.adoptedStyleSheets.includes(nt)&&nt.replaceSync("");return}nt.replaceSync(`
    html {
      ${Jr(t)}
    }
  `),document.adoptedStyleSheets.includes(nt)||document.adoptedStyleSheets.push(nt)}function As(t,e){if(t===null){e.shadowRoot&&at.has(e)?at.get(e).replaceSync(""):(delete e.dataset.fluentTheme,ma(e));return}e.shadowRoot?Ts(e).replaceSync(`
      :host {
        ${Jr(t)}
      }
    `):(e.dataset.fluentTheme=Cs(t),ma(e))}function Ts(t){if(!at.has(t)){let e=new CSSStyleSheet;at.set(t,e),t.shadowRoot?.adoptedStyleSheets.push(e)}return at.get(t)}function Cs(t){if(!Kr.has(t)){let e=Ur("fluent-theme-"),r=new CSSStyleSheet;Kr.set(t,e),r.replaceSync(`
      @scope ([data-fluent-theme="${e}"]) {
        :scope {
          ${Jr(t)}
        }
      }
    `),document.adoptedStyleSheets.push(r)}return Kr.get(t)}function Hs(t,e){let r;if(t===null){if(!Yr.has(e))return;r=Yr.get(e)}else Yr.set(e,t),r=t;for(let[o,n]of Object.entries(r))t===null?e.style.removeProperty(`--${o}`):e.style.setProperty(`--${o}`,n.toString())}var{userAgent:$s}=navigator,Is=/\bAppleWebKit\/[\d+\.]+\b/.test($s);function ma(t){if(!Is)return;let e="visibility",r="hidden",o=t.style.getPropertyValue(e);t.style.setProperty(e,r),Z.process(),t.style.setProperty(e,o)}var i={2:"#050505",4:"#0a0a0a",6:"#0f0f0f",8:"#141414",10:"#1a1a1a",12:"#1f1f1f",14:"#242424",16:"#292929",18:"#2e2e2e",20:"#333333",22:"#383838",24:"#3d3d3d",26:"#424242",28:"#474747",30:"#4d4d4d",32:"#525252",34:"#575757",36:"#5c5c5c",38:"#616161",40:"#666666",42:"#6b6b6b",44:"#707070",46:"#757575",48:"#7a7a7a",50:"#808080",52:"#858585",54:"#8a8a8a",56:"#8f8f8f",58:"#949494",60:"#999999",62:"#9e9e9e",64:"#a3a3a3",66:"#a8a8a8",68:"#adadad",70:"#b3b3b3",72:"#b8b8b8",74:"#bdbdbd",76:"#c2c2c2",78:"#c7c7c7",80:"#cccccc",82:"#d1d1d1",84:"#d6d6d6",86:"#dbdbdb",88:"#e0e0e0",90:"#e6e6e6",92:"#ebebeb",94:"#f0f0f0",96:"#f5f5f5",98:"#fafafa",99:"#fcfcfc"},A={5:"rgba(255, 255, 255, 0.05)",10:"rgba(255, 255, 255, 0.1)",20:"rgba(255, 255, 255, 0.2)",30:"rgba(255, 255, 255, 0.3)",40:"rgba(255, 255, 255, 0.4)",50:"rgba(255, 255, 255, 0.5)",60:"rgba(255, 255, 255, 0.6)",70:"rgba(255, 255, 255, 0.7)",80:"rgba(255, 255, 255, 0.8)",90:"rgba(255, 255, 255, 0.9)"},R={5:"rgba(0, 0, 0, 0.05)",10:"rgba(0, 0, 0, 0.1)",20:"rgba(0, 0, 0, 0.2)",30:"rgba(0, 0, 0, 0.3)",40:"rgba(0, 0, 0, 0.4)",50:"rgba(0, 0, 0, 0.5)",60:"rgba(0, 0, 0, 0.6)",70:"rgba(0, 0, 0, 0.7)",80:"rgba(0, 0, 0, 0.8)",90:"rgba(0, 0, 0, 0.9)"},ba={5:"rgba(26, 26, 26, 0.05)",10:"rgba(26, 26, 26, 0.1)",20:"rgba(26, 26, 26, 0.2)",30:"rgba(26, 26, 26, 0.3)",40:"rgba(26, 26, 26, 0.4)",50:"rgba(26, 26, 26, 0.5)",60:"rgba(26, 26, 26, 0.6)",70:"rgba(26, 26, 26, 0.7)",80:"rgba(26, 26, 26, 0.8)",90:"rgba(26, 26, 26, 0.9)"},xa={5:"rgba(31, 31, 31, 0.05)",10:"rgba(31, 31, 31, 0.1)",20:"rgba(31, 31, 31, 0.2)",30:"rgba(31, 31, 31, 0.3)",40:"rgba(31, 31, 31, 0.4)",50:"rgba(31, 31, 31, 0.5)",60:"rgba(31, 31, 31, 0.6)",70:"rgba(31, 31, 31, 0.7)",80:"rgba(31, 31, 31, 0.8)",90:"rgba(31, 31, 31, 0.9)"},Qr={5:"rgba(36, 36, 36, 0.05)",10:"rgba(36, 36, 36, 0.1)",20:"rgba(36, 36, 36, 0.2)",30:"rgba(36, 36, 36, 0.3)",40:"rgba(36, 36, 36, 0.4)",50:"rgba(36, 36, 36, 0.5)",60:"rgba(36, 36, 36, 0.6)",70:"rgba(36, 36, 36, 0.7)",80:"rgba(36, 36, 36, 0.8)",90:"rgba(36, 36, 36, 0.9)"},h="#ffffff",Le="#000000";var ka={shade50:"#130204",shade40:"#230308",shade30:"#420610",shade20:"#590815",shade10:"#690a19",primary:"#750b1c",tint10:"#861b2c",tint20:"#962f3f",tint30:"#ac4f5e",tint40:"#d69ca5",tint50:"#e9c7cd",tint60:"#f9f0f2"};var Zr={shade50:"#200205",shade40:"#3b0509",shade30:"#6e0811",shade20:"#960b18",shade10:"#b10e1c",primary:"#c50f1f",tint10:"#cc2635",tint20:"#d33f4c",tint30:"#dc626d",tint40:"#eeacb2",tint50:"#f6d1d5",tint60:"#fdf3f4"},Sa={shade50:"#210809",shade40:"#3f1011",shade30:"#751d1f",shade20:"#9f282b",shade10:"#bc2f32",primary:"#d13438",tint10:"#d7494c",tint20:"#dc5e62",tint30:"#e37d80",tint40:"#f1bbbc",tint50:"#f8dadb",tint60:"#fdf6f6"},Ba={shade50:"#230900",shade40:"#411200",shade30:"#7a2101",shade20:"#a62d01",shade10:"#c43501",primary:"#da3b01",tint10:"#de501c",tint20:"#e36537",tint30:"#e9835e",tint40:"#f4bfab",tint50:"#f9dcd1",tint60:"#fdf6f3"};var ya={shade50:"#200d03",shade40:"#3d1805",shade30:"#712d09",shade20:"#9a3d0c",shade10:"#b6480e",primary:"#ca5010",tint10:"#d06228",tint20:"#d77440",tint30:"#df8e64",tint40:"#efc4ad",tint50:"#f7dfd2",tint60:"#fdf7f4"},Na={shade50:"#271002",shade40:"#4a1e04",shade30:"#8a3707",shade20:"#bc4b09",shade10:"#de590b",primary:"#f7630c",tint10:"#f87528",tint20:"#f98845",tint30:"#faa06b",tint40:"#fdcfb4",tint50:"#fee5d7",tint60:"#fff9f5"},Pa={shade50:"#291600",shade40:"#4d2a00",shade30:"#8f4e00",shade20:"#c26a00",shade10:"#e67e00",primary:"#ff8c00",tint10:"#ff9a1f",tint20:"#ffa83d",tint30:"#ffba66",tint40:"#ffddb3",tint50:"#ffedd6",tint60:"#fffaf5"},Fa={shade50:"#251a00",shade40:"#463100",shade30:"#835b00",shade20:"#b27c00",shade10:"#d39300",primary:"#eaa300",tint10:"#edad1c",tint20:"#efb839",tint30:"#f2c661",tint40:"#f9e2ae",tint50:"#fcefd3",tint60:"#fefbf4"},wa={shade50:"#282400",shade40:"#4c4400",shade30:"#817400",shade20:"#c0ad00",shade10:"#e4cc00",primary:"#fde300",tint10:"#fde61e",tint20:"#fdea3d",tint30:"#feee66",tint40:"#fef7b2",tint50:"#fffad6",tint60:"#fffef5"},Aa={shade50:"#1f1900",shade40:"#3a2f00",shade30:"#6c5700",shade20:"#937700",shade10:"#ae8c00",primary:"#c19c00",tint10:"#c8a718",tint20:"#d0b232",tint30:"#dac157",tint40:"#ecdfa5",tint50:"#f5eece",tint60:"#fdfbf2"},Ta={shade50:"#181202",shade40:"#2e2103",shade30:"#553e06",shade20:"#745408",shade10:"#89640a",primary:"#986f0b",tint10:"#a47d1e",tint20:"#b18c34",tint30:"#c1a256",tint40:"#e0cea2",tint50:"#efe4cb",tint60:"#fbf8f2"},Ca={shade50:"#170e07",shade40:"#2b1a0e",shade30:"#50301a",shade20:"#6c4123",shade10:"#804d29",primary:"#8e562e",tint10:"#9c663f",tint20:"#a97652",tint30:"#bb8f6f",tint40:"#ddc3b0",tint50:"#edded3",tint60:"#faf7f4"};var Ha={shade50:"#0c1501",shade40:"#162702",shade30:"#294903",shade20:"#376304",shade10:"#427505",primary:"#498205",tint10:"#599116",tint20:"#6ba02b",tint30:"#85b44c",tint40:"#bdd99b",tint50:"#dbebc7",tint60:"#f6faf0"},$a={shade50:"#002111",shade40:"#003d20",shade30:"#00723b",shade20:"#009b51",shade10:"#00b85f",primary:"#00cc6a",tint10:"#19d279",tint20:"#34d889",tint30:"#5ae0a0",tint40:"#a8f0cd",tint50:"#cff7e4",tint60:"#f3fdf8"},Ia={shade50:"#031a02",shade40:"#063004",shade30:"#0b5a08",shade20:"#0e7a0b",shade10:"#11910d",primary:"#13a10e",tint10:"#27ac22",tint20:"#3db838",tint30:"#5ec75a",tint40:"#a7e3a5",tint50:"#cef0cd",tint60:"#f2fbf2"},eo={shade50:"#031403",shade40:"#052505",shade30:"#094509",shade20:"#0c5e0c",shade10:"#0e700e",primary:"#107c10",tint10:"#218c21",tint20:"#359b35",tint30:"#54b054",tint40:"#9fd89f",tint50:"#c9eac9",tint60:"#f1faf1"},La={shade50:"#021102",shade40:"#032003",shade30:"#063b06",shade20:"#085108",shade10:"#0a5f0a",primary:"#0b6a0b",tint10:"#1a7c1a",tint20:"#2d8e2d",tint30:"#4da64d",tint40:"#9ad29a",tint50:"#c6e7c6",tint60:"#f0f9f0"},Oa={shade50:"#001d1f",shade40:"#00373a",shade30:"#00666d",shade20:"#008b94",shade10:"#00a5af",primary:"#00b7c3",tint10:"#18bfca",tint20:"#32c8d1",tint30:"#58d3db",tint40:"#a6e9ed",tint50:"#cef3f5",tint60:"#f2fcfd"},Da={shade50:"#001516",shade40:"#012728",shade30:"#02494c",shade20:"#026467",shade10:"#037679",primary:"#038387",tint10:"#159195",tint20:"#2aa0a4",tint30:"#4cb4b7",tint40:"#9bd9db",tint50:"#c7ebec",tint60:"#f0fafa"};var Ea={shade50:"#000f12",shade40:"#001b22",shade30:"#00333f",shade20:"#004555",shade10:"#005265",primary:"#005b70",tint10:"#0f6c81",tint20:"#237d92",tint30:"#4496a9",tint40:"#94c8d4",tint50:"#c3e1e8",tint60:"#eff7f9"};var Ma={shade50:"#001322",shade40:"#002440",shade30:"#004377",shade20:"#005ba1",shade10:"#006cbf",primary:"#0078d4",tint10:"#1a86d9",tint20:"#3595de",tint30:"#5caae5",tint40:"#a9d3f2",tint50:"#d0e7f8",tint60:"#f3f9fd"},Ra={shade50:"#000c16",shade40:"#00172a",shade30:"#002c4e",shade20:"#003b6a",shade10:"#00467e",primary:"#004e8c",tint10:"#125e9a",tint20:"#286fa8",tint30:"#4a89ba",tint40:"#9abfdc",tint50:"#c7dced",tint60:"#f0f6fa"};var _a={shade50:"#0d1126",shade40:"#182047",shade30:"#2c3c85",shade20:"#3c51b4",shade10:"#4760d5",primary:"#4f6bed",tint10:"#637cef",tint20:"#778df1",tint30:"#93a4f4",tint40:"#c8d1fa",tint50:"#e1e6fc",tint60:"#f7f9fe"},za={shade50:"#00061d",shade40:"#000c36",shade30:"#001665",shade20:"#001e89",shade10:"#0023a2",primary:"#0027b4",tint10:"#173bbd",tint20:"#3050c6",tint30:"#546fd2",tint40:"#a3b2e8",tint50:"#ccd5f3",tint60:"#f2f4fc"},ja={shade50:"#120f25",shade40:"#221d46",shade30:"#3f3682",shade20:"#5649b0",shade10:"#6656d1",primary:"#7160e8",tint10:"#8172eb",tint20:"#9184ee",tint30:"#a79cf1",tint40:"#d2ccf8",tint50:"#e7e4fb",tint60:"#f9f8fe"},Va={shade50:"#0f0717",shade40:"#1c0e2b",shade30:"#341a51",shade20:"#46236e",shade10:"#532982",primary:"#5c2e91",tint10:"#6b3f9e",tint20:"#7c52ab",tint30:"#9470bd",tint40:"#c6b1de",tint50:"#e0d3ed",tint60:"#f7f4fb"};var Wa={shade50:"#160418",shade40:"#29072e",shade30:"#4c0d55",shade20:"#671174",shade10:"#7a1589",primary:"#881798",tint10:"#952aa4",tint20:"#a33fb1",tint30:"#b55fc1",tint40:"#d9a7e0",tint50:"#eaceef",tint60:"#faf2fb"},Ga={shade50:"#1f091d",shade40:"#3a1136",shade30:"#6d2064",shade20:"#932b88",shade10:"#af33a1",primary:"#c239b3",tint10:"#c94cbc",tint20:"#d161c4",tint30:"#da7ed0",tint40:"#edbbe7",tint50:"#f5daf2",tint60:"#fdf5fc"},Xa={shade50:"#1c0b1f",shade40:"#35153a",shade30:"#63276d",shade20:"#863593",shade10:"#9f3faf",primary:"#b146c2",tint10:"#ba58c9",tint20:"#c36bd1",tint30:"#cf87da",tint40:"#e6bfed",tint50:"#f2dcf5",tint60:"#fcf6fd"},Ua={shade50:"#24091b",shade40:"#441232",shade30:"#80215d",shade20:"#ad2d7e",shade10:"#cd3595",primary:"#e43ba6",tint10:"#e750b0",tint20:"#ea66ba",tint30:"#ef85c8",tint40:"#f7c0e3",tint50:"#fbddf0",tint60:"#fef6fb"};var qa={shade50:"#1f0013",shade40:"#390024",shade30:"#6b0043",shade20:"#91005a",shade10:"#ac006b",primary:"#bf0077",tint10:"#c71885",tint20:"#ce3293",tint30:"#d957a8",tint40:"#eca5d1",tint50:"#f5cee6",tint60:"#fcf2f9"},Ka={shade50:"#13000c",shade40:"#240017",shade30:"#43002b",shade20:"#5a003b",shade10:"#6b0045",primary:"#77004d",tint10:"#87105d",tint20:"#98246f",tint30:"#ad4589",tint40:"#d696c0",tint50:"#e9c4dc",tint60:"#faf0f6"},Ya={shade50:"#141313",shade40:"#252323",shade30:"#444241",shade20:"#5d5958",shade10:"#6e6968",primary:"#7a7574",tint10:"#8a8584",tint20:"#9a9594",tint30:"#afabaa",tint40:"#d7d4d4",tint50:"#eae8e8",tint60:"#faf9f9"},Ja={shade50:"#0f0e0e",shade40:"#1c1b1a",shade30:"#343231",shade20:"#474443",shade10:"#54514f",primary:"#5d5a58",tint10:"#706d6b",tint20:"#84817e",tint30:"#9e9b99",tint40:"#cecccb",tint50:"#e5e4e3",tint60:"#f8f8f8"};var Qa={shade50:"#111314",shade40:"#1f2426",shade30:"#3b4447",shade20:"#505c60",shade10:"#5f6d71",primary:"#69797e",tint10:"#79898d",tint20:"#89989d",tint30:"#a0adb2",tint40:"#cdd6d8",tint50:"#e4e9ea",tint60:"#f8f9fa"},Za={shade50:"#090a0b",shade40:"#111315",shade30:"#202427",shade20:"#2b3135",shade10:"#333a3f",primary:"#394146",tint10:"#4d565c",tint20:"#626c72",tint30:"#808a90",tint40:"#bcc3c7",tint50:"#dbdfe1",tint60:"#f6f7f8"};var b={red:Sa,green:eo,darkOrange:Ba,yellow:wa,berry:Ga,lightGreen:Ia,marigold:Fa},K={darkRed:ka,cranberry:Zr,pumpkin:ya,peach:Pa,gold:Aa,brass:Ta,brown:Ca,forest:Ha,seafoam:$a,darkGreen:La,lightTeal:Oa,teal:Da,steel:Ea,blue:Ma,royalBlue:Ra,cornflower:_a,navy:za,lavender:ja,purple:Va,grape:Wa,lilac:Xa,pink:Ua,magenta:qa,plum:Ka,beige:Ya,mink:Ja,platinum:Qa,anchor:Za},m={cranberry:Zr,green:eo,orange:Na};var tr=["red","green","darkOrange","yellow","berry","lightGreen","marigold"],rr=["darkRed","cranberry","pumpkin","peach","gold","brass","brown","forest","seafoam","darkGreen","lightTeal","teal","steel","blue","royalBlue","cornflower","navy","lavender","purple","grape","lilac","pink","magenta","plum","beige","mink","platinum","anchor"];var $={success:"green",warning:"orange",danger:"cranberry"};var it=tr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background1`]:b[e].tint60,[`colorPalette${r}Background2`]:b[e].tint40,[`colorPalette${r}Background3`]:b[e].primary,[`colorPalette${r}Foreground1`]:b[e].shade10,[`colorPalette${r}Foreground2`]:b[e].shade30,[`colorPalette${r}Foreground3`]:b[e].primary,[`colorPalette${r}BorderActive`]:b[e].primary,[`colorPalette${r}Border1`]:b[e].tint40,[`colorPalette${r}Border2`]:b[e].primary};return Object.assign(t,o)},{});it.colorPaletteYellowForeground1=b.yellow.shade30;it.colorPaletteRedForegroundInverted=b.red.tint20;it.colorPaletteGreenForegroundInverted=b.green.tint20;it.colorPaletteYellowForegroundInverted=b.yellow.tint40;var Ls=rr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background2`]:K[e].tint40,[`colorPalette${r}Foreground2`]:K[e].shade30,[`colorPalette${r}BorderActive`]:K[e].primary};return Object.assign(t,o)},{}),ei={...it,...Ls},ke=Object.entries($).reduce((t,[e,r])=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${o}Background1`]:m[r].tint60,[`colorStatus${o}Background2`]:m[r].tint40,[`colorStatus${o}Background3`]:m[r].primary,[`colorStatus${o}Foreground1`]:m[r].shade10,[`colorStatus${o}Foreground2`]:m[r].shade30,[`colorStatus${o}Foreground3`]:m[r].primary,[`colorStatus${o}ForegroundInverted`]:m[r].tint30,[`colorStatus${o}BorderActive`]:m[r].primary,[`colorStatus${o}Border1`]:m[r].tint40,[`colorStatus${o}Border2`]:m[r].primary};return Object.assign(t,n)},{});ke.colorStatusDangerBackground3Hover=m[$.danger].shade10;ke.colorStatusDangerBackground3Pressed=m[$.danger].shade20;ke.colorStatusWarningForeground1=m[$.warning].shade20;ke.colorStatusWarningForeground3=m[$.warning].shade20;ke.colorStatusWarningBorder2=m[$.warning].shade20;var ti=t=>({colorNeutralForeground1:i[14],colorNeutralForeground1Hover:i[14],colorNeutralForeground1Pressed:i[14],colorNeutralForeground1Selected:i[14],colorNeutralForeground2:i[26],colorNeutralForeground2Hover:i[14],colorNeutralForeground2Pressed:i[14],colorNeutralForeground2Selected:i[14],colorNeutralForeground2BrandHover:t[80],colorNeutralForeground2BrandPressed:t[70],colorNeutralForeground2BrandSelected:t[80],colorNeutralForeground3:i[38],colorNeutralForeground3Hover:i[26],colorNeutralForeground3Pressed:i[26],colorNeutralForeground3Selected:i[26],colorNeutralForeground3BrandHover:t[80],colorNeutralForeground3BrandPressed:t[70],colorNeutralForeground3BrandSelected:t[80],colorNeutralForeground4:i[44],colorNeutralForeground5:i[38],colorNeutralForeground5Hover:i[14],colorNeutralForeground5Pressed:i[14],colorNeutralForeground5Selected:i[14],colorNeutralForegroundDisabled:i[74],colorNeutralForegroundInvertedDisabled:A[40],colorBrandForegroundLink:t[70],colorBrandForegroundLinkHover:t[60],colorBrandForegroundLinkPressed:t[40],colorBrandForegroundLinkSelected:t[70],colorNeutralForeground2Link:i[26],colorNeutralForeground2LinkHover:i[14],colorNeutralForeground2LinkPressed:i[14],colorNeutralForeground2LinkSelected:i[14],colorCompoundBrandForeground1:t[80],colorCompoundBrandForeground1Hover:t[70],colorCompoundBrandForeground1Pressed:t[60],colorBrandForeground1:t[80],colorBrandForeground2:t[70],colorBrandForeground2Hover:t[60],colorBrandForeground2Pressed:t[30],colorNeutralForeground1Static:i[14],colorNeutralForegroundStaticInverted:h,colorNeutralForegroundInverted:h,colorNeutralForegroundInvertedHover:h,colorNeutralForegroundInvertedPressed:h,colorNeutralForegroundInvertedSelected:h,colorNeutralForegroundInverted2:h,colorNeutralForegroundOnBrand:h,colorNeutralForegroundInvertedLink:h,colorNeutralForegroundInvertedLinkHover:h,colorNeutralForegroundInvertedLinkPressed:h,colorNeutralForegroundInvertedLinkSelected:h,colorBrandForegroundInverted:t[100],colorBrandForegroundInvertedHover:t[110],colorBrandForegroundInvertedPressed:t[100],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:h,colorNeutralBackground1Hover:i[96],colorNeutralBackground1Pressed:i[88],colorNeutralBackground1Selected:i[92],colorNeutralBackground2:i[98],colorNeutralBackground2Hover:i[94],colorNeutralBackground2Pressed:i[86],colorNeutralBackground2Selected:i[90],colorNeutralBackground3:i[96],colorNeutralBackground3Hover:i[92],colorNeutralBackground3Pressed:i[84],colorNeutralBackground3Selected:i[88],colorNeutralBackground4:i[94],colorNeutralBackground4Hover:i[98],colorNeutralBackground4Pressed:i[96],colorNeutralBackground4Selected:h,colorNeutralBackground5:i[92],colorNeutralBackground5Hover:i[96],colorNeutralBackground5Pressed:i[94],colorNeutralBackground5Selected:i[98],colorNeutralBackground6:i[90],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:i[92],colorNeutralBackground7Pressed:i[84],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:i[99],colorNeutralBackgroundInverted:i[16],colorNeutralBackgroundInvertedHover:i[24],colorNeutralBackgroundInvertedPressed:i[12],colorNeutralBackgroundInvertedSelected:i[22],colorNeutralBackgroundStatic:i[20],colorNeutralBackgroundAlpha:A[50],colorNeutralBackgroundAlpha2:A[80],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:i[96],colorSubtleBackgroundPressed:i[88],colorSubtleBackgroundSelected:i[92],colorSubtleBackgroundLightAlphaHover:A[70],colorSubtleBackgroundLightAlphaPressed:A[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:R[10],colorSubtleBackgroundInvertedPressed:R[30],colorSubtleBackgroundInvertedSelected:R[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:i[94],colorNeutralBackgroundDisabled2:h,colorNeutralBackgroundInvertedDisabled:A[10],colorNeutralStencil1:i[90],colorNeutralStencil2:i[98],colorNeutralStencil1Alpha:R[10],colorNeutralStencil2Alpha:R[5],colorBackgroundOverlay:R[40],colorScrollbarOverlay:R[50],colorBrandBackground:t[80],colorBrandBackgroundHover:t[70],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[80],colorCompoundBrandBackgroundHover:t[70],colorCompoundBrandBackgroundPressed:t[60],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[160],colorBrandBackground2Hover:t[150],colorBrandBackground2Pressed:t[130],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:h,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:i[98],colorNeutralCardBackgroundHover:h,colorNeutralCardBackgroundPressed:i[96],colorNeutralCardBackgroundSelected:i[92],colorNeutralCardBackgroundDisabled:i[94],colorNeutralStrokeAccessible:i[38],colorNeutralStrokeAccessibleHover:i[34],colorNeutralStrokeAccessiblePressed:i[30],colorNeutralStrokeAccessibleSelected:t[80],colorNeutralStroke1:i[82],colorNeutralStroke1Hover:i[78],colorNeutralStroke1Pressed:i[70],colorNeutralStroke1Selected:i[74],colorNeutralStroke2:i[88],colorNeutralStroke3:i[94],colorNeutralStroke4:i[92],colorNeutralStroke4Hover:i[88],colorNeutralStroke4Pressed:i[84],colorNeutralStroke4Selected:i[92],colorNeutralStrokeSubtle:i[88],colorNeutralStrokeOnBrand:h,colorNeutralStrokeOnBrand2:h,colorNeutralStrokeOnBrand2Hover:h,colorNeutralStrokeOnBrand2Pressed:h,colorNeutralStrokeOnBrand2Selected:h,colorBrandStroke1:t[80],colorBrandStroke2:t[140],colorBrandStroke2Hover:t[120],colorBrandStroke2Pressed:t[80],colorBrandStroke2Contrast:t[140],colorCompoundBrandStroke:t[80],colorCompoundBrandStrokeHover:t[70],colorCompoundBrandStrokePressed:t[60],colorNeutralStrokeDisabled:i[88],colorNeutralStrokeDisabled2:i[92],colorNeutralStrokeInvertedDisabled:A[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:R[5],colorNeutralStrokeAlpha2:A[20],colorStrokeFocus1:h,colorStrokeFocus2:Le,colorNeutralShadowAmbient:"rgba(0,0,0,0.12)",colorNeutralShadowKey:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.06)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.07)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.20)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.24)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var st={borderRadiusNone:"0",borderRadiusSmall:"2px",borderRadiusMedium:"4px",borderRadiusLarge:"6px",borderRadiusXLarge:"8px",borderRadius2XLarge:"12px",borderRadius3XLarge:"16px",borderRadius4XLarge:"24px",borderRadius5XLarge:"32px",borderRadius6XLarge:"40px",borderRadiusCircular:"10000px"};var or={curveAccelerateMax:"cubic-bezier(0.9,0.1,1,0.2)",curveAccelerateMid:"cubic-bezier(1,0,1,1)",curveAccelerateMin:"cubic-bezier(0.8,0,0.78,1)",curveDecelerateMax:"cubic-bezier(0.1,0.9,0.2,1)",curveDecelerateMid:"cubic-bezier(0,0,0,1)",curveDecelerateMin:"cubic-bezier(0.33,0,0.1,1)",curveEasyEaseMax:"cubic-bezier(0.8,0,0.2,1)",curveEasyEase:"cubic-bezier(0.33,0,0.67,1)",curveLinear:"cubic-bezier(0,0,1,1)"};var nr={durationUltraFast:"50ms",durationFaster:"100ms",durationFast:"150ms",durationNormal:"200ms",durationGentle:"250ms",durationSlow:"300ms",durationSlower:"400ms",durationUltraSlow:"500ms"};var ct={fontSizeBase100:"10px",fontSizeBase200:"12px",fontSizeBase300:"14px",fontSizeBase400:"16px",fontSizeBase500:"20px",fontSizeBase600:"24px",fontSizeHero700:"28px",fontSizeHero800:"32px",fontSizeHero900:"40px",fontSizeHero1000:"68px"},lt={lineHeightBase100:"14px",lineHeightBase200:"16px",lineHeightBase300:"20px",lineHeightBase400:"22px",lineHeightBase500:"28px",lineHeightBase600:"32px",lineHeightHero700:"36px",lineHeightHero800:"40px",lineHeightHero900:"52px",lineHeightHero1000:"92px"},dt={fontWeightRegular:400,fontWeightMedium:500,fontWeightSemibold:600,fontWeightBold:700},ut={fontFamilyBase:"'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",fontFamilyMonospace:"Consolas, 'Courier New', Courier, monospace",fontFamilyNumeric:"Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"};var P={none:"0",xxs:"2px",xs:"4px",sNudge:"6px",s:"8px",mNudge:"10px",m:"12px",l:"16px",xl:"20px",xxl:"24px",xxxl:"32px"},ar={spacingHorizontalNone:P.none,spacingHorizontalXXS:P.xxs,spacingHorizontalXS:P.xs,spacingHorizontalSNudge:P.sNudge,spacingHorizontalS:P.s,spacingHorizontalMNudge:P.mNudge,spacingHorizontalM:P.m,spacingHorizontalL:P.l,spacingHorizontalXL:P.xl,spacingHorizontalXXL:P.xxl,spacingHorizontalXXXL:P.xxxl},ir={spacingVerticalNone:P.none,spacingVerticalXXS:P.xxs,spacingVerticalXS:P.xs,spacingVerticalSNudge:P.sNudge,spacingVerticalS:P.s,spacingVerticalMNudge:P.mNudge,spacingVerticalM:P.m,spacingVerticalL:P.l,spacingVerticalXL:P.xl,spacingVerticalXXL:P.xxl,spacingVerticalXXXL:P.xxxl};var pt={strokeWidthThin:"1px",strokeWidthThick:"2px",strokeWidthThicker:"3px",strokeWidthThickest:"4px"};function Oe(t,e,r=""){return{[`shadow2${r}`]:`0 0 2px ${t}, 0 1px 2px ${e}`,[`shadow4${r}`]:`0 0 2px ${t}, 0 2px 4px ${e}`,[`shadow8${r}`]:`0 0 2px ${t}, 0 4px 8px ${e}`,[`shadow16${r}`]:`0 0 2px ${t}, 0 8px 16px ${e}`,[`shadow28${r}`]:`0 0 8px ${t}, 0 14px 28px ${e}`,[`shadow64${r}`]:`0 0 8px ${t}, 0 32px 64px ${e}`}}var ri=t=>{let e=ti(t);return{...st,...ct,...lt,...ut,...dt,...pt,...ar,...ir,...nr,...or,...e,...ei,...ke,...Oe(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Oe(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var sr={10:"#061724",20:"#082338",30:"#0a2e4a",40:"#0c3b5e",50:"#0e4775",60:"#0f548c",70:"#115ea3",80:"#0f6cbd",90:"#2886de",100:"#479ef5",110:"#62abf5",120:"#77b7f7",130:"#96c6fa",140:"#b4d6fa",150:"#cfe4fa",160:"#ebf3fc"};var Y=tr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background1`]:b[e].shade40,[`colorPalette${r}Background2`]:b[e].shade30,[`colorPalette${r}Background3`]:b[e].primary,[`colorPalette${r}Foreground1`]:b[e].tint30,[`colorPalette${r}Foreground2`]:b[e].tint40,[`colorPalette${r}Foreground3`]:b[e].tint20,[`colorPalette${r}BorderActive`]:b[e].tint30,[`colorPalette${r}Border1`]:b[e].primary,[`colorPalette${r}Border2`]:b[e].tint20};return Object.assign(t,o)},{});Y.colorPaletteRedForeground3=b.red.tint30;Y.colorPaletteRedBorder2=b.red.tint30;Y.colorPaletteGreenForeground3=b.green.tint40;Y.colorPaletteGreenBorder2=b.green.tint40;Y.colorPaletteDarkOrangeForeground3=b.darkOrange.tint30;Y.colorPaletteDarkOrangeBorder2=b.darkOrange.tint30;Y.colorPaletteRedForegroundInverted=b.red.primary;Y.colorPaletteGreenForegroundInverted=b.green.primary;Y.colorPaletteYellowForegroundInverted=b.yellow.shade30;var to=rr.reduce((t,e)=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),o={[`colorPalette${r}Background2`]:K[e].shade30,[`colorPalette${r}Foreground2`]:K[e].tint40,[`colorPalette${r}BorderActive`]:K[e].tint30};return Object.assign(t,o)},{});to.colorPaletteDarkRedBackground2=K.darkRed.shade20;to.colorPalettePlumBackground2=K.plum.shade20;var oi={...Y,...to},ae=Object.entries($).reduce((t,[e,r])=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${o}Background1`]:m[r].shade40,[`colorStatus${o}Background2`]:m[r].shade30,[`colorStatus${o}Background3`]:m[r].primary,[`colorStatus${o}Foreground1`]:m[r].tint30,[`colorStatus${o}Foreground2`]:m[r].tint40,[`colorStatus${o}Foreground3`]:m[r].tint20,[`colorStatus${o}BorderActive`]:m[r].tint30,[`colorStatus${o}ForegroundInverted`]:m[r].shade10,[`colorStatus${o}Border1`]:m[r].primary,[`colorStatus${o}Border2`]:m[r].tint20};return Object.assign(t,n)},{});ae.colorStatusDangerBackground3Hover=m[$.danger].shade10;ae.colorStatusDangerBackground3Pressed=m[$.danger].shade20;ae.colorStatusDangerForeground3=m[$.danger].tint40;ae.colorStatusDangerBorder2=m[$.danger].tint30;ae.colorStatusSuccessForeground3=m[$.success].tint40;ae.colorStatusSuccessBorder2=m[$.success].tint40;ae.colorStatusWarningForegroundInverted=m[$.warning].shade20;var ht=ri(sr);var ni=t=>({colorNeutralForeground1:h,colorNeutralForeground1Hover:h,colorNeutralForeground1Pressed:h,colorNeutralForeground1Selected:h,colorNeutralForeground2:i[84],colorNeutralForeground2Hover:h,colorNeutralForeground2Pressed:h,colorNeutralForeground2Selected:h,colorNeutralForeground2BrandHover:t[100],colorNeutralForeground2BrandPressed:t[90],colorNeutralForeground2BrandSelected:t[100],colorNeutralForeground3:i[68],colorNeutralForeground3Hover:i[84],colorNeutralForeground3Pressed:i[84],colorNeutralForeground3Selected:i[84],colorNeutralForeground3BrandHover:t[100],colorNeutralForeground3BrandPressed:t[90],colorNeutralForeground3BrandSelected:t[100],colorNeutralForeground4:i[60],colorNeutralForeground5:i[68],colorNeutralForeground5Hover:h,colorNeutralForeground5Pressed:h,colorNeutralForeground5Selected:h,colorNeutralForegroundDisabled:i[36],colorNeutralForegroundInvertedDisabled:A[40],colorBrandForegroundLink:t[100],colorBrandForegroundLinkHover:t[110],colorBrandForegroundLinkPressed:t[90],colorBrandForegroundLinkSelected:t[100],colorNeutralForeground2Link:i[84],colorNeutralForeground2LinkHover:h,colorNeutralForeground2LinkPressed:h,colorNeutralForeground2LinkSelected:h,colorCompoundBrandForeground1:t[100],colorCompoundBrandForeground1Hover:t[110],colorCompoundBrandForeground1Pressed:t[90],colorBrandForeground1:t[100],colorBrandForeground2:t[110],colorBrandForeground2Hover:t[130],colorBrandForeground2Pressed:t[160],colorNeutralForeground1Static:i[14],colorNeutralForegroundStaticInverted:h,colorNeutralForegroundInverted:i[14],colorNeutralForegroundInvertedHover:i[14],colorNeutralForegroundInvertedPressed:i[14],colorNeutralForegroundInvertedSelected:i[14],colorNeutralForegroundInverted2:i[14],colorNeutralForegroundOnBrand:h,colorNeutralForegroundInvertedLink:h,colorNeutralForegroundInvertedLinkHover:h,colorNeutralForegroundInvertedLinkPressed:h,colorNeutralForegroundInvertedLinkSelected:h,colorBrandForegroundInverted:t[80],colorBrandForegroundInvertedHover:t[70],colorBrandForegroundInvertedPressed:t[60],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:i[16],colorNeutralBackground1Hover:i[24],colorNeutralBackground1Pressed:i[12],colorNeutralBackground1Selected:i[22],colorNeutralBackground2:i[12],colorNeutralBackground2Hover:i[20],colorNeutralBackground2Pressed:i[8],colorNeutralBackground2Selected:i[18],colorNeutralBackground3:i[8],colorNeutralBackground3Hover:i[16],colorNeutralBackground3Pressed:i[4],colorNeutralBackground3Selected:i[14],colorNeutralBackground4:i[4],colorNeutralBackground4Hover:i[12],colorNeutralBackground4Pressed:Le,colorNeutralBackground4Selected:i[10],colorNeutralBackground5:Le,colorNeutralBackground5Hover:i[8],colorNeutralBackground5Pressed:i[2],colorNeutralBackground5Selected:i[6],colorNeutralBackground6:i[20],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:i[10],colorNeutralBackground7Pressed:i[4],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:i[16],colorNeutralBackgroundInverted:h,colorNeutralBackgroundInvertedHover:i[96],colorNeutralBackgroundInvertedPressed:i[88],colorNeutralBackgroundInvertedSelected:i[92],colorNeutralBackgroundStatic:i[24],colorNeutralBackgroundAlpha:ba[50],colorNeutralBackgroundAlpha2:xa[70],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:i[22],colorSubtleBackgroundPressed:i[18],colorSubtleBackgroundSelected:i[20],colorSubtleBackgroundLightAlphaHover:Qr[80],colorSubtleBackgroundLightAlphaPressed:Qr[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:R[10],colorSubtleBackgroundInvertedPressed:R[30],colorSubtleBackgroundInvertedSelected:R[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:i[8],colorNeutralBackgroundDisabled2:i[16],colorNeutralBackgroundInvertedDisabled:A[10],colorNeutralStencil1:i[34],colorNeutralStencil2:i[20],colorNeutralStencil1Alpha:A[10],colorNeutralStencil2Alpha:A[5],colorBackgroundOverlay:R[50],colorScrollbarOverlay:A[60],colorBrandBackground:t[70],colorBrandBackgroundHover:t[80],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[100],colorCompoundBrandBackgroundHover:t[110],colorCompoundBrandBackgroundPressed:t[90],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[20],colorBrandBackground2Hover:t[40],colorBrandBackground2Pressed:t[10],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:h,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:i[20],colorNeutralCardBackgroundHover:i[24],colorNeutralCardBackgroundPressed:i[18],colorNeutralCardBackgroundSelected:i[22],colorNeutralCardBackgroundDisabled:i[8],colorNeutralStrokeAccessible:i[68],colorNeutralStrokeAccessibleHover:i[74],colorNeutralStrokeAccessiblePressed:i[70],colorNeutralStrokeAccessibleSelected:t[100],colorNeutralStroke1:i[40],colorNeutralStroke1Hover:i[46],colorNeutralStroke1Pressed:i[42],colorNeutralStroke1Selected:i[44],colorNeutralStroke2:i[32],colorNeutralStroke3:i[24],colorNeutralStroke4:i[24],colorNeutralStroke4Hover:i[18],colorNeutralStroke4Pressed:i[14],colorNeutralStroke4Selected:i[24],colorNeutralStrokeSubtle:i[4],colorNeutralStrokeOnBrand:i[16],colorNeutralStrokeOnBrand2:h,colorNeutralStrokeOnBrand2Hover:h,colorNeutralStrokeOnBrand2Pressed:h,colorNeutralStrokeOnBrand2Selected:h,colorBrandStroke1:t[100],colorBrandStroke2:t[50],colorBrandStroke2Hover:t[50],colorBrandStroke2Pressed:t[30],colorBrandStroke2Contrast:t[50],colorCompoundBrandStroke:t[100],colorCompoundBrandStrokeHover:t[110],colorCompoundBrandStrokePressed:t[90],colorNeutralStrokeDisabled:i[26],colorNeutralStrokeDisabled2:i[24],colorNeutralStrokeInvertedDisabled:A[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:A[10],colorNeutralStrokeAlpha2:A[20],colorStrokeFocus1:Le,colorStrokeFocus2:h,colorNeutralShadowAmbient:"rgba(0,0,0,0.24)",colorNeutralShadowKey:"rgba(0,0,0,0.28)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.12)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.40)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.48)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var ai=t=>{let e=ni(t);return{...st,...ct,...lt,...ut,...dt,...pt,...ar,...ir,...nr,...or,...e,...oi,...ae,...Oe(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...Oe(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var gt=ai(sr);var ii=matchMedia("(prefers-color-scheme: dark)");function si(){va(ii.matches?gt:ht)}si();ii.addEventListener("change",si);})();
