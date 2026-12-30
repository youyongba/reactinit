/**
 * @file RouteMetaHead.jsx
 * @description 根据当前路由在 CSR 切换时同步 document.title 与 meta description。
 */

import { useLocation } from 'react-router';
import { ROUTE_META } from '../../routes.meta.js';
import { matchRouteMeta } from '../../utils/routeUtils.js';
import { useDocumentMeta } from '../../hooks/useDocumentMeta.js';

export default function RouteMetaHead({ title, description }) {
  const location = useLocation();
  const matched = matchRouteMeta(location.pathname, ROUTE_META);
  useDocumentMeta({
    title: title || matched?.title || 'ArchKit',
    description: description || matched?.description || '',
  });
  return null;
}
