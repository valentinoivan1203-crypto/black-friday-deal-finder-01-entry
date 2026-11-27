// DealHound — search, filter and sort logic for the deal list.
// Pure functions over the deal array: given the current filter state they
// return the deals to show, in order. app.js owns the DOM; this file owns
// the rules, so the rules can be read (and tested) on their own.
import { discountPct } from './deals.js';

export const CATEGORIES = ['TVs', 'Laptops', 'Headphones', 'Phones', 'Gaming', 'Kitchen', 'Smart Home', 'Streaming'];

export function emptyFilters() {
  return { query: '', category: 'all', store: 'all', minDiscount: 0, sort: 'discount' };
}

// A deal matches when the query (if any) appears in its name, store or
// category, the category and store pick match, and its discount is at
// least the minimum the shopper asked for.
export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (f.category !== 'all' && d.category !== f.category) return false;
    if (f.store !== 'all' && d.store !== f.store) return false;
    if (discountPct(d) < f.minDiscount) return false;
    return true;
  });
}

// Sort orders a shopper actually wants: biggest discount first, cheapest
// first, most expensive first, or the strongest verdict first (new lows,
// then strong deals, then routine ones, biggest discount breaking ties).
const SIGNAL_RANK = { 'new-low': 0, strong: 1, routine: 2 };

export function applySort(deals, sort) {
  const list = [...deals];
  if (sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  else if (sort === 'price-low') list.sort((a, b) => a.sale - b.sale);
  else if (sort === 'price-high') list.sort((a, b) => b.sale - a.sale);
  else if (sort === 'verdict') list.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountPct(b) - discountPct(a));
  return list;
}

// Stats for the header bar, computed from the full deal list.
export function computeStats(deals) {
  const pcts = deals.map(discountPct);
  const stores = [...new Set(deals.map((d) => d.store))];
  return {
    count: deals.length,
    avgDiscount: Math.round(pcts.reduce((s, p) => s + p, 0) / pcts.length),
    bestDiscount: Math.max(...pcts),
    storeCount: stores.length,
    newLows: deals.filter((d) => d.signal === 'new-low').length
  };
}
