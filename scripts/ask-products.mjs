/**
 * Makes the compact product list the ask-pool-tonic function picks products from.
 * Run after the products in data/shopItems.ts change:  node scripts/ask-products.mjs
 *
 * Only the fields that help match a product to an answer are kept (no price, rating, reviews or link),
 * so the list stays small in the AI prompt. The app shows the full product from data/shop.ts by its id.
 */
import { writeFileSync } from 'node:fs';
import shopItems from '../data/shopItems.ts';

// shopItems has one row per product + scenario, so the same product (ASIN) can appear several times.
const products = new Map();
for (const item of shopItems) {
  const id = item.ASIN.trim();
  const problem = item.Scenario.trim();
  const product = products.get(id);
  if (product) {
    if (problem && !product.problems.includes(problem)) product.problems.push(problem);
    if (!product.label) product.label = item['Pool Tonic label'].trim();
    continue;
  }
  products.set(id, {
    id,
    name: item['Product / Variant'].trim(),
    category: item.Category.trim(),
    problems: problem ? [problem] : [],
    use: item['Use / customer intent'].trim(),
    label: item['Pool Tonic label'].trim(),
  });
}

const file = new URL('../supabase/functions/ask-pool-tonic/products.ts', import.meta.url);
writeFileSync(
  file,
  `// Made by scripts/ask-products.mjs from data/shopItems.ts. Don't edit by hand: change shopItems and run it again.\n` +
    `export const PRODUCTS = ${JSON.stringify([...products.values()], null, 2)}\n`,
);
console.log(`Wrote ${products.size} products`);
