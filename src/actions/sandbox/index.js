/**
 * @file actions/sandbox/index.js
 * @description 对应 pages/sandbox/index.jsx 的页面级动作。
 */

export const SANDBOX_SET_TAB = 'sandbox/SET_TAB';

export const setSandboxTab = (tab) => ({
  type: SANDBOX_SET_TAB,
  payload: tab || 'snapshot',
});
