import Image from 'next/image';
import Link from 'next/link';
import {projects} from '@/data/content';
import {pageMetadata} from '@/lib/pageMetadata';

export const metadata=pageMetadata('Nos projets','Projets immobiliers, lotissement et architecture résidentielle de la SCI PANAF à Yaoundé.','/projets');

export default function ProjectsPage(){
 return <div className="panaf-business-page">
  <section className="business-heading business-heading--projects"><div className="business-breadcrumb"><Link href="/">Accueil</Link><span>/</span>Nos projets</div><h1>Nos projets.</h1><p>Des idées pensées avec soin, des espaces conçus pour la vie et des réalisations qui prennent forme à Yaoundé.</p></section>
  <section className="project-page-intro" aria-labelledby="project-page-title"><span className="business-eyebrow">LA PROMESSE DE LA SCI PANAF</span><h2 id="project-page-title">Notre engagement envers l’excellence</h2><p>À la Société Civile Immobilière PANAF, nous sommes fiers de transformer les idées en projets concrets. Nos projets reflètent notre engagement envers la qualité, l’innovation et le développement durable. Chacun est préparé avec attention et construit en collaboration étroite avec ses clients.</p></section>
  <div className="project-page-list">
   {projects.map((project,index)=><article className="project-feature" id={project.slug} key={project.slug}>
    <figure className="project-feature-image"><Image src={project.visual} alt={index===0?'Illustration conceptuelle du projet de lotissement de PANAF':'Illustration conceptuelle d’une villa à Ekabita'} fill unoptimized sizes="(max-width: 800px) 100vw, 52vw"/><figcaption>Visuel conceptuel de référence · non contractuel</figcaption></figure>
    <div className="project-feature-copy"><span className="project-feature-index">{String(index+1).padStart(2,'0')} / {project.category}</span><h2>{project.title}</h2>
     {index===0&&<p className="project-feature-motto">« Tout pour vous loger »</p>}
     {index===1&&<p className="project-feature-motto">Maître d’ouvrage · Majesté Ngah Ayissi</p>}
     <p className="project-feature-location">Localisation · {project.location}</p>
     <p className="project-feature-description">{index===0?'Un projet de lotissement ambitieux de 3 000 m², conçu pour offrir un cadre de vie agréable et moderne à ses futurs résidents. Situé à Ekabita, vers Nkometou, il associe accessibilité, confort et qualité de vie.': 'Une villa individuelle conçue pour préserver l’intimité et le confort. Elle comprend quatre chambres, trois douches, un salon, une cuisine, deux terrasses, un jardin privé et une vue dégagée sur le paysage environnant.'}</p>
     {index===0&&<p className="project-feature-access">Accès proche de l’axe routier en direction de la région de l’Ouest.</p>}
     <dl className="project-feature-facts">{project.features.map(fact=><div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}{index===0&&<div><dt>Infrastructures</dt><dd>Voies d’accès aménagées et éclairage public</dd></div>}</dl>
     <p className="project-feature-note">{project.note}</p>
     <Link className="business-link" href={'/contact?objet='+encodeURIComponent('Renseignement — '+project.title)}>Parler de ce projet <span aria-hidden="true">↗</span></Link>
    </div>
   </article>)}
  </div>
 </div>
}
