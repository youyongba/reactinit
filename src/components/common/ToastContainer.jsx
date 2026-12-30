/**
 * @file ToastContainer.jsx
 * @description 全局轻量通知队列渲染器，适配桌面右下角与 H5 底部安全区。
 */

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { dismissNotification } from '../../actions/app.js';
import { selectNotifications } from '../../selectors.js';

const TONE_TEXT = {
  success: 'text-emerald-700 dark:text-emerald-400',
  error: 'text-red-700 dark:text-red-400',
  warning: 'text-amber-700 dark:text-amber-400',
  info: 'text-blue-700 dark:text-blue-400',
};

function ToastItem({ item, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(item.id), 3800);
    return () => clearTimeout(timer);
  }, [item.id, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start justify-between gap-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 shadow-sm w-full sm:min-w-[260px] sm:max-w-sm"
    >
      <div className="min-w-0">
        <p className={`text-sm font-semibold ${TONE_TEXT[item.tone] || TONE_TEXT.info}`}>
          {item.title}
        </p>
        {item.message ? (
          <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {item.message}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label={`关闭通知：${item.title}`}
        className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 p-1 rounded cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);

  if (notifications.length === 0) return null;

  return (
    <div
      aria-label="系统通知"
      className="fixed bottom-16 md:bottom-5 inset-x-4 md:inset-x-auto md:right-5 z-50 flex flex-col gap-2 safe-bottom"
    >
      {notifications.map((item) => (
        <ToastItem
          key={item.id}
          item={item}
          onDismiss={(id) => dispatch(dismissNotification(id))}
        />
      ))}
    </div>
  );
}
