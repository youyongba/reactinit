/**
 * @file reducers/notFound/index.js
 * @description 对应 pages/notFound/index.jsx 与 actions/notFound/index.js 的 reducer。
 */

import { NOT_FOUND_RECORD_PATH } from '../../actions/notFound/index.js';

export const initialNotFoundState = {
  lastPath: null,
};

export default function notFoundReducer(state = initialNotFoundState, action) {
  switch (action.type) {
    case NOT_FOUND_RECORD_PATH:
      return { ...state, lastPath: action.payload };
    default:
      return state;
  }
}
