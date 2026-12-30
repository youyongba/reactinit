/**
 * @file actionTracker.js
 * @description 轻量 Redux 中间件，记录最近派发的 Action 供 pages/sandbox 实时展示。
 */

const MAX_HISTORY = 25;

export function createActionTracker() {
  let entries = [];
  const listeners = new Set();

  const notify = () => {
    listeners.forEach((listener) => listener());
  };

  const middleware = () => (next) => (action) => {
    const result = next(action);
    if (action && typeof action.type === 'string') {
      entries = [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: action.type,
          timestamp: new Date().toISOString(),
        },
        ...entries,
      ].slice(0, MAX_HISTORY);
      notify();
    }
    return result;
  };

  return {
    middleware,
    getSnapshot: () => entries,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    clear: () => {
      entries = [];
      notify();
    },
  };
}
