/**
 * @file reducers/guides/detail.js
 * @description 对应 pages/guides/detail.jsx 与 actions/guides/detail.js 的 reducer。
 */

import {
  GUIDE_DETAIL_SET_ACTIVE_SECTION,
  GUIDE_DETAIL_SET_ACTIVE_SLUG,
} from '../../actions/guides/detail.js';

export const initialGuideDetailState = {
  activeSlug: null,
  activeSection: null,
};

export default function guideDetailReducer(state = initialGuideDetailState, action) {
  switch (action.type) {
    case GUIDE_DETAIL_SET_ACTIVE_SLUG:
      return { ...state, activeSlug: action.payload, activeSection: null };
    case GUIDE_DETAIL_SET_ACTIVE_SECTION:
      return { ...state, activeSection: action.payload };
    default:
      return state;
  }
}
