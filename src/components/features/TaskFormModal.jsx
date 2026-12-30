/**
 * @file TaskFormModal.jsx
 * @description 新建或编辑任务表单对话框，包含完整字段校验与键盘 ESC 关闭。
 */

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Button from '../common/Button.jsx';
import {
  TASK_CATEGORY_META,
  TASK_PRIORITY_META,
  TASK_STATUS_META,
  validateTaskInput,
} from '../../utils/taskLogic.js';

export default function TaskFormModal({ isOpen, initialTask = null, onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('engineering');
  const [status, setStatus] = useState('todo');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    setTitle(initialTask?.title || '');
    setDescription(initialTask?.description || '');
    setAssignee(initialTask?.assignee || '');
    setPriority(initialTask?.priority || 'medium');
    setCategory(initialTask?.category || 'engineering');
    setStatus(initialTask?.status || 'todo');
    setErrors({});
  }, [isOpen, initialTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = validateTaskInput({
      title,
      description,
      assignee,
      priority,
      category,
      status,
    });
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    onSubmit(result.sanitized);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
          <h2 id="task-modal-title" className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
            {initialTask ? '编辑任务' : '新建任务'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭对话框"
            className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div>
            <label
              htmlFor="task-title"
              className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
            >
              任务标题 <span className="text-red-600 dark:text-red-400">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="例如：补充路由权限守卫说明"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'task-title-error' : undefined}
              className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none"
            />
            {errors.title ? (
              <p id="task-title-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.title}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
            >
              详细说明
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="描述目标、验收条件或关联模块"
              className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none resize-none"
            />
            {errors.description ? (
              <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.description}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-category"
                className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
              >
                所属模块
              </label>
              <select
                id="task-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 focus:border-blue-700 focus:outline-none"
              >
                {Object.entries(TASK_CATEGORY_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-priority"
                className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
              >
                优先级
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 focus:border-blue-700 focus:outline-none"
              >
                {Object.entries(TASK_PRIORITY_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="task-status"
                className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
              >
                当前状态
              </label>
              <select
                id="task-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 focus:border-blue-700 focus:outline-none"
              >
                {Object.entries(TASK_STATUS_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-assignee"
                className="block text-sm font-medium text-neutral-800 dark:text-neutral-200 mb-1.5"
              >
                负责人
              </label>
              <input
                id="task-assignee"
                type="text"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                placeholder="例如：林致远"
                className="w-full px-3 py-2 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <Button variant="secondary" onClick={onClose}>
              取消
            </Button>
            <Button type="submit" variant="primary">
              {initialTask ? '保存修改' : '创建任务'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
