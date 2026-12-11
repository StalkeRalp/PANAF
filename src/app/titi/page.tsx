import {pageMetadata} from '@/lib/pageMetadata';
import TitiLogoReveal from '@/features/titi/TitiLogoReveal';
import './titi.css';

export const metadata=pageMetadata('Identité PANAF en mouvement','Animation originale du logo et du dessin architectural du Groupe Panafricain.','/titi');

export default function TitiPage(){return <TitiLogoReveal/>}
