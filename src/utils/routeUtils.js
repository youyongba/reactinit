/**
 * @file routeUtils.js
 * @description 纯函数路由工具：归一化路径、匹配路由元数据与判断是否可安全水合。
 */

export function normalizePath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return '/';
  const [pathname] = rawPath.split('?');
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function matchRouteMeta(pathname, routeMetaList = []) {
  const normalized = normalizePath(pathname);
  const exact = routeMetaList.find((item) => normalizePath(item.path) === normalized);
  if (exact) return exact;

  if (normalized.startsWith('/guides/')) {
    return (
      routeMetaList.find((item) => item.path === '/guides/:slug') || {
        path: normalized,
        renderMode: 'SSG',
        title: '架构文档详情 — ArchKit',
        description: 'ArchKit 前端脚手架架构说明文档。',
      }
    );
  }

  return null;
}

export function canHydrateRoute({ hasChildNodes, ssrRoute, currentPathname }) {
  if (!hasChildNodes || !ssrRoute) return false;
  return normalizePath(ssrRoute) === normalizePath(currentPathname);
}

export function getPrerenderPaths(routeMetaList = []) {
  return routeMetaList
    .filter((item) => item.prerender === true && !item.path.includes(':'))
    .map((item) => normalizePath(item.path));
}
