# ArchKit — React + Redux + JavaScript + SSG/CSR + H5 脚手架

基于 **React 19 + Redux Toolkit + JavaScript**，采用 **`pages` / `components` / `reducers` / `actions`** 四大核心目录结构（其中 `reducers` 与 `actions` 的路径及文件名与 `pages` **严格一一对应**），原生支持 **SSG 静态预渲染 + CSR 客户端渲染 + 移动端 H5**。

## 关于 Next.js 里的 Router

- **如果使用 Next.js**（Pages Router 或 App Router）：框架已内置基于文件系统的路由，**不需要**额外安装 `react-router`，也不需要手写路由配置。
- **当前 Vite + React 工程**：Vite 本身不含文件系统路由引擎，因此在 `src/App.jsx` 中使用轻量 React Router 承担构建期 SSG（`StaticRouter`）与客户端 CSR（`BrowserRouter`）跳转。业务代码全部集中在 `pages/`、`components/`、`reducers/`、`actions/` 中，后续如迁移至 Next.js 可直接复用。

## 目录结构（1:1 严格对应）

```text
src/
├── pages/
│   ├── home/index.jsx
│   ├── guides/index.jsx
│   ├── guides/detail.jsx
│   ├── workspace/index.jsx
│   ├── sandbox/index.jsx
│   ├── settings/index.jsx
│   └── notFound/index.jsx
├── components/
│   ├── layout/          # MainLayout / WorkspaceLayout / MobileBottomNav (H5)
│   ├── common/          # 通用无耦合组件
│   └── features/        # 业务组件（桌面表格 + H5 卡片自适应）
├── reducers/            # 与 pages/ 位置和名称一一对应
│   ├── index.js         # combineReducers 聚合
│   ├── app.js           # 全局 UI 状态
│   ├── home/index.js
│   ├── guides/index.js
│   ├── guides/detail.js
│   ├── workspace/index.js
│   ├── sandbox/index.js
│   ├── settings/index.js
│   └── notFound/index.js
├── actions/             # 与 pages/ 位置和名称一一对应
│   ├── app.js           # 全局 UI 动作
│   ├── home/index.js
│   ├── guides/index.js
│   ├── guides/detail.js
│   ├── workspace/index.js
│   ├── sandbox/index.js
│   ├── settings/index.js
│   └── notFound/index.js
├── store.js             # createAppStore 工厂（支持 SSG 隔离实例化）
├── selectors.js         # 记忆化选择器
├── routes.meta.js       # 路由元信息清单（驱动 SSG 预渲染）
├── App.jsx              # 根组件
├── main.jsx             # CSR 挂载 / SSG 水合入口
└── entry-server.jsx     # SSG 服务端预渲染入口
```

## H5 移动端适配

- `index.html` 配置 `viewport-fit=cover`、`format-detection` 及移动 Web App 标签。
- `src/index.css` 提供 `.safe-top`、`.safe-bottom` 全面屏安全区工具类与触控响应优化。
- 移动端自动切换为 **固定底部导航栏（MobileBottomNav）** 与 **高触控热区任务卡片**，无横向滚动溢出。

## 常用命令

```bash
npm run dev      # 本地开发（端口 3000）
npm test         # 运行单元测试（含 1:1 目录一致性校验）
npm run build    # 执行 SSG + CSR 完整构建，输出至 dist/
npm run preview  # 预览构建产物
```
