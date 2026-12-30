/**
 * @file pages/home/index.jsx
 * @description SSG 首页（对应 actions/home/index.js 与 reducers/home/index.js）。
 */

import { Link, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import DirectoryTree from '../../components/features/DirectoryTree.jsx';
import { SCAFFOLD_TREE } from '../../data/scaffoldTree.js';
import { ROUTE_META } from '../../routes.meta.js';
import { selectAllGuides } from '../../selectors.js';

const ARCHITECTURE_PILLARS = [
  {
    index: '01.',
    title: 'pages / reducers / actions 一一对应',
    description:
      '页面视图、动作定义与状态归约严格保持相同目录层级和文件名，查找和重构任意页面只需替换目录前缀。',
  },
  {
    index: '02.',
    title: 'Next.js 路由说明与轻量方案',
    description:
      'Next.js 内置文件系统路由，无需额外安装 react-router；当前 Vite 环境仅保留最简路由配置，迁移时四个主目录可直接复用。',
  },
  {
    index: '03.',
    title: 'SSG + CSR 混合渲染',
    description:
      '公开文档页在构建期输出静态 HTML 与预注入 Redux 状态；工作台与调试器走客户端渲染，入口自动防 Hydration 冲突。',
  },
  {
    index: '04.',
    title: 'H5 移动端与安全区适配',
    description:
      '支持 viewport-fit=cover、底部拇指导航栏、触控热区优化，以及桌面数据表与 H5 任务卡片自动切换。',
  },
];

const ONE_TO_ONE_MAP = [
  { page: 'pages/home/index.jsx', action: 'actions/home/index.js', reducer: 'reducers/home/index.js', mode: 'SSG' },
  { page: 'pages/guides/index.jsx', action: 'actions/guides/index.js', reducer: 'reducers/guides/index.js', mode: 'SSG' },
  { page: 'pages/guides/detail.jsx', action: 'actions/guides/detail.js', reducer: 'reducers/guides/detail.js', mode: 'SSG' },
  { page: 'pages/workspace/index.jsx', action: 'actions/workspace/index.js', reducer: 'reducers/workspace/index.js', mode: 'CSR' },
  { page: 'pages/sandbox/index.jsx', action: 'actions/sandbox/index.js', reducer: 'reducers/sandbox/index.js', mode: 'CSR' },
  { page: 'pages/settings/index.jsx', action: 'actions/settings/index.js', reducer: 'reducers/settings/index.js', mode: 'CSR' },
  { page: 'pages/notFound/index.jsx', action: 'actions/notFound/index.js', reducer: 'reducers/notFound/index.js', mode: 'Fallback' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const guides = useSelector(selectAllGuides);
  const publicRoutes = ROUTE_META.filter((r) => !r.path.includes(':'));

  return (
    <div className="bg-neutral-50 dark:bg-neutral-950">
      <section className="bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              React · Redux · JavaScript · SSG + CSR · H5
            </p>
            <h1
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              页面、Action 与 Reducer 一一对应的前端脚手架
            </h1>
            <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              采用 pages、components、reducers、actions 四大主目录，原生支持 SSG 静态预渲染、CSR 客户端交互与移动端 H5 全面屏适配。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => navigate('/workspace')}>
                打开任务工作台
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/guides/routing-strategy')}>
                查看路由对比说明
              </Button>
            </div>
          </div>

          <div className="mt-12 sm:mt-14 pt-8 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
                4 大
              </div>
              <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                核心目录（1:1 镜像）
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
                6 条
              </div>
              <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                构建期 SSG 预渲染路由
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
                7 组
              </div>
              <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                页面级对应状态模块
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
                PC + H5
              </div>
              <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                双端布局与安全区适配
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            核心架构能力
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            面向中大型团队协作设计，兼顾开发可维护性与移动端 H5 访问体验。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="p-5 sm:p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
            >
              <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
                <span className="font-mono text-sm text-blue-700 dark:text-blue-400 mr-2 tabular-nums">
                  {pillar.index}
                </span>
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-2xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            pages / actions / reducers 一一对应表
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            每个页面文件均在 actions 与 reducers 目录下存在同名同路径模块。
          </p>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-x-auto h5-scroll">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <th className="py-3 px-4">页面视图</th>
                <th className="py-3 px-4">对应 Action</th>
                <th className="py-3 px-4">对应 Reducer</th>
                <th className="py-3 px-4 w-24">渲染模式</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-xs font-mono">
              {ONE_TO_ONE_MAP.map((row) => (
                <tr key={row.page} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                  <td className="py-3 px-4 text-neutral-900 dark:text-neutral-100">{row.page}</td>
                  <td className="py-3 px-4 text-blue-700 dark:text-blue-400">{row.action}</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">{row.reducer}</td>
                  <td className="py-3 px-4 text-neutral-600 dark:text-neutral-400">{row.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              目录结构总览
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              点击文件夹展开或收起，右侧显示职责说明。
            </p>
          </div>
          <Link
            to="/guides/redux-architecture"
            className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            查看分层规范
          </Link>
        </div>

        <DirectoryTree tree={SCAFFOLD_TREE} />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-2xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            路由与渲染模式对照
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            若迁移至 Next.js，可直接移除 react-router 并复用四个核心业务目录。
          </p>
        </div>

        <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-x-auto h5-scroll">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <th className="py-3 px-4">路由路径</th>
                <th className="py-3 px-4">页面名称</th>
                <th className="py-3 px-4 w-24">渲染模式</th>
                <th className="py-3 px-4 w-28">构建预渲染</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-sm">
              {publicRoutes.map((route) => (
                <tr key={route.path} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                  <td className="py-3 px-4 font-mono text-xs">
                    <Link to={route.path} className="text-blue-700 dark:text-blue-400 hover:underline">
                      {route.path}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-neutral-800 dark:text-neutral-200">{route.label}</td>
                  <td className="py-3 px-4 font-mono text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    {route.renderMode}
                  </td>
                  <td className="py-3 px-4 text-xs text-neutral-600 dark:text-neutral-400">
                    {route.prerender ? '生成静态 HTML' : '客户端接管'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            架构文档（SSG 预渲染）
          </h2>
          <Link
            to="/guides"
            className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            浏览全部文档
          </Link>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 group"
            >
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                  {guide.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 sm:line-clamp-1">
                  {guide.summary}
                </p>
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2 shrink-0">
                <span>{guide.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.readingTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
