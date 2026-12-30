/**
 * @file taskLogic.js
 * @description CSR 工作台任务纯函数规则：筛选、校验、状态流转、统计计算。
 */

export const TASK_STATUS_META = {
  todo: { label: '待处理', next: 'in_progress' },
  in_progress: { label: '进行中', next: 'done' },
  done: { label: '已完成', next: 'todo' },
};

export const TASK_PRIORITY_META = {
  high: { label: '高优先级', weight: 3 },
  medium: { label: '中优先级', weight: 2 },
  low: { label: '低优先级', weight: 1 },
};

export const TASK_CATEGORY_META = {
  rendering: { label: '渲染策略' },
  state: { label: '状态管理' },
  routing: { label: '路由架构' },
  engineering: { label: '工程规范' },
};

export function validateTaskInput(input = {}) {
  const errors = {};
  const title = (input.title || '').trim();
  const description = (input.description || '').trim();
  const assignee = (input.assignee || '').trim();

  if (!title) {
    errors.title = '请输入任务标题';
  } else if (title.length < 2) {
    errors.title = '任务标题至少需要 2 个字符';
  } else if (title.length > 60) {
    errors.title = '任务标题不能超过 60 个字符';
  }

  if (description.length > 240) {
    errors.description = '任务描述不能超过 240 个字符';
  }

  if (assignee.length > 24) {
    errors.assignee = '负责人名称不能超过 24 个字符';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      title,
      description: description || '暂无补充说明',
      assignee: assignee || '未指派',
      priority: TASK_PRIORITY_META[input.priority] ? input.priority : 'medium',
      category: TASK_CATEGORY_META[input.category] ? input.category : 'engineering',
      status: TASK_STATUS_META[input.status] ? input.status : 'todo',
    },
  };
}

export function getNextTaskStatus(currentStatus) {
  return TASK_STATUS_META[currentStatus]?.next || 'todo';
}

export function filterAndSortTasks(items = [], { status = 'all', category = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return items
    .filter((task) => {
      if (status !== 'all' && task.status !== status) return false;
      if (category !== 'all' && task.category !== category) return false;
      if (!normalizedQuery) return true;
      return (
        task.title.toLowerCase().includes(normalizedQuery) ||
        task.description.toLowerCase().includes(normalizedQuery) ||
        task.assignee.toLowerCase().includes(normalizedQuery)
      );
    })
    .slice()
    .sort((a, b) => {
      const pDiff =
        (TASK_PRIORITY_META[b.priority]?.weight || 0) -
        (TASK_PRIORITY_META[a.priority]?.weight || 0);
      if (pDiff !== 0) return pDiff;
      return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime();
    });
}

export function computeTaskStats(items = []) {
  return items.reduce(
    (acc, task) => {
      acc.total += 1;
      if (task.status === 'todo') acc.todo += 1;
      else if (task.status === 'in_progress') acc.inProgress += 1;
      else if (task.status === 'done') acc.done += 1;
      return acc;
    },
    { total: 0, todo: 0, inProgress: 0, done: 0 }
  );
}

export function filterGuides(guides = [], { category = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase();
  return guides.filter((guide) => {
    if (category !== 'all' && guide.category !== category) return false;
    if (!q) return true;
    return (
      guide.title.toLowerCase().includes(q) ||
      guide.summary.toLowerCase().includes(q) ||
      guide.categoryLabel.toLowerCase().includes(q)
    );
  });
}
