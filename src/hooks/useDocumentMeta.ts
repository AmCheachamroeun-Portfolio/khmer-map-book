import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getStaticRouteMetadata, SOCIAL_IMAGE, SITE_ORIGIN, type RouteMetadata } from '@/services/routeMetadata';
import { useAtlasStore } from '@/stores/useAtlasStore';

function meta(attribute: 'name' | 'property', key: string, content: string) {
  const node = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`) ?? document.createElement('meta');
  node.setAttribute(attribute, key);
  node.content = content;
  if (!node.parentNode) document.head.append(node);
}

export function useDocumentMeta(metadata?: RouteMetadata) {
  const location = useLocation();
  const language = useAtlasStore((state) => state.language);
  const pathname = location.pathname.replace(/\/$/, '') || '/';
  const canonicalPath = pathname === '/quiz' ? '/learn' : pathname;
  const page = metadata ?? getStaticRouteMetadata(pathname);
  const name = page.title[language];
  const alternateName = page.title[language === 'en' ? 'km' : 'en'];
  const description = page.description[language].replace(/\s+/g, ' ').trim();
  const type = page.type;

  useEffect(() => {
    const siteName = language === 'km' ? 'សៀវភៅផែនទីខ្មែរ' : 'Khmer Map Book';
    const title = `${name} — ${siteName}`;
    const url = new URL(canonicalPath, SITE_ORIGIN).href;
    document.title = title;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    if (!canonical.parentNode) document.head.append(canonical);

    meta('name', 'description', description);
    meta('property', 'og:title', title);
    meta('property', 'og:description', description);
    meta('property', 'og:url', url);
    meta('property', 'og:locale', language === 'km' ? 'km_KH' : 'en_US');
    meta('property', 'og:locale:alternate', language === 'km' ? 'en_US' : 'km_KH');
    meta('property', 'og:type', type === 'Book' ? 'book' : type === 'Chapter' || type === 'Article' ? 'article' : 'website');
    meta('property', 'og:image', SOCIAL_IMAGE);
    meta('name', 'twitter:title', title);
    meta('name', 'twitter:description', description);
    meta('name', 'twitter:image', SOCIAL_IMAGE);

    const structured = document.querySelector<HTMLScriptElement>('#page-structured-data') ?? document.createElement('script');
    structured.id = 'page-structured-data';
    structured.type = 'application/ld+json';
    structured.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': type ?? (pathname === '/' ? 'WebApplication' : 'WebPage'),
      name,
      alternateName,
      description,
      url,
      image: SOCIAL_IMAGE,
      inLanguage: language,
    });
    if (!structured.parentNode) document.head.append(structured);
  }, [alternateName, canonicalPath, description, language, name, pathname, type]);
}
