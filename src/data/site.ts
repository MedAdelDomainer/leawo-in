// ============================================================
//  MAIN SETTINGS — edit this file to change links, promo, prices
// ============================================================

export const SITE = {
  name: 'Leawo India Guide',
  domain: 'Leawo.in',
  url: 'https://leawo.in',
  tagline: 'Independent guide to Leawo software for users in India',
  twitter: '@leawoin',
  // Web3Forms key used by the contact form
  web3formsKey: '08126683-efd2-40c3-bf8a-028e374383c9',
  updated: '2026-12-01',
  locale: 'en_IN',
  lang: 'en-IN',
};

// ---------- Affiliate (Avangate / 2Checkout) ----------
export const AFF_ID = '21892';
export const ACCOUNT = 'LEAWOSOF';

/**
 * Builds a tracked deep link to any Leawo page.
 * aff('/blu-ray-ripper/')                      -> www.leawo.org/blu-ray-ripper/
 * aff('/video-downloader.html', 'cleverget')   -> cleverget.leawo.org/video-downloader.html
 */
export function aff(path: string = '/', sub: string = 'www'): string {
  const target = `https://${sub}.leawo.org${path}${path.includes('?') ? '&' : '?'}AFFILIATE=${AFF_ID}`;
  return `https://secure.2checkout.com/affiliate.php?ACCOUNT=${ACCOUNT}&AFFILIATE=${AFF_ID}&PATH=${encodeURIComponent(target)}`;
}

export const LINKS = {
  home: aff('/'),
  store: aff('/store/'),
  profMedia: aff('/total-media-converter-ultimate/'),
  cleverget: aff('/', 'cleverget'),
  download: aff('/download.html'),
};

// ---------- Rupee conversion (approximate, for display only) ----------
// Update from time to time. Leawo bills in USD; your bank converts at its own rate.
export const INR_RATE = 95; // 1 USD ≈ ₹95 (Dec 2026)
export const GST_NOTE = 'Taxes may apply at checkout.';
// Detailed version, used only on the pricing page and payment guide
export const GST_DETAIL = 'Indian GST (18%) on imported digital services may be added at checkout.';

export function inr(usd: number): string {
  const v = Math.round((usd * INR_RATE) / 10) * 10;
  return '₹' + v.toLocaleString('en-IN');
}

// ---------- Promo banner (Avangate coupon) ----------
// Set enabled: true and fill in the code to show a site-wide banner + coupon page box.
export const PROMO = {
  enabled: false,
  code: 'LEAWOIN10',
  percent: 10,
  until: '31 December 2026',
};

export const NAV = [
  { label: 'Software', href: '/products/' },
  { label: 'Best for…', href: '/category/' },
  { label: 'Prices in ₹', href: '/pricing/' },
  { label: 'Review', href: '/leawo-review/' },
  { label: 'Coupon', href: '/coupon/' },
  { label: 'Guides', href: '/guides/' },
];
