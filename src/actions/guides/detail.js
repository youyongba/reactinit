/**
 * @file actions/guides/detail.js
 * @description 对应 pages/guides/detail.jsx 的页面级动作。
 */

export const GUIDE_DETAIL_SET_ACTIVE_SLUG = 'guidesDetail/SET_ACTIVE_SLUG';
export const GUIDE_DETAIL_SET_ACTIVE_SECTION = 'guidesDetail/SET_ACTIVE_SECTION';

export const setActiveGuideSlug = (slug) => ({
  type: GUIDE_DETAIL_SET_ACTIVE_SLUG,
  payload: slug || null,
});

export const setActiveGuideSection = (heading) => ({
  type: GUIDE_DETAIL_SET_ACTIVE_SECTION,
  payload: heading || null,
});
