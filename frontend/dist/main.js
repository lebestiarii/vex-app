var Qi=[null],ol=[!1],Ur=1,sM=null,Ae=Symbol("SIGNAL");function H(t){let e=Qi[0];return Qi[0]=t,e}function il(){return Qi[0]}var or={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function An(t){if(ol[0])throw new Error("");let e=Qi[0];if(e===null)return;e.consumerOnSignalRead(t);let n=e.producersTail;if(n!==void 0&&n.producer===t)return;let r,o=e.recomputing;if(o&&(r=n!==void 0?n.nextProducer:e.producers,r!==void 0&&r.producer===t)){e.producersTail=r,r.lastReadVersion=t.version,r.knownValidAtEpoch=Ur;return}let i=t.consumersTail;if(i!==void 0&&i.consumer===e&&(!o||i.knownValidAtEpoch===Ur))return;let s=Lo(e),a={producer:t,consumer:e,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:Ur,lastReadVersion:t.version,nextConsumer:void 0};e.producersTail=a,n!==void 0?n.nextProducer=a:e.producers=a,s&&_y(t,a)}function by(){Ur++}function ir(t){if(!(Lo(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Ur)){if(!t.producerMustRecompute(t)&&!Ki(t)){Fo(t);return}t.producerRecomputeValue(t),Fo(t)}}function Ju(t){if(t.consumers===void 0)return;let e=ol[0];ol[0]=!0;try{for(let n=t.consumers;n!==void 0;n=n.nextConsumer){let r=n.consumer;r.dirty||aM(r)}}finally{ol[0]=e}}function Xu(){return Qi[0]?.consumerAllowSignalWrites!==!1}function aM(t){t.dirty=!0,Ju(t),t.consumerMarkedDirty?.(t)}function Fo(t){t.dirty=!1,t.lastCleanEpoch=Ur}function sr(t){return t&&Cy(t),H(t)}function Cy(t){if(t.producersTail?.knownValidAtEpoch===Ur){let e=t.producers;for(;e!==void 0;)e.knownValidAtEpoch=null,e=e.nextProducer}t.producersTail=void 0,t.recomputing=!0}function Wr(t,e){H(e),t&&xy(t)}function xy(t){t.recomputing=!1;let e=t.producersTail,n=e!==void 0?e.nextProducer:t.producers;if(n!==void 0){if(Lo(t))do n=ep(n);while(n!==void 0);e!==void 0?e.nextProducer=void 0:t.producers=void 0}}function Ki(t){for(let e=t.producers;e!==void 0;e=e.nextProducer){let n=e.producer,r=e.lastReadVersion;if(r!==n.version||(ir(n),r!==n.version))return!0}return!1}function ar(t){if(Lo(t)){let e=t.producers;for(;e!==void 0;)e=ep(e)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function _y(t,e){let n=t.consumersTail,r=Lo(t);if(n!==void 0?(e.nextConsumer=n.nextConsumer,n.nextConsumer=e):(e.nextConsumer=void 0,t.consumers=e),e.prevConsumer=n,t.consumersTail=e,!r)for(let o=t.producers;o!==void 0;o=o.nextProducer)_y(o.producer,o)}function ep(t){let e=t.producer,n=t.nextProducer,r=t.nextConsumer,o=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:e.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(e.consumers=r,!Lo(e)){let i=e.producers;for(;i!==void 0;)i=ep(i)}return n}function Lo(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function Ji(t){sM?.(t)}function Xi(t,e){return Object.is(t,e)}function es(t,e){let n=Object.create(lM);n.computation=t,e!==void 0&&(n.equal=e);let r=()=>{if(ir(n),An(n),n.value===jt)throw n.error;return n.value};return r[Ae]=n,Ji(n),r}var zr=Symbol("UNSET"),Gr=Symbol("COMPUTING"),jt=Symbol("ERRORED"),lM={...or,value:zr,dirty:!0,error:null,equal:Xi,kind:"computed",producerMustRecompute(t){return t.value===zr||t.value===Gr},producerRecomputeValue(t){if(t.value===Gr)throw new Error("");let e=t.value;t.value=Gr;let n=sr(t),r,o=!1;try{r=t.computation(),H(null),o=e!==zr&&e!==jt&&r!==jt&&t.equal(e,r),t.error=null}catch(i){r=jt,t.error=i}finally{Wr(t,n)}if(o){t.value=e;return}t.value=r,t.version++}};function cM(){throw new Error}var wy=cM;function Dy(t){wy(t)}function tp(t){wy=t}var dM=null;function np(t,e){let n=Object.create(ts);n.value=t,e!==void 0&&(n.equal=e);let r=()=>Ey(n);return r[Ae]=n,Ji(n),[r,s=>On(n,s),s=>sl(n,s)]}function Ey(t){return An(t),t.value}function On(t,e){Xu()||Dy(t),t.equal(t.value,e)||(t.value=e,uM(t))}function sl(t,e){Xu()||Dy(t),On(t,e(t.value))}var ts={...or,equal:Xi,value:void 0,kind:"signal"};function uM(t){t.version++,by(),Ju(t),dM?.(t)}var rp={...or,consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"};function op(t){if(t.dirty=!1,t.version>0&&!Ki(t))return;t.version++;let e=sr(t);try{t.cleanup(),t.fn()}finally{Wr(t,e)}}var ip=[void 0];function al(){return ip[0]}function cn(t){let e=ip[0];return ip[0]=t,e}var Sy=Symbol("NotFound");function Vo(t){return t===Sy||t?.name==="\u0275NotFound"}function sp(t,e,n){let r=Object.create(pM);r.source=t,r.computation=e,n!=null&&(r.equal=n);let i=()=>{if(ir(r),An(r),r.value===jt)throw r.error;return r.value};return i[Ae]=r,Ji(r),i}function ap(t,e){ir(t),On(t,e),Fo(t),t.error=null}function My(t,e){if(ir(t),t.value===jt)throw t.error;sl(t,e),Fo(t)}var pM={...or,value:zr,dirty:!0,error:null,equal:Xi,kind:"linkedSignal",producerMustRecompute(t){return t.value===zr||t.value===Gr},producerRecomputeValue(t){if(t.value===Gr)throw new Error("");let e=t.value;t.value=Gr;let n=sr(t),r,o=!1;try{let i=t.source(),s=e!==zr&&e!==jt,a=s?{source:t.sourceValue,value:e}:void 0;r=t.computation(i,a),t.sourceValue=i,H(null),o=s&&r!==jt&&t.equal(e,r),t.error=null}catch(i){r=jt,t.error=i}finally{Wr(t,n)}if(o){t.value=e;return}t.value=r,t.version++}};function Iy(t){let e=H(null);try{return t()}finally{H(e)}}var lp=function(t,e){return lp=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(n[o]=r[o])},lp(t,e)};function dn(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");lp(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}function Ty(t,e,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(d){try{c(r.next(d))}catch(u){s(u)}}function l(d){try{c(r.throw(d))}catch(u){s(u)}}function c(d){d.done?i(d.value):o(d.value).then(a,l)}c((r=r.apply(t,e||[])).next())})}function ll(t,e){var n={label:0,sent:function(){if(i[0]&1)throw i[1];return i[1]},trys:[],ops:[]},r,o,i,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(c){return function(d){return l([c,d])}}function l(c){if(r)throw new TypeError("Generator is already executing.");for(;s&&(s=0,c[0]&&(n=0)),n;)try{if(r=1,o&&(i=c[0]&2?o.return:c[0]?o.throw||((i=o.return)&&i.call(o),0):o.next)&&!(i=i.call(o,c[1])).done)return i;switch(o=0,i&&(c=[c[0]&2,i.value]),c[0]){case 0:case 1:i=c;break;case 4:return n.label++,{value:c[1],done:!1};case 5:n.label++,o=c[1],c=[0];continue;case 7:c=n.ops.pop(),n.trys.pop();continue;default:if(i=n.trys,!(i=i.length>0&&i[i.length-1])&&(c[0]===6||c[0]===2)){n=0;continue}if(c[0]===3&&(!i||c[1]>i[0]&&c[1]<i[3])){n.label=c[1];break}if(c[0]===6&&n.label<i[1]){n.label=i[1],i=c;break}if(i&&n.label<i[2]){n.label=i[2],n.ops.push(c);break}i[2]&&n.ops.pop(),n.trys.pop();continue}c=e.call(t,n)}catch(d){c=[6,d],o=0}finally{r=i=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}}function Pn(t){var e=typeof Symbol=="function"&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function lr(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),o,i=[],s;try{for(;(e===void 0||e-- >0)&&!(o=r.next()).done;)i.push(o.value)}catch(a){s={error:a}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return i}function cr(t,e,n){if(n||arguments.length===2)for(var r=0,o=e.length,i;r<o;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}function qr(t){return this instanceof qr?(this.v=t,this):new qr(t)}function Ny(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=n.apply(t,e||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),o[Symbol.asyncIterator]=function(){return this},o;function s(h){return function(b){return Promise.resolve(b).then(h,u)}}function a(h,b){r[h]&&(o[h]=function(x){return new Promise(function(T,B){i.push([h,x,T,B])>1||l(h,x)})},b&&(o[h]=b(o[h])))}function l(h,b){try{c(r[h](b))}catch(x){f(i[0][3],x)}}function c(h){h.value instanceof qr?Promise.resolve(h.value.v).then(d,u):f(i[0][2],h)}function d(h){l("next",h)}function u(h){l("throw",h)}function f(h,b){h(b),i.shift(),i.length&&l(i[0][0],i[0][1])}}function ky(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],n;return e?e.call(t):(t=typeof Pn=="function"?Pn(t):t[Symbol.iterator](),n={},r("next"),r("throw"),r("return"),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=t[i]&&function(s){return new Promise(function(a,l){s=t[i](s),o(a,l,s.done,s.value)})}}function o(i,s,a,l){Promise.resolve(l).then(function(c){i({value:c,done:a})},s)}}function _e(t){return typeof t=="function"}function cl(t){var e=function(r){Error.call(r),r.stack=new Error().stack},n=t(e);return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var dl=cl(function(t){return function(n){t(this),this.message=n?n.length+` errors occurred during unsubscription:
`+n.map(function(r,o){return o+1+") "+r.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=n}});function ns(t,e){if(t){var n=t.indexOf(e);0<=n&&t.splice(n,1)}}var ht=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return t.prototype.unsubscribe=function(){var e,n,r,o,i;if(!this.closed){this.closed=!0;var s=this._parentage;if(s)if(this._parentage=null,Array.isArray(s))try{for(var a=Pn(s),l=a.next();!l.done;l=a.next()){var c=l.value;c.remove(this)}}catch(x){e={error:x}}finally{try{l&&!l.done&&(n=a.return)&&n.call(a)}finally{if(e)throw e.error}}else s.remove(this);var d=this.initialTeardown;if(_e(d))try{d()}catch(x){i=x instanceof dl?x.errors:[x]}var u=this._finalizers;if(u){this._finalizers=null;try{for(var f=Pn(u),h=f.next();!h.done;h=f.next()){var b=h.value;try{Ay(b)}catch(x){i=i??[],x instanceof dl?i=cr(cr([],lr(i)),lr(x.errors)):i.push(x)}}}catch(x){r={error:x}}finally{try{h&&!h.done&&(o=f.return)&&o.call(f)}finally{if(r)throw r.error}}}if(i)throw new dl(i)}},t.prototype.add=function(e){var n;if(e&&e!==this)if(this.closed)Ay(e);else{if(e instanceof t){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(e)}},t.prototype._hasParent=function(e){var n=this._parentage;return n===e||Array.isArray(n)&&n.includes(e)},t.prototype._addParent=function(e){var n=this._parentage;this._parentage=Array.isArray(n)?(n.push(e),n):n?[n,e]:e},t.prototype._removeParent=function(e){var n=this._parentage;n===e?this._parentage=null:Array.isArray(n)&&ns(n,e)},t.prototype.remove=function(e){var n=this._finalizers;n&&ns(n,e),e instanceof t&&e._removeParent(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})();var cp=ht.EMPTY;function ul(t){return t instanceof ht||t&&"closed"in t&&_e(t.remove)&&_e(t.add)&&_e(t.unsubscribe)}function Ay(t){_e(t)?t():t.unsubscribe()}var Zt={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var jo={setTimeout:function(t,e){for(var n=[],r=2;r<arguments.length;r++)n[r-2]=arguments[r];var o=jo.delegate;return o?.setTimeout?o.setTimeout.apply(o,cr([t,e],lr(n))):setTimeout.apply(void 0,cr([t,e],lr(n)))},clearTimeout:function(t){var e=jo.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function pl(t){jo.setTimeout(function(){var e=Zt.onUnhandledError;if(e)e(t);else throw t})}function dp(){}var Oy=(function(){return up("C",void 0,void 0)})();function Py(t){return up("E",void 0,t)}function Ry(t){return up("N",t,void 0)}function up(t,e,n){return{kind:t,value:e,error:n}}var Yr=null;function Bo(t){if(Zt.useDeprecatedSynchronousErrorHandling){var e=!Yr;if(e&&(Yr={errorThrown:!1,error:null}),t(),e){var n=Yr,r=n.errorThrown,o=n.error;if(Yr=null,r)throw o}}else t()}function Fy(t){Zt.useDeprecatedSynchronousErrorHandling&&Yr&&(Yr.errorThrown=!0,Yr.error=t)}var rs=(function(t){dn(e,t);function e(n){var r=t.call(this)||this;return r.isStopped=!1,n?(r.destination=n,ul(n)&&n.add(r)):r.destination=mM,r}return e.create=function(n,r,o){return new hl(n,r,o)},e.prototype.next=function(n){this.isStopped?fp(Ry(n),this):this._next(n)},e.prototype.error=function(n){this.isStopped?fp(Py(n),this):(this.isStopped=!0,this._error(n))},e.prototype.complete=function(){this.isStopped?fp(Oy,this):(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(n){this.destination.next(n)},e.prototype._error=function(n){try{this.destination.error(n)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(ht);var fM=Function.prototype.bind;function pp(t,e){return fM.call(t,e)}var hM=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var n=this.partialObserver;if(n.next)try{n.next(e)}catch(r){fl(r)}},t.prototype.error=function(e){var n=this.partialObserver;if(n.error)try{n.error(e)}catch(r){fl(r)}else fl(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(n){fl(n)}},t})(),hl=(function(t){dn(e,t);function e(n,r,o){var i=t.call(this)||this,s;if(_e(n)||!n)s={next:n??void 0,error:r??void 0,complete:o??void 0};else{var a;i&&Zt.useDeprecatedNextContext?(a=Object.create(n),a.unsubscribe=function(){return i.unsubscribe()},s={next:n.next&&pp(n.next,a),error:n.error&&pp(n.error,a),complete:n.complete&&pp(n.complete,a)}):s=n}return i.destination=new hM(s),i}return e})(rs);function fl(t){Zt.useDeprecatedSynchronousErrorHandling?Fy(t):pl(t)}function gM(t){throw t}function fp(t,e){var n=Zt.onStoppedNotification;n&&jo.setTimeout(function(){return n(t,e)})}var mM={closed:!0,next:dp,error:gM,complete:dp};var Ho=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function Ly(t){return t}function Vy(t){return t.length===0?Ly:t.length===1?t[0]:function(n){return t.reduce(function(r,o){return o(r)},n)}}var Le=(function(){function t(e){e&&(this._subscribe=e)}return t.prototype.lift=function(e){var n=new t;return n.source=this,n.operator=e,n},t.prototype.subscribe=function(e,n,r){var o=this,i=yM(e)?e:new hl(e,n,r);return Bo(function(){var s=o,a=s.operator,l=s.source;i.add(a?a.call(i,l):l?o._subscribe(i):o._trySubscribe(i))}),i},t.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(n){e.error(n)}},t.prototype.forEach=function(e,n){var r=this;return n=jy(n),new n(function(o,i){var s=new hl({next:function(a){try{e(a)}catch(l){i(l),s.unsubscribe()}},error:i,complete:o});r.subscribe(s)})},t.prototype._subscribe=function(e){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(e)},t.prototype[Ho]=function(){return this},t.prototype.pipe=function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return Vy(e)(this)},t.prototype.toPromise=function(e){var n=this;return e=jy(e),new e(function(r,o){var i;n.subscribe(function(s){return i=s},function(s){return o(s)},function(){return r(i)})})},t.create=function(e){return new t(e)},t})();function jy(t){var e;return(e=t??Zt.Promise)!==null&&e!==void 0?e:Promise}function vM(t){return t&&_e(t.next)&&_e(t.error)&&_e(t.complete)}function yM(t){return t&&t instanceof rs||vM(t)&&ul(t)}function bM(t){return _e(t?.lift)}function $o(t){return function(e){if(bM(e))return e.lift(function(n){try{return t(n,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function Uo(t,e,n,r,o){return new CM(t,e,n,r,o)}var CM=(function(t){dn(e,t);function e(n,r,o,i,s,a){var l=t.call(this,n)||this;return l.onFinalize=s,l.shouldUnsubscribe=a,l._next=r?function(c){try{r(c)}catch(d){n.error(d)}}:t.prototype._next,l._error=i?function(c){try{i(c)}catch(d){n.error(d)}finally{this.unsubscribe()}}:t.prototype._error,l._complete=o?function(){try{o()}catch(c){n.error(c)}finally{this.unsubscribe()}}:t.prototype._complete,l}return e.prototype.unsubscribe=function(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var r=this.closed;t.prototype.unsubscribe.call(this),!r&&((n=this.onFinalize)===null||n===void 0||n.call(this))}},e})(rs);var By=cl(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}});var kt=(function(t){dn(e,t);function e(){var n=t.call(this)||this;return n.closed=!1,n.currentObservers=null,n.observers=[],n.isStopped=!1,n.hasError=!1,n.thrownError=null,n}return e.prototype.lift=function(n){var r=new Hy(this,this);return r.operator=n,r},e.prototype._throwIfClosed=function(){if(this.closed)throw new By},e.prototype.next=function(n){var r=this;Bo(function(){var o,i;if(r._throwIfClosed(),!r.isStopped){r.currentObservers||(r.currentObservers=Array.from(r.observers));try{for(var s=Pn(r.currentObservers),a=s.next();!a.done;a=s.next()){var l=a.value;l.next(n)}}catch(c){o={error:c}}finally{try{a&&!a.done&&(i=s.return)&&i.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(n){var r=this;Bo(function(){if(r._throwIfClosed(),!r.isStopped){r.hasError=r.isStopped=!0,r.thrownError=n;for(var o=r.observers;o.length;)o.shift().error(n)}})},e.prototype.complete=function(){var n=this;Bo(function(){if(n._throwIfClosed(),!n.isStopped){n.isStopped=!0;for(var r=n.observers;r.length;)r.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0},enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(n){return this._throwIfClosed(),t.prototype._trySubscribe.call(this,n)},e.prototype._subscribe=function(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)},e.prototype._innerSubscribe=function(n){var r=this,o=this,i=o.hasError,s=o.isStopped,a=o.observers;return i||s?cp:(this.currentObservers=null,a.push(n),new ht(function(){r.currentObservers=null,ns(a,n)}))},e.prototype._checkFinalizedStatuses=function(n){var r=this,o=r.hasError,i=r.thrownError,s=r.isStopped;o?n.error(i):s&&n.complete()},e.prototype.asObservable=function(){var n=new Le;return n.source=this,n},e.create=function(n,r){return new Hy(n,r)},e})(Le);var Hy=(function(t){dn(e,t);function e(n,r){var o=t.call(this)||this;return o.destination=n,o.source=r,o}return e.prototype.next=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.next)===null||o===void 0||o.call(r,n)},e.prototype.error=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.error)===null||o===void 0||o.call(r,n)},e.prototype.complete=function(){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||r===void 0||r.call(n)},e.prototype._subscribe=function(n){var r,o;return(o=(r=this.source)===null||r===void 0?void 0:r.subscribe(n))!==null&&o!==void 0?o:cp},e})(kt);var hp=(function(t){dn(e,t);function e(n){var r=t.call(this)||this;return r._value=n,r}return Object.defineProperty(e.prototype,"value",{get:function(){return this.getValue()},enumerable:!1,configurable:!0}),e.prototype._subscribe=function(n){var r=t.prototype._subscribe.call(this,n);return!r.closed&&n.next(this._value),r},e.prototype.getValue=function(){var n=this,r=n.hasError,o=n.thrownError,i=n._value;if(r)throw o;return this._throwIfClosed(),i},e.prototype.next=function(n){t.prototype.next.call(this,this._value=n)},e})(kt);function xM(t){return t[t.length-1]}function $y(t){return _e(xM(t))?t.pop():void 0}var gl=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function ml(t){return _e(t?.then)}function vl(t){return _e(t[Ho])}function yl(t){return Symbol.asyncIterator&&_e(t?.[Symbol.asyncIterator])}function bl(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function _M(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Cl=_M();function xl(t){return _e(t?.[Cl])}function _l(t){return Ny(this,arguments,function(){var n,r,o,i;return ll(this,function(s){switch(s.label){case 0:n=t.getReader(),s.label=1;case 1:s.trys.push([1,,9,10]),s.label=2;case 2:return[4,qr(n.read())];case 3:return r=s.sent(),o=r.value,i=r.done,i?[4,qr(void 0)]:[3,5];case 4:return[2,s.sent()];case 5:return[4,qr(o)];case 6:return[4,s.sent()];case 7:return s.sent(),[3,2];case 8:return[3,10];case 9:return n.releaseLock(),[7];case 10:return[2]}})})}function wl(t){return _e(t?.getReader)}function dr(t){if(t instanceof Le)return t;if(t!=null){if(vl(t))return wM(t);if(gl(t))return DM(t);if(ml(t))return EM(t);if(yl(t))return Uy(t);if(xl(t))return SM(t);if(wl(t))return MM(t)}throw bl(t)}function wM(t){return new Le(function(e){var n=t[Ho]();if(_e(n.subscribe))return n.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function DM(t){return new Le(function(e){for(var n=0;n<t.length&&!e.closed;n++)e.next(t[n]);e.complete()})}function EM(t){return new Le(function(e){t.then(function(n){e.closed||(e.next(n),e.complete())},function(n){return e.error(n)}).then(null,pl)})}function SM(t){return new Le(function(e){var n,r;try{for(var o=Pn(t),i=o.next();!i.done;i=o.next()){var s=i.value;if(e.next(s),e.closed)return}}catch(a){n={error:a}}finally{try{i&&!i.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}e.complete()})}function Uy(t){return new Le(function(e){IM(t,e).catch(function(n){return e.error(n)})})}function MM(t){return Uy(_l(t))}function IM(t,e){var n,r,o,i;return Ty(this,void 0,void 0,function(){var s,a;return ll(this,function(l){switch(l.label){case 0:l.trys.push([0,5,6,11]),n=ky(t),l.label=1;case 1:return[4,n.next()];case 2:if(r=l.sent(),!!r.done)return[3,4];if(s=r.value,e.next(s),e.closed)return[2];l.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return a=l.sent(),o={error:a},[3,11];case 6:return l.trys.push([6,,9,10]),r&&!r.done&&(i=n.return)?[4,i.call(n)]:[3,8];case 7:l.sent(),l.label=8;case 8:return[3,10];case 9:if(o)throw o.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function un(t,e,n,r,o){r===void 0&&(r=0),o===void 0&&(o=!1);var i=e.schedule(function(){n(),o?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(i),!o)return i}function Dl(t,e){return e===void 0&&(e=0),$o(function(n,r){n.subscribe(Uo(r,function(o){return un(r,t,function(){return r.next(o)},e)},function(){return un(r,t,function(){return r.complete()},e)},function(o){return un(r,t,function(){return r.error(o)},e)}))})}function El(t,e){return e===void 0&&(e=0),$o(function(n,r){r.add(t.schedule(function(){return n.subscribe(r)},e))})}function zy(t,e){return dr(t).pipe(El(e),Dl(e))}function Gy(t,e){return dr(t).pipe(El(e),Dl(e))}function Wy(t,e){return new Le(function(n){var r=0;return e.schedule(function(){r===t.length?n.complete():(n.next(t[r++]),n.closed||this.schedule())})})}function qy(t,e){return new Le(function(n){var r;return un(n,e,function(){r=t[Cl](),un(n,e,function(){var o,i,s;try{o=r.next(),i=o.value,s=o.done}catch(a){n.error(a);return}s?n.complete():n.next(i)},0,!0)}),function(){return _e(r?.return)&&r.return()}})}function Sl(t,e){if(!t)throw new Error("Iterable cannot be null");return new Le(function(n){un(n,e,function(){var r=t[Symbol.asyncIterator]();un(n,e,function(){r.next().then(function(o){o.done?n.complete():n.next(o.value)})},0,!0)})})}function Yy(t,e){return Sl(_l(t),e)}function Zy(t,e){if(t!=null){if(vl(t))return zy(t,e);if(gl(t))return Wy(t,e);if(ml(t))return Gy(t,e);if(yl(t))return Sl(t,e);if(xl(t))return qy(t,e);if(wl(t))return Yy(t,e)}throw bl(t)}function gp(t,e){return e?Zy(t,e):dr(t)}function Zr(t,e){return $o(function(n,r){var o=0;n.subscribe(Uo(r,function(i){r.next(t.call(e,i,o++))}))})}var TM=Array.isArray;function NM(t,e){return TM(e)?t.apply(void 0,cr([],lr(e))):t(e)}function Qy(t){return Zr(function(e){return NM(t,e)})}var kM=Array.isArray,AM=Object.getPrototypeOf,OM=Object.prototype,PM=Object.keys;function Ky(t){if(t.length===1){var e=t[0];if(kM(e))return{args:e,keys:null};if(RM(e)){var n=PM(e);return{args:n.map(function(r){return e[r]}),keys:n}}}return{args:t,keys:null}}function RM(t){return t&&typeof t=="object"&&AM(t)===OM}function Jy(t,e){return t.reduce(function(n,r,o){return n[r]=e[o],n},{})}function mp(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=$y(t),r=Ky(t),o=r.args,i=r.keys,s=new Le(function(a){var l=o.length;if(!l){a.complete();return}for(var c=new Array(l),d=l,u=l,f=function(b){var x=!1;dr(o[b]).subscribe(Uo(a,function(T){x||(x=!0,u--),c[b]=T},function(){return d--},void 0,function(){(!d||!x)&&(u||a.next(i?Jy(i,c):c),a.complete())}))},h=0;h<l;h++)f(h)});return n?s.pipe(Qy(n)):s}var Kr=class{full;major;minor;patch;constructor(e){this.full=e;let n=e.split(".");this.major=n[0],this.minor=n[1],this.patch=n.slice(2).join(".")}},Il=new Kr("22.3.0"),Op=(()=>{let t=Il.full;return`https://${t.includes("-next")||t.includes("-rc")||t==="0.0.0-PLACEHOLDER"?"next":`v${Il.major}`}.angular.dev`})(),Pp=`${Op}/errors`,Rp="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",L=class extends Error{code;constructor(e,n){super(wt(e,n)),this.code=e}};function FM(t){return`NG0${Math.abs(t)}`}function wt(t,e){return`${FM(t)}${e?": "+e:""}`}function le(t){for(let e in t)if(t[e]===le)return e;throw Error("")}function ob(t,e){for(let n in e)Object.hasOwn(e,n)&&!Object.hasOwn(t,n)&&(t[n]=e[n])}function fs(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(fs).join(", ")}]`;if(t==null)return""+t;let e=t.overriddenName||t.name;if(e)return`${e}`;let n=t.toString();if(n==null)return""+n;let r=n.indexOf(`
`);return r>=0?n.slice(0,r):n}function kl(t,e){return t?e?`${t} ${e}`:t:e||""}var LM=le({__forward_ref__:le});function ye(t){return t.__forward_ref__=ye,t}function fe(t){return Al(t)?t():t}function Al(t){return typeof t=="function"&&Object.hasOwn(t,LM)&&t.__forward_ref__===ye}function ib(t,e,n){t!=e&&no(n,t,e,"==")}function Fp(t,e){t==null&&no(e,t,null,"!=")}function no(t,e,n,r){throw new Error(`ASSERTION ERROR: ${t}`+(r==null?"":` [Expected=> ${n} ${r} ${e} <=Actual]`))}function G(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function $t(t){return{providers:t.providers||[],imports:t.imports||[]}}function Ol(t){return VM(t,hr)}function VM(t,e){return Object.hasOwn(t,e)&&t[e]||null}function jM(t){let e=t?.[hr]??null;return e||null}function ss(t){return t&&Object.hasOwn(t,as)?t[as]:null}var hr=le({\u0275prov:le}),as=le({\u0275inj:le}),P=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,n){this._desc=e,this.\u0275prov=void 0,typeof n=="number"?this.__NG_ELEMENT_ID__=n:n!==void 0&&(this.\u0275prov=G({token:this,providedIn:n.providedIn||"root",factory:n.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Lp(t){return t&&!!t.\u0275providers}var hn=le({\u0275cmp:le}),gr=le({\u0275dir:le}),hs=le({\u0275pipe:le}),Pl=le({\u0275mod:le}),Bt=le({\u0275fac:le}),ro=le({__NG_ELEMENT_ID__:le}),Xy=le({__NG_ENV_ID__:le});function gs(t){return Fl(t,"@NgModule"),t[Pl]||null}function Rl(t){let e=gs(t);if(!e)throw new L(915,!1);return e}function We(t){return Fl(t,"@Component"),t[hn]||null}function Kt(t){return Fl(t,"@Directive"),t[gr]||null}function Vn(t){return Fl(t,"@Pipe"),t[hs]||null}function Fl(t,e){if(t==null)throw new L(-919,!1)}function qo(t){let e=We(t)||Kt(t)||Vn(t);return e!==null&&e.standalone}function ne(t){return typeof t=="string"?t:t==null?"":String(t)}function Vp(t){return typeof t=="function"?t.name||t.toString():typeof t=="object"&&t!=null&&typeof t.type=="function"?t.type.name||t.type.toString():ne(t)}var sb=le({ngErrorCode:le}),BM=le({ngErrorMessage:le}),HM=le({ngTokenPath:le});function jp(t,e){return ab("",-200,e)}function Ll(t,e){throw new L(-201,!1)}function ab(t,e,n){let r=new L(e,t);return r[sb]=e,r[BM]=t,n&&(r[HM]=n),r}function $M(t){return t[sb]}var yp;function lb(){return yp}function gt(t){let e=yp;return yp=t,e}function Bp(t,e,n){let r=Ol(t);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(n&8)return null;if(e!==void 0)return e;Ll(t,"")}var Ve=globalThis;var UM={},Qr=UM,bp="__NG_DI_FLAG__",Cp=class{injector;constructor(e){this.injector=e}retrieve(e,n){let r=Jr(n)||0;try{return this.injector.get(e,r&8?null:Qr,r)}catch(o){if(Vo(o))return o;throw o}}};function zM(t,e=0){let n=al();if(n===void 0)throw new L(-203,!1);if(n===null)return Bp(t,void 0,e);{let r=GM(e),o=n.retrieve(t,r);if(Vo(o)){if(r.optional)return null;throw o}return o}}function Q(t,e=0){return(lb()||zM)(fe(t),e)}function Vl(t){throw new L(202,!1)}function _(t,e){return Q(t,Jr(e))}function Jr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function GM(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function xp(t){let e=[];for(let n=0;n<t.length;n++){let r=fe(t[n]);if(Array.isArray(r)){if(r.length===0)throw new L(900,!1);let o,i=0;for(let s=0;s<r.length;s++){let a=r[s],l=WM(a);typeof l=="number"?l===-1?o=a.token:i|=l:o=a}e.push(Q(o,i))}else e.push(Q(r))}return e}function Yo(t,e){return t[bp]=e,t.prototype[bp]=e,t}function WM(t){return t[bp]}function pr(t,e){let n=Object.hasOwn(t,Bt);return n?t[Bt]:null}function cb(t,e,n){if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++){let o=t[r],i=e[r];if(n&&(o=n(o),i=n(i)),i!==o)return!1}return!0}function Jt(t){return t.flat(Number.POSITIVE_INFINITY)}function ms(t,e){t.forEach(n=>Array.isArray(n)?ms(n,e):e(n))}function Hp(t,e,n){e>=t.length?t.push(n):t.splice(e,0,n)}function vs(t,e){return e>=t.length-1?t.pop():t.splice(e,1)[0]}function ys(t,e){let n=[];for(let r=0;r<t;r++)n.push(e);return n}function $p(t,e,n){let r=t.length-n;for(;e<r;)t[e]=t[e+n],e++;for(;n--;)t.pop()}function Up(t,e,n,r){let o=t.length;if(o==e)t.push(n,r);else if(o===1)t.push(r,t[0]),t[0]=n;else{for(o--,t.push(t[o-1],t[o]);o>e;){let i=o-2;t[o]=t[i],o--}t[e]=n,t[e+1]=r}}function bs(t,e,n){let r=Zo(t,e);return r>=0?t[r|1]=n:(r=~r,Up(t,r,e,n)),r}function jl(t,e){let n=Zo(t,e);if(n>=0)return t[n|1]}function Zo(t,e){return qM(t,e,1)}function qM(t,e,n){let r=0,o=t.length>>n;for(;o!==r;){let i=r+(o-r>>1),s=t[i<<n];if(e===s)return i<<n;s>e?o=i:r=i+1}return~(o<<n)}var jn={},he=[],mr=new P(""),zp=new P("",-1),Bl=new P(""),Fn=class{get(e,n=Qr){if(n===Qr){let o=ab("",-201);throw o.name="\u0275NotFound",o}return n}};function db(...t){return{\u0275providers:Hl(!0,t),\u0275fromNgModule:!0}}function Hl(t,...e){let n=[],r=new Set,o,i=s=>{n.push(s)};return ms(e,s=>{let a=s;ls(a,i,[],r)&&(o||=[],o.push(a))}),o!==void 0&&ub(o,i),n}function ub(t,e){for(let n=0;n<t.length;n++){let{ngModule:r,providers:o}=t[n];Gp(o,i=>{e(i,r)})}}function ls(t,e,n,r){if(t=fe(t),!t)return!1;let o=null,i=ss(t),s=!i&&We(t);if(!i&&!s){let l=t.ngModule;if(i=ss(l),i)o=l;else return!1}else{if(s&&!s.standalone)return!1;o=t}let a=r.has(o);if(s){if(a)return!1;if(r.add(o),s.dependencies){let l=typeof s.dependencies=="function"?s.dependencies():s.dependencies;for(let c of l)ls(c,e,n,r)}}else if(i){if(i.imports!=null&&!a){r.add(o);let c;ms(i.imports,d=>{ls(d,e,n,r)&&(c||=[],c.push(d))}),c!==void 0&&ub(c,e)}if(!a){let c=pr(o)||(()=>new o);e({provide:o,useFactory:c,deps:he},o),e({provide:Bl,useValue:o,multi:!0},o),e({provide:mr,useValue:()=>Q(o),multi:!0},o)}let l=i.providers;if(l!=null&&!a){let c=t;Gp(l,d=>{e(d,c)})}}else return!1;return o!==t&&t.providers!==void 0}function Gp(t,e){for(let n of t)Lp(n)&&(n=n.\u0275providers),Array.isArray(n)?Gp(n,e):e(n)}var YM=le({provide:String,useValue:le});function pb(t){return t!==null&&typeof t=="object"&&YM in t}function ZM(t){return!!(t&&t.useExisting)}function QM(t){return!!(t&&t.useFactory)}function Xr(t){return typeof t=="function"}function fb(t){return!!t.useClass}var Cs=new P(""),Ml={},eb={},vp;function xs(){return vp===void 0&&(vp=new Fn),vp}var xt=class{},Qt=class extends xt{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,n,r,o){super(),this.parent=n,this.source=r,this.scopes=o,wp(e,s=>this.processProvider(s)),this.records.set(zp,zo(void 0,this)),o.has("environment")&&this.records.set(xt,zo(void 0,this));let i=this.records.get(Cs);i!=null&&typeof i.value=="string"&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(Bl,he,{self:!0}))}retrieve(e,n){let r=Jr(n)||0;try{return this.get(e,Qr,r)}catch(o){if(Vo(o))return o;throw o}}destroy(){os(this),this._destroyed=!0;let e=H(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let n=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of n)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),H(e)}}onDestroy(e){return os(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){os(this);let n=cn(this),r=gt(void 0),o;try{return e()}finally{cn(n),gt(r)}}get(e,n=Qr,r){if(os(this),Object.hasOwn(e,Xy))return e[Xy](this);let o=Jr(r),i,s=cn(this),a=gt(void 0);try{if(!(o&4)){let c=this.records.get(e);if(c===void 0){let d=tI(e)&&Ol(e);d&&this.injectableDefInScope(d)?c=zo(_p(e),Ml):c=null,this.records.set(e,c)}if(c!=null)return this.hydrate(e,c,o)}let l=o&2?xs():this.parent;return n=o&8&&n===Qr?null:n,l.get(e,n)}catch(l){let c=$M(l);throw c===-200||c===-201?new L(c,null):l}finally{gt(a),cn(s)}}resolveInjectorInitializers(){let e=H(null),n=cn(this),r=gt(void 0),o;try{let i=this.get(mr,he,{self:!0});for(let s of i)s()}finally{cn(n),gt(r),H(e)}}toString(){return"R3Injector[...]"}processProvider(e){e=fe(e);let n=Xr(e)?e:fe(e&&e.provide),r=JM(e);if(!Xr(e)&&e.multi===!0){let o=this.records.get(n);o||(o=zo(void 0,Ml,!0),o.factory=()=>xp(o.multi),this.records.set(n,o)),n=e,o.multi.push(e)}this.records.set(n,r)}hydrate(e,n,r){let o=H(null);try{if(n.value===eb)throw jp("");return n.value===Ml&&(n.value=eb,n.value=n.factory(void 0,r)),typeof n.value=="object"&&n.value&&eI(n.value)&&this._ngOnDestroyHooks.add(n.value),n.value}finally{H(o)}}injectableDefInScope(e){if(!e.providedIn)return!1;let n=fe(e.providedIn);return typeof n=="string"?n==="any"||this.scopes.has(n):this.injectorDefTypes.has(n)}removeOnDestroy(e){let n=this._onDestroyHooks.indexOf(e);n!==-1&&this._onDestroyHooks.splice(n,1)}};function _p(t){let e=Ol(t),n=e!==null?e.factory:pr(t);if(n!==null)return n;if(t instanceof P)throw new L(-204,!1);if(t instanceof Function)return KM(t);throw new L(-204,!1)}function KM(t){if(t.length>0)throw new L(-204,!1);let n=jM(t);return n!==null?()=>n.factory(t):()=>new t}function JM(t){if(pb(t))return zo(void 0,t.useValue);{let e=Wp(t);return zo(e,Ml)}}function Wp(t,e,n){let r;if(Xr(t)){let o=fe(t);return pr(o)||_p(o)}else if(pb(t))r=()=>fe(t.useValue);else if(QM(t))r=()=>t.useFactory(...xp(t.deps||[]));else if(ZM(t))r=(o,i)=>Q(fe(t.useExisting),i!==void 0&&i&8?8:void 0);else{let o=fe(t&&(t.useClass||t.provide));if(XM(t))r=()=>new o(...xp(t.deps));else return pr(o)||_p(o)}return r}function os(t){if(t.destroyed)throw new L(-205,!1)}function zo(t,e,n=!1){return{factory:t,value:e,multi:n?[]:void 0}}function XM(t){return!!t.deps}function eI(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function tI(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function wp(t,e){for(let n of t)Array.isArray(n)?wp(n,e):n&&Lp(n)?wp(n.\u0275providers,e):e(n)}function $l(t,e){let n;t instanceof Qt?(os(t),n=t):n=new Cp(t);let r,o=cn(n),i=gt(void 0);try{return e()}finally{cn(o),gt(i)}}function qp(){return lb()!==void 0||al()!=null}var tt=0,I=1,W=2,Se=3,at=4,Pe=5,vr=6,Qo=7,be=8,se=9,Dt=10,ee=11,yr=12,_s=13,br=14,je=15,Cr=16,oo=17,gn=18,At=19,Yp=20,Rn=21,Ul=22,Ln=23,Et=24,io=25,Ot=26,Ko=27,$=28,Zp=1,Bn=6,so=7,ws=8,ao=9,ce=10;function Qe(t){return Array.isArray(t)&&typeof t[Zp]=="object"}function qe(t){return Array.isArray(t)&&t[Zp]===!0}function Qp(t){return(t.flags&4)!==0}function mn(t){return t.componentOffset>-1}function Jo(t){return(t.flags&1)===1}function Xt(t){return!!t.template}function xr(t){return(t[W]&512)!==0}function Pt(t){return(t[W]&256)===256}function hb(t,e){nI(t,e[I])}function nI(t,e){Kp(t);let n=e.data;for(let r=$;r<n.length;r++)if(n[r]===t)return;no("This TNode does not belong to this TView.")}function Kp(t){Fp(t,"TNode must be defined"),t&&typeof t=="object"&&Object.hasOwn(t,"directiveStylingLast")||no("Not of type TNode, got: "+t)}function gb(t){Fp(t,"LView must be defined"),ib(Qe(t),!0,"Expecting LView")}var ae;(function(t){t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING"})(ae||(ae={}));var is,fr="svg",Ds="math",Dp="",tb="*",Ep=()=>Object.create(null);function rI(){return is||(is=Ep(),ur(ae.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),ur(ae.STYLE,void 0,[["*",["style"]]]),ur(ae.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),ur(ae.URL,Ds,[["*",["href","xlink:href"]]]),ur(ae.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),ur(ae.URL,fr,[["a",["href","xlink:href"]]]),ur(ae.ATTRIBUTE_NO_BINDING,fr,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),ur(ae.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),is)}function ur(t,e,n){let r=e??Dp;for(let[o,i]of n){let s=o.toLowerCase();for(let a of i){let l=a.toLowerCase(),c=is[l]??=Ep(),d=c[r]??=Ep();d[s]=t}}}function Es(t,e,n){let r=rI(),o=e.replace(/^:+/,"").toLowerCase(),i=r[o];if(!i)return ae.NONE;let s=t.toLowerCase(),a;if(n){let l=i[n];l&&(a=l[s]??l[tb])}if(a===void 0){let l=i[Dp];l&&(a=l[s]??l[tb])}if(a===void 0&&(!n||n===Dp)){let l=i[fr];l&&(a=l[s])}return a??ae.NONE}function Re(t){for(;Array.isArray(t);)t=t[tt];return t}function Jp(t){for(;Array.isArray(t);){if(typeof t[Zp]=="object")return t;t=t[tt]}return null}function lo(t,e){return Re(e[t])}function Be(t,e){return Re(e[t.index])}function co(t,e){return t.data[e]}function _r(t,e){return t[e]}function Ss(t,e,n,r){n>=t.data.length&&(t.data[n]=null,t.blueprint[n]=null),e[n]=r}function mt(t,e){let n=e[t];return Qe(n)?n:n[tt]}function mb(t){return(t[W]&4)===4}function zl(t){return(t[W]&128)===128}function vb(t){return qe(t[Se])}function Ke(t,e){return e==null?null:t[e]}function Xp(t){t[oo]=0}function uo(t){t[W]&1024||(t[W]|=1024,zl(t)&&po(t))}function ef(t,e){for(;t>0;)e=e[br],t--;return e}function Ms(t){return!!(t[W]&5120||t[Et]?.dirty)}function Gl(t){t[Dt].changeDetectionScheduler?.notify(8),t[W]&64&&(t[W]|=1024),Ms(t)&&po(t)}function po(t){t[Dt].changeDetectionScheduler?.notify(0);let e=pn(t);for(;e!==null&&!(e[W]&4096||(e[W]|=4096,!zl(e)));)e=pn(e)}function Xo(t,e){if(Pt(t))throw new L(911,!1);t[Rn]===null&&(t[Rn]=[]),t[Rn].push(e)}function Wl(t,e){if(t[Rn]===null)return;let n=t[Rn].indexOf(e);n!==-1&&t[Rn].splice(n,1)}function pn(t){let e=t[Se];return qe(e)?e[Se]:e}function tf(t){return t[Qo]??=[]}function nf(t){return t.cleanup??=[]}function yb(t,e,n,r){let o=tf(e);o.push(n),t.firstCreatePass&&nf(t).push(r,o.length-1)}var te={lFrame:Eb(null),bindingsEnabled:!0,skipHydrationRootTNode:null},Sp;(function(t){t[t.Off=0]="Off",t[t.Exhaustive=1]="Exhaustive",t[t.OnlyDirtyViews=2]="OnlyDirtyViews"})(Sp||(Sp={}));var Mp=!1;function bb(){return te.lFrame.elementDepthCount}function Cb(){te.lFrame.elementDepthCount++}function rf(){te.lFrame.elementDepthCount--}function ql(){return te.bindingsEnabled}function of(){return te.skipHydrationRootTNode!==null}function sf(t){return te.skipHydrationRootTNode===t}function af(){te.bindingsEnabled=!0}function lf(){te.bindingsEnabled=!1}function cf(){te.skipHydrationRootTNode=null}function C(){return te.lFrame.lView}function J(){return te.lFrame.tView}function E(t){return te.lFrame.contextLView=t,t[be]}function S(t){return te.lFrame.contextLView=null,t}function X(){let t=df();for(;t!==null&&t.type===64;)t=t.parent;return t}function df(){return te.lFrame.currentTNode}function ei(){let t=te.lFrame,e=t.currentTNode;return t.isParent?e:e.parent}function en(t,e){let n=te.lFrame;n.currentTNode=t,n.isParent=e}function uf(){return te.lFrame.isParent}function Yl(){te.lFrame.isParent=!1}function pf(){return te.lFrame.contextLView}function ff(){return Mp}function cs(t){let e=Mp;return Mp=t,e}function lt(){let t=te.lFrame,e=t.bindingRootIndex;return e===-1&&(e=t.bindingRootIndex=t.tView.bindingStartIndex),e}function vn(){return te.lFrame.bindingIndex}function hf(t){return te.lFrame.bindingIndex=t}function dt(){return te.lFrame.bindingIndex++}function yn(t){let e=te.lFrame,n=e.bindingIndex;return e.bindingIndex=e.bindingIndex+t,n}function xb(){return te.lFrame.inI18n}function gf(t){te.lFrame.inI18n=t}function _b(t,e){let n=te.lFrame;n.bindingIndex=n.bindingRootIndex=t,Zl(e)}function wb(){return te.lFrame.currentDirectiveIndex}function Zl(t){te.lFrame.currentDirectiveIndex=t}function Ql(t){let e=te.lFrame.currentDirectiveIndex;return e===-1?null:t[e]}function Kl(){return te.lFrame.currentQueryIndex}function Is(t){te.lFrame.currentQueryIndex=t}function oI(t){let e=t[I];return e.type===2?e.declTNode:e.type===1?t[Pe]:null}function mf(t,e,n){if(n&4){let o=e,i=t;for(;o=o.parent,o===null&&!(n&1);)if(o=oI(i),o===null||(i=i[br],o.type&10))break;if(o===null)return!1;e=o,t=i}let r=te.lFrame=Db();return r.currentTNode=e,r.lView=t,!0}function Jl(t){let e=Db(),n=t[I];te.lFrame=e,e.currentTNode=n.firstChild,e.lView=t,e.tView=n,e.contextLView=t,e.bindingIndex=n.bindingStartIndex,e.inI18n=!1}function Db(){let t=te.lFrame,e=t===null?null:t.child;return e===null?Eb(t):e}function Eb(t){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=e),e}function Sb(){let t=te.lFrame;return te.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var vf=Sb;function Xl(){let t=Sb();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function Mb(t){return(te.lFrame.contextLView=ef(t,te.lFrame.contextLView))[be]}function He(){return te.lFrame.selectedIndex}function bn(t){te.lFrame.selectedIndex=t}function Rt(){let t=te.lFrame;return co(t.tView,t.selectedIndex)}function Ut(){te.lFrame.currentNamespace=fr}function yf(){te.lFrame.currentNamespace=Ds}function Hn(){iI()}function iI(){te.lFrame.currentNamespace=null}function bf(){return te.lFrame.currentNamespace}var Ib=!0;function Ts(){return Ib}function ti(t){Ib=t}function Ns(){let t,e;return{promise:new Promise((r,o)=>{t=r,e=o}),resolve:t,reject:e}}function Ip(t,e=null,n=null,r){let o=Cf(t,e,n,r);return o.resolveInjectorInitializers(),o}function Cf(t,e=null,n=null,r,o=new Set){let i=[n||he,db(t)],s;return new Qt(i,e||xs(),s||null,o)}var sI=new Set;function Tb(){return sI}var Oe=class t{static THROW_IF_NOT_FOUND=Qr;static NULL=new Fn;static create(e,n){if(Array.isArray(e))return Ip({name:""},n,e,"");{let r=e.name??"";return Ip({name:r},e.parent,e.providers,r)}}static \u0275prov=G({token:t,providedIn:"any",factory:()=>Q(zp)});static __NG_ELEMENT_ID__=-1},Me=new P(""),Ne=class{static __NG_ELEMENT_ID__=aI;static __NG_ENV_ID__=e=>e},Tl=class extends Ne{_lView;constructor(e){super(),this._lView=e}get destroyed(){return Pt(this._lView)}onDestroy(e){let n=this._lView;return Xo(n,e),()=>Wl(n,e)}};function aI(){return new Tl(C())}var Nb=!1,kb=new P(""),Ht=class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new hp(!1);debugTaskTracker=_(kb,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new Le(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})},Tp=class extends kt{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,qp()&&(this.destroyRef=_(Ne,{optional:!0})??void 0,this.pendingTasks=_(Ht,{optional:!0})??void 0)}emit(e){let n=H(null);try{super.next(e)}finally{H(n)}}subscribe(e,n,r){let o=e,i=n||(()=>null),s=r;if(e&&typeof e=="object"){let l=e;o=l.next?.bind(l),i=l.error?.bind(l),s=l.complete?.bind(l)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:o,error:i,complete:s});return e instanceof ht&&e.add(a),a}wrapInTimeout(e){return n=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{e(n)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},et=Tp;function Nl(...t){}function xf(t){let e,n;function r(){t=Nl;try{n!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(n),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{t(),r()}),typeof requestAnimationFrame=="function"&&(n=requestAnimationFrame(()=>{t(),r()})),()=>r()}function Ab(t){return queueMicrotask(()=>t()),()=>{t=Nl}}var Ob="isAngularZone",we=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new et(!1);onMicrotaskEmpty=new et(!1);onStable=new et(!1);onError=new et(!1);constructor(e){let{enableLongStackTrace:n=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=Nb}=e;if(typeof Zone>"u")throw new L(908,!1);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),n&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!o&&r,s.shouldCoalesceRunChangeDetection=o,s.callbackScheduled=!1,s.scheduleInRootZone=i,dI(s)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Ob)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new L(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new L(909,!1)}run(e,n,r){return this._inner.run(e,n,r)}runTask(e,n,r,o){let i=this._inner,s=i.scheduleEventTask("NgZoneEvent: "+o,e,lI,Nl,Nl);try{return i.runTask(s,n,r)}finally{i.cancelTask(s)}}runGuarded(e,n,r){return this._inner.runGuarded(e,n,r)}runOutsideAngular(e){return this._outer.run(e)}},lI={};function _f(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function cI(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function e(){xf(()=>{t.callbackScheduled=!1,Np(t),t.isCheckStableRunning=!0,_f(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{e()}):t._outer.run(()=>{e()}),Np(t)}function dI(t){let e=()=>{cI(t)};t._inner=t._inner.fork({name:"angular",properties:{[Ob]:!0},onInvokeTask:(n,r,o,i,s,a)=>{if(uI(a))return n.invokeTask(o,i,s,a);try{return nb(t),n.invokeTask(o,i,s,a)}finally{(t.shouldCoalesceEventChangeDetection&&i.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&e(),rb(t)}},onInvoke:(n,r,o,i,s,a,l)=>{try{return nb(t),n.invoke(o,i,s,a,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!pI(a)&&e(),rb(t)}},onHasTask:(n,r,o,i)=>{n.hasTask(o,i),r===o&&(i.change=="microTask"?(t._hasPendingMicrotasks=i.microTask,Np(t),_f(t)):i.change=="macroTask"&&(t.hasPendingMacrotasks=i.macroTask))},onHandleError:(n,r,o,i)=>(n.handleError(o,i),t.runOutsideAngular(()=>t.onError.emit(i)),!1)})}function Np(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function nb(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function rb(t){t._nesting--,_f(t)}var ds=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new et;onMicrotaskEmpty=new et;onStable=new et;onError=new et;run(e,n,r){return e.apply(n,r)}runGuarded(e,n,r){return e.apply(n,r)}runOutsideAngular(e){return e()}runTask(e,n,r,o){return e.apply(n,r)}};function uI(t){return Pb(t,"__ignore_ng_zone__")}function pI(t){return Pb(t,"__scheduler_tick__")}function Pb(t,e){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[e]===!0}var _t=class{_console=console;handleError(e){this._console.error("ERROR",e)}};function wf(t){return Rb(t)?t:new kp(t)}function Rb(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var kp=class extends Error{constructor(e){super(String(e),{cause:e}),this.name="ErrorBoundaryWrappedError"}},Cn=new P("",{factory:()=>{let t=_(we),e=_(xt),n;return r=>{t.runOutsideAngular(()=>{e.destroyed&&!n?setTimeout(()=>{throw r}):(n??=e.get(_t),n.handleError(r))})}}}),Df={provide:mr,useValue:()=>{let t=_(_t,{optional:!0})},multi:!0},H$=new P("",{factory:()=>{if(typeof ngServerMode<"u"&&ngServerMode)return;let t=_(Me).defaultView;if(!t)return;let e=_(Cn),n=i=>{e(i.reason),i.preventDefault()},r=i=>{i.error?e(i.error):e(new Error(i.message,{cause:i})),i.preventDefault()},o=()=>{t.addEventListener("unhandledrejection",n),t.addEventListener("error",r)};typeof Zone<"u"?Zone.root.run(o):o(),_(Ne).onDestroy(()=>{t.removeEventListener("error",r),t.removeEventListener("unhandledrejection",n)})}});function O(t,e){let[n,r,o]=np(t,e?.equal),i=n,s=i[Ae];return i.set=r,i.update=o,i.asReadonly=ks.bind(i),i}function ks(){let t=this[Ae];if(t.readonlyFn===void 0){let e=()=>this();e[Ae]=t,t.readonlyFn=e}return t.readonlyFn}var fo=new P("",{factory:()=>fI}),fI="ng",hI=new P("",{factory:()=>!1}),Ef={provide:mr,multi:!0,useValue:()=>{let t=_(fo);if(!/^[a-zA-Z0-9\-_]+$/.test(t))throw new L(211,`APP_ID value "${t}" is not alphanumeric. The APP_ID must be a string of alphanumeric characters. (a-zA-Z0-9), hyphens (-) and underscores (_) are allowed.`)}},ec=new P(""),As=new P("",{providedIn:"platform",factory:()=>"unknown"}),gI=new P(""),tc=new P("",{factory:()=>_(Me).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null}),Sf={breakpoints:[16,32,48,64,96,128,256,384,640,750,828,1080,1200,1920,2048,3840],placeholderResolution:30,disableImageSizeWarning:!1,disableImageLazyLoadWarning:!1},nc=new P("",{factory:()=>Sf});function us(){return Object.create(null)}var eo=class t{static \u0275prov=G({token:t,providedIn:"root",factory:()=>{let e=new t;return(typeof ngServerMode>"u"||!ngServerMode)&&(e.store=Fb(_(Me),_(fo))),e}});store=us();onSerializeCallbacks=us();get(e,n){if(!Object.hasOwn(this.store,e))return n;let r=this.store[e];return r!==void 0?r:n}set(e,n){this.store[e]=n}remove(e){delete this.store[e]}hasKey(e){return Object.hasOwn(this.store,e)}get isEmpty(){return Object.keys(this.store).length===0}onSerialize(e,n){this.onSerializeCallbacks[e]=n}toJson(){for(let e in this.onSerializeCallbacks)if(Object.hasOwn(this.onSerializeCallbacks,e))try{this.store[e]=this.onSerializeCallbacks[e]()}catch(n){console.warn("Exception in onSerialize callback: ",n)}return JSON.stringify(this.store).replace(/</g,"\\u003C").replace(/\//g,"\\u002F")}};function Fb(t,e){let n=t.getElementById(e+"-state");if(n?.tagName==="SCRIPT"&&n.textContent)try{return Object.assign(us(),JSON.parse(n.textContent))}catch(r){console.warn("Exception while restoring TransferState for app "+e,r)}return us()}var to=class{view;node;constructor(e,n){this.view=e,this.node=n}static __NG_ELEMENT_ID__=mI};function mI(){return new to(C(),X())}var fn=class{},Os=new P("",{factory:()=>!0}),vI=new P("",{factory:()=>!1}),Mf=new P(""),Go=class t{static \u0275prov=G({token:t,providedIn:"root",factory:()=>new Ap})},Ap=class{dirtyEffectCount=0;queues=new Map;add(e){this.enqueue(e),this.schedule(e)}schedule(e){e.dirty&&this.dirtyEffectCount++}remove(e){let n=e.zone,r=this.queues.get(n);r.has(e)&&(r.delete(e),e.dirty&&this.dirtyEffectCount--)}enqueue(e){let n=e.zone;this.queues.has(n)||this.queues.set(n,new Set);let r=this.queues.get(n);r.has(e)||r.add(e)}flush(){for(;this.dirtyEffectCount>0;){let e=!1;for(let[n,r]of this.queues)n===null?e||=this.flushQueue(r):e||=n.run(()=>this.flushQueue(r));e||(this.dirtyEffectCount=0)}}flushQueue(e){let n=!1;for(let r of e)r.dirty&&(this.dirtyEffectCount--,n=!0,r.run());return n}},ps=class{constructor(e){this[Ae]=e}destroy(){this[Ae].destroy()}};function wr(t,e){let n=e?.injector??_(Oe),r=e?.manualCleanup!==!0?n.get(Ne):null,o,i=n.get(to,null,{optional:!0}),s=n.get(fn);return i!==null?(o=If(i.view,s,t),r instanceof Tl&&r._lView===i.view&&(r=null)):o=CI(t,n.get(Go),s),o.injector=n,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new ps(o)}var Lb={...rp,cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=cs(!1);try{op(this)}finally{cs(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=H(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],H(t)}}},yI={...Lb,consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(ar(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}},bI={...Lb,consumerMarkedDirty(){this.view[W]|=4096,po(this.view),this.notifier.notify(13)},destroy(){if(ar(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[Ln]?.delete(this)}};function If(t,e,n){let r=Object.create(bI);return r.view=t,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=e,r.userFn=n,r.fn=Vb(r,n),t[Ln]??=new Set,t[Ln].add(r),r.consumerMarkedDirty(r),r}function CI(t,e,n){let r=Object.create(yI);return r.userFn=t,r.fn=Vb(r,t),r.scheduler=e,r.notifier=n,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Vb(t,e){return()=>{e(n=>(t.cleanupFns??=[]).push(n))}}function Ps(t){return typeof t=="function"&&t[Ae]!==void 0}function rc(t){return Ps(t)&&typeof t.set=="function"}var Wo=class t{internalPendingTasks=_(Ht);scheduler=_(fn);errorHandler=_(Cn);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let n=this.add();try{e().catch(this.errorHandler).finally(n)}catch(r){this.errorHandler(r),n()}}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})};var jb={JSACTION:"jsaction"};var Ci=Symbol("InputSignalNode#UNSET"),pg={...ts,transformFn:void 0,applyValueToInputSignal(t,e){On(t,e)}};function Yn(t){return{toString:t}.toString()}var de;(function(t){t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd"})(de||(de={}));var Dc=class{previousValue;currentValue;firstChange;constructor(e,n,r){this.previousValue=e,this.currentValue=n,this.firstChange=r}isFirstChange(){return this.firstChange}};function eC(t,e,n,r){e!==null?e.applyValueToInputSignal(e,r):t[n]=r}var tC=null,Gt=(()=>{tC=Bb;let t=()=>Bb;return t.ngInherit=!0,t})();function _I(){return tC}function Bb(t){return t.type.prototype.ngOnChanges&&(t.setInput=DI),wI}function wI(){let t=nC(this),e=t?.current;if(e){let n=t.previous;if(n===jn)t.previous=e;else for(let r in e)n[r]=e[r];t.current=null,this.ngOnChanges(e)}}function DI(t,e,n,r,o){let i=this.declaredInputs[r],s=nC(t)||EI(t,{previous:jn,current:null}),a=s.current||(s.current={}),l=s.previous,c=l[i];a[i]=new Dc(c&&c.currentValue,n,l===jn),eC(t,e,o,n)}var Jf="__ngSimpleChanges__";function nC(t){return Object.hasOwn(t,Jf)&&t[Jf]||null}function EI(t,e){return t[Jf]=e}var Hb=[];var ge=function(t,e=null,n){for(let r=0;r<Hb.length;r++){let o=Hb[r];o(t,e,n)}};function SI(t,e,n){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=e.type.prototype;if(r){let s=_I()(e);(n.preOrderHooks??=[]).push(t,s),(n.preOrderCheckHooks??=[]).push(t,s)}o&&(n.preOrderHooks??=[]).push(0-t,o),i&&((n.preOrderHooks??=[]).push(t,i),(n.preOrderCheckHooks??=[]).push(t,i))}function rC(t,e){for(let n=e.directiveStart,r=e.directiveEnd;n<r;n++){let i=t.data[n].type.prototype,{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=i;s&&(t.contentHooks??=[]).push(-n,s),a&&((t.contentHooks??=[]).push(n,a),(t.contentCheckHooks??=[]).push(n,a)),l&&(t.viewHooks??=[]).push(-n,l),c&&((t.viewHooks??=[]).push(n,c),(t.viewCheckHooks??=[]).push(n,c)),d!=null&&(t.destroyHooks??=[]).push(n,d)}}function mc(t,e,n){oC(t,e,3,n)}function vc(t,e,n,r){(t[W]&3)===n&&oC(t,e,n,r)}function Tf(t,e){let n=t[W];(n&3)===e&&(n&=8191,n+=1,t[W]=n)}function oC(t,e,n,r){let o=r!==void 0?t[oo]&65535:0,i=r??-1,s=e.length-1,a=0;for(let l=o;l<s;l++)if(typeof e[l+1]=="number"){if(a=e[l],r!=null&&a>=r)break}else e[l]<0&&(t[oo]+=65536),(a<i||i==-1)&&(MI(t,n,e,l),t[oo]=(t[oo]&4294901760)+l+2),l++}function $b(t,e){ge(de.LifecycleHookStart,t,e);let n=H(null);try{e.call(t)}finally{H(n),ge(de.LifecycleHookEnd,t,e)}}function MI(t,e,n,r){let o=n[r]<0,i=n[r+1],s=o?-n[r]:n[r],a=t[s];o?t[W]>>13<t[oo]>>16&&(t[W]&3)===e&&(t[W]+=8192,$b(a,i)):$b(a,i)}var ai=-1,vo=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,n,r,o){this.factory=e,this.name=o,this.canSeeViewProviders=n,this.injectImpl=r}};function iC(t){return t!=null&&typeof t=="object"&&(t.insertBeforeIndex===null||typeof t.insertBeforeIndex=="number"||Array.isArray(t.insertBeforeIndex))}function II(t){return(t.flags&8)!==0}function TI(t){return(t.flags&16)!==0}function NI(t,e,n){let r=0;for(;r<n.length;){let o=n[r];if(typeof o=="number"){if(o!==0)break;r++;let i=n[r++],s=n[r++],a=n[r++];t.setAttribute(e,s,a,i)}else{let i=o,s=n[++r];kI(i)?t.setProperty(e,i,s):t.setAttribute(e,i,s),r++}}return r}function sC(t){return t===3||t===4||t===6}function kI(t){return t.charCodeAt(0)===64}function ui(t,e){if(!(e===null||e.length===0))if(t===null||t.length===0)t=e.slice();else{let n=-1;for(let r=0;r<e.length;r++){let o=e[r];typeof o=="number"?n=o:n===0||(n===-1||n===2?Ub(t,n,o,null,e[++r]):Ub(t,n,o,null,null))}}return t}function Ub(t,e,n,r,o){let i=0,s=t.length;if(e===-1)s=-1;else for(;i<t.length;){let a=t[i++];if(typeof a=="number"){if(a===e){s=-1;break}else if(a>e){s=i-1;break}}}for(;i<t.length;){let a=t[i];if(typeof a=="number")break;if(a===n){o!==null&&(t[i+1]=o);return}i++,o!==null&&i++}s!==-1&&(t.splice(s,0,e),i=s+1),t.splice(i++,0,n),o!==null&&t.splice(i++,0,o)}function aC(t){return t!==ai}function Ec(t){return t&32767}function AI(t){return t>>16}function Sc(t,e){let n=AI(t),r=e;for(;n>0;)r=r[br],n--;return r}var Xf=!0;function Mc(t){let e=Xf;return Xf=t,e}var OI=256,lC=OI-1,cC=5,PI=0,_n={};function RI(t,e,n){let r;typeof n=="string"?r=n.charCodeAt(0)||0:Object.hasOwn(n,ro)&&(r=n[ro]),r==null&&(r=n[ro]=PI++);let o=r&lC,i=1<<o;e.data[t+(o>>cC)]|=i}function Ic(t,e){let n=dC(t,e);if(n!==-1)return n;let r=e[I];r.firstCreatePass&&(t.injectorIndex=e.length,Nf(r.data,t),Nf(e,null),Nf(r.blueprint,null));let o=fg(t,e),i=t.injectorIndex;if(aC(o)){let s=Ec(o),a=Sc(o,e),l=a[I].data;for(let c=0;c<8;c++)e[i+c]=a[s+c]|l[s+c]}return e[i+8]=o,i}function Nf(t,e){t.push(0,0,0,0,0,0,0,0,e)}function dC(t,e){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||e[t.injectorIndex+8]===null?-1:t.injectorIndex}function fg(t,e){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let n=0,r=null,o=e;for(;o!==null;){if(r=hC(o),r===null)return ai;if(n++,o=o[br],r.injectorIndex!==-1)return r.injectorIndex|n<<16}return ai}function eh(t,e,n){RI(t,e,n)}function FI(t,e){if(e==="class")return t.classes;if(e==="style")return t.styles;let n=t.attrs;if(n){let r=n.length,o=0;for(;o<r;){let i=n[o];if(sC(i))break;if(i===0)o=o+2;else if(typeof i=="number")for(o++;o<r&&typeof n[o]=="string";)o++;else{if(i===e)return n[o+1];o=o+2}}}return null}function uC(t,e,n){if(n&8||t!==void 0)return t;Ll(e,"NodeInjector")}function pC(t,e,n,r){if(n&8&&r===void 0&&(r=null),(n&3)===0){let o=t[se],i=gt(void 0);try{return o?o.get(e,r,n&8):Bp(e,r,n&8)}finally{gt(i)}}return uC(r,e,n)}function hg(t,e,n,r=0,o){if(t!==null){if(e[W]&2048&&!(r&2)){let s=BI(t,e,n,r,_n);if(s!==_n)return s}let i=fC(t,e,n,r,_n);if(i!==_n)return i}return pC(e,n,r,o)}function fC(t,e,n,r,o){let i=VI(n);if(typeof i=="function"){if(!mf(e,t,r))return r&1?uC(o,n,r):pC(e,n,r,o);try{let s;if(s=i(r),s==null&&!(r&8))Ll(n);else return s}finally{vf()}}else if(typeof i=="number"){let s=null,a=dC(t,e),l=ai,c=r&1?e[je][Pe]:null;for((a===-1||r&4)&&(l=a===-1?fg(t,e):e[a+8],l===ai||!Gb(r,!1)?a=-1:(s=e[I],a=Ec(l),e=Sc(l,e)));a!==-1;){let d=e[I];if(zb(i,a,d.data)){let u=LI(a,e,n,s,r,c);if(u!==_n)return u}l=e[a+8],l!==ai&&Gb(r,e[I].data[a+8]===c)&&zb(i,a,e)?(s=d,a=Ec(l),e=Sc(l,e)):a=-1}}return o}function LI(t,e,n,r,o,i){let s=e[I],a=s.data[t+8],l=r==null?mn(a)&&Xf:r!=s&&(a.type&3)!==0,c=o&1&&i===a,d=yc(a,s,n,l,c);return d!==null?Ys(e,s,d,a,o):_n}function yc(t,e,n,r,o){let i=t.providerIndexes,s=e.data,a=i&1048575,l=t.directiveStart,c=t.directiveEnd,d=i>>20,u=r?a:a+d,f=o?a+d:c;for(let h=u;h<f;h++){let b=s[h];if(h<l&&n===b||h>=l&&b.type===n)return h}if(o){let h=s[l];if(h&&Xt(h)&&h.type===n)return l}return null}function Ys(t,e,n,r,o){let i=t[n],s=e.data;if(i instanceof vo){let a=i;if(a.resolving)throw jp("");let l=Mc(a.canSeeViewProviders);a.resolving=!0;let c=s[n].type||s[n],d,u=a.injectImpl?gt(a.injectImpl):null,f=mf(t,r,0);try{i=t[n]=a.factory(void 0,o,s,t,r),e.firstCreatePass&&n>=r.directiveStart&&SI(n,s[n],e)}finally{u!==null&&gt(u),Mc(l),a.resolving=!1,vf()}}return i}function VI(t){if(typeof t=="string")return t.charCodeAt(0)||0;let e=Object.hasOwn(t,ro)?t[ro]:void 0;return typeof e=="number"?e>=0?e&lC:jI:e}function zb(t,e,n){let r=1<<t;return!!(n[e+(t>>cC)]&r)}function Gb(t,e){return!(t&2)&&!(t&1&&e)}function gg(t){return t._lView}function da(t){return t._tNode}var ut=class{_tNode;_lView;constructor(e,n){this._tNode=e,this._lView=n}get(e,n,r){return hg(this._tNode,this._lView,e,Jr(r),n)}};function jI(){return new ut(X(),C())}function ie(t){return Yn(()=>{let e=t.prototype.constructor,n=e[Bt]||th(e),r=Object.prototype,o=Object.getPrototypeOf(t.prototype).constructor;for(;o&&o!==r;){let i=o[Bt]||th(o);if(i&&i!==n)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function th(t){return Al(t)?()=>{let e=th(fe(t));return e&&e()}:pr(t)}function BI(t,e,n,r,o){let i=t,s=e,a=r&1?e[je][Pe]:null;for(;i!==null&&s!==null&&s[W]&2048&&!xr(s);){let l=fC(i,s,n,r|2,_n);if(l!==_n)return l;if(r&=-5,r&1&&i===a)return o;let c=i.parent;if(!c){let d=s[Yp];if(d){let u=d.get(n,_n,r);if(u!==_n)return u}c=hC(s),s=s[br]}i=c}return o}function hC(t){let e=t[I],n=e.type;return n===2?e.declTNode:n===1?t[Pe]:null}function id(t){return FI(X(),t)}var HI=()=>(typeof requestIdleCallback<"u"?requestIdleCallback:t=>setTimeout(t)).bind(globalThis),$I=()=>(typeof requestIdleCallback<"u"?cancelIdleCallback:clearTimeout).bind(globalThis),gC=new P("",{factory:()=>new nh});var nh=class{requestIdleCallback=HI();cancelIdleCallback=$I();requestOnIdle(e,n){return this.requestIdleCallback(e,n)}cancelOnIdle(e){return this.cancelIdleCallback(e)}},ri="__annotations__",oi="__parameters__",ii="__prop__metadata__";function xi(t,e,n,r,o){return Yn(()=>{let i=mg(e);function s(...a){if(this instanceof s)return i.call(this,...a),this;let l=new s(...a);return function(d){return o&&o(d,...a),(Object.hasOwn(d,ri)?d[ri]:Object.defineProperty(d,ri,{value:[]})[ri]).push(l),d}}return n&&(s.prototype=Object.create(n.prototype)),s.prototype.ngMetadataName=t,s.annotationCls=s,s})}function mg(t){return function(...n){if(t){let r=t(...n);for(let o in r)this[o]=r[o]}}}function _i(t,e,n){return Yn(()=>{let r=mg(e);function o(...i){if(this instanceof o)return r.apply(this,i),this;let s=new o(...i);return a.annotation=s,a;function a(l,c,d){let u=Object.hasOwn(l,oi)?l[oi]:Object.defineProperty(l,oi,{value:[]})[oi];for(;u.length<=d;)u.push(null);return(u[d]=u[d]||[]).push(s),l}}return o.prototype.ngMetadataName=t,o.annotationCls=o,o})}function Zn(t,e,n,r){return Yn(()=>{let o=mg(e);function i(...s){if(this instanceof i)return o.apply(this,s),this;let a=new i(...s);function l(c,d){if(c===void 0)throw new Error("Standard Angular field decorators are not supported in JIT mode.");let u=c.constructor,f=Object.hasOwn(u,ii)?u[ii]:Object.defineProperty(u,ii,{value:{}})[ii];f[d]=Object.hasOwn(f,d)&&f[d]||[],f[d].unshift(a)}return l}return n&&(i.prototype=Object.create(n.prototype)),i.prototype.ngMetadataName=t,i.annotationCls=i,i})}function vt(t){let e=Ve.ng;if(e&&e.\u0275compilerFacade)return e.\u0275compilerFacade;throw new Error("JIT compiler unavailable")}function Te(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}var Tc={\u0275\u0275defineInjectable:G,\u0275\u0275defineInjector:$t,\u0275\u0275defineService:Te,\u0275\u0275inject:Q,\u0275\u0275invalidFactoryDep:Vl,resolveForwardRef:fe},mC=Function;function oc(t){return typeof t=="function"}var UI=/^function\s+\S+\(\)\s*{[\s\S]+\.apply\(this,\s*(arguments|(?:[^()]+\(\[\],)?[^()]+\(arguments\).*)\)/,zI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{/,GI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(/,WI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(\)\s*{[^}]*super\(\.\.\.arguments\)/;function qI(t){return UI.test(t)||WI.test(t)||zI.test(t)&&!GI.test(t)}var Nc=class{_reflect;constructor(e){this._reflect=e||Ve.Reflect}factory(e){return(...n)=>new e(...n)}_zipTypesAndAnnotations(e,n){let r;typeof e>"u"?r=ys(n.length):r=ys(e.length);for(let o=0;o<r.length;o++)typeof e>"u"?r[o]=[]:e[o]&&e[o]!=Object?r[o]=[e[o]]:r[o]=[],n&&n[o]!=null&&(r[o]=r[o].concat(n[o]));return r}_ownParameters(e,n){let r=e.toString();if(qI(r))return null;if(e.parameters&&e.parameters!==n.parameters)return e.parameters;let o=e.ctorParameters;if(o&&o!==n.ctorParameters){let a=typeof o=="function"?o():o,l=a.map(d=>d&&d.type),c=a.map(d=>d&&kf(d.decorators));return this._zipTypesAndAnnotations(l,c)}let i=Object.hasOwn(e,oi)&&e[oi],s=this._reflect&&this._reflect.getOwnMetadata&&this._reflect.getOwnMetadata("design:paramtypes",e);return s||i?this._zipTypesAndAnnotations(s,i):ys(e.length)}parameters(e){if(!oc(e))return[];let n=ic(e),r=this._ownParameters(e,n);return!r&&n!==Object&&(r=this.parameters(n)),r||[]}_ownAnnotations(e,n){if(e.annotations&&e.annotations!==n.annotations){let r=e.annotations;return typeof r=="function"&&r.annotations&&(r=r.annotations),r}return e.decorators&&e.decorators!==n.decorators?kf(e.decorators):Object.hasOwn(e,ri)?e[ri]:null}annotations(e){if(!oc(e))return[];let n=ic(e),r=this._ownAnnotations(e,n)||[];return(n!==Object?this.annotations(n):[]).concat(r)}_ownPropMetadata(e,n){if(e.propMetadata&&e.propMetadata!==n.propMetadata){let r=e.propMetadata;return typeof r=="function"&&r.propMetadata&&(r=r.propMetadata),r}if(e.propDecorators&&e.propDecorators!==n.propDecorators){let r=e.propDecorators,o={};return Object.keys(r).forEach(i=>{o[i]=kf(r[i])}),o}return Object.hasOwn(e,ii)?e[ii]:null}propMetadata(e){if(!oc(e))return{};let n=ic(e),r={};if(n!==Object){let i=this.propMetadata(n);Object.keys(i).forEach(s=>{r[s]=i[s]})}let o=this._ownPropMetadata(e,n);return o&&Object.keys(o).forEach(i=>{let s=[];Object.hasOwn(r,i)&&s.push(...r[i]),s.push(...o[i]),r[i]=s}),r}ownPropMetadata(e){return oc(e)?this._ownPropMetadata(e,ic(e))||{}:{}}hasLifecycleHook(e,n){return e instanceof mC&&n in e.prototype}};function kf(t){return t?t.map(e=>{let r=e.type.annotationCls,o=e.args?e.args:[];return new r(...o)}):[]}function ic(t){let e=t.prototype?Object.getPrototypeOf(t.prototype):null;return(e?e.constructor:null)||Object}var vC=Yo(_i("Inject",t=>({token:t})),-1),yC=Yo(_i("Optional"),8),bC=Yo(_i("Self"),2),CC=Yo(_i("SkipSelf"),4),xC=Yo(_i("Host"),1),_C=_i("Attribute",t=>({attributeName:t,__NG_ELEMENT_ID__:()=>id(t)})),Wb=null;function vg(){return Wb=Wb||new Nc}function ua(t){return wC(vg().parameters(t))}function wC(t){return t.map(e=>YI(e))}function YI(t){let e={token:null,attribute:null,host:!1,optional:!1,self:!1,skipSelf:!1};if(Array.isArray(t)&&t.length>0)for(let n=0;n<t.length;n++){let r=t[n];if(r===void 0)continue;let o=Object.getPrototypeOf(r);if(r instanceof yC||o.ngMetadataName==="Optional")e.optional=!0;else if(r instanceof CC||o.ngMetadataName==="SkipSelf")e.skipSelf=!0;else if(r instanceof bC||o.ngMetadataName==="Self")e.self=!0;else if(r instanceof xC||o.ngMetadataName==="Host")e.host=!0;else if(r instanceof vC)e.token=r.token;else if(r instanceof _C){if(r.attributeName===void 0)throw new L(-204,!1);e.attribute=r.attributeName}else e.token=r}else t===void 0||Array.isArray(t)&&t.length===0?e.token=null:e.token=t;return e}function ZI(t,e){let n=null,r=null;Object.hasOwn(t,hr)||Object.defineProperty(t,hr,{get:()=>(n===null&&(n=vt({usage:0,kind:"injectable",type:t}).compileInjectable(Tc,`ng:///${t.name}/\u0275prov.js`,XI(t,e))),n)}),Object.hasOwn(t,Bt)||Object.defineProperty(t,Bt,{get:()=>{if(r===null){let o=vt({usage:0,kind:"injectable",type:t});r=o.compileFactory(Tc,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,typeArgumentCount:0,deps:ua(t),target:o.FactoryTarget.Injectable})}return r},configurable:!0})}var QI=le({provide:String,useValue:le});function qb(t){return t.useClass!==void 0}function KI(t){return QI in t}function Yb(t){return t.useFactory!==void 0}function JI(t){return t.useExisting!==void 0}function XI(t,e){let n=e||{providedIn:null},r={name:t.name,type:t,typeArgumentCount:0,providedIn:n.providedIn};return(qb(n)||Yb(n))&&n.deps!==void 0&&(r.deps=wC(n.deps)),qb(n)?r.useClass=n.useClass:KI(n)?r.useValue=n.useValue:Yb(n)?r.useFactory=n.useFactory:JI(n)&&(r.useExisting=n.useExisting),r}var eT=xi("Injectable",void 0,void 0,void 0,(t,e)=>ZI(t,e));function tT(t,e){let n=null,r=null;Object.hasOwn(t,hr)||Object.defineProperty(t,hr,{get:()=>(n===null&&(n=vt({usage:0,kind:"service",type:t}).compileService(Tc,`ng:///${t.name}/\u0275prov.js`,nT(t,e))),n)}),Object.hasOwn(t,Bt)||Object.defineProperty(t,Bt,{get:()=>{if(r===null){let o=vt({usage:0,kind:"service",type:t});r=o.compileFactory(Tc,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,typeArgumentCount:0,deps:ua(t),target:o.FactoryTarget.Service})}return r},configurable:!0})}function nT(t,e){return{name:t.name,type:t,typeArgumentCount:0,autoProvided:e?.autoProvided,factory:e?.factory}}var rT=xi("Service",void 0,void 0,void 0,(t,e)=>tT(t,e));function oT(){return wi(X(),C())}function wi(t,e){return new ct(Be(t,e))}var ct=class{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=oT};function DC(t){return t instanceof ct?t.nativeElement:t}function iT(){return this._results[Symbol.iterator]()}var kc=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new kt}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,n){return this._results.reduce(e,n)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,n){this.dirty=!1;let r=Jt(e);(this._changesDetected=!cb(this._results,r,n))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=iT},sT=/(^-?|--!?)>|<(?=!--|!-$)/g,aT=/(<|>)/g,lT="\u200B$1\u200B";function cT(t){return t.replace(sT,e=>e.replace(aT,lT))}function yg(t){let e=t.nextSibling;if(e&&t!==e.previousSibling)throw SC(e);return e}function EC(t){let e=t.firstChild;if(e&&(e.parentNode!==t||e.previousSibling!==null))throw SC(e);return e}function rh(t){let e=t.nodeName;return typeof e=="string"?e:"FORM"}function SC(t){return new Error(`Action failed because the element is clobbered: ${t.outerHTML}`)}function MC(t){return(t.flags&128)===128}var Zs;(function(t){t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default"})(Zs||(Zs={}));var sd=new Map,dT=0;function uT(){return dT++}function pT(t){sd.set(t[At],t)}function IC(t){return sd.get(t)||null}function oh(t){sd.delete(t[At])}function fT(){return sd}var Ac=class{lViewId;nodeIndex;native;component;directives;localRefs;get lView(){return IC(this.lViewId)}constructor(e,n,r){this.lViewId=e,this.nodeIndex=n,this.native=r}};function bg(t){let e=Af(t);if(e){if(Qe(e)){let n=e,r,o,i;if(TC(t)){if(r=mT(n,t),r==-1)throw new Error("The provided component was not found in the application");o=t}else if(hT(t)){if(r=vT(n,t),r==-1)throw new Error("The provided directive was not found in the application");i=yT(r,n)}else if(r=Qb(n,t),r==-1)return null;let s=Re(n[r]),a=Af(s),l=a&&!Array.isArray(a)?a:Zb(n,r,s);if(o&&l.component===void 0&&(l.component=o,Ft(l.component,l)),i&&l.directives===void 0){l.directives=i;for(let c=0;c<i.length;c++)Ft(i[c],l)}Ft(l.native,l),e=l}}else{let n=t,r=n;for(;r=r.parentNode;){let o=Af(r);if(o){let i=Array.isArray(o)?o:o.lView;if(!i)return null;let s=Qb(i,n);if(s>=0){let a=Re(i[s]),l=Zb(i,s,a);Ft(a,l),e=l;break}}}}return e||null}function Zb(t,e,n){return new Ac(t[At],e,n)}var ih="__ngContext__";function Ft(t,e){Qe(e)?(t[ih]=e[At],pT(e)):t[ih]=e}function Af(t){let e=t[ih];return typeof e=="number"?IC(e):e||null}function TC(t){return t&&t.constructor&&t.constructor.\u0275cmp}function hT(t){return t&&t.constructor&&t.constructor.\u0275dir}function Qb(t,e){let n=t[I];for(let r=$;r<n.bindingStartIndex;r++)if(Re(t[r])===e)return r;return-1}function gT(t){if(t.child)return t.child;if(t.next)return t.next;for(;t.parent&&!t.parent.next;)t=t.parent;return t.parent&&t.parent.next}function mT(t,e){let n=t[I].components;if(n)for(let r=0;r<n.length;r++){let o=n[r];if(mt(o,t)[be]===e)return o}else if(mt($,t)[be]===e)return $;return-1}function vT(t,e){let n=t[I].firstChild;for(;n;){let r=n.directiveStart,o=n.directiveEnd;for(let i=r;i<o;i++)if(t[i]===e)return n.index;n=gT(n)}return-1}function yT(t,e){let n=e[I].data[t];if(n.directiveStart===0)return he;let r=[];for(let o=n.directiveStart;o<n.directiveEnd;o++){let i=e[o];TC(i)||r.push(i)}return r}function NC(t){return AC(t[yr])}function kC(t){return AC(t[at])}function AC(t){for(;t!==null&&!qe(t);)t=t[at];return t}function*bT(t,e){let n=t.child;for(;n;)yield[n,e],n=n.next;if(t.componentOffset>-1){let o=mt(t.index,e);if(Qe(o)){let s=o[I].firstChild;for(;s;)yield[s,o],s=s.next}}let r=e[t.index];if(qe(r))for(let o=ce;o<r.length;o++){let i=r[o],a=i[I].firstChild;for(;a;)yield[a,i],a=a.next}}function*CT(t){let n=t[I].firstChild;for(;n;)yield*OC(n,t),n=n.next}function*OC(t,e){yield[t,e];for(let[n,r]of bT(t,e))yield*OC(n,r)}function*Cg(t){for(let[e,n]of CT(t))e.directiveEnd>e.directiveStart&&(yield[e,n])}function PC(t){let e=bg(t),n=e?e.lView:null;if(n===null)return Oe.NULL;let r=n[I].data[e.nodeIndex];return new ut(r,n)}var sh;(function(t){t[t.Default=0]="Default",t[t.OnPush=1]="OnPush"})(sh||(sh={}));var ah;(function(t){t[t.Emulated=0]="Emulated",t[t.None=1]="None"})(ah||(ah={}));var lh;function xg(t){lh=t}function Di(){if(lh!==void 0)return lh;if(typeof document<"u")return document;throw new L(210,!1)}var _g="r";var wg="di",Dg="s",RC="p",ad="t",xT=new P(""),FC=!1,LC=new P("",{factory:()=>FC}),_T=new P(""),wT=new P("");var DT=new P("",{factory:()=>[]}),VC=new P(""),Eg=new P("",{factory:()=>new Map}),jC=new P(""),Oc={passive:!0,capture:!0},Of=new WeakMap,Pf=new WeakMap,Er=new WeakMap,ch=["click","keydown"],dh=["mouseenter","mouseover","focusin"],sc=new Map,Qs=class{callbacks=new Set;listener=()=>{for(let e of this.callbacks)e()}};function BC(t,e){let n=Pf.get(t);if(!n){n=new Qs,Pf.set(t,n);for(let r of ch)t.addEventListener(r,n.listener,Oc)}return n.callbacks.add(e),()=>{let{callbacks:r,listener:o}=n;if(r.delete(e),r.size===0){Pf.delete(t);for(let i of ch)t.removeEventListener(i,o,Oc)}}}function HC(t,e){let n=Of.get(t);if(!n){n=new Qs,Of.set(t,n);for(let r of dh)t.addEventListener(r,n.listener,Oc)}return n.callbacks.add(e),()=>{let{callbacks:r,listener:o}=n;if(r.delete(e),r.size===0){for(let i of dh)t.removeEventListener(i,o,Oc);Of.delete(t)}}}function ET(t){let e=$C(t);return new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&Er.has(r.target)&&Er.get(r.target)?.get(e)?.listener()},t)}function ST(t,e,n,r){let o=$C(r),i=Er.get(t)?.get(o);sc.has(o)||sc.set(o,{observer:n(r),count:0});let s=sc.get(o);if(!i){i=new Qs,s.observer.observe(t);let a=Er.get(t);a?a.set(o,i):(a=new Map,Er.set(t,a)),a.set(o,i),s.count++}return i.callbacks.add(e),()=>{if(Er.get(t)?.has(o)){if(i.callbacks.delete(e),i.callbacks.size===0){s.observer.unobserve(t),s.count--;let a=Er.get(t);a&&(a.delete(o),a.size===0&&Er.delete(t))}s.count===0&&(s.observer.disconnect(),sc.delete(o))}}}function $C(t){return t?`${t.rootMargin}/${t.scrollMargin}/${typeof t.threshold=="number"?t.threshold:t.threshold?.join(`
`)}`:""}var Sg="ngb";var UC=(t,e)=>{let n=t,r=n.getAttribute(Sg)??"",o=e.get(r)??new Set;o.has(n)||o.add(n),e.set(r,o)};function MT(t,e){if(t.length>0){let n=[];for(let o of t)e.has(o)&&(n=[...n,...e.get(o)]);new Set(n).forEach(zC)}}var zC=t=>{t.removeAttribute(jb.JSACTION),t.removeAttribute(Sg),t.__jsaction_fns=void 0},GC=new P("",{factory:()=>({})}),Kb=new WeakMap;function IT(t,e){if(t==null||typeof t!="object")return;let n=Kb.get(t);n||(n=new WeakSet,Kb.set(t,n)),n.add(e)}var TT=(t,e,n,r)=>{};function NT(t,e,n,r){TT(t,e,n,r)}var Nr=new P(""),uh=class t{registry=new Map;cleanupFns=new Map;jsActionMap=_(Eg);contract=_(GC);add(e,n){if(this.registry.set(e,n),this.awaitingCallbacks.has(e)){let r=this.awaitingCallbacks.get(e);for(let o of r)o()}}get(e){return this.registry.get(e)??null}has(e){return this.registry.has(e)}cleanup(e){MT(e,this.jsActionMap);for(let n of e)this.registry.delete(n),this.jsActionMap.delete(n),this.invokeTriggerCleanupFns(n),this.hydrating.delete(n),this.awaitingCallbacks.delete(n);this.size===0&&this.contract.instance?.cleanUp()}get size(){return this.registry.size}addCleanupFn(e,n){let r=[];this.cleanupFns.has(e)&&(r=this.cleanupFns.get(e)),r.push(n),this.cleanupFns.set(e,r)}invokeTriggerCleanupFns(e){let n=this.cleanupFns.get(e)??[];for(let r of n)r();this.cleanupFns.delete(e)}hydrating=new Map;awaitingCallbacks=new Map;awaitParentBlock(e,n){let r=this.awaitingCallbacks.get(e)??[];r.push(n),this.awaitingCallbacks.set(e,r)}static \u0275prov=G({token:t,providedIn:null,factory:()=>new t})};function ld(t){return(t.flags&32)===32}var kT="__nghData__",AT=kT,OT="__nghDeferData__",Mg=OT;var PT=()=>null;function WC(t,e,n=!1){return PT(t,e,n)}function qC(t){let e=t._lView;return e[I].type===2?null:(xr(e)&&(e=e[$]),e)}var ph;(function(t){t.Hydrated="hydrated",t.Skipped="skipped",t.Mismatched="mismatched"})(ph||(ph={}));function Ig(t){return t.get(VC,!1,{optional:!0})}function RT(t,e){let n=e.get(Nr),o=e.get(eo).get(Mg,{}),i=!1,s=t,a=null,l=[];for(;!i&&s;){i=n.has(s);let c=n.hydrating.get(s);if(a===null&&c!=null){a=c.promise;break}l.unshift(s),s=o[s][RC]}return{parentBlockPromise:a,hydrationQueue:l}}function FT(t){let e=t.body.querySelectorAll("[jsaction]"),n=new Set,r=[dh.join(":;"),ch.join(":;")].join("|");for(let o of e){let i=o.getAttribute("jsaction"),s=o.getAttribute("ngb");i?.match(r)&&s!==null&&n.add(o)}return n}function LT(t,e){let n=FT(t),r=e.get(Eg);for(let o of n)UC(o,r)}var YC=()=>({});function VT(t){let e=t.get(eo,null,{optional:!0});return e!==null?e.get(Mg,{}):{}}function jT(){YC=VT}function BT(t){return YC(t)}function HT(t){return typeof t=="object"&&t.trigger===5}function $T(t){return t[ad]?.find(n=>HT(n))?.delay??null}function UT(t){let e=t[ad];if(e)for(let n of e){if(n===2)return!0;if(typeof n=="object"&&n.trigger===2)return n.intersectionObserverOptions||!0}return null}function Jb(t,e){return t[ad]?.includes(e)??!1}function zT(t){return{data:t,hydrate:{idle:Jb(t,0),immediate:Jb(t,1),timer:$T(t),viewport:UT(t)}}}function GT(t){let e=BT(t),n=new Map;for(let r in e)n.set(r,zT(e[r]));return n}function ZC(t,e){let n=t.contentQueries;if(n!==null){let r=H(null);try{for(let o=0;o<n.length;o+=2){let i=n[o],s=n[o+1];if(s!==-1){let a=t.data[s];Is(i),a.contentQueries(2,e[s],s)}}}finally{H(r)}}}function fh(t,e,n){Is(0);let r=H(null);try{e(t,n)}finally{H(r)}}function Tg(t,e,n){if(Qp(e)){let r=H(null);try{let o=e.directiveStart,i=e.directiveEnd;for(let s=o;s<i;s++){let a=t.data[s];if(a.contentQueries){let l=n[s];a.contentQueries(1,l,s)}}}finally{H(r)}}}var nt;(function(t){t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom"})(nt||(nt={}));var Gn=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},hh=class extends Gn{getTypeName(){return"HTML"}},gh=class extends Gn{getTypeName(){return"Style"}},mh=class extends Gn{getTypeName(){return"Script"}},vh=class extends Gn{getTypeName(){return"URL"}},yh=class extends Gn{getTypeName(){return"ResourceURL"}};function rt(t){return t instanceof Gn?t.changingThisBreaksApplicationSecurity:t}function Wt(t,e){let n=QC(t);if(n!=null&&n!==e){if(n==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${n} (see ${Rp})`)}return n===e}function QC(t){return t instanceof Gn&&t.getTypeName()||null}function Ng(t){return new hh(t)}function kg(t){return new gh(t)}function Ag(t){return new mh(t)}function Og(t){return new vh(t)}function Pg(t){return new yh(t)}var KC={"http://www.w3.org/2000/svg":fr,"http://www.w3.org/1998/Math/MathML":Ds},ac;function JC(){if(ac===void 0&&(ac=null,Ve.trustedTypes))try{ac=Ve.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return ac}function Ei(t){return JC()?.createHTML(t)||t}function WT(t){return JC()?.createScriptURL(t)||t}var lc;function Rg(){if(lc===void 0&&(lc=null,Ve.trustedTypes))try{lc=Ve.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return lc}function Xb(t){return Rg()?.createHTML(t)||t}function e0(t){return Rg()?.createScript(t)||t}function Rf(t){return Rg()?.createScriptURL(t)||t}function XC(t){let e=new Ch(t);return qT()?new bh(e):e}var bh=class{inertDocumentHelper;constructor(e){this.inertDocumentHelper=e}getInertBodyElement(e){e="<body><remove></remove>"+e;try{let n=new window.DOMParser().parseFromString(Ei(e),"text/html").body;return n===null?this.inertDocumentHelper.getInertBodyElement(e):(n.firstChild?.remove(),n)}catch{return null}}},Ch=class{inertDocument;constructor(e){this.inertDocument=e.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(e){let n=this.inertDocument.createElement("template");return n.innerHTML=Ei(e),n}};function qT(){try{return!!new window.DOMParser().parseFromString(Ei(""),"text/html")}catch{return!1}}var YT=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function pa(t){return t=String(t),t.match(YT)?t:"unsafe:"+t}function Qn(t){let e=Object.create(null);for(let n of t.split(","))e[n]=!0;return e}function fa(...t){let e=Object.create(null);for(let n of t)for(let r in n)Object.hasOwn(n,r)&&(e[r]=!0);return e}var ex=Qn("area,br,col,hr,img,wbr"),tx=Qn("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),nx=Qn("rp,rt"),ZT=fa(nx,tx),QT=fa(tx,Qn("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),KT=fa(nx,Qn("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),xh=fa(ex,QT,KT,ZT),rx=Qn("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),JT=Qn("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),XT=Qn("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),_h=fa(rx,JT,XT),eN=Qn("script,style,template"),wh=class{sanitizedSomething=!1;buf=[];sanitizeChildren(e){let n=e.firstChild,r=!0,o=[];for(;n;){if(n.nodeType===Node.ELEMENT_NODE?r=this.startElement(n):n.nodeType===Node.TEXT_NODE?this.chars(n.nodeValue):this.sanitizedSomething=!0,r&&n.firstChild){o.push(n),n=EC(n);continue}for(;n;){n.nodeType===Node.ELEMENT_NODE&&this.endElement(n);let i=yg(n);if(i){n=i;break}n=o.pop()}}return this.buf.join("")}startElement(e){let n=rh(e).toLowerCase();if(!Object.hasOwn(xh,n))return this.sanitizedSomething=!0,!Object.hasOwn(eN,n);this.buf.push("<"),this.buf.push(n);let r=e.attributes;for(let o=0;o<r.length;o++){let i=r.item(o),s=i.name,a=s.toLowerCase();if(!Object.hasOwn(_h,a)){this.sanitizedSomething=!0;continue}let l=i.value;rx[a]&&(l=pa(l)),this.buf.push(" ",s,'="',t0(l),'"')}return this.buf.push(">"),!0}endElement(e){let n=rh(e).toLowerCase();Object.hasOwn(xh,n)&&!Object.hasOwn(ex,n)&&(this.buf.push("</"),this.buf.push(n),this.buf.push(">"))}chars(e){this.buf.push(t0(e))}},tN=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,nN=/([^\#-~ |!])/g;function t0(t){return t.replace(/&/g,"&amp;").replace(tN,function(e){let n=e.charCodeAt(0),r=e.charCodeAt(1);return"&#"+((n-55296)*1024+(r-56320)+65536)+";"}).replace(nN,function(e){return"&#"+e.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var cc;function cd(t,e){let n=null;try{cc=cc||XC(t);let r=e?String(e):"";n=cc.getInertBodyElement(r);let o=5,i=r;do{if(o===0)throw new Error("Failed to sanitize html because the input is unstable");o--,r=i,i=n.innerHTML,n0(n),n=null,n=cc.getInertBodyElement(r)}while(r!==i);let a=new wh().sanitizeChildren(Fg(n)||n);return Ei(a)}finally{n&&n0(n)}}function n0(t){let e=Fg(t)||t;for(;e.firstChild;)e.firstChild.remove()}function Fg(t){return"content"in t&&rN(t)?t.content:null}function rN(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}function ox(t,e){return t.createText(e)}function ix(t,e,n){t.setValue(e,n)}function sx(t,e){return t.createComment(cT(e))}function Lg(t,e,n){return t.createElement(e,n)}function nn(t,e,n,r,o){t.insertBefore(e,n,r,o)}function ax(t,e,n){t.appendChild(e,n)}function r0(t,e,n,r,o){r!==null?nn(t,e,n,r,o):ax(t,e,n)}function ha(t,e,n,r){t.removeChild(null,e,n,r)}function dd(t,e,n,r,o,i,s){if(i==null)s?.(i,r||"",o),t.removeAttribute(e,o,n);else{let a=s==null?ne(i):s(i,r||"",o);t.setAttribute(e,o,a,n)}}function oN(t,e,n){t.setAttribute(e,"style",n)}function iN(t,e,n){n===""?t.removeAttribute(e,"class"):t.setAttribute(e,"class",n)}function lx(t,e,n){let{mergedAttrs:r,classes:o,styles:i}=n;r!==null&&NI(t,e,r),o!==null&&iN(t,e,o),i!==null&&oN(t,e,i)}function sN(t){let e=C();t.src="",t.srcdoc=Ei(""),ha(e[ee],t)}function cx(t,e=!0){if(t[0]!=":")return[null,t];let n=t.indexOf(":",1);if(n===-1||n===1){if(e)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,n),t.slice(n+1)]}function Vg(t,e,n){if(e!==void 0&&n!==void 0&&fx(e,n)!==ae.HTML)return t;let r=ga();return r?Xb(r.sanitize(ae.HTML,t)||""):Wt(t,"HTML")?Xb(rt(t)):cd(Di(),ne(t))}function jg(t){let e=ga();return e?e.sanitize(ae.STYLE,t)||"":Wt(t,"Style")?rt(t):ne(t)}function ud(t){let e=ga();return e?e.sanitize(ae.URL,t)||"":Wt(t,"URL")?rt(t):pa(ne(t))}function pd(t){let e=ga();if(e)return Rf(e.sanitize(ae.RESOURCE_URL,t)||"");if(t==null)return Rf("");if(Wt(t,"ResourceURL"))return Rf(rt(t));throw new L(-904,!1)}function Bg(t){let e=ga();if(e)return e0(e.sanitize(ae.SCRIPT,t)||"");if(Wt(t,"Script"))return e0(rt(t));throw new L(905,!1)}function dx(t){return Ei(t[0])}function ux(t){return WT(t[0])}function aN(t,e){switch(fx(t,e)){case ae.RESOURCE_URL:return pd;case ae.URL:return ud;default:return null}}function px(t,e,n){return aN(e,n)?.(t)??t}function ga(){let t=C();return t&&t[Dt].sanitizer}function fx(t,e){let[n,r]=hx(t);return Es(r,e,n)}function hx(t){t=t.toLowerCase();let e=cx(t,!1);if(e[0])return e;let r=He()===-1?null:Rt(),o=r?.namespace;if(t==="#host"&&r?.type===2){let i=Be(r,C());if(i.tagName&&(t=i.tagName.toLowerCase()),o==null){let s=i.namespaceURI;o=s&&KC[s]}}return[o,t]}var dc=new Set(["href","xlink:href"]),lN={animate:{to:dc,values:dc,from:dc},set:{to:dc}};function Hg(t,e,n){let o=He()===-1?null:Rt();if(o&&o.type!==2)return t;let[i,s]=hx(e);if(Es(s,n,i)!==ae.ATTRIBUTE_NO_BINDING)return t;let l=C();if(o){if(s==="iframe"){let d=Be(o,l);sN(d)}else if(i===fr||!i){let d=lN[s]?.[n.toLowerCase()];if(d){let u=Be(o,l);if(cN(u,d))throw new L(-910,!1);return t}}}let c=!1;throw new L(-910,c)}function cN(t,e){for(let n of t.getAttributeNames()){if(n.toLowerCase()!=="attributename")continue;let r=t.getAttribute(n);if(r!==null&&e.has(r.toLowerCase()))return r}return null}var dN=!1,Z8=new P("",{factory:()=>dN});function Si(t){return t.ownerDocument.defaultView}function fd(t){return t.ownerDocument}function gx(t){return t.ownerDocument.body}function Fs(t){return t instanceof Function?t():t}function uN(t,e,n){let r=t.length;for(;;){let o=t.indexOf(e,n);if(o===-1)return o;if(o===0||t.charCodeAt(o-1)<=32){let i=e.length;if(o+i===r||t.charCodeAt(o+i)<=32)return o}n=o+1}}var mx="ng-template";function pN(t,e,n,r){let o=0;if(r){for(;o<e.length&&typeof e[o]=="string";o+=2)if(e[o]==="class"&&uN(e[o+1].toLowerCase(),n,0)!==-1)return!0}else if($g(t))return!1;if(o=e.indexOf(1,o),o>-1){let i;for(;++o<e.length&&typeof(i=e[o])=="string";)if(i.toLowerCase()===n)return!0}return!1}function $g(t){return t.type===4&&t.value!==mx}function fN(t,e,n){let r=t.type===4&&!n?mx:t.value;return e===r}function hN(t,e,n){let r=4,o=t.attrs,i=o!==null?vN(o):0,s=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!s&&!tn(r)&&!tn(l))return!1;if(s&&tn(l))continue;s=!1,r=l|r&1;continue}if(!s)if(r&4){if(r=2|r&1,l!==""&&!fN(t,l,n)||l===""&&e.length===1){if(tn(r))return!1;s=!0}}else if(r&8){if(o===null||!pN(t,o,l,n)){if(tn(r))return!1;s=!0}}else{let c=e[++a],d=gN(l,o,$g(t),n);if(d===-1){if(tn(r))return!1;s=!0;continue}if(c!==""){let u;if(d>i?u="":u=o[d+1].toLowerCase(),r&2&&c!==u){if(tn(r))return!1;s=!0}}}}return tn(r)||s}function tn(t){return(t&1)===0}function gN(t,e,n,r){if(e===null)return-1;let o=0;if(r||!n){let i=!1;for(;o<e.length;){let s=e[o];if(s===t)return o;if(s===3||s===6)i=!0;else if(s===1||s===2){let a=e[++o];for(;typeof a=="string";)a=e[++o];continue}else{if(s===4)break;if(s===0){o+=4;continue}}o+=i?1:2}return-1}else return yN(e,t)}function vx(t,e,n=!1){for(let r=0;r<e.length;r++)if(hN(t,e[r],n))return!0;return!1}function mN(t){let e=t.attrs;if(e!=null){let n=e.indexOf(5);if((n&1)===0)return e[n+1]}return null}function vN(t){for(let e=0;e<t.length;e++){let n=t[e];if(sC(n))return e}return t.length}function yN(t,e){let n=t.indexOf(4);if(n>-1)for(n++;n<t.length;){let r=t[n];if(typeof r=="number")return-1;if(r===e)return n;n++}return-1}function bN(t,e){e:for(let n=0;n<e.length;n++){let r=e[n];if(t.length===r.length){for(let o=0;o<t.length;o++)if(t[o]!==r[o])continue e;return!0}}return!1}function o0(t,e){return t?":not("+e.trim()+")":e}function CN(t){let e=t[0],n=1,r=2,o="",i=!1;for(;n<t.length;){let s=t[n];if(typeof s=="string")if(r&2){let a=t[++n];o+="["+s+(a.length>0?'="'+a+'"':"")+"]"}else r&8?o+="."+s:r&4&&(o+=" "+s);else o!==""&&!tn(s)&&(e+=o0(i,o),o=""),r=s,i=i||!tn(r);n++}return o!==""&&(e+=o0(i,o)),e}function xN(t){return t.map(CN).join(",")}function _N(t){let e=[],n=[],r=1,o=2;for(;r<t.length;){let i=t[r];if(typeof i=="string")o===2?i!==""&&e.push(i,t[++r]):o===8&&n.push(i);else{if(!tn(o))break;o=i}r++}return n.length&&e.push(1,...n),e}var me={},rn;(function(t){t[t.Important=1]="Important",t[t.DashCase=2]="DashCase"})(rn||(rn={}));var Dh;function Ug(t,e){return Dh(t,e)}function wN(t){Dh===void 0&&(Dh=t())}var yx=new P("",{factory:()=>!1}),bx=new P("",{factory:()=>DN}),DN=4e3;function Pc(t){if(!t)return 0;let e=t.toLowerCase().indexOf("ms")>-1?1:1e3;return parseFloat(t)*e}function go(t,e){return t.getPropertyValue(e).split(",").map(r=>r.trim())}function EN(t){let e=go(t,"transition-property"),n=go(t,"transition-duration"),r=go(t,"transition-delay"),o={propertyName:"",duration:0,animationName:void 0};for(let i=0;i<e.length;i++){let s=Pc(r[i])+Pc(n[i]);s>o.duration&&(o.propertyName=e[i],o.duration=s)}return o}function SN(t){let e=go(t,"animation-name"),n=go(t,"animation-delay"),r=go(t,"animation-duration"),o=go(t,"animation-iteration-count"),i={animationName:"",propertyName:void 0,duration:0};for(let s=0;s<e.length;s++){let a=Pc(n[s])+Pc(r[s]),l=o[s];a>i.duration&&l!=="infinite"&&(i.animationName=e[s],i.duration=a)}return i}function Cx(t,e){return t!==void 0&&t.duration>e.duration}function xx(t){return(t.animationName!=null||t.propertyName!=null)&&t.duration>0}function _x(t){let e=t.effect?.getTiming();if(e===void 0)return;let n=typeof e.duration=="number"?e.duration:0,r=(e.delay??0)+n,o=t.playbackRate;return o!==void 0&&o!==0&&o!==1&&(r/=Math.abs(o)),r}function MN(t,e){let n=getComputedStyle(t),r=SN(n),o=EN(n),i=r.duration>o.duration?r:o;Cx(e.get(t),i)||xx(i)&&e.set(t,i)}function wx(t,e,n){if(!n)return;let r=t.getAnimations();return r.length===0?MN(t,e):IN(t,e,r)}function IN(t,e,n){let r={animationName:void 0,propertyName:void 0,duration:0};for(let o of n){if(o.effect?.getTiming()?.iterations===1/0)continue;let s=_x(o)??0,a,l;o.animationName?l=o.animationName:a=o.transitionProperty,s>=r.duration&&(r={animationName:l,propertyName:a,duration:s})}Cx(e.get(t),r)||xx(r)&&e.set(t,r)}var wn=new Set,TN=!1,NN=1,Io=(typeof ngServerMode>"u"||!ngServerMode)&&typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";function hd(t){return t[se].get(yx,TN)}function kN(t,e,n){let r=pi.get(t);if(r){for(let o of e)r.classList.push(o);for(let o of n)r.cleanupFns.push(o)}else pi.set(t,{classList:e,cleanupFns:n})}function zg(t){let e=pi.get(t);if(e){for(let n of e.cleanupFns)n();pi.delete(t)}mo.delete(t)}var AN=()=>{},pi=new WeakMap,mo=new WeakMap,Ks=new WeakMap;function Dx(t){return t?t[br]??t:null}var ni=new WeakSet;function Eh(t,e){let n=Ks.get(t);if(n&&n.length>0){let r=n.findIndex(o=>o.el===e);r>-1&&n.splice(r,1)}n?.length===0&&Ks.delete(t)}function ON(t,e,n){let r=Ks.get(t);if(!r||r.length===0)return;let o=e.parentNode,i=e.previousSibling,s=Dx(n);for(let a=r.length-1;a>=0;a--){let{el:l,declarationView:c}=r[a],d=l.parentNode;l===e?(r.splice(a,1),ni.add(l),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):i&&l===i?(r.splice(a,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l)):d&&o&&d!==o&&(s===null||c===null||s===c)&&(r.splice(a,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l))}}function Gg(t,e,n){let r=Dx(n),o=Ks.get(t);o?o.some(i=>i.el===e)||o.push({el:e,declarationView:r}):Ks.set(t,[{el:e,declarationView:r}])}function Rc(t){let e=t[Ot]??={};return e.enter??=new Map}function yo(t){let e=t[Ot]??={};return e.leave??=new Map}function Ex(t){let e=typeof t=="function"?t():t;for(;typeof e=="function";)e=e();let n=Array.isArray(e)?e:null;return typeof e=="string"&&(n=e.trim().split(/\s+/).filter(r=>r)),n}function Js(t,e,n){for(let r of n)t.removeClass(e,r)}function Sx(t,e,n){for(let r of n)t.addClass(e,r)}function PN(t,e){if(!Io)return;let n=pi.get(t);n&&n.classList.length>0&&RN(t,n.classList)&&Js(e,t,n.classList),zg(t)}function RN(t,e){for(let n of e)if(t.classList.contains(n))return!0;return!1}function Xs(t){return t.composedPath?t.composedPath()[0]:t.target}function Wg(t,e){let n=mo.get(e);if(n===void 0)return!0;if(e!==Xs(t))return!1;let r=t.animation;if(r){let o=_x(r);if(o!==void 0&&o+NN<n.duration)return!1}return n.animationName!==void 0?t.animationName===n.animationName:n.propertyName!==void 0?n.propertyName==="all"||t.propertyName===n.propertyName:!1}function gd(t,e,n){let r=t.get(e.index)??{animateFns:[]};r.animateFns.push(n),t.set(e.index,r)}function Sh(t,e){if(t)for(let n of t)n();for(let n of e)n()}function Mh(t,e){let n=yo(t).get(e.index);n&&(n.resolvers=void 0)}function uc(t,e,n,r,o){Eh(e,n),Sh(r,o),Mh(t,e)}var ea;(function(t){t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER"})(ea||(ea={}));var Kn=new P(""),i0=new Set;function ot(t){i0.has(t)||(i0.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var ta=class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})},Mx=[0,1,2,3],Fc=class t{ngZone=_(we);scheduler=_(fn);errorHandler=_(_t,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){_(Kn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&ge(de.AfterRenderHooksStart),this.executing=!0;for(let n of Mx)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[n]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[n];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let n of this.sequences)n.afterRun(),n.once&&(this.sequences.delete(n),n.destroy());for(let n of this.deferredRegistrations)this.sequences.add(n);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&ge(de.AfterRenderHooksEnd)}register(e){let{view:n}=e;n!==void 0?((n[io]??=[]).push(e),po(n),n[W]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,n){return n?n.run(ea.AFTER_NEXT_RENDER,e):e()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})},Lc=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(e,n,r,o,i,s=null){this.impl=e,this.hooks=n,this.view=r,this.once=o,this.snapshot=s,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let e=this.view?.[io];e&&(this.view[io]=e.filter(n=>n!==this))}};function Ix(t,e){let n=e?.injector??_(Oe);return typeof ngServerMode<"u"&&ngServerMode?qg:(ot("NgAfterRender"),Tx(t,n,e,!1))}function ma(t,e){let n=e?.injector??_(Oe);return typeof ngServerMode<"u"&&ngServerMode?qg:(ot("NgAfterNextRender"),Tx(t,n,e,!0))}function FN(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function Tx(t,e,n,r){let o=e.get(ta);o.impl??=e.get(Fc);let i=e.get(Kn,null,{optional:!0}),s=n?.manualCleanup!==!0?e.get(Ne):null,a=e.get(to,null,{optional:!0}),l=new Lc(o.impl,FN(t),a?.view,r,s,i?.snapshot(null));return o.impl.register(l),l}var qg={destroy(){}},va=new P("",{factory:()=>{let t=_(xt),e=new Set;return t.onDestroy(()=>e.clear()),{queue:e,isScheduled:!1,scheduler:null,injector:t}}});function Nx(t,e,n,r){if(Array.isArray(n))for(let o of n)t.queue.add(o),r?.detachedLeaveAnimationFns?.push(o);else t.queue.add(n),r?.detachedLeaveAnimationFns?.push(n);t.scheduler&&t.scheduler(e)}function LN(t,e){if(Array.isArray(e))for(let n of e)t.queue.delete(n);else t.queue.delete(e)}function VN(t,e){let n=t.get(va);if(e.detachedLeaveAnimationFns){for(let r of e.detachedLeaveAnimationFns)n.queue.delete(r);e.detachedLeaveAnimationFns=void 0}}function jN(t){let e=t.get(va);e.isScheduled||(ma(()=>{e.isScheduled=!1;for(let n of e.queue)n();e.queue.clear()},{injector:e.injector}),e.isScheduled=!0)}function md(t){let e=t.get(va);e.scheduler=jN,e.scheduler(t)}function Yg(t,e){let n=t.get(va);for(let[r,o]of e)Nx(n,t,o.animateFns)}var Vc=null,Zg=null;function s0(t,e,n,r){Vc?.maybeQueueEnterAnimation(t,e,n,r)}function a0(t,e,n,r){Vc===null?r(!1):Vc.runLeaveAnimationsWithCallback(t,e,n,r)}function BN(t){Zg?.initViewDetachAnimations(t)}function HN(t){Zg?.clearViewDetachAnimations(t)}function vd(){Vc??={maybeQueueEnterAnimation:$N,runLeaveAnimationsWithCallback:UN}}function kx(){Zg??={initViewDetachAnimations:Ax,clearViewDetachAnimations:Px}}function $N(t,e,n,r){let o=t?.[Ot]?.enter;e!==null&&o&&o.has(n.index)&&Yg(r,o)}function UN(t,e,n,r){let o;try{o=n.get(va)}catch{return r(!1)}let i=t?t[Ot]??={}:void 0;i?.enter?.has(e.index)&&LN(o,i.enter.get(e.index).animateFns);let s=zN(t,e,i);if(s.size===0&&!(t?Qg(t,e):!1))return r(!1);t&&wn.add(t[At]),Nx(o,n,()=>GN(t,e,i,s,r),i)}function zN(t,e,n){let r=new Map,o=n?.leave;if(o&&o.has(e.index)&&r.set(e.index,o.get(e.index)),t&&o)for(let[i,s]of o){if(r.has(i))continue;let l=t[I].data[i].parent;for(;l;){if(l===e){r.set(i,s);break}l=l.parent}}return r}function GN(t,e,n,r,o){let i=[];if(n){if(n.leave)for(let[s]of r){if(!n.leave.has(s))continue;let a=n.leave.get(s);for(let l of a.animateFns){let{promise:c}=l();i.push(c)}}n.detachedLeaveAnimationFns=void 0}if(t&&Kg(t,e,i),i.length>0){let s=n||t?.[Ot];if(s){let a=s.running;a&&i.push(a),s.running=Promise.allSettled(i),YN(t,s.running,o)}else Promise.allSettled(i).then(()=>{t&&wn.delete(t[At]),o(!0)})}else t&&wn.delete(t[At]),o(!1)}function Qg(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=ce;o<r.length;o++){let i=r[o];if(i[I].type===2&&WN(i))return!0}}let n=e.child;for(;n;){if(Qg(t,n))return!0;n=n.next}return!1}function WN(t){let e=t[Ot];if(e?.leave&&e.leave.size>0)return!0;let n=t[I].firstChild;for(;n;){if(Qg(t,n))return!0;n=n.next}return!1}function Kg(t,e,n){if(e.type&12){let o=t[e.index];if(qe(o))for(let i=ce;i<o.length;i++){let s=o[i];s[I].type===2&&qN(s,n)}}let r=e.child;for(;r;)Kg(t,r,n),r=r.next}function qN(t,e){let n=t[Ot];if(n&&n.leave)for(let o of n.leave.values())for(let i of o.animateFns){let{promise:s}=i();e.push(s)}let r=t[I].firstChild;for(;r;)Kg(t,r,e),r=r.next}function YN(t,e,n){e.then(()=>{t[Ot]?.running===e&&(t[Ot].running=void 0,wn.delete(t[At])),n(!0)})}function Ax(t){let e=t[Ot]??={};e.detachedLeaveAnimationFns=[];let n=t[I].firstChild;for(;n;)Ox(t,n),n=n.next}function Ox(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=ce;o<r.length;o++){let i=r[o];i[I].type===2&&Ax(i)}}let n=e.child;for(;n;)Ox(t,n),n=n.next}function Px(t){let e=t[Ot];if(e&&e.detachedLeaveAnimationFns&&e.detachedLeaveAnimationFns.length>0){let r=t[se];VN(r,e),wn.delete(t[At]),e.detachedLeaveAnimationFns=void 0}else e&&(e.detachedLeaveAnimationFns=void 0);let n=t[I].firstChild;for(;n;)Rx(t,n),n=n.next}function Rx(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=ce;o<r.length;o++){let i=r[o];i[I].type===2&&Px(i)}}let n=e.child;for(;n;)Rx(t,n),n=n.next}function si(t,e,n,r,o,i,s,a){if(o!=null){let l,c=!1;qe(o)?l=o:Qe(o)&&(c=!0,o=o[tt]);let d=Re(o);t===0&&r!==null?(s0(a,r,i,n),s==null?ax(e,r,d):nn(e,r,d,s||null,!0)):t===1&&r!==null?(nn(e,r,d,s||null,!0),ON(i,d,a),ni.has(d)||s0(a,r,i,n)):t===2?(a?.[Ot]?.leave?.has(i.index)&&Gg(i,d,a),ni.delete(d),a0(a,i,n,u=>{if(ni.has(d)){ni.delete(d);return}ha(e,d,c,u)})):t===3&&(ni.delete(d),a0(a,i,n,()=>{e.destroyNode(d)})),l!=null&&tk(e,t,n,l,i,r,s)}}function Fx(t,e){Lx(t,e),e[tt]=null,e[Pe]=null}function ZN(t,e,n,r,o,i){r[tt]=o,r[Pe]=e,bd(t,r,n,1,o,i)}function Lx(t,e){e[Dt].changeDetectionScheduler?.notify(9),bd(t,e,e[ee],2,null,null)}function QN(t){let e=t[yr];if(!e)return Ff(t[I],t);for(;e;){let n=null;if(Qe(e))n=e[yr];else{let r=e[ce];r&&(n=r)}if(!n){for(;e&&!e[at]&&e!==t;)Qe(e)&&Ff(e[I],e),e=e[Se];e===null&&(e=t),Qe(e)&&Ff(e[I],e),n=e&&e[at]}e=n}}function Jg(t,e){let n=t[ao],r=n.indexOf(e);n.splice(r,1)}function ya(t,e){if(Pt(e))return;let n=e[ee];n.destroyNode&&bd(t,e,n,3,null,null),QN(e)}function Ff(t,e){if(Pt(e))return;let n=H(null);try{e[W]&=-129,e[W]|=256,e[Et]&&ar(e[Et]),JN(t,e),KN(t,e),e[I].type===1&&e[ee].destroy();let r=e[Cr];if(r!==null&&qe(e[Se])){r!==e[Se]&&Jg(r,e);let o=e[gn];o!==null&&o.detachView(t)}oh(e)}finally{H(n)}}function KN(t,e){let n=t.cleanup,r=e[Qo];if(n!==null)for(let s=0;s<n.length-1;s+=2)if(typeof n[s]=="string"){let a=n[s+3];a>=0?r[a]():r[-a].unsubscribe(),s+=2}else{let a=r[n[s+1]];n[s].call(a)}r!==null&&(e[Qo]=null);let o=e[Rn];if(o!==null){e[Rn]=null;for(let s=0;s<o.length;s++){let a=o[s];a()}}let i=e[Ln];if(i!==null){e[Ln]=null;for(let s of i)s.destroy()}}function JN(t,e){let n;if(t!=null&&(n=t.destroyHooks)!=null)for(let r=0;r<n.length;r+=2){let o=e[n[r]];if(!(o instanceof vo)){let i=n[r+1];if(Array.isArray(i))for(let s=0;s<i.length;s+=2){let a=o[i[s]],l=i[s+1];ge(de.LifecycleHookStart,a,l);try{l.call(a)}finally{ge(de.LifecycleHookEnd,a,l)}}else{ge(de.LifecycleHookStart,o,i);try{i.call(o)}finally{ge(de.LifecycleHookEnd,o,i)}}}}}function Vx(t,e,n){if(e===null)throw new L(510,!1);return jx(t,e.parent,n)}function jx(t,e,n){let r=e;for(;r!==null&&r.type&168;)e=r,r=e.parent;if(r===null)return n[tt];if(mn(r)){let{encapsulation:o}=t.data[r.directiveStart+r.componentOffset];if(o===nt.None||o===nt.Emulated)return null}return Be(r,n)}function Bx(t,e,n){return $x(t,e,n)}function Hx(t,e,n){return t.type&40?Be(t,n):null}var $x=Hx,Ih;function Ux(t,e){$x=t,Ih=e}function yd(t,e,n,r){let o=Vx(t,r,e),i=e[ee],s=r.parent||e[Pe],a=Bx(s,r,e);if(o!=null)if(Array.isArray(n))for(let l=0;l<n.length;l++)r0(i,o,n[l],a,!1);else r0(i,o,n,a,!1);Ih!==void 0&&Ih(i,r,e,n,o)}function Ls(t,e){if(e!==null){let n=e.type;if(n&3)return Be(e,t);if(n&4)return Th(-1,t[e.index]);if(n&8){let r=e.child;if(r!==null)return Ls(t,r);{let o=t[e.index];return qe(o)?Th(-1,o):Re(o)}}else{if(n&128)return Ls(t,e.next);if(n&32)return Ug(e,t)()||Re(t[e.index]);{let r=zx(t,e);if(r!==null){if(Array.isArray(r))return r[0];let o=pn(t[je]);return Ls(o,r)}else return Ls(t,e.next)}}}return null}function zx(t,e){if(e!==null){let r=t[je][Pe],o=e.projection;return r.projection[o]}return null}function Th(t,e){let n=ce+t+1;if(n<e.length){let r=e[n],o=r[I].firstChild;if(o!==null)return Ls(r,o)}return e[so]}function Xg(t,e,n,r,o,i,s){for(;n!=null;){let a=r[se];if(n.type===128){n=n.next;continue}let l=r[n.index],c=n.type;if(s&&e===0&&(l&&Ft(Re(l),r),n.flags|=2),!ld(n))if(c&8)Xg(t,e,n.child,r,o,i,!1),si(e,t,a,o,l,n,i,r);else if(c&32){let d=Ug(n,r),u;for(;u=d();)si(e,t,a,o,u,n,i,r);si(e,t,a,o,l,n,i,r)}else c&16?Gx(t,e,r,n,o,i):si(e,t,a,o,l,n,i,r);n=s?n.projectionNext:n.next}}function bd(t,e,n,r,o,i){t.type===3?XN(n,r,e,o,i):Xg(n,r,t.firstChild,e,o,i,!1)}function XN(t,e,n,r,o){let s=n[I].firstChild,a=s.next,l=Re(n[s.index]),c=Re(n[a.index]),d=a.index+1,u=n[d];if(e===1||e===0)r!==null&&(u&&u.hasChildNodes()?nn(t,r,u,o,!0):(nn(t,r,l,o,!0),nn(t,r,c,o,!0)));else if(e===2){if(u||(u=document.createDocumentFragment(),n[d]=u),l&&l.parentNode===u)return;let f=l;for(;f!==null;){let h=f.nextSibling;if(u.appendChild(f),f===c)break;f=h}}}function ek(t,e,n){let r=e[ee],o=Vx(t,n,e),i=n.parent||e[Pe],s=Bx(i,n,e);Gx(r,0,e,n,o,s)}function Gx(t,e,n,r,o,i){let s=n[je],l=s[Pe].projection[r.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];si(e,t,n[se],o,d,r,i,n)}else{let c=l,d=s[Se];MC(r)&&(c.flags|=128),Xg(t,e,c,d,o,i,!0)}}function tk(t,e,n,r,o,i,s){let a=r[so],l=Re(r);if(a!==l&&si(e,t,n,i,a,o,s),(r[W]&4)===0)for(let c=ce;c<r.length;c++){let d=r[c];bd(d[I],d,t,e,i,a)}}function nk(t,e,n,r,o){if(e)o?t.addClass(n,r):t.removeClass(n,r);else{let i=r.indexOf("-")===-1?void 0:rn.DashCase;o==null?t.removeStyle(n,r,i):(typeof o=="string"&&o.endsWith("!important")&&(o=o.slice(0,-10),i|=rn.Important),t.setStyle(n,r,o,i))}}function Cd(t,e,n,r,o,i,s,a,l,c,d){let u=$+r,f=u+o,h=rk(u,f),b=typeof c=="function"?c():c;return h[I]={type:t,blueprint:h,template:n,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i=="function"?i():i,pipeRegistry:typeof s=="function"?s():s,firstChild:null,schemas:l,consts:b,incompleteFirstPass:!1,ssrId:d}}function rk(t,e){let n=[];for(let r=0;r<e;r++)n.push(r<t?null:me);return n}function Wx(t){let e=t.tView;return e===null||e.incompleteFirstPass?t.tView=Cd(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):e}function ba(t,e,n,r,o,i,s,a,l,c,d){let u=e.blueprint.slice();return u[tt]=o,u[W]=r|4|128|8|64|1024,(c!==null||t&&t[W]&2048)&&(u[W]|=2048),Xp(u),u[Se]=u[br]=t,u[be]=n,u[Dt]=s||t&&t[Dt],u[ee]=a||t&&t[ee],u[se]=l||t&&t[se]||null,u[Pe]=i,u[At]=uT(),u[vr]=d,u[Yp]=c,u[je]=e.type==2?t[je]:u,u}function ok(t,e,n){let r=Be(e,t),o=Wx(n),i=t[Dt].rendererFactory,s=xd(t,ba(t,o,null,em(n),r,e,null,i.createRenderer(r,n),null,null,null));return t[e.index]=s}function em(t){let e=16;return t.onPush&&(e=64),e}function Ca(t,e,n,r){if(n===0)return-1;let o=e.length;for(let i=0;i<n;i++)e.push(r),t.blueprint.push(r),t.data.push(null);return o}function xd(t,e){return t[yr]?t[_s][at]=e:t[yr]=e,t[_s]=e,e}function p(t=1){qx(J(),C(),He()+t,!1)}function qx(t,e,n,r){if(!r)if((e[W]&3)===3){let i=t.preOrderCheckHooks;i!==null&&mc(e,i,n)}else{let i=t.preOrderHooks;i!==null&&vc(e,i,0,n)}bn(n)}var fi;(function(t){t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform"})(fi||(fi={}));function bo(t,e,n,r){let o=H(null);try{let[i,s,a]=t.inputs[n],l=null;(s&fi.SignalBased)!==0&&(l=e[i][Ae]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):a!==null&&(r=a.call(e,r)),t.setInput!==null?t.setInput(e,l,r,n,i):eC(e,l,i,r)}finally{H(o)}}function Yx(t,e,n,r,o){let i=He(),s=r&2;try{bn(-1),s&&e.length>$&&qx(t,e,$,!1);let a=s?de.TemplateUpdateStart:de.TemplateCreateStart;ge(a,o,n),n(r,o)}finally{bn(i);let a=s?de.TemplateUpdateEnd:de.TemplateCreateEnd;ge(a,o,n)}}function _d(t,e,n){ck(t,e,n),(n.flags&64)===64&&dk(t,e,n)}function Mi(t,e,n=Be){let r=e.localNames;if(r!==null){let o=e.index+1;for(let i=0;i<r.length;i+=2){let s=r[i+1],a=s===-1?n(e,t):t[s];t[o++]=a}}}function ik(t,e,n,r){let i=r.get(LC,FC)||n===nt.ShadowDom||n===nt.ExperimentalIsolatedShadowDom,s=t.selectRootElement(e,i);return sk(s),s}function sk(t){ak(t)}var ak=()=>null;function lk(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function tm(t,e,n,r,o,i){let s=e[I];if(Ed(t,s,e,n,r)){mn(t)&&Qx(e,t.index);return}t.type&3&&(n=lk(n)),nm(t,e,n,r,o,i)}function nm(t,e,n,r,o,i){if(t.type&3){let s=Be(t,e);r=i!=null?i(r,t.value||"",n):r,r=Zx(n,s,r),o.setProperty(s,n,r)}else t.type&12}function Zx(t,e,n,r=!1){return t==="src"&&(e.tagName==="IMG"||e.tagName==="VIDEO")?n==null?r?n:"":rt(n):n}function Qx(t,e){let n=mt(e,t);n[W]&16||(n[W]|=64)}function ck(t,e,n){let r=n.directiveStart,o=n.directiveEnd;mn(n)&&ok(e,n,t.data[r+n.componentOffset]),t.firstCreatePass||Ic(n,e);let i=n.initialInputs;for(let s=r;s<o;s++){let a=t.data[s],l=Ys(e,t,s,n);if(Ft(l,e),i!==null&&fk(e,s-r,l,a,n,i),Xt(a)){let c=mt(n.index,e);c[be]=Ys(e,t,s,n)}}}function dk(t,e,n){let r=n.directiveStart,o=n.directiveEnd,i=n.index,s=wb();try{bn(i);for(let a=r;a<o;a++){let l=t.data[a],c=e[a];Zl(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&uk(l,c)}}finally{bn(-1),Zl(s)}}function uk(t,e){t.hostBindings!==null&&t.hostBindings(1,e)}function rm(t,e){let n=t.directiveRegistry,r=null;if(n)for(let o=0;o<n.length;o++){let i=n[o];vx(e,i.selectors,!1)&&(r??=[],Xt(i)?r.unshift(i):r.push(i))}return r}function pk(t,e,n,r,o,i){let s=Be(t,e);r=Zx(n,s,r,!0),dd(e[ee],s,i,t.value,n,r,o)}function fk(t,e,n,r,o,i){let s=i[e];if(s!==null)for(let a=0;a<s.length;a+=2){let l=s[a],c=s[a+1];bo(r,n,l,c)}}function wd(t,e,n,r,o){let i=$+n,s=e[I],a=o(s,e,t,r,n);e[i]=a,en(t,!0);let l=t.type===2;return l?(lx(e[ee],a,t),(bb()===0||Jo(t))&&Ft(a,e),Cb()):Ft(a,e),Ts()&&(!l||!ld(t))&&yd(s,e,a,t),t}function Dd(t){let e=t;return uf()?Yl():(e=e.parent,en(e,!1)),e}function Kx(t,e,n){return(t===null||Xt(t))&&(n=Jp(n[e.index])),n[ee]}function om(t,e){let n=t[se];if(!n)return;let r;try{r=n.get(Cn,null)}catch{r=null}r?.(e)}function Ed(t,e,n,r,o){let i=t.inputs?.[r],s=t.hostDirectiveInputs?.[r],a=!1;if(s)for(let l=0;l<s.length;l+=2){let c=s[l],d=s[l+1],u=e.data[c];bo(u,n[c],d,o),a=!0}if(i)for(let l of i){let c=n[l],d=e.data[l];bo(d,c,r,o),a=!0}return a}function hk(t,e,n,r,o,i){let s=null,a=null,l=null,c=!1,d=t.directiveToIndex.get(r.type);if(typeof d=="number"?s=d:[s,a,l]=d,a!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,o)){let u=t.hostDirectiveInputs[o];for(let f=0;f<u.length;f+=2){let h=u[f];if(h>=a&&h<=l){let b=e.data[h],x=u[f+1];bo(b,n[h],x,i),c=!0}else if(h>l)break}}return s!==null&&Object.hasOwn(r.inputs,o)&&(bo(r,n[s],o,i),c=!0),c}function gk(t,e){let n=mt(e,t),r=n[I];mk(r,n);let o=n[tt];o!==null&&n[vr]===null&&(n[vr]=WC(o,n[se])),ge(de.ComponentStart);try{Sd(r,n,n[be])}finally{ge(de.ComponentEnd,n[be])}}function mk(t,e){for(let n=e.length;n<t.blueprint.length;n++)e.push(t.blueprint[n])}function Sd(t,e,n){Jl(e);try{let r=t.viewQuery;r!==null&&fh(1,r,n);let o=t.template;o!==null&&Yx(t,e,o,1,n),t.firstCreatePass&&(t.firstCreatePass=!1),e[gn]?.finishViewCreation(t),t.staticContentQueries&&ZC(t,e),t.staticViewQueries&&fh(2,t.viewQuery,n);let i=t.components;i!==null&&vk(e,i)}catch(r){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),r}finally{e[W]&=-5,Xl()}}function vk(t,e){for(let n=0;n<e.length;n++)gk(t,e[n])}function Jn(t,e,n,r){let o=H(null);try{let i=e.tView,s=ba(t,i,n,16,null,e,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),a=t[e.index];s[Cr]=a;let l=t[gn];return l!==null&&(s[gn]=l.createEmbeddedView(i)),Sd(i,s,n),s}finally{H(o)}}function Mr(t,e){return!e||e.firstChild===null||MC(t)}var Q8=new P("");function Co(t,e,n,r,o=!1){if(t.type===3){let i=t.firstChild,s=i.next,a=Re(e[i.index]),l=Re(e[s.index]),c=a;for(;c!==null&&(r.push(c),c!==l);)c=c.nextSibling;return r}for(;n!==null;){if(n.type===128){n=o?n.projectionNext:n.next;continue}let i=e[n.index];if(i!==null)if(qe(i)){let a=i[so];a!==i[tt]&&r.push(Re(i)),i[W]&4||Jx(i,r),r.push(a)}else r.push(Re(i));let s=n.type;if(s&8)Co(t,e,n.child,r);else if(s&32){let a=Ug(n,e),l;for(;l=a();)r.push(l)}else if(s&16){let a=zx(e,n);if(Array.isArray(a))r.push(...a);else{let l=pn(e[je]);Co(l[I],l,a,r,!0)}}n=o?n.projectionNext:n.next}return r}function Jx(t,e){for(let n=ce;n<t.length;n++){let r=t[n],o=r[I].firstChild;o!==null&&Co(r[I],r,o,e)}}function Xx(t){if(t[io]!==null){for(let e of t[io])e.impl.addSequence(e);t[io].length=0}}var e_=[];function yk(t){return t[Et]??bk(t)}function bk(t){let e=e_.pop()??Object.create(xk);return e.lView=t,e}function Ck(t){t.lView[Et]!==t&&(t.lView=null,e_.push(t))}var xk={...or,consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{po(t.lView)},consumerOnSignalRead(){this.lView[Et]=this}};function _k(t){let e=t[Et]??Object.create(wk);return e.lView=t,e}var wk={...or,consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let e=pn(t.lView);for(;e&&!t_(e[I]);)e=pn(e);e&&uo(e)},consumerOnSignalRead(){this.lView[Et]=this}};function t_(t){return t.type!==2}function n_(t){if(t[Ln]===null)return;let e=!0;for(;e;){let n=!1;for(let r of t[Ln])if(r.dirty&&(n=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),t[Ln]===null))return;e=n&&!!(t[W]&4096)}}var Dk=100;function r_(t,e=0){let r=t[Dt].rendererFactory,o=!1;o||r.begin?.();try{Ek(t,e)}finally{o||r.end?.()}}function Ek(t,e){let n=ff();try{cs(!0),Nh(t,e);let r=0;for(;Ms(t);){if(r===Dk)throw new L(103,!1);r++,Nh(t,1)}}finally{cs(n)}}function o_(t,e,n,r){if(Pt(e))return;let o=e[W],i=!1,s=!1;Jl(e);let a=!0,l=null,c=null;i||(t_(t)?(c=yk(e),l=sr(c)):il()===null?(a=!1,c=_k(e),l=sr(c)):e[Et]&&(ar(e[Et]),e[Et]=null));try{Xp(e),hf(t.bindingStartIndex),n!==null&&Yx(t,e,n,2,r);let d=(o&3)===3;if(!i)if(d){let h=t.preOrderCheckHooks;h!==null&&mc(e,h,null)}else{let h=t.preOrderHooks;h!==null&&vc(e,h,0,null),Tf(e,0)}if(s||Sk(e),n_(e),s_(e,0),t.contentQueries!==null&&ZC(t,e),!i)if(d){let h=t.contentCheckHooks;h!==null&&mc(e,h)}else{let h=t.contentHooks;h!==null&&vc(e,h,1),Tf(e,1)}Ik(t,e);let u=t.components;u!==null&&l_(e,u,0);let f=t.viewQuery;if(f!==null&&fh(2,f,r),!i)if(d){let h=t.viewCheckHooks;h!==null&&mc(e,h)}else{let h=t.viewHooks;h!==null&&vc(e,h,2),Tf(e,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),e[Ul]){for(let h of e[Ul])h();e[Ul]=null}i||(Xx(e),e[W]&=-73)}catch(d){i_(e,d,i)}finally{c!==null&&(Wr(c,l),a&&Ck(c)),Xl()}}function i_(t,e,n){let r=!1,o=e,i=t,s=H(null);try{for(;i!==null;){if(qe(i)){i=i[Se];continue}let a=i[Ko];if(a)try{let l=t[je][be],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:a},u=H(null);try{a(wf(o),d)}finally{H(u)}r=!0;break}catch(l){o=l}i=i[Se]}}finally{H(s)}if(!r)throw n||po(t),o}function s_(t,e){for(let n=NC(t);n!==null;n=kC(n))for(let r=ce;r<n.length;r++){let o=n[r];a_(o,e)}}function Sk(t){for(let e=NC(t);e!==null;e=kC(e)){if(!(e[W]&2))continue;let n=e[ao];for(let r=0;r<n.length;r++){let o=n[r];uo(o)}}}function Mk(t,e,n){ge(de.ComponentStart);let r=mt(e,t);try{a_(r,n)}finally{ge(de.ComponentEnd,r[be])}}function a_(t,e){zl(t)&&Nh(t,e)}function Nh(t,e){let r=t[I],o=t[W],i=t[Et],s=!!(e===0&&o&16);if(s||=!!(o&64&&e===0),s||=!!(o&1024),s||=!!(i?.dirty&&Ki(i)),s||=!1,i&&(i.dirty=!1),t[W]&=-5121,s)o_(r,t,r.template,t[be]);else if(o&4096){let a=H(null);try{try{n_(t)}catch(c){i_(t,c,!1)}s_(t,1);let l=r.components;l!==null&&l_(t,l,1),Xx(t)}finally{H(a)}}}function l_(t,e,n){for(let r=0;r<e.length;r++)Mk(t,e[r],n)}function Ik(t,e){let n=t.hostBindingOpCodes;if(n!==null)try{for(let r=0;r<n.length;r++){let o=n[r];if(o<0)bn(~o);else{let i=o,s=n[++r],a=n[++r];_b(s,i);let l=e[i];ge(de.HostBindingsUpdateStart,l);try{a(2,l)}finally{ge(de.HostBindingsUpdateEnd,l)}}}}finally{bn(-1)}}function im(t,e){let n=ff()?64:1088;for(t[Dt].changeDetectionScheduler?.notify(e);t;){t[W]|=n;let r=pn(t);if(xr(t)&&!r)return t;t=r}return null}function sm(t,e,n,r){return[t,!0,0,e,null,r,null,n,null,null]}function c_(t,e){let n=ce+e;if(n<t.length)return t[n]}function Dn(t,e,n,r=!0){let o=e[I];if(Tk(o,e,t,n),r){let s=Th(n,t),a=e[ee],l=a.parentNode(t[so]);l!==null&&ZN(o,t[Pe],a,e,l,s)}let i=e[vr];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function xo(t,e){let n=na(t,e);return n!==void 0&&ya(n[I],n),n}function na(t,e){if(t.length<=ce)return;let n=ce+e,r=t[n];if(r){let o=r[Cr];o!==null&&o!==t&&Jg(o,r),e>0&&(t[n-1][at]=r[at]);let i=vs(t,ce+e);Fx(r[I],r);let s=i[gn];s!==null&&s.detachView(i[I]),r[Se]=null,r[at]=null,r[W]&=-129}return r}function Tk(t,e,n,r){let o=ce+r,i=n.length;r>0&&(n[o-1][at]=e),r<i-ce?(e[at]=n[o],Hp(n,ce+r,e)):(n.push(e),e[at]=null),e[Se]=n;let s=e[Cr];s!==null&&n!==s&&d_(s,e);let a=e[gn];a!==null&&a.insertView(t),Gl(e),e[W]|=128}function d_(t,e){let n=t[ao],r=e[Se];if(Qe(r))t[W]|=2;else{let o=r[Se][je];e[je]!==o&&(t[W]|=2)}n===null?t[ao]=[e]:n.push(e)}var Wn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let e=this._lView,n=e[I];return Co(n,e,n.firstChild,[])}constructor(e,n){this._lView=e,this._cdRefInjectingView=n}get context(){return this._lView[be]}set context(e){this._lView[be]=e}get destroyed(){return Pt(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[Se];if(qe(e)){let n=e[ws],r=n?n.indexOf(this):-1;r>-1&&(na(e,r),vs(n,r))}this._attachedToViewContainer=!1}ya(this._lView[I],this._lView)}onDestroy(e){Xo(this._lView,e)}markForCheck(){im(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[W]&=-129}reattach(){Gl(this._lView),this._lView[W]|=128}detectChanges(){this._lView[W]|=1024,r_(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new L(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=xr(this._lView),n=this._lView[Cr];n!==null&&!e&&Jg(n,this._lView),Lx(this._lView[I],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new L(902,!1);this._appRef=e;let n=xr(this._lView),r=this._lView[Cr];r!==null&&!n&&d_(r,this._lView),Gl(this._lView)}};var Ir=class{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=Nk;constructor(e,n,r){this._declarationLView=e,this._declarationTContainer=n,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,n){return this.createEmbeddedViewImpl(e,n)}createEmbeddedViewImpl(e,n,r){let o=Jn(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:n,dehydratedView:r});return new Wn(o)}};function Nk(){return Md(X(),C())}function Md(t,e){return t.type&4?new Ir(e,t,wi(t,e)):null}function u_(t,e,n){let r=e.insertBeforeIndex,o=Array.isArray(r)?r[0]:r;return o===null?Hx(t,e,n):Re(n[o])}function p_(t,e,n,r,o){let i=e.insertBeforeIndex;if(Array.isArray(i)){let s=r,a=null;if(e.type&3||(a=s,s=o),s!==null&&e.componentOffset===-1)for(let l=1;l<i.length;l++){let c=n[i[l]];nn(t,s,c,a,!1)}}}function kr(t,e,n,r,o){let i=t.data[e];if(i===null)i=am(t,e,n,r,o),xb()&&(i.flags|=32);else if(i.type&64){i.type=n,i.value=r,i.attrs=o;let s=ei();i.injectorIndex=s===null?-1:s.injectorIndex}return en(i,!0),i}function am(t,e,n,r,o){let i=df(),s=uf(),a=s?i:i&&i.parent,l=t.data[e]=kh(t,a,n,e,r,o);return kk(t,l,i,s),l}function kk(t,e,n,r){t.firstChild===null&&(t.firstChild=e),n!==null&&(r?n.child==null&&e.parent!==null&&(n.child=e):n.next===null&&(n.next=e,e.prev=n))}function kh(t,e,n,r,o,i){let s=e?e.injectorIndex:-1,a=0;return of()&&(a|=128),{type:n,index:r,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:o,namespace:bf(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function f_(t,e){if(t.push(e),t.length>1)for(let n=t.length-2;n>=0;n--){let r=t[n];h_(r)||Ak(r,e)&&Ok(r)===null&&Pk(r,e.index)}}function h_(t){return!(t.type&64)}function Ak(t,e){return h_(e)||t.index>e.index}function Ok(t){let e=t.insertBeforeIndex;return Array.isArray(e)?e[0]:e}function Pk(t,e){let n=t.insertBeforeIndex;Array.isArray(n)?n[0]=e:(Ux(u_,p_),t.insertBeforeIndex=e)}var Rk=le({currentCaseLViewIndex:le}),K8=le({tView:le});function Bs(t,e){let n=t.data[e];return n===null||typeof n=="string"?null:Object.hasOwn(n,Rk)?n:n.value}function Fk(t,e,n){let r=t.data[e];r===null?t.data[e]=n:r.value=n}function Lk(t,e){let n=t.insertBeforeIndex;n===null?(Ux(u_,p_),n=t.insertBeforeIndex=[null,e]):n.push(e)}function Vk(t,e,n){let r=am(t,n,64,null,null);return f_(e,r),r}function Id(t,e){let n=e[t.currentCaseLViewIndex];return n===null?n:n<0?~n:n}function jk(t){return t>>>17}function Bk(t){return(t&131070)>>>1}function Hk(t,e,n){if(e>32767||n>65535)throw new Error("ICU node index out of range (too many nodes in ICU case)");return t|e<<17|n<<1}function $k(t){return t===-1}function g_(t,e,n){t.index=0;let r=Id(e,n);r!==null?t.removes=e.remove[r]:t.removes=he}function Ah(t){if(t.index<t.removes.length){let e=t.removes[t.index++];if(e>0)return t.lView[e];{t.stack.push(t.index,t.removes);let n=~e,r=t.lView[I].data[n];return g_(t,r,t.lView),Ah(t)}}else return t.stack.length===0?(t.lView=void 0,null):(t.removes=t.stack.pop(),t.index=t.stack.pop(),Ah(t))}function Uk(){let t={stack:[],index:-1};function e(n,r){for(t.lView=r;t.stack.length;)t.stack.pop();return g_(t,n.value,r),Ah.bind(null,t)}return e}function zk(t,e){let n=t.createNodeIterator(e,NodeFilter.SHOW_COMMENT,{acceptNode:Gk}),r,o=new Map;for(;r=n.nextNode();){let i="ngh=",s=r?.textContent,a=s?.indexOf(i)??-1;if(a>-1){let l=s.substring(a+i.length).trim();o.set(l,r)}}return o}function Gk(t){return t.textContent?.trimStart().startsWith("ngh=")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}var Wk=()=>{};function qk(t,e,n,r){Wk(t,e,n,r)}var Yk=()=>{};function Zk(t,e,n){Yk(t,e,n)}function Qk(t){let e=t[vr];if(e){let{i18nNodes:n,dehydratedIcuData:r}=e;if(n&&r){let o=t[ee];for(let i of r.values())Kk(o,n,i)}e.i18nNodes=void 0,e.dehydratedIcuData=void 0}}function Kk(t,e,n){for(let r of n.node.cases[n.case]){let o=e.get(r.index-$);o&&ha(t,o,!1)}}function m_(t){let e=t[Bn]??[],r=t[Se][ee],o=[];for(let i of e)i.data[wg]!==void 0?o.push(i):v_(i,r);t[Bn]=o}function Jk(t){let{lContainer:e}=t,n=e[Bn];if(n===null)return;let o=e[Se][ee];for(let i of n)v_(i,o)}function v_(t,e){let n=0,r=t.firstChild;if(r){let o=t.data[_g];for(;n<o;){let i=yg(r);ha(e,r,!1),r=i,n++}}}function Td(t){m_(t);let e=t[tt];Qe(e)&&ra(e);for(let n=ce;n<t.length;n++)ra(t[n])}function ra(t){Qk(t);let e=t[I];for(let n=$;n<e.bindingStartIndex;n++)if(qe(t[n])){let r=t[n];Td(r)}else Qe(t[n])&&ra(t[n])}function y_(t){let e=t._views;for(let n of e){let r=qC(n);r!==null&&r[tt]!==null&&(Qe(r)?ra(r):Td(r))}}function Xk(t,e,n,r){t!==null&&(n.cleanup(e),Td(t.lContainer),y_(r))}var eA=()=>null,tA=()=>null;function jc(t,e){return eA(t,e)}function lm(t,e,n){return tA(t,e,n)}var b_=class{},_o=class{},St=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>nA()};function nA(){let t=C(),e=X(),n=mt(e.index,t);return(Qe(n)?n:t)[ee]}var Bc=class t{static \u0275prov=G({token:t,providedIn:"root",factory:()=>null})},rA=Symbol("RENDER"),C_=Symbol("ON_DESTROY"),x_=Symbol("CONTENT_ADAPTER"),__=Symbol("GET_CONTEXT");function w_(t){return t.ngModule!==void 0}function ho(t){return!!gs(t)}function pc(t){return!!Vn(t)}function l0(t){return!!Kt(t)}function Hs(t){return!!We(t)}var Oh=class{ownerNgModule=new WeakMap;ngModulesWithSomeUnresolvedDecls=new Set;ngModulesScopeCache=new WeakMap;standaloneComponentsScopeCache=new WeakMap;resolveNgModulesDecls(){if(this.ngModulesWithSomeUnresolvedDecls.size!==0){for(let e of this.ngModulesWithSomeUnresolvedDecls){let n=gs(e);if(n?.declarations)for(let r of Fs(n.declarations))Hs(r)&&this.ownerNgModule.set(r,e)}this.ngModulesWithSomeUnresolvedDecls.clear()}}getComponentDependencies(e,n){this.resolveNgModulesDecls();let r=We(e);if(r===null)throw new Error(`Attempting to get component dependencies for a type that is not a component: ${e}`);if(r.standalone){let o=this.getStandaloneComponentScope(e,n);return o.compilation.isPoisoned?{dependencies:[]}:{dependencies:[...o.compilation.directives,...o.compilation.pipes,...o.compilation.ngModules]}}else{if(!this.ownerNgModule.has(e))return{dependencies:[]};let o=this.getNgModuleScope(this.ownerNgModule.get(e));return o.compilation.isPoisoned?{dependencies:[]}:{dependencies:[...o.compilation.directives,...o.compilation.pipes]}}}registerNgModule(e,n){if(!ho(e))throw new Error(`Attempting to register a Type which is not NgModule as NgModule: ${e}`);this.ngModulesWithSomeUnresolvedDecls.add(e)}clearScopeCacheFor(e){this.ngModulesScopeCache.delete(e),this.standaloneComponentsScopeCache.delete(e)}getNgModuleScope(e){if(this.ngModulesScopeCache.has(e))return this.ngModulesScopeCache.get(e);let n=this.computeNgModuleScope(e);return this.ngModulesScopeCache.set(e,n),n}computeNgModuleScope(e){let n=Rl(e),r={exported:{directives:new Set,pipes:new Set},compilation:{directives:new Set,pipes:new Set}};for(let o of Fs(n.imports))if(ho(o)){let i=this.getNgModuleScope(o);Dr(i.exported.directives,r.compilation.directives),Dr(i.exported.pipes,r.compilation.pipes)}else if(qo(o))if(l0(o)||Hs(o))r.compilation.directives.add(o);else if(pc(o))r.compilation.pipes.add(o);else throw new L(980,"The standalone imported type is neither a component nor a directive nor a pipe");else{r.compilation.isPoisoned=!0;break}if(!r.compilation.isPoisoned)for(let o of Fs(n.declarations)){if(ho(o)||qo(o)){r.compilation.isPoisoned=!0;break}pc(o)?r.compilation.pipes.add(o):r.compilation.directives.add(o)}for(let o of Fs(n.exports))if(ho(o)){let i=this.getNgModuleScope(o);Dr(i.exported.directives,r.exported.directives),Dr(i.exported.pipes,r.exported.pipes),Dr(i.exported.directives,r.compilation.directives),Dr(i.exported.pipes,r.compilation.pipes)}else pc(o)?r.exported.pipes.add(o):r.exported.directives.add(o);return r}getStandaloneComponentScope(e,n){if(this.standaloneComponentsScopeCache.has(e))return this.standaloneComponentsScopeCache.get(e);let r=this.computeStandaloneComponentScope(e,n);return this.standaloneComponentsScopeCache.set(e,r),r}computeStandaloneComponentScope(e,n){let r={compilation:{directives:new Set([e]),pipes:new Set,ngModules:new Set}};for(let o of Jt(n??[])){let i=fe(o);if(i&&ho(i)){r.compilation.ngModules.add(i);let s=this.getNgModuleScope(i);if(s.exported.isPoisoned)return r.compilation.isPoisoned=!0,r;Dr(s.exported.directives,r.compilation.directives),Dr(s.exported.pipes,r.compilation.pipes)}else if(i&&qo(i))if(pc(i))r.compilation.pipes.add(i);else if(l0(i)||Hs(i))r.compilation.directives.add(i);else return r.compilation.isPoisoned=!0,r;else return r.compilation.isPoisoned=!0,r}return r}isOrphanComponent(e){let n=We(e);return!n||n.standalone?!1:(this.resolveNgModulesDecls(),!this.ownerNgModule.has(e))}};function Dr(t,e){for(let n of t)e.add(n)}var hi=new Oh;function D_(t){return t.debugInfo?.className||t.type.name||null}var bc={},Sr=class{injector;parentInjector;constructor(e,n){this.injector=e,this.parentInjector=n}get(e,n,r){let o=this.injector.get(e,bc,r);return o!==bc||n===bc?o:this.parentInjector.get(e,n,r)}};function cm(t){return Nd(t)?Array.isArray(t)||!(t instanceof Map)&&Symbol.iterator in t:!1}function E_(t,e){if(Array.isArray(t))for(let n=0;n<t.length;n++)e(t[n]);else{let n=t[Symbol.iterator](),r;for(;!(r=n.next()).done;)e(r.value)}}function Nd(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function on(t,e,n){return t[e]=n}function Ii(t,e){return t[e]}function ke(t,e,n){if(n===me)return!1;let r=t[e];return Object.is(r,n)?!1:(t[e]=n,!0)}function wo(t,e,n,r){let o=ke(t,e,n);return ke(t,e+1,r)||o}function kd(t,e,n,r,o){let i=wo(t,e,n,r);return ke(t,e+2,o)||i}function zt(t,e,n,r,o,i){let s=wo(t,e,n,r);return wo(t,e+2,o,i)||s}function li(t,e,n){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&IT(o,i);let s=mn(t)?mt(t.index,e):e;im(s,5);let a=e[be],l=c0(e,a,n,o),c=r.__ngNextListenerFn__;for(;c;)l=c0(e,a,c,o)&&l,c=c.__ngNextListenerFn__;return l}}function c0(t,e,n,r){let o=H(null);try{return ge(de.OutputStart,e,n),n(r)!==!1}catch(i){return om(t,i),!1}finally{ge(de.OutputEnd,e,n),H(o)}}function S_(t,e,n,r,o,i,s,a){let l=Jo(t),c=!1,d=null;if(!r&&l&&(d=iA(e,n,i,t.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=s,d.__ngLastListenerFn__=s,c=!0}else{let u=Be(t,n),f=r?r(u):u;NT(n,f,i,a),r||(a.__ngNativeEl__=u);let h=o.listen(f,i,a);if(!oA(i)){let b=r?x=>r(Re(x[t.index])):t.index;M_(b,e,n,i,a,h,!1)}}return c}function oA(t){return t.startsWith("animation")||t.startsWith("transition")}function iA(t,e,n,r){let o=t.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let s=o[i];if(s===n&&o[i+1]===r){let a=e[Qo],l=o[i+2];return a&&a.length>l?a[l]:null}typeof s=="string"&&(i+=2)}return null}function M_(t,e,n,r,o,i,s){let a=e.firstCreatePass?nf(e):null,l=tf(n),c=l.length;l.push(o,i),a&&a.push(r,t,c,(c+1)*(s?-1:1))}function d0(t,e,n,r,o){let i=null,s=null,a=null,l=!1,c=t.directiveToIndex.get(n.type);if(typeof c=="number"?i=c:[i,s,a]=c,s!==null&&a!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,r)){let d=t.hostDirectiveOutputs[r];for(let u=0;u<d.length;u+=2){let f=d[u];if(f>=s&&f<=a)l=!0,Hc(t,e,f,d[u+1],r,o);else if(f>a)break}}return Object.hasOwn(n.outputs,r)&&(l=!0,Hc(t,e,i,r,r,o)),l}function Hc(t,e,n,r,o,i){let s=e[n],a=e[I],c=a.data[n].outputs[r],u=s[c].subscribe(i);M_(t.index,a,e,o,i,u,!0)}function Ue(){sA()}function sA(){let t=C(),e=J(),n=X();if(e.firstCreatePass&&lA(e,n),n.controlDirectiveIndex===-1)return;ot("NgSignalForms");let r=t[n.controlDirectiveIndex];e.data[n.controlDirectiveIndex].controlDef.create(r,new $c(t,e,n))}function ze(){aA()}function aA(){let t=C(),e=J(),n=Rt();if(n.controlDirectiveIndex===-1)return;let r=e.data[n.controlDirectiveIndex].controlDef,o=t[n.controlDirectiveIndex];r.update(o,new $c(t,e,n))}var $c=class{lView;tView;tNode;hasPassThrough;constructor(e,n,r){this.lView=e,this.tView=n,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Be(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(e,n){let r=this.tView.data[this.tNode.customControlIndex];d0(this.tNode,this.lView,r,e,li(this.tNode,this.lView,n))}listenToCustomControlModel(e){let n=this.tNode.flags&1024?"valueChange":"checkedChange",r=this.tView.data[this.tNode.customControlIndex];d0(this.tNode,this.lView,r,n,li(this.tNode,this.lView,e))}setInputOnDirectives(e,n,r){let o=this.tNode.inputs?.[e],i=this.tNode.hostDirectiveInputs?.[e];if(!o&&!i)return!1;let s=!1;if(o)for(let a of o){if(a===this.tNode.controlDirectiveIndex)continue;let l=this.lView[a],c=this.tView.data[a];(!r||r(p0(l,c,e),l))&&(bo(c,l,e,n),s=!0)}if(i)for(let a=0;a<i.length;a+=2){let l=i[a];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=i[a+1],u=this.tView.data[l];(!r||r(p0(c,u,e),c))&&(bo(u,c,d,n),s=!0)}return s}setCustomControlModelInput(e){let n=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?"value":"checked";hk(this.tNode,this.tView,this.lView,n,r,e)}customControlHasInput(e){if(this.tNode.customControlIndex===-1)return!1;let n=this.tView.data[this.tNode.customControlIndex];return(n.signalFormsInputPresence??=this._buildCustomControlInputCache(n))[e]===!0}_buildCustomControlInputCache(e){let n={};for(let r in e.inputs)n[r]=!0;if(e.hostDirectives!==null){let r=[...e.hostDirectives];for(;r.length>0;){let o=r.shift();if(typeof o!="function"){for(let s in o.inputs)n[o.inputs[s]]=!0;let i=u0(o.directive);i!==null&&r.push(...i);continue}for(let i of o()){if(typeof i=="function")continue;if(i.inputs)for(let a=0;a<i.inputs.length;a+=2){let l=i.inputs[a+1]||i.inputs[a];n[l]=!0}let s=u0(i.directive);s!==null&&r.push(...s)}}}return n}};function u0(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function p0(t,e,n){if(!e.inputs||!Object.hasOwn(e.inputs,n))return;let[r,o]=e.inputs[n];if((o&fi.SignalBased)!==0){let s=t[r][Ae];return s.value===Ci?void 0:s.value}return t[r]}function lA(t,e,n){for(let o=e.directiveStart;o<e.directiveEnd;o++)if(t.data[o].controlDef){e.controlDirectiveIndex=o;break}if(e.controlDirectiveIndex===-1)return;let r=t.data[e.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(e.inputs?.[r.passThroughInput]?.length??0)>1){e.flags|=4096;return}cA(t,e)}function cA(t,e){for(let n=e.directiveStart;n<e.directiveEnd;n++){let r=t.data[n];if(!(e.directiveToIndex&&!e.directiveToIndex.has(r.type))){if(f0(r,"value")){e.flags|=1024,e.customControlIndex=n;return}if(f0(r,"checked")){e.flags|=2048,e.customControlIndex=n;return}}}if(e.hostDirectiveInputs!==null&&e.hostDirectiveOutputs!==null&&e.directiveToIndex!==null){let n=(r,o)=>{let i=e.hostDirectiveInputs[r],s=e.hostDirectiveOutputs[r+"Change"];if(!i||!s)return!1;for(let a=0;a<i.length;a+=2){let l=i[a];for(let c=0;c<s.length;c+=2){let d=s[c];if(l===d)for(let u of e.directiveToIndex.values()){if(!Array.isArray(u))continue;let[f,h,b]=u;if(l>=h&&l<=b)return e.flags|=o,e.customControlIndex=f,!0}}}return!1};if(n("value",1024)||n("checked",2048))return}}function f0(t,e){return dA(t,e)&&uA(t,e+"Change")}function dA(t,e){return e in t.inputs}function uA(t,e){return e in t.outputs}var Ph=Symbol("BINDING");var To=new P("");function Uc(t,e,n){let r=n?t.styles:null,o=n?t.classes:null,i=0;if(e!==null)for(let s=0;s<e.length;s++){let a=e[s];if(typeof a=="number")i=a;else if(i==1)o=kl(o,a);else if(i==2){let l=a,c=e[++s];r=kl(r,l+": "+c+";")}}n?t.styles=r:t.stylesWithoutHost=r,n?t.classes=o:t.classesWithoutHost=o}function U(t,e=0){let n=C();if(n===null)return Q(t,e);let r=X();return hg(r,n,fe(t),e)}function I_(){let t="invalid";throw new Error(t)}function T_(t,e,n,r,o){let i=r===null?null:{"":-1},s=o(t,n);if(s!==null){let a=s,l=null,c=null;for(let d of s)if(d.resolveHostDirectives!==null){[a,l,c]=d.resolveHostDirectives(s);break}hA(t,e,n,a,i,l,c)}i!==null&&r!==null&&pA(n,r,i)}function pA(t,e,n){let r=t.localNames=[];for(let o=0;o<e.length;o+=2){let i=n[e[o+1]];if(i==null)throw new L(-301,!1);r.push(e[o],i)}}function fA(t,e,n){e.componentOffset=n,(t.components??=[]).push(e.index)}function hA(t,e,n,r,o,i,s){let a=r.length,l=null;for(let f=0;f<a;f++){let h=r[f];l===null&&Xt(h)&&(l=h,fA(t,n,f)),eh(Ic(n,e),t,h.type)}CA(n,t.data.length,a),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let f=0;f<a;f++){let h=r[f];h.providersResolver&&h.providersResolver(h)}let c=!1,d=!1,u=Ca(t,e,a,null);a>0&&(n.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=r[f];if(n.mergedAttrs=ui(n.mergedAttrs,h.hostAttrs),mA(t,n,e,u,h),bA(u,h,o),s!==null&&s.has(h)){let[x,T]=s.get(h);n.directiveToIndex.set(h.type,[u,x+n.directiveStart,T+n.directiveStart])}else(i===null||!i.has(h))&&n.directiveToIndex.set(h.type,u);h.contentQueries!==null&&(n.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(n.flags|=64);let b=h.type.prototype;!c&&(b.ngOnChanges||b.ngOnInit||b.ngDoCheck)&&((t.preOrderHooks??=[]).push(n.index),c=!0),!d&&(b.ngOnChanges||b.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(n.index),d=!0),u++}gA(t,n,i)}function gA(t,e,n){for(let r=e.directiveStart;r<e.directiveEnd;r++){let o=t.data[r];if(n===null||!n.has(o))h0(0,e,o,r),h0(1,e,o,r),m0(e,r,!1);else{let i=n.get(o);g0(0,e,i,r),g0(1,e,i,r),m0(e,r,!0)}}}function h0(t,e,n,r){let o=t===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s;t===0?(s=e.inputs??={},N_(e,i)):s=e.outputs??={},s[i]??=[],s[i].push(r)}}function g0(t,e,n,r){let o=t===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s=o[i],a;t===0?(a=e.hostDirectiveInputs??={},N_(e,s)):a=e.hostDirectiveOutputs??={},a[s]??=[],a[s].push(r,i)}}function N_(t,e){e==="class"?t.flags|=8:e==="style"&&(t.flags|=16)}function m0(t,e,n){let{attrs:r,inputs:o,hostDirectiveInputs:i}=t;if(r===null||!n&&o===null||n&&i===null||$g(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let s=null,a=0;for(;a<r.length;){let l=r[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!n&&Object.hasOwn(o,l)){let c=o[l];for(let d of c)if(d===e){s??=[],s.push(l,r[a+1]);break}}else if(n&&Object.hasOwn(i,l)){let c=i[l];for(let d=0;d<c.length;d+=2)if(c[d]===e){s??=[],s.push(c[d+1],r[a+1]);break}}a+=2}t.initialInputs??=[],t.initialInputs.push(s)}function mA(t,e,n,r,o){t.data[r]=o;let i=o.factory||(o.factory=pr(o.type,!0)),s=new vo(i,Xt(o),U,null);t.blueprint[r]=s,n[r]=s,vA(t,e,r,Ca(t,n,o.hostVars,me),o)}function vA(t,e,n,r,o){let i=o.hostBindings;if(i){let s=t.hostBindingOpCodes;s===null&&(s=t.hostBindingOpCodes=[]);let a=~e.index;yA(s)!=a&&s.push(a),s.push(n,r,i)}}function yA(t){let e=t.length;for(;e>0;){let n=t[--e];if(typeof n=="number"&&n<0)return n}return 0}function bA(t,e,n){if(n){if(e.exportAs)for(let r=0;r<e.exportAs.length;r++)n[e.exportAs[r]]=t;Xt(e)&&(n[""]=t)}}function CA(t,e,n){t.flags|=1,t.directiveStart=e,t.directiveEnd=e+n,t.providerIndexes=e}function dm(t,e,n,r,o,i,s,a){let l=e[I],c=l.consts,d=Ke(c,s),u=kr(l,t,n,r,d);return i&&T_(l,e,u,Ke(c,a),o),u.mergedAttrs=ui(u.mergedAttrs,u.attrs),u.attrs!==null&&Uc(u,u.attrs,!1),u.mergedAttrs!==null&&Uc(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function um(t,e){rC(t,e),Qp(e)&&t.queries.elementEnd(e)}function k_(t,e,n,r,o,i){let s=e.consts,a=Ke(s,o),l=kr(e,t,n,r,a);if(l.mergedAttrs=ui(l.mergedAttrs,l.attrs),i!=null){let c=Ke(s,i);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&Uc(l,l.attrs,!1),l.mergedAttrs!==null&&Uc(l,l.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,l),l}var Rs=void 0;function xA(t){let e=Math.floor(Math.abs(t)),n=t.toString().replace(/^[^.]*\.?/,"").length;return e===1&&n===0?1:5}var _A=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],Rs,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],Rs,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",Rs,Rs,Rs],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",xA],Lf=Object.create(null);function pm(t){let e=wA(t),n=v0(e);if(n)return n;let r=e.split("-")[0];if(n=v0(r),n)return n;if(r==="en")return _A;throw new L(701,!1)}function Ad(t){return pm(t)[fm.PluralCase]}function v0(t){if(!(t in Lf)){let e=Ve.ng&&Ve.ng.common&&Ve.ng.common.locales&&Ve.ng.common.locales[t];return e!==void 0&&(Lf[t]=e),e}return Lf[t]}var fm={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function wA(t){return t.toLowerCase().replace(/_/g,"-")}var DA=["zero","one","two","few","many"];function EA(t,e){let n=Ad(e)(parseInt(t,10)),r=DA[n];return r!==void 0?r:"other"}var hm="en-US",SA="USD";function MA(){return typeof $localize<"u"&&$localize.locale||hm}var Ti=new P("",{factory:()=>_(Ti,{optional:!0,skipSelf:!0})||MA()}),A_=new P("",{factory:()=>SA}),IA=new P(""),TA=new P(""),Rh;(function(t){t[t.Error=0]="Error",t[t.Warning=1]="Warning",t[t.Ignore=2]="Ignore"})(Rh||(Rh={}));var O_=typeof ShadowRoot<"u",NA=typeof Document<"u";function kA(t){return Object.keys(t).map(e=>{let[n,r,o]=t[e],i={propName:n,templateName:e,isSignal:(r&fi.SignalBased)!==0};return o&&(i.transform=o),i})}function AA(t){return Object.keys(t).map(e=>({propName:t[e],templateName:e}))}function OA(t,e,n){let r=e instanceof xt?e:e?.injector;return r&&t.getStandaloneInjector!==null&&(r=t.getStandaloneInjector(r)||r),r?new Sr(n,r):n}function PA(t){let e=t.get(_o,null);if(e===null)throw new L(407,!1);let n=t.get(Bc,null),r=t.get(fn,null),o=t.get(Kn,null,{optional:!0});return{rendererFactory:e,sanitizer:n,changeDetectionScheduler:r,ngReflect:!1,tracingService:o,locale:t.get(Ti,hm)}}function RA(t,e,n){let r=P_(t);return Lg(e,r,r==="svg"?fr:r==="math"?Ds:n)}function FA(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new L(905,!1)}function P_(t){return(t.selectors[0][0]||"div").toLowerCase()}var oa=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=kA(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=AA(this.componentDef.outputs),this.cachedOutputs}constructor(e,n){this.componentDef=e,this.ngModule=n,this.componentType=e.type,this.selector=xN(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!n}create(e,n,r,o,i,s,a,l){ge(de.DynamicComponentStart);let c=H(null);try{let d=this.componentDef,u=OA(d,o||this.ngModule,e),f=PA(u),h=f.tracingService;return h&&h.componentCreate?h.componentCreate(D_(d),()=>this.createComponentRef(f,u,n,r,i,s,a,l)):this.createComponentRef(f,u,n,r,i,s,a,l)}finally{H(c)}}createComponentRef(e,n,r,o,i,s,a,l){let c=this.componentDef,d=LA(o,c,s,i,l),u=e.rendererFactory.createRenderer(null,c),f=o?ik(u,o,c.encapsulation,n):RA(c,u,a??null);FA(f);let h=n.get(To,null),b=VA(f,()=>n.get(Me,null)??Di());h&&h.addHost(b);let x=s?.some(y0)||i?.some(z=>typeof z!="function"&&z.bindings.some(y0)),T=ba(null,d,null,512|em(c),null,null,e,u,n,null,WC(f,n,!0));h&&O_&&b instanceof ShadowRoot&&Xo(T,()=>{h.removeHost(b)}),T[$]=f,Jl(T);let B=null;try{let z=dm($,T,2,"#host",()=>d.directiveRegistry,!0,0);lx(u,f,z),Ft(f,T),_d(d,T,z),Tg(d,z,T),um(d,z),r!==void 0&&BA(z,this.ngContentSelectors,r),B=mt(z.index,T),T[be]=B[be],Sd(d,T,null)}catch(z){throw B!==null&&oh(B),oh(T),z}finally{ge(de.DynamicComponentEnd),Xl()}return new zc(this.componentType,T,!!x)}};function LA(t,e,n,r,o){let i=t?["ng-version","22.3.0"]:_N(e.selectors[0]),s=null,a=null,l=0;if(n)for(let u of n)l+=u[Ph].requiredVars,u.create&&(u.targetIdx=0,(s??=[]).push(u)),u.update&&(u.targetIdx=0,(a??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let f=r[u];if(typeof f!="function")for(let h of f.bindings){l+=h[Ph].requiredVars;let b=u+1;h.create&&(h.targetIdx=b,(s??=[]).push(h)),h.update&&(h.targetIdx=b,(a??=[]).push(h))}}let c=[e];if(r)for(let u of r){let f=typeof u=="function"?u:u.type,h=Kt(f);c.push(h)}return Cd(0,null,jA(s,a),1,l,c,null,null,null,[i],null)}function VA(t,e){let n=t.getRootNode?.();return NA&&n instanceof Document?n.head:n&&O_&&n instanceof ShadowRoot?n:e().head}function jA(t,e){return!t&&!e?null:n=>{if(n&1&&t)for(let r of t)r.create();if(n&2&&e)for(let r of e)r.update()}}function y0(t){let e=t[Ph].kind;return e==="input"||e==="twoWay"}var zc=class extends b_{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,n,r){super(),this._rootLView=n,this._hasInputBindings=r,this._tNode=co(n[I],$),this.location=wi(this._tNode,n),this.instance=mt(this._tNode.index,n)[be],this.hostView=this.changeDetectorRef=new Wn(n,void 0),this.componentType=e}setInput(e,n){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),n))return;let o=this._rootLView,i=Ed(r,o[I],o,e,n);this.previousInputValues.set(e,n);let s=mt(r.index,o);im(s,1)}get injector(){return new ut(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function BA(t,e,n){let r=t.projection=[];for(let o=0;o<e.length;o++){let i=n[o];r.push(i!=null&&i.length?Array.from(i):null)}}var Tr=class{static __NG_ELEMENT_ID__=HA};function HA(){let t=X();return R_(t,C())}var Fh=class t extends Tr{_lContainer;_hostTNode;_hostLView;constructor(e,n,r){super(),this._lContainer=e,this._hostTNode=n,this._hostLView=r}get element(){return wi(this._hostTNode,this._hostLView)}get injector(){return new ut(this._hostTNode,this._hostLView)}get parentInjector(){let e=fg(this._hostTNode,this._hostLView);if(aC(e)){let n=Sc(e,this._hostLView),r=Ec(e),o=n[I].data[r+8];return new ut(o,n)}else return new ut(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let n=b0(this._lContainer);return n!==null&&n[e]||null}get length(){return this._lContainer.length-ce}createEmbeddedView(e,n,r){let o,i,s;typeof r=="number"?o=r:r!=null&&(o=r.index,i=r.injector,s=r.onError);let a=jc(this._lContainer,e.ssrId),l=e.createEmbeddedViewImpl(n||{},i,a);return s&&(l._lView[Ko]=s),this.insertImpl(l,o,Mr(this._hostTNode,a)),l}createComponent(e,n,r,o,i,s,a){let l,c,d=n||{};l=d.index,r=d.injector,o=d.projectableNodes,i=d.environmentInjector||d.ngModuleRef,s=d.directives,a=d.bindings,c=d.onError;let u=new oa(We(e)),f=r||this.parentInjector;if(!i&&u.ngModule==null){let z=this.parentInjector.get(xt,null);z&&(i=z)}let h=We(u.componentType??{}),b=jc(this._lContainer,h?.id??null),x=b?.firstChild??null,T=u.create(f,o,x,i,s,a,this._getHostElementNamespace());return c&&(T.hostView._lView[Ko]=c),this.insertImpl(T.hostView,l,Mr(this._hostTNode,b)),T}_getHostElementNamespace(){if(this._hostTNode.type&2){let e=this._hostTNode.parent??this._hostLView[Pe];return e!==null&&e.type&2&&typeof e.value=="string"&&e.value.toLowerCase()==="foreignobject"?null:e?.namespace??null}return this._hostTNode.namespace}insert(e,n){return this.insertImpl(e,n,!0)}insertImpl(e,n,r){let o=e._lView;if(vb(o)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=o[Se],c=new t(l,l[Pe],l[Se]);c.detach(c.indexOf(e))}}let i=this._adjustIndex(n),s=this._lContainer;return Dn(s,o,i,r),e.attachToViewContainerRef(),Hp(Vf(s),i,e),e}move(e,n){return this.insert(e,n)}indexOf(e){let n=b0(this._lContainer);return n!==null?n.indexOf(e):-1}remove(e){let n=this._adjustIndex(e,-1),r=na(this._lContainer,n);r&&(vs(Vf(this._lContainer),n),ya(r[I],r))}detach(e){let n=this._adjustIndex(e,-1),r=na(this._lContainer,n);return r&&vs(Vf(this._lContainer),n)!=null?new Wn(r):null}_adjustIndex(e,n=0){return e??this.length+n}};function b0(t){return t[ws]}function Vf(t){return t[ws]||(t[ws]=[])}function R_(t,e){let n,r=e[t.index];return qe(r)?n=r:(n=sm(r,e,null,t),e[t.index]=n,xd(e,n)),UA(n,e,t,r),new Fh(n,t,e)}function $A(t,e){let n=t[ee],r=n.createComment(""),o=Be(e,t),i=n.parentNode(o);return nn(n,i,r,n.nextSibling(o),!1),r}var UA=GA,zA=()=>!1;function F_(t,e,n){return zA(t,e,n)}function GA(t,e,n,r){if(t[so])return;let o;n.type&8?o=Re(r):o=$A(e,n),t[so]=o}var Lh=class t{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},Vh=class t{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let n=e.queries;if(n!==null){let r=e.contentQueries!==null?e.contentQueries[0]:n.length,o=[];for(let i=0;i<r;i++){let s=n.getByIndex(i),a=this.queries[s.indexInDeclarationView];o.push(a.clone())}return new t(o)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let n=0;n<this.queries.length;n++)mm(e,n).matches!==null&&this.queries[n].setDirty()}},Gc=class{flags;read;predicate;constructor(e,n,r=null){this.flags=n,this.read=r,typeof e=="string"?this.predicate=QA(e):this.predicate=e}},jh=class t{queries;constructor(e=[]){this.queries=e}elementStart(e,n){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(e,n)}elementEnd(e){for(let n=0;n<this.queries.length;n++)this.queries[n].elementEnd(e)}embeddedTView(e){let n=null;for(let r=0;r<this.length;r++){let o=n!==null?n.length:0,i=this.getByIndex(r).embeddedTView(e,o);i&&(i.indexInDeclarationView=r,n!==null?n.push(i):n=[i])}return n!==null?new t(n):null}template(e,n){for(let r=0;r<this.queries.length;r++)this.queries[r].template(e,n)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Bh=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,n=-1){this.metadata=e,this._declarationNodeIndex=n}elementStart(e,n){this.isApplyingToNode(n)&&this.matchTNode(e,n)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,n){this.elementStart(e,n)}embeddedTView(e,n){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,n),new t(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let n=this._declarationNodeIndex,r=e.parent;for(;r!==null&&r.type&8&&r.index!==n;)r=r.parent;return n===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(e,n){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(e,n,WA(n,i)),this.matchTNodeWithReadOption(e,n,yc(n,e,i,!1,!1))}else r===Ir?n.type&4&&this.matchTNodeWithReadOption(e,n,-1):this.matchTNodeWithReadOption(e,n,yc(n,e,r,!1,!1))}matchTNodeWithReadOption(e,n,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===ct||o===Tr||o===Oe||o===Ir&&n.type&4)this.addMatch(n.index,-2);else{let i=yc(n,e,o,!1,!1);i!==null&&this.addMatch(n.index,i)}else this.addMatch(n.index,r)}}addMatch(e,n){this.matches===null?this.matches=[e,n]:this.matches.push(e,n)}};function WA(t,e){let n=t.localNames;if(n!==null){for(let r=0;r<n.length;r+=2)if(n[r]===e)return n[r+1]}return null}function qA(t,e){return t.type&11?wi(t,e):t.type&4?Md(t,e):null}function YA(t,e,n,r){return n===-1?qA(e,t):n===-2?ZA(t,e,r):Ys(t,t[I],n,e)}function ZA(t,e,n){if(n===ct)return wi(e,t);if(n===Ir)return Md(e,t);if(n===Tr)return R_(e,t);if(n===Oe)return new ut(e,t)}function L_(t,e,n,r){let o=e[gn].queries[r];if(o.matches===null){let i=t.data,s=n.matches,a=[];for(let l=0;s!==null&&l<s.length;l+=2){let c=s[l];if(c<0)a.push(null);else{let d=i[c];a.push(YA(e,d,s[l+1],n.metadata.read))}}o.matches=a}return o.matches}function Hh(t,e,n,r){let o=t.queries.getByIndex(n),i=o.matches;if(i!==null){let s=L_(t,e,o,n);for(let a=0;a<i.length;a+=2){let l=i[a];if(l>0)r.push(s[a/2]);else{let c=i[a+1],d=e[-l];for(let u=ce;u<d.length;u++){let f=d[u];f[Cr]===f[Se]&&Hh(f[I],f,c,r)}if(d[ao]!==null){let u=d[ao];for(let f=0;f<u.length;f++){let h=u[f];Hh(h[I],h,c,r)}}}}}return r}function gm(t,e){return t[gn].queries[e].queryList}function V_(t,e,n){let r=new kc((n&4)===4);return yb(t,e,r,r.destroy),(e[gn]??=new Vh).queries.push(new Lh(r))-1}function j_(t,e,n){let r=J();return r.firstCreatePass&&(H_(r,new Gc(t,e,n),-1),(e&2)===2&&(r.staticViewQueries=!0)),V_(r,C(),e)}function B_(t,e,n,r){let o=J();if(o.firstCreatePass){let i=X();H_(o,new Gc(e,n,r),i.index),KA(o,t),(n&2)===2&&(o.staticContentQueries=!0)}return V_(o,C(),n)}function QA(t){return t.split(",").map(e=>e.trim())}function H_(t,e,n){t.queries===null&&(t.queries=new jh),t.queries.track(new Bh(e,n))}function KA(t,e){let n=t.contentQueries||(t.contentQueries=[]),r=n.length?n[n.length-1]:-1;e!==r&&n.push(t.queries.length-1,e)}function mm(t,e){return t.queries.getByIndex(e)}function $_(t,e){let n=t[I],r=mm(n,e);return r.crossesNgTemplate?Hh(n,t,e,[]):L_(n,t,r,e)}function vm(t,e,n){let r,o=es(()=>{r._dirtyCounter();let i=JA(r,t);if(e&&i===void 0)throw new L(-951,!1);return i});return r=o[Ae],r._dirtyCounter=O(0),r._flatValue=void 0,o}function ym(t){return vm(!0,!1,t)}function bm(t){return vm(!0,!0,t)}function U_(t){return vm(!1,!1,t)}function z_(t,e){let n=t[Ae];n._lView=C(),n._queryIndex=e,n._queryList=gm(n._lView,e),n._queryList.onDirty(()=>n._dirtyCounter.update(r=>r+1))}function JA(t,e){let n=t._lView,r=t._queryIndex;if(n===void 0||r===void 0||n[W]&4)return e?void 0:he;let o=gm(n,r),i=$_(n,r);return o.reset(i,DC),e?o.first:o._changesDetected||t._flatValue===void 0?t._flatValue=o.toArray():t._flatValue}function Ni(t){return!!t&&typeof t.then=="function"}function Cm(t){return!!t&&typeof t.subscribe=="function"}var qn=class{},G_=class{};function xm(t,e){return new gi(t,e??null,[])}var gi=class extends qn{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(e,n,r,o=!0){super(),this.ngModuleType=e,this._parent=n;let i=gs(e);this._bootstrapComponents=Fs(i.bootstrap),this._r3Injector=Cf(e,n,[{provide:qn,useValue:this},...r],fs(e),new Set(["environment"])),o&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let e=this._r3Injector;!e.destroyed&&e.destroy(),this.destroyCbs.forEach(n=>n()),this.destroyCbs=null}onDestroy(e){this.destroyCbs.push(e)}},ia=class extends G_{moduleType;constructor(e){super(),this.moduleType=e}create(e){return new gi(this.moduleType,e,[])}};function W_(t,e,n){return new gi(t,e,n,!1)}var sa=class extends qn{injector;instance=null;constructor(e){super();let n=new Qt([...e.providers,{provide:qn,useValue:this}],e.parent||xs(),e.debugName,new Set(["environment"]));this.injector=n,e.runEnvironmentInitializers&&n.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function _m(t,e,n=null){return new sa({providers:t,parent:e,debugName:n,runEnvironmentInitializers:!0}).injector}var $h=class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let n=Hl(!1,e.type),r=n.length>0?_m([n],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=G({token:t,providedIn:"environment",factory:()=>new t(Q(xt))})};function ue(t){return Yn(()=>{let e=Y_(t),n={...e,decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Zs.Eager,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&t.dependencies||null,getStandaloneInjector:e.standalone?o=>o.get($h).getOrCreateStandaloneInjector(n):null,getExternalStyles:null,data:t.data||{},encapsulation:t.encapsulation||nt.Emulated,styles:t.styles||he,_:null,schemas:t.schemas||null,tView:null,id:""};e.standalone&&ot("NgStandalone"),Z_(n);let r=t.dependencies;return n.directiveDefs=Wc(r,q_),n.pipeDefs=Wc(r,Vn),n.id=tO(n),n})}function q_(t){return We(t)||Kt(t)}function En(t){return Yn(()=>({type:t.type,bootstrap:t.bootstrap||he,declarations:t.declarations||he,imports:t.imports||he,exports:t.exports||he,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function XA(t,e){if(t==null)return jn;let n={};for(let r in t)if(Object.hasOwn(t,r)){let o=t[r],i,s,a,l;Array.isArray(o)?(a=o[0],i=o[1],s=o[2]??i,l=o[3]||null):(i=o,s=o,a=fi.None,l=null),n[i]=[r,a,l],e[i]=s}return n}function eO(t){if(t==null)return jn;let e={};for(let n in t)Object.hasOwn(t,n)&&(e[t[n]]=n);return e}function oe(t){return Yn(()=>{let e=Y_(t);return Z_(e),e})}function wm(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function Y_(t){let e={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:e,inputConfig:t.inputs||jn,exportAs:t.exportAs||null,standalone:t.standalone??!0,selectors:t.selectors||he,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:XA(t.inputs,e),outputs:eO(t.outputs),debugInfo:null}}function Z_(t){t.features?.forEach(e=>e(t))}function Wc(t,e){return t?()=>{let n=typeof t=="function"?t():t,r=[];for(let o of n){let i=e(o);i!==null&&r.push(i)}return r}:null}function tO(t){let e=0,n=typeof t.consts=="function"?"":t.consts,r=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,n,t.vars,t.decls,t.encapsulation,t.standalone,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let i of r.join("|"))e=Math.imul(31,e)+i.charCodeAt(0)<<0;return e+=2147483648,"c"+e}var Q_=new P("");var aa=class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,n)=>{this.resolve=e,this.reject=n});appInits=_(Q_,{optional:!0})??[];injector=_(Oe);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){let o=$l(this.injector,r);if(Ni(o))e.push(o);else if(Cm(o)){let i=new Promise((s,a)=>{o.subscribe({complete:s,error:a})});e.push(i)}}let n=()=>{this.done=!0,this.resolve()};Promise.all(e).then(()=>{n()}).catch(r=>{this.reject(r)}),e.length===0&&n(),this.initialized=!0}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},qc=new Map,K_=new Set;async function Od(t){let e=qc;qc=new Map;let n=new Map;function r(i){let s=n.get(i);if(s)return s;let a=t(i).then(l=>rO(i,l));return n.set(i,a),a}let o=Array.from(e).map(async([i,s])=>{if(s.styleUrl&&s.styleUrls?.length)throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple");let a=[];s.templateUrl&&a.push(r(s.templateUrl).then(u=>{s.template=u}));let l=typeof s.styles=="string"?[s.styles]:s.styles??[];s.styles=l;let{styleUrl:c,styleUrls:d}=s;if(c&&(d=[c],s.styleUrl=void 0),d?.length){let u=Promise.all(d.map(f=>r(f))).then(f=>{l.push(...f),s.styleUrls=void 0});a.push(u)}await Promise.all(a),K_.delete(i)});await Promise.all(o)}function nO(t,e){J_(e)&&(qc.set(t,e),K_.add(t))}function J_(t){return!!(t.templateUrl&&!Object.hasOwn(t,"template")||t.styleUrls?.length||t.styleUrl)}function X_(){return qc.size===0}async function rO(t,e){if(typeof e=="string")return e;if(e.status!==void 0&&e.status!==200)throw new L(918,!1);return e.text()}var C0=new Map,oO=!0;function iO(t,e,n){if(e&&e!==n&&oO)throw new L(921,!1)}function Dm(t,e){let n=C0.get(e)||null;iO(e,n,t),C0.set(e,t)}function ki(t){return e=>{e.controlDef={create:(n,r)=>{n?.\u0275ngControlCreate(r)},update:(n,r)=>{n?.\u0275ngControlUpdate?.(r)},passThroughInput:t}}}function ew(t){let e=n=>{let r=Array.isArray(t);n.hostDirectives===null?(n.resolveHostDirectives=sO,n.hostDirectives=r?t.map(Uh):[t]):r?n.hostDirectives.unshift(...t.map(Uh)):n.hostDirectives.unshift(t)};return e.ngInherit=!0,e}function sO(t){let e=[],n=!1,r=null,o=null;for(let i=0;i<t.length;i++){let s=t[i];if(s.hostDirectives!==null){let a=e.length;r??=new Map,o??=new Map,tw(s,e,r,t),o.set(s,[a,e.length-1])}i===0&&Xt(s)&&(n=!0,e.push(s))}for(let i=n?1:0;i<t.length;i++)e.push(t[i]);return r!==null&&r.forEach((i,s)=>{aO(s.declaredInputs,i.inputs)}),[e,r,o]}function tw(t,e,n,r){if(t.hostDirectives!==null)for(let o of t.hostDirectives)if(typeof o=="function"){let i=o();for(let s of i)x0(Uh(s),e,n,r)}else x0(o,e,n,r)}function x0(t,e,n,r){let o=Kt(t.directive);if(tw(o,e,n,r),n.has(o)){let i=n.get(o);_0(i,t.inputs,"input"),_0(i,t.outputs,"output")}else r.includes(o)||(n.set(o,t),e.push(o))}function _0(t,e,n){let r=n==="input"?t.inputs:t.outputs;Object.keys(e).forEach(o=>{let i=e[o];(!Object.hasOwn(r,o)||r[o]===i)&&(r[o]=i)})}function Uh(t){return typeof t=="function"?{directive:fe(t),inputs:{},outputs:{}}:{directive:fe(t.directive),inputs:w0(t.inputs),outputs:w0(t.outputs)}}function w0(t){let e={};if(t!==void 0&&t.length>0)for(let n=0;n<t.length;n+=2)e[t[n]]=t[n+1];return e}function aO(t,e){for(let n in e)if(Object.hasOwn(e,n)){let r=e[n],o=t[n];t[r]=o}}function lO(t){return Object.getPrototypeOf(t.prototype).constructor}function Z(t){let e=lO(t.type),n=!0,r=[t];for(;e&&e!==Function.prototype&&e!==Object.prototype;){let o,i=Object.hasOwn(e,hn)?e[hn]:void 0,s=Object.hasOwn(e,gr)?e[gr]:void 0;if(Xt(t))o=i??s;else{if(i&&t.selectors&&t.selectors.length>0)throw new L(903,!1);o=i??s}if(o){if(n){r.push(o);let l=t;l.inputs=jf(t.inputs),l.declaredInputs=jf(t.declaredInputs),l.outputs=jf(t.outputs);let c=o.hostBindings;c&&fO(t,c);let d=o.viewQuery,u=o.contentQueries;d&&uO(t,d),u&&pO(t,u),cO(t,o),ob(t.outputs,o.outputs);let f=o.data?.animation;if(f){let h=t.data??={};h.animation=(h.animation||[]).concat(f)}}let a=o.features;if(a)for(let l=0;l<a.length;l++){let c=a[l];c&&c.ngInherit&&c(t),c===Z&&(n=!1)}}e=Object.getPrototypeOf(e)}dO(r)}function cO(t,e){for(let n in e.inputs){if(!Object.hasOwn(e.inputs,n)||Object.hasOwn(t.inputs,n))continue;let r=e.inputs[n];r!==void 0&&(t.inputs[n]=r,t.declaredInputs[n]=e.declaredInputs[n])}}function dO(t){let e=0,n=null;for(let r=t.length-1;r>=0;r--){let o=t[r];o.hostVars=e+=o.hostVars,o.hostAttrs=ui(o.hostAttrs,n=ui(n,o.hostAttrs))}}function jf(t){return t===jn?{}:t===he?[]:t}function uO(t,e){let n=t.viewQuery;n?t.viewQuery=(r,o)=>{e(r,o),n(r,o)}:t.viewQuery=e}function pO(t,e){let n=t.contentQueries;n?t.contentQueries=(r,o,i)=>{e(r,o,i),n(r,o,i)}:t.contentQueries=e}function fO(t,e){let n=t.hostBindings;n?t.hostBindings=(r,o)=>{e(r,o),n(r,o)}:t.hostBindings=e}function nw(t,e,n,r,o,i,s,a){if(n.firstCreatePass){t.mergedAttrs=ui(t.mergedAttrs,t.attrs);let d=t.tView=Cd(2,t,o,i,s,n.directiveRegistry,n.pipeRegistry,null,n.schemas,n.consts,null);n.queries!==null&&(n.queries.template(n,t),d.queries=n.queries.embeddedTView(t))}a&&(t.flags|=a),en(t,!1);let l=gO(n,e,t,r);Ts()&&yd(n,e,l,t),Ft(l,e);let c=sm(l,e,l,t);e[r+$]=c,xd(e,c),F_(c,t,e)}function hO(t,e,n,r,o,i,s,a,l,c,d){let u=n+$,f;return e.firstCreatePass?(f=kr(e,u,4,s||null,a||null),ql()&&T_(e,t,f,Ke(e.consts,c),rm),rC(e,f)):f=e.data[u],nw(f,t,e,n,r,o,i,l),Jo(f)&&_d(e,t,f),c!=null&&Mi(t,f,d),f}function Do(t,e,n,r,o,i,s,a,l,c,d){let u=n+$,f;if(e.firstCreatePass){if(f=kr(e,u,4,s||null,a||null),c!=null){let h=Ke(e.consts,c);f.localNames=[];for(let b=0;b<h.length;b+=2)f.localNames.push(h[b],-1)}}else f=e.data[u];return nw(f,t,e,n,r,o,i,l),c!=null&&Mi(t,f,d),f}function xa(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Ke(c.consts,i);return hO(l,c,t,e,n,r,o,d,void 0,s,a),xa}function Em(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Ke(c.consts,i);return Do(l,c,t,e,n,r,o,d,void 0,s,a),Em}var gO=mO;function mO(t,e,n,r){return ti(!0),e[ee].createComment("")}var $e;(function(t){t[t.NOT_STARTED=0]="NOT_STARTED",t[t.IN_PROGRESS=1]="IN_PROGRESS",t[t.COMPLETE=2]="COMPLETE",t[t.FAILED=3]="FAILED"})($e||($e={}));var D0=0,vO=1,Ie;(function(t){t[t.Placeholder=0]="Placeholder",t[t.Loading=1]="Loading",t[t.Complete=2]="Complete",t[t.Error=3]="Error"})(Ie||(Ie={}));var mi;(function(t){t[t.Initial=-1]="Initial"})(mi||(mi={}));var ci=0,No=1,Vs=2,fc=3,yO=4,bO=5,Pd=6,CO=7,di=8,xO=9,Yc;(function(t){t[t.Manual=0]="Manual",t[t.Playthrough=1]="Playthrough"})(Yc||(Yc={}));function _a(t,e,n){let r=ow(t);e[r]===null&&(e[r]=[]),e[r].push(n)}function Cc(t,e){let n=ow(t),r=e[n];if(r!==null){for(let o of r)o();e[n]=null}}function rw(t){Cc(1,t),Cc(0,t),Cc(2,t)}function ow(t){let e=yO;return t===1?e=bO:t===2&&(e=xO),e}function Rd(t){return t+1}function It(t,e){let n=t[I],r=Rd(e.index);return t[r]}function _O(t,e,n){let r=t[I],o=Rd(e);t[o]=n}function yt(t,e){let n=Rd(e.index);return t.data[n]}function wO(t,e,n){let r=Rd(e);t.data[r]=n}function DO(t,e,n){let r=e[I],o=yt(r,n);switch(t){case Ie.Complete:return o.primaryTmplIndex;case Ie.Loading:return o.loadingTmplIndex;case Ie.Error:return o.errorTmplIndex;case Ie.Placeholder:return o.placeholderTmplIndex;default:return null}}function zh(t,e){return e===Ie.Placeholder?t.placeholderBlockConfig?.[D0]??null:e===Ie.Loading?t.loadingBlockConfig?.[D0]??null:null}function iw(t){return t.loadingBlockConfig?.[vO]??null}function E0(t,e){if(!t||t.length===0)return e;let n=new Set(t);for(let r of e)n.add(r);return t.length===n.size?t:Array.from(n)}function EO(t,e){let n=e.primaryTmplIndex+$;return co(t,n)}var Gh=class t{cachedInjectors=new Map;getOrCreateInjector(e,n,r,o){if(!this.cachedInjectors.has(e)){let i=r.length>0?_m(r,n,o):null;this.cachedInjectors.set(e,i)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=G({token:t,providedIn:"environment",factory:()=>new t})};function Fd(t){return(e,n)=>sw(t,e,n)}function sw(t,e,n){let r=n.get(Zc),o=n.get(we),i=()=>r.remove(e);return r.add(t,e,o),i}var Zc=class t{executingCallbacks=!1;timeoutId=null;invokeTimerAt=null;current=[];deferred=[];add(e,n,r){let o=this.executingCallbacks?this.deferred:this.current;this.addToQueue(o,Date.now()+e,n),this.scheduleTimer(r)}remove(e){let{current:n,deferred:r}=this;this.removeFromQueue(n,e)===-1&&this.removeFromQueue(r,e),n.length===0&&r.length===0&&this.clearTimeout()}addToQueue(e,n,r){let o=e.length;for(let i=0;i<e.length;i+=2)if(e[i]>n){o=i;break}Up(e,o,n,r)}removeFromQueue(e,n){let r=-1;for(let o=0;o<e.length;o+=2)if(e[o+1]===n){r=o;break}return r>-1&&$p(e,r,2),r}scheduleTimer(e){let n=()=>{this.clearTimeout(),this.executingCallbacks=!0;let o=[...this.current],i=Date.now();for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];if(l<=i)c();else break}let s=-1;for(let a=0;a<this.current.length&&this.current[a]<=i;a+=2)s=a+1;if(s>=0&&$p(this.current,0,s+1),this.executingCallbacks=!1,this.deferred.length>0){for(let a=0;a<this.deferred.length;a+=2){let l=this.deferred[a],c=this.deferred[a+1];this.addToQueue(this.current,l,c)}this.deferred.length=0}this.scheduleTimer(e)};if(this.current.length>0){let o=Date.now(),i=this.current[0];if(this.timeoutId===null||this.invokeTimerAt&&this.invokeTimerAt-i>16){this.clearTimeout();let s=Math.max(i-o,16);this.invokeTimerAt=i,this.timeoutId=e.runOutsideAngular(()=>setTimeout(()=>e.run(n),s))}}}clearTimeout(){this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}ngOnDestroy(){this.clearTimeout(),this.current.length=0,this.deferred.length=0}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})};var aw=new P("");function Bf(t,e,n){return t.get(Gh).getOrCreateInjector(e,t,n,"")}function SO(t,e,n){if(t instanceof Sr){let o=t.injector,i=t.parentInjector,s=Bf(i,e,n);return new Sr(o,s)}let r=t.get(xt);if(r!==t){let o=Bf(r,e,n);return new Sr(t,o)}return Bf(t,e,n)}function Un(t,e,n,r=!1){let o=n[Se],i=o[I];if(Pt(o))return;let s=It(o,e),a=s[No],l=s[CO];if(!(l!==null&&t<l)&&M0(a,t)&&M0(s[ci]??-1,t)){let c=yt(i,e),u=!r&&(typeof ngServerMode>"u"||!ngServerMode)&&(iw(c)!==null||zh(c,Ie.Loading)!==null||zh(c,Ie.Placeholder))?Wh:lw;try{u(t,s,n,e,o)}catch(f){om(o,f)}}}function MO(t,e){let n=t[Bn]?.findIndex(o=>o.data[Dg]===e[No])??-1;return{dehydratedView:n>-1?t[Bn][n]:null,dehydratedViewIx:n}}function lw(t,e,n,r,o){ge(de.DeferBlockStateStart);let i=DO(t,o,r);if(i!==null){e[No]=t;let s=o[I],a=i+$,l=co(s,a),c=0;xo(n,c);let d;if(t===Ie.Complete){let b=yt(s,r),x=b.providers;x&&x.length>0&&(d=SO(o[se],b,x))}let{dehydratedView:u,dehydratedViewIx:f}=MO(n,e),h=Jn(o,l,null,{injector:d,dehydratedView:u});if(Dn(n,h,c,Mr(l,u)),uo(h),f>-1&&n[Bn]?.splice(f,1),(t===Ie.Complete||t===Ie.Error)&&Array.isArray(e[di])){for(let b of e[di])b();e[di]=null}}ge(de.DeferBlockStateEnd)}function IO(t,e,n,r,o){let i=Date.now(),s=o[I],a=yt(s,r);if(e[Vs]===null||e[Vs]<=i){e[Vs]=null;let l=iw(a),c=e[fc]!==null;if(t===Ie.Loading&&l!==null&&!c){e[ci]=t;let d=S0(l,e,r,n,o);e[fc]=d}else{t>Ie.Loading&&c&&(e[fc](),e[fc]=null,e[ci]=null),lw(t,e,n,r,o);let d=zh(a,t);d!==null&&(e[Vs]=i+d,S0(d,e,r,n,o))}}else e[ci]=t}function S0(t,e,n,r,o){return sw(t,()=>{let s=e[ci];e[Vs]=null,e[ci]=null,s!==null&&Un(s,n,r)},o[se])}function M0(t,e){return t<e}function Ai(t,e){let n=t[e.index];Un(Ie.Placeholder,e,n)}function I0(t,e,n){t.loadingPromise.then(()=>{t.loadingState===$e.COMPLETE?Un(Ie.Complete,e,n):t.loadingState===$e.FAILED&&Un(Ie.Error,e,n)})}var Wh=null;function cw(t,e,n,r){let o=t.consts;n!=null&&(e.placeholderBlockConfig=Ke(o,n)),r!=null&&(e.loadingBlockConfig=Ke(o,r)),Wh===null&&(Wh=IO)}function Sm(t,e){return!(t===0&&typeof ngServerMode<"u"&&ngServerMode||e[se].get(aw,null,{optional:!0})?.behavior===Yc.Manual)}function Mm(t,e,n,r){let o=n.get(we);return ST(t,()=>o.run(e),i=>o.runOutsideAngular(()=>ET(i)),r)}function TO(t,e,n){return n==null?t:n>=0?ef(n,t):t[e.index][ce]??null}function NO(t,e){return lo($+e,t)}function Oi(t,e,n,r,o,i,s,a){if(!Sm(s,t))return;let l=t[se],c=l.get(we),d;function u(){if(Pt(t)){d.destroy();return}let f=It(t,e),h=f[No];if(h!==mi.Initial&&h!==Ie.Placeholder){d.destroy();return}let b=TO(t,e,r);if(!b||(d.destroy(),Pt(b)||n===null))return;let x=NO(b,n),T=o(x,()=>{c.run(()=>{t!==b&&Wl(b,T),i()})},l,a);t!==b&&Xo(b,T),_a(s,f,T)}d=Ix({read:u},{injector:l})}var Qc=class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"platform"})},qh=class{resolverToTokenToDependencies=new WeakMap;resolverToProviders=new WeakMap;resolverToEffects=new WeakMap;standaloneInjectorToComponent=new WeakMap;reset(){this.resolverToTokenToDependencies=new WeakMap,this.resolverToProviders=new WeakMap,this.standaloneInjectorToComponent=new WeakMap}},kO=new qh;function Ld(){return kO}var Yh;(function(t){t[t.Defer=0]="Defer",t[t.For=1]="For"})(Yh||(Yh={}));function AO(t){let{standaloneInjectorToComponent:e}=Ld();if(e.has(t))return e.get(t);let n=t.get(qn,null,{self:!0,optional:!0});return n===null||n.instance===null?null:n.instance.constructor}function OO(t){let e=da(t),{resolverToProviders:n}=Ld(),r=n.get(e)??[],o=Array.from(Tb()).map(i=>({token:i,isViewProvider:!1,provider:i}));return[...r,...o]}function PO(t){let e=new Map,r=RO(e,new Set);return ls(t,r,[],new Set),e}function RO(t,e){return(n,r)=>{if(t.has(n)||t.set(n,[r]),!e.has(r))for(let o of t.keys()){let i=t.get(o),s=ss(r);if(!s){let c=r.ngModule;s=ss(c)}if(!s)return;let a=i[0],l=!1;ms(s.imports,c=>{l||(l=c.ngModule===a||c===a,l&&t.get(o)?.unshift(r))})}e.add(r)}}function FO(t){let e=Ld().resolverToProviders.get(t)??[];if(LO(t))return e;let n=AO(t);if(n===null)return e;let r=PO(n),o=[];for(let i of e){let s=i.provider,a=s.provide;if(a===mr||a===Bl)continue;let l=r.get(s)??[];We(n)?.standalone&&(l=[n,...l]),o.push({...i,importPath:l})}return o}function LO(t){return t instanceof Qt&&t.scopes.has("platform")}function dw(t){if(t instanceof ut)return OO(t);if(t instanceof xt)return FO(t);no("getInjectorProviders only supports NodeInjector and EnvironmentInjector")}function uw(t){if(t instanceof ut){let e=gg(t),n=da(t);return hb(n,e),{type:"element",source:Be(n,e)}}return t instanceof Qt?{type:"environment",source:t.source??null}:t instanceof Fn?{type:"null",source:null}:null}function VO(t){return t.kind==="computed"}function jO(t){return t.kind==="template"}function BO(t){return t.kind==="effect"}function HO(t){return t.kind==="signal"}function $O(t){return t.kind==="linkedSignal"}function UO(t){return t.kind==="afterRenderEffectPhase"}function zO(t){let e=da(t);Kp(e);let n=gg(t);gb(n);let r=n[e.index];return Qe(r)?r[Et]??null:null}var T0=new WeakMap,$n=new Map,Hf=new FinalizationRegistry(({id:t})=>{qO(t),$n.delete(t)}),N0=0;function $f(t){let e=$n.get(t)?.watch;if(!e)return!1;let n=e.deref();return n!==void 0&&!n.destroyed}function GO(t){let e=Array.from(t.keys()),n=[],r=[];for(let[o,i]of t.entries()){let s=e.indexOf(o),a=T0.get(o);a||(N0++,a=N0.toString(),T0.set(o,a)),VO(o)?($n.has(a)||($n.set(a,{node:new WeakRef(o)}),Hf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,debuggableFn:o.computation,watched:$f(a),id:a})):HO(o)?($n.has(a)||($n.set(a,{node:new WeakRef(o)}),Hf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,watched:$f(a),id:a})):jO(o)?n.push({label:o.debugName??o.lView?.[tt]?.tagName?.toLowerCase?.(),kind:o.kind,epoch:o.version,debuggableFn:o.lView?.[be]?.constructor,watched:!1,id:a}):$O(o)?($n.has(a)||($n.set(a,{node:new WeakRef(o)}),Hf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,debuggableFn:o.computation,watched:$f(a),id:a})):BO(o)?n.push({label:o.debugName,kind:o.kind,epoch:o.version,debuggableFn:o.userFn,id:a}):UO(o)?n.push({label:o.debugName,kind:o.kind,epoch:o.version,debuggableFn:o.userFn,id:a}):n.push({label:o.debugName,kind:o.kind,epoch:o.version,watched:!1,id:a});for(let l of i)r.push({consumer:s,producer:e.indexOf(l)})}return{nodes:n,edges:r}}function WO(t){let e=t;return t instanceof ut&&(e=gg(t)),(Ld().resolverToEffects.get(e)??[]).map(o=>o instanceof ps?o[Ae]:o.signal[Ae])}function pw(t,e=new Map){for(let n of t){if(e.has(n))continue;let r=[];for(let o=n.producers;o!==void 0;o=o.nextProducer){let i=o.producer;r.push(i)}e.set(n,r),pw(r,e)}return e}function fw(t){let e=null;if(!(t instanceof ut)&&!(t instanceof Qt))return no("getSignalGraph must be called with a NodeInjector or R3Injector");t instanceof ut&&(e=zO(t));let n=WO(t),r=e?[e,...n]:n,o=pw(r);return GO(o)}function qO(t){let e=$n.get(t);if(e?.watch){let n=e.watch.deref();n&&!n.destroyed&&(n.destroyed=!0,ar(n)),e.watch=void 0}}var Vd=new P(""),Pi=new P(""),Im=new P("USE_PENDING_TASKS",{providedIn:"root",factory:()=>typeof Zone>"u"}),Eo=class t{_ngZone;registry;_isZoneStable=!0;_callbacks=[];_taskTrackingZone=null;_destroyRef;pendingTasksInternal=_(Ht);_usePendingTasks=_(Im);constructor(e,n,r){this._ngZone=e,this.registry=n,qp()&&(this._destroyRef=_(Ne,{optional:!0})??void 0),Tm||(hw(r),r.addToWindow(n)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone")})}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=!1}}),n,r;this._ngZone.runOutsideAngular(()=>{this._usePendingTasks&&(n=this.pendingTasksInternal.hasPendingTasksObservable.subscribe(()=>{this.isStable()&&this._ngZone.runOutsideAngular(()=>{this._runCallbacksIfReady()})})),r=this._ngZone.onStable.subscribe({next:()=>{we.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=!0,this._runCallbacksIfReady()})}})}),this._destroyRef?.onDestroy(()=>{e.unsubscribe(),n?.unsubscribe(),r.unsubscribe()})}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks&&(!this._usePendingTasks||!this.pendingTasksInternal.hasPendingTasks)}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb()}});else{let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(n=>n.updateCb&&n.updateCb(e)?(clearTimeout(n.timeoutId),!1):!0)}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,n,r){let o=-1;n&&n>0&&(o=setTimeout(()=>{this._callbacks=this._callbacks.filter(i=>i.timeoutId!==o),e()},n)),this._callbacks.push({doneCb:e,timeoutId:o,updateCb:r})}whenStable(e,n,r){if(r&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,n,r),this._runCallbacksIfReady()}registerApplication(e){this.registry.registerApplication(e,this)}unregisterApplication(e){this.registry.unregisterApplication(e)}findProviders(e,n,r){return[]}static \u0275fac=function(n){return new(n||t)(Q(we),Q(So),Q(Pi))};static \u0275prov=G({token:t,factory:t.\u0275fac})},So=class t{_applications=new Map;registerApplication(e,n){this._applications.set(e,n)}unregisterApplication(e){this._applications.delete(e)}unregisterAllApplications(){this._applications.clear()}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,n=!0){return Tm?.findTestabilityInTree(this,e,n)??null}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"platform"})};function hw(t){Tm=t}var Tm,Nm=new P("");function km(){tp(t=>{let e="";throw new L(-600,e)})}var YO=10;function Am(t,e){return Array.isArray(e)?e.reduce(Am,t):{...t,...e}}var Mt=class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=_(Cn);afterRenderManager=_(ta);zonelessEnabled=_(Os);rootEffectScheduler=_(Go);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new kt;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=_(Ht);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(Zr(e=>!e))}constructor(){_(Kn,{optional:!0})}whenStable(){let e;return new Promise(n=>{e=this.isStable.subscribe({next:r=>{r&&n()}})}).finally(()=>{e.unsubscribe()})}_injector=_(xt);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,n){return this.bootstrapImpl(e,n)}bootstrapImpl(e,n,r=Oe.NULL){return this._injector.get(we).run(()=>{if(ge(de.BootstrapComponentStart),!this._injector.get(aa).done){let T="";throw new L(405,T)}let s=We(e),a=this._injector.get(qn),l=new oa(s,a);this.componentTypes.push(e);let{hostElement:c,directives:d,bindings:u}=ZO(n),f=c||l.selector,h=l.create(r,[],f,a.injector,d,u),b=h.location.nativeElement,x=h.injector.get(Vd,null);return x?.registerApplication(b),h.onDestroy(()=>{this.detachView(h.hostView),$s(this.components,h),x?.unregisterApplication(b)}),this._loadComponent(h),ge(de.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){ge(de.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(ea.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw ge(de.ChangeDetectionEnd),new L(101,!1);let e=H(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,H(e),this.afterTick.next(),ge(de.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(_o,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<YO;){ge(de.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{ge(de.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let n=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!n&&!Ms(r))continue;let o=n&&!this.zonelessEnabled?0:1;r_(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Ms(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let n=e;this._views.push(n),n.attachToAppRef(this)}detachView(e){let n=e;$s(this._views,n),n.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(Nm,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>$s(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new L(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function ZO(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function $s(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function gw(t,e,n){let r=e.get(Zh),o=()=>r.remove(t);return r.add(t,n),o}function Om(t){return(e,n)=>gw(e,n,t)}var Zh=class t{buckets=new Map;callbackBucket=new Map;applicationRef=_(Mt);ngZone=_(we);idleService=_(gC);add(e,n){let r=k0(n);this.callbackBucket.set(e,r);let o=this.buckets.get(r);o==null&&(o={idleId:null,queue:new Set},this.buckets.set(r,o)),o.queue.add(e),this.scheduleBucket(o,n)}remove(e){let n=this.callbackBucket.get(e);if(n===void 0)return;this.callbackBucket.delete(e);let r=this.buckets.get(n);r&&(r.queue.delete(e),r.queue.size===0&&(this.cancelBucket(r),this.buckets.delete(n)))}scheduleBucket(e,n){if(e.idleId!==null)return;let r=k0(n),o=i=>{for(let s of e.queue)try{s(),this.applicationRef._tick()}finally{if(e.queue.delete(s),this.callbackBucket.delete(s),i&&i.timeRemaining()===0&&!i.didTimeout)break}e.idleId=null,e.queue.size>0?this.scheduleBucket(e,n):this.buckets.get(r)===e&&this.buckets.delete(r)};e.idleId=this.idleService.requestOnIdle(i=>this.ngZone.run(()=>o(i)),n)}cancelBucket(e){e.idleId!==null&&(this.idleService.cancelOnIdle(e.idleId),e.idleId=null)}ngOnDestroy(){for(let e of this.buckets.values())this.cancelBucket(e);this.buckets.clear(),this.callbackBucket.clear()}static \u0275prov=G({token:t,providedIn:"root",factory:()=>new t})};function k0(t){return!t||t.timeout==null?"":`${t.timeout}`}function mw(t){let e=C(),n=X();if(Ai(e,n),!Sm(0,e))return;let r=e[se],o=It(e,n),i=t(()=>bt(0,e,n),r);_a(0,o,i)}function vw(t){if(typeof ngServerMode<"u"&&ngServerMode)return;let e=C(),n=e[se],r=X(),o=e[I],i=yt(o,r);if(i.loadingState===$e.NOT_STARTED){let s=It(e,r),l=t(()=>wa(i,e,r),n);_a(1,s,l)}}function yw(t,e,n){if(typeof ngServerMode<"u"&&ngServerMode)return;let r=e[se],o=It(e,n),i=o[Pd],s=t(()=>Ar(r,i),r);_a(2,o,s)}function wa(t,e,n){jd(t,e,n)}function jd(t,e,n){let r=e[se],o=e[I];if(t.loadingState!==$e.NOT_STARTED)return t.loadingPromise??Promise.resolve();let i=It(e,n),s=EO(o,t);t.loadingState=$e.IN_PROGRESS,Cc(1,i);let a=t.dependencyResolverFn,l=r.get(Wo).add();return a?(t.loadingPromise=Promise.allSettled(a()).then(c=>{let d=!1,u=null,f=[],h=[];for(let b=0;b<c.length;b++){let x=c[b];if(x.status==="fulfilled"){let T=x.value,B=We(T)||Kt(T);if(B)f.push(B);else{let z=Vn(T);z&&h.push(z)}}else{d=!0,u=x.reason instanceof Error?x.reason:new Error(String(x.reason));break}}if(d){if(t.loadingState=$e.FAILED,t.errorTmplIndex===null){let x="",T=new L(-750,x);om(e,T)}}else{t.loadingState=$e.COMPLETE;let b=s.tView;if(f.length>0){b.directiveRegistry=E0(b.directiveRegistry,f);let x=f.map(B=>B.type),T=Hl(!1,...x);t.providers=T}h.length>0&&(b.pipeRegistry=E0(b.pipeRegistry,h))}}),t.loadingPromise.finally(()=>{t.loadingPromise=null,l()})):(t.loadingPromise=Promise.resolve().then(()=>{t.loadingPromise=null,t.loadingState=$e.COMPLETE,l()}),t.loadingPromise)}function bt(t,e,n){let r=e[I],o=e[n.index];if(!Sm(t,e))return;let i=It(e,n),s=yt(r,n);switch(rw(i),s.loadingState){case $e.NOT_STARTED:Un(Ie.Loading,n,o),jd(s,e,n),s.loadingState===$e.IN_PROGRESS&&I0(s,n,o);break;case $e.IN_PROGRESS:Un(Ie.Loading,n,o),I0(s,n,o);break;case $e.COMPLETE:Un(Ie.Complete,n,o);break;case $e.FAILED:Un(Ie.Error,n,o);break;default:}}async function Ar(t,e,n){let r=t.get(Nr);if(r.hydrating.has(e))return;let{parentBlockPromise:i,hydrationQueue:s}=RT(e,t);if(s.length===0)return;i!==null&&s.shift(),JO(r,s),i!==null&&await i;let a=s[0];r.has(a)?await A0(t,s,n):r.awaitParentBlock(a,async()=>await A0(t,s,n))}async function A0(t,e,n){let r=t.get(Nr),o=r.hydrating,i=t.get(Ht),s=i.add(),a=e[e.length-1];try{for(let d=0;d<e.length;d++){let u=e[d],f=r.get(u);if(f!=null){if(await eP(f),await XO(t),QO(f)){Jk(f),O0(e.slice(d),r);break}o.get(u)?.resolve()}else{KO(d,e,r),O0(e.slice(d),r);break}}await o.get(a)?.promise}finally{i.remove(s)}n&&n(e);let l=t.get(Mt),c=r.get(a);i.hasPendingTasks&&(await l.whenStable(),l.destroyed)||Xk(c,e,r,l)}function QO(t){return It(t.lView,t.tNode)[No]===Ie.Error}function KO(t,e,n){let r=t-1,o=r>-1?n.get(e[r]):null;o&&Td(o.lContainer)}function O0(t,e){let n=e.hydrating;for(let r of t)n.get(r)?.reject();e.cleanup(t)}function JO(t,e){for(let n of e)t.hydrating.set(n,Ns())}function XO(t){return new Promise(e=>ma(e,{injector:t}))}async function eP(t){let{tNode:e,lView:n}=t,r=It(n,e);return new Promise(o=>{tP(r,o),bt(2,n,e)})}function tP(t,e){Array.isArray(t[di])||(t[di]=[]),t[di].push(e)}function Fe(t,e,n){return t===0?P0(e,n):t===2?!P0(e,n):!(typeof ngServerMode<"u"&&ngServerMode)}function nP(t){return t!=null&&(t&1)===1}function P0(t,e){let n=t[se],r=yt(t[I],e),o=Ig(n),i=nP(r.flags);if(typeof ngServerMode<"u"&&ngServerMode)return!o||!i;let a=It(t,e)[Pd]!==null;return!(i&&a&&o)}function Or(t,e){let n=yt(t,e);return n.hydrateTriggers??=new Map}function rP(t,e,n){let r=[],o=[],i=[],s=[];for(let[a,l]of e){let c=n.get(a);if(c!==void 0){let d=l.data[_g],u=c;for(let f=0;f<d;f++){if(u=u.previousSibling,u.nodeType!==Node.ELEMENT_NODE)continue;let h={el:u,blockName:a};l.hydrate.idle&&r.push(h),l.hydrate.immediate&&s.push(h),l.hydrate.timer!==null&&(h.delay=l.hydrate.timer,o.push(h)),l.hydrate.viewport&&(typeof l.hydrate.viewport!="boolean"&&(h.intersectionObserverOptions=l.hydrate.viewport),i.push(h))}}}oP(t,r),aP(t,s),iP(t,i),sP(t,o)}function oP(t,e){for(let{blockName:n}of e){let r=t.get(Nr),i=gw(()=>Ar(t,n),t);r.addCleanupFn(n,i)}}function iP(t,e){if(e.length>0){let n=t.get(Nr);for(let{el:r,blockName:o,intersectionObserverOptions:i}of e){let s=Mm(r,()=>Ar(t,o),t,i);n.addCleanupFn(o,s)}}}function sP(t,e){for(let{blockName:n,delay:r}of e){let o=t.get(Nr),i=()=>Ar(t,n),a=Fd(r)(i,t);o.addCleanupFn(n,a)}}function aP(t,e){for(let n of e)Ar(t,n.blockName)}function bw(t,e,n,r,o,i,s,a,l,c){let d=C(),u=J(),f=t+$,h=Do(d,u,t,null,0,0),b=d[se],x=Ig(b);if(u.firstCreatePass){ot("NgDefer");let kn={primaryTmplIndex:e,loadingTmplIndex:r??null,placeholderTmplIndex:o??null,errorTmplIndex:i??null,placeholderBlockConfig:null,loadingBlockConfig:null,dependencyResolverFn:n??null,loadingState:$e.NOT_STARTED,loadingPromise:null,providers:null,hydrateTriggers:null,debug:null,flags:c??0};l?.(u,kn,a,s),wO(u,f,kn)}let T=d[f];F_(T,h,d);let B=null,z=null;if(T[Bn]?.length>0){let kn=T[Bn][0].data;z=kn[wg]??null,B=kn[Dg]}let De=[null,mi.Initial,null,null,null,null,z,B,null,null];_O(d,f,De);let ft=null;z!==null&&x&&(ft=b.get(Nr),ft.add(z,{lView:d,tNode:h,lContainer:T}));let Nn=()=>{rw(De),z!==null&&ft?.cleanup([z])};_a(0,De,()=>Wl(d,Nn)),Xo(d,Nn)}function Cw(t){let e=C(),n=Rt();if(!Fe(0,e,n))return;let r=dt();if(ke(e,r,t)){let o=H(null);try{let i=!!t,a=It(e,n)[No];i===!1&&a===mi.Initial?Ai(e,n):i===!0&&(a===mi.Initial||a===Ie.Placeholder)&&bt(0,e,n)}finally{H(o)}}}function xw(t){let e=C(),n=Rt();if(!Fe(1,e,n))return;let r=dt();if(ke(e,r,t)){let o=H(null);try{let i=!!t,s=e[I],a=yt(s,n);i===!0&&a.loadingState===$e.NOT_STARTED&&wa(a,e,n)}finally{H(o)}}}function _w(t){let e=C(),n=Rt();if(!Fe(2,e,n))return;let r=dt();if(ke(e,r,t)){let o=J();if(Or(o,n).set(6,null),typeof ngServerMode<"u"&&ngServerMode)bt(2,e,n);else{let s=e[se],a=H(null);try{if(!!t===!0){let d=It(e,n)[Pd];Ar(s,d)}}finally{H(a)}}}}function ww(){let t=C(),e=X();if(!Fe(2,t,e))return;Or(J(),e).set(7,null),typeof ngServerMode<"u"&&ngServerMode&&bt(2,t,e)}function Dw(t){let e=C(),n=X();Fe(0,e,n)&&mw(Om({timeout:t}))}function Ew(t){let e=C(),n=X();Fe(1,e,n)&&vw(Om({timeout:t}))}function Sw(t){let e=C(),n=X();if(!Fe(2,e,n))return;Or(J(),n).set(0,null),typeof ngServerMode<"u"&&ngServerMode?bt(2,e,n):yw(Om({timeout:t}),e,n)}function Mw(){let t=C(),e=X();if(!Fe(0,t,e))return;yt(t[I],e).loadingTmplIndex===null&&Ai(t,e),bt(0,t,e)}function Iw(){let t=C(),e=X();if(!Fe(1,t,e))return;let n=t[I],r=yt(n,e);r.loadingState===$e.NOT_STARTED&&jd(r,t,e)}function Tw(){let t=C(),e=X();if(!Fe(2,t,e))return;if(Or(J(),e).set(1,null),typeof ngServerMode<"u"&&ngServerMode)bt(2,t,e);else{let r=t[se],i=It(t,e)[Pd];Ar(r,i)}}function Nw(t){let e=C(),n=X();Fe(0,e,n)&&mw(Fd(t))}function kw(t){let e=C(),n=X();Fe(1,e,n)&&vw(Fd(t))}function Aw(t){let e=C(),n=X();if(!Fe(2,e,n))return;Or(J(),n).set(5,{type:5,delay:t}),typeof ngServerMode<"u"&&ngServerMode?bt(2,e,n):yw(Fd(t),e,n)}function Ow(t,e){let n=C(),r=X();Fe(0,n,r)&&(Ai(n,r),typeof ngServerMode<"u"&&ngServerMode||Oi(n,r,t,e,HC,()=>bt(0,n,r),0))}function Pw(t,e){let n=C(),r=X();if(!Fe(1,n,r))return;let o=n[I],i=yt(o,r);i.loadingState===$e.NOT_STARTED&&Oi(n,r,t,e,HC,()=>wa(i,n,r),1)}function Rw(){let t=C(),e=X();if(!Fe(2,t,e))return;Or(J(),e).set(4,null),typeof ngServerMode<"u"&&ngServerMode&&bt(2,t,e)}function Fw(t,e){let n=C(),r=X();Fe(0,n,r)&&(Ai(n,r),typeof ngServerMode<"u"&&ngServerMode||Oi(n,r,t,e,BC,()=>bt(0,n,r),0))}function Lw(t,e){let n=C(),r=X();if(!Fe(1,n,r))return;let o=n[I],i=yt(o,r);i.loadingState===$e.NOT_STARTED&&Oi(n,r,t,e,BC,()=>wa(i,n,r),1)}function Vw(){let t=C(),e=X();if(!Fe(2,t,e))return;Or(J(),e).set(3,null),typeof ngServerMode<"u"&&ngServerMode&&bt(2,t,e)}function jw(t,e,n){let r=C(),o=X();Fe(0,r,o)&&(Ai(r,o),typeof ngServerMode<"u"&&ngServerMode||Oi(r,o,t,e,Mm,()=>bt(0,r,o),0,n))}function Bw(t,e,n){let r=C(),o=X();if(!Fe(1,r,o))return;let i=r[I],s=yt(i,o);s.loadingState===$e.NOT_STARTED&&Oi(r,o,t,e,Mm,()=>wa(s,r,o),1,n)}function Hw(t){let e=C(),n=X();if(!Fe(2,e,n))return;Or(J(),n).set(2,t?{type:2,intersectionObserverOptions:t}:null),typeof ngServerMode<"u"&&ngServerMode&&bt(2,e,n)}function Pm(t,e){let n=C(),r=dt();if(ke(n,r,e)){let o=J(),i=Rt();if(Ed(i,o,n,t,e))mn(i)&&Qx(n,i.index);else{let a=Be(i,n);dd(n[ee],a,null,i.value,t,e,null)}}return Pm}function A(t,e,n,r){let o=C(),i=dt();if(ke(o,i,e)){let s=J(),a=Rt();pk(a,o,t,e,n,r)}return A}function Us(t){if(ot("NgAnimateEnter"),typeof ngServerMode<"u"&&ngServerMode||!Io)return Us;let e=C();if(hd(e))return Us;let n=X(),r=e[se].get(we);return vd(),gd(Rc(e),n,()=>lP(e,n,t,r)),md(e[se]),Yg(e[se],Rc(e)),Us}function lP(t,e,n,r){let o=Be(e,t),i=t[ee],s=Ex(n),a=[],l=!1,c=u=>{if(Xs(u)!==o)return;let f=u instanceof AnimationEvent?"animationend":"transitionend";r.runOutsideAngular(()=>{i.listen(o,f,d)})},d=u=>{Xs(u)===o&&(Wg(u,o)&&(l=!0),cP(u,o,i))};s&&s.length>0&&(r.runOutsideAngular(()=>{a.push(i.listen(o,"animationstart",c)),a.push(i.listen(o,"transitionstart",c))}),kN(o,s,a),Sx(i,o,s),r.runOutsideAngular(()=>{requestAnimationFrame(()=>{l||(wx(o,mo,Io),mo.has(o)||(Js(i,o,s),zg(o)))})}))}function cP(t,e,n){let r=pi.get(e);Xs(t)!==e||!r||Wg(t,e)&&(t.stopPropagation(),Js(n,e,r.classList),zg(e))}function zs(t){if(ot("NgAnimateEnter"),typeof ngServerMode<"u"&&ngServerMode||!Io)return zs;let e=C();if(hd(e))return zs;let n=X();return vd(),gd(Rc(e),n,()=>dP(e,n,t)),md(e[se]),Yg(e[se],Rc(e)),zs}function dP(t,e,n){let r=Be(e,t);n.call(t[be],{target:r,animationComplete:AN})}function Gs(t){if(ot("NgAnimateLeave"),typeof ngServerMode<"u"&&ngServerMode||!Io)return Gs;let e=C();if(hd(e))return Gs;let r=X(),o=e[se].get(we);return vd(),kx(),gd(yo(e),r,()=>uP(e,r,t,o)),md(e[se]),Gs}function uP(t,e,n,r){let{promise:o,resolve:i}=Ns(),s=Be(e,t),a=t[ee];wn.add(t[At]),(yo(t).get(e.index).resolvers??=[]).push(i);let l=Ex(n);return l&&l.length>0?pP(s,e,t,l,a,r):i(),{promise:o,resolve:i}}function pP(t,e,n,r,o,i){PN(t,o);let s=[],a=yo(n).get(e.index)?.resolvers,l,c=!1,d=u=>{Xs(u)!==t&&u.type!=="animation-fallback"||(u.type==="animation-fallback"||u.detail?.cancel||Wg(u,t))&&(c=!0,l&&clearTimeout(l),u.type!=="animation-fallback"&&u.stopPropagation(),mo.delete(t),Eh(e,t),Js(o,t,r),Sh(a,s),Mh(n,e))};i.runOutsideAngular(()=>{s.push(o.listen(t,"animationend",d)),s.push(o.listen(t,"transitionend",d))}),Gg(e,t),Sx(o,t,r),i.runOutsideAngular(()=>{requestAnimationFrame(()=>{if(c)return;wx(t,mo,Io);let u=mo.get(t);u?(l=setTimeout(()=>{d(new CustomEvent("animation-fallback"))},u.duration+50),s.push(()=>clearTimeout(l))):(Eh(e,t),Js(o,t,r),Sh(a,s),Mh(n,e))})})}function Kc(t){if(ot("NgAnimateLeave"),typeof ngServerMode<"u"&&ngServerMode||!Io)return Kc;let e=C(),n=X(),r=e[se].get(we),o=e[se].get(bx);return vd(),kx(),gd(yo(e),n,()=>fP(e,n,t,r,o)),md(e[se]),Kc}function fP(t,e,n,r,o){let{promise:i,resolve:s}=Ns(),a=Be(e,t),l=[],c=t[ee],d=hd(t);wn.add(t[At]),(yo(t).get(e.index).resolvers??=[]).push(s);let u=yo(t).get(e.index)?.resolvers;if(d)uc(t,e,a,u,l);else{let f=setTimeout(()=>uc(t,e,a,u,l),o),h={target:a,animationComplete:()=>{uc(t,e,a,u,l),clearTimeout(f)}};Gg(e,a),r.runOutsideAngular(()=>{l.push(c.listen(a,"animationend",()=>{uc(t,e,a,u,l),clearTimeout(f)},{once:!0}))}),n.call(t[be],h)}return{promise:i,resolve:s}}function $w(){return C()[je][be]}var Qh=class{destroy(e){}updateValue(e,n){}swap(e,n){let r=Math.min(e,n),o=Math.max(e,n),i=this.detach(o);if(o-r>1){let s=this.detach(r);this.attach(r,i),this.attach(o,s)}else this.attach(r,i)}move(e,n){this.attach(n,this.detach(e))}};function Uf(t,e,n,r,o){return t===n&&Object.is(e,r)?1:Object.is(o(t,e),o(n,r))?-1:0}function hP(t,e,n,r){let o,i,s=0,a=t.length-1,l=void 0;if(Array.isArray(e)){H(r);let c=e.length-1;for(H(null);s<=a&&s<=c;){let d=t.at(s),u=e[s],f=Uf(s,d,s,u,n);if(f!==0){f<0&&t.updateValue(s,u),s++;continue}let h=t.at(a),b=e[c],x=Uf(a,h,c,b,n);if(x!==0){x<0&&t.updateValue(a,b),a--,c--;continue}let T=n(s,d),B=n(a,h),z=n(s,u);if(Object.is(z,B)){let De=n(c,b);Object.is(De,T)?(t.swap(s,a),t.updateValue(a,b),c--,a--):t.move(a,s),t.updateValue(s,u),s++;continue}if(o??=new Jc,i??=F0(t,s,a,n),Kh(t,o,s,z))t.updateValue(s,u),s++,a++;else if(i.has(z))o.set(T,t.detach(s)),a--;else{let De=t.create(s,e[s]);t.attach(s,De),s++,a++}}for(;s<=c;)R0(t,o,n,s,e[s]),s++}else if(e!=null){H(r);let c=e[Symbol.iterator]();H(null);let d=c.next();for(;!d.done&&s<=a;){let u=t.at(s),f=d.value,h=Uf(s,u,s,f,n);if(h!==0)h<0&&t.updateValue(s,f),s++,d=c.next();else{o??=new Jc,i??=F0(t,s,a,n);let b=n(s,f);if(Kh(t,o,s,b))t.updateValue(s,f),s++,a++,d=c.next();else if(!i.has(b))t.attach(s,t.create(s,f)),s++,a++,d=c.next();else{let x=n(s,u);o.set(x,t.detach(s)),a--}}}for(;!d.done;)R0(t,o,n,t.length,d.value),d=c.next()}for(;s<=a;)t.destroy(t.detach(a--));o?.forEach(c=>{t.destroy(c)})}function Kh(t,e,n,r){return e!==void 0&&e.has(r)?(t.attach(n,e.get(r)),e.delete(r),!0):!1}function R0(t,e,n,r,o){if(Kh(t,e,r,n(r,o)))t.updateValue(r,o);else{let i=t.create(r,o);t.attach(r,i)}}function F0(t,e,n,r){let o=new Set;for(let i=e;i<=n;i++)o.add(r(i,t.at(i)));return o}var Jc=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let n=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(n)?(this.kvMap.set(e,this._vMap.get(n)),this._vMap.delete(n)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,n){if(this.kvMap.has(e)){let r=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let o=this._vMap;for(;o.has(r);)r=o.get(r);o.set(r,n)}else this.kvMap.set(e,n)}forEach(e){for(let[n,r]of this.kvMap)if(e(r,n),this._vMap!==void 0){let o=this._vMap;for(;o.has(r);)r=o.get(r),e(r,n)}}};function N(t,e,n,r,o,i,s,a){ot("NgControlFlow");let l=C(),c=J(),d=Ke(c.consts,i);return Do(l,c,t,e,n,r,o,d,256,s,a),Bd}function Bd(t,e,n,r,o,i,s,a){return ot("NgControlFlow"),gP(t,e,n,r,o,i,s,a),Bd}function gP(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Ke(c.consts,i);Do(l,c,t,e,n,r,o,d,512,s,a)}function k(t,e){ot("NgControlFlow");let n=C(),r=dt(),o=n[r]!==me?n[r]:-1,i=o!==-1?vi(n,$+o):void 0,s=0;if(ke(n,r,t)){let a=H(null);try{if(i!==void 0&&xo(i,s),t!==-1){let l=$+t,c=vi(n,l),d=Xc(n[I],l),u=lm(c,d,n),f=Jn(n,d,e,{dehydratedView:u});Dn(c,f,s,Mr(d,u))}}finally{H(a)}}else if(i!==void 0){let a=c_(i,s);a!==void 0&&(a[be]=e)}}var Jh=class{lContainer;$implicit;$index;constructor(e,n,r){this.lContainer=e,this.$implicit=n,this.$index=r}get $count(){return this.lContainer.length-ce}};function ko(t){return t}function Ri(t,e){return e}var Xh=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,n,r){this.hasEmptyBlock=e,this.trackByFn=n,this.liveCollection=r}};function q(t,e,n,r,o,i,s,a,l,c,d,u,f){ot("NgControlFlow");let h=C(),b=J(),x=l!==void 0,T=C(),B=a?s.bind(T[je][be]):s,z=new Xh(x,B);T[$+t]=z,Do(h,b,t+1,e,n,r,o,Ke(b.consts,i),256),x&&Do(h,b,t+2,l,c,d,u,Ke(b.consts,f),512)}var eg=class extends Qh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,n,r){super(),this.lContainer=e,this.hostLView=n,this.templateTNode=r}get length(){return this.lContainer.length-ce}at(e){return this.getLView(e)[be].$implicit}attach(e,n){let r=n[vr];this.needsIndexUpdate||=e!==this.length,Dn(this.lContainer,n,e,Mr(this.templateTNode,r)),mP(this.lContainer,e)}detach(e){return this.needsIndexUpdate||=e!==this.length-1,vP(this.lContainer,e),yP(this.lContainer,e)}create(e,n){let r=jc(this.lContainer,this.templateTNode.tView.ssrId);return Jn(this.hostLView,this.templateTNode,new Jh(this.lContainer,n,e),{dehydratedView:r})}destroy(e){ya(e[I],e)}updateValue(e,n){this.getLView(e)[be].$implicit=n}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[be].$index=e}getLView(e){return bP(this.lContainer,e)}};function Y(t){let e=H(null),n=He();try{let r=C(),o=r[I],i=r[n],s=n+1,a=vi(r,s);if(i.liveCollection===void 0){let c=Xc(o,s);i.liveCollection=new eg(a,r,c)}else i.liveCollection.reset();let l=i.liveCollection;if(hP(l,t,i.trackByFn,e),l.updateIndexes(),i.hasEmptyBlock){let c=dt(),d=l.length===0;if(ke(r,c,d)){let u=n+2,f=vi(r,u);if(d){let h=Xc(o,u),b=lm(f,h,r),x=Jn(r,h,void 0,{dehydratedView:b});Dn(f,x,0,Mr(h,b))}else o.firstUpdatePass&&m_(f),xo(f,0)}}}finally{H(e)}}function vi(t,e){return t[e]}function mP(t,e){if(t.length<=ce)return;let n=ce+e,r=t[n];r&&HN(r)}function vP(t,e){if(t.length<=ce)return;let n=ce+e,r=t[n];r&&BN(r)}function yP(t,e){return na(t,e)}function bP(t,e){return c_(t,e)}function Xc(t,e){return co(t,e)}var tg=class extends Error{constructor(e,n){super(e,n),this.name="BoundaryError"}},ng=class{hostLView;error=null;constructor(e){this.hostLView=e}reset(){this.error=null,uo(this.hostLView)}};function Uw(t){ot("NgBoundary");let e=C();e[$+t]=new ng(e)}function zw(t){return C()[$+t]}function Gw(t,e,n){let r=C(),o=dt(),i=r[o]!==me?r[o]:-1,s=i!==-1?vi(r,$+i):void 0,a=0;if(ke(r,o,e)){let l=H(null);try{if(s!==void 0&&xo(s,a),e!==-1){let c=$+e,d=vi(r,c),u=Xc(r[I],c),f=lm(d,u,r),h;try{let b=r[$+t],x=e===n?void 0:{$error:b.error,$reset:zf(b)};h=Jn(r,u,x,{dehydratedView:f}),e===n&&(h[Ko]=(T,B)=>{let z=r[$+t];z.error=T;let De=r[se]?.get(_t,null);if(De){let Nn=r[je][be].constructor;B.boundary={type:Nn,reset:zf(z)},De.onViewError?De.onViewError(T,B):De.handleError(T)}xo(d,a),uo(r)})}catch(b){if(e===n){let x=r[$+t];x.error=b;let T=r[se]?.get(_t,null);if(T){let B=wf(b),z=r[je][be],De=z.constructor,ft={declarationInstance:z,declarationType:De,boundary:{type:De,reset:zf(x)}};T.onViewError?T.onViewError(B,ft):T.handleError(B)}uo(r);return}throw b}Dn(d,h,a,Mr(u,f))}else{let c=r[$+t];throw new tg("Unhandled error in @boundary fell through.",{cause:c.error})}}finally{H(l)}}}function zf(t){return()=>t.reset()}function re(t,e,n){let r=C(),o=dt();if(ke(r,o,e)){let i=J(),s=Rt();tm(s,r,t,e,r[ee],n)}return re}function rg(t,e,n,r,o){Ed(e,t,n,o?"class":"style",r)}function m(t,e,n,r){let o=C(),i=o[I],s=t+$,a=i.firstCreatePass?dm(s,o,2,e,rm,ql(),n,r):i.data[s];if(mn(a)){let l=o[Dt].tracingService;if(l&&l.componentCreate){let c=i.data[a.directiveStart+a.componentOffset];return l.componentCreate(D_(c),()=>(L0(t,e,o,a,r),m))}}return L0(t,e,o,a,r),m}function L0(t,e,n,r,o){if(wd(r,n,t,e,Ww),Jo(r)){let i=n[I];_d(i,n,r),Tg(i,r,n)}o!=null&&Mi(n,r)}function v(){let t=J(),e=X(),n=Dd(e);return t.firstCreatePass&&um(t,n),sf(n)&&cf(),rf(),n.classesWithoutHost!=null&&II(n)&&rg(t,n,C(),n.classesWithoutHost,!0),n.stylesWithoutHost!=null&&TI(n)&&rg(t,n,C(),n.stylesWithoutHost,!1),v}function ve(t,e,n,r){return m(t,e,n,r),v(),ve}function w(t,e,n,r){let o=C(),i=o[I],s=t+$,a=i.firstCreatePass?k_(s,i,2,e,n,r):i.data[s];return wd(a,o,t,e,Ww),r!=null&&Mi(o,a),w}function D(){let t=X(),e=Dd(t);return sf(e)&&cf(),rf(),D}function Ct(t,e,n,r){return w(t,e,n,r),D(),Ct}var Ww=(t,e,n,r,o)=>(ti(!0),Lg(e[ee],r,bf()));function Hd(t,e,n){let r=C(),o=r[I],i=t+$,s=o.firstCreatePass?dm(i,r,8,"ng-container",rm,ql(),e,n):o.data[i];if(wd(s,r,t,"ng-container",qw),Jo(s)){let a=r[I];_d(a,r,s),Tg(a,s,r)}return n!=null&&Mi(r,s),Hd}function Da(){let t=J(),e=X(),n=Dd(e);return t.firstCreatePass&&um(t,n),Da}function Ea(t,e,n){return Hd(t,e,n),Da(),Ea}function $d(t,e,n){let r=C(),o=r[I],i=t+$,s=o.firstCreatePass?k_(i,o,8,"ng-container",e,n):o.data[i];return wd(s,r,t,"ng-container",qw),n!=null&&Mi(r,s),$d}function Rm(){let t=X(),e=Dd(t);return Da}function Fm(t,e,n){return $d(t,e,n),Rm(),Fm}var qw=(t,e,n,r,o)=>(ti(!0),sx(e[ee],""));var Yw=new P("FOREIGN_CONTEXT"),og=class extends Wn{get head(){let e=this._lView,n=e[I];return e[n.firstChild.index]}get tail(){let e=this._lView,n=e[I];return e[n.firstChild.next.index]}};function CP(t,e){let n=t[Se],r=t[Pe],o=n[ee],i=Cd(3,r,null,3,0,null,null,null,null,null,null),s=i.data[$]=kh(i,null,2,$,"",null),a=i.data[$+1]=kh(i,null,2,$+1,"",null);i.firstChild=s,s.next=a,a.prev=s;let l=ba(n,i,null,0,null,null,null,o,null,null,null),c=l[s.index]=o.createComment(""),d=l[a.index]=o.createComment("");l[W]&=-5;let u=new og(l);if(Dn(t,l,e),!c.parentNode){let f=document.createDocumentFragment();f.appendChild(c),f.appendChild(d);let h=a.index+1;l[h]=f}return u}function Zw(t,e,n){let r=C(),o=J(),i=t+$,s=Ke(o.consts,e),a;o.firstCreatePass?(a=kr(o,i,4,null,null),Yl()):(a=o.data[i],en(a,!1));let l=r[ee],c=l.createComment("");yd(o,r,c,a),Ft(c,r);let d=sm(c,r,c,a);r[i]=d,xd(r,d);let u=CP(d,0),f=If(r,r[Dt].changeDetectionScheduler,()=>{if(f.destroy(),Pt(r))return;let h=H(null);try{let b=n?n():void 0,x=hg(a,r,Yw,8),[T,B]=s[rA](b,x??void 0),z=u.tail,De=z.parentNode;if(De)for(let ft=0;ft<T.length;ft++)nn(l,De,T[ft],z,!1);B&&u.onDestroy(B)}finally{H(h)}})}var ed=class{context;constructor(e){this.context=e}get(e,n){return e===Yw?this.context:n}};function Qw(t,e){let n=C(),r=t+$,o=n[r];o[W]|=4;let i=J(),s=i.data[r],a=Ke(i.consts,e);return[n,o,s,a]}function Kw(t,e){let[n,r,o,i]=Qw(t,e),s=i[x_],a=i[C_],l=i[__];return s(()=>{let d=l?{embeddedViewInjector:new ed(l())}:void 0,u=Jn(n,o,null,d);Dn(r,u,r.length-ce,!1),a(()=>{if(!Pt(u)){let h=r.indexOf(u,ce);xo(r,h-ce)}});let f=u[I];return Co(f,u,f.firstChild,[])})}function Jw(t,e){let[n,r,o,i]=Qw(t,e),s=i[x_],a=i[C_],l=i[__];return(...c)=>s(()=>{let u=l?{embeddedViewInjector:new ed(l())}:void 0,f=Jn(n,o,c,u);Dn(r,f,r.length-ce,!1),a(()=>{if(!Pt(f)){let b=r.indexOf(f,ce);xo(r,b-ce)}});let h=f[I];return Co(h,f,h.firstChild,[])})}function j(){return C()}function Ao(t,e,n){let r=C(),o=dt();if(ke(r,o,e)){let i=J(),s=Rt();nm(s,r,t,e,r[ee],n)}return Ao}function Lm(t,e,n){let r=C(),o=dt();if(ke(r,o,e)){let i=J(),s=Rt(),a=Ql(i.data),l=Kx(a,s,r);nm(s,r,t,e,l,n)}return Lm}var Xw={marker:"element"},eD={marker:"ICU"},xn;(function(t){t[t.SHIFT=2]="SHIFT",t[t.APPEND_EAGERLY=1]="APPEND_EAGERLY",t[t.COMMENT=2]="COMMENT"})(xn||(xn={}));var la=0,Ws=0;function xP(t){t&&(la=la|1<<Math.min(Ws,31)),Ws++}function _P(t,e,n){try{if(Ws>0){let r=t.data[n],o=Array.isArray(r)?r:r.update,i=vn()-Ws-1;nD(t,e,o,i,la)}}finally{la=0,Ws=0}}function wP(t,e,n){let r=t[ee];switch(n){case Node.COMMENT_NODE:return sx(r,e);case Node.TEXT_NODE:return ox(r,e);case Node.ELEMENT_NODE:return Lg(r,e,null)}}var xc=(t,e,n,r)=>(ti(!0),wP(t,n,r));function DP(t,e,n,r){let o=t[ee];for(let i=0;i<e.length;i++){let s=e[i++],a=e[i],l=(s&xn.COMMENT)===xn.COMMENT,c=(s&xn.APPEND_EAGERLY)===xn.APPEND_EAGERLY,d=s>>>xn.SHIFT,u=t[d],f=!1;u===null&&(u=t[d]=xc(t,d,a,l?Node.COMMENT_NODE:Node.TEXT_NODE),f=Ts()),c&&n!==null&&f&&nn(o,n,u,r,!1)}}function tD(t,e,n,r){let o=n[ee],i=null,s;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="string"){let c=e[++a];n[c]===null&&(n[c]=xc(n,c,l,Node.TEXT_NODE))}else if(typeof l=="number")switch(l&1){case 0:let c=jk(l);i===null&&(i=c,s=o.parentNode(r));let d,u;if(c===i?(d=r,u=s):(d=null,u=Re(n[c])),u!==null){let x=Bk(l),T=n[x];nn(o,u,T,d,!1);let B=Bs(t,x);if(B!==null&&typeof B=="object"){let z=Id(B,n);z!==null&&tD(t,B.create[z],n,n[B.anchorIdx])}}break;case 1:let f=l>>>1,h=e[++a],b=e[++a];dd(o,lo(f,n),null,null,h,b,null);break;default:}else switch(l){case eD:let c=e[++a],d=e[++a];if(n[d]===null){let h=n[d]=xc(n,d,c,Node.COMMENT_NODE);Ft(h,n)}break;case Xw:let u=e[++a],f=e[++a];if(n[f]===null){let h=n[f]=xc(n,f,u,Node.ELEMENT_NODE);Ft(h,n)}break;default:}}}function nD(t,e,n,r,o){for(let i=0;i<n.length;i++){let s=n[i],a=n[++i];if(s&o){let l="";for(let c=i+1;c<=i+a;c++){let d=n[c];if(typeof d=="string")l+=d;else if(typeof d=="number")if(d<0)l+=ne(e[r-d]);else{let u=d>>>2;switch(d&3){case 1:let f=n[++c],h=n[++c],b=t.data[u];if(typeof b=="string")dd(e[ee],e[u],null,b,f,l,h);else{let T=He();bn(u);try{tm(b,e,f,l,e[ee],h)}finally{bn(T)}}break;case 0:let x=e[u];x!==null&&ix(e[ee],x,l);break;case 2:EP(t,Bs(t,u),e,l);break;case 3:V0(t,Bs(t,u),r,e);break}}}}else{let l=n[i+1];if(l>0&&(l&3)===3){let c=l>>>2,d=Bs(t,c);e[d.currentCaseLViewIndex]<0&&V0(t,d,r,e)}}i+=a}}function V0(t,e,n,r){let o=r[e.currentCaseLViewIndex];if(o!==null){let i=la;o<0&&(o=r[e.currentCaseLViewIndex]=~o,i=-1),nD(t,r,e.update[o],n,i)}}function EP(t,e,n,r){let o=SP(n[Dt].locale,e,r);if(Id(e,n)!==o&&(rD(t,e,n),n[e.currentCaseLViewIndex]=o===null?null:~o,o!==null)){let s=n[e.anchorIdx];s&&tD(t,e.create[o],n,s),Zk(n,e.anchorIdx,o)}}function rD(t,e,n){let r=Id(e,n);if(r!==null){let o=e.remove[r];for(let i=0;i<o.length;i++){let s=o[i];if(s>0){let a=lo(s,n);a!==null&&ha(n[ee],a)}else rD(t,Bs(t,~s),n)}}}function SP(t,e,n){let r=e.cases.indexOf(n);if(r===-1)switch(e.type){case 1:{let o=EA(n,t);r=e.cases.indexOf(o),r===-1&&o!=="other"&&(r=e.cases.indexOf("other"));break}case 0:{r=e.cases.indexOf("other");break}}return r===-1?null:r}var td=/�(\d+):?\d*�/gi,MP=/({\s*�\d+:?\d*�\s*,\s*\S{6}\s*,[\s\S]*})/i,IP=/�(\d+)�/,oD=/^\s*(�\d+:?\d*�)\s*,\s*(select|plural)\s*,/,qs="\uFFFD",TP=/�\/?\*(\d+:\d+)�/gi,NP=/�(\/?[#*]\d+):?\d*�/gi,kP=/\uE500/g;function AP(t){return t.replace(kP," ")}function OP(t,e,n,r,o,i){let s=ei(),a=[],l=[],c=[[]],d=[[]];o=LP(o,i);let u=AP(o).split(NP);for(let f=0;f<u.length;f++){let h=u[f];if((f&1)===0){let b=ig(h);for(let x=0;x<b.length;x++){let T=b[x];if((x&1)===0){let B=T;B!==""&&PP(d[0],t,s,c[0],a,l,n,B)}else{let B=T;if(typeof B!="object")throw new L(702,!1);let De=iD(t,s,c[0],n,a,"",!0).index;aD(d[0],t,n,l,e,B,De)}}}else{let b=h.charCodeAt(0)===47,x=h.charCodeAt(b?1:0),T=$+Number.parseInt(h.substring(b?2:1));if(b)c.shift(),d.shift(),en(ei(),!1);else{let B=Vk(t,c[0],T);c.unshift([]),en(B,!0);let z={kind:2,index:T,children:[],type:x===35?0:1};d[0].push(z),d.unshift(z.children)}}}t.data[r]={create:a,update:l,ast:d[0],parentTNodeIndex:e}}function iD(t,e,n,r,o,i,s){let a=Ca(t,r,1,null),l=a<<xn.SHIFT,c=ei();e===c&&(c=null),c===null&&(l|=xn.APPEND_EAGERLY),s&&(l|=xn.COMMENT,wN(Uk)),o.push(l,i===null?"":i);let d=am(t,a,s?32:1,i===null?"":i,null);f_(n,d);let u=d.index;return en(d,!1),c!==null&&e!==c&&Lk(c,u),d}function PP(t,e,n,r,o,i,s,a){let l=a.match(td),d=iD(e,n,r,s,o,l?null:a,!1).index;l&&nd(i,a,d,null,0,null),t.push({kind:0,index:d})}function RP(t,e,n){let r=X(),o=r.index,i=[];if(t.firstCreatePass&&t.data[e]===null){for(let s=0;s<n.length;s+=2){let a=n[s],l=n[s+1];if(l!==""){if(MP.test(l))throw new Error(`ICU expressions are not supported in attributes. Message: "${l}".`);let c=r.namespace?`:${r.namespace}:${r.value}`:r.value;nd(i,l,o,a,FP(i),sg(a,c))}}t.data[e]=i}}function nd(t,e,n,r,o,i){let s=t.length,a=s+1;t.push(null,null);let l=s+2,c=e.split(td),d=0;for(let u=0;u<c.length;u++){let f=c[u];if(u&1){let h=o+parseInt(f,10);t.push(-1-h),d=d|sD(h)}else f!==""&&t.push(f)}return t.push(n<<2|(r?1:0)),r&&t.push(r,i),t[s]=d,t[a]=t.length-l,d}function FP(t){let e=0;for(let n=0;n<t.length;n++){let r=t[n];typeof r=="number"&&r<0&&e++}return e}function sD(t){return 1<<Math.min(t,31)}function j0(t){let e,n="",r=0,o=!1,i;for(;(e=TP.exec(t))!==null;)o?e[0]===`${qs}/*${i}${qs}`&&(r=e.index,o=!1):(n+=t.substring(r,e.index+e[0].length),i=e[1],o=!0);return n+=t.slice(r),n}function LP(t,e){if($k(e))return j0(t);{let n=t.indexOf(`:${e}${qs}`)+2+e.toString().length,r=t.search(new RegExp(`${qs}\\/\\*\\d+:${e}${qs}`));return j0(t.substring(n,r))}}function aD(t,e,n,r,o,i,s){let a=0,l={type:i.type,currentCaseLViewIndex:Ca(e,n,1,null),anchorIdx:s,cases:[],create:[],remove:[],update:[]};HP(r,i,s),Fk(e,s,l);let c=i.values,d=[];for(let u=0;u<c.length;u++){let f=c[u],h=[];for(let x=0;x<f.length;x++){let T=f[x];if(typeof T!="string"){let B=h.push(T)-1;f[x]=`<!--\uFFFD${B}\uFFFD-->`}}let b=[];d.push(b),a=jP(b,e,l,n,r,o,i.cases[u],f.join(""),h)|a}a&&$P(r,a,s),t.push({kind:3,index:s,cases:d,currentCaseLViewIndex:l.currentCaseLViewIndex})}function VP(t){let e=[],n=[],r=1,o=0;t=t.replace(oD,function(s,a,l){return l==="select"?r=0:r=1,o=parseInt(a.slice(1),10),""});let i=ig(t);for(let s=0;s<i.length;){let a=i[s++].trim();r===1&&(a=a.replace(/\s*(?:=)?(\w+)\s*/,"$1")),a.length&&e.push(a);let l=ig(i[s++]);e.length>n.length&&n.push(l)}return{type:r,mainBinding:o,cases:e,values:n}}function ig(t){if(!t)return[];let e=0,n=[],r=[],o=/[{}]/g;o.lastIndex=0;let i;for(;i=o.exec(t);){let a=i.index;if(i[0]=="}"){if(n.pop(),n.length==0){let l=t.substring(e,a);oD.test(l)?r.push(VP(l)):r.push(l),e=a+1}}else{if(n.length==0){let l=t.substring(e,a);r.push(l),e=a+1}n.push("{")}}let s=t.substring(e);return r.push(s),r}function jP(t,e,n,r,o,i,s,a,l){let c=[],d=[],u=[];n.cases.push(s),n.create.push(c),n.remove.push(d),n.update.push(u);let h=XC(Di()).getInertBodyElement(a),b=Fg(h)||h;return b?lD(t,e,n,r,o,c,d,u,b,i,l,0):0}function lD(t,e,n,r,o,i,s,a,l,c,d,u){let f=0,h=EC(l);for(;h;){let b=Ca(e,r,1,null);switch(h.nodeType){case Node.ELEMENT_NODE:let x=h,T=rh(x).toLowerCase();if(Object.hasOwn(xh,T)){Gf(i,Xw,T,c,b),e.data[b]=T;let ft=x.attributes;for(let kn=0;kn<ft.length;kn++){let $r=ft.item(kn),rl=$r.name.toLowerCase(),oM=!!$r.value.match(td),my=x.namespaceURI,vy=my&&KC[my],yy=vy?`:${vy}:${T}`:T;if(oM)Object.hasOwn(_h,rl)&&nd(a,$r.value,b,$r.name,0,sg(rl,yy));else if(_h[rl]){let iM=$r.value;sg(rl,yy)?H0(i,b,$r.name,"unsafe:blocked"):H0(i,b,$r.name,iM)}}let Nn={kind:1,index:b,children:[]};t.push(Nn),f=lD(Nn.children,e,n,r,o,i,s,a,h,b,d,u+1)|f,B0(s,b,u)}break;case Node.TEXT_NODE:let B=h.textContent||"",z=B.match(td);Gf(i,null,z?"":B,c,b),B0(s,b,u),z&&(f=nd(a,B,b,null,0,null)|f),t.push({kind:0,index:b});break;case Node.COMMENT_NODE:let De=IP.exec(h.textContent||"");if(De){let ft=parseInt(De[1],10),Nn=d[ft];Gf(i,eD,"",c,b),aD(t,e,r,o,c,Nn,b),BP(s,b,u)}break}h=yg(h)}return f}function B0(t,e,n){n===0&&t.push(e)}function BP(t,e,n){n===0&&(t.push(~e),t.push(e))}function HP(t,e,n){t.push(sD(e.mainBinding),2,-1-e.mainBinding,n<<2|2)}function $P(t,e,n){t.push(e,1,n<<2|3)}function Gf(t,e,n,r,o){e!==null&&t.push(e),t.push(n,o,Hk(0,r,o))}function H0(t,e,n,r){t.push(e<<1|1,n,r)}function sg(t,e){let n;if(e){let[r,o]=cx(e,!1);n=Es(o,t,r)}else n=Es("*",t);switch(n){case ae.HTML:return Vg;case ae.STYLE:return jg;case ae.SCRIPT:return Bg;case ae.URL:return ud;case ae.RESOURCE_URL:return pd;case ae.ATTRIBUTE_NO_BINDING:return Hg;default:return null}}var $0=0,UP=/\[(�.+?�?)\]/,zP=/\[(�.+?�?)\]|(�\/?\*\d+:\d+�)/g,GP=/({\s*)(VAR_(PLURAL|SELECT)(_\d+)?)(\s*,)/g,WP=/{([A-Z0-9_]+)}/g,qP=/�I18N_EXP_(ICU(_\d+)?)�/g,YP=/\/\*/,ZP=/\d+\:(\d+)/;function QP(t,e={}){let n=t;if(UP.test(t)){let r={},o=[$0];n=n.replace(zP,(i,s,a)=>{let l=s||a,c=r[l]||[];if(c.length||(l.split("|").forEach(x=>{let T=x.match(ZP),B=T?parseInt(T[1],10):$0,z=YP.test(x);c.push([B,z,x])}),r[l]=c),!c.length)throw new Error(`i18n postprocess: unmatched placeholder - ${l}`);let d=o[o.length-1],u=0;for(let x=0;x<c.length;x++)if(c[x][0]===d){u=x;break}let[f,h,b]=c[u];return h?o.pop():d!==f&&o.push(f),c.splice(u,1),b})}return Object.keys(e).length&&(n=n.replace(GP,(r,o,i,s,a,l)=>Object.hasOwn(e,i)?`${o}${e[i]}${l}`:r),n=n.replace(WP,(r,o)=>Object.hasOwn(e,o)?e[o]:r),n=n.replace(qP,(r,o)=>{if(Object.hasOwn(e,o)){let i=e[o];if(!i.length)throw new Error(`i18n postprocess: unmatched ICU - ${r} with key: ${o}`);return i.shift()}return r})),n}function Vm(t,e,n=-1){let r=J(),o=C(),i=$+t,s=Ke(r.consts,e),a=ei();if(r.firstCreatePass&&OP(r,a===null?0:a.index,o,i,s,n),r.type===2){let f=o[je];f[W]|=32}else o[W]|=32;let l=r.data[i],c=a===o[Pe]?null:a,d=jx(r,c,o),u=a&&a.type&8?o[a.index]:null;qk(o,i,a,n),DP(o,l.create,d,u),gf(!0)}function jm(){gf(!1)}function cD(t,e,n){Vm(t,e,n),jm()}function dD(t,e){let n=J(),r=Ke(n.consts,e);RP(n,t+$,r)}function Bm(t){let e=C();return xP(ke(e,dt(),t)),Bm}function uD(t){_P(J(),C(),t+$)}function pD(t,e={}){return QP(t,e)}function M(t,e,n){let r=C(),o=J(),i=X();return $m(o,r,r[ee],i,t,e,n),M}function Hm(t,e){let n=X(),r=C(),o=J(),i=Ql(o.data),s=Kx(i,n,r);return $m(o,r,s,n,t,e),Hm}function pe(t,e,n){let r=C(),o=J(),i=X();return(i.type&3||n)&&S_(i,o,r,n,r[ee],t,e,li(i,r,e)),pe}function $m(t,e,n,r,o,i,s){let a=!0,l=null;if((r.type&3||s)&&(l??=li(r,e,i),S_(r,t,e,s,n,o,i,l)&&(a=!1)),a){let c=r.outputs?.[o],d=r.hostDirectiveOutputs?.[o];if(d&&d.length)for(let u=0;u<d.length;u+=2){let f=d[u],h=d[u+1];l??=li(r,e,i),Hc(r,e,f,h,o,l)}if(c&&c.length)for(let u of c)l??=li(r,e,i),Hc(r,e,u,o,o,l)}}function y(t=1){return Mb(t)}function KP(t,e){let n=null,r=mN(t);for(let o=0;o<e.length;o++){let i=e[o];if(i==="*"){n=o;continue}if(r===null?vx(t,i,!0):bN(r,i))return o}return n}function fD(t){let e=C()[je][Pe];if(!e.projection){let n=t?t.length:1,r=e.projection=ys(n,null),o=r.slice(),i=e.child;for(;i!==null;){if(i.type!==128){let s=t?KP(i,t):0;s!==null&&(o[s]?o[s].projectionNext=i:r[s]=i,o[s]=i)}i=i.next}}}function hD(t,e=0,n,r,o,i){let s=C(),a=J(),l=r?t+1:null;l!==null&&Do(s,a,l,r,o,i,null,n);let c=kr(a,$+t,16,null,n||null);c.projection===null&&(c.projection=e),Yl();let u=!s[vr]||of();s[je][Pe].projection[c.projection]===null&&l!==null?JP(s,a,l):u&&!ld(c)&&ek(a,s,c)}function JP(t,e,n){let r=$+n,o=e.data[r],i=t[r],s=jc(i,o.tView.ssrId),a=Jn(t,o,void 0,{dehydratedView:s});Dn(i,a,0,Mr(o,s))}function Um(t,e,n,r){return B_(t,e,n,r),Um}function zm(t,e,n){return j_(t,e,n),zm}function gD(t){let e=C(),n=J(),r=Kl();Is(r+1);let o=mm(n,r);if(t.dirty&&mb(e)===((o.metadata.flags&2)===2)){if(o.matches===null)t.reset([]);else{let i=$_(e,r);t.reset(i,DC),t.notifyOnChanges()}return!0}return!1}function mD(){return gm(C(),Kl())}function Gm(t,e,n,r,o){return z_(e,B_(t,n,r,o)),Gm}function Xn(t,e,n,r){return z_(t,j_(e,n,r)),Xn}function Pr(t=1){Is(Kl()+t)}function vD(t){let e=pf();return _r(e,$+t)}function hc(t,e){return t<<17|e<<2}function Mo(t){return t>>17&32767}function XP(t){return(t&2)==2}function eR(t,e){return t&131071|e<<17}function ag(t){return t|2}function yi(t){return(t&131068)>>2}function Wf(t,e){return t&-131069|e<<2}function tR(t){return(t&1)===1}function lg(t){return t|1}function nR(t,e,n,r,o,i){let s=i?e.classBindings:e.styleBindings,a=Mo(s),l=yi(s);t[r]=n;let c=!1,d;if(Array.isArray(n)){let u=n;d=u[1],(d===null||Zo(u,d)>0)&&(c=!0)}else d=n;if(o)if(l!==0){let f=Mo(t[a+1]);t[r+1]=hc(f,a),f!==0&&(t[f+1]=Wf(t[f+1],r)),t[a+1]=eR(t[a+1],r)}else t[r+1]=hc(a,0),a!==0&&(t[a+1]=Wf(t[a+1],r)),a=r;else t[r+1]=hc(l,0),a===0?a=r:t[l+1]=Wf(t[l+1],r),l=r;c&&(t[r+1]=ag(t[r+1])),U0(t,d,r,!0),U0(t,d,r,!1),rR(e,d,t,r,i),s=hc(a,l),i?e.classBindings=s:e.styleBindings=s}function rR(t,e,n,r,o){let i=o?t.residualClasses:t.residualStyles;i!=null&&typeof e=="string"&&Zo(i,e)>=0&&(n[r+1]=lg(n[r+1]))}function U0(t,e,n,r){let o=t[n+1],i=e===null,s=r?Mo(o):yi(o),a=!1;for(;s!==0&&(a===!1||i);){let l=t[s],c=t[s+1];oR(l,e)&&(a=!0,t[s+1]=r?lg(c):ag(c)),s=r?Mo(c):yi(c)}a&&(t[n+1]=r?ag(o):lg(o))}function oR(t,e){return t===null||e==null||(Array.isArray(t)?t[1]:t)===e?!0:Array.isArray(t)&&typeof e=="string"?Zo(t,e)>=0:!1}var Je={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function yD(t){return t.substring(Je.key,Je.keyEnd)}function iR(t){return t.substring(Je.value,Je.valueEnd)}function sR(t){return xD(t),bD(t,bi(t,0,Je.textEnd))}function bD(t,e){let n=Je.textEnd;return n===e?-1:(e=Je.keyEnd=lR(t,Je.key=e,n),bi(t,e,n))}function aR(t){return xD(t),CD(t,bi(t,0,Je.textEnd))}function CD(t,e){let n=Je.textEnd,r=Je.key=bi(t,e,n);return n===r?-1:(r=Je.keyEnd=cR(t,r,n),r=z0(t,r,n,58),r=Je.value=bi(t,r,n),r=Je.valueEnd=dR(t,r,n),z0(t,r,n,59))}function xD(t){Je.key=0,Je.keyEnd=0,Je.value=0,Je.valueEnd=0,Je.textEnd=t.length}function bi(t,e,n){for(;e<n&&t.charCodeAt(e)<=32;)e++;return e}function lR(t,e,n){for(;e<n&&t.charCodeAt(e)>32;)e++;return e}function cR(t,e,n){let r;for(;e<n&&((r=t.charCodeAt(e))===45||r===95||(r&-33)>=65&&(r&-33)<=90||r>=48&&r<=57);)e++;return e}function z0(t,e,n,r){return e=bi(t,e,n),e<n&&e++,e}function dR(t,e,n){let r=-1,o=-1,i=-1,s=e,a=s;for(;s<n;){let l=t.charCodeAt(s++);if(l===59)return a;l===34||l===39?a=s=G0(t,l,s,n):e===s-4&&i===85&&o===82&&r===76&&l===40?a=s=G0(t,41,s,n):l>32&&(a=s),i=o,o=r,r=l&-33}return a}function G0(t,e,n,r){let o=-1,i=n;for(;i<r;){let s=t.charCodeAt(i++);if(s==e&&o!==92)return i;s==92&&o===92?o=0:o=s}throw new Error}function Tt(t,e,n){return DD(t,e,n,!1),Tt}function R(t,e){return DD(t,e,null,!0),R}function _D(t){ED(ID,uR,t,!1)}function uR(t,e){for(let n=aR(e);n>=0;n=CD(e,n))ID(t,yD(e),iR(e))}function wD(t){ED(yR,pR,t,!0)}function pR(t,e){for(let n=sR(e);n>=0;n=bD(e,n))bs(t,yD(e),!0)}function DD(t,e,n,r){let o=C(),i=J(),s=yn(2);if(i.firstUpdatePass&&MD(i,t,s,r),e!==me&&ke(o,s,e)){let a=i.data[He()];TD(i,a,o,o[ee],t,o[s+1]=CR(e,n),r,s)}}function ED(t,e,n,r){let o=J(),i=yn(2);o.firstUpdatePass&&MD(o,null,i,r);let s=C();if(n!==me&&ke(s,i,n)){let a=o.data[He()];if(ND(a,r)&&!SD(o,i)){let l=r?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(n=kl(l,n||"")),rg(o,a,s,n,r)}else bR(o,a,s,s[ee],s[i+1],s[i+1]=vR(t,e,n),r,i)}}function SD(t,e){return e>=t.expandoStartIndex}function MD(t,e,n,r){let o=t.data;if(o[n+1]===null){let i=o[He()],s=SD(t,n);ND(i,r)&&e===null&&!s&&(e=!1),e=fR(o,i,e,r),nR(o,i,e,n,s,r)}}function fR(t,e,n,r){let o=Ql(t),i=r?e.residualClasses:e.residualStyles;if(o===null)(r?e.classBindings:e.styleBindings)===0&&(n=qf(null,t,e,n,r),n=ca(n,e.attrs,r),i=null);else{let s=e.directiveStylingLast;if(s===-1||t[s]!==o)if(n=qf(o,t,e,n,r),i===null){let l=hR(t,e,r);l!==void 0&&Array.isArray(l)&&(l=qf(null,t,e,l[1],r),l=ca(l,e.attrs,r),gR(t,e,r,l))}else i=mR(t,e,r)}return i!==void 0&&(r?e.residualClasses=i:e.residualStyles=i),n}function hR(t,e,n){let r=n?e.classBindings:e.styleBindings;if(yi(r)!==0)return t[Mo(r)]}function gR(t,e,n,r){let o=n?e.classBindings:e.styleBindings;t[Mo(o)]=r}function mR(t,e,n){let r,o=e.directiveEnd;for(let i=1+e.directiveStylingLast;i<o;i++){let s=t[i].hostAttrs;r=ca(r,s,n)}return ca(r,e.attrs,n)}function qf(t,e,n,r,o){let i=null,s=n.directiveEnd,a=n.directiveStylingLast;for(a===-1?a=n.directiveStart:a++;a<s&&(i=e[a],r=ca(r,i.hostAttrs,o),i!==t);)a++;return t!==null&&(n.directiveStylingLast=a),r}function ca(t,e,n){let r=n?1:2,o=-1;if(e!==null)for(let i=0;i<e.length;i++){let s=e[i];typeof s=="number"?o=s:o===r&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),bs(t,s,n?!0:e[++i]))}return t===void 0?null:t}function vR(t,e,n){if(n==null||n==="")return he;let r=[],o=rt(n);if(Array.isArray(o))for(let i=0;i<o.length;i++)t(r,o[i],!0);else if(o instanceof Set)for(let i of o)t(r,i,!0);else if(typeof o=="object")for(let i in o)Object.hasOwn(o,i)&&t(r,i,o[i]);else typeof o=="string"&&e(r,o);return r}function ID(t,e,n){bs(t,e,rt(n))}function yR(t,e,n){let r=String(e);r!==""&&!r.includes(" ")&&bs(t,r,n)}function bR(t,e,n,r,o,i,s,a){o===me&&(o=he);let l=0,c=0,d=0<o.length?o[0]:null,u=0<i.length?i[0]:null;for(;d!==null||u!==null;){let f=l<o.length?o[l+1]:void 0,h=c<i.length?i[c+1]:void 0,b=null,x;d===u?(l+=2,c+=2,f!==h&&(b=u,x=h)):u===null||d!==null&&d<u?(l+=2,b=d):(c+=2,b=u,x=h),b!==null&&TD(t,e,n,r,b,x,s,a),d=l<o.length?o[l]:null,u=c<i.length?i[c]:null}}function TD(t,e,n,r,o,i,s,a){if(!(e.type&3))return;let l=t.data,c=l[a+1],d=tR(c)?W0(l,e,n,o,yi(c),s):void 0;if(!rd(d)){rd(i)||XP(c)&&(i=W0(l,null,n,o,a,s));let u=lo(He(),n);nk(r,s,u,o,i)}}function W0(t,e,n,r,o,i){let s=e===null,a;for(;o>0;){let l=t[o],c=Array.isArray(l),d=c?l[1]:l,u=d===null,f=n[o+1];f===me&&(f=u?he:void 0);let h=u?jl(f,r):d===r?f:void 0;if(c&&!rd(h)&&(h=jl(l,r)),rd(h)&&(a=h,s))return a;let b=t[o+1];o=s?Mo(b):yi(b)}if(e!==null){let l=i?e.residualClasses:e.residualStyles;l!=null&&(a=jl(l,r))}return a}function rd(t){return t!==void 0}function CR(t,e){return t==null||t===""||(typeof e=="string"?t=rt(t)+e:typeof t=="object"&&(t=fs(rt(t)))),t}function ND(t,e){return(t.flags&(e?8:16))!==0}function g(t,e=""){let n=C(),r=J(),o=t+$,i=r.firstCreatePass?kr(r,o,1,e,null):r.data[o],s=xR(r,n,i,e);n[o]=s,Ts()&&yd(r,n,s,i),en(i,!1)}var xR=(t,e,n,r)=>(ti(!0),ox(e[ee],r));function kD(t,e){let n=!1,r=vn();for(let i=1;i<e.length;i+=2)n=ke(t,r++,e[i])||n;if(hf(r),!n)return me;let o=e[0];for(let i=1;i<e.length;i+=2)o+=ne(e[i])+(i+1!==e.length?e[i+1]:"");return o}function AD(t,e,n,r=""){return ke(t,dt(),n)?e+ne(n)+r:me}function OD(t,e,n,r,o,i=""){let s=vn(),a=wo(t,s,n,o);return yn(2),a?e+ne(n)+r+ne(o)+i:me}function PD(t,e,n,r,o,i,s,a=""){let l=vn(),c=kd(t,l,n,o,s);return yn(3),c?e+ne(n)+r+ne(o)+i+ne(s)+a:me}function RD(t,e,n,r,o,i,s,a,l,c=""){let d=vn(),u=zt(t,d,n,o,s,l);return yn(4),u?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c:me}function FD(t,e,n,r,o,i,s,a,l,c,d,u=""){let f=vn(),h=zt(t,f,n,o,s,l);return h=ke(t,f+4,d)||h,yn(5),h?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u:me}function LD(t,e,n,r,o,i,s,a,l,c,d,u,f,h=""){let b=vn(),x=zt(t,b,n,o,s,l);return x=wo(t,b+4,d,f)||x,yn(6),x?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h:me}function VD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x=""){let T=vn(),B=zt(t,T,n,o,s,l);return B=kd(t,T+4,d,f,b)||B,yn(7),B?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h+ne(b)+x:me}function jD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x,T,B=""){let z=vn(),De=zt(t,z,n,o,s,l);return De=zt(t,z+4,d,f,b,T)||De,yn(8),De?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h+ne(b)+x+ne(T)+B:me}function F(t){return K("",t),F}function K(t,e,n){let r=C(),o=AD(r,t,e,n);return o!==me&&er(r,He(),o),K}function Lt(t,e,n,r,o){let i=C(),s=OD(i,t,e,n,r,o);return s!==me&&er(i,He(),s),Lt}function Wm(t,e,n,r,o,i,s){let a=C(),l=PD(a,t,e,n,r,o,i,s);return l!==me&&er(a,He(),l),Wm}function Fi(t,e,n,r,o,i,s,a,l){let c=C(),d=RD(c,t,e,n,r,o,i,s,a,l);return d!==me&&er(c,He(),d),Fi}function qm(t,e,n,r,o,i,s,a,l,c,d){let u=C(),f=FD(u,t,e,n,r,o,i,s,a,l,c,d);return f!==me&&er(u,He(),f),qm}function Ym(t,e,n,r,o,i,s,a,l,c,d,u,f){let h=C(),b=LD(h,t,e,n,r,o,i,s,a,l,c,d,u,f);return b!==me&&er(h,He(),b),Ym}function Zm(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b){let x=C(),T=VD(x,t,e,n,r,o,i,s,a,l,c,d,u,f,h,b);return T!==me&&er(x,He(),T),Zm}function Qm(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x,T){let B=C(),z=jD(B,t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x,T);return z!==me&&er(B,He(),z),Qm}function Km(t){let e=C(),n=kD(e,t);return n!==me&&er(e,He(),n),Km}function er(t,e,n){let r=lo(e,t);ix(t[ee],r,n)}function Jm(t,e,n){rc(e)&&(e=e());let r=C(),o=dt();if(ke(r,o,e)){let i=J(),s=Rt();tm(s,r,t,e,r[ee],n)}return Jm}function BD(t,e){let n=rc(t);return n&&t.set(e),n}function Xm(t,e){let n=C(),r=J(),o=X();return $m(r,n,n[ee],o,t,e),Xm}var HD={};function Sa(t){ot("NgLet");let e=J(),n=C(),r=t+$,o=kr(e,r,128,null,null);return en(o,!1),Ss(e,n,r,HD),Sa}function Ud(t){let e=J(),n=C(),r=He();return Ss(e,n,r,t),t}function zd(t){let e=pf(),n=_r(e,$+t);if(n===HD)throw new L(314,!1);return n}function $D(t,e){let n=J(),r=C(),o=r[ee],i="data-ng-source-location";for(let[s,a,l,c]of e){let d=co(n,s+$),u=lo(s+$,r);if(!u.hasAttribute(i)){let f=`${t}@o:${a},l:${l},c:${c}`;o.setAttribute(u,i,f)}}}function UD(t){return ke(C(),dt(),t)?ne(t):me}function zD(t,e,n=""){return AD(C(),t,e,n)}function GD(t,e,n,r,o=""){return OD(C(),t,e,n,r,o)}function WD(t,e,n,r,o,i,s=""){return PD(C(),t,e,n,r,o,i,s)}function qD(t,e,n,r,o,i,s,a,l=""){return RD(C(),t,e,n,r,o,i,s,a,l)}function YD(t,e,n,r,o,i,s,a,l,c,d=""){return FD(C(),t,e,n,r,o,i,s,a,l,c,d)}function ZD(t,e,n,r,o,i,s,a,l,c,d,u,f=""){return LD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f)}function QD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b=""){return VD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f,h,b)}function KD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x,T=""){return jD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f,h,b,x,T)}function JD(t){return kD(C(),t)}function XD(t,e,n){let r=lt()+t,o=C();return o[r]===me?on(o,r,e(n,o)):Ii(o,r)}function eE(){}function q0(t,e,n){let r=J();r.firstCreatePass&&tE(e,r.data,r.blueprint,Xt(t),n)}function tE(t,e,n,r,o){if(t=fe(t),Array.isArray(t))for(let i=0;i<t.length;i++)tE(t[i],e,n,r,o);else{let i=J(),s=C(),a=X(),l=Xr(t)?t:fe(t.provide),c=Wp(t),d=a.providerIndexes&1048575,u=a.directiveStart,f=a.providerIndexes>>20;if(Xr(t)||!t.multi){let h=new vo(c,o,U,null),b=Zf(l,e,o?d:d+f,u);b===-1?(eh(Ic(a,s),i,l),Yf(i,t,e.length),e.push(l),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(h),s.push(h)):(n[b]=h,s[b]=h)}else{let h=Zf(l,e,d+f,u),b=Zf(l,e,d,d+f),x=h>=0&&n[h],T=b>=0&&n[b];if(o&&!T||!o&&!x){eh(Ic(a,s),i,l);let B=DR(o?wR:_R,n.length,o,r,c,t);!o&&T&&(n[b].providerFactory=B),Yf(i,t,e.length,0),e.push(l),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(B),s.push(B)}else{let B=nE(n[o?b:h],c,!o&&r);Yf(i,t,h>-1?h:b,B)}!o&&r&&T&&n[b].componentProviders++}}}function Yf(t,e,n,r){let o=Xr(e),i=fb(e);if(o||i){let l=(i?fe(e.useClass):e).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!o&&e.multi){let d=c.indexOf(n);d===-1?c.push(n,[r,l]):c[d+1].push(r,l)}else c.push(n,l)}}}function nE(t,e,n){return n&&t.componentProviders++,t.multi.push(e)-1}function Zf(t,e,n,r){for(let o=n;o<r;o++)if(e[o]===t)return o;return-1}function _R(t,e,n,r,o){return cg(this.multi,[])}function wR(t,e,n,r,o){let i=this.multi,s;if(this.providerFactory){let a=this.providerFactory.componentProviders,l=Ys(r,r[I],this.providerFactory.index,o);s=l.slice(0,a),cg(i,s);for(let c=a;c<l.length;c++)s.push(l[c])}else s=[],cg(i,s);return s}function cg(t,e){for(let n=0;n<t.length;n++){let r=t[n];e.push(r())}return e}function DR(t,e,n,r,o,i){let s=new vo(t,n,U,null);return s.multi=[],s.index=e,s.componentProviders=0,nE(s,o,r&&!n),s}function Ee(t,e){return n=>{n.providersResolver=(r,o)=>q0(r,o?o(t):t,!1),e&&(n.viewProvidersResolver=(r,o)=>q0(r,o?o(e):e,!0))}}function rE(t){return e=>{t.length<1||(e.getExternalStyles=n=>t.map(o=>o+"?ngcomp"+(n?"="+encodeURIComponent(n):"")+"&e="+e.encapsulation))}}function oE(t,e,n){let r=t.\u0275cmp;r.directiveDefs=Wc(e,q_),r.pipeDefs=Wc(n,Vn)}function iE(t,e){return Yn(()=>{let n=Rl(t);n.declarations=gc(e.declarations||he),n.imports=gc(e.imports||he),n.exports=gc(e.exports||he),e.bootstrap&&(n.bootstrap=gc(e.bootstrap)),hi.registerNgModule(t,e)})}function gc(t){if(typeof t=="function")return t;let e=Jt(t);return e.some(Al)?()=>e.map(fe).map(Y0):e.map(Y0)}function Y0(t){return w_(t)?t.ngModule:t}var ER=()=>null,sE=()=>{},Z0=!1,aE=new P("");function lE(t){t.requested&&t.activated&&sE(t.injector,t.document)}function cE(){if(Z0||(Z0=!0,jT(),ot("NgIncrementalHydration"),ER=()=>new uh,sE=(t,e)=>{let n=GT(t),r=zk(e,e.body);rP(t,n,r),LT(e,t)}),typeof ngServerMode>"u"||!ngServerMode){let e=C()[se].get(aE,null,{optional:!0});e!==null&&!e.activated&&(e.activated=!0,lE(e))}}function dE(t,e){let n=lt()+t,r=C();return r[n]===me?on(r,n,e()):Ii(r,n)}function uE(t,e,n){return CE(C(),lt(),t,e,n)}function pE(t,e,n,r){return xE(C(),lt(),t,e,n,r)}function fE(t,e,n,r,o){return _E(C(),lt(),t,e,n,r,o)}function hE(t,e,n,r,o,i,s){return wE(C(),lt(),t,e,n,r,o,i)}function gE(t,e,n,r,o,i,s){let a=lt()+t,l=C(),c=zt(l,a,n,r,o,i);return ke(l,a+4,s)||c?on(l,a+5,e(n,r,o,i,s)):Ii(l,a+5)}function mE(t,e,n,r,o,i,s,a){let l=lt()+t,c=C(),d=zt(c,l,n,r,o,i);return wo(c,l+4,s,a)||d?on(c,l+6,e(n,r,o,i,s,a)):Ii(c,l+6)}function vE(t,e,n,r,o,i,s,a,l){let c=lt()+t,d=C(),u=zt(d,c,n,r,o,i);return kd(d,c+4,s,a,l)||u?on(d,c+7,e(n,r,o,i,s,a,l)):Ii(d,c+7)}function yE(t,e,n,r,o,i,s,a,l,c){let d=lt()+t,u=C(),f=zt(u,d,n,r,o,i);return zt(u,d+4,s,a,l,c)||f?on(u,d+8,e(n,r,o,i,s,a,l,c)):Ii(u,d+8)}function bE(t,e,n){return DE(C(),lt(),t,e,n)}function Ma(t,e){let n=t[e];return n===me?void 0:n}function CE(t,e,n,r,o,i){let s=e+n;return ke(t,s,o)?on(t,s+1,i?r.call(i,o):r(o)):Ma(t,s+1)}function xE(t,e,n,r,o,i,s){let a=e+n;return wo(t,a,o,i)?on(t,a+2,s?r.call(s,o,i):r(o,i)):Ma(t,a+2)}function _E(t,e,n,r,o,i,s,a){let l=e+n;return kd(t,l,o,i,s)?on(t,l+3,a?r.call(a,o,i,s):r(o,i,s)):Ma(t,l+3)}function wE(t,e,n,r,o,i,s,a,l){let c=e+n;return zt(t,c,o,i,s,a)?on(t,c+4,l?r.call(l,o,i,s,a):r(o,i,s,a)):Ma(t,c+4)}function DE(t,e,n,r,o,i){let s=e+n,a=!1;for(let l=0;l<o.length;l++)ke(t,s++,o[l])&&(a=!0);return a?on(t,s,r.apply(i,o)):Ma(t,s)}function EE(t,e){let n=J(),r,o=t+$;n.firstCreatePass?(r=SR(e,n.pipeRegistry),n.data[o]=r,r.onDestroy&&(n.destroyHooks??=[]).push(o,r.onDestroy)):r=n.data[o];let i=r.factory||(r.factory=pr(r.type,!0)),s,a=gt(U);try{let l=Mc(!1),c=i();return Mc(l),Ss(n,C(),o,c),c}finally{gt(a)}}function SR(t,e){if(e)for(let n=e.length-1;n>=0;n--){let r=e[n];if(t===r.name)return r}}function SE(t,e,n){let r=t+$,o=C(),i=_r(o,r);return Ia(o,r)?CE(o,lt(),e,i.transform,n,i):i.transform(n)}function ME(t,e,n,r){let o=t+$,i=C(),s=_r(i,o);return Ia(i,o)?xE(i,lt(),e,s.transform,n,r,s):s.transform(n,r)}function IE(t,e,n,r,o){let i=t+$,s=C(),a=_r(s,i);return Ia(s,i)?_E(s,lt(),e,a.transform,n,r,o,a):a.transform(n,r,o)}function TE(t,e,n,r,o,i){let s=t+$,a=C(),l=_r(a,s);return Ia(a,s)?wE(a,lt(),e,l.transform,n,r,o,i,l):l.transform(n,r,o,i)}function NE(t,e,n){let r=t+$,o=C(),i=_r(o,r);return Ia(o,r)?DE(o,lt(),e,i.transform,n,i):i.transform.apply(i,n)}function Ia(t,e){return t[I].data[e].pure}function kE(t,e){return Md(t,e)}function AE(t,e){return()=>{try{return hi.getComponentDependencies(t,e).dependencies}catch(n){throw console.error(`Computing dependencies in local compilation mode for the component "${t.name}" failed with the exception:`,n),n}}}function Xe(t,e){let n=We(t);n!==null&&(n.debugInfo=e)}function OE(t,e,n){let r=`./@ng/component?c=${t}&t=${encodeURIComponent(e)}`;return new URL(r,n).href}function PE(t,e,n,r,o=null,i=null){let s=We(t);e.apply(null,[t,n,...r]);let{newDef:a,oldDef:l}=MR(s,We(t));if(t[hn]=a,l.tView){let c=fT().values();for(let d of c)xr(d)&&d[Se]===null&&_c(o,i,a,l,d)}}function MR(t,e){let n={...t};return{newDef:Object.assign(t,e,{directiveDefs:n.directiveDefs,pipeDefs:n.pipeDefs,setInput:n.setInput,type:n.type}),oldDef:n}}function _c(t,e,n,r,o){let i=o[I];if(i===r.tView){TR(t,e,n,r,o);return}for(let s=$;s<i.bindingStartIndex;s++){let a=o[s];if(qe(a)){Qe(a[tt])&&_c(t,e,n,r,a[tt]);for(let l=ce;l<a.length;l++)_c(t,e,n,r,a[l])}else Qe(a)&&_c(t,e,n,r,a)}}function IR(t,e){t.componentReplaced?.(e.id)}function TR(t,e,n,r,o){let i=o[be],s=o[tt],a=o[Se],l=o[Pe],c=o[se].get(we,null),d=()=>{if(r.encapsulation===nt.ShadowDom||r.encapsulation===nt.ExperimentalIsolatedShadowDom){let b=s.cloneNode(!1);s.replaceWith(b),s=b}let u=Wx(n),f=ba(a,u,i,em(n),s,l,null,null,null,null,null);NR(a,o,f,l.index),ya(o[I],o),ra(o);let h=o[Dt].rendererFactory;IR(h,r),f[ee]=h.createRenderer(s,n),Fx(o[I],o),kR(l),Sd(u,f,i),f[W]&=-1025,o_(u,f,u.template,i)};c===null?Q0(t,e,d):c.run(()=>Q0(t,e,d))}function Q0(t,e,n){try{n()}catch(r){let o=r;if(e!==null&&o.message){let i=o.message+(o.stack?`
`+o.stack:"");t?.hot?.send?.("angular:invalidate",{id:e,message:i,error:!0})}throw r}}function NR(t,e,n,r){for(let o=$;o<t[I].bindingStartIndex;o++){let i=t[o];if((Qe(i)||qe(i))&&i[at]===e){i[at]=n;break}}t[yr]===e&&(t[yr]=n),t[_s]===e&&(t[_s]=n),n[at]=e[at],e[at]=null,t[r]=n}function kR(t){if(t.projection!==null){for(let e of t.projection)iC(e)&&(e.projectionNext=null,e.flags&=-3);t.projection=null}}var zn={\u0275\u0275animateEnter:Us,\u0275\u0275animateEnterListener:zs,\u0275\u0275animateLeave:Gs,\u0275\u0275animateLeaveListener:Kc,\u0275\u0275attribute:A,\u0275\u0275defineComponent:ue,\u0275\u0275defineDirective:oe,\u0275\u0275defineInjectable:G,\u0275\u0275defineInjector:$t,\u0275\u0275defineNgModule:En,\u0275\u0275defineService:Te,\u0275\u0275definePipe:wm,\u0275\u0275directiveInject:U,\u0275\u0275getInheritedFactory:ie,\u0275\u0275inject:Q,\u0275\u0275injectAttribute:id,\u0275\u0275invalidFactory:I_,\u0275\u0275invalidFactoryDep:Vl,\u0275\u0275templateRefExtractor:kE,\u0275\u0275resetView:S,\u0275\u0275HostDirectivesFeature:ew,\u0275\u0275NgOnChangesFeature:Gt,\u0275\u0275ControlFeature:ki,\u0275\u0275ProvidersFeature:Ee,\u0275\u0275InheritDefinitionFeature:Z,\u0275\u0275ExternalStylesFeature:rE,\u0275\u0275nextContext:y,\u0275\u0275namespaceHTML:Hn,\u0275\u0275namespaceMathML:yf,\u0275\u0275namespaceSVG:Ut,\u0275\u0275enableBindings:af,\u0275\u0275disableBindings:lf,\u0275\u0275elementStart:m,\u0275\u0275elementEnd:v,\u0275\u0275element:ve,\u0275\u0275foreignComponent:Zw,\u0275\u0275foreignContent:Kw,\u0275\u0275foreignContentFn:Jw,\u0275\u0275elementContainerStart:Hd,\u0275\u0275elementContainerEnd:Da,\u0275\u0275domElement:Ct,\u0275\u0275domElementStart:w,\u0275\u0275domElementEnd:D,\u0275\u0275domElementContainer:Fm,\u0275\u0275domElementContainerStart:$d,\u0275\u0275domElementContainerEnd:Rm,\u0275\u0275domTemplate:Em,\u0275\u0275domListener:pe,\u0275\u0275elementContainer:Ea,\u0275\u0275pureFunction0:dE,\u0275\u0275pureFunction1:uE,\u0275\u0275pureFunction2:pE,\u0275\u0275pureFunction3:fE,\u0275\u0275pureFunction4:hE,\u0275\u0275pureFunction5:gE,\u0275\u0275pureFunction6:mE,\u0275\u0275pureFunction7:vE,\u0275\u0275pureFunction8:yE,\u0275\u0275pureFunctionV:bE,\u0275\u0275getCurrentView:j,\u0275\u0275restoreView:E,\u0275\u0275listener:M,\u0275\u0275projection:hD,\u0275\u0275syntheticHostProperty:Lm,\u0275\u0275syntheticHostListener:Hm,\u0275\u0275pipeBind1:SE,\u0275\u0275pipeBind2:ME,\u0275\u0275pipeBind3:IE,\u0275\u0275pipeBind4:TE,\u0275\u0275pipeBindV:NE,\u0275\u0275projectionDef:fD,\u0275\u0275domProperty:Ao,\u0275\u0275ariaProperty:Pm,\u0275\u0275property:re,\u0275\u0275control:ze,\u0275\u0275controlCreate:Ue,\u0275\u0275pipe:EE,\u0275\u0275queryRefresh:gD,\u0275\u0275queryAdvance:Pr,\u0275\u0275viewQuery:zm,\u0275\u0275viewQuerySignal:Xn,\u0275\u0275loadQuery:mD,\u0275\u0275contentQuery:Um,\u0275\u0275contentQuerySignal:Gm,\u0275\u0275reference:vD,\u0275\u0275invalid:eE,\u0275\u0275classMap:wD,\u0275\u0275styleMap:_D,\u0275\u0275styleProp:Tt,\u0275\u0275classProp:R,\u0275\u0275advance:p,\u0275\u0275template:xa,\u0275\u0275conditional:k,\u0275\u0275conditionalCreate:N,\u0275\u0275conditionalBranchCreate:Bd,\u0275\u0275boundaryCreate:Uw,\u0275\u0275boundaryUpdate:Gw,\u0275\u0275getBoundary:zw,\u0275\u0275defer:bw,\u0275\u0275deferWhen:Cw,\u0275\u0275deferOnIdle:Dw,\u0275\u0275deferOnImmediate:Mw,\u0275\u0275deferOnTimer:Nw,\u0275\u0275deferOnHover:Ow,\u0275\u0275deferOnInteraction:Fw,\u0275\u0275deferOnViewport:jw,\u0275\u0275deferPrefetchWhen:xw,\u0275\u0275deferPrefetchOnIdle:Ew,\u0275\u0275deferPrefetchOnImmediate:Iw,\u0275\u0275deferPrefetchOnTimer:kw,\u0275\u0275deferPrefetchOnHover:Pw,\u0275\u0275deferPrefetchOnInteraction:Lw,\u0275\u0275deferPrefetchOnViewport:Bw,\u0275\u0275deferHydrateWhen:_w,\u0275\u0275deferHydrateNever:ww,\u0275\u0275deferHydrateOnIdle:Sw,\u0275\u0275deferHydrateOnImmediate:Tw,\u0275\u0275deferHydrateOnTimer:Aw,\u0275\u0275deferHydrateOnHover:Rw,\u0275\u0275deferHydrateOnInteraction:Vw,\u0275\u0275deferHydrateOnViewport:Hw,\u0275\u0275deferEnableTimerScheduling:cw,\u0275\u0275enableIncrementalHydrationRuntime:cE,\u0275\u0275repeater:Y,\u0275\u0275repeaterCreate:q,\u0275\u0275repeaterTrackByIndex:ko,\u0275\u0275repeaterTrackByIdentity:Ri,\u0275\u0275componentInstance:$w,\u0275\u0275text:g,\u0275\u0275textInterpolate:F,\u0275\u0275textInterpolate1:K,\u0275\u0275textInterpolate2:Lt,\u0275\u0275textInterpolate3:Wm,\u0275\u0275textInterpolate4:Fi,\u0275\u0275textInterpolate5:qm,\u0275\u0275textInterpolate6:Ym,\u0275\u0275textInterpolate7:Zm,\u0275\u0275textInterpolate8:Qm,\u0275\u0275textInterpolateV:Km,\u0275\u0275i18n:cD,\u0275\u0275i18nAttributes:dD,\u0275\u0275i18nExp:Bm,\u0275\u0275i18nStart:Vm,\u0275\u0275i18nEnd:jm,\u0275\u0275i18nApply:uD,\u0275\u0275i18nPostprocess:pD,\u0275\u0275resolveWindow:Si,\u0275\u0275resolveDocument:fd,\u0275\u0275resolveBody:gx,\u0275\u0275setComponentScope:oE,\u0275\u0275setNgModuleScope:iE,\u0275\u0275registerNgModuleType:Dm,\u0275\u0275getComponentDepsFactory:AE,\u0275setClassDebugInfo:Xe,\u0275\u0275declareLet:Sa,\u0275\u0275storeLet:Ud,\u0275\u0275arrowFunction:XD,\u0275\u0275readContextLet:zd,\u0275\u0275attachSourceLocations:$D,\u0275\u0275interpolate:UD,\u0275\u0275interpolate1:zD,\u0275\u0275interpolate2:GD,\u0275\u0275interpolate3:WD,\u0275\u0275interpolate4:qD,\u0275\u0275interpolate5:YD,\u0275\u0275interpolate6:ZD,\u0275\u0275interpolate7:QD,\u0275\u0275interpolate8:KD,\u0275\u0275interpolateV:JD,\u0275\u0275sanitizeHtml:Vg,\u0275\u0275sanitizeStyle:jg,\u0275\u0275sanitizeResourceUrl:pd,\u0275\u0275sanitizeScript:Bg,\u0275\u0275validateAttribute:Hg,\u0275\u0275sanitizeUrl:ud,\u0275\u0275sanitizeUrlOrResourceUrl:px,\u0275\u0275trustConstantHtml:dx,\u0275\u0275trustConstantResourceUrl:ux,forwardRef:ye,resolveForwardRef:fe,\u0275\u0275twoWayProperty:Jm,\u0275\u0275twoWayBindingSet:BD,\u0275\u0275twoWayListener:Xm,\u0275\u0275replaceMetadata:PE,\u0275\u0275getReplaceMetadataURL:OE},js=null;function RE(t){js!==null&&(t.defaultEncapsulation!==js.defaultEncapsulation||t.preserveWhitespaces!==js.preserveWhitespaces)||(js=t)}function AR(){return js}var wc=[];function OR(t,e){wc.push({moduleType:t,ngModule:e})}var Qf=!1;function FE(){if(!Qf){Qf=!0;try{for(let t=wc.length-1;t>=0;t--){let{moduleType:e,ngModule:n}=wc[t];n.declarations&&n.declarations.every(LE)&&(wc.splice(t,1),PR(e,n))}}finally{Qf=!1}}}function LE(t){return Array.isArray(t)?t.every(LE):!!fe(t)}function VE(t,e={}){jE(t,e),e.id!==void 0&&Dm(t,e.id),OR(t,e)}function jE(t,e,n=!1){let r=Jt(e.declarations||he),o=null;Object.defineProperty(t,Pl,{configurable:!0,get:()=>(o===null&&(o=vt({usage:0,kind:"NgModule",type:t}).compileNgModule(zn,`ng:///${t.name}/\u0275mod.js`,{type:t,bootstrap:Jt(e.bootstrap||he).map(fe),declarations:r.map(fe),imports:Jt(e.imports||he).map(fe).map(K0),exports:Jt(e.exports||he).map(fe).map(K0),schemas:e.schemas?Jt(e.schemas):null,id:e.id||null}),o.schemas||(o.schemas=[])),o)});let i=null;Object.defineProperty(t,Bt,{get:()=>{if(i===null){let a=vt({usage:0,kind:"NgModule",type:t});i=a.compileFactory(zn,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,deps:ua(t),target:a.FactoryTarget.NgModule,typeArgumentCount:0})}return i},configurable:!1});let s=null;Object.defineProperty(t,as,{get:()=>{if(s===null){let a={name:t.name,type:t,providers:e.providers||he,imports:[(e.imports||he).map(fe),(e.exports||he).map(fe)]};s=vt({usage:0,kind:"NgModule",type:t}).compileInjector(zn,`ng:///${t.name}/\u0275inj.js`,a)}return s},configurable:!1})}function PR(t,e){let n=Jt(e.declarations||he),r=tv(t);n.forEach(o=>{if(o=fe(o),Object.hasOwn(o,hn)){let s=We(o);ev(s,r)}else!Object.hasOwn(o,gr)&&!Object.hasOwn(o,hs)&&(o.ngSelectorScope=t)})}function ev(t,e){t.directiveDefs=()=>Array.from(e.compilation.directives).map(n=>Object.hasOwn(n,hn)?We(n):Kt(n)).filter(n=>!!n),t.pipeDefs=()=>Array.from(e.compilation.pipes).map(n=>Vn(n)),t.schemas=e.schemas,t.tView=null}function tv(t){if(ho(t)){let e=hi.getNgModuleScope(t);return{schemas:Rl(t).schemas||null,...e}}else if(qo(t)){if((We(t)||Kt(t))!==null)return{schemas:null,compilation:{directives:new Set,pipes:new Set},exported:{directives:new Set([t]),pipes:new Set}};if(Vn(t)!==null)return{schemas:null,compilation:{directives:new Set,pipes:new Set},exported:{directives:new Set,pipes:new Set([t])}}}throw new Error(`${t.name} does not have a module def (\u0275mod property)`)}function K0(t){return w_(t)?t.ngModule:t}var Kf=0;function BE(t,e){let n=null;nO(t,e),$E(t,e),Object.defineProperty(t,hn,{get:()=>{if(n===null){let r=vt({usage:0,kind:"component",type:t});if(e.foreignImports!==void 0)throw new Error(`Foreign components are not supported in JIT mode. Component '${t.name}' cannot specify 'foreignImports'.`);if(J_(e)){let d=[`Component '${t.name}' is not resolved:`];throw e.templateUrl&&d.push(` - templateUrl: ${e.templateUrl}`),e.styleUrls&&e.styleUrls.length&&d.push(` - styleUrls: ${JSON.stringify(e.styleUrls)}`),e.styleUrl&&d.push(` - styleUrl: ${e.styleUrl}`),d.push("Did you run and wait for 'resolveComponentResources()'?"),new Error(d.join(`
`))}let o=AR(),i=e.preserveWhitespaces;i===void 0&&(o!==null&&o.preserveWhitespaces!==void 0?i=o.preserveWhitespaces:i=!1);let s=e.encapsulation;s===void 0&&(o!==null&&o.defaultEncapsulation!==void 0?s=o.defaultEncapsulation:s=nt.Emulated);let a=e.templateUrl||`ng:///${t.name}/template.html`,l=UE(t,e),c={...l,typeSourceSpan:r.createParseSourceSpan("Component",t.name,a),template:e.template||"",preserveWhitespaces:i,styles:typeof e.styles=="string"?[e.styles]:e.styles||he,animations:e.animations,declarations:[],changeDetection:e.changeDetection,encapsulation:s,viewProviders:e.viewProviders||null,hasDirectiveDependencies:!l.isStandalone||e.imports!=null&&e.imports.length>0};Kf++;try{if(c.usesInheritance&&zE(t),n=r.compileComponent(zn,a,c),c.isStandalone){let d=Jt(e.imports||he),{directiveDefs:u,pipeDefs:f}=RR(t,d);n.directiveDefs=u,n.pipeDefs=f,n.dependencies=()=>d.map(fe)}}finally{Kf--}if(Kf===0&&FE(),FR(t)){let d=tv(t.ngSelectorScope);ev(n,d)}if(e.schemas)if(c.isStandalone)n.schemas=e.schemas;else throw new Error(`The 'schemas' was specified for the ${Vp(t)} but is only valid on a component that is standalone.`);else c.isStandalone&&(n.schemas=[])}return n},set:r=>{n=r},configurable:!1})}function RR(t,e){return{directiveDefs:()=>Hs(t)?[...hi.getStandaloneComponentScope(t,e).compilation.directives].map(i=>We(i)||Kt(i)).filter(i=>i!==null):[],pipeDefs:()=>Hs(t)?[...hi.getStandaloneComponentScope(t,e).compilation.pipes].map(i=>Vn(i)).filter(i=>i!==null):[]}}function FR(t){return t.ngSelectorScope!==void 0}function nv(t,e){let n=null;$E(t,e||{}),Object.defineProperty(t,gr,{get:()=>{if(n===null){let r=HE(t,e||{});n=vt({usage:0,kind:"directive",type:t}).compileDirective(zn,r.sourceMapUrl,r.metadata)}return n},configurable:!1})}function HE(t,e){let n=t&&t.name,r=`ng:///${n}/\u0275dir.js`,o=vt({usage:0,kind:"directive",type:t}),i=UE(t,e);return i.typeSourceSpan=o.createParseSourceSpan("Directive",n,r),i.usesInheritance&&zE(t),{metadata:i,sourceMapUrl:r}}function $E(t,e){let n=null;Object.defineProperty(t,Bt,{get:()=>{if(n===null){let r=HE(t,e),o=vt({usage:0,kind:"directive",type:t});n=o.compileFactory(zn,`ng:///${t.name}/\u0275fac.js`,{name:r.metadata.name,type:r.metadata.type,typeArgumentCount:0,deps:ua(t),target:o.FactoryTarget.Directive})}return n},configurable:!1})}function LR(t){return Object.getPrototypeOf(t.prototype)===Object.prototype}function UE(t,e){let n=vg(),r=n.ownPropMetadata(t);return{name:t.name,legacyOptionalChaining:!1,type:t,selector:e.selector!==void 0?e.selector:null,host:e.host||jn,propMetadata:r,inputs:e.inputs||he,outputs:e.outputs||he,queries:J0(t,r,GE),lifecycle:{usesOnChanges:n.hasLifecycleHook(t,"ngOnChanges")},controlCreate:n.hasLifecycleHook(t,"\u0275ngControlCreate")?{passThroughInput:null}:null,typeSourceSpan:null,usesInheritance:!LR(t),exportAs:BR(e.exportAs),providers:e.providers||null,viewQueries:J0(t,r,WE),isStandalone:e.standalone===void 0?!0:!!e.standalone,hostDirectives:e.hostDirectives?.map(o=>typeof o=="function"?{directive:o}:o)||null}}function zE(t){let e=Object.prototype,n=Object.getPrototypeOf(t.prototype).constructor;for(;n&&n!==e;)!Object.hasOwn(n,gr)&&!Object.hasOwn(n,hn)&&$R(n)&&nv(n,null),n=Object.getPrototypeOf(n)}function VR(t){return typeof t=="string"?YE(t):fe(t)}function jR(t,e){return{propertyName:t,predicate:VR(e.selector),descendants:e.descendants,first:e.first,read:e.read?e.read:null,static:!!e.static,emitDistinctChangesOnly:!!e.emitDistinctChangesOnly,isSignal:!!e.isSignal}}function J0(t,e,n){let r=[],o=[];for(let i in e)if(Object.hasOwn(e,i)){let s=e[i];s.forEach(a=>{if(n(a)){if(!a.selector)throw new Error(`Can't construct a query for the property "${i}" of "${Vp(t)}" since the query selector wasn't defined.`);if(s.some(qE))throw new Error("Cannot combine @Input decorators with query decorators");let l=jR(i,a);l.isSignal?r.push(l):o.push(l)}})}return[...r,...o]}function BR(t){return t===void 0?null:YE(t)}function GE(t){let e=t.ngMetadataName;return e==="ContentChild"||e==="ContentChildren"}function WE(t){let e=t.ngMetadataName;return e==="ViewChild"||e==="ViewChildren"}function qE(t){return t.ngMetadataName==="Input"}function YE(t){return t.split(",").map(e=>e.trim())}var HR=["ngOnChanges","ngOnInit","ngOnDestroy","ngDoCheck","ngAfterViewInit","ngAfterViewChecked","ngAfterContentInit","ngAfterContentChecked"];function $R(t){let e=vg();if(HR.some(r=>e.hasLifecycleHook(t,r)))return!0;let n=e.propMetadata(t);for(let r in n){let o=n[r];for(let i=0;i<o.length;i++){let s=o[i],a=s.ngMetadataName;if(qE(s)||GE(s)||WE(s)||a==="Output"||a==="HostBinding"||a==="HostListener")return!0}}return!1}function ZE(t,e){let n=null,r=null;Object.defineProperty(t,Bt,{get:()=>{if(r===null){let o=X0(t,e),i=vt({usage:0,kind:"pipe",type:o.type});r=i.compileFactory(zn,`ng:///${o.name}/\u0275fac.js`,{name:o.name,type:o.type,typeArgumentCount:0,deps:ua(t),target:i.FactoryTarget.Pipe})}return r},configurable:!1}),Object.defineProperty(t,hs,{get:()=>{if(n===null){let o=X0(t,e);n=vt({usage:0,kind:"pipe",type:o.type}).compilePipe(zn,`ng:///${o.name}/\u0275pipe.js`,o)}return n},configurable:!1})}function X0(t,e){return{type:t,name:t.name,pipeName:e.name,pure:e.pure!==void 0?e.pure:!0,isStandalone:e.standalone===void 0?!0:!!e.standalone}}var QE=xi("Directive",(t={})=>t,void 0,void 0,(t,e)=>nv(t,e)),UR=xi("Component",(t={})=>({changeDetection:Zs.Eager,...t}),QE,void 0,(t,e)=>BE(t,e)),zR=xi("Pipe",t=>({pure:!0,...t}),void 0,void 0,(t,e)=>ZE(t,e)),Gd=Zn("Input",t=>t?typeof t=="string"?{alias:t}:t:{}),Ta=Zn("Output",t=>({alias:t})),GR=Zn("HostBinding",t=>({hostPropertyName:t})),WR=Zn("HostListener",(t,e)=>({eventName:t,args:e})),qR=xi("NgModule",t=>t,void 0,void 0,(t,e)=>VE(t,e));var od=class t{applicationErrorHandler=_(Cn);appRef=_(Mt);taskService=_(Ht);ngZone=_(we);zonelessEnabled=_(Os);tracing=_(Kn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ht;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(_(Mf,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let n=this.useMicrotaskScheduler?Ab:xf;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>n(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>n(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(n){this.applicationErrorHandler(n)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function rv(){return[{provide:fn,useExisting:od},{provide:we,useClass:ds},{provide:Os,useValue:!0}]}var dg=class t{compileModuleSync(e){return new ia(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},KE=new P("");var Na=class{destroyed=!1;listeners=null;errorHandler=_(_t,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=_(Ne);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new L(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let n=this.listeners?this.listeners.indexOf(e):-1;n>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[n]=null):this.listeners.splice(n,1))}}}emit(e){if(this.destroyed){console.warn(wt(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let n=H(null);try{for(let r of this.listeners)try{r!==null&&r(e)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&YR(this.listeners)),H(n),this.isEmitting=!1}}};function YR(t){let e=t.length-1;for(;e>-1;)t[e]===null&&t.splice(e,1),e--}var ZR=new P("");function V(t,e){return es(t,e?.equal)}function Ge(t){return Iy(t)}var QR=t=>t;function Rr(t,e){if(typeof t=="function"){let n=sp(t,QR,e?.equal);return JE(n,void 0,e?.set)}else{let n=sp(t.source,t.computation,t.equal);return JE(n,void 0,t.set)}}function JE(t,e,n){let r=t[Ae],o=t;if(n!==void 0){let i=s=>ap(r,s);o.set=s=>n(s,i),o.update=s=>n(s(Ge(t)),i)}else o.set=i=>ap(r,i),o.update=i=>My(r,i);return o.asReadonly=ks.bind(t),o}function vS(t,e){let n=Object.create(pg);n.value=t,n.transformFn=e?.transform;function r(){if(An(n),n.value===Ci){let o=null;throw new L(-950,o)}return n.value}return r[Ae]=n,r}var XE;(function(t){t.Angular="angular",t.ACX="acx",t.Wiz="wiz"})(XE||(XE={}));var eS;(function(t){t[t.Directive=0]="Directive",t[t.Component=1]="Component",t[t.Injectable=2]="Injectable",t[t.Pipe=3]="Pipe",t[t.NgModule=4]="NgModule",t[t.Service=5]="Service"})(eS||(eS={}));var tS;(function(t){t[t.Directive=0]="Directive",t[t.Pipe=1]="Pipe",t[t.NgModule=2]="NgModule"})(tS||(tS={}));var nS;(function(t){t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom"})(nS||(nS={}));function Fr(t){return new Na}function rS(t,e){return vS(t,e)}function XR(t){return vS(Ci,t)}var sn=(rS.required=XR,rS);function yS(t,e){let n=Object.create(pg),r=new Na;n.value=t;function o(){return An(n),oS(n.value),n.value}return o[Ae]=n,o.asReadonly=ks.bind(o),o.set=i=>{n.equal(n.value,i)||(On(n,i),r.emit(i))},o.update=i=>{oS(n.value),o.set(i(n.value))},o.subscribe=r.subscribe.bind(r),o.destroyRef=r.destroyRef,o}function oS(t){if(t===Ci)throw new L(952,!1)}function iS(t,e){return yS(t,e)}function e2(t){return yS(Ci,t)}var CU=(iS.required=e2,iS);function sS(t,e){return ym(e)}function t2(t,e){return bm(e)}var qt=(sS.required=t2,sS);function bS(t,e){return U_(e)}function aS(t,e){return ym(e)}function n2(t,e){return bm(e)}var xU=(aS.required=n2,aS);var CS=!0,Vi=class{},_U=Zn("ContentChildren",(t,e={})=>({selector:t,first:!1,isViewQuery:!1,descendants:!1,emitDistinctChangesOnly:CS,...e}),Vi),wU=Zn("ContentChild",(t,e={})=>({selector:t,first:!0,isViewQuery:!1,descendants:!0,...e}),Vi),r2=Zn("ViewChildren",(t,e={})=>({selector:t,first:!1,isViewQuery:!0,descendants:!0,emitDistinctChangesOnly:CS,...e}),Vi),cv=Zn("ViewChild",(t,e)=>({selector:t,first:!0,isViewQuery:!0,descendants:!0,...e}),Vi),Wd=class t{constructor(e){}static \u0275fac=function(n){return new(n||t)(Q(Mt))};static \u0275mod=En({type:t});static \u0275inj=$t({})},DU=new P("",{providedIn:"platform",factory:()=>null}),EU=new P("",{providedIn:"platform",factory:()=>null}),SU=new P("",{providedIn:"platform",factory:()=>null});var o2=1e4;var MU=o2-1e3;var qd=class{supports(e){return cm(e)}create(e){return new ov(e)}},i2=(t,e)=>e,ov=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(e){this._trackByFn=e||i2}forEachItem(e){let n;for(n=this._itHead;n!==null;n=n._next)e(n)}forEachOperation(e){let n=this._itHead,r=this._removalsHead,o=0,i=null;for(;n||r;){let s=!r||n&&n.currentIndex<lS(r,o,i)?n:r,a=lS(s,o,i),l=s.currentIndex;if(s===r)o--,r=r._nextRemoved;else if(n=n._next,s.previousIndex==null)o++;else{i||(i=[]);let c=a-o,d=l-o;if(c!=d){for(let f=0;f<c;f++){let h=f<i.length?i[f]:i[f]=0,b=h+f;d<=b&&b<c&&(i[f]=h+1)}let u=s.previousIndex;i[u]=d-c}}a!==l&&e(s,a,l)}}forEachPreviousItem(e){let n;for(n=this._previousItHead;n!==null;n=n._nextPrevious)e(n)}forEachAddedItem(e){let n;for(n=this._additionsHead;n!==null;n=n._nextAdded)e(n)}forEachMovedItem(e){let n;for(n=this._movesHead;n!==null;n=n._nextMoved)e(n)}forEachRemovedItem(e){let n;for(n=this._removalsHead;n!==null;n=n._nextRemoved)e(n)}forEachIdentityChange(e){let n;for(n=this._identityChangesHead;n!==null;n=n._nextIdentityChange)e(n)}diff(e){if(e==null&&(e=[]),!cm(e))throw new L(900,!1);return this.check(e)?this:null}onDestroy(){}check(e){this._reset();let n=this._itHead,r=!1,o,i,s;if(Array.isArray(e)){this.length=e.length;for(let a=0;a<this.length;a++)i=e[a],s=this._trackByFn(a,i),n===null||!Object.is(n.trackById,s)?(n=this._mismatch(n,i,s,a),r=!0):(r&&(n=this._verifyReinsertion(n,i,s,a)),Object.is(n.item,i)||this._addIdentityChange(n,i)),n=n._next}else o=0,E_(e,a=>{s=this._trackByFn(o,a),n===null||!Object.is(n.trackById,s)?(n=this._mismatch(n,a,s,o),r=!0):(r&&(n=this._verifyReinsertion(n,a,s,o)),Object.is(n.item,a)||this._addIdentityChange(n,a)),n=n._next,o++}),this.length=o;return this._truncate(n),this.collection=e,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let e;for(e=this._previousItHead=this._itHead;e!==null;e=e._next)e._nextPrevious=e._next;for(e=this._additionsHead;e!==null;e=e._nextAdded)e.previousIndex=e.currentIndex;for(this._additionsHead=this._additionsTail=null,e=this._movesHead;e!==null;e=e._nextMoved)e.previousIndex=e.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(e,n,r,o){let i;return e===null?i=this._itTail:(i=e._prev,this._remove(e)),e=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null),e!==null?(Object.is(e.item,n)||this._addIdentityChange(e,n),this._reinsertAfter(e,i,o)):(e=this._linkedRecords===null?null:this._linkedRecords.get(r,o),e!==null?(Object.is(e.item,n)||this._addIdentityChange(e,n),this._moveAfter(e,i,o)):e=this._addAfter(new iv(n,r),i,o)),e}_verifyReinsertion(e,n,r,o){let i=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null);return i!==null?e=this._reinsertAfter(i,e._prev,o):e.currentIndex!=o&&(e.currentIndex=o,this._addToMoves(e,o)),e}_truncate(e){for(;e!==null;){let n=e._next;this._addToRemovals(this._unlink(e)),e=n}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(e,n,r){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(e);let o=e._prevRemoved,i=e._nextRemoved;return o===null?this._removalsHead=i:o._nextRemoved=i,i===null?this._removalsTail=o:i._prevRemoved=o,this._insertAfter(e,n,r),this._addToMoves(e,r),e}_moveAfter(e,n,r){return this._unlink(e),this._insertAfter(e,n,r),this._addToMoves(e,r),e}_addAfter(e,n,r){return this._insertAfter(e,n,r),this._additionsTail===null?this._additionsTail=this._additionsHead=e:this._additionsTail=this._additionsTail._nextAdded=e,e}_insertAfter(e,n,r){let o=n===null?this._itHead:n._next;return e._next=o,e._prev=n,o===null?this._itTail=e:o._prev=e,n===null?this._itHead=e:n._next=e,this._linkedRecords===null&&(this._linkedRecords=new Yd),this._linkedRecords.put(e),e.currentIndex=r,e}_remove(e){return this._addToRemovals(this._unlink(e))}_unlink(e){this._linkedRecords!==null&&this._linkedRecords.remove(e);let n=e._prev,r=e._next;return n===null?this._itHead=r:n._next=r,r===null?this._itTail=n:r._prev=n,e}_addToMoves(e,n){return e.previousIndex===n||(this._movesTail===null?this._movesTail=this._movesHead=e:this._movesTail=this._movesTail._nextMoved=e),e}_addToRemovals(e){return this._unlinkedRecords===null&&(this._unlinkedRecords=new Yd),this._unlinkedRecords.put(e),e.currentIndex=null,e._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=e,e._prevRemoved=null):(e._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=e),e}_addIdentityChange(e,n){return e.item=n,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=e:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=e,e}},iv=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(e,n){this.item=e,this.trackById=n}},sv=class{_head=null;_tail=null;add(e){this._head===null?(this._head=this._tail=e,e._nextDup=null,e._prevDup=null):(this._tail._nextDup=e,e._prevDup=this._tail,e._nextDup=null,this._tail=e)}get(e,n){let r;for(r=this._head;r!==null;r=r._nextDup)if((n===null||n<=r.currentIndex)&&Object.is(r.trackById,e))return r;return null}remove(e){let n=e._prevDup,r=e._nextDup;return n===null?this._head=r:n._nextDup=r,r===null?this._tail=n:r._prevDup=n,this._head===null}},Yd=class{map=new Map;put(e){let n=e.trackById,r=this.map.get(n);r||(r=new sv,this.map.set(n,r)),r.add(e)}get(e,n){let r=e,o=this.map.get(r);return o?o.get(e,n):null}remove(e){let n=e.trackById;return this.map.get(n).remove(e)&&this.map.delete(n),e}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function lS(t,e,n){let r=t.previousIndex;if(r===null)return r;let o=0;return n&&r<n.length&&(o=n[r]),r+e+o}var Zd=class{supports(e){return e instanceof Map||Nd(e)}create(){return new av}},av=class{_records=new Map;_mapHead=null;_appendAfter=null;_previousMapHead=null;_changesHead=null;_changesTail=null;_additionsHead=null;_additionsTail=null;_removalsHead=null;get isDirty(){return this._additionsHead!==null||this._changesHead!==null||this._removalsHead!==null}forEachItem(e){let n;for(n=this._mapHead;n!==null;n=n._next)e(n)}forEachPreviousItem(e){let n;for(n=this._previousMapHead;n!==null;n=n._nextPrevious)e(n)}forEachChangedItem(e){let n;for(n=this._changesHead;n!==null;n=n._nextChanged)e(n)}forEachAddedItem(e){let n;for(n=this._additionsHead;n!==null;n=n._nextAdded)e(n)}forEachRemovedItem(e){let n;for(n=this._removalsHead;n!==null;n=n._nextRemoved)e(n)}diff(e){if(!e)e=new Map;else if(!(e instanceof Map||Nd(e)))throw new L(900,!1);return this.check(e)?this:null}check(e){this._reset();let n=this._mapHead;if(this._appendAfter=null,this._forEach(e,(r,o)=>{if(n&&n.key===o)this._maybeAddToChanges(n,r),this._appendAfter=n,n=n._next;else{let i=this._getOrCreateRecordForKey(o,r);n=this._insertBeforeOrAppend(n,i)}}),n){n._prev&&(n._prev._next=null),this._removalsHead=n;for(let r=n;r!==null;r=r._nextRemoved)r===this._mapHead&&(this._mapHead=null),this._records.delete(r.key),r._nextRemoved=r._next,r.previousValue=r.currentValue,r.currentValue=null,r._prev=null,r._next=null}return this._changesTail&&(this._changesTail._nextChanged=null),this._additionsTail&&(this._additionsTail._nextAdded=null),this.isDirty}_insertBeforeOrAppend(e,n){if(e){let r=e._prev;return n._next=e,n._prev=r,e._prev=n,r&&(r._next=n),e===this._mapHead&&(this._mapHead=n),this._appendAfter=e,e}return this._appendAfter?(this._appendAfter._next=n,n._prev=this._appendAfter):this._mapHead=n,this._appendAfter=n,null}_getOrCreateRecordForKey(e,n){if(this._records.has(e)){let o=this._records.get(e);this._maybeAddToChanges(o,n);let i=o._prev,s=o._next;return i&&(i._next=s),s&&(s._prev=i),o._next=null,o._prev=null,o}let r=new lv(e);return this._records.set(e,r),r.currentValue=n,this._addToAdditions(r),r}_reset(){if(this.isDirty){let e;for(this._previousMapHead=this._mapHead,e=this._previousMapHead;e!==null;e=e._next)e._nextPrevious=e._next;for(e=this._changesHead;e!==null;e=e._nextChanged)e.previousValue=e.currentValue;for(e=this._additionsHead;e!=null;e=e._nextAdded)e.previousValue=e.currentValue;this._changesHead=this._changesTail=null,this._additionsHead=this._additionsTail=null,this._removalsHead=null}}_maybeAddToChanges(e,n){Object.is(n,e.currentValue)||(e.previousValue=e.currentValue,e.currentValue=n,this._addToChanges(e))}_addToAdditions(e){this._additionsHead===null?this._additionsHead=this._additionsTail=e:(this._additionsTail._nextAdded=e,this._additionsTail=e)}_addToChanges(e){this._changesHead===null?this._changesHead=this._changesTail=e:(this._changesTail._nextChanged=e,this._changesTail=e)}_forEach(e,n){e instanceof Map?e.forEach(n):Object.keys(e).forEach(r=>n(e[r],r))}},lv=class{key;previousValue=null;currentValue=null;_nextPrevious=null;_next=null;_prev=null;_nextAdded=null;_nextRemoved=null;_nextChanged=null;constructor(e){this.key=e}};function cS(){return new Aa([new qd])}var Aa=class t{factories;static \u0275prov=G({token:t,providedIn:"root",factory:cS});constructor(e){this.factories=e}static create(e,n){if(n!=null){let r=n.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let n=_(t,{optional:!0,skipSelf:!0});return t.create(e,n||cS())}}}find(e){let n=this.factories.find(r=>r.supports(e));if(n!=null)return n;throw new L(901,!1)}};function dS(){return new Oa([new Zd])}var Oa=class t{static \u0275prov=G({token:t,providedIn:"root",factory:dS});factories;constructor(e){this.factories=e}static create(e,n){if(n){let r=n.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let n=_(t,{optional:!0,skipSelf:!0});return t.create(e,n||dS())}}}find(e){let n=this.factories.find(r=>r.supports(e));if(n)return n;throw new L(901,!1)}},Sn=class{static __NG_ELEMENT_ID__=s2};function s2(t){return a2(X(),C(),(t&16)===16)}function a2(t,e,n){if(mn(t)&&!n){let r=mt(t.index,e);return new Wn(r,r)}else if(t.type&175){let r=e[je];return new Wn(r,e)}return null}var l2=[new Zd],c2=[new qd],IU=new Aa(c2),TU=new Oa(l2);var uS=class t{zone=_(we);changeDetectionScheduler=_(fn);applicationRef=_(Mt);applicationErrorHandler=_(Cn);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.applicationRef._runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick()}catch(e){this.applicationErrorHandler(e)}})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},NU=new P("",{factory:()=>!1});var pS=class t{subscription=new ht;initialized=!1;zone=_(we);pendingTasks=_(Ht);initialize(){if(this.initialized)return;this.initialized=!0;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{we.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{we.assertInAngularZone(),e??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function d2(t,e,n){let r=new ia(n);if(typeof ngJitMode<"u"&&!ngJitMode)return Promise.resolve(r);{let o=t.get(KE,[]).concat(e);if(RE({defaultEncapsulation:fS(o.map(c=>c.defaultEncapsulation)),preserveWhitespaces:fS(o.map(c=>c.preserveWhitespaces))}),X_())return Promise.resolve(r);let i=o.flatMap(c=>c.providers??[]);if(i.length===0)return Promise.resolve(r);let s=vt({usage:0,kind:"NgModule",type:n}),l=Oe.create({providers:i}).get(s.ResourceLoader);return Od(c=>Promise.resolve(l.get(c))).then(()=>r)}}function fS(t){for(let e=t.length-1;e>=0;e--)if(t[e]!==void 0)return t[e]}var u2=200,hS=1200,gS=class t{window=null;observer=null;options=_(nc);lcpImageUrl;start(){if(typeof ngServerMode<"u"&&ngServerMode||typeof PerformanceObserver>"u"||this.options?.disableImageSizeWarning&&this.options?.disableImageLazyLoadWarning)return;this.observer=this.initPerformanceObserver();let e=Di(),n=e.defaultView;if(n){this.window=n;let r=()=>{setTimeout(this.scanImages.bind(this),u2)},o=()=>{e.readyState==="complete"?r():this.window?.addEventListener("load",r,{once:!0})};typeof Zone<"u"?Zone.root.run(()=>o()):o()}}ngOnDestroy(){this.observer?.disconnect()}initPerformanceObserver(){if(typeof PerformanceObserver>"u")return null;let e=new PerformanceObserver(n=>{let r=n.getEntries();if(r.length===0)return;let i=r[r.length-1].element?.src??"";i.startsWith("data:")||i.startsWith("blob:")||(this.lcpImageUrl=i)});return e.observe({type:"largest-contentful-paint",buffered:!0}),e}scanImages(){let e=Di().querySelectorAll("img"),n,r=!1;for(let o=0;o<e.length;o++){let i=e[o];i&&(this.options?.disableImageSizeWarning||!i.getAttribute("ng-img")&&this.isOversized(i)&&f2(i.src),!this.options?.disableImageLazyLoadWarning&&this.lcpImageUrl&&i.src===this.lcpImageUrl&&(n=!0,(i.loading!=="lazy"||i.getAttribute("ng-img"))&&(r=!0)))}n&&!r&&this.lcpImageUrl&&!this.options?.disableImageLazyLoadWarning&&p2(this.lcpImageUrl)}isOversized(e){if(!this.window)return!1;let n=[".svg"],r=(e.src||"").toLowerCase();if(n.some(x=>r.endsWith(x)))return!1;let o=this.window.getComputedStyle(e),i=parseFloat(o.getPropertyValue("width")),s=parseFloat(o.getPropertyValue("height")),a=o.getPropertyValue("box-sizing");if(o.getPropertyValue("object-fit")==="cover")return!1;if(a==="border-box"){let x=o.getPropertyValue("padding-top"),T=o.getPropertyValue("padding-right"),B=o.getPropertyValue("padding-bottom"),z=o.getPropertyValue("padding-left");i-=parseFloat(T)+parseFloat(z),s-=parseFloat(x)+parseFloat(B)}let c=e.naturalWidth,d=e.naturalHeight,u=this.window.devicePixelRatio*i,f=this.window.devicePixelRatio*s,h=c-u>=hS,b=d-f>=hS;return h||b}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function p2(t){console.warn(wt(-913,`An image with src ${t} is the Largest Contentful Paint (LCP) element but was given a "loading" value of "lazy", which can negatively impact application loading performance. This warning can be addressed by changing the loading value of the LCP image to "eager", or by using the NgOptimizedImage directive's prioritization utilities. For more information about addressing or disabling this warning, see ${Pp}/NG0913`))}function f2(t){console.warn(wt(-913,`An image with src ${t} has intrinsic file dimensions much larger than its rendered size. This can negatively impact application loading performance. For more information about addressing or disabling this warning, see ${Pp}/NG0913`))}var Qd=new P(""),h2=new P("");function ka(t){return!t.moduleRef}function xS(t){let e=ka(t)?t.r3Injector:t.moduleRef.injector,n=e.get(we);return n.run(()=>{ka(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let r=e.get(Cn),o;if(n.runOutsideAngular(()=>{o=n.onError.subscribe({next:r})}),ka(t)){let i=()=>e.destroy(),s=t.platformInjector.get(Qd);s.add(i),e.onDestroy(()=>{o.unsubscribe(),s.delete(i)})}else{let i=()=>t.moduleRef.destroy(),s=t.platformInjector.get(Qd);s.add(i),t.moduleRef.onDestroy(()=>{$s(t.allPlatformModules,t.moduleRef),o.unsubscribe(),s.delete(i)})}return m2(r,n,()=>{let i=e.get(Ht),s=i.add(),a=e.get(aa);return a.runInitializers(),a.donePromise.then(()=>{if(!e.get(h2,!0))return ka(t)?e.get(Mt):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(ka(t)){let c=e.get(Mt);return t.rootComponent!==void 0&&c.bootstrap(t.rootComponent),c}else return _S?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{i.remove(s)})})})}var _S;function mS(){_S=g2}function g2(t,e){let n=t.injector.get(Mt);if(t._bootstrapComponents.length>0)t._bootstrapComponents.forEach(r=>n.bootstrap(r));else if(t.instance.ngDoBootstrap)t.instance.ngDoBootstrap(n);else throw new L(-403,!1);e.push(t)}function m2(t,e,n){try{let r=n();return Ni(r)?r.catch(o=>{throw e.runOutsideAngular(()=>t(o)),o}):r}catch(r){throw e.runOutsideAngular(()=>t(r)),r}}var Kd=class t{_injector;_modules=[];_destroyListeners=[];_destroyed=!1;constructor(e){this._injector=e}bootstrapModuleFactory(e,n){let r=[rv(),...n?.applicationProviders??[],Df,...typeof ngServerMode<"u"&&ngServerMode?[Ef]:[]],o=W_(e.moduleType,this.injector,r);return mS(),xS({moduleRef:o,allPlatformModules:this._modules,platformInjector:this.injector})}bootstrapModule(e,n=[]){let r=Am({},n);return mS(),d2(this.injector,r,e).then(o=>this.bootstrapModuleFactory(o,r))}onDestroy(e){this._destroyListeners.push(e)}get injector(){return this._injector}destroy(){if(this._destroyed)throw new L(404,!1);this._modules.slice().forEach(n=>n.destroy()),this._destroyListeners.forEach(n=>n());let e=this._injector.get(Qd,null);e&&(e.forEach(n=>n()),e.clear()),this._destroyed=!0}get destroyed(){return this._destroyed}static \u0275fac=function(n){return new(n||t)(Q(Oe))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"platform"})};function wS(t){let e=uw(t);if(e?.type==="null")return{name:"Null Injector",type:"null",providers:[],children:[]};let n=[];if((e?.type==="element"||e?.type==="environment")&&(n=dw(t).map(r=>({token:r.token,value:t.get(r.token,null,{optional:!0,self:!0})}))),e?.type==="element"){let r=da(t),o=r?r.providerIndexes>>20:0,i=n.slice(0,o),s=n.slice(o);return{name:t.constructor.name,type:"element",providers:s,viewProviders:i,children:[],hostElement:e.source}}return{name:e?.source??t.constructor.name??"Unknown Injector",type:"environment",providers:n,children:[]}}var kU={name:"angular:di_graph",description:"\nExposes the Angular Dependency Injection (DI) graph of the application.\n\nThis tool extracts both the element injector tree (associated with DOM elements and components)\nand the environment injector tree (associated with modules and standalone application roots).\nIt captures the relationship structure and the providers resolved at each level.\n\nReturns:\n- `elementInjectorRoots`: An array of root element injectors (one for each Angular application\n  root found). Each node forms a tree hierarchy:\n  - `name`: The constructor name of this injector.\n  - `type`: 'element'.\n  - `providers`: Array of providers configured on this injector.\n    - `token`: The DI token.\n    - `value`: The resolved value of that provider if it was instantiated.\n  - `hostElement`: The DOM element that this injector is associated with.\n  - `children`: Array of child element injectors.\n- `environmentInjectorRoot`: The root environment injector. It forms a tree hierarchy of nodes\n  representing all environment injectors:\n  - `name`: The identifier for the environment injector.\n  - `type`: 'environment' or 'null'.\n  - `providers`: Array of providers configured on this injector.\n    - `token`: The DI token.\n    - `value`: The resolved value of that provider if it was instantiated.\n  - `children`: Array of child environment injectors.\n\nNote: Every element injector has a corresponding environment injector which it uses as a fallback during dependency resolution when a dependency cannot be resolved in the element injector tree. This edge is currently omitted from this graph.\n  ".trim(),inputSchema:{type:"object",properties:{}},execute:async()=>{let t=Array.from(document.querySelectorAll("[ng-version]"));if(t.length===0)throw new Error("Could not find Angular root element ([ng-version]) on the page.");return v2(t)}};function v2(t){let e=t.map(n=>{let r=bg(n);if(!r?.lView)throw new Error(`Could not find an \`LView\` for root \`<${n.tagName.toLowerCase()}>\`, is it an Angular component?`);return r.lView});return{elementInjectorRoots:e.map(n=>y2(n)),environmentInjectorRoot:b2(e)}}function y2(t){if(t[I].type!==0)throw new Error(`Expected a root LView but got type: \`${t[I].type}\`.`);let e=[];for(let[r,o]of Cg(t)){let i=new ut(r,o),s=wS(i);for(;e.length>0;){let[a,l,c]=e[e.length-1],d=DS(r,a),u=C2(o,l,a);if(d||u){c.children.push(s);break}else e.pop()}e.push([r,o,s])}if(e.length===0)throw new Error("Expected at least one component/directive in the root `LView`.");let[,,n]=e[0];return n}function b2(t){let e=new Map,n;function r(o){let i=e.get(o);if(i)return i;let s=wS(o);e.set(o,s);let a=x2(o);if(a)r(a).children.push(s);else if(!n)n=s;else if(n!==s)throw new Error("Expected only one root environment injector, but found multiple.",{cause:{firstRoot:n,secondRoot:s}});return s}for(let o of t)for(let[,i]of Cg(o))r(i[se]);if(!n)throw new Error("Expected a root environment injector but did not find one.");return n}function DS(t,e){let n=t;for(;n;){if(n===e)return!0;n=n.parent}return!1}function C2(t,e,n){let r=t,o=null;for(;r&&r!==e;)o=r[Pe],r=pn(r);return r===e&&o!==null&&DS(o,n)}function x2(t){if(t instanceof Sr)return t.parentInjector;if(t instanceof Qt)return t.parent;if(t instanceof Fn)return;throw new Error(`Unknown injector type: "${t.constructor.name}".`)}var AU={name:"angular:signal_graph",description:"\nExposes the Angular signal dependency graph for a given DOM element.\n\nThis tool extracts the reactive dependency graph (signals, computeds, and effects) that\nare transitive dependencies of the effects of that element. It will include signals\nauthored in other components/services and depended upon by the target component, but\nwill *not* include signals only used in descendant components effects.\n\nParams:\n- `target`: The element to get the signal graph for. Must be the host element of an\n  Angular component.\n\nReturns:\n- `nodes`: An array of reactive nodes discovered in the context. Each node contains:\n  - `kind`: The type of reactive node ('signal', 'computed', 'effect', or 'template'\n    for component template effects).\n  - `value`: The current evaluated value of the node (if applicable).\n  - `label`: The symbol name of the associated signal if available (ex.\n    `const foo = signal(0);` has `label: 'foo'`).\n  - `epoch`: The internal version number of the node's value.\n- `edges`: An array of dependency links representing which nodes read from which other\n  nodes.\n  - `consumer`: The index in the `nodes` array of the node that depends on the value.\n  - `producer`: The index in the `nodes` array of the node that provides the value.\n\nExample: An edge with `{consumer: 2, producer: 0}` means that `nodes[2]` (e.g. an\n`effect`) reads the value of `nodes[0]` (e.g. a `signal`).\n  ".trim(),inputSchema:{type:"object",properties:{target:{type:"object",description:"The element to get the signal graph for.","x-mcp-type":"HTMLElement"}},required:["target"]},execute:async({target:t})=>{if(!(t instanceof HTMLElement))throw new Error('Invalid input: "target" must be an HTMLElement.');let e=PC(t);if(e instanceof Fn)throw new Error('Invalid input: "target" is not the host element of an Angular component.');let n=fw(e);return{nodes:n.nodes.map(({id:r,debuggableFn:o,...i})=>i),edges:n.edges}}};var Li=null;function _2(t){if(uv())throw new L(400,!1);km(),Li=typeof ngServerMode>"u"||!ngServerMode?t:null;let e=t.get(Kd);return SS(t),e}function dv(t,e,n=[]){let r=`Platform: ${e}`,o=new P(r);return(i=[])=>{let s=uv();if(!s){let a=[...n,...i,{provide:o,useValue:!0}];s=t?.(a)??_2(ES(a,r))}return typeof ngServerMode<"u"&&ngServerMode?s:w2(o)}}function ES(t=[],e){return Oe.create({name:e,providers:[{provide:Cs,useValue:"platform"},{provide:Qd,useValue:new Set([()=>Li=null])},...t]})}function w2(t){let e=uv();if(!e)throw new L(-401,!1);return e}function uv(){return typeof ngServerMode<"u"&&ngServerMode?null:Li?.get(Kd)??null}function D2(t=[]){if(Li)return Li;let e=ES(t);return(typeof ngServerMode>"u"||!ngServerMode)&&(Li=e),km(),SS(e),e}function SS(t){let e=t.get(ec,null);$l(t,()=>{e?.forEach(n=>n())})}function MS(t){let{rootComponent:e,appProviders:n,platformProviders:r,platformRef:o}=t;if(ge(de.BootstrapApplicationStart),typeof ngServerMode<"u"&&ngServerMode&&!o)throw new L(-401,!1);try{let i=o?.injector??D2(r),s=[rv(),Df,...typeof ngServerMode<"u"&&ngServerMode?[Ef]:[],...n||[]],a=new sa({providers:s,parent:i,debugName:"",runEnvironmentInitializers:!1});return xS({r3Injector:a.injector,platformInjector:i,rootComponent:e})}catch(i){return Promise.reject(i)}finally{ge(de.BootstrapApplicationEnd)}}function Pa(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}var IS=dv(null,"core",[]);var TS=null;function Nt(){return TS}function pv(t){TS??=t}var Ra=class{},Lr=class t{historyGo(e){throw new Error("")}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:()=>_(Jd),providedIn:"platform"})},E2=new P(""),Jd=class t extends Lr{_location;_history;_doc=_(Me);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Nt().getBaseHref(this._doc)}onPopState(e){let n=Nt().getGlobalEventTarget(this._doc,"window");return n.addEventListener("popstate",e,!1),()=>n.removeEventListener("popstate",e)}onHashChange(e){let n=Nt().getGlobalEventTarget(this._doc,"window");return n.addEventListener("hashchange",e,!1),()=>n.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,n,r){this._history.pushState(e,n,r)}replaceState(e,n,r){this._history.replaceState(e,n,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:()=>new t,providedIn:"platform"})};function Xd(t,e){return t?e?t.endsWith("/")?e.startsWith("/")?t+e.slice(1):t+e:e.startsWith("/")?t+e:`${t}/${e}`:t:e}function NS(t){let e=t.search(/#|\?|$/);return t[e-1]==="/"?t.slice(0,e-1)+t.slice(e):t}function Vt(t){return t&&t[0]!=="?"?`?${t}`:t}var tr=class t{historyGo(e){throw new Error("")}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:()=>_(Fa),providedIn:"root"})},fv=new P(""),Fa=class t extends tr{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,n){super(),this._platformLocation=e,this._baseHref=n??this._platformLocation.getBaseHrefFromDOM()??_(Me).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Xd(this._baseHref,e)}path(e=!1){let n=this._platformLocation.pathname+Vt(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${n}${r}`:n}pushState(e,n,r,o){let i=this.prepareExternalUrl(r+Vt(o));this._platformLocation.pushState(e,n,i)}replaceState(e,n,r,o){let i=this.prepareExternalUrl(r+Vt(o));this._platformLocation.replaceState(e,n,i)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(n){return new(n||t)(Q(Lr),Q(fv,8))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})},kS=class t extends Fa{prepareExternalUrl(e){let n=PS(e);return n.endsWith("/")&&n.length>1&&(e=n.slice(0,-1)+e.slice(n.length)),super.prepareExternalUrl(e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})},AS=class t extends Fa{prepareExternalUrl(e){let n=PS(e);return n.endsWith("/")||(e=n+"/"+e.slice(n.length)),super.prepareExternalUrl(e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})};function PS(t){let e=t.search(/[?#]/),n=e>-1?e:t.length;return t.slice(0,n)}var La=class t{_subject=new kt;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let n=this._locationStrategy.getBaseHref();this._basePath=I2(NS(OS(n))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,n=""){return this.path()==this.normalize(e+Vt(n))}normalize(e){return t.stripTrailingSlash(M2(this._basePath,OS(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,n="",r=null){this._locationStrategy.pushState(r,"",e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Vt(n)),r)}replaceState(e,n="",r=null){this._locationStrategy.replaceState(r,"",e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Vt(n)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(n=>{this._notifyUrlChangeListeners(n.url,n.state)}),()=>{let n=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(n,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",n){this._urlChangeListeners.forEach(r=>r(e,n))}subscribe(e,n,r){return this._subject.subscribe({next:e,error:n??void 0,complete:r??void 0})}static normalizeQueryParams=Vt;static joinWithSlash=Xd;static stripTrailingSlash=NS;static \u0275fac=function(n){return new(n||t)(Q(tr))};static \u0275prov=G({token:t,factory:()=>S2(),providedIn:"root"})};function S2(){return new La(Q(tr))}function M2(t,e){if(!t||!e.startsWith(t))return e;let n=e.substring(t.length);return n===""||["/",";","?","#"].includes(n[0])?n:e}function OS(t){return t.replace(/\/index\.html$/,"")}function I2(t){if(new RegExp("^(https?:)?//").test(t)){let[,n]=t.split(/\/\/[^\/]+/);return n}return t}var hv=class t extends tr{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,n){super(),this._platformLocation=e,n!=null&&(this._baseHref=n)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let n=this._platformLocation.hash??"#";return n.length>0?n.substring(1):n}prepareExternalUrl(e){let n=Xd(this._baseHref,e);return n.length>0?"#"+n:n}pushState(e,n,r,o){let i=this.prepareExternalUrl(r+Vt(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,n,i)}replaceState(e,n,r,o){let i=this.prepareExternalUrl(r+Vt(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,n,i)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(n){return new(n||t)(Q(Lr),Q(fv,8))};static \u0275prov=G({token:t,factory:t.\u0275fac})};var gv;(function(t){t[t.Decimal=0]="Decimal",t[t.Percent=1]="Percent",t[t.Currency=2]="Currency",t[t.Scientific=3]="Scientific"})(gv||(gv={}));var Vr;(function(t){t[t.Zero=0]="Zero",t[t.One=1]="One",t[t.Two=2]="Two",t[t.Few=3]="Few",t[t.Many=4]="Many",t[t.Other=5]="Other"})(Vr||(Vr={}));var mv;(function(t){t[t.Format=0]="Format",t[t.Standalone=1]="Standalone"})(mv||(mv={}));var vv;(function(t){t[t.Narrow=0]="Narrow",t[t.Abbreviated=1]="Abbreviated",t[t.Wide=2]="Wide",t[t.Short=3]="Short"})(vv||(vv={}));var yv;(function(t){t[t.Short=0]="Short",t[t.Medium=1]="Medium",t[t.Long=2]="Long",t[t.Full=3]="Full"})(yv||(yv={}));var bv;(function(t){t[t.Sunday=0]="Sunday",t[t.Monday=1]="Monday",t[t.Tuesday=2]="Tuesday",t[t.Wednesday=3]="Wednesday",t[t.Thursday=4]="Thursday",t[t.Friday=5]="Friday",t[t.Saturday=6]="Saturday"})(bv||(bv={}));var RS=Ad;var eu=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:()=>new tu(_(Ti))})};var tu=class t extends eu{locale;constructor(e){super(),this.locale=e}getPluralCategory(e,n){switch(RS(n||this.locale)(e)){case Vr.Zero:return"zero";case Vr.One:return"one";case Vr.Two:return"two";case Vr.Few:return"few";case Vr.Many:return"many";default:return"other"}}static \u0275fac=function(n){return new(n||t)(Q(Ti))};static \u0275prov=G({token:t,factory:t.\u0275fac})};var Va=class t{_viewContainerRef;ngComponentOutlet=null;ngComponentOutletInputs;ngComponentOutletInjector;ngComponentOutletEnvironmentInjector;ngComponentOutletContent;ngComponentOutletNgModule;_componentRef;_moduleRef;_inputsUsed=new Map;get componentInstance(){return this._componentRef?.instance??null}constructor(e){this._viewContainerRef=e}_needToReCreateNgModuleInstance(e){return e.ngComponentOutletNgModule!==void 0}_needToReCreateComponentInstance(e){return e.ngComponentOutlet!==void 0||e.ngComponentOutletContent!==void 0||e.ngComponentOutletInjector!==void 0||e.ngComponentOutletEnvironmentInjector!==void 0||this._needToReCreateNgModuleInstance(e)}ngOnChanges(e){if(this._needToReCreateComponentInstance(e)&&(this._viewContainerRef.clear(),this._inputsUsed.clear(),this._componentRef=void 0,this.ngComponentOutlet)){let n=this.ngComponentOutletInjector||this._viewContainerRef.parentInjector;this._needToReCreateNgModuleInstance(e)&&(this._moduleRef?.destroy(),this.ngComponentOutletNgModule?this._moduleRef=xm(this.ngComponentOutletNgModule,T2(n)):this._moduleRef=void 0),this._componentRef=this._viewContainerRef.createComponent(this.ngComponentOutlet,{injector:n,ngModuleRef:this._moduleRef,projectableNodes:this.ngComponentOutletContent,environmentInjector:this.ngComponentOutletEnvironmentInjector})}}ngDoCheck(){if(this._componentRef){if(this.ngComponentOutletInputs)for(let e of Object.keys(this.ngComponentOutletInputs))this._inputsUsed.set(e,!0);this._applyInputStateDiff(this._componentRef)}}ngOnDestroy(){this._moduleRef?.destroy()}_applyInputStateDiff(e){for(let[n,r]of this._inputsUsed)r?(e.setInput(n,this.ngComponentOutletInputs[n]),this._inputsUsed.set(n,!1)):(e.setInput(n,void 0),this._inputsUsed.delete(n))}static \u0275fac=function(n){return new(n||t)(U(Tr))};static \u0275dir=oe({type:t,selectors:[["","ngComponentOutlet",""]],inputs:{ngComponentOutlet:"ngComponentOutlet",ngComponentOutletInputs:"ngComponentOutletInputs",ngComponentOutletInjector:"ngComponentOutletInjector",ngComponentOutletEnvironmentInjector:"ngComponentOutletEnvironmentInjector",ngComponentOutletContent:"ngComponentOutletContent",ngComponentOutletNgModule:"ngComponentOutletNgModule"},exportAs:["ngComponentOutlet"],features:[Gt]})};function T2(t){return t.get(qn).injector}var Cv=class{createSubscription(e,n,r){return Ge(()=>e.subscribe({next:n,error:r}))}dispose(e){Ge(()=>e.unsubscribe())}},xv=class{createSubscription(e,n,r){return e.then(o=>n?.(o),o=>r?.(o)),{unsubscribe:()=>{n=null,r=null}}}dispose(e){e.unsubscribe()}},iz=new xv,sz=new Cv;var N2=new P(""),k2=new P("");var ja=class t{static \u0275fac=function(n){return new(n||t)};static \u0275mod=En({type:t});static \u0275inj=$t({})};var dz=new P("",{factory:()=>typeof window<"u"&&typeof window.NavigationPrecommitController<"u"}),nu=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:()=>window.navigation,providedIn:"platform"})};function _v(t,e){e=encodeURIComponent(e);for(let n of t.split(";")){let r=n.indexOf("="),[o,i]=r==-1?[n,""]:[n.slice(0,r),n.slice(r+1)];if(o.trim()!==e)continue;let s=i;try{s=decodeURIComponent(i)}catch{}return s.length>1&&s[0]==='"'&&s[s.length-1]==='"'&&(s=s.slice(1,-1)),s}return null}var FS=class t{build(){return new XMLHttpRequest}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};var LS=class t extends La{navigation=_(nu);destroyRef=_(Ne);constructor(){super(_(tr)),this.registerNavigationListeners()}registerNavigationListeners(){let e=()=>{this._notifyUrlChangeListeners(this.path(!0),this.getState())};this.navigation.addEventListener("currententrychange",e),this.destroyRef.onDestroy(()=>{this.navigation.removeEventListener("currententrychange",e)})}getState(){return this.navigation.currentEntry?.getState()}replaceState(e,n="",r=null){let o=this.prepareExternalUrl(e+Vt(n));this.navigation.navigate(o,{state:r,history:"replace"})}go(e,n="",r=null){let o=this.prepareExternalUrl(e+Vt(n));this.navigation.navigate(o,{state:r,history:"push"})}back(){this.navigation.back()}forward(){this.navigation.forward()}onUrlChange(e){return this._urlChangeListeners.push(e),()=>{let n=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(n,1)}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac})};var $S="browser";var wv="20";function ji(t,e){return Dv(t)?new URL(t):new URL(t,e.location.href)}function Dv(t){return/^https?:\/\//.test(t)}function VS(t){return Dv(t)?new URL(t).hostname:t}function O2(t){if(!(typeof t=="string")||t.trim()==="")return!1;try{let n=new URL(t);return!0}catch{return!1}}function P2(t){return t.endsWith("/")?t.slice(0,-1):t}function R2(t){return t.startsWith("/")?t.slice(1):t}var F2=t=>t.src,L2=new P("",{factory:()=>F2});function ru(t,e){return function(r){return O2(r)||V2(r,e||[]),r=P2(r),[{provide:L2,useValue:s=>(Dv(s.src)&&j2(r,s.src),t(r,{...s,src:R2(s.src)}))}]}}function V2(t,e){throw new L(2959,!1)}function j2(t,e){throw new L(2959,!1)}function ou(t,e){return typeof t=="string"?t:Object.entries(t).map(([n,r])=>`${n}${e}${r}`).join(",")}var b6=ru(B2,void 0);function B2(t,e){let n="format=auto";if(e.width&&(n+=`,width=${e.width}`),e.height&&(n+=`,height=${e.height}`),e.isPlaceholder&&(n+=`,quality=${wv}`),e.loaderParams?.transform){let r=ou(e.loaderParams.transform,"=");n+=`,${r}`}return`${t}/cdn-cgi/image/${n}/${e.src}`}var C6=ru(H2,void 0);function H2(t,e){let r=`f_auto,${e.isPlaceholder?"q_auto:low":"q_auto"}`;if(e.width&&(r+=`,w_${e.width}`),e.height&&(r+=`,h_${e.height}`),e.loaderParams?.rounded&&(r+=",r_max"),e.loaderParams?.transform){let o=ou(e.loaderParams.transform,"_");r+=`,${o}`}return`${t}/image/upload/${r}/${e.src}`}var x6=ru($2,void 0);function $2(t,e){let{src:n,width:r}=e,o=[];if(r&&o.push(`w-${r}`),e.height&&o.push(`h-${e.height}`),e.isPlaceholder&&o.push(`q-${wv}`),e.loaderParams?.transform){let a=ou(e.loaderParams.transform,"-");o.push(a)}let i=o.length?[t,`tr:${o.join(",")}`,n]:[t,n];return new URL(i.join("/")).href}var _6=ru(U2,void 0);function U2(t,e){let n=[];if(n.push("auto=format"),e.width&&n.push(`w=${e.width}`),e.height&&n.push(`h=${e.height}`),e.isPlaceholder&&n.push(`q=${wv}`),e.loaderParams?.transform){let o=ou(e.loaderParams.transform,"=").split(",");n.push(...o)}let r=new URL(`${t}/${e.src}`);return r.search=n.join("&"),r.href}function Ev(t,e=!0){return`The NgOptimizedImage directive ${e?`(activated on an <img> element with the \`ngSrc="${t}"\`) `:""}has detected that`}function US(t){throw new L(2958,`Unexpected invocation of the ${t} in the prod mode. Please make sure that the prod mode is enabled for production builds.`)}var jS=class t{images=new Map;window=_(Me).defaultView;observer=null;constructor(){US("LCP checker"),(typeof ngServerMode>"u"||!ngServerMode)&&typeof PerformanceObserver<"u"&&(this.observer=this.initPerformanceObserver())}initPerformanceObserver(){let e=new PerformanceObserver(n=>{let r=n.getEntries();if(r.length===0)return;let i=r[r.length-1].element?.src??"";if(i.startsWith("data:")||i.startsWith("blob:"))return;let s=this.images.get(i);s&&(!s.priority&&!s.alreadyWarnedPriority&&(s.alreadyWarnedPriority=!0,z2(i)),s.modified&&!s.alreadyWarnedModified&&(s.alreadyWarnedModified=!0,G2(i)))});return e.observe({type:"largest-contentful-paint",buffered:!0}),e}registerImage(e,n){if(!this.observer)return;let r=ji(e,this.window).href,o=this.images.get(r);if(o)o.priority=o.priority||n,o.count++;else{let i={priority:n,modified:!1,alreadyWarnedModified:!1,alreadyWarnedPriority:!1,count:1};this.images.set(r,i)}}unregisterImage(e){if(!this.observer)return;let n=ji(e,this.window).href,r=this.images.get(n);r&&(r.count--,r.count<=0&&this.images.delete(n))}updateImage(e,n){if(!this.observer)return;let r=ji(e,this.window).href,o=ji(n,this.window).href;if(r===o)return;let i=this.images.get(r);if(!i)return;i.count--,i.count<=0&&this.images.delete(r);let s=this.images.get(o);s?(s.priority=s.priority||i.priority,s.modified=!0,s.alreadyWarnedPriority=s.alreadyWarnedPriority||i.alreadyWarnedPriority,s.alreadyWarnedModified=s.alreadyWarnedModified||i.alreadyWarnedModified,s.count++):this.images.set(o,{priority:i.priority,modified:!0,alreadyWarnedModified:i.alreadyWarnedModified,alreadyWarnedPriority:i.alreadyWarnedPriority,count:1})}ngOnDestroy(){this.observer&&(this.observer.disconnect(),this.images.clear())}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function z2(t){let e=Ev(t);console.error(wt(2955,`${e} this image is the Largest Contentful Paint (LCP) element but was not marked "priority". This image should be marked "priority" in order to prioritize its loading. To fix this, add the "priority" attribute.`))}function G2(t){let e=Ev(t);console.warn(wt(2964,`${e} this image is the Largest Contentful Paint (LCP) element and has had its "ngSrc" attribute modified. This can cause slower loading performance. It is recommended not to modify the "ngSrc" property on any image which could be the LCP element.`))}var W2=new Set(["localhost","127.0.0.1","0.0.0.0","[::1]"]),q2=new P(""),BS=class t{document=_(Me);preconnectLinks=null;alreadySeen=new Set;window=this.document.defaultView;blocklist=new Set(W2);constructor(){US("preconnect link checker");let e=_(q2,{optional:!0});e&&this.populateBlocklist(e)}populateBlocklist(e){Array.isArray(e)?zS(e,n=>{this.blocklist.add(VS(n))}):this.blocklist.add(VS(e))}assertPreconnect(e,n){if(typeof ngServerMode<"u"&&ngServerMode)return;let r=ji(e,this.window);this.blocklist.has(r.hostname)||this.alreadySeen.has(r.origin)||(this.alreadySeen.add(r.origin),this.preconnectLinks??=this.queryPreconnectLinks(),this.preconnectLinks.has(r.origin)||console.warn(wt(2956,`${Ev(n)} there is no preconnect tag present for this image. Preconnecting to the origin(s) that serve priority images ensures that these images are delivered as soon as possible. To fix this, please add the following element into the <head> of the document:
  <link rel="preconnect" href="${r.origin}">`)))}queryPreconnectLinks(){let e=new Set,n=this.document.querySelectorAll("link[rel=preconnect]");for(let r of n){let o=ji(r.href,this.window);e.add(o.origin)}return e}ngOnDestroy(){this.preconnectLinks?.clear(),this.alreadySeen.clear()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function zS(t,e){for(let n of t)Array.isArray(n)?zS(n,e):e(n)}var Y2=new P("",{factory:()=>new Set}),HS=class t{preloadedImages=_(Y2);document=_(Me);errorShown=!1;createPreloadLinkTag(e,n,r,o,i){let s=`${n}:${Z2(i)}`;if(this.preloadedImages.has(s))return;this.preloadedImages.add(s);let a=e.createElement("link");e.setAttribute(a,"as","image"),e.setAttribute(a,"href",n),e.setAttribute(a,"rel","preload"),e.setAttribute(a,"fetchpriority","high"),i!=null&&e.setAttribute(a,"crossorigin",i),o&&e.setAttribute(a,"imageSizes",o),r&&e.setAttribute(a,"imageSrcset",r),e.appendChild(this.document.head,a)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function Z2(t){return t==null?null:t.toLowerCase()==="use-credentials"?"use-credentials":"anonymous"}var Ba=class{_doc;constructor(e){this._doc=e}manager},Bi=class t extends Ba{constructor(e){super(e)}supports(e){return!0}addEventListener(e,n,r,o){return e.addEventListener(n,r,o),()=>this.removeEventListener(e,n,r,o)}removeEventListener(e,n,r,o){return e.removeEventListener(n,r,o)}static \u0275fac=function(n){return new(n||t)(Q(Me))};static \u0275prov=G({token:t,factory:t.\u0275fac})},lu=new P(""),Ha=class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,n){this._zone=n,e.forEach(i=>{i.manager=this});let r=e.filter(i=>!(i instanceof Bi));this._plugins=r.slice().reverse();let o=e.find(i=>i instanceof Bi);o&&this._plugins.push(o)}addEventListener(e,n,r,o){return this._findPluginFor(n).addEventListener(e,n,r,o)}getZone(){return this._zone}_findPluginFor(e){let n=this._eventNameToPlugin.get(e);if(n)return n;if(n=this._plugins.find(o=>o.supports(e)),!n)throw new L(-5101,!1);return this._eventNameToPlugin.set(e,n),n}static \u0275fac=function(n){return new(n||t)(Q(lu),Q(we))};static \u0275prov=G({token:t,factory:t.\u0275fac})},iu="ng-app-id";function GS(t){for(let e of t)e.remove()}function WS(t,e){let n=e.createElement("style");return n.textContent=t,n}function Q2(t,e,n,r){let o=t.head?.querySelectorAll(`style[${iu}="${e}"],link[${iu}="${e}"]`);if(!o||o.length===0)return!1;for(let i of o)i.removeAttribute(iu),i instanceof HTMLLinkElement?r.set(i.href.slice(i.href.lastIndexOf("/")+1),{usage:0,elements:[i]}):i.textContent&&n.set(i.textContent,{usage:0,elements:[i]});return!0}function Mv(t,e){let n=e.createElement("link");return n.setAttribute("rel","stylesheet"),n.setAttribute("href",t),n}var $a=class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,n,r,o={}){this.doc=e,this.appId=n,this.nonce=r,Q2(e,n,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,n){for(let r of e)this.addUsage(r,this.inline,WS);n?.forEach(r=>this.addUsage(r,this.external,Mv))}removeStyles(e,n){for(let r of e)this.removeUsage(r,this.inline);n?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,n,r){let o=n.get(e);o?o.usage++:n.set(e,{usage:1,elements:[...this.hosts].map(i=>this.addElement(i,r(e,this.doc)))})}removeUsage(e,n){let r=n.get(e);r&&(r.usage--,r.usage<=0&&(GS(r.elements),n.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])GS(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[n,{elements:r}]of this.inline)r.push(this.addElement(e,WS(n,this.doc)));for(let[n,{elements:r}]of this.external)r.push(this.addElement(e,Mv(n,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let n of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of n.elements)o.parentNode===e?o.remove():r.push(o);n.elements=r}}addElement(e,n){return this.nonce&&n.setAttribute("nonce",this.nonce),typeof ngServerMode<"u"&&ngServerMode&&n.setAttribute(iu,this.appId),e.appendChild(n)}static \u0275fac=function(n){return new(n||t)(Q(Me),Q(fo),Q(tc,8),Q(As))};static \u0275prov=G({token:t,factory:t.\u0275fac})},Sv={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Iv=/%COMP%/g;var YS="%COMP%",K2=`_nghost-${YS}`,J2=`_ngcontent-${YS}`,X2=!0,eF=new P("",{factory:()=>X2}),Tv=new P("");function tF(t){return J2.replace(Iv,t)}function nF(t){return K2.replace(Iv,t)}function ZS(t,e){return e.map(n=>n.replace(Iv,t))}var Ua=class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,n,r,o,i,s,a=null,l=null,c=null){this.eventManager=e,this.sharedStylesHost=n,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=i,this.ngZone=s,this.nonce=a,this.tracingService=l,this.cssVarNamespace=c??"",this.defaultRenderer=new za(e,i,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,n){if(!e||!n)return this.defaultRenderer;typeof ngServerMode<"u"&&ngServerMode&&(n.encapsulation===nt.ShadowDom||n.encapsulation===nt.ExperimentalIsolatedShadowDom)&&(n={...n,encapsulation:nt.Emulated});let r=this.getOrCreateRenderer(e,n);return r instanceof au?r.applyToHost(e):r instanceof Ga&&r.applyStyles(),r}getOrCreateRenderer(e,n){let r=this.rendererByCompId,o=r.get(n.id);if(!o){let i=this.doc,s=this.ngZone,a=this.eventManager,l=this.sharedStylesHost,c=this.removeStylesOnCompDestroy,d=this.tracingService;switch(n.encapsulation){case nt.Emulated:o=new au(a,l,n,this.appId,c,i,s,d,this.cssVarNamespace);break;case nt.ShadowDom:return new su(a,e,n,i,s,this.nonce,d,this.cssVarNamespace,l);case nt.ExperimentalIsolatedShadowDom:return new su(a,e,n,i,s,this.nonce,d,this.cssVarNamespace);default:o=new Ga(a,l,n,c,i,s,d,this.cssVarNamespace);break}r.set(n.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(n){return new(n||t)(Q(Ha),Q(To),Q(fo),Q(eF),Q(Me),Q(we),Q(tc),Q(Kn,8),Q(Tv,8))};static \u0275prov=G({token:t,factory:t.\u0275fac})},za=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,n,r,o,i=""){this.eventManager=e,this.doc=n,this.ngZone=r,this.tracingService=o,this.cssVarNamespace=i}destroy(){}destroyNode=null;createElement(e,n){return n?this.doc.createElementNS(Sv[n]||n,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,n){(qS(e)?e.content:e).appendChild(n)}insertBefore(e,n,r){if(e){let o=qS(e)?e.content:e;if(r!=null&&r.parentNode!==o)throw new L(-5106,!1);o.insertBefore(n,r)}}removeChild(e,n){n.remove()}selectRootElement(e,n){let r=typeof e=="string"?this.doc.querySelector(e):e;if(!r)throw new L(-5104,!1);return n||(r.textContent=""),r}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,n,r,o){if(o){n=o+":"+n;let i=Sv[o];i?e.setAttributeNS(i,n,r):e.setAttribute(n,r)}else e.setAttribute(n,r)}removeAttribute(e,n,r){if(r){let o=Sv[r];o?e.removeAttributeNS(o,n):e.removeAttribute(`${r}:${n}`)}else e.removeAttribute(n)}addClass(e,n){e.classList.add(n)}removeClass(e,n){e.classList.remove(n)}setStyle(e,n,r,o){let i=n.startsWith("--");i&&(n=n.replace("%NS%",this.cssVarNamespace)),i||o&(rn.DashCase|rn.Important)?e.style.setProperty(n,r,o&rn.Important?"important":""):e.style[n]=r}removeStyle(e,n,r){let o=n.startsWith("--");o&&(n=n.replace("%NS%",this.cssVarNamespace)),o||r&rn.DashCase?e.style.removeProperty(n):e.style[n]=""}setProperty(e,n,r){e!=null&&(e[n]=r)}setValue(e,n){e.nodeValue=n}listen(e,n,r,o){if(typeof e=="string"&&(e=Nt().getGlobalEventTarget(this.doc,e),!e))throw new L(-5102,!1);let i=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(e,n,i)),this.eventManager.addEventListener(e,n,i,o)}decoratePreventDefault(e){return n=>{if(n==="__ngUnwrap__")return e;(typeof ngServerMode<"u"&&ngServerMode?this.ngZone.runGuarded(()=>e(n)):e(n))===!1&&n.preventDefault()}}};function qS(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var su=class extends za{hostEl;sharedStylesHost;shadowRoot;constructor(e,n,r,o,i,s,a,l,c){super(e,o,i,a,l),this.hostEl=n,this.sharedStylesHost=c,this.shadowRoot=n.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=r.styles;d=ZS(r.id,d).map(f=>f.replace(/%NS%/g,l));for(let f of d){let h=document.createElement("style");s&&h.setAttribute("nonce",s),h.textContent=f,this.shadowRoot.appendChild(h)}let u=r.getExternalStyles?.();if(u)for(let f of u){let h=Mv(f,o);s&&h.setAttribute("nonce",s),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,n){return super.appendChild(this.nodeOrShadowRoot(e),n)}insertBefore(e,n,r){return super.insertBefore(this.nodeOrShadowRoot(e),n,r)}removeChild(e,n){return super.removeChild(null,n)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Ga=class extends za{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,n,r,o,i,s,a,l,c){super(e,i,s,a,l),this.sharedStylesHost=n,this.removeStylesOnCompDestroy=o;let d=r.styles,u=c?ZS(c,d):d;this.styles=u.map(f=>f.replace(/%NS%/g,l)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&wn.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},au=class extends Ga{contentAttr;hostAttr;constructor(e,n,r,o,i,s,a,l,c){let d=o+"-"+r.id;super(e,n,r,i,s,a,l,c,d),this.contentAttr=tF(d),this.hostAttr=nF(d)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,n){let r=super.createElement(e,n);return super.setAttribute(r,this.contentAttr,""),r}};var cu=class t extends Ra{supportsDOMEvents=!0;static makeCurrent(){pv(new t)}onAndCancel(e,n,r,o){return e.addEventListener(n,r,o),()=>{e.removeEventListener(n,r,o)}}dispatchEvent(e,n){e.dispatchEvent(n)}remove(e){e.remove()}createElement(e,n){return n=n||this.getDefaultDocument(),n.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,n){return n==="window"?window:n==="document"?e:n==="body"?e.body:null}getBaseHref(e){let n=rF();return n==null?null:oF(n)}resetBaseElement(){Wa=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return _v(document.cookie,e)}},Wa=null;function rF(){return Wa=Wa||document.head.querySelector("base"),Wa?Wa.getAttribute("href"):null}function oF(t){return new URL(t,document.baseURI).pathname}var du=class{addToWindow(e){Ve.getAngularTestability=(r,o=!0)=>{let i=e.findTestabilityInTree(r,o);if(i==null)throw new L(5103,!1);return i},Ve.getAllAngularTestabilities=()=>e.getAllTestabilities(),Ve.getAllAngularRootElements=()=>e.getAllRootElements();let n=r=>{let o=Ve.getAllAngularTestabilities(),i=o.length,s=function(){i--,i==0&&r()};o.forEach(a=>{a.whenStable(s)})};Ve.frameworkStabilizers||(Ve.frameworkStabilizers=[]),Ve.frameworkStabilizers.push(n)}findTestabilityInTree(e,n,r){if(n==null)return null;let o=e.getTestability(n);return o??(r?Nt().isShadowRoot(n)?this.findTestabilityInTree(e,n.host,!0):this.findTestabilityInTree(e,n.parentElement,!0):null)}},QS=["alt","control","meta","shift"],iF={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},sF={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},uu=class t extends Ba{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,n,r,o){let i=t.parseEventName(n),s=t.eventCallback(i.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Nt().onAndCancel(e,i.domEventName,s,o))}static parseEventName(e){let n=e.toLowerCase().split("."),r=n.shift();if(n.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(n.pop()),i="",s=n.indexOf("code");if(s>-1&&(n.splice(s,1),i="code."),QS.forEach(l=>{let c=n.indexOf(l);c>-1&&(n.splice(c,1),i+=l+".")}),i+=o,n.length!=0||o.length===0)return null;let a={};return a.domEventName=r,a.fullKey=i,a}static matchEventFullKeyCode(e,n){let r=iF[e.key]||e.key,o="";return n.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),QS.forEach(i=>{if(i!==r){let s=sF[i];s(e)&&(o+=i+".")}}),o+=r,o===n)}static eventCallback(e,n,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>n(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(n){return new(n||t)(Q(Me))};static \u0275prov=G({token:t,factory:t.\u0275fac})};async function kv(t,e,n){let r={rootComponent:t,...aF(e,n)};return(typeof ngJitMode>"u"||ngJitMode)&&typeof fetch=="function"&&await lF(),MS(r)}function aF(t,e){return{platformRef:e?.platformRef,appProviders:[...JS,...t?.providers??[]],platformProviders:KS}}async function lF(){try{return await Od(fetch)}catch(t){console.error(t)}}function cF(){cu.makeCurrent()}function dF(){return new _t}function uF(){return xg(document),document}var KS=[{provide:As,useValue:$S},{provide:ec,useValue:cF,multi:!0},{provide:Me,useFactory:uF}],pF=dv(IS,"browser",KS),$6=new P(""),fF=[{provide:Pi,useClass:du},{provide:Vd,useClass:Eo,deps:[we,So,Pi]},{provide:Eo,useClass:Eo,deps:[we,So,Pi]}],JS=[{provide:Cs,useValue:"root"},{provide:_t,useFactory:dF},{provide:lu,useClass:Bi,multi:!0},{provide:lu,useClass:uu,multi:!0},Ua,{provide:To,useClass:$a},{provide:$a,useExisting:To},Ha,{provide:_o,useExisting:Ua},[]],Nv=class t{constructor(){}static \u0275fac=function(n){return new(n||t)};static \u0275mod=En({type:t});static \u0275inj=$t({providers:[...JS,...fF],imports:[ja,Wd]})};var XS=class t{_doc=_(Me);_dom=Nt();addTag(e,n=!1){return e?this._getOrCreateElement(e,n):null}addTags(e,n=!1){return e.filter(r=>!!r).map(r=>this._getOrCreateElement(r,n))}getTag(e){if(!e)return null;let n=this._doc.querySelector(e1(e));return o1(n)?n:null}getTags(e){if(!e)return[];let n=this._doc.querySelectorAll(e1(e));return n?Array.from(n).filter(r=>o1(r)):[]}updateTag(e,n){n1(e),n??=r1(e);let r=this.getTag(n);return r?(t1(e,r),r):this._getOrCreateElement(e,!0)}removeTag(e){this.removeTagElement(this.getTag(e))}removeTagElement(e){e&&this._dom.remove(e)}_getOrCreateElement(e,n=!1){if(n1(e),!n){let i=r1(e),s=this.getTags(i).filter(a=>gF(e,a))[0];if(s!==void 0)return s}let r=this._dom.createElement("meta");return t1(e,r),this._doc.getElementsByTagName("head")[0].appendChild(r),r}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};function e1(t){return`meta[${t}]`}function t1(t,e){Object.keys(t).forEach(n=>e.setAttribute(Pv(n),t[n]))}function n1(t){for(let e of Object.keys(t))if(Pv(e).toLowerCase().startsWith("on"))throw new L(5203,!1)}function r1(t){let e=t.name?"name":"property";return`${e}=${hF(String(t[e]))}`}function hF(t){return`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function gF(t,e){return Object.keys(t).every(n=>e.getAttribute(Pv(n))===t[n])}function Pv(t){return Object.hasOwn(i1,t)?i1[t]:t}function o1(t){return t?.nodeName.toLowerCase()==="meta"}var i1={httpEquiv:"http-equiv"},s1=class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(n){return new(n||t)(Q(Me))};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})};var a1=class t{namespacePrefix=_(Tv,{optional:!0})??"";namespace(e){return this.namespacePrefix?`--${this.namespacePrefix}${e.substring(2)}`:e}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},l1;(function(t){t[t.NoHttpTransferCache=0]="NoHttpTransferCache",t[t.HttpTransferCacheOptions=1]="HttpTransferCacheOptions",t[t.I18nSupport=2]="I18nSupport",t[t.EventReplay=3]="EventReplay",t[t.IncrementalHydration=4]="IncrementalHydration",t[t.NoIncrementalHydration=5]="NoIncrementalHydration"})(l1||(l1={}));var Av=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:function(n){let r=null;return n?r=new(n||t):r=Q(Ov),r},providedIn:"root"})},Ov=class t extends Av{_doc=_(Me);sanitize(e,n){if(n==null)return null;switch(e){case ae.NONE:return n;case ae.HTML:return Wt(n,"HTML")?rt(n):cd(this._doc,String(n)).toString();case ae.STYLE:return Wt(n,"Style")?rt(n):n;case ae.SCRIPT:if(Wt(n,"Script"))return rt(n);throw new L(5200,!1);case ae.URL:return Wt(n,"URL")?rt(n):pa(String(n));case ae.RESOURCE_URL:if(Wt(n,"ResourceURL"))return rt(n);throw new L(-5201,!1);default:throw new L(5202,!1)}}bypassSecurityTrustHtml(e){return Ng(e)}bypassSecurityTrustStyle(e){return kg(e)}bypassSecurityTrustScript(e){return Ag(e)}bypassSecurityTrustUrl(e){return Og(e)}bypassSecurityTrustResourceUrl(e){return Pg(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};var fu=class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct))};static \u0275dir=oe({type:t})},nr=class t extends fu{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,features:[Z]})},Tn=new P(""),mF={provide:Tn,useExisting:ye(()=>Rv),multi:!0},Rv=class t extends nr{writeValue(e){this.setProperty("checked",e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","checkbox","formControlName","",3,"ngNoCva",""],["input","type","checkbox","formControl","",3,"ngNoCva",""],["input","type","checkbox","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("change",function(i){return r.onChange(i.target.checked)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Ee([mF]),Z]})},vF={provide:Tn,useExisting:ye(()=>Yt),multi:!0};function yF(){let t=Nt()?Nt().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var bF=new P(""),Yt=class t extends fu{_compositionMode;_composing=!1;constructor(e,n,r){super(e,n),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!yF())}writeValue(e){let n=e??"";this.setProperty("value",n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct),U(bF,8))};static \u0275dir=oe({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(n,r){n&1&&M("input",function(i){return r._handleInput(i.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(i){return r._compositionEnd(i.target.value)})},standalone:!1,features:[Ee([vF]),Z]})};function iy(t){return t==null||sy(t)===0}function sy(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var pt=new P(""),Br=new P(""),CF=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Fv=class{static min(e){return b1(e)}static max(e){return C1(e)}static required(e){return x1(e)}static requiredTrue(e){return _1(e)}static email(e){return w1(e)}static minLength(e){return D1(e)}static maxLength(e){return E1(e)}static pattern(e){return S1(e)}static nullValidator(e){return hu()}static compose(e){return A1(e)}static composeAsync(e){return O1(e)}};function b1(t){return e=>{if(e.value==null||t==null)return null;let n=parseFloat(e.value);return!isNaN(n)&&n<t?{min:{min:t,actual:e.value}}:null}}function C1(t){return e=>{if(e.value==null||t==null)return null;let n=parseFloat(e.value);return!isNaN(n)&&n>t?{max:{max:t,actual:e.value}}:null}}function x1(t){return iy(t.value)?{required:!0}:null}function _1(t){return t.value===!0?null:{required:!0}}function w1(t){return iy(t.value)||CF.test(t.value)?null:{email:!0}}function D1(t){return e=>{let n=e.value?.length??sy(e.value);return n===null||n===0?null:n<t?{minlength:{requiredLength:t,actualLength:n}}:null}}function E1(t){return e=>{let n=e.value?.length??sy(e.value);return n!==null&&n>t?{maxlength:{requiredLength:t,actualLength:n}}:null}}function S1(t){if(!t)return hu;let e,n;return typeof t=="string"?(n="",t.charAt(0)!=="^"&&(n+="^"),n+=t,t.charAt(t.length-1)!=="$"&&(n+="$"),e=new RegExp(n)):(n=t.toString(),e=t),r=>{if(iy(r.value))return null;let o=r.value;return e.test(o)?null:{pattern:{requiredPattern:n,actualValue:o}}}}function hu(t){return null}function M1(t){return t!=null}function I1(t){return Ni(t)?gp(t):t}function T1(t){let e={};return t.forEach(n=>{e=n!=null?{...e,...n}:e}),Object.keys(e).length===0?null:e}function N1(t,e){return e.map(n=>n(t))}function xF(t){return!t.validate}function k1(t){return t.map(e=>xF(e)?e:n=>e.validate(n))}function A1(t){if(!t)return null;let e=t.filter(M1);return e.length==0?null:function(n){return T1(N1(n,e))}}function ay(t){return t!=null?A1(k1(t)):null}function O1(t){if(!t)return null;let e=t.filter(M1);return e.length==0?null:function(n){let r=N1(n,e).map(I1);return mp(r).pipe(Zr(T1))}}function ly(t){return t!=null?O1(k1(t)):null}function c1(t,e){return t===null?[e]:Array.isArray(t)?[...t,e]:[t,e]}function P1(t){return t._rawValidators}function R1(t){return t._rawAsyncValidators}function Lv(t){return t?Array.isArray(t)?t:[t]:[]}function gu(t,e){return Array.isArray(t)?t.includes(e):t===e}function d1(t,e){let n=Lv(e);return Lv(t).forEach(o=>{gu(n,o)||n.push(o)}),n}function u1(t,e){return Lv(e).filter(n=>!gu(t,n))}var mu=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=ay(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=ly(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,n){return this.control?this.control.hasError(e,n):!1}getError(e,n){return this.control?this.control.getError(e,n):null}},it=class extends mu{name;get formDirective(){return null}get path(){return null}};var qa="VALID",pu="INVALID",Hi="PENDING",Ya="DISABLED",jr=class{},vu=class extends jr{value;source;constructor(e,n){super(),this.value=e,this.source=n}},Qa=class extends jr{pristine;source;constructor(e,n){super(),this.pristine=e,this.source=n}},Ka=class extends jr{touched;source;constructor(e,n){super(),this.touched=e,this.source=n}},$i=class extends jr{status;source;constructor(e,n){super(),this.status=e,this.source=n}},yu=class extends jr{source;constructor(e){super(),this.source=e}},Oo=class extends jr{source;constructor(e){super(),this.source=e}};function cy(t){return(Au(t)?t.validators:t)||null}function _F(t){return Array.isArray(t)?ay(t):t||null}function dy(t,e){return(Au(e)?e.asyncValidators:t)||null}function wF(t){return Array.isArray(t)?ly(t):t||null}function Au(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function F1(t,e,n){let r=t.controls;if(!(e?Object.keys(r):r).length)throw new L(1e3,"");if(!V1(r,n))throw new L(1001,"")}function L1(t,e,n){t._forEachChild((r,o)=>{if(n[o]===void 0)throw new L(-1002,"")})}var DF=Symbol();var Ui=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=O(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,n){this[DF]=!0,this._assignValidators(e),this._assignAsyncValidators(n)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return Ge(this.statusReactive)}set status(e){Ge(()=>this.statusReactive.set(e))}_status=V(()=>this.statusReactive());statusReactive=O(void 0);get valid(){return this.status===qa}get invalid(){return this.status===pu}get pending(){return this.status===Hi}get disabled(){return this.status===Ya}get enabled(){return this.status!==Ya}get errors(){return Ge(this.errorsReactive)}set errors(e){Ge(()=>this.errorsReactive.set(e))}_errors=V(()=>this.errorsReactive());errorsReactive=O(null);get pristine(){return Ge(this.pristineReactive)}set pristine(e){Ge(()=>this.pristineReactive.set(e))}_pristine=V(()=>this.pristineReactive());pristineReactive=O(!0);get dirty(){return!this.pristine}get touched(){return Ge(this.touchedReactive)}set touched(e){Ge(()=>this.touchedReactive.set(e))}_touched=V(()=>this.touchedReactive());touchedReactive=O(!1);get untouched(){return!this.touched}_events=new kt;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(d1(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(d1(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(u1(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(u1(e,this._rawAsyncValidators))}hasValidator(e){return gu(this._rawValidators,e)}hasAsyncValidator(e){return gu(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let n=this.touched===!1;this.touched=!0;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched({...e,sourceControl:r}),n&&e.emitEvent!==!1&&this._events.next(new Ka(!0,r))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(n=>n.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(n=>n.markAllAsTouched(e))}markAsUntouched(e={}){let n=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(o=>{o.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),n&&e.emitEvent!==!1&&this._events.next(new Ka(!1,r))}markAsDirty(e={}){let n=this.pristine===!0;this.pristine=!1;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty({...e,sourceControl:r}),n&&e.emitEvent!==!1&&this._events.next(new Qa(!1,r))}markAsPristine(e={}){let n=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(o=>{o.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),n&&e.emitEvent!==!1&&this._events.next(new Qa(!0,r))}markAsPending(e={}){this.status=Hi;let n=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new $i(this.status,n)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending({...e,sourceControl:n})}disable(e={}){let n=this._parentMarkedDirty(e.onlySelf);this.status=Ya,this.errors=null,this._forEachChild(o=>{o.disable({...e,onlySelf:!0})}),this._updateValue();let r=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new vu(this.value,r)),this._events.next(new $i(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors({...e,skipPristineCheck:n},this),this._onDisabledChange.forEach(o=>o(!0))}enable(e={}){let n=this._parentMarkedDirty(e.onlySelf);this.status=qa,this._forEachChild(r=>{r.enable({...e,onlySelf:!0})}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors({...e,skipPristineCheck:n},this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,n){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},n),this._parent?._updateTouched({},n))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===qa||this.status===Hi)&&this._runAsyncValidator(r,e.emitEvent)}let n=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new vu(this.value,n)),this._events.next(new $i(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity({...e,sourceControl:n})}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(n=>n._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Ya:qa}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,n){if(this.asyncValidator){this.status=Hi,this._hasOwnPendingAsyncValidator={emitEvent:n!==!1,shouldHaveEmitted:e!==!1};let r=I1(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(o=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(o,{emitEvent:n,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,n={}){this.errors=e,this._updateControlsErrors(n.emitEvent!==!1,this,n.shouldHaveEmitted)}get(e){let n=e;return n==null||(Array.isArray(n)||(n=n.split(".")),n.length===0)?null:n.reduce((r,o)=>r&&r._find(o),this)}getError(e,n){let r=n?this.get(n):this;return r?.errors?r.errors[e]:null}hasError(e,n){return!!this.getError(e,n)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,n,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new $i(this.status,n)),this._parent&&this._parent._updateControlsErrors(e,n,r)}_initObservables(){this.valueChanges=new et,this.statusChanges=new et}_calculateStatus(){return this._allControlsDisabled()?Ya:this.errors?pu:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Hi)?Hi:this._anyControlsHaveStatus(pu)?pu:qa}_anyControlsHaveStatus(e){return this._anyControls(n=>n.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,n){let r=!this._anyControlsDirty(),o=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,n),o&&this._events.next(new Qa(this.pristine,n))}_updateTouched(e={},n){this.touched=this._anyControlsTouched(),this._events.next(new Ka(this.touched,n)),e.onlySelf||this._parent?._updateTouched(e,n)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){Au(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=_F(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=wF(this._rawAsyncValidators)}_updateHasRequiredValidator(){Ge(()=>this._hasRequired.set(this.hasValidator(Fv.required)))}};function V1(t,e){return Object.hasOwn(t,e)}function EF(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function SF(t,e,n,r){switch(n){case"name":t.setAttribute(e,n,r);break;case"disabled":case"readonly":case"required":r?t.setAttribute(e,n,""):t.removeAttribute(e,n);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?t.setAttribute(e,n,r.toString()):t.removeAttribute(e,n);break}}var Vv=class{kind;context;control;message;constructor({kind:e,context:n,control:r}){this.kind=e,this.context=n,this.control=r}},MF=new P(""),qi=new P("",{factory:()=>Ou}),Ou="always";function Pu(t,e){return[...e.path,t]}function bu(t,e,n=Ou){Ru(t,e),e.valueAccessor.writeValue(t.value),(t.disabled||n==="always")&&e.valueAccessor.setDisabledState?.(t.disabled),TF(t,e),kF(t,e),NF(t,e),IF(t,e)}function Cu(t,e,n=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),_u(t,e),t&&(e._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function xu(t,e){t.forEach(n=>{n.registerOnValidatorChange&&n.registerOnValidatorChange(e)})}function IF(t,e){if(e.valueAccessor.setDisabledState){let n=r=>{e.valueAccessor.setDisabledState(r)};t.registerOnDisabledChange(n),e._registerOnDestroy(()=>{t._unregisterOnDisabledChange(n)})}}function Ru(t,e){let n=P1(t);e.validator!==null?t.setValidators(c1(n,e.validator)):typeof n=="function"&&t.setValidators([n]);let r=R1(t);e.asyncValidator!==null?t.setAsyncValidators(c1(r,e.asyncValidator)):typeof r=="function"&&t.setAsyncValidators([r]);let o=()=>t.updateValueAndValidity();xu(e._rawValidators,o),xu(e._rawAsyncValidators,o)}function _u(t,e){let n=!1;if(t!==null){if(e.validator!==null){let o=P1(t);if(Array.isArray(o)&&o.length>0){let i=o.filter(s=>s!==e.validator);i.length!==o.length&&(n=!0,t.setValidators(i))}}if(e.asyncValidator!==null){let o=R1(t);if(Array.isArray(o)&&o.length>0){let i=o.filter(s=>s!==e.asyncValidator);i.length!==o.length&&(n=!0,t.setAsyncValidators(i))}}}let r=()=>{};return xu(e._rawValidators,r),xu(e._rawAsyncValidators,r),n}function TF(t,e){e.valueAccessor.registerOnChange(n=>{t._pendingValue=n,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&j1(t,e)})}function NF(t,e){e.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&j1(t,e),t.updateOn!=="submit"&&t.markAsTouched()})}function j1(t,e){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),e.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function kF(t,e){let n=(r,o)=>{e.valueAccessor.writeValue(r),o&&e.viewToModelUpdate(r)};t.registerOnChange(n),e._registerOnDestroy(()=>{t._unregisterOnChange(n)})}function B1(t,e){t==null,Ru(t,e)}function AF(t,e){return _u(t,e)}function uy(t,e){if(!Object.hasOwn(t,"model"))return!1;let n=t.model;return n.isFirstChange()?!0:!Object.is(e,n.currentValue)}function OF(t){return Object.getPrototypeOf(t.constructor)===nr}function H1(t,e){t._syncPendingControls(),e.forEach(n=>{let r=n.control;r.updateOn==="submit"&&r._pendingChange&&(n.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function PF(t,e){if(!e)return null;Array.isArray(e);let n,r,o;return e.forEach(i=>{i.constructor===Yt?n=i:OF(i)?r=i:o=i}),o||r||n||null}function RF(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function $1(t){return typeof t=="number"?t:parseInt(t,10)}function U1(t){return typeof t=="number"?t:parseFloat(t)}var rr=class t{_validator=hu;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=O(void 0);ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(n);this.enabledReactive.set(r),this._validator=r?this.createValidator(n):hu,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,features:[Gt]})},FF={provide:pt,useExisting:ye(()=>jv),multi:!0},jv=class t extends rr{max;inputName="max";normalizeInput=e=>U1(e);createValidator=e=>C1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","max","","formControlName",""],["input","type","number","max","","formControl",""],["input","type","number","max","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("max",r._enabled?r.max:null)},inputs:{max:"max"},standalone:!1,features:[Ee([FF]),Z]})},LF={provide:pt,useExisting:ye(()=>Bv),multi:!0},Bv=class t extends rr{min;inputName="min";normalizeInput=e=>U1(e);createValidator=e=>b1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[Ee([LF]),Z]})},VF={provide:pt,useExisting:ye(()=>Po),multi:!0},jF={provide:pt,useExisting:ye(()=>Hv),multi:!0},Po=class t extends rr{required;inputName="required";normalizeInput=Pa;createValidator=e=>x1;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(n,r){n&2&&A("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Ee([VF]),Z]})},Hv=class t extends Po{createValidator=e=>_1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","checkbox","required","","formControlName",""],["input","type","checkbox","required","","formControl",""],["input","type","checkbox","required","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("required",r._enabled?"":null)},standalone:!1,features:[Ee([jF]),Z]})},BF={provide:pt,useExisting:ye(()=>$v),multi:!0},$v=class t extends rr{email;inputName="email";normalizeInput=Pa;createValidator=e=>w1;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","email","","formControlName",""],["","email","","formControl",""],["","email","","ngModel",""]],inputs:{email:"email"},standalone:!1,features:[Ee([BF]),Z]})},HF={provide:pt,useExisting:ye(()=>Uv),multi:!0},Uv=class t extends rr{minlength;inputName="minlength";normalizeInput=e=>$1(e);createValidator=e=>D1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","minlength","","formControlName",""],["","minlength","","formControl",""],["","minlength","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("minlength",r._enabled?r.minlength:null)},inputs:{minlength:"minlength"},standalone:!1,features:[Ee([HF]),Z]})},$F={provide:pt,useExisting:ye(()=>zv),multi:!0},zv=class t extends rr{maxlength;inputName="maxlength";normalizeInput=e=>$1(e);createValidator=e=>E1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","maxlength","","formControlName",""],["","maxlength","","formControl",""],["","maxlength","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("maxlength",r._enabled?r.maxlength:null)},inputs:{maxlength:"maxlength"},standalone:!1,features:[Ee([$F]),Z]})},UF={provide:pt,useExisting:ye(()=>Gv),multi:!0},Gv=class t extends rr{pattern;inputName="pattern";normalizeInput=e=>e;createValidator=e=>S1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","pattern","","formControlName",""],["","pattern","","formControl",""],["","pattern","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&A("pattern",r._enabled?r.pattern:null)},inputs:{pattern:"pattern"},standalone:!1,features:[Ee([UF]),Z]})},py={provide:MF,useFactory:()=>{let t=_(an,{self:!0});return{setParseErrors:e=>{t.setParseErrorSource(e)},set onReset(e){t.onReset=e}}}},an=class extends mu{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(n=>{n instanceof Oo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=PF(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,n,r){super(),this.injector=e,this.renderer=n,this.rawValueAccessors=r,this.injector?.get(Ne)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,n=this.injector?.get(Sn);if(!e||!n)return;Ru(e,this);let r=n.markForCheck.bind(n);if(this.subscription=new ht,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange=="function"){let o=(i,s)=>{this.discardPendingCustomValue(e),s&&this.viewToModelUpdate(i),r()};e.registerOnChange(o),this.subscription.add(()=>e._unregisterOnChange(o))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=e.events.subscribe(o=>{o instanceof Oo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,e.listenToCustomControlModel(o=>{let i=this.control;i&&(i._pendingValue=o,i._pendingChange=!0,i._pendingDirty=!0,this.pendingCustomValue=o,this.hasPendingCustomValue=!0,i.updateOn==="change"&&this.updateControlFromCustom(i))}),e.listenToCustomControlOutput("touch",()=>{let o=this.control;o&&(o._pendingTouched=!0,o.updateOn==="blur"&&o._pendingChange&&this.updateControlFromCustom(o),o.updateOn!=="submit"&&o.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=EF(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(o=>o instanceof Po))}updateControlFromCustom(e){let n=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=n),e._pendingDirty&&e.markAsDirty(),e.setValue(n,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let n=this.control,r=this.customControlBindings;if(!n||!r)return;this.hasPendingCustomValue&&!n._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),n._status(),n._errors(),Object.is(r.value,n.value)||(this.discardPendingCustomValue(n),r.value=n.value,e.setCustomControlModelInput(n.value)),this.bindControlProperty(e,r,"touched",n.touched),this.bindControlProperty(e,r,"dirty",n.dirty),this.bindControlProperty(e,r,"valid",n.valid),this.bindControlProperty(e,r,"invalid",n.invalid),this.bindControlProperty(e,r,"pending",n.pending),this.bindControlProperty(e,r,"disabled",n.disabled);let o=this.requiredValidatorViaDi;if(o){let s=this.isRequired;e.setInputOnDirectives("required",s,(a,l)=>l!==o&&a!==s)}else this.bindControlProperty(e,r,"required",this.isRequired);let i=n.errors;if(r.errors!==i){r.errors=i;let s=this._convertErrors(i);e.setInputOnDirectives("errors",s)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,n,r,o){if(n[r]===o)return;n[r]=o;let i=e.setInputOnDirectives(r,o);this.isNativeFormElement&&!i&&(r==="disabled"||r==="required")&&this.renderer&&SF(this.renderer,e.nativeElement,r,o)}_convertErrors(e){if(e===null)return[];let n=this.control;return Object.entries(e).map(([r,o])=>new Vv({context:o,kind:r,control:n}))}setParseErrorSource(e){if(e===void 0)return;let n=null,r=V(()=>{let o=e();return o.length===0?null:o.reduce((i,s)=>(i[s.kind]=s,i),{})});this.parseErrorsValidator=()=>(n=Ge(r),n),wr(()=>{let o=r();o!==n&&(n=o,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Sn)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}},wu=class{_cd;constructor(e){this._cd=e}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var Mn=class t extends wu{constructor(e){super(e)}static \u0275fac=function(n){return new(n||t)(U(an,2))};static \u0275dir=oe({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(n,r){n&2&&R("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[Z]})},Du=class t extends wu{constructor(e){super(e)}static \u0275fac=function(n){return new(n||t)(U(it,10))};static \u0275dir=oe({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(n,r){n&2&&R("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[Z]})},zi=class extends Ui{constructor(e,n,r){super(cy(n),dy(r,n)),this.controls=e,this._initObservables(),this._setUpdateStrategy(n),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,n){let r=this._find(e);return r||(this.controls[e]=n,n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange),n)}addControl(e,n,r={}){this.registerControl(e,n),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,n={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}setControl(e,n,r={}){let o=this._find(e);o&&o._registerOnCollectionChange(()=>{}),delete this.controls[e],n&&this.registerControl(e,n),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,n={}){Ge(()=>{L1(this,!0,e),Object.keys(e).forEach(r=>{F1(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n)})}patchValue(e,n={}){e!=null&&(Object.keys(e).forEach(r=>{let o=this._find(r);o&&o.patchValue(e[r],{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n))}reset(e={},n={}){this._forEachChild((r,o)=>{r.reset(e?e[o]:null,{...n,onlySelf:!0})}),this._updatePristine(n,this),this._updateTouched(n,this),this.updateValueAndValidity(n),n?.emitEvent!==!1&&this._events.next(new Oo(this))}getRawValue(){return this._reduceChildren({},(e,n,r)=>(e[r]=n.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(n,r)=>r._syncPendingControls()?!0:n);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(n=>{let r=this.controls[n];r&&e(r,n)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[n,r]of Object.entries(this.controls))if(this.contains(n)&&e(r))return!0;return!1}_reduceValue(){let e={};return this._reduceChildren(e,(n,r,o)=>((r.enabled||this.disabled)&&(n[o]=r.value),n))}_reduceChildren(e,n){let r=e;return this._forEachChild((o,i)=>{r=n(r,o,i)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return V1(this.controls,e)?this.controls[e]:null}};var Wv=class extends zi{};var zF={provide:it,useExisting:ye(()=>Gi)},Za=Promise.resolve(),Gi=class t extends it{callSetDisabledState;get submitted(){return Ge(this.submittedReactive)}_submitted=V(()=>this.submittedReactive());submittedReactive=O(!1);_directives=new Set;form;ngSubmit=new et;options;constructor(e,n,r){super(),this.callSetDisabledState=r,this.form=new zi({},ay(e),ly(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Za.then(()=>{let n=this._findContainer(e.path);e.control=n.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Za.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Za.then(()=>{let n=this._findContainer(e.path),r=new zi({});B1(r,e),n.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Za.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){Za.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),H1(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new yu(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Br,10),U(qi,8))};static \u0275dir=oe({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(n,r){n&1&&M("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ee([zF]),Z]})};function p1(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function f1(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var Ja=class extends Ui{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,n,r){super(cy(n),dy(r,n)),this._applyFormState(e),this._setUpdateStrategy(n),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Au(n)&&(n.nonNullable||n.initialValueIsDefault)&&(f1(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,n={}){Ge(()=>{this.value=this._pendingValue=e,this._onChange.length&&n.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,n.emitViewToModelChange!==!1)),this.updateValueAndValidity(n)})}patchValue(e,n={}){this.setValue(e,n)}reset(e=this.defaultValue,n={}){this._applyFormState(e),this.markAsPristine(n),this.markAsUntouched(n),this.setValue(this.value,n),n.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,n?.emitEvent!==!1&&this._events.next(new Oo(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){p1(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){p1(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){f1(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var GF=t=>t instanceof Ja,Eu=class t extends it{_parent;ngOnInit(){this._checkParentType(),this.formDirective.addFormGroup(this)}ngOnDestroy(){this.formDirective?.removeFormGroup(this)}get control(){return this.formDirective.getFormGroup(this)}get path(){return Pu(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_checkParentType(){}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,standalone:!1,features:[Z]})};var WF={provide:it,useExisting:ye(()=>qv)},qv=class t extends Eu{name="";constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_checkParentType(){!(this._parent instanceof t)&&this._parent instanceof Gi}static \u0275fac=function(n){return new(n||t)(U(it,5),U(pt,10),U(Br,10))};static \u0275dir=oe({type:t,selectors:[["","ngModelGroup",""]],inputs:{name:[0,"ngModelGroup","name"]},exportAs:["ngModelGroup"],standalone:!1,features:[Ee([WF]),Z]})},Xa=class t extends it{callSetDisabledState;get submitted(){return Ge(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=V(()=>this._submittedReactive());_submittedReactive=O(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new L(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(_u(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);if(!n)throw new L(-1055,!1);return e._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){Cu(e.control||null,e,!1),RF(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,H1(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new yu(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,r=this.form.get(e.path);n!==r&&(Cu(n||null,e),GF(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);B1(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&AF(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Ru(this.form,this),this._oldForm&&_u(this._oldForm,this)}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Br,10),U(qi,8))};static \u0275dir=oe({type:t,features:[Z,Gt]})},qF={provide:it,useExisting:ye(()=>Yv)},Yv=class t extends Xa{form=null;ngSubmit=new et;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","formGroup",""]],hostBindings:function(n,r){n&1&&M("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ee([qF]),Z]})},YF={provide:an,useExisting:ye(()=>ln)},h1=Promise.resolve(),ln=class t extends an{_changeDetectorRef;callSetDisabledState;control=new Ja;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new et;constructor(e,n,r,o,i,s,a,l){super(a,l,o),this._changeDetectorRef=i,this.callSetDisabledState=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let n=e.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),uy(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,bu(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,bu(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){h1.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let n=e.isDisabled.currentValue,r=n!==0&&Pa(n);h1.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Pu(e,this._parent):[e]}static \u0275fac=function(n){return new(n||t)(U(it,9),U(pt,10),U(Br,10),U(Tn,10),U(Sn,8),U(qi,8),U(Oe,8),U(St,8))};static \u0275dir=oe({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[Ee([YF,py]),Z,Gt,ki(null)]})};var Su=class t{static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})},ZF={provide:Tn,useExisting:ye(()=>Zv),multi:!0},Zv=class t extends nr{writeValue(e){let n=e??"";this.setProperty("value",n)}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("input",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Ee([ZF]),Z]})},QF={provide:Tn,useExisting:ye(()=>Kv),multi:!0};var Qv=class t{_accessors=[];add(e,n){this._accessors.push([e,n])}remove(e){for(let n=this._accessors.length-1;n>=0;--n)if(this._accessors[n][1]===e){this._accessors.splice(n,1);return}}select(e){this._accessors.forEach(n=>{this._isSameGroup(n,e)&&n[1]!==e&&n[1].fireUncheck(e.value)})}_isSameGroup(e,n){return e[0].control?e[0]._parent===n._control._parent&&e[1].name===n.name:!1}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},Kv=class t extends nr{_registry;_injector;_state;_control;_fn;setDisabledStateFired=!1;onChange=()=>{};name;formControlName;value;callSetDisabledState=_(qi,{optional:!0})??Ou;constructor(e,n,r,o){super(e,n),this._registry=r,this._injector=o}ngOnChanges(e){let n=this._control?.control;e.value&&n&&this.writeValue(n.value)}ngOnInit(){this._control=this._injector.get(an),this._checkName(),this._registry.add(this._control,this)}ngOnDestroy(){this._registry.remove(this)}writeValue(e){this._state=e===this.value,this.setProperty("checked",this._state)}registerOnChange(e){this._fn=e,this.onChange=()=>{e(this.value),this._registry.select(this)}}setDisabledState(e){(this.setDisabledStateFired||e||this.callSetDisabledState==="whenDisabledForLegacyCode")&&this.setProperty("disabled",e),this.setDisabledStateFired=!0}fireUncheck(e){this.writeValue(e)}_checkName(){this.name&&this.formControlName&&(this.name,this.formControlName),!this.name&&this.formControlName&&(this.name=this.formControlName)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct),U(Qv),U(Oe))};static \u0275dir=oe({type:t,selectors:[["input","type","radio","formControlName","",3,"ngNoCva",""],["input","type","radio","formControl","",3,"ngNoCva",""],["input","type","radio","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("change",function(){return r.onChange()})("blur",function(){return r.onTouched()})},inputs:{name:"name",formControlName:"formControlName",value:"value"},standalone:!1,features:[Ee([QF]),Z,Gt]})},KF={provide:Tn,useExisting:ye(()=>Jv),multi:!0},Jv=class t extends nr{writeValue(e){this.setProperty("value",parseFloat(e))}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","range","formControlName","",3,"ngNoCva",""],["input","type","range","formControl","",3,"ngNoCva",""],["input","type","range","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("change",function(i){return r.onChange(i.target.value)})("input",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Ee([KF]),Z]})},Xv=class extends Ui{constructor(e,n,r){super(cy(n),dy(r,n)),this.controls=e,this._initObservables(),this._setUpdateStrategy(n),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(e){return this.controls[this._adjustIndex(e)]}push(e,n={}){Array.isArray(e)?e.forEach(r=>{this.controls.push(r),this._registerControl(r)}):(this.controls.push(e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}insert(e,n,r={}){this.controls.splice(e,0,n),this._registerControl(n),this.updateValueAndValidity({emitEvent:r.emitEvent})}removeAt(e,n={}){let r=this._adjustIndex(e);r<0&&(r=0),this.controls[r]&&this.controls[r]._registerOnCollectionChange(()=>{}),this.controls.splice(r,1),this.updateValueAndValidity({emitEvent:n.emitEvent})}setControl(e,n,r={}){let o=this._adjustIndex(e);o<0&&(o=0),this.controls[o]&&this.controls[o]._registerOnCollectionChange(()=>{}),this.controls.splice(o,1),n&&(this.controls.splice(o,0,n),this._registerControl(n)),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(e,n={}){Ge(()=>{L1(this,!1,e),e.forEach((r,o)=>{F1(this,!1,o),this.at(o).setValue(r,{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n)})}patchValue(e,n={}){e!=null&&(e.forEach((r,o)=>{this.at(o)&&this.at(o).patchValue(r,{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n))}reset(e=[],n={}){this._forEachChild((r,o)=>{r.reset(e[o],{...n,onlySelf:!0})}),this._updatePristine(n,this),this._updateTouched(n,this),this.updateValueAndValidity(n),n?.emitEvent!==!1&&this._events.next(new Oo(this))}getRawValue(){return this.controls.map(e=>e.getRawValue())}clear(e={}){this.controls.length<1||(this._forEachChild(n=>n._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:e.emitEvent}))}_adjustIndex(e){return e<0?e+this.length:e}_syncPendingControls(){let e=this.controls.reduce((n,r)=>r._syncPendingControls()?!0:n,!1);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){this.controls.forEach((n,r)=>{e(n,r)})}_updateValue(){this.value=this.controls.filter(e=>e.enabled||this.disabled).map(e=>e.value)}_anyControls(e){return this.controls.some(n=>n.enabled&&e(n))}_setUpControls(){this._forEachChild(e=>this._registerControl(e))}_allControlsDisabled(){for(let e of this.controls)if(e.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(e){e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)}_find(e){return this.at(e)??null}};var JF={provide:it,useExisting:ye(()=>ey)},ey=class t extends Xa{form=null;ngSubmit=new et;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","formArray",""]],hostBindings:function(n,r){n&1&&M("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formArray","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Ee([JF]),Z]})},z1=new P(""),XF={provide:an,useExisting:ye(()=>ty)},ty=class t extends an{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new et;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,o,i,s,a){super(a,s,r),this._ngModelWarningConfig=o,this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){if(this._isControlChanged(e)){let n=e.form.previousValue;n&&(Cu(n,this,!1),this.removeParseErrorsValidator(n)),this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,bu(this.form,this,this.callSetDisabledState)),this.form.updateValueAndValidity({emitEvent:!1})}uy(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&Cu(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return Object.hasOwn(e,"form")}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Br,10),U(Tn,10),U(z1,8),U(qi,8),U(St,8),U(Oe,8))};static \u0275dir=oe({type:t,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[Ee([XF,py]),Z,Gt,ki(null)]})},eL={provide:it,useExisting:ye(()=>Mu)},Mu=class t extends Eu{name=null;constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_checkParentType(){G1(this._parent)}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Br,10))};static \u0275dir=oe({type:t,selectors:[["","formGroupName",""]],inputs:{name:[0,"formGroupName","name"]},standalone:!1,features:[Ee([eL]),Z]})},tL={provide:it,useExisting:ye(()=>Iu)},Iu=class t extends it{_parent;name=null;constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}ngOnInit(){G1(this._parent),this.formDirective.addFormArray(this)}ngOnDestroy(){this.formDirective?.removeFormArray(this)}get control(){return this.formDirective.getFormArray(this)}get formDirective(){return this._parent?this._parent.formDirective:null}get path(){return Pu(this.name==null?this.name:this.name.toString(),this._parent)}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Br,10))};static \u0275dir=oe({type:t,selectors:[["","formArrayName",""]],inputs:{name:[0,"formArrayName","name"]},standalone:!1,features:[Ee([tL]),Z]})};function G1(t){return!(t instanceof Mu)&&!(t instanceof Xa)&&!(t instanceof Iu)}var nL={provide:an,useExisting:ye(()=>ny)},ny=class t extends an{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new et;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,o,i,s,a){super(a,s,o),this._ngModelWarningConfig=i,this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_setupWithForm(e,n){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,bu(e,this,n))}ngOnChanges(e){this._added||this._setUpControl(),uy(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return Pu(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){if(this.isCustomControlBased){if(!this.control){let n=this.formDirective?.getControl(this);if(!n)return;this.control=n}super.ngControlUpdate(e)}}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Br,10),U(Tn,10),U(z1,8),U(St,8),U(Oe,8))};static \u0275dir=oe({type:t,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[Ee([nL,py]),Z,Gt,ki(null)]})};var rL={provide:Tn,useExisting:ye(()=>Wi),multi:!0};function W1(t,e){return t==null?`${e}`:(e&&typeof e=="object"&&(e="Object"),`${t}: ${e}`.slice(0,50))}function oL(t){return t.split(":")[0]}var Wi=class t extends nr{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;appRefInjector=_(Mt).injector;destroyRef=_(Ne);cdr=_(Sn);_queuedWrite=!1;_writeValueAfterRender(){this._queuedWrite||this.appRefInjector.destroyed||(this._queuedWrite=!0,ma({write:()=>{this.destroyRef.destroyed||(this._queuedWrite=!1,this.writeValue(this.value))}},{injector:this.appRefInjector}))}writeValue(e){this.cdr.markForCheck(),this.value=e;let n=this._getOptionId(e),r=W1(n,e);this.setProperty("value",r)}registerOnChange(e){this.onChange=n=>{this.value=this._getOptionValue(n),e(this.value)}}_registerOption(){return(this._idCounter++).toString()}_getOptionId(e){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n),e))return n;return null}_getOptionValue(e){let n=oL(e);return this._optionMap.has(n)?this._optionMap.get(n):e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["select","formControlName","",3,"multiple","",3,"ngNoCva",""],["select","formControl","",3,"multiple","",3,"ngNoCva",""],["select","ngModel","",3,"multiple","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("change",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Ee([rL]),Z]})},Tu=class t{_element;_renderer;_select;id;constructor(e,n,r){this._element=e,this._renderer=n,this._select=r,this._select&&(this.id=this._select._registerOption())}set ngValue(e){this._select!=null&&(this._select._optionMap.set(this.id,e),this._setElementValue(W1(this.id,e)),this._select._writeValueAfterRender())}set value(e){this._setElementValue(e),this._select?._writeValueAfterRender()}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}ngOnDestroy(){this._select?._optionMap.delete(this.id),this._select?._writeValueAfterRender()}static \u0275fac=function(n){return new(n||t)(U(ct),U(St),U(Wi,9))};static \u0275dir=oe({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})},g1=Symbol("negativeZero"),iL={provide:Tn,useExisting:ye(()=>Nu),multi:!0};function m1(t,e){return t==null?`${e}`:(typeof e=="string"&&(e=`'${e}'`),e&&typeof e=="object"&&(e="Object"),`${t}: ${e}`.slice(0,50))}function sL(t){return t.split(":")[0]}var Nu=class t extends nr{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;writeValue(e){this.value=e;let n;if(Array.isArray(e)){let r=this._getOptionIds(e);n=(o,i)=>{o._setSelected(r.has(i))}}else n=r=>{r._setSelected(!1)};this._optionMap.forEach(n)}registerOnChange(e){this.onChange=n=>{let r=[],o=n.selectedOptions;if(o!==void 0){let i=o;for(let s=0;s<i.length;s++){let a=i[s],l=this._getOptionValue(a.value);r.push(l)}}else{let i=n.options;for(let s=0;s<i.length;s++){let a=i[s];if(a.selected){let l=this._getOptionValue(a.value);r.push(l)}}}this.value=r,e(r)}}_registerOption(e){let n=(this._idCounter++).toString();return this._optionMap.set(n,e),n}_getOptionIds(e){if(this._compareWith!==Object.is||e.length<2)return new Set(e.map(o=>this._getOptionId(o)).filter(o=>o!==null));let n=new Set;e.forEach(o=>n.add(o===0&&Object.is(o,-0)?g1:o));let r=new Set;for(let[o,i]of this._optionMap){if(n.size===0)break;let s=i._value,a=s===0&&Object.is(s,-0)?g1:s;n.delete(a)&&r.add(o)}return r}_getOptionId(e){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n)._value,e))return n;return null}_getOptionValue(e){let n=sL(e);return this._optionMap.has(n)?this._optionMap.get(n)._value:e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["select","multiple","","formControlName","",3,"ngNoCva",""],["select","multiple","","formControl","",3,"ngNoCva",""],["select","multiple","","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&M("change",function(i){return r.onChange(i.target)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Ee([iL]),Z]})},ku=class t{_element;_renderer;_select;id;_value;constructor(e,n,r){this._element=e,this._renderer=n,this._select=r,this._select&&(this.id=this._select._registerOption(this))}set ngValue(e){this._select!=null&&(this._value=e,this._setElementValue(m1(this.id,e)),this._select.writeValue(this._select.value))}set value(e){this._select?(this._value=e,this._setElementValue(m1(this.id,e)),this._select.writeValue(this._select.value)):this._setElementValue(e)}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}_setSelected(e){this._renderer.setProperty(this._element.nativeElement,"selected",e)}ngOnDestroy(){this._select&&(this._select._optionMap.delete(this.id),this._select.writeValue(this._select.value))}static \u0275fac=function(n){return new(n||t)(U(ct),U(St),U(Nu,9))};static \u0275dir=oe({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})};var ry=class t{static \u0275fac=function(n){return new(n||t)};static \u0275mod=En({type:t});static \u0275inj=$t({})};function v1(t){return!!t&&(t.asyncValidators!==void 0||t.validators!==void 0||t.updateOn!==void 0)}var oy=class t{useNonNullable=!1;get nonNullable(){let e=new t;return e.useNonNullable=!0,e}group(e,n=null){let r=this._reduceControls(e),o={};return v1(n)?o=n:n!==null&&(o.validators=n.validator,o.asyncValidators=n.asyncValidator),new zi(r,o)}record(e,n=null){let r=this._reduceControls(e);return new Wv(r,n)}control(e,n,r){let o={};return this.useNonNullable?(v1(n)?o=n:(o.validators=n,o.asyncValidators=r),new Ja(e,{...o,nonNullable:!0})):new Ja(e,n,r)}array(e,n,r){let o=e.map(i=>this._createControl(i));return new Xv(o,n,r)}_reduceControls(e){let n={};return Object.keys(e).forEach(r=>{n[r]=this._createControl(e[r])}),n}_createControl(e){if(e instanceof Ja)return e;if(e instanceof Ui)return e;if(Array.isArray(e)){let n=e[0],r=e.length>1?e[1]:null,o=e.length>2?e[2]:null;return this.control(n,r,o)}else return this.control(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})};var y1=class t extends oy{group(e,n=null){return super.group(e,n)}control(e,n,r){return super.control(e,n,r)}array(e,n,r){return super.array(e,n,r)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Te({token:t,factory:t.\u0275fac})},In=class t{static withConfig(e){return{ngModule:t,providers:[{provide:qi,useValue:e.callSetDisabledState??Ou}]}}static \u0275fac=function(n){return new(n||t)};static \u0275mod=En({type:t});static \u0275inj=$t({imports:[ry]})};var q1="vex.rolodex.pinnedIds.v1",Y1="vex.rolodex.pinnedNodes.v1",Z1="vex.rolodex.theme.v1",Q1="vex.rolodex.uiSize.v1",K1="vex.rolodex.animations.v1",J1="vex.rolodex.hudStyle.v1",X1="vex.rolodex.bottomCascade.v1",Ro=3,Yi=[460,480,560,620],Ye=class t{pinnedIds=O(this.loadInitialPins());pinnedCardsMap=O(this.loadInitialPinnedNodes());shakingPinId=O(null);toasts=O([]);liveAnnouncement=O("");clockNow=O(new Date);themePreference=O(this.loadInitialThemePreference());theme=O(this.resolveTheme(this.themePreference()));animationsEnabled=O(this.loadInitialAnimations());uiSize=O(this.loadInitialUISize());hudStyle=O(this.loadInitialHUDStyle());bottomCascadeDirection=O(this.loadInitialBottomCascade());anchorMode=O("top");stayAwake=O(!1);destroyRef=_(Ne);nextToastId=1;shakeTimer=null;constructor(){if(this.applyThemeAttr(this.theme()),this.applyMotionAttr(this.animationsEnabled()),typeof window<"u"){let e=setInterval(()=>{this.clockNow.set(new Date)},3e4),n=window.matchMedia?.("(prefers-color-scheme: dark)"),r=o=>{if(this.themePreference()==="system"){let i=o.matches?"dark":"light";this.theme.set(i),this.applyThemeAttr(i)}};n?.addEventListener?.("change",r),this.destroyRef.onDestroy(()=>{clearInterval(e),this.shakeTimer&&clearTimeout(this.shakeTimer),n?.removeEventListener?.("change",r)})}}hydrateFromPrefs(e){(e.hudStyle==="classic"||e.hudStyle==="floating-deck")&&this.setHUDStyle(e.hudStyle),(e.bottomCascadeDirection==="up"||e.bottomCascadeDirection==="down")&&this.setBottomCascadeDirection(e.bottomCascadeDirection),e.uiSize&&Yi.includes(e.uiSize)&&this.setUISize(e.uiSize),(e.theme==="light"||e.theme==="dark"||e.theme==="system")&&this.setThemePreference(e.theme),typeof e.animationsEnabled=="boolean"&&this.setAnimationsEnabled(e.animationsEnabled),typeof e.stayAwake=="boolean"&&this.stayAwake.set(e.stayAwake)}setHUDStyle(e){let n=e==="floating-deck"?"floating-deck":"classic";this.hudStyle.set(n);try{localStorage.setItem(J1,n)}catch{}}setBottomCascadeDirection(e){let n=e==="down"?"down":"up";this.bottomCascadeDirection.set(n);try{localStorage.setItem(X1,n)}catch{}}setAnchorMode(e){let n=(e??"").toLowerCase().trim();n==="bottom"||n==="up"?this.anchorMode.set("bottom"):n==="center"?this.anchorMode.set("center"):this.anchorMode.set("top")}setThemePreference(e){this.themePreference.set(e);let n=this.resolveTheme(e);this.theme.set(n),this.applyThemeAttr(n);try{localStorage.setItem(Z1,e)}catch{}}toggleTheme(){let e=this.theme()==="light"?"dark":"light";this.setThemePreference(e)}setAnimationsEnabled(e){this.animationsEnabled.set(e),this.applyMotionAttr(e);try{localStorage.setItem(K1,e?"on":"off")}catch{}}setUISize(e){let n=Yi.includes(e)?e:480;this.uiSize.set(n);try{localStorage.setItem(Q1,String(n))}catch{}}setStayAwake(e){this.stayAwake.set(e)}isMotionReduced(){return!!(!this.animationsEnabled()||typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)}isPinned(e){return this.pinnedIds().includes(e)}togglePin(e){let n=typeof e=="string"?e:e.id,r=typeof e=="string"?null:e,o=this.pinnedIds();if(o.includes(n)){let s=o.filter(a=>a!==n);return this.pinnedIds.set(s),this.savePins(s),this.pinnedCardsMap.update(a=>{if(!(n in a))return a;let l={...a};return delete l[n],this.savePinnedNodes(l),l}),this.showToast("Card unpinned","info"),!1}if(o.length>=Ro)return this.triggerPinShake(n),this.showToast(`Pin limit reached (max ${Ro} cards). Unpin one first.`,"warn"),!1;let i=[...o,n];return this.pinnedIds.set(i),this.savePins(i),r&&this.pinnedCardsMap.update(s=>{let a={...s,[n]:r};return this.savePinnedNodes(a),a}),this.showToast(`Pinned to top (${i.length}/${Ro})`,"info"),!0}syncPinnedCards(e){let n=new Set(this.pinnedIds());if(n.size===0||e.length===0)return;let r=!1,o={...this.pinnedCardsMap()};for(let i of e)n.has(i.id)&&(o[i.id]=i,r=!0);r&&(this.pinnedCardsMap.set(o),this.savePinnedNodes(o))}async copyText(e,n){let r=(n??"").trim();if(r)try{if(typeof navigator<"u"&&navigator.clipboard?.writeText)await navigator.clipboard.writeText(r);else{let i=document.createElement("textarea");i.value=r,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}let o=r.length>64?`${r.slice(0,61)}\u2026`:r;this.showToast(`Copied ${e}: ${o}`,"info")}catch{this.showToast(`Ready to copy ${e}`,"warn")}}openExternalUrl(e){let n=(e??"").trim();n&&typeof window<"u"&&window.open(n,"_blank","noopener,noreferrer")}showToast(e,n="info"){let r=this.nextToastId++;this.toasts.update(o=>[...o.slice(-2),{id:r,text:e,tone:n}]),this.announce(e),setTimeout(()=>{this.dismissToast(r)},3400)}dismissToast(e){this.toasts.update(n=>n.filter(r=>r.id!==e))}isClockChip(e){if(!e||!e.includes("/")||e.includes(" "))return!1;try{return new Intl.DateTimeFormat("en-GB",{timeZone:e}),!0}catch{return!1}}formatClockChip(e){if(!e||!e.includes("/")||e.includes(" "))return e;try{return new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:e}).format(this.clockNow())}catch{return e}}applyThemeAttr(e){typeof document<"u"&&document.documentElement.setAttribute("data-theme",e)}applyMotionAttr(e){typeof document<"u"&&(e?document.documentElement.removeAttribute("data-motion"):document.documentElement.setAttribute("data-motion","off"))}resolveTheme(e){return e==="light"||e==="dark"?e:typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}loadInitialThemePreference(){if(typeof localStorage<"u")try{let e=localStorage.getItem(Z1);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}loadInitialAnimations(){if(typeof localStorage<"u")try{if(localStorage.getItem(K1)==="off")return!1}catch{}return!0}loadInitialUISize(){if(typeof localStorage<"u")try{let e=Number(localStorage.getItem(Q1));if(e===460||e===480||e===560||e===620)return e}catch{}return 480}loadInitialHUDStyle(){if(typeof localStorage<"u")try{let e=localStorage.getItem(J1);if(e==="classic"||e==="floating-deck")return e}catch{}return"classic"}loadInitialBottomCascade(){if(typeof localStorage<"u")try{let e=localStorage.getItem(X1);if(e==="up"||e==="down")return e}catch{}return"up"}triggerPinShake(e){this.shakeTimer&&clearTimeout(this.shakeTimer),this.shakingPinId.set(e),this.shakeTimer=setTimeout(()=>{this.shakingPinId.set(null)},420)}announce(e){let n=typeof document<"u"?document:null;if(n&&typeof n.ariaNotify=="function")try{n.ariaNotify(e);return}catch{}this.liveAnnouncement.set(""),setTimeout(()=>this.liveAnnouncement.set(e),16)}loadInitialPins(){if(typeof localStorage>"u")return[];try{let e=localStorage.getItem(q1);if(!e)return[];let n=JSON.parse(e);if(Array.isArray(n))return n.filter(r=>typeof r=="string").slice(0,Ro)}catch{}return[]}savePins(e){try{localStorage.setItem(q1,JSON.stringify(e))}catch{}}loadInitialPinnedNodes(){if(typeof localStorage>"u")return{};try{let e=localStorage.getItem(Y1);if(!e)return{};let n=JSON.parse(e);if(n&&typeof n=="object"&&!Array.isArray(n)){let r={};for(let[o,i]of Object.entries(n))i&&typeof i=="object"&&"id"in i&&"layout"in i&&(r[o]=i);return r}}catch{}return{}}savePinnedNodes(e){try{localStorage.setItem(Y1,JSON.stringify(e))}catch{}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})};var st=class t{isDesktop=O(!1);runtimePromise=null;sessionPrefs={onboardingCompleted:!1,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1,launchAtLogin:!1};async getRuntime(){return this.runtimePromise?this.runtimePromise:(this.runtimePromise=(async()=>{try{let n=await import("/wails/runtime.js");if(n?.Call?.ByName)return this.isDesktop.set(!0),n}catch{}return this.isDesktop.set(!1),null})(),this.runtimePromise)}async call(e,...n){let r=await this.getRuntime();return r?.Call?.ByName?await r.Call.ByName(`main.AppService.${e}`,...n):null}async getAppInfo(){return await this.call("GetAppInfo")??{name:"Vex",version:"0.2.0"}}async getUserPrefs(){return await this.call("GetUserPrefs")??{...this.sessionPrefs}}async setUserPrefs(e){this.sessionPrefs={...e},await this.call("SetUserPrefs",e)}async searchRolodex(e,n=10){return await this.call("SearchRolodex",e,n)??[]}async listRecentCards(e=6){return await this.call("ListRecentCards",e)??[]}async recordCardUsed(e){let n=(e??"").trim();n&&await this.call("RecordCardUsed",n)}async clearRecentCards(){await this.call("ClearRecentCards")}async listCollections(){return await this.call("ListCollections")??[]}async getLogInfo(){return this.call("GetLogInfo")}async listModules(){return await this.call("ListModules")??[]}async listStarterModules(){return await this.call("ListStarterModules")??[]}async installStarterModules(e){return await this.call("InstallStarterModules",e)??[]}async setEnabledModules(e){return await this.call("SetEnabledModules",e)??[]}async deleteModule(e){return await this.call("DeleteModule",e)??[]}async importModuleJSON(e){return this.call("ImportModuleJSON",e)}async exportModuleJSON(e){return await this.call("ExportModuleJSON",e)??"{}"}async listPatternRules(){return await this.call("ListPatternRules")??[]}async upsertPatternRule(e){return await this.call("UpsertPatternRule",e)??[]}async deletePatternRule(e){return await this.call("DeletePatternRule",e)??[]}async fetchPatternLiveHTTP(e,n){return this.call("FetchPatternLiveHTTP",e,n)}async probeCLIAuth(){return await this.call("ProbeCLIAuth")??[]}async getConfiguredMCPServers(){return await this.call("GetConfiguredMCPServers")??[]}async listMCPServers(){return await this.call("ListMCPServers")??[]}async connectMCPServer(e){return this.call("ConnectMCPServer",e)}async disconnectMCPServer(e){await this.call("DisconnectMCPServer",e)}async testMCPServer(e){return this.call("TestMCPServer",e)}async testPatternRule(e,n){let r=await this.call("TestPatternRule",e,n);if(r!==null)return r;let o=n;for(let c of e.normalize??[])switch(c.toLowerCase()){case"trim":o=o.trim();break;case"uppercase":case"upper":o=o.toUpperCase();break;case"lowercase":case"lower":o=o.toLowerCase();break;case"strip-spaces":o=o.replace(/\s+/g,"");break;case"strip-dashes":o=o.replace(/-/g,"");break}let s=new RegExp(e.regex.replace(/\(\?P<([^>]+)>/g,"(?<$1>"),e.caseInsensitive?"i":"").exec(o);if(!s)return null;let a=c=>c.replace(/\{\{\s*([^}]+?)\s*\}\}/g,(d,u)=>{if(u==="match"||u==="0")return s[0];if(u.startsWith("lookup.")){let f=u.slice(7),h=s.groups?.[f]??"";return e.lookups?.[f]?.[h]??h}return s.groups?.[u]??""}),l=(e.segments??[]).map(c=>({value:a(c.value),role:a(c.role),meaning:a(c.meaning),tone:c.tone}));return{id:`preview-${e.id}`,layout:e.layout??"segments",icon:e.icon??"\u{1F9E9}",title:a(e.titleTemplate),chips:(e.chips??[{label:e.id,tone:"blue"}]).map(c=>({...c,label:a(c.label)})),data:{segments:l,explanation:e.explanationTemplate?a(e.explanationTemplate):""},defaultExpanded:!0,pinnable:!1}}async getStayAwake(){return await this.call("GetStayAwake")??!!this.sessionPrefs.stayAwake}async setStayAwake(e){this.sessionPrefs={...this.sessionPrefs,stayAwake:e},await this.call("SetStayAwake",e)}async getLaunchAtLogin(){return await this.call("GetLaunchAtLogin")??!!this.sessionPrefs.launchAtLogin}async setLaunchAtLogin(e){return this.sessionPrefs={...this.sessionPrefs,launchAtLogin:e},await this.call("SetLaunchAtLogin",e)??e}async getAnchorMode(){let e=await this.call("GetAnchorMode");return e==="bottom"||e==="up"?"bottom":e==="center"?"center":"top"}async openStudio(e="preferences"){await this.call("OpenStudio",e)}async upsertCard(e){return this.call("UpsertCard",e)}onEvent(e,n){let r=!1,o=null,i=a=>{if(a&&typeof a=="object"&&"data"in a){let l=a.data;return Array.isArray(l)&&l.length===1?l[0]:l}return a},s=(typeof window<"u"?window.wails:void 0)?.Events?.On;if(typeof s=="function"){let a=s(e,l=>{r||n(i(l))});return typeof a=="function"&&(o=a),()=>{r=!0,o?.()}}return this.getRuntime().then(a=>{if(r||!a?.Events?.On)return;let l=a.Events.On(e,c=>{r||n(i(c))});typeof l=="function"&&(o=l)}),()=>{r=!0,o?.()}}async hideWindow(){await this.call("HideWindow")}async resizeWindow(e,n){await this.call("ResizeWindow",Math.ceil(e),Math.ceil(n))}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})};var Ze=class t{node=sn.required();depth=sn(0);copyValue=Fr();state=_(Ye);bridge=_(st);triggerCopy(e,n){this.copyValue.emit({label:e,value:n}),this.state.copyText(e,n),this.bridge.recordCardUsed(this.node().id)}openExternal(e){this.state.openExternalUrl(e),this.bridge.recordCardUsed(this.node().id)}static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,inputs:{node:[1,"node"],depth:[1,"depth"]},outputs:{copyValue:"copyValue"}})};var aL=(t,e)=>e.primary+t,lL=(t,e)=>e.label+e.value+t;function cL(t,e){if(t&1&&Ct(0,"span",10),t&2){let n=y();A("data-dot",n.dot)}}function dL(t,e){if(t&1&&(w(0,"span",5),N(1,cL,1,1,"span",10),g(2),D()),t&2){let n=e;A("data-tone",n.tone||"neutral"),p(),k(n.dot?1:-1),p(),K(" ",n.label," ")}}function uL(t,e){if(t&1&&(w(0,"div",7),g(1),D()),t&2){let n=y().$implicit;p(),F(n.subtitle)}}function pL(t,e){if(t&1&&Ct(0,"span",10),t&2){let n=y().$implicit;A("data-dot",n.dot)}}function fL(t,e){t&1&&(w(0,"span",12),g(1,"\u2197"),D())}function hL(t,e){if(t&1){let n=j();w(0,"button",11),pe("click",function(){let o=E(n).$implicit,i=y().$implicit,s=y();return S(s.runRowAction(i,o))}),N(1,pL,1,1,"span",10),w(2,"span"),g(3),D(),N(4,fL,2,0,"span",12),D()}if(t&2){let n=e.$implicit,r=y().$implicit,o=y();R("has-dot",!!n.dot),A("data-tone",n.tone||"neutral")("aria-label",o.actionAriaLabel(r,n)),p(),k(n.dot?1:-1),p(2),F(n.label),p(),k(n.type==="open_url"&&!n.label.includes("\u2197")?4:-1)}}function gL(t,e){if(t&1&&(w(0,"div",1)(1,"div",3)(2,"div",4),N(3,dL,3,3,"span",5),w(4,"span",6),g(5),D()(),N(6,uL,2,1,"div",7),D(),w(7,"div",8),q(8,hL,5,7,"button",9,lL),D()()),t&2){let n,r=e.$implicit;p(3),k((n=r.badge)?3:-1,n),p(),R("font-mono",r.mono),p(),F(r.primary),p(),k(r.subtitle?6:-1),p(2),Y(r.actions)}}function mL(t,e){t&1&&(w(0,"p",2),g(1,"No action rows configured."),D())}var Lu=class t extends Ze{rows=V(()=>{let e=this.node().data?.rows;return Array.isArray(e)?e:[]});runRowAction(e,n){if(n.type==="open_url"){this.openExternal(n.value);return}let r=e.badge?.label?`${e.badge.label} ${n.label}`:n.label;this.triggerCopy(r,n.value)}actionAriaLabel(e,n){return`${n.type==="open_url"?"Open":"Copy"} ${e.primary} (${n.label})`}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-action-list-card"]],features:[Z],decls:4,vars:1,consts:[["role","list",1,"action-list"],["role","listitem",1,"action-row"],[1,"empty-note"],[1,"row-identity"],[1,"row-headline"],[1,"row-badge"],[1,"row-primary"],[1,"row-subtitle"],[1,"row-actions"],["type","button",1,"row-action-btn",3,"has-dot"],["aria-hidden","true",1,"stoplight-dot"],["type","button",1,"row-action-btn",3,"click"],["aria-hidden","true",1,"open-glyph"]],template:function(n,r){n&1&&(w(0,"div",0),q(1,gL,10,5,"div",1,aL),N(3,mL,2,0,"p",2),D()),n&2&&(p(),Y(r.rows()),p(2),k(r.rows().length===0?3:-1))},styles:[`.action-list[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .action-row[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px 10px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
      }
      
      .row-identity[_ngcontent-%COMP%] {
        flex: 1 1 180px;
        min-width: 165px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .row-headline[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .row-badge[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 1.5px 7px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.02em;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%chip-neutral-text);
        white-space: nowrap;
        flex-shrink: 0;
      }
      .row-badge[data-tone='green'][_ngcontent-%COMP%], 
   .row-action-btn[data-tone='green'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .row-badge[data-tone='amber'][_ngcontent-%COMP%], 
   .row-action-btn[data-tone='amber'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        border-color: var(--%NS%chip-amber-border);
        color: var(--%NS%chip-amber-text);
      }
      .row-badge[data-tone='red'][_ngcontent-%COMP%], 
   .row-action-btn[data-tone='red'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-red-bg);
        border-color: var(--%NS%chip-red-border);
        color: var(--%NS%chip-red-text);
      }
      .row-badge[data-tone='blue'][_ngcontent-%COMP%], 
   .row-action-btn[data-tone='blue'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .row-primary[_ngcontent-%COMP%] {
        font-size: 12.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
        line-height: 1.3;
        min-width: 0;
        overflow-wrap: break-word;
      }
      .row-primary.font-mono[_ngcontent-%COMP%] {
        font-size: 12px;
        word-break: break-all;
      }
      .row-subtitle[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-muted);
        line-height: 1.3;
      }
      .row-actions[_ngcontent-%COMP%] {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
        margin-inline-start: auto;
      }
      .row-action-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-block-size: 24px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, filter 0.14s ease;
      }
      .row-action-btn.has-dot[_ngcontent-%COMP%] {
        border-radius: 999px;
        font-weight: 700;
      }
      .row-action-btn[data-tone='neutral'][_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .row-action-btn[_ngcontent-%COMP%]:not([data-tone='neutral']):hover {
        filter: brightness(0.95);
      }
      .stoplight-dot[_ngcontent-%COMP%] {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .stoplight-dot[data-dot='green'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-green);
      }
      .stoplight-dot[data-dot='amber'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-amber);
      }
      .stoplight-dot[data-dot='red'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-red);
      }
      .open-glyph[_ngcontent-%COMP%] {
        font-size: 10.5px;
        opacity: 0.85;
      }
      .empty-note[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
      }`]})};var vL=(t,e)=>e.label+e.value+t;function yL(t,e){if(t&1){let n=j();w(0,"button",8),pe("click",function(){let o=E(n).$implicit,i=y(2);return S(i.triggerCopy(o.label,o.value))}),w(1,"span",9),g(2),D(),w(3,"span",10),g(4),D()()}if(t&2){let n=e.$implicit;A("aria-label","Copy "+n.label+" "+n.value),p(2),F(n.label),p(2),F(n.value)}}function bL(t,e){if(t&1&&(w(0,"div",6),q(1,yL,5,3,"button",7,vL),D()),t&2){let n=y();p(),Y(n.equivalents())}}var Vu=class t extends Ze{inputText=V(()=>this.node().data?.input||this.node().title);outputText=V(()=>this.node().data?.output||"");equivalents=V(()=>{let e=this.node().data?.equivalents;return Array.isArray(e)?e:[]});static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-convert-card"]],features:[Z],decls:11,vars:4,consts:[[1,"conv-wrap"],[1,"conv-strip"],[1,"conv-input","font-mono"],["aria-hidden","true",1,"conv-arrow"],[1,"conv-output","font-mono"],["type","button",1,"copy-btn",3,"click"],[1,"equiv-row"],["type","button",1,"equiv-chip"],["type","button",1,"equiv-chip",3,"click"],[1,"eq-label"],[1,"eq-val","font-mono"]],template:function(n,r){n&1&&(w(0,"div",0)(1,"div",1)(2,"span",2),g(3),D(),w(4,"span",3),g(5,"\u21C4"),D(),w(6,"span",4),g(7),D(),w(8,"button",5),pe("click",function(){return r.triggerCopy("Converted Value",r.outputText())}),g(9," Copy "),D()(),N(10,bL,3,0,"div",6),D()),n&2&&(p(3),F(r.inputText()),p(4),F(r.outputText()),p(),A("aria-label","Copy "+r.outputText()),p(2),k(r.equivalents().length>0?10:-1))},styles:[`.conv-wrap[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .conv-strip[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 11px;
        border-radius: 9px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
      }
      .conv-input[_ngcontent-%COMP%] {
        font-size: 13px;
        font-weight: 600;
        color: var(--%NS%text-secondary);
      }
      .conv-arrow[_ngcontent-%COMP%] {
        color: var(--%NS%accent);
        font-weight: 700;
        font-size: 14px;
        flex-shrink: 0;
      }
      .conv-output[_ngcontent-%COMP%] {
        font-size: 14px;
        font-weight: 700;
        color: var(--%NS%chip-blue-text);
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .copy-btn[_ngcontent-%COMP%] {
        min-block-size: 26px;
        padding: 3px 10px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .copy-btn[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%accent);
        color: var(--%NS%accent);
      }
      .equiv-row[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .equiv-chip[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        font-size: 11.5px;
        cursor: pointer;
      }
      .equiv-chip[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
      }
      .eq-label[_ngcontent-%COMP%] {
        color: var(--%NS%text-muted);
      }
      .eq-val[_ngcontent-%COMP%] {
        font-weight: 600;
        color: var(--%NS%text-primary);
      }`]})};var eM=(t,e)=>e.label+t,CL=(t,e)=>e.id;function xL(t,e){if(t&1&&(w(0,"p",1),g(1),D()),t&2){let n=y();p(),F(n.summary())}}function _L(t,e){if(t&1){let n=j();w(0,"button",6),pe("click",function(){let o=E(n).$index,i=y(2);return S(i.activeViewIndex.set(o))}),g(1),D()}if(t&2){let n=e.$implicit,r=e.$index,o=y(2);R("active",o.activeViewIndex()===r),A("aria-selected",o.activeViewIndex()===r),p(),K(" ",n.label," ")}}function wL(t,e){if(t&1&&(w(0,"div",2),q(1,_L,2,4,"button",5,eM),D()),t&2){let n=y();p(),Y(n.views())}}function DL(t,e){if(t&1){let n=j();w(0,"button",12),pe("click",function(){E(n);let o=y().$implicit,i=y(2);return S(i.triggerCopy(o.label,o.value))}),g(1," Copy "),D()}if(t&2){let n=y().$implicit;A("aria-label","Copy "+n.label)}}function EL(t,e){if(t&1&&(w(0,"div",7)(1,"div",8)(2,"dt",9),g(3),D(),N(4,DL,2,1,"button",10),D(),w(5,"dd",11),g(6),D()()),t&2){let n=e.$implicit;p(3),F(n.label),p(),k(n.copyable===!0?4:-1),p(),R("font-mono",n.mono),p(),F(n.value)}}function SL(t,e){if(t&1&&(w(0,"dl",3),q(1,EL,7,5,"div",7,eM),D()),t&2){let n=y();p(),Y(n.activeFacts())}}function ML(t,e){t&1&&(w(0,"span",15),g(1,"\u2197"),D())}function IL(t,e){if(t&1){let n=j();w(0,"button",14),pe("click",function(){let o=E(n).$implicit,i=y(2);return S(i.runCardAction(o))}),g(1),N(2,ML,2,0,"span",15),D()}if(t&2){let n=e.$implicit;p(),K(" ",n.label),p(),k(n.type==="open_url"||n.type==="open_pwa"?2:-1)}}function TL(t,e){if(t&1&&(w(0,"div",4),q(1,IL,3,2,"button",13,CL),D()),t&2){let n=y();p(),Y(n.actions())}}var el=class t extends Ze{activeViewIndex=Rr(()=>(this.node(),0));summary=V(()=>(this.node().data?.summary??"").trim());views=V(()=>{let e=this.node().data?.views;return Array.isArray(e)?e:[]});activeFacts=V(()=>{let e=this.views();if(e.length>0){let r=Math.min(e.length-1,Math.max(0,this.activeViewIndex()));return Array.isArray(e[r]?.facts)?e[r].facts:[]}let n=this.node().data?.facts;return Array.isArray(n)?n:[]});actions=V(()=>this.node().actions??[]);runCardAction(e){if(e.type==="open_url"||e.type==="open_pwa"){this.openExternal(e.target);return}this.triggerCopy(e.label,e.target)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-facts-card"]],features:[Z],decls:5,vars:4,consts:[[1,"facts-wrap"],[1,"facts-summary"],["role","tablist","aria-label","Fact views",1,"views-bar"],[1,"facts-grid"],[1,"facts-actions"],["type","button","role","tab",1,"view-pill",3,"active"],["type","button","role","tab",1,"view-pill",3,"click"],[1,"fact-tile"],[1,"fact-head"],[1,"fact-label"],["type","button",1,"fact-copy-btn"],[1,"fact-value"],["type","button",1,"fact-copy-btn",3,"click"],["type","button",1,"card-action-btn"],["type","button",1,"card-action-btn",3,"click"],["aria-hidden","true"]],template:function(n,r){n&1&&(w(0,"div",0),N(1,xL,2,1,"p",1),N(2,wL,3,0,"div",2),N(3,SL,3,0,"dl",3),N(4,TL,3,0,"div",4),D()),n&2&&(p(),k(r.summary()?1:-1),p(),k(r.views().length>1?2:-1),p(),k(r.activeFacts().length>0?3:-1),p(),k(r.actions().length>0?4:-1))},styles:[`.facts-wrap[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .facts-summary[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--%NS%text-secondary);
      }
      .views-bar[_ngcontent-%COMP%] {
        display: inline-flex;
        align-self: flex-start;
        padding: 2px;
        gap: 2px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%bg-subtle);
      }
      .view-pill[_ngcontent-%COMP%] {
        min-block-size: 24px;
        padding: 2px 10px;
        border-radius: 6px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;
      }
      .view-pill.active[_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
        box-shadow: var(--%NS%shadow-card);
      }
      .facts-grid[_ngcontent-%COMP%] {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 6px;
      }
      .fact-tile[_ngcontent-%COMP%] {
        padding: 7px 9px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .fact-head[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .fact-label[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--%NS%text-muted);
      }
      .fact-copy-btn[_ngcontent-%COMP%] {
        min-block-size: 20px;
        padding: 1px 6px;
        border-radius: 5px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 10.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .fact-copy-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .fact-value[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
        line-height: 1.35;
        overflow-wrap: anywhere;
      }
      .fact-value.font-mono[_ngcontent-%COMP%] {
        font-size: 12px;
      }
      .facts-actions[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .card-action-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-block-size: 26px;
        padding: 4px 10px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .card-action-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }`]})};var ju=class t extends Ze{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-group-card"]],features:[Z],decls:0,vars:0,template:function(n,r){},encapsulation:2})};function NL(t,e){if(t&1){let n=j();w(0,"button",1),pe("click",function(){let o=E(n),i=y();return S(i.openExternal(o))}),w(1,"span",2),g(2),D(),w(3,"span",3),g(4,"\u2197"),D()()}if(t&2){let n=y();A("aria-label","Open "+n.node().title),p(2),F(e)}}var Bu=class t extends Ze{url=V(()=>(this.node().data?.url??"").trim());static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-link-card"]],features:[Z],decls:1,vars:1,consts:[["type","button",1,"link-fallback-btn"],["type","button",1,"link-fallback-btn",3,"click"],[1,"link-url","font-mono"],["aria-hidden","true",1,"link-arrow"]],template:function(n,r){if(n&1&&N(0,NL,5,2,"button",0),n&2){let o;k((o=r.url())?0:-1,o)}},styles:[`.link-fallback-btn[_ngcontent-%COMP%] {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        cursor: pointer;
        text-align: start;
      }
      .link-fallback-btn[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
      }
      .link-url[_ngcontent-%COMP%] {
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }
      .link-arrow[_ngcontent-%COMP%] {
        color: var(--%NS%accent);
        font-weight: 700;
        flex-shrink: 0;
      }`]})};var kL=(t,e)=>e.role+e.value+t;function AL(t,e){if(t&1){let n=j();w(0,"button",5),pe("click",function(){let o=E(n).$implicit,i=y(2);return S(i.triggerCopy(o.role,o.value))}),w(1,"span",6),g(2),D(),w(3,"span",7),g(4),D(),w(5,"span",8),g(6),D()()}if(t&2){let n=e.$implicit,r=e.$index,o=y(2);A("data-tone",n.tone||o.defaultTone(r))("aria-label","Copy "+n.role+" "+n.value),p(2),F(n.value),p(2),F(n.role),p(2),F(n.meaning)}}function OL(t,e){if(t&1&&(w(0,"div",3),q(1,AL,7,5,"button",4,kL),D()),t&2){let n=y();Tt("--%NS%seg-count",n.columnCount()),p(),Y(n.segments())}}function PL(t,e){if(t&1&&(w(0,"p",2),g(1),D()),t&2){let n=y();p(),F(n.explanation())}}var Hu=class t extends Ze{segments=V(()=>{let e=this.node().data?.segments;return Array.isArray(e)?e:[]});columnCount=V(()=>{let e=this.segments().length;return e<=2?Math.max(1,e):Math.min(4,e)});explanation=V(()=>(this.node().data?.explanation??this.node().description??"").trim());defaultTone(e){let n=["blue","amber","green"];return n[e%n.length]}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-segments-card"]],features:[Z],decls:3,vars:2,consts:[[1,"segments-body"],["role","list","aria-label","Decoded segments",1,"segment-grid",3,"--%NS%seg-count"],[1,"segments-explanation"],["role","list","aria-label","Decoded segments",1,"segment-grid"],["type","button","role","listitem",1,"segment-tile"],["type","button","role","listitem",1,"segment-tile",3,"click"],[1,"seg-value","font-mono"],[1,"seg-role"],[1,"seg-meaning"]],template:function(n,r){n&1&&(w(0,"div",0),N(1,OL,3,2,"div",1),N(2,PL,2,1,"p",2),D()),n&2&&(p(),k(r.segments().length>0?1:-1),p(),k(r.explanation()?2:-1))},styles:[`.segments-body[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .segment-grid[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: repeat(var(--%NS%seg-count, 3), minmax(0, 1fr));
        gap: 8px;
      }
      .segment-tile[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 3px;
        padding: 10px 6px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        cursor: pointer;
        transition: filter 0.14s ease;
        min-width: 0;
      }
      .segment-tile[_ngcontent-%COMP%]:hover {
        filter: brightness(0.97);
      }
      .segment-tile[data-tone='blue'][_ngcontent-%COMP%] {
        background: var(--%NS%tile-blue-bg);
        border-color: var(--%NS%tile-blue-border);
      }
      .segment-tile[data-tone='blue'][_ngcontent-%COMP%]   .seg-value[_ngcontent-%COMP%] {
        color: var(--%NS%tile-blue-val);
      }
      .segment-tile[data-tone='blue'][_ngcontent-%COMP%]   .seg-role[_ngcontent-%COMP%] {
        color: var(--%NS%tile-blue-role);
      }
      .segment-tile[data-tone='amber'][_ngcontent-%COMP%] {
        background: var(--%NS%tile-amber-bg);
        border-color: var(--%NS%tile-amber-border);
      }
      .segment-tile[data-tone='amber'][_ngcontent-%COMP%]   .seg-value[_ngcontent-%COMP%] {
        color: var(--%NS%tile-amber-val);
      }
      .segment-tile[data-tone='amber'][_ngcontent-%COMP%]   .seg-role[_ngcontent-%COMP%] {
        color: var(--%NS%tile-amber-role);
      }
      .segment-tile[data-tone='green'][_ngcontent-%COMP%] {
        background: var(--%NS%tile-green-bg);
        border-color: var(--%NS%tile-green-border);
      }
      .segment-tile[data-tone='green'][_ngcontent-%COMP%]   .seg-value[_ngcontent-%COMP%] {
        color: var(--%NS%tile-green-val);
      }
      .segment-tile[data-tone='green'][_ngcontent-%COMP%]   .seg-role[_ngcontent-%COMP%] {
        color: var(--%NS%tile-green-role);
      }
      .seg-value[_ngcontent-%COMP%] {
        font-size: 14px;
        font-weight: 700;
        line-height: 1.2;
        word-break: break-all;
      }
      .seg-role[_ngcontent-%COMP%] {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .seg-meaning[_ngcontent-%COMP%] {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
        line-height: 1.25;
      }
      .segments-explanation[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--%NS%text-secondary);
      }`]})};var RL=(t,e)=>e.key;function FL(t,e){if(t&1){let n=j();w(0,"label",8)(1,"span",9),g(2),D(),w(3,"input",10),pe("input",function(o){let i=E(n).$implicit,s=y(2);return S(s.updateVar(i.key,o.target.value))}),D()()}if(t&2){let n=e.$implicit,r=y(2);p(2),F(n.label),p(),Ao("value",r.varValues()[n.key]??"")("placeholder",n.defaultValue||n.key),A("aria-label",n.label)}}function LL(t,e){if(t&1&&(w(0,"div",1),q(1,FL,4,4,"label",8,RL),D()),t&2){let n=y();p(),Y(n.vars())}}var $u=class t extends Ze{language=V(()=>(this.node().data?.language??"").trim());vars=V(()=>{let e=this.node().data?.vars;return Array.isArray(e)?e:[]});varValues=Rr(()=>{let e={};for(let n of this.vars())e[n.key]=n.defaultValue??"";return e});renderedBody=V(()=>{let e=this.node().data?.body??"",n=this.varValues();return e.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g,(r,o)=>{let i=n[o];return i!==void 0&&i!==""?i:r})});updateVar(e,n){this.varValues.update(r=>({...r,[e]:n}))}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-snippet-card"]],features:[Z],decls:11,vars:4,consts:[[1,"snippet-wrap"],[1,"vars-grid"],[1,"code-box"],[1,"code-header"],[1,"lang-badge","font-mono"],["type","button",1,"copy-btn",3,"click"],[1,"code-pre"],[1,"font-mono"],[1,"var-field"],[1,"var-label"],["type","text",1,"var-input","font-mono",3,"input","value","placeholder"]],template:function(n,r){n&1&&(w(0,"div",0),N(1,LL,3,0,"div",1),w(2,"div",2)(3,"div",3)(4,"span",4),g(5),D(),w(6,"button",5),pe("click",function(){return r.triggerCopy(r.node().title,r.renderedBody())}),g(7," Copy "),D()(),w(8,"pre",6)(9,"code",7),g(10),D()()()()),n&2&&(p(),k(r.vars().length>0?1:-1),p(4),F(r.language()||"text"),p(),A("aria-label","Copy snippet "+r.node().title),p(4),F(r.renderedBody()))},styles:[`.snippet-wrap[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .vars-grid[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 6px;
      }
      .var-field[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .var-label[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--%NS%text-muted);
      }
      .var-input[_ngcontent-%COMP%] {
        width: 100%;
        min-block-size: 28px;
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-input);
        color: var(--%NS%text-primary);
        font-size: 12px;
      }
      .var-input[_ngcontent-%COMP%]:focus {
        border-color: var(--%NS%accent);
        outline: none;
      }
      .code-box[_ngcontent-%COMP%] {
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
        overflow: hidden;
      }
      .code-header[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 5px 8px;
        border-bottom: 1px solid var(--%NS%border-divider);
        background: var(--%NS%bg-subtle);
      }
      .lang-badge[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--%NS%text-muted);
      }
      .copy-btn[_ngcontent-%COMP%] {
        min-block-size: 22px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .copy-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .code-pre[_ngcontent-%COMP%] {
        margin: 0;
        padding: 9px 10px;
        overflow-x: auto;
        font-size: 12px;
        line-height: 1.5;
        color: var(--%NS%text-primary);
        white-space: pre-wrap;
        word-break: break-word;
      }`]})};var VL=(t,e)=>e.label+t;function jL(t,e){t&1&&Ct(0,"span",9)}function BL(t,e){if(t&1&&(w(0,"div",11),g(1),D()),t&2){let n=y().$implicit;p(),F(n.caption)}}function HL(t,e){if(t&1&&(w(0,"li",6)(1,"div",7)(2,"span",8),g(3),D(),N(4,jL,1,0,"span",9),D(),w(5,"div",10),g(6),D(),N(7,BL,2,1,"div",11),D()),t&2){let n=e.$implicit,r=e.$index,o=e.$index,i=e.$count,s=y(2);R("completed",s.activeStep()>0&&r+1<s.activeStep())("active",s.activeStep()>0&&r+1===s.activeStep()),A("aria-current",s.activeStep()>0&&r+1===s.activeStep()?"step":null),p(3),F(r+1),p(),k(o!==i-1?4:-1),p(2),F(n.label),p(),k(n.caption?7:-1)}}function $L(t,e){if(t&1&&(w(0,"ol",4),q(1,HL,8,9,"li",5,VL),D()),t&2){let n=y();Tt("--%NS%step-count",n.steps().length),p(),Y(n.steps())}}function UL(t,e){if(t&1&&(w(0,"p",2),g(1),D()),t&2){let n=y();p(),F(n.summary())}}function zL(t,e){if(t&1&&(w(0,"li"),g(1),D()),t&2){let n=e.$implicit;p(),F(n)}}function GL(t,e){if(t&1&&(w(0,"ul",3),q(1,zL,2,1,"li",null,ko),D()),t&2){let n=y();p(),Y(n.bullets())}}var Uu=class t extends Ze{activeStep=V(()=>this.node().data?.activeStep??0);steps=V(()=>{let e=this.node().data?.steps;return Array.isArray(e)?e:[]});summary=V(()=>(this.node().data?.summary??this.node().description??"").trim());bullets=V(()=>{let e=this.node().data?.bullets;return Array.isArray(e)?e:[]});static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-steps-card"]],features:[Z],decls:4,vars:3,consts:[[1,"steps-body"],["aria-label","Process steps",1,"timeline",3,"--%NS%step-count"],[1,"steps-summary"],[1,"steps-bullets"],["aria-label","Process steps",1,"timeline"],[1,"timeline-step",3,"completed","active"],[1,"timeline-step"],[1,"step-track"],[1,"step-badge"],["aria-hidden","true",1,"step-line"],[1,"step-label"],[1,"step-caption"]],template:function(n,r){n&1&&(w(0,"div",0),N(1,$L,3,2,"ol",1),N(2,UL,2,1,"p",2),N(3,GL,3,0,"ul",3),D()),n&2&&(p(),k(r.steps().length>0?1:-1),p(),k(r.summary()?2:-1),p(),k(r.bullets().length>0?3:-1))},styles:[`.steps-body[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .timeline[_ngcontent-%COMP%] {
        list-style: none;
        margin: 0;
        padding: 10px;
        display: grid;
        grid-template-columns: repeat(var(--%NS%step-count, 4), minmax(0, 1fr));
        gap: 6px;
        border-radius: 9px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
      }
      .timeline-step[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .step-track[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .step-badge[_ngcontent-%COMP%] {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: var(--%NS%font-mono);
        font-size: 11px;
        font-weight: 700;
        border: 1.5px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-muted);
        flex-shrink: 0;
      }
      .timeline-step.completed[_ngcontent-%COMP%]   .step-badge[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .timeline-step.active[_ngcontent-%COMP%]   .step-badge[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .step-line[_ngcontent-%COMP%] {
        flex: 1;
        height: 2px;
        background: var(--%NS%border-divider);
        border-radius: 2px;
      }
      .timeline-step.completed[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-border);
      }
      .timeline-step.active[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-border);
      }
      .step-label[_ngcontent-%COMP%] {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--%NS%text-primary);
        line-height: 1.25;
      }
      .timeline-step.active[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {
        color: var(--%NS%chip-blue-text);
      }
      .step-caption[_ngcontent-%COMP%] {
        font-size: 10.5px;
        color: var(--%NS%text-muted);
        line-height: 1.25;
      }
      .steps-summary[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.55;
        color: var(--%NS%text-secondary);
      }
      .steps-bullets[_ngcontent-%COMP%] {
        margin: 0;
        padding-inline-start: 18px;
        display: flex;
        flex-direction: column;
        gap: 3px;
        font-size: 12px;
        color: var(--%NS%text-secondary);
        line-height: 1.45;
      }`]})};var WL=(t,e)=>e+t;function qL(t,e){if(t&1&&(w(0,"th",4),g(1),D()),t&2){let n=e.$implicit;p(),F(n)}}function YL(t,e){if(t&1&&(w(0,"td"),g(1),D()),t&2){let n=e.$implicit,r=e.$index,o=y(3);R("font-mono",o.isMonoColumn(r)),p(),F(n)}}function ZL(t,e){if(t&1&&(w(0,"tr"),q(1,YL,2,3,"td",11,ko),D()),t&2){let n=e.$implicit;p(),Y(n)}}function QL(t,e){if(t&1){let n=j();w(0,"button",12),pe("click",function(){let o=E(n),i=y(2);return S(i.openExternal(o))}),g(1," Source \u2197 "),D()}}function KL(t,e){if(t&1){let n=j();w(0,"div",2)(1,"table",3)(2,"thead")(3,"tr"),q(4,qL,2,1,"th",4,WL),D()(),w(6,"tbody"),q(7,ZL,3,0,"tr",null,ko),D()()(),w(9,"div",5)(10,"span",6),g(11),D(),w(12,"div",7)(13,"button",8),pe("click",function(){E(n);let o=y();return S(o.copyCsv())}),g(14," Copy CSV "),D(),w(15,"button",9),pe("click",function(){E(n);let o=y();return S(o.copyMarkdown())}),g(16," Copy MD "),D(),N(17,QL,2,0,"button",10),D()()}if(t&2){let n,r=y();A("aria-label",r.node().title+" table"),p(4),Y(r.columns()),p(3),Y(r.rows()),p(4),Lt(" ",r.rows().length," ",r.rows().length===1?"row":"rows"," "),p(6),k((n=r.sourceUrl())?17:-1,n)}}function JL(t,e){t&1&&(w(0,"p",1),g(1,"No table columns configured."),D())}var zu=class t extends Ze{columns=V(()=>{let e=this.node().data?.columns;return Array.isArray(e)?e:[]});rows=V(()=>{let e=this.node().data?.rows;return Array.isArray(e)?e:[]});monoColumnSet=V(()=>{let e=this.node().data?.monoColumns;return new Set(Array.isArray(e)?e:[])});sourceUrl=V(()=>(this.node().data?.sourceUrl??"").trim());isMonoColumn(e){return this.monoColumnSet().has(e)}toCsv(){let e=o=>{let i=String(o??"");return/[",\r\n]/.test(i)?`"${i.replace(/"/g,'""')}"`:i},n=this.columns().map(e).join(","),r=this.rows().map(o=>o.map(e).join(","));return[n,...r].join(`
`)}toMarkdown(){let e=s=>String(s??"").replace(/\|/g,"\\|").replace(/\r?\n/g," "),n=this.columns(),r=`| ${n.map(e).join(" | ")} |`,o=`| ${n.map(()=>"---").join(" | ")} |`,i=this.rows().map(s=>`| ${s.map(e).join(" | ")} |`);return[r,o,...i].join(`
`)}copyCsv(){this.triggerCopy("CSV",this.toCsv())}copyMarkdown(){this.triggerCopy("Markdown",this.toMarkdown())}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=ue({type:t,selectors:[["app-table-card"]],features:[Z],decls:3,vars:1,consts:[[1,"table-wrap"],[1,"empty-note"],["role","region",1,"table-scroll"],[1,"data-table"],["scope","col"],[1,"table-footer"],[1,"row-count","font-mono"],[1,"footer-actions"],["type","button","aria-label","Copy table as CSV",1,"footer-btn",3,"click"],["type","button","aria-label","Copy table as Markdown",1,"footer-btn",3,"click"],["type","button","aria-label","Open table source",1,"footer-btn"],[3,"font-mono"],["type","button","aria-label","Open table source",1,"footer-btn",3,"click"]],template:function(n,r){n&1&&(w(0,"div",0),N(1,KL,18,4)(2,JL,2,0,"p",1),D()),n&2&&(p(),k(r.columns().length>0?1:2))},styles:[`.table-wrap[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      
      .table-scroll[_ngcontent-%COMP%] {
        max-block-size: 276px;
        overflow-y: auto;
        overflow-x: auto;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
        scrollbar-color: var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);
      }
      .data-table[_ngcontent-%COMP%] {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: 12px;
        text-align: start;
      }
      .data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
        position: sticky;
        top: 0;
        z-index: 1;
        padding: 7px 9px;
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--%NS%text-muted);
        background: var(--%NS%bg-subtle);
        border-bottom: 1px solid var(--%NS%border-divider);
        white-space: nowrap;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
        padding: 6px 9px;
        color: var(--%NS%text-primary);
        border-bottom: 1px solid var(--%NS%border-divider);
        line-height: 1.35;
        vertical-align: top;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {
        border-bottom: 0;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {
        background: var(--%NS%surface-hover);
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.font-mono[_ngcontent-%COMP%] {
        font-size: 11.5px;
      }
      .table-footer[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .row-count[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-muted);
      }
      .footer-actions[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .footer-btn[_ngcontent-%COMP%] {
        min-block-size: 24px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .footer-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .empty-note[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
      }`]})};var Gu=class t{registry=new Map([["group",ju],["link",Bu],["action-list",Lu],["facts",el],["segments",Hu],["steps",Uu],["convert",Vu],["table",zu],["snippet",$u]]);resolve(e){return this.registry.get(e)??el}register(e,n){this.registry.set(e,n)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=G({token:t,factory:t.\u0275fac,providedIn:"root"})};var fy=(t,e)=>e.label+t,XL=(t,e)=>e.id;function eV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=y().$implicit;A("data-dot",n.dot)}}function tV(t,e){if(t&1&&(m(0,"span",16),N(1,eV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=y(4);R("is-mono",r.shouldUseMono(n)),A("data-tone",n.tone),p(),k(n.dot?1:-1),p(),K(" ",n.renderedLabel," ")}}function nV(t,e){if(t&1&&(m(0,"div",14),q(1,tV,3,5,"span",15,fy),v()),t&2){let n=y(3);p(),Y(n.displayChips())}}function rV(t,e){if(t&1){let n=j();m(0,"article",3)(1,"div",4)(2,"div",5)(3,"span",6),g(4),v(),m(5,"button",7),M("click",function(){E(n);let o=y(),i=y();return S(i.openSingleLink(o))}),g(6),v()(),m(7,"div",8)(8,"button",9),M("click",function(o){E(n);let i=y(2);return S(i.onPinClick(o))}),m(9,"span",10),Ut(),m(10,"svg",11),ve(11,"path",12),v()()(),Hn(),m(12,"span",13),g(13,"\u2197"),v()()(),N(14,nV,3,0,"div",14),v()}if(t&2){let n=y(2);R("selected",n.selected()),A("data-depth",n.depthClamped()),p(4),F(n.activeNode().icon||"\u{1F310}"),p(),R("title-l0",n.depth()===0)("title-nested",n.depth()>0),A("aria-label","Open "+n.activeNode().title),p(),K(" ",n.activeNode().title," "),p(2),R("pinned",n.isPinned())("pin-shake",n.isShaking()),A("aria-pressed",n.isPinned())("aria-label",n.isPinned()?"Unpin "+n.activeNode().title:"Pin "+n.activeNode().title),p(),R("muted",!n.isPinned()),p(2),A("fill-opacity",n.isPinned()?.24:0),p(3),k(n.displayChips().length>0?14:-1)}}function oV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=y().$implicit;A("data-dot",n.dot)}}function iV(t,e){if(t&1&&(m(0,"span",16),N(1,oV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=y(4);R("is-mono",r.shouldUseMono(n)),A("data-tone",n.tone),p(),k(n.dot?1:-1),p(),K(" ",n.renderedLabel," ")}}function sV(t,e){if(t&1&&(m(0,"div",14),q(1,iV,3,5,"span",15,fy),v()),t&2){let n=y(3);p(),Y(n.displayChips())}}function aV(t,e){if(t&1){let n=j();m(0,"button",18),M("click",function(){E(n);let o=y(),i=y();return S(i.openSingleLink(o))}),m(1,"div",4)(2,"div",5)(3,"span",6),g(4),v(),m(5,"span",19),g(6),v()(),m(7,"div",8)(8,"span",13),g(9,"\u2197"),v()()(),N(10,sV,3,0,"div",14),v()}if(t&2){let n=y(2);R("selected",n.selected()),A("data-depth",n.depthClamped())("aria-label","Open "+n.activeNode().title),p(4),F(n.activeNode().icon||"\u{1F310}"),p(),R("title-l0",n.depth()===0)("title-nested",n.depth()>0),p(),K(" ",n.activeNode().title," "),p(4),k(n.displayChips().length>0?10:-1)}}function lV(t,e){if(t&1&&N(0,rV,15,20,"article",1)(1,aV,11,11,"button",2),t&2){let n=y();k(n.canPin()?0:1)}}function cV(t,e){if(t&1){let n=j();m(0,"button",27),M("click",function(o){E(n);let i=y(2);return S(i.onTitleClick(o))})("keydown",function(o){E(n);let i=y(2);return S(i.onHeaderTriggerKeydown(o))}),g(1),v()}if(t&2){let n=y(2);R("title-l0",n.depth()===0)("title-nested",n.depth()>0),A("aria-expanded",n.effectiveExpanded())("aria-controls",n.panelId()),p(),K(" ",n.activeNode().title," ")}}function dV(t,e){if(t&1&&(m(0,"span",19),g(1),v()),t&2){let n=y(2);R("title-l0",n.depth()===0)("title-nested",n.depth()>0),p(),K(" ",n.activeNode().title," ")}}function uV(t,e){if(t&1){let n=j();m(0,"button",9),M("click",function(o){E(n);let i=y(2);return S(i.onPinClick(o))}),m(1,"span",10),Ut(),m(2,"svg",11),ve(3,"path",12),v()()()}if(t&2){let n=y(2);R("pinned",n.isPinned())("pin-shake",n.isShaking()),A("aria-pressed",n.isPinned())("aria-label",n.isPinned()?"Unpin "+n.activeNode().title:"Pin "+n.activeNode().title),p(),R("muted",!n.isPinned()),p(2),A("fill-opacity",n.isPinned()?.24:0)}}function pV(t,e){if(t&1&&(m(0,"span",28),Ut(),m(1,"svg",29),ve(2,"path",30),v()()),t&2){let n=y(2);R("open",n.effectiveExpanded())}}function fV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=y().$implicit;A("data-dot",n.dot)}}function hV(t,e){if(t&1&&(m(0,"span",16),N(1,fV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=y(3);R("is-mono",r.shouldUseMono(n)),A("data-tone",n.tone),p(),k(n.dot?1:-1),p(),K(" ",n.renderedLabel," ")}}function gV(t,e){if(t&1&&(m(0,"div",14),q(1,hV,3,5,"span",15,fy),v()),t&2){let n=y(2);p(),Y(n.displayChips())}}function mV(t,e){t&1&&Ea(0)}function vV(t,e){if(t&1&&(m(0,"div",35),xa(1,mV,1,0,"ng-container",38),v()),t&2){let n=y(4);p(),re("ngComponentOutlet",n.templateComponent())("ngComponentOutletInputs",n.outletInputs())}}function yV(t,e){if(t&1&&(m(0,"span",41),g(1),v()),t&2){let n=y();p(),F(n.env?.liveHttpAuth)}}function bV(t,e){if(t&1){let n=j();m(0,"div",36)(1,"button",39),M("click",function(){let o=E(n),i=y(4);return S(i.fetchLiveHttp(o))}),m(2,"span",40),g(3,"\u26A1"),v(),g(4),v(),N(5,yV,2,1,"span",41),v()}if(t&2){let n=e,r=y(4);p(),re("disabled",r.fetchingLive()),p(3),K(" ",r.fetchingLive()?"Fetching\u2026":n.label||"Fetch Live Data"," "),p(),k(n.env?.liveHttpAuth&&n.env?.liveHttpAuth!=="none"?5:-1)}}function CV(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",42),t&2){let n=e.$implicit,r=y(5);re("node",n)("depth",r.depth()+1)("stowed",r.stowed())}}function xV(t,e){if(t&1&&(m(0,"div",37),q(1,CV,1,3,"app-rolodex-card-shell",42,XL),v()),t&2){let n=y(4);A("aria-label",n.activeNode().title+" items"),p(),Y(n.nestedChildren())}}function _V(t,e){if(t&1&&(m(0,"div",34),N(1,vV,2,2,"div",35),N(2,bV,6,3,"div",36),N(3,xV,3,1,"div",37),v()),t&2){let n,r=y(3);R("is-collapsing",!r.effectiveExpanded()),p(),k(r.showLeafBody()?1:-1),p(),k((n=r.manualLiveHttpAction())?2:-1,n),p(),k(r.nestedChildren().length>0?3:-1)}}function wV(t,e){if(t&1&&(m(0,"div",31)(1,"div",32),N(2,_V,4,5,"div",33),v()()),t&2){let n=y(2);R("is-expanded",n.effectiveExpanded()),A("id",n.panelId())("inert",n.effectiveExpanded()?null:""),p(2),k(n.bodyMounted()?2:-1)}}function DV(t,e){if(t&1){let n=j();m(0,"article",20)(1,"div",21),M("click",function(){E(n);let o=y();return S(o.isExpandable()&&o.toggleExpanded())}),m(2,"div",4)(3,"div",5)(4,"span",6),g(5),v(),N(6,cV,2,7,"button",22)(7,dV,2,5,"span",23),v(),m(8,"div",8),N(9,uV,4,9,"button",24),N(10,pV,3,2,"span",25),v()(),N(11,gV,3,0,"div",14),v(),N(12,wV,3,5,"div",26),v()}if(t&2){let n=y();R("expanded",n.isExpandable()&&n.effectiveExpanded())("selected",n.selected())("is-nested-pop",n.nestedPop()),A("data-depth",n.depthClamped()),p(),R("is-static",!n.isExpandable()),p(4),F(n.activeNode().icon||"\u{1F4C4}"),p(),k(n.isExpandable()?6:7),p(3),k(n.canPin()?9:-1),p(),k(n.isExpandable()?10:-1),p(),k(n.displayChips().length>0?11:-1),p(),k(n.isExpandable()?12:-1)}}function EV(t){let e=t.data??{};switch(t.layout){case"group":case"link":return!1;case"action-list":{let n=e;return Array.isArray(n.rows)&&n.rows.length>0}case"facts":{let n=e;return!!n.summary?.trim()||Array.isArray(n.facts)&&n.facts.length>0||Array.isArray(n.views)&&n.views.some(r=>Array.isArray(r.facts)&&r.facts.length>0)||Array.isArray(t.actions)&&t.actions.length>0}case"segments":{let n=e;return Array.isArray(n.segments)&&n.segments.length>0||!!n.explanation?.trim()||!!t.description?.trim()}case"steps":{let n=e;return Array.isArray(n.steps)&&n.steps.length>0||!!n.summary?.trim()||Array.isArray(n.bullets)&&n.bullets.length>0}case"convert":{let n=e;return!!n.input?.trim()||!!n.output?.trim()}case"table":{let n=e;return Array.isArray(n.columns)&&n.columns.length>0}case"snippet":return!!e.body?.trim();default:return!1}}var Hr=class t{node=sn.required();depth=sn(0);selected=sn(!1);autoExpand=sn(!1);stowed=sn(!1);hostEl=_(ct);destroyRef=_(Ne);registry=_(Gu);state=_(Ye);bridge=_(st);activeNode=Rr(()=>this.node());fetchingLive=O(!1);isExpanded=Rr(()=>!!(this.node().defaultExpanded||this.autoExpand()));effectiveExpanded=V(()=>this.isExpanded()&&!this.stowed());bodyMounted=O(!1);nestedPop=O(!1);unmountTimer=null;popTimer=null;constructor(){wr(()=>{let e=this.effectiveExpanded();this.unmountTimer!==null&&(clearTimeout(this.unmountTimer),this.unmountTimer=null),e?this.bodyMounted.set(!0):this.bodyMounted()&&(this.state.isMotionReduced()?this.bodyMounted.set(!1):this.unmountTimer=setTimeout(()=>{this.unmountTimer=null,this.effectiveExpanded()||this.bodyMounted.set(!1)},150))}),this.destroyRef.onDestroy(()=>{this.unmountTimer!==null&&(clearTimeout(this.unmountTimer),this.unmountTimer=null),this.popTimer!==null&&(clearTimeout(this.popTimer),this.popTimer=null)})}depthClamped=V(()=>Math.min(2,Math.max(0,this.depth())));panelId=V(()=>{let e=(this.activeNode().id||"card").replace(/[^a-zA-Z0-9_-]+/g,"-");return`card-panel-${this.depth()}-${e}`});canPin=V(()=>this.depth()===0&&this.activeNode().pinnable!==!1);isPinned=V(()=>this.state.isPinned(this.activeNode().id));isShaking=V(()=>this.state.shakingPinId()===this.activeNode().id);templateComponent=V(()=>this.registry.resolve(this.activeNode().layout));outletInputs=V(()=>({node:this.activeNode(),depth:this.depth()}));nestedChildren=V(()=>this.depth()>=2?[]:this.activeNode().children??[]);manualLiveHttpAction=V(()=>{let e=this.activeNode();return e.layout!=="segments"?null:(e.actions??[]).find(r=>r.id==="fetch-live-http"&&!!r.env?.liveHttpRuleId&&!!r.env?.liveHttpRawQuery)??null});singleLinkUrl=V(()=>{let e=this.activeNode();if(e.layout!=="link"||this.nestedChildren().length>0)return null;let n=(e.data??{}).url?.trim();return n||null});showLeafBody=V(()=>EV(this.activeNode()));isExpandable=V(()=>!this.singleLinkUrl()&&(this.showLeafBody()||this.nestedChildren().length>0));displayChips=V(()=>(this.state.clockNow(),(this.activeNode().chips??[]).slice(0,4).map(n=>{let r=this.state.isClockChip(n.label);return{...n,isClock:r,renderedLabel:r?this.state.formatClockChip(n.label):n.label}})));shouldUseMono(e){if(e.tone==="mono"||e.isClock)return!0;let n=e.renderedLabel;return/^[A-Z]{5}\s*·\s*[A-Z]{3}$/.test(n)||/^\d{2}:\d{2}$/.test(n)||/^-?\d+(\.\d+)?°[CF]$/.test(n)||/^ISO\s+/i.test(n)||/^\d+'×\d+'/.test(n)}async fetchLiveHttp(e){let n=e.env?.liveHttpRuleId?.trim(),r=e.env?.liveHttpRawQuery?.trim();if(!(!n||!r||this.fetchingLive())){this.fetchingLive.set(!0);try{let o=await this.bridge.fetchPatternLiveHTTP(n,r);o?(this.activeNode.set(o),this.isExpanded.set(!0)):this.markLiveUnavailable()}catch{this.markLiveUnavailable()}finally{this.fetchingLive.set(!1)}}}markLiveUnavailable(){this.activeNode.update(e=>{let n=[...e.chips??[]];if(!n.some(o=>o.label.toLowerCase()==="live lookup unavailable")){let o={label:"Live lookup unavailable",tone:"neutral"};n.length>=4?n[3]=o:n.push(o)}return{...e,chips:n}})}toggleExpanded(){if(!this.isExpandable())return;let e=!this.isExpanded();this.isExpanded.set(e),e&&(this.depth()>0&&!this.state.isMotionReduced()&&this.triggerNestedPop(),this.bridge.recordCardUsed(this.activeNode().id))}triggerNestedPop(){this.popTimer!==null&&(clearTimeout(this.popTimer),this.popTimer=null),this.nestedPop.set(!1),setTimeout(()=>{this.nestedPop.set(!0),this.popTimer=setTimeout(()=>{this.popTimer=null,this.nestedPop.set(!1)},260)},0)}triggerPrimaryAction(){let e=this.singleLinkUrl();if(e){this.openSingleLink(e);return}let n=this.activeNode();if(n.layout==="convert"){let r=(n.data??{}).output?.trim();if(r){this.state.copyText("Converted Value",r),this.bridge.recordCardUsed(n.id);return}}this.isExpandable()&&this.toggleExpanded()}scrollIntoViewIfNeeded(){let e=this.hostEl.nativeElement;typeof e.scrollIntoView=="function"&&e.scrollIntoView({block:"nearest"})}onTitleClick(e){e.stopPropagation(),this.toggleExpanded()}onHeaderTriggerKeydown(e){(e.key===" "||e.code==="Space")&&(e.preventDefault(),e.stopPropagation(),this.toggleExpanded())}focusHeader(){this.hostEl.nativeElement.querySelector(":scope > .rolodex-card > .header-strip .title-trigger, :scope > .single-link-card .link-card-trigger, :scope > button.single-link-card")?.focus()}onPinClick(e){e.stopPropagation(),e.preventDefault(),this.state.togglePin(this.activeNode())}openSingleLink(e){this.state.openExternalUrl(e),this.bridge.recordCardUsed(this.activeNode().id)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-rolodex-card-shell"]],inputs:{node:[1,"node"],depth:[1,"depth"],selected:[1,"selected"],autoExpand:[1,"autoExpand"],stowed:[1,"stowed"]},decls:2,vars:1,consts:[[1,"rolodex-card",3,"expanded","selected","is-nested-pop"],[1,"rolodex-card","single-link-card","has-pin-sibling",3,"selected"],["type","button",1,"rolodex-card","single-link-card",3,"selected"],[1,"rolodex-card","single-link-card","has-pin-sibling"],[1,"header-row-1"],[1,"identity"],["aria-hidden","true",1,"card-icon"],["type","button",1,"title-trigger","link-card-trigger",3,"click"],[1,"right-controls"],["type","button",1,"pin-btn",3,"click"],["aria-hidden","true",1,"pin-glyph"],["viewBox","0 0 16 16",1,"pin-svg"],["d","M9.8 2.6 13.4 6.2 12.1 7.5 10.6 7 8.4 9.2 8.9 11.4 7.7 12.6 5.5 10.4 2.7 13.3 5.6 10.5 3.4 8.3 4.6 7.1 6.8 7.6 9 5.4 8.5 3.9Z","fill","currentColor","stroke","currentColor","stroke-width","1.3","stroke-linecap","round","stroke-linejoin","round"],["aria-hidden","true",1,"external-arrow"],[1,"header-row-2"],[1,"glance-chip",3,"is-mono"],[1,"glance-chip"],["aria-hidden","true",1,"chip-dot"],["type","button",1,"rolodex-card","single-link-card",3,"click"],[1,"title-text"],[1,"rolodex-card"],[1,"header-strip",3,"click"],["type","button",1,"title-trigger",3,"title-l0","title-nested"],[1,"title-text",3,"title-l0","title-nested"],["type","button",1,"pin-btn",3,"pinned","pin-shake"],["aria-hidden","true",1,"chevron",3,"open"],[1,"nested-wrapper",3,"is-expanded"],["type","button",1,"title-trigger",3,"click","keydown"],["aria-hidden","true",1,"chevron"],["viewBox","0 0 12 12",1,"chevron-svg"],["d","M4 2.5L8.5 6L4 9.5Z","fill","currentColor"],[1,"nested-wrapper"],[1,"nested-wrapper-inner"],[1,"expanded-body",3,"is-collapsing"],[1,"expanded-body"],[1,"leaf-slot"],[1,"live-fetch-bar"],["role","group",1,"nested-stack"],[4,"ngComponentOutlet","ngComponentOutletInputs"],["type","button",1,"live-fetch-btn",3,"click","disabled"],["aria-hidden","true"],[1,"live-auth-tag","font-mono"],[3,"node","depth","stowed"]],template:function(n,r){if(n&1&&N(0,lV,2,1)(1,DV,13,15,"article",0),n&2){let o;k((o=r.singleLinkUrl())?0:1,o)}},dependencies:[t,Va],styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
      }

      .rolodex-card[_ngcontent-%COMP%] {
        display: block;
        width: 100%;
        border: 1px solid var(--%NS%border-l0);
        transition:
          background-color 150ms ease,
          border-color 150ms ease,
          box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      
      .rolodex-card[data-depth='0'][_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        border-color: var(--%NS%border-l0);
        border-radius: 12px;
        padding: 12px;
        box-shadow: var(--%NS%shadow-card);
        transition:
          transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
          background-color 150ms ease,
          border-color 150ms ease,
          box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      .rolodex-card[data-depth='0'][_ngcontent-%COMP%]:hover:not(:has(.rolodex-card:hover)) {
        transform: translateY(-1px);
        border-color: var(--%NS%glow-border);
        box-shadow: var(--%NS%glow-shadow), var(--%NS%shadow-card-hover);
      }

      .rolodex-card[data-depth='0'][_ngcontent-%COMP%]:active:not(:has(.rolodex-card:active, .expanded-body :is(button, a):active, .pin-btn:active)) {
        transform: scale(0.994);
        transition-duration: 80ms;
        transition-timing-function: ease-out;
      }

      .rolodex-card[data-depth='1'][_ngcontent-%COMP%] {
        background: var(--%NS%surface-l1);
        border-color: var(--%NS%border-nested);
        border-radius: 10px;
        padding: 10px;
        transform-origin: center top;
        transition:
          transform 150ms cubic-bezier(0.22, 1.25, 0.36, 1),
          border-color 140ms ease,
          box-shadow 140ms ease;
      }

      .rolodex-card[data-depth='2'][_ngcontent-%COMP%] {
        background: var(--%NS%surface-l2);
        border-color: var(--%NS%border-nested);
        border-radius: 10px;
        padding: 10px;
        transform-origin: center top;
        transition:
          transform 150ms cubic-bezier(0.22, 1.25, 0.36, 1),
          border-color 140ms ease,
          box-shadow 140ms ease;
      }

      .rolodex-card[data-depth='1'][_ngcontent-%COMP%]:hover:not(:has(.rolodex-card:hover)), 
   .rolodex-card[data-depth='2'][_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%glow-border);
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.14);
      }

      .rolodex-card[data-depth='1'][_ngcontent-%COMP%]:active:not(:has(.rolodex-card:active)), 
   .rolodex-card[data-depth='2'][_ngcontent-%COMP%]:active {
        transform: scale(0.985);
        transition-duration: 75ms;
      }

      
      .rolodex-card[data-depth='0'].selected[_ngcontent-%COMP%] {
        border-color: var(--%NS%glow-border);
        box-shadow: var(--%NS%glow-shadow), var(--%NS%shadow-card);
      }

      
      .single-link-card[_ngcontent-%COMP%] {
        position: relative;
        text-align: start;
        cursor: pointer;
      }

      .single-link-card[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%glow-border);
        background: var(--%NS%surface-hover);
        box-shadow: var(--%NS%glow-shadow), var(--%NS%shadow-card-hover);
      }

      .single-link-card.has-pin-sibling[_ngcontent-%COMP%]:has(.link-card-trigger:focus-visible) {
        border-color: var(--%NS%glow-border);
        box-shadow: var(--%NS%glow-shadow), var(--%NS%shadow-card);
      }

      .link-card-trigger[_ngcontent-%COMP%]::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }

      .link-card-trigger[_ngcontent-%COMP%]:focus-visible {
        outline: none;
      }

      .single-link-card.has-pin-sibling[_ngcontent-%COMP%]   .pin-btn[_ngcontent-%COMP%] {
        position: relative;
        z-index: 2;
      }

      .rolodex-card[_ngcontent-%COMP%]:has(> .header-strip .title-trigger:focus-visible) {
        border-color: var(--%NS%glow-border);
        box-shadow: var(--%NS%glow-shadow), var(--%NS%shadow-card);
      }

      .title-trigger[_ngcontent-%COMP%]:focus-visible {
        outline: 2px solid var(--%NS%focus-ring);
        outline-offset: 2px;
        border-radius: 5px;
      }

      .header-strip[_ngcontent-%COMP%] {
        cursor: pointer;
        user-select: none;
      }

      .header-strip.is-static[_ngcontent-%COMP%] {
        cursor: default;
      }

      .header-row-1[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .identity[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }

      .card-icon[_ngcontent-%COMP%] {
        font-size: 17px;
        line-height: 1;
        flex-shrink: 0;
      }

      .title-trigger[_ngcontent-%COMP%], 
   .title-text[_ngcontent-%COMP%] {
        appearance: none;
        background: transparent;
        border: 0;
        padding: 0;
        margin: 0;
        text-align: start;
        font-weight: 600;
        color: var(--%NS%text-primary);
        line-height: 1.3;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .title-trigger[_ngcontent-%COMP%] {
        cursor: pointer;
      }

      .title-l0[_ngcontent-%COMP%] {
        font-size: 15px;
      }

      .title-nested[_ngcontent-%COMP%] {
        font-size: 14px;
      }

      .right-controls[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .pin-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 28px;
        min-block-size: 28px;
        padding: 3px;
        border-radius: 8px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--%NS%text-muted);
        cursor: pointer;
        transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }

      .pin-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
      }

      .pin-btn.pinned[_ngcontent-%COMP%], 
   .pin-btn.pinned[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }

      .pin-glyph[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition: opacity 0.14s ease;
      }

      .pin-svg[_ngcontent-%COMP%] {
        width: 14px;
        height: 14px;
      }

      .pin-glyph.muted[_ngcontent-%COMP%] {
        opacity: 0.45;
      }

      .pin-btn[_ngcontent-%COMP%]:hover   .pin-glyph.muted[_ngcontent-%COMP%] {
        opacity: 0.82;
      }

      .chevron[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        color: var(--%NS%text-muted);
        transition: transform 180ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }

      .chevron.open[_ngcontent-%COMP%] {
        transform: rotate(90deg);
      }

      .external-arrow[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--%NS%accent);
        font-size: 14px;
        font-weight: 700;
      }

      @media (prefers-reduced-motion: reduce) {
        .chevron[_ngcontent-%COMP%] {
          transition: none;
        }
      }

      .chevron-svg[_ngcontent-%COMP%] {
        width: 10px;
        height: 10px;
      }

      .header-row-2[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-block-start: 8px;
      }

      .glance-chip[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 8px;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1.3;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%chip-neutral-text);
      }

      .glance-chip[data-tone='blue'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }

      .glance-chip[data-tone='amber'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        border-color: var(--%NS%chip-amber-border);
        color: var(--%NS%chip-amber-text);
      }

      .glance-chip[data-tone='green'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }

      .glance-chip[data-tone='red'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-red-bg);
        border-color: var(--%NS%chip-red-border);
        color: var(--%NS%chip-red-text);
      }

      .glance-chip[data-tone='mono'][_ngcontent-%COMP%], 
   .glance-chip.is-mono[_ngcontent-%COMP%] {
        font-family: var(--%NS%font-mono);
        font-size: 11.5px;
        letter-spacing: 0.01em;
      }

      .glance-chip[_ngcontent-%COMP%]:has(.chip-dot) {
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }

      .chip-dot[_ngcontent-%COMP%] {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .chip-dot[data-dot='green'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-green);
      }

      .chip-dot[data-dot='amber'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-amber);
      }

      .chip-dot[data-dot='red'][_ngcontent-%COMP%] {
        background: var(--%NS%dot-red);
      }

      
      .nested-wrapper[_ngcontent-%COMP%] {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows 140ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      .nested-wrapper.is-expanded[_ngcontent-%COMP%] {
        grid-template-rows: 1fr;
        transition: grid-template-rows 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .rolodex-card[data-depth='1'][_ngcontent-%COMP%]    > .nested-wrapper.is-expanded[_ngcontent-%COMP%], 
   .rolodex-card[data-depth='2'][_ngcontent-%COMP%]    > .nested-wrapper.is-expanded[_ngcontent-%COMP%] {
        transition: grid-template-rows 210ms cubic-bezier(0.22, 1.24, 0.36, 1);
      }

      .nested-wrapper-inner[_ngcontent-%COMP%] {
        overflow: hidden;
        min-height: 0;
      }

      
      .expanded-body[_ngcontent-%COMP%] {
        margin-block-start: 10px;
        padding-block-start: 10px;
        border-block-start: 1px solid var(--%NS%border-divider);
        display: flex;
        flex-direction: column;
        gap: 10px;
        opacity: 1;
        transform: translateY(0) scale(1);
        transform-origin: top center;
        transition:
          opacity 150ms ease,
          transform 190ms cubic-bezier(0.22, 1.18, 0.36, 1);
      }

      .expanded-body.is-collapsing[_ngcontent-%COMP%] {
        opacity: 0;
        transform: translateY(-5px) scale(0.985);
        transition:
          opacity 115ms ease-in,
          transform 135ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      @starting-style {
        .expanded-body[_ngcontent-%COMP%] {
          opacity: 0;
          transform: translateY(-6px) scale(0.985);
        }
      }

      .nested-stack[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
      }

      .live-fetch-bar[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .live-fetch-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-block-size: 28px;
        padding: 4px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: filter 0.14s ease;
      }

      .live-fetch-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
        filter: brightness(0.97);
      }

      .live-fetch-btn[_ngcontent-%COMP%]:disabled {
        opacity: 0.6;
        cursor: progress;
      }

      .live-auth-tag[_ngcontent-%COMP%] {
        font-size: 10.5px;
        color: var(--%NS%text-muted);
      }`]})};var hy=(t,e)=>e.id,SV=(t,e)=>e.tool;function MV(t,e){if(t&1){let n=j();m(0,"article",25)(1,"div",26)(2,"span",27),g(3),v(),m(4,"span",28),g(5),v(),m(6,"span",29),g(7),v()(),m(8,"p",18),g(9),v(),m(10,"div",30)(11,"span",31),g(12),v(),m(13,"div",32)(14,"button",33),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.toggleModule(o))}),g(15),v(),m(16,"button",23),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.exportModule(o))}),g(17," Copy JSON "),v(),m(18,"button",34),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.deleteModule(o))}),g(19," Delete "),v()()()()}if(t&2){let n=e.$implicit;p(3),F(n.icon||"\u{1F4E6}"),p(2),F(n.name),p(2),F(n.category),p(2),F(n.description),p(3),Fi(" ",n.cardCount," ",n.cardCount===1?"card":"cards"," \xB7 ",n.patternCount," ",n.patternCount===1?"pattern":"patterns"," "),p(2),R("on",n.enabled),A("aria-pressed",n.enabled),p(),K(" ",n.enabled?"Enabled":"Disabled"," "),p(3),A("aria-label","Delete module "+n.name)}}function IV(t,e){if(t&1&&(m(0,"section",6)(1,"h3",9),g(2),v(),m(3,"div",11),q(4,MV,20,13,"article",25,hy),v()()),t&2){let n=y();p(2),K("Installed Modules (",n.installed().length,")"),p(2),Y(n.installed())}}function TV(t,e){if(t&1){let n=j();m(0,"button",35),M("click",function(){E(n);let o=y();return S(o.installRecommendedStarters())}),g(1," Install Recommended "),v()}}function NV(t,e){if(t&1){let n=j();m(0,"article",36)(1,"div",26)(2,"span",27),g(3),v(),m(4,"span",28),g(5),v(),m(6,"span",29),g(7),v()(),m(8,"p",18),g(9),v(),m(10,"div",30)(11,"span",31),g(12),v(),m(13,"div",32)(14,"button",37),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.installStarter(o))}),g(15," Install "),v()()()()}if(t&2){let n=e.$implicit;p(3),F(n.icon||"\u{1F4E6}"),p(2),F(n.name),p(2),F(n.category),p(2),F(n.description),p(3),Fi(" ",n.cardCount," ",n.cardCount===1?"card":"cards"," \xB7 ",n.patternCount," ",n.patternCount===1?"pattern":"patterns"," "),p(2),A("aria-label","Install module "+n.name)}}function kV(t,e){if(t&1&&(m(0,"div",11),q(1,NV,16,9,"article",36,hy),v()),t&2){let n=y();p(),Y(n.availableStarters())}}function AV(t,e){t&1&&(m(0,"p",12),g(1,"All packaged starter modules are installed."),v())}function OV(t,e){if(t&1&&g(0),t&2){let n=y().$implicit;K(" \u25CF ",n.account||"Signed in"," ")}}function PV(t,e){t&1&&g(0," \u25CB Not signed in ")}function RV(t,e){t&1&&g(0," \u25CB Not installed ")}function FV(t,e){if(t&1&&(m(0,"span",40)(1,"span",41),g(2),v(),g(3,": "),N(4,OV,1,1)(5,PV,1,0)(6,RV,1,0),v()),t&2){let n=e.$implicit;R("authed",n.authenticated),A("title",n.detail||""),p(2),F(n.tool),p(2),k(n.authenticated?4:n.installed?5:6)}}function LV(t,e){if(t&1&&(m(0,"div",38),q(1,FV,7,5,"span",39,SV),v()),t&2){let n=y(2);p(),Y(n.cliAuth())}}function VV(t,e){t&1&&(m(0,"span",29),g(1,"Local Only"),v())}function jV(t,e){if(t&1){let n=j();m(0,"div",44)(1,"label",47),g(2,"Org"),v(),m(3,"input",48),Ue(),M("ngModelChange",function(o){E(n);let i=y(4);return S(i.adoOrg.set(o))}),v()()}if(t&2){let n=y(4);p(3),re("ngModel",n.adoOrg()),ze()}}function BV(t,e){t&1&&(m(0,"p",45),g(1),v()),t&2&&(p(),F(e))}function HV(t,e){if(t&1&&g(0),t&2){y();let n=zd(0);Lt(" ",n.toolCount," tools \xB7 ",n.resourceCount," resources ")}}function $V(t,e){if(t&1&&g(0),t&2){let n=y().$implicit,r=y(3);K(" ",r.presetQueryHint(n.id)," ")}}function UV(t,e){if(t&1){let n=j();m(0,"button",49),M("click",function(){E(n);let o=y().$implicit,i=y(3);return S(i.testServer(o.id))}),g(1," Test "),v(),m(2,"button",50),M("click",function(){E(n);let o=y().$implicit,i=y(3);return S(i.disconnectServer(o.id))}),g(3," Disconnect "),v()}if(t&2){let n=y().$implicit,r=y(3);re("disabled",r.busyServerId()===n.id),p(2),re("disabled",r.busyServerId()===n.id)}}function zV(t,e){if(t&1){let n=j();m(0,"button",51),M("click",function(){E(n);let o=y().$implicit,i=y(3);return S(i.connectServer(o))}),g(1),v()}if(t&2){let n=y().$implicit,r=y(3);re("disabled",r.busyServerId()===n.id),p(),K(" ",r.busyServerId()===n.id?"Connecting\u2026":"Enable & Connect"," ")}}function GV(t,e){if(t&1&&(Sa(0),m(1,"article",42)(2,"div",26)(3,"span",27),g(4),v(),m(5,"span",28),g(6),v(),m(7,"span",16),g(8),v(),N(9,VV,2,0,"span",29),v(),m(10,"div",43),g(11),v(),N(12,jV,4,1,"div",44),N(13,BV,2,1,"p",45),m(14,"div",30)(15,"span",31),N(16,HV,1,2)(17,$V,1,1),v(),m(18,"div",32),N(19,UV,4,2)(20,zV,2,2,"button",46),v()()()),t&2){let n,r=e.$implicit,o=y(3),i=Ud(o.connectedServerMap()[r.id]);p(4),F(r.id==="github"?"\u{1F419}":"\u{1F537}"),p(2),F(r.name),p(),R("listening",i?.connected)("off",!i?.connected),p(),K(" ",i?.connected?"\u25CF Connected":"\u25CB Off"," "),p(),k(r.localOnly?9:-1),p(2),K(" ",o.formatServerCommand(r)," "),p(),k(r.id==="azure-devops"&&!i?.connected?12:-1),p(),k((n=o.presetError()[r.id])?13:-1,n),p(3),k(i?.connected?16:17),p(3),k(i?.connected?19:20)}}function WV(t,e){if(t&1&&(m(0,"div",11),q(1,GV,21,14,"article",42,hy),v()),t&2){let n=y(2);p(),Y(n.externalMcpPresets())}}function qV(t,e){if(t&1){let n=j();m(0,"section",24)(1,"div",14)(2,"h3",9),g(3,"External MCP Presets & CLI Auth"),v(),m(4,"button",23),M("click",function(){E(n);let o=y();return S(o.refreshExternalMCP())}),g(5," Refresh Auth "),v()(),m(6,"p",18),g(7," Query GitHub ("),m(8,"code"),g(9,"/gh"),v(),g(10,") and Azure DevOps ("),m(11,"code"),g(12,"/ado"),v(),g(13,") live using local OS CLI sessions \u2014 zero tokens stored in Vex. "),v(),N(14,LV,3,0,"div",38),N(15,WV,3,0,"div",11),v()}if(t&2){let n=y();p(14),k(n.cliAuth().length>0?14:-1),p(),k(n.externalMcpPresets().length>0?15:-1)}}var Wu=class t{onboardingMode=sn(!1);modulesChanged=Fr();bridge=_(st);state=_(Ye);installed=O([]);starters=O([]);mcpListening=O(!1);mcpHttpUrl=O("http://127.0.0.1:17380/mcp");cliAuth=O([]);externalMcpPresets=O([]);connectedServers=O([]);busyServerId=O(null);adoOrg=O("");presetError=O({});connectedServerMap=V(()=>{let e={};for(let n of this.connectedServers())e[n.config.id]=n;return e});availableStarters=V(()=>this.starters().filter(e=>!e.installed));ngOnInit(){this.refresh()}async refresh(){let[e,n,r]=await Promise.all([this.bridge.listModules(),this.bridge.listStarterModules(),this.bridge.getLogInfo()]);this.installed.set(e),this.starters.set(n);let o=r?.metricsAddr?.trim()??"";o?(this.mcpListening.set(!0),this.mcpHttpUrl.set(o.replace(/\/metrics\/?$/,"/mcp"))):(this.mcpListening.set(!1),this.mcpHttpUrl.set("http://127.0.0.1:17380/mcp")),await this.refreshExternalMCP()}async refreshExternalMCP(){let[e,n,r]=await Promise.all([typeof this.bridge.probeCLIAuth=="function"?this.bridge.probeCLIAuth():Promise.resolve([]),typeof this.bridge.getConfiguredMCPServers=="function"?this.bridge.getConfiguredMCPServers():Promise.resolve([]),typeof this.bridge.listMCPServers=="function"?this.bridge.listMCPServers():Promise.resolve([])]);this.cliAuth.set(e),this.externalMcpPresets.set(n),this.connectedServers.set(r);let o=n.find(i=>i.id==="azure-devops");if(o?.args?.length){let i=o.args[o.args.length-1]??"";i&&i!=="<your-org-name>"&&!this.adoOrg()&&this.adoOrg.set(i)}}formatServerCommand(e){return e.transport==="http"||e.transport==="sse"?e.url||e.transport:[e.command,...e.args??[]].filter(Boolean).join(" ")}presetQueryHint(e){return e==="github"?"/gh <query>":e==="azure-devops"?"/ado <query>":`@mcp:${e}`}async connectServer(e){this.busyServerId.set(e.id),this.presetError.update(n=>({...n,[e.id]:""}));try{let n={...e,args:[...e.args??[]],enabled:!0,localOnly:!0};if(n.id==="azure-devops"&&n.args){let o=this.adoOrg().trim(),i=n.args.findIndex(s=>s==="<your-org-name>");if(i>=0){if(!o){this.presetError.update(s=>({...s,[e.id]:"Enter your Azure DevOps organization name first."}));return}n.args[i]=o}}let r=await this.bridge.connectMCPServer(n);r?.connected?this.state.showToast(`Connected ${e.name} (${r.toolCount} tools)`,"info"):this.presetError.update(o=>({...o,[e.id]:`Could not connect ${e.name}. Verify the server binary is installed.`})),await this.refreshExternalMCP(),this.modulesChanged.emit()}catch(n){let r=n instanceof Error?n.message:"Connection failed";this.presetError.update(o=>({...o,[e.id]:r}))}finally{this.busyServerId.set(null)}}async testServer(e){this.busyServerId.set(e),this.presetError.update(n=>({...n,[e]:""}));try{let n=await this.bridge.testMCPServer(e);n?.connected?this.state.showToast(`${n.config.name} OK \xB7 ${n.toolCount} tools, ${n.resourceCount} resources`,"info"):this.presetError.update(r=>({...r,[e]:"Server health check failed."})),await this.refreshExternalMCP()}catch(n){let r=n instanceof Error?n.message:"Health check failed";this.presetError.update(o=>({...o,[e]:r}))}finally{this.busyServerId.set(null)}}async disconnectServer(e){this.busyServerId.set(e);try{await this.bridge.disconnectMCPServer(e),this.state.showToast(`Disconnected ${e} MCP server`,"info"),await this.refreshExternalMCP(),this.modulesChanged.emit()}finally{this.busyServerId.set(null)}}async installStarter(e){if(await this.bridge.installStarterModules([e.id]),this.onboardingMode()){let n=await this.bridge.getUserPrefs();await this.bridge.setUserPrefs({...n,onboardingCompleted:!0})}this.state.showToast(`Installed module "${e.name}"`,"info"),await this.refresh(),this.modulesChanged.emit()}async installRecommendedStarters(){let e=this.availableStarters().filter(r=>r.defaultEnabled).map(r=>r.id),n=e.length>0?e:this.availableStarters().map(r=>r.id);if(n.length>0&&(await this.bridge.installStarterModules(n),this.state.showToast(`Installed ${n.length} starter module(s)`,"info")),this.onboardingMode()){let r=await this.bridge.getUserPrefs();await this.bridge.setUserPrefs({...r,onboardingCompleted:!0})}await this.refresh(),this.modulesChanged.emit()}async toggleModule(e){let n=this.installed().filter(o=>o.id===e.id?!o.enabled:o.enabled).map(o=>o.id),r=await this.bridge.setEnabledModules(n);this.installed.set(r),this.modulesChanged.emit(),this.state.showToast(`${e.name} ${e.enabled?"disabled":"enabled"}`,"info")}async deleteModule(e){await this.bridge.deleteModule(e.id),await this.refresh(),this.modulesChanged.emit(),this.state.showToast(`Deleted module ${e.name}`,"info")}async exportModule(e){let n=await this.bridge.exportModuleJSON(e.id);await this.state.copyText(`${e.id}.json`,n)}copyClientJson(){let e=JSON.stringify({mcpServers:{vex:{url:this.mcpHttpUrl()}}},null,2);this.state.copyText("MCP Client JSON",e)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-modules-panel"]],inputs:{onboardingMode:[1,"onboardingMode"]},outputs:{modulesChanged:"modulesChanged"},decls:43,vars:11,consts:[["aria-labelledby","modules-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","modules-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"panel-body"],["aria-label","Installed Modules",1,"section-block"],["aria-label","Starter Catalog",1,"section-block"],[1,"section-head-row"],[1,"section-heading"],["type","button",1,"primary-btn"],[1,"module-list"],[1,"all-installed-note"],["aria-label","MCP Server",1,"section-block","mcp-box"],[1,"mcp-header-row"],[1,"mcp-title-group"],[1,"mcp-status-pill"],["type","button",1,"mini-btn","accent",3,"click"],[1,"mod-desc"],[1,"mcp-endpoints"],[1,"mcp-row"],[1,"mcp-lbl"],[1,"mcp-code","font-mono"],["type","button",1,"mini-btn",3,"click"],["aria-label","External MCP & CLI Auth",1,"section-block","mcp-box"],[1,"module-card"],[1,"mod-row-1"],["aria-hidden","true",1,"mod-icon"],[1,"mod-name"],[1,"mod-cat"],[1,"mod-row-3"],[1,"mod-stats","font-mono"],[1,"mod-controls"],["type","button",1,"toggle-pill",3,"click"],["type","button",1,"mini-btn","danger",3,"click"],["type","button",1,"primary-btn",3,"click"],[1,"module-card","starter-card"],["type","button",1,"primary-btn","compact",3,"click"],["role","list","aria-label","Local CLI Auth Status",1,"cli-auth-row"],["role","listitem",1,"cli-auth-pill",3,"authed"],["role","listitem",1,"cli-auth-pill"],[1,"font-mono"],[1,"module-card","preset-card"],[1,"preset-cmd","font-mono"],[1,"preset-org-row"],["role","alert",1,"preset-error"],["type","button",1,"primary-btn","compact",3,"disabled"],["for","ado-org-input",1,"mcp-lbl"],["id","ado-org-input","type","text","placeholder","your-ado-org",1,"org-input","font-mono",3,"ngModelChange","ngModel"],["type","button",1,"mini-btn","accent",3,"click","disabled"],["type","button",1,"mini-btn","danger",3,"click","disabled"],["type","button",1,"primary-btn","compact",3,"click","disabled"]],template:function(n,r){n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4),v(),m(5,"p",4),g(6," Every module is optional and stored as an editable JSON file in your user modules folder. Toggle, update via MCP, or delete any module at any time. "),v()()(),m(7,"div",5),N(8,IV,6,1,"section",6),m(9,"section",7)(10,"div",8)(11,"h3",9),g(12,"Starter Catalog"),v(),N(13,TV,2,0,"button",10),v(),N(14,kV,3,0,"div",11)(15,AV,2,0,"p",12),v(),m(16,"section",13)(17,"div",14)(18,"div",15)(19,"h3",9),g(20,"MCP Server"),v(),m(21,"span",16),g(22),v()(),m(23,"button",17),M("click",function(){return r.copyClientJson()}),g(24," Copy Client JSON "),v()(),m(25,"p",18),g(26," Connect Claude Desktop, Cursor, Copilot, or VS Code to validate and publish modules or pattern rules live. "),v(),m(27,"div",19)(28,"div",20)(29,"span",21),g(30,"HTTP"),v(),m(31,"code",22),g(32),v(),m(33,"button",23),M("click",function(){return r.state.copyText("MCP HTTP URL",r.mcpHttpUrl())}),g(34," Copy "),v()(),m(35,"div",20)(36,"span",21),g(37,"Stdio"),v(),m(38,"code",22),g(39,"vex --mcp-stdio"),v(),m(40,"button",23),M("click",function(){return r.state.copyText("MCP Stdio Flag","vex --mcp-stdio")}),g(41," Copy "),v()()()(),N(42,qV,16,2,"section",24),v()()),n&2&&(p(4),K(" ",r.onboardingMode()?"Choose Starter Modules":"Modules & MCP"," "),p(4),k(!r.onboardingMode()&&r.installed().length>0?8:-1),p(5),k(r.onboardingMode()&&r.availableStarters().length>0?13:-1),p(),k(r.availableStarters().length>0?14:15),p(7),R("listening",r.mcpListening())("off",!r.mcpListening()),p(),K(" ",r.mcpListening()?"\u25CF Listening":"\u25CB Off"," "),p(10),F(r.mcpHttpUrl()),p(10),k(r.onboardingMode()?-1:42))},dependencies:[In,Yt,Mn,ln],styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
      }
      .studio-panel[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: var(--%NS%text-primary);
      }
      .panel-header[_ngcontent-%COMP%] {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--%NS%border-divider);
      }
      .header-copy[_ngcontent-%COMP%] {
        min-width: 0;
        flex: 1;
      }
      .panel-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      }
      .panel-sub[_ngcontent-%COMP%] {
        margin: 4px 0 0;
        font-size: 12.5px;
        color: var(--%NS%text-muted);
        line-height: 1.45;
      }
      .panel-body[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .close-btn[_ngcontent-%COMP%] {
        min-block-size: 28px;
        padding: 4px 11px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-secondary);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .close-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
      }
      .dialog-body[_ngcontent-%COMP%] {
        padding: 14px 16px 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .section-block[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .section-head-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .section-heading[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--%NS%text-secondary);
      }
      .module-list[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      
      .module-card[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 11px 12px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
      }
      .mod-row-1[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        width: 100%;
      }
      .mod-icon[_ngcontent-%COMP%] {
        font-size: 15px;
        line-height: 1;
        flex-shrink: 0;
      }
      .mod-name[_ngcontent-%COMP%] {
        font-size: 13.5px;
        font-weight: 700;
        color: var(--%NS%text-primary);
      }
      .mod-cat[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 600;
        padding: 1px 7px;
        border-radius: 999px;
        background: var(--%NS%bg-subtle);
        border: 1px solid var(--%NS%border-divider);
        color: var(--%NS%text-secondary);
      }
      .mod-desc[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
        line-height: 1.45;
        width: 100%;
      }
      .mod-row-3[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 7px;
        margin-top: 2px;
        border-top: 1px solid var(--%NS%border-divider);
      }
      .mod-stats[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-secondary);
      }
      .mod-controls[_ngcontent-%COMP%] {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .toggle-pill[_ngcontent-%COMP%] {
        min-block-size: 25px;
        padding: 2px 10px;
        border-radius: 999px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
      }
      .toggle-pill.on[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .mini-btn[_ngcontent-%COMP%] {
        min-block-size: 25px;
        padding: 2px 9px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .mini-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
      }
      .mini-btn.accent[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
        font-weight: 700;
      }
      .mini-btn.danger[_ngcontent-%COMP%] {
        background: var(--%NS%chip-red-bg);
        border-color: var(--%NS%chip-red-border);
        color: var(--%NS%chip-red-text);
      }
      .primary-btn[_ngcontent-%COMP%] {
        min-block-size: 28px;
        padding: 4px 12px;
        border-radius: 8px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .primary-btn.compact[_ngcontent-%COMP%] {
        min-block-size: 25px;
        padding: 2px 11px;
      }
      .all-installed-note[_ngcontent-%COMP%] {
        margin: 0;
        padding: 9px 12px;
        border-radius: 9px;
        border: 1px dashed var(--%NS%border-nested);
        background: var(--%NS%surface-l1);
        font-size: 12px;
        color: var(--%NS%text-muted);
      }
      .mcp-box[_ngcontent-%COMP%] {
        padding: 12px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l1);
      }
      .mcp-header-row[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .mcp-title-group[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .mcp-status-pill[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        padding: 1.5px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%text-muted);
      }
      .mcp-status-pill.listening[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .mcp-endpoints[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 4px;
      }
      .mcp-row[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: 52px minmax(0, 1fr) auto;
        align-items: center;
        gap: 8px;
        font-size: 12px;
      }
      .mcp-lbl[_ngcontent-%COMP%] {
        font-weight: 600;
        color: var(--%NS%text-muted);
      }
      .mcp-code[_ngcontent-%COMP%] {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 11.5px;
        color: var(--%NS%text-primary);
      }
      .cli-auth-row[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .cli-auth-pill[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2.5px 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%text-secondary);
      }
      .cli-auth-pill.authed[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .preset-cmd[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-secondary);
        overflow-x: auto;
        white-space: nowrap;
      }
      .preset-org-row[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: 36px minmax(0, 1fr);
        align-items: center;
        gap: 8px;
      }
      .org-input[_ngcontent-%COMP%] {
        min-block-size: 28px;
        padding: 3px 8px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-input);
        color: var(--%NS%text-primary);
        font-size: 11.5px;
      }
      .preset-error[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 11.5px;
        color: var(--%NS%chip-red-text);
      }`]})};var tl=["group","link","action-list","facts","segments","steps","convert","table","snippet"];var YV=(t,e)=>e.id,ZV=(t,e)=>e+t;function QV(t,e){if(t&1&&(m(0,"p",11),g(1),v()),t&2){let n=y();p(),F(n.testError())}}function KV(t,e){if(t&1&&(m(0,"span",26),g(1),v()),t&2){let n=y();p(),K(" \xB7 Nests ",n.children?.length," linked card(s) ")}}function JV(t,e){if(t&1&&(m(0,"div",12)(1,"div",25)(2,"strong"),g(3,"Matched:"),v(),m(4,"span"),g(5),v(),N(6,KV,2,1,"span",26),v(),ve(7,"app-rolodex-card-shell",27),v()),t&2){let n=e,r=y();p(5),F(r.matchedRuleLabel()),p(),k(n.children?.length?6:-1),p(),re("node",n)("depth",0)}}function XV(t,e){if(t&1&&(m(0,"span",32),g(1),v()),t&2){let n=y().$implicit;p(),F(n.checksum)}}function ej(t,e){t&1&&(m(0,"span",33),g(1,"Live GET"),v())}function tj(t,e){t&1&&(m(0,"span",34),g(1,"Live MCP"),v())}function nj(t,e){if(t&1&&(m(0,"span",42),g(1),v()),t&2){let n=e.$implicit;p(),F(n)}}function rj(t,e){if(t&1){let n=j();m(0,"article",28)(1,"div",29)(2,"div",30)(3,"span",31),g(4),v(),m(5,"strong"),g(6),v(),N(7,XV,2,1,"span",32),N(8,ej,2,0,"span",33),N(9,tj,2,0,"span",34),v(),m(10,"button",35),M("click",function(){let o=E(n).$implicit,i=y();return S(i.toggleRuleEnabled(o))}),m(11,"span",36),ve(12,"span",37),v(),m(13,"span",38),g(14),v()()(),m(15,"p",39),g(16),v(),m(17,"div",40)(18,"div",41),q(19,nj,2,1,"span",42,ZV),v(),m(21,"div",43)(22,"button",44),M("click",function(){let o=E(n).$implicit,i=y();return S(i.loadIntoEditor(o))}),g(23," Edit JSON "),v(),m(24,"button",45),M("click",function(){let o=E(n).$implicit,i=y();return S(i.removeRule(o))}),g(25," Delete "),v()()()()}if(t&2){let n=e.$implicit,r=y();R("disabled",!r.isRuleEnabled(n)),p(4),F(n.icon||"\u{1F50D}"),p(2),F(n.name),p(),k(n.checksum?7:-1),p(),k(n.liveHttp?8:-1),p(),k(n.liveMcp?9:-1),p(),R("on",r.isRuleEnabled(n)),A("aria-checked",r.isRuleEnabled(n))("aria-label",(r.isRuleEnabled(n)?"Disable ":"Enable ")+n.name),p(4),F(r.isRuleEnabled(n)?"On":"Off"),p(2),F(r.ruleExample(n)),p(3),Y(r.linkedEntityTargets(n)),p(5),A("aria-label","Delete rule "+n.name)}}function oj(t,e){t&1&&(m(0,"p",19),g(1,' No pattern rules loaded. Install the "Reference Number Decoders" starter module or add a custom rule below. '),v())}function ij(t,e){if(t&1&&(m(0,"code",23),g(1),v()),t&2){let n=y();p(),F(n.editingRuleId())}}function sj(t,e){t&1&&(m(0,"div",46)(1,"span",53),g(2,"Regex"),v(),m(3,"code",54),g(4),v()()),t&2&&(p(4),F(e))}function aj(t,e){if(t&1&&(m(0,"li"),g(1),v()),t&2){let n=e.$implicit;p(),F(n)}}function lj(t,e){if(t&1&&(m(0,"ul",49),q(1,aj,2,1,"li",null,Ri),v()),t&2){let n=y(2);p(),Y(n.validationErrors())}}function cj(t,e){if(t&1&&(m(0,"p",50),g(1),v()),t&2){let n=y(2);p(),F(n.saveError())}}function dj(t,e){if(t&1){let n=j();m(0,"div",24),N(1,sj,5,1,"div",46),m(2,"label",47),g(3,"PatternRule JSON"),v(),m(4,"textarea",48),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.onDraftChange(o))}),v(),N(5,lj,3,0,"ul",49),N(6,cj,2,1,"p",50),m(7,"div",51)(8,"button",44),M("click",function(){E(n);let o=y();return S(o.resetDraft())}),g(9,"New Template"),v(),m(10,"button",52),M("click",function(){E(n);let o=y();return S(o.saveDraft())}),g(11," Save Rule "),v()()()}if(t&2){let n,r=y();p(),k((n=r.draftRegexPreview())?1:-1,n),p(3),re("ngModel",r.draftJson()),ze(),p(),k(r.validationErrors().length>0?5:-1),p(),k(r.saveError()?6:-1),p(4),re("disabled",r.validationErrors().length>0)}}var qu=class t{patternsChanged=Fr();bridge=_(st);state=_(Ye);rules=O([]);testSample=O("");testPreview=O(null);matchedRuleLabel=O("");testError=O("");saveError=O("");draftJson=O("");editorOpen=O(!1);parsedDraft=V(()=>{let e=this.draftJson().trim();if(!e)return{rule:null,errors:["JSON cannot be empty."]};let n;try{n=JSON.parse(e)}catch(i){return{rule:null,errors:[i instanceof Error?`Invalid JSON: ${i.message}`:"Invalid JSON syntax."]}}if(!n||typeof n!="object"||Array.isArray(n))return{rule:null,errors:["PatternRule must be a JSON object."]};let r=n,o=[];if(r.id?.trim()||o.push('Missing required field "id".'),r.name?.trim()||o.push('Missing required field "name".'),r.titleTemplate?.trim()||o.push('Missing required field "titleTemplate".'),!r.regex?.trim())o.push('Missing required field "regex".');else try{new RegExp(r.regex.replace(/\(\?P<([^>]+)>/g,"(?<$1>"))}catch(i){o.push(`Invalid regex: ${i instanceof Error?i.message:"syntax error"}`)}if(r.layout&&!tl.includes(r.layout)&&o.push(`Invalid layout "${r.layout}". Must be one of: ${tl.join(", ")}.`),r.liveHttp){let i=r.liveHttp,s=i.urlTemplate?.trim()??"";s?/^https?:\/\//i.test(s)||o.push("liveHttp.urlTemplate must use http:// or https://."):o.push("liveHttp.urlTemplate is required."),i.trigger&&i.trigger!=="auto"&&i.trigger!=="manual"&&o.push(`Invalid liveHttp.trigger "${i.trigger}" (expected "auto" or "manual").`),typeof i.timeoutMs=="number"&&(i.timeoutMs<0||i.timeoutMs>5e3)&&o.push("liveHttp.timeoutMs must be between 0 and 5000.");let a=i.auth?.trim()??"";if(a&&!["none","gh_cli","az_devops"].includes(a)&&!/^env:[A-Z][A-Z0-9_]{0,63}$/.test(a)&&o.push(`Invalid liveHttp.auth "${a}" (allowed: none, gh_cli, az_devops, env:VAR_NAME; inline secrets forbidden).`),i.headers)for(let[c,d]of Object.entries(i.headers)){let u=c.toLowerCase();["authorization","proxy-authorization","cookie","x-api-key"].includes(u)||u.includes("token")||u.includes("secret")?o.push(`Forbidden auth header "${c}" in liveHttp.headers.`):/^(bearer |basic |ghp_|github_pat_|sk-)/i.test(String(d).trim())&&o.push(`Inline credential detected in liveHttp.headers["${c}"].`)}let l=i.resultCard?.layout;(!l||!["facts","table","steps","link"].includes(l))&&o.push("liveHttp.resultCard.layout must be one of: facts, table, steps, link.")}return{rule:o.length===0?r:null,errors:o}});validationErrors=V(()=>this.parsedDraft().errors);editingRuleId=V(()=>this.parsedDraft().rule?.id??"");draftRegexPreview=V(()=>this.parsedDraft().rule?.regex??"");constructor(){this.resetDraft()}ngOnInit(){this.refresh()}async refresh(){this.rules.set(await this.bridge.listPatternRules())}isRuleEnabled(e){return e.enabled!==!1}ruleExample(e){if(e.example?.trim())return`Example: ${e.example.trim()}`;let n=e.description?.trim()??"",r=n.match(/\(e\.g\.\s*([^)]+)\)/i);return r?.[1]?`Example: ${r[1].trim()}`:n||e.titleTemplate}linkedEntityTargets(e){let n=[];for(let r of e.linkRules??[]){let o=r.targetEntityKey||r.targetTag;o&&n.push(o)}for(let r of e.linkEntityKeys??[])r&&!n.includes(r)&&n.push(r);return n}toggleEditor(){this.editorOpen.update(e=>!e)}startNewRule(){this.resetDraft(),this.editorOpen.set(!0)}loadIntoEditor(e){this.draftJson.set(JSON.stringify(e,null,2)),this.saveError.set(""),this.editorOpen.set(!0)}onDraftChange(e){this.draftJson.set(e),this.saveError.set("")}resetDraft(){this.saveError.set(""),this.draftJson.set(JSON.stringify({id:"custom-ref",name:"Custom Reference Decoder",enabled:!0,priority:60,normalize:["trim","uppercase"],regex:"^(?P<prefix>REF)-(?P<branch>[A-Z]{3})-(?P<num>\\d{6})$",titleTemplate:"Reference \xB7 {{prefix}}-{{branch}}-{{num}}",layout:"segments",icon:"\u{1F9E9}",defaultExpanded:!0,chips:[{label:"REF",tone:"blue"},{label:"Valid \u2713",tone:"green"},{label:"Origin: {{branch}}",tone:"neutral"}],segments:[{value:"{{prefix}}",role:"TYPE",meaning:"Standard Ref",tone:"blue"},{value:"{{branch}}",role:"BRANCH",meaning:"Origin {{branch}}",tone:"amber"},{value:"{{num}}",role:"SEQUENCE",meaning:"Record #",tone:"green"}],explanationTemplate:"Structured reference linking record {{num}} directly to branch {{branch}}.",linkRules:[{targetEntityKey:"loc:{{branch}}",autoExpand:!0,nestChildren:!0,maxDepth:2}]},null,2))}async toggleRuleEnabled(e){let n=!this.isRuleEnabled(e),r=await this.bridge.upsertPatternRule({...e,enabled:n});this.rules.set(r),this.patternsChanged.emit(),this.state.showToast(`Pattern "${e.name}" ${n?"enabled":"disabled"}`,"info")}async saveDraft(){let{rule:e,errors:n}=this.parsedDraft();if(!(!e||n.length>0))try{let r=await this.bridge.upsertPatternRule(e);this.rules.set(r),this.saveError.set(""),this.patternsChanged.emit(),this.state.showToast(`Saved pattern rule "${e.name||e.id}"`,"info")}catch(r){this.saveError.set(r instanceof Error?r.message:"Failed to save PatternRule")}}async removeRule(e){let n=await this.bridge.deletePatternRule(e.id);this.rules.set(n),this.patternsChanged.emit(),this.state.showToast(`Deleted pattern rule "${e.id}"`,"info")}async runTest(){this.testError.set(""),this.testPreview.set(null),this.matchedRuleLabel.set("");let e=this.testSample().trim();if(!e){this.testError.set("Enter a sample ID to test.");return}try{let n=[],r=this.parsedDraft().rule;this.editorOpen()&&r&&n.push(r);let o=[...this.rules()].filter(i=>this.isRuleEnabled(i)).sort((i,s)=>(s.priority??0)-(i.priority??0));for(let i of o)n.some(s=>s.id===i.id)||n.push(i);!this.editorOpen()&&r&&!n.some(i=>i.id===r.id)&&n.push(r);for(let i of n){let s=await this.bridge.testPatternRule(i,e);if(s){this.matchedRuleLabel.set(`${i.name} (${i.id})`),this.testPreview.set({...s,defaultExpanded:!0,pinnable:!1});return}}this.testError.set(`No active pattern rule matched "${e}"`)}catch(n){this.testError.set(n instanceof Error?n.message:"Test failed")}}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-patterns-panel"]],outputs:{patternsChanged:"patternsChanged"},decls:35,vars:10,consts:[["aria-labelledby","patterns-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","patterns-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"panel-body"],["aria-label","Live Pattern Tester",1,"section-block","live-test-card"],["for","pattern-test-input",1,"section-heading"],[1,"tester-row"],["id","pattern-test-input","type","text","placeholder","Test an ID, e.g. MSCU1234565 or 176-12345675",1,"tester-input","font-mono",3,"ngModelChange","keydown.enter","ngModel"],["type","button",1,"primary-btn",3,"click"],[1,"err-msg"],[1,"preview-wrap"],["aria-label","Pattern Rules",1,"section-block"],[1,"section-head-row"],[1,"section-heading"],["type","button",1,"mini-btn","accent",3,"click"],[1,"rule-list"],[1,"rule-card",3,"disabled"],[1,"empty-note"],["aria-label","Pattern JSON Editor",1,"section-block","editor-disclosure"],["type","button",1,"disclosure-trigger",3,"click"],["aria-hidden","true",1,"disclosure-chevron"],[1,"editing-id","font-mono"],[1,"editor-panel"],[1,"preview-banner"],[1,"preview-sub"],[3,"node","depth"],[1,"rule-card"],[1,"rule-row-1"],[1,"rule-title"],["aria-hidden","true"],[1,"badge-green"],[1,"badge-blue"],[1,"badge-amber"],["type","button","role","switch",1,"switch-btn",3,"click"],["aria-hidden","true",1,"switch-track"],[1,"switch-thumb"],[1,"switch-text"],[1,"rule-example"],[1,"rule-row-3"],[1,"link-pills"],[1,"link-pill","font-mono"],[1,"rule-actions"],["type","button",1,"mini-btn",3,"click"],["type","button",1,"mini-btn","danger",3,"click"],[1,"regex-preview"],["for","pattern-json-editor",1,"visually-hidden"],["id","pattern-json-editor","rows","9","spellcheck","false",1,"json-editor","font-mono",3,"ngModelChange","ngModel"],["role","alert",1,"validation-errors"],["role","alert",1,"err-msg"],[1,"editor-footer"],["type","button",1,"primary-btn",3,"click","disabled"],[1,"regex-lbl"],[1,"regex-code","font-mono"]],template:function(n,r){if(n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4," Pattern Rules "),v(),m(5,"p",4),g(6," Test tracking numbers and IDs live, toggle active decoders, or edit rule JSON (~/.vex/patterns/). "),v()()(),m(7,"div",5)(8,"section",6)(9,"label",7),g(10,"Live Test"),v(),m(11,"div",8)(12,"input",9),Ue(),M("ngModelChange",function(i){return r.testSample.set(i)})("keydown.enter",function(){return r.runTest()}),v(),m(13,"button",10),M("click",function(){return r.runTest()}),g(14,"Test"),v()(),N(15,QV,2,1,"p",11),N(16,JV,8,4,"div",12),v(),m(17,"section",13)(18,"div",14)(19,"h3",15),g(20),v(),m(21,"button",16),M("click",function(){return r.startNewRule()}),g(22," + New Rule "),v()(),m(23,"div",17),q(24,rj,26,14,"article",18,YV),N(26,oj,2,0,"p",19),v()(),m(27,"section",20)(28,"button",21),M("click",function(){return r.toggleEditor()}),m(29,"span",22),g(30,"\u25B8"),v(),m(31,"span",15),g(32,"Edit JSON"),v(),N(33,ij,2,1,"code",23),v(),N(34,dj,12,5,"div",24),v()()()),n&2){let o;p(12),re("ngModel",r.testSample()),ze(),p(3),k(r.testError()?15:-1),p(),k((o=r.testPreview())?16:-1,o),p(4),K("Pattern Rules (",r.rules().length,")"),p(4),Y(r.rules()),p(2),k(r.rules().length===0?26:-1),p(2),A("aria-expanded",r.editorOpen()),p(),R("open",r.editorOpen()),p(4),k(r.editingRuleId()?33:-1),p(),k(r.editorOpen()?34:-1)}},dependencies:[In,Yt,Mn,ln,Hr],styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
      }
      .studio-panel[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: var(--%NS%text-primary);
      }
      .panel-header[_ngcontent-%COMP%] {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--%NS%border-divider);
      }
      .header-copy[_ngcontent-%COMP%] {
        min-width: 0;
        flex: 1;
      }
      .panel-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      }
      .panel-sub[_ngcontent-%COMP%] {
        margin: 4px 0 0;
        font-size: 12.5px;
        color: var(--%NS%text-muted);
        line-height: 1.45;
      }
      .panel-body[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .section-block[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .section-head-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .section-heading[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--%NS%text-secondary);
      }
      .live-test-card[_ngcontent-%COMP%] {
        padding: 12px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l1);
      }
      .tester-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .tester-input[_ngcontent-%COMP%] {
        flex: 1;
        min-width: 0;
        min-block-size: 34px;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-input);
        color: var(--%NS%text-primary);
        font-size: 12.5px;
      }
      .tester-input[_ngcontent-%COMP%]:focus {
        border-color: var(--%NS%accent);
        outline: none;
      }
      .preview-wrap[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .preview-banner[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        padding: 6px 10px;
        border-radius: 8px;
        background: var(--%NS%chip-green-bg);
        border: 1px solid var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
        font-size: 12px;
      }
      .preview-sub[_ngcontent-%COMP%] {
        opacity: 0.85;
      }
      .rule-list[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .rule-card[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
        transition: opacity 0.14s ease;
      }
      .rule-card.disabled[_ngcontent-%COMP%] {
        opacity: 0.65;
      }
      .rule-row-1[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .rule-title[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        min-width: 0;
      }
      .badge-green[_ngcontent-%COMP%], 
   .badge-blue[_ngcontent-%COMP%], 
   .badge-amber[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 700;
        padding: 1px 7px;
        border-radius: 999px;
      }
      .badge-green[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border: 1px solid var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .badge-blue[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border: 1px solid var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .badge-amber[_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        border: 1px solid var(--%NS%chip-amber-border);
        color: var(--%NS%chip-amber-text);
      }
      .switch-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 6px 2px 4px;
        border-radius: 999px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-muted);
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
      }
      .switch-btn.on[_ngcontent-%COMP%] {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .switch-track[_ngcontent-%COMP%] {
        width: 24px;
        height: 14px;
        border-radius: 999px;
        background: var(--%NS%border-nested);
        position: relative;
        transition: background-color 0.14s ease;
      }
      .switch-btn.on[_ngcontent-%COMP%]   .switch-track[_ngcontent-%COMP%] {
        background: var(--%NS%dot-green);
      }
      .switch-thumb[_ngcontent-%COMP%] {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--%NS%surface-l0);
        transition: transform 0.14s ease;
      }
      .switch-btn.on[_ngcontent-%COMP%]   .switch-thumb[_ngcontent-%COMP%] {
        transform: translateX(10px);
      }
      .rule-example[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
        line-height: 1.4;
      }
      .rule-row-3[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 6px;
        border-top: 1px solid var(--%NS%border-divider);
      }
      .link-pills[_ngcontent-%COMP%] {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        min-width: 0;
        flex: 1;
      }
      .link-pill[_ngcontent-%COMP%] {
        padding: 1.5px 6px;
        border-radius: 5px;
        background: var(--%NS%chip-blue-bg);
        border: 1px solid var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
        font-size: 10.5px;
      }
      .rule-actions[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .editor-disclosure[_ngcontent-%COMP%] {
        border-radius: 10px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%surface-l1);
        overflow: hidden;
      }
      .disclosure-trigger[_ngcontent-%COMP%] {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 10px 12px;
        border: 0;
        background: transparent;
        color: var(--%NS%text-primary);
        text-align: start;
        cursor: pointer;
      }
      .disclosure-trigger[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
      }
      .disclosure-chevron[_ngcontent-%COMP%] {
        display: inline-block;
        font-size: 12px;
        color: var(--%NS%text-muted);
        transition: transform 0.14s ease;
      }
      .disclosure-chevron.open[_ngcontent-%COMP%] {
        transform: rotate(90deg);
      }
      .editing-id[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-muted);
      }
      .editor-panel[_ngcontent-%COMP%] {
        padding: 0 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .regex-preview[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
      }
      .regex-lbl[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        color: var(--%NS%text-muted);
        flex-shrink: 0;
      }
      .regex-code[_ngcontent-%COMP%] {
        font-size: 11.5px;
        color: var(--%NS%text-secondary);
        white-space: nowrap;
        overflow-x: auto;
        min-width: 0;
        flex: 1;
      }
      .json-editor[_ngcontent-%COMP%] {
        width: 100%;
        padding: 9px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-input);
        color: var(--%NS%text-primary);
        font-size: 11.5px;
        line-height: 1.45;
        resize: vertical;
      }
      .validation-errors[_ngcontent-%COMP%] {
        margin: 0;
        padding: 8px 10px 8px 24px;
        border-radius: 8px;
        background: var(--%NS%chip-red-bg);
        border: 1px solid var(--%NS%chip-red-border);
        color: var(--%NS%chip-red-text);
        font-size: 11.5px;
        line-height: 1.45;
      }
      .editor-footer[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
      }
      .mini-btn[_ngcontent-%COMP%] {
        min-block-size: 25px;
        padding: 2px 9px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .mini-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
      }
      .mini-btn.accent[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
        font-weight: 700;
      }
      .mini-btn.danger[_ngcontent-%COMP%] {
        background: var(--%NS%chip-red-bg);
        border-color: var(--%NS%chip-red-border);
        color: var(--%NS%chip-red-text);
      }
      .primary-btn[_ngcontent-%COMP%] {
        min-block-size: 32px;
        padding: 4px 13px;
        border-radius: 8px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
      }
      .primary-btn[_ngcontent-%COMP%]:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .err-msg[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%chip-red-text);
      }
      .empty-note[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
      }`]})};function uj(t,e){if(t&1&&(m(0,"option",19),g(1),v()),t&2){let n=e.$implicit;re("value",n),p(),F(n)}}function pj(t,e){if(t&1){let n=j();m(0,"div",12)(1,"label",27),g(2,"Target URL"),v(),m(3,"input",28),Ue(),M("ngModelChange",function(o){E(n);let i=y(2);return S(i.cardUrl.set(o))}),v()()}if(t&2){let n=y(2);p(3),re("ngModel",n.cardUrl()),ze()}}function fj(t,e){if(t&1){let n=j();m(0,"div",11)(1,"div",12)(2,"label",29),g(3,"Language"),v(),m(4,"input",30),Ue(),M("ngModelChange",function(o){E(n);let i=y(2);return S(i.snippetLang.set(o))}),v()()(),m(5,"div",12)(6,"label",31),g(7,"Snippet Body"),v(),m(8,"textarea",32),Ue(),M("ngModelChange",function(o){E(n);let i=y(2);return S(i.snippetBody.set(o))}),v()()}if(t&2){let n=y(2);p(4),re("ngModel",n.snippetLang()),ze(),p(4),re("placeholder",n.snippetPlaceholder)("ngModel",n.snippetBody()),ze()}}function hj(t,e){if(t&1){let n=j();m(0,"div",12)(1,"label",33),g(2,"Layout Data JSON"),v(),m(3,"textarea",34),Ue(),M("ngModelChange",function(o){E(n);let i=y(2);return S(i.cardDataJson.set(o))}),v()()}if(t&2){let n=y(2);p(3),re("ngModel",n.cardDataJson()),ze()}}function gj(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=y(2);p(),F(n.cardError())}}function mj(t,e){if(t&1){let n=j();m(0,"form",10),M("ngSubmit",function(){E(n);let o=y();return S(o.saveCard())}),m(1,"div",11)(2,"div",12)(3,"label",13),g(4,"Title"),v(),m(5,"input",14),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.cardTitle.set(o))}),v()(),m(6,"div",12)(7,"label",15),g(8,"Collection"),v(),m(9,"input",16),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.cardCollection.set(o))}),v()(),m(10,"div",12)(11,"label",17),g(12,"Layout"),v(),m(13,"select",18),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.onLayoutChange(o))}),q(14,uj,2,2,"option",19,Ri),v()(),m(16,"div",12)(17,"label",20),g(18,"Icon"),v(),m(19,"input",21),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.cardIcon.set(o))}),v()()(),m(20,"div",12)(21,"label",22),g(22,"Tags (comma-separated)"),v(),m(23,"input",23),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.cardTags.set(o))}),v()(),N(24,pj,4,1,"div",12)(25,fj,9,3)(26,hj,4,1,"div",12),N(27,gj,2,1,"p",24),m(28,"div",25)(29,"button",26),g(30),v()()()}if(t&2){let n=y();p(5),re("ngModel",n.cardTitle()),ze(),p(4),re("ngModel",n.cardCollection()),ze(),p(4),re("ngModel",n.cardLayout()),ze(),p(),Y(n.layouts),p(5),re("ngModel",n.cardIcon()),ze(),p(4),re("ngModel",n.cardTags()),ze(),p(),k(n.cardLayout()==="link"?24:n.cardLayout()==="snippet"?25:26),p(3),k(n.cardError()?27:-1),p(2),re("disabled",n.saving()||!n.canSaveCard()),p(),K(" ",n.saving()?"Saving\u2026":"Save Card"," ")}}function vj(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=y(2);p(),F(n.moduleError())}}function yj(t,e){if(t&1){let n=j();m(0,"section",8)(1,"div",35)(2,"label",36),g(3,"Module Manifest JSON (~/.vex/modules/)"),v(),m(4,"button",37),M("click",function(){E(n);let o=y();return S(o.resetModuleDraft())}),g(5,"Load Example"),v()(),m(6,"textarea",38),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.moduleJson.set(o))}),v(),N(7,vj,2,1,"p",24),m(8,"div",25)(9,"button",39),M("click",function(){E(n);let o=y();return S(o.saveModule())}),g(10),v()()()}if(t&2){let n=y();p(6),re("ngModel",n.moduleJson()),ze(),p(),k(n.moduleError()?7:-1),p(2),re("disabled",n.saving()),p(),K(" ",n.saving()?"Importing\u2026":"Validate & Import Module"," ")}}function bj(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=y(2);p(),F(n.patternError())}}function Cj(t,e){if(t&1){let n=j();m(0,"section",9)(1,"div",35)(2,"label",40),g(3,"PatternRule JSON (~/.vex/patterns/)"),v(),m(4,"button",37),M("click",function(){E(n);let o=y();return S(o.resetPatternDraft())}),g(5,"Load Example"),v()(),m(6,"textarea",41),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.patternJson.set(o))}),v(),N(7,bj,2,1,"p",24),m(8,"div",25)(9,"button",39),M("click",function(){E(n);let o=y();return S(o.savePattern())}),g(10),v()()()}if(t&2){let n=y();p(6),re("ngModel",n.patternJson()),ze(),p(),k(n.patternError()?7:-1),p(2),re("disabled",n.saving()),p(),K(" ",n.saving()?"Saving\u2026":"Save Pattern Rule"," ")}}var tM=JSON.stringify({id:"my-team-links",name:"My Team Links",category:"Workspace",description:"Editable team bookmarks and reference snippets.",icon:"\u{1F9ED}",version:"1.0.0",defaultEnabled:!0,cards:[{title:"Engineering Runbook",collection:"workspace",layout:"link",icon:"\u{1F4D8}",chips:[{label:"Runbook",tone:"blue"}],data:{url:"https://example.com/runbook"}}]},null,2),nM=JSON.stringify({id:"ticket-ref",name:"Support Ticket Decoder",enabled:!0,priority:60,normalize:["trim","uppercase"],regex:"^(?P<proj>[A-Z]{2,5})-(?P<num>\\d{3,6})$",titleTemplate:"Ticket \xB7 {{proj}}-{{num}}",layout:"segments",icon:"\u{1F3AB}",defaultExpanded:!0,chips:[{label:"{{proj}}",tone:"blue"},{label:"Ticket",tone:"neutral"}],segments:[{value:"{{proj}}",role:"PROJECT",meaning:"Team prefix",tone:"blue"},{value:"{{num}}",role:"NUMBER",meaning:"Issue sequence",tone:"green"}],explanationTemplate:"Structured ticket reference {{proj}}-{{num}}."},null,2),Yu=class t{catalogChanged=Fr();bridge=_(st);state=_(Ye);layouts=tl;snippetPlaceholder="kubectl get pods -n {{namespace}}";mode=O("card");saving=O(!1);cardTitle=O("");cardCollection=O("bookmarks");cardLayout=O("link");cardIcon=O("\u{1F310}");cardTags=O("");cardUrl=O("");snippetLang=O("bash");snippetBody=O("");cardDataJson=O(JSON.stringify({summary:"Quick reference",facts:[{label:"Key",value:"Value",copyable:!0}]},null,2));cardError=O("");moduleJson=O(tM);moduleError=O("");patternJson=O(nM);patternError=O("");canSaveCard=V(()=>!this.cardTitle().trim()||!this.cardCollection().trim()?!1:this.cardLayout()==="link"?!!this.cardUrl().trim():this.cardLayout()==="snippet"?!!this.snippetBody().trim():!!this.cardDataJson().trim());onLayoutChange(e){this.cardLayout.set(e),this.cardError.set("");let r={group:{meta:{}},facts:{summary:"",facts:[{label:"Key",value:"Value",copyable:!0}]},"action-list":{rows:[{primary:"Primary Item",actions:[{label:"Copy",type:"copy",value:"value"}]}]},steps:{steps:[{label:"Step 1"},{label:"Step 2"}],activeStep:0,summary:"Workflow overview"},table:{columns:["Column A","Column B"],rows:[["Row 1","Value 1"]]},segments:{segments:[{value:"ABC",role:"PREFIX",meaning:"Example",tone:"blue"}],explanation:"Token breakdown."},convert:{input:"1 unit",output:"2 units"}}[e];r&&this.cardDataJson.set(JSON.stringify(r,null,2))}async saveCard(){this.cardError.set("");let e=this.cardTitle().trim(),n=this.cardCollection().trim(),r=this.cardLayout();if(!e||!n){this.cardError.set("Title and collection are required.");return}let o;if(r==="link"){let a=this.cardUrl().trim();if(!/^https?:\/\//i.test(a)){this.cardError.set("Target URL must start with http:// or https://.");return}o={url:a}}else if(r==="snippet"){let a=this.snippetBody().trim();if(!a){this.cardError.set("Snippet body cannot be empty.");return}o={language:this.snippetLang().trim()||"text",body:a}}else try{let a=JSON.parse(this.cardDataJson());if(!a||typeof a!="object"||Array.isArray(a)){this.cardError.set("Layout data must be a JSON object.");return}o=a}catch(a){this.cardError.set(a instanceof Error?a.message:"Invalid JSON payload");return}let i=this.cardTags().split(",").map(a=>a.trim()).filter(Boolean),s={title:e,collection:n,layout:r,icon:this.cardIcon().trim()||"\u{1F4C4}",tags:i,data:o};this.saving.set(!0);try{await this.bridge.upsertCard(s),this.state.showToast(`Saved card "${e}"`,"info"),this.cardTitle.set(""),this.cardUrl.set(""),this.snippetBody.set(""),this.catalogChanged.emit()}catch(a){this.cardError.set(a instanceof Error?a.message:"Failed to save card")}finally{this.saving.set(!1)}}resetModuleDraft(){this.moduleJson.set(tM),this.moduleError.set("")}async saveModule(){this.moduleError.set("");let e=this.moduleJson().trim();if(!e){this.moduleError.set("Module JSON cannot be empty.");return}try{JSON.parse(e)}catch(n){this.moduleError.set(n instanceof Error?n.message:"Invalid JSON syntax");return}this.saving.set(!0);try{let n=await this.bridge.importModuleJSON(e);this.state.showToast(`Imported module "${n?.name||"Custom Module"}"`,"info"),this.catalogChanged.emit()}catch(n){this.moduleError.set(n instanceof Error?n.message:"Module validation failed")}finally{this.saving.set(!1)}}resetPatternDraft(){this.patternJson.set(nM),this.patternError.set("")}async savePattern(){this.patternError.set("");let e;try{e=JSON.parse(this.patternJson())}catch(n){this.patternError.set(n instanceof Error?n.message:"Invalid JSON syntax");return}if(!e?.id?.trim()||!e?.regex?.trim()||!e?.titleTemplate?.trim()){this.patternError.set("PatternRule requires id, regex, and titleTemplate.");return}this.saving.set(!0);try{await this.bridge.upsertPatternRule(e),this.state.showToast(`Saved pattern rule "${e.name||e.id}"`,"info"),this.catalogChanged.emit()}catch(n){this.patternError.set(n instanceof Error?n.message:"Failed to save PatternRule")}finally{this.saving.set(!1)}}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-studio-create-panel"]],outputs:{catalogChanged:"catalogChanged"},decls:17,vars:10,consts:[["aria-labelledby","create-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","create-panel-title",1,"panel-title"],[1,"panel-sub"],["role","tablist","aria-label","Creation type",1,"mode-tabs"],["type","button","role","tab",1,"mode-tab",3,"click"],[1,"author-card"],["aria-label","Import Module JSON",1,"author-card"],["aria-label","Create Pattern Rule",1,"author-card"],[1,"author-card",3,"ngSubmit"],[1,"field-grid"],[1,"field"],["for","create-card-title",1,"field-label"],["id","create-card-title","name","title","type","text","placeholder","e.g. Production Grafana Dashboard","required","",1,"text-input",3,"ngModelChange","ngModel"],["for","create-card-collection",1,"field-label"],["id","create-card-collection","name","collection","type","text","placeholder","e.g. bookmarks","required","",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-card-layout",1,"field-label"],["id","create-card-layout","name","layout",1,"text-input",3,"ngModelChange","ngModel"],[3,"value"],["for","create-card-icon",1,"field-label"],["id","create-card-icon","name","icon","type","text","placeholder","e.g. \u{1F310}",1,"text-input",3,"ngModelChange","ngModel"],["for","create-card-tags",1,"field-label"],["id","create-card-tags","name","tags","type","text","placeholder","ops, dashboards, metrics",1,"text-input",3,"ngModelChange","ngModel"],["role","alert",1,"err-msg"],[1,"action-bar"],["type","submit",1,"primary-btn",3,"disabled"],["for","create-card-url",1,"field-label"],["id","create-card-url","name","url","type","url","placeholder","https://example.com","required","",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-snippet-lang",1,"field-label"],["id","create-snippet-lang","name","language","type","text","placeholder","bash",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-snippet-body",1,"field-label"],["id","create-snippet-body","name","snippetBody","rows","6",1,"code-input","font-mono",3,"ngModelChange","placeholder","ngModel"],["for","create-card-data",1,"field-label"],["id","create-card-data","name","cardData","rows","8",1,"code-input","font-mono",3,"ngModelChange","ngModel"],[1,"field-head"],["for","create-module-json",1,"field-label"],["type","button",1,"mini-btn",3,"click"],["id","create-module-json","rows","14",1,"code-input","font-mono",3,"ngModelChange","ngModel"],["type","button",1,"primary-btn",3,"click","disabled"],["for","create-pattern-json",1,"field-label"],["id","create-pattern-json","rows","14",1,"code-input","font-mono",3,"ngModelChange","ngModel"]],template:function(n,r){n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4,"Create / Author"),v(),m(5,"p",4),g(6," Author individual cards, import strict 9-layout module packs, or register custom pattern rules. Changes index immediately and sync to the Search HUD. "),v()()(),m(7,"div",5)(8,"button",6),M("click",function(){return r.mode.set("card")}),g(9," New Card "),v(),m(10,"button",6),M("click",function(){return r.mode.set("module")}),g(11," New Module JSON "),v(),m(12,"button",6),M("click",function(){return r.mode.set("pattern")}),g(13," New Pattern Rule "),v()(),N(14,mj,31,9,"form",7)(15,yj,11,4,"section",8)(16,Cj,11,4,"section",9),v()),n&2&&(p(8),R("is-active",r.mode()==="card"),A("aria-selected",r.mode()==="card"),p(2),R("is-active",r.mode()==="module"),A("aria-selected",r.mode()==="module"),p(2),R("is-active",r.mode()==="pattern"),A("aria-selected",r.mode()==="pattern"),p(2),k(r.mode()==="card"?14:r.mode()==="module"?15:16))},dependencies:[In,Su,Tu,ku,Yt,Wi,Mn,Du,Po,ln,Gi],styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
      }
      .studio-panel[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: var(--%NS%text-primary);
      }
      .panel-header[_ngcontent-%COMP%] {
        padding-bottom: 12px;
        border-bottom: 1px solid var(--%NS%border-divider);
      }
      .panel-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      }
      .panel-sub[_ngcontent-%COMP%] {
        margin: 4px 0 0;
        font-size: 12.5px;
        color: var(--%NS%text-muted);
        line-height: 1.45;
      }
      .mode-tabs[_ngcontent-%COMP%] {
        display: inline-flex;
        gap: 4px;
        padding: 3px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        align-self: flex-start;
      }
      .mode-tab[_ngcontent-%COMP%] {
        min-block-size: 30px;
        padding: 4px 12px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .mode-tab[_ngcontent-%COMP%]:hover {
        color: var(--%NS%text-primary);
      }
      .mode-tab.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        box-shadow: var(--%NS%shadow-card);
      }
      .author-card[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border-radius: 12px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
      }
      .field-grid[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .field[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .field-head[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .field-label[_ngcontent-%COMP%] {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--%NS%text-secondary);
      }
      .text-input[_ngcontent-%COMP%], 
   .code-input[_ngcontent-%COMP%] {
        width: 100%;
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-input);
        color: var(--%NS%text-primary);
        font-size: 12.5px;
      }
      .code-input[_ngcontent-%COMP%] {
        resize: vertical;
        line-height: 1.45;
      }
      .action-bar[_ngcontent-%COMP%] {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .primary-btn[_ngcontent-%COMP%] {
        min-block-size: 32px;
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .primary-btn[_ngcontent-%COMP%]:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .mini-btn[_ngcontent-%COMP%] {
        min-block-size: 26px;
        padding: 2px 9px;
        border-radius: 7px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .mini-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
        color: var(--%NS%text-primary);
      }
      .err-msg[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%chip-red-text);
      }`]})};var xj=(t,e)=>e.size,_j=(t,e)=>e.value;function wj(t,e){if(t&1){let n=j();w(0,"button",28),pe("click",function(){let o=E(n).$implicit,i=y();return S(i.selectUISize(o.size))}),g(1),D()}if(t&2){let n=e.$implicit,r=y();R("is-active",r.state.uiSize()===n.size),Ao("title",n.label),A("aria-checked",r.state.uiSize()===n.size),p(),K(" ",n.size," ")}}function Dj(t,e){if(t&1){let n=j();w(0,"button",13),pe("click",function(){let o=E(n).$implicit,i=y();return S(i.selectTheme(o.value))}),g(1),D()}if(t&2){let n=e.$implicit,r=y();R("is-active",r.state.themePreference()===n.value),A("aria-checked",r.state.themePreference()===n.value),p(),K(" ",n.label," ")}}var Zu=class t{bridge=_(st);state=_(Ye);launchAtLogin=O(!1);uiSizeOptions=[{size:460,label:"Compact (460px)"},{size:480,label:"Standard (480px)"},{size:560,label:"Comfy (560px)"},{size:620,label:"Wide (620px)"}];themeOptions=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];cachedPrefs={onboardingCompleted:!0,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1};ngOnInit(){this.refresh()}async refresh(){let[e,n]=await Promise.all([this.bridge.getUserPrefs(),typeof this.bridge.getLaunchAtLogin=="function"?this.bridge.getLaunchAtLogin():Promise.resolve(!1)]);this.cachedPrefs={...this.cachedPrefs,...e},this.state.hydrateFromPrefs(this.cachedPrefs),this.launchAtLogin.set(n)}selectHUDStyle(e){this.state.setHUDStyle(e),this.persistPatch({hudStyle:e})}selectUISize(e){Yi.includes(e)&&(this.state.setUISize(e),this.persistPatch({uiSize:e}))}selectBottomCascade(e){this.state.setBottomCascadeDirection(e),this.persistPatch({bottomCascadeDirection:e})}selectTheme(e){this.state.setThemePreference(e),this.persistPatch({theme:e})}selectAnimations(e){this.state.setAnimationsEnabled(e),this.persistPatch({animationsEnabled:e})}toggleStayAwake(){let e=!this.state.stayAwake();this.state.setStayAwake(e),this.cachedPrefs={...this.cachedPrefs,stayAwake:e},this.bridge.setStayAwake?.(e)}async toggleLaunchAtLogin(){let e=!this.launchAtLogin(),n=await this.bridge.setLaunchAtLogin(e);this.launchAtLogin.set(n),this.cachedPrefs={...this.cachedPrefs,launchAtLogin:n}}persistPatch(e){this.cachedPrefs={...this.cachedPrefs,...e},this.bridge.setUserPrefs?.(this.cachedPrefs)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-studio-preferences-panel"]],decls:94,vars:26,consts:[["aria-labelledby","prefs-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","prefs-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"prefs-sections"],["aria-label","Search HUD Presentation",1,"pref-card"],[1,"card-heading"],[1,"pref-row"],[1,"pref-copy"],[1,"pref-label"],[1,"pref-desc"],["role","radiogroup","aria-label","HUD Style",1,"segmented-control"],["type","button","role","radio",1,"seg-btn",3,"click"],["role","separator",1,"pref-divider"],["role","radiogroup","aria-label","HUD Width",1,"segmented-control","size-group"],["type","button","role","radio",1,"seg-btn",3,"is-active","title"],["role","radiogroup","aria-label","Bottom-Anchor Cascade Direction",1,"segmented-control"],["aria-label","Appearance and Motion",1,"pref-card"],["role","radiogroup","aria-label","Theme",1,"segmented-control"],["type","button","role","radio",1,"seg-btn",3,"is-active"],["role","radiogroup","aria-label","Animations",1,"segmented-control","compact-group"],["aria-label","Desktop Behavior",1,"pref-card"],["type","button","role","switch","aria-label","Stay Awake Default",1,"switch-btn",3,"click"],["aria-hidden","true",1,"switch-track"],[1,"switch-thumb"],[1,"switch-label"],["type","button","role","switch","aria-label","Launch at Login",1,"switch-btn",3,"click"],["type","button","role","radio",1,"seg-btn",3,"click","title"]],template:function(n,r){n&1&&(w(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4,"Preferences"),D(),w(5,"p",4),g(6," Customize the Search HUD presentation style, width, anchoring behavior, theme, and startup defaults. All changes apply immediately to the Search HUD. "),D()()(),w(7,"div",5)(8,"section",6)(9,"h3",7),g(10,"Search HUD Presentation"),D(),w(11,"div",8)(12,"div",9)(13,"div",10),g(14,"HUD Style"),D(),w(15,"div",11),g(16," Choose between the classic boxed Rolodex or the borderless Floating Notification Stack. "),D()(),w(17,"div",12)(18,"button",13),pe("click",function(){return r.selectHUDStyle("classic")}),g(19," Classic "),D(),w(20,"button",13),pe("click",function(){return r.selectHUDStyle("floating-deck")}),g(21," Floating Deck "),D()()(),Ct(22,"div",14),w(23,"div",8)(24,"div",9)(25,"div",10),g(26,"HUD Width"),D(),w(27,"div",11),g(28," Width preset applied to the Search HUD in both Classic and Floating Deck modes. "),D()(),w(29,"div",15),q(30,wj,2,5,"button",16,xj),D()(),Ct(32,"div",14),w(33,"div",8)(34,"div",9)(35,"div",10),g(36,"Bottom-Anchor Cascade Direction"),D(),w(37,"div",11),g(38," When invoked from a bottom taskbar tray, choose whether top matches stack upward from the bar or read top-to-bottom. "),D()(),w(39,"div",17)(40,"button",13),pe("click",function(){return r.selectBottomCascade("up")}),g(41," Cascade Up "),D(),w(42,"button",13),pe("click",function(){return r.selectBottomCascade("down")}),g(43," Cascade Down "),D()()()(),w(44,"section",18)(45,"h3",7),g(46,"Appearance & Motion"),D(),w(47,"div",8)(48,"div",9)(49,"div",10),g(50,"Theme"),D(),w(51,"div",11),g(52,"Follow OS appearance automatically or lock Light / Dark mode."),D()(),w(53,"div",19),q(54,Dj,2,4,"button",20,_j),D()(),Ct(56,"div",14),w(57,"div",8)(58,"div",9)(59,"div",10),g(60,"Animations"),D(),w(61,"div",11),g(62," Disable spring transitions and Floating Deck fanning (renders resting cards cleanly unstacked). "),D()(),w(63,"div",21)(64,"button",13),pe("click",function(){return r.selectAnimations(!0)}),g(65," On "),D(),w(66,"button",13),pe("click",function(){return r.selectAnimations(!1)}),g(67," Off "),D()()()(),w(68,"section",22)(69,"h3",7),g(70,"Desktop Behavior"),D(),w(71,"div",8)(72,"div",9)(73,"div",10),g(74,"Stay Awake Default"),D(),w(75,"div",11),g(76," Keep the Search HUD open on top when focus moves to another application. "),D()(),w(77,"button",23),pe("click",function(){return r.toggleStayAwake()}),w(78,"span",24),Ct(79,"span",25),D(),w(80,"span",26),g(81),D()()(),Ct(82,"div",14),w(83,"div",8)(84,"div",9)(85,"div",10),g(86,"Launch at Login"),D(),w(87,"div",11),g(88,"Start Vex in the system tray automatically when you sign in."),D()(),w(89,"button",27),pe("click",function(){return r.toggleLaunchAtLogin()}),w(90,"span",24),Ct(91,"span",25),D(),w(92,"span",26),g(93),D()()()()()()),n&2&&(p(18),R("is-active",r.state.hudStyle()==="classic"),A("aria-checked",r.state.hudStyle()==="classic"),p(2),R("is-active",r.state.hudStyle()==="floating-deck"),A("aria-checked",r.state.hudStyle()==="floating-deck"),p(10),Y(r.uiSizeOptions),p(10),R("is-active",r.state.bottomCascadeDirection()==="up"),A("aria-checked",r.state.bottomCascadeDirection()==="up"),p(2),R("is-active",r.state.bottomCascadeDirection()==="down"),A("aria-checked",r.state.bottomCascadeDirection()==="down"),p(12),Y(r.themeOptions),p(10),R("is-active",r.state.animationsEnabled()),A("aria-checked",r.state.animationsEnabled()),p(2),R("is-active",!r.state.animationsEnabled()),A("aria-checked",!r.state.animationsEnabled()),p(11),R("is-on",r.state.stayAwake()),A("aria-checked",r.state.stayAwake()),p(4),F(r.state.stayAwake()?"On":"Off"),p(8),R("is-on",r.launchAtLogin()),A("aria-checked",r.launchAtLogin()),p(4),F(r.launchAtLogin()?"On":"Off"))},styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
      }
      .studio-panel[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: var(--%NS%text-primary);
      }
      .panel-header[_ngcontent-%COMP%] {
        padding-bottom: 12px;
        border-bottom: 1px solid var(--%NS%border-divider);
      }
      .panel-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      }
      .panel-sub[_ngcontent-%COMP%] {
        margin: 4px 0 0;
        font-size: 12.5px;
        color: var(--%NS%text-muted);
        line-height: 1.45;
      }
      .prefs-sections[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .pref-card[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border-radius: 12px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
      }
      .card-heading[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--%NS%text-muted);
      }
      .pref-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .pref-copy[_ngcontent-%COMP%] {
        flex: 1;
        min-width: 0;
      }
      .pref-label[_ngcontent-%COMP%] {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
      }
      .pref-desc[_ngcontent-%COMP%] {
        margin-top: 2px;
        font-size: 12px;
        color: var(--%NS%text-muted);
        line-height: 1.4;
      }
      .pref-divider[_ngcontent-%COMP%] {
        height: 1px;
        background: var(--%NS%border-divider);
      }
      .segmented-control[_ngcontent-%COMP%] {
        display: inline-grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(74px, 1fr);
        gap: 2px;
        padding: 3px;
        border-radius: 9px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        flex-shrink: 0;
      }
      .size-group[_ngcontent-%COMP%] {
        grid-auto-columns: 52px;
      }
      .compact-group[_ngcontent-%COMP%] {
        grid-auto-columns: 58px;
      }
      .seg-btn[_ngcontent-%COMP%] {
        min-block-size: 28px;
        padding: 3px 10px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }
      .seg-btn[_ngcontent-%COMP%]:hover {
        color: var(--%NS%text-primary);
      }
      .seg-btn.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        box-shadow: var(--%NS%shadow-card);
      }
      .switch-btn[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 4px 6px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .switch-track[_ngcontent-%COMP%] {
        width: 34px;
        height: 19px;
        border-radius: 999px;
        background: var(--%NS%border-nested);
        position: relative;
        transition: background-color 140ms ease;
      }
      .switch-btn.is-on[_ngcontent-%COMP%]   .switch-track[_ngcontent-%COMP%] {
        background: var(--%NS%accent);
      }
      .switch-thumb[_ngcontent-%COMP%] {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--%NS%surface-l0);
        transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .switch-btn.is-on[_ngcontent-%COMP%]   .switch-thumb[_ngcontent-%COMP%] {
        transform: translateX(15px);
      }
      .switch-label[_ngcontent-%COMP%] {
        min-width: 24px;
        text-align: start;
      }`]})};var Ej=["popoverEl"],Sj=(t,e)=>e.id;function Mj(t,e){if(t&1){let n=j();w(0,"div",4)(1,"span",5),g(2),D(),w(3,"button",6),pe("click",function(){let o=E(n).$implicit,i=y();return S(i.state.dismissToast(o.id))}),g(4," Close "),D()()}if(t&2){let n=e.$implicit;A("data-tone",n.tone),p(2),F(n.text)}}var Zi=class t{state=_(Ye);popoverEl=qt("popoverEl");constructor(){wr(()=>{let e=this.state.toasts().length>0,n=this.popoverEl()?.nativeElement;if(n)if(typeof n.showPopover=="function"&&typeof n.hidePopover=="function")try{e&&!n.matches(":popover-open")?n.showPopover():!e&&n.matches(":popover-open")&&n.hidePopover()}catch{}else n.classList.toggle(":popover-open",e)})}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-toast-region"]],viewQuery:function(n,r){n&1&&Xn(r.popoverEl,Ej,5),n&2&&Pr()},decls:8,vars:1,consts:[["popoverEl",""],[1,"visually-hidden"],["aria-live","polite","aria-atomic","true",1,"visually-hidden"],["popover","manual","role","region","aria-label","Notifications",1,"toast-stack"],[1,"toast-item"],[1,"toast-text"],["type","button","aria-label","Close notification",1,"toast-close",3,"click"]],template:function(n,r){n&1&&(w(0,"p",1),g(1,"Status notifications"),D(),w(2,"div",2),g(3),D(),w(4,"div",3,0),q(6,Mj,5,2,"div",4,Sj),D()),n&2&&(p(3),K(" ",r.state.liveAnnouncement()," "),p(3),Y(r.state.toasts()))},styles:[`.toast-stack[_ngcontent-%COMP%] {
        position: fixed;
        inset: auto 16px 16px auto;
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        display: none;
        flex-direction: column;
        gap: 8px;
        max-width: min(360px, calc(100vw - 32px));
        overflow: visible;
      }

      .toast-stack[_ngcontent-%COMP%]:where(:popover-open, .\\:popover-open) {
        display: flex;
      }

      .toast-item[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        box-shadow: var(--%NS%shadow-shell);
        font-size: 12.5px;
        line-height: 1.35;
        transition: opacity 0.18s ease, transform 0.18s ease;
        transition-behavior: allow-discrete;
      }

      .toast-item[data-tone='warn'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        border-color: var(--%NS%chip-amber-border);
        color: var(--%NS%chip-amber-text);
      }

      .toast-text[_ngcontent-%COMP%] {
        font-weight: 500;
      }

      .toast-close[_ngcontent-%COMP%] {
        min-block-size: 24px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }

      .toast-close[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
        color: var(--%NS%text-primary);
      }

      @media (prefers-reduced-motion: reduce) {
        .toast-item[_ngcontent-%COMP%] {
          transition: none;
        }
      }`]})};var Ij=["modulesPanel"],Tj=["patternsPanel"],Nj=["prefsPanel"];function kj(t,e){if(t&1){let n=j();m(0,"app-modules-panel",15,0),M("modulesChanged",function(){E(n);let o=y();return S(o.onCatalogChanged())}),v()}if(t&2){let n=y();re("onboardingMode",n.onboardingMode())}}function Aj(t,e){if(t&1){let n=j();m(0,"app-patterns-panel",16,1),M("patternsChanged",function(){E(n);let o=y();return S(o.onCatalogChanged())}),v()}}function Oj(t,e){if(t&1){let n=j();m(0,"app-studio-create-panel",17),M("catalogChanged",function(){E(n);let o=y();return S(o.onCatalogChanged())}),v()}}function Pj(t,e){t&1&&ve(0,"app-studio-preferences-panel",null,2)}var Qu=class t{bridge=_(st);state=_(Ye);destroyRef=_(Ne);activeSection=O(this.resolveInitialSection());onboardingMode=O(!1);appVersion=O("0.2.0");modulesCount=O(0);patternsCount=O(0);modulesPanel=qt("modulesPanel");patternsPanel=qt("patternsPanel");prefsPanel=qt("prefsPanel");ngOnInit(){this.setupLiveEvents(),this.hydrateStudio()}async hydrateStudio(){let[e,n]=await Promise.all([this.bridge.getAppInfo(),this.bridge.getUserPrefs()]);this.appVersion.set(e.version||"0.2.0"),this.state.hydrateFromPrefs(n),this.onboardingMode.set(!n.onboardingCompleted),await this.refreshCounts()}selectSection(e){this.activeSection.set(e)}async onCatalogChanged(){await this.refreshCounts()}async refreshCounts(){try{let[e,n]=await Promise.all([this.bridge.listModules(),this.bridge.listPatternRules()]);this.modulesCount.set(e.length),this.patternsCount.set(n.filter(r=>r.enabled!==!1).length),e.length>0&&this.onboardingMode.set(!1)}catch{}}setupLiveEvents(){if(typeof this.bridge.onEvent!="function")return;let e=this.bridge.onEvent("vex:studio-section",i=>{this.activeSection.set(this.normalizeSection(i)),this.refreshCounts()}),n=this.bridge.onEvent("vex:prefs-changed",i=>{i&&typeof i=="object"&&(this.state.hydrateFromPrefs(i),this.prefsPanel()?.refresh())}),r=this.bridge.onEvent("vex:stay-awake-changed",i=>{typeof i=="boolean"&&this.state.setStayAwake(i)}),o=this.bridge.onEvent("vex:catalog-changed",()=>{this.refreshCounts(),this.modulesPanel()?.refresh(),this.patternsPanel()?.refresh()});this.destroyRef.onDestroy(()=>{e(),n(),r(),o()})}resolveInitialSection(){if(typeof window>"u")return"preferences";let n=new URLSearchParams(window.location.search).get("section");if(n)return this.normalizeSection(n);let r=window.location.hash.replace(/^#\/?/,"");return r.startsWith("studio/")?this.normalizeSection(r.slice(7)):"preferences"}normalizeSection(e){let n=(e??"").toLowerCase().trim();return n==="modules"?"modules":n==="patterns"?"patterns":n==="create"||n==="author"?"create":"preferences"}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-studio-shell"]],viewQuery:function(n,r){n&1&&Xn(r.modulesPanel,Ij,5)(r.patternsPanel,Tj,5)(r.prefsPanel,Nj,5),n&2&&Pr(3)},decls:33,vars:16,consts:[["modulesPanel",""],["patternsPanel",""],["prefsPanel",""],[1,"studio-layout"],["aria-label","Vex Studio navigation",1,"studio-sidebar"],[1,"studio-brand"],[1,"brand-title"],[1,"brand-version","font-mono"],["role","tablist","aria-label","Studio sections","aria-orientation","vertical",1,"studio-nav"],["type","button","role","tab",1,"nav-item",3,"click"],[1,"nav-badge","font-mono"],[1,"sidebar-footer"],[1,"sync-note"],["role","tabpanel",1,"studio-content"],[3,"onboardingMode"],[3,"modulesChanged","onboardingMode"],[3,"patternsChanged"],[3,"catalogChanged"]],template:function(n,r){if(n&1&&(m(0,"div",3)(1,"aside",4)(2,"div",5)(3,"h1",6),g(4,"Vex Studio"),v(),m(5,"span",7),g(6),v()(),m(7,"nav",8)(8,"button",9),M("click",function(){return r.selectSection("modules")}),m(9,"span"),g(10,"Modules & MCP"),v(),m(11,"span",10),g(12),v()(),m(13,"button",9),M("click",function(){return r.selectSection("patterns")}),m(14,"span"),g(15,"Pattern Rules"),v(),m(16,"span",10),g(17),v()(),m(18,"button",9),M("click",function(){return r.selectSection("create")}),m(19,"span"),g(20,"Create / Author"),v()(),m(21,"button",9),M("click",function(){return r.selectSection("preferences")}),m(22,"span"),g(23,"Preferences"),v()()(),m(24,"div",11)(25,"div",12),g(26,"Changes sync live to the Search HUD."),v()()(),m(27,"main",13),N(28,kj,2,1,"app-modules-panel",14)(29,Aj,2,0,"app-patterns-panel")(30,Oj,1,0,"app-studio-create-panel")(31,Pj,2,0,"app-studio-preferences-panel"),v()(),ve(32,"app-toast-region")),n&2){let o;p(6),K("v",r.appVersion()),p(2),R("is-active",r.activeSection()==="modules"),A("aria-selected",r.activeSection()==="modules"),p(4),F(r.modulesCount()),p(),R("is-active",r.activeSection()==="patterns"),A("aria-selected",r.activeSection()==="patterns"),p(4),F(r.patternsCount()),p(),R("is-active",r.activeSection()==="create"),A("aria-selected",r.activeSection()==="create"),p(3),R("is-active",r.activeSection()==="preferences"),A("aria-selected",r.activeSection()==="preferences"),p(7),k((o=r.activeSection())==="modules"?28:o==="patterns"?29:o==="create"?30:31)}},dependencies:[Wu,qu,Yu,Zu,Zi],styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
        height: 100%;
        background: var(--%NS%bg-canvas);
        color: var(--%NS%text-primary);
      }

      .studio-layout[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: 224px minmax(0, 1fr);
        height: 100vh;
        width: 100%;
        background: var(--%NS%bg-canvas);
      }

      .studio-sidebar[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        padding: 18px 12px 14px;
        border-right: 1px solid var(--%NS%border-divider);
        background: var(--%NS%surface-l0);
        gap: 16px;
      }

      .studio-brand[_ngcontent-%COMP%] {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        padding: 0 8px;
      }

      .brand-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 15.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }

      .brand-version[_ngcontent-%COMP%] {
        font-size: 11px;
        color: var(--%NS%text-muted);
      }

      .studio-nav[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
      }

      .nav-item[_ngcontent-%COMP%] {
        width: 100%;
        min-block-size: 36px;
        padding: 6px 10px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 13px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: pointer;
        text-align: start;
        transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
      }

      .nav-item[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
        color: var(--%NS%text-primary);
      }

      .nav-item.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }

      .nav-badge[_ngcontent-%COMP%] {
        padding: 1px 7px;
        border-radius: 999px;
        background: var(--%NS%bg-subtle);
        border: 1px solid var(--%NS%border-nested);
        color: var(--%NS%text-secondary);
        font-size: 11px;
      }

      .nav-item.is-active[_ngcontent-%COMP%]   .nav-badge[_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }

      .sidebar-footer[_ngcontent-%COMP%] {
        padding: 10px 8px 0;
        border-top: 1px solid var(--%NS%border-divider);
      }

      .sync-note[_ngcontent-%COMP%] {
        font-size: 11.5px;
        color: var(--%NS%text-muted);
        line-height: 1.4;
      }

      .studio-content[_ngcontent-%COMP%] {
        overflow-y: auto;
        padding: 24px 28px 32px;
        min-width: 0;
        scrollbar-color: var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);
      }`]})};var Rj=["widgetFrameEl"],Fj=["searchInputEl"],Lj=["rolodexListEl"],Vj=["deckStackEl"],jj=["searchDeckStackEl"],Bj=(t,e)=>e.value,Hj=(t,e)=>e.size,rM=(t,e)=>e.key,nl=(t,e)=>e.id;function $j(t,e){t&1&&ve(0,"app-studio-shell")}function Uj(t,e){if(t&1){let n=j();m(0,"button",53),M("click",function(){E(n);let o=y(2);return S(o.clearQuery())}),Ut(),m(1,"svg",19),ve(2,"path",54),v()()}}function zj(t,e){if(t&1){let n=j();m(0,"button",39),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.selectTheme(o.value))}),g(1),v()}if(t&2){let n=e.$implicit,r=y(2);R("is-active",r.state.themePreference()===n.value),A("aria-checked",r.state.themePreference()===n.value),p(),K(" ",n.label," ")}}function Gj(t,e){if(t&1){let n=j();m(0,"button",55),M("click",function(){let o=E(n).$implicit,i=y(2);return S(i.selectUISize(o.size))}),g(1),v()}if(t&2){let n=e.$implicit,r=y(2);R("is-active",r.state.uiSize()===n.size),re("title",n.label),A("aria-checked",r.state.uiSize()===n.size),p(),K(" ",n.size," ")}}function Wj(t,e){if(t&1){let n=j();m(0,"button",59),M("click",function(){let o=E(n).$implicit,i=y(4);return S(i.selectScope(o.key))}),g(1),v()}if(t&2){let n=e.$implicit,r=y(4);R("is-active",r.activeScope()===n.key),A("aria-pressed",r.activeScope()===n.key),p(),Lt(" ",n.label," (",n.count,") ")}}function qj(t,e){if(t&1){let n=j();m(0,"div",58)(1,"button",59),M("click",function(){E(n);let o=y(3);return S(o.selectScope("all"))}),g(2),v(),q(3,Wj,2,5,"button",60,rM),v()}if(t&2){let n=y(3);p(),R("is-active",n.activeScope()==="all"),A("aria-pressed",n.activeScope()==="all"),p(),K(" All (",n.orderedSearchCards().length,") "),p(),Y(n.matchedScopes())}}function Yj(t,e){if(t&1&&(m(0,"div",56)(1,"div",57),N(2,qj,5,4,"div",58),v()()),t&2){let n=y(2);R("is-open",n.showScopePills()),p(2),k(n.showScopePills()?2:-1)}}function Zj(t,e){if(t&1){let n=j();m(0,"button",61),M("click",function(){let o=E(n).$implicit,i=y(3);return S(i.selectScope(o.key))}),g(1),v()}if(t&2){let n=e.$implicit,r=y(3);R("is-active",r.activeScope()===n.key),A("aria-pressed",r.activeScope()===n.key),p(),Lt(" ",n.label," (",n.count,") ")}}function Qj(t,e){if(t&1){let n=j();m(0,"div",48)(1,"button",61),M("click",function(){E(n);let o=y(2);return S(o.selectScope("all"))}),g(2),v(),q(3,Zj,2,5,"button",62,rM),v()}if(t&2){let n=y(2);p(),R("is-active",n.activeScope()==="all"),A("aria-pressed",n.activeScope()==="all"),p(),K(" All (",n.orderedSearchCards().length,") "),p(),Y(n.matchedScopes())}}function Kj(t,e){if(t&1){let n=j();m(0,"div",67),M("mouseenter",function(){let o=E(n).$implicit,i=y(5);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=y(5);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",68),v()}if(t&2){let n=e.$implicit,r=e.$index,o=y(5);Tt("--%NS%deck-i",r),R("deck-peek-1",o.isDeckTucked()&&r===1)("deck-peek-2",o.isDeckTucked()&&r===2)("deck-hidden",o.isDeckTucked()&&r>=3),A("data-deck-index",r),p(),re("node",n)("depth",0)("selected",o.selectedIndex()===r)("stowed",o.hudStowed())}}function Jj(t,e){if(t&1){let n=j();m(0,"section",65,3),M("mouseenter",function(){E(n);let o=y(4);return S(o.onDeckPointerEnter())})("mouseleave",function(){E(n);let o=y(4);return S(o.onDeckPointerLeave())})("focusin",function(){E(n);let o=y(4);return S(o.fanDeck())}),q(2,Kj,2,13,"div",66,nl),v()}if(t&2){let n=y(4);Tt("--%NS%deck-card-h",n.deckCardHeight(),"px"),R("is-tucked",n.isDeckTucked())("is-fanned",!n.isDeckTucked()),p(2),Y(n.visibleCards())}}function Xj(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",68),t&2){let n=e.$implicit,r=e.$index,o=y(6);re("node",n)("depth",0)("selected",o.selectedIndex()===r)("stowed",o.hudStowed())}}function e3(t,e){if(t&1&&(m(0,"section",69)(1,"div",71)(2,"span"),g(3),v()(),m(4,"div",72),q(5,Xj,1,4,"app-rolodex-card-shell",68,nl),v()()),t&2){let n=y(5);p(3),Lt("Pinned (",n.pinnedEmptyCards().length,"/",n.maxPins,")"),p(2),Y(n.pinnedEmptyCards())}}function t3(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",68),t&2){let n=e.$implicit,r=e.$index,o=y(6);re("node",n)("depth",0)("selected",o.selectedIndex()===o.pinnedEmptyCards().length+r)("stowed",o.hudStowed())}}function n3(t,e){if(t&1){let n=j();m(0,"section",70)(1,"div",71)(2,"span"),g(3,"Recent"),v(),m(4,"button",73),M("click",function(){E(n);let o=y(5);return S(o.clearRecents())}),g(5," Clear "),v()(),m(6,"div",72),q(7,t3,1,4,"app-rolodex-card-shell",68,nl),v()()}if(t&2){let n=y(5);p(7),Y(n.recentEmptyCards())}}function r3(t,e){if(t&1&&(N(0,e3,7,2,"section",69),N(1,n3,9,0,"section",70)),t&2){let n=y(4);k(n.pinnedEmptyCards().length>0?0:-1),p(),k(n.recentEmptyCards().length>0?1:-1)}}function o3(t,e){if(t&1&&N(0,Jj,4,6,"section",64)(1,r3,2,2),t&2){let n=y(3);k(n.state.hudStyle()==="floating-deck"?0:1)}}function i3(t,e){if(t&1&&(m(0,"div",63)(1,"div",74),g(2,"\u{1F50E}"),v(),m(3,"h2",75),g(4),v(),m(5,"p",76),g(6," Type to search cards, decode tracking IDs, or convert units. Cards you expand, open, or copy appear here under Recent. "),v()()),t&2){let n=y(3);p(4),Lt(" ",n.totalIndexedCount()," indexed ",n.totalIndexedCount()===1?"card":"cards"," ready ")}}function s3(t,e){if(t&1){let n=j();m(0,"div",51)(1,"div",74),g(2,"\u{1F5C2}\uFE0F"),v(),m(3,"h2",75),g(4,"No optional modules loaded"),v(),m(5,"p",76),g(6," All modules are optional and deletable. Install reference packs in Vex Studio or push cards via MCP. "),v(),m(7,"div",77)(8,"button",78),M("click",function(){E(n);let o=y(3);return S(o.openStudio("modules"))}),g(9," Open Modules in Studio "),v()()()}}function a3(t,e){if(t&1&&N(0,o3,2,1)(1,i3,7,2,"div",63)(2,s3,10,0,"div",51),t&2){let n=y(2);k(n.pinnedEmptyCards().length>0||n.recentEmptyCards().length>0?0:n.totalIndexedCount()>0?1:2)}}function l3(t,e){if(t&1){let n=j();m(0,"div",67),M("mouseenter",function(){let o=E(n).$implicit,i=y(4);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=y(4);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",81),v()}if(t&2){let n=e.$implicit,r=e.$index,o=y(4);Tt("--%NS%deck-i",r),R("deck-peek-1",o.isSearchDeckTucked()&&r===1)("deck-peek-2",o.isSearchDeckTucked()&&r===2)("deck-hidden",o.isSearchDeckTucked()&&r>=3),A("data-deck-index",r),p(),re("node",n)("depth",0)("selected",o.isCardSelected(n.id,r))("autoExpand",o.filteredSearchCards().length===1)("stowed",o.hudStowed())}}function c3(t,e){if(t&1){let n=j();m(0,"section",80,4),M("mouseenter",function(){E(n);let o=y(3);return S(o.onSearchDeckPointerEnter())})("focusin",function(){E(n);let o=y(3);return S(o.onSearchDeckPointerEnter())}),q(2,l3,2,14,"div",66,nl),v()}if(t&2){let n=y(3);Tt("--%NS%deck-card-h",n.deckCardHeight(),"px"),R("is-tucked",n.isSearchDeckTucked())("is-fanned",!n.isSearchDeckTucked()),p(2),Y(n.displayedSearchCards())}}function d3(t,e){if(t&1){let n=j();m(0,"div",82),M("mouseenter",function(){let o=E(n).$implicit,i=y(4);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=y(4);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",81),v()}if(t&2){let n=e.$implicit,r=e.$index,o=y(4);p(),re("node",n)("depth",0)("selected",o.selectedIndex()===r)("autoExpand",o.filteredSearchCards().length===1)("stowed",o.hudStowed())}}function u3(t,e){if(t&1&&(m(0,"div",72),q(1,d3,2,5,"div",null,nl),v()),t&2){let n=y(3);p(),Y(n.filteredSearchCards())}}function p3(t,e){if(t&1&&N(0,c3,4,6,"section",79)(1,u3,3,0,"div",72),t&2){let n=y(2);k(n.state.hudStyle()==="floating-deck"?0:1)}}function f3(t,e){if(t&1){let n=j();m(0,"div",51)(1,"div",74),g(2,"\u{1F5C2}\uFE0F"),v(),m(3,"h2",75),g(4,"No matching cards"),v(),m(5,"p",76),g(6," No indexed cards or active pattern rules matched your query. "),v(),m(7,"div",77)(8,"button",78),M("click",function(){E(n);let o=y(2);return S(o.clearQuery())}),g(9," Reset Search "),v(),m(10,"button",78),M("click",function(){E(n);let o=y(2);return S(o.openStudio("modules"))}),g(11," Open Modules in Studio "),v()()()}}function h3(t,e){if(t&1&&g(0),t&2){let n=y(3);K(" ",n.totalIndexedCount()," indexed ")}}function g3(t,e){if(t&1&&g(0),t&2){let n=y(3);Lt(" ",n.filteredSearchCards().length," / ",n.filterDenominator()," shown ")}}function m3(t,e){if(t&1&&(m(0,"footer",52)(1,"span",83),g(2,"\u2191\u2193 Move \xB7 Space Toggle \xB7 \u21B5 Open/Copy \xB7 Esc Clear"),v(),m(3,"span",84),N(4,h3,1,1)(5,g3,1,2),v()()),t&2){let n=y(2);p(4),k(n.isEmptyQuery()?4:5)}}function v3(t,e){if(t&1){let n=j();m(0,"div",5),M("click",function(o){E(n);let i=y();return S(i.onViewportBackdropClick(o))}),m(1,"div",6,0),M("mouseenter",function(){E(n);let o=y();return S(o.onHudPointerEnter())})("mouseleave",function(){E(n);let o=y();return S(o.onHudPointerLeave())})("focusin",function(){E(n);let o=y();return S(o.onHudFocusIn())}),m(3,"header",7)(4,"h1",8),g(5,"Vex"),v(),m(6,"div",9)(7,"label",10),g(8," Search cards, modules, patterns, or unit conversions "),v(),m(9,"div",11),Ut(),m(10,"svg",12),ve(11,"circle",13)(12,"line",14),v(),Hn(),m(13,"input",15,1),Ue(),M("ngModelChange",function(o){E(n);let i=y();return S(i.onQueryChange(o))}),v(),N(15,Uj,3,0,"button",16),v(),m(16,"div",17)(17,"button",18),M("click",function(){E(n);let o=y();return S(o.toggleStayAwake())}),Ut(),m(18,"svg",19),ve(19,"path",20)(20,"path",21)(21,"path",22),v()(),Hn(),m(22,"button",23),M("click",function(o){E(n);let i=y();return S(i.toggleSettingsMenu(o))}),Ut(),m(23,"svg",19),ve(24,"circle",24)(25,"path",25),v()()()(),Hn(),m(26,"div",26),M("click",function(o){return o.stopPropagation()}),m(27,"div",27)(28,"button",28),M("click",function(){E(n);let o=y();return S(o.openStudioFromMenu("preferences"))}),m(29,"span",29)(30,"span",30),g(31,"Open Vex Studio"),v(),m(32,"span",31),g(33,"Modules, patterns, create & full settings"),v()(),m(34,"span",32),g(35,"\u2197"),v()(),m(36,"div",33)(37,"button",34),M("click",function(){E(n);let o=y();return S(o.openStudioFromMenu("modules"))}),m(38,"span"),g(39,"Modules & MCP"),v(),m(40,"span",35),g(41),v()(),m(42,"button",34),M("click",function(){E(n);let o=y();return S(o.openStudioFromMenu("patterns"))}),m(43,"span"),g(44,"Pattern Rules"),v(),m(45,"span",35),g(46),v()()()(),ve(47,"div",36),m(48,"div",27)(49,"div",37),g(50,"HUD Style"),v(),m(51,"div",38)(52,"button",39),M("click",function(){E(n);let o=y();return S(o.selectHUDStyle("classic"))}),g(53," Classic "),v(),m(54,"button",39),M("click",function(){E(n);let o=y();return S(o.selectHUDStyle("floating-deck"))}),g(55," Floating Deck "),v()()(),ve(56,"div",36),m(57,"div",27)(58,"div",37),g(59,"Appearance"),v(),m(60,"div",40)(61,"span",41),g(62,"Theme"),v(),m(63,"div",42),q(64,zj,2,4,"button",43,Bj),v()(),m(66,"div",40)(67,"span",41),g(68,"Animations"),v(),m(69,"div",44)(70,"button",39),M("click",function(){E(n);let o=y();return S(o.selectAnimations(!0))}),g(71," On "),v(),m(72,"button",39),M("click",function(){E(n);let o=y();return S(o.selectAnimations(!1))}),g(73," Off "),v()()()(),ve(74,"div",36),m(75,"div",27)(76,"div",37),g(77,"UI Size"),v(),m(78,"div",45),q(79,Gj,2,5,"button",46,Hj),v()()(),N(81,Yj,3,3,"div",47),v(),N(82,Qj,5,4,"div",48),m(83,"div",49),g(84),v(),m(85,"main",50,2),M("wheel",function(){E(n);let o=y();return S(o.onListWheel())}),N(87,a3,3,1)(88,p3,2,1)(89,f3,12,0,"div",51),v(),N(90,m3,6,1,"footer",52),v()(),ve(91,"app-toast-region")}if(t&2){let n=y();p(),Tt("width",n.activeShellWidth(),"px"),R("is-jelly-resize",n.resizeJelly()),A("data-hud-style",n.state.hudStyle())("data-anchor",n.effectiveAnchor())("data-cascade",n.state.bottomCascadeDirection()),p(12),re("ngModel",n.query()),ze(),p(2),k(n.query().length>0?15:-1),p(2),R("is-active",n.state.stayAwake()),A("aria-pressed",n.state.stayAwake()),p(5),R("is-active",n.settingsOpen()),A("aria-expanded",n.settingsOpen()),p(4),R("is-open",n.settingsOpen()),A("aria-hidden",!n.settingsOpen())("inert",n.settingsOpen()?null:""),p(15),F(n.installedModulesCount()),p(5),F(n.activePatternRulesCount()),p(6),R("is-active",n.state.hudStyle()==="classic"),A("aria-checked",n.state.hudStyle()==="classic"),p(2),R("is-active",n.state.hudStyle()==="floating-deck"),A("aria-checked",n.state.hudStyle()==="floating-deck"),p(10),Y(n.themeOptions),p(6),R("is-active",n.state.animationsEnabled()),A("aria-checked",n.state.animationsEnabled()),p(2),R("is-active",!n.state.animationsEnabled()),A("aria-checked",!n.state.animationsEnabled()),p(7),Y(n.uiSizeOptions),p(2),k(n.state.hudStyle()==="classic"?81:-1),p(),k(n.state.hudStyle()==="floating-deck"&&n.showScopePills()?82:-1),p(2),K(" ",n.resultCountAnnouncement()," "),p(),R("is-loading",n.loading())("is-floating",n.state.hudStyle()==="floating-deck"),p(2),k(n.isEmptyQuery()?87:n.filteredSearchCards().length>0?88:89),p(3),k(n.state.hudStyle()==="classic"?90:-1)}}var y3=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", "),b3=20,C3=180,x3=7e3,gy=270,Ku=class t{bridge=_(st);state=_(Ye);destroyRef=_(Ne);maxPins=Ro;isStudioWindow=O(t.detectStudioWindow());uiSizeOptions=[{size:460,label:"Compact (460px)"},{size:480,label:"Standard (480px)"},{size:560,label:"Comfy (560px)"},{size:620,label:"Wide (620px)"}];themeOptions=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];query=O("");searchCards=O([]);recentCards=O([]);totalIndexedCount=O(0);installedModulesCount=O(0);activePatternRulesCount=O(0);moduleNamesById=O({});activeScope=O("all");selectedIndex=O(-1);loading=O(!1);settingsOpen=O(!1);deckFanned=O(!1);searchIdleTucked=O(!1);hudStowed=O(!1);resizeJelly=O(!1);deckCardHeight=O(78);focusedCardId=O(null);widgetFrameEl=qt("widgetFrameEl");searchInputEl=qt("searchInputEl");rolodexListEl=qt("rolodexListEl");deckStackEl=qt("deckStackEl");searchDeckStackEl=qt("searchDeckStackEl");cardShells=bS(Hr);searchTimer=null;resizeTimer=null;scrollGuardTimer=null;autoTuckTimer=null;searchIdleTimer=null;jellyTimer=null;pointerInsideHud=!1;pointerInsideDeck=!1;windowFocused=!0;lastWindowWidth=0;lastWindowHeight=0;scheduleResizeFn=null;cachedPrefs={onboardingCompleted:!1,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1};isEmptyQuery=V(()=>this.query().trim()==="");activeShellWidth=V(()=>this.state.uiSize());effectiveAnchor=V(()=>this.state.anchorMode()==="bottom"?"bottom":"top");pinnedEmptyCards=V(()=>{let e=this.state.pinnedIds().slice(0,Ro);if(e.length===0)return[];let n=this.state.pinnedCardsMap(),r=new Map(this.recentCards().map(s=>[s.id,s])),o=new Map(this.searchCards().map(s=>[s.id,s])),i=[];for(let s of e){let a=r.get(s)??o.get(s)??n[s];a&&i.push(a)}return i});recentEmptyCards=V(()=>{let e=new Set(this.pinnedEmptyCards().map(n=>n.id));return this.recentCards().filter(n=>!e.has(n.id)).slice(0,6)});orderedSearchCards=V(()=>{let e=this.state.pinnedIds(),n=this.searchCards();if(!e.length)return n;let r=new Map;return e.forEach((o,i)=>r.set(o,i)),[...n].sort((o,i)=>{let s=r.has(o.id),a=r.has(i.id);return s&&a?(r.get(o.id)??0)-(r.get(i.id)??0):s?-1:a?1:0})});matchedScopes=V(()=>{if(this.isEmptyQuery())return[];let e=this.moduleNamesById(),n=new Map;for(let o of this.orderedSearchCards()){let i=this.scopeKeyForCard(o);n.set(i,(n.get(i)??0)+1)}let r=[];for(let[o,i]of n.entries())r.push({key:o,label:e[o]||this.formatScopeLabel(o),count:i});return r});showScopePills=V(()=>!this.isEmptyQuery()&&this.matchedScopes().length>=2);filteredSearchCards=V(()=>{let e=this.orderedSearchCards(),n=this.activeScope();return n==="all"||!this.showScopePills()?e:e.filter(r=>this.scopeKeyForCard(r)===n)});filterDenominator=V(()=>this.activeScope()!=="all"&&this.showScopePills()?this.orderedSearchCards().length:Math.max(this.totalIndexedCount(),this.orderedSearchCards().length));visibleCards=V(()=>this.isEmptyQuery()?[...this.pinnedEmptyCards(),...this.recentEmptyCards()]:this.filteredSearchCards());isDeckTucked=V(()=>this.state.hudStyle()!=="floating-deck"||!this.isEmptyQuery()||this.visibleCards().length<=1||this.state.isMotionReduced()?!1:!this.deckFanned());isSearchDeckTucked=V(()=>this.state.hudStyle()!=="floating-deck"||this.isEmptyQuery()||this.filteredSearchCards().length<=1||this.state.isMotionReduced()?!1:this.searchIdleTucked());displayedSearchCards=V(()=>{let e=this.filteredSearchCards();if(!this.isSearchDeckTucked()||e.length<=1)return e;let n=this.focusedCardId(),r=n?e.findIndex(o=>o.id===n):-1;if(r<0){let o=this.selectedIndex();r=o>=0&&o<e.length?o:0}return r<=0?e:[e[r],...e.slice(0,r),...e.slice(r+1)]});resultCountAnnouncement=V(()=>{if(this.loading())return"";if(this.isEmptyQuery()){let n=this.totalIndexedCount();return n>0?`${n} indexed cards ready`:""}let e=this.filteredSearchCards().length;return e===1?"1 matching card":`${e} matching cards`});static detectStudioWindow(){if(typeof window>"u")return!1;if(new URLSearchParams(window.location.search).get("window")==="studio")return!0;let n=window.location.hash.replace(/^#\/?/,"").toLowerCase();return n==="studio"||n.startsWith("studio/")}constructor(){this.destroyRef.onDestroy(()=>{this.searchTimer&&clearTimeout(this.searchTimer),this.resizeTimer&&clearTimeout(this.resizeTimer),this.scrollGuardTimer&&clearTimeout(this.scrollGuardTimer),this.autoTuckTimer&&clearTimeout(this.autoTuckTimer),this.searchIdleTimer&&clearTimeout(this.searchIdleTimer),this.jellyTimer&&clearTimeout(this.jellyTimer)})}async ngOnInit(){if(this.isStudioWindow())return;this.setupWindowAutoResize(),this.setupWindowEventListeners(),this.setupScrollHoverGuard(),this.focusSearchInput();let[e,n]=await Promise.all([this.bridge.getUserPrefs(),typeof this.bridge.getAnchorMode=="function"?this.bridge.getAnchorMode():Promise.resolve("top")]);if(this.cachedPrefs={...this.cachedPrefs,...e},this.state.hydrateFromPrefs(this.cachedPrefs),this.state.setAnchorMode(n),typeof this.bridge.getStayAwake=="function"){let r=await this.bridge.getStayAwake();this.state.setStayAwake(r),this.cachedPrefs.stayAwake=r}await Promise.all([this.refreshResults(),this.refreshMetadataCounts()]),this.scheduleResizeFn?.(!0),!e.onboardingCompleted&&this.totalIndexedCount()===0&&this.visibleCards().length===0&&this.openStudio("modules")}openStudio(e="preferences"){this.settingsOpen.set(!1),this.bridge.openStudio?.(e)}toggleSettingsMenu(e){e.stopPropagation(),this.settingsOpen.update(n=>!n),this.settingsOpen()&&(this.cancelAutoTuck(),this.refreshMetadataCounts()),this.scheduleResizeFn?.(!0)}openStudioFromMenu(e){this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0),this.openStudio(e)}selectHUDStyle(e){this.state.setHUDStyle(e),this.persistPrefsPatch({hudStyle:e}),this.scheduleResizeFn?.(!0)}selectUISize(e){if(!Yi.includes(e))return;let n=this.state.uiSize();this.state.setUISize(e),this.persistPrefsPatch({uiSize:e}),e!==n&&this.triggerResizeJelly(),this.scheduleResizeFn?.(!0)}selectTheme(e){this.state.setThemePreference(e),this.persistPrefsPatch({theme:e})}selectAnimations(e){this.state.setAnimationsEnabled(e),this.persistPrefsPatch({animationsEnabled:e})}persistPrefsPatch(e){this.cachedPrefs={...this.cachedPrefs,...e},this.bridge.setUserPrefs?.(this.cachedPrefs)}toggleStayAwake(){let e=!this.state.stayAwake();this.state.setStayAwake(e),this.cachedPrefs={...this.cachedPrefs,stayAwake:e},this.bridge.setStayAwake?.(e),e||this.cancelAutoTuck()}fanDeck(){this.cancelAutoTuck(),this.measureDeckCardHeight(),this.hudStowed()&&this.hudStowed.set(!1),this.deckFanned()||(this.deckFanned.set(!0),this.scheduleResizeFn?.(!0))}tuckDeck(){this.cancelAutoTuck(),this.measureDeckCardHeight(),this.deckFanned()&&this.isEmptyQuery()&&(this.deckFanned.set(!1),this.scheduleResizeFn?.(!1))}onDeckPointerEnter(){this.pointerInsideDeck=!0,this.fanDeck()}onDeckPointerLeave(){this.pointerInsideDeck=!1,this.scheduleIdleStow()}onSearchDeckPointerEnter(){this.cancelAutoTuck(),(this.searchIdleTucked()||this.hudStowed())&&(this.searchIdleTucked.set(!1),this.hudStowed.set(!1),this.scheduleResizeFn?.(!0))}onCardHover(e){this.focusedCardId.set(e);let n=this.visibleCards().findIndex(r=>r.id===e);n>=0&&this.selectedIndex.set(n)}onCardInteract(e){this.focusedCardId.set(e);let n=this.visibleCards().findIndex(r=>r.id===e);n>=0&&this.selectedIndex.set(n)}isCardSelected(e,n){if(this.isSearchDeckTucked())return n===0;let r=this.selectedIndex(),o=this.filteredSearchCards();return r>=0&&r<o.length?o[r]?.id===e:n===0}measureDeckCardHeight(){let n=(this.deckStackEl()?.nativeElement??this.searchDeckStackEl()?.nativeElement)?.querySelector('.deck-item[data-deck-index="0"] .rolodex-card');if(!n)return;let r=Math.round(n.getBoundingClientRect().height);r>=48&&r<=140&&this.deckCardHeight.set(r)}triggerResizeJelly(){if(this.jellyTimer!==null&&(clearTimeout(this.jellyTimer),this.jellyTimer=null),this.state.isMotionReduced()){this.resizeJelly.set(!1);return}this.resizeJelly.set(!1),setTimeout(()=>{this.resizeJelly.set(!0),this.jellyTimer=setTimeout(()=>{this.jellyTimer=null,this.resizeJelly.set(!1)},380)},0)}onHudPointerEnter(){this.pointerInsideHud=!0,this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1),this.state.hudStyle()==="floating-deck"&&this.isEmptyQuery()&&this.deckFanned.set(!0),this.scheduleResizeFn?.(!0))}onHudFocusIn(){this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1),this.scheduleResizeFn?.(!0))}onHudPointerLeave(){this.pointerInsideHud=!1,this.pointerInsideDeck=!1,this.scheduleIdleStow()}scheduleIdleStow(){if(this.state.isMotionReduced())return;if(!this.isEmptyQuery()){if(!this.state.stayAwake()||this.pointerInsideHud||this.windowFocused)return;this.cancelAutoTuck(),this.searchIdleTimer=setTimeout(()=>{this.searchIdleTimer=null,!(this.pointerInsideHud||this.windowFocused||!this.state.stayAwake()||this.isEmptyQuery())&&(this.measureDeckCardHeight(),this.hudStowed.set(!0),this.state.hudStyle()==="floating-deck"&&this.searchIdleTucked.set(!0),setTimeout(()=>this.scheduleResizeFn?.(!0),gy))},x3);return}let e=this.state.hudStyle()==="floating-deck";!e&&!this.state.stayAwake()||(this.cancelAutoTuck(),this.autoTuckTimer=setTimeout(()=>{this.autoTuckTimer=null,!(this.pointerInsideDeck||!this.isEmptyQuery()||this.isFocusInsideDeck())&&(!e&&(this.pointerInsideHud||!this.state.stayAwake())||(this.measureDeckCardHeight(),this.hudStowed.set(!0),e&&this.deckFanned.set(!1),setTimeout(()=>this.scheduleResizeFn?.(!0),gy)))},C3))}onListWheel(){this.isDeckTucked()&&this.fanDeck()}onViewportBackdropClick(e){e.target===e.currentTarget&&!this.state.stayAwake()&&this.bridge.isDesktop()&&this.bridge.hideWindow()}selectScope(e){this.activeScope.set(e),this.selectedIndex.set(this.visibleCards().length>0?0:-1),this.scheduleResizeFn?.()}async clearRecents(){await this.bridge.clearRecentCards?.(),this.recentCards.set([]),this.selectedIndex.set(this.visibleCards().length>0?0:-1),this.scheduleResizeFn?.(!0),this.focusSearchInput()}onQueryChange(e){this.query.set(e),this.cancelAutoTuck(),this.searchIdleTucked.set(!1),this.hudStowed.set(!1),e.trim()||this.activeScope.set("all"),this.searchTimer&&clearTimeout(this.searchTimer),this.searchTimer=setTimeout(()=>{this.refreshResults()},130)}clearQuery(){this.searchTimer&&(clearTimeout(this.searchTimer),this.searchTimer=null),this.query.set(""),this.activeScope.set("all"),this.deckFanned.set(!1),this.searchIdleTucked.set(!1),this.hudStowed.set(!1),this.focusedCardId.set(null),this.refreshResults(),this.searchInputEl()?.nativeElement.focus()}focusSearchInput(){this.isStudioWindow()||this.searchInputEl()?.nativeElement.focus()}async refreshResults(){this.loading.set(!0);try{let e=this.query().trim();if(e){let n=await this.bridge.searchRolodex(e,10);this.searchCards.set(n),this.state.syncPinnedCards(n),this.activeScope()!=="all"&&!this.matchedScopes().some(r=>r.key===this.activeScope())&&this.activeScope.set("all"),this.selectedIndex.set(this.visibleCards().length>0?0:-1)}else{let[n,r]=await Promise.all([this.bridge.listRecentCards(6),this.bridge.listCollections()]);this.recentCards.set(n),this.state.syncPinnedCards(n);let o=r.reduce((c,d)=>c+(d.cardCount??0),0);this.totalIndexedCount.set(o);let i=this.state.pinnedIds(),s=this.state.pinnedCardsMap(),a=new Set(n.map(c=>c.id));if(i.some(c=>!a.has(c)&&!s[c])&&o>0){let c=await this.bridge.searchRolodex("",50);this.state.syncPinnedCards(c)}this.selectedIndex.set(this.visibleCards().length>0?0:-1)}}finally{this.loading.set(!1),setTimeout(()=>this.measureDeckCardHeight(),0),this.scheduleResizeFn?.()}}onWindowFocus(){this.windowFocused=!0,this.isStudioWindow()||(this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1)),this.focusSearchInput())}onWindowBlur(){this.windowFocused=!1,!this.isStudioWindow()&&!this.pointerInsideHud&&this.scheduleIdleStow()}onDocumentClick(){this.settingsOpen()&&(this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0))}onKeyDown(e){if(this.isStudioWindow())return;if(e.ctrlKey&&e.shiftKey&&!e.altKey&&(e.key==="P"||e.key==="p")){e.preventDefault(),this.toggleStayAwake();return}if(e.key==="Tab"){this.handleHudTabNavigation(e);return}if(e.key==="Escape"){if(this.settingsOpen()){e.preventDefault(),this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0);return}if(this.query().trim()){e.preventDefault(),this.clearQuery();return}this.bridge.isDesktop()&&(e.preventDefault(),this.bridge.hideWindow());return}let n=e.target,r=n?.id==="rolodex-search";if(!r&&(n?.tagName==="INPUT"||n?.tagName==="TEXTAREA"||n?.tagName==="SELECT"))return;let i=this.visibleCards();if(i.length!==0){if(e.key==="ArrowDown"){e.preventDefault(),this.isDeckTucked()&&this.fanDeck(),this.selectedIndex.update(s=>s<0?0:(s+1)%i.length),this.scrollSelectedIntoView();return}if(e.key==="ArrowUp"){e.preventDefault(),this.isDeckTucked()&&this.fanDeck(),this.selectedIndex.update(s=>s<=0?i.length-1:s-1),this.scrollSelectedIntoView();return}if(e.key==="Enter"){if(!r&&!!n?.closest('button, a, [role="button"], input, textarea, select'))return;let a=this.selectedIndex();if(a>=0&&a<i.length){let c=this.cardShells()[a];c&&(e.preventDefault(),c.triggerPrimaryAction())}}}}handleHudTabNavigation(e){let n=this.widgetFrameEl()?.nativeElement;if(!n)return;let r=this.getHudFocusables(n);if(r.length===0)return;let o=document.activeElement,i=o?r.indexOf(o):-1;e.shiftKey?i<=0&&(e.preventDefault(),this.isDeckTucked()?(this.fanDeck(),setTimeout(()=>{let s=this.getHudFocusables(n);s[s.length-1]?.focus()},0)):r[r.length-1]?.focus()):i===r.length-1?(e.preventDefault(),r[0]?.focus()):this.isDeckTucked()&&o&&!o.closest(".floating-deck-stack")&&r[i+1]?.closest(".floating-deck-stack")&&this.fanDeck()}getHudFocusables(e){return Array.from(e.querySelectorAll(y3)).filter(r=>{if(r.hasAttribute("disabled")||r.tabIndex<0||r.closest('[aria-hidden="true"]')||r.closest("[inert]")||r.closest(".deck-hidden"))return!1;let o=typeof window<"u"?window.getComputedStyle(r):null;return!(o&&(o.display==="none"||o.visibility==="hidden"))})}isFocusInsideDeck(){return typeof document>"u"?!1:!!document.activeElement?.closest(".floating-deck-stack")}cancelAutoTuck(){this.autoTuckTimer!==null&&(clearTimeout(this.autoTuckTimer),this.autoTuckTimer=null),this.searchIdleTimer!==null&&(clearTimeout(this.searchIdleTimer),this.searchIdleTimer=null)}setupScrollHoverGuard(){let e=this.rolodexListEl()?.nativeElement;if(!e)return;let n=()=>{e.classList.add("is-scrolling"),this.isDeckTucked()&&this.fanDeck(),this.scrollGuardTimer!==null&&clearTimeout(this.scrollGuardTimer),this.scrollGuardTimer=setTimeout(()=>{this.scrollGuardTimer=null,e.classList.remove("is-scrolling")},100)};e.addEventListener("scroll",n,{passive:!0}),this.destroyRef.onDestroy(()=>{e.removeEventListener("scroll",n),e.classList.remove("is-scrolling")})}setupWindowAutoResize(){let e=this.widgetFrameEl()?.nativeElement;if(!e||typeof ResizeObserver>"u")return;let n=b3*2,r=()=>{if(this.resizeTimer!==null&&(clearTimeout(this.resizeTimer),this.resizeTimer=null),!e.isConnected)return;let s=this.activeShellWidth(),a=Math.ceil(e.getBoundingClientRect().height);this.settingsOpen()&&(a=Math.max(a,450));let l=s+n,c=a>0?a+n:0;if(l!==this.lastWindowWidth||c>0&&c!==this.lastWindowHeight){let d=l===this.lastWindowWidth&&c>0&&c<this.lastWindowHeight;this.lastWindowWidth=l,c>0&&(this.lastWindowHeight=c),d&&!this.state.isMotionReduced()?this.resizeTimer=setTimeout(()=>{this.resizeTimer=null,this.bridge.resizeWindow?.(l,c)},gy):this.bridge.resizeWindow?.(l,c)}},o=(s=!1)=>{if(s){r();return}this.resizeTimer!==null&&clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.resizeTimer=null,r()},60)};this.scheduleResizeFn=o;let i=new ResizeObserver(()=>o(!1));i.observe(e),o(!0),this.destroyRef.onDestroy(()=>{i.disconnect(),this.scheduleResizeFn=null})}setupWindowEventListeners(){let e=()=>{typeof document<"u"&&!document.hidden&&this.focusSearchInput()};typeof document<"u"&&document.addEventListener("visibilitychange",e);let n=[];typeof this.bridge.onEvent=="function"&&(n.push(this.bridge.onEvent("vex:focus",()=>{this.focusSearchInput()})),n.push(this.bridge.onEvent("vex:anchor",r=>{this.state.setAnchorMode(r),this.scheduleResizeFn?.(!0)})),n.push(this.bridge.onEvent("vex:anchor-changed",r=>{this.state.setAnchorMode(r),this.scheduleResizeFn?.(!0)})),n.push(this.bridge.onEvent("vex:prefs-changed",r=>{if(r&&typeof r=="object"){let o=this.state.uiSize();this.cachedPrefs={...this.cachedPrefs,...r},this.state.hydrateFromPrefs(this.cachedPrefs),this.state.uiSize()!==o&&this.triggerResizeJelly(),this.scheduleResizeFn?.(!0),setTimeout(()=>this.scheduleResizeFn?.(!0),60)}})),n.push(this.bridge.onEvent("vex:stay-awake-changed",r=>{typeof r=="boolean"&&(this.state.setStayAwake(r),this.cachedPrefs={...this.cachedPrefs,stayAwake:r})})),n.push(this.bridge.onEvent("vex:catalog-changed",()=>{Promise.all([this.refreshResults(),this.refreshMetadataCounts()])}))),this.destroyRef.onDestroy(()=>{typeof document<"u"&&document.removeEventListener("visibilitychange",e);for(let r of n)r()})}async refreshMetadataCounts(){try{let[e,n]=await Promise.all([this.bridge.listModules?.()??Promise.resolve([]),this.bridge.listPatternRules?.()??Promise.resolve([])]);this.installedModulesCount.set(e.length);let r={};for(let o of e)o.id&&o.name&&(r[o.id]=o.name);this.moduleNamesById.set(r),this.activePatternRulesCount.set(n.filter(o=>o.enabled!==!1).length)}catch{}}scopeKeyForCard(e){return(e.moduleId||e.collection||"general").trim()||"general"}formatScopeLabel(e){return e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase())}scrollSelectedIntoView(){let e=this.selectedIndex();this.cardShells()[e]?.scrollIntoViewIfNeeded()}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=ue({type:t,selectors:[["app-root"]],viewQuery:function(n,r){n&1&&Xn(r.widgetFrameEl,Rj,5)(r.searchInputEl,Fj,5)(r.rolodexListEl,Lj,5)(r.deckStackEl,Vj,5)(r.searchDeckStackEl,jj,5)(r.cardShells,Hr,5),n&2&&Pr(6)},hostBindings:function(n,r){n&1&&M("focus",function(){return r.onWindowFocus()},Si)("blur",function(){return r.onWindowBlur()},Si)("click",function(){return r.onDocumentClick()},fd)("keydown",function(i){return r.onKeyDown(i)},Si)},decls:2,vars:1,consts:[["widgetFrameEl",""],["searchInputEl",""],["rolodexListEl",""],["deckStackEl",""],["searchDeckStackEl",""],[1,"widget-viewport",3,"click"],[1,"widget-frame",3,"mouseenter","mouseleave","focusin"],[1,"frame-header"],[1,"visually-hidden"],[1,"search-row"],["for","rolodex-search",1,"visually-hidden"],[1,"search-field"],["viewBox","0 0 20 20","aria-hidden","true",1,"search-icon"],["cx","9","cy","9","r","6","fill","none","stroke","currentColor","stroke-width","1.8"],["x1","13.6","y1","13.6","x2","17.5","y2","17.5","stroke","currentColor","stroke-width","1.8","stroke-linecap","round"],["id","rolodex-search","type","search","autocomplete","off","spellcheck","false","placeholder","Search cards, patterns, conversions\u2026",1,"search-input",3,"ngModelChange","ngModel"],["type","button","aria-label","Clear search","title","Clear search (Esc)",1,"input-clear-btn"],[1,"header-actions"],["type","button","aria-label","Stay Awake: keep Vex open on top","title","Stay Awake: keep Vex open on top",1,"ghost-icon-btn","stay-awake-btn",3,"click"],["viewBox","0 0 16 16","aria-hidden","true"],["d","M3 6.5h7.5v3.4a3.2 3.2 0 0 1-3.2 3.2H6.2A3.2 3.2 0 0 1 3 9.9V6.5Z","fill","none","stroke","currentColor","stroke-width","1.35","stroke-linejoin","round"],["d","M10.5 7.4h1.3a1.55 1.55 0 0 1 0 3.1h-1.3","fill","none","stroke","currentColor","stroke-width","1.35","stroke-linecap","round"],["d","M5.4 4.2c0-.7.5-1 .5-1.6M8.1 4.2c0-.7.5-1 .5-1.6","fill","none","stroke","currentColor","stroke-width","1.2","stroke-linecap","round"],["type","button","aria-label","Settings","aria-haspopup","dialog","title","Quick settings & Vex Studio",1,"ghost-icon-btn","studio-btn",3,"click"],["cx","8","cy","8","r","2.2","fill","none","stroke","currentColor","stroke-width","1.4"],["d","M8 2.2v1.3M8 12.5v1.3M2.2 8h1.3M12.5 8h1.3M3.9 3.9l.95.95M11.15 11.15l.95.95M12.1 3.9l-.95.95M4.85 11.15l-.95.95","fill","none","stroke","currentColor","stroke-width","1.4","stroke-linecap","round"],["role","dialog","aria-label","Quick settings",1,"settings-popover",3,"click"],[1,"popover-section"],["type","button",1,"studio-launch-btn",3,"click"],[1,"studio-launch-copy"],[1,"studio-launch-title"],[1,"studio-launch-sub"],["aria-hidden","true",1,"studio-launch-arrow"],[1,"popover-quick-links"],["type","button",1,"settings-item",3,"click"],[1,"settings-count-badge","font-mono"],["role","separator",1,"settings-divider"],[1,"popover-section-label"],["role","radiogroup","aria-label","HUD Style",1,"segmented-control","style-control"],["type","button","role","radio",1,"seg-btn",3,"click"],[1,"setting-row"],[1,"setting-row-label"],["role","radiogroup","aria-label","Theme",1,"segmented-control","theme-control"],["type","button","role","radio",1,"seg-btn",3,"is-active"],["role","radiogroup","aria-label","Animations",1,"segmented-control","motion-control"],["role","radiogroup","aria-label","UI Size",1,"segmented-control","size-control"],["type","button","role","radio",1,"seg-btn",3,"is-active","title"],[1,"scope-strip-wrap",3,"is-open"],["role","group","aria-label","Filter by module",1,"floating-scope-row"],["aria-live","polite","aria-atomic","true",1,"visually-hidden"],["id","rolodex-main",1,"frame-scroll","rolodex-list",3,"wheel"],[1,"empty-state"],["aria-label","Status and keyboard hints",1,"frame-footer"],["type","button","aria-label","Clear search","title","Clear search (Esc)",1,"input-clear-btn",3,"click"],["d","M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5","fill","none","stroke","currentColor","stroke-width","1.6","stroke-linecap","round"],["type","button","role","radio",1,"seg-btn",3,"click","title"],[1,"scope-strip-wrap"],[1,"scope-strip-inner"],["role","group","aria-label","Filter by module",1,"scope-strip"],["type","button",1,"scope-pill",3,"click"],["type","button",1,"scope-pill",3,"is-active"],["type","button",1,"scope-pill","floating-scope-pill",3,"click"],["type","button",1,"scope-pill","floating-scope-pill",3,"is-active"],[1,"empty-state","ready-state"],["aria-label","Pinned and recent cards",1,"floating-deck-stack",3,"is-tucked","is-fanned","--%NS%deck-card-h"],["aria-label","Pinned and recent cards",1,"floating-deck-stack",3,"mouseenter","mouseleave","focusin"],[1,"deck-item",3,"--%NS%deck-i","deck-peek-1","deck-peek-2","deck-hidden"],[1,"deck-item",3,"mouseenter","click"],[3,"node","depth","selected","stowed"],["aria-label","Pinned cards",1,"card-section"],["aria-label","Recent cards",1,"card-section"],[1,"section-meta"],[1,"card-stack"],["type","button","aria-label","Clear recent cards",1,"section-clear-btn",3,"click"],["aria-hidden","true",1,"empty-icon"],[1,"empty-title"],[1,"empty-desc"],[1,"empty-actions"],["type","button",1,"primary-btn",3,"click"],["aria-label","Search results",1,"floating-deck-stack",3,"is-tucked","is-fanned","--%NS%deck-card-h"],["aria-label","Search results",1,"floating-deck-stack",3,"mouseenter","focusin"],[3,"node","depth","selected","autoExpand","stowed"],[3,"mouseenter","click"],[1,"footer-hints"],[1,"footer-count"]],template:function(n,r){n&1&&N(0,$j,1,0,"app-studio-shell")(1,v3,92,42),n&2&&k(r.isStudioWindow()?0:1)},dependencies:[In,Yt,Mn,ln,Hr,Qu,Zi],styles:[`.widget-viewport[_ngcontent-%COMP%] {
        padding: 20px;
        min-height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: transparent;
      }

      
      .widget-frame[_ngcontent-%COMP%] {
        width: 480px;
        max-width: 100%;
        min-height: 0;
        max-height: 680px;
        display: flex;
        flex-direction: column;
        background: var(--%NS%bg-shell);
        border: 1px solid var(--%NS%border-l0);
        border-radius: 14px;
        box-shadow: var(--%NS%shadow-shell);
        overflow: visible;
        transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      
      .widget-frame[data-anchor='bottom'][_ngcontent-%COMP%] {
        flex-direction: column-reverse;
      }

      .widget-frame[data-anchor='bottom'][_ngcontent-%COMP%]   .frame-header[_ngcontent-%COMP%] {
        border-bottom: 0;
        border-top: 1px solid var(--%NS%border-divider);
        border-radius: 0 0 13px 13px;
      }

      .widget-frame[data-anchor='bottom'][_ngcontent-%COMP%]   .frame-footer[_ngcontent-%COMP%] {
        border-top: 0;
        border-bottom: 1px solid var(--%NS%border-divider);
        border-radius: 13px 13px 0 0;
      }

      
      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .frame-scroll[_ngcontent-%COMP%] {
        justify-content: flex-end;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .card-stack[_ngcontent-%COMP%], 
   .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack.is-fanned[_ngcontent-%COMP%] {
        flex-direction: column-reverse;
      }

      
      .widget-frame[data-hud-style='floating-deck'][_ngcontent-%COMP%] {
        background: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        gap: 10px;
      }

      .widget-frame[data-hud-style='floating-deck'][_ngcontent-%COMP%]   .frame-header[_ngcontent-%COMP%] {
        padding: 10px;
        border: 1px solid var(--%NS%border-l0);
        border-radius: 14px;
        background: var(--%NS%surface-l0);
        box-shadow: var(--%NS%shadow-floating);
      }

      .frame-header[_ngcontent-%COMP%] {
        position: relative;
        padding: 10px 10px 9px;
        border-bottom: 1px solid var(--%NS%border-divider);
        border-radius: 13px 13px 0 0;
        background: var(--%NS%surface-l0);
        display: flex;
        flex-direction: column;
        gap: 0;
        flex-shrink: 0;
        --%NS%wails-draggable: drag;
      }

      .frame-header[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], 
   .frame-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
        --%NS%wails-draggable: no-drag;
      }

      .search-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .search-field[_ngcontent-%COMP%] {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 0 7px 0 10px;
        min-block-size: 36px;
        border-radius: 9px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%bg-input);
        transition: border-color 140ms ease;
      }

      .search-field[_ngcontent-%COMP%]:focus-within {
        border-color: var(--%NS%accent);
      }

      .search-icon[_ngcontent-%COMP%] {
        width: 15px;
        height: 15px;
        color: var(--%NS%text-muted);
        flex-shrink: 0;
      }

      .search-input[_ngcontent-%COMP%] {
        flex: 1;
        min-width: 0;
        border: 0;
        background: transparent;
        font-size: 13.5px;
        color: var(--%NS%text-primary);
        outline: none;
      }

      .search-input[_ngcontent-%COMP%]:focus-visible {
        outline: none;
      }

      .search-input[_ngcontent-%COMP%]::placeholder {
        color: var(--%NS%text-muted);
      }

      .search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
      }

      .input-clear-btn[_ngcontent-%COMP%] {
        width: 24px;
        height: 24px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        border: 0;
        background: transparent;
        color: var(--%NS%text-muted);
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 120ms ease, color 120ms ease;
      }

      .input-clear-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-primary);
      }

      .input-clear-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
        width: 13px;
        height: 13px;
      }

      .header-actions[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }

      .ghost-icon-btn[_ngcontent-%COMP%] {
        width: 28px;
        height: 28px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--%NS%text-muted);
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
      }

      .ghost-icon-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
        width: 15px;
        height: 15px;
      }

      .ghost-icon-btn[_ngcontent-%COMP%]:hover, 
   .ghost-icon-btn.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-primary);
      }

      .stay-awake-btn.is-active[_ngcontent-%COMP%], 
   .stay-awake-btn[aria-pressed='true'][_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        border-color: var(--%NS%chip-amber-border);
        color: var(--%NS%stay-awake-ink);
      }

      
      .settings-popover[_ngcontent-%COMP%] {
        position: absolute;
        top: calc(100% + 6px);
        inset-inline-end: 0;
        z-index: 40;
        width: 262px;
        padding: 9px;
        border-radius: 12px;
        border: 1px solid var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
        box-shadow: var(--%NS%shadow-floating);
        display: none;
        flex-direction: column;
        gap: 7px;
        opacity: 0;
        transform: scale(0.95) translateY(-5px);
        transform-origin: top right;
        transition:
          opacity 150ms ease,
          transform 190ms cubic-bezier(0.22, 1.15, 0.36, 1),
          display 190ms allow-discrete;
        --%NS%wails-draggable: no-drag;
      }

      .widget-frame[data-anchor='bottom'][_ngcontent-%COMP%]   .settings-popover[_ngcontent-%COMP%] {
        top: auto;
        bottom: calc(100% + 6px);
        transform: scale(0.95) translateY(5px);
        transform-origin: bottom right;
      }

      .settings-popover.is-open[_ngcontent-%COMP%] {
        display: flex;
        opacity: 1;
        transform: scale(1) translateY(0);
      }

      @starting-style {
        .settings-popover.is-open[_ngcontent-%COMP%] {
          opacity: 0;
          transform: scale(0.95) translateY(-5px);
        }
      }

      .popover-section[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .popover-section-label[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--%NS%text-muted);
        padding-inline: 4px;
      }

      .studio-launch-btn[_ngcontent-%COMP%] {
        width: 100%;
        padding: 8px 10px;
        border-radius: 9px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        text-align: start;
        transition: filter 120ms ease, transform 150ms cubic-bezier(0.22, 1.35, 0.36, 1);
      }

      .studio-launch-btn[_ngcontent-%COMP%]:hover {
        filter: brightness(1.04);
      }

      .studio-launch-btn[_ngcontent-%COMP%]:active {
        transform: scale(0.97);
      }

      .studio-launch-copy[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .studio-launch-title[_ngcontent-%COMP%] {
        font-size: 13px;
        font-weight: 700;
        line-height: 1.25;
      }

      .studio-launch-sub[_ngcontent-%COMP%] {
        font-size: 11px;
        opacity: 0.85;
        line-height: 1.25;
      }

      .studio-launch-arrow[_ngcontent-%COMP%] {
        font-size: 14px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .popover-quick-links[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .settings-item[_ngcontent-%COMP%] {
        width: 100%;
        min-block-size: 28px;
        padding: 4px 8px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--%NS%text-primary);
        font-size: 12.5px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        text-align: start;
        transition: background-color 120ms ease;
      }

      .settings-item[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
      }

      .settings-count-badge[_ngcontent-%COMP%] {
        min-width: 22px;
        padding: 1px 7px;
        border-radius: 999px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        text-align: center;
      }

      .settings-divider[_ngcontent-%COMP%] {
        height: 1px;
        margin: 1px 2px;
        background: var(--%NS%border-divider);
      }

      .segmented-control[_ngcontent-%COMP%] {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 2px;
        padding: 2px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
      }

      .seg-btn[_ngcontent-%COMP%] {
        min-block-size: 24px;
        padding: 2px 6px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 120ms ease, color 120ms ease;
      }

      .seg-btn[_ngcontent-%COMP%]:hover {
        color: var(--%NS%text-primary);
      }

      .seg-btn.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%surface-l0);
        color: var(--%NS%text-primary);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
      }

      .setting-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 2px 4px;
      }

      .setting-row-label[_ngcontent-%COMP%] {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--%NS%text-primary);
        flex-shrink: 0;
      }

      .theme-control[_ngcontent-%COMP%] {
        width: 152px;
      }

      .motion-control[_ngcontent-%COMP%] {
        width: 82px;
      }

      
      .scope-strip-wrap[_ngcontent-%COMP%] {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        margin-top: 0;
        pointer-events: none;
        transition:
          grid-template-rows 180ms cubic-bezier(0.2, 0.9, 0.3, 1),
          opacity 150ms ease,
          margin-top 180ms cubic-bezier(0.2, 0.9, 0.3, 1);
      }

      .scope-strip-wrap.is-open[_ngcontent-%COMP%] {
        grid-template-rows: 1fr;
        opacity: 1;
        margin-top: 7px;
        pointer-events: auto;
      }

      .scope-strip-inner[_ngcontent-%COMP%] {
        overflow: hidden;
        min-height: 0;
      }

      .scope-strip[_ngcontent-%COMP%] {
        height: 28px;
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
      }

      .scope-strip[_ngcontent-%COMP%]::-webkit-scrollbar {
        display: none;
      }

      
      .floating-scope-row[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        padding: 2px 2px;
        scrollbar-width: none;
        flex-shrink: 0;
      }

      .floating-scope-row[_ngcontent-%COMP%]::-webkit-scrollbar {
        display: none;
      }

      .scope-pill[_ngcontent-%COMP%] {
        flex-shrink: 0;
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
      }

      .floating-scope-pill[_ngcontent-%COMP%] {
        height: 26px;
        padding: 0 11px;
        background: var(--%NS%floating-pill-bg);
        border-color: var(--%NS%floating-pill-border);
        color: var(--%NS%text-primary);
        box-shadow: var(--%NS%shadow-floating);
      }

      .scope-pill[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
        color: var(--%NS%text-primary);
      }

      .floating-scope-pill[_ngcontent-%COMP%]:hover {
        background: var(--%NS%surface-hover);
        border-color: var(--%NS%glow-border);
      }

      .scope-pill.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }

      .floating-scope-pill.is-active[_ngcontent-%COMP%] {
        background: var(--%NS%floating-pill-active-bg);
        border-color: var(--%NS%floating-pill-active-border);
        color: var(--%NS%floating-pill-active-text);
        box-shadow: var(--%NS%shadow-floating);
      }

      .frame-scroll[_ngcontent-%COMP%] {
        padding: 12px;
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scrollbar-color: var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);
        transition: opacity 140ms ease;
      }

      .frame-scroll.is-loading[_ngcontent-%COMP%] {
        opacity: 0.72;
      }

      
      .frame-scroll.is-floating[_ngcontent-%COMP%] {
        padding: 4px 18px 24px 18px;
        margin: -4px -18px -24px -18px;
        gap: 8px;
        scrollbar-width: none;
      }

      .frame-scroll.is-floating[_ngcontent-%COMP%]::-webkit-scrollbar {
        display: none;
      }

      .widget-frame[data-hud-style='floating-deck'][_ngcontent-%COMP%]   .rolodex-card[data-depth='0'][_ngcontent-%COMP%], 
   .widget-frame[data-hud-style='floating-deck'][_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {
        box-shadow: var(--%NS%shadow-floating);
      }

      
      .floating-deck-stack[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        padding-bottom: 0;
        transition:
          gap 260ms cubic-bezier(0.22, 1.08, 0.36, 1),
          padding 260ms cubic-bezier(0.22, 1.08, 0.36, 1);
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%] {
        gap: 0;
        padding-bottom: 18px;
        transition:
          gap 230ms cubic-bezier(0.32, 0.72, 0, 1),
          padding 230ms cubic-bezier(0.32, 0.72, 0, 1);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack.is-tucked[_ngcontent-%COMP%] {
        padding-bottom: 0;
        padding-top: 18px;
      }

      .floating-deck-stack[_ngcontent-%COMP%]   .deck-item[_ngcontent-%COMP%] {
        position: relative;
        width: 100%;
        margin-top: 0;
        margin-bottom: 0;
        transform: translateY(0) scale(1);
        transform-origin: top center;
        opacity: 1;
        filter: none;
        z-index: 5;
        will-change: transform, margin-top, opacity;
        transition:
          margin-top 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--%NS%deck-i, 0), 4) * 20ms),
          margin-bottom 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--%NS%deck-i, 0), 4) * 20ms),
          transform 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--%NS%deck-i, 0), 4) * 20ms),
          opacity 200ms ease calc(min(var(--%NS%deck-i, 0), 4) * 16ms);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack[_ngcontent-%COMP%]   .deck-item[_ngcontent-%COMP%] {
        transform-origin: bottom center;
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item[_ngcontent-%COMP%] {
        transition:
          margin-top 240ms cubic-bezier(0.32, 0.72, 0, 1),
          margin-bottom 240ms cubic-bezier(0.32, 0.72, 0, 1),
          transform 240ms cubic-bezier(0.32, 0.72, 0, 1),
          opacity 190ms ease;
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item[data-deck-index='0'][_ngcontent-%COMP%] {
        z-index: 5;
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-peek-1[_ngcontent-%COMP%] {
        z-index: 4;
        margin-top: calc(var(--%NS%deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.955);
        opacity: 0.95;
        filter: brightness(0.985);
        pointer-events: none;
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-peek-2[_ngcontent-%COMP%] {
        z-index: 3;
        margin-top: calc(var(--%NS%deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.91);
        opacity: 0.88;
        filter: brightness(0.97);
        pointer-events: none;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-peek-1[_ngcontent-%COMP%] {
        margin-top: 0;
        margin-bottom: calc(var(--%NS%deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.955);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-peek-2[_ngcontent-%COMP%] {
        margin-top: 0;
        margin-bottom: calc(var(--%NS%deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.91);
      }

      .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-hidden[_ngcontent-%COMP%] {
        z-index: 1;
        margin-top: calc(var(--%NS%deck-card-h, 78px) * -1);
        transform: scale(0.87);
        opacity: 0;
        pointer-events: none;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'][_ngcontent-%COMP%]   .floating-deck-stack.is-tucked[_ngcontent-%COMP%]   .deck-item.deck-hidden[_ngcontent-%COMP%] {
        margin-top: 0;
        margin-bottom: calc(var(--%NS%deck-card-h, 78px) * -1);
        transform: scale(0.87);
      }

      .card-section[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .section-meta[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--%NS%text-muted);
        padding-inline: 2px;
      }

      .section-clear-btn[_ngcontent-%COMP%] {
        padding: 1px 6px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--%NS%text-muted);
        font-size: 11px;
        font-weight: 600;
        text-transform: none;
        letter-spacing: normal;
        cursor: pointer;
        transition: background-color 0.12s ease, color 0.12s ease;
      }

      .section-clear-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-primary);
      }

      .card-stack[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .floating-card-stack[_ngcontent-%COMP%] {
        gap: 8px;
      }

      .frame-footer[_ngcontent-%COMP%] {
        height: 26px;
        padding: 0 12px;
        border-top: 1px solid var(--%NS%border-divider);
        border-radius: 0 0 13px 13px;
        background: var(--%NS%surface-l0);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-shrink: 0;
        font-size: 11px;
        color: var(--%NS%text-muted);
      }

      .footer-hints[_ngcontent-%COMP%] {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .footer-count[_ngcontent-%COMP%] {
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }

      .empty-state[_ngcontent-%COMP%] {
        padding: 24px 16px;
        border-radius: 12px;
        border: 1px dashed var(--%NS%border-l0);
        background: var(--%NS%surface-l0);
        text-align: center;
      }

      .empty-icon[_ngcontent-%COMP%] {
        font-size: 24px;
        margin-block-end: 6px;
      }

      .empty-title[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 14.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
      }

      .empty-desc[_ngcontent-%COMP%] {
        margin: 6px auto 0;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--%NS%text-muted);
      }

      .empty-actions[_ngcontent-%COMP%] {
        margin-block-start: 12px;
        display: inline-flex;
        gap: 8px;
      }

      .primary-btn[_ngcontent-%COMP%] {
        min-block-size: 30px;
        padding: 5px 12px;
        border-radius: 8px;
        border: 1px solid var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }`]})};kv(Ku).catch(t=>{console.error("Vex bootstrap error:",t);let e=document.querySelector("app-root");if(e){let n=document.createElement("pre");n.style.cssText="margin:16px;padding:12px;border-radius:10px;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;font:12px/1.45 ui-monospace,monospace;white-space:pre-wrap;word-break:break-word;",n.textContent=`Vex failed to start:
${t instanceof Error?t.stack||t.message:String(t)}`,e.replaceChildren(n)}});
/*! Bundled license information:

@angular/core/fesm2022/_effect-chunk.mjs:
@angular/core/fesm2022/_not_found-chunk.mjs:
@angular/core/fesm2022/primitives-di.mjs:
@angular/core/fesm2022/_untracked-chunk.mjs:
@angular/core/fesm2022/primitives-signals.mjs:
@angular/core/fesm2022/_pending_tasks-chunk.mjs:
@angular/core/fesm2022/_attribute-chunk.mjs:
@angular/core/fesm2022/_debug_node-chunk.mjs:
@angular/core/fesm2022/_resource-chunk.mjs:
@angular/core/fesm2022/core.mjs:
@angular/common/fesm2022/_platform_location-chunk.mjs:
@angular/common/fesm2022/_location-chunk.mjs:
@angular/common/fesm2022/_common_module-chunk.mjs:
@angular/common/fesm2022/_platform_navigation-chunk.mjs:
@angular/common/fesm2022/_xhr-chunk.mjs:
@angular/common/fesm2022/common.mjs:
@angular/platform-browser/fesm2022/_dom_renderer-chunk.mjs:
@angular/platform-browser/fesm2022/_browser-chunk.mjs:
@angular/platform-browser/fesm2022/platform-browser.mjs:
@angular/forms/fesm2022/forms.mjs:
  (**
   * @license Angular v22.3.0
   * (c) 2010-2026 Google LLC. https://angular.dev/
   * License: MIT
   *)
*/
