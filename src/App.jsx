/**
 * @file App.jsx
 * @description 根组件：装配 Redux Provider、轻量路由映射与全局通知容器。
 * 提示：若迁移至 Next.js，其内置文件系统路由可直接替代此处 <Routes>。
 */

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Route, Routes } from 'react-router';
import { ActionTrackerContext } from './ActionTrackerContext.js';
import { useLocalStorageSync } from './hooks/useLocalStorageSync.js';
import MainLayout from './components/layout/MainLayout.jsx';
import WorkspaceLayout from './components/layout/WorkspaceLayout.jsx';
import RouteMetaHead from './components/common/RouteMetaHead.jsx';
import ToastContainer from './components/common/ToastContainer.jsx';
import HomePage from './pages/home/index.jsx';
import GuidesPage from './pages/guides/index.jsx';
import GuideDetailPage from './pages/guides/detail.jsx';
import WorkspacePage from './pages/workspace/index.jsx';
import SandboxPage from './pages/sandbox/index.jsx';
import SettingsPage from './pages/settings/index.jsx';
import NotFoundPage from './pages/notFound/index.jsx';

function ClientEffects({ children }) {
  useLocalStorageSync();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  return children;
}

export default function App({ store, actionTracker = null }) {
  return (
    <Provider store={store}>
      <ActionTrackerContext.Provider value={actionTracker}>
        <ClientEffects>
          <RouteMetaHead />
          <Routes>
            {/* 公开 SSG 预渲染页面 */}
            <Route element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="/guides" element={<GuidesPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />
            </Route>

            {/* CSR 交互式工作台页面 */}
            <Route element={<WorkspaceLayout />}>
              <Route path="/workspace" element={<WorkspacePage />} />
              <Route path="/sandbox" element={<SandboxPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <ToastContainer />
        </ClientEffects>
      </ActionTrackerContext.Provider>
    </Provider>
  );
}
