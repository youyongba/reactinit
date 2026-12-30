/**
 * @file reducers/sandbox/index.js
 * @description 对应 pages/sandbox/index.jsx 与 actions/sandbox/index.js 的 reducer。
 */

import { SANDBOX_SET_TAB } from '../../actions/sandbox/index.js';

export const initialSandboxState = {
  activeTab: 'snapshot',
};

export default function sandboxReducer(state = initialSandboxState, action) {
  switch (action.type) {
    case SANDBOX_SET_TAB:
      return { ...state, activeTab: action.payload };
    default:
      return state;
  }
}
