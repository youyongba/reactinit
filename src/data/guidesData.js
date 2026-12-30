/**
 * @file guidesData.js
 * @description SSG 预渲染架构文档数据源。
 */

export const GUIDE_CATEGORIES = [
  { id: 'all', label: '全部文档' },
  { id: 'routing', label: '路由架构' },
  { id: 'state', label: '状态管理' },
  { id: 'rendering', label: '渲染策略' },
  { id: 'h5', label: 'H5 适配' },
];

export const INITIAL_GUIDES = [
  {
    slug: 'routing-strategy',
    title: 'Vite 路由与 Next.js 路由对比',
    category: 'routing',
    categoryLabel: '路由架构',
    readingTime: '4 分钟阅读',
    updatedAt: '2026-12-28',
    renderMode: 'SSG',
    summary: '解答 Next.js 为什么不需要额外安装 react-router，以及当前 Vite + React 脚手架如何保持路由最简解耦。',
    sections: [
      {
        heading: 'Next.js 中不需要 React Router',
        body: '如果你使用 Next.js（Pages Router 或 App Router），框架已经内置了基于文件系统的路由、动态参数、预渲染与代码分割能力，不需要额外引入 react-router 或手写 router 目录。只需把页面文件放入 pages/ 或 app/ 即可自动生成路由。',
        code: `// Next.js Pages Router：目录即路由，无需 react-router
pages/
├── index.js            -> /
├── guides/
│   ├── index.js        -> /guides
│   └── [slug].js       -> /guides/:slug
├── workspace/index.js  -> /workspace
└── settings/index.js   -> /settings`,
      },
      {
        heading: 'Vite + React 中为何保留轻量路由',
        body: '当前在线项目基于 Vite + React 运行，本身不包含文件系统路由引擎，因此在 src/App.jsx 中用轻量 React Router v7 负责 SSG 预渲染（StaticRouter）与 CSR 客户端跳转（BrowserRouter）。业务代码仍完全集中在 pages/、components/、reducers/、actions/ 四大目录，迁移到 Next.js 成本极低。',
        code: `// src/routes.meta.js 单一路由清单
export const ROUTE_META = [
  { path: '/', renderMode: 'SSG', prerender: true },
  { path: '/guides', renderMode: 'SSG', prerender: true },
  { path: '/workspace', renderMode: 'CSR', prerender: false },
];`,
      },
    ],
  },
  {
    slug: 'redux-architecture',
    title: 'Redux 1:1 目录与状态分层',
    category: 'state',
    categoryLabel: '状态管理',
    readingTime: '5 分钟阅读',
    updatedAt: '2026-12-28',
    renderMode: 'SSG',
    summary: '采用 pages、components、reducers、actions 四大主目录，其中 reducers 和 actions 与 pages 的路径和文件名严格一一对应。',
    sections: [
      {
        heading: '严格一一对应的目录映射',
        body: '定位任意页面逻辑时，只需把路径前缀从 pages 换成 actions 或 reducers 即可直达对应状态与动作定义，大型团队协作时查找与重构成本极低。',
        code: `src/pages/workspace/index.jsx     # 页面视图
src/actions/workspace/index.js    # 页面动作与异步 Thunk
src/reducers/workspace/index.js   # 页面状态与 reducer`,
      },
      {
        heading: '全局共享状态与 Store 工厂函数',
        body: '跨页面共用的主题、侧栏开关与通知队列放在 actions/app.js 与 reducers/app.js 中；store.js 暴露 createAppStore 工厂函数，保证 SSG 多路由预渲染互不污染。',
        code: `// src/reducers/index.js
export const rootReducer = combineReducers({
  app,
  home,
  guides,
  guideDetail,
  workspace,
  sandbox,
  settings,
  notFound,
});`,
      },
    ],
  },
  {
    slug: 'ssg-csr',
    title: 'SSG 与 CSR 混合渲染架构',
    category: 'rendering',
    categoryLabel: '渲染策略',
    readingTime: '5 分钟阅读',
    updatedAt: '2026-12-28',
    renderMode: 'SSG',
    summary: '讲解如何在同一套脚手架中兼顾 SSG 静态预渲染的首屏速度与 CSR 客户端工作台的实时交互，并防止水合冲突。',
    sections: [
      {
        heading: '构建期生成静态 HTML',
        body: '执行 npm run build 会依次运行客户端构建、SSR 模块打包以及 scripts/prerender.mjs，为每条标记 prerender: true 的公开路由生成包含完整 HTML 与 window.__PRELOADED_STATE__ 的静态文件。',
        code: `npm run build
# 1. vite build
# 2. vite build --ssr src/entry-server.jsx --outDir .ssr-build
# 3. node scripts/prerender.mjs`,
      },
      {
        heading: '安全 Hydration 入口校验',
        body: '当访问 CSR 路由回退至根目录 index.html 时，入口会比对 data-ssr-route 与当前路径，不一致时自动使用 createRoot，避免 React 水合不匹配报错。',
        code: `if (shouldHydrate) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}`,
      },
    ],
  },
  {
    slug: 'h5-adaptation',
    title: 'H5 移动端与安全区适配方案',
    category: 'h5',
    categoryLabel: 'H5 适配',
    readingTime: '4 分钟阅读',
    updatedAt: '2026-12-28',
    renderMode: 'SSG',
    summary: '针对手机浏览器与 WebView 的完整 H5 适配方案：全面屏安全区、底部拇指导航栏、触控热区与表格/卡片自适应布局。',
    sections: [
      {
        heading: '全面屏安全区与触控体验优化',
        body: 'index.html 配置 viewport-fit=cover 与移动 Web App meta 标签，index.css 提供 .safe-top 与 .safe-bottom 工具类，并消除点击高亮色与 300ms 延迟（touch-action: manipulation）。',
        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="format-detection" content="telephone=no, email=no" />`,
      },
      {
        heading: '移动端底部导航与双形态数据展示',
        body: '桌面端展示顶部三区导航与高密度任务表格；移动端 H5 自动切换为固定底部导航栏（严格控制固定区域高度占比在 15% 以内）与适合单手点击的任务卡片列表，保证无横向溢出。',
        code: `{/* 桌面表格 + 移动端 H5 卡片 */}
<div className="hidden md:block"><DesktopTable /></div>
<div className="md:hidden space-y-3"><MobileCards /></div>`,
      },
    ],
  },
];
