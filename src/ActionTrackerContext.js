/**
 * @file ActionTrackerContext.js
 * @description 将 actionTracker 实例通过 Context 暴露给 pages/sandbox。
 */

import { createContext } from 'react';

export const ActionTrackerContext = createContext(null);
