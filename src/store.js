/**
 * @file store.js
 * @description Store 工厂函数：SSG 每条路由创建独立 Store 实例，CSR 接管 preloadedState。
 */

import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './reducers/index.js';
import { createActionTracker } from './actionTracker.js';

export function createAppStore(preloadedState) {
  const actionTracker = createActionTracker();

  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: true,
      }).concat(actionTracker.middleware),
  });

  return { store, actionTracker };
}
