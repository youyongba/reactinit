/**
 * @file EmptyState.jsx
 * @description 通用空状态组件，用于列表无数据或筛选无匹配结果场景。
 */

import Button from './Button.jsx';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="py-12 px-6 text-center border border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg bg-white dark:bg-neutral-900">
      <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
      {description ? (
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <div className="mt-5">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
