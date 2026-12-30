/**
 * @file pages/guides/index.jsx
 * @description SSG 架构指南列表页（对应 actions/guides/index.js 与 reducers/guides/index.js）。
 */

import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import EmptyState from '../../components/common/EmptyState.jsx';
import { GUIDE_CATEGORIES } from '../../data/guidesData.js';
import {
  resetGuideFilters,
  setGuideCategory,
  setGuideSearchQuery,
} from '../../actions/guides/index.js';
import {
  selectFilteredGuides,
  selectGuideCategory,
  selectGuideSearchQuery,
} from '../../selectors.js';

export default function GuidesPage() {
  const dispatch = useDispatch();
  const guides = useSelector(selectFilteredGuides);
  const activeCategory = useSelector(selectGuideCategory);
  const searchQuery = useSelector(selectGuideSearchQuery);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          SSG 预渲染 · pages/guides/index.jsx
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          架构指南与 H5 实践
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
          涵盖 Next.js 路由对比、1:1 Redux 目录规范、SSG/CSR 混合渲染与移动端 H5 适配。
        </p>
      </div>

      <div className="mt-8 pb-6 border-b border-neutral-200 dark:border-neutral-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="文档分类筛选"
          className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-x-auto h5-scroll"
        >
          {GUIDE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => dispatch(setGuideCategory(category.id))}
                className={`px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="guide-search" className="sr-only">
            搜索架构文档
          </label>
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="guide-search"
            type="search"
            value={searchQuery}
            onChange={(e) => dispatch(setGuideSearchQuery(e.target.value))}
            placeholder="搜索标题或关键字..."
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8">
        {guides.length === 0 ? (
          <EmptyState
            title="未找到匹配的文档"
            description="请尝试切换分类或清空搜索关键字后重试。"
            actionLabel="重置筛选条件"
            onAction={() => dispatch(resetGuideFilters())}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="flex flex-col p-5 sm:p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-blue-700/60 dark:hover:border-blue-500/60"
              >
                <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2 flex-wrap">
                  <span>{guide.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readingTime}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{guide.updatedAt}</span>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex-1">
                  {guide.summary}
                </p>
                <span className="mt-4 text-sm font-medium text-blue-700 dark:text-blue-400">
                  阅读全文
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
