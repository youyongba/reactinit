/**
 * @file actions/settings/index.js
 * @description 对应 pages/settings/index.jsx 的页面级动作（示例会话与偏好设置）。
 */

export const SETTINGS_SIGN_IN_DEMO = 'settings/SIGN_IN_DEMO';
export const SETTINGS_SIGN_OUT = 'settings/SIGN_OUT';
export const SETTINGS_UPDATE_ROLE = 'settings/UPDATE_ROLE';

export const signInDemo = (user = {}) => ({
  type: SETTINGS_SIGN_IN_DEMO,
  payload: {
    name: user.name || '林致远',
    email: user.email || 'lin.zhiyuan@example.com',
    role: user.role || 'Frontend Architect',
    signedInAt: user.signedInAt || new Date().toISOString(),
  },
});

export const signOut = () => ({
  type: SETTINGS_SIGN_OUT,
});

export const updateUserRole = (role) => ({
  type: SETTINGS_UPDATE_ROLE,
  payload: role,
});
