/**
 * @file scaffoldTree.js
 * @description 首页展示的 1:1 映射脚手架目录树（pages / components / reducers / actions）。
 */

export const SCAFFOLD_TREE = [
  {
    name: 'src/',
    type: 'dir',
    role: '应用源码根目录（JavaScript / JSX，支持 H5 与桌面端）',
    children: [
      {
        name: 'pages/',
        type: 'dir',
        role: '页面视图层（与 reducers / actions 一一对应）',
        children: [
          { name: 'home/index.jsx', type: 'file', role: 'SSG 首页（目录树与渲染对照）' },
          { name: 'guides/index.jsx', type: 'file', role: 'SSG 架构指南列表' },
          { name: 'guides/detail.jsx', type: 'file', role: 'SSG 指南详情（/guides/:slug）' },
          { name: 'workspace/index.jsx', type: 'file', role: 'CSR 任务工作台（桌面表格 / H5 卡片）' },
          { name: 'sandbox/index.jsx', type: 'file', role: 'CSR Redux 状态与 Action 调试器' },
          { name: 'settings/index.jsx', type: 'file', role: 'CSR 主题、会话与缓存设置' },
          { name: 'notFound/index.jsx', type: 'file', role: '404 回退页' },
        ],
      },
      {
        name: 'components/',
        type: 'dir',
        role: '通用与布局组件层',
        children: [
          { name: 'layout/', type: 'dir', role: 'MainLayout / WorkspaceLayout / MobileBottomNav（H5 底部导航）' },
          { name: 'common/', type: 'dir', role: 'BrandMark / Button / EmptyState / ToastContainer' },
          { name: 'features/', type: 'dir', role: 'DirectoryTree / TaskFormModal / TaskListPanel' },
        ],
      },
      {
        name: 'reducers/',
        type: 'dir',
        role: 'Redux Reducer 层（位置与名称和 pages/ 一一对应）',
        children: [
          { name: 'index.js', type: 'file', role: 'combineReducers 聚合所有页面 reducer' },
          { name: 'app.js', type: 'file', role: '全局 UI（主题、侧栏、通知、水合状态）' },
          { name: 'home/index.js', type: 'file', role: '对应 pages/home/index.jsx' },
          { name: 'guides/index.js', type: 'file', role: '对应 pages/guides/index.jsx' },
          { name: 'guides/detail.js', type: 'file', role: '对应 pages/guides/detail.jsx' },
          { name: 'workspace/index.js', type: 'file', role: '对应 pages/workspace/index.jsx' },
          { name: 'sandbox/index.js', type: 'file', role: '对应 pages/sandbox/index.jsx' },
          { name: 'settings/index.js', type: 'file', role: '对应 pages/settings/index.jsx' },
          { name: 'notFound/index.js', type: 'file', role: '对应 pages/notFound/index.jsx' },
        ],
      },
      {
        name: 'actions/',
        type: 'dir',
        role: 'Redux Action 层（位置与名称和 pages/ 一一对应）',
        children: [
          { name: 'app.js', type: 'file', role: '全局 UI action creator' },
          { name: 'home/index.js', type: 'file', role: '对应 pages/home/index.jsx' },
          { name: 'guides/index.js', type: 'file', role: '对应 pages/guides/index.jsx' },
          { name: 'guides/detail.js', type: 'file', role: '对应 pages/guides/detail.jsx' },
          { name: 'workspace/index.js', type: 'file', role: '对应 pages/workspace/index.jsx（含异步 Thunk）' },
          { name: 'sandbox/index.js', type: 'file', role: '对应 pages/sandbox/index.jsx' },
          { name: 'settings/index.js', type: 'file', role: '对应 pages/settings/index.jsx' },
          { name: 'notFound/index.js', type: 'file', role: '对应 pages/notFound/index.jsx' },
        ],
      },
      { name: 'store.js', type: 'file', role: 'createAppStore 工厂函数（SSG 隔离实例化）' },
      { name: 'selectors.js', type: 'file', role: 'createSelector 记忆化选择器' },
      { name: 'routes.meta.js', type: 'file', role: '共享路由元数据（SSG 预渲染清单）' },
      { name: 'App.jsx', type: 'file', role: '根组件与轻量路由挂载' },
      { name: 'main.jsx', type: 'file', role: 'CSR 挂载与 SSG 安全水合入口' },
      { name: 'entry-server.jsx', type: 'file', role: 'SSG 构建期 renderToString 入口' },
    ],
  },
  {
    name: 'scripts/',
    type: 'dir',
    role: '工程构建脚本',
    children: [{ name: 'prerender.mjs', type: 'file', role: '读取 routes.meta.js 生成静态 HTML' }],
  },
  {
    name: 'tests/',
    type: 'dir',
    role: '单元测试',
    children: [{ name: 'scaffold.test.mjs', type: 'file', role: '验证纯函数工具与 1:1 reducers / actions' }],
  },
];
