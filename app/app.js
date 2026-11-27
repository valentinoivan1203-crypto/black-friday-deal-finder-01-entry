// DealHound — renders the deal list and wires up search, filters, sort
// and the detail view. The deal data lives in deals.js; the filter rules
// live in filters.js; this file owns the DOM.
import { DEALS, CHECKED_AT, discountPct, fmtPrice } from './deals.js';
import { CATEGORIES, emptyFilters, applyFilters, applySort, computeStats } from './filters.js';

const SIGNAL_LABEL = { 'new-low': 'NEW LOW', strong: 'STRONG DEAL', routine: 'ROUTINE' };

const state = emptyFilters();
let selectedId = null;

const $ = (id) => document.getElementById(id);
const listEl = $('deal-list');
const countEl = $('result-count');

function storeOptions() {
  return [...new Set(DEALS.map((d) => d.store))].sort();
}

function buildFilterControls() {
  const catEl = $('filter-category');
  for (const c of CATEGORIES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = c;
    b.dataset.category = c;
    b.addEventListener('click', () => {
      state.category = state.category === c ? 'all' : c;
      render();
    });
    catEl.appendChild(b);
  }
  const storeEl = $('filter-store');
  for (const s of storeOptions()) {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    storeEl.appendChild(o);
  }
}

function cardHTML(d) {
  const pct = discountPct(d);
  const per = d.perMonth ? ' /mo' : '';
  return `
    <article class="card" data-id="${d.id}" tabindex="0" role="button" aria-label="${d.name}, ${pct}% off at ${d.store}">
      <div class="card-top">
        <span class="cat">${d.category}</span>
        <span class="signal signal-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>
      </div>
      <h3>${d.name}</h3>
      <p class="store">${d.store}</p>
      <p class="prices"><span class="sale">${fmtPrice(d.sale)}${per}</span>
        <span class="usual">${fmtPrice(d.usual)}${per}</span>
        <span class="pct">−${pct}%</span></p>
      <p class="save">You save ${fmtPrice(d.usual - d.sale)}${per}</p>
      <p class="checked">Checked ${CHECKED_AT}</p>
      <a class="store-link" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
    </article>`;
}

function detailHTML(d) {
  const pct = discountPct(d);
  const per = d.perMonth ? ' /mo' : '';
  return `
    <div class="detail-backdrop" id="detail-backdrop">
      <div class="detail" role="dialog" aria-label="Deal details">
        <button class="detail-close" id="detail-close" aria-label="Close">✕</button>
        <span class="signal signal-${d.signal}">${SIGNAL_LABEL[d.signal]}</span>
        <h2>${d.name}</h2>
        <p class="store">${d.store} · ${d.category}</p>
        <p class="prices big"><span class="sale">${fmtPrice(d.sale)}${per}</span>
          <span class="usual">${fmtPrice(d.usual)}${per}</span>
          <span class="pct">−${pct}%</span></p>
        <p class="save">You save ${fmtPrice(d.usual - d.sale)}${per} against the usual price.</p>
        <h4>Why this verdict</h4>
        <p>${d.note}</p>
        <h4>Where the price was read</h4>
        <p>${d.source}. Checked ${CHECKED_AT}. Prices change fast — confirm the price at checkout.</p>
        <a class="store-link big" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
      </div>
    </div>`;
}

function renderStats() {
  const s = computeStats(DEALS);
  $('stat-deals').textContent = s.count;
  $('stat-avg').textContent = s.avgDiscount + '%';
  $('stat-best').textContent = '−' + s.bestDiscount + '%';
  $('stat-stores').textContent = s.storeCount;
  $('stat-lows').textContent = s.newLows;
}

function render() {
  const shown = applySort(applyFilters(DEALS, state), state.sort);
  countEl.textContent = shown.length + (shown.length === 1 ? ' deal' : ' deals');
  listEl.innerHTML = shown.length
    ? shown.map(cardHTML).join('')
    : '<p class="empty">No deals match. Clear the search or loosen a filter.</p>';
  document.querySelectorAll('#filter-category .chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.category === state.category);
  });
  $('filter-store').value = state.store;
  $('filter-discount').value = String(state.minDiscount);
  $('sort-by').value = state.sort;
}

function openDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return;
  selectedId = id;
  document.getElementById('detail-root').innerHTML = detailHTML(d);
  document.getElementById('detail-close').addEventListener('click', closeDetail);
  document.getElementById('detail-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'detail-backdrop') closeDetail();
  });
}

function closeDetail() {
  selectedId = null;
  document.getElementById('detail-root').innerHTML = '';
}

function wireEvents() {
  $('search').addEventListener('input', (e) => { state.query = e.target.value; render(); });
  $('filter-store').addEventListener('change', (e) => { state.store = e.target.value; render(); });
  $('filter-discount').addEventListener('change', (e) => { state.minDiscount = Number(e.target.value); render(); });
  $('sort-by').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('clear-filters').addEventListener('click', () => {
    Object.assign(state, emptyFilters());
    $('search').value = '';
    render();
  });
  listEl.addEventListener('click', (e) => {
    const link = e.target.closest('a.store-link');
    if (link) return; // let the store link open
    const card = e.target.closest('.card');
    if (card) openDetail(card.dataset.id);
  });
  listEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const card = e.target.closest('.card');
      if (card) openDetail(card.dataset.id);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetail();
  });
  // Deep-link state: ?q=…&cat=…&store=…&min=…&sort=… pre-applies a view,
  // so a link (or a screenshot run) can open a filtered state directly.
  const params = new URLSearchParams(location.search);
  if (params.get('q')) { state.query = params.get('q'); $('search').value = state.query; }
  if (params.get('cat') && CATEGORIES.includes(params.get('cat'))) state.category = params.get('cat');
  if (params.get('store') && storeOptions().includes(params.get('store'))) state.store = params.get('store');
  if (params.get('min')) state.minDiscount = Number(params.get('min')) || 0;
  if (params.get('sort')) state.sort = params.get('sort');
}

$('checked-at').textContent = CHECKED_AT;
$('checked-at-foot').textContent = CHECKED_AT;
buildFilterControls();
wireEvents();
renderStats();
render();
