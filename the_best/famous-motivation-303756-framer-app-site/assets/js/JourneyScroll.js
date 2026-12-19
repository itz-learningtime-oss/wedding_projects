import{jsx as _jsx,jsxs as _jsxs,Fragment as _Fragment}from"react/jsx-runtime";import{forwardRef,useEffect,useRef,useState}from"react";import{RenderTarget}from"framer";// Keep these in milestone order. Add the IDs of milestone 5, 6, etc. here
// after creating their native Active variants in Framer.
const variants=["bYCLsCp9e","AaFNrj6zn","wKgKbMuSw","CLznxVLbY"];const ease="cubic-bezier(.22,1,.36,1)";const clamp=(value,min=0,max=1)=>Math.min(max,Math.max(min,value));const css=`
#journey { scroll-margin-top:40px; }
.wedfully-journey {
    isolation:isolate;
    overflow:visible!important;
    max-width:100%;
    --card-gap:16px;
    --visible-cards:3;
    --card-width:calc((100% - 32px) / 3);
    --journey-shift:0px;
    --marker:0px;
    --fill:0;
    --timeline-y:494px;
}

/* The existing Journey Cards frame becomes the clipped carousel viewport. */
.wedfully-journey [data-framer-name="Journey Cards"] {
    display:flex!important;
    width:100%!important;
    max-width:100%!important;
    gap:var(--card-gap)!important;
    overflow:hidden!important;
    align-items:flex-end!important;
    justify-content:flex-start!important;
}

.wedfully-journey [data-framer-name^="Journey Card "] {
    flex:0 0 var(--card-width)!important;
    width:var(--card-width)!important;
    min-width:0!important;
    opacity:1!important;
    transform:translate3d(calc(-1 * var(--journey-shift)),0,0)!important;
    transition:transform .72s ${ease}, opacity .45s ${ease}!important;
    will-change:transform;
}

/* Keep the existing native variant responsible for the active-card design. */
.wedfully-journey [data-framer-name^="Journey Card "][data-journey-visible="false"] {
    pointer-events:none!important;
}

.wedfully-journey [data-framer-name="Journey Track"],
.wedfully-journey [data-framer-name="Journey Fill"] {
    position:absolute!important;
    left:0!important;
    right:auto!important;
    top:var(--timeline-y)!important;
    width:100%!important;
    height:1px!important;
    transform:none!important;
}
.wedfully-journey [data-framer-name="Journey Track"] {
    background:var(--token-032426c9-5c89-4c42-aa68-b562d0d250c6);
}
.wedfully-journey [data-framer-name="Journey Fill"] {
    background:var(--token-46caea33-543b-4329-a26a-8a2557a6af85);
    transform:scaleX(var(--fill))!important;
    transform-origin:left center!important;
}
.wedfully-journey [data-framer-name="Journey Track"] > *,
.wedfully-journey [data-framer-name="Journey Fill"] > * {
    visibility:hidden;
}

.wedfully-journey [data-framer-name^="Journey Year "] {
    position:absolute!important;
    top:calc(var(--timeline-y) - 5px)!important;
    right:auto!important;
    width:60px!important;
    height:60px!important;
    transform:none!important;
    cursor:pointer;
}
.wedfully-journey [data-framer-name^="Journey Year "] > div {
    width:60px!important;
    height:60px!important;
    display:flex!important;
    flex-direction:column!important;
    justify-content:flex-end!important;
    align-items:center!important;
    overflow:visible!important;
}
.wedfully-journey [data-framer-name^="Journey Year "] > div > div:first-child {
    visibility:hidden!important;
}
.wedfully-journey [data-framer-name^="Journey Year "]::before {
    content:"";
    position:absolute;
    left:25px;
    top:0;
    width:10px;
    height:10px;
    border-radius:50%;
    background:var(--token-5ac8e713-5ad7-4be6-85cd-34350a902ea4);
}
.wedfully-journey::after {
    content:"";
    pointer-events:none;
    position:absolute;
    z-index:2;
    top:calc(var(--timeline-y) - 30px);
    left:calc(var(--marker) - 30px);
    width:60px;
    height:60px;
    box-sizing:border-box;
    border:2px solid var(--token-46caea33-543b-4329-a26a-8a2557a6af85);
    border-radius:50%;
    background:radial-gradient(circle,var(--token-46caea33-543b-4329-a26a-8a2557a6af85) 0 7px,transparent 7.5px),var(--token-40ca3b9d-6318-4b48-b06a-557f2d7026e0);
    transition:left .72s ${ease};
}
.wedfully-journey [data-framer-name^="Journey Year "]:focus-visible {
    outline:2px solid var(--token-46caea33-543b-4329-a26a-8a2557a6af85);
    outline-offset:6px;
    border-radius:8px;
}

/* Tablet: exactly two cards in the clipped viewport. */
.wedfully-journey[data-mode="tablet"] {
    --visible-cards:2;
    --card-gap:12px;
}

@media(prefers-reduced-motion:reduce) {
    .wedfully-journey *, .wedfully-journey::after {
        animation:none!important;
        transition:none!important;
    }
}
`;export function withJourneyScroll(Component){return /*#__PURE__*/forwardRef(function JourneyScroll(props,forwardedRef){const root=useRef(null);const[active,setActive]=useState(0);const[mode,setMode]=useState("desktop");const[enabled,setEnabled]=useState(false);const isCanvas=RenderTarget.current()===RenderTarget.canvas;useEffect(()=>{if(isCanvas)return;const updateEnabled=()=>setEnabled(window.innerWidth>=810);updateEnabled();window.addEventListener("resize",updateEnabled);return()=>window.removeEventListener("resize",updateEnabled);},[isCanvas]);useEffect(()=>{if(isCanvas||!enabled||!root.current)return;const node=root.current;const runway=node.closest('[data-framer-name="Journey Scroll Runway"]');if(!runway)return;const sticky=node.closest('[data-framer-name="Journey Sticky Timeline"]')||node;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");const originalHeight=runway.style.height;const originalTop=sticky.style.top;const originalPosition=sticky.style.position;let frame=0;let current=-1;let top=24;let distance=1;let start=0;let milestoneCount=1;let visibleCount=3;let currentMode="desktop";const cards=()=>Array.from(node.querySelectorAll('[data-framer-name^="Journey Card "]'));const years=()=>Array.from(node.querySelectorAll('[data-framer-name^="Journey Year "]'));const viewport=()=>node.querySelector('[data-framer-name="Journey Cards"]');const getMode=()=>{const width=window.innerWidth;if(width<1200)return"tablet";return"desktop";};const getVisibleCount=nextMode=>nextMode==="tablet"?2:3;const windowStartFor=index=>{const maxStart=Math.max(0,milestoneCount-visibleCount);const preferred=visibleCount===3?index-1:visibleCount===2?index-1:index;return Math.max(0,Math.min(maxStart,preferred));};const syncCarousel=()=>{const frame=viewport();if(!frame)return;const gap=parseFloat(getComputedStyle(frame).gap)||0;const cardWidth=(frame.clientWidth-gap*(visibleCount-1))/visibleCount;node.style.setProperty("--card-width",`${cardWidth}px`);const windowStart=windowStartFor(Math.max(0,current));const shift=windowStart*(cardWidth+gap);node.style.setProperty("--journey-shift",`${shift}px`);cards().forEach((card,index)=>{const visible=index>=windowStart&&index<windowStart+visibleCount;card.dataset.journeyVisible=String(visible);card.dataset.journeyActive=String(index===current);card.setAttribute("aria-hidden",String(!visible));card.inert=!visible;});};const syncTimeline=()=>{const width=node.clientWidth;const windowStart=windowStartFor(Math.max(0,current));const frame=viewport();// Position the line from the cards' real bottom edge instead
// of relying on a fixed card or section height.
if(frame){const timelineY=frame.offsetTop+frame.offsetHeight+54;node.style.setProperty("--timeline-y",`${timelineY}px`);}const gap=frame?parseFloat(getComputedStyle(frame).gap)||0:0;const cardWidth=frame?(frame.clientWidth-gap*(visibleCount-1))/visibleCount:width/visibleCount;years().forEach((year,index)=>{const visible=index>=windowStart&&index<windowStart+visibleCount;const slot=index-windowStart;const center=cardWidth/2+Math.max(0,slot)*(cardWidth+gap);year.style.setProperty("left",`calc(${center}px - 30px)`,"important");year.style.setProperty("visibility",visible?"visible":"hidden","important");year.style.setProperty("pointer-events",visible?"auto":"none","important");year.setAttribute("aria-hidden",String(!visible));year.inert=!visible;});const activeSlot=Math.max(0,Math.min(visibleCount-1,Math.max(0,current)-windowStart));const marker=cardWidth/2+activeSlot*(cardWidth+gap);node.style.setProperty("--marker",`${marker}px`);node.style.setProperty("--fill",String(clamp(marker/Math.max(1,width))));};const decorate=()=>{years().forEach((year,index)=>{year.setAttribute("role","button");year.tabIndex=0;year.setAttribute("aria-label",`Go to ${year.textContent?.trim()||`milestone ${index+1}`}`);year.setAttribute("aria-pressed",String(index===current));});syncCarousel();syncTimeline();};const measure=()=>{milestoneCount=Math.max(1,Math.min(cards().length,years().length));const nextMode=getMode();currentMode=nextMode;node.dataset.mode=nextMode;visibleCount=Math.min(getVisibleCount(nextMode),milestoneCount);setMode(nextMode);node.style.setProperty("--visible-cards",String(visibleCount));sticky.style.position=originalPosition;const h=window.innerHeight;top=Math.max(24,(h-node.offsetHeight)/2);// Roughly 80vh of scroll time per transition.
distance=h*Math.max(1,milestoneCount*.8);runway.style.height=`${node.offsetHeight+distance}px`;sticky.style.top=`${top}px`;start=runway.getBoundingClientRect().top+window.scrollY-top;decorate();};const update=()=>{frame=0;start=runway.getBoundingClientRect().top+window.scrollY-top;const progress=clamp((window.scrollY-start)/distance);const index=Math.min(milestoneCount-1,Math.floor(progress*milestoneCount));if(index!==current){current=index;setActive(index);decorate();}else{syncCarousel();syncTimeline();}};const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};const resize=()=>{measure();schedule();};const navigate=event=>{const target=event.target?.closest('[data-framer-name^="Journey Year "]');if(!target||!node.contains(target))return;if(event instanceof KeyboardEvent&&!["Enter"," "].includes(event.key))return;const index=years().indexOf(target);if(index<0||index>=milestoneCount)return;event.preventDefault();event.stopPropagation();measure();window.scrollTo({top:start+distance*(index+.5)/milestoneCount,behavior:reduced.matches?"auto":"smooth"});};const mutations=new MutationObserver(()=>{milestoneCount=Math.max(1,Math.min(cards().length,years().length));decorate();});const observer=new ResizeObserver(resize);mutations.observe(node,{childList:true,subtree:true});observer.observe(node);window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",resize);window.addEventListener("pageshow",resize);reduced.addEventListener("change",resize);node.addEventListener("click",navigate,true);node.addEventListener("keydown",navigate,true);measure();schedule();return()=>{cancelAnimationFrame(frame);mutations.disconnect();observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",resize);window.removeEventListener("pageshow",resize);reduced.removeEventListener("change",resize);node.removeEventListener("click",navigate,true);node.removeEventListener("keydown",navigate,true);runway.style.height=originalHeight;sticky.style.top=originalTop;sticky.style.position=originalPosition;};},[isCanvas,enabled]);// Keep the native Framer component completely untouched in the
// editor Canvas and at the Phone breakpoint (809px and below).
if(isCanvas||!enabled)return /*#__PURE__*/_jsx(Component,{...props,ref:forwardedRef});return /*#__PURE__*/_jsxs(_Fragment,{children:[/*#__PURE__*/_jsx("style",{children:css}),/*#__PURE__*/_jsx(Component,{...props,ref:value=>{root.current=value;if(typeof forwardedRef==="function")forwardedRef(value);else if(forwardedRef)forwardedRef.current=value;},variant:variants[Math.min(active,variants.length-1)],transition:{duration:.72,ease:[.22,1,.36,1]},className:`${props.className||""} wedfully-journey`,"data-step":active,"data-mode":mode})]});});}
export const __FramerMetadata__ = {"exports":{"withJourneyScroll":{"type":"reactHoc","name":"withJourneyScroll","annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./JourneyScroll.map