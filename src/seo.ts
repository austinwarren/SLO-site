// Shared by the browser and Vite so direct visits and client navigation agree.
export const siteUrl = 'https://satinlove.com';
export const imageUrl = `${siteUrl}/images/home%20page/cover.jpg`;
export const imageAlt = 'Satin Love Orchestra posing beside a vintage car';
export const structuredDataId = 'satin-love-structured-data';

export const routeSeo: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Satin Love Orchestra | Portland & Eugene Disco Funk Band',
    description: 'A specialty ’70s-era band for corporate events, festivals and private parties in Portland, Eugene and across Oregon. Book Satin Love Orchestra for your event.',
  },
  '/booking': {
    title: 'Portland Corporate Event Band | Book Satin Love Orchestra',
    description: 'Book Satin Love Orchestra for corporate event entertainment, special events and private parties in Portland, Eugene and across Oregon. Ask about your event date.',
  },
  '/playlist': {
    title: 'Playlist | Satin Love Orchestra Disco & Funk Band',
    description: 'Explore Satin Love Orchestra setlist favorites, from classic funk grooves to disco dance-floor anthems performed live across Portland, Eugene, and Oregon.',
  },
  '/gallery': {
    title: 'Gallery | Satin Love Orchestra Live in Oregon',
    description: 'View live photos of Satin Love Orchestra bringing disco, funk, and 70s dance music to Portland, Eugene, and Oregon events.',
  },
  '/about': {
    title: 'About Satin Love Orchestra | Oregon’s Classic ’70s Dance Band',
    description: 'Meet Satin Love Orchestra, an 11-piece classic ’70s dance band founded in Eugene in 1997, performing in Portland, across Oregon and the Pacific Northwest.',
  },
  '/album': {
    title: "Love O'Clock | Satin Love Orchestra",
    description: 'Listen to all 12 original tracks by Satin Love Orchestra, including Funkafobia and Love O’Clock.',
  },
  '/newsletter': {
    title: 'Newsletter | Satin Love Orchestra',
    description: 'Be the first to hear about upcoming shows, special events, and all things SLO.',
  },
};

export function getRouteSeo(pathname: string) {
  let route = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  // Keep the existing history URL working, but consolidate it with About.
  if (route === '/history') route = '/about';
  const seo = routeSeo[route];
  if (!seo) return undefined;
  return { ...seo, route, canonicalUrl: `${siteUrl}${route === '/' ? '/' : `${route}/`}` };
}

export function getMetaTags(pathname: string): Record<string, string>[] {
  const seo = getRouteSeo(pathname);
  if (!seo) return [];
  return [
    { name: 'description', content: seo.description },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Satin Love Orchestra' },
    { property: 'og:title', content: seo.title },
    { property: 'og:description', content: seo.description },
    { property: 'og:url', content: seo.canonicalUrl },
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:alt', content: imageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: seo.title },
    { name: 'twitter:description', content: seo.description },
    { name: 'twitter:image', content: imageUrl },
    { name: 'twitter:image:alt', content: imageAlt },
  ];
}

const areaServed = ['Portland, Oregon', 'Eugene, Oregon', 'Oregon', 'Pacific Northwest'];

export function getStructuredData(pathname: string): Record<string, unknown> {
  const seo = getRouteSeo(pathname)!;
  const bandId = `${siteUrl}/#band`;
  const serviceId = `${siteUrl}/booking/#entertainment`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MusicGroup',
        '@id': bandId,
        name: 'Satin Love Orchestra',
        url: `${siteUrl}/`,
        description: 'An 11-piece specialty ’70s-era disco-funk band for corporate events, festivals and private parties in Portland, Eugene and across Oregon and the Pacific Northwest.',
        genre: ['Disco', 'Funk', '70s Dance Music'],
        image: imageUrl,
        email: 'shelleyjames103@gmail.com',
        foundingDate: '1997',
        foundingLocation: { '@type': 'City', name: 'Eugene, Oregon' },
        areaServed,
        sameAs: [
          'https://www.facebook.com/satinloveorchestra',
          'https://www.instagram.com/satinlove.orchestra/',
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${seo.canonicalUrl}#webpage`,
        url: seo.canonicalUrl,
        name: seo.title,
        description: seo.description,
        about: { '@id': bandId },
        ...(seo.route === '/booking' ? { mainEntity: { '@id': serviceId } } : {}),
      },
      ...(seo.route === '/booking' ? [{
        '@type': 'Service',
        '@id': serviceId,
        name: 'Live band entertainment for Oregon events',
        url: `${siteUrl}/booking/`,
        provider: { '@id': bandId },
        serviceType: ['Corporate event entertainment', 'Special events and private parties', 'Festivals', 'Park concerts', 'County fairs'],
        areaServed,
        description: 'Live disco-funk entertainment for corporate events, special events, private parties, festivals, park concerts and county fairs in Portland, Eugene and Oregon.',
      }] : []),
    ],
  };
}
