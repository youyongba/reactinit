/**
 * @file reducers/settings/index.js
 * @description 对应 pages/settings/index.jsx 与 actions/settings/index.js 的 reducer。
 */

import {
  SETTINGS_SIGN_IN_DEMO,
  SETTINGS_SIGN_OUT,
  SETTINGS_UPDATE_ROLE,
} from '../../actions/settings/index.js';

export const initialSettingsState = {
  isAuthenticated: false,
  user: null,
};

export default function settingsReducer(state = initialSettingsState, action) {
  switch (action.type) {
    case SETTINGS_SIGN_IN_DEMO:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };
    case SETTINGS_SIGN_OUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };
    case SETTINGS_UPDATE_ROLE:
      if (!state.user) return state;
      return {
        ...state,
        user: { ...state.user, role: action.payload || state.user.role },
      };
    default:
      return state;
  }
}
