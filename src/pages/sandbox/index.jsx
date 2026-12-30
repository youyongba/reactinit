/**
 * @file pages/sandbox/index.jsx
 * @description CSR 状态调试页（对应 actions/sandbox/index.js 与 reducers/sandbox/index.js）。
 */

import { useContext, useSyncExternalStore } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import Button from '../../components/common/Button.jsx';
import { ActionTrackerContext } from '../../ActionTrackerContext.js';
import { ROUTE_META } from '../../routes.meta.js';
import { matchRouteMeta } from '../../utils/routeUtils.js';
import { formatTime } from '../../utils/formatters.js';
import { pushNotification, toggleTheme } from '../../actions/app.js';
import { signInDemo, signOut } from '../../actions/settings/index.js';
import {
  selectAppSummary,
  selectGuidesSummary,
  selectHydrationMeta,
  selectIsAuthenticated,
  selectSettings,
  selectWorkspaceSummary,
} from '../../selectors.js';

const EMPTY_ACTIONS = [];

export default function SandboxPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const actionTracker = useContext(ActionTrackerContext);
  const appSummary = useSelector(selectAppSummary);
  const settings = useSelector(selectSettings);
  const guidesSummary = useSelector(selectGuidesSummary);
  const workspaceSummary = useSelector(selectWorkspaceSummary);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const hydrationMeta = useSelector(selectHydrationMeta);

  const actions = useSyncExternalStore(
    actionTracker ? actionTracker.subscribe : () => () => {},
    actionTracker ? actionTracker.getSnapshot : () => EMPTY_ACTIONS,
    () => EMPTY_ACTIONS
  );

  const routeMeta = matchRouteMeta(location.pathname, ROUTE_META);

  const previewState = {
    app: appSummary,
    guides: guidesSummary,
    workspace: workspaceSummary,
    settings,
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          状态与路由调试
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          实时查看与 pages/ 一一对应的 Redux Reducer 状态快照与 Action 派发队列。
        </p>
      </div>

      <div className="p-4 sm:p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-3 sm:mb-4">
          派发示例 Action
        </h2>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {isAuthenticated ? (
            <Button variant="secondary" size="sm" onClick={() => dispatch(signOut())}>
              模拟退出登录
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => dispatch(signInDemo())}>
              模拟登录会话
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={() => dispatch(toggleTheme())}>
            切换主题
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              dispatch(
                pushNotification({
                  title: '测试通知已发送',
                  message: `派发来源：${location.pathname}`,
                  tone: 'info',
                })
              )
            }
          >
            发送通知
          </Button>
          {actionTracker ? (
            <Button variant="ghost" size="sm" onClick={() => actionTracker.clear()}>
              清空记录
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800">
        <div className="p-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">当前路径</div>
          <div className="mt-1 font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            {location.pathname}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">路由渲染模式</div>
          <div className="mt-1 font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            {routeMeta?.renderMode || 'CSR'}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">首次挂载方式</div>
          <div className="mt-1 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            {hydrationMeta.hydratedFromSsg ? 'SSG 水合接管' : 'CSR 客户端创建'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-hidden">
          <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            Redux Store 状态快照
          </div>
          <pre className="p-4 text-xs font-mono text-neutral-800 dark:text-neutral-200 bg-neutral-50 dark:bg-neutral-950 overflow-x-auto h5-scroll leading-relaxed">
            <code>{JSON.stringify(previewState, null, 2)}</code>
          </pre>
        </div>

        <div className="lg:col-span-5 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <span>最近派发的 Action</span>
            <span className="font-mono text-neutral-400 tabular-nums">{actions.length}</span>
          </div>
          {actions.length === 0 ? (
            <div className="p-6 text-sm text-neutral-500 dark:text-neutral-400">
              点击上方按钮或切换页面操作，此处将实时记录 Redux Action。
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100 dark:divide-neutral-800 max-h-96 overflow-y-auto h5-scroll">
              {actions.map((entry) => (
                <li key={entry.id} className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-neutral-900 dark:text-neutral-100 truncate">
                    {entry.type}
                  </span>
                  <span className="font-mono text-neutral-400 tabular-nums shrink-0">
                    {formatTime(entry.timestamp)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
