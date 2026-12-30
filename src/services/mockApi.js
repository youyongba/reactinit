/**
 * @file mockApi.js
 * @description 演示用异步接口服务（无外部网络依赖，便于直接体验 createAsyncThunk 状态流）。
 */

import { SEED_TASKS } from '../data/seedTasks.js';
import { STORAGE_KEYS, safeReadStorage } from './storage.js';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchTasksFromClient({ delayMs = 320 } = {}) {
  await delay(delayMs);
  const saved = safeReadStorage(STORAGE_KEYS.TASKS, null);
  if (Array.isArray(saved) && saved.length > 0) {
    return saved;
  }
  return SEED_TASKS;
}

export async function resetRemoteSeedTasks({ delayMs = 280 } = {}) {
  await delay(delayMs);
  return SEED_TASKS.map((item) => ({ ...item }));
}
