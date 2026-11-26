// src/data/maisonData.js

export const MODEL_IMAGES = {
  base: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132636_5eabfff6-e1ee-4368-b3a9-6582c1f1397b.png&w=1000&q=88',
  t2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132720_0affdcfe-f56e-4943-a986-c2e87f5c57ff.png&w=1000&q=88',
  t3: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132720_f30c45fe-a7d7-4392-97f3-de87f324f3b2.png&w=1000&q=88',
  k2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132721_9d39ba54-b830-4e1e-9076-1f45f5be7621.png&w=1000&q=88',
  k3: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132720_0986c806-cb61-488a-acf7-daa9d1c32adc.png&w=1000&q=88',
  s2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132720_8c9da93a-bc4f-4496-957c-56cf9ac47131.png&w=1000&q=88',
  s3: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132719_dd94cd18-2c72-4272-a4d9-829761077f19.png&w=1000&q=88',
  g2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132721_feb73af1-d27a-4122-848a-727dae3be59f.png&w=1000&q=88',
  g3: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132729_883f3a83-2c13-418d-a959-79708075153f.png&w=1000&q=88',
};

export const PRODUCT_SHEET_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132845_faa91ba1-ab25-49d9-8de1-44b84b0d65f7.png&w=1000&q=88';

export const AR_ROOM_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261113_132845_2fe30a71-4937-4877-b8df-92bba80bbabe.png&w=1800&q=88';

export const MAISON_PRODUCTS = [
  { key: 't1', id: 'maison-t1', cat: 'tops', store: 'norra', name: 'Off-shoulder top', price: 29.90, priceINR: 14900, c: 0, r: 0, tags: ['minimal', 'soft'] },
  { key: 't2', id: 'maison-t2', cat: 'tops', store: 'meridian', name: 'Ribbed turtleneck', price: 34.90, priceINR: 26500, c: 1, r: 0, tags: ['minimal', 'sharp'] },
  { key: 't3', id: 'maison-t3', cat: 'tops', store: 'lune', name: 'Cropped knit cardigan', price: 45.00, priceINR: 17200, c: 2, r: 0, tags: ['romantic', 'wine'] },
  { key: 'k1', id: 'maison-k1', cat: 'bottoms', store: 'meridian', name: 'Pleated mini skirt', price: 49.99, priceINR: 19800, c: 0, r: 1, tags: ['minimal', 'sharp'] },
  { key: 'k2', id: 'maison-k2', cat: 'bottoms', store: 'norra', name: 'Denim mini skirt', price: 39.90, priceINR: 15600, c: 1, r: 1, tags: ['casual'] },
  { key: 'k3', id: 'maison-k3', cat: 'bottoms', store: 'ode', name: 'Bouclé tweed skirt', price: 59.00, priceINR: 21400, c: 2, r: 1, tags: ['romantic', 'soft'] },
  { key: 's1', id: 'maison-s1', cat: 'shoes', store: 'norra', name: 'Leather knee boots', price: 129.00, priceINR: 31200, c: 0, r: 2, tags: ['minimal', 'sharp'] },
  { key: 's2', id: 'maison-s2', cat: 'shoes', store: 'ode', name: 'Leather sneakers', price: 89.00, priceINR: 23800, c: 1, r: 2, tags: ['casual'] },
  { key: 's3', id: 'maison-s3', cat: 'shoes', store: 'lune', name: 'Wine knee boots', price: 139.00, priceINR: 27900, c: 2, r: 2, tags: ['romantic', 'wine'] },
  { key: 'g1', id: 'maison-g1', cat: 'bags', store: 'ode', name: 'Buckle shoulder bag', price: 189.00, priceINR: 36900, c: 0, r: 3, tags: ['minimal', 'sharp'] },
  { key: 'g2', id: 'maison-g2', cat: 'bags', store: 'lune', name: 'Quilted mini bag', price: 159.00, priceINR: 25400, c: 1, r: 3, tags: ['romantic', 'soft'] },
  { key: 'g3', id: 'maison-g3', cat: 'bags', store: 'meridian', name: 'Wine top-handle bag', price: 175.00, priceINR: 32000, c: 2, r: 3, tags: ['romantic', 'wine'] },
];

export const AI_LOOKS = [
  { name: 'Monochrome minimal', look: { t: 't2', k: 'k1', s: 's1', g: 'g1' } },
  { name: 'Wine romance', look: { t: 't3', k: 'k3', s: 's3', g: 'g3' } },
  { name: 'Weekend denim', look: { t: 't1', k: 'k2', s: 's2', g: 'g2' } },
  { name: 'Soft contrast', look: { t: 't2', k: 'k3', s: 's3', g: 'g2' } },
  { name: 'Campus cool', look: { t: 't3', k: 'k2', s: 's2', g: 'g3' } },
];

// Product Sheet Tile cropping helper
const TX = [44, 610, 1177];
const TY = [42, 611, 1180, 1749];

export function getThumbStyle(c, r, ch = 400) {
  const x = (TX[c] / (1744 - 523)) * 100;
  const y = ((TY[r] + (537 - ch) / 2) / (2336 - ch)) * 100;
  const sizeY = (2336 / ch) * 100;
  return {
    backgroundImage: `url("${PRODUCT_SHEET_URL}")`,
    backgroundSize: `333.46% ${sizeY.toFixed(2)}%`,
    backgroundPosition: `${x.toFixed(2)}% ${y.toFixed(2)}%`,
    backgroundRepeat: 'no-repeat',
  };
}
