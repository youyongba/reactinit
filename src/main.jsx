/**
 * @file main.jsx
 * @description 客户端入口：在 SSG 预渲染命中当前路由时使用 hydrateRoot，否则使用 createRoot 安全挂载。
 */

import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { createAppStore } from './store.js';
import App from './App.jsx';
import { markHydrated } from './actions/app.js';
import { canHydrateRoute } from './utils/routeUtils.js';
import './index.css';

const rootElement = document.getElementById('root');
const preloadedState =
  typeof window !== 'undefined' && window.__PRELOADED_STATE__
    ? window.__PRELOADED_STATE__
    : undefined;

const ssrRoute = rootElement?.dataset?.ssrRoute;
const shouldHydrate = canHydrateRoute({
  hasChildNodes: Boolean(
    rootElement &&
      rootElement.innerHTML.trim() &&
      !rootElement.innerHTML.includes('<!--app-html-->')
  ),
  ssrRoute: ssrRoute && !ssrRoute.includes('<!--ssr-route-->') ? ssrRoute : '',
  currentPathname: window.location.pathname,
});

const { store, actionTracker } = createAppStore(preloadedState);
store.dispatch(markHydrated({ hydrated: shouldHydrate, route: window.location.pathname }));

const appTree = (
  <BrowserRouter>
    <App store={store} actionTracker={actionTracker} />
  </BrowserRouter>
);

if (typeof window !== 'undefined' && '__PRELOADED_STATE__' in window) {
  delete window.__PRELOADED_STATE__;
}

if (shouldHydrate) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}
