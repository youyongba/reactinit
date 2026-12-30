/**
 * @file TaskListPanel.jsx
 * @description 响应式任务列表：桌面端渲染高密度数据表，H5 移动端自动切换为易点击的卡片视图。
 */

import { ArrowRight, Pencil, Trash2 } from 'lucide-react';
import {
  TASK_CATEGORY_META,
  TASK_PRIORITY_META,
  TASK_STATUS_META,
} from '../../utils/taskLogic.js';
import { formatShortDate } from '../../utils/formatters.js';

const STATUS_TEXT_CLASS = {
  todo: 'text-neutral-600 dark:text-neutral-400',
  in_progress: 'text-amber-700 dark:text-amber-400',
  done: 'text-emerald-700 dark:text-emerald-400',
};

const PRIORITY_TEXT_CLASS = {
  high: 'text-red-700 dark:text-red-400',
  medium: 'text-neutral-700 dark:text-neutral-300',
  low: 'text-neutral-500 dark:text-neutral-400',
};

export default function TaskListPanel({ tasks, onCycleStatus, onEdit, onDelete }) {
  return (
    <>
      {/* 移动端 H5 卡片列表（>=44px 触控热区，零横向滚动） */}
      <div className="md:hidden space-y-3">
        {tasks.map((task) => {
          const statusMeta = TASK_STATUS_META[task.status] || TASK_STATUS_META.todo;
          const nextStatusMeta = TASK_STATUS_META[statusMeta.next] || TASK_STATUS_META.todo;
          const categoryLabel = TASK_CATEGORY_META[task.category]?.label || '工程规范';
          const priorityLabel = TASK_PRIORITY_META[task.priority]?.label || '中优先级';

          return (
            <article
              key={task.id}
              className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400 min-w-0 truncate">
                  <span className={`font-medium ${STATUS_TEXT_CLASS[task.status] || STATUS_TEXT_CLASS.todo}`}>
                    {statusMeta.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={PRIORITY_TEXT_CLASS[task.priority] || PRIORITY_TEXT_CLASS.medium}>
                    {priorityLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{categoryLabel}</span>
                </div>
                <span className="font-mono text-neutral-400 tabular-nums shrink-0">
                  {formatShortDate(task.updatedAt || task.createdAt)}
                </span>
              </div>

              <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {task.title}
              </h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                {task.description}
              </p>

              <div className="mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                  {task.assignee}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCycleStatus(task.id)}
                    aria-label={`将「${task.title}」流转至${nextStatusMeta.label}`}
                    className="inline-flex items-center gap-1 px-3 min-h-[40px] text-xs font-medium text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-md cursor-pointer whitespace-nowrap"
                  >
                    <span>{nextStatusMeta.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(task)}
                    aria-label={`编辑「${task.title}」`}
                    className="inline-flex items-center justify-center w-10 h-10 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-neutral-100 dark:hover:bg-neutral-800 rounded-md cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    aria-label={`删除「${task.title}」`}
                    className="inline-flex items-center justify-center w-10 h-10 text-neutral-500 hover:text-red-600 hover:bg-red-50 dark:text-neutral-400 dark:hover:text-red-400 dark:hover:bg-red-950/40 rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 桌面端数据表 */}
      <div className="hidden md:block border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              <th className="py-3 px-4">任务名称与模块</th>
              <th className="py-3 px-4 w-28">状态</th>
              <th className="py-3 px-4 w-24">优先级</th>
              <th className="py-3 px-4 w-28">负责人</th>
              <th className="py-3 px-4 w-28 text-right">更新时间</th>
              <th className="py-3 px-4 w-44 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-sm">
            {tasks.map((task) => {
              const statusMeta = TASK_STATUS_META[task.status] || TASK_STATUS_META.todo;
              const nextStatusMeta = TASK_STATUS_META[statusMeta.next] || TASK_STATUS_META.todo;
              const categoryLabel = TASK_CATEGORY_META[task.category]?.label || '工程规范';
              const priorityLabel = TASK_PRIORITY_META[task.priority]?.label || '中优先级';

              return (
                <tr
                  key={task.id}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {task.title}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 flex-wrap">
                      <span>{categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate max-w-md">{task.description}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className={`text-xs font-medium ${STATUS_TEXT_CLASS[task.status] || STATUS_TEXT_CLASS.todo}`}>
                      {statusMeta.label}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className={`text-xs font-medium ${PRIORITY_TEXT_CLASS[task.priority] || PRIORITY_TEXT_CLASS.medium}`}>
                      {priorityLabel}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                    {task.assignee}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums whitespace-nowrap">
                    {formatShortDate(task.updatedAt || task.createdAt)}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onCycleStatus(task.id)}
                        title={`流转至「${nextStatusMeta.label}」`}
                        aria-label={`将「${task.title}」流转至${nextStatusMeta.label}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded cursor-pointer whitespace-nowrap"
                      >
                        <span>{nextStatusMeta.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(task)}
                        aria-label={`编辑「${task.title}」`}
                        className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-neutral-100 dark:hover:bg-neutral-800 rounded cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        aria-label={`删除「${task.title}」`}
                        className="p-1.5 text-neutral-500 hover:text-red-600 hover:bg-red-50 dark:text-neutral-400 dark:hover:text-red-400 dark:hover:bg-red-950/40 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
