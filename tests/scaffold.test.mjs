/**
 * @file scaffold.test.mjs
 * @description 使用 Node 内置 node:test 验证纯函数工具、1:1 目录结构对应关系与 actions/reducers。
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  canHydrateRoute,
  getPrerenderPaths,
  matchRouteMeta,
  normalizePath,
} from '../src/utils/routeUtils.js';
import {
  computeTaskStats,
  filterAndSortTasks,
  filterGuides,
  getNextTaskStatus,
  validateTaskInput,
} from '../src/utils/taskLogic.js';
import { serializeStateForHtml } from '../src/utils/formatters.js';
import { ROUTE_META } from '../src/routes.meta.js';
import { INITIAL_GUIDES } from '../src/data/guidesData.js';

import appReducer, { initialAppState } from '../src/reducers/app.js';
import {
  dismissNotification,
  pushNotification,
  setTheme,
  toggleTheme,
} from '../src/actions/app.js';
import workspaceReducer, { initialWorkspaceState } from '../src/reducers/workspace/index.js';
import { addTask, cycleTaskStatus, deleteTask } from '../src/actions/workspace/index.js';
import settingsReducer, { initialSettingsState } from '../src/reducers/settings/index.js';
import { signInDemo, signOut } from '../src/actions/settings/index.js';
import guidesReducer, { initialGuidesState } from '../src/reducers/guides/index.js';
import { setGuideCategory } from '../src/actions/guides/index.js';
import guideDetailReducer, { initialGuideDetailState } from '../src/reducers/guides/detail.js';
import { setActiveGuideSlug } from '../src/actions/guides/detail.js';

function collectRelativeFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectRelativeFiles(full, baseDir);
    return [path.relative(baseDir, full).replace(/\.jsx?$/, '')];
  });
}

test('pages, actions, and reducers maintain strict 1:1 path and name mapping', () => {
  const pages = collectRelativeFiles('src/pages').sort();
  const actions = collectRelativeFiles('src/actions')
    .filter((name) => name !== 'app')
    .sort();
  const reducers = collectRelativeFiles('src/reducers')
    .filter((name) => name !== 'app' && name !== 'index')
    .sort();

  assert.deepEqual(actions, pages);
  assert.deepEqual(reducers, pages);
});

test('normalizePath strips trailing slashes and query strings', () => {
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath('/guides/'), '/guides');
  assert.equal(normalizePath('/workspace?tab=all'), '/workspace');
  assert.equal(normalizePath('guides/ssg-csr/'), '/guides/ssg-csr');
});

test('getPrerenderPaths returns only concrete SSG routes', () => {
  const paths = getPrerenderPaths(ROUTE_META);
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/guides'));
  assert.ok(paths.includes('/guides/h5-adaptation'));
  assert.ok(!paths.includes('/guides/:slug'));
  assert.ok(!paths.includes('/workspace'));
});

test('canHydrateRoute prevents hydration mismatch on SPA fallback', () => {
  assert.equal(canHydrateRoute({ hasChildNodes: true, ssrRoute: '/', currentPathname: '/' }), true);
  assert.equal(canHydrateRoute({ hasChildNodes: true, ssrRoute: '/', currentPathname: '/workspace' }), false);
});

test('matchRouteMeta resolves exact and dynamic guide routes', () => {
  assert.equal(matchRouteMeta('/workspace', ROUTE_META)?.renderMode, 'CSR');
  assert.equal(matchRouteMeta('/guides/unknown-slug', ROUTE_META)?.renderMode, 'SSG');
  assert.equal(matchRouteMeta('/does-not-exist', ROUTE_META), null);
});

test('validateTaskInput enforces required title and sanitizes fields', () => {
  const invalid = validateTaskInput({ title: '  ' });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.title);

  const valid = validateTaskInput({ title: '  配置 H5 安全区  ' });
  assert.equal(valid.isValid, true);
  assert.equal(valid.sanitized.title, '配置 H5 安全区');
  assert.equal(valid.sanitized.assignee, '未指派');
});

test('task status transition, filtering, and stats calculation', () => {
  assert.equal(getNextTaskStatus('todo'), 'in_progress');
  assert.equal(getNextTaskStatus('in_progress'), 'done');
  assert.equal(getNextTaskStatus('done'), 'todo');

  const sample = [
    { id: '1', title: 'Alpha', description: 'a', assignee: 'Lin', status: 'todo', priority: 'low', category: 'state', updatedAt: '2026-01-01T00:00:00Z' },
    { id: '2', title: 'Beta', description: 'b', assignee: 'Chen', status: 'done', priority: 'high', category: 'rendering', updatedAt: '2026-01-02T00:00:00Z' },
  ];

  assert.deepEqual(computeTaskStats(sample), { total: 2, todo: 1, inProgress: 0, done: 1 });
  assert.equal(filterAndSortTasks(sample, { query: 'beta' }).length, 1);
});

test('filterGuides matches h5 category and keyword', () => {
  const h5Guides = filterGuides(INITIAL_GUIDES, { category: 'h5', query: '' });
  assert.equal(h5Guides.length, 1);
  assert.equal(h5Guides[0].slug, 'h5-adaptation');
});

test('serializeStateForHtml escapes script-breaking characters', () => {
  const raw = serializeStateForHtml({ text: '</script>&<>' });
  assert.ok(!raw.includes('</script>'));
});

test('1:1 actions and reducers update state cleanly', () => {
  let appState = appReducer(initialAppState, setTheme('dark'));
  assert.equal(appState.theme, 'dark');
  appState = appReducer(appState, toggleTheme());
  assert.equal(appState.theme, 'light');
  appState = appReducer(appState, pushNotification({ id: 'n1', title: 'Hello' }));
  assert.equal(appState.notifications.length, 1);
  appState = appReducer(appState, dismissNotification('n1'));
  assert.equal(appState.notifications.length, 0);

  let guidesState = guidesReducer(initialGuidesState, setGuideCategory('h5'));
  assert.equal(guidesState.selectedCategory, 'h5');

  let detailState = guideDetailReducer(initialGuideDetailState, setActiveGuideSlug('h5-adaptation'));
  assert.equal(detailState.activeSlug, 'h5-adaptation');

  let settingsState = settingsReducer(initialSettingsState, signInDemo({ name: 'Tester' }));
  assert.equal(settingsState.isAuthenticated, true);
  assert.equal(settingsState.user.name, 'Tester');
  settingsState = settingsReducer(settingsState, signOut());
  assert.equal(settingsState.isAuthenticated, false);

  let wsState = workspaceReducer(
    { ...initialWorkspaceState, items: [] },
    addTask({ id: 't-1', title: 'H5 check', status: 'todo' })
  );
  assert.equal(wsState.items.length, 1);
  wsState = workspaceReducer(wsState, cycleTaskStatus('t-1'));
  assert.equal(wsState.items[0].status, 'in_progress');
  wsState = workspaceReducer(wsState, deleteTask('t-1'));
  assert.equal(wsState.items.length, 0);
});
