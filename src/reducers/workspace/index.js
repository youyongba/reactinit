/**
 * @file reducers/workspace/index.js
 * @description 对应 pages/workspace/index.jsx 与 actions/workspace/index.js 的 reducer。
 */

import { SEED_TASKS } from '../../data/seedTasks.js';
import { getNextTaskStatus } from '../../utils/taskLogic.js';
import {
  WORKSPACE_ADD_TASK,
  WORKSPACE_CYCLE_TASK_STATUS,
  WORKSPACE_DELETE_TASK,
  WORKSPACE_HYDRATE_TASKS,
  WORKSPACE_RESET_FILTERS,
  WORKSPACE_SET_CATEGORY_FILTER,
  WORKSPACE_SET_SEARCH_QUERY,
  WORKSPACE_SET_STATUS_FILTER,
  WORKSPACE_UPDATE_TASK,
  loadTasksAsync,
  resetTasksAsync,
} from '../../actions/workspace/index.js';

export const initialWorkspaceState = {
  items: SEED_TASKS,
  statusFilter: 'all',
  categoryFilter: 'all',
  searchQuery: '',
  loading: false,
  error: null,
  lastSyncedAt: null,
};

export default function workspaceReducer(state = initialWorkspaceState, action) {
  switch (action.type) {
    case WORKSPACE_HYDRATE_TASKS:
      if (!Array.isArray(action.payload)) return state;
      return {
        ...state,
        items: action.payload,
        lastSyncedAt: new Date().toISOString(),
      };
    case WORKSPACE_ADD_TASK: {
      const now = new Date().toISOString();
      const payload = action.payload || {};
      const newTask = {
        id: payload.id || `task-${Date.now()}`,
        title: payload.title,
        description: payload.description || '暂无补充说明',
        status: payload.status || 'todo',
        priority: payload.priority || 'medium',
        category: payload.category || 'engineering',
        assignee: payload.assignee || '未指派',
        createdAt: now,
        updatedAt: now,
      };
      return {
        ...state,
        items: [newTask, ...state.items],
        lastSyncedAt: now,
      };
    }
    case WORKSPACE_UPDATE_TASK: {
      const { id, changes } = action.payload || {};
      const now = new Date().toISOString();
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, ...changes, updatedAt: now } : item
        ),
        lastSyncedAt: now,
      };
    }
    case WORKSPACE_CYCLE_TASK_STATUS: {
      const now = new Date().toISOString();
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, status: getNextTaskStatus(item.status), updatedAt: now }
            : item
        ),
        lastSyncedAt: now,
      };
    }
    case WORKSPACE_DELETE_TASK:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
        lastSyncedAt: new Date().toISOString(),
      };
    case WORKSPACE_SET_STATUS_FILTER:
      return { ...state, statusFilter: action.payload };
    case WORKSPACE_SET_CATEGORY_FILTER:
      return { ...state, categoryFilter: action.payload };
    case WORKSPACE_SET_SEARCH_QUERY:
      return { ...state, searchQuery: action.payload };
    case WORKSPACE_RESET_FILTERS:
      return { ...state, statusFilter: 'all', categoryFilter: 'all', searchQuery: '' };
    case loadTasksAsync.pending.type:
      return { ...state, loading: true, error: null };
    case loadTasksAsync.fulfilled.type:
      return {
        ...state,
        loading: false,
        items: action.payload,
        lastSyncedAt: new Date().toISOString(),
      };
    case loadTasksAsync.rejected.type:
      return {
        ...state,
        loading: false,
        error: action.error?.message || '任务加载失败，请稍后重试',
      };
    case resetTasksAsync.pending.type:
      return { ...state, loading: true, error: null };
    case resetTasksAsync.fulfilled.type:
      return {
        ...state,
        loading: false,
        items: action.payload,
        statusFilter: 'all',
        categoryFilter: 'all',
        searchQuery: '',
        lastSyncedAt: new Date().toISOString(),
      };
    case resetTasksAsync.rejected.type:
      return {
        ...state,
        loading: false,
        error: action.error?.message || '重置示例数据失败',
      };
    default:
      return state;
  }
}
