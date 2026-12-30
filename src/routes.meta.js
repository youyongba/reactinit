/**
 * @file routes.meta.js
 * @description 路由元信息清单（供 Vite SSG 预渲染与标题同步共享）。
 * 若迁移至 Next.js，可由内置文件系统路由替代，无需额外安装 react-router。
 */

export const ROUTE_META = [
  {
    path: '/',
    label: '脚手架首页',
    renderMode: 'SSG',
    prerender: true,
    title: 'ArchKit — React + Redux + SSG/CSR H5 脚手架',
    description: '采用 pages / components / reducers / actions 一一对应目录结构，支持 SSG/CSR 与 H5 移动端适配。',
  },
  {
    path: '/guides',
    label: '架构指南',
    renderMode: 'SSG',
    prerender: true,
    title: '架构指南 — ArchKit',
    description: '深入了解 SSG/CSR 混合渲染、Next.js 路由差异、1:1 Redux 目录与 H5 适配。',
  },
  {
    path: '/guides/ssg-csr',
    label: 'SSG 与 CSR 混合渲染架构',
    renderMode: 'SSG',
    prerender: true,
    title: 'SSG 与 CSR 混合渲染架构 — ArchKit',
    description: '在 Vite + React 19 中配置预渲染流水线与安全水合策略。',
  },
  {
    path: '/guides/redux-architecture',
    label: 'Redux 1:1 目录与状态分层',
    renderMode: 'SSG',
    prerender: true,
    title: 'Redux 1:1 目录与状态分层 — ArchKit',
    description: 'pages、reducers、actions 一一对应组织模式与 SSR 安全持久化。',
  },
  {
    path: '/guides/routing-strategy',
    label: 'Vite 路由与 Next.js 路由对比',
    renderMode: 'SSG',
    prerender: true,
    title: 'Vite 路由与 Next.js 路由对比 — ArchKit',
    description: '说明为何 Next.js 无需 react-router，以及 Vite + React 下的轻量路由配置。',
  },
  {
    path: '/guides/h5-adaptation',
    label: 'H5 移动端与安全区适配方案',
    renderMode: 'SSG',
    prerender: true,
    title: 'H5 移动端与安全区适配方案 — ArchKit',
    description: '涵盖 viewport-fit=cover、底部导航栏、触控热区与卡片/表格响应式切换。',
  },
  {
    path: '/guides/:slug',
    label: '架构指南详情',
    renderMode: 'SSG',
    prerender: false,
    title: '架构指南详情 — ArchKit',
    description: 'ArchKit 前端脚手架架构说明文档详情页。',
  },
  {
    path: '/workspace',
    label: '任务工作台',
    renderMode: 'CSR',
    prerender: false,
    title: '任务工作台 — ArchKit',
    description: '支持桌面表格与 H5 卡片自适应切换的任务管理工作台。',
  },
  {
    path: '/sandbox',
    label: '状态调试',
    renderMode: 'CSR',
    prerender: false,
    title: '状态调试 — ArchKit',
    description: '实时观察 Redux State 树、Action 历史与当前路由渲染模式。',
  },
  {
    path: '/settings',
    label: '偏好设置',
    renderMode: 'CSR',
    prerender: false,
    title: '偏好设置 — ArchKit',
    description: '管理深浅色主题、演示会话状态与本地持久化数据。',
  },
];

export const TOP_NAV_ITEMS = [
  { to: '/', label: '首页', end: true },
  { to: '/guides', label: '指南' },
  { to: '/workspace', label: '工作台' },
  { to: '/sandbox', label: '调试' },
];

export const WORKSPACE_NAV_ITEMS = [
  { to: '/workspace', label: '任务工作台', meta: 'CSR' },
  { to: '/sandbox', label: '状态调试', meta: 'CSR' },
  { to: '/settings', label: '偏好设置', meta: 'CSR' },
];

export const DOC_SHORTCUT_ITEMS = [
  { to: '/', label: '脚手架首页', meta: 'SSG' },
  { to: '/guides', label: '架构指南', meta: 'SSG' },
];
