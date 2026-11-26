var es=[null],ll=[!1],Yr=1,aM=null,Ae=Symbol("SIGNAL");function H(t){let e=es[0];return es[0]=t,e}function cl(){return es[0]}var ar={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Pn(t){if(ll[0])throw new Error("");let e=es[0];if(e===null)return;e.consumerOnSignalRead(t);let n=e.producersTail;if(n!==void 0&&n.producer===t)return;let r,o=e.recomputing;if(o&&(r=n!==void 0?n.nextProducer:e.producers,r!==void 0&&r.producer===t)){e.producersTail=r,r.lastReadVersion=t.version,r.knownValidAtEpoch=Yr;return}let i=t.consumersTail;if(i!==void 0&&i.consumer===e&&(!o||i.knownValidAtEpoch===Yr))return;let s=Ho(e),a={producer:t,consumer:e,nextProducer:r,prevConsumer:void 0,knownValidAtEpoch:Yr,lastReadVersion:t.version,nextConsumer:void 0};e.producersTail=a,n!==void 0?n.nextProducer=a:e.producers=a,s&&wb(t,a)}function Cb(){Yr++}function lr(t){if(!(Ho(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Yr)){if(!t.producerMustRecompute(t)&&!ts(t)){Bo(t);return}t.producerRecomputeValue(t),Bo(t)}}function ep(t){if(t.consumers===void 0)return;let e=ll[0];ll[0]=!0;try{for(let n=t.consumers;n!==void 0;n=n.nextConsumer){let r=n.consumer;r.dirty||lM(r)}}finally{ll[0]=e}}function tp(){return es[0]?.consumerAllowSignalWrites!==!1}function lM(t){t.dirty=!0,ep(t),t.consumerMarkedDirty?.(t)}function Bo(t){t.dirty=!1,t.lastCleanEpoch=Yr}function cr(t){return t&&xb(t),H(t)}function xb(t){if(t.producersTail?.knownValidAtEpoch===Yr){let e=t.producers;for(;e!==void 0;)e.knownValidAtEpoch=null,e=e.nextProducer}t.producersTail=void 0,t.recomputing=!0}function Qr(t,e){H(e),t&&_b(t)}function _b(t){t.recomputing=!1;let e=t.producersTail,n=e!==void 0?e.nextProducer:t.producers;if(n!==void 0){if(Ho(t))do n=np(n);while(n!==void 0);e!==void 0?e.nextProducer=void 0:t.producers=void 0}}function ts(t){for(let e=t.producers;e!==void 0;e=e.nextProducer){let n=e.producer,r=e.lastReadVersion;if(r!==n.version||(lr(n),r!==n.version))return!0}return!1}function dr(t){if(Ho(t)){let e=t.producers;for(;e!==void 0;)e=np(e)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function wb(t,e){let n=t.consumersTail,r=Ho(t);if(n!==void 0?(e.nextConsumer=n.nextConsumer,n.nextConsumer=e):(e.nextConsumer=void 0,t.consumers=e),e.prevConsumer=n,t.consumersTail=e,!r)for(let o=t.producers;o!==void 0;o=o.nextProducer)wb(o.producer,o)}function np(t){let e=t.producer,n=t.nextProducer,r=t.nextConsumer,o=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:e.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(e.consumers=r,!Ho(e)){let i=e.producers;for(;i!==void 0;)i=np(i)}return n}function Ho(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function ns(t){aM?.(t)}function rs(t,e){return Object.is(t,e)}function os(t,e){let n=Object.create(cM);n.computation=t,e!==void 0&&(n.equal=e);let r=()=>{if(lr(n),Pn(n),n.value===Vt)throw n.error;return n.value};return r[Ae]=n,ns(n),r}var Zr=Symbol("UNSET"),Kr=Symbol("COMPUTING"),Vt=Symbol("ERRORED"),cM={...ar,value:Zr,dirty:!0,error:null,equal:rs,kind:"computed",producerMustRecompute(t){return t.value===Zr||t.value===Kr},producerRecomputeValue(t){if(t.value===Kr)throw new Error("");let e=t.value;t.value=Kr;let n=cr(t),r,o=!1;try{r=t.computation(),H(null),o=e!==Zr&&e!==Vt&&r!==Vt&&t.equal(e,r),t.error=null}catch(i){r=Vt,t.error=i}finally{Qr(t,n)}if(o){t.value=e;return}t.value=r,t.version++}};function dM(){throw new Error}var Db=dM;function Eb(t){Db(t)}function rp(t){Db=t}var uM=null;function op(t,e){let n=Object.create(is);n.value=t,e!==void 0&&(n.equal=e);let r=()=>Sb(n);return r[Ae]=n,ns(n),[r,s=>Rn(n,s),s=>dl(n,s)]}function Sb(t){return Pn(t),t.value}function Rn(t,e){tp()||Eb(t),t.equal(t.value,e)||(t.value=e,pM(t))}function dl(t,e){tp()||Eb(t),Rn(t,e(t.value))}var is={...ar,equal:rs,value:void 0,kind:"signal"};function pM(t){t.version++,Cb(),ep(t),uM?.(t)}var ip={...ar,consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"};function sp(t){if(t.dirty=!1,t.version>0&&!ts(t))return;t.version++;let e=cr(t);try{t.cleanup(),t.fn()}finally{Qr(t,e)}}var ap=[void 0];function ul(){return ap[0]}function dn(t){let e=ap[0];return ap[0]=t,e}var Mb=Symbol("NotFound");function $o(t){return t===Mb||t?.name==="\u0275NotFound"}function lp(t,e,n){let r=Object.create(fM);r.source=t,r.computation=e,n!=null&&(r.equal=n);let i=()=>{if(lr(r),Pn(r),r.value===Vt)throw r.error;return r.value};return i[Ae]=r,ns(r),i}function cp(t,e){lr(t),Rn(t,e),Bo(t),t.error=null}function Ib(t,e){if(lr(t),t.value===Vt)throw t.error;dl(t,e),Bo(t)}var fM={...ar,value:Zr,dirty:!0,error:null,equal:rs,kind:"linkedSignal",producerMustRecompute(t){return t.value===Zr||t.value===Kr},producerRecomputeValue(t){if(t.value===Kr)throw new Error("");let e=t.value;t.value=Kr;let n=cr(t),r,o=!1;try{let i=t.source(),s=e!==Zr&&e!==Vt,a=s?{source:t.sourceValue,value:e}:void 0;r=t.computation(i,a),t.sourceValue=i,H(null),o=s&&r!==Vt&&t.equal(e,r),t.error=null}catch(i){r=Vt,t.error=i}finally{Qr(t,n)}if(o){t.value=e;return}t.value=r,t.version++}};function kb(t){let e=H(null);try{return t()}finally{H(e)}}var dp=function(t,e){return dp=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(n[o]=r[o])},dp(t,e)};function un(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");dp(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}function Nb(t,e,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(d){try{c(r.next(d))}catch(u){s(u)}}function l(d){try{c(r.throw(d))}catch(u){s(u)}}function c(d){d.done?i(d.value):o(d.value).then(a,l)}c((r=r.apply(t,e||[])).next())})}function pl(t,e){var n={label:0,sent:function(){if(i[0]&1)throw i[1];return i[1]},trys:[],ops:[]},r,o,i,s=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return s.next=a(0),s.throw=a(1),s.return=a(2),typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(c){return function(d){return l([c,d])}}function l(c){if(r)throw new TypeError("Generator is already executing.");for(;s&&(s=0,c[0]&&(n=0)),n;)try{if(r=1,o&&(i=c[0]&2?o.return:c[0]?o.throw||((i=o.return)&&i.call(o),0):o.next)&&!(i=i.call(o,c[1])).done)return i;switch(o=0,i&&(c=[c[0]&2,i.value]),c[0]){case 0:case 1:i=c;break;case 4:return n.label++,{value:c[1],done:!1};case 5:n.label++,o=c[1],c=[0];continue;case 7:c=n.ops.pop(),n.trys.pop();continue;default:if(i=n.trys,!(i=i.length>0&&i[i.length-1])&&(c[0]===6||c[0]===2)){n=0;continue}if(c[0]===3&&(!i||c[1]>i[0]&&c[1]<i[3])){n.label=c[1];break}if(c[0]===6&&n.label<i[1]){n.label=i[1],i=c;break}if(i&&n.label<i[2]){n.label=i[2],n.ops.push(c);break}i[2]&&n.ops.pop(),n.trys.pop();continue}c=e.call(t,n)}catch(d){c=[6,d],o=0}finally{r=i=0}if(c[0]&5)throw c[1];return{value:c[0]?c[1]:void 0,done:!0}}}function Fn(t){var e=typeof Symbol=="function"&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function ur(t,e){var n=typeof Symbol=="function"&&t[Symbol.iterator];if(!n)return t;var r=n.call(t),o,i=[],s;try{for(;(e===void 0||e-- >0)&&!(o=r.next()).done;)i.push(o.value)}catch(a){s={error:a}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(s)throw s.error}}return i}function pr(t,e,n){if(n||arguments.length===2)for(var r=0,o=e.length,i;r<o;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}function Jr(t){return this instanceof Jr?(this.v=t,this):new Jr(t)}function Tb(t,e,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=n.apply(t,e||[]),o,i=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),o[Symbol.asyncIterator]=function(){return this},o;function s(h){return function(y){return Promise.resolve(y).then(h,u)}}function a(h,y){r[h]&&(o[h]=function(w){return new Promise(function(A,B){i.push([h,w,A,B])>1||l(h,w)})},y&&(o[h]=y(o[h])))}function l(h,y){try{c(r[h](y))}catch(w){f(i[0][3],w)}}function c(h){h.value instanceof Jr?Promise.resolve(h.value.v).then(d,u):f(i[0][2],h)}function d(h){l("next",h)}function u(h){l("throw",h)}function f(h,y){h(y),i.shift(),i.length&&l(i[0][0],i[0][1])}}function Ab(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=t[Symbol.asyncIterator],n;return e?e.call(t):(t=typeof Fn=="function"?Fn(t):t[Symbol.iterator](),n={},r("next"),r("throw"),r("return"),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=t[i]&&function(s){return new Promise(function(a,l){s=t[i](s),o(a,l,s.done,s.value)})}}function o(i,s,a,l){Promise.resolve(l).then(function(c){i({value:c,done:a})},s)}}function _e(t){return typeof t=="function"}function fl(t){var e=function(r){Error.call(r),r.stack=new Error().stack},n=t(e);return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var hl=fl(function(t){return function(n){t(this),this.message=n?n.length+` errors occurred during unsubscription:
`+n.map(function(r,o){return o+1+") "+r.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=n}});function ss(t,e){if(t){var n=t.indexOf(e);0<=n&&t.splice(n,1)}}var ht=(function(){function t(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return t.prototype.unsubscribe=function(){var e,n,r,o,i;if(!this.closed){this.closed=!0;var s=this._parentage;if(s)if(this._parentage=null,Array.isArray(s))try{for(var a=Fn(s),l=a.next();!l.done;l=a.next()){var c=l.value;c.remove(this)}}catch(w){e={error:w}}finally{try{l&&!l.done&&(n=a.return)&&n.call(a)}finally{if(e)throw e.error}}else s.remove(this);var d=this.initialTeardown;if(_e(d))try{d()}catch(w){i=w instanceof hl?w.errors:[w]}var u=this._finalizers;if(u){this._finalizers=null;try{for(var f=Fn(u),h=f.next();!h.done;h=f.next()){var y=h.value;try{Ob(y)}catch(w){i=i??[],w instanceof hl?i=pr(pr([],ur(i)),ur(w.errors)):i.push(w)}}}catch(w){r={error:w}}finally{try{h&&!h.done&&(o=f.return)&&o.call(f)}finally{if(r)throw r.error}}}if(i)throw new hl(i)}},t.prototype.add=function(e){var n;if(e&&e!==this)if(this.closed)Ob(e);else{if(e instanceof t){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(e)}},t.prototype._hasParent=function(e){var n=this._parentage;return n===e||Array.isArray(n)&&n.includes(e)},t.prototype._addParent=function(e){var n=this._parentage;this._parentage=Array.isArray(n)?(n.push(e),n):n?[n,e]:e},t.prototype._removeParent=function(e){var n=this._parentage;n===e?this._parentage=null:Array.isArray(n)&&ss(n,e)},t.prototype.remove=function(e){var n=this._finalizers;n&&ss(n,e),e instanceof t&&e._removeParent(this)},t.EMPTY=(function(){var e=new t;return e.closed=!0,e})(),t})();var up=ht.EMPTY;function gl(t){return t instanceof ht||t&&"closed"in t&&_e(t.remove)&&_e(t.add)&&_e(t.unsubscribe)}function Ob(t){_e(t)?t():t.unsubscribe()}var Yt={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Uo={setTimeout:function(t,e){for(var n=[],r=2;r<arguments.length;r++)n[r-2]=arguments[r];var o=Uo.delegate;return o?.setTimeout?o.setTimeout.apply(o,pr([t,e],ur(n))):setTimeout.apply(void 0,pr([t,e],ur(n)))},clearTimeout:function(t){var e=Uo.delegate;return(e?.clearTimeout||clearTimeout)(t)},delegate:void 0};function ml(t){Uo.setTimeout(function(){var e=Yt.onUnhandledError;if(e)e(t);else throw t})}function pp(){}var Pb=(function(){return fp("C",void 0,void 0)})();function Rb(t){return fp("E",void 0,t)}function Fb(t){return fp("N",t,void 0)}function fp(t,e,n){return{kind:t,value:e,error:n}}var Xr=null;function zo(t){if(Yt.useDeprecatedSynchronousErrorHandling){var e=!Xr;if(e&&(Xr={errorThrown:!1,error:null}),t(),e){var n=Xr,r=n.errorThrown,o=n.error;if(Xr=null,r)throw o}}else t()}function Lb(t){Yt.useDeprecatedSynchronousErrorHandling&&Xr&&(Xr.errorThrown=!0,Xr.error=t)}var as=(function(t){un(e,t);function e(n){var r=t.call(this)||this;return r.isStopped=!1,n?(r.destination=n,gl(n)&&n.add(r)):r.destination=vM,r}return e.create=function(n,r,o){return new bl(n,r,o)},e.prototype.next=function(n){this.isStopped?gp(Fb(n),this):this._next(n)},e.prototype.error=function(n){this.isStopped?gp(Rb(n),this):(this.isStopped=!0,this._error(n))},e.prototype.complete=function(){this.isStopped?gp(Pb,this):(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,t.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(n){this.destination.next(n)},e.prototype._error=function(n){try{this.destination.error(n)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(ht);var hM=Function.prototype.bind;function hp(t,e){return hM.call(t,e)}var gM=(function(){function t(e){this.partialObserver=e}return t.prototype.next=function(e){var n=this.partialObserver;if(n.next)try{n.next(e)}catch(r){vl(r)}},t.prototype.error=function(e){var n=this.partialObserver;if(n.error)try{n.error(e)}catch(r){vl(r)}else vl(e)},t.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(n){vl(n)}},t})(),bl=(function(t){un(e,t);function e(n,r,o){var i=t.call(this)||this,s;if(_e(n)||!n)s={next:n??void 0,error:r??void 0,complete:o??void 0};else{var a;i&&Yt.useDeprecatedNextContext?(a=Object.create(n),a.unsubscribe=function(){return i.unsubscribe()},s={next:n.next&&hp(n.next,a),error:n.error&&hp(n.error,a),complete:n.complete&&hp(n.complete,a)}):s=n}return i.destination=new gM(s),i}return e})(as);function vl(t){Yt.useDeprecatedSynchronousErrorHandling?Lb(t):ml(t)}function mM(t){throw t}function gp(t,e){var n=Yt.onStoppedNotification;n&&Uo.setTimeout(function(){return n(t,e)})}var vM={closed:!0,next:pp,error:mM,complete:pp};var Go=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();function Vb(t){return t}function jb(t){return t.length===0?Vb:t.length===1?t[0]:function(n){return t.reduce(function(r,o){return o(r)},n)}}var Le=(function(){function t(e){e&&(this._subscribe=e)}return t.prototype.lift=function(e){var n=new t;return n.source=this,n.operator=e,n},t.prototype.subscribe=function(e,n,r){var o=this,i=yM(e)?e:new bl(e,n,r);return zo(function(){var s=o,a=s.operator,l=s.source;i.add(a?a.call(i,l):l?o._subscribe(i):o._trySubscribe(i))}),i},t.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(n){e.error(n)}},t.prototype.forEach=function(e,n){var r=this;return n=Bb(n),new n(function(o,i){var s=new bl({next:function(a){try{e(a)}catch(l){i(l),s.unsubscribe()}},error:i,complete:o});r.subscribe(s)})},t.prototype._subscribe=function(e){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(e)},t.prototype[Go]=function(){return this},t.prototype.pipe=function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return jb(e)(this)},t.prototype.toPromise=function(e){var n=this;return e=Bb(e),new e(function(r,o){var i;n.subscribe(function(s){return i=s},function(s){return o(s)},function(){return r(i)})})},t.create=function(e){return new t(e)},t})();function Bb(t){var e;return(e=t??Yt.Promise)!==null&&e!==void 0?e:Promise}function bM(t){return t&&_e(t.next)&&_e(t.error)&&_e(t.complete)}function yM(t){return t&&t instanceof as||bM(t)&&gl(t)}function CM(t){return _e(t?.lift)}function Wo(t){return function(e){if(CM(e))return e.lift(function(n){try{return t(n,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function qo(t,e,n,r,o){return new xM(t,e,n,r,o)}var xM=(function(t){un(e,t);function e(n,r,o,i,s,a){var l=t.call(this,n)||this;return l.onFinalize=s,l.shouldUnsubscribe=a,l._next=r?function(c){try{r(c)}catch(d){n.error(d)}}:t.prototype._next,l._error=i?function(c){try{i(c)}catch(d){n.error(d)}finally{this.unsubscribe()}}:t.prototype._error,l._complete=o?function(){try{o()}catch(c){n.error(c)}finally{this.unsubscribe()}}:t.prototype._complete,l}return e.prototype.unsubscribe=function(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var r=this.closed;t.prototype.unsubscribe.call(this),!r&&((n=this.onFinalize)===null||n===void 0||n.call(this))}},e})(as);var Hb=fl(function(t){return function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"}});var Tt=(function(t){un(e,t);function e(){var n=t.call(this)||this;return n.closed=!1,n.currentObservers=null,n.observers=[],n.isStopped=!1,n.hasError=!1,n.thrownError=null,n}return e.prototype.lift=function(n){var r=new $b(this,this);return r.operator=n,r},e.prototype._throwIfClosed=function(){if(this.closed)throw new Hb},e.prototype.next=function(n){var r=this;zo(function(){var o,i;if(r._throwIfClosed(),!r.isStopped){r.currentObservers||(r.currentObservers=Array.from(r.observers));try{for(var s=Fn(r.currentObservers),a=s.next();!a.done;a=s.next()){var l=a.value;l.next(n)}}catch(c){o={error:c}}finally{try{a&&!a.done&&(i=s.return)&&i.call(s)}finally{if(o)throw o.error}}}})},e.prototype.error=function(n){var r=this;zo(function(){if(r._throwIfClosed(),!r.isStopped){r.hasError=r.isStopped=!0,r.thrownError=n;for(var o=r.observers;o.length;)o.shift().error(n)}})},e.prototype.complete=function(){var n=this;zo(function(){if(n._throwIfClosed(),!n.isStopped){n.isStopped=!0;for(var r=n.observers;r.length;)r.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:function(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0},enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(n){return this._throwIfClosed(),t.prototype._trySubscribe.call(this,n)},e.prototype._subscribe=function(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)},e.prototype._innerSubscribe=function(n){var r=this,o=this,i=o.hasError,s=o.isStopped,a=o.observers;return i||s?up:(this.currentObservers=null,a.push(n),new ht(function(){r.currentObservers=null,ss(a,n)}))},e.prototype._checkFinalizedStatuses=function(n){var r=this,o=r.hasError,i=r.thrownError,s=r.isStopped;o?n.error(i):s&&n.complete()},e.prototype.asObservable=function(){var n=new Le;return n.source=this,n},e.create=function(n,r){return new $b(n,r)},e})(Le);var $b=(function(t){un(e,t);function e(n,r){var o=t.call(this)||this;return o.destination=n,o.source=r,o}return e.prototype.next=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.next)===null||o===void 0||o.call(r,n)},e.prototype.error=function(n){var r,o;(o=(r=this.destination)===null||r===void 0?void 0:r.error)===null||o===void 0||o.call(r,n)},e.prototype.complete=function(){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||r===void 0||r.call(n)},e.prototype._subscribe=function(n){var r,o;return(o=(r=this.source)===null||r===void 0?void 0:r.subscribe(n))!==null&&o!==void 0?o:up},e})(Tt);var mp=(function(t){un(e,t);function e(n){var r=t.call(this)||this;return r._value=n,r}return Object.defineProperty(e.prototype,"value",{get:function(){return this.getValue()},enumerable:!1,configurable:!0}),e.prototype._subscribe=function(n){var r=t.prototype._subscribe.call(this,n);return!r.closed&&n.next(this._value),r},e.prototype.getValue=function(){var n=this,r=n.hasError,o=n.thrownError,i=n._value;if(r)throw o;return this._throwIfClosed(),i},e.prototype.next=function(n){t.prototype.next.call(this,this._value=n)},e})(Tt);function _M(t){return t[t.length-1]}function Ub(t){return _e(_M(t))?t.pop():void 0}var yl=(function(t){return t&&typeof t.length=="number"&&typeof t!="function"});function Cl(t){return _e(t?.then)}function xl(t){return _e(t[Go])}function _l(t){return Symbol.asyncIterator&&_e(t?.[Symbol.asyncIterator])}function wl(t){return new TypeError("You provided "+(t!==null&&typeof t=="object"?"an invalid object":"'"+t+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function wM(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Dl=wM();function El(t){return _e(t?.[Dl])}function Sl(t){return Tb(this,arguments,function(){var n,r,o,i;return pl(this,function(s){switch(s.label){case 0:n=t.getReader(),s.label=1;case 1:s.trys.push([1,,9,10]),s.label=2;case 2:return[4,Jr(n.read())];case 3:return r=s.sent(),o=r.value,i=r.done,i?[4,Jr(void 0)]:[3,5];case 4:return[2,s.sent()];case 5:return[4,Jr(o)];case 6:return[4,s.sent()];case 7:return s.sent(),[3,2];case 8:return[3,10];case 9:return n.releaseLock(),[7];case 10:return[2]}})})}function Ml(t){return _e(t?.getReader)}function fr(t){if(t instanceof Le)return t;if(t!=null){if(xl(t))return DM(t);if(yl(t))return EM(t);if(Cl(t))return SM(t);if(_l(t))return zb(t);if(El(t))return MM(t);if(Ml(t))return IM(t)}throw wl(t)}function DM(t){return new Le(function(e){var n=t[Go]();if(_e(n.subscribe))return n.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function EM(t){return new Le(function(e){for(var n=0;n<t.length&&!e.closed;n++)e.next(t[n]);e.complete()})}function SM(t){return new Le(function(e){t.then(function(n){e.closed||(e.next(n),e.complete())},function(n){return e.error(n)}).then(null,ml)})}function MM(t){return new Le(function(e){var n,r;try{for(var o=Fn(t),i=o.next();!i.done;i=o.next()){var s=i.value;if(e.next(s),e.closed)return}}catch(a){n={error:a}}finally{try{i&&!i.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}e.complete()})}function zb(t){return new Le(function(e){kM(t,e).catch(function(n){return e.error(n)})})}function IM(t){return zb(Sl(t))}function kM(t,e){var n,r,o,i;return Nb(this,void 0,void 0,function(){var s,a;return pl(this,function(l){switch(l.label){case 0:l.trys.push([0,5,6,11]),n=Ab(t),l.label=1;case 1:return[4,n.next()];case 2:if(r=l.sent(),!!r.done)return[3,4];if(s=r.value,e.next(s),e.closed)return[2];l.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return a=l.sent(),o={error:a},[3,11];case 6:return l.trys.push([6,,9,10]),r&&!r.done&&(i=n.return)?[4,i.call(n)]:[3,8];case 7:l.sent(),l.label=8;case 8:return[3,10];case 9:if(o)throw o.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function pn(t,e,n,r,o){r===void 0&&(r=0),o===void 0&&(o=!1);var i=e.schedule(function(){n(),o?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(i),!o)return i}function Il(t,e){return e===void 0&&(e=0),Wo(function(n,r){n.subscribe(qo(r,function(o){return pn(r,t,function(){return r.next(o)},e)},function(){return pn(r,t,function(){return r.complete()},e)},function(o){return pn(r,t,function(){return r.error(o)},e)}))})}function kl(t,e){return e===void 0&&(e=0),Wo(function(n,r){r.add(t.schedule(function(){return n.subscribe(r)},e))})}function Gb(t,e){return fr(t).pipe(kl(e),Il(e))}function Wb(t,e){return fr(t).pipe(kl(e),Il(e))}function qb(t,e){return new Le(function(n){var r=0;return e.schedule(function(){r===t.length?n.complete():(n.next(t[r++]),n.closed||this.schedule())})})}function Yb(t,e){return new Le(function(n){var r;return pn(n,e,function(){r=t[Dl](),pn(n,e,function(){var o,i,s;try{o=r.next(),i=o.value,s=o.done}catch(a){n.error(a);return}s?n.complete():n.next(i)},0,!0)}),function(){return _e(r?.return)&&r.return()}})}function Nl(t,e){if(!t)throw new Error("Iterable cannot be null");return new Le(function(n){pn(n,e,function(){var r=t[Symbol.asyncIterator]();pn(n,e,function(){r.next().then(function(o){o.done?n.complete():n.next(o.value)})},0,!0)})})}function Zb(t,e){return Nl(Sl(t),e)}function Kb(t,e){if(t!=null){if(xl(t))return Gb(t,e);if(yl(t))return qb(t,e);if(Cl(t))return Wb(t,e);if(_l(t))return Nl(t,e);if(El(t))return Yb(t,e);if(Ml(t))return Zb(t,e)}throw wl(t)}function vp(t,e){return e?Kb(t,e):fr(t)}function eo(t,e){return Wo(function(n,r){var o=0;n.subscribe(qo(r,function(i){r.next(t.call(e,i,o++))}))})}var NM=Array.isArray;function TM(t,e){return NM(e)?t.apply(void 0,pr([],ur(e))):t(e)}function Qb(t){return eo(function(e){return TM(t,e)})}var AM=Array.isArray,OM=Object.getPrototypeOf,PM=Object.prototype,RM=Object.keys;function Jb(t){if(t.length===1){var e=t[0];if(AM(e))return{args:e,keys:null};if(FM(e)){var n=RM(e);return{args:n.map(function(r){return e[r]}),keys:n}}}return{args:t,keys:null}}function FM(t){return t&&typeof t=="object"&&OM(t)===PM}function Xb(t,e){return t.reduce(function(n,r,o){return n[r]=e[o],n},{})}function bp(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];var n=Ub(t),r=Jb(t),o=r.args,i=r.keys,s=new Le(function(a){var l=o.length;if(!l){a.complete();return}for(var c=new Array(l),d=l,u=l,f=function(y){var w=!1;fr(o[y]).subscribe(qo(a,function(A){w||(w=!0,u--),c[y]=A},function(){return d--},void 0,function(){(!d||!w)&&(u||a.next(i?Xb(i,c):c),a.complete())}))},h=0;h<l;h++)f(h)});return n?s.pipe(Qb(n)):s}var no=class{full;major;minor;patch;constructor(e){this.full=e;let n=e.split(".");this.major=n[0],this.minor=n[1],this.patch=n.slice(2).join(".")}},Al=new no("22.3.0"),Rp=(()=>{let t=Al.full;return`https://${t.includes("-next")||t.includes("-rc")||t==="0.0.0-PLACEHOLDER"?"next":`v${Al.major}`}.angular.dev`})(),Fp=`${Rp}/errors`,Lp="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",V=class extends Error{code;constructor(e,n){super(wt(e,n)),this.code=e}};function LM(t){return`NG0${Math.abs(t)}`}function wt(t,e){return`${LM(t)}${e?": "+e:""}`}function ce(t){for(let e in t)if(t[e]===ce)return e;throw Error("")}function iy(t,e){for(let n in e)Object.hasOwn(e,n)&&!Object.hasOwn(t,n)&&(t[n]=e[n])}function vs(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(vs).join(", ")}]`;if(t==null)return""+t;let e=t.overriddenName||t.name;if(e)return`${e}`;let n=t.toString();if(n==null)return""+n;let r=n.indexOf(`
`);return r>=0?n.slice(0,r):n}function Rl(t,e){return t?e?`${t} ${e}`:t:e||""}var VM=ce({__forward_ref__:ce});function be(t){return t.__forward_ref__=be,t}function fe(t){return Fl(t)?t():t}function Fl(t){return typeof t=="function"&&Object.hasOwn(t,VM)&&t.__forward_ref__===be}function sy(t,e,n){t!=e&&ao(n,t,e,"==")}function Vp(t,e){t==null&&ao(e,t,null,"!=")}function ao(t,e,n,r){throw new Error(`ASSERTION ERROR: ${t}`+(r==null?"":` [Expected=> ${n} ${r} ${e} <=Actual]`))}function W(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function Ht(t){return{providers:t.providers||[],imports:t.imports||[]}}function Ll(t){return jM(t,vr)}function jM(t,e){return Object.hasOwn(t,e)&&t[e]||null}function BM(t){let e=t?.[vr]??null;return e||null}function ds(t){return t&&Object.hasOwn(t,us)?t[us]:null}var vr=ce({\u0275prov:ce}),us=ce({\u0275inj:ce}),R=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,n){this._desc=e,this.\u0275prov=void 0,typeof n=="number"?this.__NG_ELEMENT_ID__=n:n!==void 0&&(this.\u0275prov=W({token:this,providedIn:n.providedIn||"root",factory:n.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function jp(t){return t&&!!t.\u0275providers}var gn=ce({\u0275cmp:ce}),br=ce({\u0275dir:ce}),bs=ce({\u0275pipe:ce}),Vl=ce({\u0275mod:ce}),jt=ce({\u0275fac:ce}),lo=ce({__NG_ELEMENT_ID__:ce}),ey=ce({__NG_ENV_ID__:ce});function ys(t){return Bl(t,"@NgModule"),t[Vl]||null}function jl(t){let e=ys(t);if(!e)throw new V(915,!1);return e}function We(t){return Bl(t,"@Component"),t[gn]||null}function Kt(t){return Bl(t,"@Directive"),t[br]||null}function Bn(t){return Bl(t,"@Pipe"),t[bs]||null}function Bl(t,e){if(t==null)throw new V(-919,!1)}function Qo(t){let e=We(t)||Kt(t)||Bn(t);return e!==null&&e.standalone}function ne(t){return typeof t=="string"?t:t==null?"":String(t)}function Bp(t){return typeof t=="function"?t.name||t.toString():typeof t=="object"&&t!=null&&typeof t.type=="function"?t.type.name||t.type.toString():ne(t)}var ay=ce({ngErrorCode:ce}),HM=ce({ngErrorMessage:ce}),$M=ce({ngTokenPath:ce});function Hp(t,e){return ly("",-200,e)}function Hl(t,e){throw new V(-201,!1)}function ly(t,e,n){let r=new V(e,t);return r[ay]=e,r[HM]=t,n&&(r[$M]=n),r}function UM(t){return t[ay]}var Cp;function cy(){return Cp}function gt(t){let e=Cp;return Cp=t,e}function $p(t,e,n){let r=Ll(t);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(n&8)return null;if(e!==void 0)return e;Hl(t,"")}var Ve=globalThis;var zM={},to=zM,xp="__NG_DI_FLAG__",_p=class{injector;constructor(e){this.injector=e}retrieve(e,n){let r=ro(n)||0;try{return this.injector.get(e,r&8?null:to,r)}catch(o){if($o(o))return o;throw o}}};function GM(t,e=0){let n=ul();if(n===void 0)throw new V(-203,!1);if(n===null)return $p(t,void 0,e);{let r=WM(e),o=n.retrieve(t,r);if($o(o)){if(r.optional)return null;throw o}return o}}function Q(t,e=0){return(cy()||GM)(fe(t),e)}function $l(t){throw new V(202,!1)}function D(t,e){return Q(t,ro(e))}function ro(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function WM(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function wp(t){let e=[];for(let n=0;n<t.length;n++){let r=fe(t[n]);if(Array.isArray(r)){if(r.length===0)throw new V(900,!1);let o,i=0;for(let s=0;s<r.length;s++){let a=r[s],l=qM(a);typeof l=="number"?l===-1?o=a.token:i|=l:o=a}e.push(Q(o,i))}else e.push(Q(r))}return e}function Jo(t,e){return t[xp]=e,t.prototype[xp]=e,t}function qM(t){return t[xp]}function gr(t,e){let n=Object.hasOwn(t,jt);return n?t[jt]:null}function dy(t,e,n){if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++){let o=t[r],i=e[r];if(n&&(o=n(o),i=n(i)),i!==o)return!1}return!0}function Qt(t){return t.flat(Number.POSITIVE_INFINITY)}function Cs(t,e){t.forEach(n=>Array.isArray(n)?Cs(n,e):e(n))}function Up(t,e,n){e>=t.length?t.push(n):t.splice(e,0,n)}function xs(t,e){return e>=t.length-1?t.pop():t.splice(e,1)[0]}function _s(t,e){let n=[];for(let r=0;r<t;r++)n.push(e);return n}function zp(t,e,n){let r=t.length-n;for(;e<r;)t[e]=t[e+n],e++;for(;n--;)t.pop()}function Gp(t,e,n,r){let o=t.length;if(o==e)t.push(n,r);else if(o===1)t.push(r,t[0]),t[0]=n;else{for(o--,t.push(t[o-1],t[o]);o>e;){let i=o-2;t[o]=t[i],o--}t[e]=n,t[e+1]=r}}function ws(t,e,n){let r=Xo(t,e);return r>=0?t[r|1]=n:(r=~r,Gp(t,r,e,n)),r}function Ul(t,e){let n=Xo(t,e);if(n>=0)return t[n|1]}function Xo(t,e){return YM(t,e,1)}function YM(t,e,n){let r=0,o=t.length>>n;for(;o!==r;){let i=r+(o-r>>1),s=t[i<<n];if(e===s)return i<<n;s>e?o=i:r=i+1}return~(o<<n)}var Hn={},he=[],yr=new R(""),Wp=new R("",-1),zl=new R(""),Vn=class{get(e,n=to){if(n===to){let o=ly("",-201);throw o.name="\u0275NotFound",o}return n}};function uy(...t){return{\u0275providers:Gl(!0,t),\u0275fromNgModule:!0}}function Gl(t,...e){let n=[],r=new Set,o,i=s=>{n.push(s)};return Cs(e,s=>{let a=s;ps(a,i,[],r)&&(o||=[],o.push(a))}),o!==void 0&&py(o,i),n}function py(t,e){for(let n=0;n<t.length;n++){let{ngModule:r,providers:o}=t[n];qp(o,i=>{e(i,r)})}}function ps(t,e,n,r){if(t=fe(t),!t)return!1;let o=null,i=ds(t),s=!i&&We(t);if(!i&&!s){let l=t.ngModule;if(i=ds(l),i)o=l;else return!1}else{if(s&&!s.standalone)return!1;o=t}let a=r.has(o);if(s){if(a)return!1;if(r.add(o),s.dependencies){let l=typeof s.dependencies=="function"?s.dependencies():s.dependencies;for(let c of l)ps(c,e,n,r)}}else if(i){if(i.imports!=null&&!a){r.add(o);let c;Cs(i.imports,d=>{ps(d,e,n,r)&&(c||=[],c.push(d))}),c!==void 0&&py(c,e)}if(!a){let c=gr(o)||(()=>new o);e({provide:o,useFactory:c,deps:he},o),e({provide:zl,useValue:o,multi:!0},o),e({provide:yr,useValue:()=>Q(o),multi:!0},o)}let l=i.providers;if(l!=null&&!a){let c=t;qp(l,d=>{e(d,c)})}}else return!1;return o!==t&&t.providers!==void 0}function qp(t,e){for(let n of t)jp(n)&&(n=n.\u0275providers),Array.isArray(n)?qp(n,e):e(n)}var ZM=ce({provide:String,useValue:ce});function fy(t){return t!==null&&typeof t=="object"&&ZM in t}function KM(t){return!!(t&&t.useExisting)}function QM(t){return!!(t&&t.useFactory)}function oo(t){return typeof t=="function"}function hy(t){return!!t.useClass}var Ds=new R(""),Tl={},ty={},yp;function Es(){return yp===void 0&&(yp=new Vn),yp}var xt=class{},Zt=class extends xt{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,n,r,o){super(),this.parent=n,this.source=r,this.scopes=o,Ep(e,s=>this.processProvider(s)),this.records.set(Wp,Yo(void 0,this)),o.has("environment")&&this.records.set(xt,Yo(void 0,this));let i=this.records.get(Ds);i!=null&&typeof i.value=="string"&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(zl,he,{self:!0}))}retrieve(e,n){let r=ro(n)||0;try{return this.get(e,to,r)}catch(o){if($o(o))return o;throw o}}destroy(){ls(this),this._destroyed=!0;let e=H(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let n=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of n)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),H(e)}}onDestroy(e){return ls(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){ls(this);let n=dn(this),r=gt(void 0),o;try{return e()}finally{dn(n),gt(r)}}get(e,n=to,r){if(ls(this),Object.hasOwn(e,ey))return e[ey](this);let o=ro(r),i,s=dn(this),a=gt(void 0);try{if(!(o&4)){let c=this.records.get(e);if(c===void 0){let d=nI(e)&&Ll(e);d&&this.injectableDefInScope(d)?c=Yo(Dp(e),Tl):c=null,this.records.set(e,c)}if(c!=null)return this.hydrate(e,c,o)}let l=o&2?Es():this.parent;return n=o&8&&n===to?null:n,l.get(e,n)}catch(l){let c=UM(l);throw c===-200||c===-201?new V(c,null):l}finally{gt(a),dn(s)}}resolveInjectorInitializers(){let e=H(null),n=dn(this),r=gt(void 0),o;try{let i=this.get(yr,he,{self:!0});for(let s of i)s()}finally{dn(n),gt(r),H(e)}}toString(){return"R3Injector[...]"}processProvider(e){e=fe(e);let n=oo(e)?e:fe(e&&e.provide),r=XM(e);if(!oo(e)&&e.multi===!0){let o=this.records.get(n);o||(o=Yo(void 0,Tl,!0),o.factory=()=>wp(o.multi),this.records.set(n,o)),n=e,o.multi.push(e)}this.records.set(n,r)}hydrate(e,n,r){let o=H(null);try{if(n.value===ty)throw Hp("");return n.value===Tl&&(n.value=ty,n.value=n.factory(void 0,r)),typeof n.value=="object"&&n.value&&tI(n.value)&&this._ngOnDestroyHooks.add(n.value),n.value}finally{H(o)}}injectableDefInScope(e){if(!e.providedIn)return!1;let n=fe(e.providedIn);return typeof n=="string"?n==="any"||this.scopes.has(n):this.injectorDefTypes.has(n)}removeOnDestroy(e){let n=this._onDestroyHooks.indexOf(e);n!==-1&&this._onDestroyHooks.splice(n,1)}};function Dp(t){let e=Ll(t),n=e!==null?e.factory:gr(t);if(n!==null)return n;if(t instanceof R)throw new V(-204,!1);if(t instanceof Function)return JM(t);throw new V(-204,!1)}function JM(t){if(t.length>0)throw new V(-204,!1);let n=BM(t);return n!==null?()=>n.factory(t):()=>new t}function XM(t){if(fy(t))return Yo(void 0,t.useValue);{let e=Yp(t);return Yo(e,Tl)}}function Yp(t,e,n){let r;if(oo(t)){let o=fe(t);return gr(o)||Dp(o)}else if(fy(t))r=()=>fe(t.useValue);else if(QM(t))r=()=>t.useFactory(...wp(t.deps||[]));else if(KM(t))r=(o,i)=>Q(fe(t.useExisting),i!==void 0&&i&8?8:void 0);else{let o=fe(t&&(t.useClass||t.provide));if(eI(t))r=()=>new o(...wp(t.deps));else return gr(o)||Dp(o)}return r}function ls(t){if(t.destroyed)throw new V(-205,!1)}function Yo(t,e,n=!1){return{factory:t,value:e,multi:n?[]:void 0}}function eI(t){return!!t.deps}function tI(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function nI(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function Ep(t,e){for(let n of t)Array.isArray(n)?Ep(n,e):n&&jp(n)?Ep(n.\u0275providers,e):e(n)}function Wl(t,e){let n;t instanceof Zt?(ls(t),n=t):n=new _p(t);let r,o=dn(n),i=gt(void 0);try{return e()}finally{dn(o),gt(i)}}function Zp(){return cy()!==void 0||ul()!=null}var tt=0,N=1,Z=2,Me=3,at=4,Pe=5,Cr=6,ei=7,ye=8,se=9,Dt=10,ee=11,xr=12,Ss=13,_r=14,je=15,wr=16,co=17,mn=18,At=19,Kp=20,Ln=21,ql=22,jn=23,Et=24,uo=25,Ot=26,ti=27,$=28,Qp=1,$n=6,po=7,Ms=8,fo=9,de=10;function Ke(t){return Array.isArray(t)&&typeof t[Qp]=="object"}function qe(t){return Array.isArray(t)&&t[Qp]===!0}function Jp(t){return(t.flags&4)!==0}function vn(t){return t.componentOffset>-1}function ni(t){return(t.flags&1)===1}function Jt(t){return!!t.template}function Dr(t){return(t[Z]&512)!==0}function Pt(t){return(t[Z]&256)===256}function gy(t,e){rI(t,e[N])}function rI(t,e){Xp(t);let n=e.data;for(let r=$;r<n.length;r++)if(n[r]===t)return;ao("This TNode does not belong to this TView.")}function Xp(t){Vp(t,"TNode must be defined"),t&&typeof t=="object"&&Object.hasOwn(t,"directiveStylingLast")||ao("Not of type TNode, got: "+t)}function my(t){Vp(t,"LView must be defined"),sy(Ke(t),!0,"Expecting LView")}var le;(function(t){t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING"})(le||(le={}));var cs,mr="svg",Is="math",Sp="",ny="*",Mp=()=>Object.create(null);function oI(){return cs||(cs=Mp(),hr(le.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),hr(le.STYLE,void 0,[["*",["style"]]]),hr(le.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),hr(le.URL,Is,[["*",["href","xlink:href"]]]),hr(le.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),hr(le.URL,mr,[["a",["href","xlink:href"]]]),hr(le.ATTRIBUTE_NO_BINDING,mr,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),hr(le.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),cs)}function hr(t,e,n){let r=e??Sp;for(let[o,i]of n){let s=o.toLowerCase();for(let a of i){let l=a.toLowerCase(),c=cs[l]??=Mp(),d=c[r]??=Mp();d[s]=t}}}function ks(t,e,n){let r=oI(),o=e.replace(/^:+/,"").toLowerCase(),i=r[o];if(!i)return le.NONE;let s=t.toLowerCase(),a;if(n){let l=i[n];l&&(a=l[s]??l[ny])}if(a===void 0){let l=i[Sp];l&&(a=l[s]??l[ny])}if(a===void 0&&(!n||n===Sp)){let l=i[mr];l&&(a=l[s])}return a??le.NONE}function Re(t){for(;Array.isArray(t);)t=t[tt];return t}function ef(t){for(;Array.isArray(t);){if(typeof t[Qp]=="object")return t;t=t[tt]}return null}function ho(t,e){return Re(e[t])}function Be(t,e){return Re(e[t.index])}function go(t,e){return t.data[e]}function Er(t,e){return t[e]}function Ns(t,e,n,r){n>=t.data.length&&(t.data[n]=null,t.blueprint[n]=null),e[n]=r}function mt(t,e){let n=e[t];return Ke(n)?n:n[tt]}function vy(t){return(t[Z]&4)===4}function Yl(t){return(t[Z]&128)===128}function by(t){return qe(t[Me])}function Qe(t,e){return e==null?null:t[e]}function tf(t){t[co]=0}function mo(t){t[Z]&1024||(t[Z]|=1024,Yl(t)&&vo(t))}function nf(t,e){for(;t>0;)e=e[_r],t--;return e}function Ts(t){return!!(t[Z]&5120||t[Et]?.dirty)}function Zl(t){t[Dt].changeDetectionScheduler?.notify(8),t[Z]&64&&(t[Z]|=1024),Ts(t)&&vo(t)}function vo(t){t[Dt].changeDetectionScheduler?.notify(0);let e=fn(t);for(;e!==null&&!(e[Z]&4096||(e[Z]|=4096,!Yl(e)));)e=fn(e)}function ri(t,e){if(Pt(t))throw new V(911,!1);t[Ln]===null&&(t[Ln]=[]),t[Ln].push(e)}function Kl(t,e){if(t[Ln]===null)return;let n=t[Ln].indexOf(e);n!==-1&&t[Ln].splice(n,1)}function fn(t){let e=t[Me];return qe(e)?e[Me]:e}function rf(t){return t[ei]??=[]}function of(t){return t.cleanup??=[]}function yy(t,e,n,r){let o=rf(e);o.push(n),t.firstCreatePass&&of(t).push(r,o.length-1)}var te={lFrame:Sy(null),bindingsEnabled:!0,skipHydrationRootTNode:null},Ip;(function(t){t[t.Off=0]="Off",t[t.Exhaustive=1]="Exhaustive",t[t.OnlyDirtyViews=2]="OnlyDirtyViews"})(Ip||(Ip={}));var kp=!1;function Cy(){return te.lFrame.elementDepthCount}function xy(){te.lFrame.elementDepthCount++}function sf(){te.lFrame.elementDepthCount--}function Ql(){return te.bindingsEnabled}function af(){return te.skipHydrationRootTNode!==null}function lf(t){return te.skipHydrationRootTNode===t}function cf(){te.bindingsEnabled=!0}function df(){te.bindingsEnabled=!1}function uf(){te.skipHydrationRootTNode=null}function C(){return te.lFrame.lView}function J(){return te.lFrame.tView}function E(t){return te.lFrame.contextLView=t,t[ye]}function S(t){return te.lFrame.contextLView=null,t}function X(){let t=pf();for(;t!==null&&t.type===64;)t=t.parent;return t}function pf(){return te.lFrame.currentTNode}function oi(){let t=te.lFrame,e=t.currentTNode;return t.isParent?e:e.parent}function Xt(t,e){let n=te.lFrame;n.currentTNode=t,n.isParent=e}function ff(){return te.lFrame.isParent}function Jl(){te.lFrame.isParent=!1}function hf(){return te.lFrame.contextLView}function gf(){return kp}function fs(t){let e=kp;return kp=t,e}function lt(){let t=te.lFrame,e=t.bindingRootIndex;return e===-1&&(e=t.bindingRootIndex=t.tView.bindingStartIndex),e}function bn(){return te.lFrame.bindingIndex}function mf(t){return te.lFrame.bindingIndex=t}function dt(){return te.lFrame.bindingIndex++}function yn(t){let e=te.lFrame,n=e.bindingIndex;return e.bindingIndex=e.bindingIndex+t,n}function _y(){return te.lFrame.inI18n}function vf(t){te.lFrame.inI18n=t}function wy(t,e){let n=te.lFrame;n.bindingIndex=n.bindingRootIndex=t,Xl(e)}function Dy(){return te.lFrame.currentDirectiveIndex}function Xl(t){te.lFrame.currentDirectiveIndex=t}function ec(t){let e=te.lFrame.currentDirectiveIndex;return e===-1?null:t[e]}function tc(){return te.lFrame.currentQueryIndex}function As(t){te.lFrame.currentQueryIndex=t}function iI(t){let e=t[N];return e.type===2?e.declTNode:e.type===1?t[Pe]:null}function bf(t,e,n){if(n&4){let o=e,i=t;for(;o=o.parent,o===null&&!(n&1);)if(o=iI(i),o===null||(i=i[_r],o.type&10))break;if(o===null)return!1;e=o,t=i}let r=te.lFrame=Ey();return r.currentTNode=e,r.lView=t,!0}function nc(t){let e=Ey(),n=t[N];te.lFrame=e,e.currentTNode=n.firstChild,e.lView=t,e.tView=n,e.contextLView=t,e.bindingIndex=n.bindingStartIndex,e.inI18n=!1}function Ey(){let t=te.lFrame,e=t===null?null:t.child;return e===null?Sy(t):e}function Sy(t){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=e),e}function My(){let t=te.lFrame;return te.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var yf=My;function rc(){let t=My();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function Iy(t){return(te.lFrame.contextLView=nf(t,te.lFrame.contextLView))[ye]}function He(){return te.lFrame.selectedIndex}function Cn(t){te.lFrame.selectedIndex=t}function Rt(){let t=te.lFrame;return go(t.tView,t.selectedIndex)}function $t(){te.lFrame.currentNamespace=mr}function Cf(){te.lFrame.currentNamespace=Is}function Un(){sI()}function sI(){te.lFrame.currentNamespace=null}function xf(){return te.lFrame.currentNamespace}var ky=!0;function Os(){return ky}function ii(t){ky=t}function Ps(){let t,e;return{promise:new Promise((r,o)=>{t=r,e=o}),resolve:t,reject:e}}function Np(t,e=null,n=null,r){let o=_f(t,e,n,r);return o.resolveInjectorInitializers(),o}function _f(t,e=null,n=null,r,o=new Set){let i=[n||he,uy(t)],s;return new Zt(i,e||Es(),s||null,o)}var aI=new Set;function Ny(){return aI}var Oe=class t{static THROW_IF_NOT_FOUND=to;static NULL=new Vn;static create(e,n){if(Array.isArray(e))return Np({name:""},n,e,"");{let r=e.name??"";return Np({name:r},e.parent,e.providers,r)}}static \u0275prov=W({token:t,providedIn:"any",factory:()=>Q(Wp)});static __NG_ELEMENT_ID__=-1},Ie=new R(""),Ee=class{static __NG_ELEMENT_ID__=lI;static __NG_ENV_ID__=e=>e},Ol=class extends Ee{_lView;constructor(e){super(),this._lView=e}get destroyed(){return Pt(this._lView)}onDestroy(e){let n=this._lView;return ri(n,e),()=>Kl(n,e)}};function lI(){return new Ol(C())}var Ty=!1,Ay=new R(""),Bt=class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new mp(!1);debugTaskTracker=D(Ay,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new Le(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})},Tp=class extends Tt{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,Zp()&&(this.destroyRef=D(Ee,{optional:!0})??void 0,this.pendingTasks=D(Bt,{optional:!0})??void 0)}emit(e){let n=H(null);try{super.next(e)}finally{H(n)}}subscribe(e,n,r){let o=e,i=n||(()=>null),s=r;if(e&&typeof e=="object"){let l=e;o=l.next?.bind(l),i=l.error?.bind(l),s=l.complete?.bind(l)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:o,error:i,complete:s});return e instanceof ht&&e.add(a),a}wrapInTimeout(e){return n=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{e(n)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},et=Tp;function Pl(...t){}function wf(t){let e,n;function r(){t=Pl;try{n!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(n),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{t(),r()}),typeof requestAnimationFrame=="function"&&(n=requestAnimationFrame(()=>{t(),r()})),()=>r()}function Oy(t){return queueMicrotask(()=>t()),()=>{t=Pl}}var Py="isAngularZone",we=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new et(!1);onMicrotaskEmpty=new et(!1);onStable=new et(!1);onError=new et(!1);constructor(e){let{enableLongStackTrace:n=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=Ty}=e;if(typeof Zone>"u")throw new V(908,!1);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),n&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!o&&r,s.shouldCoalesceRunChangeDetection=o,s.callbackScheduled=!1,s.scheduleInRootZone=i,uI(s)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Py)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new V(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new V(909,!1)}run(e,n,r){return this._inner.run(e,n,r)}runTask(e,n,r,o){let i=this._inner,s=i.scheduleEventTask("NgZoneEvent: "+o,e,cI,Pl,Pl);try{return i.runTask(s,n,r)}finally{i.cancelTask(s)}}runGuarded(e,n,r){return this._inner.runGuarded(e,n,r)}runOutsideAngular(e){return this._outer.run(e)}},cI={};function Df(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function dI(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function e(){wf(()=>{t.callbackScheduled=!1,Ap(t),t.isCheckStableRunning=!0,Df(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{e()}):t._outer.run(()=>{e()}),Ap(t)}function uI(t){let e=()=>{dI(t)};t._inner=t._inner.fork({name:"angular",properties:{[Py]:!0},onInvokeTask:(n,r,o,i,s,a)=>{if(pI(a))return n.invokeTask(o,i,s,a);try{return ry(t),n.invokeTask(o,i,s,a)}finally{(t.shouldCoalesceEventChangeDetection&&i.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&e(),oy(t)}},onInvoke:(n,r,o,i,s,a,l)=>{try{return ry(t),n.invoke(o,i,s,a,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!fI(a)&&e(),oy(t)}},onHasTask:(n,r,o,i)=>{n.hasTask(o,i),r===o&&(i.change=="microTask"?(t._hasPendingMicrotasks=i.microTask,Ap(t),Df(t)):i.change=="macroTask"&&(t.hasPendingMacrotasks=i.macroTask))},onHandleError:(n,r,o,i)=>(n.handleError(o,i),t.runOutsideAngular(()=>t.onError.emit(i)),!1)})}function Ap(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function ry(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function oy(t){t._nesting--,Df(t)}var hs=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new et;onMicrotaskEmpty=new et;onStable=new et;onError=new et;run(e,n,r){return e.apply(n,r)}runGuarded(e,n,r){return e.apply(n,r)}runOutsideAngular(e){return e()}runTask(e,n,r,o){return e.apply(n,r)}};function pI(t){return Ry(t,"__ignore_ng_zone__")}function fI(t){return Ry(t,"__scheduler_tick__")}function Ry(t,e){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[e]===!0}var _t=class{_console=console;handleError(e){this._console.error("ERROR",e)}};function Ef(t){return Fy(t)?t:new Op(t)}function Fy(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Op=class extends Error{constructor(e){super(String(e),{cause:e}),this.name="ErrorBoundaryWrappedError"}},xn=new R("",{factory:()=>{let t=D(we),e=D(xt),n;return r=>{t.runOutsideAngular(()=>{e.destroyed&&!n?setTimeout(()=>{throw r}):(n??=e.get(_t),n.handleError(r))})}}}),Sf={provide:yr,useValue:()=>{let t=D(_t,{optional:!0})},multi:!0},e4=new R("",{factory:()=>{if(typeof ngServerMode<"u"&&ngServerMode)return;let t=D(Ie).defaultView;if(!t)return;let e=D(xn),n=i=>{e(i.reason),i.preventDefault()},r=i=>{i.error?e(i.error):e(new Error(i.message,{cause:i})),i.preventDefault()},o=()=>{t.addEventListener("unhandledrejection",n),t.addEventListener("error",r)};typeof Zone<"u"?Zone.root.run(o):o(),D(Ee).onDestroy(()=>{t.removeEventListener("error",r),t.removeEventListener("unhandledrejection",n)})}});function O(t,e){let[n,r,o]=op(t,e?.equal),i=n,s=i[Ae];return i.set=r,i.update=o,i.asReadonly=Rs.bind(i),i}function Rs(){let t=this[Ae];if(t.readonlyFn===void 0){let e=()=>this();e[Ae]=t,t.readonlyFn=e}return t.readonlyFn}var bo=new R("",{factory:()=>hI}),hI="ng",gI=new R("",{factory:()=>!1}),Mf={provide:yr,multi:!0,useValue:()=>{let t=D(bo);if(!/^[a-zA-Z0-9\-_]+$/.test(t))throw new V(211,`APP_ID value "${t}" is not alphanumeric. The APP_ID must be a string of alphanumeric characters. (a-zA-Z0-9), hyphens (-) and underscores (_) are allowed.`)}},oc=new R(""),Fs=new R("",{providedIn:"platform",factory:()=>"unknown"}),mI=new R(""),ic=new R("",{factory:()=>D(Ie).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null}),If={breakpoints:[16,32,48,64,96,128,256,384,640,750,828,1080,1200,1920,2048,3840],placeholderResolution:30,disableImageSizeWarning:!1,disableImageLazyLoadWarning:!1},sc=new R("",{factory:()=>If});function gs(){return Object.create(null)}var io=class t{static \u0275prov=W({token:t,providedIn:"root",factory:()=>{let e=new t;return(typeof ngServerMode>"u"||!ngServerMode)&&(e.store=Ly(D(Ie),D(bo))),e}});store=gs();onSerializeCallbacks=gs();get(e,n){if(!Object.hasOwn(this.store,e))return n;let r=this.store[e];return r!==void 0?r:n}set(e,n){this.store[e]=n}remove(e){delete this.store[e]}hasKey(e){return Object.hasOwn(this.store,e)}get isEmpty(){return Object.keys(this.store).length===0}onSerialize(e,n){this.onSerializeCallbacks[e]=n}toJson(){for(let e in this.onSerializeCallbacks)if(Object.hasOwn(this.onSerializeCallbacks,e))try{this.store[e]=this.onSerializeCallbacks[e]()}catch(n){console.warn("Exception in onSerialize callback: ",n)}return JSON.stringify(this.store).replace(/</g,"\\u003C").replace(/\//g,"\\u002F")}};function Ly(t,e){let n=t.getElementById(e+"-state");if(n?.tagName==="SCRIPT"&&n.textContent)try{return Object.assign(gs(),JSON.parse(n.textContent))}catch(r){console.warn("Exception while restoring TransferState for app "+e,r)}return gs()}var so=class{view;node;constructor(e,n){this.view=e,this.node=n}static __NG_ELEMENT_ID__=vI};function vI(){return new so(C(),X())}var hn=class{},Ls=new R("",{factory:()=>!0}),bI=new R("",{factory:()=>!1}),kf=new R(""),Zo=class t{static \u0275prov=W({token:t,providedIn:"root",factory:()=>new Pp})},Pp=class{dirtyEffectCount=0;queues=new Map;add(e){this.enqueue(e),this.schedule(e)}schedule(e){e.dirty&&this.dirtyEffectCount++}remove(e){let n=e.zone,r=this.queues.get(n);r.has(e)&&(r.delete(e),e.dirty&&this.dirtyEffectCount--)}enqueue(e){let n=e.zone;this.queues.has(n)||this.queues.set(n,new Set);let r=this.queues.get(n);r.has(e)||r.add(e)}flush(){for(;this.dirtyEffectCount>0;){let e=!1;for(let[n,r]of this.queues)n===null?e||=this.flushQueue(r):e||=n.run(()=>this.flushQueue(r));e||(this.dirtyEffectCount=0)}}flushQueue(e){let n=!1;for(let r of e)r.dirty&&(this.dirtyEffectCount--,n=!0,r.run());return n}},ms=class{constructor(e){this[Ae]=e}destroy(){this[Ae].destroy()}};function Sr(t,e){let n=e?.injector??D(Oe),r=e?.manualCleanup!==!0?n.get(Ee):null,o,i=n.get(so,null,{optional:!0}),s=n.get(hn);return i!==null?(o=Nf(i.view,s,t),r instanceof Ol&&r._lView===i.view&&(r=null)):o=xI(t,n.get(Zo),s),o.injector=n,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new ms(o)}var Vy={...ip,cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=fs(!1);try{sp(this)}finally{fs(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=H(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],H(t)}}},yI={...Vy,consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(dr(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}},CI={...Vy,consumerMarkedDirty(){this.view[Z]|=4096,vo(this.view),this.notifier.notify(13)},destroy(){if(dr(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[jn]?.delete(this)}};function Nf(t,e,n){let r=Object.create(CI);return r.view=t,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=e,r.userFn=n,r.fn=jy(r,n),t[jn]??=new Set,t[jn].add(r),r.consumerMarkedDirty(r),r}function xI(t,e,n){let r=Object.create(yI);return r.userFn=t,r.fn=jy(r,t),r.scheduler=e,r.notifier=n,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function jy(t,e){return()=>{e(n=>(t.cleanupFns??=[]).push(n))}}function Vs(t){return typeof t=="function"&&t[Ae]!==void 0}function ac(t){return Vs(t)&&typeof t.set=="function"}var Ko=class t{internalPendingTasks=D(Bt);scheduler=D(hn);errorHandler=D(xn);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let n=this.add();try{e().catch(this.errorHandler).finally(n)}catch(r){this.errorHandler(r),n()}}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})};var By={JSACTION:"jsaction"};var Di=Symbol("InputSignalNode#UNSET"),hg={...is,transformFn:void 0,applyValueToInputSignal(t,e){Rn(t,e)}};function Kn(t){return{toString:t}.toString()}var ue;(function(t){t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd"})(ue||(ue={}));var Ic=class{previousValue;currentValue;firstChange;constructor(e,n,r){this.previousValue=e,this.currentValue=n,this.firstChange=r}isFirstChange(){return this.firstChange}};function tC(t,e,n,r){e!==null?e.applyValueToInputSignal(e,r):t[n]=r}var nC=null,zt=(()=>{nC=Hy;let t=()=>Hy;return t.ngInherit=!0,t})();function wI(){return nC}function Hy(t){return t.type.prototype.ngOnChanges&&(t.setInput=EI),DI}function DI(){let t=rC(this),e=t?.current;if(e){let n=t.previous;if(n===Hn)t.previous=e;else for(let r in e)n[r]=e[r];t.current=null,this.ngOnChanges(e)}}function EI(t,e,n,r,o){let i=this.declaredInputs[r],s=rC(t)||SI(t,{previous:Hn,current:null}),a=s.current||(s.current={}),l=s.previous,c=l[i];a[i]=new Ic(c&&c.currentValue,n,l===Hn),tC(t,e,o,n)}var eh="__ngSimpleChanges__";function rC(t){return Object.hasOwn(t,eh)&&t[eh]||null}function SI(t,e){return t[eh]=e}var $y=[];var ge=function(t,e=null,n){for(let r=0;r<$y.length;r++){let o=$y[r];o(t,e,n)}};function MI(t,e,n){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=e.type.prototype;if(r){let s=wI()(e);(n.preOrderHooks??=[]).push(t,s),(n.preOrderCheckHooks??=[]).push(t,s)}o&&(n.preOrderHooks??=[]).push(0-t,o),i&&((n.preOrderHooks??=[]).push(t,i),(n.preOrderCheckHooks??=[]).push(t,i))}function oC(t,e){for(let n=e.directiveStart,r=e.directiveEnd;n<r;n++){let i=t.data[n].type.prototype,{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=i;s&&(t.contentHooks??=[]).push(-n,s),a&&((t.contentHooks??=[]).push(n,a),(t.contentCheckHooks??=[]).push(n,a)),l&&(t.viewHooks??=[]).push(-n,l),c&&((t.viewHooks??=[]).push(n,c),(t.viewCheckHooks??=[]).push(n,c)),d!=null&&(t.destroyHooks??=[]).push(n,d)}}function Cc(t,e,n){iC(t,e,3,n)}function xc(t,e,n,r){(t[Z]&3)===n&&iC(t,e,n,r)}function Tf(t,e){let n=t[Z];(n&3)===e&&(n&=8191,n+=1,t[Z]=n)}function iC(t,e,n,r){let o=r!==void 0?t[co]&65535:0,i=r??-1,s=e.length-1,a=0;for(let l=o;l<s;l++)if(typeof e[l+1]=="number"){if(a=e[l],r!=null&&a>=r)break}else e[l]<0&&(t[co]+=65536),(a<i||i==-1)&&(II(t,n,e,l),t[co]=(t[co]&4294901760)+l+2),l++}function Uy(t,e){ge(ue.LifecycleHookStart,t,e);let n=H(null);try{e.call(t)}finally{H(n),ge(ue.LifecycleHookEnd,t,e)}}function II(t,e,n,r){let o=n[r]<0,i=n[r+1],s=o?-n[r]:n[r],a=t[s];o?t[Z]>>13<t[co]>>16&&(t[Z]&3)===e&&(t[Z]+=8192,Uy(a,i)):Uy(a,i)}var ui=-1,_o=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,n,r,o){this.factory=e,this.name=o,this.canSeeViewProviders=n,this.injectImpl=r}};function sC(t){return t!=null&&typeof t=="object"&&(t.insertBeforeIndex===null||typeof t.insertBeforeIndex=="number"||Array.isArray(t.insertBeforeIndex))}function kI(t){return(t.flags&8)!==0}function NI(t){return(t.flags&16)!==0}function TI(t,e,n){let r=0;for(;r<n.length;){let o=n[r];if(typeof o=="number"){if(o!==0)break;r++;let i=n[r++],s=n[r++],a=n[r++];t.setAttribute(e,s,a,i)}else{let i=o,s=n[++r];AI(i)?t.setProperty(e,i,s):t.setAttribute(e,i,s),r++}}return r}function aC(t){return t===3||t===4||t===6}function AI(t){return t.charCodeAt(0)===64}function gi(t,e){if(!(e===null||e.length===0))if(t===null||t.length===0)t=e.slice();else{let n=-1;for(let r=0;r<e.length;r++){let o=e[r];typeof o=="number"?n=o:n===0||(n===-1||n===2?zy(t,n,o,null,e[++r]):zy(t,n,o,null,null))}}return t}function zy(t,e,n,r,o){let i=0,s=t.length;if(e===-1)s=-1;else for(;i<t.length;){let a=t[i++];if(typeof a=="number"){if(a===e){s=-1;break}else if(a>e){s=i-1;break}}}for(;i<t.length;){let a=t[i];if(typeof a=="number")break;if(a===n){o!==null&&(t[i+1]=o);return}i++,o!==null&&i++}s!==-1&&(t.splice(s,0,e),i=s+1),t.splice(i++,0,n),o!==null&&t.splice(i++,0,o)}function lC(t){return t!==ui}function kc(t){return t&32767}function OI(t){return t>>16}function Nc(t,e){let n=OI(t),r=e;for(;n>0;)r=r[_r],n--;return r}var th=!0;function Tc(t){let e=th;return th=t,e}var PI=256,cC=PI-1,dC=5,RI=0,wn={};function FI(t,e,n){let r;typeof n=="string"?r=n.charCodeAt(0)||0:Object.hasOwn(n,lo)&&(r=n[lo]),r==null&&(r=n[lo]=RI++);let o=r&cC,i=1<<o;e.data[t+(o>>dC)]|=i}function Ac(t,e){let n=uC(t,e);if(n!==-1)return n;let r=e[N];r.firstCreatePass&&(t.injectorIndex=e.length,Af(r.data,t),Af(e,null),Af(r.blueprint,null));let o=gg(t,e),i=t.injectorIndex;if(lC(o)){let s=kc(o),a=Nc(o,e),l=a[N].data;for(let c=0;c<8;c++)e[i+c]=a[s+c]|l[s+c]}return e[i+8]=o,i}function Af(t,e){t.push(0,0,0,0,0,0,0,0,e)}function uC(t,e){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||e[t.injectorIndex+8]===null?-1:t.injectorIndex}function gg(t,e){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let n=0,r=null,o=e;for(;o!==null;){if(r=gC(o),r===null)return ui;if(n++,o=o[_r],r.injectorIndex!==-1)return r.injectorIndex|n<<16}return ui}function nh(t,e,n){FI(t,e,n)}function LI(t,e){if(e==="class")return t.classes;if(e==="style")return t.styles;let n=t.attrs;if(n){let r=n.length,o=0;for(;o<r;){let i=n[o];if(aC(i))break;if(i===0)o=o+2;else if(typeof i=="number")for(o++;o<r&&typeof n[o]=="string";)o++;else{if(i===e)return n[o+1];o=o+2}}}return null}function pC(t,e,n){if(n&8||t!==void 0)return t;Hl(e,"NodeInjector")}function fC(t,e,n,r){if(n&8&&r===void 0&&(r=null),(n&3)===0){let o=t[se],i=gt(void 0);try{return o?o.get(e,r,n&8):$p(e,r,n&8)}finally{gt(i)}}return pC(r,e,n)}function mg(t,e,n,r=0,o){if(t!==null){if(e[Z]&2048&&!(r&2)){let s=HI(t,e,n,r,wn);if(s!==wn)return s}let i=hC(t,e,n,r,wn);if(i!==wn)return i}return fC(e,n,r,o)}function hC(t,e,n,r,o){let i=jI(n);if(typeof i=="function"){if(!bf(e,t,r))return r&1?pC(o,n,r):fC(e,n,r,o);try{let s;if(s=i(r),s==null&&!(r&8))Hl(n);else return s}finally{yf()}}else if(typeof i=="number"){let s=null,a=uC(t,e),l=ui,c=r&1?e[je][Pe]:null;for((a===-1||r&4)&&(l=a===-1?gg(t,e):e[a+8],l===ui||!Wy(r,!1)?a=-1:(s=e[N],a=kc(l),e=Nc(l,e)));a!==-1;){let d=e[N];if(Gy(i,a,d.data)){let u=VI(a,e,n,s,r,c);if(u!==wn)return u}l=e[a+8],l!==ui&&Wy(r,e[N].data[a+8]===c)&&Gy(i,a,e)?(s=d,a=kc(l),e=Nc(l,e)):a=-1}}return o}function VI(t,e,n,r,o,i){let s=e[N],a=s.data[t+8],l=r==null?vn(a)&&th:r!=s&&(a.type&3)!==0,c=o&1&&i===a,d=_c(a,s,n,l,c);return d!==null?Js(e,s,d,a,o):wn}function _c(t,e,n,r,o){let i=t.providerIndexes,s=e.data,a=i&1048575,l=t.directiveStart,c=t.directiveEnd,d=i>>20,u=r?a:a+d,f=o?a+d:c;for(let h=u;h<f;h++){let y=s[h];if(h<l&&n===y||h>=l&&y.type===n)return h}if(o){let h=s[l];if(h&&Jt(h)&&h.type===n)return l}return null}function Js(t,e,n,r,o){let i=t[n],s=e.data;if(i instanceof _o){let a=i;if(a.resolving)throw Hp("");let l=Tc(a.canSeeViewProviders);a.resolving=!0;let c=s[n].type||s[n],d,u=a.injectImpl?gt(a.injectImpl):null,f=bf(t,r,0);try{i=t[n]=a.factory(void 0,o,s,t,r),e.firstCreatePass&&n>=r.directiveStart&&MI(n,s[n],e)}finally{u!==null&&gt(u),Tc(l),a.resolving=!1,yf()}}return i}function jI(t){if(typeof t=="string")return t.charCodeAt(0)||0;let e=Object.hasOwn(t,lo)?t[lo]:void 0;return typeof e=="number"?e>=0?e&cC:BI:e}function Gy(t,e,n){let r=1<<t;return!!(n[e+(t>>dC)]&r)}function Wy(t,e){return!(t&2)&&!(t&1&&e)}function vg(t){return t._lView}function ha(t){return t._tNode}var ut=class{_tNode;_lView;constructor(e,n){this._tNode=e,this._lView=n}get(e,n,r){return mg(this._tNode,this._lView,e,ro(r),n)}};function BI(){return new ut(X(),C())}function ie(t){return Kn(()=>{let e=t.prototype.constructor,n=e[jt]||rh(e),r=Object.prototype,o=Object.getPrototypeOf(t.prototype).constructor;for(;o&&o!==r;){let i=o[jt]||rh(o);if(i&&i!==n)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function rh(t){return Fl(t)?()=>{let e=rh(fe(t));return e&&e()}:gr(t)}function HI(t,e,n,r,o){let i=t,s=e,a=r&1?e[je][Pe]:null;for(;i!==null&&s!==null&&s[Z]&2048&&!Dr(s);){let l=hC(i,s,n,r|2,wn);if(l!==wn)return l;if(r&=-5,r&1&&i===a)return o;let c=i.parent;if(!c){let d=s[Kp];if(d){let u=d.get(n,wn,r);if(u!==wn)return u}c=gC(s),s=s[_r]}i=c}return o}function gC(t){let e=t[N],n=e.type;return n===2?e.declTNode:n===1?t[Pe]:null}function cd(t){return LI(X(),t)}var $I=()=>(typeof requestIdleCallback<"u"?requestIdleCallback:t=>setTimeout(t)).bind(globalThis),UI=()=>(typeof requestIdleCallback<"u"?cancelIdleCallback:clearTimeout).bind(globalThis),mC=new R("",{factory:()=>new oh});var oh=class{requestIdleCallback=$I();cancelIdleCallback=UI();requestOnIdle(e,n){return this.requestIdleCallback(e,n)}cancelOnIdle(e){return this.cancelIdleCallback(e)}},ai="__annotations__",li="__parameters__",ci="__prop__metadata__";function Ei(t,e,n,r,o){return Kn(()=>{let i=bg(e);function s(...a){if(this instanceof s)return i.call(this,...a),this;let l=new s(...a);return function(d){return o&&o(d,...a),(Object.hasOwn(d,ai)?d[ai]:Object.defineProperty(d,ai,{value:[]})[ai]).push(l),d}}return n&&(s.prototype=Object.create(n.prototype)),s.prototype.ngMetadataName=t,s.annotationCls=s,s})}function bg(t){return function(...n){if(t){let r=t(...n);for(let o in r)this[o]=r[o]}}}function Si(t,e,n){return Kn(()=>{let r=bg(e);function o(...i){if(this instanceof o)return r.apply(this,i),this;let s=new o(...i);return a.annotation=s,a;function a(l,c,d){let u=Object.hasOwn(l,li)?l[li]:Object.defineProperty(l,li,{value:[]})[li];for(;u.length<=d;)u.push(null);return(u[d]=u[d]||[]).push(s),l}}return o.prototype.ngMetadataName=t,o.annotationCls=o,o})}function Qn(t,e,n,r){return Kn(()=>{let o=bg(e);function i(...s){if(this instanceof i)return o.apply(this,s),this;let a=new i(...s);function l(c,d){if(c===void 0)throw new Error("Standard Angular field decorators are not supported in JIT mode.");let u=c.constructor,f=Object.hasOwn(u,ci)?u[ci]:Object.defineProperty(u,ci,{value:{}})[ci];f[d]=Object.hasOwn(f,d)&&f[d]||[],f[d].unshift(a)}return l}return n&&(i.prototype=Object.create(n.prototype)),i.prototype.ngMetadataName=t,i.annotationCls=i,i})}function vt(t){let e=Ve.ng;if(e&&e.\u0275compilerFacade)return e.\u0275compilerFacade;throw new Error("JIT compiler unavailable")}function Ne(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}var Oc={\u0275\u0275defineInjectable:W,\u0275\u0275defineInjector:Ht,\u0275\u0275defineService:Ne,\u0275\u0275inject:Q,\u0275\u0275invalidFactoryDep:$l,resolveForwardRef:fe},vC=Function;function lc(t){return typeof t=="function"}var zI=/^function\s+\S+\(\)\s*{[\s\S]+\.apply\(this,\s*(arguments|(?:[^()]+\(\[\],)?[^()]+\(arguments\).*)\)/,GI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{/,WI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(/,qI=/^class\s+[A-Za-z\d$_]*\s*extends\s+[^{]+{[\s\S]*constructor\s*\(\)\s*{[^}]*super\(\.\.\.arguments\)/;function YI(t){return zI.test(t)||qI.test(t)||GI.test(t)&&!WI.test(t)}var Pc=class{_reflect;constructor(e){this._reflect=e||Ve.Reflect}factory(e){return(...n)=>new e(...n)}_zipTypesAndAnnotations(e,n){let r;typeof e>"u"?r=_s(n.length):r=_s(e.length);for(let o=0;o<r.length;o++)typeof e>"u"?r[o]=[]:e[o]&&e[o]!=Object?r[o]=[e[o]]:r[o]=[],n&&n[o]!=null&&(r[o]=r[o].concat(n[o]));return r}_ownParameters(e,n){let r=e.toString();if(YI(r))return null;if(e.parameters&&e.parameters!==n.parameters)return e.parameters;let o=e.ctorParameters;if(o&&o!==n.ctorParameters){let a=typeof o=="function"?o():o,l=a.map(d=>d&&d.type),c=a.map(d=>d&&Of(d.decorators));return this._zipTypesAndAnnotations(l,c)}let i=Object.hasOwn(e,li)&&e[li],s=this._reflect&&this._reflect.getOwnMetadata&&this._reflect.getOwnMetadata("design:paramtypes",e);return s||i?this._zipTypesAndAnnotations(s,i):_s(e.length)}parameters(e){if(!lc(e))return[];let n=cc(e),r=this._ownParameters(e,n);return!r&&n!==Object&&(r=this.parameters(n)),r||[]}_ownAnnotations(e,n){if(e.annotations&&e.annotations!==n.annotations){let r=e.annotations;return typeof r=="function"&&r.annotations&&(r=r.annotations),r}return e.decorators&&e.decorators!==n.decorators?Of(e.decorators):Object.hasOwn(e,ai)?e[ai]:null}annotations(e){if(!lc(e))return[];let n=cc(e),r=this._ownAnnotations(e,n)||[];return(n!==Object?this.annotations(n):[]).concat(r)}_ownPropMetadata(e,n){if(e.propMetadata&&e.propMetadata!==n.propMetadata){let r=e.propMetadata;return typeof r=="function"&&r.propMetadata&&(r=r.propMetadata),r}if(e.propDecorators&&e.propDecorators!==n.propDecorators){let r=e.propDecorators,o={};return Object.keys(r).forEach(i=>{o[i]=Of(r[i])}),o}return Object.hasOwn(e,ci)?e[ci]:null}propMetadata(e){if(!lc(e))return{};let n=cc(e),r={};if(n!==Object){let i=this.propMetadata(n);Object.keys(i).forEach(s=>{r[s]=i[s]})}let o=this._ownPropMetadata(e,n);return o&&Object.keys(o).forEach(i=>{let s=[];Object.hasOwn(r,i)&&s.push(...r[i]),s.push(...o[i]),r[i]=s}),r}ownPropMetadata(e){return lc(e)?this._ownPropMetadata(e,cc(e))||{}:{}}hasLifecycleHook(e,n){return e instanceof vC&&n in e.prototype}};function Of(t){return t?t.map(e=>{let r=e.type.annotationCls,o=e.args?e.args:[];return new r(...o)}):[]}function cc(t){let e=t.prototype?Object.getPrototypeOf(t.prototype):null;return(e?e.constructor:null)||Object}var bC=Jo(Si("Inject",t=>({token:t})),-1),yC=Jo(Si("Optional"),8),CC=Jo(Si("Self"),2),xC=Jo(Si("SkipSelf"),4),_C=Jo(Si("Host"),1),wC=Si("Attribute",t=>({attributeName:t,__NG_ELEMENT_ID__:()=>cd(t)})),qy=null;function yg(){return qy=qy||new Pc}function ga(t){return DC(yg().parameters(t))}function DC(t){return t.map(e=>ZI(e))}function ZI(t){let e={token:null,attribute:null,host:!1,optional:!1,self:!1,skipSelf:!1};if(Array.isArray(t)&&t.length>0)for(let n=0;n<t.length;n++){let r=t[n];if(r===void 0)continue;let o=Object.getPrototypeOf(r);if(r instanceof yC||o.ngMetadataName==="Optional")e.optional=!0;else if(r instanceof xC||o.ngMetadataName==="SkipSelf")e.skipSelf=!0;else if(r instanceof CC||o.ngMetadataName==="Self")e.self=!0;else if(r instanceof _C||o.ngMetadataName==="Host")e.host=!0;else if(r instanceof bC)e.token=r.token;else if(r instanceof wC){if(r.attributeName===void 0)throw new V(-204,!1);e.attribute=r.attributeName}else e.token=r}else t===void 0||Array.isArray(t)&&t.length===0?e.token=null:e.token=t;return e}function KI(t,e){let n=null,r=null;Object.hasOwn(t,vr)||Object.defineProperty(t,vr,{get:()=>(n===null&&(n=vt({usage:0,kind:"injectable",type:t}).compileInjectable(Oc,`ng:///${t.name}/\u0275prov.js`,ek(t,e))),n)}),Object.hasOwn(t,jt)||Object.defineProperty(t,jt,{get:()=>{if(r===null){let o=vt({usage:0,kind:"injectable",type:t});r=o.compileFactory(Oc,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,typeArgumentCount:0,deps:ga(t),target:o.FactoryTarget.Injectable})}return r},configurable:!0})}var QI=ce({provide:String,useValue:ce});function Yy(t){return t.useClass!==void 0}function JI(t){return QI in t}function Zy(t){return t.useFactory!==void 0}function XI(t){return t.useExisting!==void 0}function ek(t,e){let n=e||{providedIn:null},r={name:t.name,type:t,typeArgumentCount:0,providedIn:n.providedIn};return(Yy(n)||Zy(n))&&n.deps!==void 0&&(r.deps=DC(n.deps)),Yy(n)?r.useClass=n.useClass:JI(n)?r.useValue=n.useValue:Zy(n)?r.useFactory=n.useFactory:XI(n)&&(r.useExisting=n.useExisting),r}var tk=Ei("Injectable",void 0,void 0,void 0,(t,e)=>KI(t,e));function nk(t,e){let n=null,r=null;Object.hasOwn(t,vr)||Object.defineProperty(t,vr,{get:()=>(n===null&&(n=vt({usage:0,kind:"service",type:t}).compileService(Oc,`ng:///${t.name}/\u0275prov.js`,rk(t,e))),n)}),Object.hasOwn(t,jt)||Object.defineProperty(t,jt,{get:()=>{if(r===null){let o=vt({usage:0,kind:"service",type:t});r=o.compileFactory(Oc,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,typeArgumentCount:0,deps:ga(t),target:o.FactoryTarget.Service})}return r},configurable:!0})}function rk(t,e){return{name:t.name,type:t,typeArgumentCount:0,autoProvided:e?.autoProvided,factory:e?.factory}}var ok=Ei("Service",void 0,void 0,void 0,(t,e)=>nk(t,e));function ik(){return Mi(X(),C())}function Mi(t,e){return new ct(Be(t,e))}var ct=class{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=ik};function EC(t){return t instanceof ct?t.nativeElement:t}function sk(){return this._results[Symbol.iterator]()}var Rc=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new Tt}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,n){return this._results.reduce(e,n)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,n){this.dirty=!1;let r=Qt(e);(this._changesDetected=!dy(this._results,r,n))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=sk},ak=/(^-?|--!?)>|<(?=!--|!-$)/g,lk=/(<|>)/g,ck="\u200B$1\u200B";function dk(t){return t.replace(ak,e=>e.replace(lk,ck))}function Cg(t){let e=t.nextSibling;if(e&&t!==e.previousSibling)throw MC(e);return e}function SC(t){let e=t.firstChild;if(e&&(e.parentNode!==t||e.previousSibling!==null))throw MC(e);return e}function ih(t){let e=t.nodeName;return typeof e=="string"?e:"FORM"}function MC(t){return new Error(`Action failed because the element is clobbered: ${t.outerHTML}`)}function IC(t){return(t.flags&128)===128}var Xs;(function(t){t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default"})(Xs||(Xs={}));var dd=new Map,uk=0;function pk(){return uk++}function fk(t){dd.set(t[At],t)}function kC(t){return dd.get(t)||null}function sh(t){dd.delete(t[At])}function hk(){return dd}var Fc=class{lViewId;nodeIndex;native;component;directives;localRefs;get lView(){return kC(this.lViewId)}constructor(e,n,r){this.lViewId=e,this.nodeIndex=n,this.native=r}};function xg(t){let e=Pf(t);if(e){if(Ke(e)){let n=e,r,o,i;if(NC(t)){if(r=vk(n,t),r==-1)throw new Error("The provided component was not found in the application");o=t}else if(gk(t)){if(r=bk(n,t),r==-1)throw new Error("The provided directive was not found in the application");i=yk(r,n)}else if(r=Qy(n,t),r==-1)return null;let s=Re(n[r]),a=Pf(s),l=a&&!Array.isArray(a)?a:Ky(n,r,s);if(o&&l.component===void 0&&(l.component=o,Ft(l.component,l)),i&&l.directives===void 0){l.directives=i;for(let c=0;c<i.length;c++)Ft(i[c],l)}Ft(l.native,l),e=l}}else{let n=t,r=n;for(;r=r.parentNode;){let o=Pf(r);if(o){let i=Array.isArray(o)?o:o.lView;if(!i)return null;let s=Qy(i,n);if(s>=0){let a=Re(i[s]),l=Ky(i,s,a);Ft(a,l),e=l;break}}}}return e||null}function Ky(t,e,n){return new Fc(t[At],e,n)}var ah="__ngContext__";function Ft(t,e){Ke(e)?(t[ah]=e[At],fk(e)):t[ah]=e}function Pf(t){let e=t[ah];return typeof e=="number"?kC(e):e||null}function NC(t){return t&&t.constructor&&t.constructor.\u0275cmp}function gk(t){return t&&t.constructor&&t.constructor.\u0275dir}function Qy(t,e){let n=t[N];for(let r=$;r<n.bindingStartIndex;r++)if(Re(t[r])===e)return r;return-1}function mk(t){if(t.child)return t.child;if(t.next)return t.next;for(;t.parent&&!t.parent.next;)t=t.parent;return t.parent&&t.parent.next}function vk(t,e){let n=t[N].components;if(n)for(let r=0;r<n.length;r++){let o=n[r];if(mt(o,t)[ye]===e)return o}else if(mt($,t)[ye]===e)return $;return-1}function bk(t,e){let n=t[N].firstChild;for(;n;){let r=n.directiveStart,o=n.directiveEnd;for(let i=r;i<o;i++)if(t[i]===e)return n.index;n=mk(n)}return-1}function yk(t,e){let n=e[N].data[t];if(n.directiveStart===0)return he;let r=[];for(let o=n.directiveStart;o<n.directiveEnd;o++){let i=e[o];NC(i)||r.push(i)}return r}function TC(t){return OC(t[xr])}function AC(t){return OC(t[at])}function OC(t){for(;t!==null&&!qe(t);)t=t[at];return t}function*Ck(t,e){let n=t.child;for(;n;)yield[n,e],n=n.next;if(t.componentOffset>-1){let o=mt(t.index,e);if(Ke(o)){let s=o[N].firstChild;for(;s;)yield[s,o],s=s.next}}let r=e[t.index];if(qe(r))for(let o=de;o<r.length;o++){let i=r[o],a=i[N].firstChild;for(;a;)yield[a,i],a=a.next}}function*xk(t){let n=t[N].firstChild;for(;n;)yield*PC(n,t),n=n.next}function*PC(t,e){yield[t,e];for(let[n,r]of Ck(t,e))yield*PC(n,r)}function*_g(t){for(let[e,n]of xk(t))e.directiveEnd>e.directiveStart&&(yield[e,n])}function RC(t){let e=xg(t),n=e?e.lView:null;if(n===null)return Oe.NULL;let r=n[N].data[e.nodeIndex];return new ut(r,n)}var lh;(function(t){t[t.Default=0]="Default",t[t.OnPush=1]="OnPush"})(lh||(lh={}));var ch;(function(t){t[t.Emulated=0]="Emulated",t[t.None=1]="None"})(ch||(ch={}));var dh;function wg(t){dh=t}function Ii(){if(dh!==void 0)return dh;if(typeof document<"u")return document;throw new V(210,!1)}var Dg="r";var Eg="di",Sg="s",FC="p",ud="t",_k=new R(""),LC=!1,VC=new R("",{factory:()=>LC}),wk=new R(""),Dk=new R("");var Ek=new R("",{factory:()=>[]}),jC=new R(""),Mg=new R("",{factory:()=>new Map}),BC=new R(""),Lc={passive:!0,capture:!0},Rf=new WeakMap,Ff=new WeakMap,Ir=new WeakMap,uh=["click","keydown"],ph=["mouseenter","mouseover","focusin"],dc=new Map,ea=class{callbacks=new Set;listener=()=>{for(let e of this.callbacks)e()}};function HC(t,e){let n=Ff.get(t);if(!n){n=new ea,Ff.set(t,n);for(let r of uh)t.addEventListener(r,n.listener,Lc)}return n.callbacks.add(e),()=>{let{callbacks:r,listener:o}=n;if(r.delete(e),r.size===0){Ff.delete(t);for(let i of uh)t.removeEventListener(i,o,Lc)}}}function $C(t,e){let n=Rf.get(t);if(!n){n=new ea,Rf.set(t,n);for(let r of ph)t.addEventListener(r,n.listener,Lc)}return n.callbacks.add(e),()=>{let{callbacks:r,listener:o}=n;if(r.delete(e),r.size===0){for(let i of ph)t.removeEventListener(i,o,Lc);Rf.delete(t)}}}function Sk(t){let e=UC(t);return new IntersectionObserver(n=>{for(let r of n)r.isIntersecting&&Ir.has(r.target)&&Ir.get(r.target)?.get(e)?.listener()},t)}function Mk(t,e,n,r){let o=UC(r),i=Ir.get(t)?.get(o);dc.has(o)||dc.set(o,{observer:n(r),count:0});let s=dc.get(o);if(!i){i=new ea,s.observer.observe(t);let a=Ir.get(t);a?a.set(o,i):(a=new Map,Ir.set(t,a)),a.set(o,i),s.count++}return i.callbacks.add(e),()=>{if(Ir.get(t)?.has(o)){if(i.callbacks.delete(e),i.callbacks.size===0){s.observer.unobserve(t),s.count--;let a=Ir.get(t);a&&(a.delete(o),a.size===0&&Ir.delete(t))}s.count===0&&(s.observer.disconnect(),dc.delete(o))}}}function UC(t){return t?`${t.rootMargin}/${t.scrollMargin}/${typeof t.threshold=="number"?t.threshold:t.threshold?.join(`
`)}`:""}var Ig="ngb";var zC=(t,e)=>{let n=t,r=n.getAttribute(Ig)??"",o=e.get(r)??new Set;o.has(n)||o.add(n),e.set(r,o)};function Ik(t,e){if(t.length>0){let n=[];for(let o of t)e.has(o)&&(n=[...n,...e.get(o)]);new Set(n).forEach(GC)}}var GC=t=>{t.removeAttribute(By.JSACTION),t.removeAttribute(Ig),t.__jsaction_fns=void 0},WC=new R("",{factory:()=>({})}),Jy=new WeakMap;function kk(t,e){if(t==null||typeof t!="object")return;let n=Jy.get(t);n||(n=new WeakSet,Jy.set(t,n)),n.add(e)}var Nk=(t,e,n,r)=>{};function Tk(t,e,n,r){Nk(t,e,n,r)}var Or=new R(""),fh=class t{registry=new Map;cleanupFns=new Map;jsActionMap=D(Mg);contract=D(WC);add(e,n){if(this.registry.set(e,n),this.awaitingCallbacks.has(e)){let r=this.awaitingCallbacks.get(e);for(let o of r)o()}}get(e){return this.registry.get(e)??null}has(e){return this.registry.has(e)}cleanup(e){Ik(e,this.jsActionMap);for(let n of e)this.registry.delete(n),this.jsActionMap.delete(n),this.invokeTriggerCleanupFns(n),this.hydrating.delete(n),this.awaitingCallbacks.delete(n);this.size===0&&this.contract.instance?.cleanUp()}get size(){return this.registry.size}addCleanupFn(e,n){let r=[];this.cleanupFns.has(e)&&(r=this.cleanupFns.get(e)),r.push(n),this.cleanupFns.set(e,r)}invokeTriggerCleanupFns(e){let n=this.cleanupFns.get(e)??[];for(let r of n)r();this.cleanupFns.delete(e)}hydrating=new Map;awaitingCallbacks=new Map;awaitParentBlock(e,n){let r=this.awaitingCallbacks.get(e)??[];r.push(n),this.awaitingCallbacks.set(e,r)}static \u0275prov=W({token:t,providedIn:null,factory:()=>new t})};function pd(t){return(t.flags&32)===32}var Ak="__nghData__",Ok=Ak,Pk="__nghDeferData__",kg=Pk;var Rk=()=>null;function qC(t,e,n=!1){return Rk(t,e,n)}function YC(t){let e=t._lView;return e[N].type===2?null:(Dr(e)&&(e=e[$]),e)}var hh;(function(t){t.Hydrated="hydrated",t.Skipped="skipped",t.Mismatched="mismatched"})(hh||(hh={}));function Ng(t){return t.get(jC,!1,{optional:!0})}function Fk(t,e){let n=e.get(Or),o=e.get(io).get(kg,{}),i=!1,s=t,a=null,l=[];for(;!i&&s;){i=n.has(s);let c=n.hydrating.get(s);if(a===null&&c!=null){a=c.promise;break}l.unshift(s),s=o[s][FC]}return{parentBlockPromise:a,hydrationQueue:l}}function Lk(t){let e=t.body.querySelectorAll("[jsaction]"),n=new Set,r=[ph.join(":;"),uh.join(":;")].join("|");for(let o of e){let i=o.getAttribute("jsaction"),s=o.getAttribute("ngb");i?.match(r)&&s!==null&&n.add(o)}return n}function Vk(t,e){let n=Lk(t),r=e.get(Mg);for(let o of n)zC(o,r)}var ZC=()=>({});function jk(t){let e=t.get(io,null,{optional:!0});return e!==null?e.get(kg,{}):{}}function Bk(){ZC=jk}function Hk(t){return ZC(t)}function $k(t){return typeof t=="object"&&t.trigger===5}function Uk(t){return t[ud]?.find(n=>$k(n))?.delay??null}function zk(t){let e=t[ud];if(e)for(let n of e){if(n===2)return!0;if(typeof n=="object"&&n.trigger===2)return n.intersectionObserverOptions||!0}return null}function Xy(t,e){return t[ud]?.includes(e)??!1}function Gk(t){return{data:t,hydrate:{idle:Xy(t,0),immediate:Xy(t,1),timer:Uk(t),viewport:zk(t)}}}function Wk(t){let e=Hk(t),n=new Map;for(let r in e)n.set(r,Gk(e[r]));return n}function KC(t,e){let n=t.contentQueries;if(n!==null){let r=H(null);try{for(let o=0;o<n.length;o+=2){let i=n[o],s=n[o+1];if(s!==-1){let a=t.data[s];As(i),a.contentQueries(2,e[s],s)}}}finally{H(r)}}}function gh(t,e,n){As(0);let r=H(null);try{e(t,n)}finally{H(r)}}function Tg(t,e,n){if(Jp(e)){let r=H(null);try{let o=e.directiveStart,i=e.directiveEnd;for(let s=o;s<i;s++){let a=t.data[s];if(a.contentQueries){let l=n[s];a.contentQueries(1,l,s)}}}finally{H(r)}}}var nt;(function(t){t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom"})(nt||(nt={}));var qn=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},mh=class extends qn{getTypeName(){return"HTML"}},vh=class extends qn{getTypeName(){return"Style"}},bh=class extends qn{getTypeName(){return"Script"}},yh=class extends qn{getTypeName(){return"URL"}},Ch=class extends qn{getTypeName(){return"ResourceURL"}};function rt(t){return t instanceof qn?t.changingThisBreaksApplicationSecurity:t}function Gt(t,e){let n=QC(t);if(n!=null&&n!==e){if(n==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${n} (see ${Lp})`)}return n===e}function QC(t){return t instanceof qn&&t.getTypeName()||null}function Ag(t){return new mh(t)}function Og(t){return new vh(t)}function Pg(t){return new bh(t)}function Rg(t){return new yh(t)}function Fg(t){return new Ch(t)}var JC={"http://www.w3.org/2000/svg":mr,"http://www.w3.org/1998/Math/MathML":Is},uc;function XC(){if(uc===void 0&&(uc=null,Ve.trustedTypes))try{uc=Ve.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return uc}function ki(t){return XC()?.createHTML(t)||t}function qk(t){return XC()?.createScriptURL(t)||t}var pc;function Lg(){if(pc===void 0&&(pc=null,Ve.trustedTypes))try{pc=Ve.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return pc}function e0(t){return Lg()?.createHTML(t)||t}function t0(t){return Lg()?.createScript(t)||t}function Lf(t){return Lg()?.createScriptURL(t)||t}function ex(t){let e=new _h(t);return Yk()?new xh(e):e}var xh=class{inertDocumentHelper;constructor(e){this.inertDocumentHelper=e}getInertBodyElement(e){e="<body><remove></remove>"+e;try{let n=new window.DOMParser().parseFromString(ki(e),"text/html").body;return n===null?this.inertDocumentHelper.getInertBodyElement(e):(n.firstChild?.remove(),n)}catch{return null}}},_h=class{inertDocument;constructor(e){this.inertDocument=e.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(e){let n=this.inertDocument.createElement("template");return n.innerHTML=ki(e),n}};function Yk(){try{return!!new window.DOMParser().parseFromString(ki(""),"text/html")}catch{return!1}}var Zk=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function ma(t){return t=String(t),t.match(Zk)?t:"unsafe:"+t}function Jn(t){let e=Object.create(null);for(let n of t.split(","))e[n]=!0;return e}function va(...t){let e=Object.create(null);for(let n of t)for(let r in n)Object.hasOwn(n,r)&&(e[r]=!0);return e}var tx=Jn("area,br,col,hr,img,wbr"),nx=Jn("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),rx=Jn("rp,rt"),Kk=va(rx,nx),Qk=va(nx,Jn("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),Jk=va(rx,Jn("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),wh=va(tx,Qk,Jk,Kk),ox=Jn("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),Xk=Jn("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),eN=Jn("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),Dh=va(ox,Xk,eN),tN=Jn("script,style,template"),Eh=class{sanitizedSomething=!1;buf=[];sanitizeChildren(e){let n=e.firstChild,r=!0,o=[];for(;n;){if(n.nodeType===Node.ELEMENT_NODE?r=this.startElement(n):n.nodeType===Node.TEXT_NODE?this.chars(n.nodeValue):this.sanitizedSomething=!0,r&&n.firstChild){o.push(n),n=SC(n);continue}for(;n;){n.nodeType===Node.ELEMENT_NODE&&this.endElement(n);let i=Cg(n);if(i){n=i;break}n=o.pop()}}return this.buf.join("")}startElement(e){let n=ih(e).toLowerCase();if(!Object.hasOwn(wh,n))return this.sanitizedSomething=!0,!Object.hasOwn(tN,n);this.buf.push("<"),this.buf.push(n);let r=e.attributes;for(let o=0;o<r.length;o++){let i=r.item(o),s=i.name,a=s.toLowerCase();if(!Object.hasOwn(Dh,a)){this.sanitizedSomething=!0;continue}let l=i.value;ox[a]&&(l=ma(l)),this.buf.push(" ",s,'="',n0(l),'"')}return this.buf.push(">"),!0}endElement(e){let n=ih(e).toLowerCase();Object.hasOwn(wh,n)&&!Object.hasOwn(tx,n)&&(this.buf.push("</"),this.buf.push(n),this.buf.push(">"))}chars(e){this.buf.push(n0(e))}},nN=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,rN=/([^\#-~ |!])/g;function n0(t){return t.replace(/&/g,"&amp;").replace(nN,function(e){let n=e.charCodeAt(0),r=e.charCodeAt(1);return"&#"+((n-55296)*1024+(r-56320)+65536)+";"}).replace(rN,function(e){return"&#"+e.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var fc;function fd(t,e){let n=null;try{fc=fc||ex(t);let r=e?String(e):"";n=fc.getInertBodyElement(r);let o=5,i=r;do{if(o===0)throw new Error("Failed to sanitize html because the input is unstable");o--,r=i,i=n.innerHTML,r0(n),n=null,n=fc.getInertBodyElement(r)}while(r!==i);let a=new Eh().sanitizeChildren(Vg(n)||n);return ki(a)}finally{n&&r0(n)}}function r0(t){let e=Vg(t)||t;for(;e.firstChild;)e.firstChild.remove()}function Vg(t){return"content"in t&&oN(t)?t.content:null}function oN(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}function ix(t,e){return t.createText(e)}function sx(t,e,n){t.setValue(e,n)}function ax(t,e){return t.createComment(dk(e))}function jg(t,e,n){return t.createElement(e,n)}function tn(t,e,n,r,o){t.insertBefore(e,n,r,o)}function lx(t,e,n){t.appendChild(e,n)}function o0(t,e,n,r,o){r!==null?tn(t,e,n,r,o):lx(t,e,n)}function ba(t,e,n,r){t.removeChild(null,e,n,r)}function hd(t,e,n,r,o,i,s){if(i==null)s?.(i,r||"",o),t.removeAttribute(e,o,n);else{let a=s==null?ne(i):s(i,r||"",o);t.setAttribute(e,o,a,n)}}function iN(t,e,n){t.setAttribute(e,"style",n)}function sN(t,e,n){n===""?t.removeAttribute(e,"class"):t.setAttribute(e,"class",n)}function cx(t,e,n){let{mergedAttrs:r,classes:o,styles:i}=n;r!==null&&TI(t,e,r),o!==null&&sN(t,e,o),i!==null&&iN(t,e,i)}function aN(t){let e=C();t.src="",t.srcdoc=ki(""),ba(e[ee],t)}function dx(t,e=!0){if(t[0]!=":")return[null,t];let n=t.indexOf(":",1);if(n===-1||n===1){if(e)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,n),t.slice(n+1)]}function Bg(t,e,n){if(e!==void 0&&n!==void 0&&hx(e,n)!==le.HTML)return t;let r=ya();return r?e0(r.sanitize(le.HTML,t)||""):Gt(t,"HTML")?e0(rt(t)):fd(Ii(),ne(t))}function Hg(t){let e=ya();return e?e.sanitize(le.STYLE,t)||"":Gt(t,"Style")?rt(t):ne(t)}function gd(t){let e=ya();return e?e.sanitize(le.URL,t)||"":Gt(t,"URL")?rt(t):ma(ne(t))}function md(t){let e=ya();if(e)return Lf(e.sanitize(le.RESOURCE_URL,t)||"");if(t==null)return Lf("");if(Gt(t,"ResourceURL"))return Lf(rt(t));throw new V(-904,!1)}function $g(t){let e=ya();if(e)return t0(e.sanitize(le.SCRIPT,t)||"");if(Gt(t,"Script"))return t0(rt(t));throw new V(905,!1)}function ux(t){return ki(t[0])}function px(t){return qk(t[0])}function lN(t,e){switch(hx(t,e)){case le.RESOURCE_URL:return md;case le.URL:return gd;default:return null}}function fx(t,e,n){return lN(e,n)?.(t)??t}function ya(){let t=C();return t&&t[Dt].sanitizer}function hx(t,e){let[n,r]=gx(t);return ks(r,e,n)}function gx(t){t=t.toLowerCase();let e=dx(t,!1);if(e[0])return e;let r=He()===-1?null:Rt(),o=r?.namespace;if(t==="#host"&&r?.type===2){let i=Be(r,C());if(i.tagName&&(t=i.tagName.toLowerCase()),o==null){let s=i.namespaceURI;o=s&&JC[s]}}return[o,t]}var hc=new Set(["href","xlink:href"]),cN={animate:{to:hc,values:hc,from:hc},set:{to:hc}};function Ug(t,e,n){let o=He()===-1?null:Rt();if(o&&o.type!==2)return t;let[i,s]=gx(e);if(ks(s,n,i)!==le.ATTRIBUTE_NO_BINDING)return t;let l=C();if(o){if(s==="iframe"){let d=Be(o,l);aN(d)}else if(i===mr||!i){let d=cN[s]?.[n.toLowerCase()];if(d){let u=Be(o,l);if(dN(u,d))throw new V(-910,!1);return t}}}let c=!1;throw new V(-910,c)}function dN(t,e){for(let n of t.getAttributeNames()){if(n.toLowerCase()!=="attributename")continue;let r=t.getAttribute(n);if(r!==null&&e.has(r.toLowerCase()))return r}return null}var uN=!1,l5=new R("",{factory:()=>uN});function Ni(t){return t.ownerDocument.defaultView}function vd(t){return t.ownerDocument}function mx(t){return t.ownerDocument.body}function Bs(t){return t instanceof Function?t():t}function pN(t,e,n){let r=t.length;for(;;){let o=t.indexOf(e,n);if(o===-1)return o;if(o===0||t.charCodeAt(o-1)<=32){let i=e.length;if(o+i===r||t.charCodeAt(o+i)<=32)return o}n=o+1}}var vx="ng-template";function fN(t,e,n,r){let o=0;if(r){for(;o<e.length&&typeof e[o]=="string";o+=2)if(e[o]==="class"&&pN(e[o+1].toLowerCase(),n,0)!==-1)return!0}else if(zg(t))return!1;if(o=e.indexOf(1,o),o>-1){let i;for(;++o<e.length&&typeof(i=e[o])=="string";)if(i.toLowerCase()===n)return!0}return!1}function zg(t){return t.type===4&&t.value!==vx}function hN(t,e,n){let r=t.type===4&&!n?vx:t.value;return e===r}function gN(t,e,n){let r=4,o=t.attrs,i=o!==null?bN(o):0,s=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!s&&!en(r)&&!en(l))return!1;if(s&&en(l))continue;s=!1,r=l|r&1;continue}if(!s)if(r&4){if(r=2|r&1,l!==""&&!hN(t,l,n)||l===""&&e.length===1){if(en(r))return!1;s=!0}}else if(r&8){if(o===null||!fN(t,o,l,n)){if(en(r))return!1;s=!0}}else{let c=e[++a],d=mN(l,o,zg(t),n);if(d===-1){if(en(r))return!1;s=!0;continue}if(c!==""){let u;if(d>i?u="":u=o[d+1].toLowerCase(),r&2&&c!==u){if(en(r))return!1;s=!0}}}}return en(r)||s}function en(t){return(t&1)===0}function mN(t,e,n,r){if(e===null)return-1;let o=0;if(r||!n){let i=!1;for(;o<e.length;){let s=e[o];if(s===t)return o;if(s===3||s===6)i=!0;else if(s===1||s===2){let a=e[++o];for(;typeof a=="string";)a=e[++o];continue}else{if(s===4)break;if(s===0){o+=4;continue}}o+=i?1:2}return-1}else return yN(e,t)}function bx(t,e,n=!1){for(let r=0;r<e.length;r++)if(gN(t,e[r],n))return!0;return!1}function vN(t){let e=t.attrs;if(e!=null){let n=e.indexOf(5);if((n&1)===0)return e[n+1]}return null}function bN(t){for(let e=0;e<t.length;e++){let n=t[e];if(aC(n))return e}return t.length}function yN(t,e){let n=t.indexOf(4);if(n>-1)for(n++;n<t.length;){let r=t[n];if(typeof r=="number")return-1;if(r===e)return n;n++}return-1}function CN(t,e){e:for(let n=0;n<e.length;n++){let r=e[n];if(t.length===r.length){for(let o=0;o<t.length;o++)if(t[o]!==r[o])continue e;return!0}}return!1}function i0(t,e){return t?":not("+e.trim()+")":e}function xN(t){let e=t[0],n=1,r=2,o="",i=!1;for(;n<t.length;){let s=t[n];if(typeof s=="string")if(r&2){let a=t[++n];o+="["+s+(a.length>0?'="'+a+'"':"")+"]"}else r&8?o+="."+s:r&4&&(o+=" "+s);else o!==""&&!en(s)&&(e+=i0(i,o),o=""),r=s,i=i||!en(r);n++}return o!==""&&(e+=i0(i,o)),e}function _N(t){return t.map(xN).join(",")}function wN(t){let e=[],n=[],r=1,o=2;for(;r<t.length;){let i=t[r];if(typeof i=="string")o===2?i!==""&&e.push(i,t[++r]):o===8&&n.push(i);else{if(!en(o))break;o=i}r++}return n.length&&e.push(1,...n),e}var me={},nn;(function(t){t[t.Important=1]="Important",t[t.DashCase=2]="DashCase"})(nn||(nn={}));var Sh;function Gg(t,e){return Sh(t,e)}function DN(t){Sh===void 0&&(Sh=t())}var yx=new R("",{factory:()=>!1}),Cx=new R("",{factory:()=>EN}),EN=4e3;function Vc(t){if(!t)return 0;let e=t.toLowerCase().indexOf("ms")>-1?1:1e3;return parseFloat(t)*e}function Co(t,e){return t.getPropertyValue(e).split(",").map(r=>r.trim())}function SN(t){let e=Co(t,"transition-property"),n=Co(t,"transition-duration"),r=Co(t,"transition-delay"),o={propertyName:"",duration:0,animationName:void 0};for(let i=0;i<e.length;i++){let s=Vc(r[i])+Vc(n[i]);s>o.duration&&(o.propertyName=e[i],o.duration=s)}return o}function MN(t){let e=Co(t,"animation-name"),n=Co(t,"animation-delay"),r=Co(t,"animation-duration"),o=Co(t,"animation-iteration-count"),i={animationName:"",propertyName:void 0,duration:0};for(let s=0;s<e.length;s++){let a=Vc(n[s])+Vc(r[s]),l=o[s];a>i.duration&&l!=="infinite"&&(i.animationName=e[s],i.duration=a)}return i}function xx(t,e){return t!==void 0&&t.duration>e.duration}function _x(t){return(t.animationName!=null||t.propertyName!=null)&&t.duration>0}function wx(t){let e=t.effect?.getTiming();if(e===void 0)return;let n=typeof e.duration=="number"?e.duration:0,r=(e.delay??0)+n,o=t.playbackRate;return o!==void 0&&o!==0&&o!==1&&(r/=Math.abs(o)),r}function IN(t,e){let n=getComputedStyle(t),r=MN(n),o=SN(n),i=r.duration>o.duration?r:o;xx(e.get(t),i)||_x(i)&&e.set(t,i)}function Dx(t,e,n){if(!n)return;let r=t.getAnimations();return r.length===0?IN(t,e):kN(t,e,r)}function kN(t,e,n){let r={animationName:void 0,propertyName:void 0,duration:0};for(let o of n){if(o.effect?.getTiming()?.iterations===1/0)continue;let s=wx(o)??0,a,l;o.animationName?l=o.animationName:a=o.transitionProperty,s>=r.duration&&(r={animationName:l,propertyName:a,duration:s})}xx(e.get(t),r)||_x(r)&&e.set(t,r)}var Dn=new Set,NN=!1,TN=1,Oo=(typeof ngServerMode>"u"||!ngServerMode)&&typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";function bd(t){return t[se].get(yx,NN)}function AN(t,e,n){let r=mi.get(t);if(r){for(let o of e)r.classList.push(o);for(let o of n)r.cleanupFns.push(o)}else mi.set(t,{classList:e,cleanupFns:n})}function Wg(t){let e=mi.get(t);if(e){for(let n of e.cleanupFns)n();mi.delete(t)}xo.delete(t)}var ON=()=>{},mi=new WeakMap,xo=new WeakMap,ta=new WeakMap;function Ex(t){return t?t[_r]??t:null}var si=new WeakSet;function Mh(t,e){let n=ta.get(t);if(n&&n.length>0){let r=n.findIndex(o=>o.el===e);r>-1&&n.splice(r,1)}n?.length===0&&ta.delete(t)}function PN(t,e,n){let r=ta.get(t);if(!r||r.length===0)return;let o=e.parentNode,i=e.previousSibling,s=Ex(n);for(let a=r.length-1;a>=0;a--){let{el:l,declarationView:c}=r[a],d=l.parentNode;l===e?(r.splice(a,1),si.add(l),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):i&&l===i?(r.splice(a,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l)):d&&o&&d!==o&&(s===null||c===null||s===c)&&(r.splice(a,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l))}}function qg(t,e,n){let r=Ex(n),o=ta.get(t);o?o.some(i=>i.el===e)||o.push({el:e,declarationView:r}):ta.set(t,[{el:e,declarationView:r}])}function jc(t){let e=t[Ot]??={};return e.enter??=new Map}function wo(t){let e=t[Ot]??={};return e.leave??=new Map}function Sx(t){let e=typeof t=="function"?t():t;for(;typeof e=="function";)e=e();let n=Array.isArray(e)?e:null;return typeof e=="string"&&(n=e.trim().split(/\s+/).filter(r=>r)),n}function na(t,e,n){for(let r of n)t.removeClass(e,r)}function Mx(t,e,n){for(let r of n)t.addClass(e,r)}function RN(t,e){if(!Oo)return;let n=mi.get(t);n&&n.classList.length>0&&FN(t,n.classList)&&na(e,t,n.classList),Wg(t)}function FN(t,e){for(let n of e)if(t.classList.contains(n))return!0;return!1}function ra(t){return t.composedPath?t.composedPath()[0]:t.target}function Yg(t,e){let n=xo.get(e);if(n===void 0)return!0;if(e!==ra(t))return!1;let r=t.animation;if(r){let o=wx(r);if(o!==void 0&&o+TN<n.duration)return!1}return n.animationName!==void 0?t.animationName===n.animationName:n.propertyName!==void 0?n.propertyName==="all"||t.propertyName===n.propertyName:!1}function yd(t,e,n){let r=t.get(e.index)??{animateFns:[]};r.animateFns.push(n),t.set(e.index,r)}function Ih(t,e){if(t)for(let n of t)n();for(let n of e)n()}function kh(t,e){let n=wo(t).get(e.index);n&&(n.resolvers=void 0)}function gc(t,e,n,r,o){Mh(e,n),Ih(r,o),kh(t,e)}var oa;(function(t){t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER"})(oa||(oa={}));var Xn=new R(""),s0=new Set;function ot(t){s0.has(t)||(s0.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var ia=class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})},Ix=[0,1,2,3],Bc=class t{ngZone=D(we);scheduler=D(hn);errorHandler=D(_t,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){D(Xn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&ge(ue.AfterRenderHooksStart),this.executing=!0;for(let n of Ix)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[n]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[n];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let n of this.sequences)n.afterRun(),n.once&&(this.sequences.delete(n),n.destroy());for(let n of this.deferredRegistrations)this.sequences.add(n);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&ge(ue.AfterRenderHooksEnd)}register(e){let{view:n}=e;n!==void 0?((n[uo]??=[]).push(e),vo(n),n[Z]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,n){return n?n.run(oa.AFTER_NEXT_RENDER,e):e()}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})},Hc=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(e,n,r,o,i,s=null){this.impl=e,this.hooks=n,this.view=r,this.once=o,this.snapshot=s,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let e=this.view?.[uo];e&&(this.view[uo]=e.filter(n=>n!==this))}};function kx(t,e){let n=e?.injector??D(Oe);return typeof ngServerMode<"u"&&ngServerMode?Zg:(ot("NgAfterRender"),Nx(t,n,e,!1))}function Ca(t,e){let n=e?.injector??D(Oe);return typeof ngServerMode<"u"&&ngServerMode?Zg:(ot("NgAfterNextRender"),Nx(t,n,e,!0))}function LN(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function Nx(t,e,n,r){let o=e.get(ia);o.impl??=e.get(Bc);let i=e.get(Xn,null,{optional:!0}),s=n?.manualCleanup!==!0?e.get(Ee):null,a=e.get(so,null,{optional:!0}),l=new Hc(o.impl,LN(t),a?.view,r,s,i?.snapshot(null));return o.impl.register(l),l}var Zg={destroy(){}},xa=new R("",{factory:()=>{let t=D(xt),e=new Set;return t.onDestroy(()=>e.clear()),{queue:e,isScheduled:!1,scheduler:null,injector:t}}});function Tx(t,e,n,r){if(Array.isArray(n))for(let o of n)t.queue.add(o),r?.detachedLeaveAnimationFns?.push(o);else t.queue.add(n),r?.detachedLeaveAnimationFns?.push(n);t.scheduler&&t.scheduler(e)}function VN(t,e){if(Array.isArray(e))for(let n of e)t.queue.delete(n);else t.queue.delete(e)}function jN(t,e){let n=t.get(xa);if(e.detachedLeaveAnimationFns){for(let r of e.detachedLeaveAnimationFns)n.queue.delete(r);e.detachedLeaveAnimationFns=void 0}}function BN(t){let e=t.get(xa);e.isScheduled||(Ca(()=>{e.isScheduled=!1;for(let n of e.queue)n();e.queue.clear()},{injector:e.injector}),e.isScheduled=!0)}function Cd(t){let e=t.get(xa);e.scheduler=BN,e.scheduler(t)}function Kg(t,e){let n=t.get(xa);for(let[r,o]of e)Tx(n,t,o.animateFns)}var $c=null,Qg=null;function a0(t,e,n,r){$c?.maybeQueueEnterAnimation(t,e,n,r)}function l0(t,e,n,r){$c===null?r(!1):$c.runLeaveAnimationsWithCallback(t,e,n,r)}function HN(t){Qg?.initViewDetachAnimations(t)}function $N(t){Qg?.clearViewDetachAnimations(t)}function xd(){$c??={maybeQueueEnterAnimation:UN,runLeaveAnimationsWithCallback:zN}}function Ax(){Qg??={initViewDetachAnimations:Ox,clearViewDetachAnimations:Rx}}function UN(t,e,n,r){let o=t?.[Ot]?.enter;e!==null&&o&&o.has(n.index)&&Kg(r,o)}function zN(t,e,n,r){let o;try{o=n.get(xa)}catch{return r(!1)}let i=t?t[Ot]??={}:void 0;i?.enter?.has(e.index)&&VN(o,i.enter.get(e.index).animateFns);let s=GN(t,e,i);if(s.size===0&&!(t?Jg(t,e):!1))return r(!1);t&&Dn.add(t[At]),Tx(o,n,()=>WN(t,e,i,s,r),i)}function GN(t,e,n){let r=new Map,o=n?.leave;if(o&&o.has(e.index)&&r.set(e.index,o.get(e.index)),t&&o)for(let[i,s]of o){if(r.has(i))continue;let l=t[N].data[i].parent;for(;l;){if(l===e){r.set(i,s);break}l=l.parent}}return r}function WN(t,e,n,r,o){let i=[];if(n){if(n.leave)for(let[s]of r){if(!n.leave.has(s))continue;let a=n.leave.get(s);for(let l of a.animateFns){let{promise:c}=l();i.push(c)}}n.detachedLeaveAnimationFns=void 0}if(t&&Xg(t,e,i),i.length>0){let s=n||t?.[Ot];if(s){let a=s.running;a&&i.push(a),s.running=Promise.allSettled(i),ZN(t,s.running,o)}else Promise.allSettled(i).then(()=>{t&&Dn.delete(t[At]),o(!0)})}else t&&Dn.delete(t[At]),o(!1)}function Jg(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=de;o<r.length;o++){let i=r[o];if(i[N].type===2&&qN(i))return!0}}let n=e.child;for(;n;){if(Jg(t,n))return!0;n=n.next}return!1}function qN(t){let e=t[Ot];if(e?.leave&&e.leave.size>0)return!0;let n=t[N].firstChild;for(;n;){if(Jg(t,n))return!0;n=n.next}return!1}function Xg(t,e,n){if(e.type&12){let o=t[e.index];if(qe(o))for(let i=de;i<o.length;i++){let s=o[i];s[N].type===2&&YN(s,n)}}let r=e.child;for(;r;)Xg(t,r,n),r=r.next}function YN(t,e){let n=t[Ot];if(n&&n.leave)for(let o of n.leave.values())for(let i of o.animateFns){let{promise:s}=i();e.push(s)}let r=t[N].firstChild;for(;r;)Xg(t,r,e),r=r.next}function ZN(t,e,n){e.then(()=>{t[Ot]?.running===e&&(t[Ot].running=void 0,Dn.delete(t[At])),n(!0)})}function Ox(t){let e=t[Ot]??={};e.detachedLeaveAnimationFns=[];let n=t[N].firstChild;for(;n;)Px(t,n),n=n.next}function Px(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=de;o<r.length;o++){let i=r[o];i[N].type===2&&Ox(i)}}let n=e.child;for(;n;)Px(t,n),n=n.next}function Rx(t){let e=t[Ot];if(e&&e.detachedLeaveAnimationFns&&e.detachedLeaveAnimationFns.length>0){let r=t[se];jN(r,e),Dn.delete(t[At]),e.detachedLeaveAnimationFns=void 0}else e&&(e.detachedLeaveAnimationFns=void 0);let n=t[N].firstChild;for(;n;)Fx(t,n),n=n.next}function Fx(t,e){if(e.type&12){let r=t[e.index];if(qe(r))for(let o=de;o<r.length;o++){let i=r[o];i[N].type===2&&Rx(i)}}let n=e.child;for(;n;)Fx(t,n),n=n.next}function di(t,e,n,r,o,i,s,a){if(o!=null){let l,c=!1;qe(o)?l=o:Ke(o)&&(c=!0,o=o[tt]);let d=Re(o);t===0&&r!==null?(a0(a,r,i,n),s==null?lx(e,r,d):tn(e,r,d,s||null,!0)):t===1&&r!==null?(tn(e,r,d,s||null,!0),PN(i,d,a),si.has(d)||a0(a,r,i,n)):t===2?(a?.[Ot]?.leave?.has(i.index)&&qg(i,d,a),si.delete(d),l0(a,i,n,u=>{if(si.has(d)){si.delete(d);return}ba(e,d,c,u)})):t===3&&(si.delete(d),l0(a,i,n,()=>{e.destroyNode(d)})),l!=null&&nT(e,t,n,l,i,r,s)}}function Lx(t,e){Vx(t,e),e[tt]=null,e[Pe]=null}function KN(t,e,n,r,o,i){r[tt]=o,r[Pe]=e,wd(t,r,n,1,o,i)}function Vx(t,e){e[Dt].changeDetectionScheduler?.notify(9),wd(t,e,e[ee],2,null,null)}function QN(t){let e=t[xr];if(!e)return Vf(t[N],t);for(;e;){let n=null;if(Ke(e))n=e[xr];else{let r=e[de];r&&(n=r)}if(!n){for(;e&&!e[at]&&e!==t;)Ke(e)&&Vf(e[N],e),e=e[Me];e===null&&(e=t),Ke(e)&&Vf(e[N],e),n=e&&e[at]}e=n}}function em(t,e){let n=t[fo],r=n.indexOf(e);n.splice(r,1)}function _a(t,e){if(Pt(e))return;let n=e[ee];n.destroyNode&&wd(t,e,n,3,null,null),QN(e)}function Vf(t,e){if(Pt(e))return;let n=H(null);try{e[Z]&=-129,e[Z]|=256,e[Et]&&dr(e[Et]),XN(t,e),JN(t,e),e[N].type===1&&e[ee].destroy();let r=e[wr];if(r!==null&&qe(e[Me])){r!==e[Me]&&em(r,e);let o=e[mn];o!==null&&o.detachView(t)}sh(e)}finally{H(n)}}function JN(t,e){let n=t.cleanup,r=e[ei];if(n!==null)for(let s=0;s<n.length-1;s+=2)if(typeof n[s]=="string"){let a=n[s+3];a>=0?r[a]():r[-a].unsubscribe(),s+=2}else{let a=r[n[s+1]];n[s].call(a)}r!==null&&(e[ei]=null);let o=e[Ln];if(o!==null){e[Ln]=null;for(let s=0;s<o.length;s++){let a=o[s];a()}}let i=e[jn];if(i!==null){e[jn]=null;for(let s of i)s.destroy()}}function XN(t,e){let n;if(t!=null&&(n=t.destroyHooks)!=null)for(let r=0;r<n.length;r+=2){let o=e[n[r]];if(!(o instanceof _o)){let i=n[r+1];if(Array.isArray(i))for(let s=0;s<i.length;s+=2){let a=o[i[s]],l=i[s+1];ge(ue.LifecycleHookStart,a,l);try{l.call(a)}finally{ge(ue.LifecycleHookEnd,a,l)}}else{ge(ue.LifecycleHookStart,o,i);try{i.call(o)}finally{ge(ue.LifecycleHookEnd,o,i)}}}}}function jx(t,e,n){if(e===null)throw new V(510,!1);return Bx(t,e.parent,n)}function Bx(t,e,n){let r=e;for(;r!==null&&r.type&168;)e=r,r=e.parent;if(r===null)return n[tt];if(vn(r)){let{encapsulation:o}=t.data[r.directiveStart+r.componentOffset];if(o===nt.None||o===nt.Emulated)return null}return Be(r,n)}function Hx(t,e,n){return Ux(t,e,n)}function $x(t,e,n){return t.type&40?Be(t,n):null}var Ux=$x,Nh;function zx(t,e){Ux=t,Nh=e}function _d(t,e,n,r){let o=jx(t,r,e),i=e[ee],s=r.parent||e[Pe],a=Hx(s,r,e);if(o!=null)if(Array.isArray(n))for(let l=0;l<n.length;l++)o0(i,o,n[l],a,!1);else o0(i,o,n,a,!1);Nh!==void 0&&Nh(i,r,e,n,o)}function Hs(t,e){if(e!==null){let n=e.type;if(n&3)return Be(e,t);if(n&4)return Th(-1,t[e.index]);if(n&8){let r=e.child;if(r!==null)return Hs(t,r);{let o=t[e.index];return qe(o)?Th(-1,o):Re(o)}}else{if(n&128)return Hs(t,e.next);if(n&32)return Gg(e,t)()||Re(t[e.index]);{let r=Gx(t,e);if(r!==null){if(Array.isArray(r))return r[0];let o=fn(t[je]);return Hs(o,r)}else return Hs(t,e.next)}}}return null}function Gx(t,e){if(e!==null){let r=t[je][Pe],o=e.projection;return r.projection[o]}return null}function Th(t,e){let n=de+t+1;if(n<e.length){let r=e[n],o=r[N].firstChild;if(o!==null)return Hs(r,o)}return e[po]}function tm(t,e,n,r,o,i,s){for(;n!=null;){let a=r[se];if(n.type===128){n=n.next;continue}let l=r[n.index],c=n.type;if(s&&e===0&&(l&&Ft(Re(l),r),n.flags|=2),!pd(n))if(c&8)tm(t,e,n.child,r,o,i,!1),di(e,t,a,o,l,n,i,r);else if(c&32){let d=Gg(n,r),u;for(;u=d();)di(e,t,a,o,u,n,i,r);di(e,t,a,o,l,n,i,r)}else c&16?Wx(t,e,r,n,o,i):di(e,t,a,o,l,n,i,r);n=s?n.projectionNext:n.next}}function wd(t,e,n,r,o,i){t.type===3?eT(n,r,e,o,i):tm(n,r,t.firstChild,e,o,i,!1)}function eT(t,e,n,r,o){let s=n[N].firstChild,a=s.next,l=Re(n[s.index]),c=Re(n[a.index]),d=a.index+1,u=n[d];if(e===1||e===0)r!==null&&(u&&u.hasChildNodes()?tn(t,r,u,o,!0):(tn(t,r,l,o,!0),tn(t,r,c,o,!0)));else if(e===2){if(u||(u=document.createDocumentFragment(),n[d]=u),l&&l.parentNode===u)return;let f=l;for(;f!==null;){let h=f.nextSibling;if(u.appendChild(f),f===c)break;f=h}}}function tT(t,e,n){let r=e[ee],o=jx(t,n,e),i=n.parent||e[Pe],s=Hx(i,n,e);Wx(r,0,e,n,o,s)}function Wx(t,e,n,r,o,i){let s=n[je],l=s[Pe].projection[r.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];di(e,t,n[se],o,d,r,i,n)}else{let c=l,d=s[Me];IC(r)&&(c.flags|=128),tm(t,e,c,d,o,i,!0)}}function nT(t,e,n,r,o,i,s){let a=r[po],l=Re(r);if(a!==l&&di(e,t,n,i,a,o,s),(r[Z]&4)===0)for(let c=de;c<r.length;c++){let d=r[c];wd(d[N],d,t,e,i,a)}}function rT(t,e,n,r,o){if(e)o?t.addClass(n,r):t.removeClass(n,r);else{let i=r.indexOf("-")===-1?void 0:nn.DashCase;o==null?t.removeStyle(n,r,i):(typeof o=="string"&&o.endsWith("!important")&&(o=o.slice(0,-10),i|=nn.Important),t.setStyle(n,r,o,i))}}function Dd(t,e,n,r,o,i,s,a,l,c,d){let u=$+r,f=u+o,h=oT(u,f),y=typeof c=="function"?c():c;return h[N]={type:t,blueprint:h,template:n,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i=="function"?i():i,pipeRegistry:typeof s=="function"?s():s,firstChild:null,schemas:l,consts:y,incompleteFirstPass:!1,ssrId:d}}function oT(t,e){let n=[];for(let r=0;r<e;r++)n.push(r<t?null:me);return n}function qx(t){let e=t.tView;return e===null||e.incompleteFirstPass?t.tView=Dd(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):e}function wa(t,e,n,r,o,i,s,a,l,c,d){let u=e.blueprint.slice();return u[tt]=o,u[Z]=r|4|128|8|64|1024,(c!==null||t&&t[Z]&2048)&&(u[Z]|=2048),tf(u),u[Me]=u[_r]=t,u[ye]=n,u[Dt]=s||t&&t[Dt],u[ee]=a||t&&t[ee],u[se]=l||t&&t[se]||null,u[Pe]=i,u[At]=pk(),u[Cr]=d,u[Kp]=c,u[je]=e.type==2?t[je]:u,u}function iT(t,e,n){let r=Be(e,t),o=qx(n),i=t[Dt].rendererFactory,s=Ed(t,wa(t,o,null,nm(n),r,e,null,i.createRenderer(r,n),null,null,null));return t[e.index]=s}function nm(t){let e=16;return t.onPush&&(e=64),e}function Da(t,e,n,r){if(n===0)return-1;let o=e.length;for(let i=0;i<n;i++)e.push(r),t.blueprint.push(r),t.data.push(null);return o}function Ed(t,e){return t[xr]?t[Ss][at]=e:t[xr]=e,t[Ss]=e,e}function p(t=1){Yx(J(),C(),He()+t,!1)}function Yx(t,e,n,r){if(!r)if((e[Z]&3)===3){let i=t.preOrderCheckHooks;i!==null&&Cc(e,i,n)}else{let i=t.preOrderHooks;i!==null&&xc(e,i,0,n)}Cn(n)}var vi;(function(t){t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform"})(vi||(vi={}));function Do(t,e,n,r){let o=H(null);try{let[i,s,a]=t.inputs[n],l=null;(s&vi.SignalBased)!==0&&(l=e[i][Ae]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):a!==null&&(r=a.call(e,r)),t.setInput!==null?t.setInput(e,l,r,n,i):tC(e,l,i,r)}finally{H(o)}}function Zx(t,e,n,r,o){let i=He(),s=r&2;try{Cn(-1),s&&e.length>$&&Yx(t,e,$,!1);let a=s?ue.TemplateUpdateStart:ue.TemplateCreateStart;ge(a,o,n),n(r,o)}finally{Cn(i);let a=s?ue.TemplateUpdateEnd:ue.TemplateCreateEnd;ge(a,o,n)}}function Sd(t,e,n){dT(t,e,n),(n.flags&64)===64&&uT(t,e,n)}function Ti(t,e,n=Be){let r=e.localNames;if(r!==null){let o=e.index+1;for(let i=0;i<r.length;i+=2){let s=r[i+1],a=s===-1?n(e,t):t[s];t[o++]=a}}}function sT(t,e,n,r){let i=r.get(VC,LC)||n===nt.ShadowDom||n===nt.ExperimentalIsolatedShadowDom,s=t.selectRootElement(e,i);return aT(s),s}function aT(t){lT(t)}var lT=()=>null;function cT(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function rm(t,e,n,r,o,i){let s=e[N];if(kd(t,s,e,n,r)){vn(t)&&Qx(e,t.index);return}t.type&3&&(n=cT(n)),om(t,e,n,r,o,i)}function om(t,e,n,r,o,i){if(t.type&3){let s=Be(t,e);r=i!=null?i(r,t.value||"",n):r,r=Kx(n,s,r),o.setProperty(s,n,r)}else t.type&12}function Kx(t,e,n,r=!1){return t==="src"&&(e.tagName==="IMG"||e.tagName==="VIDEO")?n==null?r?n:"":rt(n):n}function Qx(t,e){let n=mt(e,t);n[Z]&16||(n[Z]|=64)}function dT(t,e,n){let r=n.directiveStart,o=n.directiveEnd;vn(n)&&iT(e,n,t.data[r+n.componentOffset]),t.firstCreatePass||Ac(n,e);let i=n.initialInputs;for(let s=r;s<o;s++){let a=t.data[s],l=Js(e,t,s,n);if(Ft(l,e),i!==null&&hT(e,s-r,l,a,n,i),Jt(a)){let c=mt(n.index,e);c[ye]=Js(e,t,s,n)}}}function uT(t,e,n){let r=n.directiveStart,o=n.directiveEnd,i=n.index,s=Dy();try{Cn(i);for(let a=r;a<o;a++){let l=t.data[a],c=e[a];Xl(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&pT(l,c)}}finally{Cn(-1),Xl(s)}}function pT(t,e){t.hostBindings!==null&&t.hostBindings(1,e)}function im(t,e){let n=t.directiveRegistry,r=null;if(n)for(let o=0;o<n.length;o++){let i=n[o];bx(e,i.selectors,!1)&&(r??=[],Jt(i)?r.unshift(i):r.push(i))}return r}function fT(t,e,n,r,o,i){let s=Be(t,e);r=Kx(n,s,r,!0),hd(e[ee],s,i,t.value,n,r,o)}function hT(t,e,n,r,o,i){let s=i[e];if(s!==null)for(let a=0;a<s.length;a+=2){let l=s[a],c=s[a+1];Do(r,n,l,c)}}function Md(t,e,n,r,o){let i=$+n,s=e[N],a=o(s,e,t,r,n);e[i]=a,Xt(t,!0);let l=t.type===2;return l?(cx(e[ee],a,t),(Cy()===0||ni(t))&&Ft(a,e),xy()):Ft(a,e),Os()&&(!l||!pd(t))&&_d(s,e,a,t),t}function Id(t){let e=t;return ff()?Jl():(e=e.parent,Xt(e,!1)),e}function Jx(t,e,n){return(t===null||Jt(t))&&(n=ef(n[e.index])),n[ee]}function sm(t,e){let n=t[se];if(!n)return;let r;try{r=n.get(xn,null)}catch{r=null}r?.(e)}function kd(t,e,n,r,o){let i=t.inputs?.[r],s=t.hostDirectiveInputs?.[r],a=!1;if(s)for(let l=0;l<s.length;l+=2){let c=s[l],d=s[l+1],u=e.data[c];Do(u,n[c],d,o),a=!0}if(i)for(let l of i){let c=n[l],d=e.data[l];Do(d,c,r,o),a=!0}return a}function gT(t,e,n,r,o,i){let s=null,a=null,l=null,c=!1,d=t.directiveToIndex.get(r.type);if(typeof d=="number"?s=d:[s,a,l]=d,a!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,o)){let u=t.hostDirectiveInputs[o];for(let f=0;f<u.length;f+=2){let h=u[f];if(h>=a&&h<=l){let y=e.data[h],w=u[f+1];Do(y,n[h],w,i),c=!0}else if(h>l)break}}return s!==null&&Object.hasOwn(r.inputs,o)&&(Do(r,n[s],o,i),c=!0),c}function mT(t,e){let n=mt(e,t),r=n[N];vT(r,n);let o=n[tt];o!==null&&n[Cr]===null&&(n[Cr]=qC(o,n[se])),ge(ue.ComponentStart);try{Nd(r,n,n[ye])}finally{ge(ue.ComponentEnd,n[ye])}}function vT(t,e){for(let n=e.length;n<t.blueprint.length;n++)e.push(t.blueprint[n])}function Nd(t,e,n){nc(e);try{let r=t.viewQuery;r!==null&&gh(1,r,n);let o=t.template;o!==null&&Zx(t,e,o,1,n),t.firstCreatePass&&(t.firstCreatePass=!1),e[mn]?.finishViewCreation(t),t.staticContentQueries&&KC(t,e),t.staticViewQueries&&gh(2,t.viewQuery,n);let i=t.components;i!==null&&bT(e,i)}catch(r){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),r}finally{e[Z]&=-5,rc()}}function bT(t,e){for(let n=0;n<e.length;n++)mT(t,e[n])}function er(t,e,n,r){let o=H(null);try{let i=e.tView,s=wa(t,i,n,16,null,e,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),a=t[e.index];s[wr]=a;let l=t[mn];return l!==null&&(s[mn]=l.createEmbeddedView(i)),Nd(i,s,n),s}finally{H(o)}}function Nr(t,e){return!e||e.firstChild===null||IC(t)}var c5=new R("");function Eo(t,e,n,r,o=!1){if(t.type===3){let i=t.firstChild,s=i.next,a=Re(e[i.index]),l=Re(e[s.index]),c=a;for(;c!==null&&(r.push(c),c!==l);)c=c.nextSibling;return r}for(;n!==null;){if(n.type===128){n=o?n.projectionNext:n.next;continue}let i=e[n.index];if(i!==null)if(qe(i)){let a=i[po];a!==i[tt]&&r.push(Re(i)),i[Z]&4||Xx(i,r),r.push(a)}else r.push(Re(i));let s=n.type;if(s&8)Eo(t,e,n.child,r);else if(s&32){let a=Gg(n,e),l;for(;l=a();)r.push(l)}else if(s&16){let a=Gx(e,n);if(Array.isArray(a))r.push(...a);else{let l=fn(e[je]);Eo(l[N],l,a,r,!0)}}n=o?n.projectionNext:n.next}return r}function Xx(t,e){for(let n=de;n<t.length;n++){let r=t[n],o=r[N].firstChild;o!==null&&Eo(r[N],r,o,e)}}function e_(t){if(t[uo]!==null){for(let e of t[uo])e.impl.addSequence(e);t[uo].length=0}}var t_=[];function yT(t){return t[Et]??CT(t)}function CT(t){let e=t_.pop()??Object.create(_T);return e.lView=t,e}function xT(t){t.lView[Et]!==t&&(t.lView=null,t_.push(t))}var _T={...ar,consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{vo(t.lView)},consumerOnSignalRead(){this.lView[Et]=this}};function wT(t){let e=t[Et]??Object.create(DT);return e.lView=t,e}var DT={...ar,consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let e=fn(t.lView);for(;e&&!n_(e[N]);)e=fn(e);e&&mo(e)},consumerOnSignalRead(){this.lView[Et]=this}};function n_(t){return t.type!==2}function r_(t){if(t[jn]===null)return;let e=!0;for(;e;){let n=!1;for(let r of t[jn])if(r.dirty&&(n=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),t[jn]===null))return;e=n&&!!(t[Z]&4096)}}var ET=100;function o_(t,e=0){let r=t[Dt].rendererFactory,o=!1;o||r.begin?.();try{ST(t,e)}finally{o||r.end?.()}}function ST(t,e){let n=gf();try{fs(!0),Ah(t,e);let r=0;for(;Ts(t);){if(r===ET)throw new V(103,!1);r++,Ah(t,1)}}finally{fs(n)}}function i_(t,e,n,r){if(Pt(e))return;let o=e[Z],i=!1,s=!1;nc(e);let a=!0,l=null,c=null;i||(n_(t)?(c=yT(e),l=cr(c)):cl()===null?(a=!1,c=wT(e),l=cr(c)):e[Et]&&(dr(e[Et]),e[Et]=null));try{tf(e),mf(t.bindingStartIndex),n!==null&&Zx(t,e,n,2,r);let d=(o&3)===3;if(!i)if(d){let h=t.preOrderCheckHooks;h!==null&&Cc(e,h,null)}else{let h=t.preOrderHooks;h!==null&&xc(e,h,0,null),Tf(e,0)}if(s||MT(e),r_(e),a_(e,0),t.contentQueries!==null&&KC(t,e),!i)if(d){let h=t.contentCheckHooks;h!==null&&Cc(e,h)}else{let h=t.contentHooks;h!==null&&xc(e,h,1),Tf(e,1)}kT(t,e);let u=t.components;u!==null&&c_(e,u,0);let f=t.viewQuery;if(f!==null&&gh(2,f,r),!i)if(d){let h=t.viewCheckHooks;h!==null&&Cc(e,h)}else{let h=t.viewHooks;h!==null&&xc(e,h,2),Tf(e,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),e[ql]){for(let h of e[ql])h();e[ql]=null}i||(e_(e),e[Z]&=-73)}catch(d){s_(e,d,i)}finally{c!==null&&(Qr(c,l),a&&xT(c)),rc()}}function s_(t,e,n){let r=!1,o=e,i=t,s=H(null);try{for(;i!==null;){if(qe(i)){i=i[Me];continue}let a=i[ti];if(a)try{let l=t[je][ye],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:a},u=H(null);try{a(Ef(o),d)}finally{H(u)}r=!0;break}catch(l){o=l}i=i[Me]}}finally{H(s)}if(!r)throw n||vo(t),o}function a_(t,e){for(let n=TC(t);n!==null;n=AC(n))for(let r=de;r<n.length;r++){let o=n[r];l_(o,e)}}function MT(t){for(let e=TC(t);e!==null;e=AC(e)){if(!(e[Z]&2))continue;let n=e[fo];for(let r=0;r<n.length;r++){let o=n[r];mo(o)}}}function IT(t,e,n){ge(ue.ComponentStart);let r=mt(e,t);try{l_(r,n)}finally{ge(ue.ComponentEnd,r[ye])}}function l_(t,e){Yl(t)&&Ah(t,e)}function Ah(t,e){let r=t[N],o=t[Z],i=t[Et],s=!!(e===0&&o&16);if(s||=!!(o&64&&e===0),s||=!!(o&1024),s||=!!(i?.dirty&&ts(i)),s||=!1,i&&(i.dirty=!1),t[Z]&=-5121,s)i_(r,t,r.template,t[ye]);else if(o&4096){let a=H(null);try{try{r_(t)}catch(c){s_(t,c,!1)}a_(t,1);let l=r.components;l!==null&&c_(t,l,1),e_(t)}finally{H(a)}}}function c_(t,e,n){for(let r=0;r<e.length;r++)IT(t,e[r],n)}function kT(t,e){let n=t.hostBindingOpCodes;if(n!==null)try{for(let r=0;r<n.length;r++){let o=n[r];if(o<0)Cn(~o);else{let i=o,s=n[++r],a=n[++r];wy(s,i);let l=e[i];ge(ue.HostBindingsUpdateStart,l);try{a(2,l)}finally{ge(ue.HostBindingsUpdateEnd,l)}}}}finally{Cn(-1)}}function am(t,e){let n=gf()?64:1088;for(t[Dt].changeDetectionScheduler?.notify(e);t;){t[Z]|=n;let r=fn(t);if(Dr(t)&&!r)return t;t=r}return null}function lm(t,e,n,r){return[t,!0,0,e,null,r,null,n,null,null]}function d_(t,e){let n=de+e;if(n<t.length)return t[n]}function En(t,e,n,r=!0){let o=e[N];if(NT(o,e,t,n),r){let s=Th(n,t),a=e[ee],l=a.parentNode(t[po]);l!==null&&KN(o,t[Pe],a,e,l,s)}let i=e[Cr];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function So(t,e){let n=sa(t,e);return n!==void 0&&_a(n[N],n),n}function sa(t,e){if(t.length<=de)return;let n=de+e,r=t[n];if(r){let o=r[wr];o!==null&&o!==t&&em(o,r),e>0&&(t[n-1][at]=r[at]);let i=xs(t,de+e);Lx(r[N],r);let s=i[mn];s!==null&&s.detachView(i[N]),r[Me]=null,r[at]=null,r[Z]&=-129}return r}function NT(t,e,n,r){let o=de+r,i=n.length;r>0&&(n[o-1][at]=e),r<i-de?(e[at]=n[o],Up(n,de+r,e)):(n.push(e),e[at]=null),e[Me]=n;let s=e[wr];s!==null&&n!==s&&u_(s,e);let a=e[mn];a!==null&&a.insertView(t),Zl(e),e[Z]|=128}function u_(t,e){let n=t[fo],r=e[Me];if(Ke(r))t[Z]|=2;else{let o=r[Me][je];e[je]!==o&&(t[Z]|=2)}n===null?t[fo]=[e]:n.push(e)}var Yn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let e=this._lView,n=e[N];return Eo(n,e,n.firstChild,[])}constructor(e,n){this._lView=e,this._cdRefInjectingView=n}get context(){return this._lView[ye]}set context(e){this._lView[ye]=e}get destroyed(){return Pt(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[Me];if(qe(e)){let n=e[Ms],r=n?n.indexOf(this):-1;r>-1&&(sa(e,r),xs(n,r))}this._attachedToViewContainer=!1}_a(this._lView[N],this._lView)}onDestroy(e){ri(this._lView,e)}markForCheck(){am(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Z]&=-129}reattach(){Zl(this._lView),this._lView[Z]|=128}detectChanges(){this._lView[Z]|=1024,o_(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new V(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Dr(this._lView),n=this._lView[wr];n!==null&&!e&&em(n,this._lView),Vx(this._lView[N],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new V(902,!1);this._appRef=e;let n=Dr(this._lView),r=this._lView[wr];r!==null&&!n&&u_(r,this._lView),Zl(this._lView)}};var Tr=class{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=TT;constructor(e,n,r){this._declarationLView=e,this._declarationTContainer=n,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,n){return this.createEmbeddedViewImpl(e,n)}createEmbeddedViewImpl(e,n,r){let o=er(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:n,dehydratedView:r});return new Yn(o)}};function TT(){return Td(X(),C())}function Td(t,e){return t.type&4?new Tr(e,t,Mi(t,e)):null}function p_(t,e,n){let r=e.insertBeforeIndex,o=Array.isArray(r)?r[0]:r;return o===null?$x(t,e,n):Re(n[o])}function f_(t,e,n,r,o){let i=e.insertBeforeIndex;if(Array.isArray(i)){let s=r,a=null;if(e.type&3||(a=s,s=o),s!==null&&e.componentOffset===-1)for(let l=1;l<i.length;l++){let c=n[i[l]];tn(t,s,c,a,!1)}}}function Pr(t,e,n,r,o){let i=t.data[e];if(i===null)i=cm(t,e,n,r,o),_y()&&(i.flags|=32);else if(i.type&64){i.type=n,i.value=r,i.attrs=o;let s=oi();i.injectorIndex=s===null?-1:s.injectorIndex}return Xt(i,!0),i}function cm(t,e,n,r,o){let i=pf(),s=ff(),a=s?i:i&&i.parent,l=t.data[e]=Oh(t,a,n,e,r,o);return AT(t,l,i,s),l}function AT(t,e,n,r){t.firstChild===null&&(t.firstChild=e),n!==null&&(r?n.child==null&&e.parent!==null&&(n.child=e):n.next===null&&(n.next=e,e.prev=n))}function Oh(t,e,n,r,o,i){let s=e?e.injectorIndex:-1,a=0;return af()&&(a|=128),{type:n,index:r,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:o,namespace:xf(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function h_(t,e){if(t.push(e),t.length>1)for(let n=t.length-2;n>=0;n--){let r=t[n];g_(r)||OT(r,e)&&PT(r)===null&&RT(r,e.index)}}function g_(t){return!(t.type&64)}function OT(t,e){return g_(e)||t.index>e.index}function PT(t){let e=t.insertBeforeIndex;return Array.isArray(e)?e[0]:e}function RT(t,e){let n=t.insertBeforeIndex;Array.isArray(n)?n[0]=e:(zx(p_,f_),t.insertBeforeIndex=e)}var FT=ce({currentCaseLViewIndex:ce}),d5=ce({tView:ce});function zs(t,e){let n=t.data[e];return n===null||typeof n=="string"?null:Object.hasOwn(n,FT)?n:n.value}function LT(t,e,n){let r=t.data[e];r===null?t.data[e]=n:r.value=n}function VT(t,e){let n=t.insertBeforeIndex;n===null?(zx(p_,f_),n=t.insertBeforeIndex=[null,e]):n.push(e)}function jT(t,e,n){let r=cm(t,n,64,null,null);return h_(e,r),r}function Ad(t,e){let n=e[t.currentCaseLViewIndex];return n===null?n:n<0?~n:n}function BT(t){return t>>>17}function HT(t){return(t&131070)>>>1}function $T(t,e,n){if(e>32767||n>65535)throw new Error("ICU node index out of range (too many nodes in ICU case)");return t|e<<17|n<<1}function UT(t){return t===-1}function m_(t,e,n){t.index=0;let r=Ad(e,n);r!==null?t.removes=e.remove[r]:t.removes=he}function Ph(t){if(t.index<t.removes.length){let e=t.removes[t.index++];if(e>0)return t.lView[e];{t.stack.push(t.index,t.removes);let n=~e,r=t.lView[N].data[n];return m_(t,r,t.lView),Ph(t)}}else return t.stack.length===0?(t.lView=void 0,null):(t.removes=t.stack.pop(),t.index=t.stack.pop(),Ph(t))}function zT(){let t={stack:[],index:-1};function e(n,r){for(t.lView=r;t.stack.length;)t.stack.pop();return m_(t,n.value,r),Ph.bind(null,t)}return e}function GT(t,e){let n=t.createNodeIterator(e,NodeFilter.SHOW_COMMENT,{acceptNode:WT}),r,o=new Map;for(;r=n.nextNode();){let i="ngh=",s=r?.textContent,a=s?.indexOf(i)??-1;if(a>-1){let l=s.substring(a+i.length).trim();o.set(l,r)}}return o}function WT(t){return t.textContent?.trimStart().startsWith("ngh=")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}var qT=()=>{};function YT(t,e,n,r){qT(t,e,n,r)}var ZT=()=>{};function KT(t,e,n){ZT(t,e,n)}function QT(t){let e=t[Cr];if(e){let{i18nNodes:n,dehydratedIcuData:r}=e;if(n&&r){let o=t[ee];for(let i of r.values())JT(o,n,i)}e.i18nNodes=void 0,e.dehydratedIcuData=void 0}}function JT(t,e,n){for(let r of n.node.cases[n.case]){let o=e.get(r.index-$);o&&ba(t,o,!1)}}function v_(t){let e=t[$n]??[],r=t[Me][ee],o=[];for(let i of e)i.data[Eg]!==void 0?o.push(i):b_(i,r);t[$n]=o}function XT(t){let{lContainer:e}=t,n=e[$n];if(n===null)return;let o=e[Me][ee];for(let i of n)b_(i,o)}function b_(t,e){let n=0,r=t.firstChild;if(r){let o=t.data[Dg];for(;n<o;){let i=Cg(r);ba(e,r,!1),r=i,n++}}}function Od(t){v_(t);let e=t[tt];Ke(e)&&aa(e);for(let n=de;n<t.length;n++)aa(t[n])}function aa(t){QT(t);let e=t[N];for(let n=$;n<e.bindingStartIndex;n++)if(qe(t[n])){let r=t[n];Od(r)}else Ke(t[n])&&aa(t[n])}function y_(t){let e=t._views;for(let n of e){let r=YC(n);r!==null&&r[tt]!==null&&(Ke(r)?aa(r):Od(r))}}function eA(t,e,n,r){t!==null&&(n.cleanup(e),Od(t.lContainer),y_(r))}var tA=()=>null,nA=()=>null;function Uc(t,e){return tA(t,e)}function dm(t,e,n){return nA(t,e,n)}var C_=class{},Mo=class{},St=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>rA()};function rA(){let t=C(),e=X(),n=mt(e.index,t);return(Ke(n)?n:t)[ee]}var zc=class t{static \u0275prov=W({token:t,providedIn:"root",factory:()=>null})},oA=Symbol("RENDER"),x_=Symbol("ON_DESTROY"),__=Symbol("CONTENT_ADAPTER"),w_=Symbol("GET_CONTEXT");function D_(t){return t.ngModule!==void 0}function yo(t){return!!ys(t)}function mc(t){return!!Bn(t)}function c0(t){return!!Kt(t)}function Gs(t){return!!We(t)}var Rh=class{ownerNgModule=new WeakMap;ngModulesWithSomeUnresolvedDecls=new Set;ngModulesScopeCache=new WeakMap;standaloneComponentsScopeCache=new WeakMap;resolveNgModulesDecls(){if(this.ngModulesWithSomeUnresolvedDecls.size!==0){for(let e of this.ngModulesWithSomeUnresolvedDecls){let n=ys(e);if(n?.declarations)for(let r of Bs(n.declarations))Gs(r)&&this.ownerNgModule.set(r,e)}this.ngModulesWithSomeUnresolvedDecls.clear()}}getComponentDependencies(e,n){this.resolveNgModulesDecls();let r=We(e);if(r===null)throw new Error(`Attempting to get component dependencies for a type that is not a component: ${e}`);if(r.standalone){let o=this.getStandaloneComponentScope(e,n);return o.compilation.isPoisoned?{dependencies:[]}:{dependencies:[...o.compilation.directives,...o.compilation.pipes,...o.compilation.ngModules]}}else{if(!this.ownerNgModule.has(e))return{dependencies:[]};let o=this.getNgModuleScope(this.ownerNgModule.get(e));return o.compilation.isPoisoned?{dependencies:[]}:{dependencies:[...o.compilation.directives,...o.compilation.pipes]}}}registerNgModule(e,n){if(!yo(e))throw new Error(`Attempting to register a Type which is not NgModule as NgModule: ${e}`);this.ngModulesWithSomeUnresolvedDecls.add(e)}clearScopeCacheFor(e){this.ngModulesScopeCache.delete(e),this.standaloneComponentsScopeCache.delete(e)}getNgModuleScope(e){if(this.ngModulesScopeCache.has(e))return this.ngModulesScopeCache.get(e);let n=this.computeNgModuleScope(e);return this.ngModulesScopeCache.set(e,n),n}computeNgModuleScope(e){let n=jl(e),r={exported:{directives:new Set,pipes:new Set},compilation:{directives:new Set,pipes:new Set}};for(let o of Bs(n.imports))if(yo(o)){let i=this.getNgModuleScope(o);Mr(i.exported.directives,r.compilation.directives),Mr(i.exported.pipes,r.compilation.pipes)}else if(Qo(o))if(c0(o)||Gs(o))r.compilation.directives.add(o);else if(mc(o))r.compilation.pipes.add(o);else throw new V(980,"The standalone imported type is neither a component nor a directive nor a pipe");else{r.compilation.isPoisoned=!0;break}if(!r.compilation.isPoisoned)for(let o of Bs(n.declarations)){if(yo(o)||Qo(o)){r.compilation.isPoisoned=!0;break}mc(o)?r.compilation.pipes.add(o):r.compilation.directives.add(o)}for(let o of Bs(n.exports))if(yo(o)){let i=this.getNgModuleScope(o);Mr(i.exported.directives,r.exported.directives),Mr(i.exported.pipes,r.exported.pipes),Mr(i.exported.directives,r.compilation.directives),Mr(i.exported.pipes,r.compilation.pipes)}else mc(o)?r.exported.pipes.add(o):r.exported.directives.add(o);return r}getStandaloneComponentScope(e,n){if(this.standaloneComponentsScopeCache.has(e))return this.standaloneComponentsScopeCache.get(e);let r=this.computeStandaloneComponentScope(e,n);return this.standaloneComponentsScopeCache.set(e,r),r}computeStandaloneComponentScope(e,n){let r={compilation:{directives:new Set([e]),pipes:new Set,ngModules:new Set}};for(let o of Qt(n??[])){let i=fe(o);if(i&&yo(i)){r.compilation.ngModules.add(i);let s=this.getNgModuleScope(i);if(s.exported.isPoisoned)return r.compilation.isPoisoned=!0,r;Mr(s.exported.directives,r.compilation.directives),Mr(s.exported.pipes,r.compilation.pipes)}else if(i&&Qo(i))if(mc(i))r.compilation.pipes.add(i);else if(c0(i)||Gs(i))r.compilation.directives.add(i);else return r.compilation.isPoisoned=!0,r;else return r.compilation.isPoisoned=!0,r}return r}isOrphanComponent(e){let n=We(e);return!n||n.standalone?!1:(this.resolveNgModulesDecls(),!this.ownerNgModule.has(e))}};function Mr(t,e){for(let n of t)e.add(n)}var bi=new Rh;function E_(t){return t.debugInfo?.className||t.type.name||null}var wc={},kr=class{injector;parentInjector;constructor(e,n){this.injector=e,this.parentInjector=n}get(e,n,r){let o=this.injector.get(e,wc,r);return o!==wc||n===wc?o:this.parentInjector.get(e,n,r)}};function um(t){return Pd(t)?Array.isArray(t)||!(t instanceof Map)&&Symbol.iterator in t:!1}function S_(t,e){if(Array.isArray(t))for(let n=0;n<t.length;n++)e(t[n]);else{let n=t[Symbol.iterator](),r;for(;!(r=n.next()).done;)e(r.value)}}function Pd(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function rn(t,e,n){return t[e]=n}function Ai(t,e){return t[e]}function Te(t,e,n){if(n===me)return!1;let r=t[e];return Object.is(r,n)?!1:(t[e]=n,!0)}function Io(t,e,n,r){let o=Te(t,e,n);return Te(t,e+1,r)||o}function Rd(t,e,n,r,o){let i=Io(t,e,n,r);return Te(t,e+2,o)||i}function Ut(t,e,n,r,o,i){let s=Io(t,e,n,r);return Io(t,e+2,o,i)||s}function pi(t,e,n){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&kk(o,i);let s=vn(t)?mt(t.index,e):e;am(s,5);let a=e[ye],l=d0(e,a,n,o),c=r.__ngNextListenerFn__;for(;c;)l=d0(e,a,c,o)&&l,c=c.__ngNextListenerFn__;return l}}function d0(t,e,n,r){let o=H(null);try{return ge(ue.OutputStart,e,n),n(r)!==!1}catch(i){return sm(t,i),!1}finally{ge(ue.OutputEnd,e,n),H(o)}}function M_(t,e,n,r,o,i,s,a){let l=ni(t),c=!1,d=null;if(!r&&l&&(d=sA(e,n,i,t.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=s,d.__ngLastListenerFn__=s,c=!0}else{let u=Be(t,n),f=r?r(u):u;Tk(n,f,i,a),r||(a.__ngNativeEl__=u);let h=o.listen(f,i,a);if(!iA(i)){let y=r?w=>r(Re(w[t.index])):t.index;I_(y,e,n,i,a,h,!1)}}return c}function iA(t){return t.startsWith("animation")||t.startsWith("transition")}function sA(t,e,n,r){let o=t.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let s=o[i];if(s===n&&o[i+1]===r){let a=e[ei],l=o[i+2];return a&&a.length>l?a[l]:null}typeof s=="string"&&(i+=2)}return null}function I_(t,e,n,r,o,i,s){let a=e.firstCreatePass?of(e):null,l=rf(n),c=l.length;l.push(o,i),a&&a.push(r,t,c,(c+1)*(s?-1:1))}function u0(t,e,n,r,o){let i=null,s=null,a=null,l=!1,c=t.directiveToIndex.get(n.type);if(typeof c=="number"?i=c:[i,s,a]=c,s!==null&&a!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,r)){let d=t.hostDirectiveOutputs[r];for(let u=0;u<d.length;u+=2){let f=d[u];if(f>=s&&f<=a)l=!0,Gc(t,e,f,d[u+1],r,o);else if(f>a)break}}return Object.hasOwn(n.outputs,r)&&(l=!0,Gc(t,e,i,r,r,o)),l}function Gc(t,e,n,r,o,i){let s=e[n],a=e[N],c=a.data[n].outputs[r],u=s[c].subscribe(i);I_(t.index,a,e,o,i,u,!0)}function Ue(){aA()}function aA(){let t=C(),e=J(),n=X();if(e.firstCreatePass&&cA(e,n),n.controlDirectiveIndex===-1)return;ot("NgSignalForms");let r=t[n.controlDirectiveIndex];e.data[n.controlDirectiveIndex].controlDef.create(r,new Wc(t,e,n))}function ze(){lA()}function lA(){let t=C(),e=J(),n=Rt();if(n.controlDirectiveIndex===-1)return;let r=e.data[n.controlDirectiveIndex].controlDef,o=t[n.controlDirectiveIndex];r.update(o,new Wc(t,e,n))}var Wc=class{lView;tView;tNode;hasPassThrough;constructor(e,n,r){this.lView=e,this.tView=n,this.tNode=r,this.hasPassThrough=!!(r.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Be(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(e,n){let r=this.tView.data[this.tNode.customControlIndex];u0(this.tNode,this.lView,r,e,pi(this.tNode,this.lView,n))}listenToCustomControlModel(e){let n=this.tNode.flags&1024?"valueChange":"checkedChange",r=this.tView.data[this.tNode.customControlIndex];u0(this.tNode,this.lView,r,n,pi(this.tNode,this.lView,e))}setInputOnDirectives(e,n,r){let o=this.tNode.inputs?.[e],i=this.tNode.hostDirectiveInputs?.[e];if(!o&&!i)return!1;let s=!1;if(o)for(let a of o){if(a===this.tNode.controlDirectiveIndex)continue;let l=this.lView[a],c=this.tView.data[a];(!r||r(f0(l,c,e),l))&&(Do(c,l,e,n),s=!0)}if(i)for(let a=0;a<i.length;a+=2){let l=i[a];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=i[a+1],u=this.tView.data[l];(!r||r(f0(c,u,e),c))&&(Do(u,c,d,n),s=!0)}return s}setCustomControlModelInput(e){let n=this.tView.data[this.tNode.customControlIndex],r=this.tNode.flags&1024?"value":"checked";gT(this.tNode,this.tView,this.lView,n,r,e)}customControlHasInput(e){if(this.tNode.customControlIndex===-1)return!1;let n=this.tView.data[this.tNode.customControlIndex];return(n.signalFormsInputPresence??=this._buildCustomControlInputCache(n))[e]===!0}_buildCustomControlInputCache(e){let n={};for(let r in e.inputs)n[r]=!0;if(e.hostDirectives!==null){let r=[...e.hostDirectives];for(;r.length>0;){let o=r.shift();if(typeof o!="function"){for(let s in o.inputs)n[o.inputs[s]]=!0;let i=p0(o.directive);i!==null&&r.push(...i);continue}for(let i of o()){if(typeof i=="function")continue;if(i.inputs)for(let a=0;a<i.inputs.length;a+=2){let l=i.inputs[a+1]||i.inputs[a];n[l]=!0}let s=p0(i.directive);s!==null&&r.push(...s)}}}return n}};function p0(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function f0(t,e,n){if(!e.inputs||!Object.hasOwn(e.inputs,n))return;let[r,o]=e.inputs[n];if((o&vi.SignalBased)!==0){let s=t[r][Ae];return s.value===Di?void 0:s.value}return t[r]}function cA(t,e,n){for(let o=e.directiveStart;o<e.directiveEnd;o++)if(t.data[o].controlDef){e.controlDirectiveIndex=o;break}if(e.controlDirectiveIndex===-1)return;let r=t.data[e.controlDirectiveIndex].controlDef;if(r.passThroughInput&&(e.inputs?.[r.passThroughInput]?.length??0)>1){e.flags|=4096;return}dA(t,e)}function dA(t,e){for(let n=e.directiveStart;n<e.directiveEnd;n++){let r=t.data[n];if(!(e.directiveToIndex&&!e.directiveToIndex.has(r.type))){if(h0(r,"value")){e.flags|=1024,e.customControlIndex=n;return}if(h0(r,"checked")){e.flags|=2048,e.customControlIndex=n;return}}}if(e.hostDirectiveInputs!==null&&e.hostDirectiveOutputs!==null&&e.directiveToIndex!==null){let n=(r,o)=>{let i=e.hostDirectiveInputs[r],s=e.hostDirectiveOutputs[r+"Change"];if(!i||!s)return!1;for(let a=0;a<i.length;a+=2){let l=i[a];for(let c=0;c<s.length;c+=2){let d=s[c];if(l===d)for(let u of e.directiveToIndex.values()){if(!Array.isArray(u))continue;let[f,h,y]=u;if(l>=h&&l<=y)return e.flags|=o,e.customControlIndex=f,!0}}}return!1};if(n("value",1024)||n("checked",2048))return}}function h0(t,e){return uA(t,e)&&pA(t,e+"Change")}function uA(t,e){return e in t.inputs}function pA(t,e){return e in t.outputs}var Fh=Symbol("BINDING");var Po=new R("");function qc(t,e,n){let r=n?t.styles:null,o=n?t.classes:null,i=0;if(e!==null)for(let s=0;s<e.length;s++){let a=e[s];if(typeof a=="number")i=a;else if(i==1)o=Rl(o,a);else if(i==2){let l=a,c=e[++s];r=Rl(r,l+": "+c+";")}}n?t.styles=r:t.stylesWithoutHost=r,n?t.classes=o:t.classesWithoutHost=o}function U(t,e=0){let n=C();if(n===null)return Q(t,e);let r=X();return mg(r,n,fe(t),e)}function k_(){let t="invalid";throw new Error(t)}function N_(t,e,n,r,o){let i=r===null?null:{"":-1},s=o(t,n);if(s!==null){let a=s,l=null,c=null;for(let d of s)if(d.resolveHostDirectives!==null){[a,l,c]=d.resolveHostDirectives(s);break}gA(t,e,n,a,i,l,c)}i!==null&&r!==null&&fA(n,r,i)}function fA(t,e,n){let r=t.localNames=[];for(let o=0;o<e.length;o+=2){let i=n[e[o+1]];if(i==null)throw new V(-301,!1);r.push(e[o],i)}}function hA(t,e,n){e.componentOffset=n,(t.components??=[]).push(e.index)}function gA(t,e,n,r,o,i,s){let a=r.length,l=null;for(let f=0;f<a;f++){let h=r[f];l===null&&Jt(h)&&(l=h,hA(t,n,f)),nh(Ac(n,e),t,h.type)}xA(n,t.data.length,a),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let f=0;f<a;f++){let h=r[f];h.providersResolver&&h.providersResolver(h)}let c=!1,d=!1,u=Da(t,e,a,null);a>0&&(n.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=r[f];if(n.mergedAttrs=gi(n.mergedAttrs,h.hostAttrs),vA(t,n,e,u,h),CA(u,h,o),s!==null&&s.has(h)){let[w,A]=s.get(h);n.directiveToIndex.set(h.type,[u,w+n.directiveStart,A+n.directiveStart])}else(i===null||!i.has(h))&&n.directiveToIndex.set(h.type,u);h.contentQueries!==null&&(n.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(n.flags|=64);let y=h.type.prototype;!c&&(y.ngOnChanges||y.ngOnInit||y.ngDoCheck)&&((t.preOrderHooks??=[]).push(n.index),c=!0),!d&&(y.ngOnChanges||y.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(n.index),d=!0),u++}mA(t,n,i)}function mA(t,e,n){for(let r=e.directiveStart;r<e.directiveEnd;r++){let o=t.data[r];if(n===null||!n.has(o))g0(0,e,o,r),g0(1,e,o,r),v0(e,r,!1);else{let i=n.get(o);m0(0,e,i,r),m0(1,e,i,r),v0(e,r,!0)}}}function g0(t,e,n,r){let o=t===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s;t===0?(s=e.inputs??={},T_(e,i)):s=e.outputs??={},s[i]??=[],s[i].push(r)}}function m0(t,e,n,r){let o=t===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s=o[i],a;t===0?(a=e.hostDirectiveInputs??={},T_(e,s)):a=e.hostDirectiveOutputs??={},a[s]??=[],a[s].push(r,i)}}function T_(t,e){e==="class"?t.flags|=8:e==="style"&&(t.flags|=16)}function v0(t,e,n){let{attrs:r,inputs:o,hostDirectiveInputs:i}=t;if(r===null||!n&&o===null||n&&i===null||zg(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let s=null,a=0;for(;a<r.length;){let l=r[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!n&&Object.hasOwn(o,l)){let c=o[l];for(let d of c)if(d===e){s??=[],s.push(l,r[a+1]);break}}else if(n&&Object.hasOwn(i,l)){let c=i[l];for(let d=0;d<c.length;d+=2)if(c[d]===e){s??=[],s.push(c[d+1],r[a+1]);break}}a+=2}t.initialInputs??=[],t.initialInputs.push(s)}function vA(t,e,n,r,o){t.data[r]=o;let i=o.factory||(o.factory=gr(o.type,!0)),s=new _o(i,Jt(o),U,null);t.blueprint[r]=s,n[r]=s,bA(t,e,r,Da(t,n,o.hostVars,me),o)}function bA(t,e,n,r,o){let i=o.hostBindings;if(i){let s=t.hostBindingOpCodes;s===null&&(s=t.hostBindingOpCodes=[]);let a=~e.index;yA(s)!=a&&s.push(a),s.push(n,r,i)}}function yA(t){let e=t.length;for(;e>0;){let n=t[--e];if(typeof n=="number"&&n<0)return n}return 0}function CA(t,e,n){if(n){if(e.exportAs)for(let r=0;r<e.exportAs.length;r++)n[e.exportAs[r]]=t;Jt(e)&&(n[""]=t)}}function xA(t,e,n){t.flags|=1,t.directiveStart=e,t.directiveEnd=e+n,t.providerIndexes=e}function pm(t,e,n,r,o,i,s,a){let l=e[N],c=l.consts,d=Qe(c,s),u=Pr(l,t,n,r,d);return i&&N_(l,e,u,Qe(c,a),o),u.mergedAttrs=gi(u.mergedAttrs,u.attrs),u.attrs!==null&&qc(u,u.attrs,!1),u.mergedAttrs!==null&&qc(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function fm(t,e){oC(t,e),Jp(e)&&t.queries.elementEnd(e)}function A_(t,e,n,r,o,i){let s=e.consts,a=Qe(s,o),l=Pr(e,t,n,r,a);if(l.mergedAttrs=gi(l.mergedAttrs,l.attrs),i!=null){let c=Qe(s,i);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&qc(l,l.attrs,!1),l.mergedAttrs!==null&&qc(l,l.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,l),l}var js=void 0;function _A(t){let e=Math.floor(Math.abs(t)),n=t.toString().replace(/^[^.]*\.?/,"").length;return e===1&&n===0?1:5}var wA=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],js,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],js,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",js,js,js],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",_A],jf=Object.create(null);function hm(t){let e=DA(t),n=b0(e);if(n)return n;let r=e.split("-")[0];if(n=b0(r),n)return n;if(r==="en")return wA;throw new V(701,!1)}function Fd(t){return hm(t)[gm.PluralCase]}function b0(t){if(!(t in jf)){let e=Ve.ng&&Ve.ng.common&&Ve.ng.common.locales&&Ve.ng.common.locales[t];return e!==void 0&&(jf[t]=e),e}return jf[t]}var gm={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function DA(t){return t.toLowerCase().replace(/_/g,"-")}var EA=["zero","one","two","few","many"];function SA(t,e){let n=Fd(e)(parseInt(t,10)),r=EA[n];return r!==void 0?r:"other"}var mm="en-US",MA="USD";function IA(){return typeof $localize<"u"&&$localize.locale||mm}var Oi=new R("",{factory:()=>D(Oi,{optional:!0,skipSelf:!0})||IA()}),O_=new R("",{factory:()=>MA}),kA=new R(""),NA=new R(""),Lh;(function(t){t[t.Error=0]="Error",t[t.Warning=1]="Warning",t[t.Ignore=2]="Ignore"})(Lh||(Lh={}));var P_=typeof ShadowRoot<"u",TA=typeof Document<"u";function AA(t){return Object.keys(t).map(e=>{let[n,r,o]=t[e],i={propName:n,templateName:e,isSignal:(r&vi.SignalBased)!==0};return o&&(i.transform=o),i})}function OA(t){return Object.keys(t).map(e=>({propName:t[e],templateName:e}))}function PA(t,e,n){let r=e instanceof xt?e:e?.injector;return r&&t.getStandaloneInjector!==null&&(r=t.getStandaloneInjector(r)||r),r?new kr(n,r):n}function RA(t){let e=t.get(Mo,null);if(e===null)throw new V(407,!1);let n=t.get(zc,null),r=t.get(hn,null),o=t.get(Xn,null,{optional:!0});return{rendererFactory:e,sanitizer:n,changeDetectionScheduler:r,ngReflect:!1,tracingService:o,locale:t.get(Oi,mm)}}function FA(t,e,n){let r=R_(t);return jg(e,r,r==="svg"?mr:r==="math"?Is:n)}function LA(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new V(905,!1)}function R_(t){return(t.selectors[0][0]||"div").toLowerCase()}var la=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=AA(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=OA(this.componentDef.outputs),this.cachedOutputs}constructor(e,n){this.componentDef=e,this.ngModule=n,this.componentType=e.type,this.selector=_N(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!n}create(e,n,r,o,i,s,a,l){ge(ue.DynamicComponentStart);let c=H(null);try{let d=this.componentDef,u=PA(d,o||this.ngModule,e),f=RA(u),h=f.tracingService;return h&&h.componentCreate?h.componentCreate(E_(d),()=>this.createComponentRef(f,u,n,r,i,s,a,l)):this.createComponentRef(f,u,n,r,i,s,a,l)}finally{H(c)}}createComponentRef(e,n,r,o,i,s,a,l){let c=this.componentDef,d=VA(o,c,s,i,l),u=e.rendererFactory.createRenderer(null,c),f=o?sT(u,o,c.encapsulation,n):FA(c,u,a??null);LA(f);let h=n.get(Po,null),y=jA(f,()=>n.get(Ie,null)??Ii());h&&h.addHost(y);let w=s?.some(y0)||i?.some(G=>typeof G!="function"&&G.bindings.some(y0)),A=wa(null,d,null,512|nm(c),null,null,e,u,n,null,qC(f,n,!0));h&&P_&&y instanceof ShadowRoot&&ri(A,()=>{h.removeHost(y)}),A[$]=f,nc(A);let B=null;try{let G=pm($,A,2,"#host",()=>d.directiveRegistry,!0,0);cx(u,f,G),Ft(f,A),Sd(d,A,G),Tg(d,G,A),fm(d,G),r!==void 0&&HA(G,this.ngContentSelectors,r),B=mt(G.index,A),A[ye]=B[ye],Nd(d,A,null)}catch(G){throw B!==null&&sh(B),sh(A),G}finally{ge(ue.DynamicComponentEnd),rc()}return new Yc(this.componentType,A,!!w)}};function VA(t,e,n,r,o){let i=t?["ng-version","22.3.0"]:wN(e.selectors[0]),s=null,a=null,l=0;if(n)for(let u of n)l+=u[Fh].requiredVars,u.create&&(u.targetIdx=0,(s??=[]).push(u)),u.update&&(u.targetIdx=0,(a??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let f=r[u];if(typeof f!="function")for(let h of f.bindings){l+=h[Fh].requiredVars;let y=u+1;h.create&&(h.targetIdx=y,(s??=[]).push(h)),h.update&&(h.targetIdx=y,(a??=[]).push(h))}}let c=[e];if(r)for(let u of r){let f=typeof u=="function"?u:u.type,h=Kt(f);c.push(h)}return Dd(0,null,BA(s,a),1,l,c,null,null,null,[i],null)}function jA(t,e){let n=t.getRootNode?.();return TA&&n instanceof Document?n.head:n&&P_&&n instanceof ShadowRoot?n:e().head}function BA(t,e){return!t&&!e?null:n=>{if(n&1&&t)for(let r of t)r.create();if(n&2&&e)for(let r of e)r.update()}}function y0(t){let e=t[Fh].kind;return e==="input"||e==="twoWay"}var Yc=class extends C_{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,n,r){super(),this._rootLView=n,this._hasInputBindings=r,this._tNode=go(n[N],$),this.location=Mi(this._tNode,n),this.instance=mt(this._tNode.index,n)[ye],this.hostView=this.changeDetectorRef=new Yn(n,void 0),this.componentType=e}setInput(e,n){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),n))return;let o=this._rootLView,i=kd(r,o[N],o,e,n);this.previousInputValues.set(e,n);let s=mt(r.index,o);am(s,1)}get injector(){return new ut(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function HA(t,e,n){let r=t.projection=[];for(let o=0;o<e.length;o++){let i=n[o];r.push(i!=null&&i.length?Array.from(i):null)}}var Ar=class{static __NG_ELEMENT_ID__=$A};function $A(){let t=X();return F_(t,C())}var Vh=class t extends Ar{_lContainer;_hostTNode;_hostLView;constructor(e,n,r){super(),this._lContainer=e,this._hostTNode=n,this._hostLView=r}get element(){return Mi(this._hostTNode,this._hostLView)}get injector(){return new ut(this._hostTNode,this._hostLView)}get parentInjector(){let e=gg(this._hostTNode,this._hostLView);if(lC(e)){let n=Nc(e,this._hostLView),r=kc(e),o=n[N].data[r+8];return new ut(o,n)}else return new ut(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let n=C0(this._lContainer);return n!==null&&n[e]||null}get length(){return this._lContainer.length-de}createEmbeddedView(e,n,r){let o,i,s;typeof r=="number"?o=r:r!=null&&(o=r.index,i=r.injector,s=r.onError);let a=Uc(this._lContainer,e.ssrId),l=e.createEmbeddedViewImpl(n||{},i,a);return s&&(l._lView[ti]=s),this.insertImpl(l,o,Nr(this._hostTNode,a)),l}createComponent(e,n,r,o,i,s,a){let l,c,d=n||{};l=d.index,r=d.injector,o=d.projectableNodes,i=d.environmentInjector||d.ngModuleRef,s=d.directives,a=d.bindings,c=d.onError;let u=new la(We(e)),f=r||this.parentInjector;if(!i&&u.ngModule==null){let G=this.parentInjector.get(xt,null);G&&(i=G)}let h=We(u.componentType??{}),y=Uc(this._lContainer,h?.id??null),w=y?.firstChild??null,A=u.create(f,o,w,i,s,a,this._getHostElementNamespace());return c&&(A.hostView._lView[ti]=c),this.insertImpl(A.hostView,l,Nr(this._hostTNode,y)),A}_getHostElementNamespace(){if(this._hostTNode.type&2){let e=this._hostTNode.parent??this._hostLView[Pe];return e!==null&&e.type&2&&typeof e.value=="string"&&e.value.toLowerCase()==="foreignobject"?null:e?.namespace??null}return this._hostTNode.namespace}insert(e,n){return this.insertImpl(e,n,!0)}insertImpl(e,n,r){let o=e._lView;if(by(o)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=o[Me],c=new t(l,l[Pe],l[Me]);c.detach(c.indexOf(e))}}let i=this._adjustIndex(n),s=this._lContainer;return En(s,o,i,r),e.attachToViewContainerRef(),Up(Bf(s),i,e),e}move(e,n){return this.insert(e,n)}indexOf(e){let n=C0(this._lContainer);return n!==null?n.indexOf(e):-1}remove(e){let n=this._adjustIndex(e,-1),r=sa(this._lContainer,n);r&&(xs(Bf(this._lContainer),n),_a(r[N],r))}detach(e){let n=this._adjustIndex(e,-1),r=sa(this._lContainer,n);return r&&xs(Bf(this._lContainer),n)!=null?new Yn(r):null}_adjustIndex(e,n=0){return e??this.length+n}};function C0(t){return t[Ms]}function Bf(t){return t[Ms]||(t[Ms]=[])}function F_(t,e){let n,r=e[t.index];return qe(r)?n=r:(n=lm(r,e,null,t),e[t.index]=n,Ed(e,n)),zA(n,e,t,r),new Vh(n,t,e)}function UA(t,e){let n=t[ee],r=n.createComment(""),o=Be(e,t),i=n.parentNode(o);return tn(n,i,r,n.nextSibling(o),!1),r}var zA=WA,GA=()=>!1;function L_(t,e,n){return GA(t,e,n)}function WA(t,e,n,r){if(t[po])return;let o;n.type&8?o=Re(r):o=UA(e,n),t[po]=o}var jh=class t{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},Bh=class t{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let n=e.queries;if(n!==null){let r=e.contentQueries!==null?e.contentQueries[0]:n.length,o=[];for(let i=0;i<r;i++){let s=n.getByIndex(i),a=this.queries[s.indexInDeclarationView];o.push(a.clone())}return new t(o)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let n=0;n<this.queries.length;n++)bm(e,n).matches!==null&&this.queries[n].setDirty()}},Zc=class{flags;read;predicate;constructor(e,n,r=null){this.flags=n,this.read=r,typeof e=="string"?this.predicate=QA(e):this.predicate=e}},Hh=class t{queries;constructor(e=[]){this.queries=e}elementStart(e,n){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(e,n)}elementEnd(e){for(let n=0;n<this.queries.length;n++)this.queries[n].elementEnd(e)}embeddedTView(e){let n=null;for(let r=0;r<this.length;r++){let o=n!==null?n.length:0,i=this.getByIndex(r).embeddedTView(e,o);i&&(i.indexInDeclarationView=r,n!==null?n.push(i):n=[i])}return n!==null?new t(n):null}template(e,n){for(let r=0;r<this.queries.length;r++)this.queries[r].template(e,n)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},$h=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,n=-1){this.metadata=e,this._declarationNodeIndex=n}elementStart(e,n){this.isApplyingToNode(n)&&this.matchTNode(e,n)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,n){this.elementStart(e,n)}embeddedTView(e,n){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,n),new t(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let n=this._declarationNodeIndex,r=e.parent;for(;r!==null&&r.type&8&&r.index!==n;)r=r.parent;return n===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(e,n){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(e,n,qA(n,i)),this.matchTNodeWithReadOption(e,n,_c(n,e,i,!1,!1))}else r===Tr?n.type&4&&this.matchTNodeWithReadOption(e,n,-1):this.matchTNodeWithReadOption(e,n,_c(n,e,r,!1,!1))}matchTNodeWithReadOption(e,n,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===ct||o===Ar||o===Oe||o===Tr&&n.type&4)this.addMatch(n.index,-2);else{let i=_c(n,e,o,!1,!1);i!==null&&this.addMatch(n.index,i)}else this.addMatch(n.index,r)}}addMatch(e,n){this.matches===null?this.matches=[e,n]:this.matches.push(e,n)}};function qA(t,e){let n=t.localNames;if(n!==null){for(let r=0;r<n.length;r+=2)if(n[r]===e)return n[r+1]}return null}function YA(t,e){return t.type&11?Mi(t,e):t.type&4?Td(t,e):null}function ZA(t,e,n,r){return n===-1?YA(e,t):n===-2?KA(t,e,r):Js(t,t[N],n,e)}function KA(t,e,n){if(n===ct)return Mi(e,t);if(n===Tr)return Td(e,t);if(n===Ar)return F_(e,t);if(n===Oe)return new ut(e,t)}function V_(t,e,n,r){let o=e[mn].queries[r];if(o.matches===null){let i=t.data,s=n.matches,a=[];for(let l=0;s!==null&&l<s.length;l+=2){let c=s[l];if(c<0)a.push(null);else{let d=i[c];a.push(ZA(e,d,s[l+1],n.metadata.read))}}o.matches=a}return o.matches}function Uh(t,e,n,r){let o=t.queries.getByIndex(n),i=o.matches;if(i!==null){let s=V_(t,e,o,n);for(let a=0;a<i.length;a+=2){let l=i[a];if(l>0)r.push(s[a/2]);else{let c=i[a+1],d=e[-l];for(let u=de;u<d.length;u++){let f=d[u];f[wr]===f[Me]&&Uh(f[N],f,c,r)}if(d[fo]!==null){let u=d[fo];for(let f=0;f<u.length;f++){let h=u[f];Uh(h[N],h,c,r)}}}}}return r}function vm(t,e){return t[mn].queries[e].queryList}function j_(t,e,n){let r=new Rc((n&4)===4);return yy(t,e,r,r.destroy),(e[mn]??=new Bh).queries.push(new jh(r))-1}function B_(t,e,n){let r=J();return r.firstCreatePass&&($_(r,new Zc(t,e,n),-1),(e&2)===2&&(r.staticViewQueries=!0)),j_(r,C(),e)}function H_(t,e,n,r){let o=J();if(o.firstCreatePass){let i=X();$_(o,new Zc(e,n,r),i.index),JA(o,t),(n&2)===2&&(o.staticContentQueries=!0)}return j_(o,C(),n)}function QA(t){return t.split(",").map(e=>e.trim())}function $_(t,e,n){t.queries===null&&(t.queries=new Hh),t.queries.track(new $h(e,n))}function JA(t,e){let n=t.contentQueries||(t.contentQueries=[]),r=n.length?n[n.length-1]:-1;e!==r&&n.push(t.queries.length-1,e)}function bm(t,e){return t.queries.getByIndex(e)}function U_(t,e){let n=t[N],r=bm(n,e);return r.crossesNgTemplate?Uh(n,t,e,[]):V_(n,t,r,e)}function ym(t,e,n){let r,o=os(()=>{r._dirtyCounter();let i=XA(r,t);if(e&&i===void 0)throw new V(-951,!1);return i});return r=o[Ae],r._dirtyCounter=O(0),r._flatValue=void 0,o}function Cm(t){return ym(!0,!1,t)}function xm(t){return ym(!0,!0,t)}function z_(t){return ym(!1,!1,t)}function G_(t,e){let n=t[Ae];n._lView=C(),n._queryIndex=e,n._queryList=vm(n._lView,e),n._queryList.onDirty(()=>n._dirtyCounter.update(r=>r+1))}function XA(t,e){let n=t._lView,r=t._queryIndex;if(n===void 0||r===void 0||n[Z]&4)return e?void 0:he;let o=vm(n,r),i=U_(n,r);return o.reset(i,EC),e?o.first:o._changesDetected||t._flatValue===void 0?t._flatValue=o.toArray():t._flatValue}function Pi(t){return!!t&&typeof t.then=="function"}function _m(t){return!!t&&typeof t.subscribe=="function"}var Zn=class{},W_=class{};function wm(t,e){return new yi(t,e??null,[])}var yi=class extends Zn{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(e,n,r,o=!0){super(),this.ngModuleType=e,this._parent=n;let i=ys(e);this._bootstrapComponents=Bs(i.bootstrap),this._r3Injector=_f(e,n,[{provide:Zn,useValue:this},...r],vs(e),new Set(["environment"])),o&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let e=this._r3Injector;!e.destroyed&&e.destroy(),this.destroyCbs.forEach(n=>n()),this.destroyCbs=null}onDestroy(e){this.destroyCbs.push(e)}},ca=class extends W_{moduleType;constructor(e){super(),this.moduleType=e}create(e){return new yi(this.moduleType,e,[])}};function q_(t,e,n){return new yi(t,e,n,!1)}var da=class extends Zn{injector;instance=null;constructor(e){super();let n=new Zt([...e.providers,{provide:Zn,useValue:this}],e.parent||Es(),e.debugName,new Set(["environment"]));this.injector=n,e.runEnvironmentInitializers&&n.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function Dm(t,e,n=null){return new da({providers:t,parent:e,debugName:n,runEnvironmentInitializers:!0}).injector}var zh=class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let n=Gl(!1,e.type),r=n.length>0?Dm([n],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=W({token:t,providedIn:"environment",factory:()=>new t(Q(xt))})};function pe(t){return Kn(()=>{let e=Z_(t),n={...e,decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Xs.Eager,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&t.dependencies||null,getStandaloneInjector:e.standalone?o=>o.get(zh).getOrCreateStandaloneInjector(n):null,getExternalStyles:null,data:t.data||{},encapsulation:t.encapsulation||nt.Emulated,styles:t.styles||he,_:null,schemas:t.schemas||null,tView:null,id:""};e.standalone&&ot("NgStandalone"),K_(n);let r=t.dependencies;return n.directiveDefs=Kc(r,Y_),n.pipeDefs=Kc(r,Bn),n.id=nO(n),n})}function Y_(t){return We(t)||Kt(t)}function Sn(t){return Kn(()=>({type:t.type,bootstrap:t.bootstrap||he,declarations:t.declarations||he,imports:t.imports||he,exports:t.exports||he,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function eO(t,e){if(t==null)return Hn;let n={};for(let r in t)if(Object.hasOwn(t,r)){let o=t[r],i,s,a,l;Array.isArray(o)?(a=o[0],i=o[1],s=o[2]??i,l=o[3]||null):(i=o,s=o,a=vi.None,l=null),n[i]=[r,a,l],e[i]=s}return n}function tO(t){if(t==null)return Hn;let e={};for(let n in t)Object.hasOwn(t,n)&&(e[t[n]]=n);return e}function oe(t){return Kn(()=>{let e=Z_(t);return K_(e),e})}function Em(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function Z_(t){let e={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:e,inputConfig:t.inputs||Hn,exportAs:t.exportAs||null,standalone:t.standalone??!0,selectors:t.selectors||he,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:eO(t.inputs,e),outputs:tO(t.outputs),debugInfo:null}}function K_(t){t.features?.forEach(e=>e(t))}function Kc(t,e){return t?()=>{let n=typeof t=="function"?t():t,r=[];for(let o of n){let i=e(o);i!==null&&r.push(i)}return r}:null}function nO(t){let e=0,n=typeof t.consts=="function"?"":t.consts,r=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,n,t.vars,t.decls,t.encapsulation,t.standalone,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let i of r.join("|"))e=Math.imul(31,e)+i.charCodeAt(0)<<0;return e+=2147483648,"c"+e}var Q_=new R("");var ua=class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,n)=>{this.resolve=e,this.reject=n});appInits=D(Q_,{optional:!0})??[];injector=D(Oe);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){let o=Wl(this.injector,r);if(Pi(o))e.push(o);else if(_m(o)){let i=new Promise((s,a)=>{o.subscribe({complete:s,error:a})});e.push(i)}}let n=()=>{this.done=!0,this.resolve()};Promise.all(e).then(()=>{n()}).catch(r=>{this.reject(r)}),e.length===0&&n(),this.initialized=!0}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},Qc=new Map,J_=new Set;async function Ld(t){let e=Qc;Qc=new Map;let n=new Map;function r(i){let s=n.get(i);if(s)return s;let a=t(i).then(l=>oO(i,l));return n.set(i,a),a}let o=Array.from(e).map(async([i,s])=>{if(s.styleUrl&&s.styleUrls?.length)throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple");let a=[];s.templateUrl&&a.push(r(s.templateUrl).then(u=>{s.template=u}));let l=typeof s.styles=="string"?[s.styles]:s.styles??[];s.styles=l;let{styleUrl:c,styleUrls:d}=s;if(c&&(d=[c],s.styleUrl=void 0),d?.length){let u=Promise.all(d.map(f=>r(f))).then(f=>{l.push(...f),s.styleUrls=void 0});a.push(u)}await Promise.all(a),J_.delete(i)});await Promise.all(o)}function rO(t,e){X_(e)&&(Qc.set(t,e),J_.add(t))}function X_(t){return!!(t.templateUrl&&!Object.hasOwn(t,"template")||t.styleUrls?.length||t.styleUrl)}function ew(){return Qc.size===0}async function oO(t,e){if(typeof e=="string")return e;if(e.status!==void 0&&e.status!==200)throw new V(918,!1);return e.text()}var x0=new Map,iO=!0;function sO(t,e,n){if(e&&e!==n&&iO)throw new V(921,!1)}function Sm(t,e){let n=x0.get(e)||null;sO(e,n,t),x0.set(e,t)}function Ri(t){return e=>{e.controlDef={create:(n,r)=>{n?.\u0275ngControlCreate(r)},update:(n,r)=>{n?.\u0275ngControlUpdate?.(r)},passThroughInput:t}}}function tw(t){let e=n=>{let r=Array.isArray(t);n.hostDirectives===null?(n.resolveHostDirectives=aO,n.hostDirectives=r?t.map(Gh):[t]):r?n.hostDirectives.unshift(...t.map(Gh)):n.hostDirectives.unshift(t)};return e.ngInherit=!0,e}function aO(t){let e=[],n=!1,r=null,o=null;for(let i=0;i<t.length;i++){let s=t[i];if(s.hostDirectives!==null){let a=e.length;r??=new Map,o??=new Map,nw(s,e,r,t),o.set(s,[a,e.length-1])}i===0&&Jt(s)&&(n=!0,e.push(s))}for(let i=n?1:0;i<t.length;i++)e.push(t[i]);return r!==null&&r.forEach((i,s)=>{lO(s.declaredInputs,i.inputs)}),[e,r,o]}function nw(t,e,n,r){if(t.hostDirectives!==null)for(let o of t.hostDirectives)if(typeof o=="function"){let i=o();for(let s of i)_0(Gh(s),e,n,r)}else _0(o,e,n,r)}function _0(t,e,n,r){let o=Kt(t.directive);if(nw(o,e,n,r),n.has(o)){let i=n.get(o);w0(i,t.inputs,"input"),w0(i,t.outputs,"output")}else r.includes(o)||(n.set(o,t),e.push(o))}function w0(t,e,n){let r=n==="input"?t.inputs:t.outputs;Object.keys(e).forEach(o=>{let i=e[o];(!Object.hasOwn(r,o)||r[o]===i)&&(r[o]=i)})}function Gh(t){return typeof t=="function"?{directive:fe(t),inputs:{},outputs:{}}:{directive:fe(t.directive),inputs:D0(t.inputs),outputs:D0(t.outputs)}}function D0(t){let e={};if(t!==void 0&&t.length>0)for(let n=0;n<t.length;n+=2)e[t[n]]=t[n+1];return e}function lO(t,e){for(let n in e)if(Object.hasOwn(e,n)){let r=e[n],o=t[n];t[r]=o}}function cO(t){return Object.getPrototypeOf(t.prototype).constructor}function K(t){let e=cO(t.type),n=!0,r=[t];for(;e&&e!==Function.prototype&&e!==Object.prototype;){let o,i=Object.hasOwn(e,gn)?e[gn]:void 0,s=Object.hasOwn(e,br)?e[br]:void 0;if(Jt(t))o=i??s;else{if(i&&t.selectors&&t.selectors.length>0)throw new V(903,!1);o=i??s}if(o){if(n){r.push(o);let l=t;l.inputs=Hf(t.inputs),l.declaredInputs=Hf(t.declaredInputs),l.outputs=Hf(t.outputs);let c=o.hostBindings;c&&hO(t,c);let d=o.viewQuery,u=o.contentQueries;d&&pO(t,d),u&&fO(t,u),dO(t,o),iy(t.outputs,o.outputs);let f=o.data?.animation;if(f){let h=t.data??={};h.animation=(h.animation||[]).concat(f)}}let a=o.features;if(a)for(let l=0;l<a.length;l++){let c=a[l];c&&c.ngInherit&&c(t),c===K&&(n=!1)}}e=Object.getPrototypeOf(e)}uO(r)}function dO(t,e){for(let n in e.inputs){if(!Object.hasOwn(e.inputs,n)||Object.hasOwn(t.inputs,n))continue;let r=e.inputs[n];r!==void 0&&(t.inputs[n]=r,t.declaredInputs[n]=e.declaredInputs[n])}}function uO(t){let e=0,n=null;for(let r=t.length-1;r>=0;r--){let o=t[r];o.hostVars=e+=o.hostVars,o.hostAttrs=gi(o.hostAttrs,n=gi(n,o.hostAttrs))}}function Hf(t){return t===Hn?{}:t===he?[]:t}function pO(t,e){let n=t.viewQuery;n?t.viewQuery=(r,o)=>{e(r,o),n(r,o)}:t.viewQuery=e}function fO(t,e){let n=t.contentQueries;n?t.contentQueries=(r,o,i)=>{e(r,o,i),n(r,o,i)}:t.contentQueries=e}function hO(t,e){let n=t.hostBindings;n?t.hostBindings=(r,o)=>{e(r,o),n(r,o)}:t.hostBindings=e}function rw(t,e,n,r,o,i,s,a){if(n.firstCreatePass){t.mergedAttrs=gi(t.mergedAttrs,t.attrs);let d=t.tView=Dd(2,t,o,i,s,n.directiveRegistry,n.pipeRegistry,null,n.schemas,n.consts,null);n.queries!==null&&(n.queries.template(n,t),d.queries=n.queries.embeddedTView(t))}a&&(t.flags|=a),Xt(t,!1);let l=mO(n,e,t,r);Os()&&_d(n,e,l,t),Ft(l,e);let c=lm(l,e,l,t);e[r+$]=c,Ed(e,c),L_(c,t,e)}function gO(t,e,n,r,o,i,s,a,l,c,d){let u=n+$,f;return e.firstCreatePass?(f=Pr(e,u,4,s||null,a||null),Ql()&&N_(e,t,f,Qe(e.consts,c),im),oC(e,f)):f=e.data[u],rw(f,t,e,n,r,o,i,l),ni(f)&&Sd(e,t,f),c!=null&&Ti(t,f,d),f}function ko(t,e,n,r,o,i,s,a,l,c,d){let u=n+$,f;if(e.firstCreatePass){if(f=Pr(e,u,4,s||null,a||null),c!=null){let h=Qe(e.consts,c);f.localNames=[];for(let y=0;y<h.length;y+=2)f.localNames.push(h[y],-1)}}else f=e.data[u];return rw(f,t,e,n,r,o,i,l),c!=null&&Ti(t,f,d),f}function Ea(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Qe(c.consts,i);return gO(l,c,t,e,n,r,o,d,void 0,s,a),Ea}function Mm(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Qe(c.consts,i);return ko(l,c,t,e,n,r,o,d,void 0,s,a),Mm}var mO=vO;function vO(t,e,n,r){return ii(!0),e[ee].createComment("")}var $e;(function(t){t[t.NOT_STARTED=0]="NOT_STARTED",t[t.IN_PROGRESS=1]="IN_PROGRESS",t[t.COMPLETE=2]="COMPLETE",t[t.FAILED=3]="FAILED"})($e||($e={}));var E0=0,bO=1,ke;(function(t){t[t.Placeholder=0]="Placeholder",t[t.Loading=1]="Loading",t[t.Complete=2]="Complete",t[t.Error=3]="Error"})(ke||(ke={}));var Ci;(function(t){t[t.Initial=-1]="Initial"})(Ci||(Ci={}));var fi=0,Ro=1,$s=2,vc=3,yO=4,CO=5,Vd=6,xO=7,hi=8,_O=9,Jc;(function(t){t[t.Manual=0]="Manual",t[t.Playthrough=1]="Playthrough"})(Jc||(Jc={}));function Sa(t,e,n){let r=iw(t);e[r]===null&&(e[r]=[]),e[r].push(n)}function Dc(t,e){let n=iw(t),r=e[n];if(r!==null){for(let o of r)o();e[n]=null}}function ow(t){Dc(1,t),Dc(0,t),Dc(2,t)}function iw(t){let e=yO;return t===1?e=CO:t===2&&(e=_O),e}function jd(t){return t+1}function It(t,e){let n=t[N],r=jd(e.index);return t[r]}function wO(t,e,n){let r=t[N],o=jd(e);t[o]=n}function bt(t,e){let n=jd(e.index);return t.data[n]}function DO(t,e,n){let r=jd(e);t.data[r]=n}function EO(t,e,n){let r=e[N],o=bt(r,n);switch(t){case ke.Complete:return o.primaryTmplIndex;case ke.Loading:return o.loadingTmplIndex;case ke.Error:return o.errorTmplIndex;case ke.Placeholder:return o.placeholderTmplIndex;default:return null}}function Wh(t,e){return e===ke.Placeholder?t.placeholderBlockConfig?.[E0]??null:e===ke.Loading?t.loadingBlockConfig?.[E0]??null:null}function sw(t){return t.loadingBlockConfig?.[bO]??null}function S0(t,e){if(!t||t.length===0)return e;let n=new Set(t);for(let r of e)n.add(r);return t.length===n.size?t:Array.from(n)}function SO(t,e){let n=e.primaryTmplIndex+$;return go(t,n)}var qh=class t{cachedInjectors=new Map;getOrCreateInjector(e,n,r,o){if(!this.cachedInjectors.has(e)){let i=r.length>0?Dm(r,n,o):null;this.cachedInjectors.set(e,i)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=W({token:t,providedIn:"environment",factory:()=>new t})};function Bd(t){return(e,n)=>aw(t,e,n)}function aw(t,e,n){let r=n.get(Xc),o=n.get(we),i=()=>r.remove(e);return r.add(t,e,o),i}var Xc=class t{executingCallbacks=!1;timeoutId=null;invokeTimerAt=null;current=[];deferred=[];add(e,n,r){let o=this.executingCallbacks?this.deferred:this.current;this.addToQueue(o,Date.now()+e,n),this.scheduleTimer(r)}remove(e){let{current:n,deferred:r}=this;this.removeFromQueue(n,e)===-1&&this.removeFromQueue(r,e),n.length===0&&r.length===0&&this.clearTimeout()}addToQueue(e,n,r){let o=e.length;for(let i=0;i<e.length;i+=2)if(e[i]>n){o=i;break}Gp(e,o,n,r)}removeFromQueue(e,n){let r=-1;for(let o=0;o<e.length;o+=2)if(e[o+1]===n){r=o;break}return r>-1&&zp(e,r,2),r}scheduleTimer(e){let n=()=>{this.clearTimeout(),this.executingCallbacks=!0;let o=[...this.current],i=Date.now();for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];if(l<=i)c();else break}let s=-1;for(let a=0;a<this.current.length&&this.current[a]<=i;a+=2)s=a+1;if(s>=0&&zp(this.current,0,s+1),this.executingCallbacks=!1,this.deferred.length>0){for(let a=0;a<this.deferred.length;a+=2){let l=this.deferred[a],c=this.deferred[a+1];this.addToQueue(this.current,l,c)}this.deferred.length=0}this.scheduleTimer(e)};if(this.current.length>0){let o=Date.now(),i=this.current[0];if(this.timeoutId===null||this.invokeTimerAt&&this.invokeTimerAt-i>16){this.clearTimeout();let s=Math.max(i-o,16);this.invokeTimerAt=i,this.timeoutId=e.runOutsideAngular(()=>setTimeout(()=>e.run(n),s))}}}clearTimeout(){this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}ngOnDestroy(){this.clearTimeout(),this.current.length=0,this.deferred.length=0}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})};var lw=new R("");function $f(t,e,n){return t.get(qh).getOrCreateInjector(e,t,n,"")}function MO(t,e,n){if(t instanceof kr){let o=t.injector,i=t.parentInjector,s=$f(i,e,n);return new kr(o,s)}let r=t.get(xt);if(r!==t){let o=$f(r,e,n);return new kr(t,o)}return $f(t,e,n)}function Gn(t,e,n,r=!1){let o=n[Me],i=o[N];if(Pt(o))return;let s=It(o,e),a=s[Ro],l=s[xO];if(!(l!==null&&t<l)&&I0(a,t)&&I0(s[fi]??-1,t)){let c=bt(i,e),u=!r&&(typeof ngServerMode>"u"||!ngServerMode)&&(sw(c)!==null||Wh(c,ke.Loading)!==null||Wh(c,ke.Placeholder))?Yh:cw;try{u(t,s,n,e,o)}catch(f){sm(o,f)}}}function IO(t,e){let n=t[$n]?.findIndex(o=>o.data[Sg]===e[Ro])??-1;return{dehydratedView:n>-1?t[$n][n]:null,dehydratedViewIx:n}}function cw(t,e,n,r,o){ge(ue.DeferBlockStateStart);let i=EO(t,o,r);if(i!==null){e[Ro]=t;let s=o[N],a=i+$,l=go(s,a),c=0;So(n,c);let d;if(t===ke.Complete){let y=bt(s,r),w=y.providers;w&&w.length>0&&(d=MO(o[se],y,w))}let{dehydratedView:u,dehydratedViewIx:f}=IO(n,e),h=er(o,l,null,{injector:d,dehydratedView:u});if(En(n,h,c,Nr(l,u)),mo(h),f>-1&&n[$n]?.splice(f,1),(t===ke.Complete||t===ke.Error)&&Array.isArray(e[hi])){for(let y of e[hi])y();e[hi]=null}}ge(ue.DeferBlockStateEnd)}function kO(t,e,n,r,o){let i=Date.now(),s=o[N],a=bt(s,r);if(e[$s]===null||e[$s]<=i){e[$s]=null;let l=sw(a),c=e[vc]!==null;if(t===ke.Loading&&l!==null&&!c){e[fi]=t;let d=M0(l,e,r,n,o);e[vc]=d}else{t>ke.Loading&&c&&(e[vc](),e[vc]=null,e[fi]=null),cw(t,e,n,r,o);let d=Wh(a,t);d!==null&&(e[$s]=i+d,M0(d,e,r,n,o))}}else e[fi]=t}function M0(t,e,n,r,o){return aw(t,()=>{let s=e[fi];e[$s]=null,e[fi]=null,s!==null&&Gn(s,n,r)},o[se])}function I0(t,e){return t<e}function Fi(t,e){let n=t[e.index];Gn(ke.Placeholder,e,n)}function k0(t,e,n){t.loadingPromise.then(()=>{t.loadingState===$e.COMPLETE?Gn(ke.Complete,e,n):t.loadingState===$e.FAILED&&Gn(ke.Error,e,n)})}var Yh=null;function dw(t,e,n,r){let o=t.consts;n!=null&&(e.placeholderBlockConfig=Qe(o,n)),r!=null&&(e.loadingBlockConfig=Qe(o,r)),Yh===null&&(Yh=kO)}function Im(t,e){return!(t===0&&typeof ngServerMode<"u"&&ngServerMode||e[se].get(lw,null,{optional:!0})?.behavior===Jc.Manual)}function km(t,e,n,r){let o=n.get(we);return Mk(t,()=>o.run(e),i=>o.runOutsideAngular(()=>Sk(i)),r)}function NO(t,e,n){return n==null?t:n>=0?nf(n,t):t[e.index][de]??null}function TO(t,e){return ho($+e,t)}function Li(t,e,n,r,o,i,s,a){if(!Im(s,t))return;let l=t[se],c=l.get(we),d;function u(){if(Pt(t)){d.destroy();return}let f=It(t,e),h=f[Ro];if(h!==Ci.Initial&&h!==ke.Placeholder){d.destroy();return}let y=NO(t,e,r);if(!y||(d.destroy(),Pt(y)||n===null))return;let w=TO(y,n),A=o(w,()=>{c.run(()=>{t!==y&&Kl(y,A),i()})},l,a);t!==y&&ri(y,A),Sa(s,f,A)}d=kx({read:u},{injector:l})}var ed=class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"platform"})},Zh=class{resolverToTokenToDependencies=new WeakMap;resolverToProviders=new WeakMap;resolverToEffects=new WeakMap;standaloneInjectorToComponent=new WeakMap;reset(){this.resolverToTokenToDependencies=new WeakMap,this.resolverToProviders=new WeakMap,this.standaloneInjectorToComponent=new WeakMap}},AO=new Zh;function Hd(){return AO}var Kh;(function(t){t[t.Defer=0]="Defer",t[t.For=1]="For"})(Kh||(Kh={}));function OO(t){let{standaloneInjectorToComponent:e}=Hd();if(e.has(t))return e.get(t);let n=t.get(Zn,null,{self:!0,optional:!0});return n===null||n.instance===null?null:n.instance.constructor}function PO(t){let e=ha(t),{resolverToProviders:n}=Hd(),r=n.get(e)??[],o=Array.from(Ny()).map(i=>({token:i,isViewProvider:!1,provider:i}));return[...r,...o]}function RO(t){let e=new Map,r=FO(e,new Set);return ps(t,r,[],new Set),e}function FO(t,e){return(n,r)=>{if(t.has(n)||t.set(n,[r]),!e.has(r))for(let o of t.keys()){let i=t.get(o),s=ds(r);if(!s){let c=r.ngModule;s=ds(c)}if(!s)return;let a=i[0],l=!1;Cs(s.imports,c=>{l||(l=c.ngModule===a||c===a,l&&t.get(o)?.unshift(r))})}e.add(r)}}function LO(t){let e=Hd().resolverToProviders.get(t)??[];if(VO(t))return e;let n=OO(t);if(n===null)return e;let r=RO(n),o=[];for(let i of e){let s=i.provider,a=s.provide;if(a===yr||a===zl)continue;let l=r.get(s)??[];We(n)?.standalone&&(l=[n,...l]),o.push({...i,importPath:l})}return o}function VO(t){return t instanceof Zt&&t.scopes.has("platform")}function uw(t){if(t instanceof ut)return PO(t);if(t instanceof xt)return LO(t);ao("getInjectorProviders only supports NodeInjector and EnvironmentInjector")}function pw(t){if(t instanceof ut){let e=vg(t),n=ha(t);return gy(n,e),{type:"element",source:Be(n,e)}}return t instanceof Zt?{type:"environment",source:t.source??null}:t instanceof Vn?{type:"null",source:null}:null}function jO(t){return t.kind==="computed"}function BO(t){return t.kind==="template"}function HO(t){return t.kind==="effect"}function $O(t){return t.kind==="signal"}function UO(t){return t.kind==="linkedSignal"}function zO(t){return t.kind==="afterRenderEffectPhase"}function GO(t){let e=ha(t);Xp(e);let n=vg(t);my(n);let r=n[e.index];return Ke(r)?r[Et]??null:null}var N0=new WeakMap,zn=new Map,Uf=new FinalizationRegistry(({id:t})=>{YO(t),zn.delete(t)}),T0=0;function zf(t){let e=zn.get(t)?.watch;if(!e)return!1;let n=e.deref();return n!==void 0&&!n.destroyed}function WO(t){let e=Array.from(t.keys()),n=[],r=[];for(let[o,i]of t.entries()){let s=e.indexOf(o),a=N0.get(o);a||(T0++,a=T0.toString(),N0.set(o,a)),jO(o)?(zn.has(a)||(zn.set(a,{node:new WeakRef(o)}),Uf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,debuggableFn:o.computation,watched:zf(a),id:a})):$O(o)?(zn.has(a)||(zn.set(a,{node:new WeakRef(o)}),Uf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,watched:zf(a),id:a})):BO(o)?n.push({label:o.debugName??o.lView?.[tt]?.tagName?.toLowerCase?.(),kind:o.kind,epoch:o.version,debuggableFn:o.lView?.[ye]?.constructor,watched:!1,id:a}):UO(o)?(zn.has(a)||(zn.set(a,{node:new WeakRef(o)}),Uf.register(o,{id:a})),n.push({label:o.debugName,value:o.value,kind:o.kind,epoch:o.version,debuggableFn:o.computation,watched:zf(a),id:a})):HO(o)?n.push({label:o.debugName,kind:o.kind,epoch:o.version,debuggableFn:o.userFn,id:a}):zO(o)?n.push({label:o.debugName,kind:o.kind,epoch:o.version,debuggableFn:o.userFn,id:a}):n.push({label:o.debugName,kind:o.kind,epoch:o.version,watched:!1,id:a});for(let l of i)r.push({consumer:s,producer:e.indexOf(l)})}return{nodes:n,edges:r}}function qO(t){let e=t;return t instanceof ut&&(e=vg(t)),(Hd().resolverToEffects.get(e)??[]).map(o=>o instanceof ms?o[Ae]:o.signal[Ae])}function fw(t,e=new Map){for(let n of t){if(e.has(n))continue;let r=[];for(let o=n.producers;o!==void 0;o=o.nextProducer){let i=o.producer;r.push(i)}e.set(n,r),fw(r,e)}return e}function hw(t){let e=null;if(!(t instanceof ut)&&!(t instanceof Zt))return ao("getSignalGraph must be called with a NodeInjector or R3Injector");t instanceof ut&&(e=GO(t));let n=qO(t),r=e?[e,...n]:n,o=fw(r);return WO(o)}function YO(t){let e=zn.get(t);if(e?.watch){let n=e.watch.deref();n&&!n.destroyed&&(n.destroyed=!0,dr(n)),e.watch=void 0}}var $d=new R(""),Vi=new R(""),Nm=new R("USE_PENDING_TASKS",{providedIn:"root",factory:()=>typeof Zone>"u"}),No=class t{_ngZone;registry;_isZoneStable=!0;_callbacks=[];_taskTrackingZone=null;_destroyRef;pendingTasksInternal=D(Bt);_usePendingTasks=D(Nm);constructor(e,n,r){this._ngZone=e,this.registry=n,Zp()&&(this._destroyRef=D(Ee,{optional:!0})??void 0),Tm||(gw(r),r.addToWindow(n)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone")})}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=!1}}),n,r;this._ngZone.runOutsideAngular(()=>{this._usePendingTasks&&(n=this.pendingTasksInternal.hasPendingTasksObservable.subscribe(()=>{this.isStable()&&this._ngZone.runOutsideAngular(()=>{this._runCallbacksIfReady()})})),r=this._ngZone.onStable.subscribe({next:()=>{we.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=!0,this._runCallbacksIfReady()})}})}),this._destroyRef?.onDestroy(()=>{e.unsubscribe(),n?.unsubscribe(),r.unsubscribe()})}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks&&(!this._usePendingTasks||!this.pendingTasksInternal.hasPendingTasks)}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb()}});else{let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(n=>n.updateCb&&n.updateCb(e)?(clearTimeout(n.timeoutId),!1):!0)}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,n,r){let o=-1;n&&n>0&&(o=setTimeout(()=>{this._callbacks=this._callbacks.filter(i=>i.timeoutId!==o),e()},n)),this._callbacks.push({doneCb:e,timeoutId:o,updateCb:r})}whenStable(e,n,r){if(r&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,n,r),this._runCallbacksIfReady()}registerApplication(e){this.registry.registerApplication(e,this)}unregisterApplication(e){this.registry.unregisterApplication(e)}findProviders(e,n,r){return[]}static \u0275fac=function(n){return new(n||t)(Q(we),Q(To),Q(Vi))};static \u0275prov=W({token:t,factory:t.\u0275fac})},To=class t{_applications=new Map;registerApplication(e,n){this._applications.set(e,n)}unregisterApplication(e){this._applications.delete(e)}unregisterAllApplications(){this._applications.clear()}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,n=!0){return Tm?.findTestabilityInTree(this,e,n)??null}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"platform"})};function gw(t){Tm=t}var Tm,Am=new R("");function Om(){rp(t=>{let e="";throw new V(-600,e)})}var ZO=10;function Pm(t,e){return Array.isArray(e)?e.reduce(Pm,t):{...t,...e}}var Mt=class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=D(xn);afterRenderManager=D(ia);zonelessEnabled=D(Ls);rootEffectScheduler=D(Zo);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new Tt;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=D(Bt);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(eo(e=>!e))}constructor(){D(Xn,{optional:!0})}whenStable(){let e;return new Promise(n=>{e=this.isStable.subscribe({next:r=>{r&&n()}})}).finally(()=>{e.unsubscribe()})}_injector=D(xt);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,n){return this.bootstrapImpl(e,n)}bootstrapImpl(e,n,r=Oe.NULL){return this._injector.get(we).run(()=>{if(ge(ue.BootstrapComponentStart),!this._injector.get(ua).done){let A="";throw new V(405,A)}let s=We(e),a=this._injector.get(Zn),l=new la(s,a);this.componentTypes.push(e);let{hostElement:c,directives:d,bindings:u}=KO(n),f=c||l.selector,h=l.create(r,[],f,a.injector,d,u),y=h.location.nativeElement,w=h.injector.get($d,null);return w?.registerApplication(y),h.onDestroy(()=>{this.detachView(h.hostView),Ws(this.components,h),w?.unregisterApplication(y)}),this._loadComponent(h),ge(ue.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){ge(ue.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(oa.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw ge(ue.ChangeDetectionEnd),new V(101,!1);let e=H(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,H(e),this.afterTick.next(),ge(ue.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Mo,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<ZO;){ge(ue.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{ge(ue.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let n=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!n&&!Ts(r))continue;let o=n&&!this.zonelessEnabled?0:1;o_(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Ts(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let n=e;this._views.push(n),n.attachToAppRef(this)}detachView(e){let n=e;Ws(this._views,n),n.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(Am,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>Ws(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new V(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function KO(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function Ws(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function mw(t,e,n){let r=e.get(Qh),o=()=>r.remove(t);return r.add(t,n),o}function Rm(t){return(e,n)=>mw(e,n,t)}var Qh=class t{buckets=new Map;callbackBucket=new Map;applicationRef=D(Mt);ngZone=D(we);idleService=D(mC);add(e,n){let r=A0(n);this.callbackBucket.set(e,r);let o=this.buckets.get(r);o==null&&(o={idleId:null,queue:new Set},this.buckets.set(r,o)),o.queue.add(e),this.scheduleBucket(o,n)}remove(e){let n=this.callbackBucket.get(e);if(n===void 0)return;this.callbackBucket.delete(e);let r=this.buckets.get(n);r&&(r.queue.delete(e),r.queue.size===0&&(this.cancelBucket(r),this.buckets.delete(n)))}scheduleBucket(e,n){if(e.idleId!==null)return;let r=A0(n),o=i=>{for(let s of e.queue)try{s(),this.applicationRef._tick()}finally{if(e.queue.delete(s),this.callbackBucket.delete(s),i&&i.timeRemaining()===0&&!i.didTimeout)break}e.idleId=null,e.queue.size>0?this.scheduleBucket(e,n):this.buckets.get(r)===e&&this.buckets.delete(r)};e.idleId=this.idleService.requestOnIdle(i=>this.ngZone.run(()=>o(i)),n)}cancelBucket(e){e.idleId!==null&&(this.idleService.cancelOnIdle(e.idleId),e.idleId=null)}ngOnDestroy(){for(let e of this.buckets.values())this.cancelBucket(e);this.buckets.clear(),this.callbackBucket.clear()}static \u0275prov=W({token:t,providedIn:"root",factory:()=>new t})};function A0(t){return!t||t.timeout==null?"":`${t.timeout}`}function vw(t){let e=C(),n=X();if(Fi(e,n),!Im(0,e))return;let r=e[se],o=It(e,n),i=t(()=>yt(0,e,n),r);Sa(0,o,i)}function bw(t){if(typeof ngServerMode<"u"&&ngServerMode)return;let e=C(),n=e[se],r=X(),o=e[N],i=bt(o,r);if(i.loadingState===$e.NOT_STARTED){let s=It(e,r),l=t(()=>Ma(i,e,r),n);Sa(1,s,l)}}function yw(t,e,n){if(typeof ngServerMode<"u"&&ngServerMode)return;let r=e[se],o=It(e,n),i=o[Vd],s=t(()=>Rr(r,i),r);Sa(2,o,s)}function Ma(t,e,n){Ud(t,e,n)}function Ud(t,e,n){let r=e[se],o=e[N];if(t.loadingState!==$e.NOT_STARTED)return t.loadingPromise??Promise.resolve();let i=It(e,n),s=SO(o,t);t.loadingState=$e.IN_PROGRESS,Dc(1,i);let a=t.dependencyResolverFn,l=r.get(Ko).add();return a?(t.loadingPromise=Promise.allSettled(a()).then(c=>{let d=!1,u=null,f=[],h=[];for(let y=0;y<c.length;y++){let w=c[y];if(w.status==="fulfilled"){let A=w.value,B=We(A)||Kt(A);if(B)f.push(B);else{let G=Bn(A);G&&h.push(G)}}else{d=!0,u=w.reason instanceof Error?w.reason:new Error(String(w.reason));break}}if(d){if(t.loadingState=$e.FAILED,t.errorTmplIndex===null){let w="",A=new V(-750,w);sm(e,A)}}else{t.loadingState=$e.COMPLETE;let y=s.tView;if(f.length>0){y.directiveRegistry=S0(y.directiveRegistry,f);let w=f.map(B=>B.type),A=Gl(!1,...w);t.providers=A}h.length>0&&(y.pipeRegistry=S0(y.pipeRegistry,h))}}),t.loadingPromise.finally(()=>{t.loadingPromise=null,l()})):(t.loadingPromise=Promise.resolve().then(()=>{t.loadingPromise=null,t.loadingState=$e.COMPLETE,l()}),t.loadingPromise)}function yt(t,e,n){let r=e[N],o=e[n.index];if(!Im(t,e))return;let i=It(e,n),s=bt(r,n);switch(ow(i),s.loadingState){case $e.NOT_STARTED:Gn(ke.Loading,n,o),Ud(s,e,n),s.loadingState===$e.IN_PROGRESS&&k0(s,n,o);break;case $e.IN_PROGRESS:Gn(ke.Loading,n,o),k0(s,n,o);break;case $e.COMPLETE:Gn(ke.Complete,n,o);break;case $e.FAILED:Gn(ke.Error,n,o);break;default:}}async function Rr(t,e,n){let r=t.get(Or);if(r.hydrating.has(e))return;let{parentBlockPromise:i,hydrationQueue:s}=Fk(e,t);if(s.length===0)return;i!==null&&s.shift(),XO(r,s),i!==null&&await i;let a=s[0];r.has(a)?await O0(t,s,n):r.awaitParentBlock(a,async()=>await O0(t,s,n))}async function O0(t,e,n){let r=t.get(Or),o=r.hydrating,i=t.get(Bt),s=i.add(),a=e[e.length-1];try{for(let d=0;d<e.length;d++){let u=e[d],f=r.get(u);if(f!=null){if(await tP(f),await eP(t),QO(f)){XT(f),P0(e.slice(d),r);break}o.get(u)?.resolve()}else{JO(d,e,r),P0(e.slice(d),r);break}}await o.get(a)?.promise}finally{i.remove(s)}n&&n(e);let l=t.get(Mt),c=r.get(a);i.hasPendingTasks&&(await l.whenStable(),l.destroyed)||eA(c,e,r,l)}function QO(t){return It(t.lView,t.tNode)[Ro]===ke.Error}function JO(t,e,n){let r=t-1,o=r>-1?n.get(e[r]):null;o&&Od(o.lContainer)}function P0(t,e){let n=e.hydrating;for(let r of t)n.get(r)?.reject();e.cleanup(t)}function XO(t,e){for(let n of e)t.hydrating.set(n,Ps())}function eP(t){return new Promise(e=>Ca(e,{injector:t}))}async function tP(t){let{tNode:e,lView:n}=t,r=It(n,e);return new Promise(o=>{nP(r,o),yt(2,n,e)})}function nP(t,e){Array.isArray(t[hi])||(t[hi]=[]),t[hi].push(e)}function Fe(t,e,n){return t===0?R0(e,n):t===2?!R0(e,n):!(typeof ngServerMode<"u"&&ngServerMode)}function rP(t){return t!=null&&(t&1)===1}function R0(t,e){let n=t[se],r=bt(t[N],e),o=Ng(n),i=rP(r.flags);if(typeof ngServerMode<"u"&&ngServerMode)return!o||!i;let a=It(t,e)[Vd]!==null;return!(i&&a&&o)}function Fr(t,e){let n=bt(t,e);return n.hydrateTriggers??=new Map}function oP(t,e,n){let r=[],o=[],i=[],s=[];for(let[a,l]of e){let c=n.get(a);if(c!==void 0){let d=l.data[Dg],u=c;for(let f=0;f<d;f++){if(u=u.previousSibling,u.nodeType!==Node.ELEMENT_NODE)continue;let h={el:u,blockName:a};l.hydrate.idle&&r.push(h),l.hydrate.immediate&&s.push(h),l.hydrate.timer!==null&&(h.delay=l.hydrate.timer,o.push(h)),l.hydrate.viewport&&(typeof l.hydrate.viewport!="boolean"&&(h.intersectionObserverOptions=l.hydrate.viewport),i.push(h))}}}iP(t,r),lP(t,s),sP(t,i),aP(t,o)}function iP(t,e){for(let{blockName:n}of e){let r=t.get(Or),i=mw(()=>Rr(t,n),t);r.addCleanupFn(n,i)}}function sP(t,e){if(e.length>0){let n=t.get(Or);for(let{el:r,blockName:o,intersectionObserverOptions:i}of e){let s=km(r,()=>Rr(t,o),t,i);n.addCleanupFn(o,s)}}}function aP(t,e){for(let{blockName:n,delay:r}of e){let o=t.get(Or),i=()=>Rr(t,n),a=Bd(r)(i,t);o.addCleanupFn(n,a)}}function lP(t,e){for(let n of e)Rr(t,n.blockName)}function Cw(t,e,n,r,o,i,s,a,l,c){let d=C(),u=J(),f=t+$,h=ko(d,u,t,null,0,0),y=d[se],w=Ng(y);if(u.firstCreatePass){ot("NgDefer");let On={primaryTmplIndex:e,loadingTmplIndex:r??null,placeholderTmplIndex:o??null,errorTmplIndex:i??null,placeholderBlockConfig:null,loadingBlockConfig:null,dependencyResolverFn:n??null,loadingState:$e.NOT_STARTED,loadingPromise:null,providers:null,hydrateTriggers:null,debug:null,flags:c??0};l?.(u,On,a,s),DO(u,f,On)}let A=d[f];L_(A,h,d);let B=null,G=null;if(A[$n]?.length>0){let On=A[$n][0].data;G=On[Eg]??null,B=On[Sg]}let De=[null,Ci.Initial,null,null,null,null,G,B,null,null];wO(d,f,De);let ft=null;G!==null&&w&&(ft=y.get(Or),ft.add(G,{lView:d,tNode:h,lContainer:A}));let An=()=>{ow(De),G!==null&&ft?.cleanup([G])};Sa(0,De,()=>Kl(d,An)),ri(d,An)}function xw(t){let e=C(),n=Rt();if(!Fe(0,e,n))return;let r=dt();if(Te(e,r,t)){let o=H(null);try{let i=!!t,a=It(e,n)[Ro];i===!1&&a===Ci.Initial?Fi(e,n):i===!0&&(a===Ci.Initial||a===ke.Placeholder)&&yt(0,e,n)}finally{H(o)}}}function _w(t){let e=C(),n=Rt();if(!Fe(1,e,n))return;let r=dt();if(Te(e,r,t)){let o=H(null);try{let i=!!t,s=e[N],a=bt(s,n);i===!0&&a.loadingState===$e.NOT_STARTED&&Ma(a,e,n)}finally{H(o)}}}function ww(t){let e=C(),n=Rt();if(!Fe(2,e,n))return;let r=dt();if(Te(e,r,t)){let o=J();if(Fr(o,n).set(6,null),typeof ngServerMode<"u"&&ngServerMode)yt(2,e,n);else{let s=e[se],a=H(null);try{if(!!t===!0){let d=It(e,n)[Vd];Rr(s,d)}}finally{H(a)}}}}function Dw(){let t=C(),e=X();if(!Fe(2,t,e))return;Fr(J(),e).set(7,null),typeof ngServerMode<"u"&&ngServerMode&&yt(2,t,e)}function Ew(t){let e=C(),n=X();Fe(0,e,n)&&vw(Rm({timeout:t}))}function Sw(t){let e=C(),n=X();Fe(1,e,n)&&bw(Rm({timeout:t}))}function Mw(t){let e=C(),n=X();if(!Fe(2,e,n))return;Fr(J(),n).set(0,null),typeof ngServerMode<"u"&&ngServerMode?yt(2,e,n):yw(Rm({timeout:t}),e,n)}function Iw(){let t=C(),e=X();if(!Fe(0,t,e))return;bt(t[N],e).loadingTmplIndex===null&&Fi(t,e),yt(0,t,e)}function kw(){let t=C(),e=X();if(!Fe(1,t,e))return;let n=t[N],r=bt(n,e);r.loadingState===$e.NOT_STARTED&&Ud(r,t,e)}function Nw(){let t=C(),e=X();if(!Fe(2,t,e))return;if(Fr(J(),e).set(1,null),typeof ngServerMode<"u"&&ngServerMode)yt(2,t,e);else{let r=t[se],i=It(t,e)[Vd];Rr(r,i)}}function Tw(t){let e=C(),n=X();Fe(0,e,n)&&vw(Bd(t))}function Aw(t){let e=C(),n=X();Fe(1,e,n)&&bw(Bd(t))}function Ow(t){let e=C(),n=X();if(!Fe(2,e,n))return;Fr(J(),n).set(5,{type:5,delay:t}),typeof ngServerMode<"u"&&ngServerMode?yt(2,e,n):yw(Bd(t),e,n)}function Pw(t,e){let n=C(),r=X();Fe(0,n,r)&&(Fi(n,r),typeof ngServerMode<"u"&&ngServerMode||Li(n,r,t,e,$C,()=>yt(0,n,r),0))}function Rw(t,e){let n=C(),r=X();if(!Fe(1,n,r))return;let o=n[N],i=bt(o,r);i.loadingState===$e.NOT_STARTED&&Li(n,r,t,e,$C,()=>Ma(i,n,r),1)}function Fw(){let t=C(),e=X();if(!Fe(2,t,e))return;Fr(J(),e).set(4,null),typeof ngServerMode<"u"&&ngServerMode&&yt(2,t,e)}function Lw(t,e){let n=C(),r=X();Fe(0,n,r)&&(Fi(n,r),typeof ngServerMode<"u"&&ngServerMode||Li(n,r,t,e,HC,()=>yt(0,n,r),0))}function Vw(t,e){let n=C(),r=X();if(!Fe(1,n,r))return;let o=n[N],i=bt(o,r);i.loadingState===$e.NOT_STARTED&&Li(n,r,t,e,HC,()=>Ma(i,n,r),1)}function jw(){let t=C(),e=X();if(!Fe(2,t,e))return;Fr(J(),e).set(3,null),typeof ngServerMode<"u"&&ngServerMode&&yt(2,t,e)}function Bw(t,e,n){let r=C(),o=X();Fe(0,r,o)&&(Fi(r,o),typeof ngServerMode<"u"&&ngServerMode||Li(r,o,t,e,km,()=>yt(0,r,o),0,n))}function Hw(t,e,n){let r=C(),o=X();if(!Fe(1,r,o))return;let i=r[N],s=bt(i,o);s.loadingState===$e.NOT_STARTED&&Li(r,o,t,e,km,()=>Ma(s,r,o),1,n)}function $w(t){let e=C(),n=X();if(!Fe(2,e,n))return;Fr(J(),n).set(2,t?{type:2,intersectionObserverOptions:t}:null),typeof ngServerMode<"u"&&ngServerMode&&yt(2,e,n)}function Fm(t,e){let n=C(),r=dt();if(Te(n,r,e)){let o=J(),i=Rt();if(kd(i,o,n,t,e))vn(i)&&Qx(n,i.index);else{let a=Be(i,n);hd(n[ee],a,null,i.value,t,e,null)}}return Fm}function T(t,e,n,r){let o=C(),i=dt();if(Te(o,i,e)){let s=J(),a=Rt();fT(a,o,t,e,n,r)}return T}function qs(t){if(ot("NgAnimateEnter"),typeof ngServerMode<"u"&&ngServerMode||!Oo)return qs;let e=C();if(bd(e))return qs;let n=X(),r=e[se].get(we);return xd(),yd(jc(e),n,()=>cP(e,n,t,r)),Cd(e[se]),Kg(e[se],jc(e)),qs}function cP(t,e,n,r){let o=Be(e,t),i=t[ee],s=Sx(n),a=[],l=!1,c=u=>{if(ra(u)!==o)return;let f=u instanceof AnimationEvent?"animationend":"transitionend";r.runOutsideAngular(()=>{i.listen(o,f,d)})},d=u=>{ra(u)===o&&(Yg(u,o)&&(l=!0),dP(u,o,i))};s&&s.length>0&&(r.runOutsideAngular(()=>{a.push(i.listen(o,"animationstart",c)),a.push(i.listen(o,"transitionstart",c))}),AN(o,s,a),Mx(i,o,s),r.runOutsideAngular(()=>{requestAnimationFrame(()=>{l||(Dx(o,xo,Oo),xo.has(o)||(na(i,o,s),Wg(o)))})}))}function dP(t,e,n){let r=mi.get(e);ra(t)!==e||!r||Yg(t,e)&&(t.stopPropagation(),na(n,e,r.classList),Wg(e))}function Ys(t){if(ot("NgAnimateEnter"),typeof ngServerMode<"u"&&ngServerMode||!Oo)return Ys;let e=C();if(bd(e))return Ys;let n=X();return xd(),yd(jc(e),n,()=>uP(e,n,t)),Cd(e[se]),Kg(e[se],jc(e)),Ys}function uP(t,e,n){let r=Be(e,t);n.call(t[ye],{target:r,animationComplete:ON})}function Zs(t){if(ot("NgAnimateLeave"),typeof ngServerMode<"u"&&ngServerMode||!Oo)return Zs;let e=C();if(bd(e))return Zs;let r=X(),o=e[se].get(we);return xd(),Ax(),yd(wo(e),r,()=>pP(e,r,t,o)),Cd(e[se]),Zs}function pP(t,e,n,r){let{promise:o,resolve:i}=Ps(),s=Be(e,t),a=t[ee];Dn.add(t[At]),(wo(t).get(e.index).resolvers??=[]).push(i);let l=Sx(n);return l&&l.length>0?fP(s,e,t,l,a,r):i(),{promise:o,resolve:i}}function fP(t,e,n,r,o,i){RN(t,o);let s=[],a=wo(n).get(e.index)?.resolvers,l,c=!1,d=u=>{ra(u)!==t&&u.type!=="animation-fallback"||(u.type==="animation-fallback"||u.detail?.cancel||Yg(u,t))&&(c=!0,l&&clearTimeout(l),u.type!=="animation-fallback"&&u.stopPropagation(),xo.delete(t),Mh(e,t),na(o,t,r),Ih(a,s),kh(n,e))};i.runOutsideAngular(()=>{s.push(o.listen(t,"animationend",d)),s.push(o.listen(t,"transitionend",d))}),qg(e,t),Mx(o,t,r),i.runOutsideAngular(()=>{requestAnimationFrame(()=>{if(c)return;Dx(t,xo,Oo);let u=xo.get(t);u?(l=setTimeout(()=>{d(new CustomEvent("animation-fallback"))},u.duration+50),s.push(()=>clearTimeout(l))):(Mh(e,t),na(o,t,r),Ih(a,s),kh(n,e))})})}function td(t){if(ot("NgAnimateLeave"),typeof ngServerMode<"u"&&ngServerMode||!Oo)return td;let e=C(),n=X(),r=e[se].get(we),o=e[se].get(Cx);return xd(),Ax(),yd(wo(e),n,()=>hP(e,n,t,r,o)),Cd(e[se]),td}function hP(t,e,n,r,o){let{promise:i,resolve:s}=Ps(),a=Be(e,t),l=[],c=t[ee],d=bd(t);Dn.add(t[At]),(wo(t).get(e.index).resolvers??=[]).push(s);let u=wo(t).get(e.index)?.resolvers;if(d)gc(t,e,a,u,l);else{let f=setTimeout(()=>gc(t,e,a,u,l),o),h={target:a,animationComplete:()=>{gc(t,e,a,u,l),clearTimeout(f)}};qg(e,a),r.runOutsideAngular(()=>{l.push(c.listen(a,"animationend",()=>{gc(t,e,a,u,l),clearTimeout(f)},{once:!0}))}),n.call(t[ye],h)}return{promise:i,resolve:s}}function Uw(){return C()[je][ye]}var Jh=class{destroy(e){}updateValue(e,n){}swap(e,n){let r=Math.min(e,n),o=Math.max(e,n),i=this.detach(o);if(o-r>1){let s=this.detach(r);this.attach(r,i),this.attach(o,s)}else this.attach(r,i)}move(e,n){this.attach(n,this.detach(e))}};function Gf(t,e,n,r,o){return t===n&&Object.is(e,r)?1:Object.is(o(t,e),o(n,r))?-1:0}function gP(t,e,n,r){let o,i,s=0,a=t.length-1,l=void 0;if(Array.isArray(e)){H(r);let c=e.length-1;for(H(null);s<=a&&s<=c;){let d=t.at(s),u=e[s],f=Gf(s,d,s,u,n);if(f!==0){f<0&&t.updateValue(s,u),s++;continue}let h=t.at(a),y=e[c],w=Gf(a,h,c,y,n);if(w!==0){w<0&&t.updateValue(a,y),a--,c--;continue}let A=n(s,d),B=n(a,h),G=n(s,u);if(Object.is(G,B)){let De=n(c,y);Object.is(De,A)?(t.swap(s,a),t.updateValue(a,y),c--,a--):t.move(a,s),t.updateValue(s,u),s++;continue}if(o??=new nd,i??=L0(t,s,a,n),Xh(t,o,s,G))t.updateValue(s,u),s++,a++;else if(i.has(G))o.set(A,t.detach(s)),a--;else{let De=t.create(s,e[s]);t.attach(s,De),s++,a++}}for(;s<=c;)F0(t,o,n,s,e[s]),s++}else if(e!=null){H(r);let c=e[Symbol.iterator]();H(null);let d=c.next();for(;!d.done&&s<=a;){let u=t.at(s),f=d.value,h=Gf(s,u,s,f,n);if(h!==0)h<0&&t.updateValue(s,f),s++,d=c.next();else{o??=new nd,i??=L0(t,s,a,n);let y=n(s,f);if(Xh(t,o,s,y))t.updateValue(s,f),s++,a++,d=c.next();else if(!i.has(y))t.attach(s,t.create(s,f)),s++,a++,d=c.next();else{let w=n(s,u);o.set(w,t.detach(s)),a--}}}for(;!d.done;)F0(t,o,n,t.length,d.value),d=c.next()}for(;s<=a;)t.destroy(t.detach(a--));o?.forEach(c=>{t.destroy(c)})}function Xh(t,e,n,r){return e!==void 0&&e.has(r)?(t.attach(n,e.get(r)),e.delete(r),!0):!1}function F0(t,e,n,r,o){if(Xh(t,e,r,n(r,o)))t.updateValue(r,o);else{let i=t.create(r,o);t.attach(r,i)}}function L0(t,e,n,r){let o=new Set;for(let i=e;i<=n;i++)o.add(r(i,t.at(i)));return o}var nd=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let n=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(n)?(this.kvMap.set(e,this._vMap.get(n)),this._vMap.delete(n)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,n){if(this.kvMap.has(e)){let r=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let o=this._vMap;for(;o.has(r);)r=o.get(r);o.set(r,n)}else this.kvMap.set(e,n)}forEach(e){for(let[n,r]of this.kvMap)if(e(r,n),this._vMap!==void 0){let o=this._vMap;for(;o.has(r);)r=o.get(r),e(r,n)}}};function M(t,e,n,r,o,i,s,a){ot("NgControlFlow");let l=C(),c=J(),d=Qe(c.consts,i);return ko(l,c,t,e,n,r,o,d,256,s,a),zd}function zd(t,e,n,r,o,i,s,a){return ot("NgControlFlow"),mP(t,e,n,r,o,i,s,a),zd}function mP(t,e,n,r,o,i,s,a){let l=C(),c=J(),d=Qe(c.consts,i);ko(l,c,t,e,n,r,o,d,512,s,a)}function I(t,e){ot("NgControlFlow");let n=C(),r=dt(),o=n[r]!==me?n[r]:-1,i=o!==-1?xi(n,$+o):void 0,s=0;if(Te(n,r,t)){let a=H(null);try{if(i!==void 0&&So(i,s),t!==-1){let l=$+t,c=xi(n,l),d=rd(n[N],l),u=dm(c,d,n),f=er(n,d,e,{dehydratedView:u});En(c,f,s,Nr(d,u))}}finally{H(a)}}else if(i!==void 0){let a=d_(i,s);a!==void 0&&(a[ye]=e)}}var eg=class{lContainer;$implicit;$index;constructor(e,n,r){this.lContainer=e,this.$implicit=n,this.$index=r}get $count(){return this.lContainer.length-de}};function tr(t){return t}function ji(t,e){return e}var tg=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,n,r){this.hasEmptyBlock=e,this.trackByFn=n,this.liveCollection=r}};function q(t,e,n,r,o,i,s,a,l,c,d,u,f){ot("NgControlFlow");let h=C(),y=J(),w=l!==void 0,A=C(),B=a?s.bind(A[je][ye]):s,G=new tg(w,B);A[$+t]=G,ko(h,y,t+1,e,n,r,o,Qe(y.consts,i),256),w&&ko(h,y,t+2,l,c,d,u,Qe(y.consts,f),512)}var ng=class extends Jh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,n,r){super(),this.lContainer=e,this.hostLView=n,this.templateTNode=r}get length(){return this.lContainer.length-de}at(e){return this.getLView(e)[ye].$implicit}attach(e,n){let r=n[Cr];this.needsIndexUpdate||=e!==this.length,En(this.lContainer,n,e,Nr(this.templateTNode,r)),vP(this.lContainer,e)}detach(e){return this.needsIndexUpdate||=e!==this.length-1,bP(this.lContainer,e),yP(this.lContainer,e)}create(e,n){let r=Uc(this.lContainer,this.templateTNode.tView.ssrId);return er(this.hostLView,this.templateTNode,new eg(this.lContainer,n,e),{dehydratedView:r})}destroy(e){_a(e[N],e)}updateValue(e,n){this.getLView(e)[ye].$implicit=n}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[ye].$index=e}getLView(e){return CP(this.lContainer,e)}};function Y(t){let e=H(null),n=He();try{let r=C(),o=r[N],i=r[n],s=n+1,a=xi(r,s);if(i.liveCollection===void 0){let c=rd(o,s);i.liveCollection=new ng(a,r,c)}else i.liveCollection.reset();let l=i.liveCollection;if(gP(l,t,i.trackByFn,e),l.updateIndexes(),i.hasEmptyBlock){let c=dt(),d=l.length===0;if(Te(r,c,d)){let u=n+2,f=xi(r,u);if(d){let h=rd(o,u),y=dm(f,h,r),w=er(r,h,void 0,{dehydratedView:y});En(f,w,0,Nr(h,y))}else o.firstUpdatePass&&v_(f),So(f,0)}}}finally{H(e)}}function xi(t,e){return t[e]}function vP(t,e){if(t.length<=de)return;let n=de+e,r=t[n];r&&$N(r)}function bP(t,e){if(t.length<=de)return;let n=de+e,r=t[n];r&&HN(r)}function yP(t,e){return sa(t,e)}function CP(t,e){return d_(t,e)}function rd(t,e){return go(t,e)}var rg=class extends Error{constructor(e,n){super(e,n),this.name="BoundaryError"}},og=class{hostLView;error=null;constructor(e){this.hostLView=e}reset(){this.error=null,mo(this.hostLView)}};function zw(t){ot("NgBoundary");let e=C();e[$+t]=new og(e)}function Gw(t){return C()[$+t]}function Ww(t,e,n){let r=C(),o=dt(),i=r[o]!==me?r[o]:-1,s=i!==-1?xi(r,$+i):void 0,a=0;if(Te(r,o,e)){let l=H(null);try{if(s!==void 0&&So(s,a),e!==-1){let c=$+e,d=xi(r,c),u=rd(r[N],c),f=dm(d,u,r),h;try{let y=r[$+t],w=e===n?void 0:{$error:y.error,$reset:Wf(y)};h=er(r,u,w,{dehydratedView:f}),e===n&&(h[ti]=(A,B)=>{let G=r[$+t];G.error=A;let De=r[se]?.get(_t,null);if(De){let An=r[je][ye].constructor;B.boundary={type:An,reset:Wf(G)},De.onViewError?De.onViewError(A,B):De.handleError(A)}So(d,a),mo(r)})}catch(y){if(e===n){let w=r[$+t];w.error=y;let A=r[se]?.get(_t,null);if(A){let B=Ef(y),G=r[je][ye],De=G.constructor,ft={declarationInstance:G,declarationType:De,boundary:{type:De,reset:Wf(w)}};A.onViewError?A.onViewError(B,ft):A.handleError(B)}mo(r);return}throw y}En(d,h,a,Nr(u,f))}else{let c=r[$+t];throw new rg("Unhandled error in @boundary fell through.",{cause:c.error})}}finally{H(l)}}}function Wf(t){return()=>t.reset()}function re(t,e,n){let r=C(),o=dt();if(Te(r,o,e)){let i=J(),s=Rt();rm(s,r,t,e,r[ee],n)}return re}function ig(t,e,n,r,o){kd(e,t,n,o?"class":"style",r)}function m(t,e,n,r){let o=C(),i=o[N],s=t+$,a=i.firstCreatePass?pm(s,o,2,e,im,Ql(),n,r):i.data[s];if(vn(a)){let l=o[Dt].tracingService;if(l&&l.componentCreate){let c=i.data[a.directiveStart+a.componentOffset];return l.componentCreate(E_(c),()=>(V0(t,e,o,a,r),m))}}return V0(t,e,o,a,r),m}function V0(t,e,n,r,o){if(Md(r,n,t,e,qw),ni(r)){let i=n[N];Sd(i,n,r),Tg(i,r,n)}o!=null&&Ti(n,r)}function v(){let t=J(),e=X(),n=Id(e);return t.firstCreatePass&&fm(t,n),lf(n)&&uf(),sf(),n.classesWithoutHost!=null&&kI(n)&&ig(t,n,C(),n.classesWithoutHost,!0),n.stylesWithoutHost!=null&&NI(n)&&ig(t,n,C(),n.stylesWithoutHost,!1),v}function ve(t,e,n,r){return m(t,e,n,r),v(),ve}function x(t,e,n,r){let o=C(),i=o[N],s=t+$,a=i.firstCreatePass?A_(s,i,2,e,n,r):i.data[s];return Md(a,o,t,e,qw),r!=null&&Ti(o,a),x}function _(){let t=X(),e=Id(t);return lf(e)&&uf(),sf(),_}function Ct(t,e,n,r){return x(t,e,n,r),_(),Ct}var qw=(t,e,n,r,o)=>(ii(!0),jg(e[ee],r,xf()));function Gd(t,e,n){let r=C(),o=r[N],i=t+$,s=o.firstCreatePass?pm(i,r,8,"ng-container",im,Ql(),e,n):o.data[i];if(Md(s,r,t,"ng-container",Yw),ni(s)){let a=r[N];Sd(a,r,s),Tg(a,s,r)}return n!=null&&Ti(r,s),Gd}function Ia(){let t=J(),e=X(),n=Id(e);return t.firstCreatePass&&fm(t,n),Ia}function ka(t,e,n){return Gd(t,e,n),Ia(),ka}function Bi(t,e,n){let r=C(),o=r[N],i=t+$,s=o.firstCreatePass?A_(i,o,8,"ng-container",e,n):o.data[i];return Md(s,r,t,"ng-container",Yw),n!=null&&Ti(r,s),Bi}function Na(){let t=X(),e=Id(t);return Ia}function Lm(t,e,n){return Bi(t,e,n),Na(),Lm}var Yw=(t,e,n,r,o)=>(ii(!0),ax(e[ee],""));var Zw=new R("FOREIGN_CONTEXT"),sg=class extends Yn{get head(){let e=this._lView,n=e[N];return e[n.firstChild.index]}get tail(){let e=this._lView,n=e[N];return e[n.firstChild.next.index]}};function xP(t,e){let n=t[Me],r=t[Pe],o=n[ee],i=Dd(3,r,null,3,0,null,null,null,null,null,null),s=i.data[$]=Oh(i,null,2,$,"",null),a=i.data[$+1]=Oh(i,null,2,$+1,"",null);i.firstChild=s,s.next=a,a.prev=s;let l=wa(n,i,null,0,null,null,null,o,null,null,null),c=l[s.index]=o.createComment(""),d=l[a.index]=o.createComment("");l[Z]&=-5;let u=new sg(l);if(En(t,l,e),!c.parentNode){let f=document.createDocumentFragment();f.appendChild(c),f.appendChild(d);let h=a.index+1;l[h]=f}return u}function Kw(t,e,n){let r=C(),o=J(),i=t+$,s=Qe(o.consts,e),a;o.firstCreatePass?(a=Pr(o,i,4,null,null),Jl()):(a=o.data[i],Xt(a,!1));let l=r[ee],c=l.createComment("");_d(o,r,c,a),Ft(c,r);let d=lm(c,r,c,a);r[i]=d,Ed(r,d);let u=xP(d,0),f=Nf(r,r[Dt].changeDetectionScheduler,()=>{if(f.destroy(),Pt(r))return;let h=H(null);try{let y=n?n():void 0,w=mg(a,r,Zw,8),[A,B]=s[oA](y,w??void 0),G=u.tail,De=G.parentNode;if(De)for(let ft=0;ft<A.length;ft++)tn(l,De,A[ft],G,!1);B&&u.onDestroy(B)}finally{H(h)}})}var od=class{context;constructor(e){this.context=e}get(e,n){return e===Zw?this.context:n}};function Qw(t,e){let n=C(),r=t+$,o=n[r];o[Z]|=4;let i=J(),s=i.data[r],a=Qe(i.consts,e);return[n,o,s,a]}function Jw(t,e){let[n,r,o,i]=Qw(t,e),s=i[__],a=i[x_],l=i[w_];return s(()=>{let d=l?{embeddedViewInjector:new od(l())}:void 0,u=er(n,o,null,d);En(r,u,r.length-de,!1),a(()=>{if(!Pt(u)){let h=r.indexOf(u,de);So(r,h-de)}});let f=u[N];return Eo(f,u,f.firstChild,[])})}function Xw(t,e){let[n,r,o,i]=Qw(t,e),s=i[__],a=i[x_],l=i[w_];return(...c)=>s(()=>{let u=l?{embeddedViewInjector:new od(l())}:void 0,f=er(n,o,c,u);En(r,f,r.length-de,!1),a(()=>{if(!Pt(f)){let y=r.indexOf(f,de);So(r,y-de)}});let h=f[N];return Eo(h,f,h.firstChild,[])})}function j(){return C()}function Fo(t,e,n){let r=C(),o=dt();if(Te(r,o,e)){let i=J(),s=Rt();om(s,r,t,e,r[ee],n)}return Fo}function Vm(t,e,n){let r=C(),o=dt();if(Te(r,o,e)){let i=J(),s=Rt(),a=ec(i.data),l=Jx(a,s,r);om(s,r,t,e,l,n)}return Vm}var eD={marker:"element"},tD={marker:"ICU"},_n;(function(t){t[t.SHIFT=2]="SHIFT",t[t.APPEND_EAGERLY=1]="APPEND_EAGERLY",t[t.COMMENT=2]="COMMENT"})(_n||(_n={}));var pa=0,Ks=0;function _P(t){t&&(pa=pa|1<<Math.min(Ks,31)),Ks++}function wP(t,e,n){try{if(Ks>0){let r=t.data[n],o=Array.isArray(r)?r:r.update,i=bn()-Ks-1;rD(t,e,o,i,pa)}}finally{pa=0,Ks=0}}function DP(t,e,n){let r=t[ee];switch(n){case Node.COMMENT_NODE:return ax(r,e);case Node.TEXT_NODE:return ix(r,e);case Node.ELEMENT_NODE:return jg(r,e,null)}}var Ec=(t,e,n,r)=>(ii(!0),DP(t,n,r));function EP(t,e,n,r){let o=t[ee];for(let i=0;i<e.length;i++){let s=e[i++],a=e[i],l=(s&_n.COMMENT)===_n.COMMENT,c=(s&_n.APPEND_EAGERLY)===_n.APPEND_EAGERLY,d=s>>>_n.SHIFT,u=t[d],f=!1;u===null&&(u=t[d]=Ec(t,d,a,l?Node.COMMENT_NODE:Node.TEXT_NODE),f=Os()),c&&n!==null&&f&&tn(o,n,u,r,!1)}}function nD(t,e,n,r){let o=n[ee],i=null,s;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="string"){let c=e[++a];n[c]===null&&(n[c]=Ec(n,c,l,Node.TEXT_NODE))}else if(typeof l=="number")switch(l&1){case 0:let c=BT(l);i===null&&(i=c,s=o.parentNode(r));let d,u;if(c===i?(d=r,u=s):(d=null,u=Re(n[c])),u!==null){let w=HT(l),A=n[w];tn(o,u,A,d,!1);let B=zs(t,w);if(B!==null&&typeof B=="object"){let G=Ad(B,n);G!==null&&nD(t,B.create[G],n,n[B.anchorIdx])}}break;case 1:let f=l>>>1,h=e[++a],y=e[++a];hd(o,ho(f,n),null,null,h,y,null);break;default:}else switch(l){case tD:let c=e[++a],d=e[++a];if(n[d]===null){let h=n[d]=Ec(n,d,c,Node.COMMENT_NODE);Ft(h,n)}break;case eD:let u=e[++a],f=e[++a];if(n[f]===null){let h=n[f]=Ec(n,f,u,Node.ELEMENT_NODE);Ft(h,n)}break;default:}}}function rD(t,e,n,r,o){for(let i=0;i<n.length;i++){let s=n[i],a=n[++i];if(s&o){let l="";for(let c=i+1;c<=i+a;c++){let d=n[c];if(typeof d=="string")l+=d;else if(typeof d=="number")if(d<0)l+=ne(e[r-d]);else{let u=d>>>2;switch(d&3){case 1:let f=n[++c],h=n[++c],y=t.data[u];if(typeof y=="string")hd(e[ee],e[u],null,y,f,l,h);else{let A=He();Cn(u);try{rm(y,e,f,l,e[ee],h)}finally{Cn(A)}}break;case 0:let w=e[u];w!==null&&sx(e[ee],w,l);break;case 2:SP(t,zs(t,u),e,l);break;case 3:j0(t,zs(t,u),r,e);break}}}}else{let l=n[i+1];if(l>0&&(l&3)===3){let c=l>>>2,d=zs(t,c);e[d.currentCaseLViewIndex]<0&&j0(t,d,r,e)}}i+=a}}function j0(t,e,n,r){let o=r[e.currentCaseLViewIndex];if(o!==null){let i=pa;o<0&&(o=r[e.currentCaseLViewIndex]=~o,i=-1),rD(t,r,e.update[o],n,i)}}function SP(t,e,n,r){let o=MP(n[Dt].locale,e,r);if(Ad(e,n)!==o&&(oD(t,e,n),n[e.currentCaseLViewIndex]=o===null?null:~o,o!==null)){let s=n[e.anchorIdx];s&&nD(t,e.create[o],n,s),KT(n,e.anchorIdx,o)}}function oD(t,e,n){let r=Ad(e,n);if(r!==null){let o=e.remove[r];for(let i=0;i<o.length;i++){let s=o[i];if(s>0){let a=ho(s,n);a!==null&&ba(n[ee],a)}else oD(t,zs(t,~s),n)}}}function MP(t,e,n){let r=e.cases.indexOf(n);if(r===-1)switch(e.type){case 1:{let o=SA(n,t);r=e.cases.indexOf(o),r===-1&&o!=="other"&&(r=e.cases.indexOf("other"));break}case 0:{r=e.cases.indexOf("other");break}}return r===-1?null:r}var id=/�(\d+):?\d*�/gi,IP=/({\s*�\d+:?\d*�\s*,\s*\S{6}\s*,[\s\S]*})/i,kP=/�(\d+)�/,iD=/^\s*(�\d+:?\d*�)\s*,\s*(select|plural)\s*,/,Qs="\uFFFD",NP=/�\/?\*(\d+:\d+)�/gi,TP=/�(\/?[#*]\d+):?\d*�/gi,AP=/\uE500/g;function OP(t){return t.replace(AP," ")}function PP(t,e,n,r,o,i){let s=oi(),a=[],l=[],c=[[]],d=[[]];o=VP(o,i);let u=OP(o).split(TP);for(let f=0;f<u.length;f++){let h=u[f];if((f&1)===0){let y=ag(h);for(let w=0;w<y.length;w++){let A=y[w];if((w&1)===0){let B=A;B!==""&&RP(d[0],t,s,c[0],a,l,n,B)}else{let B=A;if(typeof B!="object")throw new V(702,!1);let De=sD(t,s,c[0],n,a,"",!0).index;lD(d[0],t,n,l,e,B,De)}}}else{let y=h.charCodeAt(0)===47,w=h.charCodeAt(y?1:0),A=$+Number.parseInt(h.substring(y?2:1));if(y)c.shift(),d.shift(),Xt(oi(),!1);else{let B=jT(t,c[0],A);c.unshift([]),Xt(B,!0);let G={kind:2,index:A,children:[],type:w===35?0:1};d[0].push(G),d.unshift(G.children)}}}t.data[r]={create:a,update:l,ast:d[0],parentTNodeIndex:e}}function sD(t,e,n,r,o,i,s){let a=Da(t,r,1,null),l=a<<_n.SHIFT,c=oi();e===c&&(c=null),c===null&&(l|=_n.APPEND_EAGERLY),s&&(l|=_n.COMMENT,DN(zT)),o.push(l,i===null?"":i);let d=cm(t,a,s?32:1,i===null?"":i,null);h_(n,d);let u=d.index;return Xt(d,!1),c!==null&&e!==c&&VT(c,u),d}function RP(t,e,n,r,o,i,s,a){let l=a.match(id),d=sD(e,n,r,s,o,l?null:a,!1).index;l&&sd(i,a,d,null,0,null),t.push({kind:0,index:d})}function FP(t,e,n){let r=X(),o=r.index,i=[];if(t.firstCreatePass&&t.data[e]===null){for(let s=0;s<n.length;s+=2){let a=n[s],l=n[s+1];if(l!==""){if(IP.test(l))throw new Error(`ICU expressions are not supported in attributes. Message: "${l}".`);let c=r.namespace?`:${r.namespace}:${r.value}`:r.value;sd(i,l,o,a,LP(i),lg(a,c))}}t.data[e]=i}}function sd(t,e,n,r,o,i){let s=t.length,a=s+1;t.push(null,null);let l=s+2,c=e.split(id),d=0;for(let u=0;u<c.length;u++){let f=c[u];if(u&1){let h=o+parseInt(f,10);t.push(-1-h),d=d|aD(h)}else f!==""&&t.push(f)}return t.push(n<<2|(r?1:0)),r&&t.push(r,i),t[s]=d,t[a]=t.length-l,d}function LP(t){let e=0;for(let n=0;n<t.length;n++){let r=t[n];typeof r=="number"&&r<0&&e++}return e}function aD(t){return 1<<Math.min(t,31)}function B0(t){let e,n="",r=0,o=!1,i;for(;(e=NP.exec(t))!==null;)o?e[0]===`${Qs}/*${i}${Qs}`&&(r=e.index,o=!1):(n+=t.substring(r,e.index+e[0].length),i=e[1],o=!0);return n+=t.slice(r),n}function VP(t,e){if(UT(e))return B0(t);{let n=t.indexOf(`:${e}${Qs}`)+2+e.toString().length,r=t.search(new RegExp(`${Qs}\\/\\*\\d+:${e}${Qs}`));return B0(t.substring(n,r))}}function lD(t,e,n,r,o,i,s){let a=0,l={type:i.type,currentCaseLViewIndex:Da(e,n,1,null),anchorIdx:s,cases:[],create:[],remove:[],update:[]};$P(r,i,s),LT(e,s,l);let c=i.values,d=[];for(let u=0;u<c.length;u++){let f=c[u],h=[];for(let w=0;w<f.length;w++){let A=f[w];if(typeof A!="string"){let B=h.push(A)-1;f[w]=`<!--\uFFFD${B}\uFFFD-->`}}let y=[];d.push(y),a=BP(y,e,l,n,r,o,i.cases[u],f.join(""),h)|a}a&&UP(r,a,s),t.push({kind:3,index:s,cases:d,currentCaseLViewIndex:l.currentCaseLViewIndex})}function jP(t){let e=[],n=[],r=1,o=0;t=t.replace(iD,function(s,a,l){return l==="select"?r=0:r=1,o=parseInt(a.slice(1),10),""});let i=ag(t);for(let s=0;s<i.length;){let a=i[s++].trim();r===1&&(a=a.replace(/\s*(?:=)?(\w+)\s*/,"$1")),a.length&&e.push(a);let l=ag(i[s++]);e.length>n.length&&n.push(l)}return{type:r,mainBinding:o,cases:e,values:n}}function ag(t){if(!t)return[];let e=0,n=[],r=[],o=/[{}]/g;o.lastIndex=0;let i;for(;i=o.exec(t);){let a=i.index;if(i[0]=="}"){if(n.pop(),n.length==0){let l=t.substring(e,a);iD.test(l)?r.push(jP(l)):r.push(l),e=a+1}}else{if(n.length==0){let l=t.substring(e,a);r.push(l),e=a+1}n.push("{")}}let s=t.substring(e);return r.push(s),r}function BP(t,e,n,r,o,i,s,a,l){let c=[],d=[],u=[];n.cases.push(s),n.create.push(c),n.remove.push(d),n.update.push(u);let h=ex(Ii()).getInertBodyElement(a),y=Vg(h)||h;return y?cD(t,e,n,r,o,c,d,u,y,i,l,0):0}function cD(t,e,n,r,o,i,s,a,l,c,d,u){let f=0,h=SC(l);for(;h;){let y=Da(e,r,1,null);switch(h.nodeType){case Node.ELEMENT_NODE:let w=h,A=ih(w).toLowerCase();if(Object.hasOwn(wh,A)){qf(i,eD,A,c,y),e.data[y]=A;let ft=w.attributes;for(let On=0;On<ft.length;On++){let qr=ft.item(On),al=qr.name.toLowerCase(),iM=!!qr.value.match(id),vb=w.namespaceURI,bb=vb&&JC[vb],yb=bb?`:${bb}:${A}`:A;if(iM)Object.hasOwn(Dh,al)&&sd(a,qr.value,y,qr.name,0,lg(al,yb));else if(Dh[al]){let sM=qr.value;lg(al,yb)?$0(i,y,qr.name,"unsafe:blocked"):$0(i,y,qr.name,sM)}}let An={kind:1,index:y,children:[]};t.push(An),f=cD(An.children,e,n,r,o,i,s,a,h,y,d,u+1)|f,H0(s,y,u)}break;case Node.TEXT_NODE:let B=h.textContent||"",G=B.match(id);qf(i,null,G?"":B,c,y),H0(s,y,u),G&&(f=sd(a,B,y,null,0,null)|f),t.push({kind:0,index:y});break;case Node.COMMENT_NODE:let De=kP.exec(h.textContent||"");if(De){let ft=parseInt(De[1],10),An=d[ft];qf(i,tD,"",c,y),lD(t,e,r,o,c,An,y),HP(s,y,u)}break}h=Cg(h)}return f}function H0(t,e,n){n===0&&t.push(e)}function HP(t,e,n){n===0&&(t.push(~e),t.push(e))}function $P(t,e,n){t.push(aD(e.mainBinding),2,-1-e.mainBinding,n<<2|2)}function UP(t,e,n){t.push(e,1,n<<2|3)}function qf(t,e,n,r,o){e!==null&&t.push(e),t.push(n,o,$T(0,r,o))}function $0(t,e,n,r){t.push(e<<1|1,n,r)}function lg(t,e){let n;if(e){let[r,o]=dx(e,!1);n=ks(o,t,r)}else n=ks("*",t);switch(n){case le.HTML:return Bg;case le.STYLE:return Hg;case le.SCRIPT:return $g;case le.URL:return gd;case le.RESOURCE_URL:return md;case le.ATTRIBUTE_NO_BINDING:return Ug;default:return null}}var U0=0,zP=/\[(�.+?�?)\]/,GP=/\[(�.+?�?)\]|(�\/?\*\d+:\d+�)/g,WP=/({\s*)(VAR_(PLURAL|SELECT)(_\d+)?)(\s*,)/g,qP=/{([A-Z0-9_]+)}/g,YP=/�I18N_EXP_(ICU(_\d+)?)�/g,ZP=/\/\*/,KP=/\d+\:(\d+)/;function QP(t,e={}){let n=t;if(zP.test(t)){let r={},o=[U0];n=n.replace(GP,(i,s,a)=>{let l=s||a,c=r[l]||[];if(c.length||(l.split("|").forEach(w=>{let A=w.match(KP),B=A?parseInt(A[1],10):U0,G=ZP.test(w);c.push([B,G,w])}),r[l]=c),!c.length)throw new Error(`i18n postprocess: unmatched placeholder - ${l}`);let d=o[o.length-1],u=0;for(let w=0;w<c.length;w++)if(c[w][0]===d){u=w;break}let[f,h,y]=c[u];return h?o.pop():d!==f&&o.push(f),c.splice(u,1),y})}return Object.keys(e).length&&(n=n.replace(WP,(r,o,i,s,a,l)=>Object.hasOwn(e,i)?`${o}${e[i]}${l}`:r),n=n.replace(qP,(r,o)=>Object.hasOwn(e,o)?e[o]:r),n=n.replace(YP,(r,o)=>{if(Object.hasOwn(e,o)){let i=e[o];if(!i.length)throw new Error(`i18n postprocess: unmatched ICU - ${r} with key: ${o}`);return i.shift()}return r})),n}function jm(t,e,n=-1){let r=J(),o=C(),i=$+t,s=Qe(r.consts,e),a=oi();if(r.firstCreatePass&&PP(r,a===null?0:a.index,o,i,s,n),r.type===2){let f=o[je];f[Z]|=32}else o[Z]|=32;let l=r.data[i],c=a===o[Pe]?null:a,d=Bx(r,c,o),u=a&&a.type&8?o[a.index]:null;YT(o,i,a,n),EP(o,l.create,d,u),vf(!0)}function Bm(){vf(!1)}function dD(t,e,n){jm(t,e,n),Bm()}function uD(t,e){let n=J(),r=Qe(n.consts,e);FP(n,t+$,r)}function Hm(t){let e=C();return _P(Te(e,dt(),t)),Hm}function pD(t){wP(J(),C(),t+$)}function fD(t,e={}){return QP(t,e)}function k(t,e,n){let r=C(),o=J(),i=X();return Um(o,r,r[ee],i,t,e,n),k}function $m(t,e){let n=X(),r=C(),o=J(),i=ec(o.data),s=Jx(i,n,r);return Um(o,r,s,n,t,e),$m}function ae(t,e,n){let r=C(),o=J(),i=X();return(i.type&3||n)&&M_(i,o,r,n,r[ee],t,e,pi(i,r,e)),ae}function Um(t,e,n,r,o,i,s){let a=!0,l=null;if((r.type&3||s)&&(l??=pi(r,e,i),M_(r,t,e,s,n,o,i,l)&&(a=!1)),a){let c=r.outputs?.[o],d=r.hostDirectiveOutputs?.[o];if(d&&d.length)for(let u=0;u<d.length;u+=2){let f=d[u],h=d[u+1];l??=pi(r,e,i),Gc(r,e,f,h,o,l)}if(c&&c.length)for(let u of c)l??=pi(r,e,i),Gc(r,e,u,o,o,l)}}function b(t=1){return Iy(t)}function JP(t,e){let n=null,r=vN(t);for(let o=0;o<e.length;o++){let i=e[o];if(i==="*"){n=o;continue}if(r===null?bx(t,i,!0):CN(r,i))return o}return n}function hD(t){let e=C()[je][Pe];if(!e.projection){let n=t?t.length:1,r=e.projection=_s(n,null),o=r.slice(),i=e.child;for(;i!==null;){if(i.type!==128){let s=t?JP(i,t):0;s!==null&&(o[s]?o[s].projectionNext=i:r[s]=i,o[s]=i)}i=i.next}}}function gD(t,e=0,n,r,o,i){let s=C(),a=J(),l=r?t+1:null;l!==null&&ko(s,a,l,r,o,i,null,n);let c=Pr(a,$+t,16,null,n||null);c.projection===null&&(c.projection=e),Jl();let u=!s[Cr]||af();s[je][Pe].projection[c.projection]===null&&l!==null?XP(s,a,l):u&&!pd(c)&&tT(a,s,c)}function XP(t,e,n){let r=$+n,o=e.data[r],i=t[r],s=Uc(i,o.tView.ssrId),a=er(t,o,void 0,{dehydratedView:s});En(i,a,0,Nr(o,s))}function zm(t,e,n,r){return H_(t,e,n,r),zm}function Gm(t,e,n){return B_(t,e,n),Gm}function mD(t){let e=C(),n=J(),r=tc();As(r+1);let o=bm(n,r);if(t.dirty&&vy(e)===((o.metadata.flags&2)===2)){if(o.matches===null)t.reset([]);else{let i=U_(e,r);t.reset(i,EC),t.notifyOnChanges()}return!0}return!1}function vD(){return vm(C(),tc())}function Wm(t,e,n,r,o){return G_(e,H_(t,n,r,o)),Wm}function on(t,e,n,r){return G_(t,B_(e,n,r)),on}function Mn(t=1){As(tc()+t)}function bD(t){let e=hf();return Er(e,$+t)}function bc(t,e){return t<<17|e<<2}function Ao(t){return t>>17&32767}function eR(t){return(t&2)==2}function tR(t,e){return t&131071|e<<17}function cg(t){return t|2}function _i(t){return(t&131068)>>2}function Yf(t,e){return t&-131069|e<<2}function nR(t){return(t&1)===1}function dg(t){return t|1}function rR(t,e,n,r,o,i){let s=i?e.classBindings:e.styleBindings,a=Ao(s),l=_i(s);t[r]=n;let c=!1,d;if(Array.isArray(n)){let u=n;d=u[1],(d===null||Xo(u,d)>0)&&(c=!0)}else d=n;if(o)if(l!==0){let f=Ao(t[a+1]);t[r+1]=bc(f,a),f!==0&&(t[f+1]=Yf(t[f+1],r)),t[a+1]=tR(t[a+1],r)}else t[r+1]=bc(a,0),a!==0&&(t[a+1]=Yf(t[a+1],r)),a=r;else t[r+1]=bc(l,0),a===0?a=r:t[l+1]=Yf(t[l+1],r),l=r;c&&(t[r+1]=cg(t[r+1])),z0(t,d,r,!0),z0(t,d,r,!1),oR(e,d,t,r,i),s=bc(a,l),i?e.classBindings=s:e.styleBindings=s}function oR(t,e,n,r,o){let i=o?t.residualClasses:t.residualStyles;i!=null&&typeof e=="string"&&Xo(i,e)>=0&&(n[r+1]=dg(n[r+1]))}function z0(t,e,n,r){let o=t[n+1],i=e===null,s=r?Ao(o):_i(o),a=!1;for(;s!==0&&(a===!1||i);){let l=t[s],c=t[s+1];iR(l,e)&&(a=!0,t[s+1]=r?dg(c):cg(c)),s=r?Ao(c):_i(c)}a&&(t[n+1]=r?cg(o):dg(o))}function iR(t,e){return t===null||e==null||(Array.isArray(t)?t[1]:t)===e?!0:Array.isArray(t)&&typeof e=="string"?Xo(t,e)>=0:!1}var Je={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function yD(t){return t.substring(Je.key,Je.keyEnd)}function sR(t){return t.substring(Je.value,Je.valueEnd)}function aR(t){return _D(t),CD(t,wi(t,0,Je.textEnd))}function CD(t,e){let n=Je.textEnd;return n===e?-1:(e=Je.keyEnd=cR(t,Je.key=e,n),wi(t,e,n))}function lR(t){return _D(t),xD(t,wi(t,0,Je.textEnd))}function xD(t,e){let n=Je.textEnd,r=Je.key=wi(t,e,n);return n===r?-1:(r=Je.keyEnd=dR(t,r,n),r=G0(t,r,n,58),r=Je.value=wi(t,r,n),r=Je.valueEnd=uR(t,r,n),G0(t,r,n,59))}function _D(t){Je.key=0,Je.keyEnd=0,Je.value=0,Je.valueEnd=0,Je.textEnd=t.length}function wi(t,e,n){for(;e<n&&t.charCodeAt(e)<=32;)e++;return e}function cR(t,e,n){for(;e<n&&t.charCodeAt(e)>32;)e++;return e}function dR(t,e,n){let r;for(;e<n&&((r=t.charCodeAt(e))===45||r===95||(r&-33)>=65&&(r&-33)<=90||r>=48&&r<=57);)e++;return e}function G0(t,e,n,r){return e=wi(t,e,n),e<n&&e++,e}function uR(t,e,n){let r=-1,o=-1,i=-1,s=e,a=s;for(;s<n;){let l=t.charCodeAt(s++);if(l===59)return a;l===34||l===39?a=s=W0(t,l,s,n):e===s-4&&i===85&&o===82&&r===76&&l===40?a=s=W0(t,41,s,n):l>32&&(a=s),i=o,o=r,r=l&-33}return a}function W0(t,e,n,r){let o=-1,i=n;for(;i<r;){let s=t.charCodeAt(i++);if(s==e&&o!==92)return i;s==92&&o===92?o=0:o=s}throw new Error}function kt(t,e,n){return ED(t,e,n,!1),kt}function P(t,e){return ED(t,e,null,!0),P}function wD(t){SD(kD,pR,t,!1)}function pR(t,e){for(let n=lR(e);n>=0;n=xD(e,n))kD(t,yD(e),sR(e))}function DD(t){SD(yR,fR,t,!0)}function fR(t,e){for(let n=aR(e);n>=0;n=CD(e,n))ws(t,yD(e),!0)}function ED(t,e,n,r){let o=C(),i=J(),s=yn(2);if(i.firstUpdatePass&&ID(i,t,s,r),e!==me&&Te(o,s,e)){let a=i.data[He()];ND(i,a,o,o[ee],t,o[s+1]=xR(e,n),r,s)}}function SD(t,e,n,r){let o=J(),i=yn(2);o.firstUpdatePass&&ID(o,null,i,r);let s=C();if(n!==me&&Te(s,i,n)){let a=o.data[He()];if(TD(a,r)&&!MD(o,i)){let l=r?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(n=Rl(l,n||"")),ig(o,a,s,n,r)}else CR(o,a,s,s[ee],s[i+1],s[i+1]=bR(t,e,n),r,i)}}function MD(t,e){return e>=t.expandoStartIndex}function ID(t,e,n,r){let o=t.data;if(o[n+1]===null){let i=o[He()],s=MD(t,n);TD(i,r)&&e===null&&!s&&(e=!1),e=hR(o,i,e,r),rR(o,i,e,n,s,r)}}function hR(t,e,n,r){let o=ec(t),i=r?e.residualClasses:e.residualStyles;if(o===null)(r?e.classBindings:e.styleBindings)===0&&(n=Zf(null,t,e,n,r),n=fa(n,e.attrs,r),i=null);else{let s=e.directiveStylingLast;if(s===-1||t[s]!==o)if(n=Zf(o,t,e,n,r),i===null){let l=gR(t,e,r);l!==void 0&&Array.isArray(l)&&(l=Zf(null,t,e,l[1],r),l=fa(l,e.attrs,r),mR(t,e,r,l))}else i=vR(t,e,r)}return i!==void 0&&(r?e.residualClasses=i:e.residualStyles=i),n}function gR(t,e,n){let r=n?e.classBindings:e.styleBindings;if(_i(r)!==0)return t[Ao(r)]}function mR(t,e,n,r){let o=n?e.classBindings:e.styleBindings;t[Ao(o)]=r}function vR(t,e,n){let r,o=e.directiveEnd;for(let i=1+e.directiveStylingLast;i<o;i++){let s=t[i].hostAttrs;r=fa(r,s,n)}return fa(r,e.attrs,n)}function Zf(t,e,n,r,o){let i=null,s=n.directiveEnd,a=n.directiveStylingLast;for(a===-1?a=n.directiveStart:a++;a<s&&(i=e[a],r=fa(r,i.hostAttrs,o),i!==t);)a++;return t!==null&&(n.directiveStylingLast=a),r}function fa(t,e,n){let r=n?1:2,o=-1;if(e!==null)for(let i=0;i<e.length;i++){let s=e[i];typeof s=="number"?o=s:o===r&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),ws(t,s,n?!0:e[++i]))}return t===void 0?null:t}function bR(t,e,n){if(n==null||n==="")return he;let r=[],o=rt(n);if(Array.isArray(o))for(let i=0;i<o.length;i++)t(r,o[i],!0);else if(o instanceof Set)for(let i of o)t(r,i,!0);else if(typeof o=="object")for(let i in o)Object.hasOwn(o,i)&&t(r,i,o[i]);else typeof o=="string"&&e(r,o);return r}function kD(t,e,n){ws(t,e,rt(n))}function yR(t,e,n){let r=String(e);r!==""&&!r.includes(" ")&&ws(t,r,n)}function CR(t,e,n,r,o,i,s,a){o===me&&(o=he);let l=0,c=0,d=0<o.length?o[0]:null,u=0<i.length?i[0]:null;for(;d!==null||u!==null;){let f=l<o.length?o[l+1]:void 0,h=c<i.length?i[c+1]:void 0,y=null,w;d===u?(l+=2,c+=2,f!==h&&(y=u,w=h)):u===null||d!==null&&d<u?(l+=2,y=d):(c+=2,y=u,w=h),y!==null&&ND(t,e,n,r,y,w,s,a),d=l<o.length?o[l]:null,u=c<i.length?i[c]:null}}function ND(t,e,n,r,o,i,s,a){if(!(e.type&3))return;let l=t.data,c=l[a+1],d=nR(c)?q0(l,e,n,o,_i(c),s):void 0;if(!ad(d)){ad(i)||eR(c)&&(i=q0(l,null,n,o,a,s));let u=ho(He(),n);rT(r,s,u,o,i)}}function q0(t,e,n,r,o,i){let s=e===null,a;for(;o>0;){let l=t[o],c=Array.isArray(l),d=c?l[1]:l,u=d===null,f=n[o+1];f===me&&(f=u?he:void 0);let h=u?Ul(f,r):d===r?f:void 0;if(c&&!ad(h)&&(h=Ul(l,r)),ad(h)&&(a=h,s))return a;let y=t[o+1];o=s?Ao(y):_i(y)}if(e!==null){let l=i?e.residualClasses:e.residualStyles;l!=null&&(a=Ul(l,r))}return a}function ad(t){return t!==void 0}function xR(t,e){return t==null||t===""||(typeof e=="string"?t=rt(t)+e:typeof t=="object"&&(t=vs(rt(t)))),t}function TD(t,e){return(t.flags&(e?8:16))!==0}function g(t,e=""){let n=C(),r=J(),o=t+$,i=r.firstCreatePass?Pr(r,o,1,e,null):r.data[o],s=_R(r,n,i,e);n[o]=s,Os()&&_d(r,n,s,i),Xt(i,!1)}var _R=(t,e,n,r)=>(ii(!0),ix(e[ee],r));function AD(t,e){let n=!1,r=bn();for(let i=1;i<e.length;i+=2)n=Te(t,r++,e[i])||n;if(mf(r),!n)return me;let o=e[0];for(let i=1;i<e.length;i+=2)o+=ne(e[i])+(i+1!==e.length?e[i+1]:"");return o}function OD(t,e,n,r=""){return Te(t,dt(),n)?e+ne(n)+r:me}function PD(t,e,n,r,o,i=""){let s=bn(),a=Io(t,s,n,o);return yn(2),a?e+ne(n)+r+ne(o)+i:me}function RD(t,e,n,r,o,i,s,a=""){let l=bn(),c=Rd(t,l,n,o,s);return yn(3),c?e+ne(n)+r+ne(o)+i+ne(s)+a:me}function FD(t,e,n,r,o,i,s,a,l,c=""){let d=bn(),u=Ut(t,d,n,o,s,l);return yn(4),u?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c:me}function LD(t,e,n,r,o,i,s,a,l,c,d,u=""){let f=bn(),h=Ut(t,f,n,o,s,l);return h=Te(t,f+4,d)||h,yn(5),h?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u:me}function VD(t,e,n,r,o,i,s,a,l,c,d,u,f,h=""){let y=bn(),w=Ut(t,y,n,o,s,l);return w=Io(t,y+4,d,f)||w,yn(6),w?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h:me}function jD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w=""){let A=bn(),B=Ut(t,A,n,o,s,l);return B=Rd(t,A+4,d,f,y)||B,yn(7),B?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h+ne(y)+w:me}function BD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w,A,B=""){let G=bn(),De=Ut(t,G,n,o,s,l);return De=Ut(t,G+4,d,f,y,A)||De,yn(8),De?e+ne(n)+r+ne(o)+i+ne(s)+a+ne(l)+c+ne(d)+u+ne(f)+h+ne(y)+w+ne(A)+B:me}function L(t){return z("",t),L}function z(t,e,n){let r=C(),o=OD(r,t,e,n);return o!==me&&nr(r,He(),o),z}function sn(t,e,n,r,o){let i=C(),s=PD(i,t,e,n,r,o);return s!==me&&nr(i,He(),s),sn}function qm(t,e,n,r,o,i,s){let a=C(),l=RD(a,t,e,n,r,o,i,s);return l!==me&&nr(a,He(),l),qm}function Lr(t,e,n,r,o,i,s,a,l){let c=C(),d=FD(c,t,e,n,r,o,i,s,a,l);return d!==me&&nr(c,He(),d),Lr}function Ym(t,e,n,r,o,i,s,a,l,c,d){let u=C(),f=LD(u,t,e,n,r,o,i,s,a,l,c,d);return f!==me&&nr(u,He(),f),Ym}function Zm(t,e,n,r,o,i,s,a,l,c,d,u,f){let h=C(),y=VD(h,t,e,n,r,o,i,s,a,l,c,d,u,f);return y!==me&&nr(h,He(),y),Zm}function Km(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y){let w=C(),A=jD(w,t,e,n,r,o,i,s,a,l,c,d,u,f,h,y);return A!==me&&nr(w,He(),A),Km}function Qm(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w,A){let B=C(),G=BD(B,t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w,A);return G!==me&&nr(B,He(),G),Qm}function Jm(t){let e=C(),n=AD(e,t);return n!==me&&nr(e,He(),n),Jm}function nr(t,e,n){let r=ho(e,t);sx(t[ee],r,n)}function Xm(t,e,n){ac(e)&&(e=e());let r=C(),o=dt();if(Te(r,o,e)){let i=J(),s=Rt();rm(s,r,t,e,r[ee],n)}return Xm}function HD(t,e){let n=ac(t);return n&&t.set(e),n}function ev(t,e){let n=C(),r=J(),o=X();return Um(r,n,n[ee],o,t,e),ev}var $D={};function rr(t){ot("NgLet");let e=J(),n=C(),r=t+$,o=Pr(e,r,128,null,null);return Xt(o,!1),Ns(e,n,r,$D),rr}function Vr(t){let e=J(),n=C(),r=He();return Ns(e,n,r,t),t}function jr(t){let e=hf(),n=Er(e,$+t);if(n===$D)throw new V(314,!1);return n}function UD(t,e){let n=J(),r=C(),o=r[ee],i="data-ng-source-location";for(let[s,a,l,c]of e){let d=go(n,s+$),u=ho(s+$,r);if(!u.hasAttribute(i)){let f=`${t}@o:${a},l:${l},c:${c}`;o.setAttribute(u,i,f)}}}function zD(t){return Te(C(),dt(),t)?ne(t):me}function GD(t,e,n=""){return OD(C(),t,e,n)}function WD(t,e,n,r,o=""){return PD(C(),t,e,n,r,o)}function qD(t,e,n,r,o,i,s=""){return RD(C(),t,e,n,r,o,i,s)}function YD(t,e,n,r,o,i,s,a,l=""){return FD(C(),t,e,n,r,o,i,s,a,l)}function ZD(t,e,n,r,o,i,s,a,l,c,d=""){return LD(C(),t,e,n,r,o,i,s,a,l,c,d)}function KD(t,e,n,r,o,i,s,a,l,c,d,u,f=""){return VD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f)}function QD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y=""){return jD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f,h,y)}function JD(t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w,A=""){return BD(C(),t,e,n,r,o,i,s,a,l,c,d,u,f,h,y,w,A)}function XD(t){return AD(C(),t)}function eE(t,e,n){let r=lt()+t,o=C();return o[r]===me?rn(o,r,e(n,o)):Ai(o,r)}function tE(){}function Y0(t,e,n){let r=J();r.firstCreatePass&&nE(e,r.data,r.blueprint,Jt(t),n)}function nE(t,e,n,r,o){if(t=fe(t),Array.isArray(t))for(let i=0;i<t.length;i++)nE(t[i],e,n,r,o);else{let i=J(),s=C(),a=X(),l=oo(t)?t:fe(t.provide),c=Yp(t),d=a.providerIndexes&1048575,u=a.directiveStart,f=a.providerIndexes>>20;if(oo(t)||!t.multi){let h=new _o(c,o,U,null),y=Qf(l,e,o?d:d+f,u);y===-1?(nh(Ac(a,s),i,l),Kf(i,t,e.length),e.push(l),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(h),s.push(h)):(n[y]=h,s[y]=h)}else{let h=Qf(l,e,d+f,u),y=Qf(l,e,d,d+f),w=h>=0&&n[h],A=y>=0&&n[y];if(o&&!A||!o&&!w){nh(Ac(a,s),i,l);let B=ER(o?DR:wR,n.length,o,r,c,t);!o&&A&&(n[y].providerFactory=B),Kf(i,t,e.length,0),e.push(l),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(B),s.push(B)}else{let B=rE(n[o?y:h],c,!o&&r);Kf(i,t,h>-1?h:y,B)}!o&&r&&A&&n[y].componentProviders++}}}function Kf(t,e,n,r){let o=oo(e),i=hy(e);if(o||i){let l=(i?fe(e.useClass):e).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!o&&e.multi){let d=c.indexOf(n);d===-1?c.push(n,[r,l]):c[d+1].push(r,l)}else c.push(n,l)}}}function rE(t,e,n){return n&&t.componentProviders++,t.multi.push(e)-1}function Qf(t,e,n,r){for(let o=n;o<r;o++)if(e[o]===t)return o;return-1}function wR(t,e,n,r,o){return ug(this.multi,[])}function DR(t,e,n,r,o){let i=this.multi,s;if(this.providerFactory){let a=this.providerFactory.componentProviders,l=Js(r,r[N],this.providerFactory.index,o);s=l.slice(0,a),ug(i,s);for(let c=a;c<l.length;c++)s.push(l[c])}else s=[],ug(i,s);return s}function ug(t,e){for(let n=0;n<t.length;n++){let r=t[n];e.push(r())}return e}function ER(t,e,n,r,o,i){let s=new _o(t,n,U,null);return s.multi=[],s.index=e,s.componentProviders=0,rE(s,o,r&&!n),s}function Se(t,e){return n=>{n.providersResolver=(r,o)=>Y0(r,o?o(t):t,!1),e&&(n.viewProvidersResolver=(r,o)=>Y0(r,o?o(e):e,!0))}}function oE(t){return e=>{t.length<1||(e.getExternalStyles=n=>t.map(o=>o+"?ngcomp"+(n?"="+encodeURIComponent(n):"")+"&e="+e.encapsulation))}}function iE(t,e,n){let r=t.\u0275cmp;r.directiveDefs=Kc(e,Y_),r.pipeDefs=Kc(n,Bn)}function sE(t,e){return Kn(()=>{let n=jl(t);n.declarations=yc(e.declarations||he),n.imports=yc(e.imports||he),n.exports=yc(e.exports||he),e.bootstrap&&(n.bootstrap=yc(e.bootstrap)),bi.registerNgModule(t,e)})}function yc(t){if(typeof t=="function")return t;let e=Qt(t);return e.some(Fl)?()=>e.map(fe).map(Z0):e.map(Z0)}function Z0(t){return D_(t)?t.ngModule:t}var SR=()=>null,aE=()=>{},K0=!1,lE=new R("");function cE(t){t.requested&&t.activated&&aE(t.injector,t.document)}function dE(){if(K0||(K0=!0,Bk(),ot("NgIncrementalHydration"),SR=()=>new fh,aE=(t,e)=>{let n=Wk(t),r=GT(e,e.body);oP(t,n,r),Vk(e,t)}),typeof ngServerMode>"u"||!ngServerMode){let e=C()[se].get(lE,null,{optional:!0});e!==null&&!e.activated&&(e.activated=!0,cE(e))}}function uE(t,e){let n=lt()+t,r=C();return r[n]===me?rn(r,n,e()):Ai(r,n)}function pE(t,e,n){return xE(C(),lt(),t,e,n)}function fE(t,e,n,r){return _E(C(),lt(),t,e,n,r)}function hE(t,e,n,r,o){return wE(C(),lt(),t,e,n,r,o)}function gE(t,e,n,r,o,i,s){return DE(C(),lt(),t,e,n,r,o,i)}function mE(t,e,n,r,o,i,s){let a=lt()+t,l=C(),c=Ut(l,a,n,r,o,i);return Te(l,a+4,s)||c?rn(l,a+5,e(n,r,o,i,s)):Ai(l,a+5)}function vE(t,e,n,r,o,i,s,a){let l=lt()+t,c=C(),d=Ut(c,l,n,r,o,i);return Io(c,l+4,s,a)||d?rn(c,l+6,e(n,r,o,i,s,a)):Ai(c,l+6)}function bE(t,e,n,r,o,i,s,a,l){let c=lt()+t,d=C(),u=Ut(d,c,n,r,o,i);return Rd(d,c+4,s,a,l)||u?rn(d,c+7,e(n,r,o,i,s,a,l)):Ai(d,c+7)}function yE(t,e,n,r,o,i,s,a,l,c){let d=lt()+t,u=C(),f=Ut(u,d,n,r,o,i);return Ut(u,d+4,s,a,l,c)||f?rn(u,d+8,e(n,r,o,i,s,a,l,c)):Ai(u,d+8)}function CE(t,e,n){return EE(C(),lt(),t,e,n)}function Ta(t,e){let n=t[e];return n===me?void 0:n}function xE(t,e,n,r,o,i){let s=e+n;return Te(t,s,o)?rn(t,s+1,i?r.call(i,o):r(o)):Ta(t,s+1)}function _E(t,e,n,r,o,i,s){let a=e+n;return Io(t,a,o,i)?rn(t,a+2,s?r.call(s,o,i):r(o,i)):Ta(t,a+2)}function wE(t,e,n,r,o,i,s,a){let l=e+n;return Rd(t,l,o,i,s)?rn(t,l+3,a?r.call(a,o,i,s):r(o,i,s)):Ta(t,l+3)}function DE(t,e,n,r,o,i,s,a,l){let c=e+n;return Ut(t,c,o,i,s,a)?rn(t,c+4,l?r.call(l,o,i,s,a):r(o,i,s,a)):Ta(t,c+4)}function EE(t,e,n,r,o,i){let s=e+n,a=!1;for(let l=0;l<o.length;l++)Te(t,s++,o[l])&&(a=!0);return a?rn(t,s,r.apply(i,o)):Ta(t,s)}function SE(t,e){let n=J(),r,o=t+$;n.firstCreatePass?(r=MR(e,n.pipeRegistry),n.data[o]=r,r.onDestroy&&(n.destroyHooks??=[]).push(o,r.onDestroy)):r=n.data[o];let i=r.factory||(r.factory=gr(r.type,!0)),s,a=gt(U);try{let l=Tc(!1),c=i();return Tc(l),Ns(n,C(),o,c),c}finally{gt(a)}}function MR(t,e){if(e)for(let n=e.length-1;n>=0;n--){let r=e[n];if(t===r.name)return r}}function ME(t,e,n){let r=t+$,o=C(),i=Er(o,r);return Aa(o,r)?xE(o,lt(),e,i.transform,n,i):i.transform(n)}function IE(t,e,n,r){let o=t+$,i=C(),s=Er(i,o);return Aa(i,o)?_E(i,lt(),e,s.transform,n,r,s):s.transform(n,r)}function kE(t,e,n,r,o){let i=t+$,s=C(),a=Er(s,i);return Aa(s,i)?wE(s,lt(),e,a.transform,n,r,o,a):a.transform(n,r,o)}function NE(t,e,n,r,o,i){let s=t+$,a=C(),l=Er(a,s);return Aa(a,s)?DE(a,lt(),e,l.transform,n,r,o,i,l):l.transform(n,r,o,i)}function TE(t,e,n){let r=t+$,o=C(),i=Er(o,r);return Aa(o,r)?EE(o,lt(),e,i.transform,n,i):i.transform.apply(i,n)}function Aa(t,e){return t[N].data[e].pure}function AE(t,e){return Td(t,e)}function OE(t,e){return()=>{try{return bi.getComponentDependencies(t,e).dependencies}catch(n){throw console.error(`Computing dependencies in local compilation mode for the component "${t.name}" failed with the exception:`,n),n}}}function Xe(t,e){let n=We(t);n!==null&&(n.debugInfo=e)}function PE(t,e,n){let r=`./@ng/component?c=${t}&t=${encodeURIComponent(e)}`;return new URL(r,n).href}function RE(t,e,n,r,o=null,i=null){let s=We(t);e.apply(null,[t,n,...r]);let{newDef:a,oldDef:l}=IR(s,We(t));if(t[gn]=a,l.tView){let c=hk().values();for(let d of c)Dr(d)&&d[Me]===null&&Sc(o,i,a,l,d)}}function IR(t,e){let n={...t};return{newDef:Object.assign(t,e,{directiveDefs:n.directiveDefs,pipeDefs:n.pipeDefs,setInput:n.setInput,type:n.type}),oldDef:n}}function Sc(t,e,n,r,o){let i=o[N];if(i===r.tView){NR(t,e,n,r,o);return}for(let s=$;s<i.bindingStartIndex;s++){let a=o[s];if(qe(a)){Ke(a[tt])&&Sc(t,e,n,r,a[tt]);for(let l=de;l<a.length;l++)Sc(t,e,n,r,a[l])}else Ke(a)&&Sc(t,e,n,r,a)}}function kR(t,e){t.componentReplaced?.(e.id)}function NR(t,e,n,r,o){let i=o[ye],s=o[tt],a=o[Me],l=o[Pe],c=o[se].get(we,null),d=()=>{if(r.encapsulation===nt.ShadowDom||r.encapsulation===nt.ExperimentalIsolatedShadowDom){let y=s.cloneNode(!1);s.replaceWith(y),s=y}let u=qx(n),f=wa(a,u,i,nm(n),s,l,null,null,null,null,null);TR(a,o,f,l.index),_a(o[N],o),aa(o);let h=o[Dt].rendererFactory;kR(h,r),f[ee]=h.createRenderer(s,n),Lx(o[N],o),AR(l),Nd(u,f,i),f[Z]&=-1025,i_(u,f,u.template,i)};c===null?Q0(t,e,d):c.run(()=>Q0(t,e,d))}function Q0(t,e,n){try{n()}catch(r){let o=r;if(e!==null&&o.message){let i=o.message+(o.stack?`
`+o.stack:"");t?.hot?.send?.("angular:invalidate",{id:e,message:i,error:!0})}throw r}}function TR(t,e,n,r){for(let o=$;o<t[N].bindingStartIndex;o++){let i=t[o];if((Ke(i)||qe(i))&&i[at]===e){i[at]=n;break}}t[xr]===e&&(t[xr]=n),t[Ss]===e&&(t[Ss]=n),n[at]=e[at],e[at]=null,t[r]=n}function AR(t){if(t.projection!==null){for(let e of t.projection)sC(e)&&(e.projectionNext=null,e.flags&=-3);t.projection=null}}var Wn={\u0275\u0275animateEnter:qs,\u0275\u0275animateEnterListener:Ys,\u0275\u0275animateLeave:Zs,\u0275\u0275animateLeaveListener:td,\u0275\u0275attribute:T,\u0275\u0275defineComponent:pe,\u0275\u0275defineDirective:oe,\u0275\u0275defineInjectable:W,\u0275\u0275defineInjector:Ht,\u0275\u0275defineNgModule:Sn,\u0275\u0275defineService:Ne,\u0275\u0275definePipe:Em,\u0275\u0275directiveInject:U,\u0275\u0275getInheritedFactory:ie,\u0275\u0275inject:Q,\u0275\u0275injectAttribute:cd,\u0275\u0275invalidFactory:k_,\u0275\u0275invalidFactoryDep:$l,\u0275\u0275templateRefExtractor:AE,\u0275\u0275resetView:S,\u0275\u0275HostDirectivesFeature:tw,\u0275\u0275NgOnChangesFeature:zt,\u0275\u0275ControlFeature:Ri,\u0275\u0275ProvidersFeature:Se,\u0275\u0275InheritDefinitionFeature:K,\u0275\u0275ExternalStylesFeature:oE,\u0275\u0275nextContext:b,\u0275\u0275namespaceHTML:Un,\u0275\u0275namespaceMathML:Cf,\u0275\u0275namespaceSVG:$t,\u0275\u0275enableBindings:cf,\u0275\u0275disableBindings:df,\u0275\u0275elementStart:m,\u0275\u0275elementEnd:v,\u0275\u0275element:ve,\u0275\u0275foreignComponent:Kw,\u0275\u0275foreignContent:Jw,\u0275\u0275foreignContentFn:Xw,\u0275\u0275elementContainerStart:Gd,\u0275\u0275elementContainerEnd:Ia,\u0275\u0275domElement:Ct,\u0275\u0275domElementStart:x,\u0275\u0275domElementEnd:_,\u0275\u0275domElementContainer:Lm,\u0275\u0275domElementContainerStart:Bi,\u0275\u0275domElementContainerEnd:Na,\u0275\u0275domTemplate:Mm,\u0275\u0275domListener:ae,\u0275\u0275elementContainer:ka,\u0275\u0275pureFunction0:uE,\u0275\u0275pureFunction1:pE,\u0275\u0275pureFunction2:fE,\u0275\u0275pureFunction3:hE,\u0275\u0275pureFunction4:gE,\u0275\u0275pureFunction5:mE,\u0275\u0275pureFunction6:vE,\u0275\u0275pureFunction7:bE,\u0275\u0275pureFunction8:yE,\u0275\u0275pureFunctionV:CE,\u0275\u0275getCurrentView:j,\u0275\u0275restoreView:E,\u0275\u0275listener:k,\u0275\u0275projection:gD,\u0275\u0275syntheticHostProperty:Vm,\u0275\u0275syntheticHostListener:$m,\u0275\u0275pipeBind1:ME,\u0275\u0275pipeBind2:IE,\u0275\u0275pipeBind3:kE,\u0275\u0275pipeBind4:NE,\u0275\u0275pipeBindV:TE,\u0275\u0275projectionDef:hD,\u0275\u0275domProperty:Fo,\u0275\u0275ariaProperty:Fm,\u0275\u0275property:re,\u0275\u0275control:ze,\u0275\u0275controlCreate:Ue,\u0275\u0275pipe:SE,\u0275\u0275queryRefresh:mD,\u0275\u0275queryAdvance:Mn,\u0275\u0275viewQuery:Gm,\u0275\u0275viewQuerySignal:on,\u0275\u0275loadQuery:vD,\u0275\u0275contentQuery:zm,\u0275\u0275contentQuerySignal:Wm,\u0275\u0275reference:bD,\u0275\u0275invalid:tE,\u0275\u0275classMap:DD,\u0275\u0275styleMap:wD,\u0275\u0275styleProp:kt,\u0275\u0275classProp:P,\u0275\u0275advance:p,\u0275\u0275template:Ea,\u0275\u0275conditional:I,\u0275\u0275conditionalCreate:M,\u0275\u0275conditionalBranchCreate:zd,\u0275\u0275boundaryCreate:zw,\u0275\u0275boundaryUpdate:Ww,\u0275\u0275getBoundary:Gw,\u0275\u0275defer:Cw,\u0275\u0275deferWhen:xw,\u0275\u0275deferOnIdle:Ew,\u0275\u0275deferOnImmediate:Iw,\u0275\u0275deferOnTimer:Tw,\u0275\u0275deferOnHover:Pw,\u0275\u0275deferOnInteraction:Lw,\u0275\u0275deferOnViewport:Bw,\u0275\u0275deferPrefetchWhen:_w,\u0275\u0275deferPrefetchOnIdle:Sw,\u0275\u0275deferPrefetchOnImmediate:kw,\u0275\u0275deferPrefetchOnTimer:Aw,\u0275\u0275deferPrefetchOnHover:Rw,\u0275\u0275deferPrefetchOnInteraction:Vw,\u0275\u0275deferPrefetchOnViewport:Hw,\u0275\u0275deferHydrateWhen:ww,\u0275\u0275deferHydrateNever:Dw,\u0275\u0275deferHydrateOnIdle:Mw,\u0275\u0275deferHydrateOnImmediate:Nw,\u0275\u0275deferHydrateOnTimer:Ow,\u0275\u0275deferHydrateOnHover:Fw,\u0275\u0275deferHydrateOnInteraction:jw,\u0275\u0275deferHydrateOnViewport:$w,\u0275\u0275deferEnableTimerScheduling:dw,\u0275\u0275enableIncrementalHydrationRuntime:dE,\u0275\u0275repeater:Y,\u0275\u0275repeaterCreate:q,\u0275\u0275repeaterTrackByIndex:tr,\u0275\u0275repeaterTrackByIdentity:ji,\u0275\u0275componentInstance:Uw,\u0275\u0275text:g,\u0275\u0275textInterpolate:L,\u0275\u0275textInterpolate1:z,\u0275\u0275textInterpolate2:sn,\u0275\u0275textInterpolate3:qm,\u0275\u0275textInterpolate4:Lr,\u0275\u0275textInterpolate5:Ym,\u0275\u0275textInterpolate6:Zm,\u0275\u0275textInterpolate7:Km,\u0275\u0275textInterpolate8:Qm,\u0275\u0275textInterpolateV:Jm,\u0275\u0275i18n:dD,\u0275\u0275i18nAttributes:uD,\u0275\u0275i18nExp:Hm,\u0275\u0275i18nStart:jm,\u0275\u0275i18nEnd:Bm,\u0275\u0275i18nApply:pD,\u0275\u0275i18nPostprocess:fD,\u0275\u0275resolveWindow:Ni,\u0275\u0275resolveDocument:vd,\u0275\u0275resolveBody:mx,\u0275\u0275setComponentScope:iE,\u0275\u0275setNgModuleScope:sE,\u0275\u0275registerNgModuleType:Sm,\u0275\u0275getComponentDepsFactory:OE,\u0275setClassDebugInfo:Xe,\u0275\u0275declareLet:rr,\u0275\u0275storeLet:Vr,\u0275\u0275arrowFunction:eE,\u0275\u0275readContextLet:jr,\u0275\u0275attachSourceLocations:UD,\u0275\u0275interpolate:zD,\u0275\u0275interpolate1:GD,\u0275\u0275interpolate2:WD,\u0275\u0275interpolate3:qD,\u0275\u0275interpolate4:YD,\u0275\u0275interpolate5:ZD,\u0275\u0275interpolate6:KD,\u0275\u0275interpolate7:QD,\u0275\u0275interpolate8:JD,\u0275\u0275interpolateV:XD,\u0275\u0275sanitizeHtml:Bg,\u0275\u0275sanitizeStyle:Hg,\u0275\u0275sanitizeResourceUrl:md,\u0275\u0275sanitizeScript:$g,\u0275\u0275validateAttribute:Ug,\u0275\u0275sanitizeUrl:gd,\u0275\u0275sanitizeUrlOrResourceUrl:fx,\u0275\u0275trustConstantHtml:ux,\u0275\u0275trustConstantResourceUrl:px,forwardRef:be,resolveForwardRef:fe,\u0275\u0275twoWayProperty:Xm,\u0275\u0275twoWayBindingSet:HD,\u0275\u0275twoWayListener:ev,\u0275\u0275replaceMetadata:RE,\u0275\u0275getReplaceMetadataURL:PE},Us=null;function FE(t){Us!==null&&(t.defaultEncapsulation!==Us.defaultEncapsulation||t.preserveWhitespaces!==Us.preserveWhitespaces)||(Us=t)}function OR(){return Us}var Mc=[];function PR(t,e){Mc.push({moduleType:t,ngModule:e})}var Jf=!1;function LE(){if(!Jf){Jf=!0;try{for(let t=Mc.length-1;t>=0;t--){let{moduleType:e,ngModule:n}=Mc[t];n.declarations&&n.declarations.every(VE)&&(Mc.splice(t,1),RR(e,n))}}finally{Jf=!1}}}function VE(t){return Array.isArray(t)?t.every(VE):!!fe(t)}function jE(t,e={}){BE(t,e),e.id!==void 0&&Sm(t,e.id),PR(t,e)}function BE(t,e,n=!1){let r=Qt(e.declarations||he),o=null;Object.defineProperty(t,Vl,{configurable:!0,get:()=>(o===null&&(o=vt({usage:0,kind:"NgModule",type:t}).compileNgModule(Wn,`ng:///${t.name}/\u0275mod.js`,{type:t,bootstrap:Qt(e.bootstrap||he).map(fe),declarations:r.map(fe),imports:Qt(e.imports||he).map(fe).map(J0),exports:Qt(e.exports||he).map(fe).map(J0),schemas:e.schemas?Qt(e.schemas):null,id:e.id||null}),o.schemas||(o.schemas=[])),o)});let i=null;Object.defineProperty(t,jt,{get:()=>{if(i===null){let a=vt({usage:0,kind:"NgModule",type:t});i=a.compileFactory(Wn,`ng:///${t.name}/\u0275fac.js`,{name:t.name,type:t,deps:ga(t),target:a.FactoryTarget.NgModule,typeArgumentCount:0})}return i},configurable:!1});let s=null;Object.defineProperty(t,us,{get:()=>{if(s===null){let a={name:t.name,type:t,providers:e.providers||he,imports:[(e.imports||he).map(fe),(e.exports||he).map(fe)]};s=vt({usage:0,kind:"NgModule",type:t}).compileInjector(Wn,`ng:///${t.name}/\u0275inj.js`,a)}return s},configurable:!1})}function RR(t,e){let n=Qt(e.declarations||he),r=nv(t);n.forEach(o=>{if(o=fe(o),Object.hasOwn(o,gn)){let s=We(o);tv(s,r)}else!Object.hasOwn(o,br)&&!Object.hasOwn(o,bs)&&(o.ngSelectorScope=t)})}function tv(t,e){t.directiveDefs=()=>Array.from(e.compilation.directives).map(n=>Object.hasOwn(n,gn)?We(n):Kt(n)).filter(n=>!!n),t.pipeDefs=()=>Array.from(e.compilation.pipes).map(n=>Bn(n)),t.schemas=e.schemas,t.tView=null}function nv(t){if(yo(t)){let e=bi.getNgModuleScope(t);return{schemas:jl(t).schemas||null,...e}}else if(Qo(t)){if((We(t)||Kt(t))!==null)return{schemas:null,compilation:{directives:new Set,pipes:new Set},exported:{directives:new Set([t]),pipes:new Set}};if(Bn(t)!==null)return{schemas:null,compilation:{directives:new Set,pipes:new Set},exported:{directives:new Set,pipes:new Set([t])}}}throw new Error(`${t.name} does not have a module def (\u0275mod property)`)}function J0(t){return D_(t)?t.ngModule:t}var Xf=0;function HE(t,e){let n=null;rO(t,e),UE(t,e),Object.defineProperty(t,gn,{get:()=>{if(n===null){let r=vt({usage:0,kind:"component",type:t});if(e.foreignImports!==void 0)throw new Error(`Foreign components are not supported in JIT mode. Component '${t.name}' cannot specify 'foreignImports'.`);if(X_(e)){let d=[`Component '${t.name}' is not resolved:`];throw e.templateUrl&&d.push(` - templateUrl: ${e.templateUrl}`),e.styleUrls&&e.styleUrls.length&&d.push(` - styleUrls: ${JSON.stringify(e.styleUrls)}`),e.styleUrl&&d.push(` - styleUrl: ${e.styleUrl}`),d.push("Did you run and wait for 'resolveComponentResources()'?"),new Error(d.join(`
`))}let o=OR(),i=e.preserveWhitespaces;i===void 0&&(o!==null&&o.preserveWhitespaces!==void 0?i=o.preserveWhitespaces:i=!1);let s=e.encapsulation;s===void 0&&(o!==null&&o.defaultEncapsulation!==void 0?s=o.defaultEncapsulation:s=nt.Emulated);let a=e.templateUrl||`ng:///${t.name}/template.html`,l=zE(t,e),c={...l,typeSourceSpan:r.createParseSourceSpan("Component",t.name,a),template:e.template||"",preserveWhitespaces:i,styles:typeof e.styles=="string"?[e.styles]:e.styles||he,animations:e.animations,declarations:[],changeDetection:e.changeDetection,encapsulation:s,viewProviders:e.viewProviders||null,hasDirectiveDependencies:!l.isStandalone||e.imports!=null&&e.imports.length>0};Xf++;try{if(c.usesInheritance&&GE(t),n=r.compileComponent(Wn,a,c),c.isStandalone){let d=Qt(e.imports||he),{directiveDefs:u,pipeDefs:f}=FR(t,d);n.directiveDefs=u,n.pipeDefs=f,n.dependencies=()=>d.map(fe)}}finally{Xf--}if(Xf===0&&LE(),LR(t)){let d=nv(t.ngSelectorScope);tv(n,d)}if(e.schemas)if(c.isStandalone)n.schemas=e.schemas;else throw new Error(`The 'schemas' was specified for the ${Bp(t)} but is only valid on a component that is standalone.`);else c.isStandalone&&(n.schemas=[])}return n},set:r=>{n=r},configurable:!1})}function FR(t,e){return{directiveDefs:()=>Gs(t)?[...bi.getStandaloneComponentScope(t,e).compilation.directives].map(i=>We(i)||Kt(i)).filter(i=>i!==null):[],pipeDefs:()=>Gs(t)?[...bi.getStandaloneComponentScope(t,e).compilation.pipes].map(i=>Bn(i)).filter(i=>i!==null):[]}}function LR(t){return t.ngSelectorScope!==void 0}function rv(t,e){let n=null;UE(t,e||{}),Object.defineProperty(t,br,{get:()=>{if(n===null){let r=$E(t,e||{});n=vt({usage:0,kind:"directive",type:t}).compileDirective(Wn,r.sourceMapUrl,r.metadata)}return n},configurable:!1})}function $E(t,e){let n=t&&t.name,r=`ng:///${n}/\u0275dir.js`,o=vt({usage:0,kind:"directive",type:t}),i=zE(t,e);return i.typeSourceSpan=o.createParseSourceSpan("Directive",n,r),i.usesInheritance&&GE(t),{metadata:i,sourceMapUrl:r}}function UE(t,e){let n=null;Object.defineProperty(t,jt,{get:()=>{if(n===null){let r=$E(t,e),o=vt({usage:0,kind:"directive",type:t});n=o.compileFactory(Wn,`ng:///${t.name}/\u0275fac.js`,{name:r.metadata.name,type:r.metadata.type,typeArgumentCount:0,deps:ga(t),target:o.FactoryTarget.Directive})}return n},configurable:!1})}function VR(t){return Object.getPrototypeOf(t.prototype)===Object.prototype}function zE(t,e){let n=yg(),r=n.ownPropMetadata(t);return{name:t.name,legacyOptionalChaining:!1,type:t,selector:e.selector!==void 0?e.selector:null,host:e.host||Hn,propMetadata:r,inputs:e.inputs||he,outputs:e.outputs||he,queries:X0(t,r,WE),lifecycle:{usesOnChanges:n.hasLifecycleHook(t,"ngOnChanges")},controlCreate:n.hasLifecycleHook(t,"\u0275ngControlCreate")?{passThroughInput:null}:null,typeSourceSpan:null,usesInheritance:!VR(t),exportAs:HR(e.exportAs),providers:e.providers||null,viewQueries:X0(t,r,qE),isStandalone:e.standalone===void 0?!0:!!e.standalone,hostDirectives:e.hostDirectives?.map(o=>typeof o=="function"?{directive:o}:o)||null}}function GE(t){let e=Object.prototype,n=Object.getPrototypeOf(t.prototype).constructor;for(;n&&n!==e;)!Object.hasOwn(n,br)&&!Object.hasOwn(n,gn)&&UR(n)&&rv(n,null),n=Object.getPrototypeOf(n)}function jR(t){return typeof t=="string"?ZE(t):fe(t)}function BR(t,e){return{propertyName:t,predicate:jR(e.selector),descendants:e.descendants,first:e.first,read:e.read?e.read:null,static:!!e.static,emitDistinctChangesOnly:!!e.emitDistinctChangesOnly,isSignal:!!e.isSignal}}function X0(t,e,n){let r=[],o=[];for(let i in e)if(Object.hasOwn(e,i)){let s=e[i];s.forEach(a=>{if(n(a)){if(!a.selector)throw new Error(`Can't construct a query for the property "${i}" of "${Bp(t)}" since the query selector wasn't defined.`);if(s.some(YE))throw new Error("Cannot combine @Input decorators with query decorators");let l=BR(i,a);l.isSignal?r.push(l):o.push(l)}})}return[...r,...o]}function HR(t){return t===void 0?null:ZE(t)}function WE(t){let e=t.ngMetadataName;return e==="ContentChild"||e==="ContentChildren"}function qE(t){let e=t.ngMetadataName;return e==="ViewChild"||e==="ViewChildren"}function YE(t){return t.ngMetadataName==="Input"}function ZE(t){return t.split(",").map(e=>e.trim())}var $R=["ngOnChanges","ngOnInit","ngOnDestroy","ngDoCheck","ngAfterViewInit","ngAfterViewChecked","ngAfterContentInit","ngAfterContentChecked"];function UR(t){let e=yg();if($R.some(r=>e.hasLifecycleHook(t,r)))return!0;let n=e.propMetadata(t);for(let r in n){let o=n[r];for(let i=0;i<o.length;i++){let s=o[i],a=s.ngMetadataName;if(YE(s)||WE(s)||qE(s)||a==="Output"||a==="HostBinding"||a==="HostListener")return!0}}return!1}function KE(t,e){let n=null,r=null;Object.defineProperty(t,jt,{get:()=>{if(r===null){let o=eC(t,e),i=vt({usage:0,kind:"pipe",type:o.type});r=i.compileFactory(Wn,`ng:///${o.name}/\u0275fac.js`,{name:o.name,type:o.type,typeArgumentCount:0,deps:ga(t),target:i.FactoryTarget.Pipe})}return r},configurable:!1}),Object.defineProperty(t,bs,{get:()=>{if(n===null){let o=eC(t,e);n=vt({usage:0,kind:"pipe",type:o.type}).compilePipe(Wn,`ng:///${o.name}/\u0275pipe.js`,o)}return n},configurable:!1})}function eC(t,e){return{type:t,name:t.name,pipeName:e.name,pure:e.pure!==void 0?e.pure:!0,isStandalone:e.standalone===void 0?!0:!!e.standalone}}var QE=Ei("Directive",(t={})=>t,void 0,void 0,(t,e)=>rv(t,e)),zR=Ei("Component",(t={})=>({changeDetection:Xs.Eager,...t}),QE,void 0,(t,e)=>HE(t,e)),GR=Ei("Pipe",t=>({pure:!0,...t}),void 0,void 0,(t,e)=>KE(t,e)),Wd=Qn("Input",t=>t?typeof t=="string"?{alias:t}:t:{}),Oa=Qn("Output",t=>({alias:t})),WR=Qn("HostBinding",t=>({hostPropertyName:t})),qR=Qn("HostListener",(t,e)=>({eventName:t,args:e})),YR=Ei("NgModule",t=>t,void 0,void 0,(t,e)=>jE(t,e));var ld=class t{applicationErrorHandler=D(xn);appRef=D(Mt);taskService=D(Bt);ngZone=D(we);zonelessEnabled=D(Ls);tracing=D(Xn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ht;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(D(kf,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let n=this.useMicrotaskScheduler?Oy:wf;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>n(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>n(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(n){this.applicationErrorHandler(n)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function ov(){return[{provide:hn,useExisting:ld},{provide:we,useClass:hs},{provide:Ls,useValue:!0}]}var pg=class t{compileModuleSync(e){return new ca(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},JE=new R("");var Pa=class{destroyed=!1;listeners=null;errorHandler=D(_t,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=D(Ee);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new V(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let n=this.listeners?this.listeners.indexOf(e):-1;n>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[n]=null):this.listeners.splice(n,1))}}}emit(e){if(this.destroyed){console.warn(wt(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let n=H(null);try{for(let r of this.listeners)try{r!==null&&r(e)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&ZR(this.listeners)),H(n),this.isEmitting=!1}}};function ZR(t){let e=t.length-1;for(;e>-1;)t[e]===null&&t.splice(e,1),e--}var KR=new R("");function F(t,e){return os(t,e?.equal)}function Ge(t){return kb(t)}var QR=t=>t;function Br(t,e){if(typeof t=="function"){let n=lp(t,QR,e?.equal);return XE(n,void 0,e?.set)}else{let n=lp(t.source,t.computation,t.equal);return XE(n,void 0,t.set)}}function XE(t,e,n){let r=t[Ae],o=t;if(n!==void 0){let i=s=>cp(r,s);o.set=s=>n(s,i),o.update=s=>n(s(Ge(t)),i)}else o.set=i=>cp(r,i),o.update=i=>Ib(r,i);return o.asReadonly=Rs.bind(t),o}function bS(t,e){let n=Object.create(hg);n.value=t,n.transformFn=e?.transform;function r(){if(Pn(n),n.value===Di){let o=null;throw new V(-950,o)}return n.value}return r[Ae]=n,r}var eS;(function(t){t.Angular="angular",t.ACX="acx",t.Wiz="wiz"})(eS||(eS={}));var tS;(function(t){t[t.Directive=0]="Directive",t[t.Component=1]="Component",t[t.Injectable=2]="Injectable",t[t.Pipe=3]="Pipe",t[t.NgModule=4]="NgModule",t[t.Service=5]="Service"})(tS||(tS={}));var nS;(function(t){t[t.Directive=0]="Directive",t[t.Pipe=1]="Pipe",t[t.NgModule=2]="NgModule"})(nS||(nS={}));var rS;(function(t){t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom"})(rS||(rS={}));function Hr(t){return new Pa}function oS(t,e){return bS(t,e)}function e2(t){return bS(Di,t)}var an=(oS.required=e2,oS);function yS(t,e){let n=Object.create(hg),r=new Pa;n.value=t;function o(){return Pn(n),iS(n.value),n.value}return o[Ae]=n,o.asReadonly=Rs.bind(o),o.set=i=>{n.equal(n.value,i)||(Rn(n,i),r.emit(i))},o.update=i=>{iS(n.value),o.set(i(n.value))},o.subscribe=r.subscribe.bind(r),o.destroyRef=r.destroyRef,o}function iS(t){if(t===Di)throw new V(952,!1)}function sS(t,e){return yS(t,e)}function t2(t){return yS(Di,t)}var OU=(sS.required=t2,sS);function aS(t,e){return Cm(e)}function n2(t,e){return xm(e)}var Wt=(aS.required=n2,aS);function Xd(t,e){return z_(e)}function lS(t,e){return Cm(e)}function r2(t,e){return xm(e)}var PU=(lS.required=r2,lS);var CS=!0,$i=class{},RU=Qn("ContentChildren",(t,e={})=>({selector:t,first:!1,isViewQuery:!1,descendants:!1,emitDistinctChangesOnly:CS,...e}),$i),FU=Qn("ContentChild",(t,e={})=>({selector:t,first:!0,isViewQuery:!1,descendants:!0,...e}),$i),xS=Qn("ViewChildren",(t,e={})=>({selector:t,first:!1,isViewQuery:!0,descendants:!0,emitDistinctChangesOnly:CS,...e}),$i),dv=Qn("ViewChild",(t,e)=>({selector:t,first:!0,isViewQuery:!0,descendants:!0,...e}),$i),qd=class t{constructor(e){}static \u0275fac=function(n){return new(n||t)(Q(Mt))};static \u0275mod=Sn({type:t});static \u0275inj=Ht({})},LU=new R("",{providedIn:"platform",factory:()=>null}),VU=new R("",{providedIn:"platform",factory:()=>null}),jU=new R("",{providedIn:"platform",factory:()=>null});var o2=1e4;var BU=o2-1e3;var Yd=class{supports(e){return um(e)}create(e){return new iv(e)}},i2=(t,e)=>e,iv=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(e){this._trackByFn=e||i2}forEachItem(e){let n;for(n=this._itHead;n!==null;n=n._next)e(n)}forEachOperation(e){let n=this._itHead,r=this._removalsHead,o=0,i=null;for(;n||r;){let s=!r||n&&n.currentIndex<cS(r,o,i)?n:r,a=cS(s,o,i),l=s.currentIndex;if(s===r)o--,r=r._nextRemoved;else if(n=n._next,s.previousIndex==null)o++;else{i||(i=[]);let c=a-o,d=l-o;if(c!=d){for(let f=0;f<c;f++){let h=f<i.length?i[f]:i[f]=0,y=h+f;d<=y&&y<c&&(i[f]=h+1)}let u=s.previousIndex;i[u]=d-c}}a!==l&&e(s,a,l)}}forEachPreviousItem(e){let n;for(n=this._previousItHead;n!==null;n=n._nextPrevious)e(n)}forEachAddedItem(e){let n;for(n=this._additionsHead;n!==null;n=n._nextAdded)e(n)}forEachMovedItem(e){let n;for(n=this._movesHead;n!==null;n=n._nextMoved)e(n)}forEachRemovedItem(e){let n;for(n=this._removalsHead;n!==null;n=n._nextRemoved)e(n)}forEachIdentityChange(e){let n;for(n=this._identityChangesHead;n!==null;n=n._nextIdentityChange)e(n)}diff(e){if(e==null&&(e=[]),!um(e))throw new V(900,!1);return this.check(e)?this:null}onDestroy(){}check(e){this._reset();let n=this._itHead,r=!1,o,i,s;if(Array.isArray(e)){this.length=e.length;for(let a=0;a<this.length;a++)i=e[a],s=this._trackByFn(a,i),n===null||!Object.is(n.trackById,s)?(n=this._mismatch(n,i,s,a),r=!0):(r&&(n=this._verifyReinsertion(n,i,s,a)),Object.is(n.item,i)||this._addIdentityChange(n,i)),n=n._next}else o=0,S_(e,a=>{s=this._trackByFn(o,a),n===null||!Object.is(n.trackById,s)?(n=this._mismatch(n,a,s,o),r=!0):(r&&(n=this._verifyReinsertion(n,a,s,o)),Object.is(n.item,a)||this._addIdentityChange(n,a)),n=n._next,o++}),this.length=o;return this._truncate(n),this.collection=e,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let e;for(e=this._previousItHead=this._itHead;e!==null;e=e._next)e._nextPrevious=e._next;for(e=this._additionsHead;e!==null;e=e._nextAdded)e.previousIndex=e.currentIndex;for(this._additionsHead=this._additionsTail=null,e=this._movesHead;e!==null;e=e._nextMoved)e.previousIndex=e.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(e,n,r,o){let i;return e===null?i=this._itTail:(i=e._prev,this._remove(e)),e=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null),e!==null?(Object.is(e.item,n)||this._addIdentityChange(e,n),this._reinsertAfter(e,i,o)):(e=this._linkedRecords===null?null:this._linkedRecords.get(r,o),e!==null?(Object.is(e.item,n)||this._addIdentityChange(e,n),this._moveAfter(e,i,o)):e=this._addAfter(new sv(n,r),i,o)),e}_verifyReinsertion(e,n,r,o){let i=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null);return i!==null?e=this._reinsertAfter(i,e._prev,o):e.currentIndex!=o&&(e.currentIndex=o,this._addToMoves(e,o)),e}_truncate(e){for(;e!==null;){let n=e._next;this._addToRemovals(this._unlink(e)),e=n}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(e,n,r){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(e);let o=e._prevRemoved,i=e._nextRemoved;return o===null?this._removalsHead=i:o._nextRemoved=i,i===null?this._removalsTail=o:i._prevRemoved=o,this._insertAfter(e,n,r),this._addToMoves(e,r),e}_moveAfter(e,n,r){return this._unlink(e),this._insertAfter(e,n,r),this._addToMoves(e,r),e}_addAfter(e,n,r){return this._insertAfter(e,n,r),this._additionsTail===null?this._additionsTail=this._additionsHead=e:this._additionsTail=this._additionsTail._nextAdded=e,e}_insertAfter(e,n,r){let o=n===null?this._itHead:n._next;return e._next=o,e._prev=n,o===null?this._itTail=e:o._prev=e,n===null?this._itHead=e:n._next=e,this._linkedRecords===null&&(this._linkedRecords=new Zd),this._linkedRecords.put(e),e.currentIndex=r,e}_remove(e){return this._addToRemovals(this._unlink(e))}_unlink(e){this._linkedRecords!==null&&this._linkedRecords.remove(e);let n=e._prev,r=e._next;return n===null?this._itHead=r:n._next=r,r===null?this._itTail=n:r._prev=n,e}_addToMoves(e,n){return e.previousIndex===n||(this._movesTail===null?this._movesTail=this._movesHead=e:this._movesTail=this._movesTail._nextMoved=e),e}_addToRemovals(e){return this._unlinkedRecords===null&&(this._unlinkedRecords=new Zd),this._unlinkedRecords.put(e),e.currentIndex=null,e._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=e,e._prevRemoved=null):(e._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=e),e}_addIdentityChange(e,n){return e.item=n,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=e:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=e,e}},sv=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(e,n){this.item=e,this.trackById=n}},av=class{_head=null;_tail=null;add(e){this._head===null?(this._head=this._tail=e,e._nextDup=null,e._prevDup=null):(this._tail._nextDup=e,e._prevDup=this._tail,e._nextDup=null,this._tail=e)}get(e,n){let r;for(r=this._head;r!==null;r=r._nextDup)if((n===null||n<=r.currentIndex)&&Object.is(r.trackById,e))return r;return null}remove(e){let n=e._prevDup,r=e._nextDup;return n===null?this._head=r:n._nextDup=r,r===null?this._tail=n:r._prevDup=n,this._head===null}},Zd=class{map=new Map;put(e){let n=e.trackById,r=this.map.get(n);r||(r=new av,this.map.set(n,r)),r.add(e)}get(e,n){let r=e,o=this.map.get(r);return o?o.get(e,n):null}remove(e){let n=e.trackById;return this.map.get(n).remove(e)&&this.map.delete(n),e}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function cS(t,e,n){let r=t.previousIndex;if(r===null)return r;let o=0;return n&&r<n.length&&(o=n[r]),r+e+o}var Kd=class{supports(e){return e instanceof Map||Pd(e)}create(){return new lv}},lv=class{_records=new Map;_mapHead=null;_appendAfter=null;_previousMapHead=null;_changesHead=null;_changesTail=null;_additionsHead=null;_additionsTail=null;_removalsHead=null;get isDirty(){return this._additionsHead!==null||this._changesHead!==null||this._removalsHead!==null}forEachItem(e){let n;for(n=this._mapHead;n!==null;n=n._next)e(n)}forEachPreviousItem(e){let n;for(n=this._previousMapHead;n!==null;n=n._nextPrevious)e(n)}forEachChangedItem(e){let n;for(n=this._changesHead;n!==null;n=n._nextChanged)e(n)}forEachAddedItem(e){let n;for(n=this._additionsHead;n!==null;n=n._nextAdded)e(n)}forEachRemovedItem(e){let n;for(n=this._removalsHead;n!==null;n=n._nextRemoved)e(n)}diff(e){if(!e)e=new Map;else if(!(e instanceof Map||Pd(e)))throw new V(900,!1);return this.check(e)?this:null}check(e){this._reset();let n=this._mapHead;if(this._appendAfter=null,this._forEach(e,(r,o)=>{if(n&&n.key===o)this._maybeAddToChanges(n,r),this._appendAfter=n,n=n._next;else{let i=this._getOrCreateRecordForKey(o,r);n=this._insertBeforeOrAppend(n,i)}}),n){n._prev&&(n._prev._next=null),this._removalsHead=n;for(let r=n;r!==null;r=r._nextRemoved)r===this._mapHead&&(this._mapHead=null),this._records.delete(r.key),r._nextRemoved=r._next,r.previousValue=r.currentValue,r.currentValue=null,r._prev=null,r._next=null}return this._changesTail&&(this._changesTail._nextChanged=null),this._additionsTail&&(this._additionsTail._nextAdded=null),this.isDirty}_insertBeforeOrAppend(e,n){if(e){let r=e._prev;return n._next=e,n._prev=r,e._prev=n,r&&(r._next=n),e===this._mapHead&&(this._mapHead=n),this._appendAfter=e,e}return this._appendAfter?(this._appendAfter._next=n,n._prev=this._appendAfter):this._mapHead=n,this._appendAfter=n,null}_getOrCreateRecordForKey(e,n){if(this._records.has(e)){let o=this._records.get(e);this._maybeAddToChanges(o,n);let i=o._prev,s=o._next;return i&&(i._next=s),s&&(s._prev=i),o._next=null,o._prev=null,o}let r=new cv(e);return this._records.set(e,r),r.currentValue=n,this._addToAdditions(r),r}_reset(){if(this.isDirty){let e;for(this._previousMapHead=this._mapHead,e=this._previousMapHead;e!==null;e=e._next)e._nextPrevious=e._next;for(e=this._changesHead;e!==null;e=e._nextChanged)e.previousValue=e.currentValue;for(e=this._additionsHead;e!=null;e=e._nextAdded)e.previousValue=e.currentValue;this._changesHead=this._changesTail=null,this._additionsHead=this._additionsTail=null,this._removalsHead=null}}_maybeAddToChanges(e,n){Object.is(n,e.currentValue)||(e.previousValue=e.currentValue,e.currentValue=n,this._addToChanges(e))}_addToAdditions(e){this._additionsHead===null?this._additionsHead=this._additionsTail=e:(this._additionsTail._nextAdded=e,this._additionsTail=e)}_addToChanges(e){this._changesHead===null?this._changesHead=this._changesTail=e:(this._changesTail._nextChanged=e,this._changesTail=e)}_forEach(e,n){e instanceof Map?e.forEach(n):Object.keys(e).forEach(r=>n(e[r],r))}},cv=class{key;previousValue=null;currentValue=null;_nextPrevious=null;_next=null;_prev=null;_nextAdded=null;_nextRemoved=null;_nextChanged=null;constructor(e){this.key=e}};function dS(){return new Fa([new Yd])}var Fa=class t{factories;static \u0275prov=W({token:t,providedIn:"root",factory:dS});constructor(e){this.factories=e}static create(e,n){if(n!=null){let r=n.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let n=D(t,{optional:!0,skipSelf:!0});return t.create(e,n||dS())}}}find(e){let n=this.factories.find(r=>r.supports(e));if(n!=null)return n;throw new V(901,!1)}};function uS(){return new La([new Kd])}var La=class t{static \u0275prov=W({token:t,providedIn:"root",factory:uS});factories;constructor(e){this.factories=e}static create(e,n){if(n){let r=n.factories.slice();e=e.concat(r)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let n=D(t,{optional:!0,skipSelf:!0});return t.create(e,n||uS())}}}find(e){let n=this.factories.find(r=>r.supports(e));if(n)return n;throw new V(901,!1)}},In=class{static __NG_ELEMENT_ID__=s2};function s2(t){return a2(X(),C(),(t&16)===16)}function a2(t,e,n){if(vn(t)&&!n){let r=mt(t.index,e);return new Yn(r,r)}else if(t.type&175){let r=e[je];return new Yn(r,e)}return null}var l2=[new Kd],c2=[new Yd],HU=new Fa(c2),$U=new La(l2);var pS=class t{zone=D(we);changeDetectionScheduler=D(hn);applicationRef=D(Mt);applicationErrorHandler=D(xn);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.applicationRef._runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick()}catch(e){this.applicationErrorHandler(e)}})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},UU=new R("",{factory:()=>!1});var fS=class t{subscription=new ht;initialized=!1;zone=D(we);pendingTasks=D(Bt);initialize(){if(this.initialized)return;this.initialized=!0;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{we.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{we.assertInAngularZone(),e??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function d2(t,e,n){let r=new ca(n);if(typeof ngJitMode<"u"&&!ngJitMode)return Promise.resolve(r);{let o=t.get(JE,[]).concat(e);if(FE({defaultEncapsulation:hS(o.map(c=>c.defaultEncapsulation)),preserveWhitespaces:hS(o.map(c=>c.preserveWhitespaces))}),ew())return Promise.resolve(r);let i=o.flatMap(c=>c.providers??[]);if(i.length===0)return Promise.resolve(r);let s=vt({usage:0,kind:"NgModule",type:n}),l=Oe.create({providers:i}).get(s.ResourceLoader);return Ld(c=>Promise.resolve(l.get(c))).then(()=>r)}}function hS(t){for(let e=t.length-1;e>=0;e--)if(t[e]!==void 0)return t[e]}var u2=200,gS=1200,mS=class t{window=null;observer=null;options=D(sc);lcpImageUrl;start(){if(typeof ngServerMode<"u"&&ngServerMode||typeof PerformanceObserver>"u"||this.options?.disableImageSizeWarning&&this.options?.disableImageLazyLoadWarning)return;this.observer=this.initPerformanceObserver();let e=Ii(),n=e.defaultView;if(n){this.window=n;let r=()=>{setTimeout(this.scanImages.bind(this),u2)},o=()=>{e.readyState==="complete"?r():this.window?.addEventListener("load",r,{once:!0})};typeof Zone<"u"?Zone.root.run(()=>o()):o()}}ngOnDestroy(){this.observer?.disconnect()}initPerformanceObserver(){if(typeof PerformanceObserver>"u")return null;let e=new PerformanceObserver(n=>{let r=n.getEntries();if(r.length===0)return;let i=r[r.length-1].element?.src??"";i.startsWith("data:")||i.startsWith("blob:")||(this.lcpImageUrl=i)});return e.observe({type:"largest-contentful-paint",buffered:!0}),e}scanImages(){let e=Ii().querySelectorAll("img"),n,r=!1;for(let o=0;o<e.length;o++){let i=e[o];i&&(this.options?.disableImageSizeWarning||!i.getAttribute("ng-img")&&this.isOversized(i)&&f2(i.src),!this.options?.disableImageLazyLoadWarning&&this.lcpImageUrl&&i.src===this.lcpImageUrl&&(n=!0,(i.loading!=="lazy"||i.getAttribute("ng-img"))&&(r=!0)))}n&&!r&&this.lcpImageUrl&&!this.options?.disableImageLazyLoadWarning&&p2(this.lcpImageUrl)}isOversized(e){if(!this.window)return!1;let n=[".svg"],r=(e.src||"").toLowerCase();if(n.some(w=>r.endsWith(w)))return!1;let o=this.window.getComputedStyle(e),i=parseFloat(o.getPropertyValue("width")),s=parseFloat(o.getPropertyValue("height")),a=o.getPropertyValue("box-sizing");if(o.getPropertyValue("object-fit")==="cover")return!1;if(a==="border-box"){let w=o.getPropertyValue("padding-top"),A=o.getPropertyValue("padding-right"),B=o.getPropertyValue("padding-bottom"),G=o.getPropertyValue("padding-left");i-=parseFloat(A)+parseFloat(G),s-=parseFloat(w)+parseFloat(B)}let c=e.naturalWidth,d=e.naturalHeight,u=this.window.devicePixelRatio*i,f=this.window.devicePixelRatio*s,h=c-u>=gS,y=d-f>=gS;return h||y}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function p2(t){console.warn(wt(-913,`An image with src ${t} is the Largest Contentful Paint (LCP) element but was given a "loading" value of "lazy", which can negatively impact application loading performance. This warning can be addressed by changing the loading value of the LCP image to "eager", or by using the NgOptimizedImage directive's prioritization utilities. For more information about addressing or disabling this warning, see ${Fp}/NG0913`))}function f2(t){console.warn(wt(-913,`An image with src ${t} has intrinsic file dimensions much larger than its rendered size. This can negatively impact application loading performance. For more information about addressing or disabling this warning, see ${Fp}/NG0913`))}var Qd=new R(""),h2=new R("");function Ra(t){return!t.moduleRef}function _S(t){let e=Ra(t)?t.r3Injector:t.moduleRef.injector,n=e.get(we);return n.run(()=>{Ra(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let r=e.get(xn),o;if(n.runOutsideAngular(()=>{o=n.onError.subscribe({next:r})}),Ra(t)){let i=()=>e.destroy(),s=t.platformInjector.get(Qd);s.add(i),e.onDestroy(()=>{o.unsubscribe(),s.delete(i)})}else{let i=()=>t.moduleRef.destroy(),s=t.platformInjector.get(Qd);s.add(i),t.moduleRef.onDestroy(()=>{Ws(t.allPlatformModules,t.moduleRef),o.unsubscribe(),s.delete(i)})}return m2(r,n,()=>{let i=e.get(Bt),s=i.add(),a=e.get(ua);return a.runInitializers(),a.donePromise.then(()=>{if(!e.get(h2,!0))return Ra(t)?e.get(Mt):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(Ra(t)){let c=e.get(Mt);return t.rootComponent!==void 0&&c.bootstrap(t.rootComponent),c}else return wS?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{i.remove(s)})})})}var wS;function vS(){wS=g2}function g2(t,e){let n=t.injector.get(Mt);if(t._bootstrapComponents.length>0)t._bootstrapComponents.forEach(r=>n.bootstrap(r));else if(t.instance.ngDoBootstrap)t.instance.ngDoBootstrap(n);else throw new V(-403,!1);e.push(t)}function m2(t,e,n){try{let r=n();return Pi(r)?r.catch(o=>{throw e.runOutsideAngular(()=>t(o)),o}):r}catch(r){throw e.runOutsideAngular(()=>t(r)),r}}var Jd=class t{_injector;_modules=[];_destroyListeners=[];_destroyed=!1;constructor(e){this._injector=e}bootstrapModuleFactory(e,n){let r=[ov(),...n?.applicationProviders??[],Sf,...typeof ngServerMode<"u"&&ngServerMode?[Mf]:[]],o=q_(e.moduleType,this.injector,r);return vS(),_S({moduleRef:o,allPlatformModules:this._modules,platformInjector:this.injector})}bootstrapModule(e,n=[]){let r=Pm({},n);return vS(),d2(this.injector,r,e).then(o=>this.bootstrapModuleFactory(o,r))}onDestroy(e){this._destroyListeners.push(e)}get injector(){return this._injector}destroy(){if(this._destroyed)throw new V(404,!1);this._modules.slice().forEach(n=>n.destroy()),this._destroyListeners.forEach(n=>n());let e=this._injector.get(Qd,null);e&&(e.forEach(n=>n()),e.clear()),this._destroyed=!0}get destroyed(){return this._destroyed}static \u0275fac=function(n){return new(n||t)(Q(Oe))};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"platform"})};function DS(t){let e=pw(t);if(e?.type==="null")return{name:"Null Injector",type:"null",providers:[],children:[]};let n=[];if((e?.type==="element"||e?.type==="environment")&&(n=uw(t).map(r=>({token:r.token,value:t.get(r.token,null,{optional:!0,self:!0})}))),e?.type==="element"){let r=ha(t),o=r?r.providerIndexes>>20:0,i=n.slice(0,o),s=n.slice(o);return{name:t.constructor.name,type:"element",providers:s,viewProviders:i,children:[],hostElement:e.source}}return{name:e?.source??t.constructor.name??"Unknown Injector",type:"environment",providers:n,children:[]}}var zU={name:"angular:di_graph",description:"\nExposes the Angular Dependency Injection (DI) graph of the application.\n\nThis tool extracts both the element injector tree (associated with DOM elements and components)\nand the environment injector tree (associated with modules and standalone application roots).\nIt captures the relationship structure and the providers resolved at each level.\n\nReturns:\n- `elementInjectorRoots`: An array of root element injectors (one for each Angular application\n  root found). Each node forms a tree hierarchy:\n  - `name`: The constructor name of this injector.\n  - `type`: 'element'.\n  - `providers`: Array of providers configured on this injector.\n    - `token`: The DI token.\n    - `value`: The resolved value of that provider if it was instantiated.\n  - `hostElement`: The DOM element that this injector is associated with.\n  - `children`: Array of child element injectors.\n- `environmentInjectorRoot`: The root environment injector. It forms a tree hierarchy of nodes\n  representing all environment injectors:\n  - `name`: The identifier for the environment injector.\n  - `type`: 'environment' or 'null'.\n  - `providers`: Array of providers configured on this injector.\n    - `token`: The DI token.\n    - `value`: The resolved value of that provider if it was instantiated.\n  - `children`: Array of child environment injectors.\n\nNote: Every element injector has a corresponding environment injector which it uses as a fallback during dependency resolution when a dependency cannot be resolved in the element injector tree. This edge is currently omitted from this graph.\n  ".trim(),inputSchema:{type:"object",properties:{}},execute:async()=>{let t=Array.from(document.querySelectorAll("[ng-version]"));if(t.length===0)throw new Error("Could not find Angular root element ([ng-version]) on the page.");return v2(t)}};function v2(t){let e=t.map(n=>{let r=xg(n);if(!r?.lView)throw new Error(`Could not find an \`LView\` for root \`<${n.tagName.toLowerCase()}>\`, is it an Angular component?`);return r.lView});return{elementInjectorRoots:e.map(n=>b2(n)),environmentInjectorRoot:y2(e)}}function b2(t){if(t[N].type!==0)throw new Error(`Expected a root LView but got type: \`${t[N].type}\`.`);let e=[];for(let[r,o]of _g(t)){let i=new ut(r,o),s=DS(i);for(;e.length>0;){let[a,l,c]=e[e.length-1],d=ES(r,a),u=C2(o,l,a);if(d||u){c.children.push(s);break}else e.pop()}e.push([r,o,s])}if(e.length===0)throw new Error("Expected at least one component/directive in the root `LView`.");let[,,n]=e[0];return n}function y2(t){let e=new Map,n;function r(o){let i=e.get(o);if(i)return i;let s=DS(o);e.set(o,s);let a=x2(o);if(a)r(a).children.push(s);else if(!n)n=s;else if(n!==s)throw new Error("Expected only one root environment injector, but found multiple.",{cause:{firstRoot:n,secondRoot:s}});return s}for(let o of t)for(let[,i]of _g(o))r(i[se]);if(!n)throw new Error("Expected a root environment injector but did not find one.");return n}function ES(t,e){let n=t;for(;n;){if(n===e)return!0;n=n.parent}return!1}function C2(t,e,n){let r=t,o=null;for(;r&&r!==e;)o=r[Pe],r=fn(r);return r===e&&o!==null&&ES(o,n)}function x2(t){if(t instanceof kr)return t.parentInjector;if(t instanceof Zt)return t.parent;if(t instanceof Vn)return;throw new Error(`Unknown injector type: "${t.constructor.name}".`)}var GU={name:"angular:signal_graph",description:"\nExposes the Angular signal dependency graph for a given DOM element.\n\nThis tool extracts the reactive dependency graph (signals, computeds, and effects) that\nare transitive dependencies of the effects of that element. It will include signals\nauthored in other components/services and depended upon by the target component, but\nwill *not* include signals only used in descendant components effects.\n\nParams:\n- `target`: The element to get the signal graph for. Must be the host element of an\n  Angular component.\n\nReturns:\n- `nodes`: An array of reactive nodes discovered in the context. Each node contains:\n  - `kind`: The type of reactive node ('signal', 'computed', 'effect', or 'template'\n    for component template effects).\n  - `value`: The current evaluated value of the node (if applicable).\n  - `label`: The symbol name of the associated signal if available (ex.\n    `const foo = signal(0);` has `label: 'foo'`).\n  - `epoch`: The internal version number of the node's value.\n- `edges`: An array of dependency links representing which nodes read from which other\n  nodes.\n  - `consumer`: The index in the `nodes` array of the node that depends on the value.\n  - `producer`: The index in the `nodes` array of the node that provides the value.\n\nExample: An edge with `{consumer: 2, producer: 0}` means that `nodes[2]` (e.g. an\n`effect`) reads the value of `nodes[0]` (e.g. a `signal`).\n  ".trim(),inputSchema:{type:"object",properties:{target:{type:"object",description:"The element to get the signal graph for.","x-mcp-type":"HTMLElement"}},required:["target"]},execute:async({target:t})=>{if(!(t instanceof HTMLElement))throw new Error('Invalid input: "target" must be an HTMLElement.');let e=RC(t);if(e instanceof Vn)throw new Error('Invalid input: "target" is not the host element of an Angular component.');let n=hw(e);return{nodes:n.nodes.map(({id:r,debuggableFn:o,...i})=>i),edges:n.edges}}};var Hi=null;function _2(t){if(pv())throw new V(400,!1);Om(),Hi=typeof ngServerMode>"u"||!ngServerMode?t:null;let e=t.get(Jd);return MS(t),e}function uv(t,e,n=[]){let r=`Platform: ${e}`,o=new R(r);return(i=[])=>{let s=pv();if(!s){let a=[...n,...i,{provide:o,useValue:!0}];s=t?.(a)??_2(SS(a,r))}return typeof ngServerMode<"u"&&ngServerMode?s:w2(o)}}function SS(t=[],e){return Oe.create({name:e,providers:[{provide:Ds,useValue:"platform"},{provide:Qd,useValue:new Set([()=>Hi=null])},...t]})}function w2(t){let e=pv();if(!e)throw new V(-401,!1);return e}function pv(){return typeof ngServerMode<"u"&&ngServerMode?null:Hi?.get(Jd)??null}function D2(t=[]){if(Hi)return Hi;let e=SS(t);return(typeof ngServerMode>"u"||!ngServerMode)&&(Hi=e),Om(),MS(e),e}function MS(t){let e=t.get(oc,null);Wl(t,()=>{e?.forEach(n=>n())})}function IS(t){let{rootComponent:e,appProviders:n,platformProviders:r,platformRef:o}=t;if(ge(ue.BootstrapApplicationStart),typeof ngServerMode<"u"&&ngServerMode&&!o)throw new V(-401,!1);try{let i=o?.injector??D2(r),s=[ov(),Sf,...typeof ngServerMode<"u"&&ngServerMode?[Mf]:[],...n||[]],a=new da({providers:s,parent:i,debugName:"",runEnvironmentInitializers:!1});return _S({r3Injector:a.injector,platformInjector:i,rootComponent:e})}catch(i){return Promise.reject(i)}finally{ge(ue.BootstrapApplicationEnd)}}function Va(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}var kS=uv(null,"core",[]);var NS=null;function Nt(){return NS}function fv(t){NS??=t}var ja=class{},$r=class t{historyGo(e){throw new Error("")}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:()=>D(eu),providedIn:"platform"})},E2=new R(""),eu=class t extends $r{_location;_history;_doc=D(Ie);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Nt().getBaseHref(this._doc)}onPopState(e){let n=Nt().getGlobalEventTarget(this._doc,"window");return n.addEventListener("popstate",e,!1),()=>n.removeEventListener("popstate",e)}onHashChange(e){let n=Nt().getGlobalEventTarget(this._doc,"window");return n.addEventListener("hashchange",e,!1),()=>n.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,n,r){this._history.pushState(e,n,r)}replaceState(e,n,r){this._history.replaceState(e,n,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:()=>new t,providedIn:"platform"})};function tu(t,e){return t?e?t.endsWith("/")?e.startsWith("/")?t+e.slice(1):t+e:e.startsWith("/")?t+e:`${t}/${e}`:t:e}function TS(t){let e=t.search(/#|\?|$/);return t[e-1]==="/"?t.slice(0,e-1)+t.slice(e):t}function Lt(t){return t&&t[0]!=="?"?`?${t}`:t}var or=class t{historyGo(e){throw new Error("")}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:()=>D(Ba),providedIn:"root"})},hv=new R(""),Ba=class t extends or{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,n){super(),this._platformLocation=e,this._baseHref=n??this._platformLocation.getBaseHrefFromDOM()??D(Ie).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return tu(this._baseHref,e)}path(e=!1){let n=this._platformLocation.pathname+Lt(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${n}${r}`:n}pushState(e,n,r,o){let i=this.prepareExternalUrl(r+Lt(o));this._platformLocation.pushState(e,n,i)}replaceState(e,n,r,o){let i=this.prepareExternalUrl(r+Lt(o));this._platformLocation.replaceState(e,n,i)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(n){return new(n||t)(Q($r),Q(hv,8))};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})},AS=class t extends Ba{prepareExternalUrl(e){let n=RS(e);return n.endsWith("/")&&n.length>1&&(e=n.slice(0,-1)+e.slice(n.length)),super.prepareExternalUrl(e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})},OS=class t extends Ba{prepareExternalUrl(e){let n=RS(e);return n.endsWith("/")||(e=n+"/"+e.slice(n.length)),super.prepareExternalUrl(e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})};function RS(t){let e=t.search(/[?#]/),n=e>-1?e:t.length;return t.slice(0,n)}var Ha=class t{_subject=new Tt;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let n=this._locationStrategy.getBaseHref();this._basePath=I2(TS(PS(n))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,n=""){return this.path()==this.normalize(e+Lt(n))}normalize(e){return t.stripTrailingSlash(M2(this._basePath,PS(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,n="",r=null){this._locationStrategy.pushState(r,"",e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Lt(n)),r)}replaceState(e,n="",r=null){this._locationStrategy.replaceState(r,"",e,n),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Lt(n)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(n=>{this._notifyUrlChangeListeners(n.url,n.state)}),()=>{let n=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(n,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",n){this._urlChangeListeners.forEach(r=>r(e,n))}subscribe(e,n,r){return this._subject.subscribe({next:e,error:n??void 0,complete:r??void 0})}static normalizeQueryParams=Lt;static joinWithSlash=tu;static stripTrailingSlash=TS;static \u0275fac=function(n){return new(n||t)(Q(or))};static \u0275prov=W({token:t,factory:()=>S2(),providedIn:"root"})};function S2(){return new Ha(Q(or))}function M2(t,e){if(!t||!e.startsWith(t))return e;let n=e.substring(t.length);return n===""||["/",";","?","#"].includes(n[0])?n:e}function PS(t){return t.replace(/\/index\.html$/,"")}function I2(t){if(new RegExp("^(https?:)?//").test(t)){let[,n]=t.split(/\/\/[^\/]+/);return n}return t}var gv=class t extends or{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,n){super(),this._platformLocation=e,n!=null&&(this._baseHref=n)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let n=this._platformLocation.hash??"#";return n.length>0?n.substring(1):n}prepareExternalUrl(e){let n=tu(this._baseHref,e);return n.length>0?"#"+n:n}pushState(e,n,r,o){let i=this.prepareExternalUrl(r+Lt(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,n,i)}replaceState(e,n,r,o){let i=this.prepareExternalUrl(r+Lt(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,n,i)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(n){return new(n||t)(Q($r),Q(hv,8))};static \u0275prov=W({token:t,factory:t.\u0275fac})};var mv;(function(t){t[t.Decimal=0]="Decimal",t[t.Percent=1]="Percent",t[t.Currency=2]="Currency",t[t.Scientific=3]="Scientific"})(mv||(mv={}));var Ur;(function(t){t[t.Zero=0]="Zero",t[t.One=1]="One",t[t.Two=2]="Two",t[t.Few=3]="Few",t[t.Many=4]="Many",t[t.Other=5]="Other"})(Ur||(Ur={}));var vv;(function(t){t[t.Format=0]="Format",t[t.Standalone=1]="Standalone"})(vv||(vv={}));var bv;(function(t){t[t.Narrow=0]="Narrow",t[t.Abbreviated=1]="Abbreviated",t[t.Wide=2]="Wide",t[t.Short=3]="Short"})(bv||(bv={}));var yv;(function(t){t[t.Short=0]="Short",t[t.Medium=1]="Medium",t[t.Long=2]="Long",t[t.Full=3]="Full"})(yv||(yv={}));var Cv;(function(t){t[t.Sunday=0]="Sunday",t[t.Monday=1]="Monday",t[t.Tuesday=2]="Tuesday",t[t.Wednesday=3]="Wednesday",t[t.Thursday=4]="Thursday",t[t.Friday=5]="Friday",t[t.Saturday=6]="Saturday"})(Cv||(Cv={}));var FS=Fd;var nu=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:()=>new ru(D(Oi))})};var ru=class t extends nu{locale;constructor(e){super(),this.locale=e}getPluralCategory(e,n){switch(FS(n||this.locale)(e)){case Ur.Zero:return"zero";case Ur.One:return"one";case Ur.Two:return"two";case Ur.Few:return"few";case Ur.Many:return"many";default:return"other"}}static \u0275fac=function(n){return new(n||t)(Q(Oi))};static \u0275prov=W({token:t,factory:t.\u0275fac})};var $a=class t{_viewContainerRef;ngComponentOutlet=null;ngComponentOutletInputs;ngComponentOutletInjector;ngComponentOutletEnvironmentInjector;ngComponentOutletContent;ngComponentOutletNgModule;_componentRef;_moduleRef;_inputsUsed=new Map;get componentInstance(){return this._componentRef?.instance??null}constructor(e){this._viewContainerRef=e}_needToReCreateNgModuleInstance(e){return e.ngComponentOutletNgModule!==void 0}_needToReCreateComponentInstance(e){return e.ngComponentOutlet!==void 0||e.ngComponentOutletContent!==void 0||e.ngComponentOutletInjector!==void 0||e.ngComponentOutletEnvironmentInjector!==void 0||this._needToReCreateNgModuleInstance(e)}ngOnChanges(e){if(this._needToReCreateComponentInstance(e)&&(this._viewContainerRef.clear(),this._inputsUsed.clear(),this._componentRef=void 0,this.ngComponentOutlet)){let n=this.ngComponentOutletInjector||this._viewContainerRef.parentInjector;this._needToReCreateNgModuleInstance(e)&&(this._moduleRef?.destroy(),this.ngComponentOutletNgModule?this._moduleRef=wm(this.ngComponentOutletNgModule,k2(n)):this._moduleRef=void 0),this._componentRef=this._viewContainerRef.createComponent(this.ngComponentOutlet,{injector:n,ngModuleRef:this._moduleRef,projectableNodes:this.ngComponentOutletContent,environmentInjector:this.ngComponentOutletEnvironmentInjector})}}ngDoCheck(){if(this._componentRef){if(this.ngComponentOutletInputs)for(let e of Object.keys(this.ngComponentOutletInputs))this._inputsUsed.set(e,!0);this._applyInputStateDiff(this._componentRef)}}ngOnDestroy(){this._moduleRef?.destroy()}_applyInputStateDiff(e){for(let[n,r]of this._inputsUsed)r?(e.setInput(n,this.ngComponentOutletInputs[n]),this._inputsUsed.set(n,!1)):(e.setInput(n,void 0),this._inputsUsed.delete(n))}static \u0275fac=function(n){return new(n||t)(U(Ar))};static \u0275dir=oe({type:t,selectors:[["","ngComponentOutlet",""]],inputs:{ngComponentOutlet:"ngComponentOutlet",ngComponentOutletInputs:"ngComponentOutletInputs",ngComponentOutletInjector:"ngComponentOutletInjector",ngComponentOutletEnvironmentInjector:"ngComponentOutletEnvironmentInjector",ngComponentOutletContent:"ngComponentOutletContent",ngComponentOutletNgModule:"ngComponentOutletNgModule"},exportAs:["ngComponentOutlet"],features:[zt]})};function k2(t){return t.get(Zn).injector}var xv=class{createSubscription(e,n,r){return Ge(()=>e.subscribe({next:n,error:r}))}dispose(e){Ge(()=>e.unsubscribe())}},_v=class{createSubscription(e,n,r){return e.then(o=>n?.(o),o=>r?.(o)),{unsubscribe:()=>{n=null,r=null}}}dispose(e){e.unsubscribe()}},bz=new _v,yz=new xv;var N2=new R(""),T2=new R("");var Ua=class t{static \u0275fac=function(n){return new(n||t)};static \u0275mod=Sn({type:t});static \u0275inj=Ht({})};var wz=new R("",{factory:()=>typeof window<"u"&&typeof window.NavigationPrecommitController<"u"}),ou=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:()=>window.navigation,providedIn:"platform"})};function wv(t,e){e=encodeURIComponent(e);for(let n of t.split(";")){let r=n.indexOf("="),[o,i]=r==-1?[n,""]:[n.slice(0,r),n.slice(r+1)];if(o.trim()!==e)continue;let s=i;try{s=decodeURIComponent(i)}catch{}return s.length>1&&s[0]==='"'&&s[s.length-1]==='"'&&(s=s.slice(1,-1)),s}return null}var LS=class t{build(){return new XMLHttpRequest}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};var VS=class t extends Ha{navigation=D(ou);destroyRef=D(Ee);constructor(){super(D(or)),this.registerNavigationListeners()}registerNavigationListeners(){let e=()=>{this._notifyUrlChangeListeners(this.path(!0),this.getState())};this.navigation.addEventListener("currententrychange",e),this.destroyRef.onDestroy(()=>{this.navigation.removeEventListener("currententrychange",e)})}getState(){return this.navigation.currentEntry?.getState()}replaceState(e,n="",r=null){let o=this.prepareExternalUrl(e+Lt(n));this.navigation.navigate(o,{state:r,history:"replace"})}go(e,n="",r=null){let o=this.prepareExternalUrl(e+Lt(n));this.navigation.navigate(o,{state:r,history:"push"})}back(){this.navigation.back()}forward(){this.navigation.forward()}onUrlChange(e){return this._urlChangeListeners.push(e),()=>{let n=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(n,1)}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac})};var US="browser";var Dv="20";function Ui(t,e){return Ev(t)?new URL(t):new URL(t,e.location.href)}function Ev(t){return/^https?:\/\//.test(t)}function jS(t){return Ev(t)?new URL(t).hostname:t}function O2(t){if(!(typeof t=="string")||t.trim()==="")return!1;try{let n=new URL(t);return!0}catch{return!1}}function P2(t){return t.endsWith("/")?t.slice(0,-1):t}function R2(t){return t.startsWith("/")?t.slice(1):t}var F2=t=>t.src,L2=new R("",{factory:()=>F2});function iu(t,e){return function(r){return O2(r)||V2(r,e||[]),r=P2(r),[{provide:L2,useValue:s=>(Ev(s.src)&&j2(r,s.src),t(r,{...s,src:R2(s.src)}))}]}}function V2(t,e){throw new V(2959,!1)}function j2(t,e){throw new V(2959,!1)}function su(t,e){return typeof t=="string"?t:Object.entries(t).map(([n,r])=>`${n}${e}${r}`).join(",")}var A6=iu(B2,void 0);function B2(t,e){let n="format=auto";if(e.width&&(n+=`,width=${e.width}`),e.height&&(n+=`,height=${e.height}`),e.isPlaceholder&&(n+=`,quality=${Dv}`),e.loaderParams?.transform){let r=su(e.loaderParams.transform,"=");n+=`,${r}`}return`${t}/cdn-cgi/image/${n}/${e.src}`}var O6=iu(H2,void 0);function H2(t,e){let r=`f_auto,${e.isPlaceholder?"q_auto:low":"q_auto"}`;if(e.width&&(r+=`,w_${e.width}`),e.height&&(r+=`,h_${e.height}`),e.loaderParams?.rounded&&(r+=",r_max"),e.loaderParams?.transform){let o=su(e.loaderParams.transform,"_");r+=`,${o}`}return`${t}/image/upload/${r}/${e.src}`}var P6=iu($2,void 0);function $2(t,e){let{src:n,width:r}=e,o=[];if(r&&o.push(`w-${r}`),e.height&&o.push(`h-${e.height}`),e.isPlaceholder&&o.push(`q-${Dv}`),e.loaderParams?.transform){let a=su(e.loaderParams.transform,"-");o.push(a)}let i=o.length?[t,`tr:${o.join(",")}`,n]:[t,n];return new URL(i.join("/")).href}var R6=iu(U2,void 0);function U2(t,e){let n=[];if(n.push("auto=format"),e.width&&n.push(`w=${e.width}`),e.height&&n.push(`h=${e.height}`),e.isPlaceholder&&n.push(`q=${Dv}`),e.loaderParams?.transform){let o=su(e.loaderParams.transform,"=").split(",");n.push(...o)}let r=new URL(`${t}/${e.src}`);return r.search=n.join("&"),r.href}function Sv(t,e=!0){return`The NgOptimizedImage directive ${e?`(activated on an <img> element with the \`ngSrc="${t}"\`) `:""}has detected that`}function zS(t){throw new V(2958,`Unexpected invocation of the ${t} in the prod mode. Please make sure that the prod mode is enabled for production builds.`)}var BS=class t{images=new Map;window=D(Ie).defaultView;observer=null;constructor(){zS("LCP checker"),(typeof ngServerMode>"u"||!ngServerMode)&&typeof PerformanceObserver<"u"&&(this.observer=this.initPerformanceObserver())}initPerformanceObserver(){let e=new PerformanceObserver(n=>{let r=n.getEntries();if(r.length===0)return;let i=r[r.length-1].element?.src??"";if(i.startsWith("data:")||i.startsWith("blob:"))return;let s=this.images.get(i);s&&(!s.priority&&!s.alreadyWarnedPriority&&(s.alreadyWarnedPriority=!0,z2(i)),s.modified&&!s.alreadyWarnedModified&&(s.alreadyWarnedModified=!0,G2(i)))});return e.observe({type:"largest-contentful-paint",buffered:!0}),e}registerImage(e,n){if(!this.observer)return;let r=Ui(e,this.window).href,o=this.images.get(r);if(o)o.priority=o.priority||n,o.count++;else{let i={priority:n,modified:!1,alreadyWarnedModified:!1,alreadyWarnedPriority:!1,count:1};this.images.set(r,i)}}unregisterImage(e){if(!this.observer)return;let n=Ui(e,this.window).href,r=this.images.get(n);r&&(r.count--,r.count<=0&&this.images.delete(n))}updateImage(e,n){if(!this.observer)return;let r=Ui(e,this.window).href,o=Ui(n,this.window).href;if(r===o)return;let i=this.images.get(r);if(!i)return;i.count--,i.count<=0&&this.images.delete(r);let s=this.images.get(o);s?(s.priority=s.priority||i.priority,s.modified=!0,s.alreadyWarnedPriority=s.alreadyWarnedPriority||i.alreadyWarnedPriority,s.alreadyWarnedModified=s.alreadyWarnedModified||i.alreadyWarnedModified,s.count++):this.images.set(o,{priority:i.priority,modified:!0,alreadyWarnedModified:i.alreadyWarnedModified,alreadyWarnedPriority:i.alreadyWarnedPriority,count:1})}ngOnDestroy(){this.observer&&(this.observer.disconnect(),this.images.clear())}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function z2(t){let e=Sv(t);console.error(wt(2955,`${e} this image is the Largest Contentful Paint (LCP) element but was not marked "priority". This image should be marked "priority" in order to prioritize its loading. To fix this, add the "priority" attribute.`))}function G2(t){let e=Sv(t);console.warn(wt(2964,`${e} this image is the Largest Contentful Paint (LCP) element and has had its "ngSrc" attribute modified. This can cause slower loading performance. It is recommended not to modify the "ngSrc" property on any image which could be the LCP element.`))}var W2=new Set(["localhost","127.0.0.1","0.0.0.0","[::1]"]),q2=new R(""),HS=class t{document=D(Ie);preconnectLinks=null;alreadySeen=new Set;window=this.document.defaultView;blocklist=new Set(W2);constructor(){zS("preconnect link checker");let e=D(q2,{optional:!0});e&&this.populateBlocklist(e)}populateBlocklist(e){Array.isArray(e)?GS(e,n=>{this.blocklist.add(jS(n))}):this.blocklist.add(jS(e))}assertPreconnect(e,n){if(typeof ngServerMode<"u"&&ngServerMode)return;let r=Ui(e,this.window);this.blocklist.has(r.hostname)||this.alreadySeen.has(r.origin)||(this.alreadySeen.add(r.origin),this.preconnectLinks??=this.queryPreconnectLinks(),this.preconnectLinks.has(r.origin)||console.warn(wt(2956,`${Sv(n)} there is no preconnect tag present for this image. Preconnecting to the origin(s) that serve priority images ensures that these images are delivered as soon as possible. To fix this, please add the following element into the <head> of the document:
  <link rel="preconnect" href="${r.origin}">`)))}queryPreconnectLinks(){let e=new Set,n=this.document.querySelectorAll("link[rel=preconnect]");for(let r of n){let o=Ui(r.href,this.window);e.add(o.origin)}return e}ngOnDestroy(){this.preconnectLinks?.clear(),this.alreadySeen.clear()}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function GS(t,e){for(let n of t)Array.isArray(n)?GS(n,e):e(n)}var Y2=new R("",{factory:()=>new Set}),$S=class t{preloadedImages=D(Y2);document=D(Ie);errorShown=!1;createPreloadLinkTag(e,n,r,o,i){let s=`${n}:${Z2(i)}`;if(this.preloadedImages.has(s))return;this.preloadedImages.add(s);let a=e.createElement("link");e.setAttribute(a,"as","image"),e.setAttribute(a,"href",n),e.setAttribute(a,"rel","preload"),e.setAttribute(a,"fetchpriority","high"),i!=null&&e.setAttribute(a,"crossorigin",i),o&&e.setAttribute(a,"imageSizes",o),r&&e.setAttribute(a,"imageSrcset",r),e.appendChild(this.document.head,a)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function Z2(t){return t==null?null:t.toLowerCase()==="use-credentials"?"use-credentials":"anonymous"}var za=class{_doc;constructor(e){this._doc=e}manager},zi=class t extends za{constructor(e){super(e)}supports(e){return!0}addEventListener(e,n,r,o){return e.addEventListener(n,r,o),()=>this.removeEventListener(e,n,r,o)}removeEventListener(e,n,r,o){return e.removeEventListener(n,r,o)}static \u0275fac=function(n){return new(n||t)(Q(Ie))};static \u0275prov=W({token:t,factory:t.\u0275fac})},du=new R(""),Ga=class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,n){this._zone=n,e.forEach(i=>{i.manager=this});let r=e.filter(i=>!(i instanceof zi));this._plugins=r.slice().reverse();let o=e.find(i=>i instanceof zi);o&&this._plugins.push(o)}addEventListener(e,n,r,o){return this._findPluginFor(n).addEventListener(e,n,r,o)}getZone(){return this._zone}_findPluginFor(e){let n=this._eventNameToPlugin.get(e);if(n)return n;if(n=this._plugins.find(o=>o.supports(e)),!n)throw new V(-5101,!1);return this._eventNameToPlugin.set(e,n),n}static \u0275fac=function(n){return new(n||t)(Q(du),Q(we))};static \u0275prov=W({token:t,factory:t.\u0275fac})},au="ng-app-id";function WS(t){for(let e of t)e.remove()}function qS(t,e){let n=e.createElement("style");return n.textContent=t,n}function K2(t,e,n,r){let o=t.head?.querySelectorAll(`style[${au}="${e}"],link[${au}="${e}"]`);if(!o||o.length===0)return!1;for(let i of o)i.removeAttribute(au),i instanceof HTMLLinkElement?r.set(i.href.slice(i.href.lastIndexOf("/")+1),{usage:0,elements:[i]}):i.textContent&&n.set(i.textContent,{usage:0,elements:[i]});return!0}function Iv(t,e){let n=e.createElement("link");return n.setAttribute("rel","stylesheet"),n.setAttribute("href",t),n}var Wa=class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,n,r,o={}){this.doc=e,this.appId=n,this.nonce=r,K2(e,n,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,n){for(let r of e)this.addUsage(r,this.inline,qS);n?.forEach(r=>this.addUsage(r,this.external,Iv))}removeStyles(e,n){for(let r of e)this.removeUsage(r,this.inline);n?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,n,r){let o=n.get(e);o?o.usage++:n.set(e,{usage:1,elements:[...this.hosts].map(i=>this.addElement(i,r(e,this.doc)))})}removeUsage(e,n){let r=n.get(e);r&&(r.usage--,r.usage<=0&&(WS(r.elements),n.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])WS(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[n,{elements:r}]of this.inline)r.push(this.addElement(e,qS(n,this.doc)));for(let[n,{elements:r}]of this.external)r.push(this.addElement(e,Iv(n,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let n of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of n.elements)o.parentNode===e?o.remove():r.push(o);n.elements=r}}addElement(e,n){return this.nonce&&n.setAttribute("nonce",this.nonce),typeof ngServerMode<"u"&&ngServerMode&&n.setAttribute(au,this.appId),e.appendChild(n)}static \u0275fac=function(n){return new(n||t)(Q(Ie),Q(bo),Q(ic,8),Q(Fs))};static \u0275prov=W({token:t,factory:t.\u0275fac})},Mv={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},kv=/%COMP%/g;var ZS="%COMP%",Q2=`_nghost-${ZS}`,J2=`_ngcontent-${ZS}`,X2=!0,eF=new R("",{factory:()=>X2}),Nv=new R("");function tF(t){return J2.replace(kv,t)}function nF(t){return Q2.replace(kv,t)}function KS(t,e){return e.map(n=>n.replace(kv,t))}var qa=class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,n,r,o,i,s,a=null,l=null,c=null){this.eventManager=e,this.sharedStylesHost=n,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=i,this.ngZone=s,this.nonce=a,this.tracingService=l,this.cssVarNamespace=c??"",this.defaultRenderer=new Ya(e,i,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,n){if(!e||!n)return this.defaultRenderer;typeof ngServerMode<"u"&&ngServerMode&&(n.encapsulation===nt.ShadowDom||n.encapsulation===nt.ExperimentalIsolatedShadowDom)&&(n={...n,encapsulation:nt.Emulated});let r=this.getOrCreateRenderer(e,n);return r instanceof cu?r.applyToHost(e):r instanceof Za&&r.applyStyles(),r}getOrCreateRenderer(e,n){let r=this.rendererByCompId,o=r.get(n.id);if(!o){let i=this.doc,s=this.ngZone,a=this.eventManager,l=this.sharedStylesHost,c=this.removeStylesOnCompDestroy,d=this.tracingService;switch(n.encapsulation){case nt.Emulated:o=new cu(a,l,n,this.appId,c,i,s,d,this.cssVarNamespace);break;case nt.ShadowDom:return new lu(a,e,n,i,s,this.nonce,d,this.cssVarNamespace,l);case nt.ExperimentalIsolatedShadowDom:return new lu(a,e,n,i,s,this.nonce,d,this.cssVarNamespace);default:o=new Za(a,l,n,c,i,s,d,this.cssVarNamespace);break}r.set(n.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(n){return new(n||t)(Q(Ga),Q(Po),Q(bo),Q(eF),Q(Ie),Q(we),Q(ic),Q(Xn,8),Q(Nv,8))};static \u0275prov=W({token:t,factory:t.\u0275fac})},Ya=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,n,r,o,i=""){this.eventManager=e,this.doc=n,this.ngZone=r,this.tracingService=o,this.cssVarNamespace=i}destroy(){}destroyNode=null;createElement(e,n){return n?this.doc.createElementNS(Mv[n]||n,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,n){(YS(e)?e.content:e).appendChild(n)}insertBefore(e,n,r){if(e){let o=YS(e)?e.content:e;if(r!=null&&r.parentNode!==o)throw new V(-5106,!1);o.insertBefore(n,r)}}removeChild(e,n){n.remove()}selectRootElement(e,n){let r=typeof e=="string"?this.doc.querySelector(e):e;if(!r)throw new V(-5104,!1);return n||(r.textContent=""),r}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,n,r,o){if(o){n=o+":"+n;let i=Mv[o];i?e.setAttributeNS(i,n,r):e.setAttribute(n,r)}else e.setAttribute(n,r)}removeAttribute(e,n,r){if(r){let o=Mv[r];o?e.removeAttributeNS(o,n):e.removeAttribute(`${r}:${n}`)}else e.removeAttribute(n)}addClass(e,n){e.classList.add(n)}removeClass(e,n){e.classList.remove(n)}setStyle(e,n,r,o){let i=n.startsWith("--");i&&(n=n.replace("%NS%",this.cssVarNamespace)),i||o&(nn.DashCase|nn.Important)?e.style.setProperty(n,r,o&nn.Important?"important":""):e.style[n]=r}removeStyle(e,n,r){let o=n.startsWith("--");o&&(n=n.replace("%NS%",this.cssVarNamespace)),o||r&nn.DashCase?e.style.removeProperty(n):e.style[n]=""}setProperty(e,n,r){e!=null&&(e[n]=r)}setValue(e,n){e.nodeValue=n}listen(e,n,r,o){if(typeof e=="string"&&(e=Nt().getGlobalEventTarget(this.doc,e),!e))throw new V(-5102,!1);let i=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(i=this.tracingService.wrapEventListener(e,n,i)),this.eventManager.addEventListener(e,n,i,o)}decoratePreventDefault(e){return n=>{if(n==="__ngUnwrap__")return e;(typeof ngServerMode<"u"&&ngServerMode?this.ngZone.runGuarded(()=>e(n)):e(n))===!1&&n.preventDefault()}}};function YS(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var lu=class extends Ya{hostEl;sharedStylesHost;shadowRoot;constructor(e,n,r,o,i,s,a,l,c){super(e,o,i,a,l),this.hostEl=n,this.sharedStylesHost=c,this.shadowRoot=n.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=r.styles;d=KS(r.id,d).map(f=>f.replace(/%NS%/g,l));for(let f of d){let h=document.createElement("style");s&&h.setAttribute("nonce",s),h.textContent=f,this.shadowRoot.appendChild(h)}let u=r.getExternalStyles?.();if(u)for(let f of u){let h=Iv(f,o);s&&h.setAttribute("nonce",s),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,n){return super.appendChild(this.nodeOrShadowRoot(e),n)}insertBefore(e,n,r){return super.insertBefore(this.nodeOrShadowRoot(e),n,r)}removeChild(e,n){return super.removeChild(null,n)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Za=class extends Ya{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,n,r,o,i,s,a,l,c){super(e,i,s,a,l),this.sharedStylesHost=n,this.removeStylesOnCompDestroy=o;let d=r.styles,u=c?KS(c,d):d;this.styles=u.map(f=>f.replace(/%NS%/g,l)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Dn.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},cu=class extends Za{contentAttr;hostAttr;constructor(e,n,r,o,i,s,a,l,c){let d=o+"-"+r.id;super(e,n,r,i,s,a,l,c,d),this.contentAttr=tF(d),this.hostAttr=nF(d)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,n){let r=super.createElement(e,n);return super.setAttribute(r,this.contentAttr,""),r}};var uu=class t extends ja{supportsDOMEvents=!0;static makeCurrent(){fv(new t)}onAndCancel(e,n,r,o){return e.addEventListener(n,r,o),()=>{e.removeEventListener(n,r,o)}}dispatchEvent(e,n){e.dispatchEvent(n)}remove(e){e.remove()}createElement(e,n){return n=n||this.getDefaultDocument(),n.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,n){return n==="window"?window:n==="document"?e:n==="body"?e.body:null}getBaseHref(e){let n=rF();return n==null?null:oF(n)}resetBaseElement(){Ka=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return wv(document.cookie,e)}},Ka=null;function rF(){return Ka=Ka||document.head.querySelector("base"),Ka?Ka.getAttribute("href"):null}function oF(t){return new URL(t,document.baseURI).pathname}var pu=class{addToWindow(e){Ve.getAngularTestability=(r,o=!0)=>{let i=e.findTestabilityInTree(r,o);if(i==null)throw new V(5103,!1);return i},Ve.getAllAngularTestabilities=()=>e.getAllTestabilities(),Ve.getAllAngularRootElements=()=>e.getAllRootElements();let n=r=>{let o=Ve.getAllAngularTestabilities(),i=o.length,s=function(){i--,i==0&&r()};o.forEach(a=>{a.whenStable(s)})};Ve.frameworkStabilizers||(Ve.frameworkStabilizers=[]),Ve.frameworkStabilizers.push(n)}findTestabilityInTree(e,n,r){if(n==null)return null;let o=e.getTestability(n);return o??(r?Nt().isShadowRoot(n)?this.findTestabilityInTree(e,n.host,!0):this.findTestabilityInTree(e,n.parentElement,!0):null)}},QS=["alt","control","meta","shift"],iF={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},sF={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},fu=class t extends za{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,n,r,o){let i=t.parseEventName(n),s=t.eventCallback(i.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Nt().onAndCancel(e,i.domEventName,s,o))}static parseEventName(e){let n=e.toLowerCase().split("."),r=n.shift();if(n.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(n.pop()),i="",s=n.indexOf("code");if(s>-1&&(n.splice(s,1),i="code."),QS.forEach(l=>{let c=n.indexOf(l);c>-1&&(n.splice(c,1),i+=l+".")}),i+=o,n.length!=0||o.length===0)return null;let a={};return a.domEventName=r,a.fullKey=i,a}static matchEventFullKeyCode(e,n){let r=iF[e.key]||e.key,o="";return n.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),QS.forEach(i=>{if(i!==r){let s=sF[i];s(e)&&(o+=i+".")}}),o+=r,o===n)}static eventCallback(e,n,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>n(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(n){return new(n||t)(Q(Ie))};static \u0275prov=W({token:t,factory:t.\u0275fac})};async function Av(t,e,n){let r={rootComponent:t,...aF(e,n)};return(typeof ngJitMode>"u"||ngJitMode)&&typeof fetch=="function"&&await lF(),IS(r)}function aF(t,e){return{platformRef:e?.platformRef,appProviders:[...XS,...t?.providers??[]],platformProviders:JS}}async function lF(){try{return await Ld(fetch)}catch(t){console.error(t)}}function cF(){uu.makeCurrent()}function dF(){return new _t}function uF(){return wg(document),document}var JS=[{provide:Fs,useValue:US},{provide:oc,useValue:cF,multi:!0},{provide:Ie,useFactory:uF}],pF=uv(kS,"browser",JS),t9=new R(""),fF=[{provide:Vi,useClass:pu},{provide:$d,useClass:No,deps:[we,To,Vi]},{provide:No,useClass:No,deps:[we,To,Vi]}],XS=[{provide:Ds,useValue:"root"},{provide:_t,useFactory:dF},{provide:du,useClass:zi,multi:!0},{provide:du,useClass:fu,multi:!0},qa,{provide:Po,useClass:Wa},{provide:Wa,useExisting:Po},Ga,{provide:Mo,useExisting:qa},[]],Tv=class t{constructor(){}static \u0275fac=function(n){return new(n||t)};static \u0275mod=Sn({type:t});static \u0275inj=Ht({providers:[...XS,...fF],imports:[Ua,qd]})};var e1=class t{_doc=D(Ie);_dom=Nt();addTag(e,n=!1){return e?this._getOrCreateElement(e,n):null}addTags(e,n=!1){return e.filter(r=>!!r).map(r=>this._getOrCreateElement(r,n))}getTag(e){if(!e)return null;let n=this._doc.querySelector(t1(e));return i1(n)?n:null}getTags(e){if(!e)return[];let n=this._doc.querySelectorAll(t1(e));return n?Array.from(n).filter(r=>i1(r)):[]}updateTag(e,n){r1(e),n??=o1(e);let r=this.getTag(n);return r?(n1(e,r),r):this._getOrCreateElement(e,!0)}removeTag(e){this.removeTagElement(this.getTag(e))}removeTagElement(e){e&&this._dom.remove(e)}_getOrCreateElement(e,n=!1){if(r1(e),!n){let i=o1(e),s=this.getTags(i).filter(a=>gF(e,a))[0];if(s!==void 0)return s}let r=this._dom.createElement("meta");return n1(e,r),this._doc.getElementsByTagName("head")[0].appendChild(r),r}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};function t1(t){return`meta[${t}]`}function n1(t,e){Object.keys(t).forEach(n=>e.setAttribute(Rv(n),t[n]))}function r1(t){for(let e of Object.keys(t))if(Rv(e).toLowerCase().startsWith("on"))throw new V(5203,!1)}function o1(t){let e=t.name?"name":"property";return`${e}=${hF(String(t[e]))}`}function hF(t){return`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function gF(t,e){return Object.keys(t).every(n=>e.getAttribute(Rv(n))===t[n])}function Rv(t){return Object.hasOwn(s1,t)?s1[t]:t}function i1(t){return t?.nodeName.toLowerCase()==="meta"}var s1={httpEquiv:"http-equiv"},a1=class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(n){return new(n||t)(Q(Ie))};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})};var l1=class t{namespacePrefix=D(Nv,{optional:!0})??"";namespace(e){return this.namespacePrefix?`--${this.namespacePrefix}${e.substring(2)}`:e}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},c1;(function(t){t[t.NoHttpTransferCache=0]="NoHttpTransferCache",t[t.HttpTransferCacheOptions=1]="HttpTransferCacheOptions",t[t.I18nSupport=2]="I18nSupport",t[t.EventReplay=3]="EventReplay",t[t.IncrementalHydration=4]="IncrementalHydration",t[t.NoIncrementalHydration=5]="NoIncrementalHydration"})(c1||(c1={}));var Ov=class t{static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:function(n){let r=null;return n?r=new(n||t):r=Q(Pv),r},providedIn:"root"})},Pv=class t extends Ov{_doc=D(Ie);sanitize(e,n){if(n==null)return null;switch(e){case le.NONE:return n;case le.HTML:return Gt(n,"HTML")?rt(n):fd(this._doc,String(n)).toString();case le.STYLE:return Gt(n,"Style")?rt(n):n;case le.SCRIPT:if(Gt(n,"Script"))return rt(n);throw new V(5200,!1);case le.URL:return Gt(n,"URL")?rt(n):ma(String(n));case le.RESOURCE_URL:if(Gt(n,"ResourceURL"))return rt(n);throw new V(-5201,!1);default:throw new V(5202,!1)}}bypassSecurityTrustHtml(e){return Ag(e)}bypassSecurityTrustStyle(e){return Og(e)}bypassSecurityTrustScript(e){return Pg(e)}bypassSecurityTrustUrl(e){return Rg(e)}bypassSecurityTrustResourceUrl(e){return Fg(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};var gu=class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct))};static \u0275dir=oe({type:t})},ir=class t extends gu{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,features:[K]})},Tn=new R(""),mF={provide:Tn,useExisting:be(()=>Fv),multi:!0},Fv=class t extends ir{writeValue(e){this.setProperty("checked",e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","checkbox","formControlName","",3,"ngNoCva",""],["input","type","checkbox","formControl","",3,"ngNoCva",""],["input","type","checkbox","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("change",function(i){return r.onChange(i.target.checked)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Se([mF]),K]})},vF={provide:Tn,useExisting:be(()=>qt),multi:!0};function bF(){let t=Nt()?Nt().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var yF=new R(""),qt=class t extends gu{_compositionMode;_composing=!1;constructor(e,n,r){super(e,n),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!bF())}writeValue(e){let n=e??"";this.setProperty("value",n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct),U(yF,8))};static \u0275dir=oe({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(n,r){n&1&&k("input",function(i){return r._handleInput(i.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(i){return r._compositionEnd(i.target.value)})},standalone:!1,features:[Se([vF]),K]})};function sb(t){return t==null||ab(t)===0}function ab(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var pt=new R(""),Gr=new R(""),CF=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Lv=class{static min(e){return C1(e)}static max(e){return x1(e)}static required(e){return _1(e)}static requiredTrue(e){return w1(e)}static email(e){return D1(e)}static minLength(e){return E1(e)}static maxLength(e){return S1(e)}static pattern(e){return M1(e)}static nullValidator(e){return mu()}static compose(e){return O1(e)}static composeAsync(e){return P1(e)}};function C1(t){return e=>{if(e.value==null||t==null)return null;let n=parseFloat(e.value);return!isNaN(n)&&n<t?{min:{min:t,actual:e.value}}:null}}function x1(t){return e=>{if(e.value==null||t==null)return null;let n=parseFloat(e.value);return!isNaN(n)&&n>t?{max:{max:t,actual:e.value}}:null}}function _1(t){return sb(t.value)?{required:!0}:null}function w1(t){return t.value===!0?null:{required:!0}}function D1(t){return sb(t.value)||CF.test(t.value)?null:{email:!0}}function E1(t){return e=>{let n=e.value?.length??ab(e.value);return n===null||n===0?null:n<t?{minlength:{requiredLength:t,actualLength:n}}:null}}function S1(t){return e=>{let n=e.value?.length??ab(e.value);return n!==null&&n>t?{maxlength:{requiredLength:t,actualLength:n}}:null}}function M1(t){if(!t)return mu;let e,n;return typeof t=="string"?(n="",t.charAt(0)!=="^"&&(n+="^"),n+=t,t.charAt(t.length-1)!=="$"&&(n+="$"),e=new RegExp(n)):(n=t.toString(),e=t),r=>{if(sb(r.value))return null;let o=r.value;return e.test(o)?null:{pattern:{requiredPattern:n,actualValue:o}}}}function mu(t){return null}function I1(t){return t!=null}function k1(t){return Pi(t)?vp(t):t}function N1(t){let e={};return t.forEach(n=>{e=n!=null?{...e,...n}:e}),Object.keys(e).length===0?null:e}function T1(t,e){return e.map(n=>n(t))}function xF(t){return!t.validate}function A1(t){return t.map(e=>xF(e)?e:n=>e.validate(n))}function O1(t){if(!t)return null;let e=t.filter(I1);return e.length==0?null:function(n){return N1(T1(n,e))}}function lb(t){return t!=null?O1(A1(t)):null}function P1(t){if(!t)return null;let e=t.filter(I1);return e.length==0?null:function(n){let r=T1(n,e).map(k1);return bp(r).pipe(eo(N1))}}function cb(t){return t!=null?P1(A1(t)):null}function d1(t,e){return t===null?[e]:Array.isArray(t)?[...t,e]:[t,e]}function R1(t){return t._rawValidators}function F1(t){return t._rawAsyncValidators}function Vv(t){return t?Array.isArray(t)?t:[t]:[]}function vu(t,e){return Array.isArray(t)?t.includes(e):t===e}function u1(t,e){let n=Vv(e);return Vv(t).forEach(o=>{vu(n,o)||n.push(o)}),n}function p1(t,e){return Vv(e).filter(n=>!vu(t,n))}var bu=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=lb(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=cb(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,n){return this.control?this.control.hasError(e,n):!1}getError(e,n){return this.control?this.control.getError(e,n):null}},it=class extends bu{name;get formDirective(){return null}get path(){return null}};var Qa="VALID",hu="INVALID",Gi="PENDING",Ja="DISABLED",zr=class{},yu=class extends zr{value;source;constructor(e,n){super(),this.value=e,this.source=n}},el=class extends zr{pristine;source;constructor(e,n){super(),this.pristine=e,this.source=n}},tl=class extends zr{touched;source;constructor(e,n){super(),this.touched=e,this.source=n}},Wi=class extends zr{status;source;constructor(e,n){super(),this.status=e,this.source=n}},Cu=class extends zr{source;constructor(e){super(),this.source=e}},Lo=class extends zr{source;constructor(e){super(),this.source=e}};function db(t){return(Pu(t)?t.validators:t)||null}function _F(t){return Array.isArray(t)?lb(t):t||null}function ub(t,e){return(Pu(e)?e.asyncValidators:t)||null}function wF(t){return Array.isArray(t)?cb(t):t||null}function Pu(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function L1(t,e,n){let r=t.controls;if(!(e?Object.keys(r):r).length)throw new V(1e3,"");if(!j1(r,n))throw new V(1001,"")}function V1(t,e,n){t._forEachChild((r,o)=>{if(n[o]===void 0)throw new V(-1002,"")})}var DF=Symbol();var qi=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=O(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,n){this[DF]=!0,this._assignValidators(e),this._assignAsyncValidators(n)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return Ge(this.statusReactive)}set status(e){Ge(()=>this.statusReactive.set(e))}_status=F(()=>this.statusReactive());statusReactive=O(void 0);get valid(){return this.status===Qa}get invalid(){return this.status===hu}get pending(){return this.status===Gi}get disabled(){return this.status===Ja}get enabled(){return this.status!==Ja}get errors(){return Ge(this.errorsReactive)}set errors(e){Ge(()=>this.errorsReactive.set(e))}_errors=F(()=>this.errorsReactive());errorsReactive=O(null);get pristine(){return Ge(this.pristineReactive)}set pristine(e){Ge(()=>this.pristineReactive.set(e))}_pristine=F(()=>this.pristineReactive());pristineReactive=O(!0);get dirty(){return!this.pristine}get touched(){return Ge(this.touchedReactive)}set touched(e){Ge(()=>this.touchedReactive.set(e))}_touched=F(()=>this.touchedReactive());touchedReactive=O(!1);get untouched(){return!this.touched}_events=new Tt;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(u1(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(u1(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(p1(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(p1(e,this._rawAsyncValidators))}hasValidator(e){return vu(this._rawValidators,e)}hasAsyncValidator(e){return vu(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let n=this.touched===!1;this.touched=!0;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched({...e,sourceControl:r}),n&&e.emitEvent!==!1&&this._events.next(new tl(!0,r))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(n=>n.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(n=>n.markAllAsTouched(e))}markAsUntouched(e={}){let n=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=e.sourceControl??this;this._forEachChild(o=>{o.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:r})}),e.onlySelf||this._parent?._updateTouched(e,r),n&&e.emitEvent!==!1&&this._events.next(new tl(!1,r))}markAsDirty(e={}){let n=this.pristine===!0;this.pristine=!1;let r=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty({...e,sourceControl:r}),n&&e.emitEvent!==!1&&this._events.next(new el(!1,r))}markAsPristine(e={}){let n=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=e.sourceControl??this;this._forEachChild(o=>{o.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,r),n&&e.emitEvent!==!1&&this._events.next(new el(!0,r))}markAsPending(e={}){this.status=Gi;let n=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new Wi(this.status,n)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending({...e,sourceControl:n})}disable(e={}){let n=this._parentMarkedDirty(e.onlySelf);this.status=Ja,this.errors=null,this._forEachChild(o=>{o.disable({...e,onlySelf:!0})}),this._updateValue();let r=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new yu(this.value,r)),this._events.next(new Wi(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors({...e,skipPristineCheck:n},this),this._onDisabledChange.forEach(o=>o(!0))}enable(e={}){let n=this._parentMarkedDirty(e.onlySelf);this.status=Qa,this._forEachChild(r=>{r.enable({...e,onlySelf:!0})}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors({...e,skipPristineCheck:n},this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(e,n){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},n),this._parent?._updateTouched({},n))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Qa||this.status===Gi)&&this._runAsyncValidator(r,e.emitEvent)}let n=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new yu(this.value,n)),this._events.next(new Wi(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity({...e,sourceControl:n})}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(n=>n._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Ja:Qa}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,n){if(this.asyncValidator){this.status=Gi,this._hasOwnPendingAsyncValidator={emitEvent:n!==!1,shouldHaveEmitted:e!==!1};let r=k1(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(o=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(o,{emitEvent:n,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,n={}){this.errors=e,this._updateControlsErrors(n.emitEvent!==!1,this,n.shouldHaveEmitted)}get(e){let n=e;return n==null||(Array.isArray(n)||(n=n.split(".")),n.length===0)?null:n.reduce((r,o)=>r&&r._find(o),this)}getError(e,n){let r=n?this.get(n):this;return r?.errors?r.errors[e]:null}hasError(e,n){return!!this.getError(e,n)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,n,r){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||r)&&this._events.next(new Wi(this.status,n)),this._parent&&this._parent._updateControlsErrors(e,n,r)}_initObservables(){this.valueChanges=new et,this.statusChanges=new et}_calculateStatus(){return this._allControlsDisabled()?Ja:this.errors?hu:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Gi)?Gi:this._anyControlsHaveStatus(hu)?hu:Qa}_anyControlsHaveStatus(e){return this._anyControls(n=>n.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,n){let r=!this._anyControlsDirty(),o=this.pristine!==r;this.pristine=r,e.onlySelf||this._parent?._updatePristine(e,n),o&&this._events.next(new el(this.pristine,n))}_updateTouched(e={},n){this.touched=this._anyControlsTouched(),this._events.next(new tl(this.touched,n)),e.onlySelf||this._parent?._updateTouched(e,n)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){Pu(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=_F(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=wF(this._rawAsyncValidators)}_updateHasRequiredValidator(){Ge(()=>this._hasRequired.set(this.hasValidator(Lv.required)))}};function j1(t,e){return Object.hasOwn(t,e)}function EF(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function SF(t,e,n,r){switch(n){case"name":t.setAttribute(e,n,r);break;case"disabled":case"readonly":case"required":r?t.setAttribute(e,n,""):t.removeAttribute(e,n);break;case"max":case"min":case"minLength":case"maxLength":r!==void 0?t.setAttribute(e,n,r.toString()):t.removeAttribute(e,n);break}}var jv=class{kind;context;control;message;constructor({kind:e,context:n,control:r}){this.kind=e,this.context=n,this.control=r}},MF=new R(""),Qi=new R("",{factory:()=>Ru}),Ru="always";function Fu(t,e){return[...e.path,t]}function xu(t,e,n=Ru){Lu(t,e),e.valueAccessor.writeValue(t.value),(t.disabled||n==="always")&&e.valueAccessor.setDisabledState?.(t.disabled),kF(t,e),TF(t,e),NF(t,e),IF(t,e)}function _u(t,e,n=!0){let r=()=>{};e?.valueAccessor?.registerOnChange(r),e?.valueAccessor?.registerOnTouched(r),Du(t,e),t&&(e._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function wu(t,e){t.forEach(n=>{n.registerOnValidatorChange&&n.registerOnValidatorChange(e)})}function IF(t,e){if(e.valueAccessor.setDisabledState){let n=r=>{e.valueAccessor.setDisabledState(r)};t.registerOnDisabledChange(n),e._registerOnDestroy(()=>{t._unregisterOnDisabledChange(n)})}}function Lu(t,e){let n=R1(t);e.validator!==null?t.setValidators(d1(n,e.validator)):typeof n=="function"&&t.setValidators([n]);let r=F1(t);e.asyncValidator!==null?t.setAsyncValidators(d1(r,e.asyncValidator)):typeof r=="function"&&t.setAsyncValidators([r]);let o=()=>t.updateValueAndValidity();wu(e._rawValidators,o),wu(e._rawAsyncValidators,o)}function Du(t,e){let n=!1;if(t!==null){if(e.validator!==null){let o=R1(t);if(Array.isArray(o)&&o.length>0){let i=o.filter(s=>s!==e.validator);i.length!==o.length&&(n=!0,t.setValidators(i))}}if(e.asyncValidator!==null){let o=F1(t);if(Array.isArray(o)&&o.length>0){let i=o.filter(s=>s!==e.asyncValidator);i.length!==o.length&&(n=!0,t.setAsyncValidators(i))}}}let r=()=>{};return wu(e._rawValidators,r),wu(e._rawAsyncValidators,r),n}function kF(t,e){e.valueAccessor.registerOnChange(n=>{t._pendingValue=n,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&B1(t,e)})}function NF(t,e){e.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&B1(t,e),t.updateOn!=="submit"&&t.markAsTouched()})}function B1(t,e){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),e.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function TF(t,e){let n=(r,o)=>{e.valueAccessor.writeValue(r),o&&e.viewToModelUpdate(r)};t.registerOnChange(n),e._registerOnDestroy(()=>{t._unregisterOnChange(n)})}function H1(t,e){t==null,Lu(t,e)}function AF(t,e){return Du(t,e)}function pb(t,e){if(!Object.hasOwn(t,"model"))return!1;let n=t.model;return n.isFirstChange()?!0:!Object.is(e,n.currentValue)}function OF(t){return Object.getPrototypeOf(t.constructor)===ir}function $1(t,e){t._syncPendingControls(),e.forEach(n=>{let r=n.control;r.updateOn==="submit"&&r._pendingChange&&(n.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function PF(t,e){if(!e)return null;Array.isArray(e);let n,r,o;return e.forEach(i=>{i.constructor===qt?n=i:OF(i)?r=i:o=i}),o||r||n||null}function RF(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function U1(t){return typeof t=="number"?t:parseInt(t,10)}function z1(t){return typeof t=="number"?t:parseFloat(t)}var sr=class t{_validator=mu;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=O(void 0);ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(n);this.enabledReactive.set(r),this._validator=r?this.createValidator(n):mu,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,features:[zt]})},FF={provide:pt,useExisting:be(()=>Bv),multi:!0},Bv=class t extends sr{max;inputName="max";normalizeInput=e=>z1(e);createValidator=e=>x1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","max","","formControlName",""],["input","type","number","max","","formControl",""],["input","type","number","max","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("max",r._enabled?r.max:null)},inputs:{max:"max"},standalone:!1,features:[Se([FF]),K]})},LF={provide:pt,useExisting:be(()=>Hv),multi:!0},Hv=class t extends sr{min;inputName="min";normalizeInput=e=>z1(e);createValidator=e=>C1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[Se([LF]),K]})},VF={provide:pt,useExisting:be(()=>Vo),multi:!0},jF={provide:pt,useExisting:be(()=>$v),multi:!0},Vo=class t extends sr{required;inputName="required";normalizeInput=Va;createValidator=e=>_1;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(n,r){n&2&&T("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Se([VF]),K]})},$v=class t extends Vo{createValidator=e=>w1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","checkbox","required","","formControlName",""],["input","type","checkbox","required","","formControl",""],["input","type","checkbox","required","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("required",r._enabled?"":null)},standalone:!1,features:[Se([jF]),K]})},BF={provide:pt,useExisting:be(()=>Uv),multi:!0},Uv=class t extends sr{email;inputName="email";normalizeInput=Va;createValidator=e=>D1;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","email","","formControlName",""],["","email","","formControl",""],["","email","","ngModel",""]],inputs:{email:"email"},standalone:!1,features:[Se([BF]),K]})},HF={provide:pt,useExisting:be(()=>zv),multi:!0},zv=class t extends sr{minlength;inputName="minlength";normalizeInput=e=>U1(e);createValidator=e=>E1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","minlength","","formControlName",""],["","minlength","","formControl",""],["","minlength","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("minlength",r._enabled?r.minlength:null)},inputs:{minlength:"minlength"},standalone:!1,features:[Se([HF]),K]})},$F={provide:pt,useExisting:be(()=>Gv),multi:!0},Gv=class t extends sr{maxlength;inputName="maxlength";normalizeInput=e=>U1(e);createValidator=e=>S1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","maxlength","","formControlName",""],["","maxlength","","formControl",""],["","maxlength","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("maxlength",r._enabled?r.maxlength:null)},inputs:{maxlength:"maxlength"},standalone:!1,features:[Se([$F]),K]})},UF={provide:pt,useExisting:be(()=>Wv),multi:!0},Wv=class t extends sr{pattern;inputName="pattern";normalizeInput=e=>e;createValidator=e=>M1(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","pattern","","formControlName",""],["","pattern","","formControl",""],["","pattern","","ngModel",""]],hostVars:1,hostBindings:function(n,r){n&2&&T("pattern",r._enabled?r.pattern:null)},inputs:{pattern:"pattern"},standalone:!1,features:[Se([UF]),K]})},fb={provide:MF,useFactory:()=>{let t=D(ln,{self:!0});return{setParseErrors:e=>{t.setParseErrorSource(e)},set onReset(e){t.onReset=e}}}},ln=class extends bu{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(n=>{n instanceof Lo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=PF(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,n,r){super(),this.injector=e,this.renderer=n,this.rawValueAccessors=r,this.injector?.get(Ee)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,n=this.injector?.get(In);if(!e||!n)return;Lu(e,this);let r=n.markForCheck.bind(n);if(this.subscription=new ht,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange=="function"){let o=(i,s)=>{this.discardPendingCustomValue(e),s&&this.viewToModelUpdate(i),r()};e.registerOnChange(o),this.subscription.add(()=>e._unregisterOnChange(o))}this.subscription.add(e.valueChanges.subscribe(r)),this.subscription.add(e.statusChanges.subscribe(r)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=e.events.subscribe(o=>{o instanceof Lo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,e.listenToCustomControlModel(o=>{let i=this.control;i&&(i._pendingValue=o,i._pendingChange=!0,i._pendingDirty=!0,this.pendingCustomValue=o,this.hasPendingCustomValue=!0,i.updateOn==="change"&&this.updateControlFromCustom(i))}),e.listenToCustomControlOutput("touch",()=>{let o=this.control;o&&(o._pendingTouched=!0,o.updateOn==="blur"&&o._pendingChange&&this.updateControlFromCustom(o),o.updateOn!=="submit"&&o.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=EF(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(o=>o instanceof Vo))}updateControlFromCustom(e){let n=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=n),e._pendingDirty&&e.markAsDirty(),e.setValue(n,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let n=this.control,r=this.customControlBindings;if(!n||!r)return;this.hasPendingCustomValue&&!n._pendingChange&&(r.value=this.pendingCustomValue,this.clearPendingCustomValue()),n._status(),n._errors(),Object.is(r.value,n.value)||(this.discardPendingCustomValue(n),r.value=n.value,e.setCustomControlModelInput(n.value)),this.bindControlProperty(e,r,"touched",n.touched),this.bindControlProperty(e,r,"dirty",n.dirty),this.bindControlProperty(e,r,"valid",n.valid),this.bindControlProperty(e,r,"invalid",n.invalid),this.bindControlProperty(e,r,"pending",n.pending),this.bindControlProperty(e,r,"disabled",n.disabled);let o=this.requiredValidatorViaDi;if(o){let s=this.isRequired;e.setInputOnDirectives("required",s,(a,l)=>l!==o&&a!==s)}else this.bindControlProperty(e,r,"required",this.isRequired);let i=n.errors;if(r.errors!==i){r.errors=i;let s=this._convertErrors(i);e.setInputOnDirectives("errors",s)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,n,r,o){if(n[r]===o)return;n[r]=o;let i=e.setInputOnDirectives(r,o);this.isNativeFormElement&&!i&&(r==="disabled"||r==="required")&&this.renderer&&SF(this.renderer,e.nativeElement,r,o)}_convertErrors(e){if(e===null)return[];let n=this.control;return Object.entries(e).map(([r,o])=>new jv({context:o,kind:r,control:n}))}setParseErrorSource(e){if(e===void 0)return;let n=null,r=F(()=>{let o=e();return o.length===0?null:o.reduce((i,s)=>(i[s.kind]=s,i),{})});this.parseErrorsValidator=()=>(n=Ge(r),n),Sr(()=>{let o=r();o!==n&&(n=o,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(In)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}},Eu=class{_cd;constructor(e){this._cd=e}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var kn=class t extends Eu{constructor(e){super(e)}static \u0275fac=function(n){return new(n||t)(U(ln,2))};static \u0275dir=oe({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(n,r){n&2&&P("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[K]})},Su=class t extends Eu{constructor(e){super(e)}static \u0275fac=function(n){return new(n||t)(U(it,10))};static \u0275dir=oe({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(n,r){n&2&&P("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[K]})},Yi=class extends qi{constructor(e,n,r){super(db(n),ub(r,n)),this.controls=e,this._initObservables(),this._setUpdateStrategy(n),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,n){let r=this._find(e);return r||(this.controls[e]=n,n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange),n)}addControl(e,n,r={}){this.registerControl(e,n),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(e,n={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}setControl(e,n,r={}){let o=this._find(e);o&&o._registerOnCollectionChange(()=>{}),delete this.controls[e],n&&this.registerControl(e,n),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,n={}){Ge(()=>{V1(this,!0,e),Object.keys(e).forEach(r=>{L1(this,!0,r),this.controls[r].setValue(e[r],{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n)})}patchValue(e,n={}){e!=null&&(Object.keys(e).forEach(r=>{let o=this._find(r);o&&o.patchValue(e[r],{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n))}reset(e={},n={}){this._forEachChild((r,o)=>{r.reset(e?e[o]:null,{...n,onlySelf:!0})}),this._updatePristine(n,this),this._updateTouched(n,this),this.updateValueAndValidity(n),n?.emitEvent!==!1&&this._events.next(new Lo(this))}getRawValue(){return this._reduceChildren({},(e,n,r)=>(e[r]=n.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(n,r)=>r._syncPendingControls()?!0:n);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(n=>{let r=this.controls[n];r&&e(r,n)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[n,r]of Object.entries(this.controls))if(this.contains(n)&&e(r))return!0;return!1}_reduceValue(){let e={};return this._reduceChildren(e,(n,r,o)=>((r.enabled||this.disabled)&&(n[o]=r.value),n))}_reduceChildren(e,n){let r=e;return this._forEachChild((o,i)=>{r=n(r,o,i)}),r}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return j1(this.controls,e)?this.controls[e]:null}};var qv=class extends Yi{};var zF={provide:it,useExisting:be(()=>Zi)},Xa=Promise.resolve(),Zi=class t extends it{callSetDisabledState;get submitted(){return Ge(this.submittedReactive)}_submitted=F(()=>this.submittedReactive());submittedReactive=O(!1);_directives=new Set;form;ngSubmit=new et;options;constructor(e,n,r){super(),this.callSetDisabledState=r,this.form=new Yi({},lb(e),cb(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Xa.then(()=>{let n=this._findContainer(e.path);e.control=n.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Xa.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Xa.then(()=>{let n=this._findContainer(e.path),r=new Yi({});H1(r,e),n.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Xa.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){Xa.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),$1(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Cu(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Gr,10),U(Qi,8))};static \u0275dir=oe({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(n,r){n&1&&k("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Se([zF]),K]})};function f1(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}function h1(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var nl=class extends qi{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,n,r){super(db(n),ub(r,n)),this._applyFormState(e),this._setUpdateStrategy(n),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),Pu(n)&&(n.nonNullable||n.initialValueIsDefault)&&(h1(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,n={}){Ge(()=>{this.value=this._pendingValue=e,this._onChange.length&&n.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,n.emitViewToModelChange!==!1)),this.updateValueAndValidity(n)})}patchValue(e,n={}){this.setValue(e,n)}reset(e=this.defaultValue,n={}){this._applyFormState(e),this.markAsPristine(n),this.markAsUntouched(n),this.setValue(this.value,n),n.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,n?.emitEvent!==!1&&this._events.next(new Lo(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){f1(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){f1(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){h1(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var GF=t=>t instanceof nl,Mu=class t extends it{_parent;ngOnInit(){this._checkParentType(),this.formDirective.addFormGroup(this)}ngOnDestroy(){this.formDirective?.removeFormGroup(this)}get control(){return this.formDirective.getFormGroup(this)}get path(){return Fu(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_checkParentType(){}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,standalone:!1,features:[K]})};var WF={provide:it,useExisting:be(()=>Yv)},Yv=class t extends Mu{name="";constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_checkParentType(){!(this._parent instanceof t)&&this._parent instanceof Zi}static \u0275fac=function(n){return new(n||t)(U(it,5),U(pt,10),U(Gr,10))};static \u0275dir=oe({type:t,selectors:[["","ngModelGroup",""]],inputs:{name:[0,"ngModelGroup","name"]},exportAs:["ngModelGroup"],standalone:!1,features:[Se([WF]),K]})},rl=class t extends it{callSetDisabledState;get submitted(){return Ge(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=F(()=>this._submittedReactive());_submittedReactive=O(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new V(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Du(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);if(!n)throw new V(-1055,!1);return e._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){_u(e.control||null,e,!1),RF(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,$1(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Cu(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,r=this.form.get(e.path);n!==r&&(_u(n||null,e),GF(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);H1(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&AF(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Lu(this.form,this),this._oldForm&&Du(this._oldForm,this)}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Gr,10),U(Qi,8))};static \u0275dir=oe({type:t,features:[K,zt]})},qF={provide:it,useExisting:be(()=>Zv)},Zv=class t extends rl{form=null;ngSubmit=new et;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","formGroup",""]],hostBindings:function(n,r){n&1&&k("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Se([qF]),K]})},YF={provide:ln,useExisting:be(()=>cn)},g1=Promise.resolve(),cn=class t extends ln{_changeDetectorRef;callSetDisabledState;control=new nl;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new et;constructor(e,n,r,o,i,s,a,l){super(a,l,o),this._changeDetectorRef=i,this.callSetDisabledState=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let n=e.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),pb(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,xu(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,xu(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){g1.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let n=e.isDisabled.currentValue,r=n!==0&&Va(n);g1.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?Fu(e,this._parent):[e]}static \u0275fac=function(n){return new(n||t)(U(it,9),U(pt,10),U(Gr,10),U(Tn,10),U(In,8),U(Qi,8),U(Oe,8),U(St,8))};static \u0275dir=oe({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[Se([YF,fb]),K,zt,Ri(null)]})};var Iu=class t{static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})},ZF={provide:Tn,useExisting:be(()=>Kv),multi:!0},Kv=class t extends ir{writeValue(e){let n=e??"";this.setProperty("value",n)}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("input",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Se([ZF]),K]})},KF={provide:Tn,useExisting:be(()=>Jv),multi:!0};var Qv=class t{_accessors=[];add(e,n){this._accessors.push([e,n])}remove(e){for(let n=this._accessors.length-1;n>=0;--n)if(this._accessors[n][1]===e){this._accessors.splice(n,1);return}}select(e){this._accessors.forEach(n=>{this._isSameGroup(n,e)&&n[1]!==e&&n[1].fireUncheck(e.value)})}_isSameGroup(e,n){return e[0].control?e[0]._parent===n._control._parent&&e[1].name===n.name:!1}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},Jv=class t extends ir{_registry;_injector;_state;_control;_fn;setDisabledStateFired=!1;onChange=()=>{};name;formControlName;value;callSetDisabledState=D(Qi,{optional:!0})??Ru;constructor(e,n,r,o){super(e,n),this._registry=r,this._injector=o}ngOnChanges(e){let n=this._control?.control;e.value&&n&&this.writeValue(n.value)}ngOnInit(){this._control=this._injector.get(ln),this._checkName(),this._registry.add(this._control,this)}ngOnDestroy(){this._registry.remove(this)}writeValue(e){this._state=e===this.value,this.setProperty("checked",this._state)}registerOnChange(e){this._fn=e,this.onChange=()=>{e(this.value),this._registry.select(this)}}setDisabledState(e){(this.setDisabledStateFired||e||this.callSetDisabledState==="whenDisabledForLegacyCode")&&this.setProperty("disabled",e),this.setDisabledStateFired=!0}fireUncheck(e){this.writeValue(e)}_checkName(){this.name&&this.formControlName&&(this.name,this.formControlName),!this.name&&this.formControlName&&(this.name=this.formControlName)}static \u0275fac=function(n){return new(n||t)(U(St),U(ct),U(Qv),U(Oe))};static \u0275dir=oe({type:t,selectors:[["input","type","radio","formControlName","",3,"ngNoCva",""],["input","type","radio","formControl","",3,"ngNoCva",""],["input","type","radio","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("change",function(){return r.onChange()})("blur",function(){return r.onTouched()})},inputs:{name:"name",formControlName:"formControlName",value:"value"},standalone:!1,features:[Se([KF]),K,zt]})},QF={provide:Tn,useExisting:be(()=>Xv),multi:!0},Xv=class t extends ir{writeValue(e){this.setProperty("value",parseFloat(e))}registerOnChange(e){this.onChange=n=>{e(n==""?null:parseFloat(n))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["input","type","range","formControlName","",3,"ngNoCva",""],["input","type","range","formControl","",3,"ngNoCva",""],["input","type","range","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("change",function(i){return r.onChange(i.target.value)})("input",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Se([QF]),K]})},eb=class extends qi{constructor(e,n,r){super(db(n),ub(r,n)),this.controls=e,this._initObservables(),this._setUpdateStrategy(n),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(e){return this.controls[this._adjustIndex(e)]}push(e,n={}){Array.isArray(e)?e.forEach(r=>{this.controls.push(r),this._registerControl(r)}):(this.controls.push(e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}insert(e,n,r={}){this.controls.splice(e,0,n),this._registerControl(n),this.updateValueAndValidity({emitEvent:r.emitEvent})}removeAt(e,n={}){let r=this._adjustIndex(e);r<0&&(r=0),this.controls[r]&&this.controls[r]._registerOnCollectionChange(()=>{}),this.controls.splice(r,1),this.updateValueAndValidity({emitEvent:n.emitEvent})}setControl(e,n,r={}){let o=this._adjustIndex(e);o<0&&(o=0),this.controls[o]&&this.controls[o]._registerOnCollectionChange(()=>{}),this.controls.splice(o,1),n&&(this.controls.splice(o,0,n),this._registerControl(n)),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(e,n={}){Ge(()=>{V1(this,!1,e),e.forEach((r,o)=>{L1(this,!1,o),this.at(o).setValue(r,{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n)})}patchValue(e,n={}){e!=null&&(e.forEach((r,o)=>{this.at(o)&&this.at(o).patchValue(r,{onlySelf:!0,emitEvent:n.emitEvent})}),this.updateValueAndValidity(n))}reset(e=[],n={}){this._forEachChild((r,o)=>{r.reset(e[o],{...n,onlySelf:!0})}),this._updatePristine(n,this),this._updateTouched(n,this),this.updateValueAndValidity(n),n?.emitEvent!==!1&&this._events.next(new Lo(this))}getRawValue(){return this.controls.map(e=>e.getRawValue())}clear(e={}){this.controls.length<1||(this._forEachChild(n=>n._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:e.emitEvent}))}_adjustIndex(e){return e<0?e+this.length:e}_syncPendingControls(){let e=this.controls.reduce((n,r)=>r._syncPendingControls()?!0:n,!1);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){this.controls.forEach((n,r)=>{e(n,r)})}_updateValue(){this.value=this.controls.filter(e=>e.enabled||this.disabled).map(e=>e.value)}_anyControls(e){return this.controls.some(n=>n.enabled&&e(n))}_setUpControls(){this._forEachChild(e=>this._registerControl(e))}_allControlsDisabled(){for(let e of this.controls)if(e.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(e){e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)}_find(e){return this.at(e)??null}};var JF={provide:it,useExisting:be(()=>tb)},tb=class t extends rl{form=null;ngSubmit=new et;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["","formArray",""]],hostBindings:function(n,r){n&1&&k("submit",function(i){return r.onSubmit(i)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formArray","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Se([JF]),K]})},G1=new R(""),XF={provide:ln,useExisting:be(()=>nb)},nb=class t extends ln{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new et;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,o,i,s,a){super(a,s,r),this._ngModelWarningConfig=o,this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){if(this._isControlChanged(e)){let n=e.form.previousValue;n&&(_u(n,this,!1),this.removeParseErrorsValidator(n)),this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,xu(this.form,this,this.callSetDisabledState)),this.form.updateValueAndValidity({emitEvent:!1})}pb(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&_u(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return Object.hasOwn(e,"form")}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}static \u0275fac=function(n){return new(n||t)(U(pt,10),U(Gr,10),U(Tn,10),U(G1,8),U(Qi,8),U(St,8),U(Oe,8))};static \u0275dir=oe({type:t,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[Se([XF,fb]),K,zt,Ri(null)]})},eL={provide:it,useExisting:be(()=>ku)},ku=class t extends Mu{name=null;constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_checkParentType(){W1(this._parent)}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Gr,10))};static \u0275dir=oe({type:t,selectors:[["","formGroupName",""]],inputs:{name:[0,"formGroupName","name"]},standalone:!1,features:[Se([eL]),K]})},tL={provide:it,useExisting:be(()=>Nu)},Nu=class t extends it{_parent;name=null;constructor(e,n,r){super(),this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}ngOnInit(){W1(this._parent),this.formDirective.addFormArray(this)}ngOnDestroy(){this.formDirective?.removeFormArray(this)}get control(){return this.formDirective.getFormArray(this)}get formDirective(){return this._parent?this._parent.formDirective:null}get path(){return Fu(this.name==null?this.name:this.name.toString(),this._parent)}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Gr,10))};static \u0275dir=oe({type:t,selectors:[["","formArrayName",""]],inputs:{name:[0,"formArrayName","name"]},standalone:!1,features:[Se([tL]),K]})};function W1(t){return!(t instanceof ku)&&!(t instanceof rl)&&!(t instanceof Nu)}var nL={provide:ln,useExisting:be(()=>rb)},rb=class t extends ln{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new et;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,r,o,i,s,a){super(a,s,o),this._ngModelWarningConfig=i,this._parent=e,this._setValidators(n),this._setAsyncValidators(r)}_setupWithForm(e,n){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,xu(e,this,n))}ngOnChanges(e){this._added||this._setUpControl(),pb(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return Fu(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){if(this.isCustomControlBased){if(!this.control){let n=this.formDirective?.getControl(this);if(!n)return;this.control=n}super.ngControlUpdate(e)}}static \u0275fac=function(n){return new(n||t)(U(it,13),U(pt,10),U(Gr,10),U(Tn,10),U(G1,8),U(St,8),U(Oe,8))};static \u0275dir=oe({type:t,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[Se([nL,fb]),K,zt,Ri(null)]})};var rL={provide:Tn,useExisting:be(()=>Ki),multi:!0};function q1(t,e){return t==null?`${e}`:(e&&typeof e=="object"&&(e="Object"),`${t}: ${e}`.slice(0,50))}function oL(t){return t.split(":")[0]}var Ki=class t extends ir{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;appRefInjector=D(Mt).injector;destroyRef=D(Ee);cdr=D(In);_queuedWrite=!1;_writeValueAfterRender(){this._queuedWrite||this.appRefInjector.destroyed||(this._queuedWrite=!0,Ca({write:()=>{this.destroyRef.destroyed||(this._queuedWrite=!1,this.writeValue(this.value))}},{injector:this.appRefInjector}))}writeValue(e){this.cdr.markForCheck(),this.value=e;let n=this._getOptionId(e),r=q1(n,e);this.setProperty("value",r)}registerOnChange(e){this.onChange=n=>{this.value=this._getOptionValue(n),e(this.value)}}_registerOption(){return(this._idCounter++).toString()}_getOptionId(e){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n),e))return n;return null}_getOptionValue(e){let n=oL(e);return this._optionMap.has(n)?this._optionMap.get(n):e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["select","formControlName","",3,"multiple","",3,"ngNoCva",""],["select","formControl","",3,"multiple","",3,"ngNoCva",""],["select","ngModel","",3,"multiple","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("change",function(i){return r.onChange(i.target.value)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Se([rL]),K]})},Tu=class t{_element;_renderer;_select;id;constructor(e,n,r){this._element=e,this._renderer=n,this._select=r,this._select&&(this.id=this._select._registerOption())}set ngValue(e){this._select!=null&&(this._select._optionMap.set(this.id,e),this._setElementValue(q1(this.id,e)),this._select._writeValueAfterRender())}set value(e){this._setElementValue(e),this._select?._writeValueAfterRender()}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}ngOnDestroy(){this._select?._optionMap.delete(this.id),this._select?._writeValueAfterRender()}static \u0275fac=function(n){return new(n||t)(U(ct),U(St),U(Ki,9))};static \u0275dir=oe({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})},m1=Symbol("negativeZero"),iL={provide:Tn,useExisting:be(()=>Au),multi:!0};function v1(t,e){return t==null?`${e}`:(typeof e=="string"&&(e=`'${e}'`),e&&typeof e=="object"&&(e="Object"),`${t}: ${e}`.slice(0,50))}function sL(t){return t.split(":")[0]}var Au=class t extends ir{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;writeValue(e){this.value=e;let n;if(Array.isArray(e)){let r=this._getOptionIds(e);n=(o,i)=>{o._setSelected(r.has(i))}}else n=r=>{r._setSelected(!1)};this._optionMap.forEach(n)}registerOnChange(e){this.onChange=n=>{let r=[],o=n.selectedOptions;if(o!==void 0){let i=o;for(let s=0;s<i.length;s++){let a=i[s],l=this._getOptionValue(a.value);r.push(l)}}else{let i=n.options;for(let s=0;s<i.length;s++){let a=i[s];if(a.selected){let l=this._getOptionValue(a.value);r.push(l)}}}this.value=r,e(r)}}_registerOption(e){let n=(this._idCounter++).toString();return this._optionMap.set(n,e),n}_getOptionIds(e){if(this._compareWith!==Object.is||e.length<2)return new Set(e.map(o=>this._getOptionId(o)).filter(o=>o!==null));let n=new Set;e.forEach(o=>n.add(o===0&&Object.is(o,-0)?m1:o));let r=new Set;for(let[o,i]of this._optionMap){if(n.size===0)break;let s=i._value,a=s===0&&Object.is(s,-0)?m1:s;n.delete(a)&&r.add(o)}return r}_getOptionId(e){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n)._value,e))return n;return null}_getOptionValue(e){let n=sL(e);return this._optionMap.has(n)?this._optionMap.get(n)._value:e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275dir=oe({type:t,selectors:[["select","multiple","","formControlName","",3,"ngNoCva",""],["select","multiple","","formControl","",3,"ngNoCva",""],["select","multiple","","ngModel","",3,"ngNoCva",""]],hostBindings:function(n,r){n&1&&k("change",function(i){return r.onChange(i.target)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Se([iL]),K]})},Ou=class t{_element;_renderer;_select;id;_value;constructor(e,n,r){this._element=e,this._renderer=n,this._select=r,this._select&&(this.id=this._select._registerOption(this))}set ngValue(e){this._select!=null&&(this._value=e,this._setElementValue(v1(this.id,e)),this._select.writeValue(this._select.value))}set value(e){this._select?(this._value=e,this._setElementValue(v1(this.id,e)),this._select.writeValue(this._select.value)):this._setElementValue(e)}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}_setSelected(e){this._renderer.setProperty(this._element.nativeElement,"selected",e)}ngOnDestroy(){this._select&&(this._select._optionMap.delete(this.id),this._select.writeValue(this._select.value))}static \u0275fac=function(n){return new(n||t)(U(ct),U(St),U(Au,9))};static \u0275dir=oe({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})};var ob=class t{static \u0275fac=function(n){return new(n||t)};static \u0275mod=Sn({type:t});static \u0275inj=Ht({})};function b1(t){return!!t&&(t.asyncValidators!==void 0||t.validators!==void 0||t.updateOn!==void 0)}var ib=class t{useNonNullable=!1;get nonNullable(){let e=new t;return e.useNonNullable=!0,e}group(e,n=null){let r=this._reduceControls(e),o={};return b1(n)?o=n:n!==null&&(o.validators=n.validator,o.asyncValidators=n.asyncValidator),new Yi(r,o)}record(e,n=null){let r=this._reduceControls(e);return new qv(r,n)}control(e,n,r){let o={};return this.useNonNullable?(b1(n)?o=n:(o.validators=n,o.asyncValidators=r),new nl(e,{...o,nonNullable:!0})):new nl(e,n,r)}array(e,n,r){let o=e.map(i=>this._createControl(i));return new eb(o,n,r)}_reduceControls(e){let n={};return Object.keys(e).forEach(r=>{n[r]=this._createControl(e[r])}),n}_createControl(e){if(e instanceof nl)return e;if(e instanceof qi)return e;if(Array.isArray(e)){let n=e[0],r=e.length>1?e[1]:null,o=e.length>2?e[2]:null;return this.control(n,r,o)}else return this.control(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})};var y1=class t extends ib{group(e,n=null){return super.group(e,n)}control(e,n,r){return super.control(e,n,r)}array(e,n,r){return super.array(e,n,r)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=Ne({token:t,factory:t.\u0275fac})},Nn=class t{static withConfig(e){return{ngModule:t,providers:[{provide:Qi,useValue:e.callSetDisabledState??Ru}]}}static \u0275fac=function(n){return new(n||t)};static \u0275mod=Sn({type:t});static \u0275inj=Ht({imports:[ob]})};var Y1="vex.rolodex.pinnedIds.v1",Z1="vex.rolodex.pinnedNodes.v1",K1="vex.rolodex.theme.v1",Q1="vex.rolodex.uiSize.v1",J1="vex.rolodex.animations.v1",X1="vex.rolodex.hudStyle.v1",eM="vex.rolodex.bottomCascade.v1",jo=3,Ji=[460,480,560,620],Ye=class t{pinnedIds=O(this.loadInitialPins());pinnedCardsMap=O(this.loadInitialPinnedNodes());shakingPinId=O(null);toasts=O([]);liveAnnouncement=O("");clockNow=O(new Date);themePreference=O(this.loadInitialThemePreference());theme=O(this.resolveTheme(this.themePreference()));animationsEnabled=O(this.loadInitialAnimations());uiSize=O(this.loadInitialUISize());hudStyle=O(this.loadInitialHUDStyle());bottomCascadeDirection=O(this.loadInitialBottomCascade());anchorMode=O("top");stayAwake=O(!1);destroyRef=D(Ee);nextToastId=1;shakeTimer=null;constructor(){if(this.applyThemeAttr(this.theme()),this.applyMotionAttr(this.animationsEnabled()),typeof window<"u"){let e=setInterval(()=>{this.clockNow.set(new Date)},3e4),n=window.matchMedia?.("(prefers-color-scheme: dark)"),r=o=>{if(this.themePreference()==="system"){let i=o.matches?"dark":"light";this.theme.set(i),this.applyThemeAttr(i)}};n?.addEventListener?.("change",r),this.destroyRef.onDestroy(()=>{clearInterval(e),this.shakeTimer&&clearTimeout(this.shakeTimer),n?.removeEventListener?.("change",r)})}}hydrateFromPrefs(e){(e.hudStyle==="classic"||e.hudStyle==="floating-deck")&&this.setHUDStyle(e.hudStyle),(e.bottomCascadeDirection==="up"||e.bottomCascadeDirection==="down")&&this.setBottomCascadeDirection(e.bottomCascadeDirection),e.uiSize&&Ji.includes(e.uiSize)&&this.setUISize(e.uiSize),(e.theme==="light"||e.theme==="dark"||e.theme==="system")&&this.setThemePreference(e.theme),typeof e.animationsEnabled=="boolean"&&this.setAnimationsEnabled(e.animationsEnabled),typeof e.stayAwake=="boolean"&&this.stayAwake.set(e.stayAwake)}setHUDStyle(e){let n=e==="floating-deck"?"floating-deck":"classic";this.hudStyle.set(n);try{localStorage.setItem(X1,n)}catch{}}setBottomCascadeDirection(e){let n=e==="down"?"down":"up";this.bottomCascadeDirection.set(n);try{localStorage.setItem(eM,n)}catch{}}setAnchorMode(e){let n=(e??"").toLowerCase().trim();n==="bottom"||n==="up"?this.anchorMode.set("bottom"):n==="center"?this.anchorMode.set("center"):this.anchorMode.set("top")}setThemePreference(e){this.themePreference.set(e);let n=this.resolveTheme(e);this.theme.set(n),this.applyThemeAttr(n);try{localStorage.setItem(K1,e)}catch{}}toggleTheme(){let e=this.theme()==="light"?"dark":"light";this.setThemePreference(e)}setAnimationsEnabled(e){this.animationsEnabled.set(e),this.applyMotionAttr(e);try{localStorage.setItem(J1,e?"on":"off")}catch{}}setUISize(e){let n=Ji.includes(e)?e:480;this.uiSize.set(n);try{localStorage.setItem(Q1,String(n))}catch{}}setStayAwake(e){this.stayAwake.set(e)}isMotionReduced(){return!!(!this.animationsEnabled()||typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)}isPinned(e){return this.pinnedIds().includes(e)}togglePin(e){let n=typeof e=="string"?e:e.id,r=typeof e=="string"?null:e,o=this.pinnedIds();if(o.includes(n)){let s=o.filter(a=>a!==n);return this.pinnedIds.set(s),this.savePins(s),this.pinnedCardsMap.update(a=>{if(!(n in a))return a;let l={...a};return delete l[n],this.savePinnedNodes(l),l}),this.showToast("Card unpinned","info"),!1}if(o.length>=jo)return this.triggerPinShake(n),this.showToast(`Pin limit reached (max ${jo} cards). Unpin one first.`,"warn"),!1;let i=[...o,n];return this.pinnedIds.set(i),this.savePins(i),r&&this.pinnedCardsMap.update(s=>{let a={...s,[n]:r};return this.savePinnedNodes(a),a}),this.showToast(`Pinned to top (${i.length}/${jo})`,"info"),!0}syncPinnedCards(e){let n=new Set(this.pinnedIds());if(n.size===0||e.length===0)return;let r=!1,o={...this.pinnedCardsMap()};for(let i of e)n.has(i.id)&&(o[i.id]=i,r=!0);r&&(this.pinnedCardsMap.set(o),this.savePinnedNodes(o))}async copyText(e,n){let r=(n??"").trim();if(r)try{if(typeof navigator<"u"&&navigator.clipboard?.writeText)await navigator.clipboard.writeText(r);else{let i=document.createElement("textarea");i.value=r,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}let o=r.length>64?`${r.slice(0,61)}\u2026`:r;this.showToast(`Copied ${e}: ${o}`,"info")}catch{this.showToast(`Ready to copy ${e}`,"warn")}}openExternalUrl(e){let n=(e??"").trim();n&&typeof window<"u"&&window.open(n,"_blank","noopener,noreferrer")}showToast(e,n="info"){let r=this.nextToastId++;this.toasts.update(o=>[...o.slice(-2),{id:r,text:e,tone:n}]),this.announce(e),setTimeout(()=>{this.dismissToast(r)},3400)}dismissToast(e){this.toasts.update(n=>n.filter(r=>r.id!==e))}isClockChip(e){if(!e||!e.includes("/")||e.includes(" "))return!1;try{return new Intl.DateTimeFormat("en-GB",{timeZone:e}),!0}catch{return!1}}formatClockChip(e){if(!e||!e.includes("/")||e.includes(" "))return e;try{return new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:e}).format(this.clockNow())}catch{return e}}applyThemeAttr(e){typeof document<"u"&&document.documentElement.setAttribute("data-theme",e)}applyMotionAttr(e){typeof document<"u"&&(e?document.documentElement.removeAttribute("data-motion"):document.documentElement.setAttribute("data-motion","off"))}resolveTheme(e){return e==="light"||e==="dark"?e:typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}loadInitialThemePreference(){if(typeof localStorage<"u")try{let e=localStorage.getItem(K1);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}loadInitialAnimations(){if(typeof localStorage<"u")try{if(localStorage.getItem(J1)==="off")return!1}catch{}return!0}loadInitialUISize(){if(typeof localStorage<"u")try{let e=Number(localStorage.getItem(Q1));if(e===460||e===480||e===560||e===620)return e}catch{}return 480}loadInitialHUDStyle(){if(typeof localStorage<"u")try{let e=localStorage.getItem(X1);if(e==="classic"||e==="floating-deck")return e}catch{}return"classic"}loadInitialBottomCascade(){if(typeof localStorage<"u")try{let e=localStorage.getItem(eM);if(e==="up"||e==="down")return e}catch{}return"up"}triggerPinShake(e){this.shakeTimer&&clearTimeout(this.shakeTimer),this.shakingPinId.set(e),this.shakeTimer=setTimeout(()=>{this.shakingPinId.set(null)},420)}announce(e){let n=typeof document<"u"?document:null;if(n&&typeof n.ariaNotify=="function")try{n.ariaNotify(e);return}catch{}this.liveAnnouncement.set(""),setTimeout(()=>this.liveAnnouncement.set(e),16)}loadInitialPins(){if(typeof localStorage>"u")return[];try{let e=localStorage.getItem(Y1);if(!e)return[];let n=JSON.parse(e);if(Array.isArray(n))return n.filter(r=>typeof r=="string").slice(0,jo)}catch{}return[]}savePins(e){try{localStorage.setItem(Y1,JSON.stringify(e))}catch{}}loadInitialPinnedNodes(){if(typeof localStorage>"u")return{};try{let e=localStorage.getItem(Z1);if(!e)return{};let n=JSON.parse(e);if(n&&typeof n=="object"&&!Array.isArray(n)){let r={};for(let[o,i]of Object.entries(n))i&&typeof i=="object"&&"id"in i&&"layout"in i&&(r[o]=i);return r}}catch{}return{}}savePinnedNodes(e){try{localStorage.setItem(Z1,JSON.stringify(e))}catch{}}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})};var st=class t{isDesktop=O(!1);runtimePromise=null;sessionPrefs={onboardingCompleted:!1,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1,launchAtLogin:!1};async getRuntime(){return this.runtimePromise?this.runtimePromise:(this.runtimePromise=(async()=>{try{let n=await import("/wails/runtime.js");if(n?.Call?.ByName)return this.isDesktop.set(!0),n}catch{}return this.isDesktop.set(!1),null})(),this.runtimePromise)}async call(e,...n){let r=await this.getRuntime();return r?.Call?.ByName?await r.Call.ByName(`main.AppService.${e}`,...n):null}async getAppInfo(){return await this.call("GetAppInfo")??{name:"Vex",version:"0.2.0"}}async getUserPrefs(){return await this.call("GetUserPrefs")??{...this.sessionPrefs}}async setUserPrefs(e){this.sessionPrefs={...e},await this.call("SetUserPrefs",e)}async searchRolodex(e,n=10){return await this.call("SearchRolodex",e,n)??[]}async listRecentCards(e=6){return await this.call("ListRecentCards",e)??[]}async recordCardUsed(e){let n=(e??"").trim();n&&await this.call("RecordCardUsed",n)}async clearRecentCards(){await this.call("ClearRecentCards")}async listCollections(){return await this.call("ListCollections")??[]}async getLogInfo(){return this.call("GetLogInfo")}async listModules(){return await this.call("ListModules")??[]}async listStarterModules(){return await this.call("ListStarterModules")??[]}async installStarterModules(e){return await this.call("InstallStarterModules",e)??[]}async setEnabledModules(e){return await this.call("SetEnabledModules",e)??[]}async deleteModule(e){return await this.call("DeleteModule",e)??[]}async importModuleJSON(e){return this.call("ImportModuleJSON",e)}async exportModuleJSON(e){return await this.call("ExportModuleJSON",e)??"{}"}async listPatternRules(){return await this.call("ListPatternRules")??[]}async upsertPatternRule(e){return await this.call("UpsertPatternRule",e)??[]}async deletePatternRule(e){return await this.call("DeletePatternRule",e)??[]}async fetchPatternLiveHTTP(e,n){return this.call("FetchPatternLiveHTTP",e,n)}async probeCLIAuth(){return await this.call("ProbeCLIAuth")??[]}async getConfiguredMCPServers(){return await this.call("GetConfiguredMCPServers")??[]}async listMCPServers(){return await this.call("ListMCPServers")??[]}async connectMCPServer(e){return this.call("ConnectMCPServer",e)}async disconnectMCPServer(e){await this.call("DisconnectMCPServer",e)}async testMCPServer(e){return this.call("TestMCPServer",e)}async testPatternRule(e,n){let r=await this.call("TestPatternRule",e,n);if(r!==null)return r;let o=n;for(let c of e.normalize??[])switch(c.toLowerCase()){case"trim":o=o.trim();break;case"uppercase":case"upper":o=o.toUpperCase();break;case"lowercase":case"lower":o=o.toLowerCase();break;case"strip-spaces":o=o.replace(/\s+/g,"");break;case"strip-dashes":o=o.replace(/-/g,"");break}let s=new RegExp(e.regex.replace(/\(\?P<([^>]+)>/g,"(?<$1>"),e.caseInsensitive?"i":"").exec(o);if(!s)return null;let a=c=>c.replace(/\{\{\s*([^}]+?)\s*\}\}/g,(d,u)=>{if(u==="match"||u==="0")return s[0];if(u.startsWith("lookup.")){let f=u.slice(7),h=s.groups?.[f]??"";return e.lookups?.[f]?.[h]??h}return s.groups?.[u]??""}),l=(e.segments??[]).map(c=>({value:a(c.value),role:a(c.role),meaning:a(c.meaning),tone:c.tone}));return{id:`preview-${e.id}`,layout:e.layout??"segments",icon:e.icon??"\u{1F9E9}",title:a(e.titleTemplate),chips:(e.chips??[{label:e.id,tone:"blue"}]).map(c=>({...c,label:a(c.label)})),data:{segments:l,explanation:e.explanationTemplate?a(e.explanationTemplate):""},defaultExpanded:!0,pinnable:!1}}async getStayAwake(){return await this.call("GetStayAwake")??!!this.sessionPrefs.stayAwake}async setStayAwake(e){this.sessionPrefs={...this.sessionPrefs,stayAwake:e},await this.call("SetStayAwake",e)}async getLaunchAtLogin(){return await this.call("GetLaunchAtLogin")??!!this.sessionPrefs.launchAtLogin}async setLaunchAtLogin(e){return this.sessionPrefs={...this.sessionPrefs,launchAtLogin:e},await this.call("SetLaunchAtLogin",e)??e}async getAnchorMode(){let e=await this.call("GetAnchorMode");return e==="bottom"||e==="up"?"bottom":e==="center"?"center":"top"}async openStudio(e="preferences"){await this.call("OpenStudio",e)}async upsertCard(e){return this.call("UpsertCard",e)}onEvent(e,n){let r=!1,o=null,i=a=>{if(a&&typeof a=="object"&&"data"in a){let l=a.data;return Array.isArray(l)&&l.length===1?l[0]:l}return a},s=(typeof window<"u"?window.wails:void 0)?.Events?.On;if(typeof s=="function"){let a=s(e,l=>{r||n(i(l))});return typeof a=="function"&&(o=a),()=>{r=!0,o?.()}}return this.getRuntime().then(a=>{if(r||!a?.Events?.On)return;let l=a.Events.On(e,c=>{r||n(i(c))});typeof l=="function"&&(o=l)}),()=>{r=!0,o?.()}}async hideWindow(){await this.call("HideWindow")}async resizeWindow(e,n){await this.call("ResizeWindow",Math.ceil(e),Math.ceil(n))}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})};var aL=1400,Ze=class t{node=an.required();depth=an(0);copyValue=Hr();state=D(Ye);bridge=D(st);destroyRef=D(Ee);copiedKey=O(null);copyTimer=null;constructor(){this.destroyRef.onDestroy(()=>{this.copyTimer!==null&&(clearTimeout(this.copyTimer),this.copyTimer=null)})}isCopied(e){return this.copiedKey()===e}triggerCopy(e,n,r){this.copyValue.emit({label:e,value:n}),this.state.copyText(e,n),this.bridge.recordCardUsed(this.node().id);let o=r??e;this.copyTimer!==null&&clearTimeout(this.copyTimer),this.copiedKey.set(o),this.copyTimer=setTimeout(()=>{this.copyTimer=null,this.copiedKey()===o&&this.copiedKey.set(null)},aL)}openExternal(e){this.state.openExternalUrl(e),this.bridge.recordCardUsed(this.node().id)}static \u0275fac=function(n){return new(n||t)};static \u0275dir=oe({type:t,inputs:{node:[1,"node"],depth:[1,"depth"]},outputs:{copyValue:"copyValue"}})};var lL=(t,e)=>e.primary+t,cL=(t,e)=>e.label+e.value+t;function dL(t,e){if(t&1&&Ct(0,"span",10),t&2){let n=b();T("data-dot",n.dot)}}function uL(t,e){if(t&1&&(x(0,"span",5),M(1,dL,1,1,"span",10),g(2),_()),t&2){let n=e;T("data-tone",n.tone||"neutral"),p(),I(n.dot?1:-1),p(),z(" ",n.label," ")}}function pL(t,e){if(t&1&&(x(0,"div",7),g(1),_()),t&2){let n=b().$implicit;p(),L(n.subtitle)}}function fL(t,e){if(t&1&&Ct(0,"span",10),t&2){let n=b().$implicit;T("data-dot",n.dot)}}function hL(t,e){t&1&&(x(0,"span",12),g(1,"\u2197"),_())}function gL(t,e){if(t&1){let n=j();rr(0),x(1,"button",11),ae("click",function(){let o=E(n).$implicit,i=jr(0),s=b().$implicit,a=b();return S(a.runRowAction(s,o,i))}),M(2,fL,1,1,"span",10),x(3,"span"),g(4),_(),M(5,hL,2,0,"span",12),_()}if(t&2){let n=e.$implicit,r=e.$index,o=b(),i=o.$implicit,s=o.$index,a=b(),l=Vr(a.actionFeedbackKey(s,r)),c=n.type==="copy"&&a.isCopied(l);p(),P("has-dot",!!n.dot)("is-copied",c),T("data-tone",n.tone||"neutral")("aria-label",a.actionAriaLabel(i,n))("title",n.value),p(),I(n.dot&&!c?2:-1),p(2),L(c?"Copied \u2713":n.label),p(),I(n.type==="open_url"&&!n.label.includes("\u2197")?5:-1)}}function mL(t,e){if(t&1&&(x(0,"div",1)(1,"div",3)(2,"div",4),M(3,uL,3,3,"span",5),x(4,"span",6),g(5),_()(),M(6,pL,2,1,"div",7),_(),x(7,"div",8),q(8,gL,6,11,"button",9,cL),_()()),t&2){let n,r=e.$implicit;p(3),I((n=r.badge)?3:-1,n),p(),P("font-mono",r.mono)("tabular-nums",r.mono),p(),L(r.primary),p(),I(r.subtitle?6:-1),p(2),Y(r.actions)}}function vL(t,e){t&1&&(x(0,"p",2),g(1,"No action rows configured."),_())}var ju=class t extends Ze{rows=F(()=>{let e=this.node().data?.rows;return Array.isArray(e)?e:[]});actionFeedbackKey(e,n){return`act-${e}-${n}`}runRowAction(e,n,r){if(n.type==="open_url"){this.openExternal(n.value);return}let o=e.badge?.label?`${e.badge.label} ${n.label}`:n.label;this.triggerCopy(o,n.value,r)}actionAriaLabel(e,n){return`${n.type==="open_url"?"Open":"Copy"} ${e.primary} (${n.label})`}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-action-list-card"]],features:[K],decls:4,vars:1,consts:[["role","list",1,"action-list"],["role","listitem",1,"action-row"],[1,"empty-note"],[1,"row-identity"],[1,"row-headline"],[1,"row-badge"],[1,"row-primary"],[1,"row-subtitle"],[1,"row-actions"],["type","button",1,"row-action-btn",3,"has-dot","is-copied"],["aria-hidden","true",1,"stoplight-dot"],["type","button",1,"row-action-btn",3,"click"],["aria-hidden","true",1,"open-glyph"]],template:function(n,r){n&1&&(x(0,"div",0),q(1,mL,10,7,"div",1,lL),M(3,vL,2,0,"p",2),_()),n&2&&(p(),Y(r.rows()),p(2),I(r.rows().length===0?3:-1))},styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
        container-type: inline-size;
      }
      .action-list[_ngcontent-%COMP%] {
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
        background: var(--%NS%card-inner-surface);
        transition: background-color 0.14s ease, border-color 0.14s ease;
      }
      .action-row[_ngcontent-%COMP%]:hover {
        background: var(--%NS%card-inner-hover-bg);
        border-color: var(--%NS%floating-pill-border);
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
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          color 0.14s ease,
          box-shadow 0.14s ease;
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
      .row-action-btn[data-tone='green'][_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%dot-green);
        box-shadow: 0 0 0 1px var(--%NS%chip-green-border), 0 1px 4px rgba(16, 185, 129, 0.16);
      }
      .row-action-btn[data-tone='amber'][_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%dot-amber);
        box-shadow: 0 0 0 1px var(--%NS%chip-amber-border), 0 1px 4px rgba(245, 158, 11, 0.16);
      }
      .row-action-btn[data-tone='red'][_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%dot-red);
        box-shadow: 0 0 0 1px var(--%NS%chip-red-border), 0 1px 4px rgba(244, 63, 94, 0.16);
      }
      .row-action-btn[data-tone='blue'][_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%accent);
        box-shadow: 0 0 0 1px var(--%NS%chip-blue-border), 0 1px 4px rgba(59, 130, 246, 0.18);
      }
      .row-action-btn.is-copied[_ngcontent-%COMP%], 
   .row-action-btn[data-tone].is-copied[_ngcontent-%COMP%], 
   .row-action-btn[data-tone].is-copied[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
        box-shadow: none;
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
      }
      @container (max-width: 359px) {
        .action-row[_ngcontent-%COMP%] {
          flex-direction: column;
          align-items: stretch;
        }
        .row-identity[_ngcontent-%COMP%] {
          flex: none;
          min-width: 0;
        }
        .row-actions[_ngcontent-%COMP%] {
          margin-inline-start: 0;
          justify-content: flex-start;
        }
      }`]})};var bL=(t,e)=>e.label+e.value+t;function yL(t,e){t&1&&(x(0,"span",11),g(1,"\u2713"),_())}function CL(t,e){if(t&1){let n=j();rr(0),x(1,"button",8),ae("click",function(){let o=E(n).$implicit,i=jr(0),s=b(2);return S(s.triggerCopy(o.label,o.value,i))}),x(2,"span",9),g(3),_(),x(4,"span",10),g(5),_(),M(6,yL,2,0,"span",11),_()}if(t&2){let n=e.$implicit,r=e.$index,o=b(2),i=Vr(o.equivFeedbackKey(r)),s=o.isCopied(i);p(),P("is-copied",s),T("aria-label","Copy "+n.label+" "+n.value),p(2),L(n.label),p(2),L(n.value),p(),I(s?6:-1)}}function xL(t,e){if(t&1&&(x(0,"div",6),q(1,CL,7,7,"button",7,bL),_()),t&2){let n=b();p(),Y(n.equivalents())}}var Bu=class t extends Ze{inputText=F(()=>this.node().data?.input||this.node().title);outputText=F(()=>this.node().data?.output||"");equivalents=F(()=>{let e=this.node().data?.equivalents;return Array.isArray(e)?e:[]});equivFeedbackKey(e){return`equiv-${e}`}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-convert-card"]],features:[K],decls:11,vars:7,consts:[[1,"conv-wrap"],[1,"conv-strip"],[1,"conv-input","font-mono","tabular-nums"],["aria-hidden","true",1,"conv-arrow"],[1,"conv-output","font-mono","tabular-nums"],["type","button",1,"copy-btn",3,"click"],[1,"equiv-row"],["type","button",1,"equiv-chip",3,"is-copied"],["type","button",1,"equiv-chip",3,"click"],[1,"eq-label"],[1,"eq-val","font-mono","tabular-nums"],["aria-hidden","true",1,"eq-copied"]],template:function(n,r){n&1&&(x(0,"div",0)(1,"div",1)(2,"span",2),g(3),_(),x(4,"span",3),g(5,"\u21C4"),_(),x(6,"span",4),g(7),_(),x(8,"button",5),ae("click",function(){return r.triggerCopy("Converted Value",r.outputText(),"converted")}),g(9),_()(),M(10,xL,3,0,"div",6),_()),n&2&&(p(3),L(r.inputText()),p(4),L(r.outputText()),p(),P("is-copied",r.isCopied("converted")),T("aria-label","Copy "+r.outputText()),p(),z(" ",r.isCopied("converted")?"Copied \u2713":"Copy"," "),p(),I(r.equivalents().length>0?10:-1))},styles:[`[_nghost-%COMP%] {
        display: block;
        width: 100%;
        container-type: inline-size;
      }
      .conv-wrap[_ngcontent-%COMP%] {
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
        min-width: 0;
        overflow-wrap: anywhere;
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
        background: var(--%NS%card-inner-surface);
        color: var(--%NS%text-primary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
        white-space: nowrap;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          color 0.14s ease;
      }
      .copy-btn[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-blue-border);
        background: var(--%NS%card-inner-hover-bg);
        color: var(--%NS%chip-blue-text);
      }
      .copy-btn.is-copied[_ngcontent-%COMP%], 
   .copy-btn.is-copied[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-green-border);
        background: var(--%NS%chip-green-bg);
        color: var(--%NS%chip-green-text);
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
        background: var(--%NS%card-inner-surface);
        font-size: 11.5px;
        cursor: pointer;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          color 0.14s ease;
      }
      .equiv-chip[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
      }
      .equiv-chip.is-copied[_ngcontent-%COMP%], 
   .equiv-chip.is-copied[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-green-border);
        background: var(--%NS%chip-green-bg);
        color: var(--%NS%chip-green-text);
      }
      .eq-label[_ngcontent-%COMP%] {
        color: var(--%NS%text-muted);
      }
      .eq-val[_ngcontent-%COMP%] {
        font-weight: 600;
        color: var(--%NS%text-primary);
      }
      .equiv-chip.is-copied[_ngcontent-%COMP%]   .eq-label[_ngcontent-%COMP%], 
   .equiv-chip.is-copied[_ngcontent-%COMP%]   .eq-val[_ngcontent-%COMP%] {
        color: var(--%NS%chip-green-text);
      }
      .eq-copied[_ngcontent-%COMP%] {
        font-weight: 700;
        color: var(--%NS%chip-green-text);
      }
      @container (max-width: 340px) {
        .conv-strip[_ngcontent-%COMP%] {
          flex-wrap: wrap;
          align-items: center;
          gap: 6px 8px;
        }
        .conv-output[_ngcontent-%COMP%] {
          flex: 1 1 120px;
        }
        .copy-btn[_ngcontent-%COMP%] {
          margin-inline-start: auto;
        }
      }`]})};var _L=["viewTab"],tM=(t,e)=>e.label+t,wL=(t,e)=>e.id;function DL(t,e){if(t&1&&(x(0,"p",2),g(1),_()),t&2){let n=b();p(),L(n.summary())}}function EL(t,e){if(t&1){let n=j();x(0,"button",7,0),ae("click",function(){let o=E(n).$index,i=b(2);return S(i.activeViewIndex.set(o))})("keydown",function(o){let i=E(n).$index,s=b(2);return S(s.onTabKeydown(o,i))}),g(2),_()}if(t&2){let n=e.$implicit,r=e.$index,o=b(2);P("active",o.clampedViewIndex()===r),T("id",o.tabId(r))("aria-selected",o.clampedViewIndex()===r)("aria-controls",o.panelId())("tabindex",o.clampedViewIndex()===r?0:-1),p(2),z(" ",n.label," ")}}function SL(t,e){if(t&1&&(x(0,"div",3),q(1,EL,3,7,"button",6,tM),_()),t&2){let n=b();p(),Y(n.views())}}function ML(t,e){if(t&1){let n=j();x(0,"button",14),ae("click",function(){E(n);let o=b(),i=o.$implicit,s=o.$index,a=b(2);return S(a.triggerCopy(i.label,i.value,a.factCopyKey(i,s)))}),g(1),_()}if(t&2){let n=b(),r=n.$implicit,o=n.$index,i=b(2);P("is-copied",i.isCopied(i.factCopyKey(r,o))),T("aria-label","Copy "+r.label),p(),z(" ",i.isCopied(i.factCopyKey(r,o))?"Copied \u2713":"Copy"," ")}}function IL(t,e){if(t&1&&(x(0,"div",9)(1,"div",10)(2,"dt",11),g(3),_(),M(4,ML,2,4,"button",12),_(),x(5,"dd",13),g(6),_()()),t&2){let n=e.$implicit,r=b(2);P("is-wide",r.isWideFact(n)),p(3),L(n.label),p(),I(n.copyable===!0?4:-1),p(),P("font-mono",n.mono)("tabular-nums",n.mono),p(),z(" ",n.value," ")}}function kL(t,e){if(t&1&&(x(0,"dl",4),q(1,IL,7,9,"div",8,tM),_()),t&2){let n=b();T("id",n.views().length>1?n.panelId():null)("role",n.views().length>1?"tabpanel":null)("aria-labelledby",n.views().length>1?n.tabId(n.clampedViewIndex()):null),p(),Y(n.activeFacts())}}function NL(t,e){t&1&&(x(0,"span",17),g(1,"\u2197"),_())}function TL(t,e){if(t&1){let n=j();x(0,"button",16),ae("click",function(){let o=E(n).$implicit,i=b(2);return S(i.runCardAction(o))}),g(1),M(2,NL,2,0,"span",17),_()}if(t&2){let n=e.$implicit;p(),z(" ",n.label),p(),I(n.type==="open_url"||n.type==="open_pwa"?2:-1)}}function AL(t,e){if(t&1&&(x(0,"div",5),q(1,TL,3,2,"button",15,wL),_()),t&2){let n=b();p(),Y(n.actions())}}var OL=0,ol=class t extends Ze{uid=OL++;viewTabs=Xd("viewTab");activeViewIndex=Br(()=>(this.node(),0));summary=F(()=>(this.node().data?.summary??"").trim());views=F(()=>{let e=this.node().data?.views;return Array.isArray(e)?e:[]});clampedViewIndex=F(()=>{let e=this.views();return e.length===0?0:Math.min(e.length-1,Math.max(0,this.activeViewIndex()))});activeFacts=F(()=>{let e=this.views();if(e.length>0){let r=this.clampedViewIndex();return Array.isArray(e[r]?.facts)?e[r].facts:[]}let n=this.node().data?.facts;return Array.isArray(n)?n:[]});actions=F(()=>this.node().actions??[]);panelId=F(()=>`facts-${this.uid}-panel`);tabId(e){return`facts-${this.uid}-tab-${e}`}isWideFact(e){let n=e.value??"";return n.length>36||n.includes(`
`)}factCopyKey(e,n){return`fact-${this.clampedViewIndex()}-${n}-${e.label}`}onTabKeydown(e,n){let r=this.views().length;if(r<=1)return;let o=null;switch(e.key){case"ArrowRight":o=(n+1)%r;break;case"ArrowLeft":o=(n-1+r)%r;break;case"Home":o=0;break;case"End":o=r-1;break;default:return}e.preventDefault(),this.activeViewIndex.set(o),this.viewTabs().at(o)?.nativeElement.focus()}runCardAction(e){if(e.type==="open_url"||e.type==="open_pwa"){this.openExternal(e.target);return}this.triggerCopy(e.label,e.target)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-facts-card"]],viewQuery:function(n,r){n&1&&on(r.viewTabs,_L,5),n&2&&Mn()},features:[K],decls:5,vars:4,consts:[["viewTab",""],[1,"facts-wrap"],[1,"facts-summary"],["role","tablist","aria-label","Fact views",1,"views-bar"],[1,"facts-grid"],[1,"facts-actions"],["type","button","role","tab",1,"view-pill",3,"active"],["type","button","role","tab",1,"view-pill",3,"click","keydown"],[1,"fact-tile",3,"is-wide"],[1,"fact-tile"],[1,"fact-head"],[1,"fact-label"],["type","button",1,"fact-copy-btn",3,"is-copied"],[1,"fact-value"],["type","button",1,"fact-copy-btn",3,"click"],["type","button",1,"card-action-btn"],["type","button",1,"card-action-btn",3,"click"],["aria-hidden","true"]],template:function(n,r){n&1&&(x(0,"div",1),M(1,DL,2,1,"p",2),M(2,SL,3,0,"div",3),M(3,kL,3,3,"dl",4),M(4,AL,3,0,"div",5),_()),n&2&&(p(),I(r.summary()?1:-1),p(),I(r.views().length>1?2:-1),p(),I(r.activeFacts().length>0?3:-1),p(),I(r.actions().length>0?4:-1))},styles:[`.facts-wrap[_ngcontent-%COMP%] {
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
        flex-wrap: wrap;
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
      .view-pill[_ngcontent-%COMP%]:not(.active):hover {
        color: var(--%NS%text-primary);
        background: var(--%NS%card-inner-hover-bg);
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
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 6px;
      }
      @container (max-width: 320px) {
        .facts-grid[_ngcontent-%COMP%] {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .fact-tile[_ngcontent-%COMP%] {
        padding: 7px 9px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%card-inner-surface);
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .fact-tile.is-wide[_ngcontent-%COMP%] {
        grid-column: 1 / -1;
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
        padding: 1px 7px;
        border-radius: 999px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%bg-subtle);
        color: var(--%NS%text-secondary);
        font-size: 10.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }
      .fact-copy-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .fact-copy-btn.is-copied[_ngcontent-%COMP%], 
   .fact-copy-btn.is-copied[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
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
        font-variant-numeric: tabular-nums;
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
      }`]})};var Hu=class t extends Ze{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-group-card"]],features:[K],decls:0,vars:0,template:function(n,r){},encapsulation:2})};function PL(t,e){t&1&&(x(0,"span",3),g(1),_()),t&2&&(p(),L(e))}function RL(t,e){if(t&1){let n=j();x(0,"button",1),ae("click",function(){let o=E(n),i=b();return S(i.openExternal(o))}),x(1,"span",2),M(2,PL,2,1,"span",3),x(3,"span",4),g(4),_()(),x(5,"span",5),g(6,"\u2197"),_()()}if(t&2){let n,r=e,o=b();T("aria-label","Open "+o.node().title)("title",r),p(2),I((n=o.hostname())?2:-1,n),p(2),L(r)}}var $u=class t extends Ze{url=F(()=>(this.node().data?.url??"").trim());hostname=F(()=>{let e=this.url();if(!e)return"";try{return new URL(e).hostname.replace(/^www\./,"")}catch{return""}});static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-link-card"]],features:[K],decls:1,vars:1,consts:[["type","button",1,"link-fallback-btn"],["type","button",1,"link-fallback-btn",3,"click"],[1,"link-meta"],[1,"link-host"],[1,"link-url","font-mono"],["aria-hidden","true",1,"link-arrow"]],template:function(n,r){if(n&1&&M(0,RL,7,4,"button",0),n&2){let o;I((o=r.url())?0:-1,o)}},styles:[`.link-fallback-btn[_ngcontent-%COMP%] {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%card-inner-surface);
        color: var(--%NS%text-primary);
        cursor: pointer;
        text-align: start;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          box-shadow 0.14s ease;
      }
      .link-fallback-btn[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-blue-border);
        background: var(--%NS%chip-blue-bg);
      }
      .link-meta[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        flex: 1;
      }
      .link-host[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        padding: 1.5px 6px;
        border-radius: 5px;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%chip-neutral-text);
        font-size: 10.5px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        transition: border-color 0.14s ease, color 0.14s ease;
      }
      .link-fallback-btn[_ngcontent-%COMP%]:hover   .link-host[_ngcontent-%COMP%] {
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .link-url[_ngcontent-%COMP%] {
        font-size: 12px;
        color: var(--%NS%text-secondary);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }
      .link-arrow[_ngcontent-%COMP%] {
        color: var(--%NS%accent);
        font-weight: 700;
        flex-shrink: 0;
        transition: transform 0.16s cubic-bezier(0.22, 1.4, 0.36, 1);
      }
      .link-fallback-btn[_ngcontent-%COMP%]:hover   .link-arrow[_ngcontent-%COMP%] {
        transform: translate(1.5px, -1.5px);
      }
      [data-motion='off'][_nghost-%COMP%]   .link-arrow[_ngcontent-%COMP%], [data-motion='off']   [_nghost-%COMP%]   .link-arrow[_ngcontent-%COMP%] {
        transition: none;
      }
      [data-motion='off'][_nghost-%COMP%]   .link-fallback-btn[_ngcontent-%COMP%]:hover   .link-arrow[_ngcontent-%COMP%], [data-motion='off']   [_nghost-%COMP%]   .link-fallback-btn[_ngcontent-%COMP%]:hover   .link-arrow[_ngcontent-%COMP%] {
        transform: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .link-arrow[_ngcontent-%COMP%] {
          transition: none;
        }
        .link-fallback-btn[_ngcontent-%COMP%]:hover   .link-arrow[_ngcontent-%COMP%] {
          transform: none;
        }
      }`]})};var FL=(t,e)=>e.role+e.value+t;function LL(t,e){t&1&&(x(0,"span",9),g(1,"Copied \u2713"),_())}function VL(t,e){if(t&1){let n=j();x(0,"button",5),ae("click",function(){let o=E(n),i=o.$implicit,s=o.$index,a=b(2);return S(a.triggerCopy(i.role,i.value,a.segCopyKey(i,s)))}),x(1,"span",6),g(2),_(),x(3,"span",7)(4,"span",8),g(5),_(),M(6,LL,2,0,"span",9),_(),x(7,"span",10),g(8),_()()}if(t&2){let n=e.$implicit,r=e.$index,o=b(2);P("is-copied",o.isCopied(o.segCopyKey(n,r))),T("data-tone",n.tone||o.defaultTone(r))("aria-label","Copy "+n.role+" "+n.value),p(2),L(n.value),p(2),P("is-dimmed",o.isCopied(o.segCopyKey(n,r))),p(),L(n.role),p(),I(o.isCopied(o.segCopyKey(n,r))?6:-1),p(2),L(n.meaning)}}function jL(t,e){if(t&1&&(x(0,"div",3),q(1,VL,9,10,"button",4,FL),_()),t&2){let n=b();kt("--%NS%seg-count",n.columnCount()),T("data-count",n.columnCount()),p(),Y(n.segments())}}function BL(t,e){if(t&1&&(x(0,"p",2),g(1),_()),t&2){let n=b();p(),L(n.explanation())}}var Uu=class t extends Ze{segments=F(()=>{let e=this.node().data?.segments;return Array.isArray(e)?e:[]});columnCount=F(()=>{let e=this.segments().length;return e<=2?Math.max(1,e):Math.min(4,e)});explanation=F(()=>(this.node().data?.explanation??this.node().description??"").trim());segCopyKey(e,n){return`seg-${n}-${e.role}-${e.value}`}defaultTone(e){let n=["blue","amber","green"];return n[e%n.length]}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-segments-card"]],features:[K],decls:3,vars:2,consts:[[1,"segments-body"],["role","group","aria-label","Decoded segments",1,"segment-grid",3,"--%NS%seg-count"],[1,"segments-explanation"],["role","group","aria-label","Decoded segments",1,"segment-grid"],["type","button",1,"segment-tile",3,"is-copied"],["type","button",1,"segment-tile",3,"click"],[1,"seg-value","font-mono","tabular-nums"],[1,"seg-role-slot"],[1,"seg-role"],[1,"seg-copied-badge"],[1,"seg-meaning"]],template:function(n,r){n&1&&(x(0,"div",0),M(1,jL,3,3,"div",1),M(2,BL,2,1,"p",2),_()),n&2&&(p(),I(r.segments().length>0?1:-1),p(),I(r.explanation()?2:-1))},styles:[`.segments-body[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .segment-grid[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: repeat(var(--%NS%seg-count, 3), minmax(0, 1fr));
        gap: 8px;
      }
      @container (max-width: 370px) {
        .segment-grid[_ngcontent-%COMP%]:not([data-count='1']) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .segment-tile[_ngcontent-%COMP%] {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 3px;
        padding: 10px 6px;
        border-radius: 10px;
        border: 1px solid var(--%NS%tile-neutral-border);
        background: var(--%NS%tile-neutral-bg);
        cursor: pointer;
        transition: border-color 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease;
        min-width: 0;
      }
      .segment-tile[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%glow-border);
        box-shadow: var(--%NS%shadow-card-hover);
      }
      .segment-tile.is-copied[_ngcontent-%COMP%], 
   .segment-tile.is-copied[_ngcontent-%COMP%]:hover {
        border-color: var(--%NS%chip-green-border);
        box-shadow: 0 0 0 1px var(--%NS%chip-green-border), var(--%NS%shadow-card);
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
      .segment-tile[data-tone='neutral'][_ngcontent-%COMP%] {
        background: var(--%NS%tile-neutral-bg);
        border-color: var(--%NS%tile-neutral-border);
      }
      .segment-tile[data-tone='neutral'][_ngcontent-%COMP%]   .seg-value[_ngcontent-%COMP%] {
        color: var(--%NS%tile-neutral-val);
      }
      .segment-tile[data-tone='neutral'][_ngcontent-%COMP%]   .seg-role[_ngcontent-%COMP%] {
        color: var(--%NS%tile-neutral-role);
      }
      .seg-value[_ngcontent-%COMP%] {
        font-size: 14px;
        font-weight: 700;
        line-height: 1.2;
        word-break: break-all;
        font-variant-numeric: tabular-nums;
      }
      .seg-role-slot[_ngcontent-%COMP%] {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-block-size: 15px;
        max-width: 100%;
      }
      .seg-role[_ngcontent-%COMP%] {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .seg-role.is-dimmed[_ngcontent-%COMP%] {
        opacity: 0;
      }
      .seg-copied-badge[_ngcontent-%COMP%] {
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: 50%;
        transform: translate(-50%, -50%);
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 999px;
        border: 1px solid var(--%NS%chip-green-border);
        background: var(--%NS%chip-green-bg);
        color: var(--%NS%chip-green-text);
        font-size: 9.5px;
        font-weight: 700;
        line-height: 1.25;
        pointer-events: none;
      }
      .seg-meaning[_ngcontent-%COMP%] {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--%NS%text-primary);
        line-height: 1.25;
      }
      .segments-explanation[_ngcontent-%COMP%] {
        margin: 0;
        padding-block-start: 8px;
        border-block-start: 1px solid var(--%NS%border-divider);
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--%NS%text-secondary);
      }`]})};var HL=(t,e)=>e.key;function $L(t,e){if(t&1){let n=j();x(0,"label",10)(1,"span",11),g(2),_(),x(3,"input",12),ae("input",function(o){let i=E(n).$implicit,s=b(2);return S(s.updateVar(i.key,o.target.value))}),_()()}if(t&2){let n=e.$implicit,r=b(2);p(2),L(n.label),p(),Fo("value",r.varValues()[n.key]??"")("placeholder",n.defaultValue||n.key),T("aria-label",n.label)}}function UL(t,e){if(t&1&&(x(0,"div",1),q(1,$L,4,4,"label",10,HL),_()),t&2){let n=b();p(),Y(n.vars())}}function zL(t,e){if(t&1){let n=j();x(0,"button",13),ae("click",function(){E(n);let o=b();return S(o.resetVars())}),g(1," Reset "),_()}}function GL(t,e){if(t&1&&(Bi(0),g(1),Na()),t&2){let n=b().$implicit;p(),L(n.text)}}function WL(t,e){if(t&1&&(x(0,"span",15),g(1),_()),t&2){let n=b().$implicit;P("is-filled",n.kind==="filled")("is-empty",n.kind==="empty"),p(),L(n.text)}}function qL(t,e){if(t&1&&M(0,GL,2,1,"ng-container")(1,WL,2,5,"span",14),t&2){let n=e.$implicit;I(n.kind==="text"?0:1)}}var zu=class t extends Ze{language=F(()=>(this.node().data?.language??"").trim());vars=F(()=>{let e=this.node().data?.vars;return Array.isArray(e)?e:[]});varValues=Br(()=>{let e={};for(let n of this.vars())e[n.key]=n.defaultValue??"";return e});isDirty=F(()=>{let e=this.varValues();return this.vars().some(n=>(e[n.key]??"")!==(n.defaultValue??""))});bodySegments=F(()=>{let e=this.node().data?.body??"",n=this.varValues(),r=[],o=/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g,i=0,s;for(;(s=o.exec(e))!==null;){s.index>i&&r.push({kind:"text",text:e.slice(i,s.index)});let a=s[0],l=s[1],c=n[l];c!==void 0&&c!==""?r.push({kind:"filled",text:c}):r.push({kind:"empty",text:a}),i=s.index+a.length}return i<e.length&&r.push({kind:"text",text:e.slice(i)}),r});renderedBody=F(()=>this.bodySegments().map(e=>e.text).join(""));updateVar(e,n){this.varValues.update(r=>({...r,[e]:n}))}resetVars(){let e={};for(let n of this.vars())e[n.key]=n.defaultValue??"";this.varValues.set(e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-snippet-card"]],features:[K],decls:14,vars:7,consts:[[1,"snippet-wrap"],[1,"vars-grid"],[1,"code-box"],[1,"code-header"],[1,"lang-badge","font-mono"],[1,"code-actions"],["type","button","aria-label","Reset snippet variables to defaults",1,"reset-btn"],["type","button",1,"copy-btn",3,"click"],[1,"code-pre"],[1,"font-mono"],[1,"var-field"],[1,"var-label"],["type","text",1,"var-input","font-mono",3,"input","value","placeholder"],["type","button","aria-label","Reset snippet variables to defaults",1,"reset-btn",3,"click"],[1,"var-token",3,"is-filled","is-empty"],[1,"var-token"]],template:function(n,r){n&1&&(x(0,"div",0),M(1,UL,3,0,"div",1),x(2,"div",2)(3,"div",3)(4,"span",4),g(5),_(),x(6,"div",5),M(7,zL,2,0,"button",6),x(8,"button",7),ae("click",function(){return r.triggerCopy(r.node().title,r.renderedBody(),"snippet")}),g(9),_()()(),x(10,"pre",8)(11,"code",9),q(12,qL,2,1,null,null,tr),_()()()()),n&2&&(p(),I(r.vars().length>0?1:-1),p(4),L(r.language()||"text"),p(2),I(r.isDirty()?7:-1),p(),P("is-copied",r.isCopied("snippet")),T("aria-label","Copy snippet "+r.node().title),p(),z(" ",r.isCopied("snippet")?"Copied \u2713":"Copy"," "),p(3),Y(r.bodySegments()))},styles:[`.snippet-wrap[_ngcontent-%COMP%] {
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
      }
      .var-input[_ngcontent-%COMP%]:focus-visible {
        outline: 2px solid var(--%NS%focus-ring);
        outline-offset: 2px;
      }
      .code-box[_ngcontent-%COMP%] {
        border-radius: 8px;
        border: 1px solid var(--%NS%border-divider);
        background: var(--%NS%card-inner-surface);
        overflow: hidden;
      }
      .code-header[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 5px 8px;
        border-bottom: 1px solid var(--%NS%border-divider);
        background: var(--%NS%card-inner-header-bg);
      }
      .lang-badge[_ngcontent-%COMP%] {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--%NS%text-muted);
      }
      .code-actions[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .reset-btn[_ngcontent-%COMP%], 
   .copy-btn[_ngcontent-%COMP%] {
        min-block-size: 22px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--%NS%border-nested);
        background: var(--%NS%card-inner-surface);
        color: var(--%NS%text-primary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .reset-btn[_ngcontent-%COMP%] {
        color: var(--%NS%text-secondary);
      }
      .reset-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%card-inner-hover-bg);
        border-color: var(--%NS%chip-neutral-border);
        color: var(--%NS%text-primary);
      }
      .copy-btn[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-blue-bg);
        border-color: var(--%NS%chip-blue-border);
        color: var(--%NS%chip-blue-text);
      }
      .copy-btn.is-copied[_ngcontent-%COMP%], 
   .copy-btn.is-copied[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .code-pre[_ngcontent-%COMP%] {
        margin: 0;
        padding: 9px 10px;
        max-block-size: 240px;
        overflow-x: auto;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);
        font-size: 12px;
        line-height: 1.5;
        color: var(--%NS%text-primary);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .var-token[_ngcontent-%COMP%] {
        border-radius: 3px;
        padding: 0 2px;
      }
      .var-token.is-filled[_ngcontent-%COMP%] {
        background: var(--%NS%chip-blue-bg);
        color: var(--%NS%chip-blue-text);
      }
      .var-token.is-empty[_ngcontent-%COMP%] {
        background: var(--%NS%chip-amber-bg);
        color: var(--%NS%chip-amber-text);
      }`]})};var YL=(t,e)=>e.label+t;function ZL(t,e){if(t&1&&(x(0,"span",13),g(1,"\u2713"),_(),x(2,"span",14),g(3),_()),t&2){let n=b().$index;p(3),z("Step ",n+1," completed")}}function KL(t,e){if(t&1&&g(0),t&2){let n=b().$index;z(" ",n+1," ")}}function QL(t,e){t&1&&Ct(0,"span",9)}function JL(t,e){if(t&1&&(x(0,"div",12),g(1),_()),t&2){let n=b().$implicit;p(),L(n.caption)}}function XL(t,e){if(t&1&&(x(0,"li",6)(1,"div",7)(2,"span",8),M(3,ZL,4,1)(4,KL,1,1),_(),M(5,QL,1,0,"span",9),_(),x(6,"div",10)(7,"div",11),g(8),_(),M(9,JL,2,1,"div",12),_()()),t&2){let n=e.$implicit,r=e.$index,o=e.$index,i=e.$count,s=b(2);P("completed",s.isCompleted(r))("active",s.isActive(r)),T("aria-current",s.isActive(r)?"step":null),p(3),I(s.isCompleted(r)?3:4),p(2),I(o!==i-1?5:-1),p(3),L(n.label),p(),I(n.caption?9:-1)}}function eV(t,e){if(t&1&&(x(0,"ol",4),q(1,XL,10,9,"li",5,YL),_()),t&2){let n=b();kt("--%NS%step-count",n.steps().length),P("is-vertical",n.steps().length>4),p(),Y(n.steps())}}function tV(t,e){if(t&1&&(x(0,"p",2),g(1),_()),t&2){let n=b();p(),L(n.summary())}}function nV(t,e){if(t&1&&(x(0,"li"),g(1),_()),t&2){let n=e.$implicit;p(),L(n)}}function rV(t,e){if(t&1&&(x(0,"ul",3),q(1,nV,2,1,"li",null,tr),_()),t&2){let n=b();p(),Y(n.bullets())}}var Gu=class t extends Ze{activeStep=F(()=>this.node().data?.activeStep??0);steps=F(()=>{let e=this.node().data?.steps;return Array.isArray(e)?e:[]});summary=F(()=>(this.node().data?.summary??this.node().description??"").trim());bullets=F(()=>{let e=this.node().data?.bullets;return Array.isArray(e)?e:[]});isCompleted(e){let n=this.activeStep();return n>0&&e+1<n}isActive(e){let n=this.activeStep();return n>0&&e+1===n}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-steps-card"]],features:[K],decls:4,vars:3,consts:[[1,"steps-body"],["aria-label","Process steps",1,"timeline",3,"is-vertical","--%NS%step-count"],[1,"steps-summary"],[1,"steps-bullets"],["aria-label","Process steps",1,"timeline"],[1,"timeline-step",3,"completed","active"],[1,"timeline-step"],[1,"step-track"],[1,"step-badge"],["aria-hidden","true",1,"step-line"],[1,"step-content"],[1,"step-label"],[1,"step-caption"],["aria-hidden","true"],[1,"visually-hidden"]],template:function(n,r){n&1&&(x(0,"div",0),M(1,eV,3,4,"ol",1),M(2,tV,2,1,"p",2),M(3,rV,3,0,"ul",3),_()),n&2&&(p(),I(r.steps().length>0?1:-1),p(),I(r.summary()?2:-1),p(),I(r.bullets().length>0?3:-1))},styles:[`.steps-body[_ngcontent-%COMP%] {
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
        background: var(--%NS%card-inner-surface);
      }
      .timeline-step[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .step-track[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .step-content[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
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
        font-variant-numeric: tabular-nums;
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
        border-color: var(--%NS%accent);
        color: var(--%NS%chip-blue-text);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%accent) 22%, transparent);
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
        overflow-wrap: anywhere;
      }
      .timeline-step.active[_ngcontent-%COMP%]   .step-label[_ngcontent-%COMP%] {
        color: var(--%NS%chip-blue-text);
      }
      .step-caption[_ngcontent-%COMP%] {
        font-size: 10.5px;
        color: var(--%NS%text-muted);
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      .timeline.is-vertical[_ngcontent-%COMP%] {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
      }
      .timeline.is-vertical[_ngcontent-%COMP%]   .timeline-step[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: 20px minmax(0, 1fr);
        column-gap: 10px;
        align-items: stretch;
      }
      .timeline.is-vertical[_ngcontent-%COMP%]   .step-track[_ngcontent-%COMP%] {
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }
      .timeline.is-vertical[_ngcontent-%COMP%]   .step-line[_ngcontent-%COMP%] {
        width: 2px;
        height: auto;
        min-block-size: 14px;
        flex: 1;
      }
      .timeline.is-vertical[_ngcontent-%COMP%]   .step-content[_ngcontent-%COMP%] {
        padding-block-end: 10px;
      }
      .timeline.is-vertical[_ngcontent-%COMP%]   .timeline-step[_ngcontent-%COMP%]:last-child   .step-content[_ngcontent-%COMP%] {
        padding-block-end: 0;
      }
      @container (max-width: 340px) {
        .timeline[_ngcontent-%COMP%] {
          grid-template-columns: minmax(0, 1fr);
          gap: 0;
        }
        .timeline-step[_ngcontent-%COMP%] {
          display: grid;
          grid-template-columns: 20px minmax(0, 1fr);
          column-gap: 10px;
          align-items: stretch;
        }
        .step-track[_ngcontent-%COMP%] {
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }
        .step-line[_ngcontent-%COMP%] {
          width: 2px;
          height: auto;
          min-block-size: 14px;
          flex: 1;
        }
        .step-content[_ngcontent-%COMP%] {
          padding-block-end: 10px;
        }
        .timeline-step[_ngcontent-%COMP%]:last-child   .step-content[_ngcontent-%COMP%] {
          padding-block-end: 0;
        }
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
        gap: 5px;
        font-size: 12px;
        color: var(--%NS%text-secondary);
        line-height: 1.5;
      }
      .steps-bullets[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::marker {
        color: var(--%NS%accent);
      }
      .visually-hidden[_ngcontent-%COMP%] {
        position: absolute;
        clip-path: inset(50%);
        overflow: hidden;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        border: 0;
        white-space: nowrap;
      }`]})};var oV=(t,e)=>e+t;function iV(t,e){if(t&1&&(x(0,"th",4),g(1),_()),t&2){let n=e.$implicit;p(),L(n)}}function sV(t,e){if(t&1&&(x(0,"td"),g(1),_()),t&2){let n=e.$implicit,r=e.$index,o=b(3);P("font-mono",o.isMonoColumn(r))("tabular-nums",o.isMonoColumn(r)),p(),z(" ",n," ")}}function aV(t,e){if(t&1&&(x(0,"tr"),q(1,sV,2,5,"td",11,tr),_()),t&2){let n=e.$implicit;p(),Y(n)}}function lV(t,e){if(t&1){let n=j();x(0,"button",12),ae("click",function(){let o=E(n),i=b(2);return S(i.openExternal(o))}),g(1," Source \u2197 "),_()}}function cV(t,e){if(t&1){let n=j();x(0,"div",2)(1,"table",3)(2,"thead")(3,"tr"),q(4,iV,2,1,"th",4,oV),_()(),x(6,"tbody"),q(7,aV,3,0,"tr",null,tr),_()()(),x(9,"div",5)(10,"span",6),g(11),_(),x(12,"div",7)(13,"button",8),ae("click",function(){E(n);let o=b();return S(o.copyCsv())}),g(14),_(),x(15,"button",9),ae("click",function(){E(n);let o=b();return S(o.copyMarkdown())}),g(16),_(),M(17,lV,2,0,"button",10),_()()}if(t&2){let n,r=b();T("aria-label",r.node().title+" table"),p(),T("data-cols",r.columns().length),p(3),Y(r.columns()),p(3),Y(r.rows()),p(4),Lr(" ",r.rows().length," ",r.rows().length===1?"row":"rows"," \xB7 ",r.columns().length," ",r.columns().length===1?"col":"cols"," "),p(2),P("is-copied",r.isCopied("csv")),p(),z(" ",r.isCopied("csv")?"Copied \u2713":"Copy CSV"," "),p(),P("is-copied",r.isCopied("md")),p(),z(" ",r.isCopied("md")?"Copied \u2713":"Copy MD"," "),p(),I((n=r.sourceUrl())?17:-1,n)}}function dV(t,e){t&1&&(x(0,"p",1),g(1,"No table columns configured."),_())}var Wu=class t extends Ze{columns=F(()=>{let e=this.node().data?.columns;return Array.isArray(e)?e:[]});rows=F(()=>{let e=this.node().data?.rows;return Array.isArray(e)?e:[]});monoColumnSet=F(()=>{let e=this.node().data?.monoColumns;return new Set(Array.isArray(e)?e:[])});sourceUrl=F(()=>(this.node().data?.sourceUrl??"").trim());isMonoColumn(e){return this.monoColumnSet().has(e)}toCsv(){let e=o=>{let i=String(o??"");return/[",\r\n]/.test(i)?`"${i.replace(/"/g,'""')}"`:i},n=this.columns().map(e).join(","),r=this.rows().map(o=>o.map(e).join(","));return[n,...r].join(`
`)}toMarkdown(){let e=s=>String(s??"").replace(/\|/g,"\\|").replace(/\r?\n/g," "),n=this.columns(),r=`| ${n.map(e).join(" | ")} |`,o=`| ${n.map(()=>"---").join(" | ")} |`,i=this.rows().map(s=>`| ${s.map(e).join(" | ")} |`);return[r,o,...i].join(`
`)}copyCsv(){this.triggerCopy("CSV",this.toCsv(),"csv")}copyMarkdown(){this.triggerCopy("Markdown",this.toMarkdown(),"md")}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ie(t)))(r||t)}})();static \u0275cmp=pe({type:t,selectors:[["app-table-card"]],features:[K],decls:3,vars:1,consts:[[1,"table-wrap"],[1,"empty-note"],["role","region","tabindex","0",1,"table-scroll"],[1,"data-table"],["scope","col"],[1,"table-footer"],[1,"row-count","font-mono","tabular-nums"],[1,"footer-actions"],["type","button","aria-label","Copy table as CSV",1,"footer-btn",3,"click"],["type","button","aria-label","Copy table as Markdown",1,"footer-btn",3,"click"],["type","button","aria-label","Open table source",1,"footer-btn"],[3,"font-mono","tabular-nums"],["type","button","aria-label","Open table source",1,"footer-btn",3,"click"]],template:function(n,r){n&1&&(x(0,"div",0),M(1,cV,18,13)(2,dV,2,0,"p",1),_()),n&2&&(p(),I(r.columns().length>0?1:2))},styles:[`.table-wrap[_ngcontent-%COMP%] {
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
        background: var(--%NS%card-inner-surface);
        scrollbar-width: thin;
        scrollbar-color: var(--%NS%scrollbar-thumb) var(--%NS%scrollbar-track);
      }
      .table-scroll[_ngcontent-%COMP%]:focus-visible {
        outline: 2px solid var(--%NS%focus-ring);
        outline-offset: 2px;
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
        background: var(--%NS%card-inner-header-bg);
        border-bottom: 1px solid var(--%NS%border-divider);
        box-shadow: 0 1px 0 var(--%NS%border-divider), 0 2px 6px rgba(0, 0, 0, 0.08);
        white-space: nowrap;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
        padding: 6px 9px;
        color: var(--%NS%text-primary);
        border-bottom: 1px solid var(--%NS%border-divider);
        line-height: 1.35;
        vertical-align: top;
        overflow-wrap: break-word;
        word-break: break-word;
      }
      .data-table[data-cols='4'][_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
        overflow-wrap: anywhere;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even)   td[_ngcontent-%COMP%] {
        background: color-mix(in srgb, var(--%NS%card-inner-header-bg) 42%, transparent);
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {
        border-bottom: 0;
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {
        background: var(--%NS%card-inner-hover-bg);
      }
      .data-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td.font-mono[_ngcontent-%COMP%] {
        font-size: 11.5px;
        font-variant-numeric: tabular-nums;
      }
      .table-footer[_ngcontent-%COMP%] {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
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
        background: var(--%NS%card-inner-surface);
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
      .footer-btn.is-copied[_ngcontent-%COMP%], 
   .footer-btn.is-copied[_ngcontent-%COMP%]:hover {
        background: var(--%NS%chip-green-bg);
        border-color: var(--%NS%chip-green-border);
        color: var(--%NS%chip-green-text);
      }
      .empty-note[_ngcontent-%COMP%] {
        margin: 0;
        font-size: 12px;
        color: var(--%NS%text-muted);
      }`]})};var qu=class t{registry=new Map([["group",Hu],["link",$u],["action-list",ju],["facts",ol],["segments",Uu],["steps",Gu],["convert",Bu],["table",Wu],["snippet",zu]]);resolve(e){return this.registry.get(e)??ol}register(e,n){this.registry.set(e,n)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=W({token:t,factory:t.\u0275fac,providedIn:"root"})};var hb=(t,e)=>e.label+t,uV=(t,e)=>e.id;function pV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=b().$implicit;T("data-dot",n.dot)}}function fV(t,e){if(t&1&&(m(0,"span",16),M(1,pV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=b(4);P("is-mono",r.shouldUseMono(n)),T("data-tone",n.tone),p(),I(n.dot?1:-1),p(),z(" ",n.renderedLabel," ")}}function hV(t,e){if(t&1&&(m(0,"div",14),q(1,fV,3,5,"span",15,hb),v()),t&2){let n=b(3);p(),Y(n.displayChips())}}function gV(t,e){if(t&1){let n=j();m(0,"article",3)(1,"div",4)(2,"div",5)(3,"span",6),g(4),v(),m(5,"button",7),k("click",function(){E(n);let o=b(),i=b();return S(i.openSingleLink(o))}),g(6),v()(),m(7,"div",8)(8,"button",9),k("click",function(o){E(n);let i=b(2);return S(i.onPinClick(o))}),m(9,"span",10),$t(),m(10,"svg",11),ve(11,"path",12),v()()(),Un(),m(12,"span",13),g(13,"\u2197"),v()()(),M(14,hV,3,0,"div",14),v()}if(t&2){let n=b(2);P("selected",n.selected()),T("data-depth",n.depthClamped()),p(4),L(n.activeNode().icon||"\u{1F310}"),p(),P("title-l0",n.depth()===0)("title-nested",n.depth()>0),T("aria-label","Open "+n.activeNode().title)("title",n.singleLinkTooltip()),p(),z(" ",n.activeNode().title," "),p(2),P("pinned",n.isPinned())("pin-shake",n.isShaking()),T("aria-pressed",n.isPinned())("aria-label",n.isPinned()?"Unpin "+n.activeNode().title:"Pin "+n.activeNode().title),p(),P("muted",!n.isPinned()),p(2),T("fill-opacity",n.isPinned()?.24:0),p(3),I(n.displayChips().length>0?14:-1)}}function mV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=b().$implicit;T("data-dot",n.dot)}}function vV(t,e){if(t&1&&(m(0,"span",16),M(1,mV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=b(4);P("is-mono",r.shouldUseMono(n)),T("data-tone",n.tone),p(),I(n.dot?1:-1),p(),z(" ",n.renderedLabel," ")}}function bV(t,e){if(t&1&&(m(0,"div",14),q(1,vV,3,5,"span",15,hb),v()),t&2){let n=b(3);p(),Y(n.displayChips())}}function yV(t,e){if(t&1){let n=j();m(0,"button",18),k("click",function(){E(n);let o=b(),i=b();return S(i.openSingleLink(o))}),m(1,"div",4)(2,"div",5)(3,"span",6),g(4),v(),m(5,"span",19),g(6),v()(),m(7,"div",8)(8,"span",13),g(9,"\u2197"),v()()(),M(10,bV,3,0,"div",14),v()}if(t&2){let n=b(2);P("selected",n.selected()),T("data-depth",n.depthClamped())("aria-label","Open "+n.activeNode().title)("title",n.singleLinkTooltip()),p(4),L(n.activeNode().icon||"\u{1F310}"),p(),P("title-l0",n.depth()===0)("title-nested",n.depth()>0),p(),z(" ",n.activeNode().title," "),p(4),I(n.displayChips().length>0?10:-1)}}function CV(t,e){if(t&1&&M(0,gV,15,21,"article",1)(1,yV,11,12,"button",2),t&2){let n=b();I(n.canPin()?0:1)}}function xV(t,e){if(t&1){let n=j();m(0,"button",28),k("click",function(o){E(n);let i=b(2);return S(i.onTitleClick(o))})("keydown",function(o){E(n);let i=b(2);return S(i.onHeaderTriggerKeydown(o))}),g(1),v()}if(t&2){let n=b(2);P("title-l0",n.depth()===0)("title-nested",n.depth()>0),T("aria-expanded",n.effectiveExpanded())("aria-controls",n.panelId()),p(),z(" ",n.activeNode().title," ")}}function _V(t,e){if(t&1&&(m(0,"span",19),g(1),v()),t&2){let n=b(2);P("title-l0",n.depth()===0)("title-nested",n.depth()>0),p(),z(" ",n.activeNode().title," ")}}function wV(t,e){if(t&1){let n=j();m(0,"button",9),k("click",function(o){E(n);let i=b(2);return S(i.onPinClick(o))}),m(1,"span",10),$t(),m(2,"svg",11),ve(3,"path",12),v()()()}if(t&2){let n=b(2);P("pinned",n.isPinned())("pin-shake",n.isShaking()),T("aria-pressed",n.isPinned())("aria-label",n.isPinned()?"Unpin "+n.activeNode().title:"Pin "+n.activeNode().title),p(),P("muted",!n.isPinned()),p(2),T("fill-opacity",n.isPinned()?.24:0)}}function DV(t,e){if(t&1&&(m(0,"span",25),g(1),v()),t&2){let n=b(2);p(),L(n.nestedChildren().length)}}function EV(t,e){if(t&1&&(m(0,"span",29),$t(),m(1,"svg",30),ve(2,"path",31),v()()),t&2){let n=b(2);P("open",n.effectiveExpanded())}}function SV(t,e){if(t&1&&ve(0,"span",17),t&2){let n=b().$implicit;T("data-dot",n.dot)}}function MV(t,e){if(t&1&&(m(0,"span",16),M(1,SV,1,1,"span",17),g(2),v()),t&2){let n=e.$implicit,r=b(3);P("is-mono",r.shouldUseMono(n)),T("data-tone",n.tone),p(),I(n.dot?1:-1),p(),z(" ",n.renderedLabel," ")}}function IV(t,e){if(t&1&&(m(0,"div",14),q(1,MV,3,5,"span",15,hb),v()),t&2){let n=b(2);p(),Y(n.displayChips())}}function kV(t,e){t&1&&ka(0)}function NV(t,e){if(t&1&&(m(0,"div",36),Ea(1,kV,1,0,"ng-container",39),v()),t&2){let n=b(4);p(),re("ngComponentOutlet",n.templateComponent())("ngComponentOutletInputs",n.outletInputs())}}function TV(t,e){if(t&1&&(m(0,"span",42),g(1),v()),t&2){let n=b();p(),L(n.env?.liveHttpAuth)}}function AV(t,e){if(t&1){let n=j();m(0,"div",37)(1,"button",40),k("click",function(){let o=E(n),i=b(4);return S(i.fetchLiveHttp(o))}),m(2,"span",41),g(3,"\u26A1"),v(),g(4),v(),M(5,TV,2,1,"span",42),v()}if(t&2){let n=e,r=b(4);p(),re("disabled",r.fetchingLive()),p(3),z(" ",r.fetchingLive()?"Fetching\u2026":n.label||"Fetch Live Data"," "),p(),I(n.env?.liveHttpAuth&&n.env?.liveHttpAuth!=="none"?5:-1)}}function OV(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",43),t&2){let n=e.$implicit,r=b(5);re("node",n)("depth",r.depth()+1)("stowed",r.stowed())}}function PV(t,e){if(t&1&&(m(0,"div",38),q(1,OV,1,3,"app-rolodex-card-shell",43,uV),v()),t&2){let n=b(4);T("aria-label",n.activeNode().title+" items"),p(),Y(n.nestedChildren())}}function RV(t,e){if(t&1&&(m(0,"div",35),M(1,NV,2,2,"div",36),M(2,AV,6,3,"div",37),M(3,PV,3,1,"div",38),v()),t&2){let n,r=b(3);P("is-collapsing",!r.effectiveExpanded()),p(),I(r.showLeafBody()?1:-1),p(),I((n=r.manualLiveHttpAction())?2:-1,n),p(),I(r.nestedChildren().length>0?3:-1)}}function FV(t,e){if(t&1&&(m(0,"div",32)(1,"div",33),M(2,RV,4,5,"div",34),v()()),t&2){let n=b(2);P("is-expanded",n.effectiveExpanded()),T("id",n.panelId())("inert",n.effectiveExpanded()?null:""),p(2),I(n.bodyMounted()?2:-1)}}function LV(t,e){if(t&1){let n=j();m(0,"article",20)(1,"div",21),k("click",function(){E(n);let o=b();return S(o.isExpandable()&&o.toggleExpanded())}),m(2,"div",4)(3,"div",5)(4,"span",6),g(5),v(),M(6,xV,2,7,"button",22)(7,_V,2,5,"span",23),v(),m(8,"div",8),M(9,wV,4,9,"button",24),M(10,DV,2,1,"span",25),M(11,EV,3,2,"span",26),v()(),M(12,IV,3,0,"div",14),v(),M(13,FV,3,5,"div",27),v()}if(t&2){let n=b();P("expanded",n.isExpandable()&&n.effectiveExpanded())("selected",n.selected())("is-nested-pop",n.nestedPop()),T("data-depth",n.depthClamped()),p(),P("is-static",!n.isExpandable()),p(4),L(n.activeNode().icon||"\u{1F4C4}"),p(),I(n.isExpandable()?6:7),p(3),I(n.canPin()?9:-1),p(),I(n.activeNode().layout==="group"&&n.nestedChildren().length>0?10:-1),p(),I(n.isExpandable()?11:-1),p(),I(n.displayChips().length>0?12:-1),p(),I(n.isExpandable()?13:-1)}}function VV(t){let e=t.data??{};switch(t.layout){case"group":return!1;case"link":return!!e.url?.trim();case"action-list":{let n=e;return Array.isArray(n.rows)&&n.rows.length>0}case"facts":{let n=e;return!!n.summary?.trim()||Array.isArray(n.facts)&&n.facts.length>0||Array.isArray(n.views)&&n.views.some(r=>Array.isArray(r.facts)&&r.facts.length>0)||Array.isArray(t.actions)&&t.actions.length>0}case"segments":{let n=e;return Array.isArray(n.segments)&&n.segments.length>0||!!n.explanation?.trim()||!!t.description?.trim()}case"steps":{let n=e;return Array.isArray(n.steps)&&n.steps.length>0||!!n.summary?.trim()||Array.isArray(n.bullets)&&n.bullets.length>0}case"convert":{let n=e;return!!n.input?.trim()||!!n.output?.trim()}case"table":{let n=e;return Array.isArray(n.columns)&&n.columns.length>0}case"snippet":return!!e.body?.trim();default:return!1}}var Wr=class t{node=an.required();depth=an(0);selected=an(!1);autoExpand=an(!1);stowed=an(!1);hostEl=D(ct);destroyRef=D(Ee);registry=D(qu);state=D(Ye);bridge=D(st);activeNode=Br(()=>this.node());fetchingLive=O(!1);isExpanded=Br(()=>!!(this.node().defaultExpanded||this.autoExpand()));effectiveExpanded=F(()=>this.isExpanded()&&!this.stowed());bodyMounted=O(!1);nestedPop=O(!1);unmountTimer=null;popTimer=null;constructor(){Sr(()=>{let e=this.effectiveExpanded();this.unmountTimer!==null&&(clearTimeout(this.unmountTimer),this.unmountTimer=null),e?this.bodyMounted.set(!0):this.bodyMounted()&&(this.state.isMotionReduced()?this.bodyMounted.set(!1):this.unmountTimer=setTimeout(()=>{this.unmountTimer=null,this.effectiveExpanded()||this.bodyMounted.set(!1)},150))}),this.destroyRef.onDestroy(()=>{this.unmountTimer!==null&&(clearTimeout(this.unmountTimer),this.unmountTimer=null),this.popTimer!==null&&(clearTimeout(this.popTimer),this.popTimer=null)})}depthClamped=F(()=>Math.min(2,Math.max(0,this.depth())));panelId=F(()=>{let e=(this.activeNode().id||"card").replace(/[^a-zA-Z0-9_-]+/g,"-");return`card-panel-${this.depth()}-${e}`});canPin=F(()=>this.depth()===0&&this.activeNode().pinnable!==!1);isPinned=F(()=>this.state.isPinned(this.activeNode().id));isShaking=F(()=>this.state.shakingPinId()===this.activeNode().id);templateComponent=F(()=>this.registry.resolve(this.activeNode().layout));outletInputs=F(()=>({node:this.activeNode(),depth:this.depth()}));nestedChildren=F(()=>this.depth()>=2?[]:this.activeNode().children??[]);manualLiveHttpAction=F(()=>{let e=this.activeNode();return e.layout!=="segments"?null:(e.actions??[]).find(r=>r.id==="fetch-live-http"&&!!r.env?.liveHttpRuleId&&!!r.env?.liveHttpRawQuery)??null});singleLinkUrl=F(()=>{let e=this.activeNode();if(e.layout!=="link"||this.nestedChildren().length>0)return null;let n=(e.data??{}).url?.trim();return n||null});singleLinkTooltip=F(()=>{let e=this.singleLinkUrl();if(!e)return"";try{let n=new URL(e).hostname.replace(/^www\./,"");return n?`Open ${n} (${e})`:e}catch{return e}});showLeafBody=F(()=>VV(this.activeNode()));isExpandable=F(()=>!this.singleLinkUrl()&&(this.showLeafBody()||this.nestedChildren().length>0));displayChips=F(()=>(this.state.clockNow(),(this.activeNode().chips??[]).slice(0,4).map(n=>{let r=this.state.isClockChip(n.label);return{...n,isClock:r,renderedLabel:r?this.state.formatClockChip(n.label):n.label}})));shouldUseMono(e){if(e.tone==="mono"||e.isClock)return!0;let n=e.renderedLabel;return/^[A-Z]{5}\s*·\s*[A-Z]{3}$/.test(n)||/^\d{2}:\d{2}$/.test(n)||/^-?\d+(\.\d+)?°[CF]$/.test(n)||/^ISO\s+/i.test(n)||/^\d+'×\d+'/.test(n)}async fetchLiveHttp(e){let n=e.env?.liveHttpRuleId?.trim(),r=e.env?.liveHttpRawQuery?.trim();if(!(!n||!r||this.fetchingLive())){this.fetchingLive.set(!0);try{let o=await this.bridge.fetchPatternLiveHTTP(n,r);o?(this.activeNode.set(o),this.isExpanded.set(!0)):this.markLiveUnavailable()}catch{this.markLiveUnavailable()}finally{this.fetchingLive.set(!1)}}}markLiveUnavailable(){this.activeNode.update(e=>{let n=[...e.chips??[]];if(!n.some(o=>o.label.toLowerCase()==="live lookup unavailable")){let o={label:"Live lookup unavailable",tone:"neutral"};n.length>=4?n[3]=o:n.push(o)}return{...e,chips:n}})}toggleExpanded(){if(!this.isExpandable())return;let e=!this.isExpanded();this.isExpanded.set(e),e&&(this.depth()>0&&!this.state.isMotionReduced()&&this.triggerNestedPop(),this.bridge.recordCardUsed(this.activeNode().id))}triggerNestedPop(){this.popTimer!==null&&(clearTimeout(this.popTimer),this.popTimer=null),this.nestedPop.set(!1),setTimeout(()=>{this.nestedPop.set(!0),this.popTimer=setTimeout(()=>{this.popTimer=null,this.nestedPop.set(!1)},260)},0)}triggerPrimaryAction(){let e=this.singleLinkUrl();if(e){this.openSingleLink(e);return}let n=this.activeNode();if(n.layout==="convert"){let r=(n.data??{}).output?.trim();if(r){this.state.copyText("Converted Value",r),this.bridge.recordCardUsed(n.id);return}}this.isExpandable()&&this.toggleExpanded()}scrollIntoViewIfNeeded(){let e=this.hostEl.nativeElement;typeof e.scrollIntoView=="function"&&e.scrollIntoView({block:"nearest"})}onTitleClick(e){e.stopPropagation(),this.toggleExpanded()}onHeaderTriggerKeydown(e){(e.key===" "||e.code==="Space")&&(e.preventDefault(),e.stopPropagation(),this.toggleExpanded())}focusHeader(){this.hostEl.nativeElement.querySelector(":scope > .rolodex-card > .header-strip .title-trigger, :scope > .single-link-card .link-card-trigger, :scope > button.single-link-card")?.focus()}onPinClick(e){e.stopPropagation(),e.preventDefault(),this.state.togglePin(this.activeNode())}openSingleLink(e){this.state.openExternalUrl(e),this.bridge.recordCardUsed(this.activeNode().id)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-rolodex-card-shell"]],inputs:{node:[1,"node"],depth:[1,"depth"],selected:[1,"selected"],autoExpand:[1,"autoExpand"],stowed:[1,"stowed"]},decls:2,vars:1,consts:[[1,"rolodex-card",3,"expanded","selected","is-nested-pop"],[1,"rolodex-card","single-link-card","has-pin-sibling",3,"selected"],["type","button",1,"rolodex-card","single-link-card",3,"selected"],[1,"rolodex-card","single-link-card","has-pin-sibling"],[1,"header-row-1"],[1,"identity"],["aria-hidden","true",1,"card-icon"],["type","button",1,"title-trigger","link-card-trigger",3,"click"],[1,"right-controls"],["type","button",1,"pin-btn",3,"click"],["aria-hidden","true",1,"pin-glyph"],["viewBox","0 0 16 16",1,"pin-svg"],["d","M9.8 2.6 13.4 6.2 12.1 7.5 10.6 7 8.4 9.2 8.9 11.4 7.7 12.6 5.5 10.4 2.7 13.3 5.6 10.5 3.4 8.3 4.6 7.1 6.8 7.6 9 5.4 8.5 3.9Z","fill","currentColor","stroke","currentColor","stroke-width","1.3","stroke-linecap","round","stroke-linejoin","round"],["aria-hidden","true",1,"external-arrow"],[1,"header-row-2"],[1,"glance-chip",3,"is-mono"],[1,"glance-chip"],["aria-hidden","true",1,"chip-dot"],["type","button",1,"rolodex-card","single-link-card",3,"click"],[1,"title-text"],[1,"rolodex-card"],[1,"header-strip",3,"click"],["type","button",1,"title-trigger",3,"title-l0","title-nested"],[1,"title-text",3,"title-l0","title-nested"],["type","button",1,"pin-btn",3,"pinned","pin-shake"],["aria-hidden","true",1,"group-count-pill","font-mono"],["aria-hidden","true",1,"chevron",3,"open"],[1,"nested-wrapper",3,"is-expanded"],["type","button",1,"title-trigger",3,"click","keydown"],["aria-hidden","true",1,"chevron"],["viewBox","0 0 12 12",1,"chevron-svg"],["d","M4 2.5L8.5 6L4 9.5Z","fill","currentColor"],[1,"nested-wrapper"],[1,"nested-wrapper-inner"],[1,"expanded-body",3,"is-collapsing"],[1,"expanded-body"],[1,"leaf-slot"],[1,"live-fetch-bar"],["role","group",1,"nested-stack"],[4,"ngComponentOutlet","ngComponentOutletInputs"],["type","button",1,"live-fetch-btn",3,"click","disabled"],["aria-hidden","true"],[1,"live-auth-tag","font-mono"],[3,"node","depth","stowed"]],template:function(n,r){if(n&1&&M(0,CV,2,1)(1,LV,14,16,"article",0),n&2){let o;I((o=r.singleLinkUrl())?0:1,o)}},dependencies:[t,$a],styles:[`[_nghost-%COMP%] {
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
        --%NS%card-inner-surface: var(--%NS%surface-l1);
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
        --%NS%card-inner-surface: var(--%NS%surface-l0);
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
        --%NS%card-inner-surface: var(--%NS%surface-l1);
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

      .group-count-pill[_ngcontent-%COMP%] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 20px;
        padding: 1px 6px;
        border-radius: 999px;
        border: 1px solid var(--%NS%chip-neutral-border);
        background: var(--%NS%chip-neutral-bg);
        color: var(--%NS%text-muted);
        font-size: 10.5px;
        font-weight: 700;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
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
        transition: transform 150ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }

      .single-link-card[_ngcontent-%COMP%]:hover   .external-arrow[_ngcontent-%COMP%], 
   .single-link-card[_ngcontent-%COMP%]:focus-within   .external-arrow[_ngcontent-%COMP%] {
        transform: translate(1.5px, -1.5px);
      }

      @media (prefers-reduced-motion: reduce) {
        .chevron[_ngcontent-%COMP%], 
   .external-arrow[_ngcontent-%COMP%] {
          transition: none;
        }
        .single-link-card[_ngcontent-%COMP%]:hover   .external-arrow[_ngcontent-%COMP%], 
   .single-link-card[_ngcontent-%COMP%]:focus-within   .external-arrow[_ngcontent-%COMP%] {
          transform: none;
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
        font-variant-numeric: tabular-nums;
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

      .leaf-slot[_ngcontent-%COMP%] {
        container-type: inline-size;
        width: 100%;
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
        transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
      }

      .live-fetch-btn[_ngcontent-%COMP%]:hover:not(:disabled) {
        border-color: var(--%NS%accent);
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.14);
      }

      .live-fetch-btn[_ngcontent-%COMP%]:disabled {
        opacity: 0.6;
        cursor: progress;
      }

      .live-auth-tag[_ngcontent-%COMP%] {
        font-size: 10.5px;
        color: var(--%NS%text-muted);
      }`]})};var gb=(t,e)=>e.id,jV=(t,e)=>e.tool;function BV(t,e){if(t&1){let n=j();m(0,"article",25)(1,"div",26)(2,"span",27),g(3),v(),m(4,"span",28),g(5),v(),m(6,"span",29),g(7),v()(),m(8,"p",18),g(9),v(),m(10,"div",30)(11,"span",31),g(12),v(),m(13,"div",32)(14,"button",33),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.toggleModule(o))}),g(15),v(),m(16,"button",23),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.exportModule(o))}),g(17," Copy JSON "),v(),m(18,"button",34),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.deleteModule(o))}),g(19," Delete "),v()()()()}if(t&2){let n=e.$implicit;p(3),L(n.icon||"\u{1F4E6}"),p(2),L(n.name),p(2),L(n.category),p(2),L(n.description),p(3),Lr(" ",n.cardCount," ",n.cardCount===1?"card":"cards"," \xB7 ",n.patternCount," ",n.patternCount===1?"pattern":"patterns"," "),p(2),P("on",n.enabled),T("aria-pressed",n.enabled),p(),z(" ",n.enabled?"Enabled":"Disabled"," "),p(3),T("aria-label","Delete module "+n.name)}}function HV(t,e){if(t&1&&(m(0,"section",6)(1,"h3",9),g(2),v(),m(3,"div",11),q(4,BV,20,13,"article",25,gb),v()()),t&2){let n=b();p(2),z("Installed Modules (",n.installed().length,")"),p(2),Y(n.installed())}}function $V(t,e){if(t&1){let n=j();m(0,"button",35),k("click",function(){E(n);let o=b();return S(o.installRecommendedStarters())}),g(1," Install Recommended "),v()}}function UV(t,e){if(t&1){let n=j();m(0,"article",36)(1,"div",26)(2,"span",27),g(3),v(),m(4,"span",28),g(5),v(),m(6,"span",29),g(7),v()(),m(8,"p",18),g(9),v(),m(10,"div",30)(11,"span",31),g(12),v(),m(13,"div",32)(14,"button",37),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.installStarter(o))}),g(15," Install "),v()()()()}if(t&2){let n=e.$implicit;p(3),L(n.icon||"\u{1F4E6}"),p(2),L(n.name),p(2),L(n.category),p(2),L(n.description),p(3),Lr(" ",n.cardCount," ",n.cardCount===1?"card":"cards"," \xB7 ",n.patternCount," ",n.patternCount===1?"pattern":"patterns"," "),p(2),T("aria-label","Install module "+n.name)}}function zV(t,e){if(t&1&&(m(0,"div",11),q(1,UV,16,9,"article",36,gb),v()),t&2){let n=b();p(),Y(n.availableStarters())}}function GV(t,e){t&1&&(m(0,"p",12),g(1,"All packaged starter modules are installed."),v())}function WV(t,e){if(t&1&&g(0),t&2){let n=b().$implicit;z(" \u25CF ",n.account||"Signed in"," ")}}function qV(t,e){t&1&&g(0," \u25CB Not signed in ")}function YV(t,e){t&1&&g(0," \u25CB Not installed ")}function ZV(t,e){if(t&1&&(m(0,"span",40)(1,"span",41),g(2),v(),g(3,": "),M(4,WV,1,1)(5,qV,1,0)(6,YV,1,0),v()),t&2){let n=e.$implicit;P("authed",n.authenticated),T("title",n.detail||""),p(2),L(n.tool),p(2),I(n.authenticated?4:n.installed?5:6)}}function KV(t,e){if(t&1&&(m(0,"div",38),q(1,ZV,7,5,"span",39,jV),v()),t&2){let n=b(2);p(),Y(n.cliAuth())}}function QV(t,e){t&1&&(m(0,"span",29),g(1,"Local Only"),v())}function JV(t,e){if(t&1){let n=j();m(0,"div",44)(1,"label",47),g(2,"Org"),v(),m(3,"input",48),Ue(),k("ngModelChange",function(o){E(n);let i=b(4);return S(i.adoOrg.set(o))}),v()()}if(t&2){let n=b(4);p(3),re("ngModel",n.adoOrg()),ze()}}function XV(t,e){t&1&&(m(0,"p",45),g(1),v()),t&2&&(p(),L(e))}function ej(t,e){if(t&1&&g(0),t&2){b();let n=jr(0);sn(" ",n.toolCount," tools \xB7 ",n.resourceCount," resources ")}}function tj(t,e){if(t&1&&g(0),t&2){let n=b().$implicit,r=b(3);z(" ",r.presetQueryHint(n.id)," ")}}function nj(t,e){if(t&1){let n=j();m(0,"button",49),k("click",function(){E(n);let o=b().$implicit,i=b(3);return S(i.testServer(o.id))}),g(1," Test "),v(),m(2,"button",50),k("click",function(){E(n);let o=b().$implicit,i=b(3);return S(i.disconnectServer(o.id))}),g(3," Disconnect "),v()}if(t&2){let n=b().$implicit,r=b(3);re("disabled",r.busyServerId()===n.id),p(2),re("disabled",r.busyServerId()===n.id)}}function rj(t,e){if(t&1){let n=j();m(0,"button",51),k("click",function(){E(n);let o=b().$implicit,i=b(3);return S(i.connectServer(o))}),g(1),v()}if(t&2){let n=b().$implicit,r=b(3);re("disabled",r.busyServerId()===n.id),p(),z(" ",r.busyServerId()===n.id?"Connecting\u2026":"Enable & Connect"," ")}}function oj(t,e){if(t&1&&(rr(0),m(1,"article",42)(2,"div",26)(3,"span",27),g(4),v(),m(5,"span",28),g(6),v(),m(7,"span",16),g(8),v(),M(9,QV,2,0,"span",29),v(),m(10,"div",43),g(11),v(),M(12,JV,4,1,"div",44),M(13,XV,2,1,"p",45),m(14,"div",30)(15,"span",31),M(16,ej,1,2)(17,tj,1,1),v(),m(18,"div",32),M(19,nj,4,2)(20,rj,2,2,"button",46),v()()()),t&2){let n,r=e.$implicit,o=b(3),i=Vr(o.connectedServerMap()[r.id]);p(4),L(r.id==="github"?"\u{1F419}":"\u{1F537}"),p(2),L(r.name),p(),P("listening",i?.connected)("off",!i?.connected),p(),z(" ",i?.connected?"\u25CF Connected":"\u25CB Off"," "),p(),I(r.localOnly?9:-1),p(2),z(" ",o.formatServerCommand(r)," "),p(),I(r.id==="azure-devops"&&!i?.connected?12:-1),p(),I((n=o.presetError()[r.id])?13:-1,n),p(3),I(i?.connected?16:17),p(3),I(i?.connected?19:20)}}function ij(t,e){if(t&1&&(m(0,"div",11),q(1,oj,21,14,"article",42,gb),v()),t&2){let n=b(2);p(),Y(n.externalMcpPresets())}}function sj(t,e){if(t&1){let n=j();m(0,"section",24)(1,"div",14)(2,"h3",9),g(3,"External MCP Presets & CLI Auth"),v(),m(4,"button",23),k("click",function(){E(n);let o=b();return S(o.refreshExternalMCP())}),g(5," Refresh Auth "),v()(),m(6,"p",18),g(7," Query GitHub ("),m(8,"code"),g(9,"/gh"),v(),g(10,") and Azure DevOps ("),m(11,"code"),g(12,"/ado"),v(),g(13,") live using local OS CLI sessions \u2014 zero tokens stored in Vex. "),v(),M(14,KV,3,0,"div",38),M(15,ij,3,0,"div",11),v()}if(t&2){let n=b();p(14),I(n.cliAuth().length>0?14:-1),p(),I(n.externalMcpPresets().length>0?15:-1)}}var Yu=class t{onboardingMode=an(!1);modulesChanged=Hr();bridge=D(st);state=D(Ye);installed=O([]);starters=O([]);mcpListening=O(!1);mcpHttpUrl=O("http://127.0.0.1:17380/mcp");cliAuth=O([]);externalMcpPresets=O([]);connectedServers=O([]);busyServerId=O(null);adoOrg=O("");presetError=O({});connectedServerMap=F(()=>{let e={};for(let n of this.connectedServers())e[n.config.id]=n;return e});availableStarters=F(()=>this.starters().filter(e=>!e.installed));ngOnInit(){this.refresh()}async refresh(){let[e,n,r]=await Promise.all([this.bridge.listModules(),this.bridge.listStarterModules(),this.bridge.getLogInfo()]);this.installed.set(e),this.starters.set(n);let o=r?.metricsAddr?.trim()??"";o?(this.mcpListening.set(!0),this.mcpHttpUrl.set(o.replace(/\/metrics\/?$/,"/mcp"))):(this.mcpListening.set(!1),this.mcpHttpUrl.set("http://127.0.0.1:17380/mcp")),await this.refreshExternalMCP()}async refreshExternalMCP(){let[e,n,r]=await Promise.all([typeof this.bridge.probeCLIAuth=="function"?this.bridge.probeCLIAuth():Promise.resolve([]),typeof this.bridge.getConfiguredMCPServers=="function"?this.bridge.getConfiguredMCPServers():Promise.resolve([]),typeof this.bridge.listMCPServers=="function"?this.bridge.listMCPServers():Promise.resolve([])]);this.cliAuth.set(e),this.externalMcpPresets.set(n),this.connectedServers.set(r);let o=n.find(i=>i.id==="azure-devops");if(o?.args?.length){let i=o.args[o.args.length-1]??"";i&&i!=="<your-org-name>"&&!this.adoOrg()&&this.adoOrg.set(i)}}formatServerCommand(e){return e.transport==="http"||e.transport==="sse"?e.url||e.transport:[e.command,...e.args??[]].filter(Boolean).join(" ")}presetQueryHint(e){return e==="github"?"/gh <query>":e==="azure-devops"?"/ado <query>":`@mcp:${e}`}async connectServer(e){this.busyServerId.set(e.id),this.presetError.update(n=>({...n,[e.id]:""}));try{let n={...e,args:[...e.args??[]],enabled:!0,localOnly:!0};if(n.id==="azure-devops"&&n.args){let o=this.adoOrg().trim(),i=n.args.findIndex(s=>s==="<your-org-name>");if(i>=0){if(!o){this.presetError.update(s=>({...s,[e.id]:"Enter your Azure DevOps organization name first."}));return}n.args[i]=o}}let r=await this.bridge.connectMCPServer(n);r?.connected?this.state.showToast(`Connected ${e.name} (${r.toolCount} tools)`,"info"):this.presetError.update(o=>({...o,[e.id]:`Could not connect ${e.name}. Verify the server binary is installed.`})),await this.refreshExternalMCP(),this.modulesChanged.emit()}catch(n){let r=n instanceof Error?n.message:"Connection failed";this.presetError.update(o=>({...o,[e.id]:r}))}finally{this.busyServerId.set(null)}}async testServer(e){this.busyServerId.set(e),this.presetError.update(n=>({...n,[e]:""}));try{let n=await this.bridge.testMCPServer(e);n?.connected?this.state.showToast(`${n.config.name} OK \xB7 ${n.toolCount} tools, ${n.resourceCount} resources`,"info"):this.presetError.update(r=>({...r,[e]:"Server health check failed."})),await this.refreshExternalMCP()}catch(n){let r=n instanceof Error?n.message:"Health check failed";this.presetError.update(o=>({...o,[e]:r}))}finally{this.busyServerId.set(null)}}async disconnectServer(e){this.busyServerId.set(e);try{await this.bridge.disconnectMCPServer(e),this.state.showToast(`Disconnected ${e} MCP server`,"info"),await this.refreshExternalMCP(),this.modulesChanged.emit()}finally{this.busyServerId.set(null)}}async installStarter(e){if(await this.bridge.installStarterModules([e.id]),this.onboardingMode()){let n=await this.bridge.getUserPrefs();await this.bridge.setUserPrefs({...n,onboardingCompleted:!0})}this.state.showToast(`Installed module "${e.name}"`,"info"),await this.refresh(),this.modulesChanged.emit()}async installRecommendedStarters(){let e=this.availableStarters().filter(r=>r.defaultEnabled).map(r=>r.id),n=e.length>0?e:this.availableStarters().map(r=>r.id);if(n.length>0&&(await this.bridge.installStarterModules(n),this.state.showToast(`Installed ${n.length} starter module(s)`,"info")),this.onboardingMode()){let r=await this.bridge.getUserPrefs();await this.bridge.setUserPrefs({...r,onboardingCompleted:!0})}await this.refresh(),this.modulesChanged.emit()}async toggleModule(e){let n=this.installed().filter(o=>o.id===e.id?!o.enabled:o.enabled).map(o=>o.id),r=await this.bridge.setEnabledModules(n);this.installed.set(r),this.modulesChanged.emit(),this.state.showToast(`${e.name} ${e.enabled?"disabled":"enabled"}`,"info")}async deleteModule(e){await this.bridge.deleteModule(e.id),await this.refresh(),this.modulesChanged.emit(),this.state.showToast(`Deleted module ${e.name}`,"info")}async exportModule(e){let n=await this.bridge.exportModuleJSON(e.id);await this.state.copyText(`${e.id}.json`,n)}copyClientJson(){let e=JSON.stringify({mcpServers:{vex:{url:this.mcpHttpUrl()}}},null,2);this.state.copyText("MCP Client JSON",e)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-modules-panel"]],inputs:{onboardingMode:[1,"onboardingMode"]},outputs:{modulesChanged:"modulesChanged"},decls:43,vars:11,consts:[["aria-labelledby","modules-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","modules-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"panel-body"],["aria-label","Installed Modules",1,"section-block"],["aria-label","Starter Catalog",1,"section-block"],[1,"section-head-row"],[1,"section-heading"],["type","button",1,"primary-btn"],[1,"module-list"],[1,"all-installed-note"],["aria-label","MCP Server",1,"section-block","mcp-box"],[1,"mcp-header-row"],[1,"mcp-title-group"],[1,"mcp-status-pill"],["type","button",1,"mini-btn","accent",3,"click"],[1,"mod-desc"],[1,"mcp-endpoints"],[1,"mcp-row"],[1,"mcp-lbl"],[1,"mcp-code","font-mono"],["type","button",1,"mini-btn",3,"click"],["aria-label","External MCP & CLI Auth",1,"section-block","mcp-box"],[1,"module-card"],[1,"mod-row-1"],["aria-hidden","true",1,"mod-icon"],[1,"mod-name"],[1,"mod-cat"],[1,"mod-row-3"],[1,"mod-stats","font-mono"],[1,"mod-controls"],["type","button",1,"toggle-pill",3,"click"],["type","button",1,"mini-btn","danger",3,"click"],["type","button",1,"primary-btn",3,"click"],[1,"module-card","starter-card"],["type","button",1,"primary-btn","compact",3,"click"],["role","list","aria-label","Local CLI Auth Status",1,"cli-auth-row"],["role","listitem",1,"cli-auth-pill",3,"authed"],["role","listitem",1,"cli-auth-pill"],[1,"font-mono"],[1,"module-card","preset-card"],[1,"preset-cmd","font-mono"],[1,"preset-org-row"],["role","alert",1,"preset-error"],["type","button",1,"primary-btn","compact",3,"disabled"],["for","ado-org-input",1,"mcp-lbl"],["id","ado-org-input","type","text","placeholder","your-ado-org",1,"org-input","font-mono",3,"ngModelChange","ngModel"],["type","button",1,"mini-btn","accent",3,"click","disabled"],["type","button",1,"mini-btn","danger",3,"click","disabled"],["type","button",1,"primary-btn","compact",3,"click","disabled"]],template:function(n,r){n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4),v(),m(5,"p",4),g(6," Every module is optional and stored as an editable JSON file in your user modules folder. Toggle, update via MCP, or delete any module at any time. "),v()()(),m(7,"div",5),M(8,HV,6,1,"section",6),m(9,"section",7)(10,"div",8)(11,"h3",9),g(12,"Starter Catalog"),v(),M(13,$V,2,0,"button",10),v(),M(14,zV,3,0,"div",11)(15,GV,2,0,"p",12),v(),m(16,"section",13)(17,"div",14)(18,"div",15)(19,"h3",9),g(20,"MCP Server"),v(),m(21,"span",16),g(22),v()(),m(23,"button",17),k("click",function(){return r.copyClientJson()}),g(24," Copy Client JSON "),v()(),m(25,"p",18),g(26," Connect Claude Desktop, Cursor, Copilot, or VS Code to validate and publish modules or pattern rules live. "),v(),m(27,"div",19)(28,"div",20)(29,"span",21),g(30,"HTTP"),v(),m(31,"code",22),g(32),v(),m(33,"button",23),k("click",function(){return r.state.copyText("MCP HTTP URL",r.mcpHttpUrl())}),g(34," Copy "),v()(),m(35,"div",20)(36,"span",21),g(37,"Stdio"),v(),m(38,"code",22),g(39,"vex --mcp-stdio"),v(),m(40,"button",23),k("click",function(){return r.state.copyText("MCP Stdio Flag","vex --mcp-stdio")}),g(41," Copy "),v()()()(),M(42,sj,16,2,"section",24),v()()),n&2&&(p(4),z(" ",r.onboardingMode()?"Choose Starter Modules":"Modules & MCP"," "),p(4),I(!r.onboardingMode()&&r.installed().length>0?8:-1),p(5),I(r.onboardingMode()&&r.availableStarters().length>0?13:-1),p(),I(r.availableStarters().length>0?14:15),p(7),P("listening",r.mcpListening())("off",!r.mcpListening()),p(),z(" ",r.mcpListening()?"\u25CF Listening":"\u25CB Off"," "),p(10),L(r.mcpHttpUrl()),p(10),I(r.onboardingMode()?-1:42))},dependencies:[Nn,qt,kn,cn],styles:[`[_nghost-%COMP%] {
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
      }`]})};var il=["group","link","action-list","facts","segments","steps","convert","table","snippet"];var aj=(t,e)=>e.id,lj=(t,e)=>e+t;function cj(t,e){if(t&1&&(m(0,"p",11),g(1),v()),t&2){let n=b();p(),L(n.testError())}}function dj(t,e){if(t&1&&(m(0,"span",26),g(1),v()),t&2){let n=b();p(),z(" \xB7 Nests ",n.children?.length," linked card(s) ")}}function uj(t,e){if(t&1&&(m(0,"div",12)(1,"div",25)(2,"strong"),g(3,"Matched:"),v(),m(4,"span"),g(5),v(),M(6,dj,2,1,"span",26),v(),ve(7,"app-rolodex-card-shell",27),v()),t&2){let n=e,r=b();p(5),L(r.matchedRuleLabel()),p(),I(n.children?.length?6:-1),p(),re("node",n)("depth",0)}}function pj(t,e){if(t&1&&(m(0,"span",32),g(1),v()),t&2){let n=b().$implicit;p(),L(n.checksum)}}function fj(t,e){t&1&&(m(0,"span",33),g(1,"Live GET"),v())}function hj(t,e){t&1&&(m(0,"span",34),g(1,"Live MCP"),v())}function gj(t,e){if(t&1&&(m(0,"span",42),g(1),v()),t&2){let n=e.$implicit;p(),L(n)}}function mj(t,e){if(t&1){let n=j();m(0,"article",28)(1,"div",29)(2,"div",30)(3,"span",31),g(4),v(),m(5,"strong"),g(6),v(),M(7,pj,2,1,"span",32),M(8,fj,2,0,"span",33),M(9,hj,2,0,"span",34),v(),m(10,"button",35),k("click",function(){let o=E(n).$implicit,i=b();return S(i.toggleRuleEnabled(o))}),m(11,"span",36),ve(12,"span",37),v(),m(13,"span",38),g(14),v()()(),m(15,"p",39),g(16),v(),m(17,"div",40)(18,"div",41),q(19,gj,2,1,"span",42,lj),v(),m(21,"div",43)(22,"button",44),k("click",function(){let o=E(n).$implicit,i=b();return S(i.loadIntoEditor(o))}),g(23," Edit JSON "),v(),m(24,"button",45),k("click",function(){let o=E(n).$implicit,i=b();return S(i.removeRule(o))}),g(25," Delete "),v()()()()}if(t&2){let n=e.$implicit,r=b();P("disabled",!r.isRuleEnabled(n)),p(4),L(n.icon||"\u{1F50D}"),p(2),L(n.name),p(),I(n.checksum?7:-1),p(),I(n.liveHttp?8:-1),p(),I(n.liveMcp?9:-1),p(),P("on",r.isRuleEnabled(n)),T("aria-checked",r.isRuleEnabled(n))("aria-label",(r.isRuleEnabled(n)?"Disable ":"Enable ")+n.name),p(4),L(r.isRuleEnabled(n)?"On":"Off"),p(2),L(r.ruleExample(n)),p(3),Y(r.linkedEntityTargets(n)),p(5),T("aria-label","Delete rule "+n.name)}}function vj(t,e){t&1&&(m(0,"p",19),g(1,' No pattern rules loaded. Install the "Reference Number Decoders" starter module or add a custom rule below. '),v())}function bj(t,e){if(t&1&&(m(0,"code",23),g(1),v()),t&2){let n=b();p(),L(n.editingRuleId())}}function yj(t,e){t&1&&(m(0,"div",46)(1,"span",53),g(2,"Regex"),v(),m(3,"code",54),g(4),v()()),t&2&&(p(4),L(e))}function Cj(t,e){if(t&1&&(m(0,"li"),g(1),v()),t&2){let n=e.$implicit;p(),L(n)}}function xj(t,e){if(t&1&&(m(0,"ul",49),q(1,Cj,2,1,"li",null,ji),v()),t&2){let n=b(2);p(),Y(n.validationErrors())}}function _j(t,e){if(t&1&&(m(0,"p",50),g(1),v()),t&2){let n=b(2);p(),L(n.saveError())}}function wj(t,e){if(t&1){let n=j();m(0,"div",24),M(1,yj,5,1,"div",46),m(2,"label",47),g(3,"PatternRule JSON"),v(),m(4,"textarea",48),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.onDraftChange(o))}),v(),M(5,xj,3,0,"ul",49),M(6,_j,2,1,"p",50),m(7,"div",51)(8,"button",44),k("click",function(){E(n);let o=b();return S(o.resetDraft())}),g(9,"New Template"),v(),m(10,"button",52),k("click",function(){E(n);let o=b();return S(o.saveDraft())}),g(11," Save Rule "),v()()()}if(t&2){let n,r=b();p(),I((n=r.draftRegexPreview())?1:-1,n),p(3),re("ngModel",r.draftJson()),ze(),p(),I(r.validationErrors().length>0?5:-1),p(),I(r.saveError()?6:-1),p(4),re("disabled",r.validationErrors().length>0)}}var Zu=class t{patternsChanged=Hr();bridge=D(st);state=D(Ye);rules=O([]);testSample=O("");testPreview=O(null);matchedRuleLabel=O("");testError=O("");saveError=O("");draftJson=O("");editorOpen=O(!1);parsedDraft=F(()=>{let e=this.draftJson().trim();if(!e)return{rule:null,errors:["JSON cannot be empty."]};let n;try{n=JSON.parse(e)}catch(i){return{rule:null,errors:[i instanceof Error?`Invalid JSON: ${i.message}`:"Invalid JSON syntax."]}}if(!n||typeof n!="object"||Array.isArray(n))return{rule:null,errors:["PatternRule must be a JSON object."]};let r=n,o=[];if(r.id?.trim()||o.push('Missing required field "id".'),r.name?.trim()||o.push('Missing required field "name".'),r.titleTemplate?.trim()||o.push('Missing required field "titleTemplate".'),!r.regex?.trim())o.push('Missing required field "regex".');else try{new RegExp(r.regex.replace(/\(\?P<([^>]+)>/g,"(?<$1>"))}catch(i){o.push(`Invalid regex: ${i instanceof Error?i.message:"syntax error"}`)}if(r.layout&&!il.includes(r.layout)&&o.push(`Invalid layout "${r.layout}". Must be one of: ${il.join(", ")}.`),r.liveHttp){let i=r.liveHttp,s=i.urlTemplate?.trim()??"";s?/^https?:\/\//i.test(s)||o.push("liveHttp.urlTemplate must use http:// or https://."):o.push("liveHttp.urlTemplate is required."),i.trigger&&i.trigger!=="auto"&&i.trigger!=="manual"&&o.push(`Invalid liveHttp.trigger "${i.trigger}" (expected "auto" or "manual").`),typeof i.timeoutMs=="number"&&(i.timeoutMs<0||i.timeoutMs>5e3)&&o.push("liveHttp.timeoutMs must be between 0 and 5000.");let a=i.auth?.trim()??"";if(a&&!["none","gh_cli","az_devops"].includes(a)&&!/^env:[A-Z][A-Z0-9_]{0,63}$/.test(a)&&o.push(`Invalid liveHttp.auth "${a}" (allowed: none, gh_cli, az_devops, env:VAR_NAME; inline secrets forbidden).`),i.headers)for(let[c,d]of Object.entries(i.headers)){let u=c.toLowerCase();["authorization","proxy-authorization","cookie","x-api-key"].includes(u)||u.includes("token")||u.includes("secret")?o.push(`Forbidden auth header "${c}" in liveHttp.headers.`):/^(bearer |basic |ghp_|github_pat_|sk-)/i.test(String(d).trim())&&o.push(`Inline credential detected in liveHttp.headers["${c}"].`)}let l=i.resultCard?.layout;(!l||!["facts","table","steps","link"].includes(l))&&o.push("liveHttp.resultCard.layout must be one of: facts, table, steps, link.")}return{rule:o.length===0?r:null,errors:o}});validationErrors=F(()=>this.parsedDraft().errors);editingRuleId=F(()=>this.parsedDraft().rule?.id??"");draftRegexPreview=F(()=>this.parsedDraft().rule?.regex??"");constructor(){this.resetDraft()}ngOnInit(){this.refresh()}async refresh(){this.rules.set(await this.bridge.listPatternRules())}isRuleEnabled(e){return e.enabled!==!1}ruleExample(e){if(e.example?.trim())return`Example: ${e.example.trim()}`;let n=e.description?.trim()??"",r=n.match(/\(e\.g\.\s*([^)]+)\)/i);return r?.[1]?`Example: ${r[1].trim()}`:n||e.titleTemplate}linkedEntityTargets(e){let n=[];for(let r of e.linkRules??[]){let o=r.targetEntityKey||r.targetTag;o&&n.push(o)}for(let r of e.linkEntityKeys??[])r&&!n.includes(r)&&n.push(r);return n}toggleEditor(){this.editorOpen.update(e=>!e)}startNewRule(){this.resetDraft(),this.editorOpen.set(!0)}loadIntoEditor(e){this.draftJson.set(JSON.stringify(e,null,2)),this.saveError.set(""),this.editorOpen.set(!0)}onDraftChange(e){this.draftJson.set(e),this.saveError.set("")}resetDraft(){this.saveError.set(""),this.draftJson.set(JSON.stringify({id:"custom-ref",name:"Custom Reference Decoder",enabled:!0,priority:60,normalize:["trim","uppercase"],regex:"^(?P<prefix>REF)-(?P<branch>[A-Z]{3})-(?P<num>\\d{6})$",titleTemplate:"Reference \xB7 {{prefix}}-{{branch}}-{{num}}",layout:"segments",icon:"\u{1F9E9}",defaultExpanded:!0,chips:[{label:"REF",tone:"blue"},{label:"Valid \u2713",tone:"green"},{label:"Origin: {{branch}}",tone:"neutral"}],segments:[{value:"{{prefix}}",role:"TYPE",meaning:"Standard Ref",tone:"blue"},{value:"{{branch}}",role:"BRANCH",meaning:"Origin {{branch}}",tone:"amber"},{value:"{{num}}",role:"SEQUENCE",meaning:"Record #",tone:"green"}],explanationTemplate:"Structured reference linking record {{num}} directly to branch {{branch}}.",linkRules:[{targetEntityKey:"loc:{{branch}}",autoExpand:!0,nestChildren:!0,maxDepth:2}]},null,2))}async toggleRuleEnabled(e){let n=!this.isRuleEnabled(e),r=await this.bridge.upsertPatternRule({...e,enabled:n});this.rules.set(r),this.patternsChanged.emit(),this.state.showToast(`Pattern "${e.name}" ${n?"enabled":"disabled"}`,"info")}async saveDraft(){let{rule:e,errors:n}=this.parsedDraft();if(!(!e||n.length>0))try{let r=await this.bridge.upsertPatternRule(e);this.rules.set(r),this.saveError.set(""),this.patternsChanged.emit(),this.state.showToast(`Saved pattern rule "${e.name||e.id}"`,"info")}catch(r){this.saveError.set(r instanceof Error?r.message:"Failed to save PatternRule")}}async removeRule(e){let n=await this.bridge.deletePatternRule(e.id);this.rules.set(n),this.patternsChanged.emit(),this.state.showToast(`Deleted pattern rule "${e.id}"`,"info")}async runTest(){this.testError.set(""),this.testPreview.set(null),this.matchedRuleLabel.set("");let e=this.testSample().trim();if(!e){this.testError.set("Enter a sample ID to test.");return}try{let n=[],r=this.parsedDraft().rule;this.editorOpen()&&r&&n.push(r);let o=[...this.rules()].filter(i=>this.isRuleEnabled(i)).sort((i,s)=>(s.priority??0)-(i.priority??0));for(let i of o)n.some(s=>s.id===i.id)||n.push(i);!this.editorOpen()&&r&&!n.some(i=>i.id===r.id)&&n.push(r);for(let i of n){let s=await this.bridge.testPatternRule(i,e);if(s){this.matchedRuleLabel.set(`${i.name} (${i.id})`),this.testPreview.set({...s,defaultExpanded:!0,pinnable:!1});return}}this.testError.set(`No active pattern rule matched "${e}"`)}catch(n){this.testError.set(n instanceof Error?n.message:"Test failed")}}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-patterns-panel"]],outputs:{patternsChanged:"patternsChanged"},decls:35,vars:10,consts:[["aria-labelledby","patterns-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","patterns-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"panel-body"],["aria-label","Live Pattern Tester",1,"section-block","live-test-card"],["for","pattern-test-input",1,"section-heading"],[1,"tester-row"],["id","pattern-test-input","type","text","placeholder","Test an ID, e.g. MSCU1234565 or 176-12345675",1,"tester-input","font-mono",3,"ngModelChange","keydown.enter","ngModel"],["type","button",1,"primary-btn",3,"click"],[1,"err-msg"],[1,"preview-wrap"],["aria-label","Pattern Rules",1,"section-block"],[1,"section-head-row"],[1,"section-heading"],["type","button",1,"mini-btn","accent",3,"click"],[1,"rule-list"],[1,"rule-card",3,"disabled"],[1,"empty-note"],["aria-label","Pattern JSON Editor",1,"section-block","editor-disclosure"],["type","button",1,"disclosure-trigger",3,"click"],["aria-hidden","true",1,"disclosure-chevron"],[1,"editing-id","font-mono"],[1,"editor-panel"],[1,"preview-banner"],[1,"preview-sub"],[3,"node","depth"],[1,"rule-card"],[1,"rule-row-1"],[1,"rule-title"],["aria-hidden","true"],[1,"badge-green"],[1,"badge-blue"],[1,"badge-amber"],["type","button","role","switch",1,"switch-btn",3,"click"],["aria-hidden","true",1,"switch-track"],[1,"switch-thumb"],[1,"switch-text"],[1,"rule-example"],[1,"rule-row-3"],[1,"link-pills"],[1,"link-pill","font-mono"],[1,"rule-actions"],["type","button",1,"mini-btn",3,"click"],["type","button",1,"mini-btn","danger",3,"click"],[1,"regex-preview"],["for","pattern-json-editor",1,"visually-hidden"],["id","pattern-json-editor","rows","9","spellcheck","false",1,"json-editor","font-mono",3,"ngModelChange","ngModel"],["role","alert",1,"validation-errors"],["role","alert",1,"err-msg"],[1,"editor-footer"],["type","button",1,"primary-btn",3,"click","disabled"],[1,"regex-lbl"],[1,"regex-code","font-mono"]],template:function(n,r){if(n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4," Pattern Rules "),v(),m(5,"p",4),g(6," Test tracking numbers and IDs live, toggle active decoders, or edit rule JSON (~/.vex/patterns/). "),v()()(),m(7,"div",5)(8,"section",6)(9,"label",7),g(10,"Live Test"),v(),m(11,"div",8)(12,"input",9),Ue(),k("ngModelChange",function(i){return r.testSample.set(i)})("keydown.enter",function(){return r.runTest()}),v(),m(13,"button",10),k("click",function(){return r.runTest()}),g(14,"Test"),v()(),M(15,cj,2,1,"p",11),M(16,uj,8,4,"div",12),v(),m(17,"section",13)(18,"div",14)(19,"h3",15),g(20),v(),m(21,"button",16),k("click",function(){return r.startNewRule()}),g(22," + New Rule "),v()(),m(23,"div",17),q(24,mj,26,14,"article",18,aj),M(26,vj,2,0,"p",19),v()(),m(27,"section",20)(28,"button",21),k("click",function(){return r.toggleEditor()}),m(29,"span",22),g(30,"\u25B8"),v(),m(31,"span",15),g(32,"Edit JSON"),v(),M(33,bj,2,1,"code",23),v(),M(34,wj,12,5,"div",24),v()()()),n&2){let o;p(12),re("ngModel",r.testSample()),ze(),p(3),I(r.testError()?15:-1),p(),I((o=r.testPreview())?16:-1,o),p(4),z("Pattern Rules (",r.rules().length,")"),p(4),Y(r.rules()),p(2),I(r.rules().length===0?26:-1),p(2),T("aria-expanded",r.editorOpen()),p(),P("open",r.editorOpen()),p(4),I(r.editingRuleId()?33:-1),p(),I(r.editorOpen()?34:-1)}},dependencies:[Nn,qt,kn,cn,Wr],styles:[`[_nghost-%COMP%] {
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
      }`]})};function Dj(t,e){if(t&1&&(m(0,"option",19),g(1),v()),t&2){let n=e.$implicit;re("value",n),p(),L(n)}}function Ej(t,e){if(t&1){let n=j();m(0,"div",12)(1,"label",27),g(2,"Target URL"),v(),m(3,"input",28),Ue(),k("ngModelChange",function(o){E(n);let i=b(2);return S(i.cardUrl.set(o))}),v()()}if(t&2){let n=b(2);p(3),re("ngModel",n.cardUrl()),ze()}}function Sj(t,e){if(t&1){let n=j();m(0,"div",11)(1,"div",12)(2,"label",29),g(3,"Language"),v(),m(4,"input",30),Ue(),k("ngModelChange",function(o){E(n);let i=b(2);return S(i.snippetLang.set(o))}),v()()(),m(5,"div",12)(6,"label",31),g(7,"Snippet Body"),v(),m(8,"textarea",32),Ue(),k("ngModelChange",function(o){E(n);let i=b(2);return S(i.snippetBody.set(o))}),v()()}if(t&2){let n=b(2);p(4),re("ngModel",n.snippetLang()),ze(),p(4),re("placeholder",n.snippetPlaceholder)("ngModel",n.snippetBody()),ze()}}function Mj(t,e){if(t&1){let n=j();m(0,"div",12)(1,"label",33),g(2,"Layout Data JSON"),v(),m(3,"textarea",34),Ue(),k("ngModelChange",function(o){E(n);let i=b(2);return S(i.cardDataJson.set(o))}),v()()}if(t&2){let n=b(2);p(3),re("ngModel",n.cardDataJson()),ze()}}function Ij(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=b(2);p(),L(n.cardError())}}function kj(t,e){if(t&1){let n=j();m(0,"form",10),k("ngSubmit",function(){E(n);let o=b();return S(o.saveCard())}),m(1,"div",11)(2,"div",12)(3,"label",13),g(4,"Title"),v(),m(5,"input",14),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.cardTitle.set(o))}),v()(),m(6,"div",12)(7,"label",15),g(8,"Collection"),v(),m(9,"input",16),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.cardCollection.set(o))}),v()(),m(10,"div",12)(11,"label",17),g(12,"Layout"),v(),m(13,"select",18),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.onLayoutChange(o))}),q(14,Dj,2,2,"option",19,ji),v()(),m(16,"div",12)(17,"label",20),g(18,"Icon"),v(),m(19,"input",21),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.cardIcon.set(o))}),v()()(),m(20,"div",12)(21,"label",22),g(22,"Tags (comma-separated)"),v(),m(23,"input",23),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.cardTags.set(o))}),v()(),M(24,Ej,4,1,"div",12)(25,Sj,9,3)(26,Mj,4,1,"div",12),M(27,Ij,2,1,"p",24),m(28,"div",25)(29,"button",26),g(30),v()()()}if(t&2){let n=b();p(5),re("ngModel",n.cardTitle()),ze(),p(4),re("ngModel",n.cardCollection()),ze(),p(4),re("ngModel",n.cardLayout()),ze(),p(),Y(n.layouts),p(5),re("ngModel",n.cardIcon()),ze(),p(4),re("ngModel",n.cardTags()),ze(),p(),I(n.cardLayout()==="link"?24:n.cardLayout()==="snippet"?25:26),p(3),I(n.cardError()?27:-1),p(2),re("disabled",n.saving()||!n.canSaveCard()),p(),z(" ",n.saving()?"Saving\u2026":"Save Card"," ")}}function Nj(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=b(2);p(),L(n.moduleError())}}function Tj(t,e){if(t&1){let n=j();m(0,"section",8)(1,"div",35)(2,"label",36),g(3,"Module Manifest JSON (~/.vex/modules/)"),v(),m(4,"button",37),k("click",function(){E(n);let o=b();return S(o.resetModuleDraft())}),g(5,"Load Example"),v()(),m(6,"textarea",38),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.moduleJson.set(o))}),v(),M(7,Nj,2,1,"p",24),m(8,"div",25)(9,"button",39),k("click",function(){E(n);let o=b();return S(o.saveModule())}),g(10),v()()()}if(t&2){let n=b();p(6),re("ngModel",n.moduleJson()),ze(),p(),I(n.moduleError()?7:-1),p(2),re("disabled",n.saving()),p(),z(" ",n.saving()?"Importing\u2026":"Validate & Import Module"," ")}}function Aj(t,e){if(t&1&&(m(0,"p",24),g(1),v()),t&2){let n=b(2);p(),L(n.patternError())}}function Oj(t,e){if(t&1){let n=j();m(0,"section",9)(1,"div",35)(2,"label",40),g(3,"PatternRule JSON (~/.vex/patterns/)"),v(),m(4,"button",37),k("click",function(){E(n);let o=b();return S(o.resetPatternDraft())}),g(5,"Load Example"),v()(),m(6,"textarea",41),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.patternJson.set(o))}),v(),M(7,Aj,2,1,"p",24),m(8,"div",25)(9,"button",39),k("click",function(){E(n);let o=b();return S(o.savePattern())}),g(10),v()()()}if(t&2){let n=b();p(6),re("ngModel",n.patternJson()),ze(),p(),I(n.patternError()?7:-1),p(2),re("disabled",n.saving()),p(),z(" ",n.saving()?"Saving\u2026":"Save Pattern Rule"," ")}}var nM=JSON.stringify({id:"my-team-links",name:"My Team Links",category:"Workspace",description:"Editable team bookmarks and reference snippets.",icon:"\u{1F9ED}",version:"1.0.0",defaultEnabled:!0,cards:[{title:"Engineering Runbook",collection:"workspace",layout:"link",icon:"\u{1F4D8}",chips:[{label:"Runbook",tone:"blue"}],data:{url:"https://example.com/runbook"}}]},null,2),rM=JSON.stringify({id:"ticket-ref",name:"Support Ticket Decoder",enabled:!0,priority:60,normalize:["trim","uppercase"],regex:"^(?P<proj>[A-Z]{2,5})-(?P<num>\\d{3,6})$",titleTemplate:"Ticket \xB7 {{proj}}-{{num}}",layout:"segments",icon:"\u{1F3AB}",defaultExpanded:!0,chips:[{label:"{{proj}}",tone:"blue"},{label:"Ticket",tone:"neutral"}],segments:[{value:"{{proj}}",role:"PROJECT",meaning:"Team prefix",tone:"blue"},{value:"{{num}}",role:"NUMBER",meaning:"Issue sequence",tone:"green"}],explanationTemplate:"Structured ticket reference {{proj}}-{{num}}."},null,2),Ku=class t{catalogChanged=Hr();bridge=D(st);state=D(Ye);layouts=il;snippetPlaceholder="kubectl get pods -n {{namespace}}";mode=O("card");saving=O(!1);cardTitle=O("");cardCollection=O("bookmarks");cardLayout=O("link");cardIcon=O("\u{1F310}");cardTags=O("");cardUrl=O("");snippetLang=O("bash");snippetBody=O("");cardDataJson=O(JSON.stringify({summary:"Quick reference",facts:[{label:"Key",value:"Value",copyable:!0}]},null,2));cardError=O("");moduleJson=O(nM);moduleError=O("");patternJson=O(rM);patternError=O("");canSaveCard=F(()=>!this.cardTitle().trim()||!this.cardCollection().trim()?!1:this.cardLayout()==="link"?!!this.cardUrl().trim():this.cardLayout()==="snippet"?!!this.snippetBody().trim():!!this.cardDataJson().trim());onLayoutChange(e){this.cardLayout.set(e),this.cardError.set("");let r={group:{meta:{}},facts:{summary:"",facts:[{label:"Key",value:"Value",copyable:!0}]},"action-list":{rows:[{primary:"Primary Item",actions:[{label:"Copy",type:"copy",value:"value"}]}]},steps:{steps:[{label:"Step 1"},{label:"Step 2"}],activeStep:0,summary:"Workflow overview"},table:{columns:["Column A","Column B"],rows:[["Row 1","Value 1"]]},segments:{segments:[{value:"ABC",role:"PREFIX",meaning:"Example",tone:"blue"}],explanation:"Token breakdown."},convert:{input:"1 unit",output:"2 units"}}[e];r&&this.cardDataJson.set(JSON.stringify(r,null,2))}async saveCard(){this.cardError.set("");let e=this.cardTitle().trim(),n=this.cardCollection().trim(),r=this.cardLayout();if(!e||!n){this.cardError.set("Title and collection are required.");return}let o;if(r==="link"){let a=this.cardUrl().trim();if(!/^https?:\/\//i.test(a)){this.cardError.set("Target URL must start with http:// or https://.");return}o={url:a}}else if(r==="snippet"){let a=this.snippetBody().trim();if(!a){this.cardError.set("Snippet body cannot be empty.");return}o={language:this.snippetLang().trim()||"text",body:a}}else try{let a=JSON.parse(this.cardDataJson());if(!a||typeof a!="object"||Array.isArray(a)){this.cardError.set("Layout data must be a JSON object.");return}o=a}catch(a){this.cardError.set(a instanceof Error?a.message:"Invalid JSON payload");return}let i=this.cardTags().split(",").map(a=>a.trim()).filter(Boolean),s={title:e,collection:n,layout:r,icon:this.cardIcon().trim()||"\u{1F4C4}",tags:i,data:o};this.saving.set(!0);try{await this.bridge.upsertCard(s),this.state.showToast(`Saved card "${e}"`,"info"),this.cardTitle.set(""),this.cardUrl.set(""),this.snippetBody.set(""),this.catalogChanged.emit()}catch(a){this.cardError.set(a instanceof Error?a.message:"Failed to save card")}finally{this.saving.set(!1)}}resetModuleDraft(){this.moduleJson.set(nM),this.moduleError.set("")}async saveModule(){this.moduleError.set("");let e=this.moduleJson().trim();if(!e){this.moduleError.set("Module JSON cannot be empty.");return}try{JSON.parse(e)}catch(n){this.moduleError.set(n instanceof Error?n.message:"Invalid JSON syntax");return}this.saving.set(!0);try{let n=await this.bridge.importModuleJSON(e);this.state.showToast(`Imported module "${n?.name||"Custom Module"}"`,"info"),this.catalogChanged.emit()}catch(n){this.moduleError.set(n instanceof Error?n.message:"Module validation failed")}finally{this.saving.set(!1)}}resetPatternDraft(){this.patternJson.set(rM),this.patternError.set("")}async savePattern(){this.patternError.set("");let e;try{e=JSON.parse(this.patternJson())}catch(n){this.patternError.set(n instanceof Error?n.message:"Invalid JSON syntax");return}if(!e?.id?.trim()||!e?.regex?.trim()||!e?.titleTemplate?.trim()){this.patternError.set("PatternRule requires id, regex, and titleTemplate.");return}this.saving.set(!0);try{await this.bridge.upsertPatternRule(e),this.state.showToast(`Saved pattern rule "${e.name||e.id}"`,"info"),this.catalogChanged.emit()}catch(n){this.patternError.set(n instanceof Error?n.message:"Failed to save PatternRule")}finally{this.saving.set(!1)}}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-studio-create-panel"]],outputs:{catalogChanged:"catalogChanged"},decls:17,vars:10,consts:[["aria-labelledby","create-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","create-panel-title",1,"panel-title"],[1,"panel-sub"],["role","tablist","aria-label","Creation type",1,"mode-tabs"],["type","button","role","tab",1,"mode-tab",3,"click"],[1,"author-card"],["aria-label","Import Module JSON",1,"author-card"],["aria-label","Create Pattern Rule",1,"author-card"],[1,"author-card",3,"ngSubmit"],[1,"field-grid"],[1,"field"],["for","create-card-title",1,"field-label"],["id","create-card-title","name","title","type","text","placeholder","e.g. Production Grafana Dashboard","required","",1,"text-input",3,"ngModelChange","ngModel"],["for","create-card-collection",1,"field-label"],["id","create-card-collection","name","collection","type","text","placeholder","e.g. bookmarks","required","",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-card-layout",1,"field-label"],["id","create-card-layout","name","layout",1,"text-input",3,"ngModelChange","ngModel"],[3,"value"],["for","create-card-icon",1,"field-label"],["id","create-card-icon","name","icon","type","text","placeholder","e.g. \u{1F310}",1,"text-input",3,"ngModelChange","ngModel"],["for","create-card-tags",1,"field-label"],["id","create-card-tags","name","tags","type","text","placeholder","ops, dashboards, metrics",1,"text-input",3,"ngModelChange","ngModel"],["role","alert",1,"err-msg"],[1,"action-bar"],["type","submit",1,"primary-btn",3,"disabled"],["for","create-card-url",1,"field-label"],["id","create-card-url","name","url","type","url","placeholder","https://example.com","required","",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-snippet-lang",1,"field-label"],["id","create-snippet-lang","name","language","type","text","placeholder","bash",1,"text-input","font-mono",3,"ngModelChange","ngModel"],["for","create-snippet-body",1,"field-label"],["id","create-snippet-body","name","snippetBody","rows","6",1,"code-input","font-mono",3,"ngModelChange","placeholder","ngModel"],["for","create-card-data",1,"field-label"],["id","create-card-data","name","cardData","rows","8",1,"code-input","font-mono",3,"ngModelChange","ngModel"],[1,"field-head"],["for","create-module-json",1,"field-label"],["type","button",1,"mini-btn",3,"click"],["id","create-module-json","rows","14",1,"code-input","font-mono",3,"ngModelChange","ngModel"],["type","button",1,"primary-btn",3,"click","disabled"],["for","create-pattern-json",1,"field-label"],["id","create-pattern-json","rows","14",1,"code-input","font-mono",3,"ngModelChange","ngModel"]],template:function(n,r){n&1&&(m(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4,"Create / Author"),v(),m(5,"p",4),g(6," Author individual cards, import strict 9-layout module packs, or register custom pattern rules. Changes index immediately and sync to the Search HUD. "),v()()(),m(7,"div",5)(8,"button",6),k("click",function(){return r.mode.set("card")}),g(9," New Card "),v(),m(10,"button",6),k("click",function(){return r.mode.set("module")}),g(11," New Module JSON "),v(),m(12,"button",6),k("click",function(){return r.mode.set("pattern")}),g(13," New Pattern Rule "),v()(),M(14,kj,31,9,"form",7)(15,Tj,11,4,"section",8)(16,Oj,11,4,"section",9),v()),n&2&&(p(8),P("is-active",r.mode()==="card"),T("aria-selected",r.mode()==="card"),p(2),P("is-active",r.mode()==="module"),T("aria-selected",r.mode()==="module"),p(2),P("is-active",r.mode()==="pattern"),T("aria-selected",r.mode()==="pattern"),p(2),I(r.mode()==="card"?14:r.mode()==="module"?15:16))},dependencies:[Nn,Iu,Tu,Ou,qt,Ki,kn,Su,Vo,cn,Zi],styles:[`[_nghost-%COMP%] {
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
      }`]})};var Pj=(t,e)=>e.size,Rj=(t,e)=>e.value;function Fj(t,e){if(t&1){let n=j();x(0,"button",28),ae("click",function(){let o=E(n).$implicit,i=b();return S(i.selectUISize(o.size))}),g(1),_()}if(t&2){let n=e.$implicit,r=b();P("is-active",r.state.uiSize()===n.size),Fo("title",n.label),T("aria-checked",r.state.uiSize()===n.size),p(),z(" ",n.size," ")}}function Lj(t,e){if(t&1){let n=j();x(0,"button",13),ae("click",function(){let o=E(n).$implicit,i=b();return S(i.selectTheme(o.value))}),g(1),_()}if(t&2){let n=e.$implicit,r=b();P("is-active",r.state.themePreference()===n.value),T("aria-checked",r.state.themePreference()===n.value),p(),z(" ",n.label," ")}}var Qu=class t{bridge=D(st);state=D(Ye);launchAtLogin=O(!1);uiSizeOptions=[{size:460,label:"Compact (460px)"},{size:480,label:"Standard (480px)"},{size:560,label:"Comfy (560px)"},{size:620,label:"Wide (620px)"}];themeOptions=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];cachedPrefs={onboardingCompleted:!0,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1};ngOnInit(){this.refresh()}async refresh(){let[e,n]=await Promise.all([this.bridge.getUserPrefs(),typeof this.bridge.getLaunchAtLogin=="function"?this.bridge.getLaunchAtLogin():Promise.resolve(!1)]);this.cachedPrefs={...this.cachedPrefs,...e},this.state.hydrateFromPrefs(this.cachedPrefs),this.launchAtLogin.set(n)}selectHUDStyle(e){this.state.setHUDStyle(e),this.persistPatch({hudStyle:e})}selectUISize(e){Ji.includes(e)&&(this.state.setUISize(e),this.persistPatch({uiSize:e}))}selectBottomCascade(e){this.state.setBottomCascadeDirection(e),this.persistPatch({bottomCascadeDirection:e})}selectTheme(e){this.state.setThemePreference(e),this.persistPatch({theme:e})}selectAnimations(e){this.state.setAnimationsEnabled(e),this.persistPatch({animationsEnabled:e})}toggleStayAwake(){let e=!this.state.stayAwake();this.state.setStayAwake(e),this.cachedPrefs={...this.cachedPrefs,stayAwake:e},this.bridge.setStayAwake?.(e)}async toggleLaunchAtLogin(){let e=!this.launchAtLogin(),n=await this.bridge.setLaunchAtLogin(e);this.launchAtLogin.set(n),this.cachedPrefs={...this.cachedPrefs,launchAtLogin:n}}persistPatch(e){this.cachedPrefs={...this.cachedPrefs,...e},this.bridge.setUserPrefs?.(this.cachedPrefs)}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-studio-preferences-panel"]],decls:94,vars:26,consts:[["aria-labelledby","prefs-panel-title",1,"studio-panel"],[1,"panel-header"],[1,"header-copy"],["id","prefs-panel-title",1,"panel-title"],[1,"panel-sub"],[1,"prefs-sections"],["aria-label","Search HUD Presentation",1,"pref-card"],[1,"card-heading"],[1,"pref-row"],[1,"pref-copy"],[1,"pref-label"],[1,"pref-desc"],["role","radiogroup","aria-label","HUD Style",1,"segmented-control"],["type","button","role","radio",1,"seg-btn",3,"click"],["role","separator",1,"pref-divider"],["role","radiogroup","aria-label","HUD Width",1,"segmented-control","size-group"],["type","button","role","radio",1,"seg-btn",3,"is-active","title"],["role","radiogroup","aria-label","Bottom-Anchor Cascade Direction",1,"segmented-control"],["aria-label","Appearance and Motion",1,"pref-card"],["role","radiogroup","aria-label","Theme",1,"segmented-control"],["type","button","role","radio",1,"seg-btn",3,"is-active"],["role","radiogroup","aria-label","Animations",1,"segmented-control","compact-group"],["aria-label","Desktop Behavior",1,"pref-card"],["type","button","role","switch","aria-label","Stay Awake Default",1,"switch-btn",3,"click"],["aria-hidden","true",1,"switch-track"],[1,"switch-thumb"],[1,"switch-label"],["type","button","role","switch","aria-label","Launch at Login",1,"switch-btn",3,"click"],["type","button","role","radio",1,"seg-btn",3,"click","title"]],template:function(n,r){n&1&&(x(0,"div",0)(1,"header",1)(2,"div",2)(3,"h2",3),g(4,"Preferences"),_(),x(5,"p",4),g(6," Customize the Search HUD presentation style, width, anchoring behavior, theme, and startup defaults. All changes apply immediately to the Search HUD. "),_()()(),x(7,"div",5)(8,"section",6)(9,"h3",7),g(10,"Search HUD Presentation"),_(),x(11,"div",8)(12,"div",9)(13,"div",10),g(14,"HUD Style"),_(),x(15,"div",11),g(16," Choose between the classic boxed Rolodex or the borderless Floating Notification Stack. "),_()(),x(17,"div",12)(18,"button",13),ae("click",function(){return r.selectHUDStyle("classic")}),g(19," Classic "),_(),x(20,"button",13),ae("click",function(){return r.selectHUDStyle("floating-deck")}),g(21," Floating Deck "),_()()(),Ct(22,"div",14),x(23,"div",8)(24,"div",9)(25,"div",10),g(26,"HUD Width"),_(),x(27,"div",11),g(28," Width preset applied to the Search HUD in both Classic and Floating Deck modes. "),_()(),x(29,"div",15),q(30,Fj,2,5,"button",16,Pj),_()(),Ct(32,"div",14),x(33,"div",8)(34,"div",9)(35,"div",10),g(36,"Bottom-Anchor Cascade Direction"),_(),x(37,"div",11),g(38," When invoked from a bottom taskbar tray, choose whether top matches stack upward from the bar or read top-to-bottom. "),_()(),x(39,"div",17)(40,"button",13),ae("click",function(){return r.selectBottomCascade("up")}),g(41," Cascade Up "),_(),x(42,"button",13),ae("click",function(){return r.selectBottomCascade("down")}),g(43," Cascade Down "),_()()()(),x(44,"section",18)(45,"h3",7),g(46,"Appearance & Motion"),_(),x(47,"div",8)(48,"div",9)(49,"div",10),g(50,"Theme"),_(),x(51,"div",11),g(52,"Follow OS appearance automatically or lock Light / Dark mode."),_()(),x(53,"div",19),q(54,Lj,2,4,"button",20,Rj),_()(),Ct(56,"div",14),x(57,"div",8)(58,"div",9)(59,"div",10),g(60,"Animations"),_(),x(61,"div",11),g(62," Disable spring transitions and Floating Deck fanning (renders resting cards cleanly unstacked). "),_()(),x(63,"div",21)(64,"button",13),ae("click",function(){return r.selectAnimations(!0)}),g(65," On "),_(),x(66,"button",13),ae("click",function(){return r.selectAnimations(!1)}),g(67," Off "),_()()()(),x(68,"section",22)(69,"h3",7),g(70,"Desktop Behavior"),_(),x(71,"div",8)(72,"div",9)(73,"div",10),g(74,"Stay Awake Default"),_(),x(75,"div",11),g(76," Keep the Search HUD open on top when focus moves to another application. "),_()(),x(77,"button",23),ae("click",function(){return r.toggleStayAwake()}),x(78,"span",24),Ct(79,"span",25),_(),x(80,"span",26),g(81),_()()(),Ct(82,"div",14),x(83,"div",8)(84,"div",9)(85,"div",10),g(86,"Launch at Login"),_(),x(87,"div",11),g(88,"Start Vex in the system tray automatically when you sign in."),_()(),x(89,"button",27),ae("click",function(){return r.toggleLaunchAtLogin()}),x(90,"span",24),Ct(91,"span",25),_(),x(92,"span",26),g(93),_()()()()()()),n&2&&(p(18),P("is-active",r.state.hudStyle()==="classic"),T("aria-checked",r.state.hudStyle()==="classic"),p(2),P("is-active",r.state.hudStyle()==="floating-deck"),T("aria-checked",r.state.hudStyle()==="floating-deck"),p(10),Y(r.uiSizeOptions),p(10),P("is-active",r.state.bottomCascadeDirection()==="up"),T("aria-checked",r.state.bottomCascadeDirection()==="up"),p(2),P("is-active",r.state.bottomCascadeDirection()==="down"),T("aria-checked",r.state.bottomCascadeDirection()==="down"),p(12),Y(r.themeOptions),p(10),P("is-active",r.state.animationsEnabled()),T("aria-checked",r.state.animationsEnabled()),p(2),P("is-active",!r.state.animationsEnabled()),T("aria-checked",!r.state.animationsEnabled()),p(11),P("is-on",r.state.stayAwake()),T("aria-checked",r.state.stayAwake()),p(4),L(r.state.stayAwake()?"On":"Off"),p(8),P("is-on",r.launchAtLogin()),T("aria-checked",r.launchAtLogin()),p(4),L(r.launchAtLogin()?"On":"Off"))},styles:[`[_nghost-%COMP%] {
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
      }`]})};var Vj=["popoverEl"],jj=(t,e)=>e.id;function Bj(t,e){if(t&1){let n=j();x(0,"div",4)(1,"span",5),g(2),_(),x(3,"button",6),ae("click",function(){let o=E(n).$implicit,i=b();return S(i.state.dismissToast(o.id))}),g(4," Close "),_()()}if(t&2){let n=e.$implicit;T("data-tone",n.tone),p(2),L(n.text)}}var Xi=class t{state=D(Ye);popoverEl=Wt("popoverEl");constructor(){Sr(()=>{let e=this.state.toasts().length>0,n=this.popoverEl()?.nativeElement;if(n)if(typeof n.showPopover=="function"&&typeof n.hidePopover=="function")try{e&&!n.matches(":popover-open")?n.showPopover():!e&&n.matches(":popover-open")&&n.hidePopover()}catch{}else n.classList.toggle(":popover-open",e)})}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-toast-region"]],viewQuery:function(n,r){n&1&&on(r.popoverEl,Vj,5),n&2&&Mn()},decls:8,vars:1,consts:[["popoverEl",""],[1,"visually-hidden"],["aria-live","polite","aria-atomic","true",1,"visually-hidden"],["popover","manual","role","region","aria-label","Notifications",1,"toast-stack"],[1,"toast-item"],[1,"toast-text"],["type","button","aria-label","Close notification",1,"toast-close",3,"click"]],template:function(n,r){n&1&&(x(0,"p",1),g(1,"Status notifications"),_(),x(2,"div",2),g(3),_(),x(4,"div",3,0),q(6,Bj,5,2,"div",4,jj),_()),n&2&&(p(3),z(" ",r.state.liveAnnouncement()," "),p(3),Y(r.state.toasts()))},styles:[`.toast-stack[_ngcontent-%COMP%] {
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
      }`]})};var Hj=["modulesPanel"],$j=["patternsPanel"],Uj=["prefsPanel"];function zj(t,e){if(t&1){let n=j();m(0,"app-modules-panel",15,0),k("modulesChanged",function(){E(n);let o=b();return S(o.onCatalogChanged())}),v()}if(t&2){let n=b();re("onboardingMode",n.onboardingMode())}}function Gj(t,e){if(t&1){let n=j();m(0,"app-patterns-panel",16,1),k("patternsChanged",function(){E(n);let o=b();return S(o.onCatalogChanged())}),v()}}function Wj(t,e){if(t&1){let n=j();m(0,"app-studio-create-panel",17),k("catalogChanged",function(){E(n);let o=b();return S(o.onCatalogChanged())}),v()}}function qj(t,e){t&1&&ve(0,"app-studio-preferences-panel",null,2)}var Ju=class t{bridge=D(st);state=D(Ye);destroyRef=D(Ee);activeSection=O(this.resolveInitialSection());onboardingMode=O(!1);appVersion=O("0.2.0");modulesCount=O(0);patternsCount=O(0);modulesPanel=Wt("modulesPanel");patternsPanel=Wt("patternsPanel");prefsPanel=Wt("prefsPanel");ngOnInit(){this.setupLiveEvents(),this.hydrateStudio()}async hydrateStudio(){let[e,n]=await Promise.all([this.bridge.getAppInfo(),this.bridge.getUserPrefs()]);this.appVersion.set(e.version||"0.2.0"),this.state.hydrateFromPrefs(n),this.onboardingMode.set(!n.onboardingCompleted),await this.refreshCounts()}selectSection(e){this.activeSection.set(e)}async onCatalogChanged(){await this.refreshCounts()}async refreshCounts(){try{let[e,n]=await Promise.all([this.bridge.listModules(),this.bridge.listPatternRules()]);this.modulesCount.set(e.length),this.patternsCount.set(n.filter(r=>r.enabled!==!1).length),e.length>0&&this.onboardingMode.set(!1)}catch{}}setupLiveEvents(){if(typeof this.bridge.onEvent!="function")return;let e=this.bridge.onEvent("vex:studio-section",i=>{this.activeSection.set(this.normalizeSection(i)),this.refreshCounts()}),n=this.bridge.onEvent("vex:prefs-changed",i=>{i&&typeof i=="object"&&(this.state.hydrateFromPrefs(i),this.prefsPanel()?.refresh())}),r=this.bridge.onEvent("vex:stay-awake-changed",i=>{typeof i=="boolean"&&this.state.setStayAwake(i)}),o=this.bridge.onEvent("vex:catalog-changed",()=>{this.refreshCounts(),this.modulesPanel()?.refresh(),this.patternsPanel()?.refresh()});this.destroyRef.onDestroy(()=>{e(),n(),r(),o()})}resolveInitialSection(){if(typeof window>"u")return"preferences";let n=new URLSearchParams(window.location.search).get("section");if(n)return this.normalizeSection(n);let r=window.location.hash.replace(/^#\/?/,"");return r.startsWith("studio/")?this.normalizeSection(r.slice(7)):"preferences"}normalizeSection(e){let n=(e??"").toLowerCase().trim();return n==="modules"?"modules":n==="patterns"?"patterns":n==="create"||n==="author"?"create":"preferences"}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-studio-shell"]],viewQuery:function(n,r){n&1&&on(r.modulesPanel,Hj,5)(r.patternsPanel,$j,5)(r.prefsPanel,Uj,5),n&2&&Mn(3)},decls:33,vars:16,consts:[["modulesPanel",""],["patternsPanel",""],["prefsPanel",""],[1,"studio-layout"],["aria-label","Vex Studio navigation",1,"studio-sidebar"],[1,"studio-brand"],[1,"brand-title"],[1,"brand-version","font-mono"],["role","tablist","aria-label","Studio sections","aria-orientation","vertical",1,"studio-nav"],["type","button","role","tab",1,"nav-item",3,"click"],[1,"nav-badge","font-mono"],[1,"sidebar-footer"],[1,"sync-note"],["role","tabpanel",1,"studio-content"],[3,"onboardingMode"],[3,"modulesChanged","onboardingMode"],[3,"patternsChanged"],[3,"catalogChanged"]],template:function(n,r){if(n&1&&(m(0,"div",3)(1,"aside",4)(2,"div",5)(3,"h1",6),g(4,"Vex Studio"),v(),m(5,"span",7),g(6),v()(),m(7,"nav",8)(8,"button",9),k("click",function(){return r.selectSection("modules")}),m(9,"span"),g(10,"Modules & MCP"),v(),m(11,"span",10),g(12),v()(),m(13,"button",9),k("click",function(){return r.selectSection("patterns")}),m(14,"span"),g(15,"Pattern Rules"),v(),m(16,"span",10),g(17),v()(),m(18,"button",9),k("click",function(){return r.selectSection("create")}),m(19,"span"),g(20,"Create / Author"),v()(),m(21,"button",9),k("click",function(){return r.selectSection("preferences")}),m(22,"span"),g(23,"Preferences"),v()()(),m(24,"div",11)(25,"div",12),g(26,"Changes sync live to the Search HUD."),v()()(),m(27,"main",13),M(28,zj,2,1,"app-modules-panel",14)(29,Gj,2,0,"app-patterns-panel")(30,Wj,1,0,"app-studio-create-panel")(31,qj,2,0,"app-studio-preferences-panel"),v()(),ve(32,"app-toast-region")),n&2){let o;p(6),z("v",r.appVersion()),p(2),P("is-active",r.activeSection()==="modules"),T("aria-selected",r.activeSection()==="modules"),p(4),L(r.modulesCount()),p(),P("is-active",r.activeSection()==="patterns"),T("aria-selected",r.activeSection()==="patterns"),p(4),L(r.patternsCount()),p(),P("is-active",r.activeSection()==="create"),T("aria-selected",r.activeSection()==="create"),p(3),P("is-active",r.activeSection()==="preferences"),T("aria-selected",r.activeSection()==="preferences"),p(7),I((o=r.activeSection())==="modules"?28:o==="patterns"?29:o==="create"?30:31)}},dependencies:[Yu,Zu,Ku,Qu,Xi],styles:[`[_nghost-%COMP%] {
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
      }`]})};var Yj=["widgetFrameEl"],Zj=["searchInputEl"],Kj=["rolodexListEl"],Qj=["deckStackEl"],Jj=["searchDeckStackEl"],Xj=(t,e)=>e.value,e3=(t,e)=>e.size,oM=(t,e)=>e.key,sl=(t,e)=>e.id;function t3(t,e){t&1&&ve(0,"app-studio-shell")}function n3(t,e){if(t&1){let n=j();m(0,"button",54),k("click",function(){E(n);let o=b(2);return S(o.clearQuery())}),$t(),m(1,"svg",19),ve(2,"path",55),v()()}}function r3(t,e){if(t&1){let n=j();m(0,"button",30),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.selectTheme(o.value))}),g(1),v()}if(t&2){let n=e.$implicit,r=b(2);P("is-active",r.state.themePreference()===n.value),T("aria-checked",r.state.themePreference()===n.value),p(),z(" ",n.label," ")}}function o3(t,e){if(t&1){let n=j();m(0,"button",56),k("click",function(){let o=E(n).$implicit,i=b(2);return S(i.selectUISize(o.size))}),g(1),v()}if(t&2){let n=e.$implicit,r=b(2);P("is-active",r.state.uiSize()===n.size),re("title",n.label),T("aria-checked",r.state.uiSize()===n.size),p(),z(" ",n.size," ")}}function i3(t,e){if(t&1){let n=j();m(0,"button",60),k("click",function(){let o=E(n).$implicit,i=b(4);return S(i.selectScope(o.key))}),g(1),v()}if(t&2){let n=e.$implicit,r=b(4);P("is-active",r.activeScope()===n.key),T("aria-pressed",r.activeScope()===n.key),p(),sn(" ",n.label," (",n.count,") ")}}function s3(t,e){if(t&1){let n=j();m(0,"div",59)(1,"button",60),k("click",function(){E(n);let o=b(3);return S(o.selectScope("all"))}),g(2),v(),q(3,i3,2,5,"button",61,oM),v()}if(t&2){let n=b(3);p(),P("is-active",n.activeScope()==="all"),T("aria-pressed",n.activeScope()==="all"),p(),z(" All (",n.orderedSearchCards().length,") "),p(),Y(n.matchedScopes())}}function a3(t,e){if(t&1&&(m(0,"div",57)(1,"div",58),M(2,s3,5,4,"div",59),v()()),t&2){let n=b(2);P("is-open",n.showScopePills()),p(2),I(n.showScopePills()?2:-1)}}function l3(t,e){if(t&1){let n=j();m(0,"button",62),k("click",function(){let o=E(n).$implicit,i=b(3);return S(i.selectScope(o.key))}),g(1),v()}if(t&2){let n=e.$implicit,r=b(3);P("is-active",r.activeScope()===n.key),T("aria-pressed",r.activeScope()===n.key),p(),sn(" ",n.label," (",n.count,") ")}}function c3(t,e){if(t&1){let n=j();m(0,"div",49)(1,"button",62),k("click",function(){E(n);let o=b(2);return S(o.selectScope("all"))}),g(2),v(),q(3,l3,2,5,"button",63,oM),v()}if(t&2){let n=b(2);p(),P("is-active",n.activeScope()==="all"),T("aria-pressed",n.activeScope()==="all"),p(),z(" All (",n.orderedSearchCards().length,") "),p(),Y(n.matchedScopes())}}function d3(t,e){if(t&1){let n=j();m(0,"div",68),k("mouseenter",function(){let o=E(n).$implicit,i=b(5);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=b(5);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",69),v()}if(t&2){let n=e.$implicit,r=e.$index,o=b(5);kt("--%NS%deck-i",r),P("deck-peek-1",o.isDeckTucked()&&r===1)("deck-peek-2",o.isDeckTucked()&&r===2)("deck-hidden",o.isDeckTucked()&&r>=3),T("data-deck-index",r),p(),re("node",n)("depth",0)("selected",o.selectedIndex()===r)("stowed",o.hudStowed())}}function u3(t,e){if(t&1){let n=j();m(0,"section",66,3),k("mouseenter",function(){E(n);let o=b(4);return S(o.onDeckPointerEnter())})("mouseleave",function(){E(n);let o=b(4);return S(o.onDeckPointerLeave())})("focusin",function(){E(n);let o=b(4);return S(o.fanDeck())}),q(2,d3,2,13,"div",67,sl),v()}if(t&2){let n=b(4);kt("--%NS%deck-card-h",n.deckCardHeight(),"px"),P("is-tucked",n.isDeckTucked())("is-fanned",!n.isDeckTucked()),p(2),Y(n.visibleCards())}}function p3(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",69),t&2){let n=e.$implicit,r=e.$index,o=b(6);re("node",n)("depth",0)("selected",o.selectedIndex()===r)("stowed",o.hudStowed())}}function f3(t,e){if(t&1&&(m(0,"section",70)(1,"div",72)(2,"span"),g(3),v()(),m(4,"div",73),q(5,p3,1,4,"app-rolodex-card-shell",69,sl),v()()),t&2){let n=b(5);p(3),sn("Pinned (",n.pinnedEmptyCards().length,"/",n.maxPins,")"),p(2),Y(n.pinnedEmptyCards())}}function h3(t,e){if(t&1&&ve(0,"app-rolodex-card-shell",69),t&2){let n=e.$implicit,r=e.$index,o=b(6);re("node",n)("depth",0)("selected",o.selectedIndex()===o.pinnedEmptyCards().length+r)("stowed",o.hudStowed())}}function g3(t,e){if(t&1){let n=j();m(0,"section",71)(1,"div",72)(2,"span"),g(3,"Recent"),v(),m(4,"button",74),k("click",function(){E(n);let o=b(5);return S(o.clearRecents())}),g(5," Clear "),v()(),m(6,"div",73),q(7,h3,1,4,"app-rolodex-card-shell",69,sl),v()()}if(t&2){let n=b(5);p(7),Y(n.recentEmptyCards())}}function m3(t,e){if(t&1&&(M(0,f3,7,2,"section",70),M(1,g3,9,0,"section",71)),t&2){let n=b(4);I(n.pinnedEmptyCards().length>0?0:-1),p(),I(n.recentEmptyCards().length>0?1:-1)}}function v3(t,e){if(t&1&&M(0,u3,4,6,"section",65)(1,m3,2,2),t&2){let n=b(3);I(n.state.hudStyle()==="floating-deck"?0:1)}}function b3(t,e){if(t&1&&(m(0,"div",64)(1,"div",75),g(2,"\u{1F50E}"),v(),m(3,"h2",76),g(4),v(),m(5,"p",77),g(6," Type to search cards, decode tracking IDs, or convert units. Cards you expand, open, or copy appear here under Recent. "),v()()),t&2){let n=b(3);p(4),sn(" ",n.totalIndexedCount()," indexed ",n.totalIndexedCount()===1?"card":"cards"," ready ")}}function y3(t,e){if(t&1){let n=j();m(0,"div",52)(1,"div",75),g(2,"\u{1F5C2}\uFE0F"),v(),m(3,"h2",76),g(4,"No optional modules loaded"),v(),m(5,"p",77),g(6," All modules are optional and deletable. Install reference packs in Vex Studio or push cards via MCP. "),v(),m(7,"div",78)(8,"button",79),k("click",function(){E(n);let o=b(3);return S(o.openStudio("modules"))}),g(9," Open Modules in Studio "),v()()()}}function C3(t,e){if(t&1&&M(0,v3,2,1)(1,b3,7,2,"div",64)(2,y3,10,0,"div",52),t&2){let n=b(2);I(n.pinnedEmptyCards().length>0||n.recentEmptyCards().length>0?0:n.totalIndexedCount()>0?1:2)}}function x3(t,e){if(t&1){let n=j();m(0,"div",68),k("mouseenter",function(){let o=E(n).$implicit,i=b(4);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=b(4);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",82),v()}if(t&2){let n=e.$implicit,r=e.$index,o=b(4);kt("--%NS%deck-i",r),P("deck-peek-1",o.isSearchDeckTucked()&&r===1)("deck-peek-2",o.isSearchDeckTucked()&&r===2)("deck-hidden",o.isSearchDeckTucked()&&r>=3),T("data-deck-index",r),p(),re("node",n)("depth",0)("selected",o.isCardSelected(n.id,r))("autoExpand",o.filteredSearchCards().length===1)("stowed",o.hudStowed())}}function _3(t,e){if(t&1){let n=j();m(0,"section",81,4),k("mouseenter",function(){E(n);let o=b(3);return S(o.onSearchDeckPointerEnter())})("focusin",function(){E(n);let o=b(3);return S(o.onSearchDeckPointerEnter())}),q(2,x3,2,14,"div",67,sl),v()}if(t&2){let n=b(3);kt("--%NS%deck-card-h",n.deckCardHeight(),"px"),P("is-tucked",n.isSearchDeckTucked())("is-fanned",!n.isSearchDeckTucked()),p(2),Y(n.displayedSearchCards())}}function w3(t,e){if(t&1){let n=j();m(0,"div",83),k("mouseenter",function(){let o=E(n).$implicit,i=b(4);return S(i.onCardHover(o.id))})("click",function(){let o=E(n).$implicit,i=b(4);return S(i.onCardInteract(o.id))}),ve(1,"app-rolodex-card-shell",82),v()}if(t&2){let n=e.$implicit,r=e.$index,o=b(4);p(),re("node",n)("depth",0)("selected",o.selectedIndex()===r)("autoExpand",o.filteredSearchCards().length===1)("stowed",o.hudStowed())}}function D3(t,e){if(t&1&&(m(0,"div",73),q(1,w3,2,5,"div",null,sl),v()),t&2){let n=b(3);p(),Y(n.filteredSearchCards())}}function E3(t,e){if(t&1&&M(0,_3,4,6,"section",80)(1,D3,3,0,"div",73),t&2){let n=b(2);I(n.state.hudStyle()==="floating-deck"?0:1)}}function S3(t,e){if(t&1){let n=j();m(0,"div",52)(1,"div",75),g(2,"\u{1F5C2}\uFE0F"),v(),m(3,"h2",76),g(4,"No matching cards"),v(),m(5,"p",77),g(6," No indexed cards or active pattern rules matched your query. "),v(),m(7,"div",78)(8,"button",79),k("click",function(){E(n);let o=b(2);return S(o.clearQuery())}),g(9," Reset Search "),v(),m(10,"button",79),k("click",function(){E(n);let o=b(2);return S(o.openStudio("modules"))}),g(11," Open Modules in Studio "),v()()()}}function M3(t,e){if(t&1&&g(0),t&2){let n=b(3);z(" ",n.totalIndexedCount()," indexed ")}}function I3(t,e){if(t&1&&g(0),t&2){let n=b(3);sn(" ",n.filteredSearchCards().length," / ",n.filterDenominator()," shown ")}}function k3(t,e){if(t&1&&(m(0,"footer",53)(1,"span",84),g(2,"\u2191\u2193 Move \xB7 Space Toggle \xB7 \u21B5 Open/Copy \xB7 Esc Clear"),v(),m(3,"span",85),M(4,M3,1,1)(5,I3,1,2),v()()),t&2){let n=b(2);p(4),I(n.isEmptyQuery()?4:5)}}function N3(t,e){if(t&1){let n=j();m(0,"div",5),k("click",function(o){E(n);let i=b();return S(i.onViewportBackdropClick(o))}),m(1,"div",6,0),k("mouseenter",function(){E(n);let o=b();return S(o.onHudPointerEnter())})("mouseleave",function(){E(n);let o=b();return S(o.onHudPointerLeave())})("focusin",function(){E(n);let o=b();return S(o.onHudFocusIn())}),m(3,"header",7)(4,"h1",8),g(5,"Vex"),v(),m(6,"div",9)(7,"label",10),g(8," Search cards, modules, patterns, or unit conversions "),v(),m(9,"div",11),$t(),m(10,"svg",12),ve(11,"circle",13)(12,"line",14),v(),Un(),m(13,"input",15,1),Ue(),k("ngModelChange",function(o){E(n);let i=b();return S(i.onQueryChange(o))}),v(),M(15,n3,3,0,"button",16),v(),m(16,"div",17)(17,"button",18),k("click",function(){E(n);let o=b();return S(o.toggleStayAwake())}),$t(),m(18,"svg",19),ve(19,"path",20)(20,"path",21)(21,"path",22),v()(),Un(),m(22,"button",23),k("click",function(o){E(n);let i=b();return S(i.toggleSettingsMenu(o))}),$t(),m(23,"svg",19),ve(24,"circle",24)(25,"path",25),v()()()(),Un(),m(26,"div",26),k("click",function(o){return o.stopPropagation()}),m(27,"div",27)(28,"div",28),g(29,"HUD Style"),v(),m(30,"div",29)(31,"button",30),k("click",function(){E(n);let o=b();return S(o.selectHUDStyle("classic"))}),g(32," Classic "),v(),m(33,"button",30),k("click",function(){E(n);let o=b();return S(o.selectHUDStyle("floating-deck"))}),g(34," Floating Deck "),v()()(),ve(35,"div",31),m(36,"div",27)(37,"div",28),g(38,"Appearance"),v(),m(39,"div",32)(40,"span",33),g(41,"Theme"),v(),m(42,"div",34),q(43,r3,2,4,"button",35,Xj),v()(),m(45,"div",32)(46,"span",33),g(47,"Animations"),v(),m(48,"div",36)(49,"button",30),k("click",function(){E(n);let o=b();return S(o.selectAnimations(!0))}),g(50," On "),v(),m(51,"button",30),k("click",function(){E(n);let o=b();return S(o.selectAnimations(!1))}),g(52," Off "),v()()()(),ve(53,"div",31),m(54,"div",27)(55,"div",28),g(56,"UI Size"),v(),m(57,"div",37),q(58,o3,2,5,"button",38,e3),v()(),ve(60,"div",31),m(61,"div",27)(62,"div",39)(63,"div",40)(64,"span",41),g(65),v(),m(66,"span",42),g(67,"Modules"),v()(),m(68,"div",40)(69,"span",41),g(70),v(),m(71,"span",42),g(72,"Patterns"),v()(),m(73,"div",40)(74,"span",41),g(75),v(),m(76,"span",42),g(77,"Cards"),v()()(),m(78,"button",43),k("click",function(){E(n);let o=b();return S(o.openStudioFromMenu("preferences"))}),m(79,"span",44)(80,"span",45),g(81,"Open Vex Studio"),v(),m(82,"span",46),g(83,"Modules, patterns, create & full settings"),v()(),m(84,"span",47),g(85,"\u2197"),v()()()(),M(86,a3,3,3,"div",48),v(),M(87,c3,5,4,"div",49),m(88,"div",50),g(89),v(),m(90,"main",51,2),k("wheel",function(){E(n);let o=b();return S(o.onListWheel())}),M(92,C3,3,1)(93,E3,2,1)(94,S3,12,0,"div",52),v(),M(95,k3,6,1,"footer",53),v()(),ve(96,"app-toast-region")}if(t&2){let n=b();p(),kt("width",n.activeShellWidth(),"px"),P("is-jelly-resize",n.resizeJelly()),T("data-hud-style",n.state.hudStyle())("data-anchor",n.effectiveAnchor())("data-cascade",n.state.bottomCascadeDirection()),p(12),re("ngModel",n.query()),ze(),p(2),I(n.query().length>0?15:-1),p(2),P("is-active",n.state.stayAwake()),T("aria-pressed",n.state.stayAwake()),p(5),P("is-active",n.settingsOpen()),T("aria-expanded",n.settingsOpen()),p(4),P("is-open",n.settingsOpen()),T("aria-hidden",!n.settingsOpen())("inert",n.settingsOpen()?null:""),p(5),P("is-active",n.state.hudStyle()==="classic"),T("aria-checked",n.state.hudStyle()==="classic"),p(2),P("is-active",n.state.hudStyle()==="floating-deck"),T("aria-checked",n.state.hudStyle()==="floating-deck"),p(10),Y(n.themeOptions),p(6),P("is-active",n.state.animationsEnabled()),T("aria-checked",n.state.animationsEnabled()),p(2),P("is-active",!n.state.animationsEnabled()),T("aria-checked",!n.state.animationsEnabled()),p(7),Y(n.uiSizeOptions),p(7),L(n.installedModulesCount()),p(5),L(n.activePatternRulesCount()),p(5),L(n.totalIndexedCount()),p(11),I(n.state.hudStyle()==="classic"?86:-1),p(),I(n.state.hudStyle()==="floating-deck"&&n.showScopePills()?87:-1),p(2),z(" ",n.resultCountAnnouncement()," "),p(),P("is-loading",n.loading())("is-floating",n.state.hudStyle()==="floating-deck"),p(2),I(n.isEmptyQuery()?92:n.filteredSearchCards().length>0?93:94),p(3),I(n.state.hudStyle()==="classic"?95:-1)}}var T3=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", "),A3=20,O3=180,P3=7e3,mb=270,Xu=class t{bridge=D(st);state=D(Ye);destroyRef=D(Ee);maxPins=jo;isStudioWindow=O(t.detectStudioWindow());uiSizeOptions=[{size:460,label:"Compact (460px)"},{size:480,label:"Standard (480px)"},{size:560,label:"Comfy (560px)"},{size:620,label:"Wide (620px)"}];themeOptions=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];query=O("");searchCards=O([]);recentCards=O([]);totalIndexedCount=O(0);installedModulesCount=O(0);activePatternRulesCount=O(0);moduleNamesById=O({});activeScope=O("all");selectedIndex=O(-1);loading=O(!1);settingsOpen=O(!1);deckFanned=O(!1);searchIdleTucked=O(!1);hudStowed=O(!1);resizeJelly=O(!1);deckCardHeight=O(78);focusedCardId=O(null);widgetFrameEl=Wt("widgetFrameEl");searchInputEl=Wt("searchInputEl");rolodexListEl=Wt("rolodexListEl");deckStackEl=Wt("deckStackEl");searchDeckStackEl=Wt("searchDeckStackEl");cardShells=Xd(Wr);searchTimer=null;resizeTimer=null;scrollGuardTimer=null;autoTuckTimer=null;searchIdleTimer=null;jellyTimer=null;pointerInsideHud=!1;pointerInsideDeck=!1;windowFocused=!0;lastWindowWidth=0;lastWindowHeight=0;scheduleResizeFn=null;cachedPrefs={onboardingCompleted:!1,powerUserMode:!1,hudStyle:"classic",bottomCascadeDirection:"up",uiSize:480,theme:"system",animationsEnabled:!0,stayAwake:!1};isEmptyQuery=F(()=>this.query().trim()==="");activeShellWidth=F(()=>this.state.uiSize());effectiveAnchor=F(()=>this.state.anchorMode()==="bottom"?"bottom":"top");pinnedEmptyCards=F(()=>{let e=this.state.pinnedIds().slice(0,jo);if(e.length===0)return[];let n=this.state.pinnedCardsMap(),r=new Map(this.recentCards().map(s=>[s.id,s])),o=new Map(this.searchCards().map(s=>[s.id,s])),i=[];for(let s of e){let a=r.get(s)??o.get(s)??n[s];a&&i.push(a)}return i});recentEmptyCards=F(()=>{let e=new Set(this.pinnedEmptyCards().map(n=>n.id));return this.recentCards().filter(n=>!e.has(n.id)).slice(0,6)});orderedSearchCards=F(()=>{let e=this.state.pinnedIds(),n=this.searchCards();if(!e.length)return n;let r=new Map;return e.forEach((o,i)=>r.set(o,i)),[...n].sort((o,i)=>{let s=r.has(o.id),a=r.has(i.id);return s&&a?(r.get(o.id)??0)-(r.get(i.id)??0):s?-1:a?1:0})});matchedScopes=F(()=>{if(this.isEmptyQuery())return[];let e=this.moduleNamesById(),n=new Map;for(let o of this.orderedSearchCards()){let i=this.scopeKeyForCard(o);n.set(i,(n.get(i)??0)+1)}let r=[];for(let[o,i]of n.entries())r.push({key:o,label:e[o]||this.formatScopeLabel(o),count:i});return r});showScopePills=F(()=>!this.isEmptyQuery()&&this.matchedScopes().length>=2);filteredSearchCards=F(()=>{let e=this.orderedSearchCards(),n=this.activeScope();return n==="all"||!this.showScopePills()?e:e.filter(r=>this.scopeKeyForCard(r)===n)});filterDenominator=F(()=>this.activeScope()!=="all"&&this.showScopePills()?this.orderedSearchCards().length:Math.max(this.totalIndexedCount(),this.orderedSearchCards().length));visibleCards=F(()=>this.isEmptyQuery()?[...this.pinnedEmptyCards(),...this.recentEmptyCards()]:this.filteredSearchCards());isDeckTucked=F(()=>this.state.hudStyle()!=="floating-deck"||!this.isEmptyQuery()||this.visibleCards().length<=1||this.state.isMotionReduced()?!1:!this.deckFanned());isSearchDeckTucked=F(()=>this.state.hudStyle()!=="floating-deck"||this.isEmptyQuery()||this.filteredSearchCards().length<=1||this.state.isMotionReduced()?!1:this.searchIdleTucked());displayedSearchCards=F(()=>{let e=this.filteredSearchCards();if(!this.isSearchDeckTucked()||e.length<=1)return e;let n=this.focusedCardId(),r=n?e.findIndex(o=>o.id===n):-1;if(r<0){let o=this.selectedIndex();r=o>=0&&o<e.length?o:0}return r<=0?e:[e[r],...e.slice(0,r),...e.slice(r+1)]});resultCountAnnouncement=F(()=>{if(this.loading())return"";if(this.isEmptyQuery()){let n=this.totalIndexedCount();return n>0?`${n} indexed cards ready`:""}let e=this.filteredSearchCards().length;return e===1?"1 matching card":`${e} matching cards`});static detectStudioWindow(){if(typeof window>"u")return!1;if(new URLSearchParams(window.location.search).get("window")==="studio")return!0;let n=window.location.hash.replace(/^#\/?/,"").toLowerCase();return n==="studio"||n.startsWith("studio/")}constructor(){this.destroyRef.onDestroy(()=>{this.searchTimer&&clearTimeout(this.searchTimer),this.resizeTimer&&clearTimeout(this.resizeTimer),this.scrollGuardTimer&&clearTimeout(this.scrollGuardTimer),this.autoTuckTimer&&clearTimeout(this.autoTuckTimer),this.searchIdleTimer&&clearTimeout(this.searchIdleTimer),this.jellyTimer&&clearTimeout(this.jellyTimer)})}async ngOnInit(){if(this.isStudioWindow())return;this.setupWindowAutoResize(),this.setupWindowEventListeners(),this.setupScrollHoverGuard(),this.focusSearchInput();let[e,n]=await Promise.all([this.bridge.getUserPrefs(),typeof this.bridge.getAnchorMode=="function"?this.bridge.getAnchorMode():Promise.resolve("top")]);if(this.cachedPrefs={...this.cachedPrefs,...e},this.state.hydrateFromPrefs(this.cachedPrefs),this.state.setAnchorMode(n),typeof this.bridge.getStayAwake=="function"){let r=await this.bridge.getStayAwake();this.state.setStayAwake(r),this.cachedPrefs.stayAwake=r}await Promise.all([this.refreshResults(),this.refreshMetadataCounts()]),this.scheduleResizeFn?.(!0),!e.onboardingCompleted&&this.totalIndexedCount()===0&&this.visibleCards().length===0&&this.openStudio("modules")}openStudio(e="preferences"){this.settingsOpen.set(!1),this.bridge.openStudio?.(e)}toggleSettingsMenu(e){e.stopPropagation(),this.settingsOpen.update(n=>!n),this.settingsOpen()&&(this.cancelAutoTuck(),this.refreshMetadataCounts()),this.scheduleResizeFn?.(!0)}openStudioFromMenu(e){this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0),this.openStudio(e)}selectHUDStyle(e){this.state.setHUDStyle(e),this.persistPrefsPatch({hudStyle:e}),this.scheduleResizeFn?.(!0)}selectUISize(e){if(!Ji.includes(e))return;let n=this.state.uiSize();this.state.setUISize(e),this.persistPrefsPatch({uiSize:e}),e!==n&&this.triggerResizeJelly(),this.scheduleResizeFn?.(!0)}selectTheme(e){this.state.setThemePreference(e),this.persistPrefsPatch({theme:e})}selectAnimations(e){this.state.setAnimationsEnabled(e),this.persistPrefsPatch({animationsEnabled:e})}persistPrefsPatch(e){this.cachedPrefs={...this.cachedPrefs,...e},this.bridge.setUserPrefs?.(this.cachedPrefs)}toggleStayAwake(){let e=!this.state.stayAwake();this.state.setStayAwake(e),this.cachedPrefs={...this.cachedPrefs,stayAwake:e},this.bridge.setStayAwake?.(e),e||this.cancelAutoTuck()}fanDeck(){this.cancelAutoTuck(),this.measureDeckCardHeight(),this.hudStowed()&&this.hudStowed.set(!1),this.deckFanned()||(this.deckFanned.set(!0),this.scheduleResizeFn?.(!0))}tuckDeck(){this.cancelAutoTuck(),this.measureDeckCardHeight(),this.deckFanned()&&this.isEmptyQuery()&&(this.deckFanned.set(!1),this.scheduleResizeFn?.(!1))}onDeckPointerEnter(){this.pointerInsideDeck=!0,this.fanDeck()}onDeckPointerLeave(){this.pointerInsideDeck=!1,this.scheduleIdleStow()}onSearchDeckPointerEnter(){this.cancelAutoTuck(),(this.searchIdleTucked()||this.hudStowed())&&(this.searchIdleTucked.set(!1),this.hudStowed.set(!1),this.scheduleResizeFn?.(!0))}onCardHover(e){this.focusedCardId.set(e);let n=this.visibleCards().findIndex(r=>r.id===e);n>=0&&this.selectedIndex.set(n)}onCardInteract(e){this.focusedCardId.set(e);let n=this.visibleCards().findIndex(r=>r.id===e);n>=0&&this.selectedIndex.set(n)}isCardSelected(e,n){if(this.isSearchDeckTucked())return n===0;let r=this.selectedIndex(),o=this.filteredSearchCards();return r>=0&&r<o.length?o[r]?.id===e:n===0}measureDeckCardHeight(){let n=(this.deckStackEl()?.nativeElement??this.searchDeckStackEl()?.nativeElement)?.querySelector('.deck-item[data-deck-index="0"] .rolodex-card');if(!n)return;let r=Math.round(n.getBoundingClientRect().height);r>=48&&r<=140&&this.deckCardHeight.set(r)}triggerResizeJelly(){if(this.jellyTimer!==null&&(clearTimeout(this.jellyTimer),this.jellyTimer=null),this.state.isMotionReduced()){this.resizeJelly.set(!1);return}this.resizeJelly.set(!1),setTimeout(()=>{this.resizeJelly.set(!0),this.jellyTimer=setTimeout(()=>{this.jellyTimer=null,this.resizeJelly.set(!1)},380)},0)}onHudPointerEnter(){this.pointerInsideHud=!0,this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1),this.state.hudStyle()==="floating-deck"&&this.isEmptyQuery()&&this.deckFanned.set(!0),this.scheduleResizeFn?.(!0))}onHudFocusIn(){this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1),this.scheduleResizeFn?.(!0))}onHudPointerLeave(){this.pointerInsideHud=!1,this.pointerInsideDeck=!1,this.scheduleIdleStow()}scheduleIdleStow(){if(this.state.isMotionReduced())return;if(!this.isEmptyQuery()){if(!this.state.stayAwake()||this.pointerInsideHud||this.windowFocused)return;this.cancelAutoTuck(),this.searchIdleTimer=setTimeout(()=>{this.searchIdleTimer=null,!(this.pointerInsideHud||this.windowFocused||!this.state.stayAwake()||this.isEmptyQuery())&&(this.measureDeckCardHeight(),this.hudStowed.set(!0),this.state.hudStyle()==="floating-deck"&&this.searchIdleTucked.set(!0),setTimeout(()=>this.scheduleResizeFn?.(!0),mb))},P3);return}let e=this.state.hudStyle()==="floating-deck";!e&&!this.state.stayAwake()||(this.cancelAutoTuck(),this.autoTuckTimer=setTimeout(()=>{this.autoTuckTimer=null,!(this.pointerInsideDeck||!this.isEmptyQuery()||this.isFocusInsideDeck())&&(!e&&(this.pointerInsideHud||!this.state.stayAwake())||(this.measureDeckCardHeight(),this.hudStowed.set(!0),e&&this.deckFanned.set(!1),setTimeout(()=>this.scheduleResizeFn?.(!0),mb)))},O3))}onListWheel(){this.isDeckTucked()&&this.fanDeck()}onViewportBackdropClick(e){e.target===e.currentTarget&&!this.state.stayAwake()&&this.bridge.isDesktop()&&this.bridge.hideWindow()}selectScope(e){this.activeScope.set(e),this.selectedIndex.set(this.visibleCards().length>0?0:-1),this.scheduleResizeFn?.()}async clearRecents(){await this.bridge.clearRecentCards?.(),this.recentCards.set([]),this.selectedIndex.set(this.visibleCards().length>0?0:-1),this.scheduleResizeFn?.(!0),this.focusSearchInput()}onQueryChange(e){this.query.set(e),this.cancelAutoTuck(),this.searchIdleTucked.set(!1),this.hudStowed.set(!1),e.trim()||this.activeScope.set("all"),this.searchTimer&&clearTimeout(this.searchTimer),this.searchTimer=setTimeout(()=>{this.refreshResults()},130)}clearQuery(){this.searchTimer&&(clearTimeout(this.searchTimer),this.searchTimer=null),this.query.set(""),this.activeScope.set("all"),this.deckFanned.set(!1),this.searchIdleTucked.set(!1),this.hudStowed.set(!1),this.focusedCardId.set(null),this.refreshResults(),this.searchInputEl()?.nativeElement.focus()}focusSearchInput(){this.isStudioWindow()||this.searchInputEl()?.nativeElement.focus()}async refreshResults(){this.loading.set(!0);try{let e=this.query().trim();if(e){let n=await this.bridge.searchRolodex(e,10);this.searchCards.set(n),this.state.syncPinnedCards(n),this.activeScope()!=="all"&&!this.matchedScopes().some(r=>r.key===this.activeScope())&&this.activeScope.set("all"),this.selectedIndex.set(this.visibleCards().length>0?0:-1)}else{let[n,r]=await Promise.all([this.bridge.listRecentCards(6),this.bridge.listCollections()]);this.recentCards.set(n),this.state.syncPinnedCards(n);let o=r.reduce((c,d)=>c+(d.cardCount??0),0);this.totalIndexedCount.set(o);let i=this.state.pinnedIds(),s=this.state.pinnedCardsMap(),a=new Set(n.map(c=>c.id));if(i.some(c=>!a.has(c)&&!s[c])&&o>0){let c=await this.bridge.searchRolodex("",50);this.state.syncPinnedCards(c)}this.selectedIndex.set(this.visibleCards().length>0?0:-1)}}finally{this.loading.set(!1),setTimeout(()=>this.measureDeckCardHeight(),0),this.scheduleResizeFn?.()}}onWindowFocus(){this.windowFocused=!0,this.isStudioWindow()||(this.cancelAutoTuck(),(this.hudStowed()||this.searchIdleTucked())&&(this.hudStowed.set(!1),this.searchIdleTucked.set(!1)),this.focusSearchInput())}onWindowBlur(){this.windowFocused=!1,!this.isStudioWindow()&&!this.pointerInsideHud&&this.scheduleIdleStow()}onDocumentClick(){this.settingsOpen()&&(this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0))}onKeyDown(e){if(this.isStudioWindow())return;if(e.ctrlKey&&e.shiftKey&&!e.altKey&&(e.key==="P"||e.key==="p")){e.preventDefault(),this.toggleStayAwake();return}if(e.key==="Tab"){this.handleHudTabNavigation(e);return}if(e.key==="Escape"){if(this.settingsOpen()){e.preventDefault(),this.settingsOpen.set(!1),this.scheduleResizeFn?.(!0);return}if(this.query().trim()){e.preventDefault(),this.clearQuery();return}this.bridge.isDesktop()&&(e.preventDefault(),this.bridge.hideWindow());return}let n=e.target,r=n?.id==="rolodex-search";if(!r&&(n?.tagName==="INPUT"||n?.tagName==="TEXTAREA"||n?.tagName==="SELECT"))return;let i=this.visibleCards();if(i.length!==0){if(e.key==="ArrowDown"){e.preventDefault(),this.isDeckTucked()&&this.fanDeck(),this.selectedIndex.update(s=>s<0?0:(s+1)%i.length),this.scrollSelectedIntoView();return}if(e.key==="ArrowUp"){e.preventDefault(),this.isDeckTucked()&&this.fanDeck(),this.selectedIndex.update(s=>s<=0?i.length-1:s-1),this.scrollSelectedIntoView();return}if(e.key==="Enter"){if(!r&&!!n?.closest('button, a, [role="button"], input, textarea, select'))return;let a=this.selectedIndex();if(a>=0&&a<i.length){let c=this.cardShells()[a];c&&(e.preventDefault(),c.triggerPrimaryAction())}}}}handleHudTabNavigation(e){let n=this.widgetFrameEl()?.nativeElement;if(!n)return;let r=this.getHudFocusables(n);if(r.length===0)return;let o=document.activeElement,i=o?r.indexOf(o):-1;e.shiftKey?i<=0&&(e.preventDefault(),this.isDeckTucked()?(this.fanDeck(),setTimeout(()=>{let s=this.getHudFocusables(n);s[s.length-1]?.focus()},0)):r[r.length-1]?.focus()):i===r.length-1?(e.preventDefault(),r[0]?.focus()):this.isDeckTucked()&&o&&!o.closest(".floating-deck-stack")&&r[i+1]?.closest(".floating-deck-stack")&&this.fanDeck()}getHudFocusables(e){return Array.from(e.querySelectorAll(T3)).filter(r=>{if(r.hasAttribute("disabled")||r.tabIndex<0||r.closest('[aria-hidden="true"]')||r.closest("[inert]")||r.closest(".deck-hidden"))return!1;let o=typeof window<"u"?window.getComputedStyle(r):null;return!(o&&(o.display==="none"||o.visibility==="hidden"))})}isFocusInsideDeck(){return typeof document>"u"?!1:!!document.activeElement?.closest(".floating-deck-stack")}cancelAutoTuck(){this.autoTuckTimer!==null&&(clearTimeout(this.autoTuckTimer),this.autoTuckTimer=null),this.searchIdleTimer!==null&&(clearTimeout(this.searchIdleTimer),this.searchIdleTimer=null)}setupScrollHoverGuard(){let e=this.rolodexListEl()?.nativeElement;if(!e)return;let n=()=>{e.classList.add("is-scrolling"),this.isDeckTucked()&&this.fanDeck(),this.scrollGuardTimer!==null&&clearTimeout(this.scrollGuardTimer),this.scrollGuardTimer=setTimeout(()=>{this.scrollGuardTimer=null,e.classList.remove("is-scrolling")},100)};e.addEventListener("scroll",n,{passive:!0}),this.destroyRef.onDestroy(()=>{e.removeEventListener("scroll",n),e.classList.remove("is-scrolling")})}setupWindowAutoResize(){let e=this.widgetFrameEl()?.nativeElement;if(!e||typeof ResizeObserver>"u")return;let n=A3*2,r=()=>{if(this.resizeTimer!==null&&(clearTimeout(this.resizeTimer),this.resizeTimer=null),!e.isConnected)return;let s=this.activeShellWidth(),a=Math.ceil(e.getBoundingClientRect().height);this.settingsOpen()&&(a=Math.max(a,450));let l=s+n,c=a>0?a+n:0;if(l!==this.lastWindowWidth||c>0&&c!==this.lastWindowHeight){let d=l===this.lastWindowWidth&&c>0&&c<this.lastWindowHeight;this.lastWindowWidth=l,c>0&&(this.lastWindowHeight=c),d&&!this.state.isMotionReduced()?this.resizeTimer=setTimeout(()=>{this.resizeTimer=null,this.bridge.resizeWindow?.(l,c)},mb):this.bridge.resizeWindow?.(l,c)}},o=(s=!1)=>{if(s){r();return}this.resizeTimer!==null&&clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.resizeTimer=null,r()},60)};this.scheduleResizeFn=o;let i=new ResizeObserver(()=>o(!1));i.observe(e),o(!0),this.destroyRef.onDestroy(()=>{i.disconnect(),this.scheduleResizeFn=null})}setupWindowEventListeners(){let e=()=>{typeof document<"u"&&!document.hidden&&this.focusSearchInput()};typeof document<"u"&&document.addEventListener("visibilitychange",e);let n=[];typeof this.bridge.onEvent=="function"&&(n.push(this.bridge.onEvent("vex:focus",()=>{this.focusSearchInput()})),n.push(this.bridge.onEvent("vex:anchor",r=>{this.state.setAnchorMode(r),this.scheduleResizeFn?.(!0)})),n.push(this.bridge.onEvent("vex:anchor-changed",r=>{this.state.setAnchorMode(r),this.scheduleResizeFn?.(!0)})),n.push(this.bridge.onEvent("vex:prefs-changed",r=>{if(r&&typeof r=="object"){let o=this.state.uiSize();this.cachedPrefs={...this.cachedPrefs,...r},this.state.hydrateFromPrefs(this.cachedPrefs),this.state.uiSize()!==o&&this.triggerResizeJelly(),this.scheduleResizeFn?.(!0),setTimeout(()=>this.scheduleResizeFn?.(!0),60)}})),n.push(this.bridge.onEvent("vex:stay-awake-changed",r=>{typeof r=="boolean"&&(this.state.setStayAwake(r),this.cachedPrefs={...this.cachedPrefs,stayAwake:r})})),n.push(this.bridge.onEvent("vex:catalog-changed",()=>{Promise.all([this.refreshResults(),this.refreshMetadataCounts()])}))),this.destroyRef.onDestroy(()=>{typeof document<"u"&&document.removeEventListener("visibilitychange",e);for(let r of n)r()})}async refreshMetadataCounts(){try{let[e,n]=await Promise.all([this.bridge.listModules?.()??Promise.resolve([]),this.bridge.listPatternRules?.()??Promise.resolve([])]);this.installedModulesCount.set(e.length);let r={};for(let o of e)o.id&&o.name&&(r[o.id]=o.name);this.moduleNamesById.set(r),this.activePatternRulesCount.set(n.filter(o=>o.enabled!==!1).length)}catch{}}scopeKeyForCard(e){return(e.moduleId||e.collection||"general").trim()||"general"}formatScopeLabel(e){return e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase())}scrollSelectedIntoView(){let e=this.selectedIndex();this.cardShells()[e]?.scrollIntoViewIfNeeded()}static \u0275fac=function(n){return new(n||t)};static \u0275cmp=pe({type:t,selectors:[["app-root"]],viewQuery:function(n,r){n&1&&on(r.widgetFrameEl,Yj,5)(r.searchInputEl,Zj,5)(r.rolodexListEl,Kj,5)(r.deckStackEl,Qj,5)(r.searchDeckStackEl,Jj,5)(r.cardShells,Wr,5),n&2&&Mn(6)},hostBindings:function(n,r){n&1&&k("focus",function(){return r.onWindowFocus()},Ni)("blur",function(){return r.onWindowBlur()},Ni)("click",function(){return r.onDocumentClick()},vd)("keydown",function(i){return r.onKeyDown(i)},Ni)},decls:2,vars:1,consts:[["widgetFrameEl",""],["searchInputEl",""],["rolodexListEl",""],["deckStackEl",""],["searchDeckStackEl",""],[1,"widget-viewport",3,"click"],[1,"widget-frame",3,"mouseenter","mouseleave","focusin"],[1,"frame-header"],[1,"visually-hidden"],[1,"search-row"],["for","rolodex-search",1,"visually-hidden"],[1,"search-field"],["viewBox","0 0 20 20","aria-hidden","true",1,"search-icon"],["cx","9","cy","9","r","6","fill","none","stroke","currentColor","stroke-width","1.8"],["x1","13.6","y1","13.6","x2","17.5","y2","17.5","stroke","currentColor","stroke-width","1.8","stroke-linecap","round"],["id","rolodex-search","type","search","autocomplete","off","spellcheck","false","placeholder","Search cards, patterns, conversions\u2026",1,"search-input",3,"ngModelChange","ngModel"],["type","button","aria-label","Clear search","title","Clear search (Esc)",1,"input-clear-btn"],[1,"header-actions"],["type","button","aria-label","Stay Awake: keep Vex open on top","title","Stay Awake: keep Vex open on top",1,"ghost-icon-btn","stay-awake-btn",3,"click"],["viewBox","0 0 16 16","aria-hidden","true"],["d","M3 6.5h7.5v3.4a3.2 3.2 0 0 1-3.2 3.2H6.2A3.2 3.2 0 0 1 3 9.9V6.5Z","fill","none","stroke","currentColor","stroke-width","1.35","stroke-linejoin","round"],["d","M10.5 7.4h1.3a1.55 1.55 0 0 1 0 3.1h-1.3","fill","none","stroke","currentColor","stroke-width","1.35","stroke-linecap","round"],["d","M5.4 4.2c0-.7.5-1 .5-1.6M8.1 4.2c0-.7.5-1 .5-1.6","fill","none","stroke","currentColor","stroke-width","1.2","stroke-linecap","round"],["type","button","aria-label","Settings","aria-haspopup","dialog","title","Quick settings & Vex Studio",1,"ghost-icon-btn","studio-btn",3,"click"],["cx","8","cy","8","r","2.2","fill","none","stroke","currentColor","stroke-width","1.4"],["d","M8 2.2v1.3M8 12.5v1.3M2.2 8h1.3M12.5 8h1.3M3.9 3.9l.95.95M11.15 11.15l.95.95M12.1 3.9l-.95.95M4.85 11.15l-.95.95","fill","none","stroke","currentColor","stroke-width","1.4","stroke-linecap","round"],["role","dialog","aria-label","Quick settings",1,"settings-popover",3,"click"],[1,"popover-section"],[1,"popover-section-label"],["role","radiogroup","aria-label","HUD Style",1,"segmented-control","style-control"],["type","button","role","radio",1,"seg-btn",3,"click"],["role","separator",1,"settings-divider"],[1,"setting-row"],[1,"setting-row-label"],["role","radiogroup","aria-label","Theme",1,"segmented-control","theme-control"],["type","button","role","radio",1,"seg-btn",3,"is-active"],["role","radiogroup","aria-label","Animations",1,"segmented-control","motion-control"],["role","radiogroup","aria-label","UI Size",1,"segmented-control","size-control"],["type","button","role","radio",1,"seg-btn",3,"is-active","title"],["aria-label","Index summary",1,"popover-stats-strip"],[1,"popover-stat"],[1,"popover-stat-val","font-mono"],[1,"popover-stat-lbl"],["type","button",1,"studio-launch-btn",3,"click"],[1,"studio-launch-copy"],[1,"studio-launch-title"],[1,"studio-launch-sub"],["aria-hidden","true",1,"studio-launch-arrow"],[1,"scope-strip-wrap",3,"is-open"],["role","group","aria-label","Filter by module",1,"floating-scope-row"],["aria-live","polite","aria-atomic","true",1,"visually-hidden"],["id","rolodex-main",1,"frame-scroll","rolodex-list",3,"wheel"],[1,"empty-state"],["aria-label","Status and keyboard hints",1,"frame-footer"],["type","button","aria-label","Clear search","title","Clear search (Esc)",1,"input-clear-btn",3,"click"],["d","M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5","fill","none","stroke","currentColor","stroke-width","1.6","stroke-linecap","round"],["type","button","role","radio",1,"seg-btn",3,"click","title"],[1,"scope-strip-wrap"],[1,"scope-strip-inner"],["role","group","aria-label","Filter by module",1,"scope-strip"],["type","button",1,"scope-pill",3,"click"],["type","button",1,"scope-pill",3,"is-active"],["type","button",1,"scope-pill","floating-scope-pill",3,"click"],["type","button",1,"scope-pill","floating-scope-pill",3,"is-active"],[1,"empty-state","ready-state"],["aria-label","Pinned and recent cards",1,"floating-deck-stack",3,"is-tucked","is-fanned","--%NS%deck-card-h"],["aria-label","Pinned and recent cards",1,"floating-deck-stack",3,"mouseenter","mouseleave","focusin"],[1,"deck-item",3,"--%NS%deck-i","deck-peek-1","deck-peek-2","deck-hidden"],[1,"deck-item",3,"mouseenter","click"],[3,"node","depth","selected","stowed"],["aria-label","Pinned cards",1,"card-section"],["aria-label","Recent cards",1,"card-section"],[1,"section-meta"],[1,"card-stack"],["type","button","aria-label","Clear recent cards",1,"section-clear-btn",3,"click"],["aria-hidden","true",1,"empty-icon"],[1,"empty-title"],[1,"empty-desc"],[1,"empty-actions"],["type","button",1,"primary-btn",3,"click"],["aria-label","Search results",1,"floating-deck-stack",3,"is-tucked","is-fanned","--%NS%deck-card-h"],["aria-label","Search results",1,"floating-deck-stack",3,"mouseenter","focusin"],[3,"node","depth","selected","autoExpand","stowed"],[3,"mouseenter","click"],[1,"footer-hints"],[1,"footer-count"]],template:function(n,r){n&1&&M(0,t3,1,0,"app-studio-shell")(1,N3,97,43),n&2&&I(r.isStudioWindow()?0:1)},dependencies:[Nn,qt,kn,cn,Wr,Ju,Xi],styles:[`.widget-viewport[_ngcontent-%COMP%] {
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

      .popover-stats-strip[_ngcontent-%COMP%] {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        padding: 4px 2px 2px;
      }

      .popover-stat[_ngcontent-%COMP%] {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        padding: 5px 4px;
        border-radius: 8px;
        background: var(--%NS%bg-subtle);
        border: 1px solid var(--%NS%border-nested);
      }

      .popover-stat-val[_ngcontent-%COMP%] {
        font-size: 13px;
        font-weight: 700;
        color: var(--%NS%text-primary);
        line-height: 1.2;
      }

      .popover-stat-lbl[_ngcontent-%COMP%] {
        font-size: 10px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--%NS%text-muted);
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
      }`]})};Av(Xu).catch(t=>{console.error("Vex bootstrap error:",t);let e=document.querySelector("app-root");if(e){let n=document.createElement("pre");n.style.cssText="margin:16px;padding:12px;border-radius:10px;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;font:12px/1.45 ui-monospace,monospace;white-space:pre-wrap;word-break:break-word;",n.textContent=`Vex failed to start:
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
