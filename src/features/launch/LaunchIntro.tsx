'use client';
import Link from 'next/link';
import {useEffect,useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function LaunchIntro(){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{const el=root.current;if(!el)return;gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
 el.classList.add('is-launch-story');
 const textParts=el.querySelectorAll<HTMLElement>('.launch-subtitle,.launch-first,.launch-second > span,.launch-supporting-copy,.launch-scroll,.launch-project,.launch-learn');
 gsap.set(textParts,{autoAlpha:0,y:22});
 const entrance=gsap.to(textParts,{autoAlpha:1,y:0,duration:.78,delay:.16,ease:'power3.out',stagger:.11,clearProps:'opacity,visibility,transform'});
 const update=(p:number)=>{const a=Math.max(0,Math.min(1,(p-.12)/.80));const fade=a*a*a*(a*(a*6-15)+10);el.style.setProperty('--launch-opacity',String(1-fade));el.style.setProperty('--launch-shift',String(fade));el.dataset.launchProgress=p.toFixed(3);el.dataset.launchVisible=String(fade<.999);};
 const st=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>{el.dataset.launchTarget=s.progress.toFixed(3);update(s.progress)},onRefresh:s=>{el.dataset.launchTarget=s.progress.toFixed(3);update(s.progress)}});
 st.refresh();update(st.progress);const refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
 return()=>{cancelAnimationFrame(refreshFrame);entrance.kill();gsap.set(textParts,{clearProps:'all'});st.kill();el.classList.remove('is-launch-story');el.style.removeProperty('--launch-opacity');el.style.removeProperty('--launch-shift');el.dataset.launchVisible='true'};
 });
 const io=new IntersectionObserver(entries=>{if(!el.classList.contains('is-launch-story'))el.dataset.launchVisible=String(entries[0].isIntersecting)},{threshold:.05});io.observe(el);
 return()=>{io.disconnect();mm.revert()};
 },[]);
 return <section className="launch-intro" ref={root} aria-label="Bienvenue chez PANAF" data-launch-visible="true"><div className="launch-sticky">
 <video className="launch-background-video" autoPlay muted playsInline preload="auto" poster="/images/blueprint-white.svg" aria-hidden="true"><source src="/videos/home%20_videos.mp4" type="video/mp4"/></video>
 <div className="launch-copy">
  <p className="launch-subtitle">IMMOBILIER <i/> ARCHITECTURE <i/> CONSTRUCTION</p>
  <div className="launch-type" aria-label="Notre équipe derrière votre succès"><span className="launch-first">NOTRE ÉQUIPE</span><div className="launch-second"><span className="launch-last">DERRIÈRE VOTRE<br/> SUCCÈS</span></div></div>
  <p className="launch-supporting-copy">Notre équipe incarne l’excellence en matière de services immobiliers à Yaoundé.</p>
  <div className="launch-actions"><Link href="/projets" className="launch-project"><span>Découvrir nos projets</span><b aria-hidden="true">→</b></Link><Link href="/contact" className="launch-learn">En savoir plus <span aria-hidden="true">↗</span></Link></div>
 </div>
 <a href="#construction-start" className="launch-scroll"><span aria-hidden="true">↓</span><span>Défiler pour explorer</span></a>
 </div></section>
}
