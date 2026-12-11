'use client';
import Link from 'next/link';
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';

type Point={x:number;y:number};
const zero:Point={x:0,y:0};

export function CallbackButton(){
 const [offset,setOffset]=useState<Point>(zero);
 const [echoes,setEchoes]=useState<Point[]>([zero,zero,zero]);
 const [active,setActive]=useState(false);
 const latest=useRef<Point>(zero),history=useRef<Point[]>([zero,zero,zero]),frame=useRef<number|null>(null);
 useEffect(()=>()=>{if(frame.current!==null)cancelAnimationFrame(frame.current)},[]);
 const move=(event:PointerEvent<HTMLDivElement>)=>{
  if(event.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=event.currentTarget.getBoundingClientRect();
  latest.current={x:Math.max(-8,Math.min(8,((event.clientX-rect.left)/rect.width-.5)*16)),y:Math.max(-8,Math.min(8,((event.clientY-rect.top)/rect.height-.5)*16))};
  if(frame.current!==null)return;
  frame.current=requestAnimationFrame(()=>{frame.current=null;history.current=[latest.current,...history.current].slice(0,3);setOffset(latest.current);setEchoes([...history.current]);setActive(true)});
 };
 const leave=()=>{setOffset(zero);setActive(false)};
 return <div className="panaf-footer-call-wrap" onPointerMove={move} onPointerLeave={leave}>
  {echoes.map((point,index)=><span key={index} aria-hidden="true" className="panaf-footer-echo" style={{transform:`translate3d(${point.x}px,${point.y}px,0) scale(${1.08+index*.08})`,opacity:active?[.36,.22,.12][index]:0}}/>)}
  <Link href="/#visite" className="panaf-footer-disc" style={{'--call-x':offset.x+'px','--call-y':offset.y+'px'} as CSSProperties}><span className="call-label">Commencer<br/>une visite</span></Link>
 </div>
}
