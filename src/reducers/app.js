/**
 * @file reducers/app.js
 * @description 全局 UI reducer（与 actions/app.js 对应）。
 */

import {
  APP_CLEAR_NOTIFICATIONS,
  APP_DISMISS_NOTIFICATION,
  APP_MARK_HYDRATED,
  APP_PUSH_NOTIFICATION,
  APP_SET_SIDEBAR_OPEN,
  APP_SET_THEME,
  APP_TOGGLE_THEME,
} from '../actions/app.js';

export const initialAppState = {
  theme: 'light',
  sidebarOpen: false,
  hydratedFromSsg: false,
  lastHydratedRoute: null,
  notifications: [],
};

export default function appReducer(state = initialAppState, action) {
  switch (action.type) {
    case APP_SET_THEME:
      return { ...state, theme: action.payload === 'dark' ? 'dark' : 'light' };
    case APP_TOGGLE_THEME:
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case APP_SET_SIDEBAR_OPEN:
      return { ...state, sidebarOpen: Boolean(action.payload) };
    case APP_MARK_HYDRATED:
      return {
        ...state,
        hydratedFromSsg: Boolean(action.payload?.hydrated),
        lastHydratedRoute: action.payload?.route || null,
      };
    case APP_PUSH_NOTIFICATION:
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 4),
      };
    case APP_DISMISS_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter((item) => item.id !== action.payload),
      };
    case APP_CLEAR_NOTIFICATIONS:
      return { ...state, notifications: [] };
    default:
      return state;
  }
}
