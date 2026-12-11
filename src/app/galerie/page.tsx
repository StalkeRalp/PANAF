import PanafPortfolio from '@/features/story/PanafPortfolio';
import {pageMetadata} from '@/lib/pageMetadata';

export const metadata=pageMetadata('Portfolio','Portfolio des projets, équipes et activités du Groupe Panafricain.','/galerie');

export default function GalleryPage(){
 return <main className="panaf-gallery-page"><PanafPortfolio/></main>;
}
