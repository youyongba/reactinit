/**
 * @file MobileBottomNav.jsx
 * @description 移动端 H5 专属底部拇指导航栏（仅在 < md 视口显示，适配全面屏安全区）。
 */

import { NavLink } from 'react-router';
import { BookOpen, Home, Layers, SlidersHorizontal } from 'lucide-react';

const H5_TABS = [
  { to: '/', label: '首页', icon: Home, end: true },
  { to: '/guides', label: '指南', icon: BookOpen },
  { to: '/workspace', label: '工作台', icon: Layers },
  { to: '/sandbox', label: '调试', icon: SlidersHorizontal },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="H5 底部导航"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm safe-bottom"
    >
      <div className="grid grid-cols-4 h-14">
        {H5_TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap ${
                isActive
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`
            }
          >
            <Icon className="w-4 h-4" strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
