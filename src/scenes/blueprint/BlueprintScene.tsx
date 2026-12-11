'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {useEffect,useMemo,useRef,type RefObject,type ReactNode} from 'react';
import * as THREE from 'three';
import {parts,type Part,type Vec} from './model';
const palette:Record<Part['kind'],string>={stone:'#c4bdb0',concrete:'#f4efe5',wood:'#8c6447',glass:'#72989e',metal:'#303437',water:'#4c9197',green:'#6e8061'};
// Warm, subdued residence finish, applied only in the final chapter.
const duskPalette:Record<Part['kind'],string>={stone:'#9e8a70',concrete:'#b1a38e',wood:'#77563c',glass:'#3e4b4b',metal:'#292b2b',water:'#ffffff',green:'#4d6043'};
const ink=new THREE.Color('#111111'),draftMass=new THREE.Color('#101014'),edgeNeutral=new THREE.Color('#555555');
const smooth=(p:number,a:number,b:number)=>THREE.MathUtils.smoothstep(p,a,b);
function PartMesh({part,progress}:{part:Part;progress:RefObject<number>}){
 const group=useRef<THREE.Group>(null),solid=useRef<THREE.MeshStandardMaterial>(null),edge=useRef<THREE.LineBasicMaterial>(null),mesh=useRef<THREE.Mesh>(null);
 const geo=useMemo(()=>new THREE.BoxGeometry(...part.s),[part.s]);const edges=useMemo(()=>new THREE.EdgesGeometry(geo),[geo]);const color=useMemo(()=>new THREE.Color(palette[part.kind]),[part.kind]);const duskColor=useMemo(()=>new THREE.Color(duskPalette[part.kind]),[part.kind]);
 useEffect(()=>()=>{edges.dispose();geo.dispose()},[geo,edges]);
 useFrame(()=>{const p=progress.current,t=smooth(p,.14+part.start*.62,.37+part.start*.52),flat=.018;const mass=smooth(p,.22+part.start*.24,.38+part.start*.23);const finish=smooth(p,.43+part.start*.10,.70+part.start*.08);const material=mass;const line=1-smooth(p,.50,.79);
 if(group.current){group.current.position.set(part.p[0],THREE.MathUtils.lerp(.04+part.start*.015,part.p[1],t),part.p[2]);group.current.scale.set(1,THREE.MathUtils.lerp(flat,1,t),1)}
 if(mesh.current)mesh.current.visible=material>.005;
 if(solid.current){solid.current.color.copy(draftMass).lerp(color,finish).lerp(duskColor,smooth(p,.70,.90));solid.current.opacity=material*(part.kind==='glass'?THREE.MathUtils.lerp(1,.68,finish):1);solid.current.depthWrite=part.kind!=='glass'&&material>.97}
 if(edge.current){const upper=part.id.startsWith('upper-')||part.id==='canopy'||part.id==='shadow-gap';edge.current.opacity=line*.72*(upper?smooth(p,.17,.40):1);edge.current.color.copy(ink).lerp(edgeNeutral,smooth(p,.38,.68))}
 });
 return <group ref={group} position={[part.p[0],.04,part.p[2]]} scale={[1,.018,1]}><mesh ref={mesh} geometry={geo} castShadow receiveShadow visible={false}><meshStandardMaterial ref={solid} color="#f6f4ef" transparent opacity={0} depthWrite={false} roughness={part.kind==='glass'?.16:part.kind==='water'?.42:part.kind==='metal'?.35:.76} metalness={part.kind==='glass'?.4:part.kind==='water'?.03:part.kind==='metal'?.65:.03}/></mesh><lineSegments geometry={edges}><lineBasicMaterial ref={edge} color="#111111" transparent opacity={.94} depthWrite={false}/></lineSegments></group>
}
function Plan({progress}:{progress:RefObject<number>}){
 const mat=useRef<THREE.LineBasicMaterial>(null);const geom=useMemo(()=>{const coords:number[]=[];const line=(a:Vec,b:Vec)=>coords.push(...a,...b);for(let x=-12;x<=12;x++)for(let z=-9;z<=9;z++){line([x-.045,.01,z],[x+.045,.01,z]);line([x,.01,z-.045],[x,.01,z+.045])}for(const x of [-6,-3,0,3,6])for(let z=-8;z<8;z+=.7)line([x,.012,z],[x,.012,z+.32]);for(const z of [-5,-2.5,0,2.5,5])for(let x=-10;x<10;x+=.7)line([x,.012,z],[x+.32,.012,z]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));return g},[]);
 const dims=useMemo(()=>{const coords:number[]=[];const l=(a:Vec,b:Vec)=>coords.push(...a,...b);l([-5.4,.025,4.3],[5.4,.025,4.3]);l([-5.4,.025,3.8],[-5.4,.025,4.6]);l([5.4,.025,3.8],[5.4,.025,4.6]);l([-6.0,.025,-3.7],[-6.0,.025,3.7]);l([-6.3,.025,-3.7],[-5.5,.025,-3.7]);l([-6.3,.025,3.7],[-5.5,.025,3.7]);for(const x of [-5.4,5.4])l([x-.12,.025,4.16],[x+.12,.025,4.44]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));return g},[]);
 const dm=useRef<THREE.LineBasicMaterial>(null);useEffect(()=>()=>{geom.dispose();dims.dispose()},[geom,dims]);useFrame(()=>{const p=progress.current;if(mat.current)mat.current.opacity=.22*(1-smooth(p,.22,.60));if(dm.current)dm.current.opacity=.72*(1-smooth(p,.35,.7))});return <group><lineSegments geometry={geom}><lineBasicMaterial ref={mat} color="#555555" transparent opacity={.2} depthWrite={false}/></lineSegments><lineSegments geometry={dims}><lineBasicMaterial ref={dm} color="#111111" transparent opacity={.86} depthWrite={false}/></lineSegments></group>
}
function DraftDetails({progress}:{progress:RefObject<number>}){
 const material=useRef<THREE.LineBasicMaterial>(null);
 const geometry=useMemo(()=>{const v:number[]=[];const y=.072;const line=(x:number,z:number,a:number,b:number)=>v.push(x,y,z,a,y,b);
 const rect=(x:number,z:number,w:number,h:number)=>{line(x,z,x+w,z);line(x+w,z,x+w,z+h);line(x+w,z+h,x,z+h);line(x,z+h,x,z)};
 const arc=(x:number,z:number,r:number,start:number,end:number)=>{for(let j=0;j<24;j++){const a=start+(end-start)*j/24,b=start+(end-start)*(j+1)/24;line(x+Math.cos(a)*r,z+Math.sin(a)*r,x+Math.cos(b)*r,z+Math.sin(b)*r)}};
 // Ground floor furniture, door swings and axis reference rings, all conceptual.
 rect(-3.4,-2.55,1.6,.8);rect(-3.4,-1.5,.72,1.35);rect(.55,-2.35,2.75,.78);rect(1.1,.44,2.3,.82);rect(1.8,1.48,1.1,.46);
 rect(-3.25,2.45,2.65,.82);rect(.05,2.45,4.24,1.15);
 line(-1.6,-.9,-.75,-.9);arc(-1.6,-.9,.85,0,Math.PI/2);line(3.1,-3.02,3.1,-2.18);arc(3.1,-3.02,.84,Math.PI/2,Math.PI);
 line(-4.22,2.03,-4.22,2.85);arc(-4.22,2.03,.82,0,Math.PI/2);
 for(const x of [-5.4,0,5.4]){arc(x,-4.65,.17,0,Math.PI*2);line(x,-4.48,x,-3.7)}
 for(const z of [-3.7,0,3.7]){arc(-6.65,z,.17,0,Math.PI*2);line(-6.48,z,-6,z)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return g},[]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 useFrame(()=>{if(material.current)material.current.opacity=.62*(1-smooth(progress.current,.20,.52))});
 return <lineSegments geometry={geometry}><lineBasicMaterial ref={material} color="#333333" transparent depthWrite={false} opacity={.62}/></lineSegments>
}
function SitePlan({progress}:{progress:RefObject<number>}){
 const material=useRef<THREE.LineBasicMaterial>(null);
 const geometry=useMemo(()=>{
  const v:number[]=[];const line=(a:Vec,b:Vec)=>v.push(...a,...b);
  const left=-7.35,right=7.35,back=-5.45,front=6.25;
  // A paved approach connects the gate to the front terrace.
  const walk:Vec[]=[[-.7,.035,front],[-.7,.035,4.65],[-1.75,.035,3.85],[-2.35,.035,3.55]];
  for(let i=0;i<walk.length-1;i++){line(walk[i],walk[i+1]);const offset:Vec=[.9,0,0];line([walk[i][0]+offset[0],.035,walk[i][2]],[walk[i+1][0]+offset[0],.035,walk[i+1][2]])}
  for(const z of [5.75,5.2,4.75,4.3])line([-.68,.04,z],[.2,.04,z]);
  // Pool coping and water lines use the same fine black technical stroke.
  const rect=(x:number,z:number,w:number,h:number,y:number)=>{line([x,y,z],[x+w,y,z]);line([x+w,y,z],[x+w,y,z+h]);line([x+w,y,z+h],[x,y,z+h]);line([x,y,z+h],[x,y,z])};
  rect(-.2,2.24,4.5,1.4,.43);rect(-.03,2.39,4.16,1.1,.435);
  for(const x of [.55,1.35,2.15,2.95,3.75])line([x,.44,2.53],[x,.44,3.34]);
  // Raised planting beds sit between the villa and its boundary.
  rect(-6.85,-4.45,1.05,7.85,.045);rect(5.8,-4.45,1.05,7.85,.045);
  const tree=(x:number,z:number)=>{
   line([x,.04,z],[x,1.62,z]);
   const rings:[number,number][]=[[1.45,.42],[1.95,.76],[2.5,.76],[3.02,.42]];
   for(const [y,r] of rings){for(let i=0;i<12;i++){const a=i*Math.PI/6,b=(i+1)*Math.PI/6;line([x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r])}}
   for(let i=0;i<6;i++){const a=i*Math.PI/3;line([x+Math.cos(a)*.42,1.45,z+Math.sin(a)*.42],[x+Math.cos(a)*.76,1.95,z+Math.sin(a)*.76]);line([x+Math.cos(a)*.76,1.95,z+Math.sin(a)*.76],[x+Math.cos(a)*.76,2.5,z+Math.sin(a)*.76]);line([x+Math.cos(a)*.76,2.5,z+Math.sin(a)*.76],[x+Math.cos(a)*.42,3.02,z+Math.sin(a)*.42])}
   for(let i=0;i<8;i++){const a=i*Math.PI/4;line([x,.045,z],[x+Math.cos(a)*.8,.045,z+Math.sin(a)*.8])}
  };
  tree(-6.1,-2.15);tree(6.1,-2.15);tree(6.1,4.25);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return g;
 },[]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 useFrame(()=>{if(material.current)material.current.opacity=.88*smooth(progress.current,.60,.82)});
 return <lineSegments geometry={geometry}><lineBasicMaterial ref={material} color="#111111" transparent depthWrite={false} opacity={0}/></lineSegments>
}
function SiteBlock({progress,position,size,metal=false,color,buildStart=.58}:{progress:RefObject<number>;position:[number,number,number];size:[number,number,number];metal?:boolean;color?:string;buildStart?:number}){
 const group=useRef<THREE.Group>(null),fill=useRef<THREE.MeshStandardMaterial>(null),edge=useRef<THREE.LineBasicMaterial>(null);
 const geometry=useMemo(()=>new THREE.BoxGeometry(...size),[size[0],size[1],size[2]]),edges=useMemo(()=>new THREE.EdgesGeometry(geometry),[geometry]);
 useEffect(()=>()=>{geometry.dispose();edges.dispose()},[geometry,edges]);
 useFrame(()=>{const reveal=smooth(progress.current,buildStart,Math.min(.995,buildStart+.105));if(group.current){group.current.scale.y=reveal;group.current.visible=reveal>.002}if(fill.current)fill.current.opacity=(metal?.88:.96)*reveal;if(edge.current)edge.current.opacity=(metal?.95:.88)*reveal});
 return <group ref={group} position={[position[0],position[1]-size[1]/2,position[2]]} scale={[1,0,1]}><group position={[0,size[1]/2,0]}><mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial ref={fill} color={color??(metal?'#414141':'#d8d5d0')} transparent opacity={0} roughness={metal?.42:.82} metalness={metal?.48:.02} depthWrite={false}/></mesh><lineSegments geometry={edges}><lineBasicMaterial ref={edge} color="#111111" transparent opacity={0} depthWrite={false}/></lineSegments></group></group>
}
function SiteFence({progress}:{progress:RefObject<number>}){
 const blocks:ReactNode[]=[];const wall=(a:[number,number],b:[number,number],y=.39,h=.7)=>{const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);blocks.push(<SiteBlock key={`wall-${blocks.length}`} progress={progress} buildStart={.49} position={[(a[0]+b[0])/2,y,(a[1]+b[1])/2]} size={[length,h,.14]}/>)};
 const post=(x:number,z:number,h=1.18)=>blocks.push(<SiteBlock key={`post-${blocks.length}`} progress={progress} buildStart={.57} position={[x,h/2,z]} size={[.34,h,.34]}/>);
 const left=-7.35,right=7.35,back=-5.45,front=6.25,gate=1.15;
 wall([left,back],[right,back]);wall([left,back],[left,front]);wall([right,back],[right,front]);wall([left,front],[-gate,front]);wall([gate,front],[right,front]);
 for(const x of [-7.35,-4.9,-2.45,0,2.45,4.9,7.35]){post(x,back);if(x!==0){post(x,front);post(x,back+(front-back)*.5)}}
 for(const z of [-5.45,-3,-.55,1.9,4.2,6.25]){post(left,z);post(right,z)}
 // Tall entry piers and two solid framed gate leaves with visible vertical bars.
 post(-gate,front,1.65);post(gate,front,1.65);
 for(const x of [-7.35,-4.9,-2.45,0,2.45,4.9,7.35])blocks.push(<SiteBlock key={`cap-back-${x}`} progress={progress} buildStart={.76} color="#b51232" position={[x,1.21,back]} size={[.48,.08,.4]}/>);
 for(const x of [-gate,gate])blocks.push(<SiteBlock key={`entry-cap-${x}`} progress={progress} buildStart={.84} color="#b51232" position={[x,1.7,front]} size={[.48,.1,.48]}/>);
 for(const [x0,x1] of [[-1.12,-.05],[.05,1.12]]){
   const cx=(x0+x1)/2,width=x1-x0;
   blocks.push(<SiteBlock key={`gate-frame-${x0}`} progress={progress} buildStart={.69} metal color="#b51232" position={[cx,.76,front]} size={[width,.09,.12]}/>);
   blocks.push(<SiteBlock key={`gate-low-${x0}`} progress={progress} buildStart={.69} metal position={[cx,.2,front]} size={[width,.08,.12]}/>);
   for(let i=0;i<6;i++){const x=x0+.09+i*(width-.18)/5;blocks.push(<SiteBlock key={`gate-bar-${x0}-${i}`} progress={progress} buildStart={.72+i*.018} metal position={[x,.48,front]} size={[.035,.5,.1]}/>)}
 }
 // Low path lights mark the entry without competing with the house.
 for(const x of [-1.55,1.55])blocks.push(<SiteBlock key={`bollard-${x}`} progress={progress} buildStart={.88} position={[x,.34,5.05]} size={[.13,.68,.13]}/>);
 for(const x of [-5.95,5.95]){
   blocks.push(<SiteBlock key={`planter-${x}`} progress={progress} buildStart={.79} position={[x,.22,1.3]} size={[1.12,.38,2.2]}/>);
   blocks.push(<SiteBlock key={`planter-cap-${x}`} progress={progress} buildStart={.87} color="#b51232" position={[x,.43,1.3]} size={[1.18,.06,2.26]}/>);
 }
 for(let i=0;i<5;i++)blocks.push(<SiteBlock key={`paver-${i}`} progress={progress} buildStart={.82+i*.025} position={[-.62+i*.31,.055,5.7-i*.37]} size={[.27,.055,.32]}/>);
 return <group>{blocks}</group>
}
const footprint=[-7.35,7.35,-5.45,6.25] as const;
function Rig({progress}:{progress:RefObject<number>}){
 const bounds=useMemo(()=>{
  const points:THREE.Vector3[]=[];
  // Fit the actual villa silhouette rather than an oversized empty bounding box.
  for(const part of parts){for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])points.push(new THREE.Vector3(part.p[0]+x*part.s[0]/2,part.p[1]+y*part.s[1]/2,part.p[2]+z*part.s[2]/2))}
  // Include the site boundary and the tree canopies in the final cavalier view.
  for(const [x,z] of [[-7.35,-5.45],[7.35,-5.45],[-7.35,6.25],[7.35,6.25]])for(const y of [.04,1.05])points.push(new THREE.Vector3(x,y,z));
  for(const [x,z] of [[-6.1,-2.15],[6.1,-2.15],[6.1,4.25]])for(const dx of [-.8,.8])for(const dy of [1.45,3.02])for(const dz of [-.8,.8])points.push(new THREE.Vector3(x+dx,dy,z+dz));
  return points
 },[]);
 const groundBounds=useMemo(()=>[new THREE.Vector3(footprint[0],0,footprint[2]),new THREE.Vector3(footprint[1],0,footprint[2]),new THREE.Vector3(footprint[0],0,footprint[3]),new THREE.Vector3(footprint[1],0,footprint[3])],[]);
 const projected=useMemo(()=>new THREE.Vector3(),[]);const last=useRef({p:-1,width:0,height:0});
 const direction=useMemo(()=>new THREE.Vector3(),[]);
 const target=useMemo(()=>new THREE.Vector3(),[]);
 const pointer=useRef({x:0,y:0}),follow=useRef({x:0,y:0});
 const pose=useRef({angle:0,elevation:0,radius:18});
 useEffect(()=>{
  const fine=matchMedia('(hover: hover) and (pointer: fine)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const reset=()=>{pointer.current={x:0,y:0}};
  const move=(event:PointerEvent)=>{
   if(!fine.matches||reduced.matches||event.pointerType!=='mouse'||progress.current<.78){reset();return}
   const box=document.querySelector('.blueprint-sticky')?.getBoundingClientRect();
   if(!box||event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom){reset();return}
   pointer.current={x:THREE.MathUtils.clamp((event.clientX-box.left)/box.width*2-1,-1,1),y:THREE.MathUtils.clamp((event.clientY-box.top)/box.height*2-1,-1,1)};
  };
  const leave=(event:PointerEvent)=>{if(!event.relatedTarget)reset()};
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave,{passive:true});window.addEventListener('blur',reset);fine.addEventListener('change',reset);reduced.addEventListener('change',reset);
  return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('blur',reset);fine.removeEventListener('change',reset);reduced.removeEventListener('change',reset);reset()};
 },[progress]);
 useFrame(({camera,size,gl},dt)=>{
 if(!(camera instanceof THREE.PerspectiveCamera))return;
 const p=progress.current,changed=last.current.p!==p||last.current.width!==size.width||last.current.height!==size.height;
 const gain=smooth(p,.78,.90);
 if(p<.78){pointer.current.x=0;pointer.current.y=0;follow.current.x=0;follow.current.y=0}
 const mx=THREE.MathUtils.damp(follow.current.x,pointer.current.x*gain,7,Math.min(dt,.05));
 const my=THREE.MathUtils.damp(follow.current.y,pointer.current.y*gain,7,Math.min(dt,.05));
 const moving=Math.abs(mx-follow.current.x)+Math.abs(my-follow.current.y)>.00001;
 follow.current.x=mx;follow.current.y=my;
 if(!changed&&!moving)return;
 if(changed){
 last.current={p,width:size.width,height:size.height};const turn=smooth(p,.12,.72),reveal=smooth(p,.18,.68),aspect=size.width/Math.max(1,size.height),mobile=aspect<1;
 // Start with an oversize oblique drafting sheet, then return to the existing residence camera.
 const sheetBlend=smooth(p,.08,.46);
 const angle=THREE.MathUtils.lerp(.46,THREE.MathUtils.lerp(-.62,.58,turn),sheetBlend);
 const elevation=THREE.MathUtils.lerp(1.43,THREE.MathUtils.lerp(.60,.34,turn),sheetBlend);
 direction.set(Math.sin(angle)*Math.cos(elevation),Math.sin(elevation),Math.cos(angle)*Math.cos(elevation));
 // Shift the final villa right to reserve a clean left column for project copy.
 const offset=mobile?-.65:-3.0*smooth(p,.66,.88);
 target.set(Math.cos(angle)*offset,THREE.MathUtils.lerp(.06,THREE.MathUtils.lerp(mobile?1.0:2.65,2.35,reveal),sheetBlend),-Math.sin(angle)*offset);
 const place=(radius:number)=>{camera.position.copy(direction).multiplyScalar(radius).add(target);camera.lookAt(target);camera.updateMatrixWorld()};
 const extent=(onlyGround:boolean)=>{let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;for(const v of (onlyGround?groundBounds:bounds)){projected.copy(v).project(camera);minX=Math.min(minX,projected.x);maxX=Math.max(maxX,projected.x);minY=Math.min(minY,projected.y);maxY=Math.max(maxY,projected.y)}return {width:(maxX-minX)/2,height:(maxY-minY)/2,minY,maxY}};
 // Fit to the projected geometry, never shrink to a miniature at the final keyframe.
 // The final shot occupies as much of the viewport as its aspect ratio permits.
 camera.fov=mobile?43:39;camera.updateProjectionMatrix();
 const wantedWidth=mobile?.92:.78,wantedHeight=mobile?.76:.86;
 const fit=(ground:boolean,width:number,height:number)=>{let lo=7,hi=60;for(let i=0;i<16;i++){const mid=(lo+hi)/2;place(mid);const e=extent(ground);if(e.width>width||e.height>height)lo=mid;else hi=mid}return hi};
 const residenceRadius=fit(false,wantedWidth,wantedHeight);
 // The plan intentionally extends beyond the top/bottom on wide displays.
 const sheetRadius=fit(true,mobile?1.35:1.30,mobile?1.28:1.62);
 const initial=mobile?Math.max(residenceRadius*.87,9):9.8;
 const residenceView=THREE.MathUtils.lerp(initial,residenceRadius,reveal);
 const radius=THREE.MathUtils.lerp(sheetRadius,residenceView,sheetBlend);
 pose.current={angle,elevation,radius};place(radius);
 const e=extent(p<.12);gl.domElement.dataset.modelWidth=e.width.toFixed(3);gl.domElement.dataset.modelHeight=e.height.toFixed(3);gl.domElement.dataset.cameraDistance=radius.toFixed(3);
 }
 // Orbit around the actual house, not a CSS translation. No pointer-driven refitting.
 const base=pose.current,yaw=base.angle-mx*Math.PI,pitch=THREE.MathUtils.clamp(base.elevation+my*.62,.16,1.25);
 direction.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
 camera.position.copy(direction).multiplyScalar(base.radius).add(target);camera.lookAt(target);camera.updateMatrixWorld();
 gl.domElement.dataset.pointerX=mx.toFixed(3);gl.domElement.dataset.pointerY=my.toFixed(3);gl.domElement.dataset.cameraYaw=yaw.toFixed(4);
 });return null}
function TraceLight({progress}:{progress:RefObject<number>}){const light=useRef<THREE.Group>(null);const material=useRef<THREE.MeshBasicMaterial>(null);const path=useMemo(()=>{const curve=new THREE.CurvePath<THREE.Vector3>();const corners:Vec[]=[[-5.4,0,-3.7],[5.4,0,-3.7],[5.4,0,3.7],[-5.4,0,3.7],[-5.4,0,-3.7]];for(let i=0;i<4;i++)curve.add(new THREE.LineCurve3(new THREE.Vector3(...corners[i]),new THREE.Vector3(...corners[i+1])));return curve},[]);useFrame(()=>{if(!light.current||!material.current||!path.curves.length)return;const p=progress.current,t=Math.min(1,p/.62),v=path.getPointAt(t);light.current.position.set(v.x,.08,v.z);const fade=smooth(p,.12,.23)*(1-smooth(p,.46,.69));material.current.opacity=fade;light.current.visible=fade>.01});return <group ref={light}><mesh><sphereGeometry args={[.065,12,8]}/><meshBasicMaterial ref={material} color="#222222" transparent depthWrite={false}/></mesh><pointLight color="#777777" intensity={.35} distance={1.8}/></group>}
function Ground({progress}:{progress:RefObject<number>}){const mat=useRef<THREE.ShadowMaterial>(null);useFrame(()=>{if(mat.current)mat.current.opacity=.20*smooth(progress.current,.50,1)});return <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.035,0]} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial ref={mat} transparent opacity={0}/></mesh>}
function ResidenceLighting({progress}:{progress:RefObject<number>}){
 const ambient=useRef<THREE.AmbientLight>(null),key=useRef<THREE.DirectionalLight>(null),fill=useRef<THREE.DirectionalLight>(null),inside=useRef<THREE.PointLight>(null);
 const originalFill=useMemo(()=>new THREE.Color('#ff526b'),[]),warmFill=useMemo(()=>new THREE.Color('#c4ad8d'),[]);
 useFrame(({gl})=>{
  const dusk=smooth(progress.current,.70,.90);
  if(ambient.current)ambient.current.intensity=THREE.MathUtils.lerp(.65,.24,dusk);
  if(key.current)key.current.intensity=THREE.MathUtils.lerp(2.5,1.18,dusk);
  if(fill.current){fill.current.intensity=THREE.MathUtils.lerp(1.2,.28,dusk);fill.current.color.copy(originalFill).lerp(warmFill,dusk)}
  if(inside.current)inside.current.intensity=1.15*dusk;
  gl.toneMappingExposure=THREE.MathUtils.lerp(1,.78,dusk);
 });
 return <><ambientLight ref={ambient} intensity={.65}/><directionalLight ref={key} position={[-7,12,8]} intensity={2.5} color="#ffe5cf" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-normalBias={.025}/><directionalLight ref={fill} position={[7,4,-6]} intensity={1.2} color="#ff526b"/><pointLight ref={inside} position={[.4,1.65,1.1]} intensity={0} color="#ffce8c" distance={6} decay={2}/></>
}
export default function BlueprintScene({progress,onCreated}:{progress:RefObject<number>;onCreated?:()=>void}){return <Canvas onCreated={onCreated} shadows dpr={[1,1.5]} camera={{position:[0,18,.3],fov:39,near:.1,far:150}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}><ResidenceLighting progress={progress}/><Environment resolution={128} frames={1}><Lightformer intensity={3} position={[0,7,0]} rotation={[Math.PI/2,0,0]} scale={[14,10,1]}/><Lightformer intensity={2} position={[8,4,4]} scale={[6,8,1]}/></Environment><Ground progress={progress}/><TraceLight progress={progress}/><Plan progress={progress}/><DraftDetails progress={progress}/><SitePlan progress={progress}/><SiteFence progress={progress}/>{parts.map(part=><PartMesh key={part.id} part={part} progress={progress}/>)}<Rig progress={progress}/></Canvas>}
