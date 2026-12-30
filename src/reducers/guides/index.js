/**
 * @file reducers/guides/index.js
 * @description 对应 pages/guides/index.jsx 与 actions/guides/index.js 的 reducer。
 */

import { INITIAL_GUIDES } from '../../data/guidesData.js';
import {
  GUIDES_RESET_FILTERS,
  GUIDES_SET_CATEGORY,
  GUIDES_SET_ITEMS,
  GUIDES_SET_SEARCH_QUERY,
} from '../../actions/guides/index.js';

export const initialGuidesState = {
  items: INITIAL_GUIDES,
  selectedCategory: 'all',
  searchQuery: '',
};

export default function guidesReducer(state = initialGuidesState, action) {
  switch (action.type) {
    case GUIDES_SET_ITEMS:
      return { ...state, items: action.payload };
    case GUIDES_SET_CATEGORY:
      return { ...state, selectedCategory: action.payload };
    case GUIDES_SET_SEARCH_QUERY:
      return { ...state, searchQuery: action.payload };
    case GUIDES_RESET_FILTERS:
      return { ...state, selectedCategory: 'all', searchQuery: '' };
    default:
      return state;
  }
}
