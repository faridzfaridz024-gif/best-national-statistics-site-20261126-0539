// Router for Nusantara Data: hash routes, one view per route.
import { homeView, populationView, economyView, provincesView, aboutView, drawCharts } from './views.js';

const routes = {
  '#/': homeView,
  '#/population': populationView,
  '#/economy': economyView,
  '#/provinces': provincesView,
  '#/about': aboutView,
};

function render() {
  const hash = location.hash || '#/';
  const view = routes[hash] || routes['#/'];
  const app = document.querySelector('#app');
  app.innerHTML = view();
  drawCharts(hash);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
