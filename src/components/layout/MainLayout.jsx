/**
 * @file MainLayout.jsx
 * @description 公开 SSG 页面布局：桌面三区顶栏 + 移动端 H5 底部导航栏（固定区总高度 < 15%）。
 */

import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import BrandMark from '../common/BrandMark.jsx';
import Button from '../common/Button.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import { TOP_NAV_ITEMS } from '../../routes.meta.js';

export default function MainLayout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm safe-top">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 rounded"
          >
            <BrandMark />
          </Link>

          <nav
            aria-label="主导航"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {TOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'border-blue-700 text-neutral-900 dark:border-blue-500 dark:text-neutral-50'
                      : 'border-transparent text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <Button size="sm" onClick={() => navigate('/workspace')}>
              进入工作台
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full pb-16 md:pb-0">
        <Outlet />
      </main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">ArchKit</span>
            <span aria-hidden="true">·</span>
            <span>React + Redux + JavaScript + SSG/CSR + H5</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/guides" className="hover:text-neutral-900 dark:hover:text-neutral-100 whitespace-nowrap">
              架构指南
            </Link>
            <Link to="/workspace" className="hover:text-neutral-900 dark:hover:text-neutral-100 whitespace-nowrap">
              任务工作台
            </Link>
            <Link to="/settings" className="hover:text-neutral-900 dark:hover:text-neutral-100 whitespace-nowrap">
              偏好设置
            </Link>
          </div>
        </div>
      </footer>

      <MobileBottomNav />
    </div>
  );
}
