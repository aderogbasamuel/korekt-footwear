// Shared helpers. The owner should not need to edit this file:
// products live in src/data/products.json, settings in src/data/settings.json.
import type { ImageMetadata } from 'astro';
import settings from '../data/settings.json';
import productsData from '../data/products.json';

export { settings };

export interface Size { size: number; inStock: boolean }
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  oldPrice?: number;
  description: string;
  sizes: Size[];
  images: string[];
  isNew?: boolean;
  featured?: boolean;
}

export const products = productsData as Product[];

// The five categories. "slug" is what you type in products.json.
export const categories = [
  { slug: 'sneakers', name: 'Sneakers', shape: 'sneaker' },
  { slug: 'slides-palms', name: 'Slides & Palms', shape: 'slide' },
  { slug: 'corporate-loafers', name: 'Corporate & Loafers', shape: 'loafer' },
  { slug: 'boots', name: 'Boots', shape: 'boot' },
  { slug: 'sandals', name: 'Sandals', shape: 'sandal' },
] as const;

// Check products.json for common mistakes, so the build stops with a clear message
// (and the old site stays online) instead of publishing a broken page.
{
  const seen = new Set<string>();
  const validCats = categories.map((c) => c.slug as string);
  for (const p of products) {
    const where = `products.json, product "${p.name ?? p.id ?? '?'}"`;
    if (!p.id || !p.name || !p.slug) throw new Error(`${where}: every product needs "id", "name" and "slug".`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) throw new Error(`${where}: slug "${p.slug}" must use lowercase letters, numbers and dashes only.`);
    if (!validCats.includes(p.category)) throw new Error(`${where}: category "${p.category}" must be one of: ${validCats.join(', ')}.`);
    if (typeof p.price !== 'number') throw new Error(`${where}: price must be a number with no ₦ sign or commas, e.g. 25000.`);
    if (p.oldPrice !== undefined && typeof p.oldPrice !== 'number') throw new Error(`${where}: oldPrice must be a number, e.g. 28000 (or delete the line).`);
    if (!Array.isArray(p.sizes) || p.sizes.length === 0) throw new Error(`${where}: add at least one size.`);
    if (!Array.isArray(p.images) || p.images.length === 0) throw new Error(`${where}: add at least one photo in "images".`);
    for (const key of [`id:${p.id}`, `slug:${p.slug}`]) {
      if (seen.has(key)) throw new Error(`${where}: another product already uses ${key.replace(':', ' "')}". Each product needs its own.`);
      seen.add(key);
    }
  }
}

export function categoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

// 25000 -> "₦25,000"
export function naira(amount: number): string {
  return '₦' + Math.round(amount).toLocaleString('en-NG');
}

export function discountPercent(p: Product): number | null {
  if (!p.oldPrice || p.oldPrice <= p.price) return null;
  return Math.round((1 - p.price / p.oldPrice) * 100);
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${settings.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const social = {
  instagram: `https://instagram.com/${settings.instagram}`,
  x: `https://x.com/${settings.x}`,
  tiktok: `https://www.tiktok.com/@${settings.tiktok}`,
};

// Product photos: put files in src/assets/products/ and list the file names in products.json.
const photoFiles = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export function productImage(file: string, productName = ''): ImageMetadata {
  const match = photoFiles[`../assets/products/${file}`];
  if (!match) {
    throw new Error(
      `Photo "${file}" for product "${productName}" was not found. ` +
        `Check the file is in src/assets/products/ and the name in products.json matches exactly (including .jpg/.png).`,
    );
  }
  return match.default;
}

// Simple shoe outlines used for category tiles (no image download needed).
export const shapes: Record<string, string> = {
  sneaker: '<path d="M60 250 C60 214 88 204 118 198 L188 152 C204 141 224 146 234 161 L258 200 C292 205 330 215 346 235 C356 248 352 262 340 265 L70 265 Z"/><rect x="54" y="262" width="298" height="22" rx="10"/>',
  slide: '<path d="M50 272 C50 256 70 252 100 252 L330 252 C350 252 362 262 356 274 C350 284 330 287 300 287 L90 287 C64 287 50 284 50 272Z"/><path d="M140 246 C140 202 172 184 214 184 C258 184 282 206 282 246 Z"/>',
  loafer: '<path d="M58 256 C58 236 80 226 110 222 L160 214 C200 210 240 208 282 220 C322 231 350 240 352 256 C353 264 346 268 336 268 L70 268 Z"/><rect x="56" y="270" width="294" height="11" rx="5"/>',
  boot: '<path d="M108 262 L108 122 C108 110 116 104 128 104 L200 104 C210 104 216 111 216 122 L216 190 C262 196 320 210 340 234 C350 248 346 262 330 262 Z"/><rect x="102" y="266" width="244" height="20" rx="8"/>',
  sandal: '<path d="M50 272 C50 256 70 252 100 252 L330 252 C350 252 362 262 356 274 C350 284 330 287 300 287 L90 287 C64 287 50 284 50 272Z"/><path d="M230 246 C236 214 262 206 290 212 L296 246" fill="none" stroke="currentColor" stroke-width="18"/><path d="M150 246 C156 222 186 214 214 222 L222 246" fill="none" stroke="currentColor" stroke-width="18"/><path d="M96 246 C92 220 104 196 124 190" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>',
};
