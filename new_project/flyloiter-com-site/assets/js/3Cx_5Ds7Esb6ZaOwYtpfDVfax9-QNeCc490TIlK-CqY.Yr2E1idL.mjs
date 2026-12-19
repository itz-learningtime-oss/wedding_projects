import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{A as t,C as n,F as r,L as i,M as a,S as o,c as s,g as c,k as l,l as u,o as d,p as f,s as p,v as m,y as h}from"./react.B4lOa1lM.mjs";import{a as g,r as _,t as v,x as y}from"./motion.C2DXbAJv.mjs";import{$ as b,J as ee,K as x,Q as te,T as ne,X as re,Y as ie,Z as S,_ as ae,a as oe,et as C,h as w,j as T,m as se,n as ce,r as E,rt as D,t as O}from"./framer.CbVz-mVf.mjs";import{n as k,r as A}from"./augiA20Il.BkJSREPk.mjs";function le(e,t){if(!e.includes(`var(`))return j(e);let n=document.createElement(`i`);n.style.color=e,t.appendChild(n);let r=j(getComputedStyle(n).color);return n.remove(),r}function j(e){let t=e.match(/rgba?\(([^)]+)\)/);if(t){let e=t[1].split(/[ ,/]+/).map(Number);return[e[0]/255,e[1]/255,e[2]/255]}let n=e.replace(`#`,``),r=n.length===3?n.replace(/./g,`$&$&`):n,i=parseInt(r.slice(0,6),16);return Number.isNaN(i)?[.5,.5,.5]:[(i>>16)/255,(i>>8&255)/255,(i&255)/255]}function ue(e){let t=Math.min(3,Math.floor(e*4)),n=e*4-t,r=t===1||t===3,i=r?Math.min(1,Math.min(n,1-n)*5):0,a=i*i*(3-2*i)*.2,o=[90,90,270,270][t];return{leg:t,heading:Math.round((o+(r?n*180:0))%360),bank:a}}function de(e,t,n){let r=n/2,i=t-n,a=e*4;if(a<1)return[r+i*a,0];if(a<2){let e=-Math.PI/2+(a-1)*Math.PI;return[r+i+Math.cos(e)*r,r+Math.sin(e)*r]}if(a<3)return[r+i*(3-a),n];let o=Math.PI/2+(a-3)*Math.PI;return[r+Math.cos(o)*r,r+Math.sin(o)*r]}function fe(e,t){let n=t<520,r=e<810&&!n||e/t<.95,i=t*.885;if(r){let n=e-(e<600?40:112),i=t-(t<720?246:e<600?284:316),a=Math.min(n*1.337,i-76-14);if(a>190){let o=a*Math.max(.32,.42-.1*a/n/1.337),s=a-o-a*.032,c=Math.min(s/1.6,n*.536);return{portrait:r,S:n,cx:e/2+n/2-c/2,cy:76+s/2,hw:c/2,hh:s/2,letters:[],size:0,r2:o,row2:76+a,base:Math.min(i,76+a+Math.max(16,t*.03))}}let o=Math.min(e*.8,t*.36,Math.max(140,t-344)/1.62),s=Math.min(o*1.62,t*.57);return{portrait:r,S:0,cx:e/2,cy:84+s/2,hw:o/2,hh:s/2,letters:[],size:0,r2:0,row2:0,base:i}}let a=Math.min((e-112)/1328,(t-(n?150:210))/640);return{portrait:r,S:a,cx:0,cy:t*.448,hw:186*a,hh:306*a,letters:[],size:500*a,r2:0,row2:0,base:i}}function M(e){let{skies:t,intro:n,action:r,lapSeconds:o,preloaderSeconds:l=3.2,wordFont:f,textFont:p,accent:g,ink:_,night:v,wall:y,seat:b,style:ee}=e,x=S(),te=h(null),ne=h(null),re=h(null),ie=h(null),ae=h(null),oe=h(null),C=h(null),w=h(null),T=h(null),se=h(!1),ce=h(!1),E=h(null),D=h(null),O=h(null),[k,A]=c(()=>{if(i===void 0)return`hold`;try{let e=performance?.getEntriesByType?.(`navigation`)?.[0]?.type===`reload`,t=sessionStorage.getItem(`loiter-entered`)===`1`;if(!e&&t)return`done`}catch{}return`hold`}),[j,M]=c(0),[N,P]=c({w:0,h:0}),[I,ge]=c(!1),[L,_e]=c(!0),[R,ve]=c(!1),z=t&&t.length?t:F,B=f&&f.fontFamily||`"Sofia Sans Extra Condensed", sans-serif`,V=f&&f.fontWeight||900,H=fe(N.w,N.h),[U,ye]=c(!1),[be,xe]=c(null);m(()=>{let e=te.current,t=ne.current;if(!e||!t||i===void 0)return;let n=x?null:t.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`}),r=i.matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=!1,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,_=!1,ee=document.createElement(`canvas`),S=ee.getContext(`2d`),E=null,D=Math.min(i.devicePixelRatio||1,i.innerWidth<810?1.75:1.5),O=!1,k=()=>{let t=e.getBoundingClientRect();l=Math.max(320,Math.round(e.offsetWidth||t.width)),u=Math.max(300,Math.round(e.offsetHeight||t.height));let n=fe(l,u);_=n.portrait,h=n.base,f=n.cy,p=n.hw,m=n.hh,d=n.cx;let r=[`L`,`I`,`T`,`E`,`R`],i=[];if(ee.width=l,ee.height=u,S.fillStyle=`#000`,S.fillRect(0,0,l,u),!_){S.font=`${V} ${n.size}px ${B}`,S.textBaseline=`alphabetic`;let e=r.map(e=>S.measureText(e).width),t=Math.min(l-112,1328*n.S*1.12),a=(t-(e.reduce((e,t)=>e+t,0)+p*2))/5,o=(l-t)/2;i.push(o),o+=e[0]+a,d=o+p,o+=p*2+a;for(let t=1;t<5;t++)i.push(o),o+=e[t]+a;let s=S.measureText(`E`),c=f+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2;S.globalCompositeOperation=`lighter`;let u=(e,t)=>{S.save();let n=t?8e3:0;S.shadowColor=t?e:`transparent`,S.shadowBlur=t,S.shadowOffsetX=n,S.fillStyle=e,r.forEach((e,t)=>S.fillText(e,i[t]-n,c)),S.restore()};u(`#f00`,0),u(`#0f0`,7*n.S),u(`#00f`,26*n.S),S.globalCompositeOperation=`source-over`}else if(n.S){S.textBaseline=`alphabetic`,S.font=`${V} 100px ${B}`;let e=e=>{let t=S.measureText(e);return{c:e,l:-t.actualBoundingBoxLeft,w:t.actualBoundingBoxLeft+t.actualBoundingBoxRight}},t=S.measureText(`E`).actualBoundingBoxAscent||70,r=(l-n.S)/2,i=[];((n,r,a,o,s)=>{let c=n.split(``).map(e),l=c.length>1?4.2:0,u=a/(c.reduce((e,t)=>e+t.w,0)+l*(c.length-1)),d=r;for(let e of c)i.push({c:e.c,x:d-e.l*u,y:o,sx:u,sy:s/t}),d+=(e.w+l)*u})(`ITER`,r,n.S,n.row2,n.r2);let a=f+m,o=m*2,s=Math.min(n.S*.2,o*.31),c=o*.2,u=d-p-Math.max(9,n.S*.024),h=Math.max(3,o*.014),g=new Path2D,_=[[r,a-o],[r+s,a-o],[r+s,a-c],[u,a-c],[u,a],[r,a]];g.moveTo(r+s/2,a-o);for(let e=1;e<=6;e++){let t=_[e%6],n=_[(e+1)%6];g.arcTo(t[0],t[1],n[0],n[1],e===2?h*.4:h)}g.closePath(),S.globalCompositeOperation=`lighter`;let v=m/306;for(let[e,t]of[[`#f00`,0],[`#0f0`,7*v],[`#00f`,26*v]]){S.save();let n=t?8e3:0;S.shadowColor=t?e:`transparent`,S.shadowBlur=t,S.shadowOffsetX=n,S.fillStyle=e,S.save(),S.translate(-n,0),S.fill(g),S.restore();for(let e of i)S.setTransform(e.sx,0,0,e.sy,e.x-n,e.y),S.fillText(e.c,0,0);S.restore()}S.globalCompositeOperation=`source-over`}O&&a(()=>{P({w:l,h:u}),xe(_?null:{x:i,cx:d})})};k();let A=0,j=Date.now();if(!x)try{A=Math.max(0,z.findIndex(e=>e.name===JSON.parse(sessionStorage.getItem(`loiter-sky`)||`null`)?.name)),j=Number(sessionStorage.getItem(`loiter-up`))||j,sessionStorage.setItem(`loiter-up`,String(j))}catch{}A&&a(()=>M(A));let N=(e,t)=>{if(!x){t&&document.documentElement.style.setProperty(`--cabin`,t);try{sessionStorage.setItem(`loiter-sky`,JSON.stringify({name:z[e].name,c:t}))}catch{}}},F=()=>{A=(A+1)%z.length,a(()=>M(A)),N(A,``)};if(!n){a(()=>ve(!0)),w.current={pull:F,nudge:F};let t=new ResizeObserver(k);t.observe(e);let n=()=>{s||(O=!0,k(),a(()=>ye(!0)))};return document.fonts?document.fonts.load(`${V} 100px ${B}`).then(n,n):n(),()=>{s=!0,t.disconnect()}}let I=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)||console.warn(`Loiter shader`,n.getShaderInfoLog(r)),r},L=n.createProgram();if(n.attachShader(L,I(n.VERTEX_SHADER,pe)),n.attachShader(L,I(n.FRAGMENT_SHADER,me)),n.linkProgram(L),!n.getProgramParameter(L,n.LINK_STATUS)){a(()=>ve(!0)),w.current={pull:F,nudge:F};return}n.useProgram(L);let R=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,R),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let H=n.getAttribLocation(L,`a`);n.enableVertexAttribArray(H),n.vertexAttribPointer(H,2,n.FLOAT,!1,0,0);let U={},be=n.getProgramParameter(L,n.ACTIVE_UNIFORMS);for(let e=0;e<be;e++){let t=n.getActiveUniform(L,e).name;U[t]=n.getUniformLocation(L,t)}n.uniform1i(U.uTex,0),n.uniform1i(U.uWord,1),n.uniform3fv(U.uWall,le(y,e)),n.uniform3fv(U.uSeat,le(b,e)),n.uniform3fv(U.uNight,le(v,e)),n.uniform3fv(U.uAcc,le(g,e));let Se=()=>{E||=n.createTexture(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,E),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,ee),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)},W=()=>{t.width=Math.round(l*D),t.height=Math.round(u*D),n.viewport(0,0,t.width,t.height),Se()};W();let Ce=z.map(()=>null),we=z.map(()=>null),G=document.createElement(`canvas`);G.width=G.height=8;let Te=G.getContext(`2d`,{willReadFrequently:!0}),K=null,Ee=e=>(we[e]||(we[e]=new Promise(t=>{let r=new Image;r.crossOrigin=`anonymous`,r.onload=()=>{if(s)return t();let i=n.createTexture();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,i),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,r),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.MIRRORED_REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.MIRRORED_REPEAT),K&&n.bindTexture(n.TEXTURE_2D,K.tex);let a=[.8,.7,.7];try{Te.drawImage(r,0,0,8,8);let e=Te.getImageData(0,0,8,8).data,t=0,n=0,i=0,o=0;for(let r=0;r<256;r+=4){let a=.15+(e[r]+e[r+1]+e[r+2])/765;t+=e[r]*a,n+=e[r+1]*a,i+=e[r+2]*a,o+=a*255}a=[t/o,n/o,i/o]}catch{}let o=a[0]*.3+a[1]*.59+a[2]*.11,c=Math.max(a[0],a[1],a[2],.01),l=Math.min(1/c,1.55)*(.72+.28*Math.min(1,o*1.7)),u=a.map(e=>Math.max(0,o+(e-o)*1.45)*l);Ce[e]={tex:i,asp:r.naturalWidth/r.naturalHeight,col:u,lum:Math.min(1,o*1.5)},t()},r.onerror=()=>t(),r.src=z[e].image.src})),we[e]),De=t=>{let r=Ce[t];if(!r)return!1;K=r,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,r.tex);let a=z[t];n.uniform2f(U.uFocus,a.focusX,a.focusY),n.uniform1f(U.uZoom,a.zoom),n.uniform1f(U.uAsp,r.asp),n.uniform1f(U.uFrost,a.frost),n.uniform1f(U.uVivid,a.vivid||1.28);let o=a.light&&!/, ?0\)$|transparent/.test(a.light)?le(a.light,e):r.col;n.uniform3f(U.uSky,o[0],o[1],o[2]),n.uniform1f(U.uLum,r.lum);let s=`rgb(${Array.from(o).map(e=>Math.round(Math.min(1,e)*255)).join(` `)})`;return e.style.setProperty(`--loiter-sky`,s),N(t,s),i.dispatchEvent(new CustomEvent(`loiter:sky`,{detail:{index:t,name:a.name}})),!0},q=+!!r,J=0,Y=+!!r,Oe=0,ke=0,Ae=0,je=0,Me=0,X=!1,Ne=!1,Pe=0,Fe=1,Ie=0,Z=!r,Le=!1,Re=0,ze=!1,Be=performance.now(),Ve=e=>(e-Be+He)/1e3,He=Date.now()-j,Ue=Be,We=0,Ge=!0,Ke=0,qe=0,Je=0,Ye=()=>{if(Z)return;Z=!0;let e=(A+1)%z.length;Ee(e).then(()=>{s||(Z&&De(e)&&(A=e,a(()=>M(e))),Le=!0,Ee((e+1)%z.length))})},Xe=()=>{if(r){let e=(A+1)%z.length;Ee(e).then(()=>{De(e)&&(A=e,a(()=>M(e)),nt(performance.now()))})}else q>.4?(Y=0,Re=0,Q=!0):(Y=1,Q=!1)},Q=!1;w.current={pull:Xe,nudge:e=>{if(r)return Xe();Y=Math.max(0,Math.min(1,Y+e)),Q=Y===0}};let $=re.current,Ze=()=>Math.max(120,2*(m-m/306*50)-m/306*26),Qe=e=>{Ie=0,Ne=r||e.pointerType!==`mouse`&&e.target!==ie.current,Pe=e.clientY,X=!Ne,!Ne&&(Q=!1,Pe=e.clientY,Fe=q,J=0,$.setPointerCapture(e.pointerId),$.style.cursor=`grabbing`)},$e=e=>{let t=e.clientY-Pe;if(Ie=Math.max(Ie,Math.abs(t)),!X)return;let n=Fe-t/Ze();n>1&&(n=1+(n-1)*.18),n<0&&(n*=.1),J=(n-q)*30,q=n},et=e=>{if(Ne){Ne=!1,e.type===`pointerup`&&Ie<8&&Xe();return}if(!X)return;if(X=!1,$.style.cursor=`grab`,Ie<6)return Xe();let t=q+J*.12;Y=Z?+(t>.25):t<.55?0:1,Q=Y===0};$.addEventListener(`pointerdown`,Qe),$.addEventListener(`pointermove`,$e),$.addEventListener(`pointerup`,et),$.addEventListener(`pointercancel`,et);let tt=e=>{e.pointerType!==`mouse`||r||(je=e.clientX/i.innerWidth*2-1,Me=e.clientY/i.innerHeight*2-1)};i.addEventListener(`pointermove`,tt,{passive:!0});let nt=e=>{if(!K)return;let a=Math.min(.05,(e-Ue)/1e3);if(Ue=e,!X){let e=Y===0,t=e?120:46,n=e?19:12.5;J+=(-(q-Y)*t-J*n)*a,q+=J*a,e&&q<0&&(q=0,J=Math.abs(J)*.22)}q<.012&&Y===0&&!X&&Ye(),X&&q<=.004&&Ye(),Z&&Le&&Q&&Y===0&&(Re?e>Re&&(Y=1,Re=0,Q=!1):Re=e+320),q>.1&&(Z=!1,Le=!1);let s=Math.max(0,Math.min(1.02,q));Oe+=(s-Oe)*Math.min(1,a*(s>Oe?1.5:5));let c=r?0:Math.max(0,s-Oe)*(.35+.65*K.lum);ke+=(je-ke)*Math.min(1,a*4),Ae+=(Me-Ae)*Math.min(1,a*4);let g=r?0:Ve(e),v=r?0:i.scrollY/Math.max(1,document.documentElement.scrollHeight-i.innerHeight),y=(.06+g/o+v)%1,b=ue(y);if(n.uniform2f(U.uRes,l,u),n.uniform2f(U.uC,d,f),n.uniform2f(U.uH,p,m),n.uniform2f(U.uPtr,ke,Ae),n.uniform1f(U.uPx,t.height/u),n.uniform1f(U.uT,r?0:(e-Be)/1e3),n.uniform1f(U.uShade,s),n.uniform1f(U.uBank,b.bank),n.uniform1f(U.uLap,y),n.uniform1f(U.uFlash,c),n.uniform1f(U.uPortrait,+!!_),n.uniform1f(U.uBase,h),n.drawArrays(n.TRIANGLES,0,3),ie.current&&(ie.current.style.transform=`translateY(${(1-Math.min(1,s))*Ze()}px)`),e-Je>250){Je=e;let t=de(y,80,38);ae.current?.setAttribute(`cx`,String(5+t[0])),ae.current?.setAttribute(`cy`,String(5+t[1])),oe.current&&(oe.current.textContent=`Heading ${String(b.heading||360).padStart(3,`0`)}, ${he[b.leg]}`);let n=Math.round((1-g/o%1)*o);C.current&&(C.current.textContent=`${Math.floor(n/60)} min ${String(n%60).padStart(2,`0`)} s until we are back here`),$.setAttribute(`aria-valuenow`,String(Math.round(Math.min(1,s)*100)))}},rt=e=>{if(!Ge||document.hidden){We=0;return}let t=e-Ue;nt(e),ze&&t<120&&(qe++,t>22&&Ke++,qe>90&&(Ke>45&&D>.8&&(D=Math.max(.8,D*.82),W(),K&&n.activeTexture(n.TEXTURE0)),qe=Ke=0)),We=requestAnimationFrame(rt)},it=()=>{We||r||s||(Ue=performance.now(),We=requestAnimationFrame(rt))},at=new IntersectionObserver(e=>{Ge=e[0].isIntersecting,Ge&&it()});at.observe(e),document.addEventListener(`visibilitychange`,it);let ot=new ResizeObserver(()=>{(e.offsetWidth!==l||e.offsetHeight!==u)&&(k(),W(),r&&nt(performance.now()))});ot.observe(e);let st=document.fonts?Promise.race([document.fonts.load(`${V} 100px ${B}`),new Promise(e=>setTimeout(e,1500))]):Promise.resolve();st.then(()=>{s||(O=!0,k(),W(),a(()=>ye(!0)))}),Promise.all([Ee(A),st]).then(()=>{s||(k(),W(),De(A)&&(Z=!0,Le=!1,a(()=>ge(!0)),setTimeout(()=>!s&&a(()=>_e(!1)),800),r?(Oe=1,nt(performance.now()),c=i.setInterval(()=>{let e=Math.round(o-Ve(performance.now())%o);C.current&&(C.current.textContent=`${Math.floor(e/60)} min ${String(e%60).padStart(2,`0`)} s until we are back here`)},1e3)):(it(),se.current=!0,T.current=()=>{!s&&!X&&(Y=1),ze=!0},ce.current||setTimeout(()=>T.current?.(),420),setTimeout(()=>!s&&Ee((A+1)%z.length),1800))))});let ct=e=>{e.preventDefault(),a(()=>{ge(!1),_e(!0),ve(!0)})};return t.addEventListener(`webglcontextlost`,ct),()=>{s=!0,cancelAnimationFrame(We),at.disconnect(),ot.disconnect(),document.removeEventListener(`visibilitychange`,it),i.removeEventListener(`pointermove`,tt),$.removeEventListener(`pointerdown`,Qe),$.removeEventListener(`pointermove`,$e),$.removeEventListener(`pointerup`,et),$.removeEventListener(`pointercancel`,et),clearInterval(c),t.removeEventListener(`webglcontextlost`,ct),Ce.forEach(e=>e&&n.deleteTexture(e.tex)),E&&n.deleteTexture(E),n.deleteProgram(L),n.deleteBuffer(R)}},[x,o,g,v,y,b,B,V,z.map(e=>e.image?.src).join(`|`)]),m(()=>{if(x||i===void 0||i.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){A(`done`);return}if(k!==`hold`)return;ce.current=!0;let e=document.documentElement.style.overflow;document.documentElement.style.overflow=`hidden`;let t=Math.max(3e3,l*1e3),n=performance.now(),r=0,a=0,o=0,s=0,c=!1,u=l=>{if(c)return;let d=l-n,f=Math.min(1,d/t),p=1-(1-f)**2.4;if(f>=1&&(se.current||d>=6e3)){c=!0,E.current&&(E.current.textContent=`100`),O.current&&(O.current.style.strokeDashoffset=`0`),D.current&&(D.current.textContent=`SHADE UNLOCKED`);try{sessionStorage.setItem(`loiter-entered`,`1`)}catch{}A(`unlock`),a=i.setTimeout(()=>{document.documentElement.style.overflow=e,A(`lift`)},240),o=i.setTimeout(()=>{ce.current=!1,T.current?.()},560),s=i.setTimeout(()=>A(`done`),1300)}else{let e=Math.min(96,Math.floor(p*97));E.current&&(E.current.textContent=String(e).padStart(3,`0`)),O.current&&(O.current.style.strokeDashoffset=String(100-e)),D.current&&(D.current.textContent=e<34?`CABIN DOORS ARMED`:e<74?`HOLDING OVER NOWHERE`:`CABIN LIGHTS DIMMED`),r=requestAnimationFrame(u)}};return r=requestAnimationFrame(u),()=>{c=!0,cancelAnimationFrame(r),clearTimeout(a),clearTimeout(o),clearTimeout(s),document.documentElement.style.overflow=e}},[x,l]);let Se=z[j]||z[0],W=H.hh/306,Ce=H.portrait?H.cx:be?.cx??N.w*.335,we=!I||L,G=we&&N.w>0,Te=R||x?`lw-lit lw-now`:`lw-lit`,K=H.portrait;return/*#__PURE__*/ u(`div`,{ref:te,style:{...ee,position:`relative`,overflow:`hidden`,width:`100%`,height:`100%`,containerType:`size`,background:v,color:`#fff`,...p,WebkitTapHighlightColor:`transparent`},children:[/*#__PURE__*/ d(`style`,{dangerouslySetInnerHTML:{__html:`.lw-ink{color:color-mix(in srgb,${v} 84%,${y});animation:lw-ink 1s 5s forwards}@keyframes lw-ink{to{color:color-mix(in srgb,${v} 38%,${y})}}@media(prefers-reduced-motion:reduce){.lw-ink{animation-duration:.01s;animation-delay:0s}}
.lw-pre{--s:min((100cqw - 112px)/1328,(100cqh - 210px)/640);--hw:calc(var(--s)*186);--hh:calc(var(--s)*306);--k:min(100cqw - 112px,var(--s)*1487.4);--cx:calc((100cqw - var(--k))/2 + var(--s)*180.5 + (var(--k) - var(--s)*1286)/5 + var(--hw));--cy:44.8cqh;--u:calc(var(--hh)/306);position:absolute;box-sizing:border-box;left:calc(var(--cx) - var(--hw));top:calc(var(--cy) - var(--hh));width:calc(var(--hw)*2);height:calc(var(--hh)*2);border-radius:999px;padding:calc(var(--u)*50);background:linear-gradient(color-mix(in srgb,${v} 92%,${y}),color-mix(in srgb,${v} 72%,${y}));box-shadow:0 30px 60px color-mix(in srgb,${v} 60%,transparent)}.lw-pre i{display:block;width:100%;height:100%;border-radius:999px;background:repeating-linear-gradient(${v} 0 calc(var(--u)*2),transparent calc(var(--u)*7) calc(var(--u)*14)),color-mix(in srgb,${v} 76%,${y});box-shadow:0 calc(var(--u)*3) calc(var(--u)*12) color-mix(in srgb,${g} 55%,transparent)}
@container (max-height:519px) and (min-aspect-ratio:95/100) and (max-width:639px){.loiter-hud{visibility:hidden}.loiter-copy{width:calc(100% - 40px)!important;max-width:none!important;justify-content:space-between!important}}@container (max-height:519px){.lw-pre{--s:min((100cqw - 112px)/1328,(100cqh - 150px)/640)}}
@container ((max-width:809px) and (min-height:520px)) or (max-aspect-ratio:95/100){.lw-pre{--room:calc(100cqw - 40px);--fl:284px;--t:min(var(--room)*1.337,100cqh - var(--fl) - 90px);--r:calc(var(--t)*.64);--hw:calc(min(var(--r)/1.6,var(--room)*.536)/2);--hh:calc(var(--r)/2);--cx:calc(50cqw + var(--room)/2 - var(--hw));--cy:calc(76px + var(--r)/2)}}@container ((max-width:809px) and (min-height:520px) and (max-height:719px)){.lw-pre{--fl:246px}}@container (min-width:600px) and (max-aspect-ratio:95/100){.lw-pre{--room:calc(100cqw - 112px);--fl:316px}}
.lw-lit{opacity:0;animation:lw-lit 1s 5s forwards}.lw-now{animation-delay:0s}@keyframes lw-lit{to{opacity:1}}@media(prefers-reduced-motion:reduce){.lw-lit{opacity:1;animation:none}}.loiter-hud{position:absolute;left:56px;bottom:48px;display:flex;align-items:center;gap:16px;font-size:clamp(17px,1cqw,24px);line-height:1.3;pointer-events:none}.loiter-copy{position:absolute;right:56px;bottom:48px;width:clamp(400px,28cqw,460px);display:flex;flex-direction:column;align-items:flex-start;gap:16px}.loiter-copy .loiter-name{flex-basis:100%}.loiter-copy p{margin:0;font-size:clamp(24px,2.1cqw,32px);line-height:1.12;letter-spacing:-.01em;text-wrap:balance}@container ((max-width:809px) and (min-height:520px)) or (max-aspect-ratio:95/100){.loiter-hud{left:20px;right:20px;bottom:24px;font-size:15px}.loiter-copy{left:20px;right:20px;bottom:92px;width:auto}.loiter-copy p{font-size:24px}}@container (max-width:809px) and (min-height:520px) and (max-height:719px){.loiter-hud{bottom:18px}.loiter-hud svg,.loiter-hud .loiter-hd{display:none!important}.loiter-copy{bottom:52px;gap:12px}}@container (min-width:600px) and (max-aspect-ratio:95/100){.loiter-hud,.loiter-copy{left:56px;right:56px}.loiter-hud{bottom:40px;font-size:17px}.loiter-copy{bottom:116px}.loiter-copy p{font-size:30px}}@container (min-width:810px) and (max-aspect-ratio:95/100){.loiter-hud,.loiter-copy{left:56px;right:56px}.loiter-copy p{font-size:32px}}@container (max-height:519px) and (min-aspect-ratio:95/100){.loiter-hud{left:20px;bottom:20px;min-height:44px;font-size:15px}.loiter-hud svg{display:none}.loiter-copy{right:20px;bottom:20px;width:calc(100% - 270px);max-width:460px;flex-direction:row;align-items:center;justify-content:flex-end}.loiter-copy p{font-size:15px}.loiter-copy .loiter-cta{flex:none;white-space:nowrap}.loiter-copy .loiter-name{flex:none;position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.loiter-grip:focus-visible,.loiter-cta:focus-visible{outline:3px solid ${g};outline-offset:6px}.loiter-cta span{display:inline-block;transition:translate .5s cubic-bezier(.2,.8,.2,1)}.loiter-cta{-webkit-text-stroke:.3px currentColor}.loiter-cta:active{scale:.97}.loiter-cta{position:relative;overflow:hidden;isolation:isolate}.loiter-cta:before{content:"";position:absolute;z-index:-1;inset:-2px;background:linear-gradient(color-mix(in srgb,${v} 62%,transparent) 0 0) 50% calc(100% - 6px)/28px 3px no-repeat,repeating-linear-gradient(color-mix(in srgb,${v} 17%,transparent) 0 1px,transparent 1px 7px),linear-gradient(#FFF1D6,#FFFBF2);box-shadow:0 2px 0 color-mix(in srgb,${v} 45%,transparent);translate:0 -106%;transition:translate .42s cubic-bezier(.2,.8,.2,1)}@media(hover:hover){.loiter-cta:hover:before{translate:0 0}}@media(prefers-reduced-motion:reduce){.loiter-cta span,.loiter-cta:before{transition:none}}`}}),we&&/*#__PURE__*/ d(`div`,{"aria-hidden":!0,style:{position:`absolute`,inset:0,background:`radial-gradient(70% 60% at 50% 42%, color-mix(in srgb, ${v} 86%, ${y}), transparent), ${v}`},children:/*#__PURE__*/ d(`div`,{className:Te,style:{position:`absolute`,inset:0,background:`linear-gradient(${v}, transparent 24%, transparent 62%, ${v} 88%), ${y}`}})}),we&&!G&&/*#__PURE__*/ d(`div`,{"aria-hidden":!0,className:`lw-pre`,children:/*#__PURE__*/ d(`i`,{})}),G&&/*#__PURE__*/ u(`div`,{"aria-hidden":!0,style:{position:`absolute`,left:Ce-H.hw,top:H.cy-H.hh,width:H.hw*2,height:H.hh*2,borderRadius:H.hw,background:`linear-gradient(color-mix(in srgb, ${v} 92%, ${y}), color-mix(in srgb, ${v} 72%, ${y}))`,padding:50*W,boxSizing:`border-box`,boxShadow:`0 30px 60px rgba(27,19,38,.5)`},children:[/*#__PURE__*/ d(`div`,{style:{width:`100%`,height:`100%`,borderRadius:H.hw,background:`repeating-linear-gradient(${v} 0 ${2*W}px, transparent ${7*W}px ${14*W}px), color-mix(in srgb, ${v} 76%, ${y})`,boxShadow:`0 ${3*W}px ${12*W}px color-mix(in srgb, ${g} 55%, transparent)`}}),/*#__PURE__*/ d(`div`,{className:Te,style:{position:`absolute`,inset:0,borderRadius:H.hw,background:y,padding:50*W,boxSizing:`border-box`},children:/*#__PURE__*/ d(`img`,{src:Se.image.src,alt:``,style:{width:`100%`,height:`100%`,objectFit:`cover`,borderRadius:H.hw,display:`block`}})})]}),/*#__PURE__*/ d(`h1`,{style:{position:`absolute`,inset:0,margin:0,font:`inherit`,pointerEvents:`none`},children:K||!be?/*#__PURE__*/ u(s,{children:[/*#__PURE__*/ d(`span`,{style:{position:`absolute`,width:1,height:1,overflow:`hidden`,clipPath:`inset(50%)`},children:`Loiter`}),G&&U&&H.S>0&&/*#__PURE__*/ u(`svg`,{"aria-hidden":!0,className:R?`lw-ink lw-now`:`lw-ink`,width:N.w,height:N.h,style:{position:`absolute`,left:0,top:0,fill:`currentColor`,fontFamily:B,fontWeight:V},children:[/*#__PURE__*/ d(`text`,{x:(N.w-H.S)/2,y:H.cy+H.hh,fontSize:H.hh*2/.7,textLength:H.S-H.hw*2-12,lengthAdjust:`spacingAndGlyphs`,children:`L`}),/*#__PURE__*/ d(`text`,{x:(N.w-H.S)/2,y:H.row2,fontSize:H.r2/.7,textLength:H.S,lengthAdjust:`spacingAndGlyphs`,children:`ITER`})]})]}):/*#__PURE__*/ u(s,{children:[/*#__PURE__*/ d(`span`,{style:{position:`absolute`,width:1,height:1,overflow:`hidden`,clipPath:`inset(50%)`},children:`Loiter`}),G&&U&&[`L`,`I`,`T`,`E`,`R`].map((e,t)=>/*#__PURE__*/ d(`span`,{"aria-hidden":!0,className:R?`lw-ink lw-now`:`lw-ink`,style:{position:`absolute`,left:be.x[t],top:H.cy,fontFamily:B,fontWeight:V,fontSize:H.size,lineHeight:1,transform:`translateY(-50%)`},children:e},e))]})}),/*#__PURE__*/ d(`canvas`,{ref:ne,"aria-hidden":!0,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`,opacity:+!!I,transition:`opacity .5s`}}),/*#__PURE__*/ d(`div`,{ref:re,className:`loiter-grip`,role:`slider`,tabIndex:0,"aria-label":`Window shade. Close it to change the sky`,"aria-orientation":`vertical`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":100,"aria-valuetext":Se.name,onKeyDown:e=>{let t=e.key;t===`Enter`||t===` `?(e.preventDefault(),w.current?.pull()):t===`ArrowDown`||t===`ArrowLeft`?(e.preventDefault(),w.current?.nudge(-.25)):t===`ArrowUp`||t===`ArrowRight`?(e.preventDefault(),w.current?.nudge(.25)):t===`Home`?(e.preventDefault(),w.current?.nudge(-1)):t===`End`&&(e.preventDefault(),w.current?.nudge(1))},style:{position:`absolute`,left:Ce-H.hw+50*W,top:H.cy-H.hh+50*W,width:(H.hw-50*W)*2,height:(H.hh-50*W)*2,borderRadius:H.hw,cursor:`grab`,touchAction:`pan-y`,userSelect:`none`,WebkitUserSelect:`none`},children:/*#__PURE__*/ d(`div`,{ref:ie,style:{position:`absolute`,left:0,right:0,top:-24*W,height:72,touchAction:`none`}})}),/*#__PURE__*/ u(`div`,{className:`loiter-hud`,children:[/*#__PURE__*/ u(`svg`,{width:`90`,height:`48`,viewBox:`0 0 90 48`,"aria-hidden":!0,style:{flex:`none`},children:[/*#__PURE__*/ d(`rect`,{x:`5`,y:`5`,width:`80`,height:`38`,rx:`19`,fill:`none`,stroke:`rgba(255,255,255,.6)`,strokeWidth:`2`}),/*#__PURE__*/ d(`circle`,{ref:ae,cx:`36`,cy:`5`,r:`5`,fill:g})]}),/*#__PURE__*/ u(`span`,{style:{fontVariantNumeric:`tabular-nums`},children:[/*#__PURE__*/ d(`span`,{ref:oe,className:`loiter-hd`,style:{display:`block`},children:`Heading 090, outbound`}),/*#__PURE__*/ d(`span`,{ref:C,style:{display:`block`},children:`${Math.floor(o/60)} min 00 s until we are back here`})]})]}),/*#__PURE__*/ u(`div`,{className:`loiter-copy`,children:[/*#__PURE__*/ d(`p`,{children:n}),/*#__PURE__*/ u(`div`,{style:{display:`flex`,alignItems:`center`,gap:16,flexWrap:`wrap`},children:[/*#__PURE__*/ d(`button`,{type:`button`,className:`loiter-cta`,onClick:()=>w.current?.pull(),style:{appearance:`none`,border:0,margin:0,font:`inherit`,boxSizing:`border-box`,position:`relative`,overflow:`hidden`,cursor:`pointer`,background:g,color:_,borderRadius:32,padding:`12px 24px`,minHeight:44,fontSize:`clamp(17px,1cqw,24px)`,lineHeight:1.2,transition:`scale .2s`},children:/*#__PURE__*/ d(`span`,{style:{position:`relative`,zIndex:1},children:r})}),/*#__PURE__*/ d(`span`,{className:`loiter-name`,"aria-live":`polite`,style:{fontSize:`clamp(15px,.96cqw,22px)`,lineHeight:1.3},children:Se.name})]})]}),!x&&k!==`done`&&/*#__PURE__*/ u(`div`,{className:`lw-load lw-load-${k}`,"aria-hidden":`true`,style:{position:`absolute`,inset:0,zIndex:9999,backgroundColor:v,color:`#fff`,...p,display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`clamp(20px, 4vw, 48px) clamp(20px, 4vw, 56px)`,boxSizing:`border-box`,overflow:`hidden`,pointerEvents:k===`lift`?`none`:`auto`,userSelect:`none`,WebkitUserSelect:`none`},children:[/*#__PURE__*/ d(`style`,{dangerouslySetInnerHTML:{__html:`
                        body:has(.lw-load:not(.lw-load-lift)) nav[aria-label="Main"]{
                            opacity: 0 !important;
                            pointer-events: none !important;
                        }
                        body:has(.lw-load-lift) nav[aria-label="Main"]{
                            opacity: 1 !important;
                            transition: opacity .5s ease .45s;
                        }
                        .lw-load{
                            background-image:
                                radial-gradient(58% 48% at 50% 48%, color-mix(in srgb, ${g} 11%, transparent), transparent 72%),
                                repeating-linear-gradient(180deg, rgba(255,255,255,.028) 0 1px, transparent 1px 11px),
                                linear-gradient(90deg, color-mix(in srgb, ${v} 96%, #000), color-mix(in srgb, ${v} 84%, ${y}) 50%, color-mix(in srgb, ${v} 96%, #000));
                            box-shadow: 0 28px 90px rgba(0,0,0,.85);
                            transition: transform .95s cubic-bezier(.76,0,.24,1);
                            will-change: transform;
                        }
                        .lw-load-lift{ transform: translateY(-104%); }
                        .lw-load-top{
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            font-size: clamp(12px, .85vw, 14px);
                            letter-spacing: .14em;
                            text-transform: uppercase;
                            color: rgba(255,255,255,.56);
                            font-variant-numeric: tabular-nums;
                        }
                        .lw-load-mid{
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            gap: 22px;
                        }
                        .lw-load-oval{
                            position: relative;
                            width: min(280px, 68vw);
                            aspect-ratio: 260 / 124;
                            display: grid;
                            place-items: center;
                        }
                        .lw-load-oval svg{
                            position: absolute;
                            inset: 0;
                            width: 100%;
                            height: 100%;
                            overflow: visible;
                        }
                        .lw-load-dot{
                            offset-path: path("M 62 12 H 198 A 50 50 0 0 1 198 112 H 62 A 50 50 0 0 1 62 12 Z");
                            offset-rotate: 0deg;
                            animation: lw-orbit 3.6s linear infinite;
                        }
                        @keyframes lw-orbit{ to{ offset-distance: 100%; } }
                        .lw-load-num{
                            font-family: ${B};
                            font-weight: ${V};
                            font-size: clamp(44px, 7vw, 68px);
                            line-height: .9;
                            letter-spacing: -.01em;
                            font-variant-numeric: tabular-nums;
                            color: #fff;
                            transition: color .2s ease;
                        }
                        .lw-load-unlock .lw-load-num,
                        .lw-load-lift .lw-load-num{ color: ${g}; }
                        .lw-load-status{
                            font-size: clamp(12px, .9vw, 14px);
                            letter-spacing: .18em;
                            text-transform: uppercase;
                            color: rgba(255,255,255,.68);
                            transition: color .2s ease;
                        }
                        .lw-load-unlock .lw-load-status,
                        .lw-load-lift .lw-load-status{ color: ${g}; }
                        .lw-load-foot{
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            gap: 14px;
                        }
                        .lw-load-note{
                            font-size: 13px;
                            color: rgba(255,255,255,.42);
                            letter-spacing: .04em;
                        }
                        .lw-load-grip{
                            width: min(124px, 28vw);
                            height: 6px;
                            border-radius: 99px;
                            background: color-mix(in srgb, ${y} 26%, ${v});
                            box-shadow: 0 1px 0 rgba(255,255,255,.22), inset 0 1px 2px rgba(0,0,0,.6);
                            transition: background .25s ease, box-shadow .25s ease, transform .25s ease;
                        }
                        .lw-load-unlock .lw-load-grip{
                            background: ${g};
                            box-shadow: 0 0 18px ${g};
                            transform: scaleX(1.08);
                        }
                        @media (prefers-reduced-motion: reduce){
                            .lw-load{ display: none !important; }
                            .lw-load, .lw-load-dot{ animation: none !important; transition: none !important; }
                        }
                    `}}),/*#__PURE__*/ u(`div`,{className:`lw-load-top`,children:[/*#__PURE__*/ d(`span`,{children:`Loiter Airways`}),/*#__PURE__*/ d(`span`,{children:`Hold 01 · 38,000 ft`})]}),/*#__PURE__*/ u(`div`,{className:`lw-load-mid`,children:[/*#__PURE__*/ u(`div`,{className:`lw-load-oval`,children:[/*#__PURE__*/ u(`svg`,{viewBox:`0 0 260 124`,children:[/*#__PURE__*/ d(`rect`,{x:`12`,y:`12`,width:`236`,height:`100`,rx:`50`,fill:`none`,stroke:`rgba(255,255,255,.14)`,strokeWidth:`1.5`}),/*#__PURE__*/ d(`rect`,{ref:O,x:`12`,y:`12`,width:`236`,height:`100`,rx:`50`,pathLength:`100`,fill:`none`,stroke:g,strokeWidth:`2.5`,strokeLinecap:`round`,strokeDasharray:`100`,strokeDashoffset:`100`,style:{filter:`drop-shadow(0 0 8px ${g})`}}),/*#__PURE__*/ d(`circle`,{className:`lw-load-dot`,r:`4.5`,fill:g,stroke:v,strokeWidth:`1.5`})]}),/*#__PURE__*/ d(`span`,{ref:E,className:`lw-load-num`,children:`000`})]}),/*#__PURE__*/ d(`span`,{ref:D,className:`lw-load-status`,children:`CABIN DOORS ARMED`})]}),/*#__PURE__*/ u(`div`,{className:`lw-load-foot`,children:[/*#__PURE__*/ d(`span`,{className:`lw-load-note`,children:`Destination: nowhere · Window seat`}),/*#__PURE__*/ d(`span`,{className:`lw-load-grip`})]})]})]})}var pe,me,he,N,P,F;function I(){return(I=e((()=>{r(),p(),n(),T(),pe=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,me=`#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes,uC,uH,uPtr,uFocus;
uniform float uBase,uPx,uT,uShade,uBank,uLap,uFlash,uZoom,uAsp,uFrost,uPortrait,uLum,uVivid;
uniform vec3 uSky,uWall,uSeat,uNight,uAcc;
uniform sampler2D uTex,uWord;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float stad(vec2 p,vec2 b){vec2 q=abs(p)-b+b.x;return min(max(q.x,q.y),0.)+length(max(q,0.))-b.x;}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
float tri(vec2 p,vec2 a,vec2 b,vec2 c){
 vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;
 vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.),q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.),q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);
 float s=sign(e0.x*e2.y-e0.y*e2.x);
 vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
 return -sqrt(d.x)*sign(d.y);}
vec3 sky(vec2 q){
 float c=cos(uBank),s=sin(uBank);
 vec2 r=mat2(c,-s,s,c)*q;
 vec2 base=uFocus+vec2((r.x+uPtr.x*.05)/uAsp,r.y+uPtr.y*.03)*uZoom;
 base.x+=.07*sin(uLap*6.2832);
 float depth=smoothstep(-.06,.5,r.y);
 vec2 dir=vec2(.05*depth,.0)+.012*depth*(vec2(vn(r*5.+3.),vn(r*5.+9.))-.5);
 float t=uT*.055,p0=fract(t),p1=fract(t+.5);
 vec3 a=texture(uTex,base-dir*(p0-.5)).rgb,b=texture(uTex,base-dir*(p1-.5)).rgb;
 vec3 k=mix(a,b,abs(p0*2.-1.));
 float l=dot(k,vec3(.299,.587,.114));
 k=mix(vec3(l),k,uVivid);
 return clamp((k-.5)*1.08+.53,0.,1.4);
}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uRes.y*uPx-gl_FragCoord.y)/uPx;
 vec2 par=uPtr*vec2(7.,5.);
 vec2 d=p-uC;
 float open=uShade;
 float u=uH.y/306.;                       // scale against the 612 px reference window
 float sd=stad(d,uH);
 vec2 in1=uH-24.*u,in2=uH-50.*u;
 float s1=stad(d-par*.35*u,in1),s2=stad(d-par*.7*u,in2);
 vec2 gc=d-par*.7*u;
 vec3 lite=uSky*(open*1.15+.015)+uFlash*uSky*1.1;
 float amb=.20+.12*open;
 // ---- wall
 vec2 wc=p/uRes;
 float far=max(sd,0.)/u;
 float glow=exp(-far/190.)*.92+exp(-far/520.)*.52;
 float grain=vn(p*1.7)*.5+vn(p*.83+40.)*.5;
 vec3 coolA=mix(vec3(.30,.33,.46),vec3(.25,.25,.34),wc.y);
 float spot=exp(-pow((p.x-uC.x)/(uRes.x*.95),2.)-pow((p.y-uC.y+uH.y*.1)/(uRes.y*.50),2.));
 vec3 wall=uWall*(coolA*(amb+.28*spot)*1.25+lite*glow*.56+lite*spot*.40+lite*.10);
 float lx=abs(fract(p.x/uRes.x*(uPortrait>.5?1.:3.))-.5)*uRes.x/(uPortrait>.5?1.:3.);
 float cone=(uPortrait>.5?.6:1.)*exp(-pow(lx/(uRes.x*(uPortrait>.5?.2:.04)+p.y*(uPortrait>.5?.34:.22)),2.))*smoothstep(uRes.y*.86,uRes.y*.06,p.y);
 wall+=uWall*vec3(1.,.70,.36)*.34*(1.-smoothstep(0.,.7,open))*cone;
 wall*=.975+.05*grain;
 // word pressed into wall
 {
  vec2 w=p/uRes,e=1./uRes;
  vec3 m=texture(uWord,w).rgb;
  vec2 g=vec2(texture(uWord,w+vec2(e.x*2.,0)).g-texture(uWord,w-vec2(e.x*2.,0)).g,texture(uWord,w+vec2(0,e.y*2.)).g-texture(uWord,w-vec2(0,e.y*2.)).g);
  vec2 toL=normalize(uC-p+vec2(0.,-uH.y*.4));
  float rim=dot(g,toL);
  float occ=texture(uWord,w+toL*e*11.*u).b;
  float inner=m.r*(1.-occ);
  wall*=1.-m.r*(.13+.05*open);
  wall*=1.-inner*.40;
  wall+=uWall*(lite*.9+coolA*.35)*max(-rim,0.)*1.25*(1.-m.r*.4);
  wall+=uWall*vec3(1.,.70,.40)*.62*(1.-smoothstep(0.,.7,open))*max(-rim,0.);
  wall*=1.-inner*.22*(1.-smoothstep(0.,.7,open));
  wall*=1.-clamp(rim,0.,1.)*.85;
 }
 // panel seams
 if(uPortrait<.5){wall*=1.-.30*smoothstep(2.2,0.,abs(p.x-uRes.x*.012));wall*=1.-.30*smoothstep(2.2,0.,abs(p.x-uRes.x*.988));}
 vec3 col=wall;
 // contact shadow of bezel on wall
 col*=1.-.45*exp(-max(stad(d-vec2(0.,14.*u),uH),0.)/(20.*u))*smoothstep(-2.,1.,sd);
 float aa=1.1;
 // ---- bezel ring
 float t1=clamp(-sd/(26.*u),0.,1.);
 vec2 n2=normalize(vec2(stad(d+vec2(1,0),uH)-stad(d-vec2(1,0),uH),stad(d+vec2(0,1),uH)-stad(d-vec2(0,1),uH))+1e-5);
 float prof=cos(t1*3.1416);
 vec3 N=normalize(vec3(n2*prof*1.1,.75));
 float key=clamp(dot(N,normalize(vec3(-.35,-.8,.55))),0.,1.);
 float inLit=clamp(-prof,0.,1.)*clamp(dot(-n2,vec2(0.,-1.))*.55+.62,0.,1.2);
 vec3 bez=uWall*1.08*(coolA*(.35+1.05*key)*(.55+.45*open+.2)+lite*(.30+.95*inLit));
 bez+=pow(key,22.)*(.10+.3*open);
 col=mix(col,bez,smoothstep(aa,-aa,sd));
 // ---- inner funnel
 float t2=clamp(-s1/(26.*u),0.,1.);
 vec2 n3=normalize(gc+1e-5);
 float lipY=clamp(n3.y*.75+.55,0.,1.3);
 vec3 fun=uWall*(coolA*(.16+.25*(1.-t2))+lite*(.22+.78*lipY)*(.35+.75*t2));
 fun*=.82+.18*smoothstep(0.,.14,t2);
 col=mix(col,fun,smoothstep(aa,-aa,s1));
 float groove=smoothstep(3.,0.,abs(s1+1.));
 col*=1.-.5*groove*step(sd,0.);
 // ---- glass
 if(s2<2.){
  vec2 q=gc/(2.*in2.y);
  vec3 k=sky(q);
  // wing, fixed to the aircraft so the horizon tilts behind it
  vec2 wq=q+vec2(uPtr.x*.012,uPtr.y*.008+.004*sin(uT*.9));
  vec2 tip=vec2(-.15,.215);
  float w1=tri(wq,tip,vec2(.62,.33),vec2(.62,.66));
  float wl=tri(wq,tip+vec2(-.004,.012),tip+vec2(-.052,-.105),tip+vec2(.05,.024));
  float px=1./(2.*in2.y);
  float wm=smoothstep(px*1.4,-px*1.4,w1-.004);
  float along=clamp((wq.x+.15)/.6,0.,1.);
  float topE=.215+(wq.x+.15)*.1494,botE=.215+(wq.x+.15)*.578;
  float across=clamp((wq.y-topE)/max(botE-topE,.004),0.,1.);
  vec3 skyAvg=uSky;
  vec3 wingC=mix(skyAvg*.82+.10,skyAvg*.24+vec3(.02,.03,.06),smoothstep(0.,.85,across));
  wingC*=1.-.38*smoothstep(.012,.0,abs(across-.56))*step(.06,along);
  wingC*=1.-.30*smoothstep(.010,.0,abs(across-.80))*step(.12,along);
  wingC*=1.-.22*smoothstep(.004,.0,abs(fract(along*3.2)-.5))*step(.56,across);
  wingC+=skyAvg*.55*smoothstep(.05,0.,across);
  wingC*=1.-.35*along;
  k=mix(k,wingC,wm);
  vec3 wlC=mix(uSeat*.95,uSeat*.4,smoothstep(.0,.05,wq.x-tip.x+.05))*(.35+.8*dot(skyAvg,vec3(.33)))+skyAvg*.06;
  k=mix(k,wlC,smoothstep(px*1.4,-px*1.4,wl-.002));
  float st=pow(max(0.,sin(uT*2.1)),60.);
  float ld=length(wq-tip-vec2(-.045,-.10));
  k+=vec3(1.,.25,.2)*(st*exp(-ld*60.)*1.4+.5*exp(-ld*190.));
  // scratches catch the light, reflection of a reading lamp, edge frost
  vec2 sun=vec2(.12,-.16);
  vec2 sp=q-sun;float sa=atan(sp.y,sp.x),sr=length(sp);
  float scr=pow(vn(vec2(sr*210.,sin(sa)*7.+floor(sr*210.)*.7)),14.)*smoothstep(.22,.02,sr);
  k+=uSky*scr*.13*open;
  float gl=smoothstep(.0,.012,q.x*.9+q.y*.42+.07+uPtr.x*.06)*smoothstep(.10,.0,q.x*.9+q.y*.42+.07+uPtr.x*.06);
  k+=.07*gl;
  float lamp=length((q-vec2(-.13+uPtr.x*.07,-.20+uPtr.y*.05))*vec2(1.,1.35));
  k+=uAcc*(.30*smoothstep(.028,.010,lamp)+.07*exp(-lamp*22.))*(1.-.75*uLum);
  float ed=-s2/(2.*in2.y);
  float fr=fbm(q*vec2(26.,26.)+fbm(q*9.)*3.5);
  float fv=abs(vn(q*64.+fr*7.)-.5)*2.;
  float fm=smoothstep(.17*uFrost,.0,ed+.10*uFrost*(fr-.5)*2.)*uFrost;
  k=mix(k,mix(uSky,vec3(1.),.45)*(.55+.4*fv)*(.35+.65*uLum+.1),fm*(.35+.45*fr));
  // bleed hole
  float bh=length(q-vec2(.0,.395))/px;
  k*=1.-.75*smoothstep(4.2*u,3.*u,bh);k+=.35*uSky*smoothstep(1.6*u,0.,abs(bh-5.*u));
  // vignette inside the pane
  k*=1.-.50*smoothstep(.10,0.,ed)*(.6+.4*smoothstep(.3,-.3,q.y));
  k+=k*uFlash*.9+uSky*uFlash*.18;
  // ---- shade
  float edge=-in2.y+mix(2.*in2.y+4.,26.*u,open);
  float sy=edge-gc.y;
  if(sy>0.){
   float rib=.5+.5*sin(sy/(9.*u)*3.1416);
   float lit=.5+.5*(gc.x/in2.x);
   vec3 sh=uWall*(coolA*(.62+.10*rib)*(.6+.4*open)+lite*.34+vec3(1.,.74,.45)*.11*(1.-open));
   sh*=.94+.06*smoothstep(.0,.5,rib);
   sh+=uSky*.07*(1.-open)*smoothstep(-.2,1.,gc.y/in2.y); // daylight bleeding through plastic
   float lip=smoothstep(34.*u,32.*u,sy);
   sh*=1.-.22*smoothstep(3.*u,0.,abs(sy-33.*u));
   sh*=1.+.16*lip;sh*=1.-.45*smoothstep(5.*u,0.,sy);
   float hd=box(vec2(gc.x,sy-17.*u),vec2(48.,7.)*u,7.*u);
   sh=mix(sh,sh*.52,smoothstep(1.,-1.,hd));
   sh+=uWall*.22*smoothstep(1.6*u,0.,abs(hd-1.))*step(sy,17.*u)*(.3+open);
   sh*=1.-.38*smoothstep(-in2.x*.80,-in2.x,-abs(gc.x));
   k=sh;
  }else{
   k*=1.-.42*exp(sy/(16.*u))*open;
  }
  // light leaking round a shut shade
  {float sl=1.-smoothstep(.0,.07,open);float lp=(-s2-5.5*u)/(2.6*u);k+=mix(uSky,vec3(1.),.3)*sl*exp(-lp*lp)*smoothstep(-.9,1.,gc.y/in2.y)*1.15;k+=uSky*sl*exp(-(-s2)/(16.*u))*smoothstep(-.8,1.,gc.y/in2.y)*.34;}
  float ga=smoothstep(aa,-aa,s2);
  col=mix(col,k,ga);
  col*=1.-.72*smoothstep(3.2*u,0.,abs(s2));
 }
 if(s2>0.)col+=uSky*.42*(1.-smoothstep(0.,.07,open))*exp(-s2/(22.*u))*smoothstep(-.6,1.,gc.y/in2.y)*step(sd,0.);
 // ---- light bloom off the pane onto everything near it
 col+=uSky*(.10*open+.55*uFlash)*exp(-max(s2,0.)/(150.*u))*(s2>0.?1.:.25);
 // ---- foreground seats, out of focus
 float sw=uPortrait>.5?uRes.x*.503:max(uRes.x*.215,300.);
 float gap=uPortrait>.5?uRes.x*1.02:uRes.x*.463;
 float base=uBase;
 float off=uPortrait>.5?uRes.x*.5+gap*.5:uC.x+gap*.36;
 float fx=p.x+uPtr.x*-16.-off;
 float id=floor(fx/gap+.5);
 vec2 sp2=vec2(fx-id*gap,p.y+uPtr.y*-8.-base-uRes.y*.6);
 float soft=uPortrait>.5?5.:8.;
 float sds=box(sp2,vec2(sw,uRes.y*.6),sw*.42);
 float sm=smoothstep(soft,-soft,sds);
 vec2 sn=normalize(vec2(box(sp2+vec2(2,0),vec2(sw,uRes.y*.6),sw*.42)-box(sp2-vec2(2,0),vec2(sw,uRes.y*.6),sw*.42),box(sp2+vec2(0,2),vec2(sw,uRes.y*.6),sw*.42)-box(sp2-vec2(0,2),vec2(sw,uRes.y*.6),sw*.42))+1e-5);
 vec2 tl=normalize(uC-p);
 float rimS=clamp(dot(sn,tl),0.,1.)*smoothstep(-90.,0.,sds);
 vec3 seatC=uSeat*(.16+.20*open+.55*smoothstep(uRes.y*.22,0.,p.y-base)*(.25+.5*open))+uSeat*lite*rimS*.95;
 seatC+=uAcc*smoothstep(4.5,0.,abs(sds+22.))*(.10+.42*rimS*open+.10*open)*(uPortrait>.5?1.:.45);
 seatC*=1.-.6*smoothstep(0.,uRes.y*.26,p.y-base);
 if(uPortrait>.5)col=mix(col,uNight,smoothstep(0.,uRes.y*.12,p.y-base)*.9);
 col=mix(col,seatC,sm*.985);
 // ---- room falloff, so white text always sits on dark
 float vt=smoothstep(uRes.y*(uPortrait>.5?.10:.20),0.,p.y),vb=uPortrait>.5?smoothstep(uBase-40.,uBase+84.,p.y):smoothstep(uRes.y*.64,uRes.y*.98,p.y);
 col=mix(col,uNight,vt*.74);col=mix(col,uNight,vb*.72);
 col*=1.-.30*pow(length((wc-.5)*vec2(1.15,.7)),2.2)*2.;
 col=col/(1.+max(col-.82,0.)*.9);
 col+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)*.018;
 o=vec4(col,1.);
}`,he=[`outbound`,`turning`,`inbound`,`turning`],N=`https://framerusercontent.com/images/`,P=(e,t,n,r,i,a,o=1.3,s=``)=>({image:{src:`${N}${e}.webp`},name:t,focusX:n,focusY:r,zoom:i,frost:a,vivid:o,light:s}),F=[P(`2nJwobfBXq8lchDUj14W7kUONU`,`Sky 1 of 6. Weather, keeping its distance`,.3,.36,.85,.4,1.2,`#FF9A4A`),P(`Yrmcc2WH0AeOZhjTAsZJ8JqqpTQ`,`Sky 2 of 6. Early, before anyone else is up`,.5,.6,.85,.4,1.4,`#FF9FA6`),P(`PoA2z7mIkJ3mY2ETr5LEkiTfKs`,`Sky 3 of 6. A cloud with opinions`,.45,.52,.95,.25,1.45,`#8FB4E0`),P(`g9PLPhNxcOdU3ertgeorEXjg`,`Sky 4 of 6. Amber, twice today`,.5,.5,.95,.3,1.1,`#FFB347`),P(`5TSPaa21WFR2yHUHgpVSiU8WMio`,`Sky 5 of 6. Solar wind, no turbulence`,.68,.55,.85,.9,1.15,`#8C7BFF`),P(`18kcbGqt57uPyLvDmlCiK1T12A`,`Sky 6 of 6. Somebody else's evening`,.4,.4,.8,.8,1.15,`#E8705A`)],w(M,{intro:{type:E.String,title:`Intro`,displayTextArea:!0,defaultValue:`We take off, circle and never land. You get the window seat.`},action:{type:E.String,title:`Button`,defaultValue:`Pull the shade`},skies:{type:E.Array,title:`Skies`,control:{type:E.Object,controls:{image:{type:E.ResponsiveImage,title:`Photo`},name:{type:E.String,title:`Name`,defaultValue:`Morning`},focusX:{type:E.Number,title:`Focus X`,min:0,max:1,step:.01,defaultValue:.5},focusY:{type:E.Number,title:`Focus Y`,min:0,max:1,step:.01,defaultValue:.5},zoom:{type:E.Number,title:`Crop`,min:.2,max:1.2,step:.01,defaultValue:.7},vivid:{type:E.Number,title:`Colour`,min:.5,max:2.5,step:.05,defaultValue:1.3},light:{type:E.Color,title:`Cabin light`,optional:!0},frost:{type:E.Number,title:`Frost`,min:0,max:1,step:.05,defaultValue:.5}}}},lapSeconds:{type:E.Number,title:`Lap`,unit:`s`,min:30,max:600,defaultValue:240},preloaderSeconds:{type:E.Number,title:`Intro timer`,unit:`s`,min:3,max:8,step:.1,defaultValue:3.2},wordFont:{type:E.Font,title:`Wordmark`,controls:`basic`},textFont:{type:E.Font,title:`Text`,controls:`basic`},accent:{type:E.Color,title:`Accent`,defaultValue:`#F5C84F`},ink:{type:E.Color,title:`Ink`,defaultValue:`#1B1326`},night:{type:E.Color,title:`Night`,defaultValue:`#1B1326`},wall:{type:E.Color,title:`Wall`,defaultValue:`#D9CDD0`},seat:{type:E.Color,title:`Seat`,defaultValue:`#8C2A3A`}})})))()}var ge,L,_e,R,ve,z,B,V,H,U,ye;function be(){return(be=e((()=>{p(),T(),v(),n(),I(),k(),ge=ne(M),L={nrAMVJ4MT:`(min-width: 810px) and (max-width: 1199.98px)`,r_j6jT3Hs:`(min-width: 1200px) and (max-width: 1439.98px)`,WQLkyLRf1:`(min-width: 1440px)`,zF0xYr_28:`(max-width: 809.98px)`},_e=[],R=`framer-093ik`,ve={nrAMVJ4MT:`framer-v-sd7kfu`,r_j6jT3Hs:`framer-v-3ws9j0`,WQLkyLRf1:`framer-v-72rtr7`,zF0xYr_28:`framer-v-obpy20`},z=(e,t,n)=>e&&t?`position`:n,B={"Desktop(L)":`WQLkyLRf1`,Desktop:`r_j6jT3Hs`,Phone:`zF0xYr_28`,Tablet:`nrAMVJ4MT`},V=({value:e})=>re()?null:/*#__PURE__*/ d(`style`,{dangerouslySetInnerHTML:{__html:e},"data-framer-html-style":``}),H=({height:e,id:t,width:n,...r})=>({...r,variant:B[r.variant]??r.variant??`WQLkyLRf1`}),U=D(/* @__PURE__ */ f(function(e,n){let r=h(null),i=n??r;o();let{activeLocale:a,contentLocale:s,setLocale:c}=te();x();let{style:f,className:p,layoutId:m,variant:v,...ne}=H(e),re=t(()=>A({},s),[s]);b(re);let[S,w]=ie(v,L,!1),T=ae(R),se=l(oe)?.isLayoutTemplate,E=!!l(g)?.transition?.layout,D=z(se,E),k=C(`LL1GIJzHR`),le=h(null);return ee({}),/*#__PURE__*/ d(oe.Provider,{value:{activeVariantId:S,humanReadableVariantMap:B,primaryVariantId:`WQLkyLRf1`,variantClassNames:ve},children:/*#__PURE__*/ u(_,{id:m??`augiA20Il`,children:[/*#__PURE__*/ d(V,{value:`html body { background: var(--token-Q5IkfOBEB); }`}),/*#__PURE__*/ d(y.div,{...ne,className:ae(T,`framer-72rtr7`,p),ref:i,style:{...f},children:/*#__PURE__*/ d(y.main,{className:`framer-11bdy0u`,"data-framer-name":`Main`,id:k,layout:D,ref:le,children:/*#__PURE__*/ d(`section`,{className:`framer-y9omje`,"data-framer-name":`Window`,children:/*#__PURE__*/ d(O,{children:/*#__PURE__*/ d(ce,{className:`framer-f7vdvy-container`,"data-framer-name":`Cabin window`,isAuthoredByUser:!0,name:`Cabin window`,nodeId:`SQRxgeu_P`,scopeId:`augiA20Il`,children:/*#__PURE__*/ d(M,{accent:`var(--token-dGkKE_LrG)`,action:`Pull the shade`,height:`100%`,id:`SQRxgeu_P`,ink:`var(--token-Q5IkfOBEB)`,intro:`We take off, circle and never land. You get the window seat.`,lapSeconds:240,layoutId:`SQRxgeu_P`,name:`Cabin window`,night:`var(--token-Q5IkfOBEB)`,seat:`var(--token-vVJ91VhQc)`,skies:[],style:{height:`100%`,width:`100%`},textFont:{fontFamily:`"Sofia Sans", "Sofia Sans Placeholder", sans-serif`,fontStyle:`normal`,fontWeight:500},wall:`var(--token-ARy76lnsK)`,width:`100%`,wordFont:{fontFamily:`"Sofia Sans Extra Condensed", "Sofia Sans Extra Condensed Placeholder", sans-serif`,fontStyle:`normal`,fontWeight:900}})})})})})}),/*#__PURE__*/ d(`div`,{id:`overlay`})]})})}),[`.framer-093ik.framer-lux5qc, .framer-093ik .framer-lux5qc { display: block; }`,`.framer-093ik.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-Q5IkfOBEB); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1000px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,`.framer-093ik .framer-11bdy0u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,`.framer-093ik .framer-y9omje { align-content: flex-start; align-items: flex-start; background-color: var(--token-Q5IkfOBEB); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: flex-start; min-height: 340px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,`.framer-093ik .framer-f7vdvy-container { flex: 1 0 0px; height: 1px; position: relative; width: 100%; }`,`@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-093ik.framer-72rtr7 { width: 1200px; }}`,`@media (min-width: 810px) and (max-width: 1199.98px) { .framer-093ik.framer-72rtr7 { width: 810px; }}`,`@media (max-width: 809.98px) { .framer-093ik.framer-72rtr7 { width: 390px; }}`],`framer-093ik`),U.displayName=`Home`,U.defaultProps={height:1728,width:1440},se(U,[{explicitInter:!0,fonts:[{cssFamilyName:`Sofia Sans Extra Condensed`,source:`google`,style:`normal`,uiFamilyName:`Sofia Sans Extra Condensed`,url:`assets/fonts/sofia-sans-extra-condensed-black.woff2`,weight:`900`},{cssFamilyName:`Sofia Sans`,source:`google`,style:`normal`,uiFamilyName:`Sofia Sans`,url:`https://fonts.gstatic.com/s/sofiasans/v20/Yq6E-LCVXSLy9uPBwlAThu1SY8Cx8rlT69BIsK3orvKCXl8k.woff2`,weight:`500`}]},...ge],{supportsExplicitInterCodegen:!0}),ye={exports:{Props:{type:`tsType`,annotations:{framerContractVersion:`1`}},queryParamNames:{type:`variable`,annotations:{framerContractVersion:`1`}},default:{type:`reactComponent`,name:`FrameraugiA20Il`,slots:[],annotations:{framerIntrinsicHeight:`1728`,framerAcceptsLayoutTemplate:`true`,framerScrollSections:`{"LL1GIJzHR":{"pattern":":LL1GIJzHR","name":"main"}}`,framerLayoutTemplateFlowEffect:`true`,framerIntrinsicWidth:`1440`,framerContractVersion:`1`,framerResponsiveScreen:`true`,framerColorSyntax:`true`,framerImmutableVariables:`true`,framerCanvasComponentVariantDetails:`{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"r_j6jT3Hs":{"layout":["fixed","fixed"]},"nrAMVJ4MT":{"layout":["fixed","fixed"]},"zF0xYr_28":{"layout":["fixed","fixed"]}}}`,framerComponentViewportWidth:`true`,framerAutoSizeImages:`true`,framerDisplayContentsDiv:`false`}},__FramerMetadata__:{type:`variable`}}}})))()}be();export{ye as __FramerMetadata__,U as default,_e as queryParamNames};
//# sourceMappingURL=3Cx_5Ds7Esb6ZaOwYtpfDVfax9-QNeCc490TIlK-CqY.Yr2E1idL.mjs.map