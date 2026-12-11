import Image from 'next/image';
import Link from 'next/link';
import {company} from '@/data/company';
import {CallbackButton} from '@/features/contact/CallbackButton';

function InfoIcon({kind}:{kind:'pin'|'phone'|'mail'|'clock'}){
 const paths={
  pin:<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone:<path d="M5 3h3l2 5-2 1.5a15 15 0 0 0 6.5 6.5L16 14l5 2v3c0 1.1-.9 2-2 2C10 21 3 14 3 5c0-1.1.9-2 2-2Z"/>,
  mail:<><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></>,
  clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
 };
 return <svg className="panaf-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

export function Footer(){
 const mapQuery=encodeURIComponent(`${company.address}, Yaoundé, Cameroun`);
 const mapHref=`https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
 return <footer className="panaf-footer" aria-label="Pied de page PANAF">
  <div className="panaf-footer-info">
   <div className="panaf-footer-office">
    <div className="panaf-footer-brand"><Image className="panaf-footer-logo panaf-footer-logo-light" src="/images/panaf-logo-white.svg" alt="Groupe Panafricain" width={200} height={54} unoptimized/><Image className="panaf-footer-logo panaf-footer-logo-dark" src="/images/panaf-logo.svg" alt="" width={200} height={54} unoptimized/><small>GROUPE PANAFRICAIN · SCI PANAF</small></div>
    <div className="panaf-footer-facts">
     <div className="panaf-footer-fact"><InfoIcon kind="pin"/><span><small>Adresse</small><address>{company.address}</address></span></div>
     <div className="panaf-footer-fact"><InfoIcon kind="phone"/><span><small>Téléphones</small><span className="panaf-footer-contact-list">{company.phones.map(phone=><a key={phone} href={'tel:'+phone.replace(/ /g,'')}>{phone}</a>)}</span></span></div>
     <div className="panaf-footer-fact"><InfoIcon kind="mail"/><span><small>E-mail</small><a href={'mailto:'+company.email}>{company.email}</a></span></div>
     <div className="panaf-footer-fact"><InfoIcon kind="clock"/><span><small>Horaires</small><span>{company.hours}</span></span></div>
    </div>
   </div>
   <div className="panaf-footer-call"><CallbackButton/></div>
   <div className="panaf-footer-map"><p className="panaf-footer-note">Les informations et les perspectives architecturales présentées sur le site sont indicatives et non contractuelles. Les caractéristiques, prix et disponibilités des biens sont à confirmer auprès de PANAF.</p><div className="panaf-footer-map-frame"><iframe src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} title={`Carte de localisation : ${company.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a href={mapHref} target="_blank" rel="noopener noreferrer" aria-label={`Ouvrir la localisation de PANAF dans Google Maps`}/><span>OUVRIR DANS GOOGLE MAPS ↗</span></div><small>YAOUNDÉ · CAMEROUN</small></div>
  </div>
  <div className="panaf-footer-bottom"><small className="panaf-footer-copyright">© {new Date().getFullYear()} Groupe Panafricain</small><div className="panaf-footer-actions"><Link href="/#portfolio-chantiers" className="panaf-footer-pill"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="m16 9 5-3v12l-5-3" stroke="currentColor" strokeWidth="1.4"/></svg>Suivi des chantiers</Link><a href="#contenu" className="panaf-footer-top" aria-label="Retour en haut de page"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 15 7-7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div></div>
 </footer>
}
