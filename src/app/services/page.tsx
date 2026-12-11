import Link from 'next/link';
import {services} from '@/data/content';
import {pageMetadata} from '@/lib/pageMetadata';
import {Reveal} from '@/components/ui/Reveal';

export const metadata=pageMetadata('Services','Immobilier, architecture, construction et activités industrielles du Groupe Panafricain.','/services');

export default function ServicesPage(){
 return <div className="panaf-business-page">
  <section className="business-heading business-heading--services">
   <div className="business-breadcrumb"><Link href="/">Accueil</Link><span>/</span>Services</div>
   <h1>Nos services.</h1>
   <p>Du foncier à la construction, PANAF accompagne les projets immobiliers et les activités qui contribuent au développement de Yaoundé.</p>
  </section>
  <section className="business-content services-page-content" aria-label="Services PANAF">
   <Reveal className="services-page-intro-reveal"><div className="services-page-intro"><div><span className="services-page-eyebrow">IMMOBILIER · ARCHITECTURE · CONSTRUCTION</span><h2>Des solutions concrètes pour vos projets.</h2></div><span className="services-page-count">{String(services.length).padStart(2,'0')}<small>domaines d’activité</small></span></div></Reveal>
   <div className="services-page-grid">
    {services.map((service,index)=><Reveal className="services-page-card-reveal" delay={Math.min(index*.09,.27)} key={service.slug}><article className="services-page-card" id={'service-'+service.slug}>
     <div className="services-page-card-top"><span>{String(index+1).padStart(2,'0')}</span><small>{service.category}</small></div>
     <h3>{service.title}</h3>
     <p>{service.description}</p>
     <ul>{service.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
     <Link href={'/contact?objet='+encodeURIComponent('Renseignement — '+service.short)} className="business-link">Parler de ce service <span aria-hidden="true">↗</span></Link>
    </article></Reveal>)}
   </div>
  </section>
 </div>
}
