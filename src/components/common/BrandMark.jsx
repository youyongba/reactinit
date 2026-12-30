/**
 * @file BrandMark.jsx
 * @description 极简品牌字标组件（无多余角标或副标题）。
 */

export default function BrandMark({ className = '' }) {
  return (
    <span
      className={`text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-50 whitespace-nowrap shrink-0 ${className}`}
    >
      ArchKit
    </span>
  );
}
