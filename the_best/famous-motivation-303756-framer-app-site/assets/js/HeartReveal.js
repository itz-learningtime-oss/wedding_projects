import{jsx as _jsx,jsxs as _jsxs}from"react/jsx-runtime";import{addPropertyControls,ControlType,useIsStaticRenderer}from"framer";import{motion,useScroll,useSpring,useTransform}from"framer-motion";import{useEffect,useId,useRef,useState}from"react";/* =========================================================
   WEDFULLY — HEART IMAGE REVEAL

   - Heart grows based on viewport height
   - Image reveals more as heart grows
   - Names follow heart edges
   - Names stop before parent edges
   - Editable typography and spacing
========================================================= */const HEART_RATIO=1.08;/* =========================================================
   HEART SHAPE
========================================================= */const HEART_PATH="M 0.500 0.900 "+"C 0.445 0.850 0.120 0.675 0.070 0.390 "+"C 0.030 0.165 0.180 0.055 0.340 0.090 "+"C 0.420 0.108 0.475 0.175 0.500 0.245 "+"C 0.525 0.175 0.580 0.108 0.660 0.090 "+"C 0.820 0.055 0.970 0.165 0.930 0.390 "+"C 0.880 0.675 0.555 0.850 0.500 0.900 Z";/* =========================================================
   SCREEN
========================================================= */function useScreen(){const[screen,setScreen]=useState("desktop");useEffect(()=>{const update=()=>{const width=window.innerWidth;if(width<809){setScreen("mobile");}else if(width<=1199){setScreen("tablet");}else{setScreen("desktop");}};update();window.addEventListener("resize",update);return()=>{window.removeEventListener("resize",update);};},[]);return screen;}/* =========================================================
   VIEWPORT
========================================================= */function useViewportSize(){const[size,setSize]=useState({width:1440,height:900});useEffect(()=>{const update=()=>{const nextWidth=window.innerWidth;const nextHeight=window.innerHeight;setSize(previous=>{const isMobileViewport=nextWidth<809;const wasMobileViewport=previous.width<809;const widthIsStable=Math.abs(nextWidth-previous.width)<=2;/*
                 * Mobile Safari fires resize events while its browser bars
                 * open and close during an ordinary scroll. Only the height
                 * changes, so accepting those events makes every vh-based
                 * heart and name position jump several times. Keep the
                 * measured mobile height stable unless the viewport width
                 * genuinely changes (rotation or breakpoint resize).
                 */if(isMobileViewport&&wasMobileViewport&&widthIsStable){return previous;}if(nextWidth===previous.width&&nextHeight===previous.height){return previous;}return{width:nextWidth,height:nextHeight};});};update();window.addEventListener("resize",update);return()=>{window.removeEventListener("resize",update);};},[]);return size;}/* =========================================================
   IMAGE
========================================================= */function getImageSrc(image){if(!image)return"";if(typeof image==="string"){return image;}return image.src||"";}/* =========================================================
   ANIMATED COMPONENT
========================================================= */function AnimatedHeartReveal(props){const{image,leftText,rightText,nameFont,textSize,textColor,nameGap,edgePadding,sectionHeight,startHeartHeight,endHeartHeight,imageStartScale,stiffness,damping,mass,imagePositionX,imagePositionY,overlayColor,overlayOpacity}=props;const sectionRef=useRef(null);const stageRef=useRef(null);const leftNameRef=useRef(null);const rightNameRef=useRef(null);const screen=useScreen();const viewport=useViewportSize();const imageSrc=getImageSrc(image);const uniqueId=useId();const clipId=`wedfully-heart-${uniqueId.replace(/:/g,"")}`;/* =====================================================
       MEASURE STAGE + NAME WIDTHS
    ===================================================== */const[stageWidth,setStageWidth]=useState(viewport.width);const[leftNameWidth,setLeftNameWidth]=useState(120);const[rightNameWidth,setRightNameWidth]=useState(120);const[leftNameHeight,setLeftNameHeight]=useState(56);const[rightNameHeight,setRightNameHeight]=useState(56);useEffect(()=>{const measure=()=>{if(stageRef.current){setStageWidth(stageRef.current.getBoundingClientRect().width);}if(leftNameRef.current){const bounds=leftNameRef.current.getBoundingClientRect();setLeftNameWidth(bounds.width);setLeftNameHeight(bounds.height);}if(rightNameRef.current){const bounds=rightNameRef.current.getBoundingClientRect();setRightNameWidth(bounds.width);setRightNameHeight(bounds.height);}};measure();const observer=new ResizeObserver(measure);if(stageRef.current){observer.observe(stageRef.current);}if(leftNameRef.current){observer.observe(leftNameRef.current);}if(rightNameRef.current){observer.observe(rightNameRef.current);}window.addEventListener("resize",measure);return()=>{observer.disconnect();window.removeEventListener("resize",measure);};},[leftText,rightText,textSize,nameFont]);/* =====================================================
       RESPONSIVE VALUES
    ===================================================== */const responsiveStartHeight=screen==="desktop"?startHeartHeight:screen==="tablet"?Math.min(startHeartHeight+2,30):Math.min(startHeartHeight+7,38);const responsiveEndHeight=screen==="desktop"?endHeartHeight:screen==="tablet"?Math.min(endHeartHeight,74):Math.min(endHeartHeight,42);const responsiveTextSize=screen==="desktop"?textSize:screen==="tablet"?textSize*.72:textSize*.46;const responsiveGap=screen==="desktop"?nameGap:screen==="tablet"?nameGap*.7:nameGap*.5;const responsiveEdgePadding=screen==="desktop"?edgePadding:screen==="tablet"?Math.max(20,edgePadding*.7):Math.max(12,edgePadding*.45);/* =====================================================
       SCROLL
    ===================================================== */const{scrollYProgress}=useScroll({target:sectionRef,offset:screen==="mobile"?["start 85%","end 15%"]:["start start","end end"]});/* =====================================================
       HEART HEIGHT VALUES
    ===================================================== */const startHeightPx=viewport.height*(responsiveStartHeight/100);const endHeightPx=viewport.height*(responsiveEndHeight/100);const midHeight1=Math.min(endHeightPx,Math.max(startHeightPx+viewport.height*.14,viewport.height*.36));const midHeight2=Math.min(endHeightPx,Math.max(startHeightPx+viewport.height*.34,viewport.height*.56));/* =====================================================
       HEART HEIGHT
    ===================================================== */const rawHeartHeight=useTransform(scrollYProgress,[0,.04,.16,.34,.57,1],[startHeightPx,startHeightPx,midHeight1,midHeight2,endHeightPx,endHeightPx]);const heartHeight=useSpring(rawHeartHeight,{stiffness,damping,mass});/* =====================================================
       HEART WIDTH
    ===================================================== */const rawHeartWidth=useTransform(scrollYProgress,[0,.04,.16,.34,.57,1],[startHeightPx*HEART_RATIO,startHeightPx*HEART_RATIO,midHeight1*HEART_RATIO,midHeight2*HEART_RATIO,endHeightPx*HEART_RATIO,endHeightPx*HEART_RATIO]);const heartWidth=useSpring(rawHeartWidth,{stiffness,damping,mass});/* =====================================================
       IMAGE REVEAL

       Start:
       image is zoomed in

       End:
       image reaches normal 1x scale

       Result:
       heart grows AND more image area becomes visible.
    ===================================================== */const imageRevealScale=useTransform(scrollYProgress,[0,.05,.2,.38,.57,1],[imageStartScale,imageStartScale,Math.max(1,imageStartScale-.15),Math.max(1,imageStartScale-.3),1,1]);/* =====================================================
       NAME POSITIONS
    ===================================================== */const leftNameX=useTransform(heartWidth,currentHeartWidth=>{const center=stageWidth/2;const desiredX=center-currentHeartWidth/2-responsiveGap-leftNameWidth;return Math.max(responsiveEdgePadding,desiredX);});const rightNameX=useTransform(heartWidth,currentHeartWidth=>{const center=stageWidth/2;const desiredX=center+currentHeartWidth/2+responsiveGap;const maxX=stageWidth-responsiveEdgePadding-rightNameWidth;return Math.min(desiredX,maxX);});/* Mobile keeps the same edge-following logic, rotated vertically. */const topNameY=useTransform(heartHeight,currentHeartHeight=>{const center=viewport.height/2;return center-currentHeartHeight/2-responsiveGap-leftNameHeight;});const bottomNameY=useTransform(heartHeight,currentHeartHeight=>{const center=viewport.height/2;return center+currentHeartHeight/2+responsiveGap;});/* =====================================================
       RENDER
    ===================================================== */return /*#__PURE__*/_jsxs("section",{ref:sectionRef,style:{position:"relative",width:"100%",height:screen==="mobile"?"100svh":`${sectionHeight}vh`,overflow:"visible"},children:[/*#__PURE__*/_jsx("svg",{width:"0",height:"0","aria-hidden":"true",focusable:"false",style:{position:"absolute",pointerEvents:"none"},children:/*#__PURE__*/_jsx("defs",{children:/*#__PURE__*/_jsx("clipPath",{id:clipId,clipPathUnits:"objectBoundingBox",children:/*#__PURE__*/_jsx("path",{d:HEART_PATH})})})}),/*#__PURE__*/_jsxs("div",{ref:stageRef,style:{position:screen==="mobile"?"relative":"sticky",top:0,width:"100%",height:screen==="mobile"?"100svh":"100vh",overflow:"hidden",boxSizing:"border-box"},children:[/*#__PURE__*/_jsx(motion.div,{className:"wedfully-heart-name-top",ref:leftNameRef,style:{position:"absolute",left:screen==="mobile"?"50%":leftNameX,top:screen==="mobile"?topNameY:"50%",translate:screen==="mobile"?"-50% 0":"0 -50%",...nameFont,fontSize:`${responsiveTextSize}px`,color:textColor,lineHeight:1,whiteSpace:"nowrap",textAlign:screen==="mobile"?"center":"right",zIndex:10,pointerEvents:"none"},children:leftText}),/*#__PURE__*/_jsx(motion.div,{className:"wedfully-heart-name-bottom",ref:rightNameRef,style:{position:"absolute",left:screen==="mobile"?"50%":rightNameX,top:screen==="mobile"?bottomNameY:"50%",translate:screen==="mobile"?"-50% 0":"0 -50%",...nameFont,fontSize:`${responsiveTextSize}px`,color:textColor,lineHeight:1,whiteSpace:"nowrap",textAlign:screen==="mobile"?"center":"left",zIndex:10,pointerEvents:"none"},children:rightText}),/*#__PURE__*/_jsxs(motion.div,{style:{position:"absolute",left:"50%",top:"50%",translateX:"-50%",translateY:"-50%",width:heartWidth,height:heartHeight,overflow:"hidden",clipPath:`url(#${clipId})`,WebkitClipPath:`url(#${clipId})`,background:"#E8DED7",willChange:"width,height",pointerEvents:"none",zIndex:2},children:[imageSrc?/*#__PURE__*/_jsx(motion.img,{src:imageSrc,alt:image?.alt||"",draggable:false,style:{position:"absolute",left:"50%",top:"50%",width:"100%",height:"100%",translateX:"-50%",translateY:"-50%",scale:imageRevealScale,objectFit:"cover",objectPosition:`${imagePositionX}% ${imagePositionY}%`,display:"block",userSelect:"none",pointerEvents:"none",willChange:"transform"}}):/*#__PURE__*/_jsx("div",{style:{position:"absolute",inset:0,background:"#E8DED7"}}),overlayOpacity>0&&/*#__PURE__*/_jsx("div",{style:{position:"absolute",inset:0,background:overlayColor,opacity:overlayOpacity,pointerEvents:"none"}})]})]})]});}/* =========================================================
   STATIC FRAMER CANVAS
========================================================= */function StaticHeartReveal(props){const{image,leftText,rightText,nameFont,textSize,textColor,nameGap,edgePadding,startHeartHeight,imagePositionX,imagePositionY,overlayColor,overlayOpacity,imageStartScale}=props;const imageSrc=getImageSrc(image);const uniqueId=useId();const clipId=`wedfully-static-${uniqueId.replace(/:/g,"")}`;const mobileStaticHeartHeight=Math.min(startHeartHeight+7,38);const mobileStaticNameGap=nameGap*.5;return /*#__PURE__*/_jsxs("div",{style:{position:"relative",width:"100%",height:"100%",minHeight:500,overflow:"hidden"},children:[/*#__PURE__*/_jsx("style",{children:`
                @media (max-width: 808px) {
                    .wedfully-static-heart-name-top {
                        left: 50% !important;
                        right: auto !important;
                        top: calc(50% - ${mobileStaticHeartHeight/2}vh - ${mobileStaticNameGap}px - 1em) !important;
                        bottom: auto !important;
                        transform: translateX(-50%) !important;
                        width: calc(100% - 32px) !important;
                        font-size: ${textSize*.46}px !important;
                        text-align: center !important;
                    }

                    .wedfully-static-heart-name-bottom {
                        left: 50% !important;
                        right: auto !important;
                        top: calc(50% + ${mobileStaticHeartHeight/2}vh + ${mobileStaticNameGap}px) !important;
                        bottom: auto !important;
                        transform: translateX(-50%) !important;
                        width: calc(100% - 32px) !important;
                        font-size: ${textSize*.46}px !important;
                        text-align: center !important;
                    }

                    .wedfully-static-heart-media {
                        height: ${mobileStaticHeartHeight}vh !important;
                        width: ${mobileStaticHeartHeight*HEART_RATIO}vh !important;
                    }
                }
            `}),/*#__PURE__*/_jsx("svg",{width:"0",height:"0","aria-hidden":"true",children:/*#__PURE__*/_jsx("defs",{children:/*#__PURE__*/_jsx("clipPath",{id:clipId,clipPathUnits:"objectBoundingBox",children:/*#__PURE__*/_jsx("path",{d:HEART_PATH})})})}),/*#__PURE__*/_jsx("div",{className:"wedfully-static-heart-name-top",style:{position:"absolute",left:`${edgePadding}px`,top:"50%",transform:"translateY(-50%)",...nameFont,fontSize:`${textSize}px`,color:textColor,lineHeight:1,whiteSpace:"nowrap"},children:leftText}),/*#__PURE__*/_jsxs("div",{className:"wedfully-static-heart-media",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",height:`${startHeartHeight}vh`,width:`${startHeartHeight*HEART_RATIO}vh`,overflow:"hidden",clipPath:`url(#${clipId})`,WebkitClipPath:`url(#${clipId})`},children:[imageSrc?/*#__PURE__*/_jsx("img",{src:imageSrc,alt:"",draggable:false,style:{position:"absolute",left:"50%",top:"50%",width:"100%",height:"100%",transform:`translate(-50%, -50%) scale(${imageStartScale})`,objectFit:"cover",objectPosition:`${imagePositionX}% ${imagePositionY}%`,display:"block"}}):/*#__PURE__*/_jsx("div",{style:{position:"absolute",inset:0,background:"#E8DED7"}}),overlayOpacity>0&&/*#__PURE__*/_jsx("div",{style:{position:"absolute",inset:0,background:overlayColor,opacity:overlayOpacity}})]}),/*#__PURE__*/_jsx("div",{className:"wedfully-static-heart-name-bottom",style:{position:"absolute",right:`${edgePadding}px`,top:"50%",transform:"translateY(-50%)",...nameFont,fontSize:`${textSize}px`,color:textColor,lineHeight:1,whiteSpace:"nowrap"},children:rightText})]});}/* =========================================================
   EXPORT
========================================================= */export default function WedfullyHeartReveal(props){const isStatic=useIsStaticRenderer();return isStatic?/*#__PURE__*/_jsx(StaticHeartReveal,{...props}):/*#__PURE__*/_jsx(AnimatedHeartReveal,{...props});}/* =========================================================
   DEFAULTS
========================================================= */WedfullyHeartReveal.defaultProps={leftText:"Sofia",rightText:"Mateo",textSize:56,textColor:"#334B47",nameGap:32,edgePadding:40,sectionHeight:170,startHeartHeight:22,endHeartHeight:82,imageStartScale:1.5,stiffness:120,damping:22,mass:.45,imagePositionX:50,imagePositionY:50,overlayColor:"#000000",overlayOpacity:0};/* =========================================================
   PROPERTY CONTROLS
========================================================= */addPropertyControls(WedfullyHeartReveal,{image:{title:"Image",type:ControlType.ResponsiveImage},leftText:{title:"Left Name",type:ControlType.String,defaultValue:"Sofia"},rightText:{title:"Right Name",type:ControlType.String,defaultValue:"Mateo"},nameFont:{title:"Name Font",type:ControlType.Font,controls:"extended",defaultFontType:"serif",defaultValue:{variant:"Regular"}},textSize:{title:"Name Size",type:ControlType.Number,min:14,max:120,step:1,defaultValue:56,unit:"px"},textColor:{title:"Name Color",type:ControlType.Color,defaultValue:"#334B47"},nameGap:{title:"Name Gap",type:ControlType.Number,min:0,max:160,step:2,defaultValue:32,unit:"px"},edgePadding:{title:"Edge Padding",type:ControlType.Number,min:0,max:160,step:2,defaultValue:40,unit:"px"},sectionHeight:{title:"Scroll Length",type:ControlType.Number,min:130,max:260,step:5,defaultValue:170,unit:"vh"},startHeartHeight:{title:"Start Heart",type:ControlType.Number,min:12,max:40,step:1,defaultValue:22,unit:"vh"},endHeartHeight:{title:"End Heart",type:ControlType.Number,min:55,max:95,step:1,defaultValue:82,unit:"vh"},imageStartScale:{title:"Start Crop",type:ControlType.Number,min:1,max:2,step:.05,defaultValue:1.5},imagePositionX:{title:"Image X",type:ControlType.Number,min:0,max:100,step:1,defaultValue:50,unit:"%"},imagePositionY:{title:"Image Y",type:ControlType.Number,min:0,max:100,step:1,defaultValue:50,unit:"%"},stiffness:{title:"Stiffness",type:ControlType.Number,min:20,max:200,step:5,defaultValue:120},damping:{title:"Damping",type:ControlType.Number,min:5,max:60,step:1,defaultValue:22},mass:{title:"Mass",type:ControlType.Number,min:.1,max:2,step:.05,defaultValue:.45},overlayColor:{title:"Overlay",type:ControlType.Color,defaultValue:"#000000"},overlayOpacity:{title:"Overlay Opacity",type:ControlType.Number,min:0,max:1,step:.05,defaultValue:0}});
export const __FramerMetadata__ = {"exports":{"default":{"type":"reactComponent","name":"WedfullyHeartReveal","slots":[],"annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./HeartReveal.map