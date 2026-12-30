/**
 * @file actions/workspace/index.js
 * @description 对应 pages/workspace/index.jsx 的页面级动作与异步 Thunk。
 */

import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTasksFromClient, resetRemoteSeedTasks } from '../../services/mockApi.js';

export const WORKSPACE_HYDRATE_TASKS = 'workspace/HYDRATE_TASKS';
export const WORKSPACE_ADD_TASK = 'workspace/ADD_TASK';
export const WORKSPACE_UPDATE_TASK = 'workspace/UPDATE_TASK';
export const WORKSPACE_CYCLE_TASK_STATUS = 'workspace/CYCLE_TASK_STATUS';
export const WORKSPACE_DELETE_TASK = 'workspace/DELETE_TASK';
export const WORKSPACE_SET_STATUS_FILTER = 'workspace/SET_STATUS_FILTER';
export const WORKSPACE_SET_CATEGORY_FILTER = 'workspace/SET_CATEGORY_FILTER';
export const WORKSPACE_SET_SEARCH_QUERY = 'workspace/SET_SEARCH_QUERY';
export const WORKSPACE_RESET_FILTERS = 'workspace/RESET_FILTERS';

export const loadTasksAsync = createAsyncThunk(
  'workspace/loadTasks',
  async (options = {}) => await fetchTasksFromClient(options)
);

export const resetTasksAsync = createAsyncThunk(
  'workspace/resetTasks',
  async (options = {}) => await resetRemoteSeedTasks(options)
);

export const hydrateTasks = (items) => ({
  type: WORKSPACE_HYDRATE_TASKS,
  payload: items,
});

export const addTask = (task) => ({
  type: WORKSPACE_ADD_TASK,
  payload: task,
});

export const updateTask = (id, changes) => ({
  type: WORKSPACE_UPDATE_TASK,
  payload: { id, changes },
});

export const cycleTaskStatus = (id) => ({
  type: WORKSPACE_CYCLE_TASK_STATUS,
  payload: id,
});

export const deleteTask = (id) => ({
  type: WORKSPACE_DELETE_TASK,
  payload: id,
});

export const setTaskStatusFilter = (status) => ({
  type: WORKSPACE_SET_STATUS_FILTER,
  payload: status || 'all',
});

export const setTaskCategoryFilter = (category) => ({
  type: WORKSPACE_SET_CATEGORY_FILTER,
  payload: category || 'all',
});

export const setTaskSearchQuery = (query) => ({
  type: WORKSPACE_SET_SEARCH_QUERY,
  payload: typeof query === 'string' ? query : '',
});

export const resetTaskFilters = () => ({
  type: WORKSPACE_RESET_FILTERS,
});
