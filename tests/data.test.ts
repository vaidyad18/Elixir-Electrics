import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { categories, getCategory } from '../src/data/categories';
import { productImages } from '../src/data/images';
import { products, productsInCategory, relatedProducts } from '../src/data/products';
import { filterProducts } from '../src/lib/filterProducts';
import { getPageMeta, renderHead } from '../src/lib/seo';
import legacy from '../src/routes/legacy.json';
import { allPaths } from '../src/routes/paths';

describe('catalogue', () => {
  it('holds the eight original products and seven original categories', () => {
    expect(products).toHaveLength(8);
    expect(categories).toHaveLength(7);
    expect(new Set(products.map((p) => p.slug)).size).toBe(8);
  });
  it('gives every category at least one product and every product a known category', () => {
    for (const c of categories) expect(productsInCategory(c.slug).length, c.name).toBeGreaterThan(0);
    for (const p of products) for (const c of p.categories) expect(getCategory(c), c).toBeDefined();
  });
  it('has a file for every product image', () => {
    for (const [key, image] of Object.entries(productImages)) {
      expect(image.src, key).not.toBe('');
      expect(existsSync(`src/assets/products/${key}.webp`)).toBe(true);
    }
  });
  it('never lists a product as related to itself', () => {
    for (const p of products) expect(relatedProducts(p)).not.toContain(p);
  });
});

describe('search', () => {
  const names = (query: string, category?: string) => filterProducts(products, { query, category }).map((p) => p.name);
  it('finds products by name, brand and category', () => {
    expect(names('rccb')).toHaveLength(2);
    expect(names('V-Safe')).toHaveLength(8);
    expect(names('isolator')).toEqual(['Isolator Four Pole']);
    expect(names('modular mcb')).toEqual(expect.arrayContaining(['MCB Modular Double Pole', 'MCB Single Modular Pole']));
  });
  it('combines query and category, and can return nothing', () => {
    expect(names('double', 'modular-mcb')).toEqual(['MCB Modular Double Pole']);
    expect(names('transformer')).toEqual([]);
    expect(names('  ')).toHaveLength(8);
  });
});

describe('routes and SEO', () => {
  it('redirects every legacy address to a real page, and Vercel uses the same list', () => {
    for (const [from, to] of Object.entries(legacy)) {
      expect(allPaths, from).toContain(to);
      expect(allPaths).not.toContain(from);
    }
    const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as { redirects: { source: string; destination: string }[] };
    expect(Object.fromEntries(vercel.redirects.map((r) => [r.source, r.destination]))).toEqual(legacy);
  });
  it('gives every page a unique title, a description and a canonical address', () => {
    const metas = allPaths.map(getPageMeta);
    expect(new Set(metas.map((m) => m.title)).size).toBe(allPaths.length);
    for (const m of metas) {
      expect(m.description.length).toBeGreaterThan(30);
      expect(m.canonical).toMatch(/^https:\/\//);
    }
  });
  it('marks unknown addresses noindex and escapes head markup', () => {
    expect(getPageMeta('/products/nope').noindex).toBe(true);
    expect(renderHead('/about')).toContain('Engineering &amp; Electrical');
  });
});
