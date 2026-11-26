// NusaStat router: hash routes, one per page, so every page and section
// is reached by a link and the back button works. Unknown routes fall
// back to the home page.
import { renderPage } from './views.js';

export const ROUTES = [
  { id: '', label: 'Overview', href: '#/' },
  { id: 'population', label: 'Population', href: '#/population' },
  { id: 'economy', label: 'Economy', href: '#/economy' },
  { id: 'prices', label: 'Prices', href: '#/prices' },
  { id: 'labour', label: 'Labour', href: '#/labour' },
  { id: 'welfare', label: 'Poverty & wellbeing', href: '#/welfare' },
  { id: 'provinces', label: 'Provinces', href: '#/provinces' },
  { id: 'sources', label: 'Sources', href: '#/sources' },
];

export function routeFromHash(hash) {
  const id = hash.replace(/^#\/?/, '').split('?')[0].split('/')[0];
  return ROUTES.some((r) => r.id === id) ? id : '';
}

export function renderRoute(state) {
  const route = routeFromHash(window.location.hash);
  const main = document.getElementById('app');
  const { title, html } = renderPage(route, state);
  main.innerHTML = html;
  document.title = `${title} — NusaStat · Statistik Indonesia`;
  document.querySelectorAll('.main-nav a').forEach((a) => {
    const active = a.getAttribute('href') === `#/${route}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  return route;
}
