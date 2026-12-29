import { Language, translations } from './i18n/translations';

export const SITE_URL = 'https://raadsystems.tech';
export const LANG_PATH: Record<Language, string> = { en: '/', so: '/so/' };

export function langFromPath(path: string): Language {
  return /^\/so(\/|$)/.test(path) ? 'so' : 'en';
}

export const SEO: Record<Language, { title: string; description: string; locale: string }> = {
  en: {
    title: 'RAAD Systems | School Bus Tracking & Safety in Mogadishu, Somalia',
    description:
      'RAAD is a school bus tracking platform in Mogadishu, Somalia. Live GPS for every bus, arrival messages for parents, onboard cameras, driver intercom and per-bus income. Request a demo.',
    locale: 'en_US',
  },
  so: {
    title: 'RAAD Systems | La socodka baska dugsiga, Muqdisho Soomaaliya',
    description:
      'RAAD waa nidaamka la socodka baska dugsiga ee Muqdisho. Arag baska ilmahaagu halka uu marayo, hel fariin marka uu guriga soo gaaro. GPS, kaamirooyin, Intercom iyo dakhliga bas walba. Dalbo demo.',
    locale: 'so_SO',
  },
};

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Everything search engines and link previews read, for one language. */
export function renderHead(lang: Language): string {
  const { title, description, locale } = SEO[lang];
  const url = SITE_URL + LANG_PATH[lang];
  const image = `${SITE_URL}/og-image.png`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'RAAD Systems',
        alternateName: ['RAAD', 'RAAD Platform', 'RAAD Tech'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.png`,
        image,
        email: 'info@raadsystems.tech',
        telephone: '+252617647621',
        address: { '@type': 'PostalAddress', addressLocality: 'Mogadishu', addressCountry: 'SO' },
        areaServed: { '@type': 'Country', name: 'Somalia' },
        sameAs: ['https://www.tiktok.com/@raadtech'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'RAAD Systems',
        alternateName: ['RAAD', 'raadsystems.tech'],
        url: `${SITE_URL}/`,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang,
        mainEntity: translations[lang].assistant.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE_URL}/" />`,
    `<link rel="alternate" hreflang="so" href="${SITE_URL}/so/" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="RAAD Systems" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
