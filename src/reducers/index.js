/**
 * @file reducers/index.js
 * @description 聚合全局 app reducer 与所有和 pages/ 一一对应的页面级 reducer。
 */

import { combineReducers } from '@reduxjs/toolkit';
import app from './app.js';
import home from './home/index.js';
import guides from './guides/index.js';
import guideDetail from './guides/detail.js';
import workspace from './workspace/index.js';
import sandbox from './sandbox/index.js';
import settings from './settings/index.js';
import notFound from './notFound/index.js';

export const rootReducer = combineReducers({
  app,
  home,
  guides,
  guideDetail,
  workspace,
  sandbox,
  settings,
  notFound,
});

export default rootReducer;
