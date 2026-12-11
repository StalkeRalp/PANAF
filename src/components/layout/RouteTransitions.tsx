'use client';
import Image from 'next/image';
import {useCallback,useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';

export function RouteTransitions(){
 const pathname=usePathname();
 const [entryVisible,setEntryVisible]=useState(true),[pending,setPending]=useState(false),[complete,setComplete]=useState(false);
 const pendingRef=useRef(false),lastPath=useRef(pathname),finishTimer=useRef<number|undefined>(undefined),failSafe=useRef<number|undefined>(undefined);
 const begin=useCallback(()=>{
  if(pendingRef.current)return;
  pendingRef.current=true;setPending(true);setComplete(false);
  if(failSafe.current)window.clearTimeout(failSafe.current);
  failSafe.current=window.setTimeout(()=>{pendingRef.current=false;setPending(false);setComplete(false)},12000);
 },[]);
 useEffect(()=>{
  const timer=window.setTimeout(()=>setEntryVisible(false),1300);
  return()=>window.clearTimeout(timer);
 },[]);
 useEffect(()=>{
  if(lastPath.current===pathname)return;
  lastPath.current=pathname;
  if(!pendingRef.current)return;
  pendingRef.current=false;setComplete(true);
  if(failSafe.current)window.clearTimeout(failSafe.current);
  finishTimer.current=window.setTimeout(()=>{setPending(false);setComplete(false)},300);
 },[pathname]);
 useEffect(()=>{
  const onClick=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const target=event.target;if(!(target instanceof Element))return;
   const link=target.closest<HTMLAnchorElement>('a[href]');
   if(!link||link.target==='_blank'||link.hasAttribute('download')||link.hasAttribute('data-no-route-progress'))return;
   const next=new URL(link.href,window.location.href);
   if(next.origin!==window.location.origin)return;
   if(next.pathname===window.location.pathname)return;
   begin();
  };
  const onPop=()=>{if(window.location.pathname!==lastPath.current)begin()};
  document.addEventListener('click',onClick,true);window.addEventListener('popstate',onPop);
  return()=>{document.removeEventListener('click',onClick,true);window.removeEventListener('popstate',onPop)};
 },[begin]);
 useEffect(()=>()=>{if(finishTimer.current)window.clearTimeout(finishTimer.current);if(failSafe.current)window.clearTimeout(failSafe.current)},[]);
 return <>
  <div className="panaf-route-progress" data-state={complete?'complete':pending?'pending':'idle'} aria-hidden="true"><span/></div>
  {entryVisible&&<div className="panaf-entry-loader" role="status" aria-live="polite">
   <svg className="panaf-entry-sketch" viewBox="0 0 520 280" fill="none" aria-hidden="true">
    <path d="M56 220h410M93 220v-91l75-55 78 55v91m-153-91h153m-127 0v91m102-91v91M246 220V91l77-57 91 57v129m-168-129h168m-141 0v129m113-129v129M74 221v18m365-18v18M54 239h414M112 214v-52h35v52m147 0v-68h42v68m-27-68v-39"/>
    <path className="entry-red-line" d="M45 249h430"/>
   </svg>
   <div className="panaf-entry-content"><Image src="/images/panaf-logo.svg" alt="Groupe Panafricain" width={190} height={54} unoptimized priority/><span>IMMOBILIER · ARCHITECTURE · CONSTRUCTION</span><strong>Le projet prend forme.</strong><i><b/></i></div>
  </div>}
 </>;
}
