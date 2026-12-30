/**
 * @file useLocalStorageSync.js
 * @description 客户端挂载后恢复并持久化主题、任务列表与演示会话至 localStorage。
 */

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTheme } from '../actions/app.js';
import { hydrateTasks } from '../actions/workspace/index.js';
import { signInDemo } from '../actions/settings/index.js';
import { selectAllTasks, selectSettings, selectTheme } from '../selectors.js';
import { STORAGE_KEYS, safeReadStorage, safeWriteStorage } from '../services/storage.js';

export function useLocalStorageSync() {
  const dispatch = useDispatch();
  const initializedRef = useRef(false);
  const theme = useSelector(selectTheme);
  const tasks = useSelector(selectAllTasks);
  const settings = useSelector(selectSettings);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const savedTheme = safeReadStorage(STORAGE_KEYS.THEME, null);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      dispatch(setTheme(savedTheme));
    }

    const savedTasks = safeReadStorage(STORAGE_KEYS.TASKS, null);
    if (Array.isArray(savedTasks)) {
      dispatch(hydrateTasks(savedTasks));
    }

    const savedAuth = safeReadStorage(STORAGE_KEYS.AUTH, null);
    if (savedAuth && savedAuth.isAuthenticated && savedAuth.user) {
      dispatch(signInDemo(savedAuth.user));
    }
  }, [dispatch]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (initializedRef.current) {
      safeWriteStorage(STORAGE_KEYS.THEME, theme);
    }
  }, [theme]);

  useEffect(() => {
    if (!initializedRef.current) return;
    safeWriteStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  useEffect(() => {
    if (!initializedRef.current) return;
    safeWriteStorage(STORAGE_KEYS.AUTH, settings);
  }, [settings]);
}
