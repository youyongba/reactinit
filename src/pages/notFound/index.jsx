/**
 * @file pages/notFound/index.jsx
 * @description 通用 404 回退页（对应 actions/notFound/index.js 与 reducers/notFound/index.js）。
 */

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useDispatch } from 'react-redux';
import Button from '../../components/common/Button.jsx';
import { recordNotFoundPath } from '../../actions/notFound/index.js';

export default function NotFoundPage() {
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    dispatch(recordNotFoundPath(location.pathname));
  }, [dispatch, location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm font-medium text-neutral-500 dark:text-neutral-400">404</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">页面不存在</h1>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          你访问的路径没有匹配到任何 SSG 或 CSR 路由，请检查地址是否正确。
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="primary" size="md">
              返回首页
            </Button>
          </Link>
          <Link to="/workspace">
            <Button variant="secondary" size="md">
              打开工作台
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
