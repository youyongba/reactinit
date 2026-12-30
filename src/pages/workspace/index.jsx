/**
 * @file pages/workspace/index.jsx
 * @description CSR 任务工作台（对应 actions/workspace/index.js 与 reducers/workspace/index.js），支持 H5 卡片视图。
 */

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, RefreshCw, Search } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import TaskFormModal from '../../components/features/TaskFormModal.jsx';
import TaskListPanel from '../../components/features/TaskListPanel.jsx';
import { pushNotification } from '../../actions/app.js';
import {
  addTask,
  cycleTaskStatus,
  deleteTask,
  resetTaskFilters,
  resetTasksAsync,
  setTaskCategoryFilter,
  setTaskSearchQuery,
  setTaskStatusFilter,
  updateTask,
} from '../../actions/workspace/index.js';
import {
  selectFilteredTasks,
  selectTaskCategoryFilter,
  selectTaskSearchQuery,
  selectTasksError,
  selectTasksLoading,
  selectTaskStats,
  selectTaskStatusFilter,
} from '../../selectors.js';
import { TASK_CATEGORY_META } from '../../utils/taskLogic.js';

const STATUS_TABS = [
  { id: 'all', label: '全部任务' },
  { id: 'todo', label: '待处理' },
  { id: 'in_progress', label: '进行中' },
  { id: 'done', label: '已完成' },
];

export default function WorkspacePage() {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredTasks);
  const stats = useSelector(selectTaskStats);
  const statusFilter = useSelector(selectTaskStatusFilter);
  const categoryFilter = useSelector(selectTaskCategoryFilter);
  const searchQuery = useSelector(selectTaskSearchQuery);
  const loading = useSelector(selectTasksLoading);
  const error = useSelector(selectTasksError);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleFormSubmit = (payload) => {
    if (editingTask) {
      dispatch(updateTask(editingTask.id, payload));
      dispatch(
        pushNotification({
          title: '任务已更新',
          message: `已保存对「${payload.title}」的修改`,
          tone: 'success',
        })
      );
    } else {
      dispatch(addTask(payload));
      dispatch(
        pushNotification({
          title: '任务已创建',
          message: `已添加「${payload.title}」并同步至本地存储`,
          tone: 'success',
        })
      );
    }
  };

  const handleCycleStatus = (id) => dispatch(cycleTaskStatus(id));

  const handleDelete = (id) => {
    const target = tasks.find((t) => t.id === id);
    dispatch(deleteTask(id));
    dispatch(
      pushNotification({
        title: '任务已删除',
        message: target ? `已移除「${target.title}」` : '',
        tone: 'info',
      })
    );
  };

  const handleResetDemo = () => {
    dispatch(resetTasksAsync()).then(() => {
      dispatch(
        pushNotification({
          title: '已重置示例数据',
          message: '任务列表已通过异步 Thunk 恢复为默认状态',
          tone: 'info',
        })
      );
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            任务工作台
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            CSR 客户端渲染 · 对应 reducers/workspace 与 actions/workspace
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="secondary" size="md" onClick={handleResetDemo} disabled={loading} className="flex-1 sm:flex-none">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            重置示例
          </Button>
          <Button variant="primary" size="md" onClick={handleOpenCreate} className="flex-1 sm:flex-none">
            <Plus className="w-4 h-4" />
            新建任务
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800">
        <div className="p-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">任务总数</div>
          <div className="mt-1 text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
            {stats.total}
          </div>
        </div>
        <div className="p-4 border-l border-neutral-200 dark:border-neutral-800 md:border-l-0">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">待处理</div>
          <div className="mt-1 text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
            {stats.todo}
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">进行中</div>
          <div className="mt-1 text-2xl font-bold text-amber-700 dark:text-amber-400 tabular-nums">
            {stats.inProgress}
          </div>
        </div>
        <div className="p-4 border-l border-neutral-200 dark:border-neutral-800 md:border-l-0">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">已完成</div>
          <div className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {stats.done}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div
          role="tablist"
          aria-label="按状态筛选任务"
          className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-x-auto h5-scroll"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => dispatch(setTaskStatusFilter(tab.id))}
                className={`px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="sm:w-40">
            <label htmlFor="workspace-category-filter" className="sr-only">
              按模块筛选
            </label>
            <select
              id="workspace-category-filter"
              value={categoryFilter}
              onChange={(e) => dispatch(setTaskCategoryFilter(e.target.value))}
              className="w-full px-3 py-2.5 text-sm rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 focus:border-blue-700 focus:outline-none"
            >
              <option value="all">全部模块</option>
              {Object.entries(TASK_CATEGORY_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          <div className="relative sm:w-64">
            <label htmlFor="workspace-search" className="sr-only">
              搜索任务
            </label>
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="workspace-search"
              type="search"
              value={searchQuery}
              onChange={(e) => dispatch(setTaskSearchQuery(e.target.value))}
              placeholder="搜索任务标题或负责人..."
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="p-4 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="px-4 py-4 flex items-center justify-between gap-4 animate-pulse">
              <div className="space-y-2 flex-1">
                <div className="h-4 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                <div className="h-3 w-1/2 rounded bg-neutral-100 dark:bg-neutral-800/60" />
              </div>
              <div className="h-4 w-20 rounded bg-neutral-100 dark:bg-neutral-800/60" />
            </div>
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          title="当前筛选下暂无任务"
          description="你可以调整筛选条件，或直接新建一条任务体验 Redux 状态更新与本地持久化。"
          actionLabel={statusFilter !== 'all' || categoryFilter !== 'all' || searchQuery ? '清空筛选' : '新建任务'}
          onAction={() => {
            if (statusFilter !== 'all' || categoryFilter !== 'all' || searchQuery) {
              dispatch(resetTaskFilters());
            } else {
              handleOpenCreate();
            }
          }}
        />
      ) : (
        <TaskListPanel
          tasks={tasks}
          onCycleStatus={handleCycleStatus}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      )}

      <TaskFormModal
        isOpen={modalOpen}
        initialTask={editingTask}
        onClose={() => setModalOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
