import type { FAQ } from '../data/categories';
import { SITE } from '../data/site';

export const faqSchema = (items: FAQ[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const itemListSchema = (name: string, items: { name: string; href: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: new URL(it.href, SITE.url).href,
  })),
});

export const webPageSchema = (name: string, description: string, path: string, type = 'WebPage') => ({
  '@context': 'https://schema.org',
  '@type': type,
  name,
  description,
  url: new URL(path, SITE.url).href,
  inLanguage: 'en-IN',
  isPartOf: { '@id': `${SITE.url}/#website` },
  dateModified: SITE.updated,
});

export const articleSchema = (a: { title: string; description: string; path: string; published: string; modified: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  mainEntityOfPage: new URL(a.path, SITE.url).href,
  datePublished: a.published,
  dateModified: a.modified,
  inLanguage: 'en-IN',
  image: `${SITE.url}/og-default.png`,
  author: { '@type': 'Organization', name: `${SITE.name} Editorial Team`, url: `${SITE.url}/about/` },
  publisher: { '@id': `${SITE.url}/#organization` },
});

export const softwareSchema = (p: { name: string; description: string; path: string; price: number; os: string; category?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: p.name,
  description: p.description,
  url: new URL(p.path, SITE.url).href,
  applicationCategory: p.category ?? 'MultimediaApplication',
  operatingSystem: p.os,
  publisher: { '@type': 'Organization', name: 'Leawo Software Co., Ltd.' },
  offers: {
    '@type': 'Offer',
    price: p.price.toFixed(2),
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
});

export const howToSchema = (name: string, steps: string[]) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name,
  inLanguage: 'en-IN',
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
});
