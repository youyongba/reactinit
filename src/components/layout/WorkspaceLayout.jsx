/**
 * @file WorkspaceLayout.jsx
 * @description CSR 业务工作台布局：桌面固定侧边栏 + H5 底部导航栏与抽屉菜单。
 */

import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Menu, Moon, Sun, X } from 'lucide-react';
import BrandMark from '../common/BrandMark.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import { setSidebarOpen, toggleTheme } from '../../actions/app.js';
import { selectSidebarOpen, selectTheme } from '../../selectors.js';
import { DOC_SHORTCUT_ITEMS, ROUTE_META, WORKSPACE_NAV_ITEMS } from '../../routes.meta.js';
import { matchRouteMeta } from '../../utils/routeUtils.js';

export default function WorkspaceLayout() {
  const dispatch = useDispatch();
  const location = useLocation();
  const sidebarOpen = useSelector(selectSidebarOpen);
  const theme = useSelector(selectTheme);
  const meta = matchRouteMeta(location.pathname, ROUTE_META);

  const pageTitle = meta?.label || meta?.title?.split(' — ')[0] || '工作台';
  const closeSidebar = () => dispatch(setSidebarOpen(false));

  return (
    <div className="min-h-screen flex bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      {sidebarOpen ? (
        <div
          aria-hidden="true"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-neutral-950/40 lg:hidden"
        />
      ) : null}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 flex flex-col border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 transition-transform duration-150 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-14 md:h-16 px-5 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800">
          <Link to="/" onClick={closeSidebar} className="inline-flex items-center">
            <BrandMark />
          </Link>
          <button
            type="button"
            onClick={closeSidebar}
            aria-label="收起侧边栏"
            className="lg:hidden p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto h5-scroll px-3 py-5 space-y-6">
          <div>
            <p className="px-3 mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              客户端模块（CSR）
            </p>
            <nav aria-label="工作台导航" className="space-y-1">
              {WORKSPACE_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                      isActive
                        ? 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-50'
                        : 'text-neutral-600 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-neutral-50'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                    {item.meta}
                  </span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-neutral-200 dark:border-neutral-800">
            <p className="px-3 mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              预渲染页面（SSG）
            </p>
            <nav aria-label="文档快捷导航" className="space-y-1">
              {DOC_SHORTCUT_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeSidebar}
                  className="flex items-center justify-between px-3 py-2 rounded-md text-sm text-neutral-600 hover:bg-neutral-100/70 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-neutral-50 whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                    {item.meta}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
          <span className="font-mono truncate">{location.pathname}</span>
          <span>CSR</span>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-14 md:h-16 px-4 sm:px-8 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm flex items-center justify-between gap-4 safe-top">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => dispatch(setSidebarOpen(true))}
              aria-label="展开侧边栏"
              className="lg:hidden p-2 -ml-2 rounded-md text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <Link
                to="/"
                className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 whitespace-nowrap hidden sm:inline"
              >
                ArchKit
              </Link>
              <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700 hidden sm:inline">
                /
              </span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-50 truncate">
                {pageTitle}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === 'dark' ? '切换为浅色主题' : '切换为深色主题'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{theme === 'dark' ? '浅色模式' : '深色模式'}</span>
          </button>
        </header>

        <main className="flex-1 w-full max-w-6xl px-4 sm:px-8 py-6 sm:py-8 pb-24 md:pb-8">
          <Outlet />
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
