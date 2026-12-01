import { getCollection } from 'astro:content';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { SITE, inr } from '../data/site';

export async function GET() {
  const posts = await getCollection('guides');
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.name} (${SITE.domain})

> Independent guide to Leawo multimedia software (DVD/Blu-ray rippers, copy and burning tools, video converter, CleverGet downloaders, PhotoIns AI photo tools) for users in India, with approximate prices in Indian rupees. Not operated by Leawo Software Co., Ltd.; affiliate site.

## Key pages
- [Home](${u('/')})
- [All Leawo software](${u('/products/')})
- [Leawo price in India (₹)](${u('/pricing/')})
- [Leawo review](${u('/leawo-review/')})
- [Leawo coupon](${u('/coupon/')})
- [Free download guide](${u('/free-download/')})
- [Alternatives](${u('/alternatives/')})

## Products
${PRODUCTS.map((p) => `- [${p.name}](${u(`/products/${p.slug}/`)}): ${p.tagline} ${p.price > 0 ? `$${p.price} (≈${inr(p.price)})` : 'Free'}`).join('\n')}

## Buying guides
${CATEGORIES.map((c) => `- [${c.h1}](${u(`/category/${c.slug}/`)}): ${c.description}`).join('\n')}

## Guides
${posts.map((p) => `- [${p.data.title}](${u(`/guides/${p.id}/`)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
