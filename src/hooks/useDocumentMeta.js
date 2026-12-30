/**
 * @file useDocumentMeta.js
 * @description 在 CSR 路由切换时同步 document.title 与 meta description。
 */

import { useEffect } from 'react';

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (title) {
      document.title = title;
    }
    if (description) {
      let descTag = document.querySelector('meta[name="description"]');
      if (!descTag) {
        descTag = document.createElement('meta');
        descTag.setAttribute('name', 'description');
        document.head.appendChild(descTag);
      }
      descTag.setAttribute('content', description);
    }
  }, [title, description]);
}
