/**
 * @file actions/guides/index.js
 * @description 对应 pages/guides/index.jsx 的页面级动作。
 */

export const GUIDES_SET_ITEMS = 'guides/SET_ITEMS';
export const GUIDES_SET_CATEGORY = 'guides/SET_CATEGORY';
export const GUIDES_SET_SEARCH_QUERY = 'guides/SET_SEARCH_QUERY';
export const GUIDES_RESET_FILTERS = 'guides/RESET_FILTERS';

export const setGuides = (items) => ({
  type: GUIDES_SET_ITEMS,
  payload: Array.isArray(items) ? items : [],
});

export const setGuideCategory = (category) => ({
  type: GUIDES_SET_CATEGORY,
  payload: category || 'all',
});

export const setGuideSearchQuery = (query) => ({
  type: GUIDES_SET_SEARCH_QUERY,
  payload: typeof query === 'string' ? query : '',
});

export const resetGuideFilters = () => ({
  type: GUIDES_RESET_FILTERS,
});
