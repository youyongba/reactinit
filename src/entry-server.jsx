/**
 * @file entry-server.jsx
 * @description SSG / SSR 服务端预渲染入口，由 scripts/prerender.mjs 在构建期调用。
 */

import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { createAppStore } from './store.js';
import App from './App.jsx';
import { setGuides } from './actions/guides/index.js';
import { INITIAL_GUIDES } from './data/guidesData.js';
import { ROUTE_META } from './routes.meta.js';
import { matchRouteMeta, normalizePath } from './utils/routeUtils.js';

export function render(url = '/') {
  const normalizedUrl = normalizePath(url);
  const { store } = createAppStore();

  store.dispatch(setGuides(INITIAL_GUIDES));

  const appHtml = renderToString(
    <StaticRouter location={normalizedUrl}>
      <App store={store} />
    </StaticRouter>
  );

  const meta = matchRouteMeta(normalizedUrl, ROUTE_META) || {
    title: 'ArchKit — React + Redux + SSG/CSR H5 脚手架',
    description: 'pages / components / reducers / actions 一一对应的前端脚手架。',
  };

  return {
    appHtml,
    preloadedState: store.getState(),
    meta,
    route: normalizedUrl,
  };
}
