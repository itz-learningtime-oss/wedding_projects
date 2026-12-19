var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function t(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function n(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var r={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},i={duration:.5,overwrite:!1,delay:0},a,o,s,c=1e8,l=1/c,u=Math.PI*2,d=u/4,f=0,p=Math.sqrt,m=Math.cos,h=Math.sin,g=function(e){return typeof e==`string`},_=function(e){return typeof e==`function`},v=function(e){return typeof e==`number`},y=function(e){return e===void 0},b=function(e){return typeof e==`object`},x=function(e){return e!==!1},S=function(){return typeof window<`u`},C=function(e){return _(e)||g(e)},w=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},T=Array.isArray,E=/random\([^)]+\)/g,D=/,\s*/g,O=/(?:-?\.?\d|\.)+/gi,k=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,A=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,j=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,M=/[+-]=-?[.\d]+/,N=/[^,'"\[\]\s]+/gi,P=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,F,I,L,R,ee={},te={},z,ne=function(e){return(te=Te(e,ee))&&Gn},B=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},re=function(e,t){return!t&&console.warn(e)},ie=function(e,t){return e&&(ee[e]=t)&&te&&(te[e]=t)||ee},ae=function(){return 0},V={suppressEvents:!0,isStart:!0,kill:!1},oe={suppressEvents:!0,kill:!1},se={suppressEvents:!0},H={},ce=[],le={},ue,de={},fe={},pe=30,me=[],he=``,U=function(e){var t=e[0],n,r;if(b(t)||_(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=me.length;r--&&!me[r].targetTest(t););n=me[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new en(e[r],n)))||e.splice(r,1);return e},W=function(e){return e._gsap||U(ct(e))[0]._gsap},ge=function(e,t,n){return(n=e[t])&&_(n)?e[t]():y(n)&&e.getAttribute&&e.getAttribute(t)||n},G=function(e,t){return(e=e.split(`,`)).forEach(t)||e},K=function(e){return Math.round(e*1e5)/1e5||0},_e=function(e){return Math.round(e*1e7)/1e7||0},q=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},J=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},ve=function(){var e=ce.length,t=ce.slice(0),n,r;for(le={},ce.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ye=function(e){return!!(e._initted||e._startAt||e.add)},be=function(e,t,n,r){ce.length&&!o&&ve(),e.render(t,n,r||!!(o&&t<0&&ye(e))),ce.length&&!o&&ve()},xe=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(N).length<2?t:g(e)?e.trim():e},Se=function(e){return e},Ce=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},we=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Te=function(e,t){for(var n in t)e[n]=t[n];return e},Ee=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=b(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},De=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Oe=function(e){var t=e.parent||F,n=e.keyframes?we(T(e.keyframes)):Ce;if(x(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ke=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Ae=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},je=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Me=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ne=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Pe=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Fe=function(e,t,n,r){return e._startAt&&(o?e._startAt.revert(oe):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Ie=function e(t){return!t||t._ts&&e(t.parent)},Le=function(e){return e._repeat?Re(e._tTime,e=e.duration()+e._rDelay)*e:0},Re=function(e,t){var n=Math.floor(e=_e(e/t));return e&&n===e?n-1:n},ze=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Be=function(e){return e._end=_e(e._start+(e._tDur/Math.abs(e._ts||e._rts||l)||0))},Ve=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=_e(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Be(e),n._dirty||Ne(n,e)),e},He=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ze(e.rawTime(),t),(!t._dur||nt(0,t.totalDuration(),n)-t._tTime>l)&&t.render(n,!0)),Ne(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-l}},Ue=function(e,t,n,r){return t.parent&&Me(t),t._start=_e((v(n)?n:!n&&qe(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==F?$e(e,n,t):e._time)+t._delay),t._end=_e(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ae(e,t,`_first`,`_last`,e._sort?`_start`:0),qe(t)||(e._recent=t),r||He(e,t),e._ts<0&&Ve(e,e._tTime),e},We=function(e,t){return(ee.ScrollTrigger||B(`scrollTrigger`,t))&&ee.ScrollTrigger.create(t,e)},Ge=function(e,t,n,r,i){if(un(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!o&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ue!==Bt.frame)return ce.push(e),e._lazy=[i,r],1},Ke=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},qe=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Je=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Ke(e)&&(e._initted||!qe(e))||(e._ts<0||e._dp._ts<0)&&!qe(e))?0:1,s=e._rDelay,c=0,u,d,f;if(s&&e._repeat&&(c=nt(0,e._tDur,t),d=Re(c,s),e._yoyo&&d&1&&(a=1-a),d!==Re(e._tTime,s)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||o||r||e._zTime===l||!t&&e._zTime){if(!e._initted&&Ge(e,t,r,n,c))return;for(f=e._zTime,e._zTime=t||(n?l:0),n||=t&&!f,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=c,u=e._pt;u;)u.r(a,u.d),u=u._next;t<0&&Fe(e,t,n,!0),e._onUpdate&&!n&&Tt(e,`onUpdate`),c&&e._repeat&&!n&&e.parent&&Tt(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Me(e,1),!n&&!o&&(Tt(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Ye=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Xe=function(e,t,n,r){var i=e._repeat,a=_e(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:_e(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Ve(e,e._tTime=e._tDur*o),e.parent&&Be(e),n||Ne(e.parent,e),e},Ze=function(e){return e instanceof nn?Ne(e):Xe(e,e._dur)},Qe={_start:0,endTime:ae,totalDuration:ae},$e=function e(t,n,r){var i=t.labels,a=t._recent||Qe,o=t.duration()>=c?a.endTime(!1):t._dur,s,l,u;return g(n)&&(isNaN(n)||n in i)?(l=n.charAt(0),u=n.substr(-1)===`%`,s=n.indexOf(`=`),l===`<`||l===`>`?(s>=0&&(n=n.replace(/=/,``)),(l===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(u?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(l=parseFloat(n.charAt(s-1)+n.substr(s+1)),u&&r&&(l=l/100*(T(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+l:o+l)):n==null?o:+n},et=function(e,t,n){var r=v(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=x(s.vars.inherit)&&s.parent;a.immediateRender=x(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new _n(t[0],a,t[i+1])},tt=function(e,t){return e||e===0?t(e):t},nt=function(e,t,n){return n<e?e:n>t?t:n},rt=function(e,t){return!g(e)||!(t=P.exec(e))?``:t[1]},it=function(e,t,n){return tt(n,function(n){return nt(e,t,n)})},at=[].slice,ot=function(e,t){return e&&b(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&b(e[0]))&&!e.nodeType&&e!==I},st=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return g(e)&&!t||ot(e,1)?(r=n).push.apply(r,ct(e)):n.push(e)})||n},ct=function(e,t,n){return s&&!t&&s.selector?s.selector(e):g(e)&&!n&&(L||!Vt())?at.call((t||R).querySelectorAll(e),0):T(e)?st(e,n):ot(e)?at.call(e,0):e?[e]:[]},lt=function(e){return e=ct(e)[0]||re(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return ct(t,n.querySelectorAll?n:n===e?re(`Invalid scope`)||R.createElement(`div`):e)}},ut=function(e){return e.sort(function(){return .5-Math.random()})},dt=function(e){if(_(e))return e;var t=b(e)?e:{each:e},n=Yt(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,l=t.axis,u=r,d=r;return g(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(u=r[0],d=r[1]),function(e,o,f){var m=(f||t).length,h=a[m],g,_,v,y,b,x,S,C,w;if(!h){if(w=t.grid===`auto`?0:(t.grid||[1,c])[1],!w){for(S=-c;S<(S=f[w++].getBoundingClientRect().left)&&w<m;);w<m&&w--}for(h=a[m]=[],g=s?Math.min(w,m)*u-.5:r%w,_=w===c?0:s?m*d/w-.5:r/w|0,S=0,C=c,x=0;x<m;x++)v=x%w-g,y=_-(x/w|0),h[x]=b=l?Math.abs(l===`y`?y:v):p(v*v+y*y),b>S&&(S=b),b<C&&(C=b);r===`random`&&ut(h),h.max=S-C,h.min=C,h.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(w>m?m-1:l?l===`y`?m/w:w:Math.max(w,m/w))||0)*(r===`edges`?-1:1),h.b=m<0?i-m:i,h.u=rt(t.amount||t.each)||0,n=n&&m<0?Jt(n):n}return m=(h[e]-h.min)/h.max||0,_e(h.b+(n?n(m):m)*h.v)+h.u}},ft=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=_e(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(v(n)?0:rt(n))}},pt=function(e,t){var n=T(e),r,i;return!n&&b(e)&&(r=n=e.radius||c,e.values?(e=ct(e.values),(i=!v(e[0]))&&(r*=r)):e=ft(e.increment)),tt(t,n?_(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=c,s=0,l=e.length,u,d;l--;)i?(u=e[l].x-n,d=e[l].y-a,u=u*u+d*d):u=Math.abs(e[l]-n),u<o&&(o=u,s=l);return s=!r||o<=r?e[s]:t,i||s===t||v(t)?s:s+rt(t)}:ft(e))},mt=function(e,t,n,r){return tt(T(e)?!t:n===!0?!!(n=0):!r,function(){return T(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},ht=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},gt=function(e,t){return function(n){return e(parseFloat(n))+(t||rt(n))}},_t=function(e,t,n){return St(e,t,0,1,n)},vt=function(e,t,n){return tt(n,function(n){return e[~~t(n)]})},yt=function e(t,n,r){var i=n-t;return T(t)?vt(t,e(0,t.length),n):tt(r,function(e){return(i+(e-t)%i)%i+t})},bt=function e(t,n,r){var i=n-t,a=i*2;return T(t)?vt(t,e(0,t.length-1),n):tt(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},xt=function(e){return e.replace(E,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(D);return mt(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},St=function(e,t,n,r,i){var a=t-e,o=r-n;return tt(i,function(t){return n+((t-e)/a*o||0)})},Ct=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=g(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(T(t)&&!T(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Te(T(t)?[]:{},t));if(!u){for(c in n)an.call(s,t,c,`get`,n[c]);a=function(e){return En(e,s)||(o?t.p:t)}}}return tt(r,a)},wt=function(e,t,n){var r=e.labels,i=c,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Tt=function(e,t,n){var r=e.vars,i=r[t],a=s,o=e._ctx,c,l,u;if(i)return c=r[t+`Params`],l=r.callbackScope||e,n&&ce.length&&ve(),o&&(s=o),u=c?i.apply(l,c):i.call(l),s=a,u},Et=function(e){return Me(e),e.scrollTrigger&&e.scrollTrigger.kill(!!o),e.progress()<1&&Tt(e,`onInterrupt`),e},Dt,Ot=[],kt=function(e){if(e){if(e=!e.name&&e.default||e,S()||e.headless){var t=e.name,n=_(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ae,render:En,add:an,kill:On,modifier:Dn,rawVars:0},a={targetTest:0,get:0,getSetter:Sn,aliases:{},register:0};if(Vt(),e!==r){if(de[t])return;Ce(r,Ce(De(e,i),a)),Te(r.prototype,Te(i,De(e,a))),de[r.prop=t]=r,e.targetTest&&(me.push(r),H[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ie(t,r),e.register&&e.register(Gn,r,jn)}else Ot.push(e)}},At=255,jt={aqua:[0,At,At],lime:[0,At,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,At],navy:[0,0,128],white:[At,At,At],olive:[128,128,0],yellow:[At,At,0],orange:[At,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[At,0,0],pink:[At,192,203],cyan:[0,At,At],transparent:[At,At,At,0]},Mt=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*At+.5|0},Nt=function(e,t,n){var r=e?v(e)?[e>>16,e>>8&At,e&At]:0:jt.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),jt[e])r=jt[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&At,r&At,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&At,e&At]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(O),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Mt(s+1/3,i,a),r[1]=Mt(s,i,a),r[2]=Mt(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(k),n&&r.length<4&&(r[3]=1),r}else r=e.match(O)||jt.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/At,a=r[1]/At,o=r[2]/At,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Pt=function(e){var t=[],n=[],r=-1;return e.split(It).forEach(function(e){var i=e.match(A)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Ft=function(e,t,n){var r=``,i=(e+r).match(It),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Nt(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Pt(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(It,`1`).split(A),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(It),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},It=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in jt)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Lt=/hsl[a]?\(/,Rt=function(e){var t=e.join(` `),n;if(It.lastIndex=0,It.test(t))return n=Lt.test(t),e[1]=Ft(e[1],n),e[0]=Ft(e[0],n,Pt(e[1])),!0},zt,Bt=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){z&&(!L&&S()&&(I=L=window,R=I.document||{},ee.gsap=Gn,(I.gsapVersions||(I.gsapVersions=[])).push(Gn.version),ne(te||I.GreenSockGlobals||!I.gsap&&I||{}),Ot.forEach(kt)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},zt=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),zt=0,l=ae},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Vt(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Vt=function(){return!zt&&Bt.wake()},Ht={},Ut=/^[\d.\-M][\d.\-,\s]/,Wt=/["']/g,Gt=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Wt,``).trim():+c,r=s.substr(o+1).trim();return t},Kt=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},qt=function(e){var t=(e+``).split(`(`),n=Ht[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Gt(t[1])]:Kt(e).split(`,`).map(xe)):Ht._CE&&Ut.test(e)?Ht._CE(``,e):n},Jt=function(e){return function(t){return 1-e(1-t)}},Yt=function(e,t){return e&&(_(e)?e:Ht[e]||qt(e))||t},Xt=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return G(e,function(e){for(var t in Ht[e]=ee[e]=i,Ht[a=e.toLowerCase()]=n,i)Ht[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=Ht[e+`.`+t]=i[t]}),i},Zt=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qt=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/u*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*h((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Zt(s);return a=u/a,c.config=function(n,r){return e(t,n,r)},c},$t=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Zt(r);return i.config=function(n){return e(t,n)},i};G(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Xt(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),Ht.Linear.easeNone=Ht.none=Ht.Linear.easeIn,Xt(`Elastic`,Qt(`in`),Qt(`out`),Qt()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Xt(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Xt(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Xt(`Circ`,function(e){return-(p(1-e*e)-1)}),Xt(`Sine`,function(e){return e===1?1:-m(e*d)+1}),Xt(`Back`,$t(`in`),$t(`out`),$t()),Ht.SteppedEase=Ht.steps=ee.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-l;return function(e){return((r*nt(0,a,e)|0)+i)*n}}},i.ease=Ht[`quad.out`],G(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return he+=e+`,`+e+`Params,`});var en=function(e,t){this.id=f++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ge,this.set=t?t.getSetter:Sn},tn=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Xe(this,+e.duration,1,1),this.data=e.data,s&&(this._ctx=s,s.data.push(this)),zt||Bt.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Xe(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Vt(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Ve(this,e),!n._dp||n.parent||He(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Ue(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===l||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),be(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Le(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Le(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Re(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-l?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ze(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-l?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(nt(-Math.abs(this._delay),i,n),t!==!1),Be(this),Pe(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Vt(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==l,r;if(n)for(this._tTime-=l,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+l){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=_e(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Ue(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(x(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ze(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=se);var t=o;return o=e,ye(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),o=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Ze(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Ze(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime($e(this,e),x(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,x(t)),this._dur||(this._zTime=-l),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-l:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-l,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-l)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=_(e)?e:Se,a=function(){var e=t.then;t.then=null,n&&n(),_(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Et(this)},e}();Ce(tn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-l,_prom:0,_ps:!1,_rts:1});var nn=function(e){n(i,e);function i(n,r){var i;return n===void 0&&(n={}),i=e.call(this,n)||this,i.labels={},i.smoothChildTiming=!!n.smoothChildTiming,i.autoRemoveChildren=!!n.autoRemoveChildren,i._sort=x(n.sortChildren),F&&Ue(n.parent||F,t(i),r),n.reversed&&i.reverse(),n.paused&&i.paused(!0),n.scrollTrigger&&We(t(i),n.scrollTrigger),i}var a=i.prototype;return a.to=function(e,t,n){return et(0,arguments,this),this},a.from=function(e,t,n){return et(1,arguments,this),this},a.fromTo=function(e,t,n,r){return et(2,arguments,this),this},a.set=function(e,t,n){return t.duration=0,t.parent=this,Oe(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new _n(e,t,$e(this,n),1),this},a.call=function(e,t,n){return Ue(this,_n.delayedCall(0,e,t),n)},a.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new _n(e,n,$e(this,i)),this},a.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Oe(n).immediateRender=x(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},a.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Oe(r).immediateRender=x(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},a.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,s=e<=0?0:_e(e),c=this._zTime<0!=e<0&&(this._initted||!a),u,d,f,p,m,h,g,_,v,y,b,x;if(this!==F&&s>i&&e>=0&&(s=i),s!==this._tTime||n||c){if(r!==this._time&&a&&(s+=this._time-r,e+=this._time-r),u=s,v=this._start,_=this._ts,h=!_,c&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(b=this._yoyo,m=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(m*100+e,t,n);if(u=_e(s%m),s===i?(p=this._repeat,u=a):(y=_e(s/m),p=~~y,p&&p===y&&(u=a,p--),u>a&&(u=a)),y=Re(this._tTime,m),!r&&this._tTime&&y!==p&&this._tTime-y*m-this._dur<=0&&(y=p),b&&p&1&&(u=a-u,x=1),p!==y&&!this._lock){var S=b&&y&1,C=S===(b&&p&1);if(p<y&&(S=!S),r=S?0:s%a?a:s,this._lock=1,this.render(r||(x?0:_e(p*m)),t,!a)._lock=0,this._tTime=s,!t&&this.parent&&Tt(this,`onRepeat`),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,y=p),r&&r!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,C&&(this._lock=2,r=S?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!h))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=Ye(this,_e(r),_e(u)),g&&(s-=u-(u=g._start))),this._tTime=s,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&s&&a&&!t&&!y&&(Tt(this,`onStart`),this._tTime!==s))return this;if(u>=r&&e>=0)for(d=this._first;d;){if(f=d._next,(d._act||u>=d._start)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,t,n),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=-l);break}}d=f}else{d=this._last;for(var w=e<0?e:u;d;){if(f=d._prev,(d._act||w<=d._end)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,t,n||o&&ye(d)),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=w?-l:l);break}}d=f}}if(g&&!t&&(this.pause(),g.render(u>=r?0:-l)._zTime=u>=r?1:-1,this._ts))return this._start=v,Be(this),this.render(e,t,n);this._onUpdate&&!t&&Tt(this,`onUpdate`,!0),(s===i&&this._tTime>=this.totalDuration()||!s&&r)&&(v!==this._start&&Math.abs(_)===Math.abs(this._ts)||this._lock||((e||!a)&&(s===i&&this._ts>0||!s&&this._ts<0)&&Me(this,1),t||e<0&&!r||!s&&!r&&i||(Tt(this,s===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom())))}return this},a.add=function(e,t){var n=this;if(v(t)||(t=$e(this,t,e)),!(e instanceof tn)){if(T(e))return e.forEach(function(e){return n.add(e,t)}),this;if(g(e))return this.addLabel(e,t);if(_(e))e=_n.delayedCall(0,e);else return this}return this===e?this:Ue(this,e,t)},a.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-c);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof _n?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},a.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},a.remove=function(e){return g(e)?this.removeLabel(e):_(e)?this.killTweensOf(e):(e.parent===this&&je(this,e),e===this._recent&&(this._recent=this._last),Ne(this))},a.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=_e(Bt.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},a.addLabel=function(e,t){return this.labels[e]=$e(this,t),this},a.removeLabel=function(e){return delete this.labels[e],this},a.addPause=function(e,t,n){var r=_n.delayedCall(0,t||ae,n);return r.data=`isPause`,this._hasPause=1,Ue(this,r,$e(this,e))},a.removePause=function(e){var t=this._first;for(e=$e(this,e);t;)t._start===e&&t.data===`isPause`&&Me(t),t=t._next},a.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)cn!==r[i]&&r[i].kill(e,t);return this},a.getTweensOf=function(e,t){for(var n=[],r=ct(e),i=this._first,a=v(t),o;i;)i instanceof _n?J(i._targets,r)&&(a?(!cn||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},a.tweenTo=function(e,t){t||={};var n=this,r=$e(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,u,d=_n.to(n,Ce({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||l,onStart:function(){if(n.pause(),!u){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());d._dur!==e&&Xe(d,e,0,1).render(d._time,!0,!0),u=1}o&&o.apply(d,s||[])}},t));return c?d.render(0):d},a.tweenFromTo=function(e,t,n){return this.tweenTo(t,Ce({startAt:{time:$e(this,e)}},n))},a.recent=function(){return this._recent},a.nextLabel=function(e){return e===void 0&&(e=this._time),wt(this,$e(this,e))},a.previousLabel=function(e){return e===void 0&&(e=this._time),wt(this,$e(this,e),1)},a.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+l)},a.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=_e(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Ne(this)},a.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},a.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Ne(this)},a.totalDuration=function(e){var t=0,n=this,r=n._last,i=c,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Ue(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=_e(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Xe(n,n===F&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},i.updateRoot=function(e){if(F._ts&&(be(F,ze(e,F)),ue=Bt.frame),Bt.frame>=pe){pe+=r.autoSleep||120;var t=F._first;if((!t||!t._ts)&&r.autoSleep&&Bt._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Bt.sleep()}}},i}(tn);Ce(nn.prototype,{_lock:0,_hasPause:0,_forcing:0});var rn=function(e,t,n,r,i,a,o){var s=new jn(this._pt,e,t,0,1,Tn,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=xt(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(j)||[];u=j.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?q(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=j.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(M.test(r)||g)&&(s.e=0),this._pt=s,s},an=function(e,t,n,i,a,o,s,c,l,u){_(i)&&(i=i(a||0,e,o));var d=e[t],f=n===`get`?_(d)?l?e[t.indexOf(`set`)||!_(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](l):e[t]():d:n,p=_(d)?l?bn:yn:vn,m;if(g(i)&&(~i.indexOf(`random(`)&&(i=xt(i)),i.charAt(1)===`=`&&(m=q(f,i)+(rt(f)||0),(m||m===0)&&(i=m))),!u||f!==i||ln)return!isNaN(f*i)&&i!==``?(m=new jn(this._pt,e,t,+f||0,i-(f||0),typeof d==`boolean`?wn:Cn,0,p),l&&(m.fp=l),s&&m.modifier(s,this,e),this._pt=m):(!d&&!(t in e)&&B(t,i),rn.call(this,e,t,f,i,p,c||r.stringFilter,l))},on=function(e,t,n,r,i){if(_(e)&&(e=mn(e,i,t,n,r)),!b(e)||e.style&&e.nodeType||T(e)||w(e))return g(e)?mn(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=mn(e[o],i,t,n,r);return a},sn=function(e,t,n,r,i,a){var o,s,c,l;if(de[e]&&(o=new de[e]).init(i,o.rawVars?t[e]:on(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new jn(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Dt))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},cn,ln,un=function e(t,n,r){var s=t.vars,u=s.ease,d=s.startAt,f=s.immediateRender,p=s.lazy,m=s.onUpdate,h=s.runBackwards,g=s.yoyoEase,_=s.keyframes,v=s.autoRevert,y=t._dur,b=t._startAt,S=t._targets,C=t.parent,w=C&&C.data===`nested`?C.vars.targets:S,T=t._overwrite===`auto`&&!a,E=t.timeline,D=s.easeReverse||g,O,k,A,j,M,N,P,I,L,R,ee,te,z;if(!E||_&&u||(u=`none`),t._ease=Yt(u,i.ease),t._rEase=D&&(Yt(D)||t._ease),t._from=!E&&!!s.runBackwards,t._from&&(t.ratio=1),!E||_&&!s.stagger){if(I=S[0]?W(S[0]).harness:0,te=I&&s[I.prop],O=De(s,H),b&&(b._zTime<0&&b.progress(1),n<0&&h&&f&&!v?b.render(-1,!0):b.revert(h&&y?oe:V),b._lazy=0),d){if(Me(t._startAt=_n.set(S,Ce({data:`isStart`,overwrite:!1,parent:C,immediateRender:!0,lazy:!b&&x(p),startAt:null,delay:0,onUpdate:m&&function(){return Tt(t,`onUpdate`)},stagger:0},d))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(o||!f&&!v)&&t._startAt.revert(oe),f&&y&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(h&&y&&!b){if(n&&(f=!1),A=Ce({overwrite:!1,data:`isFromStart`,lazy:f&&!b&&x(p),immediateRender:f,stagger:0,parent:C},O),te&&(A[I.prop]=te),Me(t._startAt=_n.set(S,A)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(o?t._startAt.revert(oe):t._startAt.render(-1,!0)),t._zTime=n,!f)e(t._startAt,l,l);else if(!n)return}for(t._pt=t._ptCache=0,p=y&&x(p)||p&&!y,k=0;k<S.length;k++){if(M=S[k],P=M._gsap||U(S)[k]._gsap,t._ptLookup[k]=R={},le[P.id]&&ce.length&&ve(),ee=w===S?k:w.indexOf(M),I&&(L=new I).init(M,te||O,t,ee,w)!==!1&&(t._pt=j=new jn(t._pt,M,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(e){R[e]=j}),L.priority&&(N=1)),!I||te)for(A in O)de[A]&&(L=sn(A,O,t,ee,M,w))?L.priority&&(N=1):R[A]=j=an.call(t,M,A,`get`,O[A],ee,w,0,s.stringFilter);t._op&&t._op[k]&&t.kill(M,t._op[k]),T&&t._pt&&(cn=t,F.killTweensOf(M,R,t.globalTime(n)),z=!t.parent,cn=0),t._pt&&p&&(le[P.id]=1)}N&&An(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!z,_&&n<=0&&E.render(c,!0,!0)},dn=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ln=1,e.vars[t]=`+=0`,un(e,o),ln=0,s?re(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=K(n)+rt(u.e)),u.b&&(u.b=l.s+rt(u.b))},fn=function(e,t){var n=e[0]?W(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Te({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},pn=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(T(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},mn=function(e,t,n,r,i){return _(e)?e.call(t,n,r,i):g(e)&&~e.indexOf(`random(`)?xt(e):e},hn=he+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,gn={};G(hn+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return gn[e]=1}),hn=hn.split(`,`);var _n=function(e){n(i,e);function i(n,i,o,s){var c;typeof i==`number`&&(o.duration=i,i=o,o=null),c=e.call(this,s?i:Oe(i))||this;var u=c.vars,d=u.duration,f=u.delay,p=u.immediateRender,m=u.stagger,h=u.overwrite,g=u.keyframes,_=u.defaults,y=u.scrollTrigger,S=i.parent||F,E=(T(n)||w(n)?v(n[0]):`length`in i)?[n]:ct(n),D,O,k,A,j,M,N,P;if(c._targets=E.length?U(E):re(`GSAP target `+n+` not found. https://gsap.com`,!r.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=h,g||m||C(d)||C(f)){i=c.vars;var I=i.easeReverse||i.yoyoEase;if(D=c.timeline=new nn({data:`nested`,defaults:_||{},targets:S&&S.data===`nested`?S.vars.targets:E}),D.kill(),D.parent=D._dp=t(c),D._start=0,m||C(d)||C(f)){if(A=E.length,N=m&&dt(m),b(m))for(j in m)~hn.indexOf(j)&&(P||={},P[j]=m[j]);for(O=0;O<A;O++)k=De(i,gn),k.stagger=0,I&&(k.easeReverse=I),P&&Te(k,P),M=E[O],k.duration=+mn(d,t(c),O,M,E),k.delay=(+mn(f,t(c),O,M,E)||0)-c._delay,!m&&A===1&&k.delay&&(c._delay=f=k.delay,c._start+=f,k.delay=0),D.to(M,k,N?N(O,M,E):0),D._ease=Ht.none;D.duration()?d=f=0:c.timeline=0}else if(g){Oe(Ce(D.vars.defaults,{ease:`none`})),D._ease=Yt(g.ease||i.ease||`none`);var L=0,R,ee,te;if(T(g))g.forEach(function(e){return D.to(E,e,`>`)}),D.duration();else{for(j in k={},g)j===`ease`||j===`easeEach`||pn(j,g[j],k,g.easeEach);for(j in k)for(R=k[j].sort(function(e,t){return e.t-t.t}),L=0,O=0;O<R.length;O++)ee=R[O],te={ease:ee.e,duration:(ee.t-(O?R[O-1].t:0))/100*d},te[j]=ee.v,D.to(E,te,L),L+=te.duration;D.duration()<d&&D.to({},{duration:d-D.duration()})}}d||c.duration(d=D.duration())}else c.timeline=0;return h===!0&&!a&&(cn=t(c),F.killTweensOf(E),cn=0),Ue(S,t(c),o),i.reversed&&c.reverse(),i.paused&&c.paused(!0),(p||!d&&!g&&c._start===_e(S._time)&&x(p)&&Ie(t(c))&&S.data!==`nested`)&&(c._tTime=-l,c.render(Math.max(0,-f)||0)),y&&We(t(c),y),c}var s=i.prototype;return s.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-l&&!o?i:e<l?0:e,c,u,d,f,p,m,h,g;if(!a)Je(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,g=this.timeline,this._repeat){if(f=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(f*100+e,t,n);if(c=_e(s%f),s===i?(d=this._repeat,c=a):(p=_e(s/f),d=~~p,d&&d===p?(c=a,d--):c>a&&(c=a)),m=this._yoyo&&d&1,m&&(c=a-c),p=Re(this._tTime,f),c===r&&!n&&this._initted&&d===p)return this._tTime=s,this;d!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&c!==f&&this._initted&&(this._lock=n=1,this.render(_e(f*d),!0).invalidate()._lock=0)}if(!this._initted){if(Ge(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&d!==p))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var _=c<r;if(_!==this._inv){var v=_?r:a-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=v?(_?-1:1)/v:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(c/a);if(this._from&&(this.ratio=h=1-h),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!p&&(Tt(this,`onStart`),this._tTime!==s))return this;for(u=this._pt;u;)u.r(h,u.d),u=u._next;g&&g.render(e<0?e:g._dur*g._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Fe(this,e,t,n),Tt(this,`onUpdate`)),this._repeat&&d!==p&&this.vars.onRepeat&&!t&&this.parent&&Tt(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Fe(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Me(this,1),!t&&(!o||r)&&(s||r||m)&&(Tt(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},s.targets=function(){return this._targets},s.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},s.resetTo=function(e,t,n,r,i){zt||Bt.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||un(this,a),o=this._ease(a/this._dur),dn(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Ve(this,0),this.parent||Ae(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},s.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Et(this):this.scrollTrigger&&this.scrollTrigger.kill(!!o),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,cn&&cn.vars.overwrite!==!0)._first||Et(this),this.parent&&n!==this.timeline.totalDuration()&&Xe(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?ct(e):r,a=this._ptLookup,s=this._pt,c,l,u,d,f,p,m;if((!t||t===`all`)&&ke(r,i))return t===`all`&&(this._pt=0),Et(this);for(c=this._op=this._op||[],t!==`all`&&(g(t)&&(f={},G(t,function(e){return f[e]=1}),t=f),t=fn(r,t)),m=r.length;m--;)if(~i.indexOf(r[m]))for(f in l=a[m],t===`all`?(c[m]=t,d=l,u={}):(u=c[m]=c[m]||{},d=t),d)p=l&&l[f],p&&(`kill`in p.d&&p.d.kill(f)!==!0||je(this,p,`_pt`),delete l[f]),u!==`all`&&(u[f]=1);return this._initted&&!this._pt&&s&&Et(this),this},i.to=function(e,t){return new i(e,t,arguments[2])},i.from=function(e,t){return et(1,arguments)},i.delayedCall=function(e,t,n,r){return new i(t,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:t,onReverseComplete:t,onCompleteParams:n,onReverseCompleteParams:n,callbackScope:r})},i.fromTo=function(e,t,n){return et(2,arguments)},i.set=function(e,t){return t.duration=0,t.repeatDelay||(t.repeat=0),new i(e,t)},i.killTweensOf=function(e,t,n){return F.killTweensOf(e,t,n)},i}(tn);Ce(_n.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),G(`staggerTo,staggerFrom,staggerFromTo`,function(e){_n[e]=function(){var t=new nn,n=at.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var vn=function(e,t,n){return e[t]=n},yn=function(e,t,n){return e[t](n)},bn=function(e,t,n,r){return e[t](r.fp,n)},xn=function(e,t,n){return e.setAttribute(t,n)},Sn=function(e,t){return _(e[t])?yn:y(e[t])&&e.setAttribute?xn:vn},Cn=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},wn=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Tn=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},En=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Dn=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},On=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?je(this,t,`_pt`):t.dep||(n=1),t=r;return!n},kn=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},An=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},jn=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Cn,this.d=o||this,this.set=s||vn,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=kn,this.m=e,this.mt=n,this.tween=t},e}();G(he+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return H[e]=1}),ee.TweenMax=ee.TweenLite=_n,ee.TimelineLite=ee.TimelineMax=nn,F=new nn({sortChildren:!1,defaults:i,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),r.stringFilter=Rt;var Mn=[],Nn={},Pn=[],Fn=0,In=0,Ln=function(e){return(Nn[e]||Pn).map(function(e){return e()})},Rn=function(){var e=Date.now(),t=[];e-Fn>2&&(Ln(`matchMediaInit`),Mn.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=I.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Ln(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Fn=e,Ln(`matchMedia`))},zn=function(){function e(e,t){this.selector=t&&lt(t),this.data=[],this._r=[],this.isReverted=!1,this.id=In++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){_(e)&&(n=t,t=e,e=_);var r=this,i=function(){var e=s,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=lt(n)),s=r,a=t.apply(r,arguments),_(a)&&r._r.push(a),s=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===_?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=s;s=null,e(this),s=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof _n&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof nn?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof _n)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Mn.length;r--;)Mn[r].id===this.id&&Mn.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Rn):e.removeEventListener(`change`,Rn)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Bn=function(){function e(e){this.contexts=[],this.scope=e,s&&s.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){b(e)||(e={matches:e});var r=new zn(0,n||this.scope),i=r.conditions={},a,o,c;for(o in s&&!r.selector&&(r.selector=s.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?c=1:(a=I.matchMedia(e[o]),a&&(Mn.indexOf(r)<0&&Mn.push(r),(i[o]=a.matches)&&(c=1),a.addListener?a.addListener(Rn):a.addEventListener(`change`,Rn),(r._mqs||=[]).push(a)));return c&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Vn={registerPlugin:function(){[...arguments].forEach(function(e){return kt(e)})},timeline:function(e){return new nn(e)},getTweensOf:function(e,t){return F.getTweensOf(e,t)},getProperty:function(e,t,n,r){g(e)&&(e=ct(e)[0]);var i=W(e||{}).get,a=n?Se:xe;return n===`native`&&(n=``),e&&(t?a((de[t]&&de[t].get||i)(e,t,n,r)):function(t,n,r){return a((de[t]&&de[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=ct(e),e.length>1){var r=e.map(function(e){return Gn.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=de[t],o=W(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Dt._pt=0,r.init(e,n?t+n:t,Dt,0,[e]),r.render(1,r),Dt._pt&&En(1,Dt)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Gn.to(e,Ce((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return F.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Yt(e.ease,i.ease)),Ee(i,e||{})},config:function(e){return Ee(r,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!de[e]&&!ee[e]&&re(t+` effect requires `+e+` plugin.`)}),fe[t]=function(e,t,r){return n(ct(e),Ce(t||{},i),r)},a&&(nn.prototype[t]=function(e,n,r){return this.add(fe[t](e,b(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){Ht[e]=Yt(t)},parseEase:function(e,t){return arguments.length?Yt(e,t):Ht},getById:function(e){return F.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new nn(e),r,i;for(n.smoothChildTiming=x(e.smoothChildTiming),F.remove(n),n._dp=0,n._time=n._tTime=F._time,r=F._first;r;)i=r._next,(t||!(!r._dur&&r instanceof _n&&r.vars.onComplete===r._targets[0]))&&Ue(n,r,r._start-r._delay),r=i;return Ue(F,n,0),n},context:function(e,t){return e?new zn(e,t):s},matchMedia:function(e){return new Bn(e)},matchMediaRefresh:function(){return Mn.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Rn()},addEventListener:function(e,t){var n=Nn[e]||(Nn[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Nn[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:yt,wrapYoyo:bt,distribute:dt,random:mt,snap:pt,normalize:_t,getUnit:rt,clamp:it,splitColor:Nt,toArray:ct,selector:lt,mapRange:St,pipe:ht,unitize:gt,interpolate:Ct,shuffle:ut},install:ne,effects:fe,ticker:Bt,updateRoot:nn.updateRoot,plugins:de,globalTimeline:F,core:{PropTween:jn,globals:ie,Tween:_n,Timeline:nn,Animation:tn,getCache:W,_removeLinkedListItem:je,reverting:function(){return o},context:function(e){return e&&s&&(s.data.push(e),e._ctx=s),s},suppressOverwrites:function(e){return a=e}}};G(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Vn[e]=_n[e]}),Bt.add(nn.updateRoot),Dt=Vn.to({},{duration:0});var Hn=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Un=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Hn(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Wn=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(g(n)&&(r={},G(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Un(e,n)}}}},Gn=Vn.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)o?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Wn(`roundProps`,ft),Wn(`modifiers`),Wn(`snap`,pt))||Vn;_n.version=nn.version=Gn.version=`3.15.1`,z=1,S()&&Vt(),Ht.Power0,Ht.Power1,Ht.Power2,Ht.Power3,Ht.Power4,Ht.Linear,Ht.Quad,Ht.Cubic,Ht.Quart,Ht.Quint,Ht.Strong,Ht.Elastic,Ht.Back,Ht.SteppedEase,Ht.Bounce,Ht.Sine,Ht.Expo,Ht.Circ;var Kn,qn,Jn,Yn,Xn,Zn,Qn,$n=function(){return typeof window<`u`},er={},tr=180/Math.PI,nr=Math.PI/180,rr=Math.atan2,ir=1e8,ar=/([A-Z])/g,or=/(left|right|width|margin|padding|x)/i,sr=/[\s,\(]\S/,cr={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},lr=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ur=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},dr=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fr=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pr=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},mr=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},hr=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},gr=function(e,t,n){return e.style[t]=n},_r=function(e,t,n){return e.style.setProperty(t,n)},vr=function(e,t,n){return e._gsap[t]=n},yr=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},br=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},xr=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Sr=`transform`,Cr=Sr+`Origin`,wr=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in er&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=cr[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Ur(i,e)}):this.tfm[t]=o.x?o[t]:Ur(i,t),t===Cr&&(this.tfm.zOrigin=o.zOrigin);else return cr.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Sr)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Cr,n,``)),t=Sr}(a||n)&&this.props.push(t,n,a[t])},Tr=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Er=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(ar,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Qn(),i&&i.isStart||n[Sr]||(Tr(n),r.zOrigin&&n[Cr]&&(n[Cr]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Dr=function(e,t){var n={target:e,props:[],revert:Er,save:wr};return e._gsap||Gn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Or,kr=function(e,t){var n=qn.createElementNS?qn.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):qn.createElement(e);return n&&n.style?n:qn.createElement(e)},Ar=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(ar,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Mr(n)||n,1)||``},jr=`O,Moz,ms,Ms,Webkit`.split(`,`),Mr=function(e,t,n){var r=(t||Xn).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(jr[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?jr[i]:``)+e},Nr=function(){$n()&&window.document&&(Kn=window,qn=Kn.document,Jn=qn.documentElement,Xn=kr(`div`)||{style:{}},kr(`div`),Sr=Mr(Sr),Cr=Sr+`Origin`,Xn.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Or=!!Mr(`perspective`),Qn=Gn.core.reverting,Yn=1)},Pr=function(e){var t=e.ownerSVGElement,n=kr(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Jn.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Jn.removeChild(n),i},Fr=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ir=function(e){var t,n;try{t=e.getBBox()}catch{t=Pr(e),n=1}return t&&(t.width||t.height)||n||(t=Pr(e)),t&&!t.width&&!t.x&&!t.y?{x:+Fr(e,[`x`,`cx`,`x1`])||0,y:+Fr(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Lr=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Ir(e))},Rr=function(e,t){if(t){var n=e.style,r;t in er&&t!==Cr&&(t=Sr),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(ar,`-$1`).toLowerCase())):n.removeAttribute(t)}},zr=function(e,t,n,r,i,a){var o=new jn(e._pt,t,n,0,1,a?hr:mr);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Br={deg:1,rad:1,turn:1},Vr={grid:1,flex:1},Hr=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Xn.style,c=or.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Br[i]||Br[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Lr(t),(p||o===`%`)&&(er[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],K(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==qn&&h.appendChild||(h=qn.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Bt.time&&!g.uncache)return K(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Rr(t,n)}else(p||o===`%`)&&!Vr[Ar(h,`display`)]&&(s.position=Ar(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Xn),m=Xn[u],h.removeChild(Xn),s.position=`absolute`;return c&&p&&(g=W(h),g.time=Bt.time,g.width=h[u]),K(f?m*a/d:m&&a?d/m*a:0)},Ur=function(e,t,n,r){var i;return Yn||Nr(),t in cr&&t!==`transform`&&(t=cr[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),er[t]&&t!==`transform`?(i=ti(e,r),i=t===`transformOrigin`?i.svg?i.origin:ni(Ar(e,Cr))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Jr[t]&&Jr[t](e,t,n)||Ar(e,t)||ge(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Hr(e,t,i,n)+n:i},Wr=function(e,t,n,i){if(!n||n===`none`){var a=Mr(t,e,1),o=a&&Ar(e,a,1);o&&o!==n?(t=a,n=o):t===`borderColor`&&(n=Ar(e,`borderTopColor`))}var s=new jn(this._pt,e.style,t,0,1,Tn),c=0,l=0,u,d,f,p,m,h,g,_,v,y,b,x;if(s.b=n,s.e=i,n+=``,i+=``,i.substring(0,6)===`var(--`&&(i=Ar(e,i.substring(4,i.indexOf(`)`)))),i===`auto`&&(h=e.style[t],e.style[t]=i,i=Ar(e,t)||i,h?e.style[t]=h:Rr(e,t)),u=[n,i],Rt(u),n=u[0],i=u[1],f=n.match(A)||[],x=i.match(A)||[],x.length){for(;d=A.exec(i);)g=d[0],v=i.substring(c,d.index),m?m=(m+1)%5:(v.substr(-5)===`rgba(`||v.substr(-5)===`hsla(`)&&(m=1),g!==(h=f[l++]||``)&&(p=parseFloat(h)||0,b=h.substr((p+``).length),g.charAt(1)===`=`&&(g=q(p,g)+b),_=parseFloat(g),y=g.substr((_+``).length),c=A.lastIndex-y.length,y||(y=y||r.units[t]||b,c===i.length&&(i+=y,s.e+=y)),b!==y&&(p=Hr(e,t,h,y)||0),s._pt={_next:s._pt,p:v||l===1?v:`,`,s:p,c:_-p,m:m&&m<4||t===`zIndex`?Math.round:0});s.c=c<i.length?i.substring(c,i.length):``}else s.r=t===`display`&&i===`none`?hr:mr;return M.test(i)&&(s.e=0),this._pt=s,s},Gr={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Kr=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Gr[n]||n,t[1]=Gr[r]||r,t.join(` `)},qr=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],er[o]&&(s=1,o=o===`transformOrigin`?Cr:Sr),Rr(n,o);s&&(Rr(n,Sr),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,ti(n,1),a.uncache=1,Tr(r)))}},Jr={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new jn(e._pt,t,n,0,0,qr);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Yr=[1,0,0,1,0,0],Xr={},Zr=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Qr=function(e){var t=Ar(e,Sr);return Zr(t)?Yr:t.substr(7).match(k).map(K)},$r=function(e,t){var n=e._gsap||W(e),r=e.style,i=Qr(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Yr:i):(i===Yr&&!e.offsetParent&&e!==Jn&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Jn.appendChild(e)),i=Qr(e),s?r.display=s:Rr(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Jn.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ei=function(e,t,n,r,i,a){var o=e._gsap,s=i||$r(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Yr&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Ir(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Cr]=`0px 0px`,a&&(zr(a,o,`xOrigin`,c,y),zr(a,o,`yOrigin`,l,b),zr(a,o,`xOffset`,u,o.xOffset),zr(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},ti=function(e,t){var n=e._gsap||new en(e);if(`x`in n&&!t&&!n.uncache)return n;var i=e.style,a=n.scaleX<0,o=`px`,s=`deg`,c=getComputedStyle(e),l=Ar(e,Cr)||`0`,u=d=f=h=g=_=v=y=b=0,d,f,p=m=1,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee,te,z;return n.svg=!!(e.getCTM&&Lr(e)),c.translate&&((c.translate!==`none`||c.scale!==`none`||c.rotate!==`none`)&&(i[Sr]=(c.translate===`none`?``:`translate3d(`+(c.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(c.rotate===`none`?``:`rotate(`+c.rotate+`) `)+(c.scale===`none`?``:`scale(`+c.scale.split(` `).join(`,`)+`) `)+(c[Sr]===`none`?``:c[Sr])),i.scale=i.rotate=i.translate=`none`),C=$r(e,n.svg),n.svg&&(n.uncache?(P=e.getBBox(),l=n.xOrigin-P.x+`px `+(n.yOrigin-P.y)+`px`,N=``):N=!t&&e.getAttribute(`data-svg-origin`),ei(e,N||l,!!N||n.originIsAbsolute,n.smooth!==!1,C)),x=n.xOrigin||0,S=n.yOrigin||0,C!==Yr&&(D=C[0],O=C[1],k=C[2],A=C[3],u=j=C[4],d=M=C[5],C.length===6?(p=Math.sqrt(D*D+O*O),m=Math.sqrt(A*A+k*k),h=D||O?rr(O,D)*tr:0,v=k||A?rr(k,A)*tr+h:0,v&&(m*=Math.abs(Math.cos(v*nr))),n.svg&&(u-=x-(x*D+S*k),d-=S-(x*O+S*A))):(z=C[6],ee=C[7],I=C[8],L=C[9],R=C[10],te=C[11],u=C[12],d=C[13],f=C[14],w=rr(z,R),g=w*tr,w&&(T=Math.cos(-w),E=Math.sin(-w),N=j*T+I*E,P=M*T+L*E,F=z*T+R*E,I=j*-E+I*T,L=M*-E+L*T,R=z*-E+R*T,te=ee*-E+te*T,j=N,M=P,z=F),w=rr(-k,R),_=w*tr,w&&(T=Math.cos(-w),E=Math.sin(-w),N=D*T-I*E,P=O*T-L*E,F=k*T-R*E,te=A*E+te*T,D=N,O=P,k=F),w=rr(O,D),h=w*tr,w&&(T=Math.cos(w),E=Math.sin(w),N=D*T+O*E,P=j*T+M*E,O=O*T-D*E,M=M*T-j*E,D=N,j=P),g&&Math.abs(g)+Math.abs(h)>359.9&&(g=h=0,_=180-_),p=K(Math.sqrt(D*D+O*O+k*k)),m=K(Math.sqrt(M*M+z*z)),w=rr(j,M),v=Math.abs(w)>2e-4?w*tr:0,b=te?1/(te<0?-te:te):0),n.svg&&(N=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Zr(Ar(e,Sr)),N&&e.setAttribute(`transform`,N))),Math.abs(v)>90&&Math.abs(v)<270&&(a?(p*=-1,v+=h<=0?180:-180,h+=h<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t||=n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=K(p),n.scaleY=K(m),n.rotation=K(h)+s,n.rotationX=K(g)+s,n.rotationY=K(_)+s,n.skewX=v+s,n.skewY=y+s,n.transformPerspective=b+o,(n.zOrigin=parseFloat(l.split(` `)[2])||!t&&n.zOrigin||0)&&(i[Cr]=ni(l)),n.xOffset=n.yOffset=0,n.force3D=r.force3D,n.renderTransform=n.svg?li:Or?ci:ii,n.uncache=0,n},ni=function(e){return(e=e.split(` `))[0]+` `+e[1]},ri=function(e,t,n){var r=rt(t);return K(parseFloat(t)+parseFloat(Hr(e,`x`,n+`px`,r)))+r},ii=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,ci(e,t)},ai=`0deg`,oi=`0px`,si=`) `,ci=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==ai||l!==ai)){var x=parseFloat(l)*nr,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*nr,w=Math.cos(x),a=ri(_,a,S*w*-v),o=ri(_,o,-Math.sin(x)*-v),s=ri(_,s,C*w*-v+v)}h!==oi&&(y+=`perspective(`+h+si),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==oi||o!==oi||s!==oi)&&(y+=s!==oi||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+si),c!==ai&&(y+=`rotate(`+c+si),l!==ai&&(y+=`rotateY(`+l+si),u!==ai&&(y+=`rotateX(`+u+si),(d!==ai||f!==ai)&&(y+=`skew(`+d+`, `+f+si),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+si),_.style[Sr]=y||`translate(0, 0)`},li=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=nr,c*=nr,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=nr,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=K(b),x=K(x),S=K(S),C=K(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Hr(f,`x`,a,`px`),y=Hr(f,`y`,o,`px`)),(p||m||h||g)&&(v=K(v+p-(p*b+m*S)+h),y=K(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=K(v+r/100*w.width),y=K(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Sr]=w)},ui=function(e,t,n,r,i){var a=360,o=g(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?tr:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*ir)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*ir)%a-~~(s/a)*a)),e._pt=u=new jn(e._pt,t,n,r,s,ur),u.e=c,u.u=`deg`,e._props.push(n),u},di=function(e,t){for(var n in t)e[n]=t[n];return e},fi=function(e,t,n){var r=di({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Sr]=t,o=ti(n,1),Rr(n,Sr),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Sr],a[Sr]=t,o=ti(n,1),a[Sr]=c),er)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=rt(c),p=rt(l),u=f===p?parseFloat(c):Hr(n,s,c,p),d=parseFloat(l),e._pt=new jn(e._pt,o,s,u,d-u,lr),e._pt.u=p||0,e._props.push(s));di(o,r)};G(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Jr[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Ur(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var pi={name:`css`,register:Nr,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,a){var o=this._props,s=e.style,c=n.vars.startAt,l,u,d,f,p,m,h,_,v,y,b,x,S,C,w,T,E;for(h in Yn||Nr(),this.styles=this.styles||Dr(e),T=this.styles.props,this.tween=n,t)if(h!==`autoRound`&&(u=t[h],!(de[h]&&sn(h,t,n,i,e,a)))){if(p=typeof u,m=Jr[h],p===`function`&&(u=u.call(n,i,e,a),p=typeof u),p===`string`&&~u.indexOf(`random(`)&&(u=xt(u)),m)m(this,e,h,u,n)&&(w=1);else if(h.substr(0,2)===`--`)l=(getComputedStyle(e).getPropertyValue(h)+``).trim(),u+=``,It.lastIndex=0,It.test(l)||(_=rt(l),v=rt(u),v?_!==v&&(l=Hr(e,h,l,v)+v):_&&(u+=_)),this.add(s,`setProperty`,l,u,i,a,0,0,h),o.push(h),T.push(h,0,s[h]);else if(p!==`undefined`){if(c&&h in c?(l=typeof c[h]==`function`?c[h].call(n,i,e,a):c[h],g(l)&&~l.indexOf(`random(`)&&(l=xt(l)),rt(l+``)||l===`auto`||(l+=r.units[h]||rt(Ur(e,h))||``),(l+``).charAt(1)===`=`&&(l=Ur(e,h))):l=Ur(e,h),f=parseFloat(l),y=p===`string`&&u.charAt(1)===`=`&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),h in cr&&(h===`autoAlpha`&&(f===1&&Ur(e,`visibility`)===`hidden`&&d&&(f=0),T.push(`visibility`,0,s.visibility),zr(this,s,`visibility`,f?`inherit`:`hidden`,d?`inherit`:`hidden`,!d)),h!==`scale`&&h!==`transform`&&(h=cr[h],~h.indexOf(`,`)&&(h=h.split(`,`)[0]))),b=h in er,b){if(this.styles.save(h),E=u,p===`string`&&u.substring(0,6)===`var(--`){if(u=Ar(e,u.substring(4,u.indexOf(`)`))),u.substring(0,5)===`calc(`){var D=e.style.perspective;e.style.perspective=u,u=Ar(e,`perspective`),D?e.style.perspective=D:Rr(e,`perspective`)}d=parseFloat(u)}if(x||(S=e._gsap,S.renderTransform&&!t.parseTransform||ti(e,t.parseTransform),C=t.smoothOrigin!==!1&&S.smooth,x=this._pt=new jn(this._pt,s,Sr,0,1,S.renderTransform,S,0,-1),x.dep=1),h===`scale`)this._pt=new jn(this._pt,S,`scaleY`,S.scaleY,(y?q(S.scaleY,y+d):d)-S.scaleY||0,lr),this._pt.u=0,o.push(`scaleY`,h),h+=`X`;else if(h===`transformOrigin`){T.push(Cr,0,s[Cr]),u=Kr(u),S.svg?ei(e,u,0,C,0,this):(v=parseFloat(u.split(` `)[2])||0,v!==S.zOrigin&&zr(this,S,`zOrigin`,S.zOrigin,v),zr(this,s,h,ni(l),ni(u)));continue}else if(h===`svgOrigin`){ei(e,u,1,C,0,this);continue}else if(h in Xr){ui(this,S,h,f,y?q(f,y+u):u);continue}else if(h===`smoothOrigin`){zr(this,S,`smooth`,S.smooth,u);continue}else if(h===`force3D`){S[h]=u;continue}else if(h===`transform`){fi(this,u,e);continue}}else h in s||(h=Mr(h)||h);if(b||(d||d===0)&&(f||f===0)&&!sr.test(u)&&h in s)_=(l+``).substr((f+``).length),d||=0,v=rt(u)||(h in r.units?r.units[h]:_),_!==v&&(f=Hr(e,h,l,v)),this._pt=new jn(this._pt,b?S:s,h,f,(y?q(f,y+d):d)-f,!b&&(v===`px`||h===`zIndex`)&&t.autoRound!==!1?pr:lr),this._pt.u=v||0,b&&E!==u?(this._pt.b=l,this._pt.e=E,this._pt.r=fr):_!==v&&v!==`%`&&(this._pt.b=l,this._pt.r=dr);else if(h in s)Wr.call(this,e,h,l,y?y+u:u);else if(h in e)this.add(e,h,l||e[h],y?y+u:u,i,a);else if(h!==`parseTransform`){B(h,u);continue}b||(h in s?T.push(h,0,s[h]):typeof e[h]==`function`?T.push(h,2,e[h]()):T.push(h,1,l||e[h])),o.push(h)}}w&&An(this)},render:function(e,t){if(t.tween._time||!Qn())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ur,aliases:cr,getSetter:function(e,t,n){var r=cr[t];return r&&r.indexOf(`,`)<0&&(t=r),t in er&&t!==Cr&&(e._gsap.x||Ur(e,`x`))?n&&Zn===n?t===`scale`?yr:vr:(Zn=n||{})&&(t===`scale`?br:xr):e.style&&!y(e.style[t])?gr:~t.indexOf(`-`)?_r:Sn(e,t)},core:{_removeProperty:Rr,_getMatrix:$r}};Gn.utils.checkPrefix=Mr,Gn.core.getStyleSaver=Dr,(function(e,t,n,i){var a=G(e+`,`+t+`,`+n,function(e){er[e]=1});G(t,function(e){r.units[e]=`deg`,Xr[e]=1}),cr[a[13]]=e+`,`+t,G(i,function(e){var t=e.split(`:`);cr[t[1]]=a[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),G(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){r.units[e]=`px`}),Gn.registerPlugin(pi);var Y=Gn.registerPlugin(pi)||Gn;Y.core.Tween;var mi=`#d0ff00`,hi=`#7050ff`,gi=`#ff5428`,_i=`FAUSTO`,vi=9,yi={A:{width:140,d:`M54 9H86L140 145H96A26 28 0 0 0 44 145H0Z`},C:{width:121,d:`M120.1 33.3A68 68 0 1 0 120.1 120.7L68 77Z`},D:{width:126,d:`M0 9H58A68 68 0 0 1 58 145H0Z`},F:{width:108,d:`M0 9H108V51H52V67H78A22 22 0 0 1 78 111H52V145H0Z`},G:{width:136,d:`M136 77A68 68 0 1 1 111.4 24.7V50H66V77Z`},I:{width:48,d:`M0 9H48V145H0Z`},L:{width:106,d:`M0 9H52V93A54 52 0 0 1 106 145H0Z`},E:{width:100,d:`M0 9H100V49H52V61H80V93H52V105H100V145H0Z`},M:{width:160,d:`M0 9H46L80 66L114 9H160V145H116V86L92 126H68L44 86V145H0Z`},P:{width:106,d:`M0 9H72A34 34 0 0 1 72 77H50V145H0Z`}," ":{width:56,d:``},N:{width:130,d:`M0 9H46L86 74V9H130V145H84L44 80V145H0Z`},O:{width:136,d:`M0 77a68 68 0 1 0 136 0a68 68 0 1 0-136 0Z`},S:{width:120,d:`M116 9H38A38 38 0 0 0 38 85H70V101H0V145H82A38 38 0 0 0 82 69H50V53H116Z`},T:{width:120,d:`M0 9H120V53H86V119A26 26 0 0 1 34 119V53H0Z`},U:{width:136,d:`M0 9H50V84A18 18 0 0 0 86 84V9H136V84A68 61 0 0 1 0 84Z`}};function bi(e){let t=0;return{letters:[...e].map(e=>{let n={...yi[e],x:t};return t+=n.width+vi,n}),width:t-vi}}function xi(e=``){let{letters:t,width:n}=bi(_i);return`<svg class="wordmark ${e}" viewBox="0 0 ${n} 154" role="img" aria-label="Fausto">${t.map(({d:e,x:t},n)=>`<path class="wordmark__shape" style="--i:${n};--accent:${[hi,mi,gi][n%3]}" transform="translate(${t} 0)" d="${e}"/>`).join(``)}</svg>`}function Si(e,t=``){let{letters:n,width:r}=bi(e),i=n.map(({d:e,x:t})=>`<path transform="translate(${t} 0)" d="${e}"/>`).join(``);return`<svg class="geo-word ${t}" viewBox="0 0 ${r} 154" role="img" aria-label="${e[0]+e.slice(1).toLowerCase()}">${i}</svg>`}var Ci=22,wi=.3,Ti=[`#d0ff00`,`#7050ff`,`#ff5428`],Ei=e=>Math.abs(Math.sin(e)*43758.5453)%1;function Di(e){let t=[``,``,``,``];for(let n=0;n<5;n++){let r=(1-n/5)**1.5;for(let i=0;i*Ci<e;i++){if(Ei(i*97.13+n*13.7)>=r)continue;let e=Ei(i*41.7+n*71.3),a=n>0&&e<.18?1+Math.floor(e/.06):0;t[a]+=`M${i*Ci} ${n*Ci}h22.5v22.5h-22.5z`}}return`<svg class="loader__edge" width="${e}" height="110" aria-hidden="true">${t.map((e,t)=>`<path d="${e}"${t?` fill="${Ti[t-1]}"`:``}/>`).join(``)}</svg>`}function Oi(e,{reduced:t=!1}={}){return e.insertAdjacentHTML(`beforeend`,Di(window.innerWidth)),{async open(n,r){let i=t?[]:e.getAnimations({subtree:!0});if(await Promise.all([Promise.allSettled(i.map(e=>e.finished)),n]),t)r(),await Y.to(e,{opacity:0,duration:.2});else{let t=e.querySelector(`.loader__edge`);await Y.delayedCall(wi,()=>{}),Y.delayedCall(.4,r),await Y.to(e,{y:-(e.offsetHeight+t.height.baseVal.value),duration:.95,ease:`power4.inOut`})}e.remove()}}}var ki={colors:{paper:`#F2F1ED`,ink:`#171717`,night:`#171717`,chalk:`#F2F1ED`,lime:`#D0FF00`,violet:`#7050FF`,orange:`#FF5428`},maxDpr:1.5,halftone:{spacing:{desktop:10,tablet:12,mobile:12},maxRadius:{desktop:2.9,tablet:2.7,mobile:2.6},drift:.32,scrollPhase:.0042,scrollSwell:.45,keepout:34},shapes:{scale:{desktop:1,tablet:1.05,mobile:1.1},scrollSpin:.022,scrollRange:.55,cursorShift:6,cursorTilt:2,hoverPush:54,tint:.36},pixels:{disperse:42,radius:190},lines:{bend:34},cursor:{radius:230,strength:46,damping:.1,drift:14},hover:{reach:110,strength:34},reveal:{burst:{desktop:130,tablet:90,mobile:50},duration:1.5},footer:{band:.24,block:22,floodDuration:.9},portraitHover:{radius:.34,bulge:0,ripple:0,drag:0},portraitPixels:{square:.015,radius:.14,cooling:.93},heroParallax:{portrait:.3,text:.28},imageHover:{radius:.62,bulge:.2,ripple:.011,drag:1.6},motion:{damping:.08,assemble:1.7}};function Ai(e){return e<700?`mobile`:e<1100?`tablet`:`desktop`}var ji=10,Mi=`.card, [data-pixels]`,Ni=[[[`tr`,`violet`,64],[`bl`,`ink`,46]],[[`br`,`lime`,64],[`tl`,`violet`,46]],[[`tl`,`orange`,64],[`br`,`ink`,46]],[[`br`,`violet`,64],[`tl`,`lime`,46]]];function Pi(e){let t=[],n=Math.ceil(e/ji);for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++){let n=r*ji,a=(i+(r%2?.5:0))*ji,o=ji*.9*Math.max(0,1-Math.hypot(n,a)/e)**.6;o>1.5&&t.push([n,a,o])}return t}function Fi(e){let t=[...document.querySelectorAll(Mi)].indexOf(e),n=document.createElement(`span`);n.className=`card__pixels`,n.setAttribute(`aria-hidden`,`true`);for(let[e,r,i]of Ni[Math.max(0,t)%Ni.length]){let t=document.createElement(`span`);t.className=`card__cluster card__cluster--${e}`;for(let[e,n,a]of Pi(i)){let i=document.createElement(`i`);Object.assign(i.style,{left:`${e-a/2}px`,top:`${n-a/2}px`,width:`${a}px`,height:`${a}px`,background:r===`ink`&&document.body.classList.contains(`is-dark`)?ki.colors.chalk:ki.colors[r]}),i.dataset.x=e*(.5+Math.random()),i.dataset.y=n*(.5+Math.random()),t.appendChild(i)}n.appendChild(t)}e.appendChild(n);let r=n.querySelectorAll(`i`);return Y.set(r,{x:(e,t)=>+t.dataset.x,y:(e,t)=>+t.dataset.y,scale:0}),r}function Ii({reduced:e=!1}={}){let t=new WeakMap,n=e=>t.get(e)??t.set(e,Fi(e)).get(e),r=t=>Y.to(n(t),{x:0,y:0,scale:1,overwrite:!0,duration:e?0:.5,ease:`back.out(1.6)`,stagger:e?0:{amount:.25,from:`random`}}),i=t=>Y.to(n(t),{x:(e,t)=>+t.dataset.x,y:(e,t)=>+t.dataset.y,scale:0,overwrite:!0,duration:e?0:.35,ease:`power2.in`,stagger:e?0:{amount:.15,from:`random`}}),a=e=>t=>{let n=t.target.closest?.(Mi);n&&!n.contains(t.relatedTarget)&&t.pointerType!==`touch`&&e(n)};document.addEventListener(`pointerover`,a(r)),document.addEventListener(`pointerout`,a(i)),document.addEventListener(`focusin`,e=>e.target.matches(`.card:focus-visible`)&&r(e.target)),document.addEventListener(`focusout`,e=>e.target.matches(`.card`)&&i(e.target))}var Li=e=>({nocodo:{challenge:e(`Dare a Nocodo un sito che mostri il mestiere dello studio mentre lo racconta: design, interazione, 3D, motion e codice.`,`Give Nocodo a website that shows the studio’s craft while describing it: design, interaction, 3D, motion and code.`),solution:{title:e([`Design, tech e AI`,`insieme`],[`Design, tech and AI`,`together`]),text:[e(`La home si apre con un riquadro animato per ogni disciplina, dal branding al 3D, poi presenta le persone dello studio. Forme geometriche piene e colori accesi riprendono le lettere del logo.`,`The home page opens with an animated tile for each discipline, from branding to 3D, then introduces the people in the studio. Solid geometric shapes and bright colours echo the letters of the logo.`),e(`La pagina Lavori racconta lo studio con una porta per ogni anno. Il sito è in italiano e in inglese, costruito con Vite, GSAP e Lenis.`,`The Work page tells the studio’s story with a door for each year. The site is in Italian and English, built with Vite, GSAP and Lenis.`)]}},caiz:{challenge:e(`Caiz lavora con fintech e blockchain, concetti difficili da spiegare. Serviva un’esperienza chiara e accessibile, su web e mobile, che restasse fedele al linguaggio visivo del Web3.`,`Caiz works with fintech and blockchain, ideas that are hard to explain. It needed an experience that felt clear and accessible, on web and mobile, while staying true to the visual language of Web3.`),solution:{title:e([`Idee complesse,`,`rese chiare in movimento`],[`Complex ideas,`,`made clear in motion`]),text:[e(`Ho lavorato come Senior UX/UI e 3D Interactive Designer sui prodotti web e mobile di Caiz, nell’ecosistema Web3.`,`I worked as Senior UX/UI and 3D Interactive Designer on Caiz’s web and mobile products, within the Web3 ecosystem.`),e(`Ho progettato micro-interazioni, animazioni in tempo reale e sistemi visivi interattivi con Spline, GSAP, Framer e Lottie, per guidare lo sguardo e raccontare il prodotto nei punti di contatto di marketing e di prodotto.`,`I designed micro-interactions, real-time animations and interactive visual systems with Spline, GSAP, Framer and Lottie, to guide the eye and tell the product’s story across marketing and product touchpoints.`),e(`Gli elementi 3D e la motion graphics seguono il linguaggio visivo Web3 e sono ottimizzati per le prestazioni, così restano fluidi su schermi e dispositivi diversi.`,`The 3D elements and motion graphics follow the Web3 visual language and are optimised for performance, so they stay smooth across screens and devices.`),e(`Ho lavorato a stretto contatto con designer e sviluppatori per trasformare concetti complessi di fintech e blockchain in esperienze accessibili e visivamente efficaci.`,`I worked closely with designers and developers to turn complex fintech and blockchain concepts into accessible, visually effective experiences.`)]},results:{title:e([`Un racconto visivo`,`su ogni schermo`],[`A visual story`,`on every screen`]),text:[e(`L’esperienza consegnata usa 3D e motion per portare il racconto visivo del brand su web e mobile, trasformando concetti complessi in qualcosa che si capisce a colpo d’occhio.`,`The delivered experience uses 3D and motion to carry the brand’s visual story across web and mobile, turning complex concepts into something you grasp at a glance.`)]}},mago:{challenge:e(`Avviare una riunione richiede in media 12 minuti. Chi condivide un contenuto interrompe la discussione, chi è in remoto fatica a vedere e a farsi sentire, e le idee di un brainstorming si perdono quando si lascia la stanza.`,`Starting a meeting takes 12 minutes on average. Sharing content breaks the flow of discussion, remote participants struggle to see and be heard, and the ideas from a brainstorm are lost once everyone leaves the room.`),solution:{title:e([`Una sala riunioni`,`che si apre a tutti`],[`A meeting room`,`open to everyone`]),text:[e(`Mago (prima Valarea) è una piattaforma di collaborazione visiva per aziende, scuole e sanità. Collega l’hardware della sala, i dispositivi personali e il software, e dà a chi è lontano la sensazione di essere nella stanza.`,`Mago (formerly Valarea) is a visual collaboration platform for enterprise, education and healthcare. It connects the room’s hardware, personal devices and software, and gives people who are far away the feeling of being in the room.`),e(`Ho curato UI/UX, art direction, video e render 3D. Il lavoro gira attorno a tre idee: connettere, per avviare e controllare qualsiasi riunione con un tocco, qualunque sia il provider di videoconferenza; coinvolgere, con presentazioni e brainstorming in tempo reale, in sala e a distanza; riassumere, con riepiloghi da salvare, condividere ed esportare.`,`I worked on UI/UX, art direction, video and 3D renders. The work revolves around three ideas: connect, to launch and control any meeting with one touch whatever the conferencing provider; engage, with real-time presentations and brainstorming in the room and remotely; and recap, with summaries to save, share and export.`),e(`Ho disegnato le schermate dell’app: avvio, chat room, connessione al Pod, calendario privato, controller touch wireless e una canvas interattiva, oltre alle interfacce delle sale riunioni per hardware di marchi come Epson, Ricoh e Legamaster.`,`I designed the app screens: launch, chat rooms, Pod connection, private calendar, wireless touch controller and an interactive canvas, along with meeting-room interfaces for hardware from brands such as Epson, Ricoh and Legamaster.`)]},results:{title:e([`Dal primo tocco`,`al riepilogo`],[`From the first touch`,`to the recap`]),text:[e(`L’obiettivo era passare da 12 minuti di preparazione a una connessione immediata, con contenuti digitali e analogici condivisi senza interruzioni.`,`The aim was to go from 12 minutes of setup to an instant connection, with digital and analogue content shared without interruption.`),e(`Chi partecipa da remoto resta coinvolto, e le idee non si perdono: restano nel riepilogo, pronte da riprendere.`,`Remote participants stay engaged, and ideas aren’t lost: they stay in the recap, ready to pick up again.`)]},videos:[{title:`Valarea Room - Odyssey in the meeting room - Episode 01`,text:e(`Il primo episodio della serie di Valarea Room, sul canale di Mago.`,`The first episode of the Valarea Room series on Mago’s channel.`),url:`https://www.youtube.com/watch?v=atXG_MHEFcA`},{title:`Valarea Room - Panic at the meeting room - Episode 02`,text:e(`Il secondo episodio della serie di Valarea Room, sul canale di Mago.`,`The second episode of the Valarea Room series on Mago’s channel.`),url:`https://www.youtube.com/watch?v=XiuNOmZzrqs`}]},vectary:{challenge:e(`Rendere il primo accesso a una piattaforma 3D nel browser più fluido, coinvolgente e vicino alle abitudini di chi usa altri strumenti no-code.`,`Make the first visit to a browser-based 3D platform smoother, more engaging and closer to what people expect from other no-code tools.`),solution:{title:e([`Un onboarding`,`ripensato`],[`Onboarding,`,`rethought`]),text:[e(`Vectary è una piattaforma per creare design 3D interattivi direttamente nel browser, senza download e senza codice. Ho collaborato con sviluppatori e designer per ridisegnarne il flusso di onboarding.`,`Vectary is a platform for creating interactive 3D designs directly in the browser, with no downloads and no code. I worked with developers and designers to redesign its onboarding flow.`),e(`Ho analizzato come altre piattaforme no-code e 3D accolgono i nuovi utenti, individuando buone pratiche e punti di attrito. In Figma abbiamo iterato sui prototipi, raccolto feedback e allineato le persone coinvolte fino al lancio.`,`I analysed how other no-code and 3D platforms welcome new users, picking out good practices and friction points. In Figma we iterated on prototypes, gathered feedback and aligned stakeholders through to launch.`)]},results:{title:e([`Un inizio`,`più semplice`],[`An easier`,`start`]),text:[e(`Il nuovo onboarding è stato lanciato: la prima esperienza è più fluida e coinvolgente e mette in evidenza ciò che distingue Vectary.`,`The new onboarding went live, giving a smoother and more engaging first experience that brings out what sets Vectary apart.`)]},videos:[{title:`Vectary`,text:e(`Il video del progetto`,`The project video`),url:`https://www.youtube.com/watch?v=15vRH5xb1_s`}]},"tidy-ai":{challenge:e(`Con centinaia di immagini in Figma si finisce a rinominarle una per una, cercare doppioni tra le pagine e organizzare invece di progettare.`,`With hundreds of images in Figma, you end up renaming them one by one, hunting duplicates across pages and organising instead of designing.`),solution:{title:e([`Immagini in ordine,`,`con l’AI`],[`Images in order,`,`with AI`]),text:[e(`TidyAI trova le immagini duplicate tra le pagine con un hash percettivo, genera parole chiave per etichettarle e propone nomi descrittivi a partire dal contenuto.`,`TidyAI finds duplicate images across pages with perceptual hashing, generates keywords to tag them and creates descriptive names from what they show.`),e(`Le divide per tipo, dai ritratti alle icone, e permette di filtrarle, cercarle e gestirne molte insieme, con tema chiaro o scuro.`,`It sorts them by type, from portraits to icons, and lets you filter, search and manage many at once, in a light or dark theme.`)]}},numerix:{challenge:e(`Scegliere 6 numeri su 90 significa orientarsi tra oltre 622 milioni di combinazioni, di solito a caso o per scaramanzia.`,`Picking 6 numbers out of 90 means facing more than 622 million combinations, usually by chance or superstition.`),solution:{title:e([`Numeri, statistiche`,`e AI`],[`Numbers, statistics`,`and AI`]),text:[e(`Numerix riunisce SuperEnalotto, Lotto, 10eLotto e MillionDAY: cronologia delle estrazioni, numeri frequenti, rari e ritardatari e il confronto con le combinazioni salvate.`,`Numerix brings together SuperEnalotto, Lotto, 10eLotto and MillionDAY: draw history, frequent, rare and overdue numbers, and a check against saved combinations.`),e(`Il generatore ha due modalità: un’AI locale e gratuita, basata sulla statistica, e un’AI in cloud premium. Le estrazioni restano casuali: nessuna combinazione ha più probabilità di un’altra.`,`The generator has two modes: a free local AI based on statistics and a premium cloud AI. Draws remain random: no combination is more likely than another.`)]}},wefi:{challenge:e(`Realizzare dei 3D con Cinema4D e Vectary, per la rappresentazione di ATM focalizzati al settore Crypto e campagne social.`,`Create 3D visuals in Cinema4D and Vectary that present crypto-focused ATMs, for social campaigns.`),solution:{title:e([`Custom design per i nuovi`,`ADV ATM di WEFI`],[`Custom design for WEFI’s`,`new ATM adverts`]),text:[e(`Definito lo scenario di utilizzo del ATM, abbiamo creato degli assets grafici per creare una collezione di immagini che potessero essere adattate alla creazione di campagne social. Utilizzando Cinema4D e Vectary, abbiamo sviluppato una libreria completa di render 3D ad alta risoluzione che catturano ogni dettaglio degli ATM da diverse angolazioni e in vari contesti.`,`Once the ATM’s use scenario was defined, we created graphic assets to build a collection of images that could be adapted for social campaigns. Using Cinema4D and Vectary, we developed a complete library of high-resolution 3D renders that capture every detail of the ATMs from different angles and in a range of settings.`),e(`Questi assets grafici sono stati progettati con una struttura modulare, permettendo di adattarli facilmente a diversi formati social (stories, post, banner) e a diverse piattaforme. La collezione include visualizzazioni del prodotto in ambientazioni realistiche, close-up dei dettagli tecnici, e composizioni creative che evidenziano l’innovazione e la qualità del design.`,`The assets were designed as a modular system, so they adapt easily to different social formats (stories, posts, banners) and platforms. The collection includes product views in realistic settings, close-ups of technical details and creative compositions that highlight the innovation and quality of the design.`)]},results:{title:e([`Impatto e riconoscimento`,`nel settore crypto`],[`Impact and recognition`,`in the crypto sector`]),text:[e(`Il progetto ha generato risultati significativi nel posizionamento di WEFI nel mercato crypto. La combinazione di assets grafici 3D e campagne social ha amplificato la visibilità del brand, raggiungendo un pubblico più ampio e diversificato. Le campagne social, supportate da una libreria completa di render ad alta qualità, hanno registrato un engagement superiore alle aspettative, con un aumento significativo delle interazioni e della condivisione dei contenuti.`,`The project delivered significant results for WEFI’s position in the crypto market. Combining 3D assets with social campaigns amplified the brand’s visibility and reached a wider, more varied audience. Backed by a complete library of high-quality renders, the campaigns achieved engagement above expectations, with a significant rise in interactions and shares.`),e(`L’approccio modulare degli assets ha permesso di creare campagne coerenti e riconoscibili, rafforzando l’identità visiva di WEFI e posizionando il brand come innovatore nel settore degli ATM crypto. La qualità visiva e la coerenza comunicativa hanno contribuito a costruire una percezione premium del prodotto, facilitando la comunicazione delle caratteristiche tecniche e del design innovativo degli ATM.`,`The modular approach made it possible to run consistent, recognisable campaigns, strengthening WEFI’s visual identity and positioning the brand as an innovator in crypto ATMs. Visual quality and consistent communication helped build a premium perception of the product, making its technical features and innovative design easier to convey.`)]},quote:{text:e(`Grazie alla collaborazione con Nocodo, siamo riusciti a personalizzare la nostra idea di ATM-Crypto in tempi rapidi, ottenendo risultati di altissima qualità, con l’aggiunta di render realistici e interattivi al nostro sito. Grazie ancora!`,`Working with Nocodo, we were able to shape our crypto ATM idea quickly and get results of the highest quality, adding realistic, interactive renders to our website. Thank you again!`),name:`Sathya Partha`,role:`Senior UX/UI`}},akanano:{challenge:e(`Sviluppo di plugin per Figma dedicati alla grafica generativa e all’organizzazione efficiente del canvas.`,`Develop Figma plugins for generative graphics and an efficiently organized canvas.`),solution:{title:e([`Plugin innovativi per`,`potenziare il workflow`],[`Innovative plugins that`,`power up the workflow`]),text:[e(`Akanano è un plugin per Figma alimentato dall’intelligenza artificiale, costruito su Google Gemini 2.5 & 3, soprannominato Nano Banana 1 & 2. Consente ai designer di sfruttare appieno l’AI generativa per la creazione di immagini, il blending senza soluzione di continuità e gli effetti visivi intelligenti, tutto senza uscire da Figma. Dal primo concept all’asset finale, Akanano offre la velocità, la potenza creativa e il workflow che il tuo processo creativo merita.`,`Akanano is an AI-powered Figma plugin built on Google Gemini 2.5 and 3, nicknamed Nano Banana 1 and 2. It lets designers make full use of generative AI for image creation, seamless blending and smart visual effects, all without leaving Figma. From first concept to final asset, Akanano offers the speed, creative power and workflow your process deserves.`),e(`Abbiamo sviluppato una suite di plugin per Figma che trasformano il modo in cui i designer lavorano, combinando grafica generativa e strumenti di organizzazione avanzati. I nostri plugin sono progettati per ottimizzare i processi creativi, permettendo di generare contenuti visivi complessi e mantenere i canvas organizzati in modo efficiente.`,`We developed a suite of Figma plugins that change the way designers work, combining generative graphics with advanced organization tools. Our plugins are designed to streamline creative work, generating complex visual content while keeping the canvas efficiently organized.`)]},results:{title:e([`Impatto e riconoscimento`,`nel settore design`],[`Impact and recognition`,`in design`]),text:[e(`I plugin sviluppati per Figma hanno generato risultati significativi nel settore del design digitale. Akanano AI, in particolare, ha riscosso grande interesse nella community di designer, offrendo strumenti innovativi per la creazione di contenuti visivi attraverso l’intelligenza artificiale.`,`Our Figma plugins delivered significant results in digital design. Akanano AI in particular drew strong interest from the design community, offering innovative tools for creating visual content with artificial intelligence.`),e(`La combinazione di grafica generativa e organizzazione del canvas ha permesso ai designer di ottimizzare i loro workflow, riducendo i tempi di produzione e aumentando la creatività. I nostri plugin sono stati adottati da professionisti e studi di design che cercano soluzioni all’avanguardia per migliorare la loro produttività.`,`Combining generative graphics with canvas organization helped designers streamline their workflows, cutting production time and making room for creativity. Our plugins have been adopted by professionals and design studios looking for forward-thinking ways to be more productive.`)]},videos:[{title:`Akanano — AI Figma Plugin for Gemini 3 Pro & 2.5 (Nano Banana) Image Generation`,text:e(`Un video su Akanano, il plugin per Figma che genera immagini con l’AI usando Gemini 3 Pro e 2.5 (Nano Banana).`,`A video about Akanano, the Figma plugin that generates images with AI using Gemini 3 Pro and 2.5 (Nano Banana).`),url:`https://www.youtube.com/watch?v=ETSNmFycCdc`}]},alsayegh:{challenge:e(`Sviluppare in Webflow il sito di Alsayegh Creative per il cliente Alsayegh Worldwide.`,`Build the Alsayegh Creative website in Webflow for the client, Alsayegh Worldwide.`),solution:{title:e([`Un’agenzia creativa`,`che conosce le culture`],[`A culturally fluent`,`creative agency`]),text:[e(`Alsayegh Creative è un’agenzia creativa con una profonda competenza culturale, che aiuta i brand a comunicare con chiarezza, sicurezza e correttezza attraverso un lavoro fantasioso, guidato dagli insight e costruito per i mercati a cui si rivolge.`,`Alsayegh Creative is a culturally fluent creative agency that helps brands communicate clearly, confidently, and correctly through imaginative, insight-driven work that is built for the markets it serves.`)]}},easycatasto:{challenge:e(`La sfida della ricerca immobiliare tradizionale: processi lenti e complessi che rallentano le acquisizioni e permettono alla concorrenza di anticipare le opportunità.`,`The problem with traditional property research: slow, complicated processes that hold back acquisitions and let competitors get to opportunities first.`),solution:{title:e([`La mappatura immobiliare più completa`,`in Italia, pronta in pochi secondi`],[`Italy’s most complete property`,`mapping, ready in seconds`]),text:[e(`Abbiamo sviluppato una landing page per Easy Catasto che presenta la piattaforma come la soluzione definitiva per semplificare il censimento immobiliare. La piattaforma offre la mappatura immobiliare più completa in Italia, permettendo di ottenere dati catastali e numeri di telefono dei proprietari degli immobili in pochi secondi.`,`We developed a landing page for Easy Catasto that presents the platform as the definitive way to simplify property surveys. It offers the most complete property mapping in Italy, returning cadastral data and property owners’ phone numbers in seconds.`),e(`Questo consente agli utenti di contattare immediatamente i proprietari, concludere affari prima della concorrenza e accelerare significativamente le proprie acquisizioni. La landing page comunica efficacemente il valore della piattaforma, evidenziando come Easy Catasto trasformi un processo tradizionalmente lento e complesso in un’esperienza rapida e efficiente.`,`Users can contact owners straight away, close deals ahead of competitors and speed up their acquisitions considerably. The landing page makes the platform’s value clear, showing how Easy Catasto turns a traditionally slow, complex process into a quick and efficient one.`)]},results:{title:e([`Contatta subito i proprietari.`,`Accelera le tue acquisizioni.`],[`Reach owners straight away.`,`Speed up your acquisitions.`]),text:[e(`La landing page di Easy Catasto ha generato risultati significativi nel posizionamento della piattaforma nel mercato immobiliare italiano. Gli utenti possono ora semplificare il loro censimento immobiliare, ottenendo dati catastali e numeri di telefono dei proprietari in tempi record.`,`The Easy Catasto landing page delivered significant results for the platform’s position in the Italian property market. Users can now simplify their property surveys, getting cadastral data and owners’ phone numbers in record time.`),e(`La capacità di contattare immediatamente i proprietari e concludere affari prima della concorrenza ha trasformato il modo in cui i professionisti del settore operano, accelerando significativamente le acquisizioni e migliorando l’efficienza complessiva del processo. La piattaforma si è posizionata come riferimento nel settore, offrendo la mappatura immobiliare più completa disponibile in Italia.`,`Being able to contact owners immediately and close deals ahead of competitors has changed how professionals in the sector work, speeding up acquisitions and making the whole process more efficient. The platform has established itself as a reference point, offering the most complete property mapping available in Italy.`)]},quote:{text:e(`Grazie alla collaborazione con Nocodo, abbiamo sviluppato una landing page che comunica efficacemente il valore della nostra piattaforma. La pagina ha trasformato il modo in cui presentiamo Easy Catasto, permettendoci di raggiungere professionisti del settore immobiliare e accelerare significativamente le nostre acquisizioni. Il risultato ha superato le nostre aspettative!`,`Working with Nocodo, we developed a landing page that clearly communicates the value of our platform. It has changed the way we present Easy Catasto, helping us reach property professionals and significantly speed up our acquisitions. The result exceeded our expectations!`),name:`Marco Rossi`,role:`Founder & CEO`}},spora:{challenge:e(`Far guardare da vicino cose lente e piccole, facili da perdere, in una pagina che si possa esplorare.`,`Make people look closely at slow, small, easily missed things, in a page they can explore.`),solution:{title:e([`Cinque stanze,`,`tutte vive`],[`Five rooms,`,`all alive`]),text:[e(`La pagina si apre in una foresta con una pianta in 3D da ruotare, la prima di sei. Spora è un luogo immaginario, in parte museo botanico e in parte laboratorio, e i dati che mostra sono illustrativi.`,`The page opens in a forest with a 3D plant you can turn, the first of six specimens. Spora is an imaginary place, part botanical museum and part laboratory, and the data it shows is illustrative.`),e(`Cinque stanze si possono far crescere, ruotare o esplorare: dieci anni di un tronco caduto, la rete del micelio, una piantina da coltivare, i cassetti dei semi e un microscopio su una goccia d’acqua.`,`Five rooms can be grown, turned or searched: ten years of a fallen tree, the mycelium network, a seedling to raise, the seed drawers and a microscope on a drop of water.`)]}},localform:{challenge:e(`Spiegare a parole a un assistente AI che un titolo è troppo grande o un margine troppo stretto è lento e impreciso.`,`Telling an AI agent in words that a heading is too big or a space too tight is slow and imprecise.`),solution:{title:e([`Seleziona. Cambia.`,`Applica.`],[`Select. Change.`,`Apply.`]),text:[e(`Localform trasforma il sito in locale in una tela. Clicchi un elemento e un piccolo pannello mostra i controlli giusti: carattere, dimensione, colore, spaziature, layout e immagini. Il testo si riscrive con un doppio clic e tutto si può annullare.`,`Localform turns the site on your computer into a canvas. Click an element and a small popover shows the right controls: font, size, colour, spacing, layout and images. Double-click text to rewrite it, and everything can be undone.`),e(`Le modifiche sono un’anteprima nel browser. Per renderle vere si sincronizzano con Claude Code, Gemini CLI o Antigravity attraverso un piccolo server locale, oppure si copiano come prompt per Cursor, Codex o qualsiasi chat.`,`The edits are a preview in the browser. To make them real, they sync to Claude Code, Gemini CLI or Antigravity through a small local helper, or are copied as a prompt for Cursor, Codex or any chat.`),e(`Funziona solo sugli indirizzi locali, parte solo quando lo avvii, non legge i campi password e non invia nulla su internet. È gratuito e open source con licenza MIT.`,`It works only on local addresses, runs only when you click it, never reads password fields and sends nothing to the internet. It is free and open source under the MIT licence.`)]}},plate:{challenge:e(`Un sito portfolio ben fatto richiede settimane. Con gli strumenti AI di oggi dovrebbe bastare un prompt, a patto di partire da una buona base.`,`A well-made portfolio site takes weeks. With today’s AI tools a prompt should be enough, as long as it starts from a good base.`),solution:{title:e([`Scegli un sito,`,`poi uno stile`],[`Pick a site,`,`then a style`]),text:[e(`Plate è una raccolta di template per portfolio, pensata per essere personalizzata con l’AI. Sei categorie (cinema e video, architettura, fotografia, prodotto, editoriale e portfolio), ognuna con tre stili: diciotto look in tutto.`,`Plate is a collection of portfolio templates made to be customised with AI. Six categories (film and video, architecture, photography, product, editorial and portfolio), each with three styles: eighteen looks in all.`),e(`La categoria decide le parole, i filtri, i servizi e le opzioni di contatto; lo stile decide colori, caratteri e un solo accento che attraversa tutto il sito. Prima di scegliere si può aprire il sito completo in ogni stile.`,`The category sets the words, filters, services and contact options; the style sets the colours, fonts and one accent that runs through the whole site. Before choosing, you can open the full site in every style.`),e(`Poi basta incollare un prompt in Claude Code, Codex, Gemini o Antigravity: sostituisce immagini e testi con i tuoi. Il template è in React e Vite e si compra una volta sola, con il codice sorgente completo e senza abbonamento.`,`Then you paste one prompt into Claude Code, Codex, Gemini or Antigravity, and it swaps in your pictures and words. The template is built with React and Vite and is a one-time purchase, with the full source code and no subscription.`)]}},icarus:{challenge:e(`Raccontare un mito antico in modo che sia chi guarda a decidere quanto in fretta si cade.`,`Tell an ancient myth so that the visitor decides how fast the fall goes.`),solution:{title:e([`Sei capitoli,`,`una sola caduta`],[`Six chapters,`,`one fall`]),text:[e(`Icarus è un racconto a scorrimento ispirato a Ovidio, in sei capitoli: Sogno, Ascesa, Sole, Frattura, Caduta e Silenzio. Al centro c’è una scultura di marmo in 3D, le cui ali di cera si sciolgono mentre si cade.`,`Icarus is a scroll-driven story after Ovid in six chapters: Dream, Ascent, Sun, Fracture, Fall and Silence. At its centre is a 3D marble sculpture whose wax wings melt as you fall.`),e(`Ogni capitolo si apre in una galleria di immagini, la musica è facoltativa e alla fine restano solo piume, da toccare.`,`Each chapter opens into a picture gallery, the music is optional, and at the end only feathers remain, ready to be touched.`),e(`Il modello 3D è nato con Tripo AI, il rig è fatto in Blender e l’esperienza web con three.js e Vite, senza framework per l’interfaccia.`,`The 3D model started in Tripo AI, the rig was made in Blender and the web experience with three.js and Vite, with no UI framework.`)]},awards:[{title:`CSS Design Awards`,text:e(`Icarus è tra i candidati dall’8 dicembre 2026, nella categoria Art.`,`Icarus was nominated on 8 December 2026, in the Art category.`),url:`https://www.cssdesignawards.com/sites/icarus/51022`}]},coinsole:{challenge:e(`Trasformare un Mac in una console arcade per i giochi di chi lo usa.`,`Turn a Mac into an arcade console for your own games.`),solution:{title:e([`Inserisci un gettone`,`e gioca`],[`Drop in a coin`,`and play`]),text:[e(`Coinsole è un’app per Mac gratuita e open source. Aggiungi app per Mac, giochi web in HTML, eseguiti in una sandbox, o cartelle di gioco: entrano nello scaffale, con la copertina e la scheda che preferisci.`,`Coinsole is a free, open-source Mac app. Add Mac apps, HTML web games, which run in a sandbox, or game folders: each joins the shelf, with a cover and an info card if you like.`),e(`Funziona con i controller Bluetooth Xbox, DualSense e DualShock e riempie lo schermo con un cabinato al neon. I gettoni servono solo a ricreare l’atmosfera della sala giochi: non vengono mai addebitati soldi veri.`,`It works with Bluetooth Xbox, DualSense and DualShock controllers and fills the screen with a neon arcade cabinet. Coins are there for the arcade feeling only: no real money is ever charged.`)]},results:{title:e([`Disponibile ora.`,`Gratis e open source.`],[`Out now.`,`Free and open source.`]),text:[e(`La versione 1.2 si scarica per macOS 12 o successivi, con tre giochi inclusi: Frisbee Beach, Meteor Run e Pixel Serpent.`,`Version 1.2 is available to download for macOS 12 or later, with three games included: Frisbee Beach, Meteor Run and Pixel Serpent.`)]},awards:[{title:`CSS Design Awards`,text:e(`Coinsole è tra i candidati dal 28 novembre 2026, nella categoria App.`,`Coinsole was nominated on 28 November 2026, in the App category.`),url:`https://www.cssdesignawards.com/sites/coinsole/50919`}]},anvibe:{challenge:e(`Il vibe coding era nuovo, veloce e difficile da seguire. Volevo capire chi lo stava costruendo e raccontarlo ad altri designer e maker.`,`Vibe coding was new, fast-moving and hard to follow. I wanted to understand who was building it, and to show it to other designers and makers.`),solution:{title:e([`Dalla curiosità`,`alla sperimentazione.`],[`From curiosity`,`to experimentation.`]),text:[e(`Anvibe è il mio laboratorio indipendente, nato per esplorare nuovi modi di progettare e costruire attraverso l’intelligenza artificiale.`,`Anvibe is my independent lab, created to explore new ways of designing and building through artificial intelligence.`),e(`Quando Andrej Karpathy ha introdotto il concetto di vibe coding, ho iniziato a sperimentare questo nuovo approccio, intuendone il potenziale per il mondo del design e dello sviluppo di prodotti digitali.`,`When Andrej Karpathy introduced the idea of vibe coding, I started experimenting with this new approach, sensing its potential for design and digital product development.`),e(`Ho partecipato alle competizioni di piattaforme come Bolt.new e Lovable, mettendo alla prova strumenti e metodologie attraverso la realizzazione di prodotti funzionanti.`,`I took part in competitions run by platforms like Bolt.new and Lovable, testing tools and methods by building working products.`),e(`La sperimentazione è diventata anche un’occasione di confronto e condivisione: ho intervistato il team di Emergent e realizzato contenuti video per raccontare ciò che stavo imparando.`,`Experimenting also became a chance to exchange ideas and share: I interviewed the Emergent team and made video content to tell what I was learning.`),e(`In collaborazione con Cosmico Italia, ho esplorato attraverso una serie di video come l’intelligenza artificiale stia trasformando il nostro modo di progettare, lavorare e collaborare.`,`Together with Cosmico Italia, I explored in a series of videos how artificial intelligence is transforming the way we design, work and collaborate.`),e(`Oggi Anvibe continua a essere il mio spazio di ricerca, sperimentazione e innovazione, dove design, codice e intelligenza artificiale si incontrano.`,`Today Anvibe remains my space for research, experimentation and innovation, where design, code and artificial intelligence meet.`)]},results:{title:e([`Raccontare un nuovo`,`modo di lavorare.`],[`Documenting a new`,`way of working.`]),text:[e(`Ne è nata una raccolta di video e interviste che seguono il vibe coding mentre accade: gli strumenti, le competizioni e le persone che li costruiscono.`,`The result is a growing collection of videos and interviews that follow vibe coding as it happens: the tools, the competitions and the people building them.`),e(`Con Cosmico Italia i video hanno guardato al lavoro stesso. Come ha detto Matteo Roversi, Chief Community Officer di Cosmico Italia: “L’AI non è un tool, è un linguaggio.”`,`With Cosmico Italia the videos looked at work itself. As Matteo Roversi, Chief Community Officer at Cosmico Italia, put it: “AI isn’t a tool, it’s a language.”`),e(`Non si tratta di fare le stesse cose più in fretta, ma di ripensare flussi, processi e collaborazione: chi ha un’idea può oggi iniziare a realizzarla subito.`,`It isn’t about doing the same things faster, but about rethinking flows, processes and collaboration: anyone with an idea can now start making it real straight away.`)]},videos:[{title:`VibeCoding - Building the Future`,text:e(`Esploriamo il futuro del Vibecoding e come design, code e AI creativity si fondono in un unico laboratorio creativo.`,`We explore the future of VibeCoding and how design, code and AI creativity come together in a single creative lab.`),url:`https://www.youtube.com/watch?v=dWN34Ter9co`},{title:e(`Come ripensiamo il lavoro nell’era dell’AI?`,`How do we rethink work in the age of AI?`),text:e(`Intervista con Matteo Roversi, Chief Community Officer di Cosmico Italia, sul progetto Vibe Working e la visione su come costruire professionisti capaci di lavorare in sinergia con l’AI.`,`An interview with Matteo Roversi, Chief Community Officer at Cosmico Italia, on the Vibe Working project and how to develop professionals who can work in synergy with AI.`),url:`https://www.youtube.com/watch?v=OfJWco_2yyI`},{title:e(`Cosa sono le vibes?`,`What are vibes?`),text:e(`Intervista con Matteo Roversi, Chief Community Officer di Cosmico Italia, per approfondire il concetto di “vibes” e come questo approccio sta trasformando il modo in cui lavoriamo e creiamo.`,`An interview with Matteo Roversi, Chief Community Officer at Cosmico Italia, digging into the idea of “vibes” and how this approach is changing the way we work and create.`),url:`https://www.youtube.com/watch?v=AOOzgS50IJg`},{title:e(`Intervista a Paolo Gervasi - Vibe writing`,`Interview with Paolo Gervasi - Vibe writing`),text:e(`Intervista a Paolo Gervasi sul Vibe writing, esplorando come l’AI e nuovi approcci creativi stanno rivoluzionando la scrittura e la comunicazione.`,`An interview with Paolo Gervasi on vibe writing, exploring how AI and new creative approaches are transforming writing and communication.`),url:`https://www.youtube.com/watch?v=Dw7jQ-qAoEE`}],quote:{text:e(`Sono arrivato al vibe coding da designer. Con strumenti come Cursor, Bolt.new e Lovable posso trasformare un’idea visiva in codice funzionante molto più in fretta di prima e capire subito se funziona. Non è solo questione di velocità: è poter prototipare, provare e pubblicare mentre l’idea è ancora viva, senza perdere il gusto del design.`,`I came to vibe coding as a designer. With tools like Cursor, Bolt.new and Lovable I can turn a visual idea into working code far faster than before, and find out quickly whether it works. It isn’t only about speed: it’s about prototyping, testing and shipping while the idea is still alive, without losing the design taste that makes it worth shipping.`),name:`Fausto Melchiorre`,role:`Founder, Anvibe`}},tacto:{challenge:e(`Quando la batteria del mouse si scarica, il lavoro si ferma.`,`When the battery of your mouse runs out, work stops.`),solution:{title:e([`Un iPhone come`,`dispositivo di riserva`],[`An iPhone as`,`the backup in your pocket`]),text:[e(`Tacto trasforma l’iPhone o l’iPad in un trackpad, una tastiera e una superficie di controllo per il Mac, per quando la batteria del mouse è scarica.`,`Tacto turns an iPhone or iPad into a trackpad, a keyboard and a control surface for a Mac, for when the battery of your mouse is gone.`),e(`Il trackpad si muove con un dito, scorre con due e clicca con un tocco. La tastiera invia i tasti del Mac e le scorciatoie di modifica più comuni, e i controlli offrono preset per Work, Figma, Final Cut e VS Code.`,`The trackpad moves with one finger, scrolls with two and clicks with a tap. The keyboard sends Mac keys and the most common editing shortcuts, and the controls offer presets for Work, Figma, Final Cut and VS Code.`),e(`Un’app desktop per Mac permette di personalizzare la tastiera e i controlli per lavorare con Figma o con qualsiasi altro strumento. Riceve il collegamento sulla rete locale e può condividere lo schermo e le cartelle scelte. Le app sono scritte in SwiftUI.`,`A desktop app for Mac lets you customise the keyboard and controls to work with Figma or any other tool. It receives the connection over the local network and can share its screen and chosen folders. The apps are written in SwiftUI.`)]}},voicestyle:{challenge:e(`Mi piace parlare con l’AI anche quando guido, ma le app di chat non sono pensate per l’auto: le icone sono piccole e difficili da raggiungere.`,`I like talking to AI even when I’m driving, but chat apps aren’t made for the car: the icons are small and hard to reach.`),solution:{title:e([`Un solo pulsante,`,`anche in auto`],[`One button,`,`even in the car`]),text:[e(`VoiceStyle nasce da un’abitudine: parlare con l’AI mentre guido. Con le app di chat che usavo non era comodo, così ho deciso di costruirne una mia.`,`VoiceStyle began with a habit: talking to AI while I drive. The chat apps I was using weren’t comfortable for it, so I decided to build my own.`),e(`A casa la uso come un normale compagno vocale, con la trascrizione dal vivo, le note con riassunto e le azioni da fare. In auto cambio modalità: resta un solo grande pulsante, che non mi distrae mentre guido e mi lascia parlare con l’AI.`,`At home I use it as a regular voice companion, with a live transcript, notes with a summary and next steps. In the car I switch mode: there is just one big button, which doesn’t distract me while I drive and still lets me talk with the AI.`),e(`Dietro ci sono due AI: Apple Intelligence, gratuita e sul dispositivo, e un modello vocale in tempo reale per la voce più naturale. Diciotto skin, dal memphis al brutalista, cambiano l’aspetto di tutta l’app. È scritta in Swift e SwiftUI, senza librerie di terze parti.`,`Two AIs sit behind it: Apple Intelligence, free and on the device, and a real-time voice model for the most natural voice. Eighteen skins, from Memphis to brutalist, change the whole look of the app. It is written in Swift and SwiftUI, with no third-party libraries.`)]}}}),Ri={cookie:`fm_consent`,version:1,days:183};function zi(){let e=document.cookie.match(RegExp(`(?:^|; )${Ri.cookie}=([^;]*)`));if(!e)return null;try{let t=JSON.parse(decodeURIComponent(e[1]));return t.v===Ri.version&&typeof t.stats==`boolean`?t:null}catch{return null}}function Bi(e){let t={v:Ri.version,date:new Date().toISOString(),stats:e},n=location.protocol===`https:`?`; Secure`:``;return document.cookie=`${Ri.cookie}=${encodeURIComponent(JSON.stringify(t))}; Max-Age=${Ri.days*86400}; Path=/; SameSite=Lax${n}`,t}var Vi=e=>`<p>${e}</p>`,Hi=e=>`<ul>${e.map(e=>`<li>${e}</li>`).join(``)}</ul>`,Ui=(e,t)=>`<a href="${e}" target="_blank" rel="noopener noreferrer">${t}</a>`;function Wi(e,t,n){let r=`<a href="mailto:${t.email}">${t.email}</a>`,i=Math.round(Ri.days/30.5);return{title:e(`Privacy e cookie`,`Privacy and cookies`),updated:e(`Aggiornata al 1 dicembre 2026`,`Updated 1 December 2026`),intro:e(`Come tratto i tuoi dati quando visiti il sito o mi scrivi, secondo il GDPR (Regolamento UE 2016/679).`,`How I handle your data when you visit the site or write to me, under the GDPR (EU Regulation 2016/679).`),sections:[{id:`titolare`,title:e(`Chi tratta i tuoi dati`,`Who handles your data`),body:Vi(`Fausto Melchiorre, ${t.location}. ${t.legal}.`)+Vi(`${r}, ${t.phone}.`)},{id:`dati`,title:e(`Quali dati, e perché`,`Which data, and why`),body:Hi([n?e(`<strong>Modulo di contatto</strong>: nome, email, azienda (facoltativa) e messaggio, inviati tramite Web3Forms, il servizio che gestisce il modulo, per risponderti (misure precontrattuali, art. 6.1.b).`,`<strong>Contact form</strong>: name, email, company (optional) and message, sent through Web3Forms, the service that handles the form, so I can reply (steps before a contract, art. 6.1.b).`):e(`<strong>Modulo di contatto</strong>: prepara il messaggio nella tua app di posta o su WhatsApp. Il sito non invia né conserva nulla: i dati mi arrivano solo se premi invio lì.`,`<strong>Contact form</strong>: it prepares your message in your email app or on WhatsApp. The site sends and stores nothing: your data reaches me only if you press send there.`),e(`<strong>Email, telefono e WhatsApp</strong>: i recapiti e ciò che mi scrivi, per risponderti e gestire il rapporto (art. 6.1.b).`,`<strong>Email, phone and WhatsApp</strong>: your details and what you write, to reply and manage the relationship (art. 6.1.b).`),e(`<strong>Navigazione</strong>: indirizzo IP, browser, orario e pagine richieste, per far funzionare e proteggere il sito (legittimo interesse, art. 6.1.f).`,`<strong>Browsing</strong>: IP address, browser, time and pages requested, to run and protect the site (legitimate interest, art. 6.1.f).`),e(`<strong>Statistiche</strong>, solo se le accetti: pagine, dispositivo, zona approssimativa, clic e scorrimento, anche con mappe di calore e registrazioni delle visite, per migliorare il sito (consenso, art. 6.1.a).`,`<strong>Statistics</strong>, only if you accept them: pages, device, approximate area, clicks and scrolling, including heatmaps and visit recordings, to improve the site (consent, art. 6.1.a).`)])},{id:`cookie`,title:`Cookie`,body:Hi([e(`<strong>${Ri.cookie}</strong> (di questo sito, necessario): ricorda la tua scelta per ${i} mesi.`,`<strong>${Ri.cookie}</strong> (this site, essential): remembers your choice for ${i} months.`),e(`<strong>_ga, _ga_*</strong> (Google Analytics, solo se accetti): distinguono le visite, fino a 2 anni.`,`<strong>_ga, _ga_*</strong> (Google Analytics, only if you accept): tell visits apart, up to 2 years.`),e(`<strong>_hjSessionUser_*</strong> (Hotjar, solo se accetti): riconosce il browser, fino a 1 anno.`,`<strong>_hjSessionUser_*</strong> (Hotjar, only if you accept): recognises the browser, up to 1 year.`),e(`<strong>_hjSession_*</strong> (Hotjar, solo se accetti): tiene insieme la visita, 30 minuti.`,`<strong>_hjSession_*</strong> (Hotjar, only if you accept): holds a visit together, 30 minutes.`)])+Vi(e(`Puoi cambiare idea quando vuoi con “Preferenze cookie”, in fondo alle pagine e nel menu. Se rifiuti dopo aver accettato, i cookie statistici vengono cancellati.`,`You can change your mind at any time with “Cookie preferences”, at the foot of the pages and in the menu. If you reject after accepting, the statistics cookies are deleted.`))},{id:`fornitori`,title:e(`Chi riceve i dati`,`Who receives the data`),body:Hi([e(`Il fornitore che ospita il sito.`,`The provider that hosts the site.`),`${Ui(`https://policies.google.com/privacy`,`Google`)}: ${e(`Google Analytics, con il tuo consenso`,`Google Analytics, with your consent`)}.`,`${Ui(`https://www.hotjar.com/legal/policies/privacy/`,`Hotjar (Contentsquare)`)}: ${e(`statistiche, con il tuo consenso`,`statistics, with your consent`)}.`])+Vi(e(`Non vendo i tuoi dati e non li uso per la pubblicità. Alcuni fornitori li trattano fuori dallo Spazio economico europeo, con le garanzie del GDPR (Data Privacy Framework o clausole contrattuali standard).`,`I do not sell your data or use it for advertising. Some providers process it outside the European Economic Area, with GDPR safeguards (Data Privacy Framework or standard contractual clauses).`))},{id:`conservazione`,title:e(`Per quanto tempo`,`For how long`),body:Hi(e([`Richieste senza seguito: al massimo 12 mesi.`,`Clienti: per il rapporto e poi per i termini di legge, di norma 10 anni per la contabilità.`,`Statistiche: Google Analytics al massimo 14 mesi, Hotjar 365 giorni.`,`Dati tecnici di navigazione: per i tempi brevi del fornitore di hosting.`],[`Enquiries that lead nowhere: 12 months at most.`,`Clients: for the relationship and then as the law requires, usually 10 years for accounts.`,`Statistics: Google Analytics 14 months at most, Hotjar 365 days.`,`Technical browsing data: for the hosting provider’s short periods.`]))},{id:`diritti`,title:e(`I tuoi diritti`,`Your rights`),body:Vi(e(`Puoi chiedere di vedere, correggere, cancellare o ricevere i tuoi dati, limitarne l’uso, opporti e ritirare il consenso. Scrivi a ${r}.`,`You can ask to see, correct, delete or receive your data, limit its use, object and withdraw consent. Write to ${r}.`))+Vi(e(`Puoi anche presentare un reclamo al ${Ui(`https://www.garanteprivacy.it`,`Garante per la protezione dei dati personali`)}.`,`You can also lodge a complaint with the ${Ui(`https://www.garanteprivacy.it`,`Italian Data Protection Authority`)}.`))}]}}var Gi=`https://api.web3forms.com/submit`,Ki=`eb8df3bc-1a05-4c67-96e9-c4e624f35d31`,qi=`/cv/Fausto-Melchiorre-CV.pdf`,Ji=[`Cometa`,`Quarzo`,`Marea`,`Prisma`,`Orbita`,`Lanterna`],Yi=(e,...t)=>t.map(t=>`/work/${e}/${t}`);function Xi(e){let t={name:`FAUSTO`,fullName:`Fausto Melchiorre`,descriptor:`Portfolio`,role:`Product Designer & Creative Technologist`,basedIn:e(`Di base in Italia`,`Based in Italy`),tagline:e(`Ciao, sono Fausto`,`Hi, I’m Fausto`),email:`faustobase@hotmail.com`,location:e(`Pescara, Abruzzo, Italia`,`Pescara, Abruzzo, Italy`),legal:e(`NOCODO di Fausto Melchiorre · P.IVA 02368850687`,`NOCODO by Fausto Melchiorre · VAT no. 02368850687`),whatsapp:`https://wa.me/393314578008`,phone:`+39 331 457 8008`,social:[{name:`LinkedIn`,url:`https://www.linkedin.com/in/fausto-melchiorre-37883a54/`}]},n={description:e(`Fausto Melchiorre, Product Designer e Creative Technologist in Italia: design, codice e intelligenza artificiale.`,`Fausto Melchiorre, Product Designer and Creative Technologist based in Italy: design, code and artificial intelligence.`),loading:e(`Caricamento`,`Loading`),homeLabel:`Fausto Melchiorre, home`,languageLabel:e(`Lingua`,`Language`),back:e(`Indietro`,`Back`),menu:`Menu`,close:e(`Chiudi`,`Close`),menuLabel:e(`Principale`,`Main`),nav:{home:`Home`,studio:e(`Chi sono`,`About me`),services:e(`Approccio`,`Approach`),projects:e(`Lavori`,`Work`),lab:`Lab`,contact:e(`Contatti`,`Contact`),privacy:e(`Privacy e cookie`,`Privacy and cookies`)},allProjects:e(`Vedi tutti i progetti`,`See all projects`),ownWork:e(`Idee, esperimenti e prodotti.`,`Ideas, experiments and products.`),openFor:e(`Aperto a collaborazioni`,`Open for collaborations`),ownWorkNote:e(`Progetti indipendenti nati dalla curiosità e dalla voglia di sperimentare. Esploro nuove interazioni, sviluppo strumenti creativi e costruisco prodotti digitali attraverso il design, il codice e l’intelligenza artificiale.`,`Independent projects born from curiosity and the wish to experiment. I explore new interactions, build creative tools and make digital products through design, code and artificial intelligence.`),categories:{product:`Product Design`,tech:`Creative Technology`,own:e(`Prodotti indipendenti`,`Independent Products`)},themeDark:e(`Modalità scura`,`Dark mode`),themeLight:e(`Modalità chiara`,`Light mode`),soundOn:e(`Audio on`,`Sound on`),soundOff:e(`Audio off`,`Sound off`),open:e(`Esplora il progetto`,`Explore project`),privacy:e(`Privacy e cookie`,`Privacy and cookies`),cookiePrefs:e(`Preferenze cookie`,`Cookie preferences`),titles:{studio:e(`Chi sono`,`About me`),services:e(`Approccio`,`Approach`),contact:e(`Contatti`,`Contact`),projects:e(`Lavori`,`Work`),lab:`Lab`,privacy:e(`Privacy e cookie`,`Privacy and cookies`),notFound:e(`Pagina non trovata`,`Page not found`)},backToTop:e(`Torna su`,`Back to top`),explore:e(`Scopri i miei lavori`,`Discover my work`),roleLabel:e(`Ruolo`,`Role`),skillsLabel:e(`Competenze`,`Skills`),clientWork:e(`Collaborazioni professionali`,`Professional collaborations`),clientWorkNote:e(`Una selezione di progetti sviluppati in collaborazione con aziende, startup e team creativi, affrontando sfide diverse attraverso il design e la tecnologia.`,`A selection of projects developed together with companies, startups and creative teams, tackling different challenges through design and technology.`),projectsEyebrow:e(`Portfolio`,`Portfolio`),projectsTitle:e(`Idee che prendono forma.`,`Ideas taking shape.`),projectsLead:e(`Una selezione di prodotti digitali, collaborazioni professionali ed esperimenti indipendenti. Tra design, tecnologia e nuove forme di interazione.`,`A selection of digital products, professional collaborations and independent experiments. Between design, technology and new forms of interaction.`),footerTitle:e(`Facciamo qualcosa di interessante.`,`Let’s make something interesting.`),footerText:e(`Mi incuriosiscono sempre le idee nuove, le collaborazioni creative e le occasioni per costruire qualcosa di diverso.`,`I’m always curious about new ideas, creative collaborations and opportunities to build something different.`),footerCta:e(`Scrivimi`,`Get in touch`),talk:e(`Parliamone`,`Let’s talk`),projectList:e(`Tutti i progetti`,`All projects`),visit:e(`Visita il sito`,`Visit the website`),nextProject:e(`Prossimo progetto`,`Next project`),challenge:`Challenge`,solution:e(`Soluzione`,`Solution`),results:e(`Risultati`,`Results`),videos:e(`Video`,`Videos`),watch:e(`Guarda su YouTube`,`Watch on YouTube`),awards:e(`Riconoscimenti`,`Recognition`),seeAward:e(`Vedi la candidatura`,`View the nomination`),notFound:e(`Questa pagina non esiste`,`This page doesn’t exist`),notFoundCode:e(`Errore 404 · Pagina non trovata`,`Error 404 · Page not found`),notFoundText:e(`Il link potrebbe essere errato o la pagina spostata. Torniamo da dove eravamo partiti.`,`The link may be broken, or the page has moved. Let’s get you back to where it makes sense.`),explore404:e(`Vedi i progetti`,`See the projects`),toHome:e(`Torna alla home`,`Back to the home page`)},r={scroll:`Scroll`,aboutEyebrow:e(`Chi sono`,`About me`),about:e(`Sono un designer multidisciplinare. Con design, codice e AI trasformo le idee in cose belle da usare.`,`I’m a multidisciplinary designer. I use design, code and AI to turn ideas into things people enjoy using.`),visionEyebrow:e(`La mia visione`,`My vision`),vision:e(`Il design non è dove mi fermo. È da dove parto.`,`Design is not where I stop. It’s where I start.`),visionMore:e(`Credo che le cose più interessanti nascano quando la creatività incontra la tecnologia e la curiosità diventa qualcosa di concreto.`,`I believe the most interesting things happen when creativity meets technology, and curiosity becomes something tangible.`)},i=Li(e),a={nocodo:{role:`Founder · Designer & Developer`,skills:`UX/UI · Web · Agentic coding`},wefi:{role:`3D Interactive Designer`,skills:`3D · Motion · Social`},akanano:{role:`Founder · Product Owner`,skills:`AI · Figma plugin · Product`},"tidy-ai":{role:`Designer & Builder`,skills:`Figma plugin · AI`},alsayegh:{role:`Webflow Developer`,skills:`Webflow · Web development`},vectary:{role:`Product Designer`,skills:`UX/UI · Interaction · 3D`},mago:{role:`Product Designer (UX/UI)`,skills:`UI/UX · Art direction · Video · 3D renders`},lotm:{role:`Senior Full Stack AI Developer`,skills:`Webflow · AI workflows · Creative coding`},easycatasto:{role:`Product Designer`,skills:`UX/UI · Landing page · SEO`},caiz:{role:`3D Product & Motion Designer`,skills:`Micro-interactions · UX/UI · 3D`},coinsole:{role:`Designer & Developer`,skills:`Mac app · Open source · Game design`},anvibe:{role:`Founder · AI Builder`,skills:`AI · Creative coding · Agentic coding`},numerix:{role:`Designer & Developer`,skills:`Game design · Web app`},spora:{role:`Designer & Developer`,skills:`Interactive 3D · Web · Creative coding`},localform:{role:`Designer & Developer`,skills:`Chrome extension · AI agents · Open source`},plate:{role:`Designer & Developer`,skills:`Web templates · React · AI-ready`},icarus:{role:`Designer & Developer`,skills:`WebGL · Interactive 3D · Storytelling`},tacto:{role:`Designer & Developer`,skills:`iOS · iPad · Mac`},voicestyle:{role:`Designer & Developer`,skills:`iOS · Voice AI`}};return{brand:t,ui:n,home:r,projects:[{slug:`nocodo`,name:`Nocodo Studio`,type:`Creative Studio · Website`,category:`own`,text:e(`Il mio studio creativo a Pescara, dal 2023: siti web, UX/UI, mobile app e agentic coding.`,`My creative studio in Pescara, since 2023: websites, UX/UI, mobile apps and agentic coding.`),lab:!0,url:e(`https://www.nocodo.it`,`https://www.nocodo.it/en`),images:Yi(`nocodo`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`)},{slug:`wefi`,name:`Wefi`,type:`3D Interactive · Social`,category:`tech`,text:e(`Un percorso tra 3D, fintech e comunicazione digitale, con visualizzazioni di prodotto e campagne social.`,`Exploring the intersection of 3D design, fintech and digital communication through product visualizations and social campaigns.`),images:Yi(`wefi`,`cover.webp`,`1.jpg`,`2.jpg`,`3.jpg`)},{slug:`akanano`,name:`Akanano`,type:`AI Plugin`,category:`own`,text:e(`Un plugin AI per Figma che esplora la grafica generativa e flussi di lavoro di design più intelligenti.`,`A creative AI plugin for Figma, exploring generative graphics and smarter design workflows.`),lab:!0,url:`https://www.figma.com/community/plugin/1575228691946757283/akanano-ai-nano-banana-google-gemini-2-5-3-pro`,images:Yi(`akanano`,`cover-pixel.webp`,`shot-1.webp`,`shot-2.webp`,`shot-3.webp`,`shot-4.webp`,`shot-5b.webp`)},{slug:`tidy-ai`,name:`TidyAI`,type:`Figma Plugin · AI`,category:`own`,text:e(`Un plugin per Figma che organizza le immagini con l’AI: trova i doppioni, le etichetta e le rinomina.`,`A Figma plugin that organises images with AI: it finds duplicates, tags them and renames them.`),lab:!0,images:Yi(`tidy-ai`,`cover.webp`,`shot-2.webp`,`shot-1.webp`,`shot-3.webp`)},{slug:`alsayegh`,name:`Alsayegh Creative`,type:`Webflow Development`,category:`tech`,text:e(`La presenza digitale di un’agenzia creativa, portata in vita con lo sviluppo Webflow.`,`Bringing a creative agency’s digital presence to life through Webflow development.`),url:`https://alsayeghcreative.com/`,images:Yi(`alsayegh`,`cover.webp`,`shot-1.webp`,`shot-2.png`,`shot-3.jpg`,`shot-4.jpg`,`shot-5.jpg`)},{slug:`lotm`,soon:!0,first:!0,name:`Loon On The Moon`,type:`Creative Studio · Webflow · AI`,category:`tech`,text:e(`Un servizio creativo tech-first che unisce brand strategy, storytelling, contenuti e flussi di lavoro con l’AI.`,`A tech-first creative service combining brand strategy, storytelling, content and AI-powered workflows.`),images:[]},{slug:`mago`,name:`Mago`,type:`UX/UI · Web Apps · Apps`,category:`product`,text:e(`Una piattaforma di collaborazione visiva per aziende, scuole e sanità: riunioni che si avviano con un tocco, in sala e a distanza.`,`A visual collaboration platform for enterprise, education and healthcare: meetings that start with one touch, in the room and remotely.`),url:`https://mago.io/`,images:Yi(`mago`,`cover.webp`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`,`4.webp`)},{slug:`vectary`,name:`Vectary`,type:`UX/UI · 3D · SaaS`,category:`product`,text:e(`Il nuovo onboarding di una piattaforma per creare design 3D interattivi direttamente nel browser.`,`A new onboarding flow for a platform that creates interactive 3D designs right in the browser.`),url:`https://www.vectary.com/`,images:Yi(`vectary`,`1.webp`,`1.webp`,`2.webp`,`3.webp`,`5.webp`,`4.webp`)},{slug:`easycatasto`,name:`easycatasto`,type:`Landing Page · SEO · Webflow`,category:`product`,text:e(`Un servizio immobiliare complesso, reso più accessibile con un’esperienza digitale chiara e mirata.`,`Making a complex property service more accessible through a clear, focused digital experience.`),url:`https://easycatasto.it/`,images:Yi(`easycatasto`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`)},{slug:`caiz`,name:`Caiz`,type:`Web · 3D · Motion`,category:`tech`,text:e(`Un sito che unisce 3D e motion per raccontare il brand su ogni schermo.`,`A website bringing 3D and motion together to tell the brand’s story on every screen.`),images:Yi(`caiz`,`hero.webp`,`hero.webp`,`2.webp`,`3.webp`)},{slug:`coinsole`,name:`Coinsole`,type:`Mac App · Open Source`,category:`own`,text:e(`La sala giochi di una volta, ripensata come esperienza per macOS gratuita e open source.`,`Reimagining the classic arcade as a free, open-source macOS experience.`),lab:!0,url:`https://coinsole.app/`,images:Yi(`coinsole`,`cover-black.webp`,`shot-1.webp`,`shot-2.webp`,`shot-3.webp`,`shot-4.webp`)},{slug:`anvibe`,name:`Anvibe`,type:`Design Studio Lab`,category:`own`,text:e(`Il mio spazio di sperimentazione tra design, AI, creative coding e nuovi prodotti digitali.`,`My experimental playground for design, AI, creative coding and new digital products.`),lab:!0,images:Yi(`anvibe`,`cover-2.webp`,`shot-1.webp`)},{slug:`numerix`,name:`Numerix`,type:`Game · Web App`,category:`own`,text:e(`Un’app dedicata al SuperEnalotto e ad altri giochi di numeri, con statistiche sulle estrazioni e un generatore con l’AI.`,`An app for SuperEnalotto and other number games, with draw statistics and an AI generator.`),lab:!0,url:`https://numerix-kappa.vercel.app/`,images:Yi(`numerix`,`cover.webp`,`4.webp`,`2.webp`,`3.webp`)},{slug:`spora`,name:`Spora`,type:`Interactive 3D · Web`,category:`own`,text:e(`Un osservatorio botanico immaginario: piante in 3D, una rete di micelio da far crescere e un microscopio da esplorare.`,`A fictional botanical observatory: 3D plants, a mycelium network you can grow and a microscope to explore.`),lab:!0,url:`https://anvibe.github.io/greensite/`,images:Yi(`spora`,`cover.webp`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`,`4.webp`)},{slug:`icarus`,name:`Icarus`,type:`WebGL · 3D Storytelling`,category:`own`,text:e(`Il mito di Icaro da scorrere: una scultura di marmo in 3D, ali di cera che si sciolgono e un ultimo cielo di piume.`,`The myth of Icarus, told by scrolling: a 3D marble sculpture, melting wax wings and a last sky of feathers.`),lab:!0,url:`https://anvibe.github.io/icarus/`,images:Yi(`icarus`,`cover.webp`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`,`4.webp`)},{slug:`plate`,name:`Plate`,type:`Website Templates · AI`,category:`own`,text:e(`Template di siti portfolio per studi creativi, divisi per professione e stile: li scegli e li personalizzi con lo strumento AI che già usi.`,`Portfolio website templates for creative studios, sorted by profession and style: pick one and make it yours with the AI tool you already use.`),lab:!0,url:`https://www.getplate.dev/`,images:Yi(`plate`,`logo.webp`,`cover.webp`,`1.webp`,`2.webp`,`3.webp`,`4.webp`)},{slug:`localform`,name:`Localform`,type:`Chrome Extension · AI · Open Source`,category:`own`,text:e(`Un’estensione per Chrome che modifica a vista il sito che stai costruendo in locale, poi lascia che il tuo assistente AI scriva le modifiche nel codice.`,`A Chrome extension to edit the site you are building on localhost by eye, then let your AI coding agent write the changes into your code.`),lab:!0,url:`https://github.com/anvibe/localform`,images:Yi(`localform`,`cover.webp`,`overview.webp`,`1.webp`,`2.webp`,`3.webp`,`4.webp`),film:`/work/localform/film.mp4`},{slug:`tacto`,soon:!0,name:`Tacto`,type:`iOS & iPad App · Mac Companion`,category:`own`,text:e(`Un’app per iPhone e iPad che sostituisce il mouse quando la batteria è scarica, con un’app per Mac per personalizzare tastiera e controlli.`,`An iPhone and iPad app that steps in when your mouse battery is gone, with a Mac app to customise the keyboard and controls for Figma or any tool.`),lab:!0,images:Yi(`tacto`,`cover.webp`,`shot-1.webp`,`shot-2.webp`,`shot-3.webp`)},{slug:`voicestyle`,soon:!0,name:`VoiceStyle`,type:`iOS App · Voice AI`,category:`own`,text:e(`Un compagno vocale con AI per iPhone, pensato anche per l’auto: un solo grande pulsante per parlare senza distrarsi.`,`A voice-first AI companion for iPhone, made for the car too: one big button to talk without getting distracted.`),lab:!0,images:Yi(`voicestyle`,`cover.webp`,`shot-1.webp`,`shot-2.webp`,`shot-3.webp`)}].map(e=>({...e,...i[e.slug],...a[e.slug]})).sort((e,t)=>Qi(e.slug)-Qi(t.slug)),headline:{phrases:e([[`Ciao,`,`sono`,`Fausto`],[`Disegno.`,`Costruisco.`,`Sperimento.`],[`Scorri`,`per vedere`,`di più ↓`]],[[`Hi,`,`I’m`,`Fausto`],[`I design.`,`I build.`,`I experiment.`],[`Scroll`,`to see`,`more ↓`]]),enter:{duration:.8,ease:`power4.out`,stagger:.022},hold:2.8,leave:{duration:.5,ease:`power3.in`,stagger:.012}},studio:{eyebrow:`Product Designer & Creative Technologist`,title:e([`Designer per formazione,`,`maker per curiosità.`],[`Designer by background.`,`Builder by curiosity.`]),lead:e(`Sono un designer multidisciplinare. Progetto prodotti digitali, costruisco esperienze interattive e sperimento nuove possibilità attraverso il design, il codice e l’intelligenza artificiale.`,`I’m a multidisciplinary designer. I design digital products, build interactive experiences and explore new possibilities through design, code and artificial intelligence.`),available:e(`Al momento lavoro come freelance e sono aperto a collaborazioni a lungo e a breve termine.`,`I’m currently working as a freelancer and open for collaborations, long and short term.`),discover:e(`La mia storia`,`Discover my story`),photoAlt:e(`La mia scrivania, con un monitor acceso`,`My desk, with a monitor switched on`),story:{eyebrow:e(`Qualcosa su di me`,`A little about me`),title:e(`La curiosità è sempre il mio punto di partenza.`,`Curiosity has always been my starting point.`),subtitle:e(`Dagli oggetti fisici alle interfacce digitali, dalle esperienze interattive ai software con l’intelligenza artificiale.`,`From physical objects to digital interfaces, from interactive experiences to AI-powered software.`),photoAlt:e(`Io alla scrivania, davanti a un portatile con le forme di questo sito`,`Me at my desk, looking at a laptop that shows the shapes of this site`)},portrait:{name:`Fausto Melchiorre`},what:{eyebrow:e(`Cosa faccio`,`What I do`),title:e([`Dall’idea`,`all’esperienza.`],[`From idea`,`to experience.`]),text:e(`Progetto prodotti digitali, esperienze interattive e contenuti visivi, unendo creatività, design e strumenti di intelligenza artificiale.`,`I design digital products, interactive experiences and visual content, combining creativity, design and artificial intelligence tools.`),items:[{name:`Product & Interaction Design`,text:e(`Prodotti digitali intuitivi, che tengono insieme i bisogni delle persone, gli obiettivi di business e un carattere visivo. Dai primi concept ai design system scalabili.`,`Designing intuitive digital products that balance user needs, business objectives and visual character. From early concepts to scalable design systems.`),icon:`layers`,tone:`violet`},{name:`Creative Technology`,text:e(`Trasformo i concept in esperienze funzionanti con creative coding, sviluppo interattivo e prototipazione rapida. Un ponte tra design e ingegneria.`,`Turning concepts into functional experiences through creative coding, interactive development and rapid prototyping. Bridging the gap between design and engineering.`),icon:`code`,tone:`lime`},{name:e(`3D, Motion & Esperienze immersive`,`3D, Motion & Immersive Experiences`),text:e(`Movimento, spazio e racconto visivo attraverso design 3D, animazione, grafica in tempo reale e ambienti interattivi.`,`Exploring movement, space and visual storytelling through 3D design, animation, real-time graphics and interactive environments.`),icon:`play`,tone:`orange`},{name:e(`AI & Innovazione indipendente`,`AI & Independent Innovation`),text:e(`Strumenti creativi, applicazioni con l’AI, giochi sperimentali e software open source. Cerco nuovi modi in cui persone e sistemi intelligenti possono creare insieme.`,`Building creative tools, AI-powered applications, experimental games and open-source software. Exploring new ways for humans and intelligent systems to create together.`),icon:`grid`,tone:`violet`}],link:e(`Il mio approccio`,`My approach`)},experience:{eyebrow:e(`Il mio percorso`,`My journey`),title:e(`In continua evoluzione.`,`Always evolving.`),text:e(`Dal design industriale ai prodotti digitali, dalla creatività al codice. Ogni esperienza ha contribuito a definire il designer che sono oggi.`,`From industrial design to digital products, from creativity to code. Every experience has shaped the designer I am today.`),items:[{company:`Loon On The Moon`,group:1,role:`Senior Full Stack AI Developer · Webflow Developer`,period:e(`set 2025 – oggi`,`Sep 2025 – Present`),details:[e(`Un servizio creativo tech-first che unisce brand strategy, storytelling, contenuti e flussi di lavoro con l’AI.`,`A tech-first creative service combining brand strategy, storytelling, content and AI-powered workflows.`),e(`Aiuta startup e aziende tech a costruire narrazioni di marca, sistemi di contenuti e flussi AI scalabili.`,`It helps startups and tech companies build brand narratives, content systems and scalable AI workflows.`)]},{company:`Caiz`,group:1,role:`3D Product & Motion Designer · Micro-interactions, UX/UI, Web3`,period:e(`ago 2025 – dic 2025`,`Aug 2025 – Dec 2025`),details:[e(`Micro-interazioni, motion graphics e animazioni di interfaccia per web e mobile, con contenuti 3D in linea con il design Web3.`,`Micro-interactions, motion graphics and UI animations for web and mobile, plus 3D assets in line with Web3 design.`),e(`Realizzate con Spline, GSAP, Lottie e Framer, ottimizzate per le prestazioni, insieme a designer e sviluppatori.`,`Built with Spline, GSAP, Lottie and Framer, optimised for performance, together with designers and developers.`)]},{company:`Akanano`,group:1,role:`Product Owner · Vibe Coder`,period:e(`ott 2025 – oggi`,`Oct 2025 – Present`),details:[e(`Ho fondato e guidato una piattaforma di generazione e modifica di immagini con l’AI dentro Figma, con modelli come Google Gemini, Nano Banana e Imagen.`,`Founded and led an AI image generation and editing platform inside Figma, using models such as Google Gemini, Nano Banana and Imagen.`),e(`Prodotto seguito dall’inizio alla fine: strategia e roadmap, ricerca con gli utenti, UX/UI, sviluppo, lancio e iterazioni.`,`Owned the product end to end: strategy and roadmap, user research, UX/UI, development, launch and iteration.`),e(`Posizionamento, prezzi, abbonamenti e acquisizione utenti, misurando adozione e feedback.`,`Defined positioning, pricing, subscriptions and user acquisition, tracking adoption and feedback.`)]},{company:`Anvibe`,group:1,role:`AI Builder · Agentic Coding`,period:e(`mag 2024 – lug 2026`,`May 2024 – Jul 2026`),details:[e(`Ho fondato un design studio lab per sperimentare il vibe coding e costruire nuovi strumenti e plugin con l’AI.`,`Founded a design studio lab to experiment with vibe coding and build new tools and plugins with AI.`)]},{company:`WeFi`,group:1,role:`Senior 3D Interactive Designer`,period:e(`ott 2024 – mag 2025`,`Oct 2024 – May 2025`),details:[e(`Mockup 3D per nuovi prodotti e social media, e UI design.`,`3D mock-ups for new products and social media, and UI design.`)]},{company:`Nocodo`,group:2,role:`Senior Product UX/UI Designer`,period:e(`gen 2023 – oggi`,`Jan 2023 – Present`),details:[e(`Fondatore: aiuto le aziende a crescere con il design, unendo tecnologie no-code e sviluppo tradizionale.`,`Founder: helping businesses succeed through design, combining no-code technologies with traditional coding.`)]},{company:`Fiverr`,group:1,role:`UX/UI Designer (Webflow, Peachweb) · AR/AI Designer · 3D Real-Time · WebXR`,period:e(`giu 2024 – ago 2025`,`Jun 2024 – Aug 2025`),details:[e(`Elementi 3D interattivi e funzionanti per siti, e-commerce e altre applicazioni digitali.`,`Fully functional, interactive 3D elements for websites, e-commerce and other digital applications.`)]},{company:`Upwork`,group:1,role:`UX/UI Designer (Webflow, Peachworlds) · AR/AI Designer · 3D Real-Time · WebXR`,period:e(`lug 2024 – mag 2025`,`Jul 2024 – May 2025`)},{company:`Vectary`,group:2,role:`3D Designer Tester`,period:e(`gen 2023 – apr 2024`,`Jan 2023 – Apr 2024`)},{company:`Infinity Audio`,group:2,role:`UX/UI Designer`,period:e(`giu 2022 – ago 2022`,`Jun 2022 – Aug 2022`)},{company:`SiteManager`,group:2,role:`Beta Tester (UX/UI)`,period:e(`gen 2022 – mar 2022`,`Jan 2022 – Mar 2022`),details:[e(`Una piattaforma che aiuta agenzie e professionisti del web a creare design system e a collaborare con sviluppatori e clienti.`,`A platform that helps agencies and web professionals build design systems and work with developers and clients.`)]},{company:e(`Mago (ex Valarea)`,`Mago (formerly Valarea)`),group:2,role:`Product Designer (UX/UI)`,period:e(`mar 2020 – nov 2021`,`Mar 2020 – Nov 2021`)},{company:`IDRO51 Creative Design Studio`,group:3,role:`Freelance Designer`,period:e(`gen 2014 – feb 2020`,`Jan 2014 – Feb 2020`),details:[e(`Web design, visualizzazione architettonica 3D e graphic design.`,`Web design, 3D architectural visualisation and graphic design.`)]},{company:`Mezzomagazine`,group:3,role:e(`Direttore commerciale · Graphic designer · Giornalista enogastronomico`,`Sales Director · Graphic Designer · Food and Wine Journalist`),period:e(`gen 2010 – nov 2013`,`Jan 2010 – Nov 2013`)}],periods:[{years:e(`2024 — oggi`,`2024 — Present`),name:`AI & Creative Technology`,text:e(`Intelligenza artificiale, sviluppo di prodotti, creative coding e sperimentazione.`,`Artificial intelligence, product development, creative coding and experimentation.`)},{years:`2020 — 2024`,name:`Product & Interaction Design`,text:e(`Prodotti digitali, piattaforme SaaS, UX/UI ed esperienze interattive.`,`Digital products, SaaS platforms, UX/UI and interactive experiences.`)},{years:`2010 — 2020`,name:`Design & Visual Communication`,text:e(`Comunicazione visiva, graphic design, visualizzazione 3D e web design.`,`Visual communication, graphic design, 3D visualisation and web design.`)}],more:e(`Mostra tutte le esperienze`,`Show all roles`),less:e(`Mostra meno`,`Show fewer`),link:e(`Il mio profilo LinkedIn`,`My LinkedIn profile`)},education:{title:e(`Formazione e riconoscimenti.`,`Education and recognition.`),studyLabel:e(`Formazione`,`Education`),study:[{name:`ISIA`,text:e(`Laurea triennale · Design industriale`,`Bachelor’s degree · Industrial Design`)},{name:`SUPSI, Lugano`,text:e(`Master · Interaction Design`,`Master’s degree · Interaction Design`)}],recognitionLabel:e(`Riconoscimenti`,`Recognition`),recognition:[{name:`Interaction Awards, 2019`,text:e(`Finalista · U-Bot`,`Finalist · U-Bot`)},{name:`Telegram X, 2022`,text:e(`4° posto · AR Masks`,`4th place · AR Masks`)},{name:`CSS Design Awards, 2026`,text:e(`Candidatura, categoria Art · Icarus`,`Nominee, Art category · Icarus`),url:`https://www.cssdesignawards.com/sites/icarus/51022`},{name:`CSS Design Awards, 2026`,text:e(`Candidatura, categoria App · Coinsole`,`Nominee, App category · Coinsole`),url:`https://www.cssdesignawards.com/sites/coinsole/50919`}]},beyond:{eyebrow:e(`Oltre i clienti`,`Beyond client work`),title:e(`Non tutto parte da un brief.`,`Not everything starts with a brief.`),text:[e(`Alcuni dei progetti a cui tengo di più nascono da una domanda, da una curiosità o dalla voglia di capire se una cosa si può fare.`,`Some of my favourite projects begin with a question, a curiosity or simply the desire to see if something is possible.`),e(`Con i miei esperimenti esploro nuove interfacce, strumenti creativi, giochi e prodotti con l’AI. È dove metto in discussione le abitudini, imparo nuove tecnologie e trasformo le idee in esperienze che funzionano.`,`Through my independent experiments, I explore new interfaces, creative tools, games and AI-powered products. It’s where I challenge assumptions, learn new technologies and turn ideas into working experiences.`)],link:e(`Esplora il Lab`,`Explore my Lab`),items:[{slug:`coinsole`,name:`Coinsole`,text:e(`Un gioco open source per macOS`,`Open-source gaming on macOS`)},{slug:`akanano`,name:`Akanano`,text:e(`Strumenti creativi`,`Creative tools`)},{slug:`anvibe`,name:`Anvibe`,text:e(`Design, AI e creative coding`,`Design, AI and creative coding`)}]},next:{title:e(`E adesso?`,`What’s next?`),text:[e(`Mi interessa lavorare con persone curiose, team ambiziosi e aziende che esplorano il futuro delle esperienze digitali.`,`I’m interested in working with curious people, ambitious teams and companies exploring the future of digital experiences.`),e(`Che si tratti di un nuovo ruolo, di una collaborazione creativa o di un’idea da esplorare, parliamone.`,`Whether it’s a new role, a creative collaboration or an idea worth exploring, let’s talk.`)],cv:{file:qi,label:e(`Scarica il CV`,`Download my CV`)}}},services:{eyebrow:e(`Come lavoro`,`How I work`),title:e(`Le persone prima. La tecnologia come possibilità.`,`People first. Technology as a possibility.`),lead:e(`Un approccio che mette al centro le persone, unendo ricerca, design, tecnologia e intelligenza artificiale.`,`An approach that puts people at the centre, bringing together research, design, technology and artificial intelligence.`),discover:e(`Scopri il processo`,`Discover the process`),approachEyebrow:e(`Human-centered design process`,`Human-centered design process`),approachTitle:e([`Un processo in`,`continua evoluzione.`],[`A process that`,`keeps evolving.`]),approachNote:e(`Design + Tecnologia + AI. L’utente rimane al centro di tutte le fasi: il processo non è lineare, ma circolare e iterativo.`,`Design + Technology + AI. The user stays at the centre of every phase: the process is not linear but circular and iterative.`),approach:[{id:`understand`,name:e(`Comprendere`,`Understand`),question:e(`Per chi sto progettando?`,`Who am I designing for?`),text:e(`Ascolto le persone, analizzo il contesto e identifico bisogni, comportamenti e problemi reali.`,`I listen to people, study the context and identify real needs, behaviours and problems.`),tags:e(`User research · Interviste · Analisi del contesto`,`User research · Interviews · Context analysis`)},{id:`define`,name:e(`Definire`,`Define`),question:e(`Quale problema voglio risolvere?`,`Which problem do I want to solve?`),text:e(`Trasformo ciò che emerge dalla ricerca in obiettivi chiari, bilanciando esigenze degli utenti, strategia di business e fattibilità tecnologica.`,`I turn what research reveals into clear goals, balancing user needs, business strategy and technical feasibility.`),tags:e(`Strategia · User journey · Requisiti`,`Strategy · User journey · Requirements`)},{id:`design`,name:e(`Progettare`,`Design`),question:e(`Quali possibilità posso esplorare?`,`Which possibilities can I explore?`),text:e(`Esploro diverse soluzioni attraverso il design, la sperimentazione, la prototipazione e l’intelligenza artificiale.`,`I explore different solutions through design, experimentation, prototyping and artificial intelligence.`),tags:e(`Ideazione · UX/UI · Prototipazione`,`Ideation · UX/UI · Prototyping`)},{id:`validate`,name:e(`Validare`,`Validate`),question:e(`Funziona davvero per le persone?`,`Does it really work for people?`),text:e(`Coinvolgo gli utenti, raccolgo feedback e verifico le ipotesi. Itero le soluzioni per migliorare usabilità, accessibilità ed esperienza.`,`I involve users, gather feedback and test assumptions. I iterate to improve usability, accessibility and experience.`),tags:e(`User testing · Feedback · Iterazione`,`User testing · Feedback · Iteration`)},{id:`realize`,name:e(`Realizzare`,`Realize`),question:e(`Come trasformo l’idea in realtà?`,`How do I turn the idea into reality?`),text:e(`Collaboro con i team o sviluppo direttamente il prodotto, monitorando i risultati e continuando a migliorarlo anche dopo il lancio.`,`I work with teams or build the product myself, tracking results and keeping on improving it after launch.`),tags:e(`Sviluppo · Agentic coding · Analisi dei risultati`,`Development · Agentic coding · Results analysis`)}],letterAlt:e(`Lettera {letter}`,`Letter {letter}`),bandLabel:e(`Design, codice, motion`,`Design, code, motion`),beliefEyebrow:e(`La mia filosofia`,`My philosophy`),beliefTitle:e(`L’AI accelera il processo. Le persone gli danno una direzione.`,`AI speeds up the process. People give it a direction.`),beliefText:e(`Credo in un design guidato dai bisogni delle persone e potenziato dalla tecnologia. L’intelligenza artificiale amplia le possibilità creative, ma empatia, pensiero critico e sensibilità progettuale rimangono fondamentali.`,`I believe in design led by people’s needs and strengthened by technology. Artificial intelligence widens creative possibilities, but empathy, critical thinking and design sensitivity remain essential.`),stackEyebrow:e(`Cosa uso ogni giorno`,`What I use every day`),stackTitle:e(`Gli strumenti evolvono. Il metodo rimane.`,`Tools evolve. The method stays.`),stack:[{name:`Research & Design`,tone:`violet`,blocks:[{name:`Figma`,use:e(`Interfacce`,`Interfaces`)},{name:`FigJam`,use:e(`Workshop e user journey`,`Workshops and user journeys`)},{name:e(`Prototipi`,`Prototypes`),use:e(`Idee da provare`,`Ideas to try out`)}]},{name:`AI & Agentic Coding`,tone:`lime`,blocks:[{name:`Claude Code`,use:`Agentic coding`},{name:`Codex`,use:`Agentic coding`},{name:`Gemini`,use:e(`AI generativa`,`Generative AI`)},{name:`Cursor`,use:e(`Editor con AI`,`AI editor`)}]},{name:`Creative Development`,tone:`orange`,blocks:[{name:`JavaScript`,use:e(`Il linguaggio del web`,`The language of the web`)},{name:`React`,use:e(`Interfacce`,`Interfaces`)},{name:`Next.js`,use:e(`App e siti`,`Apps and websites`)},{name:`GSAP`,use:e(`Animazione`,`Animation`)}]},{name:`3D & Motion`,tone:`violet`,blocks:[{name:`Cinema 4D`,use:`3D`},{name:`Three.js`,use:e(`3D sul web`,`3D on the web`)},{name:`Spline`,use:e(`3D interattivo`,`Interactive 3D`)},{name:`Vectary`,use:e(`3D collaborativo`,`Collaborative 3D`)}]},{name:`Native Development`,tone:`lime`,blocks:[{name:`Swift`,use:e(`App per Mac e iPhone`,`Mac and iPhone apps`)},{name:`SwiftUI`,use:e(`Interfacce Apple`,`Apple interfaces`)},{name:`Kotlin`,use:e(`App per Android`,`Android apps`)}]},{name:`Infrastructure`,tone:`orange`,blocks:[{name:`Supabase`,use:e(`Database e accessi`,`Database and auth`)},{name:`Vercel`,use:`Deploy`},{name:`Stripe`,use:e(`Pagamenti`,`Payments`)}]}],faqEyebrow:e(`Principi`,`Principles`),faqTitle:e(`In cosa credo.`,`What I believe in.`),faq:[{q:`People first`,a:e(`Progettare per le persone, non per la tecnologia.`,`Designing for people, not for technology.`)},{q:`Learn by doing`,a:e(`Sperimentare, testare e imparare continuamente.`,`Experimenting, testing and learning continuously.`)},{q:`Build with purpose`,a:e(`Costruire esperienze che generano valore reale.`,`Building experiences that create real value.`)}]},lab:{eyebrow:e(`Esperimenti`,`Experiments`),title:e(`Il mio laboratorio`,`My creative lab`),lead:e(`Motion, 3D ed esperimenti: lavori realizzati e cose provate per curiosità.`,`Motion, 3D and experiments: finished pieces and things tried out of curiosity.`),columns:[[{video:`city-3d`,ratio:`16 / 9`,title:e(`Isolato in 3D`,`3D city block`),tag:e(`3D interattivo`,`Interactive 3D`)},{video:`desk`,ratio:`524 / 630`,title:e(`Sulla scrivania`,`On the desk`),tag:e(`Animazione`,`Animation`)},{demo:`ring`,ratio:`1 / 1`,ground:`#171717`,title:e(`Anello in 3D`,`3D ring`),tag:e(`Dal vivo · Nocodo`,`Live · Nocodo`)},{demo:`bounce`,ratio:`4 / 3`,ground:`#d0ff00`,title:e(`Rimbalzo`,`Bounce`),tag:`Motion · Nocodo`},{video:`pixel-kick`,ratio:`16 / 9`,title:`Pixel Kick`,tag:e(`Gioco in pixel art`,`Pixel art game`)}],[{image:`bananas`,ratio:`16 / 9`,title:e(`Banane pop`,`Pop bananas`),tag:e(`Illustrazione`,`Illustration`)},{video:`coin-box`,ratio:`528 / 642`,title:e(`Scatola e monete`,`Box and coins`),tag:e(`Render 3D`,`3D render`)},{demo:`dots`,ratio:`4 / 5`,ground:`#f7f6f3`,title:e(`Campo di punti`,`Dot field`),tag:e(`Dal vivo · Nocodo`,`Live · Nocodo`)},{video:`kiosk`,ratio:`960 / 466`,title:e(`ATM Wefi`,`Wefi ATM`),tag:e(`Configuratore 3D`,`3D configurator`)},{pictures:[1,2,3,4,5,6,7].map(e=>`/lab/portrait-${e}.webp`),ratio:`16 / 9`,title:e(`Ritratti con l’AI`,`AI portraits`),tag:e(`Studi di stile`,`Style studies`)}],[{video:`ducks`,ratio:`476 / 636`,title:e(`Paperelle`,`Rubber ducks`),tag:e(`Render 3D`,`3D render`)},{demo:`web`,ratio:`4 / 3`,ground:`#7050ff`,title:e(`Dal desktop al telefono`,`From desktop to phone`),tag:`UI motion · Nocodo`},{demo:`shapes`,ratio:`4 / 3`,ground:`#ff5428`,title:e(`Forme e lettere`,`Shapes into letters`),tag:`Motion · Nocodo`},{image:`immersive-hall`,ratio:`16 / 9`,title:e(`Sala immersiva`,`Immersive hall`),tag:e(`Visione 3D`,`3D vision`)},{video:`robot`,ratio:`4 / 5`,title:e(`Robot in volo`,`Flying robot`),tag:e(`Video AI · Runway`,`AI video · Runway`)},{image:`data-rings`,ratio:`16 / 9`,title:e(`Cerchi di dati`,`Data rings`),tag:`Visual`}]],wide:{video:`unboxing`,ratio:`16 / 9`,title:e(`Wefi in 3D`,`Wefi in 3D`),tag:`Motion`},homemadeEyebrow:e(`Nel mio laboratorio`,`From my workshop`),homemadeTitle:e(`Cose che sto costruendo`,`Things I’m building`),homemadeCommand:e(`ls ~/fausto/in-cantiere`,`ls ~/fausto/in-progress`),homemade:Ji,badge:e(`In arrivo`,`Coming soon`),soon:e(`Disponibile a breve`,`Available soon`)},contact:{eyebrow:e(`Mettiti in contatto`,`Get in touch`),title:e(`Contattami`,`Contact me`),lead:e(`Hai un progetto in mente? Mi piacerebbe saperne di più. Inviami un messaggio e risponderò il prima possibile.`,`Have a project in mind? I’d love to hear about it. Send me a message and I’ll reply as soon as I can.`),formTitle:e(`Parliamone`,`Let’s talk`),formText:e(`Sono sempre disponibile a discutere nuovi progetti, idee creative o opportunità per far parte della tua visione.`,`I’m always happy to discuss new projects, creative ideas or ways to be part of your vision.`),hours:e(`Lunedì - Venerdì, 9:00 - 18:00`,`Monday - Friday, 9:00 - 18:00`),details:{email:`Email`,phone:e(`Telefono e WhatsApp`,`Phone and WhatsApp`),location:e(`Posizione`,`Location`),hours:e(`Orari di lavoro`,`Working hours`)},fields:{nome:e(`Nome`,`Name`),email:`Email`,azienda:e(`Azienda`,`Company`),messaggio:e(`Messaggio`,`Message`),website:e(`Sito web`,`Website`)},consent:e(`Acconsento al trattamento dei miei dati per essere ricontattato.`,`I agree to my data being processed so that you can reply to me.`),send:e(`Invia messaggio`,`Send message`),errors:{nome:e(`Scrivi il tuo nome.`,`Enter your name.`),email:e(`Scrivi un indirizzo email valido, per esempio nome@dominio.it.`,`Enter a valid email address, for example name@domain.com.`),messaggio:e(`Scrivi il tuo messaggio.`,`Write your message.`),consenso:e(`Serve il tuo consenso per poterti rispondere.`,`I need your consent to reply to you.`)},status:{check:e(`Controlla i campi evidenziati.`,`Check the highlighted fields.`),ready:e(`Il messaggio è pronto nella tua app di posta: premi invio lì per spedirlo. Non si è aperta?`,`Your message is ready in your email app: press send there. Didn’t it open?`),openEmail:e(`Apri l’email`,`Open the email`),useWhatsapp:e(`Usa WhatsApp`,`Use WhatsApp`),sending:e(`Invio in corso…`,`Sending…`),sent:e(`Messaggio inviato. Ti risponderò il prima possibile.`,`Message sent. I’ll reply as soon as I can.`),failed:e(`Invio non riuscito: il messaggio non è partito. Puoi spedirlo così:`,`The message could not be sent. You can send it this way instead:`)},subject:e(`Richiesta dal sito`,`Website enquiry`),endpoint:Gi,key:Ki},cookies:{label:`Cookie`,title:e(`Posso contare le visite?`,`May I count your visit?`),text:e(`Uso un cookie per ricordare la tua scelta. Se accetti, uso anche le statistiche per capire quali progetti incuriosiscono. Niente pubblicità.`,`I use one cookie to remember your choice. If you accept, I also use statistics to see which projects people explore. No advertising.`),accept:e(`Accetta`,`Accept`),reject:e(`Rifiuta`,`Reject`),choose:e(`Scegli tu`,`Let me choose`),save:e(`Salva la scelta`,`Save my choice`),needed:e(`Necessari`,`Essential`),neededText:e(`Ricorda la tua scelta per sei mesi.`,`Remembers your choice for six months.`),always:e(`Sempre attivi`,`Always on`),stats:e(`Statistiche`,`Statistics`),statsText:e(`Pagine viste, clic e registrazioni delle visite, con`,`Pages seen, clicks and visit recordings, with`)},privacy:Wi(e,t,Gi),quip:{line:e(`Non ho tempo per queste cose.`,`I don’t have time for that.`),punch:e(`Resto comunque più designer di te.`,`Still more of a designer than you.`),maybe:e(`Forse.`,`Maybe.`),close:e(`Ci sta`,`Fair enough`)},soon:{line:e(`Questo progetto è in arrivo.`,`This project is coming soon.`),punch:e(`Sto ancora lavorando a come raccontarlo: tornerà presto.`,`I’m still working on how to present it. It will be back soon.`),maybe:e(`Presto!`,`Soon!`),close:e(`Ok, aspetto`,`Okay, I’ll wait`)}}}var Zi=[`nocodo`,`akanano`,`wefi`,`plate`,`coinsole`,`localform`],Qi=e=>{let t=Zi.indexOf(e);return t<0?Zi.length:t},$i=`en`,ea=()=>$i,ta,X,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa;function pa(e){$i=e===`it`?`it`:`en`,{brand:ta,ui:X,home:na,projects:ra,headline:ia,studio:aa,services:oa,lab:sa,contact:ca,cookies:la,privacy:ua,quip:da,soon:fa}=Xi((e,t)=>$i===`en`?t:e)}pa(`en`);var ma=[...ra.flatMap(e=>e.images.map((t,n)=>({key:`${e.slug}:${n}`,source:t}))),{key:`about:studio`,source:`/about/studio.webp`},{key:`about:workspace`,source:`/about/workspace.webp`}],ha=e=>e.validity.valid&&(e.type===`checkbox`||!e.required||e.value.trim()!==``);function ga(e){let t=ha(e),n=e.form.querySelector(`[data-error="${e.name}"]`);return e.setAttribute(`aria-invalid`,String(!t)),n&&(n.textContent=t?``:ca.errors[e.name]),t}function _a(e,t,n=[]){let r=e.querySelector(`.contact-form__status`);r.textContent=t;for(let{href:e,label:t,external:i}of n){let n=Object.assign(document.createElement(`a`),{href:e,textContent:t});i&&Object.assign(n,{target:`_blank`,rel:`noopener noreferrer`}),r.append(` `,n)}return r.querySelector(`a`)}function va({nome:e,email:t,azienda:n,messaggio:r}){let{fields:i}=ca,a=[r,``,`${i.nome}: ${e}`,`${i.email}: ${t}`];return n&&a.push(`${i.azienda}: ${n}`),{subject:`${ca.subject}: ${e}`,body:a.join(`
`)}}async function ya(e){let t=[...e.querySelectorAll(`[name]:not([name="website"])`)].filter(e=>!ga(e));if(t.length){_a(e,ca.status.check),t[0].focus();return}let n=new FormData(e);if(n.get(`website`))return;let r=Object.fromEntries([`nome`,`email`,`azienda`,`messaggio`].map(e=>[e,String(n.get(e)??``).trim()])),{subject:i,body:a}=va(r),o=`mailto:${ta.email}?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(a)}`,s=e.dataset.endpoint;if(!s){_a(e,ca.status.ready,[{href:o,label:ca.status.openEmail},{href:`${ta.whatsapp}?text=${encodeURIComponent(`${i}\n\n${a}`)}`,label:ca.status.useWhatsapp,external:!0}]).click();return}let c=e.querySelector(`[type="submit"]`);c.disabled=!0,_a(e,ca.status.sending);try{let t=await fetch(s,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({access_key:ca.key,subject:i,from_name:`Fausto portfolio`,name:r.nome,email:r.email,company:r.azienda,message:r.messaggio})}),n=await t.json().catch(()=>({}));if(!t.ok||!n.success)throw Error(n.message||`HTTP ${t.status}`);e.reset(),_a(e,ca.status.sent)}catch(t){console.warn(`Contact form:`,t.message),_a(e,ca.status.failed,[{href:o,label:ca.status.openEmail}])}finally{c.disabled=!1}}function ba(){document.addEventListener(`submit`,e=>{e.target.matches(`.contact-form`)&&(e.preventDefault(),ya(e.target))}),document.addEventListener(`input`,e=>{e.target.closest(`.contact-form`)&&e.target.getAttribute(`aria-invalid`)===`true`&&ga(e.target)})}var xa=1e3,Sa=1001,Ca=1002,wa=1003,Ta=1004,Ea=1005,Da=1006,Oa=1007,ka=1008,Aa=1009,ja=1010,Ma=1011,Na=1012,Pa=1013,Fa=1014,Ia=1015,La=1016,Ra=1017,za=1018,Ba=1020,Va=35902,Ha=35899,Ua=1021,Wa=1022,Ga=1023,Ka=1026,qa=1027,Ja=1028,Ya=1029,Xa=1030,Za=1031,Qa=1033,$a=33776,eo=33777,to=33778,no=33779,ro=35840,io=35841,ao=35842,oo=35843,so=36196,co=37492,lo=37496,uo=37488,fo=37489,po=37490,mo=37491,ho=37808,go=37809,_o=37810,vo=37811,yo=37812,bo=37813,xo=37814,So=37815,Co=37816,wo=37817,To=37818,Eo=37819,Do=37820,Oo=37821,ko=36492,Ao=36494,jo=36495,Mo=36283,No=36284,Po=36285,Fo=36286,Io=2300,Lo=2301,Ro=2302,zo=2303,Bo=2400,Vo=2401,Ho=2402,Uo=3200,Wo=`srgb`,Go=`srgb-linear`,Ko=`linear`,qo=`srgb`,Jo=7680,Yo=35044,Xo=2e3;function Zo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $o(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function es(){let e=$o(`canvas`);return e.style.display=`block`,e}var ts={};function ns(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rs(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function is(...e){e=rs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function as(...e){e=rs(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function os(...e){let t=e.join(` `);t in ts||(ts[t]=!0,is(...e))}function ss(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cs={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},us=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ds=Math.PI/180,fs=180/Math.PI;function ps(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(us[e&255]+us[e>>8&255]+us[e>>16&255]+us[e>>24&255]+`-`+us[t&255]+us[t>>8&255]+`-`+us[t>>16&15|64]+us[t>>24&255]+`-`+us[n&63|128]+us[n>>8&255]+`-`+us[n>>16&255]+us[n>>24&255]+us[r&255]+us[r>>8&255]+us[r>>16&255]+us[r>>24&255]).toLowerCase()}function ms(e,t,n){return Math.max(t,Math.min(n,e))}function hs(e,t){return(e%t+t)%t}function gs(e,t,n){return(1-n)*e+n*t}function _s(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function vs(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ys(e,t){if(t.constructor===Float32Array)return e;let n=vs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bs(e,t){if(t.constructor===Float32Array)return e;let n=vs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xs=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ms(this.x,e.x,t.x),this.y=ms(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ms(this.x,e,t),this.y=ms(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ms(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ms(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ss=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:is(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ms(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ws.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ws.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ms(this.x,e.x,t.x),this.y=ms(this.y,e.y,t.y),this.z=ms(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ms(this.x,e,t),this.y=ms(this.y,e,t),this.z=ms(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ms(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cs.copy(this).projectOnVector(e),this.sub(Cs)}reflect(e){return this.sub(Cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ms(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cs=new Z,ws=new Ss,Ts=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return os(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Es.makeScale(e,t)),this}rotate(e){return os(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Es.makeRotation(-e)),this}translate(e,t){return os(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Es.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Es=new Ts,Ds=new Ts().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Os=new Ts().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ks(){let e={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=js(e.r),e.g=js(e.g),e.b=js(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ms(e.r),e.g=Ms(e.g),e.b=Ms(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ko:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Go]:{primaries:t,whitePoint:r,transfer:Ko,toXYZ:Ds,fromXYZ:Os,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Wo},outputColorSpaceConfig:{drawingBufferColorSpace:Wo}},[Wo]:{primaries:t,whitePoint:r,transfer:qo,toXYZ:Ds,fromXYZ:Os,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Wo}}}),e}var As=ks();function js(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ms(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ns,Ps=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=$o(`canvas`)),Ns.width=e.width,Ns.height=e.height;let t=Ns.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=$o(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=js(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(js(t[e]/255)*255):t[e]=js(t[e]);return{data:t,width:e.width,height:e.height}}return is(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Fs=0,Is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fs++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ls(r[t].image)):e.push(Ls(r[t]))}else e=Ls(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ls(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ps.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(is(`Texture: Unable to serialize Texture.`),{})}var Rs=0,zs=new Z,Bs=class e extends ls{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sa,i=Sa,a=Da,o=ka,s=Ga,c=Aa,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rs++}),this.uuid=ps(),this.name=``,this.source=new Is(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new xs(0,0),this.repeat=new xs(1,1),this.center=new xs(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ts,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zs).x}get height(){return this.source.getSize(zs).y}get depth(){return this.source.getSize(zs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){is(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?is(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x-=Math.floor(e.x);break;case Sa:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y-=Math.floor(e.y);break;case Sa:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bs.DEFAULT_IMAGE=null,Bs.DEFAULT_MAPPING=300,Bs.DEFAULT_ANISOTROPY=1;var Vs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ms(this.x,e.x,t.x),this.y=ms(this.y,e.y,t.y),this.z=ms(this.z,e.z,t.z),this.w=ms(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ms(this.x,e,t),this.y=ms(this.y,e,t),this.z=ms(this.z,e,t),this.w=ms(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ms(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hs=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Da,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vs(0,0,e,t),this.scissorTest=!1,this.viewport=new Vs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Bs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Da,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Us=class extends Hs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ws=class extends Bs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wa,this.minFilter=wa,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Gs=class extends Bs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wa,this.minFilter=wa,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ks=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/qs.setFromMatrixColumn(e,0).length(),i=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ys,e,Xs)}lookAt(e,t,n){let r=this.elements;return $s.subVectors(e,t),$s.lengthSq()===0&&($s.z=1),$s.normalize(),Zs.crossVectors(n,$s),Zs.lengthSq()===0&&(Math.abs(n.z)===1?$s.x+=1e-4:$s.z+=1e-4,$s.normalize(),Zs.crossVectors(n,$s)),Zs.normalize(),Qs.crossVectors($s,Zs),r[0]=Zs.x,r[4]=Qs.x,r[8]=$s.x,r[1]=Zs.y,r[5]=Qs.y,r[9]=$s.y,r[2]=Zs.z,r[6]=Qs.z,r[10]=$s.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=qs.set(r[0],r[1],r[2]).length(),o=qs.set(r[4],r[5],r[6]).length(),s=qs.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Js.copy(this);let c=1/a,l=1/o,u=1/s;return Js.elements[0]*=c,Js.elements[1]*=c,Js.elements[2]*=c,Js.elements[4]*=l,Js.elements[5]*=l,Js.elements[6]*=l,Js.elements[8]*=u,Js.elements[9]*=u,Js.elements[10]*=u,t.setFromRotationMatrix(Js),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Xo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new Z,Js=new Ks,Ys=new Z(0,0,0),Xs=new Z(1,1,1),Zs=new Z,Qs=new Z,$s=new Z,ec=new Ks,tc=new Ss,nc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ms(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ms(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ms(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ms(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ms(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ms(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:is(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tc.setFromEuler(this),this.setFromQuaternion(tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nc.DEFAULT_ORDER=`XYZ`;var rc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ic=0,ac=new Z,oc=new Ss,sc=new Ks,cc=new Z,lc=new Z,uc=new Z,dc=new Ss,fc=new Z(1,0,0),pc=new Z(0,1,0),mc=new Z(0,0,1),hc={type:`added`},gc={type:`removed`},_c={type:`childadded`,child:null},vc={type:`childremoved`,child:null},yc=class e extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=ps(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new nc,r=new Ss,i=new Z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ks},normalMatrix:{value:new Ts}}),this.matrix=new Ks,this.matrixWorld=new Ks,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oc.setFromAxisAngle(e,t),this.quaternion.multiply(oc),this}rotateOnWorldAxis(e,t){return oc.setFromAxisAngle(e,t),this.quaternion.premultiply(oc),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cc.copy(e):cc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),lc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sc.lookAt(lc,cc,this.up):sc.lookAt(cc,lc,this.up),this.quaternion.setFromRotationMatrix(sc),r&&(sc.extractRotation(r.matrixWorld),oc.setFromRotationMatrix(sc),this.quaternion.premultiply(oc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(as(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),_c.child=e,this.dispatchEvent(_c),_c.child=null):as(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gc),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sc.multiply(e.parent.matrixWorld)),e.applyMatrix4(sc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),_c.child=e,this.dispatchEvent(_c),_c.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,e,uc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,dc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};yc.DEFAULT_UP=new Z(0,1,0),yc.DEFAULT_MATRIX_AUTO_UPDATE=!0,yc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bc=class extends yc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xc={type:`move`},Sc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wc={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Ec(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Dc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wo){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,As.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=As.workingColorSpace){return this.r=e,this.g=t,this.b=n,As.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=As.workingColorSpace){if(e=hs(e,1),t=ms(t,0,1),n=ms(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ec(i,r,e+1/3),this.g=Ec(i,r,e),this.b=Ec(i,r,e-1/3)}return As.colorSpaceToWorking(this,r),this}setStyle(e,t=Wo){function n(t){t!==void 0&&parseFloat(t)<1&&is(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:is(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);is(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wo){let n=Cc[e.toLowerCase()];return n===void 0?is(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wo){return As.workingToColorSpace(Oc.copy(this),e),Math.round(ms(Oc.r*255,0,255))*65536+Math.round(ms(Oc.g*255,0,255))*256+Math.round(ms(Oc.b*255,0,255))}getHexString(e=Wo){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=As.workingColorSpace){As.workingToColorSpace(Oc.copy(this),t);let n=Oc.r,r=Oc.g,i=Oc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=As.workingColorSpace){return As.workingToColorSpace(Oc.copy(this),t),e.r=Oc.r,e.g=Oc.g,e.b=Oc.b,e}getStyle(e=Wo){As.workingToColorSpace(Oc.copy(this),e);let t=Oc.r,n=Oc.g,r=Oc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wc),this.setHSL(wc.h+e,wc.s+t,wc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wc),e.getHSL(Tc);let n=gs(wc.h,Tc.h,t),r=gs(wc.s,Tc.s,t),i=gs(wc.l,Tc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oc=new Dc;Dc.NAMES=Cc;var kc=class extends yc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nc,this.environmentIntensity=1,this.environmentRotation=new nc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ac=new Z,jc=new Z,Mc=new Z,Nc=new Z,Pc=new Z,Fc=new Z,Ic=new Z,Lc=new Z,Rc=new Z,zc=new Z,Bc=new Vs,Vc=new Vs,Hc=new Vs,Uc=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ac.subVectors(e,t),r.cross(Ac);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ac.subVectors(r,t),jc.subVectors(n,t),Mc.subVectors(e,t);let a=Ac.dot(Ac),o=Ac.dot(jc),s=Ac.dot(Mc),c=jc.dot(jc),l=jc.dot(Mc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nc)!==null&&Nc.x>=0&&Nc.y>=0&&Nc.x+Nc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Nc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Nc.x),s.addScaledVector(a,Nc.y),s.addScaledVector(o,Nc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Bc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),Bc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Bc,i.x),a.addScaledVector(Vc,i.y),a.addScaledVector(Hc,i.z),a}static isFrontFacing(e,t,n,r){return Ac.subVectors(n,t),jc.subVectors(e,t),Ac.cross(jc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ac.subVectors(this.c,this.b),jc.subVectors(this.a,this.b),Ac.cross(jc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Pc.subVectors(r,n),Fc.subVectors(i,n),Lc.subVectors(e,n);let s=Pc.dot(Lc),c=Fc.dot(Lc);if(s<=0&&c<=0)return t.copy(n);Rc.subVectors(e,r);let l=Pc.dot(Rc),u=Fc.dot(Rc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Pc,a);zc.subVectors(e,i);let f=Pc.dot(zc),p=Fc.dot(zc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Fc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ic.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ic,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Pc,a).addScaledVector(Fc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wc=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Kc):Kc.fromBufferAttribute(r,t),Kc.applyMatrix4(e.matrixWorld),this.expandByPoint(Kc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kc),Kc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),tl.subVectors(this.max,el),Jc.subVectors(e.a,el),Yc.subVectors(e.b,el),Xc.subVectors(e.c,el),Zc.subVectors(Yc,Jc),Qc.subVectors(Xc,Yc),$c.subVectors(Jc,Xc);let t=[0,-Zc.z,Zc.y,0,-Qc.z,Qc.y,0,-$c.z,$c.y,Zc.z,0,-Zc.x,Qc.z,0,-Qc.x,$c.z,0,-$c.x,-Zc.y,Zc.x,0,-Qc.y,Qc.x,0,-$c.y,$c.x,0];return!il(t,Jc,Yc,Xc,tl)||(t=[1,0,0,0,1,0,0,0,1],!il(t,Jc,Yc,Xc,tl))?!1:(nl.crossVectors(Zc,Qc),t=[nl.x,nl.y,nl.z],il(t,Jc,Yc,Xc,tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gc=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Kc=new Z,qc=new Wc,Jc=new Z,Yc=new Z,Xc=new Z,Zc=new Z,Qc=new Z,$c=new Z,el=new Z,tl=new Z,nl=new Z,rl=new Z;function il(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rl.fromArray(e,a);let o=i.x*Math.abs(rl.x)+i.y*Math.abs(rl.y)+i.z*Math.abs(rl.z),s=t.dot(rl),c=n.dot(rl),l=r.dot(rl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var al=new Z,ol=new xs,sl=0,cl=class extends ls{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=Ia,this.version=0,this._normalizationScale=e===void 0?void 0:vs(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXYZ(t,al.x,al.y,al.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix4(e),this.setXYZ(t,al.x,al.y,al.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyNormalMatrix(e),this.setXYZ(t,al.x,al.y,al.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.transformDirection(e),this.setXYZ(t,al.x,al.y,al.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ys(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bs(e,this.array):Math.round(e*t)}},ll=class extends cl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ul=class extends cl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},dl=class extends cl{constructor(e,t,n){super(new Float32Array(e),t,n)}},fl=new Wc,pl=new Z,ml=new Z,hl=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);let t=pl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(pl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(ml)),this.expandByPoint(pl.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gl=0,_l=new Ks,vl=new yc,yl=new Z,bl=new Wc,xl=new Wc,Sl=new Z,Cl=class e extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=ps(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Zo(e)?ul:ll)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ts().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _l.makeRotationFromQuaternion(e),this.applyMatrix4(_l),this}rotateX(e){return _l.makeRotationX(e),this.applyMatrix4(_l),this}rotateY(e){return _l.makeRotationY(e),this.applyMatrix4(_l),this}rotateZ(e){return _l.makeRotationZ(e),this.applyMatrix4(_l),this}translate(e,t,n){return _l.makeTranslation(e,t,n),this.applyMatrix4(_l),this}scale(e,t,n){return _l.makeScale(e,t,n),this.applyMatrix4(_l),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yl).negate(),this.translate(yl.x,yl.y,yl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new dl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&is(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)as(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bl.setFromBufferAttribute(n),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,bl.min),this.boundingBox.expandByPoint(Sl),Sl.addVectors(this.boundingBox.max,bl.max),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(bl.min),this.boundingBox.expandByPoint(bl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&as(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)as(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(bl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xl.setFromBufferAttribute(n),this.morphTargetsRelative?(Sl.addVectors(bl.min,xl.min),bl.expandByPoint(Sl),Sl.addVectors(bl.max,xl.max),bl.expandByPoint(Sl)):(bl.expandByPoint(xl.min),bl.expandByPoint(xl.max))}bl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Sl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Sl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Sl.fromBufferAttribute(a,t),o&&(yl.fromBufferAttribute(e,t),Sl.add(yl)),r=Math.max(r,n.distanceToSquared(Sl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&as(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){as(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new cl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new xs,p=new xs,m=new xs,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new cl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sl.fromBufferAttribute(e,t),Sl.normalize(),e.setXYZ(t,Sl.x,Sl.y,Sl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new cl(a,r,i)}if(this.index===null)return is(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wl=new Z,Tl=new Z,El=new Ts,Dl=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wl.subVectors(n,t).cross(Tl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||El.getNormalMatrix(e),r=this.coplanarPoint(wl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ol=0,kl=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ol++}),this.uuid=ps(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){is(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?is(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Dc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Dl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new xs().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xs().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Al=new Z,jl=new Z,Ml=new Z,Nl=new Z,Pl=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Al)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Al.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Al.copy(this.origin).addScaledVector(this.direction,t),Al.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jl.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(jl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=Nl.dot(this.direction),s=-Nl.dot(Ml),c=Nl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jl).addScaledVector(Ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;Al.subVectors(e.center,this.origin);let n=Al.dot(this.direction),r=Al.dot(Al)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Al)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,z=j-P*N,ne=M-F*N,B=z*te-ne*ee,re=L*ne-R*z,ie=ee*R-te*L;if(r){if(B<0||re<0||ie<0)return null}else if((B<0||re<0||ie<0)&&(B>0||re>0||ie>0))return null;let ae=B+re+ie;if(ae===0)return null;let V=I*(B*D+re*A+ie*N);return(ae>0?V<0:V>0)?null:this.at(V/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fl=class extends kl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Dc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Il=new Ks,Ll=new Pl,Rl=new hl,zl=new Z,Bl=new Z,Vl=new Z,Hl=new Z,Ul=new Z,Wl=new Z,Gl=new Z,Kl=new Z,ql=class extends yc{constructor(e=new Cl,t=new Fl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Wl.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ul.fromBufferAttribute(s,e),a?Wl.addScaledVector(Ul,r):Wl.addScaledVector(Ul.sub(t),r))}t.add(Wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(i),Ll.copy(e.ray).recast(e.near),Rl.containsPoint(Ll.origin)===!1&&(Ll.intersectSphere(Rl,zl)===null||Ll.origin.distanceToSquared(zl)>(e.far-e.near)**2)||(Il.copy(i).invert(),Ll.copy(e.ray).applyMatrix4(Il),(n.boundingBox===null||Ll.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ll)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Yl(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Yl(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Yl(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Yl(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Jl(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Kl.copy(s),Kl.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Kl);return l<n.near||l>n.far?null:{distance:l,point:Kl.clone(),object:e}}function Yl(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Bl),e.getVertexPosition(c,Vl),e.getVertexPosition(l,Hl);let u=Jl(e,t,n,r,Bl,Vl,Hl,Gl);if(u){let e=new Z;Uc.getBarycoord(Gl,Bl,Vl,Hl,e),i&&(u.uv=Uc.getInterpolatedAttribute(i,s,c,l,e,new xs)),a&&(u.uv1=Uc.getInterpolatedAttribute(a,s,c,l,e,new xs)),o&&(u.normal=Uc.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};Uc.getNormal(Bl,Vl,Hl,t.normal),u.face=t,u.barycoord=e}return u}var Xl=class extends Bs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=wa,l=wa,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zl=new hl,Ql=new xs(.5,.5),$l=new Z,eu=class{constructor(e=new Dl,t=new Dl,n=new Dl,r=new Dl,i=new Dl,a=new Dl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zl)}intersectsSprite(e){return Zl.center.set(0,0,0),Zl.radius=.7071067811865476+Ql.distanceTo(e.center),Zl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($l.x=r.normal.x>0?e.max.x:e.min.x,$l.y=r.normal.y>0?e.max.y:e.min.y,$l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new Ks,nu=class e{constructor(){this.coordinateSystem=Xo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new eu),n[e].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new eu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ru=class extends Bs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},iu=class extends Bs{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},au=class extends Bs{constructor(e,t,n=Fa,r,i,a,o=wa,s=wa,c,l=Ka,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ou=class extends au{constructor(e,t=Fa,n=301,r,i,a=wa,o=wa,s,c=Ka){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},su=class extends Bs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cu=class e extends Cl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new dl(c,3)),this.setAttribute(`normal`,new dl(l,3)),this.setAttribute(`uv`,new dl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lu=class e extends Cl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new dl(p,3)),this.setAttribute(`normal`,new dl(m,3)),this.setAttribute(`uv`,new dl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function uu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fu(i))i.isRenderTargetTexture?(is(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function du(e){let t={};for(let n=0;n<e.length;n++){let r=uu(e[n]);for(let e in r)t[e]=r[e]}return t}function fu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:As.workingColorSpace}var hu={clone:uu,merge:du},gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vu=class extends kl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uu(e.uniforms),this.uniformsGroups=pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Dc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new xs().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Vs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ts().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ks().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yu=class extends vu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bu=class extends kl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Uo,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends kl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Su(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tu=class extends wu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bo,endingEnd:Bo}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vo:i=e,o=2*t-n;break;case Ho:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Vo:a=e,s=2*n-t;break;case Ho:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Eu=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Du=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ou=class extends wu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ju(n,t,g,y,r);i[p]=ku(x,o,_,b,m)}return i}};function ku(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Au(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ju(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ku(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Au(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Mu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Su(t,this.TimeBufferType),this.values=Su(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Su(e.times,Array),values:Su(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cu(e.settings)&&(n.settings={inTangents:Su(e.settings.inTangents,Array),outTangents:Su(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ou(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case zo:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return is(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cu(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cu(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(as(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(as(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){as(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){as(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Qo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){as(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ro,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Pu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Mu.prototype.ValueTypeName=``,Mu.prototype.TimeBufferType=Float32Array,Mu.prototype.ValueBufferType=Float32Array,Mu.prototype.DefaultInterpolation=Lo;var Fu=class extends Mu{constructor(e,t,n){super(e,t,n)}};Fu.prototype.ValueTypeName=`bool`,Fu.prototype.ValueBufferType=Array,Fu.prototype.DefaultInterpolation=Io,Fu.prototype.InterpolantFactoryMethodLinear=void 0,Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends Mu{constructor(e,t,n,r){super(e,t,n,r)}};Iu.prototype.ValueTypeName=`color`;var Lu=class extends Mu{constructor(e,t,n,r){super(e,t,n,r)}};Lu.prototype.ValueTypeName=`number`;var Ru=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ss.slerpFlat(i,0,a,c-o,a,c,s);return i}},zu=class extends Mu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}};zu.prototype.ValueTypeName=`quaternion`,zu.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends Mu{constructor(e,t,n){super(e,t,n)}};Bu.prototype.ValueTypeName=`string`,Bu.prototype.ValueBufferType=Array,Bu.prototype.DefaultInterpolation=Io,Bu.prototype.InterpolantFactoryMethodLinear=void 0,Bu.prototype.InterpolantFactoryMethodSmooth=void 0;var Vu=class extends Mu{constructor(e,t,n,r){super(e,t,n,r)}};Vu.prototype.ValueTypeName=`vector`;var Hu=new Z,Uu=new Ss,Wu=new Z,Gu=class extends yc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ks,this.projectionMatrix=new Ks,this.projectionMatrixInverse=new Ks,this.coordinateSystem=Xo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hu,Uu,Wu),Wu.x===1&&Wu.y===1&&Wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Uu,Wu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hu,Uu,Wu),Wu.x===1&&Wu.y===1&&Wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Uu,Wu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ku=new Z,qu=new xs,Ju=new xs,Yu=class extends Gu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ku.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ku.x,Ku.y).multiplyScalar(-e/Ku.z),Ku.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ku.x,Ku.y).multiplyScalar(-e/Ku.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Ju),t.subVectors(Ju,qu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xu=class extends Gu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=-90,Qu=1,$u=class extends yc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yu(Zu,Qu,e,t);r.layers=this.layers,this.add(r);let i=new Yu(Zu,Qu,e,t);i.layers=this.layers,this.add(i);let a=new Yu(Zu,Qu,e,t);a.layers=this.layers,this.add(a);let o=new Yu(Zu,Qu,e,t);o.layers=this.layers,this.add(o);let s=new Yu(Zu,Qu,e,t);s.layers=this.layers,this.add(s);let c=new Yu(Zu,Qu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ed=class extends Yu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},td=`\\[\\]\\.:\\/`,nd=RegExp(`[\\[\\]\\.:\\/]`,`g`),rd=`[^\\[\\]\\.:\\/]`,id=`[^`+td.replace(`\\.`,``)+`]`,ad=`((?:WC+[\\/:])*)`.replace(`WC`,rd),od=`(WCOD+)?`.replace(`WCOD`,id),sd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rd),cd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rd),ld=RegExp(`^`+ad+od+sd+cd+`$`),ud=[`material`,`materials`,`bones`,`map`],dd=class{constructor(e,t,n){let r=n||fd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nd,``)}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ud.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){is(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){as(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){as(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){as(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){as(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){as(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){as(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){as(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){as(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){as(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){as(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fd.Composite=dd,fd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fd.prototype.GetterByBindingType=[fd.prototype._getValue_direct,fd.prototype._getValue_array,fd.prototype._getValue_arrayElement,fd.prototype._getValue_toArray],fd.prototype.SetterByBindingTypeAndVersioning=[[fd.prototype._setValue_direct,fd.prototype._setValue_direct_setNeedsUpdate,fd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_array,fd.prototype._setValue_array_setNeedsUpdate,fd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_arrayElement,fd.prototype._setValue_arrayElement_setNeedsUpdate,fd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_fromArray,fd.prototype._setValue_fromArray_setNeedsUpdate,fd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function pd(e,t,n,r){let i=md(r);switch(n){case Ua:return e*t;case Ja:case Ya:return e*t/i.components*i.byteLength;case Xa:case Za:return e*t*2/i.components*i.byteLength;case Wa:return e*t*3/i.components*i.byteLength;case Ga:case Qa:return e*t*4/i.components*i.byteLength;case $a:case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case to:case no:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case io:case oo:return Math.max(e,16)*Math.max(t,8)/4;case ro:case ao:return Math.max(e,8)*Math.max(t,8)/2;case so:case co:case uo:case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lo:case po:case mo:case ho:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ko:case Ao:case jo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Mo:case No:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Po:case Fo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function md(e){switch(e){case Aa:case ja:return{byteLength:1,components:1};case Na:case Ma:case La:return{byteLength:2,components:1};case Ra:case za:return{byteLength:2,components:4};case Fa:case Pa:case Ia:return{byteLength:4,components:1};case Va:case Ha:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?is(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var _d={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new Dc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ts},alphaMap:{value:null},alphaMapTransform:{value:new Ts},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ts}},envmap:{envMap:{value:null},envMapRotation:{value:new Ts},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ts}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ts}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ts},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ts},normalScale:{value:new xs(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ts},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ts}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ts}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ts}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dc(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ts},alphaTest:{value:0},uvTransform:{value:new Ts}},sprite:{diffuse:{value:new Dc(0xffffff)},opacity:{value:1},center:{value:new xs(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ts},alphaMap:{value:null},alphaMapTransform:{value:new Ts},alphaTest:{value:0}}},vd={basic:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:_d.meshbasic_vert,fragmentShader:_d.meshbasic_frag},lambert:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Dc(0)},envMapIntensity:{value:1}}]),vertexShader:_d.meshlambert_vert,fragmentShader:_d.meshlambert_frag},phong:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Dc(0)},specular:{value:new Dc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_d.meshphong_vert,fragmentShader:_d.meshphong_frag},standard:{uniforms:du([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Dc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_d.meshphysical_vert,fragmentShader:_d.meshphysical_frag},toon:{uniforms:du([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Dc(0)}}]),vertexShader:_d.meshtoon_vert,fragmentShader:_d.meshtoon_frag},matcap:{uniforms:du([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:_d.meshmatcap_vert,fragmentShader:_d.meshmatcap_frag},points:{uniforms:du([Q.points,Q.fog]),vertexShader:_d.points_vert,fragmentShader:_d.points_frag},dashed:{uniforms:du([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_d.linedashed_vert,fragmentShader:_d.linedashed_frag},depth:{uniforms:du([Q.common,Q.displacementmap]),vertexShader:_d.depth_vert,fragmentShader:_d.depth_frag},normal:{uniforms:du([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:_d.meshnormal_vert,fragmentShader:_d.meshnormal_frag},sprite:{uniforms:du([Q.sprite,Q.fog]),vertexShader:_d.sprite_vert,fragmentShader:_d.sprite_frag},background:{uniforms:{uvTransform:{value:new Ts},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_d.background_vert,fragmentShader:_d.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ts}},vertexShader:_d.backgroundCube_vert,fragmentShader:_d.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_d.cube_vert,fragmentShader:_d.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_d.equirect_vert,fragmentShader:_d.equirect_frag},distance:{uniforms:du([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_d.distance_vert,fragmentShader:_d.distance_frag},shadow:{uniforms:du([Q.lights,Q.fog,{color:{value:new Dc(0)},opacity:{value:1}}]),vertexShader:_d.shadow_vert,fragmentShader:_d.shadow_frag}};vd.physical={uniforms:du([vd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ts},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ts},clearcoatNormalScale:{value:new xs(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ts},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ts},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ts},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ts},sheen:{value:0},sheenColor:{value:new Dc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ts},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ts},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ts},transmissionSamplerSize:{value:new xs},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ts},attenuationDistance:{value:0},attenuationColor:{value:new Dc(0)},specularColor:{value:new Dc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ts},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ts},anisotropyVector:{value:new xs},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ts}}]),vertexShader:_d.meshphysical_vert,fragmentShader:_d.meshphysical_frag};var yd={r:0,b:0,g:0},bd=new Ks,xd=new Ts;xd.set(-1,0,0,0,1,0,0,0,1);function Sd(e,t,n,r,i,a){let o=new Dc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ql(new cu(1,1,1),new vu({name:`BackgroundCubeMaterial`,uniforms:uu(vd.backgroundCube.uniforms),vertexShader:vd.backgroundCube.vertexShader,fragmentShader:vd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xd),l.material.toneMapped=As.getTransfer(i.colorSpace)!==qo,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ql(new lu(2,2),new vu({name:`BackgroundMaterial`,uniforms:uu(vd.background.uniforms),vertexShader:vd.background.vertexShader,fragmentShader:vd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=As.getTransfer(i.colorSpace)!==qo,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(yd,mu(e)),n.buffers.color.setClear(yd.r,yd.g,yd.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Cd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function wd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Td(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(is(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&is(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&is(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ed(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Dl,s=new Ts,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Dd=class extends Us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ru(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cu(5,5,5),i=new vu({name:`CubemapFromEquirect`,uniforms:uu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ql(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Da),new $u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Od=256,kd=3,Ad=20,jd=256,Md=16,Nd=3,Pd=new Z,Fd=new Dc,Id=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $u(1,10,null),this._boxMesh=new ql(new cu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Pd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Fd));let h=new $u(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Od,_s(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Od:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ld(e,!1,!1),n=Math.log2(e)-kd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ld(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zd(),this._integrationMaterial=Bd());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Md);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Nd)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(jd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vd());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ld(e,t,n){return new Dd(e,{minFilter:ka,generateMipmaps:t,type:La,colorSpace:Go,depthBuffer:n})}function Rd(e,t,n){return new vu({name:e,uniforms:t,vertexShader:_d.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function zd(){return Rd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bd(){return Rd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vd(){return Rd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ad}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hd(){return Rd(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ud(){return Rd(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Dd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Id(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Id(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Gd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&os(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Kd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ul:ll)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function qd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Jd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:as(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Yd(e,t,n){let r=new WeakMap,i=new Vs;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ws(h,p,m,u);g.type=Ia,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new xs(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Xd(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Zd={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Qd(e,t,n,r,i,a){let o=new Us(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cl;u.setAttribute(`position`,new dl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new dl([0,2,0,0,2,0],2));let d=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ql(u,d),p=new Xu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Us(t,n,{type:La,depthBuffer:!1,stencilBuffer:!1}),c=new Us(t,n,{type:La,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new au(t,n),a===!0&&(l.format=qa,l.type=Ba)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},As.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Zd[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var $d=new Bs,ef=new au(1,1),tf=new ou(1),nf=new Ws,rf=new Gs,af=new ru,of=[],sf=[],cf=new Float32Array(16),lf=new Float32Array(9),uf=new Float32Array(4);function df(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=of[i];if(a===void 0&&(a=new Float32Array(i),of[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ff(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mf(e,t){let n=sf[t];n===void 0&&(n=new Int32Array(t),sf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ff(n,t))return;e.uniform2fv(this.addr,t),pf(n,t)}}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ff(n,t))return;e.uniform3fv(this.addr,t),pf(n,t)}}function vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ff(n,t))return;e.uniform4fv(this.addr,t),pf(n,t)}}function yf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ff(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pf(n,t)}else{if(ff(n,r))return;uf.set(r),e.uniformMatrix2fv(this.addr,!1,uf),pf(n,r)}}function bf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ff(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pf(n,t)}else{if(ff(n,r))return;lf.set(r),e.uniformMatrix3fv(this.addr,!1,lf),pf(n,r)}}function xf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ff(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pf(n,t)}else{if(ff(n,r))return;cf.set(r),e.uniformMatrix4fv(this.addr,!1,cf),pf(n,r)}}function Sf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ff(n,t))return;e.uniform2iv(this.addr,t),pf(n,t)}}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ff(n,t))return;e.uniform3iv(this.addr,t),pf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ff(n,t))return;e.uniform4iv(this.addr,t),pf(n,t)}}function Ef(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Df(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ff(n,t))return;e.uniform2uiv(this.addr,t),pf(n,t)}}function Of(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ff(n,t))return;e.uniform3uiv(this.addr,t),pf(n,t)}}function kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ff(n,t))return;e.uniform4uiv(this.addr,t),pf(n,t)}}function Af(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function jf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Af(ef):$d,n.setTexture2D(t||a,i)}function Mf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rf,i)}function Nf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Af(tf):af,n.setTextureCube(t||a,i)}function Pf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nf,i)}function Ff(e){switch(e){case 5126:return hf;case 35664:return gf;case 35665:return _f;case 35666:return vf;case 35674:return yf;case 35675:return bf;case 35676:return xf;case 5124:case 35670:return Sf;case 35667:case 35671:return Cf;case 35668:case 35672:return wf;case 35669:case 35673:return Tf;case 5125:return Ef;case 36294:return Df;case 36295:return Of;case 36296:return kf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return Pf}}function If(e,t){e.uniform1fv(this.addr,t)}function Lf(e,t){let n=df(t,this.size,2);e.uniform2fv(this.addr,n)}function Rf(e,t){let n=df(t,this.size,3);e.uniform3fv(this.addr,n)}function zf(e,t){let n=df(t,this.size,4);e.uniform4fv(this.addr,n)}function Bf(e,t){let n=df(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vf(e,t){let n=df(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Hf(e,t){let n=df(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Uf(e,t){e.uniform1iv(this.addr,t)}function Wf(e,t){e.uniform2iv(this.addr,t)}function Gf(e,t){e.uniform3iv(this.addr,t)}function Kf(e,t){e.uniform4iv(this.addr,t)}function qf(e,t){e.uniform1uiv(this.addr,t)}function Jf(e,t){e.uniform2uiv(this.addr,t)}function Yf(e,t){e.uniform3uiv(this.addr,t)}function Xf(e,t){e.uniform4uiv(this.addr,t)}function Zf(e,t,n){let r=this.cache,i=t.length,a=mf(n,i);ff(r,a)||(e.uniform1iv(this.addr,a),pf(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Af(ef):$d;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Qf(e,t,n){let r=this.cache,i=t.length,a=mf(n,i);ff(r,a)||(e.uniform1iv(this.addr,a),pf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rf,a[e])}function $f(e,t,n){let r=this.cache,i=t.length,a=mf(n,i);ff(r,a)||(e.uniform1iv(this.addr,a),pf(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Af(tf):af;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ep(e,t,n){let r=this.cache,i=t.length,a=mf(n,i);ff(r,a)||(e.uniform1iv(this.addr,a),pf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nf,a[e])}function tp(e){switch(e){case 5126:return If;case 35664:return Lf;case 35665:return Rf;case 35666:return zf;case 35674:return Bf;case 35675:return Vf;case 35676:return Hf;case 5124:case 35670:return Uf;case 35667:case 35671:return Wf;case 35668:case 35672:return Gf;case 35669:case 35673:return Kf;case 5125:return qf;case 36294:return Jf;case 36295:return Yf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return ep}}var np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ff(t.type)}},rp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tp(t.type)}},ip=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ap=/(\w+)(\])?(\[|\.)?/g;function op(e,t){e.seq.push(t),e.map[t.id]=t}function sp(e,t,n){let r=e.name,i=r.length;for(ap.lastIndex=0;;){let a=ap.exec(r),o=ap.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){op(n,l===void 0?new np(s,e,t):new rp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ip(s),op(n,e)),n=e}}}var cp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);sp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var up=37297,dp=0;function fp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var pp=new Ts;function mp(e){As._getMatrix(pp,As.workingColorSpace,e);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(As.getTransfer(e)){case Ko:return[t,`LinearTransferOETF`];case qo:return[t,`sRGBTransferOETF`];default:return is(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function hp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+fp(e.getShaderSource(t),r)}return i}function gp(e,t){let n=mp(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var _p={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function vp(e,t){let n=_p[t];return n===void 0?(is(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var yp=new Z;function bp(){return As.getLuminanceCoefficients(yp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yp.x.toFixed(4)}, ${yp.y.toFixed(4)}, ${yp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function xp(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wp).join(`
`)}function Sp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Cp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wp(e){return e!==``}function Tp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Op(e){return e.replace(Dp,kp)}function kp(e,t){let n=_d[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Op(n)}var Ap=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(e){return e.replace(Ap,Mp)}function Mp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Np(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Pp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Fp(e){return Pp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ip={302:`ENVMAP_MODE_REFRACTION`};function Lp(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ip[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Rp={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function zp(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Rp[e.combine]||`ENVMAP_BLENDING_NONE`}function Bp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Fp(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Lp(n),d=zp(n),f=xp(n),p=Sp(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wp).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wp).join(`
`),g.length>0&&(g+=`
`)):(h=[Np(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wp).join(`
`),g=[Np(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_d.tonemapping_pars_fragment,n.toneMapping===0?``:vp(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_d.colorspace_pars_fragment,gp(`linearToOutputTexel`,n.outputColorSpace),bp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wp).join(`
`)),o=Op(o),o=Tp(o,n),o=Ep(o,n),s=Op(s),s=Tp(s,n),s=Ep(s,n),o=jp(o),s=jp(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lp(i,i.VERTEX_SHADER,v),x=lp(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=hp(i,b,`vertex`),n=hp(i,x,`fragment`);as(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):is(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new cp(i,m),w=Cp(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,up)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Vp=0,Hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Up(e),t.set(e,n)),n}},Up=class{constructor(e){this.id=Vp++,this.code=e,this.usedTimes=0}};function Wp(e){return e===1030||e===37490||e===36285}function Gp(e,t,n,r,i,a){let o=new rc,s=new Hp,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&is(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=vd[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,ne=!!i.displacementMap,B=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,V=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,H=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=ae&&!!i.anisotropyMap,fe=V&&!!i.clearcoatMap,pe=V&&!!i.clearcoatNormalMap,me=V&&!!i.clearcoatRoughnessMap,he=oe&&!!i.diffuseRoughnessMap,U=ce&&!!i.iridescenceMap,W=ce&&!!i.iridescenceThicknessMap,ge=le&&!!i.sheenColorMap,G=le&&!!i.sheenRoughnessMap,K=!!i.specularMap,_e=!!i.specularColorMap,q=!!i.specularIntensityMap,J=ue&&!!i.transmissionMap,ve=ue&&!!i.thicknessMap,ye=!!i.gradientMap,be=!!i.alphaMap,xe=i.alphaTest>0,Se=!!i.alphaHash,Ce=!!i.extensions,we=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=e.toneMapping);let Te=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ee={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?Te.length-1:null,envMapSize:L?Te[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:z,displacementMap:ne,emissiveMap:B,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&Wp(i.normalMap.format),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:de,clearcoat:V,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:oe,diffuseRoughnessMap:he,dispersion:se,retroreflection:H,iridescence:ce,iridescenceMap:U,iridescenceThicknessMap:W,sheen:le,sheenColorMap:ge,sheenRoughnessMap:G,specularMap:K,specularColorMap:_e,specularIntensityMap:q,transmission:ue,transmissionMap:J,thicknessMap:ve,gradientMap:ye,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:be,alphaTest:xe,alphaHash:Se,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:U&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:W&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:G&&p(i.sheenRoughnessMap.channel),specularMapUv:K&&p(i.specularMap.channel),specularColorMapUv:_e&&p(i.specularColorMap.channel),specularIntensityMapUv:q&&p(i.specularIntensityMap.channel),transmissionMapUv:J&&p(i.transmissionMap.channel),thicknessMapUv:ve&&p(i.thicknessMap.channel),alphaMapUv:be&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(z||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||be),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&As.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&As.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ce&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ce&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=vd[t];n=hu.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Bp(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Kp(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function qp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Jp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yp(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||qp),r.length>1&&r.sort(t||Jp),i.length>1&&i.sort(t||Jp)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Xp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Yp,e.set(t,[i])):n>=r.length?(i=new Yp,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Dc};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Dc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Dc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Dc,groundColor:new Dc};break;case`RectAreaLight`:n={color:new Dc,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function Qp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xs};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xs,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var $p=0;function em(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function tm(e){let t=new Zp,n=Qp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new Ks,o=new Ks;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(em);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=$p++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function nm(e){let t=new tm(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function rm(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nm(e),t.set(n,[a])):r>=i.length?(a=new nm(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,om=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],sm=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],cm=new Ks,lm=new Z,um=new Z;function dm(e,t,n){let r=new eu,i=new xs,a=new xs,o=new Vs,s=new bu,c=new xu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xs},radius:{value:4}},vertexShader:im,fragmentShader:am}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cl;m.setAttribute(`position`,new cl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ql(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(is(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){is(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){is(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Us(i.x,i.y,{format:Xa,type:La,minFilter:Da,magFilter:Da,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new au(i.x,i.y,Ia),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ka,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wa,d.map.depthTexture.magFilter=wa}else l.isPointLight?(d.map=new Dd(i.x),d.map.depthTexture=new ou(i.x,Fa)):(d.map=new Us(i.x,i.y),d.map.depthTexture=new au(i.x,i.y,Fa)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ka,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Da,d.map.depthTexture.magFilter=Da):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=wa,d.map.depthTexture.magFilter=wa);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),lm.setFromMatrixPosition(l.matrixWorld),e.position.copy(lm),um.copy(e.position),um.add(om[t]),e.up.copy(sm[t]),e.lookAt(um),e.updateMatrixWorld(),n.makeTranslation(-lm.x,-lm.y,-lm.z),cm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(cm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Us(i.x,i.y,{format:Xa,type:La}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fm(e,t){function n(){let t=!1,n=new Vs,r=null,i=new Vs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cs[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Dc(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Vs().fromArray(R),z=new Vs().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),re(e.DEPTH_TEST),o.setFunc(3),ue(!1),de(1),re(e.CULL_FACE),ce(0);function re(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ie(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function V(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ie(e.BLEND),g=!1);else if(g===!1&&(re(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:as(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:as(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:as(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:as(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(se[n],se[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function le(t,n){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ue(r),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function ue(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function de(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function fe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function pe(t,n,r){t?(re(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ie(e.POLYGON_OFFSET_FILL)}function me(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function U(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function W(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){as(`WebGLState:`,e)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(e){as(`WebGLState:`,e)}}function K(){try{e.texSubImage2D(...arguments)}catch(e){as(`WebGLState:`,e)}}function _e(){try{e.texSubImage3D(...arguments)}catch(e){as(`WebGLState:`,e)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(e){as(`WebGLState:`,e)}}function J(){try{e.compressedTexSubImage3D(...arguments)}catch(e){as(`WebGLState:`,e)}}function ve(){try{e.texStorage2D(...arguments)}catch(e){as(`WebGLState:`,e)}}function ye(){try{e.texStorage3D(...arguments)}catch(e){as(`WebGLState:`,e)}}function be(){try{e.texImage2D(...arguments)}catch(e){as(`WebGLState:`,e)}}function xe(){try{e.texImage3D(...arguments)}catch(e){as(`WebGLState:`,e)}}function Se(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ce(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function we(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function Te(t){z.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),z.copy(t))}function Ee(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function De(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Dc(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),z.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:re,disable:ie,bindFramebuffer:ae,drawBuffers:V,useProgram:oe,setBlending:ce,setMaterial:le,setFlipSided:ue,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:me,activeTexture:he,bindTexture:U,unbindTexture:W,compressedTexImage2D:ge,compressedTexImage3D:G,texImage2D:be,texImage3D:xe,pixelStorei:Ce,getParameter:Se,updateUBOMapping:Ee,uniformBlockBinding:De,texStorage2D:ve,texStorage3D:ye,texSubImage2D:K,texSubImage3D:_e,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:we,viewport:Te,reset:Oe}}function pm(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xs,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):$o(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),is(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&is(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];is(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||is(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ko:As.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,is(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&de(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)is(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)is(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[xa]:e.REPEAT,[Sa]:e.CLAMP_TO_EDGE,[Ca]:e.MIRRORED_REPEAT},ee={[wa]:e.NEAREST,[Ta]:e.NEAREST_MIPMAP_NEAREST,[Ea]:e.NEAREST_MIPMAP_LINEAR,[Da]:e.LINEAR,[Oa]:e.LINEAR_MIPMAP_NEAREST,[ka]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&is(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function B(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=B(n.start,r.width,4),c=B(t.start,r.width,4);n.start<=i+1&&a===c&&B(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=As.getPrimaries(As.workingColorSpace),r=o.colorSpace===``?null:As.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=fe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===qa,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&re(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=pd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else is(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?is(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=pd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=pe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=pe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=As.getPrimaries(As.workingColorSpace),r=o.colorSpace===``?null:As.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);z(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===qa,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?is(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function V(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function H(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(As.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&is(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):as(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&is(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&V(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&H(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)V(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),V(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else V(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&H(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function mm(e,t){function n(n,r=``){let i,a=As.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vu({vertexShader:hm,fragmentShader:gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ql(new lu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vm=class extends ls{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _m,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new xs,C=null,w=null,T=new Yu;T.viewport=new Vs;let E=new Yu;E.viewport=new Vs;let D=[T,E],O=new ed,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Sc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Sc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Sc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&is(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&is(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?qa:Ka,a=_.stencil?Ba:Fa);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Us(d.textureWidth,d.textureHeight,{format:Ga,type:Aa,depthTexture:new au(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Us(f.framebufferWidth,f.framebufferHeight,{format:Ga,type:Aa,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fs*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Yu,o.layers.enable(n),o.viewport=new Vs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new su,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new hd;R.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},ym=new Ks,bm=new Ts;bm.set(-1,0,0,0,1,0,0,0,1);function xm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,mu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Sm(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?is(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):is(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Cm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wm=null;function Tm(){return wm===null&&(wm=new Xl(Cm,16,16,Xa,La),wm.name=`DFG_LUT`,wm.minFilter=Da,wm.magFilter=Da,wm.wrapS=Sa,wm.wrapT=Sa,wm.generateMipmaps=!1,wm.needsUpdate=!0),wm}var Em=class{constructor(e={}){let{canvas:t=es(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Aa}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Qa,Za,Ya]),g=new Set([Aa,Fa,Na,Ba,Ra,za]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Wo;let j=0,M=0,N=null,P=-1,F=null,I=new Vs,L=new Vs,R=null,ee=new Dc(0),te=0,z=t.width,ne=t.height,B=1,re=null,ie=null,ae=new Vs(0,0,z,ne),V=new Vs(0,0,z,ne),oe=!1,se=new eu,H=new nu,ce=!1,le=!1,ue=new Ks,de=new Z,fe=new Vs,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function he(){return N===null?B:1}let U=n;function W(e,n){return t.getContext(e,n)}let ge,G,K,_e,q,J,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Le,!1),t.addEventListener(`webglcontextrestored`,Re,!1),t.addEventListener(`webglcontextcreationerror`,ze,!1),U===null){let t=`webgl2`;if(U=W(t,e),U===null)throw W(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Fe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Le,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),as(`WebGLRenderer: `+e.message),e}function Fe(){ge=new Gd(U),ge.init(),Me=new mm(U,ge),G=new Td(U,ge,e,Me),K=new fm(U,ge),G.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),O=U.createFramebuffer(),k=U.createFramebuffer(),A=U.createFramebuffer(),_e=new Jd(U),q=new Kp,J=new pm(U,ge,K,q,G,Me,_e),ve=new Wd(T),ye=new gd(U),Ne=new Cd(U,ye),be=new Kd(U,ye,_e,Ne),xe=new Xd(U,be,ye,Ne,_e),ke=new Yd(U,G,J),Ee=new Ed(q),Se=new Gp(T,ve,ge,G,Ne,Ee),Ce=new xm(T,q),we=new Xp,Te=new rm(ge),Oe=new Sd(T,ve,K,xe,p,s),De=new dm(T,xe,G),Pe=new Sm(U,_e,G,K),Ae=new wd(U,ge,_e),je=new qd(U,ge,_e),_e.programs=Se.programs,T.capabilities=G,T.extensions=ge,T.properties=q,T.renderLists=we,T.shadowMap=De,T.state=K,T.info=_e}m!==1009&&(w=new Qd(m,t.width,t.height,o,r,i));let Ie=new vm(T,U);this.xr=Ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(e){e!==void 0&&(B=e,this.setSize(z,ne,!1))},this.getSize=function(e){return e.set(z,ne)},this.setSize=function(e,n,r=!0){Ie.isPresenting?is(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,ne=n,t.width=Math.floor(e*B),t.height=Math.floor(n*B),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*B,ne*B).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,ne=n,B=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)as(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){is(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),K.viewport(I.copy(ae).multiplyScalar(he()).round())},this.getScissor=function(e){return e.copy(V)},this.setScissor=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),K.scissor(L.copy(V).multiplyScalar(he()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){K.setScissorTest(oe=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Oe.getClearColor(),r=Oe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,U.clearBufferiv(U.COLOR,0,v))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Le,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),Oe.dispose(),we.dispose(),Te.dispose(),J.dispose(),q.dispose(),ve.dispose(),xe.dispose(),be.dispose(),Ne.dispose(),Pe.dispose(),Se.dispose(),Ie.dispose(),Ie.removeEventListener(`sessionstart`,Ke),Ie.removeEventListener(`sessionend`,qe),Je.stop()};function Le(e){e.preventDefault(),ns(`WebGLRenderer: Context Lost.`),E=!0}function Re(){ns(`WebGLRenderer: Context Restored.`),E=!1;let e=_e.autoReset,t=De.enabled,n=De.autoUpdate,r=De.needsUpdate,i=De.type;Fe(),_e.autoReset=e,De.enabled=t,De.autoUpdate=n,De.needsUpdate=r,De.type=i}function ze(e){as(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Be(e){let t=e.target;t.removeEventListener(`dispose`,Be),Ve(t)}function Ve(e){He(e),q.remove(e)}function He(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=at(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ne.setup(i,r,s,n,c);let h,g=Ae;if(c!==null&&(h=ye.get(c),g=je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*he()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*he()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(ge.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ce===!0&&Ee.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tt(e,t,r),e.side=0,e.needsUpdate=!0,tt(e,t,r),e.side=2):tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Te.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),le=this.localClippingEnabled,ce=Ee.init(this.clippingPlanes,le),ce===!0&&Ee.setGlobalState(this.clippingPlanes,t),D!==null&&De.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ue(o,n,t,e),r.add(o)}else Ue(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ge.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ge(e){We&&We(e)}function Ke(){Je.stop()}function qe(){Je.start()}let Je=new hd;Je.setAnimationLoop(Ge),typeof self<`u`&&Je.setContext(self),this.setAnimationLoop=function(e){We=e,Ie.setAnimationLoop(e),e===null?Je.stop():Je.start()},Ie.addEventListener(`sessionstart`,Ke),Ie.addEventListener(`sessionend`,qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){as(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ie.enabled===!0&&Ie.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(t),t=Ie.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Te.get(e,C.length),x.init(t),x.state.textureUnits=J.getTextureUnits(),C.push(x),ue.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?H.setFromArrayCamera(t):se.setFromProjectionMatrix(ue,Xo,t.reversedDepth),le=this.localClippingEnabled,ce=Ee.init(this.clippingPlanes,le),b=we.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ye(e,t,-1/0,T.sortObjects)}Ye(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),me=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,me&&Oe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Ee.beginShadows();let i=x.state.shadowsArray;if(De.render(i,e,t),ce===!0&&Ee.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ze(n,r,e,i[t]);me&&Oe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Xe(b,e,n,n.viewport)}}else r.length>0&&Ze(n,r,e,t),me&&Oe.render(e),Xe(b,e,t)}N!==null&&M===0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ne.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],J.setTextureUnits(x.state.textureUnits),ce===!0&&Ee.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Ye(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?H:se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ue);let i=xe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?H:se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),fe.copy(e.boundingSphere.center)),fe.applyMatrix4(e.matrixWorld).applyMatrix4(ue)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,fe.z,s,t)}}else a.visible&&b.push(e,i,a,n,fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ye(i[e],t,n,r)}function Xe(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ce===!0&&Ee.setGlobalState(T.clippingPlanes,n),r&&K.viewport(I.copy(r)),i.length>0&&Qe(i,t,n),a.length>0&&Qe(a,t,n),o.length>0&&Qe(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ze(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ge.has(`EXT_color_buffer_half_float`)||ge.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Us(1,1,{generateMipmaps:!0,type:e?La:Aa,minFilter:ka,samples:Math.max(4,G.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:As.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),te=T.getClearAlpha(),te<1&&T.setClearColor(0xffffff,.5),T.clear(),me&&Oe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ce===!0&&Ee.setGlobalState(T.clippingPlanes,r),Qe(e,n,r),J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a),ge.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,$e(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Qe(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&$e(o,t,n,s,l,c)}}function $e(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tt(e,t,n){t.isScene!==!0&&(t=pe);let r=q.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Be),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return it(e,s),d}else s.uniforms=Se.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Se.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ee.uniform),it(e,s),r.needsLights=st(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=et(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nt(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function rt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function it(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function at(e,t,n,r,i){t.isScene!==!0&&(t=pe),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:As.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),b=x.state.lights;if(ce===!0&&(le===!0||e!==F)){let t=e===F&&r.id===P;Ee.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===et(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?nt(r,t,i,s,h):tt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(K.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(U,`projectionMatrix`,e.projectionMatrix),A.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(U,de.setFromMatrixPosition(e.matrixWorld)),G.logarithmicDepthBuffer&&A.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(U,`sunShadowMap`,b.state.sunShadowMap,J),b.state.directionalShadowMap.length>0&&A.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,J),b.state.spotShadowMap.length>0&&A.setValue(U,`spotShadowMap`,b.state.spotShadowMap,J),b.state.pointShadowMap.length>0&&A.setValue(U,`pointShadowMap`,b.state.pointShadowMap,J)),i.isSkinnedMesh){A.setOptional(U,i,`bindMatrix`),A.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(U,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(A.setOptional(U,i,`batchingTexture`),A.setValue(U,`batchingTexture`,i._matricesTexture,J),A.setOptional(U,i,`batchingIdTexture`),A.setValue(U,`batchingIdTexture`,i._indirectTexture,J),A.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(U,`batchingColorTexture`,i._colorsTexture,J));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ke.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Tm()),O){if(A.setValue(U,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ot(j,k),a&&r.fog===!0&&Ce.refreshFogUniforms(j,a),Ce.refreshMaterialUniforms(j,r,B,ne,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}cp.upload(U,rt(v),j,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cp.upload(U,rt(v),j,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(U,`center`,i.center),A.setValue(U,`modelViewMatrix`,i.modelViewMatrix),A.setValue(U,`normalMatrix`,i.normalMatrix),A.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Pe.update(n,w),Pe.bind(n,w)}}return w}function ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function st(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,K.viewport(I),K.scissor(L),K.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(ae).multiplyScalar(B).floor(),L.copy(V).multiplyScalar(B).floor(),R=oe;if(n!==0&&(r=O),K.bindFramebuffer(U.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(I),K.scissor(L),K.setScissorTest(R),i){let r=q.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ct(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=G.textureFormatReadable(e.format),t.__typeReadable=G.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){as(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){K.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=ct(o);if(u.__formatReadable===!1){as(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){as(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Me.convert(c),Me.convert(l),a)}finally{let e=N===null?null:q.get(N).__webglFramebuffer;K.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){K.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=ct(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Me.convert(l),Me.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=N===null?null:q.get(N).__webglFramebuffer;K.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ss(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Me.convert(t.format),_=Me.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=U.TEXTURE_2D),K.activeTexture(U.TEXTURE0),K.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(U.UNPACK_ROW_LENGTH),b=K.getParameter(U.UNPACK_IMAGE_HEIGHT),x=K.getParameter(U.UNPACK_SKIP_PIXELS),S=K.getParameter(U.UNPACK_SKIP_ROWS),C=K.getParameter(U.UNPACK_SKIP_IMAGES);K.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(U.UNPACK_SKIP_PIXELS,l),K.pixelStorei(U.UNPACK_SKIP_ROWS,u),K.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(U.READ_FRAMEBUFFER,k),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(U.UNPACK_ROW_LENGTH,y),K.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(U.UNPACK_SKIP_PIXELS,x),K.pixelStorei(U.UNPACK_SKIP_ROWS,S),K.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,K.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=As._getDrawingBufferColorSpace(e),t.unpackColorSpace=As._getUnpackColorSpace()}};function Dm(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Om(e,t,n){return t&&Dm(e.prototype,t),n&&Dm(e,n),e}var km,Am,jm,Mm,Nm,Pm,Fm,Im,Lm,Rm,zm,Bm,Vm,Hm=function(){return km||typeof window<`u`&&(km=window.gsap)&&km.registerPlugin&&km},Um=1,Wm=[],Gm=[],Km=[],qm=Date.now,Jm=function(e,t){return t},Ym=function(){var e=Lm.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Gm),r.push.apply(r,Km),Gm=n,Km=r,Jm=function(e,n){return t[e](n)}},Xm=function(e,t){return~Km.indexOf(e)&&Km[Km.indexOf(e)+1][t]},Zm=function(e){return!!~Rm.indexOf(e)},Qm=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},$m=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},eh=`scrollLeft`,th=`scrollTop`,nh=function(){return zm&&zm.isPressed||Gm.cache++},rh=function(e,t){var n=function n(r){if(r||r===0){Um&&jm.history.scrollRestoration!==`manual`&&(jm.history.scrollRestoration=`manual`);var i=zm&&zm.isPressed;r=n.v=Math.round(r)||(zm&&zm.iOS?1:0),e(r),n.cacheID=Gm.cache,i&&Jm(`ss`,r)}else(t||Gm.cache!==n.cacheID||Jm(`ref`))&&(n.cacheID=Gm.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},ih={s:eh,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:rh(function(e){return arguments.length?jm.scrollTo(e,ah.sc()):jm.pageXOffset||Mm[eh]||Nm[eh]||Pm[eh]||0})},ah={s:th,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:ih,sc:rh(function(e){return arguments.length?jm.scrollTo(ih.sc(),e):jm.pageYOffset||Mm[th]||Nm[th]||Pm[th]||0})},oh=function(e,t){return(t&&t._ctx&&t._ctx.selector||km.utils.toArray)(e)[0]||(typeof e==`string`&&km.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},sh=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ch=function(e,t){var n=t.s,r=t.sc;Zm(e)&&(e=Mm.scrollingElement||Nm);var i=Gm.indexOf(e),a=r===ah.sc?1:2;!~i&&(i=Gm.push(e)-1),Gm[i+a]||Qm(e,`scroll`,nh);var o=Gm[i+a],s=o||(Gm[i+a]=rh(Xm(e,n),!0)||(Zm(e)?r:rh(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=km.getProperty(e,`scrollBehavior`)===`smooth`),s},lh=function(e,t,n){var r=e,i=e,a=qm(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=qm();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=qm();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},uh=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},dh=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},fh=function(){Lm=km.core.globals().ScrollTrigger,Lm&&Lm.core&&Ym()},ph=function(e){return km=e||Hm(),!Am&&km&&typeof document<`u`&&document.body&&(jm=window,Mm=document,Nm=Mm.documentElement,Pm=Mm.body,Rm=[jm,Mm,Nm,Pm],km.utils.clamp,Vm=km.core.context||function(){},Im=`onpointerenter`in Pm?`pointer`:`mouse`,Fm=mh.isTouch=jm.matchMedia&&jm.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in jm||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Bm=mh.eventTypes=(`ontouchstart`in Nm?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Nm?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Um=0},500),Am=1),Lm||fh(),Am};ih.op=ah,Gm.cache=0;var mh=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){Am||ph(km)||console.warn(`Please gsap.registerPlugin(Observer)`),Lm||fh();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,L=e.onClick,R=e.scrollSpeed,ee=e.capture,te=e.allowClicks,z=e.lockAxis,ne=e.onLockAxis;this.target=i=oh(i)||Nm,this.vars=e,u&&=km.utils.toArray(u),t||=1e-9,n||=0,d||=1,R||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(jm.getComputedStyle(Pm).lineHeight)||22;var B,re,ie,ae,V,oe,se,H=this,ce=0,le=0,ue=e.passive||!s&&e.passive!==!1,de=ch(i,ih),fe=ch(i,ah),pe=de(),me=fe(),he=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&Bm[0]===`pointerdown`,U=Zm(i),W=i.ownerDocument||Mm,ge=[0,0,0],G=[0,0,0],K=0,_e=function(){return K=qm()},q=function(e,t){return(H.event=e)&&u&&sh(e.target,u)||t&&he&&e.pointerType!==`touch`||A&&A(e,t)},J=function(){H._vx.reset(),H._vy.reset(),re.pause(),c&&c(H)},ve=function(){var e=H.deltaX=dh(ge),n=H.deltaY=dh(G),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(H,e,n,ge,G),r&&(v&&H.deltaX>0&&v(H),y&&H.deltaX<0&&y(H),S&&S(H),T&&H.deltaX<0!=ce<0&&T(H),ce=H.deltaX,ge[0]=ge[1]=ge[2]=0),i&&(x&&H.deltaY>0&&x(H),b&&H.deltaY<0&&b(H),C&&C(H),E&&H.deltaY<0!=le<0&&E(H),le=H.deltaY,G[0]=G[1]=G[2]=0),(ae||ie)&&(k&&k(H),ie&&=(p&&ie===1&&p(H),h&&h(H),0),ae=!1),oe&&!(oe=!1)&&ne&&ne(H),V&&=(P(H),!1),B=0},ye=function(e,t,n){ge[n]+=e,G[n]+=t,H._vx.update(e),H._vy.update(t),o?B||=requestAnimationFrame(ve):ve()},be=function(e,t){z&&!se&&(H.axis=se=Math.abs(e)>Math.abs(t)?`x`:`y`,oe=!0),se!==`y`&&(ge[2]+=e,H._vx.update(e,!0)),se!==`x`&&(G[2]+=t,H._vy.update(t,!0)),o?B||=requestAnimationFrame(ve):ve()},xe=function(e){if(!q(e,1)){e=uh(e,s);var t=e.clientX,r=e.clientY,i=t-H.x,a=r-H.y,o=H.isDragging;H.x=t,H.y=r,(o||(i||a)&&(Math.abs(H.startX-t)>=n||Math.abs(H.startY-r)>=n))&&(ie||=o?2:1,o||(H.isDragging=!0),be(i,a))}},Se=H.onPress=function(e){q(e,1)||e&&e.button||(H.axis=se=null,re.pause(),H.isPressed=!0,e=uh(e),ce=le=0,H.startX=H.x=e.clientX,H.startY=H.y=e.clientY,H._vx.reset(),H._vy.reset(),Qm(j?i:W,Bm[1],xe,ue,!0),H.deltaX=H.deltaY=0,g&&g(H))},Ce=H.onRelease=function(e){if(!q(e,1)){$m(j?i:W,Bm[1],xe,!0);var t=!isNaN(H.y-H.startY),n=H.isDragging,r=n&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),a=uh(e);!r&&t&&(H._vx.reset(),H._vy.reset(),s&&te&&km.delayedCall(.08,function(){if(qm()-K>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(W.createEvent){var t=W.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,jm,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,c&&n&&!j&&re.restart(!0),ie&&ve(),m&&n&&m(H),_&&_(H,r)}},we=function(e){return e.touches&&e.touches.length>1&&(H.isGesturing=!0)&&M(e,H.isDragging)},Te=function(){return(H.isGesturing=!1)||N(H)},Ee=function(e){if(!q(e)){var t=de(),n=fe();ye((t-pe)*R,(n-me)*R,1),pe=t,me=n,c&&re.restart(!0)}},De=function(e){if(!q(e)){e=uh(e,s),P&&(V=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?jm.innerHeight:1)*d;ye(e.deltaX*t,e.deltaY*t,0),c&&!j&&re.restart(!0)}},Oe=function(e){if(!q(e)){var t=e.clientX,n=e.clientY,r=t-H.x,i=n-H.y;H.x=t,H.y=n,ae=!0,c&&re.restart(!0),(r||i)&&be(r,i)}},ke=function(e){H.event=e,D(H)},Ae=function(e){H.event=e,O(H)},je=function(e){return q(e)||uh(e,s)&&L(H)};re=H._dc=km.delayedCall(l||.25,J).pause(),H.deltaX=H.deltaY=0,H._vx=lh(0,50,!0),H._vy=lh(0,50,!0),H.scrollX=de,H.scrollY=fe,H.isDragging=H.isGesturing=H.isPressed=!1,Vm(this),H.enable=function(e){return H.isEnabled||(Qm(U?W:i,`scroll`,nh),r.indexOf(`scroll`)>=0&&Qm(U?W:i,`scroll`,Ee,ue,ee),r.indexOf(`wheel`)>=0&&Qm(i,`wheel`,De,ue,ee),(r.indexOf(`touch`)>=0&&Fm||r.indexOf(`pointer`)>=0)&&(Qm(i,Bm[0],Se,ue,ee),Qm(W,Bm[2],Ce),Qm(W,Bm[3],Ce),te&&Qm(i,`click`,_e,!0,!0),L&&Qm(i,`click`,je),M&&Qm(W,`gesturestart`,we),N&&Qm(W,`gestureend`,Te),D&&Qm(i,Im+`enter`,ke),O&&Qm(i,Im+`leave`,Ae),k&&Qm(i,Im+`move`,Oe)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=ae=ie=!1,H._vx.reset(),H._vy.reset(),pe=de(),me=fe(),e&&e.type&&Se(e),F&&F(H)),H},H.disable=function(){H.isEnabled&&(Wm.filter(function(e){return e!==H&&Zm(e.target)}).length||$m(U?W:i,`scroll`,nh),H.isPressed&&(H._vx.reset(),H._vy.reset(),$m(j?i:W,Bm[1],xe,!0)),$m(U?W:i,`scroll`,Ee,ee),$m(i,`wheel`,De,ee),$m(i,Bm[0],Se,ee),$m(W,Bm[2],Ce),$m(W,Bm[3],Ce),$m(i,`click`,_e,!0),$m(i,`click`,je),$m(W,`gesturestart`,we),$m(W,`gestureend`,Te),$m(i,Im+`enter`,ke),$m(i,Im+`leave`,Ae),$m(i,Im+`move`,Oe),H.isEnabled=H.isPressed=H.isDragging=!1,I&&I(H))},H.kill=H.revert=function(){H.disable();var e=Wm.indexOf(H);e>=0&&Wm.splice(e,1),zm===H&&(zm=0)},Wm.push(H),j&&Zm(i)&&(zm=H),H.enable(f)},Om(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();mh.version=`3.15.1`,mh.create=function(e){return new mh(e)},mh.register=ph,mh.getAll=function(){return Wm.slice()},mh.getById=function(e){return Wm.filter(function(t){return t.vars.id===e})[0]},Hm()&&km.registerPlugin(mh);var $,hh,gh,_h,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh=1,Yh=Date.now,Xh=Yh(),Zh=0,Qh=0,$h=function(e,t,n){var r=hg(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},eg=function(e,t){return t&&(!hg(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},tg=function e(){return Qh&&requestAnimationFrame(e)},ng=function(){return Dh=1},rg=function(){return Dh=0},ig=function(e){return e},ag=function(e){return Math.round(e*1e5)/1e5||0},og=function(){return typeof window<`u`},sg=function(){return $||og()&&($=window.gsap)&&$.registerPlugin&&$},cg=function(e){return!!~bh.indexOf(e)},lg=function(e){return(e===`Height`?Wh:gh[`inner`+e])||vh[`client`+e]||yh[`client`+e]},ug=function(e){return Xm(e,`getBoundingClientRect`)||(cg(e)?function(){return L_.width=gh.innerWidth,L_.height=Wh,L_}:function(){return Bg(e)})},dg=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=Xm(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?lg(i):e[`client`+i])||0}},fg=function(e,t){return!t||~Km.indexOf(e)?ug(e):function(){return L_}},pg=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=Xm(e,n))?a()-ug(e)()[i]:cg(e)?(vh[n]||yh[n])-lg(r):e[n]-e[`offset`+r])},mg=function(e,t){for(var n=0;n<Mh.length;n+=3)(!t||~t.indexOf(Mh[n+1]))&&e(Mh[n],Mh[n+1],Mh[n+2])},hg=function(e){return typeof e==`string`},gg=function(e){return typeof e==`function`},_g=function(e){return typeof e==`number`},vg=function(e){return typeof e==`object`},yg=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},bg=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},xg=Math.abs,Sg=`left`,Cg=`top`,wg=`right`,Tg=`bottom`,Eg=`width`,Dg=`height`,Og=`Right`,kg=`Left`,Ag=`Top`,jg=`Bottom`,Mg=`padding`,Ng=`margin`,Pg=`Width`,Fg=`Height`,Ig=`px`,Lg=function(e){return gh.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Rg=function(e){var t=Lg(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},zg=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Bg=function(e,t){var n=t&&Lg(e)[Oh]!==`matrix(1, 0, 0, 1, 0, 0)`&&$.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Vg=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Hg=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Ug=function(e){return function(t){return $.utils.snap(Hg(e),t)}},Wg=function(e){var t=$.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},Gg=function(e){return function(t,n){return Wg(Hg(e))(t,n.direction)}},Kg=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},qg=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Jg=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Yg=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Xg={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},Zg={toggleActions:`play`,anticipatePin:0},Qg={top:0,left:0,center:.5,bottom:1,right:1},$g=function(e,t){if(hg(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Qg?Qg[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},e_=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=_h.createElement(`div`),m=cg(n)||Xm(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?yh:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===ah?wg:Tg)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],t_(p,0,r,_),p},t_=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Pg]=1,i[`border`+o+Pg]=0,i[n.p]=t+`px`,$.set(e,i)},n_=[],r_={},i_,a_=function(){return Yh()-Zh>34&&(i_||=requestAnimationFrame(O_))},o_=function(){(!Ih||!Ih.isPressed||Ih.startX>yh.clientWidth)&&(Gm.cache++,Ih?i_||=requestAnimationFrame(O_):O_(),Zh||f_(`scrollStart`),Zh=Yh())},s_=function(){zh=gh.innerWidth,Rh=gh.innerHeight},c_=function(e){Gm.cache++,(e===!0||!Eh&&!Fh&&!_h.fullscreenElement&&!_h.webkitFullscreenElement&&(!Lh||zh!==gh.innerWidth||Math.abs(gh.innerHeight-Rh)>gh.innerHeight*.25))&&xh.restart(!0)},l_={},u_=[],d_=function e(){return Jg(W_,`scrollEnd`,e)||w_(!0)},f_=function(e){return l_[e]&&l_[e].map(function(e){return e()})||u_},p_=[],m_=function(e){for(var t=0;t<p_.length;t+=5)(!e||p_[t+4]&&p_[t+4].query===e)&&(p_[t].style.cssText=p_[t+1],p_[t].getBBox&&p_[t].setAttribute(`transform`,p_[t+2]||``),p_[t+3].uncache=1)},h_=function(){Gm.cache++,Gm.forEach(function(e){return gg(e)&&(e.rec=e())})},g_=function(e,t){var n;for(kh=0;kh<n_.length;kh++)n=n_[kh],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Gh=!0,t&&m_(t),t||f_(`revert`)},__=function(e,t){Gm.cache++,(t||!v_)&&Gm.forEach(function(e){return gg(e)&&e.cacheID++&&(e.rec=0)}),hg(e)&&(Hh=e,gh.history.scrollRestoration!==e&&(gh.history.scrollRestoration=e))},v_,y_=0,b_,x_=function(){if(b_!==y_){var e=b_=y_;requestAnimationFrame(function(){return e===y_&&w_(!0)})}},S_=function(){yh.appendChild(Uh),Wh=!Ih&&Uh.offsetHeight||gh.innerHeight,yh.removeChild(Uh)},C_=function(e){return Sh(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},w_=function(e,t){if(vh=_h.documentElement,yh=_h.body,bh=[gh,_h,vh,yh],Zh&&!e&&!Gh)qg(W_,`scrollEnd`,d_);else{S_(),v_=W_.isRefreshing=!0,Gh||h_();var n=f_(`refreshInit`);Nh&&W_.sort(),t||g_(),Gm.forEach(function(e){gg(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),n_.slice(0).forEach(function(e){return e.refresh()}),Gh=!1,n_.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Kh=1,C_(!0),n_.forEach(function(e){var t=pg(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),C_(!1),Kh=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Gm.forEach(function(e){gg(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),__(Hh,1),xh.pause(),y_++,v_=2,O_(2),n_.forEach(function(e){return gg(e.vars.onRefresh)&&e.vars.onRefresh(e)}),v_=W_.isRefreshing=!1,f_(`refresh`)}},T_=0,E_=1,D_,O_=function(e){if(e===2||!v_&&!Gh){W_.isUpdating=!0,D_&&D_.update(0);var t=n_.length,n=Yh(),r=n-Xh>=50,i=t&&n_[0].scroll();if(E_=T_>i?-1:1,v_||(T_=i),r&&(Zh&&!Dh&&n-Zh>200&&(Zh=0,f_(`scrollEnd`)),wh=Xh,Xh=n),E_<0){for(kh=t;kh-->0;)n_[kh]&&n_[kh].update(0,r);E_=1}else for(kh=0;kh<t;kh++)n_[kh]&&n_[kh].update(0,r);W_.isUpdating=!1}i_=0},k_=[Sg,Cg,Tg,wg,Ng+jg,Ng+Og,Ng+Ag,Ng+kg,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],A_=k_.concat([Eg,Dg,`boxSizing`,`max`+Pg,`max`+Fg,`position`,Ng,Mg,Mg+Ag,Mg+Og,Mg+jg,Mg+kg]),j_=function(e,t,n){P_(n);var r=e._gsap;if(r.spacerIsNative)P_(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},M_=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=k_.length,a=t.style,o=e.style,s;i--;)s=k_[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[Tg]=o[wg]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Eg]=Vg(e,ih)+Ig,a[Dg]=Vg(e,ah)+Ig,a[Mg]=o[Ng]=o[Cg]=o[Sg]=`0`,P_(r),o[Eg]=o[`max`+Pg]=n[Eg],o[Dg]=o[`max`+Fg]=n[Dg],o[Mg]=n[Mg],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},N_=/([A-Z])/g,P_=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||$.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(N_,`-$1`).toLowerCase())}},F_=function(e){for(var t=A_.length,n=e.style,r=[],i=0;i<t;i++)r.push(A_[i],n[A_[i]]);return r.t=e,r},I_=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},L_={left:0,top:0},R_=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){gg(e)&&(e=e(s)),hg(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?$g(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),_g(e))f&&(e=$.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&t_(o,n,r,!0);else{gg(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=oh(t,s)||yh,y=Bg(_)||{},y&&(y.left||y.top)||Lg(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Bg(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=$g(v[0],y[r.d]),x=$g(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&t_(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,t_(a,C,r,w&&C>20||!w&&(u?Math.max(yh[h],vh[h]):a.parentNode[h])<=C+1),u&&(c=Bg(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Ig))}return f&&_&&(h=Bg(_),f.seek(d),g=Bg(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},z_=/(webkit|moz|length|cssText|inset)/i,B_=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===yh){for(a in e._stOrig=i.cssText,o=Lg(e),o)!+a&&!z_.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;$.core.getCache(e).uncache=1,t.appendChild(e)}},V_=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},H_=function(e,t,n){var r={};r[t.p]=`+=`+n,$.set(e,r)},U_=function(e,t){var n=ch(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=V_(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Gm.cache++,t.tween&&O_()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=$.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},qg(e,`wheel`,n.wheelHandler),W_.isTouch&&qg(e,`touchmove`,n.wheelHandler),i},W_=function(){function e(t,n){hh||e.register($)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Vh(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Qh)this.update=this.refresh=this.kill=ig;else{t=zg(hg(t)||_g(t)||t.nodeType?{trigger:t}:t,Zg);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?ih:ah,T=!l&&l!==0,E=oh(t.scroller||gh),D=$.core.getCache(E),O=cg(E),k=(`pinType`in t?t.pinType:Xm(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:Zg.markers,N=O?0:parseFloat(Lg(E)[`border`+w.p2+Pg])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=dg(E,O,w),L=fg(E,O),R=0,ee=0,te=0,z=ch(E,w),ne,B,re,ie,ae,V,oe,se,H,ce,le,ue,de,fe,pe,me,he,U,W,ge,G,K,_e,q,J,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):z,ie=z(),Gh&&z.rec==null&&(z.rec=ie),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Nh=1,t.refreshPriority===-9999&&(D_=P)),D.tweenScroll=D.tweenScroll||{top:U_(E,ah),left:U_(E,ih)},P.tweenTo=ne=D.tweenScroll[w.p],P.scrubDuration=function(e){Te=_g(e)&&e,Te?we?we.duration(e):we=$.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Te,paused:!0,onComplete:function(){return h&&h(P)}}):(we&&we.progress(1).kill(),we=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Se=0,o||=n.vars.id),v&&((!vg(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in yh.style&&$.set(O?[yh,vh]:E,{scrollBehavior:`auto`}),Gm.forEach(function(e){return gg(e)&&e.target===(O?_h.scrollingElement||vh:E)&&(e.smooth=!1)}),re=gg(v.snapTo)?v.snapTo:v.snapTo===`labels`?Ug(n):v.snapTo===`labelsDirectional`?Gg(n):v.directional===!1?$.utils.snap(v.snapTo):function(e,t){return Wg(v.snapTo)(e,Yh()-ee<500?0:t.direction)},Ee=v.duration||{min:.1,max:2},Ee=vg(Ee)?Ch(Ee.min,Ee.max):Ch(Ee,Ee),De=$.delayedCall(v.delay||Te/2||.1,function(){var e=z(),t=Yh()-ee<500,r=ne.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!Dh&&R!==e){var i=(e-V)/fe,a=n&&!T?n.totalProgress():i,o=t?0:(a-Ce)/(Yh()-wh)*1e3||0,s=$.utils.clamp(-i,1-i,xg(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=re(c,P),_g(l)||(l=c),u=Math.max(0,Math.round(V+l*fe)),e<=oe&&e>=V&&u!==e){if(r&&!r._initted&&r.data<=xg(u-e))return;v.inertia===!1&&(s=l-i),ne(u,{duration:Ee(xg(Math.max(xg(c-a),xg(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:xg(u-e),onInterrupt:function(){return De.restart(!0)&&p&&bg(P,p)},onComplete:function(){P.update(),R=z(),n&&!T&&(we?we.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Se=Ce=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&bg(P,m)}},e,s*fe,u-e-s*fe),f&&bg(P,f,ne.tween)}}else P.isActive&&R!==e&&De.restart(!0)}).pause()),o&&(r_[o]=P),u=P.trigger=oh(u||d!==!0&&d),je=u&&u._gsap&&u._gsap.stRevert,je&&=je(P),d=d===!0?u:oh(d),hg(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Ng||(f=!f&&d.parentNode&&d.parentNode.style&&Lg(d.parentNode).display===`flex`?!1:Mg),P.pin=d,B=$.core.getCache(d),B.spacer?pe=B.pinState:(b&&(b=oh(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),B.spacerIsNative=!!b,b&&(B.spacerState=F_(b))),B.spacer=U=b||_h.createElement(`div`),U.classList.add(`pin-spacer`),o&&U.classList.add(`pin-spacer-`+o),B.pinState=pe=F_(d)),t.force3D!==!1&&$.set(d,{force3D:!0}),P.spacer=U=B.spacer,xe=Lg(d),q=xe[f+w.os2],ge=$.getProperty(d),G=$.quickSetter(d,w.a,Ig),M_(d,U,xe),he=F_(d)),M){ue=vg(M)?zg(M,Xg):Xg,ce=e_(`scroller-start`,o,E,w,ue,0),le=e_(`scroller-end`,o,E,w,ue,0,ce),W=ce[`offset`+w.op.d2];var Me=oh(Xm(E,`content`)||E);se=this.markerStart=e_(`start`,o,Me,w,ue,W,0,x),H=this.markerEnd=e_(`end`,o,Me,w,ue,W,0,x),x&&(Ae=$.quickSetter([se,H],w.a,Ig)),!k&&!(Km.length&&Xm(E,`fixedMarkers`)===!0)&&(Rg(O?yh:E),$.set([ce,le],{force3D:!0}),ve=$.quickSetter(ce,w.a,Ig),be=$.quickSetter(le,w.a,Ig))}if(x){var Ne=x.vars.onUpdate,Pe=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Ne&&Ne.apply(x,Pe||[])})}if(P.previous=function(){return n_[n_.indexOf(P)-1]},P.next=function(){return n_[n_.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=Eh;r!==P.isReverted&&(r&&(Oe=Math.max(z(),P.scroll.rec||0),te=P.progress,ke=n&&n.progress()),se&&[se,H,ce,le].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(Eh=P,P.update(r)),!d||y&&P.isActive||(r?j_(d,U,pe):M_(d,U,Lg(d),J)),r||P.update(r),Eh=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!Eh&&P.enabled||i){if(d&&r&&Zh)qg(e,`scrollEnd`,d_);else{!v_&&F&&F(P),Eh=P,ne.tween&&!a&&(ne.tween.kill(),ne.tween=0),we&&we.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=L(),m=x?x.duration():pg(E,w),h=fe<=.01||!fe,g=0,_=o||0,v=vg(a)?a.end:t.end,b=t.endTrigger||u,S=vg(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&oh(t.pinnedContainer,P),D=u&&Math.max(0,n_.indexOf(P))||0,A=D,j,B,re,ue,W,G,q,ve,be,xe,Se,Ce,Te;for(M&&vg(a)&&(Ce=$.getProperty(ce,w.p),Te=$.getProperty(le,w.p));A-->0;)G=n_[A],G.end||G.refresh(0,1)||(Eh=P),q=G.pin,q&&(q===u||q===d||q===C)&&!G.isReverted&&(xe||=[],xe.unshift(G),G.revert(!0,!0)),G!==n_[A]&&(D--,A--);for(gg(S)&&(S=S(P)),S=$h(S,`start`,P),V=R_(S,u,s,w,z(),se,ce,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),gg(v)&&(v=v(P)),hg(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(hg(S)?S.split(` `)[0]:``)+v:(g=$g(v.substr(2),s),v=hg(S)?S:(x?$.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,V):V)+g,b=u)),v=$h(v,`end`,P),oe=Math.max(V,R_(v||(b?`100% 0`:m),b,s,w,z()+g,H,le,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)G=n_[A]||{},q=G.pin,q&&G.start-G._pinPush<=V&&!x&&G.end>0&&(j=G.end-(P._startClamp?Math.max(0,G.start):G.start),(q===u&&G.start-G._pinPush<V||q===C)&&isNaN(S)&&(g+=j*(1-G.progress)),q===d&&(_+=j));if(V+=g,oe+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!v_&&(P._endClamp=oe||-.001,oe=Math.min(oe,pg(E,w))),fe=oe-V||(V-=.01)&&.001,h&&(te=$.utils.clamp(0,1,$.utils.normalize(V,oe,Oe))),P._pinPush=_,se&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+z()),$.set([se,H],j)),d&&!(Kh&&P.end>=pg(E,w)))j=Lg(d),ue=w===ah,re=z(),K=parseFloat(ge(w.a))+_,!m&&oe>1&&(Se=(O?_h.scrollingElement||vh:E).style,Se={style:Se,value:Se[`overflow`+w.a.toUpperCase()]},O&&Lg(yh)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Se.style[`overflow`+w.a.toUpperCase()]=`scroll`)),M_(d,U,j),he=F_(d),B=Bg(d,!0),ve=k&&ch(E,ue?ih:ah)(),f?(J=[f+w.os2,fe+_+Ig],J.t=U,A=f===Mg?Vg(d,w)+fe+_:0,A&&(J.push(w.d,A+Ig),U.style.flexBasis!==`auto`&&(U.style.flexBasis=A+Ig)),P_(J),C&&n_.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&z(Oe)):(A=Vg(d,w),A&&U.style.flexBasis!==`auto`&&(U.style.flexBasis=A+Ig)),k&&(W={top:B.top+(ue?re-V:ve)+Ig,left:B.left+(ue?ve:re-V)+Ig,boxSizing:`border-box`,position:`fixed`},W[Eg]=W[`max`+Pg]=Math.ceil(B.width)+Ig,W[Dg]=W[`max`+Fg]=Math.ceil(B.height)+Ig,W[Ng]=W[Ng+Ag]=W[Ng+Og]=W[Ng+jg]=W[Ng+kg]=`0`,W[Mg]=j[Mg],W[Mg+Ag]=j[Mg+Ag],W[Mg+Og]=j[Mg+Og],W[Mg+jg]=j[Mg+jg],W[Mg+kg]=j[Mg+kg],me=I_(pe,W,y),v_&&z(0)),n?(be=n._initted,Ph(1),n.render(n.duration(),!0,!0),_e=ge(w.a)-K+fe+_,ye=Math.abs(fe-_e)>1,k&&ye&&me.splice(me.length-2,2),n.render(0,!0,!0),be||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Ph(0)):_e=fe,Se&&(Se.value?Se.style[`overflow`+w.a.toUpperCase()]=Se.value:Se.style.removeProperty(`overflow-`+w.a));else if(u&&z()&&!x)for(B=u.parentNode;B&&B!==yh;)B._pinOffset&&(V-=B._pinOffset,oe-=B._pinOffset),B=B.parentNode;xe&&xe.forEach(function(e){return e.revert(!1,!0)}),P.start=V,P.end=oe,ie=ae=v_?Oe:z(),x||v_||Gh||(ie<Oe&&z(Oe),P.scroll.rec=0),P.revert(!1,!0),ee=Yh(),De&&(R=-1,De.restart(!0)),Eh=0,n&&T&&(n._initted||ke)&&n.progress()!==ke&&n.progress(ke||0,!0).render(n.time(),!0,!0),(h||te!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||te||n.vars.immediateRender!==!1)&&n.totalProgress(x&&V<-.001&&!te?$.utils.normalize(V,oe,0):te,!0),P.progress=h||(ie-V)/fe===te?0:te),d&&f&&(U._pinOffset=Math.round(P.progress*_e)),we&&we.invalidate(),isNaN(Ce)||(Ce-=$.getProperty(ce,w.p),Te-=$.getProperty(le,w.p),H_(ce,w,Ce),H_(se,w,Ce-(o||0)),H_(le,w,Te),H_(H,w,Te-(o||0))),h&&!v_&&P.update(),c&&!v_&&!de&&(de=!0,c(P),de=!1)}}},P.getVelocity=function(){return(z()-ae)/(Yh()-wh)*1e3||0},P.endAnimation=function(){yg(P.callbackAnimation),n&&(we?we.progress(1):n.paused()?T||yg(n,P.direction<0,1):yg(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(V||P.refresh()||V)+n.labels[e]/n.duration()*fe||0},P.getTrailing=function(e){var t=n_.indexOf(P),n=P.direction>0?n_.slice(0,t).reverse():n_.slice(t+1);return(hg(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=V:e.start>=oe})},P.update=function(e,t,r){if(!x||r||e){var o=v_===!0?Oe:P.scroll(),c=e?0:(o-V)/fe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(ae=ie,ie=x?z():o,v&&(Ce=Se,Se=n&&!T?n.totalProgress():u)),m&&d&&!Eh&&!Jh&&Zh&&(!u&&V<o+(o-ae)/(Yh()-wh)*m?u=1e-4:u===1&&oe>o+(o-ae)/(Yh()-wh)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!Eh&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(gg(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(we&&!Eh&&!Jh?(we._dp._time-we._start!==we._time&&we.render(we._dp._time-we._start),we.resetTo?we.resetTo(`totalProgress`,u,n._tTime/n._tDur):(we.vars.totalProgress=u,we.invalidate().restart())):n&&n.totalProgress(u,!!(Eh&&(ee||e)))),d){if(e&&f&&(U.style[f+w.os2]=q),!k)G(ag(K+_e*u));else if(O){if(N=!e&&u>p&&oe+1>o&&o+1>=pg(E,w),y){if(!e&&(h||N)){var I=Bg(d,!0),L=o-V;B_(d,yh,I.top+(w===ah?L:0)+Ig,I.left+(w===ah?0:L)+Ig)}else B_(d,U)}P_(h||N?me:he),ye&&u<1&&h||G(K+(u===1&&!N?_e:0))}}v&&!ne.tween&&!Eh&&!Jh&&De.restart(!0),a&&(M||_&&u&&(u<1||!qh))&&Sh(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!Eh?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!qh)&&(s&&M&&bg(P,s),A[b]&&bg(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&bg(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(_g(S)?S:2500)&&(yg(P.callbackAnimation),we?we.progress(1):yg(n,D===`reverse`?1:!u,1))):T&&i&&!Eh&&i(P)}if(be){var R=x?o/x.duration()*(x._caScrollDist||0):o;ve(R+ +!!ce._isFlipped),be(R)}Ae&&Ae(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,qg(E,`resize`,c_),O||qg(E,`scroll`,o_),F&&qg(e,`refreshInit`,F),t!==!1&&(P.progress=te=0,ie=ae=R=z()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&ne?ne.tween:we},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:eg(e,n&&!!P._startClamp),end:eg(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(J&&e){var t=J.indexOf(w.d)+1;J[t]=parseFloat(J[t])+e+Ig,J[1]=parseFloat(J[1])+e+Ig,P_(J)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||we&&we.pause(),Oe=0,B&&(B.uncache=1),F&&Jg(e,`refreshInit`,F),De&&(De.pause(),ne.tween&&ne.tween.kill()&&(ne.tween=0)),!O)){for(var r=n_.length;r--;)if(n_[r].scroller===E&&n_[r]!==P)return;Jg(E,`resize`,c_),O||Jg(E,`scroll`,o_)}},P.kill=function(e,r){P.disable(e,r),we&&!r&&we.kill(),o&&delete r_[o];var i=n_.indexOf(P);i>=0&&n_.splice(i,1),i===kh&&E_>0&&kh--,i=0,n_.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||v_||Gh||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),se&&[se,H,ce,le].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),D_===P&&(D_=0),d&&(B&&(B.uncache=1),i=0,n_.forEach(function(e){return e.pin===d&&i++}),i||(B.spacer=0)),t.onKill&&t.onKill(P)},n_.push(P),P.enable(!1,!1),je&&je(P),n&&n.add&&!fe){var Fe=P.update;P.update=function(){P.update=Fe,Gm.cache++,V||oe||P.refresh()},$.delayedCall(.01,P.update),fe=.01,V=oe=0}else P.refresh();d&&x_()}},e.register=function(t){return hh||=($=t||sg(),og()&&window.document&&e.enable(),Qh),hh},e.defaults=function(e){if(e)for(var t in e)Zg[t]=e[t];return Zg},e.disable=function(e,t){Qh=0,n_.forEach(function(n){return n[t?`kill`:`disable`](e)}),Jg(gh,`wheel`,o_),Jg(_h,`scroll`,o_),clearInterval(Th),Jg(_h,`touchcancel`,ig),Jg(yh,`touchstart`,ig),Kg(Jg,_h,`pointerdown,touchstart,mousedown`,ng),Kg(Jg,_h,`pointerup,touchend,mouseup`,rg),xh.kill(),mg(Jg);for(var n=0;n<Gm.length;n+=3)Yg(Jg,Gm[n],Gm[n+1]),Yg(Jg,Gm[n],Gm[n+2])},e.enable=function(){if(gh=window,_h=document,vh=_h.documentElement,yh=_h.body,$){if(Sh=$.utils.toArray,Ch=$.utils.clamp,Vh=$.core.context||ig,Ph=$.core.suppressOverwrites||ig,Hh=gh.history.scrollRestoration||`auto`,T_=gh.pageYOffset||0,$.core.globals(`ScrollTrigger`,e),yh){Qh=1,Uh=document.createElement(`div`),Uh.style.height=`100vh`,Uh.style.position=`absolute`,S_(),tg(),mh.register($),e.isTouch=mh.isTouch,Bh=mh.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Lh=mh.isTouch===1,qg(gh,`wheel`,o_),bh=[gh,_h,vh,yh],$.matchMedia?(e.matchMedia=function(e){var t=$.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},$.addEventListener(`matchMediaInit`,function(){h_(),g_()}),$.addEventListener(`matchMediaRevert`,function(){return m_()}),$.addEventListener(`matchMedia`,function(){w_(0,1),f_(`matchMedia`)}),$.matchMedia().add(`(orientation: portrait)`,function(){return s_(),s_})):console.warn(`Requires GSAP 3.11.0 or later`),s_(),qg(_h,`scroll`,o_);var t=yh.hasAttribute(`style`),n=yh.style,r=n.borderTopStyle,i=$.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Bg(yh),ah.m=Math.round(a.top+ah.sc())||0,ih.m=Math.round(a.left+ih.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(yh.setAttribute(`style`,``),yh.removeAttribute(`style`)),Th=setInterval(a_,250),$.delayedCall(.5,function(){return Jh=0}),qg(_h,`touchcancel`,ig),qg(yh,`touchstart`,ig),Kg(qg,_h,`pointerdown,touchstart,mousedown`,ng),Kg(qg,_h,`pointerup,touchend,mouseup`,rg),Oh=$.utils.checkPrefix(`transform`),A_.push(Oh),hh=Yh(),xh=$.delayedCall(.2,w_).pause(),Mh=[_h,`visibilitychange`,function(){var e=gh.innerWidth,t=gh.innerHeight;_h.hidden?(Ah=e,jh=t):(Ah!==e||jh!==t)&&c_()},_h,`DOMContentLoaded`,w_,gh,`load`,w_,gh,`resize`,c_],mg(qg),n_.forEach(function(e){return e.enable(0,1)}),o=0;o<Gm.length;o+=3)Yg(Jg,Gm[o],Gm[o+1]),Yg(Jg,Gm[o],Gm[o+2])}else _h&&_h.addEventListener(`DOMContentLoaded`,function t(){e.enable(),_h.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(qh=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Th)||(Th=n)&&setInterval(a_,n),`ignoreMobileResize`in t&&(Lh=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(mg(Jg)||mg(qg,t.autoRefreshEvents||`none`),Fh=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=oh(e),r=Gm.indexOf(n),i=cg(n);~r&&Gm.splice(r,i?6:2),t&&(i?Km.unshift(gh,t,yh,t,vh,t):Km.unshift(n,t))},e.clearMatchMedia=function(e){n_.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(hg(e)?oh(e):e).getBoundingClientRect(),i=r[n?Eg:Dg]*t||0;return n?r.right-i>0&&r.left+i<gh.innerWidth:r.bottom-i>0&&r.top+i<gh.innerHeight},e.positionInViewport=function(e,t,n){hg(e)&&(e=oh(e));var r=e.getBoundingClientRect(),i=r[n?Eg:Dg],a=t==null?i/2:t in Qg?Qg[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/gh.innerWidth:(r.top+a)/gh.innerHeight},e.killAll=function(e){if(n_.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=l_.killAll||[];l_={},t.forEach(function(e){return e()})}},e}();W_.version=`3.15.1`,W_.saveStyles=function(e){return e?Sh(e).forEach(function(e){if(e&&e.style){var t=p_.indexOf(e);t>=0&&p_.splice(t,5),p_.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),$.core.getCache(e),Vh())}}):p_},W_.revert=function(e,t){return g_(!e,t)},W_.create=function(e,t){return new W_(e,t)},W_.refresh=function(e){return e?c_(!0):(hh||W_.register())&&w_(!0)},W_.update=function(e){return++Gm.cache&&O_(e===!0?2:0)},W_.clearScrollMemory=__,W_.maxScroll=function(e,t){return pg(e,t?ih:ah)},W_.getScrollFunc=function(e,t){return ch(oh(e),t?ih:ah)},W_.getById=function(e){return r_[e]},W_.getAll=function(){return n_.filter(function(e){return e.vars.id!==`ScrollSmoother`})},W_.isScrolling=function(){return!!Zh},W_.snapDirectional=Wg,W_.addEventListener=function(e,t){var n=l_[e]||(l_[e]=[]);~n.indexOf(t)||n.push(t)},W_.removeEventListener=function(e,t){var n=l_[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},W_.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=$.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&gg(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return gg(a)&&(a=a(),qg(W_,`refresh`,function(){return a=t.batchMax()})),Sh(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(W_.create(t))}),n};var G_=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},K_=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(mh.isTouch?` pinch-zoom`:``):`none`,t===vh&&e(yh,n)},q_={auto:1,scroll:1},J_=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||$.core.getCache(i),o=Yh(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==yh&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(q_[(s=Lg(i)).overflowY]||q_[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!cg(i)&&(q_[(s=Lg(i)).overflowY]||q_[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},Y_=function(e,t,n,r){return mh.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=J_,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&qg(_h,mh.eventTypes[0],Q_,!1,!0)},onDisable:function(){return Jg(_h,mh.eventTypes[0],Q_,!0)}})},X_=/(input|label|select|textarea)/i,Z_,Q_=function(e){var t=X_.test(e.target.tagName);(t||Z_)&&(e._gsapAllow=!0,Z_=t)},$_=function(e){vg(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=oh(e.target)||vh,l=$.core.globals().ScrollSmoother,u=l&&l.get(),d=Bh&&(e.content&&oh(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=ch(c,ah),p=ch(c,ih),m=1,h=(mh.isTouch&&gh.visualViewport?gh.visualViewport.scale*gh.visualViewport.width:gh.outerWidth)/gh.innerWidth,g=0,_=gg(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=Y_(c,e.type,!0,i),x=function(){return y=!1},S=ig,C=ig,w=function(){s=pg(c,ah),C=Ch(+!!Bh,s),n&&(S=Ch(0,pg(c,ih))),v=y_},T=function(){d._gsap.y=ag(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=ag(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=ag((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Gm.cache,O_()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&$.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Bh&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=ag((gh.visualViewport&&gh.visualViewport.scale||1)/h),D.pause(),e!==m&&K_(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=y_},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Gm.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=G_(p,i,o,pg(c,ih)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=G_(f,i,o,pg(c,ah)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Bh&&D.vars.scrollY>=s||i>=s-1)&&$.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),Yh()-g>1e3&&(v=0,g=Yh())},e.onChange=function(e,t,r,i,a){if(y_!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&O_()},e.onEnable=function(){K_(c,!n&&`x`),W_.addEventListener(`refresh`,j),qg(gh,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){K_(c,!0),Jg(gh,`resize`,j),W_.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new mh(e),o.iOS=Bh,Bh&&!f()&&f(1),Bh&&$.ticker.add(ig),A=o._dc,D=$.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:V_(f,f(),function(){return D.pause()})},onUpdate:O_,onComplete:A.vars.onComplete}),o};W_.sort=function(e){if(gg(e))return n_.sort(e);var t=gh.pageYOffset||0;return W_.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+gh.innerHeight}),n_.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},W_.observe=function(e){return new mh(e)},W_.normalizeScroll=function(e){if(e===void 0)return Ih;if(e===!0&&Ih)return Ih.enable();if(e===!1)Ih&&Ih.kill(),Ih=e;else{var t=e instanceof mh?e:$_(e);return Ih&&Ih.target===t.target&&Ih.kill(),cg(t.target)&&(Ih=t),t}},W_.core={_getVelocityProp:lh,_inputObserver:Y_,_scrollers:Gm,_proxies:Km,bridge:{ss:function(){Zh||f_(`scrollStart`),Zh=Yh()},ref:function(){return Eh}}},sg()&&$.registerPlugin(W_);var e1=`1.3.29`;function t1(e,t,n){return Math.max(e,Math.min(t,n))}function n1(e,t,n){return(1-n)*e+n*t}function r1(e,t,n,r){return n1(e,t,1-Math.exp(-n*r))}function i1(e,t){return(e%t+t)%t}var a1=.5,o1=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=t1(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=r1(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<a1&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function s1(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var c1=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=s1(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},l1=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},u1=100/6,d1={passive:!1};function f1(e,t){return e===1?u1:e===2?t:1}var p1=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new l1;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,d1),this.element.addEventListener(`touchstart`,this.onTouchStart,d1),this.element.addEventListener(`touchmove`,this.onTouchMove,d1),this.element.addEventListener(`touchend`,this.onTouchEnd,d1)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,d1),this.element.removeEventListener(`touchstart`,this.onTouchStart,d1),this.element.removeEventListener(`touchmove`,this.onTouchMove,d1),this.element.removeEventListener(`touchend`,this.onTouchEnd,d1)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=f1(r,this.window.width),a=f1(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},m1=e=>Math.min(1,1.001-2**(-10*e)),h1=new WeakMap,g1=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_isAdopted=!1;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new o1;emitter=new l1;dimensions;virtualScroll;static get(e){return h1.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:f=d===`horizontal`?`both`:`vertical`,touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:h=!0,prevent:g,virtualScroll:_,overscroll:v=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:x=!1,allowNestedScroll:S=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:w=C,stopInertiaOnNavigate:T=!1,respectReducedMotion:E=!0}={}){window.lenisVersion=e1,window.lenis||(window.lenis={}),window.lenis.version=e1,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof s==`number`&&typeof c!=`function`?c=m1:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:h,prevent:g,virtualScroll:_,overscroll:v,autoRaf:y,anchors:b,autoToggle:x,allowNestedScroll:S,naiveDimensions:w,stopInertiaOnNavigate:T,respectReducedMotion:E},this.dimensions=new c1(e,t,{autoResize:h}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new p1(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),h1.set(this.rootElement,this),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),h1.get(this.rootElement)===this&&h1.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.reset()};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0,c=this.options.allowNestedScroll===`smooth`;if(o||s&&!c)return;let l=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(this._isAdopted&&l!==(this.isHorizontal?`horizontal`:`vertical`))return;let u=r.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let d=this.options.prevent,f=e=>typeof d==`function`&&d?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||l===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||l===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`),p=u.find(e=>e instanceof HTMLElement&&(f(e)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n})));if(p){c&&(a&&this.options.smoothWheel||i&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(e=>e instanceof HTMLElement&&f(e))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(s)return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation===`both`?m=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(m=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._isAdopted?m:n)>0||this.animatedScroll===this.limit&&(this._isAdopted?m:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let h=i&&this.options.syncTouch,g=i&&r.type===`touchend`;g&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...h?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);if(this.time=e,this.animate.advance(t*.001),this.nestedInstances.size>0){for(let t of this.nestedInstances)t.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,o=void 0,s=void 0)),(this.isStopped||this.isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f),e||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f))):f instanceof Element&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=t1(0,f,this.limit);f===this.targetScroll?(c?.(this),l?.(this)):(this.userData=d??{},n?(this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=m1:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(h1.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._isAdopted=!0,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i1(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}},_1=new Xu(-1,1,1,-1,0,1),v1=new Cl;v1.setAttribute(`position`,new dl([-1,-1,0,3,-1,0,-1,3,0],3)),v1.setAttribute(`uv`,new dl([0,0,2,0,0,2],2));var y1=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,b1=class{constructor(e,t={},n={}){this.material=new vu({vertexShader:y1,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,...n}),this.uniforms=this.material.uniforms,this.mesh=new ql(v1,this.material),this.mesh.frustumCulled=!1}render(e,t=null){e.setRenderTarget(t),e.render(this.mesh,_1)}dispose(){this.material.dispose()}};function x1(e,t,n={}){return new Us(Math.max(1,Math.round(e)),Math.max(1,Math.round(t)),{depthBuffer:!1,stencilBuffer:!1,minFilter:Da,magFilter:Da,...n})}var S1=new URLSearchParams(location.search),C1=matchMedia(`(pointer: coarse)`).matches,w1=(navigator.hardwareConcurrency||8)<=4,T1=S1.get(`quality`),E1=T1?T1===`low`:C1||w1,D1={mobile:C1,low:E1,debug:S1.has(`debug`),bg:S1.get(`bg`)??`smooth`,fps:S1.has(`fps`),dpr:Math.min(window.devicePixelRatio||1,E1?1:1.75),uiScale:E1?1:1.25,lerp:C1?1:.07,reducedMotion:matchMedia(`(prefers-reduced-motion: reduce)`).matches||S1.has(`reduced`)},O1=Math.PI*2,k1=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),A1=(e,t,n)=>e+(t-e)*n,j1=e=>e*e*(3-2*e),M1=(e,t)=>1-(1-e)**(t*60),N1=(e,t,n)=>n.h/2+(e-n.scroll-n.h/2)*t;function P1(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function F1(e,t,n){let r=parseInt(e.slice(1),16),i=parseInt(t.slice(1),16),a=e=>Math.round(A1(r>>e&255,i>>e&255,n));return`#${(1<<24|a(16)<<16|a(8)<<8|a(0)).toString(16).slice(1)}`}function I1(e,t){return e===`ink`?t?ki.colors.chalk:ki.colors.ink:ki.colors[e]??e}function L1(e,t,n,r,i){let a=Math.max(n.left-e,0,e-n.right),o=Math.max(n.top-t,0,t-n.bottom),s=Math.hypot(a,o);if(s>=r)return null;let c=e-(n.left+n.right)/2,l=t-(n.top+n.bottom)/2,u=Math.hypot(c,l)||1,d=(1-s/r)*i;return[c/u*d,l/u*d]}var R1=`
// progress runs 0..1; the wave travels from the lower left corner to the upper right
float revealMask(vec2 uv, vec2 size, float cellSize, float progress, float seed) {
  if (progress >= 0.999) return 1.0;
  vec2 grid = uv * size / cellSize;
  // every other column sits half a step lower, which reads as print rather than pixels
  grid.y += 0.5 * mod(floor(grid.x), 2.0);
  vec2 centre = (floor(grid) + 0.5) * cellSize / size;
  // the front undulates like the ribbons do
  float wave = 0.11 * sin(centre.x * 7.2 + centre.y * 2.4 + seed * 6.283);
  float order = clamp(centre.x * 0.55 + centre.y * 0.45 + wave, -0.12, 1.12);
  float local = clamp((progress * 1.69 - 0.12 - order) / 0.45, 0.0, 1.0);
  if (local >= 0.999) return 1.0;
  float radius = local * 0.82; // past 0.71 neighbouring dots leave no gap
  float soft = 0.8 / cellSize;
  float dot_ = 1.0 - smoothstep(radius - soft, radius + soft, length(fract(grid) - 0.5));
  return dot_ * step(0.001, local);
}`,z1=class{constructor(){this.bursts=[]}spawn(e,t,n){let r={dots:Array.from({length:n},(n,r)=>{let i=r%4,a=P1(r*7.3+e.top),o=P1(r*3.1)*44,s=i===0?e.left+o:i===1?e.right-o:e.left+a*e.width,c=i===2?e.top+o:i===3?e.bottom-o:e.top+a*e.height,l=40+P1(r*11.7)*170;return{x:s,y:c,dx:(i===0?-1:i===1?1:(P1(r*5.9)-.5)*.7)*l,dy:(i===2?-1:i===3?1:(P1(r*9.1)-.5)*.7)*l,size:3+Math.floor(P1(r*2.3)*4)*3,color:P1(r*13.3)<.55?`ink`:t,delay:P1(r*4.4)*.35}}),time:{value:0},source:e,rect:{left:0,top:0,right:0,bottom:0},strength:0};this.bursts.push(r),Y.to(r.time,{value:1,duration:ki.reveal.duration,ease:`none`,onComplete:()=>this.bursts.splice(this.bursts.indexOf(r),1)})}update(e){for(let t of this.bursts){let n=t.source.top-e.scroll;Object.assign(t.rect,{left:t.source.left,right:t.source.right,top:n,bottom:n+t.source.height}),t.strength=Math.sin(Math.PI*t.time.value)}return this.bursts}draw(e,t){for(let n of this.bursts)for(let r of n.dots){let i=Math.min(1,Math.max(0,(n.time.value-r.delay)/(1-r.delay)));if(i<=0||i>=1)continue;let a=1-(1-i)**3,o=r.size*(1-i*i),s=r.x+r.dx*a,c=N1(r.y+r.dy*a,1,t);e.fillStyle=I1(r.color,c>t.boundary-t.band*.45),e.beginPath(),e.arc(s,c,o*.3,0,O1),e.fill()}}clear(){Y.killTweensOf(this.bursts.map(e=>e.time)),this.bursts.length=0}};Y.registerPlugin(W_),As.enabled=!1;var B1=`
uniform sampler2D tUiA;
uniform sampler2D tUiB;
uniform float uMix;
uniform vec2 uSize;
uniform float uCell;
varying vec2 vUv;
${R1}
void main() {
  vec4 color = texture2D(tUiA, vUv);
  if (uMix < 1.0) color = mix(texture2D(tUiB, vUv), color, revealMask(vUv, uSize, uCell, uMix, 0.0));
  gl_FragColor = color;
}`,V1={duration:1.1,dots:2.2},H1=class{constructor(e){this.quality=D1,this.renderer=new Em({canvas:e,alpha:!0,antialias:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(D1.dpr),this.renderer.outputColorSpace=Go,this.current=null,this.previous=null,this.mix={value:1},this.frame={time:0,dt:1/60,delta:1,width:innerWidth,height:innerHeight,resolution:new xs,scroll:0,scrollDelta:0,scrollSpeed:0}}probe(e,t){this.meter||(this.meter=Object.assign(document.body.appendChild(document.createElement(`pre`)),{}),Object.assign(this.meter.style,{position:`fixed`,left:`6px`,bottom:`60px`,zIndex:99999,margin:0,padding:`6px 8px`,font:`11px/1.35 monospace`,background:`rgba(0,0,0,.78)`,color:`#d0ff00`,pointerEvents:`none`,whiteSpace:`pre`}),this.samples=[],this.parts={bg:0,view:0,draw:0,n:0}),this.samples.push(e);for(let e of Object.keys(t))this.parts[e]+=t[e];this.parts.n++;let n=performance.now();if(n-(this.meterAt??0)<700)return;this.meterAt=n;let r=[...this.samples].sort((e,t)=>e-t),i=r.reduce((e,t)=>e+t,0)/r.length,a=this.parts,o=e=>(e/Math.max(1,a.n)).toFixed(1);this.meter.textContent=`${(1e3/i).toFixed(0)} fps  avg ${i.toFixed(1)}ms  worst ${r[r.length-1].toFixed(0)}ms  >33ms: ${r.filter(e=>e>33).length}/${r.length}\nbg ${o(a.bg)}  page ${o(a.view)}  draw ${o(a.draw)}`,this.samples=[],this.parts={bg:0,view:0,draw:0,n:0}}start(){this.empty=x1(1,1);let e=e=>({value:e});this.output=new b1(B1,{tUiA:e(null),tUiB:e(null),uMix:this.mix,uSize:e(new xs(1,1)),uCell:e(1)}),this.lenis=new g1({lerp:D1.reducedMotion?1:D1.lerp,wheelMultiplier:.9,syncTouch:!D1.mobile,autoRaf:!1}),this.lenis.on(`scroll`,W_.update),Y.ticker.lagSmoothing(0),Y.ticker.add((e,t)=>this.tick(e,t)),addEventListener(`resize`,()=>{D1.mobile&&innerWidth===this.frame.width&&innerHeight<=this.frame.height&&innerHeight>this.frame.height*.7||(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>this.resize(),150))}),document.addEventListener(`toggle`,()=>this.reflow(),!0),this.resize()}reflow(){this.lenis.resize(),this.current?.measure(),W_.refresh();let e=this.background.page;e?.element.isConnected&&this.background.setPage(e.route,e.element)}resize(){let{frame:e}=this;e.width=innerWidth,e.height=innerHeight,this.renderer.setSize(e.width,e.height),this.renderer.getDrawingBufferSize(e.resolution),this.output.uniforms.uSize.value.set(e.width,e.height),this.output.uniforms.uCell.value=ki.halftone.spacing[Ai(e.width)]*V1.dots,this.current?.resize(e),this.previous?.resize(e),this.background.resize(e.width,e.height);let t=this.background.page;t?.element.isConnected&&this.background.setPage(t.route,t.element)}show(e,{immediate:t=!1}={}){Y.killTweensOf(this.mix),this.previous?.dispose(),this.previous=this.current,this.current=e,e.resize(this.frame),!this.previous||t||this.quality.reducedMotion?(this.previous?.dispose(),this.previous=null,this.mix.value=1):(this.mix.value=0,Y.to(this.mix,{value:1,duration:V1.duration,ease:`sine.inOut`,onComplete:()=>{this.previous?.dispose(),this.previous=null}}))}tick(e,t){if(!D1.fps)return this.step(e,t);let n={};this.step(e,t,n),this.probe(t,{bg:n.bg??0,view:n.view??0,draw:n.draw??0})}step(e,t,n){let{frame:r}=this,i=n?performance.now():0;this.lenis.raf(e*1e3),r.time=e,r.dt=Math.min(t/1e3,1/30),r.delta=r.dt*60;let a=this.lenis.scroll;r.scrollDelta=a-r.scroll,r.scroll=a,Math.abs(r.scrollDelta)>r.height&&(r.scrollDelta=0);let o=Math.max(-1,Math.min(1,r.scrollDelta/(r.height*.06)));if(r.scrollSpeed+=(o-r.scrollSpeed)*.1,D1.bg===`off`||(D1.mobile&&D1.bg===`smooth`?(this.bgDt=(this.bgDt??0)+r.dt,this.bgDt>=(Math.abs(r.scrollSpeed)>.02?1/32:.05)&&(this.background.tick({...r,dt:this.bgDt}),this.bgDt=0)):this.background.tick(r)),n&&(n.bg=performance.now()-i),!this.current)return;let s=D1.mobile&&!this.previous&&!this.current.planes.length&&!this.current.texts.length;this.current.active=!0;let c=n?performance.now():0;if(this.current.update(r),n&&(n.view=performance.now()-c),s)return;let l=n?performance.now():0;this.current.render(r);let u=this.output.uniforms;this.previous?(this.previous.active=!1,this.previous.update(r),this.previous.render(r),u.tUiB.value=this.previous.ui.texture):u.tUiB.value=this.empty.texture,u.tUiA.value=this.current.ui.texture,this.renderer.setClearColor(0,0),this.output.render(this.renderer,null),n&&(n.draw=performance.now()-l)}},U1={home:{en:`/`,it:`/it`},studio:{en:`/about`,it:`/it/chi-sono`},services:{en:`/approach`,it:`/it/approccio`},projects:{en:`/projects`,it:`/it/projects`},lab:{en:`/lab`,it:`/it/lab`},contact:{en:`/contact`,it:`/it/contatti`},privacy:{en:`/privacy`,it:`/it/privacy`}};function W1(e,{slug:t,lang:n=ea()}={}){return e===`project`?`${U1.projects[n]}/${t}`:(U1[e]??U1.home)[n]}function G1(e){let t=e.replace(/\/+$/,``)||`/`,n=t===`/it`||t.startsWith(`/it/`)?`it`:`en`,r=Object.keys(U1).find(e=>U1[e][n]===t);if(r)return{lang:n,page:r};let i=`${U1.projects[n]}/`,a=t.startsWith(i)?t.slice(i.length):``;return/^[\w-]+$/.test(a)?{lang:n,page:`project`,slug:a}:{lang:n,page:`notfound`}}var K1=Math.PI*2,q1=(e,t,n,r)=>[e+n*Math.cos(r*K1/360),t+n*Math.sin(r*K1/360)].map(e=>e.toFixed(2)),J1=(e,t,n,r,i,a)=>{let[o,s]=q1(e,t,n,i),[c,l]=q1(e,t,n,i+a),[u,d]=q1(e,t,r,i+a),[f,p]=q1(e,t,r,i),m=+(a>180);return`<path style="--i:2" d="M${o} ${s}A${n} ${n} 0 ${m} 1 ${c} ${l}L${u} ${d}A${r} ${r} 0 ${m} 0 ${f} ${p}Z"/>`},Y1=(e,t,n,r)=>`<path style="--i:2" fill-rule="evenodd" d="M${e-n} ${t}a${n} ${n} 0 1 0 ${n*2} 0a${n} ${n} 0 1 0 ${-n*2} 0ZM${e-r} ${t}a${r} ${r} 0 1 1 ${r*2} 0a${r} ${r} 0 1 1 ${-r*2} 0Z"/>`,X1=(e,t,n,r,i,a)=>Array.from({length:n*n},(o,s)=>{let[c,l]=[s%n,Math.floor(s/n)],u=i+(a-i)*(c+l)/(2*(n-1));return`<circle style="--i:${c+l}" cx="${e+c*r}" cy="${t+l*r}" r="${u.toFixed(2)}"/>`}).join(``),Z1={layers:()=>J1(8,92,84,44,270,90)+X1(58,14,4,9,1.2,3.6),code:()=>Y1(50,50,44,22)+`<rect style="--i:3" x="44" y="44" width="12" height="12"/>`,play:()=>J1(50,50,44,20,270,270)+`<circle style="--i:3" cx="50" cy="50" r="9"/>`,grid:()=>Array.from({length:25},(e,t)=>[t%5,Math.floor(t/5)]).filter(([e,t])=>e===t||e+t===4).map(([e,t])=>`<rect style="--i:${e+t}" x="${6+e*18}" y="${6+t*18}" width="16" height="16"/>`).join(``)};function Q1(e){return`<svg class="pixel-icon" viewBox="0 0 100 100" aria-hidden="true">${Z1[e]()}</svg>`}var $1=`#171717`,e0=`#f2f1ed`,t0=`#3a249c`,n0=`#a32d0f`;function r0(e,t,n){let r=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),i=r(t);return`#${r(e).map((e,t)=>Math.round(e+(i[t]-e)*n).toString(16).padStart(2,`0`)).join(``)}`}var i0=12,a0={C:{width:112,d:`M112 9H58A68 68 0 0 0 58 145H112V105H58A28 28 0 0 1 58 49H112Z`},P:{width:106,d:`M0 9H62A44 44 0 0 1 62 97H50V145H0Z`},U:{width:124,d:`M0 9H48V83A14 14 0 0 0 76 83V9H124V83A62 62 0 0 1 0 83Z`},E:{width:112,d:`M0 9H112V49H52V57H76A20 20 0 0 1 76 97H52V105H112V145H0Z`},D:{width:126,d:`M0 9H58A68 68 0 0 1 58 145H0Z`},V:{width:140,d:`M0 9H52L70 82L88 9H140L96 145H44Z`},R:{width:122,d:`M0 9H68A47 47 0 0 1 92 96L122 145H66L50 103V145H0Z`}},o0=(e,t)=>`style="--i:${e};--delay:${(e*t).toFixed(2)}s"`,s0={define:()=>`
    ${[[94,87],[184,87],[289,192],[184,297],[94,297]].map(([e,t],n)=>`<rect class="art__handle" ${o0(n,.16)} x="${e-8}" y="${t-8}" width="16" height="16" fill="${e0}" stroke="${$1}" stroke-width="2"/>`).join(``)}
    <g class="art__cursor"><path d="M0 0L0 30L8 23L14 36L20 33L14.5 21L25 20Z" fill="${$1}" stroke="${e0}" stroke-width="2"/></g>`,validate:()=>`
    <rect class="art__scan" x="62" y="92" width="276" height="5" rx="2.5" fill="${e0}"/>
    <g class="art__tick"><circle cx="318" cy="90" r="38" fill="${mi}"/><path d="M301 91L313 103L337 77" fill="none" stroke="${$1}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`},c0={understand:()=>`
    ${[150,112,74].map((e,t)=>`<circle class="art__orbit" cx="200" cy="200" r="${e}" fill="none" stroke="${e0}" stroke-opacity="${.55-t*.12}" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>`).join(``)}
    ${[`<circle cx="66" cy="200" r="14" fill="${mi}"/>`,`<circle cx="334" cy="150" r="14" fill="${gi}"/>`,`<circle cx="120" cy="320" r="12" fill="${e0}"/>`,`<circle cx="300" cy="320" r="12" fill="${$1}"/>`,`<circle cx="110" cy="84" r="10" fill="${gi}"/>`].map((e,t)=>`<g class="art__pop" ${o0(t,.6)}>${e}</g>`).join(``)}`,explore:()=>`
    <circle class="art__orbit" cx="200" cy="200" r="148" fill="none" stroke="${e0}" stroke-width="2" stroke-dasharray="1 13" stroke-linecap="round"/>
    ${[`<circle cx="64" cy="92" r="19" fill="${mi}"/>`,`<rect x="306" y="58" width="34" height="34" fill="${gi}"/>`,`<path d="M330 196A24 24 0 0 1 354 220V244H330A24 24 0 0 1 330 196Z" fill="${e0}"/>`,`<rect x="40" y="226" width="46" height="22" rx="11" fill="${gi}"/>`,`<path d="M72 340A34 34 0 0 1 106 306V340Z" fill="${mi}"/>`,`<circle cx="296" cy="332" r="13" fill="none" stroke="${mi}" stroke-width="9"/>`,`<rect x="184" y="34" width="24" height="24" transform="rotate(45 196 46)" fill="${$1}"/>`].map((e,t)=>`<g class="art__pop" ${o0(t,.55)}>${e}</g>`).join(``)}`,design:()=>c0.explore(),define:()=>`
    <g stroke="${$1}" stroke-width="1.2" fill="none">
      ${[`M0 87H400`,`M0 297H400`,`M94 0V400`,`M290 0V400`].map((e,t)=>`<path class="art__rule" ${o0(t,.18)} pathLength="100" d="${e}"/>`).join(``)}
      <circle class="art__rule" ${o0(4,.18)} pathLength="100" cx="184" cy="192" r="105"/>
    </g>`,validate:()=>`
    <circle cx="200" cy="200" r="150" fill="none" stroke="${e0}" stroke-opacity="0.35" stroke-width="10"/>
    <circle class="art__progress" cx="200" cy="200" r="150" fill="none" stroke="${$1}" stroke-width="10" pathLength="100" transform="rotate(-90 200 200)"/>
    `,realize:()=>`
    ${[[46,328,74,gi],[128,340,62,hi],[198,322,92,e0],[298,334,56,mi]].map(([e,t,n,r],i)=>`<rect class="art__block" ${o0(i,.22)} x="${e}" y="${t}" width="${n}" height="${380-t}" fill="${r}"/>`).join(``)}
    ${[[58,250,12],[336,270,16],[78,130,9],[318,168,10],[200,62,8],[352,118,8]].map(([e,t,n],r)=>`<rect class="art__spark" ${o0(r,.47)} x="${e}" y="${t}" width="${n}" height="${n}" fill="${[mi,gi,hi][r%3]}"/>`).join(``)}
    <g class="art__arrow"><path d="M322 96V44M300 66L322 42L344 66" fill="none" stroke="${mi}" stroke-width="11" stroke-linecap="square"/></g>`},l0={understand:{ground:hi,face:[e0,r0(hi,`#ffffff`,.78)],side:t0},design:{ground:t0,face:[e0,r0(hi,`#ffffff`,.7)],side:hi},explore:{ground:hi,face:[e0,r0(hi,`#ffffff`,.78)],side:t0},define:{ground:mi,face:[r0(hi,`#ffffff`,.28),hi],side:$1},validate:{ground:gi,face:[r0($1,`#ffffff`,.14),$1],side:n0},realize:{ground:$1,face:[r0(mi,`#ffffff`,.35),r0(mi,`#000000`,.06)],side:hi}};function u0(e,t,n){let{width:r,d:i}=a0[t],{ground:a,face:o,side:s}=l0[e],c=1.55,l=`<path transform="scale(${c})" d="${i}"`,u=Array.from({length:i0},(e,t)=>`<g class="art__slice" style="--k:${i0-t}">${l} fill="${s}"/></g>`).join(``);return`
  <svg class="art art--${e}" viewBox="0 0 400 400" role="img" aria-label="${n}">
    <defs>
      <linearGradient id="face-${e}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o[0]}"/><stop offset="1" stop-color="${o[1]}"/></linearGradient>
      <radialGradient id="shade-${e}"><stop offset="0" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="400" height="400" fill="${a}"/>
    <ellipse class="art__shade" cx="212" cy="336" rx="118" ry="17" fill="url(#shade-${e})"/>
    ${c0[e]()}
    <g class="art__letter">
      <g transform="translate(${200-r*c/2-8} ${200-77*c-8})">
        ${u}
        ${l} fill="url(#face-${e})" stroke="#fff" stroke-opacity="0.45" stroke-width="0.9"/>
      </g>
    </g>
    ${s0[e]?.()??``}
  </svg>`}var d0={four:{width:140,d:`M72 9H118V88H140V124H118V145H72V124H0V94ZM72 56L38 94H72Z`,rule:`evenodd`},zero:{width:136,d:`M0 77a68 68 0 1 0 136 0a68 68 0 1 0-136 0ZM28 77a40 40 0 1 1 80 0a40 40 0 1 1-80 0Z`,rule:`evenodd`}},f0=[{digit:`four`,face:[r0(hi,`#ffffff`,.35),hi],side:`#3a249c`},{digit:`zero`,face:[r0(mi,`#ffffff`,.45),mi],side:`#8aa600`},{digit:`four`,face:[r0(gi,`#ffffff`,.4),gi],side:n0}];function p0(e){let t=2.1,n=f0.reduce((e,n,r)=>e+d0[n.digit].width*t+(r?78:0),0),r=Math.round(n+300),i=(r-n)/2,a=f0.map((e,t)=>`<linearGradient id="nf-face-${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e.face[0]}"/><stop offset="1" stop-color="${e.face[1]}"/></linearGradient>`).join(``),o=f0.map((e,n)=>{let{width:r,d:a,rule:o}=d0[e.digit],s=`<path fill-rule="${o}" transform="scale(${t})" d="${a}"`,c=Array.from({length:18},(t,n)=>`<g class="art__slice art__slice--big" style="--k:${18-n}">${s} fill="${e.side}"/></g>`).join(``),l=e.digit===`zero`?`<g transform="translate(${45.5*t} ${54.5*t})"><g class="art__x">${[[0,0],[4,0],[1,1],[3,1],[2,2],[1,3],[3,3],[0,4],[4,4]].map(([e,n])=>`<rect x="${e*9*t*.96+0}" y="${n*9*t*.96}" width="${8.2*t}" height="${8.2*t}" fill="${$1}"/>`).join(``)}</g></g>`:``,u=`<g class="art__letter art__letter--${n}" style="--delay:${(n*.35).toFixed(2)}s"><g transform="translate(${i.toFixed(1)} ${48.29999999999998.toFixed(1)})">${c}${s} fill="url(#nf-face-${n})" stroke="#fff" stroke-opacity="0.5" stroke-width="1"/>${l}</g></g>`;return i+=r*t+78,u}).join(``);return`
  <svg class="art art--404" viewBox="0 0 ${r} 440" role="img" aria-label="${e}">
    <defs>${a}</defs>
    ${[`<circle cx="64" cy="110" r="20" fill="${mi}"/>`,`<rect x="${r-74}" y="92" width="36" height="36" fill="${gi}"/>`,`<path d="M${r-82} 372A40 40 0 0 1 ${r-42} 332V372Z" fill="${hi}"/>`,`<rect x="40" y="338" width="58" height="24" rx="12" fill="${hi}"/>`].map((e,t)=>`<g class="art__pop" ${o0(t,.7)}>${e}</g>`).join(``)}
    ${o}
  </svg>`}function m0(e,{reduced:t}){let n=[...e.querySelectorAll(`.art`)];if(!n.length||t)return()=>{};let r=new IntersectionObserver(e=>e.forEach(e=>e.target.classList.toggle(`is-live`,e.isIntersecting)));n.forEach(e=>r.observe(e));let i=e=>Math.max(-1,Math.min(1,e)),a=e=>{for(let t of n){if(!t.classList.contains(`is-live`))continue;let n=t.getBoundingClientRect();t.style.setProperty(`--px`,i((e.clientX-n.left-n.width/2)/n.width).toFixed(3)),t.style.setProperty(`--py`,i((e.clientY-n.top-n.height/2)/n.height).toFixed(3))}};return addEventListener(`pointermove`,a,{passive:!0}),()=>{r.disconnect(),removeEventListener(`pointermove`,a)}}var h0=`target="_blank" rel="noopener noreferrer"`,g0=e=>e.category?`<b class="category category--${e.category}">${X.categories[e.category]}</b>`:``,_0=e=>e.role?`<dl class="credits"><div><dt>${X.roleLabel}</dt><dd>${e.role}</dd></div><div><dt>${X.skillsLabel}</dt><dd>${e.skills}</dd></div></dl>`:``,v0=(e,t)=>`
<article class="project ${t%2?`is-left`:`is-right`}"${t===0?` id="lavori"`:``}>
  <a class="card" href="${W1(`project`,{slug:e.slug})}" data-card="${e.slug}" aria-label="${X.open} ${e.name}">
    <span class="card__image" data-gl-image="${e.slug}:0"></span>
  </a>
  <div class="project__info">
    <p class="project__text" data-gl-text>${e.summary??e.text}</p>
    <div class="project__meta">
      <a href="${W1(`project`,{slug:e.slug})}" data-card="${e.slug}">${e.name}</a>
      <span>${g0(e)}${e.type}</span>
    </div>
    ${_0(e)}
  </div>
</article>`,y0=[2,1,1,1,1,1,2],b0=(e,t)=>{let n=y0[t]??1,r=t<y0.length&&(t<2||t>4);return`
<article class="entry${n>1?` entry--wide`:``}${r?` entry--tall`:``}">
  <a class="card" href="${W1(`project`,{slug:e.slug})}" data-card="${e.slug}" aria-label="${X.open} ${e.name}">
    <span class="card__image" data-gl-image="${e.slug}:0"></span>
  </a>
  <p class="entry__text">${e.summary??e.text}</p>
  <div class="project__meta">
    <a href="${W1(`project`,{slug:e.slug})}" data-card="${e.slug}">${e.name}</a>
    <span>${g0(e)}${e.type}</span>
  </div>
  ${_0(e)}
</article>`},x0=e=>{let t=(3-e.reduce((e,t,n)=>e+(y0[n]??1),0)%3)%3,n=t?`<a class="entry__all" style="grid-column: span ${t}" href="${W1(`projects`)}">${X.allProjects} ${O0}</a>`:``,r=t?``:`<section class="more"><a href="${W1(`projects`)}" data-gl-text>${X.allProjects}</a></section>`;return`<section class="showcase">${e.map(b0).join(``)}${n}</section>${r}`},S0=({title:e=X.footerTitle,text:t=[X.footerText],cv:n}={})=>`
<footer class="footer" data-footer>
  <h2 class="footer__title" data-gl-text>${e}</h2>
  ${t.map(e=>`<p class="footer__text">${e}</p>`).join(``)}
  <div class="footer__actions">
    <a class="button button--solid" href="${W1(`contact`)}">${X.footerCta} ${O0}</a>
    ${n?.file?`<a class="button" href="${n.file}" download>${n.label} <span aria-hidden="true">↓</span></a>`:``}
  </div>
  <address>${xi(`footer__logo`)}<strong class="visually-hidden">${ta.fullName}</strong></address>
  <nav class="footer__nav" aria-label="${ta.fullName}">${[`home`,`studio`,`services`,`projects`,`lab`,`contact`].map(e=>`<a href="${W1(e)}">${X.nav[e]}</a>`).join(``)}</nav>
  <p class="footer__privacy"><a href="${W1(`privacy`)}">${X.privacy}</a><button type="button" data-cookie-settings>${X.cookiePrefs}</button></p>
  <button type="button" class="footer__top" data-top aria-label="${X.backToTop}"><span aria-hidden="true">↑</span></button>
  <div class="footer__row">
    <a href="mailto:${ta.email}">${ta.email}</a>
    <nav>${ta.social.map(e=>`<a href="${e.url}" ${h0}>${e.name}</a>`).join(``)}${[`Behance`,`Dribbble`].map(e=>`<button type="button" data-quip="${e}" aria-haspopup="dialog">${e}</button>`).join(``)}</nav>
  </div>
</footer>
${P0()}`,C0=()=>`
<section class="hero">
  <p class="hero__role">${ta.role.replace(` & `,`<br>& `)}</p>
  <h1 class="rotator" data-rotate>${ta.tagline}</h1>
  <div class="hero__aside">
    <a class="button" href="#lavori" data-anchor="lavori">${X.explore}</a>
  </div>
  <p class="hero__hint">${na.scroll}</p>
</section>
<section class="statement">
  <p class="eyebrow">${na.aboutEyebrow}</p>
  <h2 data-gl-text>${na.about}</h2>
</section>
${ra.slice(0,3).map(v0).join(``)}
<section class="statement">
  <p class="eyebrow">${na.visionEyebrow}</p>
  <h2 data-gl-text>${na.vision}</h2>
  <p class="statement__text">${na.visionMore}</p>
</section>
${x0(ra.slice(3,Zi.length))}
${S0()}`,w0=(e,t,n)=>`
  <figure class="${n}" data-pixels><span data-gl-image="about:${e}" role="img" aria-label="${t}"></span></figure>`,T0=e=>e.join(` <br>`),E0=e=>`<p class="eyebrow eyebrow--pixel">${e}</p>`,D0=`<span aria-hidden="true">→</span>`,O0=`<svg class="arrow-ne" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,k0=({company:e,role:t=``,period:n=``,details:r},i)=>{let a=i?`<li data-older hidden>`:`<li>`,o=`<strong>${e}</strong>${t?`<span>${t}</span>`:``}${n?`<em>${n}</em>`:``}`;return r?`${a}<details><summary class="position">${o}<i aria-hidden="true"></i></summary><ul>${r.map(e=>`<li>${e}</li>`).join(``)}</ul></details></li>`:`${a}<p class="position">${o}</p></li>`},A0=({name:e,text:t,url:n})=>{let r=`<strong>${e}</strong><span>${t}</span>`;return`<li>${n?`<a href="${n}" ${h0}>${r}<em aria-hidden="true">${O0}</em></a>`:`<p>${r}</p>`}</li>`},j0=(e,t)=>`
  <div>
    <h3 class="eyebrow">${e}</h3>
    <ul class="records">${t.map(A0).join(``)}</ul>
  </div>`,M0=e=>`
  <li>
    <a href="${W1(`project`,{slug:e.slug})}">
      <figure data-pixels><span data-gl-image="${e.slug}:0" role="img" aria-label="${e.name}"></span></figure>
      <strong>${e.name}</strong>
      <span>${e.text}</span>
    </a>
  </li>`,N0=()=>`
<section class="hero hero--studio">
  <p class="eyebrow">${aa.eyebrow}</p>
  <h1 data-gl-text>${T0(aa.title)}</h1>
  <p class="hero__lead" data-gl-text>${aa.lead}</p>
  <div class="studio__actions">
    <a class="button button--solid" href="#storia" data-anchor="storia">${aa.discover} ${D0}</a>
    ${aa.next.cv.file?`<a class="button" href="${aa.next.cv.file}" download>${aa.next.cv.label} <span aria-hidden="true">↓</span></a>`:``}
  </div>
  ${w0(`studio`,aa.photoAlt,`studio__photo`)}
</section>
<section class="team" id="storia">
  <div>
    ${E0(aa.story.eyebrow)}
    <h2 data-gl-text>${aa.story.title}</h2>
    <p class="team__subtitle">${aa.story.subtitle}</p>
  </div>
  ${w0(`workspace`,aa.story.photoAlt,`team__photo`)}
</section>
<section class="what">
  <div class="what__head">
    <div>
      ${E0(aa.what.eyebrow)}
      <h2 data-gl-text>${T0(aa.what.title)}</h2>
    </div>
    <p class="what__text">${aa.what.text}</p>
  </div>
  <ul class="capabilities">${aa.what.items.map(e=>`<li class="capabilities__${e.tone}">${Q1(e.icon)}<h3>${e.name}</h3><p>${e.text}</p></li>`).join(``)}</ul>
  <a class="underline what__link" href="${W1(`services`)}">${aa.what.link}</a>
</section>
<section class="experience">
  <div>
    ${E0(aa.experience.eyebrow)}
    <h2 data-gl-text>${aa.experience.title}</h2>
    <p class="experience__text">${aa.experience.text}</p>
  </div>
  <div>
    ${aa.experience.periods.map((e,t)=>`
    <section class="period">
      <header class="period__head"><b>0${t+1}</b><div><h3>${e.name}</h3><p>${e.text}</p></div><em>${e.years}</em></header>
      <ol class="positions">${aa.experience.items.filter(e=>e.group===t+1).map(e=>k0(e,!1)).join(``)}</ol>
    </section>`).join(``)}
    <div class="experience__actions">
      ${ta.social.filter(e=>e.name===`LinkedIn`).map(e=>`<a class="button" href="${e.url}" ${h0}>${aa.experience.link} ${O0}</a>`).join(``)}
    </div>
  </div>
</section>
<section class="education">
  <h2 data-gl-text>${aa.education.title}</h2>
  <div class="education__lists">
    ${j0(aa.education.studyLabel,aa.education.study)}
    ${j0(aa.education.recognitionLabel,aa.education.recognition)}
  </div>
</section>
<section class="beyond">
  <div class="beyond__head">
    <div>
      ${E0(aa.beyond.eyebrow)}
      <h2 data-gl-text>${aa.beyond.title}</h2>
    </div>
    <div class="beyond__text">
      ${aa.beyond.text.map(e=>`<p>${e}</p>`).join(``)}
      <a class="button" href="${W1(`lab`)}">${aa.beyond.link} ${O0}</a>
    </div>
  </div>
  <ul class="experiments">${aa.beyond.items.map(M0).join(``)}</ul>
</section>
${S0(aa.next)}`,P0=()=>`
<section class="band" data-marquee aria-label="${oa.bandLabel}">
  <div class="marquee__window">
    <ul>${[`DESIGN`,`CODE`,`MOTION`].map((e,t)=>`<li>${Si(e,`band__word`)}<i class="marquee__pixel marquee__pixel--${[`violet`,`orange`,`lime`][t]}" aria-hidden="true"></i></li>`).join(``)}</ul>
  </div>
</section>`,F0=()=>`
<section class="hero hero--services hero--approach">
  <p class="eyebrow">${oa.eyebrow}</p>
  <h1 data-gl-text>${oa.title}</h1>
  <p class="hero__lead" data-gl-text>${oa.lead}</p>
  <div class="studio__actions">
    <a class="button button--solid" href="#approccio" data-anchor="approccio">${oa.discover} ${D0}</a>
  </div>
</section>
<section class="steps" id="approccio">
  <p class="eyebrow">${oa.approachEyebrow}</p>
  <h2 data-gl-text>${T0(oa.approachTitle)}</h2>
  <p class="steps__note">${oa.approachNote}</p>
  <ol>${oa.approach.map((e,t)=>`
    <li class="step step--${e.id}" style="--i: ${t}">
      <figure>${u0(e.id,e.name[0],oa.letterAlt.replace(`{letter}`,e.name[0]))}</figure>
      <h3>${e.name}</h3>
      <p class="step__q">${e.question}</p>
      <p>${e.text}</p>
      <p class="step__tags">${e.tags}</p>
    </li>`).join(``)}</ol>
</section>
<section class="belief" id="filosofia">
  <p class="eyebrow">${oa.beliefEyebrow}</p>
  <h2 data-gl-text>${oa.beliefTitle}</h2>
  <p class="belief__text">${oa.beliefText}</p>
</section>
<section class="tools" id="tecnologia">
  <p class="eyebrow">${oa.stackEyebrow}</p>
  <h2 data-gl-text>${oa.stackTitle}</h2>
  <div class="stack" data-stack>
    ${oa.stack.map((e,t)=>`
    <div class="layer layer--${e.tone}">
      <p class="layer__label"><span>0${t+1}</span> ${e.name}</p>
      <ul>${e.blocks.map(e=>`<li class="block" data-pixels><p>${e.use}</p><h3>${e.name}</h3></li>`).join(``)}</ul>
    </div>`).join(``)}
  </div>
</section>
<section class="faq faq--principles" id="principi">
  <p class="eyebrow">${oa.faqEyebrow}</p>
  <h2 data-gl-text>${oa.faqTitle}</h2>
  <ul>${oa.faq.map(e=>`<li><h3>${e.q}</h3><p>${e.a}</p></li>`).join(``)}</ul>
</section>
${S0()}`,I0=(e,t=``)=>{let n=e.video?`<video src="/lab/${e.video}.mp4" poster="/lab/${e.video}.webp" muted loop playsinline preload="none" aria-label="${e.title}"></video>`:e.image?`<img src="/lab/${e.image}.webp" alt="${e.title}" loading="lazy" data-drift>`:(e.pictures??[]).map(e=>`<img src="${e}" alt="" loading="lazy">`).join(``);return`<figure class="tile" data-tile ${t}>
    <div class="tile__stage" style="--ratio: ${e.ratio};${e.ground?` --ground: ${e.ground};`:``}" data-stage${e.demo?` data-demo="${e.demo}" role="img" aria-label="${e.title}"`:``}>${n}</div>
    <figcaption><strong>${e.title}</strong><span>${e.tag}</span></figcaption>
  </figure>`},L0=(e,t=``)=>`<div class="labgrid__col${t}">${sa.columns[e].map((t,n)=>I0(t,`style="order: ${n*3+e}"`)).join(``)}</div>`,R0=()=>`
<section class="hero hero--services">
  <p class="eyebrow">${sa.eyebrow}</p>
  <h1 data-gl-text>${sa.title}</h1>
  <p class="hero__lead" data-gl-text>${sa.lead}</p>
</section>
<section class="labgrid">
  <div class="labgrid__main">
    ${L0(0)}${L0(1)}
    ${I0(sa.wide,`data-wide style="order: 99"`)}
  </div>
  ${L0(2,` labgrid__col--side`)}
</section>
<section class="homemade" id="fatto-in-casa">
  <p class="eyebrow">${sa.homemadeEyebrow}</p>
  <h2 data-gl-text>${sa.homemadeTitle}</h2>
  <div class="terminal" data-terminal>
    <div class="terminal__bar" aria-hidden="true"><i></i><i></i><i></i><span>fausto · zsh</span></div>
    <div class="terminal__body">
      <p class="terminal__command"><b aria-hidden="true">$</b> <span data-type>${sa.homemadeCommand}</span><span class="terminal__caret" aria-hidden="true"></span></p>
      <ul>${sa.homemade.map((e,t)=>`<li data-soon tabindex="0" aria-label="${e}: ${sa.soon}"><span>0${t+1}</span><strong data-soon-label>${e}</strong><em>${sa.badge}</em></li>`).join(``)}</ul>
      <p class="terminal__done" aria-hidden="true"><b>$</b> <span class="terminal__caret"></span></p>
    </div>
  </div>
</section>
<section class="more"><a href="${W1(`contact`)}" data-gl-text>${X.talk}</a></section>
${S0()}`,z0=(e,t,n,r=!0)=>`
  <div class="field">
    <label for="cf-${e}">${t}${r?` *`:``}</label>
    ${n.startsWith(`rows`)?`<textarea id="cf-${e}" name="${e}" ${n}${r?` required`:``} aria-describedby="cf-${e}-error" data-lenis-prevent></textarea>`:`<input id="cf-${e}" name="${e}" ${n}${r?` required`:``} aria-describedby="cf-${e}-error">`}
    <p class="field__error" id="cf-${e}-error" data-error="${e}"></p>
  </div>`,B0=()=>`
<section class="contact">
  <div class="contact__intro">
    <p class="eyebrow">${ca.eyebrow}</p>
    <h1 data-gl-text>${ca.title}</h1>
    <p class="contact__lead" data-gl-text>${ca.lead}</p>
    <dl class="contact__details">
      <div><dt>${ca.details.email}</dt><dd><a href="mailto:${ta.email}">${ta.email}</a></dd></div>
      <div><dt>${ca.details.phone}</dt><dd><a href="${ta.whatsapp}" ${h0}>${ta.phone}</a></dd></div>
      <div><dt>${ca.details.location}</dt><dd>${ta.location}</dd></div>
      <div><dt>${ca.details.hours}</dt><dd>${ca.hours}</dd></div>
    </dl>
  </div>
  <form class="contact-form" novalidate data-endpoint="${ca.endpoint}">
    <h2>${ca.formTitle}</h2>
    <p class="contact-form__text">${ca.formText}</p>
    ${z0(`nome`,ca.fields.nome,`type="text" autocomplete="name" maxlength="80"`)}
    ${z0(`email`,ca.fields.email,`type="email" autocomplete="email" maxlength="120"`)}
    ${z0(`azienda`,ca.fields.azienda,`type="text" autocomplete="organization" maxlength="120"`,!1)}
    ${z0(`messaggio`,ca.fields.messaggio,`rows="5" maxlength="1500"`)}
    <div class="field field--check">
      <label><input type="checkbox" name="consenso" required aria-describedby="cf-consenso-error"> <span>${ca.consent} *</span></label>
      <a class="field__more" href="${W1(`privacy`)}">${X.privacy}</a>
      <p class="field__error" id="cf-consenso-error" data-error="consenso"></p>
    </div>
    <div class="field--trap" aria-hidden="true"><label>${ca.fields.website} <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <button type="submit">${ca.send}</button>
    <p class="contact-form__status" role="status" aria-live="polite"></p>
  </form>
</section>
${S0()}`,V0=e=>`<ul>${[...e].sort((e,t)=>Number(!!t.first)-Number(!!e.first)||e.name.localeCompare(t.name)).map(e=>`<li><a href="${W1(`project`,{slug:e.slug})}"><span>${g0(e)}${e.type}</span><strong>${e.name}</strong></a></li>`).join(``)}</ul>`,H0=()=>`
<section class="index">
  <header class="index__head">
    <p class="eyebrow">${X.projectsEyebrow}</p>
    <h1>${X.projectsTitle}</h1>
    <p class="index__lead">${X.projectsLead}</p>
  </header>
  <p class="index__group">${X.clientWork}</p>
  <p class="index__note">${X.clientWorkNote}</p>
  ${V0(ra.filter(e=>!e.lab))}
  <p class="index__group">${X.ownWork}</p>
  <p class="index__note">${X.ownWorkNote}</p>
  ${V0(ra.filter(e=>e.lab))}
</section>`,U0=(e,t=``)=>`<div data-gl-image="${e}" data-natural${t}></div>`,W0=e=>e.images.slice(1).map((t,n)=>`${e.slug}:${n+1}`),G0=e=>{let[t]=W0(e);return t?U0(t,` class="case__hero" role="img" aria-label="${e.name}"`):``},K0=e=>{let[,...t]=W0(e),n=[];for(let e=0;e<t.length;e+=2)n.push(t.slice(e,e+2));return n.length?`<div class="case__gallery">${n.map(e=>`<div class="case__row">${e.map(e=>U0(e)).join(``)}</div>`).join(``)}</div>`:``},q0=e=>`<video class="case__film" src="${e.film}" poster="${e.images[0]}" controls playsinline preload="none" aria-label="${e.name}"></video>`,J0=(e,t,n)=>`
  <section class="case__step case__step--${e}">
    <p class="case__label"><span>0${e}</span> ${t}</p>
    ${n}
  </section>`,Y0=e=>matchMedia(`(max-width: 800px)`).matches?e.join(` `):T0(e),X0=({title:e,text:t})=>`<h2 data-gl-text>${Y0(e)}</h2>${t.map(e=>`<p class="case__body">${e}</p>`).join(``)}`,Z0=`<span class="underline underline--blank" aria-hidden="true">&nbsp;</span>`,Q0=(e,t,n)=>`
  <section class="case__links">
    <p class="case__label">${e}</p>
    <ul>${n.map((e,n)=>`<li><a href="${e.url}" ${h0}><span>0${n+1}</span><div><h3>${e.title}</h3><p>${e.text}</p></div><em>${t} ${O0}</em></a></li>`).join(``)}</ul>
  </section>`,$0=({text:e,name:t,role:n})=>`
  <figure class="case__quote">
    <blockquote><p>${e}</p></blockquote>
    <figcaption><strong>${t}</strong><span>${n}</span></figcaption>
  </figure>`,ev=(e,t)=>`
<section class="case">
  <header class="case__head">
    <p class="case__type">${g0(e)}${e.type}</p>
    <h1 data-gl-text>${e.name}</h1>
    ${e.url?`<a class="underline" href="${e.url}" ${h0}>${X.visit}</a>`:Z0}
  </header>
  ${J0(1,X.challenge,`<p class="case__challenge" data-gl-text>${e.challenge}</p>`)}
  ${G0(e)}
  ${J0(2,X.solution,X0(e.solution))}
  ${e.film?q0(e):``}
  ${K0(e)}
  ${e.results?J0(3,X.results,X0(e.results)):``}
  ${e.awards?Q0(X.awards,X.seeAward,e.awards):``}
  ${e.videos?Q0(X.videos,X.watch,e.videos):``}
  ${e.quote?$0(e.quote):``}
  <a class="case__next" href="${W1(`project`,{slug:t.slug})}"><span>${X.nextProject}</span><strong data-gl-text>${t.name}</strong></a>
</section>`,tv=()=>`
<section class="notice">
  <p class="eyebrow">${ua.updated}</p>
  <h1 data-gl-text>${ua.title}</h1>
  <p class="notice__intro">${ua.intro}</p>
  ${ua.sections.map(e=>`<section class="notice__part" id="${e.id}"><h2>${e.title}</h2><div class="notice__body">${e.body}</div></section>`).join(``)}
  <button type="button" class="button" data-cookie-settings>${X.cookiePrefs}</button>
</section>
${S0()}`,nv=()=>`
<section class="hero hero--404">
  <p class="eyebrow">${X.notFoundCode}</p>
  <figure class="notfound__art">${p0(`404`)}</figure>
  <h1 data-gl-text>${X.notFound}</h1>
  <p class="hero__lead">${X.notFoundText}</p>
  <div class="studio__actions">
    <a class="button button--solid" href="${W1(`home`)}">${X.toHome} ${D0}</a>
    <a class="button" href="${W1(`projects`)}">${X.explore404}</a>
  </div>
</section>`,rv=`https://faustomelchiorre.com`,iv=(e,t=158)=>e.length>t?`${e.slice(0,t-1).replace(/\s+\S*$/,``)}…`:e;function av(e,t,n){pa(t);let r=e=>`${e} - ${ta.fullName}`,i=e===`project`?ra.find(e=>e.slug===n):null;e===`project`&&!i&&(e=`notfound`);let a={home:{title:`${ta.fullName} | ${ta.role}`,description:X.description},studio:{title:r(X.titles.studio),description:aa.lead},services:{title:r(X.titles.services),description:oa.lead},lab:{title:r(X.titles.lab),description:sa.lead},contact:{title:r(X.titles.contact),description:ca.lead},projects:{title:r(X.titles.projects),description:X.projectsLead},privacy:{title:r(X.titles.privacy),description:ua.intro},project:i&&{title:`${i.name} - ${i.type} | ${ta.fullName}`,description:i.text},notfound:{title:r(X.titles.notFound),description:X.description}}[e],o=t=>`${rv}${W1(e===`notfound`?`home`:e,{slug:n,lang:t})}`;return{lang:t,title:a.title,description:iv(a.description),canonical:o(t),alternates:{en:o(`en`),it:o(`it`)},noindex:e===`notfound`}}var ov=`fm_theme`,sv=new Set,cv=(()=>{try{return localStorage.getItem(ov)===`dark`}catch{return!1}})();document.documentElement.classList.toggle(`theme-dark`,cv);var lv={get dark(){return cv},set(e){cv=!!e;try{localStorage.setItem(ov,cv?`dark`:`light`)}catch{}document.documentElement.classList.toggle(`theme-dark`,cv),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,cv?`#171717`:`#f2f1ed`),sv.forEach(e=>e(cv))},toggle(){return this.set(!cv),cv},onChange(e){sv.add(e)}},uv=e=>cv||e===`studio`,dv=e((e=>{var t;(function(){var n=function(){this.init()};n.prototype={init:function(){var e=this||r;return e._counter=1e3,e._html5AudioPool=[],e.html5PoolSize=10,e._codecs={},e._howls=[],e._muted=!1,e._volume=1,e._canPlayEvent=`canplaythrough`,e._navigator=typeof window<`u`&&window.navigator?window.navigator:null,e.masterGain=null,e.noAudio=!1,e.usingWebAudio=!0,e.autoSuspend=!0,e.ctx=null,e.autoUnlock=!0,e._setup(),e},volume:function(e){var t=this||r;if(e=parseFloat(e),t.ctx||d(),e!==void 0&&e>=0&&e<=1){if(t._volume=e,t._muted)return t;t.usingWebAudio&&t.masterGain.gain.setValueAtTime(e,r.ctx.currentTime);for(var n=0;n<t._howls.length;n++)if(!t._howls[n]._webAudio)for(var i=t._howls[n]._getSoundIds(),a=0;a<i.length;a++){var o=t._howls[n]._soundById(i[a]);o&&o._node&&(o._node.volume=o._volume*e)}return t}return t._volume},mute:function(e){var t=this||r;t.ctx||d(),t._muted=e,t.usingWebAudio&&t.masterGain.gain.setValueAtTime(e?0:t._volume,r.ctx.currentTime);for(var n=0;n<t._howls.length;n++)if(!t._howls[n]._webAudio)for(var i=t._howls[n]._getSoundIds(),a=0;a<i.length;a++){var o=t._howls[n]._soundById(i[a]);o&&o._node&&(o._node.muted=e?!0:o._muted)}return t},stop:function(){for(var e=this||r,t=0;t<e._howls.length;t++)e._howls[t].stop();return e},unload:function(){for(var e=this||r,t=e._howls.length-1;t>=0;t--)e._howls[t].unload();return e.usingWebAudio&&e.ctx&&e.ctx.close!==void 0&&(e.ctx.close(),e.ctx=null,d()),e},codecs:function(e){return(this||r)._codecs[e.replace(/^x-/,``)]},_setup:function(){var e=this||r;if(e.state=e.ctx&&e.ctx.state||`suspended`,e._autoSuspend(),!e.usingWebAudio){if(typeof Audio<`u`)try{var t=new Audio;t.oncanplaythrough===void 0&&(e._canPlayEvent=`canplay`)}catch{e.noAudio=!0}else e.noAudio=!0}try{var t=new Audio;t.muted&&(e.noAudio=!0)}catch{}return e.noAudio||e._setupCodecs(),e},_setupCodecs:function(){var e=this||r,t=null;try{t=typeof Audio<`u`?new Audio:null}catch{return e}if(!t||typeof t.canPlayType!=`function`)return e;var n=t.canPlayType(`audio/mpeg;`).replace(/^no$/,``),i=e._navigator?e._navigator.userAgent:``,a=i.match(/OPR\/(\d+)/g),o=a&&parseInt(a[0].split(`/`)[1],10)<33,s=i.indexOf(`Safari`)!==-1&&i.indexOf(`Chrome`)===-1,c=i.match(/Version\/(.*?) /),l=s&&c&&parseInt(c[1],10)<15;return e._codecs={mp3:!(o||!n&&!t.canPlayType(`audio/mp3;`).replace(/^no$/,``)),mpeg:!!n,opus:!!t.canPlayType(`audio/ogg; codecs="opus"`).replace(/^no$/,``),ogg:!!t.canPlayType(`audio/ogg; codecs="vorbis"`).replace(/^no$/,``),oga:!!t.canPlayType(`audio/ogg; codecs="vorbis"`).replace(/^no$/,``),wav:!!(t.canPlayType(`audio/wav; codecs="1"`)||t.canPlayType(`audio/wav`)).replace(/^no$/,``),aac:!!t.canPlayType(`audio/aac;`).replace(/^no$/,``),caf:!!t.canPlayType(`audio/x-caf;`).replace(/^no$/,``),m4a:!!(t.canPlayType(`audio/x-m4a;`)||t.canPlayType(`audio/m4a;`)||t.canPlayType(`audio/aac;`)).replace(/^no$/,``),m4b:!!(t.canPlayType(`audio/x-m4b;`)||t.canPlayType(`audio/m4b;`)||t.canPlayType(`audio/aac;`)).replace(/^no$/,``),mp4:!!(t.canPlayType(`audio/x-mp4;`)||t.canPlayType(`audio/mp4;`)||t.canPlayType(`audio/aac;`)).replace(/^no$/,``),weba:!(l||!t.canPlayType(`audio/webm; codecs="vorbis"`).replace(/^no$/,``)),webm:!(l||!t.canPlayType(`audio/webm; codecs="vorbis"`).replace(/^no$/,``)),dolby:!!t.canPlayType(`audio/mp4; codecs="ec-3"`).replace(/^no$/,``),flac:!!(t.canPlayType(`audio/x-flac;`)||t.canPlayType(`audio/flac;`)).replace(/^no$/,``)},e},_unlockAudio:function(){var e=this||r;if(!e._audioUnlocked&&e.ctx){e._audioUnlocked=!1,e.autoUnlock=!1,!e._mobileUnloaded&&e.ctx.sampleRate!==44100&&(e._mobileUnloaded=!0,e.unload()),e._scratchBuffer=e.ctx.createBuffer(1,1,22050);var t=function(n){for(;e._html5AudioPool.length<e.html5PoolSize;)try{var r=new Audio;r._unlocked=!0,e._releaseHtml5Audio(r)}catch{e.noAudio=!0;break}for(var i=0;i<e._howls.length;i++)if(!e._howls[i]._webAudio)for(var a=e._howls[i]._getSoundIds(),o=0;o<a.length;o++){var s=e._howls[i]._soundById(a[o]);s&&s._node&&!s._node._unlocked&&(s._node._unlocked=!0,s._node.load())}e._autoResume();var c=e.ctx.createBufferSource();c.buffer=e._scratchBuffer,c.connect(e.ctx.destination),c.start===void 0?c.noteOn(0):c.start(0),typeof e.ctx.resume==`function`&&e.ctx.resume(),c.onended=function(){c.disconnect(0),e._audioUnlocked=!0,document.removeEventListener(`touchstart`,t,!0),document.removeEventListener(`touchend`,t,!0),document.removeEventListener(`click`,t,!0),document.removeEventListener(`keydown`,t,!0);for(var n=0;n<e._howls.length;n++)e._howls[n]._emit(`unlock`)}};return document.addEventListener(`touchstart`,t,!0),document.addEventListener(`touchend`,t,!0),document.addEventListener(`click`,t,!0),document.addEventListener(`keydown`,t,!0),e}},_obtainHtml5Audio:function(){var e=this||r;if(e._html5AudioPool.length)return e._html5AudioPool.pop();var t=new Audio().play();return t&&typeof Promise<`u`&&(t instanceof Promise||typeof t.then==`function`)&&t.catch(function(){console.warn(`HTML5 Audio pool exhausted, returning potentially locked audio object.`)}),new Audio},_releaseHtml5Audio:function(e){var t=this||r;return e._unlocked&&t._html5AudioPool.push(e),t},_autoSuspend:function(){var e=this;if(e.autoSuspend&&e.ctx&&e.ctx.suspend!==void 0&&r.usingWebAudio){for(var t=0;t<e._howls.length;t++)if(e._howls[t]._webAudio){for(var n=0;n<e._howls[t]._sounds.length;n++)if(!e._howls[t]._sounds[n]._paused)return e}return e._suspendTimer&&clearTimeout(e._suspendTimer),e._suspendTimer=setTimeout(function(){if(e.autoSuspend){e._suspendTimer=null,e.state=`suspending`;var t=function(){e.state=`suspended`,e._resumeAfterSuspend&&(delete e._resumeAfterSuspend,e._autoResume())};e.ctx.suspend().then(t,t)}},3e4),e}},_autoResume:function(){var e=this;if(e.ctx&&e.ctx.resume!==void 0&&r.usingWebAudio)return e.state===`running`&&e.ctx.state!==`interrupted`&&e._suspendTimer?(clearTimeout(e._suspendTimer),e._suspendTimer=null):e.state===`suspended`||e.state===`running`&&e.ctx.state===`interrupted`?(e.ctx.resume().then(function(){e.state=`running`;for(var t=0;t<e._howls.length;t++)e._howls[t]._emit(`resume`)}),e._suspendTimer&&=(clearTimeout(e._suspendTimer),null)):e.state===`suspending`&&(e._resumeAfterSuspend=!0),e}};var r=new n,i=function(e){var t=this;!e.src||e.src.length===0?console.error(`An array of source files must be passed with any new Howl.`):t.init(e)};i.prototype={init:function(e){var t=this;return r.ctx||d(),t._autoplay=e.autoplay||!1,t._format=typeof e.format==`string`?[e.format]:e.format,t._html5=e.html5||!1,t._muted=e.mute||!1,t._loop=e.loop||!1,t._pool=e.pool||5,t._preload=typeof e.preload==`boolean`||e.preload===`metadata`?e.preload:!0,t._rate=e.rate||1,t._sprite=e.sprite||{},t._src=typeof e.src==`string`?[e.src]:e.src,t._volume=e.volume===void 0?1:e.volume,t._xhr={method:e.xhr&&e.xhr.method?e.xhr.method:`GET`,headers:e.xhr&&e.xhr.headers?e.xhr.headers:null,withCredentials:e.xhr&&e.xhr.withCredentials?e.xhr.withCredentials:!1},t._duration=0,t._state=`unloaded`,t._sounds=[],t._endTimers={},t._queue=[],t._playLock=!1,t._onend=e.onend?[{fn:e.onend}]:[],t._onfade=e.onfade?[{fn:e.onfade}]:[],t._onload=e.onload?[{fn:e.onload}]:[],t._onloaderror=e.onloaderror?[{fn:e.onloaderror}]:[],t._onplayerror=e.onplayerror?[{fn:e.onplayerror}]:[],t._onpause=e.onpause?[{fn:e.onpause}]:[],t._onplay=e.onplay?[{fn:e.onplay}]:[],t._onstop=e.onstop?[{fn:e.onstop}]:[],t._onmute=e.onmute?[{fn:e.onmute}]:[],t._onvolume=e.onvolume?[{fn:e.onvolume}]:[],t._onrate=e.onrate?[{fn:e.onrate}]:[],t._onseek=e.onseek?[{fn:e.onseek}]:[],t._onunlock=e.onunlock?[{fn:e.onunlock}]:[],t._onresume=[],t._webAudio=r.usingWebAudio&&!t._html5,r.ctx!==void 0&&r.ctx&&r.autoUnlock&&r._unlockAudio(),r._howls.push(t),t._autoplay&&t._queue.push({event:`play`,action:function(){t.play()}}),t._preload&&t._preload!==`none`&&t.load(),t},load:function(){var e=this,t=null;if(r.noAudio)e._emit(`loaderror`,null,`No audio support.`);else{typeof e._src==`string`&&(e._src=[e._src]);for(var n=0;n<e._src.length;n++){var i,o;if(e._format&&e._format[n])i=e._format[n];else{if(o=e._src[n],typeof o!=`string`){e._emit(`loaderror`,null,`Non-string found in selected audio sources - ignoring.`);continue}i=/^data:audio\/([^;,]+);/i.exec(o),i||=/\.([^.]+)$/.exec(o.split(`?`,1)[0]),i&&=i[1].toLowerCase()}if(i||console.warn(`No file extension was found. Consider using the "format" property or specify an extension.`),i&&r.codecs(i)){t=e._src[n];break}}if(!t)e._emit(`loaderror`,null,`No codec support for selected audio sources.`);else return e._src=t,e._state=`loading`,window.location.protocol===`https:`&&t.slice(0,5)===`http:`&&(e._html5=!0,e._webAudio=!1),new a(e),e._webAudio&&s(e),e}},play:function(e,t){var n=this,i=null;if(typeof e==`number`)i=e,e=null;else if(typeof e==`string`&&n._state===`loaded`&&!n._sprite[e])return null;else if(e===void 0&&(e=`__default`,!n._playLock)){for(var a=0,o=0;o<n._sounds.length;o++)n._sounds[o]._paused&&!n._sounds[o]._ended&&(a++,i=n._sounds[o]._id);a===1?e=null:i=null}var s=i?n._soundById(i):n._inactiveSound();if(!s)return null;if(i&&!e&&(e=s._sprite||`__default`),n._state!==`loaded`){s._sprite=e,s._ended=!1;var c=s._id;return n._queue.push({event:`play`,action:function(){n.play(c)}}),c}if(i&&!s._paused)return t||n._loadQueue(`play`),s._id;n._webAudio&&r._autoResume();var l=Math.max(0,s._seek>0?s._seek:n._sprite[e][0]/1e3),u=Math.max(0,(n._sprite[e][0]+n._sprite[e][1])/1e3-l),d=u*1e3/Math.abs(s._rate),f=n._sprite[e][0]/1e3,p=(n._sprite[e][0]+n._sprite[e][1])/1e3;s._sprite=e,s._ended=!1;var m=function(){s._paused=!1,s._seek=l,s._start=f,s._stop=p,s._loop=!!(s._loop||n._sprite[e][2])};if(l>=p)n._ended(s);else{var h=s._node;if(n._webAudio){var g=function(){n._playLock=!1,m(),n._refreshBuffer(s);var e=s._muted||n._muted?0:s._volume;h.gain.setValueAtTime(e,r.ctx.currentTime),s._playStart=r.ctx.currentTime,h.bufferSource.start===void 0?s._loop?h.bufferSource.noteGrainOn(0,l,86400):h.bufferSource.noteGrainOn(0,l,u):s._loop?h.bufferSource.start(0,l,86400):h.bufferSource.start(0,l,u),d!==1/0&&(n._endTimers[s._id]=setTimeout(n._ended.bind(n,s),d)),t||setTimeout(function(){n._emit(`play`,s._id),n._loadQueue()},0)};r.state===`running`&&r.ctx.state!==`interrupted`?g():(n._playLock=!0,n.once(`resume`,g),n._clearTimer(s._id))}else{var _=function(){h.currentTime=l,h.muted=s._muted||n._muted||r._muted||h.muted,h.volume=s._volume*r.volume(),h.playbackRate=s._rate;try{var i=h.play();if(i&&typeof Promise<`u`&&(i instanceof Promise||typeof i.then==`function`)?(n._playLock=!0,m(),i.then(function(){n._playLock=!1,h._unlocked=!0,t?n._loadQueue():n._emit(`play`,s._id)}).catch(function(){n._playLock=!1,n._emit(`playerror`,s._id,`Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.`),s._ended=!0,s._paused=!0})):t||(n._playLock=!1,m(),n._emit(`play`,s._id)),h.playbackRate=s._rate,h.paused){n._emit(`playerror`,s._id,`Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.`);return}e!==`__default`||s._loop?n._endTimers[s._id]=setTimeout(n._ended.bind(n,s),d):(n._endTimers[s._id]=function(){n._ended(s),h.removeEventListener(`ended`,n._endTimers[s._id],!1)},h.addEventListener(`ended`,n._endTimers[s._id],!1))}catch(e){n._emit(`playerror`,s._id,e)}};h.src===`data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA`&&(h.src=n._src,h.load());var v=window&&window.ejecta||!h.readyState&&r._navigator.isCocoonJS;if(h.readyState>=3||v)_();else{n._playLock=!0,n._state=`loading`;var y=function(){n._state=`loaded`,_(),h.removeEventListener(r._canPlayEvent,y,!1)};h.addEventListener(r._canPlayEvent,y,!1),n._clearTimer(s._id)}}return s._id}},pause:function(e){var t=this;if(t._state!==`loaded`||t._playLock)return t._queue.push({event:`pause`,action:function(){t.pause(e)}}),t;for(var n=t._getSoundIds(e),r=0;r<n.length;r++){t._clearTimer(n[r]);var i=t._soundById(n[r]);if(i&&!i._paused&&(i._seek=t.seek(n[r]),i._rateSeek=0,i._paused=!0,t._stopFade(n[r]),i._node)){if(t._webAudio){if(!i._node.bufferSource)continue;i._node.bufferSource.stop===void 0?i._node.bufferSource.noteOff(0):i._node.bufferSource.stop(0),t._cleanBuffer(i._node)}else isNaN(i._node.duration)&&i._node.duration!==1/0||i._node.pause()}arguments[1]||t._emit(`pause`,i?i._id:null)}return t},stop:function(e,t){var n=this;if(n._state!==`loaded`||n._playLock)return n._queue.push({event:`stop`,action:function(){n.stop(e)}}),n;for(var r=n._getSoundIds(e),i=0;i<r.length;i++){n._clearTimer(r[i]);var a=n._soundById(r[i]);a&&(a._seek=a._start||0,a._rateSeek=0,a._paused=!0,a._ended=!0,n._stopFade(r[i]),a._node&&(n._webAudio?a._node.bufferSource&&(a._node.bufferSource.stop===void 0?a._node.bufferSource.noteOff(0):a._node.bufferSource.stop(0),n._cleanBuffer(a._node)):isNaN(a._node.duration)&&a._node.duration!==1/0||(a._node.currentTime=a._start||0,a._node.pause(),a._node.duration===1/0&&n._clearSound(a._node))),t||n._emit(`stop`,a._id))}return n},mute:function(e,t){var n=this;if(n._state!==`loaded`||n._playLock)return n._queue.push({event:`mute`,action:function(){n.mute(e,t)}}),n;if(t===void 0){if(typeof e==`boolean`)n._muted=e;else return n._muted}for(var i=n._getSoundIds(t),a=0;a<i.length;a++){var o=n._soundById(i[a]);o&&(o._muted=e,o._interval&&n._stopFade(o._id),n._webAudio&&o._node?o._node.gain.setValueAtTime(e?0:o._volume,r.ctx.currentTime):o._node&&(o._node.muted=r._muted?!0:e),n._emit(`mute`,o._id))}return n},volume:function(){var e=this,t=arguments,n,i;if(t.length===0)return e._volume;t.length===1||t.length===2&&t[1]===void 0?e._getSoundIds().indexOf(t[0])>=0?i=parseInt(t[0],10):n=parseFloat(t[0]):t.length>=2&&(n=parseFloat(t[0]),i=parseInt(t[1],10));var a;if(n!==void 0&&n>=0&&n<=1){if(e._state!==`loaded`||e._playLock)return e._queue.push({event:`volume`,action:function(){e.volume.apply(e,t)}}),e;i===void 0&&(e._volume=n),i=e._getSoundIds(i);for(var o=0;o<i.length;o++)a=e._soundById(i[o]),a&&(a._volume=n,t[2]||e._stopFade(i[o]),e._webAudio&&a._node&&!a._muted?a._node.gain.setValueAtTime(n,r.ctx.currentTime):a._node&&!a._muted&&(a._node.volume=n*r.volume()),e._emit(`volume`,a._id))}else return a=i?e._soundById(i):e._sounds[0],a?a._volume:0;return e},fade:function(e,t,n,i){var a=this;if(a._state!==`loaded`||a._playLock)return a._queue.push({event:`fade`,action:function(){a.fade(e,t,n,i)}}),a;e=Math.min(Math.max(0,parseFloat(e)),1),t=Math.min(Math.max(0,parseFloat(t)),1),n=parseFloat(n),a.volume(e,i);for(var o=a._getSoundIds(i),s=0;s<o.length;s++){var c=a._soundById(o[s]);if(c){if(i||a._stopFade(o[s]),a._webAudio&&!c._muted){var l=r.ctx.currentTime,u=l+n/1e3;c._volume=e,c._node.gain.setValueAtTime(e,l),c._node.gain.linearRampToValueAtTime(t,u)}a._startFadeInterval(c,e,t,n,o[s],i===void 0)}}return a},_startFadeInterval:function(e,t,n,r,i,a){var o=this,s=t,c=n-t,l=Math.abs(c/.01),u=Math.max(4,l>0?r/l:r),d=Date.now();e._fadeTo=n,e._interval=setInterval(function(){var i=(Date.now()-d)/r;d=Date.now(),s+=c*i,s=Math.round(s*100)/100,s=c<0?Math.max(n,s):Math.min(n,s),o._webAudio?e._volume=s:o.volume(s,e._id,!0),a&&(o._volume=s),(n<t&&s<=n||n>t&&s>=n)&&(clearInterval(e._interval),e._interval=null,e._fadeTo=null,o.volume(n,e._id),o._emit(`fade`,e._id))},u)},_stopFade:function(e){var t=this,n=t._soundById(e);return n&&n._interval&&(t._webAudio&&n._node.gain.cancelScheduledValues(r.ctx.currentTime),clearInterval(n._interval),n._interval=null,t.volume(n._fadeTo,e),n._fadeTo=null,t._emit(`fade`,e)),t},loop:function(){var e=this,t=arguments,n,r,i;if(t.length===0)return e._loop;if(t.length===1){if(typeof t[0]==`boolean`)n=t[0],e._loop=n;else return i=e._soundById(parseInt(t[0],10)),i?i._loop:!1}else t.length===2&&(n=t[0],r=parseInt(t[1],10));for(var a=e._getSoundIds(r),o=0;o<a.length;o++)i=e._soundById(a[o]),i&&(i._loop=n,e._webAudio&&i._node&&i._node.bufferSource&&(i._node.bufferSource.loop=n,n&&(i._node.bufferSource.loopStart=i._start||0,i._node.bufferSource.loopEnd=i._stop,e.playing(a[o])&&(e.pause(a[o],!0),e.play(a[o],!0)))));return e},rate:function(){var e=this,t=arguments,n,i;t.length===0?i=e._sounds[0]._id:t.length===1?e._getSoundIds().indexOf(t[0])>=0?i=parseInt(t[0],10):n=parseFloat(t[0]):t.length===2&&(n=parseFloat(t[0]),i=parseInt(t[1],10));var a;if(typeof n==`number`){if(e._state!==`loaded`||e._playLock)return e._queue.push({event:`rate`,action:function(){e.rate.apply(e,t)}}),e;i===void 0&&(e._rate=n),i=e._getSoundIds(i);for(var o=0;o<i.length;o++)if(a=e._soundById(i[o]),a){e.playing(i[o])&&(a._rateSeek=e.seek(i[o]),a._playStart=e._webAudio?r.ctx.currentTime:a._playStart),a._rate=n,e._webAudio&&a._node&&a._node.bufferSource?a._node.bufferSource.playbackRate.setValueAtTime(n,r.ctx.currentTime):a._node&&(a._node.playbackRate=n);var s=e.seek(i[o]),c=((e._sprite[a._sprite][0]+e._sprite[a._sprite][1])/1e3-s)*1e3/Math.abs(a._rate);(e._endTimers[i[o]]||!a._paused)&&(e._clearTimer(i[o]),e._endTimers[i[o]]=setTimeout(e._ended.bind(e,a),c)),e._emit(`rate`,a._id)}}else return a=e._soundById(i),a?a._rate:e._rate;return e},seek:function(){var e=this,t=arguments,n,i;if(t.length===0?e._sounds.length&&(i=e._sounds[0]._id):t.length===1?e._getSoundIds().indexOf(t[0])>=0?i=parseInt(t[0],10):e._sounds.length&&(i=e._sounds[0]._id,n=parseFloat(t[0])):t.length===2&&(n=parseFloat(t[0]),i=parseInt(t[1],10)),i===void 0)return 0;if(typeof n==`number`&&(e._state!==`loaded`||e._playLock))return e._queue.push({event:`seek`,action:function(){e.seek.apply(e,t)}}),e;var a=e._soundById(i);if(a){if(typeof n==`number`&&n>=0){var o=e.playing(i);o&&e.pause(i,!0),a._seek=n,a._ended=!1,e._clearTimer(i),!e._webAudio&&a._node&&!isNaN(a._node.duration)&&(a._node.currentTime=n);var s=function(){o&&e.play(i,!0),e._emit(`seek`,i)};if(o&&!e._webAudio){var c=function(){e._playLock?setTimeout(c,0):s()};setTimeout(c,0)}else s()}else if(e._webAudio){var l=e.playing(i)?r.ctx.currentTime-a._playStart:0,u=a._rateSeek?a._rateSeek-a._seek:0;return a._seek+(u+l*Math.abs(a._rate))}else return a._node.currentTime}return e},playing:function(e){var t=this;if(typeof e==`number`){var n=t._soundById(e);return n?!n._paused:!1}for(var r=0;r<t._sounds.length;r++)if(!t._sounds[r]._paused)return!0;return!1},duration:function(e){var t=this,n=t._duration,r=t._soundById(e);return r&&(n=t._sprite[r._sprite][1]/1e3),n},state:function(){return this._state},unload:function(){for(var e=this,t=e._sounds,n=0;n<t.length;n++)t[n]._paused||e.stop(t[n]._id),e._webAudio||(e._clearSound(t[n]._node),t[n]._node.removeEventListener(`error`,t[n]._errorFn,!1),t[n]._node.removeEventListener(r._canPlayEvent,t[n]._loadFn,!1),t[n]._node.removeEventListener(`ended`,t[n]._endFn,!1),r._releaseHtml5Audio(t[n]._node)),delete t[n]._node,e._clearTimer(t[n]._id);var i=r._howls.indexOf(e);i>=0&&r._howls.splice(i,1);var a=!0;for(n=0;n<r._howls.length;n++)if(r._howls[n]._src===e._src||e._src.indexOf(r._howls[n]._src)>=0){a=!1;break}return o&&a&&delete o[e._src],r.noAudio=!1,e._state=`unloaded`,e._sounds=[],e=null,null},on:function(e,t,n,r){var i=this,a=i[`_on`+e];return typeof t==`function`&&a.push(r?{id:n,fn:t,once:r}:{id:n,fn:t}),i},off:function(e,t,n){var r=this,i=r[`_on`+e],a=0;if(typeof t==`number`&&(n=t,t=null),t||n)for(a=0;a<i.length;a++){var o=n===i[a].id;if(t===i[a].fn&&o||!t&&o){i.splice(a,1);break}}else if(e)r[`_on`+e]=[];else{var s=Object.keys(r);for(a=0;a<s.length;a++)s[a].indexOf(`_on`)===0&&Array.isArray(r[s[a]])&&(r[s[a]]=[])}return r},once:function(e,t,n){var r=this;return r.on(e,t,n,1),r},_emit:function(e,t,n){for(var r=this,i=r[`_on`+e],a=i.length-1;a>=0;a--)i[a].id&&i[a].id!==t&&e!==`load`||(setTimeout(function(e){e.call(this,t,n)}.bind(r,i[a].fn),0),i[a].once&&r.off(e,i[a].fn,i[a].id));return r._loadQueue(e),r},_loadQueue:function(e){var t=this;if(t._queue.length>0){var n=t._queue[0];n.event===e&&(t._queue.shift(),t._loadQueue()),e||n.action()}return t},_ended:function(e){var t=this,n=e._sprite;if(!t._webAudio&&e._node&&!e._node.paused&&!e._node.ended&&e._node.currentTime<e._stop)return setTimeout(t._ended.bind(t,e),100),t;var i=!!(e._loop||t._sprite[n][2]);if(t._emit(`end`,e._id),!t._webAudio&&i&&t.stop(e._id,!0).play(e._id),t._webAudio&&i){t._emit(`play`,e._id),e._seek=e._start||0,e._rateSeek=0,e._playStart=r.ctx.currentTime;var a=(e._stop-e._start)*1e3/Math.abs(e._rate);t._endTimers[e._id]=setTimeout(t._ended.bind(t,e),a)}return t._webAudio&&!i&&(e._paused=!0,e._ended=!0,e._seek=e._start||0,e._rateSeek=0,t._clearTimer(e._id),t._cleanBuffer(e._node),r._autoSuspend()),!t._webAudio&&!i&&t.stop(e._id,!0),t},_clearTimer:function(e){var t=this;if(t._endTimers[e]){if(typeof t._endTimers[e]!=`function`)clearTimeout(t._endTimers[e]);else{var n=t._soundById(e);n&&n._node&&n._node.removeEventListener(`ended`,t._endTimers[e],!1)}delete t._endTimers[e]}return t},_soundById:function(e){for(var t=this,n=0;n<t._sounds.length;n++)if(e===t._sounds[n]._id)return t._sounds[n];return null},_inactiveSound:function(){var e=this;e._drain();for(var t=0;t<e._sounds.length;t++)if(e._sounds[t]._ended)return e._sounds[t].reset();return new a(e)},_drain:function(){var e=this,t=e._pool,n=0,r=0;if(!(e._sounds.length<t)){for(r=0;r<e._sounds.length;r++)e._sounds[r]._ended&&n++;for(r=e._sounds.length-1;r>=0;r--){if(n<=t)return;e._sounds[r]._ended&&(e._webAudio&&e._sounds[r]._node&&e._sounds[r]._node.disconnect(0),e._sounds.splice(r,1),n--)}}},_getSoundIds:function(e){var t=this;if(e===void 0){for(var n=[],r=0;r<t._sounds.length;r++)n.push(t._sounds[r]._id);return n}return[e]},_refreshBuffer:function(e){var t=this;return e._node.bufferSource=r.ctx.createBufferSource(),e._node.bufferSource.buffer=o[t._src],e._panner?e._node.bufferSource.connect(e._panner):e._node.bufferSource.connect(e._node),e._node.bufferSource.loop=e._loop,e._loop&&(e._node.bufferSource.loopStart=e._start||0,e._node.bufferSource.loopEnd=e._stop||0),e._node.bufferSource.playbackRate.setValueAtTime(e._rate,r.ctx.currentTime),t},_cleanBuffer:function(e){var t=this,n=r._navigator&&r._navigator.vendor.indexOf(`Apple`)>=0;if(!e.bufferSource)return t;if(r._scratchBuffer&&e.bufferSource&&(e.bufferSource.onended=null,e.bufferSource.disconnect(0),n))try{e.bufferSource.buffer=r._scratchBuffer}catch{}return e.bufferSource=null,t},_clearSound:function(e){/MSIE |Trident\//.test(r._navigator&&r._navigator.userAgent)||(e.src=`data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA`)}};var a=function(e){this._parent=e,this.init()};a.prototype={init:function(){var e=this,t=e._parent;return e._muted=t._muted,e._loop=t._loop,e._volume=t._volume,e._rate=t._rate,e._seek=0,e._paused=!0,e._ended=!0,e._sprite=`__default`,e._id=++r._counter,t._sounds.push(e),e.create(),e},create:function(){var e=this,t=e._parent,n=r._muted||e._muted||e._parent._muted?0:e._volume;return t._webAudio?(e._node=r.ctx.createGain===void 0?r.ctx.createGainNode():r.ctx.createGain(),e._node.gain.setValueAtTime(n,r.ctx.currentTime),e._node.paused=!0,e._node.connect(r.masterGain)):r.noAudio||(e._node=r._obtainHtml5Audio(),e._errorFn=e._errorListener.bind(e),e._node.addEventListener(`error`,e._errorFn,!1),e._loadFn=e._loadListener.bind(e),e._node.addEventListener(r._canPlayEvent,e._loadFn,!1),e._endFn=e._endListener.bind(e),e._node.addEventListener(`ended`,e._endFn,!1),e._node.src=t._src,e._node.preload=t._preload===!0?`auto`:t._preload,e._node.volume=n*r.volume(),e._node.load()),e},reset:function(){var e=this,t=e._parent;return e._muted=t._muted,e._loop=t._loop,e._volume=t._volume,e._rate=t._rate,e._seek=0,e._rateSeek=0,e._paused=!0,e._ended=!0,e._sprite=`__default`,e._id=++r._counter,e},_errorListener:function(){var e=this;e._parent._emit(`loaderror`,e._id,e._node.error?e._node.error.code:0),e._node.removeEventListener(`error`,e._errorFn,!1)},_loadListener:function(){var e=this,t=e._parent;t._duration=Math.ceil(e._node.duration*10)/10,Object.keys(t._sprite).length===0&&(t._sprite={__default:[0,t._duration*1e3]}),t._state!==`loaded`&&(t._state=`loaded`,t._emit(`load`),t._loadQueue()),e._node.removeEventListener(r._canPlayEvent,e._loadFn,!1)},_endListener:function(){var e=this,t=e._parent;t._duration===1/0&&(t._duration=Math.ceil(e._node.duration*10)/10,t._sprite.__default[1]===1/0&&(t._sprite.__default[1]=t._duration*1e3),t._ended(e)),e._node.removeEventListener(`ended`,e._endFn,!1)}};var o={},s=function(e){var t=e._src;if(o[t])e._duration=o[t].duration,u(e);else if(/^data:[^;]+;base64,/.test(t)){for(var n=atob(t.split(`,`)[1]),r=new Uint8Array(n.length),i=0;i<n.length;++i)r[i]=n.charCodeAt(i);l(r.buffer,e)}else{var a=new XMLHttpRequest;a.open(e._xhr.method,t,!0),a.withCredentials=e._xhr.withCredentials,a.responseType=`arraybuffer`,e._xhr.headers&&Object.keys(e._xhr.headers).forEach(function(t){a.setRequestHeader(t,e._xhr.headers[t])}),a.onload=function(){var t=(a.status+``)[0];t!==`0`&&t!==`2`&&t!==`3`?e._emit(`loaderror`,null,`Failed loading audio file with status: `+a.status+`.`):l(a.response,e)},a.onerror=function(){e._webAudio&&(e._html5=!0,e._webAudio=!1,e._sounds=[],delete o[t],e.load())},c(a)}},c=function(e){try{e.send()}catch{e.onerror()}},l=function(e,t){var n=function(){t._emit(`loaderror`,null,`Decoding audio data failed.`)},i=function(e){e&&t._sounds.length>0?(o[t._src]=e,u(t,e)):n()};typeof Promise<`u`&&r.ctx.decodeAudioData.length===1?r.ctx.decodeAudioData(e).then(i).catch(n):r.ctx.decodeAudioData(e,i,n)},u=function(e,t){t&&!e._duration&&(e._duration=t.duration),Object.keys(e._sprite).length===0&&(e._sprite={__default:[0,e._duration*1e3]}),e._state!==`loaded`&&(e._state=`loaded`,e._emit(`load`),e._loadQueue())},d=function(){if(r.usingWebAudio){try{typeof AudioContext<`u`?r.ctx=new AudioContext:typeof webkitAudioContext<`u`?r.ctx=new webkitAudioContext:r.usingWebAudio=!1}catch{r.usingWebAudio=!1}r.ctx||(r.usingWebAudio=!1);var e=/iP(hone|od|ad)/.test(r._navigator&&r._navigator.platform),t=r._navigator&&r._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),n=t?parseInt(t[1],10):null;if(e&&n&&n<9){var i=/safari/.test(r._navigator&&r._navigator.userAgent.toLowerCase());r._navigator&&!i&&(r.usingWebAudio=!1)}r.usingWebAudio&&(r.masterGain=r.ctx.createGain===void 0?r.ctx.createGainNode():r.ctx.createGain(),r.masterGain.gain.setValueAtTime(r._muted?0:r._volume,r.ctx.currentTime),r.masterGain.connect(r.ctx.destination)),r._setup()}};typeof t==`function`&&t.amd&&t([],function(){return{Howler:r,Howl:i}}),e!==void 0&&(e.Howler=r,e.Howl=i),typeof global<`u`?(global.HowlerGlobal=n,global.Howler=r,global.Howl=i,global.Sound=a):typeof window<`u`&&(window.HowlerGlobal=n,window.Howler=r,window.Howl=i,window.Sound=a)})(),(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(e){var t=this;if(!t.ctx||!t.ctx.listener)return t;for(var n=t._howls.length-1;n>=0;n--)t._howls[n].stereo(e);return t},HowlerGlobal.prototype.pos=function(e,t,n){var r=this;if(!r.ctx||!r.ctx.listener)return r;if(t=typeof t==`number`?t:r._pos[1],n=typeof n==`number`?n:r._pos[2],typeof e==`number`)r._pos=[e,t,n],r.ctx.listener.positionX===void 0?r.ctx.listener.setPosition(r._pos[0],r._pos[1],r._pos[2]):(r.ctx.listener.positionX.setTargetAtTime(r._pos[0],Howler.ctx.currentTime,.1),r.ctx.listener.positionY.setTargetAtTime(r._pos[1],Howler.ctx.currentTime,.1),r.ctx.listener.positionZ.setTargetAtTime(r._pos[2],Howler.ctx.currentTime,.1));else return r._pos;return r},HowlerGlobal.prototype.orientation=function(e,t,n,r,i,a){var o=this;if(!o.ctx||!o.ctx.listener)return o;var s=o._orientation;if(t=typeof t==`number`?t:s[1],n=typeof n==`number`?n:s[2],r=typeof r==`number`?r:s[3],i=typeof i==`number`?i:s[4],a=typeof a==`number`?a:s[5],typeof e==`number`)o._orientation=[e,t,n,r,i,a],o.ctx.listener.forwardX===void 0?o.ctx.listener.setOrientation(e,t,n,r,i,a):(o.ctx.listener.forwardX.setTargetAtTime(e,Howler.ctx.currentTime,.1),o.ctx.listener.forwardY.setTargetAtTime(t,Howler.ctx.currentTime,.1),o.ctx.listener.forwardZ.setTargetAtTime(n,Howler.ctx.currentTime,.1),o.ctx.listener.upX.setTargetAtTime(r,Howler.ctx.currentTime,.1),o.ctx.listener.upY.setTargetAtTime(i,Howler.ctx.currentTime,.1),o.ctx.listener.upZ.setTargetAtTime(a,Howler.ctx.currentTime,.1));else return s;return o},Howl.prototype.init=(function(e){return function(t){var n=this;return n._orientation=t.orientation||[1,0,0],n._stereo=t.stereo||null,n._pos=t.pos||null,n._pannerAttr={coneInnerAngle:t.coneInnerAngle===void 0?360:t.coneInnerAngle,coneOuterAngle:t.coneOuterAngle===void 0?360:t.coneOuterAngle,coneOuterGain:t.coneOuterGain===void 0?0:t.coneOuterGain,distanceModel:t.distanceModel===void 0?`inverse`:t.distanceModel,maxDistance:t.maxDistance===void 0?1e4:t.maxDistance,panningModel:t.panningModel===void 0?`HRTF`:t.panningModel,refDistance:t.refDistance===void 0?1:t.refDistance,rolloffFactor:t.rolloffFactor===void 0?1:t.rolloffFactor},n._onstereo=t.onstereo?[{fn:t.onstereo}]:[],n._onpos=t.onpos?[{fn:t.onpos}]:[],n._onorientation=t.onorientation?[{fn:t.onorientation}]:[],e.call(this,t)}})(Howl.prototype.init),Howl.prototype.stereo=function(t,n){var r=this;if(!r._webAudio)return r;if(r._state!==`loaded`)return r._queue.push({event:`stereo`,action:function(){r.stereo(t,n)}}),r;var i=Howler.ctx.createStereoPanner===void 0?`spatial`:`stereo`;if(n===void 0){if(typeof t==`number`)r._stereo=t,r._pos=[t,0,0];else return r._stereo}for(var a=r._getSoundIds(n),o=0;o<a.length;o++){var s=r._soundById(a[o]);if(s){if(typeof t==`number`)s._stereo=t,s._pos=[t,0,0],s._node&&(s._pannerAttr.panningModel=`equalpower`,s._panner&&s._panner.pan||e(s,i),i===`spatial`?s._panner.positionX===void 0?s._panner.setPosition(t,0,0):(s._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),s._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),s._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):s._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),r._emit(`stereo`,s._id);else return s._stereo}}return r},Howl.prototype.pos=function(t,n,r,i){var a=this;if(!a._webAudio)return a;if(a._state!==`loaded`)return a._queue.push({event:`pos`,action:function(){a.pos(t,n,r,i)}}),a;if(n=typeof n==`number`?n:0,r=typeof r==`number`?r:-.5,i===void 0){if(typeof t==`number`)a._pos=[t,n,r];else return a._pos}for(var o=a._getSoundIds(i),s=0;s<o.length;s++){var c=a._soundById(o[s]);if(c){if(typeof t==`number`)c._pos=[t,n,r],c._node&&((!c._panner||c._panner.pan)&&e(c,`spatial`),c._panner.positionX===void 0?c._panner.setPosition(t,n,r):(c._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),c._panner.positionY.setValueAtTime(n,Howler.ctx.currentTime),c._panner.positionZ.setValueAtTime(r,Howler.ctx.currentTime))),a._emit(`pos`,c._id);else return c._pos}}return a},Howl.prototype.orientation=function(t,n,r,i){var a=this;if(!a._webAudio)return a;if(a._state!==`loaded`)return a._queue.push({event:`orientation`,action:function(){a.orientation(t,n,r,i)}}),a;if(n=typeof n==`number`?n:a._orientation[1],r=typeof r==`number`?r:a._orientation[2],i===void 0){if(typeof t==`number`)a._orientation=[t,n,r];else return a._orientation}for(var o=a._getSoundIds(i),s=0;s<o.length;s++){var c=a._soundById(o[s]);if(c){if(typeof t==`number`)c._orientation=[t,n,r],c._node&&(c._panner||(c._pos||=a._pos||[0,0,-.5],e(c,`spatial`)),c._panner.orientationX===void 0?c._panner.setOrientation(t,n,r):(c._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),c._panner.orientationY.setValueAtTime(n,Howler.ctx.currentTime),c._panner.orientationZ.setValueAtTime(r,Howler.ctx.currentTime))),a._emit(`orientation`,c._id);else return c._orientation}}return a},Howl.prototype.pannerAttr=function(){var t=this,n=arguments,r,i,a;if(!t._webAudio)return t;if(n.length===0)return t._pannerAttr;if(n.length===1){if(typeof n[0]==`object`)r=n[0],i===void 0&&(r.pannerAttr||(r.pannerAttr={coneInnerAngle:r.coneInnerAngle,coneOuterAngle:r.coneOuterAngle,coneOuterGain:r.coneOuterGain,distanceModel:r.distanceModel,maxDistance:r.maxDistance,refDistance:r.refDistance,rolloffFactor:r.rolloffFactor,panningModel:r.panningModel}),t._pannerAttr={coneInnerAngle:r.pannerAttr.coneInnerAngle===void 0?t._coneInnerAngle:r.pannerAttr.coneInnerAngle,coneOuterAngle:r.pannerAttr.coneOuterAngle===void 0?t._coneOuterAngle:r.pannerAttr.coneOuterAngle,coneOuterGain:r.pannerAttr.coneOuterGain===void 0?t._coneOuterGain:r.pannerAttr.coneOuterGain,distanceModel:r.pannerAttr.distanceModel===void 0?t._distanceModel:r.pannerAttr.distanceModel,maxDistance:r.pannerAttr.maxDistance===void 0?t._maxDistance:r.pannerAttr.maxDistance,refDistance:r.pannerAttr.refDistance===void 0?t._refDistance:r.pannerAttr.refDistance,rolloffFactor:r.pannerAttr.rolloffFactor===void 0?t._rolloffFactor:r.pannerAttr.rolloffFactor,panningModel:r.pannerAttr.panningModel===void 0?t._panningModel:r.pannerAttr.panningModel});else return a=t._soundById(parseInt(n[0],10)),a?a._pannerAttr:t._pannerAttr}else n.length===2&&(r=n[0],i=parseInt(n[1],10));for(var o=t._getSoundIds(i),s=0;s<o.length;s++)if(a=t._soundById(o[s]),a){var c=a._pannerAttr;c={coneInnerAngle:r.coneInnerAngle===void 0?c.coneInnerAngle:r.coneInnerAngle,coneOuterAngle:r.coneOuterAngle===void 0?c.coneOuterAngle:r.coneOuterAngle,coneOuterGain:r.coneOuterGain===void 0?c.coneOuterGain:r.coneOuterGain,distanceModel:r.distanceModel===void 0?c.distanceModel:r.distanceModel,maxDistance:r.maxDistance===void 0?c.maxDistance:r.maxDistance,refDistance:r.refDistance===void 0?c.refDistance:r.refDistance,rolloffFactor:r.rolloffFactor===void 0?c.rolloffFactor:r.rolloffFactor,panningModel:r.panningModel===void 0?c.panningModel:r.panningModel};var l=a._panner;l||=(a._pos||(a._pos=t._pos||[0,0,-.5]),e(a,`spatial`),a._panner),l.coneInnerAngle=c.coneInnerAngle,l.coneOuterAngle=c.coneOuterAngle,l.coneOuterGain=c.coneOuterGain,l.distanceModel=c.distanceModel,l.maxDistance=c.maxDistance,l.refDistance=c.refDistance,l.rolloffFactor=c.rolloffFactor,l.panningModel=c.panningModel}return t},Sound.prototype.init=(function(e){return function(){var t=this,n=t._parent;t._orientation=n._orientation,t._stereo=n._stereo,t._pos=n._pos,t._pannerAttr=n._pannerAttr,e.call(this),t._stereo?n.stereo(t._stereo):t._pos&&n.pos(t._pos[0],t._pos[1],t._pos[2],t._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(e){return function(){var t=this,n=t._parent;return t._orientation=n._orientation,t._stereo=n._stereo,t._pos=n._pos,t._pannerAttr=n._pannerAttr,t._stereo?n.stereo(t._stereo):t._pos?n.pos(t._pos[0],t._pos[1],t._pos[2],t._id):t._panner&&(t._panner.disconnect(0),t._panner=void 0,n._refreshBuffer(t)),e.call(this)}})(Sound.prototype.reset);var e=function(e,t){t||=`spatial`,t===`spatial`?(e._panner=Howler.ctx.createPanner(),e._panner.coneInnerAngle=e._pannerAttr.coneInnerAngle,e._panner.coneOuterAngle=e._pannerAttr.coneOuterAngle,e._panner.coneOuterGain=e._pannerAttr.coneOuterGain,e._panner.distanceModel=e._pannerAttr.distanceModel,e._panner.maxDistance=e._pannerAttr.maxDistance,e._panner.refDistance=e._pannerAttr.refDistance,e._panner.rolloffFactor=e._pannerAttr.rolloffFactor,e._panner.panningModel=e._pannerAttr.panningModel,e._panner.positionX===void 0?e._panner.setPosition(e._pos[0],e._pos[1],e._pos[2]):(e._panner.positionX.setValueAtTime(e._pos[0],Howler.ctx.currentTime),e._panner.positionY.setValueAtTime(e._pos[1],Howler.ctx.currentTime),e._panner.positionZ.setValueAtTime(e._pos[2],Howler.ctx.currentTime)),e._panner.orientationX===void 0?e._panner.setOrientation(e._orientation[0],e._orientation[1],e._orientation[2]):(e._panner.orientationX.setValueAtTime(e._orientation[0],Howler.ctx.currentTime),e._panner.orientationY.setValueAtTime(e._orientation[1],Howler.ctx.currentTime),e._panner.orientationZ.setValueAtTime(e._orientation[2],Howler.ctx.currentTime))):(e._panner=Howler.ctx.createStereoPanner(),e._panner.pan.setValueAtTime(e._stereo,Howler.ctx.currentTime)),e._panner.connect(e._node),e._paused||e._parent.pause(e._id,!0).play(e._id,!0)}})()}))(),fv=44100;function pv(e){let t=new Uint8Array(44+e.length*2),n=new DataView(t.buffer),r=(e,n)=>[...n].forEach((n,r)=>t[e+r]=n.charCodeAt(0));r(0,`RIFF`),n.setUint32(4,36+e.length*2,!0),r(8,`WAVEfmt `),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,fv,!0),n.setUint32(28,fv*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),r(36,`data`),n.setUint32(40,e.length*2,!0),e.forEach((e,t)=>n.setInt16(44+t*2,Math.max(-1,Math.min(1,e))*32767,!0));let i=``;for(let e=0;e<t.length;e+=32768)i+=String.fromCharCode(...t.subarray(e,e+32768));return`data:audio/wav;base64,${btoa(i)}`}var mv=()=>Float32Array.from({length:Math.round(.05*fv)},(e,t)=>{let n=t/fv;return Math.sin(n*Math.PI*2*1900)*Math.exp(-n*120)*.45+(Math.random()*2-1)*Math.exp(-n*700)*.4}),hv=e=>Float32Array.from({length:Math.round(.22*fv)},(t,n)=>{let r=n/fv,i=r*e%1,a=4*Math.abs(i-.5)-1,o=Math.min(1,r*400);return(a*.5+Math.sin(r*Math.PI*2*e*2)*.18)*Math.exp(-r*16)*o*.6}),gv=()=>Float32Array.from({length:Math.round(.12*fv)},(e,t)=>{let n=t/fv;return Math.sin(Math.PI*2*(330*n+1800*n*n))*Math.exp(-n*28)*.55}),_v=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];function vv(){let e=[[`click`,mv()],..._v.map((e,t)=>[`n${t}`,hv(e)]),[`pop`,gv()]],t=Math.round(.02*fv),n={},r=0,i=e.flatMap(([e,i])=>(n[e]=[Math.round(r/fv*1e3),Math.round(i.length/fv*1e3)],r+=i.length+t,[...i,...new Float32Array(t)]));return new dv.Howl({src:[pv(Float32Array.from(i))],format:[`wav`],sprite:n})}var yv=vv(),bv=!0;dv.Howler.autoSuspend=!1;var xv=()=>bv&&dv.Howler.ctx?.state===`running`,Sv={x:0,y:0,time:0,travelled:0},Cv={toggle(e=!bv){return bv=e,e&&dv.Howler.ctx?.resume(),bv},click(){xv()&&yv.play(`click`)},move(e,t){if(!xv())return;let n=performance.now();Sv.travelled+=Math.hypot(e-Sv.x,t-Sv.y);let r=n-Sv.time;if(Object.assign(Sv,{x:e,y:t}),Sv.travelled<70||r<60)return;let i=Math.min(1,Sv.travelled/r/2.5);Sv.time=n,Sv.travelled=0;let a=yv.play(`n${Math.min(_v.length-1,Math.floor(e/innerWidth*_v.length))}`);yv.volume(.06+i*.2,a),yv.rate(1.03-t/innerHeight*.06,a)},pop(){if(!xv())return;let e=yv.play(`pop`);yv.volume(.22,e)}},wv=`.button, .contact-form [type="submit"], .all, .more a, .case__head a, [data-quip], .quip__close`;function Tv(){let e=document.querySelector(`[data-theme]`);if(!e)return;let t=lv.dark?X.themeLight:X.themeDark;e.setAttribute(`aria-label`,t),e.setAttribute(`title`,t),e.setAttribute(`aria-pressed`,String(lv.dark))}function Ev({name:e,slug:t}){let n=e=>document.querySelector(e),r=(e,t)=>n(e).textContent=t;document.documentElement.lang=ea(),n(`.loader`)?.setAttribute(`aria-label`,X.loading),n(`.mark`).setAttribute(`href`,W1(`home`)),n(`.mark`).setAttribute(`aria-label`,X.homeLabel),r(`.back`,X.back),Tv(),n(`.back`).setAttribute(`href`,W1(e===`project`?`projects`:`home`)),r(`[data-menu]`,document.body.classList.contains(`menu-open`)?X.close:X.menu),n(`.menu`).setAttribute(`aria-label`,X.menuLabel),document.querySelectorAll(`.menu [data-page]`).forEach(e=>{e.textContent=X.nav[e.dataset.page],e.setAttribute(`href`,W1(e.dataset.page))}),r(`.menu [data-cookie-settings]`,X.cookiePrefs),r(`.all [data-text]`,X.allProjects),n(`.all`).setAttribute(`href`,W1(`projects`)),r(`[data-sound]`,n(`[data-sound]`).getAttribute(`aria-pressed`)===`true`?X.soundOn:X.soundOff),n(`.lang`).setAttribute(`aria-label`,X.languageLabel),document.querySelectorAll(`.lang a`).forEach(n=>{let r=n.getAttribute(`hreflang`);n.setAttribute(`href`,W1(e===`notfound`?`home`:e,{slug:t,lang:r})),r===ea()?n.setAttribute(`aria-current`,`true`):n.removeAttribute(`aria-current`)})}function Dv(e){let t=document.querySelector(`.menu`),n=document.querySelector(`[data-menu]`),r=document.querySelector(`[data-sound]`),i=document.querySelector(`.cursor`),a=r=>{document.body.classList.toggle(`menu-open`,r),t.inert=!r,n.textContent=r?X.close:X.menu,n.setAttribute(`aria-expanded`,r),e.lenis[r?`stop`:`start`](),r&&Y.fromTo(t.querySelectorAll(`a`),{opacity:0,y:28,filter:`blur(8px)`},{opacity:1,y:0,filter:`blur(0px)`,stagger:.07,duration:.8,ease:`power3.out`,delay:.15})};n.addEventListener(`click`,()=>a(!document.body.classList.contains(`menu-open`))),t.addEventListener(`click`,e=>e.target.closest(`a, [data-cookie-settings]`)&&a(!1)),document.querySelector(`.topbar`).addEventListener(`click`,e=>e.target.closest(`a`)&&a(!1)),addEventListener(`keydown`,e=>e.key===`Escape`&&a(!1)),addEventListener(`popstate`,()=>a(!1)),t.inert=!0,document.querySelector(`[data-theme]`)?.addEventListener(`click`,()=>{lv.toggle(),Tv()}),Tv(),r.addEventListener(`click`,()=>{let e=Cv.toggle();r.textContent=e?X.soundOn:X.soundOff,r.setAttribute(`aria-pressed`,e)}),document.addEventListener(`click`,e=>e.target.closest(wv)&&Cv.click()),addEventListener(`pointermove`,e=>e.pointerType===`mouse`&&Cv.move(e.clientX,e.clientY),{passive:!0}),document.addEventListener(`pointerover`,e=>{let t=e.pointerType===`mouse`&&e.target.closest?.(`.card, .entry, [data-pixels]`);t&&!t.contains(e.relatedTarget)&&Cv.pop()}),document.addEventListener(`click`,t=>{let n=t.target.closest(`[data-more]`);if(!n)return;let r=n.getAttribute(`aria-expanded`)!==`true`,i=n.getBoundingClientRect().top;document.getElementById(n.getAttribute(`aria-controls`)).querySelectorAll(`[data-older]`).forEach(e=>e.hidden=!r),n.setAttribute(`aria-expanded`,r),n.textContent=r?n.dataset.less:n.dataset.more,r||(e.lenis.resize(),e.lenis.scrollTo(scrollY+n.getBoundingClientRect().top-i,{immediate:!0,force:!0})),e.reflow()});let o=Y.quickTo(i,`x`,{duration:.35,ease:`power3`}),s=Y.quickTo(i,`y`,{duration:.35,ease:`power3`});addEventListener(`pointermove`,e=>{o(e.clientX),s(e.clientY)}),document.addEventListener(`pointerover`,e=>{let t=e.target.closest(`a, button`);i.classList.toggle(`is-over`,!!t);let n=!!t?.classList.contains(`card`);i.classList.toggle(`is-card`,n),i.dataset.label=n?X.open:``})}var Ov,kv,Av=typeof Symbol==`function`?Symbol():`_split`,jv,Mv=()=>jv||Zv.register(window.gsap),Nv=typeof Intl<`u`&&`Segmenter`in Intl?new Intl.Segmenter:0,Pv=e=>e?typeof e==`string`?Pv(document.querySelectorAll(e)):`length`in e?Array.from(e).reduce((e,t)=>(typeof t==`string`?e.push(...Pv(t)):e.push(t),e),[]):[e]:[],Fv=e=>Pv(e).filter(e=>e&&e.nodeType===1),Iv=[],Lv=function(){},Rv={add:e=>e()},zv=/\s+/g,Bv=RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`,`gu`),Vv={left:0,top:0,width:0,height:0},Hv=(e,t)=>{for(;++t<e.length&&e[t]===Vv;);return e[t]||Vv},Uv=({element:e,html:t,ariaL:n,ariaH:r})=>{e.innerHTML=t,n?e.setAttribute(`aria-label`,n):e.removeAttribute(`aria-label`),r?e.setAttribute(`aria-hidden`,r):e.removeAttribute(`aria-hidden`)},Wv=(e,t)=>{if(t){let n=new Set(e.join(``).match(t)||Iv),r=e.length,i,a,o,s;if(n.size)for(;--r>-1;){a=e[r];for(o of n)if(o.startsWith(a)&&o.length>a.length){for(i=0,s=a;o.startsWith(s+=e[r+ ++i])&&s.length<o.length;);if(i&&s.length===o.length){e[r]=o,e.splice(r+1,i);break}}}}return e},Gv=e=>window.getComputedStyle(e).display===`inline`&&(e.style.display=`inline-block`),Kv=(e,t,n)=>t.insertBefore(typeof e==`string`?document.createTextNode(e):e,n),qv=(e,t,n)=>{let r=t[e+`sClass`]||``,{tag:i=`div`,aria:a=`auto`,propIndex:o=!1}=t,s=e===`line`?`block`:`inline-block`,c=r.indexOf(`++`)>-1,l=t=>{let l=document.createElement(i),u=n.length+1;return r&&(l.className=r+(c?` `+r+u:``)),o&&l.style.setProperty(`--`+e,u+``),a!==`none`&&l.setAttribute(`aria-hidden`,`true`),i!==`span`&&(l.style.position=`relative`,l.style.display=s),l.textContent=t,n.push(l),l};return c&&(r=r.replace(`++`,``)),l.collection=n,l},Jv=(e,t,n,r)=>{let i=qv(`line`,n,r),a=window.getComputedStyle(e).textAlign||`left`;return(n,r)=>{let o=i(``);for(o.style.textAlign=a,e.insertBefore(o,t[n]);n<r;n++)o.appendChild(t[n]);o.normalize()}},Yv=(e,t,n,r,i,a,o,s,c,l)=>{var u;let d=Array.from(e.childNodes),f=0,{wordDelimiter:p,reduceWhiteSpace:m=!0,prepareText:h}=t,g=e.getBoundingClientRect(),_=g,v=!m&&window.getComputedStyle(e).whiteSpace.substring(0,3)===`pre`,y=a&&l&&window.getComputedStyle(e).direction===`rtl`,b=0,x=n.collection,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee;for(typeof p==`object`?(w=p.delimiter||p,C=p.replaceWith||``):C=p===``?``:p||` `,S=C!==` `;f<d.length;f++)if(T=d[f],T.nodeType===3){for(I=T.textContent||``,m?I=I.replace(zv,` `):v&&(I=I.replace(/\n/g,C+`
`)),h&&(I=h(I,e)),T.textContent=I,E=C||w?I.split(w||C):I.match(s)||Iv,R=E[E.length-1],k=S?R.slice(-1)===` `:!R,R||E.pop(),_=g,O=S?E[0].charAt(0)===` `:!E[0],O&&Kv(` `,e,T),E[0]||E.shift(),Wv(E,c),a&&l||(T.textContent=``),A=1;A<=E.length;A++)if(L=E[A-1],!m&&v&&L.charAt(0)===`
`&&((u=T.previousSibling)==null||u.remove(),Kv(document.createElement(`br`),e,T),L=L.slice(1)),!m&&L===``)Kv(C,e,T);else if(L===` `)e.insertBefore(document.createTextNode(` `),T);else{if(S&&L.charAt(0)===` `&&Kv(` `,e,T),b&&A===1&&!O&&x.indexOf(b.parentNode)>-1?(D=x[x.length-1],D.appendChild(document.createTextNode(r?``:L))):(D=n(r?``:L),Kv(D,e,T),b&&A===1&&!O&&D.insertBefore(b,D.firstChild)),r){if(M=Nv?Wv([...Nv.segment(L)].map(e=>e.segment),c):L.match(s)||Iv,c){let e=L.match(c);e&&e.some(e=>M.indexOf(e)<0)&&(M=L.match(s)||Iv)}for(ee=0;ee<M.length;ee++)D.appendChild(M[ee]===` `?document.createTextNode(` `):r(M[ee]))}if(a&&l){if(I=T.textContent=I.substring(L.length+1,I.length),j=D.getBoundingClientRect(),j.top>_.top&&(y?j.left>=_.left:j.left<=_.left)){for(N=e.cloneNode(),P=e.childNodes[0];P&&P!==D;)F=P,P=P.nextSibling,N.appendChild(F);e.parentNode.insertBefore(N,e),i&&Gv(N)}_=j}(A<E.length||k)&&Kv(A>=E.length?` `:S&&L.slice(-1)===` `?` `+C:C,e,T)}e.removeChild(T),b=0}else T.nodeType===1&&(o&&o.indexOf(T)>-1?(x.indexOf(T.previousSibling)>-1&&x[x.length-1].appendChild(T),b=T):(Yv(T,t,n,r,i,a,o,s,c,!0),b=0),i&&Gv(T))},Xv=class e{constructor(e,t){this.isSplit=!1,Mv(),this.elements=Fv(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(e=>{var n;t.overwrite!==!1&&((n=e[Av])==null||n._data.orig.filter(({element:t})=>t===e).forEach(Uv)),e[Av]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],r=()=>{let e=n.length,t;for(;e--;){t=n[e];let r=t.element.offsetWidth;if(r!==t.width){t.width=r,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<`u`&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(r,200)})},Lv(this),this.split(t)}split(e){return(this._ctx||Rv).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t=`chars,words,lines`,aria:n=`auto`,deepSlice:r=!0,smartWrap:i,onSplit:a,autoSplit:o=!1,specialChars:s,mask:c}=this.vars,l=t.indexOf(`lines`)>-1,u=t.indexOf(`chars`)>-1,d=t.indexOf(`words`)>-1,f=u&&!d&&!l,p=s&&(`push`in s?RegExp(`(?:`+s.join(`|`)+`)`,`gu`):s),m=p?RegExp(p.source+`|`+Bv.source,`gu`):Bv,h=!!e.ignore&&Fv(e.ignore),{orig:g,animTime:_,obs:v}=this._data,y;(u||d||l)&&(this.elements.forEach((t,a)=>{g[a]={element:t,html:t.innerHTML,ariaL:t.getAttribute(`aria-label`),ariaH:t.getAttribute(`aria-hidden`)},n===`auto`?t.setAttribute(`aria-label`,(t.textContent||``).trim()):n===`hidden`&&t.setAttribute(`aria-hidden`,`true`);let o=[],s=[],c=[],_=u?qv(`char`,e,o):null,v=qv(`word`,e,s),y,b,x,S;if(Yv(t,e,v,_,f,r&&(l||f),h,m,p,!1),l){let n=Pv(t.childNodes),r=Jv(t,n,e,c),i,a=[],o=0,s=window.getComputedStyle(t).direction===`rtl`,l=n.map(e=>e.nodeType===1?e.getBoundingClientRect():Vv),u=Vv,d;for(y=0;y<n.length;y++)i=n[y],i.nodeType===1&&(i.nodeName===`BR`?(y&&n[y-1].nodeName===`BR`||(a.push(i),r(o,y+1)),o=y+1,u=Hv(l,y)):(d=l[y],y&&d.top>u.top&&(s?d.left+d.width>u.left+1:d.left<u.left+u.width-1)&&(r(o,y),o=y),u=d));o<y&&r(o,y),a.forEach(e=>e.parentNode?.removeChild(e))}if(!d){for(y=0;y<s.length;y++)if(b=s[y],u||!b.nextSibling||b.nextSibling.nodeType!==3){if(i&&!l){for(x=document.createElement(`span`),x.style.whiteSpace=`nowrap`;b.firstChild;)x.appendChild(b.firstChild);b.replaceWith(x)}else b.replaceWith(...b.childNodes)}else S=b.nextSibling,S&&S.nodeType===3&&(S.textContent=(b.textContent||``)+(S.textContent||``),b.remove());s.length=0,t.normalize()}this.lines.push(...c),this.words.push(...s),this.chars.push(...o)}),c&&this[c]&&this.masks.push(...this[c].map(e=>{let t=e.cloneNode();return e.replaceWith(t),t.appendChild(e),e.className&&(t.className=e.className.trim().split(` `).map(e=>e+`-mask`).join(` `)),t.style.overflow=`clip`,t.style.verticalAlign=`top`,t}))),this.isSplit=!0,kv&&l&&o&&kv.addEventListener(`loadingdone`,this._split),(y=a&&a(this))&&y.totalTime&&(this._data.anim=_?y.totalTime(_):y),l&&o&&this.elements.forEach((e,t)=>{g[t].width=e.offsetWidth,v&&v.observe(e)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),kv?.removeEventListener(`loadingdone`,this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:r}=this._data;this.kill(),n.forEach(Uv),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,r&&(this._data.animTime=r.totalTime(),r.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(t,n){return new e(t,n)}static register(e){Ov=Ov||e||window.gsap,Ov&&(Pv=Ov.utils.toArray,Lv=Ov.core.context||Lv),!jv&&window.innerWidth>0&&(kv=document.fonts,jv=!0)}};Xv.version=`3.15.1`;var Zv=Xv;Y.registerPlugin(Zv);var Qv=1e20,$v=2,ey=14,ty={rise:14,duration:.8,stagger:.08};function ny(e,t,n,r,i,a,o){for(let a=0;a<r;a++)i[a]=e[t+a*n];let s=0;a[0]=0,o[0]=-1e20,o[1]=Qv;for(let e=1;e<r;e++){let t;do{let n=a[s];t=(i[e]+e*e-(i[n]+n*n))/(2*e-2*n)}while(t<=o[s]&&--s>=0);s++,a[s]=e,o[s]=t,o[s+1]=Qv}s=0;for(let c=0;c<r;c++){for(;o[s+1]<c;)s++;let r=a[s];e[t+c*n]=(c-r)**2+i[r]}}function ry(e,t,n){let r=Math.max(t,n),i=new Float64Array(r),a=new Int32Array(r),o=new Float64Array(r+1);for(let r=0;r<t;r++)ny(e,r,t,n,i,a,o);for(let r=0;r<n;r++)ny(e,r*t,1,t,i,a,o)}function iy(e,t,n,r){let i=Math.ceil((n+28)*$v),a=Math.ceil((r+28)*$v),o=Object.assign(document.createElement(`canvas`),{width:i,height:a}).getContext(`2d`,{willReadFrequently:!0});o.scale($v,$v),o.font=`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`,t.letterSpacing!==`normal`&&(o.letterSpacing=t.letterSpacing),o.textBaseline=`middle`,o.textAlign=`center`,o.fillStyle=`#fff`;let s=t.textTransform===`uppercase`?e.toUpperCase():e,c=o.measureText(s).width;o.translate(ey+n/2,ey+r/2),o.scale(Math.min(1.04,n/Math.max(1,c)),1),o.fillText(s,0,0);let l=o.getImageData(0,0,i,a).data,u=new Float64Array(i*a),d=new Float64Array(i*a);for(let e=0;e<i*a;e++){let t=l[e*4+3]/255;u[e]=t===1?0:t===0?Qv:Math.max(0,.5-t)**2,d[e]=t===1?Qv:t===0?0:Math.max(0,t-.5)**2}ry(u,i,a),ry(d,i,a);let f=new Uint8Array(i*a);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=Math.sqrt(u[n])-Math.sqrt(d[n]);f[(a-1-e)*i+t]=Math.max(0,Math.min(255,Math.round(255*(.5-r/20))))}let p=new Xl(f,i,a,Ja,Aa);return p.unpackAlignment=1,p.minFilter=p.magFilter=Da,p.needsUpdate=!0,p}var ay=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,oy=`
uniform sampler2D tSdf;
uniform vec3 uColor;
uniform float uReveal;
varying vec2 vUv;
void main() {
  float d = texture2D(tSdf, vUv).r;
  float soft = fwidth(d) * 0.75;
  float alpha = smoothstep(0.5 - soft, 0.5 + soft, d) * uReveal;
  gl_FragColor = vec4(uColor, alpha);
}`,sy=new lu(1,1),cy=class{constructor(e,t){this.element=e,this.scene=t,this.lines=[],e.classList.remove(`gl-hidden`);let n=new Dc(getComputedStyle(e).color);this.split=new Zv(e,{type:`lines`,linesClass:`gl-line`});for(let e of this.split.lines){let r=document.createRange();r.selectNodeContents(e);let i=r.getBoundingClientRect();if(i.width<1)continue;let a=getComputedStyle(e),o=new ql(sy,new vu({vertexShader:ay,fragmentShader:oy,transparent:!0,depthTest:!1,uniforms:{tSdf:{value:iy(e.textContent.trim(),a,i.width,i.height)},uColor:{value:n},uReveal:{value:0}}}));o.frustumCulled=!1,o.renderOrder=10,o.scale.set(i.width+28,i.height+28,1),t.add(o),this.lines.push({mesh:o,source:e,x:i.left+i.width/2,y:i.top+window.scrollY+i.height/2,shown:!1})}e.classList.add(`gl-hidden`)}measure(){let e=document.createRange();for(let t of this.lines){e.selectNodeContents(t.source);let n=e.getBoundingClientRect();t.y=n.top+window.scrollY+n.height/2}}update(e,t,n){this.lines.forEach((r,i)=>{let a=r.y-e,o=r.mesh.material.uniforms,s=D1.reducedMotion?0:(1-o.uReveal.value)*ty.rise;r.mesh.position.set(r.x,-(a+s),0),r.mesh.visible=a>-120&&a<t+120,n&&!r.shown&&a<t*.92&&(r.shown=!0,Y.to(o.uReveal,{value:1,duration:ty.duration,delay:ty.stagger*(i%6),ease:`power2.out`}))})}dispose(){for(let{mesh:e}of this.lines)this.scene.remove(e),Y.killTweensOf(e.material.uniforms.uReveal),e.material.uniforms.tSdf.value.dispose(),e.material.dispose();this.lines=[],this.split.revert(),this.element.classList.remove(`gl-hidden`)}},ly=`
uniform sampler2D tReveal;
uniform sampler2D tHeat;
uniform vec2 uGrid;    // squares across and up
uniform float uSquare; // px, 0 = no effect on this picture

float pixelHash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

// the colours of the ribbons behind the page
vec3 pixelAccent(float pick) {
  if (pick < 0.34) return vec3(0.439, 0.314, 1.0);   // violet
  if (pick < 0.67) return vec3(1.0, 0.329, 0.157);   // orange
  return vec3(0.816, 1.0, 0.0);                      // lime
}

// 'base' is the first photo at this point; 'over' is the second one here, and 'middle' the
// second one at the square's centre. All are premultiplied.
vec4 pixelTrail(vec4 base, vec4 over, vec4 middle, vec2 p, vec2 cell, float heat) {
  vec2 inside = fract(p / uSquare) - 0.5;
  float far = max(abs(inside.x), abs(inside.y));
  float own = pixelHash(cell);
  vec3 accent = pixelAccent(fract(own * 31.0));

  // off the figure: here and there a small pixel flies loose
  if (base.a < 0.5 && over.a < 0.5) {
    float loose = step(0.94, own) * step(0.2, heat) * step(far, 0.4 * smoothstep(0.1, 0.9, heat));
    return mix(base, vec4(accent, 1.0), loose);
  }
  // a cooling square shrinks towards its centre
  if (far > 0.5 * smoothstep(0.03, 0.45, heat)) return base;
  // the hottest squares show the photo itself, and so do those on the edge of the figure,
  // so the outline stays clean
  if (heat > 0.6 || middle.a < 0.5) return over;
  // about one square in five of the rim and trail takes a colour of the background
  if (own > 0.8) return vec4(accent, 1.0) * over.a;
  return vec4(middle.rgb / middle.a, 1.0) * over.a;
}`,uy=()=>{let e=new Xl(new Uint8Array(1),1,1,Ja,Aa);return e.needsUpdate=!0,e};function dy(e){return{tReveal:{value:e},tHeat:{value:uy()},uGrid:{value:new xs(1,1)},uSquare:{value:0}}}var fy=class{constructor(e){this.u=e,this.cols=0,this.rows=0,this.last=null,this.alive=!1}resize(e,t){if(e===this.cols&&t===this.rows)return;Object.assign(this,{cols:e,rows:t}),this.heat=new Float32Array(e*t),this.bytes=new Uint8Array(e*t),this.bias=Float32Array.from(this.heat,()=>Math.random()-.5),this.u.tHeat.value.dispose();let n=new Xl(this.bytes,e,t,Ja,Aa);n.unpackAlignment=1,n.needsUpdate=!0,this.u.tHeat.value=n,this.u.uGrid.value.set(e,t)}paint(e,t,n,r){let i=Math.ceil(n/r),a=Math.floor(e/r),o=Math.floor(t/r);for(let s=Math.max(0,o-i);s<=Math.min(this.rows-1,o+i);s++)for(let o=Math.max(0,a-i);o<=Math.min(this.cols-1,a+i);o++){let i=1-Math.hypot((o+.5)*r-e,(s+.5)*r-t)/n;if(i<=0)continue;let a=s*this.cols+o;this.heat[a]=Math.max(this.heat[a],Math.min(1,i*1.9+this.bias[a]*.55))}}update({target:e,open:t,width:n,height:r,frame:i,still:a}){let{square:o,radius:s,cooling:c}=ki.portraitPixels,l=Math.max(8,Math.round(r*o));if(this.resize(Math.ceil(n/l),Math.ceil(r/l)),this.u.uSquare.value=l,!this.alive&&t<.05)return;let u=a?0:c**+i.delta;for(let e=0;e<this.heat.length;e++)this.heat[e]*=u;if(t>=.05){let i={x:e.x*n,y:e.y*r},a=this.last??i,o=Math.max(1,Math.ceil(Math.hypot(i.x-a.x,i.y-a.y)/l));for(let e=1;e<=o;e++)this.paint(a.x+(i.x-a.x)*e/o,a.y+(i.y-a.y)*e/o,r*s*t,l);this.last=i}else this.last=null;this.alive=!1;for(let e=0;e<this.heat.length;e++)this.bytes[e]=this.heat[e]<.02?0:this.heat[e]*255,this.bytes[e]&&(this.alive=!0);this.u.tHeat.value.needsUpdate=!0}dispose(){this.u.tHeat.value.dispose()}},py=new lu(1,1,32,32),my=()=>Math.min(20,Math.max(10,innerWidth*.014)),hy=`
uniform float uBend;
uniform float uHover;
uniform float uShrink;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.xy *= 1.0 - uShrink * uHover;
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  clip.y += clip.x * clip.x * clip.y * uBend;
  clip.x += clip.y * clip.y * clip.x * uBend * 0.5;
  gl_Position = clip;
}`,gy=`
uniform sampler2D tMap;
uniform vec2 uPlane;
uniform float uImageAspect;
uniform float uFade;
uniform float uReveal;
uniform float uSeed;
uniform float uCell;
uniform float uRadius; // px, rounded corners
uniform float uClip;   // share of the height cut off at the foot, as the picture slides down
uniform float uHover;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uDrag;
uniform vec4 uWarp; // radius, bulge, ripple, drag
varying vec2 vUv;
${R1}
${ly}
void main() {
  if (vUv.y < uClip) discard;
  float aspect = uPlane.x / uPlane.y;

  vec2 uv = vUv - 0.5;
  vec2 shown = vec2(min(aspect / uImageAspect, 1.0), min(uImageAspect / aspect, 1.0));
  uv *= shown;
  // no zoom or drift. A card of another shape trims the picture evenly on both sides
  uv += 0.5;

  // a soft lens of movement around the pointer: swell, rings and a trailing drag.
  // All three colour channels move together, so nothing splits or tears.
  vec2 away = vUv - uPointer;
  vec2 round_ = vec2(away.x * aspect, away.y);
  float distance_ = length(round_);
  float reach = smoothstep(uWarp.x, 0.0, distance_) * uHover;
  uv -= away * reach * uWarp.y;
  uv += away / max(distance_, 0.001) * sin(distance_ * 26.0 - uTime * 5.0) * uWarp.z * reach;
  uv -= uDrag * reach * uWarp.w;

  // the texture holds premultiplied colour, so see-through areas never fringe dark
  vec4 texel = texture2D(tMap, uv);
  if (uSquare > 0.0) {
    vec2 p = vUv * uPlane;
    vec2 cell = floor(p / uSquare);
    float heat = texture2D(tHeat, (cell + 0.5) / uGrid).r;
    if (heat > 0.0) {
      // the photo at the middle of this square, cropped the same way as the whole picture
      vec2 middle = ((cell + 0.5) * uSquare / uPlane - 0.5) * shown + 0.5;
      texel = pixelTrail(texel, texture2D(tReveal, uv), texture2D(tReveal, middle), p, cell, heat);
    }
  }
  vec3 color = texel.rgb / max(texel.a, 0.001);

  float alpha = revealMask(vUv, uPlane, uCell, uReveal, uSeed);
  if (uRadius > 0.0) {
    // rounded corners: distance to a rounded rectangle, with a one pixel soft edge
    vec2 corner = abs(vUv - 0.5) * uPlane - (uPlane * 0.5 - uRadius);
    float edge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - uRadius;
    alpha *= 1.0 - smoothstep(-0.75, 0.75, edge);
  }
  // the picture's own transparency is kept: the page shows through it
  // how much of the picture's foot dissolves into the page, as a share of its height
  float foot = uFade > 0.0 ? smoothstep(0.0, uFade, vUv.y - uClip) : 1.0;
  gl_FragColor = vec4(color, alpha * texel.a * foot);
}`,_y=class{constructor(e,t,{scene:n,instant:r=!1,reveal:i=null}){this.instant=r,this.element=e,this.scene=n;let a=e.hasAttribute(`data-portrait`);this.portrait=a,this.settings=a?ki.portraitHover:ki.imageHover,this.area=a&&e.parentElement.querySelector(`[data-hover-area]`)||e,this.material=new vu({vertexShader:hy,fragmentShader:gy,transparent:!0,depthTest:!1,uniforms:{tMap:{value:t},uPlane:{value:new xs(1,1)},uImageAspect:{value:t.image.width/t.image.height},uHover:{value:0},uShrink:{value:a?0:.025},uFade:{value:0},uReveal:{value:0},uBend:{value:0},uSeed:{value:Math.random()},uRadius:{value:0},uClip:{value:0},uCell:{value:ki.halftone.spacing[Ai(innerWidth)]},uTime:{value:0},uPointer:{value:new xs(.5,.5)},uDrag:{value:new xs},uWarp:{value:new Vs},...dy(i)}}),this.trail=i?new fy(this.material.uniforms):null,this.mesh=new ql(py,this.material),this.mesh.frustumCulled=!1,n.add(this.mesh),this.shown=!1,this.pointer=null,this.target=new xs(.5,.5),this.previousPointer=new xs,this.move=e=>this.pointer={x:e.clientX,y:e.clientY},this.area.addEventListener(`pointermove`,this.move),this.enter=e=>{this.move(e),this.snap=!0,Y.to(this.material.uniforms.uHover,{value:1,duration:.9,ease:`power3.out`,overwrite:!0})},this.leave=e=>{let t=this.trail&&e.pointerType===`touch`?1.4:0;Y.to(this.material.uniforms.uHover,{value:0,duration:.7,delay:t,ease:`power3.out`,overwrite:!0})},this.area.addEventListener(`pointerenter`,this.enter),this.area.addEventListener(`pointerleave`,this.leave),this.measure()}measure(){let e=this.element.getBoundingClientRect();this.rect={x:e.left,y:e.top+window.scrollY,w:e.width,h:e.height},this.cornerMax=this.element.closest(`.card`)?my():0,this.material.uniforms.uRadius.value=this.cornerMax?0:parseFloat(getComputedStyle(this.element).borderTopLeftRadius)||0}update(e,t,n){let{x:r,y:i,w:a,h:o}=this.rect,s=i-t,c=this.material.uniforms,l=this.portrait&&!this.instant?Math.min(Math.max(t,0),e.height)*ki.heroParallax.portrait:0;c.uClip.value=l/o,this.mesh.position.set(r+a/2,-(s+l+o/2),0),this.mesh.scale.set(a,o,1),this.mesh.visible=s<e.height+100&&s+o>-100,c.uPlane.value.set(a,o),this.cornerMax&&(c.uRadius.value=this.cornerMax*c.uHover.value),this.warp(e,r,s+l,a,o),this.portrait&&(c.uFade.value=Math.min(1,Math.max(0,e.height-s-o)/(o*.12))*.22),c.uBend.value+=(e.scrollSpeed*.1-c.uBend.value)*.08,n&&!this.shown&&s<e.height*.9&&(this.shown=!0,Y.to(c.uReveal,{value:1,duration:this.instant?0:1.9,ease:`sine.inOut`}),this.element.dispatchEvent(new CustomEvent(`planereveal`,{bubbles:!0})))}warp(e,t,n,r,i){let a=this.material.uniforms;if(!this.pointer)return;if(this.target.set((this.pointer.x-t)/r,1-(this.pointer.y-n)/i),this.trail?.update({target:this.target,open:a.uHover.value,width:r,height:i,frame:e,still:this.instant}),this.instant)return this.snap=!1;let{radius:o,bulge:s,ripple:c,drag:l}=this.settings;a.uWarp.value.set(o,s,c,l),a.uTime.value=e.time,this.snap&&=(a.uPointer.value.copy(this.target),!1),this.previousPointer.copy(a.uPointer.value),a.uPointer.value.lerp(this.target,1-.86**e.delta);let u=this.previousPointer.sub(a.uPointer.value).negate().clampLength(0,.05);a.uDrag.value.lerp(u,1-.85**e.delta)}dispose(){this.area.removeEventListener(`pointerenter`,this.enter),this.area.removeEventListener(`pointermove`,this.move),this.area.removeEventListener(`pointerleave`,this.leave),Y.killTweensOf([this.material.uniforms.uHover,this.material.uniforms.uReveal]),this.scene.remove(this.mesh),this.trail?.dispose(),this.material.dispose()}};Y.registerPlugin(Zv);var vy=class{constructor(e,{reduced:t=!1}={}){this.element=e,this.reduced=t,this.index=0,this.started=!1,this.live=new Set,e.setAttribute(`aria-label`,ia.phrases[0].join(` `)),e.textContent=``,this.first=this.build(0)}build(e){let t=document.createElement(`span`);t.className=`rotator__phrase`,t.setAttribute(`aria-hidden`,`true`);let n=ia.phrases[e];e===0&&matchMedia(`(max-aspect-ratio: 5/4)`).matches&&(n=[n[0],n.slice(1).join(` `)]),t.innerHTML=n.map(e=>`<span class="rotator__word">${e}</span>`).join(``),this.element.appendChild(t);let r={layer:t,split:Zv.create(t.children,{type:`words,chars`,mask:`words`,aria:`none`}),timeline:null};return this.live.add(r),Y.set(t,{autoAlpha:+!!this.reduced}),r}start(){this.started||(this.started=!0,this.reduced||this.play(this.first))}play(e){let{enter:t,leave:n,hold:r}=ia,{chars:i}=e.split;e.timeline=Y.timeline({onComplete:()=>this.remove(e)}).fromTo(i,{yPercent:110},{yPercent:0,...t}).set(e.layer,{autoAlpha:1},0).to(i,{yPercent:-110,...n},`+=${r}`).call(()=>{this.index=(this.index+1)%ia.phrases.length,this.play(this.build(this.index))})}remove(e){e.timeline?.kill(),e.split.revert(),e.layer.remove(),this.live.delete(e)}dispose(){[...this.live].forEach(e=>this.remove(e))}},yy=/(?:^\s+|\s+$)/g,by=/([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;function xy(e){var t=e.nodeType,n=``;if(t===1||t===9||t===11){if(typeof e.textContent==`string`)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=xy(e)}else if(t===3||t===4)return e.nodeValue;return n}function Sy(e,t,n,r,i){if(e+=``,n&&(e=e.trim?e.trim():e.replace(yy,``)),t&&t!==``)return e.replace(/>/g,`&gt;`).replace(/</g,`&lt;`).split(t);for(var a=[],o=e.length,s=0,c,l;s<o;s++)l=e.charAt(s),(l.charCodeAt(0)>=55296&&l.charCodeAt(0)<=56319||e.charCodeAt(s+1)>=65024&&e.charCodeAt(s+1)<=65039)&&(c=((e.substr(s,12).split(by)||[])[1]||``).length||2,l=e.substr(s,c),a.emoji=1,s+=c-1),a.push(i?l:l===`>`?`&gt;`:l===`<`?`&lt;`:r&&l===` `&&(e.charAt(s-1)===` `||e.charAt(s+1)===` `)?`&nbsp;`:l);return a}var Cy=function(){function e(e){this.chars=Sy(e),this.sets=[],this.length=50;for(var t=0;t<20;t++)this.sets[t]=ky(80,this.chars)}var t=e.prototype;return t.grow=function(e){for(var t=0;t<20;t++)this.sets[t]+=ky(e-this.length,this.chars);this.length=e},e}(),wy,Ty,Ey=function(){return wy||typeof window<`u`&&(wy=window.gsap)&&wy.registerPlugin&&wy},Dy=1,Oy=/\s+/g,ky=function(e,t){for(var n=t.length,r=``;--e>-1;)r+=t[~~(Math.random()*n)];return r},Ay=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,jy=Ay.toLowerCase(),My={upperCase:new Cy(Ay),lowerCase:new Cy(jy),upperAndLowerCase:new Cy(Ay+jy)},Ny=function(){Ty=wy=Ey()},Py={version:`3.15.1`,name:`scrambleText`,register:function(e,t,n){wy=e,Ny()},init:function(e,t,n,r,i){if(Ty||Ny(),this.prop=`innerHTML`in e?`innerHTML`:`textContent`in e?`textContent`:0,this.prop){this.target=e,typeof t!=`object`&&(t={text:t});var a=t.text||t.value||``,o=t.trim!==!1,s=this,c,l,u,d;return s.delimiter=c=t.delimiter||``,s.original=Sy(xy(e).replace(Oy,` `).split(`&nbsp;`).join(``),c,o),(a===`{original}`||a===!0||a==null)&&(a=s.original.join(c)),s.text=Sy((a||``).replace(Oy,` `),c,o),s.hasClass=!!(t.newClass||t.oldClass),s.newClass=t.newClass,s.oldClass=t.oldClass,d=c===``,s.textHasEmoji=d&&!!s.text.emoji,s.charsHaveEmoji=!!t.chars&&!!Sy(t.chars).emoji,s.length=d?s.original.length:s.original.join(c).length,s.lengthDif=(d?s.text.length:s.text.join(c).length)-s.length,s.fillChar=t.fillChar||t.chars&&~t.chars.indexOf(` `)?`&nbsp;`:``,s.charSet=u=My[t.chars||`upperCase`]||new Cy(t.chars),s.speed=.05/(t.speed||1),s.prevScrambleTime=0,s.setIndex=Math.random()*20|0,l=s.length+Math.max(s.lengthDif,0),l>u.length&&u.grow(l),s.chars=u.sets[s.setIndex],s.revealDelay=t.revealDelay||0,s.tweenLength=t.tweenLength!==!1,s.tween=n,s.rightToLeft=!!t.rightToLeft,s._props.push(`scrambleText`,`text`),Dy}},render:function(e,t){var n=t.target,r=t.prop,i=t.text,a=t.delimiter,o=t.tween,s=t.prevScrambleTime,c=t.revealDelay,l=t.setIndex,u=t.chars,d=t.charSet,f=t.length,p=t.textHasEmoji,m=t.charsHaveEmoji,h=t.lengthDif,g=t.tweenLength,_=t.oldClass,v=t.newClass,y=t.rightToLeft,b=t.fillChar,x=t.speed,S=t.original,C=t.hasClass,w=i.length,T=o._time,E=T-s,D,O,k,A,j,M,N,P,F,I,L;c&&(o._from&&(T=o._dur-T),e=T===0?0:T<c?1e-6:T===o._dur?1:o._ease((T-c)/(o._dur-c))),e<0?e=0:e>1&&(e=1),y&&(e=1-e),D=~~(e*w+.5),e?((E>x||E<-x)&&(t.setIndex=l=(l+(Math.random()*19|0))%20,t.chars=d.sets[l],t.prevScrambleTime+=E),A=u):A=S.join(a),L=o._from?e:1-e,I=f+(g?o._from?L*L*L:1-L*L*L:1)*h,y?e===1&&(o._from||o.data===`isFromStart`)?(k=``,A=S.join(a)):(N=i.slice(D).join(a),k=m?Sy(A).slice(0,I-(p?Sy(N):N).length+.5|0).join(``):A.substr(0,I-(p?Sy(N):N).length+.5|0),A=N):(k=i.slice(0,D).join(a),O=(p?Sy(k):k).length,A=m?Sy(A).slice(O,I+.5|0).join(``):A.substr(O,I-O+.5|0)),C?(P=y?_:v,F=y?v:_,j=P&&D!==0,M=F&&D!==w,N=(j?`<span class='`+P+`'>`:``)+k+(j?`</span>`:``)+(M?`<span class='`+F+`'>`:``)+a+A+(M?`</span>`:``)):N=k+a+A,n[r]=b===`&nbsp;`&&~N.indexOf(`  `)?N.split(`  `).join(`&nbsp;&nbsp;`):N}};Py.emojiSafeSplit=Sy,Py.getText=xy,Ey()&&wy.registerPlugin(Py),Y.registerPlugin(Py);var Fy=70;function Iy(e,t){let n=new IntersectionObserver(([e])=>{e.isIntersecting&&(n.disconnect(),t())},{threshold:.25});return n.observe(e),n}var Ly=class{constructor(e,{reduced:t=!1,lenis:n}={}){this.reduced=t,this.cleanups=[];let r=e.querySelector(`[data-stack]`),i=e.querySelector(`[data-marquee]`),a=e.querySelector(`[data-terminal]`);this.soon(e.querySelectorAll(`[data-soon]`)),t||(r&&this.build(r),i&&this.run(i,n),a&&this.type(a))}observe(e,t){let n=Iy(e,t);this.cleanups.push(()=>n.disconnect())}keep(e){this.cleanups.push(()=>e.kill())}build(e){let t=[...e.children].reverse().map(e=>e.querySelectorAll(`.block`));t.forEach(e=>Y.set(e,{autoAlpha:0,y:-70})),this.observe(e,()=>{let e=Y.timeline();t.forEach((t,n)=>e.to(t,{autoAlpha:1,y:0,duration:.55,ease:`back.out(1.5)`,stagger:.07},n*.22)),this.keep(e)})}run(e,t){let n=e.querySelector(`.marquee__window`),r=n.querySelector(`ul`),i=Math.ceil(window.innerWidth/Math.max(1,r.offsetWidth))+1,a=Array.from({length:i},()=>{let e=r.cloneNode(!0);return e.setAttribute(`aria-hidden`,`true`),n.appendChild(e),e}),o=0,s=1,c=1,l=!1,u=()=>l=!0,d=()=>l=!1;n.addEventListener(`pointerenter`,u),n.addEventListener(`pointerleave`,d);let f=(e,i)=>{let a=t?.velocity??0;Math.abs(a)>.5&&(s=Math.sign(a));let u=l?0:1+Math.min(6,Math.abs(a)*.25);c+=(u-c)*.08;let d=r.offsetWidth;o=((o-s*c*Fy*Math.min(i,50)/1e3)%d-d)%d,n.style.setProperty(`--shift`,`${o}px`)};Y.ticker.add(f),this.cleanups.push(()=>{Y.ticker.remove(f),n.removeEventListener(`pointerenter`,u),n.removeEventListener(`pointerleave`,d),a.forEach(e=>e.remove())})}soon(e){e.forEach(e=>{let t=e.querySelector(`[data-soon-label]`),n=t.textContent,r=e=>{if(this.reduced)return t.textContent=e;Y.to(t,{duration:.7,scrambleText:{text:e,chars:`01<>/_#`,speed:.7,revealDelay:.1},overwrite:!0})},i=()=>{e.classList.add(`is-soon`),r(sa.soon)},a=()=>{e.classList.remove(`is-soon`),r(n)},o=[[`pointerenter`,i],[`pointerleave`,a],[`focus`,i],[`blur`,a]];o.forEach(([t,n])=>e.addEventListener(t,n)),this.cleanups.push(()=>{Y.killTweensOf(t),t.textContent=n,o.forEach(([t,n])=>e.removeEventListener(t,n))})})}type(e){let t=e.querySelector(`[data-type]`),n=t.textContent,r=e.querySelectorAll(`li, .terminal__done`),i={length:0};t.textContent=``,Y.set(r,{autoAlpha:0}),this.observe(e,()=>{this.keep(Y.timeline({delay:.3}).to(i,{length:n.length,duration:n.length*.045,ease:`none`,onUpdate:()=>t.textContent=n.slice(0,Math.round(i.length))}).to(r,{autoAlpha:1,duration:.01,stagger:.14},`+=0.35`))})}dispose(){this.cleanups.forEach(e=>e()),this.cleanups=[]}},Ry=`#171717`,zy=`#f2f1ed`,By=`#dcdad4`,Vy=`#8fae00`,Hy=`http://www.w3.org/2000/svg`;function Uy(e,t={},n){let r=document.createElementNS(Hy,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return n?.appendChild(r),r}var Wy=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Gy=(e,t,n)=>e.map((e,r)=>Math.round(e+(t[r]-e)*n)),Ky=e=>Uy(`svg`,{viewBox:`0 0 400 300`,preserveAspectRatio:`xMidYMid meet`},e);function qy(e,t,n=0){return t&&e.progress(n).pause(),{play:()=>!t&&e.play(),pause:()=>e.pause(),destroy:()=>e.kill()}}function Jy(e,t,n){let r=e.appendChild(document.createElement(`canvas`)),i=r.getContext(`2d`),a=1.4,o=!1,s=(e,t)=>{let o=r.clientWidth,s=r.clientHeight;if(!o||!s)return;let c=Math.min(devicePixelRatio||1,1.75);(r.width!==Math.round(o*c)||r.height!==Math.round(s*c))&&(r.width=Math.round(o*c),r.height=Math.round(s*c)),i.setTransform(c,0,0,c,0,0),i.clearRect(0,0,o,s),a+=Math.min(t??0,50)/1e3,n(i,o,s,a)},c=new ResizeObserver(()=>!o&&s(0,0));return c.observe(r),{play(){o||t||(o=!0,Y.ticker.add(s))},pause(){o=!1,Y.ticker.remove(s)},destroy(){this.pause(),c.disconnect()}}}function Yy(e,t){let n={at:null};return e.addEventListener(`pointermove`,t=>{let r=e.getBoundingClientRect();n.at={x:t.clientX-r.left,y:t.clientY-r.top,width:r.width,height:r.height}},{signal:t.signal}),e.addEventListener(`pointerleave`,()=>n.at=null,{signal:t.signal}),n}function Xy(e,{reduced:t}){let n=Ky(e),r=[zy,mi,gi,Ry].map(e=>Uy(`rect`,{fill:e},n)),i=Uy(`text`,{x:115,y:183,"text-anchor":`middle`,fill:Ry,"font-size":92,"letter-spacing":-5,"font-family":`Geist Variable, sans-serif`,opacity:0},n);i.textContent=`Aa`;let{letters:a,width:o}=bi(_i),s=340/o,c=Uy(`g`,{transform:`translate(30 ${150-154*s/2}) scale(${s})`,fill:zy},n),l=a.map(({d:e,x:t})=>Uy(`path`,{d:e},Uy(`g`,{transform:`translate(${t} 0)`},c))),u=(e,t,n,r,i)=>({x:e,y:t,width:n,height:r,rx:i}),d=[[u(110,60,90,90,45),u(200,60,90,90,0),u(110,150,90,90,0),u(200,150,90,90,45)],[u(32,108,76,76,38),u(120,108,76,76,0),u(208,108,76,76,38),u(296,108,76,76,0)],[u(40,40,150,220,0),u(200,40,160,105,52),u(200,155,75,105,37),u(285,155,75,105,0)],[u(60,244,22,22,11),u(146,244,22,22,0),u(232,244,22,22,11),u(318,244,22,22,0)]];r.forEach((e,t)=>Y.set(e,{attr:d[0][t]})),Y.set(l,{y:170,opacity:0});let f=Y.timeline({repeat:-1,paused:!0}),p=(e,t)=>r.forEach((n,r)=>f.to(n,{attr:d[e][r],duration:.85,ease:`power4.inOut`},`${t}+=${r*.05}`));return f.addLabel(`palette`,1.3),p(1,`palette`),f.addLabel(`type`,3),p(2,`type`),f.to(i,{opacity:1,duration:.4},`type+=0.7`).to(i,{opacity:0,duration:.25},`type+=1.9`),f.addLabel(`word`,5.1),p(3,`word`),f.to(l,{y:0,opacity:1,duration:.7,stagger:.06,ease:`power4.out`},`word+=0.35`),f.to(l,{y:-170,opacity:0,duration:.45,stagger:.04,ease:`power3.in`},`word+=2.2`).set(l,{y:170}),f.addLabel(`mark`,8),p(0,`mark`),qy(f,t,0)}function Zy(e,{reduced:t}){let n=Ky(e);Uy(`path`,{d:`M30 226H370`,stroke:Ry,"stroke-width":1.5},n);let r=Uy(`g`,{fill:`none`,stroke:Ry,"stroke-width":1,"stroke-dasharray":`3 4`},n);[[62,60],[92,118],[122,196],[156,118],[188,96],[220,132],[250,196],[280,160],[310,150],[340,196]].forEach(([e,t])=>Uy(`circle`,{cx:e,cy:t,r:30},r));let i=Uy(`g`,{},n),a=Uy(`circle`,{r:30,fill:hi},i),o=Uy(`rect`,{x:-19,y:-19,width:38,height:38,fill:gi},Uy(`g`,{transform:`translate(340 54)`},n));Uy(`path`,{d:`M30 268H370`,stroke:Ry,"stroke-width":1},n),[30,122,188,250,340].forEach(e=>Uy(`rect`,{x:e-5,y:263,width:10,height:10,fill:Ry,transform:`rotate(45 ${e} 268)`},n));let s=Uy(`rect`,{x:-1.5,y:252,width:3,height:32,fill:hi},n);Y.set(i,{x:62,y:60}),Y.set(s,{x:62});let c=Y.timeline({repeat:-1,yoyo:!0,paused:!0}),l=(e,t,n,r,a)=>c.to(i,{x:e,duration:n,ease:`none`},a).to(i,{y:t,duration:n,ease:r},a),u=e=>c.to(a,{scaleX:1.35,scaleY:.68,y:10,transformOrigin:`50% 50%`,duration:.09,yoyo:!0,repeat:1},e);return l(122,196,.6,`power2.in`,0),u(.55),l(188,96,.45,`power2.out`,.69),l(250,196,.45,`power2.in`,1.14),u(1.55),l(310,150,.34,`power2.out`,1.69),l(340,196,.3,`power2.in`,2.03),u(2.3),c.to(s,{x:340,duration:2.5,ease:`none`},0),c.to(o,{rotation:270,attr:{rx:19},transformOrigin:`50% 50%`,duration:2.5,ease:`power3.inOut`},0),qy(c,t,.24)}function Qy(e,{reduced:t,tile:n,listeners:r}){let i=.44,a=Yy(n,r),o=0,s=0,c=Gy(Wy(hi),[0,0,0],.65),l=Wy(hi),u=Wy(mi),d=Gy(Wy(Ry),[255,255,255],.12);return Jy(e,t,(e,t,n,r)=>{o+=((a.at?(a.at.y/a.at.height-.5)*1.6:0)-o)*.06,s+=((a.at?(a.at.x/a.at.width-.5)*1.6:0)-s)*.06;let f=r*.7,p=.85+.35*Math.sin(r*.6)+o*.5,m=.55*Math.sin(r*.42)+s*.5,h=Math.cos(f),g=Math.sin(f),_=Math.cos(p),v=Math.sin(p),y=Math.cos(m),b=Math.sin(m),x=(e,t,n)=>{let r=e*h-t*g,i=e*g+t*h,a=i*_-n*v,o=i*v+n*_;return[r*y+o*b,a,-r*b+o*y]},S=Math.min(t,n)*.92,C=(e,r)=>{let[a,o,s]=x((1+i*Math.cos(r))*Math.cos(e),(1+i*Math.cos(r))*Math.sin(e),i*Math.sin(r)),c=S/(s+3.6);return[t/2+a*c,n*.48+o*c,s]},w=[];for(let e=0;e<40;e++)for(let t=0;t<16;t++){let n=e/40*Math.PI*2,r=(e+1)/40*Math.PI*2,i=t/16*Math.PI*2,a=(t+1)/16*Math.PI*2,o=(n+r)/2,s=(i+a)/2,c=x(Math.cos(s)*Math.cos(o),Math.cos(s)*Math.sin(o),Math.sin(s)),l=Math.max(0,c[0]*-.45+c[1]*-.6+c[2]*-.66),u=[C(n,i),C(r,i),C(r,a),C(n,a)];w.push({points:u,z:(u[0][2]+u[2][2])/2,light:l,band:e%8<1})}w.sort((e,t)=>t.z-e.z);for(let t of w){let n=t.light<.62?Gy(c,l,t.light/.62):Gy(l,u,(t.light-.62)/.38);e.fillStyle=e.strokeStyle=`rgb(${(t.band?Gy(d,u,t.light):n).join()})`,e.beginPath(),t.points.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e.fill(),e.stroke()}})}function $y(e,{reduced:t}){let n=Ky(e),r=e=>Uy(`rect`,{fill:e},n),i=`#e9e7e1`,a={frame:r(`#fff`),dot1:r(gi),dot2:r(mi),dot3:r(hi),hero:r(hi),line1:r(Ry),line2:r(By),button:r(mi),card1:r(i),card2:r(i),card3:r(i)},o=(e,t,n,r,i=0)=>({x:e,y:t,width:n,height:r,rx:i}),s={frame:o(30,30,340,240),dot1:o(46,44,9,9),dot2:o(61,44,9,9),dot3:o(76,44,9,9),hero:o(196,68,158,102),line1:o(48,78,126,18),line2:o(48,106,104,10),button:o(48,136,76,26),card1:o(46,188,96,64),card2:o(152,188,96,64),card3:o(258,188,96,64)},c={frame:o(128,8,144,284,18),dot1:o(188,18,7,7),dot2:o(199,18,7,7),dot3:o(210,18,7,7),hero:o(142,36,116,78),line1:o(142,126,100,13),line2:o(142,146,76,8),button:o(142,164,116,22),card1:o(142,198,116,24),card2:o(142,228,116,24),card3:o(142,258,116,22)},l=Uy(`path`,{d:`M0 0L0 24L6.5 18L11 28L16 26L11.500 16.5L20 16Z`,fill:Ry,stroke:`#fff`,"stroke-width":1.5},n);for(let[e,t]of Object.entries(a))Y.set(t,{attr:s[e]});Y.set(l,{x:300,y:240});let u=Y.timeline({repeat:-1,paused:!0});u.to(l,{x:92,y:148,duration:1,ease:`power3.inOut`},.3).to(l,{scale:.8,duration:.1,yoyo:!0,repeat:1},1.35).to(a.button,{attr:{fill:gi},duration:.15},1.4).to(a.hero,{attr:{fill:gi},duration:.4},1.5).to(l,{x:360,y:250,duration:.8,ease:`power2.inOut`},1.8);let d=(e,t)=>Object.entries(a).forEach(([n,r],i)=>u.to(r,{attr:e[n],duration:.9,ease:`power4.inOut`},t+i*.025));return d(c,2.5),u.to(l,{x:244,y:176,duration:.8,ease:`power3.inOut`},3.6).to(l,{scale:.8,duration:.1,yoyo:!0,repeat:1},4.45).to([a.button,a.hero],{attr:{fill:e=>[mi,hi][e]},duration:.35},4.5),d(s,5.4),u.to(l,{x:300,y:240,duration:.8,ease:`power2.inOut`},5.4),qy(u,t,0)}function e2(e,{reduced:t,tile:n,listeners:r}){let i=Yy(n,r),a=[hi,gi,Vy],o=null,s=null;return Jy(e,t,(e,t,n,r)=>{let c=i.at?.x??t*(.5+.32*Math.sin(r*.9)),l=i.at?.y??n*(.45+.25*Math.sin(r*1.37));o=o===null?c:o+(c-o)*.12,s=s===null?l:s+(l-s)*.12;let u=Math.max(14,Math.min(t,n)/15),d=Math.min(t,n)*.42;for(let i=0;i*u<t+u;i++)for(let t=0;t*u<n+u;t++){let n=i*u+(t%2?u/2:0),c=t*u,l=n-o,f=c-s,p=Math.hypot(l,f)||1,m=Math.max(0,1-p/d);n+=l/p*m*m*u*2.4,c+=f/p*m*m*u*2.4;let h=.5+.5*Math.sin(p*.05-r*4);e.fillStyle=m>.08?a[Math.floor(h*2.99)]:Ry,e.beginPath(),e.arc(n,c,u*(.09+m*.34),0,Math.PI*2),e.fill()}})}var t2={shapes:Xy,bounce:Zy,ring:Qy,web:$y,dots:e2},n2=1.5;function r2(e,t){return t&&(e.controls=!0),{play:()=>!t&&e.play().catch(()=>{}),pause:()=>e.pause(),destroy:()=>e.pause()}}function i2(e,t){let n=Y.to(e,{scale:1.12,duration:9,ease:`sine.inOut`,yoyo:!0,repeat:-1,paused:!0});return{play:()=>!t&&n.play(),pause:()=>n.pause(),destroy:()=>{n.kill(),Y.set(e,{clearProps:`transform`})}}}function a2(e,t){let n=[...e.children];n.forEach((e,t)=>Y.set(e,{opacity:+!t}));let r=Y.timeline({repeat:-1,paused:!0});return n.forEach((e,t)=>{let i=n[(t+1)%n.length];r.set(i,{zIndex:2},`+=${n2}`).fromTo(i,{opacity:0},{opacity:1,duration:.5,ease:`power1.inOut`,immediateRender:!1}).set(e,{opacity:0}).set(i,{zIndex:1})}),{play:()=>!t&&r.play(),pause:()=>r.pause(),destroy:()=>{r.kill(),Y.set(n,{clearProps:`opacity,zIndex`})}}}var o2=class{constructor(e,{reduced:t=!1}={}){this.cleanups=[];let n=[...e.querySelectorAll(`[data-tile]`)];if(!n.length)return;let r=new AbortController;this.cleanups.push(()=>r.abort());let i=new Map;for(let e of n){let n=e.querySelector(`[data-stage]`),a=n.querySelector(`video`),{demo:o}=n.dataset,s;s=o?t2[o](n,{reduced:t,tile:e,listeners:r}):a?r2(a,t):n.querySelector(`[data-drift]`)?i2(n.querySelector(`[data-drift]`),t):a2(n,t),i.set(e,s),this.cleanups.push(()=>{s.destroy(),o&&n.replaceChildren()})}let a=new IntersectionObserver(e=>{for(let t of e)i.get(t.target)[t.isIntersecting?`play`:`pause`]()},{rootMargin:`10% 0px`});n.forEach(e=>a.observe(e)),this.cleanups.push(()=>a.disconnect())}dispose(){this.cleanups.splice(0).forEach(e=>e())}},s2=class{constructor(e){this.engine=e,this.active=!0,this.scroll=0,this.ready=!1,this.texts=[],this.planes=[],this.headlines=[],this.ui=x1(1,1,{samples:e.quality.low?0:4}),this.uiScene=new kc,this.uiCamera=new Xu(0,1,0,-1,-10,10)}mount(e){this.root=e}attach(){this.root.querySelectorAll(`[data-natural]`).forEach(e=>{let{width:t,height:n}=this.engine.artwork(e.dataset.glImage).image;e.style.aspectRatio=`${t} / ${n}`,e.parentElement.classList.contains(`case__row`)&&(e.style.flexGrow=t/n)});let e=this.engine.quality.mobile;if(e){let e=new Map(ma.map(e=>[e.key,e.source]));this.seen=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting&&(e.target.classList.add(`is-in`),this.seen.unobserve(e.target))),{rootMargin:`0px 0px -8% 0px`}),this.root.querySelectorAll(`[data-gl-image]`).forEach(t=>{t.classList.add(`is-native`),t.style.backgroundImage=`url("${e.get(t.dataset.glImage)}")`,this.seen.observe(t)})}e||this.root.querySelectorAll(`[data-gl-image]`).forEach(e=>{let t=this.engine.artwork(e.dataset.glImage),n=e.dataset.reveal?this.engine.artwork(e.dataset.reveal):null;this.planes.push(new _y(e,t,{scene:this.uiScene,instant:this.engine.quality.reducedMotion,reveal:n}))}),e||this.root.querySelectorAll(`[data-gl-text]`).forEach(e=>this.texts.push(new cy(e,this.uiScene))),this.root.querySelectorAll(`[data-rotate]`).forEach(e=>{this.headlines.push(new vy(e,{reduced:this.engine.quality.reducedMotion}))}),this.lifted=this.engine.quality.reducedMotion?[]:[...this.root.querySelectorAll(`.hero__portrait ~ h1, .hero__portrait ~ .hero__aside`)],this.motion=new Ly(this.root,{reduced:this.engine.quality.reducedMotion,lenis:this.engine.lenis}),this.lab=new o2(this.root,{reduced:this.engine.quality.reducedMotion}),this.stopArt=m0(this.root,{reduced:this.engine.quality.reducedMotion}),this.ready=!0}detachDom(){this.seen?.disconnect(),this.motion?.dispose(),this.lab?.dispose(),this.stopArt?.(),this.texts.forEach(e=>e.dispose()),this.planes.forEach(e=>e.dispose()),this.headlines.forEach(e=>e.dispose()),this.texts=[],this.planes=[],this.headlines=[],this.lifted=[],this.ready=!1}measure(){this.planes.forEach(e=>e.measure()),this.texts.forEach(e=>e.measure())}resize({width:e,height:t}){let{dpr:n,uiScale:r}=this.engine.quality;this.ui.setSize(Math.round(e*n*r),Math.round(t*n*r)),Object.assign(this.uiCamera,{right:e,bottom:-t}),this.uiCamera.updateProjectionMatrix(),this.active&&this.ready&&this.layoutWidth&&this.layoutWidth!==e?(this.detachDom(),this.attach()):this.active&&this.planes.forEach(e=>e.measure()),this.layoutWidth=e}update(e){this.active&&(this.scroll=e.scroll);let t=this.active&&this.engine.mix.value>.55&&this.engine.revealed;t&&this.headlines.forEach(e=>e.start()),this.texts.forEach(n=>n.update(this.scroll,e.height,t)),this.planes.forEach(n=>n.update(e,this.scroll,t)),this.active&&this.lift(e)}lift({scroll:e,height:t}){if(!this.lifted?.length)return;let n=Math.min(Math.max(e,0),t),r=n?`translate3d(0, ${(-n*ki.heroParallax.text).toFixed(1)}px, 0)`:``,i=n?String(Math.max(0,1-n/(t*.75)).toFixed(3)):``;this.lifted.forEach(e=>Object.assign(e.style,{transform:r,opacity:i,willChange:n?`transform, opacity`:``}))}render(){let{renderer:e}=this.engine;e.setRenderTarget(this.ui),e.setClearColor(0,0),e.clear(),e.render(this.uiScene,this.uiCamera)}dispose(){this.seen?.disconnect(),this.motion?.dispose(),this.lab?.dispose(),this.stopArt?.(),this.texts.forEach(e=>e.dispose()),this.planes.forEach(e=>e.dispose()),this.headlines.forEach(e=>e.dispose()),this.ui.dispose()}},c2={hosts:[`faustomelchiorre.com`,`www.faustomelchiorre.com`],analytics:`G-P4QMNP9NX7`,hotjar:4975565},l2=/^(_ga|_gid|_gat|_hj)/,u2=e=>document.head.appendChild(Object.assign(document.createElement(`script`),{async:!0,src:e})),d2=!1;function f2(e){if(d2||!c2.hosts.includes(e))return;d2=!0,window[`ga-disable-${c2.analytics}`]=!1,window.dataLayer=window.dataLayer||[];function t(){window.dataLayer.push(arguments)}t(`consent`,`default`,{analytics_storage:`granted`,ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`}),t(`js`,new Date),t(`config`,c2.analytics),u2(`https://www.googletagmanager.com/gtag/js?id=${c2.analytics}`),window.hj=window.hj||function(){(window.hj.q=window.hj.q||[]).push(arguments)},window._hjSettings={hjid:c2.hotjar,hjsv:6},u2(`https://static.hotjar.com/c/hotjar-${c2.hotjar}.js?sv=6`)}function p2(e){let t=e.split(`.`),n=[``,...t.slice(0,-1).map((e,n)=>`; Domain=.${t.slice(n).join(`.`)}`)];document.cookie.split(`; `).map(e=>e.split(`=`)[0]).filter(e=>l2.test(e)).forEach(e=>n.forEach(t=>document.cookie=`${e}=; Max-Age=0; Path=/${t}`)),[localStorage,sessionStorage].forEach(e=>Object.keys(e).filter(e=>l2.test(e)).forEach(t=>e.removeItem(t)))}function m2(e,t=location.hostname){if(e)return f2(t);window[`ga-disable-${c2.analytics}`]=!0,p2(t),d2&&location.reload()}function h2(e){d2&&window.hj?.(`stateChange`,e)}var g2=[`...lllll....`,`..llllll....`,`.lldlllv....`,`llllllll.o..`,`lllllldlll..`,`llllllllll.l`,`ldlllllllll.`,`llllldlllll.`,`.llllllldl..`,`..lldllll...`,`...lllll....`],_2={l:`#d0ff00`,d:`#171717`,v:`#7050ff`,o:`#ff5428`};function v2(){return`<svg class="consent__cookie" viewBox="0 0 12 11" aria-hidden="true">${g2.flatMap((e,t)=>[...e].map((e,n)=>{if(!_2[e])return``;let r=e===`v`||e===`o`||n===11;return`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${_2[e]}"${r?` class="consent__crumb"`:``}/>`})).join(``)}</svg>`}var y2=(e,t)=>`<a href="${e}" target="_blank" rel="noopener noreferrer">${t}</a>`,b2=({panel:e,stats:t})=>`
<div class="consent__head">${v2()}<div><p class="consent__label">${la.label}</p><h2 id="consent-title">${la.title}</h2></div></div>
<button type="button" class="consent__close" data-consent="close" aria-label="${X.close}"><i></i></button>
<p class="consent__text">${la.text} <a href="${W1(`privacy`)}">${X.privacy}</a></p>
<div class="consent__options" id="consent-options"${e?``:` hidden`}>
  <div class="consent__row">
    <div><h3>${la.needed}</h3><p>${la.neededText}</p></div>
    <em>${la.always}</em>
  </div>
  <div class="consent__row">
    <div>
      <h3><label for="consent-stats">${la.stats}</label></h3>
      <p id="consent-stats-text">${la.statsText} ${y2(`https://policies.google.com/privacy`,`Google Analytics`)}, ${y2(`https://www.hotjar.com/legal/policies/privacy/`,`Hotjar`)}.</p>
    </div>
    <input type="checkbox" role="switch" id="consent-stats" aria-describedby="consent-stats-text"${t?` checked`:``}>
  </div>
  <button type="button" class="consent__button consent__button--save" data-consent="save">${la.save}</button>
</div>
<div class="consent__actions">
  <button type="button" class="consent__button" data-consent="reject">${la.reject}</button>
  <button type="button" class="consent__button" data-consent="accept">${la.accept}</button>
</div>
<button type="button" class="consent__more" data-consent="more" aria-expanded="${e}" aria-controls="consent-options">${la.choose}</button>`,x2=null,S2=null;function C2(e){x2.innerHTML=b2(e)}var w2=()=>({panel:!x2.querySelector(`.consent__options`).hidden,stats:x2.querySelector(`#consent-stats`).checked});function T2(){let e=x2;if(!e)return;x2=null;let t=e.contains(document.activeElement);e.classList.remove(`is-open`),e.inert=!0,setTimeout(()=>e.remove(),D1.reducedMotion?0:450),t&&S2?.focus?.({preventScroll:!0})}function E2(e){Bi(e),T2(),m2(e)}var D2=()=>zi()?T2():E2(!1);function O2({panel:e=!1}={}){let t=zi()?.stats??!1;if(x2)return C2({panel:e,stats:t});x2=document.createElement(`section`),x2.className=`consent`,x2.setAttribute(`role`,`dialog`),x2.setAttribute(`aria-labelledby`,`consent-title`),x2.setAttribute(`data-lenis-prevent`,``),x2.tabIndex=-1,C2({panel:e,stats:t}),x2.addEventListener(`click`,e=>{let t=e.target.closest(`[data-consent]`)?.dataset.consent;if(t===`accept`)E2(!0);else if(t===`reject`)E2(!1);else if(t===`save`)E2(x2.querySelector(`#consent-stats`).checked);else if(t===`close`)D2();else if(t===`more`){let e=x2.querySelector(`.consent__options`);e.hidden=!e.hidden,x2.querySelector(`.consent__more`).setAttribute(`aria-expanded`,!e.hidden)}}),x2.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),D2())}),document.body.prepend(x2),x2.offsetHeight,x2.classList.add(`is-open`)}function k2(){let e=zi();return e&&m2(e.stats),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-cookie-settings]`);t&&(S2=t,O2({panel:!0}),x2.focus({preventScroll:!0}))}),{ask:()=>!zi()&&O2()}}var A2=()=>x2&&C2(w2());function j2(e){let{lang:t,page:n,slug:r}=G1(e);pa(t);let i=e=>`${e} - ${ta.fullName}`,a=ra.findIndex(e=>e.slug===r);if(n===`project`&&a>=0){let e=ra[a];return{name:`project`,slug:r,html:ev(e,ra[(a+1)%ra.length]),title:i(e.name)}}let o={home:()=>({html:C0(),title:`${ta.fullName} | ${ta.descriptor}`}),studio:()=>({html:N0(),title:i(X.titles.studio)}),services:()=>({html:F0(),title:i(X.titles.services)}),lab:()=>({html:R0(),title:i(X.titles.lab)}),contact:()=>({html:B0(),title:i(X.titles.contact)}),projects:()=>({html:H0(),title:i(X.titles.projects)}),privacy:()=>({html:tv(),title:i(X.titles.privacy)})};return o[n]?{name:n,...o[n]()}:{name:`notfound`,html:nv(),title:i(X.titles.notFound)}}function M2(e){let t=j2(e),{lang:n,page:r,slug:i}=G1(e);return t.meta=av(r,n,i),pa(n),t}function N2({title:e,description:t,canonical:n,alternates:r,noindex:i}){document.title=e;let a=(e,t,n)=>document.head.querySelector(e)?.setAttribute(t,n);a(`meta[name="description"]`,`content`,t),a(`link[rel="canonical"]`,`href`,n),a(`link[hreflang="en"]`,`href`,r.en),a(`link[hreflang="it"]`,`href`,r.it),a(`link[hreflang="x-default"]`,`href`,r.en),a(`meta[property="og:title"]`,`content`,e),a(`meta[property="og:description"]`,`content`,t),a(`meta[property="og:url"]`,`content`,n);let o=document.head.querySelector(`meta[name="robots"]`);i&&!o?document.head.insertAdjacentHTML(`beforeend`,`<meta name="robots" content="noindex" />`):i||o?.remove()}var P2=class{constructor(e,t){this.engine=e,this.container=t,this.path=null,this.busy=!1,history.scrollRestoration=`manual`,addEventListener(`popstate`,()=>this.render(location.pathname)),document.addEventListener(`click`,e=>this.onClick(e))}onClick(e){if(e.target.closest(`[data-top]`))return this.engine.lenis.scrollTo(0,{duration:1.6});let t=e.target.closest(`a`);if(!t||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;if(t.dataset.anchor)return e.preventDefault(),this.engine.lenis.scrollTo(`#${t.dataset.anchor}`,{duration:1.6,offset:-40});let n=t.getAttribute(`href`);n?.startsWith(`/`)&&!t.hasAttribute(`download`)&&(e.preventDefault(),this.go(n))}async refresh(){if(this.busy||!this.path)return;this.busy=!0;let e=this.engine.lenis.scroll;await this.render(this.path,{immediate:!0}),this.engine.lenis.scrollTo(e,{immediate:!0,force:!0}),this.busy=!1}async go(e){this.busy||e===this.path||(this.busy=!0,history.pushState({},``,e),await this.render(e),this.busy=!1)}async render(e,{immediate:t=!1}={}){let n=M2(e);this.path=e;let r=this.container.firstElementChild;r&&await Y.to(r,{opacity:0,duration:.3});let i=document.createElement(`div`);i.className=`page page--${n.name}`,i.innerHTML=n.html,this.container.replaceChildren(i),this.engine.current&&(this.engine.current.active=!1);let{lenis:a}=this.engine;a.start(),a.resize(),a.scrollTo(0,{immediate:!0,force:!0}),N2(n.meta),document.body.dataset.route=n.name,document.body.classList.remove(`menu-open`),document.body.classList.toggle(`is-dark`,uv(n.name)),Ev(n),A2(),t||h2(e);let o=new s2(this.engine);o.mount(i),Y.fromTo(i,{opacity:0},{opacity:1,duration:.8,delay:.35}),this.engine.frame.scroll=0,this.engine.show(o,{immediate:t}),await document.fonts.ready,this.engine.current===o&&([`is-dark`,`is-dark-bottom`].forEach(e=>document.body.classList.toggle(e,uv(n.name))),o.attach(),this.engine.background.setPage(n.name,i,{immediate:t}),a.resize(),W_.refresh())}};Y.registerPlugin(Py);var F2=`#171717`,I2=`#f2f1ed`,L2=[`....########....`,`..############..`,`.##############.`,`.##############.`,`################`,`################`,`################`,`################`,`################`,`################`,`#########oo#####`,`.####ooooo#####.`,`.##############.`,`..############..`,`....########....`],R2=[`oooooooooooooooo`,`.owoooooooowooo.`,`.oowooo..oowooo.`,`..oooo....oooo..`],z2=(e,t,n=0)=>e.flatMap((e,r)=>[...e].map((e,i)=>t[e]?`<rect x="${i}" y="${r+n}" width="1.03" height="1.03" fill="${t[e]}"/>`:``)).join(``),B2=()=>`
<svg class="quip__face" viewBox="0 -1 16 17" shape-rendering="crispEdges" aria-hidden="true">
  <g data-face>${z2(L2,{"#":mi,o:F2})}</g>
  <g data-eyes><rect x="4" y="5" width="2" height="2" fill="${F2}"/><rect x="10" y="5" width="2" height="2" fill="${F2}"/></g>
  <g data-glasses>${z2(R2,{o:F2,w:I2},4)}</g>
</svg>`;function V2(e){let t=e.querySelector(`.quip__face`).getBoundingClientRect(),n=e.getBoundingClientRect(),r=t.left+t.width/2-n.left,i=t.top+t.height/2-n.top;for(let t=0;t<36;t++){let n=e.appendChild(document.createElement(`i`));n.className=`quip__bit`;let a=6+t%3*4;Object.assign(n.style,{left:`${r}px`,top:`${i}px`,width:`${a}px`,height:`${a}px`,background:[hi,gi,mi,I2][t%4]});let o=t/36*Math.PI*2+Y.utils.random(-.15,.15),s=Y.utils.random(110,260);Y.to(n,{x:Math.cos(o)*s,y:Math.sin(o)*s+60,rotation:Y.utils.random(-180,180),opacity:0,duration:Y.utils.random(.8,1.3),ease:`power3.out`,onComplete:()=>n.remove()})}}function H2(e){let t=t=>e.querySelector(t),n=t(`.quip__line`),r=n.textContent,i=Y.timeline();return i.fromTo(e,{scale:.6,rotation:-4},{scale:1,rotation:0,duration:.45,ease:`back.out(2.2)`}).fromTo(t(`[data-face]`),{scale:0,transformOrigin:`50% 50%`},{scale:1,duration:.5,ease:`steps(6)`},.1).fromTo(t(`[data-eyes]`),{opacity:0},{opacity:1,duration:.1},.55).fromTo(n,{opacity:0},{opacity:1,duration:.1},.5).to(n,{duration:1,scrambleText:{text:r,chars:`▓▒░#@$%&`,speed:.6},ease:`none`},.5).fromTo(t(`[data-glasses]`),{y:-14,opacity:0},{y:0,opacity:1,duration:.8,ease:`steps(9)`},1.45).to(t(`.quip__face`),{y:6,duration:.07,yoyo:!0,repeat:1},2.25).fromTo(t(`.quip__punch`),{opacity:0,y:18},{opacity:1,y:0,duration:.35,ease:`power3.out`},2.35).add(()=>V2(e),2.4).fromTo(t(`.quip__maybe`),{opacity:0,scale:0,rotation:-25},{opacity:1,scale:1,rotation:-6,duration:.55,ease:`elastic.out(1.2, 0.5)`},3.7).fromTo(t(`.quip__close`),{opacity:0},{opacity:1,duration:.3},3.2),i}function U2(e,t,n=da){let r=document.createElement(`dialog`);r.className=`quip`,r.setAttribute(`aria-label`,`${e}: ${n.line} ${n.punch} ${n.maybe}`),r.setAttribute(`data-lenis-prevent`,``),r.innerHTML=`
    ${B2()}
    <p class="quip__label">${e}${n===da?`?`:``}</p>
    <p class="quip__line">${n.line}</p>
    <p class="quip__punch">${n.punch} <span class="quip__maybe">${n.maybe}</span></p>
    <button type="button" class="quip__close" autofocus>${n.close}</button>`,document.body.appendChild(r);let i=null,a=()=>r.close();r.addEventListener(`close`,()=>{i?.kill(),Y.killTweensOf(r.querySelectorAll(`*`)),removeEventListener(`popstate`,a),r.remove(),t.start()}),r.addEventListener(`click`,e=>{let t=r.getBoundingClientRect(),n=e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom;(e.target.closest(`.quip__close`)||e.target===r&&n)&&a()}),addEventListener(`popstate`,a),t.stop(),r.showModal(),D1.reducedMotion||(i=H2(r))}function W2(e){document.addEventListener(`click`,t=>{let n=t.target.closest(`[data-quip]`);n&&U2(n.dataset.quip,e.lenis)}),document.addEventListener(`click`,t=>{let n=t.target.closest(`a[href]`);if(!n||t.metaKey||t.ctrlKey||t.shiftKey||t.button!==0)return;let r=new URL(n.href,location.href).pathname.replace(/\/$/,``).split(`/`).pop(),i=ra.find(e=>e.soon&&e.slug===r);i&&(t.preventDefault(),t.stopImmediatePropagation(),U2(i.name,e.lenis,fa))},!0)}var G2=class{constructor(e){this.element=document.createElement(`canvas`),this.element.className=`bg__particles`,e.appendChild(this.element),this.ctx=this.element.getContext(`2d`)}resize(e,t){let n=Math.min(window.devicePixelRatio||1,D1.low?1:ki.maxDpr);this.element.width=Math.round(e*n),this.element.height=Math.round(t*n),this.ctx.setTransform(n,0,0,n,0,0),this.width=e,this.height=t}clear(){this.ctx.clearRect(0,0,this.width,this.height)}drawComposition(e,t){let n={ink:new Path2D,chalk:new Path2D,tint:new Path2D};for(let r of e.fields)r.draw(n,t,e.assembleOf(r.section));let{ctx:r}=this;r.fillStyle=I1(`ink`,!1),r.fill(n.ink),r.fillStyle=I1(`ink`,!0),r.fill(n.chalk),t.hover.color&&(r.fillStyle=t.hover.color,r.fill(n.tint)),e.pixels.draw(r,t,e.assembleOf)}static grain(e=160){let t=Object.assign(document.createElement(`canvas`),{width:e,height:e}),n=t.getContext(`2d`),r=n.createImageData(e,e);for(let e=0;e<r.data.length;e+=4){let t=Math.random()>.5?255:0;r.data.set([t,t,t,Math.random()*12],e)}return n.putImageData(r,0,0),t.toDataURL()}};function K2(e,t){let n=1-t,r=n*n*n,i=3*n*n*t,a=3*n*t*t,o=t*t*t;return[r*e[0][0]+i*e[1][0]+a*e[2][0]+o*e[3][0],r*e[0][1]+i*e[1][1]+a*e[2][1]+o*e[3][1]]}var q2=class{constructor({points:e,width:t,amplitude:n,depth:r=1,seed:i=1,section:a=0,flip:o=!1},s,c){Object.assign(this,{width:t,amplitude:n,depth:r,seed:i,section:a});let l=0,u=K2(e,0);for(let t=1;t<=24;t++){let n=K2(e,t/24);l+=Math.hypot(n[0]-u[0],n[1]-u[1]),u=n}let d=this.cols=Math.max(8,Math.round(l/s)),f=this.rows=Math.max(5,Math.round(t/s)),p=d*f;this.spine=new Float32Array(d*5);let m=1/0,h=-1/0;for(let t=0;t<d;t++){let n=t/(d-1),[r,i]=K2(e,n),[a,o]=K2(e,Math.max(0,n-.01)),[s,c]=K2(e,Math.min(1,n+.01)),l=Math.hypot(s-a,c-o)||1,u=.28+.72*Math.sin(Math.PI*(n*.86+.07));this.spine.set([r,i,-(c-o)/l,(s-a)/l,u],t*5),m=Math.min(m,i),h=Math.max(h,i)}let g=t+n*3;this.minY=m-g,this.maxY=h+g,this.anchor=(m+h)/2,this.radius=new Float32Array(p),this.random=new Float32Array(p),this.offset=new Float32Array(p*2);for(let e=0;e<d;e++){let t=e/(d-1),n=j1(k1(t*5))*j1(k1((1-t)*5));for(let r=0;r<f;r++){let a=e*f+r,s=r/(f-1),l=(o?s:1-s)**1.55*(.25+.75*n)*(.72+.28*Math.sin(t*8.5+s*3.6+i));this.radius[a]=c*Math.sqrt(k1(l))*(r%2&&e%2?.92:1),this.random[a]=P1(a+i*53)}}}draw(e,t,n){if(n<=.001||t.alpha<=.001)return;let r=N1(this.anchor,this.depth,t)-this.anchor;if(this.maxY+r<-40||this.minY+r>t.h+40)return;let{cols:i,rows:a,spine:o,radius:s,random:c,offset:l,width:u,seed:d}=this,f=t.phase+d*1.7,p=this.amplitude*(1+ki.halftone.scrollSwell*Math.sin(t.scroll*.0021+d*2.3)),{cursor:m,hover:h,bursts:g,keepouts:_}=t,v=M1(ki.cursor.damping,t.dt),y=ki.cursor.radius,b=ki.halftone.keepout,x=_.filter(e=>e.bottom+b>this.minY+r&&e.top-b<this.maxY+r);for(let d=0;d<i;d++){let _=d/(i-1),[S,C,w,T,E]=[o[d*5],o[d*5+1],o[d*5+2],o[d*5+3],o[d*5+4]];if(S<-u*1.5||S>t.w+u*1.5)continue;let D=k1(n*1.8-_*.8);if(D<=0)continue;let O=_*7.2+f,k=_*14.5-f*.6;for(let n=0;n<a;n++){let i=d*a+n,o=s[i]*D*t.alpha;if(o<.3)continue;let f=n/(a-1),_=(Math.sin(O+f*2.4)+.35*Math.sin(k-f*3.1))*p,A=(f-.5)*u*E+_*(.45+.55*f),j=S+w*A,M=C+T*A+r;if(M<-40||M>t.h+40||j<-40||j>t.w+40)continue;let N=m.nx*ki.cursor.drift*m.strength*(.4+f),P=m.ny*ki.cursor.drift*m.strength*(.4+f)*.6,F=!1;if(m.strength>.01){let e=j-m.x,t=M-m.y,n=e*e+t*t;if(n<y*y){let r=Math.sqrt(n)||1,i=(1-r/y)**2*ki.cursor.strength*m.strength;N+=e/r*i,P+=t/r*i}}if(h.amount>.01){let e=L1(j,M,h.rect,ki.hover.reach,ki.hover.strength*h.amount);e&&(N+=e[0],P+=e[1],F=c[i]<.55)}for(let e of g){let t=L1(j,M,e.rect,150,48*e.strength);t&&(N+=t[0],P+=t[1])}t.reduced||(l[i*2]+=(N-l[i*2])*v,l[i*2+1]+=(P-l[i*2+1])*v,j+=l[i*2],M+=l[i*2+1]);for(let e of x)if(j>e.left-b&&j<e.right+b&&M>e.top-b&&M<e.bottom+b){let t=Math.max(e.left-j,0,j-e.right),n=Math.max(e.top-M,0,M-e.bottom);o*=k1(Math.hypot(t,n)/b)**1.5}if(o<.3)continue;let I=M>t.boundary-c[i]*t.band,L=F?e.tint:I?e.chalk:e.ink;o<1.05?L.rect(j-o,M-o,o*1.8,o*1.8):(L.moveTo(j+o,M),L.arc(j,M,o,0,O1))}}}},J2=(e,t={},n)=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return n?.appendChild(r),r};function Y2(e,t,n){let r=e*(1-t);if(n>=360){let t=(e,t)=>`M${e} 0A${e} ${e} 0 1 ${t} ${-e} 0A${e} ${e} 0 1 ${t} ${e} 0Z`;return t(e,1)+(r<1?``:t(r,0))}let i=Math.min(n,359.8)*Math.PI/180,a=+(n>180),o=(e,t)=>`${(Math.cos(t)*e).toFixed(1)} ${(Math.sin(t)*e).toFixed(1)}`;return r<1?`M0 0L${o(e,0)}A${e} ${e} 0 ${a} 1 ${o(e,i)}Z`:`M${o(e,0)}A${e} ${e} 0 ${a} 1 ${o(e,i)}L${o(r,i)}A${r} ${r} 0 ${a} 0 ${o(r,0)}Z`}var X2=class{constructor(e,t){this.items=e.map(e=>{let n=J2(`g`,{display:`none`},t),r=J2(`path`,{},n),i=e.dots?J2(`path`,{fill:`url(#bg-dots)`},n):null;return{...e,group:n,path:r,texture:i,ox:0,oy:0,tilt:0,tint:0,d:``,fill:``}})}update(e,t){let n=e.reduced?1:M1(ki.motion.damping,e.dt),{cursorShift:r,cursorTilt:i,hoverPush:a,scrollSpin:o,tint:s}=ki.shapes;for(let c of this.items){let l=t(c.section),u=c.scrolled,d=u&&!e.reduced?k1(e.scroll/(e.h*ki.shapes.scrollRange)):0,f=d*d*(3-2*d),p=c.x+(u?.dx??0)*f,m=c.y+(u?.dy??0)*f,h=c.r*(1+((u?.scale??1)-1)*f),g=N1(m,c.depth??1,e);if(!(l>.001&&g>-c.r*1.8&&g<e.h+c.r*1.8)){c.shown!==!1&&c.group.setAttribute(`display`,`none`),c.shown=!1;continue}c.shown||c.group.removeAttribute(`display`),c.shown=!0;let _=0,v=0,y=0,b=0;if(!e.reduced){let t=r*((c.depth??1)-.55)*e.cursor.strength;_=e.cursor.nx*t,v=e.cursor.ny*t,y=e.cursor.nx*i*(c.spin>=0?1:-1)*e.cursor.strength}if(e.hover.amount>.01){let{rect:t}=e.hover,n=p-(t.left+t.right)/2,r=g-(t.top+t.bottom)/2,i=Math.hypot(n,r)||1,o=k1(1-i/(Math.max(e.w,e.h)*.9))*e.hover.amount;_+=n/i*a*o,v+=r/i*a*o,b=k1(o*2.2)*s}c.ox+=(_-c.ox)*n,c.oy+=(v-c.oy)*n,c.tilt+=(y-c.tilt)*n,c.tint+=(b-c.tint)*n;let x=e.reduced?0:e.scroll-(c.y-e.h/2),S=e.reduced?0:Math.sin(e.time*.22+c.y*.01)*2.2,C=c.start+x*o*(c.spin??1)+(u?.turn??0)*f+c.tilt+S-(1-l)*55,w=u||c.sweep>=359||e.reduced?1:1+.1*Math.sin(x*.0042),T=c.sweep+((u?.sweep??c.sweep)-c.sweep)*f,E=Math.round(T*(.35+.65*l)*w),D=Y2(Math.round(h),c.thickness,E);D!==c.d&&(c.d=D,c.path.setAttribute(`d`,D),c.texture?.setAttribute(`d`,D));let O=I1(c.color,g>e.boundary-e.band*.45),k=c.tint>.01&&e.hover.color?F1(O,e.hover.color,c.tint):O;k!==c.fill&&c.path.setAttribute(`fill`,c.fill=k);let A=.84+.16*l;c.group.setAttribute(`transform`,`translate(${(p+c.ox).toFixed(1)} ${(g+c.oy).toFixed(1)}) rotate(${C.toFixed(2)}) scale(${A.toFixed(3)})`),c.group.setAttribute(`opacity`,k1(l*1.6).toFixed(3))}}},Z2={cross:[[-3.9,-3.9,1.9],[2.2,-3.9,1.8],[-2.2,-2.2,1.1],[1.2,-2.2,1.05],[-1.15,-1.15,2.35],[-2.2,1.2,1.1],[1.2,1.2,1.05],[-3.3,2.3,1.15],[2.2,2.2,1.15]],stairs:[[-2,.7,1.35],[-.65,-.35,1.35],[.7,-1.4,1.35],[2.05,-2.45,1.35]],steps:[[-1.5,-1.4,.85],[-.7,-.6,1.15],[.45,.45,.85],[-1.9,1.25,.8]],checker:[[-2,-2,1],[0,-2,1],[-1,-1,1],[1,-1,1],[-2,0,1],[0,0,1],[1,1,1]],plus:[[-.5,-2.7,1],[-.5,-1.6,1],[-2.7,-.5,1],[-1.6,-.5,1],[-.5,-.5,1],[.6,-.5,1],[1.7,-.5,1],[-.5,.6,1],[-.5,1.7,1]],single:[[-.5,-.5,1]]},Q2=class{constructor(e){this.clusters=e.map((e,t)=>({...e,pixels:Z2[e.pattern].map(([e,n,r],i)=>{let a=Math.atan2(n+r/2,e+r/2)+(P1(t*31+i)-.5)*1.6,o=.4+P1(t*17+i*5)*.9;return{x:e,y:n,size:r,dx:Math.cos(a)*o,dy:Math.sin(a)*o,ox:0,oy:0}})}))}draw(e,t,n){let r=M1(.09,t.dt),{disperse:i,radius:a}=ki.pixels;for(let o of this.clusters){let s=n(o.section),c=N1(o.y,o.depth??1,t),l=o.cell*6+i*3;if(s<=.001||c<-l||c>t.h+l)continue;let u=0;t.cursor.strength>.01&&(u=k1(1-Math.hypot(t.cursor.x-o.x,t.cursor.y-c)/(a+o.cell*2))*t.cursor.strength);let d=null;t.hover.amount>.01&&(d=L1(o.x,c,t.hover.rect,220,60*t.hover.amount));for(let n of o.pixels){let a=t.reduced?0:u*i+(1-s)*i*2.6,l=n.dx*a+(d?d[0]:0),f=n.dy*a+(d?d[1]:0);n.ox+=(l-n.ox)*(t.reduced?1:r),n.oy+=(f-n.oy)*(t.reduced?1:r);let p=n.size*o.cell*(.4+.6*s),m=o.x+n.x*o.cell+n.ox,h=c+n.y*o.cell+n.oy,g=t.keepouts.some(e=>m<e.right&&m+p>e.left&&h<e.bottom&&h+p>e.top);e.globalAlpha=t.alpha*k1(s*1.4)*(g?.18:1),e.fillStyle=I1(o.color,h>t.boundary-t.band*.45),e.fillRect(m,h,p,p)}}e.globalAlpha=1}},$2={fill:`none`,stroke:`currentColor`,"stroke-width":1};function e4(e,t){switch(e.type){case`curve`:return J2(`path`,$2,t);case`circle`:return J2(`circle`,{...$2,r:e.r},t);case`dotted`:{let n=e.sweep/180*Math.PI*e.r,r=e.sweep*Math.PI/180,i=`M${e.r} 0A${e.r} ${e.r} 0 ${+(e.sweep>180)} 1 ${Math.cos(r)*e.r} ${Math.sin(r)*e.r}`;return J2(`path`,{...$2,d:i,"stroke-width":e.weight??4,"stroke-linecap":`round`,"stroke-dasharray":`0.1 ${Math.max(9,n/44)}`},t)}case`plus`:case`target`:{let n=e.size,r=e.type===`target`?`M${n*.58} 0a${n*.58} ${n*.58} 0 1 1 ${-n*1.16} 0a${n*.58} ${n*.58} 0 1 1 ${n*1.16} 0`:``,i=J2(`path`,{...$2,d:`M${-n} 0H${n}M0 ${-n}V${n}${r}`},t);return e.node&&J2(`circle`,{r:2.6,fill:`currentColor`},t),i}case`grid`:{let n=``;for(let t=0;t<e.rows;t++)for(let r=0;r<e.cols;r++)n+=`M${r*e.gap} ${t*e.gap}h.01`;return J2(`path`,{...$2,d:n,"stroke-width":3,"stroke-linecap":`round`},t)}}}var t4=class{constructor(e,t){this.items=e.map(e=>{let n=J2(`g`,{display:`none`},t);return{...e,group:n,node:e4(e,n),ox:0,oy:0,color:``}})}update(e,t){let n=e.reduced?1:M1(ki.motion.damping,e.dt),{bend:r}=ki.lines;for(let i of this.items){let a=t(i.section),o=i.depth??1,s=N1(i.y,o,e),c=i.type===`curve`?Math.abs(i.y2-i.y)+120:(i.r??90)+90;if(!(a>.001&&s>-c*1.5&&s<e.h+c*1.5)){i.shown!==!1&&i.group.setAttribute(`display`,`none`),i.shown=!1;continue}i.shown||i.group.removeAttribute(`display`),i.shown=!0;let l=e.reduced?0:e.cursor.strength;if(i.type===`curve`){let t=N1(i.y2,o,e),c=(i.x+i.x2)/2,u=(s+t)/2,d=k1(1-Math.hypot(e.cursor.x-c,e.cursor.y-u)/520)*l;i.ox+=((e.cursor.x-c)*d*.35-i.ox)*n,i.oy+=((e.cursor.y-u)*d*.35-i.oy)*n;let f=c+(i.bendX??0)+k1(i.ox,-r*2,r*2),p=u+(i.bendY??0)+k1(i.oy,-r*2,r*2);i.node.setAttribute(`d`,`M${i.x} ${s.toFixed(1)}Q${f.toFixed(1)} ${p.toFixed(1)} ${i.x2} ${t.toFixed(1)}`),i.node.setAttribute(`pathLength`,1),i.node.setAttribute(`stroke-dasharray`,`${a.toFixed(3)} 1`)}else{i.ox+=(e.cursor.nx*r*.45*l-i.ox)*n,i.oy+=(e.cursor.ny*r*.45*l-i.oy)*n;let t=i.type===`grid`?0:(e.reduced?0:(e.scroll-i.y)*.03)+(i.start??0)+(1-a)*40;i.group.setAttribute(`transform`,`translate(${(i.x+i.ox).toFixed(1)} ${(s+i.oy).toFixed(1)}) rotate(${t.toFixed(2)}) scale(${(.7+.3*a).toFixed(3)})`)}let u=I1(`ink`,s>e.boundary-e.band*.45);u!==i.color&&i.group.setAttribute(`color`,i.color=u),i.group.setAttribute(`opacity`,(k1(a)*(i.opacity??.85)).toFixed(3))}}},n4=`.card, .index a, .case [data-gl-image], .case__next, [data-pixels]`,r4=class{constructor(e){this.colorOf=e,this.target={x:innerWidth/2,y:innerHeight/2,on:0},this.state={x:innerWidth/2,y:innerHeight/2,nx:0,ny:0,strength:0},this.hover={element:null,amount:0,color:null,rect:{left:0,top:0,right:0,bottom:0}},this.active=null;let t=e=>Object.assign(this.target,{x:e.clientX,y:e.clientY,on:1}),n=()=>this.target.on=0;addEventListener(`pointermove`,t,{passive:!0}),addEventListener(`pointerdown`,t,{passive:!0}),addEventListener(`pointerup`,e=>e.pointerType!==`mouse`&&n(),{passive:!0}),addEventListener(`pointercancel`,n,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,n),document.addEventListener(`pointerover`,e=>this.pick(e.target.closest(n4))),document.addEventListener(`focusin`,e=>this.pick(e.target.closest(n4))),document.addEventListener(`focusout`,()=>this.pick(null))}pick(e){if(e===this.active||(this.active=e,!e))return;this.hover.element=e;let t=e.dataset.card??e.dataset.glImage?.split(`:`)[0]??e.getAttribute(`href`)?.split(`/`).pop();this.hover.color=this.colorOf(t)}update(e){let t=M1(.14,e),n=this.state;n.x+=(this.target.x-n.x)*t,n.y+=(this.target.y-n.y)*t,n.strength+=(this.target.on-n.strength)*M1(.06,e),n.nx+=((this.target.x/innerWidth-.5)*2-n.nx)*M1(.05,e),n.ny+=((this.target.y/innerHeight-.5)*2-n.ny)*M1(.05,e);let r=+!!this.active?.isConnected;if(this.hover.amount+=(r-this.hover.amount)*M1(.07,e),this.hover.element?.isConnected){let e=this.hover.element.getBoundingClientRect();Object.assign(this.hover.rect,{left:e.left,top:e.top,right:e.right,bottom:e.bottom})}}},i4=class{constructor(e){this.night=J2(`g`,{fill:ki.colors.night,display:`none`},e),this.blocks=J2(`path`,{},this.night),this.solid=J2(`rect`,{x:0,y:-1},this.night),this.flood={value:0},this.dark=!1,this.footerTop=1/0,this.boundary=1/0}resize(e,t){let{block:n,band:r}=ki.footer;this.height=t,this.band=Math.round(t*r);let i=Math.ceil(this.band/n),a=``;for(let t=0;t<i;t++){let r=(1-t/i)**1.7;for(let i=0;i*n<e;i++)P1(i*97+t*13)<r&&(a+=`M${i*n} ${-(t+1)*n}h${n+.5}v${n+.5}h${-n-.5}z`)}this.blocks.setAttribute(`d`,a),this.solid.setAttribute(`width`,e),this.solid.setAttribute(`height`,t+this.band*2)}setPage(e,t,{immediate:n,changed:r}){this.footerTop=t,this.dark=e,r&&(!n&&this.boundary<this.height+this.band&&(this.flood.value=Math.min(1,(this.height+this.band-this.boundary)/(this.height+this.band*2))),Y.to(this.flood,{value:+!!e,duration:n?0:ki.footer.floodDuration,ease:`power2.inOut`,overwrite:!0}))}update(e){let t=this.footerTop-e,n=this.height+this.band-(this.height+this.band*2)*this.flood.value,r=this.flood.value>1e-4?Math.min(t,n):t;if(r-this.band<this.height){let e=Math.max(r,-this.band);this.night.removeAttribute(`display`),this.night.setAttribute(`transform`,`translate(0 ${e.toFixed(1)})`)}else this.night.setAttribute(`display`,`none`);return document.body.classList.toggle(`is-dark`,this.dark||t<this.height*.12),document.body.classList.toggle(`is-dark-bottom`,this.dark||t<this.height-70),document.body.classList.toggle(`at-footer`,t<this.height*.5),this.boundary=r,r}};function a4(e,t){let{w:n,S:r,device:i}=t,a=i===`mobile`,o=ki.shapes.scale[i],s,c,l=1,u=e=>e*n,d=e=>s.top+e*s.height,f=e=>a?e+(e<.5?-.12:.12):e,p=(t,n)=>e[t].push({section:c,...n}),m={mobile:a,use(e,t,n=!1){return s=e,c=t,l=n?-1:1,m},x:e=>l<0?1-e:e,arc(e,t,n,i,{thickness:a=.42,start:s=0,sweep:c=180,depth:h=.86,spin:g=1,dots:_=!1,scrolled:v}={}){let y={x:u(f(m.x(e))),y:d(t)};p(`shapes`,{...y,r:n*r*o,color:i,thickness:a,sweep:c,depth:h,dots:_,scrolled:v&&{...v,dx:v.x===void 0?0:u(m.x(v.x))-y.x,dy:v.y===void 0?0:d(v.y)-y.y},start:l<0?180-s-c:s,spin:g*l})},wave(t,n,i,{depth:o=1,flip:s=!1}={}){p(`fields`,{points:t.map(([e,t])=>[u(m.x(e)),d(t)]),width:n*r*(a?1.15:1),amplitude:i*r,depth:o,flip:s,seed:e.fields.length+1})},pixels(e,t,n,i,a=`ink`,s=1.1){p(`pixels`,{pattern:e,x:u(m.x(t)),y:d(n),cell:Math.max(5,i*r*o),color:a,depth:s})},grid(e,t,n=5,r=4,i=1.06){let o=a?11:18;p(`lines`,{type:`grid`,x:u(m.x(e))-(l<0?(n-1)*o:0),y:d(t),cols:a?Math.min(n,4):n,rows:r,gap:o,depth:i})},plus(e,t,n=11,r=!1){p(`lines`,{type:`plus`,x:u(m.x(e)),y:d(t),size:r?n*2.6:n,node:r,depth:1.14,opacity:r?.5:.85})},target(e,t,n=17){p(`lines`,{type:`target`,x:u(m.x(e)),y:d(t),size:n,depth:1.1})},circle(e,t,n){p(`lines`,{type:`circle`,x:u(m.x(e)),y:d(t),r:n*r,depth:.93,opacity:.45})},dotted(e,t,n,i,a,o=4){p(`lines`,{type:`dotted`,x:u(m.x(e)),y:d(t),r:n*r,sweep:a,weight:o,depth:.95,start:l<0?180-i-a:i})},curve(e,t,n,i,a=0,o=0){p(`lines`,{type:`curve`,x:u(m.x(e)),y:d(t),x2:u(m.x(n)),y2:d(i),bendX:a*r*l,bendY:o*r,depth:1,opacity:.55})}};return m}var o4=(e,{raisedTitle:t=!1,portrait:n=!1}={})=>{e.arc(.99,-.03,.23,`lime`,{thickness:.36,start:25,sweep:245,depth:.82}),e.arc(-.012,n&&!e.mobile?1.1:.99,.19,`orange`,{thickness:.47,start:270,sweep:90,depth:.9,spin:-1,scrolled:n?{y:1.2,turn:-55}:void 0}),e.arc(1.01,1.04,.17,`violet`,{thickness:.55,start:180,sweep:90,depth:1.04,dots:!0,scrolled:n?{x:e.mobile?.8:.885,y:1.16,scale:.65,sweep:360}:void 0}),e.pixels(`cross`,.135,.22,.019,`violet`),e.pixels(`steps`,.085,.7,.012),e.pixels(`single`,.87,.74,.008),e.wave([[.5,.25],[.66,-.02],[.82,.36],[1.12,.17]],.17,.016,{depth:.94}),e.wave([[-.1,.72],[.12,.6],[.2,1.05],[.52,1.03]],.18,.02),e.wave([[1.12,.78],[.78,.8],[.86,1.12],[.45,1.2]],.13,.022,{depth:1.05,flip:!0}),e.target(.25,.11),e.grid(.018,.14,4,6),e.curve(-.01,.36,.2,.06,.06,.07),t&&e.mobile||e.plus(.43,.2),e.plus(.915,.62),e.dotted(.99,.86,.17,180,100),e.grid(.69,.84,7,4)},s4=[e=>{e.arc(1,.16,.15,`lime`,{thickness:.4,start:90,sweep:200}),e.plus(.09,.84,18,!0),e.grid(.035,.1,5,4),e.pixels(`steps`,.43,.1,.009)},e=>{e.arc(1.005,.93,.2,`orange`,{thickness:.46,start:180,sweep:90,spin:-1}),e.pixels(`stairs`,.065,.86,.012),e.circle(.95,.12,.1),e.plus(.42,.08),e.plus(.1,.12)},e=>{e.pixels(`cross`,.945,.2,.015,`violet`),e.dotted(0,.2,.13,270,170),e.curve(.02,.96,.4,.84,0,.1),e.grid(.03,.78,4,5),e.target(.93,.88)},e=>{e.pixels(`stairs`,.945,.8,.021,`lime`),e.arc(-.015,.96,.12,`violet`,{thickness:1,start:270,sweep:90,dots:!0}),e.grid(.1,.07,6,4),e.plus(.955,.1),e.circle(0,.3,.07)},e=>{e.arc(-.025,.2,.15,`orange`,{thickness:.34,start:285,sweep:150}),e.target(.955,.16),e.curve(.99,.55,.86,.98,-.08,0),e.pixels(`checker`,.07,.86,.01),e.plus(.44,.92,18,!0)},e=>{e.arc(1.05,.72,.2,`violet`,{thickness:.3,start:110,sweep:150,spin:-1}),e.pixels(`steps`,.06,.17,.016,`lime`),e.grid(.035,.82,5,4),e.dotted(.9,.12,.09,20,220,3),e.pixels(`single`,.45,.84,.008)},e=>{e.arc(1.01,-.02,.17,`lime`,{thickness:1,start:90,sweep:90}),e.pixels(`plus`,.06,.82,.011,`orange`),e.circle(.04,.12,.09),e.plus(.955,.86,18,!0),e.grid(.4,.9,4,3)},e=>{e.arc(.99,1.02,.14,`orange`,{thickness:.62,start:180,sweep:180}),e.pixels(`checker`,.065,.16,.012,`violet`),e.target(.07,.85),e.curve(.84,.02,1.01,.3,-.05,.05)}],c4=[e=>e.wave([[1.1,.8],[.74,.74],[.34,1.22],[-.1,1.02]],.15,.022),e=>e.wave([[-.1,.9],[.1,.8],[.16,1.12],[.42,1.12]],.14,.018,{flip:!0}),e=>e.wave([[1.1,.62],[.82,.96],[.42,.82],[-.1,1.18]],.17,.026,{flip:!0}),e=>e.wave([[1.1,.88],[.86,.9],[.9,1.18],[.56,1.08]],.15,.016),e=>e.wave([[-.1,.76],[.28,.78],[.6,1.24],[1.1,.94]],.16,.024)];function l4(e,t){let n=0,r=0;t.forEach((t,i)=>{if(t.kind===`hero`){let n=t.element.classList.contains(`hero--services`);o4(e.use(t,i),{raisedTitle:n,portrait:!n})}else t.kind===`statement`?(e.use(t,i,r%2==1),r%2==0?(e.pixels(`stairs`,.935,.74,.015,`lime`),e.wave([[-.1,.98],[.3,.68],[.68,1.22],[1.1,.86]],.16,.028),e.curve(.07,.14,.2,.06),e.plus(.13,.84),e.plus(.86,.46,18,!0)):(e.arc(-.02,e.mobile?.9:.62,.19,`violet`,{thickness:.34,start:280,sweep:160}),e.pixels(`cross`,.9,.2,.013,`ink`),e.wave([[1.1,.7],[.72,1.05],[.3,.72],[-.1,1.05]],.18,.03,{flip:!0}),e.grid(.05,.12,6,5),e.target(.9,.84),e.dotted(1,.55,.14,90,160)),r++):t.kind===`showcase`?(e.use(t,i),e.pixels(`stairs`,.975,.08,.012,`lime`),e.arc(-.025,.5,.09,`violet`,{thickness:.4,start:280,sweep:160}),e.pixels(`plus`,.98,.72,.01,`orange`)):t.kind===`project`?(e.use(t,i,t.element.classList.contains(`is-left`)),s4[n%s4.length](e),c4[n%c4.length](e),n++):t.kind===`homemade`?(e.use(t,i),e.arc(-.025,.74,.15,`violet`,{thickness:.46,start:270,sweep:180}),e.pixels(`plus`,.94,.2,.012,`orange`),e.wave([[1.1,.62],[.84,1],[.6,.82],[.4,1.14]],.13,.02,{flip:!0}),e.grid(.025,.14,4,6),e.target(.94,.86)):t.kind===`more`?(e.use(t,i),e.arc(-.02,e.mobile?.16:.42,.13,`orange`,{thickness:.4,start:300,sweep:130}),e.pixels(`steps`,.87,.3,.017),e.pixels(`single`,.14,.76,.01,`violet`),e.grid(.76,.76,7,4),e.target(.1,.14),e.circle(.99,.62,.13),e.wave([[-.1,.9],[.24,.72],[.5,.98],[.8,.8]],.1,.014)):t.kind===`footer`&&u4(e.use(t,i))})}function u4(e){e.arc(.98,.16,.19,`lime`,{thickness:.34,start:70,sweep:210}),e.pixels(`cross`,.12,.26,.016,`violet`),e.arc(-.025,.66,.12,`orange`,{thickness:.46,start:270,sweep:180}),e.wave([[-.1,.12],[.2,.32],[.54,-.08],[.86,.14]],.14,.022),e.wave([[1.1,.56],[.84,.88],[.68,.5],[.52,.74]],.11,.016,{flip:!0}),e.grid(.78,.7,6,4),e.target(.34,.14),e.plus(.7,.24),e.pixels(`single`,.24,.72,.008,`lime`)}function d4(e,t){t.forEach((t,n)=>{e.use(t,n),t.kind===`hero`?(e.arc(.99,0,.19,`lime`,{thickness:.32,start:30,sweep:255,depth:.82}),e.arc(-.025,.56,.11,`orange`,{thickness:.46,start:270,sweep:180}),e.arc(1.02,.78,.15,`violet`,{thickness:.3,start:90,sweep:220,spin:-1.3}),e.mobile||(e.pixels(`cross`,.14,.17,.016,`violet`),e.grid(.018,.09,4,6)),e.pixels(`steps`,.84,.34,.011),e.wave([[.56,.18],[.7,0],[.84,.28],[1.12,.14]],.14,.016,{depth:.94}),e.wave([[-.1,.98],[.2,.82],[.54,1.14],[1.1,.9]],.17,.024),e.target(.24,.09),e.plus(.74,.12)):t.kind===`what`?(e.arc(1.03,.12,.09,`orange`,{thickness:.46,start:90,sweep:180}),e.pixels(`steps`,.035,.74,.012,`violet`),e.grid(.92,.8,4,4),e.plus(.5,.06)):t.kind===`team`?(e.wave([[-.1,.94],[.24,.7],[.6,1.18],[1.1,.86]],.15,.024),e.pixels(`stairs`,.95,.12,.012,`lime`),e.grid(.025,.66,3,6),e.target(.955,.8)):t.kind===`experience`?(e.arc(-.025,.72,.12,`violet`,{thickness:.46,start:270,sweep:180}),e.pixels(`plus`,.95,.1,.012,`orange`),e.grid(.025,.12,4,5),e.target(.95,.88)):t.kind===`education`?(e.arc(1.03,.14,.09,`orange`,{thickness:.46,start:90,sweep:180}),e.pixels(`steps`,.035,.82,.012,`lime`),e.grid(.91,.82,4,4),e.plus(.5,.06)):t.kind===`beyond`?(e.wave([[1.1,-.02],[.72,.3],[.34,-.14],[-.1,.14]],.13,.02,{flip:!0}),e.pixels(`cross`,.95,.9,.012,`violet`),e.target(.04,.9)):t.kind===`footer`&&u4(e)})}function f4(e,t){t.forEach((t,n)=>{t.kind===`hero`?o4(e.use(t,n),{raisedTitle:!0}):t.kind===`steps`?(e.use(t,n),e.arc(1.02,.12,.12,`violet`,{thickness:.34,start:100,sweep:160}),e.dotted(1,.92,.1,90,170),e.mobile||e.pixels(`cross`,.78,.12,.014,`violet`)):t.kind===`tools`?(e.use(t,n),e.arc(-.045,0,.1,`orange`,{thickness:.46,start:270,sweep:180}),e.pixels(`stairs`,.94,.12,.015,`lime`),e.wave([[-.1,.94],[.26,.8],[.7,1.16],[1.1,.9]],.15,.024),e.grid(.02,.66,3,7),e.circle(.97,.7,.1)):t.kind===`faq`?(e.use(t,n),e.arc(1.02,.1,.15,`violet`,{thickness:.34,start:100,sweep:160}),e.pixels(`cross`,.94,.62,.012,`ink`),e.wave([[1.1,.82],[.76,1.1],[.32,.8],[-.1,1]],.13,.02,{flip:!0}),e.target(.94,.84)):t.kind===`more`?(e.use(t,n),e.arc(-.02,.45,.13,`lime`,{thickness:.4,start:300,sweep:130}),e.pixels(`steps`,.86,.3,.018,`orange`),e.wave([[-.1,.9],[.24,.72],[.5,.98],[.8,.8]],.1,.014)):t.kind===`footer`&&u4(e.use(t,n))})}function p4(e,t){t.forEach((t,n)=>{t.kind===`contact`?(e.use(t,n),e.arc(1.01,.02,.17,`lime`,{thickness:.36,start:70,sweep:210}),e.arc(-.015,.99,.14,`orange`,{thickness:.47,start:270,sweep:90,spin:-1}),e.mobile||e.pixels(`cross`,.45,.1,.011,`violet`),e.pixels(`steps`,.035,.6,.012),e.wave([[.46,.06],[.62,-.04],[.76,.14],[.96,.05]],.1,.014),e.wave([[-.1,.9],[.14,.8],[.28,1.12],[.56,1]],.15,.02),e.grid(.94,.62,3,7),e.target(.48,.9),e.dotted(1,.9,.12,100,160)):t.kind===`footer`&&u4(e.use(t,n))})}function m4(e,t){t.forEach((t,n)=>{if(e.use(t,n),t.kind===`footer`)return u4(e);e.arc(1.02,.06,.14,`lime`,{thickness:.36,start:80,sweep:200}),e.mobile||e.pixels(`cross`,.9,.34,.012,`violet`)})}function h4(e,t){let[n]=t;e.use(n,0),e.arc(-.02,e.mobile?.1:.32,.2,`lime`,{thickness:.38,start:285,sweep:160}),e.arc(1,e.mobile?.98:.92,.2,`orange`,{thickness:.5,start:180,sweep:90}),e.pixels(`cross`,.87,.24,.016,`violet`),e.wave([[.58,.14],[.74,-.02],[.88,.62],[1.12,.46]],.19,.026),e.wave([[-.1,.62],[.16,.5],[.14,1.02],[.46,.96]],.18,.024),e.target(.08,.1),e.grid(.82,.62,6,5),e.grid(.07,.86,5,3),e.mobile||e.circle(.12,.56,.1),e.dotted(1,.7,.13,100,150),e.pixels(`steps`,.21,.2,.012),e.curve(.9,.04,.72,.2,.06,.04)}function g4(e,t){let n=[()=>{e.arc(-.025,.5,.12,`orange`,{thickness:.46,start:270,sweep:180}),e.pixels(`stairs`,.92,.62,.013,`lime`),e.circle(.92,.24,.08)},()=>{e.arc(1.02,.3,.14,`violet`,{thickness:.34,start:100,sweep:160}),e.mobile||(e.pixels(`checker`,.06,.2,.011),e.grid(.025,.66,3,7)),e.wave([[1.1,.55],[.86,.72],[.95,1],[.8,1.16]],.11,.016)},()=>{e.arc(-.02,.22,.12,`lime`,{thickness:.4,start:290,sweep:150}),e.pixels(`plus`,.93,.42,.011,`orange`),e.target(.07,.82),e.dotted(1,.86,.09,100,160)}],r=0;t.forEach((t,i)=>{e.use(t,i);let a=e=>t.element.classList.contains(e);a(`case__head`)?(e.arc(1,.12,.19,`lime`,{thickness:.38,start:80,sweep:200}),e.pixels(`cross`,.11,.26,.013,`violet`),e.target(.08,-.12),e.wave([[-.1,.9],[.1,.66],[.18,1.5],[.34,1.3]],.12,.016)):a(`case__step`)?n[r++%n.length]():a(`case__gallery`)?e.wave([[1.1,0],[.7,.4],[.36,.7],[-.1,.96]],.15,.022):a(`case__links`)?(e.arc(1.02,.7,.12,`violet`,{thickness:.34,start:100,sweep:160}),e.pixels(`stairs`,.06,.24,.012,`lime`)):a(`case__quote`)?(e.arc(-.01,1.05,.15,`orange`,{thickness:.55,start:270,sweep:90}),e.pixels(`steps`,.93,.14,.014,`lime`)):a(`case__next`)&&(e.wave([[1.1,0],[.7,1.2],[.36,.5],[-.1,1.4]],.13,.02),e.arc(1.02,.5,.15,`violet`,{thickness:.34,start:100,sweep:160}))})}function _4(e,t,n){let r={shapes:[],lines:[],fields:[],pixels:[]},i=a4(r,n);return t.length&&(e===`studio`?d4(i,t):e===`services`?f4(i,t):e===`contact`?p4(i,t):e===`projects`?h4(i,t):e===`privacy`?m4(i,t):e===`project`?g4(i,t):e===`notfound`?o4(i.use(t[0],0)):l4(i,t)),r}var v4=[`hero`,`statement`,`project`,`more`,`footer`,`index`,`case`,`what`,`team`,`experience`,`education`,`beyond`,`steps`,`tools`,`faq`,`contact`,`homemade`,`notice`,`labgrid`,`showcase`],y4=`[data-gl-text], .eyebrow, .rotator, .hero__hint, .project__meta, .credits, .index ul, .case .underline, .case__label, .case__type, .case__body, .case__quote, .case__links li, .case__next span, address, .footer__row, .studio__actions, .what__text, .capabilities, .what__link, .team__subtitle, .positions, .experience__actions, .education h3, .records, .beyond__text, .experiments, .hero__role, .hero .button, .statement__text, .footer__text, .footer__actions, .index__group, .layer__label, .block, .marquee__window, .terminal, .faq li, .contact__details, .contact-form, .footer__privacy, .notice, .steps ol, .tile, .entry, .entry__all`;function b4(e){let t=e.getBoundingClientRect(),n=t.top+window.scrollY;return{left:t.left,right:t.right,width:t.width,height:t.height,top:n,bottom:n+t.height}}function x4(e){let t=[];return e.querySelectorAll(y4).forEach(e=>{let n=e.querySelectorAll(`.gl-line`);if(!n.length)return t.push(b4(e));let r=document.createRange();n.forEach(e=>{r.selectNodeContents(e),t.push(b4(r))})}),t}var S4=class{constructor({colorOf:e,isRevealed:t,reduced:n}){this.isRevealed=t,this.reduced=n,this.root=document.createElement(`div`),this.root.className=`bg`,this.root.setAttribute(`aria-hidden`,`true`),this.root.style.setProperty(`--grain`,`url(${G2.grain()})`),document.body.prepend(this.root),this.vector=J2(`svg`,{class:`bg__vector`},this.root),J2(`circle`,{cx:4,cy:4,r:1.2,fill:`#fff`,opacity:.45},J2(`pattern`,{id:`bg-dots`,width:8,height:8,patternUnits:`userSpaceOnUse`},J2(`defs`,{},this.vector))),this.scroll=new i4(this.vector),this.layerHost=J2(`g`,{},this.vector),this.canvas=new G2(this.root);let r=document.createElement(`div`);r.className=`bg__grain`,this.root.appendChild(r),this.cursor=new r4(e),this.debris=new z1,this.current=null,this.leaving=[],this.page=null,this.phase=0,this.slow=0,this.sparse=0,document.addEventListener(`planereveal`,e=>this.reveal(e.target))}resize(e,t){this.width=e,this.height=t,this.device=Ai(e),this.vector.setAttribute(`viewBox`,`0 0 ${e} ${t}`),this.canvas.resize(e,t),this.scroll.resize(e,t),this.dirty=!0}setPage(e,t,{immediate:n=!1}={}){let r=!this.page||this.page.element!==t;this.page={route:e,element:t};let i=t.firstElementChild?.matches(`.case`)?t.firstElementChild:t,a=(e===`project`?[...i.children]:[...t.children]).map(e=>({element:e,kind:v4.find(t=>e.classList.contains(t))??`block`,...b4(e)})).filter(e=>e.height>0),o=this.device===`mobile`?this.width*1.3:Math.max(420,Math.min(this.width,this.height*1.5)),s=_4(e,a,{w:this.width,h:this.height,S:o,device:this.device}),c=!r&&this.current;this.current&&(c||n?this.destroy(this.current):this.retire(this.current)),this.debris.clear();let l=ki.halftone.spacing[this.device]+this.sparse,u=J2(`g`,{},this.layerHost),d=J2(`g`,{},u),f=J2(`g`,{},u),p=a.map((e,t)=>({value:c?c.states[t]?.value??0:0,shown:c?!!c.states[t]?.shown:!1}));this.current={group:u,sections:a,states:p,alpha:{value:1},scroll:c?c.scroll:0,fields:s.fields.map(e=>new q2(e,l,ki.halftone.maxRadius[this.device])),shapes:new X2(s.shapes,d),lines:new t4(s.lines,f),pixels:new Q2(s.pixels),keepouts:x4(t),assembleOf:e=>this.reduced?1:p[e]?.value??1};let m=a.find(e=>e.kind===`footer`);this.scroll.setPage(uv(e),m?m.top:1/0,{immediate:n||this.reduced,changed:r}),this.dirty=!0}retire(e){e.retired=!0,this.leaving.push(e),Y.to(e.alpha,{value:0,duration:this.reduced?0:.7,ease:`power2.in`,onComplete:()=>this.destroy(e)})}destroy(e){Y.killTweensOf([e.alpha,...e.states]),e.group.remove(),this.leaving=this.leaving.filter(t=>t!==e)}reveal(e){if(this.reduced||!e.isConnected)return;let t=e.dataset.glImage?.split(`:`)[0];this.debris.spawn(b4(e),this.cursor.colorOf(t)??`ink`,ki.reveal.burst[this.device])}assembleVisible(e){this.isRevealed()&&e.sections.forEach((t,n)=>{let r=e.states[n];r.shown||t.top-e.scroll>this.height*.9||(r.shown=!0,Y.to(r,{value:1,duration:ki.motion.assemble,ease:`power3.out`,delay:t.top<this.height*.5?.15:0}))})}govern(){let e=performance.now(),t=e-(this.lastFrame??e);this.lastFrame=e,t>120||(this.slow=t>1e3/42?this.slow+1:Math.max(0,this.slow-2),this.slow>60&&this.sparse<6&&this.page?.element.isConnected&&(this.sparse+=2,this.slow=0,this.setPage(this.page.route,this.page.element)))}tick({time:e,dt:t,scroll:n,scrollSpeed:r}){let i=this.current;if(!i)return;this.reduced||this.govern();let a=n;if(D1.mobile&&D1.bg===`smooth`&&!this.reduced){let e=this.followed??n;a=Math.abs(n-e)>this.height*.5?n:e+(n-e)*(1-.72**(t*60)),this.followed=a}if(this.page.element.isConnected&&(i.scroll=a),this.assembleVisible(i),this.reduced){if(!this.dirty&&n===this.lastScroll)return;this.dirty=!1,this.lastScroll=n}this.cursor.update(t),this.phase+=this.reduced?0:t*ki.halftone.drift+r*ki.halftone.scrollPhase*14;let o=this.scroll.update(i.scroll),s={x:0,y:0,nx:0,ny:0,strength:0};this.canvas.clear();for(let n of[...this.leaving,i]){let r=n===i,a={w:this.width,h:this.height,time:e,dt:t,scroll:n.scroll,boundary:o,band:this.scroll.band,phase:this.phase,alpha:n.alpha.value,reduced:this.reduced,cursor:this.reduced?s:this.cursor.state,hover:r&&!this.reduced?this.cursor.hover:{...this.cursor.hover,amount:0},bursts:[],keepouts:n.keepouts.map(e=>({left:e.left,right:e.right,top:e.top-n.scroll,bottom:e.bottom-n.scroll}))};r&&(a.bursts=this.debris.update(a)),n.group.setAttribute(`opacity`,a.alpha.toFixed(3)),n.shapes.update(a,n.assembleOf),n.lines.update(a,n.assembleOf),this.canvas.drawComposition(n,a),r&&this.debris.draw(this.canvas.ctx,a)}}},C4=(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t});function w4(e){let t=C4(24,24).getContext(`2d`,{willReadFrequently:!0});t.drawImage(e,0,0,24,24);let n=t.getImageData(0,0,24,24).data,r=[0,0,0],i=0;for(let e=0;e<n.length;e+=4){let t=[n[e],n[e+1],n[e+2]],a=Math.max(...t),o=((a-Math.min(...t))/(a||1))**2*(a/255)**2+.001;t.forEach((e,t)=>r[t]+=e*o),i+=o}let a=r.map(e=>e/i),o=225/Math.max(...a);return`#${a.map(e=>Math.round(Math.min(255,e*Math.max(1,o))).toString(16).padStart(2,`0`)).join(``)}`}var T4=1600;function E4(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`Could not load ${e}`)),r.src=e})}function D4(e,t=T4){let n=document.createElement(`canvas`),r=n.getContext(`2d`);return n.width=Math.min(t,e.naturalWidth),n.height=Math.round(n.width*e.naturalHeight/e.naturalWidth),r.imageSmoothingQuality=`high`,r.drawImage(e,0,0,n.width,n.height),n}function O4(){let e=Object.assign(document.createElement(`canvas`),{width:16,height:9}),t=e.getContext(`2d`);return t.fillStyle=`#b9b7b2`,t.fillRect(0,0,16,9),e}async function k4(e){let t=new Map;return await Promise.all(e.map(async({key:e,source:n,width:r})=>{let i;try{i=D4(await E4(n),r)}catch(e){console.warn(e.message),i=O4()}let a=new iu(i);a.anisotropy=4,a.premultiplyAlpha=!0,t.set(e,a)})),t}var A4=`modulepreload`,j4=function(e){return`/`+e},M4={},N4={},P4=function(e){return e.pathname.endsWith(`.css`)},F4=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},I4=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=j4(t,n);let r=s(t),i=P4(r);return F4(M4,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?N4[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:A4,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete N4[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(N4[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},L4=document.querySelector(`.loader`),R4=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e)));document.querySelectorAll(`[data-logo]`).forEach(e=>e.innerHTML=xi());async function z4(){await R4();let e=new H1(document.querySelector(`.webgl`));e.quality.bg===`off`&&document.documentElement.classList.add(`bg-off`),document.documentElement.classList.toggle(`reduced-motion`,e.quality.reducedMotion);let t=Oi(L4,{reduced:e.quality.reducedMotion}),n=k4(ma),r=Promise.allSettled([`400 40px "Geist Variable"`,`500 40px "Geist Variable"`,`400 12px "Geist Mono Variable"`].map(e=>document.fonts.load(e))),i;e.artwork=e=>i.get(e);let a=new Map;e.background=new S4({colorOf:t=>{if(!ra.some(e=>e.slug===t))return null;let n=e.artwork(`${t}:0`);return n?(a.has(t)||a.set(t,w4(n.image)),a.get(t)):null},isRevealed:()=>e.revealed,reduced:e.quality.reducedMotion}),await R4(),i=await n,await r,e.revealed=!1,e.start(),Dv(e),ba(),Ii({reduced:e.quality.reducedMotion});let o=k2();W2(e);let s=new P2(e,document.querySelector(`#app`));if(lv.onChange(()=>s.refresh()),await s.render(location.pathname,{immediate:!0}),t.open(Promise.resolve(),()=>{e.revealed=!0,o.ask()}),e.quality.debug){let{default:t}=await I4(async()=>{let{default:e}=await import(`./lil-gui.module.min-DQwoshXV.js`);return{default:e}},[]),n=new t({title:`Background tuning`}),r=()=>e.background.setPage(e.background.page.route,e.background.page.element),{cursor:i,halftone:a,shapes:o}=ki;n.add(i,`strength`,0,120,1).name(`cursor push`),n.add(i,`radius`,40,360,5).name(`cursor radius`),n.add(a,`drift`,0,2,.01).name(`wave speed`),n.add(a.spacing,e.background.device,7,20,1).name(`dot spacing`).onFinishChange(r),n.add(o,`scrollSpin`,0,.1,.002).name(`scroll spin`),n.add(o,`hoverPush`,0,160,2).name(`hover push`),n.add(o,`tint`,0,1,.05).name(`hover tint`)}window.__engine=void 0}z4().catch(e=>{console.error(e),document.body.classList.add(`no-webgl`),L4.remove()});