// NusaStat router: hash routes (#/population, …), one view per page.
// Renders into #app, marks the active nav link, and mounts page behaviour.

import {
  mountProvinces,
  viewEconomy,
  viewHome,
  viewLabour,
  viewPopulation,
  viewPrices,
  viewProvinces,
  viewSources,
  viewWelfare,
} from './views.js';

const ROUTES = {
  '': { title: 'Indonesia in numbers', view: viewHome },
  population: { title: 'Population', view: viewPopulation },
  economy: { title: 'Economy', view: viewEconomy },
  prices: { title: 'Prices', view: viewPrices },
  labour: { title: 'Labour', view: viewLabour },
  welfare: { title: 'Poverty & wellbeing', view: viewWelfare },
  provinces: { title: 'All 38 provinces', view: viewProvinces, mount: mountProvinces },
  sources: { title: 'Sources & methods', view: viewSources },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : '';
}

export function render() {
  const key = currentRoute();
  const route = ROUTES[key];
  const app = document.getElementById('app');
  app.innerHTML = route.view();
  if (route.mount) route.mount(app);
  document.title = `${route.title} — NusaStat`;
  document.querySelectorAll('.site-nav a').forEach((a) => {
    if (a.dataset.route === key) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

export function initRouter() {
  window.addEventListener('hashchange', render);
  render();
}
