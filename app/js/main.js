// NusaStat bootstrap: builds the navigation, renders the current hash
// route, and wires up the province explorer's controls (search, island
// filter, column sorting and row selection) by event delegation, so the
// controls keep working after every re-render.
import { ROUTES, renderRoute } from './router.js';

const state = {
  query: '',
  island: 'All',
  sortKey: 'population',
  sortDir: 'desc',
  selected: 'West Java',
};

function buildNav() {
  const nav = document.querySelector('.main-nav');
  nav.innerHTML = ROUTES.map((r) => `<a href="${r.href}">${r.label}</a>`).join('');
}

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, '').split('/')[0];
}

function rerender() {
  renderRoute(state);
  if (currentRoute() === 'provinces') {
    const input = document.getElementById('province-search');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
}

document.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-island]');
  if (chip) {
    state.island = chip.dataset.island;
    rerender();
    return;
  }
  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortKey = key;
      state.sortDir = key === 'name' ? 'asc' : 'desc';
    }
    rerender();
    return;
  }
  const row = event.target.closest('tr[data-province]');
  if (row) {
    state.selected = state.selected === row.dataset.province ? '' : row.dataset.province;
    rerender();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'province-search') {
    state.query = event.target.value.trim().toLowerCase();
    rerender();
  }
});

window.addEventListener('hashchange', () => renderRoute(state));

buildNav();
renderRoute(state);
