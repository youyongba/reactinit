/**
 * @file actions/home/index.js
 * @description 对应 pages/home/index.jsx 的页面级动作。
 */

export const HOME_SET_EXPANDED_SECTION = 'home/SET_EXPANDED_SECTION';

export const setHomeExpandedSection = (sectionKey) => ({
  type: HOME_SET_EXPANDED_SECTION,
  payload: sectionKey,
});
