import {pageMetadata} from '@/lib/pageMetadata';
import TotoArchitecturePage from '@/features/toto/TotoArchitecturePage';
import './toto.css';

export const metadata=pageMetadata('Architecture panafricaine contemporaine','Découvrez l’évolution d’un projet architectural PANAF, du plan initial à la villa terminée.','/toto');

export default function TotoPage(){return <TotoArchitecturePage/>}
