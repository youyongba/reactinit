/**
 * @file reducers/home/index.js
 * @description 对应 pages/home/index.jsx 与 actions/home/index.js 的 reducer。
 */

import { HOME_SET_EXPANDED_SECTION } from '../../actions/home/index.js';

export const initialHomeState = {
  expandedSection: 'all',
};

export default function homeReducer(state = initialHomeState, action) {
  switch (action.type) {
    case HOME_SET_EXPANDED_SECTION:
      return { ...state, expandedSection: action.payload };
    default:
      return state;
  }
}
