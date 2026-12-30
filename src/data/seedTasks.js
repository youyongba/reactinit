/**
 * @file seedTasks.js
 * @description CSR 任务工作台初始示例数据。
 */

export const SEED_TASKS = [
  {
    id: 'task-101',
    title: '配置 SSG 静态预渲染路由表',
    description: '在 routes.meta.js 中声明需要构建期输出的公开页面路径与 meta 信息。',
    status: 'done',
    priority: 'high',
    category: 'rendering',
    assignee: '林致远',
    createdAt: '2026-12-20T09:00:00.000Z',
    updatedAt: '2026-12-21T14:30:00.000Z',
  },
  {
    id: 'task-102',
    title: '接入 Redux Toolkit 异步 Thunk 示例',
    description: '使用 createAsyncThunk 拉取远端示例任务并统一处理 pending、fulfilled 与 rejected 状态。',
    status: 'in_progress',
    priority: 'high',
    category: 'state',
    assignee: '陈安琪',
    createdAt: '2026-12-22T10:15:00.000Z',
    updatedAt: '2026-12-24T11:20:00.000Z',
  },
  {
    id: 'task-103',
    title: '补充 CSR 路由防 Hydration 冲突校验',
    description: '当 SPA Fallback 命中动态路由时，自动比对 data-ssr-route 并平滑回退至 createRoot。',
    status: 'todo',
    priority: 'medium',
    category: 'routing',
    assignee: '周铭泽',
    createdAt: '2026-12-23T08:40:00.000Z',
    updatedAt: '2026-12-23T08:40:00.000Z',
  },
  {
    id: 'task-104',
    title: '编写纯函数工具与 Reducer 单元测试',
    description: '使用 Node 内置 node:test 覆盖筛选、表单校验和任务状态流转逻辑。',
    status: 'in_progress',
    priority: 'medium',
    category: 'engineering',
    assignee: '苏蔓',
    createdAt: '2026-12-24T15:00:00.000Z',
    updatedAt: '2026-12-25T09:10:00.000Z',
  },
  {
    id: 'task-105',
    title: '验证深色主题对比度与表单键盘焦点',
    description: '在设置页切换主题并检查 MainLayout 与 WorkspaceLayout 的表面和文字配对。',
    status: 'todo',
    priority: 'low',
    category: 'engineering',
    assignee: '林致远',
    createdAt: '2026-12-25T16:20:00.000Z',
    updatedAt: '2026-12-25T16:20:00.000Z',
  },
];
