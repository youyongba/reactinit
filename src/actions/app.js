/**
 * @file actions/app.js
 * @description 全局共享 UI 动作（主题、侧栏、通知队列、水合状态）。
 */

export const APP_SET_THEME = 'app/SET_THEME';
export const APP_TOGGLE_THEME = 'app/TOGGLE_THEME';
export const APP_SET_SIDEBAR_OPEN = 'app/SET_SIDEBAR_OPEN';
export const APP_MARK_HYDRATED = 'app/MARK_HYDRATED';
export const APP_PUSH_NOTIFICATION = 'app/PUSH_NOTIFICATION';
export const APP_DISMISS_NOTIFICATION = 'app/DISMISS_NOTIFICATION';
export const APP_CLEAR_NOTIFICATIONS = 'app/CLEAR_NOTIFICATIONS';

export const setTheme = (theme) => ({
  type: APP_SET_THEME,
  payload: theme === 'dark' ? 'dark' : 'light',
});

export const toggleTheme = () => ({
  type: APP_TOGGLE_THEME,
});

export const setSidebarOpen = (open) => ({
  type: APP_SET_SIDEBAR_OPEN,
  payload: Boolean(open),
});

export const markHydrated = ({ hydrated, route }) => ({
  type: APP_MARK_HYDRATED,
  payload: { hydrated: Boolean(hydrated), route: route || null },
});

export const pushNotification = ({ id, title, message, tone } = {}) => ({
  type: APP_PUSH_NOTIFICATION,
  payload: {
    id: id || `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: title || '操作已完成',
    message: message || '',
    tone: tone || 'info',
    createdAt: new Date().toISOString(),
  },
});

export const dismissNotification = (id) => ({
  type: APP_DISMISS_NOTIFICATION,
  payload: id,
});

export const clearNotifications = () => ({
  type: APP_CLEAR_NOTIFICATIONS,
});
