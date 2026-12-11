'use client';
import {useEffect,useRef} from 'react';

export default function TitiLogoReveal(){
 const videoRef=useRef<HTMLVideoElement>(null);
 useEffect(()=>{
  const video=videoRef.current;if(!video)return;
  const delay=document.querySelector('.panaf-entry-loader')?1300:0;
  const start=()=>{void video.play().catch(()=>{})};
  const timer=window.setTimeout(start,delay);
  return()=>window.clearTimeout(timer);
 },[]);
 return <section className="titi-video-page" aria-label="Animation du logo Groupe Panafricain">
  <video ref={videoRef} className="titi-source-video" muted playsInline preload="auto" aria-label="Animation architecturale du logo Groupe Panafricain">
   <source src="/videos/home%20_videos.mp4" type="video/mp4"/>
  </video>
 </section>;
}
