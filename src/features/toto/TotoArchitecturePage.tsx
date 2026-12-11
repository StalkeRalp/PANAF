'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {useCallback,useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SceneGate} from '@/scenes/shared/SceneGate';
import {phaseAt} from '@/scenes/blueprint/model';

const BlueprintScene=dynamic(()=>import('@/scenes/blueprint/BlueprintScene'),{ssr:false,loading:()=>null});
const phases=[
 {label:'LE PLAN',title:'La villa prend forme sur le papier.',detail:'Implantation, volumes et lignes directrices posent les bases du projet.'},
 {label:'LA STRUCTURE',title:'Les volumes s’élèvent.',detail:'Les murs, les dalles et les ouvertures dessinent peu à peu la maison.'},
 {label:'LES MATÉRIAUX',title:'Les matières donnent son caractère à la villa.',detail:'Le bois, le verre et les finitions révèlent son architecture.'},
 {label:'LE PROJET ACHEVÉ',title:'Du plan à la maison complète.',detail:'La villa, le portail et les aménagements paysagers prennent leur forme finale.'},
];

export default function TotoArchitecturePage(){
 const section=useRef<HTMLElement>(null),sceneHost=useRef<HTMLDivElement>(null),progress=useRef(0);
 const [stage,setStage]=useState(0),[sceneReady,setSceneReady]=useState(false);
 const onSceneReady=useCallback(()=>setSceneReady(true),[]);
 useEffect(()=>{
  const shell=sceneHost.current?.querySelector<HTMLElement>('.scene-shell');if(!shell)return;
  const update=()=>{if(shell.dataset.sceneState==='unavailable'||shell.dataset.sceneState==='error')setSceneReady(true)};
  const observer=new MutationObserver(update);observer.observe(shell,{attributes:true,attributeFilter:['data-scene-state']});update();
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const root=section.current;if(!root)return;
  gsap.registerPlugin(ScrollTrigger);
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const trigger=ScrollTrigger.create({
    trigger:root,start:'top top',end:'bottom bottom',invalidateOnRefresh:true,
    onUpdate:self=>{
     const value=self.progress;progress.current=value;root.style.setProperty('--toto-progress',String(value));
     const next=phaseAt(value);setStage(current=>current===next?current:next);
    },
    onRefresh:self=>{progress.current=self.progress;root.style.setProperty('--toto-progress',String(self.progress));setStage(phaseAt(self.progress))},
   });
   requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>trigger.kill();
  });
  return()=>media.revert();
 },[]);
 const current=phases[stage];
 return <div className="toto-page">
  <section className="toto-scroll-story" id="toto-animation" ref={section} aria-label="Projet architectural, du plan à la maison terminée" data-stage={stage}>
   <div className="toto-stage">
    <div className="toto-visual blueprint-sticky" ref={sceneHost}>
     <SceneGate poster="/images/blueprint-white.svg" label="Villa PANAF en cours de construction, de l’esquisse à la réalisation" caption="ÉTUDE CONCEPTUELLE · MODÈLE ARCHITECTURAL 3D" preloadMargin="160px">
      <BlueprintScene progress={progress} onCreated={onSceneReady}/>
     </SceneGate>
     {!sceneReady&&<div className="toto-scene-loader" role="status" aria-live="polite"><Image src="/images/panaf-logo.svg" alt="PANAF" width={152} height={42} unoptimized/><span>Préparation du modèle architectural</span><i><b/></i></div>}
    </div>
    <div className="toto-copy">
     <p className="toto-eyebrow"><span/>IMMOBILIER · ARCHITECTURE · CONSTRUCTION</p>
     <h1><span>GROUPE</span><span>PANAFRICAIN</span></h1>
     <p className="toto-lead">Construire aujourd’hui,<br/>bâtir demain.</p>
     <div className="toto-actions"><Link className="toto-primary" href="/projets">Découvrir nos projets <span aria-hidden="true">→</span></Link><a className="toto-secondary" href="#toto-fin">En savoir plus <span aria-hidden="true">↗</span></a></div>
     <div className="toto-phase" aria-live="polite" aria-atomic="true" key={stage}>
      <span className="toto-phase-label">0{stage+1} — {current.label}</span>
      <h2>{current.title}</h2>
      <p>{current.detail}</p>
     </div>
    </div>
    <div className="toto-scroll-hint"><span aria-hidden="true">↓</span><span>Défiler pour voir la villa se construire</span></div>
    <div className="toto-progress" aria-label={`Étape ${stage+1} sur 4`}>
     <span>0{stage+1} <i/> 04</span><span className="toto-progress-track"><i/></span>
    </div>
   </div>
  </section>
  <span id="toto-fin" className="toto-end-anchor" aria-hidden="true"/>
  <section className="toto-summary" aria-labelledby="toto-summary-title">
   <span className="toto-summary-label">PANAF · DE L’IDÉE À LA RÉALISATION</span>
   <h2 id="toto-summary-title">Un projet pensé dans ses moindres détails.</h2>
   <p>Une étude architecturale conceptuelle qui illustre les étapes de création d’une villa contemporaine, de son plan initial à son aménagement final.</p>
   <Link href="/contact?objet=Projet%20architectural">Parler de votre projet <span aria-hidden="true">↗</span></Link>
  </section>
  <div className="toto-transcript">{phases.map((item,index)=><p key={item.label}><strong>0{index+1} — {item.label}.</strong> {item.title} {item.detail}</p>)}</div>
 </div>;
}
