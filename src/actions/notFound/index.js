/**
 * @file actions/notFound/index.js
 * @description 对应 pages/notFound/index.jsx 的页面级动作。
 */

export const NOT_FOUND_RECORD_PATH = 'notFound/RECORD_PATH';

export const recordNotFoundPath = (pathname) => ({
  type: NOT_FOUND_RECORD_PATH,
  payload: pathname || '/',
});
