import type {MetadataRoute} from 'next';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL;return base?['/','/projets','/services','/galerie','/terrains','/contact'].map(path=>({url:new URL(path,base).href})):[];}
