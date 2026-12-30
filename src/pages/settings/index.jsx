/**
 * @file pages/settings/index.jsx
 * @description CSR 偏好设置页（对应 actions/settings/index.js 与 reducers/settings/index.js）。
 */

import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/common/Button.jsx';
import { pushNotification, setTheme } from '../../actions/app.js';
import { resetTasksAsync } from '../../actions/workspace/index.js';
import { signInDemo, signOut } from '../../actions/settings/index.js';
import { selectCurrentUser, selectIsAuthenticated, selectTheme } from '../../selectors.js';
import { STORAGE_KEYS, safeRemoveStorage } from '../../services/storage.js';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectCurrentUser);

  const handleClearStorage = () => {
    safeRemoveStorage(STORAGE_KEYS.TASKS);
    safeRemoveStorage(STORAGE_KEYS.AUTH);
    dispatch(signOut());
    dispatch(resetTasksAsync()).then(() => {
      dispatch(
        pushNotification({
          title: '本地缓存已重置',
          message: '任务列表与登录状态已恢复至初始默认值',
          tone: 'success',
        })
      );
    });
  };

  return (
    <div className="max-w-3xl space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          偏好设置
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
          对应 reducers/settings 与 actions/settings，设置自动同步至 localStorage。
        </p>
      </div>

      <section className="p-5 sm:p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
            界面外观主题
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            通过 Tailwind CSS v4 class 变体切换浅色与深色表面配色。
          </p>
        </div>
        <div
          role="group"
          aria-label="选择主题"
          className="inline-flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg shrink-0 self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => dispatch(setTheme('light'))}
            aria-pressed={theme === 'light'}
            className={`px-3 py-2 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              theme === 'light'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
            }`}
          >
            浅色模式
          </button>
          <button
            type="button"
            onClick={() => dispatch(setTheme('dark'))}
            aria-pressed={theme === 'dark'}
            className={`px-3 py-2 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              theme === 'dark'
                ? 'bg-neutral-800 text-neutral-50 shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
            }`}
          >
            深色模式
          </button>
        </div>
      </section>

      <section className="p-5 sm:p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
            演示登录会话
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            {isAuthenticated && currentUser
              ? `当前登录：${currentUser.name} · ${currentUser.role}`
              : '当前处于未登录访客状态，可点击右侧按钮切换示例会话。'}
          </p>
        </div>
        <div className="shrink-0">
          {isAuthenticated ? (
            <Button variant="secondary" size="sm" onClick={() => dispatch(signOut())}>
              退出登录
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => dispatch(signInDemo())}>
              登录示例账号
            </Button>
          )}
        </div>
      </section>

      <section className="p-5 sm:p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
            重置本地持久化数据
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            清除浏览器中保存的任务列表与登录会话，并重新载入默认种子数据。
          </p>
        </div>
        <div className="shrink-0">
          <Button variant="danger" size="sm" onClick={handleClearStorage}>
            清除并重置
          </Button>
        </div>
      </section>
    </div>
  );
}
