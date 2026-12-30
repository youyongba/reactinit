/**
 * @file selectors.js
 * @description 记忆化 Redux 选择器（使用 createSelector 避免无谓重渲染）。
 */

import { createSelector } from '@reduxjs/toolkit';
import { computeTaskStats, filterAndSortTasks, filterGuides } from './utils/taskLogic.js';

// 全局 UI
export const selectTheme = (state) => state.app.theme;
export const selectSidebarOpen = (state) => state.app.sidebarOpen;
export const selectNotifications = (state) => state.app.notifications;
export const selectHydratedFromSsg = (state) => state.app.hydratedFromSsg;
export const selectLastHydratedRoute = (state) => state.app.lastHydratedRoute;

export const selectHydrationMeta = createSelector(
  [selectHydratedFromSsg, selectLastHydratedRoute],
  (hydratedFromSsg, lastHydratedRoute) => ({ hydratedFromSsg, lastHydratedRoute })
);

export const selectAppSummary = createSelector(
  [selectTheme, selectHydratedFromSsg, selectLastHydratedRoute, selectNotifications],
  (theme, hydratedFromSsg, lastHydratedRoute, notifications) => ({
    theme,
    hydratedFromSsg,
    lastHydratedRoute,
    notificationCount: notifications.length,
  })
);

// guides
export const selectAllGuides = (state) => state.guides.items;
export const selectGuideCategory = (state) => state.guides.selectedCategory;
export const selectGuideSearchQuery = (state) => state.guides.searchQuery;

export const selectFilteredGuides = createSelector(
  [selectAllGuides, selectGuideCategory, selectGuideSearchQuery],
  (items, category, query) => filterGuides(items, { category, query })
);

export const selectGuideBySlug = (slug) =>
  createSelector([selectAllGuides], (items) =>
    items.find((guide) => guide.slug === slug) || null
  );

export const selectGuidesSummary = createSelector(
  [selectAllGuides, selectGuideCategory, selectGuideSearchQuery],
  (items, selectedCategory, searchQuery) => ({
    count: items.length,
    selectedCategory,
    searchQuery,
  })
);

// workspace
export const selectAllTasks = (state) => state.workspace.items;
export const selectTaskStatusFilter = (state) => state.workspace.statusFilter;
export const selectTaskCategoryFilter = (state) => state.workspace.categoryFilter;
export const selectTaskSearchQuery = (state) => state.workspace.searchQuery;
export const selectTasksLoading = (state) => state.workspace.loading;
export const selectTasksError = (state) => state.workspace.error;
export const selectTasksLastSyncedAt = (state) => state.workspace.lastSyncedAt;

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectTaskStatusFilter, selectTaskCategoryFilter, selectTaskSearchQuery],
  (items, status, category, query) => filterAndSortTasks(items, { status, category, query })
);

export const selectTaskStats = createSelector([selectAllTasks], (items) =>
  computeTaskStats(items)
);

export const selectWorkspaceSummary = createSelector(
  [selectAllTasks, selectTaskStatusFilter, selectTaskCategoryFilter, selectTasksLoading, selectTasksLastSyncedAt],
  (items, statusFilter, categoryFilter, loading, lastSyncedAt) => ({
    count: items.length,
    statusFilter,
    categoryFilter,
    loading,
    lastSyncedAt,
  })
);

// settings (演示登录会话)
export const selectSettings = (state) => state.settings;
export const selectIsAuthenticated = (state) => state.settings.isAuthenticated;
export const selectCurrentUser = (state) => state.settings.user;
